/* Books and links page: every chapter in three stages, reading guides, later courses, list of books. Data: refs.js, refs-read.js */
(function () {
'use strict';
var K = window.COURSE, D = window.REFS, ART = window.ARTS, q = new URLSearchParams(location.search), NAME = {};
Object.keys(window.SLICES).forEach(function (n) { window.SLICES[n].forEach(function (s) { NAME[s[0]] = [s[1], s[2]]; }); });
var store = { get: function (k, d) { try { var v = localStorage.getItem('eo.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set: function (k, v) { try { localStorage.setItem('eo.' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } } };
var lang = q.get('lang') || store.get('lang', /^zh/i.test(navigator.language || 'zh') ? 'zh' : 'en'); if (lang !== 'en') lang = 'zh';
var T = function (a, b) { return lang === 'zh' ? a : b; }, tx = function (p) { return Array.isArray(p) ? p[lang === 'zh' ? 0 : 1] : p; }, pg = function (s) { return lang === 'zh' ? s : s.replace(/、/g, ', '); };
function el(t, a, kids) { var e = document.createElement(t); a = a || {}; Object.keys(a).forEach(function (k) { if (k === 'text') e.textContent = a[k]; else if (k === 'html') e.innerHTML = a[k]; else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), a[k]); else if (a[k] != null && a[k] !== false) e.setAttribute(k, a[k] === true ? '' : a[k]); }); (kids || []).forEach(function (k) { if (k) e.appendChild(typeof k === 'string' ? document.createTextNode(k) : k); }); return e; }
function num(v, a, b, d) { v = parseInt(v, 10); return v >= a && v <= b ? v : d; }
/* ch: 0 all chapters, 1 to 11. st: -1 all stages, 0 to 2. kind: '' all */
var wide = matchMedia('(min-width:1000px)'), ch = num(q.get('ch'), 1, K.ch.length, 0), st = num(q.get('st'), -1, 2, num(store.get('rs', null), -1, 2, wide.matches ? -1 : 0)), kind = '', opened = {};
var I = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + d + '</svg>'; }, KIND = {
  v: [['影片', 'Videos'], I('<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>')], r: [['閱讀', 'Reading'], I('<path d="M6 3.5h8.5L19 8v12.5H6z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9 11h7M9 14h7M9 17h4.5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>')],
  p: [['動手玩', 'Try it'], I('<path d="M4 8h9M19 8h1M4 16h2M12 16h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="16" cy="8" r="2.6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="9" cy="16" r="2.6" fill="none" stroke="currentColor" stroke-width="2"/>')], d: [['資料庫和地圖', 'Databases and maps'], I('<path d="M4 20V4M4 20h16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M7.5 15.5l4-4.5 3 2.5 4.5-6" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')],
  b: [['書', 'Books'], I('<path d="M5 5.2C7.2 4 9.8 4 12 5.5v14c-2.2-1.5-4.8-1.5-7-.3zM19 5.2C16.8 4 14.2 4 12 5.5v14c2.2-1.5 4.8-1.5 7-.3z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/>')] };

/* ---------- frame ---------- */
var app = document.getElementById('app'), bar = el('header', { class: 'bar' }), main = el('main', { class: 'tp rf', id: 'main' }); app.append(bar, main);
function link() { var u = new URL(location.href); u.searchParams.set('lang', lang); if (ch) u.searchParams.set('ch', ch); else u.searchParams.delete('ch'); u.searchParams.delete('st'); history.replaceState(null, '', u); }
function setLang(l) { if (l === lang) return; lang = l; store.set('lang', l); link(); draw(); }
function buildBar() {
  document.title = T('參考資料', 'Books and links') + ' | ' + tx(K.title); document.documentElement.lang = lang === 'zh' ? 'zh-Hant-TW' : 'en';
  bar.replaceChildren(el('a', { class: 'home', href: '../?lang=' + lang, text: tx(K.title) }), el('span', { class: 'chn', style: 'display:flex;align-items:center', text: T('參考資料', 'Books and links') }),
    el('div', { class: 'tools' }, [el('div', { class: 'lang', role: 'group', 'aria-label': '語言 Language' }, [el('button', { 'aria-pressed': String(lang === 'zh'), lang: 'zh-Hant', text: '中文', onclick: function () { setLang('zh'); } }), el('button', { 'aria-pressed': String(lang === 'en'), lang: 'en', text: 'EN', onclick: function () { setLang('en'); } })])]));
}
function sliceLinks(s) { /* '1.3, 1.9' or a range: each number that is a slice becomes a link */
  return s.split(/([\d.]+)/).map(function (p) { return NAME[p] ? el('a', { class: 'sn', href: '../' + K.ch[+p.split('.')[0] - 1].d + '/?lang=' + lang + '#' + p, title: tx(NAME[p]), text: p }) : p; });
}
function isIn(u) { return u.charAt(0) === '#'; }
function go(id, quiet) { /* quiet: when the page opens at an address with #, do not move the focus */
  var d = document.getElementById(id); if (!d) return; if (d.tagName === 'DETAILS') { d.open = true; opened[id] = 1; } d.scrollIntoView({ block: 'start', behavior: 'instant' }); var f = d.querySelector('summary') || d; if (!quiet) { if (!f.hasAttribute('tabindex') && f.tagName !== 'SUMMARY') f.setAttribute('tabindex', '-1'); f.focus({ preventScroll: true }); } history.replaceState(null, '', '#' + id); }

/* ---------- the list ---------- */
function more(m) { return el('a', { href: m[1], target: '_blank', rel: 'noopener', text: tx(m[0]) }); }
function hms(s) { var h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return (h ? h + ':' + ('0' + m).slice(-2) : m) + ':' + ('0' + s % 60).slice(-2); }
function cuts(u) { /* the parts of a long video with their times, from course.js */
  var m = /[?&]v=([\w-]{11})/.exec(u), c = m && K.cut[m[1]]; if (!c) return null;
  return el('details', { class: 'cuts' }, [el('summary', { text: T('分段時間，共 ' + c.length + ' 段', c.length + ' parts with their times') }), el('ol', {}, c.map(function (x) { return el('li', {}, [el('a', { href: u + '&t=' + x[0] + 's', target: '_blank', rel: 'noopener' }, [el('b', { text: hms(x[0]) }), el('span', { text: T(x[1], x[2]) })])].concat(x[3] ? [el('small', {}, [T('片段 ', 'Slice ')].concat(sliceLinks(x[3])))] : [])); }))]);
}
function row(i) {
  var u = tx(i[3]), inn = isIn(u), a = el('a', inn ? { class: 't', href: u, text: tx(i[4]), onclick: function (e) { e.preventDefault(); go(u.slice(1)); } } : { class: 't', href: u, target: '_blank', rel: 'noopener', text: tx(i[4]) });
  return el('li', {}, [el('span', { class: 'ic k' + i[2], title: tx(KIND[i[2]][0]), html: KIND[i[2]][1] }), el('div', {}, [a, el('p', { class: 'mt' }, [el('span', { class: 'vh', text: tx(KIND[i[2]][0]) + T('，', ', ') }), tx(i[5])].concat(i[6] ? [T('　', /[,\u2013]/.test(i[6]) ? '. Slices ' : '. Slice '), T('片段 ', '')].concat(sliceLinks(i[6])) : [])), i[7] ? el('p', { class: 'nt', text: tx(i[7]) }) : null, i[8] ? el('p', { class: 'mo' }, i[8].map(more)) : null, inn ? null : cuts(u)])]);
}
function bookRow(b, n) {
  var m = b[7][n], f = b[0] === 'fop';
  return el('li', {}, [el('span', { class: 'ic kb', title: tx(KIND.b[0]), html: KIND.b[1] }), el('div', {}, [f ? el('a', { class: 't', href: 'https://doi.org/10.1117/3.784938.ch' + n, target: '_blank', rel: 'noopener', text: b[2] + T('，', ', ') + m }) : el('a', { class: 't', href: '#b-' + b[0], text: b[2] + (m === '*' ? '' : T('，第 ' + m + ' 章', ', Ch. ' + pg(m))), onclick: function (e) { e.preventDefault(); go('b-' + b[0]); } }),
    el('p', { class: 'mt' }, [el('span', { class: 'vh', text: tx(KIND.b[0]) + T('，', ', ') }), f ? T('主要用書，免費 PDF', 'Main textbook, free PDF') : who(b) + (b[6] ? T('，免費', ', free') : '')])])]);
}
function column(n, s) { /* everything for one chapter and one stage, or null */
  var A = D.items.filter(function (i) { return i[0].indexOf(n) >= 0 && i[1] === s && (!kind || i[2] === kind); }).map(row), B = n && (!kind || kind === 'b') ? D.books.filter(function (b) { return b[1] === s && b[7][n]; }).map(function (b) { return bookRow(b, n); }) : [];
  if (!kind || kind !== 'b') { /* the main textbook first, then links, then the other books */ if (n && s === 0 && n < 11 && B.length) A.unshift(B.shift()); }
  if (!ch && !kind && B.length > 1) B = [el('li', { class: 'bf' }, [el('span', { class: 'ic', 'aria-hidden': 'true', html: KIND.b[1] }), el('details', {}, [el('summary', { text: T('參考書 ' + B.length + ' 本', B.length + ' books') }), el('ul', {}, B)])])]; /* all chapters at once: books folded, to keep the page short */
  return A.concat(B);
}
var box = el('div', { class: 'ls3' });
function list() {
  var P = (ch ? [ch] : [0].concat(K.ch.map(function (c) { return c.n; }))), S = st < 0 ? [0, 1, 2] : [st]; box.className = 'ls3' + (st < 0 ? ' all' : ' one');
  var out = P.map(function (n) {
    var C = S.map(function (s) { return column(n, s); }); if (!C.some(function (c) { return c.length; })) return null; var c = n ? K.ch[n - 1] : null;
    return el('section', { class: 'cs', style: '--c:' + (c ? c.c : '#9fb5cb') }, [el('h2', {}, [c ? el('a', { href: '../' + c.d + '/?lang=' + lang, text: T('第 ' + n + ' 章　', 'Chapter ' + n + ': ') + tx(c.t) }) : el('span', { text: T('整門課都用得到', 'For the whole course') })]),
      el('div', { class: 'cols' }, S.map(function (s, k) { return el('div', { class: 's' + s }, [el('h3', { text: tx(D.stage[s]) }), C[k].length ? el('ul', {}, C[k]) : el('p', { class: 'no', text: kind ? T('沒有這一類。', 'None of this kind.') : T('先看別的階段。', 'See the other stages.') })]); }))]);
  }).filter(Boolean);
  box.replaceChildren.apply(box, out.length ? out : [el('p', { class: 'none', text: T('這個條件沒有資料。換一章，或按「全部」。', 'Nothing matches. Choose another chapter, or "All".') })]);
}

/* ---------- reading guides ---------- */
function guide(a) {
  var tbl = function (h, rows, cls) { return el('div', { class: 'tw' }, [el('table', { class: cls }, [el('thead', {}, [el('tr', {}, h.map(function (x) { return el('th', { scope: 'col', text: x }); }))]), el('tbody', {}, rows)])]); };
  var d = el('details', { class: 'ar', id: 'a-' + a.id, style: '--c:' + a.c, open: !!opened['a-' + a.id] }, [
    el('summary', {}, [el('b', { text: tx(a.t) }), el('span', { text: tx(D.stage[a.s]) })]),
    el('div', { class: 'in' }, [
      el('p', { class: 'mt', text: tx(a.cite) }), el('p', { text: tx(a.why) }), el('p', {}, [tx(a.get)]),
      el('p', { class: 'gt' }, a.link.map(function (l, i) { return el('a', { class: i ? 'sec' : 'pri', href: l[1], target: '_blank', rel: 'noopener', text: l[0] === 'TronClass' ? T('打開 TronClass', 'Open TronClass') : i ? T('正式版本（Science）', 'Official version (Science)') : T('下載全文 PDF', 'Download the full text (PDF)') }); }).concat([el('button', { type: 'button', class: 'sec', text: T('列印導讀，或存成 PDF', 'Print this guide or save it as PDF'), onclick: function () { var Q = [].slice.call(d.querySelectorAll('.qa2 details:not([open])')); Q.forEach(function (x) { x.open = true; }); document.body.setAttribute('data-print', a.id); print(); document.body.removeAttribute('data-print'); Q.forEach(function (x) { x.open = false; }); } })])),
      a.time ? el('div', {}, [el('h3', { text: T('半導體簡史', 'A short history of semiconductors') }), el('ol', { class: 'tl' }, a.time.map(function (t) { return el('li', {}, [el('b', { text: t[0] }), el('span', { text: tx(t[1]) })]); })), el('p', { class: 'mt' }, [T('年表的資料來源：', 'Sources of the timeline: ')].concat(a.src.reduce(function (r, s, i) { return r.concat(i ? [T('、', ', ')] : [], [el('a', { href: s[1], target: '_blank', rel: 'noopener', text: s[0] })]); }, []), [T('。', '.')]))]) : null,
      el('h3', { text: T('怎麼讀', 'How to read it') }), tbl([T('頁', 'Pages'), T('內容', 'What is there'), T('對應片段', 'Slices')], a.how.map(function (h) { return el('tr', {}, [el('th', { scope: 'row', text: h[0] }), el('td', { text: tx(h[2]) }), el('td', { class: 'sx' }, sliceLinks(h[1]))]); }), 'ht'),
      a.fix ? el('h3', { text: T('讀的時候要更正的地方', 'Corrections to make as you read') }) : null, a.fix ? el('ul', { class: 'fx2' }, a.fix.map(function (f) { return el('li', {}, [el('b', { text: T('第 ' + f[0] + ' 頁', 'Page ' + f[0]) }), el('span', { text: tx(f[1]) })]); })) : null,
      a.words ? el('h3', { text: a.words[0][2] ? T('同一個東西，不同的說法', 'Same thing, different words') : T('先認識這些字', 'Words to know first') }) : null,
      a.words ? (a.words[0][2] ? tbl([T('文章裡寫', 'In the report'), T('這門課說', 'In this course'), 'English'], a.words.map(function (w) { return el('tr', {}, [el('td', { lang: 'zh-Hant', text: w[0] }), el('td', { lang: 'zh-Hant', text: w[1] }), el('td', { lang: 'en', text: w[2] })]); })) : tbl(['English', T('中文', 'Chinese')], a.words.map(function (w) { return el('tr', {}, [el('td', { lang: 'en', text: w[0] }), el('td', { lang: 'zh-Hant', text: w[1] })]); }))) : null,
      el('h3', { text: T('讀完想一想', 'After reading') }), el('ol', { class: 'qa2' }, a.qa.map(function (x) { return el('li', {}, [el('p', { text: tx(x[0]) }), el('details', {}, [el('summary', { text: T('看答案', 'Show the answer') }), el('p', { text: tx(x[1]) })])]); }))])]);
  d.addEventListener('toggle', function () { opened['a-' + a.id] = d.open ? 1 : 0; }); return d;
}
function records() {
  var R = ART[2].rec, v = function (x) { return x ? x.toFixed(1) : '–'; };
  return el('div', { class: 'rec', id: 'rec' }, [el('h3', { text: T('效率紀錄怎麼變：2005、2016、2026', 'How the records moved: 2005, 2016, 2026') }), el('p', { class: 'mt', text: T('實驗室裡最好的一塊電池，單位是 %。', 'The best cell in the laboratory, in %.') }),
    el('div', { class: 'tw' }, [el('table', {}, [el('thead', {}, [el('tr', {}, [T('材料', 'Material'), '2005', '2016', '2026'].map(function (x) { return el('th', { scope: 'col', text: x }); }))]), el('tbody', {}, R.map(function (r) { return el('tr', {}, [el('th', { scope: 'row', text: tx(r[0]) }), el('td', { text: v(r[1]) }), el('td', { text: v(r[2]) }), el('td', { class: 'nw', text: v(r[3]) })]); }))])]),
    el('p', { class: 'mt' }, [T('2005 年 10 月和 2026 年 10 月的數字來自 ', 'Figures for October 2005 and October 2026: '), el('a', { href: 'https://www.nlr.gov/pv/cell-efficiency', target: '_blank', rel: 'noopener', text: T('美國 NLR 的紀錄圖和資料檔', 'the NLR chart and data file') }), T(' (DOE/NLR/Alliance)，2016 年的來自上面那篇 Science。11.7 用的是另一份紀錄表，收錄標準不同，所以 CZTSSe 的數字不一樣。', ' (DOE/NLR/Alliance). Figures for 2016: the Science article above. Slice 11.7 uses another list with different rules, so its number for CZTSSe is not the same.')])]);
}

/* ---------- later courses and the list of books ---------- */
/* authors first, as teachers say it: Hecht, Optics */
function auth(b) { return (lang === 'zh' ? b[3][0].split('，')[0] : b[3][1].replace(/,[^,]+,\s*\d{4}.*$/, '')).replace(/ \(.*?\)/, ''); }
function who(b) { return auth(b).replace(/\s*(著|主編|等)$/, '').replace(/, translated by.*$| and others$/, ''); }
function by(b) { return who(b) + T('，', ', '); }
function bookById(k) { return D.books.filter(function (b) { return b[0] === k; })[0]; }
/* a search in the NTOU library catalogue: the title without edition and subtitle, then the first author */
function lib(b) {
  var t = b[2].replace(/（[^）]*）$/, '').replace(/, \d+(st|nd|rd|th) ed\.$/, '').split(/[:：]/)[0], zh = /[\u4e00-\u9fff]/.test(t),
    a = zh ? b[3][0].split(/[，、]/)[0].replace(/\s*(著|主編|等)$/, '') : b[3][1].split(',')[0].replace(/ \(.*?\)/, '').split(' ').pop();
  if (b[8] !== undefined) a = b[8]; /* the author as the catalogue has it, or '' for none */
  return 'https://ntou.primo.exlibrisgroup.com/nde/search?vid=886NTOU_INST:NTOU&query=' + encodeURIComponent((t + ' ' + a).trim()) + '&tab=LibraryCatalog&search_scope=MyInstitution&lang=' + (lang === 'zh' ? 'zh-tw' : 'en');
}
function courses() {
  var last = ''; return el('section', { class: 'bl', id: 'next' }, [el('h2', { text: T('之後的課：書和線上課程', 'Later courses: books and online classes') }), el('p', { class: 'sub', text: T('修到那門課，或想先看一點，再回來找。最右邊是我們的哪幾章先打了底。用書每學期可能不同，以當時老師公布的為準。', 'Come back when you take the course, or look ahead. The last column shows which of our chapters prepare you. Books can change from year to year, so check the syllabus.') }),
    el('div', { class: 'tw' }, [el('table', { class: 'ct' }, [el('thead', {}, [el('tr', {}, [T('年級', 'Year'), T('課程或主題', 'Course or topic'), T('書', 'Books'), T('線上課程', 'Online'), T('相關的章', 'Our chapters')].map(function (x) { return el('th', { scope: 'col', text: x }); }))]), el('tbody', {}, D.courses.map(function (c) {
      var y = tx(c[0]), same = y === last; last = y;
      return el('tr', { class: same ? '' : 'ny' }, [el('th', { scope: 'row' }, [el('span', { class: same ? 'vh' : '', text: y })]), el('td', { text: tx(c[1]) }), el('td', {}, c[2].map(function (k) { var b = bookById(k); return el('a', { class: 'bkl', href: '#b-' + k, text: by(b) + b[2], onclick: function (e) { e.preventDefault(); go('b-' + k); } }); })), el('td', {}, c[4].map(function (o) { return el('p', { class: 'onl' }, [more([o[0], o[2]]), el('span', { text: tx(o[1]) })].concat((o[3] || []).map(more))); })), el('td', { class: 'sx' }, (c[3].length ? [el('span', { class: 'on', text: T('相關的章：', 'Our chapters: ') })] : []).concat(c[3].map(function (n) { return el('a', { class: 'sn', href: '../' + K.ch[n - 1].d + '/?lang=' + lang, title: tx(K.ch[n - 1].t), text: String(n) }); })))]); }))])])]);
}
function books() {
  return el('section', { class: 'bl', id: 'books' }, [el('h2', { text: T('書目', 'List of books') }), el('p', { class: 'sub', text: T('每本書後面都可以直接查海大圖書館，看有沒有、放在哪裡。圖書館的版次可能不同，章的編號也會不一樣。沒有的書，可以請圖書館採購，或透過館際合作借。這裡只列書目，不提供電子檔。', 'Each book has a link that searches the NTOU library, so you can see if it is there and where it is. The library may have another edition, with other chapter numbers. If it has none, ask the library to buy a copy or borrow one from another library. This page lists books only and has no files.') })].concat(D.stage.map(function (s, k) {
    return el('div', {}, [el('h3', { text: tx(s) }), el('ul', { class: 'bks' }, D.books.filter(function (b) { return b[1] === k; }).map(function (b) {
      return el('li', { id: 'b-' + b[0] }, [el('b', { text: b[2] }), el('span', { text: tx(b[3]).replace(/\.$/, '') + T('。', '. ') + (b[4] ? 'ISBN ' + b[4] + T('。', '. ') : '') + (b[5] ? T('海大圖書館 ', 'NTOU library ') + b[5] + T('。', '. ') : '') }), b[6] ? el('a', { href: b[6], target: '_blank', rel: 'noopener', text: T('免費下載', 'Free download') }) : null, el('a', { href: lib(b), target: '_blank', rel: 'noopener', text: T('查海大圖書館', 'Search the NTOU library') })]); }))]); })));
}

/* ---------- page ---------- */
function btn(on, t, f, o) { return el('button', Object.assign({ type: 'button', 'aria-pressed': String(on), text: t, onclick: f }, o || {})); }
function draw() {
  buildBar();
  var jump = function (id, t) { return el('a', { href: '#' + id, text: t, onclick: function (e) { e.preventDefault(); go(id); } }); };
  main.replaceChildren(
    el('h1', { text: T('參考資料', 'Books and links') }),
    el('p', { class: 'lead', text: T('這一頁可以從大一用到研究所。現在先看「大一」就夠了。另外兩個階段先知道有這些東西，等修到那門課，再回來用。', 'You can use this page from your first year to graduate school. For now, Year 1 is enough. The other two stages show you what exists, so you can come back when you take those courses.') }),
    el('p', { class: 'jp' }, [jump('read', T('三篇補充文章', 'Three extra articles')), jump('next', T('之後的課：書和線上課程', 'Later courses')), jump('books', T('書目', 'List of books'))]),
    el('div', { class: 'flt' }, [
      el('div', { class: 'seg2 sg', role: 'group', 'aria-label': T('選階段', 'Choose a stage') }, [btn(st < 0, T('全部', 'All'), function () { st = -1; store.set('rs', st); draw(); })].concat(D.stage.map(function (s, k) { return btn(st === k, lang === 'zh' ? s[0] : ['Year 1', 'Years 2–3', 'Year 4+'][k], function () { st = k; store.set('rs', st); draw(); }, { 'aria-label': tx(s) }); }))),
      el('div', { class: 'chs', role: 'group', 'aria-label': T('選章', 'Choose a chapter') }, [btn(!ch, T('全部', 'All'), function () { ch = 0; link(); draw(); })].concat(K.ch.map(function (c) { return btn(ch === c.n, String(c.n), function () { ch = c.n; link(); draw(); }, { style: '--c:' + c.c, title: tx(c.t), 'aria-label': T('第 ' + c.n + ' 章 ', 'Chapter ' + c.n + ' ') + tx(c.t) }); }))),
      el('div', { class: 'kds', role: 'group', 'aria-label': T('選種類', 'Choose a kind') }, ['', 'v', 'r', 'p', 'd', 'b'].map(function (k) { return el('button', { type: 'button', 'aria-pressed': String(kind === k), html: (k ? KIND[k][1] : '') + '<span>' + (k ? tx(KIND[k][0]) : T('全部種類', 'All kinds')) + '</span>', onclick: function () { kind = k; draw(); } }); }))]),
    box,
    el('section', { class: 'bl', id: 'read' }, [el('h2', { text: T('三篇補充文章', 'Three extra articles') }), el('p', { class: 'sub', text: T('老師選的文章，附上導讀：先讀哪幾頁、哪裡印錯、讀完可以想什麼。', 'Articles chosen by your teacher, with a guide: which pages to read first, what is misprinted, and what to think about afterwards.') })].concat(ART.map(guide), [records()])),
    courses(), books()); list();
}
draw();
/* opened at an address with #: go there, and once more when the fonts have loaded, unless the reader has started to scroll */
function fromHash() {
  var h = location.hash.slice(1), still = true; if (!/^(a|b)-\w+$|^(read|next|books|rec)$/.test(h)) return;
  ['wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (t) { addEventListener(t, function () { still = false; }, { once: true, passive: true }); });
  var f = function () { if (still) go(h, true); }; setTimeout(f, 60); setTimeout(f, 500); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { setTimeout(f, 150); });
}
fromHash(); addEventListener('hashchange', fromHash);
window.EOREFS = { state: function () { return { ch: ch, st: st, kind: kind, lang: lang }; } };
})();
