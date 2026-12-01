/* ============================================================
   widget: plan-pictures                              (Chapter 11, Act 1)
   The source deck's own Act 1 figures redrawn in the manner of Ch 10's
   pg-pictures: plain figure panels, no bar, stepped with the deck's →
   key, every step redrawn from scratch. The slide supplies the caption;
   a mode labels only the few things named below.

   mode "bill"       source p. 29 — the sample-count bill, schematic:
                     cumulative reward 0–6000 against environment steps on a
                     log axis 10^3 … 10^9, a dashed reference level at 4500.
                     Step 0 the pure model-based curve in green, 10^4 … 10^5,
                     climbing to about 500 and stopping, a brace under the
                     axis "pure model-based, about 10 minutes of real time";
                     step 1 the model-free curve in blue, 10^5 … 10^8,
                     reaching the dashed line, brace "model-free training,
                     about 10 days"; step 2 the hybrid in red, reaching the
                     line about one decade earlier, legend Mb-Mf. The paper's
                     shapes, not its data. Stepped (2).  760 × 260.
   mode "cluster"    source p. 16, on the heater — x′ against x at u = 0: the
                     true map in red, the chapter's shared heater (_heater.js:
                     x′ = x inside the band |x| ≤ 1.2, pulled back by
                     0.35·(|x| − 1.2)² outside it, so the map tops out near
                     1.91 at x ≈ 2.6); 25 seeded green points inside the band
                     (noise sd 0.08); the fitted straight line in blue (slope
                     and intercept by least squares), continued beyond the
                     band. Step 1 a plan of four blue arrows walking along
                     the blue line out of the band to the right, "the plan
                     goes where the data is not"; step 2 the red gap at
                     x = 2.8 named p_{π_f}(s) ≠ p_{π_0}(s), with p_{π_0}(s)
                     written under the band in green and p_{π_f}(s) under
                     the arrows in blue, only the ≠ red, so the notation is
                     read off the picture. The colour code of the chapter's
                     heater pictures (2026-11-30): green is the data and the
                     policy that collected it (the band, the points, p_{π_0});
                     blue is the model and what it produces (the fitted line,
                     the plan's arrows, p_{π_f}); red is the truth and the gap
                     between model and truth. The plan is blue, not green,
                     because it is born in the model and only walks where
                     the model says; when Version 2 executes it, the points
                     it brings back are green. Checked in node
                     (2026-11-29, seed 8): fit 0.993 x − 0.021; at x = 2.8
                     the line says 2.76, the truth 1.90, a gap of 0.86.
                     Stepped (2).  720 × 300.
   mode "lane"       source pp. 25–26 — a road with two solid edges and a
                     dashed centre line, a car on the centre at the left.
                     Step 0 five blue plan arrows ahead of the car that veer
                     up and leave the lane through the top edge, "open loop:
                     the plan is executed to the end"; step 1 the plan faded,
                     a second car a little ahead tilted back toward the
                     centre, one short blue correction arrow (the plan's
                     colour, as on the cluster slide), and the
                     source's own caption along the road in red capitals,
                     REPLANNING HELPS WITH MODEL ERRORS. Stepped (1).
                     720 × 260.
   mode "staircase"  source pp. 37–38 — the autoregressive window walked
                     five steps ahead. Row k is the model's input window at
                     time t + k: five boxes (y_{t+k−5} … y_{t+k−1}), blue
                     outline for measured data, green for the model's own
                     earlier predictions ŷ, and the output ŷ_{t+k} in red; a
                     grey arrow carries each output down into the next row's
                     last box; rows indent one box per step. Step 0 the
                     measured window alone; press k completes row k; the
                     last press adds the source's brackets under row 5,
                     "R.V.s" over the green boxes and "Data" over the blue.
                     Stepped (5).  760 × 330.
   mode "fan"        source p. 41, computed on the chapter's shared heater
                     (_heater.js: x′ = x + u − 0.35·sign(x)·max(0, |x| − 1.2)²)
                     with measurement noise N(0, 0.05²) — the bend saturates
                     the heater outside the band |x| ≤ 1.2, where no data was
                     collected. A base
                     policy u ~ U(−0.6, 0.6) at states x ~ U(−1.2, 1.2)
                     collects 60 transitions (seeded); 8 linear least-squares
                     models x′ = a x + b u are fitted, each on a bootstrap
                     resample. Step 0 a measured trajectory of 7 points under
                     u = 0.4 from x = −1.2 (it stays in the band, ending at
                     the band's edge); step 1 each member rolled 8 more steps
                     open loop under u = 0.4 from the last point, thin dashed
                     blue, fanning out, and the truth in thin red bending
                     away as the state leaves the band; step 2 three green
                     density slices, the normal shaped on the member spread,
                     at rollout steps 2, 5 and 8, each wider than the last.
                     Checked in node (2026-11-28, again 2026-11-29 against
                     the shared helper, seed 7): member sd at rollout step 2
                     = 0.0272, step 5 = 0.0880, step 8 = 0.1729, ratio
                     step 8 / step 2 = 6.36; the truth ends at 2.27 against
                     the member mean 4.13. Stepped (2).  760 × 300.
   mode "loops"      source p. 125 — step 0 the model-free loop, Agent over
                     Environment, a_t down the right side and r_t, s_{t+1} up
                     the left; step 1 the model-based loop beside it, the
                     Agent in a grey panel with a Model beneath it, a dashed
                     two-way arrow between them and ≈ between the Model and
                     the Environment. Stepped (1).  700 × 220.
   mode "detours"    the opening picture (not in the source): experience on
                     the left, the policy on the right, the direct road
                     between them in blue, and the detour over the top
                     through a model box. Two signboards on the detour,
                     Lecture 8's counted model on the way up and Lecture 10's
                     system identification on the way down, each leg closed
                     by a red cross, "set aside". Step 1 a red fan from the
                     model to the policy, "a wrong model compounds"; step 2
                     the crosses become green question marks and the detour
                     lights green, "today: what is the detour worth?".
                     Stepped (2).  720 × 250.
   mode "twoloss"    row 2 against row 3 (Q4's opening, 2026-12-02): row A,
                     data into the model, its guess x̂′ held against the
                     measured x′, the prediction loss, and a short dashed
                     arrow back to φ; step 1 row B, the state into the planner
                     that is the policy (f_φ inside as its constraint), its
                     action held against what the task wanted, the task loss,
                     and a dashed red arrow back to φ that passes through the
                     planner's arg min. Stepped (1).  720 × 242.
   mode "pets"       the PETS planner as a flow a practitioner follows at one
                     time step (2026-11-30, after the professor could not read
                     the formula slide): five boxes across the top, propose →
                     score → keep the best and refit → execute the first
                     action → measure, with the loop back; each press lights
                     the next box and draws what it does underneath: step 0
                     six candidate action sequences drawn from a Gaussian;
                     step 1 one candidate scored by four particles rolled
                     through the ensemble, every segment coloured by the
                     member drawn for it, the four return sums averaged into
                     Ĵ; step 2 the six scores as bars, the two elites kept
                     and the Gaussian refitted; step 3 the best sequence with
                     only its first action applied; step 4 the measurement
                     appended to D and the loop closed. Stepped (4).  760 × 330.
   opts.scale        draws any mode's figure that many times larger on the
                     slide (the viewBox scales the text with it); 1.3 on the
                     cluster slide at first; its labels were then enlarged inside the canvas instead (t2) to leave the slide room for the definitions.
   ============================================================ */
/* shared: _heater */
IE437.widget('plan-pictures', function (host, opts) {
  var E = IE437.el;
  var INK = '#16181D', BLUE = '#2563EB', RED = '#D64545', AMBER = '#D97706', SLATE = '#64748B',
      GREEN = '#16A34A', PANEL = '#F1F1ED', PANEL2 = '#E7E7E1';
  var MODE = opts.mode || 'bill';
  var SEED = opts.seed == null ? 7 : +opts.seed;
  var uid = 'pl' + Math.floor(Math.random() * 1e9);
  var NS = 'http://www.w3.org/2000/svg';

  host.innerHTML = '<div class="wbody" style="align-items:center;justify-content:center;padding:10px 12px 6px"><div data-c></div></div>';
  var mount = host.querySelector('[data-c]');

  var SCALE = +opts.scale || 1;   /* draws the figure larger on a slide that has the room; the viewBox keeps the text in proportion */
  function svg(w, h) { var s = IE437.svg(w, h); mount.appendChild(s); var d = E('defs', {}, s);
    if (SCALE !== 1) { s.style.width = Math.round(w * SCALE) + 'px'; s.style.height = Math.round(h * SCALE) + 'px'; }
    [['k', INK], ['b', BLUE], ['g', GREEN], ['r', RED], ['s', SLATE], ['a', AMBER]].forEach(function (c) {
      var m = E('marker', { id: uid + c[0], viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      E('path', { d: 'M0 0L10 5L0 10Z', fill: c[1] }, m); });
    return s; }
  function mk(c) { return 'url(#' + uid + ({ '#16181D': 'k', '#2563EB': 'b', '#16A34A': 'g', '#D64545': 'r', '#64748B': 's', '#D97706': 'a' }[c] || 'k') + ')'; }
  function arrow(s, x1, y1, x2, y2, c, extra) {
    var a = { x1: x1, y1: y1, x2: x2, y2: y2, stroke: c, 'stroke-width': 1.6, 'marker-end': mk(c) };
    for (var q in extra || {}) a[q] = extra[q];
    return E('line', a, s);
  }
  function tx(s, x, y, str, a) {
    var m = { 'font-size': 12 }; for (var q in a || {}) m[q] = a[q];
    if (/[_^()=|∼\\′+−≠]/.test(str) || /^[A-Za-z]$/.test(str)) {
      m['font-size'] = Math.round(parseFloat(m['font-size']) * 1.25 * 10) / 10;
      return IE437.math(s, x, y, str, m);
    }
    var at = { x: x, y: y, 'font-size': 12, fill: INK, text: str }; for (var k in a || {}) at[k] = a[k];
    return E('text', at, s);
  }
  /* a hat over the first letter of a maths label, ŷ or x̂: IE437.math has no
     \hat, so the combining circumflex (U+0302, zero advance) is set in the
     KaTeX_Main face just before the letter, the pen moved half an em on so
     the accent lands over the letter that follows (checked in Chrome). */
  function hat(s, x, y, str, a) {
    var fs = Math.round(parseFloat((a || {})['font-size'] || 12) * 1.25 * 10) / 10;
    if ((a || {})['text-anchor'] === 'middle') x -= fs * 0.28;   /* the accent's advance would otherwise push the letters right */
    var t = tx(s, x, y, str, a);
    var h = document.createElementNS(NS, 'tspan'); h.textContent = '\u0302';
    h.setAttribute('font-family', 'KaTeX_Main, "Times New Roman", serif'); h.setAttribute('font-size', fs);
    h.setAttribute('dx', (fs * 0.55).toFixed(1));
    t.insertBefore(h, t.firstChild);
    return t;
  }
  function layer(s, op) { return E('g', op != null ? { opacity: op } : {}, s); }
  function gaussOf(rand) { return function () { var a = rand(); if (a < 1e-12) a = 1e-12; var b = rand(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); }; }
  function path(g, pts, attrs) {
    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ');
    var at = { d: d, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }; for (var k in attrs || {}) at[k] = attrs[k];
    return E('path', at, g);
  }
  /* a curly brace under an axis, from x1 to x2, its back at y and its tip 11 px lower */
  function brace(g, x1, x2, y, c) {
    var m = (x1 + x2) / 2, y1 = y + 6, y2 = y + 11;
    E('path', { d: 'M' + x1 + ' ' + y + ' Q' + x1 + ' ' + y1 + ' ' + (x1 + 6) + ' ' + y1 + ' L' + (m - 6) + ' ' + y1 +
      ' Q' + m + ' ' + y1 + ' ' + m + ' ' + y2 + ' Q' + m + ' ' + y1 + ' ' + (m + 6) + ' ' + y1 + ' L' + (x2 - 6) + ' ' + y1 +
      ' Q' + x2 + ' ' + y1 + ' ' + x2 + ' ' + y, fill: 'none', stroke: c, 'stroke-width': 1.4 }, g);
  }

  /* ============================================================ bill ============================================================ */
  function drawBill(k) {
    var W = 760, H = 260, s = svg(W, H), g = layer(s);
    var px = 84, pw = 620, py = 22, ph = 152;
    function X(L) { return px + (L - 3) / 6 * pw; }
    function Y(v) { return py + ph - v / 6000 * ph; }
    E('rect', { x: px, y: py, width: pw, height: ph, fill: PANEL, stroke: PANEL2 }, g);
    var v, L;
    for (v = 0; v <= 6000; v += 1000) {
      if (v) E('line', { x1: px, x2: px + pw, y1: Y(v), y2: Y(v), stroke: INK, 'stroke-opacity': .07 }, g);
      tx(g, px - 7, Y(v) + 3.5, String(v), { 'text-anchor': 'end', 'font-size': 9.5, fill: SLATE });
    }
    for (L = 3; L <= 9; L++) {
      E('line', { x1: X(L), x2: X(L), y1: py, y2: py + ph, stroke: INK, 'stroke-opacity': L === 3 ? 0 : .07 }, g);
      tx(g, X(L), py + ph + 17, '10^{' + L + '}', { 'text-anchor': 'middle', 'font-size': 9.5, fill: SLATE });
    }
    tx(g, 22, py + ph / 2, 'cumulative reward', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE, transform: 'rotate(-90 22 ' + (py + ph / 2) + ')' });
    tx(g, px + pw, py + ph + 66, 'environment steps, log scale', { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE });
    /* the reference level */
    E('line', { x1: X(4.6), x2: X(8.6), y1: Y(4500), y2: Y(4500), stroke: INK, 'stroke-opacity': .55, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, g);
    tx(g, X(4.62), Y(4500) - 5, 'the level the curves are compared at', { 'font-size': 10, fill: SLATE });
    function curve(L0, L1, f, c) {
      var pts = [], t; for (t = L0; t <= L1 + 1e-9; t += 0.02) pts.push([X(t), Y(f(t))]);
      path(g, pts, { stroke: c, 'stroke-width': 2.4 });
    }
    function legend(i, c, name) {
      var y = py + 18 + i * 16;
      E('line', { x1: px + 14, x2: px + 40, y1: y - 4, y2: y - 4, stroke: c, 'stroke-width': 2.4 }, g);
      tx(g, px + 48, y, name, { 'font-size': 11, fill: c, 'font-weight': 600 });
    }
    /* model-based: short, climbs to about 500 and stops */
    curve(4, 5, function (t) { return 520 / (1 + Math.exp(-(t - 4.3) * 12)); }, GREEN);
    legend(0, GREEN, 'Mb');
    brace(g, X(4), X(5), py + ph + 24, GREEN);
    tx(g, X(4.5), py + ph + 52, 'pure model-based', { 'text-anchor': 'middle', 'font-size': 10.5, fill: GREEN, 'font-weight': 600 });
    tx(g, X(4.5), py + ph + 66, 'about 10 minutes of real time', { 'text-anchor': 'middle', 'font-size': 10.5, fill: GREEN });
    if (k >= 1) {
      curve(5, 8, function (t) { return 4800 / (1 + Math.exp(-(t - 6.9) * 2.8)); }, BLUE);
      legend(1, BLUE, 'Mf');
      brace(g, X(5.5), X(8), py + ph + 24, BLUE);
      tx(g, X(6.75), py + ph + 52, 'model-free training', { 'text-anchor': 'middle', 'font-size': 10.5, fill: BLUE, 'font-weight': 600 });
      tx(g, X(6.75), py + ph + 66, 'about 10 days', { 'text-anchor': 'middle', 'font-size': 10.5, fill: BLUE });
    }
    if (k >= 2) {
      curve(5, 8, function (t) { return 500 + 4900 / (1 + Math.exp(-(t - 6.2) * 2.6)); }, RED);
      legend(2, RED, 'Mb-Mf');
      tx(g, X(6.1), Y(4500) + 26, 'the model-based policy', { 'text-anchor': 'end', 'font-size': 10, fill: RED });
      tx(g, X(6.1), Y(4500) + 39, 'starts the model-free run', { 'text-anchor': 'end', 'font-size': 10, fill: RED });
    }
  }

  /* ============================================================ cluster ============================================================ */
  var INTRO = !!opts.intro;                       /* cluster with intro: the heater alone, band and bend named, no fit, no steps (2026-11-30) */
  function drawCluster(k) {
    var W = 720, H = 300, s = svg(W, H), g = layer(s);
    var px = 70, pw = 560, py = 20, ph = 236;
    /* this figure is read from the back of the room: every label a fifth larger than the other modes' */
    function t2(gp, x, y, str, at) { var m = {}; for (var q in at || {}) m[q] = at[q]; m['font-size'] = Math.round((parseFloat(m['font-size']) || 12) * 1.2 * 10) / 10; return tx(gp, x, y, str, m); }
    function X(x) { return px + (x + 3) / 6 * pw; }
    function Y(v) { return py + ph - (v + 3) / 6 * ph; }
    var BND = IE437.heater.B;                         /* the one heater of the chapter, at u = 0 */
    function truth(x) { return IE437.heater.step(x, 0); }
    var rand = IE437.rng(SEED + 1), gauss = gaussOf(rand), pts = [], i;
    for (i = 0; i < 25; i++) { var x = -BND + 2 * BND * rand(); pts.push([x, truth(x) + 0.08 * gauss()]); }
    var sx = 0, sy = 0, sxx = 0, sxy = 0, n = pts.length;
    pts.forEach(function (p) { sx += p[0]; sy += p[1]; sxx += p[0] * p[0]; sxy += p[0] * p[1]; });
    var a = (n * sxy - sx * sy) / (n * sxx - sx * sx), b = (sy - a * sx) / n;
    function fit(x) { return a * x + b; }
    E('rect', { x: px, y: py, width: pw, height: ph, fill: PANEL, stroke: PANEL2 }, g);
    E('rect', { x: X(-BND), y: py, width: X(BND) - X(-BND), height: ph, fill: GREEN, 'fill-opacity': .08 }, g);
    t2(g, X(0), py + ph - 8, INTRO ? 'the band: where the base policy drives, and where the heater is still Lecture 9’s' : 'the band the data covers', { 'text-anchor': 'middle', 'font-size': 10, fill: GREEN });
    if (k >= 2) t2(g, X(0), py + ph - 24, 'p_{π_0}(s)', { 'text-anchor': 'middle', 'font-size': 11.5, fill: GREEN });   /* the symbol over its words: where the base policy drove */
    E('line', { x1: px, x2: px + pw, y1: Y(0), y2: Y(0), stroke: INK, 'stroke-opacity': .15 }, g);
    E('line', { x1: X(0), x2: X(0), y1: py, y2: py + ph, stroke: INK, 'stroke-opacity': .15 }, g);
    t2(g, px + pw - 4, py + ph + 16, 'x', { 'text-anchor': 'end', 'font-size': 12 });
    t2(g, X(0) + 6, py + 14, "x'", { 'font-size': 12 });
    t2(g, px + pw / 2, py + ph + 16, 'the state now, the input held at 0', { 'text-anchor': 'middle', 'font-size': 10, fill: SLATE });
    /* the truth and the fit */
    var tp = [], fp = [], xx;
    for (xx = -3; xx <= 3.0001; xx += 0.05) tp.push([X(xx), Y(truth(xx))]);
    path(g, tp, { stroke: RED, 'stroke-width': 2.2 });
    if (!INTRO) {
      for (xx = -3; xx <= 3.0001; xx += 0.5) fp.push([X(xx), Y(Math.max(-3, Math.min(3, fit(xx))))]);
      path(g, fp, { stroke: BLUE, 'stroke-width': 2.2 });
    }
    pts.forEach(function (p) { E('circle', { cx: X(p[0]), cy: Y(p[1]), r: 3, fill: GREEN, stroke: '#fff', 'stroke-width': .8 }, g); });
    t2(g, X(-2.9) + 4, INTRO ? Y(truth(-2.9)) + 18 : Y(truth(-2.9)) - 10, INTRO ? 'the true next state, at zero input' : 'the true next state', { 'font-size': 10.5, fill: RED });
    if (INTRO) {
      t2(g, X(2.95), Y(-0.7), 'the bend: past the band the heater pulls back,', { 'text-anchor': 'end', 'font-size': 10.5, fill: RED });
      t2(g, X(2.95), Y(-1.05), 'and nothing in the band’s data says so', { 'text-anchor': 'end', 'font-size': 10.5, fill: RED });
      t2(g, X(-2.9) + 4, Y(0.9), 'the data: transitions the base policy collected', { 'font-size': 10.5, fill: GREEN });
      return;
    }
    t2(g, X(2.45) - 8, Y(fit(2.45)) - 10, 'the fitted model', { 'text-anchor': 'end', 'font-size': 10.5, fill: BLUE });
    if (k >= 1) {
      var g1 = layer(s), walk = [1.2, 1.6, 2.0, 2.4, 2.8], j;
      for (j = 0; j < walk.length - 1; j++) {
        var x1 = X(walk[j]), y1 = Y(fit(walk[j])), x2 = X(walk[j + 1]), y2 = Y(fit(walk[j + 1]));
        var dx = x2 - x1, dy = y2 - y1, d = Math.sqrt(dx * dx + dy * dy), ux = dx / d, uy = dy / d;
        arrow(g1, x1 + 5 * ux, y1 + 5 * uy, x2 - 3 * ux, y2 - 3 * uy, BLUE, { 'stroke-width': 2.6 });   /* the plan is the model's product: it walks the blue line in the model's colour */
      }
      walk.forEach(function (w) { E('circle', { cx: X(w), cy: Y(fit(w)), r: 3.6, fill: '#fff', stroke: BLUE, 'stroke-width': 1.8 }, g1); });
      t2(g1, X(2.95), Y(0.1), 'the plan goes where the data is not', { 'text-anchor': 'end', 'font-size': 11, fill: BLUE, 'font-weight': 600 });
    }
    if (k >= 2) {
      var g2 = layer(s), gx = X(2.8), ya = Y(fit(2.8)), yb = Y(truth(2.8));
      E('line', { x1: gx, x2: gx, y1: ya + 5, y2: yb - 3, stroke: RED, 'stroke-width': 1.6, 'stroke-dasharray': '3 3' }, g2);
      E('line', { x1: gx - 5, x2: gx + 5, y1: yb - 3, y2: yb - 3, stroke: RED, 'stroke-width': 1.6 }, g2);
      E('circle', { cx: gx, cy: yb, r: 3.2, fill: RED }, g2);
      t2(g2, X(2.95), Y(-0.35), 'p_{π_f}(s)', { 'text-anchor': 'end', 'font-size': 11.5, fill: BLUE });   /* the symbol under its words: where the plan goes, in the plan's colour */
      t2(g2, X(2.95), Y(-0.85), '\\blue{p_{π_f}(s)} ≠ \\green{p_{π_0}(s)}', { 'text-anchor': 'end', 'font-size': 11.5, fill: RED });   /* each symbol keeps its colour; only the ≠ is red, the gap */
      t2(g2, X(2.95), Y(-1.35), 'the plan is scored where the model was never checked', { 'text-anchor': 'end', 'font-size': 10, fill: RED });
    }
  }

  /* ============================================================ lane ============================================================ */
  function drawLane(k) {
    var W = 720, H = 260, s = svg(W, H), g = layer(s);
    var TOP = 58, BOT = 202, MID = 130, L = 30, R = 690;
    E('rect', { x: L, y: TOP, width: R - L, height: BOT - TOP, fill: PANEL }, g);
    E('line', { x1: L, x2: R, y1: TOP, y2: TOP, stroke: INK, 'stroke-width': 2 }, g);
    E('line', { x1: L, x2: R, y1: BOT, y2: BOT, stroke: INK, 'stroke-width': 2 }, g);
    E('line', { x1: L, x2: R, y1: MID, y2: MID, stroke: AMBER, 'stroke-width': 1.6, 'stroke-dasharray': '12 9' }, g);
    function car(gp, cx, cy, ang, op) {
      var c = E('g', { transform: 'rotate(' + ang + ' ' + cx + ' ' + cy + ')', opacity: op == null ? 1 : op }, gp);
      [[-24, -19], [10, -19], [-24, 14], [10, 14]].forEach(function (w) { E('rect', { x: cx + w[0], y: cy + w[1], width: 13, height: 5, rx: 1.5, fill: INK }, c); });
      E('rect', { x: cx - 36, y: cy - 15, width: 72, height: 30, rx: 8, fill: '#fff', stroke: INK, 'stroke-width': 1.6 }, c);
      E('rect', { x: cx + 6, y: cy - 10, width: 14, height: 20, rx: 3, fill: PANEL2, stroke: INK, 'stroke-width': 1 }, c);
      E('rect', { x: cx - 20, y: cy - 10, width: 12, height: 20, rx: 3, fill: PANEL2, stroke: INK, 'stroke-width': 1 }, c);
      return c;
    }
    var plan = [[150, 130], [196, 127], [242, 118], [288, 102], [334, 78], [378, 48]];
    var gp = layer(s, k >= 1 ? .28 : 1), j;
    for (j = 0; j < plan.length - 1; j++) {
      var p = plan[j], q = plan[j + 1], dx = q[0] - p[0], dy = q[1] - p[1], d = Math.sqrt(dx * dx + dy * dy);
      arrow(gp, p[0] + 3 * dx / d, p[1] + 3 * dy / d, q[0] - 3 * dx / d, q[1] - 3 * dy / d, BLUE, { 'stroke-width': 2.6 });   /* the plan in the model's colour, as on the cluster slide */
    }
    if (k === 0) {
      car(g, 95, MID, 0);
      tx(g, 360, 238, 'open loop: the plan is executed to the end', { 'text-anchor': 'middle', 'font-size': 11.5, fill: BLUE, 'font-weight': 600 });
      tx(g, 392, 38, 'the model said the road went this way', { 'font-size': 10.5, fill: BLUE });
    } else {
      car(g, 95, MID, 0, .35);
      car(g, 215, 118, 7);
      arrow(g, 262, 126, 304, 133, BLUE, { 'stroke-width': 2.8 });
      tx(g, 286, 152, 'the first action only, then look again', { 'font-size': 10.5, fill: BLUE });
      tx(g, 672, 160, 'REPLANNING HELPS WITH MODEL ERRORS', { 'text-anchor': 'end', 'font-size': 13, fill: RED, 'font-weight': 700, 'letter-spacing': '.04em', transform: 'rotate(-7 672 160)' });
      tx(g, 360, 238, 'closed loop: execute the first action, observe, replan', { 'text-anchor': 'middle', 'font-size': 11.5, fill: INK, 'font-weight': 600 });
    }
  }

  /* ============================================================ staircase ============================================================ */
  function drawStair(k) {
    var W = 760, H = 330, s = svg(W, H), g = layer(s);
    var BW = 40, BH = 28, PX = 52, RY = 50, X0 = 60, Y0 = 30;
    function box(gp, x, y, c, filled) {
      E('rect', { x: x, y: y, width: BW, height: BH, rx: 4, fill: c, 'fill-opacity': filled ? .12 : .07, stroke: c, 'stroke-width': 1.6 }, gp);
    }
    function label(gp, x, y, idx, hatted, c) {
      var str = 'y' + (idx === 0 ? '_t' : (idx > 0 ? '_{t+' + idx + '}' : '_{t−' + (-idx) + '}'));
      var at = { 'text-anchor': 'middle', 'font-size': 10, fill: c };
      return hatted ? hat(gp, x + BW / 2, y + BH / 2 + 4, str, at) : tx(gp, x + BW / 2, y + BH / 2 + 4, str, at);
    }
    /* legend */
    var lg = layer(s), lx = 520, ly = 14;
    [[BLUE, 'measured'], [GREEN, 'the model’s own earlier prediction'], [RED, 'the prediction made now']].forEach(function (e, i) {
      var y = ly + i * 15;
      E('rect', { x: lx, y: y - 8, width: 12, height: 10, rx: 2, fill: e[0], 'fill-opacity': .12, stroke: e[0], 'stroke-width': 1.4 }, lg);
      tx(lg, lx + 18, y, e[1], { 'font-size': 10, fill: e[0] });
    });
    var row, last = Math.min(5, Math.max(1, k));
    for (row = 1; row <= last; row++) {
      var x0 = X0 + (row - 1) * PX, y = Y0 + (row - 1) * RY, gr = layer(s), j;
      E('rect', { x: x0 - 7, y: y - 6, width: 4 * PX + BW + 14, height: BH + 12, rx: 5, fill: PANEL }, gr);
      /* the row label: the window x_{t+row} */
      var rl = { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE };
      if (row === 1) tx(gr, x0 - 14, y + BH / 2 + 4, 'x_{t+1}', rl); else hat(gr, x0 - 14, y + BH / 2 + 4, 'x_{t+' + row + '}', rl);
      for (j = 0; j < 5; j++) {
        var idx = row - 5 + j, meas = idx <= 0, c = meas ? BLUE : GREEN, bx = x0 + j * PX;
        box(gr, bx, y, c, false);
        label(gr, bx, y, idx, !meas, c);
      }
      if (row <= k) {
        arrow(gr, x0 + 4 * PX + BW + 2, y + BH / 2, x0 + 5 * PX - 1, y + BH / 2, SLATE, { 'stroke-width': 1.6 });
        box(gr, x0 + 5 * PX, y, RED, true);
        label(gr, x0 + 5 * PX, y, row, true, RED);
        if (row < last) arrow(gr, x0 + 5 * PX + BW / 2, y + BH + 2, x0 + 5 * PX + BW / 2, y + RY - 2, SLATE, { 'stroke-width': 1.6 });
      }
    }
    tx(g, X0 + 2 * PX + BW / 2, Y0 - 10, 'the model’s input window, five values back', { 'text-anchor': 'middle', 'font-size': 10, fill: SLATE });
    if (k >= 5) {
      var g5 = layer(s), x5 = X0 + 4 * PX, y5 = Y0 + 4 * RY + BH + 8;
      brace(g5, x5 + PX, x5 + 4 * PX + BW, y5, GREEN);
      tx(g5, x5 + PX + (3 * PX + BW) / 2, y5 + 28, 'R.V.s', { 'text-anchor': 'middle', 'font-size': 11, fill: GREEN, 'font-weight': 600 });
      brace(g5, x5, x5 + BW, y5, BLUE);
      tx(g5, x5 + BW / 2, y5 + 28, 'Data', { 'text-anchor': 'middle', 'font-size': 11, fill: BLUE, 'font-weight': 600 });
      tx(g5, x5 + 5 * PX + BW + 14, y5 + 3, 'by the fifth step the window is', { 'font-size': 10, fill: INK });
      tx(g5, x5 + 5 * PX + BW + 14, y5 + 17, 'almost all the model’s own guesses', { 'font-size': 10, fill: INK });
    }
  }

  /* ============================================================ fan ============================================================ */
  /* fanSim-begin */
  function fanSim(seed) {
    var rand = IE437.rng(seed), gauss = gaussOf(rand), BND = IE437.heater.B;
    var truth = IE437.heater.step;                    /* the one heater of the chapter */
    var D = [], i, j;
    for (i = 0; i < 60; i++) { var x = -BND + 2 * BND * rand(), u = -0.6 + 1.2 * rand(); D.push([x, u, truth(x, u) + 0.05 * gauss()]); }
    function ls(S) {   /* least squares x' = a x + b u, no intercept */
      var xx = 0, xu = 0, uu = 0, xy = 0, uy = 0;
      S.forEach(function (d) { xx += d[0] * d[0]; xu += d[0] * d[1]; uu += d[1] * d[1]; xy += d[0] * d[2]; uy += d[1] * d[2]; });
      var det = xx * uu - xu * xu;
      return [(uu * xy - xu * uy) / det, (xx * uy - xu * xy) / det];
    }
    var models = [];
    for (i = 0; i < 8; i++) { var S = []; for (j = 0; j < 60; j++) S.push(D[Math.floor(rand() * 60)]); models.push(ls(S)); }
    var meas = [-BND];
    for (i = 0; i < 6; i++) meas.push(truth(meas[i], 0.4) + 0.05 * gauss());
    var x6 = meas[6], roll = models.map(function (m) { var r = [x6], t; for (t = 0; t < 8; t++) r.push(m[0] * r[t] + m[1] * 0.4); return r; });
    var tru = [x6], t; for (t = 0; t < 8; t++) tru.push(truth(tru[t], 0.4));
    function stat(step) { var v = roll.map(function (r) { return r[step]; }), m = 0, s2 = 0; v.forEach(function (q) { m += q; }); m /= v.length; v.forEach(function (q) { s2 += (q - m) * (q - m); }); return [m, Math.sqrt(s2 / (v.length - 1))]; }
    return { data: D, models: models, meas: meas, roll: roll, truth: tru, stat: stat };
  }
  /* fanSim-end */
  function drawFan(k) {
    var W = 760, H = 300, s = svg(W, H), g = layer(s);
    var sim = fanSim(SEED), BND = IE437.heater.B;
    var px = 56, pw = 560, py = 20, ph = 236;
    function X(t) { return px + t / 14 * pw; }
    function Y(v) { return py + ph - (v + 1.6) / 6.6 * ph; }
    E('rect', { x: px, y: py, width: pw, height: ph, fill: PANEL, stroke: PANEL2 }, g);
    E('rect', { x: px, y: Y(BND), width: pw, height: Y(-BND) - Y(BND), fill: GREEN, 'fill-opacity': .08 }, g);
    tx(g, px + 8, Y(-BND) - 6, 'the band the data covers', { 'font-size': 10, fill: GREEN });
    E('line', { x1: px, x2: px + pw, y1: Y(0), y2: Y(0), stroke: INK, 'stroke-opacity': .15 }, g);
    E('line', { x1: X(6), x2: X(6), y1: py, y2: py + ph, stroke: INK, 'stroke-opacity': .35, 'stroke-dasharray': '4 3' }, g);
    tx(g, X(6), py + ph + 16, 'now', { 'text-anchor': 'middle', 'font-size': 10.5, fill: INK });
    tx(g, 20, py + ph / 2, 'x', { 'text-anchor': 'middle', 'font-size': 12 });
    tx(g, px + pw - 4, py + ph + 16, 'time step', { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE });
    [0, 3, 6, 9, 12].forEach(function (t) { if (t !== 6) tx(g, X(t), py + ph + 16, String(t), { 'text-anchor': 'middle', 'font-size': 9.5, fill: SLATE }); });
    /* legend, right of the plot */
    var lx = 624, ly = 212;
    function leg(i, c, name, dash, dots) {
      var y = ly + i * 15;
      var at = { x1: lx, x2: lx + 24, y1: y - 4, y2: y - 4, stroke: c, 'stroke-width': 1.8 }; if (dash) at['stroke-dasharray'] = dash;
      E('line', at, g); if (dots) E('circle', { cx: lx + 12, cy: y - 4, r: 2.6, fill: c }, g);
      tx(g, lx + 30, y, name, { 'font-size': 10, fill: c });
    }
    leg(0, INK, 'measured', null, true);
    if (k >= 1) { leg(1, BLUE, '8 models, open loop', '4 3'); leg(2, RED, 'the truth'); }
    if (k >= 2) leg(3, GREEN, 'the spread at a step');
    /* the measured trajectory */
    var mp = sim.meas.map(function (v, t) { return [X(t), Y(v)]; });
    path(g, mp, { stroke: INK, 'stroke-width': 2 });
    mp.forEach(function (p) { E('circle', { cx: p[0], cy: p[1], r: 3.2, fill: INK }, g); });
    if (k >= 1) {
      var g1 = layer(s);
      sim.roll.forEach(function (r) { path(g1, r.map(function (v, t) { return [X(6 + t), Y(v)]; }), { stroke: BLUE, 'stroke-width': 1.1, 'stroke-dasharray': '4 3', opacity: .85 }); });
      path(g1, sim.truth.map(function (v, t) { return [X(6 + t), Y(v)]; }), { stroke: RED, 'stroke-width': 1.6 });
      tx(g1, X(14) - 6, Y(sim.truth[8]) + 16, 'the truth bends away and leaves the fan:', { 'text-anchor': 'end', 'font-size': 10.5, fill: RED });
      tx(g1, X(14) - 6, Y(sim.truth[8]) + 29, 'straight lines have no doubt about a bend', { 'text-anchor': 'end', 'font-size': 10.5, fill: RED });
      tx(g1, X(6.3), py + 18, 'eight straight-line models, trained on the band,', { 'font-size': 10.5, fill: BLUE });
      tx(g1, X(6.3), py + 31, 'rolled out of it', { 'font-size': 10.5, fill: BLUE });
    }
    if (k >= 2) {
      var g2 = layer(s);
      [2, 5, 8].forEach(function (step) {
        var st = sim.stat(step), m = st[0], sd = Math.max(st[1], 0.02), xx = X(6 + step), pts = [], v, n = 36;
        for (v = 0; v <= n; v++) { var z = -3 + 6 * v / n; pts.push([xx + 30 * Math.exp(-z * z / 2), Y(m + z * sd)]); }
        pts.push([xx, Y(m - 3 * sd)]);
        path(g2, pts, { fill: GREEN, 'fill-opacity': .32, stroke: GREEN, 'stroke-width': 1.2 });
        E('line', { x1: xx, x2: xx, y1: Y(m + 3 * sd), y2: Y(m - 3 * sd), stroke: GREEN, 'stroke-width': 1.2 }, g2);
      });
      tx(g2, X(8.3), Y(sim.stat(2)[0]) + 30, 'the members agree', { 'font-size': 10, fill: GREEN });
      tx(g2, X(14) + 36, Y(sim.stat(8)[0]) + 4, 'they do not', { 'font-size': 10, fill: GREEN });
    }
  }

  /* ============================================================ pets ============================================================ */
  function drawPets(k) {
    var W = 760, H = 330, s = svg(W, H), g = layer(s);
    var MEM = ['#2563EB', '#7C3AED', '#0891B2'];                /* three members of the ensemble, all in the model's family */
    var rand = IE437.rng(SEED + 5), gauss = gaussOf(rand);
    /* ---- the flow across the top ---- */
    var names = ['1  propose candidates', '2  score each one', '3  keep the best, refit', '4  execute the first action', '5  measure, append'];
    var BW = 132, BH = 34, GAP = 20, bx0 = 20, by = 12, i, bx;
    for (i = 0; i < 5; i++) {
      bx = bx0 + i * (BW + GAP);
      var lit = i === k;
      E('rect', { x: bx, y: by, width: BW, height: BH, rx: 6, fill: lit ? BLUE : '#fff', 'fill-opacity': lit ? .12 : 1, stroke: lit ? BLUE : SLATE, 'stroke-width': lit ? 1.8 : 1.1, 'stroke-opacity': lit ? 1 : .5 }, g);
      tx(g, bx + BW / 2, by + BH / 2 + 4, names[i], { 'text-anchor': 'middle', 'font-size': 10.5, fill: lit ? BLUE : INK, 'font-weight': lit ? 700 : 500, 'fill-opacity': lit ? 1 : .6 });
      if (i < 4) arrow(g, bx + BW + 3, by + BH / 2, bx + BW + GAP - 3, by + BH / 2, k > i ? BLUE : SLATE, { 'stroke-width': 1.4, 'stroke-opacity': k > i ? 1 : .5 });
    }
    /* the loop back, under the boxes */
    var lx1 = bx0 + 4 * (BW + GAP) + BW / 2, lx0 = bx0 + BW / 2, ly = by + BH + 10;
    path(g, [[lx1, by + BH], [lx1, ly], [lx0, ly]], { stroke: k === 4 ? BLUE : SLATE, 'stroke-width': 1.4, 'stroke-opacity': k === 4 ? 1 : .35, 'stroke-dasharray': k === 4 ? '' : '4 3' });
    arrow(g, lx0, ly, lx0, by + BH + 3, k === 4 ? BLUE : SLATE, { 'stroke-width': 1.4, 'stroke-opacity': k === 4 ? 1 : .35 });
    tx(g, (lx0 + lx1) / 2, ly + 12, 'the next time step, from the measured state', { 'text-anchor': 'middle', 'font-size': 9.5, fill: k === 4 ? BLUE : SLATE, 'fill-opacity': k === 4 ? 1 : .6 });

    /* ---- the illustration of the lit step ---- */
    var py = 84, ph = 232, px = 20, pw = 720, gi = layer(s);
    E('rect', { x: px, y: py, width: pw, height: ph, fill: PANEL, stroke: PANEL2 }, gi);
    var HH = 8, N = 6, cands = [], c, j;
    for (c = 0; c < N; c++) { var row = []; for (j = 0; j < HH; j++) row.push(0.6 * gauss()); cands.push(row); }
    function seqRow(gp, x, y, row, col, op, heavyFirst) {
      var step = 34, xx = x, yy = y, q;
      for (q = 0; q < row.length; q++) {
        var ny = yy - row[q] * 9, first = heavyFirst && q === 0;
        arrow(gp, xx, yy, xx + step - 6, ny, col, { 'stroke-width': first ? 3.2 : 1.8, 'stroke-opacity': first ? 1 : op });
        xx += step; yy = ny;
      }
    }
    if (k === 0) {
      tx(gi, px + 16, py + 22, 'at the measured state, draw N candidate action sequences of length H from a Gaussian, wide on the first round', { 'font-size': 10.5, fill: INK });
      for (c = 0; c < N; c++) {
        var y0 = py + 56 + c * 27;
        tx(gi, px + 16, y0 + 4, 'candidate ' + (c + 1), { 'font-size': 10, fill: SLATE });
        seqRow(gi, px + 96, y0, cands[c], BLUE, .8, false);
      }
      tx(gi, px + 420, py + 60, 'H arrows, one action per step of the plan', { 'font-size': 10, fill: BLUE });
      tx(gi, px + 420, py + 76, 'N of them, 500 in the paper', { 'font-size': 10, fill: SLATE });
      tx(gi, px + 420, py + 92, 'nothing is executed yet', { 'font-size': 10, fill: SLATE });
    }
    if (k === 1) {
      tx(gi, px + 16, py + 22, 'one candidate, scored: P particles start at the measured state and follow its actions through the ensemble', { 'font-size': 10.5, fill: INK });
      var ox = px + 70, oy = py + 150, stepx = 50, P = 4, p, sums = [];
      E('circle', { cx: ox, cy: oy, r: 4.5, fill: INK }, gi);
      tx(gi, ox - 10, oy + 4, 's_t', { 'text-anchor': 'end', 'font-size': 11 });
      for (p = 0; p < P; p++) {
        var xx = ox, yy = oy, R = 0;
        for (j = 0; j < HH; j++) {
          var m = Math.floor(rand() * 3), ny = yy - cands[1][j] * 9 + (0.55 * (j + 1)) * gauss() * 4 * (p - 1.5) / 1.5;
          E('line', { x1: xx, y1: yy, x2: xx + stepx, y2: ny, stroke: MEM[m], 'stroke-width': 1.8, 'stroke-opacity': .9 }, gi);
          E('circle', { cx: xx + stepx, cy: ny, r: 2.2, fill: MEM[m] }, gi);
          xx += stepx; yy = ny; R += -(Math.abs(ny - oy) / 40) - 0.2;
        }
        sums.push(R);
      }
      for (p = 0; p < P; p++) {
        tx(gi, px + 520, py + 96 + p * 18, 'particle ' + (p + 1), { 'font-size': 10, fill: SLATE });
        tx(gi, px + 580, py + 96 + p * 18, 'R^{(' + (p + 1) + ')} = ' + sums[p].toFixed(1), { 'font-size': 10.5, fill: INK });
      }
      tx(gi, ox + 4 * stepx, py + 40, 'each segment is one model step, its colour the member drawn for it', { 'text-anchor': 'middle', 'font-size': 10, fill: INK, 'fill-opacity': .75 });
      [['member 1', MEM[0]], ['member 2', MEM[1]], ['member 3', MEM[2]]].forEach(function (e, q) {
        E('line', { x1: px + 300 + q * 86, x2: px + 318 + q * 86, y1: py + 54, y2: py + 54, stroke: e[1], 'stroke-width': 2.2 }, gi);
        tx(gi, px + 322 + q * 86, py + 58, e[0], { 'font-size': 9.5, fill: e[1] });
      });
      var avg = sums.reduce(function (a, b) { return a + b; }, 0) / P;
      tx(gi, px + 520, py + 178, 'score of this candidate', { 'font-size': 10, fill: SLATE });
      tx(gi, px + 520, py + 198, '\\hat J = \\text{mean of the } P \\text{ sums} = ' + avg.toFixed(1), { 'font-size': 10.5, fill: BLUE });
      tx(gi, px + 16, py + ph - 14, 'a candidate that only one member likes gets a poor average: the plan is judged by the whole ensemble', { 'font-size': 10, fill: INK, 'fill-opacity': .75 });
    }
    if (k === 2) {
      tx(gi, px + 16, py + 22, 'every candidate has a score; keep the best few, fit the Gaussian to them, draw N new candidates, repeat', { 'font-size': 10.5, fill: INK });
      var scores = cands.map(function (r, q) { return [q, -2.2 - 2.4 * rand()]; }).sort(function (a, b) { return b[1] - a[1]; });
      scores.forEach(function (sc, q) {
        var bxx = px + 60 + q * 70, bh = (sc[1] + 5) * 32, elite = q < 2;
        E('rect', { x: bxx, y: py + 182 - bh, width: 40, height: bh, rx: 2, fill: elite ? BLUE : SLATE, 'fill-opacity': elite ? .85 : .3 }, gi);
        tx(gi, bxx + 20, py + 196, 'cand. ' + (sc[0] + 1), { 'text-anchor': 'middle', 'font-size': 9.5, fill: SLATE });
        tx(gi, bxx + 20, py + 174 - bh, sc[1].toFixed(1), { 'text-anchor': 'middle', 'font-size': 9.5, fill: elite ? BLUE : SLATE });
      });
      tx(gi, px + 500, py + 90, 'the elites, the best 10 per cent', { 'font-size': 10.5, fill: BLUE, 'font-weight': 600 });
      tx(gi, px + 500, py + 108, 'the next round draws its candidates', { 'font-size': 10, fill: INK, 'fill-opacity': .75 });
      tx(gi, px + 500, py + 122, 'from a Gaussian fitted to them', { 'font-size': 10, fill: INK, 'fill-opacity': .75 });
      tx(gi, px + 500, py + 146, 'five rounds in the paper, then stop:', { 'font-size': 10, fill: SLATE });
      tx(gi, px + 500, py + 160, 'the cross-entropy method, CEM', { 'font-size': 10, fill: SLATE });
      tx(gi, px + 16, py + ph - 14, 'score, as in box 2, means P particles through the ensemble; nothing has touched the real system', { 'font-size': 10, fill: INK, 'fill-opacity': .75 });
    }
    if (k === 3) {
      tx(gi, px + 16, py + 22, 'take the best sequence of the last round and apply only its first action to the real system', { 'font-size': 10.5, fill: INK });
      var yb = py + 120;
      tx(gi, px + 16, yb + 4, 'the best', { 'font-size': 10, fill: SLATE });
      seqRow(gi, px + 96, yb, cands[1], BLUE, .25, true);
      tx(gi, px + 96, yb + 30, 'a_t', { 'font-size': 12, fill: BLUE });
      tx(gi, px + 96, yb + 48, 'applied', { 'font-size': 10, fill: BLUE, 'font-weight': 600 });
      tx(gi, px + 230, yb + 48, '\\text{the other } H-1 \\text{ actions are thrown away}', { 'font-size': 8.5, fill: SLATE });
      tx(gi, px + 16, py + ph - 14, 'this is Version 3, execute the first action only; the plan was scored by the fan instead of by one model', { 'font-size': 10, fill: INK, 'fill-opacity': .75 });
    }
    if (k === 4) {
      tx(gi, px + 16, py + 22, 'read the real next state, store the transition, and start box 1 again from it', { 'font-size': 10.5, fill: INK });
      var bx1 = px + 60, byy = py + 90;
      E('rect', { x: bx1, y: byy, width: 200, height: 60, rx: 6, fill: GREEN, 'fill-opacity': .12, stroke: GREEN, 'stroke-width': 1.4 }, gi);
      tx(gi, bx1 + 100, byy + 26, 'measured transition', { 'text-anchor': 'middle', 'font-size': 10.5, fill: GREEN, 'font-weight': 600 });
      tx(gi, bx1 + 100, byy + 46, '(s_t, a_t, s_{t+1}) \\to \\mathcal D', { 'text-anchor': 'middle', 'font-size': 11 });
      arrow(gi, bx1 + 206, byy + 30, bx1 + 290, byy + 30, INK, { 'stroke-width': 1.4 });
      E('rect', { x: bx1 + 296, y: byy, width: 300, height: 60, rx: 6, fill: BLUE, 'fill-opacity': .12, stroke: BLUE, 'stroke-width': 1.4 }, gi);
      tx(gi, bx1 + 446, byy + 26, 'after each episode, refit the E models', { 'text-anchor': 'middle', 'font-size': 10.5, fill: BLUE, 'font-weight': 600 });
      tx(gi, bx1 + 446, byy + 44, 'each on its own bootstrap resample of D', { 'text-anchor': 'middle', 'font-size': 10, fill: INK, 'fill-opacity': .75 });
      tx(gi, px + 16, py + 190, 'two clocks: the plan is redone at every time step; the models are refitted once per episode', { 'font-size': 10.5, fill: INK });
      tx(gi, px + 16, py + ph - 14, 'at deployment the whole of boxes 1 to 4 runs at every step: a search at every step, which is the next problem', { 'font-size': 10, fill: INK, 'fill-opacity': .75 });
    }
  }

  /* ============================================================ loops ============================================================ */
  function drawLoops(k) {
    var W = 700, H = 220, s = svg(W, H), g = layer(s);
    function box(gp, x, y, w, h, name) {
      E('rect', { x: x, y: y, width: w, height: h, rx: 6, fill: '#fff', stroke: INK, 'stroke-width': 1.4 }, gp);
      tx(gp, x + w / 2, y + h / 2 + 4.5, name, { 'text-anchor': 'middle', 'font-size': 12.5, fill: INK, 'font-weight': 600 });
    }
    function loop(gp, x, w, ya, ye, h, gap) {
      /* the agent box at y = ya, the environment at ye, both w × h; the loop runs gap px outside */
      var r = x + w, cy1 = ya + h / 2, cy2 = ye + h / 2;
      path(gp, [[r, cy1], [r + gap, cy1], [r + gap, cy2]], { stroke: INK, 'stroke-width': 1.5 });
      arrow(gp, r + gap, cy2, r + 2, cy2, INK, { 'stroke-width': 1.5 });
      path(gp, [[x, cy2], [x - gap, cy2], [x - gap, cy1]], { stroke: INK, 'stroke-width': 1.5 });
      arrow(gp, x - gap, cy1, x - 2, cy1, INK, { 'stroke-width': 1.5 });
      tx(gp, r + gap + 10, (cy1 + cy2) / 2 + 5, 'a_t', { 'font-size': 12 });
      tx(gp, x - gap - 8, (cy1 + cy2) / 2 + 5, 'r_t, s_{t+1}', { 'text-anchor': 'end', 'font-size': 12 });
    }
    var BW = 150, BH = 38;
    /* left: model-free */
    var x1 = 90;
    tx(g, x1 + BW / 2, 14, 'model-free', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE, 'letter-spacing': '.08em' });
    box(g, x1, 28, BW, BH, 'Agent');
    box(g, x1, 150, BW, BH, 'Environment');
    loop(g, x1, BW, 28, 150, BH, 30);
    if (k >= 1) {
      var g1 = layer(s), x2 = 440;
      tx(g1, x2 + BW / 2, 14, 'model-based', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE, 'letter-spacing': '.08em' });
      E('rect', { x: x2 - 12, y: 18, width: BW + 24, height: 114, rx: 12, fill: PANEL2 }, g1);
      box(g1, x2, 28, BW, BH, 'Agent');
      box(g1, x2, 84, BW, BH, 'Model');
      E('line', { x1: x2 + BW / 2, x2: x2 + BW / 2, y1: 68, y2: 82, stroke: SLATE, 'stroke-width': 1.5, 'stroke-dasharray': '3 3', 'marker-start': mk(SLATE), 'marker-end': mk(SLATE) }, g1);
      tx(g1, x2 + BW / 2, 145, '≈', { 'text-anchor': 'middle', 'font-size': 15, fill: INK });
      box(g1, x2, 150, BW, BH, 'Environment');
      loop(g1, x2, BW, 28, 150, BH, 42);
    }
  }

  /* ============================================================ detours ============================================================ */
  function drawDetours(k) {
    var W = 720, H = 250, s = svg(W, H), g = layer(s);
    var road = k >= 2 ? GREEN : SLATE;
    function box(gp, x, y, w, h, name, sub) {
      E('rect', { x: x, y: y, width: w, height: h, rx: 6, fill: '#fff', stroke: INK, 'stroke-width': 1.4 }, gp);
      tx(gp, x + w / 2, y + (sub ? h / 2 - 1 : h / 2 + 4.5), name, { 'text-anchor': 'middle', 'font-size': 12.5, fill: INK, 'font-weight': 600 });
      if (sub) tx(gp, x + w / 2, y + h / 2 + 13, sub, { 'text-anchor': 'middle', 'font-size': 10, fill: SLATE });
    }
    /* a signboard for one lecture: the lecture, the name the model had there, the reason it was set aside */
    function board(gp, x, y, lec, name, why) {
      E('rect', { x: x, y: y, width: 190, height: 56, rx: 4, fill: PANEL, stroke: PANEL2 }, gp);
      tx(gp, x + 10, y + 16, lec, { 'font-size': 9.5, fill: SLATE, 'letter-spacing': '.1em' });
      tx(gp, x + 10, y + 33, name, { 'font-size': 12, fill: INK, 'font-weight': 600 });
      tx(gp, x + 10, y + 48, why, { 'font-size': 10, fill: SLATE });
    }
    /* the cross that closes a leg, or the question mark that reopens it */
    function gate(gp, x, y) {
      E('circle', { cx: x, cy: y, r: 11, fill: '#fff', stroke: k >= 2 ? GREEN : RED, 'stroke-width': 1.8 }, gp);
      if (k >= 2) tx(gp, x, y + 5, '?', { 'text-anchor': 'middle', 'font-size': 14, fill: GREEN, 'font-weight': 700 });
      else { E('line', { x1: x - 5, y1: y - 5, x2: x + 5, y2: y + 5, stroke: RED, 'stroke-width': 2 }, gp);
             E('line', { x1: x - 5, y1: y + 5, x2: x + 5, y2: y - 5, stroke: RED, 'stroke-width': 2 }, gp); }
    }
    /* the two ends and the direct road */
    box(g, 30, 146, 130, 44, 'experience', 'the data collected');
    box(g, 560, 146, 130, 44, 'policy', 'what acts');
    arrow(g, 160, 168, 557, 168, BLUE, { 'stroke-width': 4 });
    tx(g, 360, 192, 'the direct road, the one Lectures 8 and 10 took', { 'text-anchor': 'middle', 'font-size': 10.5, fill: BLUE, 'font-weight': 600 });
    /* the detour over the top */
    box(g, 300, 24, 120, 40, 'model', 'of the dynamics');
    E('path', { d: 'M160 158 C 225 158, 235 44, 297 44', fill: 'none', stroke: road, 'stroke-width': 2, 'marker-end': mk(road) }, g);
    E('path', { d: 'M420 44 C 485 44, 495 158, 557 158', fill: 'none', stroke: road, 'stroke-width': 2, 'marker-end': mk(road) }, g);
    board(g, 26, 18, 'LECTURE 8', 'the counted model', 'its errors compound; too many numbers');
    board(g, 504, 18, 'LECTURE 10', 'system identification', 'estimated, then trusted as true');
    if (k >= 1) {
      var g1 = layer(s), i;
      for (i = 0; i < 5; i++) {
        var ye = 110 + i * 22;
        E('path', { d: 'M420 46 C 480 46, 500 ' + (ye - 20) + ', 548 ' + ye, fill: 'none', stroke: RED, 'stroke-width': 1.1, 'stroke-dasharray': '4 3', opacity: .8 }, g1);
      }
      tx(g1, 625, 214, 'a wrong model compounds', { 'text-anchor': 'middle', 'font-size': 10.5, fill: RED, 'font-weight': 600 });
    }
    gate(g, 233, 100); gate(g, 487, 100);
    tx(g, 360, k >= 2 ? 112 : 112, k >= 2 ? 'today: what is the detour worth?' : 'set aside, twice', { 'text-anchor': 'middle', 'font-size': 12, fill: k >= 2 ? GREEN : RED, 'font-weight': 600 });
  }

  /* ============================================================ twoloss ============================================================ */
  function drawTwoLoss(k) {
    var W = 720, H = 242, s = svg(W, H), g = layer(s);
    function box(gp, x, y, w, h, name, sub, c) {
      E('rect', { x: x, y: y, width: w, height: h, rx: 6, fill: '#fff', stroke: c || INK, 'stroke-width': 1.4 }, gp);
      tx(gp, x + w / 2, y + (sub ? h / 2 - 1 : h / 2 + 4.5), name, { 'text-anchor': 'middle', 'font-size': 12.5, fill: c || INK, 'font-weight': 600 });
      if (sub) tx(gp, x + w / 2, y + h / 2 + 13, sub, { 'text-anchor': 'middle', 'font-size': 10, fill: SLATE });
    }
    /* the grade: two values held against each other, the loss named beside them */
    function grade(gp, x, y, a, b, name, c) {
      E('rect', { x: x, y: y, width: 200, height: 44, rx: 6, fill: PANEL, stroke: c, 'stroke-width': 1.4 }, gp);
      tx(gp, x + 100, y + 18, a + ' against ' + b, { 'text-anchor': 'middle', 'font-size': 11, fill: INK });
      tx(gp, x + 100, y + 35, name, { 'text-anchor': 'middle', 'font-size': 11, fill: c, 'font-weight': 600 });
    }
    function row(gp, y, tag, c) { tx(gp, 20, y, tag, { 'font-size': 10.5, fill: c, 'letter-spacing': '.08em', 'font-weight': 600 }); }
    var BH = 40;
    /* row A: fit to predict */
    row(g, 22, 'FIT TO PREDICT, Q1 TO Q3', BLUE);
    box(g, 20, 44, 120, BH, 'data', 'state, action, next state');
    arrow(g, 140, 64, 196, 64, INK);
    box(g, 200, 44, 120, BH, 'model', 'f_ϕ');
    arrow(g, 320, 64, 376, 64, INK);
    grade(g, 380, 42, 'its guess', 'the measured next state', 'prediction loss', BLUE);
    E('path', { d: 'M480 86 C 480 110, 260 110, 260 88', fill: 'none', stroke: BLUE, 'stroke-width': 1.5, 'stroke-dasharray': '5 4', 'marker-end': mk(BLUE) }, g);
    tx(g, 360, 118, 'the gradient to ϕ: direct', { 'text-anchor': 'middle', 'font-size': 10.5, fill: BLUE });
    if (k >= 1) {
      var g1 = layer(s);
      row(g1, 152, 'TRAINED ON THE TASK, Q4', RED);
      box(g1, 20, 174, 120, BH, 'state', 'x');
      arrow(g1, 140, 194, 196, 194, INK);
      box(g1, 200, 174, 120, BH, 'planner, the policy', 'dynamics inside');
      arrow(g1, 320, 194, 376, 194, INK);
      grade(g1, 380, 172, 'its action', 'what the task wanted', 'task loss', RED);
      E('path', { d: 'M480 216 C 480 226, 80 226, 80 216', fill: 'none', stroke: RED, 'stroke-width': 1.5, 'stroke-dasharray': '5 4', 'marker-end': mk(RED) }, g1);
      tx(g1, 268, 239, 'the gradient to ϕ: through the planner, an arg min', { 'text-anchor': 'middle', 'font-size': 10.5, fill: RED });
    }
    tx(g, 700, 64, 'where the data is', { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE });
    if (k >= 1) tx(g, 700, 194, 'where the use is', { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE });
  }

  var DRAW = { bill: drawBill, cluster: drawCluster, lane: drawLane, staircase: drawStair, fan: drawFan, loops: drawLoops, detours: drawDetours, twoloss: drawTwoLoss, pets: drawPets };
  var STEPS = { bill: 2, cluster: 2, lane: 1, staircase: 5, fan: 2, loops: 1, detours: 2, twoloss: 1, pets: 4 };
  var draw = DRAW[MODE] || drawBill, n = STEPS[MODE] == null ? 1 : STEPS[MODE];
  if (MODE === 'cluster' && INTRO) n = 0;
  function render(i) { mount.innerHTML = ''; draw(Math.max(0, Math.min(n, i | 0))); }
  render(0);
  return { steps: n, step: function (i) { render(i); }, reset: function () { render(0); }, finish: function () { render(n); } };
});
