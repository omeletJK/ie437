# Ch 11 rework plan — the Ch 7–10 rules applied to Model-Based RL (2026-11-28)

*What Ch 11 (Model-Based Reinforcement Learning, 59 slides) needs to meet the rules settled on
Ch 7 (2026-11-09), Ch 8 (2026-11-11), Ch 9 (2026-11-15) and Ch 10 (2026-11-21 to 25). Written
before the work, for the professor's approval. The source is `lecture_slides/10. Model Based
Reinforcement Learning.pdf`, 141 pages, numbered 10 because it predates the renumbering (kept
outside the repository, present on the authoring machine), extracted page by page in
`md/_source/ch11_extract.md`. The source is five internal "MBRL lectures" plus a second author's
differentiable-MPC deep-dive; its own organising figure is the four-row ladder of p. 2, walked one
row at a time on pp. 3–8.*

## Diagnosis

- **Layout is nearly clean.** The walk (67 built slides, every press, 1280 × 720) finds one
  squeezed slide (Backup 3, the four-versions table with its `small` paragraph, 12 px over the
  fill), no slide past the footer, no overlapping blocks, no over-wide formula, no console errors;
  several slides sit exactly at capacity. The sentence-wrap detector (`_wrap.mjs`) flags 98 blocks
  where a sentence starts mid-line and 37 orphans on 55 of the 67 slides, ledes, captions, table
  cells and both standouts included; Ch 10 had 86 before its pass. The chapter has never had the
  one-sentence-per-line pass.
- **Five slides carry a picture** (widgets `model-use-ladder`, `rollout-drift`, `dyna-imagination`,
  `task-vs-prediction`, and the hand-drawn `dreamer-learning-loop.svg`). The other fifty-four are
  formulas, tables and prose: the Ch 7–10 situation. The source is unusually rich in figures to
  restore: the ladder (p. 2) and its lit walk (pp. 3–8); the learned-line-against-true-curve
  picture (p. 16); the car leaving its lane and the car corrected (pp. 25–26, "REPLANNING HELPS
  WITH MODEL ERRORS"); the HalfCheetah curve with "about 10 minutes" against "about 10 days"
  (p. 29); the compounding staircase where data boxes turn into predicted boxes (p. 37) and its
  "R.V.s | Data" annotation (p. 38); the fan of rollouts with widening slices (p. 41); PILCO's
  three panels of model bias (p. 63); the backprop chain with the model's trajectory drifting
  under it (pp. 61, 69); the three-stage build-up of trajectory optimisation into imitation
  (pp. 70–72) and the three-row ladder of optimisation problems (p. 74); Sutton's
  value/experience/model triangle (p. 98) and the short blue arrows sprouting from real
  trajectories (pp. 100–101); the two loop pictures, agent against agent-with-model (p. 125); the
  runtime bars (p. 134) and the non-realisable pendulum (p. 136).
- **The source's argument is kept, but in the wrong form.** The source's Act 2 is an escalation,
  Version 1 → 2 → 3 → 3+ → 4, each introduced by naming the failure of the last (pp. 17–47). The
  deck has the versions, as `::: block` pseudocode, the form the professor rejected on 2026-11-11,
  and interrupts them with a system-identification table, two arithmetic heater slides and a
  "what does plan through the model compute" table before the loop is even closed.
- **The three routes are exiled.** The source's third lecture (pp. 57–111, the largest) gives
  three ways from a learned model to a policy: backprop through the model (PILCO), imitate
  optimal control (GPS, PLATO), use the model's samples (Dyna, NAF, MBPO). The deck keeps Dyna and
  MBPO as Act 3, and sends Routes 1 and 2, the three-row ladder (p. 74), the dual-descent
  derivation (p. 75) and the "hazard admitted by the method's own authors" (p. 108) to two
  extension sections *after* the closing, which nobody reaches.
- **Act 4 is not in the source.** Six slides on Dreamer, DreamerV3 (Nature 2025) and a comparison
  table of PETS, MBPO and Dreamer. The source names Dreamer once, on p. 118, as the horizon of
  end-to-end policy learning ("learn simultaneously both the dynamic model and the policy"). The
  slide "What imagination teaches — calculate one target" is arithmetic in prose. Under the rule
  that a paper is cited where it carries a step, Dreamer carries one step, not an act.
- **Derivations are archived.** Seven backup slides and two extension sections, twenty-one slides
  after the closing: the KKT differentiation (Backup 1), the GPS program (Backup 2), the four
  versions side by side (3), the sample-efficiency trade (4, 4b), GPS by alternation, the local
  linear-Gaussian controller, PLATO, the whole differentiable-MPC bridge, the three routes, the
  bilevel design return. The rule since 2026-11-11: derivations in the body, one line per press,
  no appendix.
- **No algorithm boxes, no ladder, no paper cards, no tracker.** The source has algorithm boxes
  on pp. 18, 24, 26, 47, 61, 67, 76, 99–101, 107 and 131; twelve `{p}` citations carry the papers;
  "Where we are" is a table and the closing is the same table with a cell added.
- **Six arithmetic slides.** "Plan twice" (a three-row table), the temperature thread and its
  "Try it" (a second heater, two actions, as in old Ch 10), "Dyna — the same update from two
  sources" (a table of targets), "Why rollout error grows" (a table of bounds), "What imagination
  teaches" (a return computed by hand). Numbers go to the notes; the slide shows the picture.
- **No running system.** Lectures 9 and 10 ran the heater, $x_{t+1}=x_t+u_t$, cost $x^2+u^2$,
  gain $0.618$, through every act. Here the heater appears only in the two arithmetic slides;
  `rollout-drift` runs $x'=0.45x+0.5\sin 2x+0.35u$, `task-vs-prediction` runs $x'=0.9x+b(x)u$,
  `dyna-imagination` runs Sutton's maze. Nothing in the chapter *learns the heater's model*, which
  is the one thing a student of Lectures 9 and 10 would expect to watch.
- **Seams left open.** Lecture 8's counting-model slide ends "Lecture 11 returns to this branch
  once the learned model can carry its weight"; Lecture 10's opening foil asks why "a whole
  dynamics model is estimated first and then trusted as if it were true". Neither sentence is
  picked up. Lecture 10's closing promises "MBPO trains SAC on short synthetic rollouts, Dreamer
  trains an actor and a critic in latent imagination": true today, and must stay true. Lecture 12
  opens on "Lectures 8–11 could collect new transitions during learning"; the deck's closing
  does not say that every version here appends to $\mathcal D$.
- **Clean-up.** About twenty US spellings (optimization ×6, regularization, emphasize ×3,
  optimizer ×2, factorization ×2, summarizes, prioritizes, normalization, behaviors, maximizing,
  minimizing); forty-four bullet lines; a "Return later" row that contradicts the body rule; page
  references in `sub` lines; a Nature 2025 link; `{p}` citations without cards.

## The spine — one loop, and what goes wrong with it at every step

The professor's rule from the Ch 10 review (2026-11-23): no act scheme imposed from above; every
step forced by the problem the previous one leaves, the act boundaries falling where the problem
changes. The source gives the chain almost ready-made, because its Version 1 → 4 escalation and its
three routes are each introduced by a failure. Read down the middle column:

| what we have | what breaks | what changes, and where it comes from |
|---|---|---|
| Lectures 8 and 10 deleted the model twice and set two detours aside: count the model (Ch 8 p. 15), identify the system (Ch 10's opening foil) | the bill for deleting it: HalfCheetah's model-free curve needs "about 10 days" of real time where the model-based one needs "about 10 minutes" (p. 29); when real time is what is scarce, the detours were set aside too soon | put the model back, **learned**: run a base policy, fit $f$ to the transitions, plan through it (Version 1, p. 18); the ladder of p. 2 says what a model is for, a plan or a policy |
| Version 1: fit once, plan, execute the plan | $p_{\pi_f}(s_t)\neq p_{\pi_0}(s_t)$ (p. 23): the plan goes where the data is not, and the model is a straight line through a cluster that the true curve leaves (p. 16); worse with capacity; Lecture 5's optimiser-as-adversary | collect where the plan goes: append what happened, refit, repeat (Version 2, p. 24) |
| Version 2 | the plan is executed open loop; a mistake in the middle is never corrected (p. 25, the car leaves its lane); Lecture 9's plan-against-feedback picture | execute the first action, measure, re-plan (Version 3, MPC, p. 26): "the more you replan, the less perfect each plan needs to be", shorter horizons, even random shooting |
| Version 3 | the plan is still a rollout of the model composed with its own output: the staircase (pp. 37–38), predicted boxes replacing data boxes, so error compounds along the horizon; and the planner acts on the model's mean, which it has no reason to doubt (p. 30) | a model that carries its own uncertainty: $\sigma^2=\sigma_s^2+\sigma_m^2$ (p. 31), an ensemble as the cheap posterior (p. 33), the GP (p. 36), an uncertain input propagated by samples (pp. 39–40), the fan (p. 41); plan against the spread (Version 3+, PETS, pp. 42–43) |
| planning at every step | a search at every step is a search at deployment, forever; the ladder's right-hand column had a second consumer, the policy (p. 60); Lecture 10's object | learn a policy *from* the model, three routes (p. 60) |
| Route 1: the model is differentiable, so backpropagate through it into the policy (p. 61), Lecture 9's shooting view, Lecture 10's pathwise gradient | a product of Jacobians over the horizon: parameter sensitivity, vanishing and exploding gradients, and no dynamic programming because $\theta$ couples every step (p. 69); model bias, three fits through nine points (p. 63) | PILCO keeps Route 1 and pays with a GP that carries its uncertainty through the horizon (pp. 62–68: 17.5 s of cart-pole); or give up the chain and let the trajectory optimiser, which *has* dynamic programming, do the hard part |
| Route 2: let optimal control teach (pp. 70–74): one constraint added to Lecture 9's problem, $u_t=\pi_\theta(x_t)$, and the policy imitates the trajectory | the teacher's states are not the learner's (p. 92, DAgger's problem in control); the two must be made to agree | dual gradient descent (p. 75, with $d\mathcal L/dx^*=0$ struck out), the GPS alternation (pp. 76–77): "the optimal-control teacher adapts to the learner"; the local controller *is* $u=Kx$ with a Gaussian around it (p. 81); PLATO's KL term (p. 92) |
| Route 2 needs a planner that works inside the model (iLQR, local linear-Gaussian dynamics); Lectures 8 and 10 already have learners | keep those learners untouched and let the model only *make data* (p. 97: the score-function gradient "does not require multiplying many Jacobians") | Route 3: Dyna (pp. 98–99), the same Q-update from two sources; the Dyna-style recipe (p. 100) |
| Dyna | imagined data inherits the model's bias, "severe bias when the learned model is inaccurate" (p. 108, the method's own authors); planning harder on a wrong model is worse than not planning | short rollouts branched from real states, as few as one step (pp. 100–101, MBPO); NAF's $Q=V+A$ as Lecture 8's wall answered from the other side (p. 106) |
| every version and every route fits the model on a prediction loss, "independent of task, dependent on dataset" (p. 126) | a model can be prediction-accurate where the task does not care and wrong where it does; Act 1's objection made precise | fit the model *through* the planner: treat MPC as a policy class (p. 126), differentiate the argmin by its KKT conditions (pp. 129–131), a model built to be planned in (ICNN, pp. 51–55); the ladder's third row, dynamics as an inductive bias |
| a learned model, used three ways | the limits (p. 111): sometimes the model is harder to learn than the policy; every method here still appends to $\mathcal D$ | Lecture 12 strikes out that line |

So the acts fall in three places, not four: **plan in it** (Version 1 → 3+, the source's second
lecture), **learn a policy from it** (the three routes, the source's third lecture), **fit it for
the task** (the source's fourth and fifth lectures and the deep-dive). The latent-space Version 4
(pp. 44–49) answers a different problem, the observation being an image, and closes Act 1 as two
slides; Dreamer is one slide of Act 3, the policy branch of the ladder's third row.

## Work plan, in priority order

**1. The opening: the two detours, the bill, the ladder.** Title → "The two detours" with both
earlier sentences quoted as blocks: Lecture 8's "count the model, then value iteration" (Ch 8
p. 15, with its own verdict "errors in the model compound through planning") and Lecture 10's
"why estimate a whole dynamics model and then trust it" → "The bill for deleting the model":
p. 29 redrawn (item 7a), the one number that justifies the chapter, with Nagabandi's card →
"Two ways to come by a model" (p. 13), kept, bullets to prose → the ladder (p. 2, item 7b) as the
figure the chapter returns to, with row 1 lit "Lecture 9" and row 4 lit "Lectures 8 and 10", then
row 2's first arrow lit "today" → the learning route as one `lede` of the chain ("fit a model;
plan in it; collect where the plan goes; re-plan every step; carry the model's uncertainty; learn
a policy from it three ways; fit it for the task") plus the "Bring from" lines (Lecture 9: MPC,
the Riccati gain, $u=Kx$; Lecture 10: the pathwise gradient, SAC; Lecture 2: the posterior;
Lecture 5: the optimiser as adversary; Lecture 1: dual ascent, convexity, the trust region).

**2. Act 1 as the escalation, each version an algorithm box with one line changed.** The first
slide states the loop and the heater: a base policy excites the heater, least squares fits
$x'=\hat a x+\hat b u$, the Riccati recursion gives $\hat k$ (item 8a), so Lecture 10's detour is
done in one picture and found valid (p. 19, "yes: system identification"). Then the chain, one
version per press of the box: Version 1 (p. 18) with its four lines; "does it work? No" with the
p. 16 picture on the heater (item 7c) and $p_{\pi_f}\neq p_{\pi_0}$ labelled as what the picture
shows; Version 2 (p. 24), line 5 lit and the loop arrow drawn; the lane (p. 25, item 7d); Version 3
(p. 26), two loops, "execute the first action" lit, with the heater's re-plan on
`heater-pictures` `feedback` driven by a wrong model rather than a disturbance (item 9); the three
sentences of p. 26 as the keypoint; what "plan through the model" computes, one slide (random
shooting, CEM, gradient), numbers to the note. Then the compounding: the staircase (item 7e) with
its "R.V.s | Data" line; `rollout-drift` re-run on the heater (item 8b); the bound
$e_{t+1}\le Le_t+\epsilon$ in two `\step` lines, the table to the note. Then uncertainty: p. 30's
flaw (the plan acts on the mean); $\sigma^2=\sigma_s^2+\sigma_m^2$ in three lines, labelled
"Lecture 0's split, in dynamics"; three ways to $\sigma_m$ on one slide, the ensemble's two lines
(p. 33) derived, the GP named as Lecture 4's posterior (p. 36), Bayes by Backprop one sentence;
an uncertain input through the model (p. 39) in three lines, integral → GP → Monte Carlo; the fan
(p. 41, item 7f) on the heater ensemble; PETS's card and box (p. 42) with the "under 100 000
steps" number in the note; Version 4 as two slides (pp. 44–46: the three models over an image,
the objective as Lecture 6's reconstruction plus prediction, E2C's payload that a linear latent
makes Lecture 9 apply); the check. Hand-off keypoint: "every version here plans at every step; the
ladder's right column had a second consumer".

**3. Act 2 as the three routes, each with its failure.** The ladder with row 2's second arrow lit
(p. 59) → the three routes (p. 60) as three lines with their course ancestry (Lecture 9's shooting;
Lecture 9 teaching Lecture 10; Lecture 7 feeding Lecture 8) → **Route 1**: the backprop chain
(p. 61, item 7g) and its box; the chain rule in two lines (the deck's $D_\theta a_t$, $D_\theta
s_{t+1}$ recursion, labelled "the pathwise gradient of Lecture 10, through a learned $f$"); the
heater's gradient against horizon (item 8c); PILCO's card with the model-bias picture (p. 63,
item 7h), its GP on the state difference and the moment matching in the note, the 17.5 s and the
$\R^4/\R^6/\R^{12}$ table in the note; "what goes wrong" (p. 69) as the picture of the model's
trajectory drifting under the chain → **Route 2**: the three-stage build-up (pp. 70–72, item 7i)
one press per stage; the three-row ladder (p. 74, item 7j) "Lecture 1 → Lecture 9 → Lecture 11 in
three rows"; dual gradient descent (p. 75) in four `\step` lines with the vanishing term struck in
red, labelled "Lecture 1's dual ascent, and the envelope argument Act 3 reuses"; the GPS
alternation (pp. 76–77) as a box, trajectory optimisation / supervised fit / dual update, its card;
the local controller slide (p. 81): the KL ball named as Lecture 10's trust region in trajectory
space and the controller as Lecture 9's $u=Kx$ with a Gaussian around it; PLATO (p. 92), "the
only difference from ordinary MPC is the KL term", one slide, the flight numbers in the note →
**Route 3**: the two gradients side by side (p. 97) with the reason to prefer the score function;
Sutton's triangle (p. 98, item 7k); Dyna's box (p. 99) with the imagined update lit and its card;
the short-arrows picture (pp. 100–101, item 7l) with the branch length as the thing that changes;
MBPO's card ("when to trust your model"); the heater Dyna demo (item 8d); the hazard admitted
(p. 108) with NAF's $Q=V+A$ beside it as Lecture 8's wall answered (p. 106); the summary of the
three routes (p. 110) as the act's last slide, which also names the next problem: "every route
fitted the model on a prediction loss"; the check.

**4. Act 3 as the model fitted for its use.** The ladder with row 3 lit (pp. 114, 117) → p. 126:
the MPC problem with a learned $f_\theta$, "the model is learned by minimising the predictive
loss, independent of task, dependent on dataset", and the idea "treat MPC as a policy class" → the
three-column ledger (p. 127) as the act's thesis, loss moved from prediction to task → "differentiate
a solution, first with one number" drawn (item 7m): the parabola moving with $\theta$ and $u^*$
sliding → the KKT differentials (pp. 129–131, from Backup 1) in four `\step` lines, labelled, ending
on "the backward pass is itself an LQR solve"; the runtime figure's numbers in the note (p. 134) →
the non-realisable result (p. 136) on `task-vs-prediction` re-run on the heater (item 8e), the
paper's own numbers in the note → a model built to be planned in: ICNN's convexity by construction
(p. 52) in two lines, Lecture 1's answer imposed on a network, with the building result
(pp. 55–56) as one sentence and the card → the policy branch of the same row: Dreamer (p. 118) as
one slide, "the model and the policy learned together; Route 1's chain cut short by a critic in
imagination; Lecture 3's hidden state, Lecture 6's latent, Lecture 10's actor–critic in one
loop", with its card; DreamerV3 dropped → the check.

**5. Algorithm boxes (`::: algorithm`), eight.** Version 1, Version 2 and Version 3 as one box
grown line by line across three slides (the new line lit, the loop by indentation; Version 3's two
loops as two `repeat` levels, as the source draws two arrows); PETS (ensemble, trajectory
sampling, MPC); backprop into the policy (p. 61); GPS (pp. 76–77); Dyna (p. 99); the Dyna-style
recipe with the branched rollout (pp. 100–101, MBPO). Same keyword column and
act → observe → learn → move rhythm as Ch 7–10; each box before the demo that runs it.

**6. The ladder of plates: one loop, the use of the model changed.** `mdp-pictures` ladder plates
from the markdown, six at most. All plates share "collect $\mathcal D$ under the current policy;
fit $f_\theta$; **use** $f_\theta$; act; append to $\mathcal D$" and change the *use* line in
red: *Version 1* plan once and execute all → *Version 2* refit, plan, execute all → *Version 3*
plan, execute the first action, re-plan → *Version 3+* plan against an ensemble of $f$ →
*Dyna, MBPO* imagine transitions from real states and hand them to Lecture 8's or 10's learner →
*end to end* fit $f_\theta$ by the task loss through the planner. Routes 1 and 2 are named in the
plate notes. The closing standout reads the ladder in one breath.

**7. The pictures, the chapter's own figure family.** A new widget `plan-pictures` for Act 1 and
`route-pictures` for Acts 2–3, in the `pg-pictures` manner (one function per mode, stepped):
(a) *the bill* — p. 29 as a schematic: cumulative reward against steps on a log axis, the three
curves, the two braces "about 10 minutes" and "about 10 days"; not the paper's data, the paper's
shape, and the note says so.
(b) *the ladder, lit* — `model-use-ladder` gains a `lit` option (row and arrow keys as pp. 3–8 use
them) so that the same figure opens the chapter with rows 1 and 4, opens Act 1 with row 2's first
arrow, Act 2 with its second, Act 3 with row 3, and closes with everything lit. Unlike Ch 10's grid
this figure moves at every act, which is the professor's condition for a tracker.
(c) *the line through the cluster* — p. 16 on the heater: the true $f(x,u)$ at fixed $u$ as the
red curve (linear in the band, bending outside), the fitted line through the green data, the plan
walking out along the line.
(d) *the lane* — pp. 25–26 as one stepped picture: the planned arrows veering out of the lane,
then the car corrected by one re-plan with "replanning helps with model errors".
(e) *the staircase* — pp. 37–38: rows of boxes, blue data boxes replaced by green predicted
boxes one row per press, the "R.V.s | Data" bracket under the last row.
(f) *the fan* — p. 41 on the heater: the measured trajectory, the ensemble's rollouts fanning,
three green slices widening with horizon; computed from the fitted ensemble, not sketched.
(g) *the backprop chain* — p. 61: $a_t=\pi_\theta(s_t)\to s_{t+1}=f(s_t,a_t)\to\dots$ with $r$
hanging off each state, red backprop arrows on press one; press two adds p. 69's drifting
trajectory under it.
(h) *model bias* — p. 63: nine crosses, then three different interpolants, then the GP band;
computed, with `gp-posterior`'s algebra.
(i) *the three stages* — pp. 70–72: one press per stage, the problem beside each. The source's
first picture is collocation's (the optimiser's chosen states, dashed, against the grey motion
the dynamics give them); Lecture 9 taught shooting only, so since 2026-11-30 press 0 draws the
planner's trajectory (dashed, dark dots) against what the current policy would do from the same
start (grey): the gap is the constraint this slide adds, and press 1 closes it into one grey
curve, the planner's; press 2 is the same curve in red as τ.
(j) *the three-row ladder* — p. 74 drawn with the source's colours: red objective, blue dynamics
constraint, green policy constraint, one row per press.
(k) *Sutton's triangle* — p. 98: value/policy, experience, model, with acting, direct RL, model
learning and planning on the arcs; press one lights the direct-RL arc (Lecture 8), press two the
planning arc through the model (Lecture 7's backup on an estimated model).
(l) *the short arrows* — pp. 100–101: real trajectories with green dots, blue imagined arrows of
length 1, then longer; a slider for the branch length.
(m) *one number* — the one-step planner $\min_u \tfrac12(u-\theta)^2+\tfrac12u^2$ drawn: the
parabola slides with $\theta$, $u^*$ follows at slope $\tfrac12$, the loss against the expert
action marked.
(n) *the two loops* — p. 125: agent against environment, then the model inside the agent's box
with the $\approx$ mark on the environment; the picture Act 3's thesis sits on.

**8. The heater through all three acts.** Lecture 9's heater, $x_{t+1}=x_t+u_t$, cost $x^2+u^2$,
Riccati gain $0.618$, with the model now *unknown*:
(a) `heater-model` mode `fit` — a random base policy excites the heater in a band, least squares
fits $(\hat a,\hat b)$, the Riccati recursion gives $\hat k$ against $0.618$; with few noisy
transitions $\hat k$ wanders and settles as data arrive. Version 1 on the heater, and the detour
found valid.
(b) `rollout-drift` re-parameterised to the heater — the true heater bends outside the band
($x'=x+u+c\,g(x)$ with $g$ vanishing inside), the fitted line is exact inside; the open-loop plan
from a start outside the band walks off, the re-planned one holds. Same three panels as now.
(c) `heater-model` mode `backprop` — Route 1 on the heater: $J(k)$ under the fitted model over a
horizon $T$, $dJ/dk$ by the chain rule, and its magnitude against $T$: flat while $|\hat a-\hat b k|<1$,
exploding once the closed loop is unstable. Parameter sensitivity, watched.
(d) `dyna-gain` — Route 3 on the heater: Lecture 10's `ddpg-gain` learner fed real transitions
plus $K$ imagined ones per real step from the fitted model; the real steps needed to reach the gain
within tolerance collapse as $K$ rises; then a biased $\hat b$ and the same $K$ sends the gain to
the wrong value. The maze goes to the note.
(e) `task-vs-prediction` re-parameterised to the heater — truth $x'=x+b(x)u$ with
$b(x)=1+0.6x^2$, model $x'=ax+bu$, planner cost $x'^2+u^2$; the same closed forms. All five
checked in node before the widget is written, as Ch 10's demos were.

**9. Arithmetic slides become pictures, numbers to the notes.** "Plan twice" and the temperature
thread: `heater-pictures` `feedback` with a wrong model (the plan predicts $x_1=1$ under the fitted
line, the heater lands at $1.4$, the re-plan starts from $1.4$); the two-action variant and "Try
it" dropped, as Ch 10 dropped them. "Dyna from two sources": item 8d. "Why rollout error grows":
the bound in two lines, the table in the note. "What imagination teaches": gone with Dreamer's act.

**10. The seams.** The opening quotes both detours and answers them with p. 29; "Yes: system
identification" (p. 19) is the first slide of Act 1 and says "once the linear system is identified,
Lecture 9 applies" (p. 21); Route 2's local controller is Lecture 9's $u=Kx$; Route 3's Dyna is
Lecture 7's backup on Lecture 8's counted model; the closing keeps Lecture 10's promise (MBPO trains
SAC; Dreamer trains an actor and a critic in imagination) and ends on Version 2's line 5 struck
out: "every method today appended to $\mathcal D$; Lecture 12 removes that line". The reunion
sentence stays as one line of the closing, not as a scheme.

**11. Dissolve the appendix and the two extensions.** Backup 1 → Act 3's KKT lines; Backup 2,
"GPS by alternation", "the trust region reappears", PLATO → Act 2's Route 2; Backup 3 → the ladder
of plates and the fan; Backups 4 and 4b → the closing's limits slide (p. 111) and the note; the
"Advanced bridge" → Act 3; "Three routes", "Route 1", "What limits direct policy optimisation",
"Route 2", "The hazard" → Act 2; the bilevel design slide → the closing (item 12); the reading
guide and notation → the closing.

**12. The closing.** The limits (p. 111, the honest slide, three sentences); the ladder lit
throughout; the six plates; the bilevel design return (tex only, supported by pp. 55–56 and 128:
an upper-level design wrapping a lower-level control problem, the wind farm with its controller
no longer held fixed), one slide; the hand-on with line 5 struck out; the standout; questions.

**13. Clean-up pass.** British spelling; bullets as prose; cues and page references from `sub`
lines to notes; `::: paper` cards for the papers that carry a step (item 14); the
one-sentence-per-line pass; the visual walk.

**14. Paper cards, eight.** Nagabandi et al. (2018) for the bill, Chua et al. (2018) for PETS,
Deisenroth and Rasmussen (2011) for PILCO, Levine and Abbeel (2014) for GPS under unknown
dynamics, Sutton (1990) for Dyna, Janner et al. (2019) for MBPO, Amos et al. (2018) for
differentiable MPC, Chen, Shi and Zhang (2019) for convex control via ICNNs. Hafner et al. (2020)
gets a card if Dreamer keeps its slide. PLATO, NAF, E2C, SOLAR, the visuomotor paper, Bünning et
al., Bayes by Backprop and DreamerV3 are sentences or notes.

## Decisions for the professor

- Three acts as the chain (plan in it; learn a policy from it; fit it for the task) in place of
  the current four (spectrum; planning; simulated experience; latent imagination). Recommended:
  three; the spectrum is the opening's ladder and the imagination act has no source pages.
- Dreamer: one slide in Act 3 as the policy branch of the ladder's third row (recommended), or
  kept as an act of its own. DreamerV3 dropped either way.
- The heater as the one system: re-parameterise `rollout-drift` and `task-vs-prediction` and
  replace the maze with a heater Dyna (recommended), or keep the three widgets' own systems and
  add only the fit demo.
- Version 4, the latent-space loop (E2C, SOLAR): two slides closing Act 1 (recommended) or
  dropped.
- The KKT differentiation: four lines in the body after the one-number picture (recommended),
  or the one-number picture alone with the KKT in the note.
- GPS: the three-stage build-up, the three-row ladder, dual descent in four lines, the
  alternation box, the local controller, PLATO (six slides, recommended), or the build-up, the
  ladder and the box only (three).
- The bilevel design slide, which is in the tex and not in the deck: kept in the closing
  (recommended, it is the course's own Lecture 1 rhyme and pp. 55–56 and 128 support it) or
  dropped.
- Paper cards: eight (recommended) or the six whose method gets a box.

## Effort

Comparable to Ch 10. Core (items 1–6, 10–13): one day; Act 1 and Act 2 rewritten around the
escalation and the routes, eight boxes, the lit ladder, the appendix dissolved; about 59 → 65
slides. Pictures (item 7): one day; two new widgets with about seven modes each, the ladder's
`lit` option. The heater demos (item 8): half a day each for the fit and the Dyna demo, less for
the two re-parameterisations, closed forms checked in node first. If the lecture is close, do the
core and 7b–7f first; Act 1's escalation with its pictures is the chapter's argument.

## What was done (2026-11-28)

The professor approved the plan with the recommended option on every open decision
("권장안대로 진행"): three acts as the chain, Dreamer as one slide, the heater as the one system,
Version 4 as two slides, the KKT lines in the body, GPS at six slides, the bilevel design slide
kept, eight paper cards. Applied the same day. 59 → 65 markdown slides (69 built, with the act
dividers and the two standouts); the appendix and both extension sections are gone. Walk clean (no
overflow, no overlap, no over-wide maths, no console errors), the sentence-wrap detector at zero
from 98 mid-line blocks and 37 orphans; the worked-examples suite and the first half of the
assignments suite pass, and its browser half could not run here because Playwright's own Chromium
is not installed on this machine (CI installs it).

- `md/ch11_model_based_rl.md` rewritten. Opening: the two detours quoted, the bill (p. 29) with
  Nagabandi's card, two ways to a model, the ladder with rows 1 and 4 lit, the learning route as
  one lede of the chain. Act 1: Versions 1, 2 and 3 as one algorithm box grown line by line,
  system identification on the heater, the cluster picture, the lane, the heater re-plan on
  `heater-pictures` `feedback`, what the planner computes, the staircase, `rollout-drift` on the
  heater, the bound in two lines, the mean's flaw with the σ² split in three lines, three ways to
  σ_m, the uncertain input in three lines, the fan, PETS's card and box, Version 4 in two slides,
  two checks. Act 2: the ladder's policy arrow, the three routes; Route 1 with the chain picture,
  the chain rule and its box, the heater's gradient against horizon, PILCO's card on the model-bias
  picture, what goes wrong; Route 2 with the three stages, the three rows, dual descent in four
  lines, GPS's card and box, the local controller and the trust region, PLATO; Route 3 with the two
  gradients, Sutton's triangle and Dyna's card, Dyna's box, the short-arrows recipe box, MBPO's
  card, the heater Dyna demo, the hazard admitted with NAF; a check. Act 3: row 3 lit, the two
  loops and the task loss, the ledger, one number, the KKT lines in five presses, the
  differentiable-MPC card on `task-vs-prediction`, ICNN's card and two lines, Dreamer's card as
  the policy branch, a check. Closing: the limits (p. 111), the ladder lit, six plates, the bilevel
  design slide, the hand-on as Version 2's box with line 5 struck out, notation, reading guide,
  standout, questions.
- `deck/widgets/plan-pictures.js` (new): `bill` 760 × 260 (2 steps), `cluster` 720 × 300 (2),
  `lane` 720 × 260 (1), `staircase` 760 × 330 (5), `fan` 760 × 300 (2, computed from eight
  bootstrap fits on the heater, member spread 0.027 → 0.173 from rollout step 2 to 8), `loops`
  700 × 220 (1). IE437.math has no `\hat`; the file sets a combining circumflex as a tspan.
- `deck/widgets/route-pictures.js` (new): `chain` 760 × 330 (2), `bias` 760 × 280 (2, three GP
  means and a GP band through nine crosses), `stages` 760 × 300 (2), `rows` 780 × 260 (2),
  `triangle` 560 × 280 (2), `arrows` 620 × 300 (slider "branch length h"), `onenum` 760 × 290
  (slider θ).
- `deck/widgets/model-use-ladder.js`: option `lit` (keys `oc`, `two-fit`, `two-plan`,
  `two-policy`, `e2e`, `mf`, `all`, combinable) and `tag`; unlit parts at opacity 0.35; the row
  notes broken one sentence per line. The plain mount's figure is unchanged.
- `deck/widgets/heater-model.js` (new): `fit` (slider N from 4 to 200; seed 17 gives k̂ = 0.667,
  0.639, 0.591, 0.617 at N = 4, 12, 50, 200) and `backprop` ((â, b̂) frozen at (1.02, 0.95);
  dJ/dk by the closed form and by the sensitivity recursion, agreeing to 1e-15; bounded in T
  inside the stable band 0.02 < k < 2.13, growing as ρ^{2T} outside).
- `deck/widgets/dyna-gain.js` (new): ddpg-gain's learner with K imagined updates per real step
  from a least-squares model refitted every ten real steps; real steps to settle at 0.588 fall
  twenty-fold from K = 0 to 20 (seeds 1–3); with b̂ biased by 0.3 the gain lands near the biased
  model's own 0.659, further the larger K. Honest control in the header: on this linear heater the
  same 1 + K passes with no imagined data settle equally fast, so the slide claims "more updates
  per real step, made legitimate by a model", not "more data from the model".
- `deck/widgets/rollout-drift.js`: the world is now the heater with a saturating bend outside the
  band; the four buttons became two sliders (data band, horizon); open-loop against re-planned
  error at the default band about 100× at h = 14 and 860× at h = 10. The re-planned error does not
  stay flat, it stays at one step's worth; the caption says so.
- `deck/widgets/task-vs-prediction.js`: truth x′ = x + (1 + 0.6x²)u, model x′ = ax + bu, cost
  x′² + u²; closed forms re-derived and checked against quadrature to 5 dp; at the default σ the
  prediction fit predicts 3.0× better and controls 3.6× worse.
- `md/_SCHEMA.md`'s Ch 11 widget row updated. `deck/widgets/dyna-imagination.js` and
  `assets/ch11/dreamer-learning-loop.svg` are no longer mounted by any chapter and were left in
  place.
- Engine lessons added to Ch 10's: `IE437.math` has no `\hat`, `\rho`, `\sim`, `\leftarrow` or
  `\mathrm`; ladder plates use the characters ∼, ←, ρ and a combining circumflex. A `\red{}` in an
  algorithm line must sit inside `$…$`; in the margin note it prints literally. KaTeX's `\cancel`
  draws the struck line of the hand-on box.
- Not committed; the professor commits.

## The Ch 8–10 rules applied again, and the chapter brought up to date (2026-11-28, second pass)

The professor asked whether Ch 11 connects to Ch 8–10 in flow, form and content, whether it
reflects what those revisions had settled, and whether it is current; then approved all six
proposed items ("전부 적용"). Applied the same day; 65 → 74 markdown slides (78 built). Walk clean,
wrap detector at zero.

1. *One format for the method slides.* Every paper card slide now reads card → "What breaks /
   The change" two lines → the key equation with the changed token in red → box or picture →
   keypoint, as Ch 10's six algorithms do. Four cards that had the picture on the same slide were
   split (the bill, PILCO's model-bias picture, Sutton's triangle, the heater task-loss demo), as
   Ch 10 split TD3 into a picture and its box.
2. *One change at a time.* Way 1 is Lecture 10's deterministic gradient with the critic replaced
   by the differentiated model; Way 2 is Way 1 with the policy moved out of the gradient into a
   constraint; Way 3 is Lecture 8's or 10's learner with the model's transitions added. Each
   sentence sits on the way's first slide.
3. *Define before use, one symbol per object.* CEM, the bootstrap resample (against Lecture 8's
   bootstrapping), particles, DAgger, the augmented Lagrangian, input remapping, MPC, the planning
   horizon H, moment matching, the Jacobians of the chain rule, the QP's letters, sg and the TD
   target are glossed where first used. The model's parameter is φ everywhere and θ is a
   policy's; the bound's amplification constant is ρ, the same closed-loop factor the Way 1 heater
   slide uses; Monte Carlo samples are M, not T; the Version boxes write f̂; the expert's model
   in the differentiable-MPC loss is φ^exp, not a hat. The reward-index convention (Lecture 8's
   r_{t+1}) and reward = minus cost are stated once, on the planner slide.
4. *Quizzes.* The correct option is no longer the longest on any of the four; a distractor
   carries a formula; the correct position varies; quiz 3 retitled.
5. *Current content, each item carrying a step of the chain, none a tour.* "Version 4, at
   foundation scale" (V-JEPA 2's card; Genie 3, Waymo's world model and Cosmos in the note): the
   same latent model at internet scale, still planned by CEM with the first action executed. "The
   current answer — the model fitted on value, not on pixels" (TD-MPC2's card; MuZero and
   EfficientZero in the keypoint): Act 3's thesis as 2024 practises it. DreamerV3 (Nature 2025)
   restored as the Dreamer card's evidence. Diffusion planners (Diffuser, Diffusion World Model,
   PolyGRAD and its 2026 successor) as one sentence in the Dyna-recipe note; MOPO and MOReL as
   the hand-on's last line, Act 1's σ_m returning as Lecture 12's penalty.
6. *Student comprehension review* by a fresh agent reading as a student of Lectures 8–10 (38
   findings). Applied: the heater's bend stated on the learning route (the linear heater cannot
   be "wrong outside the band" otherwise); the re-plan slide says the model is x′ = x + u and the
   real heater bends, and names Lecture 9's one-stage rule; "Route" renamed "Way" because Ch 10's
   Routes were two proofs; the hazard slide names Gu et al. (2016) and qualifies the 2016
   verdict against MBPO; Q2 ("Trust it?") asked on the Act 1 divider and the V-JEPA slide hands
   on to Act 2; u = −Kx with the sign folded into K_t, the nominal trajectory and p̄ defined; the
   four-row figure called the map, the plate figure the ladder; p_{π_f} glossed and the
   expressiveness claim given its reason; the bridges on shooting, on why θ forbids a stagewise
   sweep, on "Lecture 1's duality as an algorithm", on the composition rule; aleatoric and
   epistemic named; the dyna-gain keypoint explains "legitimate"; the bilevel slide says why the
   same cost appears twice. Left as they are: the symbol clashes the review listed beyond those
   above (L for the prediction loss and the Lagrangian, N and K in two roles, z and Q on the KKT
   slide), because the notation slide names them and renaming would cut against the source's
   letters.
- The walk script gained a check the earlier ones lacked: a block whose `scrollHeight` exceeds
  its `clientHeight` inside the fill, which is how a flex-shrunk algorithm box hides its last
  lines without overflowing the slide or overlapping a sibling. It caught three such boxes (PETS,
  GPS, the Dyna-style recipe); each box now has a slide of its own, as Ch 10's boxes do. The
  check is worth adding to the other chapters' walks (`docs/agent-notes/qa-visual-pass.md`).
- The remaining test gap is unchanged: the assignments suite's browser half needs Playwright's
  Chromium, which this machine lacks.
- Committed and pushed 2026-11-29 as 5f91a1c; the site rebuilt.

## A student's read, the third pass (2026-11-29)

The professor asked for the deck to be read as a student who has heard Lectures 8–10 would read
it, the unclear points listed, and fixed. What was unclear, by kind, and the fix:

- **Two slides contradicting each other.** The learning-route slide said the heater "bends
  outside the band the base policy explored" before a base policy or a band existed, and the
  system-identification demo then called the truth a = b = 1 with no qualification. Now the
  route says the heater is Lecture 9's near the origin, where its data will be collected, and
  bends further out; the demo says a = b = 1 "near the origin".
- **A term used before its definition.** Random shooting in Version 3's keypoint (the table two
  slides on defines it): the keypoint now says what the crude search does. LSTM named bare:
  glossed as a recurrent network built to carry gradients. "Fitted local linear-Gaussian
  dynamics" in the GPS card: now dynamics fitted as linear plus Gaussian noise around the
  current trajectory. ε_m in the MBPO bound had no gloss; now it has.
- **A picture that did not match its formula.** The staircase draws the source's five-value
  window while every model so far was one-step; the keypoint now says a one-step model reads
  one value and the replacement is the same.
- **Symbols that clash and a stale notation note.** Act 1's amplification ρ was absent from the
  table and the note still named it L; GPS's k_t is not the heater's gain k; PLATO's λ is a fixed
  weight, not GPS's multiplier; the GP's L is a window. All said on the slide where each appears
  and in the notation note. The GPS multiplier is written λ_t^⊤ since the constraint is a vector.
- **Two papers named without a card.** Embed to Control and SOLAR shared a two-column slide of
  jargon ("global linear-Gaussian prior", "local models"); the slide is now one paper in the one
  format (card, What breaks / The change, the locally linear transition with A_t, B_t in red,
  keypoint), SOLAR a sentence in the note. PLATO had a lede and a formula and no card; it is now
  in the one format too, with input remapping and DAgger's remedy defined in "The change".
- **Small misstatements.** "Route" left over on the PILCO card; "cashed two slides on" was three;
  "the struck term" on the duality slide was underbraced, not struck; the ladder caption claimed
  every method is a plate when Ways 1 and 2 are not; the dyna-gain caption named the gain 0.588
  without saying why it is not 0.618 (the learner discounts at γ = 0.9, as Lecture 10 said).
- Left as they were: d_z, d_ν on the KKT slide are introduced by their red note alone; "particle"
  is defined by the PETS formula's gloss rather than a sentence; "inductive bias" on the Act 3
  opener is the source's phrase and the keypoint explains it.

Still 74 markdown slides, 78 built; the walk is clean (no overflow, overlap, wide maths or
shrunk box, 0 console errors), the wrap detector at zero. Committed and pushed as bcf9d14.

## A second student's read, by a fresh agent (2026-11-29, fourth pass)

The professor asked for the student read again. To avoid reading past my own earlier fixes, a
fresh agent read the markdown cold as a student of Lectures 1–10 (presenter notes excluded) and
returned 46 findings; 44 were applied, two dropped (iLQR is taught in Ch 9, so "Lecture 9's iLQR"
stands; "Lecture 0" exists and made the aleatoric/epistemic split). The rendered widget slides
were re-read alongside. What changed, by kind:

- **The frame.** "The source" is named once on the second slide (this course's original Lecture
  11 deck) and the page numbers left the visible text. "Two halves" became Acts 1 and 2 with Act 3
  named. The bill's card now carries its number. The heater's bend is said honestly: each demo
  draws its own, and the plan-twice caption no longer attributes the measured 1.5 to a bend the
  other pictures draw the other way, nor claims the two-step plan is optimal.
- **Two reorders.** PILCO and the model-bias picture now come before the heater's exploding
  gradient, so that "What goes wrong with Way 1" follows the slide that shows it. The 2016 hazard
  (Gu et al.) now precedes the short-rollout recipe and MBPO, so that Way 3 too is introduced by
  its failure; its keypoint hands on to the repair, and the act's hand-off line moved to the
  dyna-gain slide.
- **Derivations and claims tightened.** The error bound names the ρ = 1 case as Hε and says the
  heater has ρ = 1 inside the band; σ_m² is said to need the truth, with the posterior as its
  estimate; the staircase formula has its actions back and calls the predictions guesses until a
  spread exists; the fan names its two compounding spreads; V-JEPA 2 has no fan; E2C is locally
  linear; ICNN's convexity claim is conditional on the slide itself; the Dyna footer counts its
  lines correctly and the counted model's return is said; MBPO's "what breaks" no longer says
  Dyna imagines from one state; the limits slide no longer blames compounding on networks; the
  ladder caption lists five seams for six plates; the hand-on box executes once, after training.
- **Symbols.** The ensemble size is B and the refit period n (N was both); GPS's penalty weight
  is μ_t and its radius δ (Lecture 10's letter), so ρ and ε keep Act 1's meanings; the one-number
  planner's parameter is φ, in the widget too (route-pictures `onenum`); the ICNN layers are h_i;
  the bilevel stage cost is c; the KKT slide says its Q is not NAF's; the notation table lists
  every visible meaning in seven rows.
- **Definitions and plain words.** DAgger defined at Version 2; moment matching and model bias
  defined where they appear; the task loss of Act 3 said to be imitation, on the first slide and
  in the ledger; the GP's window L; the BNN on its own line; "inductive bias" glossed; the KKT
  slide gained a bridge from the one-number slide, a line on "partially", and a label for the
  second pair (d_z, d_ν); the GPS "what makes it work" slide says why the local controller comes
  free; GPS refits its dynamics inside the loop; the PETS footer gives the mechanism; the TD-MPC2
  card says what is new after V-JEPA 2; Dreamer's card admits its loss is Version 4's.
- **Quizzes.** Check 1's four options share one two-part shape; Check 3's distractors are reasons.
- Left open, worth a task of its own: the heater's non-linearity differs between widgets
  (`plan-pictures` cluster/fan and `rollout-drift` bend the drift toward the origin,
  `task-vs-prediction` bends the control gain, the Ch 9 `heater-pictures` feedback picture lands
  above the prediction, `heater-model` and `dyna-gain` are linear). The slides are now honest
  about this; unifying the bend and writing it once on the learning-route slide would let a
  student check every demo number.

Still 74 markdown slides, 78 built; walk clean, wrap detector at zero. Not committed as of this pass.

## One heater for every demo (2026-11-29, a separate session)

The fourth pass left the heater's non-linearity differing between widgets. This session gave the
chapter one bend and stated it once.

- **The bend.** $x_{t+1} = x_t + u_t - c\,\mathrm{sign}(x_t)\max(0, |x_t| - B)^2$ with $B = 1.2$ and
  $c = 0.35$: Lecture 9's heater inside the band the base policy explores, pulled back toward the
  origin by a quadratic in the distance past the band's edge outside it (at $u = 0$ the map tops out
  near 1.91 at $x \approx 2.6$: a saturating heater). It was the fan's bend already; the cluster had
  $c = 0.5$, `rollout-drift` moved the bend with its data-band slider, `task-vs-prediction` bent the
  control gain instead, `heater-model` and `dyna-gain` were linear, and the plan-twice picture landed
  above the prediction. Measurement noise is not part of the truth; each demo keeps its own level
  and states it in its header (unifying noise would have cost the rollout demo its two decades).
- **Where it lives.** `deck/widgets/_heater.js`, `IE437.heater.step(x, u)` with `.bend`, `.B`, `.C`.
  It is not a widget: a widget that needs it carries the comment line `/* shared: _heater */` and
  `build.mjs` inlines each declared helper once, before the widgets (`sharedOf`, ~10 lines; the
  build report prints `shared: _heater`; a missing helper file warns like a missing widget). This is
  the one engine change; `md/_SCHEMA.md` §5 documents it. The alternative, the same five lines copied
  into each widget, was rejected because it recreates the drift this task removed.
- **What each widget needed beyond the function.** `heater-model` resets its base policy at the
  band's edge instead of at 2.5, so every transition starts where the heater is linear; without that
  the fit settles at $\hat a \approx 0.93$, $\hat k \approx 0.56$ and the caption's 0.618 is false
  (header numbers re-derived: 0.667 / 0.663 / 0.579 / 0.618 at N = 4 / 12 / 50 / 200). `rollout-drift`'s
  data-band slider became "the plan reaches |x| ≈ …", the amplitude of the action sequence (0.8, 1.4,
  2.1 default, 2.7, 3.4): with the truth fixed, a band narrower than the bend changed nothing and a
  wider one put the bend into the data; the open-loop error is ×283 the re-planned one at h = 10 and
  ×550 at h = 14 at the default, and a plan that stays in the band leaves both at the fit's floor.
  `task-vs-prediction` has data on the band (the predict-fit is exact, its loss the noise floor
  $0.1^2$), the expert as the one-step planner on the truth ($k^*(x) = \tfrac12(1 - d(x)/x)$), and the
  task fit lowering $a$ below 1 (the model pretends the heater decays, wrong in the band, right in
  spirit outside); σ slider 0.4 … 2.0, default 1.6 (5.1× worse predictor, 2.1× better controller).
  `dyna-gain`'s real step is the shared heater; its episodes start at $x \sim U(-1.5, 1.5)$, so a few
  transitions begin just past the band, and the header's settle counts moved by a few per cent
  (1056 / 1296 / 1056 at K = 0; the honesty controls re-run). The fan's header was re-verified
  unchanged.
- **The plan-twice slide.** Ch 9's `heater-pictures` `feedback` gained options `x0` and `measured`
  (defaults 2 and 1.5 reproduce Ch 9's picture; its only visible change is "lands at +1" for the
  former "+1.0"). Ch 11 mounts `{"x0": 3, "measured": 0.366}`, the shared heater's own number
  ($3 - 1.5 - 0.35 \cdot 1.8^2$): the plan predicted 1.5 and held −0.75, which from 0.366 overshoots to
  −0.38 (last-stage cost 0.71); the rule reads −0.18 and lands at +0.18 (cost 0.067). From $x_0 = 2$
  the rule would have won on cost (0.30 against 0.33) but landed further from zero than the stale
  plan, a picture that reads the wrong way, so the start moved to 3. The measured point now lies
  below the prediction, as the chapter's bend says it must.
- **The slides.** The learning-route keypoint states the bend's form in one sentence (the constants,
  the file, the per-demo noise and the top of the map in the presenter note); the plan-twice caption
  and note, the rollout note (slider), the identification note (reset) and the task-fit note carry
  the moved numbers. A student can now check every heater number in the chapter from one formula.
- Scratch: `_heater_verify.mjs` at the root re-derives every header number (`node _heater_verify.mjs
  model|cluster|fan|feedback|drift|task|dyna`). Walk and wrap detector clean; nothing committed.

## Currency check (2026-11-29)

The professor asked whether the chapter is current. A web check on 2026-11-29 found the frame
(V-JEPA 2, Genie 3, Cosmos 3, TD-MPC2, DreamerV3, Diffuser and its successors, MOPO/MOReL)
still standing, with three additions since June 2026: Genie 4 (released to testers 27 October
2026), V-JEPA 2.1 (cited by the 2026 robot-learning surveys for zero-shot planning toward image
goals; no V-JEPA 3 exists), and R2-Dreamer (ICLR 2026), a decoder-free world model on a par with
DreamerV3 and TD-MPC2 that trains about 1.6 times faster. The first two went into the V-JEPA 2
slide's card and note, the third into the TD-MPC2 keypoint and note as the year's evidence for
"the model fitted on value, not on pixels". The 2026 arXiv stream (latent-space planning, "a
frozen world model plans better with a short horizon") agrees with Act 1's short-rollout thesis
and changed nothing. Sources are listed in the session, not here.

## The density pass (2026-11-29)

The professor's verdict after the currency check: too many fonts and too much on a slide; keep
the core workflow. Measured with a scratch script (`_density.mjs`, gitignored: visible words per
slide with presenter notes and widget text excluded, plus the number of distinct text styles),
the heaviest slides were the paper-card slides (card + "What breaks / The change" + formula +
gloss + keypoint, five type styles, up to 279 visible words) and the derivation slides. The cut
rules, now the standard for a card slide:

- card cells one clause each; the "What breaks / The change" block is gone from the slide and
  its two sentences open the presenter note; one formula with one red token; no gloss paragraph
  under the formula (a one-line gloss only where a symbol would otherwise be undefined); a
  keypoint of two lines.
- derivation slides: a one- or two-line intro, red step labels of a few words, a two-line
  keypoint; widget captions of two lines; algorithm boxes with short margin comments and a
  one-line footer.
- the learning-route slide lost its "Bring from" block (to the note); MBPO lost its four-step flow
  (the Dyna-style box two slides earlier is the same loop); the hand-on text is two lines.
- PLATO's KL weight is written β so that no gloss is needed to tell it from GPS's λ.

Result: the densest slide 279 → 174 visible words (ICNN, with its two-line derivation), card
slides near 110, the mean 88 words per slide over 78 slides; walk clean, wrap detector at zero.
Nothing a student needs was deleted: every removed sentence is in the slide's note. Ch 10's card
slides still carry the "What breaks / The change" block; if the professor wants the same cut
there, the rules above apply unchanged.

## The third student's read, on the trimmed deck (2026-11-29, sixth pass)

The professor asked for the student read a third time, after the density pass. A fresh agent
read the trimmed markdown cold (presenter notes only to check what had moved there) and returned
38 findings; 36 were applied within the density rule (at most one line added to a slide), two
went to the notes (the identity behind the KKT slide's second pair, written out for the board;
the ICNN layer letters). A diff of visible text before and after the trim found one definition
that had left the slides, the "next state or its change" convention, now back in six words.

- **Facts a slide leaned on that lived only in a note.** B = 1.2 and c = 0.35 are on the
  learning-route slide; the base policy's reset to the origin is in the identification caption;
  the plan-twice rule is named the one-step rule and its cost the last-stage cost; J_t and β are
  glossed on the PLATO slide; V, μ, P on the NAF formula; the one-number planner's model is
  written (x′ = u − φ); "non-realisable" is spelled out; the task-fit demo names its expert and
  where it predicts worse; the ICNN input is y = (x, u).
- **Symbols.** The ensemble size is E (B is the heater's band edge); GPS's penalty weight is κ_t
  (μ was PILCO's mean, the GP's mean and NAF's action); the controller is written −K_t(x_t − x̂_t)
  so that it reads as u = −Kx; the σ_m slide uses (s, a) in both columns; ρ is called open loop on
  the bound and the table says "open or closed"; x̂_t, û_t, k_t, Σ_t, J, T are in the table.
- **Claims corrected.** The plan "started outside the band", not "sent toward a target" (the cost
  regulates to the origin); the rollout "past the band's edge"; a line is wrong too, not only a
  freer class; Way 2's caption no longer blames model error for the plan-versus-policy gap; MBPO's
  dial balances η̂ rising with imagined data against C rising with h; the hazard slide says which
  repair lasted; row 3 names both routes (fitted through the decision, or structure by
  construction); MPC maps a state to a plan whose first action is executed; the ledger's middle
  column is Act 1's form; the bilevel outer level has a design cost, so the argmin derivative is
  needed; Dreamer is in row 3 by simultaneity and R2-Dreamer moved to its slide; "Questions?"
  asks which lecture each way continues.
- **Wording.** "A full transition table" for "kernel"; "each way's flaw motivates the next" with
  the three verdicts labelled; the pathwise gradient named on the chain-rule slide; DAgger glossed
  on the PLATO card; "window" explained on the staircase.

Still 74 markdown slides, 78 built; density unchanged (mean 90 visible words); wrap detector at
zero. Not committed as of this pass.

## World models, read on the map (2026-11-29, seventh pass)

The professor asked whether the world-model concept is the chapter's own idea, a learned
dynamics model used for a decision, and whether the lecture should survey the 2026 world models
from that angle. The answer given, and applied as "option A": yes, in the chapter's grammar, not
as a paper tour. Three slides open the Closing, before "The limits, named":

1. **World models, read on the map** — a lede saying what a world model is (rows 2 and 3 under
   the industry's name) and a table of four uses with their names in this lecture and 2026
   instances: plan in it (Act 1), train a policy inside it (Way 1, Dreamer; VLA post-training),
   make data for a model-free learner (Way 3; the Interactive World Simulator, RSS 2026), and
   evaluate a policy before deployment (WorldGym, WorldEval, a Veo-based simulator), the fourth
   being new to the map as a third product of its right column.
2. **What is new** — three axes: the data (video of the world, then actions from little robot
   data), the target (pixels, latents, values: Act 3's axis as the industry's design choice), the
   asset (one model shared across tasks, the bill paid once).
3. **What is not new** — the three failures met again at scale, with 2026 evidence: the
   staircase (Planning Limits of Latent World Models; Aim Short to Reach Far), the exploited model
   (simulator exploitation in VLA post-training; models that do not follow their actions), and
   the judge (the decision-centric evaluation position paper; WorldFailBench).

Also: "Two ways to come by a model" gained a third line, pre-training from video; the blurb and
the reading guide ("Frontier" row, the 2026 robot world-model survey) say so. No new widgets, no
paper cards: the papers are instances of a use, with numbers and arXiv ids in the notes, and
Genie and Cosmos stay examples. Density: the three slides at 121, 74 and 143 visible words; the
deck mean 91 over 81 slides. The web check behind the slides is the one recorded under "Currency
check" plus the surveys 2605.00080 and 2606.00133.


## Slide 2 as a picture (eighth pass, 2026-11-29)

The professor's screenshot of "The two detours, set aside twice": two grey quotation blocks and three
lines of text, nothing to point at, the fonts too small to read from the back. The slide now carries a
new `plan-pictures` mode, `detours`: experience on the left, the policy on the right, the direct road
between them in blue, the detour over the top through a model box, a signboard for each lecture on its
leg of the detour (Lecture 8's counted model going up, Lecture 10's system identification coming down),
and a red cross closing each leg. Press 1 fans the compounding error from the model to the policy, press
2 turns the crosses into green question marks and lights the detour: today asks what the detour is worth.
The two quotations moved to the presenter note; the caption is two lines; the keypoint is unchanged; the
line that names "the source" stays as a small line because later slides use the word. Checked in the
browser at all three presses, no console errors, the wrap detector at 0/0.

Slide 11, "No — the plan goes where the data is not", from the same review: the figure sat small in a
wide panel and the keypoint used p_{π_f}(s) ≠ p_{π_0}(s) without saying what p_π(s), π_0 and π_f are. The
professor's second note: a definition hidden inside a sentence is not a definition; display it. The slide
now has, under the figure, a two-row aligned block that defines π_0 (the policy that collected the data),
π_f (the policy the plan amounts to) and p_π(s) (the distribution of the state when π drives the system),
visible from the first press as the figure's legend; the keypoint then says the model is fitted on p_{π_0}
and scored on p_{π_f}. The cluster figure writes p_{π_0}(s) over "the band the data covers" and p_{π_f}(s)
under "the plan goes where the data is not" on its last press, so the symbols are read off the picture
before the red inequality, and its labels are drawn a fifth larger (the mode's `t2` helper) instead of
scaling the canvas, which would not leave the slide room. `plan-pictures` keeps the `opts.scale` knob for
other slides. Three things were tried and dropped: a 1.3× canvas with an underbraced formula block
(overflowed), the definitions as a reveal (the deck shows every fragment before the widget's steps, so
they would have come before the walk), and a one-row definition line (clipped at the slide's width).
Checked at every press, no overflow, the KaTeX block within the slide, no console errors, wrap 0/0.

## Version 4 moved to Act 3, and the Version 3 to PETS stretch re-cut (2026-11-29, eighth pass)

The professor's complaint: after Versions 1, 2 and 3 there were too many slides before Version 4, and
Version 4's point could not be grasped. "Do not only match my slides; carry the content in its flow."
Diagnosis, from counting slides between the version boxes: V1→V2 three, V2→V3 two, V3→PETS eleven,
PETS→V4 three. And Version 4 was never a rung: Versions 1 to 3+ each repair the failure of the last,
Version 4 changes the input from the state to an image and repairs nothing; the Closing's ladder already
said so ("shares Version 3's plate"). Its slide had no algorithm box, no heater, and two paper cards
after it (E2C, V-JEPA 2), so it read as a three-slide paper tour. The professor chose "move it to Act 3".

- **Act 1, Version 3 to PETS, twelve slides to nine.** The plan-twice heater numbers went into the
  Version 3 note (the lane picture before the box already shows the contrast; the rollout-drift demo
  is the heater's version), and the box footer now says which loop corrects what. "What plan through
  the model computes" and the staircase are one slide, the $\hat J$ rollout formula above the figure at
  `scale` 0.75 and the search table in the note. The drift slide is retitled "Why Version 3 can plan
  short", so that the compounding block is read as Version 3's justification rather than a failure
  between Version 3 and PETS. "Three ways to get σ_m" is cut to the ensemble PETS uses, the GP and
  the BNN in one `small` line and the note (PILCO's slide defines the GP where it is used). The
  uncertain-input derivation is the fan slide's formula, at `scale` 0.9.
- **"Four versions, one line changed each"** before the Act 1 checks: the Closing's `mdp-pictures`
  ladder with its first four plates (`upto: 3`), the hand-off in the caption. The note says why the
  compounding rollout is not a seam and why Version 4 is not a fifth plate.
- **Act 3.** Three slides inserted between the convex network and TD-MPC2: Version 4 (lede: Versions
  1 to 3+ assumed $s$ measured; nothing in Act 2 needed images; the loss it is fitted on is this act's
  question; the reconstruction term red), its algorithm box (source p. 47, the two red lines; keypoint
  "two answers follow: shape the latent for the planner, or fit it on what the planner scores"), then
  E2C as the first answer, TD-MPC2 as the second, Dreamer as before. V-JEPA 2's slide is gone; its
  card's content is in the Closing's "What is new" note, and the Closing table row reads "Act 1,
  Version 3; Act 3, Version 4".
- Counts: 75 markdown slides, 79 built; Act 1 twenty-two to seventeen. Walk clean at every press
  (0 over, 0 overlap, 0 wide, 0 clipped, no console errors), wrap detector 0 mid-line, 3 orphans that
  predate this pass. A parallel session was rewriting eight Act 3 slides (bodies only) at the same
  time; it was told where the new slides sit and to re-walk when done. Not committed.

## Act 3 made intuitive (ninth pass, 2026-11-29)

The professor, on the deployed deck: pages 59 to 66 (the loss moves from prediction to task, through
TD-MPC2) "too complex and hard; from the formula on 59 I cannot tell what is being explained". The
formula was the source's MPC arg min with its constraint, shown before anyone had said what the slide
was about. The pass, slide by slide (numbers of the current deck):

- 54 *The loss moves from prediction to task*: a new `plan-pictures` mode `twoloss`, two rows: data
  into the model, its guess held against the measured next state (the prediction loss, a short dashed
  gradient arrow back to φ); press 1 the model into the planner, its plan held against what the task
  wanted (the task loss, a red dashed gradient arrow back through the planner's arg min). The arg min
  formula is gone; the planner is a function, state and model in, plan out, and the two losses are
  written on its two sides. The source's problem is in the note.
- 56 *one number*: caption one line; the keypoint ends "every planner's answer satisfies a condition,
  so every planner differentiates the same way", which is the bridge the next slide needs.
- 57 *Is the arg min differentiable*: the full KKT differential (five lines, the four parameter
  gradients) replaced by the implicit-function step in three lines: F(z*, φ) = 0, differentiate it
  and solve, and for the LQR ∂_z F is the KKT matrix the forward solve already factored. The dropped
  gradients are in the note. Title now "Yes, through the condition it satisfies".
- 58 *differentiable MPC*: the imitation loss written as plan against plan.
- 59 *heater*: the caption says what the two fits are before saying what to watch.
- 60 *The planner's search — on a wave and on a bowl*: new slide, Lecture 1's `convex-watershed`
  reused, no caption (the widget's own status line is one), keypoint: build the model so the
  planner's landscape is a bowl. The convex-network paper follows on 61 with its card and a one-line
  recipe (the layer formula moved to the note).
- 62 *Version 4* (placed here by the parallel session): lede one line, the three log-likelihoods
  named under the formula with underbraces (predict the next state, reconstruct the image, predict
  the reward) in place of the indexed sum; 63's keypoint reworded to clear an orphan.
- 65 *TD-MPC2*: the three loss terms named with underbraces, card cells two lines each, the
  stop-gradient to the note.

Density after the pass: 37 to 172 visible words on the nine slides, the derivation slide the
densest. Wrap detector 0/0. A few slides measured 4 to 8 px of `.fill` overflow at the last press
in the pane while their content ended a hundred pixels above the footer; the QA walk's verdict is
recorded in the memory note. Done in the same working tree as the Version 4 session, by
heading-delimited body replacement with the notes kept; it had finished and handed the file over
before the last edits. Not committed.

## The map widget: selected row never dimmed, boxes tinted (2026-11-30)

The professor read slide 6 the wrong way round: with `lit: ["oc","mf"]` rows 1 and 4
were at full strength while row 2, which the buttons had selected and the side panel
was explaining, sat inside a 0.35-opacity group. Two emphasis systems (the act's lit
rows, the clicked row) disagreed, and `finish()` reset the selection to row 2 on every
backward jump. Rule now in `deck/widgets/model-use-ladder.js`: the selected row is
always drawn at full strength, and `finish()` returns to the first lit row. The solid
blue, red and green fills with white text were also rejected as garish; the boxes are
now tinted the way `plan-pictures` draws its plates (colour at .12, coloured stroke, ink
text), the arrows are ink, the deleted model is a dashed outline with a red strike, and
the two bars sit at .7. Checked on all four mounts (slides 6, 27, 53, 73).

## Direct titles (tenth pass, 2026-11-30)

The professor asked what "The bill for deleting the model" meant and said not to title slides
figuratively: state directly whether a slide explains model-free's limitation or the case for a
model. The slide answers "why learn a model at all" with one number, sample efficiency, so its
title now says so: "Why learn a model — a model-free learner needs too much real experience"; the
paper card and the keypoint say the same in plain words, and a label line names the formula's
three steps. Nine more titles were rewritten as the sentence they stood for: the two detours
("Lectures 8 and 10 each built a model, then set it aside"), the bill drawn ("The real experience
each learner needs, measured"), the teacher that watches ("PLATO — the MPC teacher labels the
states the student will reach"), the hazard admitted ("Imagination rollouts fail on a wrong model —
the 2016 authors' own finding"), the ledger ("What is trained, and on what loss — three columns"),
wrong in the right places ("Differentiable MPC — fit the model by the loss on its plan"), wave and
bowl ("The planner's search on a non-convex and on a convex landscape"), the map lit ("The map,
every row covered"), what we hand on ("What Lecture 12 inherits — the loop without new
transitions"). All ten titles fit one line; wrap 0/0. Rule recorded in `direct-titles.md`.
`tests/paper-selection.mjs` names old headings but is not run by CI and was already stale.

## The question strip: an overview slide, then the dividers, off the first content slide (2026-11-30)

The professor read the Q1–Q4 strip on the Version 1 slide as a tracker of four acts, stacked
on the first algorithm box of Act 1: "two systems on one slide". The strip tracks the four
questions of the front matter, not the three acts; Q1 and Q2 both live in Act 1. It was mounted
only on the first content slide of each act, one slide after the dark divider that already stated
the same question in words, and `{q: n}` sat on the four Check slides with nothing to draw.
Re-cut: the "Learning route" slide is the overview, its picture the strip with nothing lit and
a third lede line "four questions, three acts"; each act divider carries the strip lit at its
question (`::: qstrip N` as the first block of the `##` body; `build.mjs` now inserts the hoisted
strip into the section layout, which had been dropping it although the dark-theme CSS existed);
Q2 lights on "The flaw that is left", where the problem changes inside Act 1; the Version 1,
second-consumer and row-3 slides lost the strip, and the Check slides their dead attribute.
The strip now moves five times. Ch 10 mounts its strip the same old way and was not touched.

## One spine: the four questions are the sections, the acts are gone (2026-11-30)

The professor saw the Act 2 divider carrying "ACT 2", the title, and the strip lit at Q3, and
asked why acts and questions were both there: "just Q1 to Q4 would be simpler and more intuitive".
The acts had been cut where the source's map moves (row 2's two arrows, row 3), which gave three;
the questions follow the problem, which gave four, and Act 1 held two of them, against the Ch 10
rule that a section falls where the problem changes. Re-cut: four `##` sections, `Q1 — plan in the
learned model`, `Q2 — trust the model's guess` (new, before "The flaw that is left"), `Q3 — learn a
policy from the model`, `Q4 — fit the model for its use`, each `{short: Qn, num: Question n}` with
`::: qstrip n` and the question in two plain lines (the bold `**Qn.**` prefix dropped, the strip
marks it); the "flaw" slide lost its own strip. `build.mjs`'s `stripLead` also strips a `Qn —`
lead, so the divider's title and the kicker read "Q2 TRUST THE MODEL'S GUESS". The strip is the
tracker and moves five times (overview unlit, then Q1 to Q4); the `model-use-ladder` is now the
source's map, shown where a row changes (opening, Q3, Q4, summary), its `tag` "Q3"/"Q4". Every
"Act n" in slides and notes was rewritten by hand (52 asserted replacements): Act 1 → Q1 for the
distribution-shift and open-loop material, Q2 for σ_m, the fan and PETS; Act 2 → Q3; Act 3 → Q4;
"row 2 is Q1 to Q3, row 3 is Q4". 82 slides, walk clean (no overflow), the four dividers and the
overview eyeballed. `tests/teaching-route.mjs` names the old act headings but was already stale
and is not run by CI. Ch 10 keeps its acts (its four acts and four questions coincide).

## The ensemble slide says what it is for (2026-11-30, afternoon)

The professor on "σ_m from an ensemble — the cheap posterior": what does this slide explain; no
symbols, no notation; write the message down. The slide had the sum of deltas and the averaged
predictive, but never wrote σ_m, and E, φ_i, δ were undefined. Now: title "σ_m without the truth —
the disagreement of E models trained on resamples"; a two-line lede (the last slide's σ_m needs
the truth f(X); train E models on resamples and let their spread stand in); notation rows inside
the panel (D, E, φ_i, f̂_{φ_i}, f̄); three presses, the members' average, σ_m²(s,a) as the members'
spread, then the sum of deltas as the reason it is a belief; keypoint "where the data is the E
models agree and σ_m is small … σ_m(s,a) tells the planner where the model does not know, without
the truth". The GP and Bayesian-network alternatives went to the note. The notation row had to be
split in two: one `\mathrlap` row ran past the panel (1152 against 1102 px).

## The chain-rule slide defines its objective (2026-11-30, afternoon)

The professor on "The chain rule along the horizon, and its box": the formula is not understood,
the objective is never defined, what is D, no notation. The slide is now two. "The gradient of
the return through the model — one chain rule, one line per press": a lede (Way 1's objective is
the return of one rollout imagined in the fitted model; θ enters only through the actions and
states it produces), three notation rows in the panel (s_0, π_θ, f̂, r, H; D_θ as the total
derivative against ∂ as a partial; f̂_s, f̂_a, r_s, r_a), then J(θ) written out with the rollout
equations as press 0, the chain rule on the sum, the action's two paths, the next state through
the Jacobians with D_θ s_0 = 0, and the recursion run forward; keypoint "one chain rule through
every policy and model step; the only new factors are the model's Jacobians". "Algorithm —
backpropagate the model into the policy" holds the source's box with a two-line lede. The panel
first ran 1177 px against 1102: a notation row split in three, the labels shortened.

## PILCO folded into the model-bias slide (2026-11-30)

The professor asked why PILCO was cited and whether it had to be. It was the source's paper
for Way 1 (p. 60, then pp. 62–68), and the deck gave it a card slide with the moment-matching
objective followed by the model-bias figure. What the argument uses is the figure alone: a
point estimate is one of many fits and Way 1 differentiates whichever it got, which is Q2's
lesson applied to Way 1, not the failure that leads to Way 2 (the exploding gradient, on the
heater). The card slide also stood before the problem it repairs. The two slides are now one:
"Model bias — three models through nine points, and one band" carries the PILCO card, the
figure and a one-line hand-off; the objective, moment matching and the cart-pole numbers are
in the note. Rule applied: a paper stays only where its picture or step carries the argument,
and a repair never precedes the failure it repairs.

## Way 2's two trajectories, explained in press order (2026-11-30, afternoon)

The professor, on the Way 2 slide after the trajectory recolouring: why are there two
trajectories; the slide does not say. Press 0 had drawn both curves with "the current policy"
in the legend while the problem on the slide had no policy in it. The `stages` presses now
follow the argument: press 0 the planner's dashed trajectory alone, Lecture 9's problem,
"picks every action freely, no policy is in the problem"; press 1 the grey curve a policy would
trace from the same start, "a different rule for the actions, so a different curve", the red
gap between them and the green constraint u_t = π_θ(x_t); press 2 the one red trajectory,
"the constraint leaves one trajectory; the planner finds it on the model, the policy is trained
to copy it". The caption says it in two sentences (two curves because two rules choose the
actions; Way 2 adds the constraint and the planner may only use a trajectory the policy can
reproduce). In-figure headlines must stay under about 55 characters, or they run into the
problem written at the top right.

## Dyna-Q box: the imagine line (2026-11-30)

The professor could not see which part of Dyna generates data. The model's two outputs,
r̂(s,a) and ŝ' ~ p̂, were written inside the lit learn line, one red and one trailing after a
comma, so no line read "make a transition" and the two learn lines no longer looked the same.
The inner loop is now sample, imagine (red, lit: the model makes the transition the world did
not), learn (identical to the outer learn line, on the imagined transition), as the Dyna-style
recipe box already had it; footer "the two learn lines are the same; the one new line is
imagine". Rule: the red token marks where the data comes from when that is what changed, not
the update that consumes it.

## The one-number planner: notation first, the glyph of φ (2026-12-02)

The professor could not read the slide "Differentiate a solution — first with one number":
no symbol was defined, the planner's cost was nowhere on the slide, and the model's parameter
appeared in three glyphs (ϕ from KaTeX in the body, φ from IE437.math in the figure, φ in the
slider's monospace label), so it read as "psi? tau?". Two changes.

The slide is now two. The first, "The derivative of a plan with respect to the model — a
planner with one number", opens with two notation rows inside the panel that also say how to
read each symbol aloud (ϕ "phi" the model, u an action, u* "u-star" the plan, ℓ "ell" the task
loss), then one line per press: the toy cost ½(u − ϕ)² + ½u², the first-order condition
2u* − ϕ = 0, the condition differentiated (2 du* − dϕ = 0, slope ½), the chain rule to ℓ. The
second, "The one-number planner, moved by hand", is the widget alone with a caption that says
what each mark is and what to watch.

Second round, the same day: the professor could not see where "2 du* − dφ = 0" came from and
asked for the chain rule step by step. The differential notation was the jump. The derivation is
now two slides, one step per press and nothing skipped. "How the plan moves with the number
inside the planner": the cost, its slope in u, the slope set to zero (the condition, holding for
every ϕ, so u* is a function of ϕ), both sides differentiated in ϕ with each side written out
(2·du*/dϕ − 1 = 0), then du*/dϕ = ½ checked against u* = ϕ/2. "The chain rule through the
planner": ℓ(ϕ) = ½(u*(ϕ) − 1)², the chain rule written as outer factor times inner factor, the
outer factor differentiated, the inner factor recalled, the product evaluated at ϕ = 0. Rule: a
derivation slide shows every rewriting a student would have to do on paper; "differentiate
both sides" is a press of its own with both sides written out, and a chain rule names its two
factors before multiplying them.

Third round, the same day: the professor asked for the usual order, define the loss, say that
it is to be differentiated in the dynamics parameter, then compute; starting from the planner's
slope "began in the middle". The two slides were re-cut. "The task loss, and its derivative in
ϕ by the chain rule": press 0 the loss ℓ(ϕ) = ½(u*(ϕ) − 1)² and nothing else, press 1 what u*
is (the arg min, a function of ϕ), press 2 the goal "wanted: dℓ/dϕ", press 3 the chain rule as
outer factor times inner factor, press 4 the outer factor, press 5 "du*/dϕ = ?" because an arg
min has no formula to differentiate. "The missing factor du*/dϕ — differentiate the condition
the plan satisfies": cost, its slope in u, the condition for every ϕ, both sides differentiated,
then the result put back into the chain rule and evaluated at ϕ = 0. Rule: a derivation opens
with the object and the goal (what is differentiated, in what), and an unknown factor is shown
as a question mark before the slide that finds it. Engine note: four notation items in one
\mathrlap row overflow the panel (1231 px); two rows of two fit. Two more engine notes from the
height fight on the second slide: a six-row panel with fractions leaves room for a one-line
lede only, and an inline \tfrac in a keypoint overruns the keypoint's line box by about 6 px,
which _qa11.mjs reports as SHRUNK; write 1/2 inline and keep \tfrac for the panel. Rule, from the chain-rule slide and now this one: a symbol
students have not met in this chapter gets its reading in words the first time, in the panel.

The glyph. IE437.math's symbol table rendered \phi as U+03C6 (φ, the \varphi shape) in the
KaTeX_Math face while KaTeX renders \phi in the body as U+03D5 (ϕ). `deck.js` now maps phi to
ϕ, the one place that decides it for every widget; `plan-pictures.js`'s three literal labels
on the Q4 figure were changed to match, and the onenum slider label carries ϕ in the KaTeX_Math
face. Still literal φ, left for the whole-course pass: `gen-pictures.js` (Ch 6, six labels in
the sans face) and `_offlinelog.js` (another session's new file).

## Q4 re-spined: the dynamics as an inductive bias (2026-12-02)

The professor asked whether slides 56 onward fit the lecture: row 3 of his map is "planning or
a policy derived directly from inductive biases, without building a dynamic model", and the
slides did not say that. They did not. Q4 was written as "fit the model for its use", the second
author's table on p. 127 (thing trained: the model; loss: task), which keeps a model-building
stage and moves only the loss. The professor's map (p. 114) has no such stage in row 3: Data →
"Inductive biases on dynamics" → Planning / Policy, and p. 115's thesis is "the model is
implicitly learned while deriving the planning strategy; the dynamic model is implicitly
considered as a constraint while optimising the actions". p. 112 (also pp. 9 and 51) is the
general form, decision-centric modelling with functional inductive biases, and it was not in the
deck at all.

The new spine, sixteen slides to fourteen:

1. Divider: no model built; the dynamics enter the planner or the policy as structure.
2. Row 3 of the map, lit: rows 1 and 2 build a model and hand it on, row 3 builds none.
3. New, p. 112: Data → Feature → Model → Decision with the two bias families under the
   arrows (`route-pictures biases`, three presses): representation biases shape the feature,
   constraint biases give the model linearity or convexity; desired characteristics on the
   last press. Defines "inductive bias" before the word is used again.
4. The planner is the policy class (`twoloss` kept): row 2 grades the model on its guess, row 3
   never grades it, the loss is on the action; π_φ(x) = first action of MPC(x; f_φ).
5. The three columns, read as the map reads them: column 3 is column 1 with a planner for a
   network; the source's cell "thing trained: model f" is quoted in the note and why the deck
   reads it as the policy is said there.
6–8. The one-number planner (two slides, the other session's 2026-12-02 version) and the
   KKT slide, retitled "through the planner"; the mechanism is unchanged.
9. Differentiable MPC, the planner trained as a policy: nothing fitted to predict, the f_φ
   inside is whatever the task made it. 10. The heater demo, caption in the same words.
11. The convex watershed; 12. ICNN as "inductive bias, convexity", honest that the network is
   still fitted to predict and that the bias, not the loss, is what the planner needed.
13. Version 4 in one slide, no algorithm box (the p. 47 box is in the note): the foil, three
   prediction losses and a latent with no structure for the planner.
14. E2C as "inductive bias, linearity". 15. Dreamer as the policy branch. 16. The quiz.

Dropped: TD-MPC2's slide (the loss story, not the structure story; its facts moved to the
"World models" closing note, where the table already names it) and the Version 4 algorithm
box. The fourth question on the strip is now "Dynamics as structure?", with the blurb, the
opening lede and the closing lines that said "fit it for the task" changed to match. The
ladder widget's row labels "Acts 2 and 4" and "Act 3" became "Q1 to Q3" and "Q4".

Rule: when the source carries two framings of one idea (the professor's map and a borrowed
table), the professor's is the spine and the other is quoted in the note.

## The sentence contract, every visible sentence (2026-12-08)

Whole-course pass, Part F, Stage 3 (`whole-course-pass.md` F2, F7 decision 4): sentences only,
nothing structural. The 2026-11-30 sweep had read only captions and keypoints; this one read every
visible string, about 250 sentences rewritten by hand. The 90 prose semicolons became two sentences
(formula annotations keep theirs); the 44 sentences over 25 words were split or cut; the two
question titles now state claims ("An open-loop plan cannot correct a mistake in its middle"; "The
argmin is differentiable through its KKT conditions — the theorem"); "Over images — …" is
"Version 4 — …" as its body already said; "And design optimisation returns — bilevel" is "Design
optimisation returns — a bilevel problem with the controller inside". Keypoints write 1/2 for
\tfrac12. Content corrections made on the way: "Lecture 10's Routes" → ways; "MOPO and MOReL
subtract the disagreement" names MOPO only, since Ch 12 shows MOReL halting the rollout; the
slide-5 keypoint "Q4 asks how the model should be fitted", stale since the Q4 re-spine, reads "Q4
builds the dynamics in as structure"; "today's acts" → "today's questions"; "the bill is paid once"
→ "trained once, then adapted in minutes"; "the foil's axis" → "Version 4's question". Moved to
notes: "Lecture 9's K", why 0.618 is the true gain, the source model's five-value look-back, that
σ_m² as written needs the truth, DAgger's "student drives, teacher labels", DreamerV3 in Nature
and R2-Dreamer. Measured with `_s3flag.mjs` on non-cell sentences: semicolons 90 → 0, over 25
words 44 → 0, dashes 4 → 0, colloquial 5 → 0, fronted 6% → 2%, mean 16.1 → 13.3 words. Wrap 0 / 0;
density 110.5 → 106.0 mean, 29 → 28 slides over 110. Walk 85 slides, 148 presses, 0 flagged, 0
console errors; nine overflows met during the sweep were fixed by shortening, not re-cutting.
