// Log in / Log out button at the top right of every page (same accounts as Writing → Submissions).
(() => {
  const box = document.getElementById("acct");
  if (!box) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  const ROLE = {student: ["Student", "Học viên"], reviewer: ["Reviewer", "Người chữa"]};

  function draw() {
    if (!CLOUD.ready()) { box.hidden = true; return; }
    box.hidden = false;
    const s = CLOUD.session();
    if (!s || !s.role) {
      box.innerHTML = `<button class="acct-btn in" type="button" data-acct="in">Log in<span class="vi-sub">Đăng nhập</span></button>`;
      return;
    }
    const [en, vi] = ROLE[s.role] || ["", ""];
    box.innerHTML = `<span class="acct-who" title="${esc(s.user.email)}">${en}<span class="vi-sub">${vi}</span></span>
      <button class="acct-btn" type="button" data-acct="out">Log out<span class="vi-sub">Đăng xuất</span></button>`;
  }

  function openLogin() {
    const d = document.createElement("dialog");
    d.className = "acct-dlg";
    d.innerHTML = `<form method="dialog" id="acctF">
      <h3>Log in<span class="vi-sub">Đăng nhập</span></h3>
      <p class="tp">Student account: submit essays and sync your progress. Reviewer account: correct essays and view the student's progress.<span class="vi-sub">Tài khoản Học viên: nộp bài, đồng bộ tiến độ. Tài khoản Người chữa: chữa bài, xem tiến độ của học viên.</span></p>
      <label>E-mail<input type="email" name="email" autocomplete="username" required value="${esc(localStorage.getItem("rv-cloud-email") || "")}"></label>
      <label>Password · Mật khẩu<input type="password" name="pw" autocomplete="current-password" required></label>
      <div id="acctMsg" role="status"></div>
      <div class="row" style="margin-top:14px"><button class="btn main" type="submit" value="go">Log in<span class="vi-sub">Đăng nhập</span></button>
      <button class="btn" type="button" value="no">Cancel<span class="vi-sub">Hủy</span></button></div></form>`;
    document.body.appendChild(d);
    const f = d.querySelector("form"), msg = d.querySelector("#acctMsg");
    d.querySelector('[value="no"]').onclick = () => d.close();
    d.addEventListener("close", () => d.remove());
    f.onsubmit = async ev => {
      ev.preventDefault();
      const email = String(f.email.value).trim(), btn = f.querySelector('[type="submit"]');
      btn.disabled = true; msg.innerHTML = `<p class="tp">Logging in…<span class="vi-sub">Đang đăng nhập…</span></p>`;
      try { await CLOUD.signIn(email, f.pw.value); localStorage.setItem("rv-cloud-email", email); d.close(); }
      catch (e) { msg.innerHTML = `<p class="badc">${esc(e.vi || e.message)}</p>`; btn.disabled = false; f.pw.select(); }
    };
    d.showModal();
    (f.email.value ? f.pw : f.email).focus();
  }

  box.addEventListener("click", async e => {
    const b = e.target.closest("[data-acct]"); if (!b) return;
    if (b.dataset.acct === "in") openLogin();
    else if (await ASK("Log out of this device?", "Đăng xuất khỏi máy này?", {ok: "Log out", okVi: "Đăng xuất"})) { b.disabled = true; await CLOUD.signOut(); }
  });
  window.addEventListener("rv-auth", draw);
  draw();
})();
