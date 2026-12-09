// Writing Submissions in Supabase, called with plain fetch (no library).
// Only the public anon key is used; Row Level Security in supabase/schema.sql decides who may read or write.
// The sign-in session is kept in localStorage "rv-cloud" (never in the backup file).
window.CLOUD = (() => {
  const C = window.RV_CONFIG || {}, KEY = "rv-cloud";
  const url = (C.supabaseUrl || "").trim().replace(/\/+$/, ""), anon = (C.supabaseAnonKey || "").trim();
  let ses = null;
  try { ses = JSON.parse(localStorage.getItem(KEY)); } catch (e) { ses = null; }
  const keep = s => { ses = s; try { s ? localStorage.setItem(KEY, JSON.stringify(s)) : localStorage.removeItem(KEY); } catch (e) {} };

  const VI = {
    "Invalid login credentials": "Sai e-mail hoặc mật khẩu.",
    "Email not confirmed": "Tài khoản chưa được xác nhận e-mail.",
    "Failed to fetch": "Không kết nối được máy chủ. Kiểm tra mạng hoặc địa chỉ Supabase."
  };
  function fail(msg, status) { const e = new Error(msg); e.status = status; e.vi = VI[msg] || ""; return e; }

  async function call(path, {method = "GET", body, headers = {}, auth = true} = {}) {
    const h = Object.assign({apikey: anon, "Content-Type": "application/json"}, headers);
    if (auth && ses) h.Authorization = "Bearer " + ses.access_token;
    let r;
    try { r = await fetch(url + path, {method, headers: h, body: body == null ? undefined : JSON.stringify(body)}); }
    catch (e) { throw fail("Failed to fetch", 0); }
    const t = await r.text();
    let j = null; try { j = t ? JSON.parse(t) : null; } catch (e) { j = null; }
    if (!r.ok) throw fail((j && (j.error_description || j.msg || j.message || j.error)) || r.statusText || "Request failed", r.status);
    return j;
  }
  function store(j) {
    const same = ses && ses.user && ses.user.id === j.user.id;
    keep({access_token: j.access_token, refresh_token: j.refresh_token, expires_at: Math.floor(Date.now() / 1000) + (j.expires_in || 3600),
      user: {id: j.user.id, email: j.user.email}, role: same ? ses.role : null});
  }
  async function fresh() {
    if (!ses) return null;
    if (ses.expires_at - 60 > Date.now() / 1000) return ses;
    try { store(await call("/auth/v1/token?grant_type=refresh_token", {method: "POST", body: {refresh_token: ses.refresh_token}, auth: false})); }
    catch (e) { keep(null); return null; }
    return ses;
  }
  async function rest(path, opt = {}) {
    if (!await fresh()) throw fail("Please sign in again.", 401);
    return call("/rest/v1/" + path, opt);
  }
  async function signIn(email, password) {
    keep(null);
    store(await call("/auth/v1/token?grant_type=password", {method: "POST", body: {email, password}, auth: false}));
    const p = await call("/rest/v1/profiles?select=role&user_id=eq." + encodeURIComponent(ses.user.id));
    const role = p && p[0] ? p[0].role : null;
    if (role !== "student" && role !== "reviewer") {
      await signOut();
      const e = fail("This account has no role.", 403); e.vi = "Tài khoản này chưa được gán vai trò (Học viên hoặc Người chữa) trong Supabase."; throw e;
    }
    ses.role = role; keep(ses);
    window.dispatchEvent(new Event("rv-auth"));
    return ses;
  }
  async function signOut() {
    try { if (ses) await call("/auth/v1/logout", {method: "POST"}); } catch (e) { /* already signed out */ }
    keep(null);
    window.dispatchEvent(new Event("rv-auth"));
  }
  const SEL = "id,topic_id,prompt,body,created_at,updated_at,reviews(id,annotations,overall,score,finished,updated_at)";
  const fix = s => { const r = s.reviews; s.review = Array.isArray(r) ? r[0] || null : r || null; delete s.reviews; return s; };
  const id = x => encodeURIComponent(x);
  const rep = {Prefer: "return=representation"};
  return {
    ready: () => !!(url && anon),
    session: () => ses,
    signIn, signOut,
    async list() { return (await rest("submissions?select=" + SEL + "&order=created_at.desc")).map(fix); },
    async get(sid) { const r = await rest("submissions?select=" + SEL + "&id=eq." + id(sid)); return r && r[0] ? fix(r[0]) : null; },
    async submit(topic_id, prompt, body) { const r = await rest("submissions", {method: "POST", body: {topic_id, prompt, body}, headers: rep}); return r[0]; },
    async update(sid, body) {
      const r = await rest("submissions?id=eq." + id(sid), {method: "PATCH", body: {body}, headers: rep});
      if (!r || !r.length) { const e = fail("Locked", 403); e.vi = "Không sửa được: bài đã được người chữa mở để chữa."; throw e; }
      return r[0];
    },
    async remove(sid) {
      const r = await rest("submissions?id=eq." + id(sid), {method: "DELETE", headers: rep});
      if (!r || !r.length) { const e = fail("Not allowed", 403); e.vi = "Không xóa được bài này."; throw e; }
    },
    // Study progress: one row per student. The student sees only their own row; the reviewer sees the student's.
    async getProgress() { const r = await rest("progress?select=data,updated_at&order=updated_at.desc&limit=1"); return r && r[0] ? r[0] : null; },
    async putProgress(data, updated_at) {
      return rest("progress?on_conflict=student_id", {method: "POST", body: {data, updated_at}, headers: {Prefer: "resolution=merge-duplicates,return=minimal"}});
    },
    async saveReview(submission_id, data) {
      const r = await rest("reviews?on_conflict=submission_id", {method: "POST", body: Object.assign({submission_id}, data), headers: {Prefer: "resolution=merge-duplicates,return=representation"}});
      return r[0];
    }
  };
})();
