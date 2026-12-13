-- Meetup Poll v2 (ελεύθερες απαντήσεις). Τρέξε το ΟΛΟ στο Supabase: SQL Editor → New query → Run.
-- Το κοινό μπορεί μόνο να διαβάζει και να προσθέτει απαντήσεις. Την ερώτηση που τρέχει
-- και την απόκρυψη απαντήσεων τις αλλάζει μόνο όποιος έχει τον κωδικό διαχειριστή.

-- Καθάρισμα της πρώτης έκδοσης (πολλαπλής επιλογής)
drop table if exists public.poll_votes cascade;
drop table if exists public.poll_ideas cascade;
drop table if exists public.poll_responses cascade;
drop function if exists public.poll_limits() cascade;

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.poll_answers (
  id uuid primary key,
  session text not null check (char_length(session) between 1 and 40),
  qid text not null check (char_length(qid) between 1 and 20),
  device text not null check (char_length(device) between 8 and 64),
  text text not null check (char_length(text) between 1 and 200),
  created_at timestamptz not null default now()
);
create index if not exists poll_answers_sq on public.poll_answers (session, qid);

create table if not exists public.poll_state (
  session text primary key,
  qid text,
  updated_at timestamptz not null default now()
);

create table if not exists public.poll_hidden (
  session text not null,
  answer_id uuid not null,
  primary key (session, answer_id)
);

create table if not exists public.poll_admin (      -- κανείς από το κοινό δεν το βλέπει
  session text primary key,                         -- '*' = ισχύει για όλα τα meetups
  code_hash text not null
);

-- Όρια: έως 3 απαντήσεις ανά κινητό ανά ερώτηση, έως 2000 ανά meetup
create or replace function public.poll_answer_limits() returns trigger language plpgsql as $$
begin
  if (select count(*) from public.poll_answers where session = new.session and qid = new.qid and device = new.device) >= 3 then
    raise exception 'max answers per device reached';
  end if;
  if (select count(*) from public.poll_answers where session = new.session) >= 2000 then
    raise exception 'session full';
  end if;
  return new;
end $$;
drop trigger if exists poll_answers_limits on public.poll_answers;
create trigger poll_answers_limits before insert on public.poll_answers for each row execute function public.poll_answer_limits();

-- Ενέργειες διαχειριστή (με κωδικό)
create or replace function public.poll_check_admin(p_session text, p_code text) returns boolean
language sql security definer set search_path = public, extensions as $$
  select exists (select 1 from public.poll_admin
    where session in (p_session, '*') and code_hash = encode(extensions.digest(coalesce(p_code, ''), 'sha256'), 'hex'));
$$;

create or replace function public.poll_set_question(p_session text, p_qid text, p_code text) returns boolean
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public.poll_check_admin(p_session, p_code) then return false; end if;
  insert into public.poll_state(session, qid, updated_at) values (p_session, p_qid, now())
    on conflict (session) do update set qid = excluded.qid, updated_at = now();
  return true;
end $$;

create or replace function public.poll_hide(p_session text, p_answer uuid, p_code text) returns boolean
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public.poll_check_admin(p_session, p_code) then return false; end if;
  insert into public.poll_hidden(session, answer_id) values (p_session, p_answer) on conflict do nothing;
  return true;
end $$;

-- Ασφάλεια
alter table public.poll_answers enable row level security;
alter table public.poll_state enable row level security;
alter table public.poll_hidden enable row level security;
alter table public.poll_admin enable row level security;

drop policy if exists "read" on public.poll_answers;
drop policy if exists "add" on public.poll_answers;
drop policy if exists "read" on public.poll_state;
drop policy if exists "read" on public.poll_hidden;
create policy "read" on public.poll_answers for select to anon using (true);
create policy "add"  on public.poll_answers for insert to anon with check (true);
create policy "read" on public.poll_state for select to anon using (true);
create policy "read" on public.poll_hidden for select to anon using (true);

revoke all on public.poll_answers, public.poll_state, public.poll_hidden, public.poll_admin from anon, authenticated;
grant select, insert on public.poll_answers to anon;
grant select on public.poll_state, public.poll_hidden to anon;
revoke all on function public.poll_check_admin(text, text) from public, anon, authenticated;
revoke all on function public.poll_set_question(text, text, text) from public;
revoke all on function public.poll_hide(text, uuid, text) from public;
grant execute on function public.poll_set_question(text, text, text) to anon;
grant execute on function public.poll_hide(text, uuid, text) to anon;

-- Ζωντανή ενημέρωση
do $$ begin
  begin alter publication supabase_realtime add table public.poll_answers; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.poll_state; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.poll_hidden; exception when duplicate_object then null; end;
end $$;

-- v2.1: η κατηγορία κάθε απάντησης (τη γράφει η οθόνη στο claude.ai, τη διαβάζουν όλοι)
create table if not exists public.poll_labels (
  session text not null,
  answer_id uuid not null,
  qid text not null,
  category text not null check (char_length(category) between 1 and 60),
  updated_at timestamptz not null default now(),
  primary key (session, answer_id)
);
alter table public.poll_labels enable row level security;
drop policy if exists "read" on public.poll_labels;
create policy "read" on public.poll_labels for select to anon using (true);
revoke all on public.poll_labels from anon, authenticated;
grant select on public.poll_labels to anon;
do $$ begin begin alter publication supabase_realtime add table public.poll_labels; exception when duplicate_object then null; end; end $$;

-- v3: quiz (φάσεις, χρόνος ανοίγματος ανά ερώτηση, 1 απάντηση ανά ομάδα, μόνο όσο είναι ανοιχτή)
alter table public.poll_state add column if not exists phase text;
alter table public.poll_state add column if not exists opened jsonb not null default '{}'::jsonb;
create or replace function public.poll_answer_limits() returns trigger language plpgsql as $$
declare is_quiz boolean := new.qid like 'z%';
begin
  if is_quiz then
    if not exists (select 1 from public.poll_state where session = new.session and qid = new.qid and phase = 'open') then raise exception 'quiz closed'; end if;
    if exists (select 1 from public.poll_answers where session = new.session and qid = new.qid and device = new.device) then raise exception 'max answers per device reached'; end if;
  elsif (select count(*) from public.poll_answers where session = new.session and qid = new.qid and device = new.device) >= 3 then
    raise exception 'max answers per device reached';
  end if;
  if (select count(*) from public.poll_answers where session = new.session) >= 3000 then raise exception 'session full'; end if;
  return new;
end $$;
create or replace function public.poll_set_step(p_session text, p_qid text, p_phase text, p_code text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare o jsonb;
begin
  if not public.poll_check_admin(p_session, p_code) then return null; end if;
  insert into public.poll_state(session, qid, phase, opened, updated_at)
    values (p_session, p_qid, p_phase, case when p_phase = 'open' then jsonb_build_object(p_qid, now()) else '{}'::jsonb end, now())
  on conflict (session) do update set qid = excluded.qid, phase = excluded.phase, updated_at = now(),
    opened = case when excluded.phase = 'open' then public.poll_state.opened || jsonb_build_object(excluded.qid, now()) else public.poll_state.opened end
  returning opened into o;
  return o;
end $$;
revoke all on function public.poll_set_step(text, text, text, text) from public;
grant execute on function public.poll_set_step(text, text, text, text) to anon;

-- v3.1: «αγώνας»: κάθε ομάδα παίζει τον γύρο με δικό της ρυθμό όσο ο γύρος είναι σε phase='race'
create or replace function public.poll_answer_limits() returns trigger language plpgsql as $$
declare is_quiz boolean := new.qid like 'z%';
        rnd text := 'r' || split_part(substr(new.qid, 2), '.', 1);
begin
  if is_quiz then
    if not exists (select 1 from public.poll_state where session = new.session
                   and ((qid = new.qid and phase = 'open') or (qid = rnd and phase = 'race'))) then raise exception 'quiz closed'; end if;
    if exists (select 1 from public.poll_answers where session = new.session and qid = new.qid and device = new.device) then raise exception 'max answers per device reached'; end if;
  elsif (select count(*) from public.poll_answers where session = new.session and qid = new.qid and device = new.device) >= 3 then
    raise exception 'max answers per device reached';
  end if;
  if (select count(*) from public.poll_answers where session = new.session) >= 3000 then raise exception 'session full'; end if;
  return new;
end $$;
create or replace function public.poll_set_step(p_session text, p_qid text, p_phase text, p_code text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare o jsonb;
begin
  if not public.poll_check_admin(p_session, p_code) then return null; end if;
  insert into public.poll_state(session, qid, phase, opened, updated_at)
    values (p_session, p_qid, p_phase, case when p_phase in ('open', 'race') then jsonb_build_object(p_qid, now()) else '{}'::jsonb end, now())
  on conflict (session) do update set qid = excluded.qid, phase = excluded.phase, updated_at = now(),
    opened = case when excluded.phase in ('open', 'race') then public.poll_state.opened || jsonb_build_object(excluded.qid, now()) else public.poll_state.opened end
  returning opened into o;
  return o;
end $$;

-- v3.2: reset δραστηριότητας (scope 'quiz' ή 'all'). Το epoch αλλάζει ώστε τα κινητά να ξαναφορτώσουν.
alter table public.poll_state add column if not exists epoch int not null default 0;
create or replace function public.poll_reset(p_session text, p_scope text, p_code text) returns boolean
language plpgsql security definer set search_path = public, extensions as $$
begin
  if not public.poll_check_admin(p_session, p_code) then return false; end if;
  if p_scope = 'quiz' then
    delete from public.poll_answers where session = p_session and (qid like 'z%' or qid = 'team');
    delete from public.poll_hidden h where h.session = p_session and not exists (select 1 from public.poll_answers a where a.id = h.answer_id);
  else
    delete from public.poll_answers where session = p_session;
    delete from public.poll_hidden where session = p_session;
    delete from public.poll_labels where session = p_session;
  end if;
  insert into public.poll_state(session, qid, phase, opened, epoch, updated_at) values (p_session, null, null, '{}'::jsonb, 1, now())
    on conflict (session) do update set qid = null, phase = null, opened = '{}'::jsonb, epoch = public.poll_state.epoch + 1, updated_at = now();
  return true;
end $$;
revoke all on function public.poll_reset(text, text, text) from public;
grant execute on function public.poll_reset(text, text, text) to anon;
