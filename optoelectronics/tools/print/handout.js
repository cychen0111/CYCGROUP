/* One chapter as a two-language handout. Everything comes from lesson.js and terms.js, so a changed lesson only needs the PDF made again. */
(function () {
'use strict';
var L = window.LESSON, K = window.COURSE, N = L.n, CH = K.ch[N - 1], SITE = 'https://cychen0111.github.io/CYCGROUP/optoelectronics/', root = document.documentElement;
root.style.setProperty('--k', CH.k); var tight = new URLSearchParams(location.search).get('tight'); if (tight > 0) document.body.className = 'tight' + tight; document.title = '光電科技導論 第 ' + N + ' 章 ' + CH.t[0] + ' ' + CH.t[1];
root.style.setProperty('--foot', JSON.stringify('光電科技導論　第 ' + N + ' 章 ' + CH.t[0] + '　' + CH.t[1]));
function el(t, a, kids) { var e = document.createElement(t); Object.keys(a || {}).forEach(function (k) { if (k === 'html') e.innerHTML = a[k]; else if (k === 'text') e.textContent = a[k]; else if (a[k] != null && a[k] !== false) e.setAttribute(k, a[k]); }); (kids || []).forEach(function (k) { if (k) e.appendChild(typeof k === 'string' ? document.createTextNode(k) : k); }); return e; }
/* short formulas and numbers with their units stay on one line */
function nb(s) { return String(s).replace(/ ([=≈≥≤<>∝×÷+−]) (?=\S)/g, '\u00a0$1\u00a0').replace(/(\d) (?=(nm|μm|mm|cm|km|m|eV|mV|V|mW|W|dBm|dB|MHz|GHz|Gb|Mb|ns|ps|fs|ms|mA|A|Ω|kΩ|K|D|pF|MB|MPE|mrad|W\/m²|W\/cm²)(?![A-Za-z]))/g, '$1\u00a0'); }
function zh(t, h) { return el(t, { lang: 'zh-Hant-TW', html: nb(h) }); } function en(t, h) { return el(t, { lang: 'en', html: nb(h) }); }
function tex(s) { return window.katex.renderToString(s, { displayMode: true, throwOnError: true, output: 'html' }); }
function say(s) { return s.replace(/\{([^|{}]+)\|[^{}]*\}/g, '$1'); }
function h2(a, b) { return el('h2', {}, [a, en('span', b)]); }
function eq(x) { if (!x) return null; return Array.isArray(x) ? el('div', { class: 'eq two' }, [el('div', { html: tex(x[0]) }), el('div', { html: tex(x[1]) })]) : el('div', { class: 'eq', html: tex(x) }); }
/* same order of choices as on the web page */
function places(s) {
  var o = s.q.o, n = o.length, all = o.map(function (x, i) { return i; }), plain = o.map(function (x) { return x[0].replace(/<[^>]+>/g, ''); });
  if (plain.filter(function (x) { return /^[約第−+\-]*\s*[\d.]/.test(x); }).length > 1 || /^(以上|都不)/.test(plain[n - 1])) return all;
  var h = 17; s.id.split('').forEach(function (c) { h = (h * 31 + c.charCodeAt(0)) % 9973; });
  all.splice(s.q.a, 1); all.splice(n === 4 ? [0, 3, 1, 0, 3, 2][h % 6] : h % n, 0, s.q.a); return all;
}
/* ---------- figures: painted again while printing, which keeps them as sharp drawings ---------- */
var PAINT = [];
function figure(s) {
  var f = Object.assign({ s: 1, t: 2.2, w: 600, h: 345 }, window.FIGS[s.id]); if (f.full && !(window.FIGS[s.id].w)) { f.w = 840; f.h = 380; }
  var cv = el('canvas', { role: 'img', 'aria-label': s.t[1] }), g, S = { _: {} }, i, o = s.p || {}; cv.width = f.w; cv.height = f.h;
  S = Object.assign(S, o); for (i = 0; i < f.s; i++) Object.assign(S, s.steps[i].s || {}); Object.assign(S, f.p);
  g = new window.G(cv); if (!f.dark) window.onPaper(g.x);
  if (window.PAPER[s.id]) { PAINT.push(function () { cv.width = f.w; g.begin(f.w, f.h, 1); window.PAPER[s.id](g); }); return { cv: cv, full: f.full }; }
  var t = f.t; if (f.sim) { for (i = 0; i < f.sim * 60; i++) { g.begin(f.w, f.h, 1); t += 1 / 60; s.d(g, S, t, 1 / 60); } }
  PAINT.push(function () { cv.width = f.w; g.begin(f.w, f.h, 1); s.d(g, S, t, 0); }); /* setting the width clears the canvas, so only this drawing is printed */
  return { cv: cv, full: f.full };
}
function terms(s) {
  var w = window.TERMS.filter(function (x) { return x[4] === s.id; }); if (!w.length) return el('div', { class: 'tm' });
  return el('div', { class: 'tm' }, [el('div', {}, [el('h4', { text: '名詞 Key terms' }), el('dl', {}, w.map(function (x) { return el('div', {}, [en('dt', x[0]), zh('dd', x[1])]); }))])]);
}
/* what to do on the web page, with a code to scan and lines to write on */
function todo(s) {
  var ln = el('div', { class: 'ln' }), i; for (i = 0; i < 16; i++) ln.appendChild(el('i'));
  return el('div', { class: 'todo' }, [el('div', { class: 'tx' }, [el('p', { class: 'hd', text: s.try ? '到網頁動手試，寫下你看到什麼 Try it on the web page and write what you see' : '筆記 Notes' }), zh('p', s.try ? s.try[0] : ''), en('p', s.try ? s.try[1] : ''), el('a', { href: SITE + CH.d + '/#' + s.id, 'aria-label': 'Open slice ' + s.id, html: (window.QRS || {})[s.id] || '' })]), ln]);
}
function check(s) {
  if (!s.q) return null; var at = places(s), q = s.q, same = at.every(function (i) { return q.o[i][0] === q.o[i][1]; }), short = same && at.every(function (i) { return q.o[i][0].replace(/<[^>]+>/g, '').length < 20; });
  var li = function (i, k, l) { return el('li', {}, [el('b', { text: 'ABCD'[k] }), (l ? en : zh)('span', q.o[i][l])]); };
  return el('div', { class: 'ck' }, [el('p', { class: 'hd', text: '想一想 Check yourself' }), el('div', { class: 'row' }, [zh('p', q.q[0]), en('p', q.q[1])]),
    short ? el('ol', { class: 'one' }, at.map(function (i, k) { return li(i, k, 0); })) : el('ol', {}, [].concat.apply([], at.map(function (i, k) { return [li(i, k, 0), li(i, k, 1)]; })))]);
}
function slice(s) {
  var f = figure(s);
  return el('section', { class: 'sl' }, [
    el('div', { class: 'fig' }, [el('h3', {}, [el('i', { text: s.id }), el('a', { href: SITE + CH.d + '/#' + s.id }, [el('span', { lang: 'zh-Hant-TW', html: s.t[0] }), ' ', en('span', s.t[1])])]),
      el('div', { class: 'fb' + (f.full ? ' full' : '') }, [f.cv, terms(s)])]),
    el('div', {}, s.steps.map(function (x, j) { return el('div', { class: 'row' }, [el('i', { text: String(j + 1) }), zh('p', x.x[0]), en('p', x.x[1]), eq(x.eq)]); })), check(s), todo(s)]);
}
function voc() {
  var w = window.TERMS.filter(function (x) { return x[4].split('.')[0] === String(N); });
  return el('section', {}, [h2('名詞對照', 'Key terms'), el('p', { class: 'note', html: '有圓點的一定要記。中文用台灣的說法。　<span lang="en">Learn the terms with a dot by heart. Chinese names are those used in Taiwan.</span>' }),
    el('table', { class: 'voc' }, [el('thead', {}, [el('tr', {}, [el('th', { text: 'English' }), el('th', { text: '中文' }), el('th', { text: '意思 Meaning' })])]), el('tbody', {}, w.map(function (x) { var o = [x[2], x[3] ? '大陸譯名 ' + x[3] : ''].filter(Boolean).join('；'); return el('tr', { class: x[5] ? 'must' : null }, [el('td', { class: 'e', lang: 'en', text: x[0] }), el('td', { class: 'c', lang: 'zh-Hant-TW', html: x[1] + (o ? '<small>' + o + '</small>' : '') }), el('td', { class: 'm' }, [zh('span', x[6]), en('span', x[7])])]); }))])]);
}
function own() {
  var w = window.TERMS.filter(function (x) { return x[5] && x[4].split('.')[0] === String(N); }), a = w.filter(function (x, i) { return i % 2 === 0; }).slice(0, 8), b = w.filter(function (x, i) { return i % 2; }).slice(0, 8);
  var li = function (x, k) { return el('li', {}, [(k ? zh : en)('span', x[k]), el('u')]); };
  return el('section', { class: 'keep' }, [h2('考自己', 'Test yourself'), el('p', { class: 'note', html: '先不要翻回前面，寫完再對答案。　<span lang="en">Write first, then check the table above.</span>' }),
    el('div', { class: 'say' }, [el('div', {}, [el('h4', { text: '寫出英文 Write the English' }), el('ul', {}, a.map(function (x) { return li(x, 1); }))]), el('div', {}, [el('h4', { text: '寫出中文 Write the Chinese' }), el('ul', {}, b.map(function (x) { return li(x, 0); }))])])]);
}
var qr = (window.QRS || {})[CH.d] || '';
/* the page footer can only use font files that the page has already asked for */
document.body.append(el('p', { class: 'pre', 'aria-hidden': 'true', text: JSON.parse(root.style.getPropertyValue('--foot')) }),
  el('header', { class: 'top' }, [el('div', {}, [el('p', { class: 'who', html: '國立臺灣海洋大學光電與材料科技學系　光電科技導論　陳政營老師<br><span lang="en">Fundamentals of Electro-optics, Prof. Cheng-Ying Chen, NTOU</span>' }), el('h1', { html: '<i>第 ' + N + ' 章</i>　' + CH.t[0] }), el('p', { lang: 'en', text: 'Chapter ' + N + '  ' + CH.t[1] })]), el('div', { class: 'qr', html: qr + '動畫與講解<br>Animated lesson' })]),
  el('div', { class: 'par lead' }, [zh('p', L.lead[0]), en('p', L.lead[1])]),
  el('section', { class: 'keep' }, [h2('帶著問題找答案', 'Questions to keep in mind'), el('ul', { class: 'qs' }, L.ask.map(function (a) { return el('li', {}, [el('b', { text: a[2] }), zh('span', a[0]), en('span', a[1])]); }))]),
  el('section', { class: 'keep' }, [h2('目錄', 'Contents'), el('ul', { class: 'toc' }, L.slices.map(function (s, i) { return el('li', {}, [el('b', { text: s.id }), zh('span', s.t[0]), en('span', s.t[1]), el('u', { text: String(i + 2) })]); }).concat([['公式、名詞、自我測驗、解答', 'Formulas, key terms, self-test, answers']].map(function (x) { return el('li', {}, [el('b'), zh('span', x[0]), en('span', x[1]), el('u', { text: String(L.slices.length + 2) })]); })))]));
L.slices.forEach(function (s) { document.body.append(slice(s)); });
document.body.append(
  el('section', { class: 'new' }, [h2('公式整理', 'Formulas'), el('table', { class: 'fx' }, [el('tbody', {}, L.sum.map(function (f) { return el('tr', {}, [el('td', { class: 'f', html: tex(f[0]) }), zh('td', f[1]), en('td', f[2])]); }))])]),
  voc(),
  el('section', { class: 'keep' }, [h2('推測設計題', 'Speculative design'), el('div', { class: 'par spc' }, [zh('p', L.spec[0]), en('p', L.spec[1])])]), own(),
  el('section', {}, [h2('「想一想」解答', 'Answers'), el('ul', { class: 'ans' }, L.slices.filter(function (s) { return s.q; }).map(function (s) { return el('li', {}, [el('b', { text: s.id + '  ' + 'ABCD'[places(s).indexOf(s.q.a)] }), zh('span', s.q.w[0]), en('span', s.q.w[1])]); }))]));
function paintAll() { PAINT.forEach(function (f) { f(); }); }
/* a slice that is too long for its page gets a smaller figure; the maker is told when even that is not enough */
function fit() {
  window.REPORT = []; var mm = 96 / 25.4;
  /* formulas that are wider than their cell get smaller */
  [].forEach.call(document.querySelectorAll('.fx .f, .eq:not(.two), .eq.two > div'), function (c) { var x = c.querySelector('.katex-display>.katex'), g = getComputedStyle(c), w = c.clientWidth - parseFloat(g.paddingLeft) - parseFloat(g.paddingRight), b = x && [].reduce.call(x.querySelectorAll('.katex-base'), function (a, e) { var r = e.getBoundingClientRect(); return [Math.min(a[0], r.left), Math.max(a[1], r.right)]; }, [1e9, 0]), r = b && b[1] ? w / (b[1] - b[0]) : 1; if (r < 1) { c.style.fontSize = parseFloat(g.fontSize) * r * .985 + 'px'; window.REPORT.push(['formula', r.toFixed(2), r < .7 ? 'TOO SMALL' : '']); } });
  [].forEach.call(document.querySelectorAll('.sl'), function (s) {
    var box = s.querySelector('.todo'), tx = box.querySelector('.tx'), fb = s.querySelector('.fb'), full = fb.classList.contains('full'), w = 128, tm = s.querySelector('.tm'), list = tm.firstChild, id = s.querySelector('h3 i').textContent;
    var over = function () { return s.scrollHeight - s.clientHeight + Math.max(0, tx.offsetHeight - box.clientHeight); }, size = function (v) { w = v; fb.style.gridTemplateColumns = w + 'mm 1fr'; fb.firstChild.style.width = w + 'mm'; if (w <= 112) tm.classList.add('two'); };
    while (over() > 0 && w > 112 && !full) size(w - 4);
    if (over() > 0) s.classList.add('sm1'); while (over() > 0 && w > 100 && !full) size(w - 4);
    if (over() > 0) s.classList.add('sm2'); while (over() > 0 && w > 92 && !full) size(w - 4);
    var cut = function () { return !full && list && list.scrollHeight > list.clientHeight + 1; }; if (cut()) tm.classList.add('small'); while (cut() && w > 104) size(w - 4);
    window.REPORT.push([id, w + ' mm ' + s.className.replace('sl', '').trim(), Math.round(box.querySelector('.ln').clientHeight / mm), over() > 0 ? 'TOO LONG' : '', cut() ? 'TERMS CUT' : '']);
  });
  var top = document.querySelector('.top'), h = function () { return Math.round((document.querySelector('.sl').previousElementSibling.getBoundingClientRect().bottom - top.getBoundingClientRect().top) / mm); };
  if (h() > 264) document.body.classList.add('p1'); window.REPORT.push(['page 1', h() + ' mm of 267', h() > 266 ? 'TOO LONG' : '']);
}
window.addEventListener('beforeprint', paintAll); document.fonts.ready.then(function () { fit(); paintAll(); window.READY = 1; });
})();
