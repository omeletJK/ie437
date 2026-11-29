/* ============================================================
   widget: heater-model                        (Chapter 11, Acts 1–2)

   The heater of Lectures 9 and 10 with the model taken away:

     truth   the chapter's shared heater (_heater.js), x' = x + u inside
             the band |x| ≤ 1.2 and pulled back toward the origin by
             0.35·(|x| − 1.2)² outside it, plus measurement noise
             N(0, 0.15²);  cost x² + u²
     model   x' = â x + b̂ u,  fitted by least squares on transitions
     gain    the scalar discrete Riccati equation on the FITTED model,
             P = 1 + â²P − (â b̂ P)²/(1 + b̂² P),   k̂ = â b̂ P/(1 + b̂² P),
             which for â = b̂ = 1 gives P = 1.618, k* = 0.618 (checked).

   mode: "fit"  (Version 1 — system identification)
     A random base policy u ~ U(−1, 1) excites the true heater from
     x₀ = 0 and is reset to 0 as soon as |x| leaves the band (|x| > 1.2),
     so every transition STARTS inside the band, where the truth is
     exactly x' = x + u, and the fit's only error is noise. Slider: the number
     of transitions N (4 … 200, default 12) — always the first N of ONE
     seeded stream, so the curve on the right is the slider's own path.
     Left: the transitions as points, x + u across, x′ up, so the truth
     is the diagonal; the fitted model's prediction â x + b̂ u for each
     point as a cross, tied to its point (the model is a plane in (x, u),
     so it has no single line in this view; the crosses collapse onto the
     diagonal as the fit tightens). Right: k̂(N) on a log axis of N with
     the true 0.618 dashed.
     VERIFIED IN NODE (seed 17, the default; re-derived 2026-11-29 on the
     shared heater with the reset at the band's edge):
       N = 4    â = 1.01  b̂ = 0.87  k̂ = 0.667
       N = 12   â = 1.03  b̂ = 0.94  k̂ = 0.663
       N = 50   â = 0.96  b̂ = 1.02  k̂ = 0.579
       N = 200  â = 1.00  b̂ = 1.00  k̂ = 0.618
       over N = 4 … 8 the gain wanders up to 0.129 from 0.618 (it reaches
       0.748 at N = 6); over N = 100 … 200 it stays within 0.022.
       Other seeds wander ±0.07 to ±0.13 at N = 4 … 8 and sit within
       0.01 to 0.07 by N = 100. (With the old reset at |x| > 2.5 the data
       would reach into the bend and the fit would settle at â ≈ 0.93,
       k̂ ≈ 0.56: the base policy has to stay where the heater is linear
       for the caption's 0.618 to hold.)

   mode: "backprop"  (Route 1 — differentiate the rollout into the policy)
     The fitted model is frozen at (â, b̂) = (1.02, 0.95). Under u_t = −k x_t
     from x₀ = 1,  x_{t+1} = (â − b̂ k) x_t = ρ x_t,  so x_t = ρ^t and
       J(k) = Σ_{t<T} (x_t² + u_t²) = (1 + k²) Σ_{t<T} ρ^{2t}.
     Two routes to dJ/dk, both in the widget and printed side by side:
       closed form   dJ/dk = 2k S + (1 + k²) S′·(−b̂),
                     S = Σ ρ^{2t},  S′ = dS/dρ = Σ 2t ρ^{2t−1}
       recursion     D x_{t+1} = ρ D x_t − b̂ x_t,  D x_0 = 0,
                     D u_t = −x_t − k D x_t,
                     dJ/dk = Σ (2 x_t D x_t + 2 u_t D u_t)
     — the chain rule along the rollout, which is what backpropagation
     through a model computes. The two agree to 1e-15 relative for every
     k and T tried (k = 0.3, 0.6, 0, −0.2, 2.4; T = 5 … 80).
     Sliders: k ∈ [−0.5, 2.5] (default 0.3) and T ∈ {5, 10, 20, 40, 80}
     (default 20). Left: J(k) at horizon T, its minimum marked, the
     Riccati gain of the FROZEN MODEL k* = 0.650 (P = 1.698) marked for
     reference, the stable band |ρ| < 1 shaded. Right: |dJ/dk| against T
     on a log axis for the current k, with k* and an unstable k = −0.2
     as fixed references.
     VERIFIED IN NODE:
       stable band  (â − 1)/b̂ = 0.021 < k < (â + 1)/b̂ = 2.126
       argmin_k J(k) = 0.649 for every T in {5, …, 80};  J_min = 1.6975
       k = 0.3   ρ = 0.735   |dJ/dk| = 4.2 (T 5), 5.75 (T 10), 5.90 (T ≥ 20)
       k = 0.6   ρ = 0.450   |dJ/dk| = 0.31 … 0.32, flat in T
       k = 0.0   ρ = 1.020   |dJ/dk| = 21, 108, 602, 4.4e3, 6.1e4
       k = −0.2  ρ = 1.210   |dJ/dk| = 60, 1.1e3, 1.2e5, 5.5e8, 4.8e15
       k = 2.4   ρ = −1.260  |dJ/dk| = 523, 1.4e4, 3.2e6, 7.0e10, 1.5e19
       J(−0.5) = 55 (T 5) … 8.9e27 (T 80);  J(2.5) = 172 … 1.1e22.
     Point: inside the band the gradient is bounded in T; outside it
     grows like ρ^{2T}; and even inside, the bowl is flat near k* and
     steep towards both walls, so one step size does not fit all k.
   ============================================================ */
/* shared: _heater */
IE437.widget('heater-model', function (host, opts) {
  var E = IE437.el, M = IE437.math;
  var INK = '#16181D', BLUE = '#2563EB', GREEN = '#16A34A', RED = '#D64545', AMBER = '#D97706', SLATE = '#64748B';
  var MONO = 'IBM Plex Mono, monospace';
  var mode = opts.mode === 'backprop' ? 'backprop' : 'fit';
  var SEED = opts.seed === undefined ? 17 : opts.seed;
  var KTRUE = 0.6180339887;

  function riccati(a, b) {
    var P = 1, i, Pn;
    for (i = 0; i < 2000; i++) {
      Pn = 1 + a * a * P - (a * b * P) * (a * b * P) / (1 + b * b * P);
      if (Math.abs(Pn - P) < 1e-14) { P = Pn; break; }
      P = Pn;
    }
    return { P: P, k: a * b * P / (1 + b * b * P) };
  }
  function cell(lbl, val, col) {
    return '<div style="text-align:center"><div class="wlabel">' + lbl + '</div>' +
      '<div class="wnum" style="margin-top:4px;color:' + (col || INK) + '">' + val + '</div></div>';
  }
  function legend(sv, items, x, y) {
    items.forEach(function (it, i) {
      var yy = y + i * 13;
      if (it[3] === 'dot') E('circle', { cx: x + 7, cy: yy, r: 2.6, fill: it[1] }, sv);
      else if (it[3] === 'cross') {
        E('path', { d: 'M' + (x + 4) + ' ' + (yy - 3) + 'l6 6 M' + (x + 10) + ' ' + (yy - 3) + 'l-6 6', stroke: it[1], 'stroke-width': 1.4 }, sv);
      } else E('line', { x1: x, x2: x + 14, y1: yy, y2: yy, stroke: it[1], 'stroke-width': 2, 'stroke-dasharray': it[2] || '' }, sv);
      E('text', { x: x + 18, y: yy + 3.2, 'font-size': 9, fill: INK, 'fill-opacity': .65, 'font-family': MONO, text: it[0] }, sv);
    });
  }

  var W = 412, H = 206;

  /* =============================== fit =============================== */
  if (mode === 'fit') {
    var NS = [4, 5, 6, 7, 8, 10, 12, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120, 150, 200], ni = 6, NMAX = 200;
    var NOISE = 0.15, BAND = IE437.heater.B;          /* reset at the band's edge: the base policy explores where the heater is linear */
    /* one seeded stream; the slider only chooses how much of it to use */
    var D = (function () {
      var rand = IE437.rng(SEED), x = 0, out = [], i, u, x2;
      var gauss = function () { var a = rand(); if (a < 1e-12) a = 1e-12; var b = rand(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); };
      for (i = 0; i < NMAX; i++) {
        u = rand() * 2 - 1; x2 = IE437.heater.step(x, u) + NOISE * gauss();
        out.push([x, u, x2]); x = Math.abs(x2) > BAND ? 0 : x2;
      }
      return out;
    })();
    function fit(n) {
      var Sxx = 0, Sxu = 0, Suu = 0, Sxy = 0, Suy = 0, i, x, u, y, det;
      for (i = 0; i < n; i++) { x = D[i][0]; u = D[i][1]; y = D[i][2]; Sxx += x * x; Sxu += x * u; Suu += u * u; Sxy += x * y; Suy += u * y; }
      det = Sxx * Suu - Sxu * Sxu;
      if (Math.abs(det) < 1e-9) return null;
      return { a: (Suu * Sxy - Sxu * Suy) / det, b: (Sxx * Suy - Sxu * Sxy) / det };
    }
    var curve = [], n, m;
    for (n = 4; n <= NMAX; n++) { m = fit(n); if (m) curve.push([Math.log(n) / Math.LN10, riccati(m.a, m.b).k]); }

    host.innerHTML =
      '<div class="wbar"><span class="wt">System identification on the heater &mdash; fit, then solve the fitted model</span>' +
      '<span class="wspacer"></span><span data-sl></span></div>' +
      '<div class="wbody">' +
      '<div style="display:flex;gap:18px;justify-content:center">' +
      '<div style="display:flex;flex-direction:column;align-items:center;gap:4px">' +
      '<div class="wlabel">the transitions, and the model&rsquo;s prediction for each</div><div data-c1></div></div>' +
      '<div style="display:flex;flex-direction:column;align-items:center;gap:4px">' +
      '<div class="wlabel">the gain the fitted model asks for, against N</div><div data-c2></div></div></div>' +
      '<div data-num style="display:flex;gap:22px;justify-content:center;align-items:baseline;min-height:36px;' +
      'font:400 12px/1.5 var(--sans);color:var(--ink2);border-top:1px solid rgba(22,24,29,.075);padding-top:9px"></div></div>';
    var s1 = IE437.svg(W, H), s2 = IE437.svg(W, H);
    host.querySelector('[data-c1]').appendChild(s1);
    host.querySelector('[data-c2]').appendChild(s2);

    function drawFit() {
      var N = NS[ni], mdl = fit(N), i, p, s, px, py, mx, my;
      /* ---- left: (x + u, x') with the diagonal and the model's crosses ---- */
      var L = 3.6, m1 = IE437.plot(s1, {
        w: W, h: H, pad: { l: 40, r: 12, t: 12, b: 32 }, xdom: [-L, L], ydom: [-L, L],
        xticks: [-3, -2, -1, 0, 1, 2, 3], yticks: [-3, -2, -1, 0, 1, 2, 3],
        series: [{ pts: [[-L, -L], [L, L]], color: SLATE, w: 1.2, dash: '5 4' }]
      });
      for (i = 0; i < N; i++) {
        p = D[i]; s = p[0] + p[1];
        px = m1.X(Math.max(-L, Math.min(L, s))); py = m1.Y(Math.max(-L, Math.min(L, p[2])));
        if (mdl) {
          my = m1.Y(Math.max(-L, Math.min(L, mdl.a * p[0] + mdl.b * p[1])));
          E('line', { x1: px, x2: px, y1: py, y2: my, stroke: AMBER, 'stroke-opacity': .5, 'stroke-width': 1 }, s1);
          E('path', { d: 'M' + (px - 3) + ' ' + (my - 3) + 'l6 6 M' + (px + 3) + ' ' + (my - 3) + 'l-6 6', stroke: AMBER, 'stroke-width': 1.4 }, s1);
        }
        E('circle', { cx: px, cy: py, r: N > 60 ? 2.2 : 3, fill: BLUE, 'fill-opacity': N > 60 ? .7 : .9 }, s1);
      }
      M(s1, (m1.X(0) + m1.X(L)) / 2, H - 4, 'x + u', { 'font-size': 12, 'text-anchor': 'middle', fill: SLATE });
      M(s1, 12, m1.Y(0) + 4, "x'", { 'font-size': 12, 'text-anchor': 'middle', fill: SLATE });
      /* bottom right, the one corner the diagonal and the data never reach */
      E('text', { x: m1.X(L) - 4, y: m1.Y(-L) - 16, 'font-size': 9, fill: SLATE, 'text-anchor': 'end', 'font-family': MONO, text: 'truth inside the band: x′ = x + u,' }, s1);
      E('text', { x: m1.X(L) - 4, y: m1.Y(-L) - 4, 'font-size': 9, fill: SLATE, 'text-anchor': 'end', 'font-family': MONO, text: 'the diagonal' }, s1);
      legend(s1, [['transition (x + u, x′)', BLUE, '', 'dot'], ['model: â x + b̂ u', AMBER, '', 'cross']], 48, 24);

      /* ---- right: k̂ against N, log axis ---- */
      var TK = [4, 10, 20, 50, 100, 200], tkv = TK.map(function (t) { return Math.log(t) / Math.LN10; }), lab = {};
      TK.forEach(function (t, j) { lab[tkv[j].toFixed(6)] = String(t); });
      var YLO = 0.3, YHI = 1.0, cv = curve.map(function (c) { return [c[0], Math.max(YLO, Math.min(YHI, c[1]))]; });
      var m2 = IE437.plot(s2, {
        w: W, h: H, pad: { l: 42, r: 12, t: 12, b: 32 }, xdom: [Math.log(4) / Math.LN10 - 0.02, Math.log(200) / Math.LN10 + 0.02], ydom: [YLO, YHI],
        xticks: tkv, xfmt: function (t) { return lab[t.toFixed(6)] || ''; },
        yticks: [0.4, 0.6, 0.8, 1.0], yfmt: function (t) { return t.toFixed(1); },
        series: [{ pts: cv, color: BLUE, w: 1.8 }]
      });
      E('line', { x1: m2.X(Math.log(4) / Math.LN10), x2: m2.X(Math.log(200) / Math.LN10), y1: m2.Y(KTRUE), y2: m2.Y(KTRUE), stroke: INK, 'stroke-width': 1.2, 'stroke-dasharray': '5 4', 'stroke-opacity': .55 }, s2);
      E('text', { x: m2.X(Math.log(200) / Math.LN10) - 2, y: m2.Y(KTRUE) + 12, 'font-size': 9.5, fill: INK, 'fill-opacity': .65, 'text-anchor': 'end', 'font-family': MONO, text: 'k* = 0.618  (the true heater)' }, s2);
      if (mdl) {
        var kh = riccati(mdl.a, mdl.b).k, cx = m2.X(Math.log(N) / Math.LN10), cy = m2.Y(Math.max(YLO, Math.min(YHI, kh)));
        E('line', { x1: cx, x2: cx, y1: m2.Y(YLO), y2: cy, stroke: INK, 'stroke-opacity': .3 }, s2);
        E('circle', { cx: cx, cy: cy, r: 5.5, fill: INK }, s2);
      }
      M(s2, (m2.X(Math.log(4) / Math.LN10) + m2.X(Math.log(200) / Math.LN10)) / 2, H - 4, '\\text{transitions } N\\text{, log axis}', { 'font-size': 11, 'text-anchor': 'middle', fill: SLATE });
      M(s2, 14, m2.Y(0.65), 'k', { 'font-size': 12, 'text-anchor': 'middle', fill: SLATE });
      E('text', { x: 14.5, y: m2.Y(0.65) - 7, 'font-size': 11, 'text-anchor': 'middle', fill: SLATE, 'font-family': 'KaTeX_Main, serif', text: 'ˆ' }, s2);

      host.querySelector('[data-num]').innerHTML = !mdl
        ? '<div style="color:var(--ink3)">too few transitions to separate â from b̂</div>'
        : cell('N', String(N)) +
          cell('â', mdl.a.toFixed(3), AMBER) + cell('b̂', mdl.b.toFixed(3), AMBER) +
          cell('k̂ from the fitted Riccati', riccati(mdl.a, mdl.b).k.toFixed(3), Math.abs(riccati(mdl.a, mdl.b).k - KTRUE) < 0.02 ? BLUE : INK) +
          cell('|k̂ &minus; 0.618|', Math.abs(riccati(mdl.a, mdl.b).k - KTRUE).toFixed(3));
    }
    var dial = IE437.slider(host.querySelector('[data-sl]'), {
      label: 'transitions N', min: 0, max: NS.length - 1, step: 1, value: ni, width: 150,
      fmt: function (i) { return String(NS[i]); },
      on: function (i) { ni = i; drawFit(); }
    });
    drawFit();
    return { reset: function () { dial.set(6); }, finish: function () { drawFit(); } };
  }

  /* ============================= backprop ============================= */
  var A = 1.02, B = 0.95, TS = [5, 10, 20, 40, 80], ti = 2, kcur = 0.3;
  var KM = riccati(A, B), KLO = (A - 1) / B, KHI = (A + 1) / B;
  function J(k, T) { var r = A - B * k, S = 0, t; for (t = 0; t < T; t++) S += Math.pow(r, 2 * t); return (1 + k * k) * S; }
  function dJclosed(k, T) {
    var r = A - B * k, S = 0, dS = 0, t;
    for (t = 0; t < T; t++) { S += Math.pow(r, 2 * t); dS += 2 * t * Math.pow(r, 2 * t - 1); }
    return 2 * k * S + (1 + k * k) * dS * (-B);
  }
  function dJrec(k, T) {
    var r = A - B * k, x = 1, Dx = 0, g = 0, t, u, Du, xn, Dxn;
    for (t = 0; t < T; t++) { u = -k * x; Du = -x - k * Dx; g += 2 * x * Dx + 2 * u * Du; xn = r * x; Dxn = r * Dx - B * x; x = xn; Dx = Dxn; }
    return g;
  }

  host.innerHTML =
    '<div class="wbar"><span class="wt">Backpropagate through the fitted model into the gain</span>' +
    '<span class="wspacer"></span><span data-sk></span><span data-st style="margin-left:10px"></span></div>' +
    '<div class="wbody">' +
    '<div style="display:flex;gap:18px;justify-content:center">' +
    '<div style="display:flex;flex-direction:column;align-items:center;gap:4px">' +
    '<div class="wlabel">the model&rsquo;s cost J(k) over the horizon T</div><div data-c1></div></div>' +
    '<div style="display:flex;flex-direction:column;align-items:center;gap:4px">' +
    '<div class="wlabel">the gradient&rsquo;s size |dJ/dk| against the horizon</div><div data-c2></div></div></div>' +
    '<div data-num style="display:flex;gap:22px;justify-content:center;align-items:baseline;min-height:36px;' +
    'font:400 12px/1.5 var(--sans);color:var(--ink2);border-top:1px solid rgba(22,24,29,.075);padding-top:9px"></div></div>';
  var b1 = IE437.svg(W, H), b2 = IE437.svg(W, H);
  host.querySelector('[data-c1]').appendChild(b1);
  host.querySelector('[data-c2]').appendChild(b2);

  function drawBP() {
    var T = TS[ti], k, i, pts = [], YHI = 12, best = null, v;
    for (i = 0; i <= 300; i++) {
      k = -0.5 + 3 * i / 300; v = J(k, T);
      if (!best || v < best.v) best = { k: k, v: v };
      pts.push([k, Math.min(YHI + 0.4, v)]);
    }
    var m1 = IE437.plot(b1, {
      w: W, h: H, pad: { l: 40, r: 12, t: 12, b: 32 }, xdom: [-0.5, 2.5], ydom: [0, YHI],
      xticks: [-0.5, 0, 0.5, 1, 1.5, 2, 2.5], xfmt: function (t) { return t.toFixed(1); }, yticks: [0, 4, 8, 12],
      series: []
    });
    /* the stable band */
    E('rect', { x: m1.X(KLO), y: m1.Y(YHI), width: m1.X(KHI) - m1.X(KLO), height: m1.Y(0) - m1.Y(YHI), fill: GREEN, 'fill-opacity': .07 }, b1);
    M(b1, m1.X((KLO + KHI) / 2), m1.Y(YHI) + 13, '|ρ|\\,<\\,1\\text{: stable}', { 'font-size': 10.5, 'text-anchor': 'middle', fill: GREEN });
    M(b1, m1.X(KLO) - 4, m1.Y(YHI) + 13, '|ρ|\\,>\\,1', { 'font-size': 10.5, 'text-anchor': 'end', fill: RED });
    M(b1, m1.X(KHI) + 4, m1.Y(YHI) + 13, '|ρ|\\,>\\,1', { 'font-size': 10.5, 'text-anchor': 'start', fill: RED });
    /* the curve, drawn after the band so it stays on top */
    E('path', { d: pts.map(function (p, j) { return (j ? 'L' : 'M') + m1.X(p[0]).toFixed(1) + ' ' + m1.Y(p[1]).toFixed(1); }).join(' '), fill: 'none', stroke: BLUE, 'stroke-width': 2, 'stroke-linejoin': 'round' }, b1);
    /* the model's Riccati gain, for reference */
    E('line', { x1: m1.X(KM.k), x2: m1.X(KM.k), y1: m1.Y(0), y2: m1.Y(YHI), stroke: SLATE, 'stroke-width': 1.2, 'stroke-dasharray': '5 4' }, b1);
    M(b1, m1.X(KM.k) + 5, m1.Y(YHI) + 30, 'k^* = ' + KM.k.toFixed(3), { 'font-size': 11, fill: SLATE });
    E('text', { x: m1.X(KM.k) + 5, y: m1.Y(YHI) + 42, 'font-size': 9, fill: SLATE, 'font-family': MONO, text: 'Riccati of the fitted model' }, b1);
    /* the minimum */
    E('circle', { cx: m1.X(best.k), cy: m1.Y(best.v), r: 4, fill: 'none', stroke: GREEN, 'stroke-width': 2 }, b1);
    E('text', { x: m1.X(best.k), y: m1.Y(best.v) + 16, 'font-size': 9, fill: GREEN, 'text-anchor': 'middle', 'font-family': MONO, text: 'min at ' + best.k.toFixed(2) }, b1);
    /* the current k and the slope it would follow */
    var Jk = J(kcur, T), g = dJclosed(kcur, T), gr = dJrec(kcur, T), rho = A - B * kcur;
    var cy = m1.Y(Math.min(YHI + 0.4, Jk)), cx = m1.X(kcur);
    E('circle', { cx: cx, cy: cy, r: 5.5, fill: INK }, b1);
    var dir = g > 0 ? -1 : 1, ay = cy < 30 ? cy + 30 : cy - 14;
    if (dir > 0 && cx + 90 > W - 12) dir = -1; else if (dir < 0 && cx - 90 < 40) dir = 1;
    E('path', { d: 'M' + cx + ' ' + ay + 'L' + (cx + dir * 34) + ' ' + ay + 'M' + (cx + dir * 34) + ' ' + ay + 'L' + (cx + dir * 26) + ' ' + (ay - 4) + 'M' + (cx + dir * 34) + ' ' + ay + 'L' + (cx + dir * 26) + ' ' + (ay + 4), fill: 'none', stroke: AMBER, 'stroke-width': 2.2, 'stroke-linecap': 'round' }, b1);
    M(b1, cx + dir * 38, ay + 4, '-dJ/dk', { 'font-size': 11, fill: AMBER, 'text-anchor': dir > 0 ? 'start' : 'end' });
    M(b1, (m1.X(-0.5) + m1.X(2.5)) / 2, H - 4, '\\text{gain } k', { 'font-size': 11, 'text-anchor': 'middle', fill: SLATE });
    M(b1, 12, m1.Y(6) + 4, 'J', { 'font-size': 12, 'text-anchor': 'middle', fill: SLATE });

    /* ---- right: |dJ/dk| against T on log axes ---- */
    var lg = function (x) { return Math.log(Math.max(1e-3, Math.abs(x))) / Math.LN10; };
    var YL = -1, YU = 20, mk = function (kk) { return TS.map(function (t, j) { return [j, Math.min(YU, Math.max(YL, lg(dJclosed(kk, t))))]; }); };
    var m2 = IE437.plot(b2, {
      w: W, h: H, pad: { l: 46, r: 12, t: 12, b: 32 }, xdom: [-0.2, 4.2], ydom: [YL, YU],
      xticks: [0, 1, 2, 3, 4], xfmt: function (t) { return String(TS[t]); },
      yticks: [0, 5, 10, 15, 20], yfmt: function (t) { return t === 0 ? '1' : '10' + String(t).replace(/\d/g, function (d) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]; }); },
      series: [{ pts: mk(-0.2), color: RED, w: 1.4, dash: '5 4' }, { pts: mk(KM.k), color: GREEN, w: 1.4, dash: '5 4' }, { pts: mk(kcur), color: BLUE, w: 2.2, dots: true }]
    });
    E('circle', { cx: m2.X(ti), cy: m2.Y(Math.min(YU, Math.max(YL, lg(g)))), r: 5.5, fill: INK }, b2);
    legend(b2, [['this k', BLUE], ['k = −0.2  (ρ = 1.21, unstable)', RED, '5 4'], ['k = k*  (ρ = ' + (A - B * KM.k).toFixed(2) + ')', GREEN, '5 4']], 56, 24);
    M(b2, (m2.X(0) + m2.X(4)) / 2, H - 4, '\\text{horizon } T\\text{, log axis}', { 'font-size': 11, 'text-anchor': 'middle', fill: SLATE });

    var fe = function (x) { return Math.abs(x) >= 1e4 ? x.toExponential(2) : Math.abs(x) >= 100 ? x.toFixed(0) : x.toFixed(3); };
    host.querySelector('[data-num]').innerHTML =
      cell('k', kcur.toFixed(2)) + cell('T', String(T)) +
      cell('&rho; = &acirc; &minus; b&#x302; k', rho.toFixed(3), Math.abs(rho) < 1 ? GREEN : RED) +
      cell('J(k)', fe(Jk)) +
      cell('dJ/dk, closed form', fe(g), AMBER) + cell('dJ/dk, by the recursion', fe(gr), AMBER);
  }
  var dk = IE437.slider(host.querySelector('[data-sk]'), {
    label: 'gain k', min: -0.5, max: 2.5, step: 0.01, value: kcur, width: 150,
    fmt: function (v) { return v.toFixed(2); }, on: function (v) { kcur = v; drawBP(); }
  });
  var dt = IE437.slider(host.querySelector('[data-st]'), {
    label: 'horizon T', min: 0, max: TS.length - 1, step: 1, value: ti, width: 90,
    fmt: function (i) { return String(TS[i]); }, on: function (i) { ti = i; drawBP(); }
  });
  drawBP();
  return { reset: function () { kcur = 0.3; ti = 2; dk.set(kcur, false); dt.set(ti, false); drawBP(); }, finish: function () { drawBP(); } };
});
