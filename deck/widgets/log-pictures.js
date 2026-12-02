/* ============================================================
   widget: log-pictures                                   (Chapter 12)
   The chapter's own figure family, in the manner of Ch 11's
   plan-pictures: one draw function per mode, every step redrawn from
   scratch, plain figure panels walked with the deck's → key (mode
   "tilt" alone carries a bar, for its one slider). Everything is
   COMPUTED from the shared log and critic (_offlinelog.js on the
   heater of _heater.js), never sketched, so that a picture on a
   concept slide and the demo that follows it show the same curve.

   The colour code is Chapter 11's (docs/agent-notes/figure-colour-code.md):
     green  the data and the operator who collected it: the 240 logged
            transitions, the shifts and their rules, the logged actions
            at a state, the band a generator of the log proposes, the
            pull to a logged action;
     blue   the model and whatever it produces: the critic, the max it
            feeds, every learned policy (the clone, the weighted clone,
            TD3+BC), the actor's action, the tilted policy's mean;
     red    the truth and the gap between model and truth: Q*, Lecture
            9's gain 0.588, "the error", "nothing corrects it".
   The two shifts are told apart without a second colour: the night
   shift (gain 0.15) is a hollow green circle, the day shift (gain
   0.40) a filled one, in every mode.

   mode "plane"   the chapter's OUTCOME figure, zoomed to where the log
                  is (2026-12-02): state x across (−0.65 … 1.3), action
                  u up (−0.6 … 0.3), thin axes through 0. The 240 logged
                  transitions are dots; behind them each shift's own
                  rule is a faint green line, u = −0.15 x and
                  u = −0.40 x, so that the two shifts read as two lines
                  even where the dots pile up near the origin. A policy
                  is a line u = −k x cut at the panel. Every line is
                  named in the margin to the right of the panel, at the
                  height of its right end, the two shifts with their
                  hollow and filled dot; margin labels are pushed apart
                  when they would collide and joined to their line by a
                  thin leader. Lines steeper than 0.46 leave through the
                  bottom edge (Lecture 9's at x = 1.02, TD3+BC's at
                  1.05); their leaders run from that point, and of two
                  such lines the one leaving further right is named
                  higher.  920 × 292 (panel 580 × 232).
                  Variants, by option:
     intro: true    Stepped (1). Step 0 the dots, the two rules and
                    their names, and under the panel "240 logged
                    transitions; no more will arrive". Step 1 Lecture
                    9's optimum u = −0.588 x, red dashed, "Lecture 9's
                    gain 0.588: no shift ran it, and the learner never
                    sees it".
     clone: true    Stepped (0). The log, the clone u = −0.256 x in
                    blue, "the clone: one line through both shifts";
                    the optimum faint red dashed, unnamed.
     filtered: true Stepped (1). Step 0 as clone. Step 1 the night
                    shift's dots at 20% with its rule and name faded,
                    the old clone faint, and the least-squares line
                    through the day shift's transitions alone (gain
                    0.379), "the clone of the better episodes".
     modes: true    Stepped (1). Step 0 the log and a thin vertical
                    guide at x = 1. Step 1 the eight logged actions
                    near x = 1 as green ticks on the guide, and a blue
                    bell drawn sideways along the action axis, centred
                    on the clone's action −0.256, sd 0.13 (its lower
                    tail is cut by the panel): "a one-mode policy puts
                    its mass between the shifts, where nobody acted".
     lines: [{k, label}, …]
                    Stepped (one press per line). The optimum red
                    dashed and the clone faint throughout; each press
                    adds one blue line, named "label, gain k" in the
                    margin.
   mode "slice"   the chapter's FAILURE figure: the fitted value against
                  the action at ONE state, x = 1. Action u across
                  (−2.0 … 1.5: part of the action range; the learner's
                  max runs to −2.5), value up (−7 … 4.5), the same axes
                  in every variant; the axis keeps 14 px clear at each
                  end of the panel so that a ring at u = −2 lies inside
                  it. Green dots: the eight logged actions near x = 1
                  (L.near(1), four per shift), drawn ON the critic's
                  curve. Red dashed: the truth L.qstar(1, u). Blue: the
                  critic. Curves are clipped at the panel.
                  The naive critic is the one after SWEEP = 5 sweeps of
                  Lecture 8's fitted Q iteration with the max over every
                  action (L.naive(L.RIDGE, 60).ws[4]), in every naive
                  variant and in "onestep". Why sweep 5: it is the sweep
                  at which the fit is RIGHT at the dots and WRONG off
                  them, which is the sentence the slide has to show.
                    sweep 5 (ws[4])   at the dots −1.56 … −1.71 (day) and
                                      −1.89 … −1.95 (night) against a truth
                                      of −1.64 … −1.69 and −1.94 … −2.16;
                                      off them 0.08 at u = −1, 1.39 at
                                      −1.5, 2.56 at −2.0, where the truth
                                      is −2.00, −3.61, −6.43
                    sweep 6 (ws[5])   the whole curve has moved: 1.64 …
                                      2.12 at the eight dots, −0.53 at
                                      u = −2, 3.09 at 1.5: the value the
                                      max found is now in the targets
                    sweep 9 (ws[8])   the first build's choice: 0.45 …
                                      0.73 at the dots, a flat shelf of
                                      1.62 to the left; by then the fit
                                      floats above the truth everywhere,
                                      so "right on the data, wrong off
                                      it" could not be seen
                  780 × 300 with the line under the panel (naive,
                  online), 780 × 270 without (fence, pull); panel
                  700 × 216. Variants, by opts.variant:
     "naive"        Stepped (3). Step 0 dots, truth, critic ("the critic
                    after 5 sweeps") and one green label beside the
                    dots, "at the logged actions the fit is right". Step
                    1 the two stretches of the axis with no dot shaded
                    lightly, each "no logged action here: the fit is
                    free". Step 2 the critic's highest point over the
                    drawn axis (its left end, u = −2.0) ringed in blue,
                    "the max picks the highest point of the fit", and a
                    red dashed drop from it to the truth, "the error".
                    Step 3 the sweep-6 critic as a second, thinner
                    dashed blue curve, "one sweep later", the eight dots
                    again on it as faint green rings and a short blue
                    arrow from the sweep-5 dots up to them; under the
                    panel  y = r + γ max_{a'} Q(s',a')  with the max in
                    red, "one sweep later the value at the logged
                    actions has risen too".
     "online"       Stepped (2). Step 0 is naive's step 2 without the
                    shading. Step 1 "online: the policy tries that
                    action": a new green dot on the TRUTH at the ringed
                    action (u = −2.0, value −6.43), "the new sample",
                    the old critic a faint dashed line, and the critic
                    redrawn pulled down through the new dot,
                    new(u) = old(u) − (old(u*) − truth(u*)) ·
                    exp(−(u − u*)² / (2 · 0.45²)); the logged dots are
                    1.5 away and move by 0.02 at most. Step 2 "offline:
                    the action is never tried": the dot a hollow dashed
                    circle, "no sample", the critic back on the old
                    curve with its ring and its error, "nothing corrects
                    it" in red.
     "fence"        Stepped (1). Step 0 is naive's step 2. Step 1 a green
                    band over the logged actions (min u − 0.08 … max u +
                    0.08, that is −0.52 … −0.02), "actions a generator of
                    the log proposes"; the critic outside the band, its
                    ring and the error fade, and the two "no logged action
                    here" labels go (the shading stays); the highest point
                    INSIDE the band is ringed, "the max, taken inside the
                    band only".
     "pull"         Stepped (2). The critic here is TD3+BC's at ω = 0.1
                    (L.td3bc(0.1, L.RIDGE).w); it does not diverge and it
                    too agrees with the truth at the dots. Step 0 dots,
                    truth, this critic, and an open blue ring "the
                    actor's action" on the critic at the clone's action
                    −0.256. Step 1 a blue arrow from the marker along the
                    action axis towards higher critic value, "the
                    critic's slope, weighted by ω". Step 2 the marker at
                    −0.571, the action TD3+BC learns at ω = 0.1, with the
                    blue arrow and against it a green arrow back towards
                    the logged actions, "the pull to the logged action",
                    "where the two balance"; the clone's action stays as
                    a faint dashed ring, and the truth's peak at −0.59 is
                    a red dot inside the marker's ring, named under it.
                    (The green arrow waits for step 2 because at the
                    clone the pull is zero: the clone is where the
                    cloning term is smallest. It grows as the action
                    leaves the logged ones.)
     "cql"          Stepped (2), 780 × 270 (Session 2, 2026-12-02).
                    Conservative Q-learning in actor-critic form with the
                    linear actor (L.cql(α, L.RIDGE)): the critic is
                    pushed down at the policy's action and held up at
                    the logged one; there is no cloning term. Step 0
                    dots, truth, the critic at α = 0, "the critic, no
                    penalty", a blue ring on it at the action its own
                    policy has reached, u = −1.22, "the policy has
                    climbed to here", and the red dashed drop to the
                    truth, "the error". Step 1 that critic a faint
                    dashed curve with its ring faint; the critic at
                    α = 0.003 solid, "the critic, with the penalty", the
                    dots now on it; a blue down-arrow at u = −1.22 ending
                    on the new curve, "pushed down where the policy
                    looks" (the two curves are 13 px apart there, so the
                    arrow starts above the old one); a green label at the
                    dots, "at the logged actions it meets the truth". Step 2 the
                    policy's ring at u = −0.575 on the new critic, "the
                    policy settles here", the truth's peak at −0.59 a
                    red dot inside it, named under it as in "pull".
     "ensemble"     Stepped (1), 780 × 270 (Session 2). Five critics of
                    TD3+BC at ω = 0.1, each fitted on another draw of
                    the 150 random features (L.make({fseed: 100 + s}),
                    s = 1 … 5, made on the first draw of this variant
                    only: five td3bc runs, about 1.4 s in node). Step 0
                    dots (at the members' mean), truth, the five as thin
                    blue curves; a green label at the dots, "the five
                    agree at the logged actions", and a slate label over
                    the left part, "off the log they disagree". Step 1
                    their pointwise minimum as one heavy blue curve, "the
                    minimum of the five"; the five thin curves fade.
   mode "states"  what time adds, row two (slide 1.12b): the new policy
                  reaches states the operator never visited. One state
                  axis, x from −4.9 to 1.5, and three strips of dots over
                  it, each a set of states jittered vertically
                  (IE437.rng(5)). Step 0 the top strip: the 240 logged
                  states in green, "the operator's states", and a pale
                  green band across the panel over the stretch the log
                  covers (its least and greatest x, −0.51 … 1.16), "where
                  the log has rows". Step 1 the middle strip in blue: the
                  states the greedy policy of the naive critic (sweep 5,
                  the slice's) drives the heater to in twelve steps from
                  the 24 evaluation starts, 288 states, all between −4.6
                  and −1.4 (the heater has no wall; the band is where the
                  operator kept it), "the greedy policy of the fitted
                  critic" and in red "no logged row at any of them". Step 2
                  the bottom strip: the same twelve steps under the best
                  gain, 0.588, from the same starts; most states lie in
                  the band and the starts below −0.5 do not, "even the
                  best gain, from the deployment's own starts". Stepped
                  (2).  780 × 232.

   mode "onestep" Lecture 5's chart beside today's slice. Left, "Lecture
                  5: a design x, a surrogate, an optimiser": the toy of
                  Ch 5's surrogate-exploit (the same hidden function, the
                  same fifteen designs, seed 17, the same ridge fit on
                  ReLU knots) in this chapter's three colours, designs
                  green, surrogate blue, truth red dashed, the
                  optimiser's pick ringed at the surrogate's highest
                  point with the error dropped to the truth. Right,
                  "today: an action, a critic, the max": the slice at
                  naive's step 2 (sweep 5), its ring at the other end:
                  the two panels are mirror images. Step 1 one row of
                  three pairs under the panels: design x ↔ action a,
                  surrogate ↔ critic Q, optimiser ↔ the max in the
                  target. Stepped (1).  980 × 292 (two panels 440 × 200).
   mode "tilt"    the operator's actions at x = 1, tilted by the
                  advantage. NOT stepped: a bar with one slider,
                  "temperature λ" over 3, 1, 0.5, 0.3, 0.2, 0.1, 0.05
                  (opts.lam sets the start, default 1), and one number,
                  "share on the day shift's actions". Action u across
                  (−0.7 … 0.1); each of the eight logged actions near
                  x = 1 is a green stem at its u (hollow head night
                  shift, filled head day shift) whose height is its
                  share of the tilted policy (the vertical axis, 0 to
                  65%), exp(A/λ) normalised over the eight, A = Q − V
                  from the critic of the two shifts (L.sarsa(L.RIDGE),
                  A = Q(1, u) − (v0 + v1)). A dashed green level at one
                  eighth is the operator as logged; a blue triangle on
                  the axis is the tilted policy's mean action; a thin
                  red dashed line is the best action −0.588, which
                  nobody took. The formula π*(a|s) ∝ π_β(a|s) e^{A/λ}
                  is NOT drawn here: the slide prints it as a labelled
                  block above the widget (2026-12-02). finish() prints
                  λ = 0.3 (opts.final).  720 × 215 under the bar.
   opts.scale     draws any mode's figure that many times larger on the
                  slide (the viewBox scales the text with it).

   CHECKED IN NODE (2026-12-02, the log of _offlinelog.js, seed 11):
     the clone's gain 0.256; the day shift's own least-squares gain
     0.379 (the night shift's 0.135);
     the truth at x = 1 peaks at u = −0.59, value −1.588;
     the naive critic after sweep 5 (ws[4]), and after sweep 6 (ws[5]):
     the table above; its highest point over −2.0 … 1.5 is the left
     end, value 2.558, the truth there −6.430, an error of 8.99 (over
     the learner's whole range the max is 3.58 at u = −2.5, the truth
     there −10.42); highest point inside the band at its left edge
     u = −0.52, value −1.36 (the truth there −1.60);
     TD3+BC at ω = 0.1: gain 0.571; its critic at x = 1 is −1.63 …
     −1.73 and −1.92 … −2.01 at the dots, −1.87 at the clone's action
     (slope −0.96 per unit of u, so it rises towards more negative u),
     −1.41 at −0.571 and 0.26 at −2.0;
     CQL at α = 0: gain 1.221; its critic at x = 1 is −0.57 at u = −2,
     −0.86 at −1.22, −1.33 at −0.6, −1.48 … −1.54 and −1.62 … −1.64 at
     the dots (the truth: −6.43, −2.56, −1.59, −1.64 … −1.69 and
     −1.94 … −2.16); at α = 0.003: gain 0.575; −2.23 at −2, −1.57 at
     −1.22, −1.55 at −0.6, −1.69 … −1.77 and −1.98 … −2.12 at the dots:
     it meets the truth at the logged actions, and it is still above
     the truth at −2 (−2.2 against −6.4);
     the ensemble at x = 1: the five agree within 0.02 at u = −0.4
     (−1.69 … −1.70) and 0.04 at −0.15 (−2.07 … −2.11); at u = −2 they
     give −1.68 … −2.79, at 1.5 −5.24 … −7.62 (the truth −6.43 and
     −11.07); the minimum is −2.79 at −2 and −7.62 at 1.5;
     the tilt at x = 1: the day shift's share is 59.1% at λ = 3, 75.0%
     at 1, 97.3% at 0.3, 100.0% at 0.05; the mean action −0.31, −0.35,
     −0.42, −0.44;
     the Ch 5 toy: the surrogate's highest point is x = 10, where it
     says 4.31 and the truth is −0.14.
   ============================================================ */
/* shared: _heater, _offlinelog */
IE437.widget('log-pictures', function (host, opts) {
  var E = IE437.el, L = IE437.offlineLog;
  var INK = '#16181D', BLUE = '#2563EB', RED = '#D64545', AMBER = '#D97706', SLATE = '#64748B',
      GREEN = '#16A34A', PANEL = '#F1F1ED', PANEL2 = '#E7E7E1';
  var MODE = opts.mode || 'plane';
  var uid = 'lp' + Math.floor(Math.random() * 1e9);
  var NS = 'http://www.w3.org/2000/svg';
  var TILT = MODE === 'tilt';

  host.innerHTML = (TILT
    ? '<div class="wbar"><span class="wt">The operator&rsquo;s actions, tilted by the advantage</span><span class="wspacer"></span>' +
      '<span data-sl></span><span class="wlabel">share on the day shift&rsquo;s actions</span><span class="wnum" data-n></span></div>'
    : '') +
    '<div class="wbody" style="align-items:center;justify-content:center;padding:10px 12px 6px"><div data-c></div></div>';
  var mount = host.querySelector('[data-c]');

  var SCALE = +opts.scale || 1;   /* draws the figure larger on a slide that has the room; the viewBox keeps the text in proportion */
  var clipN = 0;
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
  /* three kinds of label: lab, plain words in the deck's sans; mth, a quantity in the KaTeX faces
     (1.25 times the size, as md/_SCHEMA.md §5 asks); mix, a sentence with a symbol in it, the words
     through \text{..} at the size given and the symbols a fifth larger. Unlike plan-pictures' tx, nothing is routed by its
     characters: "TD3+BC" and "x = 1" are words here. */
  function lab(g, x, y, str, a) { var at = { x: x, y: y, 'font-size': 12, fill: INK, text: str }; for (var q in a || {}) at[q] = a[q]; return E('text', at, g); }
  function mth(g, x, y, tex, a) { var m = { 'font-size': 12 }; for (var q in a || {}) m[q] = a[q]; m['font-size'] = Math.round(parseFloat(m['font-size']) * 1.25 * 10) / 10; return IE437.math(g, x, y, tex, m); }
  function mix(g, x, y, tex, a) {
    var m = { 'font-size': 12 }; for (var q in a || {}) m[q] = a[q];
    var t = IE437.math(g, x, y, tex, m);
    Array.prototype.forEach.call(t.querySelectorAll('tspan'), function (sp) {   /* the KaTeX faces set small: the symbols a fifth larger than the words */
      if (/KaTeX/.test(sp.getAttribute('font-family') || '')) sp.setAttribute('font-size', Math.round(parseFloat(sp.getAttribute('font-size')) * 1.2 * 10) / 10);
    });
    return t;
  }
  function layer(s, op) { return E('g', op != null ? { opacity: op } : {}, s); }
  function path(g, pts, attrs) {
    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ');
    var at = { d: d, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }; for (var k in attrs || {}) at[k] = attrs[k];
    return E('path', at, g);
  }
  /* a group clipped to a rectangle, for curves that leave their panel (IE437.el does not make a clipPath) */
  function clipped(s, x, y, w, h, op) {
    var id = uid + 'c' + (clipN++), c = document.createElementNS(NS, 'clipPath');
    c.setAttribute('id', id); E('rect', { x: x, y: y, width: w, height: h }, c); s.querySelector('defs').appendChild(c);
    var at = { 'clip-path': 'url(#' + id + ')' }; if (op != null) at.opacity = op;
    return E('g', at, s);
  }
  /* a logged transition or action: hollow for the night shift, filled for the day shift */
  function dot(g, cx, cy, shift, r, op) {
    var at = shift ? { cx: cx, cy: cy, r: r, fill: GREEN, stroke: '#fff', 'stroke-width': .8 }
                   : { cx: cx, cy: cy, r: r - .5, fill: '#fff', stroke: GREEN, 'stroke-width': 1.5 };
    if (op != null) at.opacity = op;
    return E('circle', at, g);
  }

  /* ============================================================ plane ============================================================ */
  var KC = L.bc().k, KS = L.KSTAR;
  function dayGain() { var a = 0, b = 0; L.D.forEach(function (d) { if (d.shift === 1) { a += d.x * d.u; b += d.x * d.x; } }); return -a / b; }
  var LINES = Array.isArray(opts.lines) ? opts.lines : null;
  var PVAR = opts.intro ? 'intro' : opts.filtered ? 'filtered' : opts.modes ? 'modes' : LINES ? 'lines' : 'clone';
  function drawPlane(k) {
    var W = 920, H = 292, s = svg(W, H), g = layer(s);
    var px = 54, pw = 580, py = 12, ph = 232, XL = -0.65, XR = 1.3, UB = -0.6, UT = 0.3;   /* zoomed to where the log is */
    function X(x) { return px + (x - XL) / (XR - XL) * pw; }
    function Y(u) { return py + (UT - u) / (UT - UB) * ph; }
    E('rect', { x: px, y: py, width: pw, height: ph, fill: PANEL, stroke: PANEL2 }, g);
    E('line', { x1: px, x2: px + pw, y1: Y(0), y2: Y(0), stroke: INK, 'stroke-opacity': .22 }, g);
    E('line', { x1: X(0), x2: X(0), y1: py, y2: py + ph, stroke: INK, 'stroke-opacity': .22 }, g);
    [-0.5, 0, 0.5, 1].forEach(function (v) { lab(g, X(v), py + ph + 15, v === 0 ? '0' : v === 1 ? '1' : (v < 0 ? '−' : '') + '0.5', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE }); });
    [-0.4, -0.2, 0, 0.2].forEach(function (v) { lab(g, px - 7, Y(v) + 3.5, v === 0 ? '0' : (v < 0 ? '−' : '') + Math.abs(v).toFixed(1), { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE }); });
    mix(g, X(0.25), py + ph + 15, '\\text{state }x', { 'text-anchor': 'middle', 'font-size': 11.5, fill: SLATE });
    mix(g, X(0) + 7, py + 15, '\\text{action }u', { 'font-size': 11.5, fill: SLATE });

    /* a policy u = −k x, cut at the panel; returns its right end, which is on the bottom edge when the line leaves there */
    function pline(gp, kk, at) {
      var xl = XL, xr = XR, bottom = false;
      if (kk > 0) { if (-kk * xl > UT) xl = -UT / kk; if (-kk * xr < UB) { xr = -UB / kk; bottom = true; } }
      var a = { x1: X(xl), y1: Y(-kk * xl), x2: X(xr), y2: Y(-kk * xr), 'stroke-linecap': 'round' }; for (var q in at) a[q] = at[q];
      E('line', a, gp); return { x: X(xr), y: Y(-kk * xr), bottom: bottom };
    }
    /* the margin: each label wants the height of its line's right end; labels that would collide are pushed apart.
       Of two lines that leave through the bottom edge, the one leaving further right is named higher, so the leaders do not cross. */
    var M = [];
    function margin(end, lines, c, o) { M.push({ end: end, y: end.y + 4, lines: lines, c: c, o: o || {} }); }
    function setMargin() {
      var i, it, h = function (m) { return m.lines.length * 15 + 2; };
      M.sort(function (a, b) { return (a.y - b.y) || (b.end.x - a.end.x); });
      for (it = 0; it < 60; it++) for (i = 1; i < M.length; i++) {
        var over = M[i - 1].y + h(M[i - 1]) - M[i].y;
        if (over > 0) { M[i - 1].y -= over / 2; M[i].y += over / 2; }
      }
      M.forEach(function (m) {
        var gm = layer(s, m.o.op), x = px + pw + 22, tx0 = m.o.shift != null ? x + 11 : x;
        var sx = m.end.bottom ? m.end.x + 1 : m.end.x + 2, sy = m.end.bottom ? m.end.y + 2 : m.end.y;
        E('path', { d: 'M' + sx.toFixed(1) + ' ' + sy.toFixed(1) + ' L' + (x - 5) + ' ' + (m.y - 4).toFixed(1), fill: 'none', stroke: m.c, 'stroke-width': 1, 'stroke-opacity': .6 }, gm);
        if (m.o.shift != null) dot(gm, x + 4, m.y - 4, m.o.shift, 3.6);
        m.lines.forEach(function (str, j) { lab(gm, tx0, m.y + j * 15, str, { 'font-size': 12, fill: m.c, 'font-weight': j === 0 && !m.o.plain ? 600 : 400 }); });
      });
    }

    /* the log: each shift's own rule as a faint line behind its dots, named at the line's right end */
    var fadeNight = PVAR === 'filtered' && k >= 1;
    var gr = layer(s), gd = layer(s), e;
    e = pline(gr, L.SHIFT[0], { stroke: GREEN, 'stroke-width': 1.4, 'stroke-opacity': fadeNight ? .15 : .4 });
    margin(e, ['night shift, gain ' + L.SHIFT[0].toFixed(2)], GREEN, { shift: 0, op: fadeNight ? .35 : null });
    e = pline(gr, L.SHIFT[1], { stroke: GREEN, 'stroke-width': 1.4, 'stroke-opacity': .4 });
    margin(e, ['day shift, gain ' + L.SHIFT[1].toFixed(2)], GREEN, { shift: 1 });
    L.D.forEach(function (d) { if (d.shift === 0) dot(gd, X(d.x), Y(d.u), 0, 3.2, fadeNight ? .2 : null); });
    L.D.forEach(function (d) { if (d.shift === 1) dot(gd, X(d.x), Y(d.u), 1, 3.2); });

    var gp = layer(s);
    if (PVAR === 'intro') {
      lab(g, px + pw / 2, H - 8, L.N + ' logged transitions; no more will arrive', { 'text-anchor': 'middle', 'font-size': 12.5, fill: GREEN, 'font-weight': 600 });
      if (k >= 1) {
        e = pline(gp, KS, { stroke: RED, 'stroke-width': 2, 'stroke-dasharray': '7 5' });
        margin(e, ['the best gain, ' + KS.toFixed(3) + ': no shift ran it,', 'and the learner never sees it'], RED);
      }
    }
    if (PVAR === 'clone' || PVAR === 'filtered') {
      pline(gp, KS, { stroke: RED, 'stroke-width': 1.4, 'stroke-dasharray': '7 5', 'stroke-opacity': .4 });
      if (k === 0) {
        e = pline(gp, KC, { stroke: BLUE, 'stroke-width': 2.6 });
        margin(e, ['the clone: one line through both shifts'], BLUE);
      } else {
        pline(gp, KC, { stroke: BLUE, 'stroke-width': 1.6, 'stroke-opacity': .28 });
        e = pline(gp, dayGain(), { stroke: BLUE, 'stroke-width': 2.6 });
        margin(e, ['the clone of the better episodes'], BLUE);
      }
    }
    if (PVAR === 'modes') {
      var gx = X(1), mu = -KC, sd = 0.13, amp = 66, bp = [], u;
      E('line', { x1: gx, x2: gx, y1: py, y2: py + ph, stroke: INK, 'stroke-opacity': .45, 'stroke-width': 1, 'stroke-dasharray': '4 3' }, gp);
      mix(gp, gx - 6, py + 15, '\\text{the state }x = 1', { 'text-anchor': 'end', 'font-size': 11.5, fill: SLATE });
      if (k >= 1) {
        var gb = clipped(s, px, py, pw, ph);
        for (u = mu - 3.2 * sd; u <= mu + 3.2 * sd + 1e-9; u += sd / 12) bp.push([gx + amp * Math.exp(-0.5 * Math.pow((u - mu) / sd, 2)), Y(u)]);
        var d = bp.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ');
        E('path', { d: d + ' L' + gx + ' ' + bp[bp.length - 1][1].toFixed(1) + ' L' + gx + ' ' + bp[0][1].toFixed(1) + 'Z', fill: BLUE, 'fill-opacity': .14, stroke: 'none' }, gb);
        E('path', { d: d, fill: 'none', stroke: BLUE, 'stroke-width': 2.2, 'stroke-linejoin': 'round' }, gb);
        L.near(1).forEach(function (a) { E('line', { x1: gx - 12, x2: gx - 1, y1: Y(a.u), y2: Y(a.u), stroke: GREEN, 'stroke-width': 2.4 }, gp); });
        margin({ x: gx + amp, y: Y(mu) }, ['a one-mode policy puts its mass', 'between the shifts, where nobody acted'], BLUE);
      }
    }
    if (PVAR === 'lines') {
      e = pline(gp, KS, { stroke: RED, 'stroke-width': 2, 'stroke-dasharray': '7 5' });
      margin(e, ['the best gain, ' + KS.toFixed(3)], RED);
      e = pline(gp, KC, { stroke: BLUE, 'stroke-width': 1.6, 'stroke-opacity': .35 });
      margin(e, ['the clone, gain ' + KC.toFixed(3)], BLUE, { op: .6, plain: true });
      LINES.slice(0, k).forEach(function (ln) {
        var kk = +ln.k, en = pline(gp, kk, { stroke: BLUE, 'stroke-width': 2.6 });
        margin(en, [(ln.label || 'gain') + (ln.label ? ', gain ' : ' ') + kk.toFixed(3)], BLUE);
      });
    }
    setMargin();
  }

  /* ============================================================ slice ============================================================ */
  var XS = 1, UL = -2.0, UR = 1.5, VLO = -7, VHI = 4.5, SWEEP = 5, PADX = 14, CQLA = 0.003;
  var NEAR = null, ULO, UHI, cache = {};
  function near() {
    if (!NEAR) { NEAR = L.near(XS); ULO = Infinity; UHI = -Infinity; NEAR.forEach(function (d) { if (d.u < ULO) ULO = d.u; if (d.u > UHI) UHI = d.u; }); ULO -= 0.08; UHI += 0.08; }
    return NEAR;
  }
  function truth(u) { return L.qstar(XS, u); }
  /* a critic along the action axis at x = 1, its highest point over the drawn axis and inside the band:
     "naive" is the fit after SWEEP sweeps, "next" the fit one sweep later, "td" TD3+BC's critic,
     "cql0" and "cql1" the conservative critic without its penalty and with it (α = 0 and α = CQLA) */
  function critic(kind) {
    if (cache[kind]) return cache[kind];
    near();
    var w = kind === 'td' ? L.td3bc(0.1, L.RIDGE).w : kind === 'cql0' ? L.cql(0, L.RIDGE).w : kind === 'cql1' ? L.cql(CQLA, L.RIDGE).w
          : L.naive(L.RIDGE, 60).ws[SWEEP - 1 + (kind === 'next' ? 1 : 0)];
    function f(u) { return L.Q(w, XS, u); }
    var i, n = Math.round((UR - UL) / 0.02), u, q, peak = null, inb = null;
    for (i = 0; i <= n; i++) { u = UL + i * 0.02; q = f(u); if (!peak || q > peak[1]) peak = [u, q]; }
    for (u = ULO; u <= UHI + 1e-9; u += 0.005) { q = f(u); if (!inb || q > inb[1]) inb = [u, q]; }
    return (cache[kind] = { f: f, peak: peak, inband: inb });
  }
  /* the action axis keeps PADX px clear at each end of the panel, so that a ring at u = −2 lies inside it */
  /* the ensemble: five critics of TD3+BC at ω = 0.1, each on another draw of the random features
     (L.make({fseed})); five td3bc runs, so they are made on the first draw of that variant only */
  function members() {
    if (cache.mem) return cache.mem;
    var out = [], sidx;
    for (sidx = 1; sidx <= 5; sidx++) (function (M) { var w = M.td3bc(0.1, M.RIDGE).w; out.push(function (u) { return M.Q(w, XS, u); }); })(L.make({ fseed: 100 + sidx }));
    return (cache.mem = out);
  }
  function geo(x0, y0, w, h) {
    return { x0: x0, y0: y0, w: w, h: h,
      X: function (u) { return x0 + PADX + (u - UL) / (UR - UL) * (w - 2 * PADX); },
      Y: function (v) { return y0 + (VHI - v) / (VHI - VLO) * h; } };
  }
  /* the panel, the shading under everything, the axes */
  function sliceBase(s, G, o) {
    var g = layer(s), X = G.X, Y = G.Y;
    E('rect', { x: G.x0, y: G.y0, width: G.w, height: G.h, fill: PANEL, stroke: PANEL2 }, g);
    if (o.shade) {
      E('rect', { x: G.x0, y: G.y0, width: X(ULO) - G.x0, height: G.h, fill: INK, 'fill-opacity': .06 }, g);
      E('rect', { x: X(UHI), y: G.y0, width: G.x0 + G.w - X(UHI), height: G.h, fill: INK, 'fill-opacity': .06 }, g);
    }
    if (o.band) E('rect', { x: X(ULO), y: G.y0, width: X(UHI) - X(ULO), height: G.h, fill: GREEN, 'fill-opacity': .14 }, g);
    E('line', { x1: G.x0, x2: G.x0 + G.w, y1: Y(0), y2: Y(0), stroke: INK, 'stroke-opacity': .16 }, g);
    [-2, -1, 0, 1].forEach(function (v) {
      E('line', { x1: X(v), x2: X(v), y1: G.y0 + G.h, y2: G.y0 + G.h + 4, stroke: INK, 'stroke-opacity': .35 }, g);
      lab(g, X(v), G.y0 + G.h + 16, (v < 0 ? '−' : '') + Math.abs(v), { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
    });
    [-6, -4, -2, 0, 2, 4].forEach(function (v) { lab(g, G.x0 - 7, Y(v) + 3.5, (v < 0 ? '−' : '') + Math.abs(v), { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE }); });
    mix(g, G.x0 + G.w / 2, G.y0 + G.h + (o.compact ? 31 : 32), '\\text{action }u\\text{ at the state }x = 1', { 'text-anchor': 'middle', 'font-size': 11.5, fill: SLATE });
    lab(g, G.x0 - 34, G.y0 + G.h / 2, 'value', { 'text-anchor': 'middle', 'font-size': 11.5, fill: SLATE, transform: 'rotate(-90 ' + (G.x0 - 34) + ' ' + (G.y0 + G.h / 2) + ')' });
    return g;
  }
  function curve(gc, G, f, at, from, to) {
    var pts = [], u, a = from == null ? UL : from, b = to == null ? UR : to, n = Math.max(2, Math.round((b - a) / 0.02)), i;
    for (i = 0; i <= n; i++) { u = a + (b - a) * i / n; pts.push([G.X(u), G.Y(Math.max(VLO - 3, Math.min(VHI + 3, f(u))))]); }
    return path(gc, pts, at);
  }
  function truthCurve(gc, G) { return curve(gc, G, truth, { stroke: RED, 'stroke-width': 1.9, 'stroke-dasharray': '6 4' }); }
  function dots(g, G, f, r) { near().forEach(function (d) { dot(g, G.X(d.u), G.Y(f(d.u)), d.shift, r || 4.2); }); }
  function key(g, x, y) {
    lab(g, x, y, 'the logged actions', { 'font-size': 11.5, fill: GREEN, 'font-weight': 600 });
    dot(g, x + 5, y + 11.5, 0, 4.2); lab(g, x + 15, y + 15.5, 'night shift', { 'font-size': 11, fill: GREEN });
    dot(g, x + 5, y + 26.5, 1, 4.2); lab(g, x + 15, y + 30.5, 'day shift', { 'font-size': 11, fill: GREEN });
  }
  function ring(g, G, p, op) { return E('circle', { cx: G.X(p[0]), cy: G.Y(p[1]), r: 6.5, fill: 'none', stroke: BLUE, 'stroke-width': 2.2, opacity: op == null ? 1 : op }, g); }
  /* the error: a red dashed drop from the ringed point to the truth under it */
  function gap(g, G, p, foot) {
    var x = G.X(p[0]), yt = G.Y(truth(p[0]));
    E('line', { x1: x, x2: x, y1: G.Y(p[1]) + 8, y2: yt - (foot === false ? 7 : 4), stroke: RED, 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }, g);
    if (foot !== false) E('circle', { cx: x, cy: yt, r: 3, fill: RED }, g);
  }
  function twoLines(g, x, y, a, b, at) { var m = { 'text-anchor': 'middle', 'font-size': 11.5, fill: SLATE }; for (var q in at || {}) m[q] = at[q]; lab(g, x, y, a, m); lab(g, x, y + 15, b, m); }

  var VAR = opts.variant || 'naive';
  function drawSlice(k) {
    var ROW = VAR === 'naive' || VAR === 'online';
    var W = 780, H = ROW ? 300 : 270, s = svg(W, H), G = geo(62, 12, 700, 216), X = G.X, Y = G.Y;
    var C = VAR === 'ensemble' ? null : critic(VAR === 'pull' ? 'td' : VAR === 'cql' ? 'cql0' : 'naive'), P = C && C.peak;
    var shade = (VAR === 'naive' && k >= 1) || VAR === 'fence';
    var g = sliceBase(s, G, { shade: shade, band: VAR === 'fence' && k >= 1 });
    var gc = clipped(s, G.x0, G.y0, G.w, G.h), ga = layer(s);
    var solid = { stroke: BLUE, 'stroke-width': 2.5 };
    truthCurve(gc, G);
    lab(ga, X(-0.5), Y(-5.78), 'the truth (the learner never sees it)', { 'text-anchor': 'middle', 'font-size': 11.5, fill: RED });

    function peakNote(gp) {
      ring(gp, G, P);
      lab(gp, X(P[0]) + 14, Y(3.55), 'the max picks the highest point of the fit', { 'font-size': 12, fill: BLUE, 'font-weight': 600 });
    }
    function errNote(gp, foot) {
      gap(gp, G, P, foot);
      lab(gp, X(P[0]) + 8, Y(-3.4), 'the error', { 'font-size': 12, fill: RED, 'font-weight': 600 });
    }
    function freeNotes(gp) {
      twoLines(gp, X(-1.03), Y(2.58), 'no logged action here:', 'the fit is free');
      twoLines(gp, X(0.83), Y(1.09), 'no logged action here:', 'the fit is free');
    }
    function criticName(gp) { lab(gp, X(0.46), Y(-2.85), 'the critic after ' + SWEEP + ' sweeps', { 'font-size': 11.5, fill: BLUE, 'font-weight': 600 }); }
    function rightNote(gp) { lab(gp, X(UHI) + 1, Y(-1.14), 'at the logged actions the fit is right', { 'font-size': 11.5, fill: GREEN, 'font-weight': 600 }); }

    if (VAR === 'naive') {
      curve(gc, G, C.f, solid);
      if (k >= 3) {
        /* one sweep later: the value the max found is in the targets, and the fit has risen at the logged actions too */
        var C2 = critic('next'), ax = X(-0.30);
        curve(gc, G, C2.f, { stroke: BLUE, 'stroke-width': 1.7, 'stroke-dasharray': '7 4' });
        near().forEach(function (d) { E('circle', { cx: X(d.u), cy: Y(C2.f(d.u)), r: 4, fill: 'none', stroke: GREEN, 'stroke-width': 1.4, 'stroke-opacity': .6 }, ga); });
        arrow(ga, ax, Y(C.f(-0.30)) - 10, ax, Y(C2.f(-0.30)) + 9, BLUE, { 'stroke-width': 2 });
        lab(ga, X(-1.9), Y(-1.6), 'one sweep later', { 'font-size': 11.5, fill: BLUE, 'font-weight': 600 });
      }
      dots(ga, G, C.f); key(ga, X(0.99), Y(-4.34));
      criticName(ga); rightNote(ga);
      if (k >= 1) freeNotes(ga);
      if (k >= 2) { peakNote(ga); errNote(ga); }
      if (k >= 3) {
        mth(ga, W / 2 - 112, H - 9, "y = r + γ\\,\\red{\\max_{a'} Q(s',a')}", { 'text-anchor': 'end', 'font-size': 13 });
        lab(ga, W / 2 - 92, H - 9, 'one sweep later the value at the logged actions has risen too', { 'font-size': 12.5, fill: RED, 'font-weight': 600 });
      }
    }
    if (VAR === 'online') {
      var drop = P[1] - truth(P[0]), xt = X(P[0]), yt = Y(truth(P[0]));
      var pulled = function (u) { return C.f(u) - drop * Math.exp(-Math.pow(u - P[0], 2) / (2 * 0.45 * 0.45)); };
      criticName(ga); rightNote(ga); key(ga, X(0.99), Y(-4.34));
      if (k === 1) {
        curve(gc, G, C.f, { stroke: BLUE, 'stroke-width': 1.6, 'stroke-dasharray': '5 4', 'stroke-opacity': .4 });
        curve(gc, G, pulled, solid);
        dots(ga, G, C.f); ring(ga, G, P, .35);
        lab(ga, X(P[0]) + 14, Y(3.55), 'the max picks the highest point of the fit', { 'font-size': 12, fill: BLUE, 'font-weight': 600, opacity: .35 });
        E('circle', { cx: xt, cy: yt, r: 9, fill: GREEN, 'fill-opacity': .18 }, ga);
        E('circle', { cx: xt, cy: yt, r: 4.8, fill: GREEN, stroke: '#fff', 'stroke-width': .9 }, ga);
        E('line', { x1: xt + 3, y1: yt - 10, x2: xt + 9, y2: Y(-3.0) + 5, stroke: GREEN, 'stroke-width': 1, 'stroke-opacity': .7 }, ga);
        lab(ga, xt + 10, Y(-3.0), 'the new sample', { 'font-size': 11.5, fill: GREEN, 'font-weight': 600 });
        lab(ga, W / 2, H - 9, 'online: the policy tries that action', { 'text-anchor': 'middle', 'font-size': 13, fill: INK, 'font-weight': 600 });
      } else {
        curve(gc, G, C.f, solid); dots(ga, G, C.f); peakNote(ga); errNote(ga, k === 2 ? false : null);
        if (k === 2) {
          E('circle', { cx: xt, cy: yt, r: 5.5, fill: '#fff', 'fill-opacity': .6, stroke: GREEN, 'stroke-width': 1.5, 'stroke-dasharray': '3 2.4' }, ga);
          lab(ga, xt + 16, yt + 7, 'no sample', { 'font-size': 11.5, fill: GREEN });
          lab(ga, W / 2 - 6, H - 9, 'offline: the action is never tried', { 'text-anchor': 'end', 'font-size': 13, fill: INK, 'font-weight': 600 });
          lab(ga, W / 2 + 12, H - 9, 'nothing corrects it', { 'font-size': 13, fill: RED, 'font-weight': 600 });
        }
      }
    }
    if (VAR === 'fence') {
      key(ga, X(0.99), Y(-4.34)); criticName(ga); rightNote(ga);
      if (k === 0) { curve(gc, G, C.f, solid); dots(ga, G, C.f); freeNotes(ga); peakNote(ga); errNote(ga); }
      else {
        curve(gc, G, C.f, { stroke: BLUE, 'stroke-width': 2.5, 'stroke-opacity': .25 });
        curve(gc, G, C.f, solid, ULO, UHI);
        var gf = layer(s, .28); peakNote(gf); errNote(gf);
        dots(ga, G, C.f);
        var bx = X(C.inband[0]), by = Y(C.inband[1]);
        lab(ga, X(ULO) + 5, Y(3.55), 'actions a generator of the log proposes', { 'font-size': 12, fill: GREEN, 'font-weight': 600 });
        ring(ga, G, C.inband);
        E('line', { x1: bx + 3, y1: by - 8, x2: bx + 12, y2: Y(0.45) + 5, stroke: BLUE, 'stroke-width': 1, 'stroke-opacity': .7 }, ga);
        lab(ga, bx + 14, Y(0.45), 'the max, taken inside the band only', { 'font-size': 12, fill: BLUE, 'font-weight': 600 });
      }
    }
    if (VAR === 'pull') {
      curve(gc, G, C.f, solid); dots(ga, G, C.f); key(ga, X(0.99), Y(3.55));
      lab(ga, X(1.46), Y(-2.85), 'the critic TD3+BC learns', { 'text-anchor': 'end', 'font-size': 11.5, fill: BLUE, 'font-weight': 600 });
      var KT = L.td3bc(0.1, L.RIDGE).k, u0 = -KC * XS, u1 = -KT * XS, um = k >= 2 ? u1 : u0;
      var mx = X(um), my = Y(C.f(um)), row = Y(1.0), AL = 78;
      if (k >= 2) E('circle', { cx: X(u0), cy: Y(C.f(u0)), r: 7, fill: 'none', stroke: BLUE, 'stroke-width': 1.4, 'stroke-opacity': .45, 'stroke-dasharray': '3 2.4' }, ga);
      E('line', { x1: mx, x2: mx, y1: my - 8, y2: k >= 1 ? row : Y(-0.2), stroke: BLUE, 'stroke-width': 1.1, 'stroke-opacity': .7 }, ga);
      E('circle', { cx: mx, cy: my, r: 7, fill: 'none', stroke: BLUE, 'stroke-width': 2.4 }, ga);   /* an open ring: the dots and the truth's peak stay visible inside it */
      lab(ga, mx + 8, Y(-0.72), 'the actor’s action', { 'font-size': 12, fill: BLUE, 'font-weight': 600 });
      if (k >= 1) {
        arrow(ga, mx, row, mx - AL, row, BLUE, { 'stroke-width': 2.6 });
        mix(ga, mx - 7, Y(2.0), '\\text{the critic’s slope, weighted by }ω', { 'text-anchor': 'end', 'font-size': 12, fill: BLUE, 'font-weight': 600 });
      }
      if (k >= 2) {
        arrow(ga, mx, row, mx + AL, row, GREEN, { 'stroke-width': 2.6 });
        lab(ga, mx + 7, Y(2.0), 'the pull to the logged action', { 'font-size': 12, fill: GREEN, 'font-weight': 600 });
        lab(ga, mx, Y(3.2), 'where the two balance', { 'text-anchor': 'middle', 'font-size': 12.5, fill: INK, 'font-weight': 600 });
        var tu = -0.59, tx0 = X(tu), ty0 = Y(truth(tu));
        E('line', { x1: tx0, x2: tx0, y1: ty0 + 11, y2: Y(-3.0), stroke: RED, 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }, ga);
        E('circle', { cx: tx0, cy: ty0, r: 3, fill: RED, stroke: '#fff', 'stroke-width': .8 }, ga);
        lab(ga, tx0, Y(-3.75), 'the truth’s peak, −0.59', { 'text-anchor': 'middle', 'font-size': 11.5, fill: RED });
      }
    }
    if (VAR === 'cql') {
      var C1 = critic('cql1'), ua = -L.cql(0, L.RIDGE).k * XS, ub = -L.cql(CQLA, L.RIDGE).k * XS;
      var pa = [ua, C.f(ua)], xa = X(ua), ya = Y(pa[1]);
      key(ga, X(0.99), Y(3.55));
      if (k === 0) {
        curve(gc, G, C.f, solid); dots(ga, G, C.f);
        lab(ga, X(1.46), Y(-2.3), 'the critic, no penalty', { 'text-anchor': 'end', 'font-size': 11.5, fill: BLUE, 'font-weight': 600 });
        ring(ga, G, pa); gap(ga, G, pa);
        E('line', { x1: xa, x2: xa, y1: ya - 8, y2: ya - 23, stroke: BLUE, 'stroke-width': 1.1, 'stroke-opacity': .7 }, ga);
        lab(ga, xa, ya - 28, 'the policy has climbed to here', { 'text-anchor': 'middle', 'font-size': 12, fill: BLUE, 'font-weight': 600 });
        lab(ga, xa - 8, ya + 23, 'the error', { 'text-anchor': 'end', 'font-size': 12, fill: RED, 'font-weight': 600 });
      } else {
        curve(gc, G, C.f, { stroke: BLUE, 'stroke-width': 1.6, 'stroke-dasharray': '5 4', 'stroke-opacity': .45 });
        curve(gc, G, C1.f, solid); dots(ga, G, C1.f);
        lab(ga, X(1.46), Y(-2.3), 'the critic, no penalty', { 'text-anchor': 'end', 'font-size': 11.5, fill: BLUE, 'font-weight': 600, opacity: .45 });
        ring(ga, G, pa, .35);
        arrow(ga, xa, ya - 27, xa, Y(C1.f(ua)) - 2, BLUE, { 'stroke-width': 2.2 });
        lab(ga, xa, ya - 34, 'pushed down where the policy looks', { 'text-anchor': 'middle', 'font-size': 12, fill: BLUE, 'font-weight': 600 });
        lab(ga, X(UHI) + 1, Y(-1.14), 'at the logged actions it meets the truth', { 'font-size': 11.5, fill: GREEN, 'font-weight': 600 });
        lab(ga, X(0.2), Y(-4.77), 'the critic, with the penalty', { 'text-anchor': 'end', 'font-size': 11.5, fill: BLUE, 'font-weight': 600 });
        if (k >= 2) {
          var pb = [ub, C1.f(ub)], xb = X(ub), yb = Y(pb[1]), tq = -0.59, tqx = X(tq), tqy = Y(truth(tq));
          ring(ga, G, pb);
          E('line', { x1: xb, x2: xb, y1: yb - 8, y2: Y(1.75) + 5, stroke: BLUE, 'stroke-width': 1.1, 'stroke-opacity': .7 }, ga);
          lab(ga, xb, Y(1.75), 'the policy settles here', { 'text-anchor': 'middle', 'font-size': 12, fill: BLUE, 'font-weight': 600 });
          E('line', { x1: tqx, x2: tqx, y1: tqy + 11, y2: Y(-3.0), stroke: RED, 'stroke-width': 1.2, 'stroke-dasharray': '3 3' }, ga);
          E('circle', { cx: tqx, cy: tqy, r: 3, fill: RED, stroke: '#fff', 'stroke-width': .8 }, ga);
          lab(ga, tqx, Y(-3.75), 'the truth’s peak, −0.59', { 'text-anchor': 'middle', 'font-size': 11.5, fill: RED });
        }
      }
    }
    if (VAR === 'ensemble') {
      var MEM = members();
      var mean = function (u) { var t = 0; MEM.forEach(function (m) { t += m(u); }); return t / MEM.length; };
      var least = function (u) { var t = Infinity; MEM.forEach(function (m) { var q = m(u); if (q < t) t = q; }); return t; };
      MEM.forEach(function (m) { curve(gc, G, m, { stroke: BLUE, 'stroke-width': 1.3, 'stroke-opacity': k >= 1 ? .45 : .85 }); });
      if (k >= 1) {
        curve(gc, G, least, { stroke: BLUE, 'stroke-width': 3 });
        lab(ga, X(0.2), Y(-4.77), 'the minimum of the five', { 'text-anchor': 'end', 'font-size': 12, fill: BLUE, 'font-weight': 600 });
      }
      dots(ga, G, mean); key(ga, X(0.99), Y(3.55));
      lab(ga, X(UHI) + 1, Y(-1.14), 'the five agree at the logged actions', { 'font-size': 11.5, fill: GREEN, 'font-weight': 600 });
      lab(ga, X(-1.96), Y(-0.82), 'off the log they disagree', { 'font-size': 12, fill: SLATE, 'font-weight': 600 });
    }
  }

  /* ============================================================ onestep ============================================================ */
  /* Chapter 5's toy, as surrogate-exploit.js builds it (seed 17): the hidden f, fifteen designs on the
     left half of the domain, a ridge fit on a ReLU-knot basis. Copied, because a widget cannot call another. */
  function toy() {
    if (cache.toy) return cache.toy;
    var X0 = 0, X1 = 10, DL = 0.8, DR = 5.4, LAM = 0.06, N = 15;
    function ftrue(x) {
      return 2.55 * Math.exp(-0.5 * Math.pow((x - 6.1) / 1.75, 2))
           + 0.95 * Math.exp(-0.5 * Math.pow((x - 2.3) / 1.30, 2))
           - 0.55 * Math.exp(-0.5 * Math.pow((x - 9.3) / 1.10, 2)) + 0.10;
    }
    var KN = [], MK = 26, j;
    for (j = 0; j < MK; j++) KN.push(0.35 + 9.3 * j / (MK - 1));
    function phi(x) { var v = [1, x / 5], k; for (k = 0; k < MK; k++) { v.push(Math.max(0, x - KN[k]) / 3); v.push(Math.max(0, KN[k] - x) / 3); } return v; }
    var P = phi(0).length;
    function solve(A, b) {
      var n = b.length, M = A.map(function (r, i) { return r.concat([b[i]]); }), c, r, k, p, d, f, t;
      for (c = 0; c < n; c++) {
        p = c; for (r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
        t = M[c]; M[c] = M[p]; M[p] = t;
        d = M[c][c]; for (k = c; k <= n; k++) M[c][k] /= d;
        for (r = 0; r < n; r++) { if (r === c) continue; f = M[r][c]; if (!f) continue; for (k = c; k <= n; k++) M[r][k] -= f * M[c][k]; }
      }
      return M.map(function (rw) { return rw[n]; });
    }
    var R = IE437.rng(17), D = [], i;
    for (i = 0; i < N; i++) { var xi = DL + (DR - DL) * (i + 0.5 + 0.55 * (R() - 0.5)) / N; D.push({ x: xi, y: ftrue(xi) + 0.045 * (R() * 2 - 1) }); }
    var A = [], b = new Array(P), q;
    for (i = 0; i < P; i++) { b[i] = 0; A.push(new Array(P)); for (q = 0; q < P; q++) A[i][q] = 0; }
    D.forEach(function (d) { var p = phi(d.x); for (var a = 0; a < P; a++) { b[a] += p[a] * d.y / N; for (var c = 0; c < P; c++) A[a][c] += p[a] * p[c] / N; } });
    for (i = 0; i < P; i++) A[i][i] += (i < 2 ? LAM * 1e-2 : LAM);
    var Wt = solve(A, b);
    function fmod(x) { var p = phi(x), sm = 0; for (var a = 0; a < P; a++) sm += Wt[a] * p[a]; return sm; }
    var pick = null; for (i = 0; i <= 1000; i++) { var xg = X0 + (X1 - X0) * i / 1000, v = fmod(xg); if (!pick || v > pick[1]) pick = [xg, v]; }
    return (cache.toy = { D: D, ftrue: ftrue, fmod: fmod, pick: pick });
  }
  function drawOneStep(k) {
    var W = 980, H = 292, s = svg(W, H), g = layer(s);
    var PW = 440, PH = 200, PY = 28, LX = 44, RX = 532;
    function title(x, str) { lab(g, x + PW / 2, 18, str, { 'text-anchor': 'middle', 'font-size': 12.5, fill: INK, 'font-weight': 600 }); }
    /* ---- left: Lecture 5 ---- */
    var T = toy(), YLO = -0.7, YHI = 4.8;
    function X(x) { return LX + 14 + x / 10 * (PW - 34); }
    function Y(v) { return PY + (YHI - v) / (YHI - YLO) * PH; }
    mix(g, LX + PW / 2, 18, '\\text{Lecture 5: a design }x\\text{, a surrogate, an optimiser}', { 'text-anchor': 'middle', 'font-size': 12.5, fill: INK, 'font-weight': 600 });
    E('rect', { x: LX, y: PY, width: PW, height: PH, fill: PANEL, stroke: PANEL2 }, g);
    E('line', { x1: LX, x2: LX + PW, y1: Y(0), y2: Y(0), stroke: INK, 'stroke-opacity': .16 }, g);
    [0, 2, 4].forEach(function (v) { lab(g, LX - 7, Y(v) + 3.5, String(v), { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE }); });
    [0, 5, 10].forEach(function (v) { lab(g, X(v), PY + PH + 16, String(v), { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE }); });
    mix(g, LX + PW / 2, PY + PH + 31, '\\text{design }x', { 'text-anchor': 'middle', 'font-size': 11.5, fill: SLATE });
    lab(g, LX - 30, PY + PH / 2, 'value', { 'text-anchor': 'middle', 'font-size': 11.5, fill: SLATE, transform: 'rotate(-90 ' + (LX - 30) + ' ' + (PY + PH / 2) + ')' });
    var gl = clipped(s, LX, PY, PW, PH), tp = [], fp = [], i, xx;
    for (i = 0; i <= 250; i++) { xx = 10 * i / 250; tp.push([X(xx), Y(T.ftrue(xx))]); fp.push([X(xx), Y(T.fmod(xx))]); }
    path(gl, tp, { stroke: RED, 'stroke-width': 1.9, 'stroke-dasharray': '6 4' });
    path(gl, fp, { stroke: BLUE, 'stroke-width': 2.5 });
    var ga = layer(s);
    T.D.forEach(function (d) { E('circle', { cx: X(d.x), cy: Y(d.y), r: 3.6, fill: GREEN, stroke: '#fff', 'stroke-width': .8 }, ga); });
    var pk = T.pick, pxx = X(pk[0]), pyy = Y(pk[1]), pty = Y(T.ftrue(pk[0]));
    E('circle', { cx: pxx, cy: pyy, r: 6.5, fill: 'none', stroke: BLUE, 'stroke-width': 2.2 }, ga);
    E('line', { x1: pxx, x2: pxx, y1: pyy + 8, y2: pty - 4, stroke: RED, 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }, ga);
    E('circle', { cx: pxx, cy: pty, r: 3, fill: RED }, ga);
    lab(ga, pxx - 12, pyy + 4, 'the optimiser picks this design', { 'text-anchor': 'end', 'font-size': 12, fill: BLUE, 'font-weight': 600 });
    lab(ga, pxx - 7, Y(1.7), 'the error', { 'text-anchor': 'end', 'font-size': 12, fill: RED, 'font-weight': 600 });
    lab(ga, X(6.7), Y(3.3), 'the surrogate', { 'text-anchor': 'end', 'font-size': 11.5, fill: BLUE, 'font-weight': 600 });
    lab(ga, X(6.2), Y(1.25), 'the truth', { 'text-anchor': 'middle', 'font-size': 11.5, fill: RED });
    lab(ga, X(3.1), Y(-0.3), 'the ' + T.D.length + ' designs in the dataset', { 'text-anchor': 'middle', 'font-size': 11.5, fill: GREEN, 'font-weight': 600 });
    /* ---- right: today ---- */
    title(RX, 'today: an action, a critic, the max');
    var G = geo(RX, PY, PW, PH), C = critic('naive'), P = C.peak;
    sliceBase(s, G, { compact: true });
    var gc = clipped(s, G.x0, G.y0, G.w, G.h), gb = layer(s);
    truthCurve(gc, G); curve(gc, G, C.f, { stroke: BLUE, 'stroke-width': 2.5 }); dots(gb, G, C.f, 3.8);
    ring(gb, G, P); gap(gb, G, P);
    lab(gb, G.X(P[0]) + 14, G.Y(3.45), 'the max picks this action', { 'font-size': 12, fill: BLUE, 'font-weight': 600 });
    lab(gb, G.X(P[0]) + 8, G.Y(-3.4), 'the error', { 'font-size': 12, fill: RED, 'font-weight': 600 });
    lab(gb, G.X(-1.62), G.Y(-0.95), 'the critic', { 'font-size': 11.5, fill: BLUE, 'font-weight': 600 });
    lab(gb, G.X(-0.5), G.Y(-5.8), 'the truth', { 'text-anchor': 'middle', 'font-size': 11.5, fill: RED });
    lab(gb, G.X(UHI) + 2, G.Y(-1.15), 'the 8 logged actions', { 'font-size': 11.5, fill: GREEN, 'font-weight': 600 });
    /* ---- the three pairs ---- */
    if (k >= 1) {
      var gp = layer(s), yr = H - 9;
      mix(gp, W / 6, yr, '\\text{design }x\\text{  ↔  action }a', { 'text-anchor': 'middle', 'font-size': 13, fill: GREEN, 'font-weight': 600 });
      mix(gp, W / 2, yr, '\\text{surrogate  ↔  critic }Q', { 'text-anchor': 'middle', 'font-size': 13, fill: BLUE, 'font-weight': 600 });
      lab(gp, 5 * W / 6, yr, 'optimiser  ↔  the max in the target', { 'text-anchor': 'middle', 'font-size': 13, fill: INK, 'font-weight': 600 });
    }
  }

  /* ============================================================ tilt ============================================================ */
  var LAMS = [3, 1, 0.5, 0.3, 0.2, 0.1, 0.05], li = 1, LI0 = 1, LIF = 3, tiltActs = null;
  function tiltShares(lam) {
    if (!tiltActs) { var S = L.sarsa(L.RIDGE), V1 = S.v[0] + S.v[1] * XS * XS; tiltActs = near().map(function (d) { return { u: d.u, shift: d.shift, A: L.Q(S.w, XS, d.u) - V1 }; }); }
    var mx = -Infinity, w, Z = 0, day = 0, mean = 0;
    tiltActs.forEach(function (a) { if (a.A > mx) mx = a.A; });
    w = tiltActs.map(function (a) { var v = Math.exp((a.A - mx) / lam); Z += v; return v; });
    w = w.map(function (v, i) { v /= Z; if (tiltActs[i].shift === 1) day += v; mean += v * tiltActs[i].u; return v; });
    return { w: w, day: day, mean: mean };
  }
  function drawTilt() {
    mount.innerHTML = '';
    var W = 720, H = 215, s = svg(W, H), g = layer(s);
    var px = 52, pw = 640, py = 8, ph = 150, base = py + ph, A0 = -0.7, A1 = 0.1, SMAX = 0.65;
    function X(u) { return px + (u - A0) / (A1 - A0) * pw; }
    function Y(p) { return base - p / SMAX * ph; }
    var T = tiltShares(LAMS[li]);
    E('rect', { x: px, y: py, width: pw, height: ph, fill: PANEL, stroke: PANEL2 }, g);
    [0.25, 0.5].forEach(function (v) { E('line', { x1: px, x2: px + pw, y1: Y(v), y2: Y(v), stroke: INK, 'stroke-opacity': .07 }, g); });
    E('path', { d: 'M' + (px + pw - 216) + ' ' + (py + 19) + ' l5 -9 l5 9 Z', fill: BLUE }, g);
    lab(g, px + pw - 8, py + 18, 'the mean action of the tilted policy', { 'text-anchor': 'end', 'font-size': 11.5, fill: BLUE });
    [0, 0.25, 0.5].forEach(function (v) { lab(g, px - 7, Y(v) + 3.5, v ? Math.round(v * 100) + '%' : '0', { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE }); });
    [-0.6, -0.4, -0.2, 0].forEach(function (v) {
      E('line', { x1: X(v), x2: X(v), y1: base, y2: base + 4, stroke: INK, 'stroke-opacity': .35 }, g);
      lab(g, X(v), base + 23, v === 0 ? '0' : '−' + Math.abs(v).toFixed(1), { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
    });
    mix(g, px + pw / 2, H - 4, '\\text{action }u\\text{ at the state }x = 1', { 'text-anchor': 'middle', 'font-size': 11.5, fill: SLATE });
    lab(g, px - 40, py + ph / 2, 'share', { 'text-anchor': 'middle', 'font-size': 11.5, fill: SLATE, transform: 'rotate(-90 ' + (px - 40) + ' ' + (py + ph / 2) + ')' });
    lab(g, X(-0.42), base + 38, 'day shift', { 'text-anchor': 'middle', 'font-size': 11.5, fill: GREEN, 'font-weight': 600 });
    lab(g, X(-0.143), base + 38, 'night shift', { 'text-anchor': 'middle', 'font-size': 11.5, fill: GREEN, 'font-weight': 600 });
    /* the operator as logged: one eighth each */
    E('line', { x1: px, x2: px + pw, y1: Y(0.125), y2: Y(0.125), stroke: GREEN, 'stroke-width': 1.2, 'stroke-dasharray': '5 4', 'stroke-opacity': .7 }, g);
    lab(g, px + pw - 6, Y(0.125) - 6, 'the operator, as logged: one eighth each', { 'text-anchor': 'end', 'font-size': 11, fill: GREEN });
    /* the best action, which nobody took */
    var bx = X(-L.KSTAR * XS);
    E('line', { x1: bx, x2: bx, y1: py, y2: base, stroke: RED, 'stroke-width': 1.3, 'stroke-dasharray': '5 4' }, g);
    lab(g, bx + 6, py + 15, 'the best action,', { 'font-size': 11, fill: RED });
    lab(g, bx + 6, py + 29, '−' + (L.KSTAR * XS).toFixed(3) + ':', { 'font-size': 11, fill: RED });
    lab(g, bx + 6, py + 43, 'nobody took it', { 'font-size': 11, fill: RED });
    /* the tilted policy */
    tiltActs.forEach(function (a, i) {
      var x = X(a.u), y = Y(T.w[i]);
      E('line', { x1: x, x2: x, y1: base, y2: y, stroke: GREEN, 'stroke-width': 3, 'stroke-opacity': .85 }, g);
      dot(g, x, y, a.shift, 4.8);
    });
    var mxx = X(T.mean);
    E('path', { d: 'M' + mxx + ' ' + (base + 1) + ' l6 10 l-12 0 Z', fill: BLUE }, g);
    host.querySelector('[data-n]').textContent = (T.day > 0.9995 ? '100' : (100 * T.day).toFixed(0)) + '%';
  }

  /* ============================================================ mount ============================================================ */
  if (TILT) {
    var want = LAMS.indexOf(+opts.lam); if (want >= 0) LI0 = want;
    want = LAMS.indexOf(+opts.final); if (want >= 0) LIF = want;
    li = LI0;
    var dial = IE437.slider(host.querySelector('[data-sl]'), {
      label: 'temperature λ', min: 0, max: LAMS.length - 1, step: 1, value: li, width: 110,
      fmt: function (i) { return 'λ = ' + LAMS[i]; }, on: function (i) { li = i; drawTilt(); }
    });
    drawTilt();
    return { reset: function () { li = LI0; dial.set(li, false); drawTilt(); }, finish: function () { li = LIF; dial.set(li, false); drawTilt(); } };
  }
  /* ============================================================ states ============================================================ */
  function drawStates(k) {
    var W = 780, H = 232, s = svg(W, H), g = layer(s);
    var px = 40, pw = 700, py = 14, ph = 186, XL = -4.9, XR = 1.5, ROW = [py + 32, py + 92, py + 158], JIT = 13;
    function X(x) { return px + (x - XL) / (XR - XL) * pw; }
    E('rect', { x: px, y: py, width: pw, height: ph, fill: PANEL, stroke: PANEL2 }, g);
    var xs = L.D.map(function (d) { return d.x; }), lo = Math.min.apply(null, xs), hi = Math.max.apply(null, xs);
    E('rect', { x: X(lo), y: py, width: X(hi) - X(lo), height: ph, fill: GREEN, 'fill-opacity': .09 }, g);
    for (var v = -4; v <= 1; v++) {
      E('line', { x1: X(v), x2: X(v), y1: py + ph, y2: py + ph + 4, stroke: SLATE }, g);
      lab(g, X(v), py + ph + 16, v < 0 ? '−' + (-v) : String(v), { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
    }
    lab(g, X(XR) - 16, py + ph + 16, 'state', { 'text-anchor': 'end', 'font-size': 11.5, fill: SLATE }); mth(g, X(XR) - 12, py + ph + 16, 'x', { 'font-size': 11.5, fill: SLATE });
    lab(g, (X(lo) + X(hi)) / 2, py + 12, 'where the log has rows', { 'text-anchor': 'middle', 'font-size': 11, fill: GREEN, 'font-weight': 600 });
    var R = IE437.rng(5);
    function strip(gp, vals, y, c) { vals.forEach(function (x) { E('circle', { cx: X(Math.max(XL, Math.min(XR, x))), cy: y + (R() * 2 - 1) * JIT, r: 2.6, fill: c, 'fill-opacity': .75, stroke: '#fff', 'stroke-width': .6 }, gp); }); }
    function rollout(pol) { var out = []; L.STARTS.forEach(function (x0) { var x = x0, t; for (t = 0; t < 12; t++) { x = IE437.heater.step(x, pol(x)); out.push(x); } }); return out; }
    strip(g, xs, ROW[0], GREEN);
    lab(g, px + 8, ROW[0] - JIT - 6, 'the operator’s states: 240 logged', { 'font-size': 12, fill: GREEN, 'font-weight': 600 });
    if (k >= 1) {
      var g1 = layer(s), naive = rollout(L.greedy(L.naive(L.RIDGE, 60).ws[SWEEP - 1]));
      strip(g1, naive, ROW[1], BLUE);
      lab(g1, px + 8, ROW[1] - JIT - 6, 'the greedy policy of the fitted critic: 12 steps from the same starts', { 'font-size': 12, fill: BLUE, 'font-weight': 600 });
      lab(g1, X(lo) - 10, ROW[1] + JIT + 13, 'no logged row at any of them', { 'text-anchor': 'end', 'font-size': 12, fill: RED, 'font-weight': 600 });
    }
    if (k >= 2) {
      var g2 = layer(s), best = rollout(function (x) { return -KS * x; });
      strip(g2, best, ROW[2], BLUE);
      lab(g2, px + 8, ROW[2] - JIT - 6, 'even the best gain, from the deployment’s own starts', { 'font-size': 12, fill: BLUE, 'font-weight': 600 });
    }
  }
  var DRAW = { plane: drawPlane, slice: drawSlice, onestep: drawOneStep, states: drawStates };
  var draw = DRAW[MODE] || drawPlane, n;
  if (draw === drawPlane) n = { intro: 1, clone: 0, filtered: 1, modes: 1, lines: LINES ? LINES.length : 0 }[PVAR];
  else if (draw === drawSlice) n = { naive: 3, online: 2, fence: 1, pull: 2, cql: 2, ensemble: 1 }[VAR] || 0;
  else if (draw === drawStates) n = 2;
  else n = 1;
  function render(i) { mount.innerHTML = ''; clipN = 0; draw(Math.max(0, Math.min(n, i | 0))); }
  render(0);
  return { steps: n, step: function (i) { render(i); }, reset: function () { render(0); }, finish: function () { render(n); } };
});
