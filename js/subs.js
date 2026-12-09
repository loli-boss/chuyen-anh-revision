// Submissions page (#subs) and the correction layer.
// The essay text (submissions.body) is never changed by the reviewer. Corrections are a separate list of
// annotations with character offsets into that text: {id, t: "hl"|"del"|"ins"|"cmt", s, e, text?, note?}.
//   hl  = highlight s..e            del = strike s..e, optional replacement text shown after it
//   ins = insert text at s (s = e)  cmt = comment note on s..e
window.SUBS = (() => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  const dmy = iso => { const d = new Date(iso); return isNaN(d) ? "" : `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`; };
  const uid = () => Math.random().toString(36).slice(2, 10);
  const TYPE = {hl: ["Highlight", "Tô sáng"], del: ["Strike", "Gạch bỏ"], ins: ["Insert", "Chèn"], cmt: ["Comment", "Nhận xét"]};
  let list = null, cur = null, draft = null, show = true, editing = false, busy = false, note = "";

  const status = s => s.review && s.review.finished
    ? `<span class="st done">Corrected<span class="vi-sub">Đã chữa</span></span>`
    : `<span class="st sent">Submitted<span class="vi-sub">Đã nộp${s.review ? " · đang chữa" : ""}</span></span>`;
  const isRev = () => { const s = CLOUD.session(); return !!(s && s.role === "reviewer"); };
  const isStu = () => { const s = CLOUD.session(); return !!(s && s.role === "student"); };
  const err = e => `<p class="badc" role="alert">${esc(e.vi || e.message)}</p>`;
  const sid = () => new URLSearchParams((location.hash.split("?")[1]) || "").get("id");

  // ---------- rendering an essay with its annotations ----------
  function paint(body, anns) {
    const ranges = anns.filter(a => a.t !== "ins" && a.e > a.s);
    const pts = new Set([0, body.length]);
    anns.forEach(a => { pts.add(a.s); pts.add(a.e); });
    const P = [...pts].filter(p => p >= 0 && p <= body.length).sort((a, b) => a - b);
    const num = {}; anns.filter(a => a.t === "cmt").sort((a, b) => a.s - b.s || a.e - b.e).forEach((a, i) => { num[a.id] = i + 1; });
    let h = "";
    const at = p => {
      let x = "";
      anns.filter(a => a.t === "del" && a.text && a.e === p).forEach(a => { x += `<ins class="a-ins" data-p="${p}" data-a="${a.id}">${esc(a.text)}</ins>`; });
      anns.filter(a => a.t === "cmt" && a.e === p).forEach(a => { x += `<sup class="a-num" data-p="${p}" data-a="${a.id}" title="${esc(a.note)}">${num[a.id]}</sup>`; });
      anns.filter(a => a.t === "ins" && a.s === p).forEach(a => { x += `<ins class="a-ins" data-p="${p}" data-a="${a.id}">${esc(a.text)}</ins>`; });
      return x;
    };
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[i], b = P[i + 1];
      h += at(a);
      const cov = ranges.filter(r => r.s <= a && r.e >= b), cls = [...new Set(cov.map(r => "a-" + r.t))].join(" ");
      const tip = cov.filter(r => r.t === "cmt").map(r => `${num[r.id]}. ${r.note}`).join("\n");
      h += `<span data-s="${a}"${cls ? ` class="${cls}"` : ""}${tip ? ` title="${esc(tip)}"` : ""}>${esc(body.slice(a, b))}</span>`;
    }
    h += at(body.length);
    return {html: h, num};
  }
  function annList(body, anns, num, canEdit) {
    if (!anns.length) return `<p class="tp">No corrections yet.<span class="vi-sub">Chưa có chỗ sửa nào.</span></p>`;
    const rows = anns.slice().sort((a, b) => a.s - b.s || a.e - b.e).map(a => {
      const q = esc(body.slice(a.s, a.e));
      const what = a.t === "ins" ? `insert <ins class="a-ins">${esc(a.text)}</ins>`
        : a.t === "del" ? `<del>${q}</del>${a.text ? ` → <ins class="a-ins">${esc(a.text)}</ins>` : ""}`
        : a.t === "cmt" ? `<b>${num[a.id]}.</b> “${q}”: ${esc(a.note)}`
        : `<mark>${q}</mark>${a.note ? `: ${esc(a.note)}` : ""}`;
      return `<li><span class="tag t-${a.t}">${TYPE[a.t][0]}<span class="vi-sub">${TYPE[a.t][1]}</span></span><span>${what}</span>${canEdit ? `<button class="btn sm" data-undo="${a.id}" aria-label="Remove this correction">✕</button>` : ""}</li>`;
    });
    return `<ol class="anns">${rows.join("")}</ol>`;
  }

  // Map a DOM selection inside #essay back to character offsets in the original text.
  function posOf(node, off) {
    if (node.nodeType === 3) {
      const el = node.parentElement;
      if (el.dataset.s != null) return +el.dataset.s + off;
      const m = el.closest("[data-p]"); return m ? +m.dataset.p : null;
    }
    if (node.dataset && node.dataset.s != null) return +node.dataset.s + (off ? node.textContent.length : 0);
    if (node.dataset && node.dataset.p != null) return +node.dataset.p;
    const kids = node.childNodes;
    if (off < kids.length) { const k = kids[off], el = k.nodeType === 3 ? k.parentElement : k; const t = el.matches("[data-s],[data-p]") ? el : el.querySelector("[data-s],[data-p]"); return t ? +(t.dataset.s != null ? t.dataset.s : t.dataset.p) : null; }
    return cur ? cur.body.length : null;
  }
  function selection() {
    const sel = window.getSelection(), box = $("essay");
    if (!sel || !sel.rangeCount || !box) return null;
    const r = sel.getRangeAt(0);
    if (!box.contains(r.startContainer) || !box.contains(r.endContainer)) return null;
    let s = posOf(r.startContainer, r.startOffset), e = posOf(r.endContainer, r.endOffset);
    if (s == null || e == null) return null;
    if (s > e) [s, e] = [e, s];
    const body = cur.body;
    while (s < e && /\s/.test(body[s])) s++;                  // trim spaces picked up by double-click
    while (e > s && /\s/.test(body[e - 1])) e--;
    return {s, e};
  }

  // ---------- page ----------
  function setupNote() {
    return `<div class="panel"><h3>Not connected yet <span class="vi-sub">Chưa kết nối máy chủ</span></h3>
      <p>Submissions are stored online in Supabase so the reviewer can correct them on another device. Fill in <code>config.js</code> with the Project URL and the anon public key, following section 9 of <code>PLAN.md</code>.</p>
      <p class="vi-sub">Bài nộp được lưu trực tuyến trên Supabase để người chữa chấm trên máy khác. Hãy điền Project URL và anon key vào <code>config.js</code> theo mục 9 của <code>PLAN.md</code>.</p></div>`;
  }
  function loginForm(msg) {
    return `<form class="panel login" id="loginF">
      <h3>Sign in <span class="vi-sub">Đăng nhập</span></h3>
      <p class="tp">Use the student account to submit, edit or delete essays, or the reviewer account to correct them. People without an account see nothing.<span class="vi-sub">Tài khoản Học viên: nộp, sửa, xóa bài. Tài khoản Người chữa: chữa bài và chấm điểm. Người không có tài khoản không xem được gì.</span></p>
      <label>E-mail<input type="email" name="email" autocomplete="username" required value="${esc(localStorage.getItem("rv-cloud-email") || "")}"></label>
      <label>Password <span class="vi-sub">Mật khẩu</span><input type="password" name="pw" autocomplete="current-password" required></label>
      <div class="row"><button class="btn main" ${busy ? "disabled" : ""}>Sign in<span class="vi-sub">Đăng nhập</span></button></div>
      ${msg || ""}</form>`;
  }
  function header() {
    const s = CLOUD.session();
    return `<div class="whoami"><span>Signed in as <b>${esc(s.user.email)}</b> · ${s.role === "reviewer" ? "Reviewer<span class=\"vi-sub\">Người chữa</span>" : "Student<span class=\"vi-sub\">Học viên</span>"}</span>
      <span class="row"><button class="btn" data-sub="reload">Reload<span class="vi-sub">Tải lại</span></button><button class="btn" data-sub="out">Sign out<span class="vi-sub">Đăng xuất</span></button></span></div>`;
  }
  function table() {
    if (!list.length) return `<div class="empty">No submissions yet. Write an essay in the Writing tab and press “Submit for correction”.<span class="vi-sub">Chưa có bài nộp. Viết bài ở mục Writing rồi bấm “Nộp bài để chữa”.</span></div>`;
    return `<table class="subs"><thead><tr><th>Date<span class="vi-sub">Ngày nộp</span></th><th>Prompt<span class="vi-sub">Đề bài</span></th><th>Status<span class="vi-sub">Trạng thái</span></th><th>Score<span class="vi-sub">Điểm</span></th></tr></thead><tbody>
      ${list.map(s => `<tr><td>${dmy(s.created_at)}</td><td><a href="#subs?id=${esc(s.id)}">${esc(s.prompt)}</a></td><td>${status(s)}</td><td>${s.review && s.review.finished && s.review.score != null ? `<b>${s.review.score}</b>/10` : "–"}</td></tr>`).join("")}
      </tbody></table>`;
  }
  function detail() {
    const s = cur, rev = s.review, rv = isRev(), finished = rev && rev.finished;
    const anns = rv ? draft.annotations : finished ? rev.annotations || [] : [];
    const p = paint(s.body, show ? anns : []);
    let h = `<p><a href="#subs">← All submissions<span class="vi-sub">Tất cả bài nộp</span></a></p>
      <div class="panel"><div class="meta"><span class="tp">${dmy(s.created_at)}${s.updated_at && s.updated_at !== s.created_at ? ` · edited ${dmy(s.updated_at)}` : ""}</span>${status(s)}</div>
      <h3>${esc(s.prompt)}</h3>`;
    if (editing) {
      return h + `<textarea id="editBody" aria-label="Edit your essay">${esc(s.body)}</textarea>
        <div class="row" style="margin-top:8px"><button class="btn main" data-sub="saveEdit">Save changes<span class="vi-sub">Lưu thay đổi</span></button><button class="btn" data-sub="cancelEdit">Cancel<span class="vi-sub">Hủy</span></button></div><div id="subMsg">${note}</div></div>`;
    }
    h += `<label class="row toggle"><input type="checkbox" id="showAnn" ${show ? "checked" : ""}> Show corrections<span class="vi-sub">Hiện lớp chữa bài (bài gốc không bị thay đổi)</span></label>`;
    if (rv && show) h += `<div class="tools" id="tools">
        <input type="text" id="annText" placeholder="Correction or comment text · Nội dung sửa hoặc nhận xét" aria-label="Correction or comment text">
        <div class="row"><button class="btn" data-ann="hl"><span class="a-hl">Highlight</span><span class="vi-sub">Tô sáng</span></button><button class="btn" data-ann="del"><span class="a-del">Strike</span> (+ replace)<span class="vi-sub">Gạch bỏ (+ sửa)</span></button><button class="btn" data-ann="ins"><span class="a-ins">Insert</span><span class="vi-sub">Chèn tại con trỏ</span></button><button class="btn" data-ann="cmt">Comment<span class="vi-sub">Nhận xét</span></button></div>
        <p class="tp">Select words in the essay, type the correction or comment if needed, then press a button. To insert, click where the word should go.<span class="vi-sub">Bôi đen chữ trong bài, gõ nội dung sửa hoặc nhận xét (nếu cần), rồi bấm nút. Muốn chèn thì bấm vào vị trí cần chèn.</span></p>
        <div id="annMsg" role="status"></div></div>`;
    h += `<div class="essay" id="essay">${p.html}</div>`;
    if (show && (rv || finished)) h += `<h4>Corrections<span class="vi-sub">Các chỗ sửa</span></h4>${annList(s.body, anns, p.num, rv)}`;
    if (rv) {
      h += `<h4>Overall comment and score<span class="vi-sub">Nhận xét chung và điểm</span></h4>
        <textarea id="overall" rows="4" aria-label="Overall comment">${esc(draft.overall)}</textarea>
        <div class="row" style="margin-top:8px"><label class="row">Score / 10 <span class="vi-sub">Điểm</span><input type="number" id="score" min="0" max="10" step="0.5" value="${draft.score == null ? "" : draft.score}" style="width:90px"></label></div>
        <div class="row" style="margin-top:10px"><button class="btn" data-sub="saveRev">Save draft<span class="vi-sub">Lưu nháp (học viên chưa thấy)</span></button><button class="btn main" data-sub="finishRev">Save and mark corrected<span class="vi-sub">Lưu và đánh dấu Đã chữa</span></button>${finished ? `<button class="btn" data-sub="reopen">Reopen<span class="vi-sub">Mở lại để chữa tiếp</span></button>` : ""}</div>`;
    } else if (finished) {
      h += `<h4>Overall comment<span class="vi-sub">Nhận xét chung</span></h4><p class="overall">${esc(rev.overall || "–")}</p><p>Score<span class="vi-sub">Điểm</span>: <b class="big-score">${rev.score == null ? "–" : rev.score}</b>/10</p>`;
    } else {
      h += `<p class="tp">Waiting for the reviewer. Reload the page later to see the corrections.<span class="vi-sub">Đang chờ người chữa. Tải lại trang sau để xem bài chữa.</span></p>`;
    }
    if (isStu()) h += `<div class="row" style="margin-top:14px">${rev ? `<span class="tp">Editing is locked because the reviewer has started.<span class="vi-sub">Không sửa được vì người chữa đã bắt đầu chữa.</span></span>` : `<button class="btn" data-sub="edit">Edit<span class="vi-sub">Sửa bài</span></button>`}<button class="btn danger" data-sub="del">Delete<span class="vi-sub">Xóa bài</span></button></div>`;
    return h + `<div id="subMsg" role="status">${note}</div></div>`;
  }

  async function load() {
    busy = true;
    try {
      const id = sid();
      if (id) {
        if (!cur || cur.id !== id) { cur = await CLOUD.get(id); editing = false; note = ""; }
        if (cur && isRev()) { const r = cur.review || {}; draft = {annotations: (r.annotations || []).slice(), overall: r.overall || "", score: r.score == null ? null : r.score}; }
      } else { list = await CLOUD.list(); cur = null; }
      busy = false; return null;
    } catch (e) {
      busy = false;
      if (e.status === 401) { await CLOUD.signOut(); }
      return e;
    }
  }
  async function render(force) {
    const box = $("subBox");
    if (!box) return;
    if (!CLOUD.ready()) { box.innerHTML = setupNote(); return; }
    if (!CLOUD.session()) { box.innerHTML = loginForm(); bindLogin(); return; }
    const id = sid();
    if (force || (id ? !cur || cur.id !== id : !list)) {
      box.innerHTML = header() + `<p class="tp">Loading…<span class="vi-sub">Đang tải…</span></p>`;
      const e = await load();
      if (!CLOUD.session()) { box.innerHTML = loginForm(err(e || {})); bindLogin(); return; }
      if (e) { box.innerHTML = header() + err(e); return; }
    }
    if (id && !cur) { box.innerHTML = header() + `<p class="badc">This submission doesn't exist or you can't see it.<span class="vi-sub">Bài này không tồn tại hoặc bạn không có quyền xem.</span></p><p><a href="#subs">← All submissions</a></p>`; return; }
    box.innerHTML = header() + (id ? detail() : table());
  }
  function bindLogin() {
    $("loginF").onsubmit = async ev => {
      ev.preventDefault();
      const f = new FormData(ev.target), email = String(f.get("email")).trim();
      busy = true; ev.target.querySelector("button").disabled = true;
      try { await CLOUD.signIn(email, String(f.get("pw"))); localStorage.setItem("rv-cloud-email", email); busy = false; list = null; cur = null; render(true); }
      catch (e) { busy = false; $("subBox").innerHTML = loginForm(err(e)); bindLogin(); }
    };
  }
  const say = (h, cls = "good") => { note = `<p class="${cls}">${h}</p>`; const m = $("subMsg"); if (m) m.innerHTML = note; };

  function addAnn(t) {
    const sel = selection(), text = $("annText").value.trim(), m = $("annMsg");
    const warn = h => { m.innerHTML = `<span class="badc">${h}</span>`; };
    if (!sel) return warn("Select words in the essay first. · Hãy bôi đen chữ trong bài trước.");
    if (t !== "ins" && sel.e <= sel.s) return warn("Select at least one word. · Hãy bôi đen ít nhất một chữ.");
    if (t === "ins" && !text) return warn("Type the words to insert. · Gõ chữ cần chèn vào ô phía trên.");
    if (t === "cmt" && !text) return warn("Type your comment. · Gõ nhận xét vào ô phía trên.");
    const a = {id: uid(), t, s: t === "ins" ? sel.e : sel.s, e: sel.e};
    if (t === "ins" && sel.e > sel.s) { a.t = "del"; a.s = sel.s; a.text = text; }   // insert over a selection = replace
    else if (t === "ins" || t === "del") { if (text) a.text = text; }
    else if (text) a.note = text;
    draft.annotations.push(a);
    window.getSelection().removeAllRanges();
    render();
  }
  async function saveReview(finished) {
    const sc = $("score").value.trim(), score = sc === "" ? null : Math.round(Number(sc) * 2) / 2;
    if (score != null && (isNaN(score) || score < 0 || score > 10)) return say("Score must be between 0 and 10. · Điểm phải từ 0 đến 10.", "badc");
    if (finished && score == null) return say("Give a score before marking it corrected. · Cần cho điểm trước khi đánh dấu Đã chữa.", "badc");
    draft.overall = $("overall").value; draft.score = score;
    try {
      const r = await CLOUD.saveReview(cur.id, {annotations: draft.annotations, overall: draft.overall, score, finished: finished == null ? !!(cur.review && cur.review.finished) : finished});
      cur.review = r; list = null;
      note = ""; render();
      say(finished ? "Saved. The student will see the corrections after reloading. · Đã lưu, học viên tải lại trang sẽ thấy." : "Draft saved. · Đã lưu nháp.");
    } catch (e) { say(esc(e.vi || e.message), "badc"); }
  }

  document.addEventListener("click", async e => {
    if (!$("subs") || !$("subs").classList.contains("on")) return;
    const a = e.target.closest("[data-ann]"); if (a) { addAnn(a.dataset.ann); return; }
    const u = e.target.closest("[data-undo]"); if (u) { draft.annotations = draft.annotations.filter(x => x.id !== u.dataset.undo); render(); return; }
    const b = e.target.closest("[data-sub]"); if (!b) return;
    const k = b.dataset.sub;
    if (k === "out") { await CLOUD.signOut(); list = cur = null; render(); }
    else if (k === "reload") { note = ""; cur = null; list = null; render(true); }
    else if (k === "edit") { editing = true; note = ""; render(); }
    else if (k === "cancelEdit") { editing = false; render(); }
    else if (k === "saveEdit") {
      const body = $("editBody").value.trim();
      if (!body) return say("The essay is empty. · Bài đang trống.", "badc");
      try { cur = Object.assign(cur, await CLOUD.update(cur.id, body)); editing = false; list = null; render(); say("Saved. · Đã lưu."); }
      catch (x) { say(esc(x.vi || x.message), "badc"); }
    }
    else if (k === "del") {
      if (!await ASK("Delete this submission and its corrections? This cannot be undone.", "Xóa bài này và phần chữa? Không thể hoàn tác.", {ok: "Delete", okVi: "Xóa", danger: true})) return;
      try { await CLOUD.remove(cur.id); cur = null; list = null; location.hash = "#subs"; }
      catch (x) { say(esc(x.vi || x.message), "badc"); }
    }
    else if (k === "saveRev") saveReview(null);
    else if (k === "finishRev") saveReview(true);
    else if (k === "reopen") saveReview(false);
  });
  document.addEventListener("change", e => { if (e.target.id === "showAnn") { show = e.target.checked; render(); } });
  // keep what the reviewer typed in the overall box / score while the page redraws
  document.addEventListener("input", e => { if (!draft) return; if (e.target.id === "overall") draft.overall = e.target.value; if (e.target.id === "score") draft.score = e.target.value === "" ? null : +e.target.value; });

  // Called from the Writing tab.
  async function submitEssay(w, body) {
    if (!CLOUD.ready()) throw Object.assign(new Error("Not configured"), {vi: "Chưa kết nối Supabase (xem mục 9 của PLAN.md)."});
    if (!isStu()) throw Object.assign(new Error("Sign in as the student"), {vi: "Hãy đăng nhập bằng tài khoản Học viên ở mục Submissions trước."});
    const r = await CLOUD.submit(w.id, w.p, body);
    list = null;
    return r;
  }
  // signed in or out from the button at the top of the page: refresh this section
  window.addEventListener("rv-auth", () => { if (busy) return; list = null; cur = null; if (/^#subs/.test(location.hash)) render(true); });
  return {render, submitEssay, paint, isStu};
})();
