(() => {
  const S = window.SHL;
  const AUTH = window.SHL_AUTH;
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const telHref = (t) => "tel:" + t.replace(/[^0-9]/g, "");
  const ytId = (u) => { const m = String(u || "").match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : ""; };
  const cur = document.body.dataset.page;
  const here = location.pathname.split("/").pop() || "index.html";
  const store = { get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} } };

  const ICON = {
    play: '<path d="M8 5.5v13l11-6.5z"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    down: '<path d="M12 4v12M6 11l6 6 6-6M5 20h14"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="1.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
    caret: '<path d="M7 10l5 5 5-5"/>',
  };
  const ic = (n, sw = 1.9) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n] || ""}</svg>`;

  /* 기존 홈페이지 메뉴 구성 */
  const MENU = [
    ["about.html", "단체소개", "about"],
    ["contact.html", "교육의뢰", "contact"],
    ["partners.html", "파트너스", "partners"],
    ["programs.html", "활동영역", "programs"],
    ["news.html", "뉴스·미디어", "news"],
  ];
  const LEADERS = [
    ["jobs.html", "채용정보", "jobs"],
    ["materials.html", "교육자료", "materials"],
    ["massage.html", "스포츠마사지", "massage"],
    ["sepa.html", "SEPA", "sepa"],
  ];
  const inLeaders = LEADERS.some((x) => x[2] === cur);

  const head = $("#gnav");
  if (head) head.innerHTML = `
    <div class="wrap in">
      <a class="logo" href="index.html"><img src="assets/img/logo.png" alt="${S.name} Senior Healthcare Leaders"></a>
      <nav class="menu" aria-label="주 메뉴">
        ${MENU.map(([h, t, k]) => `<a href="${h}"${k === cur ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
        <div class="dd${inLeaders ? " on" : ""}">
          <button type="button" class="dd-btn" aria-expanded="false">리더스 ${ic("caret", 2.2)}</button>
          <div class="dd-menu">
            <p class="dd-note">${ic("lock")} 회원 전용</p>
            ${LEADERS.map(([h, t, k]) => `<a href="${h}"${k === cur ? ' aria-current="page"' : ""}>${t}</a>`).join("")}
          </div>
        </div>
      </nav>
      <a class="mem" href="member.html"${cur === "member" ? ' aria-current="page"' : ""}>${ic("user")}<span>로그인</span></a>
      <div class="fs" role="group" aria-label="글자 크기">
        <button type="button" data-size="m" aria-label="글자 보통">가</button><button type="button" data-size="l" aria-label="글자 크게">가</button>
      </div>
      <button class="burger" type="button" aria-label="메뉴 열기" aria-expanded="false"><span></span><span></span></button>
    </div>`;
  const dd = $(".dd");
  if (dd) {
    const btn = $(".dd-btn", dd);
    btn.addEventListener("click", () => { const o = dd.classList.toggle("open"); btn.setAttribute("aria-expanded", o); });
    document.addEventListener("click", (e) => { if (!dd.contains(e.target)) { dd.classList.remove("open"); btn.setAttribute("aria-expanded", false); } });
    addEventListener("keydown", (e) => { if (e.key === "Escape") { dd.classList.remove("open"); btn.setAttribute("aria-expanded", false); } });
  }
  const applySize = (v) => { document.documentElement.dataset.size = v; $$(".fs button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.size === v)); };
  applySize(store.get("shl-size") || "m");
  $$(".fs button").forEach((b) => b.addEventListener("click", () => { applySize(b.dataset.size); store.set("shl-size", b.dataset.size); }));
  const bur = $(".burger");
  if (bur) bur.addEventListener("click", () => { const o = document.body.classList.toggle("open"); bur.setAttribute("aria-expanded", o); bur.setAttribute("aria-label", o ? "메뉴 닫기" : "메뉴 열기"); });
  const onScroll = () => document.body.classList.toggle("scrolled", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const foot = $("#gfoot");
  if (foot) foot.innerHTML = `
    <div class="wrap">
      <div class="f-top">
        <div>
          <img class="f-logo" src="assets/img/logo.png" alt="${S.name}">
          <p class="f-desc">시니어 운동재활과 인지재활의 연구·교육을 지원하는<br>스포츠의학 전문가 비영리 법인단체</p>
        </div>
        <div class="f-call"><span>교육 문의</span><a href="${telHref(S.tel)}">${S.tel}</a><small>${S.hours}</small></div>
      </div>
      <nav class="f-nav">${MENU.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}<a href="member.html">리더스 (회원 전용)</a></nav>
      <p class="f-info">단체명 ${S.name}<i></i>대표 ${S.leaders[0].name}<i></i>고유번호 ${S.regno}<br>전화 ${S.tel}<i></i>팩스 ${S.fax}<br>${S.address}</p>
      <p class="copy">© ${new Date().getFullYear()} Senior Healthcare Leaders. All rights reserved.</p>
    </div>`;

  /* 공개 렌더러 */
  const R = {
    programs(el) {
      const lim = +el.dataset.limit || S.programs.length;
      el.innerHTML = S.programs.slice(0, lim).map((p) => `<li><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p></li>`).join("");
    },
    vision(el) { el.innerHTML = S.vision.map((v) => `<li><h3>${esc(v.t)}</h3><p>${esc(v.d)}</p></li>`).join(""); },
    people(el) {
      el.innerHTML = S.leaders.map((p) => `<li class="lead-p"><span>${esc(p.role)}</span><b>${esc(p.name)}</b></li>`).join("") +
        S.instructors.map((p) => `<li><span>강사</span><b>${esc(p.name)}</b><em>${p.fields.map(esc).join(" · ")}</em></li>`).join("");
    },
    news(el) {
      const lim = +el.dataset.limit || S.news.length;
      el.innerHTML = S.news.slice(0, lim).map((n) => `<li><time>${esc(n.date)}</time><span>${esc(n.t)}</span></li>`).join("") || `<li><span>새 소식이 곧 올라옵니다.</span></li>`;
    },
    partners(el) {
      el.innerHTML = S.partners.map((p) => `<li><span class="pl"><img src="assets/img/partners/${esc(p.img)}" alt="${esc(p.name)}" loading="lazy"></span><b>${esc(p.name)}</b></li>`).join("");
    },
    leaders(el) {
      const desc = { jobs: "회원 대상 강사·채용 공고", materials: "교육 영상과 교안(PPT) 내려받기", massage: "근육별 마사지 영상과 교안", sepa: "시니어운동처방학과 동문회" };
      el.innerHTML = LEADERS.map(([h, t, k]) => `<li><a href="${h}"><span class="lk">${ic("lock")}</span><b>${t}</b><small>${desc[k]}</small><i>${ic("arrow")}</i></a></li>`).join("");
    },
  };
  $$("[data-render]").forEach((el) => R[el.dataset.render] && R[el.dataset.render](el));

  /* 회원 전용 페이지 */
  const lockBox = `<div class="locked"><span class="lk-big">${ic("lock", 1.7)}</span><b>리더스 회원 전용 메뉴입니다</b><p>아이디(휴대폰 번호)와 비밀번호(생년월일 6자리)로 로그인하면 볼 수 있습니다.</p><a class="btn" href="member.html?next=${encodeURIComponent(here)}">로그인하기</a></div>`;
  const empty = (what) => `<div class="lib-empty"><p>${what}을 준비하고 있습니다.</p><span>자료가 올라오면 이곳에서 바로 보실 수 있습니다.</span></div>`;
  const kb = (n) => n > 1048576 ? (n / 1048576).toFixed(1) + "MB" : Math.max(1, Math.round(n / 1024)) + "KB";
  const oneFile = (f, label) => `<button type="button" class="dl" data-v="${esc(f.vault)}" data-n="${esc(f.name)}">${ic("down")}<span>${label}</span><small>${esc(f.name)} · ${kb(f.size || 0)}</small></button>`;
  const fileBtn = (it, label = "교안 내려받기") => (it.vault ? oneFile(it, label) : "") + (it.files || []).map((f) => oneFile(f, label)).join("");
  const linkify = (t) => esc(t).replace(/https?:\/\/[^\s<]+/g, (u) => `<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
  const videoBox = (u, title) => { const id = ytId(u); return id ? `<button type="button" class="vd-th" data-id="${id}" aria-label="${esc(title)} 재생"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy"><span>${ic("play")}</span></button>` : ""; };
  const listView = (items, what, label) => items.length ? `<ul class="mlist">${items.map((it) => `
      <li>
        ${videoBox(it.video, it.title) ? `<div class="vd">${videoBox(it.video, it.title)}</div>` : ""}
        <div class="mi">${it.cat ? `<small>${esc(it.cat)}</small>` : ""}<h3>${esc(it.title)}</h3>${it.date ? `<time>${esc(it.date)}</time>` : ""}${it.body ? `<p>${linkify(it.body)}</p>` : ""}${fileBtn(it, label)}${it.pending ? `<span class="pending">${ic("file")} ${esc(it.pending)}</span>` : ""}</div>
      </li>`).join("")}</ul>` : empty(what);

  const G = {
    massage(el, D) {
      el.innerHTML = `<ul class="mgrid">${(D.massage || []).map((m) => `
        <li><button type="button" class="mc" data-id="${esc(m.id)}">
          <span class="mc-img"><img src="assets/img/muscle/${esc(m.id)}.webp" alt="" loading="lazy"></span>
          <span class="mc-txt"><small>${esc(m.area)}</small><b>${esc(m.name)}</b></span>
          <span class="mc-go">${ic("arrow")}</span></button></li>`).join("")}</ul>`;
    },
    materials(el, D) { el.innerHTML = listView(D.materials || [], "교육자료"); },
    sepa(el, D) { el.innerHTML = listView(D.sepa || [], "SEPA 자료", "자료 내려받기"); },
    jobs(el, D) { el.innerHTML = listView(D.jobs || [], "채용정보", "첨부파일 내려받기"); },
  };
  const gate = $("[data-gate]");
  if (gate && AUTH) {
    gate.innerHTML = `<p class="loading">불러오는 중입니다…</p>`;
    AUTH.ready.then(() => {
      if (!AUTH.member) { gate.innerHTML = lockBox; return; }
      G[gate.dataset.gate](gate, AUTH.data);
    });
  }

  /* 근육 상세 창 */
  let dlg;
  const openMuscle = (id) => {
    const m = (AUTH.data.massage || []).find((x) => x.id === id); if (!m) return;
    if (!dlg) {
      dlg = document.createElement("div"); dlg.className = "md"; dlg.hidden = true;
      dlg.innerHTML = `<div class="md-box" role="dialog" aria-modal="true" aria-labelledby="md-h"><button type="button" class="md-x" aria-label="닫기">${ic("close", 2.2)}</button><div class="md-body"></div></div>`;
      document.body.appendChild(dlg);
      const close = () => { dlg.hidden = true; $(".md-body", dlg).innerHTML = ""; document.body.classList.remove("lock"); };
      $(".md-x", dlg).onclick = close;
      dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); });
      addEventListener("keydown", (e) => { if (e.key === "Escape" && !dlg.hidden) close(); });
    }
    const vids = [m.video, ...(m.videos || [])].map(ytId).filter(Boolean), vid = vids[0];
    $(".md-body", dlg).innerHTML = `
      <div class="md-media">${vid
        ? vids.map((v, i) => `<iframe src="https://www.youtube-nocookie.com/embed/${v}?rel=0" title="${esc(m.name)} 영상 ${i + 1}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`).join("")
        : `<img src="assets/img/muscle/${esc(m.id)}.webp" alt="${esc(m.name)} 위치">`}</div>
      <div class="md-info">
        <small>${esc(m.area)}</small>
        <h2 id="md-h">${esc(m.name)}</h2>
        <div class="md-acts">
          ${vid ? "" : `<span class="pending">${ic("play")} 마사지 영상 준비 중</span>`}
          ${m.vault ? fileBtn(m) : `<span class="pending">${ic("file")} 교안 준비 중</span>`}
        </div>
      </div>`;
    dlg.hidden = false; document.body.classList.add("lock"); $(".md-x", dlg).focus();
  };

  document.addEventListener("click", async (e) => {
    const mc = e.target.closest(".mc"); if (mc) { openMuscle(mc.dataset.id); return; }
    const th = e.target.closest(".vd-th");
    if (th) {
      const f = document.createElement("iframe");
      f.src = `https://www.youtube-nocookie.com/embed/${th.dataset.id}?autoplay=1&rel=0`;
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.title = "영상";
      th.replaceWith(f); return;
    }
    const dl = e.target.closest(".dl");
    if (dl && AUTH && AUTH.member) {
      const sp = $("span", dl), t = sp.textContent;
      sp.textContent = "내려받는 중…"; dl.disabled = true;
      try {
        const blob = await AUTH.fetchFile({ vault: dl.dataset.v });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = dl.dataset.n;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(a.href), 4000);
        sp.textContent = t;
      } catch (err) { sp.textContent = "내려받지 못했습니다. 다시 시도해 주세요."; }
      dl.disabled = false;
    }
  });

  /* 교육의뢰 */
  const form = $("#req");
  if (form) form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const v = (n) => (form.elements[n].value || "").trim();
    const progs = $$("input[name=prog]:checked", form).map((x) => x.value).join(", ");
    const text = [`[교육의뢰] ${v("org")}`, `기관명: ${v("org")}`, `담당자: ${v("name")}`, `연락처: ${v("phone")}`,
      `희망 프로그램: ${progs || "상담 후 결정"}`, `대상·인원: ${v("target")}`, `희망 일정: ${v("when")}`, "", v("msg")].join("\n");
    if (S.email) { location.href = `mailto:${S.email}?subject=${encodeURIComponent(`[교육의뢰] ${v("org")}`)}&body=${encodeURIComponent(text)}`; return; }
    let copied = false;
    try { await navigator.clipboard.writeText(text); copied = true; } catch (err) {}
    const out = $("#req-done"); out.hidden = false;
    $("pre", out).textContent = text;
    $(".msg", out).textContent = copied ? "의뢰 내용을 복사했습니다. 전화 또는 팩스로 전달해 주시면 빠르게 회신드립니다." : "아래 의뢰 내용을 전화 또는 팩스로 전달해 주시면 빠르게 회신드립니다.";
    out.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  /* 로그인 · 가입 신청 */
  const mf = $("#mem-form");
  if (mf && AUTH) {
    const next = new URLSearchParams(location.search).get("next");
    const safeNext = next && /^[\w-]+\.html$/.test(next) ? next : "";
    const tabs = $$(".mtab button");
    const showTab = (k) => { tabs.forEach((t) => t.setAttribute("aria-selected", t.dataset.t === k)); $("#pane-login").hidden = k !== "login"; $("#pane-join").hidden = k !== "join"; };
    tabs.forEach((t) => t.addEventListener("click", () => showTab(t.dataset.t)));
    if (location.hash === "#join") showTab("join");
    const showIn = () => {
      $("#mem-in").hidden = false; $(".mtab").hidden = true; $("#pane-login").hidden = true; $("#pane-join").hidden = true;
      $("#mem-name").textContent = AUTH.member.name;
      if (safeNext) $("#mem-go").href = safeNext;
      const ms = $(".mem span"); if (ms) ms.textContent = "로그아웃";
    };
    AUTH.ready.then(() => { if (AUTH.member) showIn(); });
    const err = (f, n, msg) => { f.elements[n].setAttribute("aria-invalid", !!msg); $(`#e-${n}`).textContent = msg || ""; };
    const digits = (v) => v.replace(/\D/g, "");
    mf.addEventListener("submit", async (e) => {
      e.preventDefault();
      const id = mf.elements.uid.value.trim(), pw = mf.elements.upw.value;
      let ok = true;
      if (!/^01[016789]\d{7,8}$/.test(digits(id))) { err(mf, "uid", "아이디는 가입하신 휴대폰 번호입니다. 예: 010-1234-5678"); ok = false; } else err(mf, "uid");
      if (!/^\d{6}$/.test(pw.trim())) { err(mf, "upw", "비밀번호는 생년월일 6자리 숫자입니다. 예: 920319"); ok = false; } else err(mf, "upw");
      const box = $("#mem-msg"); box.hidden = true;
      if (!ok) return;
      const btn = $("button[type=submit]", mf); btn.disabled = true; btn.textContent = "확인 중입니다…";
      const pass = await AUTH.login(id, pw);
      btn.disabled = false; btn.textContent = "로그인";
      if (pass) { showIn(); if (safeNext) setTimeout(() => (location.href = safeNext), 700); }
      else { box.hidden = false; box.textContent = "아이디 또는 비밀번호가 맞지 않습니다. 다시 확인해 주세요. 계속 안 되면 062-958-7598로 문의해 주세요."; }
    });
    const jf = $("#join-form");
    if (jf) jf.addEventListener("submit", async (e) => {
      e.preventDefault();
      const sid = jf.elements.sid.value.trim(), name = jf.elements.jname.value.trim(), phone = jf.elements.jphone.value.trim();
      let ok = true;
      if (!/^\d{6,10}$/.test(sid)) { err(jf, "sid", "학번을 숫자로만 정확히 입력해 주세요."); ok = false; } else err(jf, "sid");
      if (!/^[가-힣]{2,10}$/.test(name.replace(/\s/g, ""))) { err(jf, "jname", "이름을 한글로 정확히 입력해 주세요."); ok = false; } else err(jf, "jname");
      if (!/^01[016789]\d{7,8}$/.test(digits(phone))) { err(jf, "jphone", "휴대폰 번호를 정확히 입력해 주세요. 예: 010-1234-5678"); ok = false; } else err(jf, "jphone");
      if (!jf.elements.agree.checked) { $("#e-agree").textContent = "개인정보 이용에 동의해 주세요."; ok = false; } else $("#e-agree").textContent = "";
      if (!ok) return;
      const text = `[SHL 회원가입 신청]\n학번: ${sid}\n이름: ${name.replace(/\s/g, "")}\n휴대폰: ${phone}`;
      let copied = false;
      try { await navigator.clipboard.writeText(text); copied = true; } catch (err2) {}
      const out = $("#join-done"); out.hidden = false;
      $("pre", out).textContent = text;
      $(".msg", out).textContent = (copied ? "신청 내용을 복사했습니다. " : "") + "관리자에게 전달해 주시면 확인 후 등록해 드립니다. 등록되면 휴대폰 번호가 아이디, 생년월일 6자리가 비밀번호가 됩니다.";
    });
    const lo = $("#mem-out");
    if (lo) lo.addEventListener("click", () => { AUTH.logout(); location.href = "member.html"; });
  }
  const memBtn = $(".mem");
  if (memBtn && AUTH) AUTH.ready.then(() => {
    if (!AUTH.member) return;
    $("span", memBtn).textContent = "로그아웃";
    memBtn.addEventListener("click", (e) => { e.preventDefault(); AUTH.logout(); location.href = "member.html"; });
  });

  /* 등장 효과 */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: 0.06 });
    $$(".rv").forEach((el) => io.observe(el));
  } else $$(".rv").forEach((el) => el.classList.add("in"));
})();
