/* Print look for the lesson figures: the scenes are written for a dark stage, so every color is turned into one that reads on white paper.
   Strings that start with rgb( are real colors (a lamp, a soap film, a pixel) and stay as they are. */
(function () {
'use strict';
var memo = {};
function parse(s) {
  var m; s = String(s).trim();
  if (s[0] === '#') { if (s.length === 4) s = '#' + s[1] + s[1] + s[2] + s[2] + s[3] + s[3]; return [parseInt(s.slice(1, 3), 16), parseInt(s.slice(3, 5), 16), parseInt(s.slice(5, 7), 16), s.length > 7 ? parseInt(s.slice(7, 9), 16) / 255 : 1]; }
  m = /^rgba?\(([^)]+)\)$/.exec(s); if (!m) return null; m = m[1].split(',').map(parseFloat); return [m[0], m[1], m[2], m[3] == null ? 1 : m[3]];
}
var lin = function (v) { v /= 255; return v <= .04045 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }, gam = function (v) { return v <= .0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - .055; };
function lab(r, g, b) { r = lin(r); g = lin(g); b = lin(b); var l = Math.cbrt(.4122214708 * r + .5363325363 * g + .0514459929 * b), m = Math.cbrt(.2119034982 * r + .6806995451 * g + .1073969566 * b), s = Math.cbrt(.0883024619 * r + .2817188376 * g + .6299787005 * b); return [.2104542553 * l + .793617785 * m - .0040720468 * s, 1.9779984951 * l - 2.428592205 * m + .4505937099 * s, .0259040371 * l + .7827717662 * m - .808675766 * s]; }
function rgb(L, a, b) { var l = L + .3963377774 * a + .2158037573 * b, m = L - .1055613458 * a - .0638541728 * b, s = L - .0894841775 * a - 1.291485548 * b; l = l * l * l; m = m * m * m; s = s * s * s; return [4.0767416621 * l - 3.3077115913 * m + .2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - .3413193965 * s, -.0041960863 * l - .7034186147 * m + 1.707614701 * s]; }
function fit(L, C, h) { for (var i = 0; i < 24; i++) { var c = rgb(L, C * Math.cos(h), C * Math.sin(h)); if (c.every(function (v) { return v > -.002 && v < 1.002; })) return c; C *= .93; } return rgb(L, 0, 0); }
window.paper = function (s) {
  if (typeof s !== 'string') return s; if (s in memo) return memo[s]; if (/^rgb\(/.test(s)) return memo[s] = s;
  var p = parse(s); if (!p) return memo[s] = s;
  var o = lab(p[0], p[1], p[2]), L = o[0], C = Math.hypot(o[1], o[2]), h = Math.atan2(o[2], o[1]), d = h * 180 / Math.PI, N, k = Math.min(1, Math.max(0, (C - .045) / .05));
  N = 1 - Math.max(0, Math.min(1, (L - .24) / .73)) * .79;                       /* gray scale turned around: stage -> white, ink -> navy */
  var want = d > 60 && d < 125 ? .6 : d >= 125 && d < 165 ? .55 : .53; if (L < .5) want = 1 - (L - .2) * .9; /* beams and marks: same hue, dark enough for paper */
  N = N * (1 - k) + want * k; var c = fit(Math.min(1, N), C * (k > .5 ? 1.05 : .9), h).map(function (v) { return Math.round(255 * gam(Math.max(0, Math.min(1, v)))); });
  return memo[s] = 'rgba(' + c.join(',') + ',' + p[3] + ')';
};
/* hook one drawing context */
window.onPaper = function (x) {
  ['fillStyle', 'strokeStyle'].forEach(function (k) { var d = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, k); Object.defineProperty(x, k, { configurable: true, get: function () { return d.get.call(x); }, set: function (v) { d.set.call(x, paper(v)); } }); });
  var gd = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'globalCompositeOperation');
  Object.defineProperty(x, 'globalCompositeOperation', { configurable: true, get: function () { return gd.get.call(x); }, set: function (v) { gd.set.call(x, v === 'lighter' ? 'multiply' : v); } });
  ['createLinearGradient', 'createRadialGradient'].forEach(function (k) { var f = x[k]; x[k] = function () { var g = f.apply(x, arguments), a = g.addColorStop, last = null; g.addColorStop = function (u, c) { var p = parse(c); if (p && p[3] === 0 && last) c = last.replace(/,[^,]*\)$/, ',0)'); else c = paper(c); last = /^rgba/.test(c) ? c : last; a.call(g, u, c); }; return g; }; });
};
})();
/* halos belong to the dark stage: keep only colored ones, and weaker */
if (window.G) { var glow0 = G.prototype.glow; G.prototype.glow = function (px, py, r, c, a) { var m = /^#?(?:fff(?:fff)?|white)$/i.test(c) || /^rgba?\(255, ?255, ?255/.test(c); if (!m) glow0.call(this, px, py, r, c, (a == null ? .6 : a) * .55); }; }
/* css() is used for colors as the eye sees them (soap film, pixel, lamp): keep those true */
if (window.css) window.css = function (c, a) { return a == null || a === 1 ? 'rgb(' + c[0] + ',' + c[1] + ',' + c[2] + ')' : 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')'; };
