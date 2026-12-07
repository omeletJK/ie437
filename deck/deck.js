/* ============================================================
   IE437 · Interactive Lecture Deck — engine
   navigation · fragments (\pause) · widget registry · print hooks
   ============================================================ */
(function () {
  'use strict';

  /* ---------- widget registry -------------------------------------- */
  var REG = Object.create(null);   // id -> factory(el, opts) -> {finish?, reset?}
  var LIVE = [];                   // mounted instances

  var IE437 = window.IE437 = {
    widget: function (id, factory) { REG[id] = factory; },
    // small shared helpers used by widgets
    fmt: function (x, d) { return (Math.round(x * Math.pow(10, d || 2)) / Math.pow(10, d || 2)).toFixed(d || 2); },
    rng: function (seed) {                       // deterministic PRNG (mulberry32)
      var t = seed >>> 0;
      return function () {
        t += 0x6D2B79F5; var r = t;
        r = Math.imul(r ^ (r >>> 15), r | 1);
        r ^= r + Math.imul(r ^ (r >>> 7), r | 61);
        return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
      };
    },
    svg: function (w, h, cls) {
      var s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      s.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      s.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      if (cls) s.setAttribute('class', cls);
      s.setAttribute('width', w); s.setAttribute('height', h);
      s.style.width = w + 'px'; s.style.height = h + 'px'; s.style.display = 'block';
      return s;
    },
    /* math: a small TeX subset set in the KaTeX faces, so a label inside an SVG
       figure matches the display maths beside it. Letters and lowercase Greek
       are italic (KaTeX_Math); digits, brackets, relations and operators are
       upright (KaTeX_Main). ^{..} and _{..} nest, ' is a prime, \text{..} is
       upright prose in the deck's own sans, \red{..} and \hl{..} colour a run,
       \{ \} are literal braces, \max \pi \gamma \cdots \ge \to as usual.
       Attributes are those of a <text> element; font-size defaults to 13. */
    math: function (parent, x, y, tex, attrs) {
      var NS = 'http://www.w3.org/2000/svg';
      var at = { x: x, y: y, 'font-size': 13, fill: '#16181D' };
      for (var k in attrs || {}) at[k] = attrs[k];
      var t = document.createElementNS(NS, 'text');
      for (var a in at) t.setAttribute(a, at[a]);
      var base = parseFloat(at['font-size']) || 13;
      var MATH = 'KaTeX_Math, "Times New Roman", serif', MAIN = 'KaTeX_Main, "Times New Roman", serif';
      var SYM = { pi: 'π', gamma: 'γ', alpha: 'α', beta: 'β', delta: 'δ', epsilon: 'ε', theta: 'θ', lambda: 'λ',
        mu: 'μ', sigma: 'σ', tau: 'τ', phi: 'ϕ', infty: '∞', cdots: '⋯', ldots: '…', cdot: '·', ge: '≥', le: '≤',
        ne: '≠', to: '→', leftarrow: '←', times: '×', sum: '∑', max: 'max', min: 'min', argmax: 'arg max',
        prime: '′', mid: '|', star: '∗' };
      var ITAL = { pi: 1, gamma: 1, alpha: 1, beta: 1, delta: 1, epsilon: 1, theta: 1, lambda: 1, mu: 1, sigma: 1, tau: 1, phi: 1 };
      var REL = { '=': 1, '≥': 1, '≤': 1, '≠': 1 }, BIN = { '+': 1, '−': 1 };
      function span(txt, fam, italic, fs, fill, dy) {
        var sp = document.createElementNS(NS, 'tspan');
        if (fam) sp.setAttribute('font-family', fam);
        if (italic) sp.setAttribute('font-style', 'italic');
        if (fs) sp.setAttribute('font-size', fs);
        if (fill) sp.setAttribute('fill', fill);
        if (dy) sp.setAttribute('dy', dy);
        sp.textContent = txt; t.appendChild(sp); return sp;
      }
      function emit(str, fs, color, textMode) {
        var i = 0, n = str.length;
        function readGroup() {
          var d = 0, j = i;
          for (; j < n; j++) { if (str[j] === '{') d++; else if (str[j] === '}') { d--; if (d === 0) break; } }
          var body = str.slice(i + 1, j); i = j + 1; return body;
        }
        function readArg() {
          if (str[i] === '{') return readGroup();
          if (str[i] === '\\') { var m = /^\\[A-Za-z]+/.exec(str.slice(i)); if (m) { i += m[0].length; return m[0]; } }
          return str[i++];
        }
        if (textMode) { span(str, null, false, fs, color); return; }
        while (i < n) {
          var ch = str[i];
          if (ch === '\\') {
            var m = /^\\([A-Za-z]+|[{}\\ ,;!])/.exec(str.slice(i));
            if (!m) { i++; continue; }
            i += m[0].length; var cmd = m[1];
            if (cmd === 'text') { emit(readArg(), fs, color, true); continue; }
            if (cmd === 'red') { emit(readArg(), fs, '#D64545', false); continue; }
            if (cmd === 'green') { emit(readArg(), fs, '#16A34A', false); continue; }   /* the figure colour code: green the data, blue the model and its plan, red the truth and the gap (2026-11-30) */
            if (cmd === 'blue') { emit(readArg(), fs, '#2563EB', false); continue; }
            if (cmd === 'hl') { emit(readArg(), fs, '#2563EB', false); continue; }
            if (cmd === '{' || cmd === '}') { span(cmd, MAIN, false, fs, color); continue; }
            if (cmd === ' ' || cmd === ',' || cmd === ';' || cmd === '!') { span(' ', MAIN, false, fs, color); continue; }
            if (cmd === 'quad') { span(' ', MAIN, false, fs, color); continue; }
            if (SYM[cmd] !== undefined) {
              if (REL[SYM[cmd]]) span(' ' + SYM[cmd] + ' ', MAIN, false, fs, color);
              else span(SYM[cmd], ITAL[cmd] ? MATH : MAIN, !!ITAL[cmd], fs, color);
              continue;
            }
            span(cmd, MAIN, false, fs, color); continue;
          }
          if (ch === '^' || ch === '_' || ch === "'" || ch === '′') {
            var sup = ch !== '_', body;
            if (ch === "'" || ch === '′') { body = '\\prime'; i++; while (str[i] === "'" || str[i] === '′') { body += '\\prime'; i++; } }
            else { i++; body = readArg(); if (body === '*') body = '\\star'; }
            var sfs = Math.round(fs * 72) / 100, shift = sup ? -0.42 * fs : 0.26 * fs;
            span('​', MAIN, false, sfs, color, shift);
            emit(body, sfs, color, false);
            span('​', MAIN, false, sfs, color, -shift);
            continue;
          }
          if (ch === '{') { emit(readGroup(), fs, color, false); continue; }
          if (ch === '}' || ch === ' ') { i++; continue; }
          if (/[A-Za-z]/.test(ch) || /[α-ω]/.test(ch)) {
            var j = i + 1; while (j < n && /[A-Za-z]/.test(str[j]) && /[A-Za-z]/.test(ch)) j++;
            var run = str.slice(i, j); i = j;
            span(run + (str[i] === '(' ? ' ' : ''), MATH, true, fs, color);
            continue;
          }
          if (REL[ch]) { span(' ' + ch + ' ', MAIN, false, fs, color); i++; continue; }
          if (ch === '-' || BIN[ch]) { span(' ' + (ch === '-' ? '−' : ch) + ' ', MAIN, false, fs, color); i++; continue; }
          span(ch, MAIN, false, fs, color); i++;
        }
      }
      emit(tex, base, at.fill, false);
      parent.appendChild(t);
      return t;
    },
    /* minimal line plot: series = [{pts:[[x,y]..], color, dash, w}] */
    plot: function (svg, spec) {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      var W = spec.w, H = spec.h, P = spec.pad || { l: 38, r: 10, t: 10, b: 24 };
      var xs = spec.xdom, ys = spec.ydom;
      var X = function (v) { return P.l + (v - xs[0]) / (xs[1] - xs[0] || 1) * (W - P.l - P.r); };
      var Y = function (v) { return H - P.b - (v - ys[0]) / (ys[1] - ys[0] || 1) * (H - P.t - P.b); };
      var E = IE437.el;
      var grid = E('g', {}, svg);
      (spec.yticks || []).forEach(function (t) {
        E('line', { x1: P.l, x2: W - P.r, y1: Y(t), y2: Y(t), stroke: 'currentColor', 'stroke-opacity': .12 }, grid);
        E('text', { x: P.l - 6, y: Y(t) + 3.5, 'text-anchor': 'end', 'font-size': 9, fill: 'currentColor',
          'fill-opacity': .5, 'font-family': 'IBM Plex Mono, monospace', text: spec.yfmt ? spec.yfmt(t) : t }, grid);
      });
      (spec.xticks || []).forEach(function (t) {
        E('text', { x: X(t), y: H - P.b + 14, 'text-anchor': 'middle', 'font-size': 9, fill: 'currentColor',
          'fill-opacity': .5, 'font-family': 'IBM Plex Mono, monospace', text: spec.xfmt ? spec.xfmt(t) : t }, grid);
      });
      E('line', { x1: P.l, x2: W - P.r, y1: H - P.b, y2: H - P.b, stroke: 'currentColor', 'stroke-opacity': .28 }, svg);
      E('line', { x1: P.l, x2: P.l, y1: P.t, y2: H - P.b, stroke: 'currentColor', 'stroke-opacity': .28 }, svg);
      (spec.series || []).forEach(function (s) {
        if (!s.pts || s.pts.length < 1) return;
        var d = s.pts.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }).join(' ');
        E('path', { d: d, fill: 'none', stroke: s.color, 'stroke-width': s.w || 1.8,
          'stroke-dasharray': s.dash || '', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }, svg);
        if (s.dots) s.pts.forEach(function (p) { E('circle', { cx: X(p[0]), cy: Y(p[1]), r: 2.6, fill: s.color }, svg); });
      });
      if (spec.xlabel) E('text', { x: (P.l + W - P.r) / 2, y: H - 2, 'text-anchor': 'middle', 'font-size': 9,
        fill: 'currentColor', 'fill-opacity': .45, 'font-family': 'IBM Plex Mono, monospace', text: spec.xlabel }, svg);
      if (spec.ylabel) E('text', { x: 10, y: (P.t + H - P.b) / 2, 'text-anchor': 'middle', 'font-size': 9,
        fill: 'currentColor', 'fill-opacity': .45, 'font-family': 'IBM Plex Mono, monospace',
        transform: 'rotate(-90 10 ' + ((P.t + H - P.b) / 2) + ')', text: spec.ylabel }, svg);
      return { X: X, Y: Y };
    },
    /* A labelled range control. This is the deck's answer to the +/- button
       pair: one gesture instead of eight clicks, and the value is visible
       while you drag it rather than only after. Returns {set, get, input}.

         IE437.slider(bar, {label:'\u03bb', min:0, max:3, step:.1, value:1,
                            fmt:function(v){return v.toFixed(1)}, on:draw}) */
    slider: function (bar, o) {
      var wrap = document.createElement('label');
      wrap.className = 'wsl';
      var name = document.createElement('span');
      name.className = 'wsl-l'; name.innerHTML = o.label || '';
      var input = document.createElement('input');
      input.type = 'range';
      input.min = o.min; input.max = o.max;
      input.step = o.step == null ? (o.max - o.min) / 100 : o.step;
      input.value = o.value == null ? o.min : o.value;
      if (o.width) input.style.width = o.width + 'px';
      var out = document.createElement('span');
      out.className = 'wsl-v';
      var fmt = o.fmt || function (v) { return String(v); };
      function show() { if (!o.bare) out.textContent = fmt(+input.value); }
      show();
      input.addEventListener('input', function () { show(); if (o.on) o.on(+input.value); });
      /* bare: the widget already prints its own label and reading beside the
         track, so the slider contributes the track and nothing else. */
      if (!o.bare) { wrap.appendChild(name); wrap.appendChild(input); wrap.appendChild(out); }
      else wrap.appendChild(input);
      if (bar) bar.appendChild(wrap);
      return {
        input: input, el: wrap,
        get: function () { return +input.value; },
        set: function (v, fire) {
          input.value = v; show();
          if (fire !== false && o.on) o.on(+input.value);
        }
      };
    },
    el: function (tag, attrs, parent) {
      var NS = 'http://www.w3.org/2000/svg';
      var e = /^(svg|g|rect|circle|line|path|text|polyline|polygon|tspan|defs|marker)$/.test(tag)
        ? document.createElementNS(NS, tag) : document.createElement(tag);
      for (var k in attrs) {
        if (k === 'text') e.textContent = attrs[k];
        else if (k === 'html') e.innerHTML = attrs[k];
        else e.setAttribute(k, attrs[k]);
      }
      if (parent) parent.appendChild(e);
      return e;
    }
  };

  /* ---------- boot ------------------------------------------------- */
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var stage = $('#stage'), slides = $$('.slide'), N = slides.length;
  var cur = 0, step = 0;
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* per-slide fragment groups: elements sharing data-frag index reveal together */
  var FRAGS = slides.map(function (sl) {
    var groups = {}, order = [];
    $$('.frag', sl).forEach(function (f) {
      /* a KaTeX-made fragment (\step{k}{…}) carries its index on the span inside */
      var k = f.getAttribute('data-frag') ||
              (f.firstElementChild && f.firstElementChild.getAttribute('data-frag')) || '1';
      if (!groups[k]) { groups[k] = []; order.push(k); }
      groups[k].push(f);
    });
    order.sort(function (a, b) { return (+a) - (+b); });
    return order.map(function (k) { return groups[k]; });
  });

  /* ---------- scaling ---------------------------------------------- */
  function fit() {
    var s = Math.min(window.innerWidth / 1280, window.innerHeight / 720);
    stage.style.transform = 'translate(-50%,-50%) scale(' + s + ')';
  }
  window.addEventListener('resize', fit);

  /* ---------- vertical balance -------------------------------------
     CSS cannot know how tall a slide's prose turns out to be, so the
     leftover space is measured and handed back to the gaps — evenly,
     up to a cap, and whatever is still left over centres the column.
     This is what stops a slide reading "cramped on top, empty below".  */
  var GAP_MIN = 14, GAP_MAX = 64;
  var GROW = 'table,.lgrid,.flow,.cols,.blk:not(.alg)';   // blocks whose rows can absorb height; an algorithm box keeps its own height
  /* ---------- fit ---------------------------------------------------
     The type is set for the back row of a hall, which means a slide that
     runs long no longer merely looks tight — it reaches the footer. So
     before the rhythm is balanced, the slide is measured once and, if its
     content overruns, the prose scale --ts is stepped down just far enough
     to bring it back. Only prose answers to --ts: a widget sizes its SVG
     in real pixels and is left alone.

     The floor is deliberate. Past it the slide is not too large, it is too
     full, and quietly shrinking it to 70% would hide an authoring problem
     rather than fix it — so it stops at TS_MIN, leaves data-ts on the
     slide, and lets _qa.mjs report it. */
  var TS_MIN = 0.86, CLEAR = 8;
  function fitType(sl) {
    var fill = sl.querySelector('.fill');
    if (!fill) return;
    sl.style.removeProperty('--ts');
    sl.removeAttribute('data-ts');
    var foot = sl.querySelector('.foot');
    if (!foot) return;
    var limit = foot.getBoundingClientRect().top;
    function over() {                       /* how far the lowest thing runs past */
      var worst = 0;
      $$('.fill *', sl).forEach(function (el) {
        if (!el.getClientRects().length) return;
        var r = el.getBoundingClientRect();
        if (r.height < 2) return;
        if (r.bottom > worst) worst = r.bottom;
      });
      return worst - limit;
    }
    if (over() <= 0) return;
    /* aim a few pixels clear of the footer rather than exactly at it: text
       reflows as it shrinks, and landing on the line leaves a slide one
       rounding error away from touching. CLEAR matches the margin _qa.mjs
       calls too tight, so the engine and the check want the same thing. */
    for (var pass = 0; pass < 3; pass++) {
      var cur = parseFloat(sl.style.getPropertyValue('--ts')) || 1;
      var box = fill.getBoundingClientRect();
      if (box.height < 40) return;              /* not laid out yet — do not guess */
      var need = box.height - over() - CLEAR;
      var k = Math.max(TS_MIN, cur * Math.max(0.5, need / box.height));
      if (k >= cur) break;
      sl.style.setProperty('--ts', k.toFixed(3));
      if (over() <= -CLEAR) break;
    }
    var applied = parseFloat(sl.style.getPropertyValue('--ts')) || 1;
    if (applied < 1) sl.setAttribute('data-ts', applied.toFixed(3));
  }

  function balance(sl) {
    fitType(sl);                               /* every slide, .auto or not */
    var fill = sl.querySelector('.fill');
    if (!fill || !fill.classList.contains('auto')) return;
    $$('[data-grown]', fill).forEach(function (e) { e.style.height = ''; e.removeAttribute('data-grown'); });
    fill.style.gap = GAP_MIN + 'px';
    fill.style.justifyContent = 'flex-start';
    var kids = Array.prototype.filter.call(fill.children, function (k) { return k.offsetHeight > 0; });
    var n = kids.length;
    if (!n) return;
    var cs = getComputedStyle(fill);
    var avail = fill.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
    var content = 0;
    kids.forEach(function (k) {
      var m = getComputedStyle(k);
      content += k.offsetHeight + parseFloat(m.marginTop || 0) + parseFloat(m.marginBottom || 0);
    });
    if (n < 2) { fill.style.justifyContent = 'center'; return; }
    var free = avail - content;
    if (free <= GAP_MIN * (n - 1)) return;                    // already full: keep the tight rhythm
    var gap = Math.min(GAP_MAX, free / (n - 1));
    fill.style.gap = gap.toFixed(1) + 'px';
    var left = avail - (content + gap * (n - 1));

    /* still short? hand some of the remainder to the tallest block that can use
       it — a table, grid or flow grows its rows rather than leaving a hole. The
       growth is capped so rows breathe instead of ballooning; the rest centres. */
    if (left > 40) {
      var best = null, bestH = 0;
      kids.forEach(function (k) {
        var c = k.matches(GROW) ? k : k.querySelector(GROW);
        if (c && !c.closest('.widget') && c.offsetHeight > bestH) { best = c; bestH = c.offsetHeight; }
      });
      if (best) {
        var grow = Math.min(left, bestH * 0.4, 120);
        best.style.height = Math.round(bestH + grow) + 'px';
        best.setAttribute('data-grown', '1');
        left -= grow;
      }
    }
    if (left > 6) fill.style.justifyContent = 'center';
  }
  function balanceAll() { slides.forEach(balance); }

  /* ---------- widget mounting -------------------------------------- */
  function mountWidgets(sl) {
    $$('[data-widget]', sl).forEach(function (host) {
      if (host.getAttribute('data-mounted')) return;
      var id = host.getAttribute('data-widget'), f = REG[id];
      if (!f) {                       /* leave it unmounted so a later visit can retry */
        host.innerHTML = '<div class="wcap" style="padding:26px">widget <code>' + id +
          '</code> is not registered — add <code>deck/widgets/' + id + '.js</code></div>';
        return;
      }
      host.setAttribute('data-mounted', '1');
      var opts = {};
      try { opts = JSON.parse(host.getAttribute('data-opts') || '{}'); } catch (e) { }
      var inst = f(host, opts) || {};
      inst.__id = id; inst.__host = host; LIVE.push(inst);
      if (typeof opts['try'] === 'string' && opts['try']) addTry(host, opts['try'], opts.tryAt);
    });
  }

  /* ---------- try-it prompts ----------------------------------------
     A point you can drag or a plot you can click looks exactly like one you
     cannot. So a mount may say what to try -- {"try": "Drag the red point"}
     in the markdown -- and the deck sets it as a pill where the action is:
     on the widget's figure by default, or beside the bar's controls with
     {"tryAt": "bar"} when the action is a slider or a button. It pulses
     when the slide is entered and dims after the first touch; print hides
     it, since paper cannot be clicked.

     On the figure, the pill goes on the element marked [data-try-anchor]
     (else the first chart the widget drew), in a corner -- "tl" "tr" "bl"
     "br" from tryAt, top-left by default -- or at the spot the widget names
     with data-try-x / data-try-y, in pixels from the figure's top-left. A
     widget sets data-try-off on its host while there is nothing to touch. */
  var TRY_ICON = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5.2 2.2v9.6l2.5-2.3 1.7 3.9 1.7-.8-1.7-3.8 3.4-.3z" fill="currentColor"/>' +
    '<path d="M2.4 4.6 1.2 3.9M3.9 1.7 3.5.4M6.8 2.1l.6-1.2" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>';
  function tryFigure(host) {
    var a = host.querySelector('[data-try-anchor]');
    if (a) return a;
    var svgs = $$('svg', host).filter(function (s) { return !s.closest('.katex') && !s.closest('.wbar') && !s.closest('.wtry'); });
    return svgs[0] || null;
  }
  function addTry(host, text, at) {
    var p = document.createElement('span');
    p.className = 'wtry';
    p.innerHTML = TRY_ICON;
    p.appendChild(document.createTextNode(text));
    var bar = host.querySelector('.wbar'), fig = at === 'bar' ? null : tryFigure(host);
    if (fig && fig.parentNode) {
      var box = fig.parentNode;
      if (getComputedStyle(box).position === 'static') box.style.position = 'relative';
      p.classList.add('float');
      p.__fig = fig; p.__at = /^(tl|tr|bl|br)$/.test(at || '') ? at : 'tl';
      box.appendChild(p);
    } else if (bar && bar.parentNode === host) {
      var sp = bar.querySelector('.wspacer');
      bar.insertBefore(p, sp ? sp.nextSibling : null);
    } else {
      p.classList.add('float', 'at-tr'); host.style.position = 'relative'; host.appendChild(p);
    }
    var touched = function () { p.classList.add('done'); };
    host.addEventListener('pointerdown', touched, true);
    host.addEventListener('input', touched, true);
  }
  /* measured on arrival, once the slide is laid out: the figure need not sit at
     its container's corner, and the stage's scale is undone to get CSS pixels */
  function placeTry(p) {
    var fig = p.__fig, box = p.parentNode;
    if (!fig || !box) return;
    var br = box.getBoundingClientRect(), fr = fig.getBoundingClientRect();
    var k = box.offsetWidth ? br.width / box.offsetWidth : 1;
    if (!k || !fr.width) return;
    var ox = (fr.left - br.left) / k, oy = (fr.top - br.top) / k, fw = fr.width / k, fh = fr.height / k;
    var tx = fig.getAttribute('data-try-x'), ty = fig.getAttribute('data-try-y'), pw = p.offsetWidth, ph = p.offsetHeight;
    var x, y;
    if (tx !== null && ty !== null) { x = ox + parseFloat(tx); y = oy + parseFloat(ty); }
    else {
      x = p.__at.charAt(1) === 'r' ? ox + fw - 8 - pw : ox + 8;
      y = p.__at.charAt(0) === 'b' ? oy + fh - 8 - ph : oy + 8;
    }
    p.style.left = Math.round(x) + 'px'; p.style.top = Math.round(y) + 'px';
  }
  function pulseTry(sl) {
    $$('.wtry', sl).forEach(function (p) {
      if (p.__fig) placeTry(p);
      p.classList.remove('done', 'pulse'); void p.offsetWidth; p.classList.add('pulse');
    });
  }

  /* ---------- quiz -------------------------------------------------
     One guess, then the verdict and the reason. The answer index lives
     in data-a and is read only on click, so it never has to be revealed
     to open the question. Answering does not advance the slide — the
     class reads the explanation before anyone presses on. */
  function mountQuizzes(sl) {
    $$('.quiz', sl).forEach(function (q) {
      if (q.getAttribute('data-wired')) return;
      q.setAttribute('data-wired', '1');
      var answer = +q.getAttribute('data-a');
      $$('.qopt', q).forEach(function (b) {
        b.onclick = function () {
          if (q.classList.contains('done')) return;
          var chose = +b.getAttribute('data-i');
          q.classList.add('done');
          $$('.qopt', q).forEach(function (o) {
            var i = +o.getAttribute('data-i');
            if (i === answer) o.classList.add('right');
            else if (i === chose) o.classList.add('wrong');
            o.disabled = true;
          });
          balance(sl);
        };
      });
    });
  }
  /* Arriving is the reset gesture here too, exactly as it is for a widget:
     a question you have already answered comes back unanswered, so the same
     slide can be put to the class a second time — and so a student stepping
     back to re-read the explanation is not shown their own guess as though
     it were part of the slide. */
  function resetQuizzes(sl) {
    $$('.quiz', sl).forEach(function (q) {
      q.classList.remove('done');
      $$('.qopt', q).forEach(function (o) {
        o.classList.remove('right');
        o.classList.remove('wrong');
        o.disabled = false;
      });
    });
  }

  /* the printed deck is the answer key */
  function revealQuizzes() {
    $$('.quiz').forEach(function (q) {
      q.classList.add('done');
      var a = +q.getAttribute('data-a');
      $$('.qopt', q).forEach(function (o) {
        if (+o.getAttribute('data-i') === a) o.classList.add('right');
      });
    });
  }

  /* ---------- navigation ------------------------------------------- */
  /* A stepped widget is part of the slide's reveal sequence, not a thing with
     its own toolbar: a widget declaring {steps: n, step: fn} extends the
     slide by n presses, and the same arrow key that opens a bullet walks the
     diagram. That is why those widgets carry no back/next/reset buttons —
     there is nothing for them to do that the deck's own keys do not. */
  function wsteps(sl) {
    var n = 0;
    LIVE.forEach(function (w) {
      if (w.__host && sl.contains(w.__host) && w.steps > 0) n = Math.max(n, w.steps);
    });
    return n;
  }
  function stepsOn(i) { return FRAGS[i].length + wsteps(slides[i]); }

  /* A slide marked {widget: first} (data-wfirst) walks its widget's steps
     before its reveals, so a keypoint under a stepped picture appears once
     the picture is complete. Without the mark the reveals come first. */
  function showStep(sl, k, animate) {
    var groups = FRAGS[cur], F = groups.length;
    var WF = sl.hasAttribute('data-wfirst') ? wsteps(sl) : 0;
    groups.forEach(function (g, i) {
      g.forEach(function (f) {
        if (!animate) f.style.transition = 'none';
        f.classList.toggle('on', i < k - WF);
        if (!animate) requestAnimationFrame(function () { f.style.transition = ''; });
      });
    });
    LIVE.forEach(function (w) {
      if (!w.__host || !sl.contains(w.__host) || !w.step) return;
      var i = Math.max(0, Math.min(w.steps || 0, WF ? k : k - F));
      try { w.step(i); } catch (e) { }
    });
  }

  /* ---------- autoplay ---------------------------------------------
     A widget that sits dead until someone finds its toolbar and clicks
     "run" is a widget most of a class never sees work. So arriving at a
     slide starts it: the engine calls the instance's own auto(), or
     failing that clicks the control the widget marked data-auto. The
     buttons stay — they are now for running it *again*, not for the
     first time. Printing is exempt: finish() already freezes the end
     state, and so is reduced-motion, where boot() calls finish().    */
  var autoTimer = null;
  function autoplay(sl) {
    if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
    if (reduced || window.matchMedia('print').matches) return;
    autoTimer = setTimeout(function () {
      autoTimer = null;
      LIVE.forEach(function (w) {
        if (!w.__host || !sl.contains(w.__host) || !sl.classList.contains('active')) return;
        try {
          if (w.auto) { w.auto(); return; }
          var b = w.__host.querySelector('[data-auto]');
          if (b && !b.disabled) b.click();
        } catch (e) { }
      });
    }, 420);
  }

  function go(i, dir) {
    i = Math.max(0, Math.min(N - 1, i));
    var prev = cur;
    slides[prev].classList.remove('active');
    cur = i; step = 0;
    var sl = slides[cur];
    mountWidgets(sl);
    mountQuizzes(sl);
    resetQuizzes(sl);            /* before balance: a cleared quiz is shorter */
    sl.classList.add('active');
    balance(sl);
    /* widgets mount above, so their step count is only known now */
    if (dir === 'back') step = stepsOn(cur);
    LIVE.forEach(function (w) {
      if (w.__host && sl.contains(w.__host)) {
        /* Arriving is the reset gesture. A widget you dragged or ran comes back
           clean when you step off the slide and step on again (up-arrow then
           down-arrow), which is why none of them carries a reset button.
           Reset BEFORE showStep: arriving from the next slide lands on the
           last step, and a stepped widget must then show its last picture. */
        if (w.reset) { try { w.reset(); } catch (e) { } }
        if (w.enter) w.enter();
      }
      else if (w.leave) w.leave();
    });
    showStep(sl, step, false);
    pulseTry(sl);
    autoplay(sl);
    /* the first pass measures a slide whose widgets have only just mounted,
       so take it again once the frame is laid out and the heights are real */
    requestAnimationFrame(function () { if (slides[cur] === sl) balance(sl); });
    $('#rail').style.width = ((cur + 1) / N * 100) + '%';
    var c = $('#hudn'); if (c) c.innerHTML = '<b>' + (cur + 1) + '</b> / ' + N;
    if (location.hash !== '#' + (cur + 1)) {
      try { history.replaceState(null, '', '#' + (cur + 1)); } catch (e) { location.hash = '#' + (cur + 1); }
    }
    $$('#menu .mrow').forEach(function (r) { r.classList.toggle('cur', +r.getAttribute('data-i') === cur); });
  }

  function next() {
    if (step < stepsOn(cur)) { step++; showStep(slides[cur], step, true); }
    else if (cur < N - 1) go(cur + 1, 'fwd');
  }
  function prev() {
    if (step > 0) { step--; showStep(slides[cur], step, true); }
    else if (cur > 0) go(cur - 1, 'back');
  }

  /* R: the arrival reset, without leaving the slide. Everything a visit
     would clear — widgets back to their opening state, quizzes unanswered —
     but the reveals already shown stay shown, and a stepped widget is put
     back to the step those reveals imply. Up-then-down still works; this
     is the gesture a lecturer can actually guess.                        */
  function resetHere() {
    var sl = slides[cur];
    LIVE.forEach(function (w) {
      if (!w.__host || !sl.contains(w.__host)) return;
      if (w.reset) { try { w.reset(); } catch (e) { } }
      if (w.enter) { try { w.enter(); } catch (e) { } }
    });
    pulseTry(sl);
    resetQuizzes(sl);
    showStep(sl, step, false);
    balance(sl);
    autoplay(sl);
  }

  /* ---------- keyboard --------------------------------------------- */
  document.addEventListener('keydown', function (e) {
    var t = e.target, inCtl = t && /^(INPUT|TEXTAREA|SELECT|BUTTON)$/.test(t.tagName);
    switch (e.key) {
      case 'ArrowRight': case 'PageDown': case ' ': case 'Enter':
        if (inCtl && e.key !== 'PageDown') return;
        e.preventDefault(); next(); break;
      case 'ArrowLeft': case 'PageUp': e.preventDefault(); prev(); break;
      case 'ArrowDown': e.preventDefault(); go(cur + 1, 'fwd'); break;
      case 'ArrowUp': e.preventDefault(); go(cur - 1, 'back'); break;
      case 'Home': e.preventDefault(); go(0, 'fwd'); break;
      case 'End': e.preventDefault(); go(N - 1, 'fwd'); break;
      case 'm': case 'M': if (inCtl) return; $('#menu').classList.toggle('on'); break;
      case '?': $('#help').classList.toggle('on'); break;
      case 'Escape': $('#menu').classList.remove('on'); $('#help').classList.remove('on'); break;
      case 'p': case 'P': if (inCtl) return; window.print(); break;
      case 'r': case 'R': {
        /* only a field that takes typing swallows R — focus is usually still on
           the widget button just pressed, and that is exactly when R is wanted */
        var typing = t && (t.isContentEditable || t.tagName === 'TEXTAREA' ||
          (t.tagName === 'INPUT' && /^(text|number|search|email|url|password)$/i.test(t.type)));
        if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
        e.preventDefault(); if (t && t.blur) t.blur(); resetHere(); break;
      }
      case 'f': case 'F':
        if (inCtl) return;
        if (document.fullscreenElement) document.exitFullscreen();
        else document.documentElement.requestFullscreen();
        break;
    }
  });

  /* click-to-advance (ignore interactive elements) */
  stage.addEventListener('click', function (e) {
    if (e.target.closest('button,input,select,label,a,.widget,.wcap,.fig,.quiz')) return;
    next();
  });

  /* ---------- print: freeze everything in its final state ---------- */
  window.addEventListener('beforeprint', function () {
    slides.forEach(function (sl) { mountWidgets(sl); mountQuizzes(sl); });
    revealQuizzes();
    balanceAll();
    LIVE.forEach(function (w) { if (w.finish) { try { w.finish(); } catch (e) { } } });
    $$('.frag').forEach(function (f) { f.classList.add('on'); });
  });
  window.__deckPrintReady = function () {          // called by pdf.mjs before printing
    slides.forEach(function (sl) { mountWidgets(sl); mountQuizzes(sl); });
    revealQuizzes();
    balanceAll();
    LIVE.forEach(function (w) { if (w.finish) { try { w.finish(); } catch (e) { } } });
    $$('.frag').forEach(function (f) { f.classList.add('on'); });
    balanceAll();
    return N;
  };

  /* ---------- HUD wiring ------------------------------------------- */
  var hb = $('#hprev'); if (hb) hb.onclick = prev;
  var hn = $('#hnext'); if (hn) hn.onclick = next;
  var hm = $('#hmenu'); if (hm) hm.onclick = function () { $('#menu').classList.toggle('on'); };
  var hp = $('#hpdf'); if (hp) hp.onclick = function () { window.print(); };
  var hh = $('#hhelp'); if (hh) hh.onclick = function () { $('#help').classList.toggle('on'); };
  $$('#menu .mrow').forEach(function (r) {
    r.onclick = function () { $('#menu').classList.remove('on'); go(+r.getAttribute('data-i'), 'fwd'); };
  });
  $('#menu').addEventListener('click', function (e) { if (e.target.id === 'menu') e.currentTarget.classList.remove('on'); });

  /* ---------- start ------------------------------------------------ */
  function fromHash() { var n = parseInt((location.hash || '').slice(1), 10); return isFinite(n) ? n - 1 : 0; }
  window.addEventListener('hashchange', function () { var i = fromHash(); if (i !== cur) go(i, 'fwd'); });
  function boot() {
    fit();
    go(fromHash(), 'fwd');
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(balanceAll);
    if (reduced) LIVE.forEach(function (w) { if (w.finish) w.finish(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
