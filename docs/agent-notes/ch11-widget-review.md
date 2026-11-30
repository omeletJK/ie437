# Ch 11 widget review — what each experiment is for, and how to make it sayable (2026-11-30)

*Written at the professor's request after the 2026-11-29 density pass: "the widgets of Ch 11 are
mostly very complex and hard to explain; state the purpose and the message of each experiment,
and propose changes to the structure and the captions so the intent comes through." Proposals
only; nothing applied, nothing committed. Slide numbers are the built deck's (80 slides).*

## The one diagnosis

Every computed demo in Ch 11 prints two or three panels, a number row of five to seven cells,
one or two sliders and a two-to-three-sentence caption, and asks the lecturer to read all of it.
Three of the six demos carry two messages at once. The heater's band-and-bend setting is
re-explained in every caption instead of once. The Ch 8–10 rule for a demo, one picture plus one
key sentence with the numbers in the note, is not met by any of the six. The stepped pictures
(`plan-pictures`, `route-pictures`, the ladders) are mostly fine; the trouble is the demos.

## Per widget: experiment, message, what is in the way

### Opening and trackers (fine as they are)

| slide | widget | experiment / picture | message | verdict |
|---|---|---|---|---|
| 2 | `plan-pictures detours` | the direct road and the detour through a model, two signboards crossed out | Lectures 8 and 10 set the model aside; today asks what it is worth | keep |
| 4 | `plan-pictures bill` | the HalfCheetah shapes on a log axis, two braces | ten minutes against ten days: sample efficiency is the whole reason | keep |
| 6, 27, 53, 73 | `model-use-ladder lit` | the source's four-row map with the current row lit | the tracker; rows 2 and 3 are today | keep |
| 23, 74 | `mdp-pictures ladder` | the plates, one red line each | one loop, the use of the model changed | keep |

### Act 1 — plan in the learned model

**Slide 10 · `heater-model fit`.** Experiment: a random base policy excites the heater inside
the band (reset to 0 when it leaves), least squares fits $x'=\hat a x+\hat b u$ on the first $N$
transitions of one seeded stream, the Riccati recursion turns $(\hat a,\hat b)$ into $\hat k$;
slider $N$ from 4 to 200. Message: *Version 1 works when the structure is right and the data is
where the model is used: with enough transitions $\hat k\to0.618$.* In the way: the left panel
plots $x'$ against $x+u$ with amber crosses tied to each dot, a projection that needs a sentence
of its own to read ("the model is a plane in $(x,u)$, so…"); the right panel alone carries the
message; the number row prints five cells ($N,\hat a,\hat b,\hat k,|\hat k-0.618|$).
Proposal: drop the crosses (or the whole left panel) and keep $\hat k$ against $N$ with the
dashed 0.618; one number, $|\hat k-0.618|$; default $N=12$ (wandering) is right, the lecturer
drags to 200.

**Slide 11 · `plan-pictures cluster`.** Picture: $x'$ against $x$ at $u=0$, the band shaded, the
truth red and bending, the fitted line blue and straight, the plan's green arrows walking out
along the line. Message: *the plan goes where the data is not; $p_{\pi_f}\ne p_{\pi_0}$ read off
the picture.* Verdict: keep, and make it **the one figure format of Act 1's heater**: the same
axes, band, red truth and blue line should underlie every later heater picture.

**Slide 13 · `plan-pictures lane`.** The car leaving the lane, then corrected. Keep.

**Slide 15 · `plan-pictures staircase`.** Picture: five-box input windows, blue data boxes turning
green as predictions feed back, red output. Message: *to predict $k$ steps ahead the model is fed
its own guesses.* In the way: the five-box window is the source's $L=5$ auto-regressive GP; the
chapter's model is one-step, so the five boxes raise a question the slide does not answer.
Proposal: a three-box window, or the caption's first line says "the source's model looks five
steps back; ours looks one, and the mechanism is the same".

**Slide 16 · `rollout-drift`.** Experiment: a linear model fitted on 300 band transitions; a fixed
action sequence (a scaled sine from $x_0=0.15$, the slider is the scale, labelled by how far the
model's rollout reaches); the model composed with its own output (open loop) against the model
applied once from the measured true state at every step; both errors on a log scale. Message:
*open-loop error compounds by decades once the plan leaves the band; one step from the measured
state stays at one step's worth, which is why MPC can plan short.* In the way: (1) panel 1
repeats slide 11's picture in a different style; (2) the green curve is called "re-planned" but
nothing is re-planned, the actions are the same fixed sequence and only the starting state is
re-measured, so the word contradicts the Version 3 box the students just read; (3) two sliders
(reach, horizon) and a seven-cell number row. Proposal: drop panel 1 (or draw it in the cluster
format); rename the green curve "from the measured state"; drop the horizon slider (fix 14);
keep the reach slider; one number, the factor at the horizon.

**Slide 20 · `plan-pictures fan`.** Experiment: eight bootstrap linear fits on 60 band
transitions; a measured trajectory under $u=0.4$ up to the band's edge; each member rolled eight
steps open loop; green slices of the member spread at steps 2, 5 and 8. Message: *an ensemble's
disagreement grows with the horizon as the state leaves the data.* In the way: the members are
straight lines, so the fan is thin (sd 0.03 to 0.17) while the truth bends away to 2.27 against
a member mean of 4.13: **the truth leaves the fan entirely**, and a student who looks will ask
why the planner should trust a fan that misses the world. Proposal: say it on the slide, because
it is the right lesson: "the fan is the model's doubt inside its own class; a class that cannot
bend has no doubt about the bend", with the truth's exit marked in red; this is the seed of
Act 3 (a misspecified class must choose where to be wrong). Alternatively give the members a
quadratic class so the fan opens where the data ends; that hides the lesson and is not
recommended.

### Act 2 — learn a policy from the model

**Slide 29 · `route-pictures chain`**, **32 · `bias`**, **35 · `stages`**, **36 · `rows`**,
**44 · `triangle`**, **47 · `arrows`**: pictures, each with one message, all readable. One
caption fix: `stages` step 0 calls the two curves "the plan" and "the model's motion", which
does not say whose trajectory each is; write "the optimiser's trajectory" and "the trajectory
a policy could reproduce". (2026-11-30: that fix left the lede, the caption and the note
reading the same two curves three ways. The source's step 0 is collocation's picture, the
chosen states against the motion the dynamics give them; Lecture 9 taught shooting only, so
the gap was an untaught concept. Redrawn: dashed dark dots are the planner's trajectory, grey
is what the current policy would do from the same start, and the policy constraint of press 1
makes them one curve, the planner's. See `docs/agent-notes/ch11-rework-plan.md` item 7(i).)

**Slide 33 · `heater-model backprop`.** Experiment: the fitted model frozen at
$(\hat a,\hat b)=(1.02,0.95)$; the policy $u=-kx$; $J(k)$ over a horizon $T$; $dJ/dk$ by a closed
form and by the sensitivity recursion; right panel $|dJ/dk|$ against $T$ for this $k$, for $k^*$
and for an unstable $k=-0.2$; sliders $k$ and $T$. Message: *the product of Jacobians is
$\rho^t$ on the heater; outside $|\rho|<1$ the gradient grows geometrically with the horizon,
largest where the policy is worst: Way 1 is simple and unstable.* In the way: the number row
prints $dJ/dk$ twice, closed form and recursion, agreeing to $10^{-15}$; that is the author's
check, not the student's lesson; the default $k=0.3$ is stable, so the default picture shows a
flat blue line and the explosion only on the dashed red reference; the $T$ slider adds nothing
the right panel does not show. Proposal: drop the $T$ slider and the closed-form cell; number row
$k$, $\rho$, $|dJ/dk|$; keep the $k$ slider with the stable band shaded, and let the lecturer
drag $k$ past 2.1 or below 0 to watch the blue curve join the red one.

**Slide 50 · `dyna-gain`.** Experiment: Lecture 10's replay learner (quadratic critic, actor on
$\partial Q/\partial u$) on the heater; $K$ imagined transitions per real step from a least-squares
model refitted every ten real steps, each imagined transition also a learning pass; left $k$
against real steps, right the real steps until $|k-0.588|<0.04$ per $K$; toggle $\hat b-0.3$.
Two messages: *(1) with $K$ imagined per real step the real steps to settle fall twenty-fold;
(2) with a biased model more imagination moves the gain to the biased model's own optimum.*
In the way: (a) the widget's own header admits that on this linear heater the same $1+K$ passes
**without** imagined data settle equally fast, so message (1) as captioned ("the real steps
collapse") is not what the experiment shows; it shows extra updates, which replay alone gives;
(b) the default $K=0$ shows no Dyna at all until the slider moves; (c) six number cells.
Proposal: make the learner **online, as Dyna-Q is**: each real transition used once, no replay,
plus $K$ imagined updates from the model; then the imagined data is the only re-use and
message (1) is true as stated. Default $K=5$ with the $K=0$ curve dashed behind it; keep the bias
toggle, which is the act's honest ending; number row $K$, real steps to settle, final $k$.

### Act 3 — fit the model for its use

**Slide 54 · `plan-pictures twoloss`** (the two loops) and **56 · `route-pictures onenum`**
(the one-number planner, slope ½): keep. `onenum` prints four formulas under two panels; the
right panel with the red gap and the two derivatives is enough, the left parabola can go.

**Slide 59 · `task-vs-prediction`.** Experiment: truth the bending heater, model class a straight
line; fit 1 least squares on band data; fit 2 minimises the distance between the model's one-step
planner $u=-kx$ and the expert's planner on the truth over task states $x\sim N(0,\sigma^2)$;
slider $\sigma$ "where the task lives". Panels: the three control laws, two bar pairs
(prediction loss, task loss), a parameter block and a four-line note. Message: *a class that
cannot be right everywhere must choose where to be wrong; the task loss puts the error where
the controller does not care: predicts 5× worse, controls 2× better.* In the way: three columns
of which the right-hand text column repeats the caption; the slider's label is abstract; the
"$a=0.71$ pretends the heater decays by itself" nuance is a note, not a slide. Proposal: the
control-law panel and the two bars only; delete the note column and the parameter lines; label
the slider "task states reach $|x|\approx$", the same wording as slide 16's; one number per bar.

**Slide 60 · `convex-watershed`.** Lecture 1's descent demo reused. Message: *on a bowl every
start reaches one bottom; on a wave the planner stops in the nearest dip.* In the way: the axis
is $x$ and the curve $f$, but here they stand for the action sequence and the plan's cost; the
slide has no caption. Proposal: a one-line caption, "here $x$ is the plan and $f$ the model's
cost of it".

## Structural proposals, in order of effect

1. **One slide that introduces the heater with its model unknown**, before Version 1: the
   cluster picture (slide 11's format) with "the band" and "the bend" named in two sentences,
   the constants $B=1.2$, $c=0.35$ and every noise level in the note. Today those facts sit in
   the Learning-route keypoint as a formula with constants, and each demo caption re-explains
   them. After this slide every caption may say "band" and "bend" and stop.
2. **One figure format for the heater in Act 1**: $x'$ against $x$, band shaded, truth red,
   fit blue. Slides 10 (left panel), 16 (panel 1) and 20 (background) each draw it differently.
3. **Per demo: one message, one panel that carries it, one dial, one number.** The cuts above:
   slide 10 keeps the $\hat k(N)$ panel; 16 loses panel 1 and the horizon slider; 33 loses the
   $T$ slider and the duplicate derivative; 50 loses four number cells; 59 loses the text column.
   Everything cut goes to the note, where the chapter already keeps the verified values.
4. **Defaults that already show the message**: 50 at $K=5$, 33 with the unstable reference
   drawn heavy, 59 at $\sigma=1.6$ (already so).
5. **Two honesty fixes that are also simplifications**: rename "re-planned" on slide 16; make
   the Dyna learner online on slide 50 (or, if the replay learner is kept, add the control bar
   and claim only "more updates per real step, made legitimate by a model").
6. **One admitted limit that becomes a teaching point**: the fan of slide 20 does not contain
   the truth; say so and point at Act 3.

The pictures need no structural change; the chapter's argument is in the escalation and the
ladders, which read well. Effort if all of it is approved: about half a day for the six demos
(cuts and defaults are small edits; the online Dyna learner is the one piece of new code and
needs its numbers re-verified in node), an hour for the captions and the new heater slide, then
the visual walk.

## What was done (2026-11-30)

The professor approved everything ("전부 적용"). Applied the same day; 80 → 81 built slides, the
walk clean (no overflow, no overlap, no over-wide maths, no console errors), the wrap detector at
zero. Not committed; the professor commits.

- **`dyna-gain`** rewritten around an online learner: Lecture 10's quadratic critic and gain actor
  take one TD step and one actor step per transition, real or imagined, with no replay buffer, so
  the $K$ imagined transitions per real step are the only re-use of experience. Step sizes
  $\alpha_w=0.15$, $\alpha_k=0.015$ chosen on a grid in node; seeds 1–3 settle at 1252 / 1480 /
  484 real steps for $K=0$, 100 to 150 for $K=5$, 40 to 60 for $K=20$; the biased model sends the
  gain to 0.65 from $K=5$ on. Default $K=5$ with the $K=0$ run dashed behind; three numbers.
- **`heater-model`** `fit`: the $x+u$ panel and its crosses went; one wider $\hat k(N)$ panel
  and one number. `backprop`: the $T$ slider and the closed-form cell went, the left panel is
  drawn at $T=20$, the unstable reference is heavy; three numbers.
- **`rollout-drift`**: the one-step panel and the horizon slider went (horizon 14); the green
  curve is "one step from the measured state", the band is shaded on the rollout; one sentence of
  numbers ending in the factor.
- **`task-vs-prediction`**: the parameter block and the note column went; slider labelled "the
  task's states reach $|x|\approx 2\sigma$"; one sentence under the bars.
- **`route-pictures` `onenum`**: the cost parabola went; one panel, two derivative lines.
- **`plan-pictures`**: `cluster` gained `{"intro": true}` (the heater alone, band, bend and data
  named, no fit, no steps); the fan's red label now reads "the truth bends away and leaves the
  fan: straight lines have no doubt about a bend".
- **Markdown**: a new slide opens Act 1, "The heater, with its model unknown — the band and the
  bend", on the cluster picture, its note holding the constants and every demo's noise level; the
  Learning-route keypoint lost its formula; captions and notes of the staircase, rollout, fan,
  backprop, stages, Dyna and watershed slides rewritten as proposed; the fan's formula shortened
  to fit.
