/* Review page for the midterm and the final: key points, formulas, confused pairs, calculations, mock test. Everything in Chinese and English side by side. */
(function () {
'use strict';
var K = window.COURSE, R = window.REVIEW, D = window.RDATA, P = window.PDFS || {}, q = new URLSearchParams(location.search), NAME = {};
Object.keys(window.SLICES).forEach(function (n) { window.SLICES[n].forEach(function (s) { NAME[s[0]] = [s[1], s[2]]; }); });
var store = { get: function (k, d) { try { var v = localStorage.getItem('eo.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set: function (k, v) { try { localStorage.setItem('eo.' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } } };
var lang = q.get('lang') || store.get('lang', /^zh/i.test(navigator.language || 'zh') ? 'zh' : 'en'); if (lang !== 'en') lang = 'zh';
var T = function (a, b) { return lang === 'zh' ? a : b; }, tx = function (p) { return p[lang === 'zh' ? 0 : 1]; };
function el(t, a, kids) { var e = document.createElement(t); a = a || {}; Object.keys(a).forEach(function (k) { if (k === 'text') e.textContent = a[k]; else if (k === 'html') e.innerHTML = a[k]; else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), a[k]); else if (a[k] != null && a[k] !== false) e.setAttribute(k, a[k] === true ? '' : a[k]); }); (kids || []).forEach(function (k) { if (k) e.appendChild(typeof k === 'string' ? document.createTextNode(k) : k); }); return e; }
function tex(s) { try { return window.katex.renderToString(s, { displayMode: true, throwOnError: false }); } catch (e) { return '<code>' + s + '</code>'; } }
/* the two languages side by side; the page language comes first */
function two(z, e, cls) { var a = el('p', { lang: 'zh-Hant', html: R.nb(z) }), b = el('p', { lang: 'en', html: R.nb(e) }); return el('div', { class: 'bi' + (cls ? ' ' + cls : '') }, lang === 'zh' ? [a, b] : [b, a]); }
var at = function (d) { return +new Date(d + 'T00:00:00+08:00'); }, now = Date.now();
var ex = q.get('exam') === 'final' ? 'final' : q.get('exam') === 'mid' ? 'mid' : now < at(K.weeks[R.exam.mid.w - 1].d) + 864e5 ? 'mid' : 'final';
var TAB = [['points', '重點', 'Key points'], ['formulas', '公式', 'Formulas'], ['mix', '容易搞混', 'Easily confused'], ['calc', '計算', 'Calculations'], ['test', '模擬測驗', 'Mock test']];
function hash() { var h = location.hash.slice(1); return TAB.some(function (t) { return t[0] === h; }) ? h : 'points'; }
var tab = hash(), ch = 0, show = 0, all = false, hide = false, mark = store.get('rv', {}), exam = null, work = {}; /* mark: point -> 1 known, 2 not yet. show: 0 all, 1 not seen, 2 not yet */
function chapters() { return ch ? [ch] : R.exam[ex].ch; }
/* each point has a key that stays when points are added in other slices: 5.2a, 5.2b */
function points(n) { var c = {}; return R[n].pts.map(function (p) { c[p[0]] = (c[p[0]] || 0) + 1; return { k: p[0] + 'abc'[c[p[0]] - 1], id: p[0], ch: n, q: [p[1], p[2]], a: [p[3], p[4]] }; }); }
function every() { return [].concat.apply([], R.exam[ex].ch.map(points)); }
function col(n) { return '--c:' + K.ch[n - 1].c + ';--k:' + K.ch[n - 1].k; }
function see(id) { return el('a', { class: 'go', href: '../' + K.ch[+id.split('.')[0] - 1].d + '/?lang=' + lang + '#' + id, text: T('看片段 ', 'Open slice ') + id + ' ' + tx(NAME[id]) }); }
function head(n, extra) { var c = K.ch[n - 1]; return el('h2', { style: col(n) }, [el('a', { href: '../' + c.d + '/?lang=' + lang, text: T('第 ' + n + ' 章　', 'Chapter ' + n + ': ') + tx(c.t) }), extra ? el('span', { text: extra }) : null]); }
function days() { var d = Math.round((at(K.weeks[R.exam[ex].w - 1].d) - at(new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Taipei' }).format(now))) / 864e5); return d > 1 ? T('還有 ' + d + ' 天。', d + ' days to go.') : d === 1 ? T('就是明天。', 'It is tomorrow.') : d === 0 ? T('就是今天，加油。', 'It is today. Good luck.') : ''; }
function date() { return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-TW' : 'en-GB', { timeZone: 'Asia/Taipei', month: lang === 'zh' ? 'numeric' : 'long', day: 'numeric', weekday: lang === 'zh' ? 'short' : 'long' }).format(at(K.weeks[R.exam[ex].w - 1].d)); }

/* ---------- frame ---------- */
var app = document.getElementById('app'), bar = el('header', { class: 'bar' }), main = el('main', { class: 'tp rv', id: 'main' }), top = el('div'), body = el('div', { class: 'bd' }); app.append(bar, main); main.append(top, body);
function link() { var u = new URL(location.href); u.searchParams.set('lang', lang); u.searchParams.set('exam', ex); u.hash = tab === 'points' ? '' : tab; history.replaceState(null, '', u); }
function setLang(l) { if (l === lang) return; lang = l; store.set('lang', l); link(); draw(); }
function setTab(t) { if (t === tab) return; tab = t; link(); draw(); up(true); }
window.addEventListener('hashchange', function () { var h = hash(); if (h !== tab) { tab = h; draw(); } });
function file(k) { return P[k] ? '../handouts/' + k + '.pdf?v=' + P[k][2] : '../handouts/' + k + '.pdf'; }
function size(k) { var m = P[k] && P[k][1].toFixed(1) + '\u00a0MB'; return m ? T('，' + P[k][0] + ' 頁，', ', ' + P[k][0] + ' pages, ') + m : ''; }
function seg(list, v, f, label) { return el('div', { class: 'seg2', role: 'group', 'aria-label': label }, list.map(function (x) { return el('button', { type: 'button', 'aria-pressed': String(v === x[0]), text: x[1], onclick: function () { f(x[0]); draw(); } }); })); }
function draw() {
  var f0 = document.activeElement, sig = f0 && main.contains(f0) ? f0.tagName + f0.className + f0.textContent.replace(/\d+$/, '') : '';
  var E = R.exam[ex], c0 = E.ch[0], c1 = E.ch[E.ch.length - 1], A = every(), ok = A.filter(function (p) { return mark[p.k] === 1; }).length, no = A.filter(function (p) { return mark[p.k] === 2; }).length, pdf = ex === 'mid' ? 'midterm' : 'final';
  document.title = tx(E.t) + ' | ' + tx(K.title); document.documentElement.lang = lang === 'zh' ? 'zh-Hant-TW' : 'en';
  bar.replaceChildren(el('a', { class: 'home', href: '../?lang=' + lang, text: tx(K.title) }), el('span', { class: 'chn', style: 'display:flex;align-items:center', text: T('考前複習', 'Exam review') }),
    el('div', { class: 'tools' }, [el('div', { class: 'lang', role: 'group', 'aria-label': '語言 Language' }, [el('button', { 'aria-pressed': String(lang === 'zh'), lang: 'zh-Hant', text: '中文', onclick: function () { setLang('zh'); } }), el('button', { 'aria-pressed': String(lang === 'en'), lang: 'en', text: 'EN', onclick: function () { setLang('en'); } })])]));
  top.replaceChildren(
    el('div', { class: 'hd' }, [el('h1', { text: tx(E.t) }), seg([['mid', T('期中考', 'Midterm')], ['final', T('期末考', 'Final')]], ex, function (v) { if (v !== ex) { ex = v; ch = 0; exam = null; link(); } }, T('選考試', 'Choose the exam'))]),
    el('p', { class: 'lead', text: T(date() + '考第 ' + c0 + ' 到 ' + c1 + ' 章。' + days() + '先看重點，再練計算，最後做模擬測驗。', 'The exam on ' + date() + ' covers Chapters ' + c0 + ' to ' + c1 + '. ' + days() + ' Start with the key points, practice the calculations, and finish with the mock test.') }),
    el('div', { class: 'band2', 'aria-hidden': 'true' }, E.ch.map(function (n) { return el('div', { style: col(n) + ';flex:' + R[n].pts.length }, [el('div', {}, points(n).map(function (p) { return el('i', { class: mark[p.k] === 1 ? 'ok' : mark[p.k] === 2 ? 'no' : '', title: p.id + ' ' + tx(NAME[p.id]), onclick: function () { jump(p); } }); })), el('b', { text: n })]); })),
    el('p', { class: 'cnt' }, [T('每條線是一個重點，會了就亮。共 ' + A.length + ' 個，會了 ', 'Each line is a key point and lights up once you know it. ' + A.length + ' in all. Known: '), el('b', { text: String(ok) }), T('，還不熟 ', '. Not yet: '), el('b', { text: String(no) }), T('。', '.')]),
    el('div', { class: 'acts2' }, [el('a', { class: 'pri', href: file(pdf), download: T('光電科技導論-' + tx(E.t) + '講義.pdf', 'Electro-optics-' + (ex === 'mid' ? 'midterm' : 'final') + '-review.pdf'), text: T('下載複習講義 PDF', 'Review handout (PDF)') }), el('a', { class: 'sec', href: '../terms/?ch=' + ex + '&lang=' + lang, text: T('考我專有名詞', 'Test my key terms') }), el('span', { class: 'note', text: T('講義中英對照', 'The handout has Chinese and English') + size(pdf) + T('。', '.') })]),
    el('nav', { class: 'tabs', 'aria-label': T('複習項目', 'Parts of the review') }, TAB.map(function (t) { return el('a', { href: '#' + t[0], 'aria-current': tab === t[0] ? 'page' : null, text: T(t[1], t[2]), onclick: function (e) { e.preventDefault(); setTab(t[0]); } }); })));
  var cur = top.querySelector('.tabs [aria-current]'), tb = cur.parentNode; tb.scrollLeft = cur.offsetLeft - (tb.clientWidth - cur.offsetWidth) / 2;
  ({ points: drawPoints, formulas: drawFormulas, mix: drawMix, calc: drawCalc, test: drawTest })[tab]();
  if (sig && !main.contains(document.activeElement)) { var f1 = [].filter.call(main.querySelectorAll('button,a,input'), function (x) { return x.tagName + x.className + x.textContent.replace(/\d+$/, '') === sig; })[0]; if (f1) f1.focus({ preventScroll: true }); }
}
function pick() {
  return el('div', { class: 'chs', role: 'group', 'aria-label': T('選章', 'Choose a chapter') }, [el('button', { type: 'button', 'aria-pressed': String(!ch), text: T('全部', 'All'), onclick: function () { ch = 0; draw(); } })].concat(R.exam[ex].ch.map(function (n) { return el('button', { type: 'button', style: col(n), 'aria-pressed': String(ch === n), 'aria-label': T('第 ' + n + ' 章 ', 'Chapter ' + n + ' ') + tx(K.ch[n - 1].t), title: tx(K.ch[n - 1].t), text: String(n), onclick: function () { ch = n; draw(); } }); })));
}
function put(kids) { body.replaceChildren.apply(body, kids.filter(Boolean)); }
function jump(p) { ch = 0; show = 0; tab = 'points'; link(); draw(); var x = document.getElementById('p' + p.k); if (x) { x.querySelector('button').click(); x.scrollIntoView({ block: 'center' }); } }

/* ---------- key points: answer first, then look, then say honestly whether you knew it ---------- */
function drawPoints() {
  var A = every(), cnt = function (v) { return A.filter(function (p) { return (!ch || p.ch === ch) && (v === 1 ? !mark[p.k] : mark[p.k] === 2); }).length; }, any = 0;
  put([el('div', { class: 'flt' }, [pick(), el('div', { class: 'ops' }, [seg([[0, T('全部', 'All')], [1, T('還沒勾 ', 'Not marked ') + cnt(1)], [2, T('還不熟 ', 'Not yet ') + cnt(2)]], show, function (v) { show = v; }, T('篩選', 'Filter')), el('label', { class: 'ck' }, [el('input', { type: 'checkbox', checked: all, onchange: function () { all = this.checked; draw(); } }), T('直接顯示答案', 'Show all answers')])]), el('p', { class: 'note', text: T('先自己答，再看答案，然後老實勾。記錄只存在這台裝置。', 'Answer first, then look, then mark it honestly. Your marks stay on this device.') })])]
    .concat(chapters().map(function (n) {
      var L = points(n), V = L.filter(function (p) { return show === 0 || (show === 1 ? !mark[p.k] : mark[p.k] === 2); }); any += V.length;
      return V.length ? el('section', { class: 'sc', style: col(n) }, [head(n, T('會了 ', 'Known ') + L.filter(function (p) { return mark[p.k] === 1; }).length + ' / ' + L.length), el('ul', { class: 'pts' }, V.map(point))]) : null;
    })));
  if (!any) body.append(el('p', { class: 'none', text: show === 2 ? T('沒有勾「還不熟」的重點。', 'Nothing is marked "not yet".') : T('全部勾過了。', 'Everything is marked.') }));
}
function point(p) {
  var li = el('li', { id: 'p' + p.k, class: mark[p.k] === 1 ? 'ok' : mark[p.k] === 2 ? 'no' : '' }), an = el('div', { class: 'an', hidden: !all }, [two(p.a[0], p.a[1])]);
  var set = function (v) { mark[p.k] = mark[p.k] === v ? 0 : v; if (!mark[p.k]) delete mark[p.k]; store.set('rv', mark); var nx = li.nextElementSibling || (li.closest('section').nextElementSibling || document.createElement('i')).querySelector('li'), id = nx && nx.id, y = li.getBoundingClientRect().top; draw(); var same = document.getElementById(li.id), to = (id && document.getElementById(id)) || same; if (same) window.scrollBy({ top: same.getBoundingClientRect().top - y, behavior: 'instant' }); if (to) to.querySelector('button').focus({ preventScroll: true }); };
  var qb = el('button', { type: 'button', class: 'qn', 'aria-expanded': String(all), onclick: function () { an.hidden = !an.hidden; qb.setAttribute('aria-expanded', String(!an.hidden)); } }, [el('b', { class: 'id', text: p.id }), two(p.q[0], p.q[1]), el('span', { class: 'st', text: mark[p.k] === 1 ? T('會了', 'Known') : mark[p.k] === 2 ? T('還不熟', 'Not yet') : T('看答案', 'Answer') })]);
  an.append(el('div', { class: 'mk' }, [el('button', { type: 'button', class: 'y', 'aria-pressed': String(mark[p.k] === 1), text: T('會了', 'I know this'), onclick: function () { set(1); } }), el('button', { type: 'button', class: 'n', 'aria-pressed': String(mark[p.k] === 2), text: T('還不熟', 'Not yet'), onclick: function () { set(2); } }), see(p.id)]));
  li.append(qb, an); return li;
}

/* ---------- formulas ---------- */
function drawFormulas() {
  put([el('div', { class: 'flt' }, [pick(), el('div', { class: 'ops' }, [el('label', { class: 'ck' }, [el('input', { type: 'checkbox', checked: hide, onchange: function () { hide = this.checked; draw(); } }), T('遮住公式，先自己寫寫看', 'Hide the formulas and write them yourself first')])])])]
    .concat(chapters().map(function (n) {
      return el('section', { class: 'sc', style: col(n) }, [head(n), el('ul', { class: 'fm' + (hide ? ' hid' : '') }, D[n].f.map(function (f) { var li = el('li', {}, [el('div', { class: 'eq', html: tex(f[0]) }), two(f[1], f[2])]), c = li.firstChild; if (hide) { c.setAttribute('role', 'button'); c.tabIndex = 0; c.setAttribute('aria-label', T('翻開公式', 'Show the formula')); c.onclick = function () { li.classList.add('open'); }; c.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); li.classList.add('open'); } }; } return li; }))]);
    })));
}

/* ---------- easily confused: pairs, then right or wrong ---------- */
function drawMix() {
  put([el('div', { class: 'flt' }, [pick()])].concat(chapters().map(function (n) {
    return el('section', { class: 'sc', style: col(n) }, [head(n),
      el('ul', { class: 'mx' }, R[n].mix.map(function (m) { var nm = function (x) { return el('span', { class: 'nm' }, [el('b', { lang: lang === 'zh' ? 'zh-Hant' : 'en', html: tx(x) }), x[0] === x[1] ? null : el('span', { lang: lang === 'zh' ? 'en' : 'zh-Hant', html: x[lang === 'zh' ? 1 : 0] })]); }; return el('li', {}, [el('p', { class: 'vs' }, [nm(m[1]), el('i', { text: '/' }), nm(m[2])]), two(m[3], m[4]), see(m[0])]); })),
      el('h3', { text: T('對還是錯？', 'True or false?') }), el('ul', { class: 'tf' }, R[n].tf.map(truth))]);
  })));
}
function truth(t) {
  var li = el('li'), b = [1, 0].map(function (v) { return el('button', { type: 'button', text: v ? '對 True' : '錯 False', onclick: function () { done(v); } }); });
  function done(v) { b.forEach(function (x, i) { x.disabled = true; x.className = (i === 0 ? 1 : 0) === t[3] ? 'ok' : (i === 0 ? 1 : 0) === v ? 'no' : 'off'; }); li.append(el('div', { class: 'qa', role: 'status' }, [el('p', {}, [el('b', { class: v === t[3] ? 'good' : 'bad', text: v === t[3] ? T('答對了。', 'Correct.') : T('再想一下。', 'Not quite.') })]), two(t[4], t[5]), see(t[0])])); }
  li.append(two(t[1], t[2], 'qs2'), el('div', { class: 'tfb' }, b)); return li;
}

/* ---------- calculations: new numbers every time ---------- */
function num(s) { s = String(s).replace(/[０-９．]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 65248); }).replace(/[−－–]/g, '-').replace(/[,，\s]/g, '').replace(/[×x*]10\^?\(?([-+]?\d+)\)?/i, 'e$1'); var m = /^[-+]?(\d+\.?\d*|\.\d+)(e[-+]?\d+)?/i.exec(s); return m ? +m[0] : NaN; }
function drawCalc() {
  put([el('div', { class: 'flt' }, [pick(), el('p', { class: 'note', text: T('先寫出公式，再代數字。答案差 3% 以內都算對。每次換一組數字，練到不看解法也會。', 'Write the formula first, then put in the numbers. Anything within 3% counts. Draw new numbers until you can do it without looking.') })])]
    .concat(chapters().map(function (n) { return el('section', { class: 'sc', style: col(n) }, [head(n), el('ul', { class: 'cl' }, R[n].calc.map(function (c, i) { var li = el('li'); calc(li, c, n + '-' + i); return li; }))]); })));
}
function calc(li, c, k, fresh) {
  var old = work[k], p = (!fresh && old) || R.draw(c), z = 0; while (fresh && old && p.q[0] === old.q[0] && z++ < 30) p = R.draw(c); work[k] = p; var inp = el('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-label': T('你的答案', 'Your answer'), onkeydown: function (e) { if (e.key === 'Enter') check(); } }), out = el('div', { class: 'qa', role: 'status' });
  function way() { return [el('p', { class: 'how', html: p.how }), see(c.s)]; }
  function check() { var x = num(inp.value); if (isNaN(x)) { out.replaceChildren(el('p', { text: T('先輸入數字。', 'Type a number first.') })); inp.focus(); return; } var ok = R.ok(p, x); out.replaceChildren.apply(out, [el('p', {}, [el('b', { class: ok ? 'good' : 'bad', text: ok ? T('答對了。', 'Correct.') : T('不對。答案是 ', 'Not quite. The answer is ') + tx(p.text) + T('。', '.') })])].concat(way())); }
  li.replaceChildren(el('b', { class: 'id', text: c.s }), el('div', {}, [two(p.q[0], p.q[1], 'qs2'), el('div', { class: 'ip' }, [inp, p.u[0] ? el('span', { text: tx(p.u) }) : null, el('button', { type: 'button', class: 'pri', text: T('對答案', 'Check'), onclick: check }), el('button', { type: 'button', class: 'lk', text: T('看解法', 'Show the solution'), onclick: function () { out.replaceChildren.apply(out, way()); } }), el('button', { type: 'button', class: 'lk', text: T('換一組數字', 'New numbers'), onclick: function () { calc(li, c, k, true); } })]), out]));
}

/* ---------- mock test ---------- */
var LEN = { mid: [[2, ['q', 'c']], [5, ['q', 'q', 't', 'c', 'c']]], final: [[1, ['?']], [3, ['q', 't', 'c']]] };
function mix(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
/* same order of choices as on the chapter pages */
function places(id, o, a) {
  var n = o.length, s = o.map(function (x, i) { return i; }), plain = o.map(function (x) { return x[0].replace(/<[^>]+>/g, ''); });
  if (plain.filter(function (x) { return /^[約第−+\-]*\s*[\d.]/.test(x); }).length > 1 || /^(以上|都不)/.test(plain[n - 1])) return s;
  return mix(s);
}
function start(len) {
  var seen = store.get('rs', {}), L = [], least = function (list, n, name) { return mix(list.map(function (x, i) { return { x: x, k: name + i, s: seen[name + i] || 0 }; })).sort(function (a, b) { return a.s - b.s; }).slice(0, n); }, kinds = mix(['q', 'c', 't', 'q', 'c', 'q', 'c']);
  R.exam[ex].ch.forEach(function (n, i) {
    var w = LEN[ex][len][1].map(function (x) { return x === '?' ? kinds[i] : x; }), c = function (x) { return w.filter(function (y) { return y === x; }).length; };
    least(D[n].q, c('q'), 'q' + n + '.').forEach(function (z) { var x = z.x; seen[z.k] = z.s + 1; L.push({ t: 'q', ch: n, id: x[0], q: x[1], o: x[2], at: places(x[0], x[2], x[3]), a: x[3], w: x[4], v: null }); });
    least(R[n].tf, c('t'), 't' + n + '.').forEach(function (z) { var x = z.x; seen[z.k] = z.s + 1; L.push({ t: 't', ch: n, id: x[0], q: [x[1], x[2]], a: x[3], w: [x[4], x[5]], v: null }); });
    least(R[n].calc, c('c'), 'c' + n + '.').forEach(function (z) { var x = z.x, p = R.draw(x); seen[z.k] = z.s + 1; L.push({ t: 'c', ch: n, id: x.s, q: p.q, p: p, v: '' }); });
  });
  store.set('rs', seen); exam = { L: L, len: len, done: false }; draw(); up();
}
/* to the start of the part below the tabs (the tab row itself sticks to the top of the window) */
function up(only) { var y = body.getBoundingClientRect().top - main.querySelector('.tabs').offsetHeight; if (!only || y < 0) window.scrollBy({ top: y, behavior: 'instant' }); }
function right(x) { return x.t === 'c' ? R.ok(x.p, num(x.v)) : x.v === x.a; }
function blank(x) { return x.v === null || x.v === ''; }
function drawTest() {
  var past = store.get('rt', {})[ex] || [];
  if (!exam) {
    put([el('p', { class: 'note tn', text: T('題目每次不同，寫完一次看結果。這些題目是為這個網站寫的，不是考古題。考試的題型和配分以老師公布的為準。', 'The questions change every time, and you see the result at the end. They were written for this site and are not past exam questions. Your teacher announces the real format.') }),
      el('div', { class: 'acts2' }, LEN[ex].map(function (x, i) { var n = x[0] * R.exam[ex].ch.length; return el('button', { type: 'button', class: i ? 'pri' : 'sec', text: T((i ? '完整版 ' : '短版 ') + n + ' 題', (i ? 'Full test, ' : 'Short test, ') + n + ' questions'), onclick: function () { start(i); } }); }).reverse()),
      past.length ? el('div', { class: 'his' }, [el('h3', { text: T('之前的成績', 'Earlier results') }), el('ul', {}, past.slice().reverse().map(function (r) { return el('li', {}, [el('span', { text: new Intl.DateTimeFormat(lang === 'zh' ? 'zh-TW' : 'en-GB', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false }).format(r[0]) }), el('b', { text: T('答對 ' + r[1] + ' / ' + r[2], r[1] + ' of ' + r[2]) })]); }))]) : null]); return;
  }
  var L = exam.L, ok = L.filter(right).length, left = function () { return L.filter(blank).length; }, foot = el('p', { class: 'lf' }), tell = function () { var n = left(); foot.textContent = n ? T('還有 ' + n + ' 題沒寫。', n + ' not answered yet.') : T('都寫完了。', 'All answered.'); };
  var kids = [];
  if (exam.done) {
    var by = R.exam[ex].ch.map(function (n) { var a = L.filter(function (x) { return x.ch === n; }); return [n, a.filter(right).length, a.length]; }), bad = []; L.forEach(function (x) { if (!right(x) && bad.indexOf(x.id) < 0) bad.push(x.id); });
    kids.push(el('div', { class: 'res', role: 'status' }, [el('h2', { class: 'sc0', text: T('答對 ' + ok + ' / ' + L.length + ' 題', ok + ' of ' + L.length + ' correct') }),
      el('ul', { class: 'by' }, by.map(function (b) { return el('li', { style: col(b[0]) }, [el('span', { text: T('第 ' + b[0] + ' 章', 'Chapter ' + b[0]) }), el('i', {}, [el('u', { style: 'width:' + 100 * b[1] / b[2] + '%' })]), el('b', { text: b[1] + ' / ' + b[2] })]); })),
      bad.length ? el('h3', { text: T('先複習這幾段', 'Review these slices first') }) : el('p', { text: T('全部答對。再做一份，題目會不一樣。', 'All correct. Take another one. The questions will be different.') }), bad.length ? el('ul', { class: 'bad2' }, bad.sort(function (a, b) { var x = a.split('.'), y = b.split('.'); return x[0] - y[0] || x[1] - y[1]; }).map(function (id) { var a = see(id); a.textContent = id + ' ' + tx(NAME[id]); return el('li', {}, [a]); })) : null,
      bad.length ? el('p', { class: 'note', text: T('這幾段的重點已經改成「還不熟」。', 'The key points of these slices are now marked "not yet".') }) : null,
      el('div', { class: 'acts2' }, [el('button', { type: 'button', class: 'pri', text: T('再做一份新的', 'Take a new test'), onclick: function () { start(exam.len); } }), el('button', { type: 'button', class: 'sec', text: T('結束', 'Finish'), onclick: function () { exam = null; draw(); } })])]));
  }
  kids.push(el('ol', { class: 'ex' + (exam.done ? ' dn' : '') }, L.map(function (x, i) { return ask(x, i, tell); })));
  if (!exam.done) { tell(); kids.push(el('div', { class: 'acts2 sub2' }, [el('button', { type: 'button', class: 'pri', text: T('交卷看結果', 'Hand in and see the result'), onclick: hand }), foot, el('button', { type: 'button', class: 'lk', text: T('不做了', 'Stop'), onclick: function () { exam = null; draw(); up(); } })])); }
  put(kids);
}
function hand() {
  var L = exam.L, n = L.filter(blank).length, all = store.get('rt', {}); if (n && !window.confirm(T('還有 ' + n + ' 題沒寫，要交卷嗎？', n + ' questions are not answered. Hand in anyway?'))) return;
  exam.done = true; (all[ex] = all[ex] || []).push([Date.now(), L.filter(right).length, L.length]); all[ex] = all[ex].slice(-5); store.set('rt', all);
  var bad = {}; L.forEach(function (x) { if (!right(x)) bad[x.id] = 1; }); every().forEach(function (p) { if (bad[p.id]) mark[p.k] = 2; }); store.set('rv', mark); draw(); up();
}
function ask(x, i, tell) {
  var dn = exam.done, r = dn && right(x), li = el('li', { class: dn ? (r ? 'ok' : 'no') : '', style: col(x.ch) }), box = el('div'), name = 'x' + i;
  box.append(two(x.q[0], x.q[1], 'qs2'));
  if (x.t === 'c') { var inp = el('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', value: x.v, disabled: dn, 'aria-label': T('你的答案', 'Your answer'), oninput: function () { x.v = this.value.trim(); tell(); } }); box.append(el('div', { class: 'ip' }, [inp, x.p.u[0] ? el('span', { text: tx(x.p.u) }) : null])); }
  else {
    var opts = x.t === 't' ? [[1, ['對', 'True']], [0, ['錯', 'False']]] : x.at.map(function (k) { return [k, x.o[k]]; });
    box.append(el('div', { class: 'op2' + (x.t === 't' ? ' tf2' : '') }, opts.map(function (o) { var c = dn ? (o[0] === x.a ? 'ok' : o[0] === x.v ? 'no' : 'off') : '', same = o[1][0] === o[1][1], a = el('span', { lang: lang === 'zh' ? 'zh-Hant' : 'en', html: tx(o[1]) }), b = same ? null : el('small', { lang: lang === 'zh' ? 'en' : 'zh-Hant', html: o[1][lang === 'zh' ? 1 : 0] }); return el('label', { class: c }, [el('input', { type: 'radio', name: name, checked: x.v === o[0], disabled: dn, onchange: function () { x.v = o[0]; tell(); } }), el('span', {}, [a, b])]); })));
  }
  if (dn) box.append(el('div', { class: 'qa' }, [el('p', {}, [el('b', { class: r ? 'good' : 'bad', text: r ? T('答對了。', 'Correct.') : blank(x) ? T('沒有作答。', 'Not answered.') : T('答錯了。', 'Not correct.') }), x.t === 'c' && !r ? T(' 答案是 ' + x.p.text[0] + '。', ' The answer is ' + x.p.text[1] + '.') : '']), x.t === 'c' ? el('p', { class: 'how', html: x.p.how }) : two(x.w[0], x.w[1]), see(x.id)]));
  li.append(el('b', { class: 'id', text: String(i + 1) }), box); return li;
}
draw(); window.EOREVIEW = { state: function () { return { ex: ex, tab: tab, mark: mark, exam: exam, work: work }; }, start: start, num: num };
})();
