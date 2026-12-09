// Registry for learning data. Data files call RV.data(name, columns, rows).
// Rows may be arrays (mapped onto columns) or plain objects (columns = null).
window.RV = {
  sets: {},
  // Calling data() again with the same name appends (vocab is split into one file per level).
  data(name, cols, rows) {
    this.sets[name] = (this.sets[name] || []).concat(rows.map(r => cols ? Object.fromEntries(cols.map((c, i) => [c, r[i]])) : r));
  },
  // Word formation: one call per word family. rows = [answer(s "a|b"), sentence with ____, meaning of answer, model translation, level, topic]
  wf(base, forms, rows) {
    this.data("wordform", ["ans", "s", "vi", "s_vi", "lv", "tp"], rows);
    const S = this.sets.wordform; for (let i = S.length - rows.length; i < S.length; i++) Object.assign(S[i], {base, forms});
  },
  // Transformation: one call per structure. rows = [original, KEY, accepted answers "a|b", required fragments "x|y", topic]
  tr(pattern, explain, lv, rows) {
    this.data("transform", ["orig", "key", "answers", "must", "tp"], rows);
    const S = this.sets.transform; for (let i = S.length - rows.length; i < S.length; i++) Object.assign(S[i], {pattern, explain, note: explain.split(/[.:;]/)[0], lv});
  },
  // Extra phrasal-verb examples keyed by the phrase (data/phrasal-ex.js); kept apart so the quizzes still use the first example.
  pvex(map) { this.pvMore = map; },
  T: {work: "Work & study", succ: "Success & failure", feel: "Feelings & character", money: "Money & business", time: "Time & change", comm: "Communication", media: "Media & technology", life: "Society & life", env: "Environment & nature", health: "Health & body", travel: "Travel & culture"},
  TVI: {work: "Học tập & công việc", succ: "Thành công & thất bại", feel: "Cảm xúc & tính cách", money: "Tiền bạc & kinh doanh", time: "Thời gian & thay đổi", comm: "Giao tiếp", media: "Truyền thông & công nghệ", life: "Xã hội & đời sống", env: "Môi trường & thiên nhiên", health: "Sức khỏe & cơ thể", travel: "Du lịch & văn hóa"},
  LV: ["All levels", "Foundation", "Intermediate", "Advanced"],
  slug: s => String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
  // Give every item a stable id made from its text, and turn "a|b" strings into arrays.
  prepare() {
    const S = this.sets, sl = this.slug;
    const pre = {idioms: "id", collocations: "co", phrasal: "pv"};
    (S.vocab || []).forEach(x => { x.id = x.id || "vo:" + sl(x.w); });
    for (const [k, p] of Object.entries(pre)) (S[k] || []).forEach(x => { x.id = x.id || p + ":" + sl(x.t); });
    (S.phrasal || []).forEach(x => { x.more = (this.pvMore || {})[x.t] || []; });
    (S.wordform || []).forEach(x => {
      if (typeof x.ans === "string") x.ans = x.ans.split("|");
      x.id = x.id || "wf:" + sl(x.base + "-" + x.ans[0]);
    });
    (S.transform || []).forEach(x => {
      if (typeof x.answers === "string") x.answers = x.answers.split("|");
      if (typeof x.must === "string") x.must = x.must.split("|");
      x.id = x.id || "tr:" + sl(x.key + "-" + x.orig.split(" ").slice(0, 5).join(" "));
    });
    // Same id twice (same word in two sentences): number the later ones, in file order, so ids stay stable.
    const seen = new Set();
    Object.values(S).flat().forEach(x => { if (!x.id) return; let id = x.id, n = 2; while (seen.has(id)) id = x.id + "-" + n++; x.id = id; seen.add(id); });
  }
};
