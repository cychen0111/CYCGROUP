/* Drawing helpers for the lesson scenes.
   Every scene draws in virtual units: about 960 x 540 on a computer or projector, about 480 x 440 on a phone (g.sm is true). */
(function () {
'use strict';
var FONT = '"IBM Plex Sans","Noto Sans TC","PingFang TC","Microsoft JhengHei",system-ui,sans-serif';
var C = {
  bg: '#0b1d33', ink: '#f2f7fc', dim: '#a9bdd3', faint: '#3a5575', grid: '#1b3552', panel: '#12294a',
  glass: 'rgba(126,190,255,.20)', glassEdge: '#8fc4f5', metal: '#8fa2b6', metalDark: '#53677d',
  e: '#62d2ff', h: '#ffb066', ok: '#7fe3a6', bad: '#ff8585', warm: '#ffd76a', white: '#ffffff'
};
/* Approximate on-screen color of a wavelength in nm, lifted a little so that it reads on the dark stage. */
function wl(nm, a) {
  var r = 0, g = 0, b = 0;
  if (nm < 380) { r = .62; g = .48; b = 1; }
  else if (nm < 440) { r = (440 - nm) / 60 * .8; b = 1; }
  else if (nm < 490) { g = (nm - 440) / 50; b = 1; }
  else if (nm < 510) { g = 1; b = (510 - nm) / 20; }
  else if (nm < 580) { r = (nm - 510) / 70; g = 1; }
  else if (nm < 645) { r = 1; g = (645 - nm) / 65; }
  else if (nm <= 760) { r = 1; }
  else { r = .78; g = .22; b = .2; }
  var m = (nm < 380 || nm > 760) ? 0 : .2, f = function (v) { return Math.round(255 * (v * (1 - m) + m)); };
  return 'rgba(' + f(r) + ',' + f(g) + ',' + f(b) + ',' + (a == null ? 1 : a) + ')';
}
/* CIE 1931 color matching functions (multi-lobe fit, Wyman et al. 2013) */
function cmf(l) {
  function q(a, m, s1, s2) { var u = (l - m) / (l < m ? s1 : s2); return a * Math.exp(-.5 * u * u); }
  return [q(1.056, 599.8, 37.9, 31) + q(.362, 442, 16, 26.7) + q(-.065, 501.1, 20.4, 26.2), q(.821, 568.8, 46.9, 40.5) + q(.286, 530.9, 16.3, 31.1), q(1.217, 437, 11.8, 36) + q(.681, 459, 26, 13.8)];
}
function xyz2rgb(X, Y, Z) { return [3.2406 * X - 1.5372 * Y - .4986 * Z, -.9689 * X + 1.8758 * Y + .0415 * Z, .0557 * X - .204 * Y + 1.057 * Z]; }
function rgb8(c) { return c.map(function (v) { v = Math.max(0, Math.min(1, v)); return Math.round(255 * (v < .0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - .055)); }); }
/* color seen when daylight (6500 K) is multiplied by f(nm). k: brightness factor. Returns [r,g,b] 0-255 */
var DL = null;
function seen(f, k) {
  var l, i; if (!DL) { DL = []; var n = 0; for (l = 390; l <= 710; l += 8) { var c = cmf(l), p = planck(l / 1000, 6500); DL.push([l, c[0] * p, c[1] * p, c[2] * p]); n += c[1] * p; } DL.forEach(function (v) { v[1] /= n; v[2] /= n; v[3] /= n; }); }
  var X = 0, Y = 0, Z = 0; for (i = 0; i < DL.length; i++) { var v = f(DL[i][0]); X += v * DL[i][1]; Y += v * DL[i][2]; Z += v * DL[i][3]; } k = k || 1;
  return rgb8(xyz2rgb(X * k, Y * k, Z * k));
}
/* color of a light source with spectrum f(nm), full brightness */
function emit(f) { var X = 0, Y = 0, Z = 0, l; for (l = 385; l <= 715; l += 5) { var v = f(l), c = cmf(l); X += v * c[0]; Y += v * c[1]; Z += v * c[2]; } var r = xyz2rgb(X, Y, Z), m = Math.max(r[0], r[1], r[2], 1e-9); return rgb8(r.map(function (q) { return Math.max(0, q) / m; })); }
function G(cv) { this.cv = cv; this.x = cv.getContext('2d'); this.W = 960; this.H = 540; this.sm = false; this.k = 1; }
G.prototype = {
  C: C,
  begin: function (w, h, dpr) {
    var k = Math.max(.75, Math.min(w / 960, h / 540));
    this.k = k; this.W = w / k; this.H = h / k; this.sm = this.W < 720;
    var x = this.x; x.setTransform(dpr * k, 0, 0, dpr * k, 0, 0);
    x.globalAlpha = 1; x.setLineDash([]); x.fillStyle = C.bg; x.fillRect(0, 0, this.W, this.H);
    x.lineCap = 'round'; x.lineJoin = 'round';
  },
  /* run f with a given opacity */
  fade: function (a, f) { if (a <= .01) return; var x = this.x, o = x.globalAlpha; x.globalAlpha = o * Math.min(1, a); f(); x.globalAlpha = o; },
  at: function (px, py, ang, f) { var x = this.x; x.save(); x.translate(px, py); if (ang) x.rotate(ang); f(); x.restore(); },
  clip: function (px, py, w, h, f) { var x = this.x; x.save(); x.beginPath(); x.rect(px, py, w, h); x.clip(); f(); x.restore(); },
  line: function (x1, y1, x2, y2, c, w, dash) { this.path([[x1, y1], [x2, y2]], { c: c, w: w, dash: dash }); },
  path: function (p, o) {
    o = o || {}; var x = this.x; if (p.length < 2) return; x.beginPath(); x.moveTo(p[0][0], p[0][1]);
    for (var i = 1; i < p.length; i++) x.lineTo(p[i][0], p[i][1]);
    if (o.close) x.closePath();
    if (o.f) { x.fillStyle = o.f; x.fill(); }
    if (o.c) { x.strokeStyle = o.c; x.lineWidth = o.w || 2; x.setLineDash(o.dash || []); x.stroke(); x.setLineDash([]); }
  },
  rect: function (px, py, w, h, o) {
    o = o || {}; var x = this.x; x.beginPath();
    if (o.r && x.roundRect) x.roundRect(px, py, w, h, o.r); else x.rect(px, py, w, h);
    if (o.f) { x.fillStyle = o.f; x.fill(); }
    if (o.c) { x.strokeStyle = o.c; x.lineWidth = o.w || 1.5; x.setLineDash(o.dash || []); x.stroke(); x.setLineDash([]); }
  },
  circ: function (px, py, r, o) {
    o = o || {}; var x = this.x; x.beginPath(); x.ellipse(px, py, Math.max(0, r), Math.max(0, o.ry == null ? r : o.ry), o.rot || 0, 0, 7);
    if (o.f) { x.fillStyle = o.f; x.fill(); }
    if (o.c) { x.strokeStyle = o.c; x.lineWidth = o.w || 1.5; x.setLineDash(o.dash || []); x.stroke(); x.setLineDash([]); }
  },
  arc: function (px, py, r, a0, a1, c, w, dash) { var x = this.x; x.beginPath(); x.arc(px, py, Math.max(0, r), Math.min(a0, a1), Math.max(a0, a1)); x.strokeStyle = c; x.lineWidth = w || 2; x.setLineDash(dash || []); x.stroke(); x.setLineDash([]); },
  glow: function (px, py, r, c, a) { var x = this.x, gr = x.createRadialGradient(px, py, 0, px, py, r); gr.addColorStop(0, c); gr.addColorStop(1, 'rgba(0,0,0,0)'); x.save(); x.globalAlpha *= (a == null ? .6 : a); x.globalCompositeOperation = 'lighter'; x.fillStyle = gr; x.beginPath(); x.arc(px, py, r, 0, 7); x.fill(); x.restore(); },
  arrow: function (x1, y1, x2, y2, c, w, head) {
    w = w || 2.5; var a = Math.atan2(y2 - y1, x2 - x1), L = Math.hypot(x2 - x1, y2 - y1), h = Math.min(head || 7 + w * 2, L * .8);
    if (L < 2) return;
    this.line(x1, y1, x2 - Math.cos(a) * h * .7, y2 - Math.sin(a) * h * .7, c, w);
    this.path([[x2, y2], [x2 - Math.cos(a - .42) * h, y2 - Math.sin(a - .42) * h], [x2 - Math.cos(a + .42) * h, y2 - Math.sin(a + .42) * h]], { f: c, close: 1 });
  },
  /* light ray through a list of points, with a soft halo and direction marks */
  ray: function (p, c, w, o) {
    o = o || {}; w = w || 3; var x = this.x, oa = x.globalAlpha;
    if (o.glow !== 0) { x.globalAlpha = oa * .22; this.path(p, { c: c, w: w * 3.2 }); x.globalAlpha = oa; }
    this.path(p, { c: c, w: w, dash: o.dash });
    if (o.arrow !== 0) for (var i = 1; i < p.length; i++) {
      var dx = p[i][0] - p[i - 1][0], dy = p[i][1] - p[i - 1][1], L = Math.hypot(dx, dy); if (L < 34) continue;
      var f = o.at || .55, mx = p[i - 1][0] + dx * f, my = p[i - 1][1] + dy * f, a = Math.atan2(dy, dx), h = 7 + w * 1.5;
      this.path([[mx + Math.cos(a) * h * .6, my + Math.sin(a) * h * .6], [mx - Math.cos(a - .5) * h * .6, my - Math.sin(a - .5) * h * .6], [mx - Math.cos(a + .5) * h * .6, my - Math.sin(a + .5) * h * .6]], { f: c, close: 1 });
    }
  },
  /* sine wave along a line. L: wavelength, A: amplitude, ph: phase in rad */
  wave: function (x1, y1, x2, y2, o) {
    var d = Math.hypot(x2 - x1, y2 - y1), a = Math.atan2(y2 - y1, x2 - x1), ca = Math.cos(a), sa = Math.sin(a), p = [], n = Math.max(8, Math.ceil(d / 2.5)), i, s, v;
    for (i = 0; i <= n; i++) { s = d * i / n; v = o.A * Math.sin(2 * Math.PI * s / o.L - (o.ph || 0)) * (o.env ? o.env(s / d) : 1); p.push([x1 + ca * s + sa * v, y1 + sa * s - ca * v]); }
    this.path(p, { c: o.c, w: o.w || 2.5 });
  },
  /* one photon drawn as a short wave packet */
  photon: function (px, py, ang, c, o) {
    o = o || {}; var n = o.len || 30, self = this, L = o.L || 9;
    this.at(px, py, ang, function () {
      self.wave(-n / 2, 0, n / 2, 0, { A: o.A || 6, L: L, c: c, w: o.w || 2.2, env: function (u) { return Math.sin(Math.PI * u); } });
      self.path([[n / 2 + 8, 0], [n / 2, -4.5], [n / 2, 4.5]], { f: c, close: 1 });
    });
  },
  dot: function (px, py, r, c, glow) { if (glow) this.glow(px, py, r * 3, c, .5); this.circ(px, py, r, { f: c }); },
  /* electron (-) or hole (+) */
  car: function (px, py, r, hole) { this.circ(px, py, r, { f: hole ? C.bg : C.e, c: hole ? C.h : C.e, w: 2 }); var c = hole ? C.h : C.bg; this.line(px - r * .5, py, px + r * .5, py, c, 2); if (hole) this.line(px, py - r * .5, px, py + r * .5, c, 2); },
  font: function (s, w) { return (w || 500) + ' ' + Math.max(s || 16, this.sm ? 15 : 13) + 'px ' + FONT; },
  text: function (t, px, py, o) {
    o = o || {}; var x = this.x, s = Math.max(o.s || 16, this.sm ? 15 : 13), ls = String(t).split('\n'), i, lh = s * 1.35;
    x.font = this.font(s, o.w); x.textAlign = o.al || 'center'; x.textBaseline = 'middle';
    for (i = 0; i < ls.length; i++) {
      var yy = py + (i - (ls.length - 1) / 2) * lh;
      if (o.halo !== 0) { x.strokeStyle = o.hc || C.bg; x.lineWidth = s * .3; x.lineJoin = 'round'; x.strokeText(ls[i], px, yy); }
      x.fillStyle = o.c || C.ink; x.fillText(ls[i], px, yy);
    }
  },
  tw: function (t, s, w) { this.x.font = this.font(s, w); return this.x.measureText(t).width; },
  /* text on a filled tag */
  tag: function (t, px, py, o) { o = o || {}; var s = o.s || 15, w = this.tw(t, s, o.w || 600) + 16, h = Math.max(s, this.sm ? 15 : 13) * 1.35 + 6, lx = o.al === 'left' ? px : o.al === 'right' ? px - w : px - w / 2; this.rect(lx, py - h / 2, w, h, { f: o.f || C.panel, r: 4, c: o.b }); this.text(t, lx + w / 2, py + .5, { s: s, w: o.w || 600, c: o.c || C.ink, halo: 0 }); return w; },
  /* dimension mark between two points */
  dim: function (x1, y1, x2, y2, t, o) { o = o || {}; var c = o.c || C.dim; this.arrow((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, c, 1.6, 9); this.arrow((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, c, 1.6, 9); if (t) this.text(t, (x1 + x2) / 2 + (o.dx || 0), (y1 + y2) / 2 + (o.dy == null ? -14 : o.dy), { s: o.s || 16, c: o.tc || C.ink, al: o.al }); },
  /* small computed picture, kept until its key changes. f(i, j) returns [r, g, b] (0-255) */
  pic: function (S, id, key, w, h, f, px, py, dw, dh, sharp) {
    var P = S._[id]; if (!P || P.key !== key) {
      var cv = P ? P.cv : document.createElement('canvas'); cv.width = w; cv.height = h; var c = cv.getContext('2d'), im = c.createImageData(w, h), i, j, n = 0, v;
      for (j = 0; j < h; j++) for (i = 0; i < w; i++) { v = f(i, j); im.data[n++] = v[0]; im.data[n++] = v[1]; im.data[n++] = v[2]; im.data[n++] = 255; }
      c.putImageData(im, 0, 0); P = S._[id] = { cv: cv, key: key };
    }
    this.x.imageSmoothingEnabled = !sharp; this.x.drawImage(P.cv, px, py, dw, dh); this.x.imageSmoothingEnabled = true;
  },
  /* axes. Returns mapping functions and a curve drawer. xt / yt: tick values or [value, label] */
  plot: function (o) {
    var self = this, x = o.x, y = o.y, w = o.w, h = o.h, lg = Math.log10,
      X = function (v) { return o.xlog ? x + w * (lg(v) - lg(o.xr[0])) / (lg(o.xr[1]) - lg(o.xr[0])) : x + w * (v - o.xr[0]) / (o.xr[1] - o.xr[0]); },
      Y = function (v) { return o.ylog ? y + h - h * (lg(v) - lg(o.yr[0])) / (lg(o.yr[1]) - lg(o.yr[0])) : y + h - h * (v - o.yr[0]) / (o.yr[1] - o.yr[0]); };
    (o.xt || []).forEach(function (v) { var a = Array.isArray(v) ? v : [v, v]; if (o.grid !== 0) self.line(X(a[0]), y, X(a[0]), y + h, C.grid, 1); self.text(a[1], X(a[0]), y + h + 14, { s: 13, c: C.dim, halo: 0 }); });
    (o.yt || []).forEach(function (v) { var a = Array.isArray(v) ? v : [v, v]; if (o.grid !== 0) self.line(x, Y(a[0]), x + w, Y(a[0]), C.grid, 1); self.text(a[1], x - 7, Y(a[0]), { s: 13, c: C.dim, al: 'right', halo: 0 }); });
    this.path([[x, y], [x, y + h], [x + w, y + h]], { c: C.faint, w: 1.6 });
    if (o.xl) this.text(o.xl, x + w / 2, y + h + (o.xt && o.xt.length ? 34 : 18), { s: 15, c: C.dim, halo: 0 });
    if (o.yl) this.text(o.yl, o.ylx == null ? x - 4 : o.ylx, y - 16, { s: 15, c: C.dim, al: 'left', halo: 0 });
    return {
      X: X, Y: Y, x: x, y: y, w: w, h: h,
      fn: function (f, c, wd, a, b, dash) { var p = [], n = 220, i, v, r0 = a == null ? o.xr[0] : a, r1 = b == null ? o.xr[1] : b; for (i = 0; i <= n; i++) { v = o.xlog ? Math.pow(10, lg(r0) + (lg(r1) - lg(r0)) * i / n) : r0 + (r1 - r0) * i / n; p.push([X(v), Y(f(v))]); } self.clip(x - 1, y - 2, w + 3, h + 4, function () { self.path(p, { c: c, w: wd || 2.5, dash: dash }); }); return p; },
      area: function (f, c, a, b) { var p = [[X(a), Y(Math.max(0, o.yr[0]))]], n = 120, i, v; for (i = 0; i <= n; i++) { v = a + (b - a) * i / n; p.push([X(v), Y(f(v))]); } p.push([X(b), Y(Math.max(0, o.yr[0]))]); self.clip(x, y, w, h, function () { self.path(p, { f: c, close: 1 }); }); },
      pt: function (a, b, c, r) { self.dot(X(a), Y(b), r || 6, c || C.warm, 1); }
    };
  },
  /* thin lens symbol; f > 0 converging, f < 0 diverging */
  lens: function (cx, cy, h, conv, t, o) {
    o = o || {}; var x = this.x; t = t || 16; x.beginPath();
    if (conv) { x.moveTo(cx, cy - h); x.quadraticCurveTo(cx + t * 2, cy, cx, cy + h); x.quadraticCurveTo(cx - t * 2, cy, cx, cy - h); }
    else { x.moveTo(cx - t, cy - h); x.lineTo(cx + t, cy - h); x.quadraticCurveTo(cx - t * .4, cy, cx + t, cy + h); x.lineTo(cx - t, cy + h); x.quadraticCurveTo(cx + t * .4, cy, cx - t, cy - h); }
    x.closePath(); x.fillStyle = o.f || C.glass; x.fill(); x.strokeStyle = o.c || C.glassEdge; x.lineWidth = 2; x.stroke();
  },
  /* horizontal spectrum bar between two wavelengths */
  spec: function (x0, y0, w, h, a, b) { var x = this.x, gr = x.createLinearGradient(x0, 0, x0 + w, 0), i, v; for (i = 0; i <= 24; i++) { v = a + (b - a) * i / 24; gr.addColorStop(i / 24, v < 380 || v > 750 ? 'rgba(255,255,255,.05)' : wl(v)); } x.fillStyle = gr; x.fillRect(x0, y0, w, h); }
};
window.G = G; window.wl = wl; window.PAL = C; window.cmf = cmf; window.seen = seen; window.emit = emit; window.xyz2rgb = xyz2rgb; window.rgb8 = rgb8;
window.css = function (c, a) { return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + (a == null ? 1 : a) + ')'; };
window.clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
window.lerp = function (a, b, u) { return a + (b - a) * u; };
window.eng = function (v, u) { var p = [[1e12, 'T'], [1e9, 'G'], [1e6, 'M'], [1e3, 'k'], [1, ''], [1e-3, 'm'], [1e-6, 'μ'], [1e-9, 'n'], [1e-12, 'p'], [1e-15, 'f']], i; if (v === 0) return '0 ' + u; for (i = 0; i < p.length; i++) if (Math.abs(v) >= p[i][0] * .9995) return (v / p[i][0]).toPrecision(3) + ' ' + p[i][1] + u; return sci(v) + ' ' + u; };
window.sup = function (n) { return String(n).split('').map(function (c) { return c === '-' ? '⁻' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]; }).join(''); };
window.sci = function (v, d) { if (!v) return '0'; var e = Math.floor(Math.log10(Math.abs(v)) + 1e-9); return (v / Math.pow(10, e)).toFixed(d == null ? 1 : d) + '×10' + sup(e); };
/* Planck exitance, W m^-2 um^-1, l in um; on-screen color of a hot body */
window.planck = function (l, T0) { return 3.7418e8 / Math.pow(l, 5) / (Math.exp(14388 / l / T0) - 1); };
window.hot = function (T0) { var x = T0 / 100, r = x <= 66 ? 255 : 329.7 * Math.pow(x - 60, -.133), gg = x <= 66 ? 99.47 * Math.log(x) - 161.1 : 288.1 * Math.pow(x - 60, -.0755), b = x >= 66 ? 255 : x <= 19 ? 0 : 138.5 * Math.log(x - 10) - 305, f = function (v) { return Math.round(clamp(v, 0, 255)); }; return 'rgb(' + f(r) + ',' + f(gg) + ',' + f(b) + ')'; };
/* deterministic pseudo-random number for index i */
window.rnd = function (i) { var v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
window.ease = function (u) { u = Math.max(0, Math.min(1, u)); return u * u * (3 - 2 * u); };
})();
