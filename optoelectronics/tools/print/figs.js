/* Which step of each slice goes on paper. s: step, p: settings changed for paper, t: time in seconds, sim: seconds to run first (moving electrons and photons),
   w, h: size in css pixels (a smaller w makes the labels larger), dark: keep the dark stage, full: across the page */
window.FIGS = {
  '1.1': { s: 4 }, '1.2': { s: 2, w: 660 }, '1.3': { s: 3, sim: 6, w: 660 }, '1.4': { s: 3 }, '1.5': { s: 2 }, '1.6': { s: 3 }, '1.7': { s: 3 }, '1.8': { s: 3 }, '1.9': { s: 1 }, '1.10': { s: 3, dark: 1 }, '1.11': { s: 2 },
  '2.1': { s: 3 }, '2.2': { s: 3 }, '2.3': { s: 3 }, '2.4': { s: 3 }, '2.5': { s: 1 }, '2.6': { s: 2, h: 385 }, '2.7': { s: 3 }, '2.8': { s: 3 }, '2.9': { s: 1 },
  '3.1': { s: 2 }, '3.2': { s: 2 }, '3.3': { s: 3 }, '3.4': { s: 3 }, '3.5': { s: 2 }, '3.6': { s: 2 }, '3.7': { s: 1 }, '3.8': { s: 1, h: 372 }, '3.9': { s: 2 }, '3.10': { s: 2 },
  '4.1': { s: 4 }, '4.2': { s: 2 }, '4.3': { s: 2 }, '4.4': { s: 1 }, '4.5': { s: 2 }, '4.6': { s: 2 }, '4.7': { s: 3, h: 390 }, '4.8': { s: 4 }, '4.9': { s: 2 },
  '5.1': { s: 3 }, '5.2': { s: 4 }, '5.3': { s: 1 }, '5.4': { s: 1, full: 1, w: 720, h: 300 }, '5.5': { s: 2 }, '5.6': { s: 2 }, '5.7': { s: 3 }, '5.8': { s: 2 }, '5.9': { s: 3 }, '5.10': { s: 3 },
  '6.1': { s: 1, w: 680 }, '6.2': { s: 1, sim: 4, w: 660 }, '6.3': { s: 4, sim: 4 }, '6.4': { s: 3, sim: 4 }, '6.5': { s: 2 }, '6.6': { s: 2 }, '6.7': { s: 1 }, '6.8': { s: 4 }, '6.9': { s: 3 },
  '7.1': { s: 1 }, '7.2': { s: 1 }, '7.3': { s: 3, w: 660 }, '7.4': { s: 3 }, '7.5': { s: 3, w: 660 }, '7.6': { s: 3 }, '7.7': { s: 3 }, '7.8': { s: 2 }, '7.9': { s: 3 }, '7.10': { s: 3 },
  '8.1': { s: 1 }, '8.2': { s: 2 }, '8.3': { s: 3 }, '8.4': { s: 2 }, '8.5': { s: 2 }, '8.6': { s: 3 }, '8.7': { s: 3 }, '8.8': { s: 1 }, '8.9': { s: 2 },
  '9.1': { s: 1, dark: 1 }, '9.2': { s: 3 }, '9.3': { s: 3 }, '9.4': { s: 2 }, '9.5': { s: 1, w: 680 }, '9.6': { s: 1 }, '9.7': { s: 3 }, '9.8': { s: 1, dark: 1 }, '9.9': { s: 1 }, '9.10': { s: 3, t: .4 }, '9.11': { s: 3, p: { V: 3 }, t: 1.1, w: 560, h: 326 }, '9.12': { s: 3, p: { V: 2 }, w: 560, h: 322 },
  '10.1': { s: 2 }, '10.2': { s: 2 }, '10.3': { s: 1 }, '10.4': { s: 2, w: 660 }, '10.5': { s: 3, w: 680 }, '10.6': { s: 1 }, '10.7': { s: 2 },
  '11.1': { s: 3 }, '11.2': { s: 2 }, '11.3': { s: 1 }, '11.4': { s: 4 }, '11.5': { s: 3, w: 650 }, '11.6': { s: 3, w: 440, h: 330 }, '11.7': { s: 1 }, '11.8': { s: 3 }
};
/* Drawn only for paper: on screen these happen one after another */
window.PAPER = {
  /* the three ways light and an atom exchange energy, side by side */
  '5.1': function (g) {
    var W = g.W, H = g.H, C = g.C, c = window.wl(630), y1 = H * .6, y2 = H * .24, o = { len: 46, L: 13, A: 9, w: 3 }, n = [['Absorption', 'the photon disappears', 'and the electron goes up'], ['Spontaneous emission', 'falls by itself: random', 'time and direction'], ['Stimulated emission', 'one photon in, two', 'identical photons out']];
    n.forEach(function (t, i) {
      var cx = W * (1 + 2 * i) / 6, hw = 58, ym = (y1 + y2) / 2, up = i === 0; if (i) g.line(W * i / 3, H * .08, W * i / 3, H * .95, C.faint, 1.2);
      g.line(cx - hw, y1, cx + hw, y1, '#fff', 3.5); g.line(cx - hw, y2, cx + hw, y2, '#fff', 3.5); if (i === 0) { g.text('E₁', cx - hw - 16, y1, { s: 18, w: 600 }); g.text('E₂', cx - hw - 16, y2, { s: 18, w: 600 }); }
      g.circ(cx, (up ? y1 : y2) - 11, 9, { c: C.e, w: 2.2, f: C.bg }); g.circ(cx, (up ? y2 : y1) - 11, 9, { f: C.e, c: C.e }); g.arrow(cx, up ? y1 - 26 : y2 + 10, cx, up ? y2 + 12 : y1 - 30, C.dim, 2.4);
      if (i === 0) g.photon(cx - 64, ym + 6, 0, c, o); if (i === 1) g.photon(cx + 62, ym - 12, -.55, c, o); if (i === 2) { g.photon(cx - 64, ym + 6, 0, c, o); g.photon(cx + 60, ym - 14, 0, c, o); g.photon(cx + 60, ym + 20, 0, c, o); }
      g.text(t[0], cx, H * .75, { s: 20, w: 700, c: C.warm }); g.text(t[1], cx, H * .84, { s: 16, c: C.ink }); g.text(t[2], cx, H * .905, { s: 16, c: C.ink });
    });
    g.text('hν = E₂ − E₁', W / 6, H * .09, { s: 18, w: 600, c: c });
  }
};
