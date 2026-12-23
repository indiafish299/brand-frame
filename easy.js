/* 눌러서 고르는 5분 체험과 결과 한 페이지. 순서는 자세히 만들기와 같다: 조사, 전략, 디자인, 적용, 출시 */
(function () {
  'use strict';
  const B = window.Brand, D = window.Draw, FACE = [36, 32, 19, 18, 13, 1, 3, 35], PAL = [0, 1, 3, 4, 6, 8, 10, 11];
  const FEEL = [['신나게', [0.92, 0.35, 0.62, 0.1]], ['포근하게', [0.5, 0.15, 0.5, 0.25]], ['또렷하게', [0.45, 0.88, 0.8, 0.35]], ['고급스럽게', [0.15, 0.55, 0.22, 0.92]]];
  /* 단계마다 교육관의 방 */
  /* 방 그림, 방 이름, 하는 일, 운영 화면의 [수업, 차례]. 계획서 M-A, M-B 시간표를 따른다. */
  const ROOM = [['edit', '광고 편집실, 1교시', '불편 카드를 고르고, 옆 팀 친구를 손님으로 만나요.', [0, 1]], ['edit', '광고 편집실, 2교시', '다른 팀에게 안 쓸 까닭을 듣고 약속과 값을 정해요.', [0, 2]], ['design', '브랜드 디자인실', '처음 오는 날은 편집실에서 후보 둘, 다시 오는 날은 여기서 셋을 만들어요.', [1, 0]], ['shoot', '광고 촬영실, 2교시', '불편한 장면과 쓰는 장면을 찍고, 3교시에 편집실에서 15초 광고로 이어요.', [0, 2]]];
  let K;
  const go = i => { K.s.e = i; K.save(); draw(); };
  const again = () => { const y = scrollY, k = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.k : null, dk = K.root.querySelector('.desk'), t = dk ? dk.scrollTop : 0; draw(true); if (dk) K.root.querySelector('.desk').scrollTop = t; scrollTo(0, y); if (k) { const e = K.root.querySelector('[data-k="' + CSS.escape(k) + '"]'); if (e) e.focus({ preventScroll: true }); } };
  const set = o => { Object.assign(K.s, o); K.save(); again(); };
  /* 고른 것이 바뀌면 나머지를 다시 채운다 */
  function refill(p, o) { const s = K.s, keep = { e: s.e, feel: s.feel || 0, kind: s.kind || 'pic', re: s.re || 0, vec: FEEL[s.feel || 0][1], price: '3,000원', ...way(p), ...o }; K.s = K.full(p, keep); K.s.e = keep.e; K.save(); }
  const redo = o => { const s = K.s; Object.assign(s, o); s.vec = FEEL[s.feel || 0][1]; const pal = o.pal != null ? o.pal : null; s.d = K.make(s.kind, s.vec, s.re || 0); if (pal != null) s.d.pal = pal; K.s = K.full(s.p, { e: s.e, feel: s.feel, kind: s.kind, re: s.re, vec: s.vec, name: s.name, item: s.item, alt: s.alt, vow: s.vow, vk: s.vk, proof: s.proof, price: s.price, slogan: s.slogan, hook: s.hook, d: s.d, view: s.view }); K.save(); again(); };
  /* 불편마다 다른 점 셋: [기준, 견줄 방법]. 견주어 말이 되는 짝만 둔다 */
  const WAY = [[[0, 0], [2, 1], [5, 0]], [[0, 0], [4, 0], [1, 0]], [[2, 0], [5, 1], [0, 2]], [[2, 0], [3, 1], [1, 0]], [[2, 0], [3, 0], [0, 0]], [[3, 0], [5, 0], [2, 1]], [[2, 0], [5, 1], [0, 0]], [[3, 0], [1, 2], [5, 1]]];
  const way = (p, k) => { const w = WAY[p].find(x => x[0] === k) || WAY[p][0], v = B.VOWS[w[0]]; return { vk: w[0], alt: B.PROBS[p].alts[w[1]], vow: v[0], proof: '' }; };
  const vows = () => WAY[K.s.p].map(w => [B.VOWS[w[0]][0], w[0]]);
  const canName = n => n.trim().length > 0;

  const STEP = [
    () => { const { h, cv, btn } = K, s = K.s; return { cls: 'wide', h: '누구의 어떤 불편을 풀까요?', sub: '하나만 눌러 보세요. 브랜드는 누군가의 불편에서 시작해요.',
      desk: [h('div.pains', null, B.PROBS.map((p, i) => btn([cv((c, w, H) => D.symbol(c, { sym: 'char', ch: FACE[i] }, '', 0, 0, Math.min(w, H), '#000000', '#FFFFFF')), h('b', null, p.pain)], () => { refill(i); again(); }, { 'aria-pressed': String(s.p === i), 'data-k': 'p' + i }, 'pain')))],
      said: s.p >= 0 && h('blockquote.said', null, '「' + B.PROBS[s.p].voices[0][0] + '」'), need: s.p < 0 ? '불편을 하나 눌러 주세요' : '' }; },
    () => { const { h, pick, josa, plain } = K, s = K.s, P = B.PROBS[s.p]; return { h: '무엇을 약속할까요?', sub: '눌러서 바꿔 보세요. 이 한 문장이 이름과 로고, 광고를 정해요.',
      stage: h('p.promise', { 'aria-live': 'polite' }, h('span', null, s.who + '에게 '), h('b', null, josa(plain(s.item), '을', '를')), h('span', null, ' 드려요. ' + s.alt + '보다 '), h('b', null, plain(B.VOWS[s.vk][0])), h('span', null, '. 값은 '), h('b', null, s.price), h('span', null, '이에요.')),
      desk: [h('h2', null, '무엇을 팔까요?'), pick(P.items.map(x => [x, x]), s.item, v => set({ item: v }), '상품'), h('h2', null, '무엇이 다를까요?'), pick(vows(), s.vk, v => set(way(s.p, v)), '다른 점'), h('h2', null, '얼마에 팔까요?'), pick(['1,000원', '3,000원', '5,000원'].map(x => [x, x]), s.price, v => set({ price: v }), '값')] }; },
    () => { const { h, cv, btn, pick } = K, s = K.s, P = B.PROBS[s.p], own = !P.names.includes(s.name) && s.name !== '꾹꾹';
      const inp = h('input', { type: 'text', maxlength: 8, value: own ? s.name : '', placeholder: '직접 짓기', 'aria-label': '이름 직접 짓기', autocomplete: 'off', enterkeyhint: 'done', 'data-k': 'own', oninput: e => { const v = e.target.value.replace(/\s+/g, ' ').trim(); s.name = v || P.names[0]; K.save(); K.root.querySelectorAll('.names .opt').forEach(b => b.setAttribute('aria-pressed', String(b.textContent === s.name))); K.repaint(); } });
      const types = B.TYPES.map(t => [t[0], t[1]]);
      return { cls: 'mark', h: '이름을 고르고 로고를 입혀요', sub: '느낌을 바꾸면 글자와 색이 함께 바뀌어요.',
        stage: cv((c, w, H) => { D.ground(c, s.d, 'm', 0, 0, w, H); const [bg, fg] = D.surf(s.d, 'm'), z = Math.min(w * 0.62, H * 0.95); D.press(c, s.d, s.name, (w - z) / 2, H * 0.17, z, H * 0.66, fg, bg); }, s.name + ' 로고'),
        desk: [h('div.names', null, pick(P.names.map(x => [x, x]), s.name, v => set({ name: v }), '이름'), inp), h('h2', null, '로고'), h('div.kinds', { role: 'group', 'aria-label': '로고 유형' }, types.map(([v, n]) => btn([cv((c, w, H) => { const d = K.make(v, s.vec, s.re || 0); d.pal = s.d.pal; const [bg, fg] = D.surf(d, 'w'); D.logo(c, d, s.name, w * 0.14, H * 0.14, w * 0.72, H * 0.72, fg, bg, v === 'none' ? 'w' : 's'); }), h('span', null, n)], () => redo({ kind: v, pal: s.d.pal }), { 'aria-pressed': String(s.kind === v), 'data-k': 'ty' + v }, 'kindb'))), btn('다른 모양 새로 뽑기', () => redo({ re: (s.re || 0) + 1, pal: s.d.pal }), { 'data-k': 're' }, 'link'),
          h('h2', null, '느낌'), pick(FEEL.map((f, i) => [f[0], i]), s.feel || 0, v => redo({ feel: v }), '느낌'),
          h('h2', null, '색'), h('div.dots', { role: 'group', 'aria-label': '색' }, PAL.map(i => btn('', () => redo({ pal: i }), { 'aria-label': B.PALS[i][0], 'aria-pressed': String(s.d.pal === i), 'data-k': 'c' + i, css: { '--c': B.PALS[i][1], '--a': B.PALS[i][5] } }, 'sw')))] }; },
    () => { const { h, cv, pick, btn } = K, s = K.s, P = B.PROBS[s.p], v = s.view || 'street', V = [['정류장', 'street'], ['간판', 'sign'], ['봉투', 'bag'], ['휴대폰', 'page']];
      return { h: '브랜드를 세상에 알려요', sub: '첫 문장은 발을 멈추게 하고, 한마디는 기억에 남게 해요.', stage: h('div.where', null, v === 'page' ? K.phone('page') : cv((c, w, H) => v === 'street' ? K.street(c, w, H, K.adA(), w < 700 ? 1 : 0) : K.touch(c, v, w, H), { street: '정류장에 걸린 광고', sign: '가게 간판', bag: '쇼핑백' }[v])),
        desk: [pick(V, v, k => set({ view: k }), '어디에 입혀 볼까요', 'tabs'), h('h2', null, '첫 문장'), h('div.opts.col', { role: 'group', 'aria-label': '첫 문장' }, P.hooks.map((x, i) => btn(x, () => set({ hook: x, c1: x, view: 'street' }), { 'aria-pressed': String(s.hook === x), 'data-k': 'hk' + i }))), h('h2', null, '브랜드 한마디'), pick(P.says.map(x => [x, x]), s.slogan, x => set({ slogan: x, view: 'street' }), '한마디')] }; }
  ];

  function draw(quiet) {
    const { h, btn, root } = K, s = K.s; K.begin(); const i = s.e || 0; document.body.className = '';
    if (i >= 4) { s.lit = false; return K.shopOpen({ next: ['결과 보기', () => { location.hash = 'done'; }], prev: () => go(3) }); }
    const v = STEP[i](), R = ROOM[i], msg = h('p.need', { role: 'status' });
    root.className = 'step easy e' + i + ' ' + (v.cls || '') + (quiet ? '' : ' in');
    root.replaceChildren(h('header.top', null, h('nav.steps', { 'aria-label': '브랜딩 단계' }, B.PHASES.map((p, k) => btn(p[0], () => go(k), { 'aria-current': k === i ? 'step' : null, disabled: k > i, 'data-k': 'ph' + k }, 'ph')))), h('div.say', null, h('h1', { tabindex: -1 }, v.h), h('p', null, v.sub)), ...(v.stage ? [h('div.stage', null, v.stage)] : []),
      h('div.desk', null, v.desk, h('button.roomline', { type: 'button', 'data-k': 'room', onclick: () => { s.back = i; K.save(); location.hash = 'map'; } }, h('img', { src: 'img/r_' + R[0] + '.webp', alt: '', width: 1344, height: 756, loading: 'lazy' }), h('span', null, h('b', null, '교육관에서는 ' + R[1]), R[2]))),
      h('footer.bar', null, v.said, msg, h('div', null, btn('이전', () => i ? go(i - 1) : (location.hash = ''), { 'data-k': 'prev' }, 'btn quiet'), btn(i === 3 ? '가게 문 열러 가기' : '다음', () => { if (v.need) { msg.textContent = v.need; return; } go(i + 1); }, { 'data-k': 'next' }, 'btn go' + (v.need ? ' wait' : '')))));
    if (!quiet) { scrollTo(0, 0); root.querySelector('h1').focus({ preventScroll: true }); }
  }

  /* ---------- 결과 한 페이지 ---------- */
  const WORK = [['풀고 싶은 불편 찾기', '브랜드 기획자, 손님의 생각을 조사하는 소비자 조사원'], ['약속과 값 정하기', '브랜드 전략가, 상품 기획자'], ['이름과 로고 만들기', '로고 디자이너, 이름을 짓는 네이미스트'], ['광고 만들기', '광고 기획자, 영상 감독, 광고 문장을 쓰는 카피라이터'], ['가게를 열고 알리기', '브랜드 마케터, 라이브 방송 진행자']];
  function done() {
    K = window.Kit; K.begin(); const { h, cv, btn, root, josa, plain } = K, s = K.s, P = K.pages(), demo = K.isDemo(); document.body.className = 'dark'; root.className = 'result';
    const fg = D.surf(s.d, 'k')[1];
    const rail = h('div.rail.book', { tabindex: 0, 'aria-label': '브랜드 가이드 ' + P.length + '쪽, 옆으로 넘기기' }, P.map(([t, f]) => h('div.card', null, cv((c, w) => { c.save(); c.scale(w / 1080, w / 1080); f(c); c.restore(); }, '가이드: ' + t))));
    const job = h('p.job1', { role: 'status' }), jobs = h('div.opts.col', { role: 'group', 'aria-label': '가장 재미있던 일' }, WORK.map(([t, w], i) => btn(t, e => { jobs.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === e.currentTarget))); job.textContent = '이런 일을 하는 직업: ' + w; }, { 'aria-pressed': 'false', 'data-k': 'j' + i })));
    root.replaceChildren(
      h('section.r-open', null, cv((c, w, H) => K.shop(c, 0, 0, w, H, 'on', w > H ? [0.5, 0.4, 1] : [0.5, 0.5, 1]), '불 켜진 ' + s.name + ' 가게'), h('div.r-t', null, h('h1', { tabindex: -1 }, s.name), h('p', null, s.slogan))),
      h('section.r-say', { css: { color: fg } }, cv((c, w, H) => D.ground(c, s.d, 'k', 0, 0, w, H)), h('p', null, s.p >= 0 && h('q', null, '「' + B.PROBS[s.p].voices[0][0] + '」'), s.who + '에게 ' + josa(plain(s.item), '을', '를') + ' 드려요. ' + (s.proof ? josa(plain(s.alt), '과', '와') + ' 달리 ' : plain(s.alt) + '보다 ') + plain(s.vow) + '. ' + (s.proof ? plain(s.proof) + '. ' : '') + '값은 ' + s.price + '이에요.')),
      h('section.r-mark', null, cv((c, w, H) => D.board(c, K.sheetS(s.d), w, H), s.name + '의 로고와 색'), h('div.r-small', null, ['w', 'k'].map(t => cv((c, w, H) => { const [b, f] = D.surf(s.d, t); c.fillStyle = b; c.fillRect(0, 0, w, H); D.logo(c, s.d, s.name, w * 0.2, H * 0.24, w * 0.6, H * 0.52, f, b, s.d.sym === 'none' ? 'w' : 'h'); }, t === 'w' ? '흰 바탕 로고' : '어두운 바탕 로고')))),
      h('section.r-touch', null, cv((c, w, H) => K.street(c, w, H, K.adA()), '정류장에 걸린 광고: ' + s.hook), cv((c, w, H) => K.touch(c, 'bag', w, H), '쇼핑백'), cv((c, w, H) => K.touch(c, 'apron', w, H), '앞치마'), cv((c, w, H) => K.touch(c, 'box', w, H), '상자')),
      h('section.r-end', null, h('h2', null, '브랜드 가이드'), rail, h('div.acts', null, btn('가이드 저장', () => K.keep(P, 'all'), { 'data-k': 'sv' }, 'btn go'), demo ? btn('내 브랜드 만들기', () => { location.hash = 'easy'; }, { 'data-k': 'mine' }, 'btn line') : btn('이어서 자세히 만들기', () => K.detail(1), { 'data-k': 'more' }, 'btn line')),
        !demo && [h('h2', null, '어떤 일이 가장 재미있었나요?'), jobs, job]),
      h('section.r-hand', null, cv((c, w, H) => D.scene(c, 'leave', 0, 0, w, H, { a: (z, a, b) => { const [bg, f] = D.surf(s.d, 'm'); z.fillStyle = bg; z.fillRect(0, 0, a, b); D.logo(z, s.d, s.name, a * 0.17, b * 0.16, a * 0.62, b * 0.42, f, bg); } }, w > H ? [0.5, 0.5, 1] : [0.53, 0.52, 1.02]), s.name + ' 카드를 벽에 꽂는 모습, AI로 그린 상상도'), h('p', null, '교육관에서는 나갈 때 브랜드 카드를 이 벽에 꽂아요.'), btn('교육관에서는 이렇게 해요', () => { location.hash = 'map'; }, { 'data-k': 'map' }, 'btn')),
      h('p.more.r-more', null, !demo && btn('다른 불편으로 다시 만들기', () => { K.s.e = 0; K.save(); location.hash = 'easy'; }, { 'data-k': 'new' }, 'link'), btn('처음 화면', () => { location.hash = ''; }, { 'data-k': 'home' }, 'link')));
    scrollTo(0, 0); root.querySelector('h1').focus({ preventScroll: true });
  }
  window.Easy = { open() { K = window.Kit; if (K.s.e == null || (K.s.e > 0 && !K.s.d)) K.s.e = 0; if (K.s.e > 3) K.s.e = 3; K.s.at = -1; draw(); }, done, room: i => (ROOM[i] || ROOM[0])[3] };
})();
