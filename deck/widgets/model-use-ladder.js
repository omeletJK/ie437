/* ============================================================
   widget: model-use-ladder
   A redrawing of the organising figure of the source deck
   (pp. 2-8): four ways to get from data to a decision, with the
   dynamics model made progressively less explicit. The deck walks
   it one row at a time; so does this. Nothing is simulated — the
   picture *is* the argument, and the two bars on the right read
   off the trade the act is about.

   Options (2026-11-28). {"lit": [...]} opens an act with the current row or
   arrow lit, as the source walks the figure on pp. 3–8: keys "oc" (row 1
   whole), "two-fit" (row 2, the Data → Model arrow and its two boxes),
   "two-plan" (row 2, Model → Planning), "two-policy" (row 2, Model →
   Policy), "e2e" (row 3 whole), "mf" (row 4 whole), "all". Everything not
   named is drawn at 0.35 opacity, the named parts at full strength with a
   slightly thicker stroke; the selected row follows the first lit row, and
   the row the buttons select is always drawn at full strength (2026-11-30:
   a selected row inside a dimmed group read as the one NOT being taught).
   Boxes are tinted, not filled: colour at .12 with a coloured stroke and ink
   text, as plan-pictures draws its plates; arrows are ink.
   {"tag": "today"} prints that word in blue beside each lit row (with
   "all", beside the selected row only). Without "lit" the widget draws
   exactly as before.
   ============================================================ */
IE437.widget('model-use-ladder', function (host, opts) {
  var E = IE437.el;
  var INK = '#16181D', BLUE = '#2563EB', GREEN = '#16A34A', RED = '#D64545', SLATE = '#64748B';
  opts = opts || {};
  var LIT = null, TAG = null, ROWLIT = { oc: 0, 'two-fit': 1, 'two-plan': 1, 'two-policy': 1, e2e: 2, mf: 3 };
  if (opts.lit) { LIT = {}; [].concat(opts.lit).forEach(function (k) { LIT[k] = 1; }); TAG = opts.tag ? String(opts.tag) : null; }
  function rowLit(i) {          /* 'all' | 'part' | 'none', or null when lit is not in use */
    if (!LIT) return null;
    if (LIT.all) return 'all';
    var any = false, whole = false, k;
    for (k in ROWLIT) if (LIT[k] && ROWLIT[k] === i) { any = true; if (k.indexOf('two-') !== 0) whole = true; }
    return whole ? 'all' : (any ? 'part' : 'none');
  }

  var ROWS = [
    { key: 'oc',  name: 'Analytical Optimal Control', sub: '',
      data: false, model: 'Analytical\ndynamic model', kind: 'given', plan: true, policy: true,
      where: 'Lecture 9', struct: 1.00, risk: 0.10,
      note: 'The model is <b>handed to you</b>, no data needed.<br>Riccati, HJB, Pontryagin, solved exactly.' },
    { key: 'two', name: '2-stage Model-Based RL', sub: 'model building + planning / control',
      data: true, model: 'Data-driven\ndynamic model', kind: 'fit', plan: true, policy: true,
      where: 'Acts 2 and 4', struct: 0.78, risk: 0.85,
      note: 'Fit <b>f<sub>&theta;</sub></b> to transitions, then plan inside it.<br>The loss is <b>prediction</b>, not the task.<br>Task-independent, data-dependent.' },
    { key: 'e2e', name: 'End-to-end Model-Based RL', sub: 'dynamics as an inductive bias',
      data: true, model: 'Inductive biases\non dynamics', kind: 'bias', plan: true, policy: true,
      where: 'Act 3', struct: 0.55, risk: 0.45,
      note: 'Dynamics are <b>baked into the architecture</b>.<br>The whole thing trains on the <b>task</b> loss.<br>Differentiable MPC lives here.' },
    { key: 'mf',  name: 'Model-Free RL', sub: '',
      data: true, model: 'dynamic model', kind: 'deleted', plan: false, policy: true,
      where: 'Lectures 8 and 10', struct: 0.06, risk: 0.05,
      note: 'The model is <b>deleted</b>.<br>Nothing to get wrong, nothing to plan in.<br>So the planning box is gone.<br>The price is paid in samples.' }
  ];

  var sel = 1;
  if (LIT && !LIT.all) { var k0; for (k0 in ROWLIT) if (LIT[k0]) { sel = ROWLIT[k0]; break; } }
  var sel0 = sel;

  host.innerHTML =
    '<div class="wbar"><span class="wt">How much of the world do you make explicit</span>' +
    '<span class="wspacer"></span>' +
    ROWS.map(function (r, i) {
      return '<button class="wb" data-r="' + i + '">' + (i + 1) + ' &middot; ' + r.name.replace(/ Model-Based RL/, ' MBRL').replace('Analytical Optimal Control', 'analytical OC').replace('Model-Free RL', 'model-free') + '</button>';
    }).join('') + '</div>' +
    '<div class="wbody" style="flex-direction:row;gap:22px;align-items:center;justify-content:center">' +
    '<div data-c></div>' +
    '<div style="width:276px;display:flex;flex-direction:column;gap:9px">' +
    '<div data-hd style="font:600 12.5px/1.3 var(--sans);color:var(--ink)"></div>' +
    '<div data-note style="font:400 12px/1.6 var(--sans);color:var(--ink3)"></div>' +
    '<div data-bars></div></div></div>';

  var CW = 604, CH = 292;
  var sv = IE437.svg(CW, CH);
  host.querySelector('[data-c]').appendChild(sv);
  var bars = IE437.svg(268, 74);
  host.querySelector('[data-bars]').appendChild(bars);

  var RH = 60, GAP = 7, TOP = 26;
  var LX = 2, LW = 156, DX = 172, DW = 62, MX = 252, MW = 116, PX = 392, PW = 96;

  function box(g, x, y, w, h, txt, fill, stroke, on, small, lw) {
    E('rect', { x: x, y: y, width: w, height: h, rx: 2, fill: fill,
      'fill-opacity': on ? 0.12 : 0.05, stroke: stroke, 'stroke-width': (on ? 1.5 : 1) + (lw || 0),
      'stroke-opacity': on ? 0.9 : 0.3 }, g);
    var lines = String(txt).split('\n');
    lines.forEach(function (L, i) {
      E('text', { x: x + w / 2, y: y + h / 2 + 3.5 - (lines.length - 1) * 5.5 + i * 11,
        'text-anchor': 'middle', 'font-size': small ? 8.5 : 9.5,
        fill: INK, 'fill-opacity': on ? 0.92 : 0.45, 'font-weight': on ? 600 : 400, text: L }, g);
    });
  }
  function arrow(g, x1, y, x2, on, col, lw) {
    E('line', { x1: x1, y1: y, x2: x2 - 5, y2: y, stroke: INK,
      'stroke-opacity': on ? 0.6 : 0.2, 'stroke-width': (on ? 1.6 : 1.1) + (lw || 0) }, g);
    E('path', { d: 'M' + (x2 - 5.5) + ' ' + (y - 3.4) + 'L' + x2 + ' ' + y + 'L' + (x2 - 5.5) + ' ' + (y + 3.4) + 'Z',
      fill: INK, 'fill-opacity': on ? 0.6 : 0.2 }, g);
  }

  function draw() {
    while (sv.firstChild) sv.removeChild(sv.firstChild);
    ['data', 'dynamics model', 'plan  /  policy'].forEach(function (t, i) {
      E('text', { x: [DX + DW / 2, MX + MW / 2, PX + PW / 2][i], y: 13, 'text-anchor': 'middle',
        'font-size': 8.5, 'letter-spacing': '.1em', fill: INK, 'fill-opacity': .4,
        'font-family': 'IBM Plex Mono, monospace', text: t.toUpperCase() }, sv);
    });
    E('line', { x1: LX, y1: 19, x2: CW - 2, y2: 19, stroke: INK, 'stroke-opacity': .12 }, sv);

    ROWS.forEach(function (r, i) {
      var y = TOP + i * (RH + GAP), on = (i === sel), cy = y + RH / 2;
      var st = rowLit(i), onL = on || st === 'all' || st === 'part';
      var g = E('g', (st === 'none' && !on) ? { opacity: .35 } : {}, sv);
      /* which parts of this row are lit: a whole row, or on row 2 one arrow with its two boxes */
      function lit(part) {
        if (!LIT) return false;
        if (st === 'all') return true;
        if (st !== 'part') return false;
        return !!((LIT['two-fit'] && /^(data|fit|model)$/.test(part)) ||
          (LIT['two-plan'] && /^(model|plan|planning)$/.test(part)) ||
          (LIT['two-policy'] && /^(model|policy|pol)$/.test(part)));
      }
      function sub(part) { if (!LIT || st !== 'part' || lit(part)) return g; return E('g', { opacity: .35 }, g); }
      function lw(part) { return lit(part) ? 0.6 : 0; }
      function onp(part) { return on || lit(part); }
      var tagHere = !!(TAG && (st === 'part' || (st === 'all' && (!LIT.all || on))));
      if (on) E('rect', { x: LX - 2, y: y - 4, width: CW - LX, height: RH + 8, rx: 3,
        fill: INK, 'fill-opacity': .045 }, g);
      /* the row label */
      E('text', { x: LX + 6, y: cy - (r.sub ? 4 : -3.5), 'font-size': 10,
        'font-weight': onL ? 700 : 500, fill: onL ? INK : SLATE, 'fill-opacity': onL ? 1 : .6,
        text: r.name }, g);
      if (r.sub) E('text', { x: LX + 6, y: cy + 9, 'font-size': 8.5, 'font-style': 'italic',
        fill: onL ? INK : SLATE, 'fill-opacity': onL ? .55 : .45, text: r.sub }, g);

      /* data */
      box(sub('data'), DX, cy - 15, DW, 30, 'data', r.data ? GREEN : '#ffffff',
        r.data ? GREEN : SLATE, onp('data') && r.data, true, lw('data'));
      if (!r.data) E('line', { x1: DX + 8, y1: cy + 11, x2: DX + DW - 8, y2: cy + 11,
        stroke: SLATE, 'stroke-opacity': .35, 'stroke-dasharray': '2 2' }, g);
      arrow(sub('fit'), DX + DW + 3, cy, MX - 2, onp('fit') && r.data, r.kind === 'fit' ? BLUE : RED, lw('fit'));

      /* the model box */
      var gm = sub('model'), onM = onp('model');
      if (r.kind === 'deleted') {
        E('rect', { x: MX, y: cy - 15, width: MW, height: 30, rx: 2, fill: INK,
          'fill-opacity': onM ? .06 : .03, stroke: INK, 'stroke-opacity': onM ? .5 : .2,
          'stroke-width': 1, 'stroke-dasharray': '3 2.5' }, gm);
        E('text', { x: MX + MW / 2, y: cy + 3.5, 'text-anchor': 'middle', 'font-size': 9,
          fill: INK, 'fill-opacity': onM ? .55 : .3, text: 'dynamic model' }, gm);
        E('line', { x1: MX + 8, y1: cy, x2: MX + MW - 8, y2: cy, stroke: RED,
          'stroke-opacity': onM ? .85 : .35, 'stroke-width': 1.4 }, gm);
      } else {
        box(gm, MX, cy - 19, MW, 38, r.model,
          r.kind === 'given' ? BLUE : (r.kind === 'fit' ? BLUE : '#ffffff'),
          BLUE, onM, true, lw('model'));
        if (r.kind !== 'deleted') E('rect', { x: MX, y: cy - 19, width: MW, height: 38, rx: 2,
          fill: 'none', stroke: BLUE, 'stroke-opacity': onM ? 1 : .3,
          'stroke-width': (onM ? 1.5 : 1) + lw('model'), 'stroke-dasharray': r.kind === 'bias' ? '4 2.5' : '' }, gm);
      }

      /* planning / policy */
      var p1 = r.plan ? 'plan' : 'policy';
      arrow(sub(p1), MX + MW + 3, r.plan ? cy - 11 : cy, PX - 2, onp(p1), RED, lw(p1));
      if (r.plan) {
        box(sub('planning'), PX, cy - 24, PW, 21, 'planning', RED, RED, onp('planning'), true, lw('planning'));
        box(sub('pol'), PX, cy + 3, PW, 21, 'policy', RED, RED, onp('pol'), true, lw('pol'));
        arrow(sub('policy'), MX + MW + 3, cy + 13, PX - 2, onp('policy'), RED, lw('policy'));
      } else {
        box(sub('pol'), PX, cy - 11, PW, 22, 'policy', RED, RED, onp('pol'), true, lw('pol'));
      }
      /* the greyed-out planning slot on the model-free row */
      if (!r.plan) E('text', { x: PX + PW / 2, y: cy - 17, 'text-anchor': 'middle',
        'font-size': 8, 'font-style': 'italic', fill: SLATE, 'fill-opacity': on ? .65 : .3,
        text: 'nothing to plan in' }, g);

      E('text', { x: CW - 4, y: cy + (tagHere ? 12 : 3.5), 'text-anchor': 'end', 'font-size': 8.5,
        'font-family': 'IBM Plex Mono, monospace', fill: INK,
        'fill-opacity': onL ? .55 : .22, text: r.where }, g);
      if (tagHere) E('text', { x: CW - 4, y: cy - 3, 'text-anchor': 'end', 'font-size': 10,
        'font-weight': 700, fill: BLUE, text: TAG }, g);
    });

    /* ---- the two bars, read off the selected row ---- */
    while (bars.firstChild) bars.removeChild(bars.firstChild);
    var r = ROWS[sel];
    [['structure made explicit', r.struct, BLUE], ['exposure to model bias', r.risk, RED]]
      .forEach(function (b, i) {
        var y = 14 + i * 34;
        E('text', { x: 0, y: y - 4, 'font-size': 8.5, 'letter-spacing': '.09em',
          'font-family': 'IBM Plex Mono, monospace', fill: INK, 'fill-opacity': .45,
          text: b[0].toUpperCase() }, bars);
        E('rect', { x: 0, y: y, width: 268, height: 9, rx: 1.5, fill: INK, 'fill-opacity': .07 }, bars);
        E('rect', { x: 0, y: y, width: Math.max(3, 268 * b[1]), height: 9, rx: 1.5,
          fill: b[2], 'fill-opacity': .7 }, bars);
      });

    host.querySelector('[data-hd]').innerHTML = r.name +
      ' <span style="color:var(--ink4);font-weight:400">&middot; ' + r.where + '</span>';
    host.querySelector('[data-note]').innerHTML = r.note;
    Array.prototype.forEach.call(host.querySelectorAll('[data-r]'), function (b, i) {
      b.classList.toggle('on', i === sel);
    });
  }

  Array.prototype.forEach.call(host.querySelectorAll('[data-r]'), function (b) {
    b.onclick = function () { sel = +b.getAttribute('data-r'); draw(); };
  });

  draw();
  return { finish: function () { sel = sel0; draw(); } };
});
