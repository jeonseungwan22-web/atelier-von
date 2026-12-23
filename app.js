/* =========================================================================
   THINK ART LAB (구 ATELIER VON) — interactions (v12 · 2026-12-22 리포트·3D 전시장 v12 반영 · 공통 로직 변경 없음 · v11 2026-12-21 · v10 2026-12-21)
   - header state, mobile CTA, back-to-top
   - hero film with poster-first fallback, mobile drawer (scroll lock / Esc / scrim / focus trap)
   - scroll reveal, FAQ, curriculum stage jump
   - gallery filter + lightbox (keyboard · swipe · focus trap)
   - inquiry form: real-time validation + Google Forms submission (logic unchanged)
   ========================================================================= */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------ UTM attribution · visit log · intake mirror (v18 · 2026-12-23) */
  var AV_API_URL = 'https://script.google.com/macros/s/AKfycbw4RDxx7OUwGYTomN2v_kGvlGWkw39mtYEF2c1urXx2KvUQGUaO2ZmPnpqTNnLp8C-Idw/exec';
  var AV_UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'];
  var AV_ATTR_KEY = 'av_utm_attr_v1';
  var AV_SID_KEY = 'av_visit_sid_v1';
  var AV_LOGGED_KEY = 'av_visit_logged_v1';
  function avUuid() {
    try {
      var a = new Uint8Array(8); (window.crypto || window.msCrypto).getRandomValues(a);
      var s = ''; for (var i = 0; i < a.length; i++) s += ('0' + a[i].toString(16)).slice(-2);
      return s;
    } catch (e) { return Math.random().toString(36).slice(2) + Date.now().toString(36); }
  }
  function avUrlUtm() {
    var p = new URLSearchParams(location.search || ''); var o = {};
    AV_UTM_KEYS.forEach(function (k) { if (p.get(k)) o[k] = String(p.get(k)).slice(0, 80); });
    return o;
  }
  var AV_ATTR = (function () {
    var cur = avUrlUtm(); var stored = null;
    try { stored = JSON.parse(localStorage.getItem(AV_ATTR_KEY) || 'null'); } catch (e) {}
    if (cur.utm_source || cur.utm_content) {
      var a = {
        source: String(cur.utm_source || '').toLowerCase(), medium: String(cur.utm_medium || '').toLowerCase(),
        campaign: cur.utm_campaign || '', content: String(cur.utm_content || '').toUpperCase(),
        landing: location.pathname, raw: String(location.search || '').replace(/^\?/, '').slice(0, 300), ts: Date.now()
      };
      try { localStorage.setItem(AV_ATTR_KEY, JSON.stringify(a)); } catch (e) {}
      return a;
    }
    if (stored && stored.ts && (Date.now() - stored.ts) < 30 * 24 * 3600 * 1000) return stored;
    return { source: 'direct', medium: '', campaign: '', content: '', landing: '', raw: '', ts: 0 };
  })();
  function avUtmQuery() {
    var parts = ['utm_source=' + encodeURIComponent(AV_ATTR.source || 'direct')];
    if (AV_ATTR.medium) parts.push('utm_medium=' + encodeURIComponent(AV_ATTR.medium));
    if (AV_ATTR.campaign) parts.push('utm_campaign=' + encodeURIComponent(AV_ATTR.campaign));
    if (AV_ATTR.content) parts.push('utm_content=' + encodeURIComponent(AV_ATTR.content));
    return parts.join('&');
  }
  function avPost(payload) {
    try {
      fetch(AV_API_URL, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) }).catch(function () {});
    } catch (e) {}
  }
  function avSid() {
    var sid = '';
    try { sid = sessionStorage.getItem(AV_SID_KEY) || ''; } catch (e) {}
    if (!sid) { sid = 'V' + Date.now().toString(36) + avUuid(); try { sessionStorage.setItem(AV_SID_KEY, sid); } catch (e) {} }
    return sid;
  }
  function avLogVisit() {
    try {
      var path = location.pathname.replace(/^.*\//, '/');
      if (path === '/' || path === '') path = '/index.html';
      if (path !== '/index.html' && path !== '/contact.html') return;
      if (!AV_ATTR || AV_ATTR.source === 'direct') return;
      var sid = avSid();
      var logged = [];
      try { logged = JSON.parse(sessionStorage.getItem(AV_LOGGED_KEY) || '[]'); } catch (e) {}
      if (logged.indexOf(path) >= 0) return;
      logged.push(path); try { sessionStorage.setItem(AV_LOGGED_KEY, JSON.stringify(logged)); } catch (e) {}
      var isNew = sessionStorage.getItem('av_visit_started') !== '1';
      try { sessionStorage.setItem('av_visit_started', '1'); } catch (e) {}
      var e2e = /[?&]e2e=1/.test(location.search || '');
      avPost({ action: 'logVisit', payload: {
        eventId: sid.slice(0, 24) + '-' + (path === '/index.html' ? 'IDX' : 'CNT'),
        sessionId: sid.slice(0, 40), page: path,
        utm_source: AV_ATTR.source, utm_medium: AV_ATTR.medium, utm_campaign: AV_ATTR.campaign, utm_content: AV_ATTR.content,
        referrer: document.referrer || 'direct', newSession: isNew, note: e2e ? 'E2E검증' : ''
      }});
    } catch (e) {}
  }
  function avSendInquiry(payload, ref) {
    var d = new Date(); function p2(n) { return n < 10 ? '0' + n : '' + n; }
    var ts = d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()) + ':' + p2(d.getSeconds());
    avPost({ action: 'ingestInquiry', payload: {
      ref: ref, ts: ts, name: payload.guardian_name, phone: payload.phone, age: payload.child_age, region: payload.region,
      program: payload.program, message: payload.message,
      utm_source: AV_ATTR.source, utm_medium: AV_ATTR.medium, utm_campaign: AV_ATTR.campaign, utm_content: AV_ATTR.content,
      utmRaw: AV_ATTR.raw, page: location.pathname
    }});
  }
  avLogVisit();

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  /* ------------------------------------------------------------ scroll lock */
  var lockCount = 0;
  function lockScroll() {
    lockCount++;
    document.body.style.overflow = 'hidden';
  }
  function unlockScroll() {
    lockCount = Math.max(0, lockCount - 1);
    if (!lockCount) document.body.style.overflow = '';
  }

  function trapTab(e, container) {
    if (e.key !== 'Tab') return;
    var f = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', container)
      .filter(function (el) { return el.offsetParent !== null || el === document.activeElement; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  /* ------------------------------------------------------------ header / scroll UI */
  var head = $('#siteHead');
  var hero = $('#hero');
  var heroBg = $('#heroBg');
  var mobileCta = $('#mobileCta');
  var toTop = $('#toTop');

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (head) head.classList.toggle('is-scrolled', y > 24);

    if (mobileCta) {
      var start = hero ? hero.offsetHeight - 140 : 520;
      var show = y > start;
      mobileCta.classList.toggle('is-on', show);
      mobileCta.classList.toggle('is-off', !show);
      mobileCta.setAttribute('aria-hidden', show ? 'false' : 'true');
    }
    if (toTop) toTop.classList.toggle('is-on', y > 640);

    parallax(y);
    toggleHeroPlayback(y);
  }

  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      onScroll();
      ticking = false;
    });
  }, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });

  /* ------------------------------------------------------------ hero film */
  var heroVideo = $('#heroVideo');
  var heroSource = heroVideo ? heroVideo.querySelector('source') : null;
  var heroWide = window.matchMedia('(min-width: 900px)');
  var HERO_MEDIA = {
    wide: { src: 'assets/hero-wide-loop.mp4', poster: 'assets/hero-wide-poster.jpg' },
    tall: { src: 'assets/hero-mobile-loop.mp4', poster: 'assets/hero-studio.jpg' }
  };
  var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  var saveData = !!(conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || '')));

  function heroPlay() {
    if (!heroVideo || reduceMotion) return;
    var p = heroVideo.play();
    if (p && typeof p.catch === 'function') p.catch(function () {});
  }
  function heroSetSource() {
    if (!heroVideo || !heroSource) return;
    var pick = heroWide.matches ? HERO_MEDIA.wide : HERO_MEDIA.tall;
    if (heroSource.getAttribute('src') !== pick.src) {
      heroSource.setAttribute('src', pick.src);
      heroVideo.setAttribute('poster', pick.poster);
      heroVideo.load();
    }
    heroPlay();
  }
  function toggleHeroPlayback(y) {
    if (!heroVideo || reduceMotion) return;
    var away = y > window.innerHeight * 1.2;
    if (away && !heroVideo.paused) heroVideo.pause();
    else if (!away && heroVideo.paused) heroPlay();
  }
  if (heroVideo) {
    if (reduceMotion || saveData) {
      /* 정적 대표 이미지(hero-still)만 남기고 영상은 재생하지 않습니다. */
      heroVideo.parentNode.removeChild(heroVideo);
      heroVideo = null;
    } else {
      heroVideo.addEventListener('playing', function () {
        if (heroBg) heroBg.classList.add('is-live');
      });
      heroVideo.addEventListener('stalled', function () { setTimeout(heroPlay, 700); });
      heroSetSource();
      var onBreak = function () { heroSetSource(); };
      if (heroWide.addEventListener) heroWide.addEventListener('change', onBreak);
      else if (heroWide.addListener) heroWide.addListener(onBreak);
    }
  }
  var pxTicking = false;
  function parallax(y) {
    if (!heroBg || reduceMotion) return;
    if (pxTicking) return;
    pxTicking = true;
    window.requestAnimationFrame(function () {
      heroBg.style.setProperty('--hero-shift', (Math.min(y, window.innerHeight) * 0.06).toFixed(1) + 'px');
      pxTicking = false;
    });
  }

  /* ------------------------------------------------------------ drawer */
  var drawer = $('#drawer'), scrim = $('#drawerScrim'), menuBtn = $('#menuBtn'), drawerClose = $('#drawerClose');
  var drawerLastFocus = null;

  function openDrawer() {
    if (!drawer || !scrim || !menuBtn) return;
    drawerLastFocus = document.activeElement;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    drawer.removeAttribute('inert');
    scrim.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', '메뉴 닫기');
    lockScroll();
    if (drawerClose) drawerClose.focus();
  }
  function closeDrawer() {
    if (!drawer || !drawer.classList.contains('open')) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('inert', '');
    if (scrim) scrim.hidden = true;
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', '메뉴 열기');
    }
    unlockScroll();
    if (drawerLastFocus && typeof drawerLastFocus.focus === 'function') {
      try { drawerLastFocus.focus(); } catch (e) {}
    }
  }
  if (menuBtn) menuBtn.addEventListener('click', function () {
    if (drawer && drawer.classList.contains('open')) closeDrawer(); else openDrawer();
  });
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (scrim) scrim.addEventListener('click', closeDrawer);
  $$('.drawer-nav a, .drawer-foot a').forEach(function (a) {
    a.addEventListener('click', closeDrawer);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) closeDrawer();
    if (drawer && drawer.classList.contains('open')) trapTab(e, drawer);
  });

  /* ------------------------------------------------------------ reveal */
  var reveals = $$('.reveal, .art');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('in');
          revObs.unobserve(en.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -6% 0px' });
    reveals.forEach(function (el) { revObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ------------------------------------------------------------ FAQ */
  var faqItems = $$('.faq-item');
  faqItems.forEach(function (item) {
    var btn = $('.faq-q', item);
    var panel = $('.faq-a', item);
    if (!btn || !panel) return;
    panel.setAttribute('aria-hidden', 'true');
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      faqItems.forEach(function (other) {
        if (other === item) return;
        var ob = $('.faq-q', other), op = $('.faq-a', other);
        other.classList.remove('is-open');
        if (ob) ob.setAttribute('aria-expanded', 'false');
        if (op) op.setAttribute('aria-hidden', 'true');
      });
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      panel.setAttribute('aria-hidden', open ? 'true' : 'false');
      item.classList.toggle('is-open', !open);
    });
  });

  /* ------------------------------------------------------------ curriculum stage jump */
  var stageRows = $$('.stage-row');
  var sjChips = $$('.sj-chip');
  if (stageRows.length && sjChips.length) {
    var sjBox = $('.stage-jump-in');
    var setChip = function (id) {
      sjChips.forEach(function (c) {
        var on = c.getAttribute('data-stage') === id;
        c.classList.toggle('is-on', on);
        if (on && sjBox) {
          var left = c.offsetLeft - (sjBox.clientWidth - c.offsetWidth) / 2;
          if (left > 0 && sjBox.scrollWidth > sjBox.clientWidth) {
            sjBox.scrollTo({ left: left, behavior: reduceMotion ? 'auto' : 'smooth' });
          }
        }
      });
    };
    if ('IntersectionObserver' in window) {
      var stageObs = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) setChip(en.target.getAttribute('data-stage-id'));
        });
      }, { rootMargin: '-42% 0px -50% 0px', threshold: 0 });
      stageRows.forEach(function (r) { stageObs.observe(r); });
    }
  }

  /* ------------------------------------------------------------ gallery */
  var galleryWrap = $('#galleryGrid');
  var chips = $$('.fchip');
  var lightbox = $('#lightbox');
  var lbImg = $('#lbImg'), lbTitle = $('#lbTitle'), lbMeta = $('#lbMeta'),
      lbIntent = $('#lbIntent'), lbCount = $('#lbCount');
  var currentList = [];
  var currentIndex = 0;
  var lbLastFocus = null;

  function allArt() { return $$('.art', galleryWrap); }
  function visibleArt() { return allArt().filter(function (a) { return !a.classList.contains('is-hidden'); }); }

  function applyFilter(cat) {
    allArt().forEach(function (art) {
      var match = cat === 'all' || art.getAttribute('data-cat') === cat;
      art.classList.toggle('is-hidden', !match);
      if (match) art.classList.add('in');
    });
    chips.forEach(function (c) {
      var on = c.getAttribute('data-cat') === cat;
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  chips.forEach(function (c) {
    c.addEventListener('click', function () { applyFilter(c.getAttribute('data-cat')); });
  });

  function renderLightbox(i) {
    var list = currentList;
    if (!list.length) return;
    currentIndex = (i + list.length) % list.length;
    var art = list[currentIndex];
    var img = $('img', art);
    var meta = $('.art-meta', art);
    if (!img) return;
    lbImg.src = img.getAttribute('src');
    lbImg.alt = img.getAttribute('alt') || '';
    lbTitle.textContent = art.getAttribute('data-title') || '';
    lbMeta.textContent = meta ? meta.textContent.trim().replace(/\s+/g, ' ') : '';
    lbIntent.textContent = art.getAttribute('data-intent') || '';
    lbCount.textContent = ('0' + (currentIndex + 1)).slice(-2) + ' / ' + ('0' + list.length).slice(-2);
  }
  function openLightbox(art) {
    if (!lightbox) return;
    currentList = visibleArt();
    var i = currentList.indexOf(art);
    renderLightbox(i < 0 ? 0 : i);
    lbLastFocus = document.activeElement;
    lightbox.hidden = false;
    lockScroll();
    var x = $('.lb-x', lightbox);
    if (x) x.focus();
  }
  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    unlockScroll();
    if (lbLastFocus && typeof lbLastFocus.focus === 'function') {
      try { lbLastFocus.focus(); } catch (e) {}
    }
  }
  if (galleryWrap) {
    galleryWrap.addEventListener('click', function (e) {
      var btn = e.target.closest('.art-btn');
      if (!btn) return;
      var art = btn.closest('.art');
      if (art) openLightbox(art);
    });
  }
  if (lightbox) {
    $$('[data-lb-close]', lightbox).forEach(function (el) {
      el.addEventListener('click', closeLightbox);
    });
    var lbPrev = $('.lb-prev', lightbox), lbNext = $('.lb-next', lightbox);
    if (lbPrev) lbPrev.addEventListener('click', function () { renderLightbox(currentIndex - 1); });
    if (lbNext) lbNext.addEventListener('click', function () { renderLightbox(currentIndex + 1); });

    document.addEventListener('keydown', function (e) {
      if (lightbox.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); renderLightbox(currentIndex - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); renderLightbox(currentIndex + 1); }
      else trapTab(e, lightbox);
    });

    var touchX = null, touchY = null;
    lightbox.addEventListener('touchstart', function (e) {
      touchX = e.changedTouches[0].clientX;
      touchY = e.changedTouches[0].clientY;
    }, { passive: true });
    lightbox.addEventListener('touchend', function (e) {
      if (touchX === null) return;
      var dx = e.changedTouches[0].clientX - touchX;
      var dy = e.changedTouches[0].clientY - touchY;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        renderLightbox(currentIndex + (dx < 0 ? 1 : -1));
      }
      touchX = touchY = null;
    }, { passive: true });
  }

  /* ------------------------------------------------------------ policy modal */
  var modal = $('#modal'), modalBody = $('#modalBody');
  var modalFocus = null;

  function openPolicy(kind) {
    if (kind !== 'privacy' || !modal || !modalBody) return;
    modalBody.innerHTML =
      '<h2 id="modalHeading">개인정보 처리방침</h2>' +
      '<span class="p-updated">초안 · 2026.12.22 기준 · 정식 오픈 전 법률 검토 및 확정본 게시 예정</span>' +
      '<p>생각미술연구소(THINK ART LAB)는 아동을 대상으로 하는 교육 서비스입니다. 상담 신청을 통해 남겨 주신 정보와, 앞으로 수업 과정에서 다루게 될 아이의 기록을 소중하게 생각하며 다음과 같이 안내드립니다.</p>' +
      '<h3>1. 상담 신청 시 수집하는 항목</h3>' +
      '<p>보호자 성함, 연락처, 자녀 연령, 거주 지역, 문의 내용(선택 입력), 그리고 문의가 들어온 페이지와 경로입니다. 관심 교육과정 구분은 입력하신 자녀 연령에 따라 자동으로 분류되어 함께 기록됩니다. 이 홈페이지는 별도의 광고·방문자 분석 도구와 추적 목적의 쿠키를 사용하지 않습니다. 다만 상담 신청에는 Google Forms를 이용하며, Google 서비스 운영 과정에서 처리되는 정보와 방식은 Google의 개인정보 처리 정책과 실제 서비스 설정에 따릅니다.</p>' +
      '<h3>2. 수집·이용 목적</h3>' +
      '<p>상담 응대, 상세 수강료 및 방문 가능 일정 안내, 체험수업 일정 조율, 방문 가능 지역 확인을 위해서만 사용합니다. 그 밖의 목적으로는 사용하지 않습니다.</p>' +
      '<h3>3. 보유 및 이용 기간</h3>' +
      '<p>상담 목적이 끝난 뒤 6개월 이내에 파기합니다. 관계 법령에 따라 일정 기간 보존해야 하는 정보는 해당 정보와 법적 근거, 보존 기간을 구분해 분리 보관하고, 법적 보존 의무가 없는 정보는 보호자님이 요청하시면 지체 없이 파기합니다.</p>' +
      '<h3>4. 처리 위탁</h3>' +
      '<ul>' +
      '<li>상담 신청 접수에는 Google Forms(Google LLC)를 이용하며, 입력하신 상담 내용은 운영자의 Google 계정에 보관됩니다. 상담 신청 정보를 제3자에게 판매하거나 제공하지 않습니다.</li>' +
      '<li>정규 수업 단계에서는 관찰 성장 기록의 문장 초안을 만드는 데 생성형 AI 서비스를 활용할 수 있습니다. 이때 아이 실명, 보호자 연락처, 학교·유치원 이름, 주소, 얼굴이 담긴 사진은 보내지 않습니다.</li>' +
      '<li>AI 활용과 국외 이전은 보호자님의 <b>별도 선택 동의</b>를 받은 경우에만 이루어지며, 동의하지 않으셔도 수업과 기록은 담당 선생님이 직접 작성해 같은 내용으로 제공합니다. 수탁자, 국가, 보관 기간 등 자세한 내용은 입회 때 드리는 동의서에 적습니다.</li>' +
      '</ul>' +
      '<h3>5. 아동의 작품·사진과 초상권 보호</h3>' +
      '<ul>' +
      '<li><b>저희는 소중한 아이들의 얼굴을 광고로 사용하지 않습니다.</b> 아이의 얼굴은 광고·갤러리·온라인 전시 어디에도 사용하지 않으며, 작품과 손, 뒷모습만 촬영합니다.</li>' +
      '<li>아이의 작품 사진과 관찰 성장 기록은 <b>정식 등록 후 보호자님의 별도 서면 동의를 받은 경우에만</b> 제공·활용합니다.</li>' +
      '<li><b>얼굴이 담긴 사진은 동의 여부와 관계없이 모두 모자이크 처리합니다.</b> 리포트와 전시에 쓰는 것은 작품 사진과 글로 한정하며, 얼굴이 담긴 사진은 어떤 경우에도 외부 AI에 보내지 않습니다.</li>' +
      '<li>작품·뒷모습 사진도 <b>별도의 동의</b>를 받은 경우에만 홈페이지·전시에 게시하며, 동의를 거부하셔도 수업에는 아무런 불이익이 없습니다.</li>' +
      '<li>6개월 성장 리포트와 연말 온라인 전시에는 작품 사진과 글로 된 기록만 담으며, 점수·등급·순위·또래 비교는 넣지 않습니다.</li>' +
      '<li>체험수업 단계에서는 그날의 활동 내용과 다음 수업 제안만 간단히 전달합니다.</li>' +
      '</ul>' +
      '<h3>6. 수업 기록 자료의 보관·파기 기준 (초안)</h3>' +
      '<p>수업 기록 자료는 아래 기간을 두고 관리합니다. 기간은 퇴회일(수업을 그만둔 날) 또는 작성일을 기준으로 셉니다. 기간이 지난 자료는 매년 1월과 7월에 모아 확인한 뒤 파일을 삭제하거나 종이를 분쇄하고, 보관·파기 대장에 기록합니다.</p>' +
      '<ul>' +
      '<li><b>관찰 성장 기록 원문</b>(매 수업·월간) — 퇴회 후 1년</li>' +
      '<li><b>6개월 성장 리포트 원문</b> — 퇴회 후 3년</li>' +
      '<li><b>그림·사진 원본</b> — 퇴회 후 6개월</li>' +
      '<li><b>AI 보정물</b> — 퇴회 후 1년</li>' +
      '<li><b>교사 음성 메모</b> — 텍스트로 옮긴 뒤 7일 이내</li>' +
      '<li><b>AI 전송 로그</b>(보낸 날짜·항목만) — 6개월</li>' +
      '<li><b>동의서 원본</b> — 작성일 기준 1년 뒤 재확인, 마지막 동의 후 3년</li>' +
      '<li><b>홈페이지·전시 게시물</b> — 동의 철회 또는 게시 목적이 끝날 때까지</li>' +
      '</ul>' +
      '<p>실제 성장 리포트는 보호자님께 개별적으로 제공하며, 정해진 열람 기간과 접근 권한에 따라 관리하고 기간이 끝나면 접근을 차단합니다. 이 기준은 운영하면서 조정될 수 있으며, 변경 시 이 문서에 반영합니다.</p>' +
      '<h3>7. 보호자님의 권리와 행사 방법</h3>' +
      '<p>보호자님은 언제든지 개인정보의 열람, 정정, 삭제, 처리 정지, 동의 철회를 요청하실 수 있습니다. 상담 과정에서 안내받은 대표 연락처 또는 홈페이지 문의 페이지로 요청하시면 확인 후 지체 없이 처리하고 결과를 안내드립니다. 아이가 직접 요청하는 경우에도 같은 창구로 받습니다.</p>' +
      '<h3>8. 개인정보 보호책임자와 안전조치</h3>' +
      '<p>개인정보 보호책임자: 대표 정화영 (연락처는 정식 오픈 시 게시). 기록 열람 권한은 대표와 담당 선생님으로 한정하고, 기록은 비밀번호가 걸린 저장소에 보관하며, 개인정보가 담긴 공유 링크는 만들지 않습니다.</p>' +
      '<h3>9. 안내 문구</h3>' +
      '<p>이 문서는 정식 오픈 전 운영을 위한 초안이며, 정식 운영 형태가 확정되면 관련 법령을 검토한 정식 처리방침으로 교체합니다.</p>' +
      '<div class="p-box">개인정보 관련 요청 · 문의: 상담 과정에서 안내받은 대표 연락처로 접수해 주세요. (정식 오픈 시 게시)</div>' +
      '<button type="button" class="btn btn-line" data-close-modal>닫기</button>';
    modalFocus = document.activeElement;
    modal.hidden = false;
    lockScroll();
    var x = $('.modal-x', modal);
    if (x) x.focus();
  }
  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modalBody.innerHTML = '';
    unlockScroll();
    if (modalFocus && typeof modalFocus.focus === 'function') {
      try { modalFocus.focus(); } catch (e) {}
    }
  }
  document.addEventListener('click', function (e) {
    var closeEl = e.target.closest('[data-close-modal]');
    if (closeEl) { closeModal(); return; }
    var policyEl = e.target.closest('[data-policy]');
    if (policyEl) { e.preventDefault(); openPolicy(policyEl.getAttribute('data-policy')); }
  });
  document.addEventListener('keydown', function (e) {
    if (!modal || modal.hidden) return;
    if (e.key === 'Escape') closeModal();
    else trapTab(e, modal);
  });

  /* ------------------------------------------------------------ toast */
  var toastEl = $('#toast');
  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 3200);
  }

  /* ------------------------------------------------------------ back to top */
  if (toTop) toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  /* ------------------------------------------------------------ FORM (Google Forms) */
  var GF_FORM_ACTION = 'https://docs.google.com/forms/d/e/1FAIpQLSfjPV3b0ZUkRvvbjwA1HMftuoecEobtOAwZZwhPlWG8Qt9ciA/formResponse';
  var GF_ENTRY = {
    ref: 'entry.553393059',
    guardian_name: 'entry.1368489509',
    phone: 'entry.750659979',
    child_age: 'entry.1695285523',
    region: 'entry.1289969284',
    program: 'entry.505380198',
    message: 'entry.1379420699',
    privacy_consent: 'entry.1686994707',
    marketing_consent: 'entry.1122296457',
    source: 'entry.233832781'
  };
  var GF_CONSENT_VALUE = '동의합니다';

  /* 관심 교육과정 자동 분류 — 오른쪽 값은 Google Forms '관심 교육과정' 선택지 문자열과 일치해야 합니다(화면 비노출). */
  var AGE_TO_PROGRAM = {
    '4세': '4세 (체험 후 입회 검토)',
    '5세': '5~7세 (40분)', '6세': '5~7세 (40분)', '7세': '5~7세 (40분)',
    '초1': '초1~2 (50분)', '초2': '초1~2 (50분)',
    '초3': '초3~4 (50분)', '초4': '초3~4 (50분)',
    '초5': '초5~6 (60분)', '초6': '초5~6 (60분)'
  };
  var PROGRAM_TO_AGE = { 'age4': '4세', '4세 (체험 후 입회 검토)': '4세' };
  function programForAge(age) { return AGE_TO_PROGRAM[age] || ''; }

  var form = $('#inquiryForm'), receipt = $('#receipt'), formAlert = $('#formAlert');
  var btnSubmit = $('#btnSubmit'), btnNew = $('#btnNewInquiry');
  var fName = $('#f-name'), fPhone = $('#f-phone'), fAge = $('#f-age'),
      fRegion = $('#f-region'), fMessage = $('#f-message'), fPrivacy = $('#f-privacy');
  var submitting = false;
  var formSource = 'CONTACT · 상담 신청 폼';
  var touched = {};

  function phoneDigits(v) { return String(v || '').replace(/\D/g, ''); }
  if (fPhone) fPhone.addEventListener('input', function () {
    var d = phoneDigits(fPhone.value);
    if (d.length > 11) d = d.slice(0, 11);
    var out = d;
    if (d.length > 7) {
      out = d.length === 10
        ? d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6)
        : d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
    } else if (d.length > 3) {
      out = d.slice(0, 3) + '-' + d.slice(3);
    }
    if (fPhone.value !== out) fPhone.value = out;
  });

  var validators = {
    guardian_name: function () {
      var v = fName.value.trim();
      if (!v) return '보호자 성함을 입력해 주세요.';
      if (v.length < 2) return '보호자 성함을 두 글자 이상 입력해 주세요.';
      if (v.length > 30) return '보호자 성함은 30자 이내로 입력해 주세요.';
      return '';
    },
    phone: function () {
      var d = phoneDigits(fPhone.value);
      if (!d) return '연락처를 입력해 주세요.';
      if (!/^01[016789]\d{7,8}$/.test(d)) return '휴대폰 번호 형식을 확인해 주세요. 예: 010-1234-5678';
      return '';
    },
    child_age: function () {
      return fAge.value ? '' : '아이 나이를 선택해 주세요.';
    },
    region: function () {
      var v = fRegion.value.trim();
      if (!v) return '거주 지역을 입력해 주세요. 예: 천안 불당동, 아산 탕정';
      if (v.length < 2) return '거주 지역을 두 글자 이상 입력해 주세요.';
      if (v.length > 60) return '거주 지역은 60자 이내로 입력해 주세요.';
      return '';
    },
    privacy_consent: function () {
      return fPrivacy.checked ? '' : '개인정보 수집·이용 동의는 필수입니다.';
    }
  };

  function fieldWrap(key) {
    return key === 'privacy_consent'
      ? $('.check[data-field="privacy_consent"]', form)
      : $('.field[data-field="' + key + '"]', form);
  }
  function inputFor(key) {
    return key === 'privacy_consent' ? fPrivacy : $('.field[data-field="' + key + '"] :is(input,select,textarea)', form);
  }
  function setFieldState(key) {
    var msg = validators[key] ? validators[key]() : '';
    var wrap = fieldWrap(key);
    var errEl = $('[data-err="' + key + '"]', form);
    var input = inputFor(key);
    if (wrap) wrap.classList.toggle('invalid', !!msg);
    if (errEl) errEl.textContent = msg;
    if (input) {
      if (msg) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
    return msg;
  }
  function clearErrors() {
    if (!form) return;
    $$('.field, .check', form).forEach(function (el) { el.classList.remove('invalid'); });
    $$('.field-err', form).forEach(function (el) { el.textContent = ''; });
    $$('[aria-invalid]', form).forEach(function (el) { el.removeAttribute('aria-invalid'); });
    if (formAlert) {
      formAlert.hidden = true;
      formAlert.className = 'form-alert';
      formAlert.innerHTML = '';
    }
    touched = {};
  }
  function showAlert(html, isErr) {
    if (!formAlert) return;
    formAlert.innerHTML = html;
    formAlert.className = 'form-alert' + (isErr ? '' : ' ok');
    formAlert.hidden = false;
  }
  /* 입력이 고쳐질 때마다 남은 오류 개수를 다시 세고, 다 고쳐지면 안내를 닫습니다. */
  function refreshAlert() {
    if (!formAlert || formAlert.hidden) return;
    var left = $$('.field.invalid, .check.invalid', form).length;
    if (!left) {
      formAlert.hidden = true;
      formAlert.innerHTML = '';
      return;
    }
    formAlert.innerHTML = '입력하지 않았거나 형식이 맞지 않는 항목이 ' + left + '개 있습니다. 표시된 부분을 확인해 주세요.';
  }

  var fieldKeys = ['guardian_name', 'phone', 'child_age', 'region', 'privacy_consent'];
  fieldKeys.forEach(function (key) {
    var el = inputFor(key);
    if (!el) return;
    var evBlur = key === 'child_age' ? 'change' : 'blur';
    el.addEventListener(evBlur, function () {
      touched[key] = true;
      setFieldState(key);
      refreshAlert();
    });
    el.addEventListener('input', function () {
      if (touched[key] || (fieldWrap(key) && fieldWrap(key).classList.contains('invalid'))) {
        setFieldState(key);
        refreshAlert();
      }
    });
    el.addEventListener('change', function () {
      if (touched[key] || (fieldWrap(key) && fieldWrap(key).classList.contains('invalid'))) {
        setFieldState(key);
        refreshAlert();
      }
    });
  });

  function makeRef() {
    var d = new Date();
    function p(n) { return n < 10 ? '0' + n : '' + n; }
    var ymd = '' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate());
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var code = '';
    try {
      var arr = new Uint32Array(4);
      (window.crypto || window.msCrypto).getRandomValues(arr);
      for (var i = 0; i < 4; i++) code += chars.charAt(arr[i] % chars.length);
    } catch (err) {
      for (var j = 0; j < 4; j++) code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return 'AV-' + ymd + '-' + code;
  }

  function showReceipt(data) {
    $('#receiptRef').textContent = data.ref || '';
    var rows = [];
    if (data.guardian_name) rows.push(['보호자 성함', data.guardian_name]);
    if (data.child_age) rows.push(['아이 나이', data.child_age]);
    if (data.region) rows.push(['거주 지역', data.region]);
    if (data.message) rows.push(['희망 시간 · 문의', data.message]);
    $('#receiptDetail').innerHTML = rows.map(function (r) {
      return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
    }).join('');
    form.hidden = true;
    receipt.hidden = false;
    var h = $('h2', receipt);
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
    receipt.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  }

  function resetToForm(clearFields) {
    if (!form || !receipt) return;
    receipt.hidden = true;
    form.hidden = false;
    if (clearFields) {
      form.reset();
      clearErrors();
    }
  }
  if (btnNew) btnNew.addEventListener('click', function () {
    resetToForm(true);
    if (fName) fName.focus();
  });
  function setAge(age) {
    if (!age || !fAge) return false;
    var opt = $$('#f-age option', fAge).filter(function (o) { return o.value === age; })[0];
    if (!opt) return false;
    fAge.value = age;
    return true;
  }
  function getUtm() {
    if (AV_ATTR && AV_ATTR.source) return String(AV_ATTR.source).slice(0, 60);
    try { if (document.referrer) return 'referral'; } catch (e) {}
    return 'direct';
  }

  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (submitting) return;
    if (formAlert) { formAlert.hidden = true; formAlert.innerHTML = ''; }

    var errors = {};
    fieldKeys.forEach(function (key) {
      touched[key] = true;
      var msg = setFieldState(key);
      if (msg) errors[key] = msg;
    });
    var keys = Object.keys(errors);
    if (keys.length) {
      showAlert('입력하지 않았거나 형식이 맞지 않는 항목이 ' + keys.length + '개 있습니다. 표시된 부분을 확인해 주세요.', true);
      var firstInvalid = $('.invalid', form);
      if (firstInvalid) {
        var fieldEl = firstInvalid.querySelector('input,select,textarea');
        if (fieldEl) fieldEl.focus();
        firstInvalid.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      }
      return;
    }

    var digits = phoneDigits(fPhone.value);
    var message = fMessage.value.trim();
    var program = programForAge(fAge.value);

    var payload = {
      guardian_name: fName.value.trim(),
      phone: fPhone.value.trim(),
      child_age: fAge.value,
      region: fRegion.value.trim(),
      program: program,
      message: message,
      privacy_consent: fPrivacy.checked === true,
      source_page: formSource,
      source_path: location.pathname,
      utm_source: getUtm()
    };

    try {
      var last = JSON.parse(sessionStorage.getItem('av_last_submission') || 'null');
      if (last && last.phone === digits && last.program === payload.program && (Date.now() - last.ts) < 10 * 60 * 1000) {
        showAlert('방금 같은 연락처와 과정으로 접수된 문의가 있습니다. 접수번호 <b>' + esc(last.ref) + '</b> — 중복 접수를 막기 위해 다시 저장하지 않았습니다.', false);
        showReceipt(last);
        return;
      }
    } catch (err) {}

    var ref = makeRef();
    var params = new URLSearchParams();
    params.set(GF_ENTRY.ref, ref);
    params.set(GF_ENTRY.guardian_name, payload.guardian_name);
    params.set(GF_ENTRY.phone, payload.phone);
    params.set(GF_ENTRY.child_age, payload.child_age);
    params.set(GF_ENTRY.region, payload.region);
    if (payload.program) params.set(GF_ENTRY.program, payload.program);
    if (payload.message) params.set(GF_ENTRY.message, payload.message);
    params.set(GF_ENTRY.privacy_consent, GF_CONSENT_VALUE);
    params.set(GF_ENTRY.source, [payload.source_page, payload.source_path, avUtmQuery(), location.href].join(' / ').slice(0, 500));

    submitting = true;
    btnSubmit.disabled = true;
    btnSubmit.setAttribute('aria-busy', 'true');
    var label = btnSubmit.querySelector('.btn-label');
    if (label) label.textContent = '접수 중…';

    fetch(GF_FORM_ACTION, { method: 'POST', mode: 'no-cors', body: params })
      .then(function () {
        try { avSendInquiry(payload, ref); } catch (err) {}
        var rec = {
          ts: Date.now(), phone: digits, program: payload.program, ref: ref,
          guardian_name: payload.guardian_name, child_age: payload.child_age,
          region: payload.region, message: payload.message.slice(0, 120)
        };
        try { sessionStorage.setItem('av_last_submission', JSON.stringify(rec)); } catch (err) {}
        showReceipt(rec);
      })
      .catch(function () {
        showAlert('지금은 접수 서버에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요. 작성하신 내용은 화면에 그대로 남아 있습니다.', true);
      })
      .then(function () {
        submitting = false;
        btnSubmit.disabled = false;
        btnSubmit.removeAttribute('aria-busy');
        if (label) label.textContent = '상담 신청하기';
      });
  });

  /* ------------------------------------------------------------ brand film */
  var brandFilm = $('#brandFilm');
  var filmSound = $('#filmSound');

  function filmPlay() {
    if (!brandFilm || reduceMotion) return;
    var p = brandFilm.play();
    if (p && typeof p.catch === 'function') p.catch(function () {});
  }
  function filmSetSound(on) {
    if (!brandFilm) return;
    brandFilm.muted = !on;
    if (filmSound) filmSound.setAttribute('aria-pressed', on ? 'true' : 'false');
  }
  if (brandFilm) {
    if (!reduceMotion && 'IntersectionObserver' in window) {
      var filmIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) filmPlay();
          else if (!brandFilm.paused) brandFilm.pause();
        });
      }, { threshold: 0.5 });
      filmIO.observe(brandFilm);
    }
    if (filmSound) {
      filmSound.addEventListener('click', function () {
        var turnOn = brandFilm.muted;
        filmSetSound(turnOn);
        if (turnOn) {
          if (brandFilm.ended) { try { brandFilm.currentTime = 0; } catch (e) {} }
          filmPlay();
        }
      });
    }
  }
  $$('[data-film-play]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (!brandFilm) return;
      filmSetSound(true);
      if (brandFilm.ended) { try { brandFilm.currentTime = 0; } catch (e) {} }
      if (!('IntersectionObserver' in window)) setTimeout(filmPlay, 1400);
    });
  });

  /* ------------------------------------------------------------ CTA source tracking */
  document.addEventListener('click', function (e) {
    var cta = e.target.closest('[data-cta]');
    if (!cta || !form) return;
    var link = cta.closest('a');
    if (link && (link.getAttribute('href') || '').charAt(0) !== '#') return;
    formSource = 'CTA · ' + cta.getAttribute('data-cta');
    resetToForm(false);
    var ctaAge = PROGRAM_TO_AGE[cta.getAttribute('data-program') || ''];
    if (ctaAge) setAge(ctaAge);
  });

  /* ------------------------------------------------------------ same-page anchors */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#' || href.indexOf('://') > -1) return;
    var parts = href.split('#');
    if (parts.length < 2 || !parts[1]) return;
    var path = parts[0].split('?')[0];
    var here = location.pathname.split('/').pop() || 'index.html';
    if (path !== here) return;
    var target = document.getElementById(parts[1]);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    try { history.replaceState(null, '', '#' + parts[1]); } catch (err) {}
  });

  /* ------------------------------------------------------------ init */
  if (galleryWrap) applyFilter('all');
  onScroll();

  /* ------------------------------------------------------------ contact page params */
  (function contactParams() {
    if (!form) return;
    var params = new URLSearchParams(location.search || '');
    var program = params.get('program');
    if (program && PROGRAM_TO_AGE[program]) setAge(PROGRAM_TO_AGE[program]);
    var cta = params.get('cta');
    if (cta) formSource = 'CTA · ' + cta;
    if (params.get('focus') === 'tuition') {
      var tuitionRow = $$('.side-list > div').filter(function (d) {
        var dt = d.querySelector('dt');
        return dt && dt.textContent.indexOf('수강료') > -1;
      })[0];
      if (tuitionRow) tuitionRow.classList.add('is-hit');
      setTimeout(function () { toast('상세 수강료와 방문 가능 일정은 상담으로 안내드립니다.'); }, 800);
    }
  })();

  /* ------------------------------------------------------------ legacy one-page hashes */
  (function legacyHash() {
    var map = {
      '#home': 'index.html', '#brand': 'philosophy.html', '#why': 'philosophy.html',
      '#program': 'curriculum.html', '#class': 'class.html', '#materials': 'materials.html',
      '#gallery': 'gallery.html', '#journey': 'notes.html', '#journal': 'notes.html',
      '#teacher': 'teacher.html', '#faq': 'faq.html', '#contact': 'contact.html'
    };
    var here = location.pathname.split('/').pop() || 'index.html';
    var target = map[location.hash];
    if (!target || target === here) return;
    location.replace(target);
  })();
})();
