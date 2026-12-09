---
ch: 4
title: Bayesian Optimization
subtitle: A belief chooses the next experiment
tagline: The first policy in the course is a rule that turns a belief into an action
blurb: >-
  A Gaussian process carries uncertainty about an expensive unknown function. An acquisition
  function turns that uncertainty into the next experiment. This rule is the first policy in the
  course, and its exploration–exploitation dilemma returns in every later chapter.
course: IE437 · Data-Driven Decision Making and Control
author: Jinkyoo Park
institute: KAIST
cube:
  stages: static
  model: data-driven
  agents: single agent
inherits: structured belief, and a prior over functions (Lecture 3)
handoff: the acquisition policy — the seed of an RL policy — and the bandit (Lecture 5)
questions:
  - Model an unknown f?
  - What is a GP?
  - Where next?
  - What lies beyond?
---

### Bayesian Optimization
{layout: title}

### Lectures 2 and 3 built a belief but never used it to choose
| Lectures 2 and 3 | This lecture |
|---|---|
| A belief is updated from data that someone else collected. | The belief chooses the next expensive measurement. |

::: keypoint
The objective is unknown, and each measurement of it is expensive.
==A GP belief and an acquisition rule decide where to measure next.==
:::

::: note
Lectures 2 and 3 supplied probability models and conditional updates; their data always arrived from outside. Here the learner picks the input it measures. Fit a GP, choose with an acquisition rule, measure, update, and weigh each choice against the budget. Bring from Lectures 2 and 3: Gaussian conditioning, the posterior predictive and regression.
:::

### Learning route — four acts and the frontier
::: lede
Act 1 carries a distribution over the unknown function.
Act 2 builds that distribution as a Gaussian process.
Act 3 turns the posterior into the next query.
Act 4 links the loop to bandits, contexts, constraints and several objectives.
The frontier names three limits of the loop and the research on each.
:::

::: reveal
::: keypoint
The temperature thread of Act 3 follows four steps: predict, calculate, reveal and check, then change one condition.
==Complete the core calculation before reading the research extensions.==
:::
:::

::: note
First pass: follow the idea (GP update, acquisition choice, evaluate, update again). Then work without the solution: choose the next experiment from a stated acquisition rule and weigh it against the budget. Multi-output kernels (end of Act 2) and the computation of EHVI beyond two objectives (end of Act 4) can be read later. Until 2026-12-08 the deck ended with an appendix and an extensions section; both were dissolved into the body: the GP posterior and kernel backups were already taught in Act 2, the EI closed form became a stepped slide after EI, the bandit toolkit a table in Act 4, the multi-output slides moved to the end of Act 2 where the source has them, Computing EHVI after HVPI, the GP-and-network table to the frontier, and the reading guide to the Closing.
:::

## Act 1 — a belief over an unknown function
{short: ACT 1, num: Act 1}

**Q1.** Each evaluation of $f$ is expensive, so $f$ cannot be probed everywhere.\
A distribution over the possible functions takes the place of the missing formula.

### The setting — f is unknown, and each evaluation is expensive
::: lede
Lecture 1 evaluated the objective freely and used its mathematical structure.
Here each evaluation is expensive, and the objective has no formula and no gradient.
:::

$$x^* = \argmax_x f(x), \qquad f \text{ \hl{unknown} and \hl{expensive}}$$

::: cols
::: col An unknown f
$f$ has no formula, so it has no gradient.\
Lecture 1's methods therefore do not apply directly.\
The only operation on $f$ is a **query that returns a number**.
:::
::: col.accent An expensive f
One evaluation is a wet-lab experiment, a long CFD run, a clinical trial or a season of a wind farm.\
A budget allows **tens to a hundred** queries, not millions.\
==Each query must be chosen deliberately.==
:::
:::

::: reveal
::: small
An adaptive loop uses what earlier evaluations taught to choose the next one.
A fixed experimental design is the alternative, and it uses no feedback.
Lecture 5 removes new evaluations altogether.
:::
:::

### The surrogate — a distribution over curves, not one fitted curve
{q: 1}

::: qstrip
:::

A few evaluations give the data for a **surrogate**, a cheap stand-in for $f$ that can be evaluated anywhere.\
The usual surrogate is one fitted curve.\
The Bayesian surrogate keeps ==every curve that the data has not ruled out==.

::: reveal
::: cols
::: col A fitted curve gives one number
It gives one prediction at every $x$.\
It is equally confident near data and far from it.\
It cannot show where it is guessing.
:::
::: col.accent A distribution gives a number and a width
It gives a number **and a width** at every $x$.\
The width is narrow near data and wide far from it.\
It returns to the prior width far from all data.
:::
:::
:::

::: reveal
::: keypoint
==The width tells the loop where to look next.==
:::
:::

### A function on a finite domain is a vector
{sub: A distribution over functions is a distribution over a vector}

Let $\mathcal X=\{x_1,\dots,x_n\}$ be finite, and let $\mathcal H$ be the set of all functions from $\mathcal X$ to $\R$.\
One such function is a list of values:

$$f_0(x_1)=5,\quad f_0(x_2)=2.3,\quad f_0(x_3)=-7,\quad\dots,\quad f_0(x_n)=8$$

The function $f_0$ is therefore one vector $\mathbf f = [f_0(x_1),\dots,f_0(x_n)]^\top \in \R^n$.\
==A distribution over $\mathcal H$ is a distribution over that vector.==

::: reveal
The simplest choice is $\mathbf f\sim\mathcal N(\mathbf m,s_0^2 I)$, with this density over functions:

$$p(\mathbf f)=\prod_{i=1}^{n}\frac{1}{\sqrt{2\pi}s_0}\exp\!\Big(-\frac{1}{2s_0^2}\big(f(x_i)-m_i\big)^2\Big)$$
:::

::: reveal
::: small
This density makes $f(x_1)$ independent of $f(x_2)$, even for close inputs.
A Gaussian process replaces $s_0^2 I$ by a covariance matrix that couples nearby inputs, and lets $n\to\infty$.
The rest of the lecture follows from that one substitution.
:::
:::

### Lecture 2's posterior, with the parameter replaced by a function
This lecture repeats Lecture 2's five steps and replaces the parameter $\theta$ by the function $f$.

| step | Lecture 2: belief over $\theta$ | Lecture 4: belief over $f$ |
|---|---|---|
| **Model** | a likelihood family for $y$ | $y_i = f(x_i)+\epsilon_i$ |
| **Prior** | $p(\theta)$, such as Beta, Gamma or Normal | $p(f)=\mathcal{GP}\big(m(\cdot),k(\cdot,\cdot)\big)$ |
| **Likelihood** | $p(y\mid\theta)$ | $p(\mathbf y\mid\mathbf f)=\mathcal N(\mathbf f,\sigma_\epsilon^2 I)$ |
| **Posterior** | $p(\theta\mid y)$, conjugate and closed form | $p(f\mid\mathcal D)$, Gaussian and closed form |
| **Predict** | $p(\hat y\mid y)=\int p(\hat y\mid\theta)p(\theta\mid y)\,d\theta$ | $p(\tilde f\mid \tilde x,\mathcal D)=\int p(\tilde f\mid \tilde x,\mathbf f)\,p(\mathbf f\mid\mathcal D)\,d\mathbf f$ |

::: reveal
::: small
Lecture 2's Normal–Normal predictive variance split into noise that cannot be removed and parameter uncertainty that can.
==The same predictive integral over a function is Gaussian-process regression.==
Gaussian conjugacy gives the closed-form posterior, and other likelihoods need approximate inference.
:::
:::

### Check — what BO puts a prior on
{q: 1}

::: quiz Lecture 2 put a prior on a *parameter*. What does Bayesian optimisation put a prior on?
- =The whole unknown function $f$, as a distribution over functions
- The location of the optimum $x^\*$
- The noise in each observation
- The budget of evaluations remaining
A Gaussian process states a belief about **every function** that $f$ could be, before any data.\
Each evaluation conditions that belief.\
The result is a posterior over curves, not one fitted curve.\
Its variance is small where $f$ was evaluated and large where it was not.
:::

## Act 2 — the Gaussian process
{short: ACT 2, num: Act 2}

**Q2.** A GP prior and Gaussian noise give a posterior in closed form.\
The mean, the kernel and the noise model each state an assumption.

### The Gaussian process — a prior over functions
{q: 2}

::: qstrip
:::

A **Gaussian process** is a set of random variables $\{f(x): x\in\mathcal X\}$, and ==every finite subset is jointly Gaussian.==\
The definition reads as follows for any $x_1,\dots,x_n$.

$$\begin{bmatrix} f(x_1)\\ \vdots \\ f(x_n)\end{bmatrix} \sim \mathcal N\!\left( \begin{bmatrix} m(x_1)\\ \vdots\\ m(x_n)\end{bmatrix}, \; \begin{bmatrix} k(x_1,x_1) & \cdots & k(x_1,x_n)\\ \vdots & \ddots & \vdots \\ k(x_n,x_1) & \cdots & k(x_n,x_n)\end{bmatrix}\right), \qquad f(\cdot)\sim\mathcal{GP}\big(m(\cdot),k(\cdot,\cdot)\big)$$

::: cols
::: col The mean function
$m(x)=\E[f(x)]$ is the prior trend.\
This derivation centres the outputs and uses $m\equiv0$.\
The choice of $m$ matters most far from the observed inputs.
:::
::: col.accent The covariance function
$k(x,x')=\E\big[(f(x)-m(x))(f(x')-m(x'))\big]$ says how strongly the values at two inputs move together.\
Every matrix $\mathbf K$ it builds must be positive semidefinite.\
==The kernel carries the modelling assumption.==
:::
:::

::: reveal
::: small
The source calls a GP draw *an extremely high-dimensional vector drawn from an extremely high-dimensional multivariate Gaussian*.
The kernel specifies covariances, not the missing-edge independences of a Bayesian network.
:::
:::

### Conditioning on one value narrows its neighbours
Draw $\mathbf f=[f_1,\dots,f_{25}]\sim\mathcal N(0,\mathbf K)$ and plot the 25 numbers in order.\
They look like a smooth curve, because $\mathbf K$ makes neighbouring entries nearly equal.\
Two entries of $\mathbf K$ show the effect:

::: cols
::: col Neighbours, $\mathrm{corr}(f_1,f_2)=0.966$
The joint $p(f_1,f_2)$ is a thin ellipse.\
The observation $f_1=-0.313$ makes $p(f_2\mid f_1)$ ==a narrow spike==.\
The value $f_2$ is then almost known without a query.
:::
::: col.accent Four apart, $\mathrm{corr}(f_1,f_5)=0.573$
The joint is a wide ellipse.\
$p(f_5\mid f_1)$ stays ==almost as wide as the prior==.\
The value $f_5$ still needs its own query.
:::
:::

::: reveal
The mechanism is one fact of linear algebra, Property 4 of the probability appendix:

$$\begin{bmatrix}Y_1\\Y_2\end{bmatrix}\sim\mathcal N\!\left(\begin{bmatrix}\mu_1\\\mu_2\end{bmatrix},\begin{bmatrix}\Sigma_{11}&\Sigma_{12}\\\Sigma_{21}&\Sigma_{22}\end{bmatrix}\right) \;\Longrightarrow\; Y_2\mid Y_1=y \;\sim\; \mathcal N\big(\mu_2+\Sigma_{21}\Sigma_{11}^{-1}(y-\mu_1),\; \Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}\big)$$
:::

::: reveal
::: small
The kernel decides how much one observation tells about every other point.
The narrowing, the interpolation and the growth of uncertainty away from data all come from this formula.
:::
:::

### A GP update with two function values
{sub: The source's correlation example, calculated}

Let $f_1,f_2$ have zero mean, unit variance and correlation $\rho$.\
We observe $f_1=-0.313$ without noise.

$$\mathbb E[f_2\mid f_1]=\rho(-0.313),\qquad\operatorname{Var}(f_2\mid f_1)=1-\rho^2.$$

| Relationship to the measured point | Correlation | Posterior mean | Posterior variance |
|---|---|---|---|
| Nearby | $0.966$ | $-0.302$ | $0.0668$ |
| Farther away | $0.573$ | $-0.179$ | $0.6717$ |

::: keypoint
==A stronger correlation transfers more information.==
The matrix formula ahead does the same calculation for many measurements at once.
:::

### GP regression, two ways — the setup
{sub: A distribution over functions, used as a Bayesian prior}

We observe $\mathcal D=\{(x_i,y_i)\}_{i=1}^n$, collected as $\mathbf X$ and $\mathbf y$.\
Both ingredients are Gaussian:

::: cols
::: col Prior over the function
$$p(\mathbf f)=\mathcal{GP}\big(m(\cdot),k(\cdot,\cdot)\big)$$

At the $n$ training inputs, $\mathbf f_{1:n}\sim\mathcal N(\mathbf m,\mathbf K)$ with $K_{ij}=k(x_i,x_j)$.\
From here on ==$m(\cdot)=0$==, after any known trend is subtracted.
:::
::: col Likelihood of the observations
$$y_i=f_i+\epsilon_i,\quad \epsilon_i\overset{\text{iid}}{\sim}\mathcal N(0,\sigma_\epsilon^2)$$

$$p(\mathbf y\mid\mathbf f)=\mathcal N(\mathbf f_{1:n},\sigma_\epsilon^2\mathbf I)$$
:::
:::

::: reveal
We want $\tilde f=f(\tilde x)$ at a new input $\tilde x$.\
Two ways reach it, and ==they give the same answer==:

- **Way A, the Bayesian view.** It is Lecture 2's posterior predictive with $\mathbf f$ in the place of $\theta$.
- **Way B, the Gaussian shortcut.** It conditions one joint Gaussian, and it is how the posterior is computed.
:::

::: note
Source alignment: p. 15 of the source, a distribution over functions used as a Bayesian prior.
:::

### A1 — the graphical model
{sub: Lecture 2's graph, redrawn with the latent function values in place of θ}

<div class="routes"><div class="rlane">A · Bayesian view</div><div class="rstep on">A1  Graph</div><div class="rarr"></div><div class="rstep">A2  Integrate f out</div><div class="rbrace"></div><div class="rmeet">same posterior<br>p(f̃ | x̃, X, y)</div><div class="rlane">B · Gaussian shortcut</div><div class="rstep">B1  Joint</div><div class="rarr"></div><div class="rstep">B2  Condition</div></div>

::: widget gp-pgm
The GP prior couples the latent values $f_1,\dots,f_n,\tilde f$, and each training value is seen once, through noise.
The arrows give ==$\tilde f\perp\mathbf y\mid\mathbf f$==, so the data reaches the prediction only through the function values.
:::

::: note
Source alignment: p. 14 of the Lecture 2 source, redrawn. The query value f̃ is never observed.
:::

### A2 — integrate the function values out
{sub: Lecture 2's posterior predictive, with a function in place of the parameter}

<div class="routes"><div class="rlane">A · Bayesian view</div><div class="rstep done">A1  Graph</div><div class="rarr"></div><div class="rstep on">A2  Integrate f out</div><div class="rbrace"></div><div class="rmeet">same posterior<br>p(f̃ | x̃, X, y)</div><div class="rlane">B · Gaussian shortcut</div><div class="rstep">B1  Joint</div><div class="rarr"></div><div class="rstep">B2  Condition</div></div>

::: cols
::: col Lecture 2: a parameter
$$p(\hat y\mid y)=\int_\theta p(\hat y\mid\theta)\,p(\theta\mid y)\,d\theta$$
:::
::: col.accent Lecture 4: a function
$$p(\tilde f\mid \tilde x,\mathbf X,\mathbf y)=\int_{\mathbf f} \hl{p(\tilde f\mid \tilde x,\mathbf f)}\,\hl{p(\mathbf f\mid\mathbf X,\mathbf y)}\,d\mathbf f$$
:::
:::

::: reveal
| factor | what it is | why it has this form |
|---|---|---|
| $p(\mathbf f\mid\mathbf X,\mathbf y)\propto p(\mathbf y\mid\mathbf f)\,p(\mathbf f)$ | the **posterior** over the function values | Bayes' rule: a Gaussian likelihood times a Gaussian prior |
| $p(\tilde f\mid \tilde x,\mathbf f)$ | the **GP prior** read at $\tilde x$, given $\mathbf f$ | $\tilde f\perp\mathbf y\mid\mathbf f$ from A1 removes $\mathbf y$ |
:::

::: reveal
::: keypoint
The integral over $\mathbf f$ leaves a function of ==the data $(\mathbf X,\mathbf y)$ and the query $\tilde x$ only==.
Every factor is Gaussian, so the integral has a closed form.
Way B finds its value without doing the integral.
:::
:::

::: note
Source alignment: p. 15 of the source, Lecture 2's posterior predictive verbatim.
:::

### B1 — the joint of the data and the query
{sub: One Gaussian over the observations and the query value}

<div class="routes"><div class="rlane">A · Bayesian view</div><div class="rstep done">A1  Graph</div><div class="rarr"></div><div class="rstep done">A2  Integrate f out</div><div class="rbrace"></div><div class="rmeet">same posterior<br>p(f̃ | x̃, X, y)</div><div class="rlane">B · Gaussian shortcut</div><div class="rstep on">B1  Joint</div><div class="rarr"></div><div class="rstep">B2  Condition</div></div>

Stack the observations and the query value.\
They are jointly Gaussian, and the covariance has three blocks:

$$\begin{bmatrix}\mathbf y_{1:n}\\ \tilde f\end{bmatrix}\sim\mathcal N\!\left(\mathbf 0,\begin{bmatrix}\mathbf K+\sigma_\epsilon^2\mathbf I & \mathbf k\\ \mathbf k^\top & k(\tilde x,\tilde x)\end{bmatrix}\right)$$

::: reveal
| block | where it comes from |
|---|---|
| $\mathrm{cov}(\mathbf y,\mathbf y)=\mathrm{cov}(\mathbf f)+\mathrm{cov}(\boldsymbol\epsilon)=\hl{\mathbf K+\sigma_\epsilon^2\mathbf I}$ | $\mathbf y=\mathbf f+\boldsymbol\epsilon$ sums two independent Gaussians, so ==their covariances add== |
| $\mathrm{cov}(\mathbf y,\tilde f)=\mathrm{cov}(\mathbf f+\boldsymbol\epsilon,\,\tilde f)=\mathbf k$, $k_i=k(x_i,\tilde x)$ | the noise is independent of $\tilde f$, so it drops out |
| $\mathrm{var}(\tilde f)=k(\tilde x,\tilde x)$ | the prior variance at the query |
:::


::: note
Source alignment: p. 37 of the source. No separate p(y) is needed here, only this one block of the joint. The noise sits only on the block of y with itself, because we predict the latent f(x̃) and not a new noisy reading.
:::

### B2 — condition on the data
{math: compact}

<div class="routes"><div class="rlane">A · Bayesian view</div><div class="rstep done">A1  Graph</div><div class="rarr"></div><div class="rstep done">A2  Integrate f out</div><div class="rbrace"></div><div class="rmeet">same posterior<br>p(f̃ | x̃, X, y)</div><div class="rlane">B · Gaussian shortcut</div><div class="rstep done">B1  Joint</div><div class="rarr"></div><div class="rstep on">B2  Condition</div></div>

::: cols
::: col Property 4, the Gaussian conditional
$$\begin{bmatrix}Y_1\\Y_2\end{bmatrix}\sim\mathcal N\!\left(\begin{bmatrix}\mu_1\\\mu_2\end{bmatrix},\begin{bmatrix}\Sigma_{11}&\Sigma_{12}\\\Sigma_{21}&\Sigma_{22}\end{bmatrix}\right)$$

$$Y_2\mid Y_1\!=\!y \sim \mathcal N\big(\mu_2+\Sigma_{21}\Sigma_{11}^{-1}(y-\mu_1),\; \Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}\big)$$
:::
::: col.accent Match the blocks from B1
Set $Y_1=\mathbf y_{1:n}$, $Y_2=\tilde f$, and both means to zero:

| Property 4 | GP |
|---|---|
| $\Sigma_{11}$ | $\hl{\mathbf K+\sigma_\epsilon^2\mathbf I}$ |
| $\Sigma_{21}=\Sigma_{12}^\top$ | $\hl{\mathbf k^\top}$ |
| $\Sigma_{22}$ | $k(\tilde x,\tilde x)$ |
:::
:::

::: reveal
The substitution gives the **posterior predictive distribution**:

$$\begin{gathered}p(\tilde f\mid \tilde x,\mathcal D)=\mathcal N\big(\mu(\tilde x\mid\mathcal D),\,\sigma^2(\tilde x\mid\mathcal D)\big)\\[4pt] \hl{\mu(\tilde x\mid\mathcal D) = \mathbf k^\top(\mathbf K+\sigma_\epsilon^2 \mathbf I)^{-1}\mathbf y_{1:n}},\qquad \hl{\sigma^2(\tilde x\mid\mathcal D) = k(\tilde x,\tilde x) - \mathbf k^\top(\mathbf K+\sigma_\epsilon^2\mathbf I)^{-1}\mathbf k}\end{gathered}$$
:::

::: note
Source alignment: pp. 38–39 of the source.
:::

### The posterior predictive — mean and uncertainty in closed form
{sub: What both ways give}

$$\mu(x\mid\mathcal D) = \mathbf k^\top(\mathbf K+\sigma_\epsilon^2 \mathbf I)^{-1}\mathbf y_{1:n}, \qquad \sigma^2(x\mid\mathcal D) = k(x,x) - \mathbf k^\top(\mathbf K+\sigma_\epsilon^2\mathbf I)^{-1}\mathbf k$$

::: cols
::: col Way A, the Bayesian view
It takes the posterior over $\mathbf f$ and integrates $\mathbf f$ out.\
It says ==what the prediction *is*==: Lecture 2's posterior predictive over a function.
:::
::: col.accent Way B, the Gaussian shortcut
It conditions one joint Gaussian.\
It says ==how to *compute* it==: one linear solve.
:::
:::

::: reveal
::: keypoint
At every $x$, the GP gives a best guess and ==a measure of how much to trust it==.
The next decision needs exactly that pair.
:::
:::

::: reveal
::: small
The mean is a **linear combination of the observed $y$ values**, with weights set by the kernel.
The variance starts at the prior $k(x,x)$ and shrinks near data.
$\sigma^2$ ==does not depend on $\mathbf y$== for a fixed kernel and noise level.
:::
:::

::: note
The weights of the mean can be negative and need not sum to one. The variance is reduced by k^T(K + σ²I)^{-1} k, which is large near data and vanishes far from it. Because σ² does not depend on y, the choice of inputs alone fixes where the GP is uncertain.
:::

### Check — way A gives the same posterior as way B
{sub: Two Gaussians and one integral, math: compact}

Write $\mathbf S=\sigma_\epsilon^2\mathbf I$ and $\tilde k=k(\tilde x,\tilde x)$.\
Both factors of A2 are Gaussian:

$$\mathbf f\mid\mathbf y\sim\mathcal N\big(\mathbf K(\mathbf K+\mathbf S)^{-1}\mathbf y,\;\mathbf K-\mathbf K(\mathbf K+\mathbf S)^{-1}\mathbf K\big),\qquad \tilde f\mid\mathbf f\sim\mathcal N\big(\mathbf k^\top\mathbf K^{-1}\mathbf f,\;\tilde k-\mathbf k^\top\mathbf K^{-1}\mathbf k\big)$$

::: reveal
$\tilde f$ is a linear map of $\mathbf f$ plus independent noise.\
The mean passes through the map, and the variances add:

$$\mu=\mathbf k^\top\mathbf K^{-1}\,\mathbf K(\mathbf K+\mathbf S)^{-1}\mathbf y=\hl{\mathbf k^\top(\mathbf K+\mathbf S)^{-1}\mathbf y}$$

$$\sigma^2=\tilde k-\mathbf k^\top\mathbf K^{-1}\mathbf k+\mathbf k^\top\mathbf K^{-1}\big[\mathbf K-\mathbf K(\mathbf K+\mathbf S)^{-1}\mathbf K\big]\mathbf K^{-1}\mathbf k=\hl{\tilde k-\mathbf k^\top(\mathbf K+\mathbf S)^{-1}\mathbf k}$$
:::

::: reveal
::: small
The $\mathbf k^\top\mathbf K^{-1}\mathbf k$ terms cancel and leave way B exactly.
An implementation uses way B, because it needs one solve with $\mathbf K+\mathbf S$ and never forms $\mathbf K^{-1}$.
:::
:::

::: note
Checked numerically on six random points: the two ways agree to twelve decimal places.
:::

### One noisy observation — the latent value and a new reading differ
{math: compact}
For $n$ observations and one query $x$, the matrix $\mathbf K$ is $n\times n$ with $K_{ij}=k(x_i,x_j)$.\
The vector $\mathbf k$ has length $n$ and entries $k_i=k(x_i,x)$.

::: cols c2
::: col One noisy observation
Take prior variances 1, covariance $k(x_1,x)=0.8$ and noise variance $0.25$, and observe $y_1=1$.

$$\mu(x)=\frac{0.8}{1+0.25}(1)=0.64.$$

$$\sigma_f^2(x)=1-\frac{0.8^2}{1.25}=0.488.$$
:::
::: col.accent A new measurement adds the noise
The formula predicts the latent $f(x)$.\
A new reading $y=f(x)+\epsilon$ adds the noise variance:

$$\sigma_y^2(x)=0.488+0.25=0.738.$$
:::
:::

::: keypoint
==Uncertainty about the function differs from noise in a new measurement.==
In code, solve linear systems with $\mathbf K+\sigma_\epsilon^2 I$ and never form its inverse.
:::

### The kernel states the assumption about f
{sub: Each kernel is a different belief about f, visible before any data}

::: widget kernel-gallery {"try":"Pick a kernel, drag λ","tryAt":"bar"}
The left panel shows the covariance $k(x,x')$, and the right panel shows four functions that the prior considers typical.
Every kernel uses ==the same random numbers==, so only the assumption changes.
:::

::: wformulas
- $$k_{\text{SE}}(x,x')=\sigma_0^2\exp\!\Big(-\frac{r^2}{2\lambda^2}\Big),\qquad r=|x-x'|$$
- $$k_{5/2}(x,x')=\sigma_0^2\Big(1+\frac{\sqrt5\,r}{\lambda}+\frac{5r^2}{3\lambda^2}\Big)\exp\!\Big(-\frac{\sqrt5\,r}{\lambda}\Big)$$
- $$k_{3/2}(x,x')=\sigma_0^2\Big(1+\frac{\sqrt3\,r}{\lambda}\Big)\exp\!\Big(-\frac{\sqrt3\,r}{\lambda}\Big)$$
- $$k_{\text{per}}(x,x')=\sigma_0^2\exp\!\Big(-\frac{2\sin^2(\pi r/p)}{\lambda^2}\Big),\qquad p=\text{period}$$
- $$k_{\text{lin}}(x,x')=\sigma_b^2+\sigma_v^2\,x\,x'$$
- $$k(x,x')=k_{\text{SE}}(x,x')+k_{\text{lin}}(x,x')\qquad\text{sum: independent components add}$$
- $$k(x,x')=k_{\text{SE}}(x,x')\cdot k_{\text{per}}(x,x')\qquad\text{product: both similarities required}$$
:::

::: note
Source alignment: pp. 22–25 of the source. Pick a kernel and move the length scale. A band along the diagonal of the left panel says that nearby points agree; stripes say that the pattern repeats. ARD is the SE kernel with one λ_d per input dimension, k = σ0² exp[−½ Σ_d ((x_d − x_d')/λ_d)²]; a large λ_d means slow variation along dimension d and in effect switches that dimension off. The SE kernel is infinitely differentiable; the Matérn kernels are finitely differentiable, rougher and usually more realistic. Kernel algebra: k1 + k2 is the covariance of a sum of independent GPs; k1·k2 is a valid covariance, but multiplying GP sample paths does not generally give a GP. So Lin + Per is periodic with a trend, and Lin × Per has a growing amplitude.
:::

### Fitting the kernel — maximise the marginal likelihood
{sub: The hyperparameters are fitted, not chosen by hand}

The hyperparameters $\theta=(\sigma_\epsilon,\sigma_0,\boldsymbol\lambda)$ are chosen to make the observed data most probable, with $\mathbf f$ integrated out.\
Write $\mathbf C_\theta=\mathbf K_\theta+\sigma_\epsilon^2\mathbf I$, so that $\mathbf y\mid\theta\sim\mathcal N(\mathbf 0,\mathbf C_\theta)$.\
The log marginal likelihood, maximised to fit $\theta$:

$$\mathcal L(\theta)=\log p(\mathbf y\mid\theta)
=\underbrace{-\tfrac12\,\mathbf y^\top\mathbf C_\theta^{-1}\mathbf y}_{\mathcal F(\theta)\ :\ \hl{\text{data fit}}}\ \underbrace{-\,\tfrac12\log|\mathbf C_\theta|}_{\mathcal S(\theta)\ :\ \hl{\text{simplicity}}}\ \underbrace{-\ \tfrac n2\log 2\pi}_{\text{constant}}
\qquad\Longrightarrow\qquad
\theta^*=\argmax_\theta\ \big[\,\mathcal F(\theta)+\mathcal S(\theta)\,\big]$$

::: reveal
::: cols
::: col Data fit $\mathcal F(\theta)$, always $\le 0$
It measures how typical the observed $\mathbf y$ is under $\mathcal N(\mathbf 0,\mathbf C_\theta)$.\
$\mathcal F$ is largest at a moderate $\lambda$ that follows the data.\
A longer $\lambda$ cannot bend, and $\mathcal F$ falls.
:::
::: col.accent Simplicity $\mathcal S(\theta)$
$\log|\mathbf C_\theta|$ is the log-volume that the prior covers.\
A kernel ready for *fewer* datasets scores ==higher==.
:::
:::
:::

::: reveal
::: keypoint
Both terms are larger-is-better, but ==no $\theta$ maximises both==.
$\theta^*$ maximises the sum, which is the best trade-off between them.
:::
:::

::: note
Source alignment: p. 28 of the source. Rasmussen and Williams call +½ log|C_θ| the complexity penalty; S is its negative, so that both terms are larger-is-better. The constant does not depend on θ and never moves θ*. In minimisation form, θ* = argmin [½ yᵀ(K_θ + σ_ε² I)⁻¹ y + ½ log|K_θ + σ_ε² I|]. On the seven-point example of the widget two slides on, S climbs monotonically from −0.04 at λ = 0.05 to +12.2 at λ = 10, while F falls from −0.75 near λ = 0.45 to −58.9 at λ = 10; their sum peaks at λ ≈ 0.85. This fit is a Lecture 1 optimisation nested inside the Lecture 4 loop. Say aloud: S rises as λ grows and F falls beyond a moderate λ, so θ* maximises neither term alone.
:::

### The two terms disagree because probability sums to one
{sub: Occam's razor follows from normalisation}

A kernel is a claim about which datasets are plausible.\
That claim is a **distribution**, so its total mass is $1$.\
A kernel that is ready for more datasets gives each of them less mass.

::: cols c2
::: col A flexible kernel, short $\lambda$
It is prepared for a huge variety of $\mathbf y$.\
It spreads one unit of probability thinly, so the observed $\mathbf y$ receives ==a small share==.
:::
::: col.accent A rigid kernel, long $\lambda$
It is prepared for very few $\mathbf y$.\
An observed $\mathbf y$ among them receives ==a large share==.\
An observed $\mathbf y$ outside them receives almost none.
:::
:::

::: reveal
::: keypoint
==Normalisation alone produces Occam's razor.==
$\mathcal F$ asks whether the kernel explained the data.
$\mathcal S$ asks how little else the kernel was prepared to explain.
:::
:::

::: note
In symbols: as λ grows, S(θ) rises and F(θ) falls. The widget two slides on draws exactly these two curves and their sum L(θ). A flexible kernel can bend to anything and is rewarded for nothing; simplicity pays until the kernel can no longer reach the data.
:::

### Why the marginal likelihood — the likelihood alone cannot choose a kernel
{sub: The question that the previous slide raises}

The likelihood $p(\mathbf y\mid\mathbf f,\sigma_\epsilon)=\mathcal N(\mathbf f,\sigma_\epsilon^2\mathbf I)$ is available directly.\
The marginal likelihood integrates $\mathbf f$ away first, for three reasons.

::: reveal
::: cols c3
::: col 1 · The likelihood cannot see the kernel
$\lambda$ and $\sigma_0$ are absent from $p(\mathbf y\mid\mathbf f)$.\
They appear only in the prior.\
==It cannot choose a kernel.==
:::
::: col 2 · The likelihood has a trivial optimum
A fit of $\mathbf f$ too gives $\mathbf f=\mathbf y$, $\sigma_\epsilon\to 0$.\
The curve passes through every point.\
The likelihood goes to $+\infty$.\
==Such a fit carries no information.==
:::
::: col.accent 3 · The marginal averages over the prior
$p(\mathbf y\mid\theta)=\int p(\mathbf y\mid\mathbf f)\,p(\mathbf f\mid\theta)\,d\mathbf f$ averages over every function that the prior finds plausible.\
It measures how probable the data was under the kernel before we saw it.
:::
:::
:::

::: reveal
::: keypoint
==The marginal likelihood builds Occam's razor in, without a validation set.==
:::
:::

::: note
The marginal likelihood is Lecture 2's prior predictive p(y) = ∫ p(y | θ) p(θ) dθ, with f in the place of θ, and Way A normalised its posterior by the same object. Lecture 2's prior predictive is on p. 14 of that deck. A kernel that could explain anything spreads its probability thin and scores low; a rigid one cannot reach the data. The next slide shows F and S trading off as λ moves.
:::

### The length scale trades data fit against simplicity
::: widget gp-posterior {"try":"Click the plot to add a point"}
The widget fits seven observations with one kernel and varies only the length scale $\lambda$.
==$\mathcal S$ rises as $\lambda$ grows, and $\mathcal F$ falls once $\lambda$ passes a moderate value.==
Their sum peaks where neither term is at its maximum.
:::

::: wformulas
- $$\textcolor{#D97706}{\mathcal L(\lambda)}=\textcolor{#2563EB}{\underbrace{-\tfrac12\,\mathbf y^\top\mathbf C_\lambda^{-1}\mathbf y}_{\mathcal F(\lambda)\text{: data fit}}}\ \textcolor{#16A34A}{\underbrace{-\,\tfrac12\log|\mathbf C_\lambda|}_{\mathcal S(\lambda)\text{: simplicity}}}\ -\ \tfrac n2\log2\pi,\qquad \mathbf C_\lambda=\mathbf K_\lambda+\sigma_\epsilon^2\mathbf I$$
:::

::: note
Here θ = λ, with σ0 = 1 and σε = 0.1 held fixed. A short λ makes the posterior spike at each datum and fall back to the prior between them. A long λ gives a near-straight line that cannot bend to the data. The right panel is the Occam balance, drawn.
:::

### The source's regression exercise — a GP fitted to x sin x
{sub: Redrawn with the settings stated}

::: figure gp-source-regression | 860
The true function is $f(x)=x\sin x$, observed at $x=0,2,4,6,8$.
:::

The line is the posterior mean.\
The band is the latent-function mean ± 2 standard deviations.

::: keypoint
Regression answers **what the function might be**.
The next act adds a decision: **which input to measure next**.
:::

::: note
Source alignment: original PDF pp. 40–45. This redrawing uses observed values equal to f(x). The prior is a zero-mean SE kernel with amplitude 5, length scale 1.5 and noise standard deviation 0.2. An interval for a new noisy reading would be wider than the band.
:::

### Several outputs — a shared latent function couples them
{sub: Intrinsic coregionalisation}
{math: compact}

One design has two measured responses, modelled as $f_1=u$ and $f_2=2u$ with $u\sim\mathcal{GP}(0,k)$.\
Their joint covariance is a matrix over the outputs times a kernel over the inputs:

$$\operatorname{cov}\!\left(\begin{bmatrix}f_1(x)\\f_2(x)\end{bmatrix},\begin{bmatrix}f_1(x')\\f_2(x')\end{bmatrix}\right)=\underbrace{\begin{bmatrix}1&2\\2&4\end{bmatrix}}_{B}\,k(x,x').$$

| Object | What it relates |
|---|---|
| Scalar kernel $k(x,x')$ | different input locations |
| Output matrix $B$ | different responses |
| Independent observation noise | the error of each measurement, added separately |

::: keypoint
One measured response informs another **when the cross-output covariance is right**.
A prediction of several outputs differs from a trade-off between several objectives.
:::

::: note
Source alignment: original PDF pp. 46–59. The source places multi-output GPs right after GP regression; Act 4's correlated objectives use them.
:::

### ICM, SLFM and LMC — which latent patterns the outputs share
{sub: One covariance form, three restrictions}
{math: compact}

Each output mixes independent latent GPs, and **their covariances add**:

$$\operatorname{cov}(f_d(x),f_{d'}(x'))=\sum_q (B_q)_{dd'}\,k_q(x,x').$$

| Model | Restriction | What it allows |
|---|---|---|
| **ICM** | one shared input kernel, $B\,k(x,x')$ | all output relationships share one spatial pattern |
| **SLFM** | several kernels, each $B_q=a_qa_q^\top$ | each latent factor can have its own length scale |
| **LMC** | several kernels and PSD matrices $B_q$ | several shared factors can use each kernel |

::: reveal
The stacked covariance of $D$ outputs over $N$ shared inputs is a $DN\times DN$ matrix:

$$K_{\mathrm{ICM}}=B\otimes K_X,\qquad K_{\mathrm{LMC}}=\sum_q B_q\otimes K_q.$$
:::


::: note
Source alignment: original PDF pp. 54–68. For D outputs every B_q is D × D; with R_q latent factors, B_q = A_q A_qᵀ has rank at most min(D, R_q), and K_q = [k_q(x_i, x_j)] is N × N. The stacked vector is f = [f_1ᵀ, …, f_Dᵀ]ᵀ, in output-major order. Each independent latent group contributes one PSD covariance, and adding them preserves positive semidefiniteness. Independent output-specific noise adds diag(σ_1², …, σ_D²) ⊗ I_N. For different input sets per output, use the corresponding covariance entries; the complete-grid Kronecker layout then need not remain available.
:::

### Check — what the length scale controls
{q: 2}

::: quiz You shorten a GP kernel's length scale $\lambda$. What happens to the posterior?
- It becomes smoother, and the uncertainty between data points shrinks
- =It wiggles more, and its uncertainty grows faster away from each data point
- Nothing changes between observations, because $\lambda$ only rescales the output
- The mean stays the same, and only the observation noise changes
The length scale sets how far the influence of one datum reaches.\
A short $\lambda$ lets each observation inform only its neighbourhood, so the variance returns to the prior just beyond it.\
A long $\lambda$ borrows strength across the domain and gives a smooth, confident fit that may be badly wrong.\
$\lambda$ decides how far the model extrapolates.
:::

## Act 3 — choosing the next query
{short: ACT 3, num: Act 3}

**Q3.** The posterior gives a best guess and a width at every $x$.\
The acquisition function combines the two into one score, and its maximiser is the next query.

### Greedy search on a fitted curve — query the predicted peak, refit, repeat
{sub: The obvious method, run on an example}

An expensive $f$ has three samples, and a regression passes through them.\
The greedy rule queries the highest point of the regression, refits and repeats.\
The rule uses no uncertainty at all.

::: widget greedy-trap {"try":"Click the red peak"}
:::

::: note
Motivation for Act 3, placed before the acquisition function so the acquisition
function answers a question the class has already felt. The regression is kernel
ridge — the GP posterior mean of Act 2 with the variance thrown away — so the only
thing removed between this slide and the rest of the lecture is the uncertainty.
The tall peak on the right stays in plain sight the whole time.
:::

### The fit cannot tell an unexplored region from a bad one
The greedy peak moves from $2.98$ to $2.35$ to $2.30$ and then stops.\
Every later query lands on the same point, and no query goes beyond $x=4.9$.

::: cols c2
::: col What it found
The best value is **$1.481$** at $x=2.30$.\
The true optimum is **$2.636$** at $x=7.67$.\
The search falls ==44% short==.
:::
::: col.accent Why it never went there
The first fit predicts only $-0.011$ at $x=7.67$.\
The fit reports a **low value** there, not *ignorance*.\
A greedy rule has no reason to check a low value.
:::
:::

::: reveal
::: keypoint
A point estimate gives the same small number for ==“I looked, and it is bad”== and for ==“I never looked”==.
Exploration needs information that the fit alone does not contain.
:::
:::

::: reveal
::: small
The optimiser computed the argmax exactly every time.
The failure lies in the score that the optimiser was given.
The fix is a score that knows where the model is uncertain.
:::
:::

::: note
All figures from the widget's own arithmetic, verified in node: kernel ridge with
$\ell=1.3$, $\lambda=10^{-3}$ on samples at $0.8, 3.3, 4.9$. The true optimum sits 2.8 away from the furthest point ever queried.
:::

### The acquisition function — a cheap score whose maximiser is the next query
{q: 3}

::: qstrip
:::

The **acquisition function** $\alpha(x)$ scores the value of querying $x$ next, from the posterior $(\mu,\sigma)$.\
The next query is its maximiser:

$$x_{\text{next}} = \argmax_x\; \alpha(x)$$

This inner problem uses only the surrogate, so it is cheap and has gradients.

::: reveal
::: cols
::: col Two reasons to query x
**High $\mu(x)$** means that $x$ is probably good.\
A query there is **exploitation**.\
**High $\sigma(x)$** means that the model knows little at $x$.\
A query there is **exploration**.
:::
::: col.accent One number
$\alpha(x)$ is a function of $\mu$ and $\sigma$.\
Three standard choices ==weigh the two reasons differently==.\
They point at different places on the same posterior.
:::
:::
:::

::: reveal
::: small
This is the explore–exploit dilemma of every reinforcement learner.
BO makes it an explicit score that can be differentiated and optimised.
:::
:::

::: note
A query at high σ is worth making because a surprise can hide where the model is ignorant. The score makes Bayesian optimisation the cleanest place in the course to meet the dilemma: it is not a heuristic here.
:::

### Probability of improvement — one tail area at one input
{sub: The source's tail-area picture, redrawn}
{math: compact}

At one input the GP is a Gaussian, $f(x)\mid\mathcal D\sim\mathcal N(\mu(x),\sigma^2(x))$.\
PI is the probability mass of that Gaussian above the incumbent $f^{+}$, the best value observed so far:

$$\mathrm{PI}(x)=\Pr\big(f(x)>f^{+}\big)=\int_{f^{+}}^{\infty} p(f\mid\mathcal D)\,\mathrm{d}f=\Phi\!\Big(\frac{\mu(x)-f^{+}}{\sigma(x)}\Big),\qquad \Phi=\text{standard normal CDF}$$

::: widget improvement-integral {"mode":"pi","try":"Press shade the tail","tryAt":"bar"}
:::

::: note
Source alignment: pp. 113–116 of the source. The curve on the dashed column is the posterior at that x, turned on its side; move the candidate and the dot travels along the PI curve. The integrand is p(f), which has no idea how high f is. Say aloud: PI counts a gain of 0.001 the same as a gain of 0.5, because its integrand ignores the size of the gain.
:::

### Expected improvement — the same tail, weighted by the size of the improvement
{sub: The source's accumulating sum, over five printed pages}

EI weights each slice by its improvement instead of by $1$, and $\phi$ is the standard normal density:

$$\mathrm{EI}(x)=\E\big[\max(0,f-f^{+})\big]=\int_{f^{+}}^{\infty}\hl{(f-f^{+})}\;p(f\mid\mathcal D)\,\mathrm{d}f
\;=\;\sigma(x)\big[z\,\Phi(z)+\phi(z)\big],\quad z=\frac{\mu(x)-f^{+}}{\sigma(x)}$$

::: widget improvement-integral {"mode":"ei"}
The dot climbs onto $\mathrm{EI}(x)$ as the sum completes, so ==the integral being built is that point==.
:::

::: note
Source alignment: pp. 118–123 of the source. PI weighted every slice by 1 and answered how often; EI weights each slice by (f − f⁺). That weight is why EI needs no margin ξ to stop it hugging the incumbent. The closed form on the right is derived on the next slide.
:::

### Expected improvement in closed form — an exploit term and an explore term
{math: compact}

Substitute $f=\mu+\sigma u$ with $u\sim\mathcal N(0,1)$ of density $\phi$, and write $z=(\mu-f^{+})/\sigma$.\
The EI integral, solved one line per press:

$$\begin{aligned}
\mathrm{EI}(x)&=\int_{f^{+}}^{\infty}\big(f-f^{+}\big)\,p(f\mid\mathcal D)\,df\\
&\step{1}{=\int_{-z}^{\infty}\big(\mu-f^{+}+\sigma u\big)\,\phi(u)\,du} &&\step{1}{\textcolor{#D64545}{\scriptstyle f>f^{+}\ \text{exactly when}\ u>-z}}\\
&\step{2}{=(\mu-f^{+})\int_{-z}^{\infty}\phi(u)\,du+\sigma\int_{-z}^{\infty}u\,\phi(u)\,du} &&\step{2}{\textcolor{#D64545}{\scriptstyle \text{the integral splits in two}}}\\
&\step{3}{=(\mu-f^{+})\,\Phi(z)+\sigma\,\phi(z)} &&\step{3}{\textcolor{#D64545}{\scriptstyle \int_{-z}^{\infty}\phi=\Phi(z),\quad \int_{-z}^{\infty}u\,\phi(u)\,du=\phi(z)}}\\
&\step{4}{=\sigma\Big[\,\underbrace{z\,\Phi(z)}_{\text{exploit}}+\underbrace{\phi(z)}_{\text{explore}}\,\Big]} &&\step{4}{\textcolor{#D64545}{\scriptstyle \mu-f^{+}=\sigma z}}
\end{aligned}$$

::: reveal
::: keypoint
The term $(\mu-f^{+})\Phi(z)$ is large where the mean already beats the incumbent.
The term $\sigma\phi(z)$ is large where the uncertainty is high, even when the mean is ordinary.
:::
:::

::: note
Φ and φ are the standard normal CDF and PDF. The third line uses φ′(u) = −u φ(u), so ∫_{−z}^∞ u φ(u) du = φ(−z) = φ(z). Adding a margin ξ gives the general form EI = (μ − f⁺ − ξ)Φ(Z) + σφ(Z) with Z = (μ − f⁺ − ξ)/σ; at σ = 0 use EI = max(0, μ − f⁺ − ξ). PI integrates the density above the line and counts whether an improvement happens; EI integrates the density weighted by how far above the line it lands and counts how big. The basic EI needs no explicit exploration margin, although variants use one. On the illustrative posterior of "PI, EI and UCB pick different points", EI moves the query from x = 0.630 (worth 1.075) to x = 0.470 (worth 1.301, against a true maximum of 1.303). Until 2026-12-08 this derivation was Backup 3.
:::

### Three acquisition functions — PI, EI and UCB
| | rule | reads as | leans |
|---|---|---|---|
| **Probability of improvement** | $\mathrm{PI}(x)=\Phi\!\big(\frac{\mu(x)-f^{+}-\xi}{\sigma(x)}\big)$ | *how likely* any improvement is | exploit |
| **Expected improvement** | $\mathrm{EI}(x)=\E\big[\max(0,f(x)-f^{+})\big]$ | how likely **and by how much** | balanced |
| **Upper confidence bound** | $\mathrm{UCB}(x)=\mu(x)+\kappa\,\sigma(x)$ | optimism, weighted by $\kappa$ | tunable |

$\Phi$ is the standard normal CDF, $\xi\ge0$ is an improvement margin, and $\kappa\ge0$ weights the uncertainty.\
$f^{+}$ is the best observed value when the observations carry no noise.\
The incumbent needs a noise-aware definition when they do.

::: reveal
::: keypoint
==PI asks only whether $x$ beats $f^{+}$, never by how much.==
A near-certain tiny gain scores $\mathrm{PI}\approx1$, and an uncertain large gain whose mean does not beat $f^{+}$ scores at most $\tfrac12$.
EI weights each gain by its size, so a large uncertain gain can win.
:::
:::

::: note
Why PI plays it safe, and why EI exists. A point just beside the incumbent, with μ a hair above f⁺ and almost no uncertainty, wins almost surely: PI ≈ 1 for a gain of almost nothing. An unexplored point that could win big, but whose mean is no better than f⁺, scores at most ½. So PI keeps taking the safe sliver: it ranks bets by the chance of winning and ignores the payout. The patch is a margin ξ that counts only wins larger than ξ; it is a knob to tune, since a small ξ keeps the search local and a large one makes it wander. The fix is EI, which weights each win by its size (f − f⁺) and needs no knob. Until 2026-12-08 this was an old block panel on the slide.
:::

### Two candidates — PI and EI choose differently
{sub: Maximisation, incumbent 1, no improvement margin}

The posterior is $\mathcal N(1.10,0.05^2)$ at candidate A and $\mathcal N(1.00,0.50^2)$ at candidate B.\
UCB uses $\kappa=2$.

| Score | Candidate A | Candidate B | Choice |
|---|---|---|---|
| Mean only | $1.10$ | $1.00$ | A |
| PI | $\Phi(2)\approx0.977$ | $\Phi(0)=0.500$ | A |
| EI | $0.10\Phi(2)+0.05\phi(2)\approx0.1004$ | $0.50\phi(0)\approx0.1995$ | B |
| UCB | $1.10+2(0.05)=1.20$ | $1.00+2(0.50)=2.00$ | B |

::: keypoint
A offers a likely small gain.
B offers a less certain but possibly larger gain.
==The acquisition rule decides which gain is worth the next measurement.==
:::

### PI, EI and UCB pick different points on one posterior
::: widget acquisition-zoo {"try":"Change ξ and κ","tryAt":"bar"}
Each score and its $\argmax$ are drawn below one posterior from five observations.
==At $\xi=0$ PI picks the point beside the incumbent, and EI picks the uncertain gap where the maximum lies.==
:::

::: note
At ξ = 0, PI points at x = 0.630, hard against the incumbent at 0.65, buying a near-certain sliver. EI points at x = 0.470, into the wide-uncertainty valley where the true maximum actually is. Turn ξ up and PI walks out to meet EI; turn κ down and UCB collapses onto the greedy mean. The knob is the same knob in all three.
:::

### Temperature thread — UCB chooses between two heater commands
{sub: The shared teaching example, predicted before it is calculated}

The room is at 20 °C and the target is 22 °C, so the error is $x=-2$.\
A heater command $u\in[0,2]$ gives $x'=x+u$ at cost $c=(x')^2+u^2$.\
BO **never sees this formula**.\
It only runs an experiment and reads the score $f=-c$.

::: widget ucb-heater {"kappa":1,"scale":0.6}
**Predict** whether UCB at $\kappa=1$ picks **A**, the better mean with a narrow band, or **B**, the worse mean with a wide band.
Press → to add each bonus $\kappa\sigma$, then press → again to run the chosen experiment.
:::

::: keypoint
An acquisition value is neither a predicted reward nor a measured reward.
:::

::: note
UCB here is α(u) = μ(u) + κσ(u). Say aloud after the run: a disappointing experiment can still be informative, since the band at B collapses.
:::

### Try it — UCB with κ = 0
{sub: Work alone, and reveal only after writing an answer}

The beliefs are the same, but now $\kappa=0$.\
**Which candidate is selected?**\
**Does a better measured score show that $\kappa=0$ is the better policy?**

::: widget ucb-heater {"kappa":0,"scale":0.6,"try":"Drag κ","tryAt":"bar"}
Drag $\kappa$ after the reveal.
Each line's slope is its $\sigma$, so ==the more uncertain candidate gains faster as $\kappa$ grows==.
The choice flips where the lines cross.
:::

::: keypoint
One outcome of one choice is not evidence about the whole strategy.
:::

::: note
Distinguish a calculation about one acquisition choice from evidence about a whole optimisation strategy: the second needs many runs.
:::

### Maximising the acquisition — a cheap inner problem with an awkward shape
{sub: The inner problem of every BO round}

Every BO round ends in an inner problem, $\;x_{t+1}=\argmax_{x\in\mathcal X}\,\alpha_t(x)$.\
One evaluation of $\alpha_t$ is one GP prediction, which takes microseconds.\
BO can therefore afford ==thousands of evaluations of $\alpha_t$== per experiment.

::: widget acq-optimisers {"mode":"surface","try":"Drag the slice","tryAt":"bar"}
The surface is EI for a GP on twenty observations in $[0,1]^2$, coloured by $\sqrt{\alpha_t}$.
EI is ==flat almost everywhere, with a few narrow peaks==, because the GP is confident that most points cannot beat $f^+$.
:::


::: note
Source alignment: pp. 139–140 of the source. One GP prediction is O(n²) arithmetic, against hours for one experiment; the awkward part is the shape. The source's examples of each family (p. 140): conjugate gradient and BFGS; DIRECT; CMA-ES. The crosses on the surface are the twenty observations; drag the slice to see the profile. The source names three families of solver: gradient methods, Lipschitz-based heuristics and evolutionary algorithms, and the next three slides run one of each on this surface.
:::

### Method 1 — gradient ascent, from many starts
{sub: Wilson, Hutter and Deisenroth, “Maximizing Acquisition Functions for Bayesian Optimization” · NeurIPS 2018}
{math: compact}

::: paper
- Why it is here | It is the first family of inner solvers.
- What it is | It gives gradients of Monte Carlo acquisitions.
- Why it matters | BoTorch maximises its acquisitions in this way.
:::

EI's gradient has a closed form in $z=(\mu-f^+)/\sigma$, and the ascent step follows it:

$$\frac{\partial\,\mathrm{EI}}{\partial\mu}=\Phi(z),\quad \frac{\partial\,\mathrm{EI}}{\partial\sigma}=\phi(z)\quad\Longrightarrow\quad \nabla_x \alpha_t(x)=\Phi(z)\,\nabla_x\mu(x)+\phi(z)\,\nabla_x\sigma(x),\qquad x\leftarrow x+\eta\,\nabla_x \alpha_t(x)$$

::: widget acq-optimisers {"mode":"grad","scale":0.7}
Each → moves all six starts two ascent steps uphill, and the last → keeps the best end point.
:::

::: note
Source alignment: p. 141 of the source. Recipe as in BoTorch (Balandat et al., NeurIPS 2020): multi-start gradient-based optimisation of the acquisition. Wilson, Hutter & Deisenroth, *Maximizing acquisition functions for Bayesian optimization*, NeurIPS 2018, explain why this inner problem matters and how to take gradients of Monte Carlo acquisitions.
:::

### Method 2 — DIRECT, dividing rectangles
{sub: Jones, Perttunen and Stuckman, “Lipschitzian Optimization without the Lipschitz Constant” · J. Optimization Theory and Applications 1993}
{math: compact}

::: paper
- Why it is here | It is the second family, and it needs no gradients.
- What it is | It divides boxes and needs no Lipschitz constant.
- Why it matters | It is a standard global optimiser without derivatives.
:::

DIRECT samples the centre $c_j$ of each box, and $d_j$ is the box's centre-to-corner size.\
A $K$-Lipschitz $\alpha_t$ could reach at most $\alpha_t(c_j)+K d_j$ in box $j$.\
DIRECT divides every box that is best for ==*some*== $K\ge0$:

$$\exists K\ge0:\quad \alpha_t(c_j)+K\,d_j\;\ge\;\alpha_t(c_i)+K\,d_i\quad\text{for all boxes } i$$

::: widget acq-optimisers {"mode":"direct","scale":0.64}
Each → trisects the yellow, potentially optimal boxes along their longest side.
:::

::: note
Source alignment: pp. 142–146 of the source. Finkel's user guide (2003) is the source's second reference. Point at the right panel: it plots each box by size and value, and the selected boxes form its upper-right hull.
:::

### Method 3 — CMA-ES, moving a Gaussian
{sub: Hansen and Ostermeier, “Completely Derandomized Self-Adaptation in Evolution Strategies” · Evolutionary Computation 2001}
{math: compact}

::: paper
- Why it is here | It is the third family, and it moves a distribution.
- What it is | An evolution strategy that adapts a full covariance.
- Why it matters | It is a standard optimiser for non-smooth problems.
:::

In CMA-ES's own symbols, each generation **samples** $\lambda$ points, **selects** the $\mu$ best and **refits** the Gaussian.\
The update from generation $g$ to $g+1$, where $\mathbf x_{i:\lambda}$ is the $i$-th best sample with weight $w_i$:

$$\begin{aligned}
&\mathbf x^{(g+1)}\sim\mathbf m^{(g)}+\sigma^{(g)}\mathcal N\big(\mathbf 0,\mathbf C^{(g)}\big),\qquad
\mathbf m^{(g+1)}=\mathbf m^{(g)}+\textstyle\sum_{i=1}^{\mu}w_i\big(\mathbf x_{i:\lambda}^{(g+1)}-\mathbf m^{(g)}\big),\\
&\mathbf C_\mu^{(g+1)}=\textstyle\sum_{i=1}^{\mu}w_i\big(\mathbf x_{i:\lambda}^{(g+1)}-\mathbf m^{(g)}\big)\big(\mathbf x_{i:\lambda}^{(g+1)}-\mathbf m^{(g)}\big)^{\!\top}
\end{aligned}$$

::: widget acq-optimisers {"mode":"cma","scale":0.6}
Each → runs one generation, with the $\mu=6$ kept samples of $\lambda=12$ in blue and the refit in amber.
:::

::: note
Source alignment: pp. 147–149 of the source; Hansen, *The CMA Evolution Strategy: A Tutorial* (2016). CMA-ES searches with a Gaussian over inputs instead of a single point. The grey ellipse is the current Gaussian, drawn at 2σ; the weights w_i decrease with i. Here λ and μ are CMA-ES's own symbols (population size and number kept), not the GP's length scale and mean. The widget uses the rank-μ estimation shown on the source's p. 148, blended with the previous C; full CMA-ES adds evolution paths and step-size control.
:::

### Three optimisers for the inner problem — what each needs
{sub: What each one spends, and when to use it}

| | Gradient, multi-start | DIRECT | CMA-ES |
|---|---|---|---|
| uses | values **and gradients** of $\alpha_t$ | values only | values only, as ranks |
| global? | only through the starts | yes, by design, on a bounded box | partly: one Gaussian, helped by restarts |
| cost grows with dimension | mildly | fast | moderately |
| typical use | the default in BoTorch-style libraries | low-dimensional boxes | non-smooth or awkward $\alpha_t$ |

::: flow
- **Many cheap scores** | evaluate $\alpha_t$ hundreds or thousands of times
- **One selected input** | $x_{t+1}\approx\argmax_x \alpha_t(x)$
- !**One expensive measurement** | query the real objective and update the data
:::

::: keypoint
DIRECT and CMA-ES could optimise $f$ itself, but they need hundreds of evaluations.
==BO spends those evaluations on $\alpha_t$ instead.==
A local maximum of $\alpha_t$ gives a slightly worse query, not an extra experiment.
:::

::: note
Source p. 140 makes the point that DIRECT and CMA-ES could optimise f itself when f can be evaluated; an expensive f cannot afford their hundreds of evaluations.
:::

### The BO loop — learn, optimise, observe
{fill: center}

::: flow | | loop: new data, new posterior
- **Learn** | GP posterior $(\mu,\sigma)$ · *Lecture 2, over a function*
- **Optimise** | $x_{\text{next}}=\argmax_x \alpha(x)$ · *Lecture 1, over a cheap surrogate*
- !**Observe** | query $f(x_{\text{next}})$, append to $\mathcal D$ · *the one expensive step*
:::

::: reveal
The dashed return arrow makes this a loop.\
Each pass changes the belief, and the new belief changes the acquisition surface and the next query.\
==No method of Part I had a return arrow.==
:::

::: reveal
::: small
The loop touches $f$ only at the observe step.
All the optimisation happens on the surrogate.
The loop replaces scarce expensive evaluations by cheap evaluations of the surrogate.
:::
:::

### Bayesian optimisation as an algorithm — one box for the loop
::: algorithm Bayesian optimisation with expected improvement | input an initial design $\mathcal D_0=\{(x_i,y_i)\}_{i=1}^{n_0}$ and a budget $T$; output a recommendation $\hat x_T$
[initialise] $\mathcal D\leftarrow\mathcal D_0$
[for each] round $t=0,\dots,T-1$
  [fit] $\theta\leftarrow\argmax_\theta\ \log p(\mathbf y\mid\theta)$ on $\mathcal D$ // marginal likelihood, Act 2
  [compute] $\mu(x\mid\mathcal D)$ and $\sigma(x\mid\mathcal D)$ // the posterior predictive
  ! [choose] $x_{t+1}\leftarrow\argmax_x\ \red{\mathrm{EI}(x)}$ // the inner problem
  [observe] $y_{t+1}=f(x_{t+1})+\epsilon_{t+1}$ // the one expensive step
  [append] $\mathcal D\leftarrow\mathcal D\cup\{(x_{t+1},y_{t+1})\}$
[read off] $\hat x_T\leftarrow\argmax_x\ \mu(x\mid\mathcal D)$
---
the incumbent $f^{+}$ inside EI is the best value observed in $\mathcal D$, and one of the three optimisers solves the inner argmax
:::

::: reveal
::: keypoint
Only the lit line changes between PI, EI and UCB.
The demo on the next slide runs this box with EI and fixed hyperparameters, so it skips the fit line.
:::
:::

::: note
The box is the loop of the previous slide written so that it can be programmed. Refitting θ every round is the textbook version; the frontier's Wall 3 re-estimates it on a schedule. With noise, the recommendation is the maximiser of the posterior mean, not the luckiest noisy y.
:::

### EI on a quartic — ten queries reach the maximum
{sub: Example 4.1 · maximise $-1.3x^4+x^3+1.5x^2+1$ over $-1 \le x \le 1.5$ with noise $\sigma_\epsilon = 0.01$}

::: widget bo-run {"seed":5,"try":"Click a chart to pick a query"}
Press *next query* to let EI decide, or click a chart to choose a query yourself.
The second query goes to the far boundary $x=-1$, where the mean is ordinary but the uncertainty is large.
The search settles on $x=1.10$ by the eighth query, and ==the EI peak falls from $0.48$ to $0.002$==.
A small EI does not prove that the global optimum was found.
:::

::: note
The model then expects little additional improvement under this acquisition rule. The true maximum is x* = 1.1010, f* = 2.2427. The lecture's own run took eleven queries and stopped at x = 1.11, y = 2.24: the same answer, to the precision the noise allows.
:::

### Two representative BO applications — the same loop, different experiments
{sub: Jones, Schonlau and Welch · J. Global Optimization 1998, and Snoek, Larochelle and Adams · NeurIPS 2012}

::: cols
::: col “Efficient Global Optimization of Expensive Black-Box Functions”
::: paper
- Why it is here | It made a GP surrogate and expected improvement one method for engineering design.
- What it is | Kriging fitted to simulations, with each next run chosen by maximising EI.
- Why it matters | EGO is the standard reference for BO with expected improvement.
:::
:::
::: col.accent “Practical Bayesian Optimization of Machine Learning Algorithms”
::: paper
- Why it is here | It runs the same loop with model training as the expensive experiment.
- What it is | GP-based tuning of hyperparameters, with integrated kernel parameters and cost-aware EI.
- Why it matters | It made BO a standard tool for tuning machine-learning models.
:::
:::
:::

::: keypoint
A smooth posterior plot is a regression result.
**A better recommendation under the same budget** is an optimisation result.
:::

::: note
[EGO](https://doi.org/10.1023/A:1008306431147) · [Practical Bayesian Optimization](https://proceedings.neurips.cc/paper/2012/hash/05311655a15b75fab86956663e1819cd-Abstract.html). The decision x is an engineering design in EGO and a model's hyperparameters in Snoek et al.; one expensive observation is a simulation or physical evaluation in EGO, and training the model and measuring validation performance in Snoek et al. EGO stresses spending a small evaluation budget well; Snoek et al. add the treatment of kernel hyperparameters (an ARD Matérn 5/2 kernel, integrated by MCMC), evaluation duration (EI per second) and parallel experiments. Teaching experiment: give grid search, random search and BO the same initial observations and evaluation budget; plot the best observed value after each query; if evaluation costs differ, also compare elapsed cost; keep a separate test set for the final ML evaluation. The source's computational exercises (pp. 164–175 and 207–208, GPflowOpt-era) follow the same rule: Branin and polynomial functions (a local result against the global best, best value against query count), Goldstein and other test functions (acquisitions compared from the same starting observations and budget), airline-passenger regression (initial against fitted hyperparameters, held-out predictions), the modified Binh multi-objective problem (the Pareto set and the hypervolume before and after a query). Record the function, bounds, initial points, noise model, budget and seed before comparing methods; a good-looking posterior plot alone does not measure optimisation performance.
:::

### This loop is a policy — the first in the course
{fill: center}

::: cols
::: col The bandit
$$\pi:\big[(a_1,r_1),\dots,(a_{t-1},r_{t-1})\big]\to a_t$$

The goal is a policy $\pi^*$ that maximises $\E\big[\textstyle\sum_t r_t\big]$.
:::
::: col.accent Bayesian optimisation
$$\pi:\big[(x^1,y^1),\dots,(x^{n-1},y^{n-1})\big]\to x^n$$

A common goal is a good **final recommendation** $\hat x_T$ that maximises $\E[f(\hat x_T)]$ after $T$ queries.
:::
:::

::: reveal
::: keypoint
Both are rules that map ==the history to the next action==.
Cumulative reward values every trial.
Final-design optimisation values only the recommendation after the trials.
:::
:::

::: note
An acquisition rule and an RL exploration rule both turn current information into the next action. Their stored objects differ: a GP posterior describes uncertainty about a function; a standard Q-table estimates expected returns and is not itself a posterior distribution. In Lecture 8, an exploration rule acts on those estimates.
:::

### Discuss — cumulative reward or final recommendation
{sub: Decide each case before the next slide}

::: cols
::: col Six problems
1. Tuning a network's hyperparameters on a GPU cluster
2. Choosing which headline each visitor to a news site sees
3. Assigning doses to patients in a clinical trial
4. Screening alloy compositions, one furnace run each
5. Setting yaw angles on a wind farm that is selling its power
6. Tuning a walking robot's gait on the real hardware
:::
::: col.accent Three questions
1. **Which objective applies**, $\E\big[\sum_t r_t\big]$ or $\E[f(\hat x_T)]$, and what in the problem decides it?
2. **How should exploration change** over the budget, and should it come early or late?
3. **What is handed over at the end**: the last query, the best observed $y$, or $\argmax_x\mu(x)$?
:::
:::

::: note
Pairs, three minutes. Ask one question the students can settle among themselves: *does anyone lose anything when a trial goes badly?* That decides the objective. Leave problem 6 for last — it fits neither column cleanly, which is the point.
:::

### Answers — the objective sets how much to explore
{sub: simple regret $f^*-f(\hat x_T)$ against cumulative regret $\sum_t\big(f^*-f(x^t)\big)$, with $f^*=\max_x f(x)$}

| | Only the answer counts | Every trial counts |
|---|---|---|
| Problems | 1 hyperparameters · 4 alloys | 2 headlines · 3 doses · 5 live wind farm |
| A poor query costs | one unit of budget, since only $\hat x_T$ is deployed | budget **and** reward, since each trial is a payoff or a patient |
| Exploration | cheap, and still worth it at the last query | repaid over the remaining horizon: explore early, exploit late |
| Suited rules | EI, knowledge gradient, entropy search | UCB, GP-UCB, Thompson sampling |
| Hand over | $\argmax_x\mu(x)$, not the luckiest noisy $y$ | nothing separate: the queries were the product |

::: reveal
::: keypoint
The objective sets the exploration schedule, and no rule is best for both objectives.
:::
:::

::: note
EI belongs in the left column: it is the one-step-optimal rule when the recommendation must be a point already evaluated and observations are noise-free. Knowledge gradient drops that restriction and recommends argmax μ(x). The Act 4 regret widget plots cumulative regret, so it is scoring the right-hand column. Bubeck, Munos & Stoltz, ALT 2009 (https://doi.org/10.1007/978-3-642-04414-4_7), proved that smaller cumulative regret forces a larger lower bound on simple regret. Problem 6, the walking robot, is a hybrid: only the final gait matters, but a query that topples the robot is costly. Safe BO such as SafeOpt keeps the final-answer objective and queries only where the posterior is confidently safe.
:::

### Check — the acquisition function's job
{q: 3}

::: quiz An acquisition function turns a GP posterior into the next query.<br>Why not simply query the point with the highest posterior *mean*?
- Because the mean is biased upward wherever data is scarce
- Because the mean has no maximum when the domain is continuous
- =Because that is pure exploitation, which never visits the regions the model knows nothing about
- Because the posterior mean is not differentiable, so it cannot be maximised
A query at the maximum of the mean trusts the model exactly where it has the least data.\
Every acquisition function trades the mean against the **variance**.\
That trade returns as $\varepsilon$-greedy in Lecture 8.\
Lecture 5 shows a design pipeline that optimises the surrogate alone and fails.
:::

## Act 4 — the bandit view, and three extensions
{short: ACT 4, num: Act 4}

**Q4.** Bayesian optimisation is a bandit with infinitely many arms.\
A context makes it a contextual bandit, and dynamics make it reinforcement learning.\
Constraints and several objectives change only the acquisition function.

### Bayesian optimisation is a bandit with infinitely many arms
{q: 4}

::: qstrip
:::

Put a slot machine under every point of the domain.\
Arm $x$ pays $f(x)$ plus noise, the payouts are unknown, and the number of pulls is fixed.\
This problem is the $n$-armed bandit with $\hl{n=\infty}$.\
The ==kernel== makes it tractable, because one pull informs the neighbouring arms.

::: reveal
::: cols
::: col What the bandit contributes
It contributes the word *policy* and the bare trade-off.\
The trade-off sets **new information** against **known information**.\
A Bayesian finite bandit carries one posterior per arm.
:::
::: col.accent What BO contributes
It contributes structure.\
A kernel lets one observation inform other inputs.\
This structure saves evaluations when the smoothness assumption fits the problem.
:::
:::
:::

::: reveal
::: small
The bandit's Bayesian form is Lecture 2's coin.
Arm $i$ has the posterior $\mathrm{Beta}(1+w_i,\,1+l_i)$ after $w_i$ wins and $l_i$ losses, with mean $\rho_i=\frac{w_i+1}{w_i+l_i+2}$.
The pseudo-count update now serves as ==a belief state that an action changes==.
:::
:::

::: note
The GP additionally couples rewards across input locations, which a finite bandit cannot do. There is no universal small-query guarantee: the kernel reduces the number of evaluations only when its smoothness assumption fits.
:::

### The finite bandit — an incremental mean per arm
{sub: Evaluative feedback and incremental learning}

A pull reveals the reward of **the chosen arm** only.\
Arm A has three observed rewards $1,0,1$, so $Q_3(A)=2/3$.\
One more reward of 0 gives the incremental update:

$$Q_4(A)=Q_3(A)+\tfrac14(0-Q_3(A))=\tfrac12.$$

| Choice rule | What it uses | Remaining issue |
|---|---|---|
| Greedy, optimistic initial values | the largest estimate, or a hopeful start | early luck can mislead, and optimism fades |
| $\varepsilon$-greedy, softmax | uniform exploration, or reward-based randomisation | exploration depends on the rate or the temperature |
| UCB | the mean plus an uncertainty bonus | confidence assumptions and reward scale matter |

A constant step size tracks changing rewards, because it forgets old observations.\
The step $\eta_k=1/(k+1)$ gives the sample average in a stationary problem.

::: note
Source alignment: original PDF pp. 69–94.
:::

### The bandit rules return in Lectures 8 and 10
{sub: The source's bandit toolkit, three lectures early}

| rule | form | returns as |
|---|---|---|
| **Action value** | $Q_t(a)=\frac{r_1+\cdots+r_{k_a}}{k_a}$, greedy $a_t=\argmax_a Q_t(a)$ | the $Q$-function, Lecture 8 |
| **Incremental update** | $Q_{k+1}=Q_k+\eta_k\big[r_{k+1}-Q_k\big]$ | the form of every RL update: new ← old $+$ step $\times$ (target $-$ old) |
| **$\varepsilon$-greedy** | $\pi(a)=1-\varepsilon+\tfrac{\varepsilon}{\lvert\mathcal A\rvert}$ if $a=a^*$, else $\tfrac{\varepsilon}{\lvert\mathcal A\rvert}$ | Lecture 8's exploration rule, unchanged |
| **Softmax** | $\pi_t(a)=e^{Q_t(a)/\tau}\big/\sum_b e^{Q_t(b)/\tau}$ | the Boltzmann policy, greedy as $\tau\to0$ |
| **Reinforcement comparison** | $p_{t+1}(a_t)=p_t(a_t)+\beta[r_t-\bar r_t]$ | a forerunner of Lecture 10's policy gradient |
| **UCB** | $a_t=\argmax_i\big(\mu_i+\kappa\sqrt{2\ln t / n_i}\big)$ | $\mu(x)+\kappa\sigma(x)$, this lecture, on a continuum |

::: keypoint
Every rule in the table returns in Part IV, and UCB is already this lecture's rule.
Lecture 10's policy gradient updates every preference, and reinforcement comparison updates only the chosen arm.
:::

::: note
Source alignment: the source develops the finite-armed bandit in full before BO (pp. 69–94). The step η_k = 1/(k+1) gives the sample average; a constant η gives exponential recency weighting. For a stationary finite bandit with sufficient sampling, sample averages converge to the action means; under fixed ε and a unique best arm, its selection probability approaches 1 − ε + ε/|A|, so exploration has a continuing cost. Preference and pursuit (pp. 87–91) are different updates. Reinforcement comparison stores preferences h(a) and a reward baseline r̄ and raises the chosen arm's preference when its reward beats the baseline. Pursuit stores Q(a) and π(a) and moves the probabilities toward the greedy action: π_{t+1} = (1 − β)π_t + β e_{a*}, 0 < β < 1, which keeps them nonnegative and summing to one. The exact softmax bandit policy gradient updates every preference, h_b ← h_b + α(r − r̄)[1{b = a} − π(b)]; the source's chosen-arm-only rule is not that formula. Until 2026-12-08 this table and the preference slide were Backup 4 and a backup slide.
:::

### Exploration rates compared — ε-greedy against UCB
::: widget explore-regret {"seed":21,"try":"Switch the rule, drag the dial","tryAt":"bar"}
Pure greed at $\varepsilon=0$ locks onto the first arm that pays and never recovers.
Constant exploration at $\varepsilon=0.5$ pays a fixed cost on every round.
==UCB explores where the uncertainty is, not at random.==
:::

::: note
Ten arms, unknown payout probabilities, a thousand pulls, cumulative regret on the vertical axis. Compare the fixed exploration rates with UCB in this simulated run. That is the whole argument for μ + κσ, made without a Gaussian process anywhere in sight.
:::

### Contextual BO — the best input depends on a context
Often a **context** $c$ is revealed just before each decision, and the best action depends on it.\
The season sets the best price, the patient sets the best treatment, and the wind direction sets the best yaw angles.\
The target is a map from context to action:

$$x^* = \pi^*(c) = \argmax_x f(x;c)$$

::: reveal
::: cols
::: col A kernel on the context
A product kernel adds the context:

$$k\big((x,c),(x',c')\big) = k_X(x,x')\cdot k_C(c,c')$$

It couples function values at similar inputs and similar contexts.
:::
::: col.accent The rule this builds
It keeps a belief built from past $(c,x,y)$ data.\
It chooses the next action for the observed context.\
Its goal is cumulative reward or a final design.
:::
:::
:::

::: reveal
::: small
The contextual learner of the professor's wind-farm study starts below a greedy controller and overtakes it later.
:::
:::

::: note
Similar values do not guarantee similar argmax locations, especially when two peaks nearly tie. With a context-arrival model and a horizon, the decisions can be formulated over a belief state; a myopic acquisition rule is not generally the optimal policy of that planning problem. In the wind-farm study the contextual learner starts at 0.79 average power efficiency against a greedy controller's 0.93, crosses it at roughly 2 500 iterations, and finishes ahead at 0.94. The run illustrates a short-term exploration cost and a later benefit; other problems and exploration rules need not show the same pattern.
:::

### Unknown constraints — feasibility is learned from experiments
{sub: Gardner, Kusner, Xu, Weinberger and Cunningham, “Bayesian Optimization with Inequality Constraints” · ICML 2014}

::: paper
- Why it is here | Here the experiment itself measures the constraint.
- What it is | BO with a GP for the constraint and the rule EI × PF.
- Why it matters | It applied EI × PF to tuning ML models.
:::

This constraint is ==as expensive as the objective==, and feasibility is known only after the run.

$$\max_x f(x)\quad\text{subject to}\quad c(x)\le c_{\max}$$

| Setting in the source | Maximise $f(x)$ | Constraint $c(x)\le c_{\max}$ |
|---|---|---|
| Tuning an approximate ML model | speed, as a shorter test time | accuracy must match the exact model |
| Chemical experimental design | process yield | unwanted by-product below a threshold |
| CPU micro-architecture | processor speed | power usage within a fixed budget |

::: reveal
::: keypoint
**One experiment returns both numbers**, $y^F\approx f(x)$ and $y^C\approx c(x)$.
BO needs a belief about each, and an acquisition score does not guarantee a safe design.
:::
:::

::: note
Source alignment: original PDF pp. 176–178. Lecture 1 could check c(x) before spending anything; here you learn whether x was feasible only after running it. The data set grows in pairs. A good predicted objective is not enough: feasibility is also uncertain. The source also writes several constraints as h_i(x) < a_i; that form returns two slides on. The source writes the threshold as λ; here it is c_max, because λ is the GP length scale.
:::

### Constrained BO — one GP for the objective and one GP for the constraint
{sub: The BO loop with a second GP}

::: flow | | loop: both data sets grow
- **Learn twice** | a GP for $f$ and a GP for $c$
- **Choose** | $x_{t+1}=\argmax_x \alpha_t(x;\mathcal D^F_t,\mathcal D^C_t)$
- !**Run one experiment** | observe $y^F_{t+1}$ *and* $y^C_{t+1}$
- **Append** | $(x_{t+1},y^F_{t+1})\to\mathcal D^F$, $\;(x_{t+1},y^C_{t+1})\to\mathcal D^C$
:::

::: cols
::: col Objective GP
$f(x)\mid\mathcal D^F\sim\mathcal N\big(\mu_F(x),\sigma_F^2(x)\big)$ estimates how much a design could improve performance.\
It is the GP of Act 2, unchanged.
:::
::: col.accent Constraint GP
$c(x)\mid\mathcal D^C\sim\mathcal N\big(\mu_C(x),\sigma_C^2(x)\big)$ estimates how likely a design is to be feasible.\
It uses the same machinery with its own hyperparameters $\theta^C$.
:::
:::

::: reveal
Only the acquisition $\alpha_t$ is new, and it must read **both** posteriors.\
The source builds it by editing EI.
:::

::: note
Source alignment: original PDF p. 179.
:::

### Constrained improvement — two edits to EI
{sub: From $I(x)$ to $\Delta(x)\,I(x)$}

EI is $\operatorname{EI}(x)=\mathbb E[I(x)\mid\mathcal D]$, where the improvement is $I(x)=\max\big(0,f(x)-f^{+}\big)$.\
Constraints enter through two edits:

::: cols
::: col 1 · The incumbent must be feasible
An infeasible result cannot be shipped, so it is no benchmark.\
The incumbent becomes the best **feasible** observation:
$$f^+=\max\{\,y^F_i : y^C_i\le c_{\max}\,\}$$
:::
::: col.accent 2 · Infeasible points improve nothing
$$I_C(x)=\Delta(x)\,I(x),\qquad \Delta(x)=\begin{cases}1 & c(x)\le c_{\max}\\ 0 & \text{otherwise}\end{cases}$$
:::
:::

::: reveal
$\Delta(x)$ is unknown before the experiment, so it is a **Bernoulli** variable, and $Y\sim\mathrm B(p)$ has $\mathbb E[Y]=1\cdot p+0\cdot(1-p)=p$.\
The constraint GP gives its parameter, the probability of feasibility:

$$\mathbb E[\Delta(x)]=\operatorname{PF}(x)=P\big(c(x)\le c_{\max}\mid\mathcal D^C\big)=\int_{-\infty}^{c_{\max}}p\big(c(x)\mid\mathcal D^C\big)\,dc=\hl{\Phi\!\left(\frac{c_{\max}-\mu_C(x)}{\sigma_C(x)}\right)}$$
:::

::: note
Source alignment: original PDF pp. 180–181. The source writes $\Pr(x)$ for $\operatorname{PF}(x)$, the probability of feasibility.
:::

### Expected constrained improvement — PF × EI
{sub: Where independence is used}

$$\operatorname{EI}_C(x)=\mathbb E\big[\Delta(x)\,I(x)\mid\mathcal D^F,\mathcal D^C\big]\;\overset{\text{indep.}}{=}\;\underbrace{\mathbb E\big[\Delta(x)\mid\mathcal D^C\big]}_{\operatorname{PF}(x)}\;\underbrace{\mathbb E\big[I(x)\mid\mathcal D^F\big]}_{\operatorname{EI}(x)}$$

$\Delta(x)$ depends only on $c(x)$, and $I(x)$ depends only on $f(x)$.\
Two separate GPs make $c(x)$ and $f(x)$ independent at each $x$, so the expectation factorises.\
Both factors have closed forms, so the score costs one extra GP prediction.

::: reveal
| Candidate | $\operatorname{EI}(x)$ | $\operatorname{PF}(x)$ | $\operatorname{EI}_C(x)$ |
|---|---:|---:|---:|
| A, promising but risky | 2.0 | 0.20 | 0.40 |
| B, modest but safe | 1.0 | 0.90 | **0.90** |

B has less potential improvement but more **expected feasible improvement**.\
$\operatorname{PF}$ acts as a soft veto, and $\operatorname{PF}\to1$ gives back ordinary EI.
:::

::: note
Source alignment: original PDF p. 182. The source calls the step "conditional independence of $c(x)$ and $f(x)$ given $x$"; it is a modelling choice made by fitting two independent GPs, not a fact about the experiment. PF → 0 silences any EI.
:::

### Constrained BO, run — EI × PF against plain EI
::: widget constrained-ei {"try":"Switch EI × PF and EI alone","tryAt":"bar"}
The top panel is the objective GP, and the middle panel is the constraint GP with its threshold $c_{\max}$.
The bottom panel shows PF in green, EI dashed and ==the maximised score== in amber.
Press → to spend one query, or switch to *EI alone* to replay the budget without $c$.
:::

::: note
Red shading is where c > c_max — drawn for us, unknown to the algorithm. EI alone ignores the constraint and replays the same budget.
:::

### Several constraints — PF becomes a product
{sub: The source's extension, and what the formula leaves open}

For constraints $c_i(x)\le c_{i,\max}$, $i=1,\dots,m$, only $\operatorname{PF}$ changes, and $\operatorname{EI}_C=\operatorname{PF}\cdot\operatorname{EI}$ stays.

$$\operatorname{PF}(x)=P\big(c_1(x)\le c_{1,\max},\dots,c_m(x)\le c_{m,\max}\mid\mathcal D^C\big)\;\approx\;\prod_{i=1}^{m}P\big(c_i(x)\le c_{i,\max}\mid\mathcal D^C\big)$$

The product is exact when each $c_i$ has its own independent GP.\
Correlated constraints need their **joint** posterior.

::: reveal
| Situation | What the formula says | What to do |
|---|---|---|
| No feasible observation yet | $f^+$ is undefined, so EI is too | maximise $\operatorname{PF}(x)$ alone until one feasible point is found |
| Constraint is cheap or known | nothing to learn about $c$ | check it directly and search only the feasible set, as in Lecture 1 |
| An infeasible trial is unacceptable | $\operatorname{EI}_C$ only *discourages* risky queries | the *safe* BO of Sui et al. 2015 queries only a confidently safe set |
:::

::: reveal
::: small
In Gardner et al.'s 2-D tests, plain BO piles its queries onto the infeasible optimum.
==Constrained BO concentrates on the best feasible region==, as the widget showed in 1-D.
:::
:::

::: note
Source alignment: original PDF pp. 183–185. The source closes (pp. 184–185) with Gardner et al.'s 2-D tests: uniform sampling spreads its budget everywhere, plain BO piles queries onto the infeasible optimum, and constrained BO concentrates on the best feasible region. Gardner, Kusner, Xu, Weinberger & Cunningham, *Bayesian Optimization with Inequality Constraints*, ICML 2014. Sui, Gotovos, Burdick & Krause, *Safe Exploration for Optimization with Gaussian Processes*, ICML 2015.
:::

### Several objectives — a Pareto set replaces one best number
{sub: The fastest car and the most economical car are different cars}

The unknown for $m$ objectives is a vector $\mathbf f(x)=\big(f_1(x),\dots,f_m(x)\big)$, and no single value can play $f^+$.\
In this section ==fuel and time are both minimised==, so better designs lie toward the lower left.

::: widget mobo-hypervolume {"mode":"front","try":"Click any car"}
A design $\mathbf y''$ **dominates** $\mathbf y'$, written $\mathbf y''\succ\mathbf y'$, when it is no worse in every objective and strictly better in one.
The **Pareto set** is $P(Y)=\{\mathbf y'\in Y:\nexists\,\mathbf y''\in Y,\ \mathbf y''\succ\mathbf y'\}$.
:::

::: note
Source alignment: original PDF pp. 186–189. The car photographs of p. 187 become points; its green "no better car regarding both" box is the widget's first step, and p. 188's Pareto front and utopia point are its last. The rest of Chapter 4 maximises $f$; this section minimises, as the source does — say so once, aloud.
:::

### Multi-objective BO — the Pareto front replaces the incumbent
{sub: One GP per objective, and only the acquisition function is new}

::: flow | | | loop: new data, new front
- **Learn** | one GP per objective
- **Construct** | $\alpha_t\big(x;P(\mathcal D_t)\big)$ from the front
- **Decide** | $x_{t+1}=\argmax_x \alpha_t$
- !**Observe** | a *vector* $\mathbf y_{t+1}$, appended
:::

| | One objective | Several objectives |
|---|---|---|
| The best so far | the incumbent $f^+$ | the Pareto front $P(\mathcal D_t)$ |
| What one outcome improves | how far $f(x)$ beats $f^+$ | ==the hypervolume it adds to $P$==, $\mathrm{HVI}\big(P,\mathbf f(x)\big)$ |
| Chance of any improvement | PI | **PHVI** |
| Improvement, on average | EI | **EHVI** |
| A cheaper stand-in | none | **HVPI** $=\mathrm{HVI}(P,\boldsymbol\mu)\times\mathrm{PHVI}$ |

::: note
Source alignment: original PDF pp. 190 and 196. The line to say: each multi-objective acquisition is a single-objective one with "beats $f^+$" replaced by "adds hypervolume to $P$" — so the one new object to understand is the hypervolume.
:::

### Hypervolume — one number for a whole front
{sub: What the front dominates, what one outcome adds, and where that gain is positive}

::: widget mobo-hypervolume {"mode":"hvi","try":"Drag the red point f"}
The reference point $r$ is a poor corner that bounds the area, and it is fixed before the search, so the formulas omit it.
An outcome inside the blue region is dominated and adds nothing.
:::

::: wformulas
- $$\textcolor{#2563EB}{\mathrm{HV}(P)}=\operatorname{area}\Big(\bigcup_{\mathbf p\in P}\,[\mathbf p,\ r]\Big)\qquad\text{the region the front dominates, fenced off by } r$$
- $$\textcolor{#D97706}{\mathrm{HV}\big(P,\mathbf f(x)\big)}=\mathrm{HV}\big(P\cup\{\mathbf f(x)\}\big)\qquad\text{the same area, with one more point in the set}$$
- $$\mathrm{HVI}\big(P,\mathbf f(x)\big)=\textcolor{#D97706}{\mathrm{HV}\big(P,\mathbf f(x)\big)}-\textcolor{#2563EB}{\mathrm{HV}(P)}$$
- $$\mathrm{HVI}\big(P,\mathbf f(x)\big)>0\ \text{ for }\ \mathbf f(x)\in\textcolor{#16A34A}{A(P)},\qquad \mathrm{HVI}\big(P,\mathbf f(x)\big)=0\ \text{ otherwise}$$
:::

::: note
Source alignment: original PDF pp. 191–195, on the source's own coordinates — its five Pareto points and $r$. The HVI rectangle of p. 194 is $(4.4-3.4)\times(4.2-3.2)=1$.
:::

### PHVI — the probability that the outcome improves the front
{sub: Probability of improvement, with “beats $f^+$” replaced by “lands in $A(P)$”}

::: widget mobo-hypervolume {"mode":"phvi","try":"Drag the mean, widen σ"}
Press → to shade the belief that lands in $A(P)$, then press again to count 160 draws.
:::

::: wformulas
- $$\textcolor{#D64545}{p\big(\mathbf f(x)\big)}=\prod_{j=1}^{m}\mathcal N\big(f_j(x);\,\mu_j(x),\sigma_j^2(x)\big)\qquad\text{one independent GP per objective}$$
- $$\mathrm{PHVI}(P,x)=\int_{\mathbf f\in\textcolor{#16A34A}{A(P)}}\textcolor{#D64545}{p\big(\mathbf f(x)\big)}\,d\mathbf f$$
- $$\mathrm{PHVI}(P,x)=\int_{\mathbf f\in\textcolor{#16A34A}{A(P)}}\textcolor{#D64545}{p\big(\mathbf f(x)\big)}\,d\mathbf f\;\approx\;\frac1N\sum_{k=1}^{N}\mathbf 1\big[\mathbf f^{(k)}\in\textcolor{#16A34A}{A(P)}\big],\qquad \mathbf f^{(k)}\sim p\big(\mathbf f(x)\big)$$
:::

::: note
Source alignment: original PDF pp. 197–199; the contours sit where p. 198 draws them. The widget's PHVI is exact: $A(P)$ splits into vertical strips — one left of the front, one under each Pareto point — and each contributes $P(f_1\in\text{strip})\,P(f_2<\text{its cap})$. The product form of the density assumes one independent GP per objective.
:::

### EHVI — the expected hypervolume improvement
{sub: Expected improvement for a set, with every outcome weighted by the hypervolume it adds}

::: widget mobo-hypervolume {"mode":"ehvi","try":"Drag the mean, widen σ"}
Press → for three possible outcomes ①–③ and a dominated outcome ④, then for 160 draws.
:::

::: wformulas
- $$\mathrm{EHVI}(P,x)=\mathbb E\big[\max\{0,\mathrm{HVI}(P,\mathbf f(x))\}\big]=\int_{\mathbf f(x)\in\textcolor{#16A34A}{A(P)}}\mathrm{HVI}\big(P,\mathbf f(x)\big)\,\textcolor{#D64545}{p\big(\mathbf f(x)\big)}\,d\mathbf f$$
- $$\mathrm{EHVI}(P,x)\;\approx\;\frac1N\sum_{k=1}^{N}\mathrm{HVI}\big(P,\mathbf f^{(k)}\big),\qquad \mathbf f^{(k)}\sim\textcolor{#D64545}{p\big(\mathbf f(x)\big)}\quad\text{each draw's gain, averaged}$$
:::

::: note
Source alignment: original PDF pp. 200–204; outcomes ①–③ are the three points of pp. 201–203. For two objectives the integral has a closed form, which is the widget's "exact" value; with more objectives it is usually estimated by Monte Carlo. The exact form: since $\mathrm{HVI}(P,\mathbf f)=\int_{A(P)}\mathbf 1[\mathbf f\le\mathbf z]\,d\mathbf z$, $\mathrm{EHVI}=\int_{A(P)}\Phi_1(z_1)\,\Phi_2(z_2)\,d\mathbf z$, which factorises strip by strip with $\int\Phi\big(\tfrac{z-\mu}{\sigma}\big)dz=\sigma\,[u\Phi(u)+\phi(u)]$. Analytic EHVI and its gradient: Yang, Emmerich, Deutz & Bäck (2019).
:::

### HVPI — the improvement at the mean, times PHVI
{sub: A cheaper stand-in for EHVI that misses one kind of candidate}

::: widget mobo-hypervolume {"mode":"hvpi","try":"Drag the mean, widen σ"}
Press → for the rectangle at the mean, the product, and EHVI beside it.
Two candidates follow: **A** has a near-certain small gain, and **B** has a wide belief with a dominated mean.
:::

::: wformulas
- $$\mathrm{HVI}\big(P,\boldsymbol\mu(x)\big)\qquad\text{the gain if the outcome landed exactly on its mean}$$
- $$\mathrm{HVPI}(P,x)=\mathrm{HVI}\big(P,\boldsymbol\mu(x)\big)\times\mathrm{PHVI}(P,x)$$
- $$\mathrm{HVPI}=\mathrm{HVI}\big(P,\mathbb E[\mathbf f]\big)\times\Pr\big(\mathbf f\in\textcolor{#16A34A}{A(P)}\big)\;\ne\;\mathbb E\big[\mathrm{HVI}(P,\mathbf f)\big]=\mathrm{EHVI}$$
- $$\mathrm{HVPI}=\mathrm{HVI}(P,\boldsymbol\mu)\times\mathrm{PHVI}:\qquad \mathrm{HVI}(P,\boldsymbol\mu_B)=0\ \Rightarrow\ \mathrm{HVPI}_B=0\ \text{ for every }\sigma_B$$
:::

::: note
Source alignment: original PDF p. 205. The source's HVPI figure reuses p. 203's outcome; here the rectangle stands at the mean, which is where the formula evaluates it. Before the last press, ask which candidate each rule picks: A has PHVI 0.954 and HVPI 0.453; B has EHVI 0.615 against A's 0.487, and HVPI exactly 0 because its mean is dominated. It is Act 3's "Two candidates — PI and EI choose differently", with two objectives: only EHVI weighs how far as well as how likely, so only EHVI can pick B — as EI could, and PI could not.
:::

### Computing EHVI — more objectives, correlated outputs, batches and contexts
{sub: Where the two-objective picture needs more machinery}

| Situation | What changes |
|---|---|
| Two objectives, independent GPs | exact and differentiable: split $A(P)$ into strips and integrate each in closed form |
| Three or more objectives | $A(P)$ splits into boxes whose number grows quickly with $m$, so Monte Carlo is the usual fallback |
| Correlated objectives | draw $\mathbf f(x)$ jointly from a multi-output GP, as at the end of Act 2 |
| A batch of $q$ experiments | qEHVI: Monte Carlo over the joint outcome of all $q$ experiments |
| A context $c_{t+1}$ seen first | contextual MOBO: build the front from $\boldsymbol\mu(x,c_{t+1})$, then choose $x_{t+1}$ for that context |

::: keypoint
Multiple outputs describe **what is predicted**.
Multiple objectives describe **what is valued**.
Every variant keeps the hypervolume improvement and changes only how its expectation is computed.
:::

::: note
Source alignment: original PDF pp. 204 and 206–208 — the 3-D EHVI figure of Yang et al., contextual MOBO, and the GPflowOpt HVI example. The two-objective strips: K. Yang, M. Emmerich, A. Deutz & T. Bäck, *Multi-objective Bayesian global optimization using expected hypervolume improvement gradient*, Swarm and Evolutionary Computation 44 (2019). qEHVI: S. Daulton, M. Balandat & E. Bakshy, *Differentiable expected hypervolume improvement for parallel multi-objective Bayesian optimization*, NeurIPS 2020. Until 2026-12-08 this slide sat in an Extensions section after the closing.
:::

### Bandits, BO and RL in one table — known or unknown model, one state or many
::: table center
|   | **Model known**: only exploitation | **Model unknown**: explore vs exploit |
|---|---|---|
| **Single state** *(optimum action)* | optimisation *(Lec 1)* | ==bandit · Bayesian optimisation *(Lec 4)*== |
| **Multiple states** *(optimum policy)* | dynamic programming *(Lec 7)* | contextual bandit → reinforcement learning *(Lec 8, 10)* |
:::

::: reveal
The bottom row covers Part IV, and the right column is the course's central axis.\
A contextual bandit lacks one ingredient of full RL: **state dynamics**.\
In BO the action does not change the world that it measures.\
==The bandit becomes reinforcement learning once the action moves the state.==
:::

::: reveal
::: small
The explore–exploit machinery of this lecture carries over intact.
RL adds a **value function** for the future that an action opens, not only the reward it returns.
Lecture 7 introduces the value function.
:::
:::

### Check — what BO assumes it may do
{q: 4}

::: quiz Bayesian optimisation is a loop: fit, choose, **evaluate**, repeat.<br>Which assumption does the next lecture take away?
- That $f$ is smooth enough for a GP prior
- That the domain is low-dimensional
- That evaluations are noiseless
- =That $f$ can be queried at any chosen point and returns an answer
BO is sample-efficient because it chooses where to look, and that choice needs an **oracle** to call.\
Lecture 5 removes the oracle and gives only a fixed dataset that someone else gathered.\
The loop collapses to a single pass.\
The model itself must then rebuild every safeguard that the loop provided.
:::

## Three walls of the textbook loop, and the research on each
{short: FRONTIER, num: Frontier}

The loop of Acts 1 to 3 assumed **a kernel that can be chosen**, **few inputs** and **few observations**.\
Real problems break all three assumptions.\
Each break started a research stream, and our lab has papers in each.

### Three walls between the textbook loop and real problems
{sub: Each stream replaces one exact GP calculation with a learned or approximate one}

::: widget bo-frontier {"mode":"map","try":"Click any paper"}
Press → for each wall, and click any paper to see what it does.
**Filled** chips are our lab's papers, and a **dashed** chip marks a paper that answers a second wall too.
:::

::: note
Source alignment: original PDF pp. 209–225 — input-dimension scalability, data-point scalability, the frequency of parameter updates, and GPs combined with deep learning. They are regrouped here as three walls; refitting frequency belongs to Wall 3, since every refit pays O(n³). Lab papers: https://silab.kaist.ac.kr/publications-2/.
:::

### Wall 1 — a hand-picked kernel decides the next experiment
{sub: Seven observations, with SE, Matérn-1/2 and periodic kernels fitted by marginal likelihood}

::: widget bo-frontier {"mode":"kernel"}
Press → for each kernel, then for all three together.
The log evidence $\log p(\mathbf y\mid k,\hat\theta)$ ranks the kernels that were tried, but it cannot propose a new one.
:::

::: note
Source alignment: original PDF pp. 22–25 (a kernel is an assumption) and p. 221 (refitting hyperparameters). Each kernel's hyperparameters come from a grid search over the type-II likelihood, with σ_ε = 0.05 and a constant mean. Before each press, ask: where will this kernel send the next experiment?
:::

### Wall 1 — average the prior, learn it, or transfer it
{sub: Three ways to replace a hand-picked kernel}

| Stream | Idea | Representative work | Our lab |
|---|---|---|---|
| **Average or choose** | integrate over $\theta$,<br>or search kernel structures by evidence | Snoek et al. 2012<br>Duvenaud et al. 2013<br>Malkomes et al. 2016 | |
| **Learn a richer kernel** | a spectral mixture can represent any stationary kernel, and a network can learn the features | Wilson & Adams 2013<br>Wilson et al. 2016 | ==spectral-mixture kernels by random features==<br>Jung, Song & Park, ICML 2022 |
| **Transfer from related tasks** | meta-learn the prior with neural processes, prior-fitted networks or pre-trained GPs | Garnelo et al. 2018<br>Müller et al. 2022<br>Wang et al. 2024 | ==Bayesian ConvDeepSets==, Jung & Park, AISTATS 2023<br>meta-BBO for traffic lights, Yun, Lee et al., KDD 2024 |

::: keypoint
A richer kernel moves the guess from the kernel's **form** into its **parameters**, and many parameters overfit a few points.
:::

::: note
Snoek, Larochelle & Adams, NeurIPS 2012 (MCMC over hyperparameters); Duvenaud, Lloyd, Grosse, Tenenbaum & Ghahramani, ICML 2013; Malkomes, Schaff & Garnett, NeurIPS 2016; Wilson & Adams, ICML 2013; Wilson, Hu, Salakhutdinov & Xing, AISTATS 2016; Garnelo et al., ICML 2018; Müller, Hollmann, Pineda Arango, Grabocka & Hutter, ICLR 2022 (and PFNs4BO, ICML 2023); Wang et al., *Pre-trained Gaussian processes for Bayesian optimization*, JMLR 2024. Lab: Jung, Song & Park, ICML 2022 (first as arXiv:2006.07036, 2020); Jung & Park, AISTATS 2023 (arXiv:2210.12363); Yun, Lee et al., KDD 2024 (arXiv:2408.07327). The 2022 paper controls that overfitting, and transfer borrows the data of other tasks.
:::

### Wall 2 — too many inputs: the data needed to fill the space grows as 10ᵈ
{sub: Each variable is cut into 10 cells of width 0.1, and each cell needs at least one experiment}

::: widget bo-frontier {"mode":"dim"}
Press → to add variables.
One variable gives 10 cells, two give 100 and three give 1 000, so each new variable multiplies the count by ten.
A typical BO budget fills only the first two counts.
:::

::: note
Source alignment: original PDF pp. 211–212 — the samples needed to cover the inputs grow exponentially with the dimension, and with a small budget the acquisition is flat almost everywhere; in practice BO handles 10–20 variables. The counting is the pigeonhole principle read backwards: with fewer experiments than cells, some cell must stay empty, and the GP knows nothing about an empty cell beyond its prior (when the length scale is about one cell). For a concrete picture, let d be the number of turbines whose yaw angles a wind farm tunes. Comparisons: 10^5 experiments at one a day is 274 years; 10^10 exceeds the world's population; 10^20 seconds is about 230 times the age of the universe.
:::

### Wall 2 — assume structure, stay local, or search a learned space
{sub: Four ways to make many inputs behave like a few}

| Stream | Idea | Representative work | Our lab |
|---|---|---|---|
| **Assume structure** | $f$ is a sum of low-dimensional parts<br>or depends on a few directions | Wang et al. 2013<br>Kandasamy et al. 2015<br>Eriksson & Jankowiak 2021 | |
| **Stay local** | model and search only inside a trust region, grown on success and shrunk on failure | Eriksson et al., TuRBO, 2019 | ==Bayesian Ascent==, Park & Law, IEEE TCST 2016<br>contextual CBOTR, Park, 2020 |
| **Search a learned space** | optimise in the latent space of a generator | Gómez-Bombarelli et al. 2018, next slide | latent-space inference with constraints<br>Om, Sim, Yun et al., NeurIPS 2025 workshop |
| **Sample instead of maximising** | draw candidates from a posterior that weights good designs by exp(acquisition) | generative optimisers, Lecture 6 | ==DiBO==, Yun, Om et al., ICML 2025, next slide |

::: keypoint
Each stream gains tractability from one assumption: **few relevant directions, a good local start or a faithful latent space**.
The right stream is the one whose assumption the problem satisfies.
:::

::: note
No guarantee says that BO works in any dimension. Wang, Zoghi, Hutter, Matheson & de Freitas, IJCAI 2013 (REMBO; source p. 213); Garnett, Osborne & Hennig, UAI 2014 (source p. 213); Kandasamy, Schneider & Póczos, ICML 2015; Eriksson & Jankowiak, UAI 2021 (SAASBO); Eriksson, Pearce, Gardner, Turner & Poloczek, NeurIPS 2019 (TuRBO); Gómez-Bombarelli et al., ACS Central Science 2018 (VAE-BO; source pp. 214–215). Lab: Park & Law, IEEE TCST 24(5), 2016 — the next query is confined to a trust region around the incumbent so that power rises monotonically, validated in a wind tunnel (Park, Kwon & Law, Energies 2017); contextual Bayesian ascent, ACC 2017; CBOTR, Sustainable Energy Technologies and Assessments 38, 2020; Om, Sim, Yun, Kang & Park, NeurIPS 2025 SPIGM workshop (oral), arXiv:2507.00480.
:::

### Latent-space BO — a VAE maps molecules to points that a GP can search
{sub: Gómez-Bombarelli et al., “Automatic Chemical Design Using a Data-Driven Continuous Representation of Molecules” · ACS Central Science 2018}

::: paper
- Why it is here | It is the classic paper of Wall 2's stream that searches a learned space.
- What it is | A VAE maps molecules to continuous points, and a GP searches that space for better molecules.
- Why it matters | It started latent-space optimisation of molecules, and later work repaired its invalid decodings.
:::

::: cols wide-l
::: col
::: figure latent-bo-fig1 | 560
Panel a shows the VAE and its jointly trained predictor $f(\mathbf z)$.
Panel b shows the search, which climbs $f(\mathbf z)$ and decodes molecules.
:::
:::
::: col.accent The recipe
1. **Encode.** A VAE trained on 250 000 drug-like molecules maps each SMILES string to a point $\mathbf z\in\mathbb R^{196}$ and back.
2. **Organise.** The jointly trained predictor $f(\mathbf z)$ orders the space by property.
3. **Search.** A GP on 2 000 encoded molecules is optimised in $\mathbf z$.
:::
:::

::: note
Gómez-Bombarelli, Wei, Duvenaud, Hernández-Lobato, Sánchez-Lengeling, Sheberla, Aguilera-Iparraguirre, Hirzel, Adams & Aspuru-Guzik, *Automatic chemical design using a data-driven continuous representation of molecules*, ACS Central Science 4(2):268–276, 2018 (arXiv:1610.02415). Figure 1 is reproduced for teaching, as on p. 214 of the original deck. The molecules come from ZINC; similar molecules get similar predicted values. Encoder: three 1-D convolutions and a 196-wide dense layer (ZINC; 156 for QM9); decoder: three GRU layers. The GP's 2 000 training molecules were chosen to be maximally diverse. Source alignment: original PDF pp. 214–215.
:::

### Latent-space BO — what the search found, and what it assumes
{sub: Objective 5 × QED − SAS: drug-likeness, minus how hard the molecule is to make}

::: cols wide-l
::: col
::: figure latent-bo-fig4a | 560
The plot shows the percentile reached from the bottom 10% of ZINC.
It compares random search, a genetic algorithm and latent-space GP optimisation with 500, 1 000 or 2 000 training molecules.
:::
:::
::: col.accent What it assumes
The search is only as good as the space.\
Nearby points must decode to similar molecules.\
Every point must decode to a **valid** molecule.\
Only about 74% of random points are valid.\
Later work improved the decoder and the space.
:::
:::

::: keypoint
Latent-space BO replaces the curse of dimensionality by one assumption: ==a faithful latent space==.
Our lab's DiBO replaces the argmax by posterior inference.
:::

::: note
Figure 4a of the paper: random search ran 400 iterations, latent-space GP optimisation 200. The space has "dead areas". Validity figures from the paper: 73.9% of 5 000 random latent points of the ZINC VAE decode to a valid molecule within 1 000 attempts (Table 4); newly generated strings were valid between 70% and under 1% of the time, depending on the region. Later work fixed the decoder with grammar and graph VAEs, or reshaped the space while searching with weighted retraining: Kusner, Paige & Hernández-Lobato, *Grammar variational autoencoder*, ICML 2017; Jin, Barzilay & Jaakkola, *Junction tree variational autoencoder for molecular graph generation*, ICML 2018; Tripp, Daxberger & Hernández-Lobato, *Sample-efficient optimization in the latent space of deep generative models via weighted retraining*, NeurIPS 2020. Lecture 6 builds the VAE itself. DiBO's 2025 follow-up runs that inference in a learned latent space, with constraints. Lab: Om, Sim, Yun, Kang & Park, NeurIPS 2025 SPIGM workshop (oral), arXiv:2507.00480.
:::

### DiBO — sample a posterior instead of maximising the acquisition
{sub: Yun, Om, Lee, Yun and Park, “Posterior Inference with Diffusion Models for High-dimensional Black-box Optimization” · ICML 2025}

::: paper
- Why it is here | It is our lab's answer to Walls 2 and 3.
- What it is | It samples designs instead of maximising.
- Why it matters | It beats strong baselines with 100 to 400 inputs.
:::

The target distribution that DiBO samples:

$$p_{\text{tar}}(\mathbf x)\;\propto\;\underbrace{p_\theta(\mathbf x)}_{\text{diffusion prior over good designs}}\cdot\exp\!\Big(\beta\,\underbrace{\big[\mu_\omega(\mathbf x)+\kappa\,\sigma_\omega(\mathbf x)\big]}_{\text{UCB of a deep ensemble (Act 3)}}\Big)$$

::: flow | | | loop: new data, retrain
- **Fit** | ensemble $(\mu_\omega,\sigma_\omega)$ and prior $p_\theta$, both weighted toward high $y$
- **Fine-tune** | a copy $p_\psi$ to sample $p_{\text{tar}}$, as amortised inference
- **Sample** | many candidates, refined, of which the best $B$ are kept
- !**Evaluate** | $B$ expensive experiments
:::

::: keypoint
No GP appears in this loop, but ==UCB's exploration bonus survives inside the likelihood==.
Lecture 6 builds the diffusion model that the loop rests on.
:::

::: note
Yun, Om, Lee, Yun & Park, *Posterior Inference with Diffusion Models for High-dimensional Black-box Optimization*, ICML 2025 (arXiv:2502.16824). Tested on four synthetic functions with 200 and 400 inputs (10 000 evaluations) and on HalfCheetah-102D, Rover-100D and DNA-180D (2 000 evaluations), against TuRBO, LA-MCTS, MCMC-BO, CMA-ES and generative baselines. The fine-tuning objective is relative trajectory balance; sampled candidates are refined by gradient steps on the unnormalised target and the top B by posterior density are evaluated. The ensemble has K = 5 networks. Follow-up for constraints, in a flow model's latent space: Om, Sim, Yun, Kang & Park, NeurIPS 2025 SPIGM workshop (oral). It answers Wall 3 as well because no step inverts an n × n matrix.
:::

### Wall 3 — an exact GP costs O(n³) in the number of observations
{sub: 400 noisy observations, with the exact GP against a sparse GP on m inducing points}

::: widget bo-frontier {"mode":"data","try":"Drag the m slider","tryAt":"bar"}
Press → to add inducing points ▲, or drag $m$.
An exact refit factorises an $n\times n$ matrix, and the sparse GP factorises only an $m\times m$ matrix after one pass over the data.
:::

::: note
Source alignment: original PDF pp. 216–221 — data-point scalability (DNGO, online sparse GPs, ensemble BO) and the frequency of parameter updates. The widget uses the DTC / variational predictive with inducing inputs on a grid; Titsias (2009) places them by maximising a bound instead.
:::

### Wall 3 — summarise the data, approximate the kernel, or stop using a GP
{sub: Four ways to keep the surrogate cheap as observations pile up}

| Stream | Idea | Representative work | Our lab |
|---|---|---|---|
| **Summarise the data** | $m$ inducing points stand in for $n$ observations.<br>The cost is $O(nm^2)$. | Snelson & Ghahramani 2006<br>Titsias 2009<br>Hensman et al. 2013 | ==real-time sparse GP regression==<br>Park et al., BigData 2015 |
| **Approximate the kernel** | $M$ random features give Bayesian linear regression.<br>The cost is $O(nM^2)$. | Rahimi & Recht 2007<br>Wilson & Nickisch 2015 | ==random-feature spectral mixtures==, ICML 2022<br>GP-emission HMMs, JCGS 2022 |
| **Split the space** | a local GP per region or trust region | Wang et al. 2018<br>Eriksson et al. 2019 | Bayesian Ascent and CBOTR stay local too |
| **Stop using a GP** | networks that carry uncertainty | Snoek et al. 2015<br>Lakshminarayanan et al. 2017<br>Garnelo et al. 2018 | ConvDeepSets, AISTATS 2023<br>DiBO's ensemble, ICML 2025 |

::: keypoint
This wall includes refitting.
Re-estimate the hyperparameters **on a schedule**, and update the posterior in between.
:::

::: note
Also: GPU solvers, Gardner, Pleiss, Bindel, Weinberger & Wilson, NeurIPS 2018 (GPyTorch); online sparse GPs for BO, McIntire, Ratner & Ermon, UAI 2016. Snelson & Ghahramani, NeurIPS 2005 (published 2006); Titsias, AISTATS 2009; Hensman, Fusi & Lawrence, UAI 2013; McIntire, Ratner & Ermon, UAI 2016 (source p. 218); Rahimi & Recht, NeurIPS 2007; Wilson & Nickisch, ICML 2015 (KISS-GP); Gardner, Pleiss, Bindel, Weinberger & Wilson, NeurIPS 2018 (GPyTorch); Wang, Gehring, Kohli & Jegelka, AISTATS 2018 (EBO; source pp. 219–220); Snoek et al., ICML 2015 (DNGO; source p. 217); Lakshminarayanan, Pritzel & Blundell, NeurIPS 2017. Lab: Park, Bhinge, Chen, Dornfeld & Law, IEEE BigData 2015; Jung & Park, J. Computational and Graphical Statistics 31(3), 2022.
:::

### GPs and neural networks — three different model families
{sub: The source's three ways to combine them}

| Source direction | Construction | What changes |
|---|---|---|
| Deep Gaussian process | compose latent GP layers | a nonlinear latent transformation<br>with approximate inference |
| Deep kernel learning | $k_\theta(x,x')=k(h_\theta(x),h_\theta(x'))$ | a neural network learns the features that a GP uses |
| Conditional neural process | encode a context set<br>and predict at query inputs | a learned conditional predictor<br>that is not automatically a GP posterior |

::: keypoint
The phrase “uses a neural network” does not specify the uncertainty model.
Ask what is random, what is fitted, and which posterior calculation is exact or approximate.
:::

::: note
Source alignment: original PDF pp. 222–225. The source also connects variational autoencoders to latent GP models and low-dimensional search; Lecture 6 develops the latent-variable machinery. Until 2026-12-08 this table was a backup slide after the closing.
:::

### Our lab's papers — one wind-farm problem across the three walls
{sub: From a wind farm in 2015 to diffusion-based search in 2025}

::: widget bo-frontier {"mode":"map","view":"lab","try":"Click any paper"}
Press → to walk the papers in time order.
Each step replaced an exact GP calculation with something **learned**.
Each step therefore inherits Lecture 5's warning that ==the optimiser targets the errors of a learned surrogate==.
:::

::: note
Along the way the same loop also designed composites (2022, 2023) and injection-moulding processes (2023) with multi-objective BO. The thread (https://silab.kaist.ac.kr/publications-2/): ① Park, Bhinge, Chen, Dornfeld & Law, IEEE BigData 2015; ② Park & Law, IEEE TCST 2016 (wind tunnel: Park, Kwon & Law, Energies 2017; contextual: Park, ACC 2017); ③ Park, Sustainable Energy Technologies and Assessments 2020; ④ Jung, Song & Park, ICML 2022; ⑤ Jung & Park, JCGS 2022; ⑥ Jung & Park, AISTATS 2023; ⑦ Yun, Lee et al., KDD 2024; ⑧ Yun, Om, Lee, Yun & Park, ICML 2025; ⑨ Om, Sim, Yun, Kang & Park, NeurIPS 2025 SPIGM workshop. Multi-objective applications: Park et al., Composites Science and Technology 2022; Park, Song, Park & Ryu, Materials Horizons 2023; Jung et al., Journal of Intelligent Manufacturing 2023; contextual multi-objective BO (Song, Park & Park) is under review. Lecture 6 continues the generative thread: BootGen (NeurIPS 2023), genetic-guided GFlowNets (NeurIPS 2024), diffusion wind-farm layouts (KDD 2025).
:::

## Closing
{short: CLOSING}

Part II is complete.\
Lecture 2 built a belief, Lecture 3 structured it, and Lecture 4 used it to choose.

### Part II is complete — the static, data-driven cell is filled
::: table center
|   | Model-based | Data-driven |
|---|---|---|
| **Static, single** | optimisation *(Lec 1 ✓)* | Bayesian stats · network *(Lec 2–3 ✓)* → ==Bayesian optimisation *(Lec 4 ✓)*== |
:::

::: reveal
This lecture hands on ==the acquisition policy and the bandit==.\
Two paths lead out of it.

- **Lectures 5 and 6** keep only a fixed dataset, so ==no new query of $f$ is possible==.
- **Lectures 7 to 10** let the action ==move the world==, keep the loop and add a value function.
:::

::: note
The acquisition policy is the seed of an RL policy. Lectures 5 and 6 are offline design optimisation, forward and inverse: Bayesian optimisation minus the loop. In Lectures 7 to 10 the bandit becomes reinforcement learning. Honest limits: dense exact GP training costs O(n³), and high-dimensional acquisition optimisation can be difficult. The practical range depends on the evaluation budget, the effective dimension, the kernels and the approximations. Latent-space and neural surrogates push on both walls, and the first of them, learning a low-dimensional representation to optimise inside, is Lecture 6.
:::

### Notation — the symbols of Acts 1 and 2
{sub: and where they differ from Lecture 2}

::: table center
| Symbol | Meaning | Symbol | Meaning |
|---|---|---|---|
| $x$, $\mathcal X$, $f$ | input, domain, objective | $x^*$, $f^*$ | maximiser, maximum |
| $y$, $\epsilon$, $\sigma_\epsilon$ | reading, noise, noise s.d. | $\mathcal D$, $n$, $\mathbf X$, $\mathbf y$ | data, its size, inputs, readings |
| $\mathbf f$, $f_0$, $\mathcal H$ | latent values, one function, all functions | $m(\cdot)$, $k(\cdot,\cdot)$ | GP mean, kernel |
| $\mathbf m$, $s_0$ | Act 1 prior's mean, scale | $\mathbf K$, $\mathbf k$, $\tilde k$ | kernel matrix, covariances with $\tilde x$, prior variance |
| $\tilde x$, $\tilde f$ | test input, its value | $\mu$, $\sigma$ | posterior mean, s.d. |
| $\lambda$, $\sigma_0$, $p$, $r$ | length scale, amplitude, period, distance | $\theta$, $\mathbf C_\theta$ | hyperparameters, $\mathbf K+\sigma_\epsilon^2\mathbf I$ |
| $\mathcal L$, $\mathcal F$, $\mathcal S$ | log evidence, data fit, simplicity | $Y_1,Y_2$, $\Sigma_{ij}$, $\mathbf S$ | Property 4's blocks, $\sigma_\epsilon^2\mathbf I$ |
| $\rho$, $u$, $B$ | a correlation, shared latent, output matrix | $B_q$, $k_q$, $D$, $N$ | factor matrices, kernels, outputs, inputs |
:::

::: note
Lecture 2's parameter θ is the function f here, and θ now names the kernel's hyperparameters; Lecture 2's predictive p(ŷ | y) is the GP's p(f̃ | x̃, D). Clashes to say aloud: σ(x) is the GP's posterior s.d., while σ_0 is the kernel's amplitude and σ_ε the noise. f* is the true maximum and f̃ the GP's value at a test input; Act 3 adds f⁺, the best value observed. m(·) is the mean function and 𝐦 the Act 1 prior's mean. In the multi-output slides D counts outputs and N shared inputs. The evidence terms are the log marginal likelihood L, its data fit F and its simplicity S. r is a distance in the kernels; it becomes a reward and a reference point later.
:::

### Notation — the symbols of Act 3 and the bandit
{sub: the acquisition, its inner solvers and the bandit's own letters}

::: table center
| Symbol | Meaning | Symbol | Meaning |
|---|---|---|---|
| $\alpha(x)$, $\alpha_t$ | acquisition, at round $t$ | $x_{t+1}$, $T$, $\hat x_T$ | next query, budget, recommendation |
| $f^{+}$, $I(x)$ | incumbent, improvement | $\xi$, $\kappa$, $z$ | PI's margin, UCB's weight, standardised gain |
| $\Phi$, $\phi$, $u$ | normal CDF, density, a standard normal | $\eta$, $c_j$, $d_j$, $K$ | ascent step, DIRECT's centre, size, bound |
| $\lambda$, $\mu$, $\sigma$ | CMA-ES's population, kept count, step size | $\mathbf m$, $\mathbf C$, $g$, $w_i$ | CMA-ES's mean, spread, generation, weights |
| $x$, $u$, $c$ in the heater | room error, command, cost | $a_t$, $r_t$, $\mathcal A$, $\pi$ | action, reward, action set, policy |
| $Q_t(a)$, $k_a$, $\eta_k$ | action value, pulls, step | $\varepsilon$, $\tau$, $\beta$ | exploration rate, temperature, comparison step |
| $\mu_i$, $n_i$ | UCB's arm mean, pulls | $w_i$, $l_i$, $\rho_i$ | wins, losses, Beta mean |
:::

::: note
Clashes to say aloud: PI, EI and UCB read the GP's posterior σ, while CMA-ES's σ is a step size. μ is the posterior mean, and CMA-ES's μ is a count. λ is the length scale and CMA-ES's population. f⁺ is the incumbent, the best value observed so far, against f* the true maximum. K is the kernel matrix and DIRECT's Lipschitz bound. u is the shared latent function of Act 2, the standard normal of the EI derivation and the heater command. In the heater thread x is the room error, as in every later lecture, not the BO input, and c is its cost. a_t is only ever an action, since the acquisition is α. η is a step size in both places it appears. ε is the bandit's exploration rate and the GP's noise. ρ_i is a Beta mean and ρ a correlation.
:::

### Notation — the symbols of the extensions and the frontier
{sub: constraints, several objectives and the frontier's methods}

::: table center
| Symbol | Meaning | Symbol | Meaning |
|---|---|---|---|
| $c$, $\pi^*$, $k_X$, $k_C$ | context, best response, the two kernels | $c(x)$, $c_{\max}$ | constraint, threshold |
| $y^F$, $y^C$, $\mathcal D^F$, $\mathcal D^C$ | the two readings, the two data sets | $\mu_C$, $\sigma_C$, $\mathrm{PF}$ | constraint GP, probability of feasibility |
| $\Delta$, $I_C$ | feasibility indicator, constrained improvement | $m$, $\mathbf f(x)$, $f_j$ | objectives, outcome vector, one objective |
| $Y$, $\succ$, $P$; $r$ | designs, dominance, Pareto set; reference point | $\mathrm{HV}$, $\mathrm{HVI}$, $A(P)$ | hypervolume, its gain, non-dominated region |
| PHVI, EHVI, HVPI | the three MOBO acquisitions | $N$, $\mathbf f^{(k)}$, $\mu_j$, $\sigma_j$ | draws, one draw, one objective's GP |
| $\mathbf z$, $h_\theta$, $q$ | VAE latent, deep-kernel features, batch size | $m$, $M$ | inducing points, random features |
| $p_\theta$, $p_\psi$, $p_{\text{tar}}$ | DiBO's prior, sampler, target | $\mu_\omega$, $\sigma_\omega$, $\beta$, $B$ | DiBO's ensemble, temperature, batch |
:::

::: note
Clashes to say aloud: the multi-objective section minimises both objectives, unlike the rest of the lecture. A(P) is the non-dominated region, not an acquisition, because acquisitions are α. r is the reference point here, a reward in the bandit and a distance in the kernels. m counts objectives here, inducing points in Wall 3, and is the GP's mean function in Act 2. N counts Monte Carlo draws here and shared inputs in the multi-output slides. c is the context, then the constraint, and the heater's cost in Act 3. The source writes the constraint threshold as λ; here it is c_max, because λ is the length scale. β is the bandit's comparison step and DiBO's temperature. B is DiBO's batch and the multi-output matrix. The ensemble's σ_ω and the constraint's σ_C are spreads of other models, not the objective GP's σ.
:::

### Reading guide — one tutorial, one founding paper, one application
{sub: One main idea to explain, one comparison, one application}

| Role | Read or revisit | Question to answer |
|---|---|---|
| **Core** | [Frazier, *A Tutorial on Bayesian Optimization* (2018)](https://arxiv.org/abs/1807.02811) | How do a GP and an acquisition rule form a loop? |
| **Compare** | [Jones, Schonlau & Welch, *Efficient Global Optimization of Expensive Black-Box Functions* (1998)](https://doi.org/10.1023/A:1008306431147) | Why evaluate expected improvement instead of only the predicted optimum? |
| **Apply** | [Snoek, Larochelle & Adams, *Practical Bayesian Optimization of Machine Learning Algorithms* (NeurIPS 2012)](https://proceedings.neurips.cc/paper/2012/hash/05311655a15b75fab86956663e1819cd-Abstract.html) | How does the same loop select expensive model-training hyperparameters? |

::: keypoint
Understand one GP update and one acquisition choice first.
Contexts, multiple outputs, constraints and several objectives extend the same loop.
:::

::: note
Until 2026-12-08 the reading guide opened the appendix. The original traffic and wind cases add context to the loop.
:::

### An unknown, expensive objective must be learned while it is optimised.
{layout: standout}

A Gaussian process holds the belief, and an acquisition function weighs learning against winning.\
Their loop is the first reinforcement learner of the course, three lectures before the term appears.

### Questions?
{layout: standout}

The acquisition function is a policy over a belief state.\
Part IV adds dynamics to that policy.
