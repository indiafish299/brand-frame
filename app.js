(function () {
  'use strict';
  const D = window.Draw, $ = (q, r) => (r || document).querySelector(q), $$ = (q, r) => [...(r || document).querySelectorAll(q)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  /* ── 재료 ───────────────────────── */
  const COLORS = [['#D23A40', '빨강', '힘찬'], ['#F08A24', '주황', '활기찬'], ['#F2C230', '노랑', '즐거운'], ['#6BBF59', '초록', '편안한'],
    ['#1FA6A0', '청록', '깨끗한'], ['#2F70C4', '파랑', '믿음직한'], ['#7A5CC8', '보라', '새로운'], ['#3A3F4B', '먹색', '단단한']];
  const { PROBS, ANY, VOWS, PRICES, TRAITS, CHECKS } = window.Brand;
  const SYMS = [['talk', '말풍선', '들어 줘요', ['말결', '도란도란', '한마디']], ['note', '공책', '정리해요', ['세 줄', '또박노트', '한 장']],
    ['sprout', '새싹', '돌봐요', ['작은씨앗', '볕든자리', '새록']], ['flag', '깃발', '먼저 해요', ['첫발', '출발선', '나부터']],
    ['umbrella', '우산', '지켜 줘요', ['비그늘', '곁', '든든']], ['stair', '계단', '꾸준해요', ['한 칸씩', '차곡', '오늘도 한 칸']],
    ['lens', '돋보기', '찾아내요', ['눈여겨', '발견', '반짝찾기']], ['ring', '고리', '이어 줘요', ['이음', '짝꿍', '둥글게']]];
  const HOOKS = [['묻기', '듣는 사람이 속으로 대답하게 해요'], ['보여 주기', '눈앞에 장면을 하나 놓아요'], ['뒤집기', '다들 아는 말을 반대로 말해요']];
  const PITCH = [['높은 라', 880], ['솔', 783.99], ['미', 659.25], ['낮은 도', 523.25]];
  const TUNES = [['가볍게', [3, null, 2, 1, null, 0]], ['차분하게', [2, null, 3, null, 1, null]], ['힘차게', [3, 3, 1, null, 0, 0]]];
  const STEPS = ['손님 조사', '전략', '성격과 한마디', '이름과 얼굴', '소리', '광고', '손님 시험'];

  const CHARS = window.Chars.flatMap(c => c[1]), COUNT = CHARS.length;
  /* 완성 예시: 첫 화면의 벽과 「완성 예시 먼저 보기」에 쓴다. 모두 지어낸 것 */
  /* 받침에 맞는 조사 */
  const J = (w, x, y) => { const t = String(w).trim(), n = t.charCodeAt(t.length - 1) - 0xAC00; return n >= 0 && n < 11172 ? (n % 28 ? x : y) : x + '(' + y + ')'; };
  const whole = t => t.replace(/ /g, '').length <= 6 ? t.replace(/ /g, '\u00a0') : t; /* 짧은 상품 이름은 줄 끝에서 갈라지지 않게 */
  const forWhom = (who, item) => who ? who + J(who, '을', '를') + ' 위한 ' + (item ? whole(item) : '브랜드') : '';
  const eg = (color, id, name, p, k, say, price, notes, more) => { const q = PROBS[p]; return Object.assign({ color, sym: 'c' + id, name, pain: q.pain, who: q.who, item: q.items[k], slogan: q.says[say], price, line: forWhom(q.who, q.items[k]), notes }, more); };
  const EG = [eg('#D23A40', 12, '또박또박', 3, 1, 2, '1,000원', [2, null, 3, null, 1, null]), eg('#1FA6A0', 3, '천천히', 6, 0, 0, '500원', [3, null, 2, 1, null, 0]),
    eg('#F2C230', 36, '꾹꾹', 0, 0, 0, '2,000원', [2, 2, null, 1, null, 0], { need: PROBS[0].voices[0][1], alt: '매점 빵', vow: VOWS[0][1], proof: VOWS[0][2][0], trait: '유쾌한 짝꿍' }), eg('#2F70C4', 32, '비그늘', 1, 0, 1, '500원', [3, 2, 1, null, 0, null]),
    eg('#F08A24', 19, '챙김이', 2, 1, 0, '5,000원', [3, 3, 1, null, 0, 0]), eg('#7A5CC8', 68, '동네한판', 7, 0, 0, '2,000원', [1, null, 0, 1, null, 0])], SHOW = EG[2];

  /* ── 상태: 이 탭이 닫히면 사라진다 ───── */
  const KEY = 'brand-today', fresh = () => ({ step: 0, max: 0, pain: '', own: false, who: '', need: '', item: '', alt: '', vow: '', proof: '', price: '', trait: '', slogan: '', chk: [], color: '', sym: '', face: 'smile', name: '',
    notes: [null, null, null, null, null, null], hookType: -1, hook: '', diff: 'hook', a: 0, b: 0, pick: '', why: '', pull: [], cat: -1, quiet: false });
  let S = fresh();
  try { const o = JSON.parse(sessionStorage.getItem(KEY)); if (o && Array.isArray(o.notes)) S = Object.assign(S, o); } catch (e) { /* 저장이 막힌 기기에서도 그대로 진행 */ }
  let mine = null; /* 예시를 보는 동안 내 것을 여기 둔다 */
  const save = () => { if (S.demo) return; try { sessionStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 위와 같음 */ } };

  const line = () => forWhom(S.who, S.item);
  const P = () => S.own ? null : PROBS.find(p => p.pain === S.pain);
  /* 자리 잡기 문장: 누구에게, 무엇이고, 무엇과 달리, 무엇이 좋은지, 왜 믿을 수 있는지 */
  const place = (s, m) => { m = m || (t => t); const n = s.name || '우리 브랜드', i = s.item || '무엇', x = s.alt || '지금 방법'; return m(s.who || '누구') + '에게 ' + n + J(n, '은', '는') + ' ' + m(i) + '입니다. ' + m(x) + J(x, '과', '와') + ' 달리 ' + m(s.vow || '무엇이 좋아요.') + ' ' + m(s.proof || '왜냐하면…'); };
  const trait = s => TRAITS.find(t => t[0] === s.trait);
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
  const real = t => '<p class="real"><b>진짜 브랜드 팀은</b> ' + t + '</p>';
  const head = (n, t, d) => '<div class="lead">' + frame('cv', '우리 브랜드 카드 미리 보기', 'mini') + '<div><h1 tabindex="-1">' + t + '</h1><p>' + d + '</p></div></div>';
  const radio = (name, val, on, inner, cls) => '<label class="pick ' + (cls || '') + '"><input type="radio" name="' + name + '" value="' + esc(val) + '"' + (on ? ' checked' : '') + '><span>' + inner + '</span></label>';
  function repaint(o) { const cv = $('#cv'); if (cv) D.card(cv, view(), o); }
  function pour() { /* 색이 아래에서 차오른다 */
    if (still.matches) return repaint(); const t0 = performance.now(), cv = $('#cv');
    (function f(t) { const p = Math.min(1, (t - t0) / 420); if (!cv.isConnected) return; D.card(cv, view(), p < 1 ? 1 - Math.pow(1 - p, 3) : 1); if (p < 1) requestAnimationFrame(f); })(t0);
  }

  let refresh = null; /* 캐릭터 그림이 늦게 오면 지금 화면을 다시 그린다 */
  addEventListener('sheet', () => { if (refresh) refresh(); });

  const V = [], LAST = 8;
  /* 0. 시작 */
  const shot = (e, i) => '<i class="shot"><canvas width="360" height="640" data-eg="' + i + '"></canvas></i>';
  V[0] = { html: () => '<div class="start"><div class="wall" role="img" aria-label="예시 브랜드 카드들이 걸린 벽 한가운데에 비어 있는 내 자리"><div class="track">' + EG.slice(0, 3).map(shot).join('') + '<i class="shot mine"><b>내 브랜드</b></i>' + EG.slice(3).map((e, i) => shot(e, i + 3)).join('') + '</div></div>' +
    '<div class="start-text"><h1 tabindex="-1">오늘부터 브랜드</h1><p class="big">불편 하나가 브랜드가 되기까지. 손님을 알아보고, 전략을 세우고, 이름과 얼굴을 만들어 광고까지 내보내요.</p>' +
    '<div class="row"><button type="button" class="btn go wide" id="begin">' + (S.max ? '이어서 하기' : '브랜딩 시작하기') + '</button><button type="button" class="btn line wide" id="peek">완성 예시 먼저 보기</button></div>' +
    '<ul class="facts"><li>15분쯤 걸려요.</li><li>연습용 브랜드예요. 실제로 팔거나 돈을 받지 않아요.</li><li>내 이름, 사진, 학교는 묻지 않아요.</li><li>쓴 글은 이 기기에만 있고, 창을 닫으면 사라져요.</li></ul></div></div>' +
    '<section class="how"><h2>진짜 브랜드 팀이 일하는 순서로 해요</h2><dl class="map"><dt>1. 조사</dt><dd>손님의 말을 듣고 진짜 필요한 것을 찾아요.</dd><dt>2. 전략</dt><dd>다른 방법과 무엇이 다른지, 어떤 성격인지 정해요.</dd><dt>3. 디자인</dt><dd>이름, 마스코트, 색, 소리를 만들어요.</dd><dt>4. 만나는 곳</dt><dd>광고와 간판, 포장에 똑같이 입혀요.</dd><dt>5. 점검</dt><dd>손님에게 보여 주고 고친 뒤 브랜드 가이드로 남겨요.</dd></dl></section>' +
    '<details class="teacher"><summary>선생님께</summary><p>학생이 창업한 브랜드를 실제 브랜딩 순서대로 만들어 보는 15분 체험입니다. 융합진로교육관 Media·AI Content Zone 수업(M-A~M-E)을 교실에서 미리 해 보는 용도이며, 도교육청 공식 사이트가 아닌 개발 제안 단계의 자료입니다.</p>' +
    '<dl class="map"><dt>손님 조사, 전략</dt><dd>M-A에서 이어서</dd><dt>이름과 얼굴, 소리</dt><dd>M-B에서 이어서</dd><dt>광고</dt><dd>M-C에서 직접 촬영</dd><dt>출시</dt><dd>M-D 라이브 쇼(교육관에서만)</dd><dt>손님 시험</dt><dd>M-E에서 더 많은 반응으로</dd></dl>' +
    '<p>둘씩 짝지어 하면 좋습니다. 첫 단계에서 짝에게 불편을 직접 물어보고, 마지막 단계에서는 짝이 손님이 되어 두 광고 가운데 하나를 고릅니다. 완성 화면의 소개말로 한 사람씩 발표할 수 있습니다.</p>' +
    '<p>단계는 앨리나 휠러의 다섯 단계 브랜드 과정(<a href="https://www.logodesignlove.com/brand-identity-process" target="_blank" rel="noopener noreferrer">정리 글</a>)을, 전략 문장은 제프리 무어의 포지셔닝 문장 틀(<a href="https://umbrex.com/resources/frameworks/marketing-frameworks/positioning-statement-framework-for-target-who-need-our-brand-is/" target="_blank" rel="noopener noreferrer">설명 글</a>)을 학생용으로 줄인 것입니다. 사례 출처: 에어비앤비(<a href="https://www.creativebloq.com/branding/truth-behind-controversial-airbnb-rebrand-91413027" target="_blank" rel="noopener noreferrer">디자인 회사 책임자의 글</a>), 배달의민족(<a href="https://yozm.wishket.com/magazine/detail/1304/" target="_blank" rel="noopener noreferrer">요즘IT 기고</a>).</p>' +
    '<p>캐릭터 그림은 생성형 AI로 미리 그려 둔 것이고, 카드에도 그렇게 적힙니다. 학생이 쓰는 동안에는 AI가 돌지 않으며, 학생이 쓴 글은 서버로 보내지 않습니다. 손님의 말과 보기 문장은 미리 지어 둔 예시입니다.</p></details>',
    on() { $('#begin').onclick = () => go(Math.max(1, Math.min(S.max || 1, LAST))); $('#peek').onclick = demo;
      refresh = () => $$('[data-eg]').forEach(cv => D.card(cv, EG[cv.dataset.eg])); refresh(); } };
  function demo() { mine = S; S = Object.assign(fresh(), SHOW, { hookType: 0, hook: PROBS[0].hooks[0], pick: 'a', demo: true, step: LAST }); history.pushState({ s: 0 }, ''); render(true); }

  const recount = () => { S.a = S.b = 0; S.pick = ''; };
  /* 보기에서 고르거나 직접 쓰는 칸 */
  const chips = (name, list, val, max, ph) => { const own = val && !list.includes(val);
    return list.map(t => radio(name, t, val === t, esc(t))).join('') + radio(name, '*', own, '직접 쓰기') +
      '<input class="own" id="' + name + '-own" type="text" maxlength="' + max + '" autocomplete="off" aria-label="직접 쓰기, ' + max + '자까지" placeholder="' + ph + '" value="' + (own ? esc(val) : '') + '"' + (own ? '' : ' hidden') + '>'; };
  const wireChips = (k, after) => { const own = $('#' + k + '-own'), set = v => { S[k] = v; recount(); after(); touched(); };
    $$('input[name=' + k + ']').forEach(r => r.onchange = () => { own.hidden = r.value !== '*'; if (r.value === '*') { set(own.value.trim()); own.focus(); } else set(r.value); });
    own.oninput = () => set(own.value.trim()); };

  /* 1. 손님 조사: 불편을 고르면 목록을 접고 손님의 말을 보여 준다 */
  V[1] = { need: () => !S.pain ? '풀고 싶은 불편을 하나 골라 주세요.' : !S.who ? '누가 겪는 불편인지 적어 주세요.' : !S.need ? '손님에게 진짜 필요한 것을 정해 주세요.' : '',
    html: () => { const p = P(); return head(1, '손님의 불편부터 알아봐요', '브랜드는 로고가 아니라 누군가의 불편에서 시작해요.') +
      real('그리기 전에 먼저 만나러 가요. 에어비앤비 로고를 새로 만든 팀은 13개 도시의 숙소에 묵으며 120명이 넘는 사람을 인터뷰했어요.') +
      (p ? '<section class="picked"><h2>고른 불편</h2><p class="sentence">' + p.pain + '</p><p>손님: ' + p.who + '</p><button type="button" class="btn quiet" id="re">다른 불편 고르기</button></section>' +
        '<fieldset><legend>손님 세 명의 말을 듣고, 가장 풀어 주고 싶은 것을 골라요</legend><div class="hooks">' + p.voices.map(v => radio('need', v[1], S.need === v[1], '<q>「' + v[0] + '」</q><small>진짜 필요한 것: ' + v[1] + '</small>', 'hook')).join('') +
        radio('need', '*', S.need && !p.voices.some(v => v[1] === S.need), '<em>옆 친구에게 직접 물어보기</em><small>「언제 제일 불편했어?」라고 묻고 답을 적어요</small>', 'hook') + '</div>' +
        '<input class="own gap" id="need-own" type="text" maxlength="24" autocomplete="off" aria-label="진짜 필요한 것, 24자까지" placeholder="진짜 필요한 것, 24자까지"' + (S.need && !p.voices.some(v => v[1] === S.need) ? ' value="' + esc(S.need) + '"' : ' hidden') + '></fieldset>'
      : '<fieldset><legend>불편 고르기</legend><div class="hooks probs">' + PROBS.map((q, i) => radio('prob', i, false, '<em>' + q.pain + '</em><small>손님: ' + q.who + '</small>', 'hook')).join('') +
        radio('prob', '*', S.own, '<em>내가 찾은 불편 쓰기</em><small>주변에서 본 다른 불편이 있다면</small>', 'hook') + '</div></fieldset>' +
        '<div id="mineprob"' + (S.own ? '' : ' hidden') + '><div class="field"><label for="pn">어떤 불편인가요</label><input id="pn" type="text" maxlength="24" autocomplete="off" placeholder="예: 급식 줄이 너무 길어요" value="' + (S.own ? esc(S.pain) : '') + '"></div>' +
        '<div class="field"><label for="wh">누가 겪나요 (우리 손님)</label><input id="wh" type="text" maxlength="16" autocomplete="off" placeholder="예: 점심시간이 짧은 학생" value="' + (S.own ? esc(S.who) : '') + '"></div>' +
        '<div class="field"><label for="nd">그 사람에게 물어보니, 진짜 필요한 것은</label><input id="nd" type="text" maxlength="24" autocomplete="off" placeholder="예: 줄 서지 않고 먹는 점심" value="' + (S.own ? esc(S.need) : '') + '"><p class="hint">친구의 실제 이름은 쓰지 않아요.</p></div></div>'); },
    on() {
      const clear = () => { Object.assign(S, { pain: '', who: '', need: '', item: '', alt: '', slogan: '', hookType: -1, hook: '' }); recount(); };
      $$('input[name=prob]').forEach(r => r.onchange = () => { clear(); S.own = r.value === '*';
        if (S.own) { $('#mineprob').hidden = false; $('#pn').focus(); S.pain = $('#pn').value.trim(); S.who = $('#wh').value.trim(); S.need = $('#nd').value.trim(); repaint(); touched(); }
        else { const p = PROBS[+r.value]; S.pain = p.pain; S.who = p.who; render(true); save(); } });
      if ($('#re')) $('#re').onclick = () => { clear(); render(true); };
      if ($('#pn')) [['#pn', 'pain'], ['#wh', 'who'], ['#nd', 'need']].forEach(([q, k]) => { $(q).oninput = e => { S[k] = e.target.value.trim(); repaint(); touched(); }; });
      if ($('#need-own')) wireChips('need', () => {});
      refresh = repaint; repaint(); } };

  /* 2. 전략: 상품, 지금 쓰는 방법, 다른 점, 근거, 값 */
  const proofs = () => { const v = VOWS.find(x => x[1] === S.vow); return v ? v[2] : []; };
  V[2] = { need: () => !S.item ? '무엇을 만들지 골라 주세요.' : !S.alt ? '손님이 지금 쓰는 방법을 골라 주세요.' : !S.vow ? '무엇이 다른지 하나 골라 주세요.' : !S.proof ? '그 약속을 어떻게 지킬지 골라 주세요.' : !S.price ? '값을 정해 주세요.' : '',
    html: () => head(2, '우리만의 자리를 정해요', '손님에게 필요한 것: ' + esc(S.need)) +
      real('디자인보다 전략 문장을 먼저 써요. 모두가 좋아할 브랜드보다, 한 사람이 꼭 찾는 브랜드를 만들어요. 배달의민족도 배달을 자주 시키는 막내와 젊은 층을 주된 손님으로 삼았다고 해요.') +
      '<fieldset><legend>무엇을 만들까요</legend><div class="chips">' + chips('item', P() ? P().items : [], S.item, 16, '물건, 대신 해 주는 일, 앱 모두 좋아요') + '</div></fieldset>' +
      '<fieldset><legend>손님은 지금 어떻게 버티고 있나요 (우리의 경쟁 상대)</legend><div class="chips">' + chips('alt', P() ? P().alts : [], S.alt, 14, '예: 그냥 참기') + '</div></fieldset>' +
      '<fieldset><legend>그것보다 무엇이 나은가요</legend><div class="hooks probs duo">' + VOWS.map(v => radio('vow', v[1], S.vow === v[1], '<em>' + v[0] + '</em><small>' + v[1] + '</small>', 'hook')).join('') + '</div></fieldset>' +
      '<fieldset id="prf"><legend>그 약속을 어떻게 지키나요</legend><div class="chips" id="prfs"></div></fieldset>' +
      '<fieldset><legend>값</legend><div class="chips">' + chips('price', PRICES, S.price, 10, '예: 한 달 3,000원') + '</div><p class="hint">손님이 정말 낼 수 있는 값인지, 만드는 데 드는 돈은 남는지 생각해 보세요.</p></fieldset>' +
      '<h2>우리 브랜드의 전략 문장</h2><p class="sentence" id="sent" aria-live="polite"></p>',
    on() {
      const show = () => { $('#sent').innerHTML = place({ who: esc(S.who), item: esc(S.item), alt: esc(S.alt), vow: esc(S.vow), proof: esc(S.proof) }, t => '<mark>' + t + '</mark>'); repaint(); };
      const prf = () => { $('#prf').hidden = !S.vow; $('#prfs').innerHTML = chips('proof', proofs(), S.proof, 20, '예: 매일 아침 직접 만드니까요.'); wireChips('proof', show); };
      ['item', 'alt', 'price'].forEach(k => wireChips(k, show));
      $$('input[name=vow]').forEach(r => r.onchange = () => { S.vow = r.value; S.proof = ''; recount(); prf(); show(); touched(); });
      refresh = repaint; prf(); show(); } };

  /* 3. 성격과 한마디 */
  V[3] = { need: () => !S.trait ? '브랜드의 성격을 골라 주세요.' : !S.slogan ? '브랜드의 한마디를 정해 주세요.' : '',
    html: () => head(3, '브랜드가 사람이라면?', '성격이 정해지면 말투도 색도 광고도 흔들리지 않아요.') +
      real('「무엇은 하지만 무엇은 하지 않는다」로 말투를 정해 두고 모두가 똑같이 지켜요. 배달의민족은 친구처럼 가볍고 재치 있는 말투로 알려졌어요.') +
      '<fieldset><legend>우리 브랜드의 성격</legend><div class="hooks probs">' + TRAITS.map(t => radio('trait', t[0], S.trait === t[0], '<em>' + t[0] + '</em><q>「' + t[2] + '」</q><small>' + t[1] + '</small>', 'hook')).join('') + '</div></fieldset>' +
      '<fieldset><legend>브랜드의 한마디 (슬로건)</legend><div class="chips">' + chips('slogan', P() ? P().says : [], S.slogan, 18, '손님에게 하고 싶은 말 한 줄') + '</div><p class="hint">고른 성격의 사람이 말하듯 소리 내어 읽어 보고, 어색하면 직접 고쳐 써요.</p></fieldset>',
    on() { $$('input[name=trait]').forEach(r => r.onchange = () => { S.trait = r.value; touched(); }); wireChips('slogan', repaint); refresh = repaint; repaint(); } };

  /* 4. 이름과 얼굴: 마스코트는 세 장씩 뽑거나 갈래에서 바로 고른다 */
  const about = id => { if (D.isChar(id)) { const c = CHARS[+id.slice(1)]; return { n: c[0], t: c[1], names: c.slice(2) }; } const s = SYMS.find(x => x[0] === id) || SYMS[0]; return { n: s[1], t: s[2], names: s[3] }; };
  const CATS = window.Chars.map((c, i) => [c[0], c[1].map((x, k) => 'c' + (i * 12 + k))]).concat([['단순한 모양', SYMS.map(s => s[0])]]);
  const tile = id => { const o = about(id); return '<button type="button" class="tile" data-id="' + id + '" aria-pressed="' + (S.sym === id) + '"><canvas width="240" height="240" data-sym="' + id + '" aria-hidden="true"></canvas><em>' + o.n + '</em><small>' + o.t + '</small></button>'; };
  V[4] = { need: () => !S.name ? '브랜드 이름을 지어 주세요.' : !S.sym ? '마스코트를 하나 골라 주세요.' : !S.color ? '브랜드 색을 하나 골라 주세요.' : '',
    html: () => { const t = trait(S); return head(4, '이름과 얼굴을 만들어요', '앞에서 정한 전략과 성격이 보이게 골라요.') +
      real('이름 후보를 많이 내고, 부르기 쉬운지 확인하고, 같은 상표가 이미 있는지 지식재산처의 무료 검색 키프리스(KIPRIS)에서 찾아봐요.') +
      '<div class="field"><label for="nm">브랜드 이름</label><input id="nm" type="text" maxlength="10" autocomplete="off" value="' + esc(S.name) + '" placeholder="10자까지"><div class="chips" id="sug"></div></div>' +
      '<fieldset><legend>이름 점검 (한 것만 눌러요)</legend><div class="hooks">' + CHECKS.map((c, i) => '<label class="toggle"><input type="checkbox" name="chk" value="' + i + '"' + (S.chk.includes(i) ? ' checked' : '') + '><span>' + c + '</span></label>').join('') + '</div><p class="hint">내 실제 이름은 쓰지 않아요.</p></fieldset>' +
      '<h2>마스코트</h2>' +
      '<section class="pullbox" aria-label="마스코트 뽑기"><div class="pull" id="pull"></div><button type="button" class="btn line wide" id="draw3"></button></section>' +
      '<fieldset><legend>' + COUNT + '종에서 바로 찾기</legend><div class="chips" id="cats">' + CATS.map((c, i) => '<button type="button" class="chip" data-cat="' + i + '">' + c[0] + '</button>').join('') + '</div><div class="syms" id="shelf"></div></fieldset>' +
      '<fieldset id="faces"><legend>표정</legend><div class="chips">' + [['smile', '웃음'], ['wink', '윙크'], ['none', '없음']].map(f => radio('face', f[0], S.face === f[0], f[1])).join('') + '</div></fieldset>' +
      '<fieldset><legend>브랜드 색</legend><div class="colors">' + COLORS.map(c => radio('color', c[0], S.color === c[0], '<b data-bg="' + c[0] + '"></b><em>' + c[2] + '</em><small>' + c[1] + '</small>', 'swatch')).join('') + '</div>' + (t ? '<p class="hint">「' + t[0] + '」 성격에는 ' + t[3][0] + J(t[3][0], '이나', '나') + ' ' + t[3][1] + J(t[3][1], '이', '가') + ' 잘 어울려요. 까닭이 있으면 다른 색도 좋아요.</p>' : '') + '</fieldset>'; },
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
      $$('input[name=chk]').forEach(r => r.onchange = () => { S.chk = $$('input[name=chk]').filter(x => x.checked).map(x => +x.value); save(); });
      $$('[data-bg]').forEach(b => { b.style.background = b.dataset.bg; });
      $$('input[name=color]').forEach(r => r.onchange = () => { S.color = r.value; recount(); pour(); touched(); });
      window.Chars.forEach((c, i) => D.sheet(i)); refresh = paint; pulled(); shelf(); paint(); } };

  /* 5. 소리 */
  V[5] = { need: () => S.notes.filter(n => n != null).length >= 2 ? '' : '소리를 두 칸 넘게 채워 주세요.',
    html: () => head(5, '브랜드 소리를 3초로 만들어요', '광고 끝마다 나올 소리예요. 0.5초에 한 칸, 모두 여섯 칸이에요.') +
      real('소리도 로고처럼 하나로 정해 두고 되풀이해요. 자주 들으면 이름을 안 봐도 떠오르니까요.') +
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

  /* 6. 광고 */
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
  V[6] = { need: () => S.hook ? '' : '첫 문장을 하나 골라 주세요.',
    html: () => '<div class="two ad"><div class="t"><h1 tabindex="-1">15초 광고, 첫 2초를 정해요</h1><p>손님은 첫 문장을 보고 넘길지 말지 정해요. 셋을 다 읽어 보고 하나를 고르세요.</p>' + real('광고, 간판, 포장처럼 손님이 만나는 모든 곳에 같은 색과 말투를 입혀요.') + '</div>' +
      '<div class="show">' + frame('ad', '15초 광고 미리 보기') + '<div class="time" aria-hidden="true"><i id="t1"></i><i id="t2"></i><i id="t3"></i></div>' +
      '<div class="row center"><button type="button" class="btn line" id="run">15초 보기</button><label class="toggle"><input type="checkbox" id="snd"' + (S.quiet ? '' : ' checked') + '><span>소리</span></label></div></div>' +
      '<div class="w">' +
      '<fieldset><legend>첫 문장</legend><div class="hooks">' + HOOKS.map((h, i) => radio('hook', i, S.hookType === i, '<em>' + h[0] + '</em><q>' + esc(hooks()[i]) + '</q><small>' + h[1] + '</small>', 'hook')).join('') + '</div></fieldset>' +
      '<div class="field"><label for="hk">내 말로 고치기</label><textarea id="hk" maxlength="40" rows="2" placeholder="먼저 위에서 하나를 골라요">' + esc(S.hook) + '</textarea></div>' +
      '<fieldset><legend>장면 넘겨 보기</legend><div class="row"><button type="button" class="chip" data-cut="1">0~5초</button><button type="button" class="chip" data-cut="2">5~11초</button><button type="button" class="chip" data-cut="3">11~15초</button></div></fieldset>' +
      '<p class="check">소리를 끄고 한 번 더 보세요. 그래도 무엇을 파는 브랜드인지 알 수 있나요?</p><p class="hint">광고에는 우리가 정말 지킬 수 있는 말만 써요.</p></div></div>',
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

  /* 7. 손님 시험 */
  V[7] = { need: () => S.pick ? '' : 'A와 B 가운데 쓸 안을 골라 주세요.',
    html: () => '<h1 tabindex="-1">손님에게 물어봐요</h1><p>옆 친구가 손님이 되어 「이 광고라면 사러 가겠다」 싶은 쪽을 골라요. 한 가지만 다르게 해야 무엇 때문에 골랐는지 알 수 있어요.</p>' + real('내보내기 전에 손님에게 먼저 보여 주고, 내보낸 뒤에도 반응을 보며 고쳐요.') +
      '<p class="sentence role">손님 역할: <mark>' + esc(S.who) + '</mark></p>' +
      '<fieldset><legend>무엇을 바꿔 볼까요</legend><div class="chips">' + radio('diff', 'hook', S.diff === 'hook', '첫 문장') + radio('diff', 'color', S.diff === 'color', '브랜드 색') + '</div></fieldset>' +
      '<div class="ab"><div>' + frame('ca', 'A안') + '<button type="button" class="btn line" id="va">A에 한 표</button><p class="n" id="na"></p></div><div>' + frame('cb', 'B안') + '<button type="button" class="btn line" id="vb">B에 한 표</button><p class="n" id="nb"></p></div></div>' +
      '<div class="read"><p id="read" role="status"></p><button type="button" class="btn quiet" id="zero">표 지우기</button></div>' +
      '<fieldset><legend>우리 팀의 결정</legend><div class="chips">' + radio('pick', 'a', S.pick === 'a', 'A로 할래요') + radio('pick', 'b', S.pick === 'b', 'B로 할래요') + '</div></fieldset>' +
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

  /* 8. 완성: 카드, 브랜드 가이드, 광고를 같은 틀에서 넘겨 본다 */
  V[8] = { html: () => { const f = final(), t = trait(S); return '<div class="two done"><div class="slot"><img id="out" alt="" width="1080" height="1920"><canvas id="ad7" width="720" height="1280" role="img" aria-label="15초 광고" hidden></canvas></div><div><h1 tabindex="-1">' + (S.demo ? '이런 브랜드가 나와요' : '브랜드가 태어났어요') + '</h1>' +
      '<p class="big"><b>' + esc(S.name) + '</b><br>' + esc(S.slogan) + '</p>' +
      '<div class="chips" id="views">' + [['card', '브랜드 카드'], ['guide', '브랜드 가이드'], ['ad', '15초 광고']].map(v => '<button type="button" class="chip" data-v="' + v[0] + '" aria-pressed="' + (v[0] === 'card') + '">' + v[1] + '</button>').join('') + '</div>' +
      '<div class="row acts">' + (S.demo ? '<button type="button" class="btn go" id="mk">나도 만들기</button>' : '<button type="button" class="btn go" id="savepng">지금 보는 그림 저장</button>') + '<button type="button" class="btn line" id="hear">3초 소리 듣기</button></div>' +
      '<p class="hint" id="msg" role="status">' + (S.demo ? '지어낸 브랜드예요. 내 것은 처음부터 내가 정해요.' : '저장이 안 되면 그림을 길게 눌러 저장하세요.') + '</p>' +
      real('마지막에 「브랜드 가이드」를 만들어 나눠 가져요. 누가 만들어도 같은 브랜드로 보이게 하는 약속이에요.') +
      '<h2>친구들 앞에서 이렇게 소개해 보세요</h2><p class="pitch">안녕하세요, ' + esc(S.name) + '입니다. 「' + esc(S.pain) + '」 이런 불편을 겪는 ' + esc(S.who) + '에게 물어보니, 진짜 필요한 것은 「' + esc(S.need) + '」 하나였습니다. 그래서 ' + esc(S.item) + J(S.item, '을', '를') + ' 준비했습니다. ' + esc(S.alt) + J(S.alt, '과', '와') + ' 달리 ' + esc(S.vow) + ' ' + esc(S.proof) + ' 값은 ' + esc(S.price) + '입니다. ' + esc(S.slogan.replace(/[.!]$/, '')) + ', ' + esc(S.name) + '!</p>' +
      '<h2>우리가 정한 것</h2><dl><dt>성격</dt><dd>' + esc(t ? t[0] + '. ' + t[1] + '.' : S.trait) + '</dd><dt>색</dt><dd>' + esc(tint(f)) + '</dd><dt>광고</dt><dd>' + esc(f.hook) + '</dd>' + (S.demo ? '' : '<dt>손님 시험</dt><dd>' + (S.a + S.b ? 'A ' + S.a + '표, B ' + S.b + '표. ' : '') + S.pick.toUpperCase() + '를 골랐어요.' + (S.why ? ' ' + esc(S.why) : '') + '</dd>') + '</dl>' +
      '<h2>교육관에서 이어서 할 일</h2><p>지금 준비하고 있는 융합진로교육관 수업에서는 이 브랜드로 광고를 직접 찍고, 소리를 녹음하고, 라이브로 출시해요. AI가 만든 시안과 내 것을 나란히 놓고 무엇을 고칠지도 정해요.</p>' +
      (S.demo ? '' : '<button type="button" class="btn quiet" id="again">처음부터 새로 만들기</button>') + '</div></div>'; },
    on() {
      const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920; const f = final(), ad = $('#ad7'), out = $('#out'), t = trait(S); let now = 'card';
      const G = Object.assign({}, f, { place: place(f), rule: t ? t[1] : '', colorName: COLORS.find(c => c[0] === f.color)[1] });
      refresh = () => { if (now === 'ad') return; if (now === 'guide') D.guide(cv, G); else D.card(cv, f); out.src = cv.toDataURL('image/png'); out.alt = (now === 'guide' ? '브랜드 가이드: ' : '브랜드 카드: ') + f.name + ', ' + f.slogan; };
      const show = v => { stopAd(); now = v; $$('#views .chip').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === v))); ad.hidden = v !== 'ad'; out.hidden = v === 'ad'; if ($('#savepng')) $('#savepng').hidden = v === 'ad';
        if (v === 'ad') { $('.slot').scrollIntoView({ block: 'nearest' }); playAd(ad, f, () => !S.quiet, () => {}, () => {}); } else refresh(); };
      refresh(); $$('#views .chip').forEach(b => b.onclick = () => show(b.dataset.v)); $('#hear').onclick = () => { if (now === 'ad') show('card'); hush(); tune(); };
      if (S.demo) { $('#mk').onclick = () => { const m = mine.max; go(Math.max(1, Math.min(m || 1, LAST))); }; return; }
      $('#savepng').onclick = () => cv.toBlob(async b => {
        const file = new File([b], now === 'guide' ? '브랜드_가이드.png' : '브랜드_카드.png', { type: 'image/png' });
        if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) {
          try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
        const u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
        $('#msg').textContent = '저장을 시작했어요. 안 보이면 그림을 길게 눌러 저장하세요.'; }, 'image/png');
      $('#again').onclick = () => { if (confirm('지금 만든 브랜드를 지우고 처음부터 할까요?')) { S = fresh(); go(0); } }; } };

  /* ── 단계 옮기기 ─────────────────── */
  function touched(loud) { const v = V[S.step], n = v.need ? v.need() : ''; if (!n || loud) $('#need').textContent = n; $('#next').classList.toggle('wait', !!n); bar(); save(); }
  function bar() {
    const p = $('#progress'); p.hidden = S.step === 0 || !!S.demo;
    p.innerHTML = STEPS.map((t, i) => { const k = i + 1, full = k < LAST && V[k].need && !V[k].need() && S.max >= k; return '<li' + (S.step === k ? ' aria-current="step"' : '') + ' class="' + (full ? 'full' : '') + '"><span class="sr">' + t + (full ? ', 채움' : '') + '</span></li>'; }).join('');
    $$('#progress .full').forEach(n => n.style.setProperty('--c', S.color || '#1F2A44'));
  }
  function render(focus) {
    stopAd(); refresh = null; const v = V[S.step], el = $('#panel'); el.className = 's' + S.step; el.innerHTML = v.html(); $('#need').textContent = '';
    $('#bar').hidden = S.step === 0 || S.step === LAST; document.body.classList.toggle('has-bar', !$('#bar').hidden); $('#next').textContent = S.step === LAST - 1 ? '브랜드 완성하기' : '다음'; v.on(); touched();
    if (focus) { scrollTo(0, 0); const h = $('h1', el); if (h) h.focus({ preventScroll: true }); }
  }
  /* 앞 단계를 건너뛴 채 뒤로 갈 수 없다 */
  function reach(n) { for (let k = 1; k < n && k < LAST; k++) if (V[k].need()) return k; return n; }
  function go(n, back) { if (S.demo) S = mine; S.step = reach(Math.max(0, Math.min(LAST, n))); S.max = Math.max(S.max, S.step); if (!back) history.pushState({ s: S.step }, ''); render(true); save(); }
  $('#next').onclick = () => { if (V[S.step].need()) { touched(true); return; } go(S.step + 1); };
  $('#prev').onclick = () => go(S.step - 1);
  $('#home').onclick = () => go(0);
  addEventListener('popstate', e => go(e.state && e.state.s || 0, true));
  document.addEventListener('visibilitychange', () => { if (document.hidden) hush(); });
  S.step = reach(S.step); history.replaceState({ s: S.step }, ''); render(false);
})();
