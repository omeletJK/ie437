---
ch: 11
title: Model-Based Reinforcement Learning
subtitle: Put the model back, learned, and watch what goes wrong with it at every step
tagline: Lectures 8 and 10 deleted the model; *this lecture fits one from data and uses it three ways.*
blurb: >-
  The model comes back, learned from transitions. Fit it and plan in it, and the plan goes where
  the data is not; collect where the plan goes, re-plan after every measurement, carry the model's
  own uncertainty. Then learn a policy from it three ways, backpropagating through it, imitating
  the optimal controller it supports, or letting it make data for Lecture 8's and 10's learners.
  Finally build no model at all: put the dynamics into the planner or the policy as an inductive
  bias, train the whole on the task, and read the world models of 2026 on the same map. The heater of Lectures 9 and 10 runs through every question, with its model now unknown.
course: IE437 · Data-Driven Decision Making and Control
author: Jinkyoo Park
institute: KAIST
lineage: A+B
lineage_here: all
cube:
  stages: dynamic
  model: data-driven
  agents: single agent
inherits: both lineages, each with the model deleted (Lectures 8 and 10)
handoff: learned models for planning and policy learning; next, train using only a fixed log
questions:
  - Plan in it?
  - Trust it?
  - A policy from it?
  - Dynamics as structure?
---

### Model-Based Reinforcement Learning
{layout: title}

### Lectures 8 and 10 each built a model, then set it aside
::: widget plan-pictures {"mode":"detours"}
Experience reaches a policy by the direct road or by the detour through a model.
Lecture 8 met the detour as a counted table and Lecture 10 as system identification; ==both set it aside.==
:::

::: reveal
::: keypoint
Both lectures set the model aside for the same reason: it is a detour, and a wrong one compounds.
==Neither said the detour was worthless; today asks what it is worth.==
:::
:::

::: small
These slides follow this course's original Lecture 11 deck, called "the source" below; its figures are redrawn here.
:::

::: note
Lecture 8's counting-model slide: count how often each transition happened and the model is a table of fractions, then value iteration; errors in the model compound through planning, and a full transition table has far more numbers than the policy we act with. It ended "Lecture 11 returns to this branch once the learned model can carry its weight". Lecture 10's opening foil: to act we only need the controller, and there a whole dynamics model is estimated first and then trusted as if it were true; least squares on (A, B) followed by the Riccati recursion was called valid and then set aside because the policy, not the model, is what acts. Press 1 draws the compounding on the way down from the model, press 2 reopens both gates with a question mark. Today the question is turned round: when is the model worth estimating anyway? The answer is on the next slide, and it is a number of days. Source pp. 11–12 restate Lecture 10's objective with p(s_{t+1}|s_t,a_t) in red and ask "what if we know the dynamics; can we utilise this knowledge to optimise the policy?". The two detours are this course's way of asking the same question.
:::

### Why learn a model — a model-free learner needs too much real experience
{sub: Nagabandi, Kahn, Fearing and Levine, "Neural Network Dynamics for Model-Based Deep RL with Model-Free Fine-Tuning" · ICRA 2018}

::: paper
- Why it is here | The reason for this lecture: a model-free learner needs days of real experience, and a learned model cuts that to minutes.
- What it is | Fit a network to the robot's transitions, plan in it by MPC, then finish the policy model-free.
- Why it matters | The same score is reached with about ten times less real experience.
:::

The paper's three steps: fit the model to the measured change of state, roll it forward, pick the actions that score best in it.

$$\min_\phi\ \sum_{\mathcal D}\tfrac12\big\lVert(s_{t+1}-s_t)-\red{\hat f_\phi(s_t,a_t)}\big\rVert^2,\qquad \hat s_{t+j+1}=\hat s_{t+j}+\hat f_\phi(\hat s_{t+j},a_{t+j}),\quad a_{t:t+H}=\argmax_a\sum_j r(\hat s_{t+j},a_{t+j})$$

::: reveal
::: keypoint
A model-free learner pays for every transition with real time; a model-based learner needs far fewer of them.
==This is the reason to learn a model: fewer real transitions, even when the model is wrong.==
:::
:::

::: note
What breaks: a model-free learner pays for every transition in real time, and a robot has few hours in it. The change: fit a network to the transitions and plan in it, then hand the model-based policy to a model-free learner to finish. The slide answers one question, why learn a model at all, and the answer is sample efficiency; the limitation of model-free learning and the case for the model are the same fact. Say once that writing f̂ for the next state or for its change is the same model; the deck follows each paper (the staircase, PILCO and TD-MPC2 use the difference form).
:::

### The real experience each learner needs, measured
::: widget plan-pictures {"mode":"bill"}
The chart plots the cheetah's cumulative reward against environment steps on a log axis.
The model-based learner reaches a modest score in about ten minutes of real time; ==the model-free one needs about ten days to reach its best.==
:::

::: note
Source p. 29, the paper's Figure 6 on HalfCheetah: Mb (green) reaches about 500 to 600 at 10^4 to 10^5 steps, "about 10 minutes real time"; Mf (blue) needs 10^6 to 10^8 steps to reach about 4500, "about 10 days"; Mb-Mf (red) reaches the 4500 line roughly a decade earlier than Mf. The abstract claims 3 to 5 times sample-efficiency gains on swimmer, cheetah, hopper and ant, and a quadruped gait from 7e5 time steps. The widget draws the paper's shapes, not its data; say so if asked. The point for the course: sample efficiency is the whole reason to put a model back, and the rest of the lecture is the price list.
:::

### Two ways to come by a model
::: cols
::: col Often we simply have one
The rules of a game are its transition function: Atari, chess, Go.\
A car follows a bicycle model, two wheels and a steering angle, well enough to plan with.\
A simulator is the dynamics.
:::
::: col.accent Often we can learn one
**System identification** fits the few unknown parameters of a ==known structure==: excite, measure, fit.\
**Learning** fits a ==general-purpose model== to what was observed.\
**Pre-training** fits one to video of the world, then conditions it on actions: the world models of 2025, read at the close.
:::
:::

::: reveal
::: keypoint
A known model serves two consumers: it can ==plan a sequence of actions==, and it can ==derive a policy.==
Both are on the next slide; they are Q1 to Q3, and Q4 asks how the model should be fitted for either.
:::
:::

::: note
Source p. 13, verbatim in its three examples of a known model and its two ways of learning one. The punchline, also the source's, is that knowing the dynamics helps with (1) planning a sequence of actions and (2) deriving a policy; the first is Q1 and Q2, the second Q3.
:::

### The map of model use — four rows
::: widget model-use-ladder {"lit":["oc","mf"]}
The source's own figure draws four rows from data to a decision.
Row 1 is Lecture 9, the model handed to us; ==row 4 is Lectures 8 and 10, the model deleted and data wired to a policy.==
:::

::: reveal
::: keypoint
Today lives on rows 2 and 3: a model is fitted to data and then planned in or turned into a policy, and then a model is built into the learner itself.
==The right-hand column is the point: a model can produce a plan or a policy, and a policy alone cannot plan.==
:::
:::

::: note
Source p. 2, the organising figure of the whole deck, walked one highlight at a time on pp. 3–8: row 1 lit "Linear dynamic systems and control" (Lecture 9), row 4 "Model-free RL" (Lectures 8 and 10), then row 2's three arrows in turn (learn the model; model to planning; model to policy), then row 3 ("end-to-end"). This figure opens Q1, Q3 and Q4 with the current arrow lit and closes the lecture with everything lit; since 2026-11-30 the question strip on each divider is the tracker, and this figure is the source's map, shown where a row changes.
:::

### Learning route — four questions
{q: 0}

::: qstrip
:::

::: lede
Fit a model and plan in it; collect where the plan goes; re-plan every step; carry the model's uncertainty.
Then teach a policy from the model three ways, and finally build none: the dynamics become the planner's structure.
Four questions, and each opens on the failure the one before it leaves.
:::

::: reveal
::: keypoint
The heater runs through all four questions, and its model is now ==unknown==: $x_{t+1}=x_t+u_t$, cost $x^2+u^2$, gain $0.618$.
==Q1 opens by drawing it: a band where the data is, and a bend past it that no data describes.==
:::
:::

::: note
Each step is forced by the failure of the one before it, and every failure is watched on the heater. Bring from Lecture 9 the plan against the feedback law, the Riccati gain, u = −Kx; from Lecture 10 the deterministic gradient, the chain rule through the action, replay, SAC as the learner; from Lectures 2, 4 and 5 a posterior instead of a point, the GP, the optimiser that exploits a surrogate's error; from Lecture 1 the Lagrangian and duality, convexity, the trust region.
The heater's band and bend are drawn and named on Q1's first slide, whose note holds the constants and every demo's noise level; the plan-twice picture is Lecture 9's widget handed the number this heater gives.
The questions fall where the problem changes and none is announced in advance: the plan goes where the data is not, then cannot correct itself, then compounds the model's error (Q1, Versions 1 to 3); then it trusts the model's mean (Q2, Version 3+); a search at every step is a search at deployment, so a policy is wanted, and each of the three ways to one fails differently (Q3); every version and every way fitted the model on a loss that knows nothing of the task (Q4). Each question's last slide names the problem the next takes up. Until 2026-11-30 the deck had three acts over these four questions, Act 1 holding Q1 and Q2; the professor asked for one spine, and the questions are it. Derivations are in the body, one line per press, right after the idea they support.
:::

## Q1 — plan in the learned model
{short: Q1, num: Question 1}

::: qstrip 1
:::

Fit a model to transitions and plan in it.\
What goes wrong, and what does each repair cost?

### The heater, with its model unknown — the band and the bend
::: widget plan-pictures {"mode":"cluster","intro":true}
The chart plots the next state of the heater of Lectures 9 and 10 against its state, and the model is now unknown.
Inside the ==band== the heater is exactly Lecture 9's, $x'=x+u$, and the base policy collects its data there; past the band the ==bend== pulls the state back.
:::

::: reveal
::: keypoint
Every demo of this lecture runs on this one heater, and every failure of a learned model is watched on it.
==Nothing in the band's data tells a fitted model about the bend.==
:::
:::

::: note
The picture is the chapter's one figure format for the heater: x′ against x at u = 0, the band shaded green, the truth red, and from the next-but-one slide on a fitted model in blue. The colour code holds for every heater picture of the chapter (2026-11-30): green is the data and the policy that collected it, blue is the model and whatever it produces, the plan included, red is the truth and the gap between model and truth. The truth, stated once and used everywhere: x′ = x + u − c·sign(x)·max(0, |x| − B)² with B = 1.2 and c = 0.35, so inside the band it is exactly Lecture 9's heater and outside it the pull-back is 0.22 at x = 2, 0.59 at 2.5, 0.90 at 2.8 and 1.13 at 3; at u = 0 the map tops out near 1.91 at x ≈ 2.6, so the heater saturates. The function lives in deck/widgets/_heater.js and every heater widget of this chapter loads it (system identification, the cluster, the rollout, the fan, Dyna, the task fit). Measurement noise is not part of the truth and each demo states its own in its header: sd 0.15 for identification, 0.02 for the rollout, 0.05 for the fan, 0.08 for the cluster, 0.1 for the task fit, none for Dyna. Added 2026-11-30 so that the demos that follow can say "band" and "bend" and stop; the constants were in the Learning-route keypoint before.
:::

### Version 1 — fit the model, then plan
::: algorithm Version 1, model building and open-loop planning | input a base policy $\pi_0$; output a plan
[run] the base policy $\pi_0(a_t\mid s_t)$, random say, and collect $\mathcal D=\{(s,a,s')_i\}$ // experiencing
[fit] $\hat f(s,a)$ to minimise $\sum_i\lVert\hat f(s_i,a_i)-s'_i\rVert^2$ // model fitting
[plan] through $\hat f(s,a)$ to choose the actions $a_{0:H}$, $H$ the planning horizon // model-based planning
[execute] those actions
---
the plan is Lecture 9's problem with $\hat f$ in place of the given dynamics; the four lines are the source's
:::

::: reveal
::: keypoint
The box has four lines, and the source asks one question under them: ==does it work?==
:::
:::

::: note
Source p. 18, the box verbatim with its four margin labels. The source then answers twice, "yes" (p. 19, classical system identification) and "no" (p. 23, distribution mismatch), and the next two slides follow that order. On the heater the plan is the finite-horizon LQR plan computed on the fitted (â, b̂), which the next slide fits.
:::

### Yes — this is system identification, and Lecture 9 applies
::: widget heater-model {"mode":"fit"}
A random base policy excites the heater and is reset to the origin whenever it leaves the band; least squares fits $x'=\hat a x+\hat b u$, and Riccati turns the fit into a gain.
==The gain wanders with a handful of noisy transitions and settles at $0.618$ with enough of them==, which is the true gain because $a=b=1$ near the origin.
:::

::: reveal
::: keypoint
Fit a predefined structure with a few free parameters and the detour of Lecture 10 is valid.
==Once the linear system is identified, control theory can be used to control the system==: Riccati, $K$, all of Lecture 9.
:::
:::

::: note
Source pp. 19–21. System identification excites the system, measures the response and fits a predefined model; "particularly effective if we can hand-engineer a dynamics representation using our knowledge of physics, and fit just a few parameters", Newton's law fitted once describes any rigid body. Linear sysID estimates A and B in ẋ = Ax + Bu, "once the linear system is identified, control theory can be used to control the system" (p. 21, the quotation on the slide). The rest of p. 21, model reduction and DMD, piecewise-linear models, Koopman operators, deep and GP models, is a list of structures to fit, from the most constrained to the least; the less constrained the structure, the more the next slide bites. The base policy is reset to the origin whenever it leaves the band, so every transition starts where the heater is linear; that is what makes the fitted model's limit the true 0.618, and the widget's header says what happens without it. The widget's numbers are in its header: the gain at N = 4, 12, 50 and 200 transitions for the seed.
:::

### No — the plan goes where the data is not
::: widget plan-pictures {"mode":"cluster"}
:::

$$\begin{aligned}
\pi_0&:\ \text{the policy that collected the data} &\quad \pi_f&:\ \text{the policy the plan amounts to}\\
p_\pi(s)&:\ \text{the distribution of the state when } \pi \text{ drives the system}
\end{aligned}$$

::: reveal
::: keypoint
The model is fitted on $p_{\pi_0}$ and scored on $p_{\pi_f}$, and those are different places.
==The optimum found is optimum in the model's perspective==, and a freer model class makes the gap worse.
:::
:::

::: note
Source p. 16 ("works for only exceptionally simple cases, only when the constructed model generalised well over the entire state space; the effect of distributional shift makes the naive approach unsuccessful in many cases") and p. 23, the same Version 1 box answered: p_{π_f}(s_t) ≠ p_{π_0}(s_t), "the determined optimum action is only optimum in the trained model's perspective", "distribution mismatch becomes exacerbated as we use more expressive model classes". Say the notation slowly: p_π(s_t) is the distribution of the state at step t when π has driven the system from the start, the same object Lecture 10's policy gradient integrated over; here the subscript is the policy that generated the data (π_0, the base policy, random or a previous controller) against the policy the planner's actions amount to (π_f). This is Lecture 5's optimiser-as-adversary with time added: the planner prefers the actions whose predicted outcomes are optimistic, and those lie where the model has no data to be right. The widget's heater bends outside the band where the base policy explored; the fitted line does not know that. Read the colours aloud: green is where the base policy drove, p_{π_0}; blue is the model and the plan it produced, so p_{π_f} is blue because the plan is born in the model; only the ≠ and the gap are red. Here even a line is wrong past the band; a neural network would be wrong sooner and more confidently, which is the source's "exacerbated with more expressive model classes".
:::

### Version 2 — collect where the plan goes
::: algorithm Version 2, iterative model building and open-loop planning | input a base policy $\pi_0$; output a plan
[run] $\pi_0$ to collect $\mathcal D=\{(s,a,s')_i\}$ // experiencing
[repeat]
  [fit] $\hat f(s,a)$ to minimise $\sum_i\lVert\hat f(s_i,a_i)-s'_i\rVert^2$ // model fitting
  [plan] through $\hat f(s,a)$ to choose the actions // model-based planning
  [execute] those actions
  ! [append] $\red{\{(s,a,s')_j\}\ \text{to } \mathcal D}$ // one line added; the loop closes
---
go where the plan goes and bring the transitions back: DAgger, data aggregation, the learner drives and what it meets joins the set
:::

::: reveal
::: keypoint
The training distribution now follows the plan: after a few rounds, $p_{\pi_f}$ is what $\hat f$ was fitted on.
==And it still executes a whole plan before it looks.==
:::
:::

::: note
Source p. 24: the Version 1 box with line 5 added and a loop arrow from it back to line 2, "can we make p_{π_f}(s_t) = p_{π_0}(s_t)? We need to collect data from p_{π_f}(s_t) that describes how the system actually moves". The idea is DAgger's, applied to the dynamics rather than to a policy.

How the loop runs, in case the class asks. One round is: fit f̂ on everything in D, optimise a whole action sequence u_{0:H} inside f̂ with Lecture 9's planner, execute that sequence on the system to the end, and append every transition met on the way; then fit again. The system can be the real plant or a simulator; anything that returns (s, a, s') will do. On a robot: optimise one task trajectory in the model, let the robot run it through, keep what it saw, refit, optimise the next trajectory.

There are two optimisations here and they are not the same. The inner one, plan, is trajectory optimisation on a fixed f̂, Lecture 9 unchanged. The outer loop does not optimise the plan: each round solves the planning problem afresh, from scratch. What the rounds improve is the model's training distribution. Version 1 fitted on p_{π_0} and was scored on p_{π_f}; the one added line brings back the transitions from where the plan actually went, so after a few rounds f̂ is fitted on p_{π_f} and the planner can no longer exploit a model that has never seen the states it steers into. Say it as: the plan is re-solved every round, and what gets better is the model under it.

The border with Version 3 is the keypoint's second line. Within a round the plan is executed to the end, so an error that accumulates mid-execution cannot be corrected until the next round. Version 3 keeps this outer refit loop and changes only the inner step: re-plan at every t and execute u_t alone. The next slide is p. 25's question, "what if we make a mistake?".
:::

### What if we make a mistake in the middle of the plan?
::: widget plan-pictures {"mode":"lane"}
A car drives on a road, and its plan was computed once from the fitted model.
The plan veers, and it is executed to the end, so ==nothing in it can notice the lane going by.==
Replan after each step and one small correction brings the car back.
:::

::: reveal
::: keypoint
Open-loop execution has no channel through which a measurement can change anything.
==This is Lecture 9's plan-against-feedback picture, and the error now comes from the model rather than from a disturbance.==
:::
:::

::: note
Source pp. 25–26, the two car pictures: the source's green arrows leaving the lane through the top of the frame (blue here, the plan's colour on every slide of the chapter), then two cars overlaid with a small correction arrow and the caption "REPLANNING HELPS WITH MODEL ERRORS" in red across the road. Lecture 9 drew the same contrast on the heater: a plan computed once against a rule used after each measurement.
:::

### Version 3 — execute the first action, measure, re-plan
::: algorithm Version 3, iterative model building and MPC | input a base policy $\pi_0$; output actions, one at a time
[run] $\pi_0$ to collect $\mathcal D=\{(s,a,s')_i\}$ // experiencing
[repeat] every $n$ steps
  [fit] $\hat f(s,a)$ to minimise $\sum_i\lVert\hat f(s_i,a_i)-s'_i\rVert^2$ // model fitting
  [repeat]
    [plan] through $\hat f(s,a)$ to choose the actions $a_{t:t+H}$ // model-based planning
    ! [execute] $\red{\text{the first planned action only}}$, observe $s'$ // MPC
    [append] $(s,a,s')$ to $\mathcal D$ // collecting data
---
two loops: the inner re-plans from the measured state at every step and corrects where the next plan starts; the outer refits the model every $n$ steps and corrects the model
:::

::: reveal
::: keypoint
MPC plans a short horizon, applies the first action, measures and plans again; it is Lecture 9's optimal control on a learned model.
The more you re-plan, ==the less perfect each plan needs to be==: short horizons, even a random search over action sequences.
:::
:::

::: note
Source p. 26: the box with its two loop arrows, the blue inner one back to step 3 and the green outer one "every N steps" back to step 2, and the three bullets under the picture, verbatim on the slide's second line. MPC is the whole of model predictive control in one line: optimise a short horizon, apply the first action, measure, optimise again. On the heater the inner plan is the finite-horizon LQR plan on (â, b̂) and the measurement is the true heater's next state. For the board, Lecture 9's plan-twice numbers with this chapter's heater: from x₀ = 3 the plan on x′ = x + u applies u₀ = −1.5 and predicts 1.5, the bending heater lands at 3 − 1.5 − 0.35·(3 − 1.2)² = 0.366; the stale continuation u₁ = −0.75 lands at −0.38 with last-stage cost x₂² + u₁² of 0.71, re-planning from 0.37 with u = −x/2 = −0.18 lands at +0.18 at cost 0.067, a tenth. Ask which state the next plan should start from, the predicted 1.5 or the measured 0.37, before giving the answer. Re-planning corrects the starting state, not the model; the outer loop does that, which is why the source draws two arrows. The lane picture, one slide back, is the same contrast drawn by the source; the rollout-drift demo two slides on is the heater's version of it.
:::

### The plan is a rollout — the staircase
{math: compact}

$$\hat J(a_{t:t+H-1})=\sum_{j=0}^{H-1}\hat r(\hat s_{t+j},a_{t+j}),\qquad \hat s_t=s_t,\quad \hat s_{t+j+1}=\hat f(\hat s_{t+j},a_{t+j})\qquad\red{\scriptstyle\text{the plan's score, whatever the search: } \hat f \text{ composed with its own output}}$$

::: widget plan-pictures {"mode":"staircase","scale":0.75}
The model predicts $k$ steps ahead by feeding on its own outputs; the source's model looks five values back, ours looks one, and the mechanism is the same.
Row by row the blue data boxes are replaced by green predicted ones, until ==the input is made of guesses and almost no data.==
:::

::: reveal
::: keypoint
$\hat x_{t+k}=\hat f(\hat x_{t+k-1},\dots,\hat x_{t+1},\,x_t,\dots;\ u_{t:t+k-1})$: ==the first group is the model's own guesses, the second is data==, and that composition is where the next problem lives.
:::
:::

::: note
Source p. 28 reproduces Nagabandi's Algorithm 1 and equation (4): the model predicts the difference s_{t+1} − s_t rather than the next state, and the planner's rollout composes f̂ with itself, ŝ_{t'+1} = ŝ_{t'} + f̂(ŝ_{t'}, a_{t'}). The inner search, formerly a table on its own slide (2026-11-29): random shooting samples many sequences and keeps the best, which is what that paper uses and what p. 26's third bullet says is enough under MPC; the cross-entropy method samples from a Gaussian, keeps the best few, refits it and repeats; a gradient method differentiates through f̂, or linearises along the plan and solves LQR, which is iLQR, the planner GPS uses in Q3. Source pp. 37–38, the GP-NAR staircase and its equation form, with the bottom line's bracket "R.V.s | Data" copied onto the slide. The source introduces it for a non-linear auto-regressive GP model with an L-step window, five in the source and one for a one-step model; the mechanism is the same for any one-step model: the k-step prediction conditions on its own earlier predictions, and those guesses become random variables once the model carries a spread. The next slide runs it on the heater and the one after bounds it.
:::

### Why Version 3 can plan short — a rollout's error on the heater
::: widget rollout-drift {"seed":17}
A fixed plan rolls the fitted line past the band's edge, and its error climbs two decades because the model is fed its own output.
==The same model's error stays at one step's worth when it is fed the measured state at every step==, and that is all the inner loop of Version 3 changes.
:::

::: note
The widget's own verification is in its header: at the default reach, a plan that sends the model's rollout to |x| ≈ 2.1, the open-loop error at the horizon is more than a hundred times the error from the measured state, a factor the caption does not quote so that the lecturer reads it off the screen. The green curve is not a re-plan: the actions are the same fixed sequence and only the starting state is re-measured, which is the one thing the inner loop of Version 3 changes; it was called "re-planned" until 2026-11-30, and the one-step panel that repeated the cluster slide's picture went the same day. The error from the measured state is the one-step error at the true state: at the noise floor while the truth is inside the band, the size of the bend while it is outside, and back down as soon as it returns; it never compounds. The slider sets how far the plan goes: a plan that stays inside the band leaves both errors at the fit's floor, the open-loop one compounding the fit's 0.2 % error in â linearly, as the next slide's ρ = 1 case says; the further past the band's edge the plan goes, the more decades the open-loop error climbs. This is the mechanism behind p. 26's "can use shorter horizons": the model is trustworthy for a few compositions and not for many.
:::

### Why the error grows — count the propagation
{math: compact}

Let the one-step model error be at most $\epsilon$ and the true dynamics amplify a state difference by at most $\rho$ per step, open loop.\
For the same actions and $e_0=0$:

$$\begin{aligned}
e_{t+1}&\le \rho\,e_t+\epsilon &&\red{\scriptstyle\text{last error amplified, plus a fresh one}}\\
\step{1}{}&\step{1}{\;\Longrightarrow\quad e_H\le\epsilon\sum_{j=0}^{H-1}\rho^j=\epsilon\,\frac{\rho^H-1}{\rho-1}} &&\step{1}{\red{\scriptstyle\text{unroll: geometric in } \rho}}
\end{aligned}$$

::: reveal
::: keypoint
With $\rho>1$ the bound grows geometrically; with $\rho=1$ linearly, $e_H\le H\epsilon$; with $\rho<1$ it stays bounded.
==On the heater $\rho=1$ inside the band; the bend outside, where $\epsilon$ stops being small, drove the previous slide's error up.==
:::
:::

::: note
For ε = 0.1: ρ = 1 gives 0.1, 0.3, 0.5 after 1, 3, 5 steps; ρ = 2 gives 0.1, 0.7, 3.1. ρ is the same closed-loop factor the Way 1 heater slide uses. The bound assumes the error and the amplification limits hold along the rollout, which they stop doing once the state leaves the data, so the real drift of the previous slide is worse than the bound. The heater has ρ = 1 under the plan's closed loop only if the gain is right, and the open-loop rollout of the previous slide has no gain at all.
:::

## Q2 — trust the model's guess
{short: Q2, num: Question 2}

::: qstrip 2
:::

Version 3 re-plans from the measured state, but each plan is only as good as the model's guess.\
How far should the planner trust it?

### The flaw that is left — the plan acts on the model's mean
{math: compact}

::: lede
Version 3 trusts the model's one answer, and has no reason to doubt it where the model has never seen data.
:::

$$\begin{aligned}
&\mathrlap{\scriptstyle\text{the error of predicting the next state, split in two as Lecture 0 did; the second part is what the next slide estimates}}\\[1pt]
&\mathrlap{\scriptstyle X=(s,a)\ \text{the input};\quad Y=s'\ \text{the next state};\quad f(X)=\E[Y\mid X]\ \text{the truth, the mean next state};\quad \hat f(X)\ \text{the fitted model};\quad \E\ \text{over the data } (X,Y)}\\[5pt]
\E\lVert Y-\hat f(X)\rVert^2&=\E\big\lVert (Y-f(X))+(f(X)-\hat f(X))\big\rVert^2 &&\red{\scriptstyle\text{add and subtract the truth } f(X)}\\
\step{1}{}&\step{1}{=\E\lVert Y-f(X)\rVert^2+2\,\E\big\langle Y-f(X),\,f(X)-\hat f(X)\big\rangle+\E\lVert f(X)-\hat f(X)\rVert^2} &&\step{1}{\red{\scriptstyle\text{expand the square}}}\\
\step{2}{}&\step{2}{\phantom{=}\ \text{write } \varepsilon=Y-f(X)\text{, the noise, and } \delta=f(X)-\hat f(X)\text{, the model's miss:}} &&\step{2}{\red{\scriptstyle\text{two differences, named}}}\\
\step{2}{}&\step{2}{=\E\lVert\varepsilon\rVert^2+2\,\E\langle\varepsilon,\delta\rangle+\E\lVert\delta\rVert^2} &&\step{2}{\red{\scriptstyle\text{the same line, shorter}}}\\
\step{3}{}&\step{3}{\phantom{=}\ \text{the cross term: }\ \E\langle\varepsilon,\delta\rangle=\E\big[\langle \E[\varepsilon\mid X],\,\delta\rangle\big]=0} &&\step{3}{\red{\scriptstyle\text{condition on } X\text{: } \delta \text{ is fixed, } \E[\varepsilon\mid X]=0}}\\
\step{4}{}&\step{4}{=\E\lVert\varepsilon\rVert^2+\E\lVert\delta\rVert^2=\sigma_s^2+\sigma_m^2} &&\step{4}{\red{\scriptstyle\text{the system's noise; the model's miss}}}
\end{aligned}$$

::: reveal
::: keypoint
$\sigma_s^2$ is the world's noise, aleatoric; $\sigma_m^2$ is the model's ignorance, epistemic, ==large exactly where the data is sparse.==
As written it needs the truth; the next slide estimates it from a posterior, and a planner that sees it stops walking out of the cluster.
:::
:::

::: note
Source p. 30 (the issue in Version 3: "only take actions that are believed to give high reward in expectation; this avoids exploring the world; we need to take into account the model uncertainty") and p. 31, the decomposition verbatim, with its figure of a shaded manifold and a red ellipse "model uncertainty is high due to the lack of training data". The decomposition assumes f(X) = E[Y|X] and zero-mean conditional noise on the evaluation data. Walk the presses in the textbook order, every symbol in full until the moment it is abbreviated: the first line only inserts and removes f(X), so nothing changes; the second expands the square of a sum into three terms, still in Y, f and f̂; the third press names the two differences that keep recurring, ε = Y − f(X) the world rolling its dice and δ = f(X) − f̂(X) the model being wrong, and rewrites the same three terms in those letters; the fourth is the one step students miss, the cross term goes to zero by the tower rule, condition on X, δ is a fixed number given X and comes out of the inner expectation, and what is left, E[ε | X], is zero because f is the conditional mean; the fifth drops it and names the two terms. The two letters are the slide's own and appear nowhere else in the chapter. This is Lecture 0's aleatoric and epistemic split and Lecture 2's predictive variance, arriving in dynamics.
:::

### $\sigma_m$ without the truth — the disagreement of $E$ models trained on resamples
{math: compact}

::: lede
The last slide's $\sigma_m$ needs the truth $f(X)$, which we do not have.
Train $E$ models on resamples of the same data and let their spread stand in for it.
:::

$$\begin{aligned}
&\mathrlap{\scriptstyle\text{the model's miss } \sigma_m^2 \text{ of the last slide, estimated without the truth; PETS reads it on the next two slides}}\\[1pt]
&\mathrlap{\scriptstyle\mathcal D\ \text{the transitions } (s,a,s');\quad E\ \text{the number of models};\quad \phi_i\ \text{the parameters of model } i\text{, fitted on a bootstrap resample of } \mathcal D}\\[1pt]
&\mathrlap{\scriptstyle\hat f_{\phi_i}(s,a)\ \text{model } i\text{'s prediction of the next state } s';\quad \bar f(s,a)\ \text{the average of the } E \text{ predictions}}\\[5pt]
\bar f(s,a)&=\tfrac1E\textstyle\sum_{i=1}^{E}\hat f_{\phi_i}(s,a) &&\red{\scriptstyle\text{the ensemble's prediction: the members' average}}\\
\step{1}{}&\step{1}{\sigma_m^2(s,a)\approx\tfrac1E\textstyle\sum_{i=1}^{E}\big\lVert \hat f_{\phi_i}(s,a)-\bar f(s,a)\big\rVert^2} &&\step{1}{\red{\scriptstyle\text{the model's miss, estimated as the members' spread}}}\\
\step{2}{}&\step{2}{p(\phi\mid\mathcal D)\approx\tfrac1E\textstyle\sum_{i=1}^{E}\delta_{\phi_i}(\phi)} &&\step{2}{\red{\scriptstyle\text{why it is a belief: the } E \text{ fits as } E \text{ point masses of Lecture 2's posterior}}}
\end{aligned}$$

::: reveal
::: keypoint
Where the data is, the $E$ models agree and $\sigma_m$ is small; where it is not, they disagree and $\sigma_m$ is large.
==$\sigma_m(s,a)$ tells the planner where the model does not know, without the truth.==
:::
:::

::: note
The message in one sentence: the planner needs σ_m(s,a), the previous slide defined it with the truth, and an ensemble's disagreement estimates it from the data alone. The bootstrap resample is Lecture 2's, not Lecture 8's bootstrapping of a value target; say so if a student asks. Two other ways carry a belief, both met earlier and now in this note rather than on the slide: Lecture 4's Gaussian process, whose σ_m comes with every prediction (PILCO in Q3 uses it), and a Bayesian network with a distribution on its weights. This is Lecture 5's ensemble alarm on a dynamics model. Source pp. 32–36, formerly three ways on one slide, cut to the one PETS uses (2026-11-29): Bayes by Backprop (Blundell et al., 2015; w^MLE, w^MAP, the full Bayesian prediction P(ŷ|x̂) = E_{P(w|D)}[P(ŷ|x̂,w)]), the ensemble as a sum of deltas trained on bootstrap resamples (p. 33, with three networks fanning into p(s_{t+1}|s_t,a_t)), and the GP non-linear auto-regressive model (pp. 34–36) with its three reasons for a GP, each mapped to a requirement: non-parametric for a non-linear transition, Bayesian for a non-stationary one, probabilistic for robust decisions; its window L of past states and controls is the staircase's. The GP page's right panel is Lecture 4's gp-posterior picture verbatim, now a dynamics model; PILCO in Q3 is where the course uses it, and the slide there defines it. The GP is a posterior over functions, not a model of changing dynamics by itself: tracking a drift needs forgetting or a time input, which the source's "update with the most recent data" implies.
:::

### The fan — an uncertain input through the model, drawn
{math: compact}

$$p\big(f(x)\mid\mu_x,\Sigma_x\big)=\int p\big(f(x)\mid x,\mathcal D\big)\,p(x)\,dx\;\approx\;\frac1M\sum_{m=1}^{M}p\big(f(x^{(m)})\mid x^{(m)},\mathcal D\big)\qquad\red{\scriptstyle x^{(m)}\sim\mathcal N(\mu_x,\Sigma_x)\text{: Monte Carlo over the input, Lecture 3}}$$

::: widget plan-pictures {"mode":"fan","scale":0.85}
Eight fitted models roll the heater on from the last measured point, and the green slices show their spread at three horizons.
==The truth leaves the fan: every model is a straight line, so none of them can bend.==
:::

::: reveal
::: keypoint
A non-linear model loses the spread when it is fed only the mean, $\E[f(X)]\neq f(\E[X])$, so roll many trajectories instead.
==A planner that reads the fan knows how far to trust a plan, Version 3+.==
:::
:::

::: note
Source pp. 39–41, formerly two slides (2026-11-29): the integral, the GP predictive mean and variance written out, "because the integral is intractable, we perform numerical approximation by using simple Monte-Carlo", then the loop for i = 1..NumSim rolling the whole chain and computing the mean trajectory and its standard deviations; then p. 41's picture, the solid observed trajectory with dots, the dashed predicted trajectories spreading with the horizon and the green density slices at three future times. Two spreads compound in the fan: the state carried in from the last step, and which member predicts the next. PILCO (Q3) does the same integral by exact moment matching instead of sampling; PETS (next slide) does it by particles, one model sampled per particle per step. A two-point example for the board: X = ±1 with equal probability and f(x) = x², E[f(X)] = 1 while f(E[X]) = 0. The widget's ensemble is eight least-squares fits on bootstrap resamples of sixty transitions in the band; its header records the spread at steps 2 and 8 of the rollout. The truth bends away because the heater leaves the band where the base policy explored, which is the same fact as the rollout-drift slide, now with the model's own estimate of its ignorance drawn.
:::

### Version 3+ — PETS plans against the spread
{sub: Chua, Calandra, McAllister and Levine, "Deep Reinforcement Learning in a Handful of Trials using Probabilistic Dynamics Models" · NeurIPS 2018}

::: paper
- Why it is here | Version 3, with the model's doubt inside the plan.
- What it is | Version 3's loop, with the plan scored by many sampled futures from an ensemble instead of by one model's mean.
- Why it matters | Four control tasks in under a hundred trials, far fewer than PPO, SAC and DDPG need.
:::

::: widget plan-pictures {"mode":"pets","scale":0.8}
The five boxes are what the planner does at one time step; press through them, and the loop closes on the measured state.
:::

::: reveal
::: keypoint
Boxes 1, 3, 4 and 5 are Version 3; ==box 2 is the new one: a candidate is scored by the whole ensemble, so a plan one member flatters loses.==
:::
:::

::: note
What breaks: Version 3 scores a plan on one model's mean, which is confident exactly where it has no data. The change: score the plan on many sampled futures from an ensemble, so that a plan good under one model and bad under the rest loses. Rewritten 2026-11-30 after the professor could not read the formula slide (no notation, no procedure): the flow picture now comes first, the formula follows on its own slide with every symbol named, and the box is the practitioner's steps with the paper's numbers. Walk the picture as a user of the method: at time t you hold the measured state and E fitted networks; box 1 draws N = 500 candidate sequences of H = 30 actions from a Gaussian; box 2 scores one candidate by P = 20 particles, each of which at every step asks a member drawn at random, and averages their return sums; box 3 keeps the best 10 per cent, refits the Gaussian to them and repeats boxes 1–2 five times; box 4 applies the first action of the best sequence to the real system; box 5 reads the next state, stores the transition and, once per episode, refits the E networks on bootstrap resamples of D. The picture's numbers are illustrative; the ensemble has three members there for colour, five in the paper.
:::

### What the score is — the formula of box 2, symbol by symbol
{math: compact}

$$\hat J(a_{t:t+H})=\frac1P\sum_{p=1}^{P}\sum_{j=0}^{H-1}r\big(\hat s^{(p)}_{t+j},a_{t+j}\big),\qquad \hat s^{(p)}_{t+j+1}\sim p\big(\cdot\mid\hat s^{(p)}_{t+j},a_{t+j},\red{\phi_{i(p,j)}}\big)\qquad\red{\scriptstyle\text{the score of one candidate, box 2 of the flow}}$$

::: table center
| symbol | what it is | in the picture |
|---|---|---|
| $a_{t:t+H}$ | one candidate: $H$ actions, $a_t,\dots,a_{t+H-1}$ | one row of arrows in box 1 |
| $\phi_1,\dots,\phi_E$ | the $E$ fitted networks, each a model $p(s'\mid s,a,\phi_i)$ | the colours |
| $p=1,\dots,P$; $\hat s^{(p)}_{t+j}$ | the particles, $P$ imagined futures from the measured $s_t$; where particle $p$ is after $j$ model steps | the coloured paths; a dot on one |
| $i(p,j)$ | the member drawn at random for particle $p$ at step $j$ | the colour of one segment |
| $\sum_j r(\cdot)$, then $\frac1P\sum_p$ | each particle's return, then the average: the candidate's score | $R^{(p)}$, then $\hat J$ |
:::

::: reveal
::: keypoint
Right half first: a particle moves one step by asking one member, ==drawn afresh at every step==; left half: a candidate's score is the mean return over its particles, the fan averaged.
:::
:::

::: note
The second formula is one model step of one particle: given where the particle is and the candidate's action for that step, draw the next state from the member i(p, j), which is itself drawn uniformly from 1..E for that particle and that step; each member is a probabilistic network, so the draw carries σ_s as well. The first formula sums the rewards along each particle's path and averages over particles. Compare Version 3's score, the staircase slide's Ĵ: one rollout through one model, no average. PETS's scoring is the fan slide's Monte Carlo over the uncertain input, with the member drawn per step as a second source of spread.
:::

### Algorithm — PETS as the practitioner runs it, with the paper's numbers
::: algorithm PETS, probabilistic ensembles with trajectory sampling | you have: a system you can act on; you want: an action at every step
[run] a random policy for one episode, store every $(s,a,s')$ in $\mathcal D$ // the first data
[repeat] for each episode
  [fit] $E=5$ networks, each on its own bootstrap resample of $\mathcal D$, each predicting a mean and a variance of $s'$ // box 5's refit: disagreement is $\sigma_m$, each variance $\sigma_s$
  [repeat] at each time step $t$, from the measured $s_t$
    [propose] $N=500$ action sequences of length $H=30$ from a Gaussian over sequences // box 1
    ! [score] each sequence by $P=20$ particles from $s_t$, each particle $\red{\text{asking a member drawn afresh at every step}}$; score = mean return // box 2, the formula
    [keep] the best $50$, refit the Gaussian to them, and go back to propose, five rounds in all // box 3, CEM
    [execute] the first action of the best sequence; observe $s_{t+1}$; append $(s_t,a_t,s_{t+1})$ to $\mathcal D$ // boxes 4 and 5
---
boxes 1, 3 and 4 are any MPC; the lit line is the whole of PETS: the plan is judged by all $E$ models at once, not by the one that flatters it
:::

::: note
The numbers are the paper's defaults for its MuJoCo tasks (Chua et al., 2018, Appendix): B = 5 bootstrap networks, P = 20 particles, CEM with 500 candidates, 50 elites and 5 iterations, horizons 25 to 30. Cartpole uses a shorter horizon. Say the loop in a sentence before reading the box: once per episode we refit five models; once per time step we search for a plan, score it on all five models by particles, apply its first action and measure. The two clocks are the two repeat lines. The search over sequences is what Version 3's plan line always was; what PETS changes is only how a sequence is scored, the lit line. The earlier box, kept here for the record, read: run a base policy and collect D; repeat: fit E models, each on a bootstrap resample; repeat at each step: plan by CEM over a_{t:t+H}, each sequence scored by P particles that re-sample a member at every step; execute the first action, observe, append. Source pp. 42–43: Figure 1's caption, "a probabilistic ensemble whose disagreement far from data captures epistemic uncertainty, each member a probabilistic network capturing aleatoric uncertainty; trajectory sampling re-samples each particle per step to horizon T; planning by MPC". The learning curves: cartpole in 3000 steps, 7-DOF pusher and reacher, half-cheetah in 400 000, "for all tasks, our algorithm learns in under 100K time steps or 100 trials", with PPO, SAC and DDPG at convergence as dashed lines reached in a small fraction of their samples. One time step is 0.01 s. Version 3+ ends the repairs of the plan, Q1's and Q2's; the next slide stacks the four versions. The source's Version 4 (pp. 44–49), the same loop over images, is taught in Q4, where the loss it is fitted on is the question; nothing in Q3 needs it.
:::

### Four versions, one line changed each
::: widget mdp-pictures {"mode":"ladder","start":0,"upto":3,"plates":[{"title":"Version 1","line":"collect D under π₀; fit the model; then:","formula":"\\text{plan } u_{0:H} \\text{ through } f_φ,\\ \\red{\\text{execute all of it}}","note":"the plan goes where the data is not","loop":"once"},{"title":"Version 2","line":"collect, fit, plan, execute, and:","formula":"\\red{\\text{append } (s,a,s') \\text{ to } D} \\text{ and refit}","note":"the training distribution follows the plan","loop":"refit each round"},{"title":"Version 3, MPC","line":"at every step t:","formula":"\\text{plan } u_{t:t+H} \\text{ through } f_φ,\\ \\red{\\text{execute } u_t \\text{ only}},\\ \\text{measure}","note":"re-planning helps with model errors","loop":"every step; refit every n"},{"title":"Version 3+, PETS","line":"at every step t, with an ensemble:","formula":"\\text{plan against } \\red{\\{f_{φ_i}\\}_{i=1}^E} \\text{ by particles},\\ \\text{execute } u_t","note":"the fan inside the search","loop":"every step"}]}
Each plate fixes what the one above it broke: ==the plan left the data, the mistake went uncorrected, the mean was trusted.==
Every version still plans at every step, ==a search at deployment==, and the map's right column had a second consumer.
:::

::: note
The summary of Q1 and Q2 in the Ch 7 form: one loop, the changed line red, the loop label the scope. The compounding rollout is not a seam between plates: it is why Version 3 can afford a short horizon and why Version 3+ needs the fan, and it returns in Q3 as the reason imagined rollouts stay short. The source's Version 4 (pp. 44–49) is not a fifth plate: it changes the input from the state to an image, not the loop, and nothing in Q3 needs it, so it opens the latent half of Q4, where its loss, reconstruction, is the question. The Closing's ladder adds two plates under these four.
:::

### Check — what re-planning buys

::: quiz Version 3 executes only the first action of each plan and re-plans from the measured state.<br>Which error does this correct, and which does it leave?
- The model's parameters $(\hat a,\hat b)$ at each step; it leaves the plan's starting state as predicted
- =The plan's starting state at each step; it leaves the model's error until the outer loop refits
- Both the starting state and the model at each step; it leaves nothing for the outer loop to do
- Neither, since the actions are the same either way; it leaves the horizon as the only dial
MPC reads the true state at every step, so the next plan begins from where the system actually is, not where the model said it would be. The model itself is unchanged until the outer loop refits it, which is why the source draws two arrows. Re-planning also shortens the horizon over which the model is trusted, which is the real reason it tolerates a poor model: each plan is only ever followed for one step.
:::

### Check — why imagined rollouts stay short

::: quiz Why can a long rollout of a learned model become unreliable?
- =One-step error compounds, and the rollout leaves the data
- Longer rollouts are too expensive to compute
- The discount $\gamma^H$ makes distant steps irrelevant anyway
- The dataset $\mathcal D$ cannot hold long trajectories
A model accurate to within ε per step is not accurate to within ε over fifty steps: the staircase replaces data with the model's own predictions, and the fan widens. Short rollouts branched from real states keep the model working where it is trustworthy, which is Q3's third way. Q2 leaves one problem open: a search at every step is a search at deployment, and the map's right column had a second consumer.
:::

## Q3 — learn a policy from the model
{short: Q3, num: Question 3}

::: qstrip 3
:::

A plan at every step is a search at every step, forever.\
Can the model teach a policy instead, and what does each way of teaching break?

### The second consumer — model to policy
::: widget model-use-ladder {"lit":["two-policy"],"tag":"Q3"}
Row 2's other arrow hands the fitted model to a policy learner instead of a planner.
:::

::: reveal
::: keypoint
At deployment the policy is one forward pass; ==the model stays at home.==
:::
:::

### Three ways from a learned model to a policy
::: lede
In the source's order; Lecture 10's Routes were two proofs of one theorem, today's Ways are three uses of one model.
:::

::: flow
- **Backpropagate through the model** | Lecture 10's chain rule through the action, continued through $\hat f$
- **Imitate optimal control** | Lecture 9's planner teaches Lecture 10's policy
- **Use data simulated by the model** | $\hat f$ supplies transitions to Lectures 8 and 10's learners, untouched
:::

::: reveal
::: keypoint
Each way's flaw motivates the next, which is how the source orders them.
==Way 1 is simple but unstable, Way 2 needs a planner inside the model, and Way 3 is simple but less sample-efficient.==
:::
:::

::: note
Source p. 60: "ways to learn a policy using the learned dynamic model", the three ways with their papers (PILCO; GPS under unknown dynamics, visuomotor policies, PLATO; continuous Q-learning with model-based acceleration). The ladder is pp. 58–59 with row 2's model-to-policy arrow lit. The ancestry on the slide is this course's: the three ways map onto Lecture 9's Pontryagin view, Lecture 9 teaching Lecture 10, and Lecture 7 feeding Lecture 8. Each way is introduced below by its failure, which is how the source orders them (p. 110's summary: "simple but potentially unstable"; "an effective planning method should be used"; "simple but not as sample-efficient").
:::

### Way 1 — the model is differentiable, so differentiate through it
::: widget route-pictures {"mode":"chain"}
The policy and the model are composed along the horizon; press once and ==the red backprop arrows run back through every edge, the model included.==
Press again and the model's trajectory drifts from the true one; the arrows run along the wrong curve.
:::

::: reveal
::: keypoint
Way 1 is Lecture 10's deterministic gradient with one change.
==Lecture 10 let the critic absorb everything after the action; here $\hat f$ is differentiated instead==, and the gradient of the return is one long chain rule.
:::
:::

::: note
Source p. 61: the chain a_t = π_θ(s_t) → s_{t+1} = f(s_t,a_t) → a_{t+1} → … with r(s_t,a_t) above each state and red "Backprop" arrows on every edge, and the four-step box under it (collect under π_0; fit f; backpropagate through f into the policy; run π_θ and append). Page 69 adds the drifting dashed trajectory. Lecture 9's shooting method differentiated the final residual through the whole trajectory; here the return is differentiated through it with θ as the unknowns. Lecture 10's actor followed ∇_aQ and the critic stood in for the future; the literature calls the gradient through the dynamics the pathwise or reparameterised gradient, which p. 97 contrasts with the score-function one; the Way 3 slide quotes it.
:::

### The gradient of the return through the model — one chain rule, one line per press
{math: compact}

::: lede
Way 1's objective is the return of one rollout imagined in the fitted model.
$\theta$ enters it only through the actions and states that rollout produces.
:::

$$\begin{aligned}
&\mathrlap{\scriptstyle s_0\ \text{the measured start};\quad \pi_\theta(s)\ \text{the policy, parameters } \theta;\quad \hat f(s,a)\ \text{the fitted model};\quad r(s,a)\ \text{the reward};\quad H\ \text{the horizon}}\\[1pt]
&\mathrlap{\scriptstyle D_\theta x\ \text{the total derivative: how } x \text{ moves when } \theta \text{ moves, along every path from } \theta \text{ to } x;\quad \partial_\theta,\ \partial_s\ \text{partial derivatives, the other argument held}}\\[1pt]
&\mathrlap{\scriptstyle \hat f_s,\ \hat f_a\ \text{the model's partial derivatives in } s \text{ and } a\text{, its Jacobians};\quad r_s,\ r_a\ \text{the reward's}}\\[5pt]
J(\theta)&=\textstyle\sum_{t=0}^{H-1} r(s_t,a_t),\qquad a_t=\pi_\theta(s_t),\quad s_{t+1}=\hat f(s_t,a_t) &&\red{\scriptstyle\text{the objective: the return of one rollout imagined in } \hat f}\\
\step{1}{}&\step{1}{\nabla_\theta J=\textstyle\sum_{t}\big(r_s\,D_\theta s_t+r_a\,D_\theta a_t\big)} &&\step{1}{\red{\scriptstyle\text{chain rule on the sum: a reward moves with its state and action}}}\\
\step{2}{}&\step{2}{D_\theta a_t=\partial_\theta\pi_\theta(s_t)+\partial_s\pi_\theta(s_t)\,D_\theta s_t} &&\step{2}{\red{\scriptstyle\text{the action: } \theta \text{ acts directly, and through the state}}}\\
\step{3}{}&\step{3}{D_\theta s_{t+1}=\hat f_s\,D_\theta s_t+\hat f_a\,D_\theta a_t,\qquad D_\theta s_0=0} &&\step{3}{\red{\scriptstyle\text{the next state: through the model's Jacobians; } s_0 \text{ does not depend on } \theta}}\\
\step{4}{}&\step{4}{D_\theta s_0=0\ \Rightarrow\ D_\theta a_0=\partial_\theta\pi_\theta(s_0)\ \Rightarrow\ D_\theta s_1=\hat f_a\,\partial_\theta\pi_\theta(s_0)\ \Rightarrow\ \cdots} &&\step{4}{\red{\scriptstyle\text{run the two lines forward: the pathwise gradient}}}
\end{aligned}$$

::: reveal
::: keypoint
$\nabla_\theta J$ is one chain rule through every policy step and every model step of the imagined rollout.
==The only new factors are the model's Jacobians $\hat f_s$ and $\hat f_a$: that is what differentiating through the model means.==
:::
:::

::: note
Say the objective first: pick a start, let the policy and the fitted model take turns for H steps, add the rewards; J(θ) is that sum, and it is a function of θ because every action came from π_θ and every state after s_0 came from an action. D_θ is the total derivative, the thing that moves when θ moves; ∂ is a partial, one argument at a time. Press 1 differentiates the sum; press 2 says the action depends on θ twice, directly and through its state; press 3 says the next state depends on θ only through the model's two inputs, which is where f̂_s and f̂_a enter and where the fit's quality matters; press 4 runs the recursion forward from D_θ s_0 = 0 so the student sees it is computable, one matrix product per step. This is Lecture 10's actor chain continued through the dynamics; the literature calls it the pathwise or reparameterised gradient, and the source writes it on p. 97 as a product of ds_{t'}/da_{t'−1} · da_{t'−1}/ds_{t'−1} factors. Discounting multiplies each term by γ^t. On the heater (the Way 1 heater slide) the product of Jacobians is a power of one number.
:::

### Algorithm — backpropagate the model into the policy
::: lede
Way 1's box is Lecture 10's actor loop with one line changed.
The lit line's gradient is taken through $\hat f$ instead of through a critic.
:::

::: algorithm Backpropagate the model into the policy | input a base policy $\pi_0$, a policy class $\pi_\theta$; output $\theta$
[run] $\pi_0$ to collect $\mathcal D=\{(s,a,s')_i\}$
[repeat]
  [fit] $\hat f(s,a)$ to minimise $\sum_i\lVert\hat f(s_i,a_i)-s'_i\rVert^2$
  ! [learn] $\theta\leftarrow\theta+\alpha\,\nabla_\theta J$, the gradient $\red{\text{through } \hat f}$ along imagined rollouts // the last slide's chain rule
  [run] $\pi_\theta$, appending the visited $(s,a,s')$ to $\mathcal D$
---
the source's box; the lit line is the only one Lecture 10 could not write
:::

::: note
Source p. 61's four-step box. Walk it as Version 2's loop with the plan replaced by a policy update: collect under a base policy, fit, improve θ by the pathwise gradient along rollouts imagined in f̂ from real starts, then run the new policy and append what it visits so the model is refitted where the policy now goes. The next slides say what goes wrong: PILCO carries the model's uncertainty along the same chain, and the model-bias slide shows three models through nine points.
:::

### Model bias — three models through nine points, and one band
{sub: Deisenroth and Rasmussen, "PILCO: A Model-Based and Data-Efficient Approach to Policy Search" · ICML 2011}

::: paper
- Why it is here | Way 1 inherits Q2's problem: the point estimate it differentiates is one fit among many.
- What it is | A GP dynamics model, the cost taken in expectation over it, and the policy gradient of that expectation, analytically.
- Why it matters | This paper's Figure 1 is the course's picture of model bias; PILCO plans with its band.
:::

::: widget route-pictures {"mode":"bias"}
Three different models pass through the same nine transitions and disagree everywhere else; one probabilistic model draws that disagreement as a band.
==A point estimate is one of the many fits, and Way 1 differentiates whichever it got; PILCO carries the band and lets the cost pay for it.==
:::

::: note
Source pp. 62–68, formerly two slides (2026-11-30): the PILCO card with its objective and the model-bias figure. The objective is J^π(θ) = Σ_{t=0}^{T} E_{x_t}[c(x_t)] with p(x_t) ≈ N(μ_t, Σ_t) by moment matching through p(f | D): the GP's mean and covariance are pushed through each step exactly, where the fan of Q2 sampled; with a cost that rises away from the goal, a wider p(x_t) is charged more, so a policy that leans on the model's guesses pays for them. The model-bias figure is PILCO's Figure 1 (p. 63): "model-based methods inherently assume that the learned dynamics model sufficiently accurately resembles the real environment; model bias is especially an issue when only a few samples and no informative prior knowledge about the task are available". The model (p. 65) is a GP with input (x_{t−1}, u_{t−1}) and target the difference Δ_t = x_t − x_{t−1}; long-term prediction (p. 66) maps an uncertain input through the GP by exact moment matching, μ_t = μ_{t−1} + μ_Δ, Σ_t = Σ_{t−1} + Σ_Δ + the two cross-covariances; policy improvement (p. 67) is the full chain rule of dE_t/dθ with CG or L-BFGS. Numbers (p. 68): cart-pole from 17.5 s of interaction, at most ten trials in R^4; cart-double-pole 20 to 30 trials in R^6; unicycle about 20 trials in R^12 with 28 policy parameters; Figure 5's log-scale bar chart against eight methods from 1999 to 2010. The GP band is the σ_m of Q2, carried through the horizon analytically rather than by particles. Say in one breath that this closes Q2 for Way 1 and does not touch Way 1's own failure, which the heater shows next.
:::

### Way 1 on the heater — the gradient through the fitted model
::: widget heater-model {"mode":"backprop"}
The chart draws the cost of the gain $k$ (Lecture 9's $K$) under the fitted heater over a horizon $T$, with the size of its gradient against $T$.
Under $u=-kx$ the model steps $x_{t+1}=\rho x_t$ with $\rho=\hat a-\hat bk$; the gradient stays bounded while $\rho$ is inside $(-1,1)$ and ==grows geometrically with the horizon outside it.==
:::

::: reveal
::: keypoint
The product of Jacobians is $\rho^t$ on the heater: a geometric series that explodes exactly where the policy is bad.
==The gradient is largest where it is least trustworthy==, because an unstable loop has left the data, and that is what makes shooting through a policy hard.
:::
:::

::: note
The widget fixes the fitted model at (â, b̂) = (1.02, 0.95) and computes dJ/dk by the recursion of the previous slide; its header records the closed form it agrees with. The window of stable gains is (â − 1)/b̂ < k < (â + 1)/b̂, about 0.02 to 2.1. The left panel is drawn at T = 20; the right panel shows every T at once, with the unstable reference k = −0.2 drawn heavy so that the explosion is on screen before the slider moves. Drag k below 0.02 or past 2.13 and the blue curve joins the red one, a decade per doubling of T. The T slider and the second derivative cell went on 2026-11-30.
:::

### What goes wrong with Way 1
::: cols
::: col.red Parameter sensitivity
The same trouble as shooting methods in Lecture 9: a small change in $\theta$ early moves every later state.\
And there is ==no second-order LQR-like method==: LQR sweeps stage by stage because each stage's control is free, and $\theta$ ties every stage together.
:::
::: col Vanishing and exploding gradients
The same trouble as training a long recurrent network.\
Unlike a recurrent network built to carry gradients, an LSTM, ==we cannot choose a convenient dynamics==; the dynamics are chosen by nature.
:::
:::

::: reveal
::: keypoint
Way 1 is simple and potentially unstable.
==The trajectory optimiser of Lecture 9 has dynamic programming and the policy does not; so let the optimiser do the hard part and the policy copy it.==
:::
:::

::: note
Source p. 69, verbatim in its two headings and four sub-points; p. 110's summary word for the route is "simple but potentially unstable". The keypoint's second line is the source's own motivation for Way 2 on p. 74 ("overcomes optimisation challenges of backpropagating into the policy directly"). The heater slide showed the sensitivity: the gradient is a geometric series in the closed-loop factor.
:::

### Way 2 — one constraint added to Lecture 9's problem
::: widget route-pictures {"mode":"stages"}
Two curves appear because two different rules choose the actions: the planner picks each $u_t$ freely, a policy computes $u_t=\pi_\theta(x_t)$ from the state.
==Way 2 adds the constraint $u_t=\pi_\theta(x_t)$: the planner may only use a trajectory the policy can reproduce, and the policy is trained to copy it.==
:::

::: reveal
::: keypoint
Way 2 is Way 1 with one change: ==the policy leaves the gradient and becomes a constraint.==
The planner does the hard part on the model and the policy copies it; planning works well, supervised learning works well, so their combination does.
:::
:::

::: note
Source pp. 70–72, the three-stage build-up: min over u and x of Σc subject to x = f(x,u); then u_t = π_θ(x_t) added, with θ among the minimisers (one grey curve); then written over τ and θ (the same curve in red). The source's first picture is collocation's: the dashed states the optimiser chose against the grey motion the dynamics give them, a gap the dynamics constraint closes. Lecture 9 taught shooting only, so here the gap is the planner's trajectory against the policy's, which is the constraint this slide adds; the dynamics hold along both curves. Presses (2026-11-30, after the professor asked why there are two trajectories): press 0 shows the planner's dashed trajectory alone, Lecture 9's problem with no policy in it; press 1 adds the grey curve a policy would trace from the same start, the red gap between them, and the green constraint; press 2 shows the one trajectory the constraint leaves, red, written as τ. Say it in one breath: two curves because two rules choose the actions; one constraint makes them one curve. The keypoint is p. 74's "why use imitation learning", nearly verbatim. The input-remapping trick from the same page, extra information at training time to learn a policy from raw observations, returns on the PLATO slide.
:::

### Three rows, three lectures
::: widget route-pictures {"mode":"rows"}
Lecture 1 optimised a cost; Lecture 9 added the dynamics as a constraint.
==Add one more constraint, that the action is what a policy would output, and this is Lecture 11.==
:::

::: reveal
::: keypoint
The middle row constrains the trajectory to be physical; the bottom row constrains it to be ==reproducible by a policy.==
Everything in guided policy search follows from that one extra line.
:::
:::

::: note
Source p. 74, the three-row table with its two constraint columns headed "constraint imposed by the learned dynamics model" and "constraint imposed by the planned (optimised) action". The source's row labels are Optimisation, Dynamic optimisation (optimal control), Dynamic optimisation with imitation learning; the lecture numbers are this course's reading of them.
:::

### How to solve a constrained program — Lecture 1's duality, as an algorithm
{math: compact}

Lecture 1's Lagrangian, iterated, and the one fact that makes the dual step cheap:

$$\begin{aligned}
\min_x f(x)\ \text{s.t.}\ C(x)=0,\qquad \mathcal L(x,\lambda)&=f(x)+\lambda\,C(x) &&\red{\scriptstyle\text{the Lagrangian}}\\
\step{1}{}&\step{1}{x^*(\lambda)=\argmin_x\mathcal L(x,\lambda),\qquad g(\lambda)=\mathcal L\big(x^*(\lambda),\lambda\big)} &&\step{1}{\red{\scriptstyle\text{the dual: minimise over } x \text{ first}}}\\
\step{2}{}&\step{2}{\frac{dg}{d\lambda}=\underbrace{\frac{d\mathcal L}{dx^*}\frac{dx^*}{d\lambda}}_{=\,0}+\frac{\partial\mathcal L}{\partial\lambda}} &&\step{2}{\red{\scriptstyle\text{the first term vanishes at the argmin}}}\\
\step{3}{}&\step{3}{\lambda\leftarrow\lambda+\alpha\,\frac{\partial\mathcal L}{\partial\lambda}\Big|_{x^*(\lambda)}=\lambda+\alpha\,C\big(x^*(\lambda)\big)} &&\step{3}{\red{\scriptstyle\text{ascend the dual, no derivative through the inner solve}}}
\end{aligned}$$

::: reveal
::: keypoint
The term marked zero is the envelope argument: ==the inner optimum's own movement does not change the dual's slope.==
Q4 will differentiate through an $\argmin$ for real; here the point is that the dual step never has to.
:::
:::

::: note
Source p. 75, the professor's own recap of dual gradient descent before GPS, with the first term crossed out: 1. find x* = argmin_x L(x,λ); 2. compute dg/dλ = dL/dλ at (x*(λ),λ); 3. update λ ← λ + α dg/dλ. Lecture 1 taught the Lagrangian and KKT; this is the algorithmic form, and GPS is this with the trajectory as x and the policy's agreement as C.
:::

### Guided policy search — the alternation
{sub: Levine and Abbeel, "Learning Neural Network Policies with Guided Policy Search under Unknown Dynamics" · NeurIPS 2014}

::: paper
- Why it is here | Way 2 made into an algorithm: trajectory optimisation, supervised learning and the dual step, by turns.
- What it is | Lecture 9's iLQR on dynamics fitted as linear plus Gaussian noise around the current trajectory, teaching a network policy.
- Why it matters | Five to twenty samples where sampling-based policy searches need hundreds.
:::

The previous slide's Lagrangian with a quadratic penalty, which is what augmented means:

$$\bar{\mathcal L}(\tau,\theta,\lambda)=c(\tau)+\sum_t\lambda_t^{\top}\big(\pi_\theta(x_t)-u_t\big)+\red{\sum_t\kappa_t\big\lVert\pi_\theta(x_t)-u_t\big\rVert^2}$$

::: reveal
::: keypoint
The multipliers $\lambda_t$ price the disagreement between plan and policy; the penalty weight $\kappa_t$ keeps the alternation stable.
==Minimise it by turns, as the dual-ascent slide did: over the trajectory, over the policy, then raise the price.==
:::
:::

::: note
What breaks: the constrained program of the three rows cannot be solved in one go, the trajectory and the policy living in different solvers. The change: alternate, optimising the trajectory with the policy's agreement as a penalty, fitting the policy to the trajectory, raising the price of disagreeing. The recipe behind the 2016 visuomotor policies.
:::

### Algorithm — guided policy search, the alternation
::: algorithm Guided policy search | input $\bar{\mathcal L}$; output $\theta$
[repeat]
  [run] the current controller, collect $\{\tau_i\}$; fit local dynamics $p(x_{t+1}\mid x_t,u_t)$ // refitted every round
  [plan] $\tau^*\leftarrow\min_\tau\bar{\mathcal L}(\tau,\theta,\lambda)$, by iLQR // Lecture 9
  ! [learn] $\theta^*\leftarrow\min_\theta\bar{\mathcal L}(\tau^*,\theta,\lambda)$, by SGD, $\red{\text{supervised learning}}$ // the policy imitates the plan
  [move] $\lambda\leftarrow\lambda+\alpha\,\partial\bar{\mathcal L}/\partial\lambda\,(\tau^*,\theta^*,\lambda)$ // the dual step
---
constrained trajectory optimisation, or imitation of an expert whose plan is penalised where the policy cannot follow
:::

::: reveal
::: keypoint
Line by line, run and fit are Version 2, plan is Lecture 9, learn is supervised learning, and move is the dual step.
==The optimal-control teacher adapts to the learner and avoids actions the learner cannot mimic.==
:::
:::

::: note
Source pp. 76–78: the Lagrangian and its augmented form, the three steps (τ* by iLQR, θ* by SGD, λ by the dual gradient), and p. 77's three bullets, the last of which is the keypoint's second line verbatim. Pages 83–86 give the paper's form: the constraint D_KL(p(x_t)π_θ(u_t|x_t) ‖ p(x_t,u_t)) = 0 for all t, the Lagrangian with λ_t on each KL, step 2 minimising a weighted sum of KLs, and the remark that "optimising the trajectory p(τ) automatically provides the optimum local policy p(u_t|x_t) due to the linear LQR structure". Results (p. 86): 2D and 3D insertion, octopus arm, swimming; GPS with 20 samples, or 5 with a GMM prior, reaches the iLQG-with-true-model line where REPS, CEM and RWR at 100 to 800 samples never do. The source quotes the explanation: "time-varying linear Gaussians are a reasonable local approximation for the dynamics".
:::

### What makes it work — the local controller is Lecture 9's, and the step is bounded
In GPS's stochastic form the local controller is kept near the previous one and made to agree with the policy:

$$\min_p\ \sum_t\E_{p(x_t,u_t)}\big[c(x_t,u_t)\big]\quad\text{s.t.}\quad \hl{D_{\mathrm{KL}}\big(p(\tau)\,\|\,\bar p(\tau)\big)\le\delta},\qquad p(u_t\mid x_t)=\pi_\theta(u_t\mid x_t)$$

$$p(u_t\mid x_t)=\mathcal N\big(-K_t(x_t-\hat x_t)+k_t+\hat u_t,\ \Sigma_t\big)$$

$\bar p(\tau)$ is the previous round's trajectories, $(\hat x_t,\hat u_t)$ the nominal plan, $k_t$ a feed-forward offset, $\Sigma_t$ the controller's noise.

::: reveal
::: keypoint
The second line ==is Lecture 9's $u=-Kx$ with a Gaussian around it==; an LQR on linear-Gaussian dynamics returns that very form, so the plan hands the local controller over for free.
The ball is ==Lecture 10's trust region, in trajectory space==: each step stays where the local linear model is believable.
:::
:::

::: note
Source p. 81, the stochastic case: the objective, the KL constraint D_KL(p(τ) ‖ p̄(τ)) ≤ ε with D_KL written out, the imitation constraint p(u_t|x_t) = π_θ(u_t|x_t), and the time-varying linear-Gaussian controller. Lecture 1 measured the trust region in ‖x − x^(k)‖, Lecture 10 in KL between policies, here it is KL between trajectory distributions: the same restrict-then-step logic, third appearance. The visuomotor paper (pp. 87–91) is the same alternation with a convolutional policy from 240 × 240 images through a spatial softmax to seven torques; nine real tasks converge in about 40 samples each (Figure 7).
:::

### PLATO — the MPC teacher labels the states the student will reach
{sub: Kahn, Zhang, Levine and Abbeel, "PLATO: Policy Learning using Adaptive Trajectory Optimization" · ICRA 2017}

::: paper
- Why it is here | Way 2 with the imitation done right: the teacher labels the states the student will actually reach.
- What it is | An MPC teacher with the full state flies a quadrotor; a policy on camera and laser copies it.
- Why it matters | Training crashes stay near zero where DAgger's (student drives, teacher labels) saturate.
:::

$$\pi^t_\beta(u\mid x_t,\theta)\ \leftarrow\ \argmin_\pi\ J_t(\pi\mid x_t)+\red{\beta\,D_{\mathrm{KL}}\big(\pi(u\mid x_t)\,\|\,\pi_\theta(u\mid o_t)\big)}$$

$J_t$ is the MPC cost from $x_t$ and $\beta$ a fixed weight.

::: reveal
::: keypoint
==The only difference from ordinary MPC is the KL term==: the teacher stays near what the student would do, yet still reacts to what the student could not survive.
The teacher sees the full state and the student only its sensors; this is input remapping, extra information at training time only.
:::
:::

::: note
What breaks: the expert's states are not the learner's; DAgger, Version 2's remedy, lets the learner drive and the expert label, and a half-trained learner crashes the quadrotor while doing so. The change: a KL term with a fixed weight β (not GPS's multiplier) pulls the teacher toward the half-trained student; J_t is the MPC cost from x_t. Source pp. 92–96 (Kahn et al., 2017): "the teacher can safely choose robust, near-optimal trajectories; however, this ignores that the state distribution for the teacher and that of the learner are different", DAgger's problem in control; the adaptive MPC teacher with the KL term, "the only difference with ordinary MPC is the inclusion of the KL divergence"; the learner fitted to a locally optimal π* computed without the KL term; MPC on full state, the final policy on observations only, the input-remapping trick of p. 74. Figure 2: quadrotor flight through canyon and forest with laser and camera; PLATO's flight duration above DAgger variants, Coach and plain supervision, and its average training crashes near zero where DAgger's sit at the maximum. These are the paper's empirical results, not a guarantee.
:::

### Way 3 — keep the learners, let the model make data
::: cols
::: col The policy gradient, Lecture 10
$$\nabla_\theta J=\frac1N\sum_i\sum_t\nabla_\theta\log\pi_\theta(a_t^{(i)}\mid s_t^{(i)})\,\hat Q^\pi_t$$

Needs transitions and returns.\
==Does not care where they came from.==
:::
::: col.accent The pathwise gradient, Way 1
$$D_\theta s_{t+1}=\hat f_s\,D_\theta s_t+\hat f_a\,D_\theta a_t$$

$$\nabla_\theta J=\sum_t\big(r_s\,D_\theta s_t+r_a\,D_\theta a_t\big)$$

Needs the model's Jacobians, multiplied along the horizon.
:::
:::

::: reveal
::: keypoint
Way 3 is Lecture 8's or Lecture 10's learner with one change.
==The transitions it learns from come from the model as well as from the world==: model-based acceleration, no Jacobians.
:::
:::

::: note
Source p. 97, both gradients and the three bullets: "use derivative-free ('model-free') RL algorithms, with the model used to generate synthetic samples; essentially model-based acceleration for model-free RL; policy gradient might be more stable (if enough samples are used) because it does not require multiplying many Jacobians". The product in the right column is the source's notation for the recursion of the chain-rule slide.
:::

### Dyna — the same update from two sources
{sub: Sutton, "Integrated Architectures for Learning, Planning, and Reacting Based on Approximating Dynamic Programming" · ICML 1990}

::: paper
- Why it is here | The original Way 3: one Q-update, fed by real and by imagined experience.
- What it is | Direct RL from real experience, a model from the same experience, planning from the model.
- Why it matters | Every model-based acceleration since, MBPO included, is this loop with a different learner and rollout length.
:::

$$Q(s,a)\leftarrow Q(s,a)+\alpha\Big[\red{\hat r(s,a)+\gamma\max_{a'}Q(\hat s',a')}-Q(s,a)\Big],\qquad \hat s'\sim\hat p(\cdot\mid s,a),\quad (s,a)\ \text{from the buffer}$$

::: reveal
::: keypoint
This is Lecture 8's Q-update with the world's $(r,s')$ replaced by the model's.
==One update rule, two sources; the learner cannot tell them apart.==
:::
:::

::: note
What breaks: Lecture 8's learner updates once per real transition and throws the model-learning opportunity away. The change: learn a model from the same transitions and run the same update K more times on transitions the model imagines.
:::

### Sutton's triangle — learning, planning and acting
::: widget route-pictures {"mode":"triangle"}
The triangle joins value or policy, experience and the model with four arcs.
Lecture 8 is the direct arc; ==the way round through the model is Lecture 7's backup on a learned model.==
:::

::: note
Source p. 98: Sutton and Barto's Figure 8.1 (the triangle with acting, direct RL, model learning and planning on the arcs) and Figure 8.2 (the Dyna architecture: real experience → direct RL update and model learning; model → simulated experience → planning update; search control). "Dyna-Q integrates both direct RL and model learning, where planning is one-step tabular Q-planning and learning is one-step tabular Q-learning; potentially suitable for applications where real or historical data is insufficient to produce good models."
:::

### Algorithm — Dyna-Q, one learner fed by the world and by the model
::: algorithm Dyna-Q | input a learner $Q$, a model $\hat p,\hat r$, $K$ imagined updates per real step; output $Q$
[repeat]
  [act] at $s$ pick $a$ by an exploration policy; observe $r$, $s'$ // one real transition
  [fit] update the model $\hat p(s'\mid s,a)$ and $\hat r(s,a)$ with $(s,a,s',r)$ // Lecture 8's counted model, back
  [learn] $Q(s,a)\leftarrow Q(s,a)+\alpha\big[r+\gamma\max_{a'}Q(s',a')-Q(s,a)\big]$ // Lecture 8, on the real transition
  [repeat] $K$ times
    [sample] $(s,a)$ from the buffer of past states and actions
    ! [imagine] $\red{\hat r\leftarrow\hat r(s,a),\quad \hat s'\sim\hat p(\cdot\mid s,a)}$ // the model makes the transition the world did not
    [learn] $Q(s,a)\leftarrow Q(s,a)+\alpha\big[\hat r+\gamma\max_{a'}Q(\hat s',a')-Q(s,a)\big]$ // the same update, on the imagined transition
---
the two learn lines are the same; the one new line is imagine, and that is where the model makes data
:::

::: reveal
::: keypoint
The update cannot tell whether its target came from the world or from the model.
==Extra planning saves real interaction only in so far as the imagined target is right, and it can repeat a wrong one $K$ times.==
:::
:::

::: note
Source p. 99, the box verbatim (the source writes the expectation E_{s',r} in both Q-updates and labels line 4 "model-based backup + planning" and line 5.2 "model-free RL"). Numbers for the board: Q(s,a) = 2, α = 0.2, γ = 0.9, next maximum 5; a real transition with r = 1 and a correct imagined one both target 5.5 and move Q to 2.70; an optimistic model with r̂ = 3 targets 7.5 and moves it to 3.10. Lecture 8's counting-model detour returns here with its verdict answered: the model carries its weight when the imagined backups are cheap and nearly right.
:::

### Imagination rollouts fail on a wrong model — the 2016 authors' own finding
{sub: Gu, Lillicrap, Sutskever and Levine, "Continuous Deep Q-Learning with Model-Based Acceleration" · ICML 2016}

::: cols
::: col.red What breaks
Imagination rollouts "can suffer from ==severe bias when the learned model is inaccurate==".\
In continuous control it proved "very difficult to train non-linear neural network models for the dynamics that would actually improve the efficiency of Q-learning".\
The fix that worked gave up expressiveness: ==iteratively refitted time-varying linear dynamics.==
:::
::: col What is worth keeping
The same paper answers Lecture 8's wall from the other side.
$$Q(x,u)=V(x)-\tfrac12\big(u-\mu(x)\big)^{\!\top}P(x)\big(u-\mu(x)\big)$$

$V$ the value, $\mu(x)$ the best action, $P(x)\succ0$ the curvature: ==the $\argmax$ is $\mu(x)$, analytically==, Lecture 8's wall solved by assuming LQR structure.
:::
:::

::: reveal
::: keypoint
The 2016 verdict on Way 3 was simple but not as sample-efficient as the others.
==The paper's own repair was a linear model; the one that lasted, short rollouts from real states, is next.==
:::
:::

::: note
Source pp. 102–109 (Gu, Lillicrap, Sutskever and Levine, 2016, "Continuous deep Q-learning with model-based acceleration"): NAF's Q = A + V with A = −½(u − μ)ᵀP(u − μ), P = LLᵀ, "guarantees that the action that maximises the Q-function is always given by μ(x)"; model-guided exploration with iLQG, which "often does not result in significant improvement for Q-learning"; imagination rollouts and the two quotations on the slide; Table 1's honestly mixed results (DDPG against NAF, e.g. peg insertion within 5% of best in 130 episodes against 690, cheetah 2390 against 1590). Page 110's summary of the three ways: backprop "simple but potentially unstable"; imitation needs "an effective planning method: iLQR, MCTS, MPC"; simulated data "simple but not as sample-efficient as other methods". The keypoint's last line is the chain's next link, p. 126's "independent of task, dependent on dataset".
:::

### The Dyna-style recipe — short rollouts from real states
::: widget route-pictures {"mode":"arrows","try":"Drag h","tryAt":"bar"}
The buffer holds the states of real trajectories, and from each state the model imagines a few steps under the current policy.
At branch length one the model is barely trusted; ==lengthen the branch and more of each imagined transition is the model's own invention.==
:::

::: reveal
::: keypoint
Only short rollouts are needed, because they start from every real state in the buffer rather than from one.
==The branch length is the dial between Dyna's one step and a full imagined episode.==
:::
:::

### Algorithm — the Dyna-style recipe
::: algorithm Dyna-style model-based RL, the general recipe | input a learner, a model class, branch length $h$, $K$; output a policy
[run] the current policy; append the transitions $(s,a,s',r)$ to the buffer $\mathcal B$
[fit] $\hat p(s'\mid s,a)$, and $\hat r$ if needed, on $\mathcal B$ // model learning
[repeat] $K$ times
  [sample] $s\sim\mathcal B$; choose $a$ from $\mathcal B$, from $\pi$, or at random
  ! [imagine] $s'\sim\hat p(\cdot\mid s,a)$, $r=\hat r(s,a)$, $\red{\text{for } h \text{ steps}}$ from $s$ // short, as few as one
  [learn] on $(s,a,s',r)$ with the model-free learner // Lecture 8's Q-learning, or Lecture 10's SAC
---
short rollouts suffice because they start from every real state in the buffer
:::

::: note
Source pp. 100–101: the recipe (collect; learn p̂; repeat K times: sample s from B, choose a, simulate s', train with model-free RL, optionally take N more model-based steps), the two bullets "only requires short (as few as one step) rollouts from model" and "algorithm can still see diverse states", and the figure of green dots on real trajectories sprouting one short blue arrow each; p. 101 lengthens the arrows and names MBA, MVE and MBPO. The widget's slider is the branch length h. The 2022–2026 form of this recipe generates the imagined transitions with a diffusion model rather than a one-step predictor: Diffuser (Janner et al., ICML 2022) samples whole trajectories from a generative model and plans by conditioning them, Diffusion World Model (Ding et al., 2024) predicts several steps at once so that the staircase's compounding is avoided, PolyGRAD and its 2026 advantage-guided successor steer the sampling with the policy; Lecture 6's generative models, returned as the source of Way 3's data. One sentence in the lecture, not a slide: the recipe is Dyna's, the generator is new.
:::

### MBPO — when to trust your model
{sub: Janner, Fu, Zhang and Levine, "When to Trust Your Model: Model-Based Policy Optimization" · NeurIPS 2019}

::: paper
- Why it is here | The recipe with its dial set by a bound: how long a branch may be before the model's error outweighs its help.
- What it is | A probabilistic ensemble, short rollouts branched from real states, SAC trained on real and imagined data.
- Why it matters | A bound linking rollout length to model error and policy shift, with Lecture 10's SAC inside.
:::

$$\eta[\pi]\ \ge\ \hat\eta[\pi]-C\big(\epsilon_m,\epsilon_\pi,\red{h}\big),\qquad \eta,\hat\eta\ \text{true and model return};\ \epsilon_m\ \text{model error};\ \epsilon_\pi\ \text{policy shift since the data}$$

::: reveal
::: keypoint
The important change is ==short, branched imagination==, not more simulation.
The branch length balances the two sides: $\hat\eta$ rises with imagined data, $C$ with $h$, the model's error and the policy's drift.
:::
:::

::: note
What breaks: a long imagined rollout compounds the model's error, as Q1 showed; Dyna's one step is safe but adds little. The change: branch short rollouts from many real states, with the branch length set by how wrong the model is. The loop: fit a dynamics ensemble on real transitions; branch from states sampled from the real replay buffer; imagine the current policy for h steps; improve with SAC on real and model-generated transitions. The paper's bound: the true return under the policy is at least the model return minus a term growing with the rollout length, the model's generalisation error and the policy shift, so for a small enough error there is a branch length at which imagination helps. A budget for the board: 100 real states give 100 synthetic transitions at h = 1 and 500 at h = 5, the second with five times as many model compositions. Lecture 10's hand-on said MBPO trains SAC on short synthetic rollouts; this is that slide.
:::

### Way 3 on the heater — the gain from real and imagined steps
::: widget dyna-gain {"seed":2}
Lecture 10's actor and critic learn the heater Dyna's way: each real transition is learned from once, then $K$ imagined ones from the fitted model.
Raise $K$ and ==the real steps to reach it collapse==; bias the model and the gain settles at the model's optimum instead, however large $K$.
:::

::: reveal
::: keypoint
What the model buys is ==experience the world did not have to supply==; what it costs is its error, carried into the learner $K$ times per real step.
Every way so far fitted the model on a prediction loss; the next question asks whether that was the right loss.
:::
:::

::: note
The learner is online, as Dyna-Q is: Lecture 10's quadratic critic and gain actor take one TD step and one actor step per transition, real or imagined, and there is no replay buffer, so the K imagined transitions per real step are the only re-use of experience and whatever K buys is the model's doing. (Until 2026-11-30 the demo ran ddpg-gain's replay learner with 1 + K passes per update, and its own control run showed the speed-up came from the extra passes over replay, not from the imagined data; the learner was replaced so that the slide's claim is what the demo shows.) The widget's header records, for seeds 1 to 3, the real steps to reach the discounted Riccati gain 0.588 within 0.04: about 1250 to 1480 at K = 0 (one seed 484), 100 to 150 at K = 5, 40 to 60 at K = 20, a twenty- to thirty-fold fall; with b̂ biased by 0.3 the gain settles near the biased model's own Riccati gain 0.659 from K = 5 on (0.65 to 0.66) and never within 0.04 of 0.588; read the numbers off the screen. The default is K = 5 with the K = 0 run dashed behind it, so the first picture already shows what imagination buys. On the maze and on the robots of the papers the imagined transitions also reach states the real data did not; here, on a linear heater, they only come sooner.
:::

### Check — the same prediction score, different policies

::: quiz Two learned models have the same average one-step prediction error on the data.<br>Why can the policies learned from them perform differently?
- Because equal average error on the data guarantees equal control, so the difference is noise in training
- Because only the number of training epochs can differ once $\sum_i\lVert\hat f(s_i,a_i)-s'_i\rVert^2$ is equal
- =Because their errors sit in different states, and some states decide the action
- Because a probabilistic model always produces a better policy than a deterministic one
An aggregate prediction score hides where the errors are. Way 1 multiplies the model's Jacobians, so an error in a slope matters; Way 2 plans in the model, so an error near the planned trajectory matters; Way 3 trains on imagined targets, so an error that changes the argmax matters. None of the three fitted the model to care about any of this, which is the problem Q4 takes up.
:::

## Q4 — the dynamics as an inductive bias
{short: Q4, num: Question 4}

::: qstrip 4
:::

Every version and every way built a model first and used it second.\
What if no model is built, and the dynamics enter the planner or the policy as structure, trained on the task?

### Row 3 of the map — no model-building stage
::: widget model-use-ladder {"lit":["e2e"],"tag":"Q4"}
Rows 1 and 2 build a dynamic model and hand it to a planner or a policy.
==Row 3 builds none: the dynamics are an inductive bias on the planner or the policy, and the task trains the whole.==
:::

::: reveal
::: keypoint
The model is learned implicitly while the planning strategy is derived; ==it is a constraint inside the optimisation of the actions, not a predictor fitted first.==
Q4 takes the planning branch first, differentiable MPC, and the policy branch last, Dreamer.
:::
:::

::: note
Source pp. 113–118, the two dividers "MBRL Lecture 4, end-to-end planning" and "MBRL Lecture 5, end-to-end policy learning", with the ladder's row 3 lit for planning and then for policy; p. 114's row reads Data → "Inductive biases on dynamics" → Planning / Policy, and p. 115's thesis is verbatim on the keypoint: "the model is implicitly learned while deriving the planning strategy; the dynamic model is implicitly considered as a constraint while optimising the actions". Re-spined 2026-12-02: until then Q4 was written as "fit the model for its use" after the second author's table on p. 127, which keeps a model-building stage and moves only the loss; the professor's map has no such stage in row 3, and the slides now follow the map. Say the contrast aloud: Q1 to Q3 built f_φ to predict and then used it; here nothing is built to predict, and whatever parameters sit inside the planner are trained by the decision's own loss.
:::

### An inductive bias — structure chosen for the decision, before the data
::: widget route-pictures {"mode":"biases"}
Data becomes a feature, a feature a model, a model a decision, and a bias is imposed at an arrow before any data is seen.
==Representation biases shape the feature; constraint biases give the model a property, linearity or convexity, that makes the decision easy to solve.==
:::

::: reveal
::: keypoint
An inductive bias is a property the learner is made to have before the data arrives, chosen for the decision at the end of the chain.
==Q4 meets three: a planner inside the policy, convexity, and linearity.==
:::
:::

::: note
Source p. 112, the professor's own summary, repeated on pp. 9 and 51: "decision-centric data-driven modelling for dynamic systems with functional inductive biases". The chain Data → Feature → Model → Decision; under the first arrow "inductive biases for representation learning" (dimension reduction, conditional independence, relationships), under the second "inductive biases for constraint imposing" (linearity, convexity, reversibility; submodularity, decomposability, permutation invariance for sets; stability and the Markov property for dynamics); in the overlap the architectures that do both, ICNN, INN, GNN, DeepDMD (Koopman), DeepModular, QMIX, StableDynamics; and the red box of desired characteristics, easy to solve, interpret, analyse, generalise. Press 1 draws the chain, press 2 the two families, press 3 the characteristics. The word "bias" is Mitchell's (1980): whatever makes a learner prefer one hypothesis over another beyond the data; Lecture 6 met it as the generative model's structure, Lecture 9's LQR is the strongest one in the course, linearity and a quadratic cost. Row 3 is this picture applied to control: the planner itself is an architecture with the dynamics as its constraint (the next slides), convexity is the ICNN slide, linearity is the E2C slide. Added 2026-12-02 as Q4's thesis slide.
:::

### The planner is the policy class
::: widget plan-pictures {"mode":"twoloss"}
Row 2 grades the model on its guess of the next state and hands it to a planner afterwards.
==Row 3 never grades the model: the planner is the policy, and the loss is on the action it outputs.==
:::

::: reveal
Written as Lecture 10 wrote a policy, with a planner where the network was:

$$\pi_\phi(x)=\text{the first action of }\mathrm{MPC}(x;\,f_\phi)\qquad \ell_{\text{task}}(\phi)=\ell\big(\pi_\phi(x)\big)\qquad\text{no } L_{\text{pred}}$$
:::

::: reveal
::: keypoint
The dynamics $f_\phi$ sit inside the policy as the constraint of its planner, and nothing fits them to predict.
==Training $\phi$ on the task needs the derivative of a plan, and a plan is an arg min.==
:::
:::

::: note
Source pp. 125–126 (the second author's deck): the two loop pictures with their table (model? no / yes; decision-making? policy function / planning method; goodness? end-to-end learning / sample-efficient), then the MPC problem with a learned f_φ and the idea, "treat MPC(·) as a policy class to cast an end-to-end learning; the model and the action are derived by minimising the task loss over θ" (the source writes θ for the model; this deck keeps θ for policies and writes φ for models). That sentence is the slide: MPC is a policy class. The widget's row A is row 2 of the map, the model graded on its guess; row B is row 3, the loss taken on the plan, and the dashed arrow back to φ is what the next slides compute. Page 128 says when: "your task is not just minimising your control objective", for instance imitation of an expert controller, "HVAC control, possibly WONIK", the furnace partner of Lecture 1. The source's MPC problem, if asked: τ* = argmin over x_{1:T}, u_{1:T} of Σ_t C_t(x_t,u_t) subject to x_{t+1} = f_φ(x_t,u_t), x_1 = x_init; its first action is executed. Rewritten 2026-11-29 (the argmin in words) and 2026-12-02 (the planner as the policy, not the model graded elsewhere).
:::

### What is trained, and on what loss — three columns
::: table center
|   | **Model-free RL** | **Model-based RL, rows 1 and 2** | **Row 3: MPC as a policy class** |
|---|---|---|---|
| a model built? | no | yes, first | ==no: the dynamics sit inside the planner== |
| the thing trained | the policy $\pi(\cdot)$ | the model $f(\cdot)$ | the policy, a planner with $f_\phi$ and perhaps the cost inside |
| the loss | task loss: the return | model prediction loss | ==task loss: here, imitation of the expert== |
| execution | policy | planning | the policy, which plans |
:::

::: reveal
::: keypoint
Column 3 is column 1 with a planner in place of a network: trained on the task, executed as the policy.
==What makes it row 3 is the structure inside, the dynamics as a constraint, and that structure is why the gradient must pass through an arg min.==
:::
:::

::: note
Source p. 127, the three-column table; its third column reads "model: yes; thing to be trained: model f (potentially cost c); loss: task loss; execution: planning". The deck reads the same column as the professor's map does: no model is built first, the f inside the MPC layer is a parameter of the policy, trained by the task loss and never by prediction. Say so if a student has the source open. The question under the table on p. 128 is the next slide's: "is the argmin operator differentiable? If it is, is the backward fast enough?"
:::

### The task loss, and its derivative in $\phi$ by the chain rule — one step per press
{math: compact}

::: lede
Q4 fits the number inside the planner by the task loss: define the loss, say what is differentiated in what, then compute.
:::

$$\begin{aligned}
&\mathrlap{\scriptstyle \phi\ \text{(phi): the dynamics inside the planner, here one number}\qquad u\ \text{(u): an action, one number}}\\[1pt]
&\mathrlap{\scriptstyle u^*\ \text{(u-star): the action the planner picks, the plan}\qquad \ell\ \text{(ell): the task loss on the plan}}\\[1pt]
\ell(\phi)&=\tfrac12\big(u^*(\phi)-1\big)^2 &&\red{\scriptstyle\text{the task loss: the squared gap between the plan and the expert's action, fixed at } 1}\\
\step{1}{}&\step{1}{u^*(\phi)=\argmin_u\ \tfrac12(u-\phi)^2+\tfrac12u^2} &&\step{1}{\red{\scriptstyle\text{the plan inside it: the toy planner's answer, which depends on } \phi}}\\
\step{2}{}&\step{2}{\text{wanted: }\ \frac{d\ell}{d\phi}} &&\step{2}{\red{\scriptstyle\text{the goal: how the loss changes when the number inside the planner changes}}}\\
\step{3}{}&\step{3}{\frac{d\ell}{d\phi}=\frac{d\ell}{du^*}\cdot\frac{du^*}{d\phi}} &&\step{3}{\red{\scriptstyle\text{chain rule, since } \phi \text{ enters } \ell \text{ only through } u^*\text{: the outer factor times the inner factor}}}\\
\step{4}{}&\step{4}{\frac{d\ell}{du^*}=\frac{d}{du^*}\Big[\tfrac12\big(u^*-1\big)^2\Big]=u^*-1} &&\step{4}{\red{\scriptstyle\text{the outer factor: differentiate the square}}}\\
\step{5}{}&\step{5}{\frac{du^*}{d\phi}=\ ?} &&\step{5}{\red{\scriptstyle\text{the inner factor: } u^* \text{ is an arg min, there is no formula to differentiate}}}
\end{aligned}$$

::: reveal
::: keypoint
The loss depends on $\phi$ only through the plan, so its derivative is the loss's slope in the plan times the plan's slope in $\phi$.
==The first factor is one line; the second is the derivative of an arg min, and that is Q4's question.==
:::
:::

::: note
Read the symbols aloud the first time: phi is the dynamics inside the planner, the source's "model", u-star is the plan, ell is the loss. Press 0 is the loss and nothing else; press 1 says what u* is, the answer of a minimisation that depends on φ; press 2 states the goal before any computation; press 3 is the chain rule, said in words as two factors; press 4 computes the outer factor; press 5 stops at the inner factor, because an arg min has no closed form in general, and sends the student to the next slide. The toy cost ½(u − φ)² + ½u² pulls the action towards φ and towards zero; in the toy the answer happens to be φ/2, which the next slide uses only as a check.
:::

### The missing factor $du^*/d\phi$ — differentiate the condition the plan satisfies
{math: compact}

::: lede
The chain rule left $du^*/d\phi$ unknown: the plan has no formula, but it satisfies a condition that can be differentiated.
:::

$$\begin{aligned}
u^*(\phi)&=\argmin_u\ \tfrac12(u-\phi)^2+\tfrac12u^2 &&\red{\scriptstyle\text{the plan: the minimiser of the toy cost}}\\
\step{1}{}&\step{1}{\frac{d}{du}\Big[\tfrac12(u-\phi)^2+\tfrac12u^2\Big]=(u-\phi)+u} &&\step{1}{\red{\scriptstyle\text{the slope of the cost in } u}}\\
\step{2}{}&\step{2}{(u^*-\phi)+u^*=0\quad\Leftrightarrow\quad 2\,u^*(\phi)-\phi=0} &&\step{2}{\red{\scriptstyle\text{at the minimum the slope is zero: the condition the plan satisfies, for every } \phi}}\\
\step{3}{}&\step{3}{\frac{d}{d\phi}\big[2\,u^*(\phi)\big]-\frac{d}{d\phi}\big[\phi\big]=0\quad\Rightarrow\quad 2\,\frac{du^*}{d\phi}-1=0} &&\step{3}{\red{\scriptstyle\text{it holds for every } \phi\text{, so differentiate both sides in } \phi}}\\
\step{4}{}&\step{4}{\frac{du^*}{d\phi}=\tfrac12\quad\Rightarrow\quad \frac{d\ell}{d\phi}=(u^*-1)\cdot\tfrac12=-\tfrac12\ \text{ at } \phi=0} &&\step{4}{\red{\scriptstyle\text{back into the chain rule; at } \phi=0 \text{ the plan is } 0\text{, so negative: raising } \phi \text{ lowers the loss}}}
\end{aligned}$$

::: reveal
::: keypoint
Move $\phi$ by one and the plan moves by a half, read off the condition, not off a formula for the plan.
==$du^*/d\phi=1/2$ closes the chain rule: $d\ell/d\phi=(u^*-1)/2$, negative at $\phi=0$, so raise $\phi$.==
:::
:::

::: note
Press 1 differentiates the cost in u; press 2 sets that slope to zero, the first-order condition, and the point to say is that it holds for every φ, so u* is a function of φ. Press 3 is implicit differentiation: both sides are functions of φ that agree for every φ, so their derivatives agree; the left side is 2·du*/dφ by the constant rule, the right side is 1. Press 4 solves for du*/dφ, puts it back into the chain rule from the last slide and evaluates at φ = 0, where the plan is 0 and the expert's action is 1, so the slope is −½: the task loss says to raise φ. The check the toy allows and a real planner does not: u* = φ/2 has slope ½ too. This is the route the KKT slide generalises: the condition there is a system, and "differentiate both sides" becomes one linear solve. The next slide moves φ by hand and prints both factors.
:::

### The one-number planner, moved by hand
::: widget route-pictures {"mode":"onenum","try":"Drag the model","tryAt":"bar"}
Drag the model's number $\phi$: the blue dot is the plan $u^*=\phi/2$, the dashed line the expert's action 1, the red bar the gap the loss measures.
==The loss changes only because the plan moves; the two derivatives under the figure are the last two slides', with their values.==
:::

::: reveal
::: keypoint
At $\phi=0$ the plan is 0, below the expert's 1, and $d\ell/d\phi=-\tfrac12$ says to raise $\phi$.
==Training the planner on the task means exactly this: move $\phi$ the way the action's error says, through the planner.==
:::
:::

::: note
The widget prints φ, u*, du*/dφ on the left in blue and ℓ, dℓ/dφ on the right in red as φ moves. Drag φ to 2: the plan reaches the expert's action, the red bar vanishes, dℓ/dφ = 0. Drag past it: the sign flips and the gradient says to lower φ. This slide is the course's own on-ramp to the paper's derivation, which the next slide gives in the paper's notation.
:::

### Is the $\argmin$ differentiable? Yes, through its KKT conditions — the theorem
{math: compact}

::: lede
Any optimisation layer works like the one-number planner: its answer satisfies the KKT conditions, so we differentiate them.
:::

::: block Theorem | the implicit function theorem, applied to the KKT conditions of an optimisation layer
The layer is $z^*(\phi)=\argmin_z c(z;\phi)$ subject to $h(z;\phi)=0$; its KKT conditions are $F(z^*,\nu^*;\phi)=0$.\
If the KKT matrix $K=\partial_{(z,\nu)}F$ is invertible at the answer, then $z^*$ is differentiable in $\phi$, and

$$\underbrace{\frac{d(z^*,\nu^*)}{d\phi}=-K^{-1}\,\partial_\phi F}_{\text{the answer's slope, from the conditions}}\qquad\underbrace{\frac{d\ell}{d\phi}=\nabla_{z^*}\ell^\top\,\frac{dz^*}{d\phi}}_{\text{the chain rule, as before}}$$
:::

::: reveal
**What it says** — move $\phi$, and the answer moves just enough to keep its KKT conditions true.\
**What it needs** — one optimum and an invertible $K$, which a strictly convex problem gives.\
**What it costs** — one linear solve with $K$, the matrix the forward solve already factored.
:::

::: note
Read the symbols aloud the first time: c is the layer's cost, h its equality constraints, ν (nu) their multipliers; F stacks the KKT conditions, the Lagrangian's zero gradient ∇_z c + ∇_z hᵀν = 0 and feasibility h = 0; K = ∂F/∂(z, ν) is "the KKT matrix", and ∂_φF says how the conditions shift when φ shifts. For an MPC layer, z stacks the states and controls, c is the summed stage cost and h is the dynamics, so φ enters through h. The picture for the board: a valley whose floor tilts as φ turns; its lowest point slides with it, and the lowest point is pinned down by "slope zero", so we follow where the slope stays zero instead of chasing the lowest point. The theorem is the classical implicit function theorem: F continuously differentiable, F = 0 at the answer, K invertible there; then the answer is a differentiable function of φ near that point, with the slope above. Strict convexity in z and independent constraint rows make K invertible. Inequality constraints add the complementary-slackness rows λ_i g_i = 0 to F; the result holds while the set of active constraints does not change, which is the "stable active set" of the next slide's note. In the one-number planner there is no constraint: F = 2u − φ, K = 2, ∂_φF = −1, and the formula gives du*/dφ = ½, the value derived by hand. Added 2026-12-02 at the professor's request: the general statement first, then its proof on the next slide. The source states it through OptNet (Amos and Kolter, 2017), pp. 129–131 and 137–141; no card, because the step it carries is the classical theorem.
:::

### Why it holds — the one-number move, written for a system
{math: compact}

::: lede
The proof is the one-number planner's derivation, with the KKT matrix $K$ where the number 2 stood.
:::

$$\begin{aligned}
&\mathrlap{\scriptstyle w=(z,\nu)\ \text{the answer and its multipliers};\quad F\ \text{the KKT conditions};\quad K=\partial_wF\ \text{the KKT matrix}}\\[3pt]
&F\big(w^*(\phi);\phi\big)=0\ \text{ for every } \phi &&\red{\scriptstyle\text{the condition the answer satisfies; in the toy } F=2u-\phi}\\
\step{1}{}&\step{1}{K\,\frac{dw^*}{d\phi}+\partial_\phi F=0} &&\step{1}{\red{\scriptstyle\text{differentiate both sides in } \phi\text{; in the toy } 2\,du^*/d\phi-1=0}}\\
\step{2}{}&\step{2}{\frac{dw^*}{d\phi}=-K^{-1}\,\partial_\phi F} &&\step{2}{\red{\scriptstyle\text{one linear solve; in the toy } du^*/d\phi=\tfrac12}}\\
\step{3}{}&\step{3}{K=\begin{bmatrix}Q&A^\top\\A&0\end{bmatrix}\ \text{ for the LQR, } z \text{ the stacked states and controls}} &&\step{3}{\red{\scriptstyle\text{the matrix the forward solve already factored}}}
\end{aligned}$$

::: reveal
::: keypoint
The backward pass is one more solve with the forward pass's matrix.
==For an LQR that solve is itself an LQR, a Riccati sweep.==
:::
:::

::: note
The identity behind the second pair, for the board: dℓ = ∇_{z*}ℓᵀ dz; since the KKT matrix is symmetric and (d_z, d_ν) solves it against (∇ℓ, 0), ∇ℓᵀ dz = d_zᵀ(dQ z* + dq + dAᵀν*) + d_νᵀ(dA z* − db), from which each parameter's gradient is read off. Source pp. 129–131 and the appendix pp. 137–141 (from OptNet): the QP, "state the KKT conditions of a Lagrangian and take the differentials of them", the block system, "set db = I and others to 0 to read off ∂z/∂θ", the chain rule to the parameter gradients, and Module 1's forward pass τ* = LQR_T(x_init; C, c, F, f) followed by the backward pass d*_τ = LQR_T(0; C, ∇_τ* ℓ, F, 0), "ideally reusing the factorisations from the forward pass". For non-linear dynamics (pp. 132–133): reach a fixed point by iLQR, Taylor-expand to an LQR, differentiate that; the rows of tight control constraints are zeroed; and when iLQR has no fixed point, unroll the solver instead. The cost (p. 134): fixed-point differentiation's backward pass stays at about 1.5 × 10⁻² s from 1 to 128 LQR steps while unrolling grows to about 3 s at 128, two orders of magnitude. Conditions of use: a locally unique optimum, a non-singular KKT matrix, a stable active set. Simplified 2026-11-29 from the full KKT differential: the slide now shows the implicit-function step only. For the record, with the subproblem min_z ½ zᵀQz + qᵀz subject to Az = b and multiplier ν, the KKT conditions are Qz* + q + Aᵀν* = 0 and Az* − b = 0; their differentials give [[Q, Aᵀ],[A, 0]] [dz; dν] = −[dQ z* + dq + dAᵀ ν*; dA z* − db]; solving the same system with the right-hand side −[∇_{z*}ℓ; 0] for (d_z, d_ν) gives ∇_q ℓ = d_z, ∇_b ℓ = −d_ν, ∇_Q ℓ = ½(d_z z*ᵀ + z* d_zᵀ), ∇_A ℓ = d_ν z*ᵀ + ν* d_zᵀ, and the chain rule carries these to φ. Say it in words: the forward pass solved the KKT system once; the backward pass solves it once more with a different right-hand side.
:::

### Differentiable MPC — the planner trained as a policy
{sub: Amos, Jimenez, Sacks, Boots and Kolter, "Differentiable MPC for End-to-end Planning and Control" · NeurIPS 2018}

::: paper
- Why it is here | Row 3's planning branch, built: MPC as a layer, the dynamics as its constraint, the whole trained end to end on the task.
- What it is | An MPC layer whose backward pass is one LQR solve, trained by imitating an expert's actions.
- Why it matters | On a pendulum whose true dynamics lie outside the class of $f_\phi$, the $f_\phi$ inside the trained planner predicts worse and controls better.
:::

The paper's task loss, imitation: our planner's actions against the expert's, on the same states:

$$\ell_{\text{task}}(\phi)=\E_x\Big[\big\lVert \mathrm{MPC}(x;f_{\red{\phi}})-\mathrm{MPC}(x;f_{\text{expert}})\big\rVert^2\Big]$$

::: reveal
::: keypoint
The loss is on the actions, and the gradient reaches $\phi$ by the last slide's solve.
==Nothing was fitted to predict: the dynamics inside the planner are whatever the task made them, wrong only where the controller does not care.==
:::
:::

::: note
What breaks: a model class that cannot be right everywhere, fitted to predict, is right on average, which is nowhere in particular. The change: build the planner as the policy and train it on the task through the KKT conditions of the previous slide; the f_φ inside is never asked to predict. On the non-realisable pendulum the identification loss ends higher and the imitation loss lower.
:::

### The same, on the heater — fitted to predict, or trained inside the planner
::: widget task-vs-prediction {"seed":5}
The heater has a bend; the model class is a straight line, which cannot bend, so some error is unavoidable.
Fitted to predict, the line follows the data; trained inside the planner, it follows the actions the truth would take.
Slide the task's start states past the data: ==the planner-trained line predicts worse in the band and controls better outside it.==
:::

::: note
Source pp. 135–136: the two imitation losses (trajectory matching for LQR, action matching for pendulum and cartpole), Figure 3 where the model loss turns around and rises while the imitation loss keeps falling, Figure 4's pendulum results (the differentiable-MPC variants at 10⁻⁷ to 10⁻⁸ against nn at 10⁻¹ and sysid at 10⁻⁴), and Figure 5, the non-realisable pendulum: the vanilla SysID baseline settles at a SysID loss of about 0.0020 and an imitation loss of about 0.19; the task-loss method settles higher on SysID, about 0.0025, and lower on imitation, about 0.12. "Expert dynamics is outside of the real dynamics; proposed method shows less imitation loss than MBRL." The widget reproduces the shape from first principles on the shared heater: the data is the band, where the fit to predict is exact and its loss is the noise floor; the expert, the one-step planner on the truth, pulls less hard past the band because the heater already pulls back; the task-fitted model lowers a below 1, pretending the heater decays by itself, wrong in the band and right in spirit outside it. The header gives the factors at every slider setting.
:::

### The planner's search on a non-convex and on a convex landscape
::: widget convex-watershed
This is Lecture 1's descent demo read for the planner: $x$ is the plan, $f$ is the cost the model gives it, and twelve starts follow one descent rule.
:::

::: reveal
::: keypoint
On a wave the planner's descent stops in the nearest dip; on a bowl every start reaches the one bottom.
==Give the planner a bowl by construction: Lecture 1's convexity, imposed on the dynamics as a bias.==
:::
:::

::: note
Lecture 1's watershed demo, reused: twelve starts under the same descent rule on a convex and on a non-convex objective. Here the objective is the planner's, the cost of the predicted states as a function of the actions, and the "wrong dip" is Lecture 5's optimiser exploiting the model's fit. Added 2026-11-29 so that the convex-network paper arrives with its picture.
:::

### Inductive bias, convexity — the planner's problem made convex by construction
{sub: Chen, Shi and Zhang, "Optimal Control Via Neural Networks: A Convex Approach" · ICLR 2019}

::: paper
- Why it is here | The first bias on p. 112's list, built: the bowl of the last slide, guaranteed by the network's shape.
- What it is | Dynamics and cost as input-convex networks, so the planner's problem is convex in the actions.
- Why it matters | A building run 11.52% more economically than with an ordinary network of the same accuracy.
:::

The recipe, an input-convex network: the input $y=(x,u)$ reaches every layer, and a convex non-decreasing function of a convex function is convex, so

$$f(y;\phi)\ \text{is convex in } y\quad\text{if}\quad \red{W^{(h)}_i\ge0}\ \text{ and }\ g_i\ \text{is convex and non-decreasing}$$

::: reveal
::: keypoint
With a cost convex and non-decreasing in the predicted states, ==the control problem is convex in the actions.==
The network is still fitted to predict; the bias, not the loss, is what the planner needed.
:::
:::

::: note
What breaks: an ordinary network fits the plant as well, but the planner inside it solves a non-convex program and its decisions "vary dramatically". The change: constrain the network to be convex in its input and put it into a cost that is convex and non-decreasing in the predicted states. Later run on a real building for weeks. Source pp. 51–56: p. 51 is the professor's inductive-bias taxonomy (representation learning against constraint imposing: linearity, convexity, reversibility, submodularity, permutation invariance, stability, Markovian; desired characteristics, easy to solve, interpret, analyse, generalise), repeated on pp. 9 and 112; p. 52 ICNN's Propositions 1 and 2 (Amos, Xu and Kolter, 2017); p. 53 the convex predictive-control loop; p. 55 the building-MPC problem and Figure 4 ("ICRNN finds control actions which lead to 11.52% more energy savings", "decisions generated by conventional RNN vary dramatically"); p. 56 Bünning et al. (2021), a real room under FICNN and PICNN MPC for a week each. The claim on the slide is conditional: the problem is convex in the actions when the whole formulation preserves convexity, affine equalities included; an ICNN dynamics model alone does not make a non-linear equality constraint convex. Rewritten 2026-11-29: the layer recipe moved here from the slide, and the convex-watershed demo of Lecture 1 stands in for it. An input-convex network with input y = (x, u): h_{i+1} = g_i(W_i^{(h)} h_i + W_i^{(y)} y + b_i), f(y; φ) = h_k; f is convex in y if every W^{(h)} is non-negative and every g_i is convex and non-decreasing, because a convex non-decreasing function of a convex function is convex and the input y reaches every layer through the skip weights W^{(y)}. With a cost convex and non-decreasing in the predicted states, the control problem is convex in the actions.
:::

### Over images — Version 3 in a latent space, fitted on three predictions
::: lede
Versions 1 to 3+ assumed the state $s$ is measured; Version 4 lets the observation be an image and runs Version 3 in a latent.
:::

::: flow
- $p(o_t\mid s_t)$ | observation model, high-dimensional, static
- !$p(s_{t+1}\mid s_t,a_t)$ | transition model: low-dimensional, dynamic
- $p(r_t\mid s_t,a_t)$ | reward model
:::

::: reveal
With an encoder $s_t=g_\psi(o_t)$, one objective for the three models, Lecture 6's reconstruction plus prediction:

$$\mathcal L=\underbrace{\log p_\phi\big(s_{t+1}\mid s_t,a_t\big)}_{\text{predict the next state}}+\underbrace{\red{\log p_\phi\big(o_t\mid s_t\big)}}_{\text{reconstruct the image}}+\underbrace{\log p_\phi\big(r_t\mid s_t,a_t\big)}_{\text{predict the reward}},\qquad\text{summed over the data}$$
:::

::: reveal
::: keypoint
Three log-likelihoods on one encoder, every one a prediction loss, and the red one asks for pixels the planner never scores.
==The latent has no structure chosen for the planner; the next slide gives it one.==
:::
:::

::: note
Source pp. 44–46, moved from after Version 3+ on 2026-11-29: the graphical model a_t → s_t → s_{t+1}, s_t → o_t, (s_t,a_t) → r_t over three frames of a robot arm; the three distributions named and characterised; the standard and latent-space objectives; p. 46's encoder, "a single-step stochastic encoder needs variational inference; a deterministic one gives s_t = g_ψ(o_t)", and "many practical methods use a stochastic encoder to model uncertainty". A partially observed system generally needs the history, not one image, which is Lecture 3's filtering and what Dreamer's encoder does two slides on; the slide writes the source's single-image form. Why here and not after Version 3+: Versions 1 to 3+ are an escalation, each fixing the failure of the last, and Version 4 fixes nothing of Version 3+; it changes what is observed. Q3's three ways are all over the state. Q4 asks what structure the planner needs, and Version 4 is the foil, a latent with none, fitted on reconstruction and prediction, that the next slides change: the latent made locally linear for the planner (E2C), the policy trained inside it (Dreamer). Source p. 47's box, "identical to Version 3 but over observations", had a slide of its own until 2026-12-02: collect D = {(o,a,o′)}; learn p_φ(s′|s,a), p_φ(r|s,a), p_φ(o|s) and g_ψ(o); plan through the model from s_t = g_ψ(o_t); execute the first action, observe o′; append. The loop did not change, the loss did, and the decoder's share of the training is spent on pixels: a wall's texture is reconstructed as carefully as the arm's position, and the planner needs only the second.
:::

### Inductive bias, linearity — a latent in which the planner is Lecture 9's
{sub: Watter, Springenberg, Boedecker and Riedmiller, "Embed to Control: A Locally Linear Latent Dynamics Model" · NeurIPS 2015}

::: paper
- Why it is here | The second bias on p. 112's list: a locally linear latent transition, so every plan is an LQR.
- What it is | An encoder from images to $z$, and a network that outputs local matrices $A_t,B_t$ at each step.
- Why it matters | Each plan along a trajectory is Lecture 9's LQR, from camera images.
:::

$$\hat z_{t+1}=\red{A_t}\,z_t+\red{B_t}\,u_t,\qquad (A_t,B_t)=h_\phi(z_t),\quad z_t=g_\psi(o_t)$$

::: reveal
::: keypoint
The model is locally linear in the latent $z$ and in the action $u$, so the planner can be Lecture 9's.
==Convexity made the planner's problem easy to solve; linearity makes it closed-form.==
Both were chosen before the data arrived.
:::
:::

::: note
What breaks: Version 4's latent model is whatever the three log-likelihoods make it, and the planner inside it faces a non-linear program. The change: make the transition locally linear in the latent, so that each plan along a trajectory is an LQR problem. Source p. 48 (Watter et al., 2015, E2C: Figure 1's encoder, transition net producing A_t, B_t, o_t, the KL to the next encoding, the decoder; Figure 2's latent spaces of AE, VAE, VAE-with-slowness and E2C against the true planar state) and p. 49 (Zhang et al., 2019, SOLAR: the four-box loop, collect rollouts, learn the representation and a global linear-Gaussian prior, infer local models, improve the policy, repeat; Version 3's loop with the model shaped for its planner). SOLAR is one sentence in the lecture, not a slide. The payload for this course is E2C's: a latent space in which the dynamics are linear is Lecture 9 made applicable to pixels, the same move as the convex network two slides back, structure chosen so that the planner's problem is easy; p. 112 lists DeepDMD and Koopman beside it, the global version of the same bias. Moved here from after Version 3+ on 2026-11-29, with Version 4.
:::

### Row 3's policy branch — the model and the policy learned together
{sub: Hafner, Lillicrap, Ba and Norouzi, "Dream to Control: Learning Behaviors by Latent Imagination" · ICLR 2020}

::: paper
- Why it is here | Source p. 118's branch: the actor is trained inside the model as the model trains, one loop, no model built first.
- What it is | A latent world model from images; an actor trained by backpropagating imagined returns; a critic for the tail.
- Why it matters | Its third version learned 150 tasks with one configuration, and Minecraft diamonds from scratch (Nature, 2025).
:::

::: flow
- **Infer** | a model state from the observation history, Lecture 3's filtering made learnable
- **Imagine** | latent trajectories and rewards under the actor, for a short horizon
- !**Learn** | the actor by the pathwise gradient through imagined rewards, the critic for the tail
:::

::: reveal
::: keypoint
Way 1 failed on long chains of Jacobians; Dreamer keeps the chain short and lets Lecture 10's critic stand in for the rest.
==One loop trains Lecture 3's hidden state, Lecture 6's latent and Lecture 10's actor–critic together==; R2-Dreamer (ICLR 2026) drops the decoder too.
:::
:::

::: note
Source p. 118 names Dreamer as the horizon of "MBRL Lecture 5, end-to-end policy learning: learn simultaneously both the dynamic model and the policy", with Heess et al.'s stochastic value gradients and the graph-network physics engines beside it; the paper itself is not in the source deck, and this is the one slide the course gives it. The λ-return mixes imagined horizons; the model is fitted on real replay by the latent objective of the Version 4 slide, in its stochastic form. Lecture 10's hand-on promised "Dreamer trains an actor and a critic in latent imagination"; this is that slide. DreamerV3 (Hafner, Pasukonis, Ba and Lillicrap, Nature 2025, "Mastering diverse control tasks through world models") keeps the loop and makes it robust with fixed hyperparameters: symlog predictions, free bits in the latent, percentile return normalisation; the actor's estimator is the score function in the discrete case. Its evidence is the breadth, over 150 tasks across eight domains without per-task tuning, and the first agent to collect diamonds in Minecraft without human data or curricula. The architecture taught here is the 2020 one; the 2025 result is why it is still taught.
:::

### Check — the loss and the planner

::: quiz The differentiable-MPC paper fits a model class that cannot represent the expert's dynamics, once by system identification and once by the task loss.<br>What happened, and why?
- The task-fitted model predicted better and controlled better, because the task loss contains the prediction loss
- The two fits agreed, because $\min_\phi L$ and $\min_\phi\ell$ share the true dynamics as their minimiser
- =It predicted worse and controlled better: the error went where the controller does not care
- The task-fitted model could not be trained, because the argmin has no derivative
When the model class cannot be right everywhere, the loss decides where it is wrong. Prediction error treats every state alike; the task loss, differentiated through the planner's KKT conditions, weights each error by its effect on the action. The same answer, in Q1's words: the planner exploits a model's error only where the model is wrong in a way the planner can use.
:::

## Closing
{short: CLOSING}

The model is back, learned, and used three ways. The map is lit from top to bottom.

### World models, read on the map
::: lede
A world model is a learned dynamics model used for a decision: rows 2 and 3 of the map, under the industry's name.
:::

::: table center
| the use | its name in this lecture | 2026 instances |
|---|---|---|
| plan in it, first action only | Q1, Version 3; Q4, Version 4 | V-JEPA 2, TD-MPC2, LeWorldModel |
| train a policy inside it, by imagination | Way 1, Dreamer | DreamerV3; VLA post-training (WMPO, World-Env) |
| make data for a model-free learner | Way 3, Dyna | Interactive World Simulator (RSS 2026) |
| ==evaluate a policy before deployment== | ==not on the map until now== | WorldGym, WorldEval; Gemini Robotics inside a Veo simulator |
:::

::: reveal
::: keypoint
Three of the four uses are today's acts; ==the fourth, the model as a test bench, is a third output of the map's right column.==
:::
:::

::: note
TD-MPC2 (Hansen, Su and Wang, ICLR 2024) had a slide of its own in Q4 until 2026-12-02, "the model fitted on value, not on pixels": a decoder-free latent model trained on the next latent (with a stop-gradient on the target encoding), the reward and a TD value, planned in by MPPI with a policy prior, one configuration across 104 tasks and a 317M-parameter multitask model over 80; MuZero (Nature 2020) is the older form, value equivalence, with EfficientZero (NeurIPS 2021, 194% of mean human score on Atari from 100 000 frames) after it; R2-Dreamer (ICLR 2026) drops DreamerV3's decoder with results on a par with DreamerV3 and TD-MPC2. That is the loss story, what the model is fitted to predict, and Q4 is now the structure story, so the facts live here, where the table names it. Added 2026-11-29 at the professor's request, after a web check of the 2026 surveys (World Model for Robot Learning: A Comprehensive Survey, arXiv 2605.00080; World Models: A Comprehensive Survey, 2606.00133). Planning: V-JEPA 2 and 2.1 plan by CEM in the latent space toward an image goal; TD-MPC2 and LeWorldModel run MPC in a latent space; GPC uses the world model at deployment to rank a frozen policy's candidate actions, which is Q1's MPC with a policy prior. Imagination: the Dreamer line, and in 2026 the post-training of vision-language-action policies inside a world model (WMPO, World-Env, VLA-RFT), whose surveys name the central risk "simulator exploitation", Lecture 5's optimiser finding the model's error. Data: the Interactive World Simulator (RSS 2026, arXiv 2603.08546) is an action-conditioned pixel model trained from a moderate robot dataset; policies trained on its generated data performed comparably to policies trained on the same amount of real data, and simulated and real performance were strongly correlated. Evaluation: WorldGym combines action-conditioned rollouts with VLM scoring to assess policies in imagination before deployment; WorldArena (2026) names policy evaluation a core use; a Google DeepMind example evaluates Gemini Robotics policies inside a Veo-based world simulator. The fourth use is new to the map because the map's right column lists what the model produces, a plan or a policy; a verdict on a policy is a third product.
:::

### What is new — where the model's data comes from, and what it predicts
::: flow
- **The data** | video of the world, pre-trained once, then actions from little robot data
- !**The target** | pixels (Genie, Cosmos, a Veo simulator), latents (JEPA), values (TD-MPC2): the foil's axis in Q4, now a design choice
- **The asset** | one model shared across tasks and robots: the bill is paid once, then minutes per task
:::

::: reveal
::: keypoint
Row 2's first arrow, learn the model, no longer starts from the agent's own transitions.
==What the model should predict, the question Q4's foil raised, is now the industry's design choice.==
:::
:::

::: note
The data: V-JEPA 2 (Assran et al., Meta, June 2025, "Self-Supervised Video Models Enable Understanding, Prediction and Planning"; it had a slide of its own after Version 3+ until 2026-11-29) is Version 4 at foundation scale: a 1.2-billion-parameter joint-embedding predictor pre-trained on over a million hours of video, then V-JEPA 2-AC action-conditioned on 62 hours of unlabelled robot video, deployed zero-shot for reaching, grasping and pick-and-place on Franka arms in two labs whose data it never saw; it plans by CEM in the latent space toward an image goal, about sixteen seconds per action, executes the first action and re-plans, Version 3 verbatim, with one predictor and so no fan, and no decoder, so no pixels. Genie 3 (August 2025) and Genie 4 (October 2026) generate interactive worlds from a prompt, Waymo adopted Genie for a driving world model in February 2026; Cosmos (Cosmos 3, June 2026) is released as open-weight world foundation models for physical AI; LaLa-World (2026) conditions a latent world model on natural-language actions. The "Two ways to come by a model" slide gained its third line for this. The target: a pixel model can be watched and teleoperated through (the Interactive World Simulator runs at 15 frames a second on one GPU), a latent model cannot be watched but plans faster and is trained without a decoder (V-JEPA, R2-Dreamer), a value model (TD-MPC2, MuZero) predicts only what the planner scores. The asset: the bill slide's ten minutes against ten days becomes one pre-training against minutes per task, which is why the industry pays for it. Yann LeCun's JEPA programme, continued at AMI Labs from December 2025, is the latent camp's manifesto.
:::

### What is not new — the three failures, met again at scale
::: table center
| the failure | met again in 2026 |
|---|---|
| the staircase | a larger predictor and longer training rollouts do not extend the horizon a latent model plans over; a frozen world model plans better with a short horizon |
| the exploited model | VLA post-training inside a world model names its central risk ==simulator exploitation==; many robotic world models do not follow their actions |
| the judge | a position paper asks that world models be judged by their use in a decision, ==not by their pictures==; a benchmark asks whether they notice a policy failing |
:::

::: reveal
::: keypoint
The compounding rollout, the exploited model and the thin data return at scale.
==The answers are today's: a short horizon, a measured state, a refit, and a loss that is the decision's own.==
:::
:::

::: note
Sources checked on 2026-11-29: The Planning Limits of Latent World Models (arXiv 2609.39235), Aim Short to Reach Far (2609.30036), Do Robotic World Models Really Follow Actions? (2608.24885), WorldFailBench (2610.33565), How Should World Models Be Evaluated for Embodied Decision-Making? A Decision-Making-Centric Position (2606.15032). Each is one of Q1's or Q2's failures in 2026 clothing: the staircase and the fan (compounding), Lecture 5's optimiser-as-adversary (exploitation), and the model wrong where the data is thin (action conditioning). The position paper's thesis is Q4's: fit and judge the model for its use. Say that this is why the chapter was taught from the loop and its failures rather than from the architectures: the architectures changed in 2025, the failures did not.
:::

### The limits, named
::: lede
Model-based RL needs some kind of model, and a model is not always available.
Sometimes it is harder to learn than the policy.
:::

::: cols
::: col Learning the model takes time and data
Expressibility against tractability: ==expressive model classes are not fast==, and fast model classes are not expressive.\
A linear model fits in a line and plans in a Riccati sweep; a network fits anything and extrapolates anywhere, and a rollout compounds either's error.
:::
::: col.accent Learning a model relies on assumptions
Linearisability, continuity, smoothness, a Markov state.\
Where they fail, the model is wrong in ways no amount of data repairs, and the planner finds those ways first.
:::
:::

::: reveal
::: keypoint
Every method today chose where to trust the model: a horizon, a re-plan, a band, a branch, a planner for a policy, a convex class.
==None of them removed the need to measure the world and refit.==
:::
:::

::: note
Source p. 111, the honest slide, three bullets: "need some kind of model, not always available, sometimes harder to learn than the policy"; "learning the model takes time and data; need to balance expressibility and tractability"; "learning a model relies on additional assumptions: linearisability, continuity, smoothness". The through-line of the course since Lecture 5: respect the model's uncertainty, or an optimiser will find where it is wrong. Lecture 12 says it once more about a value function, with the escape of fresh data closed.
:::

### The map, every row covered
::: widget model-use-ladder {"lit":["all"]}
==Row 1 was Lecture 9, row 4 Lectures 8 and 10; row 2 is Q1 to Q3, row 3 is Q4.==
:::

::: reveal
::: keypoint
Lectures 7 and 9 had a model and solved it; Lectures 8 and 10 had none and sampled.
==Today the two lineages share one learned model, and each of the four earlier lectures turned up as a part: a backup, a Riccati gain, a Q-update, a pathwise gradient.==
:::
:::

::: note
The same figure as the opening with every row lit, as Lecture 9 and 10 closed on their grid filled. The sentence about the four lectures is the course's reading, not the source's: the source says "control theory can be used" (p. 21), "due to the linear LQR structure" (p. 84), "no dynamic programming" (p. 69), the pieces rather than the frame.
:::

### One loop, the use of the model changed
::: widget mdp-pictures {"mode":"ladder","start":0,"upto":5,"plates":[{"title":"Version 1","line":"collect D under π₀; fit the model; then:","formula":"\\text{plan } u_{0:H} \\text{ through } f_φ,\\ \\red{\\text{execute all of it}}","note":"the plan goes where the data is not","loop":"once"},{"title":"Version 2","line":"collect, fit, plan, execute, and:","formula":"\\red{\\text{append } (s,a,s') \\text{ to } D} \\text{ and refit}","note":"the training distribution follows the plan","loop":"refit each round"},{"title":"Version 3, MPC","line":"at every step t:","formula":"\\text{plan } u_{t:t+H} \\text{ through } f_φ,\\ \\red{\\text{execute } u_t \\text{ only}},\\ \\text{measure}","note":"re-planning helps with model errors","loop":"every step; refit every n"},{"title":"Version 3+, PETS","line":"at every step t, with an ensemble:","formula":"\\text{plan against } \\red{\\{f_{φ_i}\\}_{i=1}^E} \\text{ by particles},\\ \\text{execute } u_t","note":"the fan inside the search","loop":"every step"},{"title":"Dyna, MBPO","line":"for each real step, K times:","formula":"s ∼ B,\\ \\red{s' ∼ p̂_φ(·|s,a) \\text{ for } h \\text{ steps}},\\ \\text{learn on } (s,a,s',r)","note":"the model makes data for Lecture 8's or 10's learner","loop":"K imagined per real"},{"title":"End to end","line":"fit the model through the planner:","formula":"φ ← φ − α\\,\\red{∇_φ\\, ℓ(\\text{MPC}(x; f_φ))}","note":"the loss moves from prediction to task","loop":"per batch"}]}
Each plate fixes what the one above it broke: ==the plan left the data, the mistake stood, the rollout compounded, the mean was trusted, the search ran every step, the loss was wrong.==
Ways 1 and 2 stand beside the six plates: one differentiates the rollout, the other copies Version 3's plans.
:::

::: note
Ways 1 and 2 are not plates: Way 1 is the end-to-end plate's gradient taken through the rollout instead of through the planner's KKT conditions, Way 2 is Version 3's planner with a policy fitted to its plans. Version 4 is Version 3 over observations and shares its plate. The ladder caps at six plates, which is why.
:::

### And design optimisation returns — bilevel
::: lede
Lecture 1 optimised a wind-farm layout with a trust region and the controller held fixed; Lecture 5 designed from a fixed dataset.
Neither could touch the controller.
:::

$$\min_{p}\ c_{\text{design}}(p)+\sum_t c\big(x_{t+1},u^*_t;p\big)\quad\text{s.t.}\quad u^*_{0:T-1}=\argmin_u\sum_t c\big(x_{t+1},u_t;p\big),\quad x_{t+1}=f(x_t,u_t;p)$$

::: reveal
::: keypoint
The inner problem chooses the controller for a design $p$; the outer pays a design cost as well and chooses $p$ knowing it will be controlled optimally, through the derivative of the inner $\argmin$ that Q4 supplied.
==Design and control, optimised together==: turbine layout with its yaw controller, furnace geometry with its recipe.
:::
:::

::: note
This slide is the course's own, not the source deck's; the source supports it with the building result (pp. 55–56) and p. 128's "HVAC control, possibly WONIK". Lecture 1's trust-region widget solved the wind-farm layout by a staircase of convex problems with the controller fixed; here the controller stops being fixed, and the derivative through its argmin is the one Q4 derived.
:::

### What Lecture 12 inherits — the loop without new transitions
::: algorithm Version 2, with one line struck and one moved to the end | what Lecture 12 inherits
[run] a behaviour policy to collect $\mathcal D=\{(s,a,r,s')_i\}$ // a fixed log, collected by someone else
[repeat]
  [fit] a model, a value or a policy on $\mathcal D$
  [plan] or improve the policy
  ! [append] $\red{\cancel{\{(s,a,s')_j\}\ \text{to } \mathcal D}}$ // struck out: no new transitions during training
[execute] on the real system, once, after training // deploy
---
every method today let the world correct the model; Lecture 12 removes that line and asks what survives
:::

::: reveal
::: small
Lecture 12 asks how to improve a policy from a log that will never grow, where a wrong prediction can no longer be checked by trying it.
Q2's $\sigma_m$ returns there as a penalty: MOPO and MOReL subtract the ensemble's disagreement from the imagined reward.
:::
:::

::: note
Lecture 12's opening says "Lectures 8–11 could collect new transitions during learning; now the training log is fixed". The struck line is Version 2's line 5, the line every version and every way of today relied on. Trust regions, conservative objectives and short rollouts all manage unreliable extrapolation in different ways; an analogy between them is not a guarantee.
:::

### Notation — the symbols of this lecture
{sub: and where they differ from Lectures 9 and 10}
::: table center
| Symbol | Meaning | Symbol | Meaning |
|---|---|---|---|
| $f$, $\hat f$, $f_\phi$ | true, fitted, parameterised dynamics | $x,u,k$, $\hat a,\hat b$ | the heater's state, control, gain; its fitted model |
| $\pi_0$, $\pi_f$ | base policy; the plan read as a policy | $\sigma_s^2$, $\sigma_m^2$ | the system's noise; model uncertainty |
| $\mathcal D$, $\mathcal B$ | transition dataset; replay buffer | $H$, $h$, $K$; $T=H$ | horizon; branch length; imagined updates |
| $E$, $n$, $L$, $M$ | ensemble size; refit period; GP window; samples | $\rho$, $\epsilon$; $B$, $c$ | amplification per step; one-step error; the bend |
| $\hat x_t,\hat u_t$, $k_t$, $\Sigma_t$ | GPS's nominal plan, offset, controller noise | $\lambda$, $\kappa_t$, $\delta$ | GPS's multipliers, penalty weight, radius |
| $\mathrm{MPC}(x;C,f_\phi)$ | the planner as a function of the state | $\ell$, $L$; $J$ | task loss; prediction loss; the return or cost |
| $z$, $o$, $g_\psi$ | latent, also the QP's variable; observation; encoder | $Q,q$, $A,b$; $P$ | the QP's cost and constraint; NAF's curvature |
:::

::: note
p(τ) is a trajectory distribution and p̄(τ) the previous round's. Clashes to say aloud: the source writes θ for the model and the policy alike, this deck writes φ for every model, the one-number planner's parameter included, and θ for every policy; k is the heater's gain and k_t GPS's feed-forward offset; PLATO's fixed weight is written β so that λ stays GPS's multiplier; L is the prediction loss in Q4 and the GP's window in Q2; z is the latent state and the QP's stacked variable; Q is NAF's value on the hazard slide and the QP's cost matrix in Q4. The ensemble size is E and the refit period n, so N is free for sample counts and B is the heater's band edge; GPS's penalty weight is κ_t because μ was PILCO's state mean, the GP's mean and NAF's action; Σ_t is PILCO's state covariance and GPS's controller noise; the ICNN's layers h_i and biases b_i reuse the branch length h and the QP's b. The ensemble's σ_m is Lecture 5's; the GP's is Lecture 4's.
:::

### Reading guide — choose how much of the learned model to trust
{sub: one main idea to explain, one comparison, one application}

| Role | Read or revisit | Question to answer |
|---|---|---|
| **Core** | [Janner et al., *When to Trust Your Model* (NeurIPS 2019)](https://arxiv.org/abs/1906.08253); Chua et al., PETS (NeurIPS 2018) | Why start short model rollouts from real states, and why plan against an ensemble? |
| **Compare** | Deisenroth and Rasmussen, PILCO (ICML 2011); [Amos et al., *Differentiable MPC* (NeurIPS 2018)](https://arxiv.org/abs/1810.13400) | A model that carries its uncertainty against a planner trained as a policy: what does each give up? |
| **Apply** | The heater through the four questions; Chen, Shi and Zhang (ICLR 2019) on a building | Does a better prediction score imply a better controller? |
| **Frontier** | [the 2026 survey of world models for robot learning](https://arxiv.org/abs/2605.00080) | Which of the four uses does each world model you meet serve, and which failure of Q1 or Q2 does it still face? |

::: keypoint
Derive the Version 1 to 3 escalation and the KKT derivative first; then compare PILCO, MBPO and differentiable MPC as three answers to model error.
Brunton and Kutz, *Data-Driven Science and Engineering*, is the reference for system identification, Koopman operators and DMD.
:::

### Model-free RL learned to act by deleting the model. Model-based RL learns it back, and chooses where to trust it.
{layout: standout}

Fit a model and plan in it; collect where the plan goes; re-plan every step; carry the uncertainty;\
teach a policy from it three ways; build the dynamics in as structure.\
Each fixed what the one before it broke.

### Questions?
{layout: standout}

Lecture 9 had the model; Lectures 8 and 10 did without it; today learned it.\
Explain why Version 1 fails and what each of Versions 2, 3 and 3+ repairs.\
Then say which earlier lecture each of the three ways continues, and what an inductive bias changes.\
Next, remove new interaction during training.
