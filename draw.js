/* 로고, 사진에 입히기, 광고, 가이드 쪽을 그리는 곳. 화면과 저장 그림이 모두 이 함수를 쓴다. */
(function () {
  'use strict';
  const B = window.Brand, M = window.Marks, SANS = '"Brand Sans","Wanted Sans","Noto Sans KR","Malgun Gothic",sans-serif', SERIF = '"Brand Serif","Noto Serif KR",serif';
  const INK = '#111315';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;

  function lum(hex) {
    const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(a, b) { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  const pal = d => { const p = B.PALS[d.pal]; return { n: p[0], m: p[1], s: p[2], k: p[3], a: p[5] }; };
  const on = (hex, k) => contrast(hex, '#FFFFFF') >= 3.4 || contrast(hex, '#FFFFFF') > contrast(hex, k || INK) ? '#FFFFFF' : (k || INK);
  /* 바탕 셋: m 대표색, w 흰색, k 어두운색 → [바탕, 글자] */
  function surf(d, t) {
    const p = pal(d);
    if (t === 'w') return ['#FFFFFF', contrast(p.m, '#FFFFFF') >= 4.5 ? p.m : p.k];
    if (t === 'k') return [p.k, contrast(p.m, p.k) >= 4.5 ? p.m : p.s];
    return [p.m, on(p.m, p.k)];
  }
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };

  /* 바탕: 흑백 재질 사진에 브랜드 색을 곱한다. 어두운색은 조금 밝힌 뒤 곱해야 빛이 보인다 */
  const mats = {};
  function mat(k) { if (!mats[k]) { const m = mats[k] = new Image(); m.onload = () => dispatchEvent(new Event('art')); m.src = 'img/m_' + k + '.webp'; } return mats[k]; }
  const blend = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(mix(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), t)).toString(16).padStart(2, '0')).join('');
  function ground(c, d, t, x, y, w, h, key) {
    const bg = surf(d, t)[0], k = key || d.mat || 'flat'; c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = k !== 'flat' && lum(bg) < 0.09 ? blend(bg, '#FFFFFF', 0.13) : bg; c.fillRect(x, y, w, h);
    if (k !== 'flat') { const m = mat(k), W = m.naturalWidth, H = m.naturalHeight; if (m.complete && W) { const turn = k !== 'wall' && k !== 'fold' && w > h * 1.2, s = turn ? Math.max(w / H, h / W) : Math.max(w / W, h / H); c.globalCompositeOperation = 'multiply'; c.globalAlpha = lum(bg) > 0.3 ? 0.55 : 0.9; c.imageSmoothingQuality = 'high'; c.translate(x + w / 2, y + h / 2); if (turn && k === 'cloth') c.rotate(Math.PI / 2); const z = turn && k !== 'cloth' ? Math.max(w / W, h / H) : s; c.drawImage(m, -W * z / 2, -H * z / 2, W * z, H * z); } }
    c.restore();
  }
  /* 재질 위에 찍기: 검정과 흰색으로 그린 그림에서 흰 곳을 비워 바탕이 비치게 한다 */
  function stamp(c, x, y, w, h, fg, f) {
    if (w < 1 || h < 1) return; const q = c.getTransform(), s = Math.min(3, Math.max(0.5, Math.hypot(q.a, q.b))), o = canvas(w * s, h * s), z = o.getContext('2d', { willReadFrequently: true });
    z.fillStyle = '#FFFFFF'; z.fillRect(0, 0, o.width, o.height); z.scale(s, s); f(z, '#000000', '#FFFFFF'); const m = z.getImageData(0, 0, o.width, o.height), a = m.data, R = [1, 3, 5].map(i => parseInt(fg.slice(i, i + 2), 16));
    for (let i = 0; i < a.length; i += 4) { a[i + 3] = 255 - a[i]; a[i] = R[0]; a[i + 1] = R[1]; a[i + 2] = R[2]; }
    z.putImageData(m, 0, 0); c.drawImage(o, x, y, w, h);
  }
  /* 재질 위의 로고 */
  function press(c, d, name, x, y, w, h, fg, bg, lock) {
    if (d.sym === 'char') return logo(c, d, name, x, y, w, h, fg, bg, lock);
    const m = Math.min(w, h) * 0.06; stamp(c, x - m, y - m, w + m * 2, h + m * 2, fg, (z, f, b) => logo(z, d, name, m, m, w, h, f, b, lock));
  }

  /* ---------- 글자 로고 ---------- */
  const face = (d, size) => Math.round(d.font === 'serif' ? Math.min(d.wght, 640) : d.wght) + ' ' + size + 'px ' + (d.font === 'serif' ? SERIF : SANS);
  const isGeo = (t, d) => d.font === 'geo' && M.can(t);
  function wordEm(c, t, d) {
    if (isGeo(t, d)) return M.geoEm(t, d) * d.wide + Math.tan(d.slant) * 0.8;
    c.font = face(d, 100); let w = 0; const g = [...t];
    g.forEach(ch => { w += c.measureText(ch).width / 100; });
    return (w + d.track * (g.length - 1) + d.round) * d.wide + Math.tan(d.slant) * 0.8;
  }
  function word(c, t, d, x, base, size, fill) {
    if (isGeo(t, d)) return M.geoWord(c, t, d, x, base, size, fill);
    c.save(); c.translate(x, base); c.transform(1, 0, -Math.tan(d.slant), 1, 0, 0); c.scale(d.wide, 1);
    c.font = face(d, size); c.fillStyle = c.strokeStyle = fill; c.textAlign = 'left'; c.textBaseline = 'alphabetic'; c.lineJoin = c.lineCap = 'round';
    let u = d.round * size / 2;
    for (const ch of t) { if (d.round > 0.004) { c.lineWidth = d.round * size; c.strokeText(ch, u, 0); } c.fillText(ch, u, 0); u += c.measureText(ch).width + d.track * size; }
    c.restore();
  }

  /* ---------- 심벌 ---------- */
  const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  const first = (name, whole) => { const ch = [...(name || '브')][0], i = ch.charCodeAt(0) - 0xAC00; return whole || i < 0 || i > 11171 ? ch.toUpperCase() : CHO[Math.floor(i / 588)]; };

  function frame(c, box, x, y, z, fill) { if (box === 'none') return; c.fillStyle = fill; c.beginPath(); if (box === 'circle') c.arc(x + z / 2, y + z / 2, z / 2, 0, 7); else c.roundRect(x, y, z, z, box === 'soft' ? z * 0.26 : 0); c.fill(); }
  /* 휘장: 둥근 띠에 이름, 가운데에 그림 */
  function badge(c, d, name, x, y, z, fg, bg) {
    const X = x + z / 2, Y = y + z / 2, R = z / 2, disc = (r, f) => { c.fillStyle = f; c.beginPath(); c.arc(X, Y, r, 0, 7); c.fill(); };
    disc(R, fg); disc(R * 0.955, bg); disc(R * 0.915, fg); disc(R * 0.57, bg);
    const t = name || '브랜드', g = { ...d, slant: 0, wide: 1, track: 0.03, wght: Math.max(d.wght, 600), round: 0 }, n = [...t], size = R * Math.min(0.29, 1.5 / n.length), r = R * 0.742, em = n.map(ch => wordEm(c, ch, g) + 0.1), sum = em.reduce((a, b) => a + b, 0); let a = -sum * size / r / 2;
    n.forEach((ch, i) => { const w = em[i] * size / r; c.save(); c.translate(X, Y); c.rotate(a + w / 2); word(c, ch, g, -(em[i] - 0.1) * size / 2, -r + size * 0.35, size, bg); c.restore(); a += w; });
    const half = sum * size / r / 2 + 0.2; c.strokeStyle = bg; c.lineCap = 'round'; c.lineWidth = R * 0.028; c.beginPath(); c.arc(X, Y, r, -Math.PI / 2 + half, -Math.PI / 2 - half + 2 * Math.PI); c.stroke();
    const k = R * 0.72; (d.core === 'mod' ? M.abs(c, d.seed, X - k / 2, Y - k / 2, k, fg, bg) : M.pic(c, d.pic, X - k / 2, Y - k / 2, k, fg, bg));
  }
  /* 글자 이름형을 다루는 법: 네모에 담기, 한 줄 자르기, 웃는 밑줄, 마침점 */
  function named(c, t, d, x, y, w, h, fg, bg) {
    const mk = d.mk || '', em = wordEm(c, t, d), H = 0.92, px = mk === 'box' ? 0.34 : 0, ex = mk === 'dot' ? 0.27 : 0, py = mk === 'box' ? 0.26 : 0, ey = mk === 'smile' ? 0.36 : 0;
    const s = Math.min(h / (H + py * 2 + ey), w / (em + px * 2 + ex)), W = (em + px * 2 + ex) * s, Z = (H + py * 2 + ey) * s, X = x + (w - W) / 2, Y = y + (h - Z) / 2, tx = X + px * s, base = Y + py * s + 0.81 * s;
    if (mk === 'box') { c.fillStyle = fg; c.beginPath(); c.roundRect(X, Y, W, Z, d.hard < 0.5 ? Z * 0.26 : Z * 0.04); c.fill(); }
    word(c, t, d, tx, base, s, mk === 'box' ? bg : fg);
    if (mk === 'cut') { c.fillStyle = bg; c.fillRect(X - s * 0.05, base - s * 0.29, W + s * 0.1, s * 0.04); }
    if (mk === 'dot') { c.fillStyle = fg; c.beginPath(); c.arc(X + W - s * 0.105, base - s * 0.035, s * 0.105, 0, 7); c.fill(); }
    if (mk === 'smile') { c.strokeStyle = fg; c.lineCap = 'round'; c.lineWidth = s * 0.085; c.beginPath(); const q = Math.min(em * 0.3, 0.9) * s, m = tx + em * s / 2; c.moveTo(m - q, base + s * 0.23); c.quadraticCurveTo(m, base + s * 0.47, m + q, base + s * 0.23); c.stroke(); }
  }
  const sheets = [];
  function sheet(i) { if (!sheets[i]) { const m = sheets[i] = new Image(); m.onload = () => dispatchEvent(new Event('art')); m.src = 'img/c' + i + '.webp'; } return sheets[i]; }
  function symbol(c, d, name, x, y, z, fg, bg) {
    c.save();
    if (d.sym === 'char') {
      const n = +d.ch, m = sheet(Math.floor(n / 12)), k = n % 12, u = m.naturalWidth / 4;
      if (m.complete && u) { c.imageSmoothingQuality = 'high'; c.drawImage(m, k % 4 * u, Math.floor(k / 4) * u, u, u, x - z * 0.06, y - z * 0.06, z * 1.12, z * 1.12); }
    } else if (d.sym === 'mod') { M.abs(c, d.seed, x, y, z, fg, bg);
    } else if (d.sym === 'pic') {
      const box = d.pbox || 'none', has = box !== 'none'; frame(c, box, x, y, z, fg); const k = has ? 0.6 : 1;
      M.pic(c, d.pic, x + z * (1 - k) / 2, y + z * (1 - k) / 2, z * k, has ? bg : fg, has ? fg : bg);
    } else if (d.sym === 'emb') { badge(c, d, name, x, y, z, fg, bg);
    } else if (d.sym === 'ini') {
      const t = first(name, d.whole), has = d.box !== 'none'; frame(c, d.box, x, y, z, fg);
      const g = { ...d, font: d.font === 'serif' ? 'serif' : 'sans', slant: 0, wide: 1, track: 0, round: Math.min(d.round, 0.04), wght: Math.max(d.wght, 640) }, size = z * (has ? (d.whole ? 0.66 : 0.72) : 1.08);
      c.font = face(g, size); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; const q = c.measureText(t), w = q.actualBoundingBoxRight + q.actualBoundingBoxLeft, h = q.actualBoundingBoxAscent + q.actualBoundingBoxDescent;
      word(c, t, g, x + z / 2 - w / 2 + q.actualBoundingBoxLeft - g.round * size / 2, y + z / 2 + h / 2 - q.actualBoundingBoxDescent, size, has ? bg : fg);
      const L = x + z / 2 - w / 2 - z * 0.03, W = w + z * 0.06, Y = y + z / 2 - h / 2; c.fillStyle = has ? fg : bg;
      if (d.cut === 'line') [[0.5, 0.03], [0.66, 0.045], [0.82, 0.06]].forEach(([a, b]) => c.fillRect(L, Y + h * a, W, h * b));
      if (d.cut === 'slash') { c.strokeStyle = c.fillStyle; c.lineWidth = z * 0.045; c.beginPath(); c.moveTo(L, Y + h * 0.86); c.lineTo(L + W, Y + h * 0.2); c.stroke(); }
    }
    c.restore();
  }
  /* 로고 한 벌을 네모 안에 맞춘다. lock: v 위아래, h 옆으로, w 글자만, s 심벌만 */
  function logo(c, d, name, x, y, w, h, fg, bg, lock) {
    lock = lock || d.lock; if (d.sym === 'none' && lock !== 'w') lock = 'w';
    const t = name || '브랜드', em = wordEm(c, t, d), H = 0.92;
    if (lock === 's') { const z = Math.min(w, h); symbol(c, d, t, x + (w - z) / 2, y + (h - z) / 2, z, fg, bg); return; }
    if (lock === 'w' && d.sym === 'none' && d.mk) { named(c, t, d, x, y, w, h, fg, bg); return; }
    if (lock === 'w') { const s = Math.min(h / H, w / em); word(c, t, d, x + (w - em * s) / 2, y + (h - H * s) / 2 + 0.81 * s, s, fg); return; }
    if (lock === 'h') { const k = 1.36, g = 0.3, u = Math.min(h / k, w / (k + g + em)), W = (k + g + em) * u, l = x + (w - W) / 2, z = k * u; symbol(c, d, t, l, y + (h - z) / 2, z, fg, bg); word(c, t, d, l + z + g * u, y + (h - H * u) / 2 + 0.81 * u, u, fg); return; }
    const k = clamp(em * 0.95, 1.7, 2.4), g = 0.42, u = Math.min(h / (k + g + H), w / Math.max(k, em)), T = y + (h - (k + g + H) * u) / 2, z = k * u;
    symbol(c, d, t, x + (w - z) / 2, T, z, fg, bg); word(c, t, d, x + (w - em * u) / 2, T + z + g * u + 0.81 * u, u, fg);
  }

  /* ---------- 줄글 ---------- */
  function lines(c, text, max) {
    const out = []; let cur = '';
    for (const w of String(text).trim().split(/ +/)) {
      const t = cur ? cur + ' ' + w : w; if (c.measureText(t).width <= max) { cur = t; continue; }
      if (cur) out.push(cur); cur = '';
      for (const ch of w) { if (c.measureText(cur + ch).width > max && cur) { out.push(cur); cur = ch; } else cur += ch; }
    }
    if (cur) out.push(cur); return out;
  }
  /* o: x y w size weight max lh fill serif align track. y 는 글 위쪽. 넘치면 글자를 줄인다. 그린 높이를 돌려준다 */
  function para(c, text, o) {
    let size = o.size, ls; const fam = o.serif ? SERIF : SANS, lh = o.lh || 1.28;
    if ('letterSpacing' in c) c.letterSpacing = '0px';
    for (; ; size *= 0.94) { c.font = (o.weight || 500) + ' ' + size + 'px ' + fam; if ('letterSpacing' in c) c.letterSpacing = (o.track || 0) * size + 'px'; ls = lines(c, text, o.w); if (ls.length <= (o.max || 9) && (!o.h || ls.length * size * lh <= o.h) || size < 12) break; }
    /* 마지막 줄에 한 낱말만 남지 않게 줄 너비를 고르게 한다 */
    if (ls.length > 1) for (let w = o.w; w > o.w * 0.5; w -= o.w * 0.03) { const t = lines(c, text, w); if (t.length > ls.length || t.some(l => !text.includes(l))) break; ls = t; }
    c.fillStyle = o.fill; c.textAlign = o.align || 'left'; c.textBaseline = 'alphabetic';
    const y = o.bottom ? o.y - ls.length * size * lh : o.y;
    ls.forEach((l, i) => c.fillText(l, o.x, y + (i + 0.5) * size * lh + size * 0.35));
    if ('letterSpacing' in c) c.letterSpacing = '0px'; return ls.length * size * lh;
  }

  /* ---------- 사진에 입히기 ---------- */
  /* 네 모서리는 사진 너비와 높이에 대한 비율(왼위, 오른위, 오른아래, 왼아래) */
  const PHOTO = {
    bag: { src: 'img/bag.webp', q: { a: [[.2165, .331], [.782, .331], [.7845, .811], [.2165, .811]] } },
    box: { src: 'img/box.webp', q: { a: [[.1675, .2555], [.833, .2555], [.833, .741], [.1675, .741]] } },
    off: { src: 'img/store_off.webp', dim: '#98A3B4', q: { sign: [[.2112, .284], [.7888, .284], [.7888, .4075], [.2112, .4075]], stand: [[.518, .698], [.6035, .698], [.607, .8425], [.519, .8425]] } },
    on: { src: 'img/store_on.webp', q: { sign: [[.2112, .284], [.7888, .284], [.7888, .4075], [.2112, .4075]], stand: [[.518, .698], [.6035, .698], [.607, .8425], [.519, .8425]] } },
    poster: { src: 'img/poster.webp', q: { a: [[.2855, .2845], [.7155, .2845], [.7145, .7872], [.2865, .7872]] } },
    leave: { src: 'img/r_leave.webp', q: { a: [[0.5082, 0.3849], [0.6109, 0.3717], [0.5811, 0.7804], [0.4799, 0.7447]] }, cut: [[0.5082, 0.3849], [0.6042, 0.3730], [0.6109, 0.3836], [0.5915, 0.6323], [0.5863, 0.6442], [0.5789, 0.6495], [0.5595, 0.6918], [0.5499, 0.7315], [0.5476, 0.7540], [0.5402, 0.7646], [0.4836, 0.7460], [0.4799, 0.7354], [0.4881, 0.6442], [0.4948, 0.6230], [0.4963, 0.6085], [0.4911, 0.5992]] },
    apron: { src: 'img/apron.webp', q: { a: [[.24, .32], [.76, .32], [.76, .915], [.24, .915]] }, cut: [[0.3692,0.3275],[0.3657,0.3479],[0.3611,0.3682],[0.3553,0.3886],[0.3495,0.4089],[0.3426,0.4293],[0.331,0.4496],[0.316,0.47],[0.2975,0.4904],[0.2731,0.5107],[0.2697,0.5311],[0.2685,0.5514],[0.2674,0.5718],[0.2662,0.5921],[0.265,0.6125],[0.2627,0.6329],[0.2627,0.6532],[0.2616,0.6736],[0.2593,0.6939],[0.2593,0.7143],[0.2593,0.7346],[0.2593,0.755],[0.2546,0.7754],[0.2523,0.7957],[0.2512,0.8161],[0.2512,0.8364],[0.25,0.8568],[0.25,0.8771],[0.25,0.8975],[0.252,0.9045],[0.36,0.9115],[0.5,0.9075],[0.62,0.911],[0.749,0.9045],[0.7477,0.8975],[0.7477,0.8771],[0.7477,0.8568],[0.7465,0.8364],[0.7454,0.8161],[0.7442,0.7957],[0.7419,0.7754],[0.7407,0.755],[0.7384,0.7346],[0.7373,0.7143],[0.7361,0.6939],[0.7361,0.6736],[0.7338,0.6532],[0.7338,0.6329],[0.7315,0.6125],[0.7303,0.5921],[0.7292,0.5718],[0.7292,0.5514],[0.7269,0.5311],[0.7245,0.5107],[0.6979,0.4904],[0.6794,0.47],[0.6667,0.4496],[0.6562,0.4293],[0.6481,0.4089],[0.6412,0.3886],[0.6354,0.3682],[0.6308,0.3479],[0.6262,0.3275]] }
  };
  const imgs = {};
  function photo(key) { if (!imgs[key]) { const m = imgs[key] = new Image(); m.onload = () => dispatchEvent(new Event('art')); m.src = PHOTO[key].src; } return imgs[key]; }
  const ready = keys => Promise.all(keys.map(k => { const m = photo(k); return m.complete && m.naturalWidth ? 0 : new Promise(r => { m.addEventListener('load', r); m.addEventListener('error', r); }); }));
  function warp(c, art, q) {
    const N = 6, W = art.width, H = art.height, P = (u, v) => [0, 1].map(i => (q[0][i] * (1 - u) + q[1][i] * u) * (1 - v) + (q[3][i] * (1 - u) + q[2][i] * u) * v);
    const tri = (s, t) => {
      const [[a, b], [e, f], [g, h]] = s, [[A, D], [E, F], [G, K]] = t, z = (e - a) * (h - b) - (g - a) * (f - b); if (!z) return;
      const m = [((E - A) * (h - b) - (G - A) * (f - b)) / z, ((F - D) * (h - b) - (K - D) * (f - b)) / z, ((G - A) * (e - a) - (E - A) * (g - a)) / z, ((K - D) * (e - a) - (F - D) * (g - a)) / z];
      const cx = (A + E + G) / 3, cy = (D + F + K) / 3, o = p => { const dx = p[0] - cx, dy = p[1] - cy, l = Math.hypot(dx, dy) || 1; return [p[0] + dx / l * 0.7, p[1] + dy / l * 0.7]; };
      c.save(); c.beginPath(); t.map(o).forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.closePath(); c.clip();
      c.transform(m[0], m[1], m[2], m[3], A - m[0] * a - m[2] * b, D - m[1] * a - m[3] * b); c.drawImage(art, 0, 0); c.restore();
    };
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const u = i / N, v = j / N, U = (i + 1) / N, V = (j + 1) / N, s = [[u * W, v * H], [U * W, v * H], [U * W, V * H], [u * W, V * H]], t = [P(u, v), P(U, v), P(U, V), P(u, V)];
      tri([s[0], s[1], s[2]], [t[0], t[1], t[2]]); tri([s[0], s[2], s[3]], [t[0], t[2], t[3]]);
    }
  }
  /* arts: { 자리 이름: (c, w, h) => 그림 }. 사진을 칸에 꽉 채우고(가운데 기준 focus) 흰 면에 곱하기로 얹는다 */
  function scene(c, key, x, y, w, h, arts, focus) {
    const m = photo(key), f = PHOTO[key]; if (!m.complete || !m.naturalWidth) { c.fillStyle = '#C9CDD0'; c.fillRect(x, y, w, h); return false; }
    const s = Math.max(w / m.naturalWidth, h / m.naturalHeight) * (focus && focus[2] || 1), W = m.naturalWidth * s, H = m.naturalHeight * s;
    const X = x + clamp(w / 2 - W * (focus ? focus[0] : 0.5), w - W, 0), Y = y + clamp(h / 2 - H * (focus ? focus[1] : 0.5), h - H, 0);
    const o = canvas(w, h), z = o.getContext('2d'); z.imageSmoothingQuality = 'high'; z.drawImage(m, X - x, Y - y, W, H);
    for (const k in arts || {}) {
      const q = f.q[k]; if (!q) continue; const Q = q.map(p => [X - x + p[0] * W, Y - y + p[1] * H]);
      const aw = Math.hypot(Q[1][0] - Q[0][0], Q[1][1] - Q[0][1]), ah = Math.hypot(Q[3][0] - Q[0][0], Q[3][1] - Q[0][1]), r = aw < 500 ? 2 : 1, a = canvas(aw * r, ah * r), ac = a.getContext('2d');
      arts[k](ac, a.width, a.height); const layer = canvas(w, h); const lc = layer.getContext('2d'); if (f.cut) { lc.beginPath(); f.cut.forEach((p, i) => lc[i ? 'lineTo' : 'moveTo'](X - x + p[0] * W, Y - y + p[1] * H)); lc.clip(); } warp(lc, a, Q);
      z.save(); z.globalCompositeOperation = 'multiply'; z.globalAlpha = f.a || 0.97; z.drawImage(layer, 0, 0); z.restore();
    }
    if (f.dim) { z.globalCompositeOperation = 'multiply'; z.fillStyle = f.dim; for (const k in f.q) { z.beginPath(); f.q[k].forEach((p, i) => z[i ? 'lineTo' : 'moveTo'](X - x + p[0] * W, Y - y + p[1] * H)); z.fill(); } }
    c.drawImage(o, x, y, w, h); return true;
  }

  /* 면 하나에 로고를 놓는다. size 0~1 은 로고 크기 */
  function plate(s, t, lock, size) {
    const [bg, fg] = surf(s.d, t), k = mix(0.3, 0.78, size == null ? 0.5 : size);
    return (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); logo(c, s.d, s.name, w * (1 - k) / 2, h * (1 - k) / 2, w * k, h * k, fg, bg, lock); };
  }

  const bib = (s, t, size) => { const [bg, fg] = surf(s.d, t), k = mix(0.2, 0.44, size == null ? 0.5 : size); return (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); logo(c, s.d, s.name, w * (0.5 - k / 2), h * 0.12, w * k, h * 0.2, fg, bg); }; };

  /* ---------- 광고 포스터 (2:3) ---------- */
  /* 바탕은 재질, 문장은 크게, 심벌은 화면 밖으로 나갈 만큼 크게 잘라 한 톤으로 얹는다 */
  function poster(s, o) {
    return (c, w, h) => {
      const d = s.d, bm = o.bg || 'm', [bg, fg] = surf(d, bm), u = w / 100, p = pal(d), sym = o.lay === 'sym' && d.sym !== 'none', quiet = lum(bg) > 0.3 ? blend(bg, p.k, 0.13) : blend(bg, '#FFFFFF', 0.16), pop = contrast(p.a, bg) >= 1.7 ? p.a : quiet;
      ground(c, d, bm, 0, 0, w, h);
      if (sym) { if (d.sym === 'char') symbol(c, d, s.name, 12 * u, 20 * u, 76 * u, fg, bg); else stamp(c, 12 * u, 20 * u, 76 * u, 76 * u, fg, (z, f, b) => symbol(z, d, s.name, 2 * u, 2 * u, 72 * u, f, b)); }
      else if (d.sym === 'char') symbol(c, d, s.name, 44 * u, 84 * u, 58 * u, fg, bg);
      else if (d.sym !== 'none') { c.save(); c.beginPath(); c.rect(0, 0, w, h); c.clip(); stamp(c, 45 * u, 74 * u, 92 * u, 92 * u, pop, (z, f, b) => symbol(z, d.sym === 'emb' ? { ...d, sym: 'pic', pbox: 'none' } : d, s.name, 1 * u, 1 * u, 88 * u, f, b)); c.restore(); }
      c.lineWidth = 0.45 * u; c.strokeStyle = fg; c.beginPath(); c.roundRect(8 * u, 7 * u, 14 * u, 7.4 * u, 3.7 * u); c.stroke(); para(c, '광고', { x: 15 * u, y: 7.9 * u, w: 15 * u, size: 4.5 * u, weight: 600, align: 'center', fill: fg });
      if (sym) para(c, o.hook, { x: 8 * u, y: 99 * u, w: 84 * u, size: 8.6 * u, weight: 700, track: -0.035, max: 3, h: 30 * u, fill: fg });
      else para(c, o.hook, { x: 8 * u, y: 20 * u, w: 84 * u, size: 13.6 * u, weight: 700, track: -0.05, lh: 1.24, max: 5, h: (d.sym === 'none' ? 86 : 62) * u, fill: fg });
      const hw = 36 * u; logoLeft(c, s, 8 * u, h - 24.5 * u, hw, 10 * u, fg, null); para(c, s.slogan, { x: 8 * u, y: h - 12 * u, w: (d.sym === 'none' || sym ? 84 : 35) * u, size: 4.2 * u, weight: 500, max: d.sym === 'none' || sym ? 1 : 2, h: 10 * u, lh: 1.22, fill: fg });
    };
  }
  /* 왼쪽에 붙인 가로 로고 */
  function logoLeft(c, s, x, y, w, h, fg, bg) {
    const d = s.d, em = wordEm(c, s.name || '브랜드', d), solo = d.sym === 'none', k = solo ? 0 : 1.36, g = solo ? 0 : 0.3, u = Math.min(h / Math.max(k, 0.92), w / (k + g + em)), W = (k + g + em) * u;
    (bg ? logo : press)(c, d, s.name, x, y, W, h, fg, bg, solo ? 'w' : 'h');
  }

  /* ---------- 시안 한 장: 로고, 무늬, 색, 글자 ---------- */
  function pattern(c, s, x, y, w, h, fg, bg, n) {
    c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.fillStyle = bg; c.fillRect(x, y, w, h);
    const z = w / n, solo = s.d.sym === 'none'; for (let i = 0; i <= n; i++) for (let j = 0; j * z < h + z; j++) {
      if (solo) { if (!i) { const q = z * 0.6, em = (wordEm(c, s.name, s.d) + 0.45) * q; for (let X = x - (j % 2) * em * 0.5; X < x + w; X += em) word(c, s.name, s.d, X, y + (j + 0.8) * z * 0.8, q, fg); } }
      else symbol(c, s.d, s.name, x + (i - (j % 2 ? 0.5 : 0)) * z + z * 0.16, y + j * z + z * 0.16, z * 0.68, fg, bg);
    }
    c.restore();
  }
  /* 시안 한 장: 재질 위의 로고, 크게 자른 심벌, 한 줄 소개와 색 */
  function board(c, s, w, h) {
    const d = s.d, p = pal(d), [bg, fg] = surf(d, 'm'), a = Math.round(h * 0.64), b = h - a, half = Math.round(w * 0.46), hot = contrast(p.a, p.k) >= 2.4 ? p.a : p.s;
    ground(c, d, 'm', 0, 0, w, a); press(c, d, s.name, w * 0.18, a * 0.2, w * 0.64, a * 0.6, fg, bg);
    c.save(); c.beginPath(); c.rect(0, a, half, b); c.clip(); c.fillStyle = d.sym === 'char' ? p.a : p.k; c.fillRect(0, a, half, b);
    if (d.sym === 'none') { const z = b * 1.05, em = wordEm(c, s.name, d); word(c, s.name, d, half * 0.09 - em * z * 0.04, a + b * 0.98, z, hot); }
    else { const z = half * (d.sym === 'char' ? 1.05 : 1.2), e = d.sym === 'emb' ? { ...d, sym: 'pic', pbox: 'none' } : d; symbol(c, e, s.name, half * (d.sym === 'char' ? -0.02 : 0.16), a + b * (d.sym === 'char' ? 0.08 : 0.16), z, hot, p.k); }
    c.restore(); c.fillStyle = p.s; c.fillRect(half, a, w - half, b); const m = w * 0.05;
    para(c, s.slogan || s.hello, { x: half + m, y: a + m, w: w - half - m * 2, size: w * 0.056, weight: d.font === 'serif' ? 500 : 650, serif: d.font === 'serif', track: -0.035, max: 3, h: b - m * 2.3 - b * 0.17, fill: p.k });
    const r = b * 0.075; [p.m, p.a, p.k].forEach((v, i) => { c.fillStyle = v; c.beginPath(); c.arc(half + m + r + i * r * 2.5, h - m - r, r, 0, 7); c.fill(); });
  }

  /* 성격 막대 넷 → 디자인 값 */
  function design(v, over) {
    const [e, h, n, l] = v, serif = n < 0.42; let best = 0, bd = 9;
    B.PALS.forEach((p, i) => { const q = p[4].reduce((a, x, k) => a + (x - v[k]) ** 2 * [1.3, 0.7, 0.7, 1][k], 0); if (q < bd) { bd = q; best = i; } });
    const mt = l > 0.62 ? 'fold' : n > 0.72 ? 'glass' : h < 0.42 ? 'cloth' : 'wall';
    return Object.assign({ mat: mt, font: serif ? 'serif' : 'sans', wght: Math.round(mix(serif ? 620 : 800, serif ? 380 : 420, l) - (h < 0.5 ? (0.5 - h) * 330 : 0)), round: h < 0.5 && !serif ? (0.5 - h) * 0.08 * mix(1, 0.45, l) : 0, slant: e > 0.8 ? (e - 0.8) * 0.6 : 0, wide: clamp(1 + (h - 0.5) * 0.16, 0.94, 1.08), track: mix(-0.045, 0.12, l), hard: h, pal: best, sym: 'mod', seed: 1, box: h < 0.5 ? 'circle' : 'square', whole: false, ch: 36, pic: 0, pbox: 'none', cut: '', mk: '', core: 'pic', lock: 'v' }, over || {});
  }

  window.Draw = { ground, press, stamp, bib, mat, blend, INK, SANS, SERIF, PHOTO, clamp, mix, contrast, on, pal, surf, logo, logoLeft, symbol, wordEm, word, para, photo, ready, scene, plate, poster, board, pattern, design, canvas, first };
})();
