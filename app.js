// Κοινό κομμάτι: δεδομένα (Supabase ή demo) για κινητό και οθόνη.
(function () {
  const C = window.POLL_CONFIG;
  const params = new URLSearchParams(location.search);
  const SESSION = (params.get('s') || C.session).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'default';

  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); }));
  function deviceId() {
    try { let d = localStorage.getItem('poll-device'); if (!d) { d = uuid(); localStorage.setItem('poll-device', d); } return d; }
    catch (e) { if (!window.__dev) window.__dev = uuid(); return window.__dev; }
  }

  const state = { epoch: null, qid: null, phase: null, opened: {}, answers: [], hidden: new Set(), labels: new Map() };
  const listeners = new Set();
  const emit = ev => { for (const f of listeners) { try { f(ev, state); } catch (e) { console.error(e); } } };
  function addAnswer(row, silent) {
    if (!row) return false;
    const old = state.answers.find(a => a.id === row.id);
    if (old) { if (row.created_at && !old.created_at) { old.created_at = row.created_at; if (!silent) emit({ kind: 'answer', row: old }); } return false; }
    state.answers.push(row); if (!silent) emit({ kind: 'answer', row }); return true;
  }
  function setQ(qid, silent, phase, opened) {
    phase = phase || null; if (opened && typeof opened === 'object') state.opened = opened;
    if (state.qid === qid && state.phase === phase) { if (opened && !silent) emit({ kind: 'opened' }); return; }
    state.qid = qid; state.phase = phase; if (!silent) emit({ kind: 'question', qid, phase });
  }
  function hide(id, silent) { if (state.hidden.has(id)) return; state.hidden.add(id); if (!silent) emit({ kind: 'hidden', id }); }

  function label(r, silent) { if (!r) return; state.labels.set(r.answer_id, r.category); if (!silent) emit({ kind: 'label', row: r }); }
  function supabaseBackend() {
    const sb = window.supabase.createClient(C.supabaseUrl, C.supabaseAnonKey, { auth: { persistSession: false } });
    const ok = r => { if (r.error) { const e = new Error(r.error.message); e.code = r.error.code; throw e; } return r.data; };
    return {
      mode: 'live',
      async init() {
        const wantLabels = !!window.POLL_SCREEN;
        const [a, s, h, l] = await Promise.all([
          sb.from('poll_answers').select('*').eq('session', SESSION).order('created_at').limit(2000),
          sb.from('poll_state').select('*').eq('session', SESSION).maybeSingle(),
          sb.from('poll_hidden').select('*').eq('session', SESSION).limit(2000),
          wantLabels ? sb.from('poll_labels').select('answer_id,category').eq('session', SESSION).limit(3000) : Promise.resolve({ data: [] }),
        ]);
        (l.data || []).forEach(x => label(x, true));
        ok(a).forEach(x => addAnswer(x, true));
        const st = ok(s); state.epoch = st ? (st.epoch || 0) : 0; if (st) setQ(st.qid, true, st.phase, st.opened);
        ok(h).forEach(x => hide(x.answer_id, true));
        emit({ kind: 'init' });
        const f = 'session=eq.' + SESSION;
        sb.channel('poll-' + SESSION)
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'poll_answers', filter: f }, p => addAnswer(p.new))
          .on('postgres_changes', { event: '*', schema: 'public', table: 'poll_state', filter: f }, p => { if (!p.new) return; if (p.new.epoch != null && state.epoch != null && p.new.epoch !== state.epoch) { state.epoch = p.new.epoch; emit({ kind: 'reset' }); return; } setQ(p.new.qid, false, p.new.phase, p.new.opened); })
          .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'poll_hidden', filter: f }, p => hide(p.new.answer_id))
          .on('postgres_changes', { event: '*', schema: 'public', table: 'poll_labels', filter: f }, p => wantLabels && p.new && label(p.new))
          .subscribe(status => emit({ kind: 'status', status }));
      },
      async answer(row) { const r = ok(await sb.from('poll_answers').insert(row).select('id,created_at')); addAnswer({ ...row, created_at: r && r[0] && r[0].created_at }); },
      async setQuestion(qid, code) { const okk = ok(await sb.rpc('poll_set_question', { p_session: SESSION, p_qid: qid, p_code: code })); if (!okk) throw new Error('Λάθος κωδικός διαχειριστή'); setQ(qid); },
      async reset(scope, code) { const r = ok(await sb.rpc('poll_reset', { p_session: SESSION, p_scope: scope, p_code: code })); if (!r) throw new Error('Λάθος κωδικός διαχειριστή'); },
      async setStep(qid, phase, code) { const r = ok(await sb.rpc('poll_set_step', { p_session: SESSION, p_qid: qid, p_phase: phase || null, p_code: code })); if (!r) throw new Error('Λάθος κωδικός διαχειριστή'); setQ(qid, false, phase, r); },
      async hide(id, code) { const okk = ok(await sb.rpc('poll_hide', { p_session: SESSION, p_answer: id, p_code: code })); if (!okk) throw new Error('Λάθος κωδικός διαχειριστή'); hide(id); },
    };
  }

  function demoBackend() {
    const key = 'poll2-demo-' + SESSION;
    let bc = null; try { bc = new BroadcastChannel(key); } catch (e) {}
    const save = () => { try { localStorage.setItem(key, JSON.stringify({ qid: state.qid, phase: state.phase, opened: state.opened, answers: state.answers, hidden: [...state.hidden] })); } catch (e) {} };
    const apply = m => {
      if (m.reset) { state.answers = m.scope === 'quiz' ? state.answers.filter(a => !/^z/.test(a.qid) && a.qid !== 'team') : []; if (m.scope !== 'quiz') state.hidden = new Set(); state.qid = null; state.phase = null; state.opened = {}; emit({ kind: 'reset' }); return; }
      if (m.kind === 'answer') addAnswer(m.row); else if (m.kind === 'question') setQ(m.qid, false, m.phase, m.opened); else if (m.kind === 'hidden') hide(m.id);
    };
    if (bc) bc.onmessage = e => { apply(e.data); save(); };
    const push = m => { apply(m); save(); if (bc) bc.postMessage(m); };
    return {
      mode: 'demo',
      async init() {
        try { const s = JSON.parse(localStorage.getItem(key) || 'null'); if (s) { (s.answers || []).forEach(x => addAnswer(x, true)); setQ(s.qid || null, true, s.phase, s.opened); (s.hidden || []).forEach(x => hide(x, true)); } } catch (e) {}
        emit({ kind: 'init' }); emit({ kind: 'status', status: 'DEMO' });
      },
      async answer(row) {
        const mine = state.answers.filter(a => a.qid === row.qid && a.device === row.device).length;
        if (mine >= (/^z/.test(row.qid) ? 1 : 3)) throw new Error('max answers per device reached');
        if (/^z/.test(row.qid) && !((state.qid === row.qid && state.phase === 'open') || (state.phase === 'race' && state.qid === 'r' + row.qid.slice(1).split('.')[0]))) throw new Error('quiz closed');
        push({ kind: 'answer', row: { ...row, created_at: new Date().toISOString() } });
      },
      async setQuestion(qid) { push({ kind: 'question', qid }); },
      async setStep(qid, phase) { const opened = { ...state.opened }; if (phase === 'open' || phase === 'race') opened[qid] = new Date().toISOString(); push({ kind: 'question', qid, phase, opened }); },
      async hide(id) { push({ kind: 'hidden', id }); },
      async reset(scope) { push({ reset: true, scope }); },
    };
  }

  const live = !!(C.supabaseUrl && C.supabaseAnonKey && window.supabase) && params.get('demo') !== '1';
  const backend = live ? supabaseBackend() : demoBackend();

  window.Poll = {
    C, SESSION, uuid, deviceId, state, backend,
    question: qid => C.questions.find(q => q.id === qid) || null,
    clean: (s, n) => String(s || '').replace(/\s+/g, ' ').trim().slice(0, n),
    on(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    init() { return backend.init(); },
    phoneUrl() {
      const base = C.publicUrl || (location.origin + location.pathname.replace(/[^/]*$/, '') + 'index.html');
      return base + (base.includes('?') ? '&' : '?') + 's=' + encodeURIComponent(SESSION);
    },
  };
})();
