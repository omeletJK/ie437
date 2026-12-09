---
ch: 6
title: Data-Driven Design Optimization — Generative-Based
subtitle: Learn where good designs live, then search, refit, condition or steer
tagline: "Offline, part 2 of 2: a generator decides where to look, and a performance model decides what to trust"
blurb: >-
  A surrogate says how good a design is, but it does not say what a design looks like or where to look.
  This lecture learns a generative model of plausible designs and lets a performance signal in at four places.
  The signal can move the coordinates of the search, the distribution of the designs, the score the
  generator is asked for, or each step of its sampler. Each place assumes, solves and leaves something different.
course: IE437 · Data-Driven Decision Making and Control
author: Jinkyoo Park
institute: KAIST
cube:
  stages: static
  model: data-driven
  agents: single agent
inherits: a performance model that needs grounds for trust, and the validity problem it leaves (Lecture 5)
handoff: a generator and a performance model used together, a pairing that returns as policy and value (Lecture 7 onward)
questions:
  - What do surrogates leave?
  - How do we model designs?
  - Coordinates or distribution?
  - Condition or sampler?
---

### Data-Driven Design Optimization — Generative-Based
{layout: title}

### Lecture 5 judged designs, and this lecture proposes them
::: table center
|   | Lecture 4 · *Observe* | Lecture 5 · *Trust* | **Lecture 6 · *Generate*** |
|---|---|---|---|
| the question | which experiment to run next | how to judge an unmeasured design | ==which designs to propose== |
| the model | a GP of $f$ | a performance model $\hat f$ | ==a generator of plausible designs==, plus $\hat f$ |
| the decision | query the acquisition's arg-max | return the surrogate's arg-max, carefully | search, refit, condition or steer |
:::

::: keypoint
Lecture 5 **judges** a design with a performance model, trusted with care.
Lecture 6 **proposes** designs with a generator that says where to look.
==A proposal is not a judgement==, so evidence about performance still comes from the data.
:::

### Learning route — four acts in two sessions

This lecture uses Bayes' rule and maximum likelihood from Lecture 2.\
It also uses hidden variables and weights from Lecture 3, and the surrogate from Lecture 5.

| session | act | the question |
|---|---|---|
| **1 · Generators** | Act 1 · what surrogates leave | What does a reliable surrogate still not give a designer? |
| | Act 2 · generative models | How do we learn a model that produces plausible designs? |
| | Act 3 · coordinates and distribution | How can a performance signal move the search (G1) or the generator (G2)? |
| **2 · Steering** | Act 4 · condition and sampler | How can we ask the generator for a score (G3), or steer its sampler (G4)? |

::: keypoint
First we build a generator.
Then we let the performance signal in at ==four places==, G1 to G4.
:::

::: note
The four places, in order: G1 searches the generator's codes; G2 refits the generator; G3 asks it for a score; G4 steers its sampling. Bring: the surrogate, the decision bound and how an optimiser exploits it (Lecture 5); Bayes' rule, the evidence and maximum likelihood (Lecture 2); hidden variables, sampling and weighting (Lecture 3); convexity and gradient-based optimisation (Lecture 1). Session 1: what surrogates leave → two models, two jobs → the ELBO two ways, the VAE, diffusion → G1 → G2 with CbAS worked through. Session 2: G3 (CVAE, MINs, DDOM) → the KL-regularised view → G4 → the four side by side. Keep Lecture 5's three questions apart throughout — performance (is it good?), validity (is it possible?), reliability (can the prediction be trusted?); each method buys one and can spend another. The closing slide returns to them.
:::

## Act 1 — what surrogates still leave
{short: ACT 1, num: Session 1 · Act 1}

**Q1.** What does a reliable surrogate still not give a designer?

### The problem is Lecture 5's, with the valid set written in
**The offline design problem**, used throughout the lecture:

$$\text{find}\quad x^* = \argmax_{x\in\hl{\mathcal X_{\text{valid}}}} f(x) \qquad\text{with only } D = \{(x_i,y_i)\}_{i=1}^N,\quad y_i=f(x_i)+\epsilon_i$$

::: cols
::: col What the algorithm may use
The algorithm may use the fixed dataset and any knowledge stated up front.\
A known constraint can be checked directly.\
**Strict offline** work never calls $f$ to train, choose or tune.
:::
::: col.accent What it may not use
It may not use the hidden scoring oracle.\
Lecture 5's Design-Bench keeps the same rule.\
The widgets draw the true $f$ only to show each failure.
:::
:::

::: note
Source alignment: Part 1 pp. 2–3, repeated as Part 2 pp. 3–4 — the source opens Lecture 6 with Lecture 5's slide; the valid set and the information boundary are made explicit here.
:::

### A reliable surrogate still leaves three problems standing
{q: 1}

::: qstrip
:::

::: cols c3
::: col A huge space
The optimiser still moves one point through every coordinate of $x$.\
A protein of 237 residues has $20^{237}$ sequences.\
Conservatism made each move safer, not the space smaller.
:::
::: col.accent Validity
Most points of the input space are not designs at all.\
==Out of distribution and invalid are different problems==.\
A surrogate scores both.
:::
::: col One answer
The arg-max returns one design.\
A lab wants a batch of different good candidates.
:::
:::

::: keypoint
The source's answer has two parts.
A model learns ==what plausible designs look like==, and a performance signal steers it toward good ones.
:::

::: note
Source alignment: Part 1 p. 4 — the main problem, conservatism limiting expressivity, and three promises of sampling (no optimisation, diverse designs, constraints satisfied implicitly). Invalid means not a molecule, not a folded protein, not an image of a digit; Lecture 5's last slide separated it from out of distribution. The first and third are softened here: several methods below still optimise, and a learned prior encourages validity without guaranteeing it.
:::

### Forward design searches a model, and inverse design samples one
::: widget manifold-search {"mode":"fi"}
Press → three times to see Lecture 5's way, then this lecture's.
:::

::: keypoint
Forward design **searches** a model, and the optimiser hunts its errors.
Inverse design **samples** a model, and the candidates stay where designs live.
==A sampler has no arg-max for errors to win==, until a performance model steers it again.
:::

::: note
What inverse design could repair from Lecture 5. The attacker: there is no arg-max over $x$ for errors to win. Conservatism's cost: it keeps a design **near** the data; a generator keeps it **like** the data — a structure a decoder can extend along the road (G1), where distance alone forbids it. Validity: learned, not checked design by design. One answer: a batch instead. A huge space: a code, or a single requested $y$. What it cannot do on its own: go past the data — here the true best lies beyond the measured stretch. G2–G4 bring a performance signal back to get there, and with it Lecture 5's failure (Act 3's table, last column). Numbers: the ascent ends at the corner $(-3,-2)$ with $\hat f=4.97$, not a design. The samples come from a kernel density of the data (G4's sampler with $s=0$): 26 of 150 are predicted $\ge 1.1$, all valid, predicted $1.23$, true $1.26$; the data's best is $1.38$, the true best $2.40$ at $t=1.8$.
:::

### One $y$ has many $x$, and their average can be invalid
::: widget forward-inverse {"seed":7}
The forward map, read backwards from $y$ to $x$, is ==a curve in two pieces==, not a function.
Its midpoint, the red mark in the valley, is what a least-squares inverse returns.
:::

::: keypoint
A **stochastic** inverse keeps every answer: $x=f^{-1}_\theta(y,z)$, with $z\sim p(z)$ choosing among them.
That inverse is a generative model.
:::

::: note
The same point in one line: for $y=x^2$ and $y=4$, the two answers are $\pm2$; their average $0$ scores $0$. The widget's numbers: every point of the curve is worth $2.00$, their midpoint $0.81$. Source alignment: Part 2 p. 20 ("make the inverse mapping stochastic … cf. CVAE").
:::

### A performance model and a generator do two different jobs
::: cols
::: col The performance model · *Lecture 5*
It answers *how good is this candidate?*\
It is trained on pairs $(x,y)$.\
It is wrong off the data, and whatever searches it exploits that.
:::
::: col.accent The generator · *this lecture*
It answers *which candidates should we look at?*\
It is trained on designs $x$, sometimes with $y$.\
Alone it samples designs **like the data**, mediocre ones included.
:::
:::

::: keypoint
A generator is not an optimiser, so ==every generative optimiser needs a performance signal==.
The signal can enter at four places, G1 to G4.
:::

::: flow
- **G1 · coordinates** | search a code, then decode
- **G2 · distribution** | refit the generator toward good designs
- **G3 · condition** | ask the generator for a performance
- !**G4 · sampler** | steer the sampling process
:::

### Check — what makes the inverse map hard
{q: 1}

::: quiz Lecture 5 learned $\hat{f}: x \mapsto y$ and searched it.<br>A score-conditioned inverse model learns the other direction.<br>What makes that harder than it sounds?
- =The map is many-to-one, so the inverse is a *distribution* over the designs that reach the target
- The inverse is more expensive to evaluate
- A neural network cannot represent the inverse
- The training data would have to be collected in reverse
Many different designs can score the same $y$.
A regression of $x$ on $y$ under a squared loss returns the **average** of those designs.
That average is often not a valid design.
The inverse therefore has to be a generative model that samples, not a regressor that predicts.
:::

## Act 2 — a generative model is built from Bayes' rule and optimisation
{short: ACT 2, num: Session 1 · Act 2}

**Q2.** How do we learn a model that produces plausible designs at all?

### A generative model learns to produce designs that resemble the data
{q: 2}

::: qstrip
:::

**The goal of training** is to match $p_\theta(x)$ to the data distribution $p_{\text{data}}(x)$, given only samples $\{x_i\}_{i=1}^N\sim p_{\text{data}}$.

::: widget gen-pictures {"mode":"goal"}
Simple noise goes in, and a network turns it into a design.
Each training step pulls the model's distribution, drawn in green, onto the data's, drawn in blue.
:::

::: keypoint
A draw from the trained $p_\theta$ is a new design that resembles the data.
Its training needs a distance between two distributions and a way to make it small.
:::

::: note
Source alignment: Part 1 p. 6. The source lists six families that do this — VAEs, autoregressive models, normalising flows, energy-based models, GANs and diffusion. Four of them compare as follows. VAE: trained on the ELBO, an explicit latent $\sim\mathcal N(0,I)$, stable, samples can be blurry. GAN: adversarial training of a generator against a discriminator, an implicit latent, sharp samples, unstable, mode collapse. Normalising flow: exact maximum likelihood, an invertible latent of the same dimension, exact density, architectural constraints. Diffusion: denoising score matching, a fixed noise schedule, high quality, slow sampling. Any of the four can serve as the prior $p(x)$ of a generative design pipeline. This act answers Q2 from Lectures 1–3: Bayes' rule and maximum likelihood (Lecture 2), hidden variables (Lecture 3), optimisation (Lecture 1). This act builds the VAE from Lectures 1–3, then diffusion from the VAE. "Resembles the data" is not "valid": the next slides return to that.
:::

### The KL divergence measures how far one distribution is from another
**The KL divergence**, used to fit every model of this act:

$$D_{\mathrm{KL}}(a\,\|\,b)=\E_{x\sim a}\Big[\log\frac{a(x)}{b(x)}\Big]\;\ge 0,\qquad =0 \text{ only when } a=b.$$

::: widget kl-direction
Press → to spread the model $b$ over both modes of the data $a$.
:::

::: keypoint
A fit must cover the data, because this KL charges ==wherever the data lives and the model does not==.
:::

::: note
A good fit removes that charge. Not met before in this course. Only this direction is needed now: $D_{\mathrm{KL}}(p_{\text{data}}\|p_\theta)$, the next slide's maximum likelihood, and later CbAS's fit. The bar is the integral of $p\log(p/q)$, large only where $p$ lives and $q$ does not (6.43 nats on one mode, under 0.01 on both). KL is not symmetric: averaged over the model instead, it would charge only where the model goes and the data does not — that direction appears once, in Session 2's tilt, and is explained there. The VAE's code term $D_{\mathrm{KL}}(q_\phi(z\mid x)\|p(z))$ is that second direction applied to codes; on the VAE slides it only needs to be a nonnegative penalty.
:::

### Minimising the KL from the data is Lecture 2's maximum likelihood
**The KL from the data to the model**, with the log of the ratio split into two logs:

$$D_{\mathrm{KL}}\big(p_{\text{data}}\,\|\,p_\theta\big) \;=\; \underbrace{\E_{p_{\text{data}}}\big[\log p_{\text{data}}(x)\big]}_{\text{no }\theta\text{ in it}} \;-\; \underbrace{\E_{p_{\text{data}}}\big[\log p_\theta(x)\big]}_{\approx\ \frac1N\sum_i\log p_\theta(x_i)}
\qquad\Longrightarrow\qquad
\argmin_\theta D_{\mathrm{KL}} \;=\; \hl{\argmax_\theta \sum_{i=1}^N\log p_\theta(x_i)}$$

::: cols
::: col Lecture 2 · a coin
$\theta$ is one number, the chance of heads.\
Its log-likelihood $S\log\theta+(N-S)\log(1-\theta)$ is a formula.\
The derivative is zero at $\hat\theta=S/N$.
:::
::: col.accent This lecture · a design
$\theta$ is the weights of a network that *makes* designs.\
The probability of a design under it ==has no formula==.\
The next two slides say why, and what to do instead.
:::
:::

::: keypoint
A generative model is trained by maximum likelihood.
The only new problem is ==computing $\log p_\theta(x_i)$==.
:::

::: note
The sample average replaces the expectation over $p_{\text{data}}$ — Lecture 3's Monte Carlo. What is learned is where plausible designs concentrate — not a feasibility certificate: a learned density puts low, not zero, probability away from the data, and like Lecture 5's surrogate it is unconstrained where there is no data (the score-matching paragraph in the diffusion slide's note). Known constraints still need a check, or a decoder that enforces them. Source alignment: Part 1 p. 7.
:::

### A latent-variable model draws a few hidden factors, then decodes a design
**The latent-variable model** draws a few hidden factors $z$, then makes the design:

$$p_\theta(x) \;=\; \int \underbrace{p_\theta(x\mid z)}_{\text{decoder: a network}}\;\underbrace{p(z)}_{\mathcal N(0,\,I)}\,dz$$

::: widget gen-pictures {"mode":"latent"}
One draw of all the factors, decoded, is one face, and amber and blue are two draws.
:::

::: keypoint
==A hidden variable makes a complicated distribution simple to write==, as in Lecture 3.
:::

::: note
A design has many coordinates, but a few factors explain its variation; for a design they would be a few shape parameters. The model is a plain prior and a network. Source alignment: Part 1 p. 8 (its sixth axis is left out of the redraw; draw A carries the source's values). The factors are learned, so they need not be interpretable: the labels are the source's illustration. The solid arrow is the generative story; the dashed arrow back is inference — Bayes' rule, next slide.
:::

### Training the decoder needs the codes that made each design
The decoder learns a map from codes to designs.\
Its training needs a code for each design.

::: cols
::: col If each design came with its code
The pairs $(z_i,x_i)$ would train $p_\theta(x\mid z)$ by maximum likelihood.\
This fit is ==ordinary regression==, as in Lecture 2.
:::
::: col.accent Only the designs are observed
The code is a **hidden variable**, as in Lecture 3.\
We must ask of each design ==which codes could have made it==.\
The posterior $p_\theta(z\mid x)$ answers that.
:::
:::

::: flow
- **A design $x_i$** | observed
- !**Which code made it?** | the posterior $p_\theta(z\mid x_i)$
- **Train the decoder** | rebuild $x_i$ from those codes
:::

::: keypoint
A new design needs only the prior and the decoder.
The training needs the posterior, ==the codes that could have made each design==.
:::

::: note
The same need, in the language of the last slide: $\log p_\theta(x)$ averages $p_\theta(x\mid z)$ over every code, but only codes that explain $x$ contribute — the next widget counts how few they are. Lecture 3 filled in hidden variables the same way: infer them from what was observed, then learn. After training, the same posterior (approximated by the encoder) gives each design its coordinates, which G1 searches.
:::

### Bayes' rule gives the posterior, but its evidence is an integral we cannot do
**Bayes' rule** from Lecture 2, with the code $z$ as the unknown:

$$\underbrace{p_\theta(z\mid x)}_{\text{posterior: which code made }x} \;=\; \frac{p_\theta(x\mid z)\,p(z)}{\underbrace{\textstyle\int p_\theta(x\mid z')\,p(z')\,dz'}_{\text{evidence }p_\theta(x)\text{: what training needs}}}$$

::: widget elbo-views {"mode":"prior"}
Press → twice to see the exact posterior of a one-number code under a toy decoder.
:::

::: keypoint
One integral blocks both the evidence for training and the posterior for encoding.
A simple $q_\phi(z\mid x)$, ==tuned as close to the posterior as it can be==, turns inference into optimisation.
:::

::: note
Why the integral is hard here. Lecture 2's coin evidence $\int p(D\mid\theta)\,p(\theta)\,d\theta$ had a closed form, because a Beta prior and a Binomial likelihood fit together (conjugacy). Lecture 3's evidence was a sum over every assignment of the hidden variables — exponential in how many there are. Here $z$ is continuous and $p_\theta(x\mid z)$ is a network: no conjugacy, and no grid fine enough. Drawing codes from the prior is Lecture 3's likelihood weighting with a rare cause: in the toy, about 1 draw in 4 explains $x$ (likelihood above 10% of its peak, $|z|\in(0.96,1.75)$, prior mass 0.256); if ten factors each had to land that well, about 1 in 800 000. "Variational" means choosing the best member of a family of distributions — here Gaussians whose mean and spread a network computes from $x$. Two derivations follow and reach the same objective: one starts from the evidence, the other from the posterior. Source alignment: Part 1 pp. 8–9.
:::

### Training gives $\theta$ the job of generating and $\phi$ the job of reading
{math: compact}

Each trained network does one job, so we train each for its job.

::: cols
::: col $\theta$ · the decoder $p_\theta(x\mid z)$
**Its job** is to decode a code $z\sim\mathcal N(0,I)$ into ==a new design that resembles the data==.\
**Its training** is Lecture 2's maximum likelihood:

$$\max_\theta\ \sum_{i=1}^N\log p_\theta(x_i)$$
:::
::: col.accent $\phi$ · the encoder $q_\phi(z\mid x)$
**Its job** is to return a design's code ==for G1 to search==.\
It also tells $\theta$ which codes made each design during training.\
**Its training** matches the true posterior:

$$\min_\phi\ D_{\mathrm{KL}}\big(q_\phi(z\mid x_i)\,\|\,p_\theta(z\mid x_i)\big)$$
:::
:::

::: keypoint
Both targets need the evidence integral, which we cannot compute.
The next slides build ==one computable objective that serves both==.
We raise it over $\theta$ and $\phi$ together.
:::

::: note
The practical goals come first: $\theta$ is what generates — a prior code through the decoder is a new design; $\phi$ is what reads a design — a design through the encoder is its code. Each goal is an optimisation target. $\theta$'s target, $\log p_\theta(x_i)$, needs the evidence integral. $\phi$'s target, the true posterior, is the same integral's quotient (Bayes' rule, last slide). The next slides build one computable objective, the ELBO, and show it serves both: raised over $\theta$ it raises a floor under the likelihood; raised over $\phi$ it moves $q$ onto the posterior. Why together: $\phi$'s target $p_\theta(z\mid x)$ changes whenever $\theta$ changes, so the encoder must keep up. One could alternate the two — as EM does when the posterior is exact — but the VAE takes one gradient step on both per batch, with one encoder shared by every design.
:::

### Jensen — the log of an average is at least the average of the logs
::: widget elbo-views {"mode":"jensen"}
Press → for the chord, the one fact about the log that view 1 needs.
:::

**Jensen's inequality**, the one step view 1 needs:

$$\underbrace{\log \E[w]}_{\text{log of the average}} \;\ge\; \underbrace{\E[\log w]}_{\text{average of the logs}} \qquad \text{for any positive random } w\text{, because the log is concave}$$

::: keypoint
It turns ==the log of an integral== into ==an average of logs==, which sampling can estimate.
:::

::: note
Lecture 1 read a bound off a convex function's tangent; a concave function's chord gives this one. New in this course: view 1 needs it. Equality holds only when $w$ is constant. Two points with weight $\tfrac12$ each are the picture exactly; an expectation is the same chord argument with many points. Numbers: $w_1=0.3$, $w_2=2.5$, $\log 1.4=0.336\ge\tfrac12(\log0.3+\log2.5)=-0.144$.
:::

### The evidence is exactly an average over $q$ — four identities
{math: compact}

**The evidence integral, rewritten**, one identity per line:

$$\begin{aligned}
p_\theta(x) &= \int p_\theta(x,z)\,dz && \text{sum rule over codes, with the joint } p_\theta(x,z)=p_\theta(x\mid z)\,p(z)\\
&\step{1}{= \int \frac{q_\phi(z\mid x)}{q_\phi(z\mid x)}\;p_\theta(x,z)\,dz} && \step{1}{\text{multiply by } q/q=1 \text{ (needs } q_\phi>0 \text{ wherever } p_\theta(x,z)>0)}\\
&\step{2}{= \int q_\phi(z\mid x)\,\Big[\frac{p_\theta(x,z)}{q_\phi(z\mid x)}\Big]\,dz} && \step{2}{\text{regroup: a density } q \text{ times a function of } z}\\
&\step{3}{= \E_{z\sim q_\phi}\Big[\frac{p_\theta(x,z)}{q_\phi(z\mid x)}\Big]} && \step{3}{\textstyle\int q(z)\,h(z)\,dz \text{ is the average of } h \text{ under } q}
\end{aligned}$$

::: reveal
::: keypoint
The log of both sides is $\log p_\theta(x)=\log\E_{z\sim q_\phi}\big[p_\theta(x,z)/q_\phi(z\mid x)\big]$, ==with nothing approximated yet==.
Draws of $z$ from $q$ estimate an average, and nothing estimated the bare integral.
:::
:::

::: note
Line 1 is Lecture 1's sum rule over the hidden code. Line 2 is legal for any density $q$ that is positive wherever $p_\theta(x,z)$ is — otherwise we would divide by zero where it matters. Line 3 only moves brackets. Line 4 is the definition of an expectation, $\E_{z\sim q}[g(z)]=\int q(z)g(z)\,dz$, read backwards. Any such $q$ works; the next slides choose it well — the encoder $q_\phi(z\mid x)$.
:::

### ELBO, view 1 — Jensen puts a floor under the evidence
{math: compact}

**The previous slide's result**, the evidence as an exact average over $q$:

$$\underbrace{\log p_\theta(x)}_{\text{the evidence}} \;=\; \underbrace{\log \int p_\theta(x,z)\,dz}_{\text{an integral we cannot do}} \;=\; \underbrace{\log \E_{z\sim q_\phi}\Big[\frac{p_\theta(x,z)}{q_\phi(z\mid x)}\Big]}_{\text{the same, as an average over }q}$$

::: reveal
**Jensen's inequality**, with $w=p_\theta(x,z)/q_\phi(z\mid x)$, moves the log inside the average:

$$\ge\; \E_{z\sim q_\phi}\Big[\log\frac{p_\theta(x,z)}{q_\phi(z\mid x)}\Big] \;=:\; \hl{\mathrm{ELBO}(\theta,\phi;x)}$$
:::

::: reveal
**The split $p_\theta(x,z)=p_\theta(x\mid z)\,p(z)$** gives two terms, each estimated by drawing $z$ from $q$:

$$\mathrm{ELBO} \;=\; \underbrace{\E_{q_\phi}\big[\log p_\theta(x\mid z)\big]}_{\text{reconstruct }x\text{ from its code}} \;-\; \underbrace{D_{\mathrm{KL}}\big(q_\phi(z\mid x)\,\|\,p(z)\big)}_{\text{keep codes near the prior}}$$
:::

::: reveal
::: keypoint
We cannot compute $\log p_\theta(x)$, but we can compute and raise ==a floor under it==, the **E**vidence **L**ower **BO**und.
Lecture 2's maximum likelihood, done through a bound, raises this floor over $\theta$.
:::
:::

::: note
Source alignment: Part 1 p. 9, "Variational Inference (Evidence Perspective)", line for line. The KL term in the last line has a closed form for Gaussians; the reconstruction term is estimated with one draw of $z$ per design.
:::

### ELBO, view 2 — the gap is the distance from $q$ to the true posterior
{math: compact}

**The KL from $q$ to the posterior**, averaged over $q$, charges only where $q$ goes and the posterior does not:

$$D_{\mathrm{KL}}\big(q_\phi(z\mid x)\,\|\,p_\theta(z\mid x)\big) \;=\; \E_{q_\phi}\Big[\log\frac{q_\phi(z\mid x)}{p_\theta(z\mid x)}\Big]$$

::: reveal
**Bayes' rule**, $p_\theta(z\mid x)=p_\theta(x,z)\,/\,p_\theta(x)$, moves the evidence to the top:

$$=\; \E_{q_\phi}\Big[\log\frac{q_\phi(z\mid x)\;\hl{p_\theta(x)}}{p_\theta(x,z)}\Big]$$
:::

::: reveal
**The log of a product** splits into a sum of two logs:

$$=\; \underbrace{\E_{q_\phi}\Big[\log\frac{q_\phi(z\mid x)}{p_\theta(x,z)}\Big]}_{-\,\mathrm{ELBO}\text{: view 1's quantity, sign flipped}} \;+\; \underbrace{\E_{q_\phi}\big[\log p_\theta(x)\big]}_{=\ \log p_\theta(x)\text{: no }z\text{ inside}}$$
:::

::: reveal
::: keypoint
The identity rearranges to $\log p_\theta(x)=\mathrm{ELBO}+D_{\mathrm{KL}}\big(q_\phi\,\|\,p_\theta(z\mid x)\big)$, and the KL is never negative.
The ELBO is a floor again, and the gap is ==exactly how far $q$ is from the true posterior==.
:::
:::

::: note
Source alignment: Part 1 p. 10, "Variational Inference (Optimization Perspective)". The second underbrace: the average of a constant is the constant. The first: view 1 defined the ELBO as $\E_q[\log p_\theta(x,z)/q_\phi(z\mid x)]$, and flipping the fraction flips the sign of the log.
:::

### Moving $q$ trades ELBO against the gap, and the evidence stays fixed
**The identity of view 2**, drawn below:

$$\log p_\theta(x) \;=\; \underbrace{\mathrm{ELBO}(\theta,\phi;x)}_{\text{blue bar}} \;+\; \underbrace{D_{\mathrm{KL}}\big(q_\phi(z\mid x)\,\|\,p_\theta(z\mid x)\big)}_{\text{amber gap}}$$

::: widget elbo-views {"mode":"gap","try":"Drag mean and spread","tryAt":"bar"}
The evidence stays fixed as $q$ moves, and ==whatever the ELBO gains, the gap loses==.
Press → for the best single Gaussian.
:::

::: keypoint
An ELBO raised over $q$ ==moves $q$ onto the posterior==, but one Gaussian on two peaks leaves a gap.
:::

::: note
One Gaussian cannot cover two peaks, so the best one sits on a single peak and a gap remains. The design and the two-peaked posterior are those of two slides ago. Source alignment: Part 1 p. 10's picture of a two-peaked posterior with one Gaussian laid over it. Toy model: $z\sim\mathcal N(0,1)$, $x\mid z\sim\mathcal N(z^2,0.5^2)$, observed $x=2$ — Act 1's "one $y$, many $x$", now with codes. $\log p(x)=-2.17$. With $q$ equal to the prior: ELBO $-6.23$, KL $4.06$. The best Gaussian ($m=1.33$, $s=0.19$): ELBO $-2.88$, KL $0.71$ — close to $\log 2$, because one bump covers one of two equal peaks. That is the KL slide's "stay where $p$ lives" direction: $q$ picks a peak rather than straddling both.
:::

### Both views lead to one objective, maximised over $\theta$ and $\phi$
**The ELBO identity**, read in two directions:

$$\log p_\theta(x) \;=\; \underbrace{\mathrm{ELBO}(\theta,\phi;x)}_{\text{computable}} \;+\; \underbrace{D_{\mathrm{KL}}\big(q_\phi(z\mid x)\,\|\,p_\theta(z\mid x)\big)}_{\text{gap}\;\ge\;0}$$

::: table center
| | View 1 · from the evidence | View 2 · from the posterior |
|---|---|---|
| starts from | $\log p_\theta(x)$, what training needs | $D_{\mathrm{KL}}(q_\phi\,\|\,p_\theta(z\mid x))$, what encoding needs |
| one step | Jensen's inequality | Bayes' rule |
| it shows | the ELBO is a floor under the evidence | the gap is exactly the encoder's error |
| maximise the ELBO over | $\theta$, to raise the floor under the likelihood: ==learning== | $\phi$, to move $q$ onto the posterior: ==inference== |
:::

::: keypoint
One objective, maximised over both $\theta$ and $\phi$, learns the model and infers the codes at once.
==That objective is the VAE's.==
:::

::: note
The source's box (Part 1 p. 9): maximising the evidence = maximising the ELBO with respect to $q$ = minimising $D_{\mathrm{KL}}(q(Z\mid X)\,\|\,p(Z\mid X))$ with respect to $q$. Read the identity left to right for view 1, right to left for view 2. Lecture 2 found posteriors by conjugacy and Lecture 3 by enumeration and sampling; here, for the first time, a posterior is found by optimisation — which is what "variational inference" means.
:::

### VAE — an encoder, a decoder and an objective with two terms
{sub: “Auto-Encoding Variational Bayes” · Kingma & Welling · ICLR 2014, math: compact}

::: paper
- Why it is here | It builds Act 2's ELBO from two networks.
- What it is | It trains one encoder for all designs.
- Why it matters | It joined deep nets to probabilistic inference.
:::

**The VAE objective**, view 1's last line maximised over both networks:

$$\mathcal{L}(\theta,\phi;x) = \underbrace{\E_{q_\phi(z\mid x)}\big[\log p_\theta(x\mid z)\big]}_{\text{\hl{reconstruct the design}}} \;-\; \underbrace{D_{\mathrm{KL}}\big(q_\phi(z\mid x)\,\|\,p(z)\big)}_{\text{\hl{keep codes near the prior}}}$$

::: widget gen-pictures {"mode":"arch"}
:::

::: keypoint
The KL term makes the latent space ==samplable==, a **coordinate system for designs** that G1 searches.
:::

::: note
The formula is view 1's last line, maximised over both networks at once. The figure: the encoder gives a mean and a spread, the code is drawn as $\mu+\sigma\odot\epsilon$, and the decoder rebuilds the design. Each term attaches to one part. To generate, only the decoder is needed. The paper (arXiv December 2013) opened deep generative modelling; Rezende, Mohamed & Wierstra (ICML 2014) reached the same model independently. ICLR's 2024 Test of Time committee credited it with joining deep learning to scalable probabilistic inference. Codes from the prior decode to plausible designs because the KL term keeps the codes near the prior. $p(z)$ is a prior over **codes**, not Lecture 2's prior over parameters: the network's weights are point estimates, and drawing $z$ does not express uncertainty about them. The standard ELBO has weight 1 on the KL; the $\beta$-VAE two slides on changes that weight and is a different objective. One calculation for a single latent coordinate: with $q(z\mid x)=\mathcal N(1,0.5^2)$ and $p(z)=\mathcal N(0,1)$, $\mathrm{KL}=\tfrac12(\mu^2+\sigma^2-1-\log\sigma^2)=\tfrac12(1+0.25-1-\log0.25)\approx0.818$; with an expected reconstruction log-likelihood of $-2$ the ELBO is $-2.818$; one reparameterised draw with $\epsilon=-1$ gives $z=1+0.5(-1)=0.5$. The VAE won ICLR's first Test of Time award in 2024. Source alignment: Part 1 p. 11.
:::

### Reparameterisation makes a random sample differentiable
::: widget gen-pictures {"mode":"reparam"}
The left panel's random draw blocks the gradient, and the right panel makes the noise an input.
:::

**The VAE objective for one design**, to be maximised, with a one-number code:\
The encoder outputs $\mu$ and $\sigma$, $\epsilon\sim\mathcal N(0,1)$, and the decoder outputs $\hat x_\theta$.

$$\mathcal L(x) \;\approx\; \underbrace{-\,\big\|x-\hat x_\theta(\mu+\sigma\epsilon)\big\|^2}_{\text{reconstruction: a squared error}} \;-\; \underbrace{\tfrac12\big(\mu^2+\sigma^2-1-\log\sigma^2\big)}_{\text{KL from }\mathcal N(\mu,\sigma^2)\text{ to }\mathcal N(0,1)}$$

::: keypoint
==The randomness moves into an input $\epsilon$==, so the gradient reaches the encoder and the VAE trains like any network.
:::

::: note
Here $\mu=\mu_\phi(x)$, $\sigma=\sigma_\phi(x)$, and one draw $\epsilon\sim\mathcal N(0,1)$ per design per step; $\hat x_\theta(z)$ is the decoder's output. "$\approx$": the squared error is $\log p_\theta(x\mid z)$ for a Gaussian decoder with its noise scale and constants dropped. With a code of several numbers the KL is summed over them, and training averages $\mathcal L$ over the designs. The source writes the same objective as $\log p_\theta(x_i\mid\mu_\phi(x)+\epsilon\sigma_\phi(x))-D_{\mathrm{KL}}[\mathcal N(\mu_\phi(x_i),\sigma_\phi(x_i))\,\|\,\mathcal N(0,I)]$. "A linear map of a Gaussian is Gaussian" — the probability appendix's Property 2 — is why $\mu+\sigma\epsilon$ has the right distribution. Source alignment: Part 1 p. 12.
:::

### The reconstruction term spreads the codes, and the KL term pulls them back
{math: compact}

::: cols c3
::: col (i) reconstruction alone
$$\max\ \E_{q}\big[\log p_\theta(x\mid z)\big]$$

::: widget gen-pictures {"mode":"terms","k":1}
Each code moves to where its design decodes best.
The codes move ==away from the prior==.
:::
:::
::: col (ii) reconstruction cheats
::: reveal
$$\max\ \E_{q}\big[\log p_\theta(x\mid z)\big],\quad \sigma\to 0$$

::: widget gen-pictures {"mode":"terms","k":2}
A spread of zero makes reconstruction perfect.
==A prior draw then lands between the codes==, where the decoder never trained.
:::
:::
:::
::: col.accent (iii) the KL term added
::: reveal
$$\max\ \E_{q}\big[\log p_\theta(x\mid z)\big]\;\hl{-\;D_{\mathrm{KL}}\big(q\,\|\,p(z)\big)}$$

::: widget gen-pictures {"mode":"terms","k":3}
The KL pulls each code toward zero and keeps it wide.
The codes ==overlap and fill the prior==.
:::
:::
:::
:::

::: keypoint
The VAE arranges the data on a ==compact, smooth latent space that we can sample from==.
:::

::: note
Source alignment: Part 1 p. 13, the three-panel figure: penalising the reconstruction loss makes each distribution describe its input; without regularisation the network can cheat by learning narrow distributions; penalising the KL divergence acts as a regularising force — zero mean, enough variance for a smooth latent space. Panel (ii) has the same objective as (i): it is what (i) does when nothing stops it. The next slide turns the KL weight continuously.
:::

### The KL weight $\beta$ decides whether the codes fill the prior
::: widget latent-beta {"seed":5}
This VAE with a weight $\beta$ on the KL term is exactly solvable.
Each dot is a design's code, each halo its blur, and the ring the prior.
==At $\beta=1$ the codes fill the prior exactly==.
Below 1 they spill outside it, and above 1 the means collapse and the blur widens.
:::

::: note
Spread plus blur sum to exactly $1.000$ at $\beta=1$, $1.565$ at $\beta=0.05$ and $0.930$ at $\beta=20$ (the next slide derives it).
:::

### A KL weight of 1 makes the codes fill the prior exactly
{math: compact}

**The optimal encoder** for a linear-Gaussian decoder $p_\theta(x\mid z)=\mathcal N(Wz+b,\sigma^2 I)$ and a weight $\beta$ on the KL:

$$\mu = (W^\top W + \beta\sigma^2 I)^{-1}W^\top(x-b),\qquad \Sigma = \beta\sigma^2(W^\top W+\beta\sigma^2 I)^{-1}$$

**The codes' total variance** along an eigendirection of $W^\top W$ with eigenvalue $\lambda$, for data drawn from this decoder:

$$\begin{aligned}
\mathrm{Var}(\mu)+\Sigma &= \frac{\lambda^2+\sigma^2 \lambda+\beta\sigma^2 \lambda+\beta^2\sigma^4}{(\lambda+\beta\sigma^2)^2} && \text{the means' spread plus each code's blur}\\
\step{1}{\mathrm{Var}(\mu)+\Sigma-1} &\step{1}{= \frac{\sigma^2 \lambda\,(1-\beta)}{(\lambda+\beta\sigma^2)^2}} && \step{1}{\text{the distance from the prior's variance}}
\end{aligned}$$

::: reveal
::: keypoint
The distance is zero at $\beta=1$, so the standard ELBO makes the codes fill the prior exactly.
Prior draws then land where the codes are.
:::
:::

::: note
Until 2026-12-09 this was the appendix's Backup 1. The ELBO itself is derived twice in Act 2; this slide only explains the previous slide's dial. The data along the direction have variance $\lambda+\sigma^2$, so $\mathrm{Var}(\mu)=\lambda(\lambda+\sigma^2)/(\lambda+\beta\sigma^2)^2$ and $\Sigma=\beta\sigma^2/(\lambda+\beta\sigma^2)$. For $\beta<1$ the codes spread past the prior; for $\beta>1$ they fall short of it.
:::

### Diffusion is a VAE with $T$ stacked codes and a fixed encoder
::: widget gen-pictures {"mode":"ladder"}
Press → twice to see one code, then two stacked codes, then $T$ codes.
Each code is the size of the design, and an encoder that only adds noise makes it.
:::

::: keypoint
Diffusion is trained with the same ELBO as the VAE.
The decoder, ==the denoiser==, is the only part that is learned.
:::

::: note
The source's "key differences with the VAE" (Part 1 p. 18): the latent has the dimension of the data; the encoder is a predefined linear-Gaussian noising step, with nothing to train; $p(x_T)=\mathcal N(0,I)$. With $T$ codes the ELBO is $\E_q[\log p_\theta(x_{0:T})/q(x_{1:T}\mid x_0)]$ — the encoder's parameters $\phi$ have disappeared. The two slides after the next expand it into one KL per step and collapse it to one squared error on the noise. Source alignment: Part 1 pp. 15–18.
:::

### Diffusion learns the added noise, then removes noise step by step
{sub: “Denoising Diffusion Probabilistic Models” · Ho, Jain & Abbeel · NeurIPS 2020}

::: paper
- Why it is here | Most Session 2 methods generate with it.
- What it is | It is a Berkeley paper that trains diffusion by one squared error.
- Why it matters | It matched GANs' image quality and started the diffusion era.
:::

::: widget gen-pictures {"mode":"diffuse"}
Press → for training, then again for generating.
:::

::: keypoint
The training step corrupts a design by a known amount and asks the network ==what noise was added==.
The generating run starts from pure noise and ==removes a little noise at a time==.
:::

::: note
The three tags, in the source's words (Part 1 p. 18, "key differences with the VAE"): the latent has the dimension of the data; the encoder is a predefined linear-Gaussian model with no parameters; $p(x_T)=\mathcal N(0,I)$. The formulas behind the picture. The recipe jumps to any step in one go: $x_t=\sqrt{\bar\alpha_t}\,x_0+\sqrt{1-\bar\alpha_t}\,\epsilon$. Training minimises $L_{\mathrm{simple}}=\E\,\|\epsilon-\epsilon_\theta(x_t,t)\|^2$ — the ELBO with $T$ codes, simplified (the next two slides). Each generating step is $x_{t-1}=\frac{1}{\sqrt{\alpha_t}}\big(x_t-\frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\epsilon_\theta(x_t,t)\big)+\sigma_t z$, with $\alpha_t=1-\beta_t$, $\bar\alpha_t=\prod_{j\le t}\alpha_j$. Denoising steps are steps of the algorithm, not physical time — and each one is a place where the sampler can be steered: Session 2 shows two ways. Source alignment: Part 1 pp. 15–22, 47–63; the picture redraws the forward/reverse chain of Ho, Jain & Abbeel (2020), Fig. 2. Its denoising steps are where G4 steers. Score matching, for the record (the appendix's former Backup 4). Fit $s_\theta(x)\approx\nabla_x\log p(x)$ by the Fisher divergence, computable as $\E_p[\mathrm{tr}(\nabla_x s_\theta)+\tfrac12\|s_\theta\|^2]$ (Hyvärinen, 2005) or in the denoising form (Vincent, 2011). The Fisher divergence weights the error by the data density, so the score is learned badly where data is thin, as Lecture 5's surrogate was; the cure is to train on data perturbed at several noise scales with a noise-conditional $s_\theta(x,i)$ and to sample by annealed Langevin dynamics, $\tilde x_t=\tilde x_{t-1}+\tfrac{\epsilon}{2}\nabla_x\log p(\tilde x_{t-1})+\sqrt\epsilon\,z_t$, for $i=L,\dots,1$. In the continuous limit the perturbation is $dx=f(x,t)dt+g(t)dw$, whose reverse is $dx=[f(x,t)-g^2(t)\nabla_x\log p_t(x)]dt+g(t)d\bar w$; NCSN is the variance-exploding SDE and DDPM the variance-preserving one, $dx=-\tfrac12\beta(t)x\,dt+\sqrt{\beta(t)}\,dw$.
:::

### Diffusion's ELBO is a sum of one KL per denoising step
{math: compact}

**The forward and reverse chains**, the encoder and the decoder of diffusion:

$$q(x_{1:T}\mid x_0)=\prod_{t=1}^T q(x_t\mid x_{t-1}),\qquad p_\theta(x_{0:T}) = p(x_T)\prod_{t=1}^T p_\theta(x_{t-1}\mid x_t)$$

::: reveal
**The negative ELBO**, by view 1's argument with Bayes' rule on each $q(x_t\mid x_{t-1})$, has one term per step:

$$\mathcal{L}(\theta) = \E_q\Big[\underbrace{D_{\mathrm{KL}}\big(q(x_T\mid x_0)\|p(x_T)\big)}_{L_T} + \sum_{t=2}^T\underbrace{D_{\mathrm{KL}}\big(q(x_{t-1}\mid x_t,x_0)\|p_\theta(x_{t-1}\mid x_t)\big)}_{L_{t-1}} - \underbrace{\log p_\theta(x_0\mid x_1)}_{-L_0}\Big]$$
:::

::: reveal
**The Gaussian kernel** $q(x_t\mid x_{t-1})=\mathcal{N}(\sqrt{1-\beta_t}\,x_{t-1},\beta_t I)$, with $\alpha_t=1-\beta_t$ and $\bar\alpha_t=\prod_{s\le t}\alpha_s$, gives both targets in closed form:

$$q(x_t\mid x_0) = \mathcal{N}\big(\sqrt{\bar\alpha_t}\,x_0,\ (1-\bar\alpha_t)I\big),\qquad q(x_{t-1}\mid x_t,x_0)=\mathcal{N}\big(\tilde\mu_t(x_t,x_0),\ \tilde\beta_t I\big)$$
:::

::: reveal
::: keypoint
Every term of the sum compares two Gaussians, so every term has a closed form.
The last code forgets the design as $\bar\alpha_T\to0$ and becomes $\mathcal N(0,I)$.
:::
:::

::: note
Until 2026-12-09 this was the appendix's Backup 2b. Here $\alpha_t=1-\beta_t$ and $\bar\alpha_t=\prod_{i\le t}\alpha_i$. The posterior of one step has mean $\tilde\mu_t=\frac{\sqrt{\bar\alpha_{t-1}}\beta_t}{1-\bar\alpha_t}x_0+\frac{\sqrt{\alpha_t}(1-\bar\alpha_{t-1})}{1-\bar\alpha_t}x_t$ and variance $\tilde\beta_t=\frac{1-\bar\alpha_{t-1}}{1-\bar\alpha_t}\beta_t$. The kernel is chosen so that $q(x_t\mid x_0)$ and $q(x_{t-1}\mid x_t,x_0)$ have closed forms and $q(x_T\mid x_0)$ forgets $x_0$.
:::

### The DDPM objective collapses to one squared error on the noise
{math: compact}

**The reverse step** is $p_\theta(x_{t-1}\mid x_t)=\mathcal N\big(\mu_\theta(x_t,t),\sigma_t^2I\big)$ with a fixed variance $\sigma_t^2$.\
**Each step's term** is then a KL between two Gaussians with fixed variances, a squared distance between their means:

$$L_{t-1} = \E_q\Big[\tfrac{1}{2\sigma_t^2}\big\|\tilde\mu_t(x_t,x_0)-\mu_\theta(x_t,t)\big\|^2\Big] + C$$

::: reveal
**The noise parameterisation** uses $x_t=\sqrt{\bar\alpha_t}x_0+\sqrt{1-\bar\alpha_t}\,\epsilon$, so the target mean is $\tilde\mu_t=\frac{1}{\sqrt{\alpha_t}}\big(x_t-\frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\epsilon\big)$.\
$\mu_\theta$ takes the same form with a predicted noise, which turns the term into an error on the noise:

$$\mu_\theta \;\overset{\text{def}}{=}\; \frac{1}{\sqrt{\alpha_t}}\Big(x_t - \frac{\beta_t}{\sqrt{1-\bar\alpha_t}}\,\epsilon_\theta(x_t,t)\Big) \;\Longrightarrow\; L_{t-1}=\E_{x_0,\epsilon}\Big[\tfrac{\beta_t^2}{2\sigma_t^2\alpha_t(1-\bar\alpha_t)}\big\|\epsilon-\epsilon_\theta(x_t,t)\big\|^2\Big]$$
:::

::: reveal
**The simple loss** drops the weight in front, which the authors found works better:

$$\hl{\mathcal{L}_{\text{simple}} = \E_{t,x_0,\epsilon}\big[\|\epsilon - \epsilon_\theta(\sqrt{\bar\alpha_t}x_0+\sqrt{1-\bar\alpha_t}\epsilon,\ t)\|^2\big]}$$
:::

::: reveal
::: keypoint
The simple loss is a reweighted objective, not the exact bound.
It is the loss the diffusion picture trained with.
:::
:::

::: note
Until 2026-12-09 this was the appendix's Backup 3. One training step in numbers: $x_0=2$, $\bar\alpha_t=0.64$, $\epsilon=1$ give $x_t=0.8(2)+0.6(1)=2.2$; predicting $\hat\epsilon=0.5$ costs $(1-0.5)^2=0.25$ (Ho, Jain & Abbeel, 2020).
:::

### Check — what a larger KL weight does
{q: 2}

::: quiz You raise $\beta$, the weight on the KL term of a $\beta$-VAE.<br>What do you get?
- Sharper reconstructions and a more structured latent space
- Sharper reconstructions at the cost of latent structure
- =A latent space closer to the prior and easier to sample, with blurrier reconstructions
- Nothing changes, because $\beta$ only affects training speed
The KL term pulls the codes toward the prior.
The reconstruction term pulls them apart so that designs stay distinguishable.
A larger $\beta$ favours the first term over the second.
Prior samples then decode to plausible designs, but detail is lost.
Lecture 5's conservatism dial made the same trade between fidelity to the data and freedom to generate.
:::

## Act 3 — a performance signal moves the coordinates or the distribution
{short: ACT 3, num: Session 1 · Act 3}

**Q3.** How can a performance signal move the search's coordinates or the generator's distribution?

### A performance signal can enter a generator at four places
{q: 3}

::: qstrip
:::

::: table center
|   | where the performance signal enters | what changes | in depth | where Lecture 5's failure can re-enter |
|---|---|---|---|---|
| **G1 · coordinates** | the search over codes | search a code $z$, then decode $x=g(z)$ | latent search {p}(2018) | the predictor on codes is a surrogate |
| **G2 · distribution** | the generator's parameters | refit $p(x)$ toward predicted success | CbAS {p}(2019) | the refit follows the success model's errors |
| **G3 · condition** | the generator's input | ask $p(x\mid y)$ for a high $y$ | MINs {p}(2020), DDOM {p}(2023) | a requested $y$ beyond the data |
| **G4 · sampler** | the sampling process | a gradient moves the sample, or a proxy sets the guidance strength | classifier guidance {p}(2021), RGD {p}(2024) | the sampler follows the performance model where it is wrong |
:::

::: keypoint
These are intervention points, not rival classes, and a method can use several.
We ask of each one ==what it assumes, what it solves and what it leaves==.
Lecture 5's three streams still apply wherever a surrogate enters.
:::

### Each paper of this lecture carries one step of the argument
::: widget mbo-papers {"set":"ch06","try":"Click any paper"}
Press → for Session 2's papers, and click any paper for its card.
:::

::: note
The reading guide, which until 2026-12-09 was three appendix tables. Session 1. VAE (Kingma & Welling, ICLR 2014), in depth: a generator with an explicit latent space, the coordinates G1 searches. DDPM (Ho, Jain & Abbeel, NeurIPS 2020), in depth: the generator behind most current design methods, steered by the two guidance papers. Classifier guidance (Dhariwal & Nichol, NeurIPS 2021): a separate model's gradient steers the sampler, G4's mechanism. Classifier-free guidance (Ho & Salimans, NeurIPS 2021 workshop): steering without a separate model, the sampler of G3. Latent-space search (Gómez-Bombarelli et al., ACS Cent. Sci. 2018), in depth: G1, also in Lecture 4. JT-VAE (Jin, Barzilay & Jaakkola, ICML 2018): validity by construction. LCOMs (Qi et al., ICLR 2023 workshop): Lecture 5 inside G1. CbAS (Brookes, Park & Listgarten, ICML 2019), in depth: G2, the tilt with $\beta=1$. GFlowNet (Bengio et al., NeurIPS 2021): sampling in proportion to reward, with reward calls or a proxy. BootGen (Kim, Berto, Ahn & Park, NeurIPS 2023, our lab): G2 and G3. Genetic-guided GFlowNets (Kim, Kim, Choi & Park, NeurIPS 2024, our lab): GFlowNet training under a small oracle budget, online. Session 2. MINs (Kumar & Levine, NeurIPS 2020), in depth: G3 with a forward model as a check. DDOM (Krishnamoorthy, Mashkaria & Grover, ICML 2023), in depth: G3 with diffusion, MINs' weights, no proxy. GTG (Yun, Yun, Lee & Park, NeurIPS 2024, our lab): a trajectory as the condition, the proxy only filters. Wind-farm layouts (Shin et al., KDD 2025, our lab): G3 measured every round. DiBO (Yun, Om, Lee, Yun & Park, ICML 2025, our lab): the tilted target $p\,e^{\beta\,\mathrm{UCB}}$, online, Lecture 4. RGD (Chen et al., TMLR 2024), in depth: G4 with the proxy limited to one knob. NOS / LaMBO-2 (Gruver et al., NeurIPS 2023): guidance for discrete sequences, a BO application. Road-network layouts (Yun et al., WSDM 2026, our lab): G4 on graphs. The lab's papers were checked against the KAIST SILAB list and the proceedings pages (2026-10-11).
:::

### G1 — search a learned latent space, then decode the best code
{sub: “Automatic Chemical Design Using a Data-Driven Continuous Representation of Molecules” · Gómez-Bombarelli et al. · ACS Central Science 2018}

::: paper
- Why it is here | It is G1's founding example, now read for validity.
- What it is | It searches a molecule VAE's codes.
- Why it matters | It started latent-space molecular design.
:::

::: cols wide-r
::: col
A VAE turns molecules, written as SMILES strings, into continuous codes.\
A property predictor is trained on the codes.\
A search over the codes returns the best code, and the decoder turns it into a molecule.

::: reveal
::: keypoint
The search is low-dimensional and continuous.
Every point it visits decodes to *something*.
==Whether that something is valid is one question.==
==Whether the predictor is right about it is another.==
:::
:::
:::
::: col
::: figure ch04/latent-bo-fig1 | 520
The pipeline encodes, predicts, optimises in the latent space and decodes.
{p}(Gómez-Bombarelli et al., 2018)
:::
:::
:::

::: note
The paper comes from the Aspuru-Guzik group at Harvard; the search over codes is by gradient steps or Bayesian optimisation. Its invalid decodes set the agenda for JT-VAE. Lecture 4 used it for its dimension reduction: a 196-dimensional latent space for ZINC molecules, searched with a GP. Here the point is validity: the coordinates were learned from valid molecules. About 74% of random latent points decode to a valid molecule (Lecture 4, from the paper's Table 4).
:::

### Searching the code keeps designs valid, but the predictor can still be wrong
::: widget manifold-search {"mode":"g1"}
Press → three times.
The presses search the plane, then search along the curve of valid designs, then ask how good the answer is.
:::

::: note
The road is the curve itself, known exactly — a teaching device; a learned decoder is only approximately valid, and its code need not be a distance. Numbers behind the picture: ascent on the quadratic surrogate $\hat f(x)$ (data RMSE $0.065$) leaves the curve within two steps and reaches the corner, where $\hat f$ promises $4.97$. The latent surrogate $\hat f(t)$ picks $t=2.8$: $\hat f=1.88$, truth $0.39$; the true best is $2.40$ at $t=1.8$, beyond the last measured code ($t\approx1.05$). Lecture 5's $B$, now on a valid design.
:::

### G1 gains validity from the decoder and leaves an exploitable predictor
::: cols c3
::: col Assumption added
The latent space is **faithful**.\
Nearby codes give similar designs.\
The predictor on codes is honest.
:::
::: col.accent What it solves
The search is continuous and low-dimensional.\
Its candidates are designs, because validity moves into the decoder.
:::
::: col.red What it leaves
Some codes decode to **invalid** designs.\
The latent predictor is a surrogate, **exploitable** as in Lecture 5.
:::
:::

::: table center
| the fix | paper | how | why it matters |
|---|---|---|---|
| validity by construction | JT-VAE {p}(Jin, Barzilay & Jaakkola, ICML 2018) | build a tree of chemically valid fragments, then assemble them | every output is a valid molecule, so validity is a property of the decoder |
| reliability, from Lecture 5 | LCOMs {p}(Qi et al., ICLR 2023 workshop) | train the predictor on codes with COMs' penalty | the two lectures join in one method |
:::

::: keypoint
==Validity and reliability are repaired separately.==
A better decoder repairs validity.
Lecture 5's tools repair reliability.
:::

::: note
JT-VAE is a standard baseline for molecular graph generation (MIT, Barzilay and Jaakkola). "Valid" means valid chemistry: not yet synthesisable, and not yet good. LCOMs comes from the group behind COMs and applies it to crystal structures; it is a workshop paper, read for the idea.
:::

### G2 — Bayes' rule conditions the generator on success
**Bayes' rule**, with the **generator as the prior** and a **success model** $P(S\mid x)$ as the likelihood:

$$p(x\mid S)=\frac{P(S\mid x)\,p(x)}{\sum_{x'}P(S\mid x')\,p(x')}$$

::: widget cond-bars {"mode":"abc"}
Press → twice to see three designs, A, B and C.
:::

::: keypoint
A design in the target must be ==realistic by the prior and likely to succeed==.
:::

::: note
$S$ means that a design meets the requested performance. Move the distribution, not a point. The prior alone reproduces the data; the success model alone chases its own favourite. The roles. The prior keeps it plausible: designs the generator finds implausible keep little mass, however promising the success model says they are. The success model is Lecture 5's: offline, $P(S\mid x)$ is a prediction — e.g. $P(\hat y\ge\gamma\mid x)$ from a surrogate — so its errors are inside the target, and a pessimistic one ($\mu-\kappa\sigma$) gives a pessimistic target. Lecture 3 conditioned a fixed model on observed evidence; here the "evidence" is a requested outcome, judged by a model — the target is only as good as the success model. Numbers: prior $(0.6,0.3,0.1)$, success $(0.1,0.5,0.8)$; prior alone puts 60% on A; success alone, normalised, $(7\%,36\%,57\%)$; the product $(0.06,0.15,0.08)$ normalises to $(21\%,52\%,28\%)$. The cost: the target cannot leave the prior's support, and G2's verdict slide returns to it. The same three designs return in CbAS's importance-ratio slide.
:::

### Conditioning on success proposes rooms, then keeps the ones that succeed
{sub: shared teaching example · predict before revealing}

::: widget cond-bars {"mode":"heater"}
Lecture 0's room is now a choice between the left heater and the right one, never both.
The right heater sits under a window, so it rarely reaches 22 °C.
:::

**Predict.** Of the rooms that reach 22 °C, what share has the left heater on?

::: reveal
Four in five kept rooms have the left heater on, by Lecture 3's rejection sampling.\
Press → to see it.
:::

::: note
Success means the room reaches 22 °C. Rejection sampling proposes from the generator, throws away what fails and counts what is left. Numbers behind the picture: prior $(0.5,0.5)$, $P(S\mid L)=0.8$, $P(S\mid R)=0.2$. Of ten proposals, $5\times0.8=4$ left and $5\times0.2=1$ right are kept (expected counts, drawn exactly), so $P(L\mid S)=4/5=0.8$ — the previous slide's Bayes rule, $0.5\times0.8/(0.5\times0.8+0.5\times0.2)$. Every kept room is a real design. If a student asks about averaging: the average of the two designs is both heaters half on, which the rule forbids — Act 1's point.
:::

### The same success model gives a different answer when the generator changes
{sub: work independently · reveal only after deciding}

::: widget cond-bars {"mode":"try"}
Most rooms in the data use the right heater, so the generator proposes it four times as often.
The success model is unchanged.
:::

Of the rooms that reach 22 °C, which heater is more common now?

::: reveal
**Check your answer.** Neither is more common, because the prior and the success model decide **together**.\
Press → to see it.
:::

::: note
Each heater keeps four rooms. Numbers behind the picture: prior $(0.2,0.8)$, the same success model. Of 25 proposals, $5\times0.8=4$ left and $20\times0.2=4$ right are kept, so the conditional is $(0.5,0.5)$ — Bayes: $(0.2\times0.8,\;0.8\times0.2)=(0.16,0.16)$. What to say: the same success model gave 4 : 1 on the previous slide and 4 : 4 here — only the generator changed. Conditioning reweights what the generator proposes; a design it rarely proposes stays rare. That is why CbAS refits the generator to the kept designs and repeats, on the next slide.
:::

### CbAS — a refit generator learns to propose the conditional
{sub: “Conditioning by Adaptive Sampling for Robust Design” · Brookes, Park & Listgarten · ICML 2019}

::: paper
- Why it is here | It applies the previous slides' Bayes' rule, with the generator as prior.
- What it is | It refits a generator to the prior times success.
- Why it matters | It showed that refits chase a model's errors unless a prior restrains them.
:::

::: cols
::: col The prior $p(x\mid\theta)$ · trained once, then frozen
It is Act 2's generator.\
It says what is **plausible**.
:::
::: col.accent The search model $q(x\mid\phi)$ · refit every round
It proposes plausible designs **that succeed**.\
It is CbAS's **output**.
:::
:::

**One refit**, Lecture 2's log-likelihood with weights:

$$\phi^* \;=\; \argmax_\phi\ \sum_{i=1}^N\ \underbrace{P(S\mid x_i)}_{\text{2 · weight: will it succeed?}}\ \underbrace{\log q(x_i\mid\phi)}_{\text{3 · refit }q},\qquad \underbrace{x_i\sim p(x\mid\theta)}_{\text{1 · propose, here from the prior}}$$

::: keypoint
Each refit is ==maximum likelihood with weights==.
Draws from the prior, weighted by success, follow $p(x)P(S\mid x)$, so the fitted $q$ proposes $p(x\mid S)$ directly.
$\theta$ stays fixed, and $\phi$ is refit round after round.
:::

::: note
Later rounds draw from $q$, and the weight gains a ratio $p/q$ (two slides on). The roles, in one line each. The prior $p(x\mid\theta)$ is the generator Act 2 trained on the data; CbAS never updates it, and it is what keeps the search plausible. The search model $q(x\mid\phi)$ is a second generator; CbAS starts it as a copy of the prior and refits it every round, $\phi^{(1)},\phi^{(2)},\dots$; the designs CbAS returns are drawn from the last one. The paper writes the prior's parameters as $\theta^{(0)}$ — "fitted at round 0, before the search starts" — and initialises $\phi^{(0)}=\theta^{(0)}$. The deck drops the superscript because $\theta$ is never updated. On this slide there is only one refit, with proposals from the prior; the ladder repeats it, proposing from the latest $q$.

In the heater example: 25 proposals, weights 0.8 (left) and 0.2 (right), so the weighted counts are 4 and 4 — the refit generator proposes left and right half and half, the 4 : 4 of the previous slide.

Why this objective (derivation, if asked). The target is $p(x\mid S)=P(S\mid x)\,p(x\mid\theta)/P(S\mid\theta)$. Fit $q$ to it with the KL averaged over the target — the KL slide's "cover the data" direction: $D_{\mathrm{KL}}\big(p(\cdot\mid S)\,\|\,q\big)=\text{const}-\E_{p(x\mid S)}[\log q(x\mid\phi)]$, where the constant is $-$the target's entropy and has no $\phi$ in it. Substitute the target: $\E_{p(x\mid S)}[\log q(x\mid\phi)]=\frac{1}{P(S\mid\theta)}\,\E_{p(x\mid\theta)}\big[P(S\mid x)\log q(x\mid\phi)\big]$. The factor $1/P(S\mid\theta)$ does not depend on $\phi$ either, so minimising the KL is maximising $\E_{p(x\mid\theta)}[P(S\mid x)\log q(x\mid\phi)]$; replace that average by $N$ draws from the prior and you have the objective on the slide. $q$ need not be of the prior's form.

The paper builds on the same group's DbAS (Brookes & Listgarten, 2018) — CbAS without the prior. Design-Bench (Lecture 5) runs CbAS as a baseline on every task, and it has been a standard baseline since. The paper comes from the Listgarten group at Berkeley. Source alignment: Part 2 pp. 9–11.
:::

### One-shot conditioning fails when success is rare
::: widget cond-bars {"mode":"rare"}
The harder request is 22 °C in five minutes, and only the left heater can do it.
The generator, trained on rooms that mostly use the right heater, rarely proposes it.
:::

**Predict.** Of 100 proposed rooms, how many are kept?

::: reveal
One room is kept, because ==almost every proposal is thrown away when success is rare==.\
Press → to see it.
:::

::: note
Numbers behind the picture: prior $(0.02,0.98)$, $P(S\mid L)=0.5$, $P(S\mid R)=0$, so $P(S)=0.01$ — one room in 100 is kept, and ten proposals keep none with probability $0.99^{10}\approx0.90$. The two fixes as CbAS writes them. Fix 1 (next slide): propose from last round's fit, $r^{(t)}=q(x\mid\phi^{(t-1)})$, and weight each draw by $w_i=\frac{p(x_i\mid\theta)}{q(x_i\mid\phi^{(t-1)})}P(S^{(t)}\mid x_i)$. Fix 2 (the ladder, four slides on): relax the condition so that (A) each $S^{(t)}$ is met often enough under the current proposal, and (B) $S^{(t)}\supset S^{(t+1)}\supset S$ — the bar only rises, and reaches the target. The source sets $S^{(t)}$ to $y\ge\gamma^{(t)}$ with $\gamma^{(t)}$ the $Q$-th percentile of the oracle's predictions on the current samples, capped at the target. The ratio corrects the change of proposal; it is not a validity check, and it fails if the proposal misses part of the target. Source alignment: Part 2 pp. 12–15.
:::

### The importance ratio makes the refit match the target
::: widget cond-bars {"mode":"ratio"}
Press → three times.
Each square is one draw from $q$.
:::

::: keypoint
The weight $\frac{p(x)}{q(x)}P(S\mid x)$ makes the refit ==the target==, not the 70% on C that success alone gives.
:::

::: note
Weighted by success alone, the refit copies $q$'s lean and puts 70% on C, not the target's 28%; the next slide says why the ratio fixes it. Definitions, all over the three designs. $p(x)=p(x\mid\theta)$: the prior generator's probability of proposing $x$, $(0.6,0.3,0.1)$, trained once and frozen. $q(x)=q(x\mid\phi^{(t-1)})$: last round's search model's probability of proposing $x$, $(0.2,0.3,0.5)$ — Fix 1 draws from it because success is more common there. $P(S\mid x)$: the probability that $x$ succeeds, $(0.1,0.5,0.8)$. Target $p(x\mid S)\propto p(x)P(S\mid x)$, $(21\%,52\%,28\%)$. Of 100 draws from $q$, about $100\,q(x)$ are $x$: $(20,30,50)$. The refit is weighted maximum likelihood, $\max_\phi\sum_i w(x_i)\log q(x_i\mid\phi)$; for a generator over three designs its solution is exactly $q_{\text{new}}(x)=W(x)/\sum_{x'}W(x')$, with $W(x)=$ (number of draws of $x$) $\times\,w(x)$. With $w=P(S\mid x)$: $W=(2,15,40)$, $q_{\text{new}}=(4\%,26\%,70\%)$. With $w=\frac{p}{q}P(S\mid x)=(0.30,0.50,0.16)$: $W=(6,15,8)$, $q_{\text{new}}=(21\%,52\%,28\%)$ — because $100\,q(x)\cdot\frac{p(x)}{q(x)}P(S\mid x)=100\,p(x)P(S\mid x)$: the $q$ cancels. Without the ratio the drift compounds: refit to its own successes each round, $q$'s probability of C goes $0.50\to0.70\to0.81\to0.87$, collapsing onto the design the success model likes most, plausible or not (Lecture 5). A design $q$ never draws gets no weight at all, however large its ratio — the proposal must cover the target.
:::

### Dividing by $q$ undoes how often $q$ draws each design
{math: compact}

Draws from $q$, last round's refit, make success common, but $q$ draws each design at its own rate.\
**Importance sampling** corrects each draw by $p(x)/q(x)$.

**Three weightings**, compared by what each refit learns:

$$\begin{aligned}
\text{drawn from the prior, } w=P(S\mid x):&\quad \underbrace{p(x)}_{\text{how often drawn}}\times P(S\mid x) &&= p(x)\,P(S\mid x) &&\text{the target of the CbAS slide}\\
\step{1}{\text{drawn from }q,\ w=P(S\mid x):}&\step{1}{\quad \underbrace{q(x)}_{\text{how often drawn}}\times P(S\mid x)} &&\step{1}{= q(x)\,P(S\mid x)} &&\step{1}{q\text{'s lean, copied, with C at 70\%}}\\
\step{2}{\text{drawn from }q,\ w=\tfrac{p(x)}{q(x)}P(S\mid x):}&\step{2}{\quad \underbrace{q(x)}_{\text{how often drawn}}\times \hl{\frac{p(x)}{q(x)}}\,P(S\mid x)} &&\step{2}{= p(x)\,P(S\mid x)} &&\step{2}{\text{the target again}}
\end{aligned}$$

::: keypoint
Lecture 3's rule sets every weight to ==the target over how often $x$ was drawn==.
For draws from the prior, $p/q=1$ and the weight is $P(S\mid x)$.
:::

::: note
The argument in four steps. The goal is a generator that proposes the target, $p(x)\,P(S\mid x)$. The problem is that success is rare among draws from the prior. The fix draws from $q$, last round's refit, where success is common. The cost is a correction by $p(x)/q(x)$ on each draw: importance sampling. In the widget's numbers: C is proposed by $q$ with probability $0.5$ and by the prior with $0.1$, so in 100 draws from $q$ it turns up 50 times where the prior would give it 10 — five times too often; each C draw therefore counts $p/q=1/5$, and $50\times\frac15\times0.8=10\times0.8=8$, exactly what 100 prior draws would have contributed. In general this is importance sampling: $\E_{p}[g(x)]=\E_{q}\big[\tfrac{p(x)}{q(x)}\,g(x)\big]$ for any $q$ that is positive wherever $p\,g$ is — draw from the convenient distribution, reweight to the one you mean. Lecture 3's likelihood weighting is the case where the proposal is the prior with the evidence clamped. Why CbAS draws from $q$ at all: success is more common there (Fix 1); the ratio is the price of that convenience. A design $q$ never draws gets no weight, however large its ratio — $q$ must cover the target.
:::

### Importance sampling keeps the refit's objective and changes only the draws
{math: compact}

**Importance sampling** draws from a convenient $q$ and corrects each draw by the **importance weight** $p(x)/q(x)$.

Here $q(x)$ is last round's proposal $q(x\mid\phi^{(t-1)})$, and $q(x\mid\phi)$ is the model being refit.\
**The refit's objective**, an average under $q$ rewritten one step per line:

$$\begin{aligned}
\E_{x\sim q}\Big[\frac{p(x)}{q(x)}\,P(S\mid x)\,\log q(x\mid\phi)\Big]
&= \sum_x q(x)\,\frac{p(x)}{q(x)}\,P(S\mid x)\,\log q(x\mid\phi) && \text{an average under }q\text{ weights each }x\text{ by }q(x)\\
&\step{1}{= \sum_x p(x)\,P(S\mid x)\,\log q(x\mid\phi)} && \step{1}{q(x)\text{ cancels, if }q>0\text{ where }p\,P(S\mid x)>0}\\
&\step{2}{= \E_{x\sim p}\big[P(S\mid x)\,\log q(x\mid\phi)\big]} && \step{2}{\text{the CbAS slide's objective, drawn from the prior}}
\end{aligned}$$

::: reveal
::: keypoint
Importance sampling changes ==where we draw==, not what we maximise.
The importance weight $p/q$ turns an average under $q$ into an average under the prior.
:::
:::

::: note
Symbols: $p(x)$ is the prior generator; $q(x)$ is last round's search model, which proposes the draws; $q(x\mid\phi)$ is the search model being refit; $P(S\mid x)$ is the probability that $x$ succeeds. In practice the average is a sum over the $N$ draws from $q$, $\max_\phi\frac1N\sum_{i=1}^N\frac{p(x_i)}{q(x_i)}P(S\mid x_i)\log q(x_i\mid\phi)$, the refit line of the CbAS box. For a function $g$, $\E_p[g(x)]=\E_q\big[\frac{p(x)}{q(x)}g(x)\big]$ whenever $q>0$ where $p\,g\neq0$; here $g(x)=P(S\mid x)\log q(x\mid\phi)$. The sums become integrals for continuous designs, with the same cancellation. Lecture 3's likelihood weighting is the special case whose proposal is the prior with the evidence clamped. The identity holds for any such $q$; what $q$ changes is the variance of the $N$-draw estimate — good when $q$ puts its draws where $p\,P(S\mid x)$ is large (success is common there), bad when $p/q$ swings wildly and a few draws carry all the weight, which is why the ladder raises the bar a rung at a time. "Correction sampling" is not the standard name; say importance sampling, or the importance-sampling correction.
:::

### CbAS raises the success bar round by round until it reaches the target
{math: compact}

::: widget cbas-ladder
Press → to run round 1 one line at a time, then one round per press.
:::

::: algorithm CbAS | input the prior $p(x\mid\theta)$ and a target $\gamma$; output the search model $q(x\mid\phi)$
[initialise] $q(x\mid\phi^{(0)})=p(x\mid\theta)$ // start at the prior
[repeat] round $t=1,2,\dots$ until $\gamma_t=\gamma$
  [propose] $\htmlClass{alg1}{x_1,\dots,x_N\sim q(x\mid\phi^{(t-1)})}$ // $N$ draws
  [set bar] $\htmlClass{alg2}{\gamma_t=\min\big(\gamma,\ Q\text{-th percentile of }\hat y(x_1),\dots,\hat y(x_N)\big)}$ // $\hat y$ is the predictor, $Q$ a quantile
  [weight] $\htmlClass{alg3}{w_i=\red{p(x_i\mid\theta)/q(x_i\mid\phi^{(t-1)})}\cdot P(\hat y\ge\gamma_t\mid x_i)}$ // the ratio, times success $\hat y\ge\gamma_t$
  ! [refit] $\htmlClass{alg4}{\phi^{(t)}=\argmax_\phi\textstyle\sum_{i=1}^N w_i\log q(x_i\mid\phi)}$ // weighted maximum likelihood
:::

::: note
The box is CbAS as Brookes, Park & Listgarten (ICML 2019) state it, with the citation on the CbAS card five slides back. The score is $\hat y(x)=x$, so a design succeeds when it lies right of the bar. The widget uses $Q=80\%$, $N=1000$ draws with 20 shown as dots, a Gaussian $q$ and $\gamma=6$. Until 2026-12-09 this slide carried the four lines as a tagged equation; the box keeps the widget's tags, so the widget still lights one line at a time. Line by line. Line 1: round 1 proposes from the prior; later rounds from the last refit (Fix 1 of "Why one shot fails"). Line 2: the bar is easy by construction — the top $1-Q$ of each round always clear it — and it only rises, capped at the target (Fix 2). Line 3: the previous slide's weight; $p/q=1$ in round 1, and afterwards it corrects for proposing from $q$ instead of the prior. Line 4: Lecture 2's maximum likelihood with weights — for a Gaussian, the weighted mean and variance. Numbers: one shot passes $0.00135$ of proposals, about 1 in 740. Bars $3.84\to4.79\to5.41\to5.86\to6.00$; refits $\mathcal N(4.40,0.47^2)\to\mathcal N(5.16,0.30^2)\to\mathcal N(5.68,0.21^2)\to\mathcal N(6.07,0.16^2)\to\mathcal N(6.21,0.16^2)$, which puts 91% of proposals past $x=6$. $N$ matters: with $N=20$ the weighted variance collapses and the ladder stalls near $5.35$ — why the paper draws hundreds of samples a round. Say the contrast with Lecture 3 aloud: there the model was fixed; here the proposal and the condition both move. The pattern — sample, keep the good ones, refit the distribution — is also Lecture 4's CMA-ES. Source alignment: Part 2 pp. 12–15.
:::

### On protein fluorescence, CbAS keeps the predicted and true scores together
{sub: protein fluorescence, 5,000 measured sequences · Brookes et al., 2019}

::: cols wide-r
::: col
Each round plots two numbers for its samples.\
The **dashed** line is the predictor's 80th percentile, and the **solid** line is their true mean.\
Methods that chase the predictor climb on the dashed line while the solid line **falls**.\
They have found where the predictor is wrong.\
CbAS keeps the two lines together.

::: reveal
::: keypoint
A generator refit to a surrogate's favourites drifts to ==where the surrogate is wrong==.
The ratio $p/q$ restrains it, but only partly.
:::
:::
:::
::: col
::: figure cbas-iterations | 500
The dashed line is the 80th percentile of oracle predictions.
The solid line is the mean ground truth of the same samples.
{p}(Brookes et al., 2019, Fig. 2b)
:::
:::
:::

::: note
The paper's caption: high dashed and low solid values mark methods "led astray into pathological regions of the oracle". DbAS is CbAS without the prior ratio. The methods that chase the oracle are RWR, DbAS and CEM-PI, a distribution search like Lecture 4's. This is Lecture 5's failure, now in a distribution. Source alignment: Part 2 p. 16.
:::

### GFlowNet and BootGen move the distribution in two other ways
::: cols
::: col GFlowNet {p}(Bengio, Jain, Korablyov, Precup & Bengio · NeurIPS 2021)
::: paper
- Why it is here | It moves the distribution like CbAS, but ==in proportion to reward==.
- What it is | It is a Mila paper that builds each design step by step.
- Why it matters | It opened a research line on diverse candidates.
:::
:::
::: col.accent BootGen {p}(Kim, Berto, Ahn & Park · NeurIPS 2023 · our lab)
::: paper
- Why it is here | It is our lab's sequence method, at both G2 and G3.
- What it is | It refits $p_\theta(x\mid y)$ on its own proxy-labelled samples.
- Why it matters | It had the best average score on six sequence tasks.
:::
:::
:::

::: keypoint
==Both build prior × success again==, with a proxy as the success wherever the real objective is not called.
GFlowNet multiplies a **uniform** prior by a reward $R(x)$, with no data in the prior.
BootGen multiplies the **data** by rank weights, then by the proxy's top $K$, round after round.
:::

::: note
Each in one line, against CbAS's $p(x\mid\theta)\,P(S\mid x)$. GFlowNet: $P(x)=R(x)/Z$ — every design the building rules can make starts equal, and the reward alone tilts it; it is built by flow balance, not by a weighted refit. BootGen multiplies three times: the data by a rank weight when it trains, the generator by "reaches $y^\dagger$" when it samples, and the samples by the proxy's top $K$ when it augments. The equations and a worked example are on the next three slides. GFlowNet's reward calls are online if they query the real objective; offline they go to a proxy — Lecture 5's surrogate. Genetic-guided GFlowNets distils a genetic search into a GFlowNet under the PMO benchmark's budget of 10,000 oracle calls: a summed score of 16.213 across 23 tasks, ahead of every method in the paper's comparison. GFlowNet needs reward calls; offline, a proxy answers them. Our lab's Genetic-guided GFlowNets (NeurIPS 2024) tops the PMO molecular benchmark with real oracle calls, so it is online. BootGen trains $p_\theta(x\mid y)$ with weights by the rank of $y$, samples at a high $y^\dagger$, lets a proxy label the samples, adds the top $K$ and retrains, then pools several generators; the added samples are proxy-labelled, not new measurements. BootGen's reported numbers: on six biological-sequence tasks at the 100th percentile, an average of $0.895$ against the dataset's $0.365$ and the best baseline's $0.792$, with the highest diversity and novelty of the methods compared. Source alignment: Part 2 pp. 35–41 (BootGen).
:::

### GFlowNet balances flows so that it draws designs in proportion to reward
{math: compact}

::: widget flow-balance
:::

**GFlowNet's target and training loss** compare **flow in** with **reward plus flow out** on every building sequence it tries:

$$P(x)=R(x)/Z,\quad Z=\textstyle\sum_{x'}R(x');\qquad \mathcal L(\tau)=\textstyle\sum_{s'\in\tau,\ s'\neq s_0}\Big(\log\Big[\epsilon+\textstyle\sum_{s}F_\theta(s\to s')\Big]-\log\Big[\epsilon+R(s')+\textstyle\sum_{s''}F_\theta(s'\to s'')\Big]\Big)^2$$

::: keypoint
The prior is ==uniform==, so the reward alone tilts it.
Offline, $R$ is a proxy, and no data term keeps the samples near the data.
:::

::: note
Until 2026-12-09 this was an appendix slide (Bengio et al., 2021). Symbols. $x$: a finished design. $s$: a partly built design (a state); $s_0$ the empty start; $\tau$: one building sequence $s_0\to s_1\to\dots\to x$. $R(x)>0$: the reward of a finished design, and $R(s')=0$ for a partial one; offline it is a proxy's score, often sharpened as $\hat f(x)^\beta$. $F_\theta(s\to s')\ge0$: the flow on one step, the network's output. $\epsilon$: a small constant that keeps the logs finite. The sampler steps with $\pi(s'\mid s)=F_\theta(s\to s')/\sum_{s''}F_\theta(s\to s'')$, so $P(x)=\sum_{\tau\to x}\prod_t\pi(s_{t+1}\mid s_t)$ — a sum over building orders, which is why weighting each order by $R$ over-draws AB ($4/6$ instead of $2/4$). When every squared term is zero, $Z$ leaves the start and $R(x)$ arrives at each design, so $P(x)=R(x)/Z$. The balanced flows are not unique (A could pass on $0.5+1.5$), but every balanced set gives the same $P(x)$. Training is off-policy: sequences come from an exploring version of the sampler, and each needs only $R$ at its end — no samples from the target. Prior × success: the prior is uniform over what the building rules can make. CbAS's prior is $p(x\mid\theta)$, trained on the data, and its $p/q$ keeps the refit near it; GFlowNet's target has no such factor. A later loss, trajectory balance (Malkin et al., 2022), writes the same condition for a whole sequence, $\big(\log Z_\theta+\sum_t\log P_F(s_{t+1}\mid s_t)-\log R(x)-\sum_t\log P_B(s_t\mid s_{t+1})\big)^2$, where $\log P(x)=\log R(x)-\log Z$ is visible.
:::

### BootGen's added labels come from a proxy, not from new measurements
{sub: rank weighting and iterative augmentation}

::: figure bootgen-loop | 820
Step A trains a score-conditioned generator with rank weights.
Step B samples at a high score, keeps the proxy's top $K$ and retrains.
{p}(Kim et al., 2023, Fig. 2.1)
:::

The weights fall with the rank of $y$, so the best designs weigh most.\
The scale of $y$ does not matter.

::: keypoint
The training pool grows without new oracle evaluations.
It gains **proxy-labelled samples, not new measurements**, so proxy errors can grow as the loop repeats.
:::

::: note
Until 2026-12-09 this was an appendix slide. The weights are $\propto[k|D|+\operatorname{rank}(y,D)]^{-1}$, normalised. This is pseudo-labelling and augmentation, not resampling the data to build a bootstrap ensemble.
:::

### BootGen multiplies a prior by a success factor three times in each round
{math: compact}

**BootGen, one round**, with the generator $p_\theta(x\mid y)$, the proxy $\hat f_\psi$, a requested score $y^\dagger$ and $K$ kept designs:

::: table center
| step | what is computed | prior | × success |
|---|---|---|---|
| A · train | $\min_\theta\ -\sum_{(x,y)\in D}w(y,D)\,\log p_\theta(x\mid y)$<br>with $w(y,D)\propto\big(k\lvert D\rvert+\operatorname{rank}(y,D)\big)^{-1}$ | the data $D$ | the rank weight $w(y,D)$ |
| B1 · ask | $\tilde x_1,\dots,\tilde x_L\sim p_\theta(x\mid y^\dagger)\ \propto\ p_\theta(x)\,p_\theta(y^\dagger\mid x)$ | the generator $p_\theta(x)$ | reaching $y^\dagger$ |
| B2 · label, keep | $\tilde y_j=\hat f_\psi(\tilde x_j)$; add the $K$ pairs with the highest $\tilde y_j$ to $D$; back to A | the generator's samples | the proxy's top $K$ |
:::

::: keypoint
Each round multiplies by ==the proxy's judgement== once more.
The measured designs stay in $D$, but no ratio like CbAS's $p/q$ ties the refit to them.
Proxy errors can therefore compound.
:::

::: note
Until 2026-12-09 this was an appendix slide. $D$ holds the designs and scores so far, at first the measured ones; the proxy is trained on the measured designs. After the rounds, BootGen pools the samples of several generators trained this way, and the proxy picks the final candidates. Row A. $\operatorname{rank}(y,D)$ counts from 0 for the best score; the weights are normalised to sum to one. $k$ sets how sharp the tilt is: the best design outweighs the worst by about $1+1/k$, so a large $k$ trains on the plain data — the prior alone — and a small $k$ on the top. A rank, not the value, so rescaling $y$ changes nothing — unlike MINs' and DDOM's $e^{y-y^*}$ weights. Because $w$ depends on $y$ only, a generator of unlimited capacity would still learn the data's own $p(x\mid y)$; what the weights change is where a finite network spends its accuracy — on high scores, the slice B1 asks from. Row B1 is Bayes' rule, G3's reading: no separate classifier, the conditional model holds $p_\theta(y^\dagger\mid x)$ implicitly. Row B2: the kept designs follow $p_\theta(x\mid y^\dagger)\,\mathbf 1[\hat f_\phi(x)\ge\tau_K]$, with $\tau_K$ the $K$-th best proxy score among the $L$ samples, and their labels are the proxy's values, not measurements (previous slide). Retraining recomputes the ranks, so the kept designs, labelled high, weigh the most next round — the CbAS pattern of sample, keep the good ones, refit, with the proxy as the judge. Pooling several generators spreads the risk that one of them has found a proxy error.
:::

### G2 gains many plausible candidates and follows the success model's errors
::: cols c3
::: col Assumption added
The success model is right **where the refit goes**.\
The prior gives the good designs some mass to begin with.
:::
::: col.accent What it solves
It yields many good candidates at once from a model tied to plausible designs.
:::
::: col.red What it leaves
The refit follows the success model's errors as far as the prior allows.\
Too high a bar leaves nothing to keep.
:::
:::

::: keypoint
Lecture 5's tools apply here.
A success model built from a **pessimistic** prediction or a **conservative** surrogate leaves the refit less to chase.
:::

::: note
The pessimistic prediction is Lecture 5's $\mu-\kappa\sigma$, turned into $P(S\mid x)$.
:::

### Check — what an invalid top-rated design establishes
{q: 3}

::: quiz A latent-space search returns a code whose decoded molecule is chemically invalid.<br>The property predictor rates it the best ever seen.<br>What has been established before any evaluation?
- The predictor is overfitted, and retraining it fixes both problems
- =A validity failure only, because the high prediction is not evidence of performance
- The design is excellent, and only the decoder needs fixing
- A switch to CbAS would guarantee a valid molecule
The invalidity is observed directly, because the decoder left the valid set.
This invalidity is a problem of the coordinates, which JT-VAE addresses by construction.
The predicted value is not a measurement, and an invalid design has no property value at all.
The predictor's reliability on valid designs is Lecture 5's question, settled only by evaluation.
CbAS keeps samples where the prior has mass, but a learned prior has tails, so nothing guarantees validity.
:::

### Session 1 — generation fixed plausibility but not the performance signal
{kicker: SESSION 1}

::: cols
::: col.accent Mitigated
Candidates come from a model of plausible designs, so **plausibility and diversity** improve.\
G1 searched its coordinates.\
G2 moved its distribution toward predicted success.
:::
::: col.red Left
The performance signal still comes from a **surrogate**, which the search or the refit exploits.\
G2 needed a bar $\gamma$, a success model and many refits.
:::
:::

::: keypoint
Session 2 moves the signal closer to the generator.
G3 ==asks for the performance directly==.
G4 ==uses the signal to steer the sampling process==.
A KL-regularised view connects several of them.
:::

## Act 4 — a performance signal enters the generator's condition or its sampler
{short: ACT 4, num: Session 2 · Act 4}

**Q4.** How can we ask the generator for a score, or steer it at every sampling step?

### Session 2 — six distributions answer six different questions
{q: 4}

::: qstrip
:::

::: table center
| distribution | the question it answers | where we met it |
|---|---|---|
| $p_\theta(x)$ | which designs to propose | Session 1: the generator |
| $p_\theta(x\mid y)$ | which designs for a requested $y$ | BootGen, and today G3 |
| $\hat f(x)$, $P(S\mid x)$, $\mu\pm\kappa\sigma$ | how good a design is predicted to be | Lecture 5: the performance model |
| $p(z)$ | how to draw a code | the VAE's latent prior |
| $p(w\mid D)$ | which model weights are credible given the data, a Bayesian posterior | Lecture 2 |
| ensemble disagreement | how much independently trained models differ, a non-Bayesian signal | Lecture 5, Deep Ensembles |
:::

::: keypoint
The diversity of $p_\theta(x)$ is not uncertainty about performance.
==A requested $y$ is not a measured $y$.==
:::

::: note
Today: the **condition** (G3), the **sampler** (G4), and a KL-regularised view of both.
:::

### Session 2's papers ask the generator for a score or steer its sampler
::: widget mbo-papers {"set":"ch06","start":1,"try":"Click any paper"}
Click a paper in the two right-hand columns for what it does and why we read it.
:::

### A conditional VAE feeds $y$ to both networks and becomes the inverse map
{sub: the conditional VAE · G3 in its simplest form}

::: paper
- Why it is here | It is Act 1's stochastic inverse $x=f^{-1}(y,z)$.
- What it is | It is a VAE that takes a condition $y$ as an extra input.
- Why it matters | MINs, BootGen and DDOM feed $y$ in this way.
:::

**The conditional ELBO**, with the condition $y$ marked:

$$\max_{\theta,\phi}\ \E_{q_\phi(z\mid x,\hl{y})}\big[\log p_\theta(x\mid z,\hl{y})\big] \;-\; D_{\mathrm{KL}}\big(q_\phi(z\mid x,\hl{y})\,\|\,p_\theta(z\mid \hl{y})\big)$$

::: cols wide-r
::: col
==The condition $y$ goes into both networks.==\
This model was trained on street-number photographs.\
Each row is one requested digit.\
Each column is one style.

::: reveal
::: keypoint
The source reads ==$y$ as the desired property and $x$ as the corresponding design==.
A requested $y$ is still not a measured one.
:::
:::
:::
::: col
::: figure cvae-svhn | 480
Samples from a CVAE trained on SVHN, one row per requested digit.
{p}(source deck, Part 1 p. 14)
:::
:::
:::

::: note
Kingma et al. (NeurIPS 2014) gave a VAE a class label; Sohn, Lee & Yan (NeurIPS 2015) named it the CVAE. The condition is fixed in each row, and the rest of the freedom is sampled. It is the template for Act 4: MINs, BootGen and DDOM all feed $y$ to the generator this way.
:::

### G3 — MINs learns the inverse map, then asks it for a high score
{sub: “Model Inversion Networks for Model-Based Optimization” · Kumar & Levine · NeurIPS 2020}

::: paper
- Why it is here | It turns Act 1's stochastic inverse into an offline-MBO method.
- What it is | It maps high scores back to designs.
- Why it matters | It showed that the forward arg-max is often no design at all.
:::

::: widget mins-explain {"mode":"pipe"}
:::

::: keypoint
Lecture 5 learned the score from the design, then searched the designs.
MINs learns an inverse map $g$ from the score to the design, then ==asks for a high score==.
:::

::: note
Why invert, in the source's words (Part 2 p. 18): the inverse map's input is one number, $y$, so asking for a score is a search over one dimension; its output is produced by a generator trained on real designs, so it stays data-like. One score has many designs (Act 1), so the inverse is stochastic: $x=g(y,z)$ with noise $z\sim p(z)$ — the CVAE of the previous slide (p. 20). Training fits $g$ to the data pairs, $\min_g\E_{y\sim p(y)}\big[\mathrm{Div}\big(p_D(x\mid y),\,p_g(x\mid y)\big)\big]$: KL gives maximum likelihood, JS gives a GAN (p. 21). The paper writes $g$ as $f^{-1}_\theta$. Two questions remain, one slide each: which scores to train on (Q1), and which score to ask for (Q2). Reversing the arrow moves the difficulty and does not remove it: the inverse map is not asked to search $\mathcal X$, it is asked to emit a point of it, but its output is still high-dimensional and confined to a thin valid set, so its output head has to be a generative model (Part 2 p. 18). Source alignment: Part 2 pp. 17–21.
:::

### MINs, question 1 — training leans toward high scores that enough data share
::: widget mins-explain {"mode":"reweight"}
Press → three times.
The bars are shares of the training, so they show how much each bin of scores counts.
:::

::: keypoint
The training leans toward high scores, but ==only as far as enough data share them==.
Each data point counts $w_i=p(y_i)/p_D(y_i)$, CbAS's target-over-proposal ratio, now over scores.
$p_D(y)=N_y/|D|$ is the data's share in $y$'s bin, and $p(y)$ is the share we want.
:::

::: note
The weighted training loss is $\frac{1}{|D|}\sum_i w_i\,\mathrm{Div}\big(x_i, g(y_i)\big)$ with $w_i=p(y_i)/p_D(y_i)$ and $p(y)\propto\frac{N_y}{N_y+K}\,e^{\,y-y^*}$ (Part 2 p. 24). Symbols: $N_y$, the number of data points whose score falls in $y$'s bin; $K$, a constant; $y^*$, the best score in the data; $p_D(y)=N_y/|D|$. Why this shape — the paper's Theorem 3.1 bounds the error of the training gradient by three terms: $C_1\E_{y\sim p}[1/N_y]$ (variance from thin bins), $C_2\,d_2(p\|p_D)/|D|$ (how far $p$ moves from the data) and $C_3D_{\mathrm{TV}}(p^*,p)^2$ (bias from not training on the best score alone). Greedy ($p=p^*$) kills the third and blows up the first; uniform ($p=p_D$) the reverse; the trust factor $N_y/(N_y+K)$ is the compromise. Toy numbers: $N_y=(4,9,15,20,18,13,9,6,4,2)$, $K=5$; MINs' shares $(2,3,5,7,9,12,14,16,18,15)\%$; weights $w=(0.40,0.35,0.33,0.35,0.52,0.89,1.55,2.65,4.38,7.60)$. Source alignment: Part 2 pp. 22, 24.
:::

### MINs, question 1 — each factor of the training weight has one job
{math: compact}

**The generator's training**, Lecture 2's log-likelihood with each data point weighted as in CbAS:

$$\max_g\ \sum_{i}\ \underbrace{w_i}_{\text{(iii) how much point } i \text{ counts}}\ \underbrace{\log p_g(x_i\mid y_i)}_{\text{fit design } x_i \text{ to its score}}\,,\qquad w_i=\frac{p(y_i)}{p_D(y_i)},\qquad p(y)\;\propto\;\underbrace{e^{\,y-y^*}}_{\text{(i)}}\cdot\underbrace{\frac{N_y}{N_y+K}}_{\text{(ii)}}$$

::: cols c3
::: col (i) prefer high scores: $e^{\,y-y^*}$
::: widget mins-explain {"mode":"term","k":1}
The factor is 1 at the best score $y^*$.
Each unit lower divides the share by $e\approx2.7$.
:::
:::
::: col (ii) trust: $N_y/(N_y+K)$
::: reveal
::: widget mins-explain {"mode":"term","k":2}
Trust is one half at $N_y=K$ and nears 1 as $N_y$ grows.
It is ==Lecture 2's Beta prior with $K$ pseudo-counts==.
:::
:::
:::
::: col.accent (iii) reweight the data: $w=p/p_D$
::: reveal
::: widget mins-explain {"mode":"term","k":3}
Each point counted $p/p_D$ times makes the training follow $p$, ==CbAS's ratio again==.
:::
:::
:::
:::

::: keypoint
The tilt pulls the training toward the best scores, which gives ==less bias==.
The trust factor keeps it off scores that few points share, which gives ==less variance==.
:::

::: note
The tilt (i) is smooth, with no hard cut-off, and (iii) is the $w_i$ in the loss. Why this shape, from the paper's Theorem 3.1 (Part 2 p. 24): the error of the training gradient is bounded by three terms, $C_1\E_{y\sim p}[1/N_y]$ — variance, large when $p$ puts weight on thinly populated scores; $C_2\,d_2(p\|p_D)/|D|$ — how far $p$ moves from the data's own shares; $C_3D_{\mathrm{TV}}(p^*,p)^2$ — bias, the distance from training on the best score alone. The tilt $e^{y-y^*}$ shrinks the third; the trust factor shrinks the first; together they keep the second moderate. Greedy training (all weight on $y^*$) has no bias and huge variance; training on the data as is ($p=p_D$) has no variance from reweighting and large bias. The scale of $y$ matters: $e^{y-y^*}$ treats one unit of score as a meaningful step; with scores in other units a temperature $e^{(y-y^*)/\tau}$ sets that step. The analogy for (ii): with a Beta prior worth $K$ pseudo-counts, the posterior mean is $\frac{N}{N+K}\cdot(\text{data mean})+\frac{K}{N+K}\cdot(\text{prior mean})$ — the data's say grows as $N/(N+K)$. Since $p_D(y)=N_y/|D|$, a bin's total weight is $N_y\cdot w=|D|\,p(y)$: the bins' shares are exactly $p$. Toy numbers from the previous slide: middling bin $p_D=0.20$, $p=0.07$, $w=0.35$; top bin $p_D=0.02$, $p=0.15$, $w=7.6$.
:::

### Asking far past the data returns far less than was asked
::: widget condition-shift {"seed":11,"try":"Drag y","tryAt":"bar"}
① is the request, ② the design the generator's learned link ties to it, and ③ that design's true score.
Press → three times to ask for more.
:::

::: keypoint
Inside the data you get what you ask for, and a little past it asking for more still pays.
Far past it, the request is ==extrapolation moved from $x$ to $y$==, and you get far less than you asked.
The method cannot see ③, so ==where should it stop asking?==
:::

::: note
What the picture does. The data and the true score are Lecture 5's. The dashed curve is the link between design and score that the generator $g$ learned from the 200 measured designs; past the last measured design it is a guess — it keeps rising, while the truth turns down. Asked for $y$, the generator returns the design that link ties to $y$: read across from ① to the dashed curve, then down to ②. A real generator returns a spread of designs around that point; one design keeps the picture readable. The small chart repeats the read for every request: got against asked. The four stops (best measured design 2.52, true optimum 2.66): ask 2.00 → design 4.49 → get 2.00, inside the data. Ask 2.60 → design 5.94, just past the data → get 2.65: better than every measured design. Ask 3.00 → design 6.94 → get 2.32: less than asked, and less than the data already had. Ask 3.80 → design 9.00 → get 0.22. Lecture 5's route on the same problem, gradient ascent on the learned score, runs to $x=10$, promised 4.18, true $-0.14$ — the same failure, reached by searching $x$ instead of asking for $y$. The last line of the keypoint is the question MINs answers on the next slide.
:::

### MINs, question 2 — raise the request while the two models agree
{math: compact}

**MINs' query** asks $g$ for a score $y$, then scores the design with a separately trained **forward model** $\hat f$:

$$\tilde y,\tilde z=\argmax_{y,\,z}\ \underbrace{\hat f\big(g(y,z)\big)}_{\text{the score the round trip returns}}\quad\text{s.t.}\quad\underbrace{\big(y-\hat f(g(y,z))\big)^2\le\epsilon_1}_{\text{the round trip closes}},\quad\underbrace{p(z)\ge\epsilon_2}_{\text{an ordinary noise draw}}$$

::: widget condition-shift {"seed":11,"mode":"trip","try":"Drag y","tryAt":"bar"}
:::

::: keypoint
Raise the request ==while the two models still agree==.
Disagreement means that the design has left the data, as in Lecture 1's trust region.
:::

::: note
The picture is the previous slide's, with ④ added: $\hat f$ scores the design $g$ returned. ①→②→④ is a round trip the method can run; ③ stays hidden (faded). Press → three times: 2.00, MINs' pick 2.65, 3.00, 3.80. The intuition is a translation round trip: translate a sentence into English and back. If it comes back unchanged, both translators understood it; if it comes back different, at least one of them was guessing, and you cannot tell which. Here $g$ translates a score into a design and $\hat f$ translates it back. Inside the data both have seen such pairs and the trip closes. Past the data's best score $g$ has to invent, and a gap opens. Why not ask higher anyway, if $\hat f$ still says something high? Because that number is the verdict of a model on a design neither model has seen — exactly the out-of-data prediction Lecture 5 taught us not to trust; the gap is the alarm. Under the constraint the objective and the request differ by at most $\sqrt{\epsilon_1}$, so maximising $\hat f(g(y,z))$ is in effect pushing $y$ up to the edge of agreement. In the source (Part 2 p. 23): option 1, ask for the best score in the data — safe, but no improvement; option 2, this optimisation — "extrapolate as far as possible while staying on the data manifold". $p(z)\ge\epsilon_2$ keeps the noise where its prior has mass, so the design is an ordinary sample of $g$, not an odd corner of it. The paper names $g$ and the forward model $f^{-1}_\theta$ and $f_\theta$; they are two separately trained networks. In the widget the forward model is Lecture 4's GP posterior mean fitted to the same 200 designs (length scale 1.5): it agrees with $g$'s link inside the data and, past it, falls back toward the data's mean while $g$'s link keeps rising. With $\epsilon_1=0.01$ (a gap of at most 0.1) the four stops are: ask 2.00 → $\hat f$ says 2.01, closes; ask 2.65 → design 6.07, $\hat f$ says 2.62, closes — the highest request that does, MINs' pick, and its hidden true score 2.66 is the true optimum to two decimals; ask 3.00 → $\hat f$ 2.37, gap 0.63, open; ask 3.80 → $\hat f$ 1.59, gap 2.21. That the pick lands at the optimum is this example's luck; in general it lands near the edge of the data, where the two models stop agreeing. The previous slide showed the cost of over-asking; the next shows what goes wrong when the forward model is searched directly. The source's ablation (Part 2, uniform CIFAR-10 task): MIN $77.12$, without the query optimisation $76.31$, without reweighting $74.87$, so both components matter. Source alignment: Part 2 p. 23.
:::

### An inverse map returns designs, and the forward map's arg-max did not
::: figure mins-thick-three | 1000
MIN and its ablations, on the left, against the forward map's arg-max, F, for the thickest recognisable 3.
{p}(Kumar & Levine, 2020)
:::

::: keypoint
On two of these tasks the forward map's answer is ==not a wrong design but no design at all==.
The answer is an array of pixels that is not a digit, reported in the table as *Invalid*.
:::

::: note
Source alignment: Part 2 pp. 25–28; the full table, including faces and controllers, is the next slide.
:::

### On four of six tasks, the forward map's answer is not a design
{sub: MINs on three task families}

::: table center
| task | dimension | dataset avg | dataset best | forward map | **MIN** |
|---|---|---|---|---|---|
| MNIST, thickest recognisable "3" | 1,024 | 149.0 | 265.0 | *Invalid* | **276.3** |
| MNIST, variant (b) | 1,024 | 149.0 | 163.0 | *Invalid* | **234.3** |
| Faces, negative age, data ages $\ge 15$ | 12,288 | $-38.7$ | $-15.0$ | *Invalid* | **$-12.2$** |
| Faces, negative age, data ages $\ge 25$ | 12,288 | $-41.5$ | $-25.0$ | *Invalid* | **$-23.9$** |
| HopperController reward | 3,843 | 442.9 | 1915.5 | 93.1 | **1960.1** |
| Pendulum reward | 1,537 | 14.7 | 344.5 | 3.4 | **1000.0** |
:::

::: small
The forward map is Lecture 5's naive route, and on four of six tasks its answer is ==not a design at all==.
On Hopper it scores $93$ where the dataset already held $1915$.
MIN beats the dataset's best on all six tasks.
{p}(Kumar & Levine, 2020)
:::

::: note
Until 2026-12-09 this was an appendix slide. The Faces rows maximise the negative age, so a younger face scores higher; the dataset averages were printed as positive ages before 2026-12-09 and are negated here to match.
:::

### A conditional diffusion model gives the denoiser $y$ as one more input
{math: compact}

::: widget cfg-guide {"mode":"cond"}
:::

**The conditional training loss** is Act 2's, with $y$ as one more input, hidden at random as $\varnothing$:

$$\min_\theta\ \E\,\big\|\epsilon-\epsilon_\theta(x_t,t,y)\big\|^2$$

::: keypoint
The denoiser takes the condition $y$ as one more input.
The training hides $y$ at random, so ==one network answers both ways==, with $y$ and without it.
:::

::: note
Symbols. $x$: a design; $y$: its condition — in offline MBO its measured score, here simply "a high-score design". $x_t$: the design with noise of level $t$ added; $\epsilon$: that noise; $\epsilon_\theta(x_t,t,y)$: the network's prediction of it, given $y$; $\varnothing$: a "no condition" token that stands in for $y$. The guess of the clean design is $x_t$ with the predicted noise removed — in Act 2's notation $\hat x_0=\big(x_t-\sqrt{1-\bar\alpha_t}\,\epsilon_\theta\big)/\sqrt{\bar\alpha_t}$. Ho & Salimans hide $y$ in 10–20% of training examples; the rest of training is unchanged. The picture: two groups of designs in the plane, high-score $\mathcal N((0.9,0.25),0.55^2I)$ with weight 0.35 and the others $\mathcal N((-0.8,0),0.65^2I)$; the noisy design $x_t=(-0.05,1.45)$ at noise level 0.95; the guesses are exact for this mixture — without $y$ $(-0.10,0.50)$, with $y$ $(0.66,0.55)$. Asked without $y$, the guess averages over both groups, which is why it lands between them; generation removes noise a little at a time, so it still ends on a design. This is already G3: the conditional generator of MINs, with a diffusion model in place of the GAN.
:::

### Classifier-free guidance goes further in the direction the condition adds
{sub: “Classifier-Free Diffusion Guidance” · Ho & Salimans · NeurIPS 2021 workshop}

::: paper
- Why it is here | It is the sampler of DDOM and GTG.
- What it is | It mixes conditional and unconditional noise predictions.
- Why it matters | Text-to-image models follow a prompt this way.
:::

::: widget cfg-guide {"mode":"guide"}
:::

**The guided noise prediction**, used at every generating step, adds $w\ge0$ times what $y$ adds:

$$\hat\epsilon=\epsilon_\theta(x_t,t,y)+w\,\big[\epsilon_\theta(x_t,t,y)-\epsilon_\theta(x_t,t,\varnothing)\big]$$

::: keypoint
Guidance goes ==$w$ times further== in the direction the condition adds.
:::

::: note
Symbols as on the previous slide; $w$ is the guidance strength, chosen by hand, and $w=0$ is the plain conditional model. The paper writes the same prediction as $(1+w)\,\epsilon_\theta(x_t,t,y)-w\,\epsilon_\theta(x_t,t)$. Because the guess of the clean design is linear in the predicted noise, the guesses combine the same way: guided guess = with-$y$ guess $+\,w\,\times$ (with-$y$ guess $-$ without-$y$ guess) — the red arrow. In the picture: without $y$ $(-0.10,0.50)$, with $y$ $(0.66,0.55)$, guided with $w=2$ $(2.18,0.66)$ — already past the high-score group's centre, $(0.9,0.25)$. Why it is here: DDOM and GTG sample this way, and it marks the line between G3 and G4 — no separate model of performance is consulted; the only signal is the labels the model was trained on. Classifier guidance, the G4 form, comes after the KL tilt. The paper's place in practice: GLIDE, DALL·E 2, Imagen and Stable Diffusion all follow their prompts this way.
:::

### A larger guidance strength $w$ raises agreement with $y$ and lowers variety
::: widget cfg-guide {"mode":"strength"}
:::

::: keypoint
A larger $w$ makes the designs agree more with $y$ and vary less.
They also drift to the edge of the data, ==where no measured label vouches for them==.
:::

::: note
Why "classifier-free": the guided run behaves as if a classifier $p(y\mid x)\propto p(x\mid y)/p(x)$ — the wide bar's formula — pushed the samples with strength $w$, yet no classifier is ever trained; the two predictions imply it (derivation: the next slide). "Look high-score" means that implied classifier puts the design on the high-score side, $p(\text{high}\mid x)>0.5$; "spread" is the samples' standard deviation per coordinate. Numbers: 120 runs each of the probability-flow ODE with the exact scores, 80 steps. $w=0$: 83% look high-score, spread 0.57, centre $x_1=0.78$ — the high-score group itself, $\mathcal N((0.9,0.25),0.55^2I)$, overlap included. $w=3$: 100%, spread 0.42, centre 1.52 — past the group's centre, toward its far edge. Its risk is G3's: asking harder for a $y$ the data cannot vouch for. DDOM uses strong guidance on purpose, to push past the data's best label; the right panel shows the price — the designs leave the region the data cover. It is the trade text-to-image models make between following the prompt and variety.
:::

### Classifier-free guidance implies a classifier that it never trains
{math: compact}

**The training** gives $\epsilon_\theta(x_t,t,y)$ and, by dropping $y$ at random, $\epsilon_\theta(x_t,t,\varnothing)$.\
**The score** $\nabla\log p_t$ is the gradient of the log density of designs at noise level $t$.\
A network that predicts the added noise estimates it, since $\epsilon_\theta\approx-\sqrt{1-\bar\alpha_t}\,\nabla\log p_t$.\
**The guided prediction**, rewritten as scores, one step per line:

$$\begin{aligned}
\hat\epsilon&=(1+w)\,\epsilon_\theta(x_t,t,y)-w\,\epsilon_\theta(x_t,t,\varnothing) && \text{the guided prediction}\\
&\step{1}{\approx-\sqrt{1-\bar\alpha_t}\,\big[(1+w)\nabla\log p_t(x_t\mid y)-w\,\nabla\log p_t(x_t)\big]} && \step{1}{\text{each prediction as a score}}\\
&\step{2}{=-\sqrt{1-\bar\alpha_t}\,\big[\nabla\log p_t(x_t)+(1+w)\,\nabla\log p_t(y\mid x_t)\big]} && \step{2}{\text{Bayes: }p(y\mid x)\propto p(x\mid y)/p(x)}
\end{aligned}$$

::: reveal
::: keypoint
Classifier guidance adds $s\,\nabla\log p_\psi(y\mid x_t)$ with a separately trained classifier instead.
In both, each noise level's guided score is the score of a tilted distribution.
The full sampler need not draw from the final tilted distribution, even with exact scores.
:::
:::

::: note
Until 2026-12-09 this was an appendix slide. The tilted distribution at each noise level is $p_t(x)\,p_t(y\mid x)^{\text{strength}}$. Bradley & Nakkiran (2024, "Classifier-Free Guidance is a Predictor-Corrector") show that CFG with DDPM or DDIM does not generate the $\gamma$-powered distribution.
:::

### DDOM — a conditional diffusion model serves as the inverse map
{sub: “Diffusion Models for Black-Box Optimization” · Krishnamoorthy, Mashkaria & Grover · ICML 2023}

::: paper
- Why it is here | It keeps every mode of Act 1's inverse.
- What it is | It is a UCLA paper that brought diffusion to offline MBO.
- Why it matters | It matched the best forward methods.
:::

::: flow
- **Reweight** | the data by MINs' weights
- **Train** | a model of $x$ given $y$ that drops $y$ at random
- !**Generate** | condition on the dataset's best $y$, with strong classifier-free guidance
:::

::: figure ddom-modes | 920
On a three-mode toy problem, the reverse trajectory splits into all three modes.
The samples' mean value climbs to the optimum.
{p}(Krishnamoorthy et al., 2023)
:::

::: keypoint
DDOM keeps the one-to-many inverse with no surrogate, and it asks only for the best label it has seen.
:::

::: note
Whether samples exceed the best label is for the evaluation to say. Source alignment: Part 2 pp. 30–34. Reported numbers: the reweighting ablation (normalised) gives D'Kitty $0.926\to0.930$, Ant $0.888\to0.960$, TFBind8 $0.957\to0.971$, so improvements are task dependent; on six Design-Bench tasks with a budget of 256, DDOM has the best mean rank, $2.8$, against COMs' $3.7$ and gradient ascent's $3.5$. GTG and RGD measure themselves against it.
:::

### GTG — the condition is a path of improvement, not a point
{sub: “Guided Trajectory Generation with Diffusion Models for Offline Model-based Optimization” · Yun, Yun, Lee & Park · NeurIPS 2024 · our lab}

::: paper
- Why it is here | It is our lab's G3 method, with a richer condition.
- What it is | It diffuses paths toward higher scores.
- Why it matters | It beat strong baselines on Design-Bench.
:::

::: flow
- **Build** | synthetic trajectories through the data toward higher scores, with a locality bias
- **Train** | a diffusion model that generates whole trajectories, conditioned on their score
- !**Sample** | classifier-free guidance toward a high score, with a context from the data filled in
:::

::: cols
::: col The condition
A trajectory carries a **direction**, from where the data are toward where they are not.\
Its steps are improvements, not time or denoising steps.
:::
::: col.accent The proxy
A proxy only **filters** the final candidates.\
It never steers the sampler, so GTG stays at G3.
:::
:::

::: note
GTG beat strong baselines on Design-Bench and its practical variants. From the paper: the model is trained on $\log p_\theta(\tau\mid y(\tau))$ with $y(\tau)$ the sum of the trajectory's scores; at sampling, "inpainting the C context data points of the trajectory with $\tau_{\text{ctx}}$, a subtrajectory sampled from $D_{\text{traj}}$", with guidance weight $\omega=1.2$; "we select top-Q samples in terms of the predicted score from the proxy".
:::

### Wind-farm layouts — a conditional generator inside a measured loop
{sub: “Wind Farm Layout Optimization with Diffusion Models” · Shin, Yun, Yun, Woo, Lim & Park · KDD 2025 · our lab}

::: paper
- Why it is here | It takes G3 to turbines on a real site.
- What it is | It is our lab's diffusion model of layouts.
- Why it matters | It beat state-of-the-art layout methods.
:::

::: flow | | | loop: add the measured layouts
- **Train** | a conditional diffusion model of layouts, with a graph-network denoiser
- **Sample** | at high annual energy production, for the wind scenario at hand
- **Repair** | local search fixes layouts that break the site's constraints
- !**Evaluate** | score the new layouts
:::

::: keypoint
This is G3 on a real design problem, with ==Lecture 4's loop closed==.
Every round is measured and added to the data, so the method is not strictly offline.
:::

### G3 gains many modes from one model and risks extrapolation in $y$
::: cols c3
::: col Assumption added
The generator **generalises to the score you ask for**.\
That score is usually the best in the data, or beyond it.
:::
::: col.accent What it solves
One model gives many modes and diverse candidates.\
DDOM needs no separate forward surrogate.
:::
::: col.red What it leaves
G3 extrapolates in $y$ past the data.\
MINs bounds it with a forward model.\
DDOM asks only for the best label seen.
:::
:::

::: note
MINs searches over $(y,z)$ through the generator and a forward model. The wind-farm loop bounds the extrapolation differently: it measures every round.
:::

### The best candidate distribution near the generator is an exponential tilt
**The KL-regularised problem** seeks the best average estimate $\hat f$ that stays close to the generator $p$:

$$q^\star=\argmax_{q\,\ll\,p}\ \E_q\big[\hat f(x)\big]-\frac1\beta\,D_{\mathrm{KL}}(q\,\|\,p)\qquad\Longrightarrow\qquad \hl{q^\star(x)=\frac{p(x)\,e^{\beta\hat f(x)}}{Z_\beta}}\quad (\beta>0,\ Z_\beta<\infty)$$

This KL, averaged over the search $q$, keeps ==$q$ where the generator lives==.

::: reveal
**The derivation**, one step per line:

$$\begin{aligned}
\E_q[\hat f]-\tfrac1\beta D_{\mathrm{KL}}(q\|p)&=\tfrac1\beta\,\E_q\Big[\log\frac{p\,e^{\beta\hat f}}{q}\Big] && \text{one log}\\
&\step{1}{=\tfrac1\beta\big[\log Z_\beta-D_{\mathrm{KL}}(q\,\|\,q^\star)\big]} && \step{1}{\text{divide inside the log by }Z_\beta}\\
&\step{2}{\le\tfrac1\beta\log Z_\beta} && \step{2}{\text{equal only at }q=q^\star}
\end{aligned}$$
:::

::: reveal
::: cols
::: col The two ends of $\beta$
$q^\star$ is the generator itself as $\beta\to0$.\
$q^\star$ moves to the generator's best designs as $\beta$ grows.
:::
::: col.accent What it regularises
It regularises ==where we search, not what we believe==.
:::
:::
:::

::: note
Lecture 5's COMs changed the predictor, and this KL limits how far the candidates move. This KL is averaged over the search $q$, not the data: it charges $q$ wherever $q$ goes and $p$ does not. The KL to $q^\star$ is zero only at $q=q^\star$, so the tilt is the unique optimum of this problem. The concentration as $\beta$ grows holds under suitable conditions, and it is a statement about the target distribution, not about what a search algorithm returns. The next slide asks which methods this view helps to read, and which it does not.
:::

### The KL view explains some methods exactly and others not at all
::: table center
| method | relation to $q^\star\propto p\,e^{\beta\hat f}$ |
|---|---|
| CbAS (G2) | its target is exactly $q^\star$ with $\hat f=\log P(S\mid x)$ and $\beta=1$, fitted with the other KL direction |
| guidance (G3, G4) | each noise level's score is that of a tilted $p_t$, but the full run need not sample the final tilted distribution |
| DiBO {p}(ICML 2025, our lab) | the tilt **is** the method: online BO that samples $p\cdot e^{\beta\,\mathrm{UCB}}$ with a fine-tuned diffusion model |
| MINs, GFlowNet, BootGen | **not this problem**: a constrained query over $(y,z)$, a reward-proportional sampler with no generator prior, and rank weights with bootstrapping |
:::

::: keypoint
The KL view is a lens for some methods, not a common objective for all.
An exact $q^\star$ does not mean that a sampler draws from it exactly.
A tilt by a conservative or pessimistic estimate combines this view with Lecture 5.
:::

### A hard tilt moves mass to where the estimate is wrong, as in Lecture 5
::: widget kl-tilt {"try":"Drag β","tryAt":"bar"}
The data are Lecture 5's fifteen designs, with the hidden $f$.
The generator is a smoothed copy of the data with a thin tail.
Drag β, then press → to tilt by Lecture 5's pessimistic $\mu-2\sigma$ instead.
:::

::: keypoint
The KL is ==an average, not a bound on each design==, so it does not limit how far any one design moves.
A hard tilt moves the mass to where the generator has a thin tail and the estimate is wrong.
:::

::: note
By the surrogate: average true value $1.52$ at $\beta=0$ (the data's average), $1.90$ at $\beta=2$, $1.49$ at $\beta=3$ when the mode jumps to $x=10$, $0.15$ at $\beta=5$. By $\mu-2\sigma$: $2.00$ at $\beta=2$ and $2.43$ at $\beta=8$ — the best design in the data — with under $1\%$ of the mass past $x=6$ at every $\beta$; the price is that it cannot go past the data either. The generator: a Gaussian kernel density of the designs (bandwidth $0.5$) with $0.5\%$ of its mass spread uniformly.
:::

### G4 — a separate model's gradient steers each denoising step
{sub: classifier guidance · “Diffusion Models Beat GANs on Image Synthesis” · Dhariwal & Nichol · NeurIPS 2021}

::: paper
- Why it is here | It is G4's mechanism, a **separate** model that steers each step.
- What it is | It adds a classifier's gradient to each step.
- Why it matters | It made diffusion beat GANs on ImageNet.
:::

**Classifier guidance**, Bayes' rule for scores with a classifier $p_\psi$ trained on noisy inputs:

$$\nabla_{x_t}\log p_t(x_t\mid y)=\nabla_{x_t}\log p_t(x_t)+\nabla_{x_t}\log p_\psi(y\mid x_t)$$

::: cols wide-r
::: col
**A regression surrogate** $\hat f_t$, trained on noisy designs, defines the candidate distribution at each noise level, $q_t(x)\propto p_t(x)\,e^{s\hat f_t(x)}$, and its score splits in two:

$$\nabla\log q_t=\underbrace{\nabla\log p_t}_{\text{the generator's pull}}+\;s\,\underbrace{\nabla\hat f_t}_{\text{the surrogate's push}}$$

::: reveal
::: keypoint
This **direct** form is ==gradient ascent on the surrogate, interleaved with denoising==.
:::
:::
:::
::: col
::: figure guidance-scale | 420
The left panel uses scale 1, and the right one scale 10.
{p}(Dhariwal & Nichol, 2021)
:::
:::
:::

::: note
Lecture 5's optimiser now runs inside the sampler. "Density scores" are gradients of log-densities, not performance scores; the classifier's term is scaled by $s$. $\nabla\log q_t$ is a score at each noise level — not a guarantee that the whole denoising run samples the final tilted distribution. Source alignment: Part 1 pp. 38–39 (controllable generation; the paper's Figure 3, FID 33.0 at scale 1 and 12.0 at scale 10). The surrogate $\hat f_t$ must be trained on noisy designs $x_t$. Defining $q_t$ directly avoids treating $e^{\hat f}$ as a normalised $p(y\mid x)$. Even with exact scores, the guided run need not sample the final tilted distribution (Bradley & Nakkiran, 2024). G4 in general: performance information modifies the sampling process — by a gradient on the sample (classifier or energy guidance) or by setting the guidance strength (RGD). After this paper guidance became the standard steering dial.
:::

### Too much guidance pulls samples off the valid set
::: widget manifold-search {"mode":"g4","try":"Drag s","tryAt":"bar"}
This is Session 1's thin-curve problem, sampled with direct guidance.
Prediction and truth stay close on the valid samples as $s$ grows.
==The failure here is validity==, because the surrogate's gradient off the curve pulls samples out.
:::

::: note
Numbers behind the picture (150 samples; averages over the **valid** samples only, predicted / true): $s=0$: 87% valid, $0.68/0.68$ — the data's; $s=1$: 83%, $0.91/0.90$; $s=1.5$: 74%, $0.97/0.96$; $s=2$: 63%, $1.00/0.99$; $s=3$: 37%, $0.95/0.98$; $s=4$: 19%, $0.83/0.98$. In this example the surrogate is accurate on the curve near the data; what grows with $s$ is the share of samples that are not designs. The sampler stands in for a diffusion model: annealed Langevin dynamics on a kernel density of the data, whose noise-conditional score is exact, plus $s\nabla\hat f$.
:::

### RGD — the proxy sets only the guidance strength
{sub: “Robust Guided Diffusion for Offline Black-Box Optimization” · Chen, Beckham, Liu, Liu & Pal · TMLR 2024}

::: paper
- Why it is here | It is G4's second mechanism, a proxy that sets the **strength**.
- What it is | It is an offline-MBO paper on diffusion of the DDOM kind.
- Why it matters | It reported state-of-the-art results on Design-Bench.
:::

::: cols
::: col Proxy-enhanced sampling
The sampler uses **classifier-free** guidance, with no proxy gradient on $x$.\
The proxy chooses only the guidance **strength** $w$, so that the denoised sample scores higher.
:::
::: col.accent Diffusion-based proxy refinement
The proxy is refined toward the diffusion model's own $p(y\mid x)$.\
The proxy and the generator then agree where the proxy would otherwise over-promise.
:::
:::

::: keypoint
Lecture 5 says that the proxy is unreliable off the data.
RGD ==shrinks what the proxy controls== to one scalar per step and corrects it with the generator.
That reduces the exposure, but it does not make the proxy right.
:::

::: note
The strength update is the paper's Eq. 8: $w$ is optimised by gradient ascent on the proxy's score of the predicted clean sample. It builds on proxy-free conditional diffusion of the DDOM kind. RGD reports state-of-the-art results across Design-Bench tasks.
:::

### Guided discrete diffusion carries G4 to sequences and graphs
::: cols
::: col NOS / LaMBO-2 {p}(Gruver et al., NeurIPS 2023)
::: paper
- Why it is here | It guides **continuous hidden states**, because sequences have no gradient.
- What it is | It is an NYU and Genentech paper inside a laboratory BO loop.
- Why it matters | Its antibody designs were made and measured for binding.
:::
:::
::: col.accent Road-network layouts {p}(Yun et al., WSDM 2026 · our lab)
::: paper
- Why it is here | It applies G4 to our lab's own problem, a city's road layout.
- What it is | It is a **guided discrete diffusion** model of road networks.
- Why it matters | It carries guidance to city-scale networks.
:::
:::
:::

::: keypoint
G4 travels to sequences and graphs wherever there is a continuous place for the gradient.
:::

::: note
NOS comes from NYU and Genentech's Prescient Design; it runs inside LaMBO-2, a Bayesian-optimisation loop with laboratory rounds. It is an application, not offline MBO. The road-network model generates urban layouts for a given traffic pattern; it carries guidance from vectors and sequences to graphs, the same intervention point on a new kind of design.
:::

### G4 gains a dial at sampling time, and exploitation grows with the dial
::: cols c3
::: col Assumption added
The performance information is right where the sampler goes.\
It is a gradient at every noise level, or a proxy's ranking for the strength.
:::
::: col.accent What it solves
One trained generator serves any objective at sampling time.\
A dial sets how hard to push.
:::
::: col.red What it leaves
Exploitation and invalid samples grow with the strength.\
A limited proxy or a pessimistic estimate reduces the exposure, but neither removes it.
:::
:::

::: note
The limited proxy is RGD's; the pessimistic estimate is Lecture 5's. Both depend on their own estimates.
:::

### Check — which intervention point each method uses
{q: 4}

::: quiz DDOM samples a conditional diffusion model with classifier-free guidance at the dataset's best score.<br>RGD lets a proxy choose the guidance strength.<br>Which statement is right?
- Both are G4, because both use guidance
- =DDOM is G3 with only its training labels, and RGD adds a G4 element limited to one scalar
- RGD is more exposed to surrogate exploitation than plain classifier guidance
- DDOM extrapolates safely, because a diffusion model has no tails
Classifier-free guidance strengthens a condition that the model learned from labels, which is a G3 intervention.
G4 means that a separate model of performance steers the sampler.
RGD lets the proxy set only the strength $w$, far less than a gradient on every coordinate of $x$.
DDOM's samples still need evaluation, because strong guidance toward the best label can still leave the data.
:::

## Closing
{short: CLOSING}

A performance signal can enter at four places, and Lecture 5's tools apply at each.

### The four interventions differ in where the signal enters and what it leaves
::: table center
|   | **G1 · coordinates** | **G2 · distribution** | **G3 · condition** | **G4 · sampler** |
|---|---|---|---|---|
| in depth | latent search | CbAS | MINs, DDOM | classifier guidance, RGD |
| the signal enters | the search over codes | the refit's weights | the requested $y$ | the sampling process |
| plausibility from | the decoder | the prior ratio | the generator | the generator's pull |
| what it leaves | invalid decodes and an exploitable predictor | the success model's errors | extrapolation in $y$ | invalid samples and exploitation that grow with strength |
| Lecture 5's tool there | LCOMs on the codes | a pessimistic $P(S\mid x)$ | a forward check as in MINs, or a measurement | a limited proxy as in RGD, or pessimistic guidance |
| our lab | none | BootGen · Genetic GFN | GTG · wind farms | road networks |
:::

::: keypoint
The intervention points are not rivals, and a method can combine them.
BootGen is G2 and G3, and RGD is G3 with a G4 knob.
==The KL view== connects several of them as a lens, not as their common objective.
:::

### Lecture 5 addressed reliability, and this lecture addressed validity
Lecture 5 closed on three questions, and the two lectures answer different ones.

::: cols c3
::: col Performance
*Is the design good?*\
Both lectures pursue the objective.
:::
::: col.accent Validity
*Is the design possible at all?*\
==This lecture== gets plausibility from the generator and feasibility from a decoder or a check.
:::
::: col Reliability
*Can the prediction be trusted?*\
==Lecture 5== answers with conservatism, uncertainty and knowledge wherever a surrogate enters.
:::
:::

::: keypoint
A generator proposes, a careful model ranks, and only an evaluation decides.
BootGen selects with a proxy and is evaluated afterwards.
The wind-farm loop adds evaluations to the data while it optimises.
:::

::: note
The careful model is conservative or uncertainty-aware, as in Lecture 5. The source's motto: generate to stay plausible, score with care, measure to settle.
:::

### Diffusion Policy generates a sequence of actions instead of a design
{sub: “Diffusion Policy: Visuomotor Policy Learning via Action Diffusion” · Chi et al. · RSS 2023}

::: paper
- Why it is here | It generates **actions**, not designs.
- What it is | It is a robotics paper trained on demonstrations.
- Why it matters | It is now a standard policy class in robot learning.
:::

An **action sequence**, conditioned on recent observations, replaces the static design.\
The robot executes a few actions, observes again and generates anew.

::: figure diffusion-policy-loop | 820
The loop alternates generating from observations with executing.
The denoising steps happen inside one decision, not in physical time.
:::

::: keypoint
A sequence keeps different demonstrated ways around an obstacle as different **modes**.
A loop that executes a little and re-plans anticipates **feedback and MPC** in Lectures 9 to 11.
:::

::: note
This is imitation, not reward-based RL: the objective is the demonstrator's actions. Paper: https://arxiv.org/abs/2303.04137. Columbia, Toyota Research Institute and MIT. Chi, Feng, Du, Xu, Cousineau, Burchfiel & Song. Trained with the diffusion noise-prediction loss on demonstrations. The 46.9% is the paper's average improvement over the prior state of the art across 12 tasks from four benchmarks.
:::

### A generator and a performance model return as policy and value from Lecture 7
::: table center
|   | **Lecture 5** | **Lecture 6** |
|---|---|---|
| the model | a performance model $\hat f(x)$ | a generator $p(x)$ or $p(x\mid y)$, plus a performance model |
| the decision | search $\hat f$ carefully | search, refit, condition or steer the generator |
| what it secures | grounds for trusting a prediction | plausible, diverse candidates |
:::

::: reveal
::: cols
::: col A model of how good · *value*
Lectures 7 and 8 learn how good each decision is, $Q(s,a)$, and act by maximising it.\
They meet Lecture 5's hazard, because the policy exploits $Q$ where $Q$ is wrong.
:::
::: col.accent A model of what to propose · *policy*
Lecture 10 samples actions from a learned policy $\pi_\theta(a\mid s)$.\
The two models are usually trained together.
:::
:::
:::

::: reveal
::: small
Lectures 3 and 4 covered static design choices, experiments that buy information and inference over time.
Lecture 7 onward lets the current action change the next state and the future reward.
The decision is then optimised over that whole sequence.
:::
:::

### Notation — the symbols of Session 1
{sub: and where they differ from Lectures 2 and 3}

::: table center
| Symbol | Meaning | Symbol | Meaning |
|---|---|---|---|
| $x$, $y$, $z$; $\mathcal X_{\text{valid}}$ | design, score, code; valid set | $p_{\text{data}}$, $\mathcal D$, $N$; $a$, $b$ | data distribution, sample, size; any two |
| $p_\theta(x)$, $p(z)$ | generator, code prior | $p_\theta(x\mid z)$; $q_\phi(z\mid x)$, $\phi$ | decoder; encoder, its weights |
| $D_{\mathrm{KL}}$, $\mathrm{ELBO}$, $\mathcal L$ | KL, evidence bound, objective | $\mu$, $\sigma$, $\epsilon$; $\hat x_\theta$; $f^{-1}_\theta$ | encoder outputs, noise; decoding; inverse |
| $W$, $b$, $\Sigma$; $\lambda$; $\beta$ | decoder, spread; eigenvalue; KL weight | $x_{0:T}$; $\beta_t$, $\alpha_t$, $\bar\alpha_t$ | the chain; noise schedule |
| $\epsilon_\theta$, $\mu_\theta$, $\sigma_t$; $\tilde\mu_t$, $\tilde\beta_t$ | denoiser; forward posterior | $L_T$, $L_{t-1}$, $L_0$ | the ELBO's terms |
| $S$, $P(S\mid x)$; $\hat y$ | success, its probability; predictor | $\gamma$, $\gamma_t$, $Q$, $N$ | target, bar, quantile, draws |
| $p(x\mid\theta)$, $q(x\mid\phi)$, $w_i$ | CbAS's prior, search model, weights | $\hat f_\psi$, $y^\dagger$, $\tilde x_j$, $\tilde y_j$ | BootGen's proxy, request, pair |
| $R$, $Z$, $F_\theta$, $\tau$, $s$, $s_0$ | GFlowNet's reward, sum, flow, path | $L$, $K$ | BootGen's draws, kept designs |
:::

::: note
Clashes to say aloud. β is the VAE's KL weight and the diffusion noise schedule β_t, and in Session 2 the tilt's strength. φ is the VAE encoder's weights and CbAS's search model; ψ is BootGen's proxy and, in Session 2, the classifier, so that φ is not used twice more. 𝓛 is the VAE objective, which is maximised, and the diffusion and GFlowNet losses, which are minimised. ε is the diffusion noise and GFlowNet's smoothing constant; N is the dataset size and CbAS's draws per round; s is GFlowNet's state; Q is CbAS's quantile; L is BootGen's draw count and, with a subscript, a term of diffusion's ELBO; μ and σ are the encoder's outputs and, with a subscript, the reverse step's. Jensen's slide uses w for its variable, and CbAS uses w_i for its weights. The generator is p_θ(x) in Act 2 and p(x|θ) or p(x) in CbAS. The inverse map of Act 1 is f⁻¹_θ, and MINs calls it g in Session 2.
:::

### Notation — the symbols of Session 2
{sub: and where they differ from Lectures 5 and 7}

::: table center
| Symbol | Meaning | Symbol | Meaning |
|---|---|---|---|
| $p_\theta(x\mid y)$, $z$ | conditional generator, code | $g$, $p_g$ | MINs' inverse map, its distribution |
| $p(y)$, $p_D(y)$ | wanted and data shares | $N_y$, $K$, $y^*$ | bin count, pseudo-counts, best score |
| $w_i$; $\hat f$ | MINs' weights; forward model | $\tilde y$, $\tilde z$, $\epsilon_1$, $\epsilon_2$ | query, thresholds |
| $\epsilon_\theta(x_t,t,y)$, $\varnothing$ | conditional prediction, no condition | $w$, $\hat\epsilon$ | guidance strength, guided prediction |
| $p_t$, $\nabla\log p_t$ | noisy density, its score | $p_\psi$, $s$; $\hat f_t$, $q_t$ | classifier, scale; noisy surrogate, target |
| $q^\star$, $\beta$, $Z_\beta$ | tilt, strength, normaliser | $e^{\beta\,\mathrm{UCB}}$; $p(w\mid D)$ | DiBO's factor; weight posterior |
| $\pi_\theta(a\mid s)$, $Q(s,a)$ | Lecture 7's policy and value | $\mu\pm\kappa\sigma$ | Lecture 5's bounds |
:::

::: note
Clashes to say aloud. w is the guidance strength, MINs' weights w_i and the model weights of p(w|D). β, already the KL weight and the noise schedule, is now the tilt's strength in q* ∝ p·e^{βf̂}. K is MINs' pseudo-counts after BootGen's kept designs; ε with subscripts is MINs' thresholds; s is the guidance scale and Lecture 7's state; Q is Lecture 7's value after CbAS's quantile; μ and σ are Lecture 5's predictive mean and spread. The inverse map is g in MINs and f⁻¹_θ in Act 1, the source's names. The guided-score slides write ε_θ(x_t,t,∅) for the unconditional prediction, and RGD's strength is the same w.
:::

### A generator decides where to look, and a performance model decides what to trust.
{layout: standout}

The signal can enter at four places.\
Lecture 5 comes with every surrogate that enters.\
A measurement still has the last word.

### Questions?
{layout: standout}

**A generator gives plausibility, not evidence**, so the performance signal still needs Lecture 5's care.\
**Ask where the signal enters**, because that is where it can be exploited.
