(function () {
  'use strict';
  const D = window.Draw, $ = (q, r) => (r || document).querySelector(q), $$ = (q, r) => [...(r || document).querySelectorAll(q)];
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  /* ── 재료 ───────────────────────── */
  const COLORS = [['#D23A40', '빨강', '용기'], ['#F08A24', '주황', '활기'], ['#F2C230', '노랑', '호기심'], ['#6BBF59', '초록', '배려'],
    ['#1FA6A0', '청록', '차분함'], ['#2F70C4', '파랑', '정리'], ['#7A5CC8', '보라', '상상'], ['#3A3F4B', '먹색', '끈기']];
  const WHO = {
    '발표가 떨리는 친구': ['내일 발표인데, 벌써 손이 떨리지 않아?', '발표 10분 전, 손에 쥔 쪽지가 구겨졌어.', '떨리는 건 못해서가 아니라, 잘하고 싶어서야.'],
    '고민이 많은 친구': ['고민이 한꺼번에 몰려오는 날, 있지 않아?', '구겨진 쪽지 열 장, 지금 세 줄로 줄여 볼게.', '정리를 못해서가 아니라, 들어 줄 사람이 없었던 거야.'],
    '아침이 힘든 친구': ['알람, 벌써 세 번째 끄지 않았어?', '7시 10분, 이불 밖으로 발 하나가 나왔어.', '게으른 게 아니라, 시작이 무거운 거야.'],
    '새로 전학 온 친구': ['쉬는 시간에 어디 있어야 할지 모르겠지 않아?', '새 교실 문 앞, 숨을 한 번 크게 쉬었어.', '낯을 가리는 게 아니라, 아직 첫인사를 안 한 거야.'],
    '취미를 찾는 친구': ['쉬는 날, 휴대폰만 보다 끝나지 않았어?', '서랍에서 작년에 산 색연필이 나왔어.', '재미없는 사람이 아니라, 아직 못 만난 거야.']
  };
  const ANY = ['너도 요즘 이런 날 있지 않아?', '지금부터 딱 15초, 보여 줄게.', '너만 그런 게 아니라, 다들 말을 안 한 거야.'];
  const WHAT = ['끝까지 들어 주는', '복잡한 걸 세 줄로 정리하는', '웃게 만들어 주는', '처음을 같이 해 주는', '작은 것을 알아봐 주는'];
  const SYMS = [['talk', '말풍선', '들어 줘요', ['말결', '도란도란', '한마디']], ['note', '공책', '정리해요', ['세 줄', '또박노트', '한 장']],
    ['sprout', '새싹', '돌봐요', ['작은씨앗', '볕든자리', '새록']], ['flag', '깃발', '먼저 해요', ['첫발', '출발선', '나부터']],
    ['umbrella', '우산', '지켜 줘요', ['비그늘', '곁', '든든']], ['stair', '계단', '꾸준해요', ['한 칸씩', '차곡', '오늘도 한 칸']],
    ['lens', '돋보기', '찾아내요', ['눈여겨', '발견', '반짝찾기']], ['ring', '고리', '이어 줘요', ['이음', '짝꿍', '둥글게']]];
  const HOOKS = [['묻기', '듣는 사람이 속으로 대답하게 해요'], ['보여 주기', '눈앞에 장면을 하나 놓아요'], ['뒤집기', '다들 아는 말을 반대로 말해요']];
  const PITCH = [['높은 라', 880], ['솔', 783.99], ['미', 659.25], ['낮은 도', 523.25]];
  const TUNES = [['가볍게', [3, null, 2, 1, null, 0]], ['차분하게', [2, null, 3, null, 1, null]], ['힘차게', [3, 3, 1, null, 0, 0]]];
  const STEPS = ['색', '한 줄', '캐릭터', '소리', '광고', '비교'];

  const CHARS = window.Chars.flatMap(c => c[1]), COUNT = CHARS.length;
  /* 완성 예시: 첫 화면의 벽과 「완성 예시 먼저 보기」에 쓴다. 모두 지어낸 것 */
  const eg = (color, id, name, who, what, notes) => ({ color, sym: 'c' + id, name, who, what, line: who + '에게 ' + what + ' 사람', notes });
  const EG = [eg('#F2C230', 7, '토닥토끼', '새로 전학 온 친구', '처음을 같이 해 주는', [3, null, 2, 1, null, 0]), eg('#2F70C4', 60, '차근봇', '고민이 많은 친구', '복잡한 걸 세 줄로 정리하는', [2, null, 3, null, 1, null]),
    eg('#D23A40', 6, '고래숨', '발표가 떨리는 친구', '끝까지 들어 주는', [2, 2, null, 1, null, 3]), eg('#6BBF59', 70, '불빛하나', '취미를 찾는 친구', '작은 것을 알아봐 주는', [3, 2, 1, null, 0, null]),
    eg('#7A5CC8', 66, '첫출발', '아침이 힘든 친구', '처음을 같이 해 주는', [3, 3, 1, null, 0, 0]), eg('#1FA6A0', 4, '여우비', '발표가 떨리는 친구', '웃게 만들어 주는', [1, null, 0, 1, null, 0])];

  /* ── 상태: 이 탭이 닫히면 사라진다 ───── */
  const KEY = 'brand-frame', fresh = () => ({ step: 0, max: 0, color: '', strength: '', who: '', what: '', sym: '', face: 'smile', name: '', auto: true,
    notes: [null, null, null, null, null, null], hookType: -1, hook: '', diff: 'color', a: 0, b: 0, pick: '', why: '', pull: [], cat: -1, quiet: false });
  let S = fresh();
  try { const o = JSON.parse(sessionStorage.getItem(KEY)); if (o && Array.isArray(o.notes)) S = Object.assign(S, o); } catch (e) { /* 저장이 막힌 기기에서도 그대로 진행 */ }
  let mine = null; /* 예시를 보는 동안 내 것을 여기 둔다 */
  const save = () => { if (S.demo) return; try { sessionStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 위와 같음 */ } };

  const line = () => S.who && S.what ? S.who + '에게 ' + S.what + ' 사람' : '';
  const hooks = () => WHO[S.who] || ANY;
  const view = o => Object.assign({}, S, { line: line() }, o);
  /* 비교할 B안: 한 가지만 바꾼다 */
  const other = () => {
    if (S.diff === 'color') { const i = COLORS.findIndex(c => c[0] === S.color); return view({ color: COLORS[(i + 4) % 8][0] }); }
    return view({ hook: hooks()[(Math.max(0, S.hookType) + 1) % 3] });
  };
  const tint = f => { const [, n, g] = COLORS.find(c => c[0] === S.color), m = COLORS.find(c => c[0] === f.color); return f.color === S.color ? n + ', ' + g : m[1] + '. ' + n + '(' + g + ')에서 바꿨어요.'; };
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
  const head = (n, t, d) => '<div class="lead">' + frame('cv', '내 카드 미리 보기', 'mini') + '<div><h1 tabindex="-1">' + t + '</h1><p>' + d + '</p></div></div>';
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
  V[0] = { html: () => '<div class="start"><div class="wall" role="img" aria-label="예시 카드들이 걸린 벽 한가운데에 비어 있는 내 칸"><div class="track">' + EG.slice(0, 3).map(shot).join('') + '<i class="shot mine"><b>내 칸</b></i>' + EG.slice(3).map((e, i) => shot(e, i + 3)).join('') + '</div></div>' +
    '<div class="start-text"><h1 tabindex="-1">빈 칸을 나로 채우다</h1><p class="big">캐릭터 ' + COUNT + '종에서 나와 닮은 하나를 뽑고, 색과 한 줄과 소리를 더해요. 여섯 칸을 채우면 내 브랜드 카드와 15초 광고가 나와요.</p>' +
    '<div class="row"><button type="button" class="btn go wide" id="begin">' + (S.max ? '이어서 하기' : '빈 칸 받기') + '</button><button type="button" class="btn line wide" id="peek">완성 예시 먼저 보기</button></div>' +
    '<ul class="facts"><li>10분쯤 걸려요.</li><li>이름, 사진, 학교는 묻지 않아요.</li><li>쓴 글은 이 기기에만 있고, 창을 닫으면 사라져요.</li></ul></div></div>' +
    '<details class="teacher"><summary>선생님께</summary><p>융합진로교육관 Media·AI Content Zone 수업(M-A~M-E)을 교실에서 미리 짧게 해 보는 시범 체험입니다. 도교육청 공식 사이트가 아닌 개발 제안 단계의 자료입니다.</p>' +
    '<dl class="map"><dt>색, 한 줄, 캐릭터</dt><dd>M-A 브랜드 카드</dd><dt>3초 소리</dt><dd>M-B 로고와 소리</dd><dt>15초 광고</dt><dd>M-C 15초 광고</dd><dt>두 안 비교</dt><dd>M-E AI 캠페인</dd><dt>교육관에서만</dt><dd>M-D 라이브 쇼</dd></dl>' +
    '<p>캐릭터 그림은 생성형 AI로 미리 그려 둔 것이고, 카드에도 그렇게 적힙니다. 학생이 쓰는 동안에는 AI가 돌지 않으며, 학생이 쓴 글은 서버로 보내지 않습니다. 보기 문장은 미리 써 둔 것입니다.</p>' +
    '<p>둘씩 짝지어 하면 「비교」에서 서로의 두 안을 골라 줄 수 있습니다.</p></details>',
    on() { $('#begin').onclick = () => go(Math.max(1, Math.min(S.max || 1, 7))); $('#peek').onclick = demo;
      refresh = () => $$('[data-eg]').forEach(cv => D.card(cv, EG[cv.dataset.eg])); refresh(); } };
  function demo() { mine = S; S = Object.assign(fresh(), EG[0], { hookType: 0, hook: WHO[EG[0].who][0], pick: 'a', demo: true, step: 7 }); history.pushState({ s: 0 }, ''); render(true); }

  /* 1. 색 */
  V[1] = { need: () => S.color ? '' : '색을 하나 골라 주세요.',
    html: () => head(1, '오늘의 내 색을 골라요', '좋아하는 색보다, 요즘 나와 닮은 말을 먼저 찾아보세요.') +
      '<fieldset><legend class="sr">여덟 색</legend><div class="colors">' + COLORS.map(c => radio('color', c[0], S.color === c[0], '<b data-bg="' + c[0] + '"></b><em>' + c[2] + '</em><small>' + c[1] + '</small>', 'swatch')).join('') + '</div></fieldset>',
    on() { $$('[data-bg]').forEach(b => { b.style.background = b.dataset.bg; });
      $$('input[name=color]').forEach(r => r.onchange = () => { S.color = r.value; S.strength = COLORS.find(c => c[0] === r.value)[2]; S.pick = ''; S.a = S.b = 0; pour(); touched(); }); refresh = repaint; repaint(); } };

  /* 2. 한 줄 */
  const chips = (name, list, val) => { const own = val && !list.includes(val);
    return list.map(t => radio(name, t, val === t, esc(t))).join('') + radio(name, '*', own, '직접 쓰기') +
      '<input class="own" id="' + name + '-own" type="text" maxlength="16" autocomplete="off" aria-label="직접 쓰기, 16자까지" placeholder="16자까지 써요" value="' + (own ? esc(val) : '') + '"' + (own ? '' : ' hidden') + '>'; };
  V[2] = { need: () => !S.who ? '누구에게 힘이 되고 싶은지 골라 주세요.' : !S.what ? '무엇을 해 주는지 골라 주세요.' : '',
    html: () => head(2, '나를 한\u00a0줄로 말해요', '잘하는 것을 자랑하는 말보다, 누가 나를 찾을지 떠올려 보세요.') +
      '<p class="sentence" id="sent" aria-live="polite"></p><fieldset><legend>누구에게</legend><div class="chips">' + chips('who', Object.keys(WHO), S.who) + '</div></fieldset>' +
      '<fieldset><legend>무엇을 해 주는</legend><div class="chips">' + chips('what', WHAT, S.what) + '</div></fieldset><p class="hint">친구의 실제 이름은 쓰지 않아요.</p>',
    on() {
      const show = () => { $('#sent').innerHTML = '<mark>' + (esc(S.who) || '누구') + '</mark>에게 <mark>' + (esc(S.what) || '무엇을 해 주는') + '</mark> 사람'; repaint(); };
      ['who', 'what'].forEach(k => { const own = $('#' + k + '-own');
        const set = v => { S[k] = v; if (k === 'who') { S.hookType = -1; S.hook = ''; } S.a = S.b = 0; S.pick = ''; show(); touched(); };
        $$('input[name=' + k + ']').forEach(r => r.onchange = () => { own.hidden = r.value !== '*'; if (r.value === '*') { set(own.value.trim()); own.focus(); } else set(r.value); });
        own.oninput = () => set(own.value.trim()); });
      refresh = repaint; show(); } };

  /* 3. 캐릭터: 세 장씩 뽑거나, 갈래에서 바로 고른다 */
  const about = id => { if (D.isChar(id)) { const c = CHARS[+id.slice(1)]; return { n: c[0], t: c[1], names: c.slice(2) }; } const s = SYMS.find(x => x[0] === id) || SYMS[0]; return { n: s[1], t: s[2], names: s[3] }; };
  const CATS = window.Chars.map((c, i) => [c[0], c[1].map((x, k) => 'c' + (i * 12 + k))]).concat([['단순한 모양', SYMS.map(s => s[0])]]);
  const tile = id => { const o = about(id); return '<button type="button" class="tile" data-id="' + id + '" aria-pressed="' + (S.sym === id) + '"><canvas width="240" height="240" data-sym="' + id + '" aria-hidden="true"></canvas><em>' + o.n + '</em><small>' + o.t + '</small></button>'; };
  V[3] = { need: () => !S.sym ? '캐릭터를 하나 골라 주세요.' : !S.name ? '브랜드 이름을 지어 주세요.' : '',
    html: () => head(3, '나와 닮은 캐릭터를 뽑아요', '귀여운 것보다, 해 주는 일이 나와 닮은 쪽을 골라 보세요.') +
      '<section class="pullbox" aria-label="캐릭터 뽑기"><div class="pull" id="pull"></div><button type="button" class="btn line wide" id="draw3"></button></section>' +
      '<fieldset><legend>' + COUNT + '종에서 바로 찾기</legend><div class="chips" id="cats">' + CATS.map((c, i) => '<button type="button" class="chip" data-cat="' + i + '">' + c[0] + '</button>').join('') + '</div><div class="syms" id="shelf"></div></fieldset>' +
      '<fieldset id="faces"><legend>표정</legend><div class="chips">' + [['smile', '웃음'], ['wink', '윙크'], ['none', '없음']].map(f => radio('face', f[0], S.face === f[0], f[1])).join('') + '</div></fieldset>' +
      '<div class="field"><label for="nm">브랜드 이름</label><input id="nm" type="text" maxlength="10" autocomplete="off" value="' + esc(S.name) + '" placeholder="10자까지"><p class="hint">내 실제 이름 대신 별명을 써요.</p><div class="chips" id="sug"></div></div>',
    on() {
      const paint = () => { $$('[data-sym]').forEach(cv => { const c = cv.getContext('2d'); c.setTransform(2.4, 0, 0, 2.4, 0, 0); c.clearRect(0, 0, 100, 100); D.symbol(c, cv.dataset.sym, 4, 4, 92, '#1F2A44', '#FFFFFF', S.face); });
        $$('.tile').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.id === S.sym)));
        $('#faces').hidden = !S.sym || D.isChar(S.sym);
        $('#sug').innerHTML = S.sym ? about(S.sym).names.map(n => '<button type="button" class="chip">' + esc(n) + '</button>').join('') : '';
        $$('#sug button').forEach(b => b.onclick = () => { S.name = $('#nm').value = b.textContent; S.auto = true; repaint(); touched(); }); repaint(); };
      const wire = box => $$('.tile', box).forEach(b => b.onclick = () => { S.sym = b.dataset.id; if (S.auto || !S.name) { S.name = $('#nm').value = about(S.sym).names[0]; S.auto = true; } paint(); touched(); });
      const pulled = fresh3 => { const box = $('#pull'); box.classList.toggle('new', !!fresh3);
        box.innerHTML = S.pull.length ? S.pull.map(tile).join('') : '<i>?</i><i>?</i><i>?</i>'; $('#draw3').textContent = S.pull.length ? '다른 셋 뽑기' : '캐릭터 셋 뽑기'; wire(box); };
      const shelf = () => { $$('#cats .chip').forEach((b, i) => b.setAttribute('aria-pressed', String(i === S.cat))); $('#shelf').innerHTML = S.cat < 0 ? '' : CATS[S.cat][1].map(tile).join(''); wire($('#shelf')); };
      $('#draw3').onclick = () => { const bag = CHARS.map((c, i) => 'c' + i).filter(id => !S.pull.includes(id)), out = []; while (out.length < 3) out.push(bag.splice(Math.floor(Math.random() * bag.length), 1)[0]); S.pull = out; pulled(true); paint(); save(); };
      $$('#cats .chip').forEach((b, i) => b.onclick = () => { S.cat = S.cat === i ? -1 : i; shelf(); paint(); save(); });
      $$('input[name=face]').forEach(r => r.onchange = () => { S.face = r.value; paint(); touched(); });
      $('#nm').oninput = e => { S.name = e.target.value.trim(); S.auto = false; repaint(); touched(); };
      window.Chars.forEach((c, i) => D.sheet(i)); refresh = paint; pulled(); shelf(); paint(); } };

  /* 4. 소리 */
  V[4] = { need: () => S.notes.filter(n => n != null).length >= 2 ? '' : '소리를 두 칸 넘게 채워 주세요.',
    html: () => head(4, '3초 소리를 만들어요', '소리만 들어도 내가 떠오르게 해 봐요. 0.5초에 한 칸, 모두 여섯 칸이에요.') +
      '<fieldset><legend>느낌에서 시작하기</legend><div class="row">' + TUNES.map((t, i) => '<button type="button" class="chip" data-tune="' + i + '">' + t[0] + '</button>').join('') + '</div></fieldset>' +
      '<div class="grid" role="group" aria-label="소리 칸">' + PITCH.map((p, r) => S.notes.map((n, c) => '<button type="button" class="cell" data-r="' + r + '" data-c="' + c + '" aria-pressed="' + (n === r) + '" aria-label="' + (c + 1) + '번째 칸, ' + p[0] + '"></button>').join('')).join('') + '</div>' +
      '<div class="row"><button type="button" class="btn line" id="play">들어 보기</button><button type="button" class="btn quiet" id="clear">비우기</button></div><p class="hint">소리가 안 나면 휴대폰의 무음 단추를 확인해 보세요.</p>',
    on() {
      const paint = () => { $$('.cell').forEach(b => b.setAttribute('aria-pressed', String(S.notes[b.dataset.c] === +b.dataset.r))); repaint(); touched(); };
      const beat = i => $$('.cell').forEach(b => b.classList.toggle('beat-on', +b.dataset.c === i));
      const play = () => { hush(); tune(beat, () => beat(-1)); };
      $$('.cell').forEach(b => b.onclick = () => { const r = +b.dataset.r, c = +b.dataset.c, off = S.notes[c] === r; S.notes[c] = off ? null : r; hush(); if (!off && audio()) tone(PITCH[r][1], ac.currentTime + 0.01); paint(); });
      $$('[data-tune]').forEach(b => b.onclick = () => { S.notes = TUNES[b.dataset.tune][1].slice(); paint(); play(); });
      $('#play').onclick = play; $('#clear').onclick = () => { hush(); S.notes = S.notes.map(() => null); paint(); }; refresh = repaint; } };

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
    html: () => '<div class="two ad"><div class="t"><h1 tabindex="-1">15초 광고, 첫 2초를 정해요</h1><p>사람들은 첫 문장을 보고 넘길지 말지 정해요. 셋을 다 읽어 보고 하나를 고르세요.</p></div>' +
      '<div class="show">' + frame('ad', '15초 광고 미리 보기') + '<div class="time" aria-hidden="true"><i id="t1"></i><i id="t2"></i><i id="t3"></i></div>' +
      '<div class="row center"><button type="button" class="btn line" id="run">15초 보기</button><label class="toggle"><input type="checkbox" id="snd"' + (S.quiet ? '' : ' checked') + '><span>소리</span></label></div></div>' +
      '<div class="w">' +
      '<fieldset><legend>첫 문장</legend><div class="hooks">' + HOOKS.map((h, i) => radio('hook', i, S.hookType === i, '<em>' + h[0] + '</em><q>' + esc(hooks()[i]) + '</q><small>' + h[1] + '</small>', 'hook')).join('') + '</div></fieldset>' +
      '<div class="field"><label for="hk">내 말로 고치기</label><textarea id="hk" maxlength="40" rows="2" placeholder="먼저 위에서 하나를 골라요">' + esc(S.hook) + '</textarea></div>' +
      '<fieldset><legend>장면 넘겨 보기</legend><div class="row"><button type="button" class="chip" data-cut="1">0~5초</button><button type="button" class="chip" data-cut="2">5~11초</button><button type="button" class="chip" data-cut="3">11~15초</button></div></fieldset>' +
      '<p class="check">소리를 끄고 한 번 더 보세요. 그래도 무슨 브랜드인지 알 수 있나요?</p></div></div>',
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
    html: () => '<h1 tabindex="-1">두 안을 보여 주고 골라요</h1><p>한 가지만 다르게 해야 무엇 때문에 골랐는지 알 수 있어요.</p>' +
      '<fieldset><legend>무엇을 바꿔 볼까요</legend><div class="chips">' + radio('diff', 'color', S.diff === 'color', '바탕색') + radio('diff', 'hook', S.diff === 'hook', '첫 문장') + '</div></fieldset>' +
      '<div class="ab"><div>' + frame('ca', 'A안') + '<button type="button" class="btn line" id="va">A에 한 표</button><p class="n" id="na"></p></div><div>' + frame('cb', 'B안') + '<button type="button" class="btn line" id="vb">B에 한 표</button><p class="n" id="nb"></p></div></div>' +
      '<div class="read"><p id="read" role="status"></p><button type="button" class="btn quiet" id="zero">표 지우기</button></div>' +
      '<fieldset><legend>나의 결정</legend><div class="chips">' + radio('pick', 'a', S.pick === 'a', 'A로 할래요') + radio('pick', 'b', S.pick === 'b', 'B로 할래요') + '</div></fieldset>' +
      '<div class="field"><label for="why">고른 까닭 (안 써도 돼요)</label><input id="why" type="text" maxlength="40" autocomplete="off" value="' + esc(S.why) + '" placeholder="예: 글자가 더 잘 읽혀서"></div>',
    on() {
      const show = () => { D.cut($('#ca'), view(), 1); D.cut($('#cb'), other(), 1); $('#na').textContent = S.a + '표'; $('#nb').textContent = S.b + '표'; const n = S.a + S.b;
        $('#read').textContent = !n ? '옆 친구에게 휴대폰을 보여 주고 마음에 드는 쪽을 누르게 해 보세요.' : (S.a === S.b ? '지금은 표가 같아요. ' : (S.a > S.b ? 'A' : 'B') + '가 ' + Math.abs(S.a - S.b) + '표 많아요. ') + n + '명의 생각이라 아직 단정할 수는 없어요.';
        $('#zero').hidden = !n; };
      $('#va').onclick = () => { S.a = Math.min(99, S.a + 1); show(); save(); }; $('#vb').onclick = () => { S.b = Math.min(99, S.b + 1); show(); save(); };
      $('#zero').onclick = () => { S.a = S.b = 0; show(); save(); $('#va').focus(); };
      $$('input[name=diff]').forEach(r => r.onchange = () => { S.diff = r.value; S.a = S.b = 0; S.pick = ''; $$('input[name=pick]').forEach(p => { p.checked = false; }); show(); touched(); });
      $$('input[name=pick]').forEach(r => r.onchange = () => { S.pick = r.value; touched(); });
      $('#why').oninput = e => { S.why = e.target.value.trim(); save(); }; refresh = show; show(); } };

  /* 7. 완성 */
  V[7] = { html: () => { const f = final(); return '<div class="two done"><div class="slot"><img id="out" alt="' + esc('완성한 브랜드 카드: ' + f.name + ', ' + line()) + '" width="1080" height="1920"><canvas id="ad7" width="720" height="1280" role="img" aria-label="15초 광고" hidden></canvas></div><div><h1 tabindex="-1">' + (S.demo ? '이런 카드가 나와요' : '한 칸을 채웠어요') + '</h1>' +
      '<p class="big"><b>' + esc(S.name) + '</b><br>' + esc(line()) + '</p>' +
      '<dl><dt>내 색</dt><dd>' + esc(tint(f)) + '</dd><dt>첫 문장</dt><dd>' + esc(f.hook) + '</dd>' + (S.demo ? '' : '<dt>비교</dt><dd>' + (S.a + S.b ? 'A ' + S.a + '표, B ' + S.b + '표. ' : '') + S.pick.toUpperCase() + '를 골랐어요.' + (S.why ? ' ' + esc(S.why) : '') + '</dd>') + '</dl>' +
      '<div class="row">' + (S.demo ? '<button type="button" class="btn go" id="mk">나도 만들기</button>' : '<button type="button" class="btn go" id="savepng">카드 그림 저장</button>') + '<button type="button" class="btn line" id="watch">15초 광고 보기</button><button type="button" class="btn line" id="hear">3초 소리 듣기</button></div>' +
      '<p class="hint" id="msg" role="status">' + (S.demo ? '지어낸 예시예요. 내 것은 처음부터 내가 골라요.' : '저장이 안 되면 카드를 길게 눌러 저장하세요.') + '</p>' +
      '<h2>교육관에서 이어서 할 일</h2><p>지금 준비하고 있는 융합진로교육관 수업에서는 오늘 만든 카드로 광고를 직접 찍고, 목소리를 녹음하고, 친구들 앞에서 라이브를 켜요. AI가 만든 시안과 내 것을 나란히 놓고 무엇을 고칠지도 정해요.</p>' +
      (S.demo ? '' : '<button type="button" class="btn quiet" id="again">처음부터 새로 만들기</button>') + '</div></div>'; },
    on() {
      const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920; const f = final(), ad = $('#ad7');
      refresh = () => { D.card(cv, f); $('#out').src = cv.toDataURL('image/png'); }; refresh();
      const showAd = on => { ad.hidden = !on; $('#out').hidden = on; $('#watch').textContent = on ? '카드로 돌아가기' : '15초 광고 보기'; };
      $('#watch').onclick = () => { if (!ad.hidden) { stopAd(); return showAd(false); } showAd(true); $('.slot').scrollIntoView({ block: 'nearest' }); playAd(ad, f, () => !S.quiet, () => {}, () => {}); };
      $('#hear').onclick = () => { stopAd(); showAd(false); tune(); };
      if (S.demo) { $('#mk').onclick = () => { const m = mine.max; go(Math.max(1, Math.min(m || 1, 7))); }; return; }
      $('#savepng').onclick = () => cv.toBlob(async b => {
        const file = new File([b], '내_브랜드_카드.png', { type: 'image/png' });
        if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [file] })) {
          try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
        const u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = file.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
        $('#msg').textContent = '저장을 시작했어요. 안 보이면 카드를 길게 눌러 저장하세요.'; }, 'image/png');
      $('#again').onclick = () => { if (confirm('지금 만든 카드를 지우고 처음부터 할까요?')) { S = fresh(); go(0); } }; } };

  /* ── 단계 옮기기 ─────────────────── */
  function touched(loud) { const v = V[S.step], n = v.need ? v.need() : ''; if (!n || loud) $('#need').textContent = n; $('#next').classList.toggle('wait', !!n); bar(); save(); }
  function bar() {
    const p = $('#progress'); p.hidden = S.step === 0 || !!S.demo;
    p.innerHTML = STEPS.map((t, i) => { const k = i + 1, full = k <= 6 && V[k].need && !V[k].need() && S.max >= k; return '<li' + (S.step === k ? ' aria-current="step"' : '') + ' class="' + (full ? 'full' : '') + '"><span class="sr">' + t + (full ? ', 채움' : '') + '</span></li>'; }).join('');
    $$('#progress .full').forEach(n => n.style.setProperty('--c', S.color || '#1F2A44'));
  }
  function render(focus) {
    stopAd(); refresh = null; const v = V[S.step], el = $('#panel'); el.className = 's' + S.step; el.innerHTML = v.html(); $('#need').textContent = '';
    $('#bar').hidden = S.step === 0 || S.step === 7; document.body.classList.toggle('has-bar', !$('#bar').hidden); $('#next').textContent = S.step === 6 ? '카드 완성하기' : '다음'; v.on(); touched();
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
