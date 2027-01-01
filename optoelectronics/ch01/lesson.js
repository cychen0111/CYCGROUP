/* 第 1 章 光的特性 / Chapter 1 Nature and Properties of Light */
(function () {
var C = PAL, PI = Math.PI;
function eng(v, u) { /* engineering prefix */ var p = [[1e12, 'T'], [1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'μ'], [1e-9, 'n'], [1e-12, 'p'], [1e-15, 'f']], i; for (i = 0; i < p.length; i++) if (Math.abs(v) >= p[i][0] * .9995) return (v / p[i][0]).toPrecision(3) + ' ' + p[i][1] + u; return v.toExponential(1) + ' ' + u; }
function sci(v) { var e = Math.floor(Math.log10(v)), s = String(e).split('').map(function (c) { return c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }).join(''); return (v / Math.pow(10, e)).toFixed(1) + '×10' + s; }

/* 1.1 */
var SYS = [
  [['雷射二極體', 'Laser diode', 'InGaAsP'], ['調變器', 'Modulator', 'LiNbO₃'], ['光纖', 'Fiber', 'SiO₂'], ['光偵測器', 'Photodetector', 'InGaAs']],
  [['閃光燈 LED', 'Flash LED', 'InGaN'], ['鏡頭', 'Lens', ['玻璃、塑膠', 'glass, polymer']], ['空氣', 'Air', 'N₂, O₂'], ['CMOS 感測器', 'CMOS sensor', 'Si']],
  [['紅外線雷射', 'IR laser', 'GaAs'], ['掃描鏡', 'Scan mirror', ['矽鍍金', 'Si + Au']], ['大氣', 'Atmosphere', 'N₂, O₂'], ['崩潰光二極體', 'Avalanche PD', 'Si']],
  [['太陽', 'The Sun', ['氫、氦電漿', 'H, He plasma']], ['抗反射膜', 'AR coating', 'SiNₓ'], ['蓋板玻璃', 'Cover glass', 'SiO₂'], ['太陽能電池', 'Solar cell', 'Si']]];
function d11(g, S, t) {
  var W = g.W, H = g.H, y = H * (g.sm ? .38 : .45), xs = [.13, .38, .63, .88].map(function (u) { return u * W; }), fn = [['產生', 'Generate'], ['操控', 'Manipulate'], ['傳送', 'Transport'], ['偵測', 'Detect']], col = [wl(620), wl(560), wl(480), wl(530)][S.Sys], f = S.f, r = g.sm ? 42 : 78;
  for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) { var u = ((t * .35 + j / 3) % 1), px = lerp(xs[i] + r, xs[i + 1] - r, u); g.fade(f > i + .5 ? 1 : .12, function () { g.photon(px, y, 0, col, { len: g.sm ? 20 : 34, A: g.sm ? 6 : 9, w: g.sm ? 2.2 : 3 }); }); }
  xs.forEach(function (x, i) {
    var on = f >= i + .5 || f === 0;
    g.fade(on ? 1 : .28, function () {
      g.circ(x, y, r, { f: C.panel, c: on ? col : C.faint, w: 2.5 });
      if (i === 0) { if (S.Sys === 3) { g.glow(x, y, r * .9, '#ffdf80', .9); g.circ(x, y, r * .42, { f: '#ffe28a' }); } else { g.glow(x, y - 4, r * .8, col, .8); g.rect(x - r * .42, y + 2, r * .84, r * .2, { f: C.metal }); g.rect(x - r * .42, y - r * .14, r * .84, r * .16, { f: col }); g.rect(x - r * .42, y - r * .34, r * .84, r * .2, { f: C.metalDark }); } }
      if (i === 1) { if (S.Sys === 1) g.lens(x, y, r * .62, true, 11); else if (S.Sys === 2) g.at(x, y, Math.sin(t * 1.5) * .35 - .7, function () { g.rect(-r * .5, -4, r, 8, { f: C.metal }); }); else if (S.Sys === 3) { g.rect(x - 9, y - r * .5, 6, r, { f: '#5b7cff' }); g.rect(x - 3, y - r * .5, 18, r, { f: C.metalDark }); } else { g.path([[x - r * .6, y], [x - r * .3, y], [x - r * .1, y - r * .25], [x + r * .1, y - r * .25], [x + r * .3, y], [x + r * .6, y]], { c: col, w: 3 }); g.path([[x - r * .3, y], [x - r * .1, y + r * .25], [x + r * .1, y + r * .25], [x + r * .3, y]], { c: col, w: 3 }); } }
      if (i === 2) { if (S.Sys === 0) { g.circ(x, y, r * .55, { c: C.glassEdge, w: 7 }); g.circ(x, y, r * .55, { c: col, w: 2.5 }); } else if (S.Sys === 3) g.rect(x - r * .2, y - r * .6, r * .4, r * 1.2, { f: C.glass, c: C.glassEdge }); else for (var k = 0; k < 7; k++) g.circ(x + Math.cos(k * 2.4 + t * .2) * r * .55, y + Math.sin(k * 1.7 + t * .15) * r * .5, 3.5, { f: C.dim }); }
      if (i === 3) { g.rect(x - r * .38, y - r * .38, r * .76, r * .76, { f: '#35506d', c: C.metal, r: 3 }); for (var m = 0; m < 3; m++) g.car(x - r * .22 + m * r * .22, y + r * .48 + ((t * 30 + m * 14) % (r * .6)), g.sm ? 6 : 8); }
    });
    g.fade(on ? 1 : .4, function () {
      g.text(T(fn[i][0], fn[i][1]), x, y - r - 30, { s: g.sm ? 17 : 27, w: 700, c: on ? C.ink : C.dim });
      var a = SYS[S.Sys][i], nm = T(a[0], a[1]); if (g.sm && nm.length > 9) nm = nm.replace(' ', '\n');
      g.text(nm, x, y + r + (g.sm ? 58 : 56), { s: g.sm ? 15 : 21 });
      g.text(typeof a[2] === 'string' ? a[2] : T(a[2][0], a[2][1]).replace(g.sm ? ', ' : '~', g.sm ? ',\n' : '~'), x, y + r + (g.sm ? 100 : 90), { s: g.sm ? 15 : 21, w: 700, c: S.mat > .5 ? C.warm : C.dim });
    });
  });
}

/* 1.2 */
var BANDS = [[-2, 1, 'X 光', 'X-ray', '#4a5f8f'], [1, 2.6, '紫外線', 'UV', '#6a53a8'], [2.6, 2.85, '', '', ''], [2.85, 6, '紅外線', 'Infrared', '#7a3f46'], [6, 9, '微波', 'Microwave', '#4b5568']];
function d12(g, S, t) {
  var W = g.W, H = g.H, x0 = W * .05, w = W * .9, y = H * .2, h = H * .13, X = function (l) { return x0 + w * (l + 2) / 11; }, lam = Math.pow(10, S.lg), vis = S.lg > 2.58 && S.lg < 2.89, col = vis ? wl(lam) : S.lg <= 2.58 ? '#c3b2ff' : '#ff9c8a';
  BANDS.forEach(function (b) { if (b[2]) { g.rect(X(b[0]), y, X(b[1]) - X(b[0]), h, { f: b[4] }); g.text(T(b[2], b[3]), (X(b[0]) + X(b[1])) / 2, y + h / 2, { s: g.sm ? 15 : 17, halo: 0, w: 600 }); } });
  g.spec(X(2.58), y, X(2.88) - X(2.58), h, 380, 760);
  [[-2, '0.01 nm'], [0, '1 nm'], [3, '1 μm'], [6, '1 mm'], [9, '1 m']].forEach(function (a) { g.line(X(a[0]), y + h, X(a[0]), y + h + 7, C.dim, 1.5); g.text(a[1], clamp(X(a[0]), x0 + 22, x0 + w - 14), y + h + 20, { s: 14, c: C.dim }); });
  g.path([[X(S.lg), y - 3], [X(S.lg) - 8, y - 16], [X(S.lg) + 8, y - 16]], { f: col, close: 1 }); g.line(X(S.lg), y, X(S.lg), y + h, '#fff', 2.5);
  /* visible band enlarged */
  var bx = W * .05, by = H * .46, bw = W * (g.sm ? .9 : .46), bh = H * .11;
  g.fade(S.zoom, function () {
    g.path([[X(2.6), y + h + 1], [bx, by]], { c: C.faint, w: 1.5 }); g.path([[X(2.845), y + h + 1], [bx + bw, by]], { c: C.faint, w: 1.5 });
    g.spec(bx, by, bw, bh, 400, 700); [400, 500, 600, 700].forEach(function (n) { g.text(n + ' nm', clamp(bx + bw * (n - 400) / 300, bx + 24, bx + bw - 24), by + bh + 15, { s: 14, c: C.dim }); });
    if (vis) g.line(bx + bw * (lam - 400) / 300, by - 4, bx + bw * (lam - 400) / 300, by + bh + 4, '#fff', 3);
    g.text(T('可見光', 'Visible light'), bx + bw / 2, by + bh / 2, { s: 17, w: 700, halo: 0, c: '#0b1d33' });
  });
  /* photon */
  var E = 1240 / lam, px = g.sm ? W * .5 : W * .77, py = g.sm ? H * .82 : H * .62, L = clamp(9 + (S.lg + 2) * 5.2, 8, 66);
  if (!g.sm) g.rect(W * .56, H * .43, W * .39, H * .47, { f: C.panel, r: 4 });
  g.photon(px + Math.sin(t * 1.3) * 8, py - (g.sm ? 2 : 42), 0, col, { len: g.sm ? 130 : 210, L: L, A: 22, w: 3.2 });
  g.text(T('一個光子的能量  ', 'Energy of one photon  ') + eng(E, 'eV'), px, py + (g.sm ? 42 : 36), { s: g.sm ? 18 : 22, w: 700, c: C.ink });
  if (!g.sm) g.text(S.cnt > .5 ? T('1 mW 的光，每秒 ', '1 mW carries ') + sci(.001 / (E * 1.602e-19)) + T(' 個光子', ' photons per second') : T('波長越短，能量越大', 'Shorter wavelength, larger energy'), px, py + 74, { s: 17, c: C.dim });
  else if (S.cnt > .5) g.text(T('1 mW：每秒 ', '1 mW: ') + sci(.001 / (E * 1.602e-19)) + T(' 個光子', ' photons/s'), px, py + 66, { s: 15, c: C.dim });
  if (!g.sm) g.fade(1 - S.zoom * .0, function () { [[-1, '原子', 'atom'], [2, '病毒', 'virus'], [4, '細胞', 'cell'], [6.7, '米粒', 'rice grain'], [9, '人', 'person']].forEach(function (a) { g.text(T(a[1], a[2]), clamp(X(a[0]), x0 + 26, x0 + w - 24), y - 32, { s: 14, c: C.dim }); }); });
}

/* 1.3 */
var MET = [['銫 Cs', 'Cesium', 2.14], ['鈉 Na', 'Sodium', 2.36], ['鋅 Zn', 'Zinc', 4.33], ['銅 Cu', 'Copper', 4.65]];
function d13(g, S, t, dt) {
  var W = g.W, H = g.H, E = 1240 / S.lam, phi = MET[S.Metal][2], K = E - phi, col = S.lam < 385 ? '#c3b2ff' : wl(S.lam), q = S._, px = W * .12, top = H * .12, bot = H * (g.sm ? .56 : .84), cx = W * (g.sm ? .88 : .62), my = (top + bot) / 2;
  q.ph = q.ph || []; q.el = q.el || []; q.a = (q.a || 0) + dt * S.I * .16;
  while (q.a > 1) { q.a--; var v = Math.random(); q.ph.push({ u: 0, y: lerp(top + 36, bot - 30, v), k: Math.random() }); }
  g.rect(px - 16, top, 20, bot - top, { f: C.metal, r: 2 }); g.rect(cx - 4, top, 14, bot - top, { f: C.metalDark, r: 2 });
  g.text(T(MET[S.Metal][0], MET[S.Metal][1]), px - 6, top - 18, { s: 17, w: 600 }); g.text(T('收集極', 'Collector'), cx, top - 18, { s: 16, c: C.dim });
  q.ph = q.ph.filter(function (p) {
    p.u += dt * .95; var sx = px + (cx - px) * .6, sy = p.y - (bot - top) * .5, x = lerp(sx, px + 6, p.u), y = lerp(sy, p.y, p.u);
    if (y > top - 30) g.photon(x, y, Math.atan2(p.y - sy, px + 6 - sx), col, { len: g.sm ? 30 : 46, L: clamp(S.lam / 34, 7, 19), A: g.sm ? 6 : 9, w: 2.8 });
    if (p.u >= 1) { if (K > 0 && p.k < .55) q.el.push({ x: px + 8, y: p.y, v: Math.sqrt(Math.max(.02, K * (.35 + .65 * Math.random()))) }); return false; } return true;
  });
  q.el = q.el.filter(function (e) { e.x += dt * 130 * e.v; g.car(e.x, e.y, g.sm ? 9 : 12); return e.x < cx - 8; });
  g.text(K > 0 ? T('有光電子', 'Electrons come out') : T('沒有光電子', 'No electrons'), (px + cx) / 2, bot + 24, { s: 20, w: 700, c: K > 0 ? C.ok : C.bad });
  /* energy bars */
  var bx = g.sm ? W * .1 : W * .72, by = g.sm ? H * .93 : H * .84, sc = g.sm ? W * .8 / 6.4 : H * .66 / 6.4;
  if (g.sm) {
    var b1 = H * .74, b2 = H * .87; g.rect(bx, b1, E * sc, 26, { f: col }); g.text('hν = ' + E.toFixed(2) + ' eV', bx + 4, b1 - 11, { al: 'left', s: 15 });
    g.rect(bx, b2, phi * sc, 26, { f: C.metal }); if (K > 0) g.rect(bx + phi * sc, b2, K * sc, 26, { f: C.e }); g.text('φ = ' + phi.toFixed(2) + (K > 0 ? '    K = ' + K.toFixed(2) + ' eV' : ' eV'), bx + 4, b2 - 11, { al: 'left', s: 15 });
  } else {
    var w = 64, x1 = bx + 10, x2 = bx + 128; g.line(bx - 6, by, bx + 226, by, C.faint, 2);
    g.rect(x1, by - E * sc, w, E * sc, { f: col }); g.text(T('光子能量', 'Photon energy') + '\nhν = ' + E.toFixed(2) + ' eV', x1 + w / 2, by + 28, { s: 15 });
    g.rect(x2, by - phi * sc, w, phi * sc, { f: C.metal }); g.text(T('功函數 φ', 'Work function φ') + '\n' + phi.toFixed(2) + ' eV', x2 + w / 2 + 8, by + 28, { s: 15 });
    if (K > 0) { g.rect(x2, by - E * sc, w, K * sc, { f: C.e }); g.text(T('動能 K', 'Kinetic energy K') + '\n' + K.toFixed(2) + ' eV', x2 + w / 2 + 6, by - E * sc - 26, { s: 15, c: C.e }); }
    g.line(x1, by - E * sc, x2 + w, by - E * sc, '#fff', 1, [4, 5]);
  }
}

/* 1.4 */
function d14(g, S, t) {
  var W = g.W, H = g.H, y = H * .47, x0 = W * .06, x1 = W * .94, mid = lerp(x1, W * .5, S.med), A = H * .2, L1 = S.lam * (g.sm ? .3 : .42), n = S.n, L2 = L1 / n, ph = t * 2.2, col = wl(S.lam);
  if (S.med > .02) { g.rect(mid, H * .12, x1 - mid, H * .7, { f: 'rgba(126,190,255,' + .07 * n + ')' }); g.text(T('介質 n = ', 'Medium n = ') + n.toFixed(2), (mid + x1) / 2, H * .17, { s: 18, w: 600 }); g.text(T('真空', 'Vacuum'), (x0 + mid) / 2, H * .17, { s: 18, w: 600 }); }
  g.arrow(x0 - 8, y, x1 + 10, y, C.faint, 2);
  function at(x) { return x < mid ? 2 * PI * (x - x0) / L1 : 2 * PI * ((mid - x0) / L1 + (x - mid) / L2); }
  var p = [], q = [], x, v; for (x = x0; x <= x1; x += 3) { v = Math.sin(at(x) - ph); p.push([x, y - A * v]); q.push([x + A * .5 * v, y + A * .42 * v]); }
  g.fade(S.b, function () { for (var i = 0; i < q.length; i += 5) g.line(p[i][0], y, q[i][0], q[i][1], C.h, 1); g.path(q, { c: C.h, w: 2.5 }); g.text(T('磁場 B', 'Magnetic field B'), x0 + W * .1, y + A * .42 + 26, { s: 17, c: C.h }); });
  for (var i = 0; i < p.length; i += 5) g.line(p[i][0], y, p[i][0], p[i][1], col, .8); g.path(p, { c: col, w: 3.6 });
  g.text(T('電場 E', 'Electric field E'), x0 + 4, y - A - 20, { s: 17, c: col, al: 'left' });
  /* wavelength marks at crests */
  function crest(a, b, L, lo) { var k0 = Math.ceil((at(lo) - ph - PI / 2) / (2 * PI)), xx = lo; for (; xx < lo + L * 2; xx += .5) if (at(xx) - ph >= PI / 2 + 2 * PI * k0) break; return xx; }
  var c1 = crest(0, 0, L1, x0 + 10), yy = y + A + 30; if (c1 + L1 < mid) { g.line(c1, y - A, c1, yy, C.dim, 1, [4, 4]); g.line(c1 + L1, y - A, c1 + L1, yy, C.dim, 1, [4, 4]); g.dim(c1, yy, c1 + L1, yy, S.med > .5 ? 'λ' : T('波長 λ', 'Wavelength λ'), { dy: 18, s: 18 }); }
  if (S.med > .5) { var c2 = crest(0, 0, L2, mid + 6); if (c2 + L2 < x1) { g.line(c2, y - A, c2, yy, C.dim, 1, [4, 4]); g.line(c2 + L2, y - A, c2 + L2, yy, C.dim, 1, [4, 4]); g.dim(c2, yy, c2 + L2, yy, 'λ/n', { dy: 18, s: 18 }); } }
  g.fade(S.amp, function () { g.dim(x1 - 4, y, x1 - 4, y - A, '', {}); g.text(T('振幅 A', 'Amplitude A'), x1 - 12, y - A - 20, { al: 'right', s: 17 }); });
  /* clock for the period */
  var kx = W * (g.sm ? .3 : .4), ky = H * .9, r = H * .068; g.fade(S.clk, function () { g.circ(kx, ky, r, { c: C.dim, w: 2 }); g.line(kx, ky, kx + r * .82 * Math.sin(ph), ky - r * .82 * Math.cos(ph), C.warm, 3); g.text(T('一圈 = 一個週期', 'One turn = one period') + (g.sm ? '\n' : '  ') + 'τ = ' + (S.lam / 299.8).toFixed(2) + ' fs', kx + r + 14, ky, { al: 'left', s: 16 }); });
}

/* 1.5 */
function pol(g, x, y, r, ang, name) { g.circ(x, y, r * .42, { ry: r, f: 'rgba(160,185,210,.25)', c: C.metal, w: 2.5 }); var dx = Math.sin(ang) * r * .36, dy = Math.cos(ang) * r * .86; g.line(x - dx, y + dy, x + dx, y - dy, C.warm, 3.5); g.text(name, x, y + r + 22, { s: 16 }); }
function evec(g, x, y, ang, a, c) { var dx = Math.sin(ang) * a * .5, dy = Math.cos(ang) * a; g.arrow(x, y, x + dx, y - dy, c, 3); g.arrow(x, y, x - dx, y + dy, c, 3); }
function d15(g, S, t) {
  var W = g.W, H = g.H, y = H * (g.sm ? .3 : .36), r = H * (g.sm ? .15 : .2), x1 = W * .24, xm = W * .48, x2 = W * .7, R = PI / 180, col = wl(530), I1 = S.un > .5 ? .5 : 1, am = S.Mid ? S.am * R : 0, Im = S.Mid ? I1 * Math.pow(Math.cos(am), 2) : I1, I2 = Im * Math.pow(Math.cos(S.a2 * R - am), 2), osc = .55 + .45 * Math.cos(t * 3);
  function beam(a, b, I) { g.fade(.12 + .88 * I, function () { g.ray([[a, y], [b, y]], col, 7, { arrow: 0 }); }); }
  beam(W * .02, x1, 1); beam(x1, S.Mid ? xm : x2, I1); if (S.Mid) beam(xm, x2, Im); if (I2 > .004) beam(x2, W * .97, I2);
  if (S.un > .5) [0, .5, 1, 1.5].forEach(function (k) { evec(g, W * .1, y, k * PI / 2 + .2, r * .6, '#fff'); }); else evec(g, W * .1, y, 0, r * .7 * osc, '#fff');
  evec(g, W * .355, y, 0, r * .62 * osc * Math.sqrt(I1 * 2), '#fff'); if (S.Mid) evec(g, W * .59, y, am, r * .62 * osc * Math.sqrt(Im * 2), '#fff');
  if (I2 > .01) evec(g, W * .85, y, S.a2 * R, r * .62 * osc * Math.sqrt(I2 * 2), '#fff');
  pol(g, x1, y, r, 0, T('偏振片', 'Polarizer') + ' 0°'); if (S.Mid) pol(g, xm, y, r, am, S.am.toFixed(0) + '°'); pol(g, x2, y, r, S.a2 * R, T('檢偏片 ', 'Analyzer ') + S.a2.toFixed(0) + '°');
  g.text(T('穿透 ', 'Passes ') + (I2 * 100).toFixed(1) + '%', W * .97, y - r - 8, { al: 'right', s: 20, w: 700, c: I2 > .01 ? C.ok : C.bad });
  var p = g.plot({ x: W * .1, y: H * (g.sm ? .6 : .7), w: W * .8, h: H * (g.sm ? .25 : .17), xr: [0, 180], yr: [0, .55], xt: [[0, '0°'], [45, '45°'], [90, '90°'], [135, '135°'], [180, '180°']], yt: [[0, '0'], [.5, '½']], yl: T('穿透光強度與檢偏片角度', 'Transmitted intensity against analyzer angle') });
  p.fn(function (a) { return Im * Math.pow(Math.cos(a * R - am), 2); }, col, 3); p.pt(S.a2, I2, C.warm, 7);
}

/* 1.6 */
function d16(g, S, t) {
  var W = g.W, H = g.H, y0 = H * .5, x0 = W * .5, i = S.i * PI / 180, n = S.n, sr = Math.sin(i) / n, r = Math.asin(sr), L1 = g.sm ? 40 : 52, L2 = L1 / n, f = t * .55, ci = Math.cos(i), si = Math.sin(i), cr = Math.cos(r), far = W * 1.2, c1 = wl(500), c2 = wl(500);
  g.rect(0, y0, W, H - y0, { f: 'rgba(126,190,255,' + (.05 + .07 * (n - 1)) + ')' }); g.line(0, y0, W, y0, C.glassEdge, 2);
  function fronts(nx, ny, L, c, a, ya, yb, off) { g.clip(0, ya, W, yb - ya, function () { g.fade(a, function () { for (var m = -40; m < 40; m++) { var s = (m + (f % 1)) * L + (off || 0), cx = x0 + nx * s, cy = y0 + ny * s; if (cx < -far || cx > W + far) continue; g.line(cx - ny * far, cy + nx * far, cx + ny * far, cy - nx * far, c, 2); } }); }); }
  fronts(si, ci, L1, c1, .75, 0, y0); g.fade(1, function () { fronts(sr, cr, L2, c2, .75 * S.refr, y0, H); }); if (S.refl > .02) fronts(si, -ci, L1, C.h, .6 * S.refl, 0, y0);
  /* secondary wavelets along the interface for one front */
  var s0 = (f % 1) * L1 + (g.sm ? 1.5 : 2) * L1, k, xj, rad;
  if (i > .03) g.fade(S.hw, function () { for (k = -7; k <= 7; k++) { xj = x0 + k * W * .062; rad = s0 - (xj - x0) * si; if (rad > 2) { g.circ(xj, y0, 4, { f: C.warm }); if (S.refr > .3) g.arc(xj, y0, rad / n, 0, PI, C.warm, 1.6); if (S.refl > .3) g.arc(xj, y0, rad, PI, 2 * PI, C.warm, 1.2); } } var s2 = s0 / n, cx = x0 + sr * s2, cy = y0 + cr * s2; g.clip(0, y0, W, H - y0, function () { g.line(cx - cr * far, cy + sr * far, cx + cr * far, cy - sr * far, '#fff', 3); }); });
  /* rays and angles */
  var D = H * .46; g.line(x0, y0 - D, x0, y0 + D, C.dim, 1.5, [6, 6]); g.ray([[x0 - si * D, y0 - ci * D], [x0, y0]], '#fff', 4); if (S.refr > .3) g.ray([[x0, y0], [x0 + sr * D, y0 + cr * D]], '#fff', 4); if (S.refl > .3) g.fade(S.refl, function () { g.ray([[x0, y0], [x0 + si * D, y0 - ci * D]], C.h, 4); });
  if (S.i > 4) { g.arc(x0, y0, 58, -PI / 2 - i, -PI / 2, C.warm, 2.5); g.text('θ₁ = ' + S.i.toFixed(0) + '°', x0 - si * 112 - 16, y0 - ci * 112, { s: 19, w: 600, al: 'right' }); if (S.refr > .3) { g.arc(x0, y0, 58, PI / 2 - r, PI / 2, C.warm, 2.5); g.text('θ₂ = ' + (r * 180 / PI).toFixed(1) + '°', x0 + sr * 112 + 16, y0 + cr * 112, { s: 19, w: 600, al: 'left' }); } }
  g.tag(T('空氣', 'Air') + ' n₁ = 1.00', 12, 26, { al: 'left', s: 17 }); g.tag(T('介質', 'Medium') + ' n₂ = ' + n.toFixed(2), 12, H - 24, { al: 'left', s: 17 });
}

/* 1.7 two-dimensional wave field behind slits (Huygens sum), pre-computed as a complex amplitude */
function d17(g, S, t) {
  var W = g.W, H = g.H, q = S._, L = g.sm ? 20 : 26, bx = W * .24, sx = W * .8, gw = 132, gh = Math.round(gw * H / (sx - bx)), key = [S.d.toFixed(2), S.s.toFixed(1), S.N, W | 0, H | 0].join(), N = S.N + 1, cy = H / 2, off = N === 1 ? [0] : [-S.s / 2, S.s / 2];
  if (q.key !== key) {
    q.key = key; q.A = new Float32Array(gw * gh); q.B = new Float32Array(gw * gh); var src = [], m = Math.max(3, Math.ceil(S.d * 5)), k = 2 * PI / L, mx = 0;
    off.forEach(function (o) { for (var j = 0; j < m; j++) src.push(cy + o * L + S.d * L * ((j + .5) / m - .5)); });
    for (var iy = 0; iy < gh; iy++) for (var ix = 0; ix < gw; ix++) { var x = (ix + .5) / gw * (sx - bx), y = (iy + .5) / gh * H, a = 0, b = 0; for (var j = 0; j < src.length; j++) { var dy = y - src[j], r = Math.sqrt(x * x + dy * dy), w = Math.sqrt(1 / (r + 4)) * (.35 + .65 * x / (r + .1)); a += w * Math.cos(k * r); b += w * Math.sin(k * r); } q.A[iy * gw + ix] = a; q.B[iy * gw + ix] = b; }
    q.I = []; for (iy = 0; iy < gh; iy++) { var c = iy * gw + gw - 1, v = q.A[c] * q.A[c] + q.B[c] * q.B[c]; q.I.push(v); mx = Math.max(mx, v); } q.mx = mx; q.sc = 1 / Math.sqrt(mx) * .8;
    if (!q.cv) { q.cv = document.createElement('canvas'); } q.cv.width = gw; q.cv.height = gh; q.im = q.cv.getContext('2d').createImageData(gw, gh);
  }
  var co = Math.cos(t * 4), sn = Math.sin(t * 4), d = q.im.data; for (var p = 0; p < gw * gh; p++) { var v = (q.A[p] * co + q.B[p] * sn) * q.sc, u = clamp(v * .5 + .5, 0, 1); d[p * 4] = 11 + 60 * u * u; d[p * 4 + 1] = 29 + 190 * u * u; d[p * 4 + 2] = 51 + 200 * u; d[p * 4 + 3] = 255; }
  q.cv.getContext('2d').putImageData(q.im, 0, 0); g.x.imageSmoothingEnabled = true; g.x.drawImage(q.cv, bx, 0, sx - bx, H);
  var m2, xx; for (m2 = 0; m2 < 20; m2++) { xx = bx - ((m2 + 1) * L - (t * 4 / (2 * PI) % 1) * L); if (xx > 0 && xx < bx) g.line(xx, 0, xx, H, 'rgba(98,210,255,.75)', 3); }
  var e = [0]; off.forEach(function (o) { e.push(cy + o * L - S.d * L / 2, cy + o * L + S.d * L / 2); }); e.push(H); for (m2 = 0; m2 < e.length; m2 += 2) g.rect(bx - 6, e[m2], 12, Math.max(0, e[m2 + 1] - e[m2]), { f: C.metal });
  g.rect(sx, 0, W - sx, H, { f: C.bg }); g.rect(sx, 0, 8, H, { f: C.metalDark }); var pts = q.I.map(function (v, j) { return [sx + 12 + v / q.mx * (W - sx - 26), (j + .5) / gh * H]; }); for (m2 = 0; m2 < gh; m2++) g.rect(sx, m2 / gh * H, 8, H / gh + 1, { f: 'rgba(160,235,255,' + Math.sqrt(q.I[m2] / q.mx).toFixed(2) + ')' }); g.path(pts, { c: C.warm, w: 2.5 });
  g.text(T('屏幕上的\n光強度', 'Intensity\non the screen'), W - 8, 30, { al: 'right', s: 15 }); g.tag(T('平面波', 'Plane wave'), 10, 24, { al: 'left', s: 15 });
  if (S.pd > .3 && N === 2) { var ty = S.Ty === 1 ? q.y1 : cy; if (!q.fy || q.fk !== key) { q.fk = key; var b = 0, best = -1; for (m2 = Math.round(gh * .56); m2 < gh - 1; m2++) if (q.I[m2] > q.I[m2 - 1] && q.I[m2] >= q.I[m2 + 1] && q.I[m2] > b) { b = q.I[m2]; best = m2; } q.fy = best > 0 ? (best + .5) / gh * H : cy; } g.fade(S.pd, function () { g.line(bx, cy + off[0] * L, sx, q.fy, '#fff', 2); g.line(bx, cy + off[1] * L, sx, q.fy, '#fff', 2); g.text(T('路程差 = λ', 'Path difference = λ'), (bx + sx) / 2, H - 22, { s: 18, w: 700 }); }); }
  g.dim(bx + 16, cy + off[0] * L - S.d * L / 2, bx + 16, cy + off[0] * L + S.d * L / 2, '', {}); g.text('d', bx + 30, cy + off[0] * L, { s: 18, w: 700 });
}

/* 1.8 */
var EN = function (n) { return -13.6 / n / n; };
function d18(g, S, t) {
  var W = g.W, H = g.H, x1 = W * .1, x2 = W * (g.sm ? .8 : .6), top = H * .09, hh = H * .5, Y = function (E) { return top + hh * (-E) / 3.6; }, n = S.Up + 3, dE = EN(n) - EN(2), lam = 1240 / dE, col = wl(lam), u = (t % 2.6) / 2.6, ab = S.Abs, yb = H * .68;
  g.text(T('能量 (eV)', 'Energy (eV)'), x1 - 6, top - 22, { al: 'left', s: 15, c: C.dim });
  [2, 3, 4, 5, 6].forEach(function (k) { var y = Y(EN(k)), on = k === n || k === 2; g.line(x1 + 26, y, x2, y, on ? C.ink : C.metal, on ? 3.5 : 2); if (k < 6) { g.text('n = ' + k, x2 + 10, y + (k === 5 ? -3 : 2), { al: 'left', s: 15, c: on ? C.ink : C.dim }); g.text('−' + (-EN(k)).toFixed(2), x1 + 20, y + (k === 5 ? -3 : 2), { al: 'right', s: 14, c: C.dim }); } });
  g.line(x1 + 26, yb, x2, yb, C.metal, 2); g.text('n = 1', x2 + 10, yb, { al: 'left', s: 15, c: C.dim }); g.text('−13.6', x1 + 20, yb, { al: 'right', s: 14, c: C.dim }); g.text('≈', x1 + 26, (yb + Y(-3.4)) / 2, { s: 20, c: C.dim });
  var ex = x1 + 26 + (x2 - x1 - 26) * (.2 + .18 * S.Up), ya = Y(EN(n)), yc = Y(-3.4), dn = ease(clamp((u - .25) / .25, 0, 1)), ye = ab ? lerp(yc, ya, dn) : lerp(ya, yc, dn);
  g.arrow(ex + 20, ab ? yc : ya, ex + 20, ab ? ya : yc, col, 3); g.car(ex, ye - 9, 9);
  if (!ab && u > .42) { var d = (u - .42) / .58; g.photon(ex + 46 + d * W * .42, (ya + yc) / 2 - d * 20, -.08, col, { len: 44, L: 12, A: 9, w: 3 }); }
  if (ab && u < .3) { var d2 = u / .3; g.photon(lerp(W * .02, ex - 14, d2), (ya + yc) / 2, 0, col, { len: 44, L: 12, A: 9, w: 3 }); }
  var tx = g.sm ? W * .5 : W * .84, ty = g.sm ? H * .755 : H * .3; g.text('ΔE = ' + dE.toFixed(2) + ' eV' + (g.sm ? '   λ = ' : '\nλ = ') + lam.toFixed(0) + ' nm', tx, ty, { s: g.sm ? 18 : 24, w: 700, c: col });
  /* spectrum strip */
  var sx = W * .06, sw = W * .88, sy = H * .83, sh = H * .09, X = function (l) { return sx + sw * (l - 390) / 300; }; if (ab) { g.spec(sx, sy, sw, sh, 390, 690); } else g.rect(sx, sy, sw, sh, { f: '#000' });
  [3, 4, 5, 6].forEach(function (k) { var l = 1240 / (EN(k) - EN(2)), cur = k === n; if (S.all > .5 || cur) { if (ab) g.rect(X(l) - 2, sy, 4, sh, { f: '#000' }); else { g.glow(X(l), sy + sh / 2, 26, wl(l), cur ? .8 : .35); g.rect(X(l) - 2, sy, 4, sh, { f: wl(l) }); } g.text(l.toFixed(0), X(l), sy + sh + 14, { s: 14, c: cur ? C.ink : C.dim }); } });
  g.text(ab ? T('吸收光譜：連續光譜中少了幾條線', 'Absorption spectrum: dark lines in a continuous band') : T('發射光譜 (nm)', 'Emission spectrum (nm)'), sx, sy - 13, { al: 'left', s: 15, c: C.dim });
}

/* 1.9 */
function pl(l, T0) { /* l in um; W m^-2 um^-1, exitance */ return 3.7418e8 / Math.pow(l, 5) / (Math.exp(14388 / l / T0) - 1); }
function bbc(T0) { var x = T0 / 100, r = x <= 66 ? 255 : 329.7 * Math.pow(x - 60, -.133), gg = x <= 66 ? 99.47 * Math.log(x) - 161.1 : 288.1 * Math.pow(x - 60, -.0755), b = x >= 66 ? 255 : x <= 19 ? 0 : 138.5 * Math.log(x - 10) - 305; var f = function (v) { return Math.round(clamp(v, 0, 255)); }; return 'rgb(' + f(r) + ',' + f(gg) + ',' + f(b) + ')'; }
function visf(T0) { var s = 0, l; for (l = .4; l < .7; l += .01) s += pl(l + .005, T0) * .01; return s / (5.670e-8 * Math.pow(T0, 4)); }
function d19(g, S, t) {
  var W = g.W, H = g.H, T0 = S.T, lm = 2898 / T0, mx = S.Nor ? pl(lm, T0) * 1.12 : 9.9e7, p = g.plot({ x: W * .09, y: H * .13, w: W * (g.sm ? .86 : .64), h: H * .68, xr: [0, 3], yr: [0, mx], xt: [0, .5, 1, 1.5, 2, 2.5, 3], yt: [], xl: T('波長 (μm)', 'Wavelength (μm)'), yl: T('單位波長的輻射強度', 'Radiation per unit wavelength') }), i, l;
  for (i = 0; i < 30; i++) { l = .4 + i * .01; (function (l) { p.area(function () { return mx; }, wl(l * 1000 + 5, .16), l, l + .0102); p.area(function (v) { return pl(v, T0); }, wl(l * 1000 + 5, .85), l, l + .0102); })(l); }
  if (S.cmp > .5) [3000, 4000, 5000].forEach(function (v) { if (v < T0 - 100) { p.fn(function (x) { return x < .1 ? 0 : pl(x, v); }, C.faint, 2); g.text(v + ' K', p.X(2898 / v) + 30, p.Y(pl(2898 / v, v)) - 10, { s: 14, c: C.dim, al: 'left' }); } });
  p.fn(function (x) { return x < .08 ? 0 : pl(x, T0); }, bbc(T0), 3.5);
  if (lm < 3) { g.line(p.X(lm), p.Y(Math.min(mx, pl(lm, T0))), p.X(lm), p.y + p.h, '#fff', 1.5, [5, 5]); p.pt(lm, Math.min(mx, pl(lm, T0)), '#fff', 5); g.text('λₘₐₓ = ' + (lm * 1000).toFixed(0) + ' nm', p.X(lm) + 14, Math.max(p.Y(Math.min(mx, pl(lm, T0))) - 14, p.y + 12), { al: 'left', s: 17, w: 600 }); }
  var cx = g.sm ? W * .78 : W * .87, cy = g.sm ? H * .34 : H * .36, r = g.sm ? 34 : 56, br = clamp(Math.pow((T0 - 500) / 5300, .6), .12, 1); g.glow(cx, cy, r * 2, bbc(T0), br); g.fade(br, function () { g.circ(cx, cy, r, { f: bbc(T0) }); }); g.text(T0.toFixed(0) + ' K', cx, cy + r + 24, { s: 20, w: 700 });
  if (!g.sm) g.text(T('可見光只占 ', 'Visible share ') + (visf(T0) * 100).toFixed(1) + '%', cx, cy + r + 56, { s: 16, c: C.dim });
}

/* 1.10 */
var WA = [[400, .0066], [420, .0045], [440, .0064], [475, .0114], [500, .0204], [525, .0417], [550, .0565], [575, .0772], [600, .2224], [625, .2834], [650, .34], [675, .448], [700, .624]];
function aw(l) { for (var i = 1; i < WA.length; i++) if (l <= WA[i][0]) return lerp(WA[i - 1][1], WA[i][1], (l - WA[i - 1][0]) / (WA[i][0] - WA[i - 1][0])); return .624; }
function tr(l, m, x) { return m ? Math.exp(-aw(l) * x) : Math.exp(-.097 * Math.pow(550 / l, 4) * x); }
function rgbOf(f) { var a = function (x, y) { var s = 0, n = 0, l; for (l = x; l <= y; l += 10) { s += f(l); n++; } return s / n; }, r = a(600, 670), gg = a(510, 570), b = a(430, 480), m = Math.max(r, gg, b, 1e-6), br = Math.pow(m, .35); return [r / m * br, gg / m * br, b / m * br]; }
function css(c, a) { return 'rgba(' + c.map(function (v) { return Math.round(255 * clamp(v, 0, 1)); }).join(',') + ',' + (a == null ? 1 : a) + ')'; }
function d110(g, S, t) {
  var W = g.W, H = g.H, m = S.Med, x = m ? S.dep : S.am, bx = W * .16, bw = W * .68, y = H * .25, bh = H * .28, n = 48, i, c, X0;
  g.rect(bx, y - bh / 2, bw, bh, { f: m ? 'rgba(40,120,170,.28)' : 'rgba(120,160,210,.10)', c: C.faint });
  for (i = 0; i < n; i++) { X0 = x * i / n; c = rgbOf(function (l) { return tr(l, m, X0); }); g.rect(bx + bw * i / n, y - 9, bw / n + 1, 18, { f: css(c) }); if (!m) { var s = rgbOf(function (l) { return tr(l, 0, X0) * Math.pow(450 / l, 4); }); g.rect(bx + bw * i / n, y - bh / 2, bw / n + 1, bh, { f: css(s, .2 * clamp(x / 6, .3, 1) * (1 - .6 * i / n)) }); } }
  for (i = 0; i < 26; i++) { var px = bx + bw * ((i * .618) % 1), py = y - bh / 2 + bh * ((i * .7549 + .1) % 1); g.circ(px, py, 2.2, { f: C.dim }); }
  g.rect(W * .0, y - 9, bx, 18, { f: '#fff' }); c = rgbOf(function (l) { return tr(l, m, x); }); g.rect(bx + bw, y - 9, W - bx - bw, 18, { f: css(c) });
  if (!m) for (i = 0; i < 6; i++) { var u = (t * .4 + i / 6) % 1, qx = bx + bw * (.12 + .15 * i); g.fade(1 - u, function () { g.photon(qx + (i % 2 ? 1 : -1) * u * 24, y + (i % 2 ? -1 : 1) * (14 + u * bh * .5), (i % 2 ? -1 : 1) * PI / 2, wl(455), { len: 22, L: 8, A: 5 }); }); }
  g.text(T('太陽白光', 'White sunlight'), 8, y - 28, { al: 'left', s: 16 }); g.text(m ? T('海水 ', 'Seawater ') + x.toFixed(0) + ' m' : x < 1.5 ? T('大氣：正午', 'Air: noon') : x > 25 ? T('大氣：日出日落', 'Air: sunrise, sunset') : T('大氣：太陽漸低', 'Air: Sun getting lower'), bx + bw / 2, y - bh / 2 - 18, { s: 18, w: 600 }); g.text(T('穿過後', 'After'), W - 8, y - 28, { al: 'right', s: 16 });
  var p = g.plot({ x: W * .1, y: H * .58, w: W * .84, h: H * .25, xr: [400, 700], yr: [0, 1], xt: [400, 450, 500, 550, 600, 650, 700], yt: [[0, '0'], [1, '100%']], xl: T('波長 (nm)', 'Wavelength (nm)'), yl: T('各波長穿過的比例', 'Share of each wavelength that gets through') });
  for (i = 0; i < 60; i++) (function (l) { p.area(function (v) { return tr(v, m, x); }, wl(l + 2.5, .85), l, l + 5.1); })(400 + i * 5); p.fn(function (v) { return tr(v, m, x); }, '#fff', 2.5);
}

/* 1.11 */
function d111(g, S, t) {
  var W = g.W, H = g.H, sx = W * .1, sy = H * (g.sm ? .34 : .46), u = W * (g.sm ? .2 : .13), k = H * .055, L = S.Las, r = S.r, i, j, hw = function (d) { return L ? 7 + d * 1.2 : d * k; }, col = L ? wl(633) : '#ffe28a', sk = .45;
  function sq(d, c, n, on) { var x = sx + d * u, h = hw(d), p = [[x - h * sk, sy - h - h * .25], [x + h * sk, sy - h + h * .25], [x + h * sk, sy + h + h * .25], [x - h * sk, sy + h - h * .25]]; g.path(p, { f: on ? 'rgba(255,226,138,' + clamp(.75 / d / d * (L ? d * d : 1), .06, .8) + ')' : null, c: c, w: on ? 3 : 1.6, close: 1 }); if (!L) for (i = 1; i < n; i++) { var a = i / n; g.line(lerp(p[0][0], p[1][0], a), lerp(p[0][1], p[1][1], a), lerp(p[3][0], p[2][0], a), lerp(p[3][1], p[2][1], a), c, 1); g.line(lerp(p[0][0], p[3][0], a), lerp(p[0][1], p[3][1], a), lerp(p[1][0], p[2][0], a), lerp(p[1][1], p[2][1], a), c, 1); } return p; }
  var far = g.sm ? 4 : 4.6, e = hw(far); g.path([[sx, sy - (L ? 6 : 0)], [sx + far * u, sy - e], [sx + far * u, sy + e], [sx, sy + (L ? 6 : 0)]], { f: L ? 'rgba(255,90,80,.35)' : 'rgba(255,226,138,.10)', close: 1 });
  if (!L) { [1, 2, 3].forEach(function (d) { if (Math.abs(d - r) > .2) { sq(d, C.faint, d, false); g.text(d + ' m', sx + d * u, sy + hw(d) * 1.25 + 20, { s: 15, c: C.dim }); } }); g.glow(sx, sy, 46, '#ffe28a', .9); g.circ(sx, sy, 11, { f: '#fff3c4' }); for (i = 0; i < 10; i++) { var a = i * PI / 5 + .3; if (Math.abs(Math.sin(a / 2)) > .28) g.line(sx + 20 * Math.cos(a), sy + 20 * Math.sin(a), sx + 34 * Math.cos(a), sy + 34 * Math.sin(a), '#ffe28a', 2); } }
  else { g.rect(sx - 62, sy - 13, 66, 26, { f: C.metalDark, c: C.metal, r: 3 }); }
  sq(r, '#fff', Math.max(1, Math.round(r)), true); g.text('r = ' + r.toFixed(1) + ' m', sx + r * u, sy - hw(r) * 1.25 - 22, { s: 18, w: 700 });
  var E = L ? .001 / (PI * Math.pow(.001 + r * .0005, 2)) : 10 / (4 * PI * r * r), p = g.plot({ x: W * (g.sm ? .12 : .1), y: H * (g.sm ? .7 : .78), w: W * .84, h: H * (g.sm ? .17 : .1), xr: [0, 4], yr: [0, L ? 340 : 3.4], xt: [0, 1, 2, 3, [4, '4 m']], yt: [], yl: T('輻照度 E 與距離', 'Irradiance E against distance') + '   E = ' + (E > 99 ? E.toFixed(0) : E.toFixed(2)) + ' W/m²' });
  p.fn(function (x) { return L ? .001 / (PI * Math.pow(.001 + x * .0005, 2)) : 10 / (4 * PI * Math.max(.1, x * x)); }, col, 3, .05); p.pt(r, E, '#fff', 6);
}

window.LESSON = {
  n: 1,
  lead: ['光既是波，也是一顆一顆的光子。這一章先把描述光的語言學起來：波長、頻率、能量、偏振、光譜。後面每一章都會用到。', 'Light behaves as a wave and also as photons. This chapter builds the language that describes it: wavelength, frequency, energy, polarization and spectrum. Every later chapter uses these words.'],
  pre: ['材料科技導論（一）講過原子結構、電子能階和鍵結。這一章把它們和光連起來：電子在能階之間移動，就會吸收或放出特定顏色的光。', 'Introduction to Materials Technology (I) covered atomic structure, electron energy levels and bonding. This chapter links them to light: an electron that moves between levels absorbs or emits light of a definite color.'],
  ask: [
    ['手機裡有哪些零件在產生光、偵測光？', 'Which parts of a phone make light, and which detect it?', '1.1'],
    ['為什麼很強的紅光打不出電子，微弱的紫外線卻可以？', 'Why can weak ultraviolet light free electrons when strong red light cannot?', '1.3'],
    ['兩片偏振片全黑了，中間再塞一片，為什麼反而變亮？', 'Two crossed polarizers are dark. Why does adding a third between them let light through?', '1.5'],
    ['只看光譜，怎麼知道遠方的星星含有氫？', 'How can a spectrum tell us that a distant star contains hydrogen?', '1.8'],
    ['天空和海水都是藍的，原因一樣嗎？', 'The sky and the sea are both blue. Is the reason the same?', '1.10']],
  slices: [
  { id: '1.1', m: 10, t: ['光電科技在哪裡', 'Where photonics lives'], p: { f: 0, mat: 0, Sys: 0 }, d: d11,
    steps: [
      { x: ['<b>光電科技</b> (photonics)：產生、操控、傳送、偵測光，並拿來應用。', '<b>Photonics</b> is the generation, manipulation, transport and detection of light, and its use.'], n: ['光電科技，就是產生光、操控光、傳送光、偵測光，並且拿來應用。我們用一條光纖網路，把這四件事走一遍。', 'Photonics means generating light, manipulating it, transporting it, detecting it, and putting it to use. Let us follow these four jobs along one optical fiber link.'], s: { f: 0 } },
      { x: ['<b>產生與操控</b>：雷射二極體發光，調變器把資料寫到光上。', '<b>Generate and manipulate</b>: a laser diode emits light and a modulator writes the data onto it.'], n: ['先由雷射二極體產生光。接著調變器快速地讓光通過或擋住，把零和一寫到光上。', 'A laser diode generates the light. Then a modulator passes or blocks it very quickly, which writes zeros and ones onto the beam.'], s: { f: 2 } },
      { x: ['<b>傳送與偵測</b>：光纖把光送到遠方，光偵測器再把光變回電流。', '<b>Transport and detect</b>: fiber carries the light far away and a photodetector turns it back into current.'], n: ['光纖把光送到幾十公里外。到了終點，光偵測器吸收光子，放出電子，光又變回電訊號。', 'The fiber carries the light tens of kilometers. At the far end a photodetector absorbs the photons and releases electrons, so the light becomes an electrical signal again.'], s: { f: 4 } },
      { x: ['每一站都要選對<b>材料</b>。能隙決定發什麼光、吸收什麼光，純度決定光能走多遠。', 'Every station depends on the right <b>material</b>. The band gap sets which light is emitted or absorbed, and purity sets how far light can travel.'], n: ['注意黃色的字，那是每一站用的材料。換一個系統看看，手機相機、光達、太陽能電池，都是同樣的四件事，只是材料不同。這就是光電和材料放在同一個系的原因。', 'Look at the yellow labels. They show the material at each station. Switch to another system, such as a phone camera, a lidar or a solar cell. The four jobs stay the same, and only the materials change. That is why optoelectronics and materials share one department.'], s: { f: 4, mat: 1 } }],
    try: ['換一個系統，比較四個位置各用什麼材料。', 'Choose another system and compare the material used at each position.'],
    c: [['Sys', '系統', 'System', [['光纖網路', 'Fiber link'], ['手機拍照', 'Phone camera'], ['光達', 'Lidar'], ['太陽能', 'Solar power']]]],
    q: { q: ['手機的 CMOS 影像感測器負責哪一件事？', 'Which job does the CMOS image sensor in a phone do?'], o: [['產生光', 'Generate light'], ['操控光', 'Manipulate light'], ['傳送光', 'Transport light'], ['偵測光', 'Detect light']], a: 3, w: ['感測器裡的矽吸收光子，產生電子，把光變成電訊號，所以是偵測。', 'Silicon in the sensor absorbs photons and produces electrons. It turns light into an electrical signal, which is detection.'] } },
  { id: '1.2', m: 18, t: ['電磁波譜與光子能量', 'The spectrum and photon energy'], p: { lg: 2.74, zoom: 0, cnt: 0 }, d: d12,
    steps: [
      { x: ['X 光、可見光、無線電波都是<b>電磁波</b>，差別只在波長。', 'X-rays, visible light and radio waves are all <b>electromagnetic waves</b>. They differ only in wavelength.'], n: ['這條是電磁波譜，每往右一格，波長就變長很多倍。X 光的波長和原子差不多大，微波有幾公分，它們都是電磁波，在真空中跑得一樣快。', 'This is the electromagnetic spectrum. The wavelength grows many times over from left to right. X-ray wavelengths are about the size of an atom, and microwaves are centimeters long. All of them are electromagnetic waves, and all travel at the same speed in vacuum.'], s: { lg: 0 } },
      { x: ['<b>可見光</b> (visible light) 約 400–700 nm，只占很窄的一段。光電科技常用的範圍從紫外線到紅外線。', '<b>Visible light</b> covers about 400–700 nm, a very narrow part. Photonics mostly uses the range from ultraviolet to infrared.'], n: ['眼睛看得到的，只有四百到七百奈米這一小段。把它放大來看，左邊是紫色，右邊是紅色。光電科技常用的範圍，是從紫外線到紅外線。', 'Our eyes respond only to this thin band from 400 to 700 nanometers. Enlarged, it runs from violet on the left to red on the right. Photonics mostly works from the ultraviolet to the infrared.'], s: { lg: 2.74, zoom: 1 } },
      { x: ['一個<b>光子</b> (photon) 的能量由波長決定。用 nm 和 eV 計算最方便。', 'The energy of one <b>photon</b> depends on its wavelength. Nanometers and electron volts make the sum easy.'], eq: 'E=h\\nu=\\frac{hc}{\\lambda},\\quad E(\\mathrm{eV})=\\frac{1240}{\\lambda(\\mathrm{nm})}', n: ['光也是一顆一顆的光子。光子能量等於普朗克常數乘以光速，再除以波長。換成常用單位，就是1240除以波長的奈米數，答案是電子伏特。波長550奈米的綠光，大約是2.25電子伏特。', 'Light also comes as photons. The photon energy is Planck\'s constant times the speed of light, divided by the wavelength. In handy units, divide 1240 by the wavelength in nanometers, and the answer is in electron volts. Green light at 550 nanometers gives about 2.25 electron volts.'], s: { lg: 2.7404, zoom: 1 } },
      { x: ['一個光子的能量很小，所以很弱的光也有非常多光子。', 'One photon carries very little energy, so even weak light contains a huge number of photons.'], n: ['一個光子的能量非常小。一毫瓦的綠光，差不多是一支雷射筆，每秒就送出大約兩千八百兆個光子。所以平常我們感覺不到光是一顆一顆的。', 'A single photon carries very little energy. One milliwatt of green light, about the power of a laser pointer, sends out nearly three million billion photons every second. That is why we do not notice the separate photons in daily life.'], s: { lg: 2.7404, zoom: 1, cnt: 1 } }],
    try: ['找出 1550 nm（光纖通訊）的光子能量，再和藍光比較。', 'Find the photon energy at 1550 nm (fiber communication), then compare it with blue light.'],
    c: [['lg', '波長', 'Wavelength', -2, 9, .002, '', function (v) { return eng(Math.pow(10, v) * 1e-9, 'm'); }]],
    r: function (S) { var l = Math.pow(10, S.lg); return [['頻率', 'Frequency', eng(2.998e17 / l, 'Hz')], ['光子能量', 'Photon energy', eng(1240 / l, 'eV')]]; },
    q: { q: ['光纖通訊用 1550 nm 的紅外線。它的光子能量大約是多少？', 'Fiber communication uses infrared light at 1550 nm. What is its photon energy?'], o: [['0.8 eV', '0.8 eV'], ['1.25 eV', '1.25 eV'], ['8 eV', '8 eV'], ['1550 eV', '1550 eV']], a: 0, w: ['E = 1240 ÷ 1550 = 0.8 eV。', 'E = 1240 ÷ 1550 = 0.8 eV.'] } },
  { id: '1.3', m: 20, t: ['光電效應', 'The photoelectric effect'], p: { lam: 650, I: 8, Metal: 1 }, d: d13,
    steps: [
      { x: ['紅光照在鈉金屬上。光再強，也沒有電子跑出來。', 'Red light falls on sodium. However strong it is, no electrons come out.'], n: ['用波長650奈米的紅光照鈉金屬，光子一直打上去，卻沒有電子跑出來。把光加強，結果還是一樣。', 'Red light at 650 nanometers shines on sodium. Photons keep arriving, yet no electrons come out. Making the light stronger changes nothing.'], s: { lam: 650, I: 14 } },
      { x: ['把波長縮短到 400 nm，光很弱也<b>立刻</b>有電子。', 'Shorten the wavelength to 400 nm and electrons appear <b>at once</b>, even in weak light.'], n: ['現在把波長縮短到400奈米，就算光很弱，電子也立刻跑出來。如果光只是波，能量應該慢慢累積，不會有這種結果。', 'Now shorten the wavelength to 400 nanometers. Electrons appear at once, even when the light is weak. If light were only a wave, energy would build up slowly, and we would not see this.'], s: { lam: 400, I: 4 } },
      { x: ['愛因斯坦的解釋：一個光子只把能量交給一個電子。能量要先付出<b>功函數</b> (work function) φ，剩下的才是動能。', 'Einstein\'s explanation: one photon gives its energy to one electron. The <b>work function</b> φ is paid first and the rest becomes kinetic energy.'], eq: 'K_{\\max}=h\\nu-\\phi', n: ['愛因斯坦認為，一個光子只把能量交給一個電子。電子要先付出功函數才能離開金屬，剩下的能量就是它的動能。看右邊的能量長條，光子能量比功函數高，才會有電子。', 'Einstein proposed that one photon gives all its energy to one electron. The electron first pays the work function to leave the metal, and the rest becomes kinetic energy. Look at the energy bars. Electrons appear only when the photon energy is larger than the work function.'], s: { lam: 400, I: 8 } },
      { x: ['光變<b>強</b>：電子變多，最大動能不變。波長變<b>短</b>：最大動能變大。', '<b>Stronger</b> light: more electrons, same maximum energy. <b>Shorter</b> wavelength: larger maximum energy.'], n: ['把光加強，光子變多，電子也變多，但每個電子的最大動能不變。把波長縮短，最大動能才會變大。光的強度決定數量，光的波長決定能量。', 'Stronger light means more photons and more electrons, but the maximum kinetic energy stays the same. Only a shorter wavelength raises it. Intensity sets the number, and wavelength sets the energy.'], s: { lam: 300, I: 16 } }],
    try: ['換成鋅或銅，找出剛好開始有電子的波長。', 'Switch to zinc or copper and find the wavelength where electrons just begin to appear.'],
    c: [['lam', '波長', 'Wavelength', 200, 700, 1, 'nm'], ['I', '光強度', 'Intensity', 1, 20, 1, ''], ['Metal', '金屬', 'Metal', MET.map(function (m) { return [m[0], m[1]]; })]],
    r: function (S) { var E = 1240 / S.lam, f = MET[S.Metal][2]; return [['光子能量', 'Photon energy', E.toFixed(2) + ' eV'], ['最大動能', 'Max kinetic energy', E > f ? (E - f).toFixed(2) + ' eV' : '0'], ['截止波長', 'Threshold wavelength', (1240 / f).toFixed(0) + ' nm']]; },
    q: { q: ['某金屬的功函數是 3.1 eV。哪一種光能打出電子？', 'A metal has a work function of 3.1 eV. Which light can free electrons from it?'], o: [['很強的 650 nm 紅光', 'Very strong red light, 650 nm'], ['很強的 500 nm 綠光', 'Very strong green light, 500 nm'], ['很弱的 300 nm 紫外線', 'Weak ultraviolet light, 300 nm'], ['以上都可以', 'All of these']], a: 2, w: ['截止波長是 1240 ÷ 3.1 = 400 nm，波長要比 400 nm 短才行，和強弱無關。', 'The threshold is 1240 ÷ 3.1 = 400 nm. The wavelength must be shorter than 400 nm, whatever the intensity.'] } },
  { id: '1.4', m: 15, t: ['光波的語言', 'The language of waves'], p: { lam: 600, n: 1.5, b: 0, med: 0, amp: 1, clk: 0 }, d: d14,
    steps: [
      { x: ['<b>波長</b> λ (wavelength)：相鄰兩個波峰的距離。<b>振幅</b> A (amplitude)：電場的最大值。', '<b>Wavelength</b> λ is the distance between neighboring crests. <b>Amplitude</b> A is the largest value of the electric field.'], n: ['把光畫成波。相鄰兩個波峰的距離叫做波長，電場的最大值叫做振幅。振幅越大，光越強。', 'Here light is drawn as a wave. The distance between neighboring crests is the wavelength. The largest value of the electric field is the amplitude. A larger amplitude means stronger light.'], s: {} },
      { x: ['一個波長走完所需的時間叫<b>週期</b> τ (period)，倒數是<b>頻率</b> f。', 'The time for one full wavelength to pass is the <b>period</b> τ. Its inverse is the <b>frequency</b> f.'], eq: 'f=\\frac{1}{\\tau},\\qquad c=f\\lambda', n: ['站在一個固定的位置看，波上下振動一次的時間叫做週期。頻率是週期的倒數，也就是每秒振動幾次。光速等於頻率乘以波長，可見光每秒振動大約五百兆次。', 'Stay at one point and watch the wave go by. The time for one full vibration is the period. Frequency is its inverse, the number of vibrations per second. The speed of light equals frequency times wavelength. Visible light vibrates about 500 trillion times a second.'], s: { clk: 1, amp: 0 } },
      { x: ['光是<b>橫波</b> (transverse wave)：電場 E、磁場 B 和前進方向互相垂直。', 'Light is a <b>transverse wave</b>: the electric field E, the magnetic field B and the travel direction are at right angles.'], n: ['真正在振動的是電場和磁場。電場、磁場、前進方向，三個互相垂直，所以光是橫波。因為是橫波，光才有偏振，下一段會用到。', 'What vibrates is the electric field and the magnetic field. The electric field, the magnetic field and the travel direction are all at right angles, so light is a transverse wave. That is why light can be polarized, as the next slice shows.'], s: { b: 1, clk: 0, amp: 0 } },
      { x: ['進入折射率 n 的介質：<b>頻率不變</b>，速度和波長都變成原來的 1/n。', 'Inside a medium of index n the <b>frequency stays the same</b>. Speed and wavelength both shrink by a factor n.'], eq: 'v=\\frac{c}{n},\\qquad \\lambda_n=\\frac{\\lambda_0}{n}', n: ['光進入玻璃或水，速度變慢。頻率由光源決定，不會改變，所以波長跟著變短。折射率1.5的玻璃裡，波長只剩下三分之二。', 'When light enters glass or water it slows down. The source sets the frequency, so the frequency does not change, and the wavelength must become shorter. In glass with an index of 1.5 the wavelength is two thirds of its value in vacuum.'], s: { med: 1, b: 0, amp: 0, n: 1.5 } }],
    try: ['把 n 調到 2.42（鑽石），看右半邊的波長。', 'Set n to 2.42 (diamond) and watch the wavelength on the right.'],
    c: [['lam', '真空中的波長', 'Wavelength in vacuum', 400, 700, 1, 'nm'], ['n', '介質折射率 n', 'Index of the medium n', 1, 2.5, .01, '']],
    r: function (S) { return [['頻率', 'Frequency', (299792 / S.lam).toFixed(0) + ' THz'], ['介質中的速度', 'Speed in medium', (2.998 / S.n).toFixed(2) + '×10⁸ m/s'], ['介質中的波長', 'Wavelength in medium', (S.lam / S.n).toFixed(0) + ' nm']]; },
    q: { q: ['633 nm 的紅光從空氣進入水 (n = 1.33)。下面哪一句正確？', 'Red light at 633 nm goes from air into water (n = 1.33). Which statement is correct?'], o: [['頻率變小，波長不變', 'Frequency falls, wavelength stays the same'], ['頻率不變，波長變成約 476 nm', 'Frequency stays the same, wavelength becomes about 476 nm'], ['頻率和波長都變小', 'Both frequency and wavelength fall'], ['頻率不變，波長變成約 842 nm', 'Frequency stays the same, wavelength becomes about 842 nm']], a: 1, w: ['頻率由光源決定。水中波長 = 633 ÷ 1.33 ≈ 476 nm。看起來仍是紅色，因為眼睛感受的是頻率。', 'The source fixes the frequency. In water the wavelength is 633 ÷ 1.33 ≈ 476 nm. It still looks red because the eye responds to frequency.'] } },
  { id: '1.5', m: 18, t: ['偏振與馬呂斯定律', 'Polarization and Malus\'s law'], p: { un: 1, a2: 0, Mid: 0, am: 45 }, d: d15,
    steps: [
      { x: ['太陽光、燈光的電場朝各方向振動，叫<b>非偏振光</b> (unpolarized)。通過偏振片後只剩一個方向，強度剩一半。', 'In sunlight and lamplight the electric field points every way: <b>unpolarized light</b>. A polarizer keeps one direction, and half the intensity.'], n: ['太陽光和燈光，電場的方向是隨機的，叫做非偏振光。通過第一片偏振片之後，只留下一個振動方向，變成線偏振光，強度剩下一半。', 'In sunlight or lamplight the electric field points in random directions. This is unpolarized light. After the first polarizer only one direction is left. The light is now linearly polarized, with half the intensity.'], s: { a2: 0 } },
      { x: ['第二片叫檢偏片 (analyzer)。轉 θ 角，電場只有投影能通過。', 'The second sheet is the analyzer. Turned by θ, it passes only the projection of the field.'], eq: 'I=I_0\\cos^2\\theta', n: ['第二片叫檢偏片。轉一個角度，電場只有在穿透軸上的投影可以通過，所以振幅乘以餘弦，強度乘以餘弦平方。這就是馬呂斯定律。轉60度，只剩四分之一。', 'The second sheet is the analyzer. When it is turned, only the part of the field along its axis passes. The amplitude is multiplied by the cosine, and the intensity by the cosine squared. This is Malus\'s law. At 60 degrees one quarter is left.'], s: { a2: 60 } },
      { x: ['兩片互相垂直 (crossed)，θ = 90°，光全部被擋住。', 'When the two are <b>crossed</b> at 90°, no light gets through.'], n: ['轉到90度，兩片的穿透軸互相垂直，光完全過不去。液晶螢幕就是靠這個原理控制亮和暗。', 'At 90 degrees the two axes are crossed, and no light passes. Liquid crystal displays use this to switch between bright and dark.'], s: { a2: 90 } },
      { x: ['在全黑的兩片中間插一片 45°，光又出現了：½ × ½ × ½ = ⅛。', 'Insert a third sheet at 45° between the crossed pair and light returns: ½ × ½ × ½ = ⅛.'], n: ['有趣的來了。在全黑的兩片中間，再插一片45度的偏振片，光反而出現了。因為偏振片不只擋光，還會把偏振方向轉到自己的軸上。每次剩一半，三次就是八分之一。', 'Now for a surprise. Slide a third polarizer, set at 45 degrees, between the crossed pair, and light comes back. A polarizer does more than block light. It also turns the polarization onto its own axis. Half passes each time, so after three sheets one eighth is left.'], s: { a2: 90, Mid: 1, am: 45 } }],
    try: ['放入中間那片，轉動它的角度。哪個角度最亮？', 'Put the middle sheet in and turn it. Which angle gives the brightest light?'],
    c: [['a2', '檢偏片角度', 'Analyzer angle', 0, 180, 1, '°'], ['Mid', '中間的偏振片', 'Middle polarizer', [['不放', 'Out'], ['放入', 'In']]], ['am', '中間那片的角度', 'Middle angle', 0, 90, 1, '°']],
    q: { q: ['強度 I₀ 的線偏振光通過一片偏振片，穿透軸和偏振方向夾 30°。通過的強度是多少？', 'Linearly polarized light of intensity I₀ meets a polarizer whose axis is 30° from the polarization. What intensity passes?'], o: [['0.25 I₀', '0.25 I₀'], ['0.50 I₀', '0.50 I₀'], ['0.75 I₀', '0.75 I₀'], ['0.87 I₀', '0.87 I₀']], a: 2, w: ['cos²30° = 0.75。0.87 是 cos30°，那是振幅的比例，不是強度。', 'cos²30° = 0.75. The value 0.87 is cos 30°, which is the ratio of amplitudes, not intensities.'] } },
  { id: '1.6', m: 18, t: ['惠更斯原理：反射與折射', 'Huygens\' principle: reflection and refraction'], p: { i: 40, n: 1, hw: 0, refr: 1, refl: 0 }, d: d16,
    steps: [
      { x: ['<b>波前</b> (wavefront)：相位相同的點連成的面。光線垂直於波前。', 'A <b>wavefront</b> joins points of equal phase. A light ray is perpendicular to the wavefronts.'], n: ['畫面上一條一條平行的線，是平面波的波前，也就是相位相同的地方。白色箭頭是光線，光線永遠垂直於波前。', 'The parallel lines are the wavefronts of a plane wave, the places where the phase is the same. The white arrow is the light ray. A ray is always perpendicular to the wavefronts.'], s: { n: 1, hw: 0 } },
      { x: ['<b>惠更斯原理</b>：波前上每一點都是新的點波源。所有小波的<b>切線</b>就是下一個波前。', '<b>Huygens\' principle</b>: every point on a wavefront acts as a new point source. The line that <b>touches all the wavelets</b> is the next wavefront.'], n: ['惠更斯認為，波前上的每一點，都可以當成新的點波源，往外送出小小的圓形波。把這些小波的切線畫出來，就是下一個波前。', 'Huygens said that every point on a wavefront can be treated as a new point source that sends out a small circular wavelet. Draw the line that touches all the wavelets, and that is the next wavefront.'], s: { n: 1, hw: 1 } },
      { x: ['下面換成玻璃，小波走得慢、半徑小，波前就轉彎。這就是<b>折射</b> (refraction)。', 'Now the lower side is glass. The wavelets there are slower and smaller, so the wavefront turns. This is <b>refraction</b>.'], eq: 'n_1\\sin\\theta_1=n_2\\sin\\theta_2', n: ['現在下方換成玻璃，光走得比較慢，小波的半徑比較小，切線的方向就變了，波前跟著轉彎。用幾何算出來，就是司乃耳定律。', 'Now the lower half is glass. Light is slower there, so the wavelets are smaller. The line that touches them tilts, and the wavefront turns. The geometry gives Snell\'s law.'], s: { n: 1.5, hw: 1 } },
      { x: ['上方的小波形成<b>反射</b> (reflection) 波前。速度相同，所以入射角等於反射角。', 'Wavelets that go back up form the <b>reflected</b> wavefront. The speed is the same, so the angle of reflection equals the angle of incidence.'], n: ['界面上的小波也會往上走，形成反射波，用橘色表示。因為在同一個介質裡，速度一樣，所以反射角等於入射角。', 'The wavelets at the surface also travel back up and form the reflected wave, shown in orange. It stays in the same medium at the same speed, so the angle of reflection equals the angle of incidence.'], s: { n: 1.5, hw: 0, refl: 1 } }],
    try: ['把折射率調到 2.42（鑽石），看折射角和波前間距怎麼變。', 'Set the index to 2.42 (diamond). Watch the refraction angle and the spacing of the wavefronts.'],
    c: [['i', '入射角 θ₁', 'Angle of incidence θ₁', 0, 75, 1, '°'], ['n', '下方介質 n₂', 'Lower medium n₂', 1, 2.5, .01, '']],
    r: function (S) { return [['折射角 θ₂', 'Refraction angle θ₂', (Math.asin(Math.sin(S.i * PI / 180) / S.n) * 180 / PI).toFixed(1) + '°'], ['光速', 'Speed of light', (1 / S.n).toFixed(2) + ' c']]; },
    q: { q: ['光從空氣斜射進玻璃，為什麼會往法線偏？', 'Light enters glass from air at an angle. Why does it bend toward the normal?'], o: [['光在玻璃中變慢，次波半徑變小', 'Light is slower in glass, so the wavelets are smaller'], ['光在玻璃中頻率變高', 'The frequency is higher in glass'], ['玻璃比較重，會吸引光', 'Glass is heavier and attracts light'], ['光在玻璃中變快', 'Light is faster in glass']], a: 0, w: ['先碰到玻璃的那一側走得慢，波前就轉向，光線往法線靠近。頻率不會改變。', 'The side that reaches the glass first slows down, so the wavefront turns and the ray moves toward the normal. The frequency does not change.'] } },
  { id: '1.7', m: 18, t: ['干涉與繞射', 'Interference and diffraction'], p: { d: 7, s: 5, N: 0, pd: 0, Ty: 0 }, d: d17,
    steps: [
      { x: ['狹縫寬度 d 遠大於波長：光幾乎<b>直走</b>，影子清楚。', 'When the slit width d is much larger than the wavelength, light goes almost <b>straight</b> and casts a clear shadow.'], n: ['平面波從左邊過來，通過一道很寬的縫。縫寬是波長的七倍，光幾乎直直往前走，這時候用光線來想就夠了。', 'A plane wave arrives from the left and passes a wide slit. The slit is seven wavelengths wide, and the light goes almost straight on. Here the picture of light rays is good enough.'], s: { d: 7, N: 0 } },
      { x: ['縫寬接近波長：光往兩側散開，這是<b>繞射</b> (diffraction)。', 'When the slit is about one wavelength wide, light spreads sideways. This is <b>diffraction</b>.'], n: ['把縫縮小到和波長差不多，光就往兩側散開，這叫做繞射。縫越窄，散得越開。這是波才有的行為。', 'Shrink the slit to about one wavelength, and the light spreads to both sides. This is diffraction. The narrower the slit, the wider the spread. Only waves behave this way.'], s: { d: 1, N: 0 } },
      { x: ['開兩道縫，兩個波重疊。同步的地方變亮，反相的地方變暗，這是<b>干涉</b> (interference)。', 'Open two slits and the waves overlap. Where they are in step it is bright, where they are opposite it is dark. This is <b>interference</b>.'], n: ['開兩道縫，兩邊散開的波互相重疊。波峰碰到波峰，變得更亮；波峰碰到波谷，互相抵消就變暗。屏幕上出現一明一暗的條紋，這就是干涉。', 'Open two slits, and the two spreading waves overlap. Crest on crest becomes brighter. Crest on trough cancels and goes dark. Bright and dark bands appear on the screen. This is interference.'], s: { d: 1, N: 1, s: 5 } },
      { x: ['<b>路程差</b>是波長的整數倍就變亮，差半個波長就變暗。', 'It is bright where the <b>path difference</b> is a whole number of wavelengths, and dark where it is half a wavelength more.'], eq: '\\Delta=m\\lambda\\ \\text{(bright)}', n: ['為什麼這裡亮？量一下兩條路的長度，剛好差一個波長，所以兩個波到達時同步。路程差是波長的整數倍就亮，多半個波長就暗。1801年，楊格就是用雙狹縫證明光是波。', 'Why is this spot bright? Measure the two paths. They differ by exactly one wavelength, so the waves arrive in step. A whole number of wavelengths gives a bright band, and half a wavelength more gives a dark one. In 1801 Thomas Young used two slits to show that light is a wave.'], s: { d: 1, N: 1, s: 5, pd: 1 } }],
    try: ['把兩縫的距離拉大，條紋變密還是變疏？', 'Move the slits farther apart. Do the bands get closer together or farther apart?'],
    c: [['d', '縫寬 d（波長的倍數）', 'Slit width d (in wavelengths)', .5, 8, .1, 'λ'], ['N', '狹縫數', 'Number of slits', [['1', '1'], ['2', '2']]], ['s', '兩縫距離（波長的倍數）', 'Slit spacing (in wavelengths)', 2, 8, .1, 'λ']],
    q: { q: ['屏幕上某點到兩道縫的距離差 1.5 個波長。那裡是亮還是暗？', 'A point on the screen is 1.5 wavelengths farther from one slit than from the other. Is it bright or dark?'], o: [['亮，兩波同步', 'Bright, the waves are in step'], ['暗，兩波反相', 'Dark, the waves are opposite'], ['亮度是單縫的兩倍', 'Twice as bright as one slit'], ['看不出來', 'Impossible to tell']], a: 1, w: ['多出半個波長，波峰遇到波谷，互相抵消，所以是暗的。', 'The extra half wavelength puts crest on trough. The waves cancel, so the point is dark.'] } },
  { id: '1.8', m: 18, t: ['能階與光譜線', 'Energy levels and spectral lines'], p: { Up: 0, all: 0, Abs: 0 }, d: d18,
    steps: [
      { x: ['氫原子的電子只能待在特定的<b>能階</b> (energy level)。', 'The electron in a hydrogen atom can only occupy certain <b>energy levels</b>.'], eq: 'E_n=-\\frac{13.6\\ \\mathrm{eV}}{n^2}', n: ['材料科技導論學過，電子的能量是不連續的。氫原子的電子只能待在這些能階上，n越大，能量越高，間隔也越小。', 'You learned in the materials course that electron energies are not continuous. In hydrogen the electron can only sit on these levels. A larger n means higher energy and smaller gaps.'], s: { Up: 0 } },
      { x: ['電子從高能階掉到低能階，把能量差變成一個<b>光子</b>放出來。', 'When an electron falls to a lower level, the energy difference leaves as one <b>photon</b>.'], eq: 'h\\nu=E_{\\text{high}}-E_{\\text{low}}', n: ['電子從第三層掉到第二層，能量差是1.89電子伏特，變成一個光子放出來。1240除以1.89，波長大約656奈米，是紅光。', 'The electron falls from level three to level two. The energy difference is 1.89 electron volts, and it leaves as one photon. Dividing 1240 by 1.89 gives about 656 nanometers, which is red light.'], s: { Up: 0 } },
      { x: ['不同的能階差，放出不同顏色。這組線就是氫的<b>指紋</b>。', 'Different energy gaps give different colors. This set of lines is the <b>fingerprint</b> of hydrogen.'], n: ['從第四、第五、第六層掉下來，分別是藍綠色、藍紫色和紫色。這組譜線只屬於氫，就像指紋一樣。每種元素都有自己的譜線，所以看光譜就知道材料裡有什麼。', 'Falls from levels four, five and six give blue-green, blue-violet and violet. This set of lines belongs to hydrogen alone, like a fingerprint. Every element has its own lines, so a spectrum tells us what a material contains.'], s: { Up: 1, all: 1 } },
      { x: ['反過來也可以：白光通過氫氣，剛好符合能階差的光被<b>吸收</b>，光譜出現暗線。', 'It also works in reverse. When white light passes hydrogen gas, photons that match the gaps are <b>absorbed</b> and leave dark lines.'], n: ['反過來，讓白光通過氫氣，能量剛好等於能階差的光子會被吸收，光譜上就出現暗線。位置和剛才的亮線一模一樣。天文學家就是這樣知道星星裡有氫。', 'Now send white light through hydrogen gas. Photons whose energy matches a gap are absorbed, and dark lines appear in the same places as the bright ones. That is how astronomers know that stars contain hydrogen.'], s: { Abs: 1, all: 1, Up: 0 } }],
    try: ['換不同的起始能階，記下每條譜線的波長。', 'Choose different starting levels and note the wavelength of each line.'],
    c: [['Up', '躍遷', 'Transition', [['3 → 2', '3 → 2'], ['4 → 2', '4 → 2'], ['5 → 2', '5 → 2'], ['6 → 2', '6 → 2']]], ['Abs', '光譜', 'Spectrum', [['發射', 'Emission'], ['吸收', 'Absorption']]]],
    q: { q: ['某原子的兩個能階相差 2.48 eV。電子往下掉時放出什麼光？', 'Two levels of an atom are 2.48 eV apart. What light is emitted when an electron falls between them?'], o: [['500 nm 的光', 'Light at 500 nm'], ['248 nm 的光', 'Light at 248 nm'], ['連續光譜', 'A continuous spectrum'], ['不會發光', 'No light']], a: 0, w: ['λ = 1240 ÷ 2.48 = 500 nm，只有這一個波長。', 'λ = 1240 ÷ 2.48 = 500 nm, and only that wavelength.'] } },
  { id: '1.9', m: 18, t: ['黑體輻射', 'Blackbody radiation'], p: { T: 3000, cmp: 0, Nor: 1 }, d: d19,
    steps: [
      { x: ['熱的固體發出<b>連續光譜</b>。理想的發光體叫<b>黑體</b> (blackbody)，光譜只和溫度有關。', 'A hot solid emits a <b>continuous spectrum</b>. For an ideal emitter, a <b>blackbody</b>, the spectrum depends only on temperature.'], n: ['燒紅的鐵、燈絲、太陽，發出的都是連續光譜。理想的發光體叫做黑體，它的光譜只由溫度決定。這是3000度的黑體，大部分的能量落在看不見的紅外線。', 'Red-hot iron, a lamp filament and the Sun all emit continuous spectra. An ideal emitter is called a blackbody, and its spectrum depends only on temperature. This one is at 3000 kelvin, and most of its energy is invisible infrared.'], s: { T: 3000 } },
      { x: ['<b>韋恩位移定律</b> (Wien\'s law)：溫度越高，峰值波長越短。', '<b>Wien\'s law</b>: the hotter the body, the shorter the peak wavelength.'], eq: '\\lambda_{\\max}T=2898\\ \\mu\\mathrm{m\\cdot K}', n: ['溫度升高，峰值往短波長移動。峰值波長乘以溫度等於2898，單位是微米乘以克耳文。太陽表面大約5800度，峰值在500奈米左右，剛好在可見光。', 'As the temperature rises, the peak moves to shorter wavelengths. Peak wavelength times temperature equals 2898, in micrometers times kelvin. The surface of the Sun is about 5800 kelvin, so its peak is near 500 nanometers, inside the visible range.'], s: { T: 5800 } },
      { x: ['<b>史特凡–波茲曼定律</b>：總輻射量和溫度的<b>四次方</b>成正比。溫度兩倍，能量 16 倍。', '<b>Stefan–Boltzmann law</b>: the total radiation grows as the <b>fourth power</b> of temperature. Double T and it is 16 times larger.'], eq: 'M=\\varepsilon\\sigma T^4,\\quad \\sigma=5.67\\times10^{-8}\\ \\mathrm{W\\,m^{-2}K^{-4}}', n: ['換成絕對刻度，把幾條曲線放在一起，差別非常大。曲線下的總面積和溫度的四次方成正比，溫度變成兩倍，輻射的能量是16倍。', 'Now use one fixed scale and put the curves together. The difference is huge. The area under the curve grows as the fourth power of temperature. Double the temperature, and the radiated energy is 16 times larger.'], s: { T: 5800, Nor: 0, cmp: 1 } },
      { x: ['真實材料比黑體弱，用<b>發射率</b> ε (emissivity) 表示，介於 0 和 1 之間，叫灰體 (graybody)。', 'Real materials emit less than a blackbody. The <b>emissivity</b> ε, between 0 and 1, gives the ratio. Such a body is called a graybody.'], n: ['真實的材料發光比黑體弱，要再乘上發射率，介於0和1之間。鎢絲大約2800度，只有不到一成的能量是可見光，所以白熾燈很浪費電。下一章會看到更好的辦法。', 'Real materials emit less than a blackbody, so we multiply by the emissivity, a number between zero and one. A tungsten filament runs at about 2800 kelvin, and less than one tenth of its radiation is visible. That is why incandescent lamps waste power. The next chapter shows better ways.'], s: { T: 2800, Nor: 1, cmp: 0 } }],
    try: ['把溫度調到 2000 K 和 6500 K，比較顏色和可見光的比例。', 'Compare 2000 K with 6500 K. Look at the color and the visible share.'],
    c: [['T', '溫度', 'Temperature', 1500, 6500, 10, 'K'], ['Nor', '縱軸', 'Vertical scale', [['固定刻度', 'Fixed'], ['放大到滿', 'Fit to peak']]]],
    r: function (S) { return [['峰值波長', 'Peak wavelength', (2898000 / S.T).toFixed(0) + ' nm'], ['總輻射', 'Total radiation', (5.67e-8 * Math.pow(S.T, 4) / 1e6).toFixed(2) + ' MW/m²'], ['可見光占比', 'Visible share', (visf(S.T) * 100).toFixed(1) + '%']]; },
    q: { q: ['人體體溫約 310 K。人體熱輻射的峰值波長大約在哪裡？', 'The human body is at about 310 K. Where is the peak of its thermal radiation?'], o: [['約 0.5 μm，可見光', 'About 0.5 μm, visible'], ['約 1 μm，近紅外線', 'About 1 μm, near infrared'], ['約 9.3 μm，熱紅外線', 'About 9.3 μm, thermal infrared'], ['約 1 cm，微波', 'About 1 cm, microwave']], a: 2, w: ['λmax = 2898 ÷ 310 ≈ 9.3 μm。熱像儀和額溫槍就是偵測這一段。', 'λmax = 2898 ÷ 310 ≈ 9.3 μm. Thermal cameras and forehead thermometers detect this range.'] } },
  { id: '1.10', m: 15, t: ['吸收與散射', 'Absorption and scattering'], p: { Med: 0, am: 1, dep: 5 }, d: d110,
    steps: [
      { x: ['光在介質中會減弱，原因有兩種：<b>吸收</b> (absorption) 把能量交給原子，<b>散射</b> (scattering) 把光送往別的方向。', 'Light weakens inside a medium for two reasons. <b>Absorption</b> hands its energy to atoms. <b>Scattering</b> sends it in other directions.'], n: ['光在介質裡會越走越弱，有兩個原因。吸收，是把能量交給原子。散射，是光還在，只是被打到別的方向。這是正午的陽光，穿過一層大氣。', 'Light gets weaker as it travels through a medium, for two reasons. In absorption the energy goes to the atoms. In scattering the light still exists but is sent in another direction. Here noon sunlight crosses the atmosphere.'], s: { Med: 0, am: 1 } },
      { x: ['<b>瑞利散射</b> (Rayleigh scattering)：粒子比波長小很多時，波長越短散射越強。', '<b>Rayleigh scattering</b>: when particles are much smaller than the wavelength, shorter wavelengths scatter far more.'], eq: 'I_{s}\\propto\\frac{1}{\\lambda^4}', n: ['空氣分子比波長小很多，散射強度和波長的四次方成反比。450奈米的藍光，散射大約是650奈米紅光的四倍多。抬頭看到的藍天，就是散射到四面八方的藍光。', 'Air molecules are much smaller than the wavelength. The scattered light goes as one over the wavelength to the fourth power, so blue at 450 nanometers scatters more than four times as strongly as red at 650. The blue sky is that scattered light.'], s: { Med: 0, am: 4 } },
      { x: ['日落時陽光斜穿大氣，路徑長了幾十倍。藍光散光了，剩下橘紅色。', 'At sunset sunlight crosses the air at a low angle on a path tens of times longer. The blue is scattered away and orange-red remains.'], n: ['太陽下山時，陽光斜斜地穿過大氣，路徑是正午的三十多倍。藍光和綠光在路上都散射掉了，走到眼睛的只剩下橘紅色。', 'At sunset the light comes in at a low angle. Its path through the air is more than thirty times longer than at noon. Blue and green are scattered away on the way, and only orange and red reach your eyes.'], s: { Med: 0, am: 34 } },
      { x: ['海水的藍主要來自<b>吸收</b>：紅光在前幾公尺就被水吸收，藍綠光走得最遠。', 'The blue of the sea comes mostly from <b>absorption</b>. Water absorbs red within the first few meters, and blue-green travels farthest.'], eq: 'I=I_0e^{-\\alpha x}', n: ['海水的藍不一樣，主要是吸收。水分子會吸收紅光，深度每增加，光就按照指數減弱。到了20公尺，紅光幾乎沒有了，藍綠光還剩很多。所以水下通訊和水下光達都用藍綠光雷射。', 'The sea is blue for a different reason, mostly absorption. Water molecules absorb red light, and the intensity falls exponentially with depth. At 20 meters almost no red is left, while much of the blue-green remains. That is why underwater links and underwater lidar use blue-green lasers.'], s: { Med: 1, dep: 20 } }],
    try: ['切到海水，慢慢加深，看哪個顏色先消失。', 'Switch to seawater and go deeper slowly. Which color disappears first?'],
    c: [['Med', '介質', 'Medium', [['大氣（散射）', 'Air (scattering)'], ['海水（吸收）', 'Seawater (absorption)']]], ['am', '大氣路徑（正午 = 1）', 'Air path (noon = 1)', 1, 38, .5, '×'], ['dep', '海水深度', 'Water depth', 0, 60, 1, 'm']],
    r: function (S) { var m = S.Med, x = m ? S.dep : S.am; return [['450 nm 藍', '450 nm blue', (tr(450, m, x) * 100).toFixed(1) + '%'], ['550 nm 綠', '550 nm green', (tr(550, m, x) * 100).toFixed(1) + '%'], ['650 nm 紅', '650 nm red', (tr(650, m, x) * 100).toFixed(1) + '%']]; },
    q: { q: ['要設計水下 30 公尺的雷射通訊，選哪個波長最好？', 'You are designing a laser link for use 30 meters under water. Which wavelength is best?'], o: [['480 nm', '480 nm'], ['650 nm', '650 nm'], ['850 nm', '850 nm'], ['1550 nm', '1550 nm']], a: 0, w: ['清澈海水對藍綠光吸收最少。紅光和紅外線走幾公尺就被水吸收掉。', 'Clear seawater absorbs blue-green light the least. Red and infrared light are gone within a few meters.'] } },
  { id: '1.11', m: 12, t: ['立體角與輻照度', 'Solid angle and irradiance'], p: { r: 1, Las: 0 }, d: d111,
    steps: [
      { x: ['<b>立體角</b> Ω (solid angle)：用面積除以距離平方，描述光散開的程度。整個球面是 4π 球面度 (sr)。', '<b>Solid angle</b> Ω is area divided by distance squared. It tells how widely light spreads. A full sphere is 4π steradians (sr).'], eq: '\\Omega=\\frac{A}{r^2}', n: ['燈泡往四面八方發光。光散開的程度用立體角表示，等於面積除以距離的平方。整個球面是四派，單位叫球面度。', 'A bulb sends light in all directions. Solid angle describes how widely light spreads. It equals area divided by distance squared. A full sphere is four pi steradians.'], s: { r: 1 } },
      { x: ['<b>輻照度</b> E (irradiance)：每單位面積收到的功率，單位 W/m²。距離加倍，只剩四分之一。', '<b>Irradiance</b> E is the power received per unit area, in W/m². Double the distance and one quarter is left.'], eq: 'E=\\frac{P}{4\\pi r^2}', n: ['同樣的光，走到兩倍遠，要照亮四倍的面積，所以每單位面積只剩四分之一。這叫平方反比定律。單位面積收到的功率，叫做輻照度。', 'At twice the distance the same light covers four times the area, so each unit of area gets only one quarter. This is the inverse square law. The power received per unit area is called the irradiance.'], s: { r: 2 } },
      { x: ['雷射的立體角極小。只有 1 mW，輻照度卻比 10 W 的燈高很多。', 'A laser has a tiny solid angle. At only 1 mW its irradiance is far higher than that of a 10 W lamp.'], n: ['換成雷射。光幾乎不散開，走遠了也差不多強。雖然只有一毫瓦，輻照度卻比十瓦的燈高出許多。這就是下一章要談雷射安全的原因。', 'Now switch to a laser. The beam hardly spreads, so it stays strong far away. Although it has only one milliwatt, its irradiance is far higher than that of the ten watt lamp. That is why the next chapter talks about laser safety.'], s: { r: 3, Las: 1 } }],
    try: ['切換燈泡和雷射，在 3 公尺處比較輻照度。', 'Switch between lamp and laser and compare the irradiance at 3 meters.'],
    c: [['Las', '光源', 'Source', [['燈泡，發光 10 W', 'Lamp, 10 W of light'], ['雷射筆 1 mW', 'Laser pointer, 1 mW']]], ['r', '距離 r', 'Distance r', .5, 4, .1, 'm']],
    r: function (S) { var E = S.Las ? .001 / (PI * Math.pow(.001 + S.r * .0005, 2)) : 10 / (4 * PI * S.r * S.r); return [['輻照度 E', 'Irradiance E', (E > 99 ? E.toFixed(0) : E.toFixed(2)) + ' W/m²'], ['1 cm² 張開的立體角', 'Solid angle of 1 cm²', (1e-4 / S.r / S.r * 1e3).toFixed(3) + ' msr']]; },
    q: { q: ['點光源在 1 m 處的輻照度是 8 W/m²。在 2 m 處是多少？', 'A point source gives 8 W/m² at 1 m. What is the irradiance at 2 m?'], o: [['8 W/m²', '8 W/m²'], ['4 W/m²', '4 W/m²'], ['2 W/m²', '2 W/m²'], ['1 W/m²', '1 W/m²']], a: 2, w: ['距離變 2 倍，面積變 4 倍，所以是 8 ÷ 4 = 2 W/m²。', 'Twice the distance means four times the area, so 8 ÷ 4 = 2 W/m².'] } }],
  sum: [
    ['c=f\\lambda,\\quad v=\\frac{c}{n},\\quad \\lambda_n=\\frac{\\lambda_0}{n}', '光速、頻率、波長。進入介質時頻率不變。', 'Speed, frequency and wavelength. The frequency does not change inside a medium.'],
    ['E(\\mathrm{eV})=\\frac{1240}{\\lambda(\\mathrm{nm})}', '光子能量。波長越短，能量越大。', 'Photon energy. Shorter wavelength, larger energy.'],
    ['K_{\\max}=h\\nu-\\phi', '光電效應。φ 是金屬的功函數。', 'Photoelectric effect. φ is the work function of the metal.'],
    ['I=I_0\\cos^2\\theta', '馬呂斯定律。θ 是偏振方向和穿透軸的夾角。', 'Malus\'s law. θ is the angle between the polarization and the transmission axis.'],
    ['\\lambda_{\\max}T=2898\\ \\mu\\mathrm{m\\cdot K}', '韋恩位移定律。T 用絕對溫度 K。', 'Wien\'s law. T is the absolute temperature in kelvin.'],
    ['M=\\varepsilon\\sigma T^4', '史特凡–波茲曼定律。單位面積的總輻射功率。', 'Stefan–Boltzmann law. Total radiated power per unit area.'],
    ['I=I_0e^{-\\alpha x}', '吸收。α 是吸收係數，x 是走過的距離。', 'Absorption. α is the absorption coefficient and x is the distance traveled.'],
    ['E=\\frac{P}{4\\pi r^2}', '點光源的輻照度，和距離平方成反比。', 'Irradiance of a point source falls with the square of distance.']],
  spec: ['2050 年，一艘無人研究船在北極濃霧裡航行，攝影機和光達都被霧滴散射得看不清楚。你會選哪個波長的光來看路？船窗和感測器表面，要用什麼材料或微結構？請用這一章學到的散射、吸收和光子能量說明理由。', 'In 2050 an uncrewed research vessel sails through dense Arctic fog. Fog droplets scatter the light, and neither the cameras nor the lidar can see clearly. Which wavelength would you use to find the way? What material or surface structure would you choose for the windows and sensors? Explain with scattering, absorption and photon energy from this chapter.']
};
})();
