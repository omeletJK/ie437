---
ch: 7
title: Markov Decision Processes & Dynamic Programming
subtitle: A good plan stays good from wherever you land
tagline: The deepest crossing — from choosing once, to choosing at every state your choices create
blurb: >-
  The deepest crossing in the course: from choosing once to choosing at every state your own
  choices create. The Bellman equation says what a good plan is, and value and policy iteration
  solve it exactly — so long as somebody hands you the model.
course: IE437 · Data-Driven Decision Making and Control
author: Jinkyoo Park
institute: KAIST
lineage: A
lineage_here: mb-A
cube:
  stages: dynamic
  model: model-based
  agents: single agent
crossing: stages
cube_from:
  stages: static
inherits: the dynamic generalisation of Lecture 1, and the decision network of Lecture 3
handoff: the Bellman equation, which still needs the model (Lecture 8)
questions:
  - Why not greedy?
  - What must value satisfy?
  - How do we solve it?
  - Why does it converge?
---

### Markov Decision Processes & Dynamic Programming
{layout: title}

### Lecture 1 chose once — this lecture chooses at every state
::: tracker
:::

::: lineage mb-A
:::

::: reveal
::: keypoint
Lecture 1 chose once, and Lecture 3 added beliefs and utilities.
Now each action changes the next state, so ==the agent chooses again at every state it reaches.==
:::
:::

::: note
The tracker shows the crossing: static to dynamic, still model-based, still one agent. The lineage grid places this lecture in the OR row, model-based column. One picture carries the whole lecture: a state, the action taken there, and the states it may lead to; every equation is that picture with one thing changed.
:::

### The two lineages split by the clock and by the action set
{sub: the source deck's own taxonomy, pp. 4–5}

::: widget lineage-tables {}
The grid has the clock on its rows and the action set on its columns, and the course sits in ==the discrete-time row==.
One press swaps the model-based table for the model-free one.
:::

::: wformulas
- $$P(s_{t+1}\mid s_t,a_t)\qquad\cdot\qquad x_{t+1}=f(x_t,u_t),\quad \dot x_t=f(x_t,u_t)$$
:::

::: reveal
These columns describe the examples chosen for this course: finite-action MDPs in Lecture 7 and continuous-control systems in Lecture 9.\
Lecture 9 solves the same problem for continuous systems, alongside this lecture rather than after it.
:::

### Learning route — four questions, four acts
{q: 0}

::: qstrip
:::

::: flow
- **Act 1 · the setting** | state, action, return, value
- **Act 2 · the Bellman equation** | one backup, read four ways
- **Act 3 · solve it** | evaluate, improve, policy and value iteration
- **Act 4 · why it works** | the meeting point and the contraction
:::

::: reveal
::: keypoint
Read each backup diagram aloud before its equation appears.
The derivations and worked numbers follow the ideas they support, and ==each can be skipped on the day.==
:::
:::

::: note
Bring: expectation, a discounted sum and finite tables. First pass: follow the idea from state and action to the Bellman backup, then evaluate and improve. The derivation, proof and worked-number slides each follow the idea they support and can be skipped without breaking the thread.
:::

## Act 1 — the setting, and the value of a state
{short: ACT 1, num: Act 1}

::: qstrip 1
:::

**Q1.** A greedy rule scores an action by its own reward.\
Build the object that scores a *situation* instead.

### Why a sequence is not many single choices
{sub: the source deck's opening example}

::: widget mdp-pictures {"mode":"career"}
A greedy rule takes the job, and graduate school pays less but leads to a ==state== with many more futures.
:::

::: reveal
::: keypoint
Actions are coupled ==through the state==.
An action's score is ==the whole future it leads to==, not its own reward.
:::
:::

::: note
Three actions in the final year: a job at 4,000 dollars a month, graduate school at 500, a start-up at 0. The 500 was never the point; the state it bought was. The new object we need is a number attached to a situation, the total future reward a good plan can extract from it, plus an equation tying each situation's number to its successors'. That equation is Bellman's, and it is the lecture.
:::

### The agent and the environment, in a loop
::: widget mdp-pictures {"mode":"loop"}
At each step the agent acts, the environment answers with a reward and a new state, and the loop repeats.
The goal is the ==sum of the rewards==, not the next one.
:::

::: reveal
::: small
The reward states ==*what* the agent should achieve, never *how*.==
A chess engine rewarded for taking pieces takes pieces and does not win.
:::
:::

### The setting — a Markov decision process
{math: compact}

::: widget mdp-pictures {"mode":"graph"}
The state and the action at $t$ decide the reward at $t$ and the state at $t+1$.
:::

**Definition.** Every later slide uses this tuple:

$$\langle \mathcal S, \mathcal A, T, R, \gamma\rangle,\qquad T(s,a,s') = P(S_{t+1}=s'\mid S_t=s, A_t=a),\qquad R(s,a,s')$$

::: note
States and actions finite. T is also called the model or the dynamics; Lecture 8 writes it P(s'|s,a) and then deletes it. R may be the expectation of a random reward. The discount is in [0,1); episodic tasks add terminal states.
:::

### Stationary and Markov — one slice stands for all
{math: compact}
::: widget mdp-pictures {"mode":"graph","stationary":true}
$T$ and $R$ do not change with time, so one slice of $S$, $A$, $R$ and $S'$ stands for every step.
:::

**Markov property.** It lets the value of a state be a single number:

$$P(S_{t+1}=s' \mid S_t, A_t, S_{t-1}, A_{t-1}, \dots) \;=\; P(S_{t+1}=s'\mid S_t, A_t)$$

::: reveal
::: keypoint
The past adds nothing once the present state is known, so an optimal policy uses only the present state: ==$\pi^*(s_t, s_{t-1},\dots) = \pi^*(s_t)$.==
:::
:::

::: note
Without the Markov property the value of "here" would have to be indexed by every path that could have led here, and there are exponentially many. A table with one row per state is a sufficient answer only because of this line. Lecture 3 met the same condition as a missing-edge pattern in a Bayesian network over S_1..S_T. For a finite horizon the best action may also depend on the time left: use pi_t(s) or put t into the state.
:::

### The goal — return, and the discount
::: cols
::: col Episodic — there is a last step
$$U_t = r_{t+1} + \cdots + r_T$$

A maze or a game of chess ends, so the sum is finite.
:::
::: col.accent Continuing — there is not
$$U_t = \sum_{k=0}^{\infty}\gamma^k r_{t+k+1}$$

$\gamma<1$ makes the sum finite when the rewards are bounded.\
The agent takes $a_t$ at $s_t$ and then receives **$r_{t+1}$ and $s_{t+1}$**.
:::
:::

::: reveal
::: keypoint
$\gamma=0$ is the greedy rule that failed on the first slide.
$\gamma\to1$ counts a distant reward almost as much as a near one.
:::
:::

### A policy is a rule, not a point
**What we look for.** Lecture 1 sought a point $x^* = \argmax_x f(x)$, and this lecture seeks a rule:

$$\pi:\mathcal S\to\mathcal A, \qquad \pi^* = \argmax_\pi\ \E\big[U^\pi(s)\big] \quad \hl{\text{for all } s}$$

::: reveal
::: keypoint
The best policy is best ==from every state at once==, not on average over some start distribution.
The Bellman equation first shows that such a policy exists.
:::
:::

::: note
A policy may be deterministic or stochastic. For a finite, discounted, stationary MDP with bounded rewards a deterministic stationary optimal policy exists, so pi is deterministic throughout. Stochastic policies return in Lecture 8, where randomness buys exploration.
:::

### The value of a state — the discounted rewards the policy collects from $s$
::: figure route-values | 600
The source deck's route through the city pays one reward per leg.
$V^\pi(s)$ averages the discounted rewards from $s$ ==over all traffic outcomes.==
:::

### The value of a state, and the value of an action
::: cols
::: col $V^\pi$ — how good is it to *be* here
$$V^\pi(s) = \E_\pi\Big[\textstyle\sum_{k\ge0}\gamma^k r_{t+k+1}\,\Big|\,S_t=s\Big]$$

It is the expected return from following $\pi$ starting at $s$.
:::
::: col.accent $Q^\pi$ — how good is it to *do* this here
$$Q^\pi(s,a) = \E_\pi\big[U_t\mid S_t=s, A_t=a\big]$$

It is the expected return from taking $a$ now and following $\pi$ after.
:::
:::

::: reveal
::: keypoint
A value scores a state by ==the entire future a policy can extract from it==, not by one step's reward.
The greedy rule lacked exactly this score.
:::
:::

::: note
E_pi is not an expectation over the policy; with pi deterministic it is an expectation over every stochastic transition the policy leads you through. Both are defined with respect to a policy: there is no value of a state, only the value of a state under a way of behaving.
:::

### The discount is a decision — the same MDP can give the opposite answer
{fill: top}

::: widget discount-dial {"gamma":0.5}
The corridor has a small prize one step left of START and a large prize six steps right.
The dial on $\gamma$ flips the arrows ==one cell at a time, from the far end inwards.==
:::

::: note
Each cell has its own exact threshold: START switches at gamma = 10^(-1/5) ≈ 0.631, where gamma^5 · 10 overtakes 1; its neighbour at 10^(-1/3) ≈ 0.464; the three cells nearest the large prize never point left at all.
:::

### Check — why the state has to be Markov

::: quiz The Markov property says the future depends on the past only through the current state.<br>Why does the whole apparatus need it?
- =It makes a state's value independent of the path to it, so a recursion over states becomes possible
- To make the transition probabilities easier to estimate from data
- To guarantee the reward is bounded
- To ensure the optimal policy is deterministic
If the state is not sufficient, the value of "here" depends on earlier observations. The state must then include the history or a belief. The Markov property collapses an exponential tree of histories into a graph of states. The Bellman equation, dynamic programming and every algorithm of Lectures 8 to 12 rest on that collapse. The choice of state decides whether the assumption holds.
:::

## Act 2 — the Bellman equation
{short: ACT 2, num: Act 2}

::: qstrip 2
:::

**Q2.** The value of a state sums an infinite future.\
Turn that sum into a relation between neighbours.

### Every possible future
::: widget backup-tree {"mode":"tree"}
$V^\pi(s)$ averages over every action, every outcome and every action after that, so ==the tree never stops branching.==
:::

::: reveal
::: keypoint
A fixed $\pi$ closes the decision branches and leaves ==the bold path.==
Its first layer is chance, in green, and the subtree below it is itself a value function.
:::
:::

### The Bellman expectation equation
::: widget backup-tree {"mode":"eval"}
The policy's path is cut after one step: a **state node** $s$, then a **chance node** $(s,a_2)$.
Each branch carries a weight $T$ and ends at a successor that holds $V^\pi(s')$, so the backup has ==one term per successor.==
:::

**Bellman expectation equation.** Policy evaluation in Act 3 uses it as its update rule:

$$V^\pi(s) = \sum_{s'} T(s,\pi(s),s')\Big[R(s,\pi(s),s') + \gamma\, V^\pi(s')\Big]$$

::: note
Peel one step off the return; the Markov property says the rest from s' is V^pi(s'). The value of a state equals the expected immediate reward plus the discounted value of where you land. For a finite S this is |S| linear equations in |S| unknowns, solvable by matrix inversion in O(|S|^3): "sum an infinite future" has become "relate each state to its neighbours". Derivation: next slide.
:::

### The Bellman equation, derived
{fill: top}

**Derivation of the Bellman expectation equation.** We take the first step out of the sum, then apply the Markov property:

$$\begin{aligned}
V^\pi(s) &= \E_\pi\Big[\textstyle\sum_{k\ge0}\gamma^k r_{t+k+1}\,\Big|\,S_t=s\Big]
= \E_\pi\Big[r_{t+1} + \gamma\textstyle\sum_{k\ge0}\gamma^k r_{t+2+k}\,\Big|\,S_t=s\Big]\\[2pt]
&= \sum_{s'} T(s,\pi(s),s')\Big[R(s,\pi(s),s') + \gamma\,\E_\pi\big[\textstyle\sum_{k\ge0}\gamma^k r_{t+2+k}\mid S_{t+1}=s'\big]\Big]\\[2pt]
&= \sum_{s'} T(s,\pi(s),s')\Big[R(s,\pi(s),s') + \gamma\, V^\pi(s')\Big] \qquad\blacksquare
\end{aligned}$$

The third line uses the Markov property.\
The inner expectation depends on the history only through $s'$, so it *is* $V^\pi(s')$.

::: note
Optimality form: maximise over the first action and use the principle of optimality for the remainder, so pi(s) becomes max_a and V^pi becomes V*. Q form: condition on (s,a) before the transition instead of after it; the max then lands at the successor, max_a' Q*(s',a'), which is why V* maxes before the expectation and Q* after. Both forms are derived on their own slides later in this act.
:::

### $Q$ and $V$ — one lookahead apart
::: widget backup-tree {"mode":"eval","q":true}
$Q^\pi$ sits on the chance node, and $V^\pi$ sits on the state node.
The chance node's number equals the state's when $a=\pi(s)$.
:::

**Action value and its link to the state value.** Lecture 8 stores the first and drops the second:

$$Q^\pi(s,a) = \sum_{s'} T(s,a,s')\big[R(s,a,s') + \gamma V^\pi(s')\big], \qquad \hl{V^\pi(s) = Q^\pi(s,\pi(s))}$$

::: note
The source deck's sentence, kept whole: "The Q function effectively caches the results of all one-step-ahead search." The cache is worthless while the model is free. It becomes the whole ballgame the moment T is gone, because the lookahead is precisely what you can no longer perform. Lecture 8's first structural decision follows from this line.
:::

### Bellman optimality — choose the best action now
::: widget backup-tree {"mode":"opt"}
The same picture replaces the policy's single edge by all the actions and puts a ==max== at the choice.
:::

**Bellman optimality equation for $V^*$.** Value iteration in Act 3 uses it as its update rule:

$$V^*(s)=\max_a\sum_{s'}T(s,a,s')\big[R(s,a,s')+\gamma V^*(s')\big]$$

::: note
Take the best action first, then follow the optimal policy. The max is over the actions available now; the expectation is over the transitions that action can produce. Any greedy policy with respect to V* is optimal, because V* already accounts for all future behaviour.
:::

### The Bellman optimality equation, derived
{fill: top, math: compact}

**Derivation of the Bellman optimality equation.** One maximum over policies is taken in two stages:

$$\begin{aligned}
V^*(s) &= \max_{\pi} V^\pi(s) &&\textcolor{#D64545}{\scriptstyle \text{the best any policy can do from } s} \\
&\step{1}{= \max_{\pi}\ \sum_{s'} T\big(s,\pi(s),s'\big)\Big[R\big(s,\pi(s),s'\big)+\gamma\,V^\pi(s')\Big]} &&\step{1}{\textcolor{#D64545}{\scriptstyle \text{the expectation equation for this } \pi}} \\
&\step{2}{\phantom{=}\ \textcolor{#D64545}{\scriptstyle \pi=\big(\pi(s),\,\pi_{\text{rest}}\big)\text{: the entry at } s\text{, and all the others}}} \\
&\step{2}{= \max_{a}\ \max_{\pi_{\text{rest}}}\ \sum_{s'} T(s,a,s')\Big[R(s,a,s')+\gamma\,V^\pi(s')\Big]} &&\step{2}{\textcolor{#D64545}{\scriptstyle \text{one maximum in two stages}}} \\
&\step{3}{= \max_{a}\ \sum_{s'} T(s,a,s')\Big[R(s,a,s')+\gamma\,\max_{\pi}V^\pi(s')\Big]} &&\step{3}{\textcolor{#D64545}{\scriptstyle \text{only } V^\pi(s') \text{ depends on } \pi_{\text{rest}}\text{, so its max moves inside}}} \\
&\step{4}{= \max_{a}\ \sum_{s'} T(s,a,s')\Big[R(s,a,s')+\gamma\,V^*(s')\Big]} &&\step{4}{\textcolor{#D64545}{\text{the definition again, at } s'.\quad\blacksquare}}
\end{aligned}$$

::: reveal
::: keypoint
The fourth equality is ==the principle of optimality==, applied to the remainder.
The Markov property lets the remainder be chosen at each $s'$ on its own.
:::
:::

::: note
One line per press. Line 1 writes the value of each candidate policy with its own Bellman expectation equation; nothing has been maximised yet. Line 2 only reorganises the maximum, and this is the line students ask about: no second maximisation has appeared. A policy is a table, so choosing one is choosing its entry at s and then every other entry, and max over pairs equals max over the first coordinate of the max over the second, exactly as max_{x,y} f = max_x max_y f. The two maxes together range over the same set of tables as the one max before them. Line 3 is the step with content. The inner max over the rest of pi sits inside a sum with non-negative weights T, and the rest of pi influences only V^pi(s'), so the best choice is to make V^pi(s') as large as possible at every s' separately; the Markov property is what allows one remainder policy to be best from every s' at once (a stationary deterministic optimal policy exists for a finite discounted MDP). Line 4 recognises max_pi V^pi(s') as V^*(s'). For Q^*: the same lines with the first action fixed, Q^*(s,a) = sum_s' T[R + gamma V^*(s')], and V^*(s') = max_a' Q^*(s',a') puts the max at the successor, which is the next slide.
:::

### Bellman optimality for $Q^*$ — the max moves to the next state
::: widget backup-tree {"mode":"qopt"}
The action is fixed at the chance node, so the only choice left is at the successor, ==after $s'$ is observed.==
:::

**Bellman optimality equation for $Q^*$.** Lecture 8 opens with this form:

$$Q^*(s,a)=\sum_{s'}T(s,a,s')\big[R(s,a,s')+\gamma\max_{a'}Q^*(s',a')\big]$$

::: note
The two maxima of V* and Q* choose actions at different times: V* chooses at s before the transition, Q* chooses a' at s' after it. The next slide writes the two links.
:::

### $V^*$ and $Q^*$ — one backup, read from its two nodes
{fill: top, math: compact}

**The two links between $V^*$ and $Q^*$.** Each node of one backup is written in terms of the other:

$$\begin{aligned}
\textcolor{#2563EB}{V^*(s)} &= \max_a\, \textcolor{#16A34A}{Q^*(s,a)} &&\textcolor{#D64545}{\scriptstyle \text{state node: the best of its chance nodes}} \\
\textcolor{#16A34A}{Q^*(s,a)} &= \sum_{s'} T(s,a,s')\Big[R(s,a,s') + \gamma\, \textcolor{#2563EB}{V^*(s')}\Big] &&\textcolor{#D64545}{\scriptstyle \text{chance node: one step, then the state node at } s'}
\end{aligned}$$

**The two optimality equations.** Each optimality equation follows from eliminating one link, and only the place of the $\max$ differs:

$$\begin{aligned}
\step{1}{\textcolor{#2563EB}{V^*(s)} = \max_a \sum_{s'} T(s,a,s')\Big[R(s,a,s') + \gamma\, \textcolor{#2563EB}{V^*(s')}\Big]} &&\step{1}{\textcolor{#D64545}{\scriptstyle \text{the } \max \text{ sits at } s\text{, before the dice}}} \\
\step{2}{\textcolor{#16A34A}{Q^*(s,a)} = \sum_{s'} T(s,a,s')\Big[R(s,a,s') + \gamma\, \max_{a'} \textcolor{#16A34A}{Q^*(s',a')}\Big]} &&\step{2}{\textcolor{#D64545}{\scriptstyle \text{the } \max \text{ waits at } s'\text{, after the dice}}}
\end{aligned}$$

::: reveal
::: keypoint
The $V^*$ equation makes the choice at the current state, and the $Q^*$ equation ==makes it at the next state.==
Lecture 8 keeps the second, because a sample shows $s'$ but never the expectation.
:::
:::

::: note
The two links are not new facts. The first is line 3 of the previous derivation: the bracket being maximised over a is, by definition, Q^*(s,a). The second is the peeling step of the expectation equation applied to "take a now, then follow pi^*". Substituting one into the other gives the two optimality equations, so they are one statement about one backup diagram, read from its state node or from its chance node. Say the timing aloud: in the V^* form the max is outside the sum, a choice made before the transition; in the Q^* form the max is inside, at s', a choice made after seeing where you landed. Both are legitimate because each max is over actions chosen at its own time; the next slide checks that with a coin. Lecture 8 needs the Q^* form because without T the outer expectation cannot be computed, but a sampled s' still lets you read off max_{a'} Q(s',a').
:::

### Check the timing — guessing a coin before or after the toss
A fair coin will be tossed.\
The player guesses **heads** or **tails**, and a correct guess pays 1.

::: cols
::: col Decide before observing
Either guess has expected reward $0.5$.

$$\max_a\E[R(a,C)]=0.5$$
:::
::: col.accent Decide after observing
The player matches every outcome and collects 1.

$$\E[\max_a R(a,C)]=1$$
:::
:::

::: keypoint
A maximum inside the expectation describes a clairvoyant.
In Bellman's equation only the **next** action is chosen after the next state is observed.
:::

### The principle of optimality, and the policy read off
::: block Bellman's principle of optimality
An optimal policy's ==remaining decisions are optimal from the state that the first action leads to==, whatever that action was.
:::

::: reveal
**The optimal policy.** One lookahead reads it off the optimal value:

$$\pi^*(s) = \argmax_a\, Q^*(s,a) = \argmax_a \sum_{s'} T(s,a,s')\big[R(s,a,s') + \gamma V^*(s')\big]$$
:::

::: reveal
::: keypoint
Greed applied to the immediate reward fails.
Greed applied to ==the right quantity== is exactly optimal.
:::
:::

### Check — expectation and maximum, in that order

::: quiz The Bellman optimality equation contains both a $\max$ over actions and an expectation over next states.<br>Why can the two not be swapped?
- They can, because the order is a matter of convention
- =The agent commits to an action *before* it sees the next state, and a max inside would let it choose after the fact
- Swapping them is valid in deterministic environments, and most environments are deterministic
- Because the expectation is over an infinite set and the maximum over a finite one
A $\max$ inside the expectation gives $\mathbb{E}[\max\ldots]$. That quantity values an action picked **after** the outcome is known. It is an upper bound, and it describes a clairvoyant, not an agent. The gap between the two is the value of information. The right order makes the equation describe a decision under uncertainty.
:::

## Act 3 — solving it with the model
{short: ACT 3, num: Act 3}

::: qstrip 3
:::

**Q3.** The Bellman equations are conditions, not procedures.\
Turn them into iteration.

### Dynamic programming has two moves — evaluate, then improve
::: widget mdp-pictures {"mode":"ladder","start":0,"upto":1}
**Dynamic programming** computes optimal policies in two moves ==from a perfect model of the environment.==
**Policy iteration** chains *evaluation*, which makes $V$ agree with $\pi$, and *improvement*, which makes $\pi$ greedy on $V$.
:::

::: reveal
::: keypoint
The second plate *is* Lecture 1's $\argmax$, once per state over $|\mathcal A|$ candidates.
The new element is ==the quantity being optimised.==
:::
:::

### Policy evaluation — from a condition to an update
**Iterative policy evaluation.** It reads Act 2's Bellman expectation equation as an update, from the table on the right to the new table on the left:

$$\begin{aligned}
V^\pi(s) &= \sum_{s'} T(s,\pi(s),s')\Big[R(s,\pi(s),s') + \gamma\, V^\pi(s')\Big] &&\scriptstyle\text{a condition: } |\mathcal S| \text{ equations, } V^\pi \text{ on both sides}\\[8pt]
\step{1}{V_{\textcolor{#D64545}{k+1}}(s)} &\step{1}{\;\textcolor{#D64545}{\leftarrow}\; \sum_{s'} T(s,\pi(s),s')\Big[R(s,\pi(s),s') + \gamma\, V_{\textcolor{#D64545}{k}}(s')\Big]} &&\step{1}{\textcolor{#D64545}{\scriptstyle\text{a procedure: old table in, new table out, for every } s}}
\end{aligned}$$

::: reveal
::: keypoint
$V^\pi$ is the one table the update ==leaves unchanged==, so if the iteration settles it has settled on $V^\pi$.
Act 4 asks whether it settles and how fast.
:::
:::

::: note
Line 1 is the slide students met in Act 2: a system of |S| linear equations, solvable by inversion in O(|S|^3) but not by reading. Line 2 changes nothing except the two indices and the arrow, marked red: the right-hand side reads the table from the previous sweep, the left-hand side writes the next one. Substituting V^pi on the right returns V^pi on the left, so V^pi is a fixed point; Act 4 shows the update is a contraction, so it is the only one and V_k reaches it geometrically at rate gamma. Starting from V_0 = 0, V_k is exactly the value of the first k steps of the return, so convergence is the tail of the geometric series. Nothing has been said yet about the order of states or about one table versus two; that is the next two slides.
:::

### Policy evaluation — the algorithm
**Iterative policy evaluation.** It updates every state once per sweep and repeats until the table stops changing.

::: algorithm Iterative policy evaluation | input a policy $\pi$, the model $T$, $R$, a tolerance $\varepsilon>0$; output $V\approx V^\pi$
[initialise] $V(s)\leftarrow 0$ for every $s\in\mathcal S$
[repeat]
  [reset] $\Delta\leftarrow 0$
  [for each] state $s\in\mathcal S$ // one sweep
    [remember] $v\leftarrow V(s)$
  ! [backup] $V(s)\leftarrow\sum_{s'}T(s,\pi(s),s')\big[R(s,\pi(s),s')+\gamma V(s')\big]$ // one expectation backup, Act 2's figure
    [track] $\Delta\leftarrow\max(\Delta,\lvert v-V(s)\rvert)$ // the largest change in this sweep
[until] $\Delta<\varepsilon$ // stop short of the exact answer, on purpose
---
Sutton and Barto use one array, so a successor already updated in this sweep is read at its new value
:::

::: reveal
::: keypoint
One pass over the states is a **sweep**.
The tolerance $\varepsilon$ ==stops the loop short of the exact answer== to save time.
:::
:::

::: note
Written as in Sutton and Barto, with a single array: the backup line reads V(s') for successors that may already have been updated in this sweep. The tolerance is the first of several trades of accuracy for time in this act. The next slide puts this one-array version beside the two-array version, in which the right-hand side reads only the previous sweep's table. Step 2 is one expectation backup per state, the figure of the previous slide; the cost of a sweep is |S| backups of |S| terms each, O(|S|^2) per sweep for a deterministic policy, |S|^2 |A| for a stochastic one. Delta is the largest change in the table during the sweep; Act 4's contraction bound turns Delta < epsilon into a bound on how far V is from V^pi. Policy improvement, later in this act, has its own algorithm box in the same form.
:::

### Policy evaluation — sweeping the backup
{fill: top}

::: widget sweep-backup {"sweeps":3}
One sweep backs up ==every state once, from every successor==, and each column's formula shows the numbers it reads.
Two arrays make the sweep order irrelevant, and one array lets fresh values in red travel within the sweep.
:::

::: reveal
::: keypoint
Lecture 8 replaces this **full backup** with a *sample* backup from one successor.
:::
:::

::: note
A full backup samples nothing and skips nothing. The two-array column is the update of two slides ago with its indices k and k+1 made literal; the in-place column is the algorithm box as written, one array. In place, fresh values travel within the sweep, so it usually reaches the answer sooner and takes half the memory. It is the first crack in the idea that DP must proceed in lockstep. Act 4 widens it.
:::

### The gridworld — the source deck's worked example
::: widget mdp-pictures {"mode":"grid"}
The policy picks each move with equal probability, and every move pays $-1$.
$-V^\pi(s)$ is then ==the expected number of steps a random walker needs to reach a corner.==
:::

::: note
γ = 1 is admissible only because the policy being evaluated reaches a corner in finite expected time. Both corners are terminal, so value propagates inward from two sources. After one sweep every non-terminal state reads exactly −1: a step costs 1 and everything it can reach is still worth 0. After that the information moves one ring per sweep.
:::

### The value spreads from the corners, one sweep at a time
{fill: top}

::: widget value-propagation {"mode":"eval"}
The widget steps the source deck's figure sweep by sweep, and the **expectation backup** reproduces its printed table.
The **max backup** turns the same sweep into value iteration, and its arrows show ==the greedy policy of every sweep.==
:::

::: note
Expectation backup: −1.0, then −1.75 (printed as −1.7), then −2.4, and at last −14, −20, −22. Max backup: V* = minus the distance to the nearest corner.
:::

### The policy is optimal long before the value is
::: cols wide-r
::: col
::: figure.plain gridworld-sweeps | 260
:::
:::
::: col.accent What the blue cross says
At $k=3$ the values are still far from their limits.\
The greedy policy beside them is ==already optimal== and never changes again.

::: reveal
::: keypoint
The sweeps after $k=3$ were ==wasted work==.
The $\argmax$ needs the values *ordered*, not converged.
:::
:::
:::
:::

::: note
The source deck draws the blue cross through the last two rows of its own figure. This is the licence for truncating the inner loop; everything in the rest of the act follows from it. It is also a warning: "the policy stopped changing" is a weaker certificate than "the value converged", and only the second bounds how suboptimal you might still be.
:::

### Policy improvement — change one action, once
::: widget backup-tree {"mode":"improve"}
The blue branch is the value of following $\pi$ from $s$, $V^\pi(s)=Q^\pi(s,\pi(s))$.
Each dashed branch takes a **different** action at $s$ ==once== and then follows $\pi$ again.
:::

::: reveal
::: keypoint
The test compares $Q^\pi(s,a)$ with $V^\pi(s)$, and policy evaluation has already computed both.
:::
:::

::: note
Source pp. 38–40. Step 0: the policy's own action a_2 with the value cones at its successors; V^pi(s) = Q^pi(s, pi(s)). Step 1: probe a_1 — is Q^pi(s, a_1) ≥ V^pi(s)? Step 2: the same for a_3. "A single step change": we deviate at s only and follow pi afterwards, so the successor values are still V^pi and nothing has to be recomputed.
:::

### Policy improvement — the greedy choice and its criterion
**Improvement criterion.** It scores one changed action followed by the original policy:

$$\pi'(s)=\argmax_{a\in\mathcal A(s)} Q^\pi(s,a)\quad\Longrightarrow\quad Q^\pi\big(s,\pi'(s)\big)\;\ge\;Q^\pi\big(s,\pi(s)\big)=V^\pi(s)$$

::: small
This is Lecture 1's $\argmax$, where $x^*=\argmax_x f(x)$ gives $f(x^*)\ge f(x)$ for every $x$.
$Q^\pi(s,\cdot)$ takes the place of $f$, and the candidates are the actions available at $s$.
:::

::: reveal
::: flow ?
- **Once** | it is better to take $a=\pi'(s)$ once in $s$ and follow $\pi$ thereafter than to follow $\pi$ all the time
- !**Always** | is it better still to take $a=\pi'(s)$ *whenever* $s$ is met, so that $\pi'$ is a better policy?
:::
:::

::: note
Source p. 41. The criterion compares a one-step deviation; the claim we want is about a whole policy. The gap between the two boxes is exactly what the theorem on the next slide closes.
:::

### Policy improvement theorem — one step at a time
{fill: top, math: compact}

**Policy improvement theorem.** One-step gains at every state improve the whole policy, strictly unless $\pi$ is optimal:

$$Q^\pi\big(s,\pi'(s)\big)\ge V^\pi(s)\ \text{ for all } s\quad\Longrightarrow\quad V^{\pi'}(s)\ge V^\pi(s)\ \text{ for all } s\in\mathcal S$$

$$\begin{aligned}
V^\pi(s) &\le Q^\pi\big(s,\pi'(s)\big) \\
&\step{1}{= \E_{\pi'}\big[r_{t+1}+\gamma\,V^\pi(s_{t+1})\mid s_t=s\big]} &&\step{1}{\textcolor{#D64545}{\scriptstyle \E_{\pi'}\text{ is the expectation over } s_{t+1} \text{ induced by } \pi'}} \\
&\step{2}{\le \E_{\pi'}\big[r_{t+1}+\gamma\, Q^\pi\big(s_{t+1},\pi'(s_{t+1})\big)\mid s_t=s\big]} &&\step{2}{\textcolor{#D64545}{\scriptstyle \because\ Q^\pi\big(s_{t+1},\pi'(s_{t+1})\big)\ge V^\pi(s_{t+1})}} \\
&\step{3}{= \E_{\pi'}\big[r_{t+1}+\gamma\,\E_{\pi'}\big[r_{t+2}+\gamma V^\pi(s_{t+2})\big]\mid s_t=s\big]} \\
&\step{3}{= \E_{\pi'}\big[r_{t+1}+\gamma r_{t+2}+\gamma^2 V^\pi(s_{t+2})\mid s_t=s\big]} \\
&\step{4}{\le \E_{\pi'}\big[r_{t+1}+\gamma r_{t+2}+\gamma^2 Q^\pi\big(s_{t+2},\pi'(s_{t+2})\big)\mid s_t=s\big]} &&\step{4}{\textcolor{#D64545}{\scriptstyle \text{the same inequality, one step later}}} \\
&\step{5}{= \E_{\pi'}\big[r_{t+1}+\gamma r_{t+2}+\gamma^2 r_{t+3}+\gamma^3 V^\pi(s_{t+3})\mid s_t=s\big]} \\
&\step{6}{\ \ \vdots} \\
&\step{6}{= \E_{\pi'}\big[r_{t+1}+\gamma r_{t+2}+\gamma^2 r_{t+3}+\gamma^3 r_{t+4}+\cdots\mid s_t=s\big] \;=\; V^{\pi'}(s)} &&\step{6}{\textcolor{#D64545}{\text{Thus } \pi\le\pi'.\quad\blacksquare}}
\end{aligned}$$

::: note
Source pp. 42–43, one line per press. Line 1 is the criterion from the previous slide. Line 2 writes Q^pi(s, pi'(s)) as one step under pi' followed by V^pi. Line 3 applies the criterion again at s_{t+1}, which is allowed because it holds at every state. Lines 4–5 unroll one more reward. Line 6 repeats the move. Each pass converts one more step of the trajectory from pi to pi', and the inequality never turns round; in the limit every step follows pi', which is V^{pi'}(s). Equality everywhere means pi is greedy with respect to its own value, which is the Bellman optimality condition.
:::

### Policy improvement — the algorithm
**Policy improvement.** It makes a new policy $\pi'$ ==greedy with respect to the value function of $\pi$==, and $\pi'$ improves on $\pi$.

::: algorithm Policy improvement | input $V^\pi$ and the model $T$, $R$; output $\pi'$
[for each] state $s\in\mathcal S$
  [for each] action $a\in\mathcal A(s)$
    [lookahead] $Q^\pi(s,a)\leftarrow\sum_{s'}T(s,a,s')\big[R(s,a,s')+\gamma V^\pi(s')\big]$ // one Q backup per action, Act 2's
  ! [choose] $\pi'(s)\leftarrow\argmax_{a\in\mathcal A(s)} Q^\pi(s,a)$ // greedy on the value of $\pi$: Lecture 1's argmax
---
Policy iteration stops when $\pi'=\pi$ at every state, because then $\pi$ is greedy on its own value and meets the Bellman optimality condition
:::

::: reveal
::: keypoint
A finite MDP has finitely many deterministic policies, and each round strictly improves at least one state.
The rounds stop only when $\pi$ ==meets the Bellman optimality condition== by being greedy on its own value.
:::
:::

::: note
Source p. 44. The lookahead line is one expectation backup per action, the Q backup of Act 2; the choose line is Lecture 1's argmax over |A(s)| candidates. Equality at every state means pi is greedy with respect to V^pi, which is the Bellman optimality equation, so the loop stops exactly at pi*.
:::

### Policy iteration — read the greedy policy off the value
::: widget mdp-pictures {"mode":"readoff"}
Each round evaluates $\pi$ and points each cell to its best neighbour, and ==the rounds repeat until the arrows stop moving.==
:::

$$\pi_0 \xrightarrow{\;\text{evaluate}\;} V^{\pi_0} \xrightarrow{\;\text{improve}\;} \pi_1 \xrightarrow{\;\text{evaluate}\;} V^{\pi_1} \xrightarrow{\;\text{improve}\;} \pi_2 \longrightarrow \cdots \longrightarrow \pi^*$$

::: reveal
::: keypoint
Every *evaluate* arrow is a whole iterative solve.
==Policy evaluation converges slowly==, and the next improvement throws its result away.
:::
:::

### Value iteration — one optimality backup per sweep
::: widget mdp-pictures {"mode":"ladder","start":1,"upto":2}
Value iteration stops policy evaluation after ==one sweep== and folds the improvement into it, so the $\max$ is the only new symbol.
It uses the Bellman optimality equation as an update rule.
:::

::: reveal
::: keypoint
Read the greedy policy off the final values.
Value iteration reaches the same $V^*$ as policy iteration by a different schedule.
:::
:::

::: note
Use V_k to score every action with a one-step lookahead; store the largest score as V_{k+1}(s); repeat. Lecture 8 replaces the model-weighted expectation with sampled transitions; tabular Q-learning first, a network later.
:::

### Value iteration — the algorithm
**Value iteration.** It folds evaluation and improvement into one max backup and reads the policy off at the end.

::: algorithm Value iteration | input $T$, $R$, $\gamma$, a tolerance $\varepsilon$; output $V^*$ and $\pi^*$
[initialise] $V_0(s)\leftarrow 0$ for all $s\in\mathcal S$
[repeat] for $k=0,1,2,\dots$
  [for each] state $s\in\mathcal S$ // one sweep
  ! [backup] $V_{k+1}(s)\leftarrow\max_{a\in\mathcal A(s)}\sum_{s'}T(s,a,s')\big[R(s,a,s')+\gamma V_k(s')\big]$ // evaluation and improvement in one line
[until] $\max_{s}\,\lvert V_{k+1}(s)-V_k(s)\rvert\le\varepsilon$ // the largest change in the sweep
[read off] $\pi^*(s)\leftarrow\argmax_{a\in\mathcal A(s)}\sum_{s'}T(s,a,s')\big[R(s,a,s')+\gamma V^*(s')\big]$ // one more sweep, and the policy appears
---
No policy is kept during the loop, and two arrays hold $V_k$ for reading and $V_{k+1}$ for writing
:::

::: reveal
::: keypoint
The loop keeps no policy, because ==the max backup does evaluation and improvement in one line.==
The $\argmax$ at the end costs one more sweep and nothing else.
:::
:::

::: note
Source p. 51. Say it in three lines: initialise, sweep with the max backup until the largest change is below epsilon, read the greedy policy off V*. Compare with the policy improvement algorithm two slides back: there the argmax needed V^pi for a fixed pi; here the same one-step lookahead is taken every sweep and the policy appears only at the end. Why the loop stops is Act 4: the max backup is a gamma-contraction, so the change per sweep shrinks geometrically and the stopping test is sound; with the tolerance epsilon the final error is at most gamma*epsilon/(1-gamma).
:::

### One optimality backup, worked — heat or off at $x=-2$
{sub: shared teaching example · predict before revealing the calculation}

The heater at $x=-2$ chooses off, $u=0$, or heat, $u=1$, and the dynamics $x'=x+u$ are known for now.\
The reward is $r=-[(x')^2+u^2]$ and the discount is $0.9$.\
The current estimates are $V(-2)=-3$ and $V(-1)=-1$.

::: reveal
| Action | Reward | One Bellman target |
|---|---|---|
| Off | −4 | $-4+0.9(-3)=\mathbf{-6.7}$ |
| Heat | −2 | $-2+0.9(-1)=\mathbf{-2.9}$ |

This backup selects **heat**.
The supplied values are inputs to this sweep, not a claim that convergence has occurred.
:::

::: reveal
**Try it.** Heat now reaches $x'=-1$ with probability $0.2$ and stays at $-2$ with probability $0.8$, and it still pays $u^2=1$.\
A failed step has reward $-5$ and target $-5+0.9(-3)=-7.7$, so the heat target is $0.2(-2.9)+0.8(-7.7)=\mathbf{-6.74}$.\
Off gives $-6.7$, so this backup chooses **off**.
:::

::: keypoint
A changed transition changes both the next-state cost and the continuation value.
Take the expectation over complete outcomes.
:::

### Two sweeps — how a delayed reward reaches the action
State **A** offers stop for 2 or continue to B for 0, with $\gamma=0.9$.\
State **B** has one action, which pays 4 and terminates.

| synchronous sweep | value at A | value at B | greedy action at A |
|---|---|---|---|
| initial | 0 | 0 | stop: $2>0$ |
| first | $\max(2,0+0.9\cdot0)=2$ | 4 | continue: $3.6>2$ |
| second | $\max(2,0+0.9\cdot4)=3.6$ | 4 | continue |

::: keypoint
The first sweep discovers B's reward, and the next sweep carries it back to A.
The continue action is worth only $1.6$ at $\gamma=0.4$, so stopping is optimal.
:::

### Two schedules, counted
{fill: top}

::: widget dp-schedules {"m":3}
Three schedules reach the same $V^*$ and $\pi^*$, and the bars count evaluation backups in grey and improvement backups in red.
==Policy iteration spends almost all its work evaluating a policy it is about to replace.==
:::

::: note
One backup is one (s,a) lookahead. The dial sets m, the evaluation sweeps per improvement; m = 3 is the blue cross. Step 0: policy iteration alone. From the random policy, evaluating to a change below 0.01 at gamma = 1 takes over ninety sweeps, all grey; the first improvement already returns the optimal policy and the second confirms it, a thin red sliver. Step 1: value iteration, four max sweeps, a bar a few per cent as long. Step 2: the dial. m = 3 is the blue cross of the earlier slide: three sweeps order the values correctly and the first greedy policy is already optimal; the later rounds only confirm it (one more round to see the values stop moving, one to see the policy stand still). m = 1 is value iteration with the improvement counted separately. Say aloud: the grey is not wasted because evaluation is wrong, it is wasted because the policy being evaluated is about to be thrown away; the argmax only needs the values ordered, not converged. Read the actual counts off the widget.
:::

## Act 4 — why it works
{short: ACT 4, num: Act 4}

::: qstrip 4
:::

**Q4.** Two processes keep undoing each other.\
Why do they agree on one answer?

### Generalised policy iteration — two processes that meet at one point
::: widget mdp-pictures {"mode":"gpi"}
Greedy improvement makes $V$ wrong for the new $\pi$, and re-evaluation makes $\pi$ no longer greedy.
The two processes meet only where ==both are satisfied at once.==
:::

::: reveal
::: keypoint
The meeting point is the solution of the Bellman optimality equation.
Policy iteration and value iteration are two schedules of the same two moves.
:::
:::

### The Bellman operator — one sweep, written as a map from table to table
::: widget contraction-machine {"mode":"machine"}
$V$ is a **table** with one value per state.
$\mathcal T$ does one max backup at every state of $V$ and returns a new table.
$(\mathcal T V)(s)$ is ==the $s$-th entry of the output==, and one sweep of value iteration is one turn of the machine.
:::

**Value iteration with the operator.** Act 3's update rule becomes one symbol shorter:

$$V_{k+1} = \mathcal T V_k,\qquad (\mathcal T V)(s) = \max_a \sum_{s'} T(s,a,s')\big[R + \gamma V(s')\big]$$

::: note
Read TV as "V after one sweep". The tables shown are the five-state chain from the sweeping slide, two sweeps in, under two actions (right 0.8/0.2, left 0.2/0.8, cost 1, s5 terminal, gamma 0.9). Nothing here is new except the name: the operator is the loop body of value iteration.
:::

### Contraction — two tables go in, two closer tables come out
{fill: tight, math: compact}

::: widget contraction-machine {"mode":"two"}
Two tables are as far apart as their ==largest gap==, $\lVert V - V'\rVert_\infty$.
The output tables are always closer than the input tables, because the largest gap shrinks by at least the factor $\gamma$.
:::

**Contraction.** The whole guarantee rests on this one property, and two slides on prove it:

$$\lVert \mathcal T V - \mathcal T V'\rVert_\infty \;\le\; \gamma\,\lVert V - V'\rVert_\infty$$

::: reveal
::: keypoint
Repeated turns shrink the gap to $d,\ \gamma d,\ \gamma^2 d,\dots$
$\gamma<1$ therefore gives a ==unique== fixed point $V^*$, convergence from ==any== $V_0$, and the rate $\gamma^k$.
:::
:::

::: note
With γ = 0.8 and an initial error of 10 the bound gives 8, 3.3, 1.07 and 0.09 after 1, 5, 10 and 21 sweeps. Put V' = V* in the inequality: TV* = V* (Bellman optimality), so ‖V_{k+1} − V*‖ ≤ γ‖V_k − V*‖, which is the convergence statement. An a posteriori certificate uses the Bellman residual: ‖V − V*‖ ≤ ‖TV − V‖ / (1 − γ). With γ = 1 the contraction argument no longer applies.
:::

### The one step that needs care — two maxima are closer than their arguments
{fill: tight, math: compact}

::: widget contraction-machine {"mode":"maxineq"}
Two students sit the same four questions and differ by at most 3 marks on ==every question==.
Their best marks then differ by at most 3, even when the best marks fall on different questions.
:::

**The max inequality.** The proof needs it to move a $\max$ inside an absolute value:

$$\big|\max_a f(a) - \max_a g(a)\big| \;\le\; \max_a \big|f(a) - g(a)\big|$$

::: reveal
::: keypoint
The gap between the two bests is never larger than ==the largest gap on a single question.==
$f$ and $g$ stand for the two tables' backups at one state, indexed by the action.
:::
:::

::: note
Proof in one line: max f = f(a*) ≤ g(a*) + max|f − g| ≤ max g + max|f − g|, and symmetrically. The slide's numbers: f = 62, 85, 71, 90 and g = 60, 88, 69, 87, every pair within 3; the bests 90 and 88 differ by 2.
:::

### The contraction, proved — three inequalities, three reasons
{fill: tight, math: compact}

Fix one state $s$ and compare the two outputs there.\
The reward terms are identical and cancel, so only $\gamma\,[V(s') - V'(s')]$ survives inside the brackets.

::: reveal
**Step 1, the max inequality.** The $\max$ over actions moves inside the absolute value.

$$\big|(\mathcal T V)(s) - (\mathcal T V')(s)\big| \;\le\; \max_a \Big|\sum_{s'} T(s,a,s')\,\gamma\,\big[V(s') - V'(s')\big]\Big|$$
:::

::: reveal
**Step 2, a weighted average.** $T(s,a,\cdot)$ sums to one, so the weighted gap is at most its largest term, $d$.

$$\le\; \gamma \max_a \sum_{s'} T(s,a,s')\,\big|V(s') - V'(s')\big| \;\le\; \gamma\, d$$
:::

::: reveal
**Step 3, every state.** The bound holds at every $s$, so the largest entry of the output gap is also at most $\gamma d$. $\blacksquare$

::: keypoint
$\gamma$ does more than keep a sum finite.
It is ==the number that makes the operator well-posed==, and it is also its convergence rate.
:::
:::

::: note
Consequence (Banach): for γ < 1, T has a unique fixed point V*, and V_{k+1} = TV_k converges to it from any V_0 with ‖V_k − V*‖ ≤ γ^k ‖V_0 − V*‖. The max inequality is the only step that needs care; the other two are "a probability-weighted average is at most the maximum" and "take the worst state". Q-learning combines this contraction with stochastic-approximation, coverage and step-size conditions (Lecture 8, Backup 2).
:::

### Check — what value iteration is really doing

::: quiz For a finite MDP with bounded rewards and $0\le\gamma<1$, value iteration converges from any finite $V_0$.<br>What guarantees that?
- The objective is convex in $V$
- The state space is finite
- =The Bellman operator is a $\gamma$-contraction in the sup-norm, so each sweep shrinks the distance to the unique fixed point by a factor $\gamma$
- The rewards are bounded, so $V$ cannot diverge
The Banach fixed-point theorem gives the whole result. Each application of the operator brings any two value functions closer by a factor of at most $\gamma$. That forces a **unique** fixed point and convergence to it from anywhere. The error after $k$ sweeps decays like $\gamma^k$, so a $\gamma$ near 1 costs many sweeps. Lecture 8 must take care when the operator is no longer a contraction.
:::

### The rate is the discount
{fill: top}

::: widget contraction-rate {"gamma":0.8,"seed":11}
The error $\lVert V_k - V^*\rVert_\infty$ falls along a line of slope $\log_{10}\gamma$ on a log axis, below the dashed bound.
The dial tilts the line, and ==a $\gamma$ nearer 1 costs more sweeps.==
:::

::: note
Reaching an error of 10^-3 takes 10 sweeps at γ = 0.5 and more than 60 at γ = 0.9.
:::

### Asynchronous DP — the order of the backups does not matter
::: widget mdp-pictures {"mode":"async"}
Every sweep so far updated all states in lockstep, and nothing required that.
Asynchronous DP backs states up in ==any order== and converges if every state is updated infinitely often.
:::

::: reveal
::: block The source deck's own arrow forward
"We can run the iterative DP algorithm at the same time that an agent is actually experiencing the MDP ==(reinforcement learning)==."
:::
:::

::: note
Backgammon has about 10^20 states and Go 3^361; one full sweep will not finish. Sampled RL is asynchronous DP driven by whichever states the trajectory visits. The "every state infinitely often" condition here is the ancestor of Lecture 8's exploration requirement.
:::

### In place and asynchronous — a sweep need not be synchronous or complete
**In-place value iteration.** It keeps one array and overwrites $V(s)$ at once, so later states in the sweep read the new number.\
It usually converges faster, and the sweep order changes the *speed*, never the answer.

**Asynchronous DP.** It backs states up in any order and may repeat some and skip others.\
$V\to V^*$ as long as every state is updated infinitely often.\
The backups can be *prioritised* by their last Bellman residual.

::: keypoint
Sampled RL is asynchronous DP whose update order the environment chooses.
Q-learning backs up whatever $(s,a)$ the trajectory delivers.
:::

::: note
In place: fresh information propagates within a sweep instead of waiting for the next one. Prioritised sweeping: order the backups by how large their Bellman residual was last time, so effort follows the states where the value is still wrong. The "every state infinitely often" condition is the model-based ancestor of the exploration requirement in Lecture 8, and the reason epsilon must not reach zero too soon.
:::

### One backup, four loop scopes
::: widget mdp-pictures {"mode":"ladder","start":0,"upto":3}
The same backup sits on every plate, and each step down ==deletes one loop.==
The first step deletes the convergence loop inside evaluation, and the second deletes the sweep over states.
The last plate repeats one max backup at one state.
:::

::: reveal
::: keypoint
Policy iteration, value iteration and asynchronous DP are ==one backup under three loop scopes==, not three algorithms.
Lecture 8 deletes the next thing, the model inside the backup.
:::
:::

::: note
Source deck p. 53. Read it top to bottom as a ladder of deletions. Evaluation to convergence and improvement, bracketed, is policy iteration; cut the inner loop to one sweep and the two plates fold into value iteration (the m = 1 end of the dial two slides back); drop the sweep and any single state may be backed up in any order, which is asynchronous value iteration. All three converge to the same V* and pi* as long as every state keeps being updated. The next deletion, the model, is the whole of Lecture 8.
:::

### Three things value iteration needs — the model twice, and a table
Value iteration is complete and provably correct, and every part of it needs something.

| what value iteration does | what it needs | what happens without it |
|---|---|---|
| $\sum_{s'} T(s,a,s')[\cdots]$ | ==the transition model $T$== | the expectation cannot be evaluated |
| $\argmax_a \sum_{s'} T[R+\gamma V(s')]$ | ==$T$ again, for the lookahead== | $V$ alone cannot name an action |
| one entry $V(s)$ per state | ==a table the size of $\mathcal S$== | no storage, and no generalisation to unseen states |

::: reveal
::: keypoint
Lecture 8 has none of the three.
The first two are the same thing, ==the model==, used once in evaluation and once in improvement.
:::
:::

### Check — what is still being assumed

::: quiz Value iteration and policy iteration both solve the MDP exactly.<br>What do they need that the next lecture will not have?
- A finite horizon
- A deterministic policy
- A discount factor strictly less than 1
- =The model, which is the transition probabilities $P$ and the reward function $R$
Every backup in this lecture evaluates $\sum_{s'} P(s' \mid s,a)[\ldots]$, and only the owner of $P$ and $R$ can write it down. Lecture 8 has no model and uses observed transitions. Its question is how to take an expectation that cannot be computed. A sampled backup is the starting point for the value-based methods of Lecture 8.
:::

## Closing
{short: CLOSING}

The equation is proved and the solvers are exact, but everything rested on a known model.

### The Bellman equation is solved — every step of it used the model
::: lineage mb-A
:::

::: reveal
We have the Bellman equation, two exact solvers and a convergence guarantee, and each of them needs ==$T$ and $R$==.\
The course continues in two directions, and it takes both.

::: cols
::: col.accent Down — Lecture 8
Keep the equation and ==delete the model==.\
Sample the expectation, and replace the table with a network.
:::
::: col Right — Lecture 9
Control theory is the *other* parent.\
It solves the same problem with **continuous dynamics $f$** instead of finite tables.\
Lecture 10 deletes $f$ as Lecture 8 deletes $(T,R)$.
:::
:::
:::

### What Lecture 8 receives
{fill: tight, math: compact}

This lecture hands on ==the Bellman equation, and the equation still needs the model:==

$$Q^*(s,a) \;=\; \sum_{s'} \hl{P(s'\mid s,a)}\Big[\,\hl{R(s,a,s')} + \gamma \max_{a'} Q^*(s',a')\,\Big]$$

::: reveal
| what we hand over | built in | what Lecture 8 does to it |
|---|---|---|
| the expectation $\sum_{s'} P(s'\mid s,a)[\cdots]$ | Act 2 | one sampled transition $(s,a,r,s')$ |
| policy evaluation, solved with $T,R$ | Act 3 | MC returns, or a TD bootstrap |
| greedy on $V$: $\argmax_a\sum_{s'}P[\cdots]$ | Acts 2–3 | greedy on $Q$, which caches the lookahead |
| value iteration, the **full backup** | Act 3 | Q-learning: the same $\max$, on a sample backup from one successor |
| a table, exact, one entry per state | Acts 3–4 | a function $\hat Q(s,a;w)$ |

::: small
Column three is the whole of Lecture 8.
Each row keeps the *principle* and changes only ==what we may look up.==
:::
:::

### Notation — the symbols of this lecture
{sub: these fix the MDP symbols that Lectures 8 to 12 inherit}
::: table center
| Symbol | Meaning | Symbol | Meaning |
|---|---|---|---|
| $\mathcal S$, $\mathcal A$, $\mathcal A(s)$ | states; actions; actions allowed at $s$ | $\pi$, $\pi^*$, $\pi'$ | a policy; an optimal policy; the greedy policy on $V^\pi$ |
| $T(s,a,s')$, $P(s'\mid s,a)$ | transition probability, the model | $\pi_0,\pi_1,\dots$; $\pi_{\text{rest}}$ | policy iteration's sequence; $\pi$ away from $s$ |
| $R(s,a,s')$, $r_{t+1}$ | reward function; reward after step $t$ | $V^\pi(s)$, $Q^\pi(s,a)$ | value of a state, of a state and action, under $\pi$ |
| $\gamma$ | discount, in $[0,1)$ | $V^*$, $Q^*$ | optimal values |
| $S_t,A_t$; $s_t,a_t$ | state and action at $t$: random; observed | $V_0$, $V_k$ | value iteration's start table; table after $k$ sweeps |
| $U_t$; $T$ as an index | return from $t$; last step of an episode | $\mathcal T$, $(\mathcal T V)(s)$ | Bellman optimality operator; entry $s$ after one sweep |
| $\E_\pi$, $\E_{\pi'}$ | expectation over the trajectories of $\pi$, of $\pi'$ | $\lVert V-V'\rVert_\infty$, $d$ | largest gap between two tables |
| $\varepsilon$, $\Delta$, $v$ | tolerance; largest sweep change; old value | $f$, $g$ | two tables' backups at one state, by action |
| $R(a,C)$ | the coin check's reward, action $a$, toss $C$ | $x$, $u$, $f$ | Lecture 1's point, objective; Lecture 9's state, control, model |
:::

::: note
Clashes to say aloud. T is the transition function, and T as an index is the last step of an episode; the calligraphic 𝒯 is the Bellman optimality operator. The source deck writes the model as T(s,a,s'), and Lecture 8 writes it P(s'|s,a) when it deletes it; both appear here. U_t is the return; Lecture 8 and later lectures write G_t. Capital S_t and A_t are random variables in the definitions, lowercase s_t and a_t their values in the derivations. R(s,a,s') is the reward function and r_{t+1} the number received; the coin check's R(a,C) is a reward that depends on an outcome C. The letter f is Lecture 1's objective, Lecture 9's dynamics on the lineage slide, and one table's backups in the contraction lemma. Lecture 8 keeps S, A, γ, π, V and Q and replaces the sum over s' by a sampled transition; Lecture 10 writes π_θ; Lecture 12 writes π_β for the policy that collected a log.
:::

### Reading guide — understand the backup before the algorithm
{sub: one main idea to explain, one comparison, one application}

| Role | Read or revisit | Question to answer |
|---|---|---|
| **Core** | [Sutton & Barto, *Reinforcement Learning: An Introduction*, 2nd ed. (2018), Chapters 3–4](https://mitpress.mit.edu/9780262039246/reinforcement-learning/) | How does an expected return become a backup? |
| **Compare** | Policy iteration versus value iteration on the same MDP | Which move evaluates, and which improves? |
| **Apply** | The gridworld, with the same transition and reward conventions | How many backups are needed before the preferred action changes? |

::: keypoint
Calculate one backup and two sweeps before reading the convergence proof.
:::

### A sequence of decisions seemed to need a plan for every possible future.
{layout: standout}

Bellman showed that it needs only a **value for every state**, because an optimal plan stays optimal from every state it reaches.

### Questions?
{layout: standout}

A recursive definition of value turns an intractable search over plans into local backups over states.\
It is the founding move of operations-research decision making.\
Lecture 8 keeps the equation without the model, and Lecture 9 solves it again for continuous dynamics.
