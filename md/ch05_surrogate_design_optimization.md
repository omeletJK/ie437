---
ch: 5
title: Data-Driven Design Optimization — Surrogate-Based
subtitle: Deciding about designs no one has measured
tagline: "Offline, part 1 of 2: learn the objective from a fixed dataset, then decide what to trust"
blurb: >-
  Only a fixed dataset is given, and no new design can be tested. A surrogate fitted to the data
  and then optimised leads the optimiser into the region where the surrogate is confidently wrong.
  Three research streams answer that failure: conservatism, uncertainty, and knowledge of the system.
course: IE437 · Data-Driven Decision Making and Control
author: Jinkyoo Park
institute: KAIST
cube:
  stages: static
  model: data-driven
  agents: single agent
inherits: "`argmax f` with a GP, but the oracle removed (Lecture 4)"
handoff: what a surrogate can be trusted to say, and the validity problem it leaves (Lecture 6)
questions:
  - What breaks offline?
  - Conservatism?
  - Uncertainty?
  - System knowledge?
---

### Data-Driven Design Optimization — Surrogate-Based
{layout: title}

### Lecture 4 measured every design it chose, and this lecture can measure none
::: table center
|   | Lecture 4 · *Observe* | **Lecture 5 · *Trust*** | Lecture 6 · *Generate* |
|---|---|---|---|
| the question | which experiment to run next | ==what to believe about unmeasured designs== | how to produce valid, good designs |
| access to $f$ | one evaluation per round | none, only a fixed dataset | none, only a fixed dataset |
| uncertainty is | a reason to look | ==a reason to be careful== | a reason to stay on the data's manifold |
:::

::: keypoint
The goal is still a good real design.
No design can be checked before it is returned.
:::

### Every black-box method so far evaluates the real $f$ in its loop
{sub: the five online methods of the original lecture slides}

| method | what it does | what it costs |
|---|---|---|
| **Gradient ascent on a proxy** | fit $f_\theta$ to the data so far, step $x_{t+1} = x_t + \eta\nabla_x f_\theta(x_t)$, evaluate | one query per step |
| **Genetic algorithms** | population, selection of the best designs, crossover, mutation | one query per member of each generation |
| **CMA-ES** | sample a Gaussian, then refit its mean and covariance | one query per sample of each generation |
| **Bayesian optimisation** | an acquisition $a_t$ on Lecture 4's GP, then $x_{t+1} = \argmax_x a_t(x)$ | one query per round |
| **Policy gradient** | learn $\pi_\theta(x)$ by $\nabla_\theta\E_{x\sim\pi_\theta}[f(x)] = \E[\nabla_\theta\log\pi_\theta(x)\,f(x)]$ | one query per sample of each round |

::: reveal
::: keypoint
Each of the five methods is a loop, and each loop closes through ==an evaluation of the real $f$.==
:::
:::

::: note
Source alignment: Part 1 pp. 3–17, where the source spends fifteen slides on these online methods. Until 2026-12-08 this table was an appendix slide; it now opens the lecture, so that the next slide can delete the query from one of these loops. The source's p. 5 box, gradient ascent on a proxy with a query per step, is the naive offline method of Act 1 with the query put back.
:::

### Offline optimisation is Lecture 4's loop with the query deleted
::: cols
::: col Online, Lecture 4
::: algorithm Bayesian optimisation | input $\mathcal D_1$; output the best design
[for each] round $t=1,\dots,T$
  [fit] the GP on $\mathcal D_t$
  [choose] $x_{t+1}=\argmax_x a_t(x)$ // the acquisition uses $\sigma$
  ! [query] $y_{t+1}=\red{f(x_{t+1})}$ // a real measurement
  [add] $\mathcal D_{t+1}=\mathcal D_t\cup\{(x_{t+1},y_{t+1})\}$
:::
:::
::: col.accent Offline, this lecture
::: algorithm Naive offline optimisation | input $\mathcal D$; output $\hat x$
[fit] a model $f_\theta$ on $\mathcal D$ // once
! [choose] $\hat x=\red{\argmax_x f_\theta(x)}$ // no query follows
[return] $\hat x$
:::
:::
:::

::: reveal
::: small
Deleting the query deletes every correction.
Online, the loop queries an over-rated point, sees its true value, and the model corrects itself.
That is why Bayesian optimisation could afford to *seek* uncertainty.
Offline, the model is fitted once, and no measurement ever contradicts it.
:::
:::

::: note
Bayesian optimisation, gradient ascent on a proxy, a genetic algorithm, CMA-ES and a policy gradient all close their loop through the real objective; the last slide tabulated them. The offline box keeps the fit and the arg-max and loses the query line.
:::

### Learning route — four acts in two sessions

This lecture uses regression and gradient ascent from Lecture 1, and the GP posterior and UCB from Lecture 4.

| session | act | the question |
|---|---|---|
| **1 · Why it fails** | Act 1 · what breaks offline | What goes wrong when an optimiser climbs a fitted surrogate? |
| | Act 2 · conservatism | How can training stop the surrogate over-rating the designs the optimiser chases? |
| **2 · Other grounds for trust** | Act 3 · uncertainty | Can the surrogate say where it does not know, and can the decision use that? |
| | Act 4 · system knowledge | What can knowledge of the system say where the data say nothing? |

::: keypoint
Keep two things apart throughout the lecture.
One is how well a model **predicts**.
The other is how good a **decision** it makes when an optimiser is pointed at it.
:::

::: note
Session 1 deletes the evaluation, watches the optimiser exploit the surrogate, splits the decision loss into two errors, and works conservatism through COMs to the end. Session 2 estimates what the surrogate does not know and decides with it, then gives the surrogate structure or physics, and compares the three streams.
:::

## Act 1 — what breaks offline
{short: ACT 1, num: Session 1 · Act 1}

**Q1.** What goes wrong when we fit a model of $f$ to the data and then optimise the model?

### Offline model-based optimisation — find the best design using only the dataset
{q: 1}

::: qstrip
:::

$$\mathcal D=\{(x_i,y_i)\}_{i=1}^{N},\qquad y_i=f(x_i)+\epsilon_i$$

$$\text{find}\quad x^*=\argmax_{x\in\mathcal X_{\text{valid}}} f(x)\qquad\text{using \hl{only} }\mathcal D$$

::: reveal
Evaluating $f$ is expensive or impossible.\
A molecule must be synthesised, a protein expressed, a chip or an aircraft built.\
The method gets ==no additional interactions== with $f$.
:::

::: reveal
::: cols
::: col.accent 1 · Surrogate-based · *this lecture*
Approximate $f$ from $\mathcal D$, then optimise **over the surrogate**.\
The method is a *forward* model plus a *search*.
:::
::: col 2 · Generative-based · *Lecture 6*
Learn a representation or a distribution of **plausible designs**.\
Then search in it, condition it, or guide it toward better designs.
:::
:::
:::

::: note
Source alignment: Part 1 pp. 18–19; Part 2 pp. 3–4. The source figure is one deleted arrow: data flow into an offline optimiser, a design flows out to superconductors, DNA, proteins and robot bodies, and the return arrow from the design back to the data is struck through, labelled "no additional interactions".
:::

### Offline optimisation must beat the best design in the dataset
{sub: three ways to answer with the same data}

| rule | the design it returns | what it risks |
|---|---|---|
| **Best observed** | $\argmax_{x_i\in\mathcal D}\,y_i$ | nothing, and it can never improve |
| **Naive surrogate** | $\argmax_x f_\theta(x)$ | believing $f_\theta$ where no data checked it |
| **Reliable offline optimisation** | the maximiser of a score that accounts for out-of-distribution risk | ==this chapter== |

::: keypoint
Offline optimisation is worth doing only if it beats the best design in $\mathcal D$.
It must do so without testing the design it returns.
:::

### The naive method — fit a surrogate, then run gradient ascent on it
$$\textbf{Step 1.}\quad \theta^* = \argmin_\theta \frac1N\sum_{i=1}^N \big(f_\theta(x_i) - y_i\big)^2 \qquad\qquad \textbf{Step 2.}\quad \hat x = \argmax_x f_{\theta^*}(x)$$

Step 1 fits a neural network $f_\theta$ to $\mathcal D$, and $f_\theta$ is called the ==surrogate==, or proxy.\
Step 2 runs gradient ascent on $f_\theta$, starting from the best design in $\mathcal D$.\
Gradient ascent is possible because $f_\theta$ has a gradient we can compute.\
The real $f$ gives no gradient, and offline it gives no values either.

::: reveal
::: keypoint
Step 1 can pass every supervised-learning check.
The interaction fails, because Step 2 searches exactly where Step 1 was ==never checked==.
:::
:::

::: note
Source alignment: Part 1 p. 20.
:::

### Design-Bench — a fixed dataset per task, and an oracle that scores the result
{sub: Trabucco, Geng, Kumar & Levine · the 2021 task versions used by NEMO, COMs and RoMA}

::: paper
- Why it is here | Methods of offline model-based optimisation, or MBO, are compared on it.
- What it is | A Berkeley benchmark, published at ICML 2022.
- Why it matters | COMs, NEMO and RoMA report on it, and so do Lecture 6's generative methods.
:::

::: table center
| task | dimension | type | dataset size |
|---|---|---|---|
| Superconductor | 81 | continuous | 21,263 |
| GFP *(green fluorescent protein)* | 238 | categorical (20) | 5,000 |
| MoleculeActivity | ==1,024== | binary | 4,216 |
| HopperController | ==5,126== | continuous | 3,200 |
| AntMorphology | 60 | continuous | 25,009 |
| DKittyMorphology | 56 | continuous | 25,009 |
:::

::: small
An oracle scores the 128 *candidates* a method returns, and its scores are ==never fed back== to the method.
:::

::: note
HopperController has 3,200 designs in 5,126 dimensions: almost every direction the ascent can take was never checked against anything. The oracle is the physics simulator for the robot tasks and a model fitted to a larger held-out dataset for tasks such as Superconductor. The usual score, the best of the 128, is a benchmark number; deploying one design would still need a way to pick it without the oracle. Source alignment: Part 2 p. 23 (task table) and pp. 25 and 38 (128 candidates, 50th and 100th percentile). These are the 2021 versions of the tasks, the ones the COMs, NEMO and RoMA results use. The final benchmark (Trabucco, Geng, Kumar & Levine, ICML 2022, Table 1) revised them: Superconductor is 86-dimensional there, and GFP and MoleculeActivity were moved to its appendix as tasks not kept in the final suite. COMs, NEMO, RoMA and Lecture 6's methods all report on these tasks.
:::

### Two problems — values off the data, and the valid set
::: cols
::: col.red Problem 1 · values off the data
Every offline problem has this one.\
Away from the data, a small training loss controls nothing.\
The search must go there, because the goal is a design *better than anything in $\mathcal D$*.
:::
::: col.red Problem 2 · the valid set
This one arises only with a constraint.\
Real molecules fill a thin sliver of the input space.\
A design off that sliver is ==meaningless, not merely poor==.
:::
:::

::: reveal
::: table center
|   | **valid** | **invalid** |
|---|---|---|
| **near the data** | the data themselves | a molecule string with one character changed, when the valid set is thin |
| **far from the data** | the design we hope to find | where unchecked ascent ends |
:::
:::

::: reveal
::: small
A **known** constraint is Lecture 1's constrained optimisation.
An **implicit** constraint is known only through valid examples, so it must be learned.
This lecture attacks Problem 1, and Lecture 6 learns the valid set.
:::
:::

::: note
Source alignment: Part 1 pp. 21, 23, 25. The two problems are independent questions. The training data constrain the model only where they have support, and the failure of Problem 1 is built into the task. If every input is a legitimate design, Problem 2 does not exist; buildable layouts are a third example of a thin valid set. Judging a learned constraint off the data is Problem 1 again, for the constraint.
:::

### The two problems, drawn
::: widget two-failures
The left panel shows that ==every dashed continuation fits $\mathcal D$ equally well==.
The right panel shows a constraint: the valid designs form a thin curve, and ascent leaves it at once.
==A point next to the data can be off the curve, and a point far from it can be on it.==
:::

::: note
Source alignment: Part 1 p. 22 (the fan of extrapolations) and p. 24 (the valid manifold, redrawn as a thin curve). The left panel is Problem 1: the dataset does not determine f off the data. The right panel applies only when designs must satisfy a constraint. "Near the data" here means close in the input space, the sense a GP's σ or a trust region uses. Measured instead by the support of the data distribution, a point inside it is valid whenever the data are.
:::

### Gradient ascent on the surrogate returns a design worse than its start
::: widget surrogate-exploit {"seed":17}
A surrogate fits fifteen measured designs to an RMSE of $0.058$, and gradient ascent starts from the best of them.
The faint curve is the true $f$, and the optimiser never sees it.
Press → to walk the ascent to $t=5$, $12$ and $40$.
==The ascent ends at a design worth $-0.14$, where the surrogate promised $4.31$.==
:::

### The optimiser finds the surrogate's errors, as an adversarial attack does
::: figure adversarial-panda | 700
A gradient step of size $0.007$ turns 57.7 % "panda" into 99.3 % "gibbon".
{p}(Goodfellow, Shlens & Szegedy, ICLR 2015)
:::

Gradient ascent on $\hat f_\theta$ is the same computation, aimed at a regression model.\
It moves the input in the direction that raises the model's output fastest.\
Many of those directions lead to errors when the dimension is high and the data are few.

::: keypoint
The optimiser does not look for errors.
It looks for high predictions, and ==off the data, high predictions are often errors==.
:::

::: note
Source alignment: Part 2 p. 29. The perturbation was chosen by following the gradient of the classifier's loss with respect to the image.
:::

### A good fit can still make a bad decision
{sub: the signed decision bound}

Let $\hat x$ be the design the optimiser returns and $x^*$ the true optimum.\
Adding and subtracting $\hat f$ at both points splits the loss into three terms.

$$f(x^*)-f(\hat x)=\underbrace{\big[f(x^*)-\hat f(x^*)\big]}_{A}+\underbrace{\big[\hat f(x^*)-\hat f(\hat x)\big]}_{\le\,0\ \text{when }\hat x\text{ maximises }\hat f}+\underbrace{\big[\hat f(\hat x)-f(\hat x)\big]}_{B}\;\le\;A+B$$

::: cols
::: col A · at the true optimum
$A$ is the **under-rating** of the best design.\
A model too pessimistic about the right answer pays here.
:::
::: col.accent B · at the chosen design
$B$ is the **over-rating** of the chosen design.\
The optimiser's exploit pays here.
:::
:::

::: small
The middle term is the **optimiser gap**, and it is never positive when $\hat x$ maximises $\hat f$.
The inequality uses only that fact, so $A+B$ can sit well above the exact loss.
:::

::: reveal
::: keypoint
Validation error is an average over the data.
The decision depends on the error at two particular points.
==The optimiser chooses one of those points.==
:::
:::

::: note
A and B themselves can be negative.
:::

### On the same fit, the loss comes from $B$
::: widget surrogate-exploit {"mode":"bound","seed":17}
Press → to walk the split.
The surrogate is ==right about the true optimum==, with $A=-0.03$, and wrong about its chosen design, with $B=4.44$.
The exact split is $2.79=A+\text{gap}+B=-0.03-1.62+4.44$, and dropping the gap gives the bound $4.41$.
==$B$ is the only large positive term.==
:::

### The heater, offline — what the surrogate predicts and what the heater delivers
{sub: shared teaching example · predict before revealing}

::: widget offline-heater {"mode":"thread"}
Lecture 0's heater runs offline here, with two commands, one surrogate and no experiment.
:::

**Predict.** Which command does the surrogate's maximum pick, and is it the better one?

::: reveal
The surrogate picks $u=2$, the command it rates higher.
:::

::: note
The next press runs the heater and shows why u = 2 is the worse choice. Numbers behind the picture: hidden score $f(u)=-[(u-2)^2+u^2]$; predictions $\hat f(1)=-2.1$, $\hat f(2)=-1.0$; truth $f(1)=-2$, $f(2)=-4$. So $A=0.1$, gap $=-1.1$, $B=3$, and the loss $2=A+\text{gap}+B$.
:::

### Exercise — the largest error is no longer at the selected command
{sub: work independently · reveal only after deciding}

::: widget offline-heater {"mode":"try"}
The surrogate is now exact at $u=1$ and over-rates $u=2$ by less than before.
:::

Which command is chosen now, and does the remaining error at $u=2$ cost anything?

::: reveal
The surrogate picks $u=1$, and an error costs the decision only when it ==changes the choice==.
:::

::: note
The optimiser maximises the truth plus the error, not the error alone. The error at u = 2 remains, but it no longer changes the choice; the next press shows it. Numbers behind the picture: errors $0$ at $u=1$ and $+1$ at $u=2$, so predictions $-2$ and $-3$; the pick is $u=1$, and $A=B=0$.
:::

### A better optimiser does not fix the surrogate
::: lede
The two first repairs both treat the search as the problem.
:::

::: cols
::: col.red Search harder
A stronger optimiser finds a *higher* point of $\hat f$.\
That point is further from the data and more over-rated.\
==A stronger search makes $B$ larger.==
:::
::: col.red Search less
A search over measured designs only is capped at the best recorded score.\
A neighbourhood limit allows some improvement, but it excludes novel designs.\
==The trade is between evidence and novelty.==
:::
:::

::: reveal
::: keypoint
The fix must change what the surrogate may claim away from the data.
:::
:::

### Check — prediction quality versus decision quality
{q: 1}

::: quiz Surrogate $S_1$ has a lower validation error than surrogate $S_2$.<br>The design chosen by maximising $S_1$ is worse.<br>Is that a contradiction?
- Yes, because a lower validation error must give a better optimised design
- No, because $S_1$ must have been overfitted
- =No, because the decision depends on the error at the selected design, usually away from the data
- Yes, because the optimiser must have failed to converge
Validation error averages over designs like those in $\mathcal D$.
The decision loss is bounded by $A+B$, the errors at the true optimum and at the chosen design.
The optimiser picks that design *because* the prediction is high there.
The surrogate of the ascent demo had an RMSE of $0.058$ and $B=4.44$.
:::

### Three research streams — conservatism, uncertainty and system knowledge
{sub: the map for both sessions}

::: cols c3
::: col.accent Conservatism
A training penalty lowers $\hat f$ **where the optimiser goes**.

COMs · PRIME · RoMA\
*Session 1*
:::
::: col Uncertainty
Estimate **what $\hat f$ does not know**, and decide with $\mu-\kappa\sigma$.

Deep Ensembles · NEMO\
*Session 2*
:::
::: col System knowledge
**Structure or physics** gives the model a basis to extrapolate.

Functional graphical models\
Kennedy & O'Hagan\
*Session 2*
:::
:::

::: reveal
::: keypoint
All three streams try to shrink $B$, and each brings its own assumptions.
The streams are not rivals, and they can be combined.
:::
:::

::: note
The uncertainty rule μ − κσ is Lecture 4's UCB with the sign turned. Too much conservatism inflates A, as Session 1 will show. An uncertainty penalty is itself conservative, and a structured model can be trained conservatively, which is why the streams combine.
:::

### The papers of this lecture — why each is here
::: widget mbo-papers {"try":"Click any paper"}
Click any paper to see what it does, why we read it and how it connects.
Press → to add Session 2's papers.
:::

::: note
Most of these papers come from one research programme, Levine's group at Berkeley: CQL (2020), COMs and NEMO (2021), PRIME and Design-Bench (2022), LCOMs (2023), FGM (2024). Session 1's papers: adversarial examples (Goodfellow et al., ICLR 2015), the mechanism that COMs turns into training; Design-Bench (ICML 2022), the yardstick, used here in its 2021 task versions; COMs (ICML 2021), in depth; PRIME (ICLR 2022), conservatism in real chip design, built on COMs; RoMA (NeurIPS 2021), shape instead of level; CQL (NeurIPS 2020), the same conservatism for a policy, Lecture 12; LCOMs (ICLR 2023 workshop), a conservative surrogate in a learned space, the bridge to Lecture 6. Session 2's papers: Deep Ensembles (NeurIPS 2017), in depth, the σ behind μ − κσ; NEMO (ICLR 2021), uncertainty built for offline MBO; Ovadia et al. (NeurIPS 2019), calibration under shift; functional graphical models (AISTATS 2024), in depth, structure that beats the best design in the data; Kennedy & O'Hagan (JRSS-B 2001), a simulator with a GP as its error term; hPINN (SIAM J. Sci. Comput. 2021), the governing equations themselves. Until 2026-12-08 the same list stood as two reading-guide tables in an appendix, which was dissolved.
:::

## Act 2 — conservatism trains the surrogate against its own optimiser
{short: ACT 2, num: Session 1 · Act 2}

**Q2.** How can training stop the surrogate over-rating the designs the optimiser will chase?

### COMs — run the attacker during training to find the designs it would chase
{q: 2}
{sub: Conservative Objective Models · Trabucco, Kumar, Geng & Levine, ICML 2021}

::: qstrip
:::

::: paper
- Why it is here | It is Session 1's deep dive into ==conservatism==, the first of the three streams.
- What it is | A Berkeley paper that carries offline RL's conservatism over to a design surrogate.
- Why it matters | It is the standard conservative baseline on Design-Bench, and PRIME and LCOMs reuse its loss.
:::

COMs wants a surrogate that ==does not over-rate the designs an optimiser would chase==, so that $B$ stays small.\
COMs finds those designs by running the attack during training.

::: reveal
$$\E_{\rho_\theta}\big[f_\theta\big]=\frac1J\sum_{j=1}^{J} f_\theta\big(x_K^{(j)}\big),\qquad x_{t+1}^{(j)}=x_t^{(j)}+\eta\nabla_x f_\theta\big(x_t^{(j)}\big),\quad x_0^{(j)}\sim\mathcal D$$

$\rho_\theta$ is the set of points where $K$ ascent steps from the data **end up**.\
This act's demos keep every point the ascent passes, so their $\rho_\theta$ spreads along the path.

:::

::: reveal
::: flow | | 
- **Start from the data** | $x_0\sim \mathcal D$, a real design
- **Run the attacker** | a few steps of ascent on the *current* surrogate
- !**Collect where it ends up** | the end points form $\rho_\theta$, the tempting designs
:::
:::

::: note
The loss uses ρ_θ only through this average. f_θ changes at every training step, so ρ_θ is regenerated as training proceeds: an inner attacker chasing an outer defender, as in adversarial training for robustness. Source alignment: Part 2 pp. 26–29. The paper is from Levine's group at Berkeley, and the conservatism it carries over is that of offline RL, Lecture 12's CQL. The paper describes $\rho$ as "several steps of gradient ascent" from data points; its implementation uses a single step (Trabucco et al., 2021, §3.4). Written as a distribution, $\rho_\theta=\frac1M\sum_j\delta_{x_T^{(j)}}$ — a point mass $1/M$ at each end point — which is why its expectation is the plain average above. The toy widgets collect every point the 25-step ascent visits, not only the end points; with the paper's one step the two coincide.
:::

### COMs' loss, one term at a time — three fits on the same data
{sub: add a term to the loss and watch the surrogate move · the same fifteen points, α = 0.3}
{math: compact}

::: cols c3
::: col (i) fit the data
$$\tfrac12\,\E_{\mathcal D}\big[(f_\theta-y)^2\big]$$

::: widget conservative-coms {"mode":"term","term":1,"alpha":0.3,"seed":17}
The plain fit keeps climbing beyond the data.
:::
:::
::: col (ii) + push the attacker's designs down
::: reveal
$$\tfrac12\,\E_{\mathcal D}\big[(f_\theta-y)^2\big]+\hl{\alpha\,\E_{\rho_\theta}[f_\theta]}$$

::: widget conservative-coms {"mode":"term","term":2,"alpha":0.3,"seed":17}
The cheapest way to lower the attacker's scores is to lower everything.
The surface sinks below its own data by $\alpha$.
:::
:::
:::
::: col.accent (iii) + hold the data up
::: reveal
$$\tfrac12\,\E_{\mathcal D}\big[(f_\theta-y)^2\big]+\alpha\,\E_{\rho_\theta}[f_\theta]\;\hl{-\;\alpha\,\E_{\mathcal D}[f_\theta]}$$

::: widget conservative-coms {"mode":"term","term":3,"alpha":0.3,"seed":17}
A constant shift now moves both averages alike.
The push stays ==where the attacker went==.
:::
:::
:::
:::

::: note
Source alignment: Part 2 p. 30 ("Problem: underestimation. Solution: regularise by maximising function values under the data distribution"). The three panels are one widget in three instances, each trained for real on the same fifteen points at α = 0.3. Panel (ii): the first attempt's mean error on D is −0.30 — exactly −α: lowering the whole surface by c cuts the penalty by αc and costs the fit ½c², so the balance is c = α; 14 of the 15 points sit above it, by up to 0.81 at the right end of D, where the attacker's designs (the grey strip) crowd. Panel (iii): with the data term the mean error is 0.00 — a constant shift moves E_ρ[f] and E_D[f] alike, so sinking no longer pays; the full COMs curve is the first attempt lifted back by 0.30 inside D, so the attacker's paths, and any later search, are unchanged: only the level was wrong. If asked why that matters: without the data term the surrogate is biased low even on the designs we measured, and α would set the level as well as the relative push; with it α sets only the gap. The attacker never goes past x ≈ 5.8, and the far edge is still over-rated (1.98 for the first attempt, 2.31 for full COMs, against a true −0.14) — the point of "COMs needs both the conservative surrogate and the slow search". No search is drawn: Algorithm 2 comes two slides later.
:::

### The COMs loss — fit, push the attacker's designs down, hold the data up
$$L(\theta) = \underbrace{\tfrac12\,\E_{(x,y)\sim \mathcal D}\big[(f_\theta(x)-y)^2\big]}_{\text{(i) fit the data}} \;+\; \alpha\Big(\underbrace{\E_{x\sim\rho_\theta}[f_\theta(x)]}_{\hl{\text{(ii) push the attacker's designs down}}} \;-\; \underbrace{\E_{x\sim \mathcal D}[f_\theta(x)]}_{\hl{\text{(iii) hold the data up}}}\Big)$$

::: cols wide-r
::: col
- **(i)** Ordinary regression fits the measured designs.
- **(ii)** The push-down prevents over-estimation out of distribution.
- **(iii)** The hold-up prevents under-estimation in distribution.
:::
::: col
::: figure coms-three-terms | 440
The original lecture slides draw the same sum.
Real designs are fitted and pushed up.
Adversarial designs are pushed down.
:::
:::
:::

### COMs as an algorithm — train against an attacker, then search slowly
{math: compact}

::: cols
::: col Algorithm 1 · train
::: algorithm Train the conservative surrogate | input $\mathcal D$, $\alpha$; output $\hat f_{\theta^*}$
[initialise] the surrogate $f_\theta$
[repeat]
  [sample] $(x_0,y)\sim\mathcal D$
  [attack] $x_K\leftarrow K$ ascent steps on $f_\theta$
  [collect] $\rho\leftarrow$ the end points $x_K$
  [loss] $L\leftarrow\tfrac12\E_{\mathcal D}(f_\theta-y)^2\red{+\alpha\E_\rho f_\theta-\alpha\E_{\mathcal D}f_\theta}$ // the penalty in red
  ! [learn] $\theta\leftarrow\theta-\lambda\nabla_\theta L$
:::
:::
::: col.accent Algorithm 2 · search
::: algorithm Search the surrogate slowly | input $\hat f_{\theta^*}$, $\eta$, $T$; output $\hat x$
[start] $x_0\leftarrow\argmax_{(x,y)\in\mathcal D}y$ // the best design we own
[for each] step $t=0,\dots,T-1$ // $T=450$ in the paper
  ! [move] $x_{t+1}\leftarrow x_t+\eta\nabla_x\red{L_{\text{opt}}}(x_t)$ // next slide
[return] $\hat x\leftarrow x_T$
:::
:::
:::

::: reveal
::: keypoint
Training flattens the surrogate on a distribution of challenging designs near the data.
The final search is slow and short, so ==within its budget it stays close to where conservatism was learned==.
:::
:::

::: note
Source alignment: Part 2 p. 35 (Algorithms 1 and 2). Left, learn: ordinary regression on D plus the penalty of the last two slides; the attacker is re-run on the current f_θ every round, so the surrogate is flattened exactly where it was tempting, and one model comes out. Right, search: start from the best design we own and take T small steps uphill, not on f̂ itself but on L_opt, a trust-region copy of it that distrusts what the surrogate promises one step further on. The toy in the next widgets: the attacker takes K = 25 plain ascent steps from every data point; the search is Algorithm 2 with β = 0.9 and T = 450. With the paper's one-step attacker this 1-D toy is too local to protect anything.
:::

### Algorithm 2 climbs a trust-region objective, not the surrogate itself
{sub: Lecture 1's trust region, applied to one look-ahead step}
{math: compact}

$$L_{\text{opt}}(x)=\underbrace{\hat f_{\theta^*}(x)}_{\text{what the surrogate says here}}\;-\;\beta\,\underbrace{\hat f_{\theta^*}\big(x+\eta\,\nabla_x\hat f_{\theta^*}(x)\big)}_{\text{what it promises one trial step up}}\,,\qquad \beta=0.9$$

::: widget lookahead-brake
:::

::: small
To first order in $\eta$, $L_{\text{opt}}\approx(1-\beta)\,\hat f-\beta\eta\lVert\nabla\hat f\rVert^2$.
The search climbs a tenth of $\hat f$ and pays a penalty on steepness.
The $T=450$ steps are a budget, not convergence.
:::

::: note
Trabucco et al. (2021), Eq. 4 and §3.4: β = 0.9, T = 450; the paper also reports that using the trust-region procedure to build ρ performs similarly. The idea is Lecture 1's trust region: do not trust the model further than one step. On flat ground the trial step promises about what the surrogate says, so nine tenths of the same number is subtracted and a tenth is left: the search climbs at a tenth of the pace. On a steep slope the promise is larger by about η‖∇f̂‖², and nine tenths of that is subtracted too, so L_opt falls where f̂ is steep — the edge beyond the data, where a plain fit extrapolates, is downhill for the search. In the toy of the next widgets η = 0.34 and the conservative surrogate's slope beyond the data is about 0.07, so the trust region acts mostly through the pace: 450 steps travel about 1.1 units.
:::

### The weight $\alpha$ trades $B$ against $A$
::: widget conservative-coms {"seed":17,"try":"Drag α","tryAt":"bar"}
At $\hat x$, the dot is what the surrogate **promised** and the ring is what $\hat x$ is **really worth**.
The search always takes ==the same 450 slow steps== from □, and only the penalty $\alpha$ changes.
A small $\alpha$ lets the search run to the edge, where $B$ is large.
A large $\alpha$ stops it short of $x^*$, where $A$ is large.
:::

::: note
Numbers on the dial: $B$ falls from $4.44$ at $\alpha=0$ to below zero by $\alpha=0.15$; $A$ rises to $1.41$ at $\alpha=1.3$; the loss is $2.79$, $0.33$ at $0.15$, $0.03$ or less from $0.3$ to $0.9$, and $0.70$ at $1.3$. At $\alpha=0$ the trust-region search passes the optimum (worth $2.66$) near step 50 and reaches the edge by step 450 — the same end point as plain ascent. Why the search stops: the trust-region gradient is about $0.1\times\hat f'$, so on the conservative surrogate (slope about $0.07$ beyond the data, against $0.41$ for the plain fit) each step moves about $0.0024$ and 450 steps travel about $1.1$. Run longer at $\alpha=0.3$: $x=7.41$ after 900 steps (worth $1.90$), $9.78$ after 1,800, the edge by 4,500. Only $\alpha=1.3$ stops at a real peak of the surrogate ($x=4.43$). The attacker's farthest point at $\alpha=0.3$ is $x=5.84$, so $\hat x=6.32$ is just outside $\rho$.

The exact three-term split $f(x^*)-f(\hat x)=A+\text{gap}+B$ always holds. Dropping the gap to get the bound $A+B$ is valid only when the gap is non-positive — when the search ends at a point the surrogate rates at least as high as $x^*$. A local search need not, which is why the dial shows $A$, $B$ and the loss but not the bound. The picture is the same as Act 1's.
:::

### On HopperController, COMs stays high where naive ascent falls
{sub: COMs against naive gradient ascent · HopperController, 5,126 dimensions}

::: cols wide-l
::: col
::: figure coms-vs-ascent | 400
The source plots the return after each ascent step.
The paper's Fig. 3 runs to 450 steps with the same shape.
:::
:::
::: col
**Naive ascent** improves for about seven steps.\
Then it falls as it leaves the data.\
**COMs** climbs slowly and stays high.

::: keypoint
The penalty does not make the search smarter.
It stops ==rewarding later steps for leaving the data==.
:::
:::
:::

::: note
Source alignment: Part 2 p. 38. Naive ascent peaks near 2,800 after about seven steps in this figure. COMs behaves as in the toy: a flattened surrogate and a slow search keep the design near the data for that budget. The paper reports the same comparison for the evaluation budget (p. 40): COMs reaches about 2,400 within 25 candidates, naive ascent needs all 128 to reach about 2,100.
:::

### COMs needs both the conservative surrogate and the slow search
{sub: conservatism is learned only where the attacker went}
::: widget conservative-coms {"mode":"optimiser","alpha":0.3,"seed":17}
At $\alpha=0.3$, the slow search ends next to the true best after 450 steps, still rising.
Press → to run plain ascent on the same surrogate, which reaches the far edge, where ==nothing pushed it down==.
Press → again to run the slow search on the steep plain fit.
:::

::: note
The 2 × 2 of model and search, 450 steps from the best design in $D$: plain fit + plain ascent → $x=10$, worth $-0.14$; plain fit + trust region → $x=10$, $-0.14$ (it passes $2.66$ near step 50); conservative fit + plain ascent → $x=10$, $-0.14$, where the surrogate still promises $2.31$ (it passes $2.65$ near step 40); conservative fit + trust region → $x=6.32$, $2.62$. In this toy neither half works alone — and the slow search is still rising when its steps run out: run far longer, it reaches the edge too. So the final search must not go far from where the attacker went.
:::

::: keypoint
==COMs pairs a surrogate flattened where the attacker went with a short, slow search on it.==
:::

### Conservatism lowers the average under the attacker, not every design
::: widget coms-tabular
Grey bars show how often the data visit each design, and red bars show how often the attacker does.
Press → to apply $\hat f=y-\alpha(\rho/d-1)$.
:::

::: reveal
::: keypoint
The surrogate ==sits below the truth on average over the attacker's designs==, and it is unbiased over the data.
A single design can sit above the truth, and the best design can be pulled down, which costs $A$.
:::
:::

::: note
Numbers behind the picture (α = 0.5): d = (0.5, 0.3, 0.2), ρ = (0.1, 0.3, 0.6), y = (1, 2, 3), so f̂ = (1.4, 2.0, 2.0); E_ρ[f̂ − y] = −0.56 ≤ 0, E_d[f̂ − y] = 0. The penalty pushes a design down in proportion to ρ(x), holds it up in proportion to d(x), and the fit term resists in proportion to d(x); the next slide derives the balance. Proposition 1 (Trabucco et al., 2021) is the network version of the same statement: with α large enough, the surrogate's average over the optimiser's own outputs is at most the truth's, under Lipschitz and kernel-style assumptions.
:::

### The tabular COMs solution — where $\hat f=y-\alpha(\rho/d-1)$ comes from
{sub: one free value per design, for intuition}
{math: compact}

::: lede
Take a finite set of designs, one free value $\hat f(x)$ for each, data frequencies $d(x)$ and attacker frequencies $\rho(x)$.
:::

$$\begin{aligned}
L&=\tfrac12\sum_x d(x)\big(\hat f(x)-y(x)\big)^2+\alpha\Big(\sum_x\rho(x)\hat f(x)-\sum_x d(x)\hat f(x)\Big) &&\red{\scriptstyle\text{the COMs loss, a sum of one term per design}}\\
\step{1}{0}&\step{1}{=d(x)\big(\hat f(x)-y(x)\big)+\alpha\big(\rho(x)-d(x)\big)} &&\step{1}{\red{\scriptstyle\partial L/\partial\hat f(x)=0,\ \text{each design on its own}}}\\
\step{2}{\hat f(x)}&\step{2}{=y(x)-\alpha\Big(\frac{\rho(x)}{d(x)}-1\Big)} &&\step{2}{\red{\scriptstyle\text{solved for }\hat f(x)}}\\
\step{3}{\E_\rho\big[\hat f-y\big]}&\step{3}{=-\alpha\Big(\sum_x\frac{\rho(x)^2}{d(x)}-1\Big)=-\alpha\sum_x\frac{\big(\rho(x)-d(x)\big)^2}{d(x)}\;\le\;0} &&\step{3}{\red{\scriptstyle\text{averaged under the attacker, with }\sum_x\rho=\sum_x d=1}}\\
\step{4}{\E_d\big[\hat f-y\big]}&\step{4}{=0} &&\step{4}{\red{\scriptstyle\text{averaged under the data}}}
\end{aligned}$$

::: reveal
::: keypoint
The surrogate is ==a lower bound on average under the attacker==, and it is unbiased under the data.
The bound holds neither design by design nor outside the data, where $d(x)=0$.
:::
:::

::: note
Assumed: ρ and d are distributions on the same finite set, ρ(x) > 0 only where d(x) > 0, y(x) is the mean measured value at x, and ρ is held fixed. The loss is a sum over designs, so each f̂(x) is solved on its own. Where the attacker visits less often than the data, f̂ is pushed above y. If the attacker reaches a design with d(x) = 0 — genuinely out of distribution — the tabular loss has no minimum there at all: this explains the mechanism inside the data; it does not show that OOD is solved. Until 2026-12-08 this derivation was an appendix slide; it now follows the picture it explains, one line per press. A one-design worked gradient (y = 4, u = 3.5, an adversarial prediction v = 8, α = 0.2: ∂L/∂u = −0.7 raises the measured prediction, ∂L/∂v = 0.2 lowers the adversarial one) was in the same appendix and was deleted; in a network the two updates share parameters, so each moves the other's prediction too.
:::

### A budget $\tau$ replaces the weight $\alpha$
{sub: τ states the conservatism in the objective's own units}

$$\theta^* = \argmin_\theta \tfrac12\E_{\mathcal D}\big[(f_\theta(x)-y)^2\big] \quad\text{s.t.}\quad \E_{x\sim\rho_\theta}[f_\theta(x)] - \E_{x\sim \mathcal D}[f_\theta(x)] \;\le\; \hl{\tau}$$

::: cols wide-l
::: col
::: figure coms-tau | 400
HopperController with five budgets.
{p}(Trabucco et al., 2021)
:::
:::
::: col
The right value of $\alpha$ depends on the scale of $y$.\
$\tau$ is a **budget** on how far the surrogate may rate the attacker's designs above the data.\
It bounds a gap between two of the surrogate's *own* averages, not its error.\
The paper uses $\tau=0.05$ on every task, and $\alpha$ becomes the Lagrange multiplier.
:::
:::

::: reveal
::: small
The course turns a penalty into a constraint with a budget more than once.
Lecture 1's trust region and Lecture 10's bound on the policy step do the same.
:::
:::

::: note
Source alignment: Part 2 pp. 36 (the constraint form) and 39 (the τ ablation). The budget does not bound the surrogate's error, which is never observed offline. The paper normalises the objective first, then uses τ = 0.05 on every task. In the figure, τ = 0.1 barely moves for forty steps, conservative enough to stay home; τ = 1 and τ = 2 climb fastest. Neither end is free.
:::

### CQL applies the same conservatism to a Q-function in Lecture 12
{sub: an analogy that Lecture 12 takes up}

::: cols
::: col.accent COMs · a conservative *objective*
$$\begin{aligned}
\theta^*=\argmin_\theta\;\Big\{&\tfrac12\E_{\mathcal D}[(f_\theta(x)-y)^2]\\
&+\alpha\big(\E_\rho[f_\theta]-\E_{\mathcal D}[f_\theta]\big)\Big\}.
\end{aligned}$$

An optimiser exploits $f_\theta$ at ==designs outside the data==.
:::
::: col.accent CQL · a conservative *value*
$$\begin{aligned}
Q^*=\argmin_Q\;\Big\{&\tfrac12\E_{\mathcal D}[(Q-\mathcal B^\pi\hat Q)^2]\\
&+\alpha\,\E_{s\sim \mathcal D}\Big[\log\textstyle\sum_a e^{Q(s,a)}\\
&\qquad-\E_{a\sim\hat\pi_\beta(\cdot\mid s)}[Q(s,a)]\Big]\Big\}.
\end{aligned}$$

A policy exploits $Q$ at ==actions outside the data==.\
$Q(s,a)$ scores action $a$ in state $s$, $\mathcal B^\pi$ is the one-step Bellman target, and $\hat\pi_\beta$ is the policy that logged the data.
:::
:::

::: reveal
::: keypoint
Both objectives fit the data, push down what the optimiser would chase, and hold up what the data contain.
The targets, the optimisers and the guarantees differ.
:::
:::

::: note
Source alignment: Part 2 p. 33, where the source deck draws this comparison itself. The problem and the shape of the objective are shared.
:::

### Check — what conservatism costs
{q: 2}

::: quiz In COMs, $\alpha$ is raised far past its useful range.<br>Which term of the decision bound grows, and why?
- $B$, because the surrogate becomes optimistic everywhere
- The training error on $\mathcal D$, because term (iii) stops holding the data up
- Neither, because more conservatism is always safer
- =$A$, because the surrogate under-rates the good designs the attacker visits
Conservatism ==trades $B$ for $A$==.
Too little conservatism lets the optimiser exploit the error.
Too much pushes down the good designs the attacker visits, so the search stops short of them.
In the toy, $\alpha=1.3$ gives $A=1.41$ and a design worse than the best in $\mathcal D$.
A budget $\tau$ makes the trade visible, but it does not remove it.
:::

### PRIME — a conservative surrogate for hardware design
{sub: Kumar, Yazdanbakhsh, Hashemi, Swersky & Levine · ICLR 2022}

::: paper
- Why it is here | It takes COMs' idea off the benchmark and designs real hardware with it.
- What it is | A Google Research and Berkeley paper that designs accelerators from a log of simulations.
- Why it matters | It used only the log, and it matched simulator-driven search on two tasks and beat it on two.
:::

$$\theta^*=\argmin_\theta\;\E_{\mathcal D}\big[(f_\theta(x)-y)^2\big]-\alpha\,\E_{x^-\sim\mathrm{Opt}(f_\theta)}\big[f_\theta(x^-)\big]-\gamma\,\E_{x'\sim\mathcal D_{\text{infeasible}}}\big[f_\theta(x')\big]$$

::: cols wide-r
::: col
$f$ is a **latency** here, and it is minimised.\
Conservatism pushes it *up* at the designs $\mathrm{Opt}(f_\theta)$ that the optimiser returns.\
It also pushes it up at **infeasible** logged designs.\
The loss has no hold-up term.
:::
::: col
::: figure prime-latency | 400
The bars show the best latency found, and lower is better.
{p}(Kumar et al., 2022)
:::
:::
:::

::: note
Source alignment: Part 2 pp. 54–55. The source writes PRIME's loss without COMs' data term; it is reproduced as written. Training over many target applications lets one model serve unseen ones.
:::

### RoMA — smooth the surrogate at each candidate the search visits
{sub: Yu, Ahn, Song & Shin · NeurIPS 2021}
{math: compact}

::: paper
- Why it is here | It stops over-estimates by changing the surrogate's ==shape==, not its level.
- What it is | A KAIST paper that trains a smooth network and re-smooths it at each candidate.
- Why it matters | It shares COMs' year and benchmark, so the two ideas can be compared directly.
:::

::: cols wide-l
::: col
::: figure roma-smoothness | 440
The jagged surrogate's tallest spike is a ==wrong solution==.
The smooth surrogate peaks on the truth.
{p}(Yu et al., 2021, Fig. 2)
:::
:::
::: col
RoMA assumes that over-estimates come from a network that is **not smooth**.\
It ==trains the surrogate smooth== on the data.\
Then it ==re-smooths it at each candidate== before every ascent step.
:::
:::

::: keypoint
COMs ==lowers the scores== that the optimiser would reach.
RoMA ==removes the slopes== that would carry the optimiser there.
:::

::: note
Source alignment: Part 2 pp. 41–49. The paper is from Shin's group at KAIST. A network that is not smooth has spurious spikes between and beyond the data, so RoMA changes the surrogate's shape, not its level, in two stages. RoMA is adjacent to COMs, not the same idea. The picture is the paper's Figure 2; the objectives are on the next slide.
:::

### RoMA's two stages — train the surrogate smooth, then re-smooth it at each step
{sub: Yu, Ahn, Song & Shin · NeurIPS 2021}
{math: compact}

::: figure roma-pipeline | 560
Stage 1 smooths the model only where the data are.
Stage 2 re-adapts the yellow model at every candidate $x^{(t)}$.
{p}(Yu et al., 2021, Fig. 1)
:::

::: cols
::: col Stage 1 · train it smooth
$$L(\theta) = \max_{\tilde\theta\in \Theta_\epsilon(\theta)}\ \E_{(x,y)\sim D,\ \delta\sim\mathcal N(0,\sigma)}\Big[\big(f(x+\delta;\tilde\theta)-y\big)^2\Big]$$

The loss adds input noise $\delta$ and moves the weights to the worst point of $\Theta_\epsilon(\theta)$.\
$\Theta_\epsilon(\theta)$ lets each layer move by a fraction $\epsilon$ of its norm.
:::
::: col.accent Stage 2 · re-smooth at each step
$$\begin{aligned}
\theta_t=\argmin_{\tilde\theta\in \Theta_\epsilon(\theta)}\;\Big\{&\lVert\nabla_x f(x^{(t)};\tilde\theta)\rVert_2\\
&+\alpha\big[f(x^{(t)};\tilde\theta)-f(x^{(t)};\theta_{t-1})\big]^2\Big\}
\end{aligned}$$

The model is flattened at the current candidate, and its prediction there moves little.
:::
:::

::: note
$\Theta_\epsilon(\theta)=\{\tilde\theta:\lVert\theta_l-\tilde\theta_l\rVert_F\le\epsilon\lVert\theta_l\rVert_F\ \forall l\}$: each layer's weights may move by a fraction ε of their norm. Stage 1 is the double-perturbation loss of Adversarial Weight Perturbation (NeurIPS 2020), with input noise; the inner maximisation runs by projected gradient ascent. Stage 1 smooths only where the data are, which is why Stage 2 re-adapts at every candidate before the solution update. Until 2026-12-08 this was an appendix slide.
:::

### Session 1 — what conservatism fixed, and what it left
{kicker: SESSION 1}

::: cols
::: col.accent Mitigated
Conservatism shrinks $B$, the optimiser's exploit, on the designs the training attacker visits.\
A weight $\alpha$ or a budget $\tau$ sets how hard it pushes.\
A short, slow search keeps the design near those designs.
:::
::: col.red Left
- The protection holds only in **the region its attacker explored** and within **the search's budget**.
- Too much conservatism inflates **$A$**.
- It never says **how much the model knows**.
:::
:::

::: keypoint
Session 2 asks two questions that COMs cannot answer.
The first is **which predictions are uncertain**.
The second is whether **knowledge of the system** can make the model trustworthy.
:::

::: note
COMs controls the optimiser's optimism. Because it never says how much the model knows, it cannot tell a gap in the data from a region that is truly poor.
:::

## Act 3 — uncertainty tells the decision what the model does not know
{short: ACT 3, num: Session 2 · Act 3}

**Q3.** Can the surrogate say *where* it does not know, and can the decision use that?

### Session 2 — conservatism cannot say how much the model knows
{q: 3}

::: qstrip
:::

::: cols
::: col.accent What conservatism did
It lowered the scores the optimiser would reach on the designs its attacker visited.\
$B$ shrank, and a slow search kept the final design there.
:::
::: col.red What it could not tell us
It could not measure **how much the model knows**.\
A penalty gives a gap in the data and a truly poor region the same low rating.
:::
:::

::: keypoint
Session 2 gives two answers.
**Uncertainty** estimates what the surrogate does not know, and the decision uses it.
**System knowledge** gives the surrogate a basis for extrapolation that the data lack.
:::

### The papers of Session 2
::: widget mbo-papers {"start":1,"try":"Click any paper"}
Today's papers are in the two right-hand columns.
Click a paper to see what it does, why we read it and how it connects.
:::

### Uncertainty offline — $\mu-\kappa\sigma$ replaces Lecture 4's $\mu+\kappa\sigma$
::: cols
::: col Online, Lecture 4
$$x_{t+1}=\argmax_x\;\mu(x)+\kappa\,\sigma(x)$$

**Optimism** goes where the band is wide.\
The next measurement there corrects a wrong model.
:::
::: col.accent Offline, this lecture
$$\hat x=\argmax_x\;\mu(x)-\kappa\,\sigma(x)$$

**Pessimism** stays where the band is narrow.\
No measurement corrects a wrong guess here.\
A wide band is a risk.
:::
:::

::: keypoint
Both rules use the same two numbers, $\mu$ and $\sigma$.
The difference is whether the loop closes, so that looking can still **reduce** the uncertainty.
:::

::: note
Online, the measurement at a wide band collapses the band; offline, a wide band is a risk, not an opportunity.
:::

### On one model, optimism runs to the edge and pessimism stays at the data
::: widget lcb-flip {"kappa":2,"try":"Drag κ","tryAt":"bar"}
The model's mean extrapolates optimistically, as Session 1's surrogate did.
Its $\sigma$ grows honestly away from the data.
Optimism walks to the far edge, where the band is widest.
Pessimism with $\kappa$ about 2 stays at the data.
:::

### Deep Ensembles — $\sigma$ from the disagreement of several networks
{sub: Lakshminarayanan, Pritzel & Blundell · NeurIPS 2017}

::: paper
- Why it is here | The uncertainty stream needs $\sigma$ from a neural network, and this is the simplest way.
- What it is | A DeepMind paper that trains several networks from different starts and reads their disagreement.
- Why it matters | It is the standard baseline for uncertainty and the most robust under shift.
:::

A GP gives $\sigma$ in closed form, and a neural network does not.\
An ensemble of $M$ networks gives a mean and a spread.

$$\mu(x)=\frac1M\sum_{m=1}^M\hat f_m(x),\qquad \sigma^2_{\text{ens}}(x)=\frac1M\sum_{m=1}^M\big(\hat f_m(x)-\mu(x)\big)^2$$

::: cols
::: col The assumption
Members trained from different starts or resamples agree where the data pin the function down.\
They **disagree** where the data do not.
:::
::: col.accent The offline rule
The ensemble's $\mu$ and $\sigma$ go into $\mu-\kappa\sigma$.\
The rule then avoids the designs the members disagree on.
:::
:::

::: note
Members may also be trained on resampled data. The paper also has each member predict its own noise variance and adds it to $\sigma^2$; the disagreement term above is the part that grows away from the data.
:::

### On the toy, the ensemble's spread stays too small off the data
::: widget ensemble-alarm {"seed":17,"kappa":2,"try":"Drag κ","tryAt":"bar"}
Ten members are each fitted to a resample of the same fifteen points.
Their spread at the far edge is only $0.24$, while their mean is wrong by $4.4$.
The rule $\mu-\kappa\sigma$ still walks to $x=10$, and only $\kappa\approx10$ would stop it.
The members share an architecture and resamples of the same data, so they ==extrapolate wrongly together==.
:::

### NEMO — uncertainty as how far one extra point can move the model
{sub: Fu & Levine · ICLR 2021}

::: paper
- Why it is here | It builds an uncertainty for offline MBO from how far one extra point moves the model.
- What it is | A Berkeley paper that estimates uncertainty by normalised maximum likelihood, NML.
- Why it matters | Its uncertainty widens where an offline search goes, at the cost of $K$ models.
:::

::: figure nemo-cnml | 400
NML refits once for each pretended label.
{p}(Fu & Levine, 2021)
:::

$$p_{\text{NML}}(y\mid x)=\frac{\overbrace{p\big(y\mid x;\hat\theta_{\mathcal D\cup(x,y)}\big)}^{\text{the likelihood of }y\text{ after a refit with }(x,y)\text{ added}}}{\underbrace{\textstyle\int p\big(y'\mid x;\hat\theta_{\mathcal D\cup(x,y')}\big)\,dy'}_{\text{the same score summed over every label, so the scores sum to one}}}$$

::: keypoint
Far from the data, ==one extra point can move the model to any answer==, so the distribution is flat.
Inside the data, the neighbours hold the model, so only labels near the trend score well.
:::

::: note
$\hat\theta_{\mathcal D\cup(x,y)}$ is the model refit on the data plus one pretend point $(x,y)$ — a different refit for every label. A flat distribution says "I don't know"; inside the data the distribution is narrow. Source alignment: Part 2 pp. 15–16. NEMO is from Levine's group at Berkeley. Computing it exactly would mean refitting for every label; NEMO quantises $y$ into $K$ bins and keeps $K$ models that it updates *while* it optimises $x$ (Part 2 pp. 17–20; two slides on).
:::

### The NML formula, one label at a time
::: widget nml-explain {"x":8.5,"try":"Drag x into the data","tryAt":"bar"}
Press → four times to pretend and refit, score each label, normalise, and decide.
Drag the design $x$ into the data and back out at any step.
:::

::: keypoint
NEMO climbs $x$ on the mean $\E_{p_{\text{NML}}}[y\mid x]$.
The labels lie in a fixed range, so a flat distribution's mean sits mid-range and ==optimistic extrapolation stops paying==.
:::

::: note
The same fifteen points. Each press: pretend and refit, score each label (the numerator), normalise (the denominator), decide; the climb stays near the data. The model class here is kernel ridge regression — the GP mean of Lecture 4 (linear trend plus RBF, noise sd 0.1); refitting with one extra point $(x,y)$ moves the prediction at $x$ by the share $s^2(x)/(s^2(x)+0.1^2)$ of the way to $y$. Numbers: at $x=3$ one new point moves the model 26% of the way, and the NML spread is 0.14 with mean 1.45 (the model's own prediction); at $x=8.5$ it moves it 99%, the NML is flat over the labels $[-0.5,3.5]$ (spread 1.17) and its mean is 1.53, where the model says 3.50. The NML mean peaks at $x=5.52$ (worth 2.56; best in $\mathcal D$ 2.43); the model's own mean peaks at the edge, $x=10$ (worth $-0.14$). The pull to mid-range comes from the bounded label set, as in NEMO's quantised labels.
:::

### NEMO as an algorithm — $K$ label bins and $K$ models, updated during the search
{math: compact}

::: lede
The exact denominator needs one refit for every label, which no deep network can afford.
NEMO quantises the labels into $K$ bins and keeps one model per bin.
:::

::: algorithm NEMO | input $\mathcal D$, $K$ label bins $\lfloor y_k\rfloor$, step sizes $\alpha_\theta,\alpha_x$, $T$ steps; output a design $x_{T+1}$
[initialise] $K$ models $\theta^1,\dots,\theta^K$ fitted to $\mathcal D$, and a start $x_1$
[for each] step $t=1,\dots,T$
  [for each] bin $k=1,\dots,K$
    [refit] $\theta^k\leftarrow\theta^k+\alpha_\theta\nabla_\theta\log p\big(\mathcal D\cup(x_t,\lfloor y_k\rfloor);\theta^k\big)$ // one step, not a retrain
  [normalise] $\hat p_{\text{NML}}(y_k\mid x_t)\leftarrow p(\lfloor y_k\rfloor\mid x_t;\theta^k)\,/\,\sum_j p(\lfloor y_j\rfloor\mid x_t;\theta^j)$
  ! [move] $x_{t+1}\leftarrow x_t+\alpha_x\nabla_x\,\red{\E_{y\sim\hat p_{\text{NML}}(\cdot\mid x_t)}[y]}$
---
quantised labels give no gradient, so NEMO's head outputs a logistic CDF and the gradient flows through its smooth mean
:::

::: reveal
::: keypoint
NEMO keeps $K$ models instead of one, and the models move with the design.
:::
:::

::: note
Until 2026-12-08 this was the appendix slide "Backup 2 — NEMO, made tractable". The estimator: p_NML is the minimax solution of argmin_h max_{y'} (log p(y'|x; θ̂_{D∪(x,y')}) − log h(y'|x)), with θ̂_{D∪(x,y)} the maximum-likelihood fit on D plus the pretend point. The exact denominator needs an MLE for every y and an integral over them, impossible twice over for a deep network. Fix 1, quantise: the integral becomes a sum over K bins, ∫ p(y|x, θ̂_{D∪(x,y)}) dy ≈ B Σ_k p(⌊y_k⌋ | x, θ̂_{D∪(x,⌊y_k⌋)}). Fix 2, amortise: keep K models and update them incrementally while optimising x, instead of retraining at each iterate. The paper's search step uses E[g(y)] for a score g of the label; the box takes g(y) = y. Quantisation flattens the landscape and kills the gradient, so NEMO's head outputs one minus the CDF of a logistic distribution sampled at intervals of 1/K and takes the mean; gradients flow through the logistic mean μ(x), and Proposition 4.1 guarantees ⟨∇_x μ(x), ∇_x y_mean(x)⟩ ≥ 0, so the smooth surrogate gradient never points against the one we want.
:::

### NEMO's test — NML widens off the data, and the ensemble does not
::: figure nemo-vs-ensemble | 1000
The panels show the data, NML and a bootstrapped ensemble.
NML spreads out in the boxed region, and the ensemble stays a thin line.
{p}(Fu & Levine, 2021)
:::

::: keypoint
An uncertainty estimate is useful offline only if it ==widens where the data run out==.
NEMO's figure and our toy make the same point.
:::

::: note
Source alignment: Part 2 p. 21.
:::

### Uncertainty estimates degrade as the data shift
{sub: Ovadia et al., "Can you trust your model's uncertainty?" · NeurIPS 2019}

::: paper
- Why it is here | It tests whether an uncertainty estimate stays reliable away from the data.
- What it is | A large Google study, not an MBO paper, of many uncertainty methods under shift.
- Why it matters | It is the standard reference, and it found that ensembles degrade least under shift.
:::

::: cols
::: col What they found
A calibrated 90 % band holds the truth 90 % of the time.\
Calibration got worse for every method as the test data drifted from the training data.\
Ensembles held up best, but they degraded too.
:::
::: col.accent What it means here
An optimiser does not drift gently away from the data.\
It ==searches for the most extreme design it can find==.\
Offline MBO therefore relies on the uncertainty estimate where it is least reliable.
:::
:::

::: note
Not an MBO paper; it is the standard large-scale study of predictive uncertainty under dataset shift, and it tested deep ensembles among other methods. It checks the assumption of the last slides.
:::

### Uncertainty — the assumption, what it solves, what it leaves
::: cols c3
::: col Assumption added
$\sigma$ tracks the error.\
It is wide where the model is wrong and narrow where it is right.
:::
::: col.accent What it solves
The decision can tell checked designs from unchecked ones.\
It can avoid the unchecked ones.
:::
::: col.red What it leaves
$\sigma$ is itself a model output.\
Off the data it can be as wrong as $\mu$, and in the same direction.
:::
:::

### Check — reading an ensemble's agreement
{q: 3}

::: quiz All ten members of an ensemble agree to within 0.05 at a design far from the data.<br>What can you conclude?
- The prediction there is reliable
- The design must lie inside the data distribution
- =Very little, because members that share an architecture and resamples of the same data can extrapolate wrongly together
- The true value is within 0.1 of the mean
Agreement is evidence only where the members could have disagreed.
Off the data, members built the same way from the same points extrapolate the same way.
The toy's ensemble agreed to $0.24$ where it was wrong by $4.4$.
Ovadia et al. found in 2019 that uncertainty degrades under shift for every method studied.
An optimiser seeks out exactly the most shifted designs.
:::

## Act 4 — system knowledge gives extrapolation a basis beyond the data
{short: ACT 4, num: Session 2 · Act 4}

**Q4.** What can knowledge of the system say where the data say nothing?

### System knowledge has three strengths — structure, simulator, equations
{q: 4}

::: qstrip
:::

::: flow | | 
- **Structure** | which variables act together, so the function splits into parts
- **A simulator** | an approximate model of the system, wrong in level but right in shape
- !**The equations** | the governing laws themselves, as constraints
:::

::: keypoint
Each step down adds information that the dataset does not contain.
Each step is also an assumption.
Right knowledge makes extrapolation trustworthy.
==Wrong knowledge biases every prediction.==
:::

### Structure — each part needs far fewer designs than the whole space
{sub: functional graphical models · Grudzien Kuba, Uehara, Abbeel & Levine, AISTATS 2024}

::: paper
- Why it is here | If the function splits into parts, the data must cover each part, not the whole space.
- What it is | A Berkeley paper on offline optimisation with functional graphical models.
- Why it matters | Its regret bound depends on how well each part is covered, not the whole space.
:::

::: widget fgm-stitch {"mode":"graph"}
The whole space needs $10^4$ designs at ten cells per variable.
Press → to split the function into parts, where covering each part is enough.
:::

::: note
The paper is from Abbeel's and Levine's groups. Its result is a regret bound for offline optimisation that depends on how well the data cover each clique's marginal, rather than the joint; it also gives an algorithm that infers the structure from data, over the inputs or over a latent representation. The bound is a theoretical yes to the question of Act 1: can offline optimisation beat the best design in the data? The 10,000-versus-210 count is a count of coverage — the intuition, not the paper's theorem or bound.
:::

### Structure — stitched parts can beat every design in the data
::: widget fgm-stitch {"mode":"stitch"}
Press → to stitch, and again to check.
:::

::: keypoint
Offline optimisation can beat the best design in the data when the structure is right.
It combines parts that were each seen ==into a combination that never was==.
:::

### A simulator — a GP learns where the simulator is wrong
{sub: Kennedy & O'Hagan, Bayesian calibration of computer models · JRSS-B 2001}

::: paper
- Why it is here | A ==simulator== gives the surrogate a shape off the data.
- What it is | A statistics paper on calibrating simulators with a GP.
- Why it matters | It is the standard framework for calibrating simulators.
:::

::: widget ko-discrepancy
The data and the hidden function are Session 1's, and → steps the picture twice.
:::

::: keypoint
Away from the data, the model falls back on the simulator ==and shares its errors==.
:::

::: note
Why it relaxes to the simulator, not to a straight line: the GP's error term returns to its zero prior mean away from the data. Kennedy & O'Hagan is a calibration paper — it fits the simulator's parameters $\theta$ and the discrepancy jointly; it is not itself an MBO algorithm. Here $\theta$ is fixed and only the discrepancy is learned. Lecture 4's GP plays the role of $\delta(x)$.
:::

### The equations — physics-informed surrogates
{sub: hPINN · Lu, Pestourie, Yao, Wang, Verdugo & Johnson · SIAM J. Sci. Comput. 2021}

::: paper
- Why it is here | It treats knowledge as ==equations==, the strongest assumption of the three.
- What it is | An MIT paper on physics-informed networks with hard constraints, for inverse design.
- Why it matters | It carried PINNs {p}(Raissi et al., 2019) from solving equations to designing with them.
:::

::: flow | | 
- **Design** | the shape or material layout being optimised
- **Network** | predicts the physical field the design produces
- !**Physics in the loss** | the governing equation's residual, and hard constraints built into the network
- **Objective** | computed from the field, then improved
:::

::: keypoint
The network is trained to satisfy a known equation at points spread over the domain, not only at the data.
The cost is the strongest assumption of the three, ==a known equation==.
:::

::: note
hPINN is from Johnson's group at MIT. It solves inverse-design problems in optics and fluids with physics-informed networks, imposing hard constraints by penalty and augmented-Lagrangian methods. When the governing equation is known, extrapolation is no longer left to the data; the design's constraints are imposed explicitly, and the physics holds only as well as it is enforced. It is adjacent work, not fixed-dataset offline MBO: it uses the equations, not just logged designs.
:::

### System knowledge — the assumption, what it solves, what it leaves
::: cols c3
::: col Assumption added
The structure, the simulator or the equations are **right** beyond the data.\
Nothing checks them there.
:::
::: col.accent What it solves
Extrapolation gains a basis other than the data alone.\
Parts combine.\
A simulator supplies the shape.\
Physics rules out the impossible.
:::
::: col.red What it leaves
Knowledge is often partial or missing.\
Wrong knowledge gives no sign.\
The data cannot correct it where it is trusted most.
:::
:::

### Check — when to trust a stitched design
{q: 4}

::: quiz An additive model $f(x_1,x_2)=g(x_1)+h(x_2)$ predicts that an unmeasured combination beats every design in the data.<br>When should you trust it?
- Always, because the model fits the data closely
- =When $x_1$ and $x_2$ really do not interact, and each part was observed across the range used
- Never, because the design is out of distribution
- When the dataset is large enough
The prediction rests on the structure, not on the fit.
If $x_1$ and $x_2$ interact, a small training error can coexist with a badly wrong stitched value.
Stitching lets offline optimisation beat the best design in the data when the structure is right and each part is covered.
:::

## Closing
{short: CLOSING}

The three streams answer one failure, and they leave one problem for Lecture 6.

### The three streams compared
::: table center
|   | **Conservatism** | **Uncertainty** | **System knowledge** |
|---|---|---|---|
| in depth | COMs | Deep Ensembles, NEMO | FGM |
| mechanism | lower the scores the optimiser would reach | estimate what the model does not know, and decide with $\mu-\kappa\sigma$ | constrain how the model may extrapolate |
| assumption | the attacker finds the tempting designs | $\sigma$ tracks the error | the knowledge is right |
| strength | curbs the search's optimism | separates *unchecked* from *checked* | beats the data's best design |
| weakness | too much inflates $A$, and it is tied to its search | $\sigma$ fails where it matters most | wrong knowledge biases everything |
:::

::: keypoint
Each stream controls $B$ under a different assumption, and the streams can be combined.
:::

::: note
An uncertainty penalty is itself conservative, and a structured model can be trained conservatively.
:::

### The benchmark — surrogates that beat ascent are all restricted
{sub: best-of-batch scores from the original lecture slides · MINs and CbAS are Lecture 6's generative methods}

::: table center
| method | GFP | Molecule | Supercond. | Hopper | Ant | DKitty | **Avg** |
|---|---|---|---|---|---|---|---|
| *Dataset max* | 3.152 | 6.558 | 73.90 | 1361.6 | 108.5 | 215.9 | *1.000* |
| Gradient ascent | 2.894 | 6.636 | 89.64 | 1050.8 | 399.9 | 390.7 | 1.237 |
| MINs | 3.315 | 6.508 | 80.23 | 746.1 | 388.5 | 352.9 | 1.304 |
| CbAS | **3.408** | 6.301 | 72.17 | 547.1 | 393.0 | 396.1 | 1.324 |
| COMs | 3.305 | 6.876 | 110.0 | 2395.7 | 378.8 | 341.4 | 1.589 |
| NEMO | 3.359 | 6.682 | **127.0** | 2130.1 | 393.7 | **431.6** | 1.687 |
| **RoMA** | 3.357 | **6.890** | 103.9 | **2466.5** | **468.5** | 384.3 | ==**1.705**== |
:::

::: small
Every surrogate method that beats it ==restricts what the surrogate may believe==, and none wins by searching harder.
:::

::: note
Naive gradient ascent has the lowest aggregate of the six methods shown. On HopperController it returns less than the best design already in the dataset. Naive gradient ascent is not useless: it beats the dataset maximum on aggregate. MINs and CbAS are Lecture 6's generative methods, shown here for scale. The Avg column is the source's aggregate, with the dataset maximum at 1; it is not the mean of the per-task ratios, so do not derive it on the board. Until 2026-12-08 this table was an appendix slide.
:::

### All three streams leave validity open — Lecture 6 takes it up
::: table center
| property | the question | where it is answered |
|---|---|---|
| **Performance** | Is the design good? | the objective |
| **Reliability** | Can the predicted score be trusted? | ==this lecture== |
| **Validity** | Is the design possible at all, a real molecule or a foldable protein? | ==Lecture 6== |
:::

::: keypoint
==Out of distribution and invalid are different problems.==
A design outside the data can be valid and excellent, and a design next to the data can break a constraint.
Lecture 6 learns ==the distribution of plausible designs==, and this lecture's tools still apply there.
:::

::: note
This lecture gave predictions grounds for trust. Lecture 6 learns the distribution of plausible designs, and every tool of this lecture can still be used there.
:::

### LCOMs — a conservative surrogate searched in a learned space
{sub: Latent Conservative Objective Models · Qi et al., ICLR 2023 workshop on ML for materials}

::: paper
- Why it is here | It runs COMs inside a generator's latent space, which leads to Lecture 6.
- What it is | A workshop paper on crystal design.
- Why it matters | It shows that COMs' conservatism carries over to a learned design space.
:::

Chemical space is not a vector space, so the **encoder** $\phi(x,c)$ of a crystal VAE maps each crystal $x$ of composition $c$ into one.\
A conservative surrogate $U_\theta$ of the lattice energy $U$ is optimised ==inside that latent space==, and the result is decoded.\
The surrogate's loss keeps COMs' push-down term.

$$\theta^*=\argmin_\theta\ \E_{(x,c)\sim\mathcal D}\big[(U_\theta(\phi(x,c),c)-U(x,c))^2\big]-\alpha\,\E_{x^-\sim\mathrm{Opt}(U_\theta)}\big[U_\theta(\phi(x^-,c),c)\big]$$

::: keypoint
A generative model supplies the coordinates, and a conservative surrogate searches in them.
:::

::: note
Mean energy improvement 2.25 against supervised learning's 1.10. The surrogate is of the lattice energy. This is the bridge Lecture 6 crosses. Until 2026-12-08 this was an appendix slide.
:::

### A surrogate is a forward model searched carefully — Lecture 6 adds a generator
::: table center
|   | **the model** | **the decision** |
|---|---|---|
| **Surrogate** · Lec 5 | ==forward: $f_\theta(x)\approx f(x)$== | ==search $f_\theta$ with conservatism, uncertainty or knowledge== |
| **Generative** · Lec 6 | a design distribution plus a performance model | search, refit, condition or steer the generator |
:::

::: reveal
::: small
Lecture 6 keeps a performance model and adds a generator that decides **where to look**.
This lecture's failure returns wherever the performance model steers the generator.
Lecture 12 meets the same failure when a policy exploits a $Q$-function.
:::
:::

### Notation — the symbols of this lecture
{sub: and where they differ from Lectures 1 and 4}

::: table center
| Symbol | Meaning | Symbol | Meaning |
|---|---|---|---|
| $x$, $y$, $f$; $\mathcal X_{\text{valid}}$ | design, score, objective; valid set | $\mathcal D$, $N$, $(x_i,y_i)$, $\epsilon_i$; $u$ | data, size, pair, noise; command |
| $f_\theta$, $\theta^*$, $\hat f$ | surrogate, weights, trained one | $x^*$, $\hat x$; $A$, $B$; $S_1$, $S_2$ | best, returned; errors; quiz pair |
| $\eta$, $T$; $a_t$, $\pi_\theta$ | step, steps; acquisition, sampler | $\rho_\theta$, $\rho(x)$, $d(x)$; $K$, $J$, $x_t^{(j)}$ | attacker, shares; steps, runs |
| $\alpha$, $\tau$, $\lambda$; $\beta$, $L_{\text{opt}}$ | penalty, budget, rate; look-ahead | $Q(s,a)$, $\mathcal B^\pi$, $\hat\pi_\beta$ | CQL's value, target, logging policy |
| $\Theta_\epsilon(\theta)$, $\delta$, $\sigma$ | RoMA's weight set, noise, scale | $\mu$, $\sigma$, $\kappa$; $\mathrm{Opt}(f_\theta)$, $\gamma$ | mean, spread, caution; PRIME's set, weight |
| $\hat f_m$, $M$, $\sigma_{\text{ens}}$ | member, ensemble size, spread | $K$, $\lfloor y_k\rfloor$, $\theta^k$, $\alpha_\theta$, $\alpha_x$ | NEMO's bins, label, models, steps |
| $p_{\text{NML}}$, $\hat\theta_{\mathcal D\cup(x,y)}$ | NML, one-label refit | $g$, $h$; $s$, $\delta$; $\phi(x,c)$, $c$; $U_\theta$, $U$ | FGM's parts; simulator, gap; LCOMs |
:::

::: note
Clashes to say aloud. K is the attacker's step count in Act 2 and NEMO's number of label bins in Act 3. σ is the predictive spread of Act 3 and the scale of RoMA's input noise; δ is RoMA's input noise and the Kennedy & O'Hagan discrepancy; s is CQL's state and the simulator in the Kennedy & O'Hagan demo. β is the look-ahead weight of Algorithm 2 and the subscript of CQL's logging policy π̂_β; α is the conservatism weight and, with a subscript, NEMO's two step sizes; ε is the noise in the data and RoMA's radius. The COMs paper writes μ for the attacker's distribution; this deck writes ρ so that μ stays Lecture 4's GP mean, as in μ − κσ. f̂ and f_{θ*} are the same trained surrogate, and x_t^{(j)} is one attacker run; the attacker's run count is J so that M stays the ensemble size. μ, σ and κ are Lecture 4's; η is Lecture 1's step size; Q, 𝓑^π and π̂_β return in Lecture 12.
:::

### Offline, every prediction off the data is a guess.
{layout: standout}

Conservatism lowers the guess where the search goes.\
Uncertainty measures how unsure the guess is.\
System knowledge gives the guess a basis beyond the data.

### Questions?
{layout: standout}

**The optimiser finds the errors of its own model.**\
**A prediction off the data needs a basis**: a penalty, an honest uncertainty, or knowledge of the system.
