/* 교육관에서는 이렇게 해요: 수업마다 언제, 어느 방에서, 무엇을 하고, 무엇이 남는지. 개발 중인 운영계획(6차)을 따른다.
   칸: [때, 방 그림, 방, 제목, 하는 일, 쓰는 것, 남는 것의 그림, 남는 것] */
(function () {
  'use strict';
  const D = window.Draw;
  const PLAN = [
    ['처음 오는 날', '2시간 30분. 넷이 한 팀, 모두 다섯 팀이에요.', [
      ['도착', 'plaza', '손님 광장', '가방을 두고 가게 열 준비를 해요', '벽에 걸린 불편 카드를 둘러봐요.', '가방 칸, 불편 게시판', '', ''],
      ['1교시, 45분', 'edit', '광고 편집실', '손님을 만나고 이름을 지어요', '불편 하나를 골라 창업할 브랜드를 정해요. 옆 팀 친구를 손님으로 만나 언제 겪었는지, 얼마면 써 볼지 물어요. 임시 이름을 짓고, 기획, 디자인, 영상, 마케팅을 나눠 맡아요.', '불편 카드, 회사 보드, 전자칠판', 'say', '누구에게 무엇을 줄지'],
      ['2교시, 45분', 'shoot', '광고 편집실과 촬영실', '로고와 광고 장면을 만들어요', '편집실에서 15명이 약속과 값, 로고, 첫 문장을 만드는 동안 촬영실에서 5명이 광고 장면을 찍어요. 중간에 서로 넘기고 역할을 바꿔서, 한 사람이 두 가지 일을 해 봐요.', '편집 PC, 카메라 3대, 제품 촬영대', 'logo', '약속과 값, 로고, 광고 장면 둘, 첫 문장'],
      ['3교시, 45분', 'edit', '광고 편집실', '15초 광고로 문을 열어요', '장면과 문장, 로고를 이어 15초 광고를 완성해요. 팀마다 2분씩 발표하고 손님 반응을 들어요. 끝으로 어떤 일이 나와 맞았는지 「나의 일 단서」에 적어요.', '편집 PC, 전자칠판, 나의 일 단서', 'ad', '15초 광고와 나의 일 단서'],
      ['나갈 때', 'street', '브랜드 거리', '벽에 우리 브랜드를 걸어요', '손으로 쓴 브랜드 카드를 벽에 꽂고 나가요. 다음에 오는 학생이 그 카드를 봐요.', '카드 끼우는 틀', 'card', '브랜드 카드']]],
    ['더 깊게', '다시 오면 하나를 골라요. 저마다 2시간 30분이에요.', [
      ['디자인', 'design', '브랜드 디자인실', '이름, 로고, 3초 소리', '로고 유형 셋으로 후보를 만들고 하나를 골라 다듬어요. 태블릿 화면 건반으로 3초 소리도 만들어요.', '태블릿, 헤드폰, 스티커 프린터', 'logo', '이름, 로고 파일, 3초 소리, 스티커'],
      ['영상', 'solo', '촬영실, 녹음실, 편집실', '15초 서비스 광고', '장면 세트, 제품 촬영대, 녹색 배경, 녹음실, 편집실 다섯 자리를 7분씩 돌아요. 첫 2초가 서로 다른 광고 두 편을 만들어요.', '카메라, 1인 녹음 부스, 편집 PC', 'ad', '광고 두 편'],
      ['기획', 'stage', '디자인실과 출시 무대', '브랜드 출시 라이브', '디자인실에서 4분짜리 진행표를 쓰고, 무대에서 리허설을 한 뒤 연습 라이브를 해요. 다른 팀은 손님이 되어 댓글을 남겨요. 녹화는 교육관 안에서만 봐요.', '방송 카메라, 화면 전환기, 마이크, 연습용 SNS', 'store', '라이브 녹화본과 손님 반응'],
      ['마케팅', '', '디자인실과 마케팅실', '인터넷 가게와 손님 시험', '검색 제목, 포스터, 소개 페이지, 후기 답글, 초대장까지 다섯 자리를 만들어요. 다른 팀이 손님이 되어 차례로 둘러보고, 어디에서 그만두고 싶었는지 알려 줘요.', '디자인실 PC, 태블릿, 연습용 SNS', 'page', '출시 기획서, 인터넷 다섯 자리, 손님 시험 보고']]],
    ['이틀 과정', '고등학생 16차시, 1학점. 한 차시는 50분이에요.', [
      ['첫날 1~4차시', '', '이어 쓰는 방', '손님을 만나고 브랜드 약속을 세워요', '손님을 두 번 만나 진짜 필요한 것을 찾고, 지금 쓰는 방법과 견주어 약속과 값을 정해요. 이름과 말투도 정해요.', '큰 화면, 태블릿', 'say', '약속 한 문장, 이름, 말투'],
      ['첫날 5~8차시', 'shoot', '편집실과 촬영실', '네 가지 일을 한 번씩 해요', '기획, 디자인, 영상, 마케팅을 한 차시씩 돌아요. 팀에는 로고 후보 넷과 광고 네 컷이 쌓여요.', '편집 PC, 카메라 3대, 디자인 도구', 'logo', '로고 후보 넷, 광고 네 컷'],
      ['둘째 날 9~12차시', 'solo', '편집실, 촬영실, 녹음실', '맡은 일 하나를 끝까지 다듬어요', '가장 맞는 일에 지원해 첫 작품을 만들고, 그 일을 직업으로 하는 사람과 다른 팀의 말을 들은 뒤 고쳐요.', '편집 PC, 1인 녹음 부스', 'ad', '첫 문장이 다른 광고 두 편'],
      ['둘째 날 13~16차시', 'edit', '편집실과 이어 쓰는 방', '열어 보고, 반응을 읽고, 발표해요', '연습용 SNS에 브랜드를 열고 16명의 반응을 읽어요. 팀마다 9분씩 발표하고, 나에게 맞는 일과 배울 과목을 이어 적어요.', '연습용 SNS, 큰 화면', 'store', '출시 보고서와 진로 설계서']]]
  ];
  let tab = 0, at = 0, K;
  function art(k) {
    const { cv, h, josa, plain } = K, s = K.s;
    if (k === 'say') return cv((c, w, H) => { D.ground(c, s.d, 'm', 0, 0, w, H); D.para(c, s.who + '에게 ' + josa(plain(s.item), '을', '를') + ' 드려요. 값은 ' + s.price + '이에요.', { x: w * 0.1, y: H * 0.12, w: w * 0.8, size: w * 0.115, weight: 700, track: -0.04, lh: 1.32, max: 7, h: H * 0.78, fill: D.surf(s.d, 'm')[1] }); }, '전략 문장 예');
    if (k === 'logo') return cv((c, w, H) => D.board(c, K.sheetS(s.d), w, H), '로고 시안 예'); if (k === 'ad') return cv((c, w, H) => { D.poster(K.sheetS(s.d), K.adA())(c, w, H); }, '광고 예');
    if (k === 'page') return h('div.mini', null, K.phone('page'));
    if (k === 'store') return cv((c, w, H) => K.shop(c, 0, 0, w, H, 'on', [0.5, 0.42, 1.25]), '문을 연 가게 예');
    return cv((c, w, H) => { const [bg, fg] = D.surf(s.d, 'm'); D.ground(c, s.d, 'm', 0, 0, w, H); D.press(c, s.d, s.name, w * 0.2, H * 0.14, w * 0.6, H * 0.46, fg, bg); D.para(c, s.slogan, { x: w / 2, y: H * 0.72, w: w * 0.8, size: w * 0.075, weight: 600, align: 'center', max: 2, fill: fg }); }, '브랜드 카드 예');
  }
  function draw(first) {
    K.begin(); const { h, btn, root } = K, T = PLAN[tab], x = T[2][at], back = K.isDemo() ? '' : 'easy'; document.body.className = ''; root.className = 'ops' + (first ? ' in' : '');
    const f = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.k : '', n = T[2].length, move = i => { at = Math.max(0, Math.min(n - 1, i)); draw(); };
    root.replaceChildren(
      h('header.o-top', null, h('div', null, h('h1', { tabindex: -1 }, '교육관에서는 이렇게 해요'), h('p', null, T[1])), btn(back ? '만들던 브랜드로' : '처음 화면', () => { location.hash = back; }, { 'data-k': 'x' }, 'link')),
      h('div.o-tabs', { role: 'group', 'aria-label': '수업' }, PLAN.map((p, i) => btn(p[0], () => { tab = i; at = 0; draw(); }, { 'aria-pressed': String(i === tab), 'data-k': 't' + i }, 'opt'))),
      h('div.o-see' + (x[1] ? '' : '.solo'), null, x[1] && h('img', { src: 'img/r_' + x[1] + '.webp', alt: x[2] + ' 상상도', width: 1344, height: 756 }), x[6] && h('div.o-art.k-' + x[6], null, art(x[6]))),
      h('div.o-line', { role: 'group', 'aria-label': '차례', css: { '--n': n, '--i': at } }, T[2].map((s, i) => btn(s[0], () => move(i), { 'aria-pressed': String(i === at), 'data-k': 's' + i }, 'stop'))),
      h('section.o-text', { 'aria-live': 'polite' }, h('div', null, h('p.o-room', null, x[2]), h('h2', null, x[3]), h('p', null, x[4])), h('dl', null, h('dt', null, '쓰는 것'), h('dd', null, x[5]), x[7] && [h('dt', null, '남는 것'), h('dd', null, x[7])])),
      h('div.o-go', null, btn('이전', () => move(at - 1), { disabled: at === 0, 'data-k': 'pv' }, 'btn quiet'), at < n - 1 ? btn('다음', () => move(at + 1), { 'data-k': 'nx' }, 'btn go') : btn(back ? '만들던 브랜드로' : '내 브랜드 만들기', () => { location.hash = 'easy'; }, { 'data-k': 'nx' }, 'btn go')),
      h('p.note', null, '개발 중인 계획이라 바뀔 수 있어요. 방 사진은 모두 AI로 그린 상상도예요.' + (K.isDemo() ? ' 화면 속 「' + K.s.name + '」은 예시로 만든 브랜드예요.' : '')));
    const e = f && root.querySelector('[data-k="' + f + '"]'), li = root.querySelector('.o-line'), on = li.children[at]; li.scrollLeft = on.offsetLeft - li.offsetLeft - (li.clientWidth - on.offsetWidth) / 2;
    if (first) { scrollTo(0, 0); root.querySelector('h1').focus({ preventScroll: true }); } else if (e) e.focus({ preventScroll: true });
  }
  window.Ops = { open() { K = window.Kit; if (!K.s.d) K.sample(); tab = 0; at = 0; if (!K.isDemo() && K.s.back != null) { [tab, at] = window.Easy.room(K.s.back); K.s.back = null; K.save(); } draw(true); } };
})();
