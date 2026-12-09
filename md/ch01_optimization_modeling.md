---
ch: 1
title: Optimization Problem Modeling
subtitle: Before a decision can be learned, it must be stated
tagline: Every later method is built on this template.
blurb: >-
  How to state a decision problem so that it can be solved at all: variables, objective,
  constraints, and the standard form that every later chapter uses. Convexity divides the problems:
  in a convex problem a local optimum is global, and elsewhere it need not be. The KKT conditions
  certify an answer rather than merely find one.
course: IE437 · Data-Driven Decision Making and Control
author: Jinkyoo Park
institute: KAIST
cube:
  stages: static
  model: model-based
  agents: single agent
inherits: the three-axis map (Lecture 0)
handoff: the template `min f s.t. g ≤ 0`
questions:
  - State it?
  - Solve it?
  - Certify it?
  - Convexify it?
---

### Optimization Problem Modeling
{layout: title}

### Lecture 0 named the decision, and this lecture writes it as mathematics
::: tracker
:::

Lecture 0 placed every decision problem on a cube.\
This lecture starts at its simplest cell: one decision, one agent and a known model.

::: keypoint
The lecture states a decision as an optimisation problem.
==Convexity then decides when a local condition certifies a global answer.==
:::

### Learning route — state it, solve it, certify it, convexify it
{q: 0}

::: qstrip
:::

::: lede
Act 1 writes every problem in one standard form.
Act 2 shows when a local solution is also global.
Act 3 certifies an optimum with the first-order and KKT conditions.
Act 4 handles problems that are not convex.
:::

::: keypoint
The heater returns as a one-step problem with known dynamics and a known cost.
==Solve the bounded heater problem, then check its KKT conditions.==
:::

::: note
Bring derivatives, vectors and basic algebra. The temperature example follows the same four steps in every chapter: predict, calculate, reveal and check, then change one condition. The two design cases and the optimisation layers sit in Act 4, after the method they use.
:::

## Act 1 — the standard form
{short: ACT 1, num: Act 1}

**Q1.** Every optimisation problem can be written in one standard form.

### The standard form — every optimisation problem fits one shape
{q: 1}

::: qstrip
:::

The standard form of an optimisation problem:

$$\min_{x\in D}\; f(x) \qquad \text{s.t.}\quad g_i(x)\le 0,\; i=1,\dots,m, \qquad h_j(x)=0,\; j=1,\dots,p$$

- $x\in\R^n$: the decision vector, in the allowed domain $D$
- $f(x)$: the cost, $g_i$: the inequality constraints, $h_j$: the equality constraints
- $p^{*} = \inf\{f(x): x \text{ feasible}\}$: the ==optimal value==, the lowest achievable cost or its limit

::: reveal
Two cases are degenerate.\
The problem is *infeasible* when no $x$ satisfies the constraints, and then $p^{*}=+\infty$.\
The problem is *unbounded below* when the cost has no floor, and then $p^{*}=-\infty$.
:::

::: reveal
::: small
A maximisation of $f$ is a minimisation of $-f$.
The course therefore writes every problem as a minimisation.
:::
:::

::: note
Both degenerate cases usually signal a modelling error, not a solver failure. The optimal value is an infimum because no feasible point may attain it: e^x has infimum zero on the real line and no minimiser.
:::

### A production decision — two products share one machine
{sub: an illustrative two-product model}

A workshop makes $x_1$ units of product A and $x_2$ units of product B.\
Each unit of A earns 3, and each unit of B earns 2.\
A uses two units of machine time, B uses one, and 4 units are available.\
Demand for A is at most one unit, and quantities are divisible.

$$\max_{x\ge0}\ 3x_1+2x_2 \qquad \text{s.t.}\quad 2x_1+x_2\le4,\quad x_1\le1$$

::: reveal
The standard form has $f(x)=-3x_1-2x_2$, $g_1(x)=2x_1+x_2-4$ and $g_2(x)=x_1-1$.\
Non-negativity enters the domain $D=\R_+^2$, or it is written as $-x_i\le0$.
:::

::: reveal
::: keypoint
B earns 2 per unit of machine time and A earns 1.5, so $x^{*}=(0,4)$ earns 8.
The bound $3x_1+2x_2=2(2x_1+x_2)-x_1\le8$ ==proves that no feasible plan earns more.==
:::
:::

### Formulation balances fidelity against solvability
::: widget formulation-balance
A model that keeps every detail of the world cannot be solved.
A model that is easy to solve may no longer describe the original problem.
==Formulation balances the two==, and most of the difficulty of applied decision making lies there.
:::

### Equivalent problems — four rewrites keep the optimal value
::: lede
Most problems must be rewritten before they fit the standard form.
Four rewrites do most of that work, and none of them changes the optimal value.
:::

| rewrite | from | to |
|---|---|---|
| **equality constraints** | $f(\mathbf{A}_ix+\mathbf{b}_i)$ inside | $f(z_i)$ with $z_i=\mathbf{A}_ix+\mathbf{b}_i$ |
| **slack variables** | $a_i^\top x \le b_i$ | $a_i^\top x + s_i = b_i,\; s\ge 0$ |
| **epigraph form** | $\min_x f(x)$ | $\min_{x,t} t$ s.t. $f(x)-t\le 0$ |
| **minimise out a variable** | $\min_{x_1,x_2} f(x_1,x_2)$ | $\min_{x_1}\hat f(x_1),\ \hat f=\inf_{x_2} f$ |

::: reveal
::: small
The ==epigraph form== matters most.
It writes every convex problem with a linear objective.
The one constraint $f(x)\le t$ carries all the difficulty.
:::
:::

### Check — putting it in the standard form
{q: 1}

::: quiz A plant requires an output of at least 100 units.<br>Which constraint does this become in the standard form, $\min f$ subject to $g(x) \le 0$?
- =$100 - x \le 0$
- $x \ge 100$, left as it is, because the form allows either direction
- $x - 100 \le 0$
- It is an equality constraint, so it becomes $h(x) = x - 100 = 0$
The standard form admits **one** inequality direction, so each "at least" is flipped by negating both sides. This bookkeeping lets one solver read every problem in the course. A wrong sign silently optimises the opposite requirement.
:::

## Act 2 — convexity, the watershed
{short: ACT 2, num: Act 2}

**Q2.** A local solution of a convex problem settles the global question.

### Convexity — every local minimum of a convex problem is global
{q: 2}

::: qstrip
:::

A problem is ==convex== when $f$ and every $g_i$ are convex functions and every $h_j$ is affine.\
Its feasible set is then a convex set.

::: reveal
A **local minimum** has no better feasible point nearby.\
A **global minimum** has no better feasible point anywhere.\
==Every local minimum of a convex problem is global.==
:::

::: reveal
Local search then has a global meaning, **if a solution exists and the algorithm reaches it**.\
A converged local minimum cannot be worse than a hidden global minimum.\
The KKT conditions and duality can certify a global optimum.
:::

::: reveal
::: small
Convexity alone guarantees neither existence nor convergence.
The convex function $e^x$ has infimum zero but no minimiser on $\R$.
:::
:::

::: note
Many standard convex classes have reliable and efficient solvers. Duality supplies lower bounds, and under suitable conditions exact certificates. Gradient descent on x² gives x_{k+1} = (1 − 2α) x_k, which diverges when α > 1. Step sizes, conditioning and stopping tolerances still matter for a convex problem. The necessity of the KKT conditions needs a regularity condition, which Act 3 states as Slater's condition.
:::

### Convex sets and functions — one segment test for both
::: lede
Non-convex problems do not have these guarantees.
Much of practical optimisation therefore seeks ==a convex problem==, or a sequence of them.
:::

::: widget convex-set
A set is convex when the segment between any two of its points stays inside it.
A function is convex when the chord between any two points of its graph stays above the graph.
The function's epigraph is then a convex set, so ==both halves of a convex problem use this one test.==
:::

### Convexity through the gradient — the tangent lies below the graph
{sub: every later proof in this lecture uses this inequality}

The segment test is the definition.\
Convexity of a differentiable $f$ is equivalent to the first-order inequality:

$$f(y)\;\ge\;f(x)+\nabla f(x)^\top (y-x)\qquad\text{for all } x,y$$

::: reveal
The right-hand side is the first-order Taylor expansion of $f$ at $x$, the tangent plane.\
The tangent of a general function describes only a neighbourhood of $x$.\
The tangent of a convex function satisfies the inequality ==everywhere==, so it never rises above the graph.\
A linearisation built from local information is then a ==global underestimator.==
:::

::: reveal
**Why a local minimum is global.**\
Let $x^{*}$ be an unconstrained local minimum, so $\nabla f(x^{*})=0$.\
The inequality at $x^{*}$ then gives, for **every** $y$:

$$f(y)\;\ge\;f(x^{*})+0\;=\;f(x^{*})$$

==Local information about a convex function is global information==, however far $y$ lies.
:::

::: note
This is the promise that Act 2 opened with, and the proof is one line. Nothing about y was assumed; it may be arbitrarily far from x*.
:::

### Twelve descents on two objectives — convexity decides where they end
::: widget convex-watershed
The same descent rule runs from the same twelve starting points on two objectives.
Every walker on the strictly convex quadratic approaches the same minimiser.
The walkers on the non-convex objective settle in different basins.
:::

::: note
The step size is stable for the quadratic. The example isolates the effect of geometry; it does not make the algorithm's settings irrelevant.
:::

### The convex family — LP, QP and QCQP in order of generality
| class | objective | each constraint | the shape it carves |
|---|---|---|---|
| **LP** | $c^\top x + d$ | $a_i^\top x \le b_i$ | $m$ ==half-spaces== cut a polyhedron |
| **QP** | $\tfrac12 x^\top P x + q^\top x$, $P\succeq 0$ | $a_i^\top x \le b_i$ | ==the same polyhedron==, with a bowl-shaped objective |
| **QCQP** | convex quadratic | $\tfrac12 x^\top P_i x + q_i^\top x + r_i \le 0$ | an ==ellipsoid== when $P_i\succ 0$, so the boundary is curved |

::: reveal
Modelling often means recognising the named class of a problem or of its convexified version.\
Each class has mature and reliable solvers.\
A finite LP optimum on a polyhedron with vertices is attained at a vertex, and sometimes on a whole face.\
A QP optimum lies where the lowest attainable level set touches the feasible region.
:::

::: reveal
::: small
The same quadratic models return in Act 4 as local approximations of hard problems.
Lecture 10 uses one as the trust-region subproblem inside TRPO.
:::
:::

::: note
LP is a linear program, QP a quadratic program, and QCQP a quadratically constrained quadratic program. An LP's polyhedron has flat faces and sharp corners; the QP keeps the polyhedron and bends only the objective, a plane into a bowl; the QCQP's constraints are curved.
:::

### Diet — the first linear program
{sub: Example 1.2}

::: lede
Buy quantities $x_j$ of $n$ foods at the lowest cost that meets every nutritional requirement.
:::

Food $j$ costs $c_j$, and one unit of it carries $a_{ij}$ of nutrient $i$.\
The diet must supply at least $b_i$ of each nutrient, and no quantity may be negative.\
The diet problem, as a linear program:

$$\min_{x\in\R_+^{n}}\ c^\top x \qquad \text{s.t.}\quad \sum_j a_{ij}x_j \ \ge\ b_i \quad \forall i$$

::: reveal
The objective is the cost vector $c$ dotted with the quantity vector $x$.\
Each constraint holds one row of the nutrition table against one requirement.\
"At least $b_i$" becomes $b_i - a_i^\top x \le 0$ in the standard form.
:::

::: reveal
::: keypoint
Some optimal diet uses at most as many foods as there are active, independent nutrient constraints.
This holds for ==one sparse optimal diet== whenever a finite optimum exists.
:::
:::

::: note
The sparse diet is an optimal basic feasible solution: it uses no more positive food quantities than there are linearly independent binding nutrient constraints. Stigler posed the problem in 1945 and narrowed it by hand; Dantzig's simplex method settled it a few years later. The optimal diet was cheap, adequate, and close to inedible, a first lesson in what a model leaves out.
:::

### Piecewise-linear objective — the epigraph turns it into an LP
{sub: Example 1.3}

::: lede
A maximum of affine pieces is not linear.
Its epigraph, however, is a polyhedron.
:::

::: cols c2
::: col The problem
Minimise the largest of several affine pieces:

$$\min_x\ \max_i\ (a_i^\top x + b_i)$$

The objective is convex, because a maximum of affine functions is convex.\
It is not linear, so an LP solver cannot take it as it stands.
:::
::: col.accent The rewrite
Name the maximum $t$ and minimise it:

$$\min_{x,t}\ t \qquad \text{s.t.}\quad a_i^\top x + b_i \le t$$

The rewrite adds one variable and one constraint per piece, and the result is an LP.
:::
:::

::: reveal
The objective does not reward a large $t$.\
The optimal $t$ therefore equals the largest piece.\
The minimum over the epigraph $\{(x,t) : t \ge f(x)\}$ equals $\min_x f(x)$.
:::

::: reveal
::: keypoint
==Any convex objective becomes a linear objective over its epigraph.==
:::
:::

### Chebyshev centre — infinitely many constraints reduce to one per face
{sub: Example 1.4}

::: lede
The problem places the largest ball inside a polyhedron.
The unknowns are the centre $x_c$ and the radius $r$.
:::

Let $\mathcal{P}=\{x: a_i^\top x\le b_i\}$.\
The ball lies inside $\mathcal{P}$ when every point of the ball satisfies every face:

$$\sup_{\lVert u\rVert_2\le r}\ a_i^\top (x_c+u)\ \le\ b_i \qquad \forall i$$

::: reveal
This is one constraint for every $u$ in the ball, so there are infinitely many.\
The term $a_i^\top u$ is largest when $u$ points along $a_i$, and then it equals $r\lVert a_i\rVert_2$.\
The family therefore reduces to ==one linear constraint per face==:

$$\max_{x_c,\,r\ge0}\ r \qquad \text{s.t.}\quad a_i^\top x_c + r\lVert a_i\rVert_2 \le b_i\quad\forall i$$
:::

::: reveal
::: keypoint
$\lVert a_i\rVert_2$ is ==data, not a variable==, so the constraint is linear in $(x_c, r)$.
:::
:::

::: note
The maximum of a_i·u over the ball is r‖a_i‖ by the Cauchy–Schwarz inequality.
:::

### Each of the three problems became an LP by its own rewrite
{layout: standout}

Diet was already an LP and only had to be written down.\
The piecewise-linear objective needed a new variable.\
The Chebyshev centre needed a worst case to turn infinitely many constraints into one per face.\
==The modelling skill is finding the rewrite==, and the solver is a standard tool.

### Least squares with bounds — convex for every matrix
{sub: the first of four convexity checks}

::: lede
Each of the next four problems is checked for convexity and for the condition it needs.
:::

$$\min_x\ \lVert \mathbf{A}x-b\rVert_2^2 \quad \text{s.t.}\quad l \le x \le u$$

The expanded objective is $x^\top\mathbf{A}^\top\mathbf{A}x - 2b^\top\mathbf{A}x + b^\top b$.\
It is a quadratic program with $P=2\mathbf{A}^\top\mathbf{A}$ and $q=-2\mathbf{A}^\top b$.\
The curvature of the Hessian along any direction $v$ is a squared length:

$$v^\top \mathbf{A}^\top\mathbf{A}\,v \;=\; \lVert \mathbf{A}v\rVert_2^2 \;\ge\; 0 .$$

::: reveal
A squared length cannot be negative, so $\mathbf{A}^\top\mathbf{A}\succeq0$ for ==every== $\mathbf{A}$.\
The bounds intersect $2n$ half-spaces, so the feasible set is a box.
:::

::: reveal
::: keypoint
Convexity here is ==structural, not conditional==.
The problem needs no assumption, and no data can break its convexity.
:::
:::

::: note
The shape, the rank and the conditioning of A do not matter for convexity.
:::

### A linear program with random cost — the variance penalty is convex when $\gamma\ge0$
The cost vector $c$ is known only through its mean $\bar c$ and its covariance $\Sigma$.\
The objective $c^\top x$ is then a random number, with this mean and variance:

$$\E[c^\top x] = \bar c^\top x, \qquad \operatorname{Var}(c^\top x) = x^\top\Sigma x .$$

The mean–variance objective charges for the variance linearly:

::: reveal
$$\min_x\ \bar c^\top x + \hl{\gamma\, x^\top \Sigma x}$$
:::

::: reveal
$\gamma$ is the course's first risk parameter.\
One unit of variance costs as much as $\gamma$ units of expected cost.\
$\Sigma$ is positive semidefinite, because $v^\top\Sigma v = \operatorname{Var}(c^\top v)\ge0$ for every $v$.\
A non-negative multiple of a convex quadratic is convex, so $\gamma\ge0$ ==guarantees convexity==.
:::

::: reveal
::: keypoint
$\gamma>0$ is risk-averse, and $\gamma=0$ returns the plain LP.
A risk-seeking $\gamma<0$ makes the objective concave, so ==the sign of $\gamma$ is a modelling decision.==
:::
:::

::: note
A random objective needs a rule that weighs its spread. A negative multiple flips a convex quadratic into a concave one. If γ < 0 and Σ ≠ 0, the objective is not convex on the full space; a zero covariance or a restricted feasible subspace can be a degenerate exception.
:::

### Robust LP — the worst-case constraint is convex for every uncertainty set
{sub: the constraint must hold for every $a_i$ in a set $\mathcal{E}_i$}

::: lede
Now the constraint is uncertain, not the objective.
A worst-case and a probabilistic formulation of it behave differently.
:::

The worst-case formulation requires the constraint for every outcome in an uncertainty set $\mathcal{E}_i$:

$$a_i^\top x \le b_i \qquad \forall\, a_i\in\mathcal{E}_i$$

::: reveal
This is one constraint per element of $\mathcal{E}_i$, so a continuum gives infinitely many.\
Each one is a half-space in $x$.\
An intersection of half-spaces is convex, however many there are.\
The feasible set is therefore convex for ==any $\mathcal{E}_i$==, even a nonconvex or disconnected one.
:::

::: reveal
The shape of $\mathcal{E}_i$ decides ==tractability, not convexity==.\
An ellipsoid $\mathcal{E}_i=\{\bar a_i+P_iu:\lVert u\rVert_2\le1\}$ has centre $\bar a_i$ and shape matrix $P_i$.\
It reduces the family to one second-order cone constraint, $\bar a_i^\top x + \lVert P_i^\top x\rVert_2 \le b_i$.\
A polyhedral set reduces it by duality to finitely many linear constraints.
:::

::: note
Lecture 0's two kinds of uncertainty give two formulations of an uncertain constraint: the worst case over a set, on this slide, and a probability, on the next.
:::

### Chance constraint — convex for a Gaussian when $\eta\ge\tfrac12$
{sub: the constraint must hold with probability $\eta$}

The probabilistic formulation requires the constraint to hold with probability $\eta$:

$$\mathbf{P}\big(a_i^\top x \le b_i\big) \ge \eta$$

This set ==need not be convex== for a general distribution.\
A Gaussian $a_i$ makes $a_i^\top x$ Gaussian, with mean $\bar a_i^\top x$ and standard deviation $\lVert\Sigma_i^{1/2}x\rVert_2$.\
The requirement becomes this, where $\Phi^{-1}$ is the standard normal quantile function:

::: reveal
$$\bar a_i^\top x + \Phi^{-1}(\eta)\,\lVert\Sigma_i^{1/2}x\rVert_2 \le b_i .$$
:::

::: reveal
The norm is convex, so the constraint is a second-order cone constraint when its coefficient is non-negative.\
$\Phi^{-1}(\eta)\ge0$ exactly when ==$\eta\ge\tfrac12$==.\
Below one half the sign flips, and the convexity guarantee is lost.
:::

::: reveal
::: small
The three conditions are $\gamma\ge0$, any $\mathcal{E}_i$, and $\eta\ge\tfrac12$.
Lecture 2 develops the probabilistic view further.
:::
:::

::: note
Lecture 5 meets the worst case again, when a surrogate is trusted only near its data. These are structural convexity guarantees; particular instances may have additional structure, and a degenerate instance with η < ½ can still have a convex feasible set.
:::

### Check — why convexity is the watershed
{q: 2}

::: quiz What does convexity guarantee?
- A closed-form solution always exists
- =Every local minimum is automatically a global minimum
- The problem can be solved in a fixed number of steps
- The feasible set is guaranteed to be non-empty
A local minimum of a convex problem is global. The statement concerns a point that is a local minimum. It does not promise that an algorithm or a stopping rule finds one. Act 3 derives conditions that check a candidate.
:::

## Act 3 — certifying optimality
{short: ACT 3, num: Act 3}

**Q3.** A solver returns a point, and a certificate proves that this point is optimal.

### The first-order condition — no feasible direction lowers the cost
{q: 3}

::: qstrip
:::

Let $X$ be the **full feasible set**, and let $x^{*}\in X$.\
Assume $X$ is convex, and $f$ is convex and differentiable on an open set containing $X$.\
The first-order optimality condition:

$$x^{*}\text{ is globally optimal}\quad\hl{\Longleftrightarrow}\quad\nabla f(x^{*})^\top(y-x^{*})\ge0,\quad\forall y\in X$$

::: reveal
$\nabla f$ collects the partial derivatives, and $y-x^{*}$ is a direction.\
Their dot product is the initial rate of change of the cost in that direction.\
Call the right-hand statement $C(x^{*})$, the **first-order condition**.
:::

::: reveal
::: cols c2
::: col Necessary · optimal ⇒ condition
Every optimum must pass this test.\
A point that fails cannot be optimal.
:::
::: col Sufficient · condition ⇒ optimal
A point that passes the test is optimal.\
Every feasible point then costs at least as much.
:::
:::
:::

::: reveal
::: keypoint
==An exact condition is both necessary and sufficient.==
The next two slides prove each arrow separately.
:::
:::

### Necessary — an optimum has no feasible downhill direction
{math: compact}

::: cols c2
::: col Optimal ⇒ condition, on one example
::: widget first-order-proof {"mode":"necessary"}
Move $t$ along the feasible step, and the cost falls.
:::
:::
::: col The general argument
Suppose some $y\in X$ violates the condition.\
Set $d=y-x^{*}$, so $\nabla f(x^{*})^\top d<0$.

::: reveal
**The segment stays feasible** because $X$ is convex:

$$x_t=(1-t)x^{*}+ty\in X,\qquad 0\le t\le1.$$
:::

::: reveal
**The cost initially falls** because $f$ is differentiable:

$$\left.\frac{\mathrm d}{\mathrm dt}f(x_t)\right|_{t=0}=\nabla f(x^{*})^\top d<0.$$

Then $f(x_t)<f(x^{*})$ for every small enough $t>0$.\
This contradicts the optimality of $x^{*}$.
:::
:::
:::

::: reveal
::: keypoint
An optimum must pass.
==Necessity uses the convexity of $X$, not the convexity of $f$.==
:::
:::

::: note
This slide proves optimal ⇒ condition by ruling out a violation. In the widget, f(x) = (x − 2)² on X = [0, 3], and the slope test at the candidate 0.5 toward y = 2.5 gives f′(0.5)(2.5 − 0.5) = −6 < 0. The same argument applies to a local minimum: a feasible descent direction would give a better point arbitrarily close to it.
:::

### Sufficient — a convex tangent bound certifies every feasible point
{math: compact}

::: cols c2
::: col Condition ⇒ optimal, on one example
::: widget first-order-proof {"mode":"sufficient"}
At $x^{*}=1$, the orange tangent is $T(y)=1+2(y-1)$.
:::
:::
::: col The general argument
**Convexity of $f$ gives a global lower bound:**

$$f(y)\ge\underbrace{f(x^{*})+\nabla f(x^{*})^\top(y-x^{*})}_{T(y)}.$$

::: reveal
**The condition lifts the bound above $f(x^{*})$** on $X$:

$$T(y)\ge f(x^{*}).$$
:::

::: reveal
The two inequalities combine:

$$f(y)\ge T(y)\ge f(x^{*}),\qquad\forall y\in X.$$

Every feasible point costs at least as much as the candidate.\
This certifies a **global** minimum.
:::
:::
:::

::: reveal
::: keypoint
==Convexity of $f$ turns first-order information into a global certificate.==
A tangent to a non-convex function need not be a lower bound.
:::
:::

::: note
This slide proves condition ⇒ optimal. The example minimises x² over X = [1, 3]. Move the feasible comparison point y and watch both inequalities hold.
:::

### Necessary alone does not certify a minimum
{math: compact}

::: cols c2
::: col A non-convex $f$ on the convex set $X=\R$
::: widget first-order-proof {"mode":"counterexample"}
Move $y$ to the left, and $x^3$ falls below the tangent at $0$.
:::
:::
::: col The condition passes, and optimality fails
At zero, $f'(0)=0$, so the first-order condition holds:

$$f'(0)(y-0)=0\ge0,\qquad\forall y\in\R.$$

::: reveal
Points to the left are lower, for every $\epsilon>0$:

$$f(-\epsilon)=-\epsilon^3<0=f(0).$$

Better points lie arbitrarily close to zero.\
Zero is **not even a local minimum**.
:::

::: reveal
The necessary implication still holds.\
The sufficient implication fails, because this tangent is **not a global lower bound**.
:::
:::
:::

::: reveal
::: keypoint
==A necessary test only keeps a candidate in consideration.==
A pass does not prove optimality.
:::
:::

::: note
This slide drops the convexity of the objective and keeps the convex feasible set. The orange horizontal tangent passes through the candidate x* = 0.
:::

### The condition is exact — each arrow uses a different convexity
{math: compact}

The two proofs use different geometric facts:

| direction | convexity used in the proof | what it gives |
|---|---|---|
| **Necessary:** optimal $\Rightarrow C(x^{*})$ | **convex set $X$** | The segment toward any feasible $y$ stays feasible, so a negative initial slope disproves optimality. |
| **Sufficient:** $C(x^{*})\Rightarrow$ global optimal | **convex function $f$** | The tangent is a global lower bound, and the condition lifts it above $f(x^{*})$. |

::: reveal
::: cols c2
::: col If only necessity has been proved
A point that fails the condition is not optimal.\
**A pass alone is inconclusive**, as $x^3$ shows.
:::
::: col If only sufficiency has been proved
A point that passes the condition is optimal.\
**A failure alone is inconclusive**, because this arrow does not require every optimum to pass.
:::
:::
:::

::: reveal
The two arrows combine when both assumptions hold:

$$x^{*}\text{ globally optimal}\quad\hl{\Longleftrightarrow}\quad\nabla f(x^{*})^\top(y-x^{*})\ge0,\quad\forall y\in X$$
:::

::: note
Opening line: we prove both directions because this condition does more than describe something an optimum must satisfy; it completely characterises optimality. The two columns describe what one implication alone permits. After both proofs, passing and failing are both decisive for this convex problem.
:::

### Unconstrained optimality — two equivalences combine
{math: compact}

Keep $f$ **convex and differentiable**.

**Step 1 · the general convex problem, proved above.**\
The condition for a convex feasible set $X$ and $x^{*}\in X$:

$$x^{*}\text{ globally optimal}\quad\hl{\Longleftrightarrow}\quad\nabla f(x^{*})^\top(y-x^{*})\ge0,\quad\forall y\in X.$$

::: reveal
**Step 2 · without constraints, $X=\R^n$.**\
Every direction is available, so the first-order inequality simplifies:

$$\nabla f(x^{*})^\top(y-x^{*})\ge0,\quad\forall y\in\R^n\quad\hl{\Longleftrightarrow}\quad\nabla f(x^{*})=0.$$

The next slide proves this second equivalence.
:::

::: reveal
**The two combine** for a convex, differentiable, unconstrained problem:

$$x^{*}\text{ globally optimal}\quad\hl{\Longleftrightarrow}\quad\nabla f(x^{*})=0.$$

::: keypoint
==A zero gradient is necessary and sufficient for global optimality== under these three assumptions.
:::
:::

### Why the first-order inequality becomes a zero gradient
{math: compact}

**Step 2, proved.**\
Set $X=\R^n$, and write $C(x^{*})$ for $\nabla f(x^{*})^\top(y-x^{*})\ge0$ for every $y\in\R^n$.

::: cols c2
::: col Zero gradient ⇒ first-order inequality
A zero gradient $\nabla f(x^{*})=0$ gives, for every $y$:

$$\nabla f(x^{*})^\top(y-x^{*})=0\ge0.$$

$C(x^{*})$ therefore holds immediately.
:::
::: col First-order inequality ⇒ zero gradient
Assume $C(x^{*})$, and choose $y=x^{*}-t\nabla f(x^{*})$ with $t>0$:

$$0\le\nabla f(x^{*})^\top(y-x^{*})=-t\lVert\nabla f(x^{*})\rVert_2^2.$$

The gradient must be zero, because $t>0$.
:::
:::

::: reveal
::: cols c2
::: col Necessary for an unconstrained optimum
A nonzero gradient gives a feasible descent direction $-\nabla f(x^{*})$.\
A small step would lower the cost and contradict optimality.
:::
::: col Sufficient when f is also convex
The global tangent bound becomes:

$$f(y)\ge f(x^{*})+0=f(x^{*}),\qquad\forall y.$$

A zero gradient therefore certifies a global minimum.
:::
:::
:::

::: reveal
::: keypoint
The top row holds for any differentiable $f$.
==Optimality $\Longleftrightarrow\nabla f=0$ also needs the convexity of Step 1.==
:::
:::

### With constraints, the optimal gradient need not vanish
::: widget kkt-point
The problem minimises $\lVert x-c\rVert^2$ over the polygon.
$-\nabla f$ points out of the allowed set at the optimum, so the gradient need not be zero.
:::

::: keypoint
==KKT replaces the test over every feasible $y$ by finitely many gradient conditions.==
:::

::: note
Drag the point, and the red arrow shows a feasible decrease. The first-order test checks every feasible y.
The next slide shows the KKT idea with one variable and one bound.
:::

### An active constraint stops the optimum on its boundary

A setting $x$ costs $x^2$, and it must be at least 1:

$$\min_x\ x^2 \qquad \text{subject to } x\ge1 \qquad \dm{\big(g(x)=1-x\le0\big)}$$

::: cols c2
::: col
::: widget kkt-wall
:::
:::
::: col Three small steps
**The unconstrained best setting** is $x=0$.

::: reveal
**The constrained best setting** is $x^{*}=1$.\
The cost still pulls left, with $-f'(1)=-2$.
:::

::: reveal
**The constraint balances the pull.**\
The correction $-\lambda g'(x)=+\lambda$ points right.\
Balance requires $-2+\lambda=0$, so the weight is $\lambda=2$.
:::
:::
:::

::: reveal
::: keypoint
==A constraint gradient balances the nonzero objective gradient.==
:::
:::

::: note
One variable and one constraint show the idea behind KKT. The multiplier λ is the weight on that constraint gradient.
The picture of the bound as a wall that pushes back is a geometric interpretation; the multiplier itself is a mathematical weight.
:::

### KKT setup — the problem and its Lagrangian
Let $f,g_i,h_j:\mathbb R^n\to\mathbb R$ be continuously differentiable.\
The constrained problem:

$$\begin{aligned}
\min_{x\in\mathbb R^n}\quad & f(x)\\
\text{subject to}\quad & g_i(x)\le0,\quad i=1,\ldots,m,\\
& h_j(x)=0,\quad j=1,\ldots,p.
\end{aligned}$$

The **Lagrangian** adds the constraints to the cost with weights $\lambda_i$ and $\nu_j$:

$$L(x,\lambda,\nu)=f(x)+\sum_{i=1}^{m}\lambda_i g_i(x)+\sum_{j=1}^{p}\nu_j h_j(x).$$

::: keypoint
The weights $\lambda,\nu$ stay fixed when the Lagrangian is differentiated in $x$.
==KKT states which point and which weights $(x^{*},\lambda^{*},\nu^{*})$ are valid together.==
:::

### The KKT conditions — four conditions on a point and its multipliers
{sub: Karush–Kuhn–Tucker conditions}

A point $x^{*}$ satisfies KKT when multipliers $\lambda^{*}\in\mathbb R^m$ and $\nu^{*}\in\mathbb R^p$ **exist** that satisfy all four conditions:

$$\begin{aligned}
\text{1. Primal feasibility:}\quad &g_i(x^{*})\le0,\quad h_j(x^{*})=0.\\[5pt]
\text{2. Dual feasibility:}\quad &\lambda_i^{*}\ge0,\quad \nu_j^{*}\text{ unrestricted in sign}.\\[5pt]
\text{3. Complementary slackness:}\quad &\lambda_i^{*}g_i(x^{*})=0.\\[5pt]
\text{4. Stationarity:}\quad &\nabla_xL(x^{*},\lambda^{*},\nu^{*})=0.
\end{aligned}$$

Stationarity, expanded:

$$\nabla f(x^{*})+\sum_{i=1}^{m}\lambda_i^{*}\nabla g_i(x^{*})+\sum_{j=1}^{p}\nu_j^{*}\nabla h_j(x^{*})=0.$$

::: keypoint
==All four conditions must hold together.==
:::

::: note
The next slide reads them in plain language.
:::

### The four KKT conditions in plain language
An inequality $g_i(x)\le0$ is **active** when $g_i(x)=0$, and **slack** when $g_i(x)<0$.

::: table
| condition | meaning | the one-bound example |
|---|---|---|
| **Primal feasibility** | The decision obeys the constraints. | $x\ge1$ |
| **Dual feasibility** | The inequality weights are non-negative. | $\lambda\ge0$ |
| **Complementary slackness** | A slack constraint has zero weight. | $x>1\Rightarrow\lambda=0$ |
| **Stationarity** | The objective and weighted constraint gradients sum to zero. | $2x-\lambda=0$ |
:::

Equality weights may have either sign.\
For $\min x^2$ with $x-1=0$, stationarity gives $2x+\nu=0$, so $\nu=-2$ at $x=1$.

::: keypoint
==Active does not mean positive weight.==
For $\min x^2$ subject to $x\ge0$, the optimum $x=0$ is active, but $\lambda=0$.
:::

::: note
A non-negative weight on g_i ≤ 0 gives a constraint reaction that points into the feasible set.
:::

### The KKT theorem — sufficient under convexity, necessary under Slater
Suppose $f$ and every $g_i$ are **convex**, and every $h_j(x)=a_j^\top x-b_j$ is **affine**.

::: cols c2
::: col Sufficient: KKT certifies an optimum
A KKT triple $(x^{*},\lambda^{*},\nu^{*})$ makes $x^{*}$ a **global minimiser**.

$$\text{KKT}\quad\Longrightarrow\quad\text{global optimality}.$$

This direction does **not** require Slater's condition.
:::
::: col.accent Necessary: an optimum has multipliers
Every global minimiser $x^{*}$ has multipliers that satisfy KKT under **Slater's condition**.

$$\text{global optimality}\quad\Longrightarrow\quad\text{KKT}.$$

Slater requires **some** $\bar x$ with all $g_i(\bar x)<0$ and $h_j(\bar x)=0$.\
For $x\ge1$, the point $\bar x=2$ serves.
:::
:::

::: keypoint
Convexity and Slater together make ==$x^{*}$ globally optimal exactly when suitable KKT multipliers exist.==
:::

::: small
A local minimum of a non-convex problem still has KKT multipliers under a constraint qualification.
A KKT point of a non-convex problem need not be a local minimum.
:::

::: note
The optimum itself may lie on the boundary; Slater only asks for some strictly feasible point. Reference: Boyd and Vandenberghe, Convex Optimization, §5.5.3. The proof of the sufficient direction follows the two examples.
:::

### Solving KKT for the example — complementary slackness gives two cases
For $\min x^2$ subject to $x\ge1$, the KKT conditions read:

$$x\ge1,\qquad\lambda\ge0,\qquad\lambda(1-x)=0,\qquad2x-\lambda=0.$$

::: cols c2
::: col Case 1: the bound is slack
Suppose $x>1$.\
Complementary slackness forces $\lambda=0$.

Stationarity then gives $2x=0$, so $x=0$.\
This contradicts $x>1$.

**Discard this case.**
:::
::: col.accent Case 2: the bound is active
Set $x=1$.\
Stationarity gives $2-\lambda=0$, so $\lambda=2$.

The candidate is feasible, $\lambda\ge0$, and $\lambda(1-x)=0$.

**All four conditions hold.**
:::
:::

::: keypoint
The equations give ==$x^{*}=1$ and $\lambda^{*}=2$.==
Convexity makes this point globally optimal, and Slater ensures that no optimum is missed.
:::

### Checking the four conditions at $x^{*}=1$ and $\lambda^{*}=2$
The Lagrangian of the example and its derivative:

$$L(x,\lambda)=x^2+\lambda(1-x) \qquad \frac{\partial L}{\partial x}=2x-\lambda$$

::: table
| question | KKT condition | check at $(x,\lambda)=(1,2)$ |
|---|---|---|
| **Is the setting allowed?** | Primal feasibility: $1-x\le0$ | $1-1=0\le0$ ✓ |
| **Is the weight non-negative?** | Dual feasibility: $\lambda\ge0$ | $2\ge0$ ✓ |
| **Does a slack constraint have zero weight?** | Complementary slackness: $\lambda(1-x)=0$ | $2(1-1)=0$ ✓ |
| **Do the gradients balance?** | Stationarity: $2x-\lambda=0$ | $2(1)-2=0$ ✓ |
:::

::: reveal
::: keypoint
All four checks pass, and ==for this convex problem they certify the global optimum.==
:::
:::

::: small
The pair $x=2$, $\lambda=4$ passes stationarity but fails complementary slackness.
:::

### KKT certifies the production decision — profit 8 is optimal
{math: compact}

The workshop minimises $-3x_1-2x_2$, and the proposed decision is $x^{*}=(0,4)$.

::: cols c2
::: col 1 · Check the constraints and find the zero weights
| constraint | value at the candidate | implication |
|---|---|---|
| $g_1=2x_1+x_2-4$ | $0$, active | Solve for $\lambda_1$. |
| $g_2=x_1-1$ | $-1$, slack | $\lambda_2=0$ |
| $g_3=-x_1$ | $0$, active | Solve for $\lambda_3$. |
| $g_4=-x_2$ | $-4$, slack | $\lambda_4=0$ |
:::
::: col.accent 2 · Solve the stationarity equations
Each partial derivative of $L$ is zero, with $\lambda_2=\lambda_4=0$:

$$\begin{aligned}
\text{In }x_2:\quad &-2+\lambda_1=0,\\
&\lambda_1=2.\\[6pt]
\text{In }x_1:\quad &-3+2\lambda_1-\lambda_3=0,\\
&\lambda_3=1.
\end{aligned}$$
:::
:::

::: keypoint
The multipliers $\lambda^{*}=(2,0,1,0)$ are non-negative, and all four conditions pass.
==Profit 8 is globally optimal.==
:::

::: small
The machine-time multiplier is 2.
An extra unit of machine capacity is worth 2 units of profit in this model.
:::

### Temperature example — the one-step heater problem with a known model
{sub: a shared teaching example · predict before the calculation is revealed}

The error is $x=-2$, and the dynamics are $x'=x+u$.\
The cost is $c(u)=(-2+u)^2+u^2$, with $0\le u\le2$.

**Predict:** does the optimum use none, half or all of the maximum command?

::: reveal
**Calculate and check.**\
$c'(u)=4u-4=0$ gives $u^*=1$.\
The command is feasible and $c''(u)=4>0$, so it is the unique global minimiser.\
Both bound multipliers are zero, and the cost is **2**.
:::

::: keypoint
The command stops short of 22°C, because the objective also charges for effort.
:::

::: note
This chapter knows the dynamics and the cost. Later chapters remove that knowledge one piece at a time.
:::

### Exercise — the heater limit becomes 0.5
{sub: work alone · reveal the answer only after writing one}

Replace only the upper bound by $u\le0.5$.\
Find the optimal command and the multiplier for $u-0.5\le0$.\
Check feasibility, the multiplier's sign, stationarity and complementary slackness.

::: reveal
**Check the answer.**\
The optimum is $u^*=0.5$, with cost $c=2.5$.\
The lower-bound multiplier is zero.\
Stationarity gives $(4u-4)+\lambda=0$, so $\lambda=2$.\
The upper constraint binds, and $\lambda(u-0.5)=0$.
:::

::: keypoint
A constrained optimum can have a nonzero objective gradient.
The constraint multiplier balances it.
:::

### KKT certifies a global optimum — the proof reuses the zero-gradient result
Let $f$ and every $g_i$ be convex, let every $h_j$ be affine, and let all four KKT conditions hold.\
Fix the multipliers and write $\ell(x)=L(x,\lambda^{*},\nu^{*})$.

::: cols c2
::: col 1 · Stationarity gives a minimum of the Lagrangian
$\ell$ is convex, because it sums convex $f$, non-negative multiples of convex $g_i$ and affine terms.

KKT gives $\nabla\ell(x^{*})=0$, so the unconstrained result gives:

$$\ell(y)\ge\ell(x^{*})\quad\text{for every }y.$$
:::
::: col 2 · Feasibility connects it to the actual cost
For feasible $y$, $\lambda_i^{*}g_i(y)\le0$ and $h_j(y)=0$, so $\ell(y)\le f(y)$.

At $x^{*}$, complementary slackness makes every $\lambda_i^{*}g_i(x^{*})=0$, and the equality terms are zero.\
Hence $\ell(x^{*})=f(x^{*})$.
:::
:::

**The two steps combine for any feasible $y$:**

$$f(y)\ \ge\ \ell(y)\ \ge\ \ell(x^{*})\ =\ f(x^{*}).$$

::: keypoint
==Every feasible point costs at least as much as $x^{*}$.==
This proves the sufficient direction of the KKT theorem.
:::

::: note
The same result follows from a longer gradient calculation: convexity of f gives f(y) ≥ f(x*) + ∇f(x*)ᵀ(y − x*); stationarity replaces the gradient term by −Σλᵢ∇gᵢ(x*)ᵀ(y − x*), since the affine hⱼ terms vanish for feasible y; convexity of gᵢ and λᵢ ≥ 0 bound this below by −Σλᵢ(gᵢ(y) − gᵢ(x*)); complementary slackness removes gᵢ(x*); and λᵢ ≥ 0 with gᵢ(y) ≤ 0 gives f(y) ≥ f(x*). The Lagrangian route on the slide is the same argument in two lines.
:::

### The multiplier is a shadow price — the saving per unit of relaxed bound
Now let the lower bound be $a$, and minimise $x^2$ subject to $x\ge a$.

::: cols c2
::: col
::: widget kkt-wall {"mode":"price"}
Move $a$ left to relax the bound.
The bound turns slack once $a<0$, and its multiplier drops to zero.
:::
:::
::: col Relax the bound from 1 to 0.9
**At $a=1$:** the best $x$ is 1, the cost is 1 and $\lambda=2$.

::: reveal
**At $a=0.9$:** the best $x$ is 0.9 and the cost is 0.81.\
The actual saving is **0.19**.
:::

::: reveal
**The multiplier predicts the saving:**

$$\lambda\times\text{relaxation}=2\times0.1=0.20.$$

==The multiplier is a local rate==, so the prediction is close to 0.19.
:::
:::
:::

::: reveal
::: keypoint
$\lambda$ is the **shadow price**, the improvement in the best cost per small unit of relaxation.
At $a=0$, the bound is active, but its multiplier is already zero.
:::
:::

### Duality — every multiplier gives a lower bound on the optimal cost
The proof used a function that lies below the cost on the feasible set.\
Fix **any** $\lambda\ge0$ and $\nu$, and minimise that function over all $x$, feasible or not.\
The result is the **dual function**:

$$d(\lambda,\nu)\;=\;\inf_x\,L(x,\lambda,\nu)$$

::: reveal
Any $\lambda\ge0$, any $\nu$ and any feasible $\tilde x$ satisfy:

$$d(\lambda,\nu)\;\le\;L(\tilde x,\lambda,\nu)\;=\;f(\tilde x)+\underbrace{\sum_i\lambda_i g_i(\tilde x)}_{\le\,0}+\underbrace{\sum_j\nu_j h_j(\tilde x)}_{=\,0}\;\le\;f(\tilde x)$$

The resulting inequality $d(\lambda,\nu)\le p^{*}$ is **weak duality**.\
A feasible decision gives an upper bound, and the multipliers give a lower bound.\
The dual problem seeks the highest lower bound, $d^{*}=\sup_{\lambda\ge0,\nu}d(\lambda,\nu)$.\
The difference $p^{*}-d^{*}\ge0$ is the **duality gap**.
:::

::: reveal
::: small
A convex problem with a constraint qualification has zero gap, so the dual optimum certifies the primal one.
:::
:::

::: note
Any dual point gives a lower bound on the optimal cost, even when the primal problem is not solved. The bracket is the practical value of duality. With additional differentiability and regularity conditions, the KKT system also gives sensitivities of the solution, which the optimisation layers of Act 4 use; that question is separate from optimality.
:::

### Duality on the example — the upper and lower bounds meet at 1
For $\min x^2$ subject to $x\ge1$, completing the square in the Lagrangian gives:

$$L(x,\lambda)=x^2+\lambda(1-x)=\left(x-\frac{\lambda}{2}\right)^2+\lambda-\frac{\lambda^2}{4}.$$

The minimum over real $x$ is at $x=\lambda/2$, so $d(\lambda)=\lambda-\lambda^2/4$ for $\lambda\ge0$.

::: cols c2
::: col A feasible decision gives an upper bound
The point $x=1$ is allowed and costs $f(1)=1$.

The best possible cost cannot be higher:

$$p^{*}\le1.$$
:::
::: col.accent The KKT multiplier gives a lower bound
The multiplier $\lambda=2$ is allowed and gives $d(2)=1$.

Weak duality says the cost cannot be lower:

$$p^{*}\ge1.$$
:::
:::

::: keypoint
==$1\le p^{*}\le1$, so $p^{*}=1$.==
The dual bound is the KKT certificate in another form.
:::

### Check — the multiplier of a slack constraint
{q: 3}

::: quiz An inequality constraint is *slack* at the optimum, so it holds strictly, not at its boundary.<br>What do the KKT conditions say about its multiplier $\lambda$?
- $\lambda > 0$, and it measures how far the constraint is from its boundary
- $\lambda$ is undetermined by the KKT conditions
- =$\lambda = 0$
- $\lambda < 0$, since the constraint pushes the optimum outward
The equation $\lambda g(x^{*})=0$ with $g(x^{*})<0$ forces $\lambda=0$. The converse is false, because a zero multiplier does not prove that a constraint is slack. A zero multiplier means no first-order change in the optimal value. It does not guarantee the same optimiser after a finite relaxation.
:::

## Act 4 — when the problem is not convex
{short: ACT 4, num: Act 4}

**Q4.** Real problems are rarely convex, so the method builds convex problems around the current point.

### Successive convexification — solve a sequence of convex approximations
{q: 4}

::: qstrip
:::

Real engineering problems usually have non-convex objectives and non-convex constraints.\
One strategy ==solves a sequence of local convex approximations==.\
Each proposed step is then evaluated in the original problem.

::: reveal
The local convex model at the iterate $x^{(k)}$, with a chosen $B_k\succeq0$:

$$m_k(x) = f(x^{(k)}) + \nabla f(x^{(k)})^\top (x - x^{(k)}) + \tfrac12 (x-x^{(k)})^\top B_k (x-x^{(k)})$$

Convex approximations replace the constraints.\
A ==trust region== $\lVert x - x^{(k)}\rVert \le \rho_k$ keeps the step where the model is accurate.
:::

::: reveal
::: keypoint
==The approximation is trusted only near the current point.==
The method usually converges to a stationary point, not to a global optimum.
:::
:::

### Trust-region successive convex programming — the algorithm
::: algorithm Trust-region SCP | input feasible $x^{(0)}$, radius $\rho_0>0$, tolerance $\epsilon$, threshold $0<\eta<1$; output a stationary point
[initialise] $k\leftarrow0$
[repeat]
  [model] $m_k\leftarrow$ the convex model with $B_k\succeq0$ and convex inner constraints
  [solve] $\hat x\leftarrow\argmin m_k(x)$ subject to those constraints and $\lVert x-x^{(k)}\rVert\le\rho_k$
  [predict] $\mathrm{pred}\leftarrow m_k(x^{(k)})-m_k(\hat x)$ // stop and report stalling if not positive
  ! [ratio] $r_k\leftarrow\red{[f(x^{(k)})-f(\hat x)]\,/\,\mathrm{pred}}$
  [accept] if $r_k\ge\eta$: $x^{(k+1)}\leftarrow\hat x$ // otherwise $x^{(k+1)}\leftarrow x^{(k)}$ and $\rho$ shrinks
  [grow] if $r_k>0.75$ and $\hat x$ lies on the boundary: $\rho_{k+1}\leftarrow2\rho_k$
  [move] $k\leftarrow k+1$
[until] $x^{(k)}$ is feasible and $\lVert x^{(k)}-\Pi_D(x^{(k)}-\nabla f(x^{(k)}))\rVert\le\epsilon$ // $\Pi_D$ projects onto the box $D$
---
a rejected step changes nothing, so it never shows convergence by itself
:::

::: note
The ratio test measures whether the convex model can be trusted at the proposed step. Trust grows where the model predicts well and shrinks where it does not. General constraint linearisations need a feasibility or merit-function strategy. Lecture 10's TRPO limits a policy update with a KL constraint on the same principle, with a different step-selection procedure. The demo on the next slide runs this box on a one-dimensional problem with bounds.
:::

### The trust region, iterated — the ratio test decides each step
::: widget trust-region
The widget runs the box on a one-dimensional problem with bounds.
A poor ratio rejects the step and shrinks the interval.
Strong agreement at the boundary enlarges it.
:::

::: note
The boxed problem uses a projected-gradient stopping test, so a boundary optimum is recognised. Lecture 10 applies the same idea of limiting an update through a KL constraint in TRPO, with a different step-selection procedure.
:::

### Wind-farm layout — the wakes make the layout a joint decision
::: cols c2
::: col
::: figure windfarm-wakes | 510
The photograph shows visible wakes behind offshore turbines.
:::
:::
::: col The decision in the photograph
A turbine leaves slower, more turbulent air behind it.\
Downstream turbines therefore see a weaker inflow.

**Variables:** the turbine coordinates $l=(l_1,\ldots,l_N)$.

**Objective:** the expected farm power, with wakes.

**Constraints:** the installation boundary and a minimum separation $d_{\min}$.

::: reveal
One turbine's move changes the power of several others.\
==The layout must be optimised as one system.==
:::
:::
:::

::: note
The photograph is from the source deck, slide 43, which credits WindAction.
:::

### The wind-farm case in four questions
| question | wind-farm decision |
|---|---|
| What do we choose? | Turbine locations, subject to site and separation constraints. |
| What do we value? | Predicted power over stated wind scenarios. |
| Why is it difficult? | Moving one turbine changes wakes and other turbines' outputs. |
| What does the algorithm check? | A local convex subproblem proposes a step, and the original model judges it. |

::: keypoint
The next slides build the wake model, the convex subproblem and the result.
==First state the decision, the objective, the constraints and the validation.==
:::

### Wind farm · A wake model turns the layout into a power prediction
::: cols c2
::: col
::: figure wake-cross-section | 455
Turbine $j$ is upstream of turbine $i$.
$d_{ij}$ is the downstream distance, and $r_{ij}$ the radial offset.
:::
:::
::: col The wake-deficit profile
The source uses a smooth profile for the wake deficit:

$$\delta u(d,r)=2\alpha\left(\frac{R_0}{R_0+\kappa d}\right)^2 e^{-\left(\frac{r}{R_0+\kappa d}\right)^2}$$

$R_0$ is the rotor radius.\
$\kappa$ sets the spread, and $\alpha$ sets the extraction.\
Behind one upstream turbine, the local speed is $U(1-\delta u)$.

::: reveal
A larger $d$ spreads and weakens the wake.\
A larger $|r|$ moves the turbine away from the wake's centre.
:::
:::
:::

::: note
Source deck, slide 44. Several wakes are combined after each one is computed this way. The optimiser uses these geometry-dependent changes in its power calculation.
:::

### Wind farm · Distance weakens one wake, but several wakes add up
::: cols wide-l
::: col Wake recovery with distance
::: figure wake-recovery | 620
The wake widens, and its central deficit decreases downstream.
:::

The profiles sit at $5D$, $7D$ and $9D$ downstream.\
$D=2R_0$ is the rotor diameter.\
More spacing helps this pair, but the site boundary limits the spacing.
:::
::: col Several upstream neighbours
::: figure wake-superposition | 285
Several upstream wakes can reach turbine $i$.
:::
:::
:::

::: reveal
::: keypoint
The power $P_i(l;U,\theta)$ depends on the ==whole layout and the wind scenario==, not only on the nearest neighbour.
:::
:::

### Wind farm · Wind direction and speed set the scenario weights
::: cols c2
::: col Direction frequencies
::: figure wind-rose | 325
The wind rose, a polar histogram, gives each direction's frequency.
:::
:::
::: col Speeds within one direction
::: figure wind-speed-distributions | 465
Each direction has its own Weibull density, a standard speed model.
:::
:::
:::

::: reveal
A frequent direction receives more weight.\
Its speed distribution sets how much power that direction supplies.
:::

::: note
Source deck, slide 45. The wind rose and the conditional speed distributions play different roles in the weights.
:::

### Wind farm · The expected power weights each wind scenario by its probability
::: figure wind-joint-distribution | 720
The figure shows the joint density of wind direction and speed.
:::

The bin probabilities, with speed bin $a$ and direction bin $b$:

$$\pi_{ab}=\Pr(\theta\text{ in bin }b)\Pr(U\text{ in bin }a\mid\theta\text{ in bin }b),\qquad \sum_{a,b}\pi_{ab}=1.$$

::: reveal
::: small
Each weight is a bin's probability mass, the integral of the density over the bin.
Strong but rare winds need not dominate the expected objective.
:::
:::

::: note
The weights are bin masses, not density heights, which matters when bins differ in width.
:::

### Wind farm · The layout problem — maximise the expected power
{math: compact}

Let $l_i\in\R^2$ be the position of turbine $i$.\
The fitted wind distribution and the wake model are fixed inputs:

$$\max_l\ F(l),\qquad F(l)=\sum_{a,b}\pi_{ab}\sum_{i=1}^{N}P_i(l;U_a,\theta_b).$$

$$\text{s.t.}\quad \lVert l_i-l_j\rVert_2\ge d_{\min}\quad(i<j),\qquad \underline c\le Cl\le\bar c.$$

::: reveal
The linear constraints encode the site.\
The separation constraint excludes a ball around each neighbour, so it is non-convex.\
The wake-coupled objective is also non-concave in general.\
Maximising $F$ is minimising $-F$, so the standard form still applies.
:::

::: reveal
::: keypoint
A known expectation is an ordinary objective, and its difficulty here is ==geometry==.
Lecture 2 adds uncertainty about the fitted model itself.
:::
:::

::: note
d_min denotes the same prescribed distance in the original problem and in every subproblem.
:::

### Wind farm · A convex inner region keeps turbines out of the exclusion zones
::: figure wind-spacing-convexification | 760
Pink discs exclude positions too close to a neighbour.
The green polygon is a conservative convex region.
The blue boxes limit each move.
:::

::: reveal
::: small
The picture fixes the neighbours to show one turbine's allowed motion.
The joint algorithm moves both turbines of each pair and keeps the separation $d_{\min}$.
:::
:::

::: note
Source deck, slide 49. The linear constraints should preserve the original separation, not quietly replace it with a smaller distance.
:::

### Wind farm · A linear spacing constraint that never violates the separation
{math: compact}

Write $\delta_{ij}=l_i-l_j$, and write $\delta_{ij}^{(k)}=l_i^{(k)}-l_j^{(k)}$ at the current iterate.\
The convex norm has a global affine lower bound whenever $\delta_{ij}^{(k)}\ne0$:

$$\lVert \delta_{ij}\rVert_2\ \ge\ \frac{(\delta_{ij}^{(k)})^\top \delta_{ij}}{\lVert \delta_{ij}^{(k)}\rVert_2}.$$

::: reveal
The subproblem therefore enforces the linear constraint:

$$ (\delta_{ij}^{(k)})^\top \delta_{ij}\ \ge\ d_{\min}\lVert \delta_{ij}^{(k)}\rVert_2. $$

Its left side is linear in the new positions.\
The lower bound then gives $\lVert \delta_{ij}\rVert_2\ge d_{\min}$ for every point that satisfies it.
:::

::: reveal
::: keypoint
This is an ==inner approximation==.
It may exclude useful layouts, but it never admits a layout that violates the separation.
:::
:::

::: note
The current feasible layout remains allowed, so the subproblem is never empty.
:::

### Wind farm · A concave local power model gives a convex subproblem
{math: compact}

This is a maximisation, so the curvature model must be negative semidefinite, $H_k\preceq0$.\
The local power model, with $s=l-l^{(k)}$:

$$m_k(l)=F(l^{(k)})+\nabla F(l^{(k)})^\top s+\tfrac12 s^\top H_k s.$$

The convex subproblem:

$$\begin{aligned}
\max_l\quad &m_k(l)\\
\text{s.t.}\quad &(\delta_{ij}^{(k)})^\top(l_i-l_j)\ge d_{\min}\lVert \delta_{ij}^{(k)}\rVert_2,\\
&\underline c\le Cl\le\bar c,\qquad \lVert l-l^{(k)}\rVert_\infty\le\rho_k.
\end{aligned}$$

::: reveal
::: small
The box trust region keeps the subproblem a QP.
The equivalent minimisation of $-m_k$ has a positive semidefinite Hessian and linear constraints.
The original $F$ stays non-concave.
:::
:::

::: note
An arbitrary approximate Hessian would not give a convex subproblem. All inequalities are non-strict, so the boundary is available to the solver.
:::

### Wind farm · The ratio test accepts a step only when the power model predicted it
{math: compact}

Let $\hat l$ solve the subproblem, and compare the actual gain with the predicted gain:

$$\mathrm{pred}=m_k(\hat l)-F(l^{(k)}),\quad \mathrm{ared}=F(\hat l)-F(l^{(k)}),\quad r_k=\frac{\mathrm{ared}}{\mathrm{pred}}.$$

::: reveal
- Form the ratio only when the predicted gain is positive and numerically meaningful.
- Accept the step when $r_k\ge\eta$, for a threshold $0<\eta<1$.
- Otherwise keep the current layout and shrink the radius.
- Increase the radius only after strong agreement at the trust-region boundary.
:::

::: reveal
::: keypoint
A rejected step changes no coordinates, so ==zero movement after a rejection is not convergence.==
A tiny radius with a large first-order residual signals stalling.
:::
:::

### Wind farm · The optimised layout breaks the repeated wake alignments
::: cols c2
::: col
::: figure wind-layout-result | 510
Blue squares are the initial positions, and red circles the optimised ones.
Coordinates are in rotor diameters $D$.
:::
:::
::: col The displacement pattern
The optimiser perturbs a regular initial grid inside the site.\
The moves break the chains of upstream and downstream turbines for common wind directions.

::: reveal
The layout is the **decision**, not the proof of success.\
It must be evaluated with the same wind scenarios and power model as the initial layout.
:::
:::
:::

::: note
Source deck, slide 50. These are the source study's reported layouts, not a new simulation. The separation and boundary constraints are checked separately. The derivation uses d_min throughout so that the separation requirement is carried consistently through each step.
:::

### Wind farm · The reported efficiency rises, then levels off
::: cols c2
::: col
::: figure wind-efficiency-history | 510
The plot shows the farm's efficiency against the iteration.
Efficiency is the expected power over the same turbines' power without wakes.
:::
:::
::: col What the curve supports
The efficiency rises from about **0.69 to 0.77**.\
Most of the gain comes early, and a plateau follows.

::: reveal
The curve shows improvement in this modelled case.\
A plateau does not prove global optimality.\
A modelled efficiency is not a measured gain in a real farm.
:::
:::
:::

### Wind farm · A better average does not improve every wind direction
::: figure wind-direction-efficiency | 960
The plot shows the efficiency by wind direction, blue for the initial layout and red for the optimised one.
:::

::: reveal
Several deep troughs become shallower, and some peaks fall.\
The optimiser trades power between directions according to their probabilities.\
The weighted average rises, but not every direction improves.
:::

::: reveal
::: keypoint
The case runs the whole loop: ==state the decision, keep feasibility, solve local models, evaluate the layout.==
Convex subproblems do not make the original problem convex.
:::
:::

### An LP inside a policy — LPMARL turns learned scores into task weights
::: figure lpmarl-pipeline | 740
LPMARL is multi-agent reinforcement learning with an LP inside the policy.
A learned score network feeds the LP, and each agent's policy reads its task weights.
:::

Optimisation problems also sit inside learned models.\
Learned scores $c_{ij}$ enter an LP, and its weights $z_{ij}$ guide the agents:

$$\begin{aligned}
\max_{z\ge0}\quad &\sum_{i,j}c_{ij}z_{ij}\\
\text{s.t.}\quad &\sum_j z_{ij}=1\quad\forall i,\qquad \sum_i c_{ij}z_{ij}\le k_j\quad\forall j.
\end{aligned}$$

::: reveal
::: small
Each row of $z$ sums to one, but it can split across tasks.
$k_j$ bounds a ==weighted total==, not the number of assigned agents.
A hard assignment needs a discrete decision or a decoding rule that keeps feasibility.
:::
:::

::: note
Source deck, slide 36. The core KKT argument is complete; this and the following slides apply it to learned models. The figure shows each agent's policy conditioned on the LP's task weights.
:::

### An allocation LP need not return a matching
Take one agent and two tasks, with $c=(2,1)$ and $k=(1,1)$.\
The weighted-capacity model becomes:

$$\max\ 2z_1+z_2\qquad\text{s.t.}\quad z_1+z_2=1,\quad 2z_1\le1,\quad z_2\le1,\quad z\ge0.$$

::: reveal
The optimum is $z=(\tfrac12,\tfrac12)$, with value $1.5$.\
The only feasible hard assignment is $(0,1)$, with value $1$.\
==The relaxation is fractional even at its best vertex.==
:::

::: reveal
**Integrality holds for count capacities.**\
A standard bipartite assignment uses **count capacities** $\sum_i z_{ij}\le k_j$ with integer $k_j$.\
Such a model, with row sums of one and $z\ge0$, has an integral optimal vertex when it is feasible.\
Ties can still admit fractional optimal mixtures.
:::

::: note
Arbitrary weighted capacities lose this structural guarantee, which is why the LPMARL relaxation above is fractional.
:::

### Training through an optimisation layer needs a derivative of the solution
::: figure lpmarl-training | 1020
The learned coefficients change the optimisation problem.
Its solution changes the actions that the critic, a learned value function, scores.
:::

The chain rule takes the training objective $J$ back to the network parameters $\theta$:

$$\frac{\mathrm d J}{\mathrm d\theta}=\frac{\partial J}{\partial z^{*}}\,\frac{\partial z^{*}}{\partial c}\,\frac{\partial c}{\partial\theta}$$

::: reveal
::: small
The chain rule needs the middle sensitivity $\partial z^{*}/\partial c$.
An exact LP's optimal vertex stays fixed as $c$ changes, and then it jumps.
A differentiable layer therefore needs ==regularisation, smoothing or a derivative convention.==
:::
:::

::: note
Source deck, slide 37. Each agent reads its row of allocation weights. An exact discrete argmax does not supply useful gradients automatically. The weighted model of the previous slides also changes its feasible region through c.
:::

### OptNet in one dimension — the layer's output is an optimal decision
{sub: Amos and Kolter, "OptNet: Differentiable Optimization as a Layer in Neural Networks" · ICML 2017}

::: paper
- Why it is here | It shows how a network trains through the solution of a QP.
- What it is | A network layer that solves a QP and differentiates the solution through the KKT conditions.
- Why it matters | A prediction can then be trained on the quality of the decision.
:::

A network predicts $c$, and the layer solves a constrained decision:

$$z^*(c)=\argmin_{z\ge0}\tfrac12(z-c)^2=\max(c,0).$$

| predicted input | optimal decision | sensitivity away from the boundary |
|---|---|---|
| $c=-1$ | $z^*=0$ | $dz^*/dc=0$, because the constraint binds |
| $c=2$ | $z^*=2$ | $dz^*/dc=1$, because the constraint is inactive |

::: keypoint
The gradient of the task loss runs back through the ==optimal decision== to the network.
The solution map has a kink at $c=0$, so differentiability needs conditions.
:::

::: note
A worked step: if the desired decision is 3, the task loss is L = ½(z* − 3)². At c = 2, dL/dc = (2 − 3)(1) = −1. A gradient step of size 0.1 moves c to 2.1, and the decision loss falls from 0.5 to 0.405. The next slide states the conditions for differentiability. Paper: https://proceedings.mlr.press/v70/amos17a.html
:::

### Differentiating the KKT system needs a nonsingular Jacobian
Collect the primal variables and the multipliers into $y=(z,\lambda,\nu)$, and write the KKT system as $F(y,c)=0$.\
The implicit function theorem then gives the sensitivity, if $F$ is differentiable and its Jacobian in $y$ is nonsingular:

$$\frac{\mathrm d y^{*}}{\mathrm d c}=-\left(\frac{\partial F}{\partial y}\right)^{-1}\frac{\partial F}{\partial c}.$$

::: reveal
Convexity makes a KKT solution globally optimal.\
Convexity alone gives neither uniqueness, nor a nonsingular KKT system, nor smooth dependence on the data.
:::

::: reveal
::: small
A stable local minimum of a non-convex problem also has a correct local sensitivity.
LP layers usually add quadratic or barrier regularisation to obtain useful sensitivities.
:::
:::

::: note
This is an advanced derivation, optional on a first reading. Regularisation and active-set regularity are additional issues. A local sensitivity of a non-convex problem need not describe the global optimum. LP layers: Mandi and Guns, NeurIPS 2020, https://papers.nips.cc/paper_files/paper/2020/file/51311013e51adebc3c34d2cc591fefee-Paper.pdf
:::

### Input-convex networks — convexity imposed on a learned model
{sub: Amos, Xu and Kolter, "Input Convex Neural Networks" · ICML 2017}

::: paper
- Why it is here | The heater-placement case needs a learned model whose control problem stays convex.
- What it is | A network constrained to be convex in selected inputs, with free parameters.
- Why it matters | A learned dynamics model can keep the inner control problem convex.
:::

::: reveal
A convex predictor alone is not enough.\
A nonlinear dynamics equality $x_{t+1}=f(x_t,u_t)$, with state $x_t$ and control $u_t$, defines a non-convex set in general.\
Check the **whole objective and every remaining constraint** after the dynamics are eliminated.
:::

::: reveal
::: keypoint
==Learn a useful function, and keep the structure that the downstream decision problem needs.==
:::
:::

::: note
OptNet and differentiable convex layers (Agrawal et al., 2019) make an optimisation problem part of a trainable network. Composing a convex predictor with an arbitrary cost can destroy convexity, so the check is on the reduced problem in the control variables.
:::

### Heater placement — the layout changes the control problem
{sub: a design problem on heat diffusion}

::: figure heat-diffusion-system | 960
Heater inputs $u_t$ inject heat into a field.
Diffusion changes the sensor temperatures from $o_t$ to $o_{t+1}$.
:::

::: reveal
::: small
Sensors observe the temperature at a few locations, not the whole field.
The model predicts how today's heating changes later observations.
A heater's location changes that response, so it also changes the controller's task.
:::
:::

::: note
Source deck, slide 26.
:::

### Design is chosen once, and heating is chosen at every step
::: cols c2
::: col
::: figure heater-sensor-layout | 330
Red squares are heater locations $p_i$, and grey circles are sensor locations $q_j$.
:::
:::
::: col Two decisions, two time scales
**Design variables:** heater coordinates $p$ in an installation region.

**Operation variables:** heat inputs $u_0,\ldots,u_{T-1}$ in their bounds.

**Objective:** track the target temperatures at a low heating cost.

::: reveal
A fair comparison of two layouts optimises the heating schedule for **each** layout.\
A poor controller must not make a good design look bad.
:::
:::
:::

### Bilevel design — evaluate a layout through its best operation
{math: compact}

Fix the initial condition and the design $p$.\
$J_p(u)$ is the cost of rolling out the dynamics under the input sequence $u$.\
The symbol $x_t$ is the state of the heated field, not the decision.\
The bilevel problem for one operating scenario:

$$\begin{aligned}
\min_{p\in\mathcal P}\quad &J_p\big(u^{*}(p)\big),\\
u^{*}(p)\in\argmin_{u\in\mathcal U_p}\quad &J_p(u),\\
J_p(u)=\sum_{t=0}^{T-1}\mathcal L(x_{t+1},u_t;p),\quad &x_{t+1}=f(x_t,u_t;p).
\end{aligned}$$

::: reveal
The source averages this evaluation over several target scenarios.\
Each outer design update therefore needs several inner control solves.\
Stable inner solutions give sensitivities, which show how a small heater move changes the best cost.
:::

::: reveal
::: small
Convex inner problems make the operation optima certifiable.
The outer design problem can stay non-convex.
The surrogate can still be wrong about the physical plant.
:::
:::

::: note
Source deck, slides 24–27. The three statements in the small text are separate questions.
:::

### The graph model separates the operation inputs from the geometry
::: figure icgnn-architecture | 930
Sensor and heater histories feed a graph neural network, or GNN.
Convex subnetworks for the inputs make it an input-convex GNN, or ICGNN.
:::

::: reveal
::: small
A fixed layout defines the inner problem.
Its reduced cost $J_p(u)$ and its set $\mathcal U_p$ must be checked for convexity over the whole horizon.
The architecture gives part of this argument, and the objective and constraints give the rest.
:::
:::

::: note
Source deck, slide 27. The convexity check includes the conditions needed when the model's outputs are composed over time.
:::

### A design update combines several control solves
::: figure icgnn-procedure | 880
The procedure builds the layout graph and solves $K$ operating scenarios.
Their implicit sensitivities then update the heater positions.
:::

::: reveal
::: small
A valid implicit derivative needs a well-solved, regular inner problem.
It is a sensitivity of the **surrogate** problem.
The resulting layout must still be tested on the physical dynamics.
:::
:::

::: note
Source deck, slide 27. This procedure separates optimisation over operations from optimisation over geometry.
:::

### What convexity certifies in the inner problem
::: figure icgnn-compare | 970
The table compares a joint search, an implicit solve with a GNN, and an implicit solve with an input-convex model.
:::

::: reveal
::: small
KKT certifies global optimality only for a differentiable convex inner problem.
A regular local minimum of a non-convex problem can still be differentiated correctly.
Neither column shows model accuracy or a globally optimal outer design.
:::
:::

::: note
Source deck, slide 25. Read the table's last row narrowly.
:::

### A lower predicted cost can hide a worse design
::: figure icgnn-results | 770
The plot shows the predicted and the true cost of each model's layout.
:::

::: reveal
::: small
The linear surrogate's predicted cost falls, but its true cost rises from **0.0706 to 0.1305**.
An optimisation result must survive evaluation on the true dynamics.
:::
:::

::: note
Source deck, slide 28. The final reported costs are 0.0391 for GNN and 0.0319 for ICGNN. The experiment illustrates evaluation on the true dynamics; it is not a universal ranking of model classes.
:::

### Surrogates compared under one optimiser — the linear model is worst
::: figure heater-surrogate-comparison | 950
The linear, GNN and ICGNN surrogates all use implicit differentiation.
:::

::: reveal
The vertical axes show the true design cost on a log scale, and lower is better.\
The panels vary the sensor count, and the horizontal axes the heater count.\
The linear model is worse in every plotted setting.
:::

::: reveal
::: keypoint
A fixed optimiser isolates the contribution of the ==learned surrogate.==
The ordering is empirical, not guaranteed by convexity.
:::
:::

::: note
Source deck, slide 28. The gap between GNN and ICGNN is smaller, and it varies with the setting.
:::

### Optimisers compared on one surrogate — the implicit method is competitive
::: figure heater-optimizer-comparison | 950
CMA-ES, a single-level solve and implicit differentiation all use the ICGNN surrogate.
:::

::: reveal
The model class is fixed, so the differences come from the optimisation procedure.\
The implicit approach is competitive in every plotted setting.\
The error bars and the log scale matter when judging a difference.
:::

::: reveal
::: keypoint
A fixed surrogate isolates the contribution of the ==optimiser.==
:::
:::

::: note
Source deck, slide 28. CMA-ES is a gradient-free evolution strategy. The single-level solve treats layout and operation as one problem. The ordering is empirical, so each decision is judged on the true cost. Lecture 5 develops the failure in which an optimiser exploits a surrogate's errors.
:::

### Check — what a trust region is for
{q: 4}

::: quiz Why does a trust-region method bound the size of its step?
- To keep the iterate inside the feasible set
- To guarantee the objective decreases monotonically
- To make each iteration cheaper to compute
- =Because the local model is only a good approximation nearby, so the step must stay where the model can be believed
The method builds a simple model of $f$ around the current point, usually a quadratic. The model is accurate only in a neighbourhood, so the step is capped at a radius. The radius grows or shrinks with the model's last prediction. Lecture 10 limits a policy update with a KL constraint on the same principle.
:::

## Closing
{short: CLOSING}

A decision can now be stated, and a convex one can be proved solved.\
Lecture 2 drops the assumption of a fixed model.

### Lecture 1 fixed the model, and Lecture 2 makes it uncertain
::: table center
|   | model-based | data-driven |
|---|---|---|
| **static, single** | ==optimisation *(Lecture 1 ✓)*== | Bayesian and learned optimisation *(Lectures 2–6 →)* |
:::

::: reveal
This lecture states a decision, certifies a convex optimum, and improves a non-convex problem with convex subproblems.\
The cases fitted models and wind distributions, but each optimisation treated them as fixed.

::: keypoint
==The chosen model and its coefficients defined one optimisation problem.==
:::
:::

::: reveal
::: small
Lecture 2 inherits the template `min f s.t. g ≤ 0` and asks what data says about its unknown parameters.
It represents the uncertainty of the fit as a belief and updates the belief with observations.
:::
:::

::: note
A fixed surrogate or one fitted distribution hides the uncertainty about that fit.
:::

### Notation — the symbols of this lecture
{sub: and where they differ from Lecture 0}
::: table center
| Symbol | Meaning | Symbol | Meaning |
|---|---|---|---|
| $x,\ x^{*};\ D,\ X;\ p^{*}$ | decision, optimum; domain, feasible set; optimal value | $\lambda_i,\ \nu_j;\ L,\ \ell;\ d,\ d^{*}$ | multipliers; Lagrangian; dual function, best bound |
| $f,\ g_i,\ h_j;\ m,\ p$ | cost, inequality and equality constraints; their counts | $x^{(k)},\ m_k,\ B_k,\ \rho_k$ | SCP iterate, model, curvature, radius |
| $C(x^{*}),\ T,\ y,\ t$ | first-order condition, tangent, test point, step | $r_k,\ \eta,\ \epsilon,\ \Pi_D$ | ratio, threshold, tolerance, projection |
| $c,\ a_i,\ b_i,\ P,\ q;\ t,\ s_i$ | LP and QP data; epigraph and slack variables | $l_i,\ N,\ d_{\min},\ \delta_{ij};\ D$ | position, count, spacing, offset; rotor diameter |
| $x_c,\ r;\ \mathbf A;\ \bar c,\ \Sigma,\ \gamma$ | centre, radius; matrix; mean cost, covariance, risk weight | $d_{ij},\ r_{ij};\ \alpha,\ \kappa,\ R_0$ | wake distance, radial offset; wake constants |
| $\mathcal E_i,\ \bar a_i,\ P_i;\ \eta,\ \Phi^{-1}$ | uncertainty set, centre, shape; probability, normal quantile | $U,\ \theta;\ \pi_{ab};\ F$ | wind speed, direction; bin weight; expected power |
| $u,\ c(u);\ a$ | heater command, its cost; a relaxed bound | $c_{ij},\ z_{ij},\ k_j;\ J,\ \theta$ | LP scores, weights, capacities; loss, parameters |
| $p,\ q_j;\ u_t,\ x_t,\ o_t$ | heater and sensor positions; input, state, reading | $J_p,\ \mathcal U_p,\ K$ | design cost, inner set, scenario count |
:::

::: note
Lecture 0 wrote the turbine positions as a bold x and the power as P_i(x; θ, U); this lecture writes l and P_i(l; U, θ), because x is the generic decision here. Clashes to say aloud: the robust and chance constraints write their coefficient rows a_i and b_i, as the LP does, so g_i and h_j stay the constraint functions of the standard form. η is the chance constraint's probability and the trust region's acceptance threshold. D is the allowed domain, the box in the stopping test and the rotor diameter. d is a feasible direction, the dual function and, with indices, the wake distance; δ_ij is the turbine-pair offset so that it does not collide with d_ij. t is the epigraph variable, the step fraction of the necessary proof and, as a subscript, time. r is the Chebyshev radius, the radial offset r_ij and, as r_k, the ratio. c is the LP cost, the centre of the kkt-point polygon, the OptNet input and the LPMARL score. P is the QP curvature, P_i the QCQP curvature, the ellipsoid shape and the turbine power, and bold P a probability. θ is the wind direction and the network parameters; p is the equality count, the optimal value p* and the heater layout; k is the iteration and k_j a capacity; z is a substitution variable, the LP weight and the OptNet decision; F is the expected power and the KKT system F(y, c); x_t is a state, not a decision, in the ICNN and heater slides.
:::

### Optimisation turns a decision into mathematics, and convexity makes the answer provable.
{layout: standout}

A problem has an objective to minimise, variables to choose and limits to respect.

### Questions?
{layout: standout}

Two pieces return all term.\
The standard form underlies every later objective.\
The trust region returns in surrogate optimisation and in trust-region RL.
