/* 카드와 광고 장면을 그리는 곳. 미리 보기, 광고, 저장 그림이 모두 이 함수를 쓴다. */
(function () {
  'use strict';
  const FONT = '"Pretendard","Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic",sans-serif';
  const INK = '#1F2A44', PAPER = '#F6F3EE';
  const W = 360, H = 640;

  function lum(hex) {
    const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  /* 바탕색 위에서 더 잘 읽히는 글자색 */
  function on(hex) { return contrast(hex, '#FFFFFF') >= contrast(hex, INK) ? '#FFFFFF' : INK; }

  function rr(c, x, y, w, h, r) {
    c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }
  /* 띄어쓰기에서 먼저 줄을 바꾸고, 한 낱말이 너무 길 때만 글자에서 자른다 */
  function lines(c, text, max) {
    const out = []; let cur = '';
    for (const word of String(text).trim().split(/ +/)) {
      const t = cur ? cur + ' ' + word : word;
      if (c.measureText(t).width <= max) { cur = t; continue; }
      if (cur) out.push(cur);
      cur = '';
      for (const ch of word) { if (c.measureText(cur + ch).width > max && cur) { out.push(cur); cur = ch; } else cur += ch; }
    }
    if (cur) out.push(cur);
    return out;
  }
  function para(c, text, o) {
    let size = o.size, ls;
    do { c.font = o.weight + ' ' + size + 'px ' + FONT; ls = lines(c, text, o.w); size -= 1; }
    while ((ls.length > o.max || (o.h && ls.length * (size + 1) * 1.32 > o.h)) && size > 13);
    size += 1;
    c.fillStyle = o.fill; c.textAlign = o.align || 'left'; c.textBaseline = 'alphabetic';
    const lh = size * 1.32; let y = o.y + size;
    if (o.from === 'bottom') y = o.y - (ls.length - 1) * lh;
    ls.forEach((l, i) => c.fillText(l, o.x, y + i * lh));
    return ls.length * lh;
  }

  /* 모양 여덟 개. 100×100 안에 그린다. f = 채움, l = 선 */
  const SYM = {
    talk(c, f, l) { c.fillStyle = f; rr(c, 8, 14, 84, 58, 18); c.fill(); c.beginPath(); c.moveTo(26, 68); c.lineTo(24, 92); c.lineTo(50, 70); c.closePath(); c.fill(); return [50, 42]; },
    note(c, f, l) { c.fillStyle = f; rr(c, 18, 10, 66, 80, 9); c.fill(); c.fillStyle = l; for (let i = 0; i < 5; i++) { rr(c, 11, 19 + i * 14, 14, 5, 2.5); c.fill(); } return [54, 46]; },
    sprout(c, f, l) { c.strokeStyle = f; c.lineWidth = 8; c.lineCap = 'round'; c.beginPath(); c.moveTo(50, 92); c.lineTo(50, 58); c.stroke(); c.fillStyle = f; c.beginPath(); c.moveTo(50, 62); c.bezierCurveTo(8, 64, 6, 30, 8, 18); c.bezierCurveTo(38, 16, 52, 34, 50, 62); c.fill(); c.beginPath(); c.moveTo(50, 62); c.bezierCurveTo(50, 28, 68, 10, 92, 10); c.bezierCurveTo(96, 40, 82, 62, 50, 62); c.fill(); return [68, 36]; },
    flag(c, f, l) { c.fillStyle = f; rr(c, 14, 8, 8, 86, 4); c.fill(); c.beginPath(); c.moveTo(22, 12); c.lineTo(90, 12); c.lineTo(76, 35); c.lineTo(90, 58); c.lineTo(22, 58); c.closePath(); c.fill(); return [48, 35]; },
    umbrella(c, f, l) { c.fillStyle = f; c.beginPath(); c.moveTo(6, 54); c.bezierCurveTo(8, 0, 92, 0, 94, 54); c.quadraticCurveTo(80, 44, 65, 54); c.quadraticCurveTo(50, 44, 35, 54); c.quadraticCurveTo(20, 44, 6, 54); c.fill(); c.strokeStyle = f; c.lineWidth = 7; c.lineCap = 'round'; c.beginPath(); c.moveTo(50, 50); c.lineTo(50, 80); c.arc(60, 80, 10, Math.PI, 0, true); c.stroke(); return [50, 34]; },
    stair(c, f, l) { c.fillStyle = f; c.beginPath(); c.moveTo(8, 90); c.lineTo(8, 68); c.lineTo(32, 68); c.lineTo(32, 46); c.lineTo(56, 46); c.lineTo(56, 24); c.lineTo(92, 24); c.lineTo(92, 90); c.closePath(); c.fill(); return [70, 50]; },
    lens(c, f, l) { c.fillStyle = f; c.beginPath(); c.arc(42, 42, 34, 0, 7); c.fill(); c.strokeStyle = f; c.lineWidth = 13; c.lineCap = 'round'; c.beginPath(); c.moveTo(66, 66); c.lineTo(88, 88); c.stroke(); return [42, 42]; },
    ring(c, f, l) { c.strokeStyle = f; c.lineWidth = 12; c.beginPath(); c.arc(34, 50, 25, 0, 7); c.stroke(); c.beginPath(); c.arc(67, 50, 25, 0, 7); c.stroke(); return [31, 50, 0.6]; }
  };
  /* 캐릭터 그림: 'c' + 번호. 시트는 처음 쓸 때 받고, 다 받으면 화면에 알린다 */
  const sheets = [];
  function sheet(i) {
    if (!sheets[i]) { const m = sheets[i] = new Image(); m.onload = () => dispatchEvent(new Event('sheet')); m.src = 'img/c' + i + '.webp'; }
    return sheets[i];
  }
  const isChar = id => /^c\d+$/.test(id || '');
  function symbol(c, id, x, y, size, f, l, face) {
    if (isChar(id)) {
      const n = +id.slice(1), m = sheet(Math.floor(n / 12)), k = n % 12, u = m.naturalWidth / 4;
      if (m.complete && u) { c.imageSmoothingQuality = 'high'; c.drawImage(m, k % 4 * u, Math.floor(k / 4) * u, u, u, x, y, size, size); }
      return;
    }
    if (!SYM[id]) return;
    c.save(); c.translate(x, y); c.scale(size / 100, size / 100);
    const e = SYM[id](c, f, l), k = e[2] || 1;
    const lf = id === 'ring' ? f : l;
    if (face && face !== 'none') {
      c.translate(e[0], e[1]); c.scale(k, k); c.fillStyle = lf; c.strokeStyle = lf; c.lineWidth = 3.6; c.lineCap = 'round';
      if (face === 'smile') { [-11, 11].forEach(d => { c.beginPath(); c.arc(d, -3, 3.6, 0, 7); c.fill(); }); c.beginPath(); c.arc(0, 3, 7, 0.25, Math.PI - 0.25); c.stroke(); }
      if (face === 'wink') { c.beginPath(); c.arc(-11, -3, 3.6, 0, 7); c.fill(); c.beginPath(); c.moveTo(6, -3); c.lineTo(15, -3); c.stroke(); c.beginPath(); c.arc(0, 3, 7, 0.25, Math.PI - 0.25); c.stroke(); }
    }
    c.restore();
  }
  function tag(c, x, y, text, bg, fg) {
    c.font = '700 14px ' + FONT; const w = c.measureText(text).width + 18;
    c.fillStyle = bg; rr(c, x, y, w, 26, 6); c.fill();
    c.fillStyle = fg; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(text, x + 9, y + 14); return w;
  }
  /* 캐릭터는 AI로 미리 그려 둔 그림이라 그렇게 밝힌다 */
  const made = s => isChar(s.sym) ? 'AI 그림 캐릭터' : '직접 만듦';
  /* 3초 소리를 여섯 막대로 */
  function bars(c, notes, x, y, fill) {
    notes.forEach((n, i) => {
      const h = n == null ? 4 : 12 + (3 - n) * 9;
      c.globalAlpha = n == null ? 0.4 : 1; c.fillStyle = fill; rr(c, x + i * 15, y - h, 9, h, Math.min(4, h / 2)); c.fill();
    });
    c.globalAlpha = 1;
  }

  function begin(cv, bg) {
    const c = cv.getContext('2d'); c.setTransform(cv.width / W, 0, 0, cv.height / H, 0, 0);
    c.clearRect(0, 0, W, H); if (bg) { c.fillStyle = bg; c.fillRect(0, 0, W, H); } return c;
  }

  /* 카드: 고른 것만 차례로 나타난다. fill 0~1 은 색이 차오르는 정도 */
  function price(c, s, x, y, bg, fg, right) {
    if (!s.price) return; c.font = '800 21px ' + FONT; const w = c.measureText(s.price).width + 28, l = right ? x - w : x;
    c.fillStyle = bg; rr(c, l, y, w, 40, 8); c.fill(); c.fillStyle = fg; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(s.price, l + 14, y + 21);
  }
  function card(cv, s, fill) {
    const c = begin(cv, '#FFFFFF'), bg = s.color || '#FFFFFF', fg = on(bg), t = fill == null ? 1 : fill, face = !!s.sym;
    c.fillStyle = bg; c.fillRect(0, H * (1 - t), W, H * t);
    if (t < 1) return;
    if (face) {
      tag(c, 24, 24, made(s), fg, bg);
      if (isChar(s.sym)) symbol(c, s.sym, 58, 60, 244); else symbol(c, s.sym, 80, 84, 200, s.color ? fg : INK, bg, s.face);
    }
    let y = face ? 318 : 72;
    if (s.name) y += para(c, s.name, { x: 28, y: y, w: 304, size: 48, weight: 800, max: 2, h: 112, fill: fg }) + 8;
    if (s.line) y += para(c, s.line, { x: 28, y: y, w: 304, size: face ? 24 : 42, weight: face ? 700 : 800, max: face ? 3 : 6, h: face ? 500 - y : 330, fill: fg }) + (face ? 8 : 20);
    if (s.vow) para(c, s.vow, { x: 28, y: y, w: 304, size: face ? 19 : 26, weight: 500, max: 2, fill: fg });
    if (s.notes && s.notes.some(n => n != null)) bars(c, s.notes, 28, H - 30, fg);
    price(c, s, W - 24, H - 66, fg, bg, true);
  }

  /* 광고 세 장면. p 는 그 장면 안에서 0~1 로 들어오는 정도 */
  function cut(cv, s, n, p) {
    const bg = n === 2 ? PAPER : s.color, fg = n === 2 ? INK : on(s.color);
    const c = begin(cv, bg), e = p == null ? 1 : 1 - Math.pow(1 - Math.min(1, p), 3), dy = (1 - e) * 26;
    const w = tag(c, 20, 20, '광고', fg, bg); tag(c, 28 + w, 20, made(s), fg, bg);
    c.save(); c.globalAlpha = 0.25 + 0.75 * e; c.translate(0, dy);
    if (n === 1) para(c, s.hook, { x: 28, y: 170, w: 304, size: 42, weight: 800, max: 6, fill: fg });
    if (n === 2) {
      const ch = isChar(s.sym);
      symbol(c, s.sym, ch ? 60 : 80, ch ? 66 : 90, ch ? 240 : 200, s.color, contrast(s.color, '#FFFFFF') >= 2 ? '#FFFFFF' : INK, s.face);
      let y = 330; y += para(c, s.item, { x: 28, y: y, w: 304, size: 42, weight: 800, max: 3, h: 130, fill: fg }) + 10;
      para(c, s.vow, { x: 28, y: y, w: 304, size: 25, weight: 600, max: 2, fill: fg }); price(c, s, 28, 556, s.color, on(s.color));
    }
    if (n === 3) {
      const ch = isChar(s.sym);
      symbol(c, s.sym, ch ? 20 : 28, ch ? 96 : 120, ch ? 190 : 150, fg, bg, s.face);
      let y = 306; y += para(c, s.name, { x: 28, y: y, w: 304, size: 58, weight: 800, max: 2, h: 130, fill: fg }) + 8;
      para(c, s.line, { x: 28, y: y, w: 304, size: 23, weight: 600, max: 3, fill: fg }); bars(c, s.notes, 28, 590, fg);
    }
    c.restore();
  }
  window.Draw = { card, cut, on, contrast, symbol, sheet, isChar, W, H };
})();
