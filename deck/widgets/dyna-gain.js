/* ============================================================
   widget: dyna-gain                             (Chapter 11, Route 3)

   Dyna on the heater: the DDPG learner of Chapter 10 (ddpg-gain.js —
   quadratic critic fitted by TD from replay with soft target copies,
   the actor climbing ∂Q/∂u, γ = 0.9, target gain 0.588) fed with
   IMAGINED transitions from a model fitted to the real ones.

     real step      the chapter's shared heater (_heater.js): x' = x + u
                    inside |x| ≤ 1.2, pulled back by 0.35·(|x| − 1.2)²
                    outside;  r = −(x² + u²),  u = −k x + N(0, 0.3²);
                    episodes start at x ~ U(−1.5, 1.5), so a few
                    transitions a run begin just outside the band
     model          x' = â x + b̂ u, least squares on the real transitions,
                    refitted every 10 real steps (no imagination before
                    the first fit at 10 real steps)
     imagination    per real step, K transitions: a state from a real
                    transition, the current actor's action plus the same
                    exploration noise, the known reward, the model's x'
     learning       per update (4 real steps): 1 + K passes, each = two
                    critic minibatches of 32 from the mixed buffer + one
                    actor step — Dyna's rule, every imagined transition
                    is also a learning update
     bias toggle    b̂ ← b̂ − 0.3 after each fit (the model thinks the
                    heater's actuator is weaker than it is)
   Slider K ∈ {0, 1, 2, 5, 10, 20} (default 0). Left: k against REAL
   steps (500 updates = 2000 real steps, so the K = 0 run settles on
   screen) for the current K and bias, the 0.588 line, the biased
   model's own Riccati gain when the bias is on. Right: real steps until
   |k − 0.588| < 0.04 and stays there, one bar per K, recomputed for the
   current bias (cap 2000 real steps, marked "not reached").

   VERIFIED IN NODE, seeds 1–3, real steps until settled (re-derived
   2026-11-29 on the shared heater; the real state never exceeds 2.0):
     clean model   K = 0:  1056 / 1296 / 1056
                   K = 1:   592 /  556 /  724
                   K = 2:   328 /  432 /  344
                   K = 5:   208 /  252 /  176
                   K = 10:  100 /  160 /   72
                   K = 20:   40 /   52 /   52
       so the real steps needed fall twenty- to twenty-five-fold from
       K = 0 to 20, and the gain lands on 0.588 (0.585–0.587) for every K.
     HONESTY NOTE.  A control run with the same 1 + K learning passes
       but NO imagined data (replay of the real buffer only) is just as
       fast: K = 20 settles in 56 / 64 / 76 real steps. On this heater,
       linear where the learner spends its time and with three critic
       weights pinned by a handful of
       real transitions, the speed-up comes from the extra updates; the
       imagined data makes those extra updates legitimate in general
       but is not what binds here. A third control — K imagined
       transitions per real step but ONE pass per update — gains
       nothing (940–1540 steps for every K). The slide should claim
       "more updates per real step, made safe by a model", not "more
       data from the model".
     biased model (b̂ − 0.3, so b̂ ≈ 0.70), where the gain lands:
       Riccati gain of the biased model (a = 1, b = 0.7, γ = 0.9): 0.659
       K = 0:  0.585 / 0.578 / 0.587   (no imagination, the bias is unused)
       K = 1:  0.608 / 0.606 / 0.610   (settles late, 556–752 steps)
       K = 2:  0.628 / 0.632 / 0.629   (never within 0.04 of 0.588)
       K = 5:  0.649 / 0.637 / 0.644
       K = 10: 0.645 / 0.644 / 0.650
       K = 20: 0.650 / 0.649 / 0.653   → the biased model's own 0.659
       so with a wrong model, more imagination moves the learner further
       from the true optimum and towards the model's.
   ============================================================ */
/* shared: _heater */
IE437.widget('dyna-gain', function (host, opts) {
  var E = IE437.el, M = IE437.math;
  var INK = '#16181D', BLUE = '#2563EB', SLATE = '#64748B', AMBER = '#D97706', RED = '#D64545', GREEN = '#16A34A';
  var MONO = 'IBM Plex Mono, monospace';

  var G = 0.9, T = 12, SIG = 0.3, N = 32, AW = 0.25, CU = 2, AK = 0.03, TAU = 0.05, CAP = 4000, ACT = 4;
  var K0 = 1.15, KSTAR = 0.58840, STEPS = 500, REALMAX = STEPS * ACT, REFIT = 10, FIRSTFIT = 10, TOL = 0.04;
  var BARCAP = 500, BIAS = 0.3, KS = [0, 1, 2, 5, 10, 20];
  var SEED = opts.seed === undefined ? 2 : opts.seed;
  var ki = 0, biased = false;

  /* the biased model's own Riccati gain, for the reference line */
  function riccatiG(a, b) {
    var P = 1, i, gp, Pn;
    for (i = 0; i < 2000; i++) { gp = G * P; Pn = 1 + a * a * gp - (a * b * gp) * (a * b * gp) / (1 + b * b * gp); if (Math.abs(Pn - P) < 1e-14) { P = Pn; break; } P = Pn; }
    return a * b * G * P / (1 + b * b * G * P);
  }
  var KBIAS = riccatiG(1, 1 - BIAS);

  /* ---------- one learner, stepped update by update ---------- */
  function Learner(seed, K, bias) {
    var rand = IE437.rng(seed);
    var gauss = function () { var a = rand(); if (a < 1e-12) a = 1e-12; var b = rand(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); };
    var L = { k: K0, kT: K0, w: [0, 0, 0], wT: [0, 0, 0], buf: [], real: [], x: 1, tInEp: 0, model: null, realSteps: 0, imagined: 0, hist: [K0], n: 0 };
    function Q(ww, xx, uu) { return ww[0] * xx * xx + ww[1] * xx * uu + ww[2] * uu * uu; }
    function refit() {
      var Sxx = 0, Sxu = 0, Suu = 0, Sxy = 0, Suy = 0, i, e, det;
      for (i = 0; i < L.real.length; i++) { e = L.real[i]; Sxx += e[0] * e[0]; Sxu += e[0] * e[1]; Suu += e[1] * e[1]; Sxy += e[0] * e[3]; Suy += e[1] * e[3]; }
      det = Sxx * Suu - Sxu * Sxu; if (Math.abs(det) < 1e-9) return;
      L.model = { a: (Suu * Sxy - Sxu * Suy) / det, b: (Sxx * Suy - Sxu * Sxy) / det - bias };
    }
    function pass() {
      var c, i, j, e, xx, uu, rr, xn, un, y, d, dw, dk, xs, ua;
      for (c = 0; c < CU; c++) {
        dw = [0, 0, 0];
        for (i = 0; i < N; i++) {
          e = L.buf[Math.floor(rand() * L.buf.length)]; xx = e[0]; uu = e[1]; rr = e[2]; xn = e[3];
          un = -L.kT * xn; y = rr + G * Q(L.wT, xn, un); d = y - Q(L.w, xx, uu);
          dw[0] += d * xx * xx; dw[1] += d * xx * uu; dw[2] += d * uu * uu;
        }
        for (j = 0; j < 3; j++) L.w[j] += AW * dw[j] / N;
        for (j = 0; j < 3; j++) L.wT[j] = TAU * L.w[j] + (1 - TAU) * L.wT[j];
      }
      dk = 0;
      for (i = 0; i < N; i++) { xs = L.buf[Math.floor(rand() * L.buf.length)][0]; ua = -L.k * xs; dk += (L.w[1] * xs + 2 * L.w[2] * ua) * (-xs); }
      L.k += AK * dk / N; if (L.k < -0.5) L.k = -0.5; if (L.k > 2.5) L.k = 2.5;
      L.kT = TAU * L.k + (1 - TAU) * L.kT;
    }
    L.update = function () {
      var s, m, u, r, x2, xs, ui, p;
      for (s = 0; s < ACT; s++) {
        if (L.tInEp === 0) L.x = (rand() * 2 - 1) * 1.5;
        u = -L.k * L.x + SIG * gauss(); r = -(L.x * L.x + u * u); x2 = IE437.heater.step(L.x, u);
        L.buf.push([L.x, u, r, x2]); L.real.push([L.x, u, r, x2]); if (L.buf.length > CAP) L.buf.shift();
        L.x = x2; L.tInEp = (L.tInEp + 1) % T; L.realSteps++;
        if (L.realSteps % REFIT === 0 && L.realSteps >= FIRSTFIT) refit();
        if (L.model) for (m = 0; m < K; m++) {
          xs = L.real[Math.floor(rand() * L.real.length)][0];
          ui = -L.k * xs + SIG * gauss();
          L.buf.push([xs, ui, -(xs * xs + ui * ui), L.model.a * xs + L.model.b * ui]); L.imagined++;
          if (L.buf.length > CAP) L.buf.shift();
        }
      }
      for (p = 0; p < 1 + K; p++) pass();
      L.n++; L.hist.push(L.k);
    };
    return L;
  }
  /* real steps after which |k − k*| < TOL and stays, or null */
  function settled(hist) {
    var n, last = -1;
    for (n = hist.length - 1; n >= 0; n--) if (Math.abs(hist[n] - KSTAR) >= TOL) { last = n; break; }
    return last === hist.length - 1 ? null : (last + 1) * ACT;
  }
  /* the bars: one full run per K, cached per bias */
  var barCache = {};
  function bars(bias) {
    var key = bias ? 'b' : 'c';
    if (barCache[key]) return barCache[key];
    var out = KS.map(function (K) {
      var L = Learner(SEED, K, bias ? BIAS : 0), i;
      for (i = 0; i < BARCAP; i++) L.update();
      return { K: K, steps: settled(L.hist), final: L.k };
    });
    barCache[key] = out; return out;
  }

  host.innerHTML =
    '<div class="wbar"><span class="wt">Dyna on the heater</span>' +
    '<span class="wspacer"></span><span data-sl></span>' +
    '<label class="wtog" data-bias style="margin-left:12px;white-space:nowrap"><i></i><span>bias the model: b&#x302; &minus; 0.3</span></label></div>' +
    '<div class="wbody">' +
    '<div style="display:flex;gap:18px;justify-content:center">' +
    '<div style="display:flex;flex-direction:column;align-items:center;gap:4px">' +
    '<div class="wlabel">the gain k against real steps</div><div data-c1></div></div>' +
    '<div style="display:flex;flex-direction:column;align-items:center;gap:4px">' +
    '<div class="wlabel">real steps until |k &minus; 0.588| &lt; 0.04 and stays</div><div data-c2></div></div></div>' +
    '<div data-num style="display:flex;gap:22px;justify-content:center;align-items:baseline;min-height:36px;' +
    'font:400 12px/1.5 var(--sans);color:var(--ink2);border-top:1px solid rgba(22,24,29,.075);padding-top:9px"></div></div>';

  var W = 412, H = 206;
  var s1 = IE437.svg(W, H), s2 = IE437.svg(W, H);
  host.querySelector('[data-c1]').appendChild(s1);
  host.querySelector('[data-c2]').appendChild(s2);
  var tog = host.querySelector('[data-bias]');

  var L = null, timer = null;

  function draw() {
    var K = KS[ki], i;
    /* ---- left: the gain against real steps ---- */
    var pts = L.hist.map(function (h, j) { return [j * ACT, h]; });
    var m1 = IE437.plot(s1, {
      w: W, h: H, pad: { l: 42, r: 12, t: 12, b: 32 }, xdom: [0, REALMAX], ydom: [0, 1.3],
      yticks: [0.2, 0.4, 0.6, 0.8, 1.0, 1.2], xticks: [0, 500, 1000, 1500, 2000],
      yfmt: function (t) { return t.toFixed(1); },
      series: [{ pts: pts, color: BLUE, w: 1.8 }]
    });
    E('line', { x1: m1.X(0), x2: m1.X(REALMAX), y1: m1.Y(KSTAR), y2: m1.Y(KSTAR), stroke: INK, 'stroke-width': 1.2, 'stroke-dasharray': '5 4', 'stroke-opacity': .55 }, s1);
    E('text', { x: m1.X(REALMAX) - 4, y: m1.Y(KSTAR) + 13, 'font-size': 9.5, fill: INK, 'fill-opacity': .65, 'text-anchor': 'end', 'font-family': MONO, text: 'k* = 0.588  (Riccati, γ = 0.9, the true heater)' }, s1);
    if (biased) {
      E('line', { x1: m1.X(0), x2: m1.X(REALMAX), y1: m1.Y(KBIAS), y2: m1.Y(KBIAS), stroke: RED, 'stroke-width': 1.2, 'stroke-dasharray': '2 3', 'stroke-opacity': .8 }, s1);
      E('text', { x: m1.X(REALMAX) - 4, y: m1.Y(KBIAS) - 5, 'font-size': 9.5, fill: RED, 'text-anchor': 'end', 'font-family': MONO, text: 'the biased model’s own gain ' + KBIAS.toFixed(3) }, s1);
    }
    var st = settled(L.hist);
    if (st !== null && L.n >= STEPS) {
      E('line', { x1: m1.X(st), x2: m1.X(st), y1: m1.Y(0), y2: m1.Y(KSTAR + TOL), stroke: GREEN, 'stroke-width': 1.4 }, s1);
      E('text', { x: m1.X(st) + 4, y: m1.Y(0) - 6, 'font-size': 9.5, fill: GREEN, 'font-family': MONO, text: 'settled at ' + st }, s1);
    }
    E('text', { x: m1.X(REALMAX) - 4, y: 22, 'font-size': 9.5, fill: BLUE, 'text-anchor': 'end', 'font-family': MONO, text: 'K = ' + K + (biased ? ', biased model' : '') }, s1);
    M(s1, (m1.X(0) + m1.X(REALMAX)) / 2, H - 4, '\\text{real steps}', { 'font-size': 11, 'text-anchor': 'middle', fill: SLATE });
    M(s1, 12, m1.Y(0.65) + 4, 'k', { 'font-size': 12, 'text-anchor': 'middle', fill: SLATE });

    /* ---- right: the bars ---- */
    var BR = bars(biased), XMAX = BARCAP * ACT;
    var m2 = IE437.plot(s2, {
      w: W, h: H, pad: { l: 42, r: 12, t: 12, b: 32 }, xdom: [-0.6, KS.length - 0.4], ydom: [0, XMAX],
      xticks: KS.map(function (_, j) { return j; }), xfmt: function (j) { return 'K=' + KS[j]; },
      yticks: [0, 500, 1000, 1500, 2000], series: []
    });
    BR.forEach(function (b, j) {
      var v = b.steps === null ? 0.86 * XMAX : b.steps, col = j === ki ? BLUE : SLATE;
      var x0 = m2.X(j - 0.33), x1 = m2.X(j + 0.33);
      E('rect', { x: x0, y: m2.Y(v), width: x1 - x0, height: m2.Y(0) - m2.Y(v), fill: col, 'fill-opacity': b.steps === null ? .25 : .85, rx: 1.5 }, s2);
      E('text', { x: (x0 + x1) / 2, y: m2.Y(v) - 5, 'font-size': 9.5, 'font-weight': 600, fill: b.steps === null ? RED : col, 'text-anchor': 'middle', 'font-family': MONO,
        text: b.steps === null ? b.final.toFixed(3) : String(b.steps) }, s2);
    });
    if (BR.some(function (b) { return b.steps === null; }))
      E('text', { x: m2.X(KS.length - 0.4), y: m2.Y(XMAX) - 3, 'font-size': 8.5, fill: RED, 'text-anchor': 'end', 'font-family': MONO,
        text: 'pale: not reached in 2000 real steps, labelled with the gain it reached' }, s2);
    M(s2, (m2.X(0) + m2.X(KS.length - 1)) / 2, H - 4, '\\text{imagined transitions per real step}', { 'font-size': 11, 'text-anchor': 'middle', fill: SLATE });

    /* ---- the numbers ---- */
    var cell = function (lbl, val, col) {
      return '<div style="text-align:center"><div class="wlabel">' + lbl + '</div>' +
        '<div class="wnum" style="margin-top:4px;color:' + (col || INK) + '">' + val + '</div></div>';
    };
    host.querySelector('[data-num]').innerHTML =
      cell('gain k', L.k.toFixed(3), Math.abs(L.k - KSTAR) < 0.03 ? BLUE : INK) +
      cell('|k &minus; k*|', Math.abs(L.k - KSTAR).toFixed(3)) +
      cell('fitted &acirc;', L.model ? L.model.a.toFixed(3) : '&mdash;', AMBER) +
      cell('fitted b&#x302;' + (biased ? ' &minus; 0.3' : ''), L.model ? L.model.b.toFixed(3) : '&mdash;', biased ? RED : AMBER) +
      cell('real transitions', String(L.realSteps)) +
      cell('imagined', String(L.imagined));
  }

  function stop() { if (timer) { clearTimeout(timer); timer = null; } }
  function start() {
    stop();
    L = Learner(SEED, KS[ki], biased ? BIAS : 0);
    draw();
    var tick = function () {
      var i; for (i = 0; i < 6 && L.n < STEPS; i++) L.update();
      draw();
      if (L.n < STEPS) timer = setTimeout(tick, 16); else timer = null;
    };
    timer = setTimeout(tick, 16);
  }
  function finishNow() { stop(); if (!L) L = Learner(SEED, KS[ki], biased ? BIAS : 0); while (L.n < STEPS) L.update(); draw(); }

  var dial = IE437.slider(host.querySelector('[data-sl]'), {
    label: 'imagined per real step K', min: 0, max: KS.length - 1, step: 1, value: ki, width: 120,
    fmt: function (i) { return String(KS[i]); },
    on: function (i) { ki = i; start(); }
  });
  tog.onclick = function () { biased = !biased; tog.className = 'wtog' + (biased ? ' on' : ''); start(); };

  L = Learner(SEED, KS[ki], 0); draw();
  return {
    reset: function () { start(); },
    auto: function () { start(); },
    finish: finishNow
  };
});
