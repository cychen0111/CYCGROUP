/* Homework and self-study: list, questions, email check, hand-in, results.
   The service address is COURSE.api (a Google Apps Script web app). Questions come from the service once an assignment opens; bank.js holds only titles and knowledge points. */
(function () {
'use strict';
var K = window.COURSE, BANK = window.BANK, API = K.api, q = new URLSearchParams(location.search), HW = q.get('hw');
if (HW && /^\d+$/.test(HW)) HW = 'hw' + HW; if (HW && !BANK[HW]) HW = null;
var store = {
  get: function (k, d) { try { var v = localStorage.getItem('eo.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set: function (k, v) { try { localStorage.setItem('eo.' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
  del: function (k) { try { localStorage.removeItem('eo.' + k); } catch (e) { /* private mode */ } }
};
var lang = q.get('lang') || store.get('lang', /^zh/i.test(navigator.language || 'zh') ? 'zh' : 'en'); if (lang !== 'en') lang = 'zh';
var T = function (a, b) { return lang === 'zh' ? a : b; }, tx = function (p) { return p == null ? '' : typeof p === 'string' ? p : p[lang === 'zh' ? 0 : 1]; };
function el(t, a, kids) {
  var e = document.createElement(t); a = a || {};
  Object.keys(a).forEach(function (k) { if (k === 'text') e.textContent = a[k]; else if (k === 'html') e.innerHTML = a[k]; else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), a[k]); else if (k === 'value') e.value = a[k]; else if (a[k] != null && a[k] !== false) e.setAttribute(k, a[k] === true ? '' : a[k]); });
  (kids || []).forEach(function (k) { if (k != null && k !== false) e.appendChild(typeof k === 'string' ? document.createTextNode(k) : k); }); return e;
}
var TF = { zh: 'zh-TW', en: 'en-GB' };
function day(t) { return new Intl.DateTimeFormat(TF[lang], { timeZone: 'Asia/Taipei', month: lang === 'zh' ? 'numeric' : 'short', day: 'numeric', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(t)); }
var IG = 'https://www.instagram.com/thedevicephysics/reel/';
var EXT = {
  /* rd: a reading guide on the references page. more: extra videos, for reference only: [YouTube id or a full address, 中文, English, length, knowledge points, 0 English / 1 I-Shou University, Chinese / 2 Chinese] */
  su1: {
    rd: ['a-semi', ['半導體簡史的年表和導讀', 'A short history of semiconductors: timeline and reading guide']],
    more: [['xzuy3czeao4', 'CH 29 馬克士威方程式與電磁波', "Maxwell's equations and electromagnetic waves", '10:08', '3', 1], ['dWN5jwE9HaA', '普通物理 36：原子物理', 'General Physics 36: atomic physics', '14:50', '4, 5', 1], ['cLP2CodMZ0E', '普通物理 37：分子與固體（能帶）', 'General Physics 37: molecules and solids (energy bands)', '15:46', '6', 1], ['9t7RM5LOTSg', '半導體英文 EP03：PN 接面', 'Semiconductor English EP03: the pn junction', '9:31', '7, 8', 1], ['WhNyURBiJcU', 'How transistors work（TED-Ed，中文字幕）', 'How transistors work (TED-Ed)', '4:53', '8', 0], ['_EIBApydilg', '半導體製程 6：微影', 'Semiconductor processing 6: lithography', '15:43', '9', 1], ['hLNNYzQPufk', '半導體製程 15：3D 元件與先進封裝', 'Semiconductor processing 15: 3D devices and advanced packaging', '14:44', '9, 10', 1], ['e0q8in3EWdM', '盧志遠院士另一場演講：半導體 IC 技術之峰迴路轉（中央研究院，2022）', 'Another lecture by Dr. Lu: turning points in IC technology (Academia Sinica, 2022)', '2:13:51', '1, 8, 9, 10', 2], ['zmNk3UwkVvU', '紀錄片《造山者：世紀的賭注》全片（2025，國語，英文字幕）', 'A Chip Odyssey: how Taiwan built its chip industry (documentary, 2025, in Chinese with English subtitles)', '1:46:02', '9', 0], [IG + 'DhS3hTKzPsP/', '第一顆電晶體是意外（Instagram 短影片，英文）', 'The first transistor was an accident (Instagram)', '1:15', '8', 0], [IG + 'Dg5If5rz3p4/', '手機關機後，照片存在哪裡？3D NAND（Instagram 短影片，英文）', 'Your phone is off. Where is your photo? 3D NAND (Instagram)', '1:02', '1, 9', 0], [IG + 'DhnmgboTUkz/', '「2 奈米」晶片的閘極其實是 12 奈米（Instagram 短影片，英文，標示 AI 內容）', 'A "2 nm" chip has a 12 nm gate (Instagram, labeled AI content)', '1:13', '9', 0]],
    yt: 'xWOr0qqHvTI', len: '2:07:14', t: ['盧志遠院士：半導體奇妙的旅程', 'Dr. Lu Chih-Yuan: The Wonderful Journey of Semiconductors (in Chinese)'], a: [['https://notebooklm.google.com/notebook/c903bedd-23a3-4d3b-ac16-ad58d022a585?artifactId=5c1c5aae-e922-4649-ae2d-7c672cbd2619', '中文 Podcast', 'Podcast in Chinese'], ['https://notebooklm.google.com/notebook/c903bedd-23a3-4d3b-ac16-ad58d022a585?artifactId=05935e73-d7e2-49b3-86a4-9fd8e3ce4415', '英文 Podcast', 'Podcast in English']], how: ['每個知識點都標了影片時間。看完那一段，就回答三題：是非、選擇、簡答。作答會自動存在這台裝置，可以分幾天完成。看不完影片時，可以先聽 Podcast 抓重點。', 'The lecture is in Chinese. If you do not read Chinese, listen to the English podcast, which covers the same lecture. Each knowledge point gives its time in the video. After that part, answer three questions: true or false, multiple choice and a short answer. Your answers are kept on this device, so you can spread the work over several days.'] },
  su2: {
    more: [['8-H6cG6FAL8', 'M01-04：為什麼電子需要波的描述', 'M01-04: why electrons need a wave description', '10:34', '3', 1], ['XCbh4LOswiQ', 'M01-05：侷限如何造成能量量子化', 'M01-05: how confinement makes energy levels', '10:14', '4', 1], ['UtAVh54jAjI', 'M01-01：矽的鍵結與晶格', 'M01-01: bonds and lattice of silicon', '10:02', '6', 1], ['cLP2CodMZ0E', '普通物理 37：分子與固體（能帶）', 'General Physics 37: molecules and solids (energy bands)', '15:46', '6, 7, 8', 1], ['R5eXmRYFo5Y', '半導體英文 EP02：能帶（band gap、donor、Fermi level）', 'Semiconductor English EP02: bands, donors and the Fermi level', '9:19', '7, 9', 1], ['33vbFFFn04k', 'How semiconductors work（Ben Eater，英文）', 'How semiconductors work (Ben Eater)', '15:51', '8, 10', 0], ['IcrBqCFLHIY', 'How Does a Transistor Work?（Veritasium，英文）', 'How Does a Transistor Work? (Veritasium)', '6:00', '10', 0]],
    yt: '-lHXZk5M6cI', len: '32:41', t: ['The Actual Reason Semiconductors Are Different From Conductors and Insulators（ProjectsInFlight，英文）', 'The Actual Reason Semiconductors Are Different From Conductors and Insulators (ProjectsInFlight)'], a: [['https://www.bilibili.com/video/BV1Jhh46REP6/', '中文配音版（Bilibili）', 'Dubbed in Chinese (Bilibili)']], how: ['影片 33 分鐘。每個知識點都標了影片時間，看完那一段，就回答三題：是非、選擇、簡答。作答會自動存在這台裝置。', 'The video lasts 33 minutes. Each knowledge point gives the time in the video. Watch that part and answer three questions: true or false, multiple choice and a short answer. Your answers are kept on this device.'] }
};
var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z" fill="currentColor"/></svg>';

/* ---------- talking to the service ---------- */
function api(o, ms) {
  var c = new AbortController(), t = setTimeout(function () { c.abort(); }, ms || 30000);
  return fetch(API, { method: 'POST', body: JSON.stringify(Object.assign({ lang: lang }, o)), signal: c.signal, redirect: 'follow' }).then(function (r) { return r.json(); }).catch(function () { return { ok: false, err: 'net', msg: ['連不上作業系統。請檢查網路後再試一次，作答還留在這台裝置上。', 'Cannot reach the homework system. Check your connection and try again. Your answers are still on this device.'] }; }).then(function (r) { clearTimeout(t); if (!r.ok && r.err === 'login') { store.del('tok'); tok = null; me = null; } return r; });
}
var tok = store.get('tok', null), me = null, info = null, quiz = null, D = store.get('hw.' + HW, { a: {} }), view = -1, busy = '', note = null, form = store.get('me', { sid: '', name: '', email: '' }), sent = false;

/* ---------- page frame ---------- */
var app = document.getElementById('app'), bar = el('header', { class: 'bar' }), main = el('main', { class: 'hw', id: 'main' }); app.append(bar, main);
function buildBar() {
  var t = HW ? tx(BANK[HW].t) : T('作業與自主學習', 'Homework and self-study'); document.title = t + ' | ' + tx(K.title); document.documentElement.lang = lang === 'zh' ? 'zh-Hant-TW' : 'en';
  bar.replaceChildren(el('a', { class: 'home', href: '../?lang=' + lang, text: tx(K.title) }), el('a', { class: 'chn', href: '?lang=' + lang, style: 'text-decoration:none;display:flex;align-items:center', text: T('作業與自主學習', 'Homework and self-study') }),
    el('div', { class: 'tools' }, [el('div', { class: 'lang', role: 'group', 'aria-label': '語言 Language' }, [el('button', { 'aria-pressed': String(lang === 'zh'), lang: 'zh-Hant', text: '中文', onclick: function () { setLang('zh'); } }), el('button', { 'aria-pressed': String(lang === 'en'), lang: 'en', text: 'EN', onclick: function () { setLang('en'); } })])]));
}
function setLang(l) { if (l === lang) return; lang = l; store.set('lang', l); var u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(null, '', u); render(); }
function color(id) { var n = /^hw(\d+)$/.exec(id); return n ? K.ch[n[1] - 1].c : '#8fa2b6'; }
function keyc(id) { var n = /^hw(\d+)$/.exec(id); return n ? K.ch[n[1] - 1].k : '#47596e'; }
function label(s) { return { soon: T('還沒開放', 'Not open yet'), open: T('開放中', 'Open'), late: T('可以遲交', 'Late hand-in'), closed: T('已截止', 'Closed') }[s] || ''; }
function plan(id) { var p = K.tasks[id]; return { id: id, t: BANK[id].t, open: +new Date(p[0]), due: +new Date(p[1]), max: 3 }; }
/* planned here, but not yet in the teacher's sheet */
function soon(id) { return Object.assign(plan(id), { st: 'soon' }); }
function missing(id) { return BANK[id] && K.tasks[id] && info && !info.list.some(function (t) { return t.id === id; }); }

/* ---------- list ---------- */
function drawList() {
  var L = info ? info.list.concat(Object.keys(K.tasks).filter(missing).map(soon)) : Object.keys(K.tasks).map(plan), best = (info && info.best) || {};
  put([el('h1', { text: T('作業與自主學習', 'Homework and self-study') }),
    el('p', { class: 'lead', text: T('十一章作業加兩個自主學習單元，佔學期成績 40%。用海大信箱驗證一次，這台裝置就能繳交整學期的作業。截止前每份可以交三次，採計最高分。', 'Eleven chapter homeworks and two self-study units make up 40% of the grade. Verify your NTOU email once and you can hand in from this device all semester. Before the deadline you have three attempts, and the best one counts.') }),
    !API ? offline() : null, note, me ? who() : null,
    el('ul', { class: 'tl' }, L.map(function (t) {
      var b = best[t.id], st = t.st;
      return el('li', {}, [el('a', { href: '?hw=' + t.id + '&lang=' + lang, style: '--c:' + color(t.id) }, [el('span', { class: 'n', text: tx(t.t) }), el('span', { class: 'd', text: (API ? T('截止 ', 'Due ') : T('預定截止 ', 'Planned deadline ')) + (t.due ? day(t.due) : '') }),
        el('span', { class: 'r' }, [b ? el('b', { text: b.s == null ? T('批改中', 'Grading') : b.s + ' / ' + b.full }) : null, el('span', { class: 'st-' + st, text: b ? T('已交 ' + b.n + ' 次', b.n + (b.n > 1 ? ' attempts' : ' attempt')) : label(st) })])])]);
    }))]);
}
function put(k) { main.replaceChildren.apply(main, k.filter(Boolean)); }
function offline() { return el('div', { class: 'msg' }, [el('p', { text: T('線上繳交還沒開放。現在可以先看題目；開放後，用海大信箱驗證就能繳交。', 'Online hand-in is not open yet. You can read the questions now. Once it opens, verify your NTOU email to hand in.') })]); }
function who() { return el('div', { class: 'who' }, [el('span', {}, [T('已驗證：', 'Verified: '), el('b', { text: me.name + '　' + me.sid }), '　' + me.email]), el('button', { class: 'lk', text: T('不是我，登出', 'Not me, sign out'), onclick: function () { var t = tok; store.del('tok'); tok = null; me = null; if (quiz) quiz.subs = []; view = -1; api({ a: 'logout', token: t }); load(); } })]); }

/* ---------- one homework ---------- */
function shown() { return (quiz && quiz.q) || []; }
function subs() { return (quiz && quiz.subs) || []; }
function canSend() { return API && me && quiz && (quiz.task.st === 'open' || quiz.task.st === 'late') && subs().length < quiz.task.max; }
function drawTask() {
  var t = quiz ? quiz.task : plan(HW), X = EXT[HW], QS = shown(), S = subs(), cur = view >= 0 ? S[view] : null, B = BANK[HW], kids = [], sc = window.scrollY;
  document.documentElement.style.setProperty('--acc', color(HW)); document.documentElement.style.setProperty('--acck', keyc(HW));
  kids.push(el('h1', { text: tx(B.t) }), el('p', { class: 'facts' }, [el('span', {}, [T(API ? '截止：' : '預定截止：', API ? 'Due: ' : 'Planned deadline: '), el('b', { text: day(t.due) })]), t.st ? el('b', { class: 'st-' + t.st, text: label(t.st) }) : null, el('span', { text: T('滿分 100 分，可以交 ' + t.max + ' 次', '100 points, ' + t.max + ' attempts') }), me ? el('span', { text: T('已交 ' + S.length + ' 次', S.length + ' handed in') }) : null]));
  if (t.st === 'late') kids.push(el('div', { class: 'msg' }, [el('p', { text: T('已經過了截止時間。現在繳交，分數以 ' + t.off + '% 計算' + (t.lateDue ? '，最晚到 ' + day(t.lateDue) : '') + '。', 'The deadline has passed. Work handed in now counts ' + t.off + '%' + (t.lateDue ? ', until ' + day(t.lateDue) : '') + '.') })]));
  if (!API) kids.push(offline()); if (note) kids.push(note);
  var film = X ? [el('p', { class: 'lead', text: tx(X.how) }), el('div', { class: 'vids' }, [screen(X), el('div', { class: 'alt' }, [el('a', { href: 'https://www.youtube.com/watch?v=' + X.yt, target: '_blank', rel: 'noopener', text: T('在 YouTube 開啟（' + X.len + '）', 'Open on YouTube (' + X.len + ')') })].concat(X.a.map(function (v) { return el('a', { href: v[0], target: '_blank', rel: 'noopener', text: T(v[1], v[2]) }); }))), QS.length ? null : parts(X), extra(X)])] : [];
  if (t.st === 'soon') { kids.push(el('div', { class: 'msg' }, [el('p', { text: T('這份作業 ' + day(t.open) + ' 開放。', 'This homework opens on ' + day(t.open) + '.') })])); kids.push.apply(kids, film); put(kids); return; }
  if (API && quiz) kids.push(me ? who() : idForm());
  if (S.length) kids.push.apply(kids, result(cur || S[S.length - 1], S));
  kids.push.apply(kids, film);
  if (!QS.length) { put(kids); window.scrollTo(0, sc); return; }
  var num = 0, draw = function (x) { num++; return question(x, num, cur); };
  if (B.k) B.k.forEach(function (k, i) {
    var g = QS.filter(function (x) { return x.id.slice(0, -1) === 'k' + (i + 1); });
    kids.push(el('section', { class: 'qg' }, [el('h2', {}, [el('i', { text: T('知識點 ', 'Point ') + (i + 1) }), el('span', { text: tx(k.k) })]), k.s != null ? el('button', { class: 'seg2', text: T('看這一段 ', 'Watch this part, ') + hms(k.s) + '–' + hms(k.e), onclick: function () { playAt(X, k.s, k.e); } }) : null, el('details', {}, [el('summary', { text: T('提示', 'Hint') }), el('p', { text: tx(k.h) })])].concat(g.map(draw))));
  }); else kids.push(el('section', { class: 'qg' }, [el('h2', { text: T('題目', 'Questions') })].concat(QS.map(draw))));
  kids.push(sendBar(t, QS, S)); put(kids); window.scrollTo(0, sc); tick();
}
function screen(X) { var s = el('div', { class: 'scr', id: 'scr' }); s.append(el('button', { html: PLAY + '<span></span>', onclick: function () { playAt(X); } })); s.querySelector('span').textContent = tx(X.t); return s; }
var mvOpen = false, ptOpen = true;
function hms(s) { var h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return (h ? h + ':' + ('0' + m).slice(-2) : m) + ':' + ('0' + s % 60).slice(-2); }
function parts(X) { /* where each knowledge point is in the video: shown until the questions are on the page */
  var k = BANK[HW].k || []; if (!k.length || k[0].s == null) return null;
  return el('details', { class: 'mv', open: ptOpen, ontoggle: function () { ptOpen = this.open; } }, [el('summary', { text: T(k.length + ' 個知識點和影片時間', k.length + ' knowledge points and their times') }), el('ul', {}, k.map(function (p, i) { return el('li', {}, [el('button', { onclick: function () { playAt(X, p.s, p.e); } }, [el('span', { text: (i + 1) + T('　', '. ') + tx(p.k) }), el('small', { text: hms(p.s) + '–' + hms(p.e) })])]); }))]);
}
function extra(X) {
  return el('details', { class: 'mv', open: mvOpen, ontoggle: function () { mvOpen = this.open; } }, [el('summary', { text: T('補充影片 ' + X.more.length + ' 部（參考用，不計分）', X.more.length + ' extra videos (for reference, not graded)') }),
    el('p', { text: T('哪個知識點不熟，就看對應的影片。普通物理、半導體英文、製程和 M01 系列由義守大學電子工程學系陳柏勳老師團隊製作。' + (X.more.some(function (v) { return v[0].indexOf(IG) === 0; }) ? 'Instagram 短影片由 The Device Physics 製作，會開新分頁。跳出註冊視窗時，先試著按 X 關掉。' : ''), 'Watch the one for the point you find hard. The series marked I-Shou are by Prof. Chen Po-Hsun and his team, I-Shou University.' + (X.more.some(function (v) { return v[0].indexOf(IG) === 0; }) ? ' The Instagram videos are by The Device Physics and open in a new tab. If a sign-up window appears, try closing it with the X.' : '')) }),
    el('ul', {}, X.more.map(function (v) { var web = /^https:/.test(v[0]); return el('li', {}, [el(web ? 'a' : 'button', web ? { href: v[0], target: '_blank', rel: 'noopener' } : { onclick: function () { watch(v); } }, [el('span', { text: T(v[1], v[2] + (v[5] ? ' (in Chinese' + (v[5] === 1 ? ', I-Shou' : '') + ')' : '')) }), el('small', { text: (v[3] ? v[3] + T('，', ', ') : '') + T('知識點 ', 'point ') + (lang === 'zh' ? v[4].replace(/, /g, '、') : v[4]) })]), K.cut[v[0]] ? el('details', { class: 'cuts' }, [el('summary', { text: T('分段時間，共 ' + K.cut[v[0]].length + ' 段', K.cut[v[0]].length + ' parts with their times') }), el('ol', {}, K.cut[v[0]].map(function (x) { return el('li', {}, [el('button', { onclick: function () { watch(v, x[0]); } }, [el('b', { text: hms(x[0]) }), el('span', { text: T(x[1], x[2]) })])]); }))]) : null]); })),
    X.rd ? el('p', {}, [T('想用讀的：', 'Prefer to read? '), el('a', { href: '../refs/?lang=' + lang + '#' + X.rd[0], text: tx(X.rd[1]) })]) : null]);
}
function watch(v, at) {
  var page = 'https://www.youtube.com/watch?v=' + v[0] + (at ? '&t=' + at + 's' : ''), t = T(v[1], v[2]);
  var d = el('dialog', { class: 'film', 'aria-label': t }, [el('div', { class: 'fh' }, [el('p', { text: t }), el('a', { href: page, target: '_blank', rel: 'noopener', text: T('在 YouTube 開啟', 'Open on YouTube') }), el('button', { title: T('關閉影片', 'Close the video'), 'aria-label': T('關閉影片', 'Close the video'), html: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>', onclick: function () { d.close(); } })]),
    el('div', { class: 'fr' }, [el('iframe', { src: 'https://www.youtube-nocookie.com/embed/' + v[0] + '?autoplay=1&rel=0&cc_load_policy=1&cc_lang_pref=' + T('zh-TW', 'en') + '&hl=' + T('zh-TW', 'en') + (at ? '&start=' + at : ''), title: t, allow: 'autoplay; encrypted-media; fullscreen; picture-in-picture', referrerpolicy: 'strict-origin-when-cross-origin', allowfullscreen: true })])]);
  d.addEventListener('close', function () { d.remove(); }); d.addEventListener('click', function (e) { if (e.target === d) d.close(); }); document.body.append(d); d.showModal();
}
function playAt(X, a, b) { var s = document.getElementById('scr'); s.replaceChildren(el('iframe', { src: 'https://www.youtube-nocookie.com/embed/' + X.yt + '?autoplay=1&rel=0&hl=' + T('zh-TW', 'en') + (a != null ? '&start=' + a : '') + (b != null ? '&end=' + b : ''), title: tx(X.t), allow: 'autoplay; encrypted-media; fullscreen; picture-in-picture', referrerpolicy: 'strict-origin-when-cross-origin', allowfullscreen: true })); s.scrollIntoView({ block: 'center' }); }

function question(x, n, cur) {
  var edit = !cur, v = cur ? cur.ans[x.id] : D.a[x.id], lock = !edit || (x.t === 'num' && !me), name = 'a_' + x.id, set = function (val) { D.a[x.id] = val; D.t = Date.now(); store.set('hw.' + HW, D); tick(); };
  var head = [el('span', { class: 'no', text: String(n) }), tx(x.q), el('span', { class: 'pt', text: T(x.p + ' 分', x.p + (x.p === 1 ? ' point' : ' points')) })], box;
  if (x.t === 'mc' || x.t === 'tf') {
    var os = x.t === 'tf' ? [['T', T('是（正確）', 'True')], ['F', T('非（錯誤）', 'False')]] : x.o.map(function (o, i) { return ['ABCD'[i], tx(o)]; });
    box = el('fieldset', { disabled: lock }, [el('legend', {}, head), el('div', { class: 'an ' + x.t }, os.map(function (o) { return el('label', { class: 'op2' }, [el('input', { type: 'radio', name: name, value: o[0], checked: v === o[0], onchange: function () { set(o[0]); } }), el('span', { text: (x.t === 'mc' ? o[0] + '. ' : '') + o[1] })]); }))]);
  } else if (x.t === 'num') {
    var inp = el('input', { type: 'text', inputmode: 'text', autocomplete: 'off', id: name, disabled: lock, maxlength: 30, value: v || '', oninput: function () { set(inp.value); } });
    box = el('div', {}, [el('label', { class: 'lb', for: name }, head), el('div', { class: 'an' }, [el('div', { class: 'nu' }, [inp, el('span', { text: x.u })]), edit && !me ? el('p', { class: 'note', text: T('驗證信箱後，這一題會換成你自己的數字，才能填答案。', 'After you verify your email this question gets your own numbers, and you can answer it.') }) : null])]);
  } else {
    var c = el('p', { class: 'cnt' }), ta = el('textarea', { id: name, disabled: lock, maxlength: x.mx, oninput: function () { set(ta.value); c.textContent = ta.value.length + ' / ' + x.mx; } }); ta.value = v || ''; c.textContent = (v || '').length + ' / ' + x.mx;
    box = el('div', {}, [el('label', { class: 'lb', for: name }, head), el('div', { class: 'an' }, [ta, c])]);
  }
  return el('div', { class: 'q', id: x.id }, [box, cur ? feedback(x, cur) : null]);
}
function feedback(x, s) {
  var k = s.key && s.key[x.id], ps = [], c = '';
  if (x.t !== 'sa') { var ok = s.res[x.id]; c = ok ? 'good' : 'miss'; ps.push(el('p', {}, [el('b', { text: ok ? T('答對了。', 'Correct.') : T('這一題不對。', 'Not correct.') }), k && !ok ? ' ' + T('答案：', 'Answer: ') + (x.t === 'tf' ? (k.a === 'T' ? T('是', 'True') : T('非', 'False')) : k.a) : ''])); if (k) ps.push(el('p', { text: tx(k.w) })); }
  else { var d = s.sa[x.id] || {}; if (d.s == null) ps.push(el('p', { html: '<span class="spin"></span>' }, [T('批改中', 'Being graded')])); else { c = d.s >= x.p * .6 ? 'good' : ''; ps.push(el('p', {}, [el('b', { text: d.s + ' / ' + x.p + T(' 分', '') }), d.by === 'ai' ? T('（AI 初評，老師可以調整）', ' (first grade by AI, the teacher may change it)') : T('（老師評分）', ' (graded by the teacher)')])); } if (d.c) ps.push(el('p', { text: d.c })); if (d.tc) ps.push(el('p', { text: T('老師：', 'Teacher: ') + d.tc })); if (k && tx(k.w)) ps.push(el('p', { text: T('參考答案：', 'Sample answer: ') + tx(k.w) })); }
  return el('div', { class: 'fb ' + c }, ps);
}
function result(s, S) {
  var wait = s.st === '待批改', i = S.indexOf(s), best = S.reduce(function (a, x) { return x.total != null && (a == null || x.total > a) ? x.total : a; }, null);
  return [el('div', { class: 'score', role: 'status' }, [el('div', { class: 'big', html: (s.total == null ? s.obj : s.total) + ' <small>/ ' + s.full + '</small>' }), el('p', {}, [el('b', { text: T('第 ' + s.nth + ' 次繳交', 'Attempt ' + s.nth) + (s.late ? T('（遲交）', ' (late)') : '') }), ' ' + day(s.at)]),
    el('p', wait ? { html: busy === 'grade' ? '<span class="spin"></span>' : '' } : {}, [wait ? (busy === 'grade' ? T('選擇和計算已經批改。簡答由 AI 批改中，大約需要 30 秒。', 'Objective questions are graded. AI is grading your written answers, which takes about 30 seconds.') : T('作答已經存好。簡答在排隊等批改，批好後這一頁會自動更新，也可以晚一點再回來看。', 'Your work is saved. Your written answers are in the queue. This page updates when they are graded, or you can check again later.')) : T('目前最高 ' + best + ' 分。', 'Best so far: ' + best + '.')])]),
    el('div', { class: 'tabs', role: 'group', 'aria-label': T('繳交紀錄', 'Attempts') }, S.map(function (x, j) { return el('button', { 'aria-pressed': String(view >= 0 && i === j), text: T('看第 ' + x.nth + ' 次', 'See attempt ' + x.nth), onclick: function () { view = j; drawTask(); } }); }).concat(canSend() ? [el('button', { 'aria-pressed': String(view < 0), text: T('再作答一次', 'Try again'), onclick: function () { view = -1; if (!Object.keys(D.a).length) D.a = Object.assign({}, S[S.length - 1].ans); drawTask(); } })] : []))];
}
var left;
function sendBar(t, QS, S) {
  if (view >= 0) return el('div', {}); left = el('p', { class: 'note' }); var e = el('p', { class: 'err', role: 'alert' });
  var b = el('button', { class: 'pri', id: 'send', disabled: !canSend() || busy === 'send', html: busy === 'send' ? '<span class="spin"></span>' : '' }, [busy === 'send' ? T('繳交中', 'Handing in') : T('繳交', 'Hand in')]);
  b.addEventListener('click', function () {
    var miss = QS.filter(function (x) { return !String(D.a[x.id] || '').trim(); }).length; if (miss && b.dataset.sure !== '1') { b.dataset.sure = '1'; e.textContent = T('還有 ' + miss + ' 題沒作答。確定要交，請再按一次「繳交」。', miss + ' questions are still empty. Press "Hand in" again if you are sure.'); return; }
    busy = 'send'; var key = D.key || (D.key = Date.now().toString(36) + Math.random().toString(36).slice(2, 8)); store.set('hw.' + HW, D); b.disabled = true; b.innerHTML = '<span class="spin"></span>'; b.append(T('繳交中', 'Handing in'));
    api({ a: 'submit', token: tok, hw: HW, ans: D.a, key: key }, 45000).then(function (r) { busy = ''; if (!r.ok) { if (r.err === 'login') { note = bad(r); return load(); } b.disabled = false; b.textContent = T('繳交', 'Hand in'); e.textContent = tx(r.msg); return; } delete D.key; store.set('hw.' + HW, D); note = null; if (r.pend) busy = 'grade'; return refresh(-2).then(function () { window.scrollTo(0, 0); if (r.pend) gradeNow(r.id); }); });
  });
  return el('div', { class: 'send' }, [b, left, !API ? el('p', { class: 'note', text: T('線上繳交還沒開放。', 'Online hand-in is not open yet.') }) : !me && quiz ? el('p', { class: 'note' }, [el('a', { href: '#id', text: T('先驗證信箱才能繳交', 'Verify your email before handing in') })]) : S.length >= t.max ? el('p', { class: 'note', text: T(t.max + ' 次機會已經用完。', 'You have used all ' + t.max + ' attempts.') }) : t.st === 'closed' ? el('p', { class: 'note', text: T('已經截止。', 'The deadline has passed.') }) : null, e]);
}
function tick() { if (!left) return; var Q = shown(), n = Q.filter(function (x) { return String(D.a[x.id] || '').trim(); }).length; left.textContent = T('已作答 ' + n + ' / ' + Q.length + ' 題，自動存在這台裝置。', n + ' of ' + Q.length + ' answered. Saved on this device.'); }
function gradeNow(id) { busy = 'grade'; api({ a: 'grade', token: tok, id: id }, 150000).then(function () { busy = ''; return refresh(view); }).then(function () { again(id, 0); }); }
/* still waiting (the AI is busy or out of quota): look again every minute or so while this page is open */
function again(id, n) {
  var here = function () { return view >= 0 && quiz && quiz.subs && quiz.subs[view] && quiz.subs[view].id === id && quiz.subs[view].st === '待批改'; };
  if (!here() || n > 12) return;
  setTimeout(function () { if (!here() || busy) return; api({ a: 'grade', token: tok, id: id }, 150000).then(function (r) { if (!here() || busy) return; if (r.ok && r.sub && r.sub.st !== '待批改') refresh(view); else again(id, n + 1); }); }, 50000 + Math.random() * 30000);
}
function bad(r) { return el('div', { class: 'msg bad', role: 'alert' }, [el('p', { text: tx(r.msg) })]); }

/* ---------- email check ---------- */
function field(k, lab, type, ph, ac) { var i = el('input', { type: type, id: 'f_' + k, autocomplete: ac || 'off', placeholder: ph, value: form[k] || '', oninput: function () { form[k] = i.value; store.set('me', form); } }); return el('div', { class: k === 'email' ? 'full' : '' }, [el('label', { for: 'f_' + k, text: lab }), i]); }
function idForm() {
  var e = el('p', { class: 'err', role: 'alert' }), dom = (info && info.dom) || 'ntou.edu.tw', go = function (b, o, f) { b.disabled = true; e.textContent = ''; api(o).then(function (r) { b.disabled = false; if (!r.ok) { e.textContent = tx(r.msg); return; } f(r); }); };
  if (sent) {
    var c = el('input', { type: 'tel', id: 'f_code', inputmode: 'numeric', autocomplete: 'one-time-code', maxlength: 6 }), b2 = el('button', { class: 'pri', text: T('確認', 'Confirm') });
    var ok = function () { go(b2, { a: 'verify', email: form.email, code: c.value }, function (r) { tok = r.token; me = r.me; store.set('tok', tok); sent = false; note = null; load(); }); }; b2.addEventListener('click', ok); c.addEventListener('keydown', function (x) { if (x.key === 'Enter') ok(); });
    return el('section', { class: 'id', id: 'id' }, [el('h2', { text: T('輸入驗證碼', 'Enter the code') }), el('p', { class: 'note', text: T('六位數驗證碼已經寄到 ' + form.email + '，10 分鐘內有效。收不到時，請看垃圾郵件。', 'A six-digit code was sent to ' + form.email + '. It works for 10 minutes. If you cannot find it, check your spam folder.') }), el('div', { class: 'row', style: 'margin-top:.9rem' }, [el('div', { class: 'code' }, [el('label', { for: 'f_code', text: T('驗證碼', 'Code') }), c]), b2, el('button', { class: 'lk', text: T('改信箱或重寄', 'Change email or resend'), onclick: function () { sent = false; drawTask(); } })]), e]);
  }
  var ag = el('input', { type: 'checkbox', id: 'f_ag' }), b = el('button', { class: 'pri', text: T('寄驗證碼', 'Send the code') });
  b.addEventListener('click', function () { go(b, { a: 'code', sid: form.sid, name: form.name, email: form.email, agree: ag.checked }, function () { sent = true; drawTask(); var i = document.getElementById('f_code'); if (i) i.focus(); }); });
  return el('section', { class: 'id', id: 'id' }, [el('h2', { text: T('先驗證海大信箱', 'Verify your NTOU email first') }), el('p', { class: 'note', text: T('每台裝置整學期只要做一次。', 'You do this once per device for the whole semester.') }), el('div', { class: 'g' }, [field('sid', T('學號', 'Student ID'), 'text', ''), field('name', T('姓名', 'Name'), 'text', '', 'name'), field('email', T('海大信箱', 'NTOU email'), 'email', '@' + dom, 'email'),
    el('div', { class: 'full' }, [el('label', { class: 'ag', for: 'f_ag' }, [ag, el('span', { text: T('我看過下面的說明，同意老師這樣使用我的資料。', 'I have read the notice below and agree that the teacher uses my data this way.') })]), info && info.note ? el('p', { class: 'note', style: 'margin:.35rem 0 0 2.05rem', text: tx(info.note) }) : null]), el('div', { class: 'full' }, [b, e])])]);
}

/* ---------- loading ---------- */
function refresh(v) { return api({ a: 'quiz', hw: HW, token: tok }).then(function (r) { if (!r.ok) { note = bad(r); } else { quiz = r; me = r.me || null; view = v === -2 ? r.subs.length - 1 : v; } render(); return r; }); }
function load() {
  if (!API) { render(); return; } render();
  if (!HW) { api(tok ? { a: 'mine', token: tok } : { a: 'info' }).then(function (r) { if (!r.ok && r.err === 'login') return api({ a: 'info' }); return r; }).then(function (r) { if (r.ok) { info = r; me = r.me || null; note = null; } else note = bad(r); render(); }); return; }
  Promise.all([info ? null : api({ a: 'info' }), api({ a: 'quiz', hw: HW, token: tok })]).then(function (a) { if (a[0] && a[0].ok) info = a[0]; var r = a[1]; if (!r.ok && r.err === 'login') return api({ a: 'quiz', hw: HW }).then(use); use(r); });
  function use(r) { if (!r.ok && r.err === 'nohw' && missing(HW)) { quiz = { task: soon(HW), q: [], subs: [] }; render(); return; } if (!r.ok) note = bad(r); else { quiz = r; me = r.me || null; if (r.subs && r.subs.length) { view = r.subs.length - 1; var w = r.subs[view]; if (w.st === '待批改') { busy = 'grade'; render(); gradeNow(w.id); return; } } } render(); }
}
function render() { buildBar(); if (HW) drawTask(); else drawList(); }
load(); window.EOHW = { api: api, state: function () { return { quiz: quiz, me: me, info: info, view: view, D: D }; } };
})();
