// Study plan: 90 minutes a day, spaced repetition after 1, 3, 7, 14 and 30 days.
// Pure logic: builds the same schedule every time from the settings (start, weeks, writingEvery) and the data.
window.PLAN = (() => {
  const IV = [1, 3, 7, 14, 30];
  const MEM = ["vocab", "idiom", "colloc", "phrasal"];          // kinds that enter spaced repetition
  const pd = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const fmt = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const add = (s, n) => { const d = pd(s); d.setDate(d.getDate() + n); return fmt(d); };
  const diff = (a, b) => Math.round((pd(b) - pd(a)) / 864e5);   // days from a to b
  const LVN = {A1: 1, A2: 1, B1: 2, B2: 2, C1: 3, C2: 3};
  const lvOf = x => typeof x.lv === "number" ? x.lv : (LVN[x.lv] || 2);
  const byLv = a => a.map((x, i) => [x, i]).sort((p, q) => lvOf(p[0]) - lvOf(q[0]) || p[1] - q[1]).map(p => p[0]);
  const slice = (arr, a, b) => arr.slice(a, b).map(x => x.id);

  // Minutes per task
  const MIN = {vocab: 20, idiom: 3, colloc: n => 2 * n, phrasal: n => 2 * n, wf: 15, tr: 20, writing: 30, reading: 25, review: n => Math.max(3, Math.round(n * 0.2))};
  const minOf = (k, n) => typeof MIN[k] === "function" ? MIN[k](n) : MIN[k];
  const LABEL = {
    vocab: n => ["Learn " + n + " new words", "Học " + n + " từ mới"],
    idiom: n => ["Learn " + n + " new idiom" + (n > 1 ? "s" : ""), "Học " + n + " idiom mới"],
    colloc: n => ["Learn " + n + " new collocations", "Học " + n + " collocation mới"],
    phrasal: n => ["Learn " + n + " new phrasal verbs", "Học " + n + " phrasal verb mới"],
    wf: n => ["Word formation: " + n + " sentences", "Word formation: " + n + " câu"],
    tr: n => ["Sentence transformation: " + n + " sentences", "Biến đổi câu: " + n + " câu"],
    writing: () => ["Write one essay", "Viết một bài luận"],
    reading: () => ["Reading: one passage", "Đọc hiểu: một bài"],
    review: n => ["Review " + n + " due items", "Ôn " + n + " mục đến hạn"]
  };
  const NEED = {vocab: 10, idiom: 1, wf: 10, tr: 10, writing: 1, reading: 1};

  let cache = null, cacheKey = "";
  function build() {
    const s = ST.s, S = RV.sets;
    const L = {
      vocab: byLv(S.vocab || []), idiom: byLv(S.idioms || []), colloc: byLv(S.collocations || []),
      phrasal: byLv(S.phrasal || []), wf: byLv(S.wordform || []), tr: byLv(S.transform || []),
      writing: byLv(S.writing || []), reading: S.reading || []
    };
    const key = JSON.stringify([s.start, s.weeks, s.writingEvery, Object.values(L).map(a => a.length)]);
    if (cache && key === cacheKey) return cache;
    const n = s.weeks * 7, every = s.writingEvery || 2, days = [], planned = {}, kindOf = {};
    let w = 0, r = 0;
    for (let i = 0; i < n; i++) {
      const date = add(s.start, i), d = {date, i, items: {}};
      d.items.vocab = slice(L.vocab, 10 * i, 10 * i + 10);
      d.items.idiom = slice(L.idiom, i, i + 1);
      d.items.colloc = slice(L.colloc, Math.floor(2.5 * i), Math.floor(2.5 * (i + 1)));
      d.items.phrasal = slice(L.phrasal, Math.ceil(2.5 * i), Math.ceil(2.5 * (i + 1)));
      d.need = {vocab: 10, idiom: 1, colloc: Math.floor(2.5 * (i + 1)) - Math.floor(2.5 * i), phrasal: Math.ceil(2.5 * (i + 1)) - Math.ceil(2.5 * i)};
      if (i % 2 === 0) { const k = i / 2; d.items.wf = slice(L.wf, 10 * k, 10 * k + 10); d.need.wf = 10; }
      else { const k = (i - 1) / 2; d.items.tr = slice(L.tr, 10 * k, 10 * k + 10); d.need.tr = 10; }
      if (i % every === 0) { d.items.writing = slice(L.writing, w, w + 1); d.need.writing = 1; w++; }
      else { d.items.reading = slice(L.reading, r, r + 1); d.need.reading = 1; r++; }
      for (const k of MEM) for (const id of d.items[k]) { planned[id] = date; kindOf[id] = k; }
      days.push(d);
    }
    cache = {days, planned, kindOf, L, end: add(s.start, n - 1), totals: {writing: w, reading: r}};
    cacheKey = key;
    return cache;
  }


  // ---- spaced repetition ----
  // srs[id] = {learned, step, due, last, hist:[dates], from}. step 0 = just learned (due +1 day);
  // each "remember" moves one step along 1, 3, 7, 14, 30 days from learning; "not yet" goes back to step 0.
  const GAP = [1, 2, 4, 7, 16];                         // days between reviews = differences of IV
  function rec(id) {
    const r = ST.s.srs[id];
    if (r && r.learned && r.step == null) { r.step = 0; r.due = add(r.learned, 1); r.hist = r.hist || []; }
    return r;
  }
  function learn(id, from) {
    const today = ST.today();
    if (!rec(id)) ST.s.srs[id] = {learned: today, step: 0, due: add(today, 1), hist: [], from};
  }
  function grade(id, ok) {
    const today = ST.today();
    let r = rec(id);
    if (!r) { ST.s.srs[id] = r = {learned: today, step: 0, due: add(today, 1), hist: [], from: "card"}; if (!ok) { ST.save(); return r; } }
    if (ok) { r.step = Math.min(r.step + 1, IV.length); r.due = r.step >= IV.length ? null : add(today, GAP[r.step]); }
    else { r.step = 0; r.due = add(today, 1); }
    r.last = today; if (!r.hist.includes(today)) r.hist.push(today);
    ST.save(); return r;
  }
  // Items to review on a date: past = what was reviewed that day; today = everything due (incl. overdue) and
  // what was already reviewed today; future = next due date of learned items, planned dates for the rest.
  function reviewIds(date) {
    const today = ST.today(), srs = ST.s.srs, out = [];
    if (date <= today) {
      for (const id of Object.keys(srs)) {
        const r = rec(id); if (!r.learned) continue;
        if (date < today ? r.hist.includes(date) : (r.last === today || (r.due && r.due <= today))) out.push(id);
      }
      return out;
    }
    const planned = build().planned;
    for (const id of Object.keys(srs)) { const r = rec(id); if (r.due === date) out.push(id); }
    for (const id of Object.keys(planned)) {
      if (srs[id]) continue;
      const b = planned[id] >= today ? planned[id] : today;
      if (IV.includes(diff(b, date))) out.push(id);
    }
    return out;
  }
  // ---- rolling queue ----
  // Each day has fixed slots (new words, idiom, collocations, phrasal verbs, one practice set: word formation OR
  // transformation, one long task: writing OR reading), so the daily time never grows. The plan's pieces are a
  // queue per slot: a piece not ticked on its day takes the same slot the next day, replacing that day's piece,
  // and everything after it in that slot moves back one day. A piece keeps its key (planned date|kind);
  // s.done[planned][kind] holds the date it was ticked (true from older versions = its planned date).
  const SLOTS = [["vocab", ["vocab"]], ["idiom", ["idiom"]], ["colloc", ["colloc"]], ["phrasal", ["phrasal"]], ["practice", ["wf", "tr"]], ["long", ["writing", "reading"]]];
  const eff = () => { const t = ST.today(), s = ST.s.start; return t > s ? t : s; };   // before the start, ticks count for day 1
  const doneOn = (orig, kind) => { const v = (ST.s.done[orig] || {})[kind]; return v === true ? orig : v || null; };
  let qCache = null, qKey = "";
  function queue() {
    const P = build(), T = eff(), key = JSON.stringify([cacheKey, T, ST.s.done]);
    if (qCache && key === qKey) return qCache;
    const past = {}, future = {};
    for (const [slot, kinds] of SLOTS) {
      const list = [];
      for (const d of P.days) for (const k of kinds) if (k in d.items && d.items[k].length && (d.need[k] ?? NEED[k])) list.push({orig: d.date, kind: k, ids: d.items[k], need: d.need[k] ?? NEED[k]});
      let p = 0;
      for (let d = ST.s.start; d <= T; d = add(d, 1)) {
        while (p < list.length && doneOn(list[p].orig, list[p].kind) && doneOn(list[p].orig, list[p].kind) < d) p++;
        if (p >= list.length) break;
        (past[d] = past[d] || {})[slot] = list[p];
        if (d < T && doneOn(list[p].orig, list[p].kind) === d) p++;
      }
      future[slot] = list.slice(p + 1).filter(c => !doneOn(c.orig, c.kind));
    }
    const left = Math.max(0, ...Object.values(future).map(a => a.length));
    qCache = {past, future, end: [P.end, add(T, left)].sort().pop()}; qKey = key;
    return qCache;
  }
  const endDate = () => queue().end;
  function tasksFor(date) {
    const Q = queue(), T = eff(), out = [];
    let picks = {};
    if (date <= T) picks = Q.past[date] || {};
    else { const k = diff(T, date); for (const [slot] of SLOTS) { const c = Q.future[slot][k - 1]; if (c) picks[slot] = c; } }
    for (const [slot] of SLOTS) {
      const c = picks[slot]; if (!c) continue;
      const [en, vi] = LABEL[c.kind](c.need);
      out.push({key: c.orig + "|" + c.kind, orig: c.orig, date, kind: c.kind, en, vi, min: minOf(c.kind, c.need), ids: c.ids, need: c.need, missing: c.need - c.ids.length});
    }
    if (date >= ST.s.start) {
      const ids = reviewIds(date);
      if (ids.length) { const [en, vi] = LABEL.review(ids.length); out.splice(Math.min(out.length, 4), 0, {key: date + "|review", date, kind: "review", en, vi, min: minOf("review", ids.length), ids, need: ids.length, missing: 0}); }
    }
    return out;
  }
  // Only the current day's tasks can be ticked; earlier days are history, later days are a forecast.
  const canTick = t => t.kind === "review" ? t.date === ST.today() : t.date === eff();
  function isDone(t) {
    if (t.kind === "review") {
      const today = ST.today();
      if (t.date < today) return true;                  // past review lists only hold what was reviewed
      if (t.date > today) return false;
      return t.ids.every(id => { const r = rec(id); return r && r.last === today; });
    }
    const on = doneOn(t.orig || t.date, t.kind);
    return !!on && (t.date >= eff() || on === t.date);
  }
  function setDone(t, v) {
    const s = ST.s, today = ST.today(), orig = t.orig || t.date;
    if (t.kind === "review") {                           // ticking = "remember" for every item not reviewed yet today
      if (v && t.date === today) for (const id of t.ids) { const r = rec(id); if (!r || r.last !== today) grade(id, true); }
      ST.save(); return;
    }
    if (v && doneOn(orig, t.kind)) return;               // already done: keep the day it was done
    s.done[orig] = s.done[orig] || {};
    if (v) s.done[orig][t.kind] = eff(); else delete s.done[orig][t.kind];
    if (MEM.includes(t.kind)) for (const id of t.ids) {
      if (v) learn(id, t.key);
      else { const r = s.srs[id]; if (r && r.from === t.key && r.learned === today && !(r.hist && r.hist.length)) delete s.srs[id]; }
    }
    ST.save();
  }
  // A piece shown on a past day that was not ticked that day: it moved on to the next day.
  const carriedAway = t => t.kind !== "review" && t.ids.length && t.date < eff() && !isDone(t);
  // A piece shown today or later that was planned for an earlier day.
  const carriedIn = t => t.kind !== "review" && t.orig && t.orig < t.date;
  return {IV, MEM, MIN, build, tasksFor, carriedAway, carriedIn, canTick, endDate, eff, reviewIds, isDone, setDone, grade, learn, rec, add, diff, pd, fmt};
})();