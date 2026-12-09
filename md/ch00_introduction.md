---
ch: 0
title: Data-Driven Decision Making and Control
subtitle: Deciding well under uncertainty — three criteria, four categories, four real systems
tagline: One map places every chapter, and four real systems show what the methods decided.
blurb: >-
  The whole course on one picture: a cube whose three axes are the three ways a decision problem
  gets harder. Every later lecture sits at a corner of the cube. Four working systems show what the
  methods decided in the field: wind farms, traffic signals, a semiconductor furnace and a learned combinatorial solver.
course: IE437 · Data-Driven Decision Making and Control
author: Jinkyoo Park
institute: KAIST — Industrial & Systems Engineering
inherits: —
handoff: the three-axis cube, and the order of the lectures through it (Lecture 1)
---

### Data-Driven Decision Making and Control
{layout: title}

## The one question
{num: 01}

Every lecture this term asks one question and makes one more thing harder.

### The course asks one question — how to decide well under uncertainty
::: keypoint
Every lecture asks how to make ==good decisions under uncertainty.==
:::

::: reveal
Each chapter asks the question under a different assumption.\
The first chapters know the objective.\
Later chapters face an uncertain model, then decisions through time, then a fixed dataset.\
Multi-agent games belong to the follow-on course, IE579.
:::

::: reveal
::: small
Optimisation and machine learning answer this question differently.
This course works where the two meet, in ==decision-centric AI==.
Decision-centric AI uses data and learning to reach high-dimensional decisions.
:::
:::

::: note
The known-model chapters (Lectures 1, 7 and 9) establish the tools before the course learns from experience. Decision-centric AI reaches decisions that classical optimisation alone could not reach, because the data tells the optimiser what the world is like.
:::

### Learning route — name the decision before the method
::: table center
| section | what it settles |
|---|---|
| **The one question** | what a decision is, and the two kinds of uncertainty |
| **Three criteria, four categories** | the cube that places every lecture |
| **Categories ① and ②** | one decision, first with a model, then with data only |
| **Categories ③ and ④** | a sequence of decisions, first with a model, then with data only |
| **The course in one sequence** | what each chapter removes from what it is given |
| **What comes next** | learned solvers, and the class project |
:::

::: keypoint
Name the decision, the information and the evaluation before naming a method.
The temperature example returns in later chapters: predict, calculate, check, then change one condition.
:::

::: note
No algorithm knowledge is assumed in this lecture. The four steps of the temperature example are the same in every chapter that uses it: predict the answer, calculate it, reveal and check, then change one condition and predict again. The industry architectures in the last section are reference cases, not core material.
:::

### Temperature example — the heater command is the decision
{sub: a shared teaching example · predict before the calculation is revealed}

A room is at 20°C, the target is 22°C, and the error is $x=T-22=-2$.\
A normalised heater command $u\in[0,2]$ moves the error to $x'=x+u$.\
The one-step cost is $c=(x')^2+u^2$.

**Predict:** does the largest heating command give the best decision?

::: reveal
**Calculate and check.**

| command | next temperature | comfort error + effort |
|---|---|---|
| $u=0$ | 20°C | $4+0=4$ |
| $u=1$ | 21°C | $1+1=2$ |
| $u=2$ | 22°C | $0+4=4$ |
:::

::: keypoint
The heater command is the decision, and the measured temperature is information.
The target alone does not set the trade between comfort and effort.
:::

::: note
This is a small teaching model, not calibrated building physics. The middle command wins because the cost charges both for the remaining error and for the effort.
:::

### Exercise — the temperature response is unknown
{sub: work alone · reveal the answer only after writing one}

Keep the same goal and the same heater.\
Now the relation between the command and the next temperature is unknown.\
Name what to measure, what to learn and how to evaluate a decision.

::: reveal
**Check the answer.**\
Measure the command–temperature transitions and their cost.\
Learn a response model, or learn a value or a policy from experience.\
Evaluate the comfort–effort cost on new trials, where trials are allowed.\
An evaluation without new trials uses the existing log and states its assumptions.
:::

::: keypoint
Every chapter asks what is known, what is learned and whether another experiment is allowed.
:::

### AI and decision making — the course joins prediction to choice
::: widget ai-vs-decision
:::

::: note
Artificial intelligence turns complex data into a structured answer: a prediction, a class, a cluster. Decision making turns a formal problem into an optimal action. Decision-centric AI feeds what AI learns from data into the decision problem.
:::

### From a real system to a solved problem — formulation, then solution
::: widget modeling-loop
Formulation and solution are two separate arrows, and each answers its own question.
==Data also helps the formulation arrow==, because a model fitted to data represents the world more faithfully.
:::

### Two kinds of uncertainty — aleatoric and epistemic
::: lede
All modelled uncertainty is of one of two kinds.
The distinction returns in every chapter.
:::

- **Aleatoric** uncertainty is the world's own randomness.\
  The same experiment, repeated, gives different outcomes.\
  More data does not remove it, but better sensing or a changed process can.
- **Epistemic** uncertainty is ignorance of the model: its parameters, its state and its dynamics.\
  Relevant data reduces it.\
  A misspecified model can stay confidently wrong.

::: reveal
::: keypoint
The whole course works to reduce ==epistemic== uncertainty.
:::
:::

::: reveal
::: small
Ch 2 learns a parameter, Ch 3 a structure and Ch 4 a function.
Ch 5–6 learn a design map, and Ch 8–11 learn values, policies or the dynamics.
Every chapter respects the aleatoric uncertainty that no data can remove.
:::
:::

::: note
Aleatoric uncertainty is also called statistical uncertainty, and epistemic uncertainty model uncertainty. "More data does not remove it" holds under a fixed observation model.
:::

### The two uncertainties, drawn — data narrows only the epistemic band
{fill: center}

::: widget two-uncertainties {"n":8,"seed":437}
Drag the sample count.
Data narrows the ==blue band== at the rate $1/\sqrt{n}$.
The amber band is the world's own spread, and it stays the same for every sample count.
:::

## Three criteria, four categories
{num: 02}

Three questions split decision making under uncertainty, and the course visits four of the resulting cells.

### The three criteria — the model, the stages and the decision makers

::: lede
Three questions divide every decision method.
The answer to one question does not fix the others.
:::

::: table center
| # | the criterion | one end | the other end |
|---|---|---|---|
| **1** | Is the **model** known? | model-based, given to us | ==data-driven==, learned from data |
| **2** | How many **stages**? | static, one decision | ==dynamic==, a sequence |
| **3** | How many **decision makers**? | single agent, an optimum | ==many agents==, an equilibrium |
:::

::: reveal
::: small
Criterion 1 holds the epistemic uncertainty, because epistemic uncertainty means not knowing the model.
The course is named after this axis.
Criteria 2 and 3 describe the shape of the problem once the model is known.
:::
:::

::: note
Source deck p. 8. The source deck's heading for this slide is "Decision making under uncertainties". The three criteria are independent: any combination of answers describes a real class of problems.
:::

### Stocking a shop — one product gives three decision problems
Selling one item earns 5, ordering it costs 2, and an unsold item is worth nothing.\
The profit is $5\min(q,D)-2q$ for an order $q$ and a demand $D$.

| setting | what must be decided | what is needed |
|---|---|---|
| demand is known to be 10 | today's order $q$ | compare profits: $q=8,10,12$ gives 24, 30, 26 |
| demand is uncertain | today's order, before demand is seen | a demand distribution, to compare expected profit |
| orders repeat daily | each order, from stock and new information | a policy, because today's stock affects tomorrow |

::: keypoint
The product stays the same.
The ==information and the timing== change the decision problem.
:::

::: note
Start with this distinction before learning the names of algorithms. The first row is optimisation with a model, the second is a decision under uncertainty, and the third is a sequential decision that needs a policy.
:::

### Three criteria make a cube
::: widget course-cube
Step ④ crosses the data-driven axis a second time, and the number of unknowns doubles.
:::

### Criterion 1 — a model-based method becomes data-driven
A problem gives its world in one of two ways.

- A **model-based** problem gives the objective, the constraints and the dynamics.\
  The optimum is computed from them, as in Lectures 1, 7 and 9.
- A **data-driven** problem gives only data.\
  The decision maker learns enough of the world to act.\
  Ch 4–6 learn an unknown objective, and Ch 8, 10 and 11 a value, a policy or a model.

::: reveal
The course repeats one move.\
It takes a model-based method, ==deletes the model== and replaces it with data.\
The three pairs that the course follows:

$$\text{optimisation} \to \text{Bayesian optimisation} \qquad \text{DP} \to \text{value-based RL} \qquad \text{optimal control} \to \text{policy-based RL}$$
:::

::: reveal
::: small
DP is dynamic programming, and RL is reinforcement learning.
This map is a teaching device.
In standard RL terms, ==model-based RL can itself be data-driven== when it learns a model, as in Lecture 11.
:::
:::

::: note
Criterion 1 is the deepest axis and gives the course its name. The move "delete the model, replace it with data" is the course's organising idea: each data-driven chapter starts from the model-based chapter that it removes the model from.
:::

### Criterion 2 — a static problem becomes dynamic
::: table center
|   | single agent | multi agent |
|---|---|---|
| **static** | ==optimisation== | static game |
| **dynamic** | ==dynamic optimisation, control== | dynamic game |
:::

::: reveal
A **static** problem makes one decision, once.\
Bayesian optimisation may query many times, but it still seeks one design.\
Lectures 1–3 build the static tools with a model, and Lectures 4–6 decide from data.

A **dynamic** problem makes a sequence of decisions.\
Each decision changes the state that the next one faces.\
Lectures 7–11 treat this case with Markov decision processes, optimal control and reinforcement learning.
:::

::: reveal
::: keypoint
A decision split over time must account for ==the states it leaves behind.==
:::
:::

### Criterion 3 — one decision maker becomes many
::: table center
|   | optimisation | game |
|---|---|---|
| **single objective** | one optimum $x^*$ | — |
| **coupled objectives** | — | ==a Nash equilibrium== |
:::

::: reveal
Other agents share the world, and they also optimise and learn.\
Then the best action depends on what the others do.\
The solution concept changes from an ==optimum== to an ==equilibrium==.
:::

::: reveal
::: small
This course stops before the third axis.
The follow-on course, ==IE579 Game Theory and Multi-Agent Reinforcement Learning==, covers it.
The cube shows which face IE579 takes over.
:::
:::

::: note
Naming the third axis here marks the boundary of this course. The Nash equilibrium is one solution concept among several.
:::

### The four categories — and a real system decided in each

::: table center
| | category | what is given | lectures | the system it decided |
|---|---|---|---|---|
| **①** | fundamentals, static and model-based | the model | 1–3 | *the template for every other cell* |
| **②** | data-driven **static** decision making | data only | 4–6 | ==wind farm layout== · ==traffic signal split== |
| **③** | fundamentals, dynamic and model-based | the model, over time | 7, 9 | *the model that Part IV removes* |
| **④** | data-driven **dynamic** decision making | data only, over time | 8, 10–12 | ==semiconductor furnace== · ==offline meta control== |
:::

::: reveal
::: keypoint
The rest of this lecture walks through the four categories.
Categories ② and ④ each come with ==a system where the decision was made in practice.==
:::
:::

::: note
Source deck pp. 13–16, 19, 57–58. The badges ①②③④ return on the slides of every later lecture.
:::

### Check — reading the cube
{q: 1}

::: quiz The course maps every decision problem onto three axes. Which three?
- =One decision or a sequence · the world given as a model or learned from data · deciding alone or against others
- Discrete or continuous · linear or non-linear · convex or non-convex
- Deterministic or stochastic · finite or infinite horizon · one agent or many
- Supervised, unsupervised, or reinforcement · online or offline · tabular or approximate
The three axes are the stages, the model and the agents. Every lecture sits at one position on the cube. The course moves through the cube and compares the assumptions of its corners. The position suggests candidate methods, and the details of the task decide which method fits.
:::

## Categories ① and ② — the static half
{num: 03}

A static problem makes one decision, once.\
This section treats it with a model, then with data only, and shows two systems decided this way.

### ① Fundamentals — a decision as a program, a belief as a distribution
{sub: Lectures 1–3 · static, model-based}

A model turns a decision into a mathematical program:

$$\min_x\; f(x) \quad \text{s.t.}\quad g(x)\le 0,\; h(x)=0$$

::: reveal
An uncertain model adds a belief over its parameters.\
Bayes' rule updates the belief with data:

$$p(\theta\mid \text{data}) = \frac{p(\text{data}\mid\theta)\,p(\theta)}{p(\text{data})}$$
:::

::: reveal
::: small
Lecture 2 holds a belief over one parameter.
Lecture 3 gives the belief a graph structure.
Decision and utility nodes then turn the graph into a one-stage decision problem.
:::
:::

### From a Bayesian network to a decision — the influence diagram

::: figure decision-network | 900
A Bayesian network with a **decision** node and a **utility** node is an ==influence diagram==.
Lecture 7 turns it into an MDP with repeated decisions and a Markov state.
:::

::: note
Source deck p. 18.
:::

### ② Data-driven static — three ways to decide without a model
{sub: static, data-driven}

::: flow
- !**Online · Ch 4** | Bayesian optimisation queries the system and chooses each next query
- **Offline surrogate · Ch 5** | fit a surrogate $\hat f$, then search it
- **Offline generative · Ch 6** | learn the inverse map and sample it
:::

::: reveal
::: small
==Offline meta optimisation== learns across many past tasks.
It then adapts to a new task within a few trials.
Case B below uses this method.
:::
:::

::: note
Source deck pp. 19 and 32.
:::

### Case A · Wind farm layout — each turbine's wake slows the turbines behind it
::: figure windfarm-overview | 900
The decision is $\mathbf{x}$, the turbine positions, and the wind has direction $\theta$ and speed $U$.
The power $P_i(\mathbf{x};\theta, U)$ of turbine $i$ has no closed form.
Each turbine sits in the ==wake== of others, so the objective couples every pair.
:::

### Case A · The farm is a graph, so the model is a graph network
::: cols
::: col The representation
::: figure windfarm-graph
:::
:::
::: col.accent Why a graph network
Each node is a turbine and carries its free-flow wind speed.\
Each edge carries the ==downstream wake distance $d$ and the radial distance $r$==.\
The global feature is the wind.

The readout stays the same when the turbines are renumbered.\
The same network accepts farms of any size.\
Transfer from five turbines to twenty still needs validation.
:::
:::

::: note
The graph readout is permutation-invariant, and the node outputs are permutation-equivariant. Accepting any graph size is a property of the architecture; predicting a twenty-turbine farm accurately after training on five is a claim that has to be tested.
:::

### Case A · Physics-induced graph network — the wake model enters as a weight
::: figure pgnn-model | 900
The network stacks four trainable modules and three aggregators.
The edge update $\mathbf{e}'_{ij} = f_w(\mathbf{e}_{ij}) \times f_e(\cdot)$ multiplies a learned edge function $f_e$.
The factor $f_w$ is a ==wake weight==, not a free function.
:::

::: note
The design rule: do not learn what is already known. The wake physics is known in form, so it enters the edge update as a multiplicative weight.
:::

### Case A · The network learns the wake constants $\alpha, \kappa, R_0$
::: figure physics-weight | 900
The classical wake model gives the deficit $\delta u(d,r)$ in closed form.
Its constants $\alpha,\kappa,R_0$ were ==tuned by hand== to observed data.
The network keeps the form and learns the constants.
:::

::: note
This is an inductive bias in one figure: the known structure stays fixed, and only its parameters are learned.
:::

### Case A · result — the surrogate predicts power and improves the layout
::: cols
::: col Prediction
::: figure windfarm-accuracy
:::
The error on farm power is ==1.5%==.\
This is a mean absolute percentage error, or MAPE.
:::
::: col.accent Decision
::: figure windfarm-layout-opt
:::
Gradient steps raise total power ==from 7.5 to 20.0==.
:::
:::

::: reveal
::: small
A differentiable surrogate turns a problem that can only be simulated into one that can be differentiated.
Lecture 5 develops this idea, together with its warning.
An optimiser can select the surrogate's optimistic errors.
:::
:::

::: note
The layout optimisation uses gradients because the surrogate is differentiable. Lecture 5's thesis arrives early here: a surrogate is worth building when it gives a gradient. Its other half is the warning that the optimiser seeks out the places where the surrogate is too optimistic.
:::

### Case B · Traffic signal split — every intersection is a new task
{sub: Application Example 2 · offline meta data-driven optimisation}

::: figure traffic-cities | 900
The decision is the green split at every intersection.
The cases are Hangzhou, Manhattan and two synthetic districts.
==Every intersection is a new task==, and a live junction does not allow a thousand trials.
:::

### Case B · Meta Bayesian optimisation — pre-train on past tasks, then adapt
::: figure bo-vs-metabo | 900
Ordinary Bayesian optimisation, or BO, starts every intersection from scratch.
==Meta-BO learns its prior from a buffer of past tasks== and then adapts online.
The first trial on a new junction already uses that experience.
:::

::: note
Ordinary BO can use an informative prior, but it does not learn that prior from other intersections automatically. Meta-BO learns it from a buffer of past tasks.
:::

### Case B · result — meta-BO leaves the fewest vehicles waiting
::: figure traffic-results | 900
The table reports the average number of waiting vehicles.
Meta-BO is best in every column, and its gain is largest where trials are scarcest.
:::

::: note
Hangzhou: 395.5 against 408.5 waiting vehicles for the best baseline. Manhattan: 859.7 against 920.1.
:::

### Check — what makes a decision problem hard
{q: 2}

::: quiz What extra question does a decision problem ask beyond predicting an outcome?
- How can we guarantee that more data always improves every decision?
- =Which allowed action best serves the objective, given its consequences and the information available?
- Why must every decision problem be nonconvex?
- Which neural network is required for every decision?
A demand prediction is an input to an inventory decision. The inventory decision also needs costs, constraints and a model or evidence about consequences. Logged interaction data show only the outcome of the chosen action. A simulator or a known model can describe the alternatives.
:::

## Categories ③ and ④ — the dynamic half
{num: 04}

A dynamic problem makes a sequence of decisions.\
Each decision changes the state that the next one faces.

### ③ Fundamentals — dynamic programming and optimal control
{sub: Lectures 7 and 9 · dynamic, model-based}

::: lineage
:::

::: reveal
::: keypoint
The course reaches RL in two ways: ==value-based== and ==policy-based== methods.
Actor–critic algorithms combine the two.
:::
:::

::: reveal
- **Value-based RL** is dynamic programming with the model deleted.\
  It comes from Bellman's operations research, and it centres on the value of a state.
- **Policy-based RL** is optimal control with the dynamics deleted.\
  It comes from the control theory of Pontryagin and Kalman, and it centres on the control law.
:::

::: note
Value-based methods grew up with discrete states and actions; policy-based methods with continuous control. Both lineages are taught because each one explains a family of RL algorithms.
:::

### Two grids — action space and time split the dynamic cell

Split the dynamic single-agent cell by **action space** and by **time**.\
The four boxes with a model are the classical theories.

::: table center
| model-based | finite action space | infinite action space |
|---|---|---|
| **discrete time** | discrete-time MDP · $P(s_{t+1}\mid s_t,a_t)$ | discrete-time dynamic system · $x_{t+1}=f(x_t,u_t)$ |
| **continuous time** | continuous-time MDP · $P(s_{t+h}\mid s_t,a_t)$ | continuous-time dynamic system · $\dot x_t = f(x_t,u_t)$ |
:::

::: reveal
The discrete-time row without its model gives the two learning methods of this course.\
The categories overlap, because policies can be discrete and value functions continuous.

::: table center
| model-free | finite action space | infinite action space |
|---|---|---|
| **discrete time** | ==value-based reinforcement learning== | ==policy-based reinforcement learning== |
:::
:::

::: note
Source deck pp. 57–58. These two grids are where Lectures 7 to 10 come from. The first grid holds the classical theories that are given a model; the second holds what the course's main examples become when the model is deleted.
:::

### ④ The second crossing — deleting a dynamic model removes two unknowns
::: cols
::: col First crossing · Lecture 1 → 2
The static examples have one main unknown, the objective:

$$\min_x\; \hl{f(x)} \quad \text{s.t.}\quad g(x)\le 0$$

The answer is a **belief over $f$**: a posterior, a surrogate or a generative inverse.
:::
::: col.accent Second crossing · Lecture 7 → 8
The second crossing removes ==two== objects at once:

$$Q^*(s,a)=\sum_{s'} \hl{P(s'\mid s,a)}\big[\hl{R(s,a,s')}+\gamma\max_{a'}Q^*(s',a')\big]$$

The reward $R$ **and** the transition $P$ are unknown.\
The count of unknowns doubles.
:::
:::

::: reveal
::: keypoint
RL is therefore more than ==optimisation done with data.==
:::
:::

### Three answers to two unknowns — learn Q, the policy or a model
::: flow
- !**Value-based · Ch 8** | learn $Q$ from samples, which absorbs $R$ and $P$ without modelling either
- **Policy-based · Ch 10** | learn the policy directly, and its gradient needs no model of $P$
- **Model-based · Ch 11** | estimate $P$ explicitly, then plan with it
:::

::: reveal
::: small
A learned $Q$ has no model to simulate, so it cannot plan ahead.
A model-free policy gradient needs many samples.
An estimated model invites model bias.
None of the three dominates, so the course teaches all three.
:::
:::

### Case C · Semiconductor furnace — learn the dynamics, then plan over a horizon
{sub: model-based RL in production}

::: figure furnace-overview | 730
An **input-convex graph recurrent network** learns the heat dynamics from logs.
**Model-predictive control** plans over a horizon and applies the first action.
The model is ==convex in the control==, so each step's optimisation is solvable.
:::

::: reveal
::: small
The design balances ==model expressivity== against ==optimisation solvability==.
A faithful model is useless if the controller cannot optimise through it between two control steps.
:::
:::

::: note
The professor's own slide names the balance between expressivity and solvability. Convexity in the control is the design choice that keeps the inner optimisation solvable at every control step.
:::

### Case C · result — the learned model predicts 100 steps ahead
::: figure furnace-results | 900
The average error is ==2.03 °C at a 100-step prediction horizon==.
The prediction stays stable over 900 steps.
The model predicts the overshoot region, which matters most to an operator.
:::

### Toward practical RL — three extensions bring RL closer to a real plant

Benchmark RL experiments usually allow extensive simulator interaction.\
The MDP itself does not require a simulator or unlimited queries.\
Three extensions bring RL closer to a real plant, and this course teaches two of them.

::: flow
- **1 · Model-based RL** | learn the dynamics, then plan · Lecture 11
- **2 · Meta RL** | one policy for tasks whose dynamics change
- !**3 · Offline RL** | learn from a fixed log · Lecture 12
:::

::: reveal
::: keypoint
Industrial systems rarely have simulators, and learning by direct interaction with the plant is often prohibitive.
==A policy derived from previously collected data is preferable.==
:::
:::

::: note
Source deck pp. 59 and 66. The keypoint paraphrases the source deck, p. 66: "Industrial systems typically do not have simulators, and it can be prohibitive to learn a policy by directly interacting with the real system. Deriving a policy using previously collected data (offline data) is preferable."
:::

### Case D · Offline meta policy learning — train on many logs, then adapt online
::: figure offline-meta | 900
A general controller is trained offline on operation data from many tasks.
It then adapts to the target task in ==a handful of interactions, not a million==.
Lecture 12 covers the offline part, and the online adaptation goes beyond it.
:::

::: note
The encoder, the critic and the actor share one buffer per task. Offline pretraining is Lecture 12's setting; the later online adaptation is an extension beyond its fixed-data setting.
:::

### Check — follow the changing assumptions
{q: 3}

::: quiz Which sequence describes the main learning route of this course?
- First remove the state, then the action, then the reward
- First remove the data, then the model, then the objective
- =Learn about uncertain objectives, extend decisions through time, learn values, policies and models from experience, then work with a fixed log
- First remove the dynamics, then the objective, then the horizon
The course moves through different assumptions, and not every chapter removes exactly one. Lectures 7 and 9 restore a known model to teach sequential decisions. Lectures 8, 10 and 11 learn from experience. Lecture 12 removes new interaction during training.
:::

## The course in one sequence
{num: 05}

Each chapter removes one thing that the chapter before it was given.

### Each chapter removes one given
::: widget given-ledger
Step through the lectures, and the list of given items empties.
The counter on the right counts the unknowns.
It reads **1** in the static half and **2** from Lecture 8 onward.
:::

### Four systems from the professor's work, with their reported results
{fill: top}

::: lede
Each method in this course was built for a real system.
These four systems return in later lectures, and the numbers come from the professor's own work.
:::

| system | category | what is decided | result |
|---|---|---|---|
| **Wind farm** | ② static, data-driven | where to place $N$ turbines in a shared wake | 1.5% MAPE prediction, total power 7.5 → 20.0 |
| **Traffic signals** | ② static, data-driven, meta | the green split at every intersection | waiting vehicles 408.5 → **395.5** in Hangzhou, 920.1 → **859.7** in Manhattan |
| **Semiconductor furnace** | ④ dynamic, data-driven | the heater settings at every step | 2.03 °C average error at a 100-step horizon |
| **Combinatorial design** | a learned solver | a placement, a route, a fleet plan | over $10^{90{,}000}$ states, against $10^{360}$ for Go |

::: reveal
::: small
The cases include simulations and reported applications.
Each number holds for its own setting and guarantees nothing on a new system.
:::
:::

::: note
This is why the course spends its first lectures on how to state a problem before it learns one: a reported number only transfers when the problem is stated the same way.
:::

### The course in five parts — from the given world to the fixed log
::: table center
| part | chapters | what changes |
|---|---|---|
| **I · the given world** | Ch 1 | classical optimisation, the base of every later method |
| **II · the uncertain world** | Ch 2–4 | a belief, then a structured belief, then an unknown function |
| **III · design from data alone** | Ch 5–6 | a forward surrogate, then a generative inverse |
| **IV · the world that unfolds** | Ch 7–11 | DP and optimal control, then value-, policy- and model-based RL |
| **V · no new interaction** | Ch 12 | offline RL, with the right to interact withdrawn |
:::

::: reveal
::: small
A probability appendix reviews the tools that every part uses.
:::
:::

## What comes next
{num: 06}

This section looks at research and deployment.\
Connect each example to its decision, its objective and its constraints.

### The bottleneck is the formulation, not the solver

::: figure nco-motivation | 900
Solvers have improved greatly, but the formulation arrow has not.
==The mathematical definition of a problem still needs advanced experts==, and there are too few of them.
:::

::: note
Source deck p. 69. The figure repeats the three boxes of the modelling loop from the opening section. The solver arrow has improved enormously; the formulation arrow has not.
:::

### From formulation to generation — a trained model emits the solution
::: cols
::: col Formulation-based
An expert reads the operation and writes the program $\min f$ s.t. $g\le0$.\
The expert then chooses and tunes a solver.

Each problem takes weeks.\
Each change in the operation forces a rewrite.\
**The expert is the bottleneck.**
:::
::: col.accent Generative
A model is trained to emit a solution for each instance.\
==Solving an instance becomes one pass of the model.==

$$f_\theta:\; \mathcal{X} \to \mathcal{Y}$$

A trained model takes milliseconds per instance.\
**It can solve instances that no expert has seen.**
:::
:::

::: reveal
::: keypoint
The source deck names this direction ==“ChatGPT for Optimization”==.
:::
:::

::: note
The source deck's full phrase is "ChatGPT for Optimization: generative AI for optimisation". The expert does not scale: every new operation needs a new formulation, and there are few people who can write one.
:::

### Neural combinatorial optimisation — learn a solver, not a solution
::: figure nco-definition | 900
The solver $f_\theta: \mathcal{X}\to\mathcal{Y}$ trains on a ==distribution of instances== $x \sim g(\cdot)$.
It should generalise to $x'\sim g'(\cdot)$, and a changed distribution must be tested.
==Learning an NCO solver is therefore multi-task learning.==
:::

::: note
Because learning a solver is multi-task learning, the meta-learning of Case B returns here.
:::

### What NCO learns — four roles inside a solver

| role of the learned component | what it does | example |
|---|---|---|
| construct a solution | choose the next element until the solution is complete | add the next customer to a route |
| improve a solution | propose a change to an existing solution | exchange two route segments |
| assist mathematical programming | guide a component of an exact solver | suggest a branching variable |
| configure a solver | select settings for a problem instance | choose an algorithm or its parameters |

**Imitation learning** and **reinforcement learning** train these components.\
The training method is a separate choice from the solver role.

::: keypoint
First ask ==which decision the network makes inside the solver.==
A fast learned heuristic does not prove global optimality.
:::

::: note
Source deck pp. 69–75.
:::

### Two ways to train a learned solver — imitation and reinforcement
::: figure nco-rl-vs-il | 880
**Imitation learning** fits the solutions that a solver provides.
**Reinforcement learning** uses the reward or the objective as feedback.
Neither method wins in every setting.
:::

::: note
Sample efficiency, solution quality and generalisation depend on the training setup for both methods. The choice between them is Lecture 8 and Lecture 10 returning in a new domain.
:::

### A learned policy builds a tour one city at a time
{sub: Kool, van Hoof and Welling, "Attention, Learn to Solve Routing Problems!" · ICLR 2019}

::: paper
- Why it is here | It is the standard example of a learned solver that constructs a route.
- What it is | An attention model picks the next unvisited city and learns by policy gradient.
- Why it matters | It became the common baseline for learned routing solvers.
:::

::: figure routing-comparison | 760
Two valid tours visit the same four locations.
The distances are an illustration, not a benchmark from the paper.
:::

::: keypoint
The policy learns ==how to construct a tour==, and the objective still scores the result.
A fair test compares feasibility, length and compute time with a conventional solver.
:::

::: note
The attention model encodes the cities and is trained by REINFORCE, the policy gradient of Lecture 10. The policy selects the next unvisited city, masks the visited ones, and returns to the start after the last city. On the unit square the perimeter tour costs 4 and the crossing tour costs 2 + 2√2 ≈ 4.828. REINFORCE compares a sampled tour with a greedy-rollout baseline, and the cost difference adjusts the probability of the sampled tour. Paper: https://arxiv.org/abs/1803.08475.
:::

### A learned solver in three domains — vehicle routing
{sub: case 1 of 3 · in production}

::: video solver-routing | 870
The **pre-trained** solver generates several complete tours at once.
**Test-time search** improves each tour and reports its length.
The runs fill an **experience buffer**, and **post-training** re-learns the solver from it.
==The search operator is learned too==, so no heuristic is written by hand.
:::

::: note
The clip shows three tours with lengths 62, 64 and 61. Generation comes first, then test-time improvement search.
:::

### Robot fleet — the same solver assigns tasks and plans paths
{sub: case 2 of 3 · multi-agent path finding}

::: cols wide-l
::: col The same pipeline, new domain
::: video solver-robot | 620
:::
:::
::: col.accent SILAB, the professor's lab
::: video robot-mapf | 230
:::
Agents blue, tasks red.
:::
:::

::: small
Generation now emits a **task assignment**, and test-time search is a **path search**.
==A plan is valid only when the conflicts reach zero.==
The conflict count is a check on validity, not an objective.
:::

::: note
The clip's counter reads "iter 4 · conflicts: 12" as the search drives the conflicts down in parallel.
:::

### Chip design — the same solver places and routes on silicon
{sub: case 3 of 3 · NeurIPS 2023}

::: cols wide-l
::: col Generation, then collision-free wire routing
::: video solver-chip | 620
:::
:::
::: col.accent Meta-learned placement
::: figure chip-decap-method
:::
:::
:::

::: small
Placement is ==a family of tasks==, because the task changes with the higher-level design flow.
The solver must therefore adapt, and a fixed placement is not enough.
:::

### Delivery routing in production — shorter routes than OR-Tools
{sub: paid production deployments}

::: cols
::: col Package delivery · Gangnam
::: figure case-package-delivery
:::
Distance falls ==from 25.32 to 21.98 km== against Google OR-Tools.\
Delivery time falls ==from 18 to 14 min==.
:::
::: col.accent Food and pharmacy delivery
::: figure case-food-delivery
:::
The case has 200 couriers and about 25,000 pharmacies.\
Total distance falls ==from 873.5 to 695.1 km==.
:::
:::

::: note
In the food and pharmacy case the longest single route falls from 67.4 to 37.4 km.
:::

### Six deployments in the field — one solver behind each domain
::: cols c3
::: col Delivery routing
::: video field-routing | 285
:::
:::
::: col Vessel stowage
::: video field-stowage | 285
:::
:::
::: col Airport operations
::: video field-airport | 285
:::
:::
:::

::: cols c3
::: col Parking allocation
::: video field-parking | 285
:::
:::
::: col Logistics network
::: video field-network | 285
:::
:::
::: col Defense logistics
::: video field-defense | 285
:::
:::
:::

::: small
Each deployment runs the same combinatorial solver behind its own domain rules and operator screen.
==The solver is reused, and the interface to the operation is rebuilt.==
:::

::: note
These are operating systems in use, not demonstrations.
:::

### The target architecture — foundation model, solver, server, application
::: video.plain omelet-stack-flow | 760
One **foundation model** feeds a small set of **problem-class solvers**.
Each solver is wrapped into an Optimization Context Protocol server, or **OCP server**.
Field applications are assembled from these servers.
==Each layer makes the one before it reusable.==
:::

::: reveal
::: small
The platform around the servers deploys, connects, monitors and improves them.
:::
:::

::: note
The clip lights the paths in turn: one model, one solver, four different operations. The foundation model creates the capability, the OCP server makes it reusable, and the platform makes it operable: deploy, connect, monitor, govern, remember, improve.
:::

### A language model formulates the problem, and the solver decides
::: video.plain omelet-ocp-loop | 1080
The **Formulator** turns a request in words into an instance, its data and solver settings.
The **OCP server** solves the instance.
The **Analyzer** explains the answer in the engineer's language.
==Language models read, write and explain, and the solver decides.==
:::

::: note
This structure puts optimisation in a field engineer's hands. Nothing here asks a language model to optimise, and nothing asks the solver to understand English. The instance holds the problem data x_D and the solver configuration x_C.
:::

### An ontology turns a sentence into a formulation
::: widget opt-ontology
An ontology over ==objective, constraints, data and parameters== turns a sentence into a structured formulation.
It also exposes missing information and ambiguities.
One ontology per problem class serves every later run.
:::

### The OI Factory — three gated loops, and the shape of the class project
::: video.plain omelet-oi-factory | 850
Three gated loops cover the business context, the problem and the delivery.
Each loop turns until the next role can act on its output.
==The class project is one pass through this factory.==
:::

::: reveal
::: keypoint
A part is finished only when ==the next role can act on it.==
The problem definition is finished when another person or a model can rebuild a solver from it alone.
:::
:::

::: note
All three loops sit inside one outer loop that reopens when the operation reports back.
:::

### The class project — from industrial context to a tested prototype
{fill: top}

::: lede
The project carries an industrial decision from its context to a tested prototype.
Choose one core method and one baseline, and explain the evidence for the decision.
:::

::: table center
| part | what you hand in | the gate it must pass |
|---|---|---|
| **1 · Business context** | the decision as it is made today, and what a better one is worth | a reader can state the scope in one paragraph |
| **2 · Problem definition** | objective, variables, hard and soft constraints, and the data contract | feasibility checks, and the key performance indicator compared with the incumbent |
| **3 · Product and delivery** | the surface an operator would actually use | someone else can run it end to end |
:::

::: reveal
::: small
Every method of Lectures 1–12 is a candidate for part 2.
==A validated decision is the deliverable==, not the choice of method.
:::
:::

### Check — two views of sequential decisions
{q: 4}

::: quiz Why does this course compare dynamic programming with optimal control?
- They solve unrelated problems and share no mathematical tools
- One can use values, while the other is forbidden to use them
- Removing a model guarantees that a learned policy remains optimal
- =They provide complementary ways to reason about sequential decisions, which help explain value-based and policy-based learning
Both traditions use values, policies and Bellman reasoning. Lectures 7–10 organise the comparison as known-model methods first, then learning from experience. The columns are a teaching map, not disjoint historical categories.
:::

## Closing
{num: 07}

The course tells one story in chapters.\
Keep the cube in view for the rest of the term.

### Notation — the symbols of this lecture
{sub: the course's first symbols, with two names for state and action}
::: table center
| Symbol | Meaning | Symbol | Meaning |
|---|---|---|---|
| $x,\ u;\ x';\ c$ | heater error, command; next error; cost | $s,\ a;\ P(s'\mid s,a),\ R$ | MDP state, action; transition, reward |
| $f,\ g,\ h;\ x^{*}$ | cost, the two constraints; an optimum | $Q^{*},\ \gamma$ | optimal action value, discount |
| $\theta;\ p(\theta\mid\text{data});\ \hat f$ | parameter; posterior; surrogate | $x_t,\ u_t;\ f(x_t,u_t),\ \dot x_t$ | control state, input; dynamics |
| $q,\ D$ | order quantity, demand | $f_\theta:\mathcal X\to\mathcal Y;\ g(\cdot)$ | learned solver; instance distribution |
| $\mathbf x;\ \theta,\ U;\ P_i;\ N$ | layout; wind direction, speed; power; count | $\mathbf e_{ij};\ f_w,\ f_e$ | edge feature; wake weight, edge function |
| $d,\ r;\ \delta u;\ \alpha,\ \kappa,\ R_0$ | wake offsets; deficit; wake constants | $1/\sqrt n$ | rate at which data narrows a belief |
:::

::: note
The two lineages name the same objects differently: an MDP writes state and action s and a, and control writes x and u; Lecture 9 meets both. Clashes to say aloud: θ is an unknown parameter in the Bayes formula, the wind direction in Case A and the solver's parameters in f_θ. x is the heater error, the generic decision, the bold turbine positions, the control state x_t and an NCO instance x ~ g. f is the objective, the dynamics f(x_t, u_t) and, with a subscript, a learned function; g is a constraint and the instance distribution g(·). P is a transition probability and P_i a turbine power; R is the reward and R_0 a wake radius. D is the shop's demand here and the allowed domain in Lecture 1, where the turbine positions become l.
:::

### The course asks one question along three criteria, and two lineages answer it.
{layout: standout}

Keep the decision, the information and the evaluation rule explicit as the assumptions change.

### Lecture 1 begins with a known model.
{layout: standout}

Lecture 1 knows the objective and the constraints.\
Each chapter connects a previous skill to a new question, with a small calculation to try.
