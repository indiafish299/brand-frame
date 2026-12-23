(function () {
  'use strict';
  const D = window.Draw, $ = (q, r) => (r || document).querySelector(q), $$ = (q, r) => [...(r || document).querySelectorAll(q)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  /* ── 재료 ───────────────────────── */
  const COLORS = [['#D23A40', '빨강', '힘찬'], ['#F08A24', '주황', '활기찬'], ['#F2C230', '노랑', '즐거운'], ['#6BBF59', '초록', '편안한'],
    ['#1FA6A0', '청록', '깨끗한'], ['#2F70C4', '파랑', '믿음직한'], ['#7A5CC8', '보라', '새로운'], ['#3A3F4B', '먹색', '단단한']];
  /* 불편 하나가 회사 하나의 시작이다. 손님, 상품 보기 셋, 이름 보기 둘, 광고 첫 문장 셋 */
  const prob = (pain, who, items, names, hooks) => ({ pain, who, items, names, hooks });
  const PROBS = [
    prob('아침을 못 먹고 학교에 와요', '등교가 바쁜 학생', ['한 손 주먹밥', '교문 앞 과일컵', '전날 예약 샌드위치'], ['한입든든', '아침한칸'],
      ['1교시 전에 배에서 소리 난 적 있지?', '8시 10분, 조용한 교실에 꼬르륵 소리가 났어.', '아침을 거른 게 아니라, 먹을 틈이 없었던 거야.']),
    prob('비 오는 날 우산이 없어요', '비 오는 날 빈손인 학생', ['학교 앞 우산 대여', '이름 붙이는 우산 고리', '손바닥만 한 우산'], ['비그늘', '같이쓰자'],
      ['집에 갈 때 비가 오는데, 우산이 없으면?', '종례가 끝났는데, 창밖에 비가 쏟아졌어.', '우산을 안 챙긴 게 아니라, 아침엔 해가 떴던 거야.']),
    prob('준비물을 자꾸 깜빡해요', '준비물을 자주 잊는 학생', ['전날 밤 알림 앱', '과목별 준비물 주머니', '학교 안 준비물 대여함'], ['챙김이', '아맞다'],
      ['교실에 와서야 준비물이 생각난 적 있지?', '가방을 세 번 뒤졌는데, 붓이 없었어.', '덜렁대는 게 아니라, 외울 게 너무 많은 거야.']),
    prob('혼자 공부하면 금방 딴짓을 해요', '혼자 공부가 힘든 학생', ['30분 공부 짝 찾기', '한 장 요약 카드', '쉬는 시간 퀴즈 앱'], ['딱30분', '또박또박'],
      ['책 펴고 5분 만에 휴대폰 본 사람?', '책상 앞 두 시간, 넘긴 쪽은 두 쪽이었어.', '의지가 약한 게 아니라, 혼자라서 힘든 거야.']),
    prob('안 쓰는 물건이 쌓여 있어요', '안 쓰는 물건이 많은 학생', ['교실 중고 장터', '책 바꿔 읽기 상자', '고쳐 쓰는 수리소'], ['돌고돌아', '다시한번'],
      ['서랍에 안 쓰는 물건, 몇 개나 있어?', '서랍을 열었더니, 새 공책이 일곱 권 나왔어.', '버릴 물건이 아니라, 새 주인을 못 만난 거야.']),
    prob('반려동물이 낮에 혼자 있어요', '낮에 집을 비우는 가족', ['동네 산책 도우미', '혼자 노는 장난감', '하루 사진 알림'], ['기다렸개', '낮친구'],
      ['지금 집에 혼자 있는 동생, 네 발 달리지 않았어?', '현관문을 열었더니, 아침 그 자리에 앉아 있었어.', '얌전한 게 아니라, 종일 기다린 거야.']),
    prob('할머니가 키오스크를 어려워하세요', '키오스크가 낯선 어르신', ['큰 글씨 주문 카드', '키오스크 연습 앱', '주문 도우미'], ['천천히', '큰글씨'],
      ['뒤에 줄이 길면, 손이 더 떨리지 않으세요?', '화면 앞에서 할머니 손가락이 멈췄어요.', '느린 게 아니라, 화면이 너무 빠른 거예요.']),
    prob('주말에 동네에서 할 게 없어요', '주말이 심심한 학생', ['주말 보드게임 방', '동네 탐험 지도', '하루 취미 상자'], ['동네한판', '주말상자'],
      ['토요일 내내 휴대폰만 본 적 있지?', '토요일 오후 3시, 단톡방이 조용했어.', '동네가 심심한 게 아니라, 아직 덜 둘러본 거야.'])
  ];
  const ANY = ['너도 이런 불편, 겪어 본 적 있지?', '오늘도 똑같은 일이 또 일어났어.', '네 탓이 아니라, 아직 아무도 안 고친 거야.'];
  /* 다른 곳과 다른 점. 뒤의 말이 카드와 광고에 그대로 들어간다 */
  const VOWS = [['더 빨라요', '기다리지 않게 해요.'], ['더 싸요', '용돈으로 살 수 있어요.'], ['더 쉬워요', '처음이어도 어렵지 않아요.'],
    ['더 재미있어요', '또 하고 싶어져요.'], ['더 오래가요', '한 번 쓰고 버리지 않아요.'], ['더 친절해요', '몇 번을 물어봐도 괜찮아요.']];
  const PRICES = ['500원', '1,000원', '2,000원', '5,000원', '10,000원'];
  const SYMS = [['talk', '말풍선', '들어 줘요', ['말결', '도란도란', '한마디']], ['note', '공책', '정리해요', ['세 줄', '또박노트', '한 장']],
    ['sprout', '새싹', '돌봐요', ['작은씨앗', '볕든자리', '새록']], ['flag', '깃발', '먼저 해요', ['첫발', '출발선', '나부터']],
    ['umbrella', '우산', '지켜 줘요', ['비그늘', '곁', '든든']], ['stair', '계단', '꾸준해요', ['한 칸씩', '차곡', '오늘도 한 칸']],
    ['lens', '돋보기', '찾아내요', ['눈여겨', '발견', '반짝찾기']], ['ring', '고리', '이어 줘요', ['이음', '짝꿍', '둥글게']]];
  const HOOKS = [['묻기', '듣는 사람이 속으로 대답하게 해요'], ['보여 주기', '눈앞에 장면을 하나 놓아요'], ['뒤집기', '다들 아는 말을 반대로 말해요']];
  const PITCH = [['높은 라', 880], ['솔', 783.99], ['미', 659.25], ['낮은 도', 523.25]];
  const TUNES = [['가볍게', [3, null, 2, 1, null, 0]], ['차분하게', [2, null, 3, null, 1, null]], ['힘차게', [3, 3, 1, null, 0, 0]]];
  const STEPS = ['불편', '상품', '회사 얼굴', '소리', '광고', '손님 반응'];

  const CHARS = window.Chars.flatMap(c => c[1]), COUNT = CHARS.length;
  /* 완성 예시: 첫 화면의 벽과 「완성 예시 먼저 보기」에 쓴다. 모두 지어낸 것 */
  const josa = w => { const n = String(w).trim().charCodeAt(String(w).trim().length - 1) - 0xAC00; return n >= 0 && n < 11172 ? (n % 28 ? '을' : '를') : '을(를)'; };
  const whole = t => t.replace(/ /g, '').length <= 6 ? t.replace(/ /g, '\u00a0') : t; /* 짧은 상품 이름은 줄 끝에서 갈라지지 않게 */
  const forWhom = (who, item) => who ? who + josa(who) + ' 위한 ' + (item ? whole(item) : '회사') : '';
  const eg = (color, id, name, p, k, vow, price, notes) => { const q = PROBS[p]; return { color, sym: 'c' + id, name, pain: q.pain, who: q.who, item: q.items[k], vow: VOWS[vow][1], price, line: forWhom(q.who, q.items[k]), notes }; };
  const EG = [eg('#D23A40', 12, '또박또박', 3, 1, 2, '1,000원', [2, null, 3, null, 1, null]), eg('#1FA6A0', 3, '천천히', 6, 0, 5, '500원', [3, null, 2, 1, null, 0]),
    eg('#F2C230', 36, '꾹꾹', 0, 0, 0, '2,000원', [2, 2, null, 1, null, 0]), eg('#2F70C4', 32, '비그늘', 1, 0, 1, '500원', [3, 2, 1, null, 0, null]),
    eg('#F08A24', 19, '챙김이', 2, 1, 4, '5,000원', [3, 3, 1, null, 0, 0]), eg('#7A5CC8', 68, '동네한판', 7, 0, 3, '2,000원', [1, null, 0, 1, null, 0])], SHOW = EG[2];

  /* ── 상태: 이 탭이 닫히면 사라진다 ───── */
  const KEY = 'my-company', fresh = () => ({ step: 0, max: 0, pain: '', own: false, who: '', item: '', vow: '', price: '', color: '', sym: '', face: 'smile', name: '',
    notes: [null, null, null, null, null, null], hookType: -1, hook: '', diff: 'hook', a: 0, b: 0, pick: '', why: '', pull: [], cat: -1, quiet: false });
  let S = fresh();
  try { const o = JSON.parse(sessionStorage.getItem(KEY)); if (o && Array.isArray(o.notes)) S = Object.assign(S, o); } catch (e) { /* 저장이 막힌 기기에서도 그대로 진행 */ }
  let mine = null; /* 예시를 보는 동안 내 것을 여기 둔다 */
  const save = () => { if (S.demo) return; try { sessionStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 위와 같음 */ } };

  const line = () => forWhom(S.who, S.item);
  const P = () => S.own ? null : PROBS.find(p => p.pain === S.pain);
  const hooks = () => P() ? P().hooks : ANY;
  const view = o => Object.assign({}, S, { line: line() }, o);
  /* 비교할 B안: 한 가지만 바꾼다 */
  const other = () => {
    if (S.diff === 'color') { const i = COLORS.findIndex(c => c[0] === S.color); return view({ color: COLORS[(i + 4) % 8][0] }); }
    return view({ hook: hooks()[(Math.max(0, S.hookType) + 1) % 3] });
  };
  const tint = f => { const [, n, g] = COLORS.find(c => c[0] === S.color), m = COLORS.find(c => c[0] === f.color); return f.color === S.color ? n + ', ' + g + ' 느낌' : m[1] + ', ' + m[2] + ' 느낌. ' + n + '에서 바꿨어요.'; };
  const final = () => S.pick === 'b' ? other() : view();

  /* ── 소리 ───────────────────────── */
  let ac = null, timers = [], nodes = [];
  function hush() { timers.forEach(clearTimeout); timers = []; nodes.forEach(o => { try { o.stop(); } catch (e) { /* 이미 끝난 음 */ } }); nodes = []; $$('.beat-on').forEach(n => n.classList.remove('beat-on')); }
  function audio() { const A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ac = ac || new A(); if (ac.state === 'suspended') ac.resume(); return ac; }
  function tone(f, at) {
    const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, at); g.gain.exponentialRampToValueAtTime(0.32, at + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, at + 0.46);
    o.connect(g).connect(ac.destination); o.start(at); o.stop(at + 0.5); nodes.push(o);
  }
  function tune(onBeat, done) {
    if (!audio()) return; const t0 = ac.currentTime + 0.06;
    S.notes.forEach((n, i) => { if (n != null) tone(PITCH[n][1], t0 + i * 0.5); if (onBeat) timers.push(setTimeout(() => onBeat(i), 60 + i * 500)); });
    if (done) timers.push(setTimeout(done, 3080));
  }

  /* ── 화면 조각 ───────────────────── */
  const frame = (id, label, cls) => '<div class="frame ' + (cls || '') + '"><canvas id="' + id + '" width="720" height="1280" role="img" aria-label="' + esc(label) + '"></canvas></div>';
  const head = (n, t, d) => '<div class="lead">' + frame('cv', '우리 회사 카드 미리 보기', 'mini') + '<div><h1 tabindex="-1">' + t + '</h1><p>' + d + '</p></div></div>';
  const radio = (name, val, on, inner, cls) => '<label class="pick ' + (cls || '') + '"><input type="radio" name="' + name + '" value="' + esc(val) + '"' + (on ? ' checked' : '') + '><span>' + inner + '</span></label>';
  function repaint(o) { const cv = $('#cv'); if (cv) D.card(cv, view(), o); }
  function pour() { /* 색이 아래에서 차오른다 */
    if (still.matches) return repaint(); const t0 = performance.now(), cv = $('#cv');
    (function f(t) { const p = Math.min(1, (t - t0) / 420); if (!cv.isConnected) return; D.card(cv, view(), p < 1 ? 1 - Math.pow(1 - p, 3) : 1); if (p < 1) requestAnimationFrame(f); })(t0);
  }

  let refresh = null; /* 캐릭터 그림이 늦게 오면 지금 화면을 다시 그린다 */
  addEventListener('sheet', () => { if (refresh) refresh(); });

  const V = [];
  /* 0. 시작 */
  const shot = (e, i) => '<i class="shot"><canvas width="360" height="640" data-eg="' + i + '"></canvas></i>';
  V[0] = { html: () => '<div class="start"><div class="wall" role="img" aria-label="예시 회사 카드들이 걸린 벽 한가운데에 비어 있는 내 자리"><div class="track">' + EG.slice(0, 3).map(shot).join('') + '<i class="shot mine"><b>내 회사</b></i>' + EG.slice(3).map((e, i) => shot(e, i + 3)).join('') + '</div></div>' +
    '<div class="start-text"><h1 tabindex="-1">내 회사 차리기</h1><p class="big">주변의 불편 하나를 골라 상품으로 바꿔요. 회사 이름과 마스코트를 정하고, 15초 광고를 만들어 손님 반응까지 들어 봐요.</p>' +
    '<div class="row"><button type="button" class="btn go wide" id="begin">' + (S.max ? '이어서 하기' : '회사 차리기') + '</button><button type="button" class="btn line wide" id="peek">완성 예시 먼저 보기</button></div>' +
    '<ul class="facts"><li>10분쯤 걸려요.</li><li>연습용 회사예요. 실제로 팔거나 돈을 받지 않아요.</li><li>내 이름, 사진, 학교는 묻지 않아요.</li><li>쓴 글은 이 기기에만 있고, 창을 닫으면 사라져요.</li></ul></div></div>' +
    '<details class="teacher"><summary>선생님께</summary><p>학생이 작은 회사를 하나 차리고 브랜드를 만들어 알리는 과정을 10분으로 줄인 체험입니다. 융합진로교육관 Media·AI Content Zone 수업(M-A~M-E)을 교실에서 미리 해 보는 용도이며, 도교육청 공식 사이트가 아닌 개발 제안 단계의 자료입니다.</p>' +
    '<dl class="map"><dt>불편, 상품, 회사 얼굴</dt><dd>M-A 브랜드 카드</dd><dt>3초 소리</dt><dd>M-B 로고와 소리</dd><dt>15초 광고</dt><dd>M-C 15초 광고</dd><dt>손님 반응</dt><dd>M-E AI 캠페인</dd><dt>교육관에서만</dt><dd>M-D 라이브 쇼</dd></dl>' +
    '<p>둘씩 짝지어 하면 좋습니다. 「손님 반응」에서 짝이 손님 역할을 맡아 두 광고 가운데 하나를 고릅니다. 마지막 화면의 소개말로 한 사람씩 회사를 발표할 수 있습니다.</p>' +
    '<p>캐릭터 그림은 생성형 AI로 미리 그려 둔 것이고, 카드에도 그렇게 적힙니다. 학생이 쓰는 동안에는 AI가 돌지 않으며, 학생이 쓴 글은 서버로 보내지 않습니다. 보기로 나오는 불편, 상품, 문장은 미리 써 둔 것입니다.</p></details>',
    on() { $('#begin').onclick = () => go(Math.max(1, Math.min(S.max || 1, 7))); $('#peek').onclick = demo;
      refresh = () => $$('[data-eg]').forEach(cv => D.card(cv, EG[cv.dataset.eg])); refresh(); } };
  function demo() { mine = S; S = Object.assign(fresh(), SHOW, { hookType: 0, hook: PROBS[0].hooks[0], pick: 'a', demo: true, step: 7 }); history.pushState({ s: 0 }, ''); render(true); }

  const recount = () => { S.a = S.b = 0; S.pick = ''; };
  /* 1. 불편 */
  V[1] = { need: () => !S.pain ? '풀고 싶은 불편을 하나 골라 주세요.' : !S.who ? '누가 겪는 불편인지 적어 주세요.' : '',
    html: () => head(1, '어떤 불편을 해결할까요?', '회사는 누군가의 불편에서 시작해요. 내가 겪었거나 옆에서 본 것을 골라 보세요.') +
      '<fieldset><legend>불편 고르기</legend><div class="hooks probs">' + PROBS.map((p, i) => radio('prob', i, !S.own && S.pain === p.pain, '<em>' + p.pain + '</em><small>손님: ' + p.who + '</small>', 'hook')).join('') +
      radio('prob', '*', S.own, '<em>내가 찾은 불편 쓰기</em><small>주변에서 본 다른 불편이 있다면</small>', 'hook') + '</div></fieldset>' +
      '<div id="mineprob"' + (S.own ? '' : ' hidden') + '><div class="field"><label for="pn">어떤 불편인가요</label><input id="pn" type="text" maxlength="24" autocomplete="off" placeholder="예: 급식 줄이 너무 길어요" value="' + (S.own ? esc(S.pain) : '') + '"></div>' +
      '<div class="field"><label for="wh">누가 겪나요 (우리 손님)</label><input id="wh" type="text" maxlength="16" autocomplete="off" placeholder="예: 점심시간이 짧은 학생" value="' + (S.own ? esc(S.who) : '') + '"><p class="hint">친구의 실제 이름은 쓰지 않아요.</p></div></div>',
    on() {
      const clear = () => { S.item = ''; S.hookType = -1; S.hook = ''; recount(); };
      $$('input[name=prob]').forEach(r => r.onchange = () => { clear(); S.own = r.value === '*'; $('#mineprob').hidden = !S.own;
        if (S.own) { S.pain = $('#pn').value.trim(); S.who = $('#wh').value.trim(); $('#pn').focus(); } else { const p = PROBS[+r.value]; S.pain = p.pain; S.who = p.who; } repaint(); touched(); });
      $('#pn').oninput = e => { S.pain = e.target.value.trim(); touched(); }; $('#wh').oninput = e => { S.who = e.target.value.trim(); repaint(); touched(); };
      refresh = repaint; repaint(); } };

  /* 2. 상품 */
  const chips = (name, list, val, max, ph) => { const own = val && !list.includes(val);
    return list.map(t => radio(name, t, val === t, esc(t))).join('') + radio(name, '*', own, '직접 쓰기') +
      '<input class="own" id="' + name + '-own" type="text" maxlength="' + max + '" autocomplete="off" aria-label="직접 쓰기, ' + max + '자까지" placeholder="' + ph + '" value="' + (own ? esc(val) : '') + '"' + (own ? '' : ' hidden') + '>'; };
  V[2] = { need: () => !S.item ? '무엇을 팔지 골라 주세요.' : !S.vow ? '무엇이 다른지 하나 골라 주세요.' : !S.price ? '값을 정해 주세요.' : '',
    html: () => head(2, '무엇을 만들어 팔까요?', '「' + esc(S.pain) + '」 이 불편을 덜어 줄 것 하나면 충분해요.') +
      '<p class="sentence" id="sent" aria-live="polite"></p><fieldset><legend>우리 회사 첫 상품</legend><div class="chips">' + chips('item', P() ? P().items : [], S.item, 16, '물건, 대신 해 주는 일, 앱 모두 좋아요') + '</div></fieldset>' +
      '<fieldset><legend>다른 곳보다 무엇이 나을까요</legend><div class="hooks probs">' + VOWS.map(v => radio('vow', v[1], S.vow === v[1], '<em>' + v[0] + '</em><small>' + v[1] + '</small>', 'hook')).join('') + '</div></fieldset>' +
      '<fieldset><legend>값</legend><div class="chips">' + chips('price', PRICES, S.price, 10, '예: 한 달 3,000원') + '</div><p class="hint">손님이 정말 낼 수 있는 값인지, 재료값은 남는지 생각해 보세요.</p></fieldset>',
    on() {
      const show = () => { $('#sent').innerHTML = '<mark>' + esc(S.who) + '</mark>' + josa(S.who) + ' 위한 <mark>' + (esc(whole(S.item)) || '무엇') + '</mark>'; repaint(); };
      ['item', 'price'].forEach(k => { const own = $('#' + k + '-own'), set = v => { S[k] = v; recount(); show(); touched(); };
        $$('input[name=' + k + ']').forEach(r => r.onchange = () => { own.hidden = r.value !== '*'; if (r.value === '*') { set(own.value.trim()); own.focus(); } else set(r.value); });
        own.oninput = () => set(own.value.trim()); });
      $$('input[name=vow]').forEach(r => r.onchange = () => { S.vow = r.value; recount(); show(); touched(); });
      refresh = repaint; show(); } };

  /* 3. 회사 얼굴: 마스코트는 세 장씩 뽑거나 갈래에서 바로 고른다 */
  const about = id => { if (D.isChar(id)) { const c = CHARS[+id.slice(1)]; return { n: c[0], t: c[1], names: c.slice(2) }; } const s = SYMS.find(x => x[0] === id) || SYMS[0]; return { n: s[1], t: s[2], names: s[3] }; };
  const CATS = window.Chars.map((c, i) => [c[0], c[1].map((x, k) => 'c' + (i * 12 + k))]).concat([['단순한 모양', SYMS.map(s => s[0])]]);
  const tile = id => { const o = about(id); return '<button type="button" class="tile" data-id="' + id + '" aria-pressed="' + (S.sym === id) + '"><canvas width="240" height="240" data-sym="' + id + '" aria-hidden="true"></canvas><em>' + o.n + '</em><small>' + o.t + '</small></button>'; };
  V[3] = { need: () => !S.sym ? '마스코트를 하나 골라 주세요.' : !S.color ? '회사 색을 하나 골라 주세요.' : !S.name ? '회사 이름을 지어 주세요.' : '',
    html: () => head(3, '회사의 얼굴을 만들어요', '손님이 다시 봤을 때 바로 알아보게, 마스코트와 색과 이름을 정해요.') +
      '<h2>마스코트</h2>' +
      '<section class="pullbox" aria-label="마스코트 뽑기"><div class="pull" id="pull"></div><button type="button" class="btn line wide" id="draw3"></button></section>' +
      '<fieldset><legend>' + COUNT + '종에서 바로 찾기</legend><div class="chips" id="cats">' + CATS.map((c, i) => '<button type="button" class="chip" data-cat="' + i + '">' + c[0] + '</button>').join('') + '</div><div class="syms" id="shelf"></div></fieldset>' +
      '<fieldset id="faces"><legend>표정</legend><div class="chips">' + [['smile', '웃음'], ['wink', '윙크'], ['none', '없음']].map(f => radio('face', f[0], S.face === f[0], f[1])).join('') + '</div></fieldset>' +
      '<fieldset><legend>회사 색</legend><div class="colors">' + COLORS.map(c => radio('color', c[0], S.color === c[0], '<b data-bg="' + c[0] + '"></b><em>' + c[2] + '</em><small>' + c[1] + '</small>', 'swatch')).join('') + '</div></fieldset>' +
      '<div class="field"><label for="nm">회사 이름</label><input id="nm" type="text" maxlength="10" autocomplete="off" value="' + esc(S.name) + '" placeholder="10자까지"><div class="chips" id="sug"></div><p class="hint">짧고 소리 내어 부르기 쉬운 이름이 좋아요. 이미 있는 회사 이름이나 내 실제 이름은 쓰지 않아요.</p></div>',
    on() {
      const paint = () => { $$('[data-sym]').forEach(cv => { const c = cv.getContext('2d'); c.setTransform(2.4, 0, 0, 2.4, 0, 0); c.clearRect(0, 0, 100, 100); D.symbol(c, cv.dataset.sym, 4, 4, 92, '#1F2A44', '#FFFFFF', S.face); });
        $$('.tile').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === S.sym)));
        $('#faces').hidden = !S.sym || D.isChar(S.sym);
        const sug = (P() ? P().names : []).concat(S.sym ? about(S.sym).names : []).filter((n, i, all) => all.indexOf(n) === i);
        $('#sug').innerHTML = sug.map(n => '<button type="button" class="chip">' + esc(n) + '</button>').join('');
        $$('#sug button').forEach(b => b.onclick = () => { S.name = $('#nm').value = b.textContent; repaint(); touched(); }); repaint(); };
      const wire = box => $$('.tile', box).forEach(b => b.onclick = () => { S.sym = b.dataset.id; paint(); touched(); });
      const pulled = fresh3 => { const box = $('#pull'); box.classList.toggle('new', !!fresh3);
        box.innerHTML = S.pull.length ? S.pull.map(tile).join('') : '<i>?</i><i>?</i><i>?</i>'; $('#draw3').textContent = S.pull.length ? '다른 셋 뽑기' : '마스코트 셋 뽑기'; wire(box); };
      const shelf = () => { $$('#cats .chip').forEach((b, i) => b.setAttribute('aria-pressed', String(i === S.cat))); $('#shelf').innerHTML = S.cat < 0 ? '' : CATS[S.cat][1].map(tile).join(''); wire($('#shelf')); };
      $('#draw3').onclick = () => { const bag = CHARS.map((c, i) => 'c' + i).filter(id => !S.pull.includes(id)), out = []; while (out.length < 3) out.push(bag.splice(Math.floor(Math.random() * bag.length), 1)[0]); S.pull = out; pulled(true); paint(); save(); };
      $$('#cats .chip').forEach((b, i) => b.onclick = () => { S.cat = S.cat === i ? -1 : i; shelf(); paint(); save(); });
      $$('input[name=face]').forEach(r => r.onchange = () => { S.face = r.value; paint(); touched(); });
      $('#nm').oninput = e => { S.name = e.target.value.trim(); repaint(); touched(); };
      $$('[data-bg]').forEach(b => { b.style.background = b.dataset.bg; });
      $$('input[name=color]').forEach(r => r.onchange = () => { S.color = r.value; recount(); pour(); touched(); });
      window.Chars.forEach((c, i) => D.sheet(i)); refresh = paint; pulled(); shelf(); paint(); } };

  /* 4. 소리 */
  V[4] = { need: () => S.notes.filter(n => n != null).length >= 2 ? '' : '소리를 두 칸 넘게 채워 주세요.',
    html: () => head(4, '회사 소리를 3초로 만들어요', '광고 끝에 나올 소리예요. 소리만 들어도 우리 회사가 떠오르게 해 봐요. 0.5초에 한 칸, 모두 여섯 칸이에요.') +
      '<fieldset><legend>느낌에서 시작하기</legend><div class="row">' + TUNES.map((t, i) => '<button type="button" class="chip" data-tune="' + i + '">' + t[0] + '</button>').join('') + '</div></fieldset>' +
      '<div class="grid" role="group" aria-label="소리 칸">' + PITCH.map((p, r) => S.notes.map((n, c) => '<button type="button" class="cell" data-r="' + r + '" data-c="' + c + '" aria-pressed="' + (n === r) + '" aria-label="' + (c + 1) + '번째 칸, ' + p[0] + '"></button>').join('')).join('') + '</div>' +
      '<div class="row"><button type="button" class="btn line" id="play">들어 보기</button><button type="button" class="btn quiet" id="clear">비우기</button></div><p class="hint">소리가 안 나면 휴대폰의 무음 단추를 확인해 보세요.</p>',
    on() {
      const paint = () => { $$('.cell').forEach(b => b.setAttribute('aria-pressed', String(S.notes[b.dataset.c] === +b.dataset.r))); repaint(); touched(); };
      const beat = i => $$('.cell').forEach(b => b.classList.toggle('beat-on', +b.dataset.c === i));
      const play = () => { hush(); tune(beat, () => beat(-1)); };
      $$('.cell').forEach(b => b.onclick = () => { const r = +b.dataset.r, c = +b.dataset.c, off = S.notes[c] === r; S.notes[c] = off ? null : r; hush(); if (!off && audio()) tone(PITCH[r][1], ac.currentTime + 0.01); paint(); });
      $$('[data-tune]').forEach(b => b.onclick = () => { S.notes = TUNES[b.dataset.tune][1].slice(); paint(); play(); });
      $('#play').onclick = play; $('#clear').onclick = () => { hush(); S.notes = S.notes.map(() => null); paint(); }; refresh = repaint; repaint(); } };

  /* 5. 광고 */
  let raf = 0; const stopAd = () => { cancelAnimationFrame(raf); raf = 0; hush(); };
  function playAd(cv, o, sound, tick, done) {
    stopAd(); if (sound()) audio(); const t0 = performance.now(); let rang = false;
    raf = requestAnimationFrame(function f(now) {
      if (!cv.isConnected) return stopAd(); const t = Math.max(0, now - t0) / 1000;
      if (t >= 15) { stopAd(); D.cut(cv, o, 3); tick(15); done(); return; }
      const n = t < 5 ? 1 : t < 11 ? 2 : 3, s = [0, 5, 11][n - 1];
      if (n === 3 && !rang) { rang = true; if (sound()) tune(); }
      D.cut(cv, o, n, still.matches ? 1 : (t - s) / 0.35); tick(t); raf = requestAnimationFrame(f); });
  }
  V[5] = { need: () => S.hook ? '' : '첫 문장을 하나 골라 주세요.',
    html: () => '<div class="two ad"><div class="t"><h1 tabindex="-1">15초 광고, 첫 2초를 정해요</h1><p>손님은 첫 문장을 보고 넘길지 말지 정해요. 셋을 다 읽어 보고 하나를 고르세요.</p></div>' +
      '<div class="show">' + frame('ad', '15초 광고 미리 보기') + '<div class="time" aria-hidden="true"><i id="t1"></i><i id="t2"></i><i id="t3"></i></div>' +
      '<div class="row center"><button type="button" class="btn line" id="run">15초 보기</button><label class="toggle"><input type="checkbox" id="snd"' + (S.quiet ? '' : ' checked') + '><span>소리</span></label></div></div>' +
      '<div class="w">' +
      '<fieldset><legend>첫 문장</legend><div class="hooks">' + HOOKS.map((h, i) => radio('hook', i, S.hookType === i, '<em>' + h[0] + '</em><q>' + esc(hooks()[i]) + '</q><small>' + h[1] + '</small>', 'hook')).join('') + '</div></fieldset>' +
      '<div class="field"><label for="hk">내 말로 고치기</label><textarea id="hk" maxlength="40" rows="2" placeholder="먼저 위에서 하나를 골라요">' + esc(S.hook) + '</textarea></div>' +
      '<fieldset><legend>장면 넘겨 보기</legend><div class="row"><button type="button" class="chip" data-cut="1">0~5초</button><button type="button" class="chip" data-cut="2">5~11초</button><button type="button" class="chip" data-cut="3">11~15초</button></div></fieldset>' +
      '<p class="check">소리를 끄고 한 번 더 보세요. 그래도 무엇을 파는 회사인지 알 수 있나요?</p><p class="hint">광고에는 우리가 정말 지킬 수 있는 말만 써요.</p></div></div>',
    on() {
      let cut = 1; const cv = $('#ad'), fillT = t => [[0, 5], [5, 11], [11, 15]].forEach((r, i) => { $('#t' + (i + 1)).style.setProperty('--p', Math.max(0, Math.min(1, (t - r[0]) / (r[1] - r[0])))); });
      const stillCut = n => { cut = n; stopAd(); $('#run').textContent = '15초 보기'; D.cut(cv, view({ hook: S.hook || '첫 문장을 골라요' }), n); fillT([0, 5, 11][n - 1]); };
      $$('input[name=hook]').forEach(r => r.onchange = () => { S.hookType = +r.value; S.hook = $('#hk').value = hooks()[S.hookType]; S.a = S.b = 0; S.pick = ''; stillCut(1); touched(); });
      $('#hk').oninput = e => { S.hook = e.target.value.trim(); if (S.hook && S.hookType < 0) S.hookType = 0; S.a = S.b = 0; S.pick = ''; stillCut(1); touched(); };
      $$('[data-cut]').forEach(b => b.onclick = () => stillCut(+b.dataset.cut));
      $('#run').onclick = () => {
        if (raf) return stillCut(1); if (!S.hook) { touched(true); return; }
        $('#run').textContent = '멈추기'; playAd(cv, view(), () => !S.quiet, fillT, () => { $('#run').textContent = '다시 보기'; });
      };
      $('#snd').onchange = e => { S.quiet = !e.target.checked; if (S.quiet) hush(); save(); };
      refresh = () => { if (!raf) stillCut(cut); }; stillCut(1); } };

  /* 6. 두 안 비교 */
  V[6] = { need: () => S.pick ? '' : 'A와 B 가운데 쓸 안을 골라 주세요.',
    html: () => '<h1 tabindex="-1">손님에게 물어봐요</h1><p>옆 친구가 손님이 되어 「이 광고라면 사러 가겠다」 싶은 쪽을 골라요. 한 가지만 다르게 해야 무엇 때문에 골랐는지 알 수 있어요.</p>' +
      '<p class="sentence role">손님 역할: <mark>' + esc(S.who) + '</mark></p>' +
      '<fieldset><legend>무엇을 바꿔 볼까요</legend><div class="chips">' + radio('diff', 'hook', S.diff === 'hook', '첫 문장') + radio('diff', 'color', S.diff === 'color', '회사 색') + '</div></fieldset>' +
      '<div class="ab"><div>' + frame('ca', 'A안') + '<button type="button" class="btn line" id="va">A에 한 표</button><p class="n" id="na"></p></div><div>' + frame('cb', 'B안') + '<button type="button" class="btn line" id="vb">B에 한 표</button><p class="n" id="nb"></p></div></div>' +
      '<div class="read"><p id="read" role="status"></p><button type="button" class="btn quiet" id="zero">표 지우기</button></div>' +
      '<fieldset><legend>사장님의 결정</legend><div class="chips">' + radio('pick', 'a', S.pick === 'a', 'A로 할래요') + radio('pick', 'b', S.pick === 'b', 'B로 할래요') + '</div></fieldset>' +
      '<div class="field"><label for="why">고른 까닭 (안 써도 돼요)</label><input id="why" type="text" maxlength="40" autocomplete="off" value="' + esc(S.why) + '" placeholder="예: 손님이 자기 이야기 같다고 해서"></div>',
    on() {
      const show = () => { D.cut($('#ca'), view(), 1); D.cut($('#cb'), other(), 1); $('#na').textContent = S.a + '표'; $('#nb').textContent = S.b + '표'; const n = S.a + S.b;
        $('#read').textContent = !n ? '옆 친구에게 휴대폰을 보여 주고 사러 가고 싶은 쪽을 누르게 해 보세요.' : (S.a === S.b ? '지금은 표가 같아요. ' : (S.a > S.b ? 'A' : 'B') + '가 ' + Math.abs(S.a - S.b) + '표 많아요. ') + n + '명의 반응이라 아직 단정할 수는 없어요.';
        $('#zero').hidden = !n; };
      $('#va').onclick = () => { S.a = Math.min(99, S.a + 1); show(); save(); }; $('#vb').onclick = () => { S.b = Math.min(99, S.b + 1); show(); save(); };
      $('#zero').onclick = () => { S.a = S.b = 0; show(); save(); $('#va').focus(); };
      $$('input[name=diff]').forEach(r => r.onchange = () => { S.diff = r.value; S.a = S.b = 0; S.pick = ''; $$('input[name=pick]').forEach(p => { p.checked = false; }); show(); touched(); });
      $$('input[name=pick]').forEach(r => r.onchange = () => { S.pick = r.value; touched(); });
      $('#why').oninput = e => { S.why = e.target.value.trim(); save(); }; refresh = show; show(); } };

  /* 7. 완성 */
  V[7] = { html: () => { const f = final(); return '<div class="two done"><div class="slot"><img id="out" alt="' + esc('완성한 회사 브랜드 카드: ' + f.name + ', ' + line()) + '" width="1080" height="1920"><canvas id="ad7" width="720" height="1280" role="img" aria-label="15초 광고" hidden></canvas></div><div><h1 tabindex="-1">' + (S.demo ? '이런 회사가 나와요' : '회사를 차렸어요') + '</h1>' +
      '<p class="big"><b>' + esc(S.name) + '</b><br>' + esc(line()) + '</p>' +
      '<dl><dt>불편</dt><dd>' + esc(S.pain) + '</dd><dt>손님</dt><dd>' + esc(S.who) + '</dd><dt>첫 상품</dt><dd>' + esc(S.item) + ', ' + esc(S.price) + '</dd><dt>다른 점</dt><dd>' + esc(S.vow) + '</dd><dt>회사 색</dt><dd>' + esc(tint(f)) + '</dd><dt>광고</dt><dd>' + esc(f.hook) + '</dd>' + (S.demo ? '' : '<dt>손님 반응</dt><dd>' + (S.a + S.b ? 'A ' + S.a + '표, B ' + S.b + '표. ' : '') + S.pick.toUpperCase() + '를 골랐어요.' + (S.why ? ' ' + esc(S.why) : '') + '</dd>') + '</dl>' +
      '<div class="row">' + (S.demo ? '<button type="button" class="btn go" id="mk">나도 차리기</button>' : '<button type="button" class="btn go" id="savepng">카드 그림 저장</button>') + '<button type="button" class="btn line" id="watch">15초 광고 보기</button><button type="button" class="btn line" id="hear">3초 소리 듣기</button></div>' +
      '<p class="hint" id="msg" role="status">' + (S.demo ? '지어낸 회사예요. 내 회사는 처음부터 내가 정해요.' : '저장이 안 되면 카드를 길게 눌러 저장하세요.') + '</p>' +
      '<h2>친구들 앞에서 이렇게 소개해 보세요</h2><p class="pitch">안녕하세요, ' + esc(S.name) + '입니다. 「' + esc(S.pain) + '」 이 말을 듣고 회사를 차렸습니다. 저희 첫 상품은 ' + esc(line()) + '입니다. 값은 ' + esc(S.price) + '입니다. ' + esc(S.vow) + '</p>' +
      '<h2>교육관에서 이어서 할 일</h2><p>지금 준비하고 있는 융합진로교육관 수업에서는 오늘 차린 회사로 광고를 직접 찍고, 회사 소리를 녹음하고, 라이브로 상품을 소개해요. AI가 만든 광고 시안과 내 것을 나란히 놓고 무엇을 고칠지도 정해요.</p>' +
      (S.demo ? '' : '<button type="button" class="btn quiet" id="again">처음부터 새로 만들기</button>') + '</div></div>'; },
    on() {
      const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920; const f = final(), ad = $('#ad7');
      refresh = () => { D.card(cv, f); $('#out').src = cv.toDataURL('image/png'); }; refresh();
      const showAd = on => { ad.hidden = !on; $('#out').hidden = on; $('#watch').textContent = on ? '카드로 돌아가기' : '15초 광고 보기'; };
      $('#watch').onclick = () => { if (!ad.hidden) { stopAd(); return showAd(false); } showAd(true); $('.slot').scrollIntoView({ block: 'nearest' }); playAd(ad, f, () => !S.quiet, () => {}, () => {}); };
      $('#hear').onclick = () => { stopAd(); showAd(false); tune(); };
      if (S.demo) { $('#mk').onclick = () => { const m = mine.max; go(Math.max(1, Math.min(m || 1, 7))); }; return; }
      $('#savepng').onclick = () => cv.toBlob(async b => {
        const file = new File([b], '우리_회사_브랜드_카드.png', { type: 'image/png' });
        if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) {
          try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
        const u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
        $('#msg').textContent = '저장을 시작했어요. 안 보이면 카드를 길게 눌러 저장하세요.'; }, 'image/png');
      $('#again').onclick = () => { if (confirm('지금 만든 회사를 지우고 처음부터 할까요?')) { S = fresh(); go(0); } }; } };

  /* ── 단계 옮기기 ─────────────────── */
  function touched(loud) { const v = V[S.step], n = v.need ? v.need() : ''; if (!n || loud) $('#need').textContent = n; $('#next').classList.toggle('wait', !!n); bar(); save(); }
  function bar() {
    const p = $('#progress'); p.hidden = S.step === 0 || !!S.demo;
    p.innerHTML = STEPS.map((t, i) => { const k = i + 1, full = k <= 6 && V[k].need && !V[k].need() && S.max >= k; return '<li' + (S.step === k ? ' aria-current="step"' : '') + ' class="' + (full ? 'full' : '') + '"><span class="sr">' + t + (full ? ', 채움' : '') + '</span></li>'; }).join('');
    $$('#progress .full').forEach(n => n.style.setProperty('--c', S.color || '#1F2A44'));
  }
  function render(focus) {
    stopAd(); refresh = null; const v = V[S.step], el = $('#panel'); el.className = 's' + S.step; el.innerHTML = v.html(); $('#need').textContent = '';
    $('#bar').hidden = S.step === 0 || S.step === 7; document.body.classList.toggle('has-bar', !$('#bar').hidden); $('#next').textContent = S.step === 6 ? '회사 완성하기' : '다음'; v.on(); touched();
    if (focus) { scrollTo(0, 0); const h = $('h1', el); if (h) h.focus({ preventScroll: true }); }
  }
  /* 앞 단계를 건너뛴 채 뒤로 갈 수 없다 */
  function reach(n) { for (let k = 1; k < n && k <= 6; k++) if (V[k].need()) return k; return n; }
  function go(n, back) { if (S.demo) S = mine; S.step = reach(Math.max(0, Math.min(7, n))); S.max = Math.max(S.max, S.step); if (!back) history.pushState({ s: S.step }, ''); render(true); save(); }
  $('#next').onclick = () => { if (V[S.step].need()) { touched(true); return; } go(S.step + 1); };
  $('#prev').onclick = () => go(S.step - 1);
  $('#home').onclick = () => go(0);
  addEventListener('popstate', e => go(e.state && e.state.s || 0, true));
  document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
  S.step = reach(S.step); history.replaceState({ s: S.step }, ''); render(false);
})();
