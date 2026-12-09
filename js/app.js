{
RV.prepare();
ST.migrate();
const T = RV.T, LV = RV.LV, S = RV.sets;
const SEC = {VO: S.vocab || [], ID: S.idioms, CO: S.collocations, PV: S.phrasal};
const WF = S.wordform, TR = S.transform, WR = S.writing;
const CEFR = {A1: 1, A2: 1, B1: 2, B2: 2, C1: 3, C2: 3};
const lvn = x => typeof x.lv === "number" ? x.lv : CEFR[x.lv] || 2;
const st = {lv: 0, tp: "all", q: "", page: {VO: 1}, set: {WF: 0, TR: 0}};
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const mk = s => esc(s).replace(/\[(.+?)\]/g, "<mark>$1</mark>");
const keyOf = s => s.match(/\[(.+?)\]/)[1];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const badge = l => `<span class="lv l${l}">${LV[l]}</span>`;
const cefr = x => typeof x.lv === "string" ? `<span class="lv l${lvn(x)}">${x.lv}</span>` : badge(x.lv);
const tpl = k => `${esc(T[k] || k)}`;
const P = () => ST.s; // progress object

const TABS = [["today", "Today"], ["calendar", "Calendar"], ["cards", "Flashcards"], ["vocab", "Vocabulary", "VO"], ["idioms", "Idioms", "ID"], ["collocations", "Collocations", "CO"], ["phrasal", "Phrasal verbs", "PV"], ["wordform", "Word formation", "WF"], ["transform", "Transformation", "TR"], ["reading", "Reading", "RD"], ["writing", "Writing"], ["subs", "Submissions"]];
const TVI = {today: "Hôm nay", calendar: "Lịch học", cards: "Thẻ ghi nhớ", lessons: "Bài học", practice: "Luyện tập", vocab: "Từ vựng", idioms: "Thành ngữ", collocations: "Cụm từ cố định", phrasal: "Cụm động từ", wordform: "Dạng từ", transform: "Viết lại câu", reading: "Đọc hiểu", writing: "Viết luận", subs: "Bài nộp"};
// Five main sections; Lessons and Practice open their sub-sections. Submissions sits under Writing.
const ICON = {
  today: '<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="6.5" fill="#f6a5bb"/><g stroke="#8fb0e8" stroke-width="2.6" stroke-linecap="round"><path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.8 2.8M22.4 22.4l2.8 2.8M6.8 25.2l2.8-2.8M22.4 9.6l2.8-2.8"/></g></svg>',
  calendar: '<svg viewBox="0 0 32 32"><rect x="4" y="6" width="24" height="22" rx="5" fill="#fbd3de"/><rect x="4" y="6" width="24" height="7" rx="3.5" fill="#f08aa6"/><path d="M10 3.5v5M22 3.5v5" stroke="#f08aa6" stroke-width="2.6" stroke-linecap="round"/><g fill="#fff"><rect x="8.5" y="16" width="4" height="3.4" rx="1"/><rect x="14" y="16" width="4" height="3.4" rx="1"/><rect x="19.5" y="16" width="4" height="3.4" rx="1"/><rect x="8.5" y="21.5" width="4" height="3.4" rx="1"/><rect x="14" y="21.5" width="4" height="3.4" rx="1"/></g></svg>',
  cards: '<svg viewBox="0 0 32 32"><rect x="9" y="4" width="17" height="22" rx="4" fill="#bcd0f5" transform="rotate(10 17 15)"/><rect x="6" y="6" width="17" height="22" rx="4" fill="#fff" stroke="#8fb0e8" stroke-width="2.2"/><path d="M14.5 21.5s-4.5-2.8-4.5-5.7a2.4 2.4 0 0 1 4.5-1.2 2.4 2.4 0 0 1 4.5 1.2c0 2.9-4.5 5.7-4.5 5.7z" fill="#f08aa6"/></svg>',
  lessons: '<svg viewBox="0 0 32 32"><path d="M4 8c4-2 8-2 12 1v18c-4-3-8-3-12-1z" fill="#bcd0f5"/><path d="M28 8c-4-2-8-2-12 1v18c4-3 8-3 12-1z" fill="#fbd3de"/><path d="M16 9v18" stroke="#8fb0e8" stroke-width="2"/></svg>',
  practice: '<svg viewBox="0 0 32 32"><rect x="5" y="5" width="18" height="23" rx="4" fill="#fff" stroke="#8fb0e8" stroke-width="2.2"/><path d="M9 11h10M9 15.5h10M9 20h6" stroke="#bcd0f5" stroke-width="2.2" stroke-linecap="round"/><path d="M26.5 9.5l2 2-10 10-3 1 1-3z" fill="#f08aa6"/></svg>'};
const NAV = [["today"], ["calendar"], ["cards"], ["lessons", ["vocab", "idioms", "collocations", "phrasal"]], ["practice", ["wordform", "transform", "reading", "writing"]]];
const NAME = Object.fromEntries(TABS.map(t => [t[0], t[1]])); NAME.lessons = "Lessons"; NAME.practice = "Practice";
const groupOf = id => id === "subs" ? "practice" : (NAV.find(g => g[0] === id || (g[1] || []).includes(id)) || ["today"])[0];
const lastKid = {lessons: "vocab", practice: "wordform"};function pass(lv, tp, text) { return (!st.lv || lv === st.lv) && (st.tp === "all" || tp === st.tp) && (!st.q || text.toLowerCase().includes(st.q)); }
// A task opened from Today/Calendar ("#idioms?d=2026-12-11") shows only that task's items.
const KIND = {vocab: "vocab", idioms: "idiom", collocations: "colloc", phrasal: "phrasal", wordform: "wf", transform: "tr", writing: "writing", reading: "reading", cards: "review"};
const SECID = {VO: "vocab", ID: "idioms", CO: "collocations", PV: "phrasal", WF: "wordform", TR: "transform"};
let focus = null, cur = "today";
const parseHash = () => { const [id, qs] = (location.hash || "#today").slice(1).split("?"); return {id, p: new URLSearchParams(qs || "")}; };
function sel(sec, arr, textOf) {
  if (focus && focus.sec === sec) { const order = focus.task.ids; return arr.filter(x => order.includes(x.id)).sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id)); }
  return arr.filter(x => pass(lvn(x), x.tp, textOf(x)));
}
function drawFocus() {
  const el = $("focusBar");
  if (!focus) { el.innerHTML = ""; el.className = ""; return; }
  const t = focus.task, done = PLAN.isDone(t);
  SCHED.remember([t]);
  el.className = "focusbar";
  el.innerHTML = `<div><b>${esc(t.en)}</b> · ${SCHED.dmy(t.date)} · ${t.min}'<span class="vi-sub">${esc(t.vi)}: bộ bài của ngày ${SCHED.dmy(t.date)}</span></div>
    <div class="row">${t.kind === "review" ? "" : `<label><input type="checkbox" data-task="${esc(t.key)}" ${done ? "checked" : ""} ${PLAN.canTick(t) ? "" : "disabled"}> Mark done<span class="vi-sub">Đánh dấu xong</span></label>`}
    <a class="btn" href="#today">← Today<span class="vi-sub">Hôm nay</span></a><a class="btn" href="#${focus.sec}">Show everything<span class="vi-sub">Xem tất cả</span></a></div>`;
}
function drawTabs() {
  const best = P().best, g = groupOf(cur);
  $("tabs").innerHTML = NAV.map(([id]) => `<a href="#${id === g ? cur : id}" class="app${id === g ? " on" : ""}" ${id === g ? 'aria-current="page"' : ""}><span class="ico">${ICON[id]}</span><span class="lbl">${NAME[id]}<span class="vi-sub">${TVI[id]}</span></span></a>`).join("");
  const kids = (NAV.find(x => x[0] === g) || [])[1];
  const pill = id => { const k = (TABS.find(t => t[0] === id) || [])[2]; return `<a href="#${id}" class="${id === cur || (id === "writing" && cur === "subs") ? "on" : ""}">${NAME[id]}<span class="vi-sub">${TVI[id]}</span>${k && best[k] != null ? `<small>${best[k]}%</small>` : ""}</a>`; };
  $("subtabs").innerHTML = kids ? `<div class="pills">${kids.map(pill).join("")}</div>` + (cur === "writing" || cur === "subs" ? `<div class="pills mini"><a href="#writing" class="${cur === "writing" ? "on" : ""}">Essays<span class="vi-sub">Viết bài</span></a><a href="#subs" class="${cur === "subs" ? "on" : ""}">Submissions<span class="vi-sub">Bài nộp</span></a></div>` : "") : "";
  $("subtabs").hidden = !kids;
  const C = window.RV_CONFIG || {}, goal = C.countdownDate || "2027-06-01", left = Math.max(0, PLAN.diff(ST.today(), goal));
  $("heroDates").innerHTML = `<span class="cd-l">Countdown to:</span> ${esc(C.countdownLabel || "June 2027")}<small class="cd-n">${left} days left · còn ${left} ngày</small>`;
  $("bests").innerHTML = TABS.filter(t => t[2]).map(([, n, k]) => `<li>${n}: ${best[k] != null ? `<b>${best[k]}%</b> best` : "not checked yet"}</li>`).join("");
}
function route() {
  let {id, p} = parseHash();
  if (lastKid[id]) { id = lastKid[id]; history.replaceState(null, "", "#" + id); }
  if (!TABS.some(t => t[0] === id)) id = "today";
  const g = groupOf(id); if (lastKid[g]) lastKid[g] = id === "subs" ? "writing" : id;
  cur = id; focus = null;
  const d = p.get("d");
  if (d && KIND[id]) {
    const t = PLAN.tasksFor(d).find(x => x.kind === KIND[id]);
    if (t && t.ids.length) {
      focus = {sec: id, task: t};
      if (id === "writing") ST.set("wsel", t.ids[0]);
      if (id === "reading") ST.set("rsel", t.ids[0]);
      if (id === "cards") $("deckSel").value = "due";
    }
  }
  document.querySelectorAll("main section").forEach(s => s.classList.toggle("on", s.id === id));
  $("filters").hidden = id === "today" || id === "calendar" || id === "subs" || (focus && id !== "writing" && id !== "reading");
  renderAll();
  window.scrollTo(0, 0);
}

// filters
$("lvChips").innerHTML = LV.map((n, i) => `<button class="chip" data-lv="${i}" aria-pressed="${i === 0}">${n}${i ? `<span class="vi-sub">${["", "A2", "B1–B2", "C1"][i]}</span>` : ""}</button>`).join("");
$("tpSel").innerHTML = `<option value="all">All topics</option>` + Object.entries(T).map(([k, v]) => `<option value="${k}">${v} · ${RV.TVI[k]}</option>`).join("");
const refilter = () => { st.page.VO = 1; st.set.WF = st.set.TR = 0; renderAll(); };
$("lvChips").addEventListener("click", e => { const b = e.target.closest("[data-lv]"); if (!b) return; st.lv = +b.dataset.lv; document.querySelectorAll("[data-lv]").forEach(x => x.setAttribute("aria-pressed", x === b)); refilter(); });
$("tpSel").addEventListener("change", e => { st.tp = e.target.value; refilter(); });
$("search").addEventListener("input", e => { st.q = e.target.value.trim().toLowerCase(); refilter(); });

function saveScore(k, pct) {
  if (P().best[k] == null || pct > P().best[k]) ST.set("best." + k, pct);
  drawTabs();
}

// vocabulary
const vtxt = x => [x.w, x.vi, x.ex, x.forms].join(" ");
const formsHtml = f => f ? `<ul class="forms">${f.split(/;\s*/).map(s => { const m = s.match(/^(.+?)\s*\(([^)]+)\):\s*(.*)$/); return m ? `<li><b>${esc(m[1])}</b> <i>${esc(m[2])}</i> ${esc(m[3])}</li>` : `<li>${esc(s)}</li>`; }).join("")}</ul>` : "";
function renderVocab() {
  const rows = sel("vocab", SEC.VO, vtxt), n = focus ? rows.length : st.page.VO * 60;
  $("L_VO").innerHTML = rows.length ? rows.slice(0, n).map(x => `<div class="item"><div class="meta">${cefr(x)}<span class="tp">${tpl(x.tp)}</span></div><h3>${esc(x.w)} <span class="pos">${esc(x.pos)}</span> <span class="ipa">${esc(x.ipa)}</span></h3><div class="vi">${esc(x.vi)}</div><div class="ex">${mk(x.ex)}<span class="vi-sub">${esc(x.ex_vi)}</span></div>${x.forms ? `<details class="fam"><summary>Other forms · Dạng khác</summary>${formsHtml(x.forms)}</details>` : ""}</div>`).join("") : `<div class="empty">Nothing matches these filters.<span class="vi-sub">Không có từ nào khớp bộ lọc.</span></div>`;
  $("M_VO").innerHTML = rows.length > n ? `<button class="btn" id="moreVO">Show more (${rows.length - n} left)<span class="vi-sub">Xem thêm</span></button>` : "";
  if ($("moreVO")) $("moreVO").onclick = () => { st.page.VO++; renderVocab(); };
  EX.panel($("C_VO"), "VO", rows, SEC.VO, pct => saveScore("VO", pct));
}

// idioms / collocations / phrasal lists + check
const txt = x => [x.t, x.vi, x.en, x.ex].join(" ");
function renderList(k) {
  const rows = sel(SECID[k], SEC[k], txt);
  $("L_" + k).innerHTML = rows.length ? rows.map(x => `<div class="item"><div class="meta">${badge(x.lv)}<span class="tp">${tpl(x.tp)}</span></div><h3>${esc(x.t)}</h3><div class="vi">${esc(x.vi)}</div><div class="en">${esc(x.en)}</div>${x.more && x.more.length ? `<ol class="exs">${[x.ex, ...x.more].map(e => `<li>${mk(e)}</li>`).join("")}</ol>` : `<div class="ex">${mk(x.ex)}</div>`}</div>`).join("") : `<div class="empty">Nothing matches these filters. Try another level or topic.</div>`;
  if (k === "PV") { EX.panel($("C_PV"), "PV", rows, SEC.PV, pct => saveScore("PV", pct)); return; }
  $("C_" + k).innerHTML = `<h3>Check this part <span class="vi-sub">Kiểm tra phần này</span></h3><p class="tp">10 questions from the ${rows.length} item${rows.length === 1 ? "" : "s"} shown above. Answer every question to unlock Submit.</p><button class="btn main" data-start="${k}">Start the check</button><div id="Q_${k}"></div>`;
}
const quiz = {};
function makeQuiz(k) {
  const all = SEC[k];
  let pool = sel(SECID[k], all, txt);
  if (pool.length < 4) pool = [...pool, ...shuffle(all.filter(y => !pool.includes(y))).slice(0, 4 - pool.length)];
  quiz[k] = shuffle(pool).slice(0, 10).map((x, i) => {
    const others = shuffle(all.filter(y => y !== x));
    if (i % 2 === 0) {
      const key = keyOf(x.ex), opts = [key];
      for (const y of others) { const kk = keyOf(y.ex); if (!opts.some(o => o.toLowerCase() === kk.toLowerCase())) opts.push(kk); if (opts.length === 4) break; }
      return {t: "Fill the gap:", q: esc(x.ex).replace(/\[(.+?)\]/, "_______"), opts: shuffle(opts), a: key, x};
    }
    return {t: "What does the highlighted expression mean?", q: mk(x.ex), opts: shuffle([x.en, ...others.slice(0, 3).map(y => y.en)]), a: x.en, x};
  });
  $("Q_" + k).innerHTML = quiz[k].map((q, i) => `<div class="q"><p>${i + 1}. ${q.t} ${q.q}</p><div class="opts">${q.opts.map(o => `<label><input type="radio" name="${k}${i}" value="${esc(o)}"><span>${esc(o)}</span></label>`).join("")}</div><div class="fb" id="F_${k}${i}"></div></div>`).join("") + `<div class="row" style="margin-top:14px"><button class="btn main" data-submit="${k}" disabled>Submit answers</button><button class="btn" data-start="${k}">New questions</button><span class="score" id="S_${k}"></span></div>`;
}
function markQuiz(k) {
  let right = 0;
  quiz[k].forEach((q, i) => {
    const sel = document.querySelector(`input[name="${k}${i}"]:checked`), v = sel ? sel.value : null;
    document.querySelectorAll(`input[name="${k}${i}"]`).forEach(inp => { const lab = inp.parentElement; lab.classList.remove("right", "wrong"); if (inp.value === q.a) lab.classList.add("right"); else if (inp.checked) lab.classList.add("wrong"); });
    const ok = v === q.a; if (ok) right++;
    $(`F_${k}${i}`).innerHTML = ok ? `<span class="good">Correct.</span> ${esc(q.x.t)}: ${esc(q.x.vi)}` : `<span class="badc">Not quite.</span> Answer: <b>${esc(q.a)}</b>. ${esc(q.x.t)} = ${esc(q.x.vi)}. Example: ${mk(q.x.ex)}`;
  });
  const pct = Math.round(right / quiz[k].length * 100);
  $("S_" + k).textContent = `${right} / ${quiz[k].length} (${pct}%)`;
  saveScore(k, pct);
}
document.addEventListener("click", e => {
  const s = e.target.closest("[data-start]"); if (s) { makeQuiz(s.dataset.start); return; }
  const m = e.target.closest("[data-submit]"); if (m && !m.disabled) markQuiz(m.dataset.submit);
});
document.addEventListener("change", e => {
  const m = e.target.name && e.target.name.match(/^(ID|CO)\d+$/); if (!m) return;
  const k = m[1], b = document.querySelector(`[data-submit="${k}"]`);
  if (b) b.disabled = !quiz[k].every((q, i) => document.querySelector(`input[name="${k}${i}"]:checked`));
});

// answer normalising
const norm = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\bcan't\b/g, "cannot").replace(/\bwon't\b/g, "will not").replace(/n't\b/g, " not").replace(/\bi'd\b/g, "i would").replace(/\b(it|that|there|he|she|what)'s\b/g, "$1 is").replace(/\bi'm\b/g, "i am").replace(/'re\b/g, " are").replace(/'ve\b/g, " have").replace(/'ll\b/g, " will").replace(/rumor/g, "rumour").replace(/realiz/g, "realis").replace(/apologiz/g, "apologis").replace(/[^a-z' ]/g, " ").replace(/\s+/g, " ").trim();
const tight = s => s.toLowerCase().replace(/[^a-z]/g, "");

// practice sets (word formation: 10 per set, transformation: 5 per set). Check unlocks when every box is filled.
function setNav(k, rows, size) {
  const n = Math.ceil(rows.length / size);
  if (focus || n <= 1) { $("N_" + k).innerHTML = ""; return [rows]; }
  if (st.set[k] >= n) st.set[k] = 0;
  $("N_" + k).innerHTML = `<div class="row"><span class="tp">Set · Bộ</span>${Array.from({length: n}, (_, i) => `<button class="chip" data-set="${k}:${i}" aria-pressed="${i === st.set[k]}">${i + 1}</button>`).join("")}</div>`;
  return [rows.slice(st.set[k] * size, st.set[k] * size + size)];
}
document.addEventListener("click", e => { const b = e.target.closest("[data-set]"); if (!b) return; const [k, i] = b.dataset.set.split(":"); st.set[k] = +i; k === "WF" ? renderWF() : renderTR(); });
const chunk = (a, n) => Array.from({length: Math.ceil(a.length / n)}, (_, i) => a.slice(i * n, i * n + n));
function lockCheck(box) {
  const b = box.querySelector("[data-pcheck]"); if (!b || b.dataset.done) return;
  const full = [...box.querySelectorAll("input[type=text],textarea")].every(n => n.value.trim());
  b.disabled = !full; box.querySelector("[data-plock]").hidden = full;
}
const checkRow = (k, i, n) => `<div class="row pfoot"><button class="btn main" data-pcheck="${k}:${i}" disabled>Check this set<span class="vi-sub">Kiểm tra bộ này</span></button><span class="tp" data-plock>Fill in all ${n} boxes to unlock Check. · Điền hết ${n} ô để mở nút Kiểm tra.</span><span class="score" data-pscore></span></div>`;

let wfSets = [];
function renderWF() {
  const inp = P().inputs, rows = sel("wordform", WF, x => [x.base, x.ans.join(" "), x.s, x.vi].join(" "));
  const sets = focus ? chunk(rows, 10) : setNav("WF", rows, 10);
  wfSets = sets;
  $("L_WF").innerHTML = rows.length ? sets.map((set, si) => `<div class="pset" data-pset="WF:${si}">${set.map(x => `<div class="drow wf2"><div><div class="meta">${badge(x.lv)}<span class="tp">${tpl(x.tp)}</span></div>${esc(x.s).replace("____", "<b>______</b>")} <span class="base">(${esc(x.base)})</span></div>
    <input type="text" data-wf="${esc(x.id)}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Word for ${esc(x.base)}" placeholder="word · từ" value="${esc((inp.wf || {})[x.id] || "")}">
    <textarea data-wfvi="${esc(x.id)}" rows="2" aria-label="Your Vietnamese translation" placeholder="Your translation of the whole sentence · Bản dịch cả câu của bạn">${esc((inp.wfvi || {})[x.id] || "")}</textarea>
    <div class="ans" data-ans="${esc(x.id)}"></div></div>`).join("")}${checkRow("WF", si, set.length * 2)}</div>`).join("") : `<div class="empty">Nothing matches these filters.</div>`;
  document.querySelectorAll("#L_WF .pset").forEach(lockCheck);
}
$("L_WF").addEventListener("input", e => {
  const t = e.target;
  if (t.dataset.wf) ST.set("inputs.wf." + t.dataset.wf, t.value);
  if (t.dataset.wfvi) ST.set("inputs.wfvi." + t.dataset.wfvi, t.value);
  const box = t.closest(".pset"); if (box) lockCheck(box);
});
const ansBox = id => document.querySelector(`[data-ans="${CSS.escape(id)}"]`);
function checkWF(set, box) {
  let r = 0;
  set.forEach(x => {
    const v = tight(P().inputs.wf[x.id] || ""), ok = x.ans.some(a => tight(a) === v); if (ok) r++;
    ansBox(x.id).innerHTML = `${ok ? `<span class="good">Correct:</span> <b>${esc(x.ans.join(" / "))}</b>` : `<span class="badc">Not quite.</span> Answer: <b>${esc(x.ans.join(" / "))}</b>`} (${esc(x.vi)})
      <div class="model"><span class="tp">Model translation · Bản dịch mẫu:</span> ${esc(x.s_vi || "")}</div>
      ${x.forms ? `<details class="fam" open><summary>Word family of ${esc(x.base)} · Các dạng của từ</summary>${formsHtml(x.forms)}</details>` : ""}`;
  });
  done(box, "WF", r, set.length);
}
let trSets = [];
function renderTR() {
  const inp = P().inputs.tr, rows = sel("transform", TR, x => [x.pattern, x.orig, x.key, x.note].join(" "));
  const sets = focus ? chunk(rows, 5) : setNav("TR", rows, 5);
  trSets = sets;
  $("L_TR").innerHTML = rows.length ? sets.map((set, si) => `<div class="pset" data-pset="TR:${si}">${set.map(x => `<div class="tr"><div class="meta">${badge(x.lv)}<span class="tp">${tpl(x.tp)}</span></div><div>${esc(x.orig)} <span class="key">${esc(x.key)}</span></div><textarea data-id="${esc(x.id)}" aria-label="Your rewrite using ${esc(x.key)}" placeholder="Rewrite using ${esc(x.key)} · Viết lại với ${esc(x.key)}">${esc(inp[x.id] || "")}</textarea><div class="fb" data-ans="${esc(x.id)}"></div></div>`).join("")}${checkRow("TR", si, set.length)}</div>`).join("") : `<div class="empty">Nothing matches these filters.</div>`;
  document.querySelectorAll("#L_TR .pset").forEach(lockCheck);
}
$("L_TR").addEventListener("input", e => { const id = e.target.dataset.id; if (id) ST.set("inputs.tr." + id, e.target.value); const box = e.target.closest(".pset"); if (box) lockCheck(box); });
function checkTR(set, box) {
  let r = 0;
  set.forEach(x => {
    const v = norm(P().inputs.tr[x.id] || ""), exact = v && x.answers.some(a => norm(a) === v), must = x.must.every(m => v.includes(norm(m)));
    const verdict = exact ? `<span class="good">Correct.</span>` : must ? `<span class="warnc">Right structure, different wording (½ point).</span>` : `<span class="badc">The structure is missing.</span>`;
    r += exact ? 1 : must ? .5 : 0;
    ansBox(x.id).innerHTML = `${verdict} Answer: <b>${esc(x.answers[0])}</b>${x.answers.length > 1 ? `<span class="tp"> · also accepted: ${x.answers.slice(1).map(esc).join(" / ")}</span>` : ""}
      <div class="explain"><b>${esc(x.pattern)}</b><br>${esc(x.explain || x.note)}</div>`;
  });
  done(box, "TR", r, set.length);
}
function done(box, k, r, n) {
  const b = box.querySelector("[data-pcheck]"); b.disabled = true; b.dataset.done = 1;
  const pct = Math.round(r / n * 100);
  box.querySelector("[data-pscore]").textContent = `${r} / ${n} (${pct}%)`;
  saveScore(k, pct);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-pcheck]"); if (!b || b.disabled) return;
  const [k, i] = b.dataset.pcheck.split(":"), box = b.closest(".pset");
  k === "WF" ? checkWF(wfSets[+i], box) : checkTR(trSets[+i], box);
});

// flashcards (vocabulary, idioms, collocations, phrasal verbs) with spaced repetition
let deck = [], pos = 0;
const NAMES = {VO: "Vocabulary", ID: "Idiom", CO: "Collocation", PV: "Phrasal verb"};
function allCards() {
  const all = [];
  SEC.VO.forEach(x => all.push({id: x.id, k: "VO", f: x.w, sub: `${x.pos} · ${x.ipa}`, vi: x.vi, en: "", ex: x.ex, exvi: x.ex_vi, lv: lvn(x), lvTxt: x.lv, tp: x.tp}));
  ["ID", "CO", "PV"].forEach(k => SEC[k].forEach(x => all.push({id: x.id, k, f: x.t, sub: "", vi: x.vi, en: x.en, ex: x.ex, exvi: "", lv: x.lv, tp: x.tp})));
  return all;
}
const CARDS = allCards();
function buildDeck() {
  const d = $("deckSel").value, hide = $("hideKnown").checked, known = P().known, today = ST.today();
  let total;
  if (d === "due") {
    const ids = focus && focus.sec === "cards" ? focus.task.ids : PLAN.reviewIds(today);
    const due = new Set(ids);
    const list = CARDS.filter(c => due.has(c.id));
    total = list.length;
    deck = list.filter(c => { const r = PLAN.rec(c.id); return !r || r.last !== today; });
    $("deckStat").innerHTML = `<b>${total - deck.length}</b> of ${total} reviewed today · <span class="tp">đã ôn ${total - deck.length}/${total}</span>`;
    $("deckBar").style.width = (total ? (total - deck.length) / total * 100 : 0) + "%";
  } else {
    deck = CARDS.filter(c => (d === "all" || c.k === d) && pass(c.lv, c.tp, [c.f, c.vi, c.en, c.ex].join(" ")));
    total = deck.length;
    const kn = deck.filter(c => known[c.id]).length;
    if (hide) deck = deck.filter(c => !known[c.id]);
    $("deckStat").innerHTML = `<b>${kn}</b> of ${total} cards remembered${hide ? ` · ${deck.length} left` : ""}`;
    $("deckBar").style.width = (total ? kn / total * 100 : 0) + "%";
  }
  if (pos >= deck.length) pos = 0;
  showCard();
}
function showCard() {
  $("fc").classList.remove("flip");
  const c = deck[pos];
  if (!c) { $("fTerm").textContent = $("deckSel").value === "due" ? "All reviews done for today!" : "No cards match"; ["fMeta", "bMeta", "bEx", "fSub"].forEach(i => $(i).innerHTML = ""); $("bVi").textContent = $("deckSel").value === "due" ? "Hôm nay đã ôn xong." : ""; $("bEn").textContent = ""; return; }
  const r = PLAN.rec(c.id), nxt = r && r.due ? ` · next review ${SCHED.dmy(r.due)}` : r && r.step >= 5 ? " · mastered" : "";
  const m = `${c.lvTxt ? `<span class="lv l${c.lv}">${c.lvTxt}</span>` : badge(c.lv)}<span class="tp">${NAMES[c.k]} · ${tpl(c.tp)} · ${pos + 1}/${deck.length}${nxt}</span>`;
  $("fMeta").innerHTML = m; $("bMeta").innerHTML = m;
  $("fTerm").textContent = c.f; $("fSub").textContent = c.sub; $("bVi").textContent = c.vi; $("bEn").textContent = c.en;
  $("bEx").innerHTML = mk(c.ex) + (c.exvi ? `<span class="vi-sub">${esc(c.exvi)}</span>` : "");
}
const flip = () => $("fc").classList.toggle("flip");
const move = n => { if (!deck.length) return; pos = (pos + n + deck.length) % deck.length; showCard(); };
function gradeCard(ok) {
  const c = deck[pos]; if (!c) return;
  PLAN.grade(c.id, ok);
  if (ok) P().known[c.id] = 1; else delete P().known[c.id];
  ST.save();
  const leaves = $("deckSel").value === "due" || (ok && $("hideKnown").checked);
  if (leaves) buildDeck(); else move(1);
  if (cur === "cards") drawFocus();
}
$("fc").onclick = flip; $("next").onclick = () => move(1); $("prev").onclick = () => move(-1);
$("know").onclick = () => gradeCard(true);
$("again").onclick = () => gradeCard(false);
$("shuf").onclick = () => { deck = shuffle(deck); pos = 0; showCard(); };
$("deckSel").onchange = () => { pos = 0; buildDeck(); };
$("hideKnown").onchange = () => { pos = 0; buildDeck(); };
$("resetKnown").onclick = () => { P().known = {}; ST.save(); buildDeck(); };
document.addEventListener("keydown", e => {
  if (!$("cards").classList.contains("on") || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  const k = e.key.toLowerCase();
  if (e.key === " ") { e.preventDefault(); flip(); } else if (e.key === "ArrowRight") move(1); else if (e.key === "ArrowLeft") move(-1); else if (k === "k") gradeCard(true); else if (k === "j") gradeCard(false);
});

// writing
const WL = {1: [150, 200], 2: [250, 300], 3: [300, 350]};
const PH = S.phrases || [];
PH.forEach((x, i) => { x.id = "ph" + i; });
const GROUPS = [["intro", "Introduction", "Mở bài"], ["opinion", "Giving an opinion", "Nêu quan điểm"], ["add", "Adding ideas", "Thêm ý"], ["contrast", "Contrast", "Đối lập, nhượng bộ"], ["example", "Examples", "Đưa ví dụ"], ["cause", "Cause and effect", "Nguyên nhân, kết quả"], ["concl", "Conclusion", "Kết bài"]];
const PLANH = [["Introduction", "Mở bài"], ["Body paragraph 1", "Thân bài 1"], ["Body paragraph 2", "Thân bài 2"], ["Conclusion", "Kết bài"]];
// 7 phrases per essay (8 for Advanced), one per group, rotating so that consecutive essays get different ones.
function phrasesFor(w) {
  const i = WR.indexOf(w), out = GROUPS.map(([g], gi) => { const G = PH.filter(x => x.g === g); return G[(i * 3 + gi) % G.length]; });
  if (w.lv === 3) { const G = PH.filter(x => x.g === "add"); out.splice(3, 0, G[(i * 3 + 2 + 4) % G.length]); }
  return out.filter(Boolean);
}
// "Not only … but also …" is used when every fixed part appears in the text.
const parts = en => en.toLowerCase().split(/…|\.\.\./).map(s => s.replace(/[,.]/g, " ").trim()).filter(s => s.length > 1);
const usedPh = (x, low) => parts(x.en).every(p => new RegExp("(^|[^a-z])" + p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\s+/g, "\\s+") + "($|[^a-z])").test(low));
const curW = () => WR.find(w => w.id === P().wsel) || WR[0];
function renderWR() {
  const rows = WR.filter(w => pass(w.lv, w.tp, w.p + " " + (w.p_vi || ""))), sel = curW().id;
  $("tlist").innerHTML = rows.length ? rows.map(w => `<button class="topic" data-w="${esc(w.id)}" aria-pressed="${w.id === sel}"><div class="meta">${badge(w.lv)}<span class="tp">${esc(w.type)} · ${tpl(w.tp)}</span></div>${esc(w.p)}</button>`).join("") : `<div class="empty">No topics match these filters.</div>`;
  if (!$("pbank").innerHTML) $("pbank").innerHTML = GROUPS.map(([g, en, vi]) => `<h4>${en}<span class="vi-sub">${vi}</span></h4><ul class="phl">${PH.filter(x => x.g === g).map(x => `<li><b>${esc(x.en)}</b> · ${esc(x.vi)}<div class="ex">${mk(x.ex)}</div></li>`).join("")}</ul>`).join("");
  drawW();
}
$("tlist").addEventListener("click", e => { const b = e.target.closest("[data-w]"); if (!b) return; ST.set("wsel", b.dataset.w); renderWR(); });
function drawW() {
  const w = curW(), [a, b] = WL[w.lv], ph = phrasesFor(w);
  $("wpanel").innerHTML = `<div class="meta">${badge(w.lv)}<span class="tp">${esc(w.type)} · ${tpl(w.tp)} · ${a}–${b} words</span></div>
    <h3>${esc(w.p)}<span class="vi-sub">${esc(w.p_vi || "")}</span></h3>
    <h4>Plan <span class="vi-sub">Dàn ý (${esc(w.type_vi || w.type)})</span></h4>
    <ol class="wplan">${w.plan.map((pts, i) => `<li><b>${PLANH[i][1]}</b> <span class="tp">(${PLANH[i][0]})</span><ul>${pts.map(x => `<li>${esc(x)}</li>`).join("")}</ul></li>`).join("")}</ol>
    <h4>Model introduction <span class="vi-sub">Mở bài mẫu</span></h4><p style="margin:0">${esc(w.para)} <mark>${esc(w.thesis)}</mark></p>
    <h4>Phrases to use in this essay <span class="vi-sub">Cụm từ nên dùng trong bài này (${ph.length}), dấu ✓ hiện khi bạn đã dùng</span></h4>
    <ul class="phl" id="phUse">${ph.map(x => `<li data-ph="${x.id}"><span class="phok" aria-hidden="true"></span><b>${esc(x.en)}</b> · ${esc(x.vi)}<div class="ex">${mk(x.ex)}</div></li>`).join("")}</ul>
    <textarea id="draft" aria-label="Your essay" placeholder="Write your essay here. Leave a blank line between paragraphs. · Viết bài ở đây, các đoạn cách nhau một dòng trống.">${esc(P().drafts[w.id] || "")}</textarea>
    <div class="row" style="justify-content:space-between;margin-top:8px"><span class="tp" id="wc"></span><span class="row"><button class="btn" id="wCheck">Check my essay<span class="vi-sub">Tự kiểm tra</span></button><button class="btn main" id="wSubmit">Submit for correction<span class="vi-sub">Nộp bài để chữa</span></button></span></div>
    <div id="wsub" role="status"></div><div id="wrep"></div>`;
  $("draft").addEventListener("input", e => { ST.set("drafts." + w.id, e.target.value); wc(); });
  $("wCheck").onclick = checkEssay; $("wSubmit").onclick = submitW; wc();
}
async function submitW() {
  const w = curW(), body = $("draft").value.trim(), out = $("wsub");
  if (!body) { out.innerHTML = `<p class="badc">Write your essay first. · Hãy viết bài trước.</p>`; return; }
  if (!await ASK("Submit this essay for correction?", "Nộp bài này để chữa?", {ok: "Submit", okVi: "Nộp bài"})) return;
  $("wSubmit").disabled = true;
  try {
    const r = await SUBS.submitEssay(w, body);
    // tick the writing task of the day this topic was planned for, if it isn't done yet
    for (let d = ST.s.start; d <= PLAN.eff(); d = PLAN.add(d, 1)) { const t = PLAN.tasksFor(d).find(x => x.kind === "writing" && x.ids.includes(w.id)); if (t && !PLAN.isDone(t)) PLAN.setDone(t, true); }
    out.innerHTML = `<p class="good">Submitted. · Đã nộp. <a href="#subs?id=${esc(r.id)}">View the submission · Xem bài nộp</a></p>`;
    drawTabs();
  } catch (e) { out.innerHTML = `<p class="badc">${esc(e.vi || e.message)} ${/Học viên/.test(e.vi || "") ? `<a href="#subs">Sign in · Đăng nhập</a>` : ""}</p>`; }
  $("wSubmit").disabled = false;
}
const words = t => (t.match(/[A-Za-z’']+/g) || []).length;
function wc() {
  const v = $("draft").value, n = words(v), [a, b] = WL[curW().lv], low = v.toLowerCase().replace(/[’]/g, "'");
  $("wc").textContent = `${n} words (target ${a}–${b}) · ${n} từ`;
  document.querySelectorAll("#phUse [data-ph]").forEach(li => li.classList.toggle("used", usedPh(PH.find(x => x.id === li.dataset.ph), low)));
}
const INF = [...SEC.PV.map(x => x.t.replace(/ sb| yourself/g, "")), ...SEC.ID.filter(x => !/sb|sth|your/.test(x.t)).map(x => x.t), "a lot of", "lots of", "kids", "stuff", "gonna", "wanna"];
function checkEssay() {
  const t = $("draft").value.trim(), [a, b] = WL[curW().lv];
  if (!t) { $("wrep").innerHTML = `<p class="badc">Write your essay first.</p>`; return; }
  const paras = t.split(/\n\s*\n|\n/).map(p => p.trim()).filter(Boolean), n = words(t), low = t.toLowerCase(), out = [];
  const add = (ok, msg) => out.push(`<li><span class="${ok === true ? "good" : ok === false ? "badc" : "warnc"}">${ok === true ? "✓" : ok === false ? "✗" : "!"}</span> ${msg}</li>`);
  add(n >= a && n <= b ? true : n < a ? false : "w", `Length: ${n} words (target ${a}–${b}).`);
  add(paras.length >= 4, `Paragraphs: ${paras.length} (aim for 4: intro, two body paragraphs, conclusion).`);
  add(/\b(i (firmly |strongly |partly |largely |completely )?(believe|agree|disagree|think|would argue)|in my (view|opinion)|this essay will)\b/i.test(paras[0] || ""), "Clear thesis in the introduction (e.g. “I firmly believe that…”).");
  add(/\b(for (example|instance)|such as|a case in point|this example)\b/i.test(t), "Specific, real-world examples (for instance, such as…).");
  const links = (low.match(/\b(however|moreover|furthermore|therefore|as a result|in addition|consequently|although|while|whereas|on the other hand|nevertheless|thus)\b/g) || []).length;
  add(links >= 4 ? true : "w", `Linking words: ${links} (aim for 4 or more, varied).`);
  add(paras.length > 1 && /\b(in conclusion|to conclude|to sum up|in summary|overall|on balance)\b/i.test(paras[paras.length - 1]), "Conclusion signal in the last paragraph (In conclusion, To sum up…).");
  add(/\b(may|might|could|tend to|tends to|to a large extent|arguably|likely|it could be argued)\b/i.test(t) ? true : "w", "Hedging language (could, tends to, to a large extent).");
  const abs = [...new Set(low.match(/\b(always|never|everyone|everybody|no one|nobody|all people|everything|nothing)\b/g) || [])];
  add(abs.length ? "w" : true, abs.length ? `Absolute words to soften: <b>${abs.join(", ")}</b> → try “many”, “rarely”, “in most cases”.` : "No absolute words (always, never, no one).");
  const con = [...new Set(t.match(/\b\w+(n't|'re|'ve|'ll|'m)\b/gi) || [])];
  add(con.length ? "w" : true, con.length ? `Contractions in a formal essay: <b>${esc(con.join(", "))}</b>. Write them in full.` : "No contractions.");
  const inf = INF.filter(p => new RegExp("\\b" + p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i").test(t));
  add(inf.length ? "w" : true, inf.length ? `Informal phrases, idioms or phrasal verbs: <b>${esc(inf.join(", "))}</b>. Use a formal one-word verb instead.` : "No idioms, phrasal verbs or informal words.");
  const pers = low.match(/\b(my (mom|mum|dad|mother|father|friend|brother|sister|family))\b/);
  add(pers ? "w" : true, pers ? "Personal example found (“" + esc(pers[0]) + "”). The tutorial advises real-world or common-knowledge examples." : "No personal examples.");
  const ph = phrasesFor(curW()), used = ph.filter(x => usedPh(x, low.replace(/[’]/g, "'"))), need = Math.min(4, ph.length);
  add(used.length >= need ? true : "w", `Suggested phrases used: ${used.length} / ${ph.length} (aim for at least ${need}). · Đã dùng ${used.length}/${ph.length} cụm từ gợi ý.`);
  const score = out.filter(x => x.includes("good")).length;
  $("wrep").innerHTML = `<h4>Checklist: ${score} / ${out.length}</h4><ul class="rep" style="list-style:none;padding:0">${out.join("")}</ul><p class="tp">This checks structure and style only. Ask a teacher to check ideas and grammar.</p>`;
  ST.set("best.WR", Math.max(P().best.WR || 0, Math.round(score / out.length * 100)));
}

// reading: original exam-style passages (data/reading-*.js), answered A–D on the page
const RD = S.reading || [];
const curR = () => RD.find(x => x.id === P().rsel) || RD[0];
// v:2 marks answers given to the current passages; anything saved for the old Drive-linked items is dropped.
const rState = id => { const s = P().reading[id]; return s && s.v === 2 ? s : (P().reading[id] = {v: 2, a: {}, checked: false}); };
const LET = ["A", "B", "C", "D"];
const wordsIn = x => x.text.join(" ").split(/\s+/).length;
function renderRD() {
  const rows = focus && focus.sec === "reading" ? RD.filter(x => focus.task.ids.includes(x.id)) : RD.filter(x => pass(x.lv, x.tp, [x.title, x.text.join(" ")].join(" ")));
  const cur = curR();
  $("rlist").innerHTML = rows.length ? `<label class="rpick">Passage <span class="vi-sub">Chọn bài</span><select id="rSel">${rows.map((x, i) => { const s = P().reading[x.id]; return `<option value="${esc(x.id)}" ${x.id === cur.id ? "selected" : ""}>${RD.indexOf(x) + 1}. ${esc(x.title)} · ${LV[x.lv]}${s && s.v === 2 && s.checked ? ` · ${s.score}/${x.qs.length} ✓` : ""}</option>`; }).join("")}</select></label>` : `<div class="empty">No passages match these filters.</div>`;
  if (rows.length && !rows.includes(cur)) ST.set("rsel", rows[0].id);
  $("rSel") && ($("rSel").onchange = e => { ST.set("rsel", e.target.value); drawR(); });
  drawR();
}
function drawR() {
  const x = curR(); if (!x) { $("rpanel").innerHTML = ""; return; }
  const s = rState(x.id), full = x.qs.every((q, i) => s.a[i]);
  const para = t => esc(t).replace(/\[([A-D])\]/g, `<b class="slot">[$1]</b>`);
  $("rpanel").innerHTML = `<div class="rgrid">
    <article class="passage"><div class="meta">${badge(x.lv)}<span class="tp">${tpl(x.tp)} · ${wordsIn(x)} words · ${x.qs.length} questions</span></div>
      <h3>${esc(x.title)}</h3>${x.sub ? `<p class="tp"><i>${esc(x.sub)}</i></p>` : ""}
      ${x.text.map((t, i) => `<p><span class="pno">${i + 1}</span>${para(t)}</p>`).join("")}</article>
    <div class="rquest"><h4>Questions <span class="vi-sub">Chọn A, B, C hoặc D</span></h4>
      <ol class="rq">${x.qs.map((q, i) => { const v = s.a[i], ok = v === q.a;
        return `<li><p class="qtext">${esc(q.q)}</p>${q.ins ? `<p class="ins">“${esc(q.ins)}”</p>` : ""}
          <div class="ropts">${q.o.map((o, j) => { const L = LET[j], cls = s.checked ? (L === q.a ? "right" : L === v ? "wrong" : "") : "";
            return `<label class="ropt ${cls}"><input type="radio" name="r${i}" value="${L}" ${v === L ? "checked" : ""} ${s.checked ? "disabled" : ""}><b>${L}.</b> <span>${esc(o)}</span></label>`; }).join("")}</div>
          ${s.checked ? `<div class="fb">${ok ? `<span class="good">Correct.</span>` : `<span class="badc">Not quite.</span> Answer: <b>${q.a}</b>.`} ${esc(q.vi)}</div>` : ""}</li>`; }).join("")}</ol>
      <div class="row" style="margin-top:12px">${s.checked ? `<span class="score">${s.score} / ${x.qs.length}</span><button class="btn" id="rRetry">Try again<span class="vi-sub">Làm lại</span></button>` : `<button class="btn main" id="rCheck" ${full ? "" : "disabled"}>Check<span class="vi-sub">Kiểm tra</span></button><span class="tp" id="rLock">${full ? "" : "Answer every question to unlock Check. · Làm hết các câu để mở nút Kiểm tra."}</span>`}</div>
    </div></div>`;
}
$("rpanel").addEventListener("change", e => {
  const m = e.target.name && e.target.name.match(/^r(\d+)$/); if (!m) return;
  const x = curR(), s = rState(x.id); s.a[m[1]] = e.target.value; ST.save();
  const full = x.qs.every((q, i) => s.a[i]); $("rCheck").disabled = !full; $("rLock").textContent = full ? "" : "Answer every question to unlock Check. · Làm hết các câu để mở nút Kiểm tra.";
});
$("rpanel").addEventListener("click", e => {
  const x = curR(), s = rState(x.id);
  if (e.target.closest("#rCheck")) {
    s.checked = true; s.score = x.qs.filter((q, i) => s.a[i] === q.a).length; ST.save();
    saveScore("RD", Math.round(s.score / x.qs.length * 100));
    for (let d = ST.s.start; d <= PLAN.eff(); d = PLAN.add(d, 1)) { const t = PLAN.tasksFor(d).find(k => k.kind === "reading" && k.ids.includes(x.id)); if (t && !PLAN.isDone(t)) PLAN.setDone(t, true); }
    renderRD(); drawFocus();
  } else if (e.target.closest("#rRetry")) { P().reading[x.id] = {v: 2, a: {}, checked: false}; ST.save(); renderRD(); }
});
// backup / restore
let pending = null;
const msg = (h, cls) => { $("bkMsg").innerHTML = `<span class="${cls}">${h}</span>`; };
$("bkExport").onclick = () => { try { ST.exportData(); msg("Backup downloaded. <span class='vi-sub'>Đã tải file sao lưu.</span>", "good"); } catch (e) { msg("This browser blocked the download. <span class='vi-sub'>Trình duyệt chặn tải file.</span>", "badc"); } };
$("bkFile").onchange = e => {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    const res = ST.parseBackup(r.result); e.target.value = "";
    if (!res.ok) { msg(esc(res.error), "badc"); return; }
    pending = res; const s = res.summary;
    $("bkSum").innerHTML = `<ul><li>Saved: ${esc(new Date(s.exported).toLocaleString())}</li><li>Known cards: ${s.known}</li><li>Review items: ${s.srs}</li><li>Tasks done: ${s.tasks}</li><li>Writing drafts: ${s.drafts}</li></ul>`;
    $("bkDlg").showModal();
  };
  r.readAsText(f);
};
$("bkOk").onclick = () => { if (pending) { pending.apply(); pending = null; } $("bkDlg").close(); renderAll(); msg("Backup restored. <span class='vi-sub'>Đã khôi phục.</span>", "good"); };
$("bkCancel").onclick = () => { pending = null; $("bkDlg").close(); };

const RENDER = {
  today: () => SCHED.renderToday(), calendar: () => SCHED.renderCal(), cards: buildDeck, vocab: renderVocab,
  idioms: () => renderList("ID"), collocations: () => renderList("CO"), phrasal: () => renderList("PV"),
  wordform: renderWF, transform: renderTR, writing: renderWR, reading: renderRD, subs: () => SUBS.render()
};
function renderAll() { RENDER[cur](); drawFocus(); drawTabs(); }
window.APP = {afterTick() { drawFocus(); drawTabs(); }};
history.scrollRestoration = "manual";
// Section ids match the hashes, so the browser would jump to the section on load; keep the header in view instead.
window.addEventListener("load", () => setTimeout(() => window.scrollTo(0, 0)));
window.addEventListener("hashchange", route);
route();
}
