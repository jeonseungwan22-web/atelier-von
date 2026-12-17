/* =========================================================================
   ATELIER VON — interactions
   - sticky header, section nav, mobile drawer
   - scroll reveal, hero parallax, reduced-motion aware
   - FAQ accordion, gallery filter + lightbox (keyboard & swipe)
   - inquiry form validation, duplicate guard, Google Forms submission
   ========================================================================= */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  /* ------------------------------------------------------------ header */
  var head = $('#siteHead');
  var hero = $('#hero');
  var mobileCta = $('#mobileCta');
  var contactSec = $('#contact');

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    head.classList.toggle('is-scrolled', y > 24);

    if (mobileCta) {
      var heroBottom = hero ? hero.offsetHeight - 120 : 600;
      var contactTop = contactSec ? contactSec.getBoundingClientRect().top : 99999;
      var show = y > heroBottom && contactTop > window.innerHeight * 0.55;
      mobileCta.classList.toggle('is-on', show);
      mobileCta.classList.toggle('is-off', !show);
      mobileCta.setAttribute('aria-hidden', show ? 'false' : 'true');
    }
    parallax(y);
    toggleHeroPlayback(y);
  }

  /* ------------------------------------------------------------ hero film background */
  var heroVideo = hero ? hero.querySelector('.hero-vd') : null;
  var heroSource = heroVideo ? heroVideo.querySelector('source') : null;
  var heroWide = window.matchMedia('(min-width: 900px)');
  var HERO_MEDIA = {
    wide: { src: 'assets/hero-wide-loop.mp4', poster: 'assets/hero-wide-poster.jpg' },
    tall: { src: 'assets/hero-mobile-loop.mp4', poster: 'assets/hero-studio.jpg' }
  };

  function heroPlay() {
    if (!heroVideo || reduceMotion) return;
    var p = heroVideo.play();
    if (p && typeof p.catch === 'function') p.catch(function () {});
  }

  function heroSetSource() {
    if (!heroVideo || !heroSource) return;
    var pick = heroWide.matches ? HERO_MEDIA.wide : HERO_MEDIA.tall;
    if (heroSource.getAttribute('src') === pick.src) { heroPlay(); return; }
    heroSource.setAttribute('src', pick.src);
    heroVideo.setAttribute('poster', pick.poster);
    heroVideo.load();
    heroPlay();
  }

  function toggleHeroPlayback(y) {
    if (!heroVideo || reduceMotion) return;
    var away = y > window.innerHeight * 1.15;
    if (away && !heroVideo.paused) heroVideo.pause();
    else if (!away && heroVideo.paused) heroPlay();
  }

  if (heroVideo) {
    if (reduceMotion) {
      heroVideo.removeAttribute('autoplay');
      heroVideo.pause();
    } else {
      heroSetSource();
      heroVideo.addEventListener('stalled', function () { setTimeout(heroPlay, 600); });
      var onBreak = function () { heroSetSource(); };
      if (heroWide.addEventListener) heroWide.addEventListener('change', onBreak);
      else if (heroWide.addListener) heroWide.addListener(onBreak);
    }
  }

  var pxTicking = false;
  function parallax(y) {
    if (!hero || reduceMotion) return;
    var shift = Math.min(y, window.innerHeight) * 0.06;
    if (pxTicking) return;
    pxTicking = true;
    window.requestAnimationFrame(function () {
      hero.style.setProperty('--hero-shift', shift.toFixed(1) + 'px');
      pxTicking = false;
    });
  }

  var scrollScheduled = false;
  window.addEventListener('scroll', function () {
    if (scrollScheduled) return;
    scrollScheduled = true;
    window.requestAnimationFrame(function () {
      onScroll();
      scrollScheduled = false;
    });
  }, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------ page nav
     멀티페이지 구조: 현재 페이지 표시(is-active)는 각 HTML 파일에 직접 넣어 두었습니다.
     같은 페이지 안에서 섹션을 오가던 스크롤 감시는 더 이상 쓰지 않습니다. */

  /* ------------------------------------------------------------ drawer */
  var drawer = $('#drawer'), scrim = $('#drawerScrim'), menuBtn = $('#menuBtn'), drawerClose = $('#drawerClose');
  function openDrawer() {
    if (!drawer || !scrim || !menuBtn || !drawerClose) return;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    scrim.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    drawerClose.focus();
  }
  function closeDrawer() {
    if (!drawer || !drawer.classList.contains('open')) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    if (scrim) scrim.hidden = true;
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      if (drawer && drawer.classList.contains('open')) closeDrawer(); else openDrawer();
    });
  }
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (scrim) scrim.addEventListener('click', closeDrawer);
  $$('.drawer-nav a, .drawer-foot a').forEach(function (a) {
    a.addEventListener('click', closeDrawer);
  });

  /* ------------------------------------------------------------ reveal */
  var reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          revObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { revObs.observe(el); });
    $$('.art').forEach(function (el) { revObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
    $$('.art').forEach(function (el) { el.classList.add('in'); });
  }

  /* ------------------------------------------------------------ FAQ */
  $$('.faq-item').forEach(function (item) {
    var btn = $('.faq-q', item);
    var panel = $('.faq-a', item);
    panel.setAttribute('aria-hidden', 'true');
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      // single-open accordion
      $$('.faq-item').forEach(function (other) {
        if (other === item) return;
        other.classList.remove('is-open');
        $('.faq-q', other).setAttribute('aria-expanded', 'false');
        $('.faq-a', other).setAttribute('aria-hidden', 'true');
      });
      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      panel.setAttribute('aria-hidden', open ? 'true' : 'false');
      item.classList.toggle('is-open', !open);
    });
  });

  /* ------------------------------------------------------------ GALLERY */
  var grid = $('#galleryGrid');
  var chips = $$('.fchip');
  var lightbox = $('#lightbox');
  var lbImg = $('#lbImg'), lbTitle = $('#lbTitle'), lbMeta = $('#lbMeta'),
      lbIntent = $('#lbIntent'), lbCount = $('#lbCount');
  var currentList = [];
  var currentIndex = 0;
  var lastFocus = null;

  function allArt() { return $$('.art', grid); }

  function applyFilter(cat) {
    allArt().forEach(function (art) {
      var match = cat === 'all' || art.dataset.cat === cat;
      art.classList.toggle('is-hidden', !match);
      if (match) art.classList.add('in');
    });
    chips.forEach(function (c) {
      var on = c.dataset.cat === cat;
      c.classList.toggle('is-on', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  chips.forEach(function (c) {
    c.addEventListener('click', function () { applyFilter(c.dataset.cat); });
  });

  function visibleArt() {
    return allArt().filter(function (a) { return !a.classList.contains('is-hidden'); });
  }

  function renderLightbox(i) {
    var list = currentList;
    if (!list.length) return;
    currentIndex = (i + list.length) % list.length;
    var art = list[currentIndex];
    var img = $('img', art);
    var meta = $('.art-meta', art);
    lbImg.src = img.getAttribute('src');
    lbImg.alt = img.getAttribute('alt') || '';
    lbTitle.textContent = art.dataset.title || '';
    var metaText = (art.dataset.material || '') + ' · ' + (art.dataset.age || '');
    if (meta) metaText = meta.textContent.trim().replace(/\s+/g, ' ');
    lbMeta.textContent = metaText;
    lbIntent.textContent = art.dataset.intent || '';
    lbCount.textContent = ('0' + (currentIndex + 1)).slice(-2) + ' / ' + ('0' + list.length).slice(-2);
  }

  function openLightbox(art) {
    currentList = visibleArt();
    var i = currentList.indexOf(art);
    renderLightbox(i < 0 ? 0 : i);
    lastFocus = document.activeElement;
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    $('.lb-x', lightbox).focus();
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus(); } catch (e) {}
    }
    lbImg.removeAttribute('src');
  }
  grid && grid.addEventListener('click', function (e) {
    var btn = e.target.closest('.art-btn');
    if (!btn) return;
    var art = btn.closest('.art');
    if (art) openLightbox(art);
  });
  if (lightbox) {
    $$('[data-lb-close]', lightbox).forEach(function (el) {
      el.addEventListener('click', closeLightbox);
    });
    $('.lb-prev', lightbox).addEventListener('click', function () { renderLightbox(currentIndex - 1); });
    $('.lb-next', lightbox).addEventListener('click', function () { renderLightbox(currentIndex + 1); });
  }

  document.addEventListener('keydown', function (e) {
    if (lightbox && !lightbox.hidden) {
      if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); renderLightbox(currentIndex - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); renderLightbox(currentIndex + 1); }
      else if (e.key === 'Tab') {
        var f = $$('button', lightbox);
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    } else if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });

  var touchX = null, touchY = null;
  if (lightbox) lightbox.addEventListener('touchstart', function (e) {
    touchX = e.changedTouches[0].clientX;
    touchY = e.changedTouches[0].clientY;
  }, { passive: true });
  if (lightbox) lightbox.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    var dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      renderLightbox(currentIndex + (dx < 0 ? 1 : -1));
    }
    touchX = touchY = null;
  }, { passive: true });

  /* ------------------------------------------------------------ POLICY MODAL */
  var modal = $('#modal'), modalBody = $('#modalBody');
  var modalFocus = null;

  function openPolicy(kind) {
    if (kind !== 'privacy') return;
    modalBody.innerHTML =
      '<h2 id="modalHeading">개인정보 처리방침</h2>' +
      '<span class="p-updated">초안 · 2026.12.16 기준 · 정식 오픈 전 법률 검토 및 확정본 게시 예정</span>' +
      '<p>아틀리에 본(Atelier VON)은 아동을 대상으로 하는 교육 서비스입니다. 상담 신청을 통해 남겨 주신 정보와, 앞으로 수업 과정에서 다루게 될 아이의 기록을 소중하게 생각하며 다음과 같이 안내드립니다.</p>' +
      '<h3>1. 상담 신청 시 수집하는 항목</h3>' +
      '<p>보호자 성함, 연락처, 자녀 연령, 거주 지역, 관심 과정, 희망 수업 시간, 문의 내용(선택 입력), 그리고 문의가 들어온 페이지와 경로입니다. 이 홈페이지는 별도의 분석 도구나 추적 쿠키를 사용하지 않습니다.</p>' +
      '<h3>2. 수집·이용 목적</h3>' +
      '<p>상담 응대, 상세 수강료 및 방문 가능 일정 안내, 체험수업 일정 조율, 방문 가능 지역 확인을 위해서만 사용합니다. 그 밖의 목적으로는 사용하지 않습니다.</p>' +
      '<h3>3. 보유 및 이용 기간</h3>' +
      '<p>상담 및 체험수업 안내 목적이 끝난 뒤 6개월 이내에 파기합니다. 보호자님께서 삭제를 요청하시면 지체 없이 파기하며, 관련 법령에 따라 일정 기간 보존이 필요한 경우에는 해당 기간 동안 분리 보관합니다.</p>' +
      '<h3>4. 제3자 제공 및 처리 위탁</h3>' +
      '<p>상담 신청 정보를 제3자에게 판매하거나 제공하지 않습니다. 접수에는 Google Forms(Google LLC)를 이용하며, 입력하신 상담 내용은 운영자의 Google 계정에 보관됩니다.</p>' +
      '<h3>5. 마케팅 정보 수신 동의(선택)</h3>' +
      '<p>이벤트·소식 안내를 위한 마케팅 정보 수신은 <b>별도의 선택 동의</b>입니다. 동의하지 않으셔도 상담과 체험수업 안내에는 아무런 제한이나 불이익이 없으며, 동의는 언제든지 철회할 수 있습니다.</p>' +
      '<h3>6. 아동의 작품·사진과 외부 AI 활용</h3>' +
      '<ul>' +
      '<li>아이의 작품 사진과 창작 기록은 <b>정식 등록 후 보호자님의 별도 서면 동의를 받은 경우에만</b> 제공·활용합니다.</li>' +
      '<li><b>아이의 얼굴이 나온 사진은 외부 AI로 전송하지 않습니다.</b> 작품과 손 작업 사진만 활용합니다.</li>' +
      '<li>작품 사진을 홈페이지 갤러리 등에 게시하는 것은 <b>별도의 동의</b>를 받은 경우에만 하며, 동의를 거부하셔도 수업에는 아무런 불이익이 없습니다.</li>' +
      '<li>체험수업 단계에서는 오늘의 활동 내용과 다음 수업 제안만 간단히 전달합니다.</li>' +
      '</ul>' +
      '<h3>7. 보호자님의 권리와 행사 방법</h3>' +
      '<p>보호자님은 언제든지 개인정보의 열람, 정정, 삭제, 처리 정지, 동의 철회를 요청하실 수 있습니다. 상담 과정에서 안내받은 연락처로 요청하시면 지체 없이 처리합니다.</p>' +
      '<h3>8. 안내 문구</h3>' +
      '<p>이 문서는 정식 오픈 전 운영을 위한 초안이며, 정식 운영 형태가 확정되면 관련 법령을 검토한 정식 처리방침으로 교체합니다.</p>' +
      '<div class="p-box">개인정보 관련 요청 · 문의: 상담 과정에서 안내받은 대표 연락처로 접수해 주세요. (정식 오픈 시 게시)</div>' +
      '<button type="button" class="btn btn-line" data-close-modal>닫기</button>';
    modalFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    $('.modal-x', modal).focus();
  }
  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    modalBody.innerHTML = '';
    document.body.style.overflow = '';
    if (modalFocus && typeof modalFocus.focus === 'function') {
      try { modalFocus.focus(); } catch (e) {}
    }
  }

  document.addEventListener('click', function (e) {
    var closeEl = e.target.closest('[data-close-modal]');
    if (closeEl) { closeModal(); return; }
    var policyEl = e.target.closest('[data-policy]');
    if (policyEl) { e.preventDefault(); openPolicy(policyEl.dataset.policy); return; }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeModal();
  });

  /* ------------------------------------------------------------ TOAST */
  var toastEl = $('#toast');
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2800);
  }

  /* ------------------------------------------------------------ FORM */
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

  var form = $('#inquiryForm'), receipt = $('#receipt'), formAlert = $('#formAlert');
  var btnSubmit = $('#btnSubmit'), btnNew = $('#btnNewInquiry');
  var fName = $('#f-name'), fPhone = $('#f-phone'), fAge = $('#f-age'),
      fRegion = $('#f-region'), fProgram = $('#f-program'), fTime = $('#f-time'),
      fMessage = $('#f-message'), fPrivacy = $('#f-privacy'), fMarketing = $('#f-marketing');
  var submitting = false;
  var formSource = 'CONTACT · 상담 신청 폼';
  var formProgram = '';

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

  function clearErrors() {
    $$('.field', form).forEach(function (el) { el.classList.remove('invalid'); });
    $$('.check', form).forEach(function (el) { el.classList.remove('invalid'); });
    $$('.field-err', form).forEach(function (el) { el.textContent = ''; });
    formAlert.hidden = true;
    formAlert.className = 'form-alert';
    formAlert.innerHTML = '';
  }
  function setError(field, msg) {
    if (field === 'privacy_consent') {
      var chk = $('.check[data-field="privacy_consent"]', form);
      if (chk) chk.classList.add('invalid');
    } else {
      var wrap = $('.field[data-field="' + field + '"]', form);
      if (wrap) wrap.classList.add('invalid');
    }
    var errEl = $('[data-err="' + field + '"]', form);
    if (errEl) errEl.textContent = msg;
  }
  function showAlert(html, isErr) {
    formAlert.innerHTML = html;
    formAlert.className = 'form-alert' + (isErr ? '' : ' ok');
    formAlert.hidden = false;
  }
  function collectErrors() {
    var errors = {};
    var name = fName.value.trim();
    if (!name) errors.guardian_name = '보호자 성함을 입력해 주세요.';
    else if (name.length < 2) errors.guardian_name = '보호자 성함을 두 글자 이상 입력해 주세요.';
    else if (name.length > 30) errors.guardian_name = '보호자 성함은 30자 이내로 입력해 주세요.';

    var digits = phoneDigits(fPhone.value);
    if (!digits) errors.phone = '연락처를 입력해 주세요.';
    else if (!/^01[016789]\d{7,8}$/.test(digits)) errors.phone = '연락처 형식을 확인해 주세요. 예: 010-1234-5678';

    if (!fAge.value) errors.child_age = '아이 나이를 선택해 주세요.';
    var region = fRegion.value.trim();
    if (region.length < 2) errors.region = '거주 지역을 입력해 주세요. 예: 천안 불당동, 아산 탕정';
    else if (region.length > 60) errors.region = '거주 지역은 60자 이내로 입력해 주세요.';
    if (!fProgram.value) errors.program = '관심 과정을 선택해 주세요.';
    if (!fPrivacy.checked) errors.privacy_consent = '개인정보 수집·이용 동의는 필수입니다.';
    return errors;
  }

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
    if (data.program) rows.push(['관심 과정', data.program]);
    if (data.region) rows.push(['거주 지역', data.region]);
    if (data.preferred_time) rows.push(['희망 시간', data.preferred_time]);
    $('#receiptDetail').innerHTML = rows.map(function (r) {
      return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
    }).join('');
    form.hidden = true;
    receipt.hidden = false;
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
    if (formProgram) { setProgram(formProgram); formProgram = ''; }
    if (fName) fName.focus();
  });
  function setProgram(p) {
    if (!p || !fProgram) return false;
    var opt = $$('#f-program option', fProgram).filter(function (o) { return o.value === p; })[0];
    if (!opt) return false;
    fProgram.value = p;
    return true;
  }

  function getUtm() {
    var params = new URLSearchParams(location.search || '');
    var u = params.get('utm_source') || params.get('utm_medium') || '';
    if (u) return u.slice(0, 60);
    try { if (document.referrer) return 'referral'; } catch (e) {}
    return 'direct';
  }

  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (submitting) return;
    clearErrors();
    var errors = collectErrors();
    var keys = Object.keys(errors);
    if (keys.length) {
      keys.forEach(function (k) { setError(k, errors[k]); });
      showAlert('입력하지 않았거나 형식이 맞지 않는 항목이 있습니다. 표시된 부분을 확인해 주세요.', true);
      var firstInvalid = $('.invalid', form);
      if (firstInvalid) {
        var fieldEl = firstInvalid.querySelector('input,select,textarea');
        if (fieldEl) fieldEl.focus();
        firstInvalid.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      }
      return;
    }

    var digits = phoneDigits(fPhone.value);
    var preferred = fTime ? fTime.value.trim() : '';
    var message = fMessage.value.trim();
    if (preferred) message = (message ? message + '\n\n' : '') + '[희망 수업 시간] ' + preferred;

    var payload = {
      guardian_name: fName.value.trim(),
      phone: fPhone.value.trim(),
      child_age: fAge.value,
      region: fRegion.value.trim(),
      program: fProgram.value,
      message: message,
      privacy_consent: fPrivacy.checked === true,
      marketing_consent: fMarketing.checked === true,
      preferred_time: preferred,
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
    params.set(GF_ENTRY.program, payload.program);
    if (payload.message) params.set(GF_ENTRY.message, payload.message);
    params.set(GF_ENTRY.privacy_consent, GF_CONSENT_VALUE);
    if (payload.marketing_consent) params.set(GF_ENTRY.marketing_consent, GF_CONSENT_VALUE);
    params.set(GF_ENTRY.source, [payload.source_page, payload.source_path, payload.utm_source, location.href].join(' / ').slice(0, 500));

    submitting = true;
    btnSubmit.disabled = true;
    var oldLabel = btnSubmit.innerHTML;
    btnSubmit.textContent = '접수 중…';

    fetch(GF_FORM_ACTION, { method: 'POST', mode: 'no-cors', body: params })
      .then(function () {
        var rec = {
          ts: Date.now(), phone: digits, program: payload.program, ref: ref,
          guardian_name: payload.guardian_name, child_age: payload.child_age,
          region: payload.region, preferred_time: payload.preferred_time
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
        btnSubmit.innerHTML = oldLabel;
      });
  });

  if (form) ['f-name', 'f-phone', 'f-age', 'f-region', 'f-program', 'f-message', 'f-privacy'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    var ev = (el.tagName === 'SELECT' || el.type === 'checkbox') ? 'change' : 'input';
    el.addEventListener(ev, function () {
      var map = {
        'f-name': 'guardian_name', 'f-phone': 'phone', 'f-age': 'child_age',
        'f-region': 'region', 'f-program': 'program', 'f-message': 'message',
        'f-privacy': 'privacy_consent'
      };
      var field = map[id];
      if (field === 'privacy_consent') {
        var chk = $('.check[data-field="privacy_consent"]', form);
        if (chk && el.checked) chk.classList.remove('invalid');
      } else {
        var wrap = $('.field[data-field="' + field + '"]', form);
        if (wrap) wrap.classList.remove('invalid');
      }
      var errEl = $('[data-err="' + field + '"]', form);
      if (errEl) errEl.textContent = '';
    });
  });

  /* ------------------------------------------------------------ brand film player */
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
    // 화면에 들어오면 소리 없이 먼저 재생되어 '영상이 살아 있음'을 바로 보여 줍니다.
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

  // 첫 화면의 '20초 브랜드 필름 전체 보기' → 필름 섹션으로 이동하며 소리를 켜고 재생
  $$('[data-film-play]').forEach(function (a) {
    a.addEventListener('click', function () {
      if (!brandFilm) return;
      filmSetSound(true);
      if (brandFilm.ended) { try { brandFilm.currentTime = 0; } catch (e) {} }
      if (!('IntersectionObserver' in window)) setTimeout(filmPlay, 1400);
    });
  });

  /* ------------------------------------------------------------ CTA tracking */
  document.addEventListener('click', function (e) {
    var cta = e.target.closest('[data-cta]');
    if (!cta || !form) return;
    var link = cta.closest('a');
    // 다른 페이지로 이동하는 링크는 폼 상태를 건드리지 않습니다.
    if (link && link.tagName === 'A' && (link.getAttribute('href') || '').charAt(0) !== '#') return;
    formSource = 'CTA · ' + cta.dataset.cta;
    formProgram = cta.dataset.program || '';
    if (formProgram) setProgram(formProgram);
    resetToForm(false);
  });

  /* ------------------------------------------------------------ program deep links */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href').slice(1);
    if (!id) return;
    var target = document.getElementById(id);
    if (!target) return;
    // keep focus in sync for keyboard users
    setTimeout(function () {
      if (document.activeElement === document.body) return;
    }, 0);
  });

  /* ------------------------------------------------------------ same-page deep links
     예: 교육과정 페이지에서 나이 카드(curriculum.html#stage-2)를 누를 때
     같은 문서를 다시 불러오지 않고 부드럽게 이동합니다. */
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
  if (grid) applyFilter('all');

  /* ------------------------------------------------------------ contact page params
     다른 페이지의 버튼에서 넘겨준 값(?program=·?focus=·?cta=)을 폼에 반영합니다. */
  (function contactParams() {
    if (!form) return;
    var params = new URLSearchParams(location.search || '');
    var program = params.get('program');
    if (program) {
      if (program === 'age4') program = '4세 (체험 후 입회 검토)';
      if (setProgram(program)) formProgram = program;
    }
    var cta = params.get('cta');
    if (cta) formSource = 'CTA · ' + cta;
    if (params.get('focus') === 'tuition') {
      var sideRows = $$('.side-list > div');
      var tuitionRow = sideRows.filter(function (d) {
        var dt = d.querySelector('dt');
        return dt && dt.textContent.indexOf('수강료') > -1;
      })[0];
      if (tuitionRow) tuitionRow.classList.add('is-hit');
      if (toastEl) {
        setTimeout(function () { toast('상세 수강료와 방문 가능 일정은 상담으로 안내드립니다.'); }, 700);
      }
    }
  })();

  // 예전 원페이지 주소(#why #program #class …)로 들어온 링크를 새 페이지로 넘깁니다.
  (function legacyHash() {
    var map = {
      '#home': 'index.html', '#brand': 'philosophy.html', '#why': 'philosophy.html',
      '#program': 'curriculum.html', '#class': 'class.html', '#materials': 'materials.html',
      '#gallery': 'gallery.html', '#journey': 'notes.html', '#journal': 'notes.html',
      '#teacher': 'teacher.html',
      '#faq': 'faq.html', '#contact': 'contact.html'
    };
    var here = location.pathname.split('/').pop() || 'index.html';
    var target = map[location.hash];
    if (!target || target === here) return;
    location.replace(target);
  })();
})();
