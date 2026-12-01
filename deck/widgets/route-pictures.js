/* ============================================================
   widget: route-pictures                        (Chapter 11, Acts 2–3)
   The source deck's own figures for the two routes from a learned model
   to a policy, redrawn in the manner of Ch 10's pg-pictures: plain
   figure panels, stepped where the source steps, every step redrawn.

   mode "chain"     source pp. 61, 69 — backpropagating through the model
                    into the policy. Step 0: the computation graph
                    a_t = π_θ(s_t) → s_{t+1} = f(s_t, a_t) → … with the
                    reward boxes above, blue forward arrows. Step 1: red
                    "backprop" arrows run back along every edge. Step 2:
                    beneath it, the true trajectory (solid) and the model's
                    (dashed) leave one dot together and drift apart; the
                    chain of Jacobians runs along the dashed one.
                    Stepped (2).  760 × 330.
   mode "bias"      source p. 63 — PILCO's Figure 1, computed: nine seeded
                    crosses; three interpolants through them (GP means with
                    length scales 0.5, 1 and 2, near-zero noise) that agree
                    at the data and nowhere else; a GP band (length scale 1,
                    small noise) pinched at the crosses and wide between.
                    One panel per press. Stepped (2).  760 × 280.
   mode "stages"    source pp. 70–72 — the imitation route in three
                    problems. Step 0: the planner's trajectory (dashed, dark
                    dots) and the one the current policy would produce (grey)
                    disagree; min over u, x subject to the dynamics, the
                    policy not yet in the problem. (The source's step 0 draws
                    collocation's unmet dynamics; Lecture 9 taught shooting
                    only, so the gap here is planner against policy, the
                    constraint this slide adds.) Step 1: one grey curve, the
                    planner's; θ joins the minimisers and u_t = π_θ(x_t)
                    joins the constraints.
                    Step 2: the same curve in red: min over τ, θ of c(τ)
                    subject to u_t = π_θ(x_t). Stepped (2).  760 × 300.
   mode "biases"    source p. 112 — decision-centric modelling with functional
                    inductive biases. Step 0: Data → Feature → Model → Decision.
                    Step 1: the two bias families under the two middle arrows,
                    representation learning (dimension reduction, conditional
                    independence, relationships) and constraint imposing
                    (linearity, convexity, stability, Markovian; submodularity,
                    decomposability, permutation invariance for sets), with the
                    architectures that do both between them. Step 2: the red box
                    of desired characteristics. Stepped (2).  760 × 300.
   mode "rows"      source p. 74 — the three problems as rows: label box,
                    objective (red), dynamics constraint (blue), policy
                    constraint (green); one row per press, lecture tags on
                    the label boxes. Stepped (2).  780 × 260.
   mode "triangle"  source p. 99 — Sutton's Figure 8.1: value/policy,
                    experience and model joined by four arcs. Step 1 lights
                    direct RL and acting in blue (Lecture 8); step 2 lights
                    model learning and planning in green (Lecture 7's backup
                    on a learned model). Stepped (2).  560 × 280.
   mode "arrows"    source pp. 100–101 — three real trajectories fanning
                    down the panel, four seeded green dots on them, and from
                    each dot an imagined rollout of h blue arrow segments
                    leaving the curve at a slight angle. Slider "branch
                    length h", 1…5, default 1. Not stepped.  620 × 300.
   mode "onenum"    the one-number planner u*(φ) = arg min ½(u − φ)² + ½u²,
                    whose answer is φ/2. One panel (2026-11-30; the cost
                    parabola on the left went, the slide's formula says what
                    the planner minimises): u* against φ, slope ½, the expert
                    action 1 dashed, the red gap the loss measures, and under
                    it the two derivatives with their values. Slider "model's
                    number ϕ", −2…3, default 0. Not stepped.  760 × 260.
                    The glyph: IE437.math renders \phi as ϕ (U+03D5), the same
                    face KaTeX gives \phi in the body, since 2026-12-02.
   ============================================================ */
IE437.widget('route-pictures', function (host, opts) {
  var E = IE437.el;
  var INK = '#16181D', BLUE = '#2563EB', GREEN = '#16A34A', RED = '#D64545', AMBER = '#D97706', SLATE = '#64748B',
      GREY = '#9AA0A6', PANEL = '#F1F1ED', PANEL2 = '#E7E7E1';
  var MODE = opts.mode || 'chain';
  var uid = 'rp' + Math.floor(Math.random() * 1e9);
  var SLIDERS = { arrows: 1, onenum: 1 };

  if (SLIDERS[MODE]) {
    host.innerHTML = '<div class="wbar"><span class="wt">' + (MODE === 'arrows' ? 'Short rollouts from real states' : 'The one-number planner') +
      '</span><span class="wspacer"></span><span data-sl data-try-anchor></span></div>' +
      '<div class="wbody" style="align-items:center;justify-content:center;padding:10px 12px 6px"><div data-c></div></div>';
  } else {
    host.innerHTML = '<div class="wbody" style="align-items:center;justify-content:center;padding:10px 12px 6px"><div data-c></div></div>';
  }
  var mount = host.querySelector('[data-c]');

  /* ---------- drawing helpers ---------- */
  function svg(w, h) {
    var s = IE437.svg(w, h); mount.appendChild(s); var d = E('defs', {}, s);
    [['k', INK], ['b', BLUE], ['g', GREEN], ['r', RED], ['s', SLATE], ['a', AMBER]].forEach(function (c) {
      var m = E('marker', { id: uid + c[0], viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, d);
      E('path', { d: 'M0 0L10 5L0 10Z', fill: c[1] }, m); });
    return s;
  }
  function mk(c) { return 'url(#' + uid + ({ '#16181D': 'k', '#2563EB': 'b', '#16A34A': 'g', '#D64545': 'r', '#64748B': 's', '#D97706': 'a' }[c] || 'k') + ')'; }
  function arrow(s, x1, y1, x2, y2, c, extra) {
    var a = { x1: x1, y1: y1, x2: x2, y2: y2, stroke: c, 'stroke-width': 1.6, 'marker-end': mk(c) };
    for (var q in extra || {}) a[q] = extra[q];
    return E('line', a, s);
  }
  function path(s, d, c, w, extra) {
    var a = { d: d, fill: 'none', stroke: c, 'stroke-width': w || 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    for (var q in extra || {}) a[q] = extra[q];
    return E('path', a, s);
  }
  /* plain words in the deck's sans */
  function tx(s, x, y, str, a) {
    var at = { x: x, y: y, 'font-size': 12, fill: INK, text: str }; for (var k in a || {}) at[k] = a[k];
    return E('text', at, s);
  }
  /* anything that names a quantity: the KaTeX faces, 1.25 × the sans size */
  function mt(s, x, y, tex, a) {
    var m = { 'font-size': 12 }; for (var q in a || {}) m[q] = a[q];
    m['font-size'] = Math.round(parseFloat(m['font-size']) * 1.25 * 10) / 10;
    return IE437.math(s, x, y, tex, m);
  }
  function layer(s, op) { return E('g', op != null ? { opacity: op } : {}, s); }
  function rbox(s, x, y, w, h, fill, stroke, fo) {
    return E('rect', { x: x, y: y, width: w, height: h, rx: 6, fill: fill, 'fill-opacity': fo == null ? 1 : fo, stroke: stroke, 'stroke-width': 1.4 }, s);
  }
  function curve(pts) {                         /* a smooth path through sample points (Catmull–Rom → cubic) */
    var d = 'M' + pts[0][0].toFixed(1) + ' ' + pts[0][1].toFixed(1), i;
    for (i = 0; i < pts.length - 1; i++) {
      var p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      var c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6], c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += 'C' + c1[0].toFixed(1) + ' ' + c1[1].toFixed(1) + ',' + c2[0].toFixed(1) + ' ' + c2[1].toFixed(1) + ',' + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1);
    }
    return d;
  }
  function poly(fn, t0, t1, n, X, Y) {        /* sample a function into a path */
    var d = '', i; for (i = 0; i <= n; i++) { var t = t0 + (t1 - t0) * i / n; d += (i ? 'L' : 'M') + X(t).toFixed(1) + ' ' + Y(fn(t)).toFixed(1); }
    return d;
  }

  /* ---------- a little GP algebra (after gp-posterior) ---------- */
  function chol(A) {
    var n = A.length, L = [], i, j, k, s;
    for (i = 0; i < n; i++) L.push(new Float64Array(n));
    for (i = 0; i < n; i++) for (j = 0; j <= i; j++) {
      s = A[i][j];
      for (k = 0; k < j; k++) s -= L[i][k] * L[j][k];
      if (i === j) { if (s <= 0) s = 1e-10; L[i][j] = Math.sqrt(s); }
      else L[i][j] = s / L[j][j];
    }
    return L;
  }
  function solveL(L, b) {
    var n = L.length, y = new Float64Array(n), i, k, s;
    for (i = 0; i < n; i++) { s = b[i]; for (k = 0; k < i; k++) s -= L[i][k] * y[k]; y[i] = s / L[i][i]; }
    return y;
  }
  function solveLT(L, b) {
    var n = L.length, x = new Float64Array(n), i, k, s;
    for (i = n - 1; i >= 0; i--) { s = b[i]; for (k = i + 1; k < n; k++) s -= L[k][i] * x[k]; x[i] = s / L[i][i]; }
    return x;
  }
  function gpFit(X, Y, lam, amp, sn) {
    var n = X.length, K = [], i, j;
    function k(a, b) { var d = a - b; return amp * amp * Math.exp(-0.5 * d * d / (lam * lam)); }
    for (i = 0; i < n; i++) K.push(new Float64Array(n));
    for (i = 0; i < n; i++) for (j = 0; j < n; j++) K[i][j] = k(X[i], X[j]) + (i === j ? sn * sn : 0);
    var L = chol(K), a = solveLT(L, solveL(L, Y));
    return function (x) {
      var kv = new Float64Array(n), mu = 0, vv = 0;
      for (i = 0; i < n; i++) kv[i] = k(x, X[i]);
      for (i = 0; i < n; i++) mu += kv[i] * a[i];
      var v = solveL(L, kv);
      for (i = 0; i < n; i++) vv += v[i] * v[i];
      return { mu: mu, s: Math.sqrt(Math.max(1e-12, amp * amp - vv)) };
    };
  }

  /* ============================================================ chain ============================================================ */
  function drawChain(k) {
    var W = 760, H = 330, s = svg(W, H), g = layer(s);
    var bw = [136, 156, 156, 156], gap = 44, x0 = 12, by = 100, bh = 40, ry = 22, rh = 34, rw = 112;
    var bx = [], i, x = x0; for (i = 0; i < 4; i++) { bx.push(x); x += bw[i] + gap; }
    var labels = ['a_t = \\pi_\\theta(s_t)', 's_{t+1} = f(s_t, a_t)', 'a_{t+1} = \\pi_\\theta(s_{t+1})', 's_{t+2} = f(s_{t+1}, a_{t+1})'];
    for (i = 0; i < 4; i++) {
      rbox(g, bx[i], by, bw[i], bh, PANEL, INK);
      mt(g, bx[i] + bw[i] / 2, by + bh / 2 + 5, labels[i], { 'text-anchor': 'middle', 'font-size': 11.5 });
    }
    /* the reward boxes above the action boxes */
    [0, 2].forEach(function (j) {
      var cx = bx[j] + bw[j] / 2;
      rbox(g, cx - rw / 2, ry, rw, rh, PANEL, INK);
      mt(g, cx, ry + rh / 2 + 5, j === 0 ? 'r(s_t, a_t)' : 'r(s_{t+1}, a_{t+1})', { 'text-anchor': 'middle', 'font-size': 11.5 });
      arrow(g, cx - 6, by - 2, cx - 6, ry + rh + 3, BLUE, { 'stroke-width': 2 });
    });
    /* forward edges */
    for (i = 0; i < 3; i++) arrow(g, bx[i] + bw[i] + 2, by + bh / 2 - 6, bx[i + 1] - 3, by + bh / 2 - 6, BLUE, { 'stroke-width': 2 });
    if (k < 2) tx(g, W / 2, 205, 'blue: the forward pass, every state computed by the model', { fill: BLUE, 'font-size': 10.5, 'text-anchor': 'middle' });
    if (k >= 1) {
      var g1 = layer(s);
      for (i = 0; i < 3; i++) {
        arrow(g1, bx[i + 1] - 2, by + bh / 2 + 7, bx[i] + bw[i] + 3, by + bh / 2 + 7, RED, { 'stroke-width': 2 });
        tx(g1, bx[i] + bw[i] + gap / 2, by + bh + 14, 'backprop', { fill: RED, 'font-size': 9.5, 'text-anchor': 'middle', 'font-weight': 600 });
      }
      [0, 2].forEach(function (j) {
        var cx = bx[j] + bw[j] / 2;
        arrow(g1, cx + 6, ry + rh + 2, cx + 6, by - 3, RED, { 'stroke-width': 2 });
        tx(g1, cx + 13, by - 14, 'backprop', { fill: RED, 'font-size': 9.5, 'font-weight': 600 });
      });
      if (k < 2) tx(g1, W / 2, 224, 'red: the gradient back along every edge, one Jacobian of f and of π per step', { fill: RED, 'font-size': 10.5, 'text-anchor': 'middle' });
    }
    if (k >= 2) {
      var g2 = layer(s), ax = 40, ay = 300, axr = 740, ayt = 178;
      arrow(g2, ax, ay, axr, ay, INK, { 'stroke-width': 1.1, 'stroke-opacity': .5 });
      arrow(g2, ax, ay, ax, ayt, INK, { 'stroke-width': 1.1, 'stroke-opacity': .5 });
      function X(t) { return ax + 20 + t * (axr - ax - 40); }
      function tru(t) { return 250 - 22 * Math.sin(2 * Math.PI * 1.4 * t + 0.3) * (0.7 + 0.5 * t) - 34 * t; }
      function mod(t) { return tru(t) + 50 * Math.pow(t, 1.4); }
      path(g2, poly(tru, 0, 1, 120, X, function (v) { return v; }), BLUE, 2);
      path(g2, poly(mod, 0, 1, 120, X, function (v) { return v; }), BLUE, 2, { 'stroke-dasharray': '6 5' });
      E('circle', { cx: X(0), cy: tru(0), r: 5.5, fill: BLUE }, g2);
      mt(g2, X(0) - 8, tru(0) + 18, 's_0', { 'font-size': 10.5, fill: BLUE });
      tx(g2, X(1) + 4, tru(1) + 4, 'true', { fill: BLUE, 'font-size': 10 });
      tx(g2, X(1) + 4, mod(1) + 4, 'model', { fill: BLUE, 'font-size': 10 });
      tx(g2, W / 2, H - 8, 'the model’s trajectory drifts from the true one; the chain of Jacobians runs along the dashed curve', { fill: SLATE, 'font-size': 10.5, 'text-anchor': 'middle' });
    }
  }

  /* ============================================================ bias ============================================================ */
  function drawBias(k) {
    var W = 760, H = 280, s = svg(W, H);
    var rand = IE437.rng(opts.seed == null ? 11 : +opts.seed);
    var XS = [-4, -3, -1.5, -0.5, 0.5, 1.5, 2.5, 3.5, 4.5];
    var YS = XS.map(function (x) { return Math.max(-2.2, Math.min(2.2, 1.5 * Math.sin(0.9 * x + 0.6) + 0.5 * Math.cos(2.1 * x) + (rand() - 0.5) * 0.9)); });
    var pw = 216, ph = 178, py = 42, PX0 = [40, 284, 528];
    var titles = ['observed transitions', 'three plausible models', 'a probabilistic model'];
    function panel(j, on) {
      var g = layer(s, on ? 1 : .22), x0 = PX0[j];
      function X(v) { return x0 + (v + 5) / 10 * pw; }
      function Y(v) { return py + ph / 2 - v / 2.5 * (ph / 2); }
      tx(g, x0 + pw / 2, 26, titles[j], { 'text-anchor': 'middle', 'font-size': 11.5, 'font-weight': 600, fill: on ? INK : SLATE });
      E('rect', { x: x0, y: py, width: pw, height: ph, fill: PANEL, stroke: PANEL2 }, g);
      E('line', { x1: x0, x2: x0 + pw, y1: Y(0), y2: Y(0), stroke: INK, 'stroke-opacity': .18 }, g);
      [-5, 0, 5].forEach(function (t) { tx(g, X(t), py + ph + 14, String(t).replace('-', '−'), { 'text-anchor': 'middle', 'font-size': 9.5, fill: SLATE }); });
      [-2, 0, 2].forEach(function (t) { tx(g, x0 - 5, Y(t) + 3.5, String(t).replace('-', '−'), { 'text-anchor': 'end', 'font-size': 9.5, fill: SLATE }); });
      mt(g, x0 + pw + 2, py + ph + 29, '(x_i,u_i)', { 'text-anchor': 'end', 'font-size': 9.5, fill: SLATE });
      mt(g, x0 + 4, py + 12, 'f(x_i,u_i)', { 'font-size': 9.5, fill: SLATE });
      return { g: g, X: X, Y: Y, clip: function (v) { return Math.max(-2.5, Math.min(2.5, v)); } };
    }
    function crosses(p) {
      XS.forEach(function (x, i) {
        var cx = p.X(x), cy = p.Y(YS[i]);
        E('path', { d: 'M' + (cx - 4) + ' ' + (cy - 4) + 'l8 8M' + (cx + 4) + ' ' + (cy - 4) + 'l-8 8', stroke: INK, 'stroke-width': 1.8, 'stroke-linecap': 'round' }, p.g);
      });
    }
    var p0 = panel(0, true); crosses(p0);
    var p1 = panel(1, k >= 1);
    if (k >= 1) {
      [[0.45, RED, '5 3'], [0.9, BLUE, '5 3'], [1.8, GREEN, '5 3']].forEach(function (m) {
        var f = gpFit(XS, YS, m[0], 1.6, 0.02);
        path(p1.g, poly(function (x) { return p1.clip(f(x).mu); }, -5, 5, 200, p1.X, p1.Y), m[1], 1.6, { 'stroke-dasharray': m[2] });
      });
      crosses(p1);
    }
    var p2 = panel(2, k >= 2);
    if (k >= 2) {
      var f = gpFit(XS, YS, 1.0, 1.6, 0.08), n = 160, i, up = [], lo = [], mid = [];
      for (i = 0; i <= n; i++) { var x = -5 + 10 * i / n, q = f(x); mid.push([x, q.mu]); up.push([x, p2.clip(q.mu + 2 * q.s)]); lo.push([x, p2.clip(q.mu - 2 * q.s)]); }
      var d = up.map(function (p, j) { return (j ? 'L' : 'M') + p2.X(p[0]).toFixed(1) + ' ' + p2.Y(p[1]).toFixed(1); }).join('');
      for (i = n; i >= 0; i--) d += 'L' + p2.X(lo[i][0]).toFixed(1) + ' ' + p2.Y(lo[i][1]).toFixed(1);
      E('path', { d: d + 'Z', fill: SLATE, 'fill-opacity': .32, stroke: SLATE, 'stroke-width': 1, 'stroke-opacity': .6 }, p2.g);
      path(p2.g, mid.map(function (p, j) { return (j ? 'L' : 'M') + p2.X(p[0]).toFixed(1) + ' ' + p2.Y(p2.clip(p[1])).toFixed(1); }).join(''), INK, 1.6);
      crosses(p2);
    }
    var foot = ['nine transitions, and nothing between them', 'every one of these fits the data; they disagree where the planner will look', 'wide where there is no data: the model says how far to trust itself'][k];
    tx(s, W / 2, H - 8, foot, { 'text-anchor': 'middle', 'font-size': 10.5, fill: k === 2 ? INK : SLATE });
  }

  /* ============================================================ stages ============================================================ */
  function drawStages(k) {
    var W = 760, H = 300, s = svg(W, H), g = layer(s);
    var ax = 40, ay = 268, axr = 740, ayt = 120;
    arrow(g, ax, ay, axr, ay, INK, { 'stroke-width': 1.1, 'stroke-opacity': .5 });
    arrow(g, ax, ay, ax, ayt - 6, INK, { 'stroke-width': 1.1, 'stroke-opacity': .5 });
    function X(t) { return ax + 20 + t * (axr - ax - 50); }
    function tru(t) { return 200 - 26 * Math.sin(2 * Math.PI * 1.25 * t + 0.2) - 42 * t + 18 * Math.sin(2 * Math.PI * 0.5 * t); }
    /* pol: what the current policy would do from the same start; it leaves the plan and returns to it */
    function pol(t) { return tru(t) - 30 * Math.sin(Math.PI * t) * Math.sin(2 * Math.PI * t + 0.4); }
    var T = [0, 0.13, 0.27, 0.41, 0.55, 0.68, 0.84, 1];
    /* press 0: the planner's trajectory alone; press 1: the policy's trajectory beside it and the gap; press 2: one trajectory */
    if (k === 1) {
      path(g, poly(pol, 0, 1, 140, X, function (v) { return v; }), GREY, 2.2);
      T.forEach(function (t) { E('circle', { cx: X(t), cy: pol(t), r: 5, fill: GREY }, g); });
      var tg = 0.75;
      E('line', { x1: X(tg), y1: tru(tg), x2: X(tg), y2: pol(tg), stroke: RED, 'stroke-width': 1.6 }, g);
      E('line', { x1: X(tg) - 5, y1: tru(tg), x2: X(tg) + 5, y2: tru(tg), stroke: RED, 'stroke-width': 1.6 }, g);
      E('line', { x1: X(tg) - 5, y1: pol(tg), x2: X(tg) + 5, y2: pol(tg), stroke: RED, 'stroke-width': 1.6 }, g);
      tx(g, X(tg) + 9, (tru(tg) + pol(tg)) / 2 + 4, 'the gap', { fill: RED, 'font-size': 10.5, 'font-weight': 600 });
      tx(g, X(0.55) - 4, pol(0.55) + 18, 'the policy’s trajectory', { fill: GREY, 'font-size': 10.5, 'text-anchor': 'middle' });
    }
    if (k <= 1) {
      path(g, poly(tru, 0, 1, 140, X, function (v) { return v; }), INK, 1.8, { 'stroke-dasharray': '5 4' });
      T.forEach(function (t) { E('circle', { cx: X(t), cy: tru(t), r: 5, fill: INK }, g); });
      if (k === 0) tx(g, X(0.27), tru(0.27) - 14, 'the planner’s trajectory', { fill: INK, 'font-size': 10.5, 'text-anchor': 'middle' });
      else tx(g, X(0.08), tru(0.08) + 22, 'the planner’s trajectory', { fill: INK, 'font-size': 10.5 });
    } else {
      path(g, poly(tru, 0, 1, 140, X, function (v) { return v; }), RED, 2.2);
      T.forEach(function (t) { E('circle', { cx: X(t), cy: tru(t), r: 5, fill: RED }, g); });
      tx(g, X(0.27), tru(0.27) - 14, 'one trajectory: the planner’s, which the policy reproduces', { fill: RED, 'font-size': 10.5, 'text-anchor': 'middle' });
    }
    /* the problem, top right */
    var px = 445, py = 38;
    if (k === 0) {
      mt(g, px, py, '\\min_{u, x} \\sum_t c(x_t, u_t)', { 'font-size': 13 });
      mt(g, px + 16, py + 28, '\\hl{\\text{s.t. } x_{t+1} = f(x_t, u_t)}', { 'font-size': 13 });
      tx(g, 50, 36, 'Lecture 9’s planner picks every action freely', { fill: INK, 'font-size': 11.5, 'font-weight': 600 });
      tx(g, 50, 52, 'the only constraint is the dynamics; no policy is in the problem', { fill: SLATE, 'font-size': 10.5 });
      tx(g, 50, H - 8, 'dashed, dark dots: the trajectory the planner chose', { fill: SLATE, 'font-size': 10.5 });
    } else if (k === 1) {
      mt(g, px, py, '\\min_{u, x, \\theta} \\sum_t c(x_t, u_t)', { 'font-size': 13 });
      mt(g, px + 16, py + 28, '\\hl{\\text{s.t. } x_{t+1} = f(x_t, u_t)}', { 'font-size': 13 });
      mt(g, px + 44, py + 54, 'u_t = \\pi_\\theta(x_t)', { 'font-size': 13, fill: GREEN });
      tx(g, 50, 36, 'a policy is a different rule for the actions, so a different curve', { fill: INK, 'font-size': 11.5, 'font-weight': 600 });
      mt(g, 50, 52, '\\text{the planner picks } u_t \\text{ freely; a policy computes } u_t = \\pi_\\theta(x_t)', { fill: SLATE, 'font-size': 10.5 });
      tx(g, 50, H - 8, 'grey: the trajectory the policy would produce; red: the gap the new constraint must close', { fill: SLATE, 'font-size': 10.5 });
    } else {
      mt(g, px, py, '\\min_{\\red{\\tau}, \\theta} \\sum_t c(\\tau)', { 'font-size': 13 });
      mt(g, px + 16, py + 28, '\\text{s.t. } u_t = \\pi_\\theta(x_t)', { 'font-size': 13, fill: GREEN });
      tx(g, 50, 36, 'the constraint leaves one trajectory', { fill: INK, 'font-size': 11.5, 'font-weight': 600 });
      tx(g, 50, 52, 'the planner finds it on the model; the policy is trained to copy it', { fill: SLATE, 'font-size': 10.5 });
      tx(g, 50, H - 8, 'red: the one trajectory, written as τ with the dynamics folded inside it', { fill: SLATE, 'font-size': 10.5 });
    }
  }

  /* ============================================================ rows ============================================================ */
  function drawRows(k) {
    var W = 780, H = 260, s = svg(W, H), g = layer(s);
    var cx = [10, 205, 400, 590], cw = [185, 185, 180, 180], rh = 58, ry = [52, 120, 188];
    /* column headers over the two constraint columns */
    tx(g, cx[2] + cw[2] / 2, 20, 'constraint imposed by', { 'text-anchor': 'middle', 'font-size': 10.5, fill: BLUE, 'font-weight': 600 });
    tx(g, cx[2] + cw[2] / 2, 34, 'the learned dynamics model', { 'text-anchor': 'middle', 'font-size': 10.5, fill: BLUE, 'font-weight': 600 });
    tx(g, cx[3] + cw[3] / 2, 20, 'constraint imposed by', { 'text-anchor': 'middle', 'font-size': 10.5, fill: GREEN, 'font-weight': 600 });
    tx(g, cx[3] + cw[3] / 2, 34, 'the planned action', { 'text-anchor': 'middle', 'font-size': 10.5, fill: GREEN, 'font-weight': 600 });
    var rows = [
      { title: ['Optimisation'], tag: 'Lecture 1', obj: '\\min_{u} c(u)' },
      { title: ['Dynamic optimisation', '(optimal control)'], tag: 'Lecture 9', obj: '\\min_{u_{1:T}, x_{1:T}} \\sum_t c(x_t, u_t)', dyn: '\\text{s.t. } x_{t+1} = f(x_t, u_t)' },
      { title: ['Dynamic optimisation', 'with imitation'], tag: 'Lecture 11', obj: '\\min_{u, x, \\theta} \\sum_t c(x_t, u_t)', dyn: '\\text{s.t. } x_{t+1} = f(x_t, u_t)', pol: '\\text{s.t. } u_t = \\pi_\\theta(x_t)' }
    ];
    rows.forEach(function (r, i) {
      if (i > k) return;
      var gr = layer(s), y = ry[i];
      rbox(gr, cx[0], y, cw[0], rh, '#fff', INK);
      var two = r.title.length > 1, t0 = two ? y + 22 : y + 27;
      tx(gr, cx[0] + cw[0] / 2, t0, r.title[0], { 'text-anchor': 'middle', 'font-size': 11.5, 'font-weight': 600 });
      if (two) tx(gr, cx[0] + cw[0] / 2, t0 + 14, r.title[1], { 'text-anchor': 'middle', 'font-size': 11.5, 'font-weight': 600 });
      tx(gr, cx[0] + cw[0] - 8, y + rh - 7, r.tag, { 'text-anchor': 'end', 'font-size': 9.5, fill: SLATE });
      rbox(gr, cx[1], y, cw[1], rh, RED, RED, .13);
      mt(gr, cx[1] + cw[1] / 2, y + rh / 2 + 5, r.obj, { 'text-anchor': 'middle', 'font-size': 12 });
      if (r.dyn) { rbox(gr, cx[2], y, cw[2], rh, BLUE, BLUE, .13); mt(gr, cx[2] + cw[2] / 2, y + rh / 2 + 5, r.dyn, { 'text-anchor': 'middle', 'font-size': 12 }); }
      if (r.pol) { rbox(gr, cx[3], y, cw[3], rh, GREEN, GREEN, .13); mt(gr, cx[3] + cw[3] / 2, y + rh / 2 + 5, r.pol, { 'text-anchor': 'middle', 'font-size': 12 }); }
    });
  }

  /* ============================================================ triangle ============================================================ */
  function drawTriangle(k) {
    var W = 560, H = 280, s = svg(W, H), g = layer(s);
    tx(g, 280, 52, 'value / policy', { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700 });
    tx(g, 440, 236, 'experience', { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700 });
    tx(g, 120, 236, 'model', { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 700 });
    var dir = k >= 1 ? BLUE : SLATE, mod = k >= 2 ? GREEN : SLATE, wd = k >= 1 ? 2.8 : 1.6, wm = k >= 2 ? 2.8 : 1.6;
    /* acting: value/policy → experience, the outer arc on the right */
    path(g, 'M310 64 Q432 92 452 212', dir, wd, { 'marker-end': mk(dir) });
    tx(g, 436, 112, 'acting', { fill: dir, 'font-size': 11, 'font-weight': k >= 1 ? 600 : 400 });
    /* direct RL: experience → value/policy, the inner arc */
    path(g, 'M418 218 Q318 176 294 72', dir, wd, { 'marker-end': mk(dir) });
    tx(g, 326, 162, 'direct RL', { fill: dir, 'font-size': 11, 'text-anchor': 'end', 'font-weight': k >= 1 ? 600 : 400 });
    /* model learning: experience → model, the bottom arc */
    path(g, 'M396 246 Q280 276 160 244', mod, wm, { 'marker-end': mk(mod) });
    tx(g, 280, 277, 'model learning', { fill: mod, 'font-size': 11, 'text-anchor': 'middle', 'font-weight': k >= 2 ? 600 : 400 });
    /* planning: model → value/policy, the left arc */
    path(g, 'M104 218 Q120 90 246 56', mod, wm, { 'marker-end': mk(mod) });
    tx(g, 128, 126, 'planning', { fill: mod, 'font-size': 11, 'text-anchor': 'end', 'font-weight': k >= 2 ? 600 : 400 });
    if (k >= 1) {
      tx(g, 552, 148, 'Lecture 8', { fill: BLUE, 'font-size': 11, 'text-anchor': 'end', 'font-weight': 600 });
      tx(g, 552, 163, 'act, then learn from', { fill: BLUE, 'font-size': 10, 'text-anchor': 'end' });
      tx(g, 552, 176, 'what happened', { fill: BLUE, 'font-size': 10, 'text-anchor': 'end' });
    }
    if (k >= 2) {
      tx(g, 12, 262, 'Lecture 7’s backup', { fill: GREEN, 'font-size': 11, 'font-weight': 600 });
      tx(g, 12, 276, 'on a learned model', { fill: GREEN, 'font-size': 11, 'font-weight': 600 });
    }
    tx(g, 280, 22, k === 0 ? 'two ways from experience to a policy' : k === 1 ? 'the model-free loop: experience improves the value directly' : 'the model-based loop: experience improves the model, the model improves the value', { fill: k === 0 ? SLATE : INK, 'font-size': 10.5, 'text-anchor': 'middle' });
  }

  /* ============================================================ arrows ============================================================ */
  var hLen = opts.h == null ? 1 : +opts.h;
  function drawArrows() {
    var W = 620, H = 300, s = svg(W, H), g = layer(s);
    var rand = IE437.rng(opts.seed == null ? 5 : +opts.seed);
    /* three real trajectories, cubic beziers fanning down from one region at the top */
    var TR = [
      [[250, 24], [150, 90], [60, 150], [128, 282]],
      [[266, 20], [300, 110], [230, 190], [318, 286]],
      [[282, 26], [420, 100], [470, 180], [560, 276]]
    ];
    function bz(P, t) { var u = 1 - t; return [u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0], u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1]]; }
    TR.forEach(function (P) {
      path(g, 'M' + P[0][0] + ' ' + P[0][1] + 'C' + P[1][0] + ' ' + P[1][1] + ',' + P[2][0] + ' ' + P[2][1] + ',' + P[3][0] + ' ' + P[3][1], INK, 1.8, { 'marker-end': mk(INK) });
    });
    tx(g, 12, 22, 'real trajectories, black', { fill: INK, 'font-size': 10.5 });
    tx(g, 12, 37, 'a state sampled from the buffer, green', { fill: GREEN, 'font-size': 10.5 });
    tx(g, 12, 52, 'the model’s rollout from it, blue', { fill: BLUE, 'font-size': 10.5 });
    /* four seeded dots: one on the first curve, two on the second, one on the third */
    var dots = [[0, 0.3 + 0.3 * rand(), 1], [1, 0.25 + 0.2 * rand(), -1], [1, 0.62 + 0.2 * rand(), 1], [2, 0.35 + 0.3 * rand(), -1]];
    dots.forEach(function (d) {
      var P = TR[d[0]], t = d[1], p = bz(P, t), q = bz(P, Math.min(1, t + 0.02));
      var ang = Math.atan2(q[1] - p[1], q[0] - p[0]) + d[2] * (0.55 + 0.2 * rand());
      var x = p[0], y = p[1], i, seg = 24;
      for (i = 0; i < hLen; i++) {
        var nx = x + seg * Math.cos(ang), ny = y + seg * Math.sin(ang);
        arrow(g, x, y, nx, ny, BLUE, { 'stroke-width': 2.4 });
        x = nx; y = ny; ang += d[2] * (0.25 + 0.2 * rand());
      }
      E('circle', { cx: p[0], cy: p[1], r: 7, fill: '#9FD89F', stroke: GREEN, 'stroke-width': 1.6 }, g);
    });
    tx(g, W - 10, H - 8, hLen === 1 ? 'one imagined step from each real state' : 'a branch of ' + hLen + ' imagined steps from each real state', { fill: SLATE, 'font-size': 10.5, 'text-anchor': 'end' });
  }

  /* ============================================================ onenum ============================================================ */
  var theta = opts.theta == null ? 0 : +opts.theta;
  function drawOnenum() {
    var W = 760, H = 260, s = svg(W, H), g = layer(s);
    var us = theta / 2, loss = 0.5 * (us - 1) * (us - 1), dl = (us - 1) * 0.5;
    function f3(v) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(2); }
    /* u* against φ, the one panel */
    var rx = 230, rw = 300, ry = 38, rh = 150, lx = 60;
    function TX(t) { return rx + (t + 2) / 5 * rw; }
    function TY(v) { return ry + rh - (v + 1.5) / 3.5 * rh; }
    mt(g, rx, 24, '\\text{the plan } u^*(\\phi) = \\phi/2 \\text{ against the model’s number } \\phi', { 'font-size': 10.5 });
    E('rect', { x: rx, y: ry, width: rw, height: rh, fill: PANEL, stroke: PANEL2 }, g);
    E('line', { x1: rx, x2: rx + rw, y1: TY(0), y2: TY(0), stroke: INK, 'stroke-opacity': .18 }, g);
    E('line', { x1: TX(0), x2: TX(0), y1: ry, y2: ry + rh, stroke: INK, 'stroke-opacity': .18 }, g);
    [-2, -1, 0, 1, 2, 3].forEach(function (t) { tx(g, TX(t), ry + rh + 13, String(t).replace('-', '−'), { 'text-anchor': 'middle', 'font-size': 9.5, fill: SLATE }); });
    [-1, 0, 1, 2].forEach(function (t) { tx(g, rx - 5, TY(t) + 3.5, String(t).replace('-', '−'), { 'text-anchor': 'end', 'font-size': 9.5, fill: SLATE }); });
    mt(g, rx + rw + 10, ry + rh + 13, '\\phi', { 'font-size': 11 });
    E('line', { x1: TX(-2), x2: TX(3), y1: TY(1), y2: TY(1), stroke: AMBER, 'stroke-width': 1.4, 'stroke-dasharray': '5 4' }, g);
    tx(g, TX(-2) + 5, TY(1) - 5, 'the expert’s action, 1', { fill: AMBER, 'font-size': 10 });
    path(g, 'M' + TX(-2) + ' ' + TY(-1) + 'L' + TX(3) + ' ' + TY(1.5), INK, 1.8);
    E('line', { x1: TX(theta), x2: TX(theta), y1: TY(us), y2: TY(1), stroke: RED, 'stroke-width': 2 }, g);
    E('circle', { cx: TX(theta), cy: TY(us), r: 5.5, fill: BLUE }, g);
    var left = theta >= 2;
    mt(g, TX(theta) + (left ? -9 : 9), TY(us) - 7, 'u^*', { fill: BLUE, 'font-size': 11, 'text-anchor': left ? 'end' : 'start' });
    mt(g, rx + 6, ry + rh - 6, '\\text{red: the gap } u^* − 1 \\text{ that the loss } ℓ \\text{ measures}', { fill: RED, 'font-size': 9.5 });
    /* the two derivatives, the planner's on the left and the loss's on the right */
    mt(g, lx, 222, '\\phi = \\text{' + f3(theta) + '}, \\quad u^* = \\phi/2 = \\text{' + f3(us) + '}, \\quad du^*/d\\phi = ½', { 'font-size': 11.5, fill: BLUE });
    mt(g, rx + 180, 222, 'ℓ = ½(u^* − 1)^2 = \\text{' + loss.toFixed(3) + '}, \\quad dℓ/d\\phi = (u^* − 1)·½ = \\text{' + f3(dl) + '}', { 'font-size': 11.5, fill: RED });
    mt(g, W / 2, H - 8, '\\text{the loss changes only because the plan moves: } dℓ/d\\phi \\text{ passes through the planner}', { fill: SLATE, 'font-size': 10.5, 'text-anchor': 'middle' });
  }

  /* ============================================================ biases ============================================================ */
  function drawBiases(k) {
    var W = 760, H = 300, s = svg(W, H), g = layer(s);
    var names = ['Data', 'Feature', 'Model', 'Decision'], cols = [GREEN, INK, BLUE, RED];
    var bx = [40, 230, 420, 610], bw = 110, bh = 44, by = 54, i;
    tx(g, W / 2, 24, 'decision-centric data-driven modelling with functional inductive biases', { 'text-anchor': 'middle', 'font-size': 11.5, 'font-weight': 600 });
    for (i = 0; i < 4; i++) {
      rbox(g, bx[i], by, bw, bh, cols[i], cols[i], 0.10);
      tx(g, bx[i] + bw / 2, by + bh / 2 + 4.5, names[i], { 'text-anchor': 'middle', 'font-size': 13, 'font-weight': 600, fill: cols[i] });
      if (i < 3) arrow(g, bx[i] + bw + 4, by + bh / 2, bx[i + 1] - 4, by + bh / 2, INK, { 'stroke-width': 1.5 });
    }
    if (k >= 1) {
      var g1 = layer(s);
      function family(cx, head, items, col) {
        tx(g1, cx, 126, head, { 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 600, fill: col });
        arrow(g1, cx, 112, cx, by + bh + 8, col, { 'stroke-width': 1.2, 'stroke-dasharray': '3 3' });
        rbox(g1, cx - 92, 136, 184, 16 + 15 * items.length, PANEL, col, 1);
        items.forEach(function (it, j) { tx(g1, cx - 84, 151 + 15 * j, it, { 'font-size': 10.5, fill: INK }); });
      }
      family(bx[0] + bw + (bx[1] - bx[0] - bw) / 2, 'biases for representation learning', ['dimension reduction', 'conditional independence', 'relationships'], GREEN);
      family(bx[1] + bw + (bx[2] - bx[1] - bw) / 2, 'biases for imposing constraints', ['linearity, convexity, reversibility', 'stability, Markovian (dynamics)', 'submodularity, decomposability,', 'permutation invariance (sets)'], BLUE);
      var mx = (bx[1] + bx[2]) / 2 + bw / 2;
      tx(g1, mx, 236, 'architectures that do both', { 'text-anchor': 'middle', 'font-size': 10.5, 'font-weight': 600, fill: SLATE });
      tx(g1, mx, 252, 'ICNN · INN · GNN · DeepDMD (Koopman) · DeepModular · QMIX · StableDynamics', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
      tx(g1, mx, 282, 'Q4 meets three: a planner inside the policy, convexity, linearity', { 'text-anchor': 'middle', 'font-size': 10.5, fill: INK, 'font-weight': 600 });
    }
    if (k >= 2) {
      var g2 = layer(s), rx = 560, ry = 120;
      rbox(g2, rx, ry, 170, 96, RED, RED, 0.06);
      tx(g2, rx + 10, ry + 20, 'desired characteristics', { 'font-size': 11, 'font-weight': 600, fill: RED });
      ['easy to solve', 'easy to interpret', 'easy to analyse', 'easy to generalise'].forEach(function (t, j) { tx(g2, rx + 10, ry + 40 + 17 * j, t, { 'font-size': 10.5, fill: INK }); });
      arrow(g2, rx + 85, ry - 2, bx[3] + bw / 2, by + bh + 4, RED, { 'stroke-width': 1.2, 'stroke-dasharray': '3 3' });
    }
  }

  var DRAW = { chain: drawChain, bias: drawBias, stages: drawStages, rows: drawRows, triangle: drawTriangle, arrows: drawArrows, onenum: drawOnenum, biases: drawBiases };
  var STEPS = { chain: 2, bias: 2, stages: 2, rows: 2, triangle: 2, arrows: 0, onenum: 0, biases: 2 };
  var draw = DRAW[MODE] || drawChain, n = STEPS[MODE] == null ? 0 : STEPS[MODE];
  function render(i) { mount.innerHTML = ''; draw(Math.max(0, Math.min(n, i | 0))); }

  var dial = null;
  if (MODE === 'arrows') {
    dial = IE437.slider(host.querySelector('[data-sl]'), { label: 'branch length h', min: 1, max: 5, step: 1, value: hLen,
      fmt: function (v) { return String(v); }, on: function (v) { hLen = v; render(0); } });
  } else if (MODE === 'onenum') {
    dial = IE437.slider(host.querySelector('[data-sl]'), { label: 'model’s number <i style="font-family:KaTeX_Math">ϕ</i>', min: -2, max: 3, step: 0.1, value: theta,
      fmt: function (v) { return (v < 0 ? '−' : '') + Math.abs(v).toFixed(1); }, on: function (v) { theta = v; render(0); } });
  }
  render(0);
  var H0 = hLen, T0 = theta;
  function home() { if (MODE === 'arrows') { hLen = H0; dial.set(H0, false); } if (MODE === 'onenum') { theta = T0; dial.set(T0, false); } }
  return { steps: n, step: function (i) { render(i); }, reset: function () { home(); render(0); }, finish: function () { home(); render(n); } };
});
