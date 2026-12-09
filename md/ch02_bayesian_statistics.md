---
ch: 2
title: Fundamentals on Bayesian Statistics
subtitle: From coin tossing to Bayesian regression
tagline: Model → update → predict, one example at a time
blurb: >-
  Follow the original lecture from coin tossing through conjugate models to regression.
  Work each model, try an experiment, and explain the result before moving on.
course: IE437 · Data-Driven Decision Making and Control
author: Jinkyoo Park
institute: KAIST
cube:
  stages: static
  model: data-driven
  agents: single agent
crossing: model
cube_from:
  model: model-based
inherits: the template `min f s.t. g ≤ 0` (Lecture 1)
handoff: belief as a distribution (Lecture 3)
questions:
  - Why a distribution?
  - What does the coin teach us?
  - How does the model change?
  - How do we learn a regression?
---

### Fundamentals on Bayesian Statistics
{layout: title}

## 1 · Introduction and Bayes’ rule
{short: 01 · FOUNDATIONS}

The section asks for the probability of heads of one coin and derives the update rule.

### Lecture 1 optimised a model whose coefficients were given
| Lecture 1 | This lecture |
|---|---|
| A specified model is optimised. | An unknown parameter is represented by a distribution. |

This lecture keeps three targets apart: the likelihood, the posterior and the prediction.

::: keypoint
The uncertainty of a parameter and the noise of a new reading are different quantities.
==A temperature example separates them in Section 3.==
:::

::: note
Lecture 1 took the coefficients of its model as given and optimised. Here the coefficients are unknown and must be learned from data, and the lecture carries a distribution over them. The temperature thread in Section 3 asks students to update a temperature mean and to tell the parameter's uncertainty from the noise of a new reading.
:::

### Statistics infers a model from data
::: flow
- **Model** | $\theta$: probability of heads
- **Data** | $D=(H,H,T)$: observed tosses
:::

The model states which data are plausible for a given $\theta$.\
Inference states which values of $\theta$ remain plausible for the observed data.

::: reveal
::: cols c2
::: col Observation uncertainty
$$Y_i\mid\theta\sim\mathrm{Bernoulli}(\theta).$$

Toss $i$ gives $Y_i=1$ for a head and $Y_i=0$ for a tail.\
The next toss stays random even when $\theta$ is known.
:::
::: col.accent Parameter uncertainty
We do not know $\theta$.\
A distribution over $\theta$ represents **our uncertainty**.\
The physical coin does not change from toss to toss.
:::
:::
:::

::: note
Source alignment: original Lecture 2 PDF 3. Inference of this kind is not a claim about causes; say so if asked.
:::

### Two approaches — both quantify uncertainty
::: cols c2
::: col Frequentist
$\theta$ is **fixed**, and the *data* is random.\
A probability describes the datasets that repeated, identical experiments would produce.

$S$ heads in $n$ tosses give the estimate $\hat\theta = S/n$.\
More and more tosses give this sequence:

$$\begin{array}{ccccc}
\tfrac{1}{3} & \tfrac{5}{6} & \tfrac{5}{13} & \tfrac{129}{313} & \tfrac{61423}{123400}\\[3pt]
\dm{0.33} & \dm{0.83} & \dm{0.38} & \dm{0.41} & \dm{0.50}
\end{array}$$

**The difficulty.** A small $n$ gives a high ==variance==, not a bias.\
No real experiment repeats a flip identically.
:::
::: col.accent Bayesian
The **data** is fixed because it has been observed.\
A probability describes the uncertain $\theta$ as a degree of belief.

The posterior is the prior $p(\theta)$ conditioned on the observed $D$:

$$p(\theta) \;\longrightarrow\; p(\theta \mid D)$$

**The difficulty.** The prior is a modelling choice.\
It must be checked against alternatives.
:::
:::

::: keypoint
The two approaches differ in ==what a probability describes.==
Both quantify uncertainty.
:::

::: note
The estimate S/n is centred on θ at every n; small n swings because of variance, not bias. Source alignment: original Lecture 2 PDF 4–7. The estimate sequence is the
source's own (PDF 6), as is the pairing of one difficulty against the other.
Two deliberate departures: the source says small $n$ makes the estimate
*biased*, which is wrong — $S/n$ is unbiased for every $n$, and what small $n$
buys is variance; and the sampling-variance formula an earlier draft used to
make that point has been dropped, since the binomial is not introduced until
"One toss, a sequence, and a count". Experiment 1 demonstrates the scatter
instead, and the two 95% statements are contrasted later on their own slide.
:::

### Learning route — four sections
| Section | Question |
|---|---|
| **1 · Introduction and Bayes' rule** | Why a distribution over a parameter? |
| **2 · Bayesian coin** | What does the coin teach us? |
| **3 · Conjugate pairs** | How does the model change for counts, measurements and categories? |
| **4 · Regression and regularisation** | How do we learn a regression? |

The lecture uses conditional probability, sums and the Gaussian distribution.

::: keypoint
Every section repeats one workflow: specify, update, predict and check.
The temperature exercises ask for a prediction before each calculation.
:::

::: note
The temperature thread runs predict, calculate, reveal and check, then change one condition. Every derivation now sits in the body next to the idea it supports; there is no appendix.
:::

### Bayes' rule — four named parts
::: qstrip
:::

$$\underbrace{p(\theta\mid\mathrm{data})}_{\hl{\text{posterior}}}
\;=\;
\frac{\overbrace{p(\mathrm{data}\mid\theta)}^{\textcolor{#16A34A}{\text{likelihood}}}\;\;\overbrace{p(\theta)}^{\textcolor{#D97706}{\text{prior}}}}
     {\underbrace{p(\mathrm{data})}_{\text{evidence}}}$$

::: widget bayes-anatomy
:::

::: reveal
::: small
The **evidence** $p(\mathrm{data})=\int p(\mathrm{data}\mid\theta)\,p(\theta)\,\mathrm{d}\theta$ does not depend on $\theta$ and only rescales the curve.
The short form *posterior $\propto$ likelihood $\times$ prior* is therefore enough.
:::
:::

::: reveal
::: keypoint
==The likelihood reweights the prior into the posterior.==
:::
:::

::: note
Source alignment: original Lecture 2 PDF 8–9. The evidence is the probability of the data over all candidates at once.
:::

### Why Bayes' rule works
The same joint probability can be factored in two orders:

$$p(\theta,D)=p(D\mid\theta)p(\theta)=p(\theta\mid D)p(D).$$

::: reveal
The evidence $p(D)$ is positive, so both sides can be divided by it:

$$p(\theta\mid D)=\frac{p(D\mid\theta)p(\theta)}{p(D)}.$$
:::

::: reveal
::: keypoint
Bayes' rule **multiplies** the prior by the likelihood and then **normalises** the product.
The normalised posterior sums or integrates to 1.
:::
:::

::: note
Source alignment: original Lecture 2 PDF 8.
:::

### Two candidate coins — Bayes' rule with numbers
{sub: an illustrative calculation before the continuous case}

A coin is either fair, $\theta=0.5$, or head-biased, $\theta=0.8$.\
The two candidates have equal prior probability.\
We observe **two heads**, independent given $\theta$.

::: table
| Candidate | Prior | Likelihood of HH | Product | Posterior |
|---|---|---|---|---|
| $\theta=0.5$ | $0.5$ | $0.5^2=0.25$ | $0.125$ | $0.125/0.445=0.281$ |
| $\theta=0.8$ | $0.5$ | $0.8^2=0.64$ | $0.320$ | $0.320/0.445=0.719$ |
:::

::: reveal
The evidence is $p(HH)=0.125+0.320=0.445$.\
Division by the evidence makes the two posterior probabilities add to 1.
:::

::: keypoint
Two heads favour the biased coin.
==They do not prove which coin we have.==
:::

::: note
Source alignment: original Lecture 2 PDF 8–10.
:::

### One formula, two readings — probability and likelihood
{sub: the argument held fixed decides the reading}

Conditional independence gives the probability of the observed sequence $D=(H,H,T)$:

$$p(D\mid\theta)=\theta\cdot\theta\cdot(1-\theta)=\theta^2(1-\theta).$$

::: reveal
The expression has **two free arguments**, $D$ and $\theta$.\
The argument held fixed decides what kind of object it is.
:::

::: cols c2
::: col $\theta$ fixed, data varying: a probability
The expression is $p(D\mid\theta)$, a probability over the $2^3=8$ possible sequences.\
The eight numbers ==sum to 1== for every $\theta$.
:::
::: col.accent Data fixed, $\theta$ varying: a likelihood
The expression is $L(\theta;D)$, a *score* for each candidate $\theta$.\
Its integral is $\int_0^1\theta^2(1-\theta)\,d\theta=\tfrac1{12}$, ==not 1==.
:::
:::

::: reveal
::: keypoint
A sum of 1 along one axis says nothing about the other axis.
==The evidence $p(D)$ supplies the missing normalisation in Bayes' rule.==
:::
:::

::: small
A continuous $\theta$ has a **density** $p(\theta)$, and areas under it are probabilities.
A single point has probability zero, and a density may exceed 1.
:::

::: note
Source alignment: original Lecture 2 PDF 10–11. Both readings are of one formula, not two formulas. The missing normalisation is why a likelihood is not yet a posterior. The density remark contrasts with the two discrete candidates of the previous slide.
:::

### One toss, a sequence, and a count
::: qstrip
:::

The tosses $Y_i\mid\theta$ are independent Bernoulli variables, and $S=\sum_{i=1}^nY_i$ counts the heads.

::: table
| What is observed? | Probability given $\theta$ | For two heads in three tosses |
|---|---|---|
| One toss $Y_i$ | $\theta^{Y_i}(1-\theta)^{1-Y_i}$ | Head: $\theta$ |
| One particular sequence | $\theta^S(1-\theta)^{n-S}$ | HHT: $\theta^2(1-\theta)$ |
| Only the total $S$ | $\binom nS\theta^S(1-\theta)^{n-S}$ | HHT, HTH, THH: $3\theta^2(1-\theta)$ |
:::

::: keypoint
The factor $\binom nS$ counts the sequences and does not depend on $\theta$.
==It changes the data probability but not the maximising $\theta$ or the shape of the posterior.==
:::

::: note
Source alignment: original Lecture 2 PDF 11.
:::

### The coin MLE — maximise the log likelihood
The logarithm turns the product into a sum, for $0<S<n$:

$$\ell(\theta)=S\log\theta+(n-S)\log(1-\theta)+\text{constant}.$$

::: reveal
$$\ell'(\theta)=\frac{S}{\theta}-\frac{n-S}{1-\theta}=0
\quad\Longrightarrow\quad S(1-\theta)=(n-S)\theta
\quad\Longrightarrow\quad \hat\theta_{\rm ML}=\frac Sn.$$
:::

::: reveal
The second derivative is negative on $(0,1)$, so this point is the maximum.\
HHT gives $\hat\theta_{\rm ML}=2/3$.
:::

::: small
The maximum lies on the boundary, at 0 or 1, when $S=0$ or $S=n$.
The count $S$ is sufficient for $\theta$, so the order of the tosses adds no information.
:::

::: note
Source alignment: original Lecture 2 PDF 12.
:::

### Experiment 1 — repeat the coin experiment
::: widget ch02-experiments {"mode":"sampling"}
**Predict:** Do estimates from 100 tosses vary less than estimates from 5 tosses?
**Try:** Change the tosses per experiment, then repeat the 200 experiments.
**Explain:** The coin stays fixed, while the datasets and their estimates change.
:::

::: note
Source alignment: original Lecture 2 PDF 4–7, 11–12.
:::

### Four objects — prior, likelihood, posterior and predictive
::: table
| Object | Question it answers | Coin example |
|---|---|---|
| **Prior** $p(\theta)$ | What is plausible before these data? | How biased might the coin be? |
| **Likelihood** $p(D\mid\theta)$ | How compatible is each candidate with the data? | How likely is HHT for this bias? |
| **Posterior** $p(\theta\mid D)$ | What is plausible after these data? | Which biases still have support? |
| **Predictive** $p(\tilde Y\mid D)$ | What might happen next? | How many heads in future tosses? |
:::

::: reveal
::: keypoint
The parameter and the next observation are different unknowns. ==A distribution over one is not a distribution over the other.==
:::
:::

::: note
Source alignment: original Lecture 2 PDF 13.
:::

### Four distributions — each describes its own random quantity
::: qstrip
:::

::: table
| Distribution | Random quantity | Information used |
|---|---|---|
| Prior $p(\theta)$ | parameter | before observing $D$ |
| Prior predictive $p(\tilde y)$ | possible data | prior + sampling model |
| Posterior $p(\theta\mid D)$ | parameter | prior + observed data |
| Posterior predictive $p(\tilde y\mid D)$ | future observation | posterior + sampling model |
:::

::: keypoint
The posterior describes **what the parameter might be**.
The predictive describes **what we might observe**.
:::

::: note
Source alignment: original Lecture 2 PDF 14.
:::

### Check — what the distribution is over
::: quiz A Bayesian writes $p(\theta)$ for a physical constant with one true, fixed value.<br>What does the distribution describe?
- =Our uncertainty about the fixed unknown
- The constant changing on every measurement
- The histogram of future observations
- Nothing: a fixed quantity cannot be described probabilistically
The distribution represents **epistemic** uncertainty, and informative data can reduce it. **Aleatoric** uncertainty is the variation of future observations given the parameters. Knowledge of the parameter does not remove it.
:::

::: note
Source alignment: original Lecture 2 PDF 13–14.
:::

## 2 · Bayesian estimation for coin flipping
{short: 02 · BAYESIAN COIN}

The section puts a Beta prior on the same coin, updates it with tosses and predicts the next tosses.

### A Beta prior — location and strength
The Beta density is defined on the possible coin biases, $0<\theta<1$:

$$p(\theta)=\frac{1}{B(\alpha,\beta)}\theta^{\alpha-1}(1-\theta)^{\beta-1},\qquad \alpha,\beta>0.$$

::: cols c2
::: col Where is the belief centred?
$$\E[\theta]=\frac{\alpha}{\alpha+\beta}.$$

$\mathrm{Beta}(2,2)$ centres at $1/2$.\
$\mathrm{Beta}(2,8)$ centres at $1/5$.
:::
::: col.accent How strong is that belief?
$$\mathrm{Var}[\theta]=\frac{\alpha\beta}{(\alpha+\beta)^2(\alpha+\beta+1)}.$$

The mean is $\mu$, and the strength is $\nu=\alpha+\beta$.\
The variance is then $\mu(1-\mu)/(\nu+1)$.\
A fixed centre gives ==a variance that falls like $1/(\nu+1)$.==
:::
:::

::: reveal
$\mathrm{Beta}(2,2)$ and $\mathrm{Beta}(20,20)$ both centre at $1/2$, so only $\nu$ separates them.\
The variance of $\mathrm{Beta}(20,20)$ is ==8.2 times smaller.==\
The sum $\alpha+\beta$ is therefore called the strength of the prior.
:::

::: small
The normaliser is $B(\alpha,\beta)=\Gamma(\alpha)\Gamma(\beta)/\Gamma(\alpha+\beta)$, with $\Gamma(k)=(k-1)!$ for whole $k$.
The parameters act like pseudo-counts in the update, not like actual past flips.
The uniform $\mathrm{Beta}(1,1)$ is still a choice of prior.
:::

::: note
Source alignment: original Lecture 2 PDF 15–17. Beta(2,2) has variance 1/20 and Beta(20,20) has 1/164; the standard deviation falls from 0.22 to 0.08. On the next slide the same ν is the number of pseudo-counts that the data must overturn.
:::

### Derive the posterior by collecting powers
The data are $S$ heads in $n$ tosses, and the prior is a Beta:

$$\begin{aligned}
p(\theta\mid D)&\propto\underbrace{\theta^S(1-\theta)^{n-S}}_{\text{likelihood}}
\underbrace{\theta^{\alpha-1}(1-\theta)^{\beta-1}}_{\text{prior}}\\[4pt]
&=\theta^{\alpha+S-1}(1-\theta)^{\beta+n-S-1}.
\end{aligned}$$

::: reveal
The result is a Beta density without its normalising constant:

$$\hl{\theta\mid D\sim\mathrm{Beta}(\alpha+S,\ \beta+n-S).}$$
:::

::: keypoint
==The heads add to the first parameter, and the tails add to the second.==
A $\mathrm{Beta}(2,2)$ prior and HHT give the posterior $\mathrm{Beta}(4,3)$.
:::

::: note
Source alignment: original Lecture 2 PDF 18.
:::

### Sequential updating — each batch enters once
The posterior after one batch becomes the prior before the next batch:

::: flow
- **Prior** | $\mathrm{Beta}(2,2)$
- **Observe HH** | $\mathrm{Beta}(4,2)$
- !**Observe T** | $\mathrm{Beta}(4,3)$
:::

::: reveal
One update with HHT gives exactly the same answer.\
The general rule holds for batches that are independent given $\theta$:

$$p(\theta\mid D_1,D_2)\propto p(D_2\mid\theta)\,p(\theta\mid D_1).$$
:::

::: keypoint
The old data is already in $p(\theta\mid D_1)$.
==The update multiplies by the new likelihood only once.==
:::

::: note
Source alignment: original Lecture 2 PDF 18–19.
:::

### Bayesian coin updating — the first five tosses
::: figure coin-update-early | 1000
Each head adds 1 to α, and each tail adds 1 to β.
The dashed line marks θ = 0.5.
:::

::: keypoint
==The first two heads move the curve right, and the next tail moves it back.==
:::

::: note
Source alignment: original Lecture 2 PDF 19. The panels start from Beta(1,1) and run left to right, then down.
:::

### Bayesian coin updating — from 8 to 500 tosses
::: figure coin-update-late | 900
The panels show 5/8, 9/15, 26/50 and 259/500 heads out of tosses.
Every curve has area 1, and the vertical scales differ.
:::

::: keypoint
The final two observed proportions are similar. ==The larger dataset supports a much more precise estimate.==
:::

::: note
Source alignment: original Lecture 2 PDF 19.
:::

### Beta(4,3) — the mean and the mode, by hand
{sub: HHT and a Beta(2,2) prior gave Beta(4,3)}
{math: compact}

The normaliser of $\mathrm{Beta}(4,3)$ is $1/B(4,3)=60$, so the posterior is the polynomial $p(\theta\mid D)=60\,\theta^{3}(1-\theta)^{2}$.

::: cols c2
::: col The mean: integrate $\theta$ against it
$$\E[\theta\mid D]=\int_0^1\theta\cdot60\,\theta^{3}(1-\theta)^{2}\,d\theta=\frac{\alpha}{\alpha+\beta}=\frac47=0.571$$

The general Beta mean gives the same number.
:::
::: col.accent The mode: set the log-derivative to zero
$$\frac{d}{d\theta}\log p=\frac{3}{\theta}-\frac{2}{1-\theta}=0
\;\Longrightarrow\;\theta^{*}=\frac{3}{5}=0.600$$

The general mode is $\frac{\alpha-1}{\alpha+\beta-2}$.\
A flat prior would give the MLE $\tfrac23$.\
The $\mathrm{Beta}(2,2)$ prior pulls the mode toward $\tfrac12$.
:::
:::

::: reveal
::: keypoint
The mean and the mode differ because the posterior is ==skewed.==
Three tosses cannot make it symmetric.
:::
:::

::: note
Source alignment: original Lecture 2 PDF 18–19.
:::

### Beta(4,3) — the interval and the next toss
{math: compact}

::: cols c2
::: col A 95% credible interval: invert the CDF
The integral of the polynomial gives the CDF in closed form:

$$F(\theta)=\int_0^{\theta}60\,t^{3}(1-t)^{2}\,dt=15\theta^{4}-24\theta^{5}+10\theta^{6}.$$

The interval ends solve $F(a)=0.025$ and $F(b)=0.975$.\
The interval is ==$[0.223,\ 0.882]$.==
:::
::: col.accent The next toss: average $\theta$ over the posterior
$$P(H\mid D)=\int_0^1\underbrace{\theta}_{P(H\mid\theta)}\;p(\theta\mid D)\,d\theta=\E[\theta\mid D]=\frac47$$

The predictive integral for one toss equals the posterior mean.\
It is the $m=1$ case of the Beta-Binomial below.
:::
:::

::: reveal
::: keypoint
Three tosses leave a wide interval, about two thirds of $[0,1]$.
==The mean, the mode and the interval answer different questions.==
:::
:::

::: note
Source alignment: original Lecture 2 PDF 19–21. Every number recomputed: the CDF
polynomial agrees with direct integration at all three checkpoints, and the roots
give 0.2228 and 0.8819. None of the three summaries is the whole posterior.
:::

### Three point estimates — MLE, MAP and the posterior mean
::: table
| Estimate | Definition | Beta(2,2) prior + HHT |
|---|---|---|
| **MLE** | $\argmax_\theta p(D\mid\theta)$ | $2/3$ |
| **MAP** | $\argmax_\theta p(\theta\mid D)=\argmax_\theta p(D\mid\theta)p(\theta)$ | $3/5$ |
| **Posterior mean** | $\E[\theta\mid D]$ | $4/7$ |
:::

::: reveal
MAP is the mode of the posterior.\
The posterior mean minimises the expected squared error.\
The posterior median minimises the expected absolute error.
:::

::: small
The posterior mode depends on the parameterisation.
MLE and MAP become close with abundant informative data, but they need not agree for a finite sample.
:::

::: note
Moved from the appendix in the 2026-12-08 pass. The three numbers are the ones derived on the two previous slides and on the MLE slide.
:::

### Experiment 2 — repeat an interval procedure
::: widget ci-vs-cr
**Predict:** Must all 26 intervals cover the true value?
**Try:** Run the repeated experiments.
**Explain:** The left panel states a long-run coverage, and the right panel states a posterior probability for one dataset.
:::

::: note
Source alignment: original Lecture 2 PDF 20–21.
:::

### Two 95% statements — coverage and posterior probability
::: cols c2
::: col Confidence interval
The random interval $C(D)$ covers the fixed parameter in 95% of repeated experiments:

$$P_\theta\{\theta\in C(D)\}=0.95.$$

The observed $D$ fixes the interval.\
Coverage does not say that this one interval contains $\theta$ with probability 0.95.
:::
::: col.accent Credible interval
The interval $C$ holds 95% of the **posterior probability**:

$$P(\theta\in C\mid D)=0.95.$$

The statement depends on the prior, the likelihood and the data.\
Its coverage in repeated sampling need not be 95%.
:::
:::

::: small
The previous picture uses Normal observations, known noise and a flat prior on the mean.
The endpoints coincide in that case, but the interpretations differ.
:::

::: note
Source alignment: original Lecture 2 PDF 20–21.
:::

### The posterior mean — a weighted average of the prior mean and the data
The coin model gives

$$\E[\theta\mid D]=\frac{\alpha+S}{\alpha+\beta+n}
=\frac{\alpha+\beta}{\alpha+\beta+n}\frac{\alpha}{\alpha+\beta}
+\frac{n}{\alpha+\beta+n}\frac Sn.$$

::: reveal
$\mathrm{Beta}(2,2)$ and HHT give

$$\underbrace{\frac47}_{\text{posterior mean}}
=\underbrace{\frac47}_{\text{prior weight}}\underbrace{\frac12}_{\text{prior mean}}
+\underbrace{\frac37}_{\text{data weight}}\underbrace{\frac23}_{\text{sample proportion}}.$$
:::

::: keypoint
The weights compare the **sample size $n$** with the **prior strength $\alpha+\beta$**.
A small $n$ alone does not decide which side dominates.
:::

::: note
Source alignment: original Lecture 2 PDF 22.
:::

### Experiment 3 — change the prior, keep the data
::: widget bayes-update {"preset":"HHT"}
**Predict:** Which prior moves least after HHT?
**Try:** Load HHT, switch the prior, then simulate more tosses.
**Explain:** The displayed prior and data weights set the posterior mean.
The H and T buttons add tosses by hand, and simulated tosses use a bias of 0.62.
:::

::: note
Source alignment: original Lecture 2 PDF 18–23.
:::

### More data narrows the posterior on average, not always
The posterior narrows **on average** over the datasets that the joint model can produce:

$$\mathrm{Var}(\theta)=\E_D[\mathrm{Var}(\theta\mid D)]+\mathrm{Var}_D(\E[\theta\mid D]).$$

::: reveal
The last term is non-negative, so the expected posterior variance cannot exceed the prior variance.\
The posterior mean also averages to the prior mean, $\E_D[\E(\theta\mid D)]=\E(\theta)$.
:::

::: reveal
::: keypoint
One surprising observation can widen the posterior.
==A $\mathrm{Beta}(1,20)$ prior has variance $0.00206$, and one head raises it to $0.00359$.==
:::
:::

::: note
Source alignment: original Lecture 2 PDF 23.
:::

### The next toss — average the prediction over the posterior
The posterior states **which coin biases are plausible**.\
A prediction states **what might happen next**.

$$p(\tilde y\mid D)=\int p(\tilde y\mid\theta)\,p(\theta\mid D)\,d\theta.$$

::: reveal
The $\mathrm{Beta}(4,3)$ posterior after HHT gives

$$P(\tilde Y=1\mid D)=\int_0^1\theta\,p(\theta\mid D)\,d\theta=\frac47.$$
:::

::: keypoint
==The prediction averages the next toss over the plausible biases.==
For one toss, the posterior mean gives exactly the same prediction.
:::

::: note
Source alignment: original Lecture 2 PDF 14, 24.
:::

### A batch of tosses — all tosses share one uncertain coin
$K$ counts the heads in **$m$ future tosses**.\
The same unknown $\theta$ drives all of them, so the prediction averages over $\theta$:

$$p(K\mid D)=\int_0^1 \underbrace{p(K\mid\theta)}_{\text{Binomial}(m,\theta)}\;\underbrace{p(\theta\mid D)}_{\text{Beta}(\alpha',\beta')}\,d\theta.$$

The posterior parameters are $\alpha'=\alpha+S$ and $\beta'=\beta+n-S$.

::: reveal
The integral has a **closed form**.\
Its answer is a *different distribution* from the plug-in Binomial, not only a wider one.
:::

::: keypoint
The next slide evaluates the integral.
==The answer is the Beta-Binomial distribution.==
:::

::: note
Source alignment: original Lecture 2 PDF 24, 29–31.
:::

### Where the Beta-Binomial comes from
{sub: y is the count K, and the Beta(α, β) is generic}
{math: compact}

The binomial coefficient is written with gammas, $\binom my=\frac{\Gamma(m+1)}{\Gamma(y+1)\Gamma(m-y+1)}$.\
The powers of $\theta$ then collect into one kernel:

$$\begin{aligned}
p(y)&=\int_0^1\binom my\theta^y(1-\theta)^{m-y}\cdot\frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}\theta^{\alpha-1}(1-\theta)^{\beta-1}\,d\theta\\[2pt]
&=\frac{\Gamma(m+1)}{\Gamma(y+1)\Gamma(m-y+1)}\frac{\Gamma(\alpha+\beta)}{\Gamma(\alpha)\Gamma(\beta)}\int_0^1\underbrace{\theta^{y+\alpha-1}(1-\theta)^{m-y+\beta-1}}_{\text{an unnormalised }\mathrm{Beta}(y+\alpha,\;m-y+\beta)}d\theta.
\end{aligned}$$

::: reveal
The integral is a Beta density without its constant.\
The constant makes it integrate to **1**, and only gammas remain:

$$p(y)=\frac{\Gamma(m+1)\,\Gamma(\alpha+\beta)\,\Gamma(y+\alpha)\,\Gamma(m-y+\beta)}{\Gamma(y+1)\Gamma(m-y+1)\,\Gamma(\alpha)\Gamma(\beta)\,\Gamma(m+\alpha+\beta)}=\mathrm{BetaBinomial}(y\mid m,\alpha,\beta).$$
:::

::: keypoint
==The derivation holds for any Beta distribution.==
The prior gives the *prior* predictive, and the posterior $\mathrm{Beta}(\alpha+S,\;\beta+n-S)$ gives the *posterior* predictive.
:::

::: note
This is the derivation on the original Lecture 2 PDF (prior predictive), reused for the posterior predictive two slides later. The same step, multiplying and dividing by the normaliser so that the integrand becomes a density, is used for the Gaussian in Lecture 4. With a Beta(2,2) prior and two tosses, the prior predictive gives 0.3, 0.4 and 0.3. The future batch size m need not equal the training size n.
:::

### Plug-in and averaged predictions — the same mean, a different spread
The posterior $\mathrm{Beta}(4,3)$ predicts $\mathrm{BetaBinomial}(m,4,3)$ for $m$ future tosses.\
The plug-in $\hat\theta=4/7$ predicts $\mathrm{Binomial}(m,4/7)$.

::: table center
| Two future tosses | $P(K=0)$ | $P(K=1)$ | $P(K=2)$ | mean | variance |
|---|---|---|---|---|---|
| Plug in $\theta=4/7$ | $9/49=0.184$ | $24/49=0.490$ | $16/49=0.327$ | $8/7$ | $24/49$ |
| Average over $\theta$ | $3/14=0.214$ | $6/14=0.429$ | $5/14=0.357$ | $8/7$ | $27/49$ |
:::

::: reveal
::: keypoint
==The means are identical, and averaging moves mass from the middle to both ends.==
The variance grows by $m(m-1)\,\mathrm{Var}(\theta\mid D)=3/49$, because both tosses share one uncertain $\theta$.
:::
:::

::: note
Both rows computed by integration and by the closed form; they agree. Try one toss, then a batch, on the next slide. In general, with α' = α+S, β' = β+n−S and μ = α'/(α'+β'), the batch has mean mμ and variance mμ(1−μ)(α'+β'+m)/(α'+β'+1). The multiplier of the Binomial variance is 1 at m = 1 and greater than 1 for m > 1, because the future tosses share one latent bias.
:::

### Experiment 4 — predict one toss, then a batch
::: widget bayes-predictive {"mode":"coin"}
**Predict:** Do the two predictions agree for one toss?
**Try:** Set the future tosses to 1, then 10, then 30.
**Explain:** The posterior stays Beta(4,3), and more future tosses share the same uncertain bias.
:::

::: note
Source alignment: original Lecture 2 PDF 24, 31.
:::

### A Bayesian analysis has three steps
::: flow
- **1 · Modelling** | specify the sampling model and a prior
- !**2 · Inference** | condition on data to obtain the posterior
- **3 · Checking** | use predictions to assess the model and its implications
:::

The coin ran through all three steps: a Binomial with a Beta prior, an updated Beta, then predicted heads.

::: keypoint
The coin is one complete example.
==The next section keeps the three steps and changes the data model.==
:::

::: note
Source alignment: original Lecture 2 PDF 25.
:::

### Check — the weight of the prior as $n$ grows
::: quiz The prior $\mathrm{Beta}(\alpha,\beta)$ is fixed, and the observations are independent Bernoulli.<br>What happens to the prior weight in the posterior mean as $n$ grows?
- It stays fixed because the prior was chosen first
- =It tends to zero: $(\alpha+\beta)/(\alpha+\beta+n)\to0$
- It grows because the posterior becomes more concentrated
- It becomes exactly zero after $n=\alpha+\beta$
The limit is exact for the Beta–Binomial model. The prior and data weights are equal at $n=\alpha+\beta$. The prior keeps a positive weight at every finite $n$. General claims about posterior concentration need further assumptions.
:::

::: note
Source alignment: original Lecture 2 PDF 22–25. The appendix slide on when the prior's influence fades is folded in here. The limit does not mean any prior can be overcome in any model. An identifiable model needs informative observations about the parameter. A prior that excludes a region cannot gain posterior mass there by multiplication. A misspecified model can produce confident but misleading conclusions. Check prior sensitivity when data is limited; more data is no substitute for a plausible model.
:::

## 3 · Conjugate pairs
{short: 03 · CONJUGATE MODELS}

The section repeats the coin workflow for counts, measurements and categories.

### Conjugacy — the posterior stays in the prior's family
A prior is **conjugate** to a likelihood when the posterior stays in the prior's family.\
The posterior is then recognised and normalised analytically.

::: table
| Data model and unknown quantity | Prior | Posterior |
|---|---|---|
| Binomial success probability | Beta | Beta |
| Poisson rate | Gamma (shape, rate) | Gamma |
| Normal mean, variance known | Normal | Normal |
| Normal variance, mean known | Inverse Gamma | Inverse Gamma |
| Normal mean and precision both unknown | Normal–Gamma | Normal–Gamma |
| Multinomial category probabilities | Dirichlet | Dirichlet |
:::

::: small
Conjugacy is an algebraic convenience and says nothing about model fit.
A conjugate posterior mean need not be a simple average of the prior and sample means.
:::

::: note
Source alignment: original Lecture 2 PDF 26–28. An unknown Normal mean and variance need a joint prior.
:::

### Binomial–Beta recap — the template for the next models
::: table
| Step | Coin calculation |
|---|---|
| Sampling model | $S\mid\theta\sim\mathrm{Binomial}(n,\theta)$ |
| Prior | $\theta\sim\mathrm{Beta}(\alpha,\beta)$ |
| Posterior | $\theta\mid D\sim\mathrm{Beta}(\alpha+S,\beta+n-S)$ |
| Prediction | Posterior mean for one toss, Beta–Binomial for a batch |
:::

::: keypoint
==Each model specifies the observations, updates its parameters and predicts new observations.==
The next model counts events instead of successes in a fixed number of trials.
:::

::: note
Source alignment: original Lecture 2 PDF 29–32.
:::

### Event counts — a Poisson likelihood and a Gamma prior
$Y_i$ counts the events in one of several equal windows, and all windows share an unknown rate $\lambda$:

::: cols c2
::: col Poisson likelihood
$$p(Y_i=y_i\mid\lambda)=\frac{\lambda^{y_i}e^{-\lambda}}{y_i!}.$$

$Y_i$ is a non-negative integer.\
Its conditional mean and variance both equal $\lambda$.
:::
::: col.accent Gamma prior
$$p(\lambda)=\frac{b^a}{\Gamma(a)}\lambda^{a-1}e^{-b\lambda}.$$

The rate $\lambda$ is positive.\
$a$ is the **shape**, and $b$ is the **rate**.\
The mean is $a/b$, and the variance is $a/b^2$.
:::
:::

::: small
The letters $a,b$ keep the Gamma apart from the coin's Beta parameters.
A Gamma **scale** would be $1/b$, not $b$.
:::

::: note
Source alignment: original Lecture 2 PDF 33.
:::

### Poisson–Gamma updating — counts and exposure add
Counts that are independent given $\lambda$ and have equal exposure give

$$\begin{aligned}
p(\lambda\mid D)&\propto\lambda^{\sum_i y_i}e^{-n\lambda}\cdot\lambda^{a-1}e^{-b\lambda}\\
&=\lambda^{a+\sum_i y_i-1}e^{-(b+n)\lambda}.
\end{aligned}$$

::: reveal
$$\lambda\mid D\sim\mathrm{Gamma}(a+\textstyle\sum_i y_i,\ b+n),\qquad
\E[\lambda\mid D]=\frac{b}{b+n}\frac ab+\frac{n}{b+n}\bar y.$$
:::

::: keypoint
==The events add to the shape, and the exposure adds to the rate.==
Unequal exposures $Y_i\mid\lambda\sim\mathrm{Poisson}(t_i\lambda)$ replace $n$ by the total exposure $\sum_i t_i$.
:::

::: note
Source alignment: original Lecture 2 PDF 34–35.
:::

### Pokémon counts in 20 districts — the source's example
::: cols c2
::: col
::: figure pokemon-map-source | 370
The map shows the twenty districts and their counts.
:::
:::
::: col The observations
14, 13, 7, 10, 15, 15, 2, 13, 13, 11, 10, 13, 5, 13, 9, 12, 9, 12, 8, 7.

The data has $n=20$ and $\sum_i y_i=211$.\
The average is $\bar y=10.55$.
:::
:::

::: reveal
The source sets the prior mean to 20 and the standard deviation to 10.\
The shape–rate form gives

$$\frac ab=20,\qquad \frac{a}{b^2}=100
\quad\Longrightarrow\quad b=0.2,\qquad a=4.$$
:::

::: small
The model treats the districts as comparable units with one common rate.
Unequal areas, unequal search effort or spatial dependence need a richer model.
:::

::: note
Source alignment: original Lecture 2 PDF 36.
:::

### The count estimate — calculate
{sub: every number on this slide comes from a formula two slides back}

The prior is $\mathrm{Gamma}(4,\,0.2)$, and the data are $n=20$ districts with $\sum_i y_i=211$.

::: table
| Quantity | Formula | Put the numbers in | Value |
|---|---|---|---|
| Posterior | $\mathrm{Gamma}(a+\sum_i y_i,\ b+n)$ | $\mathrm{Gamma}(4+211,\ 0.2+20)$ | $\mathrm{Gamma}(215,\ 20.2)$ |
| Posterior mean | $\dfrac{a+\sum_i y_i}{b+n}$ | $\dfrac{215}{20.2}$ | **10.644** |
| Posterior variance | $\dfrac{a+\sum_i y_i}{(b+n)^2}$ | $\dfrac{215}{20.2^2}=\dfrac{215}{408.04}$ | **0.527** |
| Standard deviation | $\sqrt{\mathrm{Var}}$ | $\sqrt{0.527}$ | **0.726** |
| 95% credible interval | 2.5% and 97.5% quantiles of $\mathrm{Gamma}(215,\,20.2)$ | by software, or the normal approximation $10.644\pm1.96\times0.726$ | exact **[9.27, 12.11]**<br>approx. $[9.22,\,12.07]$ |
:::

::: reveal
::: small
The interval needs a quantile function, such as `qgamma` in R or `scipy.stats.gamma.ppf` in Python.
The normal approximation is close here because the shape 215 is large.
:::
:::

::: note
The normal approximation lands within 0.05 of the exact interval. A Gamma is right-skewed, so the exact interval sits slightly to the right.
:::

### The count estimate — interpret
{sub: the same numbers, read as statements about the rate}

::: cols c2
::: col Why the mean is 10.644
The posterior mean is a weighted average of the prior mean and the sample mean:

$$\E[\lambda\mid D]=\underbrace{\tfrac{0.2}{20.2}}_{0.99\%}\times20\;+\;\underbrace{\tfrac{20}{20.2}}_{99.01\%}\times10.55=0.198+10.446.$$

The prior rate $b=0.2$ counts as **0.2 of a district**.\
Twenty real districts outweigh it a hundred to one, so the estimate lies next to $\bar y$.
:::
::: col.accent What the interval says
The **common rate** $\lambda$ lies in $[9.27,\ 12.11]$ with probability 0.95.

A new count adds Poisson noise and has a wider interval.
:::
:::

::: keypoint
The interval describes the **common rate $\lambda$**.
==It is not a prediction interval for the count in one new district.==
:::

::: note
Source alignment: original Lecture 2 PDF 35–37.
:::

### Experiment 5 — observe the districts one by one
::: widget ch02-experiments {"mode":"poisson"}
**Predict:** Do 20 districts outweigh the original prior?
**Try:** Move from 0 to 1 to 20 districts, then raise the prior exposure at a fixed prior mean.
**Explain:** The uncertainty of the rate shrinks, but the count of a new district still varies.
:::

::: note
Source alignment: original Lecture 2 PDF 35–37.
:::

### One new district — rate uncertainty is not count noise
The posterior is $\lambda\mid D\sim\mathrm{Gamma}(215,20.2)$.\
A comparable new district has $\tilde Y\mid\lambda\sim\mathrm{Poisson}(\lambda)$.

::: reveal
The law of total variance gives

$$\begin{aligned}
\E[\tilde Y\mid D]&=\E[\lambda\mid D]=10.644,\\
\mathrm{Var}(\tilde Y\mid D)&=\underbrace{\E[\lambda\mid D]}_{\text{count noise}}
+\underbrace{\mathrm{Var}(\lambda\mid D)}_{\text{rate uncertainty}}\\
&\approx10.644+0.527\approx11.17.
\end{aligned}$$
:::

::: keypoint
The rate has posterior standard deviation **0.726**, and a new count has predictive standard deviation **3.342**.
==A well-known rate does not make every district identical.==
:::

::: small
The predictive distribution is a Poisson–Gamma mixture, the Negative Binomial.
The next slide derives it.
:::

::: note
Source alignment: original Lecture 2 PDF 37.
:::

### The predictive count is Negative Binomial
{math: compact}

The posterior $\lambda\mid D\sim\mathrm{Gamma}(a',b')$ is in **shape–rate** form.\
A new count with unit exposure has the probability

$$\begin{aligned}
P(\tilde Y=k\mid D)&=\int_0^\infty\frac{\lambda^ke^{-\lambda}}{k!}
\frac{b'^{a'}}{\Gamma(a')}\lambda^{a'-1}e^{-b'\lambda}\,d\lambda\\[4pt]
&=\frac{\Gamma(k+a')}{\Gamma(a')k!}
\left(\frac{b'}{b'+1}\right)^{a'}\left(\frac{1}{b'+1}\right)^k,\quad k=0,1,\ldots
\end{aligned}$$

$$\E[\tilde Y\mid D]=\frac{a'}{b'},\qquad
\mathrm{Var}(\tilde Y\mid D)=\frac{a'}{b'}+\frac{a'}{b'^2}.$$

::: small
The result is a Negative Binomial with shape $a'$ and probability $b'/(b'+1)$.
The shape $a'$ need not be an integer.
:::

::: note
Moved from the appendix in the 2026-12-08 pass. The integral is a Gamma density without its constant, the same step as the Beta-Binomial. For the districts, a' = 215 and b' = 20.2 give the mean 10.644 and the variance 11.17 of the previous slide. For a future exposure t, the mean is t a'/b' and the variance t a'/b' + t² a'/b'².
:::

### Model checks — simulate data and compare it with the observations
::: cols c2
::: col Before fitting: prior predictive check
The check draws parameters from the prior and simulates data.\
Plausible parameters should give plausible data.
:::
::: col.accent After fitting: posterior predictive check
The check draws posterior parameters and simulates new data.\
Their spread and extremes are compared with the data.
:::
:::

::: reveal
The district check compares the observed mean 10.55 and variance 11.94 with replicated 20-district datasets.\
A similar mean and variance alone do not establish the Poisson assumptions.
:::

::: keypoint
A mismatch shows where the model must improve.
==A check on the training data is not a test of generalisation.==
:::

::: small
The [Stan guide to prior and posterior predictive checks](https://mc-stan.org/docs/stan-users-guide/posterior-predictive-checks.html) describes the workflow.
:::

::: note
Moved from the appendix in the 2026-12-08 pass; it is the third step of the Bayesian workflow, checking. For the districts, also examine exposure and spatial patterns. Evaluate future prediction on held-out data too.
:::

### Normal mean — the likelihood and the prior
The readings $Y_i\mid\theta\sim\mathcal N(\theta,\sigma^2)$ are independent with known $\sigma^2$.\
The prior is $\theta\sim\mathcal N(\mu_0,\tau_0^2)$.

::: cols c2
::: col Likelihood
$$p(y\mid\theta)=\prod_{i=1}^{n}\frac{1}{\sqrt{2\pi\sigma^2}}\exp\Big\{-\frac{(y_i-\theta)^2}{2\sigma^2}\Big\}$$
:::
::: col.accent Prior
$$p(\theta)=\frac{1}{\sqrt{2\pi\tau_0^2}}\exp\Big\{-\frac{(\theta-\mu_0)^2}{2\tau_0^2}\Big\}$$
:::
:::

Every factor without $\theta$ goes into the constant, because only the shape in $\theta$ matters:

$$p(\theta\mid y)\;\propto\;p(y\mid\theta)\,p(\theta)\;\propto\;\exp\Big\{-\frac{1}{2\sigma^2}\sum_{i=1}^{n}(y_i-\theta)^2-\frac{1}{2\tau_0^2}(\theta-\mu_0)^2\Big\}$$

::: keypoint
The product of two Gaussians has ==a quadratic in $\theta$== in its exponent.
The posterior is therefore Gaussian.
:::

::: note
Source alignment: original Lecture 2 PDF 39–40.
:::

### Normal mean — complete the square
{math: compact}

Both squares expand as follows, with $\bar y=\tfrac1n\sum_i y_i$:

$$\begin{aligned}
\sum_i (y_i-\theta)^2 &= n\theta^{2}-2\theta\,n\bar y+\textstyle\sum_i y_i^{2}\\[2pt]
(\theta-\mu_0)^2 &= \theta^{2}-2\theta\mu_0+\mu_0^{2}
\end{aligned}$$

Each square is divided by its variance, and the two powers of $\theta$ are gathered:

$$-\frac12\Big[\underbrace{\Big(\tfrac{n}{\sigma^2}+\tfrac{1}{\tau_0^2}\Big)}_{A}\,\theta^{2}\;-\;2\underbrace{\Big(\tfrac{n\bar y}{\sigma^2}+\tfrac{\mu_0}{\tau_0^2}\Big)}_{B}\,\theta\Big]$$

::: reveal
One completed square finishes the derivation.\
The leftover $B^2/A$ has no $\theta$, so it joins the constant:

$$A\theta^{2}-2B\theta=A\Big(\theta-\tfrac BA\Big)^{2}-\tfrac{B^{2}}{A}
\qquad\Longrightarrow\qquad
p(\theta\mid y)\propto\exp\Big\{-\tfrac{A}{2}\Big(\theta-\tfrac BA\Big)^{2}\Big\}$$

The result is a Normal density with ==precision $A$ and mean $B/A$.==
:::

::: note
Source alignment: original Lecture 2 PDF 40–41. Nothing was assumed about the posterior's form; the Gaussian follows from the algebra. Only the terms that carry θ matter; the rest join the constant.
:::

### Normal observations — precisions add
The terms $A$ and $B/A$ give the posterior in its standard form.

::: cols c2
::: col Precisions add
$$\frac{1}{\tau_1^{2}}=\underbrace{\frac{1}{\tau_0^{2}}}_{\text{prior}}+\underbrace{\frac{n}{\sigma^{2}}}_{\text{data}}$$

$\bar Y\mid\theta\sim\mathcal N(\theta,\sigma^2/n)$, so the data carry precision $n/\sigma^2$.\
**Precisions add, and variances do not.**
:::
::: col.accent The mean is a weighted average
$$\mu_1=\frac{(1/\tau_0^{2})\mu_0+(n/\sigma^{2})\bar y}{1/\tau_0^{2}+n/\sigma^{2}}$$

Each mean is weighted by its precision.\
The posterior is $\theta\mid D\sim\mathcal N(\mu_1,\tau_1^{2})$.
:::
:::

::: reveal
::: cols c3
::: col Sharper prior
A smaller $\tau_0^{2}$ moves $\mu_1$ toward $\mu_0$.
:::
::: col Quieter sensor
A smaller $\sigma^{2}$ makes each reading more precise and moves $\mu_1$ toward $\bar y$.
:::
::: col.accent More data
A larger $n$ moves $\mu_1$ further toward $\bar y$.\
The prior eventually stops mattering.
:::
:::
:::

::: note
Source alignment: original Lecture 2 PDF 42. The three sensitivity readings are
the source's own and were missing from the deck.
:::

### Four temperature readings — add the precisions
{sub: the previous slide's two formulas with numbers}

The prior is $\theta\sim\mathcal N(20,2^2)$, and the measurement noise has standard deviation $3$.\
Four readings average $23$.

**Step 1.** Each source is stated as a precision, because precisions add:

$$\underbrace{\frac{1}{\tau_0^2}=\frac{1}{2^2}=\frac14}_{\text{the prior}}
\qquad\text{and}\qquad
\underbrace{\frac{n}{\sigma^2}=\frac{4}{3^2}=\frac49}_{\text{four readings, }\bar y=23}.$$

::: reveal
**Step 2.** The precisions add, and the inverse gives the variance:

$$\frac{1}{\tau_1^2}=\frac14+\frac49=\frac{25}{36},
\qquad \tau_1^2=\frac{36}{25}=1.44,\qquad \tau_1=1.2.$$
:::

::: note
Source alignment: original Lecture 2 PDF 40–42.
:::

### Four temperature readings — weight the means
{sub: 36% prior and 64% data give 21.92}

**Step 3.** Each mean is weighted by its precision.\
Division by the total precision $25/36$ gives an ordinary weighted average:

$$\mu_1=\frac{\tfrac14(20)+\tfrac49(23)}{\tfrac{25}{36}}
=\underbrace{\tfrac{9}{25}}_{0.36}(20)+\underbrace{\tfrac{16}{25}}_{0.64}(23)=21.92.$$

::: reveal
::: keypoint
The four readings take ==64% of the weight==, and the prior keeps 36%.
The estimate moves from 20 to 21.92, most of the way to the data.
:::

::: small
Four readings at $\sigma=3$ carry just under twice the precision of a prior at $\tau_0=2$.
:::
:::

::: note
Source alignment: original Lecture 2 PDF 40–42.
:::

### Temperature thread — update an uncertain temperature
{sub: predict first, then calculate}

The true temperature $\theta$ has the prior $\mathcal N(20,4)$.\
One sensor reading is $y=22$, with $y\mid\theta\sim\mathcal N(\theta,1)$.\
The second parameter of $\mathcal N$ is the variance here.

**Predict:** Is the posterior mean closer to 20 or to 22?\
Does its variance equal the variance of a new reading?

::: reveal
**Calculate and check.** The data weight is $\kappa=\tau_0^2/(\tau_0^2+\sigma^2)=4/(4+1)=0.8$.\
The posterior mean is $\mu_0+\kappa(y-\mu_0)=\mathbf{21.6}$, and the posterior variance is $(1-\kappa)\tau_0^2=\mathbf{0.8}$.\
A new reading has the predictive variance $0.8+1=\mathbf{1.8}$.
:::

::: keypoint
Learning the unknown temperature and predicting another noisy measurement are different questions.
:::

### Try it — the sensor variance rises to 4
{sub: write an answer before the reveal}

The prior and the observed value 22 stay the same.\
The sensor variance rises from 1 to 4, for this reading and the next.\
Find the posterior mean, the posterior variance and the predictive variance.

::: reveal
**Check your answer.** The data weight is $\kappa=4/(4+4)=0.5$.\
The posterior mean is **21**, the posterior variance **2** and the predictive variance **6**.\
The less precise reading moves the posterior less.
:::

::: keypoint
Each variance belongs to one distribution.
==Name that distribution before adding or comparing variances.==
:::

### Experiment 6 — vary precision with the same average
::: widget ch02-experiments {"mode":"normal"}
**Predict:** Does noisier data move the estimate closer to 20 or to 23?
**Try:** Change the noise SD, the prior SD and the number of readings.
**Explain:** The average stays at 23, and its precision sets its weight.
The grey likelihood is normalised for plotting.
:::

::: note
Source alignment: original Lecture 2 PDF 39–42.
:::

### Normal prediction — the observation noise returns
The updated mean parameter is $\theta\mid D\sim\mathcal N(\mu_1,\tau_1^2)$.\
A new reading is $\tilde Y=\theta+\epsilon$, with independent noise $\epsilon\sim\mathcal N(0,\sigma^2)$.

$$\tilde Y\mid D\sim\mathcal N(\mu_1,\ \tau_1^2+\sigma^2).$$

::: reveal
The four readings give

$$\theta\mid D\sim\mathcal N(21.92,1.44),\qquad
\tilde Y\mid D\sim\mathcal N(21.92,10.44).$$
:::

::: keypoint
The two distributions have the same centre and different variances.
==Knowledge of the temperature does not remove the noise of the thermometer.==
:::

::: note
Source alignment: original Lecture 2 PDF 43–44.
:::

### Experiment 7 — compare the mean and the next reading
::: widget bayes-predictive {"mode":"normal"}
**Predict:** Which curve keeps a floor of noise?
**Try:** Increase the readings from 1 to 100.
**Explain:** The posterior variance shrinks, and the predictive variance stays 9 plus the posterior variance.
The noise SD is fixed at 3 and the prior SD at 2.
:::

::: note
Source alignment: original Lecture 2 PDF 43–44.
:::

### More than two outcomes — the Dirichlet update
{sub: the categorical model}

Each service request is a **delivery**, a **pickup** or a **return**.\
The probabilities form a vector $\theta$ with non-negative entries that add to 1.

$$\theta\sim\mathrm{Dirichlet}(\alpha_1,\alpha_2,\alpha_3),\qquad
(Y_1,Y_2,Y_3)\mid\theta\sim\mathrm{Multinomial}(n,\theta).$$

::: reveal
Each observation adds one count to the exponent of its category:

$$\theta\mid D\sim\mathrm{Dirichlet}(\alpha_1+Y_1,\alpha_2+Y_2,\alpha_3+Y_3).$$
:::

::: keypoint
==The Dirichlet update is the Beta update with more categories.==
Two categories reduce the Dirichlet to a Beta for the first probability.
:::

::: note
Source alignment: original Lecture 2 PDF 45–46.
:::

### An unseen category need not get zero probability
The prior is $\mathrm{Dirichlet}(1,1,1)$, and ten requests give **6 deliveries, 4 pickups and 0 returns**.

::: table
| Category | Count | MLE | Posterior parameter | Next-request probability |
|---|---|---|---|---|
| Delivery | 6 | $6/10$ | $1+6=7$ | $7/13$ |
| Pickup | 4 | $4/10$ | $1+4=5$ | $5/13$ |
| Return | 0 | $0/10$ | $1+0=1$ | $1/13$ |
:::

::: reveal
The posterior is $\mathrm{Dirichlet}(7,5,1)$, and the predictive probabilities add to 1.\
The prior gives an unseen but possible category some support.
:::

::: keypoint
This update can estimate the rows of a transition matrix. ==Ten observations without a return do not prove returns are impossible.==
:::

::: note
Source alignment: original Lecture 2 PDF 46–47. A future batch of m requests follows the Dirichlet–Multinomial: P(K₁=k₁,…,K_c=k_c | D) = m!/∏k_j! · Γ(A')/Γ(A'+m) · ∏ Γ(α'_j+k_j)/Γ(α'_j), with α'_j = α_j + y_j and A' = Σα'_j. The original α_j give the prior predictive. This was an appendix slide before the 2026-12-08 pass.
:::

### Experiment 8 — observe a previously unseen category
::: widget ch02-experiments {"mode":"categories"}
**Predict:** Is a return impossible after zero observed returns?
**Try:** Add a return, change the prior strength, then clear the data.
**Explain:** Each posterior parameter is a prior pseudo-count plus an observed count.
The parameters divided by their sum predict one request.
:::

::: note
Source alignment: original Lecture 2 PDF 46–47.
:::

### Check — the variance of a new measurement
{q: 3}

::: quiz The noise variance $\sigma^2$ is known, and the posterior variance of the mean is $\tau_1^2$.<br>What is the variance of the next Normal observation?
- Only $\tau_1^2$, because the posterior contains everything
- Only $\sigma^2$, because the parameter has been estimated
- Zero once enough observations have arrived
- =$\tau_1^2+\sigma^2$, because both sources contribute
The unknown mean and the independent noise both vary in the prediction. More data narrows the mean but does not remove the observation noise. Regression uses exactly this idea.
:::

::: note
Source alignment: original Lecture 2 PDF 43–47.
:::

## 4 · Bayesian regression and regularisation
{short: 04 · REGRESSION}

The section learns regression weights in four ways.

### A housing price — task, model and algorithm
::: figure housing-model-flow | 1080
The figure goes from the task to a model and then to an algorithm.
The two house prices are illustrative, not an empirical dataset.
:::

::: keypoint
We now learn a vector of weights.
==The Bayesian logic is the same as for a coin, a rate or a mean.==
:::

::: note
Source alignment: original Lecture 2 PDF 49–51.
:::

### Regression — one model seen four ways
We keep $y_i=x_i^\top w+\epsilon_i$ throughout.

::: flow
- **1 · Optimisation** | minimise squared residuals → normal equation
- **2 · MLE** | Gaussian noise → the same least-squares fit
- !**3 · Full Bayes and MAP** | prior + likelihood → posterior, peak = MAP
- **4 · Regularisation** | shrink weights → ridge or lasso, read as priors
:::

::: keypoint
==One regression model gives four descriptions of learning.==
The section connects their objectives instead of introducing unrelated methods.
:::

::: note
Source alignment: original Lecture 2 PDF 52.
:::

### A line in matrix form
A constant feature 1 carries the intercept.\
The illustrative data $(x,y)=(0,1),(1,2),(2,2)$ give

$$X=\begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix},\qquad
w=\begin{pmatrix}w_0\\w_1\end{pmatrix},\qquad
y=\begin{pmatrix}1\\2\\2\end{pmatrix},\qquad
Xw=\begin{pmatrix}w_0\\w_0+w_1\\w_0+2w_1\end{pmatrix}.$$

::: reveal
::: keypoint
Each row is one observation, and each column is one feature.
==The residual vector is $y-Xw$.==
:::
:::

::: small
In general $X\in\mathbb R^{n\times d}$, $w\in\mathbb R^d$ and $y\in\mathbb R^n$, where $d$ includes the intercept.
The derivation keeps this orientation throughout.
:::

::: note
Source alignment: original Lecture 2 PDF 53–54.
:::

### Least squares — Lecture 1's optimality condition
Least squares chooses the weights that minimise the squared residuals:

$$J(w)=\frac12\lVert y-Xw\rVert^2,\qquad \nabla J(w)=X^\top(Xw-y).$$

::: reveal
The Hessian $X^\top X\succeq0$ makes $J$ convex, so the zero gradient characterises the minimiser:

$$\hat w\text{ minimises }J\quad\Longleftrightarrow\quad X^\top X\hat w=X^\top y.$$
:::

::: keypoint
This condition is the **normal equation**.
It is exact because the problem is convex, differentiable and unconstrained.
:::

::: small
The minimiser is unique and equals $(X^\top X)^{-1}X^\top y$ only when $X$ has full column rank.
QR or SVD methods solve the system without an explicit inverse.
:::

::: note
Source alignment: original Lecture 2 PDF 55–56.
:::

### The three-point regression by hand
The three observations give

$$X^\top X=\begin{pmatrix}3&3\\3&5\end{pmatrix},\qquad X^\top y=\begin{pmatrix}5\\6\end{pmatrix}.$$

::: reveal
The normal equation gives $3w_0+3w_1=5$ and $3w_0+5w_1=6$.\
Subtraction gives $w_1=1/2$, and then $w_0=7/6$.
:::

::: reveal
$$\hat y=\begin{pmatrix}7/6\\5/3\\13/6\end{pmatrix},\qquad
y-\hat y=\begin{pmatrix}-1/6\\1/3\\-1/6\end{pmatrix},\qquad
\lVert y-\hat y\rVert^2=1/6.$$
:::

::: keypoint
A best-fitting line need not pass through every point.
==It balances the residuals to minimise their squared total.==
:::

::: note
Source alignment: original Lecture 2 PDF 55–56.
:::

### Gaussian noise — the MLE equals least squares
The noise $\epsilon_i\sim\mathcal N(0,\sigma^2)$ is independent, with known $\sigma^2>0$:

$$p(y\mid X,w)=\prod_{i=1}^n\frac{1}{\sqrt{2\pi\sigma^2}}
\exp\!\left[-\frac{(y_i-x_i^\top w)^2}{2\sigma^2}\right].$$

::: reveal
The negative log is

$$-\log p(y\mid X,w)=\underbrace{\frac n2\log(2\pi\sigma^2)}_{\text{constant in }w}
+\frac{1}{2\sigma^2}\lVert y-Xw\rVert^2.$$
:::

::: keypoint
==Maximising this likelihood at fixed $\sigma^2$ is minimising the squared error.==
Least squares needs no Gaussian noise, but this interpretation does.
:::

::: note
Source alignment: original Lecture 2 PDF 57–58.
:::

### Experiment 9 — move the line and watch its residuals
::: widget ch02-experiments {"mode":"residuals"}
**Predict:** Does a zero residual at one point minimise the total error?
**Try:** Adjust the intercept and the slope, then select Fit least squares.
**Explain:** The same minimiser gives SSE = 1/6 and maximises the displayed Gaussian likelihood.
:::

::: note
Source alignment: original Lecture 2 PDF 53–58.
:::

### From MLE to Bayesian regression
::: cols c2
::: col MLE: choose one weight vector
$$\hat w_{\rm ML}=\argmax_w p(y\mid X,w).$$

MLE keeps the one weight vector with the largest likelihood.
:::
::: col.accent Bayesian: update a distribution
$$p(w\mid X,y)\propto p(y\mid X,w)p(w).$$

MAP is the densest point of the posterior.\
Full Bayes also keeps the spread and the correlations.
:::
:::

::: keypoint
==The prior acts on the weights, as the Beta prior acted on the coin bias.==
A Gaussian prior makes the update analytically tractable.
:::

::: note
Source alignment: original Lecture 2 PDF 59–61.
:::

### Bayesian regression — complete the square with a matrix
{math: compact}

The prior is $w\sim\mathcal N(0,\tau^2I)$, and the factors are the scalar ones with $w$ for $\theta$:

$$\log p(w\mid X,y)=-\frac{1}{2\sigma^2}(y-Xw)^\top(y-Xw)-\frac{1}{2\tau^2}w^\top w+C.$$

The expansion $(y-Xw)^\top(y-Xw)=y^\top y-2w^\top X^\top y+w^\top X^\top Xw$ gathers into two powers of $w$:

$$-\frac12\Big[\,w^\top\underbrace{\Big(\tfrac{X^\top X}{\sigma^2}+\tfrac{I}{\tau^2}\Big)}_{A}w\;-\;2\,w^\top\underbrace{\tfrac{X^\top y}{\sigma^2}}_{b}\Big]$$

::: reveal
$A$ is symmetric, so the scalar identity carries over:

$$w^\top Aw-2w^\top b=(w-A^{-1}b)^\top A\,(w-A^{-1}b)-b^\top A^{-1}b.$$

The leftover has no $w$, so the result is a Gaussian with ==precision $A$ and mean $A^{-1}b$.==
:::

::: keypoint
The scalar $A=\tfrac n{\sigma^2}+\tfrac1{\tau_0^2}$ becomes the matrix $A=\tfrac{X^\top X}{\sigma^2}+\tfrac I{\tau^2}$.
==Precision still adds, and the mean is still weighted by precision.==
:::

::: note
Source alignment: original Lecture 2 PDF 60–61. The derivation is the scalar one line for line, with a matrix where the number was; the mean B/A becomes A⁻¹b. It sits in the body because the formula cannot be remembered without seeing where the two terms of A come from.
:::

### Full Bayes keeps the distribution over weights
Independent noise $\epsilon_i\sim\mathcal N(0,\sigma^2)$ and the prior $w\sim\mathcal N(0,\tau^2I)$ give a Gaussian posterior:

$$w\mid X,y\sim\mathcal N(\mu_w,\Sigma_w).$$

::: cols c2
::: col The centre
$$\mu_w=\Sigma_w\frac{X^\top y}{\sigma^2}.$$

$\mu_w$ is both the posterior mean and the MAP estimate.\
The ridge slides below return to it.
:::
::: col.accent The uncertainty
$$\Sigma_w^{-1}=\frac{X^\top X}{\sigma^2}+\frac{I}{\tau^2}.$$

The data precision and the prior precision add.\
A large posterior variance marks a direction of the weights that remains uncertain.
:::
:::

::: small
The previous slide gives $\Sigma_w=A^{-1}$ and $\mu_w=A^{-1}b$.
Positive $\sigma^2$ and $\tau^2$ make $A$ invertible even when $X$ has fewer rows than columns.
:::

::: note
Source alignment: original Lecture 2 PDF 60–61. Three remarks from the former appendix, for questions. X^T X alone is singular whenever X has fewer rows than columns; I/τ² makes A positive definite, so a Bayesian fit is defined where least squares is not, because the prior supplies the missing rank. A Gaussian's mean, mode and median coincide, so μ_w is both the posterior mean and the MAP estimate; a skewed posterior loses this. Σ_w is what a point estimate throws away, and its large directions are where a prediction should hedge.
:::

### Bayesian regression — one posterior in two spaces
::: figure regression-posterior-grid | 950
Blue marks the MLE, green the posterior and × the true weights, for n = 2, 10 and 100.
:::

::: keypoint
The top row shows plausible lines, and the bottom row shows plausible weights.
==More data narrows both views of the same posterior.==
:::

::: note
Source alignment: original Lecture 2 PDF 62. The three columns use nested simulated datasets. Corresponding axes use common scales.
:::

### Experiment 10 — change data, watch the posterior over a line
::: widget bayes-regression
**Predict:** Which fit is most unstable with two cases?
**Try:** Compare 2, 10 and 100 nested cases, then draw new data.
**Explain:** The left panel shows sampled lines, and the right panel shows the same uncertainty in the weights.
:::

::: note
Source alignment: original Lecture 2 PDF 59–62.
:::

### Regression prediction — a line and a noisy observation
The fitted mean at a new feature vector $x_*$ is $f_*=x_*^\top w$.\
The posterior $w\mid D\sim\mathcal N(\mu_w,\Sigma_w)$ gives

$$f_*\mid D\sim\mathcal N\!\left(x_*^\top\mu_w,\ x_*^\top\Sigma_w x_*\right).$$

::: reveal
An individual response also includes noise, $\tilde Y_*=f_*+\epsilon_*$:

$$\tilde Y_*\mid D\sim\mathcal N\!\left(x_*^\top\mu_w,
\underbrace{x_*^\top\Sigma_w x_*}_{\text{parameter uncertainty}}+\underbrace{\sigma^2}_{\text{observation noise}}\right).$$
:::

::: keypoint
Posterior lines show the uncertainty of the mean function.
==A prediction of an observation adds the noise.==
:::

::: note
Source alignment: original Lecture 2 PDF 62. Both statements depend on the linear model being appropriate.
:::

### A hard predictive integral — simulate it in two stages
Each draw $s=1,\dots,M$ has two stages and a summary:

::: flow
- **1 · Draw a parameter** | $\theta^{(s)}\sim p(\theta\mid D)$
- !**2 · Draw an observation** | $\tilde y^{(s)}\sim p(\tilde y\mid\theta^{(s)})$
- **3 · Summarise** | histogram, quantiles, event probabilities
:::

::: reveal
Regression draws $w^{(s)}$ from its Gaussian posterior, then draws noise and sets $\tilde y_*^{(s)}=x_*^\top w^{(s)}+\epsilon_*^{(s)}$.
:::

::: small
Conjugate examples allow direct sampling.
Other models need MCMC or an approximation, and its accuracy must be checked.
The [Stan posterior prediction guide](https://mc-stan.org/docs/stan-users-guide/posterior-prediction.html) uses the same two stages.
:::

::: note
Source alignment: original Lecture 2 PDF 62.
:::

### Regularisation — the goal is to predict new observations
The original goal is to predict **new observations**, not only to fit the training cases.

::: cols c2
::: col A flexible fit
Extra features can lower the training error.\
Few or correlated data make the weights vary with the sample.
:::
::: col.accent A controlled fit
A penalty on large weights can reduce this sensitivity.\
The fit accepts some bias for possibly better predictions.
:::
:::

$$\hat w_{\rm ridge}=\argmin_w\{\|y-Xw\|^2+\lambda_2\|w\|^2\}.$$

::: keypoint
==Independent validation data decides the trade-off.==
Neither more flexibility nor more shrinkage is automatically better.
:::

::: note
Source alignment: original Lecture 2 PDF 63–65.
:::

### Ridge — shrinkage stabilises the weights and adds bias
Ridge changes the normal equation to

$$\big(X^\top X+\lambda_2 I\big)\hat w=X^\top y.$$

::: cols c2
::: col Small or correlated datasets
Several weight vectors may fit almost equally well.\
Small data changes can then move the weights far.

The term $\lambda_2I$ with $\lambda_2>0$ makes the system positive definite and stabilises these directions.
:::
::: col.accent The tradeoff
Shrinkage adds bias and may lower variance.\
It does not guarantee a better test score.

Prior knowledge and validation choose the strength.\
The scaling of the features matters.
:::
:::

::: small
The Gaussian-posterior example gives all weights a prior.
The next experiment leaves the intercept unpenalised, as applications often do.
:::

::: note
Source alignment: original Lecture 2 PDF 64–65.
:::

### Experiment 11 — compare training fit with validation error
::: widget ch02-experiments {"mode":"regularisation"}
**Predict:** Must the best training fit predict best?
**Try:** Sweep the penalty weight λ on one fixed dataset, then change its size or draw new training data.
**Explain:** Polynomial features keep the model linear in its weights.
The validation data stays separate and fixed.
:::

::: note
Source alignment: original Lecture 2 PDF 63–66.
:::

### A Gaussian prior gives ridge
The prior is $w\sim\mathcal N(0,\tau^2I)$ with known $\tau^2>0$.\
The negative log posterior is

$$-\log p(w\mid X,y)=\frac{1}{2\sigma^2}\lVert y-Xw\rVert^2
+\frac{1}{2\tau^2}\lVert w\rVert^2+\text{constant}.$$

::: reveal
Multiplication by $2\sigma^2$ does not change the minimiser:

$$\hat w_{\rm MAP}=\argmin_w\left\{\lVert y-Xw\rVert^2+\lambda_2\lVert w\rVert^2\right\},\qquad
\hl{\lambda_2=\sigma^2/\tau^2.}$$
:::

::: keypoint
A smaller prior variance penalises large weights more strongly.
==The regulariser is the **negative log prior**, scaled by the noise.==
:::

::: note
Source alignment: original Lecture 2 PDF 67–68.
:::

### Lasso — a different prior changes the penalty
Independent Laplace priors with scale $b_L>0$ have the density

$$p(w)=\prod_j\frac{1}{2b_L}e^{-|w_j|/b_L}.$$

::: reveal
The same Gaussian likelihood gives

$$\hat w_{\rm MAP}=\argmin_w\left\{\lVert y-Xw\rVert^2+\lambda_1\lVert w\rVert_1\right\},\qquad
\lambda_1=\frac{2\sigma^2}{b_L}.$$
:::

::: keypoint
The absolute-value penalty has a corner at zero, so some **MAP coefficients** can be exactly zero.
A continuous Laplace prior has **no probability mass at the single point zero**.
:::

::: note
Source alignment: original Lecture 2 PDF 66, 69.
:::

### Lasso — the corner at zero gives exact zeros
The objective in one coordinate is, up to a constant,

$$q(w_j)=a_jw_j^2-2r_jw_j+\lambda_1|w_j|,\qquad a_j>0.$$

Here $a_j=\lVert x_{\cdot j}\rVert^2$, and $r_j=x_{\cdot j}^\top\big(y-\sum_{k\ne j}x_{\cdot k}w_k\big)$ correlates column $j$ with the partial residual.

::: reveal
The subgradient of $|w_j|$ at zero is $[-1,1]$, so zero is optimal when

$$0\in-2r_j+\lambda_1[-1,1]\quad\Longleftrightarrow\quad |r_j|\le\lambda_1/2.$$
:::

::: reveal
A larger $|r_j|$ gives the soft-thresholded value

$$w_j=\frac{\operatorname{sign}(r_j)}{a_j}\max(|r_j|-\lambda_1/2,0).$$
:::

::: small
The exact zero is a property of MAP optimisation.
The continuous posterior has no atom at zero, so its samples are not exactly sparse.
:::

::: note
Moved from the appendix in the 2026-12-08 pass. The derivation shows the corner of the previous slide at work: a whole interval of residual correlations r_j maps to exactly zero.
:::

### Experiment 12 — see why ridge shrinks and lasso can select
::: widget ridge-lasso-prior
**Predict:** Which constraint has corners on the axes?
**Try:** Change λ and switch between ridge and lasso.
**Explain:** The contact point is the fitted weight vector.
The priors are scaled to peak height 1, and the noise variance is 1.
:::

::: note
Source alignment: original Lecture 2 PDF 65–69.
:::

### Check — the prior behind ridge
{q: 4}

::: quiz The noise is Gaussian.<br>Which prior gives MAP the ridge objective $\lVert y-Xw\rVert^2+\lambda_2\lVert w\rVert^2$?
- A Laplace prior, because ridge selects exact zeros
- A uniform prior over all of $\mathbb R^d$
- =A zero-mean Gaussian prior with variance $\tau^2=\sigma^2/\lambda_2$
- No prior can produce a regularisation term
The negative log turns the Gaussian likelihood into squared residuals and the Gaussian prior into a squared-weight penalty. This unaveraged objective has $\lambda_2=\sigma^2/\tau^2$. A data loss averaged over $n$ changes the convention for the coefficient.
:::

::: note
Source alignment: original Lecture 2 PDF 67–69.
:::

### Four calculations this lecture taught
::: table
| Task | Calculation | Example |
|---|---|---|
| Update a belief | posterior $\propto$ prior $\times$ likelihood | Beta(2,2) + HHT → Beta(4,3) |
| Choose a point | MLE, MAP or a loss-based posterior summary | Gaussian prior + Gaussian noise → ridge |
| Predict data | average the sampling model over the posterior | uncertain Poisson rate → Negative Binomial |
| Check the model | simulate, compare and revise | replicated counts or regression residuals |
:::

::: reveal
::: keypoint
Lecture 3 asks how to represent many interacting variables.
==Conditional independence makes a large probabilistic model manageable.==
:::
:::

::: note
Source alignment: original Lecture 2 PDF 70.
:::

### Notation — the symbols of this lecture
{sub: and where they differ from Lecture 1}
::: table center
| Symbol | Meaning | Symbol | Meaning |
|---|---|---|---|
| $\theta$; $D$, $n$ | the unknown parameter; the data, its size | $p(\theta)$, $p(\theta\mid D)$, $L$, $\ell$ | prior, posterior, likelihood, its log |
| $Y_i$, $S$; $H$, $T$ | one toss, 1 for a head; heads in $n$; head, tail | $\hat\theta_{\rm ML}$; $\theta^{(s)}$, $M$ | the MLE; posterior draw $s$ of $M$ |
| $\alpha,\beta$; $\alpha',\beta'$ | Beta prior; Beta posterior | $\mu$, $\nu$; $B(\alpha,\beta)$, $\Gamma$ | prior mean, strength; normaliser, gamma function |
| $m$, $K$; $\tilde y$, $\tilde Y$ | future tosses, their heads; a future observation | $F$; $C(D)$; $\alpha_k$, $Y_k$ | CDF; interval; Dirichlet prior, counts |
| $\lambda$, $t_i$, $y_i$; $a$, $b$ | Poisson rate, exposure, count; Gamma shape, rate | $\mu_0,\tau_0^2$; $\mu_1,\tau_1^2$ | Normal prior; Normal posterior |
| $\sigma^2$, $\epsilon$; $\kappa$ | noise variance, noise; data weight | $A$, $B$; $A$, $b$ | precision, data term; their matrix forms |
| $x_i$, $X$, $y$, $d$ | features, design matrix, targets, feature count | $w$, $w_0$, $w_j$; $J(w)$ | weights, intercept, one weight; squared error |
| $\tau^2$; $\mu_w$, $\Sigma_w$ | weight prior variance; posterior mean, covariance | $\lambda_2$, $\lambda_1$, $b_L$; $a_j$, $r_j$, $q$ | ridge, lasso, Laplace scale; lasso coordinate |
:::

::: note
Where this lecture differs from Lecture 1: there, x was the decision and the coefficients were given; here x_i is a feature vector, the weights w are the unknown, and θ is a random variable with a distribution. Clashes to say aloud: λ is the Poisson rate in the count section and the penalty weight in the regression section, written λ₂ or λ₁ on the slides and plain λ in Experiments 11 and 12; K counts future heads, so the temperature thread's data weight is κ; b is the Gamma rate, the regression's data vector and, as b_L, the Laplace scale; B is the Beta normaliser B(α, β) and the scalar data term in the completed square; A is a scalar precision and then a matrix; the Beta-Binomial derivation writes y for K; the Normal slides write p(θ | y) and the update slides p(θ | D); τ² is the regression prior variance and τ₀² the Normal-mean prior variance; M is the number of posterior draws. The ridge-lasso widget labels its axes w₁, w₂, while the regression slides call the intercept w₀.
:::

### Reading guide — one Bayesian calculation, several observation models
{sub: one main idea to explain, one comparison, one application}

| Role | Read or revisit | Question to answer |
|---|---|---|
| **Core** | [Murphy, *Probabilistic Machine Learning: An Introduction* (2022): probability, Bayesian statistics and linear regression sections](https://probml.github.io/pml-book/book1.html) | What distribution is specified, updated, and used for prediction? |
| **Compare** | MLE, MAP and full Bayes on the same coin or regression data | Which answer is a point estimate, and which carries uncertainty? |
| **Apply** | The original Pokémon district counts and housing-price example | How does the observation model affect the estimate and prediction? |

::: keypoint
The book serves as a reference, not as an assignment.
==Each example starts with the likelihood, the prior, the posterior and the predictive target.==
:::

::: note
Moved from the dissolved appendix in the 2026-12-08 pass.
:::

### Questions?
{layout: standout}

Can you explain which uncertainty is over a parameter, which is over an observation, and where each appears in the calculation?

::: note
Source alignment: original Lecture 2 PDF 70.
:::
