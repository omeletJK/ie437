# IE437 lecture-note markdown — authoring schema

**This folder is the single source of truth.** `html/` and `pdf/` are build outputs; editing
them by hand is pointless because the next build overwrites them. To change a lecture, change
its `.md` here and run `node build.mjs chNN`.

```
md/chNN_name.md  ──build.mjs──▶  html/chNN_name.html  ──pdf.mjs──▶  html/pdf/chNN_name.pdf
                                        └── or press P in the browser
```

---

## 1. Front matter

```yaml
---
ch: 8                                   # lecture number (used in the chrome + title slide)
title: Value-Based Reinforcement Learning
subtitle: Learning to act when the model is gone
tagline: From the Bellman equation you can *solve* to the one you can only *sample*
course: IE437 · Data-Driven Decision Making and Control
author: Jinkyoo Park
institute: KAIST

lineage: A                              # A = OR/DP · B = Control · A+B · B' (multi-agent)
lineage_here: dd-A                      # which cell of the 2x2 grid this lecture occupies:
                                        #   mb-A (Lec 7) · mb-B (Lec 9) · dd-A (Lec 8) · dd-B (Lec 10)
cube:                                   # position on the three-axis cube (spine §0)
  stages: dynamic                       #   static | dynamic
  model: data-driven                    #   model-based | data-driven
  agents: single agent                  #   single agent | multi-agent
crossing: model                         # which axis this lecture crosses: stages|model|agents|(omit)
cube_from:                              # the previous value on the crossed axis (draws the arrow)
  model: model-based

inherits: the Bellman optimality equation (Lecture 7)   # documentation only
handoff:  the continuous-argmax wall (Lecture 9)        # documentation only

questions:                              # the recurring question strip; one per Act
  - Evaluate?
  - Improve?
  - Explore?
  - Scale?
---
```

## 2. Structure

| markdown | becomes |
|---|---|
| `## Act 1 — evaluation without a model` | a **section**: emits a dark divider slide; the text under it is the divider's subtitle |
| `### Slide title` | a **slide** |
| `{layout: title}` on the line right after a heading | slide attributes (see below) |

Section attributes: `{short: ACT 1, num: Act 1}` — `short` is the kicker chip on every slide of
that section, `num` is the eyebrow on the divider. Use `{divider: false}` to suppress the divider.

Slide attributes:

| attribute | values | effect |
|---|---|---|
| `layout` | `title` `section` `standout` (default: normal) | slide template |
| `theme` | `dark` | dark ground for a normal slide |
| `fill` | *(omit — the engine balances)* · `center` · `split` · `tight` | override the vertical rhythm — see §6 |
| `math` | `compact` | step display equations back down, for a slide stacking several derivations that would otherwise reach the footer |
| `q` | `1`–`4` | which question the bare `::: qstrip` highlights |
| `sub` | any text | a grey second line under the slide title |
| `kicker` | any text | override the section's `short` chip |

A value may contain commas — the parser splits only on a comma that begins the next `key:`.

The deck sets a lot of chrome in uppercase — the kicker, block titles, `::: col` headings, table
header rows, lineage labels, widget labels. **Maths inside them is safe**: `deck.css` switches the
transform off for anything KaTeX rendered, so `$V^\pi$` in a column heading stays $V^\pi$ and does
not print as $V^\Pi$. What is *not* protected is a Greek letter typed as plain text rather than as
maths — a bare `ξ` in a label still comes out `Ξ`. Write it as `$\xi$`, or spell it out.

## 3. Inline

| you write | you get | LaTeX original |
|---|---|---|
| `==text==` | the accent highlight | `\alert{}` / `\hl{}` |
| `**bold**`, `*italic*` | bold, italic | `\textbf`, `\emph` |
| `$x$`, `$$x$$` | KaTeX, rendered **at build time** | `$`, `\[ \]` |
| `\hl{...}` *inside* math | the accent inside the formula | `\hl{}` |
| `{p}(Mnih et al., 2015)` | grey italic citation | `\paper{}` |

**Leave a blank line after a `$$…$$` block.** Prose resuming on the line straight after a
display equation is not read as the same paragraph: the block splits, and each inline `$x$` in
it becomes a paragraph of its own. The slide still builds and `_qa.mjs` still passes — it is
only visible in a render, which is how it reaches a lecture unnoticed.

Extra KaTeX macros available: `\hl` `\alert` `\E` `\R` `\argmax` `\argmin`.
Markdown tables, lists and `code` work as usual.

## 4. Block directives

Blocks open with `::: name [argument]` and close with a bare `:::`. They nest.

```
::: reveal            one click-reveal step — this is \pause. Number them by order of appearance.
::: note              presenter note; never rendered on the slide
::: lede              the intro line under the title
::: small             de-emphasised paragraph (the \footnotesize asides)
::: keypoint          the thesis; pins to the bottom rule when it ends the slide. Each source line
                      is its own line on the slide: contrasted ideas go on separate lines

                      ONE SENTENCE, ONE LINE. In `keypoint`, `lede`, `small` and in the caption of
                      a `widget`, `figure` or `video`, every source line is its own line on the
                      slide. Write one sentence per source line and keep it short enough to fit,
                      so that no sentence starts in the middle of a line and none leaves a word
                      alone on the next. Elsewhere the break is explicit: a trailing backslash in
                      a body paragraph or a column, `<br>` in a `quiz` question, a table cell or a
                      standout title. A block that holds display maths is left as one run.
::: block Title | note     a beamer block; `.accent` and `.red` variants
::: algorithm Name | input …; output …
                      the algorithm box: one statement per line, loops by indentation. Each line is
                      `[keyword] body // margin note`, two leading spaces per nesting level; `!` before
                      the bracket lights that line (the update rule, with its changed token in `\red{}`);
                      a `---` line starts a footer (an implementation remark). Keywords are the deck's
                      vocabulary: initialise, for each, repeat, until, start, act, learn, move, read off.
                      Every procedure that a demo animates gets one; see docs/agent-notes/algorithm-box.md
::: paper             the paper card, on the slide that introduces a paper: one `- Label | text` line
                      per cell — `Why it is here`, `What it is`, `Why it matters`. A band of three cells
                      under the title; inside a `::: col` the cells stack. Keep each cell to two lines
                      (about 95 characters) and put the title, authors and venue in the slide's `sub:`
::: cols c2           column layout: c2 | c3 | wide-l | wide-r
:::   ::: col Heading     one column; `.accent` colours the heading
::: center            centre the contents
::: table center      wrap a markdown table and centre its cells
::: qstrip [n]        the four-question strip; n defaults to the slide's `q:`
::: tracker           the three-axis cube tracker, drawn from the front matter
::: lineage [cell]    the 2x2 lineage grid; cell defaults to `lineage_here`
::: flow  lbl1|lbl2   boxes joined by arrows; children are a list, `Title | subtitle`
                      prefix an item with `!` to emphasise, `!!` to mark it a hazard.
                      The arrow labels are drawn by CSS `content: attr()`, so they are
                      plain text — markdown and maths in them will not render.
                      A last label `loop` (or `loop: text`) draws a dashed return arrow
                      from the last box back to the first, for a cycle: `::: flow | | loop: again`.
::: widget id {json}  mount an interactive widget; the child text becomes its caption
::: wformulas         a list of formulas, one per state, for the widget on the same slide to
                      show one at a time (KaTeX runs only at build time, so a widget cannot
                      typeset maths itself). Hidden until the widget adopts it — see
                      kernel-gallery for the pattern: find it, move it in, toggle li.on.
::: quiz Question?    a check-yourself question; see below
::: figure name [| width]   a picture from assets/chNN/; child text is the caption
::: video  name [| width]   a clip from assets/chNN/name.mp4 with assets/chNN/name.jpg as poster
```

### Figures and clips

Pictures live in `assets/chNN/` and are **inlined as data URIs**, so a chapter stays one shareable
file. Name them without the extension; `.jpg` `.png` `.svg` `.webp` `.gif` are tried in that order.
A name containing a slash is taken as a path under `assets/` instead, which is how two chapters
share one picture.

```markdown
::: figure windfarm-graph | 900
Nodes are turbines; edges carry the ==wake distance==. The caption takes markdown and maths.
:::
```

`width` is the figure's `max-width` in pixels. The content area is **1152 x 528** px on a slide with
a title and a subtitle, so a 2.09-aspect source page fits at about 900. There is no automatic
shrink-to-fit: set the width, then check with `_qa.mjs`, which reports any slide whose content
comes within 6px of the footer.

A clip is the same, plus a poster frame that carries the PDF — Chromium prints the poster, never a
video. Both files must exist: `assets/chNN/robot-mapf.mp4` and `assets/chNN/robot-mapf.jpg`.

```markdown
::: video robot-mapf | 300
Agents in blue, tasks in red.
:::
```

Clips are muted, looped and autoplaying, so keep them short and silent — they are figures that move,
not media. Re-encode anything large before it goes in `assets/`; the whole of Chapter 0's three
clips comes to 126 KB.

Add `.plain` (`::: figure.plain name`) to drop the hairline and white ground, for a picture that
already has its own frame.

### Quizzes

One question, a few options, and the reason revealed the moment a guess is made. The convention
in this course is **four milestone quizzes per deck**, each after the concepts needed to answer it.
Place a quiz on its own slide. Additional worked and transfer problems use `::: reveal`, so students
can predict or calculate before seeing the solution. Do not force a fixed number of conceptual sections.

```markdown
::: quiz In finite tabular Q-learning, assume coverage, bounded rewards, $\gamma<1$ and suitable step sizes. With fixed $\varepsilon=0.1$, what happens?
- The behavior policy eventually stops exploring
- =$Q$ converges to $Q^*$, while the behavior policy keeps its exploration branch
- Exploration prevents convergence under these assumptions
Q-learning is **off-policy**: its greedy target differs from its exploratory behavior.
The convergence claim depends on the assumptions stated in the question.
:::
```

- The question is the text on the opening `:::` line. It takes markdown and maths.
- Each `-` line is an option; **prefix the right one with `=`**. Options are lettered A, B, C…
  in the order written, so shuffle them yourself — do not leave the answer at A every time.
- Everything after the list is the explanation, shown once an answer is chosen.
- The build **fails** on a quiz with no `=`, with fewer than two options, or with no question —
  a silently unanswerable question would otherwise reach a lecture theatre.

Answering marks the chosen option and the right one, fades the rest, and opens the explanation;
it does *not* advance the slide, so the class can read the reason before anyone presses on. The
printed deck and the PDF are the **answer key** — every quiz prints with its answer marked and
its explanation open.

### Worked example

````markdown
### Temporal Difference — learn a guess from a guess
{q: 1}

::: qstrip
:::

After a *single* transition, update:

$$V(s_t) \leftarrow V(s_t) + \alpha\big[\underbrace{r_{t+1} + \gamma V(s_{t+1})}_{\hl{\text{TD target}}} - V(s_t)\big]$$

::: reveal
::: keypoint
TD $=$ the model-free-ness of MC $+$ ==the bootstrapping of DP.==
:::
:::

::: widget mc-vs-td {"alpha":0.1,"seed":7}
Both methods see the identical stream and differ only in the target.
:::

::: note
Ask the class to predict which curve is smoother before pressing +100.
:::
````

## 5. Widgets

Widgets live in `deck/widgets/<id>.js` and register themselves:

```js
IE437.widget('my-widget', function (host, opts) {
  host.innerHTML = '<div class="wbar">…</div><div class="wbody">…</div>';
  // helpers: IE437.svg(w,h)  IE437.el(tag,attrs,parent)  IE437.plot(svg,spec)  IE437.rng(seed)
  return { finish: function () { /* run to the end — used for PDF export */ } };
});
```

**Maths inside a figure.** KaTeX runs only at build time, so an SVG label cannot be typeset by it;
`IE437.math(parent, x, y, tex, attrs)` is the substitute. It sets a small TeX subset in the KaTeX
faces (letters and lowercase Greek italic in KaTeX_Math, digits, brackets, relations and operators
upright in KaTeX_Main): `V^\pi(s'=s_1)`, `T(s,\pi(s),s_1)`, `\max_{a'} Q^*(s',a')`, `\{ \}` for
literal braces, `\text{..}` for upright prose in the deck's sans, `\red{..}` and `\hl{..}` to colour a
run. The KaTeX faces set small, so give it 1.25 times the size you would give a sans label (the Ch 7
widgets route every maths-looking string through it with that factor). Use it for every label that
names a quantity; plain words stay in the deck's sans.

**Revealing an equation one line at a time.** Inside maths, `\step{k}{…}` makes its argument a click-reveal fragment in group `k` (a KaTeX macro for `\htmlClass{frag}{\htmlData{frag=k}{…}}`; the deck reads the group index off the inner span). Lines sharing a `k` appear together, and the groups count up from 1 in the order they should appear. Use it in an `aligned` block so the hidden lines keep their place and the proof grows downwards, as Ch 7's policy improvement theorem does. On a slide that also has `::: reveal` blocks, the build numbers the reveal blocks after the equation's last `k`, so a keypoint under a stepped derivation appears once the derivation is complete (Ch 7's Bellman optimality derivation).

**A stepped picture before its keypoint.** A widget that declares steps adds its presses after the slide's reveals, so by default a `::: reveal` keypoint appears before the picture is complete. The slide attribute `{widget: first}` reverses that order: the deck walks the widget's steps first, then the reveals (Ch 12's importance-sampling and horizon slides, 2026-12-07). Use it whenever the keypoint reads off the finished picture.

**Controls.** Prefer `IE437.slider(mount, {...})` to a pair of `+`/`−` buttons: one gesture instead
of eight clicks, and the value is visible *while* you drag rather than only after. Pass
`bare: true` when the widget already prints its own `.wlabel` and `.wnum` beside the track.

```js
var dial = IE437.slider(host.querySelector('[data-sl]'), {
  label: 'discount', min: 0, max: GAMMAS.length - 1, step: 1, value: gi,
  fmt: function (i) { return 'γ = ' + GAMMAS[i].toFixed(2); },
  on: function (i) { gi = i; draw(); }
});          // -> {get, set(v, fire), input, el};  a reset button calls dial.set(...)
```

**No toolbar navigation.** A widget carries no `back`, `next` or `reset` button — the deck's own
keys do all three, so a widget bar holds only the controls that are about *its* subject: a slider,
a toggle, a run button. Three engine hooks replace what the buttons did:

| you return | the engine does |
|---|---|
| `steps: n` and `step(i)` | `→` walks the widget after the slide's reveals are spent; `←` walks back. The widget becomes part of the reveal sequence rather than a thing with its own pager. |
| `reset()` | called every time the slide is entered, and again when the lecturer presses **`R`** — which resets the current slide's widgets and quizzes in place, keeping the reveals already shown. Stepping off and back on (`↑` then `↓`) still works. |
| `data-auto` on a control, or `auto()` | clicked ~400 ms after the slide lands, so a simulator is already running by the time it is discussed. |

A stepped widget may set its starting point from its mount options — `course-cube` takes
`{"step": 5}`, which is where Lecture 12 picks the walk up — and `steps` then counts only the
presses that remain. Printing and reduced-motion skip autoplay; `finish()` covers those.

**Say what to try.** A point you can drag or a plot you can click looks exactly like one you
cannot. Any mount may carry a `"try"` prompt, and the deck sets it as a blue pill **where the
action is**. It pulses when the slide is entered, dims after the first touch, lets clicks through
to the figure, and never prints:

```markdown
::: widget mobo-hypervolume {"mode":"hvi","try":"Drag the red point f"}
::: widget ucb-heater {"kappa":0,"try":"Drag κ","tryAt":"bar"}
```

By default the pill sits on the widget's figure: the element the widget marks `data-try-anchor`,
else the first chart it drew, at its top-left — or `"tryAt"` `"tr"`, `"bl"`, `"br"` for another
corner, or the exact spot the widget gives as `data-try-x` / `data-try-y` (pixels from the
figure's top-left, chosen to cover nothing). Use `"tryAt": "bar"` when the action is a slider or
a button in the bar, so the hint stands beside the control. A widget sets `data-try-off` on its
host while there is nothing to touch yet.

Keep the text to a few words that name the action and its target. Give one to every widget with an
interaction a reader would not guess; leave it off widgets that only step with `→`, and off a bar
already crowded with labelled buttons, where it would push the title onto two lines.

Rules that keep the PDF honest:

- Seed every random number generator with `IE437.rng(seed)` so a rebuild is reproducible.
- Size SVGs in real pixels via `IE437.svg(w, h)`; they are not scaled, so fonts stay at 100%.
- Implement `finish()` — `pdf.mjs` calls it before printing so the PDF shows a trained result,
  not an empty chart.
- `build.mjs` emits the `<script>` tag automatically for every widget id you reference, and
  warns if the file is missing.
- A definition several widgets must agree on lives in a **shared helper file**, `deck/widgets/_name.js`,
  which is not a widget and is never mounted. A widget that needs it carries the comment line
  `/* shared: _name */` near its top; the build inlines each helper once, before every widget of
  the deck. Ch 11's `_heater` is the one so far: the bent heater every demo of that chapter runs on,
  `IE437.heater.step(x, u)`, with its band `B` and bend `c`, so that the slide can state the
  truth once and a student can check any demo's number from it.

Currently available:

| chapter | widgets |
|---|---|
| Ch 0 | `ai-vs-decision` · `modeling-loop` · `course-cube` (3-D map, walked) · `given-ledger` |
| Ch 1 | `formulation-balance` · `convex-set` · `convex-watershed` · `first-order-proof` (necessary / sufficient / counterexample) · `kkt-point` (draggable) · `kkt-wall` (balance / adjustable bound and shadow price) · `trust-region` |
| Ch 2 | `bayes-anatomy` · `bayes-update` · `ci-vs-cr` · `bayes-regression` · `ridge-lasso-prior` · `bayes-predictive` (coin batch / Normal prediction) · `ch02-experiments` (sampling, Poisson, Normal precision, categories, residuals, regularisation) |
| Ch 3 | `factor-count` · `explaining-away` · `inference-cost` · `influence-diagram` |
| Ch 4 | `gp-posterior` · `acquisition-zoo` · `acq-optimisers` (inner argmax: surface / grad / direct / cma) · `ucb-heater` (one UCB choice, stepped) · `bo-run` · `constrained-ei` (EI × PF vs plain EI, stepped) · `mobo-hypervolume` (Pareto front / HV & HVI / PHVI / EHVI / HVPI, stepped) · `bo-frontier` (three walls: stream map and lab thread / kernel choice / dimension / inducing points) · `explore-regret` |
| Ch 5 | `two-failures` · `surrogate-exploit` (run / bound) · `offline-heater` (thread / try, stepped) · `conservative-coms` (term ×3 — the loss built one term at a time / dial — trust-region search at every α / optimiser — the 2 × 2 of model and search, stepped) · `lookahead-brake` (what Algorithm 2 climbs: says − 0.9 × promises, on a sketch; stepped) · `coms-tabular` (stepped) · `mbo-papers` (the chapter's paper map, clickable; `start: 1` opens on Session 2; `set` picks the chapter) · `lcb-flip` (UCB vs LCB on one GP) · `ensemble-alarm` (the κ rule on a bootstrapped ensemble) · `nml-explain` (the NML formula step by step: pretend and refit, score, normalise, decide; query-x slider) · `fgm-stitch` (graph / stitch) · `ko-discrepancy` (simulator + GP discrepancy) |
| Ch 6 | `forward-inverse` · `gen-pictures` (source figures redrawn: goal / latent / arch / reparam / terms `k` 1–3 / ladder, stepped) · `kl-direction` (the two KL directions, stepped) · `elbo-views` (jensen, stepped / prior: draws from the prior against p(x|z), stepped / gap: q against a two-peaked posterior, sliders) · `latent-beta` · `mbo-papers` (`set: "ch06"` — generators and G1–G4; solid = builds on, dashed = compared; grey tags = not strictly offline) · `manifold-search` (g1: search the plane or the code, stepped / g4: guided sampling on a thin valid set, `s` slider) · `cond-bars` (heater / try / ratio, stepped; abc kept) · `cbas-ladder` (prior → one shot → ladder, stepped) · `condition-shift` · `kl-tilt` (q ∝ p·e^{β·estimate}; β slider, → switches the estimate to μ − 2σ) |
| Ch 7 | `mdp-pictures` (source figures redrawn: career / loop / graph, `stationary` / grid / arrays / async / gpi / readoff — the greedy policy read off V^π, stepped) · `backup-tree` (the backup-diagram family: tree / eval, `q` / opt / qopt / improve, stepped; Ch 8 adds the sampled modes return / sample / sarsa / qlearn (blue = the action taken, thin red = a value only read, a last press executes the blue branch to s_{t+2}), with `nums` for a worked update (`nums.mc` adds the Monte Carlo line to sample; `both` writes SARSA's line beside Q-learning's; `both` with `policies` names π_B on the data and π_E on the target and writes both rules) and `names` to relabel the nodes, two named `actions` for the heater) · `mdp-pictures` gains `count` (the model counted from four episodes) and gpi `labels: "q"`; its ladder takes `plates` (an array of {title, line, formula, note, loop}) with `start`/`upto`, so other chapters can stack their own methods · `value-propagation` · `dp-schedules` · `discount-dial` · `contraction-rate` |
| Ch 8 | `bandit-arms` (arms: pull and watch the sample means / curves: the 10-armed testbed for three ε / soft: the ε-soft and ε-greedy bar charts) · `rl-roadmap` (the on/off-policy × non-bootstrap/bootstrap map, or with `grid: "problems"` the opening grid of model known/unknown × one state/many in the same frame; `cell` or `cells` lights the current cell, `skip` greys a cell as "not in this course", `dim` greys the rest, `title` replaces the heading) · `backup-tree` sampled modes (see Ch 7) · `mc-vs-td` (the random walk, chain drawn above the charts; `auto` episodes on arrival) · `gpi-explore` and `cliff-walk` (`mode: "problem"` draws the arena alone for the slide before the demo; `auto` episodes on arrival) · `six-rooms` (the source's Q-learning example, one update per press, converged Q* computed for terminal F) · `dqn-pictures` (pipeline / ball / buffer / samenet / moving / targetnet / schematic, the source's DQN figures redrawn) · `deadly-triad` (the two-state chain and a counted bar per ten updates) |
| Ch 9 | `control-grid` · `dt-to-hjb` · `lqr-riccati` · `pontryagin` |
| Ch 10 | `control-grid` (reused as the act tracker) · `backup-tree` modes `score` (Route 1: θ on the decision edges, P routes the gradient, stepped 2) and `deterministic` (the Q backup with the inner expectation over a′ collapsed to one edge μ(s′), stepped 2) · `pg-trajectory` (the source's scored-trajectory figure on one heater episode: `law` / `return` / `causal` / `baseline` / `nstep` with `n`, stepped) · `pg-pictures` (`families` Venn / `scores` one-parameter example / `noise` white against OU / `loop` the policy makes its own batch and the KL ball, stepped) · `policy-gradient` · `baseline-variance` · `mdp-pictures` ladder plates (the Ψ_t ladder and the closing ladder) · `continuous-argmax` · `ddpg-gain` (DDPG on the heater, γ = 0.9, the quadratic critic against the true one, the gain against the discounted Riccati gain 0.588) · `ppo-clip` · `ppo-gain` (full maximisation of the plain and the clipped surrogate per batch on the Gaussian gain policy) |
| Ch 11 | `model-use-ladder` (with `lit`) · `plan-pictures` (`cluster` with `intro` draws the heater alone, band and bend named) · `route-pictures` · `heater-model` · `heater-pictures` (Ch 9's, with `x0` and `measured`) · `rollout-drift` · `dyna-gain` · `task-vs-prediction` · `mdp-pictures` (ladder) · all heater demos on the shared helper `_heater` |
| Ch 12 | shared helper `_offlinelog` (the heater's two-shift log of 240 transitions, its critic and every learner: naive, sarsa, weighted, td3bc, cql, iql; loads after `_heater`) · `log-pictures` (computed from the log: `plane` with `intro` / `clone` / `filtered` / `modes` / `lines`, the outcome figure; `slice` with `variant` `naive` / `online` / `fence` / `pull` / `cql` / `ensemble`, the fitted value against the action at x = 1; `onestep`, Lecture 5's chart beside the slice; `states`, the logged states against the states a learned policy visits; `tilt`, a slider) · `log-heater` (the demos, one dial each: `naive` with a toggle for a log that tried many actions, `weighted` λ, `td3bc` ω, `cql` α, `iql` τ; `all` with `view` `promise` / `plane`, the two summaries) · `offline-pictures` (drawn, stepped: `loop` / `explosion` / `tokens` / `luck` / `chain` / `gain` / `pushpull` (with `variant` `value`) / `arms` / `mopo` / `bottlenecks` / `horizon` / `reweight` / `support` / `dip`; `expectile`, a slider, with `names` `iql` for the same picture in IQL's symbols) · `backup-tree` modes `offline` (with `policy`) and `insample` (mounts of these two take `from` / `upto`) · `offline-stitch` · `ope-variance` (two curves and the horizon; `{"all": true}` for the five estimators) · Ch 7's `mdp-pictures` ladder and Ch 0's `course-cube`, reused · (`offline-divergence` and `conservative-cql` are no longer mounted) |
| Appendix | `gaussian-four` · `mc-estimator` · `variance-split` (and Ch 2's `ci-vs-cr`, reused) |

A widget mounted by more than one chapter takes an option saying which state its `finish()` should
freeze for the PDF — `course-cube` takes `{"step": n}`, `given-ledger` takes `{"lecture": n}`.

Several of these are **redrawings of figures in the original PDF decks** (`lecture_slides/`) rather
than new inventions — the three-axis cube, the AI/decision-making pipelines, the modelling and
solving loop, the formulation seesaw, the convex/non-convex sets. When a source slide already has
the right picture, redraw it in the deck's own language instead of replacing it. A widget with no
`.wbar` renders as a plain figure panel, which is what those use.

## 6. Colour and vertical rhythm

**Colour.** The chrome is monotone ink and stays that way: ticks, rules, progress bars, list
markers, table heads, panel borders, the active chip of the question strip. Colour is reserved
for meaning — `==text==` is the deck's single emphasis colour (`--accent`, blue), and the
semantic tokens `--slate --amber --red --purple --green --teal` label series in a chart or a
crossed axis. Never tint something merely to decorate it. To restyle the whole course, change
`--accent` in `deck/deck.css`; nothing else refers to a literal colour.

**Surfaces are recessed, not raised.** The slide ground `--paper` is the lightest surface in the
deck. Every panel — equation plate, table, block, lineage grid, tracker, widget shell — sits on
`--panel`, a step darker, and anything emphasised within one sits on `--panel2` with an ink
outline. A panel is therefore an inset in the page, never a white card floating above it.

**Maths is set for the back row.** A display equation is what its slide is about, so it is
set well above body size, while inline maths tracks whatever it sits in and so stays in
proportion inside an aside, a column or a caption. A slide that stacks several derivations
and runs long takes `{math: compact}` rather than a hand-tuned size.

**Size — set for the back row.** The type is sized to be read from the back of a hall, not from a
laptop: body prose is 18.5px on the 1280x720 stage, table cells 16.5px, display equations 20.5px.
Those are deliberately large, so a slide that runs long would reach the footer.

**Fit — the slide shrinks before it collides.** So `deck.js` measures every slide on arrival and,
if the content overruns, steps down a single custom property `--ts` until it clears the footer by
8px. Only prose answers to `--ts` — paragraphs, lists, tables, block bodies, equations, the
keypoint. A widget sizes its own SVG in real pixels and is **not** scaled, because shrinking it
would undo the axis labels the widget was careful about.

The floor is `0.86`. Past it a slide is not too large, it is too full, and quietly setting it at
70% would hide an authoring problem rather than fix it — so the engine stops there, leaves
`data-ts` on the slide, and lets `_qa.mjs` report it. **A slide carrying `data-ts` is a slide to
consider splitting**, not a slide that is finished. Nothing needs to be written to use any of
this; it is what happens when a slide is too long.

**Rhythm — measured at runtime.** CSS cannot know how tall a paragraph will set, so `deck.js`
measures each slide after the fonts load and gives the leftover height back in this order:

1. **the gaps**, evenly, capped at 64px;
2. **the tallest growable block** — a table, lineage grid, flow or panel grows its rows by up to
   40% (max 120px) rather than leaving a hole;
3. **whatever is still left** centres the column.

So a slide fills its canvas evenly without any per-slide tuning. Supporting this:

- a leading `::: tracker` or `::: qstrip` is hoisted out of the body and set under the title as
  header furniture;
- top-level bullet lists are set as full-width rows on hairlines, and display equations sit on a
  panel plate, so even a plain text slide carries the canvas;
- `{fill: center | split | tight}` opts out of the measurement if a slide needs a fixed rhythm.

## 7. Build

```bash
node build.mjs ch08              # one chapter
node build.mjs --all            # every chapter, plus the html/index.html launcher
node build.mjs --all --linked   # dev build: reference deck/ rather than inlining it
node pdf.mjs  ch08              # html -> html/pdf (1280x720 pages, all reveals opened)
```

Each chapter builds to **one self-contained file**: deck.css, deck.js, the widgets it uses,
KaTeX and the display faces are inlined, so a chapter can be copied anywhere and opened with
no network and no sibling `deck/` folder. Use `--linked` while iterating on `deck/deck.css`,
when a stylesheet edit should show on reload without a rebuild.

Fonts fail *silently* — a missing face just falls back and the page still renders, so the build
asserts instead: if any `url(fonts/…)` survives the inlining pass it throws. Keep that check.
KaTeX's `@font-face` blocks end their `src:` run at the closing brace rather than a semicolon,
which is exactly how the maths spent a build rendering in the wrong typeface.

In the browser: `→`/space advance one reveal, `←` back, `↑ ↓` skip a slide, `M` index,
`R` reset the slide's widgets and quizzes, `P` print to PDF, `F` fullscreen, `?` key help.
