/* =========================================================================
   THINK ART LAB — counsel.js (v12 · 2026-12-22 · 변경 없음, 버전 주석만 갱신 · v11 2026-12-21 · v10 2026-12-21)
   체험수업 후 학부모 상담·등록 안내 (counsel.html)
   - 1단계: 관찰·프로필 체크 → localStorage 자동 저장 / 초기화
   - 2단계: 10장 슬라이드 덱 (좌우 키 · 스와이프 · 이전/다음 · 목차 점프 · 진행률)
   ========================================================================= */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var STORE_KEY = 'tal_counsel_v1';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
    });
  }
  /* 받침 유무에 따라 조사 선택 (은/는) */
  function josa(word, withBatchim, withoutBatchim) {
    if (!word) return withoutBatchim;
    var c = word.charCodeAt(word.length - 1);
    if (c >= 0xAC00 && c <= 0xD7A3) return ((c - 0xAC00) % 28 !== 0) ? withBatchim : withoutBatchim;
    return withoutBatchim;
  }

  /* ────────────────────────────── 데이터 ────────────────────────────── */
  var AGES = {
    a: {
      key: 'a', label: '5–7세', min: 40, minText: '40', time: '40분', tag: '40분 · 오감 탐색',
      goal: '재료를 만지고 색과 형태를 발견하며 ‘내가 만들었다’는 성취감을 쌓습니다. 손끝의 감각을 먼저 열어 두고, 무엇을 만들지 아이가 고릅니다.',
      act: '내가 좋아하는 것들로 만드는 작은 섬',
      chips: [['크레파스·마커', '#E08A4C'], ['물감', '#5B8FB5'], ['점토', '#B96A4E'], ['색종이', '#8FA57E'], ['자연물', '#7C8A4C']]
    },
    b: {
      key: 'b', label: '8–9세 · 초1–2', min: 50, minText: '50', time: '50분', tag: '50분 · 표현의 자신감',
      goal: '8~9세(초1~2)는 떠오른 생각을 한 장면으로 구성하고, 질문하고 연결하며 자기 표현을 자신 있게 펼칩니다. 여섯 가지 생각 흐름을 오가며 재료와 구도를 스스로 고릅니다.',
      act: '주말에 있었던 일 한 장면 · 좋아하는 물건 관찰하기',
      chips: [['수채화·아크릴', '#5B8FB5'], ['색연필', '#C9A24B'], ['오일파스텔', '#9A6FA0'], ['콜라주', '#8FA57E'], ['소묘 연필', '#4C4F48']]
    },
    c: {
      key: 'c', label: '초3–6', min: 60, minText: '50~60', time: '50~60분', tag: '기존생 심화 · 형제 예외 · 50~60분',
      goal: '9세 초과(초3~6)는 기존에 다니던 원생의 심화 과정이거나 형제·자매가 함께 신청하는 경우에만 안내합니다. 관찰과 질문을 넓히고, 계획을 세워 여러 차례에 걸쳐 작품을 완성합니다.',
      act: '좋아하는 물건 연구하기 · 내가 바라는 미래의 마을 — 연속 프로젝트',
      chips: [['아크릴·캔버스', '#3F5D7A'], ['목탄', '#232520'], ['혼합 매체', '#B98A3E'], ['대형 도화지', '#C9BFA8']]
    }
  };
  var AGE_ORDER = ['a', 'b', 'c'];

  var STRENGTHS = {
    curious: {
      k: '01 · 재료와 색을 보는 눈',
      t: '재료와 색을 먼저 살폈어요',
      obs: '재료를 먼저 만져 보고 색을 골라 보며 “이건 뭐예요?” 하고 먼저 물었습니다. 손으로 만져 보는 경험이 오래 이어졌습니다.',
      next: '좋아하는 색을 하나 골라, 그 느낌을 말로 표현해 보기'
    },
    focus: {
      k: '02 · 손끝의 집중',
      t: '한 가지에 앉아 집중했어요',
      obs: '한 가지 재료에 손이 가는 동안 앉아 집중을 이어 갔습니다. 손힘의 속도보다 끝까지 붙들고 있는 힘이 좋았습니다.',
      next: '정규 수업 시간 동안 한 작품을 끝까지 마무리하는 경험 쌓기'
    },
    reason: {
      k: '03 · 자기 언어',
      t: '자기만의 이유를 말로 풀었어요',
      obs: '질문에 “그냥”이 아니라 자기만의 이유를 말로 풀어냈습니다. 왜 그렇게 그렸는지 설명하는 힘이 벌써 자라고 있습니다.',
      next: '작품에 이름을 붙이고, 고른 이유를 한 문장으로 남기기'
    },
    persist: {
      k: '04 · 끝까지의 힘',
      t: '막혀도 끝까지 시도했어요',
      obs: '막힌 곳에서도 손을 멈추지 않고 다른 방법을 골라 다시 시도했습니다. 결과보다 그 과정이 훨씬 값졌습니다.',
      next: '“이번엔 어떻게 다르게 해 볼까?”를 스스로 묻고 다시 시도하기'
    },
    expand: {
      k: '05 · 이야기의 확장',
      t: '이야기를 다른 장면으로 넓혔어요',
      obs: '하나의 아이디어에서 멈추지 않고 다른 장면으로 넓혀 갔습니다. 생각이 손끝을 따라 계속 자라났습니다.',
      next: '떠오른 이야기를 두세 장면으로 나눠 이어 그리기'
    }
  };
  var STRENGTH_ORDER = ['curious', 'focus', 'reason', 'persist', 'expand'];

  var INTERESTS = {
    think: { label: 'AI 시대 생각하는 힘', line: 'AI가 그림을 대신 그려도 아이의 생각은 대신 그려지지 않습니다. 미술 수업과 미래 역량에 관한 연구 근거를 바로 다음 장에서 말씀드립니다.' },
    confidence: { label: '표현 자신감', line: '“잘 그리기”보다 자기 생각을 끝까지 표현하고 설명하는 경험을 쌓아 갑니다. 다음 장에서 정규 수업의 4주·8주 흐름으로 어떻게 이어지는지 보여 드립니다.' },
    calm: { label: '정서적 안정·몰입', line: '한 명의 선생님, 한 명의 아이가 수업 시간 내내 한 가지에 몰입하는 시간을 함께 만들어 갑니다.' },
    record: { label: '꾸준한 성장 기록', line: '매 수업 3줄 소감부터 6개월 성장 리포트·연말 전시까지, 아이의 성장이 눈에 보이게 남는 기록을 이어서 보여 드립니다.' }
  };
  var INTEREST_ORDER = ['think', 'confidence', 'calm', 'record'];
  var DAY_ORDER = ['월', '화', '수', '목', '금', '토'];

  /* ────────────────────────────── 상태 ────────────────────────────── */
  var state = { name: '', age: '', strengths: [], memo: '', interests: [], days: [], time: '', region: '' };

  function loadState() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return;
      var o = JSON.parse(raw);
      if (!o || typeof o !== 'object') return;
      state.name = typeof o.name === 'string' ? o.name.slice(0, 12) : '';
      state.age = AGES[o.age] ? o.age : '';
      state.strengths = Array.isArray(o.strengths) ? o.strengths.filter(function (k) { return STRENGTHS[k]; }) : [];
      state.memo = typeof o.memo === 'string' ? o.memo.slice(0, 100) : '';
      state.interests = Array.isArray(o.interests) ? o.interests.filter(function (k) { return INTERESTS[k]; }) : [];
      state.days = Array.isArray(o.days) ? DAY_ORDER.filter(function (d) { return o.days.indexOf(d) >= 0; }) : [];
      state.time = ['오전', '오후', '저녁', '미정'].indexOf(o.time) >= 0 ? o.time : '';
      state.region = typeof o.region === 'string' ? o.region.slice(0, 40) : '';
    } catch (e) { /* 저장값을 읽지 못하면 빈 상태로 시작 */ }
  }

  var saveStateTimer = null;
  function saveState(immediate) {
    clearTimeout(saveStateTimer);
    var write = function () {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) { /* 저장 불가 환경 */ }
      var el = $('#csSaveState');
      if (el) {
        var now = new Date();
        var hh = String(now.getHours()).padStart(2, '0');
        var mm = String(now.getMinutes()).padStart(2, '0');
        el.innerHTML = '<i aria-hidden="true"></i>이 기기에 저장됨 · ' + hh + ':' + mm;
      }
    };
    if (immediate) write(); else saveStateTimer = setTimeout(write, 180);
  }

  /* ────────────────────────────── 1단계 UI ────────────────────────────── */
  function syncForm() {
    var nameEl = $('#csName'), memoEl = $('#csMemo'), regionEl = $('#csRegion');
    if (nameEl) nameEl.value = state.name;
    if (memoEl) memoEl.value = state.memo;
    if (regionEl) regionEl.value = state.region;
    $$('.cs-age-btn').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.age === state.age ? 'true' : 'false'); });
    $$('[data-strength]').forEach(function (b) { b.setAttribute('aria-pressed', state.strengths.indexOf(b.dataset.strength) >= 0 ? 'true' : 'false'); });
    $$('[data-interest]').forEach(function (b) { b.setAttribute('aria-pressed', state.interests.indexOf(b.dataset.interest) >= 0 ? 'true' : 'false'); });
    $$('[data-day]').forEach(function (b) { b.setAttribute('aria-pressed', state.days.indexOf(b.dataset.day) >= 0 ? 'true' : 'false'); });
    $$('[data-time]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.time === state.time ? 'true' : 'false'); });
  }

  function toggle(arr, v) {
    var i = arr.indexOf(v);
    if (i >= 0) arr.splice(i, 1); else arr.push(v);
  }

  function bindForm() {
    var form = $('#csForm');
    if (!form) return;

    $('#csName').addEventListener('input', function () { state.name = this.value.trim().slice(0, 12); saveState(); });
    $('#csMemo').addEventListener('input', function () { state.memo = this.value.slice(0, 100); saveState(); });
    $('#csRegion').addEventListener('input', function () { state.region = this.value.slice(0, 40); saveState(); });

    $$('.cs-age-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        state.age = b.dataset.age;
        syncForm(); saveState(true); hideErr();
        if (isDeckOpen()) { renderAgeSlide(); renderDynamic(); }
      });
    });
    $$('[data-strength]').forEach(function (b) {
      b.addEventListener('click', function () { toggle(state.strengths, b.dataset.strength); syncForm(); saveState(); });
    });
    $$('[data-interest]').forEach(function (b) {
      b.addEventListener('click', function () { toggle(state.interests, b.dataset.interest); syncForm(); saveState(); });
    });
    $$('[data-day]').forEach(function (b) {
      b.addEventListener('click', function () { toggle(state.days, b.dataset.day); syncForm(); saveState(); });
    });
    $$('[data-time]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.time = (state.time === b.dataset.time) ? '' : b.dataset.time;
        syncForm(); saveState();
      });
    });
    $$('[data-memo-chip]').forEach(function (b) {
      b.addEventListener('click', function () {
        var memoEl = $('#csMemo');
        var text = b.dataset.memoChip;
        // 이미 같은 문구가 들어 있으면 그대로 두고, 다른 문구들은 이어 붙인다
        if (memoEl.value.indexOf(text) >= 0) { memoEl.focus(); return; }
        memoEl.value = memoEl.value.trim() ? (memoEl.value.trim() + ' ' + text).slice(0, 100) : text;
        state.memo = memoEl.value;
        saveState(true);
        memoEl.focus();
      });
    });

    $('#csOpen').addEventListener('click', function () {
      if (!state.age) {
        showErr();
        var first = $('.cs-age-btn');
        if (first) { first.focus({ preventScroll: true }); first.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
        return;
      }
      hideErr();
      openDeck(0);
    });
    $('#csSkip').addEventListener('click', function () { hideErr(); openDeck(0); });
    $('#csReset').addEventListener('click', function () {
      var ok = window.confirm('저장된 체크 내용을 모두 지울까요? 되돌릴 수 없습니다.');
      if (!ok) return;
      state = { name: '', age: '', strengths: [], memo: '', interests: [], days: [], time: '', region: '' };
      try { localStorage.removeItem(STORE_KEY); } catch (e) {}
      syncForm(); hideErr();
      var el = $('#csSaveState');
      if (el) el.innerHTML = '<i aria-hidden="true"></i>저장된 내용을 지웠습니다.';
    });
  }

  function showErr() { var e = $('#csErr'); if (e) e.classList.add('is-on'); }
  function hideErr() { var e = $('#csErr'); if (e) e.classList.remove('is-on'); }

  /* ────────────────────────────── 2단계 · 동적 슬라이드 ────────────────────────────── */
  function displayName() { return state.name || ''; }
  function who() { return state.name || '아이'; }
  function ageOf() { return AGES[state.age] || null; }
  function ageLabel() { return ageOf() ? ageOf().label : '연령'; }

  function renderCover() {
    var nm = displayName();
    var cvName = $('#cvName'); if (cvName) cvName.textContent = (nm ? nm + ' ' : '아이 ') + '맞춤 리뷰 · 정규 수업 안내';
    var deckWho = $('#deckWho'); if (deckWho) deckWho.textContent = nm || '아이';
    var cvAge = $('#cvAge'); if (cvAge) cvAge.textContent = ageOf() ? ageOf().label + ' ' + (ageOf().time || ageOf().min + '분') : '연령별';
  }

  function renderReview() {
    var title = $('#rvTitle'), lead = $('#rvLead'), list = $('#rvList'), empty = $('#rvEmpty');
    var memoBox = $('#rvMemo'), memoText = $('#rvMemoText'), note = $('#rvNote');
    if (!title) return;
    var nm = displayName();
    title.innerHTML = nm
      ? esc(nm) + josa(nm, '은', '는') + ' 오늘 이런 모습을 보였어요'
      : '아이는 오늘 이런 모습을 보였어요';

    var keys = STRENGTH_ORDER.filter(function (k) { return state.strengths.indexOf(k) >= 0; });
    if (keys.length) {
      lead.textContent = '체크하신 강점 ' + keys.length + '가지' + (state.memo.trim() ? '와 관찰 메모' : '') + '를 바탕으로 오늘을 정리했습니다.';
      list.innerHTML = keys.map(function (k) {
        var s = STRENGTHS[k];
        return '<article class="rv-card">' +
          '<p class="rv-k">' + esc(s.k) + '</p>' +
          '<h3>' + esc(s.t) + '</h3>' +
          '<p>' + esc(s.obs) + '</p>' +
          '<span class="rv-next"><b>다음 성장 포인트</b>' + esc(s.next) + '</span>' +
          '</article>';
      }).join('');
      empty.hidden = true;
    } else {
      lead.textContent = '오늘 체험수업에서 함께한 시간을 이어서 정리해 드립니다.';
      list.innerHTML = '';
      empty.hidden = false;
    }

    var memo = state.memo.trim();
    if (memo) {
      memoText.textContent = memo;
      memoBox.hidden = false;
    } else {
      memoBox.hidden = true;
    }

    var ints = INTEREST_ORDER.filter(function (k) { return state.interests.indexOf(k) >= 0; });
    if (ints.length) {
      var labels = ints.map(function (k) { return '<b>' + esc(INTERESTS[k].label) + '</b>'; }).join(' · ');
      note.innerHTML = '보호자님 관심 포인트 — ' + labels + '<br>' + esc(INTERESTS[ints[0]].line);
    } else if (keys.length) {
      note.textContent = '이어서 AI 시대에 왜 생각미술이 필요한지, 그리고 정규 수업에서 오늘의 4단계가 어떻게 이어지는지 보여 드립니다.';
    } else {
      note.textContent = '이어서 AI 시대에 왜 생각미술이 필요한지, 그리고 정규 수업에서 오늘의 4단계가 어떻게 이어지는지 보여 드립니다.';
    }
  }

  function renderTransition() {
    var lead = $('#tlLead'), c4 = $('#tlCreate4'), note = $('#tlNote');
    if (!lead) return;
    var a = ageOf();
    lead.textContent = a
      ? '체험수업에서 써 본 1:1 생각 루틴을 정규 수업에서는 ' + a.label + ' ' + (a.time || a.min + '분') + ' · 주 1회(월 4회)로 반복하며 깊이를 더합니다.'
      : '체험수업에서 써 본 1:1 생각 루틴을 정규 수업에서는 주 1회(월 4회)로 반복하며 깊이를 더합니다.';
    if (c4) c4.textContent = a
      ? '정규 수업 ' + (a.time || a.min + '분') + ' 동안 한 작품을 끝까지 완성하기'
      : '정규 수업 시간 동안 한 작품을 끝까지 완성하기';
    if (note) note.textContent = '수업은 주 1회(월 4회)가 기본이고, 4주·8주 흐름은 아이의 페이스에 맞춰 조정합니다. 4세도 체험수업을 신청할 수 있으며, 시작 시기와 수업 시간은 상담 후 보호자와 함께 정합니다.';
  }

  function renderAgeSlide() {
    var a = ageOf() || AGES.a;
    var title = $('#curTitle'); if (title) title.textContent = a.label + ' 맞춤 정규 커리큘럼';
    var lead = $('#curLead'); if (lead) lead.textContent = '지금 손의 힘과 집중 시간에 맞춰 수업 시간과 재료의 깊이를 정합니다. ' + a.label + ' 수업은 ' + (a.time || a.min + '분') + ' · 주 1회(월 4회)입니다. 여섯 가지 생각 흐름을 오가며, ‘함께 해보기 → 따라 해보기 → 스스로 즐기기’처럼 말로만 전해 드립니다.';
    var min = $('#curMin'); if (min) min.textContent = a.minText || a.min;
    var tag = $('#curTag'); if (tag) tag.textContent = a.tag;
    var goal = $('#curGoal'); if (goal) goal.textContent = a.goal;
    var act = $('#curAct'); if (act) act.textContent = a.act;
    var chips = $('#curChips');
    if (chips) chips.innerHTML = a.chips.map(function (c) {
      return '<span class="cur-chip"><i style="background:' + c[1] + '"></i>' + esc(c[0]) + '</span>';
    }).join('');
    $$('[data-age-tab]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.ageTab === a.key ? 'true' : 'false'); });
  }

  function timeSummary() {
    var days = DAY_ORDER.filter(function (d) { return state.days.indexOf(d) >= 0; });
    var t = state.time;
    var out = [];
    if (days.length) out.push(days.join('·') + '요일');
    if (t) out.push(t === '미정' ? '시간대 미정' : t);
    return out.join(' ');
  }

  function renderStart() {
    var sum = $('#stSum');
    if (!sum) return;
    var a = ageOf();
    var nm = displayName();
    var keys = STRENGTH_ORDER.filter(function (k) { return state.strengths.indexOf(k) >= 0; });
    var ints = INTEREST_ORDER.filter(function (k) { return state.interests.indexOf(k) >= 0; });
    var rows = [
      ['아이', (nm ? nm + ' · ' : '') + (a ? a.label + ' (' + (a.time || a.min + '분') + ')' : ''), nm || a],
      ['오늘의 강점', keys.map(function (k) { return STRENGTHS[k].label || k; }).join(', '), keys.length]
    ];
    // 강점 라벨은 카드 문구가 아니라 짧은 이름을 쓴다
    var shortLabels = { curious: '재료·색감 호기심', focus: '손힘·집중력', reason: '자기만의 이유 말하기', persist: '끝까지 시도', expand: '아이디어 확장력' };
    rows[1][1] = keys.map(function (k) { return shortLabels[k]; }).join(', ');
    rows.push(['관심 포인트', ints.map(function (k) { return INTERESTS[k].label; }).join(', '), ints.length]);
    rows.push(['희망 시간', timeSummary(), timeSummary()]);
    rows.push(['거주 동네', state.region.trim(), state.region.trim()]);

    sum.innerHTML = rows.map(function (r) {
      var isSummary = r[0] === '아이';
      var val = r[1] && (isSummary || r[2]) ? r[1] : null;
      return '<div class="st-row"><dt>' + esc(r[0]) + '</dt><dd' + (val ? '' : ' class="is-empty"') + '>' + (val ? esc(val) : '상담 자리에서 함께 정해요') + '</dd></div>';
    }).join('');
  }

  function renderDynamic() {
    renderCover(); renderReview(); renderTransition(); renderAgeSlide(); renderStart();
  }

  /* ────────────────────────────── 2단계 · 덱 컨트롤 ────────────────────────────── */
  var deck = $('#deck'), track = $('#deckTrack'), stage = $('#deckStage');
  var slides = $$('.slide', deck);
  var total = slides.length;
  var cur = 0;
  var lastFocus = null;
  var tocOpen = false;

  function isDeckOpen() { return deck && !deck.hidden; }

  function buildDots() {
    var dots = $('#deckDots'), list = $('#deckTocList');
    if (dots) {
      dots.innerHTML = slides.map(function (s, i) {
        return '<button type="button" data-go="' + i + '" aria-label="' + (i + 1) + '장 ' + esc(s.dataset.title.split(' — ')[0]) + '" aria-current="' + (i === 0 ? 'true' : 'false') + '"></button>';
      }).join('');
    }
    if (list) {
      list.innerHTML = slides.map(function (s, i) {
        return '<button type="button" data-go="' + i + '" aria-current="' + (i === 0 ? 'true' : 'false') + '"><b>' + String(i + 1).padStart(2, '0') + '</b><span>' + esc(s.dataset.title) + '</span></button>';
      }).join('');
    }
    $$('[data-go]', deck).forEach(function (b) {
      b.addEventListener('click', function () { go(parseInt(b.dataset.go, 10)); closeToc(); });
    });
  }

  function go(i) {
    cur = Math.max(0, Math.min(total - 1, i));
    if (track) track.style.transform = 'translate3d(-' + (cur * 100) + '%,0,0)';
    slides.forEach(function (s, idx) {
      s.classList.toggle('is-active', idx === cur);
      s.setAttribute('aria-hidden', idx === cur ? 'false' : 'true');
      if (idx === cur) s.scrollTop = 0;
    });
    var bar = $('#deckBar'); if (bar) bar.style.width = ((cur + 1) / total * 100) + '%';
    var cc = $('#deckCur'); if (cc) cc.textContent = cur + 1;
    var tt = $('#deckTotal'); if (tt) tt.textContent = total;
    var prev = $('#deckPrev'), next = $('#deckNext');
    if (prev) prev.disabled = cur === 0;
    if (next) { next.disabled = cur === total - 1; next.textContent = cur === total - 1 ? '마지막 장' : '다음 →'; }
    $$('#deckDots [data-go]').forEach(function (b) { b.setAttribute('aria-current', parseInt(b.dataset.go, 10) === cur ? 'true' : 'false'); });
    $$('#deckTocList [data-go]').forEach(function (b) { b.setAttribute('aria-current', parseInt(b.dataset.go, 10) === cur ? 'true' : 'false'); });
  }

  function openToc() {
    tocOpen = true;
    var p = $('#deckTocPanel'); if (p) p.hidden = false;
    var b = $('#deckToc'); if (b) b.setAttribute('aria-expanded', 'true');
    var cc = $('#deckTocClose'); if (cc) cc.focus({ preventScroll: true });
  }
  function closeToc() {
    if (!tocOpen) return;
    tocOpen = false;
    var p = $('#deckTocPanel'); if (p) p.hidden = true;
    var b = $('#deckToc'); if (b) b.setAttribute('aria-expanded', 'false');
  }

  function openDeck(startIndex) {
    if (!deck) return;
    renderDynamic();
    lastFocus = document.activeElement;
    deck.hidden = false;
    deck.setAttribute('aria-hidden', 'false');
    document.body.classList.add('deck-open');
    closeToc();
    go(startIndex || 0);
    deck.focus({ preventScroll: true });
  }

  function closeDeck() {
    if (!deck) return;
    closeToc();
    deck.hidden = true;
    deck.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('deck-open');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
  }

  function bindDeck() {
    if (!deck) return;
    buildDots();

    $('#deckPrev').addEventListener('click', function () { go(cur - 1); });
    $('#deckNext').addEventListener('click', function () { go(cur + 1); });
    $('#deckClose').addEventListener('click', closeDeck);
    $('#deckToc').addEventListener('click', function () { if (tocOpen) closeToc(); else openToc(); });
    $('#deckTocClose').addEventListener('click', function () { closeToc(); var b = $('#deckToc'); if (b) b.focus({ preventScroll: true }); });
    $('#deckTocPanel').addEventListener('click', function (e) { if (e.target === this) closeToc(); });

    // 연령 탭 (슬라이드 5장에서 바로 바꿔 보기)
    $$('[data-age-tab]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.age = b.dataset.ageTab;
        syncForm(); saveState(true);
        hideErr();
        renderDynamic();
      });
    });

    // 키보드: ←/→, Home/End, Esc, PageUp/PageDown
    document.addEventListener('keydown', function (e) {
      if (!isDeckOpen()) return;
      if (e.key === 'Escape') {
        if (tocOpen) { closeToc(); $('#deckToc').focus({ preventScroll: true }); }
        else closeDeck();
        return;
      }
      if (tocOpen) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(cur + 1); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(cur - 1); }
      else if (e.key === 'Home') { e.preventDefault(); go(0); }
      else if (e.key === 'End') { e.preventDefault(); go(total - 1); }
    });

    // 터치 스와이프
    var sx = 0, sy = 0, tracking = false;
    stage.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) { tracking = false; return; }
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; tracking = true;
    }, { passive: true });
    stage.addEventListener('touchend', function (e) {
      if (!tracking) return;
      tracking = false;
      var t = e.changedTouches[0];
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      if (dx < 0) go(cur + 1); else go(cur - 1);
    }, { passive: true });
  }

  /* ────────────────────────────── 시작 ────────────────────────────── */
  function init() {
    if (!$('#csForm') || !$('#deck')) return;
    loadState();
    syncForm();
    bindForm();
    bindDeck();
    renderDynamic();
    if (state.name || state.age || state.strengths.length) {
      var el = $('#csSaveState');
      if (el) el.innerHTML = '<i aria-hidden="true"></i>이 기기에 저장된 내용을 불러왔습니다.';
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* 검수용 공개 훅 (읽기 전용) */
  window.__counsel = {
    get state() { return JSON.parse(JSON.stringify(state)); },
    get index() { return cur; },
    get total() { return total; },
    open: openDeck, close: closeDeck, go: go
  };
})();
