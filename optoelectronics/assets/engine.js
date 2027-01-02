/* Lesson player: slices -> steps, language switch, narration, class mode, sliders, questions, progress. */
(function () {
'use strict';
var L = window.LESSON, K = window.COURSE, CH = K.ch[L.n - 1], DUR = window.DUR || { zh: {}, en: {} };
var html = document.documentElement, q = new URLSearchParams(location.search);
var store = {
  get: function (k, d) { try { var v = localStorage.getItem('eo.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set: function (k, v) { try { localStorage.setItem('eo.' + k, JSON.stringify(v)); } catch (e) { /* private mode: keep going without storage */ } }
};
var lang = q.get('lang') || store.get('lang', /^zh/i.test(navigator.language || 'zh') ? 'zh' : 'en');
if (lang !== 'en') lang = 'zh';
var T = window.T = function (a, b) { return lang === 'zh' ? a : b; };
var tx = function (p) { return p == null ? '' : typeof p === 'string' ? p : p[lang === 'zh' ? 0 : 1]; };
var say1 = function (p) { return tx(p).replace(/\{([^|{}]+)\|[^{}]*\}/g, '$1'); }, say2 = function (p) { return tx(p).replace(/\{[^|{}]+\|([^{}]*)\}/g, '$1'); }; /* {shown|spoken} */
/* A narration can be a dialogue, one turn per line, each starting with 學生： or 老師： (Student: or Teacher:). */
var WHO = /^(學生|老師|Student|Teacher)\s*[：:]\s*/;
function turns(s) { return WHO.test(s) ? s.split('\n').map(function (l) { var m = WHO.exec(l); return [m ? m[1] : '', l.replace(WHO, '')]; }) : null; }
var $ = function (s, r) { return (r || document).querySelector(s); };
function el(t, a, kids) {
  var e = document.createElement(t); a = a || {};
  Object.keys(a).forEach(function (k) { if (k === 'html') e.innerHTML = a[k]; else if (k === 'text') e.textContent = a[k]; else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), a[k]); else if (k.slice(0, 5) === 'aria-') { if (a[k] != null) e.setAttribute(k, String(a[k])); } else if (a[k] != null && a[k] !== false) e.setAttribute(k, a[k] === true ? '' : a[k]); });
  (kids || []).forEach(function (k) { if (k) e.appendChild(typeof k === 'string' ? document.createTextNode(k) : k); }); return e;
}
var IC = {
  sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path class="on" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/><path class="off" d="M16.5 9.5l5 5M21.5 9.5l-5 5"/>',
  cc: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10.5 10.5a2 2 0 1 0 0 3M17 10.5a2 2 0 1 0 0 3"/>',
  full: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
  list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  board: '<rect x="3" y="4" width="18" height="12" rx="1"/><path d="M12 16v4M8 20h8"/>',
  play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>', pause: '<path d="M8 5v14M16 5v14" stroke-width="3.4"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9v6l5-3z" fill="currentColor"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>',
  prev: '<path d="M15 5l-7 7 7 7"/>', next: '<path d="M9 5l7 7-7 7"/>'
};
function ic(n) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + '</svg>'; }
function tex(s) { try { return window.katex.renderToString(s, { displayMode: true, throwOnError: false }); } catch (e) { return '<code>' + s + '</code>'; } }

/* ---------- state ---------- */
var si = 0, st = 0, view = 'cover', playing = false, rate = store.get('rate', 1), muted = store.get('mute', false), cc = store.get('cc', true), cls = q.get('mode') === 'class' || (q.get('mode') !== 'self' && store.get('class', false));
var prog = store.get('p' + L.n, {}), S = {}, P = {}, from = {}, tw = 1, t = 0, hold = {};
var SL = L.slices, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
html.style.setProperty('--acc', CH.c); html.style.setProperty('--acck', CH.k);

/* ---------- page skeleton ---------- */
var app = $('#app');
var bar = el('header', { class: 'bar' }), strip = el('nav', { class: 'strip' }), cover = el('main', { class: 'cover', id: 'cover' }), play = el('main', { class: 'play', id: 'play', hidden: true });
app.append(bar, strip, cover, play);
var cv = el('canvas', { role: 'img' }), stage = el('div', { class: 'stage' }, [cv]), cap = el('p', { class: 'cap' }), nav = el('div', { class: 'nav' }), side = el('div', { class: 'side' });
play.append(el('div', { class: 'left' }, [stage, cap, nav]), side);
var g = new window.G(cv);

function buildBar() {
  document.title = T('第 ' + L.n + ' 章 ' + CH.t[0], 'Chapter ' + L.n + ' ' + CH.t[1]) + ' | ' + tx(K.title);
  html.lang = lang === 'zh' ? 'zh-Hant-TW' : 'en'; html.dataset.lang = lang; html.classList.toggle('cls', cls); html.classList.toggle('mute', muted); html.classList.toggle('nocc', !cc);
  bar.replaceChildren(
    el('a', { class: 'home', href: '../?lang=' + lang, text: tx(K.title) }),
    el('button', { class: 'chn', onclick: function () { go('cover'); }, html: '<b>' + T('第 ' + L.n + ' 章', 'Ch. ' + L.n) + '</b> <span>' + tx(CH.t) + '</span>' }),
    el('div', { class: 'tools' }, [
      btn('list', T('片段清單', 'All slices'), function () { go('cover'); }, null, 'tlist'),
      btn('sound', muted ? T('開啟講解聲音', 'Turn narration sound on') : T('關閉講解聲音', 'Turn narration sound off'), toggleMute, !muted),
      btn('cc', T('字幕', 'Captions'), function () { cc = !cc; store.set('cc', cc); buildBar(); }, cc),
      btn('board', T('上課模式', 'Class mode'), function () { setClass(!cls); }, cls, 'tcls', T('上課模式', 'Class mode')),
      btn('full', T('全螢幕', 'Full screen'), full, null, 'tfull'),
      el('div', { class: 'lang', role: 'group', 'aria-label': '語言 Language' }, [
        el('button', { 'aria-pressed': lang === 'zh', lang: 'zh-Hant', text: '中文', onclick: function () { setLang('zh'); } }),
        el('button', { 'aria-pressed': lang === 'en', lang: 'en', text: 'EN', onclick: function () { setLang('en'); } })])
    ]));
  strip.setAttribute('aria-label', T('片段', 'Slices'));
  strip.replaceChildren.apply(strip, SL.map(function (s, i) {
    return el('button', { class: (prog[s.id] && prog[s.id].s >= s.steps.length ? 'lit' : prog[s.id] ? 'half' : '') + (view === 'play' && i === si ? ' now' : ''), title: s.id + ' ' + tx(s.t), 'aria-label': s.id + ' ' + tx(s.t), onclick: function () { open(i, 0); } });
  }));
}
function btn(icon, label, f, on, c, txt) { return el('button', { class: 'ib ' + (c || ''), title: label, 'aria-label': label, 'aria-pressed': on == null ? null : String(!!on), html: ic(icon) + (txt ? '<span>' + txt + '</span>' : ''), onclick: f }); }

/* ---------- cover: questions, slices, summary ---------- */
function pdfLink() { var p = (window.PDFS || {})[CH.d]; return p ? el('a', { class: 'sec', href: '../handouts/' + CH.d + '.pdf?v=' + p[2], download: T('光電科技導論-第' + CH.d.slice(2) + '章-' + CH.t[0].replace(/[、，]/g, '') + '-講義.pdf', 'Electro-optics-chapter-' + CH.d.slice(2) + '-handout.pdf'), title: T(p[0] + ' 頁，' + p[1].toFixed(1) + ' MB', p[0] + ' pages, ' + p[1].toFixed(1) + ' MB'), text: T('講義 PDF（中英對照）', 'Handout (PDF, Chinese and English)') }) : null; }
function buildCover() {
  var last = store.get('at' + L.n, null), li = last ? SL.findIndex(function (s) { return s.id === last; }) : -1, done = SL.filter(function (s) { return prog[s.id] && prog[s.id].s >= s.steps.length; }).length;
  var total = SL.reduce(function (a, s) { return a + s.m; }, 0), pv = K.ch[L.n - 2], nx = K.ch[L.n];
  cover.replaceChildren.apply(cover, [
    el('section', { class: 'head' }, [
      el('div', { class: 'ttl' }, [el('h1', { html: '<span>' + T('第 ' + L.n + ' 章', 'Chapter ' + L.n) + '</span>' + tx(CH.t) }), el('p', { class: 'lead', html: tx(L.lead) })]),
      el('div', { class: 'acts' }, [
        el('button', { class: 'pri', html: ic('play') + '<span>' + (li > 0 ? T('繼續 ', 'Continue ') + last + ' ' + tx(SL[li].t) : T('開始自主學習', 'Start learning')) + '</span>', onclick: function () { setClass(false, 1); open(Math.max(0, li), 0, true); } }),
        el('button', { class: 'sec', html: ic('board') + '<span>' + T('上課模式', 'Class mode') + '</span>', onclick: function () { setClass(true, 1); open(Math.max(0, li), 0); } }),
        pdfLink(),
        el('p', { class: 'note', html: T('自主學習：播放語音講解，每步自動往下。上課模式：字放大、不自動播放，用方向鍵或簡報筆一步一步走。', 'Start learning plays the narration and moves on by itself. Class mode enlarges the text and waits for you: use the arrow keys or a presentation clicker.') }), voiceNote()])]),
    el('section', { class: 'two' }, [
      el('div', {}, [el('h2', { text: T('帶著問題找答案', 'Questions to answer') }), el('ul', { class: 'qs' }, L.ask.map(function (a) { return el('li', {}, [el('a', { href: '#' + a[2], text: tx(a) })]); }))]),
      el('div', {}, [el('h2', { text: T('先備知識', 'What you already know') }), el('p', { html: tx(L.pre) })])]),
    el('section', { class: 'sl' }, [
      el('h2', { text: T('概念片段', 'Concept slices') }),
      el('p', { class: 'note', text: T('共 ' + SL.length + ' 段，上課約 ' + total + ' 分鐘。已看完 ' + done + ' 段。', SL.length + ' slices, about ' + total + ' minutes in class. ' + done + ' finished.') }),
      el('ol', {}, SL.map(function (s, i) {
        var p = prog[s.id], full = p && p.s >= s.steps.length;
        return el('li', {}, [el('button', { onclick: function () { open(i, 0); }, html: '<b>' + s.id + '</b><span class="nm">' + tx(s.t) + '</span><span class="mt">' + s.m + T(' 分', ' min') + '</span><span class="ck">' + (full ? (p.q === 1 ? T('看完，答對', 'done, correct') : T('看完', 'done')) : p ? T('看了一部分', 'started') : '') + '</span>' })]);
      }))]),
    el('section', { class: 'kt' }, [
      el('h2', { text: T('一定要記的名詞', 'Terms you must know') }),
      el('p', { class: 'note', text: T('原文書和論文都用英文名詞，所以中文和英文要一起記。', 'Textbooks and papers use the English terms. Learn them together with the Chinese used in Taiwan.') }),
      el('dl', {}, (window.TERMS || []).filter(function (x) { return x[5] && x[4].split('.')[0] === String(L.n); }).map(function (x) { return el('div', {}, [el('dt', { lang: 'en', text: x[0] }), el('dd', { lang: 'zh-Hant', text: x[1] })]); })),
      el('a', { class: 'sec', href: '../terms/?ch=' + L.n + '&lang=' + lang, text: T('這一章全部的名詞：意思、發音、考自己', 'All terms of this chapter: meanings, sound and self-test') })]),
    CH.read ? el('section', { class: 'kt' }, [el('h2', { text: tx(CH.read[0]) }), el('p', { class: 'note', text: tx(CH.read[1]) }), el('a', { class: 'sec', href: '../reading/?ch=' + L.n + '&lang=' + lang, text: T('開始讀原文', 'Start reading') })]) : null,
    el('section', { class: 'sum', id: 'sum' }, [
      el('h2', { text: T('這一章的公式', 'Formulas in this chapter') }),
      el('div', { class: 'fx' }, L.sum.map(function (f) { return el('div', {}, [el('div', { class: 'eq', html: tex(f[0]) }), el('p', { html: f[1] && lang === 'zh' ? f[1] : f[2] })]); })),
      L.spec ? el('div', { class: 'spec' }, [el('h2', { text: T('推測設計提問', 'Speculative design question') }), el('p', { html: tx(L.spec) })]) : null]),
    CH.vid || CH.deep ? el('section', { class: 'two more' }, [
      CH.vid ? el('div', {}, [el('h2', { text: T('補強影片', 'Review videos (in Chinese)') }), el('p', { class: 'note', html: T('義守大學電子工程學系陳柏勳老師團隊製作。哪裡不熟，就看哪一集。', 'Made by Prof. Chen Po-Hsun and his team, Department of Electronic Engineering, I-Shou University.') + ' <a href="' + K.ishou + '" target="_blank" rel="noopener">' + T('全部播放清單', 'All playlists') + '</a>' }), films(CH.vid.map(function (v) { return { yt: v[0], t: [v[1], v[2]], m: v[3] }; }))]) : null,
      el('div', {}, [el('h2', { text: T('延伸學習', 'Go further') }), el('ul', { class: 'dp' }, (CH.deep || []).map(function (v) { return el('li', {}, [el('a', { href: v[0], target: '_blank', rel: 'noopener', text: T(v[1], v[2]) })]); }).concat([el('li', {}, [el('a', { href: K.links, target: '_blank', rel: 'noopener', text: T('CYC Group 學習連結（更多線上課程）', 'CYC Group links (more online courses)') })])])), el('p', { class: 'rfl' }, [el('a', { class: 'sec', href: '../refs/?ch=' + L.n + '&lang=' + lang, text: T('這一章的參考資料', 'Books and links for this chapter') })]), el('p', { class: 'note', text: T('書、免費課本、YouTube 和動手玩，從大一用到研究所。', 'Books, free textbooks, YouTube and simulations, for your first year and for later years.') })])]) : null,
    extra(CH),
    el('section', { class: 'end' }, [
      el('a', { class: 'pri', href: '../homework/?hw=' + L.n + '&lang=' + lang, text: T('第 ' + L.n + ' 章作業', 'Chapter ' + L.n + ' homework') }),
      pv ? el('a', { class: 'sec', href: '../' + pv.d + '/?lang=' + lang, text: T('上一章：', 'Previous: ') + tx(pv.t) }) : null,
      nx ? el('a', { class: 'sec', href: '../' + nx.d + '/?lang=' + lang, text: T('下一章：', 'Next: ') + tx(nx.t) }) : null,
      el('p', { class: 'note', html: T('鍵盤：← → 或簡報筆換步驟，空白鍵播放講解，M 聲音，C 字幕，L 語言，F 全螢幕，B 黑畫面。', 'Keys: ← → or a clicker to step, Space to play narration, M sound, C captions, L language, F full screen, B blank screen.') })])].filter(Boolean));
}

/* ---------- the JEKray bench and the Instagram videos of this chapter ---------- */
function extra(CH) {
  var LB = CH.lab || [], RL = CH.reel || [];
  function row(href, a, b) { return el('li', {}, [el('a', { href: href, target: '_blank', rel: 'noopener', text: a }), el('small', { text: b })]); }
  if (!LB.length && !RL.length) return null;
  return el('section', { class: 'two more' + (LB.length && RL.length ? '' : ' one') }, [
    LB.length ? el('div', { class: 'jk' }, [el('h2', { text: T('線上光學桌', 'Online optical bench') }),
      el('p', { class: 'note', text: T('JEKray 在瀏覽器裡模擬真的光學桌，光怎麼走、光點多大，馬上算給你看。點零件，在 Setup 改數字、按 Enter，再看 Readout。介面是英文，免費，不用註冊；跳出登入或訂閱視窗，按 Not now 或 X 關掉。用電腦比較好操作。', 'JEKray simulates a real optical bench in your browser and works out at once where the light goes. Click a part, change a number under Setup, press Enter, then look at Readout. It is free and needs no account. Close any sign-in or subscription box with Not now or the X. A computer works better than a phone.') }),
      el('ul', { class: 'dp ex' }, LB.map(function (v) { return row(K.jek + v[2], v[0] + ' ' + tx(v[3]), tx(v[4])); }))]) : null,
    RL.length ? el('div', { class: 'ig' }, [el('h2', { text: T('一分鐘短影片', 'One-minute videos') }),
      el('p', { class: 'note', text: T('在 Instagram 看，沒有註明中文的都是英文。跳出註冊視窗時，先試著按 X 關掉。', 'On Instagram, in English unless marked. If a sign-up window appears, try closing it with the X.') }),
      el('ul', { class: 'dp ex' }, RL.map(function (v) { var g = K.ig[v[1]]; return row(g[0] + v[2] + '/', v[0] + ' ' + T(v[3], v[4]), T(g[1] + '，' + (g[2] ? '中文，' : '') + v[5] + ' 秒' + (v[6] ? '，標示 AI 內容' : ''), g[1] + ', ' + (g[2] ? 'in Chinese, ' : '') + v[5] + ' s' + (v[6] ? ', labeled AI content' : ''))); }))]) : null].filter(Boolean));
}

/* ---------- player ---------- */
function asking() { return st >= SL[si].steps.length; }
function stops(s) { return s.steps.length + (s.q ? 1 : 0); }
function cum(j) { var s = SL[si], o = Object.assign({}, s.p || {}), i; for (i = 0; i <= Math.min(j, s.steps.length - 1); i++) Object.assign(o, s.steps[i].s || {}); return o; }
function disc(k) { return /^[A-Z]/.test(k); }
function aim(j, now) {
  P = cum(j); from = {};
  Object.keys(P).forEach(function (k) { if (typeof P[k] !== 'number' || disc(k) || now || S[k] == null || reduce) S[k] = P[k]; else from[k] = S[k]; });
  tw = 0;
}
function open(i, j, auto, quiet) {
  var ch = i !== si || view !== 'play'; si = i; st = j || 0; view = 'play'; cover.hidden = true; play.hidden = false;
  if (ch) { S = { _: {} }; t = 0; aim(st, true); window.scrollTo(0, 0); } else aim(st);
  if (auto) playing = true;
  mark(); buildBar(); buildSide(ch); buildNav(); resize();
  store.set('at' + L.n, SL[si].id); store.set('last', [L.n, SL[si].id]);
  if (!quiet) history.replaceState(null, '', '#' + SL[si].id + (st ? '-' + (st + 1) : ''));
  talk();
}
function go(v, hash) { stop(); view = 'cover'; play.hidden = true; cover.hidden = false; buildBar(); buildCover(); history.replaceState(null, '', hash ? '#' + hash : location.pathname + location.search); if (hash) { var e = document.getElementById(hash); if (e) { e.scrollIntoView(); return; } } window.scrollTo(0, 0); }
function mark() { var s = SL[si], p = prog[s.id] || { s: 0 }; p.s = Math.max(p.s, Math.min(st + 1, s.steps.length)); prog[s.id] = p; store.set('p' + L.n, prog); }
function step(d) {
  var s = SL[si], n = st + d;
  if (n < 0) { if (si > 0) open(si - 1, SL[si - 1].steps.length - 1); return; }
  if (n >= stops(s)) { if (si < SL.length - 1) open(si + 1, 0); else go('cover', 'sum'); return; }
  st = n; if (!asking()) aim(st); mark(); buildBar(); syncSteps(); buildNav(); history.replaceState(null, '', '#' + s.id + (st ? '-' + (st + 1) : '')); talk();
}
function buildNav() {
  var s = SL[si], last = st === stops(s) - 1, nx = SL[si + 1], toq = s.q && st === s.steps.length - 1;
  nav.replaceChildren(
    el('button', { class: 'nb', title: T('上一步', 'Previous step'), 'aria-label': T('上一步', 'Previous step'), disabled: si === 0 && st === 0, html: ic('prev'), onclick: function () { step(-1); } }),
    el('div', { class: 'dots', role: 'group', 'aria-label': T('步驟', 'Steps') }, s.steps.concat(s.q ? [0] : []).map(function (x, j) { var isq = j === s.steps.length; return el('button', { 'aria-label': isq ? T('想一想', 'Check yourself') : T('第 ' + (j + 1) + ' 步', 'Step ' + (j + 1)), 'aria-current': j === st ? 'step' : null, text: isq ? '?' : String(j + 1), onclick: function () { st = j; if (!asking()) aim(st); mark(); buildBar(); syncSteps(); buildNav(); talk(); } }); })),
    el('button', { class: 'nx', html: '<span>' + (last ? (nx ? T('下一段：', 'Next: ') + tx(nx.t) : T('本章重點', 'Summary')) : toq ? T('想一想', 'Check yourself') : T('下一步', 'Next step')) + '</span>' + ic('next'), onclick: function () { step(1); } }),
    el('button', { class: 'pl', 'aria-pressed': String(playing), html: ic(playing ? 'pause' : 'play') + '<span>' + (playing ? T('暫停講解', 'Pause') : T('播放講解', 'Narrate')) + '</span>', onclick: toggle }),
    el('button', { class: 'rt', title: T('語速', 'Narration speed'), text: rate + '×', onclick: function () { rate = rate === 1 ? 1.25 : rate === 1.25 ? .8 : 1; store.set('rate', rate); au.playbackRate = rate; buildNav(); if (playing && useVoice()) talk(); } }));
}
function buildSide(fresh) {
  var s = SL[si], keep = fresh ? 0 : side.scrollTop;
  side.replaceChildren.apply(side, [
    el('h2', { class: 'st', html: '<b>' + s.id + '</b> ' + tx(s.t) }),
    el('ol', { class: 'steps', 'aria-live': 'polite' }, s.steps.map(function (x, j) { return el('li', {}, [el('button', { onclick: function () { if (j !== st) { st = j; aim(st); mark(); buildBar(); syncSteps(); buildNav(); talk(); } }, html: tx(x.x) + (x.eq ? '<span class="eq">' + tex(tx(x.eq)) + '</span>' : '') })]); })),
    films(s.vid), see(s.see, T('接著看', 'See also')), see(s.look, T('查真實的數據', 'Look up real data')), ctl(s), ask(s), real(s), words(s)].filter(Boolean)); /* replaceChildren would print an empty part as the word null */
  syncSteps(); side.scrollTop = keep;
}
function setCap(s) {
  var a = turns(s); cap.className = a ? 'cap qa' : 'cap'; cap.scrollTop = 0; if (!a) { cap.textContent = s; return; }
  cap.replaceChildren.apply(cap, a.map(function (x) { return el('span', { class: /^[學S]/.test(x[0]) ? 's' : 't' }, [el('b', { text: x[0] }), x[1]]); })); more();
}
function more() { cap.classList.toggle('more', cap.classList.contains('qa') && cap.scrollHeight - cap.clientHeight - cap.scrollTop > 6); } /* fades the last line when there is more to scroll to */
cap.addEventListener('scroll', more, { passive: true });
function turnOn(i) { /* marks the turn that is being spoken, -1 for none */
  if (!cap.classList.contains('qa')) return; cap.classList.toggle('run', i >= 0);
  [].forEach.call(cap.children, function (e, j) { e.classList.toggle('on', j === i); });
  var e = cap.children[i]; if (e && cap.scrollHeight > cap.clientHeight + 4) cap.scrollTo({ top: Math.max(0, e.offsetTop - 8), behavior: reduce ? 'auto' : 'smooth' });
}
function syncSteps() {
  [].forEach.call(side.querySelectorAll('.steps li'), function (li, j) { li.className = j < st ? 'past' : j === st ? 'now' : 'todo'; if (j === st) li.firstChild.setAttribute('aria-current', 'step'); else li.firstChild.removeAttribute('aria-current'); });
  var ask = asking(); side.classList.toggle('asking', ask); setCap(ask ? '' : say1(SL[si].steps[st].n));
  cv.setAttribute('aria-label', tx(SL[si].t) + (ask ? '' : T('。', '. ') + say1(SL[si].steps[st].n)));
  if (ask) { var bx = side.querySelector('.ask'); if (bx) { if (side.scrollHeight > side.clientHeight + 4) side.scrollTo({ top: Math.max(0, bx.offsetTop - 12), behavior: reduce ? 'auto' : 'smooth' }); else bx.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' }); } return; }
  var now = side.querySelector('.now'); if (now && side.scrollHeight > side.clientHeight + 4) { var top = now.offsetTop - 60; if (now.offsetTop + now.offsetHeight > side.scrollTop + side.clientHeight || top < side.scrollTop) side.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' }); }
}

/* ---------- key terms: English with the Chinese used in Taiwan ---------- */
function words(s) {
  var w = (window.TERMS || []).filter(function (x) { return x[4] === s.id; }), k = 'tm' + (cls ? 'c' : 's'); if (!w.length) return null;
  var d = el('details', { class: 'tm', open: store.get(k, !cls) }, [el('summary', { text: T('本段名詞', 'Key terms') }), el('dl', {}, w.map(function (x) { return el('div', { class: x[5] ? 'core' : null }, [el('dt', { lang: 'en', text: x[0] }), el('dd', { lang: 'zh-Hant', text: x[1] }), el('dd', { class: 'mn', text: T(x[6], x[7]) })]); })), el('a', { href: '../terms/?ch=' + L.n + '&lang=' + lang, text: T('聽發音、考自己', 'Listen and test yourself') })]);
  d.addEventListener('toggle', function () { store.set(k, d.open); }); return d;
}

/* ---------- videos: load only after a click, in a window over the page ---------- */
/* see: other slices that go with this one, [id, 中文, English]. look: pages with measured data, [address, 中文, English] */
function see(v, h) {
  return v && el('p', { class: 'see' }, [el('b', { text: h })].concat(v.map(function (x) {
    if (/^https?:/.test(x[0])) return el('a', { href: x[0], target: '_blank', rel: 'noopener', text: T(x[1], x[2]) });
    var n = +x[0].split('.')[0], c = K.ch[n - 1]; return el('a', { href: (n === L.n ? '' : '../' + c.d + '/?lang=' + lang) + '#' + x[0], html: '<i>' + x[0] + '</i> ' + T(x[1], x[2]) }); })));
}
/* real: a true story that uses this slice: title, paragraphs, a question with a folded answer, links */
function real(s) {
  var r = s.real; if (!r) return null;
  return el('details', { class: 'tm rl' }, [el('summary', { text: T('真實案例：', 'A real case: ') + tx(r.t) })].concat(r.x.map(function (p) { return el('p', { html: tx(p) }); }), [
    el('details', {}, [el('summary', { text: tx(r.q) }), el('p', { html: tx(r.a) })]), see(r.l, T('看影片和原文', 'Watch and read'))]));
}
function films(v) {
  if (!v || !v.length) return null;
  return el('section', { class: 'vd' }, v.map(function (f) { return el('button', { html: ic('film') + '<span>' + tx(f.t) + (f.m ? ' <small>' + f.m + '</small>' : '') + '</span>', onclick: function () { watch(f); } }); }));
}
function watch(f) {
  if (playing) toggle();
  var page = f.yt ? 'https://www.youtube.com/watch?v=' + f.yt + (f.s ? '&t=' + f.s + 's' : '') : 'https://www.bilibili.com/video/' + f.bv + '/';
  var src = f.yt ? 'https://www.youtube-nocookie.com/embed/' + f.yt + '?autoplay=1&rel=0&cc_load_policy=1&cc_lang_pref=' + T('zh-TW', 'en') + '&hl=' + T('zh-TW', 'en') + (f.s ? '&start=' + f.s : '') + (f.e ? '&end=' + f.e : '') : 'https://player.bilibili.com/player.html?bvid=' + f.bv + '&autoplay=0&poster=1';
  var d = el('dialog', { class: 'film', 'aria-label': tx(f.t) }, [
    el('div', { class: 'fh' }, [el('p', { text: tx(f.t) }), el('a', { href: page, target: '_blank', rel: 'noopener', text: f.yt ? T('在 YouTube 開啟', 'Open on YouTube') : T('在 Bilibili 開啟', 'Open on Bilibili') }), el('button', { title: T('關閉影片', 'Close the video'), 'aria-label': T('關閉影片', 'Close the video'), html: ic('close'), onclick: function () { d.close(); } })]),
    el('div', { class: 'fr' }, [el('iframe', { src: src, title: tx(f.t), allow: 'autoplay; encrypted-media; fullscreen; picture-in-picture', referrerpolicy: 'strict-origin-when-cross-origin', allowfullscreen: true })])]);
  d.addEventListener('close', function () { d.remove(); }); d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
  document.body.append(d); d.showModal();
}

/* ---------- sliders, buttons, read-outs ---------- */
var live = [], outs = [];
function fmt(v, stp) { var d = stp >= 1 ? 0 : Math.min(4, Math.ceil(-Math.log10(stp) - 1e-9)); return (+v).toFixed(d); }
function ctl(s) {
  live = []; outs = []; if (!s.c && !s.r) return null;
  var box = el('section', { class: 'ctl' });
  if (s.c) box.append(el('h3', { text: T('動手試', 'Try it') }));
  if (s.try) box.append(el('p', { class: 'try', html: tx(s.try) }));
  (s.c || []).forEach(function (c, i) {
    var k = c[0], lab = T(c[1], c[2]);
    if (Array.isArray(c[3])) {
      var bs = c[3].map(function (o, v) { return el('button', { text: tx(o), onclick: function () { S[k] = P[k] = v; delete from[k]; if (s.on) s.on(S, k); } }); });
      box.append(el('div', { class: 'seg', role: 'group', 'aria-label': lab }, [el('span', { class: 'sl', text: lab }), el('div', {}, bs)]));
      live.push(function () { bs.forEach(function (b, v) { var on = S[k] === v; if (b.getAttribute('aria-pressed') !== String(on)) b.setAttribute('aria-pressed', String(on)); }); }); return;
    }
    var id = 'c' + i, unit = c[6] || '', f = c[7], out = el('output', { for: id }), inp = el('input', { type: 'range', id: id, min: c[3], max: c[4], step: c[5], oninput: function () { S[k] = P[k] = +inp.value; delete from[k]; if (s.on) s.on(S, k); show(); } });
    function show() { var v = f ? f(S[k]) : fmt(S[k], c[5]) + (unit ? ' ' + tx(unit) : ''); if (out.textContent !== v) out.textContent = v; var u = (S[k] - c[3]) / (c[4] - c[3]) * 100; inp.style.setProperty('--u', clamp(u, 0, 100) + '%'); }
    box.append(el('div', { class: 'rg' }, [el('label', { for: id, text: lab }), out, inp]));
    live.push(function () { if (Math.abs(+inp.value - S[k]) > c[5] / 2) inp.value = S[k]; show(); });
  });
  if (s.r) { var dl = el('dl', { class: 'rd' }); box.append(dl); live.push(function () { var r = s.r(S); while (outs.length < r.length) { var a = el('dt'), b = el('dd'); dl.append(el('div', {}, [a, b])); outs.push([a, b]); } r.forEach(function (x, i) { var a = T(x[0], x[1]); if (outs[i][0].textContent !== a) outs[i][0].textContent = a; if (outs[i][1].textContent !== x[2]) outs[i][1].textContent = x[2]; }); }); }
  return box;
}
/* Worded answers: spread the right one over A to D, the same way on every device. Numbers stay in order. */
function places(s) {
  var o = s.q.o, n = o.length, all = o.map(function (x, i) { return i; }), plain = o.map(function (x) { return x[0].replace(/<[^>]+>/g, ''); });
  if (plain.filter(function (x) { return /^[約第−+\-]*\s*[\d.]/.test(x); }).length > 1 || /^(以上|都不)/.test(plain[n - 1])) return all;
  var h = 17; s.id.split('').forEach(function (c) { h = (h * 31 + c.charCodeAt(0)) % 9973; });
  all.splice(s.q.a, 1); all.splice(n === 4 ? [0, 3, 1, 0, 3, 2][h % 6] : h % n, 0, s.q.a); return all;
}
function ask(s) {
  if (!s.q) return null; var Q = s.q, p = prog[s.id], box = el('section', { class: 'ask' }), why = el('p', { class: 'why', hidden: true, role: 'status' });
  var at = places(s), os = at.map(function (i, k) { return el('button', { html: '<b>' + 'ABCD'[k] + '</b> ' + tx(Q.o[i]), onclick: function () { pick(i, true); } }); }), key = 'ABCD'[at.indexOf(Q.a)];
  function pick(i, save) {
    os.forEach(function (b, k) { var j = at[k]; b.className = j === Q.a ? 'good' : j === i ? 'miss' : ''; b.setAttribute('aria-pressed', String(j === i)); });
    why.hidden = false; why.innerHTML = '<b>' + (i === Q.a ? T('答對了。', 'Correct.') : T('正確答案是 ' + key + '。', 'The answer is ' + key + '.')) + '</b> ' + tx(Q.w);
    if (save) { p = prog[s.id] = prog[s.id] || { s: 1 }; p.a = i; p.q = i === Q.a ? 1 : 0; store.set('p' + L.n, prog); }
  }
  box.append(el('h3', { text: T('想一想', 'Check yourself') }), el('p', { html: tx(Q.q) }), el('div', { class: 'op' }, os), why);
  if (p && p.a != null && !cls) pick(p.a, false); return box;
}

/* ---------- narration ---------- */
var au = new Audio(), timer = 0; au.preload = 'auto';
/* Chinese plays the recordings (COURSE.voice 'file'). With 'device' it is spoken by the device's own Taiwan Mandarin voice when it has one, and the recordings are the fallback. */
var SY = K.voice === 'device' && window.SpeechSynthesisUtterance ? window.speechSynthesis : null, voice = null, vbad = false, rec = store.get('rec', false), run = 0, utt = null, dog = 0, cut = 0, waits = 0;
var VR = [/hsiao-?chen.*(online|natural)/i, /hsiao-?yu.*(online|natural)/i, /online|natural/i, /google/i, /(mei-?jia|美佳).*(premium|enhanced|高品質|優質|增強)/i, /mei-?jia|美佳/i, /hanhan|yating|zhiwei/i];
function pickVoice() {
  if (!SY) return; var r = function (v) { for (var i = 0; i < VR.length; i++) if (VR[i].test(v.name)) return i; return VR.length; }, was = voice && voice.name;
  voice = SY.getVoices().filter(function (v) { return /^(zh|cmn)[-_](hant[-_])?tw/i.test(v.lang) && !/eddy|flo\b|grandma|grandpa|reed|rocko|sandy|shelley/i.test(v.name); }).sort(function (a, b) { return r(a) - r(b); })[0] || null;
  if ((voice && voice.name) !== was && view === 'cover' && cover.firstChild) buildCover();
}
function canSpeak() { return !!(SY && voice && !vbad); }
function useVoice() { return lang === 'zh' && !rec && !muted && canSpeak(); }
function hush() { run++; clearTimeout(dog); if (SY && utt) { utt = null; cut = Date.now(); SY.cancel(); } }
/* one sentence at a time: some browser voices stop by themselves after about 15 seconds */
function pieces(s) {
  var a = []; (s.replace(/1\/f/g, 'F 分之一').replace(/dBm/g, 'D B M').replace(/pn/g, 'P N').match(/[^。！？；]+[。！？；]?/g) || [s]).forEach(function (x) {
    while (x.length > 46) { var k = x.lastIndexOf('，', 46); if (k < 10) k = x.indexOf('，', 10); if (k < 0 || k > x.length - 4) break; a.push(x.slice(0, k + 1)); x = x.slice(k + 1); } if (x.trim()) a.push(x); });
  return a;
}
function speak(text, done, fail) {
  var id = ++run, L0 = pieces(text), i = 0;
  function bad() { if (id !== run) return; hush(); fail(); }
  function next() {
    if (id !== run) return; if (i >= L0.length) { utt = null; done(); return; }
    var u = utt = new SpeechSynthesisUtterance(L0[i]), t0 = Date.now(), on = false; u.voice = voice; u.lang = voice.lang.replace('_', '-'); u.rate = rate;
    u.onstart = function () { if (id !== run) return; on = true; clearTimeout(dog); dog = setTimeout(function () { if (id === run) { i++; utt = null; SY.cancel(); setTimeout(next, 80); } }, L0[i].length / 2.2 / rate * 1000 + 5000); }; /* never told that it ended */
    u.onend = function () { if (id !== run || u !== utt) return; clearTimeout(dog); if (!on && Date.now() - t0 < 200) { bad(); return; } i++; next(); };
    u.onerror = function (e) { if (id !== run || u !== utt || /interrupted|canceled/.test(e.error)) return; clearTimeout(dog); if (e.error === 'not-allowed') { hush(); playing = false; buildNav(); } else bad(); };
    clearTimeout(dog); dog = setTimeout(function () { if (!on) bad(); }, 7000); SY.speak(u);
  }
  if (SY.speaking || SY.pending || Date.now() - cut < 150) { SY.cancel(); setTimeout(next, 80); } else next(); /* a voice may ignore a sentence sent right after a cancel */
}
function setRec(v) { rec = v; store.set('rec', v); vbad = false; buildCover(); }
function voiceNote() {
  if (lang !== 'zh' || K.voice !== 'device') return null; var b = function (t, v) { return el('button', { class: 'lk', text: t, onclick: function () { setRec(v); } }); };
  if (!canSpeak()) {
    var inLine = /\bLine\//.test(navigator.userAgent), u = new URL(location.href); u.searchParams.set('openExternalBrowser', '1'); u.hash = ''; /* LINE opens such a link in the phone's own browser */
    return el('p', { class: 'note' }, ['講解聲音：' + (voice ? '這台裝置的台灣國語語音沒有反應' : inLine ? 'LINE 裡面沒有台灣國語語音' : '這裡沒有台灣國語語音') + '，所以播放錄音檔。', inLine ? el('a', { href: u.href, text: '改用手機的瀏覽器開啟' }) : '']);
  }
  return el('p', { class: 'note' }, rec ? ['講解聲音：錄音檔。', b('改用這台裝置的語音', false)] : ['講解聲音：台灣國語，用這台裝置內建的語音（' + voice.name.replace(/ - .*$/, '') + '）。', b('改用錄音檔', true)]);
}
if (SY) { if (SY.addEventListener) SY.addEventListener('voiceschanged', pickVoice); else SY.onvoiceschanged = pickVoice; addEventListener('pagehide', hush); pickVoice(); }
function stop() { playing = false; clearTimeout(timer); hush(); au.pause(); au.onended = au.onerror = au.ontimeupdate = null; turnOn(-1); }
function est(s) { return lang === 'zh' ? s.length / 4.6 : s.split(/\s+/).length / 2.5; }
function talk() {
  clearTimeout(timer); hush(); au.onended = au.onerror = au.ontimeupdate = null; au.pause(); turnOn(-1); if (!playing) return; if (asking()) { playing = false; buildNav(); return; }
  var s = SL[si], key = s.id + '-' + (st + 1), d = (DUR[lang] || {})[key], say = say1(s.steps[st].n);
  function done() {
    if (!playing) return;
    timer = setTimeout(function () {
      if (st < stops(s) - 1) step(1); else { playing = false; buildNav(); }
    }, 700);
  }
  function silent() { timer = setTimeout(done, est(say) * 1000 / rate); }
  if (SY && lang === 'zh' && !rec && !muted && !voice) { pickVoice(); if (!voice && waits < 6 && !SY.getVoices().length) { waits++; timer = setTimeout(talk, 200); return; } } /* browsers load their voice list late */
  if (useVoice()) { speak(say2(s.steps[st].n).replace(/(^|\n)(學生|老師)：/g, '$1'), done, function () { vbad = true; talk(); }); return; }
  if (!d) { silent(); return; }
  au.src = 'audio/' + lang + '/' + key + '.mp3?v=' + d[1]; au.muted = muted; au.playbackRate = rate; au.defaultPlaybackRate = rate;
  au.onended = done; au.onerror = silent;
  if (d[2]) { var cur = 0; turnOn(0); au.ontimeupdate = function () { if (!playing) return; var i = d[2].length - 1; while (i > 0 && au.currentTime < d[2][i] - .15) i--; if (i !== cur) { cur = i; turnOn(i); } }; } /* d[2]: when each turn starts */
  var p = au.play(); if (p && p.catch) p.catch(function (e) { if (e && e.name === 'NotAllowedError') { playing = false; buildNav(); } });
  var nk = st < s.steps.length - 1 ? s.id + '-' + (st + 2) : SL[si + 1] ? SL[si + 1].id + '-1' : null, nd = nk && DUR[lang][nk];
  if (nd) { var pre = new Audio(); pre.preload = 'auto'; pre.src = 'audio/' + lang + '/' + nk + '.mp3?v=' + nd[1]; }
}
function toggle() { if (!playing && asking()) { playing = true; step(1); return; } if (playing) { playing = false; clearTimeout(timer); hush(); au.pause(); turnOn(-1); buildNav(); return; } playing = true; buildNav(); talk(); }
function toggleMute() { muted = !muted; store.set('mute', muted); au.muted = muted; buildBar(); if (playing && lang === 'zh' && !rec && canSpeak()) talk(); }
function setLang(l) { if (l === lang) return; lang = l; store.set('lang', l); var u = new URL(location.href); if (u.searchParams.has('lang')) { u.searchParams.set('lang', l); history.replaceState(null, '', u); } buildBar(); if (view === 'cover') buildCover(); else { buildSide(false); buildNav(); talk(); } }
function setClass(v, quiet) { cls = v; store.set('class', v); html.classList.toggle('cls', v); if (v && playing) { stop(); } if (!quiet) { buildBar(); if (view === 'play') { buildSide(false); buildNav(); } resize(); } }
function full() { if (document.fullscreenElement) document.exitFullscreen(); else if (html.requestFullscreen) html.requestFullscreen(); }

/* ---------- keyboard and presentation clicker ---------- */
document.addEventListener('keydown', function (e) {
  if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return; var k = e.key, f = document.activeElement, r = f && f.type === 'range';
  if (html.classList.contains('black')) { html.classList.remove('black'); e.preventDefault(); return; }
  if (k === 'b' || k === 'B' || k === '.') { if (view === 'play') html.classList.add('black'); }
  else if (k === 'l' || k === 'L') setLang(lang === 'zh' ? 'en' : 'zh');
  else if (k === 'f' || k === 'F') full();
  else if (k === 'm' || k === 'M') toggleMute();
  else if (k === 'c' || k === 'C') { cc = !cc; store.set('cc', cc); buildBar(); }
  else if (view !== 'play') return;
  else if (k === 'PageDown' || (k === 'ArrowRight' && !r)) { e.preventDefault(); step(1); }
  else if (k === 'PageUp' || (k === 'ArrowLeft' && !r)) { e.preventDefault(); step(-1); }
  else if (k === ' ' && !(f && /^(BUTTON|A|INPUT)$/.test(f.tagName) && f !== document.body)) { e.preventDefault(); toggle(); }
  else if (k === 'Escape' && !document.fullscreenElement) go('cover');
});

/* ---------- drawing loop ---------- */
var dpr = 1, cw = 0, chh = 0, lastT = 0, seen = true;
function resize() { var r = stage.getBoundingClientRect(); if (!r.width) return; dpr = Math.min(2.5, window.devicePixelRatio || 1); cw = r.width; chh = r.height; cv.width = Math.round(cw * dpr); cv.height = Math.round(chh * dpr); }
if (window.ResizeObserver) new ResizeObserver(resize).observe(stage); else addEventListener('resize', resize);
if (window.IntersectionObserver) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; }).observe(stage);
var tick = 0;
function frame(now) {
  requestAnimationFrame(frame); var dt = Math.min(.05, (now - lastT) / 1000 || 0); lastT = now; if (view !== 'play' || !cw || !seen) return;
  if (tw < 1) { tw = Math.min(1, tw + dt / .9); var u = ease(tw); Object.keys(from).forEach(function (k) { S[k] = tw >= 1 ? P[k] : from[k] + (P[k] - from[k]) * u; }); }
  if (!reduce) t += dt;
  g.begin(cw, chh, dpr);
  try { SL[si].d(g, S, t, reduce ? 0 : dt); } catch (e) { if (!SL[si].err) { SL[si].err = 1; console.error(SL[si].id, e); } }
  if (++tick % 4 === 0 || tw < 1) live.forEach(function (f) { f(); });
}
requestAnimationFrame(frame);

/* ---------- start ---------- */
function route() {
  var h = decodeURIComponent(location.hash.slice(1)), m = /^(\d+\.\d+)(?:-(\d+))?$/.exec(h), i = m ? SL.findIndex(function (s) { return s.id === m[1]; }) : -1;
  if (i >= 0) { open(i, clamp((+m[2] || 1) - 1, 0, stops(SL[i]) - 1), false, true); return; }
  buildBar(); buildCover(); if (h === 'sum') go('cover', 'sum'); else { view = 'cover'; play.hidden = true; cover.hidden = false; }
}
addEventListener('hashchange', route); route();
window.EO = { open: open, step: step, go: go, set: function (o) { Object.assign(S, o); Object.assign(P, o); from = {}; tw = 1; }, state: function () { return { S: S, si: si, st: st, view: view, playing: playing, lang: lang, t: t }; }, seek: function (v) { t = v; }, draw: function (w, h, r) { cw = w; chh = h; } };
})();
