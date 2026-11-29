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
  Finally fit the model for the task rather than for prediction. The heater of Lectures 9 and 10
  runs through every act, with its model now unknown.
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
  - Fit it for the task?
---

### Model-Based Reinforcement Learning
{layout: title}

### The two detours, set aside twice
::: block Lecture 8, the first idea | the counted model
*Count how often each transition happened and the model is a table of fractions; then value iteration.*\
*Errors in the model compound through planning, and a full kernel has far more numbers than the thing we act on.*
:::

::: reveal
::: block Lecture 10, the honest detour | system identification
*To act we only need the controller, and here a whole dynamics model is estimated first and then trusted as if it were true.*
:::
:::

::: reveal
::: keypoint
Both lectures set the model aside for the same reason: it is a detour, and a wrong one compounds.
==Neither said the detour was worthless; today asks what it is worth.==
These slides follow this course's original Lecture 11 deck, called "the source" below; its figures are redrawn here.
:::
:::

::: note
The first quotation is the verdict of Lecture 8's counting-model slide, which ended "Lecture 11 returns to this branch once the learned model can carry its weight". The second is Lecture 10's opening foil, where least squares on (A, B) followed by the Riccati recursion was called valid and then set aside because the policy, not the model, is what acts. Today the question is turned round: when is the model worth estimating anyway? The answer is on the next slide, and it is a number of days. Source pp. 11–12 restate Lecture 10's objective with p(s_{t+1}|s_t,a_t) in red and ask "what if we know the dynamics; can we utilise this knowledge to optimise the policy?". The two detours are this course's way of asking the same question.
:::

### The bill for deleting the model
{sub: Nagabandi, Kahn, Fearing and Levine, "Neural Network Dynamics for Model-Based Deep RL with Model-Free Fine-Tuning" · ICRA 2018}

::: paper
- Why it is here | The one number that justifies the lecture: ten minutes against ten days, drawn next.
- What it is | A Berkeley robotics paper: a network dynamics model, MPC on it, then model-free fine-tuning.
- Why it matters | The hybrid reaches the model-free score about ten times sooner; the pure model-based part takes minutes.
:::

::: small
**What breaks** — a model-free learner pays for every transition in real time, and a robot has few hours in it.
**The change** — fit a network to the transitions and plan in it; hand the model-based policy to a model-free learner to finish.
:::

$$\min_\phi\ \sum_{\mathcal D}\tfrac12\big\lVert(s_{t+1}-s_t)-\red{\hat f_\phi(s_t,a_t)}\big\rVert^2,\qquad \hat s_{t+j+1}=\hat s_{t+j}+\hat f_\phi(\hat s_{t+j},a_{t+j}),\quad a_{t:t+H}=\argmax_a\sum_j r(\hat s_{t+j},a_{t+j})$$

::: reveal
::: keypoint
The model predicts the change of state, and the plan is the model composed with itself.
Writing $\hat f$ for the next state or for its change is the same model; the deck follows each paper.
==Every transition the model-free learner needs is paid for in real time; when real time is what is scarce, a model is worth estimating, wrong or not.==
:::
:::

### The bill, drawn
::: widget plan-pictures {"mode":"bill"}
The cheetah's cumulative reward against environment steps, on a log axis.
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
**Learning** fits a ==general-purpose model== to what was observed.
:::
:::

::: reveal
::: keypoint
A known model serves two consumers: it can ==plan a sequence of actions==, and it can ==derive a policy.==
Both are on the next slide; they are Acts 1 and 2, and Act 3 asks how the model should be fitted for either.
:::
:::

::: note
Source p. 13, verbatim in its three examples of a known model and its two ways of learning one. The punchline, also the source's, is that knowing the dynamics helps with (1) planning a sequence of actions and (2) deriving a policy; the first is Act 1, the second Act 2.
:::

### The map of model use — four rows
::: widget model-use-ladder {"lit":["oc","mf"]}
Four rows from data to a decision, in the source's own figure.
Row 1 is Lecture 9, the model handed to us; ==row 4 is Lectures 8 and 10, the model deleted and data wired to a policy.==
:::

::: reveal
::: keypoint
Today lives on rows 2 and 3: a model fitted to data, then planned in or turned into a policy; then a model built into the learner itself.
==The right-hand column is the point: a model can produce a plan or a policy, and a policy alone cannot plan.==
:::
:::

::: note
Source p. 2, the organising figure of the whole deck, walked one highlight at a time on pp. 3–8: row 1 lit "Linear dynamic systems and control" (Lecture 9), row 4 "Model-free RL" (Lectures 8 and 10), then row 2's three arrows in turn (learn the model; model to planning; model to policy), then row 3 ("end-to-end"). This figure opens each act with the current arrow lit and closes the lecture with everything lit; it is the tracker, and it moves.
:::

### Learning route — one loop, and what goes wrong with it at every step
::: lede
Fit a model and plan in it; collect where the plan goes; re-plan after every measurement; carry the model's uncertainty.
Then learn a policy from the model three ways, and finally fit the model for the task rather than for prediction.
Each step is forced by the failure of the one before it, and every failure is watched on the heater.
:::

::: small
**Bring from Lecture 9:** the plan against the feedback law, the Riccati gain, $u=-Kx$.
**Bring from Lecture 10:** the deterministic gradient, the chain rule through the action; replay; SAC as the learner.
**Bring from Lectures 2, 4 and 5:** a posterior instead of a point, the GP, the optimiser that exploits a surrogate's error.
**Bring from Lecture 1:** the Lagrangian and duality, convexity, the trust region.
:::

::: reveal
::: keypoint
The heater of Lectures 9 and 10 runs through all three acts, with its model now ==unknown==.
$x_{t+1}=x_t+u_t$, cost $x^2+u^2$, Riccati gain $0.618$.
Every demo fits the heater's model from transitions and is read against that gain.
Today's heater is Lecture 9's only inside a band around the origin, where its data will be collected.
Past the band's edge it is pulled back toward the origin by the square of the distance past the edge.
$x_{t+1}=x_t+u_t-c\,\mathrm{sign}(x_t)\max(0,|x_t|-B)^2$ is every demo's heater today.
Nothing in the band's data tells the fitted model about the bend.
:::
:::

::: note
The heater's bend, stated once and used everywhere: B = 1.2 and c = 0.35, so x′ = x + u − 0.35·sign(x)·max(0, |x| − 1.2)². Inside the band it is exactly Lecture 9's heater; at u = 0 the next state is 1.78 from x = 2, 1.90 from 2.8 and 1.87 from 3, the map topping out near 1.91 at x ≈ 2.6, so the heater saturates. The function lives in deck/widgets/_heater.js and every heater widget of this chapter loads it (system identification, the cluster, the rollout, the fan, Dyna, the task fit); the plan-twice picture is Lecture 9's widget handed the number this heater gives. Measurement noise is not part of the truth and each demo states its own in its header: sd 0.15 for identification, 0.02 for the rollout, 0.05 for the fan, 0.08 for the cluster, 0.1 for the task fit, none for Dyna.
The acts fall where the problem changes and none is announced in advance: the plan goes where the data is not, then cannot correct itself, then compounds the model's error, then trusts the model's mean (Act 1, Versions 1 to 3+); a search at every step is a search at deployment, so a policy is wanted, and each of the three ways to one fails differently (Act 2); every version and every way fitted the model on a loss that knows nothing of the task (Act 3). Each act's last slide names the problem it leaves. Derivations are in the body, one line per press, right after the idea they support.
:::

## Act 1 — plan in the learned model
{short: ACT 1, num: Act 1}

**Q1.** Fit a model to transitions and plan in it.\
What goes wrong, and what does each repair cost?\
**Q2.** And when the plan is only as good as the model's guess, how far should it trust it?

### Version 1 — fit the model, then plan
{q: 1}

::: qstrip
:::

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
Four lines, and the question the source asks under them: ==does it work?==
:::
:::

::: note
Source p. 18, the box verbatim with its four margin labels. The source then answers twice, "yes" (p. 19, classical system identification) and "no" (p. 23, distribution mismatch), and the next two slides follow that order. On the heater the plan is the finite-horizon LQR plan computed on the fitted (â, b̂), which the next slide fits.
:::

### Yes — this is system identification, and Lecture 9 applies
::: widget heater-model {"mode":"fit"}
A random base policy excites the heater; least squares fits $x'=\hat a x+\hat b u$ and the Riccati recursion turns the fit into a gain.
==With a handful of noisy transitions the gain wanders; with enough it settles at $0.618$, the truth being $a=b=1$ near the origin.==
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
The true next-state map in red, the data in green where the base policy went, the fitted line in blue.
Inside the cluster the line is excellent; ==a plan sent toward a target beyond the band walks along the line, out of the cluster, where the truth has left it.==
:::

::: reveal
::: keypoint
The model was fitted under $\pi_0$ and is evaluated under the plan: $p_{\pi_f}(s_t)\neq p_{\pi_0}(s_t)$, where $p_\pi(s_t)$ is where $\pi$ puts the system at step $t$ and $\pi_f$ is the plan read as a policy.
==The optimum found is optimum in the model's perspective==, and worse with a freer model class, which extrapolates more wildly where there is nothing to fit.
:::
:::

::: note
Source p. 16 ("works for only exceptionally simple cases, only when the constructed model generalised well over the entire state space; the effect of distributional shift makes the naive approach unsuccessful in many cases") and p. 23, the same Version 1 box answered: p_{π_f}(s_t) ≠ p_{π_0}(s_t), "the determined optimum action is only optimum in the trained model's perspective", "distribution mismatch becomes exacerbated as we use more expressive model classes". This is Lecture 5's optimiser-as-adversary with time added: the planner prefers the actions whose predicted outcomes are optimistic, and those lie where the model has no data to be right. The widget's heater bends outside the band where the base policy explored; the fitted line does not know that.
:::

### Version 2 — collect where the plan goes
::: algorithm Version 2, iterative model building and open-loop planning | input a base policy $\pi_0$; output a plan
[run] $\pi_0$ to collect $\mathcal D=\{(s,a,s')_i\}$ // experiencing
[repeat]
  [fit] $\hat f(s,a)$ to minimise $\sum_i\lVert\hat f(s_i,a_i)-s'_i\rVert^2$ // model fitting
  [plan] through $\hat f(s,a)$ to choose the actions // model-based planning
  [execute] those actions
  ! [append] $\red{\{(s,a,s')_j\}\ \text{to } \mathcal D}$ // collecting data: one line added, and the loop closes on the fit
---
the model is wrong where the plan goes, so go there and bring the transitions back; data aggregation, DAgger: let the learner drive and add what it meets to the training set, here for dynamics
:::

::: reveal
::: keypoint
The training distribution now follows the plan: after a few rounds, $p_{\pi_f}$ is what $\hat f$ was fitted on.
==And it still executes a whole plan before it looks.==
:::
:::

::: note
Source p. 24: the Version 1 box with line 5 added and a loop arrow from it back to line 2, "can we make p_{π_f}(s_t) = p_{π_0}(s_t)? We need to collect data from p_{π_f}(s_t) that describes how the system actually moves". The idea is DAgger's, applied to the dynamics rather than to a policy. The next slide is p. 25's question, "what if we make a mistake?".
:::

### What if we make a mistake in the middle of the plan?
::: widget plan-pictures {"mode":"lane"}
A car on a road, and the plan computed once from the fitted model.
The plan veers, and because it is executed to the end ==nothing in it can notice the lane going by.==
Replan after each step and one small correction brings the car back.
:::

::: reveal
::: keypoint
Open-loop execution has no channel through which a measurement can change anything.
==Lecture 9's plan-against-feedback picture, with the error now coming from the model rather than from a disturbance.==
:::
:::

::: note
Source pp. 25–26, the two car pictures: the green arrows leaving the lane through the top of the frame, then two cars overlaid with a small correction arrow and the caption "REPLANNING HELPS WITH MODEL ERRORS" in red across the road. Lecture 9 drew the same contrast on the heater: a plan computed once against a rule used after each measurement.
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
two loops, as the source draws two arrows: the inner one re-plans at every step, the outer one refits the model every $n$ steps
:::

::: reveal
::: keypoint
MPC, model predictive control: plan a short horizon, apply the first action, measure, plan again.
It is Lecture 9's optimal control run on a learned model; nothing in the solver changes, only the constraint is fitted.
The more you re-plan, ==the less perfect each individual plan needs to be.==
Shorter horizons suffice, and even a crude search often works: sample action sequences at random and keep the best.
:::
:::

::: note
Source p. 26: the box with its two loop arrows, the blue inner one back to step 3 and the green outer one "every N steps" back to step 2, and the three bullets under the picture, verbatim on the slide's second line. MPC is the whole of model predictive control in one line: optimise a short horizon, apply the first action, measure, optimise again. On the heater the inner plan is the finite-horizon LQR plan on (â, b̂) and the measurement is the true heater's next state.
:::

### Plan twice — first from a prediction, then from a measurement
::: widget heater-pictures {"mode":"feedback","x0":3,"measured":0.366}
The fitted model says $x'=x+u$; from $x_0=3$ a two-step plan applies $u_0=-1.5$, predicts $x_1=1.5$ and holds $u_1=-0.75$ ready; the real heater, already bending at $x=3$, lands at $0.37$.
Reusing the plan's second action overshoots past zero; ==re-planning from $0.37$ with one stage left, Lecture 9's $u=-x/2$, reads $u_1=-0.18$ and lands closer at a tenth of the cost.==
:::

::: reveal
::: keypoint
Re-planning corrects the starting state of the next plan; it does not correct the model.
==Refitting corrects the model; those are two different updates, the inner and the outer loop.==
:::
:::

::: note
Ask for the prediction before pressing: should the next plan start from the predicted 1.5 or the measured 0.37? The measured value is the shared heater's own number, 3 − 1.5 − 0.35·(3 − 1.2)² = 0.366. From it the one-step rule gives u = −x/2 = −0.18 and lands at +0.18, a last-stage cost x₂² + u₁² of 0.067; the stale continuation −0.75 lands at −0.38, cost 0.71. This is Lecture 9's own feedback picture re-read with this chapter's numbers: there the deviation was a disturbance pushing the error up, here it is the bend the fitted line does not know, pulling the state back, and MPC treats both the same way, by measuring. The old two-action temperature thread of this chapter is gone; the heater's gain demos carry the thread instead, as in Lecture 10.
:::

### What "plan through the model" computes
At the measured state $s_t$, compare candidate action sequences on the learned dynamics and the same objective.\
A reward is paid after the action, Lecture 8's $r_{t+1}$; it is written $r(s,a)$ when the state and action name it, $\hat r$ if it too is learned.\
Reward is minus Lecture 9's cost $c$, so maximising $\hat J$ and minimising $\sum_t c$ are the same search.

$$\hat J(a_{t:t+H-1})=\sum_{j=0}^{H-1}\hat r(\hat s_{t+j},a_{t+j}),\qquad \hat s_t=s_t,\quad \hat s_{t+j+1}=\hat f(\hat s_{t+j},a_{t+j})$$

::: table center
| the inner search | what it does |
|---|---|
| random shooting | sample many sequences, roll each through $\hat f$, keep the best |
| cross-entropy method, CEM | sample sequences from a Gaussian, keep the best few, refit the Gaussian to them, repeat |
| gradient-based, iLQR | differentiate $\hat J$ through $\hat f$, or linearise $\hat f$ along the plan and solve Lecture 9's LQR |
:::

::: reveal
::: keypoint
Whatever the search, the plan is a rollout: ==$\hat f$ composed with its own output==, $H$ times.
That composition is where the next problem lives.
:::
:::

::: note
Source p. 28 reproduces Nagabandi's Algorithm 1 and equation (4): the model predicts the difference s_{t+1} − s_t rather than the next state, and the planner's rollout composes f̂ with itself, ŝ_{t'+1} = ŝ_{t'} + f̂(ŝ_{t'}, a_{t'}). Random shooting is what that paper uses, and p. 26's third bullet says why it is enough under MPC. iLQR is the planner GPS uses in Act 2, which is why it is named here.
:::

### The staircase — predicted boxes replace data boxes
::: widget plan-pictures {"mode":"staircase"}
To predict $k$ steps ahead, apply the one-step model to its own outputs.
Row by row the blue data boxes are replaced by green predicted ones, until ==the input is made of random variables and almost no data.==
:::

::: reveal
::: keypoint
The $k$-th prediction is $\hat x_{t+k}=\hat f(\hat x_{t+k-1},\dots,\hat x_{t+1},\,x_t,\dots;\ u_{t+k-1},\dots)$: ==the first group is the model's own guesses, the second is data.==
The source's model reads a window of five past values; a one-step model reads one, and the replacement is the same.
The guesses are numbers carrying an error for now, and random variables once the model carries a spread, four slides on.
:::
:::

::: note
Source pp. 37–38, the GP-NAR staircase and its equation form, with the bottom line's bracket "R.V.s | Data" copied onto the slide. The source introduces it for a non-linear auto-regressive GP model with an L-step window; the mechanism is the same for any one-step model: the k-step prediction conditions on its own earlier predictions. The next slide runs it on the heater and the one after bounds it.
:::

### What a rollout does to the model's error
::: widget rollout-drift {"seed":17}
The heater, a base policy that explored a band around the origin, and a linear model fitted inside it.
Left: the model is ==exact where the data is== and wrong outside.
Middle: rolled out open loop, it walks out of the band and stays out.
Right, on a log axis: the open-loop error climbs by two decades; ==re-measuring the state each step keeps it at one step's worth.==
:::

::: note
The widget's own verification is in its header: at the default reach, a plan that sends the model's rollout to |x| ≈ 2.1, the open-loop error at the horizon is more than a hundred times the re-planned one, a factor the caption does not quote so that the lecturer reads it off the screen. The re-planned error is the one-step error at the true state: at the noise floor while the truth is inside the band, the size of the bend while it is outside, and back down as soon as it returns; it never compounds. The slider sets how far the plan goes: a plan that stays inside the band leaves both errors at the fit's floor, the open-loop one compounding the fit's 0.2 % error in â linearly, as the next slide's ρ = 1 case says; the further past the band's edge the plan goes, the more decades the open-loop error climbs. This is the mechanism behind p. 26's "can use shorter horizons": the model is trustworthy for a few compositions and not for many.
:::

### Why the error grows — count the propagation
{math: compact}

Let the one-step model error be at most $\epsilon$, and let the true dynamics amplify a state difference by at most $\rho$ per step.\
For the same actions and $e_0=0$:

$$\begin{aligned}
e_{t+1}&\le \rho\,e_t+\epsilon &&\red{\scriptstyle\text{last step's error, amplified, plus a fresh one}}\\
\step{1}{}&\step{1}{\;\Longrightarrow\quad e_H\le\epsilon\sum_{j=0}^{H-1}\rho^j=\epsilon\,\frac{\rho^H-1}{\rho-1}} &&\step{1}{\red{\scriptstyle\text{unroll: geometric in } \rho}}
\end{aligned}$$

::: reveal
::: keypoint
With $\rho>1$ the bound grows geometrically in the horizon; with $\rho=1$ linearly, $e_H\le H\epsilon$; with $\rho<1$ it stays bounded.
==Exponential growth is not universal; it is what an unstable or expansive system does to a small error.==
On the heater $\rho=1$ inside the band; the bend outside, where $\epsilon$ stops being small, is what drove the previous slide's error up.
:::
:::

::: note
For ε = 0.1: ρ = 1 gives 0.1, 0.3, 0.5 after 1, 3, 5 steps; ρ = 2 gives 0.1, 0.7, 3.1. ρ is the same closed-loop factor the Way 1 heater slide uses. The bound assumes the error and the amplification limits hold along the rollout, which they stop doing once the state leaves the data, so the real drift of the previous slide is worse than the bound. The heater has ρ = 1 under the plan's closed loop only if the gain is right, and the open-loop rollout of the previous slide has no gain at all.
:::

### The flaw that is left — the plan acts on the model's mean
::: lede
Version 3 takes the actions believed good in expectation under the fitted model.
It has no reason to doubt the model where the model has never seen data, so it explores nothing and trusts everything.
:::

Split the error of predicting the next state $Y$ from $X=(s,a)$, as Lecture 0 split uncertainty:

$$\begin{aligned}
\E\lVert Y-\hat f(X)\rVert^2&=\E\lVert Y-f(X)+f(X)-\hat f(X)\rVert^2 &&\red{\scriptstyle Y=f(X)+\varepsilon,\ \text{add and subtract the truth}}\\
\step{1}{}&\step{1}{=\E\lVert Y-f(X)\rVert^2+\E\lVert f(X)-\hat f(X)\rVert^2} &&\step{1}{\red{\scriptstyle\text{the cross term vanishes: } \E[\varepsilon\mid X]=0}}\\
\step{2}{}&\step{2}{=\sigma_s^2+\sigma_m^2} &&\step{2}{\red{\scriptstyle\text{the system's own noise, and the model's uncertainty}}}
\end{aligned}$$

::: reveal
::: keypoint
$\sigma_s^2$ is aleatoric, the world's own noise, and no model removes it; $\sigma_m^2$ is epistemic, the model's ignorance, ==large exactly where the data is sparse.==
As written $\sigma_m^2$ needs the truth $f$; the next slide estimates it from a posterior, and a planner that could see it would stop walking out of the cluster.
:::
:::

::: note
Source p. 30 (the issue in Version 3: "only take actions that are believed to give high reward in expectation; this avoids exploring the world; we need to take into account the model uncertainty") and p. 31, the decomposition verbatim, with its figure of a shaded manifold and a red ellipse "model uncertainty is high due to the lack of training data". The decomposition assumes f(X) = E[Y|X] and zero-mean conditional noise on the evaluation data. This is Lecture 0's aleatoric and epistemic split and Lecture 2's predictive variance, arriving in dynamics.
:::

### Three ways to get $\sigma_m$, all of them borrowed
{math: compact}

::: cols
::: col An ensemble, the cheap posterior
$$\begin{aligned}
p(\phi\mid\mathcal D)&\approx\tfrac1B\textstyle\sum_i\delta_{\phi_i}(\phi)\\
\step{1}{}&\step{1}{\;\Rightarrow\ p(s'\mid s,a,\mathcal D)\approx\tfrac1B\textstyle\sum_i p(s'\mid s,a,\phi_i)}
\end{aligned}$$

Each $\phi_i$ is trained on $\mathcal D_i$, drawn from $\mathcal D$ with replacement: a bootstrap resample, not Lecture 8's bootstrapping.\
Their disagreement far from the data is Lecture 5's ensemble alarm, in dynamics.
:::
::: col.accent A Gaussian process, Lecture 4's posterior
$$x_{t+1}=f(x_{t-L:t},u_{t-L:t})+\varepsilon_t,\qquad p(f\mid\mathcal D)=\mathcal N\big(\mu(\cdot\mid\mathcal D),\sigma^2(\cdot\mid\mathcal D)\big)$$

Non-parametric, so it can be non-linear; Bayesian, so updated with the latest data; probabilistic, so $\sigma_m$ comes free.\
$L$ is the window: the last $L$ states and controls are the input.
:::
:::

::: small
The third way is a Bayesian neural network: a distribution on the weights, predictions averaged over it.
:::

::: reveal
::: keypoint
All three answer the question Lecture 2 asked about a coin: ==do not carry a number, carry a belief.==
The planner can now be told where the model does not know.
:::
:::

::: note
Source pp. 32–36: Bayes by Backprop (Blundell et al., 2015; w^MLE, w^MAP, the full Bayesian prediction P(ŷ|x̂) = E_{P(w|D)}[P(ŷ|x̂,w)]), the ensemble as a sum of deltas trained on bootstrap resamples (p. 33, with three networks fanning into p(s_{t+1}|s_t,a_t)), and the GP non-linear auto-regressive model (pp. 34–36) with its three reasons for a GP, each mapped to a requirement: non-parametric for a non-linear transition, Bayesian for a non-stationary one, probabilistic for robust decisions. The GP page's right panel is Lecture 4's gp-posterior picture verbatim, now a dynamics model. The GP is a posterior over functions, not a model of changing dynamics by itself: tracking a drift needs forgetting or a time input, which the source's "update with the most recent data" implies.
:::

### An uncertain input through the model — propagate by sampling
{math: compact}

After one prediction the state is uncertain, $x\sim\mathcal N(\mu_x,\Sigma_x)$. The next prediction must integrate over it:

$$\begin{aligned}
p\big(f(x)\mid\mu_x,\Sigma_x\big)&=\int p\big(f(x)\mid x,\mathcal D\big)\,p(x)\,dx &&\red{\scriptstyle\text{average the model's predictive over where } x \text{ might be}}\\
\step{1}{}&\step{1}{\text{with}\quad p\big(f(x)\mid x,\mathcal D\big)=\mathcal N\big(\mu(x\mid\mathcal D),\sigma^2(x\mid\mathcal D)\big)} &&\step{1}{\red{\scriptstyle\text{Lecture 4's GP predictive at a known } x}}\\
\step{2}{}&\step{2}{\approx\frac1M\sum_{m=1}^{M}p\big(f(x^{(m)})\mid x^{(m)},\mathcal D\big),\qquad x^{(m)}\sim p(x)} &&\step{2}{\red{\scriptstyle\text{intractable, so Monte Carlo: Lecture 3's sampling}}}
\end{aligned}$$

::: reveal
::: keypoint
Feeding only the mean into a non-linear model loses the spread: $\E[f(X)]\neq f(\E[X])$.
==So roll many trajectories, one sample per step, and read the mean and the spread at every horizon.==
:::
:::

::: note
Source pp. 39–40: the integral, the GP predictive mean and variance written out, "because the integral is intractable, we perform numerical approximation by using simple Monte-Carlo", then the loop for i = 1..NumSim rolling the whole chain and computing the mean trajectory and its standard deviations. PILCO (Act 2) does the same integral by exact moment matching instead of sampling; PETS (two slides on) does it by particles, one model sampled per particle per step. A two-point example for the board: X = ±1 with equal probability and f(x) = x², E[f(X)] = 1 while f(E[X]) = 0.
:::

### The fan — compounding uncertainty, drawn
::: widget plan-pictures {"mode":"fan"}
A measured trajectory on the heater, then the ensemble's rollouts from its last point, fanning as the state leaves the data.
Two spreads compound here: the state carried in from the last step, and which member predicts the next.
The three green slices are the spread at three horizons, ==each wider than the last.==
:::

::: reveal
::: keypoint
The staircase said the input becomes random variables; the fan shows what that costs.
==A planner that reads the fan knows how far it may trust a plan, and that is Version 3+.==
:::
:::

::: note
Source p. 41, the solid observed trajectory with dots, the dashed predicted trajectories spreading with the horizon and the green density slices at three future times. The widget's ensemble is eight least-squares fits on bootstrap resamples of sixty transitions in the band; its header records the spread at steps 2 and 8 of the rollout. The truth bends away because the heater leaves the band where the base policy explored, which is the same fact as the rollout-drift slide, now with the model's own estimate of its ignorance drawn.
:::

### Version 3+ — PETS plans against the spread
{sub: Chua, Calandra, McAllister and Levine, "Deep Reinforcement Learning in a Handful of Trials using Probabilistic Dynamics Models" · NeurIPS 2018}

::: paper
- Why it is here | Version 3 with the model's uncertainty inside the plan: the act's answer to its own flaw.
- What it is | A Berkeley paper: an ensemble of networks, each outputting a mean and a variance, planned over by particles.
- Why it matters | Four control tasks learned in under a hundred trials, where PPO, SAC and DDPG need one to two orders of magnitude more.
:::

::: small
**What breaks** — Version 3 scores a plan on one model's mean, which is confident exactly where it has no data.
**The change** — score the plan on many sampled futures from an ensemble, so that a plan good under one model and bad under the rest loses.
:::

$$\hat J(a_{t:t+H})=\frac1P\sum_{p=1}^{P}\sum_{j=0}^{H-1}r\big(\hat s^{(p)}_{t+j},a_{t+j}\big),\qquad \hat s^{(p)}_{t+j+1}\sim p\big(\cdot\mid\hat s^{(p)}_{t+j},a_{t+j},\red{\phi_{i(p,j)}}\big)$$

$i(p,j)$ is the ensemble member drawn for particle $p$ at step $j$, a sampled trajectory under a sampled model.


::: reveal
::: keypoint
The plan is scored on the average over particles, each a sampled future under a sampled member.
==A sequence that looks good under one member alone loses: Lecture 5's rule, score on the whole ensemble.==
:::
:::

### Algorithm — PETS, Version 3's loop with the fan inside the search
::: algorithm PETS, probabilistic ensembles with trajectory sampling | input $B$ networks, horizon $H$, particles $P$; output actions, one at a time
[run] a base policy and collect $\mathcal D$
[repeat]
  [fit] $B$ models $p(s'\mid s,a,\phi_i)$, each on a bootstrap resample // the ensemble's disagreement is $\sigma_m$, each member's variance is $\sigma_s$
  [repeat] at each step $t$
    ! [plan] by CEM over $a_{t:t+H}$, scoring each sequence by $P$ particles, sampled trajectories that $\red{\text{re-sample a model } \phi_i \text{ at every step}}$ // trajectory sampling: the fan, inside the search
    [execute] the first action, observe $s'$, append to $\mathcal D$
---
one member per particle per step, so no particle can stay inside the member that flatters the plan; the average over particles is what the search sees
:::

::: note
Source pp. 42–43: Figure 1's caption, "a probabilistic ensemble whose disagreement far from data captures epistemic uncertainty, each member a probabilistic network capturing aleatoric uncertainty; trajectory sampling re-samples each particle per step to horizon T; planning by MPC". The learning curves: cartpole in 3000 steps, 7-DOF pusher and reacher, half-cheetah in 400 000, "for all tasks, our algorithm learns in under 100K time steps or 100 trials", with PPO, SAC and DDPG at convergence as dashed lines reached in a small fraction of their samples. One time step is 0.01 s. Version 3+ ends Act 1's repairs of the plan; the next two slides are the source's Version 4, the same loop over images.
:::

### Version 4 — the same loop over observations
::: lede
The observation may be an image: high-dimensional, redundant, partially observed.
One frame stands in for the state for now; Dreamer will read the history, Lecture 3's filtering.
Three models are then learned at once, and only one of them is dynamic.
:::

::: flow
- $p(o_t\mid s_t)$ | observation model, high-dimensional, static
- !$p(s_{t+1}\mid s_t,a_t)$ | transition model: low-dimensional, dynamic
- $p(r_t\mid s_t,a_t)$ | reward model
:::

::: reveal
With a deterministic encoder $s_t=g_\psi(o_t)$ the three fit together as one objective, Lecture 6's reconstruction plus prediction:

$$\max_{\phi,\psi}\ \frac1N\sum_{i,t}\Big[\log p_\phi\big(g_\psi(o_{t+1,i})\mid g_\psi(o_{t,i}),a_{t,i}\big)+\log p_\phi\big(o_{t,i}\mid g_\psi(o_{t,i})\big)+\log p_\phi\big(r_{t,i}\mid g_\psi(o_{t,i}),a_{t,i}\big)\Big]$$
:::

::: reveal
::: keypoint
Latent dynamics, image reconstruction, reward: ==three log-likelihoods, one encoder.==
Version 4 is Version 3 with $o$ in place of $s$ and this objective in place of least squares.
:::
:::

::: note
Source pp. 44–47: the graphical model a_t → s_t → s_{t+1}, s_t → o_t, (s_t,a_t) → r_t over three frames of a robot arm; the three distributions named and characterised; the standard and latent-space objectives; p. 46's encoder, "a single-step stochastic encoder needs variational inference; a deterministic one gives s_t = g_ψ(o_t)", and "many practical methods use a stochastic encoder to model uncertainty"; p. 47's Version 4 box, identical to Version 3 over (o, a, o'). A partially observed system generally needs the history, not one image, which is Lecture 3's filtering; the slide writes the source's single-image form.
:::

### A latent space built to be planned in — Embed to Control
{sub: Watter, Springenberg, Boedecker and Riedmiller, "Embed to Control: A Locally Linear Latent Dynamics Model" · NeurIPS 2015}

::: paper
- Why it is here | Version 4 with the latent space shaped for its planner: Act 1's first sight of Act 3's question.
- What it is | A Freiburg paper: an encoder from images to a latent $z$, and a transition network that outputs local matrices $A_t,B_t$ at every step.
- Why it matters | The latent dynamics are locally linear, so each plan along a trajectory is Lecture 9's LQR, from camera images.
:::

::: small
**What breaks** — Version 4's latent model is whatever the three log-likelihoods make it, and the planner inside it faces a non-linear program.
**The change** — make the transition locally linear in the latent $z$, with $u$ the action from here on, so that each plan along a trajectory is an LQR problem.
:::

$$\hat z_{t+1}=\red{A_t}\,z_t+\red{B_t}\,u_t,\qquad (A_t,B_t)=h_\phi(z_t),\quad z_t=g_\psi(o_t)$$

::: reveal
::: keypoint
The lesson is not the architecture but the question: ==what structure should a learned model have so that planning inside it is easy?==
Act 3 asks it for the whole model.
:::
:::

::: note
Source p. 48 (Watter et al., 2015, E2C: Figure 1's encoder, transition net producing A_t, B_t, o_t, the KL to the next encoding, the decoder; Figure 2's latent spaces of AE, VAE, VAE-with-slowness and E2C against the true planar state) and p. 49 (Zhang et al., 2019, SOLAR: the four-box loop, collect rollouts, learn the representation and a global linear-Gaussian prior, infer local models, improve the policy, repeat; Version 3's loop with the model shaped for its planner). SOLAR is one sentence in the lecture, not a slide. The payload for this course is E2C's: a latent space in which the dynamics are linear is Lecture 9 made applicable to pixels, and it is Act 1's first sight of Act 3's idea, a model built to be planned in.
:::

### Version 4, at foundation scale — the world models of 2025
{sub: Assran et al., "V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning" · Meta, 2025}

::: paper
- Why it is here | Version 4's latent model trained on internet video, then planned in exactly as Version 3 plans: the loop of Act 1 at scale.
- What it is | A latent video predictor without a decoder, pre-trained on a million hours of video, action-conditioned on 62 hours of robot data.
- Why it matters | Pick-and-place on robot arms in two labs it never saw, by planning in its latent space; Genie 3 and Cosmos followed that year.
:::

::: small
**What changed** — the data (video of the world, not one robot's transitions), the model (a latent predictor $\hat z_{t+1}=f_\phi(z_t,a_t)$, no decoder, no pixels), the scale.
**What did not** — the staircase and the re-plan, one predictor and so no fan: CEM chooses the actions in the latent space and ==only the first one is executed.==
:::

$$a_{t:t+H}=\argmin_{a}\ \big\lVert \hat z_{t+H}(a)-z_{\text{goal}}\big\rVert,\qquad \hat z_{t+j+1}=f_\phi(\hat z_{t+j},a_{t+j}),\quad z_t=\red{\text{enc}_\phi(o_t)}$$

::: reveal
::: keypoint
"World model" is the industry's name for Version 4's latent transition model, and the industry arrived in 2025.
==Everything Act 1 said about a fitted model still applies to it; only the fit is bigger.==
And it still plans at every step, sixteen seconds per action: a policy would be one forward pass, which is the next act.
:::
:::

::: note
Not in the source deck, which ends around 2020; added 2026-11-28 so that the chapter meets the field where it is. V-JEPA 2 (Assran et al., June 2025): a 1.2-billion-parameter joint-embedding predictive architecture pre-trained on over a million hours of video, then V-JEPA 2-AC, action-conditioned on 62 hours of unlabelled robot video, deployed zero-shot for reaching, grasping and pick-and-place on Franka arms in two labs whose data it never saw; planning is CEM in the latent space toward an image goal, about sixteen seconds per action in the paper's report, executing the first action and re-planning, Version 3 verbatim. Beside it: DeepMind's Genie 3 (August 2025), a real-time interactive video world model from a text prompt, adopted by Waymo in February 2026 for a driving world model; NVIDIA's Cosmos family (2025, Cosmos 3 in June 2026), open-weight world foundation models for physical AI; and the 2026 surveys that name the combination a "world action model". Say what has not changed: a model that predicts latents is still composed with its own output, still wrong where its data is thin, and still re-planned every step. The decoder-free training is Act 3's thesis arriving early: the model is fitted for prediction in a space that the planner uses, not for reconstructing pixels.
:::

### Check — what re-planning buys
{q: 1}

::: quiz Version 3 executes only the first action of each plan and re-plans from the measured state.<br>Which error does this correct, and which does it leave?
- The model's parameters $(\hat a,\hat b)$ at each step; it leaves the plan's starting state as predicted
- =The plan's starting state at each step; it leaves the model's error until the outer loop refits
- Both the starting state and the model at each step; it leaves nothing for the outer loop to do
- Neither, since the actions are the same either way; it leaves the horizon as the only dial
MPC reads the true state at every step, so the next plan begins from where the system actually is, not where the model said it would be. The model itself is unchanged until the outer loop refits it, which is why the source draws two arrows. Re-planning also shortens the horizon over which the model is trusted, which is the real reason it tolerates a poor model: each plan is only ever followed for one step.
:::

### Check — why imagined rollouts stay short
{q: 2}

::: quiz Why can a long rollout of a learned model become unreliable?
- =One-step error compounds, and the rollout leaves the data
- Longer rollouts are too expensive to compute
- The discount $\gamma^H$ makes distant steps irrelevant anyway
- The dataset $\mathcal D$ cannot hold long trajectories
A model accurate to within ε per step is not accurate to within ε over fifty steps: the staircase replaces data with the model's own predictions, and the fan widens. Short rollouts branched from real states keep the model working where it is trustworthy, which is Act 2's third way. The act leaves one problem open: a search at every step is a search at deployment, and the map's right column had a second consumer.
:::

## Act 2 — learn a policy from the model
{short: ACT 2, num: Act 2}

**Q3.** A plan at every step is a search at every step, forever.\
Can the model teach a policy instead, and what does each way of teaching break?

### The second consumer — model to policy
{q: 3}

::: qstrip
:::

::: widget model-use-ladder {"lit":["two-policy"],"tag":"Act 2"}
Row 2's other arrow: the fitted model handed to a policy learner rather than to a planner.
:::

::: reveal
::: keypoint
At deployment the policy is one forward pass; ==the model stays at home.==
:::
:::

### Three ways from a learned model to a policy
::: lede
In the source's order, with the course's ancestry of each; Lecture 10's Routes were two proofs of one theorem, today's Ways are three uses of one model.
:::

::: flow
- **Backpropagate through the model** | Lecture 10's chain rule through the action, continued through $\hat f$; Lecture 9's shooting with $\theta$ as the unknowns
- **Imitate optimal control** | Lecture 9 plans in $\hat f$, Lecture 10's policy copies it, as a constrained program
- **Use data simulated by the model** | $\hat f$ supplies transitions to the untouched learners of Lectures 8 and 10
:::

::: reveal
::: keypoint
Each way is introduced by its failure, which is how the source orders them.
==Simple but unstable; needs a planner inside the model; simple but not as sample-efficient.==
:::
:::

::: note
Source p. 60: "ways to learn a policy using the learned dynamic model", the three ways with their papers (PILCO; GPS under unknown dynamics, visuomotor policies, PLATO; continuous Q-learning with model-based acceleration). The ladder is pp. 58–59 with row 2's model-to-policy arrow lit. The ancestry on the slide is this course's: the three ways map onto Lecture 9's Pontryagin view, Lecture 9 teaching Lecture 10, and Lecture 7 feeding Lecture 8. Each way is introduced below by its failure, which is how the source orders them (p. 110's summary: "simple but potentially unstable"; "an effective planning method should be used"; "simple but not as sample-efficient").
:::

### Way 1 — the model is differentiable, so differentiate through it
::: widget route-pictures {"mode":"chain"}
The policy and the model composed along the horizon; press once and ==the red backprop arrows run back through every edge, the model included.==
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

### The chain rule along the horizon, and its box
{math: compact}

$$\begin{aligned}
D_\theta a_t&=\partial_\theta\pi_\theta(s_t)+\partial_s\pi_\theta(s_t)\,D_\theta s_t &&\red{\scriptstyle D_\theta \text{ is the total derivative; the action depends on } \theta \text{ directly and through the state}}\\
\step{1}{}&\step{1}{D_\theta s_{t+1}=\hat f_s\,D_\theta s_t+\hat f_a\,D_\theta a_t,\qquad D_\theta s_0=0} &&\step{1}{\red{\scriptstyle\hat f_s,\hat f_a\text{: the model's Jacobians in } s \text{ and } a}}\\
\step{2}{}&\step{2}{\nabla_\theta J=\sum_t\big(r_s\,D_\theta s_t+r_a\,D_\theta a_t\big)} &&\step{2}{\red{\scriptstyle r_s,r_a\text{: the reward's Jacobians; every reward's sensitivity, summed}}}
\end{aligned}$$

::: algorithm Backpropagate the model into the policy | input a base policy $\pi_0$, a policy class $\pi_\theta$; output $\theta$
[run] $\pi_0$ to collect $\mathcal D=\{(s,a,s')_i\}$
[repeat]
  [fit] $\hat f(s,a)$ to minimise $\sum_i\lVert\hat f(s_i,a_i)-s'_i\rVert^2$
  ! [learn] $\theta\leftarrow\theta+\alpha\,\nabla_\theta J$, the gradient $\red{\text{through } \hat f}$ along imagined rollouts // the chain rule above
  [run] $\pi_\theta$, appending the visited $(s,a,s')$ to $\mathcal D$
---
the source's box; the lit line is the only one Lecture 10 could not write
:::

::: note
The two-line recursion is the chain rule of Lecture 10's actor continued through the dynamics, with the model's Jacobians f_s and f_a supplied by the fit (the pathwise, or reparameterised, gradient); the source writes it on p. 97 as a product of ds_{t'}/da_{t'−1} · da_{t'−1}/ds_{t'−1} factors. Discounting multiplies each term by γ^t. Two slides on it runs on the heater, where the product of Jacobians is a power of one number.
:::

### PILCO — Way 1, with the model's uncertainty carried along
{sub: Deisenroth and Rasmussen, "PILCO: A Model-Based and Data-Efficient Approach to Policy Search" · ICML 2011}

::: paper
- Why it is here | Way 1 done properly: a probabilistic model, and the policy gradient taken through it analytically.
- What it is | A Cambridge paper: a GP on the state difference, moment matching along the horizon, policy improvement by the analytic gradient.
- Why it matters | A real cart-pole swung up and balanced from 17.5 seconds of interaction, a thousandth of what earlier methods needed.
:::

::: small
**What breaks** — a point-estimate model is one of many functions through the data, and Way 1 differentiates whichever one it got.
**The change** — a GP over the dynamics; after each step only the mean and covariance of $x_t$ are kept, computed exactly for a GP (moment matching, where the fan sampled); the gradient is taken of the expected cost.
:::

$$J^\pi(\theta)=\sum_{t=0}^{T}\E_{x_t}\big[c(x_t)\big],\qquad p(x_t)\approx\mathcal N(\mu_t,\Sigma_t)\ \text{by moment matching through}\ \red{p(f\mid\mathcal D)}$$

::: reveal
::: keypoint
Way 1 kept, with the model's uncertainty carried through every step of the chain rule.
==The cost is an expectation over what the model does not know==; with a cost that rises away from the goal, a wider $p(x_t)$ is charged more, so a plan that relies on the model's guesses pays for them.
:::
:::

### Model bias — three models through nine points, and one band
::: widget route-pictures {"mode":"bias"}
Nine observed transitions; three different models that all pass through them and disagree everywhere else; one probabilistic model whose band is the disagreement.
==Model bias, PILCO's name for trusting one of the many functions that fit the data, is what a point estimate hides; the band is what PILCO plans with.==
:::

::: note
Source pp. 62–68. The model-bias figure is PILCO's Figure 1 (p. 63): "model-based methods inherently assume that the learned dynamics model sufficiently accurately resembles the real environment; model bias is especially an issue when only a few samples and no informative prior knowledge about the task are available". The model (p. 65) is a GP with input (x_{t−1}, u_{t−1}) and target the difference Δ_t = x_t − x_{t−1}; long-term prediction (p. 66) maps an uncertain input through the GP by exact moment matching, μ_t = μ_{t−1} + μ_Δ, Σ_t = Σ_{t−1} + Σ_Δ + the two cross-covariances; policy improvement (p. 67) is the full chain rule of dE_t/dθ with CG or L-BFGS. Numbers (p. 68): cart-pole from 17.5 s of interaction, at most ten trials in R^4; cart-double-pole 20 to 30 trials in R^6; unicycle about 20 trials in R^12 with 28 policy parameters; Figure 5's log-scale bar chart against eight methods from 1999 to 2010. The GP band is the σ_m of Act 1, carried through the horizon analytically rather than by particles.
:::

### Way 1 on the heater — the gradient through the fitted model
::: widget heater-model {"mode":"backprop"}
The cost of the gain $k$ under the fitted heater over a horizon $T$, and the size of its gradient against $T$.
Under $u=-kx$ the fitted model steps $x_{t+1}=\rho\,x_t$ with $\rho=\hat a-\hat b k$; while $\rho$ is inside $(-1,1)$ the gradient stays bounded, ==outside it grows geometrically with the horizon.==
:::

::: reveal
::: keypoint
The product of Jacobians is $(\hat a-\hat b k)^t$ on the heater: a geometric series that explodes exactly where the policy is bad.
==The gradient is largest where it is least trustworthy==, since an unstable closed loop has long left the data; that is what makes shooting through a policy hard.
:::
:::

::: note
The widget fixes the fitted model at (â, b̂) = (1.02, 0.95) and computes dJ/dk in closed form and by the recursion of the previous slide, which agree (see its header). The window of stable gains is (â − 1)/b̂ < k < (â + 1)/b̂, about 0.02 to 2.1. The minimum of J over k moves toward the Riccati gain as T grows. Press through T = 5, 10, 20, 40, 80 at a gain outside the window and the gradient's magnitude climbs a decade at a time.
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
Lecture 9's trajectory optimisation with the fitted dynamics as the constraint: the plan and the true motion disagree.
Add one constraint, that the actions come from a policy, and ==the optimiser and the policy are made to agree on one trajectory.==
:::

::: reveal
::: keypoint
Way 2 is Way 1 with one change: ==the policy leaves the gradient and becomes a constraint==, so the planner does the hard part and the policy copies it.
The source's promise, cashed on the guided-policy-search slide: supervised learning works very well, planning works very well with a model.
The combination works very well.
:::
:::

::: note
Source pp. 70–72, the three-stage build-up: min over u and x of Σc subject to x = f(x,u) (the dashed planned trajectory above the solid true one); then u_t = π_θ(x_t) added, with θ among the minimisers (one reconciled grey curve); then written over τ and θ (the same curve in red). The keypoint is p. 74's "why use imitation learning", nearly verbatim. The input-remapping trick from the same page, extra information at training time to learn a policy from raw observations, returns on the PLATO slide.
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

Lecture 1's Lagrangian, now iterated, and the one fact that makes the dual step cheap:

$$\begin{aligned}
\min_x f(x)\ \text{s.t.}\ C(x)=0,\qquad \mathcal L(x,\lambda)&=f(x)+\lambda\,C(x) &&\red{\scriptstyle\text{the Lagrangian; } \lambda \text{ the multiplier}}\\
\step{1}{}&\step{1}{x^*(\lambda)=\argmin_x\mathcal L(x,\lambda),\qquad g(\lambda)=\mathcal L\big(x^*(\lambda),\lambda\big)} &&\step{1}{\red{\scriptstyle\text{the dual function: minimise over } x \text{ first}}}\\
\step{2}{}&\step{2}{\frac{dg}{d\lambda}=\underbrace{\frac{d\mathcal L}{dx^*}\frac{dx^*}{d\lambda}}_{=\,0}+\frac{\partial\mathcal L}{\partial\lambda}} &&\step{2}{\red{\scriptstyle\text{the first term vanishes: } d\mathcal L/dx^*=0 \text{ at the argmin}}}\\
\step{3}{}&\step{3}{\lambda\leftarrow\lambda+\alpha\,\frac{\partial\mathcal L}{\partial\lambda}\Big|_{x^*(\lambda)}=\lambda+\alpha\,C\big(x^*(\lambda)\big)} &&\step{3}{\red{\scriptstyle\text{ascend the dual; no derivative through the inner solve}}}
\end{aligned}$$

::: reveal
::: keypoint
The term marked zero is the envelope argument: ==the inner optimum's own movement does not change the dual's slope.==
Act 3 will differentiate through an $\argmin$ for real; here the point is that the dual step never has to.
:::
:::

::: note
Source p. 75, the professor's own recap of dual gradient descent before GPS, with the first term crossed out: 1. find x* = argmin_x L(x,λ); 2. compute dg/dλ = dL/dλ at (x*(λ),λ); 3. update λ ← λ + α dg/dλ. Lecture 1 taught the Lagrangian and KKT; this is the algorithmic form, and GPS is this with the trajectory as x and the policy's agreement as C.
:::

### Guided policy search — the alternation
{sub: Levine and Abbeel, "Learning Neural Network Policies with Guided Policy Search under Unknown Dynamics" · NeurIPS 2014}

::: paper
- Why it is here | Way 2 made into an algorithm: trajectory optimisation, supervised learning and the dual step, by turns.
- What it is | A Berkeley paper: Lecture 9's iLQR, run on dynamics fitted as linear plus Gaussian noise around the current trajectory, teaches a neural-network policy.
- Why it matters | Five to twenty samples where three sampling-based policy searches need hundreds; the recipe behind the 2016 visuomotor policies.
:::

::: small
**What breaks** — the constrained program of the three rows cannot be solved in one go: the trajectory and the policy live in different solvers.
**The change** — alternate: optimise the trajectory with the policy's agreement as a penalty, fit the policy to the trajectory, raise the price of disagreeing.
:::

The Lagrangian of the previous slide with a quadratic penalty added, which is what "augmented" means:

$$\bar{\mathcal L}(\tau,\theta,\lambda)=c(\tau)+\sum_t\lambda_t^{\top}\big(\pi_\theta(x_t)-u_t\big)+\red{\sum_t\mu_t\big\lVert\pi_\theta(x_t)-u_t\big\rVert^2}$$

::: reveal
::: keypoint
The multipliers $\lambda_t$ price the disagreement between the plan and the policy; the penalty weight $\mu_t$ keeps the alternation stable.
==Minimise it by turns, as the dual-ascent slide did: over the trajectory, over the policy, then raise the price.==
:::
:::

### Algorithm — guided policy search, the alternation
::: algorithm Guided policy search | input $\bar{\mathcal L}$; output $\theta$
[repeat]
  [run] the current controller on the robot, collect $\{\tau_i\}$; fit local dynamics $p(x_{t+1}\mid x_t,u_t)$ // learning dynamics, refitted every round
  [plan] $\tau^*\leftarrow\min_\tau\bar{\mathcal L}(\tau,\theta,\lambda)$, by iLQR // trajectory optimisation, Lecture 9
  ! [learn] $\theta^*\leftarrow\min_\theta\bar{\mathcal L}(\tau^*,\theta,\lambda)$, by SGD, $\red{\text{supervised learning}}$ // the policy imitates the plan
  [move] $\lambda\leftarrow\lambda+\alpha\,\partial\bar{\mathcal L}/\partial\lambda\,(\tau^*,\theta^*,\lambda)$ // the dual step; the previous slide's line 3
---
read as constrained trajectory optimisation, or as imitation of an optimal-control expert; the expert's plan is penalised where the policy cannot follow it
:::

::: reveal
::: keypoint
The loop's lines: run and fit are Version 2, plan is Lecture 9, learn is supervised learning, move is the dual step.
==The optimal-control teacher adapts to the learner and avoids actions the learner cannot mimic.==
:::
:::

::: note
Source pp. 76–78: the Lagrangian and its augmented form, the three steps (τ* by iLQR, θ* by SGD, λ by the dual gradient), and p. 77's three bullets, the last of which is the keypoint's second line verbatim. Pages 83–86 give the paper's form: the constraint D_KL(p(x_t)π_θ(u_t|x_t) ‖ p(x_t,u_t)) = 0 for all t, the Lagrangian with λ_t on each KL, step 2 minimising a weighted sum of KLs, and the remark that "optimising the trajectory p(τ) automatically provides the optimum local policy p(u_t|x_t) due to the linear LQR structure". Results (p. 86): 2D and 3D insertion, octopus arm, swimming; GPS with 20 samples, or 5 with a GMM prior, reaches the iLQG-with-true-model line where REPS, CEM and RWR at 100 to 800 samples never do. The source quotes the explanation: "time-varying linear Gaussians are a reasonable local approximation for the dynamics".
:::

### What makes it work — the local controller is Lecture 9's, and the step is bounded
In GPS's stochastic form the local controller is kept near the previous one and made to agree with the policy:

$$\min_p\ \sum_t\E_{p(x_t,u_t)}\big[c(x_t,u_t)\big]\quad\text{s.t.}\quad \hl{D_{\mathrm{KL}}\big(p(\tau)\,\|\,\bar p(\tau)\big)\le\delta},\qquad p(u_t\mid x_t)=\pi_\theta(u_t\mid x_t)$$

$\bar p(\tau)$ is the previous round's trajectory distribution and $(\hat x_t,\hat u_t)$ the nominal trajectory.


$$p(u_t\mid x_t)=\mathcal N\big(K_t(x_t-\hat x_t)+k_t+\hat u_t,\ \Sigma_t\big)$$

$k_t$ is a feed-forward offset, not the heater's gain.

::: reveal
::: keypoint
The second line ==is Lecture 9's $u=-Kx$ with a Gaussian around it==, the sign folded into $K_t$.
An LQR on linear-Gaussian dynamics returns that very form, so the plan hands the local controller over for free.
The first line's ball is ==Lecture 10's trust region, in trajectory space==: each step stays where the local linear model is believable.
:::
:::

::: note
Source p. 81, the stochastic case: the objective, the KL constraint D_KL(p(τ) ‖ p̄(τ)) ≤ ε with D_KL written out, the imitation constraint p(u_t|x_t) = π_θ(u_t|x_t), and the time-varying linear-Gaussian controller. Lecture 1 measured the trust region in ‖x − x^(k)‖, Lecture 10 in KL between policies, here it is KL between trajectory distributions: the same restrict-then-step logic, third appearance. The visuomotor paper (pp. 87–91) is the same alternation with a convolutional policy from 240 × 240 images through a spatial softmax to seven torques; nine real tasks converge in about 40 samples each (Figure 7).
:::

### The teacher that watches the student — PLATO
{sub: Kahn, Zhang, Levine and Abbeel, "PLATO: Policy Learning using Adaptive Trajectory Optimization" · ICRA 2017}

::: paper
- Why it is here | Way 2 with the imitation done right: the optimal-control teacher labels the states the student will actually reach.
- What it is | A Berkeley paper: an MPC teacher that sees the full state flies a quadrotor, and a policy on camera and laser inputs learns to copy it.
- Why it matters | Training crashes stay near zero throughout, where DAgger's saturate; the final policy flies forest and canyon on observations alone.
:::

::: small
**What breaks** — the expert's states are not the learner's; DAgger, Version 2's remedy, lets the learner drive and the expert label, and a half-trained learner crashes the quadrotor while doing so.
**The change** — a KL term pulls the teacher toward the half-trained student; the teacher sees the full state and the student only its sensors: input remapping.
:::

$$\pi^t_\lambda(u\mid x_t,\theta)\ \leftarrow\ \min_\pi\ J_t(\pi\mid x_t)+\red{\lambda\,D_{\mathrm{KL}}\big(\pi(u\mid x_t)\,\|\,\pi_\theta(u\mid o_t)\big)}$$

$J_t$ is the MPC cost from $x_t$; $\lambda$ here is a fixed weight, not GPS's multiplier.

::: reveal
::: keypoint
==The only difference from ordinary MPC is the KL term==: the teacher stays near what the student would do, yet still reacts to surprises the student could not survive.
Extra information at training time, none of it needed at test time.
:::
:::

::: note
Source pp. 92–96 (Kahn et al., 2017): "the teacher can safely choose robust, near-optimal trajectories; however, this ignores that the state distribution for the teacher and that of the learner are different", DAgger's problem in control; the adaptive MPC teacher with the KL term, "the only difference with ordinary MPC is the inclusion of the KL divergence"; the learner fitted to a locally optimal π* computed without the KL term; MPC on full state, the final policy on observations only, the input-remapping trick of p. 74. Figure 2: quadrotor flight through canyon and forest with laser and camera; PLATO's flight duration above DAgger variants, Coach and plain supervision, and its average training crashes near zero where DAgger's sit at the maximum. These are the paper's empirical results, not a guarantee.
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
- What it is | Sutton's architecture: direct RL from real experience, model learning from the same experience, planning from the model.
- Why it matters | Every model-based acceleration since, MBPO included, reads as this loop with a different learner and a different rollout length.
:::

::: small
**What breaks** — Lecture 8's learner updates once per real transition and throws the model-learning opportunity away.
**The change** — learn a model from the same transitions and run the same update $K$ more times on transitions the model imagines.
:::

$$Q(s,a)\leftarrow Q(s,a)+\alpha\Big[\red{\hat r(s,a)+\gamma\max_{a'}Q(\hat s',a')}-Q(s,a)\Big],\qquad \hat s'\sim\hat p(\cdot\mid s,a),\quad (s,a)\ \text{from the buffer}$$

::: reveal
::: keypoint
Lecture 8's Q-update with the world's $(r,s')$ replaced by the model's.
==One update rule, two sources; the learner cannot tell them apart.==
:::
:::

### Sutton's triangle — learning, planning and acting
::: widget route-pictures {"mode":"triangle"}
Value or policy, experience, model, and the four arcs between them.
Lecture 8 is the direct arc; ==the way round through the model is Lecture 7's backup on a learned model.==
:::

::: note
Source p. 98: Sutton and Barto's Figure 8.1 (the triangle with acting, direct RL, model learning and planning on the arcs) and Figure 8.2 (the Dyna architecture: real experience → direct RL update and model learning; model → simulated experience → planning update; search control). "Dyna-Q integrates both direct RL and model learning, where planning is one-step tabular Q-planning and learning is one-step tabular Q-learning; potentially suitable for applications where real or historical data is insufficient to produce good models."
:::

### Algorithm — Dyna, online Q-learning that performs model-free RL with a model
::: algorithm Dyna-Q | input a learner $Q$, a model $\hat p,\hat r$, $K$ imagined updates per real step; output $Q$
[repeat]
  [act] at $s$ pick $a$ by an exploration policy; observe $r$, $s'$ // one real transition
  [fit] update the model $\hat p(s'\mid s,a)$ and $\hat r(s,a)$ with $(s,a,s',r)$ // Lecture 8's counted model, back: its backups are cheap and local here
  [learn] $Q(s,a)\leftarrow Q(s,a)+\alpha\big[r+\gamma\max_{a'}Q(s',a')-Q(s,a)\big]$ // Lecture 8, from real experience
  [repeat] $K$ times
    [sample] $(s,a)$ from the buffer of past states and actions
    ! [learn] $Q(s,a)\leftarrow Q(s,a)+\alpha\big[\red{\hat r(s,a)+\gamma\max_{a'}Q(\hat s',a')}-Q(s,a)\big],\quad \hat s'\sim\hat p(\cdot\mid s,a)$ // the same update, from the model
---
line 3 is Lecture 8 untouched; the lit line, three below it, is Lecture 7's sampled backup on an estimated model; the two lineages meet in one box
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

### The hazard, admitted by the authors of imagination rollouts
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

With $P(x)\succ0$ the maximising action is ==$\mu(x)$, analytically==: the continuous $\argmax$ solved by assuming LQR structure.
:::
:::

::: reveal
::: keypoint
The 2016 verdict on Way 3 was simple but not as sample-efficient as the others.
==Keeping the rollouts short and starting them from real states is the repair, next.==
:::
:::

::: note
Source pp. 102–109 (Gu, Lillicrap, Sutskever and Levine, 2016, "Continuous deep Q-learning with model-based acceleration"): NAF's Q = A + V with A = −½(u − μ)ᵀP(u − μ), P = LLᵀ, "guarantees that the action that maximises the Q-function is always given by μ(x)"; model-guided exploration with iLQG, which "often does not result in significant improvement for Q-learning"; imagination rollouts and the two quotations on the slide; Table 1's honestly mixed results (DDPG against NAF, e.g. peg insertion within 5% of best in 130 episodes against 690, cheetah 2390 against 1590). Page 110's summary of the three ways: backprop "simple but potentially unstable"; imitation needs "an effective planning method: iLQR, MCTS, MPC"; simulated data "simple but not as sample-efficient as other methods". The keypoint's last line is the chain's next link, p. 126's "independent of task, dependent on dataset".
:::

### The Dyna-style recipe — short rollouts from real states
::: widget route-pictures {"mode":"arrows","try":"Drag h","tryAt":"bar"}
Real trajectories with the states the buffer holds; from each, the model imagines a few steps under the current policy.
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
  ! [imagine] $s'\sim\hat p(\cdot\mid s,a)$, $r=\hat r(s,a)$, $\red{\text{for } h \text{ steps}}$ from $s$ // short, as few as one; the agent still sees diverse states
  [learn] on $(s,a,s',r)$ with the model-free learner // Lecture 8's Q-learning, or Lecture 10's SAC
---
only short rollouts are needed, because they start from every real state in the buffer rather than from one
:::

::: note
Source pp. 100–101: the recipe (collect; learn p̂; repeat K times: sample s from B, choose a, simulate s', train with model-free RL, optionally take N more model-based steps), the two bullets "only requires short (as few as one step) rollouts from model" and "algorithm can still see diverse states", and the figure of green dots on real trajectories sprouting one short blue arrow each; p. 101 lengthens the arrows and names MBA, MVE and MBPO. The widget's slider is the branch length h. The 2022–2026 form of this recipe generates the imagined transitions with a diffusion model rather than a one-step predictor: Diffuser (Janner et al., ICML 2022) samples whole trajectories from a generative model and plans by conditioning them, Diffusion World Model (Ding et al., 2024) predicts several steps at once so that the staircase's compounding is avoided, PolyGRAD and its 2026 advantage-guided successor steer the sampling with the policy; Lecture 6's generative models, returned as the source of Way 3's data. One sentence in the lecture, not a slide: the recipe is Dyna's, the generator is new.
:::

### MBPO — when to trust your model
{sub: Janner, Fu, Zhang and Levine, "When to Trust Your Model: Model-Based Policy Optimization" · NeurIPS 2019}

::: paper
- Why it is here | The recipe with its dial set by a bound: how long a branch may be before the model's error outweighs its help.
- What it is | A Berkeley paper: a probabilistic ensemble, short rollouts branched from real states, SAC trained on real and imagined data.
- Why it matters | The monotone-improvement bound links rollout length to model error and policy shift; Lecture 10's SAC is the learner inside it.
:::

::: small
**What breaks** — a long imagined rollout compounds the model's error, as Act 1 showed; Dyna's one step is safe but adds little.
**The change** — branch short rollouts from many real states, with the branch length set by how wrong the model is.
:::

$$\eta[\pi]\ \ge\ \hat\eta[\pi]-C\big(\epsilon_m,\epsilon_\pi,\red{h}\big),\qquad \eta,\hat\eta\ \text{true and model return};\ \epsilon_m\ \text{model error};\ \epsilon_\pi\ \text{policy shift since the data}$$

::: flow
- **Fit** | a dynamics ensemble on real transitions
- **Branch** | from states sampled from the real replay buffer
- **Imagine** | the current policy for $h$ steps
- !**Improve** | SAC on real and model-generated transitions
:::

::: reveal
::: keypoint
The important change is ==short, branched imagination==, not more simulation.
The branch length is chosen in the light of the model's error and of how far the policy has moved since the model was fitted.
:::
:::

::: note
The paper's bound: the true return under the policy is at least the model return minus a term growing with the rollout length, the model's generalisation error and the policy shift, so for a small enough error there is a branch length at which imagination helps. A budget for the board: 100 real states give 100 synthetic transitions at h = 1 and 500 at h = 5, the second with five times as many model compositions. Lecture 10's hand-on said MBPO trains SAC on short synthetic rollouts; this is that slide.
:::

### Way 3 on the heater — the gain from real and imagined steps
::: widget dyna-gain {"seed":2}
Lecture 10's replay learner on the heater, now given $K$ imagined updates from the fitted model for every real step.
Its target is Lecture 10's discounted gain $0.588$, not $0.618$, because this learner discounts at $\gamma=0.9$.
Raise $K$ and ==the real steps needed to reach that gain collapse==; bias the model and the gain settles in the wrong place, however large $K$.
:::

::: reveal
::: keypoint
What the model buys is ==more updates per real step, on transitions that look like real ones rather than the same real one replayed==; what it costs is the model's error, carried into the learner $K$ times per real step.
Every way so far fitted the model on a prediction loss; the next act asks whether that was the right loss.
:::
:::

::: note
The widget's header records, for seeds 1 to 3, the real steps to reach the discounted Riccati gain 0.588 within 0.04 for K = 0, 1, 2, 5, 10, 20 with an unbiased model (a twenty-fold fall from K = 0 to K = 20), and where the gain settles when b̂ is biased by 0.3 (towards the biased model's own Riccati gain 0.659, further the larger K); read the numbers off the screen. An honest control, also in the header: on this linear heater a learner given the same 1 + K update passes with no imagined data settles equally fast, and a learner given the imagined data but one pass per update gains nothing. So the slide claims what the demo shows, that the model makes the extra updates legitimate; on the maze and on the robots of the papers the imagined transitions also reach states the real data did not. The learner is ddpg-gain's quadratic critic and gain actor, unchanged; only the buffer's contents differ.
:::

### Check — the same prediction score, different policies
{q: 3}

::: quiz Two learned models have the same average one-step prediction error on the data.<br>Why can the policies learned from them perform differently?
- Because equal average error on the data guarantees equal control, so the difference is noise in training
- Because only the number of training epochs can differ once $\sum_i\lVert\hat f(s_i,a_i)-s'_i\rVert^2$ is equal
- =Because their errors sit in different states, and some states decide the action
- Because a probabilistic model always produces a better policy than a deterministic one
An aggregate prediction score hides where the errors are. Way 1 multiplies the model's Jacobians, so an error in a slope matters; Way 2 plans in the model, so an error near the planned trajectory matters; Way 3 trains on imagined targets, so an error that changes the argmax matters. None of the three fitted the model to care about any of this, which is the problem Act 3 takes up.
:::

## Act 3 — fit the model for its use
{short: ACT 3, num: Act 3}

**Q4.** Every version and every way fitted the model to predict, whatever the task.\
What if the model were fitted for the decision it has to support?

### Row 3 of the map — the model inside the learner
{q: 4}

::: qstrip
:::

::: widget model-use-ladder {"lit":["e2e"],"tag":"Act 3"}
Row 3: the model is built into the planner or the policy and fitted while the decision is learned; ==an inductive bias, a structure the model is forced to have.==
:::

::: reveal
::: keypoint
Two rows of the map fit a model and hope the planner copes; ==row 3 asks what the planner needs of the model and fits that.==
:::
:::

::: note
Source pp. 113–118, the two dividers "MBRL Lecture 4, end-to-end planning" and "MBRL Lecture 5, end-to-end policy learning", with the ladder's row 3 lit for planning and then for policy; p. 115's thesis, "the model is implicitly learned while deriving the planning strategy; the dynamic model is implicitly considered as a constraint while optimising the actions". The act takes the planning branch first (the differentiable-MPC deep-dive, pp. 124–141) and the policy branch last (Dreamer).
:::

### The loss moves from prediction to task
::: widget plan-pictures {"mode":"loops"}
Model-based: the same loop with ==a model inside the agent's box, standing in for the environment.==
:::

$$\tau^*_{1:T}=\mathrm{MPC}(x_{\text{init}};\,C_t,f_\phi)=\argmin_{x_{1:T},u_{1:T}}\ \sum_{t=1}^{T}C_t(x_t,u_t)\quad\text{s.t.}\quad x_{t+1}=f_\phi(x_t,u_t),\ x_1=x_{\text{init}}$$

::: reveal
::: keypoint
The model is usually learned by the predictive loss $L\big(x_{t+1},f_\phi(x_t,u_t)\big)$: ==independent of the task, dependent on the dataset.==
$\mathrm{MPC}(\cdot)$ maps a state to an action, which is what a policy is: treat it as a policy class and fit $\phi$ by a task loss $\ell$, what the planner did against what it should have done; here an expert's actions are available, so $\ell$ is imitation.
:::
:::

::: note
Source pp. 125–126 (the second author's deck): the two loop pictures with their table (model? no / yes; decision-making? policy function / planning method; goodness? end-to-end learning / sample-efficient), then the MPC problem with a learned f_φ and the idea, "treat MPC(·) as a policy class to cast an end-to-end learning; the model and the action are derived by minimising the task loss over θ" (the source writes θ for the model; this deck keeps θ for policies and writes φ for models). Page 128 says when: "your task is not just minimising your control objective", for instance imitation of an expert controller, "HVAC control, possibly WONIK", the furnace partner of Lecture 1.
:::

### The ledger — what is trained, and on what
::: table center
|   | **Model-free RL** | **Model-based RL** | **Differentiable MPC** |
|---|---|---|---|
| a model? | no | yes | yes |
| the thing trained | the policy $\pi(\cdot)$ | the model $f(\cdot)$ | the model $f(\cdot)$, and perhaps the cost $c(\cdot)$ |
| the loss | task loss: the return | ==model prediction loss== | ==task loss: here, imitation of the expert== |
| execution | policy | planning | planning |
:::

::: reveal
::: keypoint
The trained object is still the model and the execution is still planning.
==Only the loss moves, from prediction to task==, and that one move needs a derivative through an $\argmin$.
:::
:::

::: note
Source p. 127, the three-column table verbatim. Read against the ladder: column 2 is row 2, column 3 is row 3's planning branch. The question under the table on p. 128 is the next slide's: "is the argmin operator differentiable? If it is, is the backward fast enough?"
:::

### Differentiate a solution — first with one number
::: widget route-pictures {"mode":"onenum","try":"Drag φ","tryAt":"bar"}
A one-step planner chooses $u^*$ by minimising $\tfrac12(u-\phi)^2+\tfrac12u^2$, $\phi$ the one number its model has; the answer is $u^*=\phi/2$.
Slide $\phi$ and ==the minimiser moves at slope one half==, so a loss on $u^*$ has a derivative in $\phi$.
:::

::: reveal
::: keypoint
We never differentiated $u^*$ directly; we differentiated the condition it satisfies, $2u^*-\phi=0$, to get $du^*/d\phi=\tfrac12$.
==The KKT method is this calculation with several variables and constraints.==
:::
:::

::: note
At φ = 0 the planner outputs 0; with the expert action 1 and ℓ = ½(u* − 1)², dℓ/dφ = (u* − 1)·½ = −0.5, so φ should increase. The widget prints both derivatives as φ moves. This slide is the course's own on-ramp to the paper's derivation, which the next slide gives in the paper's notation.
:::

### Is the $\argmin$ differentiable? Partially, yes — differentiate the KKT conditions
{math: compact}

The last slide differentiated the condition $2u^*-\phi=0$; now the condition is a linear system, treated the same way.\
The subproblem, an LQR or a QP: $\min_z\tfrac12z^\top Qz+q^\top z$ subject to $Az=b$, $z$ the stacked states and controls, $\nu$ the multiplier.\
$Q,q$ the cost (not NAF's $Q$), $A,b$ the dynamics; partially: a locally unique optimum and an invertible KKT matrix.

$$\begin{aligned}
Qz^*+q+A^\top\nu^*&=0,\qquad Az^*-b=0 &&\red{\scriptstyle\text{Lecture 1's KKT conditions}}\\
\step{1}{}&\step{1}{dQ\,z^*+Q\,dz+dq+dA^\top\nu^*+A^\top d\nu=0,\qquad dA\,z^*+A\,dz-db=0} &&\step{1}{\red{\scriptstyle\text{take differentials of both}}}\\
\step{2}{}&\step{2}{\begin{bmatrix}Q&A^\top\\A&0\end{bmatrix}\begin{bmatrix}dz\\d\nu\end{bmatrix}=-\begin{bmatrix}dQ\,z^*+dq+dA^\top\nu^*\\dA\,z^*-db\end{bmatrix}} &&\step{2}{\red{\scriptstyle\text{linear in } (dz,d\nu)\text{; the forward pass's matrix}}}\\
\step{3}{}&\step{3}{\begin{bmatrix}Q&A^\top\\A&0\end{bmatrix}\begin{bmatrix}d_z\\d_\nu\end{bmatrix}=-\begin{bmatrix}\nabla_{z^*}\ell\\0\end{bmatrix}} &&\step{3}{\red{\scriptstyle\text{a second pair } (d_z,d_\nu)\text{, solved against the loss's gradient}}}\\
\step{4}{}&\step{4}{\nabla_q\ell=d_z,\quad\nabla_b\ell=-d_\nu,\quad\nabla_Q\ell=\tfrac12\big(d_zz^{*\top}+z^*d_z^\top\big)} &&\step{4}{\red{\scriptstyle\text{the parameters' gradients, from the same pair}}}\\
\step{4}{}&\step{4}{\nabla_A\ell=d_\nu z^{*\top}+\nu^*d_z^\top} &&\step{4}{\red{\scriptstyle\text{the chain rule, once}}}
\end{aligned}$$

::: reveal
::: keypoint
The backward pass is one more solve of the same structure as the forward pass.
==For an LQR that solve is itself an LQR==, its KKT system being the banded one a Riccati sweep solves.
:::
:::

::: note
Source pp. 129–131 and the appendix pp. 137–141 (from OptNet): the QP, "state the KKT conditions of a Lagrangian and take the differentials of them", the block system, "set db = I and others to 0 to read off ∂z/∂θ", the chain rule to the parameter gradients, and Module 1's forward pass τ* = LQR_T(x_init; C, c, F, f) followed by the backward pass d*_τ = LQR_T(0; C, ∇_τ* ℓ, F, 0), "ideally reusing the factorisations from the forward pass". For non-linear dynamics (pp. 132–133): reach a fixed point by iLQR, Taylor-expand to an LQR, differentiate that; the rows of tight control constraints are zeroed; and when iLQR has no fixed point, unroll the solver instead. The cost (p. 134): fixed-point differentiation's backward pass stays at about 1.5 × 10⁻² s from 1 to 128 LQR steps while unrolling grows to about 3 s at 128, two orders of magnitude. Conditions of use: a locally unique optimum, a non-singular KKT matrix, a stable active set.
:::

### A model fitted to be wrong in the right places
{sub: Amos, Jimenez, Sacks, Boots and Kolter, "Differentiable MPC for End-to-end Planning and Control" · NeurIPS 2018}

::: paper
- Why it is here | The claim of the act, measured: the loss moved to the task, through the planner's KKT conditions.
- What it is | A CMU paper: MPC as a differentiable layer, its backward pass an LQR solve, imitation experiments on LQR, pendulum and cartpole.
- Why it matters | On a non-realisable pendulum the task-fitted model predicts worse and controls better than the system-identification fit.
:::

::: small
**What breaks** — a model class that cannot be right everywhere is fitted to be right on average, which is nowhere in particular.
**The change** — fit it by the loss on what the planner does with it, through the KKT conditions of the previous slide.
:::

$$\min_\phi\ \E_x\Big[\big\lVert u_{1:T}(x;\red{\phi})-u_{1:T}(x;\phi^{\text{exp}})\big\rVert^2\Big],\qquad u_{1:T}(x;\phi)=\mathrm{MPC}(x;C,f_\phi),\quad \phi^{\text{exp}}\ \text{the expert's model}$$

::: reveal
::: keypoint
The loss is on the actions the planner produces, and the gradient reaches $\phi$ through the KKT conditions.
==On the non-realisable pendulum the identification loss ends higher and the imitation loss lower: wrong in the right places.==
:::
:::

### The same, on the heater — fit to predict or fit to control
::: widget task-vs-prediction {"seed":5}
The heater with a bend the model class cannot express, fitted twice: once to minimise prediction error, once to minimise the task loss through the planner.
Widen the spread of states the task starts from, the slider, so that it leaves the data, and ==the task-fitted model becomes a worse predictor and a better controller.==
:::

::: note
Source pp. 135–136: the two imitation losses (trajectory matching for LQR, action matching for pendulum and cartpole), Figure 3 where the model loss turns around and rises while the imitation loss keeps falling, Figure 4's pendulum results (the differentiable-MPC variants at 10⁻⁷ to 10⁻⁸ against nn at 10⁻¹ and sysid at 10⁻⁴), and Figure 5, the non-realisable pendulum: the vanilla SysID baseline settles at a SysID loss of about 0.0020 and an imitation loss of about 0.19; the task-loss method settles higher on SysID, about 0.0025, and lower on imitation, about 0.12. "Expert dynamics is outside of the real dynamics; proposed method shows less imitation loss than MBRL." The widget reproduces the shape from first principles on the shared heater: the data is the band, where the fit to predict is exact and its loss is the noise floor; the expert, the one-step planner on the truth, pulls less hard past the band because the heater already pulls back; the task-fitted model lowers a below 1, pretending the heater decays by itself, wrong in the band and right in spirit outside it. The header gives the factors at every slider setting.
:::

### A model built to be planned in — convexity, learned
{sub: Chen, Shi and Zhang, "Optimal Control Via Neural Networks: A Convex Approach" · ICLR 2019}

::: paper
- Why it is here | The other way to fit a model for its use: give it the property the planner needs, by construction.
- What it is | A Stanford paper: input-convex networks for the dynamics and the cost, so that the predictive-control problem is convex.
- Why it matters | A building controlled 11.52% more economically than with an ordinary RNN of the same accuracy; later run on a real building for weeks.
:::

::: small
**What breaks** — an ordinary network fits the plant as well, but the planner inside it solves a non-convex program and its decisions "vary dramatically".
**The change** — constrain the network to be convex in its input and put it into a cost that is convex and non-decreasing in the predicted states; then the problem is convex in the actions.
:::

An input-convex network is convex in its input by construction:

$$\begin{aligned}
h_{i+1}&=g_i\big(W_i^{(h)}h_i+W_i^{(y)}y+b_i\big),\qquad f(y;\phi)=h_k &&\red{\scriptstyle\text{layers } h_i\text{; the input } y \text{ passed through to every layer}}\\
\step{1}{}&\step{1}{f \text{ convex in } y\ \text{ if }\ W^{(h)}\ge0,\ g_i \text{ convex and non-decreasing}} &&\step{1}{\red{\scriptstyle\text{a convex non-decreasing function of a convex function is convex}}}
\end{aligned}$$

::: reveal
::: keypoint
Lecture 1's convexity, imposed on a learned model so that the planner inside it solves a convex program.
==Prediction is as accurate as an ordinary network's; the control problem is convex in the actions whenever the whole formulation preserves convexity, and then the optimiser has no non-convex fit to exploit.==
:::
:::

::: note
Source pp. 51–56: p. 51 is the professor's inductive-bias taxonomy (representation learning against constraint imposing: linearity, convexity, reversibility, submodularity, permutation invariance, stability, Markovian; desired characteristics, easy to solve, interpret, analyse, generalise), repeated on pp. 9 and 112; p. 52 ICNN's Propositions 1 and 2 (Amos, Xu and Kolter, 2017); p. 53 the convex predictive-control loop; p. 55 the building-MPC problem and Figure 4 ("ICRNN finds control actions which lead to 11.52% more energy savings", "decisions generated by conventional RNN vary dramatically"); p. 56 Bünning et al. (2021), a real room under FICNN and PICNN MPC for a week each. The claim on the slide is conditional: the problem is convex in the actions when the whole formulation preserves convexity, affine equalities included; an ICNN dynamics model alone does not make a non-linear equality constraint convex.
:::

### The current answer — the model fitted on value, not on pixels
{sub: Hansen, Su and Wang, "TD-MPC2: Scalable, Robust World Models for Continuous Control" · ICLR 2024}

::: paper
- Why it is here | Act 3's thesis in its current form: a latent model trained only on what the planner needs, reward, value and the next latent.
- What it is | A UC San Diego paper: an implicit, decoder-free world model with MPC in its latent space, one set of hyperparameters across eighty tasks, scaled to 317 million parameters.
- Why it matters | The strongest general continuous-control learner of its year; its model never reconstructs an observation.
:::

::: small
**What breaks** — V-JEPA 2 dropped the decoder but still fits its latent for prediction alone, whatever the task.
**The change** — fit the latent model on the planner's own quantities, the reward, the value and the next latent, and plan in it.
:::

$$\mathcal L(\phi)=\sum_{t}\Big[\big\lVert \hat z_{t+1}-\text{sg}\big(\text{enc}_\phi(o_{t+1})\big)\big\rVert^2+\big(\hat r_t-r_t\big)^2+\big(\hat Q_t-y_t\big)^2\Big],\qquad \red{\text{no }\lVert \hat o_t-o_t\rVert^2}$$

$\hat z_{t+1}$ is the latent model's prediction, sg stops the gradient through the target encoding, $y_t$ is Lecture 8's TD target.


::: reveal
::: keypoint
==A model is fitted for its use when its loss is the use's own quantities: value and reward, or the task loss through the planner.==
MuZero (2020) and EfficientZero (2021, 2024) did the same for tree search: a model trained to predict reward, value and policy, never the observation, and Atari learned in a hundred thousand frames.
:::
:::

::: note
Not in the source deck; added 2026-11-28. TD-MPC2 (Hansen, Su and Wang, ICLR 2024): the latent consistency term with a stop-gradient on the target encoding, a reward head, twin value heads trained on TD targets, a policy prior that warm-starts MPPI planning in the latent space; one configuration across 104 tasks from DMControl, Meta-World, ManiSkill2 and MyoSuite, and a 317M-parameter multitask model over 80 tasks. Value equivalence is the older name for the idea: MuZero (Schrittwieser et al., Nature 2020) trains its model to predict reward, value and policy only and searches it with Monte Carlo tree search; EfficientZero (Ye et al., NeurIPS 2021) reached 194% of mean human score on Atari with 100 000 frames, two hours of play, and EfficientZero V2 (Wang et al., ICML 2024) extended it to continuous control. Read against the ledger: the thing trained is still the model, the execution is still planning, and the loss is the planner's own quantities. The differentiable-MPC paper did it through the KKT conditions; these do it by choosing what the model predicts.
:::

### The policy branch of row 3 — Dreamer
{sub: Hafner, Lillicrap, Ba and Norouzi, "Dream to Control: Learning Behaviors by Latent Imagination" · ICLR 2020}

::: paper
- Why it is here | The model still fitted on Version 4's objective; row 3 because the actor is trained inside it, by imagination, as the model trains.
- What it is | A Google Brain paper: a latent world model from images, an actor trained by backpropagating imagined returns, a critic for the tail.
- Why it matters | Its third version learned 150 tasks in eight domains with one configuration, and Minecraft diamonds from scratch; Nature, 2025.
:::

::: flow
- **Infer** | a compact model state from the observation history, Lecture 3's filtering made learnable
- **Imagine** | latent trajectories and rewards under the actor, for a short horizon
- !**Learn** | the actor by the pathwise gradient through imagined rewards; the critic for the tail
:::

::: reveal
::: keypoint
Way 1 failed on long chains of Jacobians; Dreamer keeps the chain short and lets Lecture 10's critic stand in for the rest.
==Lecture 3's hidden state, Lecture 6's latent, Lecture 10's actor–critic: one feedback loop, trained together.==
:::
:::

::: note
Source p. 118 names Dreamer as the horizon of "MBRL Lecture 5, end-to-end policy learning: learn simultaneously both the dynamic model and the policy", with Heess et al.'s stochastic value gradients and the graph-network physics engines beside it; the paper itself is not in the source deck, and this is the one slide the course gives it. The λ-return mixes imagined horizons; the model is fitted on real replay by Version 4's objective in its stochastic form. Lecture 10's hand-on promised "Dreamer trains an actor and a critic in latent imagination"; this is that slide. DreamerV3 (Hafner, Pasukonis, Ba and Lillicrap, Nature 2025, "Mastering diverse control tasks through world models") keeps the loop and makes it robust with fixed hyperparameters: symlog predictions, free bits in the latent, percentile return normalisation; the actor's estimator is the score function in the discrete case. Its evidence is the breadth, over 150 tasks across eight domains without per-task tuning, and the first agent to collect diamonds in Minecraft without human data or curricula. The architecture taught here is the 2020 one; the 2025 result is why it is still taught.
:::

### Check — the loss and the planner
{q: 4}

::: quiz The differentiable-MPC paper fits a model class that cannot represent the expert's dynamics, once by system identification and once by the task loss.<br>What happened, and why?
- The task-fitted model predicted better and controlled better, because the task loss contains the prediction loss
- The two fits agreed, because $\min_\phi L$ and $\min_\phi\ell$ share the true dynamics as their minimiser
- =It predicted worse and controlled better: the error went where the controller does not care
- The task-fitted model could not be trained, because the argmin has no derivative
When the model class cannot be right everywhere, the loss decides where it is wrong. Prediction error treats every state alike; the task loss, differentiated through the planner's KKT conditions, weights each error by its effect on the action. The same answer, in Act 1's words: the planner exploits a model's error only where the model is wrong in a way the planner can use.
:::

## Closing
{short: CLOSING}

The model is back, learned, and used three ways. The map is lit from top to bottom.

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
Every method today chose where to trust the model: a short horizon, a re-plan, a band, a branch, a task loss, a convex class.
==None of them removed the need to measure the world and refit.==
:::
:::

::: note
Source p. 111, the honest slide, three bullets: "need some kind of model, not always available, sometimes harder to learn than the policy"; "learning the model takes time and data; need to balance expressibility and tractability"; "learning a model relies on additional assumptions: linearisability, continuity, smoothness". The through-line of the course since Lecture 5: respect the model's uncertainty, or an optimiser will find where it is wrong. Lecture 12 says it once more about a value function, with the escape of fresh data closed.
:::

### The map, lit
::: widget model-use-ladder {"lit":["all"]}
==Row 1 was Lecture 9, row 4 Lectures 8 and 10; row 2 is Acts 1 and 2, row 3 is Act 3.==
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
::: widget mdp-pictures {"mode":"ladder","start":0,"upto":5,"plates":[{"title":"Version 1","line":"collect D under π₀; fit the model; then:","formula":"\\text{plan } u_{0:H} \\text{ through } f_φ,\\ \\red{\\text{execute all of it}}","note":"the plan goes where the data is not","loop":"once"},{"title":"Version 2","line":"collect, fit, plan, execute, and:","formula":"\\red{\\text{append } (s,a,s') \\text{ to } D} \\text{ and refit}","note":"the training distribution follows the plan","loop":"refit each round"},{"title":"Version 3, MPC","line":"at every step t:","formula":"\\text{plan } u_{t:t+H} \\text{ through } f_φ,\\ \\red{\\text{execute } u_t \\text{ only}},\\ \\text{measure}","note":"re-planning helps with model errors","loop":"every step; refit every n"},{"title":"Version 3+, PETS","line":"at every step t, with an ensemble:","formula":"\\text{plan against } \\red{\\{f_{φ_i}\\}_{i=1}^B} \\text{ by particles},\\ \\text{execute } u_t","note":"the fan inside the search","loop":"every step"},{"title":"Dyna, MBPO","line":"for each real step, K times:","formula":"s ∼ B,\\ \\red{s' ∼ p̂_φ(·|s,a) \\text{ for } h \\text{ steps}},\\ \\text{learn on } (s,a,s',r)","note":"the model makes data for Lecture 8's or 10's learner","loop":"K imagined per real"},{"title":"End to end","line":"fit the model through the planner:","formula":"φ ← φ − α\\,\\red{∇_φ\\, ℓ(\\text{MPC}(x; f_φ))}","note":"the loss moves from prediction to task","loop":"per batch"}]}
Each plate fixes what the one above it broke: ==the plan off the data; the uncorrected mistake and the compounding rollout; the trusted mean; the search at every step; the wrong loss.==
Six plates; Ways 1 and 2 stand beside them, one differentiating the rollout, the other copying Version 3's plans.
:::

::: note
Ways 1 and 2 are not plates: Way 1 is the end-to-end plate's gradient taken through the rollout instead of through the planner's KKT conditions, Way 2 is Version 3's planner with a policy fitted to its plans. Version 4 is Version 3 over observations and shares its plate. The ladder caps at six plates, which is why.
:::

### And design optimisation returns — bilevel
::: lede
Lecture 1 optimised a wind-farm layout with a trust region and the controller held fixed; Lecture 5 designed from a fixed dataset.
Neither could touch the controller.
:::

$$\min_{p}\ \sum_t c\big(x_{t+1},u^*_t;p\big)\quad\text{s.t.}\quad u^*_{0:T-1}=\argmin_u\sum_t c\big(x_{t+1},u_t;p\big),\quad x_{t+1}=f(x_t,u_t;p)$$

::: reveal
::: keypoint
The same cost twice: the inner problem chooses the controller for a design $p$, the outer chooses the design knowing it will be controlled optimally; Act 3 supplied the derivative of the inner $\argmin$.
Turbine layout with the yaw controller that will run on it; furnace geometry with the recipe that will heat it.
==Design and control, optimised together.==
:::
:::

::: note
This slide is the course's own, not the source deck's; the source supports it with the building result (pp. 55–56) and p. 128's "HVAC control, possibly WONIK". Lecture 1's trust-region widget solved the wind-farm layout by a staircase of convex problems with the controller fixed; here the controller stops being fixed, and the derivative through its argmin is the one Act 3 derived.
:::

### What we hand on
::: algorithm Version 2, with one line struck and one moved to the end | what Lecture 12 inherits
[run] a behaviour policy to collect $\mathcal D=\{(s,a,r,s')_i\}$ // a fixed log, collected by someone else
[repeat]
  [fit] a model, a value or a policy on $\mathcal D$
  [plan] or improve the policy
  ! [append] $\red{\cancel{\{(s,a,s')_j\}\ \text{to } \mathcal D}}$ // struck out: no new transitions during training
[execute] on the real system, once, after training // deploy
---
every method today appended to $\mathcal D$ and let the world correct the model; Lecture 12 removes that line and asks what survives
:::

::: reveal
::: small
Lecture 11 leaves: a learned model used three ways; MBPO training SAC on short branched rollouts; a model fitted for its task.
Lecture 12 starts from TD3 and asks how to improve a policy from a log that will never grow, where a mistaken prediction about an unsupported action can no longer be checked by trying it.
Act 1's $\sigma_m$ returns there as a penalty: MOPO and MOReL subtract the ensemble's disagreement from the imagined reward, so the model is trusted only where the log supports it.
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
| $\pi_0$, $\pi_f$ | base policy; the plan's induced policy | $\sigma_s^2$, $\sigma_m^2$ | the system's noise; model uncertainty |
| $\mathcal D$, $\mathcal B$ | the transition dataset; the replay buffer | $H$, $h$, $K$ | horizon; branch length; imagined updates per step |
| $B$, $n$, $L$, $M$ | ensemble size; refit period; GP window; samples | $\rho$, $\epsilon$ | the closed-loop factor; the one-step error |
| $p(\tau)$, $\bar p(\tau)$ | a trajectory distribution; the previous one | $\lambda$, $\mu_t$, $\delta$ | GPS's multipliers, penalty weight, radius |
| $\mathrm{MPC}(x;C,f_\phi)$ | the planner as a function of the state | $\ell$, $L$ | the task loss; the prediction loss |
| $z$, $o$, $g_\psi$ | latent (and the QP's variable); observation; encoder | $Q,q$, $A,b$; $P$ | the QP's cost and constraint; NAF's curvature |
:::

::: note
Clashes to say aloud: the source writes θ for the model and the policy alike, this deck writes φ for every model, the one-number planner's parameter included, and θ for every policy; k is the heater's gain and k_t GPS's feed-forward offset; λ is GPS's multiplier and PLATO's fixed weight; L is the prediction loss in Act 3 and the GP's window in Act 1; z is the latent state and the QP's stacked variable; Q is NAF's value on the hazard slide and the QP's cost matrix in Act 3. The ensemble size is B and the refit period n since this pass, so N is free for sample counts. The ensemble's σ_m is Lecture 5's; the GP's is Lecture 4's.
:::

### Reading guide — choose how much of the learned model to trust
{sub: one main idea to explain, one comparison, one application}

| Role | Read or revisit | Question to answer |
|---|---|---|
| **Core** | [Janner et al., *When to Trust Your Model* (NeurIPS 2019)](https://arxiv.org/abs/1906.08253); Chua et al., PETS (NeurIPS 2018) | Why start short model rollouts from real states, and why plan against an ensemble? |
| **Compare** | Deisenroth and Rasmussen, PILCO (ICML 2011); [Amos et al., *Differentiable MPC* (NeurIPS 2018)](https://arxiv.org/abs/1810.13400) | A model that carries its uncertainty against a model fitted for the task: what does each give up? |
| **Apply** | The heater through the three acts; Chen, Shi and Zhang (ICLR 2019) on a building | Does a better prediction score imply a better controller? |

::: keypoint
Derive the Version 1 to 3 escalation and the KKT derivative first; then compare PILCO, MBPO and differentiable MPC as three answers to model error.
Brunton and Kutz, *Data-Driven Science and Engineering*, is the reference for system identification, Koopman operators and DMD.
:::

### Model-free RL learned to act by deleting the model. Model-based RL learns it back, and chooses where to trust it.
{layout: standout}

Fit a model and plan in it; collect where the plan goes; re-plan every step; carry the uncertainty;\
teach a policy from it three ways; fit it for the task.\
Each fixed what the one before it broke.

### Questions?
{layout: standout}

Lecture 9 had the model; Lectures 8 and 10 did without it; today learned it.\
Explain why Version 1 fails and what each of Versions 2, 3 and 3+ repairs.\
Then say which of the three ways each earlier lecture became, and what a task loss changes.\
Next, remove new interaction during training.
