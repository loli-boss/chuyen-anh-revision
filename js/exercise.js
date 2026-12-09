// Exercises for Vocabulary and Phrasal verbs: fill the gap, match, multiple choice, write a sentence, choose the particle.
// EX.panel(el, kind, pool, all, onScore): pool = items to practise (today's set or the filtered list), all = whole list for distractors.
window.EX = (() => {
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
  const mk = s => esc(s).replace(/\[(.+?)\]/g, "<mark>$1</mark>");
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const low = s => String(s).toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
  const keyOf = x => (x.ex.match(/\[(.+?)\]/) || [, ""])[1];
  const term = x => x.w || x.t;
  const OBJ = /^(sb|sth|it|yourself|oneself|someone|something)$/;
  // "turn down" + bracket "turned down" -> {verb:"turned", p:"down"}
  function particleOf(x) {
    if (!x.t) return null;
    const p = x.t.split(" ").slice(1).filter(w => !OBJ.test(w)).join(" "), k = keyOf(x);
    if (!p || !k.toLowerCase().endsWith(" " + p)) return null;
    return {verb: k.slice(0, k.length - p.length).trim(), p};
  }
  const MODES = {
    gap: ["Fill the gap", "Điền từ"], match: ["Match word and meaning", "Nối từ với nghĩa"], mc: ["Multiple choice", "Trắc nghiệm"],
    write: ["Write a sentence", "Đặt câu"], particle: ["Choose the particle", "Chọn tiểu từ"]
  };
  const N = {gap: 5, match: 5, mc: 5, write: 2, particle: 5};

  function pick(pool, all, n, ok = () => true) {
    let a = shuffle(pool.filter(ok));
    if (a.length < n) a = a.concat(shuffle(all.filter(x => ok(x) && !a.includes(x))).slice(0, n - a.length));
    return a.slice(0, n);
  }
  function build(mode, kind, pool, all) {
    if (mode === "gap") return pick(pool, all, N.gap).map(x => ({x, mode, a: keyOf(x),
      html: `${esc(x.ex).replace(/\[(.+?)\]/, "<b>________</b>")}<span class="vi-sub">${esc(x.vi)} · ${esc(term(x))}${x.pos ? " (" + x.pos + ")" : ""}</span>`,
      input: `<input type="text" class="exin" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Missing word">`}));
    if (mode === "match") {
      const qs = pick(pool, all, N.match), opts = shuffle(qs);
      return qs.map(x => ({x, mode, a: x.id, html: `<b>${esc(term(x))}</b>`,
        input: `<select class="exin" aria-label="Meaning of ${esc(term(x))}"><option value="">— choose a meaning · chọn nghĩa —</option>${opts.map(o => `<option value="${esc(o.id)}">${esc(o.vi)}</option>`).join("")}</select>`}));
    }
    if (mode === "mc") return pick(pool, all, N.mc).map((x, i) => {
      const others = shuffle(all.filter(y => y !== x && y.vi !== x.vi)).slice(0, 3);
      const toMean = i % 2 === 0, opts = shuffle([x, ...others]);
      return {x, mode, a: x.id, radio: true,
        html: toMean ? `What does <b>${esc(term(x))}</b> mean?<span class="vi-sub">Nghĩa của từ này là gì?</span>` : `Which ${kind === "PV" ? "phrasal verb" : "word"} means <b>${esc(x.vi)}</b>?<span class="vi-sub">Từ nào có nghĩa này?</span>`,
        opts: opts.map(o => ({v: o.id, t: toMean ? o.vi : term(o)}))};
    });
    if (mode === "write") return pick(pool, all, N.write).map(x => ({x, mode,
      html: `Write your own sentence with <b>${esc(term(x))}</b> (${esc(x.vi)}). At least 6 words.<span class="vi-sub">Tự đặt một câu có dùng từ này, ít nhất 6 từ.</span>`,
      input: `<textarea class="exin" rows="2" aria-label="Your sentence with ${esc(term(x))}"></textarea>`}));
    if (mode === "particle") {
      const ps = [...new Set(all.map(particleOf).filter(Boolean).map(o => o.p))];
      return pick(pool, all, N.particle, x => !!particleOf(x)).map(x => {
        const o = particleOf(x), opts = shuffle([o.p, ...shuffle(ps.filter(p => p !== o.p)).slice(0, 3)]);
        return {x, mode, a: o.p, radio: true,
          html: `${esc(x.ex).replace(/\[(.+?)\]/, `<b>${esc(o.verb)} ______</b>`)}<span class="vi-sub">${esc(x.vi)}</span>`,
          opts: opts.map(p => ({v: p, t: p}))};
      });
    }
    return [];
  }
  // Rough check of a learner's own sentence: uses the word (any ending) and is long enough.
  function usesWord(x, s) {
    const t = low(s);
    if (x.w) { const w = x.w.toLowerCase(), stem = w.length > 4 ? w.replace(/(e|y)$/, "") : w; return new RegExp("\\b" + stem.replace(/[^a-z-]/g, "")).test(t); }
    const parts = x.t.split(" ").filter(w => !OBJ.test(w)), v = parts[0].slice(0, 3);
    return new RegExp("\\b" + v).test(t) && parts.slice(1).every(p => new RegExp("\\b" + p + "\\b").test(t));
  }
  function feedback(q, ok) {
    const x = q.x, ex = `${mk(x.ex)}${x.ex_vi ? `<span class="vi-sub">${esc(x.ex_vi)}</span>` : ""}`;
    const what = `<b>${esc(term(x))}</b>${x.pos ? " (" + esc(x.pos) + ")" : ""}: ${esc(x.vi)}`;
    if (q.mode === "write") return ok ? `<span class="good">Uses the word.</span> Compare with the model: ${ex}` : `<span class="badc">The sentence must use “${esc(term(x))}” and have at least 6 words.</span><span class="vi-sub">Câu phải có từ này và dài ít nhất 6 từ.</span> Model: ${ex}`;
    const ans = q.mode === "gap" || q.mode === "particle" ? `Answer: <b>${esc(q.a)}</b>. ` : "";
    return `${ok ? `<span class="good">Correct.</span>` : `<span class="badc">Not quite.</span> ${ans}`}${what}. ${ex}`;
  }

  function panel(el, kind, pool, all, onScore) {
    const modes = Object.keys(MODES).filter(m => m !== "particle" || kind === "PV");
    let mode = el.dataset.mode && modes.includes(el.dataset.mode) ? el.dataset.mode : "gap", qs = [];
    function draw() {
      qs = build(mode, kind, pool, all);
      el.dataset.mode = mode;
      el.innerHTML = `<h3>Practise <span class="vi-sub">Luyện tập: ${pool.length} mục đang hiển thị</span></h3>
        <div class="chips" role="group" aria-label="Exercise type">${modes.map(m => `<button class="chip" data-exmode="${m}" aria-pressed="${m === mode}">${MODES[m][0]}<span class="vi-sub">${MODES[m][1]}</span></button>`).join("")}</div>
        <div class="exq">${qs.map((q, i) => `<div class="q" data-i="${i}"><p>${i + 1}. ${q.html}</p>${q.radio ? `<div class="opts">${q.opts.map(o => `<label><input type="radio" class="exin" name="ex${kind}${i}" value="${esc(o.v)}"><span>${esc(o.t)}</span></label>`).join("")}</div>` : q.input}<div class="fb"></div></div>`).join("")}</div>
        <div class="row" style="margin-top:14px"><button class="btn main" data-excheck disabled>Check<span class="vi-sub">Kiểm tra</span></button><button class="btn" data-exnew>New questions<span class="vi-sub">Câu hỏi khác</span></button><span class="tp" data-exlock>Fill in every question to unlock Check. · Làm hết các câu để mở nút Kiểm tra.</span><span class="score" data-exscore></span></div>`;
    }
    const answerOf = (box, q) => q.radio ? (box.querySelector("input:checked") || {}).value || "" : box.querySelector(".exin").value.trim();
    const complete = () => qs.every((q, i) => answerOf(el.querySelector(`[data-i="${i}"]`), q));
    el.oninput = el.onchange = () => { const b = el.querySelector("[data-excheck]"); if (b && !b.dataset.done) { b.disabled = !complete(); el.querySelector("[data-exlock]").hidden = !b.disabled; } };
    el.onclick = e => {
      const m = e.target.closest("[data-exmode]"); if (m) { mode = m.dataset.exmode; draw(); return; }
      if (e.target.closest("[data-exnew]")) { draw(); return; }
      const c = e.target.closest("[data-excheck]"); if (!c || c.disabled) return;
      let right = 0;
      qs.forEach((q, i) => {
        const box = el.querySelector(`[data-i="${i}"]`), v = answerOf(box, q);
        const ok = q.mode === "write" ? usesWord(q.x, v) && v.split(/\s+/).length >= 6 : q.mode === "gap" ? low(v) === low(q.a) : v === q.a;
        if (ok) right++;
        if (q.radio) box.querySelectorAll("label").forEach(l => { const inp = l.querySelector("input"); l.classList.toggle("right", inp.value === q.a); l.classList.toggle("wrong", inp.checked && inp.value !== q.a); });
        box.querySelectorAll(".exin").forEach(n => { n.disabled = true; });
        box.querySelector(".fb").innerHTML = feedback(q, ok);
      });
      c.disabled = true; c.dataset.done = 1;
      const pct = Math.round(right / qs.length * 100);
      el.querySelector("[data-exscore]").textContent = `${right} / ${qs.length} (${pct}%)`;
      onScore(pct);
    };
    draw();
  }
  return {panel, particleOf};
})();
