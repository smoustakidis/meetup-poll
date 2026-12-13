// Ομαδοποίηση ελεύθερων απαντήσεων, όλη μέσα στον browser.
// 1) Νόημα: πολύγλωσσο AI μοντέλο (multilingual-e5-small) με transformers.js — ελληνικά & αγγλικά.
// 2) Λέξεις: χαρακτήρες/λέξεις (TF-IDF) — πιάνει ονόματα εργαλείων και δουλεύει και χωρίς το μοντέλο.
// Μετά: ιεραρχική ομαδοποίηση και αυτόματη επιλογή αριθμού ομάδων (silhouette).
(function () {
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ς/g, 'σ')
    .replace(/[^\p{L}\p{N}\s+#]/gu, ' ').replace(/\s+/g, ' ').trim();
  const STOP = new Set(('και να το τα τη την της του των ο η οι με σε για απο που πως θα δεν ειναι ενα μια μιας ενος στο στη στην στα στον στις στους τι οτι αλλα η αν μου σου μας σας τους ' +
    'ειμαι κανω πολυ πιο κατι οπως ειτε ουτε ηδη εχω εχει ποιο ποια ποιος μονο ολα ολο λιγο σαν μετα πριν ναι οχι ' +
    'the a an and or of to in on for with is are i im my me at as be it its this that from by about how what we you our your into using use').split(' ').map(norm));
  const words = s => norm(s).split(' ').filter(w => w.length >= 2 && !STOP.has(w));

  function lexVectors(texts) {
    const raw = texts.map(t => {
      const m = new Map();
      for (const w of words(t)) {
        m.set('w:' + w, (m.get('w:' + w) || 0) + 2);
        const p = ' ' + w + ' ';
        for (let i = 0; i < p.length - 2; i++) { const g = p.slice(i, i + 3); m.set(g, (m.get(g) || 0) + 1); }
      }
      return m;
    });
    const df = new Map(); raw.forEach(m => m.forEach((_, k) => df.set(k, (df.get(k) || 0) + 1)));
    const N = texts.length;
    return raw.map(m => {
      let n2 = 0; const v = new Map();
      m.forEach((c, k) => { const w = (1 + Math.log(c)) * Math.log((N + 1) / (df.get(k) + 0.5)); v.set(k, w); n2 += w * w; });
      const n = Math.sqrt(n2) || 1; v.forEach((w, k) => v.set(k, w / n)); return v;
    });
  }
  const cosSparse = (a, b) => { let s = 0; const [x, y] = a.size < b.size ? [a, b] : [b, a]; x.forEach((w, k) => { const u = y.get(k); if (u) s += w * u; }); return s; };
  const dot = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };

  // ---- AI μοντέλο (φορτώνει μία φορά, ~120MB, μένει στην cache του browser) ----
  let aiPromise = null, aiState = 'off';
  const embCache = new Map();
  function loadAI(onProgress) {
    if (aiPromise) return aiPromise;
    aiState = 'loading';
    aiPromise = (async () => {
      const T = await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3');
      T.env.allowLocalModels = false;
      const ext = await T.pipeline('feature-extraction', 'Xenova/multilingual-e5-small', { dtype: 'q8', progress_callback: onProgress });
      aiState = 'ready';
      return async texts => (await ext(texts.map(t => 'query: ' + t), { pooling: 'mean', normalize: true })).tolist();
    })().catch(e => { console.warn('AI model unavailable, using lexical only', e); aiState = 'failed'; return null; });
    return aiPromise;
  }
  async function embedAll(items) {
    const embed = aiPromise ? await aiPromise : null;
    if (!embed) return null;
    const todo = items.filter(it => !embCache.has(it.id));
    for (let i = 0; i < todo.length; i += 16) {
      const chunk = todo.slice(i, i + 16), vecs = await embed(chunk.map(c => c.text));
      chunk.forEach((c, j) => embCache.set(c.id, vecs[j]));
    }
    return items.map(it => embCache.get(it.id));
  }

  // ---- Ομαδοποίηση ----
  function agglomerate(D, n) {
    let clusters = Array.from({ length: n }, (_, i) => ({ id: i, size: 1 }));
    const dist = new Map(); const key = (a, b) => a < b ? a + ',' + b : b + ',' + a;
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) dist.set(key(i, j), D[i][j]);
    const merges = []; let next = n;
    while (clusters.length > 1) {
      let best = Infinity, bi = -1, bj = -1;
      for (let i = 0; i < clusters.length; i++) for (let j = i + 1; j < clusters.length; j++) {
        const d = dist.get(key(clusters[i].id, clusters[j].id)); if (d < best) { best = d; bi = i; bj = j; }
      }
      const a = clusters[bi], b = clusters[bj], c = { id: next++, size: a.size + b.size };
      for (const k of clusters) if (k !== a && k !== b) dist.set(key(c.id, k.id), (a.size * dist.get(key(a.id, k.id)) + b.size * dist.get(key(b.id, k.id))) / c.size);
      merges.push([a.id, b.id, c.id]);
      clusters = clusters.filter(k => k !== a && k !== b); clusters.push(c);
    }
    return merges;
  }
  function cut(merges, n, k) {
    const members = new Map(); for (let i = 0; i < n; i++) members.set(i, [i]);
    for (let m = 0; m < n - k; m++) { const [a, b, c] = merges[m]; members.set(c, members.get(a).concat(members.get(b))); members.delete(a); members.delete(b); }
    return [...members.values()];
  }
  function silhouette(D, parts) {
    const lab = []; parts.forEach((p, ci) => p.forEach(i => lab[i] = ci));
    let s = 0; const n = lab.length;
    for (let i = 0; i < n; i++) {
      const own = parts[lab[i]]; if (own.length === 1) continue;
      let a = 0; for (const j of own) if (j !== i) a += D[i][j]; a /= own.length - 1;
      let b = Infinity; parts.forEach((p, ci) => { if (ci === lab[i]) return; let d = 0; for (const j of p) d += D[i][j]; b = Math.min(b, d / p.length); });
      s += (b - a) / Math.max(a, b, 1e-9);
    }
    return s / n;
  }

  async function cluster(items, opts = {}) {
    const n = items.length;
    if (!n) return [];
    const texts = items.map(i => i.text);
    const lex = lexVectors(texts);
    let ai = await embedAll(items);
    if (ai && n > 2) {             // κεντράρισμα: αφαιρούμε το «κοινό» κομμάτι όλων των απαντήσεων
      const dim = ai[0].length, mean = new Float64Array(dim);
      ai.forEach(v => { for (let d = 0; d < dim; d++) mean[d] += v[d] / n; });
      ai = ai.map(v => { const u = v.map((x, d) => x - mean[d]); const nn = Math.hypot(...u) || 1; return u.map(x => x / nn); });
    }
    const S = Array.from({ length: n }, () => new Float64Array(n));
    for (let i = 0; i < n; i++) for (let j = i; j < n; j++) {
      const l = cosSparse(lex[i], lex[j]);
      const s = ai ? (n > 2 ? 0.8 * dot(ai[i], ai[j]) + 0.2 * l : 0.8 * (dot(ai[i], ai[j]) - 0.8) / 0.2 + 0.2 * l) : l;
      S[i][j] = S[j][i] = i === j ? 1 : Math.max(-1, Math.min(1, s));
    }
    const D = S.map(r => Array.from(r, v => 1 - v));
    let parts;
    if (n <= 3) parts = [[...Array(n).keys()]];
    else {
      const merges = agglomerate(D, n);
      const maxK = Math.min(opts.maxK || 8, n - 1);
      let best = -Infinity; parts = [[...Array(n).keys()]];
      const target = Math.max(2, Math.min(7, Math.round(Math.sqrt(n / 1.4))));
      let bestSil = -1;
      for (let k = 2; k <= maxK; k++) { const p = cut(merges, n, k), sil = silhouette(D, p), sc = sil - 0.015 * Math.abs(k - target); if (sc > best) { best = sc; parts = p; bestSil = sil; } }
      best = bestSil;
      if (best < 0.04) parts = [[...Array(n).keys()]];      // καμία καθαρή ομάδα ακόμα
    }
    // μοναχικές απαντήσεις → «Διάφορα» όταν υπάρχουν αρκετές ομάδες
    const singles = parts.filter(p => p.length === 1);
    if (parts.length > 5 && singles.length >= 2) parts = parts.filter(p => p.length > 1).concat([[].concat(...singles)].map(p => Object.assign(p, { misc: true })));

    // λέξεις-κλειδιά
    const toks = texts.map(t => [...new Set(words(t).filter(w => w.length >= 3))]);
    const df = new Map(); toks.forEach(ts => ts.forEach(w => df.set(w, (df.get(w) || 0) + 1)));
    const surface = new Map();
    texts.forEach(t => t.split(/[^\p{L}\p{N}+#]+/u).forEach(w => { const k = norm(w); if (k && !surface.has(k)) surface.set(k, w); }));
    const qwords = new Set(words(opts.question || ''));
    return parts.map(p => {
      let med = p[0], bestS = -Infinity;
      for (const i of p) { let s = 0; for (const j of p) s += S[i][j]; if (s > bestS) { bestS = s; med = i; } }
      const cnt = new Map(); p.forEach(i => toks[i].forEach(w => cnt.set(w, (cnt.get(w) || 0) + 1)));
      const kw = [...cnt.entries()].filter(([w]) => !qwords.has(w)).map(([w, c]) => [w, c * Math.log((n + 1) / df.get(w)) + c * 0.01])
        .sort((a, b) => b[1] - a[1]).filter(([w]) => cnt.get(w) >= (p.length >= 4 ? 2 : 1)).slice(0, 3).map(([w]) => surface.get(w) || w);
      return { ids: p.map(i => items[i].id), label: p.misc ? 'Διάφορα' : texts[med], medoid: items[med].id, keywords: kw, misc: !!p.misc };
    }).sort((a, b) => (a.misc - b.misc) || (b.ids.length - a.ids.length));
  }

  // ---- Κατάταξη σε προκαθορισμένες κατηγορίες (zero-shot) ----
  const protoCache = new Map();
  const cosv = (a, b) => { let s = 0; for (let i = 0; i < a.length; i++) s += a[i] * b[i]; return s; };
  async function protos(key, categories, embed) {
    if (protoCache.has(key)) return protoCache.get(key);
    const out = [];
    for (const [name, ex] of categories) {
      const E = await embed([name, ...ex]); const dim = E[0].length, m = new Array(dim).fill(0);
      E.forEach(v => v.forEach((x, d) => m[d] += x / E.length)); const nn = Math.hypot(...m) || 1;
      out.push({ name, mean: m.map(x => x / nn), ex: E });
    }
    protoCache.set(key, out); return out;
  }
  // Επιστρέφει για κάθε απάντηση δείκτη κατηγορίας (categories.length = «Άλλο»)
  async function classify(items, categories, opts = {}) {
    const other = categories.length, T = opts.threshold ?? 0.87;
    if (!items.length) return [];
    const embed = aiPromise ? await aiPromise : null;
    if (embed) {
      const OFF = ['εκτός θέματος', ['δεν ξέρω', 'τίποτα', 'χρόνια πολλά', 'γεια σας', 'χαχα', 'κανένα σχόλιο', 'άσχετο', 'φαγητό', 'ποδόσφαιρο', 'ο καιρός']];
      const P = await protos(opts.key || categories.map(c => c[0]).join('|'), categories.concat([OFF]), embed);
      const todo = items.filter(it => !embCache.has(it.id));
      for (let i = 0; i < todo.length; i += 16) { const ch = todo.slice(i, i + 16), v = await embed(ch.map(c => c.text)); ch.forEach((c, j) => embCache.set(c.id, v[j])); }
      return items.map(it => {
        const e = embCache.get(it.id); let best = -1, bs = -9;
        P.forEach((p, k) => { const sc = Math.max(cosv(e, p.mean), ...p.ex.map(x => cosv(e, x))); if (sc > bs) { bs = sc; best = k; } });
        return bs >= T && best < other ? best : other;
      });
    }
    // χωρίς μοντέλο: απλή αντιστοίχιση λέξεων
    const catWords = categories.map(([n, ex]) => new Set(words([n, ...ex].join(' ')).filter(w => w.length >= 3)));
    return items.map(it => {
      const ws = words(it.text); let best = other, bs = 0;
      catWords.forEach((set, k) => { let sc = 0; ws.forEach(w => { for (const c of set) if (c === w || (w.length >= 4 && (c.startsWith(w.slice(0, 4)) || w.startsWith(c.slice(0, 4))))) { sc++; break; } }); if (sc > bs) { bs = sc; best = k; } });
      return best;
    });
  }
  function useEmbedder(fn) { aiPromise = Promise.resolve(fn); aiState = fn ? 'ready' : 'failed'; }
  window.Clusterer = { cluster, classify, loadAI, useEmbedder, aiState: () => aiState, norm };
})();
