// Today and Calendar views. Uses PLAN (schedule) and ST (progress).
window.SCHED = (() => {
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  const WD_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], WD_VI = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  const WD_VI_LONG = ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"];
  const MON = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const dmy = s => { const d = PLAN.pd(s); return String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0"); };
  const longDate = s => { const d = PLAN.pd(s); return [WD_EN[d.getDay()] + " " + d.getDate() + " " + MON[d.getMonth()] + " " + d.getFullYear(), WD_VI_LONG[d.getDay()] + ", " + dmy(s) + "/" + d.getFullYear()]; };

  // Section each task opens. null = section arrives in a later phase.
  const SEC = {vocab: "vocab", idiom: "idioms", colloc: "collocations", phrasal: "phrasal", wf: "wordform", tr: "transform", writing: "writing", reading: "reading", review: "cards"};
  const LATER = {vocab: "Vocabulary section arrives in phase 3", reading: "Reading section arrives in phase 5"};
  const LATER_VI = {vocab: "Mục Vocabulary có ở giai đoạn 3", reading: "Mục Reading có ở giai đoạn 5"};
  let names = null;
  function nameOf(id) {
    if (!names) { names = {}; for (const x of Object.values(RV.sets).flat()) names[x.id] = x.t || x.w || x.base || x.key || (x.p ? x.p.slice(0, 48) + "…" : x.title) || x.id; }
    return names[id] || id;
  }

  // over = a piece planned for an earlier day that took this day's slot; away = a past day's piece not done that day.
  function row(t) {
    const over = PLAN.carriedIn(t), away = PLAN.carriedAway(t);
    const done = PLAN.isDone(t), empty = !t.ids.length, sec = SEC[t.kind];
    const preview = t.ids.slice(0, 5).map(nameOf).map(esc).join(", ") + (t.ids.length > 5 ? ", …" : "");
    let note = "";
    if (empty) note = `<span class="warnc">No content yet</span><span class="vi-sub">Chưa có nội dung, sẽ bổ sung ở giai đoạn sau.</span>`;
    else if (t.missing > 0) note = `<span class="warnc">${t.ids.length}/${t.need} items available</span><span class="vi-sub">Mới có ${t.ids.length}/${t.need} mục, phần còn lại bổ sung sau.</span>`;
    const link = sec && !empty ? `<a class="btn" href="#${sec}?d=${t.date}">Open →<span class="vi-sub">Mở</span></a>`
      : !sec ? `<span class="tp">${LATER[t.kind]}<span class="vi-sub">${LATER_VI[t.kind]}</span></span>` : "";
    return `<div class="task${done ? " done" : ""}${over ? " over" : ""}${away ? " away" : ""}">
      <label class="tick"><input type="checkbox" data-task="${esc(t.key)}" ${done ? "checked" : ""} ${empty || !PLAN.canTick(t) || (t.kind === "review" && done) ? "disabled" : ""} aria-label="${esc(t.en)}"></label>
      <div class="tbody"><div class="ttl">${over ? `<span class="late">Carried over from ${dmy(t.date)}<span class="vi-sub">Dời từ ngày ${dmy(t.date)}</span></span>` : ""}${away ? `<span class="late moved">Not done, moved to the next day<span class="vi-sub">Chưa xong, đã dời sang ngày sau</span></span>` : ""}${esc(t.en)}<span class="vi-sub">${esc(t.vi)}</span></div>
      ${preview ? `<div class="tp">${preview}</div>` : ""}${note}</div>
      <div class="tmin">${t.min}'</div><div class="tlink">${link}</div></div>`;
  }
  const lookup = {};
  const remember = ts => { ts.forEach(t => lookup[t.key] = t); return ts; };
  const sum = ts => ts.reduce((a, t) => a + t.min, 0);

  function renderToday() {
    const el = $("todayBox"); if (!el) return;
    const P = PLAN.build(), s = ST.s, today = ST.today(), [en, vi] = longDate(today);
    const i = PLAN.diff(s.start, today);
    let html = `<div class="head"><div><h2>Today <span class="vi-sub">Hôm nay</span></h2><p>${esc(en)}<span class="vi-sub">${esc(vi)}</span></p></div>`;
    if (i < 0) {
      const ts = remember(PLAN.tasksFor(s.start));
      html += `</div><div class="notice">Your plan starts on ${esc(longDate(s.start)[0])}, in ${-i} day${i === -1 ? "" : "s"}. Here is day 1; you can start early, and ticks count for day 1.<span class="vi-sub">Lịch bắt đầu ${esc(longDate(s.start)[1])}, còn ${-i} ngày. Dưới đây là ngày 1, bạn có thể làm trước.</span></div>
        <div class="tasks">${ts.map(t => row(t)).join("")}</div><p class="tp">Total ≈ ${sum(ts)} minutes · Tổng ≈ ${sum(ts)} phút</p>`;
      el.innerHTML = html; return;
    }
    const ts = remember(PLAN.tasksFor(today)), over = ts.filter(PLAN.carriedIn);
    const withContent = ts.filter(t => t.ids.length), doneMin = sum(withContent.filter(PLAN.isDone)), totMin = sum(withContent);
    const n = PLAN.diff(s.start, PLAN.endDate()) + 1;
    html += `<div class="dayno">${i < n ? `Day ${i + 1} / ${n}<span class="vi-sub">Ngày ${i + 1} / ${n}</span>` : `Plan finished<span class="vi-sub">Đã hết lịch, chỉ còn ôn tập</span>`}</div></div>`;
    html += `<div class="prog big"><i style="width:${totMin ? doneMin / totMin * 100 : 0}%"></i></div><p class="tp">${doneMin} / ${totMin} minutes done today · Đã xong ${doneMin}/${totMin} phút</p>`;
    if (over.length) html += `<div class="notice">${over.length} unfinished task${over.length > 1 ? "s" : ""} from earlier days took the place of today's task${over.length > 1 ? "s" : ""} of the same kind, so today still takes the usual time; the rest of the plan moves back. Anything you don't tick today moves on to tomorrow in the same way.<span class="vi-sub">${over.length} việc chưa xong của ngày trước đã thay chỗ việc cùng loại hôm nay, nên thời lượng hôm nay không đổi; phần lịch phía sau lùi lại. Việc nào hôm nay chưa tích sẽ tự thay chỗ việc cùng loại của ngày mai.</span></div>`;
    html += `<h3 class="sub">Today's tasks <span class="vi-sub">Việc hôm nay (≈ ${sum(ts)} phút)</span></h3>`;
    html += ts.length ? `<div class="tasks">${ts.map(t => row(t)).join("")}</div>` : `<div class="empty">Nothing planned today.<span class="vi-sub">Hôm nay không có việc.</span></div>`;
    el.innerHTML = html;
  }

  let picked = null;
  function dayState(date, today) {
    const all = PLAN.tasksFor(date), ts = all.filter(t => t.ids.length);
    const d = ts.filter(PLAN.isDone).length;
    return {ts, d, n: ts.length, min: sum(all), cls: !ts.length ? "none" : d === ts.length ? "full" : date < today ? "moved" : d ? "part" : ""};
  }
  function renderCal() {
    const el = $("calBox"); if (!el) return;
    const s = ST.s, P = PLAN.build(), today = ST.today();
    if (!picked) picked = today >= s.start && today <= PLAN.endDate() ? today : s.start;
    let html = `<div class="head"><div><h2>Calendar <span class="vi-sub">Lịch học</span></h2><p>90 minutes a day for ${s.weeks} weeks, ${esc(longDate(s.start)[0])} to ${esc(longDate(PLAN.endDate())[0])}. Click a day to see its tasks.<span class="vi-sub">90 phút mỗi ngày trong ${s.weeks} tuần, từ ${dmy(s.start)} đến ${dmy(PLAN.endDate())}. Bấm vào một ngày để xem việc của ngày đó.</span></p></div></div>
    <form class="settings" id="planForm">
      <label>Start date<span class="vi-sub">Ngày bắt đầu</span><input type="date" name="start" value="${s.start}" required></label>
      <label>Weeks<span class="vi-sub">Số tuần</span><input type="number" name="weeks" min="1" max="26" value="${s.weeks}" required></label>
      <label>Writing<span class="vi-sub">Viết luận</span><select name="every">${[1, 2, 3].map(k => `<option value="${k}" ${s.writingEvery === k ? "selected" : ""}>${k === 1 ? "every day · mỗi ngày" : `every ${k} days · ${k} ngày/bài`}</option>`).join("")}</select></label>
      <button class="btn main">Save plan<span class="vi-sub">Lưu lịch</span></button>
    </form>
    <p class="tp">Reviews after 1, 3, 7, 14 and 30 days are added automatically. A task you don't tick takes the place of the same kind of task the next day, and the rest of the plan moves back, so each day keeps the same length. Ticked tasks stay ticked if you change the plan. Content needed: ${s.weeks * 70} words, ${s.weeks * 7} idioms, ${Math.ceil(s.weeks * 17.5)} collocations and phrasal verbs each, ${s.weeks * 35} word-form and transformation sentences each, ${P.totals.writing} essays, ${P.totals.reading} reading passages.<span class="vi-sub">Ôn lại sau 1, 3, 7, 14, 30 ngày được tự thêm vào. Việc chưa tích sẽ thay chỗ việc cùng loại của ngày sau, phần lịch phía sau lùi lại, nên mỗi ngày vẫn giữ nguyên thời lượng. Đổi lịch không làm mất các việc đã đánh dấu.</span></p>
    <div class="legend"><span><i class="full"></i>All done · Xong hết</span><span><i class="part"></i>In progress · Đang làm</span><span><i class="moved"></i>Unfinished, moved on · Chưa xong, đã dời sang ngày sau</span><span><i class="today"></i>Today · Hôm nay</span></div>`;
    const first = PLAN.pd(s.start), last = PLAN.pd(PLAN.add(PLAN.endDate(), 0));
    for (let m = new Date(first.getFullYear(), first.getMonth(), 1); m <= last; m.setMonth(m.getMonth() + 1)) {
      const y = m.getFullYear(), mo = m.getMonth(), days = new Date(y, mo + 1, 0).getDate(), lead = (new Date(y, mo, 1).getDay() + 6) % 7;
      html += `<div class="month"><h3>${MON[mo]} ${y}<span class="vi-sub">Tháng ${mo + 1}/${y}</span></h3><div class="cal">${[1, 2, 3, 4, 5, 6, 0].map(k => `<div class="wd">${WD_EN[k]}<span class="vi-sub">${WD_VI[k]}</span></div>`).join("")}`;
      html += "<div></div>".repeat(lead);
      for (let d = 1; d <= days; d++) {
        const ds = PLAN.fmt(new Date(y, mo, d));
        if (ds < s.start || ds > PLAN.endDate()) { html += `<div class="cday off"><b>${d}</b></div>`; continue; }
        const st = dayState(ds, today);
        html += `<button class="cday ${st.cls}${ds === today ? " today" : ""}${ds === picked ? " pick" : ""}" data-day="${ds}" aria-label="${ds}: ${st.d} of ${st.n} tasks done"><b>${d}</b><span>${st.d}/${st.n}</span><small>${st.min}'</small></button>`;
      }
      html += `</div></div>`;
    }
    const ts = remember(PLAN.tasksFor(picked)), [en, vi] = longDate(picked);
    html += `<div class="daypanel" id="dayPanel"><h3>${esc(en)}<span class="vi-sub">${esc(vi)} · Ngày ${PLAN.diff(s.start, picked) + 1} · ≈ ${sum(ts)} phút</span></h3>${ts.length ? `<div class="tasks">${ts.map(t => row(t)).join("")}</div>` : `<div class="empty">No tasks.<span class="vi-sub">Không có việc.</span></div>`}</div>`;
    el.innerHTML = html;
    $("planForm").onsubmit = e => {
      e.preventDefault();
      const f = new FormData(e.target), start = f.get("start"), weeks = Math.min(26, Math.max(1, parseInt(f.get("weeks"), 10) || 8));
      if (!/^\d{4}-\d{2}-\d{2}$/.test(start)) return;
      Object.assign(ST.s, {start, weeks, writingEvery: +f.get("every")}); ST.save(); picked = null; refresh();
    };
  }
  function refresh() { renderToday(); renderCal(); if (window.APP) APP.afterTick(); }

  document.addEventListener("change", e => {
    const k = e.target.dataset && e.target.dataset.task; if (!k) return;
    const t = lookup[k] || PLAN.tasksFor(k.split("|")[0]).find(x => x.key === k);
    if (!t) return;
    PLAN.setDone(t, e.target.checked);
    refresh();
  });
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-day]"); if (!b) return;
    picked = b.dataset.day; renderCal();
    const p = $("dayPanel"); if (p) p.scrollIntoView({behavior: "smooth", block: "nearest"});
  });
  return {renderToday, renderCal, refresh, row, lookup, remember, dmy, longDate};
})();
