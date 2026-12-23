/* 오늘부터 브랜드: 조사 → 전략 → 디자인 → 적용 → 출시. 화면 하나에 도구 하나. */
(function () {
  'use strict';
  const B = window.Brand, D = window.Draw, M = window.Marks, KEY = 'brand-studio3', $ = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fresh = () => ({ at: -1, max: -1, p: -1, own: false, pain: '', who: '', marks: [[], [], []], found: [], miss: -1, quote: '', pick: -1, need: '', axes: [0, 5], alts: [], me: null, item: '', alt: '', vow: '', proof: '', price: '', vec: [0.5, 0.5, 0.5, 0.5], hello: '', name: '', chk: [], slogan: '', types: [], tv: '', re: 0, board: 0, seed: 1, d: null, notes: [0, null, 2, null, 4, null, null, null], tone: 1, on: { sign: 'm', bag: 'm', box: 'w', apron: 'm' }, size: { sign: 0.8, bag: 0.5, box: 0.4, apron: 0.45 }, hookType: -1, hook: '', lay: 'text', adBg: 'm', diff: 'hook', hookB: '', votes: [0, 0], win: '', why: '', snd: false, lit: false, wt: 0, fq: '', ft: '', ftk: -1, c1: '', c2: '', c3: '', cut: 0, ph1: '', phk: -1, pb: '', pbk: -1, ask: -1, rep: '', rpk: -1, gw: '', gv: '하나 더', st: '', walk: -1, stops: [], revs: [] });
  let S = fresh(), demo = null, painters = [], timers = [];
  try { const o = JSON.parse(sessionStorage.getItem(KEY)); if (o && 'at' in o) S = Object.assign(fresh(), o); } catch (e) { /* 저장된 것이 없으면 처음부터 */ }
  const save = () => { if (!demo) try { sessionStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 저장이 막힌 브라우저에서도 그대로 쓴다 */ } };

  /* ---------- 도우미 ---------- */
  function h(tag, at, ...kids) {
    const [t, ...cls] = tag.split('.'), e = document.createElement(t || 'div'); if (cls.length) e.className = cls.join(' ');
    for (const k in at || {}) { const v = at[k]; if (v == null || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'css') for (const p in v) e.style.setProperty(p, v[p]); else if (k === 'value') e.value = v; else e.setAttribute(k, v === true ? '' : v); }
    e.append(...kids.flat(9).filter(x => x != null && x !== false)); return e;
  }
  const later = (f, ms) => { const t = setTimeout(f, ms); timers.push(t); return t; };
  /* 받침에 맞춘 조사. josa('빵', '과', '와') */
  function josa(w, a, b) { const c = (w || '').trim().slice(-1), n = c.charCodeAt(0) - 0xAC00; const has = n >= 0 && n < 11172 ? n % 28 > 0 : /[013678lmnrLMNR]/.test(c); return w + (has ? a : b); }
  const plain = t => (t || '').replace(/[.!?\s]+$/, '');
  /* 옆으로 넘기는 줄에서 지금 가운데 있는 장, 그 장으로 가기 */
  const cardAt = r => { const m = r.scrollLeft + r.clientWidth / 2; let b = 0, d = 1e9; [...r.children].forEach((c, i) => { const q = Math.abs(c.offsetLeft - r.offsetLeft + c.offsetWidth / 2 - m); if (q < d) { d = q; b = i; } }); return b; };
  const cardGo = (r, i, now) => { const c = r.children[i]; if (c) r.scrollTo({ left: c.offsetLeft - r.offsetLeft - (r.clientWidth - c.offsetWidth) / 2, behavior: now || calm ? 'auto' : 'smooth' }); };
  /* 크기에 맞춰 다시 그리는 캔버스 */
  function cv(draw, label, cls) {
    const c = h('canvas' + (cls ? '.' + cls : ''), label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': 'true' });
    const go = () => { const w = c.clientWidth, H = c.clientHeight, r = Math.min(2, devicePixelRatio || 1); if (!w || !H) return; const W = Math.round(w * r), Z = Math.round(H * r); if (c.width !== W || c.height !== Z) { c.width = W; c.height = Z; } const x = c.getContext('2d'); x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, w, H); draw(x, w, H); };
    painters.push(go); new ResizeObserver(go).observe(c); return c;
  }
  const paint = () => { painters.forEach(f => f()); theme(); };
  addEventListener('art', () => painters.forEach(f => f()));
  const btn = (label, on, at, cls) => h('button.' + (cls || 'opt'), { type: 'button', onclick: on, ...at }, label);
  /* 고르기 줄. items: [글, 값] */
  function pick(items, cur, on, label, cls) { return h('div.' + (cls || 'opts'), { role: 'group', 'aria-label': label }, items.map(([t, v], i) => btn(t, () => { on(v); }, { 'aria-pressed': String(v === cur), 'data-k': label + i }))); }
  function field(label, val, max, on, ph) { const i = h('input', { type: 'text', maxlength: max, value: val, placeholder: ph || '', autocomplete: 'off', enterkeyhint: 'done', 'data-k': 'f' + label, oninput: e => { on(e.target.value.replace(/\s+/g, ' ')); save(); gate(); paint(); } }); return h('label.field', null, h('span', null, label), i); }
  function slide(label, l, r, val, on, k) { return h('label.slide', null, h('span', null, l), h('input', { type: 'range', min: 0, max: 100, value: Math.round(val * 100), 'aria-label': label + ': ' + l + '에서 ' + r, 'data-k': 's' + (k == null ? label : k), oninput: e => { on(e.target.value / 100); save(); paint(); } }), h('span', null, r)); }

  /* ---------- 소리 ---------- */
  let ac = null; const HZ = [523.25, 587.33, 659.25, 783.99, 880];
  function beep(n, at) {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume();
    const t = ac.currentTime + (at || 0), g = ac.createGain(), o = ac.createOscillator(), f = ac.createBiquadFilter(), hard = S.tone;
    o.type = ['sine', 'triangle', 'square'][hard]; o.frequency.value = HZ[n] * (hard === 2 ? 0.5 : 1); f.type = 'lowpass'; f.frequency.value = [2400, 3600, 1800][hard];
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime([0.3, 0.26, 0.13][hard], t + 0.012); g.gain.exponentialRampToValueAtTime(0.0008, t + [0.9, 0.6, 0.35][hard]); o.connect(f).connect(g).connect(ac.destination); o.start(t); o.stop(t + 1);
  }
  const hush = () => { if (ac) { ac.close(); ac = null; } };
  function play(cb) { S.notes.forEach((n, i) => { if (n != null) beep(n, i * 0.24); if (cb) later(() => cb(i), i * 240); }); if (cb) later(() => cb(-1), 8 * 240); }

  /* ---------- 지금까지 정한 것에서 끌어내기 ---------- */
  const prob = () => S.p >= 0 ? B.PROBS[S.p] : null;
  function setProb(i) {
    if (S.p === i && !S.own) return; const o = fresh(), p = B.PROBS[i]; Object.assign(o, { at: S.at, max: S.at, p: i, pain: p.pain, who: p.who, axes: [...p.axes], seed: i * 11 + 3 }); S = o;
  }
  const sure = () => !S.name || confirm('다른 불편을 고르면 지금까지 만든 「' + S.name + '」가 지워져요. 바꿀까요?');
  const ensure = () => { const k = [S.board, S.re, S.types].join('/'); if (S.at > 7 && (!S.d || S.from !== k)) { S.d = { ...boards()[S.board][0] }; S.from = k; save(); } };
  const typeOf = v => B.TYPES.find(t => t[0] === v);
  function layAlts() { const p = prob(); S.alts = p ? p.alts.map((n, i) => ({ n, xy: S.axes.map(a => 0.08 + p.map[i][a] * 0.084) })) : [{ n: S.alt0 || '그냥 참기', xy: [0.3, 0.32] }]; const o = [...S.alts].sort((a, b) => a.xy[1] - b.xy[1]), G = 0.17; o.forEach((a, i) => { a.xy[0] = D.clamp(a.xy[0], 0.17, 0.83); a.xy[1] = Math.max(a.xy[1], 0.09); o.slice(0, i).forEach(b => { if (Math.abs(a.xy[0] - b.xy[0]) < 0.4 && a.xy[1] - b.xy[1] < G) a.xy[1] = b.xy[1] + G; }); }); }
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  function read() {
    if (!S.me) return null; const near = [...S.alts].sort((a, b) => dist(a.xy, S.me) - dist(b.xy, S.me))[0], gap = [0, 1].map(k => S.me[k] - near.xy[k]), k = gap[0] >= gap[1] ? 0 : 1;
    return { near, k: S.axes[k], win: gap[k] > 0.08, both: gap[0] > 0.08 && gap[1] > 0.08, close: dist(near.xy, S.me) < 0.16, top: S.me[0] > 0.86 && S.me[1] > 0.86 };
  }
  /* 까닭은 자세히 만들 때 학생이 고른다. 5분 체험에서는 비어 있다 */
  const why = () => S.proof ? plain(S.proof) + '. ' : '', than = () => S.proof ? josa(plain(S.alt), '과', '와') + ' 달리 ' : plain(S.alt) + '보다 ';
  function applyMap() { const r = read(); if (!r) return; const p = prob(), v = B.VOWS[r.k]; const key = r.near.n + '/' + r.k; if (S.vk == null || S.spot !== key) { S.spot = key; S.alt = r.near.n; S.vk = r.k; S.vow = v[1]; S.proof = v[2][0]; } if (!S.item && p) S.item = p.items[0]; if (!S.price) S.price = '2,000원'; }
  const rules = () => S.vec.map((v, k) => [Math.abs(v - 0.5), B.TONES[k][v < 0.5 ? 2 : 3]]).sort((a, b) => b[0] - a[0]).slice(0, 2).map(x => x[1]);
  const hello = () => B.HELLO[(S.vec[0] >= 0.5 ? 1 : 0) + (S.vec[3] >= 0.5 ? 2 : 0) + (S.vec[1] >= 0.5 ? 4 : 0)];
  const who3 = () => S.vec.map((v, i) => [Math.abs(v - 0.5), B.TONES[i][v < 0.5 ? 0 : 1]]).sort((a, b) => b[0] - a[0]).slice(0, 2).map(x => x[1]);
  /* 상품에 맞는 그림이 앞에 오는 차례 */
  const picOrder = () => { const p = prob(), k = p ? Math.max(0, p.items.indexOf(S.item)) : 0, b = Math.max(0, S.p) * 3, me = p ? [b + k, ...[0, 1, 2].filter(i => i !== k).map(i => b + i)] : [12, 23, 20]; return [...me, ...Array.from({ length: 24 }, (_, i) => i).filter(i => !me.includes(i))]; };
  const chOrder = () => { const me = [[36, 39, 38], [32, 33, 27], [19, 18, 12], [0, 5, 20], [1, 8, 21], [4, 2, 61], [3, 10, 14], [66, 67, 31]][S.p] || [1, 60, 49]; return [...me, ...Array.from({ length: 72 }, (_, i) => (i + 36) % 72).filter(i => !me.includes(i))]; };
  /* 유형 하나를 이 브랜드의 성격으로 그린다. re 는 다시 받은 횟수 */
  function make(type, v, re) {
    const hard = v[1] >= 0.5, o = { sym: type }, way = [v[0] > 0.6 ? 0 : 5, 1, 3, 4, 2, v[0] > 0.6 ? 5 : 0][re % 6];
    if (type === 'none') Object.assign(o, { lock: 'w', mk: [v[0] > 0.6 ? 'smile' : 'dot', 'box', '', 'cut'][re % 4], font: v[2] < 0.42 && v[3] > 0.5 ? 'serif' : v[2] > 0.5 && M.can(S.name) ? 'geo' : undefined });
    if (type === 'ini') Object.assign(o, { whole: re % 2 === 0, box: ['circle', 'soft', 'square', 'none'][(hard ? 1 : 0) + re & 3], cut: ['', 'line', 'slash'][re % 3] });
    if (type === 'pic') Object.assign(o, { pic: picOrder()[re % 24], pbox: v[3] > 0.55 ? 'none' : hard ? 'soft' : re % 2 ? 'circle' : 'none', lock: v[3] > 0.55 ? 'v' : 'h' });
    if (type === 'mod') o.seed = way + 6 * ((hard ? 2 : 0) + (Math.floor(re / 6) + re) % 2);
    if (type === 'char') o.ch = chOrder()[re % 72];
    if (type === 'emb') Object.assign(o, { lock: 's', pic: picOrder()[re % 24] });
    if (o.font === undefined) delete o.font; return D.design(v, o);
  }
  const advise = () => { const v = S.vec, n = [...S.name.trim()].length, a = [n <= 4 ? 'none' : 'ini', 'pic']; a.push(v[0] > 0.72 && v[3] < 0.4 ? 'char' : v[3] > 0.6 || v[2] < 0.35 ? 'emb' : 'mod'); return a; };
  /* 시안 셋: 고른 유형 셋을 성격 그대로, 더 세게, 하나 뒤집어서 */
  function boards() {
    const v = S.vec, far = v.map(x => D.clamp(0.5 + (x - 0.5) * 1.5 + (x >= 0.5 ? 0.1 : -0.1), 0, 1)), k = v.map((x, i) => [Math.abs(x - 0.5), i]).sort((a, b) => b[0] - a[0])[0][1], flip = v.map((x, i) => i === k ? 1 - x + (x >= 0.5 ? -0.1 : 0.1) : x).map(x => D.clamp(x, 0, 1));
    const vs = [v, far, flip], ds = (S.types.length === 3 ? S.types : advise()).map((t, i) => make(t, vs[i], S.re)), used = [ds[0].pal];
    [1, 2].forEach(i => { const d = ds[i], u = vs[i]; if (used.includes(d.pal)) { let best = -1, bd = 9; B.PALS.forEach((p, j) => { if (used.includes(j)) return; const q = p[4].reduce((s, x, n) => s + (x - u[n]) ** 2, 0); if (q < bd) { bd = q; best = j; } }); d.pal = best; } used.push(d.pal); if (ds.slice(0, i).some(x => x.mat === d.mat)) d.mat = ['wall', 'cloth', 'glass', 'fold'].find(m => !ds.slice(0, i).some(x => x.mat === m)); });
    const say = ['정한 성격을 그대로 옮겼어요. ' + who3().join(', ') + '.', '같은 성격을 한 걸음 더 세게 밀었어요.', '「' + B.TONES[k][v[k] < 0.5 ? 0 : 1] + '」를 일부러 뒤집었어요. 견주면 무엇이 우리다운지 보여요.'];
    return ds.map((d, i) => { const t = typeOf(d.sym); return [d, t[1] + '이에요. ' + say[i], t[1]]; });
  }
  const sheetS = d => ({ name: S.name || '브랜드', slogan: S.slogan, hello: hello(), d });
  const hooks = () => (prob() || { hooks: B.ANY }).hooks, HT = ['묻기', '보여 주기', '뒤집기'];
  const adA = () => ({ hook: S.hook || hooks()[0], lay: S.lay, bg: S.adBg });
  const adB = () => { const a = adA(); return S.diff === 'hook' ? { ...a, hook: S.hookB || hooks().find(x => x !== a.hook) } : { ...a, bg: { m: 'k', k: 'w', w: 'm' }[a.bg] }; };
  const finalAd = () => S.win === 'b' ? adB() : adA();

  /* ---------- 인터넷 다섯 자리 ---------- */
  const web = () => (prob() || {}).web || [plain(S.pain) + ' 방법', plain(S.item), ...B.ANYWEB.slice(2)];
  const ASK = [['별 다섯 개를 주시면 음료를 드려요', '안 돼요. 별점을 선물로 사면 후기 전체를 못 믿게 돼요.'], ['좋았던 점과 아쉬운 점을 하나씩 알려 주세요', '모두에게 똑같이 물으면 솔직한 말이 모여요. 아쉬운 점은 고칠 거리가 돼요.'], ['만족하셨다면 후기를 남겨 주세요', '좋았던 사람만 답하게 돼요. 아쉬운 손님은 말없이 떠나요.']];
  const WHY = ['무엇인지 모르겠어요', '나에게 필요 없어요', '믿기 어려워요', '값이 부담돼요'];
  const titles = () => [[S.item + ', ' + S.price + ' | ' + S.name, '무엇을 얼마에 파는지 한 줄에 보여요.'], [(S.fq || web()[0]) + '? ' + S.item, '손님이 친 말이 그대로 있어서 눈에 먼저 들어와요.'], [plain(S.slogan) + ' | ' + S.name, '멋있지만, 처음 보는 사람은 무엇을 파는지 몰라요.']];
  const heads = () => [[plain(S.need), '손님이 한 말을 그대로 썼어요. 자기 이야기라서 멈춰요.'], [plain(S.alt) + ' 말고, ' + plain(S.item), '지금 쓰는 것과 견주니 무엇이 다른지 바로 보여요.'], ['최고의 ' + plain(S.item), '누구나 할 수 있는 말이에요. 무엇이 좋은지 알 수 없어요.']];
  const calls = () => [[web()[2], '누르면 무엇을 얻는지 보여요.'], ['자세히 보기', '틀리지는 않지만, 눌러서 얻는 것이 안 보여요.'], ['가입하고 시작하기', '얻기도 전에 할 일부터 시켜요. 여기서 많이 떠나요.']];
  const SHOW = [['bag', '손에 들린 모습'], ['box', '막 포장한 모습'], ['apron', '만드는 사람']], ENDS = ['저장해 두고 필요할 때 꺼내 봐요', '이럴 때 어떻게 하는지 댓글로 알려 줘요', '프로필에서 자세히 봐요'];
  const GIFT = [['both', '둘 다'], ['me', '초대한 나만'], ['you', '초대받은 친구만']];
  const madeWeb = () => [!!(S.fq.trim() && S.ft.trim()), !!(S.c1.trim() && S.c2 && S.c3), !!(S.ph1.trim() && S.pb), S.ask > 0 && !!S.rep.trim(), !!(S.gw && S.st)];
  /* 고르고, 까닭을 듣고, 고쳐 쓴다 */
  const choose = (name, list, cur, set1, key) => [h('div.opts.col', { role: 'group', 'aria-label': name }, list.map((x, i) => btn(x[0], () => { set1(x[0], i); save(); refresh(); }, { 'aria-pressed': String(cur === i || cur === x[0]), 'data-k': key + i })))];
  const tip = (list, i) => i >= 0 && list[i] && h('p.tip', { role: 'status' }, list[i][1]);
  const MAKE = {
    find() {
      const q = web(), Q = [[q[0], '손님이 불편할 때 진짜로 치는 말이에요. 여기에 답하면 만날 수 있어요.'], [q[1], '너무 넓은 말이에요. 큰 회사의 글에 묻혀요.'], [S.name, '아직 아무도 우리 이름을 몰라요. 이름은 단골이 찾는 말이에요.']], qi = Q.findIndex(x => x[0] === S.fq), T = titles();
      return [h('h2', null, '손님은 뭐라고 검색할까요?'), choose('검색하는 말', Q, S.fq, v => { S.fq = v; if (S.ftk === 1) S.ft = titles()[1][0]; }, 'fq'), tip(Q, qi), h('h2', null, '검색 결과에 보일 제목'), choose('제목', T, S.ftk, (v, i) => { S.ft = v; S.ftk = i; }, 'ft'), tip(T, S.ftk), field('제목 고쳐 쓰기', S.ft, 40, v => { S.ft = v; S.ftk = -1; }), h('p.note', null, '제목이 길면 휴대폰에서 뒤가 잘려요. 중요한 말을 앞에 두세요.')];
    },
    clip() {
      const L = [...new Set([S.hook, ...hooks()])].filter(Boolean).slice(0, 3);
      return [h('h2', null, '장면 1, 첫 2초의 한마디'), choose('첫 한마디', L.map(x => [x]), S.c1, v => { S.c1 = v; S.cut = 0; }, 'ca'), h('p.note', null, '정류장 광고 문장을 그대로 써도 좋아요. 잘 만든 하나를 여러 곳에서 다시 써요.'), field('첫 한마디 고쳐 쓰기', S.c1, 32, v => { S.c1 = v; S.cut = 0; }), h('h2', null, '장면 2, 보여 줄 것'), pick(SHOW.map(x => [x[1], x[0]]), S.c2, v => { S.c2 = v; S.cut = 1; save(); refresh(); }, '보여 줄 것'), h('h2', null, '장면 3, 마지막 부탁 하나'), choose('부탁', ENDS.map(x => [x]), S.c3, v => { S.c3 = v; S.cut = 2; }, 'cc'), S.c1 && S.c2 && S.c3 && btn('이어서 보기', () => { play(); [0, 1, 2].forEach(i => later(() => { S.cut = i; const p = root.querySelector('.phone'); if (p) p.replaceWith(phone('clip')); }, i * 1700)); }, { 'data-k': 'pv' }, 'btn line')];
    },
    page() {
      const H = heads(), C = calls();
      return [h('h2', null, '맨 위에 쓸 한 줄'), choose('한 줄', H, S.phk, (v, i) => { S.ph1 = v; S.phk = i; }, 'ph1'), tip(H, S.phk), field('한 줄 고쳐 쓰기', S.ph1, 36, v => { S.ph1 = v; S.phk = -1; }), h('h2', null, '단추는 딱 하나'), choose('단추', C, S.pbk, (v, i) => { S.pb = v; S.pbk = i; }, 'pb'), tip(C, S.pbk)];
    },
    word() {
      const q = web(), R = [['알려 주셔서 고마워요. ' + q[4], '들은 것을 다시 말하고, 다음에 할 일을 적었어요. 이 답은 다른 손님도 읽어요.'], ['그럴 리가 없는데요. 다시 확인해 주세요.', '손님을 거짓말쟁이로 만들어요. 읽는 사람도 떠나요.'], ['소중한 의견 감사합니다.', '어느 글에나 붙일 수 있는 답이에요. 읽었는지 알 수 없어요.']];
      return [h('h2', null, '후기를 어떻게 부탁할까요?'), choose('부탁하는 말', ASK, S.ask, (v, i) => { S.ask = i; }, 'as'), tip(ASK, S.ask), h('h2', null, '아쉬운 후기에 답하기'), choose('답글', R, S.rpk, (v, i) => { S.rep = v; S.rpk = i; }, 'rp'), tip(R, S.rpk), field('답글 고쳐 쓰기', S.rep, 60, v => { S.rep = v; S.rpk = -1; }), h('p.note', null, '공짜로 받거나 돈을 받고 쓴 후기에는 제목이나 첫머리에 「광고」라고 적어야 해요. 공정거래위원회가 정한 기준이에요.')];
    },
    back() {
      return [h('h2', null, '친구를 데려오면 누구에게 줄까요?'), pick(GIFT.map(x => [x[1], x[0]]), S.gw, v => { S.gw = v; save(); refresh(); }, '받는 사람'), S.gw && h('p.tip', { role: 'status' }, { both: '친구에게도 좋은 일이라 말을 꺼내기 쉬워요.', me: '친구를 파는 기분이 들어서 권하기 어려워요.', you: '고맙지만, 내가 굳이 보낼 까닭이 약해요.' }[S.gw]), h('h2', null, '무엇을 줄까요?'), pick(['하나 더', '500원 할인', '새 상품 먼저 써 보기'].map(x => [x, x]), S.gv, v => { S.gv = v; save(); refresh(); }, '선물'),
        h('h2', null, '도장 카드'), pick([['빈칸 여덟 개', '8'], ['열 칸, 둘은 미리 찍기', '10']], S.st, v => { S.st = v; save(); refresh(); }, '도장 카드'), S.st && h('p.tip', { role: 'status' }, S.st === '10' ? '사야 하는 횟수는 여덟 번으로 똑같은데, 이미 시작한 느낌이 들어요.' : '0에서 시작하면 멀어 보여요. 옆의 카드와 사야 하는 횟수는 같아요.')];
    }
  };
  /* 휴대폰 화면. walk 이면 손님이 보는 그대로 */
  function phone(k, walk) {
    const mini = (w, lock) => cv((c, a, b) => D.logo(c, S.d, S.name, 0, 0, a, b, D.surf(S.d, 'w')[1], '#FFFFFF', lock || (S.d.sym === 'none' ? 'w' : 's')), S.name + ' 로고', w || 'lg');
    const stars = n => h('span.stars', { role: 'img', 'aria-label': '별 ' + n + '개' }, h('span', { 'aria-hidden': 'true' }, '★'.repeat(n)), h('i', { 'aria-hidden': 'true' }, '★'.repeat(5 - n)));
    const S1 = {
      find: () => [h('div.sbar', null, S.fq || web()[0]), h('div.hit', null, h('div.who', null, mini(), h('span', null, S.name)), h('strong', null, S.ft || '아직 제목이 없어요'), h('p', null, plain(S.vow) + '. ' + why() + S.price)), (S.alts || []).slice(0, 2).map(a => h('div.hit.other', null, h('strong', null, a.n), h('i'), h('i')))],
      clip: () => [cv((c, w, H) => { const d = S.d, i = S.cut, [bg, fg] = D.surf(d, i === 2 ? 'k' : 'm'), u = w / 100;
        if (i === 1) { D.scene(c, D.PHOTO[S.c2] ? S.c2 : 'bag', 0, 0, w, H, { a: (S.c2 || 'bag') === 'apron' ? D.bib(sheetS(d), S.on.apron, 0.6) : D.plate(sheetS(d), S.on[S.c2 || 'bag'], S.c2 === 'box' ? 's' : null, 0.6) }, [0.5, 0.5, 1]); c.fillStyle = 'rgba(13,19,25,.78)'; c.fillRect(0, H - 25 * u, w, 25 * u); D.para(c, S.vow, { x: 8 * u, y: H - 18.5 * u, w: 84 * u, size: 7.4 * u, weight: 700, track: -0.04, max: 1, fill: '#FFFFFF' }); }
        else { D.ground(c, d, i === 2 ? 'k' : 'm', 0, 0, w, H); if (i === 2) { D.press(c, d, S.name, 24 * u, H * 0.2, 52 * u, H * 0.32, fg, bg); D.para(c, S.c3 || '마지막 부탁이 비었어요', { x: 50 * u, y: H * 0.62, w: 78 * u, size: 7 * u, weight: 600, align: 'center', track: -0.03, max: 2, fill: fg }); } else D.para(c, S.c1 || '첫 한마디가 비었어요', { x: 8 * u, y: H * 0.24, w: 84 * u, size: 13 * u, weight: 700, track: -0.05, lh: 1.24, max: 4, h: H * 0.6, fill: fg }); }
      }, '영상 장면 ' + (S.cut + 1), 'reel'), h('div.rows3', null, [0, 1, 2].map(i => btn('', () => { S.cut = i; save(); refresh(); }, { 'aria-label': '장면 ' + (i + 1) + ' 보기', 'aria-pressed': String(S.cut === i), 'data-k': 'cu' + i }, 'seg'))), h('span.adm', null, '광고')],
      page: () => [h('div.nav', null, cv((c, a, b) => D.logoLeft(c, sheetS(S.d), 0, 0, a, b, D.surf(S.d, 'w')[1], '#FFFFFF'), S.name + ' 로고', 'lg2')), h('strong.big1', null, S.ph1 || '맨 위 한 줄이 비었어요'), h('p', null, plain(S.vow) + '. ' + why()), h('div.buy', null, S.pb || '단추가 비었어요'), cv((c, w, H) => touch(c, D.PHOTO.bag ? 'bag' : 'sign', w, H), S.name + ' 상품 사진', 'pic'), h('p', null, S.item + ', ' + S.price)],
      word: () => [h('strong.t', null, '손님 후기'), S.revs.slice(0, 2).map(r => h('div.rev', null, stars(r[0]), h('p', null, r[1]))), h('div.rev', null, stars(3), h('p', null, web()[3]), h('div.ans', null, h('b', null, S.name + '의 답'), h('p', null, S.rep || '아직 답이 없어요'))), h('p.sm', null, '별 셋 후기는 답글 연습을 위해 지어낸 예시예요.')],
      back: () => { const g = { both: '너랑 나, 둘 다 ', me: '나는 ', you: '너는 ' }[S.gw]; return [h('div.msg', null, h('p', null, S.name + ' 써 봤어?'), h('p', null, g ? '이 초대로 가면 ' + g + S.gv + (S.gv.endsWith('기') ? ' 할 수 있어' : S.gv === '하나 더' ? ' 받아' : '이야') : '받는 사람을 골라 주세요')), h('div.stamp', { css: { '--n': S.st === '10' ? 5 : 4 } }, h('b', null, S.name + ' 도장 카드'), h('div', null, Array.from({ length: S.st === '10' ? 10 : 8 }, (_, i) => h('i' + (S.st === '10' && i < 2 ? '.on' : '')))), h('p', null, '다 채우면 하나를 드려요'))]; }
    };
    return h('div.phone.' + k, { role: 'group', 'aria-label': '휴대폰 화면, ' + B.WEB.find(x => x[0] === k)[1] }, h('div.scr', null, S1[k]()));
  }

  /* ---------- 화면들. {h, sub, stage, desk, need, cls} ---------- */
  const STEPS = [
    /* 조사 1: 불편 고르기 */
    { ph: 0, id: 'brief', view() {
      const row = (t, on, open, i) => h('li', null, btn([h('b', null, t), open && i >= 0 && h('span', null, '이 불편을 겪는 사람: ' + B.PROBS[i].who)], on, { 'aria-pressed': String(open), 'data-k': 'p' + i }, 'row'));
      return { cls: 'wide', h: '누구의 어떤 불편을 풀까요?', sub: '브랜드는 좋은 생각이 아니라 누군가의 불편에서 시작해요.',
        desk: [h('ul.rows', null, B.PROBS.map((p, i) => row(p.pain, () => { if (S.p !== i && sure()) setProb(i); refresh(); }, S.p === i && !S.own, i)), row('내가 겪은 불편을 쓸래요', () => { if (!S.own && sure()) { const at = S.at; S = Object.assign(fresh(), { at, max: at, own: true, seed: 40 + Math.floor(Math.random() * 50) }); } refresh(); }, S.own, -1)),
          S.own && h('div.form', null, field('어떤 불편인가요', S.pain, 26, v => { S.pain = v; }, '예: 체육복 갈아입을 곳이 멀어요'), field('누가 겪나요', S.who, 14, v => { S.who = v; }, '예: 체육 수업이 있는 학생'), h('p.note', null, '실제 사람 이름이나 학교 이름은 적지 않아요.'))],
        need: () => !S.pain.trim() || !S.who.trim() ? (S.own ? '불편과 겪는 사람을 적어 주세요' : '불편을 하나 골라 주세요') : '' };
    } },
    /* 조사 2: 인터뷰 */
    { ph: 0, id: 'talk', view() {
      const p = prob(), n = p ? p.voices.length : 1; S.q = Math.min(S.q || 0, n - 1);
      const q = S.q, text = p ? p.voices[q][0] : S.quote, need = p ? p.voices[q][1] : S.need, words = text.split(' ').filter(Boolean), mk = S.marks[q] || (S.marks[q] = []), did = mk.length > 0, hit = p ? S.found.includes(q) : did;
      let down = null;
      const mark = e => { const w = e.target.closest && e.target.closest('[data-w]'); if (w) { const i = +w.dataset.w, has = mk.includes(i); if (down == null) down = !has; if (down !== has) { if (down) mk.push(i); else mk.splice(mk.indexOf(i), 1); w.classList.toggle('hot', down); w.setAttribute('aria-pressed', String(down)); save(); } } };
      const quote = h('blockquote.quote', { onpointerdown: e => { down = null; mark(e); if (e.target.releasePointerCapture) try { e.target.releasePointerCapture(e.pointerId); } catch (x) { /* 잡은 것이 없음 */ } }, onpointermove: e => { if (down == null) return; const t = document.elementFromPoint(e.clientX, e.clientY); if (t) mark({ target: t }); }, onpointerup: () => { if (down != null) { down = null; refresh(); } }, onpointercancel: () => { down = null; } },
        words.map((w, i) => [h('button.w' + (mk.includes(i) ? '.hot' : ''), { type: 'button', 'data-w': i, 'data-k': 'w' + i, 'aria-pressed': String(mk.includes(i)), onclick: e => { if (e.detail === 0) { const a = mk.indexOf(i); if (a < 0) mk.push(i); else mk.splice(a, 1); save(); refresh(); } } }, w), ' ']));
      const all = p ? p.voices.every((v, i) => S.found.includes(i)) : did && S.need.trim();
      const guess = p && did && !hit && [h('h2', null, '이 손님에게 진짜 필요한 것은?'), pick([0, 1, 2].map(i => (i * 2 + q + S.p) % 3).map(i => [p.voices[i][1], i]), S.miss, i => { if (i === q) { S.found.push(q); S.miss = -1; } else S.miss = i; save(); refresh(); }, '진짜 필요', 'opts col'), S.miss >= 0 && h('p.note', { role: 'status' }, '이 손님은 그 말을 하지 않았어요. 줄 그은 곳을 다시 읽어 보세요.')];
      return { h: p ? '손님 세 명의 말을 들어요' : '한 사람에게 직접 물어보세요', sub: p ? '중요한 말에 손가락으로 줄을 긋고, 말 속에 숨은 진짜 필요를 찾아요.' : '옆 친구에게 묻고, 한 말을 그대로 적어요.',
        stage: [h('div.voice' + (hit ? '.hit' : ''), null, p && h('p.count', null, S.who + ' ' + (q + 1) + ' / ' + n), text ? quote : h('p.empty', null, '들은 말을 적으면 여기에 나타나요.'), hit && need && h('p.truth', null, h('span', null, '진짜 필요한 것'), h('strong', null, need)))],
        desk: p ? [guess, q < n - 1 && hit && !all ? btn('다음 손님 만나기 (' + (q + 2) + '/' + n + ')', () => { S.q++; S.miss = -1; save(); refresh(true); }, { 'data-k': 'nq' }, 'btn line') : null,
          all && h('div', null, h('h2', null, '우리는 누구의 말에 답할까요?'), pick(p.voices.map((v, i) => [v[1], i]), S.pick, v => { S.pick = v; S.need = p.voices[v][1]; S.q = v; save(); refresh(); }, '답할 말', 'opts col'))]
          : [field('그 사람이 한 말', S.quote, 46, v => { if (v !== S.quote) { S.marks[0] = []; } S.quote = v; clearTimeout(S.tq); later(() => refresh(), 900); }, '예: 화장실에서 갈아입다가 늦어요'), did && field('그래서 진짜 필요한 것은', S.need, 24, v => { S.need = v; }, '예: 교실 가까이에서 갈아입을 곳')],
        need: () => p ? (!did ? '중요한 말에 줄을 그어 보세요' : !hit ? '진짜 필요한 것을 골라 주세요' : !all ? '다음 손님도 만나 보세요' : S.pick < 0 ? '답할 말을 하나 골라 주세요' : '') : !S.quote.trim() ? '들은 말을 적어 주세요' : !did ? '중요한 말에 줄을 그어 보세요' : !S.need.trim() ? '진짜 필요한 것을 적어 주세요' : '' };
    } },
    /* 조사 3: 시장 지도 */
    { ph: 0, id: 'map', view() {
      if (!S.alts.length) layAlts();
      const say = h('p.read', { role: 'status' }), A = S.axes.map(a => B.AXES[a]);
      const tell = () => { const r = read(); say.replaceChildren(...(!r ? ['아래 「우리」를 지도 위로 끌어 놓아 보세요. 다른 이름표도 생각과 다르면 옮길 수 있어요.'] : r.top ? [h('b', null, '둘 다 최고예요. '), '다 잘한다는 말은 아무도 믿지 않아요. 하나는 조금 양보해 보세요.'] : r.close ? [h('b', null, r.near.n + ' 바로 옆이에요. '), '손님이 둘을 구별하기 어려워요.'] : r.win ? [h('b', null, r.near.n + '보다 ' + (r.both ? S.axes.map(a => B.VOWS[a][0]).join(', ') : B.VOWS[r.k][0]) + '. '), '빈자리를 찾았어요.'] : [h('b', null, r.near.n + '보다 나은 점이 없어요. '), '오른쪽이나 위로 옮겨 보세요.'])); };
      const plot = h('div.plot', null, h('i.ax'), h('i.ay'), h('span.e', null, A[0][1]), h('span.wst', null, A[0][0]), h('span.n', null, A[1][1]), h('span.s', null, A[1][0]));
      const dot = (o, me) => { const e = btn(me ? '우리' : o.n, null, { 'data-k': me ? 'me' : 'a' + o.n, 'aria-label': (me ? '우리' : o.n) + ', 화살표 단추로 옮겨요' }, me ? 'dot me' : 'dot'); const put = () => { const q = me ? S.me || [0.13, -0.13] : o.xy; e.style.left = q[0] * 100 + '%'; e.style.bottom = q[1] * 100 + '%'; }; put();
        const set = (x, y) => { const q = [D.clamp(x, 0.04, 0.96), D.clamp(y, 0.04, 0.96)]; if (me) S.me = q; else o.xy = q; put(); tell(); };
        e.addEventListener('pointerdown', ev => { ev.preventDefault(); e.focus({ preventScroll: true }); e.setPointerCapture(ev.pointerId); e.classList.add('drag'); const mv = m => { const b = plot.getBoundingClientRect(); set((m.clientX - b.left) / b.width, 1 - (m.clientY - b.top) / b.height); }, up = () => { e.classList.remove('drag'); e.removeEventListener('pointermove', mv); applyMap(); save(); gate(); }; e.addEventListener('pointermove', mv); e.addEventListener('pointerup', up, { once: true }); e.addEventListener('pointercancel', up, { once: true }); });
        e.addEventListener('keydown', ev => { const k = { ArrowLeft: [-0.05, 0], ArrowRight: [0.05, 0], ArrowUp: [0, 0.05], ArrowDown: [0, -0.05] }[ev.key]; if (k) { ev.preventDefault(); const q = me ? S.me || [0.5, 0.5] : o.xy; set(q[0] + k[0], q[1] + k[1]); applyMap(); save(); gate(); } }); return e; };
      plot.append(...S.alts.map(o => dot(o)), dot(null, true)); tell();
      return { h: '시장 지도에서 빈자리를 찾아요', sub: '손님이 지금 쓰는 방법을 피해, 아무도 없는 자리로 「우리」를 끌어 놓아요.', stage: [h('div.plotw', null, plot)],
        desk: [say, h('h2', null, '손님에게 중요한 기준 둘'), h('div.opts.six', { role: 'group', 'aria-label': '기준 둘' }, B.AXES.map((a, i) => btn(a[2], () => { if (S.axes.includes(i)) return; S.axes = [S.axes[1], i]; S.me = null; layAlts(); save(); refresh(); }, { 'aria-pressed': String(S.axes.includes(i)), 'data-k': 'ax' + i }))),
          S.own && field('손님이 지금 쓰는 방법', S.alts[0].n, 12, v => { S.alts[0].n = v || '그냥 참기'; S.alt0 = v; document.querySelector('.dot:not(.me)').textContent = S.alts[0].n; tell(); applyMap(); }, '예: 화장실 쓰기')],
        need: () => { const r = read(); return !r ? '「우리」를 지도에 놓아 주세요' : r.top ? '하나는 조금 양보해 주세요' : r.close || !r.win ? '손님이 구별할 수 있는 자리로 옮겨 주세요' : ''; } };
    } },
    /* 전략 1: 한 문장 */
    { ph: 1, id: 'place', view() {
      applyMap(); const p = prob(), cur = S.slot || 'item', v = B.VOWS[S.vk == null ? S.axes[0] : S.vk];
      const L = { who: ['손님', p ? [p.who] : [], 14], item: ['무엇을 파나요', p ? p.items : [], 14], alt: ['무엇과 다른가요', S.alts.map(a => a.n), 12], vow: ['손님에게 할 약속', B.VOWS.map(x => x[1]), 22], proof: ['약속을 지킬 근거', v[2], 24], price: ['값', B.PRICES, 10] };
      const slot = k => btn(plain(S[k]) || '____', () => { S.slot = k; refresh(); }, { 'aria-pressed': String(cur === k), 'aria-label': L[k][0] + ': ' + (S[k] || '비어 있음'), 'data-k': 'sl' + k }, 'slot');
      const glue = (k, t) => h('span.glue', null, slot(k), t);
      const set = val => { S[cur] = val; if (cur === 'vow') { const i = B.VOWS.findIndex(x => x[1] === val); if (i >= 0) { S.vk = i; S.proof = B.VOWS[i][2][0]; } } save(); refresh(); }, tail = (w, a, b) => josa(plain(w) || '것', a, b).slice((plain(w) || '것').length), vague = /모두|누구나|최고|세계|다양/.test(S.who + S.vow);
      return { h: '전략을 한 문장으로 세워요', sub: '밑줄을 눌러 손님의 필요에 맞게 고쳐요.',
        stage: [h('div.plan', null, h('p.truth', null, h('span', null, '손님에게 진짜 필요한 것'), h('strong', null, plain(S.need))), h('p.sent', null, glue('who', '에게'), ' 우리는 ', glue('item', tail(S.item, '이에요', '예요') + '.'), ' ', glue('alt', tail(S.alt, '과', '와')), ' 달리 ', glue('vow', '.'), ' ', glue('proof', '.'), ' 값은 ', glue('price', tail(S.price, '이에요', '예요') + '.')))],
        desk: [h('h2', null, L[cur][0]), L[cur][1].length > 0 && pick(L[cur][1].map(x => [plain(x), x]), S[cur], set, L[cur][0], cur === 'vow' || cur === 'proof' ? 'opts col' : 'opts'), field('직접 쓰기', S[cur], L[cur][2], x => { S[cur] = x; const b = document.querySelector('[data-k=sl' + cur + ']'); if (b) b.textContent = plain(x) || '____'; }), vague && h('p.note', null, '「모두」나 「최고」 같은 말은 아무도 기억하지 못해요. 한 사람을 떠올리며 좁혀 보세요.')],
        need: () => ['who', 'item', 'alt', 'vow', 'proof', 'price'].some(k => !S[k].trim()) ? '빈 밑줄을 채워 주세요' : '' };
    } },
    /* 전략 2: 성격 */
    { ph: 1, id: 'tone', view() {
      const hi = h('p.hello', { 'aria-live': 'off' }), ru = h('p.read'), box = h('div.tone', null, cv((c, w, H) => {
        const d = D.design(S.vec), [bg, fg] = D.surf(d, 'm'); D.ground(c, d, 'm', 0, 0, w, H); D.press(c, d, S.item ? S.item.replace(/\s/g, '').slice(0, 5) : '브랜드', w * 0.12, H * 0.14, w * 0.76, H * 0.46, fg, bg, 'w'); box.style.color = fg;
        hi.textContent = '「' + hello() + '」'; hi.style.fontFamily = d.font === 'serif' ? 'var(--serif)' : 'var(--sans)'; hi.style.fontWeight = D.clamp(d.wght, 300, 700); ru.replaceChildren(h('b', null, '우리 말투: '), rules().join('. ') + '.');
      }, '성격에 따라 모양이 바뀌는 글자'), hi);
      return { h: '브랜드가 사람이라면?', sub: '막대를 움직이면 글자, 색, 말투가 함께 바뀌어요. 성격이 디자인을 정해요.', stage: [box],
        desk: [B.TONES.map((t, i) => slide('성격 ' + (i + 1), t[0], t[1], S.vec[i], v => { S.vec[i] = v; S.moved = true; S.d = null; gate(); }, i)), ru], need: () => !S.moved ? '막대를 하나라도 움직여 보세요' : '' };
    } },
    /* 디자인 1: 이름과 한마디 */
    { ph: 2, id: 'name', view() {
      const p = prob(), sg = p ? p.says : [plain(S.vow) , '이제 걱정 마세요', '여기 있어요'];
      return { h: '이름을 지어요', sub: '무엇을 하는지, 어떤 소리가 나는지, 손님이 한 말에서 찾아보세요.',
        stage: [h('div.nm', null, cv((c, w, H) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, H); const d = D.design(S.vec); D.logo(c, d, S.name.trim() || '이름', w * 0.1, H * 0.16, w * 0.8, H * 0.42, S.name.trim() ? D.INK : '#D5D9DC', '#FFFFFF', 'w'); if (S.slogan) D.para(c, S.slogan, { x: w / 2, y: H * 0.7, w: w * 0.84, size: 20, weight: 500, align: 'center', max: 2, fill: D.INK, serif: d.font === 'serif' }); }, '지은 이름과 한마디'))],
        desk: [field('브랜드 이름', S.name, 8, v => { S.name = v; }, '짧을수록 기억하기 쉬워요'), p && pick(p.names.map(x => [x, x]), S.name, v => { S.name = v; save(); refresh(); }, '이름 보기'),
          h('h2', null, '이름 시험: 해 보고 통과한 것에 표시해요'), h('div.checks', null, B.CHECKS.map((t, i) => h('label', null, h('input', { type: 'checkbox', checked: S.chk.includes(i), 'data-k': 'ck' + i, onchange: e => { S.chk = S.chk.filter(x => x !== i); if (e.target.checked) S.chk.push(i); save(); gate(); } }), h('span', null, t)))),
          h('h2', null, '한마디'), pick(sg.map(x => [x, x]), S.slogan, v => { S.slogan = v; save(); refresh(); }, '한마디 보기', 'opts col'), field('직접 쓰기', S.slogan, 18, v => { S.slogan = v; }), h('p.note', null, '진짜로 이름을 쓰려면 특허청 「키프리스」에서 같은 상표가 있는지 꼭 찾아봐야 해요.')],
        need: () => !S.name.trim() ? '이름을 지어 주세요' : S.chk.length < 2 ? '이름 시험을 해 보고 두 가지 이상 통과해 주세요' : !S.slogan.trim() ? '한마디를 정해 주세요' : '' };
    } },
    /* 디자인 2: 로고 유형 */
    { ph: 2, id: 'types', view() {
      if (!S.types.length) { S.types = advise(); S.tv = S.types[0]; save(); }
      const t = typeOf(S.tv || S.types[0]), tap = v => { const on = S.types.includes(v); S.tv = v; S.types = on ? S.types.filter(x => x !== v) : [...S.types.slice(-2), v]; S.board = 0; S.re = 0; S.d = null; save(); refresh(); };
      return { h: '로고는 여섯 가지 유형이 있어요', sub: '내 브랜드 이름을 여섯 유형으로 그려 봤어요. 디자인 후보로 받아 볼 유형 셋을 골라요.',
        stage: [h('div.six', { role: 'group', 'aria-label': '로고 유형' }, B.TYPES.map(x => btn([cv((c, w, H) => { const d = make(x[0], S.vec, 0); D.logo(c, d, S.name, w * 0.14, H * 0.13, w * 0.72, H * 0.74, D.INK, '#FFFFFF', x[0] === 'emb' ? 's' : x[0] === 'none' ? 'w' : 'v'); }), h('span', null, x[1])], () => tap(x[0]), { 'aria-pressed': String(S.types.includes(x[0])), 'data-k': 'ty' + x[0] }, 'kind')))],
        desk: [h('p.recall', null, h('b', null, '우리 전략 '), S.who + '에게 ' + plain(S.item) + ', ' + plain(S.vow) + '.'), h('div.about', { role: 'status' }, h('h2', null, t[1]), h('p', null, h('b', null, '실제 예 '), t[2]), h('p', null, h('b', null, '이럴 때 '), t[3]), h('p', null, h('b', null, '조심해요 '), t[4])),
          h('p.note', null, '널리 알려진 로고 67개를 나눠 보니 ' + B.TYPES.map(x => x[1].replace('형', '') + ' ' + x[5]).join(', ') + '개였어요. 나머지 2개는 섞어 쓴 꼴이에요. 진짜 회사도 상황에 따라 심벌과 이름을 함께 또는 따로 써요.')],
        need: () => S.types.length < 3 ? '꼴을 ' + (3 - S.types.length) + '개 더 골라 주세요' : '' };
    } },
    /* 디자인 3: 시안 셋 */
    { ph: 2, id: 'boards', view() {
      const b = boards(), rail = h('div.rail', { tabindex: 0, 'aria-label': '시안 세 장', onscroll: () => { const i = cardAt(rail); if (i !== S.board) { S.board = i; save(); mark(); } } }, b.map(([d, , n], i) => h('div.card', null, cv((c, w, H) => D.board(c, sheetS(d), w, H), '시안 ' + (i + 1) + ', ' + n))));
      const why = h('p.read', { role: 'status' }), tabs = pick([0, 1, 2].map(i => [b[i][2], i]), S.board, i => { S.board = i; save(); go(i); mark(); }, '시안', 'opts three'), go = (i, now) => cardGo(rail, i, now);
      const mark = () => { why.textContent = b[S.board][1]; [...tabs.children].forEach((x, i) => x.setAttribute('aria-pressed', String(i === S.board))); }; mark(); later(() => go(S.board, true), 0);
      return { cls: 'big', h: '디자인 후보 셋이 도착했어요', sub: '디자인 회사에서는 「시안」이라고 불러요. 예쁜 것보다 전략에 맞는 것을 골라요.', stage: [rail], desk: [tabs, h('p.recall', null, h('b', null, '우리 전략 '), S.who + '에게 ' + plain(S.item) + ', ' + plain(S.vow) + '.'), why, btn('같은 유형으로 다시 받기', () => { S.re++; S.d = null; save(); refresh(); }, { 'data-k': 'again' }, 'link')], need: () => '' };
    } },
    /* 디자인 4: 로고 다듬기 */
    { ph: 2, id: 'logo', view() {
      const d = S.d, tab = S.tab || 'sym', set = o => { Object.assign(S.d, o); save(); refresh(); }, st = () => sheetS(S.d), th = o => cv((c, w, H) => { const q = { ...S.d, ...o }; D.symbol(c, q, S.name, w * 0.18, H * 0.18, w * 0.64, D.INK, '#FFFFFF'); }), warn = h('p.note');
      const chars = window.Chars || [], tools = {
        sym: () => { const ord = picOrder(), pg = S.page || 0, tiles = (list, key, on, name) => h('div.tiles', null, list.map(n => btn(th(key(n)), () => on(n), { 'aria-pressed': String(name(n, true)), 'aria-label': name(n), 'data-k': 'm' + n }, 'tile'))), more = (f, t) => btn(t, f, { 'data-k': 'more' }, 'link'), way = M.pick(d.seed)[0];
          const picks = () => [tiles(Array.from({ length: 10 }, (_, i) => ord[(pg * 10 + i) % 24]), n => ({ sym: 'pic', pbox: 'none', pic: n }), n => set({ pic: n }), (n, on) => on ? d.pic === n : M.PICS[n] + ' 그림'), more(() => { S.page = pg + 1; save(); refresh(); }, '다른 그림 열 개 더')];
          return [pick([['그림', 'pic'], ['추상', 'mod'], ['첫 글자', 'ini'], ['캐릭터', 'char'], ['휘장', 'emb'], ['글자만', 'none']], d.sym, v => { S.page = 0; set({ sym: v, lock: v === 'none' ? 'w' : v === 'emb' ? 's' : d.lock === 'w' || d.lock === 's' ? 'v' : d.lock }); }, '로고 유형', 'opts six3'),
            d.sym === 'pic' && [picks(), pick([['틀 없음', 'none'], ['동그라미', 'circle'], ['둥근 네모', 'soft']], d.pbox, v => set({ pbox: v }), '틀')],
            d.sym === 'mod' && [h('h2', null, '만드는 방법'), pick(M.WAYS.map((w, i) => [w[0], i]), way, i => set({ seed: i + 6 * M.pick(d.seed)[1] }), '만드는 방법', 'opts six3'), h('p.note', null, M.WAYS[way][1] + '. 실제 예: ' + M.WAYS[way][2]), tiles([0, 1, 2, 3].map(k => way + 6 * k), n => ({ seed: n }), n => set({ seed: n }), (n, on) => on ? d.seed % M.NA === n : M.WAYS[way][0] + ' ' + (M.pick(n)[1] + 1))],
            d.sym === 'ini' && [pick([['초성 ' + D.first(S.name), false], ['글자 ' + D.first(S.name, true), true]], d.whole, v => set({ whole: v }), '첫 글자'), pick([['동그라미', 'circle'], ['네모', 'square'], ['둥근 네모', 'soft'], ['틀 없음', 'none']], d.box, v => set({ box: v }), '틀'), pick([['그대로', ''], ['비스듬히 자르기', 'slash'], ['띠로 나누기', 'line']], d.cut, v => set({ cut: v }), '다르게 할 한 곳')],
            d.sym === 'emb' && [h('h2', null, '가운데 그림'), picks()],
            d.sym === 'none' && [h('h2', null, '딱 한 곳만 다르게'), pick([['그대로', ''], ['마침점', 'dot'], ['웃는 밑줄', 'smile'], ['네모에 담기', 'box'], ['한 줄 자르기', 'cut']], d.mk, v => set({ mk: v }), '다르게 할 한 곳')],
            d.sym === 'char' && [h('div.tiles', null, chOrder().slice((S.cp || 0) * 10 % 70, (S.cp || 0) * 10 % 70 + 10).map(n => btn(th({ ch: n }), () => set({ ch: n }), { 'aria-pressed': String(d.ch === n), 'aria-label': chars.length ? chars[Math.floor(n / 12)][1][n % 12][0] : '캐릭터 ' + n, 'data-k': 'c' + n }, 'tile'))), btn('다른 캐릭터 열 개 더', () => { S.cp = (S.cp || 0) + 1; save(); refresh(); }, { 'data-k': 'morec' }, 'link'), h('p.note', null, '캐릭터는 생성형 AI로 미리 그려 둔 그림이에요.')],
            d.sym !== 'none' && d.sym !== 'char' && ruler()]; },
        type: () => [pick([['고딕', 'sans'], ['명조', 'serif'], ...(M.can(S.name) ? [['도형 글자', 'geo']] : [])], d.font, v => set({ font: v }), '글꼴'), slide('굵기', '가늘게', '굵게', (d.wght - 200) / 700, v => { S.d.wght = Math.round(200 + v * 700); }), slide('모서리', '또렷하게', '둥글게', d.round / 0.12, v => { S.d.round = v * 0.12; }), slide('너비', '좁게', '넓게', (d.wide - 0.75) / 0.6, v => { S.d.wide = 0.75 + v * 0.6; }), slide('글자 사이', '붙이기', '띄우기', (d.track + 0.1) / 0.4, v => { S.d.track = v * 0.4 - 0.1; }), slide('기울기', '똑바로', '기울이기', d.slant / 0.28, v => { S.d.slant = v * 0.28; })],
        pal: () => [h('div.pals', { role: 'group', 'aria-label': '색 묶음' }, B.PALS.map((p, i) => btn([h('i', { css: { background: p[1] } }), h('i', { css: { background: p[2] } }), h('i', { css: { background: p[5] } }), h('i', { css: { background: p[3] } }), h('span', null, p[0])], () => set({ pal: i }), { 'aria-pressed': String(d.pal === i), 'data-k': 'pa' + i }, 'pal'))), warn, h('h2', null, '바탕'), pick(B.MATS.map(m => [m[1], m[0]]), d.mat, v => set({ mat: v }), '바탕')],
        lock: () => [pick(d.sym === 'none' ? [['글자만', 'w']] : d.sym === 'emb' ? [['휘장만', 's'], ['이름과 함께', 'v']] : [['위아래로', 'v'], ['옆으로', 'h'], ['글자만', 'w']], d.lock, v => set({ lock: v }), '배치'), h('p.note', null, '간판처럼 옆으로 긴 자리에서는 「옆으로」 놓은 로고가 저절로 쓰여요.')]
      };
      /* 실제 로고와 같은 자로 재 준다 */
      function ruler() { const g = M.gauge((c, x, y, z, f, b) => D.symbol(c, S.d, S.name, x, y, z, f, b)); return h('p.note', null, '우리 심벌은 조각이 ' + g.n + '개' + (g.mir > 0.9 ? '이고 좌우가 같아요. ' : '예요. ') + '실제 심벌 55개를 재 보니 절반은 2개 이하, 열에 여덟은 4개 이하였어요. ' + (g.n > 4 ? '조금 더 덜어 내 볼까요?' : '한눈에 기억하기 좋은 수예요.')); }
      const p = D.pal(d), fg = D.surf(d, 'm')[1]; warn.textContent = (q => '바탕과 글자 색 차이: ' + q.toFixed(1) + '배. ' + (q < 3 ? '3배보다 작아서 멀리서는 잘 안 읽혀요. 다른 색을 골라 보세요.' : '3배가 넘어서 멀리서도 잘 읽혀요.'))(D.contrast(p.m, fg));
      const mini = (l, f) => h('div', null, cv(f), h('span', null, l));
      return { h: '로고를 다듬어요', sub: '작게, 검은색 하나로, 어두운 곳에서도 알아볼 수 있어야 좋은 로고예요.',
        stage: [h('div.logo', null, cv((c, w, H) => { const [bg, f] = D.surf(S.d, 'm'); D.ground(c, S.d, 'm', 0, 0, w, H); D.press(c, S.d, S.name, w * 0.18, H * 0.16, w * 0.64, H * 0.68, f, bg); }, S.name + ' 로고'), h('div.tests', null,
          mini('작게', (c, w, H) => { const [bg, f] = D.surf(S.d, 'w'); c.fillStyle = bg; c.fillRect(0, 0, w, H); D.logo(c, S.d, S.name, w / 2 - 26, H * 0.62 - 10, 52, 20, f, bg, 'h'); }), mini('검은색만', (c, w, H) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, H); c.filter = 'grayscale(1)'; D.logo(c, S.d, S.name, w * 0.16, H * 0.46, w * 0.68, H * 0.4, '#000000', '#FFFFFF', S.d.lock === 'w' ? 'w' : 'h'); c.filter = 'none'; }), mini('어두운 곳', (c, w, H) => { const [bg, f] = D.surf(S.d, 'k'); c.fillStyle = bg; c.fillRect(0, 0, w, H); D.logo(c, S.d, S.name, w * 0.16, H * 0.46, w * 0.68, H * 0.4, f, bg, S.d.lock === 'w' ? 'w' : 'h'); })))],
        desk: [pick([['심벌', 'sym'], ['글자', 'type'], ['색', 'pal'], ['배치', 'lock']], tab, v => { S.tab = v; refresh(); }, '다듬을 곳', 'tabs'), tools[tab]()], need: () => '' };
    } },
    /* 디자인 5: 소리 */
    { ph: 2, id: 'sound', view() {
      if (!S.snd) { S.snd = true; S.notes = (S.vec[0] >= 0.5 ? [2, null, 2, 4, null, null, 4, null] : [4, 3, null, 1, null, 0, null, null]); S.tone = S.vec[1] >= 0.6 ? 2 : S.vec[1] < 0.35 ? 1 : 0; save(); }
      const pads = [], g = h('div.pads', { role: 'group', 'aria-label': '소리 칸. 위로 갈수록 높은 소리' }); for (let r = 4; r >= 0; r--) for (let c = 0; c < 8; c++) { const b = btn('', () => { S.notes[c] = S.notes[c] === r ? null : r; if (S.notes[c] != null) beep(r); S.heard = true; save(); show(); gate(); }, { 'aria-label': (c + 1) + '번째 박자, 높이 ' + (r + 1), 'data-k': 'n' + c + r }, 'pad'); pads.push([b, c, r]); g.append(b); }
      const show = at => pads.forEach(([b, c, r]) => { b.setAttribute('aria-pressed', String(S.notes[c] === r)); b.classList.toggle('now', c === at); }); show();
      const go = () => { timers.forEach(clearTimeout); play(show); S.heard = true; save(); gate(); }, tunes = [['오르막', [0, null, 2, null, 4, null, null, null]], ['내리막', [4, 3, null, 1, null, 0, null, null]], ['통통', [2, null, 2, 4, null, null, 4, null]], ['주고받기', [0, 3, null, null, 1, 4, null, null]]];
      return { h: '3초 소리를 만들어요', sub: '브랜드 성격에 맞춰 하나 놓아 뒀어요. 위로 갈수록 높은 소리, 오른쪽으로 갈수록 나중에 나는 소리예요.', stage: [g], desk: [btn('들어 보기', go, { 'data-k': 'play' }, 'btn line'), h('h2', null, '여기서 시작하기'), pick(tunes.map(t => [t[0], t[1].join()]), S.notes.join(), v => { S.notes = v.split(',').map(x => x === '' ? null : +x); save(); show(); go(); }, '가락'), h('h2', null, '소리의 성격'), pick([['맑게', 0], ['포근하게', 1], ['또렷하게', 2]], S.tone, v => { S.tone = v; save(); refresh(); play(); }, '음색')], need: () => S.notes.every(n => n == null) ? '소리 칸을 하나라도 눌러 주세요' : !S.heard ? '한 번 들어 보세요' : '' };
    } },
    /* 적용 1: 만나는 곳 */
    { ph: 3, id: 'touch', view() {
      const K = [['sign', '간판'], ['bag', '쇼핑백'], ['box', '상자'], ['apron', '앞치마']].filter(k => D.PHOTO[k[0] === 'sign' ? 'off' : k[0]]), cur = K.some(k => k[0] === S.tk) ? S.tk : K[0][0];
      return { cls: 'big', h: '실제로 입혀 봐요', sub: '사진을 눌러 하나씩 바탕과 크기를 정해요. 네 장이 한 브랜드로 보이면 성공이에요.',
        stage: [h('div.four', null, K.map(([k, n]) => btn(cv((c, w, H) => touch(c, k, w, H), n + '에 입힌 ' + S.name), () => { if (cur === k) S.on[k] = { m: 'w', w: 'k', k: 'm' }[S.on[k]]; S.tk = k; S.seen = true; save(); refresh(); }, { 'aria-pressed': String(cur === k), 'aria-label': n + ' 고르기', 'data-k': 't' + k }, 'shot')))],
        desk: [h('h2', null, K.find(k => k[0] === cur)[1]), pick([['대표색 바탕', 'm'], ['흰 바탕', 'w'], ['어두운 바탕', 'k']], S.on[cur], v => { S.on[cur] = v; S.seen = true; save(); refresh(); }, '바탕'), slide('로고 크기', '작게', '크게', S.size[cur], v => { S.size[cur] = v; S.seen = true; gate(); }, 'sz')], need: () => '' };
    } },
    /* 적용 2: 정류장 광고 */
    { ph: 3, id: 'ad', view() {
      if (!S.hook) { S.hookType = 0; S.hook = hooks()[0]; }
      return { cls: 'big', h: '정류장에 광고를 걸어요', sub: '버스를 기다리는 사람은 2초만 봐요. 첫 문장이 붙잡아야 해요.',
        stage: [cv((c, w, H) => street(c, w, H, adA()), '정류장에 걸린 광고: ' + S.hook)],
        desk: [h('h2', null, '첫 문장'), h('div.opts.col', { role: 'group', 'aria-label': '첫 문장' }, hooks().map((t, i) => btn([h('b', null, HT[i]), ' ' + t], () => { S.hookType = i; S.hook = t; S.votes = [0, 0]; S.win = ''; save(); refresh(); }, { 'aria-pressed': String(S.hook === t), 'data-k': 'hk' + i }))), field('직접 쓰기', S.hook, 40, v => { S.hook = v; S.votes = [0, 0]; S.win = ''; }),
          h('h2', null, '무엇을 크게'), pick([['문장', 'text'], ['심벌', 'sym']], S.lay, v => { S.lay = v; save(); refresh(); }, '크게'), pick([['대표색', 'm'], ['흰색', 'w'], ['어두운색', 'k']], S.adBg, v => { S.adBg = v; save(); refresh(); }, '광고 바탕')], need: () => !S.hook.trim() ? '첫 문장을 적어 주세요' : '' };
    } },
    /* 적용 3: 인터넷 다섯 자리 */
    { ph: 3, id: 'web', view() {
      const w = B.WEB[S.wt], k = w[0], made = madeWeb();
      return { h: '인터넷에 가게를 열어요', sub: '손님은 검색하고, 멈추고, 따져 보고, 믿은 다음 다시 와요. 다섯 자리를 직접 만들어요.', stage: [phone(k)],
        desk: [h('div.opts.tabs.five', { role: 'group', 'aria-label': '만들 자리' }, B.WEB.map((x, i) => btn([x[1], made[i] && h('span.ok', null, ' 완성')], () => { S.wt = i; save(); refresh(); const d = root.querySelector('.desk'); if (d) d.scrollTop = 0; }, { 'aria-pressed': String(i === S.wt), 'data-k': 'wt' + i }))),
          h('div.make', null, MAKE[k]()), h('div.case', null, h('h2', null, '진짜 회사는 이렇게 했어요'), h('p', null, w[4]), h('p.note', null, '더 찾아볼 말: 「' + w[3] + '」. ', h('a', { href: w[6], target: '_blank', rel: 'noopener noreferrer' }, '출처: ' + w[5])))],
        need: () => { const m = madeWeb(), i = m.indexOf(false); return S.ask === 0 ? '별점을 선물로 사는 부탁은 쓸 수 없어요' : i < 0 ? '' : '「' + B.WEB[i][1] + '」 자리를 아직 안 만들었어요'; } };
    } },
    /* 출시 1: 손님 시험 */
    { ph: 4, id: 'test', view() {
      const v = S.votes, sum = v[0] + v[1], one = (k, i, o) => h('div.ab', null, cv((c, w, H) => D.poster(sheetS(S.d), o)(c, w, H), k + '안: ' + o.hook), btn([k + '에 한 표', h('b.num', null, v[i] + '표')], () => { v[i]++; save(); refresh(); }, { 'data-k': 'v' + k }, 'btn line'));
      return { cls: 'big', h: '열기 전에 손님에게 물어요', sub: '딱 하나만 다른 두 안을 보여 주고, 친구들에게 한 표씩 받아요.', stage: [h('div.duo', null, one('A', 0, adA()), one('B', 1, adB()))],
        desk: [pick([['첫 문장만 달라요', 'hook'], ['바탕색만 달라요', 'bg']], S.diff, x => { S.diff = x; S.votes = [0, 0]; S.win = ''; save(); refresh(); }, '다른 점'), S.diff === 'hook' && [h('h2', null, 'B안의 첫 문장'), pick(hooks().filter(t => t !== adA().hook).map(t => [t, t]), adB().hook, t => { S.hookB = t; S.votes = [0, 0]; S.win = ''; save(); refresh(); }, 'B 문장', 'opts col'), field('직접 쓰기', S.hookB, 40, t => { S.hookB = t; S.votes = [0, 0]; S.win = ''; })], sum > 0 && [h('h2', null, '어느 안으로 열까요?'), pick([['A안', 'a'], ['B안', 'b']], S.win, x => { S.win = x; save(); refresh(); }, '고른 안'), S.win && field('고른 까닭 한 줄', S.why, 34, t => { S.why = t; }, '예: 무엇을 파는지 바로 알겠대요'), h('p.note', null, sum < 10 ? sum + '표는 아직 힌트일 뿐이에요. 왜 골랐는지 한 명에게 꼭 물어보세요.' : '표가 모였어요. 숫자와 함께 고른 까닭도 들어 보세요.')]], need: () => !sum ? '친구에게 보여 주고 표를 받아 보세요' : !S.win ? '어느 안으로 열지 골라 주세요' : !S.why.trim() ? '고른 까닭을 한 줄 적어 주세요' : '' };
    } },
    /* 출시 2: 친구가 손님이 되어 걷는다 */
    { ph: 4, id: 'path', view() {
      const n = S.walk, on = n >= 0 && n < 5, tot = S.stops.length, got = B.WEB.map((x, i) => S.stops.filter(s => s[0] > i).length);
      if (on) {
        const ask = ['이 제목을 눌러 볼래요?', '더 알고 싶어졌어요?', '이 단추를 눌러 볼래요?', '이 가게를 믿을 수 있어요?', '친구에게도 보낼래요?'][n];
        return { h: '지금은 손님이에요', sub: '내 휴대폰이라고 생각하고, 마음 가는 대로 눌러 보세요.', stage: [phone(B.WEB[n][0], true)],
          desk: S.ending ? [h('h2', null, '왜 그만봤어요?'), pick(WHY.map(x => [x, x]), '', v => { S.stops.push([n, v]); S.walk = 9; S.ending = false; save(); refresh(); }, '까닭', 'opts col')]
            : [h('p.count', null, (n + 1) + ' / 5  ' + B.WEB[n][1]), h('h2', null, ask), h('div.two', null, btn(['눌러 볼래요', '더 볼래요', '눌러 볼래요', '믿어요', '보낼래요'][n], () => { if (n < 4) S.walk++; else { S.stops.push([5, '']); S.walk = 8; } S.cut = 0; save(); refresh(); if (S.walk === 1) [1, 2].forEach(i => later(() => { if (S.walk !== 1) return; S.cut = i; const p = root.querySelector('.phone'); if (p) p.replaceWith(phone('clip', true)); }, i * 1900)); }, { 'data-k': 'yes' }, 'btn go'), btn('그만 볼래요', () => { S.ending = true; save(); refresh(); }, { 'data-k': 'no' }, 'btn line'))], need: () => '손님이 끝까지 걸을 때까지 기다려요' };
      }
      const drop = got.map((g, i) => (i ? got[i - 1] : tot) - g), bad = tot ? drop.indexOf(Math.max(...drop)) : -1, why = bad >= 0 ? S.stops.filter(s => s[0] === bad).map(s => s[1]) : [];
      const bars = h('ol.bars', { 'aria-label': '자리마다 지나간 손님' }, B.WEB.map((x, i) => h('li', { css: { '--w': tot ? got[i] / tot : 0 } }, h('span', null, x[1]), h('i'), h('b', null, tot ? got[i] + '명' : '0명'))));
      const last = n === 8 && [h('h2', null, '끝까지 온 손님께 후기를 부탁해요'), h('p.note', null, '「' + ASK[S.ask < 1 ? 1 : S.ask][0] + '」'), pick([1, 2, 3, 4, 5].map(x => [x + '점', x]), S.star, v => { S.star = v; save(); refresh(); }, '별점'), field('손님이 쓰는 한 줄', S.line || '', 40, v => { S.line = v; }, '이름은 적지 않아요'), btn('후기 남기기', () => { if (S.star && (S.line || '').trim()) S.revs.unshift([S.star, S.line.trim()]); S.walk = 9; S.star = 0; S.line = ''; save(); refresh(); }, { 'data-k': 'rv' }, 'btn line')];
      return { h: '친구가 손님이 되어 걸어 봐요', sub: '휴대폰을 친구에게 넘겨요. 어디에서 멈추는지 보면 고칠 곳이 보여요.', stage: [last ? phone('word') : h('div.walk', null, h('p', null, tot ? '걸어 본 손님 ' + tot + '명 가운데 자리마다 지나간 사람' : '아직 걸어 본 손님이 없어요'), bars)],
        desk: [last || [btn(tot ? '다른 친구에게 넘기기' : '친구에게 넘기기', () => { S.walk = 0; S.ending = false; save(); refresh(); }, { 'data-k': 'walk' }, 'btn line'),
          tot > 0 && (why.length ? [h('h2', null, '「' + B.WEB[bad][1] + '」에서 가장 많이 멈췄어요'), h('p', null, [...new Set(why)].map(x => '「' + x + '」').join(', ') + '라고 했어요. 여기부터 고쳐요.'), btn(B.WEB[bad][1] + ' 고치러 가기', () => { S.wt = bad; go(STEPS.findIndex(s => s.id === 'web'), false); }, { 'data-k': 'fix' }, 'link')] : [h('h2', null, '모두 끝까지 왔어요'), h('p', null, '우리를 잘 아는 친구라서 그럴 수도 있어요. 처음 듣는 사람에게도 보여 주세요.')]),
          tot > 0 && tot < 5 && h('p.note', null, tot + '명은 아직 힌트예요. 다섯 명쯤 걸어 보면 되풀이되는 까닭이 보여요.')]], need: () => !tot ? '한 명이라도 걸어 보게 해 주세요' : '' };
    } },
    /* 출시 3: 불 켜기 */
    { ph: 4, id: 'open', view() { return { cls: 'full', open: true, h: '', stage: [], desk: [], need: () => '' }; } },
    /* 출시 4: 가이드 */
    { ph: 4, id: 'guide', view() {
      const P = pages(), rail = h('div.rail.book', { tabindex: 0, 'aria-label': '브랜드 가이드 ' + P.length + '쪽', onscroll: () => { const i = cardAt(rail); no.textContent = (i + 1) + ' / ' + P.length + '  ' + P[i][0]; S.pg = i; } }, P.map(([t, f]) => h('div.card', null, cv((c, w, H) => { c.save(); c.scale(w / 1080, w / 1080); f(c); c.restore(); }, '가이드: ' + t)))), no = h('p.count', null, '1 / ' + P.length + '  ' + P[0][0]);
      return { cls: 'big', h: S.name + '의 브랜드 가이드', sub: '누가 만들어도 같은 브랜드로 보이게 하는 약속이에요. 옆으로 넘겨 보세요.', stage: [rail],
        desk: [no, h('div.two', null, btn('가이드 저장', () => keep(P, 'all'), { 'data-k': 'sv' }, 'btn go'), btn('이 쪽만 저장', () => keep(P, S.pg || 0), { 'data-k': 'sp' }, 'btn line')), btn('결과 한눈에 보기', () => { location.hash = 'done'; }, { 'data-k': 'dn' }, 'link'), h('h2', null, '1분 발표'), h('p.speech', null, speech()), h('h2', null, '한 달 뒤 다시 볼 것'), h('ul.plain', null, ['손님이 정말 「' + S.need + '」 때문에 왔는지 물어보기', '검색부터 단골까지, 손님이 가장 많이 멈춘 자리 하나 고치기', '간판, 봉투, 광고가 가이드와 같은지 맞춰 보기', plain(S.alt) + '도 달라졌는지 지도 다시 그리기'].map(t => h('li', null, t))),
          h('h2', null, '융합진로교육관에서는'), h('p', null, '준비하고 있는 수업에서 이 브랜드로 광고를 직접 찍고, 소리를 녹음하고, 라이브로 출시해요.'), btn('처음부터 새로 만들기', () => { if (demo) return leave(); if (confirm('지금 브랜드를 지우고 새로 시작할까요? 저장하지 않은 것은 사라져요.')) { S = fresh(); save(); location.hash = ''; } }, { 'data-k': 'rs' }, 'link')], need: () => '' };
    } }
  ];
  const LAST = STEPS.length - 1;

  /* ---------- 장면 ---------- */
  function touch(c, k, w, H) {
    const s = sheetS(S.d), t = S.on[k];
    if (k === 'sign') return shop(c, 0, 0, w, H, 'off', [0.5, 0.36, 1.5]);
    D.scene(c, k, 0, 0, w, H, { a: k === 'apron' ? D.bib(s, t, S.size[k]) : D.plate(s, t, k === 'box' ? 's' : null, S.size[k]) }, k === 'apron' ? [0.5, 0.55, 1.05] : [0.5, 0.52, 1.02]);
  }
  /* 가게. 간판에는 가로 로고, 입간판에는 상품과 값 */
  function shop(c, x, y, w, H, key, focus, bare) {
    if (!D.PHOTO[key]) { c.fillStyle = '#16202C'; c.fillRect(x, y, w, H); return; }
    const s = S.d && !bare ? sheetS(S.d) : null, [bg, fg] = s ? D.surf(S.d, S.on.sign) : [];
    D.scene(c, key, x, y, w, H, s ? { sign: D.plate(s, S.on.sign, 'h', S.size.sign), stand: (z, a, b) => { z.fillStyle = bg; z.fillRect(0, 0, a, b); D.logo(z, S.d, S.name, a * 0.2, b * 0.08, a * 0.6, a * 0.6, fg, bg, S.d.sym === 'none' ? 'w' : 's'); D.para(z, S.item, { x: a * 0.1, y: b * 0.5, w: a * 0.8, size: a * 0.2, weight: 800, max: 3, h: b * 0.28, track: -0.04, fill: fg }); D.para(z, S.price, { x: a * 0.1, y: b * 0.82, w: a * 0.8, size: a * 0.15, weight: 600, max: 1, fill: fg }); } } : {}, focus);
  }
  function street(c, w, H, ad, z) {
    if (D.PHOTO.poster) D.scene(c, 'poster', 0, 0, w, H, { a: D.poster(sheetS(S.d), ad) }, [0.5, 0.47, z || 1.12]);
    else { c.fillStyle = '#C9CDD0'; c.fillRect(0, 0, w, H); const h2 = H * 0.92, w2 = h2 / 1.5; c.save(); c.translate((w - w2) / 2, (H - h2) / 2); D.poster(sheetS(S.d), ad)(c, w2, h2); c.restore(); }
  }
  const speech = () => '안녕하세요, ' + S.name + '입니다. 「' + plain(S.pain) + '」, 이런 불편을 겪는 ' + josa(S.who, '을', '를') + ' 만나 보니 진짜 필요한 것은 「' + plain(S.need) + '」이었습니다. 그래서 ' + josa(plain(S.item), '을', '를') + ' 준비했습니다. ' + than() + plain(S.vow) + '. ' + why() + '값은 ' + S.price + '입니다. ' + plain(S.slogan) + '. ' + S.name + '!';

  /* 가이드 아홉 쪽. 1080×1350 */
  function pages() {
    const d = S.d, s = sheetS(d), p = D.pal(d), [bg, fg] = D.surf(d, 'm'), ink = p.k, M = 90, sf = d.font === 'serif';
    const page = (n, t, f) => [t, c => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, 1080, 1350); D.para(c, t, { x: M, y: 74, w: 700, size: 34, weight: 700, fill: ink }); D.para(c, String(n), { x: 1080 - M, y: 74, w: 100, size: 34, weight: 500, align: 'right', fill: ink }); f(c); D.para(c, S.name + ' 브랜드 가이드', { x: M, y: 1262, w: 600, size: 24, weight: 500, fill: '#5B6268' }); }];
    const lab = (c, t, x, y) => D.para(c, t, { x, y, w: 420, size: 25, weight: 500, fill: '#5B6268', max: 1 });
    const no = (c, x, y) => { c.strokeStyle = '#C6352B'; c.lineWidth = 7; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 34, y + 34); c.moveTo(x + 34, y); c.lineTo(x, y + 34); c.stroke(); };
    return [
      ['표지', c => { D.ground(c, d, 'm', 0, 0, 1080, 1350); D.press(c, d, S.name, 210, 250, 660, 620, fg, bg); D.para(c, S.slogan, { x: 540, y: 1010, w: 860, size: 50, weight: 500, align: 'center', serif: sf, max: 2, fill: fg }); D.para(c, '브랜드 가이드', { x: 540, y: 1240, w: 600, size: 28, weight: 500, align: 'center', fill: fg }); }],
      page(1, '전략', c => { D.para(c, S.who + '에게 ' + josa(S.name, '은', '는') + ' ' + josa(plain(S.item), '이에요', '예요') + '. ' + than() + plain(S.vow) + '. ' + why() + '값은 ' + S.price + josa(plain(S.price), '이에요', '예요').slice(plain(S.price).length) + '.', { x: M, y: 210, w: 900, size: 72, weight: 800, track: -0.04, lh: 1.32, max: 8, h: 640, fill: ink }); c.fillStyle = ink; c.fillRect(M, 930, 900, 3); lab(c, '손님의 불편', M, 965); D.para(c, S.pain, { x: M, y: 1008, w: 420, size: 34, weight: 600, max: 3, fill: ink }); lab(c, '진짜 필요한 것', 560, 965); D.para(c, S.need, { x: 560, y: 1008, w: 430, size: 34, weight: 600, max: 3, fill: ink }); }),
      page(2, '성격과 말투', c => { B.TONES.forEach((t, i) => { const y = 250 + i * 104; D.para(c, t[0], { x: M, y, w: 230, size: 32, weight: 500, max: 1, fill: ink }); D.para(c, t[1], { x: 990, y, w: 230, size: 32, weight: 500, max: 1, align: 'right', fill: ink }); c.fillStyle = '#C9CDD0'; c.fillRect(330, y + 19, 420, 4); c.fillStyle = contrast3(p.m) ? p.m : ink; c.beginPath(); c.arc(330 + 420 * S.vec[i], y + 21, 17, 0, 7); c.fill(); }); rules().forEach((t, i) => D.para(c, t, { x: M, y: 700 + i * 92, w: 900, size: 52, weight: 800, track: -0.03, max: 1, fill: ink })); lab(c, '손님에게 건네는 첫인사', M, 930); D.para(c, '「' + hello() + '」', { x: M, y: 975, w: 900, size: 50, weight: 500, serif: true, max: 2, fill: ink }); }),
      page(3, '로고', c => { c.fillStyle = '#F1F3F4'; c.fillRect(M, 170, 900, 520); D.logo(c, d, S.name, 290, 235, 500, 390, D.surf(d, 'w')[1], '#F1F3F4'); c.strokeStyle = '#9AA1A6'; c.lineWidth = 2; c.setLineDash([10, 8]); c.strokeRect(230, 205, 620, 450); c.setLineDash([]); D.para(c, typeOf(d.sym)[1] + ' 로고예요. 점선 안에는 아무것도 넣지 않아요', { x: M, y: 712, w: 900, size: 28, weight: 500, fill: ink }); lab(c, '이렇게는 쓰지 않아요', M, 805);
        [[c2 => { c2.scale(1.45, 0.72); D.logo(c2, d, S.name, 30, 42, 126, 220, D.surf(d, 'w')[1], '#FFFFFF'); }, '늘이기'], [c2 => { c2.translate(140, 115); c2.rotate(-0.32); D.logo(c2, d, S.name, -90, -75, 180, 150, D.surf(d, 'w')[1], '#FFFFFF'); }, '돌리기'], [c2 => { c2.globalAlpha = 0.16; D.logo(c2, d, S.name, 45, 35, 190, 160, D.surf(d, 'w')[1], '#FFFFFF'); }, '흐리게 하기']].forEach(([f, t], i) => { const x = M + i * 310; c.save(); c.beginPath(); c.rect(x, 860, 280, 230); c.clip(); c.fillStyle = '#FFFFFF'; c.fillRect(x, 860, 280, 230); c.translate(x, 860); f(c); c.restore(); c.strokeStyle = '#D5D9DC'; c.lineWidth = 2; c.strokeRect(x, 860, 280, 230); no(c, x + 2, 1112); D.para(c, t, { x: x + 52, y: 1108, w: 230, size: 28, weight: 500, fill: ink }); }); }),
      page(4, '색과 글자', c => { [[p.m, 420, '대표색'], [p.s, 190, '보조색'], [p.a, 140, '곁들임'], [p.k, 150, '어두운색']].reduce((x, [v, w, t]) => { c.fillStyle = v; c.fillRect(x, 170, w, 480); const f = D.on(v, ink); D.para(c, t, { x: x + 18, y: 190, w: w - 28, size: 26, weight: 700, max: 1, fill: f }); D.para(c, v, { x: x + 18, y: 590, w: w - 28, size: 26, weight: 500, max: 1, fill: f }); return x + w; }, M); D.para(c, '대표색을 가장 넓게, 나머지는 거들기만 해요', { x: M, y: 676, w: 900, size: 28, weight: 500, fill: ink }); D.logo(c, { ...d }, S.name, M, 800, 900, 190, ink, '#FFFFFF', 'w'); D.para(c, (sf ? '명조' : d.font === 'geo' ? '도형 글자' : '고딕') + ', 굵기 ' + Math.round(d.wght) + '. 광고와 안내문에도 같은 글꼴을 써요.', { x: M, y: 1050, w: 900, size: 34, weight: 500, serif: sf, max: 2, fill: ink }); }),
      page(5, '만나는 곳', c => { const K = ['sign', 'bag', 'box', 'apron'].filter(k => D.PHOTO[k === 'sign' ? 'off' : k]), one = K.length < 3; K.forEach((k, i) => { c.save(); const w = 440, H = one ? 1020 : 500, x = M + (i % 2) * 460, y = 170 + Math.floor(i / 2) * 520; c.translate(x, y); touch(c, k, w, H); c.restore(); }); }),
      page(6, '광고', c => { const o = finalAd(); c.save(); c.translate(M, 170); D.poster(s, o)(c, 640, 960); c.restore(); const v = S.votes; if (v[0] + v[1]) { D.para(c, '손님 시험', { x: 770, y: 170, w: 220, size: 26, weight: 500, fill: '#5B6268' }); D.para(c, 'A ' + v[0] + '표', { x: 770, y: 215, w: 220, size: 52, weight: 800, max: 1, fill: ink }); D.para(c, 'B ' + v[1] + '표', { x: 770, y: 285, w: 220, size: 52, weight: 800, max: 1, fill: ink }); D.para(c, (S.win === 'b' ? 'B안' : 'A안') + '으로 열었어요. ' + (S.diff === 'hook' ? '첫 문장' : '바탕색') + ' 하나만 다르게 했어요.', { x: 770, y: 385, w: 220, size: 28, weight: 500, max: 6, fill: ink }); }if (S.why) { lab(c, '고른 까닭', 770, 620); D.para(c, S.why, { x: 770, y: 660, w: 220, size: 28, weight: 600, max: 5, fill: ink }); } lab(c, '3초 소리, ' + ['맑게', '포근하게', '또렷하게'][S.tone], 770, 840); S.notes.forEach((n, i) => { c.fillStyle = n == null ? '#C9CDD0' : ink; const H = n == null ? 8 : 50 + n * 48; c.fillRect(770 + i * 27, 1130 - H, 18, H); }); }),
      page(7, '인터넷', c => { [['검색', S.ft], ['영상', S.c1], ['소개', S.ph1 + ' / ' + S.pb], ['후기', S.ask > 0 ? ASK[S.ask][0] : ''], ['단골', ({ both: '둘 다 ', me: '초대한 사람에게 ', you: '초대받은 친구에게 ' }[S.gw] || '') + S.gv]].forEach(([a, b], i) => { const y = 176 + i * 128; c.fillStyle = '#DAD8D3'; c.fillRect(M, y, 900, 2); lab(c, a, M, y + 24); D.para(c, b, { x: 250, y: y + 20, w: 740, size: 38, weight: 700, track: -0.03, max: 2, h: 100, lh: 1.24, fill: ink }); });
        const n = S.stops.length, bw = 640; if (!n) return; c.fillStyle = ink; c.fillRect(M, 830, 900, 3); D.para(c, '친구 ' + n + '명이 손님이 되어 걸어 본 결과', { x: M, y: 852, w: 900, size: 30, weight: 700, max: 1, fill: ink }); B.WEB.forEach((x, i) => { const g = S.stops.filter(s => s[0] > i).length, y = 920 + i * 62; D.para(c, x[1], { x: M, y: y + 4, w: 120, size: 28, weight: 500, max: 1, fill: ink }); c.fillStyle = '#ECEAE6'; c.fillRect(250, y, bw, 40); c.fillStyle = contrast3(p.m) ? p.m : ink; if (n) c.fillRect(250, y, bw * g / n, 40); D.para(c, g + '명', { x: 990, y: y + 4, w: 90, size: 28, weight: 700, align: 'right', max: 1, fill: ink }); }); }),
      ['문을 연 날', c => { c.save(); shop(c, 0, 0, 1080, 1350, D.PHOTO.on ? 'on' : 'off', [0.5, 0.5, 1]); c.restore(); }]
    ];
  }
  const contrast3 = m => D.contrast(m, '#FFFFFF') >= 1.5;

  /* ---------- 저장 ---------- */
  function keep(P, which) {
    const list = which === 'all' ? P : [P[which]], k = which === 'all' ? 0.75 : 1, w = 1080 * k, H = 1350 * k, c = D.canvas(w, H * list.length), x = c.getContext('2d');
    list.forEach(([, f], i) => { x.save(); x.beginPath(); x.rect(0, i * H, w, H); x.clip(); x.translate(0, i * H); x.scale(k, k); f(x); x.restore(); });
    c.toBlob(b => { if (!b) return; const u = URL.createObjectURL(b), nm = (S.name || '브랜드').replace(/[^\w가-힣]/g, '') + (which === 'all' ? '_브랜드가이드' : '_' + P[which][0].replace(/\s/g, '')) + '.png'; const a = h('a', { href: u, download: nm }); document.body.append(a); a.click(); a.remove();
      const dl = $('kept'); dl.replaceChildren(h('p', null, '그림을 저장했어요. 저장이 안 되었으면 아래 그림을 길게 눌러 저장하세요.'), h('img', { src: u, alt: nm }), btn('닫기', () => dl.close(), null, 'btn go')); dl.onclose = () => URL.revokeObjectURL(u); dl.showModal(); }, 'image/png');
  }

  /* ---------- 틀 ---------- */
  const root = $('app'); let need = '', needOf = () => '', gateBtn, gateMsg;
  function theme() { const r = document.documentElement.style, d = S.d && (S.at >= 8 || S.e >= 3) ? S.d : null, q = d ? D.surf(d, 'm') : ['#111315', '#FFFFFF']; r.setProperty('--go', q[0]); r.setProperty('--on', q[1]); }
  function gate() { if (S.at < 0 || !gateBtn) return; need = needOf(); gateBtn.classList.toggle('wait', !!need); if (!need) gateMsg.textContent = ''; }
  function go(i, curtain) { timers.forEach(clearTimeout); timers = []; const was = S.at; S.at = i; S.max = Math.max(S.max, i); save(); if (curtain !== false && i >= 0 && i > was && (was < 0 || STEPS[was].ph !== STEPS[i].ph)) open(STEPS[i].ph); else render(); }
  function steps() { return h('nav.steps', { 'aria-label': '브랜딩 단계' }, B.PHASES.map((p, i) => { const f = STEPS.findIndex(s => s.ph === i), now = STEPS[S.at].ph === i; return btn(p[0], () => go(f, false), { 'aria-current': now ? 'step' : null, disabled: f > S.max && !now, 'data-k': 'ph' + i }, 'ph'); })); }
  function refresh(anim) { const k = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.k : null, dk = root.querySelector('.desk'), y = dk ? dk.scrollTop : 0, wy = scrollY; render(!anim); if (k) { const e = root.querySelector('[data-k="' + CSS.escape(k) + '"]'); if (e) { e.focus({ preventScroll: true }); if (e.type === 'text') e.setSelectionRange(e.value.length, e.value.length); } } const d2 = root.querySelector('.desk'); if (d2) d2.scrollTop = y; scrollTo(0, wy); }

  function render(quiet) {
    painters = []; theme(); document.body.className = ''; if (S.at < 0) { if (location.hash) location.hash = ''; else start(); return; }
    ensure(); const st = STEPS[S.at], v = st.view(); if (v.open) return shopOpen(); needOf = v.need; need = needOf();
    gateMsg = h('p.need', { role: 'status' });
    gateBtn = S.at < LAST && btn(S.at === LAST - 2 ? '가게 문 열러 가기' : '다음', () => { if (need) { gateMsg.textContent = need; return; } go(S.at + 1); }, { 'data-k': 'next' }, 'btn go' + (need ? ' wait' : ''));
    root.className = 'step ' + st.id + ' ' + (v.cls || '') + (quiet ? '' : ' in');
    root.replaceChildren(h('header.top', null, demo ? h('div.demo', null, '완성 예를 보고 있어요 ', btn('내 브랜드 만들기', leave, null, 'link')) : steps()), h('div.say', null, h('h1', { tabindex: -1 }, v.h), h('p', null, v.sub)), ...(v.stage ? [h('div.stage', null, v.stage)] : []), h('div.desk', null, v.desk),
      h('footer.bar', null, gateMsg, h('div', null, btn('이전', () => S.at ? go(S.at - 1, false) : go(-1), { 'data-k': 'prev' }, 'btn quiet'), gateBtn)));
    if (!quiet) { scrollTo(0, 0); root.querySelector('h1').focus({ preventScroll: true }); }
  }
  /* 단계를 여는 장면. 같은 가게가 조금씩 채워진다 */
  function open(ph) {
    ensure(); painters = []; theme(); const p = B.PHASES[ph]; root.className = 'night in'; document.body.className = 'dark';
    root.replaceChildren(cv((c, w, H) => shop(c, 0, 0, w, H, 'off', view(w, H), ph < 3), ph < 3 ? '간판이 빈 가게' : '간판이 달린 가게'), h('div.veil'), h('div.open', null, h('p.step5', null, (ph + 1) + ' / 5'), h('h1', { tabindex: -1 }, p[0]), h('p.lead', null, p[1]), h('p', null, p[2]), h('p.job', null, p[3]), btn('시작하기', () => render(), { 'data-k': 'go' }, 'btn light')));
    root.querySelector('h1').focus({ preventScroll: true }); scrollTo(0, 0);
  }
  /* 휴대폰은 가게를 크게, 넓은 화면은 오른쪽에 */
  const view = (w, H) => w > H ? [0.5, 0.42, 1] : [0.5, 0.5, 1];

  function start() {
    painters = []; timers.forEach(clearTimeout); timers = []; if (location.hash) history.replaceState(null, '', location.pathname + location.search); theme();
    root.className = 'night first in'; document.body.className = 'dark';
    root.replaceChildren(cv((c, w, H) => shop(c, 0, 0, w, H, 'off', view(w, H), true), '저녁 골목의 작은 가게. 간판이 비어 있다'), h('div.veil'), h('div.open', null, h('h1', { tabindex: -1 }, '오늘부터 브랜드'), h('p.lead', null, '빈 간판에 내 브랜드를 걸어요.'), h('p', null, '불편 하나를 고르고, 약속과 이름과 로고를 정하면 가게에 불이 켜져요. 눌러서 고르기만 해도 돼요.'),
      h('div.acts', null, btn(S.e > 0 && S.d ? '이어서 만들기' : '5분 만에 만들기', () => { location.hash = 'easy'; }, { 'data-k': 'easy' }, 'btn light'), btn('완성된 예 보기', () => { location.hash = 'demo'; }, { 'data-k': 'demo' }, 'btn ghost')),
      h('p.more', null, btn('교육관에서는 이렇게 해요', () => { location.hash = 'map'; }, { 'data-k': 'map' }, 'link'), btn('30분 동안 자세히 만들기', () => { location.hash = 'make'; }, { 'data-k': 'make' }, 'link')),
      h('details.teach', null, h('summary', null, '선생님께'), h('p', null, '중·고등학생이 창업한 브랜드를 실제 브랜딩 순서(조사, 전략, 디자인, 적용, 출시와 관리)로 만들어 보는 연습입니다. 사업자 등록, 판매, 결제는 없습니다.'), h('p', null, '학생의 이름, 얼굴, 목소리, 학교를 묻지 않습니다. 쓴 글은 서버로 보내지 않고 이 창을 닫으면 사라집니다. 생성형 AI를 쓰지 않아 나이와 상관없이 직접 할 수 있습니다. 가게와 물건 사진, 캐릭터 그림은 생성형 AI로 미리 만든 것이고, 손님의 말과 지도 위 자리, 별 셋 후기는 지어낸 예시입니다. 인터넷 화면은 흉내만 낸 것이고 실제로 올라가는 글은 없습니다. 실제 회사 이름은 로고 유형을 설명하려고 적었고, 그 회사들의 로고는 쓰지 않았습니다. 인터넷 마케팅 사례의 숫자는 각 회사와 연구소가 밝힌 것입니다.'),
        h('p', null, '참고한 자료: ', [['앨리나 휠러의 브랜딩 다섯 단계', 'https://www.logodesignlove.com/brand-identity-process'], ['제프리 무어의 포지셔닝 문장', 'https://umbrex.com/resources/frameworks/marketing-frameworks/positioning-statement-framework-for-target-who-need-our-brand-is/'], ['에어비앤비 로고를 만든 과정', 'https://www.creativebloq.com/branding/truth-behind-controversial-airbnb-rebrand-91413027'], ['로고 67개의 유형과 조각 수를 센 자료', 'https://simpleicons.org/'], ['상품이 보이는 로고 연구', 'https://westminsterresearch.westminster.ac.uk/item/qx241/a-study-of-597-logos-shows-which-kind-is-most-effective'], ['둥근 로고와 각진 로고 연구', 'https://ira.lib.polyu.edu.hk/handle/10397/64985'], ['후기와 판매 연구', 'https://spiegel.medill.northwestern.edu/How-Online-Reviews-Influence-Sales'], ['도장 카드 실험', 'https://www.coglode.com/nuggets/endowed-progress-effect'], ['초대 보상 사례', 'https://www.referralcandy.com/blog/dropbox-referral-program'], ['광고 표시 기준', 'https://eiec.kdi.re.kr/policy/materialView.do?num=259681'], ['키프리스 안내', 'https://m.korea.kr/news/reporterView.do?newsId=148960054']].map(([t, u], i) => [i ? ', ' : '', h('a', { href: u, target: '_blank', rel: 'noopener noreferrer' }, t)]), '. 글꼴은 원티드 산스와 Noto Serif KR(SIL OFL 1.1).'))));
  }
  /* 출시: 어두운 거리 → 광고 두 마디 → 불이 켜진다 */
  function shopOpen(way) {
    const W = way || { next: ['브랜드 가이드 받기', () => go(S.at + 1)], prev: () => go(S.at - 1, false) };
    document.body.className = 'dark'; root.className = 'night launch in'; let lit = S.lit ? 1 : 0; const o = finalAd();
    const c1 = cv((c, w, H) => shop(c, 0, 0, w, H, 'off', view(w, H)), '불 꺼진 ' + S.name + ' 가게'), c2 = cv((c, w, H) => shop(c, 0, 0, w, H, D.PHOTO.on ? 'on' : 'off', view(w, H)), '불 켜진 ' + S.name + ' 가게', 'lit'), t = h('div.film', { 'aria-live': 'polite' }), box = h('div.open');
    const done = now => { S.lit = true; save(); root.classList.add('islit'); t.replaceChildren(); box.replaceChildren(h('h1', { tabindex: -1 }, josa(S.name, '이', '가') + ' 문을 열었어요'), h('p.lead', null, S.slogan), h('div.acts', null, btn(W.next[0], W.next[1], { 'data-k': 'gd' }, 'btn go'), btn('다시 보기', () => { S.lit = false; shopOpen(way); }, { 'data-k': 're' }, 'btn ghost'))); if (!now) box.querySelector('h1').focus({ preventScroll: true }); };
    const run = () => { box.replaceChildren(); root.classList.add('roll'); const [bg, fg] = D.surf(S.d, o.bg); t.classList.add('on'); t.style.background = bg + (S.d.mat && S.d.mat !== 'flat' ? ' url(img/m_' + S.d.mat + '.webp) center / cover' : ''); t.style.backgroundBlendMode = 'multiply'; t.style.color = fg; const say = (x, sym) => t.replaceChildren(h('div', null, sym && cv((c, w, H) => D.symbol(c, S.d, S.name, 0, 0, Math.min(w, H), fg, bg)), h('p', null, x))); say(o.hook, o.lay === 'sym' && S.d.sym !== 'none'); later(() => say(josa(plain(S.item), '이', '가') + ' 있어요. ' + plain(S.vow) + '.'), 3000); later(() => { t.replaceChildren(); t.classList.remove('on'); t.style.background = ''; play(); root.classList.add('flick'); }, 6000); later(() => { root.classList.remove('roll'); done(); }, 6900); };
    root.replaceChildren(c1, c2, h('div.veil'), t, box);
    if (lit) done(true); else { root.classList.remove('islit'); box.replaceChildren(h('h1', { tabindex: -1 }, '이제 불을 켤 시간이에요'), h('p.lead', null, '10초짜리 첫 광고와 함께 문을 열어요. 소리를 켜고 보세요.'), h('div.acts', null, btn('불 켜기', run, { 'data-k': 'on' }, 'btn light'), btn('이전', W.prev, { 'data-k': 'prev' }, 'btn ghost'))); box.querySelector('h1').focus({ preventScroll: true }); }
  }

  /* ---------- 완성 예 ---------- */
  function full(p, o) {
    const was = S, P = B.PROBS[p]; S = fresh(); setProb(p); S.marks = [[4, 5], [2, 3], [1, 2]]; S.found = [0, 1, 2]; S.chk = [0, 1]; S.snd = true; S.pick = 0; S.need = P.voices[0][1]; layAlts(); S.me = [0.82, 0.8]; S.vec = [0.82, 0.26, 0.62, 0.2]; S.moved = true; S.name = P.names[0]; S.slogan = P.says[0]; applyMap(); Object.assign(S, o || {});
    const ty = S.kind || 'pic'; S.types = [ty, ...['none', 'pic', 'char', 'mod'].filter(x => x !== ty)].slice(0, 3); S.tv = ty; S.board = 0; S.re = S.re || 0; if (!S.d) S.d = make(ty, S.vec, S.re); S.from = [0, S.re, S.types].join('/'); S.hook = S.hook || P.hooks[1]; S.hookType = Math.max(0, P.hooks.indexOf(S.hook));
    S.fq = web()[0]; S.ftk = 0; S.ft = titles()[0][0]; S.c1 = S.hook; S.c2 = 'bag'; S.c3 = ENDS[0]; S.phk = 0; S.ph1 = heads()[0][0]; S.pbk = 0; S.pb = calls()[0][0]; S.ask = 1; S.rpk = 0; S.rep = '알려 주셔서 고마워요. ' + web()[4]; S.gw = 'both'; S.st = '10'; S.heard = true; S.max = LAST; S.at = -1; const out = S; S = was; return out;
  }
  const sample = () => full(0, { name: '꾹꾹', on: { sign: 'm', bag: 'm', box: 'w', apron: 'k' }, me: [0.85, 0.5], vk: 0, vow: B.VOWS[0][1], proof: B.VOWS[0][2][0], win: 'a', votes: [7, 4], why: '교실에서 겪은 일이라 바로 알겠대요', stops: [[5, ''], [2, WHY[3]], [5, ''], [2, WHY[2]], [1, WHY[1]]], revs: [[4, '뛰면서 먹기 좋았어요. 김이 조금 눅눅했어요.']] });
  function leave() { location.hash = ''; }
  /* 다른 파일(easy.js, ops.js)이 쓰는 것 */
  window.Kit = { get s() { return S; }, set s(o) { S = o; }, h, cv, btn, pick, josa, plain, later, cardAt, calm, root, hush, play, save, full, make, prob, sheetS, adA: finalAd, hooks, phone, shop, street, touch, pages, keep, shopOpen, theme, repaint: () => painters.forEach(f => f()), isDemo: () => !!demo,
    begin() { painters = []; timers.forEach(clearTimeout); timers = []; theme(); }, sample() { if (!demo) { demo = S; S = sample(); } },
    detail(at) { S.max = LAST; S.at = at; save(); location.hash = 'make'; } };
  function route() {
    const k = location.hash.slice(1); hush(); document.querySelectorAll('dialog').forEach(d => { d.close(); if (d.id !== 'kept') d.remove(); }); if (demo) { S = demo; demo = null; }
    if (k === 'easy') return window.Easy.open(); if (k === 'map') return window.Ops.open();
    if (k === 'demo') { window.Kit.sample(); return window.Easy.done(); } if (k === 'done' && S.d) return window.Easy.done();
    if (k === 'make') return S.at < 0 ? go(0) : render(); S.at = -1; save(); start();
  }
  addEventListener('hashchange', route);
  window.Studio = { get s() { return S; }, set(o) { Object.assign(S, o); save(); render(); }, STEPS, boards, sheetS };
  Promise.race([Promise.all(['900 20px "Brand Sans"', '500 20px "Brand Serif"'].map(f => document.fonts.load(f, '가나'))), new Promise(r => setTimeout(r, 4000))]).then(() => { route(); document.fonts.ready.then(() => painters.forEach(f => f())); });
})();
