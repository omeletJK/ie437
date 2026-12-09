---
ch: 8
title: Value-Based Reinforcement Learning
subtitle: Learning to act when the model is gone
tagline: The Bellman equation of Lecture 7, now *sampled* instead of *solved*
blurb: >-
  Without Lecture 7's model the Bellman equation can only be sampled, not solved.
  The bandit, Monte Carlo and temporal-difference learning, SARSA and Q-learning appear on Lecture 7's
  backup tree, together with the cost of exploring.
  DQN replaces the table with a network and meets three problems that the network creates.
course: IE437 · Data-Driven Decision Making and Control
author: Jinkyoo Park
institute: KAIST
lineage: A
lineage_here: dd-A
cube:
  stages: dynamic
  model: data-driven
  agents: single agent
crossing: model
cube_from:
  model: model-based
inherits: the Bellman optimality equation (Lecture 7)
handoff: the max over continuous actions (Lecture 9)
questions:
  - Evaluate?
  - Improve?
  - Explore?
  - Scale?
---

### Value-Based Reinforcement Learning
{layout: title}

### Lecture 7 computed every backup from a given model
::: tracker
:::

::: lineage dd-A
:::

::: reveal
::: keypoint
Lecture 7 was given $T$ and $R$ and computed every backup.
This lecture has no model, so ==every backup must be sampled.==
:::
:::

::: note
The tracker shows the crossing: still dynamic, still one agent, but the model axis moves from model-based to data-driven. The lineage grid puts this lecture in the OR row, data-driven column. The whole lecture is Lecture 7's backup diagram with the expectation replaced by one observed transition.
:::

### The course's four problems — one state or many, model known or unknown
{sub: the course has now visited all four cells}

::: widget rl-roadmap {"grid":"problems","cells":["bandit","rl"]}
In the lower row the action changes the next state.
In the right column the model is gone, and only experience remains.
==This lecture moves to the right column, first for one state and then for many.==
:::

::: note
Source p. 9. The same frame returns as the map of model-free methods from the next act on. The students know three of the four cells: Lecture 1 and 4 optimise with a model, Lecture 7 plans with a model. The bandit is the warm-up: no states to move between, so exploration can be seen on its own before the Bellman equation returns.
:::

### Learning route — four acts on one map of methods
::: widget rl-roadmap {}
Act 1 estimates the value of a fixed policy in both columns.
Act 2 builds control on the on-policy row, and Act 3 moves to the off-policy row.
Act 4 keeps Q-learning and ==replaces the table with a network.==
:::

::: small
*Prediction* scores a fixed policy, and *control* finds a better one.
To *bootstrap* is to build the target from the current estimate of the next state, without waiting for the outcome.
An *on-policy* method learns the value of the policy that collects the data, and an *off-policy* method learns another policy's value.
:::

::: reveal
::: keypoint
Every backup picture is Lecture 7's tree with one thing sampled.
Each demo follows an algorithm box, so ==predict the demo from the box.==
:::
:::

::: note
Bring from Lecture 7: the Bellman expectation and optimality equations, policy evaluation, policy improvement, and the backup tree.
The map is the source's own table (pp. 12, 17, 49, 59), where it appears four times with the current cell filled. It is shown once here, with no cell lit; the act dividers carry the questions, and the map returns lit only at the end of Act 3, where its cells are filled.
Columns: estimate from whole episodes, or from single transitions. Rows: evaluate the policy that collects the data, or another one. Act 1 is prediction, before any control, so it uses both columns for a fixed policy. Act 2 lights the on-policy row (Monte Carlo control, SARSA), Act 3 the off-policy row (Q-learning, with off-policy Monte Carlo greyed as not in this course), and Act 4 keeps the Q-learning cell and changes only what holds Q.
First pass: follow the idea from a sampled return to a sampled one-step target, then to Q, then to the two control rules. The derivations, the worked numbers and the convergence conditions sit beside their ideas, in the body: they are taught, not archived.
:::

## Act 1 — evaluation without a model
{short: ACT 1, num: Act 1}

**Q1.** How good is a fixed policy when $T$ and $R$ are unknown?

### The smallest problem — one state and $n$ arms
{q: 1}

::: qstrip
:::

::: widget bandit-arms {"mode":"arms","eps":0.1,"seed":3}
Each lever pays a random reward around a hidden mean, and the dot marks that mean.
The bar is the ==average of what that arm has paid so far==, and the number below it counts the pulls.
:::

::: small
**The value of an arm** is its mean reward, $Q^*(a)=\E[r\mid a]$.
The estimate is the sample mean of the arm's pulls so far, and the greedy choice is the arm with the largest estimate.
:::

::: note
Ask the class to choose the next arm before each pull. Source pp. 4–7: the n-armed bandit. No states to move between: choose an arm, receive a reward, repeat. The true value is the mean reward of the arm; the estimate is the sample mean of what it paid. Greedy choice: pull the arm with the largest estimate. The trap: an arm never pulled keeps its first poor estimate for ever. The exploiting-versus-exploring example from the source, a job versus graduate school, is Lecture 7's opening picture again.
:::

### The exploration trade-off — a little exploring finds the best arm
::: widget bandit-arms {"mode":"curves"}
The curves average two hundred bandits with ten arms each over a thousand pulls.
The greedy player locks onto the first good arm.
==An exploring player gives up a little reward at every step and finds the best arm.==
:::

Every algorithm in this lecture explores by **$\varepsilon$-greedy** on the estimate $Q_t(a)$ after $t$ pulls:

$$\pi(a) = \frac{\varepsilon}{|\mathcal A|} + (1-\varepsilon)\,\mathbb 1\big[a = \argmax_{a'} Q_t(a')\big] \qquad\text{every arm with probability at least } \varepsilon/|\mathcal A|$$

::: note
Source p. 8, Sutton and Barto's 10-armed testbed. With epsilon = 0.1 the average reward settles higher than with 0.01 at first, and 0.01 overtakes it eventually because it wastes fewer pulls once it has found the best arm. With epsilon = 0 the curve is flat and low. In the limit every arm is pulled infinitely often, so the estimates converge, and the probability of choosing the optimal action converges to more than 1 minus epsilon. The MDP version of this trade-off is Act 2.
:::

### From an average to an update
{math: compact, sub: the bandit's sample mean, rewritten so that no past reward is stored}

**The incremental mean** gives every update of this lecture its shape, old estimate plus step size times error:

$$\begin{aligned}
Q_n &= \frac{1}{n}\sum_{i=1}^{n} r_i &&\textcolor{#D64545}{\scriptstyle \text{the average of the } n \text{ rewards one arm has paid}} \\
&\step{1}{= \frac{1}{n}\Big(r_n + (n-1)\,Q_{n-1}\Big)} &&\step{1}{\textcolor{#D64545}{\scriptstyle \text{the first } n-1 \text{ rewards are the old average}}} \\
&\step{2}{= Q_{n-1} + \frac{1}{n}\big(r_n - Q_{n-1}\big)} &&\step{2}{\textcolor{#D64545}{\scriptstyle \text{old estimate, plus a fraction of the error}}} \\
&\step{3}{\approx Q_{n-1} + \alpha\big(r_n - Q_{n-1}\big)} &&\step{3}{\textcolor{#D64545}{\scriptstyle \text{a constant step size forgets old rewards and tracks a moving target}}}
\end{aligned}$$

::: reveal
::: keypoint
$\alpha$ is the ==step size==, or learning rate, and it sets how far one observation moves the estimate.
Every update rule in this lecture is this line with a different **target** in place of $r_n$: a return, a one-step target, a max.
:::
:::

::: note
Source p. 29, moved here so that alpha is met on the simplest problem before any algorithm uses it. With 1/n the estimate is the exact sample mean; with a constant alpha the recent rewards weigh more, which is what a policy that keeps changing needs. The stochastic gradient reading: this is one step of gradient descent on the squared error between the estimate and the observation. Typical values: alpha between 0.01 and 0.5 in the demos of this lecture.
:::

### Reinforcement learning — the agent sees only its own experience
::: widget mdp-pictures {"mode":"loop"}
The loop is Lecture 7's loop, but the agent no longer sees $T$ and $R$.
The agent acts, and the environment answers with a reward and a next state.
==This stream of transitions is the only information about $T$ and $R$.==
:::

**The template of reinforcement learning** has one line per step:

$$\text{for } t=1,2,\dots:\quad a_t \leftarrow \pi(s_t)\ \ (\text{decision}),\qquad r_{t+1},\,s_{t+1}\ \ (\text{environment}),\qquad V,\,Q \leftarrow \text{update}\ \ (\text{learning})$$

::: note
Source pp. 10–11. The MDP of Lecture 7 is offline: have a model, find the policy. Reinforcement learning is online: act in the world, collect s_1, a_1, r_2, s_2, ..., and improve the policy from that. Decision making is the policy; learning is the update rule; the environment is the part we do not own.
:::

### Model-based RL — count the transitions to estimate the model
{sub: four episodes, and the model they imply}

::: widget mdp-pictures {"mode":"count"}
==The counts of each transition in four episodes give $\hat T$ as a table of fractions.==
The average rewards give $\hat R$ as a table of means.
:::

**Model-based reinforcement learning** estimates the model and then solves it with Lecture 7's value iteration.\
$T(s,a,s')$ is the transition probability $P(s'\mid s,a)$:

$$\hat T(s,a,s') = \frac{\#(s,a,s')}{\#(s,a)},\qquad \hat R(s,a,s') = \text{mean of } r \text{ over } (s,a,s'),\qquad \text{then value iteration on } (\hat T,\hat R)$$

::: note
Source pp. 14–15, one press per episode. Episodes: B east C −1, C east D −1, D exit +10 (twice); E north C −1, C east D −1, D exit +10; E north C −1, C east A −1, A exit −10. So T(B, east, C) = 2/2, T(C, east, D) = 3/4, T(C, east, A) = 1/4, R(D, exit) = +10, R(A, exit) = −10. The most literal idea: count how often each transition happened, average the rewards, plug the estimates into Lecture 7's value iteration. Perfectly valid, and the sample efficiency is good because a learned model can be replayed indefinitely. The costs: errors in the model compound through planning, and a full kernel has far more numbers than the thing we act on. Lecture 11 returns to this branch once the learned model can carry its weight.
:::

### Model-free RL — estimate $Q^*$ without the model
{sub: the question that starts model-free RL}

**Value iteration needs the model, and the policy reads only $Q^*$:**

$$Q^*(s,a) = \sum_{s'} \textcolor{#D64545}{\hat T(s,a,s')}\Big[\textcolor{#D64545}{\hat R(s,a,s')} + \gamma V^*(s')\Big], \qquad \pi^*(s) = \argmax_a Q^*(s,a)$$

::: reveal
::: keypoint
The choice of action reads only $Q^*$.
The whole model is estimated and then summed away inside $Q^*$.
==Model-free RL skips the model and estimates the value directly.==
:::
:::

::: reveal
::: small
**The order of the acts.** Act 1 scores a fixed policy, $V^\pi$, because the sampling idea is cleanest there.
Act 2 runs the same update on pairs $(s,a)$ to get $Q^\pi$.
Act 3 reaches $Q^*$.
:::
:::

::: note
Source p. 16. The red terms are the estimated model, used once in the backup and never again. Estimating them is far more than estimating Q^*: |S|^2 |A| numbers against |S| |A|. The source's sentence: why estimate T and R separately instead of Q^*(s,a) directly? The rest of the lecture answers it, and the model returns deliberately in Lecture 11.
:::

### The value of a state — written as a whole return and as one step
{fill: top, math: compact}

**The value of a state, from the definition to one step.** Each line writes the same number differently:

$$\begin{aligned}
V^\pi(s) &= \E_\pi\big[G_t \mid s_t = s\big] &&\textcolor{#D64545}{\scriptstyle \text{definition: the expected return } G_t \text{, written } U_t \text{ in Lecture 7}} \\
&\step{1}{= \E_\pi\big[r_{t+1} + \gamma r_{t+2} + \gamma^2 r_{t+3} + \cdots \mid s_t = s\big]} &&\step{1}{\textcolor{#D64545}{\scriptstyle \text{a complete episode: what Monte Carlo samples}}} \\
&\step{2}{= \E_\pi\Big[\textstyle\sum_{k\ge0}\gamma^k r_{t+k+1} \,\Big|\, s_t = s\Big]} \\
&\step{3}{= \E_\pi\Big[r_{t+1} + \gamma\textstyle\sum_{k\ge0}\gamma^k r_{t+k+2} \,\Big|\, s_t = s\Big]} &&\step{3}{\textcolor{#D64545}{\scriptstyle \text{peel one step off}}} \\
&\step{4}{= \E_\pi\big[r_{t+1} + \gamma\,V^\pi(s_{t+1}) \mid s_t = s\big]} &&\step{4}{\textcolor{#D64545}{\scriptstyle \text{bootstrapping: what TD samples}}}
\end{aligned}$$

::: reveal
::: keypoint
Line 2 and line 5 are the same number.
Monte Carlo samples line 2, and it must wait for the episode to end.
Temporal difference samples line 5, and it needs one step plus its own estimate of the rest.
:::
:::

::: note
Source pp. 43–45. This is Lecture 7's Bellman derivation again, with the model gone: the last line still holds, but the expectation can no longer be computed, only sampled. The two sampling choices are the two halves of Act 1. Everything harder is built on getting this prediction problem right.
:::

### Monte Carlo prediction — average the returns that actually happened
::: widget backup-tree {"mode":"return"}
The lit path on Lecture 7's tree is the episode that actually happened, from the first reward to the end.
==The return along that path is the sample== of line 2.
:::

**The Monte Carlo update** is the incremental mean with the return $G_t$ up to the final step $T$ as its target:

$$V(s_t) \;\leftarrow\; V(s_t) + \alpha\big[\,\textcolor{#D64545}{G_t} - V(s_t)\,\big], \qquad G_t = r_{t+1}+\gamma r_{t+2}+\cdots+\gamma^{T-t-1}r_T$$

::: note
Source pp. 19–25. Unbiased: the expectation of G_t is V^pi(s_t) exactly. No model, no bootstrap: each state's estimate stands alone and never leans on a neighbour; the source's tree on p. 25 draws the estimates as independent branches. The price: wait for the terminal state, and a long episode's return is one high-variance draw. Conventions: first-visit MC averages the return after the first visit to s in each episode; every-visit averages after every visit. Example: the episode A, B, A, terminal with rewards 1, 2, 3 and gamma 1 gives returns 6 and 3 after the two visits to A; first-visit uses 6, every-visit uses both. Neither single-episode number is the true value; the average over episodes is.
:::

### Algorithm — Monte Carlo prediction
**First-visit Monte Carlo** is the evaluation half of Act 2's control loop:

::: algorithm Monte Carlo prediction | input $\pi$, step size $\alpha$; output $V\approx V^\pi$
[initialise] $V(s)\leftarrow 0$ for every $s\in\mathcal S$
[for each] episode
  [run $\pi$] $s_0,a_0,r_1,s_1,\dots,r_T,s_T$ // act to the end, with no update yet
  [for each] state $s_t$ first visited at $t$
    [return] $G_t\leftarrow r_{t+1}+\gamma r_{t+2}+\cdots+\gamma^{T-t-1}r_T$ // what actually happened after $t$
  ! [learn] $V(s_t)\leftarrow V(s_t)+\alpha\,[\red{G_t}-V(s_t)]$ // the only line that changes down the ladder
---
in code one backward pass computes every return with one addition each: for $t=T-1,\dots,0$, &nbsp; $G\leftarrow r_{t+1}+\gamma G$
:::

::: small
**First-visit** Monte Carlo uses only the return after a state's first appearance in an episode.
**Every-visit** Monte Carlo uses the return after each appearance.
Both converge to $V^\pi$, and the boxes in this lecture use first-visit.
:::

::: note
Source pp. 19–21 and 34. The box reads in the order of the idea: run, collect each return, learn. The footer gives the implementation: walk the episode backwards so one running G collects every return, G_t = r_{t+1} + gamma G_{t+1}, one addition per step; walking forwards would re-sum the rest of the episode at every t. The same loop with (s_t, a_t) in place of s_t estimates Q^pi, which Act 2 needs.
:::

### Temporal difference — update from one step and the current estimate

::: widget backup-tree {"mode":"sample"}
The tree stops after ==the one successor that happened==, and the cone is the current estimate of the rest.
:::

**The TD(0) update** evaluates a policy from one step.\
==Bootstrapping== means putting the estimate $V(s_{t+1})$ inside the target:

$$V(s_t) \;\leftarrow\; V(s_t) + \alpha\big[\,\underbrace{r_{t+1} + \gamma V(s_{t+1})}_{\textcolor{#D64545}{\text{the TD target}}} - V(s_t)\,\big]$$

::: note
Source pp. 44–46. Do not wait: after a single transition (s_t, r_{t+1}, s_{t+1}) update towards the one-step target. The target contains V(s_{t+1}), our own current estimate, which is bootstrapping. Online and incremental, so long or non-terminating tasks are fine. The target has lower variance than a whole return, one reward and one estimate instead of a trajectory of noise, and it is biased by whatever error V(s_{t+1}) carries now.
:::

### One transition — the TD target and the Monte Carlo target
::: widget backup-tree {"mode":"sample","nums":{"v":2,"v1":3,"r":1,"alpha":0.2,"gamma":0.9,"mc":{"r2":4}}}
The widget puts numbers on the same transition.
The TD target is available ==the moment the step is taken.==
The Monte Carlo target waits for the episode's end, which comes one step later with a reward of 4.
:::

::: note
V(s) = 2, V(s') = 3, alpha = 0.2, gamma = 0.9, reward 1 on the first step. TD target 1 + 0.9 × 3 = 3.7; TD error 1.7; new V(s) = 2 + 0.2 × 1.7 = 2.34. If the next transition pays 4 and ends the episode, the Monte Carlo target is 1 + 0.9 × 4 = 4.6 and the new V(s) would be 2 + 0.2 × 2.6 = 2.52. Both are old estimate + step size × prediction error; TD uses an estimate of the future, MC waits for the realised one. If the first transition had ended the episode both targets would be 1, because the terminal continuation is zero.
:::

### Algorithm — tabular TD(0)
**TD(0) prediction** is the loop that the next demo runs:

::: algorithm tabular TD(0) | input $\pi$, step size $\alpha$; output $V\approx V^\pi$
[initialise] $V(s)\leftarrow 0$ for every $s\in\mathcal S$
[for each] episode
  [start] $s\leftarrow s_0$
  [for each] step, until $s$ is terminal
    [act] $a\leftarrow\pi(s)$, take $a$, observe $r$, $s'$ // one transition
  ! [learn] $V(s)\leftarrow V(s)+\alpha\,[\red{r+\gamma V(s')}-V(s)]$ // now, not at the end of the episode
    [move] $s\leftarrow s'$
:::

::: reveal
::: keypoint
Predict from the two boxes ==whose error falls first on identical episodes, Monte Carlo's or TD's.==
:::
:::

::: note
Source p. 46. Compare with Lecture 7's iterative policy evaluation: the sum over successors weighted by T has become the one successor that occurred. One sample backup per step instead of one full backup per state.
:::

### Monte Carlo and TD on the same episodes — TD settles first
::: widget mc-vs-td {"alpha":0.1,"seed":7,"auto":100}
The walk starts at C and moves at random among five states, with reward 1 only on leaving to the right.
Monte Carlo and TD see ==identical== episodes and differ only in the target.
TD's estimates settle first, and a larger $\alpha$ degrades Monte Carlo first.
:::

::: note
Source p. 57, Sutton and Barto's random walk. The true value of the i-th state from the left is i/6. Watch TD's one-step target settle while the realised returns keep jittering; raise alpha and Monte Carlo degrades first. The left panel is the estimate after the episodes so far against the true values; the right panel is the root-mean-square error over the five states. The slide arrives after 100 episodes, where TD's estimates have settled on the line and Monte Carlo's still jitter; press +100 once more in the lecture and Monte Carlo closes in too. With alpha = 0.1 TD is below MC after about twenty episodes; with alpha = 0.2 MC wanders more. Neither method dominates for every reward process, initialisation and step size, but TD usually converges faster on stochastic tasks.
:::

### Bias and variance — the Monte Carlo target against the TD target
::: cols
::: col Monte Carlo target $G_t$
**Bias:** none.\
$\E[G_t]=V^\pi(s_t)$ exactly.

**Variance:** high.\
Every random reward of the episode enters it.
:::
::: col.accent TD(0) target $r_{t+1}+\gamma V(s_{t+1})$
**Bias:** present.\
It uses $V(s_{t+1})$, and that estimate is not yet right.

**Variance:** usually lower.\
It uses one reward, one estimate and no later noise.
:::
:::

::: reveal
::: keypoint
==A whole return or one step plus a bootstrap is the most consequential choice in value-based RL.==
Act 4 shows that the bootstrap is one of three ingredients that can make learning diverge.
:::
:::

::: note
The bridge between them: bootstrap after n steps, G_t^(n) = r_{t+1} + ... + gamma^{n-1} r_{t+n} + gamma^n V(s_{t+n}); n = 1 is TD(0), n = infinity is Monte Carlo, and TD(lambda) averages all n geometrically. The whole family is one dial between low bias with high variance and higher bias with low variance.
:::

### DP, Monte Carlo and TD — what each one borrows
::: cols c3
::: col Dynamic programming (Lecture 7)
It updates from estimates, so it **bootstraps**.

It needs the explicit model.
:::
::: col Monte Carlo
It learns from experience with **no model**.

It must wait for the episode to end.
:::
::: col.accent Temporal difference
It needs no model, like Monte Carlo.

It bootstraps, like dynamic programming.
:::
:::

::: reveal
::: keypoint
TD $=$ the model-freeness of Monte Carlo $+$ ==the bootstrapping of dynamic programming.==
This combination makes TD the basis of SARSA, Q-learning and DQN.
:::
:::

::: note
Source p. 42, the diagram with the two red arrows into TD. The yellow box at its foot is the rest of the lecture: TD generalised policy iteration, on-policy as SARSA and off-policy as Q-learning.
:::

### Check — Monte Carlo against TD
{q: 1}

::: quiz Monte Carlo averages actual returns after the episode.<br>TD updates after one step from its own estimate.<br>What is the trade-off?
- =MC's full return is unbiased, and TD adds bootstrap bias but often lowers variance and updates at once
- MC has lower variance and higher bias, and TD has the reverse
- Both are unbiased, and TD is only faster to compute
- TD is unbiased only in deterministic environments, where it equals MC
MC's target is a real sampled return. It is correct in expectation, but it carries the noise of every later step. TD's target $r + \gamma V(s')$ uses a current estimate. It inherits that estimate's error and discards the later noise. Act 4 shows that bootstrapping is one of the three ingredients that can make learning diverge.
:::

## Act 2 — improvement without a model
{short: ACT 2, num: Act 2}

**Q2.** Act 1 scores a policy.\
How can the policy improve without $T$?

### Why $V$ is not enough — the greedy step on $V$ needs $T$
{q: 2, math: compact, fill: tight}

::: qstrip
:::

::: widget backup-tree {"mode":"eval","q":true}
In Lecture 7's picture $Q$ sits on the chance node, ==one lookahead past $V$.==
:::

$$\pi'(s) = \argmax_a \sum_{s'} \textcolor{#D64545}{T(s,a,s')}\big[R(s,a,s') + \gamma V(s')\big] \qquad\Longrightarrow\qquad \pi'(s) = \argmax_a\, \hl{Q(s,a)}$$

::: reveal
::: keypoint
The lookahead on $V$ needs $T$, but $Q$ already contains it, so ==the greedy step on $Q$ needs no model.==
:::
:::

::: note
Source p. 26. The source's own sentence from Lecture 7: the Q function caches the results of all one-step-ahead search. The cache was worthless while the model was free; it is the whole game now. This is the reason value-based RL learns Q, not V. Estimating Q^pi by Monte Carlo is the same loop as before with (s, a) in place of s, pp. 27–28.
:::

### Generalised policy iteration — both halves now run on samples
{fill: tight, math: compact}
::: widget mdp-pictures {"mode":"gpi","labels":"q"}
Evaluation makes $Q$ agree with $\pi$, improvement makes $\pi$ greedy on $Q$, and ==each half now runs on samples.==
:::

**The two halves without a model:**

$$\text{evaluate:}\ \ Q \to Q^\pi \ \text{ by Monte Carlo returns, or by TD: SARSA}, \qquad \text{improve:}\ \ \pi \to \varepsilon\text{-greedy}(Q)$$

::: reveal
::: keypoint
==Every pair $(s,a)$ must be tried==, and a disliked action costs reward, so ==exploration has a cost.==
:::
:::

::: note
The two halves meet where both hold. A greedy policy never tries the actions it dislikes, so it never learns they were good: improvement now costs exploration, which is the next slide. Source pp. 31–33. Two assumptions make Monte Carlo control exact: infinitely many episodes, and exploring starts, every (s, a) begun from with positive probability. The first is relaxed as in Lecture 7, stopping evaluation early; the second is relaxed by a soft policy, the next slide.
:::

### $\varepsilon$-soft policies — every action keeps a minimum probability
{math: compact, fill: tight}

::: widget bandit-arms {"mode":"soft","eps":0.2}
Every action keeps at least $\varepsilon/|\mathcal A|$, and ==the greedy action takes the remaining $1-\varepsilon$.==
:::

An **$\varepsilon$-soft** policy gives every action at least $\varepsilon/|\mathcal A(s)|$, and **$\varepsilon$-greedy** puts the rest on the greedy action:

$$\pi(a\mid s) = \frac{\varepsilon}{|\mathcal A(s)|} + (1-\varepsilon)\,\mathbb 1\big[a = \argmax_{a'} Q(s,a')\big]$$

::: reveal
::: keypoint
The policy itself keeps trying every pair $(s,a)$, so ==episodes need not start at randomly chosen pairs.==
:::
:::

::: note
The bandit's rule now acts as the policy at every state. The greedy limit is optimal when epsilon decays to zero. Source p. 37: the two bar charts, epsilon/|A| on every action with the greedy action's bar raised by 1 minus epsilon. For four actions and epsilon = 0.2 the greedy action has probability 0.85 and each other action 0.05. The bandit's dilemma, spend on what you know or pay to learn more, now lives inside every state; the dynamics are back but the trade is the same.
:::

### Policy improvement still holds for soft policies
{fill: top, math: compact, sub: the proof, if time allows · Act 2 needs only the keypoint}

**The $\varepsilon$-greedy improvement theorem** extends Lecture 7's theorem to policies that keep exploring.\
Let $\pi$ be any $\varepsilon$-soft policy, and let $\pi'$ be the $\varepsilon$-greedy policy on $Q^\pi$.\
$Q^\pi(s,\pi'(s))$ is shorthand for the value of drawing one action from $\pi'$ and following $\pi$ afterwards:

$$\begin{aligned}
Q^\pi\big(s,\pi'(s)\big) &= \sum_a \pi'(a\mid s)\,Q^\pi(s,a) &&\textcolor{#D64545}{\scriptstyle \text{one step of } \pi' \text{, then } \pi} \\
&\step{1}{= \frac{\varepsilon}{|\mathcal A|}\sum_a Q^\pi(s,a) + (1-\varepsilon)\max_a Q^\pi(s,a)} &&\step{1}{\textcolor{#D64545}{\scriptstyle \text{the soft part, and the greedy part}}} \\
&\step{2}{\ge \frac{\varepsilon}{|\mathcal A|}\sum_a Q^\pi(s,a) + (1-\varepsilon)\sum_a \frac{\pi(a\mid s)-\varepsilon/|\mathcal A|}{1-\varepsilon}\,Q^\pi(s,a)} &&\step{2}{\textcolor{#D64545}{\scriptstyle \text{a max beats any average: weights} \,\ge 0\, \text{ as } \pi \text{ is } \varepsilon\text{-soft, summing to } 1}} \\
&\step{3}{= \sum_a \pi(a\mid s)\,Q^\pi(s,a) \;=\; V^\pi(s)} &&\step{3}{\textcolor{#D64545}{\scriptstyle \text{the two } \varepsilon \text{ terms cancel.}\quad\text{Then } V^{\pi'}\ge V^\pi \text{ by Lecture 7's theorem.}\quad\blacksquare}}
\end{aligned}$$

::: reveal
::: keypoint
The one-step criterion of Lecture 7 is met at every state, so the whole policy improves.
==Exploration does not stop improvement, but it caps improvement at the best $\varepsilon$-soft policy.==
:::
:::

::: note
Source p. 38. Line 2 splits pi' into its uniform epsilon part and its greedy 1 minus epsilon part. Line 3 is the only inequality: the weights (pi(a|s) minus epsilon/|A|) divided by (1 minus epsilon) are non-negative because pi is epsilon-soft, and they sum to one, so their weighted average of Q is at most the max. Line 4 collects terms back into sum_a pi(a|s) Q^pi(s,a), which is V^pi(s). The policy improvement theorem of Lecture 7 then gives V^{pi'} at least V^pi everywhere. Equality means pi is already the best epsilon-soft policy.
:::

### Algorithm — on-policy Monte Carlo control
**Monte Carlo control with a soft policy** evaluates and improves once per episode:

::: algorithm $\varepsilon$-soft on-policy Monte Carlo control | input $\varepsilon$, step size $\alpha$; output $Q\approx Q^*$ and $\pi$
[initialise] $Q(s,a)\leftarrow 0$, $\pi\leftarrow$ any $\varepsilon$-soft policy
[for each] episode
  [run $\pi$] $s_0,a_0,r_1,s_1,\dots,r_T,s_T$ // act to the end
  [for each] pair $(s_t,a_t)$ first visited at $t$
    [return] $G_t\leftarrow r_{t+1}+\gamma r_{t+2}+\cdots+\gamma^{T-t-1}r_T$
  ! [evaluate] $Q(s_t,a_t)\leftarrow Q(s_t,a_t)+\alpha\,[\red{G_t}-Q(s_t,a_t)]$ // the Monte Carlo update, now on $Q$
  [for each] state $s$ in the episode
    [improve] $\pi(a\mid s)\leftarrow 1-\varepsilon+\varepsilon/|\mathcal A|$ for $a=\argmax_{a'}Q(s,a')$, else $\varepsilon/|\mathcal A|$ // $\varepsilon$-greedy on $Q$
:::

::: note
Source pp. 34 and 39. Step 2 is policy evaluation by returns, step 3 is policy improvement with the soft greedy policy. Exploring starts, assuming every (s, a) can be a start, is the source's first version; the soft policy removes that assumption. The demo on the next two slides runs this box as written: first-visit returns, a constant step size, the soft greedy policy re-read from Q after every episode.
:::

### The corridor — a near reward of $+1$ and a far reward of $+5$
::: widget gpi-explore {"mode":"problem"}
The agent starts between a near reward of $+1$ and a far reward of $+5$.
Every step costs a little, and an episode ends on either reward.
==Predict whether an agent that never explores ever sees the $+5$.==
:::

::: note
State the arena before running anything: three rows, start in the middle, +1 two cells to the left, +5 at the far right, step cost 0.05, episode ends on either reward. Ask for a prediction: which reward does a greedy agent settle for, and what fraction of (s, a) pairs does it ever try.
:::

### Exploration in the corridor — the greedy agent never finds the $+5$
::: widget gpi-explore {"eps":0.3,"seed":4,"rule":"mc"}
Two agents run the Monte Carlo control box and differ only in $\varepsilon$.
The greedy agent settles on the near $+1$ that it found first.
==It never tries the actions it dislikes, so their values are never corrected.==
The exploring agent loses a little reward per episode and finds the far $+5$.
:::

::: note
The coverage figure under each grid is the count: the fraction of (s, a) pairs tried at least once. The widget runs 250 episodes of the Monte Carlo control box on arrival: the greedy agent has tried a quarter of the pairs and its arrows all point to the +1; the exploring agent has tried most of them and reaches the +5. Press +1 ep to replay. Cycle epsilon to see the trade: with epsilon 0.2 the +5 is still found, with less coverage; with epsilon 0.1 both agents settle for the +1 within 250 episodes, so too little exploring is slow, not safe.
:::

### SARSA — TD control on the backup tree
{math: compact, fill: tight}

::: widget backup-tree {"mode":"sarsa"}
The $\varepsilon$-greedy policy picks $a$, the world answers with $r$ and $s'$, and ==the same policy picks $a'$.==
The action $a'$ stands in the target, and the agent executes it after the update.
:::

**The SARSA update** is Monte Carlo control with the TD target in place of the return.\
Its name is the tuple $(s,a,r,s',a')$ that one update uses:

$$Q(s,a)\leftarrow Q(s,a)+\alpha\big[r+\gamma\, \textcolor{#D64545}{Q(s',a')} - Q(s,a)\big]$$

::: note
Source pp. 51–55 draw exactly this: s^0, three actions, a^2 chosen with probability 1 minus epsilon, r_{t+1} and s^1 observed, then at s^1 the behaviour policy chooses a^1 and Q(s^1, a^1) stands in the target. The last press executes a^1: the green transition to s_{t+2} is the same action, now taken, which is what on-policy means in the picture. State, Action, Reward, State, Action: the name is the tuple. Because the next action is the behaviour policy's, SARSA estimates Q^pi for the behaviour policy and improves it towards greediness at the same time, as all on-policy methods do.
:::

### Algorithm — SARSA
::: algorithm SARSA, on-policy TD control | input $\varepsilon$, step size $\alpha$; output $Q$ and the $\varepsilon$-greedy $\pi$
[initialise] $Q(s,a)\leftarrow 0$
[for each] episode
  [start] $s\leftarrow s_0$, then choose $a$ from $s$, $\varepsilon$-greedy on $Q$
  [for each] step, until $s$ is terminal
    [act] take $a$, observe $r$, $s'$
    [choose] $a'$ from $s'$, $\varepsilon$-greedy on $Q$ // the next action, before the update
  ! [learn] $Q(s,a)\leftarrow Q(s,a)+\alpha\,[r+\gamma\,\red{Q(s',a')}-Q(s,a)]$ // the action actually taken next
    [move] $s\leftarrow s'$, $a\leftarrow a'$
:::

::: small
Both of Act 1's estimators fit the same control loop, with the same greedy step and the same cost of exploring.
SARSA learns the value of the exploring policy it runs.
It reaches the optimal policy only if every $(s,a)$ keeps being visited and $\varepsilon$ decays to zero, for example $\varepsilon_t = 1/t$.
:::

::: note
Source p. 50. The behaviour policy and the estimation policy are the same epsilon-greedy policy. Converges to the optimal policy if every (s, a) is visited infinitely often and epsilon decays, for example epsilon = 1/t.
:::

### Check — what a fixed $\varepsilon$ converges to
{q: 2}

::: quiz On-policy Monte Carlo control keeps $\varepsilon$ fixed at $0.1$ and runs for ever.<br>What does it converge to?
- The optimal policy, because $Q$ converges to $Q^*$
- =The best $\varepsilon$-soft policy, because the evaluated policy keeps acting at random one time in ten
- Nothing, because a fixed $\varepsilon$ prevents $Q$ from settling
- The optimal policy, but only if every episode starts from a random state–action pair
The $\varepsilon$-greedy improvement theorem guarantees that each round improves the policy. The loop converges, but only within the class of policies that explore with probability $\varepsilon$. For two actions, $\varepsilon=0.1$ chooses the best action with probability $0.9+0.1/2=0.95$, not 0.9. Two changes reach the optimal policy itself: a decaying $\varepsilon$, or the evaluation of a policy other than the one that collects the data. Act 3 takes the second change.
:::

## Act 3 — whose value are we learning?
{short: ACT 3, num: Act 3}

**Q3.** The data come from an exploring policy.\
Which policy's value does the update actually estimate?

### Q-learning — off-policy TD control puts the max in the target
{q: 3, math: compact, fill: tight}

::: qstrip
:::

::: widget backup-tree {"mode":"qlearn"}
At $s'$ the agent reads the three values without taking any action, and ==the best value stands in the target.==
:::

**The Q-learning update** is Lecture 7's optimality backup with the expectation replaced by one sample:

$$Q(s,a)\leftarrow Q(s,a)+\alpha\big[r+\gamma\, \textcolor{#D64545}{\max_{a'} Q(s',a')} - Q(s,a)\big]$$

::: note
Source pp. 60–66. Lecture 7's Bellman optimality equation for Q^*: the sum over s' weighted by T is replaced by the one s' that occurred, and the max over a' stays. Read the colours with the students: red edges are values looked up, not actions taken; the thick red one is the max, and it ends at its node. The last press adds the blue edge: only after the update does epsilon-greedy choose the action actually executed, best or not, here a different one, and only that branch continues into the world. The learned Q approximates Q^* directly, whatever policy is being followed, as long as every pair keeps being visited. The one difference from SARSA is the red term.
:::

### Algorithm — Q-learning
::: algorithm Q-learning, off-policy TD control | input $\varepsilon$, step size $\alpha$; output $Q\approx Q^*$
[initialise] $Q(s,a)\leftarrow 0$
[for each] episode
  [start] $s\leftarrow s_0$
  [for each] step, until $s$ is terminal
    [act] choose $a$ from $s$, $\varepsilon$-greedy on $Q$, take $a$, observe $r$, $s'$
  ! [learn] $Q(s,a)\leftarrow Q(s,a)+\alpha\,[r+\gamma\,\red{\max_{a'}Q(s',a')}-Q(s,a)]$ // the best next action, taken or not
    [move] $s\leftarrow s'$ // no $a'$ to carry, because the next action is chosen afresh
:::

::: reveal
::: keypoint
The SARSA box and the Q-learning box differ in one line.
SARSA chooses $a'$ and uses it.
Q-learning ==puts the max in the target and chooses no $a'$ for it.==
Its next action is chosen afresh by $\varepsilon$-greedy.
:::
:::

::: note
Source p. 61. The behaviour policy is epsilon-greedy; the estimation policy is greedy. The argmax action is not necessarily the one taken in the next state.
:::

### The ladder so far — four rungs below value iteration
::: widget mdp-pictures {"mode":"ladder","start":0,"upto":4,"plates":[{"title":"Value iteration (Lecture 7)","line":"for each state s:","formula":"V(s) ← \\max_a \\sum_{s′} T(s,a,s′)[R + γ V(s′)]","note":"the full backup: every successor, weighted by the model","loop":"one sweep per round"},{"title":"Monte Carlo","line":"for each visited state s, after the episode:","formula":"V(s) ← V(s) + α[\\red{G_t} − V(s)]","note":"the expectation replaced by one whole return","loop":"one episode per round"},{"title":"TD(0)","line":"for each transition (s, r, s′):","formula":"V(s) ← V(s) + α[\\red{r + γ V(s′)} − V(s)]","note":"one step sampled, the rest bootstrapped","loop":"one transition per round"},{"title":"SARSA","line":"for each transition (s, a, r, s′, a′):","formula":"Q(s,a) ← Q(s,a) + α[r + γ \\red{Q(s′,a′)} − Q(s,a)]","note":"V becomes Q, and the next action is the one actually taken","loop":"one transition per round"},{"title":"Q-learning","line":"for each transition (s, a, r, s′):","formula":"Q(s,a) ← Q(s,a) + α[r + γ \\red{\\max_{a′} Q(s′,a′)} − Q(s,a)]","note":"the next action is the best one, taken or not","loop":"one transition per round"},{"title":"DQN","line":"for a minibatch from the replay buffer:","formula":"θ ← θ + α[r + γ \\max_{a′} Q(s′,a′;\\red{θ^-}) − Q(s,a;\\red{θ})]∇_θ Q(s,a;θ)","note":"the table becomes a network with a frozen target","loop":"one minibatch per round"}]}
The red token on each rung is ==the one term of the target that changes.==
A return replaces the expectation, and then one step plus a bootstrap replaces the return.
$V$ becomes $Q$ with the action taken next, and then the max replaces that action.
:::

::: note
Read it with the Ch 7 summary in mind: Lecture 7 deleted loops, this lecture deletes the model. Value iteration's full backup becomes a return (Monte Carlo), the return becomes one step plus a bootstrap (TD), V becomes Q so that the greedy step needs no model (SARSA), and the sampled next action becomes the max (Q-learning). The sixth rung, the network, is Act 4.
:::

### SARSA and Q-learning — the same transition gives different targets
::: widget backup-tree {"mode":"qlearn","both":true,"nums":{"q":2,"r":1,"qnext":[5,1],"pick":1,"alpha":0.2,"gamma":0.9}}
At $s'$ the two actions are worth 5 and 1, and exploration happens to pick the one worth 1.
==Q-learning backs up the 5, and SARSA backs up the 1.==
:::

::: note
Q(s, a) = 2, reward 1, gamma 0.9, alpha 0.2. Q-learning: target 1 + 0.9 × 5 = 5.5, new estimate 2 + 0.2 × 3.5 = 2.70. SARSA with the action actually taken: target 1 + 0.9 × 1 = 1.9, new estimate 2 + 0.2 × (−0.1) = 1.98. The reward and the transition are identical; the difference is what behaviour we assume after arriving. The cliff makes that visible.
:::

### Why Q-learning is off-policy — the policy that acts is not the policy valued
::: widget backup-tree {"mode":"qlearn","both":true,"policies":true}
Blue is the behaviour policy $\pi_B$ that acts, and red is the estimation policy $\pi_E$ whose value is learnt.
==SARSA sets $\pi_E = \pi_B$, and Q-learning makes $\pi_E$ greedy and never executes it.==
:::

::: reveal
::: block The extreme case | act with $\varepsilon = 1$, fully at random
SARSA learns the value of random action, and Q-learning learns the optimal value from the same random actions.
:::
:::

::: note
Source pp. 75–77. Three presses: the behaviour policy acts, the world answers, the target reads s′; the last press writes both rules. Behavioural policy pi_B generates the data; the estimation policy pi_E is what the target assumes about the next step. For SARSA they coincide; for Q-learning pi_E is greedy. The convergence statement for the extreme case is tabular: finite stationary MDP, bounded rewards, gamma below 1, every pair visited infinitely often, Robbins–Monro step sizes per pair. Random actions alone do not guarantee visits to unreachable states.
:::

### Two choices sort the methods — bootstrap or not, and whose value is learnt
::: widget rl-roadmap {"cells":["mc-on","sarsa","q"],"skip":["mc-off"]}
The columns say whether the target ==bootstraps==, and the rows say ==whose policy stands in the target.==
Monte Carlo control and SARSA evaluate the policy that acts.
Q-learning learns the greedy policy's value while it acts with another policy.
:::

::: note
Source p. 59. On-policy: the policy that generates the data is the policy evaluated, exploration included. Off-policy: behaviour and target differ. Off-policy Monte Carlo control exists too, with importance weights; the grey cell says so, so that students read it as left out, not missing.
:::

### The heater without its model — one measured transition updates $Q$

::: widget backup-tree {"mode":"qlearn","names":{"s":"x=−2","s1":"x=−1","s2":"x=−2","actions":["off","heat"]},"nums":{"q":-4,"r":-2,"qnext":[-3,-1],"alpha":0.5,"gamma":0.9}}
Lecture 7's heater has lost its model, and one heating step is measured from $-2$ to $-1$ with reward $-2$.
The old estimate is $-4$.
==Predict whether this observation raises the estimate or lowers it.==
:::

::: note
Ask for the prediction before pressing. Q(−2, heat) = −4, max_a Q(−1, a) = −1, gamma 0.9, step size 0.5. Target −2 + 0.9 × (−1) = −2.9; TD error −2.9 − (−4) = 1.1; new estimate −4 + 0.5 × 1.1 = −3.45. One measured outcome moved the estimate; Lecture 7 averaged outcomes with a known model instead.
:::

### The heater, a second transition — the heating step fails

::: widget backup-tree {"mode":"qlearn","names":{"s":"x=−2","s1":"x=−2","s2":"x=−1","actions":["off","heat"]},"nums":{"q":-4,"r":-5,"qnext":[-3,-4],"alpha":0.5,"gamma":0.9}}
The estimate starts again at $-4$, and this time the heater fails.
The state stays at $-2$, the reward is $-5$, and the best continuation from there is worth $-3$.
==Work the update before revealing it.==
:::

::: note
Students write the answer first. Target −5 + 0.9 × (−3) = −7.7; TD error −3.7; new estimate −4 + 0.5 × (−3.7) = −5.85. One good or bad observation does not identify the transition probability; repeated data and a decaying step size do.
:::

### Six rooms — Q-learning one update at a time
::: widget six-rooms {}
Six rooms A to F connect through doors, and stepping outside into F pays 100.
Each observed transition makes one update, and ==only the visited entry changes.==
The reward at F reaches earlier rooms only through bootstrapping.
Name the entry that will change before each update.
:::

::: note
Source pp. 67–73, one press per observed transition; step size 0.5, discount 0.8, Q initialised to 0. Episode 1, in B, choose F at random: Q(B, F) = 0 + 0.5 × (100 + 0.8 × 0 − 0) = 50; the episode ends. Episode 2, in D, choose B: Q(D, B) = 0 + 0.5 × (0 + 0.8 × 50 − 0) = 20; then B to F: Q(B, F) = 50 + 0.5 × (100 − 50) = 75. In this deck F is terminal, so a move into F has target 100 and the converged Q*(B, F) is 100 and Q*(D, B) is 80; the source's later page treats F as a continuing state that keeps paying 100, which gives 500, and the two conventions are different MDPs. A terminal mask is part of the problem definition.
:::

### The cliff — the shortest path runs along the edge
::: widget cliff-walk {"mode":"problem"}
Every step from S to G costs $1$.
A step onto the cliff costs $100$ and sends the agent back to S.
==Predict which path an exploring agent should walk.==
:::

### The cliff — Q-learning learns the edge, and SARSA learns a safe path
::: widget cliff-walk {"eps":0.1,"seed":3}
Q-learning learns the optimal path along the edge.
Its $\varepsilon$-greedy steps sometimes fall off the cliff, so its online return is worse.
SARSA counts its own exploration in its values and learns a ==cautious== path away from the edge.
:::

::: note
Source p. 74, Sutton and Barto's cliff walking. (The source's windy gridworld, p. 58, is the same lesson for SARSA alone: the intended move and the displacement differ, and SARSA learns from the actual next state without being handed the wind model; it is left to the reading guide.) Read the online return per episode: SARSA's is higher because it values the policy it actually runs, exploration included. Neither is better; the cliff teaches the design choice. SARSA learns about a policy that sometimes explores, and is careful where exploration is costly; Q-learning learns about the policy that only exploits, and its optimal path does not account for the risk of exploring.
:::

### When does tabular Q-learning converge?
{math: compact, sub: Watkins and Dayan, Q-learning · Machine Learning 1992 · if time allows}

::: paper
- Why it is here | It guarantees that Act 3's sampled max backup still reaches $Q^*$ under two conditions.
- What it is | It proves that tabular Q-learning converges under infinite visits and decaying steps.
- Why it matters | Function approximation breaks its conditions, and Act 4 shows the consequence.
:::

**Convergence theorem.** $Q_k \to Q^*$ with probability $1$ if every $(s,a)$ is visited infinitely often and the step sizes satisfy:

$$\underbrace{\sum_t \alpha_t(s,a)=\infty}_{\textcolor{#D64545}{\text{steps large enough to travel any distance}}} \qquad\text{and}\qquad \underbrace{\sum_t \alpha_t(s,a)^2<\infty}_{\textcolor{#D64545}{\text{steps small enough for the noise to average out}}}$$

::: small
$\alpha_t = 1/t$ satisfies both.
The constant $\alpha$ of the algorithm boxes satisfies only the first condition.
The estimate then reaches the neighbourhood of $Q^*$ and jitters in a band that shrinks with $\alpha$.
:::

::: reveal
::: keypoint
The operator $Q\mapsto \E_{s'}[\,r+\gamma\max_{a'}Q(s',a')\,]$ is Lecture 7's $\gamma$-contraction with fixed point $Q^*$.
Q-learning feeds it ==one sample instead of the expectation==.
The step sizes average the noise away, and the visits keep every entry corrected.
:::
:::

::: note
Source p. 60 and the stochastic-approximation argument. A gamma-contraction: each application brings any two tables closer by the factor gamma. Finite stationary MDP, bounded rewards, gamma below 1. Exploration supplies the infinite visits, for example a fixed epsilon; the Robbins–Monro step sizes must hold per pair. What breaks under function approximation: replace the table by Q(·; w) and the update is no longer a contraction in any norm the parameters respect; the projection onto the function class can expand distances. That is the formal root of Act 4's deadly triad.
:::

### Check — what makes Q-learning off-policy
{q: 3}

::: quiz SARSA's target is $r + \gamma Q(s', a')$ with the action actually taken next.<br>Q-learning's target is $r + \gamma \max_{a'} Q(s', a')$.<br>Why does that one difference make Q-learning off-policy?
- Because the $\max$ makes the update deterministic
- Because Q-learning needs a replay buffer and SARSA does not
- =Because the target uses the greedy action, so it estimates the optimal policy's value from another policy's data
- Because SARSA converges to $Q^*$ and Q-learning does not
SARSA evaluates the policy that acts, exploration included. On the cliff it learns the safe path, because its values include the chance of a random step off the edge. Q-learning evaluates the greedy policy whatever policy acts. It learns the optimal path along the edge and then keeps falling off it. Neither is wrong, because the two answer different questions.
:::

## Act 4 — scaling past the table
{short: ACT 4, num: Act 4}

**Q4.** Everything so far stores one number per $(s,a)$.\
What happens when the state is an image?

### Large state spaces — a table holds no value for an unseen state
{q: 4}

::: qstrip
:::

::: figure pacman-states | 760
The left state was visited and turned out badly.
The two states on the right are new.
==A table holds no value for a state it has never seen.==
:::

**The number of states** for four stacked Atari frames:

$$|\mathcal S| \approx 256^{\,84\times84\times4} \approx 10^{67\,970}$$

::: note
More configurations than atoms in the universe. A table fails three times over: too many states to visit, too many to store, and no generalisation, which is the fatal one. The machine-learning answer is to stop storing and start approximating: similar states should share answers.
:::

### Why history is part of the state
::: widget dqn-pictures {"mode":"ball"}
One frame gives the ball's position.
==One frame cannot give its velocity==, because a ball moving left and a ball moving right give the same picture.
Two frames give the velocity.
:::

::: note
Source p. 96. The state must be Markov for everything in this course to apply; a single image usually is not. DQN stacks the four most recent frames so that velocity and acceleration can be approximated. Frame stacking supplies short-term motion; it does not guarantee a Markov state in every environment, and the DQN papers do not report the effect of the history length.
:::

### From a table to a function — $Q$ becomes a weighted sum of features
**Function approximation** replaces the table entry with a function of features, and learning fits $w$:

$$Q(s,a;w) = w_1\phi_1(s,a)+\cdots+w_n\phi_n(s,a) = w^\top\phi(s,a), \qquad \text{later a network } Q(s,a;\theta)$$

**Q-learning with function approximation** applies the same update to the weights:

$$w \leftarrow w + \alpha\Big[\underbrace{r+\gamma\max_{a'}Q(s',a';w)}_{\text{target}} - \underbrace{Q(s,a;w)}_{\text{estimate}}\Big]\nabla_w Q(s,a;w)$$

::: reveal
::: keypoint
Features such as the distance to the nearest ghost or the number of pellets left are shared by states never seen.
==The update moves $w$, so it moves every state's estimate at once.==
This is generalisation, and it is also the source of Act 4's trouble.
:::
:::

::: note
Source pp. 79–81. The tabular update is the special case phi(s, a) = a one-hot indicator of (s, a), so tabular RL is function approximation with the most local features possible. For a network, phi becomes the gradient of Q with respect to the weights and the same line holds.
:::

### The semi-gradient, derived
{fill: top, math: compact, sub: the derivation, if time allows · Act 4 needs only the keypoint}

**Derivation of the function-approximation update.** It uses one transition $(s,a,r,s')$, the squared error and a fixed target:

$$\begin{aligned}
\text{Err}(w) &= \tfrac12\Big(r+\gamma\max_{a'}Q(s',a';w) - Q(s,a;w)\Big)^2 &&\textcolor{#D64545}{\scriptstyle \text{the error of one transition}} \\
&\step{1}{= \tfrac12\Big(r+\gamma\max_{a'}Q(s',a';w) - \textstyle\sum_k w_k\phi_k(s,a)\Big)^2} &&\step{1}{\textcolor{#D64545}{\scriptstyle \text{linear case}}} \\
\frac{\partial\,\text{Err}}{\partial w_k} &\step{2}{= -\Big(r+\gamma\max_{a'}Q(s',a';w) - \textstyle\sum_j w_j\phi_j(s,a)\Big)\,\phi_k(s,a)} &&\step{2}{\textcolor{#D64545}{\scriptstyle \text{differentiate the estimate only, and treat the target as a constant}}} \\
w_k &\step{3}{\leftarrow w_k + \alpha\Big(r+\gamma\max_{a'}Q(s',a';w) - Q(s,a;w)\Big)\,\phi_k(s,a)} &&\step{3}{\textcolor{#D64545}{\scriptstyle \text{one gradient step: the update on the previous slide.}\quad\blacksquare}}
\end{aligned}$$

::: reveal
::: keypoint
The update is a ==semi-gradient== because the target also depends on $w$ and the derivative ignores that dependence.
Each step on $w$ also moves the target.
:::
:::

::: note
Source p. 81. In the tabular world the chase still converged, Watkins and Dayan. With function approximation it can diverge, and the next slides say why before trusting a network.
:::

### Algorithm — Q-learning with function approximation
::: algorithm Q-learning with function approximation | input features $\phi$, step size $\alpha$, $\varepsilon$; output $w$
[initialise] $w\leftarrow 0$
[for each] episode
  [start] $s\leftarrow s_0$
  [for each] step, until $s$ is terminal
    [act] choose $a$ from $s$, $\varepsilon$-greedy on $Q(s,\cdot\,;w)$, take $a$, observe $r$, $s'$
  ! [learn] $w\leftarrow w+\alpha\,[r+\gamma\max_{a'}Q(s',a';w)-Q(s,a;w)]\,\red{\nabla_w Q(s,a;w)}$ // the table cell becomes a gradient step
    [move] $s\leftarrow s'$
:::

::: note
Source p. 81. The same loop as tabular Q-learning with the table write replaced by a gradient step. Everything DQN adds is a change to how this step is fed, not to the step itself.
:::

### From features to a network — what training means
{sub: the four words the rest of this act uses}

::: flow
- **Parameters $\theta$** | the weights of $Q_\theta$, which learns its own features
- **Loss** | the squared gap between a target $y$ and the prediction $Q_\theta(s,a)$
- **Gradient step** | a small move of $\theta$ in the direction that shrinks the loss
- **Minibatch** | the $m$ samples that one step averages over
:::

**One training step of a network** averages the previous box's update over $m$ samples:

$$\theta \leftarrow \theta - \alpha\,\nabla_\theta\,\frac{1}{m}\sum_{i=1}^{m} \tfrac12\big(y_i - Q_\theta(s_i,a_i)\big)^2, \qquad y_i = r_i + \gamma\max_{a'}Q_\theta(s'_i,a') \ \text{ held constant}$$

::: reveal
::: keypoint
Supervised learning assumes that the samples are independent and that the labels $y_i$ do not move.
Reinforcement learning ==breaks both assumptions.==
Consecutive transitions are neighbours, and the network writes its own labels.
:::
:::

::: note
The rest of this act changes how this step is fed, not the step itself. For students who have not trained a network. A network is a function with many weights theta; a loss says how wrong its predictions are on some samples; the gradient of the loss says which way to nudge each weight; a minibatch is the handful of samples one nudge is computed on. With m = 1 and a linear Q this is the box on the previous slide exactly, the factor one half cancelling the 2 of the derivative. In supervised learning the pairs (input, label) are drawn independently from a fixed data set. Here the inputs arrive in order from one trajectory and the labels come from the network itself: those two breaks are problems 2 and 3 of the next slide.
:::

### Three problems a network brings
::: flow
- !!Curse of dimensionality | the state is an image
- !!Correlated samples | consecutive frames are neighbours
- !!Moving target | the target is the network being trained
:::

::: reveal
::: keypoint
DQN answers the three problems with a convolutional network, experience replay and a target network.
The next slides take them in turn.
==The second and the third decide whether training works.==
:::
:::

::: note
Source p. 89 and the summary p. 114. The first problem is the convnet's job and belongs to a vision course; the other two are reinforcement learning's own, and both come from feeding the semi-gradient step with a stream of its own making.
:::

### Problem 1, an image as the state — a convolutional network scores every action
::: widget dqn-pictures {"mode":"pipeline"}
The four most recent frames are grey-scaled, cropped and fed into one convolutional network.
The network outputs ==one $Q$ value per action.==
One forward pass scores every action, so the argmax is a lookup.
:::

::: note
Source pp. 83–95. The network is Alexnet's grandchild: a convnet condenses the image into a small vector, and the deeper layers are a learned feature map phi. Output one Q per action rather than taking the action as an input, so the max over actions costs one pass.
:::

### The deadly triad — three ingredients that together can make Q-learning diverge
{sub: Tsitsiklis and Van Roy, An analysis of temporal-difference learning with function approximation · IEEE TAC 1997}

::: paper
- Why it is here | It proves that the three ingredients below can diverge together.
- What it is | It proves that on-policy TD with linear features converges, and it gives an off-policy counterexample.
- Why it matters | It explains why DQN needs stabilisers and why deep RL stays fragile with them.
:::

::: flow
- !!Function approximation | one update moves many states
- !!Bootstrapping | Act 1's choice, the estimate inside the target
- !!Off-policy | Act 3's choice, data from a policy other than the one valued
:::

::: reveal
::: keypoint
Q-learning with a network has all three, and each alone is safe.
==Together they can diverge even when every true value is zero.==
DQN removes none of them and weakens two.
:::
:::

::: note
The moving target is the first two legs meeting; replay is allowed only because of the third. Sutton and Barto's name for the combination; Tsitsiklis and Van Roy's 1997 counterexample is the next slide. Their absence is not a universal guarantee for arbitrary algorithms or step sizes; their presence is a known source of instability.
:::

### The three ingredients together — the target runs away from the estimate
{sub: one shared weight, one update per press}
::: widget deadly-triad {}
One transition goes from $s_1$ to $s_2$ with reward $0$, so both true values are $0$.
The update pulls $V(s_1)$ towards the target $\gamma V(s_2)$.
One shared weight makes $V(s_2)=2V(s_1)$, so ==every step towards the target moves the target twice as far.==
The target stops running away when any one ingredient is removed.
:::

::: note
Take away any one leg and the target stops moving: a table keeps V(s_2) at 0, a return is 0, data that visit s_2 pull w down. Tsitsiklis and Van Roy, 1997, in the form Sutton and Barto give it. Features phi(s_1) = 1 and phi(s_2) = 2, so V(s_1) = w and V(s_2) = 2w; alpha = 0.5, gamma = 0.99. The error on the s_1 to s_2 transition is gamma 2w minus w = (2 gamma minus 1) w, the same sign as w, so each press multiplies w by 1 + alpha (2 gamma minus 1) = 1.495: the estimate runs 1, 1.50, 2.24, 3.34, 5.00, the target 1.98, 2.96, 4.43, 6.62, 9.89, and the gap 0.98, 1.47, 2.19, 3.27, 4.90. Say it as a chase: each press closes half the gap, but the target is twice the estimate, so it moves twice as far and the gap grows. With a table the same update halves V(s_1) each press towards a target fixed at 0: 1, 0.5, 0.25, 0.125. A Monte Carlo target is 0 and shrinks w the same way; on-policy data visit s_2, whose own update towards gamma V(end) = 0 pulls w down.
:::

### Problem 2, correlated samples — experience replay draws random minibatches
::: widget dqn-pictures {"mode":"buffer"}
The buffer stores transitions in a queue and drops the oldest first.
Training draws ==a random minibatch== from the queue, so the frames in one update are no longer neighbours in time.
:::

**Experience replay** draws the training step's minibatch at random from the buffer $D$:

$$\theta \leftarrow \theta - \alpha\,\nabla_\theta\,\frac{1}{m}\sum_{i=1}^{m}\tfrac12\big(y_i - Q_\theta(s_i,a_i)\big)^2, \qquad (s_i,a_i,r_i,s'_i)\sim D$$

::: small
Replay reuses transitions from older policies, so it needs an off-policy rule.
Q-learning is off-policy, and SARSA is not.
:::

::: note
Source pp. 97–103. Online Q-learning updates on consecutive, strongly correlated transitions, and the policy changes drastically after single updates; the source's two-layer regression demo shows online updates reaching lower training error and much higher validation error than minibatches. Replay reduces the correlation within a minibatch and reuses each transition several times; the buffer's finite contents are still not independent samples from a fixed distribution. Replay applies only to off-policy methods, which is one more reason Act 3's choice matters.
:::

### Problem 3, the moving target — the target comes from the network being trained
::: widget dqn-pictures {"mode":"samenet"}
The target comes from $s'$ ==through the same network== that is being trained, and the gradient flows only through the lower branch.
:::

**The naive DQN loss** writes this act's semi-gradient for a network:

$$\mathcal L(\theta) = \Big\|\, r + \gamma\max_{a'}Q_\theta(s',a') - Q_\theta(s,a)\,\Big\|^2, \qquad \text{the target treated as a constant}$$

::: note
Source p. 102. Select the output entry for the action taken, compare with the target computed on s', and do not back-propagate through the target. The target changes every time theta changes, which is the next slide.
:::

### Why the target moves
::: widget dqn-pictures {"mode":"moving"}
One update of a table changes one cell and nothing else.
One update of a network on any transition ==moves the values of every state.==
Those values include the ones that the next target reads.
:::

::: note
Source pp. 104–105. The degree of movement grows with the flexibility of the approximator; for a deep network it is severe. The target is therefore chasing itself: an update made to reduce the error also moves the quantity the error was measured against.
:::

### The target network — a frozen copy computes the target
::: widget dqn-pictures {"mode":"targetnet"}
==A frozen copy of the network computes the target==, and the copy is refreshed every $C$ updates.
:::

**The DQN loss** of the Nature paper uses the frozen parameters $\theta^-$:

$$\mathcal L(\theta) = \E_{(s,a,r,s')\sim D}\Big[\big(r + \gamma \max_{a'}Q_{\theta^-}(s',a') - Q_\theta(s,a)\big)^2\Big], \qquad \theta^-\leftarrow\theta \text{ every } C \text{ updates}$$

::: note
Source pp. 106–107 and 110. The hard update copies theta into theta minus every C steps; the soft update of DDPG, theta minus = tau theta + (1 minus tau) theta minus, is the smooth version. The target is fixed within a block, which helps stability and restores no general convergence guarantee.
:::

### DQN — one network, a replay buffer and a frozen copy
{sub: Mnih et al., Human-level control through deep reinforcement learning · Nature 2015 · arXiv version 2013}

::: paper
- Why it is here | It learns control from pixels with Act 3's Q-learning unchanged, and Act 4 is what it adds.
- What it is | It trains a convolutional $Q$ network on replayed minibatches, and a frozen copy computes the targets.
- Why it matters | One architecture and one set of hyperparameters reached human-level play on dozens of Atari games.
:::

::: widget dqn-pictures {"mode":"schematic"}
The loop collects experience with the current network, stores it, samples a minibatch and computes targets with the frozen copy.
It then updates the network, and ==every $C$ steps it copies the weights across.==
:::

::: note
Source pp. 86–88 and 108. DQN is not the first neural value-function approximator; Lin 1993, neural fitted Q iteration and Riedmiller's work came before, and the non-linear methods were known to be unstable. What DQN added was the combination that worked at scale: Alexnet's convnet, replay, the target network, and frame histories.
:::

### Algorithm — deep Q-learning with experience replay
::: algorithm DQN | input buffer size $N$, minibatch size $m$, copy period $C$, $\varepsilon$; output $\theta$
[initialise] replay buffer $D$, network $Q_\theta$ at random, target $\theta^-\leftarrow\theta$
[for each] episode
  [start] observe $s_1$ and stack the recent frames
  [for each] step $t$
    [act] choose $a_t$, $\varepsilon$-greedy on $Q_\theta(s_t,\cdot)$, take it, observe $r_{t+1}$, $s_{t+1}$
    [store] $(s_t,a_t,r_{t+1},s_{t+1})$ into $D$ // answer 2: the buffer
    [sample] a minibatch of $m$ transitions from $D$ // old and new, mixed
    [target] $y_i\leftarrow r_i$ if $s'_i$ is terminal, else $r_i+\gamma\max_{a'}\red{Q_{\theta^-}}(s'_i,a')$ // answer 3: the frozen copy
  ! [learn] one gradient step on $\sum_i\big(y_i-Q_\theta(s_i,a_i)\big)^2$ // the same loss, on the batch
    [every $C$ steps] $\theta^-\leftarrow\theta$
:::

::: reveal
::: keypoint
The bootstrap, $\varepsilon$-greedy and the max come from Acts 1, 2 and 3.
Replay and the frozen copy come from Act 4.
==The whole lecture fits in one loop.==
:::
:::

::: note
Source p. 109, Algorithm 1 of the Nature paper. The terminal flag matters: for a true terminal transition y = r; a time-limit truncation is not a terminal and should still bootstrap. Worked label: r = 1, gamma 0.9, the target network's next values 5 and 1, so y = 5.5; if the current network predicts 2 the squared error is 6.125 and the gradient pushes the prediction up; do not differentiate through the label.
:::

### The ablation — both stabilisers raise the score on every game
{sub: the Nature paper's scores, and each score as a multiple of the naive network's}

| game | replay + target | replay only | target only | neither |
|---|---|---|---|---|
| Breakout | 316.8 (×99.0) | 240.7 (×75.2) | 10.2 (×3.2) | 3.2 (×1) |
| Enduro | 1006.3 (×34.6) | 831.4 (×28.6) | 141.9 (×4.9) | 29.1 (×1) |
| River Raid | 7446.6 (×5.1) | 4102.8 (×2.8) | 2867.7 (×2.0) | 1453.0 (×1) |
| Seaquest | 2894.4 (×10.5) | 822.6 (×3.0) | 1003.0 (×3.6) | 275.8 (×1) |
| Space Invaders | 1088.9 (×3.6) | 826.3 (×2.7) | 373.2 (×1.2) | 302.0 (×1) |

::: reveal
::: keypoint
Both stabilisers help on every game, and replay helps more.
==Neither removes a leg of the triad==, and DQN still needs ten million frames per game.
:::
:::

::: note
Source p. 113, reproduced from the Nature paper. Higher is better; the multiple is against the naive network with neither device. The effectiveness varies across games. Sample inefficiency remains the notorious problem of deep RL.
:::

### Why the max over-estimates
{sub: five actions, each truly worth 0}

::: widget max-bias {"seed":5}
Five actions are each truly worth $0$, and each bar is one noisy estimate.
==The max picks the luckiest noise==, so on average it sits above the true value.
A second, independent estimate of the picked action averages $0$.
:::

::: note
Ask first: every action is worth 0 and the estimates are unbiased, so what does the max of the estimates average? Then draw. One draw arrives with the slide; the ×200 button shows the averages: the max of five standard normal estimates averages about 1.16, the second estimate of the picked action about 0. In Q-learning the over-estimate does not stay put: it is the target of the previous state, so the bootstrap carries it backwards. The fix on the next slide is the blue dot: let one network pick the action and the other score it.
:::

### Double DQN — select with one network, evaluate with the other
{sub: van Hasselt, Guez and Silver, Deep reinforcement learning with double Q-learning · AAAI 2016 · if time allows}

::: paper
- Why it is here | In DQN the same noisy estimate picks the action and scores it, and this paper separates the two.
- What it is | The online network chooses $a^*$ at $s'$, and the frozen one values it.
- Why it matters | It repairs a named flaw of Act 3's max and starts a decade of refinements that keep DQN's loop.
:::

**The two targets** of DQN and Double DQN differ in which network chooses the action:

$$y_{\text{DQN}} = r+\gamma\max_{a'}Q_{\theta^-}(s',a'), \qquad y_{\text{Double}} = r+\gamma\,Q_{\theta^-}\big(s',\,\argmax_{a'}Q_\theta(s',a')\big)$$

::: note
Worked numbers: at s' the online network gives 8 for A and 7 for B, the target network 4 for A and 6 for B; reward 1, gamma 0.9. DQN takes max(4, 6) and y = 6.4. Double DQN selects A with the online network and evaluates it with the target network: y = 1 + 0.9 × 4 = 4.6. Separating selection from evaluation reduces a source of over-estimation; neither number is guaranteed correct. Different from TD3's minimum of two critics in Lecture 10. Dueling networks, prioritised replay and Rainbow are the reading guide's extensions.
:::

### The ladder — each rung changes one term of the rung above
::: widget mdp-pictures {"mode":"ladder","start":0,"upto":5,"plates":[{"title":"Value iteration (Lecture 7)","line":"for each state s:","formula":"V(s) ← \\max_a \\sum_{s′} T(s,a,s′)[R + γ V(s′)]","note":"the full backup: every successor, weighted by the model","loop":"one sweep per round"},{"title":"Monte Carlo","line":"for each visited state s, after the episode:","formula":"V(s) ← V(s) + α[\\red{G_t} − V(s)]","note":"the expectation replaced by one whole return","loop":"one episode per round"},{"title":"TD(0)","line":"for each transition (s, r, s′):","formula":"V(s) ← V(s) + α[\\red{r + γ V(s′)} − V(s)]","note":"one step sampled, the rest bootstrapped","loop":"one transition per round"},{"title":"SARSA","line":"for each transition (s, a, r, s′, a′):","formula":"Q(s,a) ← Q(s,a) + α[r + γ \\red{Q(s′,a′)} − Q(s,a)]","note":"V becomes Q, and the next action is the one actually taken","loop":"one transition per round"},{"title":"Q-learning","line":"for each transition (s, a, r, s′):","formula":"Q(s,a) ← Q(s,a) + α[r + γ \\red{\\max_{a′} Q(s′,a′)} − Q(s,a)]","note":"the next action is the best one, taken or not","loop":"one transition per round"},{"title":"DQN","line":"for a minibatch from the replay buffer:","formula":"θ ← θ + α[r + γ \\max_{a′} Q(s′,a′;\\red{θ^-}) − Q(s,a;\\red{θ})]∇_θ Q(s,a;θ)","note":"the table becomes a network with a frozen target","loop":"one minibatch per round"}]}
The ladder continues Lecture 7's summary ladder.
Each rung is the rung above with ==one term changed==, and the red token marks that term.
:::

::: note
Read it top to bottom. Lecture 7 deleted loops; this lecture deletes the model. Against Lecture 7's hand-over table: the expectation over successors became one sampled transition (Act 1); policy evaluation solved with T and R became Monte Carlo returns or a TD bootstrap (Act 1); greedy on V with a lookahead became greedy on Q, the cache now essential (Act 2); value iteration became Q-learning, the same max sampled (Act 3); the exact table became a network with a buffer and a frozen copy (Act 4). The expectation becomes a return, the return becomes one step plus a bootstrap, V becomes Q so that the greedy step needs no model, the sampled next action becomes the max, and the table becomes a network whose target is frozen. Nothing changed the principle, only what we are allowed to look up.
:::

### Check — the three ingredients
{q: 4}

::: quiz The deadly triad names three things that together can make value learning diverge.<br>Which three are they?
- Exploration, discounting, and a large state space
- Non-stationarity, correlated samples, and a moving target network
- High learning rate, sparse reward, and long horizon
- =Function approximation, bootstrapping, and off-policy training
All three together can send an estimate to infinity even when all rewards and true values are zero. Removing one ingredient stops the divergence in the example. It does not prove that every remaining algorithm converges. DQN's two devices weaken the triad. The replay buffer decorrelates the updates, and the frozen target network weakens the bootstrap. Neither device removes an ingredient, so deep RL remains fragile.
:::

## Closing
{short: CLOSING}

The Bellman equation stayed the same.\
What the agent could look up changed three times.

### The lecture on one page — six methods, one update
{sub: new estimate = old estimate + step size × (target − old estimate)}

::: table center
| Method | Target | Updates after | Whose value | Stored in |
|---|---|---|---|---|
| Monte Carlo prediction | $G_t$ | an episode | the policy followed | table $V$ |
| TD(0) | $r+\gamma V(s')$ | a step | the policy followed | table $V$ |
| Monte Carlo control | $G_t$ | an episode | the $\varepsilon$-greedy policy followed | table $Q$ |
| SARSA | $r+\gamma Q(s',a')$ | a step | the $\varepsilon$-greedy policy followed | table $Q$ |
| Q-learning | $r+\gamma\max_{a'}Q(s',a')$ | a step | the greedy policy | table $Q$ |
| DQN | $r+\gamma\max_{a'}Q_{\theta^-}(s',a')$ | a step, on a minibatch | the greedy policy | network $Q_\theta$ |
:::

::: reveal
::: keypoint
Each column changes one thing at a time from row to row.
Cover the Target column and ==rebuild it from the other three.==
:::
:::

::: note
The ladder of the last act as a table, for revision. Rows 1 and 2 are Act 1, rows 3 and 4 Act 2, row 5 Act 3, row 6 Act 4. The column Whose value is the on-policy and off-policy fork; the column Updates after is the bootstrap fork.
:::

### What this lecture changed — the model, the wait and the table
::: lineage dd-A
:::

::: reveal
::: keypoint
The lecture made one move three times.
The model became a sample.
Waiting for the return became a bootstrap.
The table became a function.
:::
:::

### What Lecture 9 takes up — a max over a continuous action space
**Every method of this lecture ends in the same line:**

$$a = \argmax_{a\in\mathcal A} Q(s,a), \qquad \text{cheap while } \mathcal A \text{ is a list, impossible to enumerate when } \mathcal A\subset\mathbb R^m$$

::: reveal
::: keypoint
Double DQN, dueling networks, prioritised replay and Rainbow keep one structure: a sampled backup, a max and a stabiliser.
None brings back the model, and none can enumerate a continuous action space.
==Lecture 9 begins with this continuous max.==
:::
:::

::: note
The maximisation over a continuum needs structure or an optimiser; the actor of Lecture 10 is that optimiser. Lecture 9 first solves the same dynamic problem with continuous dynamics and a known model, the mirror of Lecture 7.
:::

### Notation — the symbols of this lecture
{sub: and where they differ from Lecture 7}

::: table center
| Symbol | Meaning | Symbol | Meaning |
|---|---|---|---|
| $G_t$ | the return from step $t$; Lecture 7 wrote $U_t$ | $\alpha$ | step size, or learning rate |
| $T(s,a,s')$ | transition probability $P(s'\mid s,a)$ | $\varepsilon$ | probability of a random action |
| $T$ in $G_t$ | the step at which the episode ends | $\gamma$ | discount factor |
| $r_{t+1}$ | the reward that follows $a_t$ | $\pi_B$, $\pi_E$ | the policy that acts; the policy valued |
| $V^\pi$, $Q^\pi$ | the value of following $\pi$ | $w$, $\phi$ | weights and features of a linear $Q$ |
| $V$, $Q$ | the current estimates | $\theta$, $\theta^-$ | network weights; their frozen copy |
| $Q^*$ | the value of acting optimally | $D$, $m$, $C$ | replay buffer, minibatch size, copy period |
:::

::: note
A page to keep open while reading the deck alone. Two clashes to say aloud: T is the transition function everywhere except inside the return, where it is the last step of the episode; and the return is G here and U in Lecture 7.
:::

### Reading guide — from a tabular target to a learned value function
{sub: one main idea to explain, one comparison, one application}

| Role | Read or revisit | Question to answer |
|---|---|---|
| **Core** | [Sutton and Barto, *Reinforcement Learning: An Introduction*, 2nd ed., Ch. 2, 5 and 6](http://incompleteideas.net/book/the-book-2nd.html) | How does one sampled transition become a backup? |
| **Compare** | [Mnih et al., *Human-level control through deep reinforcement learning* (Nature 2015)](https://doi.org/10.1038/nature14236) and [van Hasselt, Guez and Silver, *Double Q-learning* (AAAI 2016)](https://arxiv.org/abs/1509.06461) | Which device is about the target, and which about the data? |
| **Apply** | The random walk, the six rooms and the cliff from today; the windy gridworld of Sutton and Barto, Example 6.5 | Which experiment is prediction, and which is control? |

::: keypoint
The extensions are dueling networks, prioritised replay and Rainbow.
Wang et al. 2016, Schaul et al. 2016 and Hessel et al. 2018 introduced them in that order.
Each repairs a named flaw and keeps the loop.
:::

### Lecture 7 solved the equation with a model.<br>Lecture 8 solved it from samples.
{layout: standout}

It sampled the expectation and stored $Q$ instead of $V$.\
It replaced the table with a network and needed two devices to keep that network stable.

### Questions?
{layout: standout}

One update rule took us from a five-state random walk to human-level Atari.\
That is the distance between a known model and no model.\
Bellman's equation stayed fixed, and only what we could look up changed.
