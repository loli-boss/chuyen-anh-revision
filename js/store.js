// Local progress (this device only). One key "rv2", versioned.
// Old keys from the first version (rv-known, rv-best, rv-wf, rv-tr, rv-drafts, rv-wsel) are migrated once and left in place.
window.ST = (() => {
  const KEY = "rv2";
  // "?today=2026-12-20" in the address pretends it is another day (for checking the plan).
  const fake = (new URLSearchParams(location.search).get("today") || "").match(/^\d{4}-\d{2}-\d{2}$/);
  const today = () => { if (fake) return fake[0]; const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
  const defaults = () => ({
    v: 2, start: "2026-12-11", weeks: 8, writingEvery: 2,
    known: {}, best: {}, srs: {}, done: {}, results: {}, reading: {},
    inputs: {wf: {}, tr: {}}, drafts: {}, wsel: "wr04", migrated: false
  });
  const read = k => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } };
  const merge = s => { const d = defaults(); const o = Object.assign(d, s || {}); o.inputs = Object.assign(d.inputs, (s && s.inputs) || {}); return o; };
  let s = merge(read(KEY));

  function migrate() {
    if (s.migrated) return;
    const S = RV.sets, WF = S.wordform || [], TR = S.transform || [], WR = S.writing || [];
    const map = {ID: "id", CO: "co", PV: "pv"};
    const oldKnown = read("rv-known") || {};
    for (const k of Object.keys(oldKnown)) {
      const [sec, ...rest] = k.split(":"), term = rest.join(":");
      if (map[sec]) s.known[map[sec] + ":" + RV.slug(term)] = 1;
      else if (sec === "WF") { const w = WF.find(x => x.base + x.ans.join("|") === term || x.base + x.ans[0] === term); if (w) s.known[w.id] = 1; }
    }
    Object.assign(s.best, read("rv-best") || {});
    const wf = read("rv-wf") || {}; for (const i in wf) if (WF[i]) s.inputs.wf[WF[i].id] = wf[i];
    const tr = read("rv-tr") || {}; for (const i in tr) if (TR[i]) s.inputs.tr[TR[i].id] = tr[i];
    const dr = read("rv-drafts") || {}; for (const i in dr) { const id = "wr" + String(+i + 1).padStart(2, "0"); if (WR.some(w => w.id === id)) s.drafts[id] = dr[i]; }
    const ws = read("rv-wsel"); if (typeof ws === "number" && ws >= 0 && ws < 9) s.wsel = "wr" + String(ws + 1).padStart(2, "0");
    s.migrated = true; save();
  }
  // s.updated = when the progress last really changed (used by js/sync.js to tell which copy is newer).
  const body = o => JSON.stringify(Object.assign({}, o, {updated: 0}));
  let last = body(s), onSave = null;
  function save() {
    const b = body(s);
    if (b !== last) { s.updated = new Date().toISOString(); last = b; if (onSave) setTimeout(onSave); }
    try { localStorage.setItem(KEY, JSON.stringify(s)); return true; } catch (e) { return false; }
  }
  // Replace everything with a copy from the server (keeps its own s.updated).
  function replace(d) { s = merge(d); s.migrated = true; last = body(s); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }

  function exportData() {
    const blob = new Blob([JSON.stringify({app: "english-revision", v: 2, exported: new Date().toISOString(), data: s}, null, 2)], {type: "application/json"});
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = "english-revision-backup-" + today() + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  }
  // Returns {ok, summary|error, apply()} so the page can show a preview before overwriting.
  function parseBackup(text) {
    let o; try { o = JSON.parse(text); } catch (e) { return {ok: false, error: "File không phải JSON hợp lệ (not valid JSON)."}; }
    if (!o || o.app !== "english-revision" || o.v !== 2 || typeof o.data !== "object") return {ok: false, error: "Không phải file sao lưu của site này (not a backup from this site)."};
    const d = o.data, n = x => Object.keys(x || {}).length;
    const days = Object.values(d.done || {}).reduce((a, x) => a + n(x), 0);
    return {ok: true, summary: {exported: o.exported, known: n(d.known), srs: n(d.srs), tasks: days, drafts: n(d.drafts)},
      apply() { s = merge(d); s.migrated = true; save(); }};
  }
  return {
    get s() { return s; }, save, replace, migrate, today, exportData, parseBackup,
    set onSave(f) { onSave = f; },
    set(path, val) { const ks = path.split("."); let o = s; while (ks.length > 1) { const k = ks.shift(); o = o[k] = o[k] || {}; } o[ks[0]] = val; save(); }
  };
})();

// In-page yes/no question (window.confirm is blocked or auto-cancelled in some embedded browsers).
// ASK(en, vi, {ok, okVi, danger}) resolves true only when the OK button is pressed.
window.ASK = (en, vi, o = {}) => new Promise(done => {
  const d = document.createElement("dialog");
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  d.innerHTML = `<h3>${esc(en)}<span class="vi-sub">${esc(vi)}</span></h3>
    <div class="row" style="margin-top:16px"><button class="btn main${o.danger ? " danger" : ""}" value="ok">${esc(o.ok || "OK")}<span class="vi-sub">${esc(o.okVi || "Đồng ý")}</span></button>
    <button class="btn" value="no">Cancel<span class="vi-sub">Hủy</span></button></div>`;
  d.addEventListener("click", e => { const b = e.target.closest("button"); if (b) d.close(b.value); });
  d.addEventListener("close", () => { done(d.returnValue === "ok"); d.remove(); });
  document.body.appendChild(d); d.showModal(); d.querySelector('[value="no"]').focus();
});