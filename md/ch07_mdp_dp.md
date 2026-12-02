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

### Where we are — from one choice to a choice at every state
::: tracker
:::

::: lineage mb-A
:::

::: reveal
::: keypoint
Lecture 1 chose once, and Lecture 3 added beliefs and utilities.
From here each action changes the next state and the choices after it: ==choose at every state your choices create.==
:::
:::

::: note
The tracker shows the crossing: static to dynamic, still model-based, still one agent. The lineage grid places this lecture in the OR row, model-based column. One picture carries the whole lecture: a state, the action taken there, and the states it may lead to; every equation is that picture with one thing changed.
:::

### Where the two lineages split
{sub: the source deck's own taxonomy, pp. 4–5}

::: widget lineage-tables {}
The grid has the clock on its rows and the action set on its columns, and the course sits in ==the discrete-time row==.
One press swaps the model-based table for the model-free one.
:::

::: wformulas
- $$P(s_{t+1}\mid s_t,a_t)\qquad\cdot\qquad x_{t+1}=f(x_t,u_t),\quad \dot x_t=f(x_t,u_t)$$
:::

::: reveal
These columns describe the examples chosen for this course: finite-action MDPs in Lecture 7 and continuous-control systems in Lecture 9. Lecture 9 is the mirror of this lecture, not its sequel.
:::

### Learning route — four questions, four acts
{q: 0}

::: qstrip
:::

::: flow
- **Act 1 · the setting** | state, action, return, value
- **Act 2 · the Bellman equation** | one backup, read four ways
- **Act 3 · solve it** | evaluate, improve, policy and value iteration
- **Act 4 · why it works** | the two processes meet; the contraction
:::

::: reveal
::: keypoint
Read each backup diagram aloud before its equation appears.
The derivations and the worked numbers sit beside their ideas, so ==take or skip them on the day.==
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
A greedy rule takes the job and never looks up, and graduate school buys a ==state== from which many futures open.
:::

::: reveal
::: keypoint
Actions are coupled ==through the state==.
An action cannot be scored by its own reward, only by ==the whole future it unlocks.==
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
The source deck warns: ==the reward says *what* you want achieved, never *how*.==
Reward a chess engine for taking pieces and it will take pieces, and it will not win.
:::
:::

### The setting — a Markov decision process
{math: compact}

::: widget mdp-pictures {"mode":"graph"}
The MDP is drawn as a graphical model: the action and the state at $t$ decide the reward at $t$ and the state at $t+1$.
:::

**Definition** — the tuple every slide after this one uses:

$$\langle \mathcal S, \mathcal A, T, R, \gamma\rangle,\qquad T(s,a,s') = P(S_{t+1}=s'\mid S_t=s, A_t=a),\qquad R(s,a,s')$$

::: note
States and actions finite. T is also called the model or the dynamics; Lecture 8 writes it P(s'|s,a) and then deletes it. R may be the expectation of a random reward. The discount is in [0,1); episodic tasks add terminal states.
:::

### Stationary and Markov — one slice stands for all
{math: compact}
::: widget mdp-pictures {"mode":"graph","stationary":true}
Because $T$ and $R$ are the same at every step, the chain of time slices collapses to one picture: $S$, the action $A$ taken there, the reward $R$ and the next state $S'$.
:::

**Markov property** — what lets the value of a state be a single number:

$$P(S_{t+1}=s' \mid S_t, A_t, S_{t-1}, A_{t-1}, \dots) \;=\; P(S_{t+1}=s'\mid S_t, A_t)$$

::: reveal
::: keypoint
Given the present state the past is irrelevant, so an optimal policy uses only the present state: ==$\pi^*(s_t, s_{t-1},\dots) = \pi^*(s_t)$.==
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

With bounded rewards, $\gamma<1$ makes the sum finite.\
Take $a_t$ at $s_t$, then receive **$r_{t+1}$ and $s_{t+1}$**.
:::
:::

::: reveal
::: keypoint
$\gamma=0$ is the greedy rule that failed on the first slide.
$\gamma\to1$ counts a distant reward almost as much as a near one.
:::
:::

### A policy is a rule, not a point
**What we are looking for** — compare Lecture 1's $x^* = \argmax_x f(x)$:

$$\pi:\mathcal S\to\mathcal A, \qquad \pi^* = \argmax_\pi\ \E\big[U^\pi(s)\big] \quad \hl{\text{for all } s}$$

::: reveal
::: keypoint
The best policy is best ==from every state at once==, not on average over some start distribution.
That such a policy exists is the first result the Bellman equation gives.
:::
:::

::: note
A policy may be deterministic or stochastic. For a finite, discounted, stationary MDP with bounded rewards a deterministic stationary optimal policy exists, so pi is deterministic throughout. Stochastic policies return in Lecture 8, where randomness buys exploration.
:::

### The value of a state — the discounted rewards the policy collects from $s$
::: figure route-values | 600
The source deck's route through the city pays one reward per leg, and $V^\pi(s)$ is the discounted sum of those rewards from $s$, ==averaged over where the traffic sends you.==
:::

### The value of a state, and the value of an action
::: cols
::: col $V^\pi$ — how good is it to *be* here
$$V^\pi(s) = \E_\pi\Big[\textstyle\sum_{k\ge0}\gamma^k r_{t+k+1}\,\Big|\,S_t=s\Big]$$

It is the expected return from following $\pi$ starting at $s$.
:::
::: col.accent $Q^\pi$ — how good is it to *do* this here
$$Q^\pi(s,a) = \E_\pi\big[U_t\mid S_t=s, A_t=a\big]$$

Take $a$ now, then follow $\pi$ for the rest.
:::
:::

::: reveal
::: keypoint
A value scores a state by ==the entire future a policy can extract from it==, not by one step's reward.
That is exactly what the greedy rule lacked.
:::
:::

::: note
E_pi is not an expectation over the policy; with pi deterministic it is an expectation over every stochastic transition the policy leads you through. Both are defined with respect to a policy: there is no value of a state, only the value of a state under a way of behaving.
:::

### The discount is a decision, not bookkeeping
{fill: top}

::: widget discount-dial {"gamma":0.5}
The corridor has a small prize one step left of START and a large prize six steps right.
Turn $\gamma$ and the arrows flip ==one cell at a time, from the far end inwards==, so the same MDP gives the opposite answer.
:::

::: note
Each cell has its own exact threshold: START switches at gamma = 10^(-1/5) ≈ 0.631, where gamma^5 · 10 overtakes 1; its neighbour at 10^(-1/3) ≈ 0.464; the three cells nearest the large prize never point left at all.
:::

### Check — why the state has to be Markov

::: quiz The Markov property says the future depends on the past only through the current state.<br>Why does the whole apparatus need it?
- =Because it lets the value of a state be written without reference to how you got there — which is what makes a recursion over states possible at all
- To make the transition probabilities easier to estimate from data
- To guarantee the reward is bounded
- To ensure the optimal policy is deterministic
Without a sufficient state, the value of "here" can depend on earlier observations; one may need to include history or a belief state. The Markov property is what collapses an exponential tree of histories into a graph of states, and everything after it — the Bellman equation, dynamic programming, every algorithm in Lectures 8 to 12 — is built on that collapse. Choosing the state representation *is* choosing whether the assumption holds.
:::

## Act 2 — the Bellman equation
{short: ACT 2, num: Act 2}

::: qstrip 2
:::

**Q2.** The value of a state sums an infinite future.\
Turn that sum into a relation between neighbours.

### Every possible future
::: widget backup-tree {"mode":"tree"}
$V^\pi(s)$ averages over every action from $s$, every outcome of each action, and every action again: ==a tree that never stops branching.==
:::

::: reveal
::: keypoint
Fix $\pi$ and the decision branches close, leaving ==the bold path==: one layer of chance in green, then a subtree that is itself a value function.
:::
:::

### The Bellman expectation equation
::: widget backup-tree {"mode":"eval"}
The policy's path is cut after one step.
A **state node** $s$ leads to a **chance node** $(s,a_2)$, whose branches carry the weights $T$ and end at successors holding $V^\pi(s')$, so the backup is ==one term per successor.==
:::

**Bellman expectation equation** — the update rule of policy evaluation in Act 3:

$$V^\pi(s) = \sum_{s'} T(s,\pi(s),s')\Big[R(s,\pi(s),s') + \gamma\, V^\pi(s')\Big]$$

::: note
Peel one step off the return; the Markov property says the rest from s' is V^pi(s'). The value of a state equals the expected immediate reward plus the discounted value of where you land. For a finite S this is |S| linear equations in |S| unknowns, solvable by matrix inversion in O(|S|^3): "sum an infinite future" has become "relate each state to its neighbours". Derivation: next slide.
:::

### The Bellman equation, derived
{fill: top}

**Derivation of the Bellman expectation equation** — start from the definition and peel off one step, with linearity of expectation and then the Markov property:

$$\begin{aligned}
V^\pi(s) &= \E_\pi\Big[\textstyle\sum_{k\ge0}\gamma^k r_{t+k+1}\,\Big|\,S_t=s\Big]
= \E_\pi\Big[r_{t+1} + \gamma\textstyle\sum_{k\ge0}\gamma^k r_{t+2+k}\,\Big|\,S_t=s\Big]\\[2pt]
&= \sum_{s'} T(s,\pi(s),s')\Big[R(s,\pi(s),s') + \gamma\,\E_\pi\big[\textstyle\sum_{k\ge0}\gamma^k r_{t+2+k}\mid S_{t+1}=s'\big]\Big]\\[2pt]
&= \sum_{s'} T(s,\pi(s),s')\Big[R(s,\pi(s),s') + \gamma\, V^\pi(s')\Big] \qquad\blacksquare
\end{aligned}$$

The third line spends the Markov property: the inner expectation depends on the whole history only through $s'$, so it *is* $V^\pi(s')$.

::: note
Optimality form: maximise over the first action and use the principle of optimality for the remainder, so pi(s) becomes max_a and V^pi becomes V*. Q form: condition on (s,a) before the transition instead of after it; the max then lands at the successor, max_a' Q*(s',a'), which is why V* maxes before the expectation and Q* after. Both forms are derived on their own slides later in this act.
:::

### $Q$ and $V$ — one lookahead apart
::: widget backup-tree {"mode":"eval","q":true}
$Q^\pi$ lives on the chance node and $V^\pi$ on the state node.
Force $a=\pi(s)$ and the chance node's number is the state's.
:::

**Action value, and its link to the state value** — Lecture 8 stores the first and drops the second:

$$Q^\pi(s,a) = \sum_{s'} T(s,a,s')\big[R(s,a,s') + \gamma V^\pi(s')\big], \qquad \hl{V^\pi(s) = Q^\pi(s,\pi(s))}$$

::: note
The source deck's sentence, kept whole: "The Q function effectively caches the results of all one-step-ahead search." The cache is worthless while the model is free. It becomes the whole ballgame the moment T is gone, because the lookahead is precisely what you can no longer perform. Lecture 8's first structural decision follows from this line.
:::

### Bellman optimality — choose the best action now
::: widget backup-tree {"mode":"opt"}
The same picture replaces the policy's single edge by all the actions, with a ==max== where the choice is made.
:::

**Bellman optimality equation for $V^*$** — the update rule of value iteration in Act 3:

$$V^*(s)=\max_a\sum_{s'}T(s,a,s')\big[R(s,a,s')+\gamma V^*(s')\big]$$

::: note
Take the best action first, then follow the optimal policy. The max is over the actions available now; the expectation is over the transitions that action can produce. Any greedy policy with respect to V* is optimal, because V* already accounts for all future behaviour.
:::

### The Bellman optimality equation, derived
{fill: top, math: compact}

**Derivation of the Bellman optimality equation** — one maximum over policies, taken in two stages:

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
The fourth equality is the principle of optimality: ==the remainder must be optimal from wherever you land.==
Because the state is Markov, that remainder can be chosen at each $s'$ on its own.
:::
:::

::: note
One line per press. Line 1 writes the value of each candidate policy with its own Bellman expectation equation; nothing has been maximised yet. Line 2 only reorganises the maximum, and this is the line students ask about: no second maximisation has appeared. A policy is a table, so choosing one is choosing its entry at s and then every other entry, and max over pairs equals max over the first coordinate of the max over the second, exactly as max_{x,y} f = max_x max_y f. The two maxes together range over the same set of tables as the one max before them. Line 3 is the step with content. The inner max over the rest of pi sits inside a sum with non-negative weights T, and the rest of pi influences only V^pi(s'), so the best choice is to make V^pi(s') as large as possible at every s' separately; the Markov property is what allows one remainder policy to be best from every s' at once (a stationary deterministic optimal policy exists for a finite discounted MDP). Line 4 recognises max_pi V^pi(s') as V^*(s'). For Q^*: the same lines with the first action fixed, Q^*(s,a) = sum_s' T[R + gamma V^*(s')], and V^*(s') = max_a' Q^*(s',a') puts the max at the successor, which is the next slide.
:::

### Bellman optimality for $Q^*$ — the max moves to the next state
::: widget backup-tree {"mode":"qopt"}
Start on the chance node, where the action is fixed, so the only choice left is at the successor: ==we observe $s'$ before choosing $a'$.==
:::

**Bellman optimality equation for $Q^*$** — the form Lecture 8 opens with:

$$Q^*(s,a)=\sum_{s'}T(s,a,s')\big[R(s,a,s')+\gamma\max_{a'}Q^*(s',a')\big]$$

::: note
The two maxima of V* and Q* choose actions at different times: V* chooses at s before the transition, Q* chooses a' at s' after it. The next slide writes the two links.
:::

### $V^*$ and $Q^*$ — one backup, read from its two nodes
{fill: top, math: compact}

**The two links between $V^*$ and $Q^*$** — the state node and the chance node of one backup, each written in terms of the other:

$$\begin{aligned}
\textcolor{#2563EB}{V^*(s)} &= \max_a\, \textcolor{#16A34A}{Q^*(s,a)} &&\textcolor{#D64545}{\scriptstyle \text{state node: the best of its chance nodes}} \\
\textcolor{#16A34A}{Q^*(s,a)} &= \sum_{s'} T(s,a,s')\Big[R(s,a,s') + \gamma\, \textcolor{#2563EB}{V^*(s')}\Big] &&\textcolor{#D64545}{\scriptstyle \text{chance node: one step, then the state node at } s'}
\end{aligned}$$

**Eliminate one, and the other's optimality equation appears** — the only difference is where the $\max$ lands:

$$\begin{aligned}
\step{1}{\textcolor{#2563EB}{V^*(s)} = \max_a \sum_{s'} T(s,a,s')\Big[R(s,a,s') + \gamma\, \textcolor{#2563EB}{V^*(s')}\Big]} &&\step{1}{\textcolor{#D64545}{\scriptstyle \text{the } \max \text{ sits at } s\text{, before the dice}}} \\
\step{2}{\textcolor{#16A34A}{Q^*(s,a)} = \sum_{s'} T(s,a,s')\Big[R(s,a,s') + \gamma\, \max_{a'} \textcolor{#16A34A}{Q^*(s',a')}\Big]} &&\step{2}{\textcolor{#D64545}{\scriptstyle \text{the } \max \text{ waits at } s'\text{, after the dice}}}
\end{aligned}$$

::: reveal
::: keypoint
With $Q^*$ eliminated the choice is made at the state you are in, and with $V^*$ eliminated it ==waits for the next state==.
Lecture 8 keeps the second, because a sample shows $s'$ but never the expectation.
:::
:::

::: note
The two links are not new facts. The first is line 3 of the previous derivation: the bracket being maximised over a is, by definition, Q^*(s,a). The second is the peeling step of the expectation equation applied to "take a now, then follow pi^*". Substituting one into the other gives the two optimality equations, so they are one statement about one backup diagram, read from its state node or from its chance node. Say the timing aloud: in the V^* form the max is outside the sum, a choice made before the transition; in the Q^* form the max is inside, at s', a choice made after seeing where you landed. Both are legitimate because each max is over actions chosen at its own time; the next slide checks that with a coin. Lecture 8 needs the Q^* form because without T the outer expectation cannot be computed, but a sampled s' still lets you read off max_{a'} Q(s',a').
:::

### Check the timing — guessing a coin before or after the toss
A fair coin will be tossed. Choose **heads** or **tails**; a correct guess pays 1.

::: cols
::: col Decide before observing
Either guess has expected reward $0.5$.

$$\max_a\E[R(a,C)]=0.5$$
:::
::: col.accent Decide after observing
You can match every outcome and collect 1.

$$\E[\max_a R(a,C)]=1$$
:::
:::

::: keypoint
A maximum inside the expectation describes a clairvoyant.
In Bellman's equation only the **next** action is chosen after the next state is observed.
:::

### The principle of optimality, and the policy read off
::: block Bellman's principle of optimality
An optimal policy has the property that, whatever the first action and the state it leads to, the ==remaining decisions must themselves be optimal from that state.==
:::

::: reveal
**The optimal policy** — read off the optimal value with one lookahead:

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
- They can be — the order is a matter of convention
- =Because you must commit to an action *before* seeing which next state occurs; maximising inside the expectation would let the agent choose after the fact
- Swapping them is valid only for deterministic environments, which is the usual case
- Because the expectation is over an infinite set and the maximum over a finite one
Moving the $\max$ inside the expectation gives $\mathbb{E}[\max\ldots]$, which values the ability to pick an action **after** the dice are thrown. That quantity is an upper bound and it describes a clairvoyant, not an agent. The gap between the two is the value of information, and keeping them in the right order is what makes the equation describe a decision made under genuine uncertainty.
:::

## Act 3 — solving it with the model
{short: ACT 3, num: Act 3}

::: qstrip 3
:::

**Q3.** The Bellman equations are conditions, not procedures.\
Turn them into iteration.

### Dynamic programming has two moves — evaluate, then improve
::: widget mdp-pictures {"mode":"ladder","start":0,"upto":1}
**Dynamic programming** computes optimal policies ==given a perfect model of the environment==, in two moves.
*Evaluation* makes $V$ agree with $\pi$, *improvement* makes $\pi$ greedy on $V$, and chained they are **policy iteration**.
:::

::: reveal
::: keypoint
The second plate *is* Lecture 1's $\argmax$, once per state over $|\mathcal A|$ candidates.
What is new is ==the quantity being optimised.==
:::
:::

### Policy evaluation — from a condition to an update
**Iterative policy evaluation** — the Bellman expectation equation of Act 2, read as an update, with the table you *have* on the right and the table you are *making* on the left:

$$\begin{aligned}
V^\pi(s) &= \sum_{s'} T(s,\pi(s),s')\Big[R(s,\pi(s),s') + \gamma\, V^\pi(s')\Big] &&\scriptstyle\text{a condition: } |\mathcal S| \text{ equations, } V^\pi \text{ on both sides}\\[8pt]
\step{1}{V_{\textcolor{#D64545}{k+1}}(s)} &\step{1}{\;\textcolor{#D64545}{\leftarrow}\; \sum_{s'} T(s,\pi(s),s')\Big[R(s,\pi(s),s') + \gamma\, V_{\textcolor{#D64545}{k}}(s')\Big]} &&\step{1}{\textcolor{#D64545}{\scriptstyle\text{a procedure: old table in, new table out, for every } s}}
\end{aligned}$$

::: reveal
::: keypoint
$V^\pi$ is the one table the update ==leaves unchanged==, so if the iteration settles it has settled on $V^\pi$.
Whether it settles, and how fast, is Act 4's question.
:::
:::

::: note
Line 1 is the slide students met in Act 2: a system of |S| linear equations, solvable by inversion in O(|S|^3) but not by reading. Line 2 changes nothing except the two indices and the arrow, marked red: the right-hand side reads the table from the previous sweep, the left-hand side writes the next one. Substituting V^pi on the right returns V^pi on the left, so V^pi is a fixed point; Act 4 shows the update is a contraction, so it is the only one and V_k reaches it geometrically at rate gamma. Starting from V_0 = 0, V_k is exactly the value of the first k steps of the return, so convergence is the tail of the geometric series. Nothing has been said yet about the order of states or about one table versus two; that is the next two slides.
:::

### Policy evaluation — the algorithm
**Iterative policy evaluation** — one update per state, repeated until the table stops moving.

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
one array, as Sutton and Barto write it: a successor already updated in this sweep is read at its new value
:::

::: reveal
::: keypoint
One pass over the states is a **sweep**.
The loop ==stops short of the exact answer== on purpose, because $\varepsilon$ buys time with accuracy.
:::
:::

::: note
Written as in Sutton and Barto, with a single array: the backup line reads V(s') for successors that may already have been updated in this sweep. The tolerance is the first of several trades of accuracy for time in this act. The next slide puts this one-array version beside the two-array version, in which the right-hand side reads only the previous sweep's table. Step 2 is one expectation backup per state, the figure of the previous slide; the cost of a sweep is |S| backups of |S| terms each, O(|S|^2) per sweep for a deterministic policy, |S|^2 |A| for a stochastic one. Delta is the largest change in the table during the sweep; Act 4's contraction bound turns Delta < epsilon into a bound on how far V is from V^pi. Policy improvement, later in this act, has its own algorithm box in the same form.
:::

### Policy evaluation — sweeping the backup
{fill: top}

::: widget sweep-backup {"sweeps":3}
One sweep backs up ==every state, from every successor==, once, and the formula under each column is that backup with the numbers it reads.
Two arrays keep the sweep order irrelevant, and one array lets fresh values in red travel within the sweep, so it reaches the answer sooner.
:::

::: reveal
::: keypoint
This is a **full backup**, nothing sampled and nothing skipped, and Lecture 8 replaces it with a *sample* backup from one successor.
:::
:::

::: note
The two-array column is the update of two slides ago with its indices k and k+1 made literal; the in-place column is the algorithm box as written, one array. In place is usually faster and takes half the memory, and it is the first crack in the idea that DP must proceed in lockstep. Act 4 widens it.
:::

### The gridworld — the source deck's worked example
::: widget mdp-pictures {"mode":"grid"}
Under the equiprobable random policy, what is $V^\pi$? Reward $-1$ on every move means $-V^\pi(s)$ is ==the expected number of steps a random walker takes to fall into a corner.==
:::

::: note
γ = 1 is admissible only because the policy being evaluated reaches a corner in finite expected time. Both corners are terminal, so value propagates inward from two sources. After one sweep every non-terminal state reads exactly −1: a step costs 1 and everything it can reach is still worth 0. After that the information moves one ring per sweep.
:::

### Watching the value propagate
{fill: top}

::: widget value-propagation {"mode":"eval"}
The source deck's figure is stepped sweep by sweep, and the **expectation backup** reproduces its printed table.
Switch to the **max backup** and the same sweep becomes value iteration, and the arrows are the greedy policy, ==recomputed every sweep.==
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
Evaluating to convergence was ==wasted work==.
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
The blue branch is how good it is to follow $\pi$ from $s$, $V^\pi(s)=Q^\pi(s,\pi(s))$.
Each dashed branch asks whether a **different** action at $s$, taken ==once== before following $\pi$ again, does better or worse.
:::

::: reveal
::: keypoint
The test is a one-step comparison, $Q^\pi(s,a)$ against $V^\pi(s)$, and policy evaluation has already paid for both sides.
:::
:::

::: note
Source pp. 38–40. Step 0: the policy's own action a_2 with the value cones at its successors; V^pi(s) = Q^pi(s, pi(s)). Step 1: probe a_1 — is Q^pi(s, a_1) ≥ V^pi(s)? Step 2: the same for a_3. "A single step change": we deviate at s only and follow pi afterwards, so the successor values are still V^pi and nothing has to be recomputed.
:::

### Policy improvement — the greedy choice and its criterion
**Improvement criterion** — the expected return from changing one action and then following the original policy:

$$\pi'(s)=\argmax_{a\in\mathcal A(s)} Q^\pi(s,a)\quad\Longrightarrow\quad Q^\pi\big(s,\pi'(s)\big)\;\ge\;Q^\pi\big(s,\pi(s)\big)=V^\pi(s)$$

::: small
This is Lecture 1's $\argmax$: $x^*=\argmax_x f(x)$ gives $f(x^*)\ge f(x)$ for every $x$.
Here $f$ is $Q^\pi(s,\cdot)$ and the candidates are the actions available at $s$.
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

**Policy improvement theorem** — a one-step gain at every state is a gain for the whole policy, strictly unless $\pi$ is already optimal:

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
**Policy improvement** — making a new policy $\pi'$ that improves $\pi$ by making it ==greedy with respect to the value function of $\pi$==.

::: algorithm Policy improvement | input $V^\pi$ and the model $T$, $R$; output $\pi'$
[for each] state $s\in\mathcal S$
  [for each] action $a\in\mathcal A(s)$
    [lookahead] $Q^\pi(s,a)\leftarrow\sum_{s'}T(s,a,s')\big[R(s,a,s')+\gamma V^\pi(s')\big]$ // one Q backup per action, Act 2's
  ! [choose] $\pi'(s)\leftarrow\argmax_{a\in\mathcal A(s)} Q^\pi(s,a)$ // greedy on the value of $\pi$: Lecture 1's argmax
---
if $\pi'=\pi$ at every state, $\pi$ is greedy on its own value, which is the Bellman optimality condition, and policy iteration stops
:::

::: reveal
::: keypoint
A finite MDP has finitely many deterministic policies, and each round strictly improves at least one state.
The rounds stop only when $\pi$ is greedy on its own value, ==which is the Bellman optimality condition.==
:::
:::

::: note
Source p. 44. The lookahead line is one expectation backup per action, the Q backup of Act 2; the choose line is Lecture 1's argmax over |A(s)| candidates. Equality at every state means pi is greedy with respect to V^pi, which is the Bellman optimality equation, so the loop stops exactly at pi*.
:::

### Policy iteration — read the greedy policy off the value
::: widget mdp-pictures {"mode":"readoff"}
One round evaluates $\pi$ and then points each cell to the neighbour with the best value, ==repeated until the arrows stop moving.==
:::

$$\pi_0 \xrightarrow{\;\text{evaluate}\;} V^{\pi_0} \xrightarrow{\;\text{improve}\;} \pi_1 \xrightarrow{\;\text{evaluate}\;} V^{\pi_1} \xrightarrow{\;\text{improve}\;} \pi_2 \longrightarrow \cdots \longrightarrow \pi^*$$

::: reveal
::: keypoint
Every *evaluate* arrow hides a whole iterative solve, and ==policy evaluation is slow to converge== for work that is thrown away.
:::
:::

### Value iteration — one optimality backup per sweep
::: widget mdp-pictures {"mode":"ladder","start":1,"upto":2}
Stop policy evaluation after ==one sweep== and fold the improvement into it, so the two plates become one and the only new symbol is the $\max$.
This is the Bellman optimality equation used as an update rule.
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
**Value iteration** — evaluation and improvement folded into one max backup, and the policy read off at the end.

::: algorithm Value iteration | input $T$, $R$, $\gamma$, a tolerance $\varepsilon$; output $V^*$ and $\pi^*$
[initialise] $V_0(s)\leftarrow 0$ for all $s\in\mathcal S$
[repeat] for $k=0,1,2,\dots$
  [for each] state $s\in\mathcal S$ // one sweep
  ! [backup] $V_{k+1}(s)\leftarrow\max_{a\in\mathcal A(s)}\sum_{s'}T(s,a,s')\big[R(s,a,s')+\gamma V_k(s')\big]$ // evaluation and improvement in one line
[until] $\max_{s}\,\lvert V_{k+1}(s)-V_k(s)\rvert\le\varepsilon$ // the largest change in the sweep
[read off] $\pi^*(s)\leftarrow\argmax_{a\in\mathcal A(s)}\sum_{s'}T(s,a,s')\big[R(s,a,s')+\gamma V^*(s')\big]$ // one more sweep, and the policy appears
---
no policy is kept during the loop; two arrays, $V_k$ read and $V_{k+1}$ written
:::

::: reveal
::: keypoint
No policy is kept during the loop, because ==the max backup is evaluation and improvement in one line.==
The $\argmax$ at the end costs one more sweep and nothing else.
:::
:::

::: note
Source p. 51. Say it in three lines: initialise, sweep with the max backup until the largest change is below epsilon, read the greedy policy off V*. Compare with the policy improvement algorithm two slides back: there the argmax needed V^pi for a fixed pi; here the same one-step lookahead is taken every sweep and the policy appears only at the end. Why the loop stops is Act 4: the max backup is a gamma-contraction, so the change per sweep shrinks geometrically and the stopping test is sound; with the tolerance epsilon the final error is at most gamma*epsilon/(1-gamma).
:::

### One optimality backup, worked — the temperature thread
{sub: shared teaching example · predict before revealing the calculation}

At $x=-2$, choose off ($u=0$) or heat ($u=1$), and for now $x'=x+u$ is known.\
The reward is $r=-[(x')^2+u^2]$, the discount $0.9$, and the current continuation estimates $V(-2)=-3$, $V(-1)=-1$.

::: reveal
| Action | Reward | One Bellman target |
|---|---|---|
| Off | −4 | $-4+0.9(-3)=\mathbf{-6.7}$ |
| Heat | −2 | $-2+0.9(-1)=\mathbf{-2.9}$ |

This backup selects **heat**.
The supplied values are inputs to this sweep, not a claim that convergence has occurred.
:::

::: reveal
**Try it.** Heat now reaches $x'=-1$ with probability $0.2$ and stays at $-2$ with probability $0.8$, still paying $u^2=1$.\
A failed step has reward $-5$ and target $-5+0.9(-3)=-7.7$, so the heat target is $0.2(-2.9)+0.8(-7.7)=\mathbf{-6.74}$.\
Off gives $-6.7$, so this backup chooses **off**.
:::

::: keypoint
Changing a transition changes both the next-state cost and the continuation value.
Take the expectation over complete outcomes.
:::

### Two sweeps — how a delayed reward reaches the action
Let $\gamma=0.9$. At **A**, stop for 2 or continue for 0 to B. At **B**, the only action pays 4 and terminates.

| synchronous sweep | value at A | value at B | greedy action at A |
|---|---|---|---|
| initial | 0 | 0 | stop: $2>0$ |
| first | $\max(2,0+0.9\cdot0)=2$ | 4 | continue: $3.6>2$ |
| second | $\max(2,0+0.9\cdot4)=3.6$ | 4 | continue |

::: keypoint
The first sweep discovers B's reward, and the next sweep carries it back to A.
At $\gamma=0.4$ continuing is worth only $1.6$, so stopping is optimal.
:::

### Two schedules, counted
{fill: top}

::: widget dp-schedules {"m":3}
The gridworld is solved three ways to the same $V^*$ and $\pi^*$, and every backup is counted, grey for evaluation and red for improvement.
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
Making $\pi$ greedy makes $V$ wrong for the new $\pi$, and re-evaluating makes $\pi$ no longer greedy.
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
$V$ is a **table** with one value per state, and $\mathcal T$ takes the whole table, does one max backup at every state, and hands back a new table.
$(\mathcal T V)(s)$ is ==the $s$-th entry of the output==, and one sweep of value iteration is one turn of the machine.
:::

**Value iteration, written with the operator** — the update rule of Act 3, one symbol shorter:

$$V_{k+1} = \mathcal T V_k,\qquad (\mathcal T V)(s) = \max_a \sum_{s'} T(s,a,s')\big[R + \gamma V(s')\big]$$

::: note
Read TV as "V after one sweep". The tables shown are the five-state chain from the sweeping slide, two sweeps in, under two actions (right 0.8/0.2, left 0.2/0.8, cost 1, s5 terminal, gamma 0.9). Nothing here is new except the name: the operator is the loop body of value iteration.
:::

### Contraction — two tables go in, two closer tables come out
{fill: tight, math: compact}

::: widget contraction-machine {"mode":"two"}
Two tables are as far apart as their ==largest gap==, $\lVert V - V'\rVert_\infty$.
Whatever two tables go in, the two that come out are closer, because the largest gap has shrunk by at least the factor $\gamma$.
:::

**Contraction** — the one property the whole guarantee rests on (proved two slides on):

$$\lVert \mathcal T V - \mathcal T V'\rVert_\infty \;\le\; \gamma\,\lVert V - V'\rVert_\infty$$

::: reveal
::: keypoint
Turn the machine again and again and the gap goes $d,\ \gamma d,\ \gamma^2 d,\dots$
So $\gamma<1$ gives a ==unique== fixed point $V^*$, convergence from ==any== $V_0$, and the rate $\gamma^k$.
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

**The max inequality** — the licence the proof needs to move a $\max$ inside an absolute value:

$$\big|\max_a f(a) - \max_a g(a)\big| \;\le\; \max_a \big|f(a) - g(a)\big|$$

::: reveal
::: keypoint
Comparing the two bests can never show a bigger difference than ==comparing question by question==.
Here $f$ and $g$ are the two tables' backups at one state, indexed by the action.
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
**Step 1 — the max inequality** (previous slide): the $\max$ over actions moves inside the absolute value.

$$\big|(\mathcal T V)(s) - (\mathcal T V')(s)\big| \;\le\; \max_a \Big|\sum_{s'} T(s,a,s')\,\gamma\,\big[V(s') - V'(s')\big]\Big|$$
:::

::: reveal
**Step 2 — a weighted average never beats its largest term**: $T(s,a,\cdot)$ sums to one, so the weighted gap is at most $d$.

$$\le\; \gamma \max_a \sum_{s'} T(s,a,s')\,\big|V(s') - V'(s')\big| \;\le\; \gamma\, d$$
:::

::: reveal
**Step 3 — $s$ was arbitrary**: every entry of the output differs by at most $\gamma d$, so the largest one does too. $\blacksquare$

::: keypoint
$\gamma$ is not bookkeeping that keeps a sum finite.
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
The Banach fixed-point theorem does the whole job. Each application of the operator brings any two value functions closer by a factor no greater than $\gamma$, which forces both a **unique** fixed point and convergence to it from anywhere. The error after $k$ sweeps decays like $\gamma^k$ — which is also why a $\gamma$ near 1 is not free, and why Lecture 8 has to worry when the operator is no longer a contraction.
:::

### The rate is the discount
{fill: top}

::: widget contraction-rate {"gamma":0.8,"seed":11}
The error $\lVert V_k - V^*\rVert_\infty$ is plotted against the sweep number on a log axis, and it runs close to a line of slope $\log_{10}\gamma$, below the dashed bound.
Move the dial and the line tilts: ==a $\gamma$ nearer 1 costs more sweeps.==
:::

::: note
Reaching an error of 10^-3 takes 10 sweeps at γ = 0.5 and more than 60 at γ = 0.9.
:::

### Order does not matter either — asynchronous DP
::: widget mdp-pictures {"mode":"async"}
Every sweep so far updated all states in lockstep, and nothing required that.
Back states up in ==any order== with the latest values, as long as every state is updated infinitely often.
:::

::: reveal
::: block The source deck's own arrow forward
"We can run the iterative DP algorithm at the same time that an agent is actually experiencing the MDP ==(reinforcement learning)==."
:::
:::

::: note
Backgammon has about 10^20 states and Go 3^361; one full sweep will not finish. Sampled RL is asynchronous DP driven by whichever states the trajectory visits. The "every state infinitely often" condition here is the ancestor of Lecture 8's exploration requirement.
:::

### In place and asynchronous — what a sweep may give up
**In-place value iteration.** Keep one array and overwrite $V(s)$ at once, so later states in the same sweep read the new number.\
It converges, usually faster, and the sweep order matters for *speed*, never for the answer.

**Asynchronous DP.** Back states up in any order, repeating some and skipping others.\
As long as every state is updated infinitely often, $V\to V^*$, and the backups can be *prioritised* by their last Bellman residual.

::: keypoint
Sampled RL is asynchronous DP whose update order the environment chooses.
Q-learning backs up whatever $(s,a)$ the trajectory delivers.
:::

::: note
In place: fresh information propagates within a sweep instead of waiting for the next one. Prioritised sweeping: order the backups by how large their Bellman residual was last time, so effort follows the states where the value is still wrong. The "every state infinitely often" condition is the model-based ancestor of the exploration requirement in Lecture 8, and the reason epsilon must not reach zero too soon.
:::

### One backup, four loop scopes
::: widget mdp-pictures {"mode":"ladder","start":0,"upto":3}
The same backup sits on every plate, and each step down ==deletes one loop==: first the convergence loop inside evaluation, then the sweep over states.
What remains is one state and one max backup, repeated.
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
- =The model — the transition probabilities $P$ and the reward function $R$, needed to compute the expectation
Every backup in this lecture evaluates $\sum_{s'} P(s' \mid s,a)[\ldots]$, which you can only write down if you own $P$ and $R$. Lecture 8 assumes the full model is unavailable and uses observed transitions, so the question becomes: how do you take an expectation you cannot compute? Sampling the backup is the starting point for the value-based methods in Lecture 8.
:::

## Closing
{short: CLOSING}

The equation is proved, the solvers are exact, and everything rested on owning the world.

### Where we are — the Bellman equation, with the model still in hand
::: lineage mb-A
:::

::: reveal
We hold the Bellman equation, two exact solvers and a convergence guarantee, and every line of it leaned on ==knowing $T$ and $R$==.\
Two roads lead out, and the course takes both.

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

This lecture hands on ==the Bellman equation, which still needs the model:==

$$Q^*(s,a) \;=\; \sum_{s'} \hl{P(s'\mid s,a)}\Big[\,\hl{R(s,a,s')} + \gamma \max_{a'} Q^*(s',a')\,\Big]$$

::: reveal
| what we hand over | built in | what Lecture 8 does to it |
|---|---|---|
| the expectation $\sum_{s'} P(s'\mid s,a)[\cdots]$ | Act 2 | one sampled transition $(s,a,r,s')$ |
| policy evaluation, solved with $T,R$ | Act 3 | MC returns, or a TD bootstrap |
| greedy on $V$: $\argmax_a\sum_{s'}P[\cdots]$ | Acts 2–3 | greedy on $Q$ — the cache, now essential |
| value iteration, the **full backup** | Act 3 | Q-learning: the same $\max$, on a sample backup from one successor |
| a table, exact, one entry per state | Acts 3–4 | a function $\hat Q(s,a;w)$ |

::: small
Column three is the whole of Lecture 8: not one row changes the *principle*, only ==what we may look up.==
:::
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

Bellman showed it needs only a **value for every state**, because an optimal plan, by its nature, stays optimal from wherever you happen to land.

### Questions?
{layout: standout}

Value, defined recursively, turns an intractable search over plans into local backups over states.\
It is the founding move of operations-research decision making.\
Lecture 8 keeps the equation without the model, and Lecture 9 solves it again in another language.
