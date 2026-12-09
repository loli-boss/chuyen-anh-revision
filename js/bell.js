// Notification bell next to the Log in button (student account only).
// When the reviewer marks an essay corrected, the student sees "Đã chữa bài" here with a link to the correction.
// What has been read is kept in the study progress (ST.s.seenRev), so it syncs between devices.
(() => {
  const box = document.getElementById("bell");
  if (!box) return;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  const ICON = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 3a5.5 5.5 0 0 0-5.5 5.5v3.2c0 .9-.3 1.8-.9 2.5L4.4 15.7c-.6.7-.1 1.8.8 1.8h13.6c.9 0 1.4-1.1.8-1.8l-1.2-1.5c-.6-.7-.9-1.6-.9-2.5V8.5A5.5 5.5 0 0 0 12 3z" fill="currentColor" opacity=".18"/><path d="M12 3a5.5 5.5 0 0 0-5.5 5.5v3.2c0 .9-.3 1.8-.9 2.5L4.4 15.7c-.6.7-.1 1.8.8 1.8h13.6c.9 0 1.4-1.1.8-1.8l-1.2-1.5c-.6-.7-.9-1.6-.9-2.5V8.5A5.5 5.5 0 0 0 12 3zM9.8 19.5a2.3 2.3 0 0 0 4.4 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  let items = [], open = false, busy = false;
  const seen = () => ST.s.seenRev || {};
  const unread = () => items.filter(x => seen()[x.id] !== x.at);
  const dm = s => { const d = new Date(s); return d.toLocaleDateString("vi-VN", {day: "2-digit", month: "2-digit"}) + " " + d.toLocaleTimeString("vi-VN", {hour: "2-digit", minute: "2-digit"}); };

  function draw() {
    const s = CLOUD.ready() && CLOUD.session();
    if (!s || s.role !== "student") { box.hidden = true; open = false; box.innerHTML = ""; return; }
    box.hidden = false;
    const n = unread().length;
    box.innerHTML = `<button type="button" class="bell-btn${n ? " has" : ""}" data-bell="toggle" aria-expanded="${open}" aria-label="Notifications · Thông báo${n ? " (" + n + " new)" : ""}">${ICON}${n ? `<b class="bell-n">${n > 9 ? "9+" : n}</b>` : ""}</button>` +
      (open ? `<div class="bell-pop" role="menu"><div class="bell-h">Notifications<span class="vi-sub">Thông báo</span></div>` +
        (items.length ? items.slice(0, 12).map(x => {
          const isNew = seen()[x.id] !== x.at;
          return `<a role="menuitem" class="bell-it${isNew ? " new" : ""}" href="#subs?id=${esc(x.id)}" data-bell-id="${esc(x.id)}">
            <span class="bell-t">Đã chữa bài${x.score != null ? ` · <b>${x.score}</b>/10` : ""}</span>
            <span class="bell-p">${esc(x.prompt.length > 90 ? x.prompt.slice(0, 88) + "…" : x.prompt)}</span>
            <span class="bell-d">Essay corrected · ${dm(x.at)}</span></a>`;
        }).join("") + (unread().length ? `<button type="button" class="bell-all" data-bell="all">Mark all as read<span class="vi-sub">Đánh dấu đã đọc hết</span></button>` : "")
        : `<p class="bell-empty">No notifications yet.<span class="vi-sub">Chưa có thông báo. Khi người chữa chữa xong bài, thông báo sẽ hiện ở đây.</span></p>`) + `</div>` : "");
  }
  function markRead(ids) {
    const m = Object.assign({}, seen());
    for (const x of items) if (ids.includes(x.id)) m[x.id] = x.at;
    ST.s.seenRev = m; ST.save(); draw();
  }
  async function check() {
    const s = CLOUD.ready() && CLOUD.session();
    if (!s || s.role !== "student" || busy) { draw(); return; }
    busy = true;
    try {
      const list = await CLOUD.list();
      items = list.filter(x => x.review && x.review.finished)
        .map(x => ({id: x.id, prompt: x.prompt || "", score: x.review.score, at: x.review.updated_at}))
        .sort((a, b) => b.at.localeCompare(a.at));
      // opening the correction itself also counts as reading it
      const m = (location.hash.match(/^#subs\?id=([^&]+)/) || [])[1];
      if (m && items.some(x => x.id === decodeURIComponent(m) && seen()[x.id] !== x.at)) { busy = false; markRead([decodeURIComponent(m)]); return; }
    } catch (e) { /* try again at the next check */ }
    busy = false; draw();
  }

  box.addEventListener("click", e => {
    const t = e.target.closest("[data-bell],[data-bell-id]"); if (!t) return;
    if (t.dataset.bell === "toggle") { open = !open; draw(); }
    else if (t.dataset.bell === "all") markRead(items.map(x => x.id));
    else if (t.dataset.bellId) { open = false; markRead([t.dataset.bellId]); }
  });
  document.addEventListener("click", e => { if (open && e.target.isConnected && !box.contains(e.target)) { open = false; draw(); } });
  document.addEventListener("keydown", e => { if (open && e.key === "Escape") { open = false; draw(); } });
  window.addEventListener("hashchange", () => { if (/^#subs\?id=/.test(location.hash)) check(); });
  window.addEventListener("rv-auth", () => { items = []; check(); });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") check(); });
  setInterval(() => { if (document.visibilityState === "visible") check(); }, 120000);
  check();
})();
