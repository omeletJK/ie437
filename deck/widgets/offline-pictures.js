/* ============================================================
   widget: offline-pictures                                (Chapter 12)
   The chapter's own figure family, in the manner of Ch 11's
   plan-pictures and Ch 10's pg-pictures: plain figure panels, no bar,
   stepped with the deck's → key, every step redrawn from scratch. The
   slide supplies the caption; a mode labels only the few things named
   below. One mode, "expectile", is not stepped: it has a slider, and
   so it alone has a bar.

   The colour code is Ch 11's (docs/agent-notes/figure-colour-code.md):
   green is the data and the operator who collected it; blue is the
   model and whatever it produces (a learned policy, its actions, its
   promise); red is the truth and the gap. Emphasis is weight and
   fading. Boxes are white or tinted, never solid fills.

   mode "loop"       the learning loop of Lectures 8, 10 and 11 with its first
                     box struck (slide 0.2; CS285's crossed loop). Three
                     rounded boxes in a row, "collect transitions" (second
                     line "run the current policy"), "fit a value or a
                     model", "improve the policy", joined by arrows, and a
                     return arrow over the top from the third back to the
                     first. Step 0 the loop complete, all in ink, and under
                     it "Lectures 8, 10 and 11: every pass collects new
                     transitions". Step 1 a red cross over box 1, its two
                     lines faded behind the cross, the return arrow greyed
                     and dashed; under box 1 in green "done once, by the
                     operator π_β"; the line under the loop becomes
                     "Lecture 12: the log is fixed". Step 2 under box 2 in
                     green "fitted where the operator acted", under box 3 in
                     blue "used where the new policy acts", and a red ≠
                     between the two. The three notes sit in one row under
                     their boxes so the last two read as one line across the
                     ≠. Stepped (2).  780 × 200.
   mode "explosion"  the published failure as a shape (slide 1.7): Kumar et
                     al. (2019), Fig. 1, SAC trained on logged HalfCheetah
                     data. Two charts side by side over the same horizontal
                     axis, training steps. Left, "how well it does": the
                     average return on an axis −1000 … 1000, four red curves
                     for log sizes n = 10^3, 10^4, 10^5, 10^6 that wander
                     between about −750 and 0 and do not improve. Right,
                     "how well it thinks it does": log Q on an axis 0 … 30,
                     four blue curves, n = 10^3 climbing to about 20, 10^4
                     to about 17, 10^5 to about 15, 10^6 staying near 7,
                     each named by its n at its right end, and the note "a
                     logarithmic axis". One line style per log size on both
                     charts (dotted and thin for 10^3, dashed, dash-dotted,
                     solid and heavy for 10^6), keyed in a small legend under
                     the pair. Red is the truth, blue the critic's promise.
                     Step 0 the left chart alone; step 1 adds the right.
                     Under the pair in slate: "the shape of Kumar et al.
                     (2019), Fig. 1 (SAC on logged HalfCheetah data); not its
                     data". The curves are the paper's shapes, not its data:
                     smooth noisy paths from IE437.rng(seed), seed 12 by
                     default (opts.seed), the return curves from seed + 1 …
                     seed + 4 and the log-Q curves from seed + 11 … seed + 14.
                     Stepped (1).  800 × 270.
   mode "tokens"     a return-conditioned policy, Decision Transformer
                     (slide 2.2). One logged episode as a row of four time
                     steps; each step is three rounded tokens in the order
                     the model reads them, the return-to-go R̂_t, the state
                     s_t, the action a_t, all green (logged data). Step 0
                     the episode with a green brace under it, "one logged
                     episode, with the return still to come written beside
                     each step", and over the first step in slate
                     "return-to-go, state, action". Step 1 training: the action a_2 outlined
                     blue, blue arrows over the row into it from R̂_2 and
                     s_2 and faint blue arcs from the six earlier tokens,
                     and above "train: predict the logged action from the
                     return-to-go and the state (supervised learning)".
                     Step 2 acting: the first return token blue with "ask: a
                     high return" under it, every action token blue with its
                     two arrows, the brace gone (the row is now a new
                     episode), and above "act: ask for a high return and
                     take what the model predicts". Stepped (2).  800 × 210.
   mode "luck"       why asking for a return confuses luck with skill
                     (slides 2.3 and 2.17; Cornell's tree). A one-decision
                     tree in backup-tree's manner: the state a blue circle,
                     three blue decision edges to three green dashed chance
                     nodes a_0, a_1, a_2, green chance edges to the
                     episode's return written at the leaves. a_0 pays −5 or
                     −15 (50% each), a_1 pays +1 or −6 (50% each), a_2 pays
                     +1 always. Step 0 the tree with each action's average
                     in slate under its chance node: −10, −2.5, +1. Step 1
                     "ask for the return +1": the two leaves that say +1
                     ringed in blue and bracketed, everything else at 30%.
                     Step 2 the branches of a_1 and a_2 back at full weight,
                     their decision edges thick blue, a_1's average in red,
                     and two lines under the tree, in blue "the conditioned
                     policy takes a_1 as well as a_2: both once reached +1"
                     and in red "a_1 earns −2.5 on average; it was lucky
                     once". Stepped (2).  720 × 300.
                     {"ask": false} stops at step 0 (no presses): the bare
                     tree for the quiz slide, cropped to 600 × 250.
                     {"means": false} leaves the three averages off (a quiz
                     that asks which action is best should not print them);
                     a_1's red average still appears at step 2.
   mode "arms"       a high estimate from little data is not evidence
                     (slide 3.2). Eleven bars on one axis from 0 to 1, the
                     mean payoff. The first arm was pulled 1,000 times and
                     its estimate is 0.5; ten arms were pulled once, each
                     truly paying 1 with probability 1/4, so each estimate
                     is 0 or 1. The ten draws come from IE437.rng(229):
                     0 0 0 0 0 1 0 1 0 1, three arms show 1 (seed chosen in
                     node so that there are three and they stand on the
                     right, clear of the labels). Tinted blue bars are the
                     estimates, an estimate of 0 a thin blue line at the
                     floor; a short red tick on each bar is its true mean
                     (0.5 and 0.25); the number of pulls under each bar; a
                     key under that. Step 0 the bars and ticks. Step 1 the
                     first once-pulled arm that shows 1 ringed in blue, "the
                     max picks an arm that was pulled once", and a red
                     dashed gap from 1 down to its true 0.25. Step 2 every
                     bar gets a thick blue line at estimate − margin, with
                     margin = sqrt(ln(2·11/0.05)/(2N)): 0.055 at N = 1000,
                     1.74 at N = 1, so the ten lines sit at the floor and
                     the first arm's, at 0.445, is the largest; it is
                     ringed, "subtract more where less is known: the first
                     arm wins", and the step-1 ring fades to 30%. Stepped
                     (2).  760 × 250.
   mode "expectile"  an expectile moves the average toward the best logged
                     action (slide 3.14). Not stepped: a bar with one slider,
                     "expectile τ", over 0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.99
                     (opts.tau sets the start, default 0.5) and the reading
                     "expectile 4.0". Left panel: two logged actions at one
                     state as two green bars, "one logged action, worth 2"
                     and "another, worth 6"; a grey dashed level at 4, "the
                     mean"; a blue level at m = 2 + 4τ, "the τ-expectile"
                     (two equally frequent values: τ(6 − m) = (1 − τ)(m − 2)),
                     which reaches the top bar as τ → 1. Right panel: the
                     loss on one logged value against the value minus the
                     fit, two half-parabolas meeting at zero, the right half
                     weighted τ, "too low costs τ", the left 1 − τ, "too high
                     costs 1 − τ", redrawn with τ. reset() returns to the
                     start; finish() shows τ = 0.9.  760 × 240 under the bar.
                     opts.names "iql" is the same picture with IQL's symbols
                     (slide 3.14b): the bars "Q(s,a₁) = 2" and "Q(s,a₂) = 6"
                     under "the critic at the two actions the log holds at s",
                     the level "V(s), the τ-expectile", the loss's axis
                     "Q(s,a) − V(s)".
   mode "mopo"       the same rule on a learned model (slide 3.10): Ch 11's
                     cluster picture as a schematic, no numbers on the axes.
                     The next state against the state; a green band, "the
                     log covers this", |x| ≤ 1.2 of ±3; the truth in red,
                     straight in the band and bent outside it (Lecture 11's
                     heater at zero input, x − 0.35·sign(x)·(|x| − 1.2)²);
                     five thin blue model lines that are one line in the
                     band and take five slopes outside it. Step 0 band,
                     truth, the five models. Step 1 the region between the
                     outermost two models tinted blue on each side, "the
                     models disagree here: σ_m is large". Step 2 a strip under
                     the panel along the state axis, pale in the band and
                     darker red towards both ends, "what is taken off the
                     reward: κ·σ_m"; and three blue arrows from a green dot in
                     the band along the models' line, fading as they leave
                     it, "imagined steps start at logged states and stay
                     short". Stepped (2).  760 × 270.
   mode "bottlenecks" which part limits performance (slide 3.18). Step 0
                     three rounded boxes with arrows, "learn the value",
                     "take a policy out of it", "act on the states it
                     reaches". Step 1 under the first two a 5 × 5 grid, the
                     horizontal axis "more data for the value", the vertical
                     "more data for the policy", the cells tinted blue,
                     strongly more towards the top and barely more towards
                     the right, and a blue arrow up its side, "here the
                     score rises". Step 2 under the third box a green dashed
                     cloud of dots, "the logged states", and a blue path of
                     four arrows that starts inside it and leaves it, "the
                     policy is tested where the log has no states" (the dots
                     from IE437.rng(seed + 41)). In slate at the bottom "the
                     shape of Park et al. (2024), Fig. 1; not its data".
                     Stepped (2).  800 × 260.
   mode "horizon"    the backup's error grows with the horizon (slide 3.19).
                     The success rate, 0 to 100%, against the size of the
                     log on a logarithmic axis, 10^6 to 10^9 transitions.
                     Step 0 four blue curves in explosion's four line styles
                     that stay flat between about 5% and 35%, "four standard
                     methods". Step 1 those four fade to 50% and four solid
                     blue curves rise with the log's size to between 60% and
                     95%, "a shorter horizon". Shapes, not data: smooth noisy
                     paths from IE437.rng(seed + 21 … 24) and (seed + 31 …
                     34). In slate "the shape of Park et al. (2025), Figs. 3
                     and 9; not its data". Stepped (1).  720 × 258.
   mode "reweight"   importance sampling as counting (slide 4.2): three rows of
                     ten shifts, boxes labelled A (outcome 1) or B (outcome 3).
                     Step 0, green: the log, eight A and two B, "the operator
                     chose set-point A on 8 shifts in 10, B on 2", and at the
                     right "average (8·1 + 2·3)/10 = 1.4". Step 1, blue: the
                     ten shifts the new policy would have produced, one A and
                     nine B, "value (1·1 + 9·3)/10 = 2.8", under it in slate
                     "wanted, and cannot be run to find out". Step 2: the
                     log's ten boxes again, green, a blue weight over each
                     (×0.125 on A, ×4.5 on B), "each counted new probability
                     over old", and "(8·0.125·1 + 2·4.5·3)/10 = 2.8, the same
                     number, from the log alone". Stepped (2).  780 × 262.
   mode "support"    no estimator can score an action the log never took
                     (slide 4.4). One action axis; a green hump on the left,
                     "the operator's actions"; a lower, wider blue hump
                     overlapping its right side and reaching further right,
                     "the new policy's actions". Step 1 the stretch where the
                     blue hump has mass and the green has none tinted red,
                     "no logged action here". Step 2 a red brace under that
                     stretch and, in red, "the estimate comes out the same
                     whatever these actions would have paid". Stepped (2).
                     760 × 240.
   mode "dip"        offline to online (slide 4.9). The success rate against
                     training steps, a dashed vertical line in the middle,
                     "offline" to its left and "online" to its right. Step 0
                     one blue curve that rises and flattens offline, drops
                     sharply just after the line and recovers slowly, named
                     under the chart beside a sample of its line: "a value
                     trained to be pessimistic starts too low: the policy is
                     unlearned before it improves". Step 1 a second, heavier
                     blue curve that goes on upward from the line with no
                     drop: "its scale kept honest, or half of every batch
                     taken from the log". Shapes, not data (IE437.rng(seed +
                     51) and (seed + 52)). In slate "the shape of Nakamoto et
                     al. (2023), Figs. 1 and 3; not its data". Stepped (1).
                     760 × 250.
   mode "chain"      what time adds, row one (slide 1.12a): the selected
                     error is copied into every earlier state. Four states
                     of one logged episode in a row, s_0 … s_3, joined by
                     thick green arrows labelled a_t, r_t, with a green
                     bracket over them, "given: four rows of one logged
                     episode"; at s_3 the three actions the max reads, thin
                     red edges to three small nodes with the red max arc and
                     "generated" over them, as on the backup tree; under
                     each state its value Q(s_t, a_t). Step 1 the argmax's
                     node gets a red "+ε", "selected by the max", as
                     Lecture 5's optimiser selected the surrogate's error.
                     Step 2 a red arrow from the fan to s_2's value, which
                     gains "+γε": "copied into the target of s_2". Step 3
                     two more arrows, s_1 gains "+γ²ε" and s_0 "+γ³ε", "and
                     into every earlier state", and under the row in red
                     "Lecture 5 stopped at the first arrow: one decision,
                     the error selected once". Stepped (3).  780 × 236.
   mode "gain"       what time adds, row three (slide 1.12c): with one
                     decision there is nothing to join. Two panels. Left,
                     "Lecture 5: one decision": value against design, eight
                     green dots, the best logged design ringed in green and
                     named; step 1 a short blue arrow from it to a blue ring
                     a little higher nearby, "a little better, near the
                     data", and under the panel "one decision: nothing to
                     join". Right, "today: a sequence of decisions": the
                     stitching diamond of offline-stitch at two thirds
                     scale, S, A₁, A₂, M, B₁, B₂, G, the two logged routes
                     with their leg costs and "cost 7" each; step 1 the
                     joined route S → A₁ → M → B₂ → G thick blue, the other
                     legs faded, "cost 4: better than either logged run",
                     and under the panel "every step of it was logged; the
                     backup at M joined them". Stepped (1).  780 × 262.
   mode "pushpull"   CQL's two-term penalty at one state, two actions (slides
                     3.x): the operator chose A and B 50:50, the new policy
                     80:20. Left panel, "how often each action is chosen at
                     s": a pair of bars per action, π_β green and π blue,
                     with the probabilities over them. Right panel, "the
                     critic's value of each action": a dashed slate level
                     per action, "the target y". Step 1 the ratio π/π_β
                     under each pair (1.6, 0.4) in red, and on the right a
                     red arrow from the target down for A by "−0.6α" and up
                     for B by "+0.6α", each ending at a solid Q̂ level; over
                     the panel "pushed down where the policy looks more,
                     lifted where it looks less". Step 2, under both panels
                     in green: the log's average 0.5(−0.6α) + 0.5(+0.6α) = 0,
                     "nothing moves on the log". opts.variant "value" (the
                     next slide) opens with all of that drawn and has one
                     step, in blue: the policy's average 0.8(−0.6α) +
                     0.2(+0.6α) = −0.36α. Stepped (2; variant 1).  780 × 250.
   opts.scale        draws any mode's figure that many times larger on the
                     slide (the viewBox scales the text with it), as
                     plan-pictures does.
   opts.seed         the base seed of the shape curves (default 12).

   The plane and the slice of docs/agent-notes/ch12-rework-plan.md,
   "Pictures", are computed from the shared log and live in
   log-pictures. A new mode here is one draw…(k) function, one entry in DRAW
   and one in STEPS.
   ============================================================ */
IE437.widget('offline-pictures', function (host, opts) {
  var E = IE437.el;
  var INK = '#16181D', BLUE = '#2563EB', RED = '#D64545', AMBER = '#D97706', SLATE = '#64748B',
      GREEN = '#16A34A', PANEL = '#F1F1ED', PANEL2 = '#E7E7E1';
  var MODE = opts.mode || 'loop';
  var SEED = opts.seed == null ? 12 : +opts.seed;
  var uid = 'op' + Math.floor(Math.random() * 1e9);
  var NS = 'http://www.w3.org/2000/svg';

  /* every mode is a plain figure panel but one: "expectile" has a slider, so it alone gets a bar */
  host.innerHTML = (MODE === 'expectile' ? '<div class="wbar"><span class="wt">Two logged actions at one state</span><span class="wspacer"></span><span data-sl></span><span class="wnum" data-m style="margin-left:18px"></span></div>' : '') +
    '<div class="wbody" style="align-items:center;justify-content:center;padding:10px 12px 6px"><div data-c></div></div>';
  var mount = host.querySelector('[data-c]');

  /* ---------- helpers, as in plan-pictures ---------- */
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
  /* a label: a string that looks like maths goes through IE437.math at 1.25 times the size, plain words stay in the deck's sans */
  function tx(s, x, y, str, a) {
    var m = { 'font-size': 12 }; for (var q in a || {}) m[q] = a[q];
    if (/[_^()=|∼\\′+−≠]/.test(str) || /^[A-Za-z]$/.test(str)) {
      m['font-size'] = Math.round(parseFloat(m['font-size']) * 1.25 * 10) / 10;
      return IE437.math(s, x, y, str, m);
    }
    return word(s, x, y, str, a);
  }
  /* plain words and plain numbers, never maths: a sentence with brackets in it, a tick label −500, a leaf +1 */
  function word(s, x, y, str, a) {
    var at = { x: x, y: y, 'font-size': 12, fill: INK, text: str }; for (var k in a || {}) at[k] = a[k];
    return E('text', at, s);
  }
  /* one line that mixes words and symbols: parts beginning with $ are set by IE437.math (at 1.25 times
     the size, regular weight), the rest in the deck's sans; one <text>, so text-anchor centres the whole line */
  function mix(s, x, y, parts, a) {
    var at = { x: x, y: y, 'font-size': 12, fill: INK }; for (var k in a || {}) at[k] = a[k];
    var t = E('text', at, s), fs = parseFloat(at['font-size']);
    t.style.whiteSpace = 'pre';
    parts.forEach(function (p) {
      if (p.charAt(0) !== '$') { var sp = document.createElementNS(NS, 'tspan'); sp.textContent = p; t.appendChild(sp); return; }
      var m = IE437.math(s, 0, 0, p.slice(1), { 'font-size': Math.round(fs * 1.25 * 10) / 10, fill: at.fill });
      while (m.firstChild) { m.firstChild.setAttribute('font-weight', 400); t.appendChild(m.firstChild); }
      s.removeChild(m);
    });
    return t;
  }
  /* a hat over a one-letter maths label with an optional one-character subscript, R̂_0 or x̂: IE437.math
     has no \hat, and Chrome places a combining circumflex set in its own tspan differently for a capital
     and under text-anchor middle (measured 2026-12-02: the dx of the accent's tspan is counted into the
     anchor), so the accent is drawn here as a small chevron. Its place comes from the KaTeX_Math advance
     widths (EM, in ems), not from measuring the text, so a hidden slide draws the same picture. */
  var EM = { R: .759, Q: .791, V: .583, G: .786, x: .572, y: .49, s: .469, a: .529, r: .451, t: .361 };
  function hat(s, x, y, str, a) {
    var fs = Math.round(parseFloat((a || {})['font-size'] || 12) * 1.25 * 10) / 10, anchor = (a || {})['text-anchor'] || 'start';
    var m = /^([A-Za-z])(?:_\{?([0-9a-z])\}?)?$/.exec(str) || [str, str.charAt(0)];
    var w0 = (EM[m[1]] || .55) * fs, w = w0 + (m[2] ? (/[0-9]/.test(m[2]) ? .5 : EM[m[2]] || .5) * fs * .72 : 0);
    var x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
    var b = {}; for (var q in a || {}) b[q] = a[q]; b['text-anchor'] = 'start';
    var t = tx(s, x0, y, str, b);
    var cap = /[A-Z]/.test(m[1]), top = y - fs * (cap ? .76 : .52), xc = x0 + w0 * (cap ? .55 : .6), hw = fs * .2, hh = fs * .17;   /* the slant of the italic moves the accent right of the letter's middle */
    E('path', { d: 'M' + (xc - hw).toFixed(1) + ' ' + top.toFixed(1) + ' L' + xc.toFixed(1) + ' ' + (top - hh).toFixed(1) + ' L' + (xc + hw).toFixed(1) + ' ' + top.toFixed(1),
      fill: 'none', stroke: b.fill || INK, 'stroke-width': Math.max(.9, fs * .065), 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, s);
    return t;
  }
  function layer(s, op) { return E('g', op != null ? { opacity: op } : {}, s); }
  function gaussOf(rand) { return function () { var a = rand(); if (a < 1e-12) a = 1e-12; var b = rand(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); }; }
  function path(g, pts, attrs) {
    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ');
    var at = { d: d, fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }; for (var k in attrs || {}) at[k] = attrs[k];
    return E('path', at, g);
  }
  /* a curly brace under a row, from x1 to x2, its back at y and its tip 11 px lower */
  function brace(g, x1, x2, y, c) {
    var m = (x1 + x2) / 2, y1 = y + 6, y2 = y + 11;
    E('path', { d: 'M' + x1 + ' ' + y + ' Q' + x1 + ' ' + y1 + ' ' + (x1 + 6) + ' ' + y1 + ' L' + (m - 6) + ' ' + y1 +
      ' Q' + m + ' ' + y1 + ' ' + m + ' ' + y2 + ' Q' + m + ' ' + y1 + ' ' + (m + 6) + ' ' + y1 + ' L' + (x2 - 6) + ' ' + y1 +
      ' Q' + x2 + ' ' + y1 + ' ' + x2 + ' ' + y, fill: 'none', stroke: c, 'stroke-width': 1.4 }, g);
  }

  /* ============================================================ loop ============================================================ */
  function drawLoop(k) {
    var W = 780, H = 200, s = svg(W, H), g = layer(s);
    var BW = 196, BH = 54, BY = 58, BX = [30, 292, 554], MID = BY + BH / 2, TOP = 24, NOTE = BY + BH + 24;
    function box(gp, i, name, sub) {
      var x = BX[i];
      E('rect', { x: x, y: BY, width: BW, height: BH, rx: 8, fill: '#fff', stroke: INK, 'stroke-width': 1.4 }, gp);
      var gt = layer(gp, i === 0 && k >= 1 ? .5 : 1);       /* the struck box keeps its words, faded behind the cross */
      tx(gt, x + BW / 2, BY + (sub ? 24 : 32), name, { 'text-anchor': 'middle', 'font-size': 13, fill: INK, 'font-weight': 600 });
      if (sub) tx(gt, x + BW / 2, BY + 42, sub, { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
    }
    box(g, 0, 'collect transitions', 'run the current policy');
    box(g, 1, 'fit a value or a model');
    box(g, 2, 'improve the policy');
    arrow(g, BX[0] + BW + 2, MID, BX[1] - 3, MID, INK);
    arrow(g, BX[1] + BW + 2, MID, BX[2] - 3, MID, INK);
    /* the return arrow, over the top from box 3 back into box 1 */
    var xa = BX[2] + BW / 2, xb = BX[0] + BW / 2;
    var back = k >= 1 ? { stroke: SLATE, 'stroke-width': 1.5, 'stroke-dasharray': '5 4', opacity: .75 } : { stroke: INK, 'stroke-width': 1.6 };
    var gb = layer(g);
    path(gb, [[xa, BY - 1], [xa, TOP], [xb, TOP], [xb, BY - 14]], back);
    arrow(gb, xb, BY - 14, xb, BY - 3, k >= 1 ? SLATE : INK, k >= 1 ? { 'stroke-width': 1.5, opacity: .75 } : {});
    if (k === 0) {
      tx(g, W / 2, 176, 'Lectures 8, 10 and 11: every pass collects new transitions', { 'text-anchor': 'middle', 'font-size': 12.5, fill: INK, 'font-weight': 600 });
      return;
    }
    /* the first box struck: no new transition arrives */
    var x0 = BX[0];
    E('line', { x1: x0 + 10, y1: BY + 8, x2: x0 + BW - 10, y2: BY + BH - 8, stroke: RED, 'stroke-width': 2.6, 'stroke-linecap': 'round' }, g);
    E('line', { x1: x0 + 10, y1: BY + BH - 8, x2: x0 + BW - 10, y2: BY + 8, stroke: RED, 'stroke-width': 2.6, 'stroke-linecap': 'round' }, g);
    mix(g, x0 + BW / 2, NOTE, ['done once, by the operator ', '$\\pi_\\beta'], { 'text-anchor': 'middle', 'font-size': 12, fill: GREEN, 'font-weight': 600 });
    tx(g, W / 2, 176, 'Lecture 12: the log is fixed', { 'text-anchor': 'middle', 'font-size': 12.5, fill: INK, 'font-weight': 600 });
    if (k >= 2) {
      tx(g, BX[1] + BW / 2, NOTE, 'fitted where the operator acted', { 'text-anchor': 'middle', 'font-size': 12, fill: GREEN, 'font-weight': 600 });
      tx(g, BX[2] + BW / 2, NOTE, 'used where the new policy acts', { 'text-anchor': 'middle', 'font-size': 12, fill: BLUE, 'font-weight': 600 });
      word(g, (BX[1] + BW + BX[2]) / 2, NOTE + 4, '≠', { 'text-anchor': 'middle', 'font-size': 24, fill: RED, 'font-weight': 700 });
    }
  }

  /* ============================================================ explosion ============================================================ */
  function drawExplosion(k) {
    var W = 800, H = 270, s = svg(W, H), g = layer(s);
    var PW = 280, PH = 150, PY = 38, PXL = 70, PXR = 462, K = 120;
    /* one line style per log size, the same on both charts: the more data, the heavier the line */
    var STY = [{ w: 1.6, d: '1 4.5' }, { w: 1.6, d: '7 4' }, { w: 1.9, d: '13 4 2 4' }, { w: 2.6, d: null }];
    function smooth(rand, win) {                           /* K + 1 values of smoothed unit noise */
      var gs = gaussOf(rand), raw = [], out = [], i, j;
      for (i = 0; i <= K + 2 * win; i++) raw.push(gs());
      for (i = 0; i <= K; i++) { var a = 0; for (j = 0; j <= 2 * win; j++) a += raw[i + j]; out.push(a / Math.sqrt(2 * win + 1)); }
      return out;
    }
    function frame(px, title, c, ticks, lo, hi, yname) {
      function Y(v) { return PY + PH - (v - lo) / (hi - lo) * PH; }
      E('rect', { x: px, y: PY, width: PW, height: PH, fill: PANEL, stroke: PANEL2 }, g);
      tx(g, px, PY - 14, title, { 'font-size': 12.5, fill: c, 'font-weight': 600 });
      ticks.forEach(function (v) {
        if (v !== lo && v !== hi) E('line', { x1: px, x2: px + PW, y1: Y(v), y2: Y(v), stroke: INK, 'stroke-opacity': v === 0 ? .28 : .08 }, g);
        word(g, px - 7, Y(v) + 3.5, String(v).replace('-', '−'), { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE });
      });
      var yx = px - 50, yy = PY + PH / 2;
      tx(g, yx, yy, yname, { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE, transform: 'rotate(-90 ' + yx + ' ' + yy + ')' });
      tx(g, px + PW / 2, PY + PH + 17, 'training steps', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
      return Y;
    }
    function curve(px, Y, vals, c, st) {
      var pts = vals.map(function (v, i) { return [px + i / K * PW, Y(v)]; });
      var at = { stroke: c, 'stroke-width': st.w }; if (st.d) at['stroke-dasharray'] = st.d;
      path(g, pts, at);
    }
    /* left: the return, which is the truth. Four paths that wander and do not climb. */
    var YL = frame(PXL, 'how well it does', RED, [-1000, -500, 0, 500, 1000], -1000, 1000, 'average return');
    var LEVEL = [-430, -300, -500, -260], i;
    for (i = 0; i < 4; i++) {
      var r1 = IE437.rng(SEED + 1 + i), nz = smooth(r1, 5), f1 = 0.7 + r1(), p1 = 6.283 * r1(), f2 = 2 + 1.5 * r1(), p2 = 6.283 * r1(), vals = [], j;
      for (j = 0; j <= K; j++) {
        var t = j / K, v = LEVEL[i] + 110 * Math.sin(6.283 * f1 * t + p1) + 70 * Math.sin(6.283 * f2 * t + p2) + 45 * nz[j];
        vals.push(Math.max(-770, Math.min(-15, v)));
      }
      curve(PXL, YL, vals, RED, STY[i]);
    }
    /* right: log Q, which is the critic's promise. The less data, the higher it climbs. */
    if (k >= 1) {
      var YR = frame(PXR, 'how well it thinks it does', BLUE, [0, 10, 20, 30], 0, 30, '\\log\\,Q');
      var END = [20, 17, 15, 7], LAB = [-1, 0, 5, 0];
      for (i = 0; i < 4; i++) {
        var r2 = IE437.rng(SEED + 11 + i), nq = smooth(r2, 6), q = [];
        for (j = 0; j <= K; j++) {
          var u = j / K, rise = (1 - Math.exp(-3.2 * u)) / (1 - Math.exp(-3.2));
          q.push(4.5 + (END[i] - 4.5) * rise + (i === 3 ? .22 : .3) * nq[j] * Math.min(1, 4 * u));
        }
        curve(PXR, YR, q, BLUE, STY[i]);
        tx(g, PXR + PW + 7, YR(END[i]) + 4.5 + LAB[i], '10^{' + (i + 3) + '}', { 'font-size': 12, fill: BLUE });   /* 12 so that the exponent is not under 10.5 px */
      }
      tx(g, PXR + 10, PY + 17, 'a logarithmic axis', { 'font-size': 10.5, fill: SLATE });
    }
    /* the legend: the four line styles, in ink because they are the same on both charts */
    var ly = PY + PH + 44, lx = 190, LXS = [62, 184, 274, 364];
    tx(g, lx, ly + 4, 'log size', { 'font-size': 10.5, fill: SLATE });
    for (i = 0; i < 4; i++) {
      var x = lx + LXS[i], at = { x1: x, x2: x + 30, y1: ly, y2: ly, stroke: INK, 'stroke-width': STY[i].w, 'stroke-linecap': 'round' };
      if (STY[i].d) at['stroke-dasharray'] = STY[i].d;
      E('line', at, g);
      tx(g, x + 36, ly + 4.5, (i === 0 ? 'n = ' : '') + '10^{' + (i + 3) + '}', { 'font-size': 12, fill: INK });
    }
    word(g, W / 2, H - 8, 'the shape of Kumar et al. (2019), Fig. 1 (SAC on logged HalfCheetah data); not its data', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
  }

  /* ============================================================ tokens ============================================================ */
  function drawTokens(k) {
    var W = 800, H = 210, s = svg(W, H), g = layer(s);
    var TW = 46, TH = 30, GI = 8, GO = 26, STEP = 3 * TW + 2 * GI + GO, X0 = (W - (4 * STEP - GO)) / 2, TY = 108;
    function cx(t, j) { return X0 + t * STEP + j * (TW + GI) + TW / 2; }
    /* one token: j = 0 the return-to-go, 1 the state, 2 the action; green is logged, blue is the model's */
    function token(t, j, c, strong) {
      var x = cx(t, j) - TW / 2;
      E('rect', { x: x, y: TY, width: TW, height: TH, rx: 9, fill: c, 'fill-opacity': strong ? .12 : .06, stroke: 'none' }, g);
      E('rect', { x: x, y: TY, width: TW, height: TH, rx: 9, fill: 'none', stroke: c, 'stroke-width': strong ? 2.2 : 1.5 }, g);
      var a = { 'text-anchor': 'middle', 'font-size': 12, fill: INK };
      if (j === 0) hat(g, cx(t, j), TY + 20, 'R_' + t, a); else tx(g, cx(t, j), TY + 20, (j === 1 ? 's_' : 'a_') + t, a);
    }
    /* an arc over the row from one token's top into another's, arriving straight down */
    function arc(xa, xb, h, at, head) {
      var a = { d: 'M' + xa + ' ' + (TY - 2) + ' C' + xa + ' ' + (TY - 2 - h) + ' ' + xb + ' ' + (TY - 4 - h) + ' ' + xb + ' ' + (TY - 4),
        fill: 'none', stroke: BLUE, 'stroke-width': 1.7 };
      for (var q in at || {}) a[q] = at[q];
      if (head) a['marker-end'] = mk(BLUE);
      E('path', a, g);
    }
    function predict(t) {                                  /* the two inputs of one action */
      arc(cx(t, 1), cx(t, 2) - 11, 22, {}, true);
      arc(cx(t, 0), cx(t, 2) + 5, 38, {}, true);
    }
    var t, j, TRAIN = 2;
    if (k === 1) {                                          /* the earlier tokens, faintly: the model reads the whole sequence so far */
      for (t = 0; t < TRAIN; t++) for (j = 0; j < 3; j++) {
        var d = cx(TRAIN, 2) - cx(t, j);
        arc(cx(t, j), cx(TRAIN, 2) + 17, 26 + .14 * d, { 'stroke-width': 1.1, opacity: .3 }, false);
      }
      predict(TRAIN);
    }
    if (k >= 2) for (t = 0; t < 4; t++) predict(t);
    for (t = 0; t < 4; t++) for (j = 0; j < 3; j++) {
      var mine = (k === 1 && t === TRAIN && j === 2) || (k >= 2 && (j === 2 || (t === 0 && j === 0)));
      token(t, j, mine ? BLUE : GREEN, mine);
    }
    if (k === 0) word(g, (cx(0, 0) + cx(0, 2)) / 2, TY - 11, 'return-to-go, state, action', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });   /* what the three tokens of a step are, before the arcs take this space */
    if (k <= 1) {
      brace(g, X0, X0 + 4 * STEP - GO, TY + TH + 9, GREEN);
      tx(g, W / 2, TY + TH + 40, 'one logged episode, with the return still to come written beside each step', { 'text-anchor': 'middle', 'font-size': 12, fill: GREEN });
    }
    if (k === 1) word(g, W / 2, 22, 'train: predict the logged action from the return-to-go and the state (supervised learning)', { 'text-anchor': 'middle', 'font-size': 12, fill: INK, 'font-weight': 600 });
    if (k >= 2) {
      tx(g, W / 2, 22, 'act: ask for a high return and take what the model predicts', { 'text-anchor': 'middle', 'font-size': 12, fill: INK, 'font-weight': 600 });
      tx(g, X0, TY + TH + 20, 'ask: a high return', { 'font-size': 12, fill: BLUE, 'font-weight': 600 });
    }
  }

  /* ============================================================ luck ============================================================ */
  var ASK = opts.ask !== false;                   /* {"ask": false}: the bare tree, no presses (the quiz slide) */
  var MEANS = opts.means !== false;               /* {"means": false}: the averages left off, for a quiz that asks which action is best */
  function drawLuck(k) {
    var W = ASK ? 720 : 600, H = ASK ? 300 : 250, s = svg(W, H);   /* the bare tree needs neither the margin for the condition nor the two lines under it */
    var RX = 84, RY = 134, RR = 17, CX = 300, CR = 14, LX = 520, LW = 46, LH = 24;
    var ACT = [
      { y: 58, mean: '−10', leaves: [{ y: 38, v: '−5', p: '50%' }, { y: 78, v: '−15', p: '50%' }] },
      { y: 134, mean: '−2.5', leaves: [{ y: 114, v: '+1', p: '50%' }, { y: 154, v: '−6', p: '50%' }] },
      { y: 206, mean: '+1', leaves: [{ y: 206, v: '+1', p: 'always' }] }];
    /* a head that keeps its size on a thick edge (the shared markers grow with the stroke) */
    var big = E('marker', { id: uid + 'B', viewBox: '0 0 10 10', refX: 9, refY: 5, markerUnits: 'userSpaceOnUse', markerWidth: 13, markerHeight: 13, orient: 'auto' }, s.querySelector('defs'));
    E('path', { d: 'M0 0L10 5L0 10Z', fill: BLUE }, big);
    function edge(gp, x1, y1, r1, x2, y2, r2, c, extra) {  /* trimmed to the rims, as backup-tree's */
      var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
      return arrow(gp, x1 + ux * (r1 + 2), y1 + uy * (r1 + 2), x2 - ux * (r2 + 3), y2 - uy * (r2 + 3), c, extra);
    }
    function leaf(gp, y, v, ring) {
      E('rect', { x: LX - LW / 2, y: y - LH / 2, width: LW, height: LH, rx: 6, fill: PANEL, stroke: PANEL2 }, gp);
      word(gp, LX, y + 4.5, v, { 'text-anchor': 'middle', 'font-size': 13, fill: INK, 'font-weight': 600 });
      if (ring) E('rect', { x: LX - LW / 2 - 5, y: y - LH / 2 - 5, width: LW + 10, height: LH + 10, rx: 10, fill: BLUE, 'fill-opacity': .07, stroke: BLUE, 'stroke-width': 2.2 }, gp);
    }
    /* what each press dims: on "ask" everything but the two leaves that say +1; then the a_0 branch only */
    var DIM = .3;
    function op(i) { return k === 1 ? DIM : k >= 2 && i === 0 ? DIM : 1; }
    var gr = layer(s, k === 1 ? DIM : 1);
    E('circle', { cx: RX, cy: RY, r: RR, fill: '#fff', stroke: BLUE, 'stroke-width': 1.7 }, gr);
    tx(gr, RX, RY + 4.5, 's', { 'text-anchor': 'middle', 'font-size': 12 });
    word(gr, RX, RY + RR + 17, 'one decision', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
    var gh = layer(s, k === 1 ? DIM : 1);
    word(gh, LX, 15, 'the episode’s return', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
    ACT.forEach(function (a, i) {
      var gp = layer(s, op(i)), took = k >= 2 && i > 0;
      edge(gp, RX, RY, RR, CX, a.y, CR, BLUE, took ? { 'stroke-width': 3.2, 'marker-end': 'url(#' + uid + 'B)' } : {});
      E('circle', { cx: CX, cy: a.y, r: CR, fill: '#fff', stroke: GREEN, 'stroke-width': 1.7, 'stroke-dasharray': '4 3' }, gp);
      tx(gp, CX, a.y - CR - 7, 'a_' + i, { 'text-anchor': 'middle', 'font-size': 12 });
      var red = k >= 2 && i === 1;
      if (MEANS || red) word(gp, CX, a.y + CR + 15, 'average ' + a.mean, { 'text-anchor': 'middle', 'font-size': red ? 11.5 : 10.5, fill: red ? RED : SLATE, 'font-weight': red ? 700 : 400 });
      a.leaves.forEach(function (lf, m) {
        var hit = k >= 1 && lf.v === '+1';
        var gl = hit && k === 1 ? layer(s) : gp;           /* a ringed leaf is drawn at full weight even while its branch is dim */
        edge(gp, CX, a.y, CR, LX - LW / 2, lf.y, 0, GREEN);
        var mx = (CX + LX - LW / 2) / 2, my = (a.y + lf.y) / 2;
        word(gp, mx, a.leaves.length === 1 ? my - 8 : my + (m === 0 ? -9 : 17), lf.p, { 'text-anchor': 'middle', 'font-size': 10.5, fill: GREEN });
        leaf(gl, lf.y, lf.v, hit);
      });
    });
    if (k >= 1) {
      /* the condition: a bracket joining the two leaves that say +1 */
      var bx = LX + LW / 2 + 16, g1 = layer(s);
      path(g1, [[bx - 7, 114], [bx, 114], [bx, 206], [bx - 7, 206]], { stroke: BLUE, 'stroke-width': 1.6 });
      word(g1, bx + 10, 164, 'ask for the return +1', { 'font-size': 12.5, fill: BLUE, 'font-weight': 600 });
    }
    if (k >= 2) {
      var g2 = layer(s);
      mix(g2, W / 2, 266, ['the conditioned policy takes ', '$a_1', ' as well as ', '$a_2', ': both once reached +1'], { 'text-anchor': 'middle', 'font-size': 12.5, fill: BLUE, 'font-weight': 600 });
      mix(g2, W / 2, 288, ['$a_1', ' earns −2.5 on average; it was lucky once'], { 'text-anchor': 'middle', 'font-size': 12.5, fill: RED, 'font-weight': 600 });
    }
  }

  /* ============================================================ arms ============================================================ */
  var ARMSEED = 229;                              /* ten draws at 1/4: 0 0 0 0 0 1 0 1 0 1, three once-pulled arms show 1, all on the right (checked in node, 2026-12-02) */
  function drawArms(k) {
    var W = 760, H = 250, s = svg(W, H), g = layer(s);
    var px = 74, pw = 640, py = 40, ph = 150, BWD = 30, i;
    function Y(v) { return py + ph - v * ph; }
    function ax(i) { return i === 0 ? px + 42 : px + 132 + (i - 1) * 52; }
    function margin(n) { return Math.sqrt(Math.log(2 * 11 / 0.05) / (2 * n)); }   /* Hoeffding over 11 arms at 95%: 0.055 at n = 1000, 1.74 at n = 1 */
    var N = [1000], est = [0.5], mean = [0.5], rand = IE437.rng(ARMSEED), pick = 0;
    for (i = 1; i <= 10; i++) { N.push(1); est.push(rand() < 0.25 ? 1 : 0); mean.push(0.25); if (!pick && est[i] === 1) pick = i; }
    E('rect', { x: px, y: py, width: pw, height: ph, fill: PANEL, stroke: PANEL2 }, g);
    [0, 0.5, 1].forEach(function (v) {
      if (v === 0.5) E('line', { x1: px, x2: px + pw, y1: Y(v), y2: Y(v), stroke: INK, 'stroke-opacity': .08 }, g);
      word(g, px - 7, Y(v) + 3.5, String(v), { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE });
    });
    word(g, 26, py + ph / 2, 'mean payoff', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE, transform: 'rotate(-90 26 ' + (py + ph / 2) + ')' });
    word(g, px - 7, py + ph + 18, 'pulls', { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE });
    for (i = 0; i <= 10; i++) {
      var x = ax(i);
      if (est[i] > 0) E('rect', { x: x - BWD / 2, y: Y(est[i]), width: BWD, height: est[i] * ph, fill: BLUE, 'fill-opacity': .18, stroke: BLUE, 'stroke-width': 1.5 }, g);
      else E('line', { x1: x - BWD / 2, x2: x + BWD / 2, y1: Y(0) - 1, y2: Y(0) - 1, stroke: BLUE, 'stroke-width': 2 }, g);   /* an estimate of 0 is a bar of no height */
      E('line', { x1: x - BWD / 2 - 6, x2: x + BWD / 2 + 6, y1: Y(mean[i]), y2: Y(mean[i]), stroke: RED, 'stroke-width': 2.2, 'stroke-linecap': 'round' }, g);
      word(g, x, py + ph + 18, i === 0 ? '1,000' : '1', { 'text-anchor': 'middle', 'font-size': 11, fill: INK });
    }
    /* the key, under the pulls */
    var ky = py + ph + 46;
    E('rect', { x: px, y: ky - 10, width: 14, height: 12, fill: BLUE, 'fill-opacity': .18, stroke: BLUE, 'stroke-width': 1.3 }, g);
    word(g, px + 21, ky, 'the estimate from the pulls', { 'font-size': 10.5, fill: BLUE });
    E('line', { x1: px + 200, x2: px + 218, y1: ky - 4, y2: ky - 4, stroke: RED, 'stroke-width': 2.2, 'stroke-linecap': 'round' }, g);
    word(g, px + 225, ky, 'the true mean', { 'font-size': 10.5, fill: RED });
    if (k >= 1) {
      /* the max: the highest bar belongs to an arm that was pulled once */
      var g1 = layer(s, k >= 2 ? .3 : 1), xp = ax(pick), gx = xp + BWD / 2 + 13;
      E('rect', { x: xp - BWD / 2 - 6, y: Y(1) - 6, width: BWD + 12, height: ph + 12, rx: 8, fill: 'none', stroke: BLUE, 'stroke-width': 2.2 }, g1);
      word(g1, xp + BWD / 2 + 6, py - 18, 'the max picks an arm that was pulled once', { 'text-anchor': 'end', 'font-size': 12, fill: BLUE, 'font-weight': 600 });
      E('line', { x1: gx, x2: gx, y1: Y(1), y2: Y(.25), stroke: RED, 'stroke-width': 1.6, 'stroke-dasharray': '4 3' }, g1);
      E('line', { x1: gx - 4, x2: gx + 4, y1: Y(1), y2: Y(1), stroke: RED, 'stroke-width': 1.6 }, g1);
      E('line', { x1: gx - 4, x2: gx + 4, y1: Y(.25), y2: Y(.25), stroke: RED, 'stroke-width': 1.6 }, g1);
    }
    if (k >= 2) {
      /* the estimate less its margin: a thick blue line, at the floor for every arm pulled once */
      var g2 = layer(s);
      for (i = 0; i <= 10; i++) {
        var lb = Math.max(0, est[i] - margin(N[i])), xi = ax(i);
        if (est[i] - lb > .2) arrow(g2, xi, Y(est[i]) + 4, xi, Y(lb) - 6, BLUE, { 'stroke-width': 1.5 });   /* what is subtracted, drawn where it is long enough to see */
        E('line', { x1: xi - BWD / 2 - 3, x2: xi + BWD / 2 + 3, y1: Y(lb) - (lb === 0 ? 2 : 0), y2: Y(lb) - (lb === 0 ? 2 : 0), stroke: BLUE, 'stroke-width': 4.2, 'stroke-linecap': 'round' }, g2);
      }
      var l0 = est[0] - margin(N[0]);
      E('rect', { x: ax(0) - BWD / 2 - 11, y: Y(l0) - 9, width: BWD + 22, height: 18, rx: 9, fill: 'none', stroke: BLUE, 'stroke-width': 2.2 }, g2);
      word(g2, px + 12, Y(.76), 'subtract more where less is known: the first arm wins', { 'font-size': 12, fill: BLUE, 'font-weight': 600 });
      E('line', { x1: px + 356, x2: px + 378, y1: ky - 4, y2: ky - 4, stroke: BLUE, 'stroke-width': 4.2, 'stroke-linecap': 'round' }, g2);
      word(g2, px + 386, ky, 'the estimate minus its margin', { 'font-size': 10.5, fill: BLUE });
    }
  }

  /* ============================================================ expectile ============================================================ */
  var TAUS = [0.5, 0.6, 0.7, 0.8, 0.9, 0.95, 0.99];
  var TAU0 = Math.max(0, TAUS.indexOf(opts.tau == null ? 0.5 : +opts.tau)), tauI = TAU0, dial = null;
  function drawExpectile() {
    var W = 760, H = 240, s = svg(W, H), g = layer(s), tau = TAUS[tauI], m = 2 + 4 * tau;   /* the τ-expectile of 2 and 6, equally frequent: τ (6 − m) = (1 − τ)(m − 2) */
    /* left: the two logged values, their mean and the expectile */
    var px = 56, pw = 410, py = 18, ph = 176, BW = 70;
    function Y(v) { return py + ph - v / 7 * ph; }
    E('rect', { x: px, y: py, width: pw, height: ph, fill: PANEL, stroke: PANEL2 }, g);
    [0, 2, 4, 6].forEach(function (v) {
      if (v) E('line', { x1: px, x2: px + pw, y1: Y(v), y2: Y(v), stroke: INK, 'stroke-opacity': .07 }, g);
      word(g, px - 7, Y(v) + 3.5, String(v), { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE });
    });
    word(g, 22, py + ph / 2, 'value', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE, transform: 'rotate(-90 22 ' + (py + ph / 2) + ')' });
    var IQL = opts.names === 'iql';   /* the same picture with IQL's symbols: the bars are the critic at the logged actions, the level is V(s) */
    [[px + 100, 2, 'one logged action, worth 2', ['$Q(s,a_1)=2']], [px + 250, 6, 'another, worth 6', ['$Q(s,a_2)=6']]].forEach(function (b) {
      E('rect', { x: b[0] - BW / 2, y: Y(b[1]), width: BW, height: b[1] / 7 * ph, fill: GREEN, 'fill-opacity': .16, stroke: GREEN, 'stroke-width': 1.5 }, g);
      if (IQL) mix(g, b[0], py + ph + 17, b[3], { 'text-anchor': 'middle', 'font-size': 10.5, fill: GREEN });
      else word(g, b[0], py + ph + 17, b[2], { 'text-anchor': 'middle', 'font-size': 10.5, fill: GREEN });
    });
    if (IQL) word(g, px + pw / 2, py + 14, 'the critic at the two actions the log holds at s', { 'text-anchor': 'middle', 'font-size': 10.5, fill: GREEN });
    E('line', { x1: px + 14, x2: px + pw - 14, y1: Y(4), y2: Y(4), stroke: SLATE, 'stroke-width': 1.4, 'stroke-dasharray': '6 4' }, g);
    word(g, px + pw - 16, Y(4) + 14, 'the mean', { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE });
    E('line', { x1: px + 14, x2: px + pw - 14, y1: Y(m), y2: Y(m), stroke: BLUE, 'stroke-width': 2.6, 'stroke-linecap': 'round' }, g);
    if (IQL) mix(g, px + 14, Y(m) - 7, ['$V(s)', ', the ', '$\\tau', '-expectile'], { 'font-size': 12, fill: BLUE, 'font-weight': 600 });   /* on the left, clear of the tall bar */
    else mix(g, px + pw - 16, Y(m) - 7, ['the ', '$\\tau', '-expectile'], { 'text-anchor': 'end', 'font-size': 12, fill: BLUE, 'font-weight': 600 });
    /* right: the loss on one logged value, heavier on the side where the fit is too low */
    var cx = 632, hw = 106, qy = 42, qh = 124, base = qy + qh, K = 40, j;
    word(g, cx, 22, 'the loss on one logged value', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
    E('line', { x1: cx - hw - 6, x2: cx + hw + 6, y1: base, y2: base, stroke: INK, 'stroke-opacity': .45 }, g);
    E('line', { x1: cx, x2: cx, y1: qy - 4, y2: base, stroke: INK, 'stroke-opacity': .25, 'stroke-dasharray': '3 3' }, g);
    [[-1, 1 - tau], [1, tau]].forEach(function (h) {
      var pts = [];
      for (j = 0; j <= K; j++) { var u = j / K; pts.push([cx + h[0] * u * hw, base - h[1] * u * u * qh]); }
      E('path', { d: 'M' + cx + ' ' + base + pts.map(function (p) { return 'L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('') + 'L' + (cx + h[0] * hw) + ' ' + base + 'Z', fill: BLUE, 'fill-opacity': .1 }, g);
      path(g, pts, { stroke: BLUE, 'stroke-width': 2.4 });
    });
    mix(g, cx - hw / 2 - 2, base + 18, ['too high costs ', '$1 - \\tau'], { 'text-anchor': 'middle', 'font-size': 10.5, fill: BLUE });
    mix(g, cx + hw / 2 + 4, base + 18, ['too low costs ', '$\\tau'], { 'text-anchor': 'middle', 'font-size': 10.5, fill: BLUE });
    if (IQL) mix(g, cx, base + 38, ['$Q(s,a)-V(s)'], { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
    else word(g, cx, base + 38, 'the logged value minus the fit', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
    var out = host.querySelector('[data-m]'); if (out) out.textContent = 'expectile ' + m.toFixed(1);
  }

  /* ============================================================ mopo ============================================================ */
  function drawMopo(k) {
    var W = 760, H = 270, s = svg(W, H), g = layer(s);
    var px = 44, pw = 680, py = 12, ph = 204, B = 1.2, XM = 3, YM = 3.9;
    function X(x) { return px + (x + XM) / (2 * XM) * pw; }
    function Y(v) { return py + ph - (v + YM) / (2 * YM) * ph; }
    function truth(x) { var e = Math.max(0, Math.abs(x) - B); return x - 0.35 * (x < 0 ? -1 : 1) * e * e; }   /* Lecture 11's heater at zero input: straight in the band, bent outside it */
    /* five fitted models: one line inside the band, five slopes outside it */
    var DR = [-0.45, -0.22, 0, 0.2, 0.4], DL = [0.2, -0.45, 0.4, 0, -0.22];
    function model(i, x) { var e = Math.abs(x) - B; return e <= 0 ? x : x > 0 ? x + DR[i] * e : x - DL[i] * e; }
    var xs = [-3, -B, B, 3], i;
    E('rect', { x: px, y: py, width: pw, height: ph, fill: PANEL, stroke: PANEL2 }, g);
    E('rect', { x: X(-B), y: py, width: X(B) - X(-B), height: ph, fill: GREEN, 'fill-opacity': .09 }, g);
    word(g, X(0), py + ph - 9, 'the log covers this', { 'text-anchor': 'middle', 'font-size': 12, fill: GREEN, 'font-weight': 600 });
    E('line', { x1: px, x2: px + pw, y1: Y(0), y2: Y(0), stroke: INK, 'stroke-opacity': .13 }, g);
    E('line', { x1: X(0), x2: X(0), y1: py, y2: py + ph, stroke: INK, 'stroke-opacity': .13 }, g);
    word(g, 24, py + ph / 2, 'the next state', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE, transform: 'rotate(-90 24 ' + (py + ph / 2) + ')' });
    word(g, px + pw, py + ph + 40, 'the state', { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE });
    if (k >= 1) {                                         /* where the five lines part: the region between the outermost two, on each side */
      [[B, 3, 0, 4], [-3, -B, 2, 1]].forEach(function (f) {
        var a = f[0], b = f[1];
        E('path', { d: 'M' + X(a) + ' ' + Y(model(f[2], a)) + 'L' + X(b) + ' ' + Y(model(f[2], b)) + 'L' + X(b) + ' ' + Y(model(f[3], b)) + 'L' + X(a) + ' ' + Y(model(f[3], a)) + 'Z', fill: BLUE, 'fill-opacity': .14 }, g);
      });
    }
    var tp = [], xx;
    for (xx = -3; xx <= 3.0001; xx += 0.05) tp.push([X(xx), Y(truth(xx))]);
    path(g, tp, { stroke: RED, 'stroke-width': 2.2 });
    for (i = 0; i < 5; i++) path(g, xs.map(function (x) { return [X(x), Y(model(i, x))]; }), { stroke: BLUE, 'stroke-width': 1.2 });
    word(g, X(-2.92), Y(truth(-2.92)) - 9, 'the true next state', { 'font-size': 11, fill: RED });
    word(g, X(2.42), Y(3.3), 'five fitted models', { 'text-anchor': 'end', 'font-size': 11, fill: BLUE });
    if (k >= 1) mix(g, X(2.95), Y(0.05), ['the models disagree here: ', '$σ_m', ' is large'], { 'text-anchor': 'end', 'font-size': 12, fill: BLUE, 'font-weight': 600 });
    if (k >= 2) {
      var g2 = layer(s), sy = py + ph + 8, NS2 = 60, j;
      /* the penalty along the state axis: nothing in the band, more the further the five lines part */
      for (j = 0; j < NS2; j++) {
        var xa = -3 + 6 * j / NS2, e = Math.max(0, Math.abs(xa + 3 / NS2) - B) / (3 - B);
        E('rect', { x: X(xa), y: sy, width: pw / NS2 + .4, height: 12, fill: RED, 'fill-opacity': (.05 + .75 * e).toFixed(3) }, g2);
      }
      E('rect', { x: px, y: sy, width: pw, height: 12, fill: 'none', stroke: PANEL2 }, g2);
      mix(g2, px, sy + 32, ['what is taken off the reward: ', '$κ \\cdot σ_m'], { 'font-size': 12, fill: RED, 'font-weight': 600 });
      /* short imagined rollouts: from a logged state, along the models' line, fading as they leave the band */
      var walk = [0.45, 1.0, 1.55, 2.1], OPA = [1, .7, .42];
      for (j = 0; j < 3; j++) {
        var x1 = X(walk[j]), y1 = Y(walk[j]), x2 = X(walk[j + 1]), y2 = Y(walk[j + 1]), dx = x2 - x1, dy = y2 - y1, d = Math.sqrt(dx * dx + dy * dy);
        arrow(g2, x1 + 6 * dx / d, y1 + 6 * dy / d, x2 - 3 * dx / d, y2 - 3 * dy / d, BLUE, { 'stroke-width': 2.6, opacity: OPA[j] });
      }
      E('circle', { cx: X(walk[0]), cy: Y(walk[0]), r: 4.5, fill: GREEN, stroke: '#fff', 'stroke-width': 1 }, g2);
      word(g2, X(-2.92), Y(3.05), 'imagined steps start at logged states and stay short', { 'font-size': 12, fill: BLUE, 'font-weight': 600 });
    }
  }

  /* ============================================================ bottlenecks ============================================================ */
  function drawBottlenecks(k) {
    var W = 800, H = 260, s = svg(W, H), g = layer(s);
    var BW = 224, BH = 42, BY = 12, BX = [18, 288, 558], NAME = ['learn the value', 'take a policy out of it', 'act on the states it reaches'], i, j;
    for (i = 0; i < 3; i++) {
      E('rect', { x: BX[i], y: BY, width: BW, height: BH, rx: 8, fill: '#fff', stroke: INK, 'stroke-width': 1.4 }, g);
      word(g, BX[i] + BW / 2, BY + BH / 2 + 4.5, NAME[i], { 'text-anchor': 'middle', 'font-size': 13, fill: INK, 'font-weight': 600 });
      if (i < 2) arrow(g, BX[i] + BW + 2, BY + BH / 2, BX[i + 1] - 3, BY + BH / 2, INK);
    }
    if (k >= 1) {
      /* one data-scaling grid: the score, by how much data each of the first two boxes was given */
      var g1 = layer(s), CW = 30, CH = 22, gx = 200, gy = 82;
      for (i = 0; i < 5; i++) for (j = 0; j < 5; j++)      /* i counts columns (data for the value), j rows from the bottom (data for the policy) */
        E('rect', { x: gx + i * CW, y: gy + (4 - j) * CH, width: CW - 2, height: CH - 2, rx: 3, fill: BLUE, 'fill-opacity': (.07 + .15 * j + .02 * i).toFixed(2) }, g1);
      arrow(g1, gx, gy + 5 * CH + 5, gx + 5 * CW, gy + 5 * CH + 5, SLATE, { 'stroke-width': 1.3 });
      arrow(g1, gx - 7, gy + 5 * CH, gx - 7, gy, SLATE, { 'stroke-width': 1.3 });
      word(g1, gx + 2.5 * CW, gy + 5 * CH + 22, 'more data for the value', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
      var vx = gx - 16, vy = gy + 2.5 * CH;
      word(g1, vx, vy, 'more data for the policy', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE, transform: 'rotate(-90 ' + vx + ' ' + vy + ')' });
      arrow(g1, gx + 5 * CW + 12, gy + 5 * CH - 4, gx + 5 * CW + 12, gy + 4, BLUE, { 'stroke-width': 2.4 });
      word(g1, gx + 5 * CW + 24, gy + 2.5 * CH + 4, 'here the score rises', { 'font-size': 12, fill: BLUE, 'font-weight': 600 });
    }
    if (k >= 2) {
      /* the third box: the policy leaves the states the log holds */
      var g2 = layer(s), ex = 628, ey = 138, rand = IE437.rng(SEED + 41);
      E('path', { d: 'M' + (ex - 62) + ' ' + ey + ' a62 38 0 1 0 124 0 a62 38 0 1 0 -124 0Z', fill: GREEN, 'fill-opacity': .1, stroke: GREEN, 'stroke-width': 1.3, 'stroke-dasharray': '4 3' }, g2);   /* IE437.el makes no <ellipse> */
      for (i = 0; i < 22; i++) { var a = 6.283 * rand(), r = Math.sqrt(rand()); E('circle', { cx: ex + 52 * r * Math.cos(a), cy: ey + 30 * r * Math.sin(a), r: 2.4, fill: GREEN }, g2); }
      word(g2, ex, ey + 56, 'the logged states', { 'text-anchor': 'middle', 'font-size': 11, fill: GREEN });
      var pp = [[ex - 20, ey + 10], [ex + 22, ey - 4], [ex + 64, ey - 14], [ex + 104, ey - 38], [ex + 140, ey - 56]];
      for (i = 0; i < pp.length - 1; i++) {
        var dx = pp[i + 1][0] - pp[i][0], dy = pp[i + 1][1] - pp[i][1], d = Math.sqrt(dx * dx + dy * dy);
        arrow(g2, pp[i][0] + 5 * dx / d, pp[i][1] + 5 * dy / d, pp[i + 1][0] - 3 * dx / d, pp[i + 1][1] - 3 * dy / d, BLUE, { 'stroke-width': 2.2 });
      }
      pp.forEach(function (p, q) { if (q < pp.length - 1) E('circle', { cx: p[0], cy: p[1], r: 3.4, fill: '#fff', stroke: BLUE, 'stroke-width': 1.7 }, g2); });
      word(g2, BX[2] + BW / 2 - 8, ey + 82, 'the policy is tested where the log has no states', { 'text-anchor': 'middle', 'font-size': 12, fill: BLUE, 'font-weight': 600 });
    }
    word(g, W / 2, H - 8, 'the shape of Park et al. (2024), Fig. 1; not its data', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
  }

  /* ============================================================ horizon ============================================================ */
  var STY4 = [{ w: 1.6, d: '1 4.5' }, { w: 1.6, d: '7 4' }, { w: 1.9, d: '13 4 2 4' }, { w: 2.6, d: null }];   /* explosion's four line styles */
  function noise(rand, K, win) {                           /* K + 1 values of smoothed unit noise */
    var gs = gaussOf(rand), raw = [], out = [], i, j;
    for (i = 0; i <= K + 2 * win; i++) raw.push(gs());
    for (i = 0; i <= K; i++) { var a = 0; for (j = 0; j <= 2 * win; j++) a += raw[i + j]; out.push(a / Math.sqrt(2 * win + 1)); }
    return out;
  }
  function drawHorizon(k) {
    var W = 720, H = 258, s = svg(W, H), g = layer(s);
    var px = 70, pw = 610, py = 16, ph = 164, K = 90, i, j;
    function X(L) { return px + (L - 6) / 3 * pw; }
    function Y(v) { return py + ph - v / 100 * ph; }
    E('rect', { x: px, y: py, width: pw, height: ph, fill: PANEL, stroke: PANEL2 }, g);
    [0, 25, 50, 75, 100].forEach(function (v) {
      if (v && v < 100) E('line', { x1: px, x2: px + pw, y1: Y(v), y2: Y(v), stroke: INK, 'stroke-opacity': .07 }, g);
      if (v % 50 === 0) word(g, px - 7, Y(v) + 3.5, v + '%', { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE });
    });
    for (i = 6; i <= 9; i++) {
      if (i > 6 && i < 9) E('line', { x1: X(i), x2: X(i), y1: py, y2: py + ph, stroke: INK, 'stroke-opacity': .07 }, g);
      tx(g, X(i), py + ph + 18, '10^{' + i + '}', { 'text-anchor': i === 6 ? 'start' : i === 9 ? 'end' : 'middle', 'font-size': 12, fill: SLATE });
    }
    word(g, 22, py + ph / 2, 'success rate', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE, transform: 'rotate(-90 22 ' + (py + ph / 2) + ')' });
    word(g, px + pw / 2, py + ph + 38, 'transitions in the log, a logarithmic axis', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
    function curve(gp, vals, st) {
      var at = { stroke: BLUE, 'stroke-width': st.w }; if (st.d) at['stroke-dasharray'] = st.d;
      path(gp, vals.map(function (v, q) { return [px + q / K * pw, Y(v)]; }), at);
    }
    /* four standard methods: a thousand times more data, and the success rate does not move */
    var g0 = layer(s, k >= 1 ? .5 : 1), FLAT = [9, 17, 25, 32];
    for (i = 0; i < 4; i++) {
      var r1 = IE437.rng(SEED + 21 + i), nz = noise(r1, K, 5), p1 = 6.283 * r1(), v0 = [];
      for (j = 0; j <= K; j++) v0.push(Math.max(3, Math.min(37, FLAT[i] + 2.2 * Math.sin(6.283 * 1.3 * j / K + p1) + 1.6 * nz[j])));
      curve(g0, v0, STY4[i]);
    }
    word(g0, X(6.08), Y(44), 'four standard methods', { 'font-size': 12, fill: BLUE, 'font-weight': 600 });
    if (k >= 1) {
      /* the same four with a shorter horizon: now more data helps */
      var g1 = layer(s), START = [10, 18, 24, 30], END = [62, 74, 85, 94];
      for (i = 0; i < 4; i++) {
        var r2 = IE437.rng(SEED + 31 + i), n2 = noise(r2, K, 5), v1 = [];
        for (j = 0; j <= K; j++) { var t = j / K, up = t * t * (3 - 2 * t); v1.push(START[i] + (END[i] - START[i]) * Math.pow(up, .85) + 1.4 * n2[j] * Math.min(1, 5 * t)); }
        curve(g1, v1, { w: 2.3, d: null });
      }
      word(g1, X(7.55), Y(84), 'a shorter horizon', { 'text-anchor': 'end', 'font-size': 12, fill: BLUE, 'font-weight': 600 });
    }
    word(g, W / 2, H - 8, 'the shape of Park et al. (2025), Figs. 3 and 9; not its data', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
  }

  /* ============================================================ reweight ============================================================ */
  function drawReweight(k) {
    /* three rows of ten shifts, each counted: the log as the operator produced it, the ten the new policy would have
       produced (the number wanted, which cannot be measured), and the log's own ten rows counted with their weights */
    var W = 780, H = 262, s = svg(W, H), g = layer(s);
    var BW = 44, GAP = 5, BH = 30, X0 = 30, RX = X0 + 10 * BW + 9 * GAP + 26, i;
    /* a row of ten shifts: kinds[i] is 'A' (outcome 1) or 'B' (outcome 3); c colours the outline, wts writes a weight over each box */
    function row(gp, y, kinds, c, wts) {
      for (i = 0; i < 10; i++) {
        var x = X0 + i * (BW + GAP), isB = kinds[i] === 'B';
        E('rect', { x: x, y: y, width: BW, height: BH, rx: 6, fill: c, 'fill-opacity': isB ? .22 : .07, stroke: c, 'stroke-width': 1.4 }, gp);
        word(gp, x + 7, y + 12, kinds[i], { 'font-size': 10, fill: c, 'font-weight': 600 });
        word(gp, x + BW / 2 + 3, y + BH / 2 + 5, isB ? '3' : '1', { 'text-anchor': 'middle', 'font-size': 13.5, fill: INK, 'font-weight': 600 });
        if (wts) word(gp, x + BW / 2, y - 5, '×' + wts[isB ? 1 : 0], { 'text-anchor': 'middle', 'font-size': 10, fill: BLUE, 'font-weight': 600 });
      }
    }
    function label(gp, y, str, c) { word(gp, X0, y, str, { 'font-size': 12, fill: c, 'font-weight': 600 }); }
    function result(gp, y, str, c, sub) {
      word(gp, RX, y, str, { 'font-size': 12.5, fill: c, 'font-weight': 700 });
      if (sub) word(gp, RX, y + 16, sub, { 'font-size': 11, fill: SLATE });
    }
    var LOG = 'AAAAAAAABB'.split(''), NEW = 'ABBBBBBBBB'.split('');
    /* row 1: the log */
    var Y1 = 30;
    label(g, Y1 - 10, 'the log: the operator chose set-point A on 8 shifts in 10, B on 2', GREEN);
    row(g, Y1, LOG, GREEN);
    result(g, Y1 + 15, 'average (8·1 + 2·3)/10 = 1.4', GREEN, 'outcome 1 at A, 3 at B');
    if (k >= 1) {
      /* row 2: the ten shifts the new policy would have produced */
      var g1 = layer(s), Y2 = 112;
      label(g1, Y2 - 10, 'the new policy would choose A on 1 shift in 10, B on 9', BLUE);
      row(g1, Y2, NEW, BLUE);
      result(g1, Y2 + 15, 'value (1·1 + 9·3)/10 = 2.8', BLUE, 'wanted, and cannot be run to find out');
    }
    if (k >= 2) {
      /* row 3: the log's own rows, each counted new probability over old */
      var g2 = layer(s), Y3 = 212;
      label(g2, Y3 - 24, 'the same ten logged shifts, each counted new probability over old: A ×0.1/0.8, B ×0.9/0.2', BLUE);
      row(g2, Y3, LOG, GREEN, ['0.125', '4.5']);
      result(g2, Y3 + 15, '(8·0.125·1 + 2·4.5·3)/10 = 2.8', BLUE, 'the same number, from the log alone');
    }
  }

  /* ============================================================ support ============================================================ */
  function drawSupport(k) {
    var W = 760, H = 240, s = svg(W, H), g = layer(s);
    var px = 50, pw = 660, base = 168, top = 34, K = 160, j;
    function X(a) { return px + a * pw; }
    function hump(c, sd, hgt, col) {
      var pts = [];
      for (j = 0; j <= K; j++) { var a = j / K, v = Math.exp(-.5 * Math.pow((a - c) / sd, 2)); pts.push([X(a), base - hgt * v]); }
      E('path', { d: 'M' + X(0) + ' ' + base + pts.map(function (p) { return 'L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join('') + 'L' + X(1) + ' ' + base + 'Z', fill: col, 'fill-opacity': .13 }, g);
      path(g, pts, { stroke: col, 'stroke-width': 2.2 });
    }
    var GC = .3, GS = .085, BC = .5, BS = .115;
    var lo = GC + 2.7 * GS, hi = BC + 2.7 * BS;              /* past lo the operator has no mass; up to hi the new policy still has */
    if (k >= 1) {
      E('rect', { x: X(lo), y: top - 14, width: X(hi) - X(lo), height: base - top + 14, fill: RED, 'fill-opacity': .1 }, g);
      word(g, (X(lo) + X(hi)) / 2, top + 4, 'no logged action here', { 'text-anchor': 'middle', 'font-size': 12, fill: RED, 'font-weight': 600 });
    }
    hump(GC, GS, 116, GREEN); hump(BC, BS, 86, BLUE);
    E('line', { x1: px, x2: px + pw, y1: base, y2: base, stroke: INK, 'stroke-width': 1.3 }, g);
    word(g, px + pw, base + 16, 'the action', { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE });
    word(g, X(GC) - 62, top + 34, 'the operator’s actions', { 'text-anchor': 'end', 'font-size': 12, fill: GREEN, 'font-weight': 600 });
    word(g, X(BC) - 12, base - 96, 'the new policy’s actions', { 'font-size': 12, fill: BLUE, 'font-weight': 600 });
    if (k >= 2) {
      brace(g, X(lo), X(hi), base + 6, RED);
      word(g, W / 2, base + 44, 'the estimate comes out the same whatever these actions would have paid', { 'text-anchor': 'middle', 'font-size': 12.5, fill: RED, 'font-weight': 600 });
    }
  }

  /* ============================================================ dip ============================================================ */
  function drawDip(k) {
    var W = 760, H = 250, s = svg(W, H), g = layer(s);
    var px = 70, pw = 650, py = 14, ph = 138, K = 130, HALF = K / 2, j;
    function Y(v) { return py + ph - v / 100 * ph; }
    function XJ(q) { return px + q / K * pw; }
    E('rect', { x: px, y: py, width: pw, height: ph, fill: PANEL, stroke: PANEL2 }, g);
    [0, 50, 100].forEach(function (v) {
      if (v === 50) E('line', { x1: px, x2: px + pw, y1: Y(v), y2: Y(v), stroke: INK, 'stroke-opacity': .07 }, g);
      word(g, px - 7, Y(v) + 3.5, v + '%', { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE });
    });
    word(g, 22, py + ph / 2, 'success rate', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE, transform: 'rotate(-90 22 ' + (py + ph / 2) + ')' });
    word(g, px + pw, py + ph + 16, 'training steps', { 'text-anchor': 'end', 'font-size': 10.5, fill: SLATE });
    E('line', { x1: XJ(HALF), x2: XJ(HALF), y1: py, y2: py + ph, stroke: INK, 'stroke-opacity': .55, 'stroke-width': 1.3, 'stroke-dasharray': '5 4' }, g);
    word(g, XJ(HALF) - 10, py + 16, 'offline', { 'text-anchor': 'end', 'font-size': 11.5, fill: SLATE, 'font-weight': 600, 'letter-spacing': '.06em' });
    word(g, XJ(HALF) + 10, py + 16, 'online', { 'font-size': 11.5, fill: SLATE, 'font-weight': 600, 'letter-spacing': '.06em' });
    var ra = IE437.rng(SEED + 51), na = noise(ra, K, 4), rb = IE437.rng(SEED + 52), nb = noise(rb, K, 4), off = [], dip = [], kept = [];
    for (j = 0; j <= K; j++) {
      var t = j / HALF, u = (j - HALF) / HALF;               /* t runs 0 … 1 offline, u runs 0 … 1 online */
      var v = j <= HALF ? 58 * (1 - Math.exp(-4.2 * t)) / (1 - Math.exp(-4.2)) + 1.3 * na[j] * Math.min(1, 6 * t) : 0;
      if (j <= HALF) off.push(v);
      if (j >= HALF) {
        var start = off[HALF];
        dip.push(j === HALF ? start : 22 + (start - 22) * Math.exp(-u / .035) + 50 * (1 - Math.exp(-2.1 * u)) / (1 - Math.exp(-2.1)) * Math.pow(u, 1.25) + 1.5 * na[j]);
        kept.push(j === HALF ? start : start + (93 - start) * (1 - Math.exp(-3.2 * u)) / (1 - Math.exp(-3.2)) + 1.2 * nb[j] * Math.min(1, 8 * u));
      }
    }
    function line(vals, j0, w) { path(g, vals.map(function (v, q) { return [XJ(j0 + q), Y(v)]; }), { stroke: BLUE, 'stroke-width': w }); }
    line(off, 0, 2); line(dip, HALF, 2);
    if (k >= 1) line(kept, HALF, 3.4);
    /* the two curves named under the chart, each beside a sample of its line */
    var ly = py + ph + 44;
    E('line', { x1: px, x2: px + 26, y1: ly - 4, y2: ly - 4, stroke: BLUE, 'stroke-width': 2, 'stroke-linecap': 'round' }, g);
    word(g, px + 34, ly, 'a value trained to be pessimistic starts too low: the policy is unlearned before it improves', { 'font-size': 11.5, fill: BLUE });
    if (k >= 1) {
      E('line', { x1: px, x2: px + 26, y1: ly + 16, y2: ly + 16, stroke: BLUE, 'stroke-width': 3.4, 'stroke-linecap': 'round' }, g);
      word(g, px + 34, ly + 20, 'its scale kept honest, or half of every batch taken from the log', { 'font-size': 11.5, fill: BLUE, 'font-weight': 600 });
    }
    word(g, W / 2, H - 8, 'the shape of Nakamoto et al. (2023), Figs. 1 and 3; not its data', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
  }

  /* ============================================================ chain ============================================================ */
  function drawChain(k) {
    var W = 780, H = 236, s = svg(W, H);
    var SY = 80, RS = 17, SX = [70, 232, 394, 556], FX = 690, FR = 10, FY = [SY - 46, SY, SY + 46], ARG = 0, VY = 150, EY = 178, i;
    var big = E('marker', { id: uid + 'B', viewBox: '0 0 10 10', refX: 9, refY: 5, markerUnits: 'userSpaceOnUse', markerWidth: 12, markerHeight: 12, orient: 'auto' }, s.querySelector('defs'));
    E('path', { d: 'M0 0L10 5L0 10Z', fill: GREEN }, big);
    function edge(gp, x1, y1, r1, x2, y2, r2, c, extra) {
      var dx = x2 - x1, dy = y2 - y1, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
      return arrow(gp, x1 + ux * (r1 + 2), y1 + uy * (r1 + 2), x2 - ux * (r2 + 3), y2 - uy * (r2 + 3), c, extra);
    }
    /* the logged episode: four states and three taken transitions, every one a row of the log */
    var g0 = layer(s);
    for (i = 0; i < 3; i++) {
      edge(g0, SX[i], SY, RS, SX[i + 1], SY, RS, GREEN, { 'stroke-width': 2.6, 'marker-end': 'url(#' + uid + 'B)' });
      mix(g0, (SX[i] + SX[i + 1]) / 2, SY - 9, ['$a_' + i, ', ', '$r_' + i], { 'text-anchor': 'middle', 'font-size': 11, fill: GREEN });
    }
    SX.forEach(function (x, t) {
      E('circle', { cx: x, cy: SY, r: RS, fill: '#fff', stroke: BLUE, 'stroke-width': 1.7 }, g0);
      tx(g0, x, SY + 4.5, 's_' + t, { 'text-anchor': 'middle', 'font-size': 12 });
      tx(g0, x, VY, 'Q(s_' + t + ',a_' + t + ')', { 'text-anchor': 'middle', 'font-size': 11.5 });
    });
    var bx0 = SX[0] - RS - 3, bx1 = SX[3] + RS + 3, by = SY - RS - 14;
    path(g0, [[bx0, by + 6], [bx0, by], [bx1, by], [bx1, by + 6]], { stroke: GREEN, 'stroke-width': 1.5 });
    word(g0, (bx0 + bx1) / 2, by - 8, 'given: four rows of one logged episode', { 'text-anchor': 'middle', 'font-size': 12, fill: GREEN, 'font-weight': 600 });
    /* at s_3 the max reads three actions; nobody took the one it picks */
    FY.forEach(function (y, j) {
      var best = j === ARG;
      edge(g0, SX[3], SY, RS, FX, y, FR, RED, { 'stroke-width': best ? 2.2 : 1.3, opacity: best ? 1 : .6 });
      E('circle', { cx: FX, cy: y, r: FR, fill: '#fff', stroke: GREEN, 'stroke-width': 1.5, 'stroke-dasharray': '4 3' }, g0);
    });
    var a0 = Math.atan2(FY[0] - SY, FX - SX[3]) - 0.16, a1 = Math.atan2(FY[2] - SY, FX - SX[3]) + 0.16, AR = 34;
    E('path', { d: 'M' + (SX[3] + AR * Math.cos(a0)).toFixed(1) + ' ' + (SY + AR * Math.sin(a0)).toFixed(1) + ' A' + AR + ' ' + AR + ' 0 0 1 ' + (SX[3] + AR * Math.cos(a1)).toFixed(1) + ' ' + (SY + AR * Math.sin(a1)).toFixed(1), fill: 'none', stroke: RED, 'stroke-width': 1.6 }, g0);
    word(g0, SX[3] + AR + 4, SY + 4, 'max', { 'font-size': 11, fill: RED, 'font-weight': 600 });
    word(g0, FX, FY[0] - FR - 9, 'generated', { 'text-anchor': 'middle', 'font-size': 12, fill: RED, 'font-weight': 600 });
    /* step 1: the fit's error at the action the max picks */
    if (k >= 1) {
      var g1 = layer(s);
      E('circle', { cx: FX, cy: FY[ARG], r: FR + 5, fill: 'none', stroke: RED, 'stroke-width': 1.8 }, g1);
      tx(g1, FX + FR + 10, FY[ARG] + 4, '+ε', { 'font-size': 12.5, fill: RED });
      word(g1, FX, FY[2] + FR + 17, 'selected by the max', { 'text-anchor': 'middle', 'font-size': 11.5, fill: RED, 'font-weight': 600 });
    }
    /* steps 2 and 3: the error enters the target of s_2, then of s_1 and s_0 */
    var INC = ['+γ^{3}ε', '+γ^{2}ε', '+γε'];
    function copy(gp, from, to, lbl) {
      arrow(gp, from, EY - 4, to, EY - 4, RED, { 'stroke-width': 1.6 });
      tx(gp, SX[lbl], EY + 18, INC[lbl], { 'text-anchor': 'middle', 'font-size': 12.5, fill: RED });
    }
    if (k >= 2) {
      var g2 = layer(s);
      copy(g2, FX - 30, SX[2] + 34, 2);
      word(g2, (FX + SX[2]) / 2, EY - 10, 'copied into the target of s₂', { 'text-anchor': 'middle', 'font-size': 11.5, fill: RED, 'font-weight': 600 });
    }
    if (k >= 3) {
      var g3 = layer(s);
      copy(g3, SX[2] - 34, SX[1] + 34, 1); copy(g3, SX[1] - 34, SX[0] + 34, 0);
      word(g3, (SX[0] + SX[2]) / 2, EY - 10, 'and into every earlier state', { 'text-anchor': 'middle', 'font-size': 11.5, fill: RED, 'font-weight': 600 });
      word(g3, W / 2, H - 8, 'Lecture 5 stopped at the first arrow: one decision, the error selected once', { 'text-anchor': 'middle', 'font-size': 12.5, fill: RED, 'font-weight': 600 });
    }
  }

  /* ============================================================ gain ============================================================ */
  function drawGain(k) {
    var W = 780, H = 262, s = svg(W, H), g = layer(s);
    var PW = 350, PH = 176, PY = 30, LX = 24, RX = 414;
    function title(x, str) { word(g, x + PW / 2, 18, str, { 'text-anchor': 'middle', 'font-size': 12.5, fill: INK, 'font-weight': 600 }); }
    /* ---- left: Lecture 5, one decision ---- */
    title(LX, 'Lecture 5: one decision');
    E('rect', { x: LX, y: PY, width: PW, height: PH, fill: PANEL, stroke: PANEL2 }, g);
    word(g, LX + PW / 2, PY + PH + 16, 'design', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE });
    word(g, LX - 10, PY + PH / 2, 'value', { 'text-anchor': 'middle', 'font-size': 10.5, fill: SLATE, transform: 'rotate(-90 ' + (LX - 10) + ' ' + (PY + PH / 2) + ')' });
    var DES = [[0.08, 0.22], [0.17, 0.40], [0.27, 0.30], [0.36, 0.54], [0.46, 0.44], [0.62, 0.68], [0.52, 0.26], [0.86, 0.34]], BEST = 5;
    function X(u) { return LX + 18 + u * (PW - 36); }
    function Y(v) { return PY + PH - 16 - v * (PH - 40); }
    DES.forEach(function (d) { E('circle', { cx: X(d[0]), cy: Y(d[1]), r: 4, fill: GREEN, stroke: '#fff', 'stroke-width': .8 }, g); });
    var bx = X(DES[BEST][0]), byy = Y(DES[BEST][1]);
    E('circle', { cx: bx, cy: byy, r: 8, fill: 'none', stroke: GREEN, 'stroke-width': 2 }, g);
    word(g, bx + 13, byy + 4, 'best logged design', { 'font-size': 11.5, fill: GREEN, 'font-weight': 600 });
    if (k >= 1) {
      var g1 = layer(s), nx = X(0.70), ny = Y(0.84);
      arrow(g1, bx + 7, byy - 7, nx - 6, ny + 6, BLUE, { 'stroke-width': 2 });
      E('circle', { cx: nx, cy: ny, r: 6.5, fill: 'none', stroke: BLUE, 'stroke-width': 2.2 }, g1);
      word(g1, nx - 12, ny + 4, 'a little better, near the data', { 'text-anchor': 'end', 'font-size': 11.5, fill: BLUE, 'font-weight': 600 });
      word(g1, LX + PW / 2, H - 8, 'one decision: nothing to join', { 'text-anchor': 'middle', 'font-size': 12.5, fill: INK, 'font-weight': 600 });
    }
    /* ---- right: today, the stitching diamond of offline-stitch ---- */
    title(RX, 'today: a sequence of decisions');
    var SC = 0.66, OX = RX + 12 - 56 * SC, OY = PY + 10 - 50 * SC + 22;
    var NODE = [['S', 56, 138], ['A₁', 176, 50], ['A₂', 176, 226], ['M', 296, 138], ['B₁', 416, 50], ['B₂', 416, 226], ['G', 520, 138]].map(function (n) { return { n: n[0], x: OX + n[1] * SC, y: OY + n[2] * SC }; });
    var EDGE = [[0, 1, 1, 1], [0, 2, 4, 2], [1, 3, 1, 1], [2, 3, 1, 2], [3, 4, 4, 1], [3, 5, 1, 2], [4, 6, 1, 1], [5, 6, 1, 2]];   /* from, to, cost, which log drove it */
    var JOIN = { '0-1': 1, '1-3': 1, '3-5': 1, '5-6': 1 }, NR = 14;
    EDGE.forEach(function (e) {
      var A = NODE[e[0]], B = NODE[e[1]], on = !!JOIN[e[0] + '-' + e[1]], c = k >= 1 ? (on ? BLUE : SLATE) : (e[3] === 1 ? SLATE : AMBER);
      var dx = B.x - A.x, dy = B.y - A.y, L = Math.sqrt(dx * dx + dy * dy), ux = dx / L, uy = dy / L;
      var x1 = A.x + ux * (NR + 2), y1 = A.y + uy * (NR + 2), x2 = B.x - ux * (NR + 3), y2 = B.y - uy * (NR + 3);
      var op = k >= 1 && !on ? .3 : 1;
      arrow(g, x1, y1, x2, y2, c, { 'stroke-width': k >= 1 && on ? 3.2 : 2.2, opacity: op });
      word(g, (x1 + x2) / 2, (y1 + y2) / 2 + ((y1 + y2) / 2 < NODE[3].y ? -9 : 17), '−' + e[2], { 'text-anchor': 'middle', 'font-size': 11, fill: c, 'font-weight': 700, 'font-family': 'IBM Plex Mono, monospace', opacity: op });
    });
    NODE.forEach(function (v, i) {
      E('circle', { cx: v.x, cy: v.y, r: NR, fill: i === 3 ? PANEL2 : '#fff', stroke: i === 3 ? INK : SLATE, 'stroke-width': i === 3 ? 2 : 1.2 }, g);
      word(g, v.x, v.y + 4.5, v.n, { 'text-anchor': 'middle', 'font-size': 12.5, fill: INK, 'font-weight': 700 });
    });
    if (k === 0) {
      word(g, NODE[1].x, NODE[1].y - NR - 10, 'log 1, cost 7', { 'text-anchor': 'middle', 'font-size': 11, fill: SLATE, 'font-weight': 600 });
      word(g, NODE[2].x, NODE[2].y + NR + 17, 'log 2, cost 7', { 'text-anchor': 'middle', 'font-size': 11, fill: AMBER, 'font-weight': 600 });
    } else {
      var g2 = layer(s);
      word(g2, NODE[3].x, NODE[2].y + NR + 17, 'cost 4: better than either logged run', { 'text-anchor': 'middle', 'font-size': 11.5, fill: BLUE, 'font-weight': 600 });
      word(g2, RX + PW / 2, H - 8, 'every step of it was logged; the backup at M joined them', { 'text-anchor': 'middle', 'font-size': 12.5, fill: BLUE, 'font-weight': 600 });
    }
  }

  /* ============================================================ pushpull ============================================================ */
  function drawPushpull(k) {
    /* two actions at one state: the operator chose them 50:50, the new policy 80:20; CQL moves each value by −α(π/π_β − 1) */
    var VAL = opts.variant === 'value';
    if (VAL) k += 2;                                   /* slide 54 starts where slide 53 ended */
    var W = 780, H = 250, s = svg(W, H), g = layer(s);
    var LX = 24, LW = 320, RX = 414, RW = 342, PY = 30, PH = 160;
    function title(x, w, str) { word(g, x + w / 2, 18, str, { 'text-anchor': 'middle', 'font-size': 12.5, fill: INK, 'font-weight': 600 }); }
    /* ---- left: how often each action is chosen ---- */
    title(LX, LW, 'how often each action is chosen at s');
    E('rect', { x: LX, y: PY, width: LW, height: PH, fill: PANEL, stroke: PANEL2 }, g);
    var BASE = PY + PH - 22, HMAX = 108, BW = 34, AX = [LX + 100, LX + 230];
    E('line', { x1: LX + 14, y1: BASE, x2: LX + LW - 14, y2: BASE, stroke: SLATE, 'stroke-width': 1 }, g);
    var PB = [0.5, 0.5], PP = [0.8, 0.2];
    AX.forEach(function (x, i) {
      var hb = PB[i] * HMAX, hp = PP[i] * HMAX;
      E('rect', { x: x - BW - 3, y: BASE - hb, width: BW, height: hb, fill: GREEN, 'fill-opacity': .22, stroke: GREEN, 'stroke-width': 1.4 }, g);
      E('rect', { x: x + 3, y: BASE - hp, width: BW, height: hp, fill: BLUE, 'fill-opacity': .18, stroke: BLUE, 'stroke-width': 1.4 }, g);
      word(g, x - BW / 2 - 3, BASE - hb - 5, String(PB[i]), { 'text-anchor': 'middle', 'font-size': 11.5, fill: GREEN, 'font-weight': 600 });
      word(g, x + BW / 2 + 3, BASE - hp - 5, String(PP[i]), { 'text-anchor': 'middle', 'font-size': 11.5, fill: BLUE, 'font-weight': 600 });
      word(g, x, BASE + 15, i ? 'action B' : 'action A', { 'text-anchor': 'middle', 'font-size': 11.5, fill: INK, 'font-weight': 600 });
    });
    mix(g, LX + 14, PY + 16, ['$\\pi_\\beta', '  the operator'], { 'font-size': 11.5, fill: GREEN, 'font-weight': 600 });
    mix(g, LX + LW - 14, PY + 16, ['$\\pi', '  the new policy'], { 'font-size': 11.5, fill: BLUE, 'font-weight': 600, 'text-anchor': 'end' });
    /* ---- right: the critic's value of each action ---- */
    title(RX, RW, 'the critic’s value of each action');
    E('rect', { x: RX, y: PY, width: RW, height: PH, fill: PANEL, stroke: PANEL2 }, g);
    var YT = PY + 78, DY = 44, QX = [RX + 118, RX + 258], TW = 46;
    QX.forEach(function (x, i) {
      E('line', { x1: x - TW, y1: YT, x2: x + TW, y2: YT, stroke: SLATE, 'stroke-width': 1.6, 'stroke-dasharray': '5 3' }, g);
      word(g, x, PY + PH - 7, i ? 'action B' : 'action A', { 'text-anchor': 'middle', 'font-size': 11.5, fill: INK, 'font-weight': 600 });
    });
    mix(g, RX + 12, YT - 6, ['the target ', '$y'], { 'font-size': 11.5, fill: SLATE });
    if (k >= 1) {
      var g1 = layer(s);
      /* the ratio under each pair of bars, and the move it buys */
      mix(g1, AX[0], BASE + 34, ['$\\pi/\\pi_\\beta=1.6'], { 'text-anchor': 'middle', 'font-size': 11.5, fill: RED, 'font-weight': 600 });
      mix(g1, AX[1], BASE + 34, ['$\\pi/\\pi_\\beta=0.4'], { 'text-anchor': 'middle', 'font-size': 11.5, fill: RED, 'font-weight': 600 });
      [[0, 1], [1, -1]].forEach(function (p) {
        var x = QX[p[0]], dir = p[1], y2 = YT + dir * DY;
        arrow(g1, x, YT + dir * 4, x, y2 - dir * 5, RED, { 'stroke-width': 2.2 });
        E('line', { x1: x - TW, y1: y2, x2: x + TW, y2: y2, stroke: INK, 'stroke-width': 2.2 }, g1);
        mix(g1, x + TW + 8, YT + dir * DY / 2 + 4, [dir > 0 ? '−0.6' : '+0.6', '$\\alpha'], { 'font-size': 12, fill: RED, 'font-weight': 600 });
        hat(g1, x + TW + 8, y2 + 4, 'Q', { 'font-size': 12, fill: INK });
      });
      word(g1, RX + RW / 2, PY + 16, 'pushed down where the policy looks more, lifted where it looks less', { 'text-anchor': 'middle', 'font-size': 11.5, fill: RED, 'font-weight': 600 });
    }
    if (k >= 2) mix(s, W / 2, H - 28, ['the log’s average, 50:50:  0.5(−0.6', '$\\alpha', ') + 0.5(+0.6', '$\\alpha', ') = 0:  nothing moves on the log'], { 'text-anchor': 'middle', 'font-size': 12.5, fill: GREEN, 'font-weight': 600 });
    if (k >= 3) mix(s, W / 2, H - 8, ['the policy’s average, 80:20:  0.8(−0.6', '$\\alpha', ') + 0.2(+0.6', '$\\alpha', ') = −0.36', '$\\alpha', ':  what the critic says of ', '$\\pi', ' is lower'], { 'text-anchor': 'middle', 'font-size': 12.5, fill: BLUE, 'font-weight': 600 });
  }

  var DRAW = { loop: drawLoop, explosion: drawExplosion, tokens: drawTokens, luck: drawLuck, chain: drawChain, gain: drawGain, pushpull: drawPushpull,
    arms: drawArms, expectile: drawExpectile, mopo: drawMopo, bottlenecks: drawBottlenecks, horizon: drawHorizon, reweight: drawReweight, support: drawSupport, dip: drawDip };
  var STEPS = { loop: 2, explosion: 1, tokens: 2, luck: 2, chain: 3, gain: 1, pushpull: 2, arms: 2, expectile: 0, mopo: 2, bottlenecks: 2, horizon: 1, reweight: 2, support: 2, dip: 1 };
  var draw = DRAW[MODE] || drawLoop, n = STEPS[MODE] == null ? 1 : STEPS[MODE];
  if (MODE === 'pushpull' && opts.variant === 'value') n = 1;   /* slide 54 starts with slide 53's picture complete and adds one line */
  if (MODE === 'luck' && !ASK) n = 0;
  function render(i) { mount.innerHTML = ''; draw(Math.max(0, Math.min(n, i | 0))); }
  if (MODE === 'expectile') {                     /* not stepped: the slider is the control; the PDF shows τ = 0.9 */
    dial = IE437.slider(host.querySelector('[data-sl]'), { label: 'expectile τ', min: 0, max: TAUS.length - 1, step: 1, value: TAU0,
      fmt: function (i) { return String(TAUS[i]); }, on: function (i) { tauI = i; render(0); } });
    render(0);
    return { steps: 0, step: function () { }, reset: function () { tauI = TAU0; dial.set(TAU0, false); render(0); },
      finish: function () { tauI = TAUS.indexOf(0.9); dial.set(tauI, false); render(0); } };
  }
  render(0);
  return { steps: n, step: function (i) { render(i); }, reset: function () { render(0); }, finish: function () { render(n); } };
});
