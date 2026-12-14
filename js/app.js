(function () {
  "use strict";
  var S = window.SITE;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var page = document.body.dataset.page || "";

  /* ---------- 글자 처리 ---------- */
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var TODO = '<mark class="todo">입력 필요</mark>';
  function val(v, blank) { return v ? esc(v) : (blank || TODO); }

  /* ---------- 아이콘 ---------- */
  var P = {
    cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
    right: '<path d="M9 5l7 7-7 7"/>',
    left: '<path d="M15 5l-7 7 7 7"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    chat: '<path d="M12 4C6.8 4 3 7.1 3 11c0 2.5 1.6 4.6 4 5.9L6.3 20l3.8-2.4c.6.1 1.2.2 1.9.2 5.200 0 9-3.100 9-6.800S17.200 4 12 4z" fill="currentColor"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.500-1-8-4-8-9V6z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>',
    play: '<path d="M7 4l13 8-13 8z"/>',
    pause: '<path d="M9 5v14M15 5v14"/>',
    youtube: '<rect x="2.500" y="6" width="19" height="12" rx="4"/><path d="M10.500 9.500l4.500 2.500-4.500 2.500z"/>',
    insta: '<rect x="3.500" y="3.500" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/>'
  };
  function icon(n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + P[n] + "</svg>"; }
  var LOGO = '<svg viewBox="0 0 40 40" aria-hidden="true"><path class="sail-main" d="M21 2C16 12 10 22 3 30h18z"/><path class="sail-jib" d="M23 10c6 6 10 13 12 20H23z"/><path class="sail-main" d="M2 32.500h36c-2 3.500-5 5.500-9 5.500H11c-4 0-7-2-9-5.500z"/></svg>';

  /* ---------- 공통: 상단 메뉴 / 하단 / 떠 있는 버튼 ---------- */
  var MENU = [
    ["about", "클럽소개", "about.html", [["인사말·연혁", "about.html#greeting"], ["시설 안내", "about.html#facility"], ["오시는 길", "about.html#location"]]],
    ["programs", "프로그램", "programs.html", S.programs.map(function (p) { return [p.name, "program-" + p.key + ".html"]; })],
    ["schedule", "일정·행사", "schedule.html", [["행사 일정", "schedule.html#events"], ["강좌 모집", "schedule.html#classes"]]],
    ["media", "영상·작품", "media.html", [["영상", "media.html#videos"], ["사진", "media.html#photos"]]],
    ["news", "소식", "news.html", []]
  ];
  var tel = S.contact.phone ? "tel:" + S.contact.phone.replace(/[^\d+]/g, "") : "apply.html#contact";

  function menuList(withDrop) {
    return "<ul>" + MENU.map(function (m) {
      var sub = m[3].length ? "<ul" + (withDrop ? ' class="drop"' : "") + ">" + m[3].map(function (s) {
        return '<li><a href="' + s[1] + '">' + esc(s[0]) + "</a></li>";
      }).join("") + "</ul>" : "";
      return '<li><a href="' + m[2] + '"' + (page === m[0] ? ' aria-current="page"' : "") + ">" + m[1] + "</a>" + sub + "</li>";
    }).join("") + "</ul>";
  }
  var logo = '<a class="logo" href="index.html">' + LOGO + '<span class="logo-text"><span class="logo-ko">코리아 챌린지 요트 클럽</span><span class="logo-en" lang="en">KOREA CHALLENGE YACHT CLUB</span></span></a>';

  var header = $("#header");
  header.className = "header";
  header.innerHTML = '<div class="wrap">' + logo + '<nav class="gnb" aria-label="주 메뉴">' + menuList(true) +
    '</nav><div class="header-actions"><a class="btn btn-fill" href="apply.html">신청하기</a>' +
    '<button class="burger" type="button" aria-label="메뉴 열기" aria-expanded="false">' + icon("menu") + "</button></div></div>";

  var mm = document.createElement("dialog");
  mm.className = "mobile-menu";
  mm.setAttribute("aria-label", "전체 메뉴");
  mm.style.cssText = "width:100%;height:100%;max-width:100%;max-height:100%;border:0;margin:0;color:inherit";
  mm.innerHTML = '<div class="top">' + logo + '<button class="burger" style="display:inline-flex" type="button" aria-label="메뉴 닫기">' + icon("close") +
    '</button></div><nav aria-label="모바일 메뉴">' + menuList(false) + '</nav><a class="btn btn-line" href="' + esc(tel) + '">전화 문의</a>';
  document.body.appendChild(mm);
  var burger = $(".burger", header);
  burger.addEventListener("click", function () {
    mm.showModal(); document.body.classList.add("locked"); burger.setAttribute("aria-expanded", "true");
  });
  mm.addEventListener("close", function () {
    document.body.classList.remove("locked"); burger.setAttribute("aria-expanded", "false");
  });
  $(".top button", mm).addEventListener("click", function () { mm.close(); });
  $$("a", mm).forEach(function (a) { a.addEventListener("click", function () { mm.close(); }); });
  window.matchMedia("(min-width:1025px)").addEventListener("change", function (e) { if (e.matches && mm.open) mm.close(); });

  function sns(url, name, ic) {
    return url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener" aria-label="' + name + '">' + icon(ic) + "</a>"
      : '<span role="img" aria-label="' + name + ' (주소 입력 필요)" title="' + name + ' 주소 입력 필요">' + icon(ic) + "</span>";
  }
  var C = S.contact;
  var footer = $("#footer");
  footer.className = "footer";
  footer.innerHTML = '<div class="wrap"><div class="footer-top"><a href="privacy.html">개인정보처리방침</a><div class="sns">' +
    sns(C.youtube, "유튜브", "youtube") + sns(C.instagram, "인스타그램", "insta") + sns(C.kakao, "카카오톡 채널", "chat") +
    "</div></div>" + logo + "<address>주소 " + val(C.address) + "<br>전화 " + val(C.phone) + " &nbsp; 이메일 " + val(C.email) +
    "<br>© 코리아 챌린지 요트 클럽</address></div>";

  var fl = document.createElement("div");
  fl.className = "float";
  fl.innerHTML = '<a class="f-apply" href="apply.html" aria-label="신청 안내로 이동">' + icon("cal") + "</a>" +
    (C.kakao ? '<a class="f-kakao" href="' + esc(C.kakao) + '" target="_blank" rel="noopener" aria-label="카카오톡 문의">' + icon("chat") + "</a>" : "") +
    '<button class="f-top" type="button" aria-label="맨 위로" hidden>' + icon("up") + "</button>";
  document.body.appendChild(fl);
  var topBtn = $(".f-top", fl);
  topBtn.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); });
  function onScroll() {
    header.classList.toggle("scrolled", window.scrollY > 4);
    topBtn.hidden = window.scrollY < (page === "home" ? 640 : 240);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 설정값 채우기 ---------- */
  $$("[data-fill]").forEach(function (el) {
    var v = el.dataset.fill.split(".").reduce(function (o, k) { return o && o[k]; }, S);
    el.innerHTML = val(v, el.dataset.blank);
  });
  $$("[data-tel]").forEach(function (a) { a.href = tel; });

  /* ---------- 프로그램 카드 ---------- */
  function card(p) {
    return '<a class="card reveal" data-tag="' + esc(p.tag) + '" href="program-' + p.key + '.html">' +
      '<div class="card-img"><img src="images/program-' + p.key + '-1.jpg" alt="' + esc(p.alts[0]) + '" loading="lazy"><span class="pill">' + esc(p.tag) + "</span></div>" +
      '<div class="card-body"><h3>' + esc(p.name) + '</h3><p class="desc">' + esc(p.summary) + "</p>" +
      '<p class="meta">대상 ' + val(p.target) + " &nbsp;소요 시간 " + val(p.duration) + "</p>" +
      '<span class="more">자세히 보기 ' + icon("right") + "</span></div></a>";
  }
  $$("[data-cards]").forEach(function (el) {
    var skip = el.dataset.cards;
    el.innerHTML = S.programs.filter(function (p) { return p.key !== skip; }).map(card).join("");
  });
  $$(".filters button").forEach(function (b) {
    b.addEventListener("click", function () {
      $$(".filters button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      $$("[data-cards] .card").forEach(function (c) {
        c.hidden = b.dataset.filter !== "전체" && c.dataset.tag !== b.dataset.filter;
        c.classList.add("in");
      });
    });
  });

  /* ---------- 구글 시트 CSV ---------- */
  function parseCSV(text) {
    var rows = [], row = [], cell = "", q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(cell); cell = ""; }
      else if (c === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
      else if (c !== "\r") cell += c;
    }
    row.push(cell); rows.push(row);
    var head = rows.shift().map(function (h) { return h.replace(/^﻿/, "").trim(); });
    return rows.filter(function (r) { return r.some(function (v) { return v.trim(); }); }).map(function (r) {
      var o = {}; head.forEach(function (h, i) { o[h] = (r[i] || "").trim(); }); return o;
    });
  }
  /* 읽기에 실패하면 기본 내용을 돌려줍니다. */
  function load(name) {
    var url = S.sheets[name];
    if (!url) return Promise.resolve({ rows: S.defaults[name], ok: false });
    return fetch(url).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.text();
    }).then(function (t) {
      if (/^\s*</.test(t)) throw new Error("not csv");
      var rows = parseCSV(t);
      if (!rows.length) throw new Error("empty");
      return { rows: rows, ok: true };
    }).catch(function () { return { rows: S.defaults[name], ok: false, failed: true }; });
  }
  function parseDate(s) {
    var m = String(s || "").match(/(?:(\d{4})\s*[.\-\/년]\s*)?(\d{1,2})\s*[.\-\/월]\s*(\d{1,2})/);
    if (!m) return null;
    return { m: +m[2], d: +m[3], t: new Date(+(m[1] || new Date().getFullYear()), m[2] - 1, +m[3]) };
  }
  function datebox(s) {
    var d = parseDate(s);
    return '<div class="datebox" aria-label="' + (d ? d.m + "월 " + d.d + "일" : "날짜 입력 필요") + '"><small>' + (d ? d.m : "○") + "월</small><strong>" + (d ? d.d : "○○") + "</strong></div>";
  }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  function isPast(e) { var d = parseDate(e["날짜"]); return d && d.t < today; }
  function byDate(a, b) { var x = parseDate(a["날짜"]), y = parseDate(b["날짜"]); return (x ? x.t : 0) - (y ? y.t : 0); }

  /* 다음 일정 막대 */
  var nextEl = $("#next-bar");
  if (nextEl) load("next").then(function (res) {
    var n = res.rows[0] || {};
    var text = res.failed ? "새 일정은 곧 안내합니다"
      : val(n["프로그램명"], "프로그램명 " + TODO) + " 모집 중 · 신청 마감 " + val(n["마감일"]);
    nextEl.innerHTML = datebox(n["날짜"]) + '<div class="next-body"><small>다음 일정</small><strong>' + text +
      '</strong></div><a class="btn btn-fill" href="apply.html#form">' + esc(n["버튼 문구"] || "신청하기") + "</a>";
  });

  /* 행사 */
  function eventHTML(e) {
    return '<li class="event">' + datebox(e["날짜"]) + "<div><h3>" + esc(e["행사명"]) + "</h3><p>" + esc(e["장소"]) + " &nbsp;|&nbsp; " + esc(e["시간"]) + "</p></div></li>";
  }
  var evHome = $("#events-home"), evAll = $("#events-all");
  if (evHome || evAll) load("events").then(function (res) {
    var up = res.rows.filter(function (e) { return !isPast(e); }).sort(byDate);
    var none = '<li class="event">새 일정은 곧 안내합니다.</li>';
    if (evHome) evHome.innerHTML = up.slice(0, 3).map(eventHTML).join("") || none;
    if (evAll) {
      var html = "", month = null;
      up.forEach(function (e) {
        var d = parseDate(e["날짜"]), label = d ? d.m + "월" : "날짜 미정";
        if (label !== month) { month = label; html += '<li><h3 style="margin-top:16px">' + label + "</h3></li>"; }
        html += eventHTML(e);
      });
      evAll.innerHTML = html || none;
      var past = res.rows.filter(isPast).sort(byDate).reverse();
      if (past.length) { $("#past-wrap").hidden = false; $("#past").innerHTML = past.map(eventHTML).join(""); }
    }
  });
  var classes = $("#class-cards");
  if (classes) classes.innerHTML = S.programs.map(function (p) {
    var closed = p.status === "마감";
    return '<li class="event"><div style="flex:1"><span class="status' + (closed ? " closed" : "") + '">' + esc(p.status) + "</span><h3>" + esc(p.name) +
      "</h3><p>일정 " + val(p.schedule) + '</p></div><a class="btn ' + (closed ? "btn-line" : "btn-fill") + '" href="' +
      (closed ? "program-" + p.key + ".html" : "apply.html?program=" + p.key + "#form") + '">' + (closed ? "보기" : "신청") + "</a></li>";
  }).join("");

  /* 공지 */
  var newsHome = $("#news-home"), newsAll = $("#news-all");
  if (newsHome || newsAll) load("news").then(function (res) {
    var rows = res.rows.slice().sort(function (a, b) { return byDate(b, a); });
    if (newsHome) newsHome.innerHTML = rows.slice(0, 5).map(function (n, i) {
      return '<li><a href="news.html#notice-' + i + '"><span class="tag">' + esc(n["분류"]) + '</span><span class="t">' + esc(n["제목"]) + "</span><time>" + esc(n["날짜"] || "날짜 ○○") + "</time></a></li>";
    }).join("");
    if (newsAll) {
      newsAll.innerHTML = rows.map(function (n, i) {
        return '<details id="notice-' + i + '"><summary><span class="tag">' + esc(n["분류"]) + "</span><span>" + esc(n["제목"]) + "</span><time>" + esc(n["날짜"] || "날짜 ○○") + '</time></summary><div class="answer">' + esc(n["내용"]) + "</div></details>";
      }).join("");
      var target = location.hash && document.getElementById(location.hash.slice(1));
      if (target) { target.open = true; target.scrollIntoView(); }
    }
  });

  /* ---------- 영상 ---------- */
  function ytId(u) {
    var m = String(u || "").match(/(?:youtu\.be\/|v=|shorts\/|embed\/|live\/)([\w-]{11})/);
    return m ? m[1] : "";
  }
  function thumb(v, i) {
    var id = ytId(v["유튜브 주소"]);
    return id ? "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg" : (v.thumb || "images/hero-" + (i % 3 + 1) + ".jpg");
  }
  function frame(id, title) {
    return '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0" title="' + esc(title) + '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
  }
  var NO_VIDEO = "아직 연결된 영상이 없습니다. 유튜브 주소를 등록하면 여기에서 재생됩니다.";

  var vMain = $("#video-main"), vList = $("#video-list");
  if (vMain) load("videos").then(function (res) {
    var rows = res.rows.slice(0, 4), current = 0;
    function show(i) {
      current = i;
      var v = rows[i];
      vMain.innerHTML = '<img src="' + thumb(v, i) + '" alt="" loading="lazy"><button type="button" aria-label="' + esc(v["제목"]) + ' 재생"><span class="play">' + icon("play") + '</span></button><div class="cap">' + esc(v["제목"]) + "</div>";
      $("button", vMain).addEventListener("click", function () {
        var id = ytId(rows[current]["유튜브 주소"]);
        if (id) vMain.innerHTML = frame(id, rows[current]["제목"]);
        else if (!$(".video-note", vMain)) vMain.insertAdjacentHTML("beforeend", '<p class="video-note" role="status">영상 준비 중입니다</p>');
      });
      $$(".video-item", vList).forEach(function (b) { b.setAttribute("aria-pressed", String(+b.dataset.i === i)); });
    }
    vList.innerHTML = rows.map(function (v, i) {
      return '<button type="button" class="video-item" data-i="' + i + '"><img src="' + thumb(v, i) + '" alt="" loading="lazy"><span>' + esc(v["제목"]) + "</span></button>";
    }).slice(1).join("");
    $$(".video-item", vList).forEach(function (b) { b.addEventListener("click", function () { show(+b.dataset.i); }); });
    show(0);
  });

  /* ---------- 큰 보기 창 ---------- */
  var modal, modalBody, photoIndex = 0;
  function openModal(isPhoto) {
    if (!modal) {
      modal = document.createElement("dialog");
      modal.className = "modal on-dark";
      modal.innerHTML = '<div class="modal-bar"><button type="button" class="arrow m-prev" aria-label="이전 사진">' + icon("left") + '</button><button type="button" class="arrow m-next" aria-label="다음 사진">' + icon("right") + '</button><button type="button" class="arrow m-close" aria-label="닫기">' + icon("close") + '</button></div><div class="modal-body"></div>';
      document.body.appendChild(modal);
      modalBody = $(".modal-body", modal);
      $(".m-close", modal).addEventListener("click", function () { modal.close(); });
      $(".m-prev", modal).addEventListener("click", function () { showPhoto(photoIndex - 1); });
      $(".m-next", modal).addEventListener("click", function () { showPhoto(photoIndex + 1); });
      modal.addEventListener("click", function (e) { if (e.target === modal) modal.close(); });
      modal.addEventListener("close", function () { modalBody.innerHTML = ""; document.body.classList.remove("locked"); });
      modal.addEventListener("keydown", function (e) {
        if (!modal.classList.contains("photo-modal")) return;
        if (e.key === "ArrowLeft") showPhoto(photoIndex - 1);
        if (e.key === "ArrowRight") showPhoto(photoIndex + 1);
      });
    }
    modal.classList.toggle("photo-modal", isPhoto);
    modal.setAttribute("aria-label", isPhoto ? "사진 크게 보기" : "영상 재생");
    $(".m-prev", modal).hidden = $(".m-next", modal).hidden = !isPhoto;
    modal.showModal();
    document.body.classList.add("locked");
  }
  function showPhoto(i) {
    var n = S.gallery.length;
    photoIndex = (i + n) % n;
    modalBody.innerHTML = '<img src="' + esc(S.gallery[photoIndex][0]) + '" alt="' + esc(S.gallery[photoIndex][1]) + '">';
  }
  $$("[data-gallery]").forEach(function (el) {
    el.innerHTML = S.gallery.map(function (g, i) {
      return '<button type="button" data-i="' + i + '"><img src="' + esc(g[0]) + '" alt="' + esc(g[1]) + '" loading="lazy"></button>';
    }).join("");
    $$("button", el).forEach(function (b) {
      b.addEventListener("click", function () { openModal(true); showPhoto(+b.dataset.i); });
    });
  });
  var strip = $(".strip");
  if (strip) $$("[data-strip]").forEach(function (b) {
    b.addEventListener("click", function () {
      strip.scrollBy({ left: +b.dataset.strip * strip.clientWidth * 0.75, behavior: reduced ? "auto" : "smooth" });
    });
  });
  var vGrid = $("#video-grid");
  if (vGrid) load("videos").then(function (res) {
    vGrid.innerHTML = res.rows.map(function (v, i) {
      return '<button type="button" class="media-card" data-i="' + i + '"><span class="thumb"><img src="' + thumb(v, i) + '" alt="" loading="lazy"><span class="play">' + icon("play") + "</span></span><strong>" + esc(v["제목"]) + '</strong><span class="date">' + esc(v["날짜"] || "날짜 ○○") + "</span></button>";
    }).join("");
    $$("button", vGrid).forEach(function (b) {
      b.addEventListener("click", function () {
        var v = res.rows[+b.dataset.i], id = ytId(v["유튜브 주소"]);
        openModal(false);
        modalBody.innerHTML = id ? frame(id, v["제목"]) : '<p style="padding:24px">' + NO_VIDEO + "</p>";
      });
    });
  });

  /* ---------- 첫 화면 슬라이드 ---------- */
  var hero = $(".hero");
  if (hero) {
    var slides = $$(".slide", hero), tabs = $$("[role=tab]", hero), pause = $("#hero-pause");
    var idx = 0, timer = null, playing = !reduced;
    function go(i) {
      idx = (i + slides.length) % slides.length;
      slides.forEach(function (s, n) { s.classList.toggle("on", n === idx); s.inert = n !== idx; });
      tabs.forEach(function (t, n) { t.setAttribute("aria-selected", String(n === idx)); });
    }
    function schedule() {
      clearInterval(timer);
      if (playing) timer = setInterval(function () { go(idx + 1); }, 6000);
      pause.innerHTML = icon(playing ? "pause" : "play");
      pause.setAttribute("aria-label", playing ? "자동 넘김 일시정지" : "자동 넘김 시작");
    }
    tabs.forEach(function (t, n) { t.addEventListener("click", function () { go(n); schedule(); }); });
    pause.addEventListener("click", function () { playing = !playing; schedule(); });
    if (reduced) pause.hidden = true;
    go(0); schedule();
  }

  /* ---------- 프로그램 상세 ---------- */
  var detail = $("#detail");
  if (detail) {
    var p = S.programs.filter(function (x) { return x.key === document.body.dataset.program; })[0];
    var rows = [["대상", p.target], ["일정", p.schedule], ["소요 시간", p.duration], ["인원", p.capacity], ["비용", p.price], ["준비물", p.supplies]];
    detail.innerHTML = '<div class="carousel"><div class="track" tabindex="0" aria-label="' + esc(p.name) + ' 사진">' +
      p.alts.map(function (a, i) { return '<img src="images/program-' + p.key + "-" + (i + 1) + '.jpg" alt="' + esc(a) + '"' + (i ? ' loading="lazy"' : "") + ">"; }).join("") +
      '</div><button type="button" class="arrow prev" aria-label="이전 사진">' + icon("left") + '</button><button type="button" class="arrow next-btn" aria-label="다음 사진">' + icon("right") + '</button><div class="dots">' +
      p.alts.map(function (a, i) { return '<button type="button" aria-label="' + (i + 1) + '번째 사진"></button>'; }).join("") +
      '</div></div><div><span class="pill">' + esc(p.tag) + "</span> <span class=\"status" + (p.status === "마감" ? " closed" : "") + '">' + esc(p.status) + "</span><h2>" + esc(p.name) + "</h2><p>" + esc(p.summary) + '</p><dl class="info">' +
      rows.map(function (r) { return "<div><dt>" + r[0] + "</dt><dd>" + val(r[1]) + "</dd></div>"; }).join("") +
      '</dl><a class="btn btn-fill" href="apply.html?program=' + p.key + '#form">이 프로그램 신청하기</a></div>';
    var track = $(".track", detail), dots = $$(".dots button", detail), n = p.alts.length;
    function at() { return Math.round(track.scrollLeft / track.clientWidth); }
    function to(i) { track.scrollTo({ left: ((i + n) % n) * track.clientWidth, behavior: reduced ? "auto" : "smooth" }); }
    function mark() { dots.forEach(function (d, i) { d.setAttribute("aria-current", String(i === at())); }); }
    $(".prev", detail).addEventListener("click", function () { to(at() - 1); });
    $(".next-btn", detail).addEventListener("click", function () { to(at() + 1); });
    dots.forEach(function (d, i) { d.addEventListener("click", function () { to(i); }); });
    track.addEventListener("scroll", mark, { passive: true });
    mark();
    $("#flow").innerHTML = p.steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("");
  }
  $$("[data-safety]").forEach(function (el) {
    el.innerHTML = S.apply.safety.map(function (s) { return "<li>" + icon("shield") + "<span>" + esc(s) + "</span></li>"; }).join("");
  });

  /* ---------- 클럽소개 ---------- */
  var hist = $("#history");
  if (hist) hist.innerHTML = S.about.history.map(function (h) { return "<li><strong>" + val(h[0], "○○○○년") + "</strong><span>" + val(h[1]) + "</span></li>"; }).join("");
  var map = $("#map");
  if (map) map.innerHTML = C.mapEmbed ? '<iframe class="map" src="' + esc(C.mapEmbed) + '" title="코리아 챌린지 요트 클럽 위치 지도" loading="lazy"></iframe>'
    : '<div class="map ph">지도 21:9 · 클럽 위치 (네이버 지도·카카오맵 퍼가기 주소를 config.js에 입력)</div>';

  /* ---------- 신청 페이지 ---------- */
  var fees = $("#fees");
  if (fees) fees.innerHTML = S.apply.fees.map(function (f) { return '<tr><th scope="row">' + esc(f[0]) + "</th><td>" + val(f[1]) + "</td></tr>"; }).join("");
  var faq = $("#faq-list");
  if (faq) faq.innerHTML = S.apply.faq.map(function (f) { return "<details><summary>" + esc(f[0]) + '</summary><div class="answer">' + val(f[1]) + "</div></details>"; }).join("");
  function formBox(el, url, title, empty) {
    el.innerHTML = url ? '<iframe class="form-frame" src="' + esc(url) + '" title="' + title + '"></iframe>'
      : '<div class="form-empty"><p>' + empty + '</p><a class="btn btn-line" href="' + esc(tel) + '">전화 문의</a></div>';
  }
  var applyBox = $("#apply-form");
  if (applyBox) {
    var key = new URLSearchParams(location.search).get("program");
    var chosen = S.programs.filter(function (x) { return x.key === key; })[0];
    var url = S.forms.apply;
    if (url && chosen && S.forms.programEntry) {
      url += (url.indexOf("?") > -1 ? "&" : "?") + "usp=pp_url&" + encodeURIComponent(S.forms.programEntry) + "=" + encodeURIComponent(chosen.name);
    }
    if (chosen) $("#chosen").innerHTML = "선택한 프로그램: <strong>" + esc(chosen.name) + "</strong>";
    formBox(applyBox, url, "신청서", "신청서 준비 중입니다. 전화로 문의해 주세요.");
    formBox($("#contact-form"), S.forms.contact, "문의서", "문의서 준비 중입니다. 전화로 문의해 주세요.");
  }

  /* ---------- 구역 이동 탭 ---------- */
  var sub = $$(".subtabs a");
  if (sub.length) {
    var spy = function () {
      var cur = sub[0];
      sub.forEach(function (a) {
        var t = $(a.getAttribute("href"));
        if (t && t.getBoundingClientRect().top < 220) cur = a;
      });
      sub.forEach(function (a) { a.classList.toggle("on", a === cur); });
    };
    window.addEventListener("scroll", spy, { passive: true });
    spy();
  }

  /* ---------- 등장 효과 (한 번만) ---------- */
  if ("IntersectionObserver" in window && !reduced) {
    document.documentElement.classList.add("js");
    var io = new IntersectionObserver(function (entries) {
      var n = 0;
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        el.style.transitionDelay = (n++ * 0.08) + "s";
        el.classList.add("in");
        io.unobserve(el);
        /* 등장이 끝나면 카드의 마우스 효과가 정상 속도로 돌아오게 합니다. */
        setTimeout(function () { el.classList.remove("reveal", "in"); el.style.transitionDelay = ""; }, 1200);
      });
    }, { rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  }

  /* 내용이 채워진 뒤 주소의 #위치로 다시 이동 */
  if (location.hash && page !== "news") {
    window.addEventListener("load", function () {
      var t = document.getElementById(location.hash.slice(1));
      if (t) t.scrollIntoView({ behavior: "instant" });
    });
  }
})();
