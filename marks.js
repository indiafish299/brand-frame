/* 로고 재료. 100×100 칸 안에 손으로 짠 모양이다. F 는 글자색으로 칠하기, B 는 바탕색으로 비우기.
   실제 로고 67개를 재 본 규칙을 따른다: 조각은 적게(심벌의 가운데값 2개), 윤곽은 하나로, 추상 모양은 대칭으로. 실제 브랜드의 모양을 베끼지 않는다. */
(function () {
  'use strict';
  const PI = Math.PI, T = PI * 2;
  /* 붓: 칠(f), 비우기(b), 선(s: 굵기) */
  function pen(c, fg, bg) {
    const o = { c, fg, bg };
    const put = (p, k, w) => { if (w) { c.lineWidth = w; c.strokeStyle = k ? bg : fg; c.stroke(p); } else { c.fillStyle = k ? bg : fg; c.fill(p, 'evenodd'); } };
    o.F = (p, w) => put(p, 0, w); o.B = (p, w) => put(p, 1, w); return o;
  }
  const P = () => new Path2D();
  const circ = (x, y, r) => { const p = P(); p.arc(x, y, r, 0, T); return p; };
  const rr = (x, y, w, h, r) => { const p = P(); p.roundRect(x, y, w, h, r); return p; };
  const arc = (x, y, r, a, b) => { const p = P(); p.arc(x, y, r, a * PI, b * PI); return p; };
  const line = (...q) => { const p = P(); q.forEach(([x, y], i) => i ? p.lineTo(x, y) : p.moveTo(x, y)); return p; };
  /* 모서리를 둥글린 다각형 */
  function poly(q, r) { const p = P(), n = q.length, [a, b] = [q[n - 1], q[0]]; p.moveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); q.forEach((v, i) => { const w = q[(i + 1) % n]; p.arcTo(v[0], v[1], w[0], w[1], r[i] == null ? r : r[i]); }); p.closePath(); return p; }
  const D = s => new Path2D(s);
  const add = (...a) => { const p = P(); a.forEach(x => p.addPath(x)); return p; };
  const spin = (p, n, off, cx, cy) => { const o = P(); for (let i = 0; i < n; i++) o.addPath(p, new DOMMatrix().translate(cx || 50, cy || 50).rotate(i * 360 / n + (off || 0)).translate(-(cx || 50), -(cy || 50))); return o; };
  const each = (n, f) => Array.from({ length: n }, (_, i) => f(i));

  /* ---------- 그림: 상품마다 하나 ---------- */
  const PICS = [
    ['주먹밥', q => { q.F(poly([[50, -17], [120, 97], [-20, 97]], [30, 27, 27])); q.B(rr(29, 52, 42, 60, 5)); q.F(rr(35, 58, 30, 39, 3)); }],
    ['과일컵', q => { q.F(poly([[16, 44], [84, 44], [75, 98], [25, 98]], [3, 3, 9, 9])); q.F(arc(50, 37, 33, 1, 2)); q.B(circ(41, 25, 7.5)); q.B(circ(60, 27, 7.5)); q.F(line([62, 8], [70, -1]), 6); }],
    ['샌드위치', q => { q.F(poly([[2, 40], [92, 4], [98, 40]], [5, 12, 5])); q.F(D('M2 49 Q14 62 26 49 T50 49 T74 49 T98 49 V57 H2Z')); q.F(rr(2, 66, 96, 25, [4, 4, 11, 11])); }],
    ['우산', q => { q.F(D('M2 54 A48 48 0 0 1 98 54 A16 13 0 0 0 66 54 A16 13 0 0 0 34 54 A16 13 0 0 0 2 54Z')); q.F(D('M50 52 V84 A10.5 10.5 0 0 0 71 84'), 7.5); q.F(line([50, 8], [50, 1]), 7); }],
    ['이름표', q => { q.F(poly([[50, 2], [86, 30], [86, 98], [14, 98], [14, 30]], [8, 12, 9, 9, 12])); q.B(circ(50, 31, 8.5)); q.B(line([32, 62], [68, 62]), 7); q.B(line([32, 78], [56, 78]), 7); }],
    ['접는 우산', q => { q.F(D('M50 0 C62 20 70 44 66 68 Q58 61 50 68 Q42 61 34 68 C30 44 38 20 50 0Z')); q.F(D('M50 66 V86 A9 9 0 0 0 68 86'), 7.5); q.B(line([50, 22], [50, 58]), 3.6); }],
    ['종', q => { q.F(D('M50 5 C74 5 81 24 82 46 C83 62 88 67 94 75 H6 C12 67 17 62 18 46 C19 24 26 5 50 5Z')); q.F(arc(50, 83, 13, 0, 1)); q.F(circ(50, 5, 7)); }],
    ['주머니', q => { q.F(D('M33 34 C8 52 4 98 26 98 H74 C96 98 92 52 67 34Z')); q.F(D('M28 4 Q39 13 50 4 Q61 13 72 4 L64 25 H36Z')); q.B(circ(50, 66, 9)); }],
    ['서랍', q => { q.F(rr(6, 6, 88, 40, 9)); q.F(rr(6, 54, 88, 40, 9)); q.B(rr(35, 20, 30, 9, 4.5)); q.B(rr(35, 68, 30, 9, 4.5)); }],
    ['둘이서', q => { q.F(circ(31, 25, 17)); q.F(circ(69, 25, 17)); q.F(D('M4 92 C4 38 58 38 58 92Z')); q.B(D('M37 92 C37 34 101 34 101 92Z'), 0); q.F(D('M42 92 C42 40 96 40 96 92Z')); }],
    ['한 장 카드', q => { q.F(poly([[14, 2], [62, 2], [88, 28], [88, 98], [14, 98]], [9, 3, 3, 9, 9])); q.B(D('M62 1 V28 H89'), 5); q.B(line([31, 52], [70, 52]), 7); q.B(line([31, 70], [57, 70]), 7); }],
    ['물음표', q => { q.F(D('M50 4 A45 42 0 1 1 33 84.5 L12 97 L16.5 73 A45 42 0 0 1 50 4Z')); q.B(D('M37 36 A13.5 13.5 0 1 1 55 48.5 Q50 51 50 58'), 9); q.B(circ(50, 70, 5.8)); }],
    ['장터', q => { q.F(D('M12 6 H88 L98 36 A12 12 0 0 1 74 38 A12 12 0 0 1 50 38 A12 12 0 0 1 26 38 A12 12 0 0 1 2 36Z')); q.F(D('M12 58 H88 V96 H64 V72 H40 V96 H12Z')); }],
    ['책', q => { q.F(D('M46 20 C34 9 16 8 2 12 V82 C16 78 34 79 46 90Z')); q.F(D('M54 20 C66 9 84 8 98 12 V82 C84 78 66 79 54 90Z')); }],
    ['공구', q => { q.c.save(); q.c.translate(50, 50); q.c.rotate(PI / 4); q.c.translate(-50, -50); q.F(rr(41, 34, 18, 74, 9)); q.F(circ(50, 18, 25)); q.B(rr(41, -14, 18, 33, [0, 0, 7, 7])); q.B(circ(50, 97, 4.4)); q.c.restore(); }],
    ['발자국', q => { q.F(D('M50 47 C66 47 84 68 82 83 C80 97 64 92 50 92 C36 92 20 97 18 83 C16 68 34 47 50 47Z')); [[12, 45, 9.5, 13, -.4], [35, 21, 10.5, 15, -.12], [65, 21, 10.5, 15, .12], [88, 45, 9.5, 13, .4]].forEach(e => { const p = P(); p.ellipse(...e, 0, T); q.F(p); }); }],
    ['뼈다귀', q => { q.c.save(); q.c.translate(50, 50); q.c.rotate(-PI / 4); q.c.translate(-50, -50); q.F(rr(12, 38, 76, 24, 4)); [[8, 34], [8, 66], [92, 34], [92, 66]].forEach(([x, y]) => q.F(circ(x, y, 17))); q.c.restore(); }],
    ['사진기', q => { q.F(D('M34 12 H66 L73 25 H90 Q99 25 99 34 V80 Q99 89 90 89 H10 Q1 89 1 80 V34 Q1 25 10 25 H27Z')); q.B(circ(50, 56, 22)); q.F(circ(50, 56, 13.5)); }],
    ['돋보기', q => { q.F(circ(41, 41, 40)); q.B(circ(41, 41, 26)); q.F(line([72, 72], [92, 92]), 15); q.F(line([29, 41], [53, 41]), 7.5); q.F(line([41, 29], [41, 53]), 7.5); }],
    ['화면', q => { q.F(rr(17, 0, 66, 72, 10)); q.B(rr(27, 10, 46, 40, 4)); q.F(rr(42, 70, 16, 18, 0)); q.F(rr(25, 86, 50, 13, 6)); q.B(circ(50, 61, 4.6)); q.F(D('M38 30 L47 39 L62 21'), 7); }],
    ['도움말', q => { q.F(D('M50 4 A46 42 0 1 1 33 85 L12 97 L17 73 A46 42 0 0 1 50 4Z')); q.B(D('M30 50 A21 19 0 0 0 70 50'), 8.5); q.B(circ(37, 34, 5.4)); q.B(circ(63, 34, 5.4)); }],
    ['주사위', q => { q.c.save(); q.c.translate(50, 50); q.c.rotate(-.2); q.c.translate(-50, -50); q.F(rr(8, 8, 84, 84, 19)); [[31, 31], [50, 50], [69, 69]].forEach(([x, y]) => q.B(circ(x, y, 8.6))); q.c.restore(); }],
    ['위치', q => { q.F(D('M50 100 C34 78 12 60 12 38 A38 38 0 0 1 88 38 C88 60 66 78 50 100Z')); q.B(circ(50, 38, 15)); }],
    ['상자', q => { q.F(D('M50 0 L97 21 L50 42 L3 21Z')); q.F(D('M3 31 L46 50 V99 L3 79Z')); q.F(D('M97 31 L54 50 V99 L97 79Z')); }]
  ];

  /* ---------- 추상: 만드는 방법 여섯, 방법마다 넷(앞은 둥글고 뒤는 각지다) ---------- */
  const petal = D('M50 47 C36 34 34 12 50 0 C66 12 64 34 50 47Z');
  const WAYS = [['돌리기', '조각 하나를 돌려서 되풀이해요', '미쓰비시, 체이스 은행'], ['겹치기', '두 모양이 만나는 자리를 살려요', '마스터카드, 아우디'], ['자르기', '한 덩어리를 띠로 나눠요', '아디다스, 유나이티드항공'],
    ['비우기', '빈 곳에 다른 모양을 숨겨요', '페덱스의 화살표, 깃허브'], ['잇기', '굵기가 같은 선 하나로 이어요', '에어비앤비, 현대자동차'], ['쌓기', '같은 모양을 크기만 바꿔 겹겹이 놓아요', '타깃, 시트로엥']];
  const ABS = [
    [q => q.F(spin(petal, 5)), q => q.F(spin(D('M50 50 C50 22 70 6 92 14 C96 38 78 50 50 50Z'), 3, -20)), q => { [0, 45, 90, 135].forEach(a => q.F(spin(rr(42, 1, 16, 98, 8), 1, a))); }, q => q.F(spin(D('M53 47 V4 L96 47Z'), 4))],
    [q => q.F(add(circ(37, 61, 36), circ(68, 31, 29))), q => q.F(add(circ(50, 33, 30), circ(32, 64, 30), circ(68, 64, 30))), q => q.F(add(...[45, -45].map(a => { const p = P(); p.ellipse(50, 50, 52, 27, a * PI / 180, 0, T); return p; }))), q => q.F(add(rr(2, 2, 62, 62, 9), rr(36, 36, 62, 62, 9)))],
    [q => { q.F(circ(50, 50, 49)); [[46, 4], [60, 6.5], [76, 9]].forEach(([y, h]) => q.B(rr(-2, y, 104, h, 0))); }, q => { q.c.save(); q.c.translate(50, 50); q.c.rotate(-PI / 4); q.F(arc(9, -4, 41, 1, 2)); q.F(arc(-9, 4, 41, 0, 1)); q.c.restore(); }, q => { [[8, 58], [39, 32], [70, 4]].forEach(([x, y]) => q.F(rr(x, y, 23, 96 - y, [11.5, 11.5, 2, 2]))); }, q => { q.F(poly([[50, 2], [98, 50], [50, 98], [2, 50]], 4)); q.B(line([14, 62], [62, 14]), 7); q.B(line([38, 86], [86, 38]), 7); }],
    [q => { q.F(circ(50, 50, 49)); q.B(D('M31 99 V56 A19 19 0 0 1 69 56 V99Z')); }, q => { q.F(rr(2, 2, 96, 96, 27)); q.B(D('M50 14 C54 38 62 46 86 50 C62 54 54 62 50 86 C46 62 38 54 14 50 C38 46 46 38 50 14Z')); }, q => { q.F(circ(50, 50, 49)); q.B(D('M20 57 V43 H52 V24 L82 50 L52 76 V57Z')); }, q => { q.F(poly([[50, 0], [96, 25], [96, 75], [50, 100], [4, 75], [4, 25]], 5)); q.B(poly([[50, 27], [72, 63], [28, 63]], 3)); }],
    [q => q.F(D('M4 80 C46 80 80 62 80 35 A28 28 0 0 0 24 35 C24 62 54 80 96 80'), 13), q => q.F(D('M46 50 A10 10 0 0 1 66 50 A20 20 0 0 1 26 50 A30 30 0 0 1 86 50 A40 40 0 0 1 46 90'), 11), q => q.F(D('M10 92 V46 L50 10 L90 46 V92 H50 V60'), 14), q => q.F(D('M7 80 L37 47 L56 65 L91 23 M60 20 H94 V54'), 14)],
    [q => { [46, 29, 12].forEach(r => q.F(arc(50, 74, r, 1, 2), 11)); }, q => { q.F(circ(50, 50, 43), 12); q.F(circ(50, 57, 24), 0); }, q => { [[8, 34], [38, 64], [68, 94]].forEach(([a, b]) => q.F(D(`M8 ${b} L50 ${a} L92 ${b}`), 14)); }, q => { q.F(poly([[50, 2], [98, 50], [50, 98], [2, 50]], 3)); q.B(poly([[50, 21], [79, 50], [50, 79], [21, 50]], 2)); q.F(poly([[50, 34], [66, 50], [50, 66], [34, 50]], 2)); }]
  ];
  const NA = 24;
  /* 씨앗 번호 → [방법, 모양, 돌림] */
  const pick = n => { n = ((n % (NA * 4)) + NA * 4) % (NA * 4); return [n % 6, Math.floor(n / 6) % 4, 0]; };
  function paint(c, f, x, y, z, fg, bg, joint) {
    c.save(); c.translate(x, y); c.scale(z / 100, z / 100); c.lineCap = joint === 'cut' ? 'butt' : 'round'; c.lineJoin = joint === 'cut' ? 'miter' : 'round'; f(pen(c, fg, bg)); c.restore();
  }
  const abs = (c, n, x, y, z, fg, bg) => { const [w, k] = pick(n); paint(c, ABS[w][k], x, y, z, fg, bg, k > 1 ? 'cut' : ''); };
  const pic = (c, n, x, y, z, fg, bg) => paint(c, PICS[((n % 24) + 24) % 24][1], x, y, z, fg, bg);

  /* ---------- 도형 글자: 굵기가 같은 선으로 그리는 한글 ---------- */
  /* 자모는 0~1 칸 안의 선. 점은 [x,y], o 는 동그라미 [가운데, 반지름 비율] */
  const J = {
    ㄱ: [[[0, 0], [1, 0], [1, 1]]], ㄴ: [[[0, 0], [0, 1], [1, 1]]], ㄷ: [[[1, 0], [0, 0], [0, 1], [1, 1]]], ㄹ: [[[0, 0], [1, 0], [1, .5], [0, .5], [0, 1], [1, 1]]], ㅁ: [[[0, 0], [1, 0], [1, 1], [0, 1], 'z']],
    ㅂ: [[[0, 0], [0, 1], [1, 1], [1, 0]], [[0, .48], [1, .48]]], ㅅ: [[[.5, 0], [.5, .3], [0, 1]], [[.5, .3], [1, 1]]], ㅇ: ['o'], ㅈ: [[[0, 0], [1, 0]], [[.5, 0], [.5, .34], [0, 1]], [[.5, .34], [1, 1]]], ㅊ: [[[.32, 0], [.68, 0]], [[0, .3], [1, .3]], [[.5, .3], [.5, .52], [0, 1]], [[.5, .52], [1, 1]]],
    ㅋ: [[[0, 0], [1, 0], [1, 1]], [[0, .5], [1, .5]]], ㅌ: [[[1, 0], [0, 0], [0, 1], [1, 1]], [[0, .5], [1, .5]]], ㅍ: [[[0, 0], [1, 0]], [[.27, 0], [.27, 1]], [[.73, 0], [.73, 1]], [[0, 1], [1, 1]]], ㅎ: [[[.3, 0], [.7, 0]], [[0, .28], [1, .28]], 'h']
  };
  const DB = { ㄲ: 'ㄱㄱ', ㄸ: 'ㄷㄷ', ㅃ: 'ㅂㅂ', ㅆ: 'ㅅㅅ', ㅉ: 'ㅈㅈ', ㄳ: 'ㄱㅅ', ㄵ: 'ㄴㅈ', ㄶ: 'ㄴㅎ', ㄺ: 'ㄹㄱ', ㄻ: 'ㄹㅁ', ㄼ: 'ㄹㅂ', ㄽ: 'ㄹㅅ', ㄾ: 'ㄹㅌ', ㄿ: 'ㄹㅍ', ㅀ: 'ㄹㅎ', ㅄ: 'ㅂㅅ' };
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ', JUNG = 'ㅏㅐㅑㅒㅓㅔㅕㅖㅗㅘㅙㅚㅛㅜㅝㅞㅟㅠㅡㅢㅣ', JONG = ' ㄱㄲㄳㄴㄵㄶㄷㄹㄺㄻㄼㄽㄾㄿㅀㅁㅂㅄㅅㅆㅇㅈㅊㅋㅌㅍㅎ';
  const VERT = { ㅏ: [1, 1], ㅐ: [2, 1], ㅑ: [1, 2], ㅒ: [2, 2], ㅓ: [1, -1], ㅔ: [2, -1], ㅕ: [1, -2], ㅖ: [2, -2], ㅣ: [1, 0] }, HOR = { ㅗ: -1, ㅛ: -2, ㅜ: 1, ㅠ: 2, ㅡ: 0 }, MIX = { ㅘ: 'ㅗㅏ', ㅙ: 'ㅗㅐ', ㅚ: 'ㅗㅣ', ㅝ: 'ㅜㅓ', ㅞ: 'ㅜㅔ', ㅟ: 'ㅜㅣ', ㅢ: 'ㅡㅣ' };
  const ROWS = { ㄹ: 3, ㅌ: 3, ㅎ: 4, ㅊ: 3, ㅂ: 2, ㅍ: 2, ㅁ: 2, ㄷ: 2, ㅇ: 2, ㅈ: 2, ㅋ: 2 };
  const split = ch => { const i = ch.charCodeAt(0) - 0xAC00; return i < 0 || i > 11171 ? null : [CHO[Math.floor(i / 588)], JUNG[Math.floor(i % 588 / 28)], JONG[i % 28].trim()]; };
  const can = t => [...t].every(split) && t.length > 0;
  /* 가로줄이 가장 많은 글자에 맞춰 낱말 전체의 굵기를 정한다 */
  function heft(t, w) { return Math.min(w, ...[...t].map(ch => { const [a, v, z] = split(ch), r = j => ROWS[(DB[j] || j)[0]] || 1; const n = r(a) + (z ? r(z) : 0) + (HOR[v] != null || MIX[v] ? 1.6 : 0); return 0.94 / (n * 1.72 - 0.4); })); }
  function jamo(p, j, x, y, w, h, k) {
    if (DB[j]) { const g = k * 1.05, u = (w - g - k) / 2; jamo(p, DB[j][0], x, y, u, h, k); jamo(p, DB[j][1], x + w - u, y, u, h, k); return; }
    for (const s of J[j]) {
      if (s === 'o' || s === 'h') { const Y = s === 'h' ? y + h * .28 + k * 1.28 : y, H = y + h - Y; p.moveTo(x + w, Y + H / 2); p.ellipse(x + w / 2, Y + H / 2, s === 'h' ? Math.min(w / 2, H * .95) : w / 2, H / 2, 0, 0, T); continue; }
      s.forEach((q, i) => q === 'z' ? p.closePath() : i ? p.lineTo(x + q[0] * w, y + q[1] * h) : p.moveTo(x + q[0] * w, y + q[1] * h));
    }
  }
  const adv = (ch, k) => { const v = split(ch)[1]; return VERT[v] ? 0.88 + (VERT[v][0] - 1) * k * 1.5 : 0.92; };
  /* 한 글자의 선을 모은다. 높이 1, 너비 adv, k 는 굵기 */
  function glyph(p, ch, X, k) {
    const [a, v, z] = split(ch), W = adv(ch, k), h2 = k / 2, L = X + h2, R = X + W - h2, U = h2, V = 1 - h2;
    const zh = z ? Math.max(.24, ((ROWS[(DB[z] || z)[0]] || 2) - 1) * k * 1.62) : 0, B = z ? V - zh - k * 1.55 : V, m = MIX[v];
    const up = (v1, x0, x1) => { const [n, d] = VERT[v1], g = k * 1.5, s = .16; const xr = x1 - (d > 0 && n === 1 ? s : 0); const t = B + (z ? k * .1 : 0);
      p.moveTo(xr, U); p.lineTo(xr, t); if (n === 2) { p.moveTo(xr - g - (d > 0 ? .04 : 0), U); p.lineTo(xr - g - (d > 0 ? .04 : 0), t); }
      const at = Math.abs(d) === 2 ? [.33, .62] : d ? [.47] : [], hub = d < 0 ? xr - (n === 2 ? g : 0) : xr; at.forEach(f => { const Y = U + (t - U) * f; if (n === 2 && d > 0) { p.moveTo(xr - g - .04, Y); p.lineTo(xr, Y); } else { p.moveTo(hub, Y); p.lineTo(hub + (d > 0 ? s : -s), Y); } });
      return xr - (n === 2 ? g + (d > 0 ? .04 : 0) : 0) - (d < 0 ? s : 0) - k * 1.45; };
    const low = (v1, x0, x1, b) => { const d = HOR[v1], s = d ? .15 : 0, Y = d > 0 ? b - s : b; p.moveTo(x0, Y); p.lineTo(x1, Y); const xs = Math.abs(d) === 2 ? [.33, .67] : d ? [.5] : []; xs.forEach(f => { const x = x0 + (x1 - x0) * f; p.moveTo(x, Y); p.lineTo(x, Y + (d > 0 ? s : -s)); }); return Y - (d < 0 ? s + k * .12 : 0) - k * 1.4; };
    if (m) { const r = up(m[1], L, R), b = low(m[0], L, r + k * .35, B - (z ? 0 : .04)); jamo(p, a, L + .03, U, r - L - .06, Math.max(.16, b - U), k); }
    else if (VERT[v]) { const r = up(v, L, R); jamo(p, a, L, U + .02, r - L, B - U - (z ? .02 : .1), k); }
    else { const b = low(v, L, R, B); jamo(p, a, L + .1, U, R - L - .2, Math.max(.15, b - U), k); }
    if (z) jamo(p, z, VERT[v] || m ? L + .1 : L + .1, V - zh, R - L - (VERT[v] ? .1 : .2), zh, k);
    return W;
  }
  function geo(t, w) { const k = heft(t, w), p = P(); let x = 0; const g = []; for (const ch of t) { const q = P(); const W = glyph(q, ch, 0, k); g.push([q, W]); } return { k, g }; }
  /* 굵으면 획이 뭉쳐 투박해 보이므로 가는 쪽만 쓴다 */
  const wgt = d => 0.048 + (d.wght - 200) / 700 * 0.052;
  const geoEm = (t, d) => { const { g, k } = geo(t, wgt(d)); return g.reduce((a, [, w]) => a + w, 0) * 0.92 + (g.length - 1) * (k * .72 + d.track * .8); };
  /* 글자 높이는 글꼴과 같은 0.92em 으로 맞춘다 */
  function geoWord(c, t, d, x, base, size, fill) {
    const { g, k } = geo(t, wgt(d)), H = size * 0.92, soft = d.round > .012; c.save(); c.translate(x, base - 0.81 * size); c.scale(d.wide, 1); c.transform(1, 0, -Math.tan(d.slant), 1, Math.tan(d.slant) * H * .8, 0);
    c.strokeStyle = fill; c.lineCap = soft ? 'round' : 'butt'; c.lineJoin = soft ? 'round' : 'miter'; c.lineWidth = k; let u = 0;
    for (const [p, w] of g) { c.save(); c.translate(u, 0); c.scale(H, H); if (!soft) { c.lineCap = 'square'; } c.stroke(p); c.restore(); u += w * H + (k * .72 + d.track * .8) * size; } c.restore();
  }

  /* 심벌을 재는 자: 조각 수와 대칭. 실제 로고를 잴 때와 같은 방법 */
  function gauge(draw) {
    const N = 120, k = document.createElement('canvas'); k.width = k.height = N; const c = k.getContext('2d', { willReadFrequently: true }); c.fillStyle = '#fff'; c.fillRect(0, 0, N, N); draw(c, 6, 6, N - 12, '#000000', '#FFFFFF');
    const a = c.getImageData(0, 0, N, N).data, on = i => a[i * 4] < 128, seen = new Uint8Array(N * N); let n = 0, both = 0, any = 0;
    for (let i = 0; i < N * N; i++) { const j = i - i % N + N - 1 - i % N, p = on(i), q = on(j); both += p && q; any += p || q; if (seen[i] || !p) continue; let A = 0; const st = [i]; seen[i] = 1; while (st.length) { const e = st.pop(), x = e % N; A++; for (const f of [x ? e - 1 : -1, x < N - 1 ? e + 1 : -1, e - N, e + N]) if (f >= 0 && f < N * N && !seen[f] && on(f)) { seen[f] = 1; st.push(f); } } if (A > N * N * .002) n++; }
    return { n, mir: any ? both / any : 0 };
  }

  window.Marks = { PICS: PICS.map(p => p[0]), WAYS, NA, pick, abs, pic, can, geoEm, geoWord, gauge };
})();
