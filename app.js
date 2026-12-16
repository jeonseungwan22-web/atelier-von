/* =====================================================================
   ATELIER VON — 공식 홈페이지 (정적 GitHub Pages 배포판)
   - 해시 라우팅(#home, #brand, #program, #class, #journey, #gallery, #journal, #contact)
   - 상담 신청: Google Forms formResponse 로 실제 접수 (Google 계정에 저장)
   ===================================================================== */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }

  var INITIAL = (window.initialData && typeof window.initialData === 'object') ? window.initialData : {};

  /* ------------------------------------------------------------ content */
  var CONTENT_DEFAULT = {
    hero_title: 'AI 시대에도,\n손끝으로 그리는 아이는\n흔들리지 않습니다.',
    hero_message: 'AI가 그림을 대신 그려도,\n아이의 생각은 대신 그려지지 않습니다.',
    announcement: '',
    notice_title: '',
    notice_body: '',
    event_title: '',
    event_body: ''
  };
  var CONTENT = Object.assign({}, CONTENT_DEFAULT, INITIAL.content || {});

  var ROUTES = ['home', 'brand', 'program', 'class', 'journey', 'gallery', 'journal', 'contact'];
  var PAGE_TITLES = {
    home: '아틀리에 본 (Atelier VON) — 프리미엄 1:1 방문미술',
    brand: 'BRAND · 브랜드 철학 — 아틀리에 본',
    program: 'PROGRAM · 연령별 교육과정 — 아틀리에 본',
    class: 'CLASS · 수업 안내 — 아틀리에 본',
    journey: 'JOURNEY · 창작 기록 — 아틀리에 본',
    gallery: 'GALLERY · 작품 갤러리 — 아틀리에 본',
    journal: 'JOURNAL · 부모를 위한 창작 교육 — 아틀리에 본',
    contact: 'CONTACT · 체험수업 및 상담 — 아틀리에 본'
  };

  /* ------------------------------------------------------------ elements */
  var heroTitle = $('#heroTitle'), heroMessage = $('#heroMessage');
  var announceBar = $('#announceBar'), noticeSection = $('#noticeSection'), noticeGrid = $('#noticeGrid');
  var drawer = $('#drawer'), drawerScrim = $('#drawerScrim'), menuBtn = $('#menuBtn'), drawerClose = $('#drawerClose');
  var modal = $('#modal'), modalBody = $('#modalBody');
  var toastEl = $('#toast');
  var lastFocus = null;

  /* ------------------------------------------------------------ state */
  var formSource = 'CONTACT · 상담 신청 폼';
  var formOrigin = '#contact';
  var formProgram = '';
  var submitting = false;
  var activeGalleryCat = '전체';

  /* ============================================================ router */
  function currentRoute() {
    var h = (location.hash || '#home').replace('#', '');
    return ROUTES.indexOf(h) >= 0 ? h : 'home';
  }
  function navigate(name) {
    if (ROUTES.indexOf(name) < 0) name = 'home';
    if (location.hash === '#' + name) showPage(name);
    else location.hash = '#' + name;
  }
  function showPage(name, opts) {
    opts = opts || {};
    if (ROUTES.indexOf(name) < 0) name = 'home';
    $$('.page').forEach(function (p) { p.classList.toggle('active', p.dataset.page === name); });
    document.body.dataset.route = name;
    $$('[data-nav]').forEach(function (a) {
      if (a.dataset.nav === name) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    document.title = PAGE_TITLES[name] || PAGE_TITLES.home;
    closeDrawer();
    closeModal();
    if (!opts.keepScroll) window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', function () { showPage(currentRoute()); });

  /* ============================================================ drawer / modal / toast */
  function openDrawer() {
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    drawerScrim.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('lock');
  }
  function closeDrawer() {
    if (!drawer.classList.contains('open')) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    drawerScrim.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    if (modal.hidden) document.body.classList.remove('lock');
  }
  menuBtn.addEventListener('click', function () {
    if (drawer.classList.contains('open')) closeDrawer(); else openDrawer();
  });
  drawerClose.addEventListener('click', closeDrawer);
  drawerScrim.addEventListener('click', closeDrawer);

  function openModal(html) {
    lastFocus = document.activeElement;
    modalBody.innerHTML = html;
    modal.hidden = false;
    document.body.classList.add('lock');
    modalBody.scrollTop = 0;
    var x = $('.modal-x', modal); if (x) x.focus();
  }
  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    modalBody.innerHTML = '';
    if (!drawer.classList.contains('open')) document.body.classList.remove('lock');
    if (lastFocus && typeof lastFocus.focus === 'function') { try { lastFocus.focus(); } catch (e) {} }
    lastFocus = null;
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (!modal.hidden) closeModal();
      else if (drawer.classList.contains('open')) closeDrawer();
    }
  });

  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2800);
  }

  /* ============================================================ content rendering */
  function applyContent() {
    var lines = String(CONTENT.hero_title || '').split('\n').filter(function (l) { return l.trim().length; });
    if (!lines.length) lines = CONTENT_DEFAULT.hero_title.split('\n');
    heroTitle.innerHTML = lines.map(function (l) { return '<span class="line">' + esc(l) + '</span>'; }).join('');
    var msgLines = String(CONTENT.hero_message || '').split('\n');
    heroMessage.innerHTML = msgLines.map(esc).join('<br>');

    var ann = String(CONTENT.announcement || '').trim();
    if (ann) { announceBar.textContent = ann; announceBar.hidden = false; } else { announceBar.hidden = true; }

    var cards = [];
    if (String(CONTENT.notice_title || '').trim() || String(CONTENT.notice_body || '').trim()) {
      cards.push({ tag: 'NOTICE · 공지', title: CONTENT.notice_title, body: CONTENT.notice_body });
    }
    if (String(CONTENT.event_title || '').trim() || String(CONTENT.event_body || '').trim()) {
      cards.push({ tag: 'EVENT · 소식', title: CONTENT.event_title, body: CONTENT.event_body });
    }
    noticeSection.hidden = cards.length === 0;
    noticeGrid.innerHTML = cards.map(function (c) {
      return '<article class="notice-card"><span class="nc-tag">' + esc(c.tag) + '</span>' +
        (String(c.title || '').trim() ? '<h3>' + esc(c.title) + '</h3>' : '') +
        (String(c.body || '').trim() ? '<p>' + esc(c.body) + '</p>' : '') + '</article>';
    }).join('');

  }

  /* ============================================================ GALLERY */
  var CATS = ['전체', '드로잉', '콜라주', '입체 조형', '점토·재료 놀이', '실용 소품', '프로젝트'];

  function svgWrap(label, inner) {
    return '<svg viewBox="0 0 400 500" role="img" aria-label="' + esc(label) + '" preserveAspectRatio="xMidYMid slice">' + inner + '</svg>';
  }
  var SVG = {
    draw: svgWrap('연필과 목탄으로 선을 긋는 분위기의 무드 일러스트',
      '<rect width="400" height="500" fill="#F8F3EB"/>' +
      '<circle cx="292" cy="118" r="62" fill="#E7C98F"/>' +
      '<path d="M58 366 C108 252 158 300 190 212 S282 152 332 250" fill="none" stroke="#24211E" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M70 404 C150 334 200 424 270 324 S342 322 352 382" fill="none" stroke="#B85D3B" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M88 300 C118 322 148 292 170 322" fill="none" stroke="#8C9A82" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M250 212 l46 -26 M262 234 l40 -34 M238 190 l26 -30" stroke="#6B5344" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="110" cy="150" r="8" fill="#B85D3B"/>' +
      '<path d="M118 442 C168 412 230 452 290 422" fill="none" stroke="#C59B43" stroke-width="10" stroke-linecap="round" opacity=".8"/>'),
    collage: svgWrap('찢은 색종이를 겹쳐 붙인 콜라주 무드 일러스트',
      '<rect width="400" height="500" fill="#F4EDE2"/>' +
      '<path d="M0 300 L184 230 L224 500 L0 500 Z" fill="#B85D3B"/>' +
      '<path d="M150 88 L330 48 L362 250 L190 282 Z" fill="#D9C3A5"/>' +
      '<path d="M208 262 L400 220 L400 420 L250 442 Z" fill="#8C9A82" opacity=".88"/>' +
      '<circle cx="118" cy="142" r="56" fill="#C59B43"/>' +
      '<path d="M40 70 l70 -14 l8 44 l-70 14 z" fill="#24211E" opacity=".82"/>' +
      '<path d="M60 380 C120 340 180 420 240 362" stroke="#FAF7F2" stroke-width="6" fill="none" stroke-linecap="round"/>' +
      '<path d="M268 310 l60 -12 M262 336 l48 -10" stroke="#F4EDE2" stroke-width="4" stroke-linecap="round"/>'),
    collage2: svgWrap('질감 종이로 기차를 만든 콜라주 무드 일러스트',
      '<rect width="400" height="500" fill="#F5EFE5"/>' +
      '<rect x="40" y="252" width="130" height="90" rx="6" fill="#B85D3B"/>' +
      '<rect x="180" y="212" width="120" height="130" rx="6" fill="#8C9A82"/>' +
      '<circle cx="80" cy="352" r="26" fill="#24211E"/><circle cx="250" cy="352" r="26" fill="#24211E"/>' +
      '<rect x="300" y="160" width="16" height="110" fill="#6B5344"/>' +
      '<path d="M308 160 l64 24 l-64 28 z" fill="#C59B43"/>' +
      '<path d="M30 100 C90 60 150 120 210 80 S330 70 370 110" stroke="#B85D3B" stroke-width="4" fill="none" stroke-dasharray="2 12" stroke-linecap="round"/>' +
      '<path d="M60 300 h84 M196 262 h80" stroke="#FAF7F2" stroke-width="4" stroke-linecap="round" opacity=".8"/>'),
    cube: svgWrap('종이 상자로 집을 지은 입체 조형 무드 일러스트',
      '<rect width="400" height="500" fill="#F6F0E6"/>' +
      '<circle cx="312" cy="108" r="52" fill="#E2C285"/>' +
      '<path d="M200 120 L340 190 L200 260 L60 190 Z" fill="#D8B99B"/>' +
      '<path d="M60 190 L200 260 L200 432 L60 362 Z" fill="#B88F6E"/>' +
      '<path d="M340 190 L200 260 L200 432 L340 362 Z" fill="#8C6B52"/>' +
      '<path d="M150 302 L150 382 L186 398 L186 318 Z" fill="#EFE2CF"/>' +
      '<path d="M90 250 l62 31 M96 290 l40 20" stroke="#F4EBDF" stroke-width="4" stroke-linecap="round"/>' +
      '<path d="M214 300 l44 18 M214 330 l30 12" stroke="#E3CDB0" stroke-width="4" stroke-linecap="round"/>'),
    mobile: svgWrap('나뭇잎과 색지를 매단 모빌 입체 조형 무드 일러스트',
      '<rect width="400" height="500" fill="#F7F2EA"/>' +
      '<line x1="200" y1="0" x2="200" y2="120" stroke="#6B5344" stroke-width="3"/>' +
      '<path d="M84 120 L316 120" stroke="#6B5344" stroke-width="3"/>' +
      '<line x1="110" y1="120" x2="110" y2="212" stroke="#6B5344" stroke-width="2"/>' +
      '<line x1="200" y1="120" x2="200" y2="262" stroke="#6B5344" stroke-width="2"/>' +
      '<line x1="290" y1="120" x2="290" y2="182" stroke="#6B5344" stroke-width="2"/>' +
      '<ellipse cx="110" cy="250" rx="34" ry="52" fill="#8C9A82" transform="rotate(-18 110 250)"/>' +
      '<ellipse cx="200" cy="318" rx="40" ry="60" fill="#B85D3B" transform="rotate(14 200 318)"/>' +
      '<ellipse cx="290" cy="216" rx="30" ry="46" fill="#C59B43" transform="rotate(24 290 216)"/>' +
      '<ellipse cx="70" cy="390" rx="24" ry="38" fill="#3E594B" transform="rotate(-24 70 390)"/>' +
      '<ellipse cx="326" cy="370" rx="26" ry="40" fill="#D9C3A5" transform="rotate(20 326 370)"/>'),
    clay: svgWrap('점토와 자연물을 만지는 재료 놀이 무드 일러스트',
      '<rect width="400" height="500" fill="#F4EEE4"/>' +
      '<path d="M70 300 C70 220 170 200 210 250 C260 210 340 250 330 330 C322 400 230 420 180 384 C130 430 72 380 70 300 Z" fill="#B88F6E"/>' +
      '<path d="M120 190 C140 140 210 140 226 186 C248 164 280 196 262 232 C230 262 150 252 120 190 Z" fill="#8C9A82"/>' +
      '<circle cx="292" cy="148" r="34" fill="#C59B43"/>' +
      '<path d="M96 150 l36 -22 M110 176 l26 -16 M300 380 l44 -18 M306 404 l36 -14" stroke="#6B5344" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="170" cy="318" r="8" fill="#F4EEE4"/><circle cx="250" cy="320" r="6" fill="#F4EEE4"/>' +
      '<path d="M60 440 C140 420 250 452 344 430" stroke="#3E594B" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="1 10"/>'),
    bag: svgWrap('아이 그림을 담아 만든 에코백 실용 소품 무드 일러스트',
      '<rect width="400" height="500" fill="#F5EFE4"/>' +
      '<path d="M142 210 C142 132 258 132 258 210" fill="none" stroke="#6B5344" stroke-width="10" stroke-linecap="round"/>' +
      '<rect x="92" y="206" width="216" height="222" rx="8" fill="#E9DAC0"/>' +
      '<circle cx="200" cy="308" r="46" fill="#B85D3B"/>' +
      '<path d="M158 342 C186 366 232 360 248 330" fill="none" stroke="#3E594B" stroke-width="12" stroke-linecap="round"/>' +
      '<circle cx="240" cy="266" r="14" fill="#C59B43"/>' +
      '<path d="M118 384 h60 M118 402 h34" stroke="#6B5344" stroke-width="4" stroke-linecap="round"/>'),
    postcard: svgWrap('내 그림으로 만든 엽서와 달력 실용 소품 무드 일러스트',
      '<rect width="400" height="500" fill="#F2ECE1"/>' +
      '<rect x="66" y="112" width="268" height="186" fill="#FAF7F2" stroke="#CDBFAA" stroke-width="2"/>' +
      '<rect x="282" y="130" width="36" height="42" fill="#B85D3B"/>' +
      '<circle cx="140" cy="200" r="34" fill="#C59B43"/>' +
      '<path d="M110 244 C150 210 200 260 252 224" fill="none" stroke="#8C9A82" stroke-width="8" stroke-linecap="round"/>' +
      '<path d="M84 272 h120 M84 284 h80" stroke="#CDBFAA" stroke-width="3" stroke-linecap="round"/>' +
      '<rect x="66" y="326" width="268" height="34" fill="#3E594B"/>' +
      '<g fill="#F2ECE1"><circle cx="96" cy="386" r="9"/><circle cx="146" cy="386" r="9"/><circle cx="196" cy="386" r="9"/><circle cx="246" cy="386" r="9"/><circle cx="296" cy="386" r="9"/><circle cx="96" cy="426" r="9"/><circle cx="146" cy="426" r="9"/><circle cx="196" cy="426" r="9"/><circle cx="246" cy="426" r="9"/></g>' +
      '<circle cx="296" cy="426" r="9" fill="#B85D3B"/>'),
    wall: svgWrap('여러 수업을 이어 완성한 벽화 프로젝트 무드 일러스트',
      '<rect width="400" height="500" fill="#EFE7DA"/>' +
      '<path d="M0 320 C80 250 160 330 240 280 S360 250 400 300 L400 500 L0 500 Z" fill="#8C9A82"/>' +
      '<path d="M0 400 C90 350 180 420 280 370 S380 370 400 390 L400 500 L0 500 Z" fill="#3E594B"/>' +
      '<circle cx="296" cy="120" r="60" fill="#C59B43"/>' +
      '<path d="M48 190 C100 130 150 210 200 150 S300 170 340 120" fill="none" stroke="#B85D3B" stroke-width="14" stroke-linecap="round"/>' +
      '<circle cx="110" cy="300" r="22" fill="#F4EDE2"/><circle cx="220" cy="320" r="14" fill="#B85D3B"/><circle cx="320" cy="290" r="18" fill="#F4EDE2"/>' +
      '<path d="M60 452 h60 M60 466 h36" stroke="#F4EDE2" stroke-width="4" stroke-linecap="round"/>')
  };

  var GALLERY = [
    { cat: '드로잉', title: '리듬 선 긋기', sub: '브랜드 무드 예시', img: 'assets/process-gouache.png', alt: '따뜻한 흙빛과 세이지색의 붓질 선을 표현한 무드 이미지' },
    { cat: '드로잉', title: '연필과 목탄 이야기', sub: '브랜드 무드 예시', svg: 'draw' },
    { cat: '콜라주', title: '찢어 붙인 종이 풍경', sub: '브랜드 무드 예시', svg: 'collage' },
    { cat: '콜라주', title: '질감 종이 기차', sub: '브랜드 무드 예시', svg: 'collage2' },
    { cat: '입체 조형', title: '종이 상자 집', sub: '브랜드 무드 예시', svg: 'cube' },
    { cat: '입체 조형', title: '나뭇잎 모빌', sub: '브랜드 무드 예시', svg: 'mobile' },
    { cat: '점토·재료 놀이', title: '열두 가지 색의 팔레트', sub: '브랜드 무드 예시', img: 'assets/materials-palette.png', alt: '물감 팔레트와 색종이, 붓을 표현한 무드 이미지' },
    { cat: '점토·재료 놀이', title: '흙과 자연물 놀이', sub: '브랜드 무드 예시', svg: 'clay' },
    { cat: '실용 소품', title: '내가 만든 에코백', sub: '브랜드 무드 예시', svg: 'bag' },
    { cat: '실용 소품', title: '작품 엽서 달력', sub: '브랜드 무드 예시', svg: 'postcard' },
    { cat: '프로젝트', title: '작업실의 오후', sub: '브랜드 무드 예시', img: 'assets/hero-atelier.png', alt: '자연광이 드는 작업실의 색과 재료를 표현한 무드 이미지' },
    { cat: '프로젝트', title: '여러 수업을 이어 만든 벽화', sub: '브랜드 무드 예시', svg: 'wall' }
  ];

  function renderGalleryFilter() {
    var bar = $('#galleryFilter');
    bar.innerHTML = CATS.map(function (c) {
      return '<button type="button" class="fchip" data-cat="' + esc(c) + '" aria-pressed="' + (c === activeGalleryCat ? 'true' : 'false') + '">' + esc(c) + '</button>';
    }).join('');
  }
  function renderGallery() {
    var grid = $('#galleryGrid');
    var list = GALLERY.filter(function (g) { return activeGalleryCat === '전체' || g.cat === activeGalleryCat; });
    grid.innerHTML = list.map(function (g) {
      var art = g.img
        ? '<img src="' + esc(g.img) + '" alt="' + esc(g.alt || g.title) + '" loading="lazy">'
        : (SVG[g.svg] || '');
      return '<figure class="g-card" data-cat="' + esc(g.cat) + '">' +
        '<div class="g-art">' + art + '</div>' +
        '<figcaption class="g-cap"><span class="g-cat">' + esc(g.cat) + '</span>' +
        '<span class="g-title">' + esc(g.title) + '</span>' +
        '<span class="g-sub">' + esc(g.sub) + '</span></figcaption></figure>';
    }).join('');
    $('#galleryEmpty').hidden = list.length > 0;
  }
  $('#galleryFilter').addEventListener('click', function (e) {
    var btn = e.target.closest('.fchip');
    if (!btn) return;
    activeGalleryCat = btn.dataset.cat || '전체';
    renderGalleryFilter();
    renderGallery();
  });

  /* ============================================================ JOURNAL */
  var ARTICLES = [
    {
      id: 'a1', tag: '연령별 미술 활동', read: '약 4분',
      title: '5~7세에게 필요한 건 ‘잘 그리기’가 아니라 재료를 만지는 시간',
      excerpt: '손끝으로 세상을 읽기 시작하는 5~7세. 이 시기 미술 활동의 목표는 예쁜 결과물이 아니라, 재료를 만지고 내가 만들었다는 감각을 쌓는 일입니다.',
      body:
        '<p class="lede">5~7세는 손끝으로 세상을 읽기 시작하는 시기입니다. 이 시기의 미술 활동은 예쁜 결과물을 만드는 데 있지 않습니다. 재료를 만지고, 색이 섞이는 걸 보고, 내가 손으로 무언가를 만들어 냈다는 감각을 쌓는 데 있습니다.</p>' +
        '<p>이 나이의 아이들에게는 아직 “잘 그리는 방법”이 필요하지 않습니다. 오히려 종이를 찢어 보고, 점토를 주무르고, 물감이 번지는 걸 지켜보는 경험이 손의 작은 근육과 눈-손 협응을 자라게 합니다. 나중에 연필을 오래 쥐는 힘도 이런 경험 위에 서 있습니다.</p>' +
        '<h3>5~7세 미술 활동에서 살펴볼 세 가지</h3>' +
        '<ul>' +
        '<li><b>재료의 다양함</b> — 크레파스 한 가지보다, 종이·천·점토·자연물 등 질감이 다른 재료를 여러 번 만져 보게 해 주세요.</li>' +
        '<li><b>선택의 경험</b> — “무슨 색 쓸래?”처럼 작은 선택을 아이에게 넘겨 주세요. 고르고 결정하는 경험이 표현의 자신감이 됩니다.</li>' +
        '<li><b>끝까지 해 보는 시간</b> — 40분 안팎의 짧은 집중이면 충분합니다. 결과가 마음에 들지 않아도, 다시 붙이고 바꿔 보는 과정을 지켜봐 주세요.</li>' +
        '</ul>' +
        '<h3>부모님이 집에서 해 줄 수 있는 것</h3>' +
        '<p>아이 그림 앞에서 “이게 뭐야?”보다 “여기 이 부분은 어떤 색이야?”라고 물어보세요. 아이는 자기 그림을 설명하는 동안 생각을 한 번 더 정리하게 됩니다. 그리고 완성된 그림은 아이가 보는 곳에 잠시 붙여 두는 것만으로도 충분한 칭찬이 됩니다.</p>' +
        '<p class="a-note">이 글은 일반적인 아동 발달과 미술 교육에 관한 안내이며, 의학적 진단이나 치료를 대신하지 않습니다. 아이마다 발달 속도는 다릅니다.</p>'
    },
    {
      id: 'a2', tag: '운필 기초 체력', read: '약 3분',
      title: '연필을 오래 쥐는 힘은 어디서 올까요 — 운필 기초 체력 이야기',
      excerpt: '글씨를 예쁘게 쓰기 전에 필요한 건 손의 힘과 눈-손 협응입니다. 가위질, 찢기, 점토, 붓질이 그 바탕을 만듭니다.',
      body:
        '<p class="lede">초등학교에 들어가면 아이는 연필을 들고 오랜 시간 앉아 있어야 합니다. 그때 필요한 힘은 “글씨 연습”을 반복하기 전에, 손을 다양하게 써 본 경험에서 먼저 자랍니다.</p>' +
        '<p>연필을 편하게 쥐고 오래 쓰려면 손가락의 작은 근육, 손목의 조절, 눈으로 보고 손을 맞추는 협응이 함께 필요합니다. 이 힘은 문제집보다 재료를 만지는 시간에서 자연스럽게 길러집니다.</p>' +
        '<h3>손을 쓰는 여러 가지 방법</h3>' +
        '<ul>' +
        '<li><b>찢고 오리기</b> — 종이를 손으로 찢고, 안전가위로 오리는 동작은 손가락 힘과 양손 협응을 씁니다.</li>' +
        '<li><b>주무르고 뭉치기</b> — 점토나 반죽을 주무르고 작은 조각을 붙이는 놀이는 손바닥과 손가락을 함께 씁니다.</li>' +
        '<li><b>칠하고 긋기</b> — 굵은 붓, 크레파스, 파스텔로 큰 동작으로 칠하다 보면 손목을 부드럽게 조절하는 법을 익힙니다.</li>' +
        '</ul>' +
        '<h3>연필 잡기 전에 확인해 주세요</h3>' +
        '<p>아이마다 손의 힘이 자라는 속도는 다릅니다. 연필을 일찍 잡게 하기보다, 손을 충분히 써 본 뒤 자연스럽게 연필로 넘어가는 편이 오히려 편안합니다. 아이가 손을 쓰는 활동을 싫어하면 그날은 다른 재료로 바꿔 주세요. 끝까지 해내는 경험이 쌓여야 다음 시도도 즐거워집니다.</p>' +
        '<p class="a-note">이 글은 일반적인 미술 활동 안내이며, 발달 지연이나 쓰기 어려움이 걱정될 때는 전문가와 상담하시길 권합니다.</p>'
    },
    {
      id: 'a3', tag: '창작 교육', read: '약 3분',
      title: '‘예쁘다’ 대신 오늘의 그림을 어떻게 말해줄까요',
      excerpt: '아이 그림 앞에서 어떤 말을 걸어야 할까요. 결과를 평가하지 않으면서도 아이가 자기 이야기를 꺼내게 하는 대화법을 정리했습니다.',
      body:
        '<p class="lede">아이 그림을 보고 “예쁘다”, “잘 그렸다”고 말해 주는 건 자연스러운 일입니다. 다만 그 말이 반복되면 아이는 ‘예쁜 그림’을 그려야 칭찬받는다고 느낄 수 있습니다. 조금만 다르게 말을 걸어 보세요.</p>' +
        '<h3>결과 대신 눈에 보이는 것을 말해 주기</h3>' +
        '<p>“여기 하늘에 보라색을 많이 칠했네.”, “이 부분은 동그라미가 계속 이어져 있구나.”처럼 아이가 실제로 한 일을 구체적으로 말해 주세요. 평가가 아니라 관심의 표현입니다. 아이는 어른이 자기 그림을 자세히 보았다는 것만으로도 “내가 한 게 의미 있구나”를 느낍니다.</p>' +
        '<h3>질문은 작고 열려 있게</h3>' +
        '<ul>' +
        '<li>“이건 무엇을 닮았어?” — 아이가 자기 해석을 말하게 합니다.</li>' +
        '<li>“여기에 또 무엇이 있으면 좋을까?” — 다음 생각을 여는 질문입니다.</li>' +
        '<li>“만들면서 어떤 부분이 제일 재미있었어?” — 과정에 관심을 보입니다.</li>' +
        '</ul>' +
        '<h3>피하면 좋은 말</h3>' +
        '<p>“이건 너무 어렵잖아”, “친구는 이렇게 그렸는데”처럼 결과나 다른 아이와 비교하는 말은 삼가 주세요. 유아 대상 평가·비교를 지양하는 것은 법령의 취지이기도 하지만, 무엇보다 아이가 그림을 통해 자기 생각을 편하게 꺼내는 데 도움이 됩니다.</p>' +
        '<p>아이 그림은 잘하고 못하고를 가르는 시험이 아니라, 오늘의 아이를 보여 주는 창입니다. 그 창 앞에서 무엇을 물어볼지 천천히 생각해 보세요.</p>'
    },
    {
      id: 'a4', tag: '미술 재료 이야기', read: '약 3분',
      title: '아끼지 않는 재료가 만드는 경험의 차이',
      excerpt: '재료가 넉넉하면 아이의 시도도 넉넉해집니다. 비싼 재료보다 다양한 질감과 충분한 양이 중요한 이유.',
      body:
        '<p class="lede">아이들이 그림을 그리다 멈추는 순간이 있습니다. “아까워서 못 쓰겠어요”라는 말이 나오는 순간입니다. 재료를 아끼게 되면, 아이는 시도하기 전에 먼저 망설이게 됩니다.</p>' +
        '<p>미술 활동에서 중요한 것은 비싼 재료가 아니라, 아이가 여러 번 다시 시도할 수 있을 만큼의 양과 다양한 질감입니다. 손에 묻는 물감, 미끄러운 천, 거친 한지, 무거운 점토 — 재료마다 손에 닿는 감각이 다르고, 그 감각이 아이의 표현을 넓혀 줍니다.</p>' +
        '<h3>재료를 고를 때 살펴볼 것</h3>' +
        '<ul>' +
        '<li><b>질감의 다양함</b> — 매끈한 것, 거친 것, 부드러운 것, 단단한 것을 골고루.</li>' +
        '<li><b>충분한 양</b> — 한 번 쓰고 끝이 아니라, 다시 붙이고 덧칠할 수 있는 만큼.</li>' +
        '<li><b>안전함</b> — 아이가 입에 가져갈 수 있는 나이에는 안전한 재료를 고르고, 가위는 안전가위를 씁니다.</li>' +
        '<li><b>집에서 구하기 어려운 것</b> — 자연물, 재활용 재료, 천처럼 집에 흔히 있는 것도 훌륭한 재료가 됩니다.</li>' +
        '</ul>' +
        '<p>아틀리에 본은 그날의 주제에 맞춰 준비된 재료를 가져가고, 아이가 그 재료를 충분히 만져 보는 시간을 먼저 둡니다. 재료가 넉넉하면 아이의 시도도 넉넉해집니다.</p>'
    },
    {
      id: 'a5', tag: 'AI 시대', read: '약 4분',
      title: 'AI가 그림을 대신 그려도, 아이의 생각은 대신 그려지지 않습니다',
      excerpt: '이미지는 1초면 만들어집니다. 그러나 무엇을 왜 어떻게 그릴지 정하는 힘은 손으로 해 본 시간에서 자랍니다.',
      body:
        '<p class="lede">이제는 글로 적으면 1초 만에 그림이 나옵니다. 그렇다면 아이에게 왜 손으로 그리는 시간이 필요할까요? 답은 ‘그려 주는 일’과 ‘무엇을 그릴지 정하는 일’이 다르다는 데 있습니다.</p>' +
        '<p>세계경제포럼의 《Future of Jobs Report 2025》는 2025~2030년 가장 빠르게 줄어드는 직군 중 하나로 그래픽 디자이너를 꼽으면서도, 창의적 사고를 기업이 꼽는 핵심 역량 4위이자 앞으로 중요도가 가장 빠르게 오르는 역량 4위로 꼽았습니다. 이미지를 만드는 일은 도구가 대신하더라도, 무엇을 만들지 정하고 왜 그것이 필요한지 생각하는 일은 사람의 몫으로 남습니다.</p>' +
        '<h3>손으로 그리는 시간이 주는 것</h3>' +
        '<p>손으로 그리는 동안 아이는 관찰하고, 상상하고, 선택하고, 다시 시도합니다. 하버드 Project Zero의 《Studio Thinking》은 미술 수업에서 길러지는 사고 습관으로 실패를 재료 삼아 다시 시도하는 힘(Stretch &amp; Explore)과 내 작업을 스스로 설명하는 힘(Reflect)을 꼽았습니다. 이 두 가지는 AI가 대신해 줄 수 없는 것입니다.</p>' +
        '<p>노르웨이과학기술대(NTNU)의 연구(2024)에서는 성인 36명을 대상으로 펜으로 쓰기와 키보드 타이핑을 비교했을 때, 펜을 쥐고 손을 정교하게 조절할 때만 뇌의 연결망이 더 넓게 활성화되는 것이 관찰되었습니다. 성인 대상의 쓰기 실험이라는 범위를 넘어 해석해서는 안 되지만, 손을 정교하게 제어하는 경험 자체가 의미 있다는 점은 분명해 보입니다.</p>' +
        '<h3>아틀리에 본의 생각</h3>' +
        '<p>수업 시간에는 화면을 보여주지 않습니다. AI는 아이를 평가하는 도구가 아니라, 선생님이 남긴 관찰 메모를 부모님께 전할 문장으로 정리하는 기록 보조 도구로만 씁니다. 그리고 아이의 얼굴 사진은 외부 AI로 보내지 않습니다.</p>' +
        '<p class="a-note">연구 결과는 손 작업과 예술 교육 전반을 다룬 것이며, 아틀리에 본 수업의 효과를 직접 측정한 결과가 아닙니다. 자세한 출처와 범위는 BRAND 페이지에서 확인하실 수 있습니다.</p>'
    },
    {
      id: 'a6', tag: '연구 읽기', read: '약 4분',
      title: '연구가 말해 주는 것, 말해 주지 않는 것',
      excerpt: '미술교육을 둘러싼 연구 네 가지를 정확히 읽는 법. 연구가 뒷받침하는 범위와 교육 경험을 구분합니다.',
      body:
        '<p class="lede">“미술이 아이를 똑똑하게 만든다”는 말은 어딘가 과장되어 있습니다. 연구는 그보다 조금 더 조심스럽고, 그렇기 때문에 더 믿을 만합니다.</p>' +
        '<h3>1. 손글씨와 뇌 연결성 (Van der Weel &amp; Van der Meer, 2024)</h3>' +
        '<p>성인 36명의 머리에 256개 센서를 붙여, 디지털 펜으로 쓰기와 키보드 타이핑을 비교한 연구입니다. 펜으로 쓸 때만 두정엽·중심엽 사이의 세타·알파 연결이 넓게 나타났습니다. 대상은 성인이었고, ‘쓰기’와 ‘타이핑’을 비교한 실험입니다. 아동의 그림 그리기 효과를 측정한 연구가 아닙니다.</p>' +
        '<h3>2. Studio Thinking (Harvard Project Zero, 2007/2013)</h3>' +
        '<p>미술 수업 현장을 관찰해 여덟 가지 사고 습관을 정리한 질적 연구입니다. 기법 숙달, 몰입과 끈기, 시각화, 자기표현, 정밀 관찰, 성찰, 실험과 실패 활용, 미술 세계의 이해가 그것입니다. 수업에서 무엇을 길러 줄 수 있는지에 대한 언어를 주지만, 성적 향상을 수치로 증명한 연구는 아닙니다.</p>' +
        '<h3>3. Future of Jobs Report 2025 (WEF)</h3>' +
        '<p>55개 경제권, 1,000개 이상 기업을 대상으로 한 설문 조사입니다. 창의적 사고를 2025년 핵심 역량 4위, 중요도가 가장 빠르게 오르는 역량 4위로 꼽았습니다. 노동 시장의 전망이지, 아이의 개인적 성장을 예측하는 자료는 아닙니다.</p>' +
        '<h3>4. 휴스턴 예술 교육 연구 (Brookings, 2019)</h3>' +
        '<p>휴스턴의 42개 초·중학교 10,548명을 무작위로 나눠 예술 교육을 확대한 무작위 대조 실험입니다. 표준화 글쓰기 성취 +0.13 표준편차, 타인에 대한 공감 +0.08 표준편차, 문제 행동 3.6%포인트 감소가 보고되었습니다. 여러 예술 분야를 아우른 결과이며, 미술 한 과목만의 효과는 아닙니다.</p>' +
        '<h3>그래서 아틀리에 본은 이렇게 말합니다</h3>' +
        '<p>미술 교육이 지능이나 학업 성취를 보장한다고 말하지 않겠습니다. 의학적·발달적 효과를 과장하지도 않겠습니다. 대신 이 네 연구가 보여 주는 범위 안에서, 손으로 관찰하고 상상하고 표현하는 시간이 아이에게 의미 있는 경험이 될 수 있다고 믿습니다.</p>' +
        '<p class="a-note">각 연구의 원문 출처와 링크는 BRAND 페이지에 정리되어 있습니다.</p>'
    }
  ];

  function renderJournal() {
    var list = $('#journalList');
    list.innerHTML = ARTICLES.map(function (a) {
      return '<button type="button" class="j-item" data-article="' + a.id + '">' +
        '<span class="j-meta"><span class="j-tag">' + esc(a.tag) + '</span><span>' + esc(a.read) + '</span></span>' +
        '<span class="j-title">' + esc(a.title) + '</span>' +
        '<span class="j-excerpt">' + esc(a.excerpt) + '</span>' +
        '<span class="j-more">전문 읽기 →</span>' +
        '</button>';
    }).join('');
  }
  function openArticle(id) {
    var a = ARTICLES.filter(function (x) { return x.id === id; })[0];
    if (!a) return;
    openModal(
      '<article class="article" data-article-id="' + a.id + '">' +
      '<div class="a-meta"><span class="j-tag">' + esc(a.tag) + '</span><span>' + esc(a.read) + '</span><span>아틀리에 본 저널</span></div>' +
      '<h2 id="modalHeading">' + esc(a.title) + '</h2>' +
      a.body +
      '<button type="button" class="btn btn-line btn-sm a-back" data-close-modal>목록으로 돌아가기</button>' +
      '</article>'
    );
  }
  $('#journalList').addEventListener('click', function (e) {
    var btn = e.target.closest('.j-item');
    if (btn) openArticle(btn.dataset.article);
  });

  /* ============================================================ POLICY MODAL */
  function openPolicy(kind) {
    if (kind !== 'privacy') return;
    openModal(
      '<div class="policy">' +
      '<h2 id="modalHeading">개인정보 처리방침</h2>' +
      '<span class="p-updated">초안 · 2026.12.16 기준 · 정식 오픈 전 법률 검토 및 확정본 게시 예정</span>' +
      '<p>아틀리에 본(Atelier VON)은 아동을 대상으로 하는 교육 서비스입니다. 보호자님께서 상담 신청을 통해 남겨 주신 정보와, 앞으로 수업 과정에서 다루게 될 아이의 기록을 소중하게 생각하며 다음과 같이 안내드립니다.</p>' +
      '<h3>1. 상담 신청 시 수집하는 항목</h3>' +
      '<p>보호자 성함, 연락처, 자녀 연령, 거주 지역, 관심 과정, 문의 내용(선택 입력), 그리고 문의가 들어온 페이지와 경로(유입 페이지·유입 경로)입니다. 이 홈페이지는 별도의 분석 도구나 추적 쿠키를 사용하지 않습니다.</p>' +
      '<h3>2. 수집·이용 목적</h3>' +
      '<p>상담 응대, 상세 수강료 및 방문 가능 일정 안내, 체험수업 일정 조율, 방문 가능 지역 확인을 위해서만 사용합니다. 그 밖의 목적으로는 사용하지 않습니다.</p>' +
      '<h3>3. 보유 및 이용 기간</h3>' +
      '<p>상담 및 체험수업 안내 목적이 끝난 뒤 6개월 이내에 파기합니다. 보호자님께서 삭제를 요청하시면 지체 없이 파기하며, 관련 법령에 따라 일정 기간 보존이 필요한 경우에는 해당 기간 동안 분리 보관합니다.</p>' +
      '<h3>4. 제3자 제공 및 처리 위탁</h3>' +
      '<p>상담 신청 정보를 제3자에게 판매하거나 제공하지 않습니다. 홈페이지의 상담 신청 접수에는 Google Forms(Google LLC)를 이용하며, 입력하신 상담 내용은 운영자의 Google 계정에 보관됩니다. 외부 서비스를 이용해 처리를 맡기는 경우에는 사전에 고지하고 필요한 범위의 동의를 받습니다.</p>' +
      '<h3>5. 마케팅 정보 수신 동의(선택)</h3>' +
      '<p>이벤트·소식 안내를 위한 마케팅 정보 수신은 <b>별도의 선택 동의</b>입니다. 동의하지 않으셔도 상담과 체험수업 안내에는 아무런 제한이나 불이익이 없으며, 동의는 언제든지 철회할 수 있습니다.</p>' +
      '<h3>6. 아동의 작품·사진과 외부 AI 활용</h3>' +
      '<ul>' +
      '<li>아이의 작품 사진, 창작 기록, 동화·캐릭터 아카이브는 <b>정식 등록 후 보호자님의 별도 서면 동의를 받은 경우에만</b> 제공·활용합니다.</li>' +
      '<li><b>아이의 얼굴이 나온 사진은 외부 AI로 전송하지 않습니다.</b> 작품과 손 작업 사진만 활용합니다.</li>' +
      '<li>기록 정리에 외부 AI를 사용하는 경우에는 전송되는 항목과 보관 기간을 가입서에 적어 알리고 동의를 받습니다.</li>' +
      '<li>작품 사진을 홈페이지 갤러리 등에 게시하는 것은 <b>별도의 동의</b>를 받은 경우에만 하며, 동의를 거부하셔도 수업에는 아무런 불이익이 없습니다.</li>' +
      '<li>체험수업 단계에서는 오늘의 활동 내용과 다음 수업 제안만 간단히 전달하며, 창작 관찰 스토리·동화 아카이브는 제공하지 않습니다.</li>' +
      '</ul>' +
      '<h3>7. 보호자님의 권리와 행사 방법</h3>' +
      '<p>보호자님은 언제든지 개인정보의 열람, 정정, 삭제, 처리 정지, 동의 철회를 요청하실 수 있습니다. 상담 과정에서 안내받은 연락처로 요청하시면 지체 없이 처리합니다. 작품 사진과 기록의 사본도 요청하실 수 있으며, 기록은 보호자님의 것입니다.</p>' +
      '<h3>8. 안전성 확보 조치 (현재 상태)</h3>' +
      '<p>접수된 상담 내역은 운영자의 Google 계정에만 보관되며, 공개 홈페이지에는 상담 내역이 전혀 표시되지 않습니다. 정식 운영 전에는 접근 권한 관리, 전송·보관 구간 암호화, 접속 기록 관리 등 추가 조치를 갖추고 정식 처리방침을 게시할 예정입니다.</p>' +
      '<h3>9. 안내 문구</h3>' +
      '<p>이 문서는 정식 오픈 전 운영을 위한 초안이며, 정식 운영 형태(사업자 정보, 실제 보관 기간, 처리 위탁 여부 등)가 확정되면 개인정보보호법 등 관련 법령을 검토한 정식 처리방침으로 교체합니다. 대표 연락처와 사업자 정보는 정식 오픈 시 게시합니다.</p>' +
      '<div class="p-box">개인정보 관련 요청 · 문의: 상담 과정에서 안내받은 대표 연락처로 접수해 주세요. (정식 오픈 시 게시)</div>' +
      '<button type="button" class="btn btn-line btn-sm" data-close-modal style="justify-self:start">닫기</button>' +
      '</div>'
    );
  }

  /* ============================================================ GOOGLE FORM (상담 접수 저장소) */
  // 아틀리에 본 홈페이지 전용 Google Form — 응답은 승완님 Google 계정에 저장됩니다.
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

  function makeRef() {
    var d = new Date();
    function p(n) { return n < 10 ? '0' + n : '' + n; }
    var ymd = d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate());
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

  /* ============================================================ CONTACT FORM */
  var form = $('#inquiryForm'), formCard = $('#formCard'), receipt = $('#receipt');
  var formAlert = $('#formAlert'), btnSubmit = $('#btnSubmit'), btnNew = $('#btnNewInquiry');
  var fName = $('#f-name'), fPhone = $('#f-phone'), fAge = $('#f-age'), fRegion = $('#f-region'), fProgram = $('#f-program'), fMessage = $('#f-message'), fPrivacy = $('#f-privacy'), fMarketing = $('#f-marketing');

  function phoneDigits(v) { return String(v || '').replace(/\D/g, ''); }
  fPhone.addEventListener('input', function () {
    var d = phoneDigits(fPhone.value);
    if (d.length > 11) d = d.slice(0, 11);
    var out = d;
    if (d.length > 7) {
      if (d.length === 10) out = d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6);
      else out = d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
    } else if (d.length > 3) {
      out = d.slice(0, 3) + '-' + d.slice(3);
    }
    if (fPhone.value !== out) fPhone.value = out;
  });

  function clearErrors() {
    $$('#inquiryForm .field').forEach(function (el) { el.classList.remove('invalid'); });
    $$('#inquiryForm .check').forEach(function (el) { el.classList.remove('invalid'); });
    $$('#inquiryForm .field-err').forEach(function (el) { el.textContent = ''; el.style.display = ''; });
    formAlert.hidden = true;
    formAlert.className = 'form-alert';
    formAlert.innerHTML = '';
  }
  function setError(field, msg) {
    if (field === 'privacy_consent') {
      var chk = $('#inquiryForm .check[data-field="privacy_consent"]');
      if (chk) chk.classList.add('invalid');
    } else {
      var wrap = $('#inquiryForm .field[data-field="' + field + '"]');
      if (wrap) wrap.classList.add('invalid');
    }
    var errEl = $('#inquiryForm [data-err="' + field + '"]');
    if (errEl) {
      errEl.textContent = msg;
      if (field === 'privacy_consent') errEl.style.display = msg ? 'block' : '';
    }
  }
  function showAlert(html, isErr) {
    formAlert.innerHTML = html;
    formAlert.className = 'form-alert' + (isErr ? ' err' : '');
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

    if (!fAge.value) errors.child_age = '자녀 연령을 선택해 주세요.';
    var region = fRegion.value.trim();
    if (region.length < 2) errors.region = '거주 지역을 입력해 주세요. 예: 천안 불당동';
    else if (region.length > 60) errors.region = '거주 지역은 60자 이내로 입력해 주세요.';
    if (!fProgram.value) errors.program = '관심 과정을 선택해 주세요.';
    if (!fPrivacy.checked) errors.privacy_consent = '개인정보 수집·이용 동의는 필수입니다.';
    return errors;
  }

  function showReceipt(data) {
    $('#receiptRef').textContent = data.ref || '';
    var rows = [];
    if (data.guardian_name) rows.push(['보호자 성함', data.guardian_name]);
    if (data.child_age) rows.push(['자녀 연령', data.child_age]);
    if (data.program) rows.push(['관심 과정', data.program]);
    if (data.region) rows.push(['거주 지역', data.region]);
    $('#receiptDetail').innerHTML = rows.map(function (r) {
      return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>';
    }).join('');
    form.hidden = true;
    receipt.hidden = false;
    receipt.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  function resetToForm(clearFields) {
    receipt.hidden = true;
    form.hidden = false;
    if (clearFields) {
      form.reset();
      clearErrors();
    }
  }
  btnNew.addEventListener('click', function () {
    resetToForm(true);
    if (formProgram) { setProgram(formProgram); formProgram = ''; }
    fName.focus();
  });
  function setProgram(p) {
    if (!p) return;
    var opt = $$('#f-program option').filter(function (o) { return o.value === p; })[0];
    if (opt) fProgram.value = p;
  }

  function getUtm() {
    var params = new URLSearchParams(location.search || '');
    var u = params.get('utm_source') || params.get('utm_medium') || '';
    if (u) return u.slice(0, 60);
    try { if (document.referrer) return 'referral'; } catch (e) {}
    return 'direct';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (submitting) return;
    clearErrors();
    var errors = collectErrors();
    var keys = Object.keys(errors);
    if (keys.length) {
      keys.forEach(function (k) { setError(k, errors[k]); });
      showAlert('입력하지 않았거나 형식이 맞지 않는 항목이 있습니다. 표시된 부분을 확인해 주세요.', true);
      var firstWrap = $('#inquiryForm .invalid');
      if (firstWrap) {
        var fieldEl = firstWrap.querySelector('input,select,textarea');
        if (fieldEl) fieldEl.focus();
        firstWrap.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    var digits = phoneDigits(fPhone.value);
    var payload = {
      guardian_name: fName.value.trim(),
      phone: fPhone.value.trim(),
      child_age: fAge.value,
      region: fRegion.value.trim(),
      program: fProgram.value,
      message: fMessage.value.trim(),
      privacy_consent: fPrivacy.checked === true,
      marketing_consent: fMarketing.checked === true,
      source_page: formSource,
      source_path: formOrigin,
      utm_source: getUtm()
    };

    // 같은 사람이 짧은 시간 안에 같은 문의를 두 번 보내는 것을 화면에서도 막습니다.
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
    var oldLabel = btnSubmit.textContent;
    btnSubmit.textContent = '접수 중…';

    fetch(GF_FORM_ACTION, {
      method: 'POST',
      mode: 'no-cors',
      body: params
    }).then(function () {
      var rec = {
        ts: Date.now(), phone: digits, program: payload.program, ref: ref,
        guardian_name: payload.guardian_name, child_age: payload.child_age, region: payload.region
      };
      try { sessionStorage.setItem('av_last_submission', JSON.stringify(rec)); } catch (err) {}
      showReceipt(rec);
    }).catch(function () {
      showAlert('지금은 접수 서버에 연결할 수 없습니다. 잠시 후 다시 시도해 주세요. 작성하신 내용은 화면에 그대로 남아 있습니다.', true);
    }).then(function () {
      submitting = false;
      btnSubmit.disabled = false;
      btnSubmit.textContent = oldLabel;
    });
  });

  // 입력을 고치면 해당 항목의 오류 표시를 지웁니다.
  ['f-name', 'f-phone', 'f-age', 'f-region', 'f-program', 'f-message', 'f-privacy'].forEach(function (id) {
    var el = document.getElementById(id);
    if (!el) return;
    var ev = (el.tagName === 'SELECT' || el.type === 'checkbox') ? 'change' : 'input';
    el.addEventListener(ev, function () {
      var map = { 'f-name': 'guardian_name', 'f-phone': 'phone', 'f-age': 'child_age', 'f-region': 'region', 'f-program': 'program', 'f-message': 'message', 'f-privacy': 'privacy_consent' };
      var field = map[id];
      if (field === 'privacy_consent') {
        var chk = $('#inquiryForm .check[data-field="privacy_consent"]');
        if (chk && el.checked) chk.classList.remove('invalid');
      } else {
        var wrap = $('#inquiryForm .field[data-field="' + field + '"]');
        if (wrap) wrap.classList.remove('invalid');
      }
      var errEl = $('#inquiryForm [data-err="' + field + '"]');
      if (errEl) { errEl.textContent = ''; errEl.style.display = ''; }
    });
  });

  /* ============================================================ GLOBAL CLICK DELEGATION */
  document.addEventListener('click', function (e) {
    var closeEl = e.target.closest('[data-close-modal]');
    if (closeEl) { closeModal(); return; }

    var policyEl = e.target.closest('[data-policy]');
    if (policyEl) { e.preventDefault(); openPolicy(policyEl.dataset.policy); return; }

    var goEl = e.target.closest('[data-go]');
    if (goEl) {
      var href = goEl.getAttribute && goEl.getAttribute('href');
      if (goEl.tagName === 'A' && href && href.indexOf('#') !== 0) return; // 외부 링크는 그대로
      e.preventDefault();
      var target = goEl.dataset.go;
      if (target === 'contact') {
        if (goEl.dataset.source) {
          formSource = goEl.dataset.source;
          formOrigin = location.hash || '#home';
        }
        if (goEl.dataset.program) {
          formProgram = goEl.dataset.program;
          resetToForm(false);
          setProgram(formProgram);
        }
      }
      var fromMobile = goEl.id === 'mobileCta';
      navigate(target);
      if (goEl.dataset.stage) {
        setTimeout(function () {
          var el = document.getElementById(goEl.dataset.stage);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 90);
      }
      if (fromMobile && target === 'contact') {
        setTimeout(function () {
          if (!form.hidden) {
            formCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
            fName.focus({ preventScroll: true });
          } else {
            receipt.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 90);
      }
      return;
    }

    var navEl = e.target.closest('a[data-nav]');
    if (navEl) {
      var name = navEl.dataset.nav;
      if (location.hash === '#' + name) {
        e.preventDefault();
        showPage(name);
      }
      // 다른 해시는 기본 동작(hashchange)으로 이동합니다.
    }
  });

  /* ============================================================ INIT */
  applyContent();
  renderGalleryFilter();
  renderGallery();
  renderJournal();
  showPage(currentRoute(), { keepScroll: true });

  // 다른 탭에서 돌아와도 기본 콘텐츠는 그대로 유지됩니다.
})();
