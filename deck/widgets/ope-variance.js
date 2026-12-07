/* ============================================================
   widget: ope-variance                            (Chapter 12, Act 4)
   Off-policy evaluation: how wrong is an estimate of a policy you are
   not allowed to run?

   Two views.
   default        ONE message: the weight of an episode is a product of
                  one ratio per step, so the error of importance sampling
                  grows with the horizon as a power, until it is larger
                  than the value it is estimating. One panel: against the
                  horizon H (1..24), on a logarithmic axis, the error of
                  importance sampling (red, heavy) and the value being
                  estimated (dotted); a thin vertical line where they
                  cross, the region to its right tinted, "from here on the
                  error is larger than the answer". One dial, the horizon
                  (in the bar; it starts at H = 16, {"H": 4} moves that).
                  One number row: the value, the error (red), and a line
                  in words that changes at the crossing, "the estimate is
                  usable" / "the error exceeds the value". Nothing is
                  simulated. The panel is 880 x 210, the widget 330 tall.
                  The crossing: 8.31 against 9.0 at H = 10, 11.71 against
                  9.9 at H = 11; the two curves meet at H = 10.3.
   {"all": true}  the full comparison: five estimators, the reward-model
                  error on three buttons, the five numbers at the current
                  H and a paragraph. Everything the table below verifies.

   The problem is deliberately the smallest one that shows the wall.
   H decisions; two actions; the good action pays 1 and the other 0,
   plus N(0, 0.3^2) noise; gamma = 1, so V^pi = 0.9 H exactly.
   The behaviour policy is a coin flip, the target takes the good
   action nine times in ten -- so the per-step ratio is 1.8 or 0.2 and
   E_beta[rho^2] = q = 1.64.

   IS, per-decision IS, doubly robust and the direct reward-model
   estimator all have CLOSED-FORM error here, and the widget draws
   those exact curves rather than a simulation, because a simulation of
   this quantity is itself untrustworthy -- see below. Only weighted IS,
   which has no closed form, is simulated (150 replications of n = 200
   trajectories, prefixes shared across H, seeded), and only when the
   full comparison asks for it.

   Verified in node before shipping. n = 200 logged trajectories, model
   reward error b = 0.05; RMSE, and the analytic value checked against
   2000 simulated replications at every H up to 14:

       H      V^pi        IS      PDIS       WIS        DR     model
       1       0.9     0.069     0.069     0.028     0.027     0.045
       4       3.6     0.717     0.390     0.143     0.087     0.180
       8       7.2     4.037     1.447     0.609     0.254     0.360
      12      10.8    16.361     4.219     1.125     0.692     0.540
      16      14.4    58.665    11.569     1.843     1.866     0.720
      20      18.0   197.128    31.250     2.718     5.023     0.900
      24      21.6   635.970    84.124     3.903    13.510     1.080

   analytic vs simulated (2000 reps) agree to ~1% up to H = 12 and then
   diverge -- at H = 24 the simulation reports 112 where the truth is
   636, because the weight distribution is so heavy-tailed that 2000
   replications never see the tail. Doubly robust runs a decade and a
   half below IS and PARALLEL to it: it scales the exponential by the
   Bellman residual, it does not remove it.
   ============================================================ */
IE437.widget('ope-variance', function (host, opts) {
  var E = IE437.el, INK = '#16181D', BLUE = '#2563EB', GREEN = '#16A34A',
      AMBER = '#D97706', RED = '#D64545', SLATE = '#64748B';

  var PB = 0.5, PT = 0.9, SIG = 0.3, NTRAJ = 200, HMAX = 24;
  var W1 = PT / PB, W0 = (1 - PT) / (1 - PB);
  var Q2 = PB * W1 * W1 + (1 - PB) * W0 * W0;            /* E_beta[rho^2] = 1.64 */
  var E_r2r2 = PB * W1 * W1 * (1 + SIG * SIG) + (1 - PB) * W0 * W0 * SIG * SIG;
  var E_r2r  = PB * W1 * W1;
  var E_rr   = PB * W1;
  var BIAS = [0.02, 0.05, 0.30];
  var MONO = 'IBM Plex Mono, monospace';

  /* ---------- exact root-mean-square error --------------------------- */
  function curves(H, b) {
    var V = PT * H, t, s, c, n = NTRAJ;
    /* importance sampling */
    var EW2G2 = H * Math.pow(Q2, H - 1) * E_r2r2 + H * (H - 1) * Math.pow(Q2, H - 2) * E_r2r * E_r2r;
    var vIS = (EW2G2 - V * V) / n;
    /* per-decision importance sampling */
    s = 0; c = 0;
    for (t = 1; t <= H; t++) { s += Math.pow(Q2, t - 1) * E_r2r2; c += Math.pow(Q2, t - 1) * E_r2r * E_rr * (H - t); }
    var vPD = (s + 2 * c - V * V) / n;
    /* doubly robust: the residual is r - muhat(a), muhat(good) = 1 - b */
    var E_r2d2 = PB * W1 * W1 * (SIG * SIG + b * b) + (1 - PB) * W0 * W0 * SIG * SIG;
    var E_r2d = PB * W1 * W1 * b, E_rd = PB * W1 * b;
    s = 0; c = 0;
    for (t = 1; t <= H; t++) { s += Math.pow(Q2, t - 1) * E_r2d2; c += Math.pow(Q2, t - 1) * E_r2d * E_rd * (H - t); }
    var m = H * E_rd, vDR = (s + 2 * c - m * m) / n;
    return { IS: Math.sqrt(Math.max(1e-12, vIS)), PDIS: Math.sqrt(Math.max(1e-12, vPD)),
             DR: Math.sqrt(Math.max(1e-12, vDR)), MODEL: PT * H * b, V: V };
  }

  /* ---------- weighted IS has no closed form, so simulate it ---------- */
  var REPS = 150, WISC = null;
  function wis() { return WISC || (WISC = simulateWIS()); }
  function simulateWIS() {
    var R = IE437.rng(opts.seed || 9), acc = [], h, k, jj, t;
    for (h = 0; h <= HMAX; h++) acc.push(0);
    for (k = 0; k < REPS; k++) {
      var num = [], den = [];
      for (h = 0; h <= HMAX; h++) { num.push(0); den.push(0); }
      for (jj = 0; jj < NTRAJ; jj++) {
        var w = 1, g = 0;
        for (t = 1; t <= HMAX; t++) {
          var a = R() < PB ? 1 : 0;
          var u1 = R() || 1e-12, u2 = R();
          var eps = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
          w *= a ? W1 : W0;
          g += (a ? 1 : 0) + SIG * eps;
          num[t] += w * g; den[t] += w;
        }
      }
      for (h = 1; h <= HMAX; h++) {
        var est = den[h] > 0 ? num[h] / den[h] : 0;
        acc[h] += Math.pow(est - PT * h, 2) / REPS;
      }
    }
    return acc.map(function (v) { return Math.sqrt(v); });
  }

  if (typeof IE437.__probe === 'function') {
    var probe = { curves: curves, HMAX: HMAX, N: NTRAJ, Q2: Q2 };
    Object.defineProperty(probe, 'WISC', { get: wis, enumerable: true });
    IE437.__probe(probe);
  }

  /* ---------- shared drawing ------------------------------------------ */
  function clear(sv) { while (sv.firstChild) sv.removeChild(sv.firstChild); }
  /* the frame: decade grid lines with their labels, both axis lines, the horizon ticks, and the two
     axis labels in plain words; g = {W, H, L, R, T, B, lo, hi, decades}; returns the two scales */
  function frame(sv, g) {
    var PX = function (x) { return g.L + (x - 1) / (HMAX - 1) * (g.W - g.L - g.R); };
    var PY = function (y) { return g.H - g.B - (Math.log10(Math.max(1e-3, y)) - g.lo) / (g.hi - g.lo) * (g.H - g.T - g.B); };
    g.decades.forEach(function (e) {
      var y = PY(Math.pow(10, e));
      E('line', { x1: g.L, x2: g.W - g.R, y1: y, y2: y, stroke: INK, 'stroke-opacity': .085 }, sv);
      E('text', { x: g.L - 7, y: y + 3.8, 'text-anchor': 'end', 'font-size': 10.5, fill: INK, 'fill-opacity': .62,
        'font-family': MONO, text: e === -2 ? '0.01' : (e === -1 ? '0.1' : String(Math.pow(10, e))) }, sv);
    });
    E('line', { x1: g.L, x2: g.W - g.R, y1: g.H - g.B, y2: g.H - g.B, stroke: INK, 'stroke-opacity': .3 }, sv);
    E('line', { x1: g.L, x2: g.L, y1: g.T, y2: g.H - g.B, stroke: INK, 'stroke-opacity': .3 }, sv);
    [1, 4, 8, 12, 16, 20, 24].forEach(function (x) {
      E('text', { x: PX(x), y: g.H - g.B + 15, 'text-anchor': 'middle', 'font-size': 10.5, fill: INK,
        'fill-opacity': .62, 'font-family': MONO, text: x }, sv);
    });
    E('text', { x: (g.L + g.W - g.R) / 2, y: g.H - 4, 'text-anchor': 'middle', 'font-size': 11.5, fill: SLATE,
      text: 'horizon: decisions per episode' }, sv);
    E('text', { x: 4, y: 14, 'font-size': 11.5, fill: SLATE, text: 'error, logarithmic axis' }, sv);
    return { PX: PX, PY: PY, x0: g.L, x1: g.W - g.R, y0: g.H - g.B, y1: g.T };
  }
  function num(v) { return v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v.toFixed(v < 1 ? 3 : 2); }

  /* =====================================================================
     the default view: one message, one panel, one dial, one number row
     ===================================================================== */
  function simple() {
    var H0 = opts.H >= 1 && opts.H <= HMAX ? Math.round(opts.H) : 16, H = H0;
    host.innerHTML =
      '<div class="wbar"><span class="wt">Importance sampling over H decisions</span><span class="wspacer"></span><span data-sl></span></div>' +
      '<div class="wbody"><div style="display:flex;justify-content:center"><div data-c></div></div>' +
      '<div data-num style="display:flex;justify-content:center;align-items:flex-end;gap:44px;min-height:38px;' +
      'border-top:1px solid rgba(22,24,29,.075);padding-top:9px"></div></div>';
    var G = { W: 880, H: 210, L: 52, R: 196, T: 24, B: 35, lo: -1.7, hi: 3, decades: [-1, 0, 1, 2, 3] };
    var sv = IE437.svg(G.W, G.H);
    host.querySelector('[data-c]').appendChild(sv);

    /* where the error passes the value: the closed form is defined between the integers too */
    var XC = (function () {
      var a = 1, b = HMAX, i, m;
      for (i = 0; i < 50; i++) { m = (a + b) / 2; if (curves(m, 0).IS > PT * m) b = m; else a = m; }
      return (a + b) / 2;
    })();
    function cell(lbl, val, col, width) {
      return '<div style="text-align:center;width:' + width + 'px"><div class="wlabel">' + lbl + '</div>' +
        '<div class="wnum" style="margin-top:6px;font-size:22px;color:' + col + '">' + val + '</div></div>';
    }

    function draw() {
      clear(sv);
      var m = frame(sv, G), h, err = [], val = [], c = curves(H, 0), over = c.IS > c.V;
      /* from the crossing on, the error is the larger of the two */
      E('rect', { x: m.PX(XC), y: m.y1, width: m.x1 - m.PX(XC), height: m.y0 - m.y1, fill: RED, 'fill-opacity': .055 }, sv);
      E('line', { x1: m.PX(XC), x2: m.PX(XC), y1: m.y1, y2: m.y0, stroke: RED, 'stroke-width': 1.2 }, sv);
      E('text', { x: m.PX(XC) + 9, y: m.y0 - 14, 'font-size': 12, fill: RED, 'font-weight': 600,
        text: 'from here on the error is larger than the answer' }, sv);
      for (h = 1; h <= HMAX + 1e-9; h += 0.25) {
        err.push(m.PX(h).toFixed(1) + ' ' + m.PY(curves(h, 0).IS).toFixed(1));
        val.push(m.PX(h).toFixed(1) + ' ' + m.PY(PT * h).toFixed(1));
      }
      E('path', { d: 'M' + val.join('L'), fill: 'none', stroke: INK, 'stroke-width': 1.8, 'stroke-dasharray': '1.5 4.5',
        'stroke-linecap': 'round', 'stroke-opacity': .75 }, sv);
      E('path', { d: 'M' + err.join('L'), fill: 'none', stroke: RED, 'stroke-width': 3, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, sv);
      E('text', { x: m.x1 + 13, y: m.PY(curves(HMAX, 0).IS) + 8, 'font-size': 12.5, fill: RED, 'font-weight': 700, text: 'the error of the estimate' }, sv);
      E('text', { x: m.x1 + 13, y: m.PY(PT * HMAX) + 4, 'font-size': 12.5, fill: INK, 'fill-opacity': .75, 'font-weight': 600, text: 'the value being estimated' }, sv);
      /* the dial's horizon: a mark on the axis, the two readings, and the gap between them */
      var x = m.PX(H), yE = m.PY(c.IS), yV = m.PY(c.V);
      E('path', { d: 'M' + (x - 5) + ' ' + (m.y0 - 8) + 'L' + (x + 5) + ' ' + (m.y0 - 8) + 'L' + x + ' ' + (m.y0 - .5) + 'Z', fill: INK }, sv);
      E('line', { x1: x, x2: x, y1: yE, y2: yV, stroke: INK, 'stroke-opacity': .5, 'stroke-dasharray': '2 3' }, sv);
      E('circle', { cx: x, cy: yV, r: 4.2, fill: '#fff', stroke: INK, 'stroke-width': 1.6 }, sv);
      E('circle', { cx: x, cy: yE, r: 5, fill: RED }, sv);

      host.querySelector('[data-num]').innerHTML =
        cell('the value', c.V.toFixed(1), INK, 110) +
        cell('the error of the estimate', num(c.IS), RED, 230) +
        '<div style="width:250px;font:600 16px/1.25 var(--sans);color:' + (over ? RED : INK) + '">' +
        (over ? 'the error exceeds the value' : 'the error is below the value') + '</div>';
    }
    var dial = IE437.slider(host.querySelector('[data-sl]'), {
      label: 'horizon', min: 1, max: HMAX, step: 1, value: H, width: 220,
      fmt: function (v) { return 'H = ' + v; },
      on: function (v) { H = v; draw(); }
    });
    draw();
    return {
      reset: function () { H = H0; dial.set(H0, false); draw(); },
      finish: function () { H = 20; dial.set(20, false); draw(); }
    };
  }

  /* =====================================================================
     {"all": true}: the full comparison, five estimators and the reward model
     ===================================================================== */
  function full() {
    var bi = 1, H = 12;
    host.innerHTML =
      '<div class="wbar"><span class="wt">Importance sampling over H decisions: five estimators</span><span class="wspacer"></span>' +
      '<span class="wlabel">reward model off by</span>' +
      '<button class="wb" data-b="0">2%</button><button class="wb on" data-b="1">5%</button>' +
      '<button class="wb" data-b="2">30%</button></div>' +
      '<div class="wbody" style="gap:8px">' +
      '<div style="display:flex;flex-direction:row;gap:14px;align-items:flex-start;justify-content:center">' +
      '<div data-c></div>' +
      '<div style="width:212px;display:flex;flex-direction:column;gap:9px">' +
      '<div data-num style="font:400 12px/1.7 var(--sans);color:var(--ink2)"></div>' +
      '<div data-note style="font:400 11.5px/1.5 var(--sans);color:var(--ink3);' +
      'border-top:1px solid rgba(22,24,29,.075);padding-top:9px"></div></div></div>' +
      '<div data-sl style="display:flex;justify-content:center"></div>' +
      '</div>';

    var G = { W: 690, H: 286, L: 52, R: 146, T: 26, B: 36, lo: -2.1, hi: 3.05, decades: [-2, -1, 0, 1, 2, 3] };
    var sv = IE437.svg(G.W, G.H);
    host.querySelector('[data-c]').appendChild(sv);

    var SERIES = [
      { k: 'IS',    lab: 'importance sampling', col: RED,   w: 2.4 },
      { k: 'PDIS',  lab: 'per-decision IS',     col: AMBER, w: 2.0 },
      { k: 'DR',    lab: 'doubly robust',       col: GREEN, w: 2.2 },
      { k: 'WIS',   lab: 'weighted IS',         col: BLUE,  w: 2.0 },
      { k: 'MODEL', lab: 'direct model',         col: SLATE, w: 1.8, dash: '4 3' }
    ];

    function draw() {
      clear(sv);
      var b = BIAS[bi], h, i, W = wis(), m = frame(sv, G), PX = m.PX, PY = m.PY;

      /* the quantity being estimated, for scale */
      var vp = [];
      for (h = 1; h <= HMAX; h++) vp.push(PX(h).toFixed(1) + ' ' + PY(PT * h).toFixed(1));
      E('path', { d: 'M' + vp.join('L'), fill: 'none', stroke: INK, 'stroke-width': 1.4,
        'stroke-dasharray': '2 4', 'stroke-opacity': .55 }, sv);
      var ends = [{ y: PY(PT * HMAX), col: INK, lab: 'the value', faint: 1 }];
      SERIES.forEach(function (se) {
        var pts = [], last = 0;
        for (h = 1; h <= HMAX; h++) {
          var y = se.k === 'WIS' ? W[h] : curves(h, b)[se.k];
          last = y;
          pts.push(PX(h).toFixed(1) + ' ' + PY(y).toFixed(1));
        }
        E('path', { d: 'M' + pts.join('L'), fill: 'none', stroke: se.col, 'stroke-width': se.w,
          'stroke-dasharray': se.dash || '', 'stroke-linejoin': 'round' }, sv);
        ends.push({ y: PY(last), col: se.col, lab: se.lab });
      });
      /* de-collide the right-hand labels */
      ends.sort(function (p, q) { return p.y - q.y; });
      for (i = 1; i < ends.length; i++) if (ends[i].y - ends[i - 1].y < 15) ends[i].y = ends[i - 1].y + 15;
      ends.forEach(function (p) {
        E('text', { x: m.x1 + 6, y: p.y + 4, 'font-size': 11.5, fill: p.col,
          'fill-opacity': p.faint ? .7 : 1, 'font-weight': p.faint ? 600 : 700, text: p.lab }, sv);
      });

      /* the marker */
      var c = curves(H, b);
      E('line', { x1: PX(H), y1: m.y1, x2: PX(H), y2: m.y0, stroke: INK, 'stroke-opacity': .3,
        'stroke-dasharray': '2 3' }, sv);
      SERIES.forEach(function (se) {
        var y = se.k === 'WIS' ? W[H] : c[se.k];
        E('circle', { cx: PX(H), cy: PY(y), r: 3.4, fill: se.col }, sv);
      });

      /* ---------- readout ---------- */
      var rows = [['importance sampling', c.IS, RED], ['per-decision IS', c.PDIS, AMBER],
                  ['weighted IS', W[H], BLUE], ['doubly robust', c.DR, GREEN],
                  ['direct model', c.MODEL, SLATE]];
      host.querySelector('[data-num]').innerHTML =
        '<b>H = ' + H + '</b> &middot; n = ' + NTRAJ + ' logged episodes<br>' +
        'the true value is <b>' + c.V.toFixed(1) + '</b><br>' +
        '<div style="margin-top:6px;font:400 11.5px/1.6 var(--sans)">' + rows.map(function (r) {
          return '<div style="display:flex;justify-content:space-between">' +
            '<span style="color:' + r[2] + '">' + r[0] + '</span><b>' +
            (r[1] >= 100 ? r[1].toFixed(0) : r[1].toFixed(r[1] < 1 ? 3 : 2)) + '</b></div>';
        }).join('') + '</div>';
      host.querySelector('[data-note]').innerHTML =
        c.IS > c.V
          ? 'Ordinary IS is now <b>wrong by more than the quantity it is estimating</b>. Its weight is a product of ' + H +
            ' ratios, and Var grows like q<sup>H</sup> with q = 1.64.'
          : 'Every ratio in the product is either 1.8 or 0.2. At short horizons that is survivable; the exponent is the horizon.';
    }

    function setBias(j) {
      bi = j;
      host.querySelectorAll('.wb').forEach(function (o) { o.classList.toggle('on', +o.getAttribute('data-b') === bi); });
    }
    host.querySelectorAll('.wb').forEach(function (btn) {
      btn.onclick = function () { setBias(+btn.getAttribute('data-b')); draw(); };
    });
    var dial = IE437.slider(host.querySelector('[data-sl]'), {
      label: 'horizon', min: 1, max: HMAX, step: 1, value: H, width: 620,
      fmt: function (v) { return 'H = ' + v; },
      on: function (v) { H = v; draw(); }
    });
    draw();
    return {
      reset: function () { H = 12; dial.set(12, false); setBias(1); draw(); },
      finish: function () { H = 20; dial.set(20, false); setBias(1); draw(); }
    };
  }

  /* =====================================================================
     {"mode": "episodes"}: which logged episodes count, by a literal count
     200 logged episodes, one strip each, one cell per step. The operator
     flips a coin at every step; the new policy always takes the good
     action, which pays 1, so its value is H. A cell is blue where the coin
     matched the new policy. An episode counts only if every cell is blue,
     and then with weight 2^H; every other episode has weight 0. Stepped:
     H = 1, 4, 10. The coins are drawn once, so an episode that fails at
     H = 4 still fails at H = 10. Seed 27: 102, 12 and 0 matches
     (expected 100, 12.5, 0.2); estimates 1.02, 3.84, 0 against 1, 4, 10.
     ===================================================================== */
  function episodes() {
    var HS = [1, 4, 10], N = 200, COLS = 10, ROWS = 20, HM = 10, j, t;
    var R = IE437.rng(opts.seed || 27), coin = [];
    for (j = 0; j < N; j++) { var c = []; for (t = 0; t < HM; t++) c.push(R() < 0.5); coin.push(c); }
    function matches(H) { var m = 0; for (j = 0; j < N; j++) if (coin[j].slice(0, H).every(Boolean)) m++; return m; }
    if (typeof IE437.__probe === 'function') IE437.__probe({ matches: matches });
    host.innerHTML =
      '<div class="wbar"><span class="wt">Importance sampling over H steps: which logged episodes count</span></div>' +
      '<div class="wbody"><div style="display:flex;justify-content:center"><div data-c></div></div></div>';
    var W = 860, HT = 262, sv = IE437.svg(W, HT);
    host.querySelector('[data-c]').appendChild(sv);
    var X0 = 16, Y0 = 26, SW = 50, SG = 8, RH = 8, RG = 3.2, PX0 = X0 + COLS * (SW + SG) + 22;
    function txt(x, y, str, a) {
      var o = { x: x, y: y, 'font-size': 12.5, fill: INK, text: str };
      for (var k in a) o[k] = a[k];
      E('text', o, sv);
    }
    function draw(k) {
      clear(sv);
      var H = HS[k], m = matches(H), wt = Math.pow(2, H), est = m * wt * H / N, cw = SW / H;
      txt(X0, 14, '200 logged episodes, one strip each, one cell per step: blue where the operator’s coin matched the new policy',
        { 'font-size': 11.5, fill: SLATE });
      for (j = 0; j < N; j++) {
        var x = X0 + (j % COLS) * (SW + SG), y = Y0 + Math.floor(j / COLS) * (RH + RG), all = true;
        for (t = 0; t < H; t++) {
          var hit = coin[j][t]; all = all && hit;
          E('rect', { x: x + t * cw + (H > 1 ? .5 : 0), y: y, width: cw - (H > 1 ? 1 : 0), height: RH,
            fill: hit ? BLUE : INK, 'fill-opacity': hit ? .5 : .1 }, sv);
        }
        if (all) E('rect', { x: x - 1.5, y: y - 1.5, width: SW + 3, height: RH + 3, fill: 'none', stroke: BLUE, 'stroke-width': 1.8, rx: 1.5 }, sv);
      }
      var none = m === 0, col = none ? RED : INK;
      txt(PX0, 44, 'H = ' + H + (H === 1 ? ' step' : ' steps') + ' per episode', { 'font-size': 17, 'font-weight': 700 });
      txt(PX0, 78, 'blue at every step: ' + m + ' of 200', { 'font-size': 14, 'font-weight': 700, fill: none ? RED : BLUE });
      txt(PX0, 97, 'expected 200 / ' + wt.toLocaleString('en-GB') + ' = ' + (N / wt).toFixed(N / wt >= 1 ? 1 : 2), { fill: SLATE });
      txt(PX0, 128, (none ? 'a match would count ' : 'each counts ') + wt.toLocaleString('en-GB') + ' times,', {});
      txt(PX0, 146, 'every other episode 0 times', {});
      txt(PX0, 182, 'estimate ' + (est === 0 ? '0' : est >= 10 ? est.toFixed(1) : est.toFixed(2)), { 'font-size': 15, 'font-weight': 700, fill: col });
      txt(PX0 + 128, 182, 'truth ' + H, { 'font-size': 15, 'font-weight': 700, fill: INK, 'fill-opacity': .75 });
      if (none) {
        txt(PX0, 212, 'one match more, and it is ' + (wt * H / N).toFixed(1), { fill: RED, 'font-weight': 600 });
        txt(PX0, 230, 'the log holds no evidence either way', { fill: RED, 'font-weight': 600 });
      }
    }
    draw(0);
    return { steps: HS.length - 1, step: function (i) { draw(Math.max(0, Math.min(HS.length - 1, i | 0))); },
      reset: function () { draw(0); }, finish: function () { draw(HS.length - 1); } };
  }

  return opts.mode === 'episodes' ? episodes() : opts.all ? full() : simple();
});
