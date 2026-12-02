/* shared: _heater, _offlinelog */
/* ============================================================
   widget: log-heater                 (Chapter 12, the heater's log)

   Six computed demos and two summaries on the one log of Chapter 12
   (_offlinelog.js):
   240 transitions left by two shifts on the heater of Lectures 9 to 11,
   x' = x + u in the band, r = −(x² + u²), γ = 0.9. The night shift ran
   u = −0.15 x, the day shift u = −0.40 x, noise sd 0.04; nobody ran the
   optimum 0.588. Every number is read from IE437.offlineLog at run
   time; nothing below is hard-coded in the code. One message, one
   panel, one dial and one number row per mode. Colours follow the
   figure code: green the log and the shifts that wrote it, blue the
   critic and the learned policy, red the truth and the gap.

   mode "naive"    Q-learning on the log promises more every sweep, and
                   controls worse.
     Fitted Q iteration, the max over all 51 actions in [−2.5, 2.5],
     L.naive(L.RIDGE, 60): 60 sweeps, ridge 1e-5, 150 random ReLU
     features. Left, blue: the promised value, the mean over 24 starts
     in the band of max_u Q(x, u), on a logarithmic axis from 1 to 10⁸
     (sweeps whose value is below 1 are drawn as rings on the bottom
     edge). Right, red: the true discounted return of the greedy policy
     from the same 24 starts, on a linear axis from −200 to 0. The two
     shifts' own returns are half a pixel apart on that axis, so they
     are ONE green line at their mean, labelled with both values.
     It plays by itself, one sweep per 70 ms, 400 ms after the slide is
     entered; R restarts it with the toggle back where the mount put it.
     Toggle "a log that tried many actions": the same code on
     L.make({shift: [0.3, 0.3], sig: 0.3}), one operator with gain 0.30
     and action noise sd 0.3. The promise settles near −1.0, which a
     logarithmic axis cannot show, so BOTH charts switch to a linear
     axis from −2 to 0 (said in each chart's header): the promise and
     the earned return can then be read against each other and against
     that operator's own return, the green line.
     Options: {"varied": true} opens with the toggle on.

   mode "weighted" the temperature moves the clone from the log's
                   average to its best logged actions, and no further.
     L.weighted(λ, L.RIDGE): weights exp(A/λ) with A from the critic of
     the two shifts, the clone k = −Σ w x u / Σ w x². The plane of state
     (−0.65 to 1.3) against action (−0.6 to 0.3), zoomed to where the
     log is (its states run from −0.51 to 1.16) and the same axes as
     log-pictures: one green dot per logged transition, its AREA
     proportional to its weight (radius 1.2 to 5.5); the clone u = −k x
     in blue; the two shifts' lines faint green, named in the right
     margin where they leave the box; the optimum dashed red, named
     under the point where it leaves through the floor; the key in the
     lower left corner. The plane is 700 × 210 px (526 × 168 of plot,
     270 px per unit of state, 187 per unit of action), the strip
     290 × 210, the whole widget 1152 × 330. Slider λ ∈ {3, 1, 0.5, 0.3, 0.2,
     0.1, 0.05}, default 0.3. The strip on the right: the gain at each
     of the seven temperatures, the current bar solid, against the day
     shift's 0.40 and the optimum's 0.588.
     Options: {"lambda": 0.3} sets the opening temperature.

   mode "td3bc"    the critic's slope takes the policy past the log;
                   too much weight and it follows the critic off the data.
     L.td3bc(ω, L.RIDGE): a linear actor u = −k x climbing
     ω̄ Q(x, −kx) − (−kx − u)², ω̄ = ω / mean|Q|, 400 alternations of one
     critic fit and one actor step, the gain held in [−0.5, 2.5]. The
     same plane with dots of one size, the learned policy in blue, the
     clone faint. At ω = 1 the line has slope +0.5 and leaves through
     the ceiling at x = 0.6; "the actor has left the log" is written to
     its right. Slider ω ∈ {0, 0.01, 0.03, 0.05, 0.1, 0.2, 0.5, 1},
     default 0.1. Each ω takes about 0.3 s and is computed once: the
     current one first, then the others in the background, so the strip
     fills in over about three seconds; until a value is ready the
     previous line stays and the numbers are greyed. The strip: the true
     return at each ω on an axis from −1.3 to −0.8, the day shift a green
     line, the optimum dashed red; the night shift's −1.58 and the return
     at ω = 1 lie below the axis and are named there, not drawn.
     Options: {"omega": 0.1} sets the opening weight.

   mode "cql"      pushing the value down where the policy looks brings
                   the policy back to the log, and the value it promises
                   is no more than it earns; too much and the result is
                   the operator.
     L.cql(α, L.RIDGE): the critic is fitted to r + γ Q(x', −k x') with
     α Σ [Q(x, −k x) − Q(x, u)] added, the linear actor climbs Q with no
     cloning term, 400 alternations. The plane exactly as in "td3bc".
     Slider α ∈ {0, 0.001, 0.003, 0.01, 0.03, 0.1}, default 0.003 (the
     alternation is unstable above 0.1, so the dial stops there). About
     0.4 s per α, computed once, the current one first. The strip: for
     each α a hollow blue mark (promised: L.promiseOf, the critic's value
     of its own policy over the 24 starts) left of a filled red mark
     (earned), on an axis from −1.5 to −0.55; the link between them is
     thick and red where the promise is above the return, thin and grey
     where it is not; the current α stands on a grey band. The number
     row ends in the verdict in words, decided by the two numbers.
     Options: {"alpha": 0.003} sets the opening conservatism.

   mode "iql"      the expectile moves the value from the average of the
                   two shifts to the better shift's, without reading any
                   action the log does not hold.
     L.iql(τ, 0.03, L.RIDGE): V(x) = v₀ + v₁x² is the τ-expectile of Q
     over the logged actions, Q is fitted to r + γ V(x'), and the policy
     is taken out by weighted cloning at temperature 0.03. The panel is
     NOT the plane: it is the state x = 1, action −0.7 to 0.1 across,
     value −3.2 to −1.3 up; the eight logged actions near x = 1
     (L.near(1), each scaled to x = 1 by its shift's rule) stand at
     IQL's Q for the current τ, hollow green the night shift's, filled
     green the day shift's; V(1) is the heavy blue line. Three true
     levels on the right edge, L.Vgain at x = 1: following the night
     shift, following the day shift, the optimum (dashed red); the two
     upper labels are moved apart, the lines are not. The strip has the
     same vertical axis, so the three levels run on into it unlabelled:
     V(1) at each τ. Slider τ ∈ {0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.99},
     default 0.5; 0.07 s per τ.
     Options: {"tau": 0.5} sets the opening expectile.

   mode "all"      one log, every learner; no dial. Each view draws its
                   frame at once and fills in a learner per turn of the
                   event loop, the quick ones first (about 2 s in all).
     {"view": "promise"} (the default view): four rows on one value axis
     from −1.3 to −0.6, a hollow blue mark for what the critic promised
     and a filled red one for what the policy earns, the link thick and
     red where the promise is the larger. Q-learning on the log (sweep
     60), TD3+BC at ω = 0.1, CQL at α = 0.003, IQL at τ = 0.9 with
     λ = 0.03. A value off the axis is an arrow head at that end with
     its number above the link. Each row ends in its verdict, decided by
     promised − earned: above 1 "far too much", above 0 "a little too
     much", otherwise "a little too little". 1040 × 250 px.
     {"view": "plane"}: the plane with five blue lines, numbered at
     their lower ends (lines that leave together get their numbers side
     by side): 1 the clone, 2 weighted cloning at λ = 0.1, 3 TD3+BC at
     ω = 0.1, 4 CQL at α = 0.003, 5 IQL at τ = 0.9. No margin labels and
     no key; an HTML table to the right (348 px) gives number, learner,
     gain and true return, then the two shifts and the optimum with
     their line samples, then Q-learning on the log, which has no gain.

   True returns are L.J: the mean discounted return over 24 starts
   x₀ = ±0.1 … ±1.2, 60 steps, on the true heater.

   Cost in Chrome: the 60 sweeps are one call of about 1.1 s, made
   400 ms after the slide is entered (the second log's 1.2 s is spent
   0.9 s after the first run ends, so the toggle answers at once);
   weighted cloning is instant; TD3+BC is 0.24 s per ω, CQL about 0.4 s
   per α, IQL 0.07 s per τ. finish() does all of it synchronously,
   about 6 s for one mount of every mode and view together.

   VERIFIED IN NODE (2026-12-02), node _ch12_v2.mjs table, and computed
   again in Chrome through the built deck on the same day: every figure
   below agrees to the digits shown (the diverging promise differs in
   its fifth figure, 360.36 in both at sweep 30):
     the log       240 transitions; shifts J(0.15) = −1.584, J(0.40) = −0.929;
                   optimum J(0.588) = −0.860; clone k = 0.256, J = −1.150
     naive         sweep   promised      earned
                     1      −0.470       −28.1
                    10       1.37         −1.42
                    20       11.7        −191.3
                    30       360         −191.3
                    40       1.43e4      −191.3
                    50       5.71e5      −191.3
                    60       2.27e7      −191.3
                   promised is below 1 at sweeps 1 to 4 and 12; the greedy
                   action at x = 1 is −2.5, the bound, from sweep 18 on
     varied log    one operator, gain 0.30, sd 0.3, own return −1.056
                     1      −0.539        −5.49
                    10      −0.932        −0.960
                    30      −0.996        −0.960
                    60      −1.005        −0.960   (action at x = 1: −0.6)
     weighted      λ      gain    return   transitions carrying the weight
                   3      0.272   −1.111   240
                   1      0.303   −1.051   235
                   0.5    0.343   −0.990   213
                   0.3    0.381   −0.947   133
                   0.2    0.407   −0.924    39
                   0.1    0.426   −0.910     3
                   0.05   0.432   −0.905     2
     td3bc         ω      gain    return
                   0      0.256   −1.150   (the clone)
                   0.01   0.309   −1.041
                   0.03   0.402   −0.928
                   0.05   0.461   −0.889
                   0.1    0.571   −0.861
                   0.2    0.671   −0.870
                   0.5    0.804   −0.924
                   1     −0.500  −96.3     (the actor runs to its bound)
   and for Session 2, node _ch12_v2.mjs table2, read back from the
   widget in Chrome on the same day:
     cql           α      gain    earned   promised
                   0      1.221   −1.410   −0.634   promises more
                   0.001  0.650   −0.866   −0.847   promises more
                   0.003  0.575   −0.861   −0.875   no more than it earns
                   0.01   0.501   −0.873   −0.896
                   0.03   0.450   −0.895   −0.951
                   0.1    0.414   −0.919   −1.148
     iql, λ 0.03   τ      V(1)    gain    earned
                   0.5    −2.259  0.428   −0.908
                   0.6    −2.125  0.431   −0.907
                   0.7    −2.009  0.432   −0.906
                   0.8    −1.902  0.433   −0.905
                   0.9    −1.795  0.428   −0.909
                   0.95   −1.732  0.419   −0.915
                   0.99   −1.636  0.404   −0.926
                   true values at x = 1: night shift −2.924, day shift
                   −1.716, the optimum −1.588. IQL's Q at the eight logged
                   actions: at τ = 0.5 the day shift's −1.86 … −2.05 and
                   the night shift's −2.44 … −2.64; at τ = 0.9 −1.70 … −1.85
                   and −2.14 … −2.30.
     all, promise  learner               promised    earned
                   Q-learning on the log 2.27e7      −191.3
                   TD3+BC, ω = 0.1       −0.735      −0.861
                   CQL, α = 0.003        −0.875      −0.861
                   IQL, τ = 0.9          −0.980      −0.909
     all, plane    1 clone 0.256 (−1.150)   2 weighted, λ = 0.1: 0.426 (−0.910)
                   3 TD3+BC 0.571 (−0.861)  4 CQL 0.575 (−0.861)
                   5 IQL 0.428 (−0.909)
   ============================================================ */
IE437.widget('log-heater', function (host, opts) {
  opts = opts || {};
  var E = IE437.el, M = IE437.math, L = IE437.offlineLog;
  var INK = '#16181D', BLUE = '#2563EB', SLATE = '#64748B', RED = '#D64545', GREEN = '#16A34A';
  var MONO = 'IBM Plex Mono, monospace';
  var H = 210;
  if (!L) { host.innerHTML = '<div class="wcap" style="padding:26px">log-heater needs the shared helper _offlinelog</div>'; return {}; }
  var mode = ['weighted', 'td3bc', 'cql', 'iql', 'all'].indexOf(opts.mode) >= 0 ? opts.mode : 'naive';

  /* ---------- small drawing helpers ---------- */
  function clear(s) { while (s.firstChild) s.removeChild(s.firstChild); }
  function minus(s) { return String(s).replace(/-/g, '−'); }
  function txt(s, x, y, str, a) {
    var at = { x: x, y: y, 'font-size': 11.5, fill: SLATE, text: str }, k;
    for (k in a || {}) at[k] = a[k];
    return E('text', at, s);
  }
  /* a frame with grid, ticks at 10.5 px and both axis lines; returns the two scales */
  function axes(s, o) {
    var P = o.pad, W = o.w, xs = o.xdom, ys = o.ydom;
    var X = function (v) { return P.l + (v - xs[0]) / (xs[1] - xs[0]) * (W - P.l - P.r); };
    var Y = function (v) { return H - P.b - (v - ys[0]) / (ys[1] - ys[0]) * (H - P.t - P.b); };
    (o.yticks || []).forEach(function (t) {
      E('line', { x1: P.l, x2: W - P.r, y1: Y(t), y2: Y(t), stroke: INK, 'stroke-opacity': .1 }, s);
      if (o.ymath) M(s, P.l - 7, Y(t) + 4, o.ymath(t), { 'font-size': 12.5, 'text-anchor': 'end', fill: INK, 'fill-opacity': .62 });
      else E('text', { x: P.l - 7, y: Y(t) + 3.8, 'text-anchor': 'end', 'font-size': 10.5, fill: INK, 'fill-opacity': .62, 'font-family': MONO, text: o.yfmt ? o.yfmt(t) : t }, s);
    });
    (o.xticks || []).forEach(function (t, j) {
      var a = { x: X(t), y: H - P.b + 15, 'text-anchor': 'middle', 'font-size': 10.5, fill: INK, 'fill-opacity': .62, 'font-family': MONO, text: o.xfmt ? o.xfmt(t, j) : t };
      if (o.xhot && o.xhot(t, j)) { a.fill = BLUE; a['fill-opacity'] = 1; a['font-weight'] = 700; }
      E('text', a, s);
    });
    E('line', { x1: P.l, x2: W - P.r, y1: H - P.b, y2: H - P.b, stroke: INK, 'stroke-opacity': .3 }, s);
    E('line', { x1: P.l, x2: P.l, y1: P.t, y2: H - P.b, stroke: INK, 'stroke-opacity': .3 }, s);
    return { X: X, Y: Y, x0: P.l, x1: W - P.r, y0: H - P.b, y1: P.t };
  }
  function cell(lbl, val, col, big, width) {
    return '<div style="text-align:center' + (width ? ';width:' + width + 'px' : '') + '"><div class="wlabel">' + lbl + '</div>' +
      '<div class="wnum" style="margin-top:6px;font-size:' + (big ? 22 : 16) + 'px;color:' + (col || INK) + '">' + val + '</div></div>';
  }
  var NUMROW = 'display:flex;justify-content:center;align-items:flex-end;min-height:38px;' +
    'border-top:1px solid rgba(22,24,29,.075);padding-top:9px';
  function fix(v, d) { return minus(v.toFixed(d)); }
  function len(t, guess) { var w = 0; try { w = t.getComputedTextLength(); } catch (e) { } return w > 1 ? w : guess; }
  /* words in the deck's sans, then a quantity in the KaTeX faces at 1.25 times the size, set as one label */
  function wm(s, x, y, words, tex, a) {
    a = a || {};
    var fs = a['font-size'] || 11.5, anchor = a['text-anchor'] || 'start', fill = a.fill || SLATE;
    var tw = { 'font-size': fs, fill: fill }, tq = { 'font-size': fs * 1.25, fill: fill };
    if (a['font-weight']) { tw['font-weight'] = a['font-weight']; if (!a.mplain) tq['font-weight'] = a['font-weight']; }
    if (a['fill-opacity']) { tw['fill-opacity'] = a['fill-opacity']; tq['fill-opacity'] = a['fill-opacity']; }
    var t = txt(s, 0, y, words, tw), w1 = len(t, words.length * fs * 0.52);
    var q = M(s, 0, y, tex, tq), w2 = len(q, tex.length * fs * 0.55);
    var x0 = anchor === 'middle' ? x - (w1 + 4 + w2) / 2 : anchor === 'end' ? x - (w1 + 4 + w2) : x;
    if (a.first) { q.setAttribute('x', x0); t.setAttribute('x', x0 + w2 + 4); }      /* the quantity, then the words */
    else { t.setAttribute('x', x0); q.setAttribute('x', x0 + w1 + 4); }
  }

  /* =====================================================================
     mode "naive": the promise against the return, sweep by sweep
     ===================================================================== */
  function naive() {
    var S = 60, W = 512, PAD = { l: 52, r: 14, t: 30, b: 34 }, VCFG = { shift: [0.3, 0.3], sig: 0.3 };
    var on0 = !!opts.varied, on = on0, n = 0, tm = null, hist = {};

    host.innerHTML =
      '<div class="wbar"><span class="wt">Q-learning on the heater&rsquo;s log, unchanged</span><span class="wspacer"></span>' +
      '<label class="wtog' + (on ? ' on' : '') + '" data-var style="white-space:nowrap"><i></i><span>a log that tried many actions</span></label></div>' +
      '<div class="wbody"><div style="display:flex;gap:18px;justify-content:center"><div data-c1></div><div data-c2></div></div>' +
      '<div data-num style="' + NUMROW + ';gap:18px"></div></div>';
    var s1 = IE437.svg(W, H), s2 = IE437.svg(W, H), tog = host.querySelector('[data-var]');
    host.querySelector('[data-c1]').appendChild(s1);
    host.querySelector('[data-c2]').appendChild(s2);

    function key() { return on ? 't' : 'f'; }
    function data() {
      var LL, r;
      if (!hist[key()]) {
        LL = on ? L.make(VCFG) : L; r = LL.naive(LL.RIDGE, S).hist;
        var a = LL.J(LL.SHIFT[0]), b = LL.J(LL.SHIFT[1]);
        /* on the −200 … 0 axis the two shifts are half a pixel apart: one line at their mean, both values in its label */
        hist[key()] = { h: r, ref: on ? { v: a, label: 'this operator ' + fix(a, 2) }
          : { v: (a + b) / 2, label: 'the two shifts, ' + fix(Math.max(a, b), 2) + ' and ' + fix(Math.min(a, b), 2) } };
      }
      return hist[key()];
    }
    /* scientific notation as 2.3 × 10⁷, never 2.3e7 */
    function sci(v) {
      var e = Math.floor(Math.log(Math.abs(v)) / Math.LN10), m = (v / Math.pow(10, e)).toFixed(1);
      if (Math.abs(+m) >= 10) { e++; m = (v / Math.pow(10, e)).toFixed(1); }
      return minus(m) + ' &times; 10<sup style="font-size:.62em;line-height:0">' + e + '</sup>';
    }
    function num(v, earned) {
      var a = Math.abs(v);
      if (a >= 1e4) return sci(v);
      return fix(v, a < 10 ? 2 : (a < 100 || earned) ? 1 : 0);
    }
    /* one curve up to sweep n: values under the axis are held on its bottom edge and ringed */
    function curve(s, m, vals, lo, hi, col, note) {
      var d = '', i, y, c, any = false, last;
      for (i = 0; i < vals.length; i++) {
        y = vals[i]; c = y < lo; if (c) y = lo; if (y > hi) y = hi;
        d += (i ? 'L' : 'M') + m.X(i + 1).toFixed(1) + ' ' + m.Y(y).toFixed(1); last = [m.X(i + 1), m.Y(y), c];
        if (c) { any = true; E('circle', { cx: m.X(i + 1), cy: m.Y(lo), r: 2.8, fill: '#fff', stroke: col, 'stroke-width': 1.2 }, s); }
      }
      E('path', { d: d, fill: 'none', stroke: col, 'stroke-width': 2.2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, s);
      if (any) {
        E('circle', { cx: m.x0 + 12, cy: m.y0 - 18, r: 2.8, fill: '#fff', stroke: col, 'stroke-width': 1.2 }, s);
        txt(s, m.x0 + 19, m.y0 - 14, note, { fill: col });
      }
      if (last) E('circle', { cx: last[0], cy: last[1], r: 3.6, fill: last[2] ? '#fff' : col, stroke: col, 'stroke-width': last[2] ? 1.6 : 0 }, s);
    }
    function draw() {
      var Dt = hist[key()], h = Dt ? Dt.h : null, k = h ? Math.min(n, h.length) : 0, i, vals, m;
      var XT = [1, 10, 20, 30, 40, 50, 60], LT = [-2, -1.5, -1, -0.5, 0], f1 = function (t) { return t === 0 ? '0' : fix(t, 1); };

      /* ---- left: what the critic promises ---- */
      clear(s1);
      m = axes(s1, on ? { w: W, pad: PAD, xdom: [1, S], ydom: [-2, 0], xticks: XT, yticks: LT, yfmt: f1 }
        : { w: W, pad: PAD, xdom: [1, S], ydom: [0, 8], xticks: XT, yticks: [0, 2, 4, 6, 8], ymath: function (t) { return t === 0 ? '1' : '10^' + t; } });
      txt(s1, 4, 15, 'what the critic promises', { fill: BLUE, 'font-size': 12.5, 'font-weight': 700 });
      if (on) txt(s1, W - PAD.r, 15, 'linear axis, −2 to 0', { 'text-anchor': 'end' });
      else wm(s1, W - PAD.r, 15, 'logarithmic axis, 1 to', '10^8', { 'text-anchor': 'end' });
      txt(s1, (m.x0 + m.x1) / 2, H - 4, 'sweep', { 'text-anchor': 'middle' });
      if (k > 0) {
        vals = [];
        for (i = 0; i < k; i++) vals.push(on ? h[i].v : (h[i].v >= 1 ? Math.log(h[i].v) / Math.LN10 : -1));
        curve(s1, m, vals, on ? -2 : 0, on ? 0 : 8, BLUE, on ? 'below −2' : 'below 1');
      }

      /* ---- right: what the heater earns ---- */
      clear(s2);
      m = axes(s2, on ? { w: W, pad: PAD, xdom: [1, S], ydom: [-2, 0], xticks: XT, yticks: LT, yfmt: f1 }
        : { w: W, pad: PAD, xdom: [1, S], ydom: [-200, 0], xticks: XT, yticks: [-200, -150, -100, -50, 0], yfmt: function (t) { return minus(t); } });
      txt(s2, 4, 15, 'what the heater earns under the greedy policy', { fill: RED, 'font-size': 12.5, 'font-weight': 700 });
      txt(s2, W - PAD.r, 15, on ? 'linear axis, −2 to 0' : 'linear axis, −200 to 0', { 'text-anchor': 'end' });
      txt(s2, (m.x0 + m.x1) / 2, H - 4, 'sweep', { 'text-anchor': 'middle' });
      if (Dt) {
        E('line', { x1: m.x0, x2: m.x1, y1: m.Y(Dt.ref.v), y2: m.Y(Dt.ref.v), stroke: GREEN, 'stroke-width': 1.6 }, s2);
        txt(s2, m.x1 - 4, m.Y(Dt.ref.v) + 15, Dt.ref.label, { fill: GREEN, 'text-anchor': 'end', 'font-weight': 600 });
      }
      if (k > 0) {
        vals = [];
        for (i = 0; i < k; i++) vals.push(h[i].J);
        curve(s2, m, vals, on ? -2 : -200, 0, RED, on ? 'below −2' : 'below −200');
      }

      /* ---- the two numbers ---- */
      host.querySelector('[data-num]').innerHTML =
        cell('the critic promises', k > 0 ? num(h[k - 1].v, false) : '&hellip;', BLUE, true, W) +
        cell('the heater earns', k > 0 ? num(h[k - 1].J, true) : '&hellip;', RED, true, W);
    }
    function stop() { if (tm) { clearTimeout(tm); tm = null; } }
    function tick() {
      n++; draw();
      if (n < S) tm = setTimeout(tick, 70);
      else tm = on ? null : setTimeout(function () { tm = null; if (!hist.t) { on = true; data(); on = false; } }, 900);   /* the other log, fitted while the lecturer talks */
    }
    function play(delay) { stop(); n = 0; draw(); tm = setTimeout(function () { data(); tick(); }, delay); }
    function setOn(v) { on = v; tog.className = 'wtog' + (on ? ' on' : ''); }
    tog.onclick = function () { setOn(!on); play(40); };

    draw();
    return {
      reset: function () { setOn(on0); play(400); },
      auto: function () { if (!tm && n === 0) play(0); },
      leave: stop,
      finish: function () { stop(); data(); n = S; draw(); }
    };
  }

  /* =====================================================================
     the plane of state against action, shared by "weighted" and "td3bc"
     ===================================================================== */
  var PW = 700, PP = { l: 50, r: 124, t: 8, b: 34 }, XD = [-0.65, 1.3], UD = [-0.6, 0.3];
  var SW = 290;
  /* u = −k x cut to the box: the states at which the action is inside [UD0, UD1] */
  function seg(m, k) {
    var x0 = XD[0], x1 = XD[1], a, b;
    if (Math.abs(k) > 1e-9) { a = -UD[1] / k; b = -UD[0] / k; x0 = Math.max(x0, Math.min(a, b)); x1 = Math.min(x1, Math.max(a, b)); }
    return { x1: m.X(x0), y1: m.Y(-k * x0), x2: m.X(x1), y2: m.Y(-k * x1) };
  }
  function ray(s, m, k, a) { var g = seg(m, k), key; for (key in a) g[key] = a[key]; return E('line', g, s); }
  /* o: rad(i) the radius of dot i · k the blue gain or null · keyDot, keyLine the two key rows
        clone: draw the clone's faint line and name it · gone: the red note at a gain of the wrong sign
        plain: no margin labels and no key · lines: further gains, each a thinner blue line (the summary) */
  function plane(s, o) {
    clear(s);
    var m = axes(s, { w: PW, pad: PP, xdom: XD, ydom: UD, xticks: [-0.5, 0, 0.5, 1], yticks: [-0.4, -0.2, 0, 0.2],
      xfmt: function (t) { return minus(t); }, yfmt: function (t) { return minus(t); } });
    var mx = m.x1 + 7, yb = m.y0, kc = L.bc().k, xe = Math.min(XD[1], -UD[0] / L.KSTAR), order, i, d, r;
    E('line', { x1: m.X(0), x2: m.X(0), y1: m.y1, y2: m.y0, stroke: INK, 'stroke-opacity': .1 }, s);
    wm(s, (m.x0 + m.x1) / 2, H - 4, 'state', 'x', { 'text-anchor': 'middle' });
    wm(E('g', { transform: 'rotate(-90 14 ' + ((m.y0 + m.y1) / 2) + ')' }, s), 14, (m.y0 + m.y1) / 2, 'action', 'u', { 'text-anchor': 'middle' });

    /* the two shifts, faint, named in the margin where their lines leave the box */
    L.SHIFT.forEach(function (ks, j) {
      ray(s, m, ks, { stroke: GREEN, 'stroke-width': 1.3, 'stroke-opacity': .42 });
      if (!o.plain) txt(s, mx, m.Y(-ks * XD[1]) + 4, (j === 0 ? 'night shift ' : 'day shift ') + ks.toFixed(2), { fill: GREEN });
    });
    /* the optimum nobody ran: named under the point where its line leaves through the floor,
       and drawn last so that a policy lying on it does not hide it */
    if (!o.plain) {
      txt(s, m.X(xe) + 12, yb + 14, 'the optimum ' + L.KSTAR.toFixed(3) + ':', { fill: RED });
      txt(s, m.X(xe) + 12, yb + 28, 'no shift ran it', { fill: RED });
    }
    if (o.clone) {
      ray(s, m, kc, { stroke: BLUE, 'stroke-width': 1.3, 'stroke-opacity': .45, 'stroke-dasharray': '2 3' });
      txt(s, mx, m.Y(-kc * XD[1]) + 4, 'the clone ' + kc.toFixed(3), { fill: BLUE, 'fill-opacity': .75 });
    }
    /* the log: light dots first, so the heavy ones lie on top */
    order = L.D.map(function (_, j) { return j; });
    order.sort(function (a, b) { return o.rad(a) - o.rad(b); });
    for (i = 0; i < order.length; i++) {
      d = L.D[order[i]]; r = o.rad(order[i]);
      E('circle', { cx: m.X(d.x).toFixed(1), cy: m.Y(d.u).toFixed(1), r: r.toFixed(2), fill: GREEN, 'fill-opacity': .55, stroke: '#fff', 'stroke-width': r > 2.4 ? .7 : 0, 'stroke-opacity': .85 }, s);
    }
    if (o.k !== null) ray(s, m, o.k, { stroke: BLUE, 'stroke-width': 2.6, 'stroke-linecap': 'round' });
    (o.lines || []).forEach(function (kl) { if (kl !== null) ray(s, m, kl, { stroke: BLUE, 'stroke-width': 2, 'stroke-linecap': 'round' }); });
    ray(s, m, L.KSTAR, { stroke: RED, 'stroke-width': 1.3, 'stroke-dasharray': '6 4' });
    if (o.gone) txt(s, m.X(0.68), m.y1 + 17, 'the actor has left the log', { fill: RED, 'font-size': 12.5, 'font-weight': 700 });

    if (o.plain) return m;
    /* the key, in the lower left corner: no dot lies there and no line of either mode passes */
    var kx = m.x0 + 9, ky = yb - 22;
    E('circle', { cx: kx + 9, cy: ky - 4, r: 4, fill: GREEN, 'fill-opacity': .6 }, s);
    txt(s, kx + 24, ky, o.keyDot, { fill: GREEN, 'font-size': 12 });
    E('line', { x1: kx, x2: kx + 18, y1: ky + 12, y2: ky + 12, stroke: BLUE, 'stroke-width': 2.6, 'stroke-linecap': 'round' }, s);
    wm(s, kx + 24, ky + 16, o.keyLine, 'u = -kx', { 'font-size': 12, fill: BLUE });
    return m;
  }
  function planeShell(title, sliderSlot) {
    host.innerHTML =
      '<div class="wbar"><span class="wt">' + title + '</span><span class="wspacer"></span><span data-sl></span></div>' +
      '<div class="wbody"><div style="display:flex;gap:16px;justify-content:center"><div data-c1></div><div data-c2></div></div>' +
      '<div data-num style="' + NUMROW + ';gap:44px"></div></div>';
    var a = IE437.svg(PW, H), b = IE437.svg(SW, H);
    host.querySelector('[data-c1]').appendChild(a);
    host.querySelector('[data-c2]').appendChild(b);
    return [a, b];
  }
  function pick(list, v, dflt) { var i = list.indexOf(v); return i < 0 ? dflt : i; }

  /* =====================================================================
     mode "weighted": the temperature of advantage-weighted cloning
     ===================================================================== */
  function weighted() {
    var LAMS = [3, 1, 0.5, 0.3, 0.2, 0.1, 0.05], I0 = pick(LAMS, opts.lambda, 3), li = I0, all = null;
    var sv = planeShell('Weighted cloning on the heater&rsquo;s log'), s1 = sv[0], s2 = sv[1];
    var SP = { l: 44, r: 12, t: 30, b: 34 }, RMIN = 1.2, RMAX = 5.5;
    function runs() { if (!all) all = LAMS.map(function (lam) { return L.weighted(lam, L.RIDGE); }); return all; }

    function draw() {
      var R = runs()[li], m, j, x0, x1, n = LAMS.length;
      plane(s1, { k: R.k, keyDot: 'one logged transition, its area is its weight', keyLine: 'the clone,',
        rad: function (i) { return Math.sqrt(RMIN * RMIN + (RMAX * RMAX - RMIN * RMIN) * R.wts[i]); } });

      /* ---- the strip: the gain reached at each temperature ---- */
      clear(s2);
      m = axes(s2, { w: SW, pad: SP, xdom: [0, n], ydom: [0, 0.7], yticks: [0, 0.2, 0.4, 0.6], yfmt: function (t) { return t.toFixed(1); },
        xticks: LAMS.map(function (_, q) { return q + 0.5; }), xfmt: function (t, q) { return String(LAMS[q]); }, xhot: function (t, q) { return q === li; } });
      txt(s2, 4, 15, 'the gain at each temperature', { fill: INK, 'fill-opacity': .78, 'font-size': 12.5, 'font-weight': 700 });
      wm(s2, (m.x0 + m.x1) / 2, H - 4, 'temperature', '\\lambda', { 'text-anchor': 'middle' });
      for (j = 0; j < n; j++) {
        x0 = m.X(j + 0.19); x1 = m.X(j + 0.81);
        E('rect', { x: x0, y: m.Y(all[j].k), width: x1 - x0, height: m.Y(0) - m.Y(all[j].k), rx: 1.5, fill: BLUE, 'fill-opacity': j === li ? .92 : .2,
          stroke: BLUE, 'stroke-opacity': j === li ? 0 : .45, 'stroke-width': 1 }, s2);
      }
      E('line', { x1: m.x0, x2: m.x1, y1: m.Y(L.SHIFT[1]), y2: m.Y(L.SHIFT[1]), stroke: GREEN, 'stroke-width': 1.4 }, s2);
      txt(s2, m.x0 + 5, m.Y(L.SHIFT[1]) - 5, 'day shift ' + L.SHIFT[1].toFixed(2), { fill: GREEN, 'font-weight': 600 });
      E('line', { x1: m.x0, x2: m.x1, y1: m.Y(L.KSTAR), y2: m.Y(L.KSTAR), stroke: RED, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, s2);
      txt(s2, m.x0 + 5, m.Y(L.KSTAR) - 5, 'the optimum ' + L.KSTAR.toFixed(3), { fill: RED, 'font-weight': 600 });

      host.querySelector('[data-num]').innerHTML =
        cell('gain of the clone', fix(R.k, 3), BLUE, true) +
        cell('its true return', fix(R.J, 3), INK, false) +
        cell('transitions carrying the weight', Math.round(R.ess) + ' of ' + L.N, GREEN, false);
    }
    var dial = IE437.slider(host.querySelector('[data-sl]'), {
      label: 'temperature &lambda;', min: 0, max: LAMS.length - 1, step: 1, value: li, width: 150,
      fmt: function (i) { return String(LAMS[i]); },
      on: function (i) { li = i; draw(); }
    });
    draw();
    return { reset: function () { li = I0; dial.set(I0, false); draw(); }, finish: draw };
  }

  /* =====================================================================
     mode "td3bc": the weight on the critic
     ===================================================================== */
  function td3bc() {
    var OMS = [0, 0.01, 0.03, 0.05, 0.1, 0.2, 0.5, 1], I0 = pick(OMS, opts.omega, 4), wi = I0, shown = -1, res = [], tm = null;
    var sv = planeShell('TD3+BC on the heater&rsquo;s log'), s1 = sv[0], s2 = sv[1];
    var SP = { l: 50, r: 12, t: 30, b: 34 }, LO = -1.3, HI = -0.8;

    function draw() {
      var R = shown >= 0 ? res[shown] : null, n = OMS.length, m, j, prev = null, p, Jd = L.J(L.SHIFT[1]), Jn = L.J(L.SHIFT[0]), Jo = L.J(L.KSTAR), off;
      plane(s1, { k: R ? R.k : null, clone: true, gone: !!R && R.k < 0, keyDot: 'one logged transition',
        keyLine: 'the learned policy,', rad: function () { return 2.5; } });

      /* ---- the strip: the true return at each weight ---- */
      clear(s2);
      m = axes(s2, { w: SW, pad: SP, xdom: [0, n], ydom: [LO, HI], yticks: [-1.3, -1.2, -1.1, -1.0, -0.9, -0.8], yfmt: function (t) { return fix(t, 1); },
        xticks: OMS.map(function (_, q) { return q + 0.5; }), xfmt: function (t, q) { return String(OMS[q]); }, xhot: function (t, q) { return q === wi; } });
      txt(s2, 4, 15, 'the true return at each weight', { fill: INK, 'fill-opacity': .78, 'font-size': 12.5, 'font-weight': 700 });
      wm(s2, (m.x0 + m.x1) / 2, H - 4, 'weight on the critic', 'ω', { 'text-anchor': 'middle' });
      if (Jn >= LO) E('line', { x1: m.x0, x2: m.x1, y1: m.Y(Jn), y2: m.Y(Jn), stroke: GREEN, 'stroke-width': 1.4 }, s2);
      txt(s2, m.x0 + 5, Jn >= LO ? m.Y(Jn) - 5 : m.y0 - 6, 'night shift ' + fix(Jn, 2) + (Jn >= LO ? '' : ', below'), { fill: GREEN, 'font-weight': 600 });
      E('line', { x1: m.x0, x2: m.x1, y1: m.Y(Jd), y2: m.Y(Jd), stroke: GREEN, 'stroke-width': 1.4 }, s2);
      txt(s2, m.x1 - 4, m.Y(Jd) + 17, 'day shift ' + fix(Jd, 2), { fill: GREEN, 'font-weight': 600, 'text-anchor': 'end' });
      E('line', { x1: m.x0, x2: m.x1, y1: m.Y(Jo), y2: m.Y(Jo), stroke: RED, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, s2);
      txt(s2, m.x0 + 5, m.Y(Jo) - 5, 'the optimum ' + fix(Jo, 2), { fill: RED, 'font-weight': 600 });
      for (j = 0; j < n; j++) {                          /* the thin line through the returns that are on the chart */
        p = res[j] && res[j].J >= LO ? [m.X(j + 0.5), m.Y(res[j].J)] : null;
        if (p && prev) E('line', { x1: prev[0], y1: prev[1], x2: p[0], y2: p[1], stroke: BLUE, 'stroke-width': 1.3, 'stroke-opacity': .45 }, s2);
        prev = p;
      }
      for (j = 0; j < n; j++) {
        if (!res[j]) continue;
        off = res[j].J < LO;
        if (off) {
          p = m.X(j + 0.5);
          E('line', { x1: p, x2: p, y1: m.y0 - 25, y2: m.y0 - 6, stroke: RED, 'stroke-width': j === wi ? 2.6 : 1.5 }, s2);
          E('path', { d: 'M' + (p - 5) + ' ' + (m.y0 - 9) + 'L' + p + ' ' + (m.y0 - 1) + 'L' + (p + 5) + ' ' + (m.y0 - 9) + 'Z', fill: RED }, s2);
          txt(s2, m.x1 - 2, m.y0 - 30, 'off the chart: ' + fix(res[j].J, 0), { fill: RED, 'font-weight': 600, 'text-anchor': 'end' });
        } else {
          E('circle', { cx: m.X(j + 0.5), cy: m.Y(res[j].J), r: j === wi ? 5.5 : 4, fill: j === wi ? BLUE : '#fff', stroke: BLUE, 'stroke-width': 1.5 }, s2);
        }
      }

      host.querySelector('[data-num]').style.opacity = shown === wi ? 1 : .35;
      host.querySelector('[data-num]').innerHTML =
        cell('gain of the learned policy', R ? fix(R.k, 3) : '&hellip;', BLUE, true) +
        cell('its true return', R ? fix(R.J, Math.abs(R.J) < 10 ? 3 : 1) : '&hellip;', R && R.J < Jd ? RED : INK, false);
    }
    /* one ω per turn of the event loop: the current one first, then its neighbours outwards */
    function missing() {
      var d, n = OMS.length;
      if (!res[wi]) return wi;
      for (d = 1; d < n; d++) { if (wi + d < n && !res[wi + d]) return wi + d; if (wi - d >= 0 && !res[wi - d]) return wi - d; }
      return -1;
    }
    function pump() {
      tm = null;
      var j = missing(); if (j < 0) return;
      res[j] = L.td3bc(OMS[j], L.RIDGE);
      if (res[wi]) shown = wi;
      draw();
      tm = setTimeout(pump, 40);
    }
    function kick(delay) { if (tm) clearTimeout(tm); tm = setTimeout(pump, delay); }
    function stop() { if (tm) { clearTimeout(tm); tm = null; } }

    var dial = IE437.slider(host.querySelector('[data-sl]'), {
      label: 'weight on the critic &omega;', min: 0, max: OMS.length - 1, step: 1, value: wi, width: 150,
      fmt: function (i) { return String(OMS[i]); },
      on: function (i) { wi = i; if (res[wi]) shown = wi; draw(); kick(0); }
    });
    draw();
    return {
      reset: function () { wi = I0; dial.set(I0, false); if (res[wi]) shown = wi; draw(); kick(380); },
      leave: stop,
      finish: function () { stop(); OMS.forEach(function (om, j) { if (!res[j]) res[j] = L.td3bc(om, L.RIDGE); }); shown = wi; draw(); }
    };
  }

  /* =====================================================================
     one result per turn of the event loop, for the modes whose dial costs
     a fraction of a second per position ("cql", "iql") and for the two
     summaries: the current position first, then its neighbours outwards
     ===================================================================== */
  function lazy(n, compute, draw) {
    var Z = { res: [], cur: 0, shown: -1 }, tm = null;
    function missing() {
      var d;
      if (!Z.res[Z.cur]) return Z.cur;
      for (d = 1; d < n; d++) { if (Z.cur + d < n && !Z.res[Z.cur + d]) return Z.cur + d; if (Z.cur - d >= 0 && !Z.res[Z.cur - d]) return Z.cur - d; }
      return -1;
    }
    function pump() {
      tm = null;
      var j = missing(); if (j < 0) return;
      Z.res[j] = compute(j);
      if (Z.res[Z.cur]) Z.shown = Z.cur;
      draw();
      tm = setTimeout(pump, 40);
    }
    Z.stop = function () { if (tm) { clearTimeout(tm); tm = null; } };
    Z.kick = function (delay) { Z.stop(); tm = setTimeout(pump, delay); };
    Z.set = function (i) { Z.cur = i; if (Z.res[i]) Z.shown = i; };
    Z.all = function () { var j; Z.stop(); for (j = 0; j < n; j++) if (!Z.res[j]) Z.res[j] = compute(j); Z.shown = Z.cur; };
    return Z;
  }
  var PANEL = '#F1F1ED';
  /* a label that a thin reference line may pass behind */
  function halo(a) { a.stroke = PANEL; a['stroke-width'] = 4; a['paint-order'] = 'stroke'; a['stroke-linejoin'] = 'round'; return a; }

  /* =====================================================================
     mode "cql": the conservatism of the value
     ===================================================================== */
  function cql() {
    var ALS = [0, 0.001, 0.003, 0.01, 0.03, 0.1], I0 = pick(ALS, opts.alpha, 2);
    var sv = planeShell('CQL on the heater&rsquo;s log'), s1 = sv[0], s2 = sv[1];
    var SP = { l: 50, r: 12, t: 30, b: 34 }, LO = -1.5, HI = -0.55;
    var Z = lazy(ALS.length, function (j) { return L.cql(ALS[j], L.RIDGE); }, draw);
    Z.cur = I0;

    function draw() {
      var R = Z.shown >= 0 ? Z.res[Z.shown] : null, n = ALS.length, m, j, r, xc, yp, ye, over, hot, t, w;
      var Jd = L.J(L.SHIFT[1]), Jn = L.J(L.SHIFT[0]), Jo = L.J(L.KSTAR);
      var cl = function (v) { return Math.max(LO, Math.min(HI, v)); };
      plane(s1, { k: R ? R.k : null, clone: true, keyDot: 'one logged transition', keyLine: 'the learned policy,', rad: function () { return 2.5; } });

      /* ---- the strip: what each critic promised against what its policy earns ---- */
      clear(s2);
      m = axes(s2, { w: SW, pad: SP, xdom: [0, n], ydom: [LO, HI], yticks: [-1.4, -1.2, -1.0, -0.8, -0.6], yfmt: function (v) { return fix(v, 1); },
        xticks: ALS.map(function (_, q) { return q + 0.5; }), xfmt: function (v, q) { return String(ALS[q]); }, xhot: function (v, q) { return q === Z.cur; } });
      E('rect', { x: m.X(Z.cur) + 1, y: m.y1, width: m.X(Z.cur + 1) - m.X(Z.cur) - 2, height: m.y0 - m.y1, fill: INK, 'fill-opacity': .055 }, s2);
      E('circle', { cx: 9, cy: 11, r: 4, fill: '#fff', stroke: BLUE, 'stroke-width': 1.8 }, s2);
      t = txt(s2, 18, 15, 'promised', { fill: BLUE, 'font-size': 12.5, 'font-weight': 700 }); w = 18 + len(t, 58) + 14;
      E('circle', { cx: w + 4, cy: 11, r: 4.4, fill: RED }, s2);
      txt(s2, w + 13, 15, 'earned', { fill: RED, 'font-size': 12.5, 'font-weight': 700 });
      wm(s2, (m.x0 + m.x1) / 2, H - 4, 'conservatism', '\\alpha', { 'text-anchor': 'middle' });
      E('line', { x1: m.x0, x2: m.x1, y1: m.Y(Jd), y2: m.Y(Jd), stroke: GREEN, 'stroke-width': 1.4 }, s2);
      txt(s2, m.x0 + 42, m.Y(Jd) + 15, 'day shift ' + fix(Jd, 2), { fill: GREEN, 'font-weight': 600 });
      E('line', { x1: m.x0, x2: m.x1, y1: m.Y(Jo), y2: m.Y(Jo), stroke: RED, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, s2);
      txt(s2, m.x1 - 4, m.Y(Jo) - 8, 'the optimum ' + fix(Jo, 2), { fill: RED, 'font-weight': 600, 'text-anchor': 'end' });
      if (Jn >= LO) E('line', { x1: m.x0, x2: m.x1, y1: m.Y(Jn), y2: m.Y(Jn), stroke: GREEN, 'stroke-width': 1.4 }, s2);
      txt(s2, m.x1 - 4, Jn >= LO ? m.Y(Jn) - 5 : m.y0 - 6, 'night shift ' + fix(Jn, 2) + (Jn >= LO ? '' : ', below'), { fill: GREEN, 'font-weight': 600, 'text-anchor': 'end' });
      txt(s2, m.x0 + 42, m.y1 + 104, 'a red link: it promises', { fill: RED });
      txt(s2, m.x0 + 42, m.y1 + 118, 'more than it earns', { fill: RED });
      for (j = 0; j < n; j++) {
        r = Z.res[j]; if (!r) continue;
        xc = m.X(j + 0.5); yp = m.Y(cl(r.promise)); ye = m.Y(cl(r.J)); over = r.promise > r.J; hot = j === Z.cur;
        E('line', { x1: xc - 7, y1: yp, x2: xc + 7, y2: ye, stroke: over ? RED : SLATE, 'stroke-width': over ? 2.6 : 1.4, 'stroke-linecap': 'round' }, s2);
        E('circle', { cx: xc + 7, cy: ye, r: hot ? 5 : 3.8, fill: RED }, s2);
        E('circle', { cx: xc - 7, cy: yp, r: hot ? 4.6 : 3.4, fill: '#fff', stroke: BLUE, 'stroke-width': hot ? 2.2 : 1.6 }, s2);
      }

      over = R && R.promise > R.J;
      host.querySelector('[data-num]').style.opacity = Z.shown === Z.cur ? 1 : .35;
      host.querySelector('[data-num]').innerHTML =
        cell('gain of the learned policy', R ? fix(R.k, 3) : '&hellip;', BLUE, true) +
        cell('it earns', R ? fix(R.J, 3) : '&hellip;', RED, false) +
        cell('it promised', R ? fix(R.promise, 3) : '&hellip;', BLUE, false) +
        '<div style="text-align:center"><div class="wlabel">the critic</div><div style="margin-top:6px;font:600 14px/16px var(--sans);color:' + (over ? RED : INK) + '">' +
        (R ? (over ? 'promises more than it earns' : 'promises no more than it earns') : '&hellip;') + '</div></div>';
    }
    var dial = IE437.slider(host.querySelector('[data-sl]'), {
      label: 'conservatism &alpha;', min: 0, max: ALS.length - 1, step: 1, value: I0, width: 150,
      fmt: function (i) { return String(ALS[i]); },
      on: function (i) { Z.set(i); draw(); Z.kick(0); }
    });
    draw();
    return {
      reset: function () { Z.set(I0); dial.set(I0, false); draw(); Z.kick(380); },
      leave: Z.stop,
      finish: function () { Z.all(); draw(); }
    };
  }

  /* =====================================================================
     mode "iql": the expectile, read at the state x = 1
     ===================================================================== */
  function iql() {
    var TAUS = [0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.99], LAM = 0.03, X0 = 1, I0 = pick(TAUS, opts.tau, 0);
    var sv = planeShell('IQL on the heater&rsquo;s log'), s1 = sv[0], s2 = sv[1];
    var MP = { l: 56, r: 204, t: 30, b: 34 }, SP = { l: 44, r: 12, t: 30, b: 34 }, VD = [-3.2, -1.3], AD = [-0.7, 0.1];
    var Z = lazy(TAUS.length, function (j) { return L.iql(TAUS[j], LAM, L.RIDGE); }, draw);
    Z.cur = I0;
    var dots = L.near(X0);
    var LEV = [{ v: L.Vgain(L.SHIFT[0], X0), name: 'following the night shift: ', col: GREEN },
      { v: L.Vgain(L.SHIFT[1], X0), name: 'following the day shift: ', col: GREEN },
      { v: L.Vgain(L.KSTAR, X0), name: 'the optimum: ', col: RED, dash: '6 4' }];
    function V1(r) { return r.v[0] + r.v[1] * X0 * X0; }

    function draw() {
      var R = Z.shown >= 0 ? Z.res[Z.shown] : null, n = TAUS.length, m, j, ys, gap, t, w, prev = null, p, yv;
      var yt = [-3, -2.5, -2, -1.5], yf = function (v) { return fix(v, 1); };

      /* ---- the values at the state x = 1 ---- */
      clear(s1);
      m = axes(s1, { w: PW, pad: MP, xdom: AD, ydom: VD, xticks: [-0.6, -0.4, -0.2, 0], yticks: yt, xfmt: function (v) { return v === 0 ? '0' : fix(v, 1); }, yfmt: yf });
      wm(s1, 4, 15, 'the values of the eight logged actions near the state', 'x = 1', { 'font-size': 12.5, 'font-weight': 700, fill: INK, 'fill-opacity': .78 });
      t = txt(s1, PW - 4, 15, 'day shift', { fill: GREEN, 'text-anchor': 'end', 'font-weight': 600 }); w = PW - 4 - len(t, 52);
      E('circle', { cx: w - 9, cy: 11, r: 4.6, fill: GREEN }, s1);
      t = txt(s1, w - 26, 15, 'night shift', { fill: GREEN, 'text-anchor': 'end', 'font-weight': 600 }); w = w - 26 - len(t, 62);
      E('circle', { cx: w - 9, cy: 11, r: 4, fill: '#fff', stroke: GREEN, 'stroke-width': 1.8 }, s1);
      wm(s1, (m.x0 + m.x1) / 2, H - 4, 'logged action', 'u', { 'text-anchor': 'middle' });
      txt(E('g', { transform: 'rotate(-90 14 ' + ((m.y0 + m.y1) / 2) + ')' }, s1), 14, (m.y0 + m.y1) / 2, 'value', { 'text-anchor': 'middle' });
      /* the three true levels, on the right edge; two labels closer than 14 px are moved apart, the lines are not */
      ys = LEV.map(function (l) { return m.Y(l.v) + 4; });
      for (j = 1; j < LEV.length; j++) { gap = ys[j - 1] - ys[j]; if (gap < 14) { ys[j - 1] += (14 - gap) / 2; ys[j] -= (14 - gap) / 2; } }
      LEV.forEach(function (l, q) {
        E('line', { x1: m.x1 - 70, x2: m.x1, y1: m.Y(l.v), y2: m.Y(l.v), stroke: l.col, 'stroke-width': 1.4, 'stroke-dasharray': l.dash || '' }, s1);
        txt(s1, m.x1 + 8, ys[q], l.name + fix(l.v, 2), { fill: l.col });
      });
      if (R) {
        yv = m.Y(V1(R));
        E('line', { x1: m.x0, x2: m.x1, y1: yv, y2: yv, stroke: BLUE, 'stroke-width': 3.2 }, s1);
        wm(s1, m.x0 + 8, yv - 7, 'at this state', 'V', { 'font-size': 12.5, 'font-weight': 700, fill: BLUE, first: true });
        dots.forEach(function (d) {
          var a = { cx: m.X(d.u), cy: m.Y(L.Q(R.w, X0, d.u)), r: d.shift ? 5.4 : 4.8, fill: d.shift ? GREEN : '#fff' };
          if (!d.shift) { a.stroke = GREEN; a['stroke-width'] = 2; }
          E('circle', a, s1);
        });
      }

      /* ---- the strip: V at x = 1 for each expectile, on the same vertical axis ---- */
      clear(s2);
      m = axes(s2, { w: SW, pad: SP, xdom: [0, n], ydom: VD, yticks: yt, yfmt: yf,
        xticks: TAUS.map(function (_, q) { return q + 0.5; }), xfmt: function (v, q) { return String(TAUS[q]); }, xhot: function (v, q) { return q === Z.cur; } });
      wm(s2, 4, 15, 'at each expectile', 'V', { 'font-size': 12.5, 'font-weight': 700, fill: INK, 'fill-opacity': .78, first: true });
      wm(s2, (m.x0 + m.x1) / 2, H - 4, 'expectile', '\\tau', { 'text-anchor': 'middle' });
      LEV.forEach(function (l) { E('line', { x1: m.x0, x2: m.x1, y1: m.Y(l.v), y2: m.Y(l.v), stroke: l.col, 'stroke-width': 1.4, 'stroke-dasharray': l.dash || '' }, s2); });
      for (j = 0; j < n; j++) {
        p = Z.res[j] ? [m.X(j + 0.5), m.Y(V1(Z.res[j]))] : null;
        if (p && prev) E('line', { x1: prev[0], y1: prev[1], x2: p[0], y2: p[1], stroke: BLUE, 'stroke-width': 1.3, 'stroke-opacity': .45 }, s2);
        prev = p;
      }
      for (j = 0; j < n; j++) if (Z.res[j])
        E('circle', { cx: m.X(j + 0.5), cy: m.Y(V1(Z.res[j])), r: j === Z.cur ? 5.5 : 4, fill: j === Z.cur ? BLUE : '#fff', stroke: BLUE, 'stroke-width': 1.5 }, s2);

      host.querySelector('[data-num]').style.opacity = Z.shown === Z.cur ? 1 : .35;
      host.querySelector('[data-num]').innerHTML =
        cell('V at <span style="text-transform:none">x</span> = 1', R ? fix(V1(R), 3) : '&hellip;', BLUE, true) +
        cell('gain of the policy taken out of it', R ? fix(R.k, 3) : '&hellip;', INK, false) +
        cell('it earns', R ? fix(R.J, 3) : '&hellip;', RED, false);
    }
    var dial = IE437.slider(host.querySelector('[data-sl]'), {
      label: 'expectile &tau;', min: 0, max: TAUS.length - 1, step: 1, value: I0, width: 150,
      fmt: function (i) { return String(TAUS[i]); },
      on: function (i) { Z.set(i); draw(); Z.kick(0); }
    });
    draw();
    return {
      reset: function () { Z.set(I0); dial.set(I0, false); draw(); Z.kick(380); },
      leave: Z.stop,
      finish: function () { Z.all(); draw(); }
    };
  }

  /* =====================================================================
     mode "all": one log, every learner. No dial.
     ===================================================================== */
  var OM_ALL = 0.1, AL_ALL = 0.003, TAU_ALL = 0.9, LAM_IQL = 0.03, LAM_ALL = 0.1;
  function sciTex(v) {
    var e = Math.floor(Math.log(Math.abs(v)) / Math.LN10), mm = (v / Math.pow(10, e)).toFixed(1);
    if (Math.abs(+mm) >= 10) { e++; mm = (v / Math.pow(10, e)).toFixed(1); }
    return mm + '\\,\\times\\,10^{' + e + '}';
  }

  /* view "promise": what each critic promised against what its policy earns */
  function allPromise() {
    var W = 1040, HH = 250, A0 = 250, A1 = 790, LO = -1.3, HI = -0.6, AY = 214, RY = [62, 104, 146, 188];
    var ROWS = [
      { name: 'Q-learning on the log', run: function () { var h = L.naive(L.RIDGE, 60).hist, e = h[h.length - 1]; return { p: e.v, e: e.J }; } },
      { name: 'TD3+BC', tex: 'ω = ' + OM_ALL, run: function () { var r = L.td3bc(OM_ALL, L.RIDGE); return { p: L.promiseOf(r.w, r.k), e: r.J }; } },
      { name: 'CQL', tex: '\\alpha = ' + AL_ALL, run: function () { var r = L.cql(AL_ALL, L.RIDGE); return { p: r.promise, e: r.J }; } },
      { name: 'IQL', tex: '\\tau = ' + TAU_ALL, run: function () { var r = L.iql(TAU_ALL, LAM_IQL, L.RIDGE); return { p: r.promise, e: r.J }; } }];
    host.innerHTML = '<div class="wbar"><span class="wt">One log, four learners: promised against earned</span></div>' +
      '<div class="wbody"><div style="display:flex;justify-content:center"><div data-c1></div></div></div>';
    var s = IE437.svg(W, HH);
    host.querySelector('[data-c1]').appendChild(s);
    var Z = lazy(ROWS.length, function (j) { return ROWS[j].run(); }, draw);
    Z.cur = ROWS.length - 1;                              /* the quick ones first, the sixty sweeps last */
    var X = function (v) { return A0 + (v - LO) / (HI - LO) * (A1 - A0); };

    function draw() {
      var Jd = L.J(L.SHIFT[1]), Jo = L.J(L.KSTAR), t, w, v;
      clear(s);
      /* the key */
      E('circle', { cx: 13, cy: 18, r: 5, fill: '#fff', stroke: BLUE, 'stroke-width': 2 }, s);
      t = txt(s, 24, 22, 'promised by the critic', { fill: BLUE, 'font-size': 12.5, 'font-weight': 700 }); w = 24 + len(t, 140) + 18;
      E('circle', { cx: w + 5, cy: 18, r: 5.5, fill: RED }, s);
      txt(s, w + 16, 22, 'earned on the heater', { fill: RED, 'font-size': 12.5, 'font-weight': 700 });
      /* the axis */
      for (v = -1.3; v < -0.55; v += 0.1) {
        E('line', { x1: X(v), x2: X(v), y1: 36, y2: AY, stroke: INK, 'stroke-opacity': .1 }, s);
        E('text', { x: X(v), y: AY + 15, 'text-anchor': 'middle', 'font-size': 10.5, fill: INK, 'fill-opacity': .62, 'font-family': MONO, text: fix(v, 1) }, s);
      }
      E('line', { x1: A0, x2: A1, y1: AY, y2: AY, stroke: INK, 'stroke-opacity': .3 }, s);
      txt(s, (A0 + A1) / 2, HH - 4, 'discounted return, the mean over 24 starts', { 'text-anchor': 'middle' });
      E('line', { x1: X(Jd), x2: X(Jd), y1: 30, y2: AY, stroke: GREEN, 'stroke-width': 1.4 }, s);
      txt(s, X(Jd) - 6, 27, 'day shift ' + fix(Jd, 2), { fill: GREEN, 'font-weight': 600, 'text-anchor': 'end' });
      E('line', { x1: X(Jo), x2: X(Jo), y1: 30, y2: AY, stroke: RED, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, s);
      txt(s, X(Jo) + 6, 27, 'the optimum ' + fix(Jo, 2), { fill: RED, 'font-weight': 600 });

      ROWS.forEach(function (row, j) {
        var y = RY[j], r = Z.res[j], xp, xe, over, pOff, eOff, d;
        if (j) E('line', { x1: 8, x2: W - 8, y1: y - 21, y2: y - 21, stroke: INK, 'stroke-opacity': .07 }, s);
        if (row.tex) wm(s, 8, y + 4, row.name + ',', row.tex, { 'font-size': 13, 'font-weight': 700, fill: INK, mplain: true });
        else txt(s, 8, y + 4, row.name, { 'font-size': 13, 'font-weight': 700, fill: INK });
        if (!r) return;
        over = r.p > r.e; pOff = r.p > HI || r.p < LO; eOff = r.e > HI || r.e < LO; d = r.p - r.e;
        xp = Math.max(A0, Math.min(A1, X(r.p))); xe = Math.max(A0, Math.min(A1, X(r.e)));
        E('line', { x1: xp, x2: xe, y1: y, y2: y, stroke: over ? RED : SLATE, 'stroke-width': over ? 3 : 1.6 }, s);
        /* a value off the axis is an arrow head at that end, named above the link */
        if (eOff) {
          E('path', { d: xe === A0 ? 'M' + (A0 + 11) + ' ' + (y - 6.5) + 'L' + (A0 - 2) + ' ' + y + 'L' + (A0 + 11) + ' ' + (y + 6.5) + 'Z' : 'M' + (A1 - 11) + ' ' + (y - 6.5) + 'L' + (A1 + 2) + ' ' + y + 'L' + (A1 - 11) + ' ' + (y + 6.5) + 'Z', fill: RED }, s);
          txt(s, xe === A0 ? A0 + 18 : A1 - 18, y - 10, 'earned ' + fix(r.e, 0), halo({ fill: RED, 'font-size': 12.5, 'font-weight': 700, 'text-anchor': xe === A0 ? 'start' : 'end' }));
        } else E('circle', { cx: xe, cy: y, r: 5.5, fill: RED }, s);
        if (pOff) {
          E('path', { d: xp === A1 ? 'M' + (A1 - 11) + ' ' + (y - 6.5) + 'L' + (A1 + 2) + ' ' + y + 'L' + (A1 - 11) + ' ' + (y + 6.5) + 'Z' : 'M' + (A0 + 11) + ' ' + (y - 6.5) + 'L' + (A0 - 2) + ' ' + y + 'L' + (A0 + 11) + ' ' + (y + 6.5) + 'Z', fill: '#fff', stroke: BLUE, 'stroke-width': 2, 'stroke-linejoin': 'round' }, s);
          wm(s, xp === A1 ? A1 - 18 : A0 + 18, y - 10, 'promised', Math.abs(r.p) >= 1e4 ? sciTex(r.p) : r.p.toFixed(0), { fill: BLUE, 'font-size': 12.5, 'font-weight': 700, 'text-anchor': xp === A1 ? 'end' : 'start' });
        } else E('circle', { cx: xp, cy: y, r: 5, fill: '#fff', stroke: BLUE, 'stroke-width': 2.2 }, s);
        /* the two values, each on the outer side of its mark */
        if (!pOff) E('text', halo({ x: xp + (over ? 11 : -11), y: y + 4, 'text-anchor': over ? 'start' : 'end', 'font-size': 11.5, 'font-weight': 600, 'font-family': MONO, fill: BLUE, text: fix(r.p, 3) }), s);
        if (!eOff) E('text', halo({ x: xe + (over ? -11 : 11), y: y + 4, 'text-anchor': over ? 'end' : 'start', 'font-size': 11.5, 'font-weight': 600, 'font-family': MONO, fill: RED, text: fix(r.e, 3) }), s);
        txt(s, A1 + 22, y + 4, over ? (d > 1 ? 'promised far too much' : 'promised a little too much') : 'promised a little too little', { fill: over ? RED : INK, 'fill-opacity': over ? 1 : .8, 'font-size': 12.5, 'font-weight': 700 });
      });
    }
    draw();
    return { reset: function () { draw(); Z.kick(380); }, leave: Z.stop, finish: function () { Z.all(); draw(); } };
  }

  /* view "plane": every learned policy as one numbered line, and the table that names them */
  function allPlane() {
    var TW = 348;
    var ROWS = [
      { name: 'behaviour cloning', run: function () { return L.bc(); } },
      { name: 'weighted cloning, <i>&lambda;</i> = ' + LAM_ALL, run: function () { return L.weighted(LAM_ALL, L.RIDGE); } },
      { name: 'TD3+BC, <i>&omega;</i> = ' + OM_ALL, run: function () { return L.td3bc(OM_ALL, L.RIDGE); } },
      { name: 'CQL, <i>&alpha;</i> = ' + AL_ALL, run: function () { return L.cql(AL_ALL, L.RIDGE); } },
      { name: 'IQL, <i>&tau;</i> = ' + TAU_ALL, run: function () { return L.iql(TAU_ALL, LAM_IQL, L.RIDGE); } },
      { name: 'Q-learning on the log', run: function () { var h = L.naive(L.RIDGE, 60).hist; return { k: null, J: h[h.length - 1].J }; } }];
    host.innerHTML = '<div class="wbar"><span class="wt">One log, every learner: the policies</span></div>' +
      '<div class="wbody"><div style="display:flex;gap:16px;justify-content:center;align-items:center"><div data-c1></div><div data-tb style="width:' + TW + 'px"></div></div></div>';
    var s = IE437.svg(PW, H), tb = host.querySelector('[data-tb]');
    host.querySelector('[data-c1]').appendChild(s);
    var Z = lazy(ROWS.length, function (j) { return ROWS[j].run(); }, draw);

    function draw() {
      var ks = [], ends = [], m, j, g, c, slot, q;
      for (j = 0; j < 5; j++) ks.push(Z.res[j] ? Z.res[j].k : null);
      m = plane(s, { plain: true, k: null, lines: ks, rad: function () { return 2.5; } });
      /* the numbers, at the lower end of each line; lines that leave together get their numbers side by side */
      for (j = 0; j < 5; j++) {
        if (ks[j] === null) continue;
        g = seg(m, ks[j]);
        c = g.x2 >= m.x1 - 0.5 ? { x: m.x1 + 13, y: g.y2, edge: 'r' } : { x: g.x2 + 15, y: m.y0 - 9, edge: 'f' };
        slot = 0;
        for (q = 0; q < ends.length; q++) if (ends[q].edge === c.edge && (c.edge === 'r' ? Math.abs(ends[q].y0 - c.y) < 15 : Math.abs(ends[q].x0 - c.x) < 30)) slot++;
        c.x0 = c.x; c.y0 = c.y; c.x += 18 * slot; ends.push(c);
        E('circle', { cx: c.x, cy: c.y, r: 7.5, fill: '#fff', stroke: BLUE, 'stroke-width': 1.5 }, s);
        E('text', { x: c.x, y: c.y + 4, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 700, fill: BLUE, text: j + 1 }, s);
      }

      /* ---- the table ---- */
      var G = 'display:grid;grid-template-columns:26px 1fr 58px 84px;white-space:nowrap;align-items:center;height:19px;font:400 12px/1 var(--sans);color:' + INK;
      var NUM = 'text-align:right;font:500 12px/1 var(--mono);font-variant-numeric:tabular-nums';
      var row = function (mark, name, k, Jv, col) {
        return '<div style="' + G + (col ? ';color:' + col : '') + '"><span>' + mark + '</span><span>' + name + '</span><span style="' + NUM + '">' + k + '</span><span style="' + NUM + '">' + Jv + '</span></div>';
      };
      var badge = function (i) { return '<span style="display:inline-block;width:15px;height:15px;border-radius:50%;border:1.5px solid ' + BLUE + ';background:#fff;color:' + BLUE + ';font:700 10.5px/15px var(--sans);text-align:center">' + i + '</span>'; };
      var sw = function (col, dash, op) { return '<svg width="18" height="8" style="display:block"><line x1="0" x2="18" y1="4" y2="4" stroke="' + col + '" stroke-width="1.6" stroke-opacity="' + op + '" stroke-dasharray="' + dash + '"/></svg>'; };
      var rule = '<div style="border-top:1px solid rgba(22,24,29,.14);margin:4px 0"></div>';
      var h = '<div style="' + G + ';height:16px"><span></span><span class="wlabel">learner</span><span class="wlabel" style="text-align:right">gain</span><span class="wlabel" style="text-align:right">true return</span></div>';
      for (j = 0; j < 5; j++) h += row(badge(j + 1), ROWS[j].name, Z.res[j] ? fix(Z.res[j].k, 3) : '&hellip;', Z.res[j] ? fix(Z.res[j].J, 3) : '&hellip;');
      h += rule;
      h += row(sw(GREEN, '', .6), 'night shift', L.SHIFT[0].toFixed(2), fix(L.J(L.SHIFT[0]), 3), GREEN);
      h += row(sw(GREEN, '', .6), 'day shift', L.SHIFT[1].toFixed(2), fix(L.J(L.SHIFT[1]), 3), GREEN);
      h += row(sw(RED, '5 3', 1), 'the optimum, which no shift ran', L.KSTAR.toFixed(3), fix(L.J(L.KSTAR), 3), RED);
      h += rule;
      h += row('', ROWS[5].name, 'no gain', Z.res[5] ? fix(Z.res[5].J, 0) : '&hellip;');
      tb.innerHTML = h;
    }
    draw();
    return { reset: function () { draw(); Z.kick(380); }, leave: Z.stop, finish: function () { Z.all(); draw(); } };
  }

  return mode === 'naive' ? naive() : mode === 'weighted' ? weighted() : mode === 'td3bc' ? td3bc() : mode === 'cql' ? cql() : mode === 'iql' ? iql()
    : opts.view === 'plane' ? allPlane() : allPromise();
});
