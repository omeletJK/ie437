---
ch: 99
label: Appendix
title: Probability Review
subtitle: The probability tools the course uses, and where each one is used
tagline: A few facts about *expectation*, *Bayes* and the *Gaussian* support the whole course
blurb: >-
  The course rests on four tools: expectation and its linearity, variance and the bias–variance
  split, Bayes' rule, and the Gaussian. Each one is shown where a lecture used it.
course: IE437 · Data-Driven Decision Making and Control
author: Jinkyoo Park
institute: KAIST
---

### Probability Review
{layout: title}

## Orientation
{short: ORIENTATION}

Use this as a refresher before a lecture, or return to it when a probability step moves too quickly.\
Each topic points to where it is used.

### Learning route — four tools to calculate with
The appendix assumes algebra, sums and the notation for a conditional probability.

| First pass | What to do |
|---|---|
| **Follow the idea** | Expectation → conditioning → Gaussian calculations → sampling |
| **Work without the solution** | Decompose predictive variance and identify which uncertainty more measurements can reduce. |
| **Return later** | Use this chapter when a calculation in Lectures 2–12 needs a probability identity. |

::: keypoint
The temperature thread runs **predict → calculate → reveal and check → change one condition**.
Complete the core calculation before reading the extensions.
:::

## Expectation and its laws
{short: EXPECTATION}

Almost every objective in this course is an expectation.\
Two laws about *conditioning* do most of the work.

### Mean, variance, and the mean of a function
A random variable $U$ has density $p$, and $g:\R\to\R$ is any function:

$$\E[U] = \int u\,p(u)\,du, \qquad \E[g(U)] = \int g(u)\,p(u)\,du, \qquad \mathrm{var}(U) = \E\big[(U-\E[U])^2\big] = \E[U^2]-\E[U]^2$$

::: reveal
**Linearity** is the property used most often, and it is often used without notice:

$$\E[aU+bV] = a\,\E[U] + b\,\E[V] \qquad \hl{\text{regardless of any dependence between } U \text{ and } V.}$$
:::

::: reveal
::: small
Linearity splits a return term by term, separates a baseline, and gives the covariance $A\Sigma A^\top$ of $AY$.
The return, expected improvement, the ELBO and the policy objective are all expectations.
==The technical core of the course *is* the manipulation of expectations.==
:::
:::

::: note
The return is used in Ch 7–11, expected improvement in Ch 4, the ELBO in Ch 6 and the policy objective in Ch 10.
:::

### The two laws that recur
::: block Law of total expectation | average the conditional averages
$$\E[U] \;=\; \E_V\big[\,\E[U\mid V]\,\big]$$
:::

::: block Law of total variance | uncertainty splits in two, and the split is exact
$$\mathrm{var}(U) \;=\; \underbrace{\E_V\big[\mathrm{var}(U\mid V)\big]}_{\text{within — noise left inside each condition}} \;+\; \underbrace{\mathrm{var}\big(\E[U\mid V]\big)}_{\text{between — spread across conditions}}$$
:::

::: reveal
::: small
Both laws rest on one fact, that conditional means average back to the original mean.
Conditional variance is smaller **on average over $V$**, but not always for each observed value.
The next two slides work those two sentences out.
:::
:::

### Total variance with numbers — within groups and between groups
Two equally likely groups have means **1 and 3**, and both have variance **1**.

$$\E[U]=0.5(1)+0.5(3)=2.$$

| contribution | calculation | value |
|---|---|---|
| within-group variance | $0.5(1)+0.5(1)$ | 1 |
| variance of group means | $0.5(1-2)^2+0.5(3-2)^2$ | 1 |
| total variance | within + between | **2** |

::: keypoint
Knowledge of the group removes the uncertainty about **which mean applies**, but the variation inside the group stays.
Posterior prediction uses the same decomposition.
:::

### Temperature thread — separate temperature uncertainty from sensor noise
{sub: shared teaching example · predict before revealing the calculation}

The unknown temperature has posterior mean 21.6 and variance 0.8 given data $D$.\
A new reading is $Y=\theta+\epsilon$, and the sensor noise $\epsilon$ is independent with mean zero and variance 1.

**Predict:** Which variance belongs to the temperature, and which belongs to the next sensor reading?

::: reveal
**Calculate and check.** $\mathbb E[Y\mid D]=\mathbf{21.6}$.\
Total variance gives $\operatorname{Var}(Y\mid D)=\mathbb E[\operatorname{Var}(Y\mid\theta,D)\mid D]+\operatorname{Var}(\mathbb E[Y\mid\theta,D]\mid D)=1+0.8=\mathbf{1.8}$.
:::

::: keypoint
The first term is the sensor's variability given the temperature.
The second is the uncertainty about the temperature itself.
:::

### Try it — the temperature becomes known exactly
{sub: work independently · reveal only after writing an answer}

Keep the sensor noise model, but imagine that θ is now known exactly.\
What happens to the variance of a new sensor reading?\
Explain without treating the observation as noise-free.

::: reveal
**Check your answer.** Parameter uncertainty becomes zero, and the new-reading variance stays **1**.\
Exact knowledge of the temperature does not remove the sensor noise.
:::

::: keypoint
Always name the random variable and the conditioning information before using an uncertainty statement.
:::

### Total expectation, read in three chapters
::: cols c3
::: col Ch 2 — the prior mean
$$\E[\theta] = \E\big[\,\E[\theta\mid y]\,\big]$$

The prior is already the average of every posterior the data could produce.\
A posterior that moved in one direction *for every possible dataset* would be an incoherent prior.
:::
::: col.accent Ch 7 — the Bellman equation
$$V^\pi(s) = \E\big[r_{t+1} + \gamma V^\pi(s_{t+1})\mid s\big]$$

Lecture 7 took one step off the return.\
That step is ==the tower rule==, which conditions on the next state and then averages.
:::
::: col Ch 8 — the sampled backup
$$\E_{s'}[\,\cdot\,] \;\longrightarrow\; \text{one transition } (s,a,r,s')$$

Lecture 8 replaces the *outer* expectation by a single draw and relies on the law of large numbers.\
The equation is unchanged, and only who evaluates it changes.
:::
:::

::: reveal
::: small
*↪ Ch 2 applies it to the prior mean, Ch 7 to every Bellman equation, and Ch 8 and 10 to every sampled backup.*
:::
:::

### Total variance, on every dataset at once
{sub: the identity computed rather than asserted — every dataset enumerated, nothing sampled}

::: widget variance-split {"alpha":2,"beta":2,"n":10}
The widget enumerates every dataset of $n$ coin tosses under a Beta$(\alpha,\beta)$ prior.
The posterior means average back to the prior mean, and the variance bar splits into a within part and a between part.
A larger $n$ raises the between share to ==$n/(n+\alpha+\beta)$, the weight Chapter 2 put on the data.==
:::

### The three places that split mattered
::: cols c3
::: col Ch 2 — the posterior tightens
$\E_y[\mathrm{var}(\theta\mid y)]$ is the prior variance minus the spread of the posterior means.\
A particular dataset can still raise the posterior variance.\
Chapter 2 read it as ==a rule that data never lowers certainty on average.==
:::
::: col.accent Ch 2 and 4 — the predictive split
The predictive variance is $\sigma_Y^2+\tau_1^2$: irreducible measurement noise, plus reducible parameter uncertainty.\
Lecture 0's aleatoric and epistemic pair arrives as the two terms of one identity.
:::
::: col Ch 10 — the baseline
The residual $U-\E[U\mid V]$ has mean **zero**, not the original mean.\
A policy-gradient baseline keeps the mean because of a different fact, the zero mean of the action score.\
A well-chosen baseline reduces variance, as Lecture 10 shows.
:::
:::

::: reveal
::: small
Total variance explains the first two readings, *what was learned* and *what uncertainty remains in an observation*.
Total variance alone does not prove that a baseline is unbiased, so the score identity and a variance calculation are also needed.
:::
:::

### Check — the tower property
::: quiz The law of total expectation says $\mathbb{E}[X] = \mathbb{E}\big[\mathbb{E}[X \mid Y]\big]$.<br>Where does this course lean on it hardest?
- =In every Bellman equation, which conditions on the next state and averages over it
- In proving that the sample mean is unbiased
- In deriving the Gaussian density
- In the definition of conditional independence
$V(s) = \mathbb{E}[r + \gamma V(s')]$ is the tower property, conditioned on the next state. Every backup in Lectures 7 to 12 applies it once. This identity lets a one-step update stand in for an infinite sum of future rewards.
:::

## Bayes and the two views
{short: BAYES}

One line of algebra turns a belief and a measurement into a new belief.\
Two readings of probability follow.

### Bayes' rule — the whole of inference on one line
$$p(\theta\mid \text{data}) = \frac{p(\text{data}\mid\theta)\,p(\theta)}{p(\text{data})} \;\propto\; \underbrace{p(\text{data}\mid\theta)}_{\text{likelihood}}\,\underbrace{p(\theta)}_{\text{prior}}$$

::: reveal
::: cols
::: col Where it was the whole method
- **Ch 2.** Conjugate priors give closed-form posteriors, and MAP shows that regularisation *is* a prior.
- **Ch 3.** The same rule handles many unknowns at once, and its cost lies in *summing the joint over the hidden variables*.
- **Ch 4.** The prior is over *functions*, and the GP posterior is Bayes' rule with $f$ in place of $\theta$.
:::
::: col.accent Where it was hiding
- **Ch 6.** CbAS's target $p(x\mid S)\propto P(S\mid x)\,p(x\mid\theta^{(0)})$ makes ==the generative model the prior and the oracle the likelihood.==
- **Ch 5.** An ensemble's disagreement serves as a crude posterior width and warns of out-of-distribution inputs.
:::
:::
:::

::: reveal
::: keypoint
The belief in is the prior, and the belief out is the posterior.
==The likelihood of the data turns one into the other.==
:::
:::

### Frequentist and Bayesian — two readings of the same data
::: table center
| | Frequentist | Bayesian |
|---|---|---|
| **what is random** | $\theta$ fixed, the data random | the data fixed, $\theta$ random |
| **what varies** | variability *in the data* given $\theta$ | variability *in $\theta$* given the data |
| **the interval** | confidence: $\theta\in\mathrm{CI}$, or not | credible: $\Pr(\theta\in\mathrm{CR})=0.95$ |
| **the sentence** | 95% of repeated intervals cover $\theta$ | 95% chance $\theta$ lies in *this* region |
:::

::: reveal
::: small
The distinction is not pedantry.
Chapter 2 built on it: MLE against MAP, a point against a distribution.
It is also why a Gaussian process reports a credible ==band== rather than a confidence *statement*.
:::
:::

### Both say 95%, and they are different claims
::: widget ci-vs-cr
The left panel fixes $\theta$ as a line and moves the *intervals*, and about 95% of 26 repeated intervals cover it.
The right panel fixes one dataset and spreads the *parameter*.
:::

### The other two views — aleatoric and epistemic
::: cols
::: col Aleatoric — irreducible
The world is genuinely stochastic.\
A repeated experiment gives a different answer, and no amount of data removes the spread.\
A distribution can only *characterise* it.

Examples are measurement noise $\sigma_Y^2$ in Ch 2, observation noise $\sigma_\epsilon^2$ in Ch 4, and the transition kernel's randomness in Ch 7.
:::
::: col.accent Epistemic — reducible
We do not know the model: its parameters, state or dynamics.\
==Data shrinks it, and most of the course works to shrink it.==

Examples are parameter uncertainty $\tau_1^2$ in Ch 2, the GP band away from data in Ch 4, and ensemble spread in Ch 5 and 11.
:::
:::

::: reveal
::: small
Lecture 0 named the pair, and Chapter 2's Act 4 wrote them as the two terms of $\sigma_Y^2+\tau_1^2$.
The law of total variance gives the same split, with the *within* part aleatoric and the *between* part epistemic.
:::
:::

::: note
In Ch 11, PETS' ensemble spread far from data is epistemic, and each member's own predicted variance is the aleatoric half.
:::

### Check — halving a Monte Carlo error costs four times the samples
::: quiz A Monte Carlo estimate from $n$ samples has standard error $\sigma/\sqrt{n}$.<br>How must the estimate change to halve the error?
- Double the number of samples
- =Quadruple the number of samples
- Halve $\sigma$, because $n$ has no effect on the error
- Increase $n$ by a factor of $\sqrt{2}$
Each additional digit of accuracy costs a hundred times more samples, because the error falls only as $1/\sqrt{n}$. This fact makes variance reduction worth the effort, as in the baselines of Lecture 10, control variates and the doubly-robust estimators of Lecture 12. A smaller $\sigma$ gives cheaply what a larger $n$ gives only at enormous cost.
:::

## The multivariate Gaussian — the most-used distribution
{short: GAUSSIAN}

The most-used distribution in the course has four properties, and each one supports a chapter.

### The multivariate normal — definition
A nonsingular jointly Gaussian vector $Y=(Y_1,\dots,Y_k)$ has density

$$p(y) = \mathcal N(y\mid\mu,\Sigma) = \frac{1}{\sqrt{(2\pi)^k|\Sigma|}}\exp\!\Big(-\tfrac12 (y-\mu)^\top\Sigma^{-1}(y-\mu)\Big)$$

This density requires $\Sigma\succ0$, and then $\E[Y]=\mu$ and $\mathrm{var}(Y)=\Sigma$.\
A singular Gaussian still exists but has no density of this form.\
In both cases $\Sigma_{ij}=\mathrm{cov}(Y_i,Y_j)$.

::: reveal
::: center
Four properties make it the basis of ==Gaussian-process regression== and of half the closed forms in this course.
:::
:::

::: reveal
::: small
Each is a one-line fact.
Together they let the course carry uncertainty *analytically*, because a Gaussian in gives a Gaussian out.
Its parameters update by matrix algebra.
:::
:::

### Property 1 — for Gaussians, uncorrelated means independent
Zero off-diagonal entries $\Sigma_{ij}=0$, $i\ne j$, make $\Sigma$ and $\Sigma^{-1}$ diagonal, so the joint density factors:

$$\Sigma \text{ diagonal} \;\Longrightarrow\; p(y)=\prod_i \mathcal N(y_i\mid\mu_i,\sigma_{ii})$$

::: reveal
This is false for general random variables.\
$Y=X^2$ with $X\sim\mathcal N(0,1)$ has $\mathrm{cov}(X,Y)=\E[X^3]=0$, yet $Y$ is a *function* of $X$.
:::

::: reveal
::: keypoint
Zero correlation is a statement about ==second moments only.==
==The Gaussian is special== because it has nothing else.
:::
:::

::: reveal
::: small
*↪ Every i.i.d. noise model in the course relies on this, because a diagonal $\Sigma$ then stands for independence.*
:::
:::

### Property 2 — a linear map of a Gaussian is Gaussian
$$Z = AY \;\sim\; \mathcal N\big(A\mu,\; A\Sigma A^\top\big)$$

Both moments follow from linearity: $\E[AY]=A\mu$ and $\mathrm{cov}(AY)=A\Sigma A^\top$.\
==The family is closed under linear maps==, so Gaussians stay tractable wherever they appear.

::: reveal
::: small
*↪ Ch 6's reparameterisation $z=\mu_\phi+\epsilon\sigma_\phi$ and Ch 9's dynamics $x_{t+1}=Ax_t+Bu_t+w_t$ both map a Gaussian linearly and need a Gaussian back.*
:::
:::

### Properties 3 and 4 — marginals and conditionals stay Gaussian
**Property 3, marginals.** Any sub-vector of a Gaussian is Gaussian, with the matching blocks of $\mu$ and $\Sigma$.\
It is Property 2 with a selector matrix.

::: reveal
**Property 4, conditionals.** This property makes GP regression work:

$$Z = \begin{bmatrix}Y_1\\Y_2\end{bmatrix}\sim\mathcal N\!\left(\begin{bmatrix}\mu_1\\\mu_2\end{bmatrix},\begin{bmatrix}\Sigma_{11}&\Sigma_{12}\\\Sigma_{21}&\Sigma_{22}\end{bmatrix}\right)
\;\Longrightarrow\;
Y_2\mid Y_1=y \;\sim\; \mathcal N\big(\underbrace{\mu_2+\Sigma_{21}\Sigma_{11}^{-1}(y-\mu_1)}_{\hl{\text{posterior mean}}},\; \underbrace{\Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}}_{\hl{\text{posterior covariance}}}\big)$$
:::

::: reveal
::: small
The mean moves by ==the correlation times the observation's distance from its own mean.==
The covariance drops by a term that does not depend on the observed value.
A GP's error bars can therefore be planned before any data arrives.
:::
:::

### Gaussian conditioning — read one observation across a correlation
Let $Y_1,Y_2$ have means 0, variances 1, and correlation **0.8**.\
We observe $Y_1=1$.

$$\E[Y_2\mid Y_1=1]=0+0.8(1)=0.8,$$

$$\mathrm{Var}(Y_2\mid Y_1=1)=1-0.8^2=0.36.$$

The conditional is therefore $Y_2\mid Y_1=1\sim\mathcal N(0.8,0.36)$, with standard deviation **0.6**.

::: keypoint
Correlation transmits information, so the mean shifts toward the observation and the uncertainty shrinks.
Zero correlation would change neither, and an observation at −1 would give mean −0.8 with variance 0.36.
:::

### Gaussian conditioning — the slice at the observed value
::: widget gaussian-four {"seed":11}
Drag the mean, reshape $\Sigma$, then drag the conditioning line $y_1=c$.
The blue slice is the exact conditional, with mean $\mu_2+\rho\frac{\sigma_2}{\sigma_1}(c-\mu_1)$ and width $\sigma_2\sqrt{1-\rho^2}$.
==The shrink factor depends on the correlation alone.==
:::

::: note
The two presets are Chapter 4's own numbers. The correlation and scale controls reshape Σ.
:::

### Property 4 gives three results of the course
::: cols c3
::: col Ch 4 — the GP posterior
Take $Y_1=\mathbf y_{1:n}$ and $Y_2=f(x)$, so $\Sigma_{11}=\mathbf K+\sigma_\epsilon^2\mathbf I$, $\Sigma_{21}=\mathbf k^\top$, $\Sigma_{22}=k(x,x)$:

$$\mu(x\mid\mathcal D)=\mathbf k^\top\Sigma_{11}^{-1}\mathbf y.$$

==A GP posterior is Gaussian conditioning, and nothing else.==
:::
::: col.accent Ch 2 — the weight posterior
$y=\mathbf Xw+\epsilon$ with Gaussian $w$ and $\epsilon$ makes $w$ and $y$ *jointly* Gaussian, so $p(w\mid\mathbf X,y)$ is Property 4 again.

The result is $\mathcal N(\mu_w,\Sigma_w)$, and $\mu_w$ is the ridge solution with $\lambda=\sigma^2/\alpha^2$.
:::
::: col Ch 9 — LQR with noise
Additive zero-mean noise makes the LQ value quadratic **plus a constant**.\
Put noise back into $x_{t+1}=Ax_t+Bu_t+w_t$, so that at each step:

$$\begin{aligned}
x&\sim\mathcal N(\mu,\Sigma),\\
\E[x^\top P x]&=\mu^\top P\mu+\mathrm{tr}(P\Sigma).
\end{aligned}$$

**Certainty equivalence:** the noise adds a *constant* and leaves the gain $K$ unchanged.
:::
:::

::: note
Chapter 4 quantified this at two correlations from its own kernel. At corr(f_1,f_2) = 0.966 one observation shrinks the neighbour's standard deviation to sqrt(1 − 0.966²) = 0.259 of the prior, a narrow spike. Four points apart, at corr = 0.573, it shrinks only to 0.820, barely narrower than the prior, a value you still have to buy. Both are sqrt(1 − ρ²) and nothing more.
:::

### Check — the property everything rests on
::: quiz Which property of the multivariate Gaussian is used most often in this course?
- That it maximises entropy for a given mean and covariance
- That the sum of independent Gaussians is Gaussian
- =That conditioning on part of the vector leaves a Gaussian, with a closed form for its mean and covariance
- That it is the limit distribution of the central limit theorem
Gaussian conditioning **is** the Gaussian process posterior. That posterior is the whole of Lecture 4's method and Lecture 5's surrogate. Marginals, conditionals and linear maps of Gaussians all stay Gaussian. These closures give much of the course closed-form answers instead of sampling loops.
:::

## Sampling and divergences
{short: SAMPLING}

This part estimates integrals with no closed form and measures the distance between distributions.

### Monte Carlo — when the integral is intractable
==Monte Carlo sampling estimates an expectation== that has no closed form:

$$\E_{x\sim p}[g(x)] \;\approx\; \hat\mu_N = \frac1N\sum_{i=1}^N g(x_i), \qquad x_i\sim p$$

The average is unbiased for i.i.d. samples and an integrable $g$.\
Its standard error is $\sigma_g/\sqrt N$ when the variance is finite, and the central limit theorem gives an asymptotic Gaussian.\
Correlated samples need a different standard-error calculation.

::: reveal
::: small
This is the foundation of *model-free* reinforcement learning.
An expectation over unknown dynamics becomes an average over sampled trajectories.
Ch 8's returns and TD targets, Ch 10's REINFORCE and advantage estimates and Ch 6's ELBO term are such averages.
:::
:::

::: reveal
::: keypoint
The central limit theorem fixes the rate $1/\sqrt N$ for an i.i.d. average.
==Variance-reduction methods can lower the constant, subject to cost and assumptions.==
:::
:::

### Importance sampling — draw from one distribution, estimate under another
$$\E_{x\sim p}[g(x)] = \E_{x\sim q}\Big[\underbrace{\tfrac{p(x)}{q(x)}}_{\text{weight } w(x)}g(x)\Big] \qquad\text{for any } q \text{ with } q>0 \text{ wherever } pg\ne0$$

::: reveal
::: cols
::: col Where it worked — Ch 6
CbAS cannot draw from $p(x\mid S)$ directly, so it draws from the previous iterate and reweights.\
The ladder keeps $q$ close to the target, ==and so controls the weights' variability.==\
It does not guarantee bounded weights or finite variance.
:::
::: col.accent Where it is the whole problem — Ch 12
Off-policy evaluation scores a policy that may not be deployed by reweighting a dataset that another policy collected.\
The weight is a *product over the horizon*, so its variance grows with $T$, and the chapter needs doubly-robust estimators.
:::
:::
:::

::: reveal
::: small
The estimate is unbiased for *any* legal $q$.
The variance $\mathrm{var}_q(wg)$ can be far smaller than $\mathrm{var}_p(g)$, far larger, or infinite.
Unbiasedness gives no warning of which case holds.
:::
:::

### The rate is fixed — the proposal sets only the constant
::: widget mc-estimator {"seed":12345}
Both estimators of $\Pr(X>3)$ for $X\sim\mathcal N(0,1)$ fall as $1/\sqrt N$, each on its exact $\sigma/\sqrt N$ line.
==The proposal sets the constant, from hundreds of samples to millions for the same accuracy.==
:::

::: note
Pr(X > 3) = 1.35 × 10^−3. For 10% accuracy a proposal aimed at the event needs 339 samples, plain sampling 74,000, and a proposal aimed the wrong way 3.4 million. The proposal aimed the wrong way returns a confident zero until it does not.
:::

### KL divergence and entropy — comparing distributions
$$\mathrm{KL}(p\,\|\,q) = \E_{x\sim p}\Big[\log\tfrac{p(x)}{q(x)}\Big] \;\ge\; 0, \qquad =0 \iff p=q$$

It is not symmetric and not a metric, but it is the natural *information cost* of using $q$ where $p$ is true.\
It has a closed form for Gaussians, so it can sit inside a loss.

::: reveal
- **Ch 6, the VAE.** The ELBO's KL term pulls the encoder onto the prior, so ==the latent space can be sampled.==
- **Ch 6, generative training.** Maximum likelihood *is* the minimum of KL to the data distribution, and the GAN minimises JS instead.
- **Ch 10, trust regions.** TRPO maximises an importance-weighted advantage subject to $\E[\mathrm{KL}(\pi_{\text{old}}\|\pi_\theta)]\le\delta$, so the new policy stays *close in behaviour*.
:::

::: note
The asymmetry in numbers: KL(N(0,1) ‖ N(0,4)) = 0.318, while the reverse is 0.807.
:::

::: reveal
::: small
**Entropy** $H(p)=-\E_p[\log p(x)]$ measures spread rather than distance.
Maximum-entropy RL and SAC's soft argmax maximise it to keep a policy exploring.
:::
:::

### Check — which divergence, and why it is asymmetric
::: quiz The KL divergence $\mathrm{KL}(q \Vert p)$ is not symmetric.<br>In variational inference, minimising it over $q$ produces what behaviour?
- $q$ spreads out to cover every mode of $p$
- The asymmetry has no practical consequence for the fitted $q$
- $q$ matches the mean and variance of $p$ exactly
- =$q$ is penalised heavily for putting mass where $p$ has none, so it tends to fit a single mode and under-cover
The integrand is $q \log(q/p)$. It explodes where $q$ is large and $p$ is near zero. It costs almost nothing where $p$ is large and $q$ is near zero. This direction is therefore **mode-seeking**. It explains part of the distribution well rather than all of it badly. The tendency needs a restricted approximating family, because a flexible family can match the whole posterior. It does not explain blurry VAE reconstructions in general. Those also depend on the decoder likelihood and capacity.
:::

## Closing
{short: CLOSING}

One page collects every tool above.

### The eight tools, and the lectures that use them
{fill: top}

::: table center
| Probability tool | Lectures that depend on it |
|---|---|
| expectation, linearity | returns and values (Ch 7–11) |
| law of total expectation | the Bellman equation (Ch 7–11) |
| law of total variance | the predictive split (Ch 2, 4), baselines (Ch 10) |
| Bayes' rule | Ch 2, 3, 4; CbAS's target (Ch 6) |
| Gaussian, **Property 4** | ==the GP posterior (Ch 4) *is* this formula== |
| Gaussian, linear map | Ch 6 (reparameterisation), Ch 9 (LQR noise) |
| Monte Carlo, importance sampling | Ch 8, 10 (model-free RL); Ch 6 (CbAS), Ch 12 (off-policy evaluation) |
| KL, entropy | Ch 6 (VAE), Ch 10 (TRPO) |
:::

### Two objects — an expectation and a Gaussian
{fill: center}

::: keypoint
The whole course manipulates two objects, an ==expectation== and a ==Gaussian==.
An expectation states the average outcome, and a Gaussian is an especially tractable model of uncertainty.
:::

::: reveal
Bayes' rule, conjugacy and conditioning **update** them.\
Monte Carlo and importance sampling **estimate** them when the integral has no closed form.\
KL and trust regions **bound the gap** between two of them.
:::

::: reveal
::: small
Keep this appendix beside the main lectures.
One of the eight rows above justifies each quick probability step in a derivation and says where to look.
:::
:::

### Notation — the symbols of this appendix
{sub: the symbols of probability that the course uses from Lecture 2 on}
::: table center
| Symbol | Meaning | Symbol | Meaning |
|---|---|---|---|
| $U$, $V$, $X$, $Y$; $u$ | random variables; a value of $U$ | $\E[U]$, $\E[U\mid V]$, $\E_{x\sim p}$ | mean; conditional mean; mean under $p$ |
| $p(x)$, $q(x)$ | a density; a second density, the proposal | $\mathrm{var}$, $\mathrm{cov}$, $\Sigma_{ij}$ | variance; covariance; its entries |
| $\theta$, $y$, $D$ | parameter; observation; the data | $p(\theta)$, $p(D\mid\theta)$, $p(\theta\mid D)$ | prior; likelihood; posterior |
| $\mathcal N(\mu,\Sigma)$, $\Sigma\succ0$ | Gaussian; a positive definite covariance | $\Sigma_{11},\Sigma_{21},\Sigma_{22}$; $\rho$ | blocks for conditioning; correlation |
| $A$, $Z=AY$ | a fixed matrix; its linear map of $Y$ | $\epsilon$, $\sigma_\epsilon^2$; $\sigma_Y^2$, $\tau_1^2$ | noise and its variance; Chapter 2's two variances |
| $g$, $x_i$, $N$, $\hat\mu_N$ | integrand; samples; their number; Monte Carlo mean | $w(x)=p(x)/q(x)$ | importance weight |
| $\mathrm{KL}(p\,\|\,q)$, $H(p)$ | KL divergence; entropy | $\alpha,\beta$; $n$ | the Beta prior's counts; the data count |
| $\mathrm{CI}$, $\mathrm{CR}$ | confidence interval; credible region | $\mathbf X$, $w$, $\lambda$ | design matrix; weights; ridge penalty |
| $\mathbf K$, $\mathbf k$, $k(x,x)$ | the GP's kernel matrix, vector and value | $x_t,u_t,w_t$; $A,B,K$ | Chapter 9's state, control, noise; dynamics and gain |
:::

::: note
Clashes to say aloud. w is the importance weight, the regression weights and Chapter 9's process noise; A is any fixed matrix in Property 4 and the dynamics matrix in Chapter 9; K is Chapter 9's gain, bold K the GP's kernel matrix; α is the Beta prior's count in Chapter 2 and the prior's scale in λ = σ²/α²; σ alone is a standard deviation, with a subscript to say whose (σ_Y measurement noise, σ_ε observation noise, σ_g the integrand's spread, σ_φ the encoder's). The other symbols the slides show are the chapters' own, quoted where the tool is used: CbAS's p(x | S) and θ⁽⁰⁾ in Chapter 6, z = μ_φ + εσ_φ in Chapter 6, π_old, π_θ and δ in Chapter 10's trust region, T the horizon of off-policy evaluation in Chapter 12, and V, γ, r and s' of Lecture 7's backup. Lecture 2 introduced most of these; the appendix is where each is stated once.
:::

### Reading guide — read the tool where the course first needs it
{sub: one main idea to explain, one comparison, one application}

| Role | Read or revisit | Question to answer |
|---|---|---|
| **Core** | [Murphy, *Probabilistic Machine Learning: An Introduction* (2022): probability and Gaussian sections](https://probml.github.io/pml-book/book1.html) | Which random variable and which conditioning appear in each expectation? |
| **Compare** | [Sutton & Barto, *Reinforcement Learning: An Introduction* (2018): returns and sampled estimates](https://mitpress.mit.edu/9780262039246/reinforcement-learning/) | What changes when an expectation is approximated from trajectories? |
| **Apply** | Coin prediction, GP conditioning and policy-gradient baselines | Which identity justifies the calculation? |

::: keypoint
This is a reference toolbox, not a survey of new papers.
Work the small examples and return to the relevant lecture.
:::

### The course rests on an expectation and a Gaussian.
{layout: standout}

The course updates them, estimates them and bounds the gap between them.
