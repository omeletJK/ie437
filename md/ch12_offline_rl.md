---
ch: 12
title: Offline Reinforcement Learning
subtitle: Learn a policy from a log that will not grow
tagline: Lectures 8 to 11 learned by acting, and *this lecture learns from what was already done.*
blurb: >-
  The log was collected by someone else, and no new transition will arrive. Lecture 8's
  Q-learning on this log drives the value up without bound. Its target reads actions nobody
  took, the max picks the most optimistic guess, and nothing corrects it. This is Lecture 5's
  failure with an action in place of a design. The first two repairs come from Lectures 6 and 5:
  keep the policy where the log is, and lower the value where the log has no data. The lecture
  then shows what time adds, a backup that never reads an unseen action, and how to judge a
  policy before it runs. The heater of Lectures 9 to 11 runs through every question, with a log left
  by two shifts.
course: IE437 · Data-Driven Decision Making and Control
author: Jinkyoo Park
institute: KAIST
cube:
  stages: dynamic
  model: data-driven
  agents: single agent
inherits: the value and policy methods of Lectures 8 and 10, the learned model of Lecture 11, and the two repairs of Lectures 5 and 6
handoff: "the course's last step: learning from a fixed log, evaluating before deployment, and the one axis left uncrossed, where **IE579** begins"
questions:
  - What breaks?
  - Constrain the policy?
  - Constrain the value?
  - Evaluate it from the log?
---

### Offline Reinforcement Learning
{layout: title}

### Lectures 8, 10 and 11 collected new data while they learned
::: widget offline-pictures {"mode":"loop","scale":1.3}
The loop every learning method of Lectures 8, 10 and 11 ran, and the one box this lecture loses.
:::

::: reveal
::: keypoint
The log was collected once, by someone else, and no new transition arrives during training.
==Whatever is fitted on the operator's data will be used where a new policy acts.==
:::
:::

::: note
Lecture 11 closed on Version 2 with its append line struck out: "every method today let the world correct the model; Lecture 12 removes that line and asks what survives". This slide is that box as a picture. Press 1 strikes the collect box; press 2 names the two distributions: the fit is made where the operator acted and used where the new policy acts. The fitted object can be a value function or a dynamics model; the failure is the same for both, which is why Q3 can treat MOPO with CQL. The three regimes of Levine et al. (2020), Fig. 1, are on-policy (Lecture 10's REINFORCE and PPO), off-policy with a replay buffer that keeps growing (Lecture 8's DQN, Lecture 10's DDPG, TD3 and SAC) and offline; say them aloud here. Offline RL is also called batch RL in the older literature.
:::

### Why learn from a log — trying is expensive, slow or unsafe
::: cols c3
::: col A cooling plant
| state | action | outcome |
|---|---|---|
| aisle 24.1 °C | fan 60% | 0.41 kW |
| aisle 24.6 °C | fan 60% | 0.41 kW |
| aisle 25.3 °C | fan 65% | 0.47 kW |
:::
::: col A dispatcher
| state | action | outcome |
|---|---|---|
| 14 orders, 9 drivers | match by distance | 6 min wait |
| 22 orders, 9 drivers | match by distance | 11 min wait |
| 8 orders, 12 drivers | match by distance | 3 min wait |
:::
::: col A buyer
| state | action | outcome |
|---|---|---|
| stock 120 | order 200 | 14 unsold |
| stock 66 | order 200 | sold out |
| stock 0 | order 260 | 9 unsold |
:::
:::

::: reveal
::: keypoint
Operations already keep the data: a state, what the operator did, and what came of it.
==What they cannot afford is the experiment.==
:::
:::

::: note
The rows are illustrative, not data. Each table is a log: (s, a, r) and, by the next row, s'. Three things to point at. The operator is a rule or a person, and the rule is often the same action at the same state: the fan stays at 60%, the match is always by distance, the order is always 200. That is what will make the problem hard. Trying something else on the real system costs energy, a customer's wait or unsold stock. And the logs are already there, months of them. Q4 returns to these three with their results: a data centre cooled for 2,000 hours by a policy learned from PID logs (Zhan et al., ICLR 2025), ride-hailing dispatch at DiDi (Qin et al., 2020), inventory at Amazon (Madeka et al., 2022).
:::

### The same step was taken once before, for designs
::: table center
|   | **may try** | **only a fixed record** |
|---|---|---|
| **a design** $x$, one decision | Lecture 4: query the experiment | Lectures 5 and 6: a dataset of $(x,y)$ |
| **a policy** $\pi$, a sequence of decisions | Lectures 8, 10 and 11: act in the system | ==Lecture 12: a log $\mathcal D$ of $(s,a,r,s')$== |
:::

::: reveal
::: keypoint
Lecture 5 lost the query, and this lecture loses the interaction.
==The failure will be the same one, and so will the first two repairs.==
:::
:::

::: note
Lecture 0's given-ledger has a row called the right to query. It went dark in Lecture 5 and came back on for the whole dynamic half; here it goes dark for good. The cube position does not change (dynamic, data-driven, single agent): this lecture deepens inside the cell of Lectures 8, 10 and 11. Lecture 5's own slide "The same disease, one rung up the course" set COMs beside CQL and said Lecture 12 would take it up; Q3 does, by name.
:::

### Learning route — four questions
{q: 0}

::: qstrip
:::

::: lede
Run what we have on a log and find the term that fails.
Then keep the policy where the log is, lower the value where the log has no data, and evaluate the result from the log.
Each of the four questions starts from what the previous one leaves open.
:::

::: reveal
::: keypoint
The heater of Lectures 9 to 11 runs through all four questions: $x_{t+1}=x_t+u_t$, cost $x^2+u^2$, discount $0.9$.
Its best gain is $0.588$ under that discount and $0.618$ without it, as in Lecture 9.
==This time nobody may run it, and the learner has only a log of 240 transitions from two shifts.==
:::
:::

::: note
Session 1 is the opening, Q1 and Q2; Session 2 is Q3, Q4 and the close. Bring from Lecture 8 the Q-learning target, the max bias and SARSA; from Lecture 10 TD3, the actor climbing the critic, the KL budget of TRPO and weighted maximum likelihood; from Lecture 11 the ensemble's disagreement and short rollouts from real states; from Lecture 5 the optimiser that exploits a surrogate, COMs and the lower confidence bound; from Lecture 6 the KL-regularised tilt and G3, the inverse map asked for a score. The gain 0.588 is Lecture 10's: the Riccati gain under the discount 0.9 (0.618 without it). The questions fall where the problem changes: Q-learning on a log fails (Q1); every way of keeping the policy on the logged actions still trusts a critic (Q2); so the critic itself is made to distrust what the log does not support, and then never to ask (Q3); and a trained policy's own value is not evidence of how it will do (Q4).
:::

## Q1 — what breaks
{short: Q1, num: Question 1}

::: qstrip 1
:::

Run what we already have on a log.\
Watch it fail, and find the one term that causes it.

### The heater's log — two shifts, 240 transitions, and no more
::: widget log-pictures {"mode":"plane","intro":true}
Each dot is one logged step of the heater: its state on the horizontal axis, the action the shift took on the vertical one.
The night shift corrects gently, and the day shift corrects more firmly.
:::

::: reveal
::: keypoint
Every demo of this lecture learns from these 240 transitions and from nothing else.
==The red line marks the best gain $0.588$, which no shift ran and the learner never sees.==
:::
:::

::: note
The system is the heater of Lectures 9, 10 and 11, the truth in deck/widgets/_heater.js unchanged: x' = x + u inside the band |x| ≤ 1.2, reward −(x² + u²), discount 0.9, optimal gain 0.588. The log, stated once and used everywhere (deck/widgets/_offlinelog.js): a night shift with u = −0.15x and a day shift with u = −0.40x, noise sd 0.04, ten episodes each of twelve steps from starts uniform in the band, 240 transitions (x, u, r, x', and the action the same shift took next). True returns, the mean discounted return over 24 starts in the band: night shift −1.584, day shift −0.929, the optimum −0.860. A log from two operators of different quality is close to D4RL's mixed logs (its medium-expert logs mix an expert with a mediocre policy; here the better shift is good, not optimal). The logged states run from about −0.5 to 1.2 and most of them sit near the set-point, because both shifts regulate: there the two shifts cannot be told apart, and the two rules show as two lines only further out. A real regulator's log looks the same. Two things to say: each shift does nearly the same thing at the same state, so each is nearly deterministic, so at a given state the log holds two clusters of actions and nothing between or beyond them; and the best gain, 0.588, lies beyond the day shift's, so a learner has something to find. The colour code is Lecture 11's: green the data and the operator, blue whatever is learned from it, red the truth.
:::

### First answer — copy the operator
$$\begin{aligned}
\hat\pi&=\argmax_\pi\ \E_{(s,a)\sim\mathcal D}\big[\log\pi(a\mid s)\big] &&\red{\scriptstyle\text{behaviour cloning: Lecture 2's maximum likelihood, on the log's actions}}
\end{aligned}$$

::: widget log-pictures {"mode":"plane","clone":true,"scale":0.9}
The blue line is the clone, the single gain that best fits the actions of both shifts.
:::

::: reveal
::: keypoint
Behaviour cloning reads the actions and ignores the reward.
==It returns the log's average behaviour, a gain between the two shifts that is worse than the day shift's.==
:::
:::

::: note
The clone's gain is 0.256 and its true return −1.150, against −0.929 for the day shift and −1.584 for the night shift. The least-squares line weights each step by x², so it is not the plain mean of 0.15 and 0.40. Lecture 6 already met cloning at scale: Diffusion Policy is imitation, the demonstrator's actions as the objective. Cloning is the bar every offline method has to clear; on some realistic image-based tasks it is not cleared (D5RL, 2024). With exactly optimal data cloning and offline RL do equally well; offline RL wins when the data is mixed or noisy, when a few states are critical, or when the start states shift (Kumar, Hong, Singh and Levine, ICLR 2022).
:::

### What a log can give that copying cannot — stitching
::: widget offline-stitch {"seed":3}
Two logged routes from S to G cross at M, and each is cheap on one half and expensive on the other.
Behaviour cloning reproduces one logged route, and the backup joins the two cheap halves.
:::

::: reveal
::: keypoint
Nobody drove the joined route, but somebody drove every step of it.
==Stitching is what a reward and a backup add to copying, and it justifies the difficulty that follows.==
:::
:::

::: note
Both logged routes cost 7; cloning costs 7 whether it copies the more common action or samples; tabular Q-learning on the same twenty transitions returns S → A1 → M → B2 → G at cost 4, with Q(S, up) = −4, Q(S, down) = −7, Q(M, up) = −5, Q(M, down) = −2. The Markov state is what allows it: at M the future does not depend on how M was reached. Every course draws this on a small graph: A → B and B → C give A → C (Levine's CS285; the professor's 2023 deck, p. 5). The field's word is stitching (Fu et al., 2020). The heater cannot show it, because a gain below one never crosses from one side of zero to the other; the graph can.
:::

### How the field scores it — D4RL
{sub: Fu, Kumar, Nachum, Tucker and Levine, “D4RL: Datasets for Deep Data-Driven Reinforcement Learning” · arXiv 2020 — if time allows}

::: paper
- Why it is here | Most benchmark scores quoted in this lecture were measured on these logs.
- What it is | Fixed robot logs, named by their collector, scored 0 for random and 100 for expert.
- Why it matters | It was the benchmark from 2020 to 2024, and OGBench now serves long tasks.
:::

::: table center
| the log was collected by | its name in the benchmark | what it tests |
|---|---|---|
| a random policy | random | learning from poor data |
| a half-trained policy | medium | improving on one mediocre operator |
| that policy's whole training history | medium-replay | a mix of qualities |
| an expert and a mediocre policy, half each | medium-expert | finding the better half |
| a walker sent to many other goals, reward only at the goal | AntMaze | ==stitching== |
:::

::: note
The normalised score is 100 × (score − random) / (expert − random), so scores above 100 occur. The D4RL paper's own tables list four data types for the locomotion tasks; the expert-only logs are in the released benchmark and later papers use them. In AntMaze the reward is 1 at the goal and 0 elsewhere, and in the diverse and play variants no logged run needs to solve the evaluation task, so the agent must join pieces of runs. Read every table in the papers of this lecture with two questions: who collected the log, and does the task need stitching. The heater's two-shift log is a mixed log of that kind. Reproducing published numbers is itself hard: the CORL library (2023) found that hyperparameters do not transfer between code bases.
:::

### Second answer — run Lecture 8's Q-learning on the log, unchanged
::: algorithm Fitted Q-learning on a log | input the log $\mathcal D$; output a learned value $Q_w$, the critic in Lecture 10's word, and its greedy policy
[initialise] the critic $Q_w$
[repeat] for each sweep // one pass over the log
  [sample] batches of $(s,a,r,s')$ from $\mathcal D$ // the log stands in for Lecture 8's replay buffer
  ! [learn] fit $Q_w(s,a)$ to $y=r+\gamma\,\red{\max_{a'}Q_w(s',a')}$ // Lecture 8's target, unchanged
[read off] the policy $\pi(s)=\argmax_a Q_w(s,a)$
---
This is Lecture 8's deep Q-learning box without its act and store lines, so nothing here acts in the system
:::

::: reveal
::: keypoint
The update never needs the environment, so the code runs on the log.
==The red term is the only part of the target that the log did not measure.==
:::
:::

::: note
Lecture 8's deep Q-learning box has six lines inside its loop: act, store, sample, target, learn, copy the frozen network every C steps. The first two are gone and the replay buffer is the log; the frozen copy is left out of this box for brevity. In theory any off-policy method can be trained this way; in practice it fails, and the next slide runs it. On the heater the critic is a small network whose last layer is fitted (150 fixed random ReLU features of (x, u), least squares with a weak regulariser), the max is over 51 actions from −2.5 to 2.5, and one sweep is one full fit: fitted Q iteration, the batch form of Lecture 8's update.
:::

### It does not work — the value grows without bound and the policy fails
::: widget log-heater {"mode":"naive"}
The left panel shows the value the critic promises from the start states, sweep by sweep, on a logarithmic axis.
The right panel shows what the heater truly earns under the critic's greedy policy.
:::

::: reveal
::: keypoint
The critic's promise grows without bound as the sweeps go on, and the heater it controls does far worse than either shift.
==The same code works on a log that tried many actions, so the failure lies in what this log left out.==
:::
:::

::: note
Checked in node (2026-12-02). Promised value, the mean over the 24 starts of max_a Q: −0.47 after sweep 1, 1.4 after 10, 11.7 after 20, 360 after 30, 14,000 after 40, 570,000 after 50, 2.3 × 10⁷ after 60, still growing geometrically. True return of the greedy policy: −191 from sweep 20 on (it drives the heater to the action limit), against −0.93 for the day shift and −1.58 for the night shift. Every reward is negative, so no policy can earn more than 0: a positive promise is already impossible. The toggle runs the same code and the same critic on a log from one operator with gain 0.3 who tried many actions (noise sd 0.3): the promise settles at −1.0, the policy earns −0.96 and picks −0.6 at x = 1, the optimum, better than that operator's own −1.06. So it is not Q-learning that is wrong; it is Q-learning on a log that did not try things. How violently it fails depends on the log and on the critic, and that is worth saying aloud. A stronger regulariser on this log stops the divergence and leaves a policy that earns between −5 and −70. A two-shift log whose episodes start evenly on both sides of the set-point does not diverge either: the critic over-promises (about −0.2 where nothing can earn more than −0.86) and its greedy policy earns between −1.2 and −2.9, worse than the day shift. The divergence shown needs both a thin log and a critic free to say anything off it, which is what a deep network on a large action space gives the benchmark of the next slide.
:::

### The same at full scale — more data does not fix it
{sub: Kumar, Fu, Tucker and Levine, “Stabilizing Off-Policy Q-Learning via Bootstrapping Error Reduction” · NeurIPS 2019}

::: paper
- Why it is here | The heater's failure, measured on a standard benchmark with a standard algorithm.
- What it is | Soft actor-critic on logged HalfCheetah data, a thousand to a million transitions.
- Why it matters | The log held expert data and was large, so too little data is not the cause.
:::

::: widget offline-pictures {"mode":"explosion","scale":0.9}
The left panel shows the return that the learned policy earns.
The right panel shows the value its critic reports, on a logarithmic axis.
:::

::: reveal
::: keypoint
The policy is poor at every size of log, and the critic reports values no policy could earn.
==A thousand times more logged transitions leave the gap unchanged.==
:::
:::

::: note
The curves are the shape of the paper's Figure 1, not its data: average return between about −750 and 0 on a −1000 to 1000 axis, log Q on a 0 to 30 axis. The same figure is Levine's in CS285 and in the 2020 tutorial. A second experiment worth telling (Fujimoto, Meger and Precup, ICML 2019, Fig. 1): two DDPG agents on Hopper train on the same replay buffer; one of them is choosing the actions that fill it, the other only watches. The watcher is clearly worse in every trial and its value estimates are unstable. Same data, same algorithm; the only difference is who chose the actions.
:::

### Why — the target reads actions nobody took
::: widget backup-tree {"mode":"offline"}
One row of the log is drawn as Lecture 8's backup: the measured part, and what the target reads on top of it.
:::

::: reveal
::: keypoint
The transition was measured, and the action the max picks at $s'$ was not.
In Lecture 8 the red edges were read now and tried at the next step.
==Nobody ever tries them on a log.==
:::
:::

::: note
The picture is Lecture 8's Q-learning tree. There the thin red edges were "read for the target, not executed", and the last press executed one of them, ε-greedily: the value that was read got tested at the next step. Here the log holds one of the three actions at s' at most, and the max is free to prefer another. CMU's undergraduate course labels the same picture "given" for (s, a, r, s') and "generated" for a'. BEAR calls the actions out-of-distribution and the result bootstrapping error; BCQ calls it extrapolation error.
:::

### At one state — the max picks the action where the fit is wrong
{sub: Fujimoto, Meger and Precup, “Off-Policy Deep Reinforcement Learning without Exploration” · ICML 2019}

::: paper
- Why it is here | It names the cause: a value at an action the log does not hold is an extrapolation.
- What it is | An early deep method built for a fixed log, with the experiments that show the failure.
- Why it matters | Its term, extrapolation error, became the standard name for the cause, and Q2 repairs it.
:::

::: widget log-pictures {"mode":"slice","variant":"naive","scale":0.85}
The slice plots the critic's value against the action at $x=1$ after five sweeps, with the eight logged actions and the truth.
:::

::: reveal
::: keypoint
Nothing constrains the fit away from the logged actions, the max picks its highest point, and the backup copies that value one state back.
==Each of the three is harmless alone, but together they cause the failure of the last three slides.==
:::
:::

::: note
This is the chapter's one figure for the failure and for every repair: the fitted value against the action at one state, green the logged actions, blue the fit, red the truth. It is Lecture 5's surrogate chart, Lecture 10's critic with a spike (the TD3 slide) and Lecture 11's band and bend. The truth is the value of taking u now and Lecture 9's gain afterwards; at x = 1 it peaks at u = −0.59 with value −1.59. The critic drawn is the one of the demo two slides back after its fifth sweep, checked in node: at the eight logged actions it agrees with the truth (−1.6 to −1.7 at the day shift's, −1.9 to −2.0 at the night shift's) and to the left of them it rises, 0.1 at u = −1, 1.4 at −1.5, 2.6 at −2 and 3.6 at the action limit −2.5, where the truth is −2.0, −3.6, −6.4 and −10.4. In the log the firmer shift did better, and the fit continues that trend past the point where the truth turns down: Lecture 5's surrogate did exactly this. The picture shows the action axis down to −2 only. Three presses, three ingredients. First, away from the two clusters of dots nothing constrains the fit. Second, max Q = max (truth + error) favours a large error; this is Lecture 8's max bias, where five arms each worth 0 gave a max of 1.16 on average, with the difference that there the errors were noise around the truth and here they have no bound. Third, the target r + γ max Q is the label for the previous state, so the fit there is raised too: the last press draws the critic one sweep later, and the eight logged actions now sit between 1.6 and 2.1, more than three units higher, although no new observation arrived. The sixth sweep's curve also has a different shape (its highest point has moved to the right end); say that the max has moved, because the surface it is taken over changes every sweep. Lecture 8's deadly triad (function approximation, bootstrapping, off-policy data) is all here; what is missing is the visit that would correct it.
:::

### Online the next sample corrects the error, and offline nothing does
::: widget log-pictures {"mode":"slice","variant":"online"}
The same critic is drawn with its highest point, and online the policy tries the action that the critic rates highest.
:::

::: reveal
::: keypoint
Online, a wrong value is tested the moment the policy acts on it.
==Offline it is never tested, so it stays in every later target.==
:::
:::

::: note
Off-policy learning was hard already in Lecture 8; this is not that difficulty, it is the removal of what made it survivable. Online: Q over-rates an action, the policy tries it, the environment returns a poor reward, the target drops. The same contrast was Lecture 4 against Lecture 5: with the experiment available, uncertainty was an opportunity (UCB); without it, the same width is a hazard (LCB). Q3 turns that sign on a value function.
:::

### This is Lecture 5's failure, with an action for a design
::: widget log-pictures {"mode":"onestep"}
The left panel is Lecture 5's surrogate, fitted to fifteen designs, and its optimiser.
The right panel is today's critic, fitted to a log, and the max.
:::

::: reveal
::: keypoint
Both have a model fitted on fixed data and an optimiser that goes where the model is wrong.
==Lecture 5 called the optimiser an adversary, and here the adversary is the max in the target.==
:::
:::

::: note
Lecture 5's slide "The optimiser is an adversary", and its signed bound: the loss of the chosen design is the error at the best design plus the over-estimate at the chosen one, and the optimiser selects for the second. CMU's undergraduate course enters conservative Q-learning through exactly this one-step problem (fit a reward model, the policy lands on a spurious peak, push the model down there) without naming offline model-based optimisation; this course can name it, because the students have seen it. The COMs paper says the same in one sentence: its objective is inspired by offline RL, where "a similar objective is used to learn conservative value functions" (Trabucco et al., 2021, §3.1). What is new today is on the next slide.
:::

### What time adds — the selected error is copied into every earlier state
::: widget offline-pictures {"mode":"chain","scale":1.1}
The picture shows one logged episode, with the max over untried actions at its last state.
The error the max selects enters the target of the state before it, and then of every state before that.
:::

::: reveal
::: keypoint
In Lecture 5 the surrogate's error was selected once, and the loss was paid once.
==Offline, the backup copies the selected error into every earlier value, and nothing corrects it.==
:::
:::

::: note
This is the first of three slides on what the horizon adds; the table three slides on collects them. The picture is the last press of the slice slide, written on the backup: there the eight logged actions rose by three units in one sweep with no new observation, because the max at the next state had found a peak off the data and the target copied it back. On the chain the copy is discounted, γε at the state before, γ²ε two states before, so one error of size ε adds up to ε/(1−γ) over the past of a long episode, ten times ε at γ = 0.9. And a fresh error is selected at every state, which is why the bounds for value learning on a fixed log carry a 1/(1−γ)² factor (Kumar et al., 2019); Ross and Bagnell's O(εT²) for cloning is the same compounding for a policy. Lecture 5's signed bound had no such factor: the loss of the chosen design was the error at the best design plus the over-estimate at the chosen one, paid once. Say plainly that nothing in the picture tests any of the four values: online the policy would act on the raised value at s₀ and the environment would answer; here the log is the whole world.
:::

### What time adds — the new policy reaches states the operator never visited
::: widget log-pictures {"mode":"states","scale":1.15}
The picture compares the states in the log with the states to which a learned policy drives the heater.
The critic answers from nothing at a state with no logged row, and the policy acts on that answer.
:::

::: reveal
::: keypoint
In Lecture 5 the model was asked at one design, the one we chose.
==Today the critic is asked along the new policy's whole path, and the path leaves the log.==
:::
:::

::: note
The state side of distributional shift: at deployment the new policy's state distribution d^π differs from the operator's d^{π_β}, and the critic and the policy are both used there. The slice slide showed the action side at one state; this is the other axis of the plane. The numbers, from the shared log and the helper (deck/widgets/_offlinelog.js): the logged states run from −0.51 to 1.16 and pile up at the set-point. The greedy policy of the naive critic after five sweeps pushes with the full action −2.5 at every state, and from the 24 evaluation starts its twelve steps visit 288 states, every one between −4.6 and −1.4: the heater of Lectures 9 to 11 has no wall, the band of ±1.2 is where the operator kept it, and the true return of this policy is −191. The third strip is the subtle case: even Lecture 9's best gain 0.588, run from the deployment's own starts, visits states below −0.5 in its first steps, because the operator's episodes happened to start above −0.5. A good policy drifts a little, a bad one a lot, and the critic is asked at both. Keeping the new policy's actions close to the operator's bounds how far the states can drift, which is one argument for Q2; it does not remove the drift. Lecture 5's model was asked at exactly one point, and the trust region kept that point near the data.
:::

### What time adds — there is more to gain than the best logged run
::: widget offline-pictures {"mode":"gain","scale":1.0}
The left panel is Lecture 5, where an optimiser moves a little past the best design in the data.
The right panel shows two logged runs that each waste one leg, and the route the backup builds from their good legs.
:::

::: reveal
::: keypoint
One decision leaves nothing to join, so Lecture 5 could only move a little past its best design.
==The backup that copied the error two slides back also joins two runs into a better one.==
:::
:::

::: note
Row three is the gain, and the reason to accept rows one and two. The diamond is the stitching slide's (offline-stitch, seed 3): both logged routes cost 7, tabular Q-learning on their twenty transitions returns S → A₁ → M → B₂ → G at cost 4, Q(S, up) = −4, Q(M, down) = −2. The point to make here, not made on the stitching slide, is that stitching and compounding are one mechanism: the target at M copies the value of the continuation into S's up-branch. When that value was measured, by log 2's second half, the copy is stitching; when it was the fit's peak at an action nobody took, the copy is the first slide's error. So the copy cannot be removed without losing the gain, and every method of Q2 and Q3 is a way to let the measured values through and stop the invented ones. Kim et al.'s 2025 survey of offline model-based optimisation draws the line between that field and this one at exactly this: sequential credit assignment. Lecture 5's panel is a cartoon of its surrogate chart; the eight dots and the blue ring are placed by hand.
:::

### What time adds — three things Lecture 5 did not have
::: table center
|   | **Lecture 5: one decision** | **today: a sequence of decisions** |
|---|---|---|
| the error | selected once, by the optimiser | selected, then ==copied into the target of every earlier state== |
| where the model is asked | at the design we choose | at the chosen action, and at ==states the operator never visited== |
| what there is to gain | the best design near the data | ==stitching==: a policy better than any logged run |
:::

::: reveal
::: keypoint
Offline design optimisation is this lecture's problem with a horizon of one.
The first two repairs carry over from Lectures 5 and 6.
==The three rows show why those two repairs are not enough.==
:::
:::

::: note
The summary of the three slides before it, in the professor's own framing from the Beamer draft: offline RL = offline design optimisation + the temporal dimension + Bellman coupling. Row one is compounding, the 1/(1−γ)² factor; row two is the state side of distributional shift, d^π against d^{π_β}; row three is stitching, and the reason to accept the other two. What the rows mean for the repairs, said once here before the next slide names them: because of row one, conservatism has to act at every backup, not once, and a small optimism is multiplied; because of row two, bounding the actions is also what bounds the states; because of row three, too much conservatism gives the gain away, which is why every dial in this lecture has two bad ends and why Q3 ends with a backup that never asks about an unseen action. Kim et al. (2025) draw the line between offline model-based optimisation and offline RL at sequential credit assignment.
:::

### Three places to repair one backup
$$\begin{aligned}
y\;&=\;r+\gamma\,\underbrace{\max_{a'}}_{\substack{\textbf{Q2}\\[1pt] \text{who proposes } a'}}\ \underbrace{Q(s',a')}_{\substack{\textbf{Q3}\\[1pt] \text{what the critic says off the log}}}
&\qquad \pi(s)\;&=\;\underbrace{\argmax_{a}\,Q(s,a)}_{\substack{\textbf{Q4}\\[1pt] \text{what evidence the result has}}}
\end{aligned}$$

::: reveal
::: keypoint
Limit where the policy looks, lower what the critic says where the log has no data, and check the result before it runs.
==Lecture 6 closed on the first two: a generator decides where to look, and a performance model decides what to trust.==
:::
:::

::: note
The organising question is the NeurIPS 2020 tutorial's: what does the method modify, the policy, the value, or the reward and model. It is also how Lectures 5 and 6 were organised. Q2 is the policy side, from copying to TD3+BC. Q3 is the value side: pessimism (CQL, ensembles, MOPO on a model) and then the one family with no counterpart in design optimisation, a backup that never asks about an unseen action (IQL). Q4 is evaluation and deployment. The streams are combinable, not exclusive: IQL takes its policy from Q2's weighted cloning.
:::

### Check — which action does Q-learning pick?
{q: 1}

::: quiz A log holds two rows: the operator went **left** at $S_1$ and received $+1$, and went **right** at $S_2$ and received $-1$.<br>Going left at $S_2$ truly pays $-10$, and nobody tried it.<br>A table of $Q$ starts at $0$ and is updated on the log alone.<br>What does the greedy policy do at $S_2$?
- Right: $-1$ is the only value at $S_2$ that the log supports
- Either one at random: both entries are uncertain
- =Left: that entry was never updated, so it still holds $0$, and $0$ beats $-1$
- Left: the log shows that going left paid $+1$ at $S_1$
The unvisited entry keeps its starting value, and the max prefers it to a measured $-1$.
Online the agent would go left once, receive $-10$ and correct the entry, but a log never does.
A network in place of the table holds whatever the fit says there, as the slice showed earlier.
:::

::: note
From Cornell's undergraduate robot-learning course (CS 4756, 2024), used there as a think-pair-share. Give the class a minute before revealing. Follow-up to ask: what starting value would have made the table safe here? A very low one, which is pessimism, Q3's idea.
:::

## Q2 — constrain the policy
{short: Q2, num: Question 2}

::: qstrip 2
:::

The trouble lies in the actions nobody took, so learn only from the ones somebody did.\
The methods start from copying and add one thing at a time.

### Copy only the good episodes
::: widget log-pictures {"mode":"plane","filtered":true}
Rank the logged episodes by their return, keep the better half, and clone that half.
:::

::: reveal
::: keypoint
Filtered cloning uses the reward once, to choose whom to copy.
==It needs someone to have done well from start to finish, and it cannot join two runs.==
:::
:::

::: note
The first rung of the ladder from imitation, as Stanford's CS224R climbs it: cloning, filtered cloning, weighted cloning, IQL. On the heater the better half is the day shift, gain 0.40, return −0.929. Also called filtered BC or BC%, with the kept fraction as its one setting; it is a strong baseline on logs that contain expert runs. What it leaves is this lecture's stitching slide: it copies whole runs, so the good first half of one and the good second half of another are never combined.
:::

### Ask for a return — a policy conditioned on the outcome
{sub: Chen, Lu, Rajeswaran and six others, “Decision Transformer: Reinforcement Learning via Sequence Modeling” · NeurIPS 2021}

::: paper
- Why it is here | Filtering throws episodes away, but conditioning keeps them all and asks for the good ones.
- What it is | A sequence model that predicts each logged action from the return still to come and the state.
- Why it matters | It turns offline RL into supervised learning, with no backup anywhere.
:::

::: widget offline-pictures {"mode":"tokens","scale":0.9}
One logged episode is written as the return still to come, the state and the action at each step.
:::

::: reveal
::: keypoint
Train on every episode, then at run time ask for a high return and take the action the model predicts.
==It is Lecture 6's G3 on a trajectory, an inverse map that is asked for a score.==
:::
:::

::: note
Lecture 6's G3: MINs and DDOM train a generator of designs conditioned on the score y and then ask for a high y; here the generator produces actions and the condition is the return-to-go. The transformer is not essential: RvS (Emmons et al., ICLR 2022) gets the same results with a two-layer network, and finds that what matters is capacity and which variable is conditioned on (a goal works better than a return on maze tasks). Decision Diffuser (2023) and Diffuser (2022) do the same with Lecture 6's diffusion models and guidance, G4. The newest robot systems use the idea with a value in the condition: Physical Intelligence's π*0.6 (2025) labels each logged action as above or below a threshold on a learned advantage and conditions its policy on the label.
:::

### A return-conditioned policy confuses luck with skill
::: widget offline-pictures {"mode":"luck"}
The tree shows one decision with three actions, with returns at the leaves and probability one half on each branch of a gamble.
:::

::: reveal
::: keypoint
The conditioned policy copies every action that once reached the asked return, the lucky gamble included.
==One action is judged by its average outcome, and that average is a value function.==
:::
:::

::: note
From Cornell's CS 4756: the best action is the sure +1; a return-conditioned policy asked for +1 also takes the gamble, whose average is −2.5, because some logged episode with that action did reach +1. Brandfonbrener et al. (NeurIPS 2022) make it a theorem: return-conditioned learning needs nearly deterministic dynamics and needs the asked return to occur in the log, and it cannot stitch in general, even with infinite data; Paster et al. (2022) is the same point as "you can't count on luck". Lecture 6 met the second condition as "how far past the data can you ask". Decision Transformer's own evidence for stitching is a toy graph; on the larger AntMaze tasks it scores zero in IQL's table. So the ladder turns here: from judging episodes to judging single actions.
:::

### Judge each logged action, and improve under a budget
{math: compact}

::: lede
A value function scores one action at a time by its advantage over the operator's average.
Improve the policy by it, and keep the policy where the operator acted.
:::

$$\begin{aligned}
&\mathrlap{\scriptstyle \pi_\beta\ \text{the operator: the policy that collected the log};\quad A(s,a)=Q(s,a)-V(s)\ \text{the advantage of action } a \text{ over the average at } s}\\[1pt]
&\mathrlap{\scriptstyle Q,\ V\ \text{the values of the logged behaviour, fitted on the log with the action the log took next in the target (Q3 returns to this)}}\\[1pt]
&\mathrlap{\scriptstyle D_{\mathrm{KL}}(\pi\,\|\,\pi_\beta)\ \text{Lecture 6's distance from the operator, averaged over the new policy's actions};\quad \epsilon\ \text{the budget}}\\[6pt]
\max_{\pi}\ \ &\E_{a\sim\pi(\cdot\mid s)}\big[A(s,a)\big] &&\red{\scriptstyle\text{improve: prefer the actions that beat the average}}\\[2pt]
\text{subject to}\ \ &D_{\mathrm{KL}}\big(\pi(\cdot\mid s)\,\|\,\pi_\beta(\cdot\mid s)\big)\le\epsilon &&\red{\scriptstyle\text{stay close: no mass where the operator put none}}
\end{aligned}$$

::: reveal
::: keypoint
The first line is Lecture 7's policy improvement, and the second keeps it where the critic has data.
Lecture 10's TRPO bounded a KL distance to the last policy in the same way.
==This lecture measures the distance to the operator.==
:::
:::

::: note
Q and V here are the critic of the logged behaviour, learned on the log with the action the log took next in the target (SARSA on the log, which Q3 returns to), so no unseen action is read while learning them. The KL is taken in the direction that averages over π: it charges π wherever π goes and π_β does not, exactly the direction Lecture 6's tilt used ("q must stay where the generator lives"). Constraint methods written with an explicit distance are BEAR (MMD) and BRAC (KL and others); BRAC's finding was that the choice of distance matters less than tuning. AWR's own derivation starts from the improvement J(π) − J(π_β), replaces the new policy's state distribution by the operator's, and adds the KL budget (Peng et al., 2019, Eqs. 3–6).
:::

### The answer to the budget problem, in four lines
{math: compact}

::: lede
Charge the budget as a price $\lambda$ instead of a limit $\epsilon$, and rewrite the objective until it is a distance to one policy.
:::

$$\begin{aligned}
&\mathrlap{\scriptstyle \lambda\ \text{the multiplier of the budget, the temperature: a tighter budget } \epsilon \text{ is a larger } \lambda;\quad \text{everything below is at one state } s}\\[6pt]
\mathcal L(\pi)&=\E_{a\sim\pi}\big[A(s,a)\big]-\lambda\,D_{\mathrm{KL}}\big(\pi\,\|\,\pi_\beta\big) &&\red{\scriptstyle\text{the problem of the last slide, its constraint priced}}\\
\step{1}{}&\step{1}{=\lambda\,\E_{a\sim\pi}\Big[\tfrac{A(s,a)}{\lambda}+\log\pi_\beta(a\mid s)-\log\pi(a\mid s)\Big]} &&\step{1}{\red{\scriptstyle\text{the KL written out, } \lambda \text{ taken in front}}}\\
\step{2}{}&\step{2}{=\lambda\,\E_{a\sim\pi}\Big[\log\big(\pi_\beta(a\mid s)\,e^{A(s,a)/\lambda}\big)-\log\pi(a\mid s)\Big]} &&\step{2}{\red{\scriptstyle\text{the two logs joined: the operator, tilted by } e^{A/\lambda}}}\\
\step{3}{}&\step{3}{=\lambda\,\E_{a\sim\pi}\Big[\log\pi^\star(a\mid s)+\log Z(s)-\log\pi(a\mid s)\Big]} &&\step{3}{\red{\scriptstyle\text{name the tilted operator } \pi^\star=\pi_\beta e^{A/\lambda}/Z, \text{ with } Z \text{ its normaliser}}}\\
\step{4}{}&\step{4}{=\lambda\log Z(s)-\lambda\,D_{\mathrm{KL}}\big(\pi\,\|\,\pi^\star\big)} &&\step{4}{\red{\scriptstyle Z \text{ does not depend on } a; \text{ what is left is a distance to } \pi^\star}}
\end{aligned}$$

::: reveal
::: keypoint
The first term does not depend on $\pi$, and a KL is never negative.
==The objective is therefore largest at zero distance, and the best policy is $\pi^\star$, the operator tilted by the advantage.==
:::
:::

::: note
This is Lecture 6's proof ("A KL-regularised view of candidate distributions"), with p = π_β, f̂ = A and β = 1/λ; nothing in it knew what x was, and nothing here knows what s is. The price form and the budget form are the same problem: for every ε there is a λ at which the solution of one is the solution of the other (the Lagrangian; AWR Eqs. 5–8 do the same steps, the professor's 2023 deck on p. 37). The one fact used at the end is Gibbs' inequality, KL(π‖π*) ≥ 0 with equality only at π = π*, Lecture 2's. Say what λ does before the next slide shows it: large λ makes the tilt e^{A/λ} flat and returns the operator; small λ makes it steep and keeps only the best logged actions.
:::

### The best policy under the budget is the operator, tilted by the advantage
$$\begin{aligned}
&\mathrlap{\scriptstyle \lambda\ \text{the temperature: the price of the budget } \epsilon \text{, its multiplier};\quad Z(s)\ \text{the normaliser, so that } \pi^\star \text{ sums to one}}\\[4pt]
\pi^\star(a\mid s)&=\frac{\pi_\beta(a\mid s)\,e^{A(s,a)/\lambda}}{Z(s)} &&\red{\scriptstyle\text{Lecture 6's tilt: its generator is the operator, its score is } A \text{, its strength is } 1/\lambda}
\end{aligned}$$

::: widget log-pictures {"mode":"tilt","scale":0.88}
The picture shows the eight actions the log holds near $x=1$ and the share of each in the tilted policy.
:::

::: reveal
::: keypoint
A large $\lambda$ returns the operator, and a small $\lambda$ keeps only the best of the logged actions.
==This formula is not yet a program, because the log holds neither $\pi_\beta$ nor $Z(s)$.==
:::
:::

::: note
Lecture 6, "A KL-regularised view of candidate distributions": the maximiser of E_q[f̂] − (1/β) KL(q‖p) is q* = p e^{βf̂}/Z, by writing the objective as (log Z − KL(q‖q*))/β. Put p = π_β, f̂ = A, β = 1/λ; λ is the multiplier of the budget ε, called the temperature. AWR Eq. 8 and AWAC's closed form are this line; the professor's 2023 deck derives it by the Lagrangian on p. 37. The four night-shift actions sit near −0.15 and the four day-shift actions near −0.40. Lecture 6 also warned what the tilt does not do: the KL is an average, not a leash, and it cannot put mass where p has none. For a policy that is a comfort and a limit: the tilted policy never proposes an action the operator did not take, which is the slide after next. The keypoint's second line is the bridge to the next slide: π* is written with the operator's density and its normaliser, and the log holds neither, only 240 rows the operator drew. The next slide removes both.
:::

### A formula is not a program — fitting a network needs only draws from $\pi^\star$
{math: compact}

::: lede
$\pi^\star$ is written with the operator's density and $Z(s)$, and the log holds neither.
Fit a network $\pi_\theta$ to it, one line per press, and watch what the fit needs.
:::

$$\begin{aligned}
&\mathrlap{\scriptstyle \pi_\theta\ \text{the policy network, parameters } \theta;\quad \text{every expectation over } a \text{ is at one state } s}\\[4pt]
\pi^\star(a\mid s)&=\frac{\pi_\beta(a\mid s)\,e^{A(s,a)/\lambda}}{Z(s)} &&\red{\scriptstyle\text{the answer of the last two slides, with } Z(s) \text{ its normaliser}}\\[2pt]
\theta^\star&=\argmin_\theta\ \E_{s\sim\mathcal D}\Big[D_{\mathrm{KL}}\big(\pi^\star(\cdot\mid s)\,\|\,\pi_\theta(\cdot\mid s)\big)\Big] &&\red{\scriptstyle\text{the projection: the network closest to } \pi^\star}\\
\step{1}{}&\step{1}{=\argmin_\theta\ \E_{s\sim\mathcal D}\,\E_{a\sim\pi^\star(\cdot\mid s)}\big[\log\pi^\star(a\mid s)-\log\pi_\theta(a\mid s)\big]} &&\step{1}{\red{\scriptstyle\text{the KL written out, as an average under } \pi^\star}}\\
\step{2}{}&\step{2}{=\argmax_\theta\ \E_{s\sim\mathcal D}\,\E_{a\sim\pi^\star(\cdot\mid s)}\big[\log\pi_\theta(a\mid s)\big]} &&\step{2}{\red{\scriptstyle \log\pi^\star \text{ has no } \theta \text{ in it: drop it, and the min becomes a max}}}
\end{aligned}$$

::: reveal
::: keypoint
This is Lecture 2's maximum likelihood, so the fit needs draws from $\pi^\star$ and never its density.
==Only the log can be drawn from, and the next slide turns its draws into draws from $\pi^\star$.==
:::
:::

::: note
AWR Eq. 9. The projection uses the KL in the other direction from the budget's, KL(π*‖π_θ): the budget charged the new policy wherever it went and the operator did not; the projection averages over π*, and that direction is what makes press 2 maximum likelihood (Lecture 2), where only samples of the target distribution enter. Say what has been gained and what has not: π*'s density, which needs π_β and Z, has dropped out; but the average is still under π*, and nobody can sample π* without knowing it. The log is 240 draws from π_β. The next slide is the identity that converts one into the other.
:::

### Draws from the log stand in for draws from $\pi^\star$ — the importance weight
{math: compact}

::: lede
An average under $\pi^\star$ is an average under $\pi_\beta$ with a weight on each draw, and the weight has no $\pi_\beta$ in it.
:::

$$\begin{aligned}
&\mathrlap{\scriptstyle f\ \text{any function of the action};\quad w(s,a)\ \text{the importance weight, the ratio of the two densities};\quad \text{every expectation over } a \text{ is at one state } s}\\[4pt]
\pi^\star(a\mid s)&=\frac{\pi_\beta(a\mid s)\,e^{A(s,a)/\lambda}}{Z(s)} &&\red{\scriptstyle\text{the tilted policy, as before}}\\[2pt]
\step{1}{\E_{a\sim\pi^\star}\big[f(a)\big]}&\step{1}{=\int \pi^\star(a\mid s)\,f(a)\,da=\int \pi_\beta(a\mid s)\,\frac{\pi^\star(a\mid s)}{\pi_\beta(a\mid s)}\,f(a)\,da=\E_{a\sim\pi_\beta}\big[w(s,a)\,f(a)\big]} &&\step{1}{\red{\scriptstyle\text{multiply and divide by } \pi_\beta \text{: Lecture 6's importance sampling}}}\\[2pt]
\step{2}{w(s,a)}&\step{2}{=\frac{\pi^\star(a\mid s)}{\pi_\beta(a\mid s)}=\frac{e^{A(s,a)/\lambda}}{Z(s)}} &&\step{2}{\red{\scriptstyle\text{the weight: } \pi_\beta \text{ cancels, and only } A \text{ and } Z \text{ remain}}}\\[2pt]
\step{3}{\theta^\star}&\step{3}{=\argmax_\theta\ \E_{s\sim\mathcal D}\,\E_{a\sim\pi_\beta(\cdot\mid s)}\Big[\tfrac{e^{A(s,a)/\lambda}}{Z(s)}\,\log\pi_\theta(a\mid s)\Big]} &&\step{3}{\red{\scriptstyle\text{the last slide's line, with } f=\log\pi_\theta}}\\
\step{4}{}&\step{4}{\approx\argmax_\theta\ \E_{(s,a)\sim\mathcal D}\Big[e^{A(s,a)/\lambda}\,\log\pi_\theta(a\mid s)\Big]} &&\step{4}{\red{\scriptstyle\text{the log's rows are the operator's draws; } Z(s) \text{ dropped}}}
\end{aligned}$$

::: reveal
::: keypoint
The result is behaviour cloning with each logged action weighted by how much better than average it was.
==The operator is never modelled, because the log's rows are its samples and the weight needs no $\pi_\beta$.==
:::
:::

::: note
AWR Eq. 10. Press 1 is the importance-sampling identity of Lecture 6's CbAS slides, for any f: multiply and divide the integrand by π_β, and the integral under π* becomes an average under π_β of the ratio of densities times f. Press 2 is the whole reason the method runs on a log: the ratio w = π*/π_β would need both densities, but π* is π_β times e^{A/λ}/Z, so the operator's density cancels and the weight is the advantage alone, scaled by λ and by Z. Press 3 applies the identity to the last slide's line with f = log π_θ. Press 4 has two moves: the outer average over states and the inner average over the operator's actions are one average over the rows of D, because each row (s, a) is a draw of π_β at its state; and Z(s) is dropped, which is an approximation (it depends on the state, so dropping it reweights states). AWAC's authors tried estimating Z and found that it made results worse (their Table I), and every implementation omits it. With λ → ∞ every weight is 1 and the line is the cloning objective of Q1. It is also Lecture 10's "weighted maximum likelihood" reading of the policy gradient, with a weight that can never be negative. Temperatures in the papers: AWR writes β = 0.05, AWAC λ = 0.3 or 1; IQL writes the weight as e^{β(Q−V)} with β = 3 or 10 an inverse temperature.
:::

### Algorithm — advantage-weighted cloning
{sub: Nair, Gupta, Dalal and Levine, “AWAC: Accelerating Online Reinforcement Learning with Offline Datasets” · arXiv 2020; after Peng, Kumar, Zhang and Levine, “Advantage-Weighted Regression” · arXiv 2019}

::: paper
- Why it is here | It turns the tilt of the last two slides into code.
- What it is | A critic learned by TD on the log, and a policy cloned from it with advantage weights.
- Why it matters | It fits no model of the operator, so the same loop keeps working when new data arrives.
:::

::: algorithm Advantage-weighted cloning | input the log $\mathcal D$, a temperature $\lambda$, step sizes $\alpha_w,\alpha_\psi,\alpha_\theta$; output a policy $\pi_\theta$
[initialise] the critic $Q_w$, the baseline $V_\psi$, the policy $\pi_\theta$
[repeat]
  [sample] $N$ rows $(s_i,a_i,r_i,s_i',a_i')$ from $\mathcal D$ // $a_i'$: the action the log took next
  [critic] $y_i\leftarrow r_i+\gamma\,Q_w(s_i',a_i')$; $\;w\leftarrow w-\alpha_w\nabla_w\frac1N\sum_i\big(Q_w(s_i,a_i)-y_i\big)^2$ // the value of the logged behaviour
  [baseline] $\psi\leftarrow\psi-\alpha_\psi\nabla_\psi\frac1N\sum_i\big(V_\psi(s_i)-Q_w(s_i,a_i)\big)^2$ // its average over the logged actions
  [advantage] $A_i\leftarrow Q_w(s_i,a_i)-V_\psi(s_i)$ // better or worse than average
  ! [learn] $\theta\leftarrow\theta+\alpha_\theta\nabla_\theta\frac1N\sum_i\red{e^{A_i/\lambda}}\log\pi_\theta(a_i\mid s_i)$ // weighted cloning
---
$y_i$ and $A_i$ are numbers, with no gradient through them
a Gaussian $\pi_\theta$ with mean $\mu_\theta(s)$ has $\log\pi_\theta(a_i\mid s_i)=-\big(\mu_\theta(s_i)-a_i\big)^2/2\sigma^2+\text{const}$, and AWAC draws $a_i'$ from $\pi_\theta$
:::

::: note
The box is written so that it can be programmed line by line (the professor's request, 2026-12-02): every line is an assignment, with Lecture 10's step sizes and batch average. Three parameter vectors, three gradient steps per batch. The critic's step is Lecture 8's SARSA target on logged rows, so Q_w is the value of the logged behaviour. The baseline is a regression of V_ψ(s) onto Q_w(s, a) at the logged pairs: in a continuous state space no state appears twice, so "the average of Q over the logged actions at s" can only be computed as a fit, and the least-squares fit is that conditional average. The advantage is then a number per row. The lit line is the last line of the importance-weight slide with the batch in place of the expectation. For a Gaussian policy with fixed variance, log π_θ(a|s) = −(a − μ_θ(s))²/2σ² + const, so the step is weighted least squares on the logged actions; that is the form to program. The three steps can share one loop because the critic's uses neither V_ψ nor θ, and the baseline's does not use θ. The heater's demo runs the same three fits one after another to convergence (the critic, then V = v_0 + v_1 x², then the weighted least squares for the gain in closed form), which is the fixed point of this loop. In code the exponent is capped so that one row cannot carry an unbounded weight (IQL's implementation caps the weight at 100). AWAC's own loop (Algorithm 1 and Eq. 13) samples a' from the current policy, which stays near the log because of how the policy is trained, takes the advantage against that policy's average, and alternates; IQL (Q3) removes even that sampling. AWAC was written for a different goal, offline pre-training followed by online fine-tuning: methods that fit a model of the operator (BCQ, BEAR, BRAC) improved very slowly once online, because the operator model had to be refitted to a growing mixture of data and the constraint became too tight; a method with no operator model does not have that problem. Q4 returns to fine-tuning. Critic-regularised regression (Wang et al., NeurIPS 2020) is the same family with a 0/1 weight: clone the actions whose advantage is positive. AWR and AWAC are arXiv-only on their records; AWAC's numbers are from dexterous manipulation with 25 human demonstrations and 500 cloned trajectories per task.
:::

### On the heater's log — the temperature sets how far the clone moves
::: widget log-heater {"mode":"weighted"}
Each logged step is drawn as large as its weight, and the blue line is the weighted clone.
:::

::: reveal
::: keypoint
At a high temperature the weights are equal and the clone is the log's average.
==At a low one the clone follows the best logged actions, and a handful of transitions carry all the weight.==
:::
:::

::: note
Checked in node (2026-12-02): the gain of the weighted clone, its true return and the effective number of transitions carrying the weight (the squared sum of weights over the sum of squares), of 240. λ = 3: 0.27, −1.11, 240. λ = 1: 0.30, −1.05, 235. λ = 0.3: 0.38, −0.95, 133. λ = 0.2: 0.41, −0.92, 39. λ = 0.1: 0.43, −0.91, 3. λ = 0.05: 0.43, −0.91, 2. The day shift alone is 0.40 and −0.93, so the cold clone is the day shift with its firmest actions favoured, and it stops there. The critic is the critic of the two shifts (the target uses the action the log took next); one evaluation, then one weighted fit. The collapse of the effective sample size is one of the three reasons Park et al. (2024) give against weighted cloning: at a cold temperature the policy is fitted to a few points.
:::

### Weighted cloning cannot leave the logged actions
::: widget log-pictures {"mode":"plane","lines":[{"k":0.432,"label":"weighted cloning, lowest temperature"}]}
At its lowest temperature the weighted clone favours the firmest logged actions and stops just past the day shift's rule.
:::

::: reveal
::: keypoint
It reweights what was done and never proposes what was not.
==A policy that passes the day shift must follow the critic's slope, and then the critic is asked about actions off the log.==
:::
:::

::: note
The clone's gain 0.432 is the value at λ = 0.05, the lowest setting of the last slide; the optimum is 0.588. A weighted average of logged actions lies inside their range at each state: Park, Frans, Levine and Kumar (NeurIPS 2024) say the policy stays inside the convex hull of the data's actions, and find that a policy trained to climb the critic with a cloning term does as well or better in 15 of their 16 settings. That paper is Q3's; the step it recommends is the next four slides. The price of the step is in the keypoint's last clause.
:::

### The first way past the log — a max over generated actions only
{sub: Fujimoto, Meger and Precup, batch-constrained Q-learning (BCQ) · ICML 2019 — if time allows}

$$\begin{aligned}
y&=r+\gamma\max_{a'\in\{a_1,\dots,a_n\}}Q(s',a'),\qquad a_i\sim G(s') &&\red{\scriptstyle\text{the target's max, over } n \text{ actions that a generator of the log proposes}}
\end{aligned}$$

::: widget log-pictures {"mode":"slice","variant":"fence","scale":0.85}
This is Q1's slice again, where a generator fitted to the log proposes actions and the max is taken among its proposals.
:::

::: reveal
::: keypoint
The max can no longer reach the rise off the log, but it can still choose the better of the logged actions.
==The method must train a generator of the log's actions and sample from it at every step.==
:::
:::

::: note
BCQ Eqs. 11–13: G is a conditional variational autoencoder of the log's actions, Lecture 6's generator; n = 10 samples; a small perturbation network moves each sample by at most Φ to allow improvement beyond the samples; the target is a weighted mix of the minimum and the maximum of two critics. This is the same max restricted to the log's actions that makes the heater's demo converge. Two descendants in one line each. BEAR (Kumar et al., 2019) asks only that the policy stay inside the support of the log, with a kernel distance (MMD) computed from a few samples. BRAC (Wu, Tucker and Nachum, 2019) writes the family as a penalty in the actor or in the value and reports a negative result worth remembering: the choice of distance, adaptive multipliers and large ensembles matter little, and tuning matters most. The names BRAC-p and BRAC-v in later tables are D4RL's.
:::

### TD3's term plus cloning's term — the actor stops where the slope meets the pull
{math: compact}

::: lede
Lecture 10's actor follows the critic's slope, and offline it ends where the critic is wrong.
Add the pull of behaviour cloning, and price the budget as before, one line per press.
:::

$$\begin{aligned}
&\mathrlap{\scriptstyle \pi_\theta\ \text{a deterministic actor, one action per state};\quad (s,a)\ \text{a row of the log};\quad \overline{\lvert Q\rvert}\ \text{the mean size of the critic's values on the batch}}\\[4pt]
\text{TD3:}\quad&\max_\theta\ \E_{s\sim\mathcal D}\big[\,Q\big(s,\pi_\theta(s)\big)\big] &&\red{\scriptstyle\text{Lecture 10: climb the critic's slope at the actor's action}}\\[2pt]
\step{1}{\text{cloning:}}\quad&\step{1}{\max_\theta\ \E_{(s,a)\sim\mathcal D}\big[\log\mathcal N\big(a;\,\pi_\theta(s),\sigma^2\big)\big]\;=\;\min_\theta\ \E_{(s,a)\sim\mathcal D}\big[\big(\pi_\theta(s)-a\big)^2\big]} &&\step{1}{\red{\scriptstyle\text{Lecture 2: maximum likelihood with a fixed variance}}}\\[2pt]
\step{2}{\text{both:}}\quad&\step{2}{\max_\theta\ \E\big[Q\big(s,\pi_\theta(s)\big)\big]\quad\text{subject to}\quad \E\big[\big(\pi_\theta(s)-a\big)^2\big]\le\epsilon} &&\step{2}{\red{\scriptstyle\text{the budget problem, for a deterministic actor}}}\\[2pt]
\step{3}{\text{priced:}}\quad&\step{3}{\max_\theta\ \E\Big[Q\big(s,\pi_\theta(s)\big)-\mu\big(\pi_\theta(s)-a\big)^2\Big]\;\;\propto\;\;\max_\theta\ \E\Big[\tfrac{\omega}{\overline{\lvert Q\rvert}}\,Q\big(s,\pi_\theta(s)\big)-\big(\pi_\theta(s)-a\big)^2\Big]} &&\step{3}{\red{\scriptstyle \omega=1/\mu, \text{ and } Q \text{ scaled by its size: no units}}}\\[2pt]
\step{4}{\text{at one } s\text{:}}\quad&\step{4}{\frac{d}{du}\Big[\tfrac{\omega}{\overline{\lvert Q\rvert}}\,Q(s,u)-(u-a)^2\Big]=\tfrac{\omega}{\overline{\lvert Q\rvert}}\,\frac{\partial Q}{\partial u}-2\,(u-a)=0} &&\step{4}{\red{\scriptstyle u=\pi_\theta(s) \text{: weighted slope equals pull back}}}
\end{aligned}$$

::: reveal
::: keypoint
At $\omega\to0$ the actor copies the operator, and at $\omega\to\infty$ it is TD3, Q1's failure.
==In between, the actor leaves the logged action until the critic's slope balances the pull.==
:::
:::

::: note
The slide builds the next slide's objective from two things the students have: Lecture 10's deterministic policy gradient (the chain rule ∇_θ Q(s, π_θ(s)) = ∇_a Q · ∇_θ π_θ, which is why the actor "climbs the critic") and Lecture 2's maximum likelihood. Press 1: for a Gaussian with a fixed variance the log-likelihood is −(π_θ(s) − a)²/2σ² plus a constant, so cloning a deterministic actor is least squares to the logged action; this is the cloning of Q1 written for an actor. Press 2 is slide 28's problem with the KL replaced by the squared distance, the natural distance for a deterministic policy. Press 3 is the Lagrangian as on the budget-problem slide; dividing the whole objective by μ changes nothing about the maximiser, and 1/μ is the paper's α, written ω here. The paper then divides Q by its mean absolute size on the batch, treated as a constant (no gradient), so that the first term is of order ω whatever the reward scale: that is how one setting, 2.5, serves every locomotion task. Press 4 is the one-dimensional picture that the slide after next draws: the critic's slope in the action, weighted by ω, against the pull 2(u − a); the actor settles where they balance. Say the two limits before the keypoint: with ω = 0 the first term is gone and u = a; with ω → ∞ the pull is gone and the actor runs up the critic's rise off the log, which is Q1's slice. What the pull is attached to is the row's own action a, not a model of the operator: on a log of two shifts that pulls towards their average, which is the problem of the slide "Two operators, and their average is an action nobody took".
:::

### TD3+BC — one term added to Lecture 10's TD3
{sub: Fujimoto and Gu, “A Minimalist Approach to Offline Reinforcement Learning” · NeurIPS 2021}

::: paper
- Why it is here | BCQ needs a generator and a sampler, but one loss term can give the same pull to the log.
- What it is | Lecture 10's TD3 plus behaviour cloning, BC, as a pull to the logged action in the actor's loss.
- Why it matters | It matched methods many times its size on the locomotion benchmark, in a fraction of the training time.
:::

$$\begin{aligned}
&\mathrlap{\scriptstyle \overline{\lvert Q\rvert}\ \text{the mean size of the critic's values on the batch, so that the weight } \omega \text{ has no units}}\\[4pt]
\pi&=\argmax_\pi\ \E_{(s,a)\sim\mathcal D}\Big[\ \frac{\omega}{\overline{\lvert Q\rvert}}\,Q\big(s,\pi(s)\big)\;-\;\red{\big(\pi(s)-a\big)^2}\ \Big] &&\red{\scriptstyle\text{the actor's objective: TD3's term, and the new term in red}}
\end{aligned}$$

::: reveal
::: keypoint
The first term is Lecture 10's and moves the action up the critic's slope.
==The red term pulls the action back to what the log did at that state, and the weight $\omega$ sets the balance.==
:::
:::

::: note
Lecture 10's TD3 card said: "the deterministic baseline since 2018; with behaviour cloning it is Lecture 12's method". The paper writes the weight as λ = α / mean|Q(s,a)| over the batch, so that one setting serves tasks whose rewards differ in scale, and uses α = 2.5; this deck writes the paper's α as ω, because λ and α are both taken, and keeps the division by mean|Q| visible. On the heater's thin log 2.5 is far too much: the demo's dial fails from 1 on and its best setting is 0.1. States are normalised to zero mean and unit variance. Total normalised score on the fifteen D4RL locomotion logs: TD3+BC 979, Fisher-BRC 975, CQL 764, cloning 595; training time for a million steps on one GPU: TD3+BC 39 minutes, CQL 4 hours 11 minutes. What it does not do: on the medium and large AntMaze logs it scores about 10 or below. A tuned version with the cloning term in the critic as well, deeper networks and layer normalisation (ReBRAC, Tarasov et al., NeurIPS 2023) is still among the strongest methods, and the CORL library's verdict is that IQL and ReBRAC are the best baselines on average.
:::

### The critic's slope against the pull to the log
::: widget log-pictures {"mode":"slice","variant":"pull","scale":0.9}
The slice at $x=1$ now shows the critic that TD3+BC learns, evaluated at the actor's own action close to the log.
:::

::: reveal
::: keypoint
The actor moves where the critic rises, and the pull grows with the distance from the logged action.
==The actor settles a short step past the log, next to the true optimum that no shift ran.==
:::
:::

::: note
At ω = 0.1 the learned gain is 0.571, so the action at x = 1 is −0.57; the truth peaks at −0.59. The clone starts at −0.26. This is the difference from weighted cloning in one picture: the weighted clone could only average logged actions; here the actor follows the critic's gradient in the action, Lecture 10's deterministic policy gradient, and the cloning term decides how far. The critic differs from Q1's as well: its target reads Q(s', π(s')) and π stays near the log, so it does not run away.
:::

### Algorithm — TD3+BC, the lines that differ from TD3
::: algorithm TD3+BC, the lines that differ from TD3 | input the log $\mathcal D$, the weight $\omega$, TD3's step size $\alpha_\theta$ and delay $d$; output an actor $\pi_\theta$
[repeat]
  ! [sample] $N$ rows $(s_i,a_i,r_i,s_i')$ from $\red{\text{the log } \mathcal D}$ // nothing acts here, unlike TD3
  [critics] TD3's two lines, on these rows: the smaller of two critics, noise on the target action // unchanged
  [scale] $\overline{\lvert Q\rvert}\leftarrow\frac1N\sum_i\lvert Q_{w_1}(s_i,a_i)\rvert$ // a number: no gradient through it
  ! [learn] $\theta\leftarrow\theta+\alpha_\theta\nabla_\theta\frac1N\sum_i\Big[\tfrac{\omega}{\overline{\lvert Q\rvert}}\,Q_{w_1}\big(s_i,\pi_\theta(s_i)\big)-\red{\big(\pi_\theta(s_i)-a_i\big)^2}\Big]$ // the cloning term, once per $d$ critic updates
---
the paper uses $\omega=2.5$ on its benchmark and normalises the states
the heater's thin log needs a far smaller $\omega$
:::

::: reveal
::: keypoint
Two lines differ from Lecture 10's box, and no network is added.
:::
:::

::: note
Lecture 10's box "TD3, the lines that differ from DDPG" had the twin critics' minimum, the clipped noise on the target action and the delayed actor; all three stay. The demo on the next slide runs this box on the heater with a linear actor u = −kx and one critic: each iteration is one critic fit with the target at the actor's action and one gradient step of the actor's objective in k.
:::

### On the heater's log — a small weight finds the best gain
::: widget log-heater {"mode":"td3bc"}
The plane shows the learned policy, and the right panel shows its true return at every setting of the weight.
:::

::: reveal
::: keypoint
At zero weight it is the clone, and with a little weight it finds the best gain, which no shift ran.
==Too much weight makes it follow the critic off the log, where the critic is wrong.==
:::
:::

::: note
Checked in node (2026-12-02): the gain and its true return. ω = 0: 0.26, −1.150 (the clone). 0.01: 0.31, −1.041. 0.03: 0.40, −0.928 (the day shift's level). 0.05: 0.46, −0.889. 0.1: 0.57, −0.861, against the optimum's 0.588 and −0.860. 0.2: 0.67, −0.870. 0.5: 0.80, −0.924. ω = 1: the actor leaves the log, the critic is evaluated where it has no data, and the gain runs to the bound of the demo with the wrong sign, −0.5, return −96. So from the same 240 transitions the best setting beats the day shift (−0.929) and reaches the optimum, and the worst fails in the way Q1 did (−96 here, −191 there). This is Lecture 5's α and it is every method's dial: too little trust in the model and the result is the operator; too much and the result is the model's error. Choosing the setting without running the policy is Q4's problem.
:::

### Two operators, and their average is an action nobody took
::: widget log-pictures {"mode":"plane","modes":true}
At one state the log holds two clusters of actions, one per shift.
:::

::: reveal
::: keypoint
A policy with one mode cannot stay close to a log with two.
The average of the two shifts is only mediocre on the heater.
==The average of two ways round an obstacle is the obstacle itself, as in Lecture 6's one $y$, many $x$.==
:::
:::

::: note
On the heater the average of the two shifts' actions happens to be harmless, because the value is a smooth hump in the action. In a log of demonstrations it is not: two ways round an obstacle average into the obstacle. Lecture 6's slide "One y, many x — the average answer can be invalid", and its answer, a generative model that keeps the modes apart. The cloning term of TD3+BC pulls to one logged action per row, which is fine; the trouble is the actor, a single deterministic output, and the distance used to hold it to a multi-modal operator.
:::

### The stream today — a generator stands in for the logged action
{sub: Park, Li and Levine, “Flow Q-Learning” · ICML 2025 — if time allows}

::: paper
- Why it is here | A log with several ways to act needs a model of all of them to stay close to.
- What it is | TD3+BC, with the logged action replaced by a sample of a generative model fitted to the log.
- Why it matters | New methods since 2025 are compared against it, together with IQL and a tuned TD3+BC.
:::

$$\begin{aligned}
\pi&=\argmax_\pi\ \E_{s\sim\mathcal D,\ z}\Big[\ \tfrac{\omega}{\overline{\lvert Q\rvert}}\,Q\big(s,\pi(s,z)\big)\;-\;\red{\big\lVert\pi(s,z)-G(s,z)\big\rVert^2}\ \Big] &&\red{\scriptstyle G\ \text{a generator of the log's actions; } z \text{ its noise}}
\end{aligned}$$

::: reveal
::: keypoint
The two terms stay, and the logged action becomes a sample from a model of the log.
==The generator is of Lecture 6's kind, and the actor is an ordinary network that stays next to it and follows the critic's slope.==
:::
:::

::: note
Flow Q-learning, Eqs. 5, 7 and 9: the generator is a flow model, a relative of Lecture 6's diffusion model that turns noise into a sample along a learned velocity field. A flow-matching model G of the operator's actions is trained by cloning; a separate one-step actor π(s, z) is trained to climb Q while staying close to G's output for the same noise z; the paper writes the weight α on the distance. The line of work: Diffusion-QL (Wang, Hunt and Zhou, ICLR 2023) made the actor itself a diffusion model and had to backpropagate the critic through the whole sampling chain; IDQL (2023) sampled from a diffusion clone and re-weighted by the critic; FQL keeps the generator for staying close and a simple actor for climbing. Diffusion-QL's figure of a bandit with four modes shows a single-mode policy landing between them. Berkeley's CS285 homework since 2026 is SAC with a cloning term, IQL and FQL on OGBench. Lecture 6's classifier-free guidance has a counterpart too: the guidance weight as the degree of policy improvement (Frans et al., 2025).
:::

### Session 1 — what constraining the policy fixed, and what it left
::: table center
| method | what it adds | what it fixes | what it leaves |
|---|---|---|---|
| filtered cloning | the episodes' returns | copies the better operator | needs whole good episodes |
| return-conditioned policy | a sequence model | keeps every episode | luck, no stitching |
| weighted cloning (AWAC) | a critic, a temperature | judges single actions | cannot pass the best logged action |
| BCQ | a generator of the log | a max that stays on the log | a generator and a sampler to train |
| TD3+BC | one term in the actor's loss | passes the log along the critic's slope | a weight to tune |
:::

::: reveal
::: keypoint
Every method that improved on cloning used a critic.
==That critic's own target still reads $Q(s',\pi(s'))$, so Session 2 questions the value itself.==
:::
:::

::: note
The table reads top to bottom as the ladder was climbed: each row is the repair of the row above it. The two families are the explicit constraint (BCQ, BEAR, BRAC, TD3+BC: a distance or a fence in the search) and the implicit one (weighted cloning: only logged actions are ever fitted). Session 2 opens on the last column's common entry: all of them believe a critic, weighted cloning for the advantage and TD3+BC for the slope, and nothing so far has made the critic itself careful. Q3: pessimism, and then a backup that never asks about an unseen action.
:::

### Check — why the weighted clone stops at the day shift
{q: 2}

::: quiz Weighted cloning on the heater's log at a low temperature returns a gain near the day shift's $0.40$.<br>The best gain is $0.588$.<br>TD3+BC on the same log reaches $0.57$.<br>What explains the difference?
- The critic of weighted cloning is less accurate than TD3+BC's
- =Weighted cloning only reweights logged actions, but TD3+BC moves the action along the critic's slope past them
- The temperature was not low enough: with $\lambda\to0$ the clone reaches $0.588$
- TD3+BC uses two critics and takes their minimum
A weighted average of logged actions stays inside their range, whatever the weights.
TD3+BC proposes a new action and asks the critic about it, which is how it passes the log and also how it can be misled.
A learner that steps past the data must trust a value that the data did not measure.
:::

::: note
The third option is the tempting one: lower temperatures change which logged actions get the weight, not where they are. The last sentence of the explanation is the hand-over to Session 2.
:::

## Q3 — constrain the value
{short: Q3, num: Question 3}

::: qstrip 3
:::

Do not only limit where the policy looks.\
Make the value lower where the log has no data, and then remove the need to read that value at all.

### Session 2 — where Session 1 left off
::: widget log-pictures {"mode":"plane","lines":[{"k":0.426,"label":"weighted cloning"},{"k":0.571,"label":"TD3+BC"}]}
One picture holds Session 1: the log, the clone, and the two policies that improved on it.
:::

::: reveal
::: keypoint
Session 1 kept the policy near the log, and every method that beat the clone trusted a critic.
==Every method so far left the critic's value unchanged where the log has no data.==
:::
:::

::: note
Recap in three sentences. Q-learning on a log fails because its target reads the critic at actions nobody took, the max picks the most optimistic value, and nothing corrects it. Q2 kept the policy on the logged actions: the weighted clone (gain 0.43) only reweights them; TD3+BC (0.57) follows the critic's slope with a pull to the log and reaches Lecture 9's 0.588, and with too much weight on the critic it leaves the log. Both believe a critic. Today: make the critic's value low where the log gives no support (CQL, ensembles, MOPO on a model), then a backup that never reads an unseen action (IQL), then how to know a policy is good before it runs.
:::

### A high estimate from little data is not evidence
{sub: Rashidinejad, Zhu, Ma, Jiao and Russell, “Bridging Offline Reinforcement Learning and Imitation Learning: A Tale of Pessimism” · NeurIPS 2021}

::: paper
- Why it is here | It shows Q1's failure in its smallest form: one decision, no backup, no network.
- What it is | The theory of pessimism, which subtracts from each estimate a margin that shrinks with its data.
- Why it matters | The log must cover only one good policy, because the others are penalised.
:::

::: widget offline-pictures {"mode":"arms","scale":0.88}
The picture has eleven arms, one pulled a thousand times and ten pulled once each.
The bars are the estimates, and the red ticks are the truth.
:::

::: reveal
::: keypoint
The max of the estimates picks an arm that was pulled once and was lucky.
==A margin that grows where less is known makes the well-measured arm win.==
:::
:::

::: note
The first arm pays exactly one half and has a thousand pulls; each of the others pays 1 with probability one quarter and has one pull. With ten such arms the chance that at least one shows 1 is 1 − 0.75¹⁰ = 0.94, so the greedy choice is fooled 94 times in 100, and more data on the first arm never helps. The margin is the Hoeffding one, sqrt(ln(2·11/0.05)/(2N)): 0.055 at a thousand pulls, 1.74 at one. Jin, Yang and Wang (ICML 2021) call the cause spurious correlation and prove that pessimism is the remedy; Rashidinejad et al. show that it needs the log to cover one good policy only (single-policy concentrability), where earlier theory asked for every policy. Lecture 8's max-bias slide was this picture with equal counts; This is Lecture 4's bound with its sign turned: Lecture 4 added the margin to explore (UCB); Lecture 5 subtracted it once the query was gone (μ − κσ).
:::

### CQL — push the value down where the policy looks and hold it up on the log
{sub: Kumar, Zhou, Tucker and Levine, “Conservative Q-Learning for Offline Reinforcement Learning” · NeurIPS 2020}

::: paper
- Why it is here | A critic has no count of pulls, so CQL puts its pessimism where the policy looks.
- What it is | One term added to the critic's loss, with the policy and the backup unchanged.
- Why it matters | It led the value side from 2020, with the objective of Lecture 5's COMs.
:::

$$\begin{aligned}
&\mathrlap{\scriptstyle y=r+\gamma\,Q(s',\pi(s'))\ \text{the usual target};\quad \pi\ \text{the policy being learned};\quad \alpha\ \text{the weight of the penalty}}\\[4pt]
\min_Q\ \ &\underbrace{\tfrac12\,\E_{(s,a)\sim\mathcal D}\Big[\big(Q(s,a)-y\big)^2\Big]}_{\text{fit the Bellman target}}\;+\;\red{\alpha}\,\Big(\underbrace{\E_{s\sim\mathcal D,\ a\sim\pi}\big[Q(s,a)\big]}_{\text{down, where the policy looks}}\;-\;\underbrace{\E_{(s,a)\sim\mathcal D}\big[Q(s,a)\big]}_{\text{up, on the logged actions}}\Big)
\end{aligned}$$

::: reveal
::: keypoint
The bracket is the penalty: the value of the learner's choice minus the value of the log's action.
==The bracket is zero when the policy's actions are the log's.==
:::
:::

::: note
This is the paper's Eq. 2 with μ = π. The first term is Lecture 8's fit. The form usually printed (Eq. 4, CQL(H), the one on Lecture 5's slide) replaces the first expectation by log Σ_a exp Q(s,a): it is the same penalty with the worst-case μ solved in closed form, a soft maximum over actions. α multiplies the whole bracket; the fit carries the factor one half. The paper's own runs use a Lagrange version in which α is adjusted to keep the bracket at a threshold. No model of the operator is fitted and no constraint is put on the policy. CQL leads on the mixed logs and does well on AntMaze (74 and 84 on the small mazes, 61 and 54 on the medium ones, where cloning scores zero).
:::

### The penalty lowers the value where the policy looks
::: widget log-pictures {"mode":"slice","variant":"cql","scale":1.1}
The slice at $x=1$ shows the critic of an actor-critic on the log, first without the penalty and then with it.
:::

::: reveal
::: keypoint
The policy without the penalty moves out to where the critic is too high.
==The penalty lowers the critic there, the critic meets the truth at the logged actions, and the policy returns to the edge of the log.==
:::
:::

::: note
Checked in node. The learner is CQL in its actor-critic form on the heater: the critic is fitted to r + γQ(x', π(x')) with the bracket of the last slide added, and a linear actor u = −kx climbs the critic with no cloning term at all. Without the penalty the actor settles at a gain of 1.22 (action −1.22 at x = 1), where the critic says −0.86 and the truth is −2.56. With α = 0.003 the critic at that action falls to −1.57, at the logged actions it reads −1.74 and −2.05 against a truth of −1.68 and −2.06, and the actor settles at 0.575, next to the optimum 0.588. Off the log the conservative critic is still above the truth (−2.2 against −6.4 at u = −2): it is lowered where the policy looked, not everywhere. The hold-up term matters little on this problem (the critic without it differs by 0.02); its job is to keep the logged values from sinking with the rest, and it is what makes the bound after the algorithm box a bound on the policy's value. Same figure format as Lecture 5's "Three terms, three fits".
:::

### CQL is Lecture 5's COMs, with a Bellman target for the label
::: cols
::: col.accent Lecture 5 — COMs, a conservative surrogate
$$\begin{aligned}
\min_\theta\ \ &\tfrac12\,\E_{\mathcal D}\big[(f_\theta(x)-y)^2\big]\\
&+\alpha\big(\E_{x\sim\mu}[f_\theta(x)]-\E_{x\sim\mathcal D}[f_\theta(x)]\big)
\end{aligned}$$

$y$ is a measured score.
:::
::: col.accent Today — CQL, a conservative critic
$$\begin{aligned}
\min_Q\ \ &\tfrac12\,\E_{\mathcal D}\big[(Q(s,a)-\red{y})^2\big]\\
&+\alpha\big(\E_{a\sim\pi}[Q(s,a)]-\E_{a\sim\mathcal D}[Q(s,a)]\big)
\end{aligned}$$

$\red{y=r+\gamma\,Q(s',\pi(s'))}$ is itself an estimate.
:::
:::

::: reveal
::: keypoint
Lecture 5 printed this pair with a soft maximum in place of $\E_{a\sim\pi}$, which is the same penalty at its worst case.
==One thing differs: the label is now the critic's own value one step on, not a measurement.==
:::
:::

::: note
Lecture 5, "The same disease, one rung up the course". The COMs paper says it in one sentence: its approach is inspired by offline RL, where "a similar objective is used to learn conservative value functions" (Trabucco, Kumar, Geng and Levine, 2021, §3.1), and its lower-bound proof follows CQL's. Overlapping authors, a year apart. The red token is what time adds: because y contains Q, a penalty at one state lowers the targets of the states before it, so conservatism propagates through the backup as the error did in Q1. That is also why too large an α does more damage here than in Lecture 5.
:::

### Algorithm — CQL, an actor-critic on the log with one term added
::: algorithm CQL | input the log $\mathcal D$, the weight $\alpha$, step sizes $\alpha_w,\alpha_\theta$; output a critic $Q_w$ and a policy $\pi_\theta$
[initialise] the critic $Q_w$, the policy $\pi_\theta$
[repeat]
  [sample] $N$ rows $(s_i,a_i,r_i,s_i')$ from $\mathcal D$
  [draw] $\tilde a_i\sim\pi_\theta(\cdot\mid s_i)$ and $a_i'\sim\pi_\theta(\cdot\mid s_i')$ // the policy's own actions, at $s_i$ and at $s_i'$
  [target] $y_i\leftarrow r_i+\gamma\,Q_w(s_i',a_i')$ // the usual target, a number
  ! [critic] $w\leftarrow w-\alpha_w\nabla_w\frac1N\sum_i\Big[\tfrac12\big(Q_w(s_i,a_i)-y_i\big)^2+\red{\alpha\big(Q_w(s_i,\tilde a_i)-Q_w(s_i,a_i)\big)}\Big]$ // the penalty
  [learn] $\theta\leftarrow\theta+\alpha_\theta\nabla_\theta\frac1N\sum_iQ_w(s_i,\tilde a_i)$ // Lecture 10's actor: the gradient passes through $\tilde a_i$
---
in practice the push-down uses a soft maximum over several sampled actions, and $\alpha$ is tuned per task
:::

::: reveal
::: keypoint
CQL adds one term to the critic's loss, and the policy maximises as it always did.
:::
:::

::: note
CQL Algorithm 1, on top of SAC for continuous actions and of QR-DQN for discrete ones. The paper samples ten uniform and ten policy actions per state for the soft maximum and uses a policy learning rate several times smaller than the critic's, which its theory asks for. Training is several times slower than TD3+BC's (4 h 11 min against 39 min in Fujimoto and Gu's table).
:::

### One backup solved at one state — each value moves with $\pi$ over $\pi_\beta$
{math: compact}

$$\begin{aligned}
\ell(Q)&=\tfrac12\textstyle\sum_a\pi_\beta(a\mid s)\big(Q(s,a)-y(s,a)\big)^2+\alpha\sum_a\big(\pi(a\mid s)-\pi_\beta(a\mid s)\big)\,Q(s,a) &&\red{\scriptstyle\text{the card's objective at one } s}\\
\step{1}{0=\frac{\partial\ell}{\partial Q(s,a)}}&\step{1}{=\pi_\beta(a\mid s)\big(Q(s,a)-y(s,a)\big)+\alpha\big(\pi(a\mid s)-\pi_\beta(a\mid s)\big)} &&\step{1}{\red{\scriptstyle\text{one entry } Q(s,a)\text{ at a time}}}\\
\step{2}{\hat Q(s,a)}&\step{2}{=y(s,a)-\alpha\Big(\red{\frac{\pi(a\mid s)}{\pi_\beta(a\mid s)}}-1\Big)} &&\step{2}{\red{\scriptstyle\pi>\pi_\beta\text{: below } y;\ \pi<\pi_\beta\text{: above } y}}\\
\step{3}{\textstyle\sum_a\pi_\beta(a\mid s)\,\hat Q(s,a)}&\step{3}{=\textstyle\sum_a\pi_\beta(a\mid s)\,y(s,a)} &&\step{3}{\red{\scriptstyle\text{because } \sum_a\pi_\beta\big(\tfrac{\pi}{\pi_\beta}-1\big)=1-1=0}}
\end{aligned}$$

::: reveal
::: keypoint
The value is pushed below its target where the policy acts more often than the operator.
The value is lifted where the policy acts less often.
==Holding it up on the log means that the log's own average does not move.==
:::
:::

::: note
Press 1 differentiates with respect to one entry Q(s, a); only the terms with that action survive. Press 2 divides by π_β(a|s), which needs π_β(a|s) > 0. Press 3 averages the answer over the log's actions: Σ π_β(π/π_β − 1) = Σπ − Σπ_β = 1 − 1 = 0. This is the update the paper writes in §3.1 for the objective with both terms, Q̂ = B^π Q̂ − α(π/π̂_β − 1), the step behind Theorem 3.2. Read the symbols aloud: y the target, π_β(a|s) how often the log holds the action, π(a|s) how often the policy would choose it; their ratio is Q2's importance weight, now deciding how far each value moves. A two-line example if asked: the operator 0.5 and 0.5, the policy 0.8 and 0.2, ratios 1.6 and 0.4, moves −0.6α and +0.6α, which cancel on the log's average. Two limits worth saying aloud. An action the log never holds has no fit term, only the push-down, and its value sinks without bound: the theory assumes the policy acts only where the log has data. And this is a table: on the heater the critic is a set of features shared between actions, so the push-down is spread and bounded, which is the slice picture before the card.
:::

### What CQL guarantees — the policy's value is not overstated
{math: compact}

$$\begin{aligned}
&\mathrlap{\scriptstyle \hat V(s)=\sum_a\pi(a\mid s)\,\hat Q(s,a)\ \text{what the critic says of its policy};\quad V^\pi(s)\ \text{the policy's true value}}\\[4pt]
\hat V(s)&=\textstyle\sum_a\pi(a\mid s)\,y(s,a)-\alpha\,\red{D(s)},\qquad D(s)=\sum_a\pi_\beta(a\mid s)\Big(\frac{\pi(a\mid s)}{\pi_\beta(a\mid s)}-1\Big)^2\ \ge 0 &&\red{\scriptstyle\text{the last slide's } \hat Q\text{, averaged over } \pi}\\
\step{1}{\hat V(s)}&\step{1}{=\textstyle\sum_a\pi(a\mid s)\big[r(s,a)-\alpha D(s)+\gamma\,\E_{s'}\hat V(s')\big]} &&\step{1}{\red{\scriptstyle y=r+\gamma\,\E_{s'}\hat V(s')\text{: Bellman's equation for } \pi\text{, reward } r-\alpha D}}\\
\step{2}{\hat V(s)}&\step{2}{=V^\pi(s)-\alpha\,\E_\pi\Big[\textstyle\sum_t\gamma^tD(s_t)\ \Big|\ s_0=s\Big]\ \le\ V^\pi(s)} &&\step{2}{\red{\scriptstyle\text{Lecture 7: its solution is the discounted sum; every } D\ge0}}
\end{aligned}$$

::: reveal
::: keypoint
The bound holds for the policy's average and not for every entry, because actions the policy takes less often are lifted.
==The gap is $\alpha$ times the distance between $\pi$ and $\pi_\beta$, summed along the policy's own path.==
:::
:::

::: note
Theorem 3.2 of the paper, for the objective with both terms and μ = π, here with exact backups. Why it matters: a critic that understates can be compared safely, and one that overstates is Q1's failure. The first line is algebra: Σπ(π/π_β − 1) = Σπ²/π_β − 1, and Σπ_β(π/π_β − 1)² = Σπ²/π_β − 2 + 1 is the same number; written as an average of squares it cannot be negative, and it is zero only when the policy acts as the operator does. D(s) is the χ² divergence of π from π_β, the paper's D_CQL. Press 1 uses the backup's target, y = r + γ E_{s'} V̂(s'), so V̂ satisfies Bellman's equation for π with every reward lowered by αD; press 2 is Lecture 7's statement that the solution of that equation is the discounted sum of the rewards along the policy's trajectories. With sampled backups the paper adds a sampling-error term, and the bound holds when α is large enough to cover it. The paper says explicitly that Q̂ is not a pointwise lower bound, because the logged actions the policy takes less often than the operator are pushed up. The pointwise bound (Theorem 3.1) belongs to the objective with the push-down alone, which nobody runs. The theory is for tables and linear critics. In practice: the weight is hard to tune and results in different code bases differ (CORL, 2023); CMU's graduate course says outright that CQL is unstable and too conservative in practice; a pessimistic value starts too low when the system is later allowed to act, which is Q4's fine-tuning slide. In the papers of 2025 and 2026 CQL has left the main comparison tables, and it stays in use in applications and at scale (Kumar et al., ICLR 2023; Q-Transformer, CoRL 2023).
:::

### On the heater's log — a small penalty weight finds the best gain
::: widget log-heater {"mode":"cql"}
The plane shows the learned policy, and the right panel compares the critic's promise with the policy's true return at every weight.
:::

::: reveal
::: keypoint
The critic without a penalty reports more than the policy earns, and the policy leaves the log.
==A small weight finds the best gain and reports slightly less than it earns, and a large weight returns to the day shift.==
:::
:::

::: note
Checked in node: the gain, what the policy earns, what its critic promised. α = 0: 1.22, −1.410, −0.634 (promised far more than it earns). 0.001: 0.65, −0.866, −0.847. 0.003: 0.575, −0.861, −0.875: the optimum's neighbour, and the promise is now below the earned return, the lower bound of the guarantee slide in one number. 0.01: 0.50, −0.873, −0.896. 0.03: 0.45, −0.895, −0.951. 0.1: 0.41, −0.919, −1.148: the day shift's gain, and a promise far below the truth. Above 0.1 the alternation of critic and actor is unstable in this demo, so the dial stops there. Lecture 5's "Turning the dial", with the same two ends. There is no cloning term in this learner: the policy is free, and it is the critic that brings it back. The demo's fit carries no factor one half, so its α is twice the α of the formula two slides back.
:::

### Let the data set the penalty — the minimum of an ensemble
{sub: An, Moon, Kim and Song, “Uncertainty-Based Offline Reinforcement Learning with Diversified Q-Ensemble” · NeurIPS 2021}

::: paper
- Why it is here | CQL's weight is set by hand, but an ensemble's disagreement can set it from the data.
- What it is | SAC-N, soft actor-critic with $N$ critics and their minimum in the target, and EDAC with fewer critics.
- Why it matters | It needs no operator model and no penalty term, only the critics' disagreement.
:::

::: widget log-pictures {"mode":"slice","variant":"ensemble","scale":0.82}
Five critics start from different initial values and are fitted to the same log.
:::

::: reveal
::: keypoint
The five agree where the log has actions and disagree where it has none.
Their minimum is a mean minus a multiple of their spread: Lecture 5's $\mu-\kappa\sigma$.
==Lecture 5's warning holds too: the spread can be too small exactly where it is needed.==
:::
:::

::: note
SAC-N and EDAC, Eq. 3: for Gaussian critics E[min_j Q_j] ≈ m − c(N)·σ, with a multiplier that grows with N. On the heater the five critics differ by 0.02 at the logged actions and by 1.1 at u = −2, where their minimum is −2.8 and the truth −6.4: lower than any single critic, still far too high. That is Lecture 5's "In our toy, the alarm is too quiet": the spread is a signal, not a calibrated bound, and it is weakest where it matters most. In the paper the number of critics needed was 5 to 20 on two locomotion tasks and 100 to 1,000 on a third; EDAC's contribution is a term that keeps the critics' gradients from aligning, which cuts the number about tenfold. PBRL (ICLR 2022) is the same idea with bootstrapped critics.
:::

### Model-based offline RL — lower the reward where Lecture 11's model is unsure
{sub: Yu, Thomas, Yu, Ermon, Zou, Levine, Finn and Ma, “MOPO: Model-Based Offline Policy Optimization” · NeurIPS 2020}

::: paper
- Why it is here | Lecture 11 closed on this: the model's uncertainty $\sigma_m$ returns as a penalty.
- What it is | Lecture 11's model ensemble fitted to the log, short imagined rollouts, and a reward lowered where the model is unsure.
- Why it matters | The model is ordinary supervised learning on the log, so it uses all of it.
:::

::: widget offline-pictures {"mode":"mopo","scale":0.82}
This is Lecture 11's picture, with the reward lowered to $\tilde r=r-\kappa\,\sigma_m(s,a)$ where the model is unsure.
:::

::: reveal
::: keypoint
The model is as wrong off the log as the critic was, and a planner finds its errors just as the max did.
==MOPO therefore lowers the reward where the model is unsure and keeps the rollouts short.==
:::
:::

::: note
MOPO: r̃(s,a) = r̂(s,a) − λ·u(s,a); the slides write κ for its λ, to match Lecture 5's μ − κσ, and σ_m for its u, Lecture 11's symbol for what the model does not know (u is the heater's action in this deck). In the paper's practice u is the largest predicted standard deviation among the ensemble's members, not the disagreement of their means, a choice the authors say has no guarantee; the picture draws disagreement because that is what Lecture 11 drew; seven models are trained and the best five kept; rollouts of one or five steps start from logged states, as in Lecture 11's MBPO; each batch is 5% real and 95% imagined. MOReL (Kidambi et al., NeurIPS 2020) draws the line instead of pricing it: where the models' means disagree beyond a threshold the rollout halts in an absorbing state with a large negative reward. COMBO (Yu et al., NeurIPS 2021) drops u and applies CQL's penalty to the imagined state-action pairs. MOBILE (ICML 2023) puts the uncertainty on the Bellman target itself. Model-based methods are strong on the locomotion logs and weak on long sparse tasks, where the model's errors compound.
:::

### Algorithm — MOPO, Lecture 11's recipe with two lines changed
{sub: if time allows}

::: algorithm MOPO, the lines that differ from Lecture 11's Dyna-style recipe | input the log $\mathcal D$, a penalty weight $\kappa$, a rollout length $h$; output a policy
[fit] an ensemble of models $\hat f_1,\dots,\hat f_E$ to the transitions of $\mathcal D$ // once: the log does not grow
[repeat]
  [start] from a state $s$ drawn from $\mathcal D$ // branch from logged states, as MBPO did
  ! [imagine] $h$ steps with the policy and one member, storing $\big(s,a,\red{\hat r-\kappa\,\sigma_m(s,a)},s'\big)$ // the penalised reward
  [learn] the critic and the policy on logged and imagined transitions together // Lecture 10's SAC
  ! $\red{\cancel{\text{[append] new real transitions to } \mathcal D}}$ // struck: nothing is collected
---
MOReL halts the rollout where the models disagree
COMBO applies CQL's penalty to the imagined pairs
:::

::: note
The two changed lines against Lecture 11's "Algorithm — the Dyna-style recipe": the reward line, and the append line that is no longer there. If time is short, show the box and say only that.
:::

### Every method so far still scores actions the log does not hold
::: widget backup-tree {"mode":"offline","policy":true}
The target of TD3+BC, CQL and MOPO reads the critic at the new policy's action.
:::

::: reveal
::: keypoint
A learner must evaluate the critic at an action before it can lower that action's value.
==The next slides write a backup that reads logged actions only.==
:::
:::

::: note
TD3+BC keeps π(s') close to the log, CQL lowers Q at π(s'), the ensemble takes a minimum there: all three evaluate the critic at an action that may not be in the log, and rely on the repair to make that harmless. IQL's abstract states the alternative: never evaluate actions outside the dataset. This slide is the turn from pessimism to in-sample learning, the one stream with no counterpart in Lectures 5 and 6, because it exists only where there is a backup.
:::

### Use the logged next action — this evaluates the operator
::: widget backup-tree {"mode":"insample","upto":1}
The log consists of episodes, so it also holds the next action $a'$, and that action can stand in the target.
:::

::: reveal
::: keypoint
This target is Lecture 8's SARSA on the log, and it evaluates the two shifts as they are.
==An expectile in place of the average turns it into the value of the best logged actions.==
:::
:::

::: note
y = r + γQ(s', a'_logged) evaluates the behaviour that produced the log; in Lecture 8's terms it is SARSA, the on-policy target, applied to somebody else's episodes. The target reads one action, and the log took it. The obvious objection: the operator may be a poor policy, so why learn its value? Two answers; the keypoint carries the second. First, that value already allows one improvement step: Lecture 7's policy improvement theorem: a policy that favours, at each state, the logged actions this critic rates above average is at least as good as the operator. That is Q2's weighted cloning, and on the heater it reaches a gain of 0.43 and earns −0.91, better than either shift (night −1.58, day −0.93). Used once and followed by one such step it is a respectable method on the benchmarks (Brandfonbrener et al., "Offline RL without off-policy evaluation", NeurIPS 2021). Second, the next two slides replace the average over the logged actions by an expectile: as τ → 1 the target becomes the best logged action's value, so the critic evaluates the best policy that uses only logged actions, not the operator. On the heater V at x = 1 climbs from −2.26 at τ = 0.5 to −1.64 at τ = 0.99, above the day shift's −1.72 and near the optimum's −1.59. What it cannot do: find an action the log never took at a state.
:::

### The expectile of two logged values — where the two weighted misses balance
{math: compact}

$$\begin{aligned}
&\mathrlap{\scriptstyle q_{\text{low}}<q_{\text{high}}\ \text{the values of two logged actions at one state, equally frequent};\quad m\ \text{the fit};\quad \tau\ \text{between } \tfrac12 \text{ and } 1}\\[4pt]
L(m)&=\tau\,\big(q_{\text{high}}-m\big)^2+(1-\tau)\,\big(m-q_{\text{low}}\big)^2 &&\red{\scriptstyle\text{the loss: } \tau \text{ where the fit is below the value, } 1-\tau \text{ where it is above}}\\
\step{1}{0=L'(m)}&\step{1}{=-2\tau\,\big(q_{\text{high}}-m\big)+2(1-\tau)\,\big(m-q_{\text{low}}\big)} &&\step{1}{\red{\scriptstyle\text{the best fit is where the slope is zero}}}\\
\step{2}{\tau\,\big(q_{\text{high}}-m\big)}&\step{2}{=(1-\tau)\,\big(m-q_{\text{low}}\big)} &&\step{2}{\red{\scriptstyle\text{the two weighted misses balance}}}\\
\step{3}{m}&\step{3}{=(1-\tau)\,q_{\text{low}}+\tau\,q_{\text{high}}} &&\step{3}{\red{\scriptstyle\text{solved for } m\text{: a mix of the two logged values}}}\\
\step{4}{}&\step{4}{\tau=\tfrac12:\ m=\tfrac12\big(q_{\text{low}}+q_{\text{high}}\big);\qquad \tau\to1:\ m\to q_{\text{high}}} &&\step{4}{\red{\scriptstyle\text{the mean, and in the limit the best logged value}}}
\end{aligned}$$

::: reveal
::: keypoint
The fit is a mix of the two logged values, weighted by $\tau$.
==At $\tau=\tfrac12$ it is the mean, and as $\tau\to1$ it reaches the best logged value.==
:::
:::

::: note
Press by press. The loss is the expectile loss L_2^τ(u) = |τ − 1(u < 0)|·u² summed over the two logged values, with u = value − m: at q_high the fit is below the value (u > 0), so that miss is charged τ; at q_low it is above (u < 0), charged 1 − τ. At τ = 1/2 both weights are a half and the loss is ordinary least squares. Press 1 sets the derivative to zero; press 2 divides by 2 and moves one term across: the two misses, each weighted, are equal; press 3 collects m; press 4 reads off the two ends. With many logged actions the same zero-slope condition reads Σ_above τ(q − m) = Σ_below (1 − τ)(m − q), and as τ → 1 the fit goes to the largest logged value; that is the limit IQL states as a theorem (the IQL slide's note).
:::

### An expectile moves the average toward the best logged action

$$\begin{aligned}
m&=(1-\tau)\,q_{\text{low}}+\tau\,q_{\text{high}} &&\red{\scriptstyle\text{the last slide's answer: the blue level in the picture}}
\end{aligned}$$

::: widget offline-pictures {"mode":"expectile"}
One state holds two logged actions, and the fit pays $\tau$ for being too low and $1-\tau$ for being too high.
:::

::: reveal
::: keypoint
At $\tau=\tfrac12$ the fit is the mean of what was observed.
==The fit moves toward the best logged value as $\tau$ rises, and it never needs the value of an unlogged action.==
:::
:::

::: note
The picture of the last slide's answer. With values 2 and 6 the fit is 2 + 4τ: 4 at a half, 5.2 at 0.8, 5.6 at 0.9, 6 in the limit, which is what the slider shows. An expectile is to the mean what a quantile is to the median. IQL's Figure 1 is this picture with a cloud of points. At a finite τ it is not a maximum, and with one logged action at a state it has nothing to climb, which is why the heater's log has two shifts.
:::

### The picture in IQL's symbols — the bars are the critic, the level is $V(s)$
{math: compact}

$$\begin{aligned}
L_V&=\E_{(s,a)\sim\mathcal D}\Big[L_2^{\tau}\big(Q(s,a)-V(s)\big)\Big] &&\red{\scriptstyle\text{the picture's loss, added over every logged pair: the bars are } Q(s,a)\text{, the level is } V(s)}
\end{aligned}$$

::: widget offline-pictures {"mode":"expectile","names":"iql","tau":0.8}
The bars are the critic's values of the actions the log holds at state $s$, and the level is the expectile fit through them.
:::

::: reveal
::: keypoint
$V(s)$ is the blue level at every logged state: the $\tau$-expectile of the critic over the actions the log holds there.
==The fit reads the critic only at logged pairs, and at $\tau$ near 1 it nearly equals the best logged action's value.==
:::
:::

::: note
The two slides before this one were the picture with numbers; this is the same picture with the symbols the IQL card will use. The bars are what the critic says of the two logged actions at s, the level is the value V(s) that the expectile loss fits through them, and the right panel's axis is the critic minus the level, L_2^τ's argument. The loss over the whole log, L_V, is the first of IQL's three losses: at every logged state it pulls V(s) up through the critic's values at the logged actions, as far as τ allows. Nothing is evaluated at an action the log does not hold, which is the point of the method. The slider starts at τ = 0.8, where the level sits at 5.2 between the two bars.
:::

### The target reads the level at the next state — it reads no action there
::: widget backup-tree {"mode":"insample","from":2}
The target at $s'$ names no action and reads the level $V(s')$ of the last picture.
$V(s')$ is the $\tau$-expectile of the critic over the actions the log holds at $s'$.
:::

::: reveal
::: keypoint
Q1's max read every action at $s'$, and SARSA on the log read only the logged one.
==This target reads the level over the logged actions, from SARSA at $\tau=0.5$ to a max over logged actions as $\tau\to1$.==
:::
:::

::: note
The third form of the target in this question. Q-learning's y = r + γ max_{a'} Q(s', a') (Q1's failure, the max selects the critic's error); SARSA on the log's y = r + γ Q(s', a'_logged) (three slides back, the operator's value); and IQL's y = r + γ V(s'), which is the second with the average over the logged next actions replaced by their expectile. This is L_Q of the next slide, the critic's loss: the critic is fitted to r + γ V(s') at every logged (s, a, r, s'). The expectile is taken over actions in L_V and the average over s' in L_Q, so a lucky transition is not rewarded (the card's note). Ch 7's ladder: the token that changed is the thing read at s'.
:::

### IQL — three losses, and none reads an unseen action
{sub: Kostrikov, Nair and Levine, “Offline Reinforcement Learning with Implicit Q-Learning” · ICLR 2022, math: compact}

::: paper
- Why it is here | It replaces the max over actions by an expectile over the actions the log holds.
- What it is | A state value fitted by expectile regression, a critic that targets it, and a weighted clone.
- Why it matters | It needs no operator model and penalises no unseen action, and it has been the standard baseline since 2022.
:::

$$\begin{aligned}
&\mathrlap{\scriptstyle L_2^{\tau}(u)=\lvert\tau-\mathbb 1(u<0)\rvert\,u^2\ \text{the expectile's loss: } \tau \text{ on a fit that is too low, } 1-\tau \text{ on one that is too high}}\\[4pt]
L_V&=\E_{(s,a)\sim\mathcal D}\Big[L_2^{\red{\tau}}\big(Q(s,a)-V(s)\big)\Big] &&\red{\scriptstyle\text{the level: } V(s) \text{ fitted through the critic at the logged actions}}\\
L_Q&=\E_{(s,a,r,s')\sim\mathcal D}\Big[\big(r+\gamma\,\red{V(s')}-Q(s,a)\big)^2\Big] &&\red{\scriptstyle\text{the target: the level at } s' \text{ in place of the max, no action at } s' \text{ read}}\\
L_\pi&=-\,\E_{(s,a)\sim\mathcal D}\Big[e^{(Q(s,a)-V(s))/\lambda}\,\log\pi(a\mid s)\Big] &&\red{\scriptstyle\text{the policy: Q2's weighted cloning, weighted by how far a logged action sits above the level}}
\end{aligned}$$

::: reveal
::: keypoint
The three losses match the three pieces of the picture: the level, the target that reads it, and the logged actions above it.
==Every quantity is evaluated at a state and an action that the log contains.==
:::
:::

::: note
IQL Eqs. 5–7, with L_2^τ(u) = |τ − 1(u < 0)|u². Theorem 3: as τ → 1, V(s) tends to the maximum of Q* over the actions the operator takes with positive probability, the optimal value constrained to the log's support. The separate V matters: an expectile taken directly over r + γQ(s', a') would also reward lucky transitions, where taking it over actions and averaging over s' in L_Q does not. Values in the paper: τ = 0.7 on locomotion, 0.9 on AntMaze; it writes the weight as e^{β(Q−V)} with β = 3 or 10 an inverse temperature. Results: about equal to CQL on locomotion, well ahead on AntMaze (378 against 304 in total, TD3+BC 164, Decision Transformer 112), four times faster than CQL, and it fine-tunes online best of the three. Its successors derive the loss instead of choosing it: XQL from Gumbel-distributed errors and SQL/EQL from a behaviour-regularised problem (both ICLR 2023), IDQL (2023) by showing which policy the value implicitly belongs to.
:::

### Algorithm — IQL
::: algorithm IQL | input the log $\mathcal D$, an expectile $\tau$, a temperature $\lambda$, step sizes $\alpha_w,\alpha_\psi,\alpha_\theta$; output a policy $\pi_\theta$
[initialise] the critic $Q_w$, the value $V_\psi$, the policy $\pi_\theta$
[repeat]
  [sample] $N$ rows $(s_i,a_i,r_i,s_i')$ from $\mathcal D$
  ! [value] $\psi\leftarrow\psi-\alpha_\psi\nabla_\psi\frac1N\sum_i\red{L_2^{\tau}}\big(Q_w(s_i,a_i)-V_\psi(s_i)\big)$ // an expectile over logged actions
  ! [critic] $y_i\leftarrow r_i+\gamma\,\red{V_\psi(s_i')}$; $\;w\leftarrow w-\alpha_w\nabla_w\frac1N\sum_i\big(Q_w(s_i,a_i)-y_i\big)^2$ // no action at $s_i'$
  [advantage] $A_i\leftarrow Q_w(s_i,a_i)-V_\psi(s_i)$ // against the expectile, not the average
  [learn] $\theta\leftarrow\theta+\alpha_\theta\nabla_\theta\frac1N\sum_ie^{A_i/\lambda}\log\pi_\theta(a_i\mid s_i)$ // Q2's weighted cloning
---
$L_2^{\tau}(u)=\lvert\tau-\mathbb 1(u<0)\rvert\,u^2$
the value and the critic never use the policy, so its two lines can also run after the loop
:::

::: reveal
::: keypoint
The value comes from this question, and the policy comes from the last one.
:::
:::

::: note
Stream D's value with stream B's policy: the streams are combinable. The demo on the next slide runs this box on the heater with V(x) = v₀ + v₁x² and the same critic as every other demo.
:::

### On the heater's log — a higher expectile values the state by the better shift
::: widget log-heater {"mode":"iql"}
The picture shows the values IQL gives the eight logged actions at $x=1$ and the state value it backs up.
:::

::: reveal
::: keypoint
At $\tau=0.5$ the state is worth what the average of the two shifts earns from it.
==As $\tau$ nears 1 it is worth what the better shift earns, and IQL reads no unseen action on the way.==
:::
:::

::: note
Checked in node: V at x = 1 is −2.26 at τ = 0.5, −2.01 at 0.7, −1.80 at 0.9, −1.64 at 0.99. The true value of following the night shift from x = 1 is −2.92, of the day shift −1.72, of the optimum −1.59; at a half the value sits between the two shifts, and near one it reaches the day shift's and passes it slightly, because choosing the better logged action at every later state is a little better than either shift. The policy taken out by weighted cloning (λ = 0.03) has a gain near 0.43 for τ up to 0.9 (0.42 at 0.95, 0.40 at 0.99) and earns about −0.91: the same limit as Q2's weighted clone, because it is extracted the same way. The value improved and the policy did not follow: the next slide is about exactly that.
:::

### Which part limits performance — the value, the extracted policy, or new states
{sub: Park, Frans, Levine and Kumar, “Is Value Learning Really the Main Bottleneck in Offline RL?” · NeurIPS 2024}

::: paper
- Why it is here | Four years of methods improved the value, and this paper asks whether the value was the limit.
- What it is | Experiments that give the value and the policy different amounts of data and watch which one moves the score.
- Why it matters | The limit is often how the policy is taken out and where it is tested.
:::

::: widget offline-pictures {"mode":"bottlenecks","scale":0.9}
The picture shows three places where a method loses performance and the experiment that separates them.
:::

::: reveal
::: keypoint
A policy taken out by the critic's slope with a pull to the log matched or beat weighted cloning in almost every setting.
==A policy that is accurate on the log's states can still be wrong on the states it reaches.==
:::
:::

::: note
The three bottlenecks: value learning, policy extraction, policy generalisation. Extraction: a policy trained to climb the critic with a cloning term (the TD3+BC form) matched or beat advantage-weighted cloning in 15 of 16 settings; the reasons given are the ones the heater showed: the weighted clone stays inside the logged actions and its weights collapse onto a few samples. Generalisation: the error of the policy on its own states at deployment, not on the log's states, is what tracks performance. Their advice: use a behaviour-constrained policy gradient, collect logs with coverage and not only quality, work on generalisation at test time. The picture is the shape of their Figure 1. This is the 2024 view of the field, and it is why Session 1 went from weighted cloning to TD3+BC.
:::

### The open problem — the backup's error grows with the horizon
{sub: Park, Frans, Mann, Eysenbach, Kumar and Levine, “Horizon Reduction Makes RL Scalable” · NeurIPS 2025}

::: paper
- Why it is here | Supervised learning improves with more data, and this paper tests whether learning from a log does too.
- What it is | Standard offline methods given a thousand times more data, on tasks with long horizons.
- Why it matters | More data did not help, but a shorter chain of backups did.
:::

::: widget offline-pictures {"mode":"horizon","scale":0.9}
The curves show success on four long tasks against the size of the log, from a million to a billion transitions.
:::

::: reveal
::: keypoint
Each backup copies a little error, and a long task chains thousands of them.
==Lecture 5 never had this problem, because its horizon was one.==
:::
:::

::: note
The tasks are from OGBench (ICLR 2025), the benchmark that replaced D4RL for long horizons: stacking eight cubes, large puzzles, a humanoid in a giant maze. Flow cloning, IQL, contrastive RL and SAC with cloning plateau far below full success with a billion transitions and with networks of 591 million parameters; methods that shorten the horizon (n-step returns, a hierarchy with subgoals) scale. Park's blog post "Q-learning is not yet scalable" (2025) puts it in one sentence: the targets of a bootstrapped value are biased and the biases accumulate over the horizon, unlike in next-token prediction. Acting in chunks of several actions with one backup per chunk (Li, Zhou and Levine, NeurIPS 2025) is the action-side answer. The picture is the shape of the paper's Figures 3 and 9.
:::

### One backup, one token changed per method
::: widget mdp-pictures {"mode":"ladder","start":0,"upto":5,"plates":[{"title":"Q-learning on the log","line":"sample (s, a, r, s′) from the log; fit Q to:","formula":"r+γ\\,\\red{\\max_{a'}Q(s',a')}","note":"the max reads every action","loop":"Q1"},{"title":"BCQ, AWAC, TD3+BC","line":"the policy held to the log:","formula":"r+γ\\,Q(s',\\red{π(s')})","note":"by a generator, a weight or a pull","loop":"Q2"},{"title":"CQL","line":"the same target, and the loss gains:","formula":"\\red{α\\,(Q(s,π(s))-Q(s,a))}","note":"down where the policy looks","loop":"Q3"},{"title":"SAC-N, EDAC","line":"N critics:","formula":"r+γ\\,\\red{\\min_{j}}Q_j(s',π(s'))","note":"the spread sets the penalty","loop":"Q3"},{"title":"MOPO","line":"s′ imagined by a model:","formula":"\\red{r-κ\\,σ_m(s,a)}+γ\\,Q(s',π(s'))","note":"lower where the model is unsure","loop":"Q3"},{"title":"IQL","line":"no action at s′:","formula":"r+γ\\,\\red{V(s')}","note":"an expectile over logged actions","loop":"Q3"}]}
:::

::: note
The summary of Q2 and Q3 in the form of Lectures 7 to 11: one line, the changed token in red. Read it down: hold the policy to the log (BCQ takes its max over generated actions, AWAC weights the clone, TD3+BC pulls the actor), lower the critic, let the spread lower it, lower the reward in a model, and at last do not ask. Decision Transformer has no plate because it has no backup. The plates are not exclusive: IQL takes its policy from the second plate's weighted cloning, COMBO is the third plate on the fifth's rollouts.
:::

### Check — the expectile
{q: 3}

::: quiz At one state the log holds two actions, equally often, with values $2$ and $6$.<br>IQL fits $V$ at that state by expectile regression with $\tau$ close to $1$.<br>Which statement is right?
- $V$ approaches $4$, the mean, and the policy copies both actions equally
- =$V$ approaches $6$, the better logged value, and no action outside the log was evaluated
- $V$ approaches the largest value any action could have, as Q-learning's max does
- $V$ can exceed $6$ if the critic is high at an action between the two
The expectile of two equally frequent values is $2+4\tau$, so it tends to $6$.
It is computed from the logged values alone, which is the point of the method.
Its limit is that it cannot find an action better than both.
:::

::: note
The third and fourth options are Q1's failure: a max over all actions, or a value read between the logged actions. The explanation's last line is the trade every in-sample method makes.
:::

## Q4 — evaluate the policy from the log
{short: Q4, num: Question 4}

::: qstrip 4
:::

The policy is trained.\
The log does not say how good it is, and nobody may run it to find out.

### The learned value is not evidence of performance
::: widget log-heater {"mode":"all","view":"promise"}
The picture compares what each of four critics promised for its own policy with what that policy earns.
:::

::: reveal
::: keypoint
One critic reported far too much, one reported a little too much, and two reported a little too little.
==A learner's own value is the quantity whose errors this lecture studied, so it cannot serve as evidence.==
:::
:::

::: note
Checked in node, promised against earned: Q-learning on the log 2.3 × 10⁷ against −191; TD3+BC at ω = 0.1, −0.735 against −0.861; CQL at α = 0.003, −0.875 against −0.861; IQL at τ = 0.9, −0.980 against −0.909. Only the two pessimistic learners err on the safe side, and by an amount nobody could know without the truth. Paine et al. (2020) measured it on benchmarks: the critic an offline learner trains for itself overestimates on every task, most for the learner with no constraint to the data; BRAC's authors found that learned values do not predict real performance. So choosing between two policies, or between two settings of a dial, needs an estimate that does not come from the learner: off-policy evaluation.
:::

### Importance sampling — keep the logged rewards, change how often each counts
{widget: first}

::: widget offline-pictures {"mode":"reweight","scale":0.92}
Set-point A pays 1 and B pays 3, and the operator mostly chose A while the new policy would mostly choose B.
:::

::: reveal
::: keypoint
The blue row is the new policy's value, and nobody may run the policy to measure it.
==The third row gets the same number from the log, with each logged reward weighted by new probability over old.==
:::
:::

::: note
Press 1 draws the ten shifts the new policy would have produced: one A and nine B, value 2.8, wanted and not measurable. Press 2 counts the log's own ten shifts again, each with a weight: 0.1/0.8 = 0.125 for an A-shift, 0.9/0.2 = 4.5 for a B-shift; the weighted average is 2.8, the same number. Nothing about the rewards changed: what A and B pay was already in the log. Only how often each is counted changed, to how often the new policy would have produced it. Press 3 is the keypoint.
:::

### The same recount as a formula — what it needs from the log
{math: compact}

$$\begin{aligned}
V(\pi)&=\E_{s,\ a\sim\pi}\big[r\big] &&\red{\scriptstyle\text{what we want: the new policy's average reward, the picture's blue row}}\\
\step{1}{}&\step{1}{=\E_{s,\ a\sim\pi_\beta}\Big[\frac{\pi(a\mid s)}{\pi_\beta(a\mid s)}\,r\Big]} &&\step{1}{\red{\scriptstyle\text{multiply and divide by } \pi_\beta\text{: Q2's identity with } f=r}}\\
\step{2}{\hat V(\pi)}&\step{2}{=\tfrac1n\sum\nolimits_{j=1}^{n}\ \frac{\pi(a_j\mid s_j)}{\pi_\beta(a_j\mid s_j)}\ r_j} &&\step{2}{\red{\scriptstyle\text{over the log's } n \text{ rows } (s_j,a_j,r_j)\text{: the picture's third row}}}
\end{aligned}$$

::: reveal
::: keypoint
The estimate needs the operator's probabilities $\pi_\beta$ and a logged row for every action the new policy takes.
==The two B rows carry most of the answer, even on ten shifts.==
:::
:::

::: note
Press 1 is the identity of Q2's importance-weight slide with f the reward: multiply and divide by π_β. In Q2 the tilted policy was π_β times a factor, so π_β cancelled from the ratio and no model of the operator was needed; here π is any new policy and π_β stays in the denominator, so the operator's probabilities must be recorded or estimated. Press 2 replaces the average under π_β by the log's rows: the picture's third row. The operator used set-point A on 80% of shifts (outcome 1) and B on 20% (outcome 3): the log's average is 1.4. The new policy uses B on 90%: its true value is 2.8. Weights: 0.1/0.8 = 0.125 for an A-shift, 0.9/0.2 = 4.5 for a B-shift. With exactly two B-shifts among the ten the estimate is 2.8; with one it is 1.46 and with three 4.14, more than the best possible outcome, so the whole estimate rests on two or three rare rows. Dividing by the sum of the weights (weighted importance sampling) gives 2.60, 2.80, 2.88: biased and much steadier. It is Lecture 6's importance ratio and Lecture 10's PPO ratio. The operator's probabilities must be known or estimated, and the new policy must not put mass where the operator put none.
:::

### The ratios multiply over many steps — only fully matching episodes count
{widget: first}

::: widget ope-variance {"mode":"episodes"}
The good action pays 1 at every step, so the new policy's value is $H$.
The presses show $H=1$, $4$ and $10$.
:::

::: reveal
::: keypoint
An episode counts only if the operator's coin matched the new policy at every step, and then it counts $2^H$ times.
==At $H=10$ the log usually holds no such episode, so the estimate is $0$ or five times the truth.==
:::
:::

::: note
The picture: 200 logged episodes, one strip each, one cell per step. The operator flips a coin at every step; the new policy always takes the good action. An episode's weight is the product of its steps' ratios, 2 where the coin matched and 0 where it did not, so it is 2^H for an episode that matched at every step and 0 for every other. Seed 27: at H = 1, 102 of 200 match, each counts twice, the estimate is 1.02 against 1; at H = 4, 12 match (expected 12.5), each counts 16 times, the estimate is 3.84 against 4; at H = 10, none matches (expected 0.2), and one match would have made the estimate 1,024 × 10 / 200 = 51.2 against 10. A log of 200 episodes holds a matching episode at H = 10 only about one time in six. On average the weights are right, which is why importance sampling is unbiased; but the average rests on episodes the log almost never contains. The general statement, if a student asks: with ρ_t the ratio at step t and steps independent, E[W] = Π E[ρ_t] = 1 and E[W²] = Π E[ρ_t²] = (1 + D)^H with D = Σ_a π_β(π/π_β − 1)², the sum of CQL's guarantee slide. For a new policy that takes the good action nine times in ten (the ope-variance widget's default view, not shown), E[ρ²] = 1.64 and the root-mean-square error with 200 episodes is 0.07 at H = 1 and 636 at H = 24 against a value of 21.6; it passes the value between H = 10 and 11. Dropping the ratios of later steps from earlier rewards (per-decision), normalising the weights, or adding a model (doubly robust; Jiang and Li, 2016) lowers that curve and does not change its shape. Estimating one ratio for the state distribution instead of a product over steps (Liu et al., 2018; DualDICE, 2019) avoids the product and needs a learned ratio in its place.
:::

### No estimator can score an action the log never took
{widget: first}

::: widget offline-pictures {"mode":"support","scale":0.9}
The picture places the operator's actions and the new policy's actions on one action axis.
:::

::: reveal
::: keypoint
The log holds no outcome to reweight where the new policy acts and the operator never did.
==The estimate comes out the same whatever those actions would have paid.==
:::
:::

::: note
The set-point that was never used: the operator always chose A (reward 1); a new policy takes B half the time. Every logged row is an A with weight 0.5, so importance sampling reports 0.5 whether B pays 3 (truth 2) or −10 (truth −4.5). This is the positivity or overlap assumption, and it is Q1 once more: no arithmetic creates evidence about an action nobody took. It is the fourth check. Stanford's CS234 gives about a third of its lecture to evaluation.
:::

### A policy validated only by off-policy evaluation did not survive re-examination
{sub: Gottesman et al., “Evaluating Reinforcement Learning Algorithms in Observational Health Settings” · arXiv 2018 — if time allows}

::: paper
- Why it is here | It is a policy learned from hospital records and judged by off-policy evaluation only.
- What it is | The evaluation behind a published sepsis-treatment policy, repeated on similar records.
- Why it matters | The estimate was carried by a few patients, and a policy that never treats scored best.
:::

::: table center
| what was reported | what the re-examination found |
|---|---|
| a learned policy valued above the clinicians' | the weights sat on about ==25== of 3,855 test patients |
| a ranking of policies by estimated value | ==never treat== ranked first: only untreated patients kept any weight |
:::

::: reveal
::: keypoint
The estimate rested on a few patients and was reported as one number for all of them.
==Report how many logged episodes carry the estimate, not only the estimate.==
:::
:::

::: note
The study is Komorowski et al., "The Artificial Intelligence Clinician learns optimal treatment strategies for sepsis in intensive care" (Nature Medicine, 2018): fluids and vasopressors from intensive-care records, evaluated off-policy. Gottesman et al., on their own cohort of 19,275 intensive-care patients of the same database with 3,855 held out, and Jeter et al. (2019), on a re-implementation, showed that the importance weights of a learned policy concentrate on a few patients with short stays (about 25 of the 3,855), that unweighted estimates fall outside the range of possible returns, and that a no-treatment policy wins under the same evaluation, because only patients the clinicians also left untreated keep non-zero weight, and those are the healthiest. No deployment followed. The guidelines that came out of it (Nature Medicine, 2019): check that every variable the clinicians used is recorded, report the effective sample size, stay close to observed practice, have clinicians read the recommendations, then test prospectively.
:::

### Three ways to estimate, and how each fails
::: table center
| estimate the new policy's value by | what it needs | how it fails |
|---|---|---|
| **reweighting the log** (importance sampling) | the operator's probabilities and the new actions in the log | its error grows with the horizon |
| **fitting a value** for the new policy (fitted Q evaluation) | Lecture 8's evaluation, with the new policy's action in the target | reads the critic off the log: Q1 again, without the max |
| **rolling the policy out in a learned model** | Lecture 11's model | the model's error compounds |
:::

::: reveal
::: keypoint
None of the three comes close to running the policy.
The fitted value is the most reliable of them in the benchmarks.
==Nobody yet knows how to choose a method's settings from the log alone.==
:::
:::

::: note
Voloshin et al. (NeurIPS 2021) and Fu et al. (ICLR 2021) compared the estimators on many tasks: fitted Q evaluation is the most consistently reliable, no method is near an oracle, and in Fu et al. the rank correlation between estimated and true value falls from 0.69 on broad data to 0.25 on D4RL's logs. Hybrids (doubly robust) and marginalised ratios trade between the first two rows. Practical rules from Paine et al. (2020) and Kumar et al. (2021): keep candidate policies close to the data, re-evaluate them with fitted Q evaluation and not with their own critic, and watch the shape of a conservative critic over training (rising and then falling means overfitting). Most papers still choose their settings with online rollouts and report the scores as offline results; newer work asks that the online budget be stated (Kurenkov and Kolesnikov, ICML 2022).
:::

### Check — the set-point that was never used
{q: 4}

::: quiz The operator always chose set-point **A**, with reward $1$.<br>A new policy chooses **B** half of the time.<br>You estimate the new policy's value from the log by importance sampling.<br>What does the estimate say?
- About $2$, because B is better than A
- It depends on B's reward, which the weights recover
- =$0.5$, whatever B would have paid: every logged row is an A with weight $0.5$
- $1$, the log's average, because the weights sum to one
No logged row is a B, so B's reward enters nowhere.
The estimate stays $0.5$, while the truth is $2$ when B pays $3$ and $-4.5$ when B pays $-10$.
Overlap is an assumption about the log, and no estimator repairs its absence.
:::

::: note
The last option is weighted importance sampling's answer, which is equally blind to B. Follow-up: what would have to be true of the log for the estimate to be trusted? The operator must have tried B sometimes, and we must know how often.
:::

## Closing
{short: CLOSING}

A log cannot prove a policy, so practice tests it on the real system in stages.\
The close sets the four streams side by side and fills the map's last cell.

### What deployed systems did — stay near the operator, then test in stages
::: table center
| system | what was learned from | method family | how it was checked on the real system |
|---|---|---|---|
| coal power plants | 1 to 2 years of logs | a learned model with safety constraints | operators applied the recommendations in one-hour trials |
| data-centre cooling | 15 to 20 months of controller logs | TD3+BC on a physical model | a testbed, then 4 units, 6 units, all units |
| commercial chiller plants | months of logs, then its own data | an ensemble's pessimism | alternating days against the old controller |
| ride-hailing dispatch | historical trips | a value learned from the log, one improvement step | alternating three-hour slices |
| inventory | two years of weekly history | the history replayed as a simulator | a randomised test on 10,000 products |
:::

::: reveal
::: keypoint
Every one of them kept the learned policy close to the logged behaviour, or kept the old controller as a fallback.
==Every one of them also took its decisive evidence from a staged comparison on the real system.==
:::
:::

::: note
In order: DeepThermal (Zhan et al., AAAI 2022), combustion efficiency up by 0.3 to 0.65 percentage points at four plants; data-centre cooling (Zhan et al., ICLR 2025), next slide; chiller plants (Luo et al., 2022), about 9% and 13% energy saved at two sites over three months; DiDi's order dispatching (Qin et al., INFORMS Journal on Applied Analytics, 2020), a further 0.5 to 2% on driver income and response rate, with time-slice rotation because a user-level A/B test would have both policies compete for the same drivers; Amazon's inventory control (Madeka et al., 2022), inventory about 12% lower with no detectable change in revenue, resting on the assumption that demand does not depend on the buying policy. The sepsis study is the one case validated by off-policy evaluation alone, and the one that did not survive. These are the opening slide's three logs, with their results.
:::

### The same problem at scale — a data centre cooled for two thousand hours
{sub: Zhan and twelve others, “Data Center Cooling System Optimization Using Offline Reinforcement Learning” · ICLR 2025}

::: paper
- Why it is here | It is the lecture's problem on a real plant, with a log from the old controller.
- What it is | Session 1's TD3+BC, run on a model of the room built with physical structure.
- Why it matters | It ran in production server rooms, and its roll-out is published.
:::

::: flow | |
- **The log** | 15 to 20 months of the old controller, whose set-points rarely moved: the heater's thin log
- !**The learner** | TD3+BC, on a learned model constrained by physics: Lecture 5's system knowledge
- **The roll-out** | a testbed first, then 4 units, 6 units, all units, each stage compared with the old controller
:::

::: reveal
::: keypoint
It combined a thin log, a policy held close to it, structure where the data runs out, and a staged test.
==Every element is from this course, and none of them is the newest method.==
:::
:::

::: note
About 180,000 and 140,000 logged samples at five-minute steps from two production server rooms. The model is a graph network with a time-reversal-symmetry constraint; TD3+BC runs in its latent space; safety enters as reward penalties on aisle temperature. Result: 14 to 21% less cooling energy than the PID controller over more than 2,000 hours of closed-loop operation in 2024, with no thermal violation; on the testbed CQL and a rule-based baseline saved energy and violated the temperature limit. The comparison is over periods of matched load, not randomised.
:::

### Then the struck line comes back — offline to online
{sub: Nakamoto and seven others, “Cal-QL: Calibrated Offline RL Pre-Training for Efficient Online Fine-Tuning” · NeurIPS 2023}

::: paper
- Why it is here | A staged test brings new transitions, so Lecture 11's append line returns.
- What it is | CQL whose push-down stops at the value of the logged behaviour, so that its values are not too low.
- Why it matters | It is the usual practice: train on the log, then improve with a little interaction.
:::

::: widget offline-pictures {"mode":"dip","scale":0.9}
The curve shows success before and after the switch from the log to the system.
:::

::: reveal
::: keypoint
A value trained to be pessimistic starts too low, and the policy gets worse on the first new data before it improves.
==Two fixes remove the drop: keep the value from starting too low, or take half of every batch from the log.==
:::
:::

::: note
The dip: CQL's values sit far below true returns, so the first online steps rescale the critic and the policy degrades meanwhile. Cal-QL clips the push-down at the behaviour's Monte Carlo value: one max added to CQL; best on 9 of 11 fine-tuning tasks. RLPD (Ball et al., ICML 2023) skips pre-training: an online learner with layer normalisation in the critic, half of each batch from the log and half from new data. WSRL (ICLR 2025) pre-trains, discards the log and warms up with a few thousand steps of the frozen policy. AWAC was written for this in 2020: methods with an explicit operator model improved slowly online. The most quoted number is from robot grasping (QT-Opt, 2018): 87% success from 580,000 logged grasps, 96% after 28,000 more of its own. Berkeley's course now gives this topic a third of its second lecture.
:::

### The methods of both sessions, side by side
::: table center
|   | **weighted cloning** | **TD3+BC** | **CQL** | **IQL** |
|---|---|---|---|---|
| its family | logged actions only | a pull to the log | a lower value off the log | logged actions in the backup |
| what is changed | the policy's training data | the actor's loss | the critic's loss | the backup itself |
| what it assumes | good actions are in the log | a good critic near the log | a well-aimed penalty | several actions per state |
| what it leaves | cannot pass the log | a weight to tune | a weight to tune | cannot pass the log |
| in Lectures 5 and 6 | the tilt, G3 | the generator | COMs, $\mu-\kappa\sigma$ | none |
:::

::: keypoint
The methods combine: IQL takes its policy from weighted cloning, and the data centre ran TD3+BC on a physical model.
==Each controls the same thing under a different assumption: how far the learner may go beyond its evidence.==
:::

::: note
The four columns are the plan's streams A to D by their lead method. Also in each: filtered cloning and Decision Transformer in the first; BCQ and Flow Q-learning in the second; ensembles and MOPO in the third, because MOPO's penalty is the same rule on another object; XQL, SQL/EQL and IDQL in the fourth. Every stream has one dial (the temperature, ω, α or κ, τ) with the same two ends: at one the learner copies the operator, at the other it acts on its own guesses. Evaluation (Q4) and deployment (the close) apply to all four.
:::

### Which method first
::: flow | | | |
- **Clone** | the baseline to beat
- !**TD3+BC, tuned** | one weight to tune
- **IQL** | reads no unseen action
- **A generator** | when the log has several ways to act
- **Fine-tune** | if any interaction is allowed
:::

::: reveal
::: keypoint
Start with the simplest method, because its failures are easy to see.
==Report three things with any result: what the log covers, how the policy was evaluated, and how many real trials were spent.==
:::
:::

::: note
A synthesis of the advice in the 2023 to 2026 literature, not one paper's: cloning first, because on realistic image-based logs offline RL often fails to beat it (D5RL, 2024); then TD3+BC or its tuned form ReBRAC, the strongest baselines on average with IQL (CORL, 2023; Park et al., 2024, on extraction); IQL where reading unseen actions is the main risk; a flow or diffusion policy (FQL) for multi-modal logs; RLPD or Cal-QL once online steps are allowed; and, before anything else on a long task, a shorter horizon. CQL has left the comparison tables and remains in applications. The three things to report are Q4 and the close in one line: coverage, the estimator and its assumptions, the online budget.
:::

### From designs to decisions — what carried over, and what is new
::: table center
| Lectures 5 and 6: a design $x$ | Lecture 12: a policy over $(s,a)$ |
|---|---|
| the optimiser exploits the surrogate off the data | the max exploits the critic off the log |
| the tilt $q^\star\propto p\,e^{\beta\hat f}$ | weighted cloning, $\pi^\star\propto\pi_\beta\,e^{A/\lambda}$ |
| COMs, a conservative surrogate | CQL, a conservative critic |
| an ensemble's $\mu-\kappa\sigma$ | the minimum of $N$ critics, MOPO's $r-\kappa u$ |
| G3, ask the inverse map for a score | a return-conditioned policy |
| system knowledge | a physical model under the policy, as in the data centre |
| ==no counterpart== | ==stitching, the error copied through the horizon, states the operator never visited== |
:::

::: keypoint
Offline design optimisation is this lecture with a horizon of one.
==The sequence adds the last row, and only the backup over logged actions was built for it.==
:::

::: note
The Beamer draft's Part 4, completed. Left column: Ch 5 "The optimiser is an adversary", Ch 6 "A KL-regularised view", Ch 5 COMs, Ch 5 "Uncertainty is Lecture 4's tool, with the sign turned", Ch 6 G3, Ch 5 Act 4. The 2025 survey of offline model-based optimisation (Kim et al.) separates the two fields at the same place: sequential credit assignment. One bridge runs the other way: Design-Bench's Hopper Controller task turns policy search into a design problem over (policy weights, return) pairs.
:::

### What each method learned from the same 240 transitions
::: widget log-heater {"mode":"all","view":"plane"}
The learners of both sessions use one log, and the picture shows the gain each of them found.
:::

::: note
The gains and what they earn: the clone 0.26, −1.150; weighted cloning 0.43, −0.910; IQL 0.43, −0.909; TD3+BC 0.57, −0.861; CQL 0.575, −0.861; the day shift 0.40, −0.929; the optimum 0.588, −0.860; Q-learning on the log, −191. Two points. The two learners that proposed actions off the log, each with its own safeguard, are the two that reached the optimum; the two that only reweighted logged actions stopped at the day shift. And the best and the worst result of the lecture, −0.861 and −191, came from the same 240 transitions.
:::

### The map, complete
::: widget course-cube {"step":5}
Lecture 0's cube reaches its last cell.
:::

::: note
The cell is the one Lectures 8, 10 and 11 were in; this lecture deepened inside it. The one axis the course never crossed is the number of agents: with several decision makers the outcome depends on their interaction, and solution concepts such as equilibria take the place of a single optimum. That is where IE579 begins.
:::

### Notation — the symbols of this lecture
{sub: and where the papers and earlier lectures differ}

::: table center
| symbol | meaning | elsewhere |
|---|---|---|
| $\mathcal D$ | the log of $(s,a,r,s')$ | "batch", "dataset" |
| $\pi_\beta$ | the operator, the policy that collected the log | $\mu$ in AWR; $\hat\pi_\beta$ in CQL |
| $\lambda$ | temperature of weighted cloning | Lecture 6's tilt used $\beta=1/\lambda$; IQL's $\beta$ is $1/\lambda$ |
| $\omega$ | TD3+BC's weight on the critic, relative to $\overline{\lvert Q\rvert}$ | the paper's $\alpha$ |
| $\alpha$ | CQL's weight | as in the paper, and as Lecture 5's COMs |
| $\kappa$ | weight of an uncertainty penalty | MOPO's $\lambda$; Lecture 5's $\mu-\kappa\sigma$ |
| $\tau$ | IQL's expectile | Lecture 10 wrote $\tau$ for a trajectory |
| $\sigma_m(s,a)$ | what the model does not know at $(s,a)$ | MOPO's $u(s,a)$; as in Lecture 11 |
:::

### Reading guide — one paper per stream, then the present
::: table center
| to read | for |
|---|---|
| Levine, Kumar, Tucker and Fu (2020), “Offline Reinforcement Learning: Tutorial, Review, and Perspectives on Open Problems” | the field as of 2020 |
| Nair et al. (2020), AWAC · Fujimoto and Gu (2021), TD3+BC | the policy side |
| Kumar et al. (2020), CQL · Kostrikov et al. (2022), IQL | the value side |
| Yu et al. (2020), MOPO · Chen et al. (2021), Decision Transformer | a model, and no backup at all |
| Park et al. (2024), “Is Value Learning Really the Main Bottleneck in Offline RL?” | what limits a method today |
| Park et al. (2025), “Horizon Reduction Makes RL Scalable” · Zhan et al. (2025), data-centre cooling | what is open, and what is deployed |
:::

::: keypoint
Read the 2024 paper before the algorithms of 2023 to 2026, because it says which differences between them matter.
:::

### A value is a guess where the log has no data.<br>Offline RL means not acting on that guess.
{layout: standout}

Keep the policy where the log is, and lower the value where it is not.<br>Read no unseen action when possible, and check the result before it runs.

### Questions?
{layout: standout}

The course walked two axes of its map: one decision or many, a given model or data.<br>The axis it left is the number of agents.<br>==IE579 Game Theory and Multi-Agent Reinforcement Learning== begins there.
