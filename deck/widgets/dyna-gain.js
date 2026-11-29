/* ============================================================
   widget: dyna-gain                             (Chapter 11, Way 3)

   Dyna on the heater, in Sutton's own form: the learner is ONLINE.
   Each real transition is learned from once and then given only to
   the model; the K imagined transitions per real step are the only
   re-use of experience there is, so whatever speed-up K buys is the
   model's doing and nothing else's (2026-11-30; the earlier replay
   learner's speed-up was shown by its own control run to come from
   the extra passes over replay, not from the imagined data, so it
   was replaced).

     real step      the chapter's shared heater (_heater.js): x' = x + u
                    inside |x| ≤ 1.2, pulled back by 0.35·(|x| − 1.2)²
                    outside;  r = −(x² + u²),  u = −k x + N(0, 0.3²);
                    episodes of 12 steps from x ~ U(−1.5, 1.5)
     learner        Lecture 10's quadratic critic Q = w₁x² + w₂xu + w₃u²
                    fitted by one TD step per transition with soft target
                    copies (τ = 0.05, γ = 0.9), the actor u = −kx climbing
                    ∂Q/∂u by one step per transition; α_w = 0.15,
                    α_k = 0.015; no replay buffer
     model          x' = â x + b̂ u, least squares on every real transition
                    so far, refitted every 10 real steps
     imagination    after each real step, K transitions: a state from a
                    past real transition, the current actor's action plus
                    the same exploration noise, the known reward, the
                    model's x'; each one learned from exactly as a real one
     bias toggle    b̂ ← b̂ − 0.3 after each fit (the model thinks the
                    actuator is weaker than it is)
   Slider K ∈ {0, 1, 2, 5, 10, 20} (default 5). Left: k against real steps
   for the current K, the K = 0 run dashed behind it, the 0.588 line, and
   the biased model's own Riccati gain when the bias is on. Right: real
   steps until |k − 0.588| < 0.04 and stays, one bar per K, for the
   current bias (cap 2000 real steps, marked "not reached").

   VERIFIED IN NODE (2026-11-30), seeds 1 / 2 / 3, real steps until
   settled, and the gain reached at 2000 real steps:
     clean model   K = 0:  1252 / 1480 / 484     0.563 / 0.562 / 0.569
                   K = 1:   232 /  400 / 568
                   K = 2:   480 /  228 / 400
                   K = 5:   152 /  100 / 124
                   K = 10:   88 /   68 /  88
                   K = 20:   40 /   48 /  60     0.588 / 0.587 / 0.588
       the real steps needed fall twenty- to thirty-fold from K = 0 to 20
       and every K lands on 0.588; with K = 0 the learner has used each
       transition once and is still 0.03 short at 2000 steps.
     biased model (b̂ − 0.3, so b̂ ≈ 0.70; its own Riccati gain 0.659):
                   K = 1:  0.600 / 0.603 / 0.622   (settles late or not)
                   K = 2:  0.620 / 0.621 / 0.623   (never within 0.04)
                   K = 5:  0.661 / 0.664 / 0.648
                   K = 20: 0.655 / 0.647 / 0.650   → the model's own 0.659
       so with a wrong model, more imagination moves the learner further
       from the true optimum and towards the model's.
   ============================================================ */
/* shared: _heater */
IE437.widget('dyna-gain', function (host, opts) {
  var E = IE437.el, M = IE437.math;
  var INK = '#16181D', BLUE = '#2563EB', SLATE = '#64748B', RED = '#D64545', GREEN = '#16A34A';
  var MONO = 'IBM Plex Mono, monospace';

  var G = 0.9, T = 12, SIG = 0.3, AW = 0.15, AK = 0.015, TAU = 0.05, ACT = 4;
  var K0 = 1.15, KSTAR = 0.58840, STEPS = 500, REALMAX = STEPS * ACT, REFIT = 10, TOL = 0.04;
  var BIAS = 0.3, KS = [0, 1, 2, 5, 10, 20];
  var SEED = opts.seed === undefined ? 2 : opts.seed;
  var ki = 3, biased = false;

  /* the biased model's own Riccati gain, for the reference line */
  function riccatiG(a, b) {
    var P = 1, i, gp, Pn;
    for (i = 0; i < 2000; i++) { gp = G * P; Pn = 1 + a * a * gp - (a * b * gp) * (a * b * gp) / (1 + b * b * gp); if (Math.abs(Pn - P) < 1e-14) { P = Pn; break; } P = Pn; }
    return a * b * G * P / (1 + b * b * G * P);
  }
  var KBIAS = riccatiG(1, 1 - BIAS);

  /* ---------- one online learner, stepped four real steps at a time ---------- */
  function Learner(seed, K, bias) {
    var rand = IE437.rng(seed);
    var gauss = function () { var a = rand(); if (a < 1e-12) a = 1e-12; var b = rand(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); };
    var L = { k: K0, kT: K0, w: [0, 0, 0], wT: [0, 0, 0], real: [], x: 0, tInEp: 0, model: null, realSteps: 0, imagined: 0, hist: [K0], n: 0 };
    function Q(ww, xx, uu) { return ww[0] * xx * xx + ww[1] * xx * uu + ww[2] * uu * uu; }
    /* one transition, one TD step for the critic and one step for the actor: the same for real and imagined */
    function learn(xx, uu, rr, xn) {
      var un = -L.kT * xn, y = rr + G * Q(L.wT, xn, un), d = y - Q(L.w, xx, uu), j, ua, dk;
      L.w[0] += AW * d * xx * xx; L.w[1] += AW * d * xx * uu; L.w[2] += AW * d * uu * uu;
      for (j = 0; j < 3; j++) L.wT[j] = TAU * L.w[j] + (1 - TAU) * L.wT[j];
      ua = -L.k * xx; dk = (L.w[1] * xx + 2 * L.w[2] * ua) * (-xx);
      L.k += AK * dk; if (L.k < -0.5) L.k = -0.5; if (L.k > 2.5) L.k = 2.5;
      L.kT = TAU * L.k + (1 - TAU) * L.kT;
    }
    function refit() {
      var Sxx = 0, Sxu = 0, Suu = 0, Sxy = 0, Suy = 0, i, e, det;
      for (i = 0; i < L.real.length; i++) { e = L.real[i]; Sxx += e[0] * e[0]; Sxu += e[0] * e[1]; Suu += e[1] * e[1]; Sxy += e[0] * e[3]; Suy += e[1] * e[3]; }
      det = Sxx * Suu - Sxu * Sxu; if (Math.abs(det) < 1e-9) return;
      L.model = { a: (Suu * Sxy - Sxu * Suy) / det, b: (Sxx * Suy - Sxu * Sxy) / det - bias };
    }
    L.update = function () {
      var s, m, u, r, x2, xs, ui;
      for (s = 0; s < ACT; s++) {
        if (L.tInEp === 0) L.x = (rand() * 2 - 1) * 1.5;
        u = -L.k * L.x + SIG * gauss(); r = -(L.x * L.x + u * u); x2 = IE437.heater.step(L.x, u);
        L.real.push([L.x, u, r, x2]); learn(L.x, u, r, x2);            /* the real transition, learned from once */
        L.x = x2; L.tInEp = (L.tInEp + 1) % T; L.realSteps++;
        if (L.realSteps % REFIT === 0) refit();
        if (L.model) for (m = 0; m < K; m++) {                           /* K imagined ones from the model */
          xs = L.real[Math.floor(rand() * L.real.length)][0];
          ui = -L.k * xs + SIG * gauss();
          learn(xs, ui, -(xs * xs + ui * ui), L.model.a * xs + L.model.b * ui); L.imagined++;
        }
      }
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
  /* the bars and the K = 0 reference: one full run per K, cached per bias */
  var runCache = {};
  function runs(bias) {
    var key = bias ? 'b' : 'c';
    if (runCache[key]) return runCache[key];
    var out = KS.map(function (K) {
      var L = Learner(SEED, K, bias ? BIAS : 0), i;
      for (i = 0; i < STEPS; i++) L.update();
      return { K: K, steps: settled(L.hist), final: L.k, hist: L.hist };
    });
    runCache[key] = out; return out;
  }

  host.innerHTML =
    '<div class="wbar"><span class="wt">Dyna on the heater, online: K imagined per real step</span>' +
    '<span class="wspacer"></span><span data-sl></span>' +
    '<label class="wtog" data-bias style="margin-left:12px;white-space:nowrap"><i></i><span>bias the model: b&#x302; &minus; 0.3</span></label></div>' +
    '<div class="wbody">' +
    '<div style="display:flex;gap:18px;justify-content:center">' +
    '<div style="display:flex;flex-direction:column;align-items:center;gap:4px">' +
    '<div class="wlabel">the gain k against real steps</div><div data-c1></div></div>' +
    '<div style="display:flex;flex-direction:column;align-items:center;gap:4px">' +
    '<div class="wlabel">real steps until |k &minus; 0.588| &lt; 0.04 and stays</div><div data-c2></div></div></div>' +
    '<div data-num style="display:flex;gap:28px;justify-content:center;align-items:baseline;min-height:36px;' +
    'font:400 12px/1.5 var(--sans);color:var(--ink2);border-top:1px solid rgba(22,24,29,.075);padding-top:9px"></div></div>';

  var W = 412, H = 206;
  var s1 = IE437.svg(W, H), s2 = IE437.svg(W, H);
  host.querySelector('[data-c1]').appendChild(s1);
  host.querySelector('[data-c2]').appendChild(s2);
  var tog = host.querySelector('[data-bias]');

  var L = null, timer = null;

  function draw() {
    var K = KS[ki], RS = runs(biased), ref = RS[0];
    /* ---- left: the gain against real steps, the K = 0 run dashed behind ---- */
    var pts = L.hist.map(function (h, j) { return [j * ACT, h]; });
    var rpts = ref.hist.map(function (h, j) { return [j * ACT, h]; });
    var m1 = IE437.plot(s1, {
      w: W, h: H, pad: { l: 42, r: 12, t: 12, b: 32 }, xdom: [0, REALMAX], ydom: [0, 1.3],
      yticks: [0.2, 0.4, 0.6, 0.8, 1.0, 1.2], xticks: [0, 500, 1000, 1500, 2000],
      yfmt: function (t) { return t.toFixed(1); },
      series: K === 0 ? [{ pts: pts, color: BLUE, w: 1.8 }] : [{ pts: rpts, color: SLATE, w: 1.2, dash: '4 3' }, { pts: pts, color: BLUE, w: 1.8 }]
    });
    E('line', { x1: m1.X(0), x2: m1.X(REALMAX), y1: m1.Y(KSTAR), y2: m1.Y(KSTAR), stroke: INK, 'stroke-width': 1.2, 'stroke-dasharray': '5 4', 'stroke-opacity': .55 }, s1);
    E('text', { x: m1.X(REALMAX) - 4, y: K === 0 ? 34 : 46, 'font-size': 9.5, fill: INK, 'fill-opacity': .65, 'text-anchor': 'end', 'font-family': MONO, text: 'dashed black: k* = 0.588  (Riccati, γ = 0.9, the true heater)' }, s1);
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
    if (K !== 0) E('text', { x: m1.X(REALMAX) - 4, y: 34, 'font-size': 9.5, fill: SLATE, 'text-anchor': 'end', 'font-family': MONO, text: 'dashed: K = 0, no imagination' }, s1);
    M(s1, (m1.X(0) + m1.X(REALMAX)) / 2, H - 4, '\\text{real steps}', { 'font-size': 11, 'text-anchor': 'middle', fill: SLATE });
    M(s1, 12, m1.Y(0.65) + 4, 'k', { 'font-size': 12, 'text-anchor': 'middle', fill: SLATE });

    /* ---- right: the bars ---- */
    var XMAX = REALMAX;
    var m2 = IE437.plot(s2, {
      w: W, h: H, pad: { l: 42, r: 12, t: 12, b: 32 }, xdom: [-0.6, KS.length - 0.4], ydom: [0, XMAX],
      xticks: KS.map(function (_, j) { return j; }), xfmt: function (j) { return 'K=' + KS[j]; },
      yticks: [0, 500, 1000, 1500, 2000], series: []
    });
    RS.forEach(function (b, j) {
      var v = b.steps === null ? 0.86 * XMAX : b.steps, col = j === ki ? BLUE : SLATE;
      var x0 = m2.X(j - 0.33), x1 = m2.X(j + 0.33);
      E('rect', { x: x0, y: m2.Y(v), width: x1 - x0, height: m2.Y(0) - m2.Y(v), fill: col, 'fill-opacity': b.steps === null ? .25 : .85, rx: 1.5 }, s2);
      E('text', { x: (x0 + x1) / 2, y: m2.Y(v) - 5, 'font-size': 9.5, 'font-weight': 600, fill: b.steps === null ? RED : col, 'text-anchor': 'middle', 'font-family': MONO,
        text: b.steps === null ? b.final.toFixed(3) : String(b.steps) }, s2);
    });
    if (RS.some(function (b) { return b.steps === null; }))
      E('text', { x: m2.X(KS.length - 0.4), y: m2.Y(XMAX) - 3, 'font-size': 8.5, fill: RED, 'text-anchor': 'end', 'font-family': MONO,
        text: 'pale: not reached in 2000 real steps, labelled with the gain it reached' }, s2);
    M(s2, (m2.X(0) + m2.X(KS.length - 1)) / 2, H - 4, '\\text{imagined transitions per real step}', { 'font-size': 11, 'text-anchor': 'middle', fill: SLATE });

    /* ---- the three numbers ---- */
    var cell = function (lbl, val, col) {
      return '<div style="text-align:center"><div class="wlabel">' + lbl + '</div>' +
        '<div class="wnum" style="margin-top:4px;color:' + (col || INK) + '">' + val + '</div></div>';
    };
    host.querySelector('[data-num]').innerHTML =
      cell('imagined per real step K', String(K)) +
      cell('real steps until settled', L.n < STEPS ? '&hellip;' : (st === null ? 'not in 2000' : String(st)), st === null && L.n >= STEPS ? RED : GREEN) +
      cell('gain k', L.k.toFixed(3), Math.abs(L.k - KSTAR) < 0.03 ? BLUE : INK);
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
