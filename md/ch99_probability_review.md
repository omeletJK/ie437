---
ch: 99
label: Appendix
title: Probability Review
subtitle: The toolbox beneath the course — and where each tool was used
tagline: A handful of facts about *expectation*, *Bayes* and the *Gaussian*, carrying an entire course
blurb: >-
  The toolbox the course leans on: expectation and its linearity, variance and the bias–variance
  split, Bayes' rule, and the Gaussian. Each one is shown at the point where a lecture actually
  leaned on it.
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
**Bring:** Algebra, sums and the notation for a conditional probability.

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
For a random variable $U$ with density $p$, and any $g:\R\to\R$:

$$\E[U] = \int u\,p(u)\,du, \qquad \E[g(U)] = \int g(u)\,p(u)\,du, \qquad \mathrm{var}(U) = \E\big[(U-\E[U])^2\big] = \E[U^2]-\E[U]^2$$

::: reveal
**Linearity** is the property used most often, and the one most often used without noticing:

$$\E[aU+bV] = a\,\E[U] + b\,\E[V] \qquad \hl{\text{regardless of any dependence between } U \text{ and } V.}$$
:::

::: reveal
::: small
It is why a return can be split term by term, why a baseline can be separated algebraically, and why the covariance of $AY$ is $A\Sigma A^\top$.
Most objectives in the course are expectations: the return (Ch 7–11), expected improvement (Ch 4), the ELBO (Ch 6), the policy objective (Ch 10).
==Manipulating expectations *is* the technical core of the course.==
:::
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
Both say the same thing from two heights: conditional means average back to the original mean.
Conditional variance is smaller **on average over $V$**, not necessarily for every observed value.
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
Learning the group removes the uncertainty about **which mean applies**, and the variation inside that group stays.
Posterior prediction uses the same decomposition.
:::

### Temperature thread — separate temperature uncertainty from sensor noise
{sub: shared teaching example · predict before revealing the calculation}

Given data D, the unknown temperature has posterior mean 21.6 and variance 0.8.\
A new reading is $Y=\theta+\epsilon$, with independent zero-mean sensor noise of variance 1.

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
**Check your answer.** Parameter uncertainty becomes zero, while the new-reading variance remains **1**.\
Knowing the temperature exactly does not remove the sensor noise.
:::

::: keypoint
Always name the random variable and the conditioning information before using an uncertainty statement.
:::

### Total expectation, read in three chapters
::: cols c3
::: col Ch 2 — the prior mean
$$\E[\theta] = \E\big[\,\E[\theta\mid y]\,\big]$$

Before seeing data, your belief is already the average of every belief you might end up with.\
A posterior that moved in one direction *for every possible dataset* would be an incoherent prior.
:::
::: col.accent Ch 7 — the Bellman equation
$$V^\pi(s) = \E\big[r_{t+1} + \gamma V^\pi(s_{t+1})\mid s\big]$$

Lecture 7 peeled one step off the return.\
The Markov property closed the loop, and ==that peel is the tower rule==: condition on the next state, then average.
:::
::: col Ch 8 — the sampled backup
$$\E_{s'}[\,\cdot\,] \;\longrightarrow\; \text{one transition } (s,a,r,s')$$

Lecture 8's translation table swaps the *outer* expectation for a single draw and calls the law of large numbers to justify it.\
The equation is unchanged, and only who evaluates it changes.
:::
:::

::: reveal
::: small
*↪ used in Ch 2 (the prior–posterior identity), Ch 7 (every Bellman equation), Ch 8 and 10 (every sampled backup).*
:::
:::

### Total variance, on every dataset at once
{sub: the identity computed rather than asserted — every dataset enumerated, nothing sampled}

::: widget variance-split {"alpha":2,"beta":2,"n":10}
Every dataset of $n$ coin tosses under a Beta$(\alpha,\beta)$ prior is enumerated, and the posterior means average back onto the prior mean while the variance bar splits into a within part and a between part.
Raise $n$ and the between share grows: it is ==$n/(n+\alpha+\beta)$, the weight Chapter 2 put on the data.==
:::

### The three places that split mattered
::: cols c3
::: col Ch 2 — the posterior tightens
$\E_y[\mathrm{var}(\theta\mid y)]$ is the prior variance minus the spread of the posterior means.\
A particular dataset can still raise the posterior variance.\
Chapter 2 read it as ==data cannot, on average, make you less certain.==
:::
::: col.accent Ch 2 and 4 — the predictive split
The predictive variance is $\sigma_Y^2+\tau_1^2$: irreducible measurement noise, plus reducible parameter uncertainty.\
Lecture 0's aleatoric and epistemic pair arrives as the two terms of one identity.
:::
::: col Ch 10 — the baseline
The residual $U-\E[U\mid V]$ has mean **zero**, not the original mean.\
Policy-gradient baselines preserve the mean by a different fact: the action score has expectation zero.\
A well-chosen baseline reduces variance, as Lecture 10 shows.
:::
:::

::: reveal
::: small
Total variance explains the first two readings: *how much did I learn* and *what uncertainty remains in an observation*.
For a policy-gradient baseline, also use the score identity and a variance calculation, because total variance alone does not prove unbiasedness.
:::
:::

### Check — the tower property
::: quiz The law of total expectation says $\mathbb{E}[X] = \mathbb{E}\big[\mathbb{E}[X \mid Y]\big]$.<br>Where does this course lean on it hardest?
- =In every Bellman equation — conditioning on the next state and averaging over it is exactly this identity
- In proving that the sample mean is unbiased
- In deriving the Gaussian density
- In the definition of conditional independence
Writing $V(s) = \mathbb{E}[r + \gamma V(s')]$ is the tower property with the conditioning done on the next state. Every backup in Lectures 7 to 12 is one application of it, and the reason a one-step update can stand in for an infinite sum of future rewards is that this identity says it may.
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
- **Ch 2** — prior to posterior, conjugacy, and MAP as MLE plus a prior term, so regularisation turned out to *be* a prior.
- **Ch 3** — the same rule with many unknowns at once: marginalise the hidden variables, then normalise, and the cost lives in *summing the joint back down*.
- **Ch 4** — a prior over *functions*, so the GP posterior is Bayes' rule with $\theta$ replaced by $f$.
:::
::: col.accent Where it was hiding
- **Ch 6** — CbAS's target $p(x\mid S)\propto P(S\mid x)\,p(x\mid\theta^{(0)})$ makes ==the generative model the prior and the oracle the likelihood.==
- **Ch 5** — an ensemble's disagreement is a crude posterior width, used as an out-of-distribution alarm.
:::
:::
:::

::: reveal
::: keypoint
The belief in is the prior, and the belief out is the posterior.
==The data does the turning.==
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
It is the MLE-versus-MAP, point-versus-distribution choice that Chapter 2 was built on, and it is why a Gaussian process reports a credible ==band== rather than a confidence *statement*.
:::
:::

### Both say 95%, and they are different claims
::: widget ci-vs-cr
On the left $\theta$ is a fixed line and the *intervals* move: run the experiment 26 times and about 95% of them cover it.
On the right one dataset is fixed and the *parameter* is what is spread.
:::

### The other two views — aleatoric and epistemic
::: cols
::: col Aleatoric — irreducible
The world is genuinely stochastic.\
Repeating the experiment gives a different answer, and no amount of data removes it.\
All you can do is *characterise* it, as a distribution.

Measurement noise $\sigma_Y^2$ (Ch 2), observation noise $\sigma_\epsilon^2$ on the GP diagonal (Ch 4), the transition kernel's own randomness (Ch 7).
:::
::: col.accent Epistemic — reducible
We do not know the model: its parameters, state or dynamics.\
==Data shrinks it, and most of the course works to shrink it.==

Parameter uncertainty $\tau_1^2$ (Ch 2), the GP band away from data (Ch 4), ensemble disagreement (Ch 5), and PETS' ensemble spread far from data, whose *per-member* variance is the aleatoric half (Ch 11).
:::
:::

::: reveal
::: small
Lecture 0 named the pair, and Chapter 2's Act 4 wrote them as the two terms of $\sigma_Y^2+\tau_1^2$.
That is the law of total variance again: the *within* part is aleatoric and the *between* part epistemic.
:::
:::

### Check — halving a Monte Carlo error costs four times the samples
::: quiz A Monte Carlo estimate from $n$ samples has standard error $\sigma/\sqrt{n}$. To halve the error, you must:
- Double the number of samples
- =Quadruple the number of samples
- Halve $\sigma$; $n$ has no effect on the error
- Increase $n$ by a factor of $\sqrt{2}$
The $\sqrt{n}$ is a wall, not a slope: each additional digit of accuracy costs a hundredfold more samples. This single fact is why variance reduction is worth so much effort — baselines in Lecture 10, control variates, doubly-robust estimators in Lecture 12. Shrinking $\sigma$ buys what growing $n$ can only buy at enormous cost.
:::

## The multivariate Gaussian — the workhorse
{short: GAUSSIAN}

The most-used distribution in the course has four properties, and each one carries a chapter.

### The multivariate normal — definition
A nonsingular jointly Gaussian vector $Y=(Y_1,\dots,Y_k)$ has density

$$p(y) = \mathcal N(y\mid\mu,\Sigma) = \frac{1}{\sqrt{(2\pi)^k|\Sigma|}}\exp\!\Big(-\tfrac12 (y-\mu)^\top\Sigma^{-1}(y-\mu)\Big)$$

For this density require $\Sigma\succ0$, with $\E[Y]=\mu$ and $\mathrm{var}(Y)=\Sigma$.\
A singular Gaussian still exists but has no density of this form, and $\Sigma_{ij}=\mathrm{cov}(Y_i,Y_j)$.

::: reveal
::: center
Four properties make it the backbone of ==Gaussian-process regression==, and of half the closed forms in this course.
:::
:::

::: reveal
::: small
Each is a one-line fact.
Together they let the course carry uncertainty *analytically*: a Gaussian goes in, a Gaussian comes out, and the parameters update by matrix algebra.
:::
:::

### Property 1 — for Gaussians, uncorrelated means independent
Setting $\Sigma_{ij}=0$ for $i\ne j$ makes $\Sigma$ and $\Sigma^{-1}$ diagonal, so the joint density factors:

$$\Sigma \text{ diagonal} \;\Longrightarrow\; p(y)=\prod_i \mathcal N(y_i\mid\mu_i,\sigma_{ii})$$

::: reveal
For general random variables this is false.\
Take $X\sim\mathcal N(0,1)$ and $Y=X^2$: then $\mathrm{cov}(X,Y)=\E[X^3]=0$, and yet $Y$ is a *function* of $X$, fully dependent.
:::

::: reveal
::: keypoint
Zero correlation is a statement about ==second moments only.==
==The Gaussian is special== because it has nothing else.
:::
:::

::: reveal
::: small
*↪ every i.i.d. noise model in the course leans on this, because it lets a diagonal $\Sigma$ stand in for independence.*
:::
:::

### Property 2 — a linear map of a Gaussian is Gaussian
$$Z = AY \;\sim\; \mathcal N\big(A\mu,\; A\Sigma A^\top\big)$$

Both moments are just linearity: $\E[AY]=A\mu$ and $\mathrm{cov}(AY)=A\Sigma A^\top$.\
No integral is needed, and ==the family is closed under the operation==, which makes Gaussians tractable everywhere they appear.

::: reveal
::: small
*↪ the reparameterisation trick $z=\mu_\phi+\epsilon\sigma_\phi$ (Ch 6) and linear-Gaussian dynamics $x_{t+1}=Ax_t+Bu_t+w_t$ (Ch 9) both push a Gaussian through a linear map and need a Gaussian back.*
:::
:::

### Properties 3 and 4 — marginals and conditionals stay Gaussian
**Property 3 — marginals are Gaussian.** Any sub-vector of a Gaussian is Gaussian, with the matching blocks of $\mu$ and $\Sigma$, because it is Property 2 with a selector matrix.

::: reveal
**Property 4 — conditionals are Gaussian.** This is the one that makes GP regression work, for

$$Z = \begin{bmatrix}Y_1\\Y_2\end{bmatrix}\sim\mathcal N\!\left(\begin{bmatrix}\mu_1\\\mu_2\end{bmatrix},\begin{bmatrix}\Sigma_{11}&\Sigma_{12}\\\Sigma_{21}&\Sigma_{22}\end{bmatrix}\right)
\;\Longrightarrow\;
Y_2\mid Y_1=y \;\sim\; \mathcal N\big(\underbrace{\mu_2+\Sigma_{21}\Sigma_{11}^{-1}(y-\mu_1)}_{\hl{\text{posterior mean}}},\; \underbrace{\Sigma_{22}-\Sigma_{21}\Sigma_{11}^{-1}\Sigma_{12}}_{\hl{\text{posterior covariance}}}\big)$$
:::

::: reveal
::: small
The mean moves by ==how far the observation fell from its own mean, geared by the correlation.==
The covariance drops by a term independent of the observed value, which is why a GP's error bars can be planned before any data arrives.
:::
:::

### Gaussian conditioning — read one observation across a correlation
Let $Y_1,Y_2$ have means 0, variances 1, and correlation **0.8**. Observe $Y_1=1$.

$$\E[Y_2\mid Y_1=1]=0+0.8(1)=0.8,$$

$$\mathrm{Var}(Y_2\mid Y_1=1)=1-0.8^2=0.36.$$

So $Y_2\mid Y_1=1\sim\mathcal N(0.8,0.36)$, with standard deviation **0.6**.

::: keypoint
Correlation transmits information: the mean shifts toward the observation, and the uncertainty shrinks.
With zero correlation neither would change, and with the observation at −1 the mean would be −0.8 and the variance still 0.36.
:::

### Conditioning, in your hands
::: widget gaussian-four {"seed":11}
Drag the mean, reshape $\Sigma$, then drag the conditioning line $y_1=c$.
The blue slice is the exact conditional: its mean slides along $\mu_2+\rho\frac{\sigma_2}{\sigma_1}(c-\mu_1)$ and its width shrinks to $\sigma_2\sqrt{1-\rho^2}$, ==a factor that depends on the correlation alone.==
:::

::: note
The two presets are Chapter 4's own numbers. The correlation and scale controls reshape Σ.
:::

### Where Property 4 did the work
::: cols c3
::: col Ch 4 — the GP posterior
Take $Y_1=\mathbf y_{1:n}$ and $Y_2=f(x)$, so $\Sigma_{11}=\mathbf K+\sigma_\epsilon^2\mathbf I$, $\Sigma_{21}=\mathbf k^\top$, $\Sigma_{22}=k(x,x)$:

$$\mu(x\mid\mathcal D)=\mathbf k^\top\Sigma_{11}^{-1}\mathbf y.$$

==A GP posterior is Gaussian conditioning, and nothing else.==
:::
::: col.accent Ch 2 — the weight posterior
With $y=\mathbf Xw+\epsilon$ and both $w$ and $\epsilon$ Gaussian, $w$ and $y$ are *jointly* Gaussian, so $p(w\mid\mathbf X,y)$ is Property 4 again.

It lands on $\mathcal N(\mu_w,\Sigma_w)$ with $\mu_w$ the ridge solution, $\lambda=\sigma^2/\alpha^2$.
:::
::: col Ch 9 — LQR with noise
With additive zero-mean noise, the LQ value is quadratic **plus a constant**.\
Put noise back into $x_{t+1}=Ax_t+Bu_t+w_t$, so that at each step:

$$\begin{aligned}
x&\sim\mathcal N(\mu,\Sigma),\\
\E[x^\top P x]&=\mu^\top P\mu+\mathrm{tr}(P\Sigma).
\end{aligned}$$

The noise adds a *constant* and leaves the gain $K$ unchanged, which is certainty equivalence.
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
Gaussian conditioning **is** the Gaussian process posterior, and the GP posterior is Lecture 4's entire engine and Lecture 5's surrogate. Marginals stay Gaussian, conditionals stay Gaussian, and linear maps of Gaussians stay Gaussian — which together are why so much of this course has closed-form answers instead of sampling loops.
:::

## Sampling and divergences
{short: SAMPLING}

What to do when the integral has no closed form, and how to say that one distribution is far from another.

### Monte Carlo — when the integral is intractable
When an expectation has no closed form, ==estimate it by sampling:==

$$\E_{x\sim p}[g(x)] \;\approx\; \hat\mu_N = \frac1N\sum_{i=1}^N g(x_i), \qquad x_i\sim p$$

For i.i.d. samples and an integrable $g$, the average is unbiased.\
If the variance is finite, its standard error is $\sigma_g/\sqrt N$, and the central limit theorem supplies an asymptotic Gaussian approximation.\
Correlated samples need a different standard-error calculation.

::: reveal
::: small
This is the foundation of *model-free* reinforcement learning.
When the expectation over unknown dynamics cannot be computed, average over sampled trajectories instead: Monte Carlo returns and TD targets (Ch 8), REINFORCE and advantage estimates (Ch 10), the ELBO's reconstruction term (Ch 6).
:::
:::

::: reveal
::: keypoint
For an i.i.d. average the rate $1/\sqrt N$ is fixed by the central limit theorem.
==Variance-reduction methods can lower the constant, subject to cost and assumptions.==
:::
:::

### Importance sampling — sample here, answer about there
$$\E_{x\sim p}[g(x)] = \E_{x\sim q}\Big[\underbrace{\tfrac{p(x)}{q(x)}}_{\text{weight } w(x)}g(x)\Big] \qquad\text{for any } q \text{ with } q>0 \text{ wherever } pg\ne0$$

::: reveal
::: cols
::: col Where it worked — Ch 6
CbAS cannot draw from $p(x\mid S)$ directly, so it draws from the previous iterate and reweights.\
The ladder exists to keep $q$ close to the target, ==which controls the weights' variability but does not guarantee bounded weights or finite variance.==
:::
::: col.accent Where it is the whole problem — Ch 12
Off-policy evaluation scores a policy you may not deploy, by reweighting a dataset another policy collected.\
The weight is a *product over the horizon*, so its variance grows with $T$, and the chapter needs doubly-robust estimators.
:::
:::
:::

::: reveal
::: small
The estimate is unbiased for *any* legal $q$.
The catch is the variance: $\mathrm{var}_q(wg)$ can be far smaller than $\mathrm{var}_p(g)$, far larger, or infinite, and unbiasedness will not warn you which.
:::
:::

### The rate is fixed; the proposal sets the constant
::: widget mc-estimator {"seed":12345}
Both estimators of $\Pr(X>3)$ for $X\sim\mathcal N(0,1)$ fall as $1/\sqrt N$ and sit on their own exact $\sigma/\sqrt N$ line, so the rate is not negotiable.
The constant moves: ==a proposal aimed at the event needs 339 samples for 10% accuracy, plain sampling 74,000, and one aimed the wrong way 3.4 million.==
:::

::: note
Pr(X > 3) = 1.35 × 10^−3. The proposal aimed the wrong way returns a confident zero until it does not.
:::

### KL divergence and entropy — comparing distributions
$$\mathrm{KL}(p\,\|\,q) = \E_{x\sim p}\Big[\log\tfrac{p(x)}{q(x)}\Big] \;\ge\; 0, \qquad =0 \iff p=q$$

It is not symmetric and not a metric, but it is the natural *information cost* of using $q$ where $p$ is true.\
For Gaussians it is closed form, which is why it can sit inside a loss: $\mathrm{KL}\big(\mathcal N(0,1)\|\mathcal N(0,4)\big)=0.318$ while the reverse is $0.807$.

::: reveal
- **Ch 6, the VAE.** The ELBO's KL term pulls the encoder onto the prior, which makes the latent space ==samplable==.
- **Ch 6, generative training.** Minimising KL to the data distribution *is* maximum likelihood, and minimising JS instead is the GAN.
- **Ch 10, trust regions.** TRPO maximises an importance-weighted advantage subject to $\E[\mathrm{KL}(\pi_{\text{old}}\|\pi_\theta)]\le\delta$, the largest step that keeps the new policy *close in behaviour*.
:::

::: reveal
::: small
**Entropy** $H(p)=-\E_p[\log p(x)]$ measures spread rather than distance.
Maximising it keeps a policy exploratory, which is the seed of maximum-entropy RL and of SAC's soft argmax.
:::
:::

### Check — which divergence, and why it is asymmetric
::: quiz The KL divergence $\mathrm{KL}(q \Vert p)$ is not symmetric.<br>In variational inference, minimising it over $q$ produces what behaviour?
- $q$ spreads out to cover every mode of $p$
- The asymmetry has no practical consequence for the fitted $q$
- $q$ matches the mean and variance of $p$ exactly
- =$q$ is penalised heavily for putting mass where $p$ has none, so it tends to fit a single mode and under-cover
The integrand carries $q \log(q/p)$: wherever $q$ is large and $p$ is near zero the penalty explodes, but where $p$ is large and $q$ near zero it costs almost nothing. So this direction is **mode-seeking** — it would rather explain part of the distribution well than all of it badly. This tendency depends on a restricted approximating family; a flexible family can match the whole posterior. It is not a general explanation of blurry VAE reconstructions, which also depend on the decoder likelihood and capacity.
:::

## Closing
{short: CLOSING}

Everything above, on one page.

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
The whole course manipulates an ==expectation== — what we believe will happen on average — and a ==Gaussian== — one especially tractable uncertainty model.
:::

::: reveal
Everything else is how to **update** them (Bayes, conjugacy, conditioning), how to **estimate** them when the integral will not close (Monte Carlo, importance sampling), or how to **bound the gap** between two of them (KL, trust regions).
:::

::: reveal
::: small
Keep this appendix beside the main lectures.
Whenever a derivation moves quickly through a probability step, one of the eight rows above justifies it and says where to look.
:::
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

### An expectation, and a Gaussian.
{layout: standout}

Update them, estimate them, or bound the gap between them: that is the course.
