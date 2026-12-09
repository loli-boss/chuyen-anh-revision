// Study progress sync through Supabase (table public.progress, see supabase/progress.sql).
// Signed in as the student: this device's progress is uploaded a few seconds after each change and downloaded
//   when the page opens or comes back into view, so two devices stay the same.
// Signed in as the reviewer: the page shows the student's progress (view only; changes here are not uploaded
//   and are replaced by the student's copy at the next check).
// Not signed in: nothing leaves this device.
// Before a download replaces local progress for the first time, the old copy is kept in localStorage "rv2-before-sync".
window.SYNC = (() => {
  const META = "rv-sync", t = s => Date.parse(s || 0) || 0;
  let meta = {}; try { meta = JSON.parse(localStorage.getItem(META)) || {}; } catch (e) { meta = {}; }
  const keepMeta = () => { try { localStorage.setItem(META, JSON.stringify(meta)); } catch (e) {} };
  let timer = null, busy = false, again = false;
  const who = () => { const s = CLOUD.ready() && CLOUD.session(); return s && s.role ? s : null; };
  const hm = ms => { const d = new Date(ms); return String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0"); };

  function note(en, vi, cls = "") {
    const el = document.getElementById("syncNote"); if (!el) return;
    el.className = "sync " + cls; el.hidden = !en;
    el.innerHTML = en ? `${en}<span class="vi-sub">${vi}</span>` : "";
  }
  function idle() {
    const s = who();
    if (!s) return note("Progress saved on this device only", "Tiến độ chỉ lưu trên máy này · đăng nhập để đồng bộ", "off");
    if (s.role === "reviewer") return note("Viewing the student's progress (view only)" + (meta.seen ? " · " + hm(meta.seen) : ""), "Đang xem tiến độ của Học viên (chỉ xem)", "view");
    note("Progress synced" + (meta.seen ? " · " + hm(meta.seen) : ""), "Tiến độ đã đồng bộ giữa các thiết bị", "ok");
  }
  const empty = d => !Object.keys(d.done || {}).length && !Object.keys(d.srs || {}).length && !Object.keys(d.reading || {}).length;

  function apply(row, uid) {
    if (!localStorage.getItem("rv2-before-sync")) try { localStorage.setItem("rv2-before-sync", JSON.stringify(ST.s)); } catch (e) {}
    const same = JSON.stringify(row.data) === JSON.stringify(ST.s);
    ST.replace(row.data);
    meta = {user: uid, seen: t(row.updated_at)}; keepMeta();
    if (!same) API.reload(); else idle();
  }
  async function push(uid) {
    const at = ST.s.updated || new Date().toISOString();
    await CLOUD.putProgress(ST.s, at);
    meta = {user: uid, seen: t(at)}; keepMeta();
  }

  // Compare this device with the server and bring both up to date.
  async function check() {
    const s = who(); if (!s) { idle(); return; }
    if (busy) { again = true; return; }
    busy = true;
    try {
      const uid = s.user.id, row = await CLOUD.getProgress();
      const known = meta.user === uid, local = t(ST.s.updated), remote = row ? t(row.updated_at) : 0;
      if (s.role === "reviewer") {
        if (!row) note("The student has no synced progress yet", "Học viên chưa đồng bộ tiến độ lên máy chủ", "view");
        else if (!known || remote !== meta.seen || ST.s.updated !== row.data.updated) apply(row, uid);   // any local change is undone
        else idle();
      } else if (!row) { await push(uid); idle(); }
      else if (!known) {
        // first sync on this device: take the server copy, unless this device already has its own progress
        if (empty(ST.s)) apply(row, uid);
        else if (JSON.stringify(row.data) === JSON.stringify(ST.s)) { meta = {user: uid, seen: remote}; keepMeta(); idle(); }
        else if (await ASK("This device and the server both have study progress. Keep the server's copy (from your other device)?",
          `Máy này và máy chủ đều có tiến độ học. Dùng bản trên máy chủ (cập nhật ${new Date(remote).toLocaleString("vi-VN")})? Chọn Hủy để giữ bản trên máy này và gửi nó lên máy chủ.`,
          {ok: "Use the server copy", okVi: "Dùng bản trên máy chủ"})) apply(row, uid);
        else { await push(uid); idle(); }
      } else if (remote === meta.seen) {               // nobody else changed it
        if (local > meta.seen) await push(uid);
        idle();
      } else if (local > meta.seen && local > remote) { await push(uid); idle(); }   // both changed: newer wins
      else apply(row, uid);
    } catch (e) {
      if (e.status === 404 || /progress/.test(e.message || "")) note("Progress sync is not set up on the server yet (run supabase/progress.sql)", "Chưa cài đồng bộ tiến độ trên Supabase (chạy file supabase/progress.sql)", "bad");
      else note("Could not sync progress: " + (e.vi || e.message), "Chưa đồng bộ được tiến độ, sẽ thử lại sau", "bad");
    }
    busy = false;
    if (again) { again = false; check(); }
  }

  ST.onSave = () => {
    const s = who(); if (!s || s.role !== "student") return;
    note("Saving progress…", "Đang lưu tiến độ…", "ok");
    clearTimeout(timer); timer = setTimeout(check, 2500);
  };
  window.addEventListener("rv-auth", () => { meta = meta.user && who() && who().user.id === meta.user ? meta : {}; check(); });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") check(); });
  setInterval(() => { if (document.visibilityState === "visible") check(); }, 90000);
  window.addEventListener("load", () => setTimeout(check, 300));
  const API = {check, reload: () => location.reload()};
  return API;
})();
