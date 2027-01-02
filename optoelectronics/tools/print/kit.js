/* The review handout of an exam (?exam=mid or final): key points to tick, formulas, confused pairs, terms, exercises with answers. Same content as the web page review/. */
(function () {
'use strict';
var K = window.COURSE, R = window.REVIEW, D = window.RDATA, q = new URLSearchParams(location.search), X = q.get('exam'), E = R.exam[X], mid = X === 'mid', W = K.weeks[E.w - 1], root = document.documentElement, PG = window.PAGES || {};
var A = E.ch[0], Z = E.ch[E.ch.length - 1], foot = '光電科技導論　' + E.t[0] + '　' + E.t[1] + ', Chapters ' + A + '–' + Z; if (q.get('tight') > 0) document.body.classList.add('tight' + q.get('tight'));
document.title = '光電科技導論 ' + E.t[0] + ' 第 ' + A + ' 到 ' + Z + ' 章 ' + E.t[1]; root.style.setProperty('--foot', JSON.stringify(foot)); root.style.setProperty('--k', '#003874');
function el(t, a, kids) { var e = document.createElement(t); Object.keys(a || {}).forEach(function (k) { if (k === 'html') e.innerHTML = a[k]; else if (k === 'text') e.textContent = a[k]; else if (a[k] != null && a[k] !== false) e.setAttribute(k, a[k]); }); (kids || []).forEach(function (k) { if (k) e.appendChild(typeof k === 'string' ? document.createTextNode(k) : k); }); return e; }
function zh(t, h, c) { return el(t, { lang: 'zh-Hant-TW', html: R.nb(h), class: c }); } function en(t, h, c) { return el(t, { lang: 'en', html: R.nb(h), class: c }); }
function tex(s) { return window.katex.renderToString(s, { displayMode: true, throwOnError: true, output: 'html' }); }
function h2(a, b, id) { return el('h2', { id: id }, [a, en('span', b)]); } function h3(a, b) { return el('h3', { class: 'kh' }, [a, en('span', b)]); }
/* the same numbers every time the file is made */
function seeded(s) { var h = 2166136261; s.split('').forEach(function (c) { h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; }); return function () { h = (Math.imul(h, 1664525) + 1013904223) >>> 0; return h / 4294967296; }; }
var day = function (back) { return new Date(+new Date(W.d + 'T00:00:00+08:00') - back * 864e5); }, f1 = new Intl.DateTimeFormat('zh-TW', { timeZone: 'Asia/Taipei', month: 'numeric', day: 'numeric', weekday: 'short' }), f2 = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Taipei', weekday: 'short', day: 'numeric', month: 'short' }), f3 = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Taipei', weekday: 'long', day: 'numeric', month: 'long' });
var TF = [], CA = []; E.ch.forEach(function (n) { R[n].tf.forEach(function (t) { TF.push([n, t]); }); R[n].calc.forEach(function (c, i) { CA.push([n, R.draw(c, seeded('kit' + n + '.' + i))]); }); });
var np = E.ch.reduce(function (a, n) { return a + R[n].pts.length; }, 0), k = function (n) { return '--k:' + K.ch[n - 1].k; };

/* ---------- first page ---------- */
var use = [
  ['先看每個重點的問題，自己答，再看下面的答案。會了就在方格打勾。', 'Read the question of each key point and answer it yourself. Then check the answer below, and tick the box if you knew it.'],
  ['公式要會寫，也要說得出什麼時候用、每個符號是什麼單位。', 'Be able to write each formula, say when to use it, and give the unit of every symbol.'],
  ['名詞遮住一邊，用另一邊考自己。英文和中文都要會寫。', 'Cover one side of the key terms and test yourself with the other. Learn to write both.'],
  ['最後不看前面，把練習做完，再對解答。還想練，就掃右上角：網頁每次換數字，還有模擬測驗。', 'At the end, do the exercises without looking back, then check the answers. For more, scan the code above: the web page gives new numbers every time and has a mock test.']];
var toc = E.ch.map(function (n) { return ['c' + n, '第 ' + n + ' 章　' + K.ch[n - 1].t[0], 'Chapter ' + n + '  ' + K.ch[n - 1].t[1]]; }).concat([['tf', '練習一：對還是錯', 'Exercise 1: True or false'], ['ca', '練習二：計算', 'Exercise 2: Calculations'], ['an', '解答', 'Answers']]);
document.body.append(el('p', { class: 'pre', 'aria-hidden': 'true', text: foot }),
  el('header', { class: 'top' }, [el('div', {}, [el('p', { class: 'who', html: '國立臺灣海洋大學光電與材料科技學系　光電科技導論　陳政營老師<br><span lang="en">Fundamentals of Electro-optics, Prof. Cheng-Ying Chen, NTOU</span>' }), el('h1', { html: E.t[0] + '　<i>第 ' + A + '–' + Z + ' 章</i>' }), el('p', { lang: 'en', text: E.t[1] + ', Chapters ' + A + '–' + Z })]), el('div', { class: 'qr', html: ((window.QRS || {}).kit || '') + '網頁版、模擬測驗<br>Web version' })]),
  el('div', { class: 'par lead' }, [zh('p', f1.format(day(0)) + '考第 ' + A + ' 到 ' + Z + ' 章。這裡有 ' + np + ' 個重點、全部的公式、一定要記的名詞，還有 ' + (TF.length + CA.length) + ' 題練習和解答。題目是為複習寫的，不是考古題，考試的題型以老師公布的為準。'), en('p', 'The exam on ' + f3.format(day(0)) + ' covers Chapters ' + A + ' to ' + Z + '. Here are ' + np + ' key points, all formulas, the terms you must know, and ' + (TF.length + CA.length) + ' exercises with answers. They were written for review and are not past exam questions. Your teacher announces the real format.')]),
  el('section', { class: 'keep' }, [h2('怎麼用', 'How to use it'), el('div', { class: 'use' }, use.map(function (x, i) { return el('div', { class: 'row' }, [el('i', { text: String(i + 1) }), zh('p', x[0]), en('p', x[1])]); }))]),
  el('section', { class: 'keep' }, [h2('考前六天', 'The last six days'), el('ol', { class: 'plan' }, E.plan.map(function (p) { return el('li', {}, [el('b', { text: f1.format(day(p[0])) }), en('small', f2.format(day(p[0]))), zh('p', p[1]), en('p', p[2])]); }))]),
  el('section', { class: 'keep' }, [h2('目錄', 'Contents'), el('ul', { class: 'toc kt' }, toc.map(function (t) { return el('li', {}, [el('a', { href: '#' + t[0] }, [zh('span', t[1])]), en('span', t[2]), el('u', { text: PG[t[0]] ? String(PG[t[0]]) : '' })]); }))]));

/* ---------- one chapter ---------- */
E.ch.forEach(function (n) {
  var c = K.ch[n - 1], r = R[n], voc = window.TERMS.filter(function (x) { return x[5] && x[4].split('.')[0] === String(n); });
  document.body.append(el('section', { class: 'ch', style: k(n) }, [
    el('h2', { class: 'cht', id: 'c' + n }, [el('i', { text: '第 ' + n + ' 章' }), '　' + c.t[0], en('span', 'Chapter ' + n + '  ' + c.t[1])]),
    h3('重點', 'Key points'), el('div', { class: 'pts' }, r.pts.map(function (p) { return el('div', { class: 'pt' }, [el('i', { class: 'bx' }), el('b', { class: 'id', text: p[0] }), el('div', {}, [zh('p', p[1], 'qq'), zh('p', p[3])]), el('div', {}, [en('p', p[2], 'qq'), en('p', p[4])])]); })),
    h3('公式', 'Formulas'), el('table', { class: 'fx' }, [el('tbody', {}, D[n].f.map(function (x) { return el('tr', {}, [el('td', { class: 'f', html: tex(x[0]) }), zh('td', x[1]), en('td', x[2])]); }))]),
    h3('容易搞混', 'Easily confused'), el('div', { class: 'mxx' }, r.mix.map(function (m) { var a = function (x) { return '<b>' + x[0] + '</b>' + (x[0] === x[1] ? '' : ' <span lang="en">' + x[1] + '</span>'); }; return el('div', { class: 'mx1' }, [el('p', { class: 'mt', html: a(m[1]) + '<i>/</i>' + a(m[2]) }), zh('p', m[3]), en('p', m[4])]); })),
    el('div', { class: 'keep' }, [h3('一定要記的名詞', 'Terms you must know'), el('ul', { class: 'vv' }, voc.map(function (x) { return el('li', {}, [en('b', x[0]), zh('span', x[1])]); }))])]));
});

/* ---------- exercises and answers ---------- */
document.body.append(
  el('section', { class: 'new' }, [h2('練習一：對還是錯', 'Exercise 1: True or false', 'tf'), el('p', { class: 'note', html: '對的寫 ○，錯的寫 ✕。錯的要說得出哪裡錯。　<span lang="en">Write ○ for true and ✕ for false. If it is false, say what is wrong.</span>' }), el('div', { class: 'tfs' }, TF.map(function (t, i) { return el('div', { class: 'tf1', style: k(t[0]) }, [el('b', { text: String(i + 1) }), el('u'), zh('p', t[1][1]), en('p', t[1][2])]); }))]),
  el('section', { class: 'new' }, [h2('練習二：計算', 'Exercise 2: Calculations', 'ca'), el('p', { class: 'note', html: '先寫公式，再代數字，答案要有單位。　<span lang="en">Write the formula first, then put in the numbers. Give the unit.</span>' }), el('div', { class: 'cas' }, CA.map(function (c, i) { return el('div', { class: 'ca1', style: k(c[0]) }, [el('b', { text: String(i + 1) }), el('div', {}, [zh('p', c[1].q[0]), en('p', c[1].q[1])])]); }))]),
  el('section', { class: 'new' }, [h2('練習一解答', 'Answers to Exercise 1', 'an'), el('ul', { class: 'ans' }, TF.map(function (t, i) { return el('li', { style: k(t[0]) }, [el('b', { text: (i + 1) + '  ' + (t[1][3] ? '○' : '✕') + '  ' }), zh('span', t[1][4]), en('span', t[1][5])]); }))]),
  el('section', {}, [h2('練習二解答', 'Answers to Exercise 2'), el('ul', { class: 'ans2' }, CA.map(function (c, i) { return el('li', { style: k(c[0]) }, [el('b', { text: String(i + 1) }), el('div', {}, [el('p', { html: c[1].how }), el('small', { text: '片段 Slice ' + c[1].s })])]); }))]));
window.REPORT = [];
document.fonts.ready.then(function () {
  var mm = 96 / 25.4, one = function () { return (document.querySelector('.ch').previousElementSibling.getBoundingClientRect().bottom - document.querySelector('.top').getBoundingClientRect().top) / mm; }; if (one() > 264) document.body.classList.add('k1'); window.REPORT.push(['page 1', Math.round(one()) + ' mm of 267', one() > 266 ? 'TOO LONG' : '']);
  /* formulas that are wider than their column get smaller */
  [].forEach.call(document.querySelectorAll('.fx .f'), function (c) { var s = getComputedStyle(c), w = c.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight), b = [].reduce.call(c.querySelectorAll('.katex-base'), function (a, e) { var z = e.getBoundingClientRect(); return [Math.min(a[0], z.left), Math.max(a[1], z.right)]; }, [1e9, 0]), r = w / (b[1] - b[0]); if (r < 1) { c.style.fontSize = parseFloat(s.fontSize) * r * .99 + 'px'; window.REPORT.push(['formula', r.toFixed(2), r < .7 ? 'TOO SMALL' : '']); } });
  /* each chapter is set as loosely as the smallest number of pages allows. Pages are counted here the way the printer breaks them: rows stay whole, a heading stays with its first row */
  var count = function (c) {
    var H = 266.4 * mm, at = c.getBoundingClientRect().top, n = 1, it = [].slice.call(c.querySelectorAll('.cht, .ch > .kh, .pt, .fx tr, .mx1, .ch > .keep')), from = null;
    it.forEach(function (e) { var r = e.getBoundingClientRect(), t = from == null ? r.top : from; if (e.matches('h2, h3')) { if (from == null) from = r.top; return; } from = null; if (r.bottom - at > H) { n++; at = t; } }); return n;
  };
  [].forEach.call(document.querySelectorAll('.ch'), function (c, i) { var n = [0, 1, 2, 3].map(function (l) { c.className = 'ch c' + l; return count(c); }), l = n.indexOf(Math.min.apply(null, n)); c.className = 'ch c' + l; window.REPORT.push(['chapter ' + E.ch[i], n.join(' ') + ' pages', 'level ' + l]); });
  window.READY = 1;
});
})();
