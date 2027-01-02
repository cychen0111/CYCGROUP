/* Key terms page: English and Chinese side by side, hide one column, a ten-question check, pronunciation by the device. */
(function () {
'use strict';
var K = window.COURSE, A = window.TERMS.map(function (t, i) { return { i: i, en: t[0], zh: t[1], alt: t[2], cn: t[3], id: t[4], ch: +t[4].split('.')[0], core: !!t[5], m: [t[6], t[7]] }; }), q = new URLSearchParams(location.search), NAME = {};
Object.keys(window.SLICES).forEach(function (n) { window.SLICES[n].forEach(function (s) { NAME[s[0]] = [s[1], s[2]]; }); });
var store = { get: function (k, d) { try { var v = localStorage.getItem('eo.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set: function (k, v) { try { localStorage.setItem('eo.' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } } };
var lang = q.get('lang') || store.get('lang', /^zh/i.test(navigator.language || 'zh') ? 'zh' : 'en'); if (lang !== 'en') lang = 'zh';
var T = function (a, b) { return lang === 'zh' ? a : b; }, tx = function (p) { return p[lang === 'zh' ? 0 : 1]; };
function el(t, a, kids) { var e = document.createElement(t); a = a || {}; Object.keys(a).forEach(function (k) { if (k === 'text') e.textContent = a[k]; else if (k === 'html') e.innerHTML = a[k]; else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), a[k]); else if (a[k] != null && a[k] !== false) e.setAttribute(k, a[k] === true ? '' : a[k]); }); (kids || []).forEach(function (k) { if (k) e.appendChild(typeof k === 'string' ? document.createTextNode(k) : k); }); return e; }
var RNG = { mid: [1, 4, '期中 1–4', 'Midterm 1–4'], final: [5, 11, '期末 5–11', 'Final 5–11'] }, ch = RNG[q.get('ch')] ? q.get('ch') : clamp(+q.get('ch') || 0, 0, K.ch.length), core = store.get('tc', false), hide = 0, find = '', quiz = null; /* hide: 0 nothing, 1 Chinese, 2 English */
function clamp(v, a, b) { return Math.max(a, Math.min(b, Math.floor(v))); }

/* ---------- pronunciation: the device's own English voice ---------- */
var SY = window.speechSynthesis, voice = null, SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15 9a4.2 4.2 0 0 1 0 6M17.6 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
function pick() { if (!SY) return; var v = SY.getVoices().filter(function (x) { return /^en([-_]|$)/i.test(x.lang); }); voice = v.filter(function (x) { return /US/i.test(x.lang) && x.localService; })[0] || v.filter(function (x) { return /US/i.test(x.lang); })[0] || v[0] || null; document.documentElement.classList.toggle('mute', !voice); }
pick(); if (SY && SY.addEventListener) SY.addEventListener('voiceschanged', pick);
function say(t) { if (!SY || !voice) return; SY.cancel(); var u = new SpeechSynthesisUtterance(t.replace(/\s*\([^)]*\)/g, '').replace('dBm', 'd B m')); u.voice = voice; u.lang = voice.lang; u.rate = .9; SY.speak(u); }
function speaker(t) { return el('button', { class: 'spk', type: 'button', title: T('聽發音', 'Listen'), 'aria-label': T('聽發音：', 'Listen: ') + t, html: SPK, onclick: function (e) { e.stopPropagation(); say(t); } }); }

/* ---------- frame ---------- */
var app = document.getElementById('app'), bar = el('header', { class: 'bar' }), main = el('main', { class: 'tp', id: 'main' }); app.append(bar, main);
function put() { main.replaceChildren.apply(main, [].slice.call(arguments).filter(Boolean)); }
function link() { var u = new URL(location.href); u.searchParams.set('lang', lang); if (ch) u.searchParams.set('ch', ch); else u.searchParams.delete('ch'); history.replaceState(null, '', u); }
function setLang(l) { if (l === lang) return; lang = l; store.set('lang', l); link(); draw(); }
function buildBar() {
  document.title = T('專有名詞', 'Key terms') + ' | ' + tx(K.title); document.documentElement.lang = lang === 'zh' ? 'zh-Hant-TW' : 'en';
  bar.replaceChildren(el('a', { class: 'home', href: '../?lang=' + lang, text: tx(K.title) }), el('span', { class: 'chn', style: 'display:flex;align-items:center', text: T('專有名詞', 'Key terms') }),
    el('div', { class: 'tools' }, [el('div', { class: 'lang', role: 'group', 'aria-label': '語言 Language' }, [el('button', { 'aria-pressed': String(lang === 'zh'), lang: 'zh-Hant', text: '中文', onclick: function () { setLang('zh'); } }), el('button', { 'aria-pressed': String(lang === 'en'), lang: 'en', text: 'EN', onclick: function () { setLang('en'); } })])]));
}
function norm(s) { return s.toLowerCase().replace(/[\s\-–—()'’]/g, ''); }
function pool() { var f = norm(find); return A.filter(function (t) { return (!ch || (RNG[ch] ? t.ch >= RNG[ch][0] && t.ch <= RNG[ch][1] : t.ch === ch)) && (!core || t.core) && (!f || norm(t.en + t.zh + t.alt + t.cn).indexOf(f) >= 0); }); }

/* ---------- list ---------- */
var box = el('div', { class: 'tb' });
function draw() {
  buildBar(); if (quiz) { drawQuiz(); return; }
  var n = A.filter(function (t) { return t.core; }).length, seg = function (v, a) { return el('button', { type: 'button', 'aria-pressed': String(hide === v), text: a, onclick: function () { hide = v; draw(); } }); };
  put(
    el('h1', { text: T('專有名詞', 'Key terms') }),
    el('p', { class: 'lead', html: T('英文和台灣說法對照，共 ' + A.length + ' 個。有圓點的 ' + n + ' 個<b>一定要記</b>，其他看得懂就好。上網查資料或看大陸的影片，會看到不同的譯名，也一起列出來。', 'English terms with the Chinese used in Taiwan, ' + A.length + ' in all. The ' + n + ' with a dot are the ones you <b>must know</b>. For the rest, recognizing them is enough. Names used in mainland China are listed too, because you will meet them online.') }),
    el('div', { class: 'flt' }, [
      el('input', { type: 'search', 'aria-label': T('搜尋', 'Search'), placeholder: T('輸入英文或中文', 'Type English or Chinese'), value: find, oninput: function () { find = this.value; list(); } }),
      el('div', { class: 'chs', role: 'group', 'aria-label': T('選章', 'Choose a chapter') }, [el('button', { type: 'button', 'aria-pressed': String(!ch), text: T('全部', 'All'), onclick: function () { ch = 0; link(); draw(); } })].concat(Object.keys(RNG).map(function (r) { return el('button', { type: 'button', 'aria-pressed': String(ch === r), text: T(RNG[r][2], RNG[r][3]), onclick: function () { ch = r; link(); draw(); } }); }), K.ch.map(function (c) { return el('button', { type: 'button', style: '--c:' + c.c, 'aria-pressed': String(ch === c.n), title: tx(c.t), 'aria-label': T('第 ' + c.n + ' 章 ', 'Chapter ' + c.n + ' ') + tx(c.t), text: String(c.n), onclick: function () { ch = c.n; link(); draw(); } }); }))),
      el('div', { class: 'ops' }, [
        el('label', { class: 'ck' }, [el('input', { type: 'checkbox', checked: core, onchange: function () { core = this.checked; store.set('tc', core); list(); } }), T('只看一定要記的', 'Must-know only')]),
        el('div', { class: 'seg2', role: 'group', 'aria-label': T('遮住一欄', 'Hide a column') }, [seg(0, T('對照', 'Both')), seg(1, T('遮中文', 'Hide Chinese')), seg(2, T('遮英文', 'Hide English'))]),
        el('button', { type: 'button', class: 'pri', text: T('考我 10 題', 'Test me: 10 questions'), onclick: start })])]),
    box); list();
}
function list() {
  var L = pool(), by = {}; L.forEach(function (t) { (by[t.ch] = by[t.ch] || []).push(t); }); box.className = 'tb h' + hide;
  box.replaceChildren.apply(box, Object.keys(by).map(Number).sort(function (a, b) { return a - b; }).map(function (n) {
    var c = K.ch[n - 1];
    return el('section', { style: '--c:' + c.c }, [el('h2', {}, [el('a', { href: '../' + c.d + '/?lang=' + lang, text: T('第 ' + n + ' 章　', 'Chapter ' + n + ': ') + tx(c.t) }), el('span', { text: by[n].length + T(' 個', '') })]),
      el('ul', {}, by[n].map(row))]);
  }).concat(L.length ? [] : [el('p', { class: 'none', text: T('找不到。換個關鍵字，或按「全部」。', 'Nothing found. Try another word, or choose "All".') })]));
}
function row(t) {
  var li = el('li', { class: t.core ? 'core' : '' }), cover = function (k, kids) { var on = hide === k; return el('span', { class: k === 1 ? 'z' : 'e', lang: k === 1 ? 'zh-Hant' : 'en', role: on ? 'button' : null, tabindex: on ? '0' : null, 'aria-label': on ? T('翻開', 'Reveal') : null, onclick: function () { li.classList.add('open'); }, onkeydown: function (e) { if (on && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); li.classList.add('open'); } } }, kids); };
  var extra = [t.alt ? T('也叫 ', 'Also ') + t.alt : '', t.cn ? T('大陸譯名：', 'In mainland China: ') + t.cn : ''].filter(Boolean).join(T('。', '. '));
  li.append(cover(2, [el('b', { text: t.en })]), speaker(t.en), cover(1, [el('b', { text: t.zh })]), el('p', { class: 'm' }, [tx(t.m), extra ? el('small', { text: extra }) : null]), el('a', { class: 'go', href: '../' + K.ch[t.ch - 1].d + '/?lang=' + lang + '#' + t.id, title: tx(NAME[t.id]), 'aria-label': T('看片段 ', 'Open slice ') + t.id + ' ' + tx(NAME[t.id]), text: t.id })); return li;
}

/* ---------- ten questions ---------- */
function mix(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; } return a; }
function start(again) {
  var P = Array.isArray(again) ? again : pool(); if (!P.length) return; var L = mix(P).slice(0, 10);
  quiz = { n: 0, ok: 0, miss: [], L: L.map(function (t, k) { var o = mix(A.filter(function (x) { return x !== t && x.zh !== t.zh && x.ch === t.ch; })).slice(0, 3); return { t: t, rev: k % 2 === 1, o: mix([t].concat(o)), a: -1 }; }) };
  draw(); window.scrollTo(0, 0);
}
function drawQuiz() {
  var Q = quiz, x = Q.L[Q.n], back = el('button', { type: 'button', class: 'lk', text: T('回到名詞表', 'Back to the list'), onclick: function () { quiz = null; draw(); } });
  if (!x) {
    put(el('h1', { text: T('答對 ' + Q.ok + ' / ' + Q.L.length, Q.ok + ' of ' + Q.L.length + ' correct') }),
      el('p', { class: 'lead', text: Q.miss.length ? T('再看一次這幾個，然後重考。', 'Look at these again, then retry.') : T('全部答對。可以換一章，或打開「遮中文」再練一次。', 'All correct. Try another chapter, or hide a column and practice again.') }),
      Q.miss.length ? el('div', { class: 'tb h0' }, [el('section', {}, [el('ul', {}, Q.miss.map(row))])]) : null,
      el('p', { class: 'end2' }, [Q.miss.length ? el('button', { type: 'button', class: 'pri', text: T('重考答錯的 ' + Q.miss.length + ' 個', 'Retry the ' + Q.miss.length + ' you missed'), onclick: function () { start(Q.miss); } }) : null, el('button', { type: 'button', class: Q.miss.length ? 'sec' : 'pri', text: T('再考 10 題', 'Ten more'), onclick: function () { start(); } }), back])); return;
  }
  var t = x.t, done = x.a >= 0, ask = x.rev ? t.zh : t.en, nx = el('button', { type: 'button', class: 'pri', text: Q.n + 1 < Q.L.length ? T('下一題', 'Next') : T('看結果', 'See the result'), onclick: function () { Q.n++; drawQuiz(); } });
  put(
    el('div', { class: 'qh' }, [el('span', { text: T('第 ' + (Q.n + 1) + ' 題，共 ' + Q.L.length + ' 題', 'Question ' + (Q.n + 1) + ' of ' + Q.L.length) }), back]),
    el('h1', { class: 'qq' }, [el('span', { lang: x.rev ? 'zh-Hant' : 'en', text: ask }), x.rev ? null : speaker(t.en)]),
    el('p', { class: 'lead', text: x.rev ? T('英文是哪一個？', 'Which is the English term?') : T('中文是哪一個？', 'Which is the Chinese term?') }),
    el('div', { class: 'qo' }, x.o.map(function (o, k) { var right = o === t, c = done ? (right ? 'ok' : k === x.a ? 'no' : 'off') : ''; return el('button', { type: 'button', class: c, disabled: done, lang: x.rev ? 'en' : 'zh-Hant', text: x.rev ? o.en : o.zh, onclick: function () { x.a = k; if (right) Q.ok++; else Q.miss.push(t); drawQuiz(); } }); })),
    done ? el('div', { class: 'qa', role: 'status' }, [el('p', {}, [el('b', { class: x.o[x.a] === t ? 'good' : 'bad', text: x.o[x.a] === t ? T('答對了。', 'Correct. ') : T('答錯了。', 'Not quite. ') }), t.en + T('：', ': ') + t.zh]), el('p', { text: tx(t.m) }), nx]) : null);
  if (done) nx.focus({ preventScroll: true });
}
draw(); window.EOTERMS = { start: start, state: function () { return { quiz: quiz, ch: ch, core: core, hide: hide, n: pool().length, voice: voice && voice.name }; } };
})();
