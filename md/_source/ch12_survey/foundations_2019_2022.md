# Offline RL foundations (2019–2022): verified contributions, equations and facts

Prepared 2026-12-02 for lecture slides. Every item below was checked against the paper itself.

## 0. How this was verified, and what the labels mean

- **Source read.** For each paper the arXiv PDF (latest version, listed per paper) was downloaded and read as text; titles, authors and "Comments" were cross-checked against the arXiv API record. Equation, theorem, figure and table numbers are those of the **arXiv version named**; a conference camera-ready can number differently.
- **Venue.** Marked *(footer)* when the PDF itself prints the venue, *(arXiv comment)* when the arXiv record says so, *(via refs)* when confirmed only through a later paper's reference list.
- **UNVERIFIED** marks anything I could not find in the paper text. OpenReview was behind a browser check and was not opened.
- **Quotations.** Verbatim quotation is kept to one sentence fragment (item (n), as requested for COMs). Elsewhere the paper's own *terms* are given in italics with the section where the defining sentence sits, so the exact wording can be lifted from the PDF when a slide needs it.
- **Notation.** $\pi_\beta$ or $\mu$ = behaviour policy, $\mathcal D$ = dataset, hats = learned quantities. Each paper's own symbols are kept.

---

## 1. BCQ — Fujimoto, Meger, Precup

- **Title.** Off-Policy Deep Reinforcement Learning without Exploration. ICML 2019 *(arXiv comment)*. arXiv:1812.02900 (v3, 10 Aug 2019).
- **Problem named.** *Extrapolation error* (Intro and §3): unseen state-action pairs are given unrealistic values because the data distribution of the batch does not match the distribution induced by the policy being evaluated. §3 lists three causes: *absent data*, *model bias* (Eq. 4, the sampled Bellman operator), *training mismatch*.
- **Core update.**
  - Tabular BCQL (Eq. 10): the max in the Q-learning target is restricted to $a'$ such that $(s',a')\in\mathcal B$.
  - Policy (Eq. 11):
    $$\pi(s)=\operatorname*{argmax}_{a_i+\xi_\phi(s,a_i,\Phi)} Q_\theta\big(s,\,a_i+\xi_\phi(s,a_i,\Phi)\big),\qquad \{a_i\sim G_\omega(s)\}_{i=1}^{n}.$$
  - Perturbation model (Eq. 12): $\phi\leftarrow\operatorname*{argmax}_\phi\sum_{(s,a)\in\mathcal B}Q_\theta\big(s,a+\xi_\phi(s,a,\Phi)\big)$.
  - Target (Eq. 13):
    $$y=r+\gamma\max_{a_i}\Big[\lambda\min_{j=1,2}Q_{\theta'_j}(s',a_i)+(1-\lambda)\max_{j=1,2}Q_{\theta'_j}(s',a_i)\Big].$$
- **Component added.** A learned state-conditioned generative model of the batch actions (conditional VAE $G_\omega$), a small perturbation network $\xi_\phi$ with output in $[-\Phi,\Phi]$, and two Q-networks (four networks in all).
- **Solves.** Stable value estimates and a policy that matches or beats the behaviour policy in all four batch settings with one set of hyperparameters (Fig. 2, Fig. 3). Theorems 1–4: in a finite deterministic MDP with a *coherent* batch, BCQL converges to the optimal batch-constrained policy.
- **Leaves open.** The guarantee is for deterministic finite MDPs. The constraint is on closeness to the data *distribution*; BEAR (§4, and Fig. 5) shows BCQ tracks behaviour cloning and fails on random data. BRAC (§4.5) finds BCQ consistently worse than explicit divergence regularisation.
- **Figure to redraw.** **Figure 1**: 2×3 grid on Hopper-v1. Top row: return against time steps (up to 1e6) for the behavioural DDPG agent and the off-policy DDPG agent in *final buffer*, *concurrent*, *imitation*. Bottom row: the corresponding value estimates, with the true (Monte Carlo) value as a dotted line. One picture: same data, same algorithm, large gap, diverging estimate.
- **Headline result.** MuJoCo (Hopper-v1 and others), four batch tasks (final buffer, concurrent, imitation, imperfect demonstrations = 100k expert transitions with 0.3 random-action probability and $\mathcal N(0,0.3)$ noise). BCQ is the only method that matches or beats the behaviour policy in every task; BC is best only on pure imitation. Results are learning curves (Fig. 2), not a table.
- **Hyperparameters.** $n=10$ sampled actions, $\lambda=0.75$ (Appendix G / Supplementary); VAE latent dimension = 2 × action dimension, latent clipped to $[-0.5,0.5]$ at inference. **$\Phi=0.05$ is UNVERIFIED in the paper text** (it is the value in the authors' code; the paper's ablation, Fig. 7, varies $\Phi$).

## 2. BEAR — Kumar, Fu, Tucker, Levine

- **Title.** Stabilizing Off-Policy Q-Learning via Bootstrapping Error Reduction. NeurIPS 2019 *(footer)*. arXiv:1906.00949 (v2).
- **Problem named.** *Bootstrapping error* (abstract, §4): the backup bootstraps from *out-of-distribution (OOD) actions*, and the error accumulates through the Bellman operator. §4 gives $\zeta_k(s,a)\le\delta_k(s,a)+\gamma\max_{a'}\mathbb E_{s'}[\zeta_{k-1}(s',a')]$.
- **Core objective.** Distribution-constrained backup (Def. 4.1): $T^{\Pi}Q(s,a)=\mathbb E\big[R(s,a)+\gamma\max_{\pi\in\Pi}\mathbb E_{P(s'|s,a)}[V(s')]\big]$, $V(s)=\max_{\pi\in\Pi}\mathbb E_\pi[Q(s,a)]$. Policy improvement (Eq. 1):
  $$\pi_\phi:=\max_{\pi\in\Delta_{|S|}}\ \mathbb E_{s\sim\mathcal D}\,\mathbb E_{a\sim\pi(\cdot|s)}\Big[\min_{j=1..K}\hat Q_j(s,a)\Big]\quad\text{s.t.}\quad \mathbb E_{s\sim\mathcal D}\big[\mathrm{MMD}(\mathcal D(s),\pi(\cdot|s))\big]\le\varepsilon .$$
  Sampled MMD (unnumbered, §5): $\mathrm{MMD}^2=\frac1{n^2}\sum_{i,i'}k(x_i,x_{i'})-\frac2{nm}\sum_{i,j}k(x_i,y_j)+\frac1{m^2}\sum_{j,j'}k(y_j,y_{j'})$. Target (Alg. 1, line 5) uses the same $\lambda$-weighted min/max as BCQ.
- **Component added.** A fitted behaviour model $\pi_{\text{data}}$ (tanh-Gaussian, Appendix D) to draw the data-side samples for MMD; an ensemble of $K$ Q-functions; a Lagrange multiplier $\alpha$ updated by dual gradient descent.
- **Solves.** Robust learning across random, medium-quality and optimal data, where BCQ only handles expert-like data (Figs. 3, 5). Theory: Thm 4.1 bounds $\lim_k\mathbb E_{\rho_0}|V^{\pi_k}-V^*|$ by a concentrability term $C(\Pi)$ plus a suboptimality term $\alpha(\Pi)$; Thm 4.2 bounds $C(\Pi_\varepsilon)$ for the support set $\Pi_\varepsilon=\{\pi:\pi(a|s)=0\text{ whenever }\beta(a|s)<\varepsilon\}$.
- **Leaves open (paper's own §7).** Performance can still degrade in long runs (no early-stopping rule); action constraints can be over-conservative compared with constraining state distributions; a theoretically robust support-matching method in high-dimensional continuous actions is left to future work. BRAC later reports that with the recommended $\varepsilon$ the multiplier keeps growing, so the MMD constraint is almost never satisfied.
- **Figure to redraw.** Two candidates. **Figure 1** (the divergence picture, see (g)). **Figure 2**: a gridworld with start S top-left and goal G bottom-left, behaviour policy heading to the bottom-right with ε-greedy noise; three rows of Q-error maps for unconstrained backup, distribution-constrained backup, and backup constrained to the behaviour policy (policy evaluation). Dark = high error.
- **Headline result.** HalfCheetah-v2, Walker2d-v2, Hopper-v2, Ant-v2 (plus Humanoid-v2, Fig. 4), 1e6 transitions per dataset, 5 seeds, learning curves only. Medium-quality data: BEAR beats BCQ and naive TD3 by large margins (Fig. 3); BCQ tracks BC.
- **Hyperparameters.** $\varepsilon=0.05$; MMD samples $n\approx4$–5 (Alg. 1 says 1–10; Fig. 6b: 4 beats 10); Laplacian kernel $\sigma=10$ (Cheetah, Ant, Hopper), 20 (Walker); Lagrange learning rate 1e-3, $\log\alpha$ clipped to $[-5,10]$; MMD computed on pre-tanh actions. **$K$ and $p$ are not stated in the passages read — UNVERIFIED in BEAR itself**; BRAC (§2) states BEAR's implementation uses $k=4$ with the 0.75/0.25 min/max mixture.

## 3. BRAC — Wu, Tucker, Nachum

- **Title.** Behavior Regularized Offline Reinforcement Learning. arXiv:1911.11361 (v1, 26 Nov 2019). **arXiv only** — no venue on the arXiv record; IQL and TD3+BC cite it as an arXiv preprint.
- **Problem named.** Which of the design choices in recent offline RL methods actually matter (abstract, end of §1).
- **Core objective.** Penalised value (Eq. 5): $V_D^\pi(s)=\sum_{t\ge0}\gamma^t\,\mathbb E_{s_t\sim P_t^\pi(s)}\big[R^\pi(s_t)-\alpha D(\pi(\cdot|s_t),\pi_b(\cdot|s_t))\big]$.
  Critic (Eq. 6): $\min_{Q_\psi}\mathbb E_{(s,a,r,s')\sim\mathcal D,\ a'\sim\pi_\theta(\cdot|s')}\Big[\big(r+\gamma(\bar Q(s',a')-\alpha\hat D(\pi_\theta(\cdot|s'),\pi_b(\cdot|s')))-Q_\psi(s,a)\big)^2\Big]$.
  Actor (Eq. 7): $\max_{\pi_\theta}\mathbb E_{(s,a,r,s')\sim\mathcal D}\Big[\mathbb E_{a''\sim\pi_\theta(\cdot|s)}[Q_\psi(s,a'')]-\alpha\hat D(\pi_\theta(\cdot|s),\pi_b(\cdot|s))\Big]$.
- **Component added.** None new: a framework. $D\in\{$kernel MMD, KL (primal, with a cloned $\hat\pi_b$), KL (dual, discriminator), Wasserstein (dual)$\}$.
- **Solves / main finding.** See (f).
- **Leaves open.** Every variant needs a good hyperparameter set, and learned Q-values do not predict real performance (Fig. 7), so offline hyperparameter selection is unsolved (§4.6, §5).
- **Figure to redraw.** **Figure 5**: four environments × two rows (policy regularisation, value penalty); bars or curves for MMD / KL / KL-dual / Wasserstein, all at about the same height and all above the partially trained policy.
- **Headline result.** Ant-v2, HalfCheetah-v2, Hopper-v2, Walker2d-v2; partially trained SAC policy (return thresholds 1000, 4000, 1000, 1000) perturbed in five ways, 1M transitions each; grid search over policy learning rate and $\alpha$. Result is qualitative: simple variants (fixed $\alpha$, min of two Q's, any divergence) match or beat BEAR and beat BCQ.
- **Hyperparameters.** $k=2$ Q-networks with plain min; fixed $\alpha$ tuned per variant; best all-round variant in the paper is `kl_vp`.

## 4. AWR — Peng, Kumar, Zhang, Levine

- **Title.** Advantage-Weighted Regression: Simple and Scalable Off-Policy Reinforcement Learning. arXiv:1910.00177 (v3, 7 Oct 2019). **arXiv only** (cited as a preprint by IQL and TD3+BC).
- **Problem named.** An RL algorithm built only from supervised regression steps that can also use off-policy data (abstract, §1).
- **Core update (Algorithm 1).**
  $$V_k^{\mathcal D}\leftarrow\arg\min_V\ \mathbb E_{s,a\sim\mathcal D}\Big[\big\|\mathcal R^{\mathcal D}_{s,a}-V(s)\big\|^2\Big],\qquad
  \pi_{k+1}\leftarrow\arg\max_\pi\ \mathbb E_{s,a\sim\mathcal D}\Big[\log\pi(a|s)\,\exp\!\Big(\tfrac1\beta\big(\mathcal R^{\mathcal D}_{s,a}-V_k^{\mathcal D}(s)\big)\Big)\Big].$$
  Constrained problem Eqs. 5–6, Lagrangian Eq. 7, optimal policy Eq. 8, projection Eqs. 9–10 (Appendix A repeats them as Eqs. 30–39). Replay version Eqs. 13–16.
- **Component added.** A state-value baseline fitted by regression to returns in the replay buffer (TD($\lambda$) returns in practice), weight clipping at $\omega_{\max}$, a fixed temperature. No Q-function, no behaviour model.
- **Solves.** Competitive on Gym with simple supervised updates (Table 1: e.g. HalfCheetah-v2 9136 ± 184 against SAC 9297 ± 1206; Hopper-v2 3405 ± 121 against SAC 2769 ± 552; 5 seeds). Runs unchanged on static datasets (§5, Fig. 7), where it is comparable to BCQ and BEAR.
- **Leaves open (§6).** Not as sample-efficient as SAC/TD3 online; Humanoid-v2 well behind SAC (4996 against 8048). AWAC shows the Monte Carlo / TD($\lambda$) critic makes fine-tuning an order of magnitude slower.
- **Figure to redraw.** None is schematic. Algorithm 1 as a two-line box is the teaching object; **Figure 7** (static datasets: AWR against Demo, BC, BCQ, BEAR, PPO, TD3, SAC) is the offline evidence.
- **Hyperparameters (Appendix C).** $\beta=0.05$, $\lambda=0.95$ for TD($\lambda$), $\omega_{\max}=20$, buffer 50k, 200 value and 1000 policy gradient steps per iteration, batch 256, SGD with momentum 0.9.

## 5. AWAC — Nair, Gupta, Dalal, Levine

- **Title.** AWAC: Accelerating Online Reinforcement Learning with Offline Datasets. arXiv:2006.09359 (v6, 24 Apr 2021). **arXiv only** on the arXiv record.
- **Problem named.** Offline pre-training followed by online fine-tuning (§III): on-policy methods are slow, standard actor-critics lose their initialisation, and constrained offline methods improve too slowly online.
- **Core update.** Constrained improvement Eqs. 8–9: $\pi_{k+1}=\arg\max_{\pi}\mathbb E_{a\sim\pi(\cdot|s)}[A^{\pi_k}(s,a)]$ s.t. $D_{\mathrm{KL}}(\pi(\cdot|s)\|\pi_\beta(\cdot|s))\le\epsilon$. Closed form $\pi^*(a|s)\propto\pi_\beta(a|s)\exp\!\big(\tfrac1\lambda A^{\pi_k}(s,a)\big)$. Actor update (Eq. 13):
  $$\theta_{k+1}=\arg\max_\theta\ \mathbb E_{s,a\sim\beta}\Big[\log\pi_\theta(a|s)\,\exp\!\Big(\tfrac1\lambda A^{\pi_k}(s,a)\Big)\Big].$$
  Critic (Alg. 1, lines 6–7): $y=r(s,a)+\gamma\,\mathbb E_{s',a'}[Q_{\phi_{k-1}}(s',a')]$, $\phi\leftarrow\arg\min_\phi\mathbb E_{\mathcal D}[(Q_\phi(s,a)-y)^2]$.
- **Component added.** An off-policy Q-function trained by TD bootstrapping (with $a'\sim\pi$); still no behaviour model.
- **Solves.** Fast fine-tuning from prior data on dexterous manipulation with sparse binary rewards (pen, door, relocate; Fig. 4), a Sawyer push from random data (Fig. 7), three real robots (Fig. 6).
- **Leaves open.** IQL (Appendix C) reports AWAC overfits with many offline gradient steps and has weak offline initialisation on AntMaze (IQL Table 2: antmaze total 107.7 → 108.3 after fine-tuning). The critic still evaluates $a'\sim\pi$ at $s'$, so OOD queries are limited only implicitly through the actor.
- **Figure to redraw.** **Figure 3** — see (b).
- **Headline result.** Pen task solved in about 120K timesteps (about 20 minutes of interaction); door and relocate solved where most baselines fail (Fig. 4). Protocol: 25 human demonstrations plus 500 BC-policy trajectories per task, binary reward.
- **Hyperparameters.** $\lambda=0.3$ (manipulation), $\lambda=1.0$ (MuJoCo) (Appendix B). $Z(s)$ is dropped; Table I shows that weighting by an estimated $Z(s)$ made results worse (success after fine-tuning, use $Z$ / omit $Z$: pen 84% / 98%, door 0% / 95%, relocate 0% / 54%).

## 6. CRR — Wang et al. (brief)

- **Title.** Critic Regularized Regression. Ziyu Wang, Alexander Novikov, Konrad Żołna, Jost Tobias Springenberg, Scott Reed, Bobak Shahriari, Noah Siegel, Josh Merel, Caglar Gulcehre, Nicolas Heess, Nando de Freitas. NeurIPS 2020 *(footer)*. arXiv:2006.15134 (v3).
- **Objective.** Critic (Eq. 1): $\mathbb E_{\mathcal B}\big[D\big(Q_\theta(s_t,a_t),\,r_t+\gamma\mathbb E_{a\sim\pi(s_{t+1})}Q_{\theta'}(s_{t+1},a)\big)\big]$ (distributional critic). Actor (Eq. 2): $\arg\max_\pi\mathbb E_{(s,a)\sim\mathcal B}\big[f(Q_\theta,\pi,s,a)\log\pi(a|s)\big]$ with $f:=\mathbb 1[\hat A_\theta(s,a)>0]$ (Eq. 3, *binary*) or $f:=\exp(\hat A_\theta(s,a)/\beta)$ (Eq. 4, *exp*). Advantage estimates (Table 1): $\hat A_{\text{mean}}=Q(s,a)-\frac1m\sum_jQ(s,a^j)$, $\hat A_{\max}=Q(s,a)-\max_jQ(s,a^j)$, $a^j\sim\pi(\cdot|s)$.
- **Adds.** Nothing beyond an actor-critic: the filter $f$. $f:=1$ is BC; $\beta\to\infty$ in Eq. 4 is BC.
- **What it says about itself.** Filtered behavioural cloning, with the filter given by the policy's own Q-function (§5). Same family as AWAC; the difference is the distributional critic, the binary option and the advantage estimator.
- **Figure to redraw.** **Figure 1**: one suboptimal trajectory to a reward; at each state the data action is green if $Q(s_t,a_t)\ge Q(s_t,\pi(s_t))$ and red otherwise; only green pairs train the policy.
- **Defaults.** $\beta=1$; exp weights clipped at 20. Results in Tables 2–3 and Fig. 4 (DeepMind Control, locomotion, manipulation) — numbers not transcribed here.

## 7. TD3+BC — Fujimoto, Gu

- **Title.** A Minimalist Approach to Offline Reinforcement Learning. NeurIPS 2021 *(footer; arXiv comment: Spotlight)*. arXiv:2106.06860 (v2).
- **Problem named.** Offline methods buy performance with added complexity: new hyperparameters, generative models, changes to the base algorithm (abstract, §1, §4).
- **Core update.** Eq. 3 (Eq. 2 in the introduction):
  $$\pi=\operatorname*{argmax}_\pi\ \mathbb E_{(s,a)\sim\mathcal D}\Big[\lambda\,Q(s,\pi(s))-\big(\pi(s)-a\big)^2\Big],$$
  state normalisation (Eq. 4) $s_i\leftarrow\dfrac{s_i-\mu_i}{\sigma_i+\epsilon}$, and (Eq. 5)
  $$\lambda=\frac{\alpha}{\frac1N\sum_{(s_i,a_i)}|Q(s_i,a_i)|}.$$
- **Component added.** Nothing: one BC term in the actor loss and normalised states.
- **Solves.** Matches the then state of the art on D4RL Gym at a fraction of the cost.
- **Leaves open.** Paper's own §4: offline-trained policies show high episodic variance (Figs. 2–3), unsolved here. Appendix Table 8: AntMaze umaze 78.6 ± 33.3, umaze-diverse 71.4 ± 20.7, medium-diverse 10.6 ± 10.1, medium-play 3.0 ± 4.8, large-diverse 0.2 ± 0.4, large-play 0.0 ± 0.0 — it does not solve the stitching mazes.
- **Figure to redraw.** **Table 3 right panel** (a bar chart of training time): CQL 4h 11m, Fisher-BRC 2h 12m, Fisher-BRC (authors' PyTorch) 2h 8m, TD3+BC 39m, for 1M steps on one GTX 1080.
- **Headline result.** D4RL Gym (HalfCheetah, Hopper, Walker2d × random, medium, medium-replay, medium-expert, expert; 15 tasks, 5 seeds, final 10 evaluations), total normalised score (Table 2): BC 595.3 ± 91.5, BRAC-p 284.1, CQL 764.3 ± 61.5, Fisher-BRC 974.6 ± 108.3, TD3+BC 979.3 ± 33.4. (AWAC has a column but no total; CQL and Fisher-BRC were re-run with the authors' code, BRAC and AWAC are previously reported numbers.)
- **Hyperparameters.** $\alpha=2.5$ (tuned over 1, 2, 2.5, 3, 4), $\epsilon=10^{-3}$, mean $|Q|$ estimated per mini-batch and not differentiated through.

## 8. CQL — Kumar, Zhou, Tucker, Levine

- **Title.** Conservative Q-Learning for Offline Reinforcement Learning. NeurIPS 2020 *(via refs; arXiv record says "Preprint")*. arXiv:2006.04779 (v3).
- **Problem named.** Overestimation of values caused by distributional shift between the dataset and the learned policy (abstract).
- **Core objective.** See (c) for Eqs. 1, 2, 3, 4 and 30.
- **Component added.** A regulariser on the Q-function only. No behaviour model, no policy constraint (§4 says so explicitly). Built on SAC (continuous) or QR-DQN (discrete).
- **Solves.** A Q-function whose expectation under the policy lower-bounds the true value; a policy improvement guarantee (Thm 3.6); the *gap-expanding* property (Thm 3.4).
- **Leaves open (§7).** Theory is tabular / linear / NTK, not deep networks; no early-stopping rule against overfitting. In practice the log-sum-exp needs importance sampling in continuous actions and CQL($\mathcal H$) is unstable in high action dimension (Table 2 caption). IQL reports CQL about 4× slower even in JAX and could not reproduce its AntMaze numbers.
- **Figure to redraw.** The main text has no schematic. **Table 4** is the picture to draw: predicted minus true policy value on hopper-medium-expert / hopper-mixed / hopper-medium — CQL($\mathcal H$) −43.20 / −10.93 / −7.48; CQL (Eq. 1) −151.36 / −22.87 / −156.70; ensembles of 2–20 Q's overestimate by $10^3$–$10^{12}$; BEAR +65.93 / +1399.46 / +4.32.
- **Headline result.** D4RL, 4 seeds. AntMaze (Table 2), CQL($\mathcal H$): umaze 74.0, umaze-diverse 84.0, medium-play 61.2, medium-diverse 53.7, large-play 15.8, large-diverse 14.9; BC, SAC, BEAR, BRAC score 0 on medium and large except BEAR 8.0 on medium-diverse. Abstract's summary: final returns 2–5 times higher on complex, multi-modal data.
- **Hyperparameters.** See (c). Policy learning rate 3e-5 (against 3e-4 or 1e-4 for the Q-function), justified in the paper by Thm 3.3's slow-policy condition; 10 uniform and 10 policy action samples per state for the log-sum-exp.

## 9. IQL — Kostrikov, Nair, Levine

- **Title.** Offline Reinforcement Learning with Implicit Q-Learning. ICLR 2022 *(via refs: Diffuser's reference list)*. arXiv:2110.06169 (v1).
- **Problem named.** Most methods must query the value of unseen actions during training and then constrain or regularise them; the paper never evaluates actions outside the dataset (abstract, §4).
- **Core losses.** See (d).
- **Component added.** A separate state-value network $V_\psi$ trained with an asymmetric $L_2$ loss. No behaviour model, no OOD action sampling.
- **Solves.** Multi-step dynamic programming with dataset actions only; strong on AntMaze; fast.
- **Leaves open.** Thm 3 needs $\tau\to1$, but larger $\tau$ is a harder optimisation, so $\tau$ is a per-domain hyperparameter. Policy extraction is AWR, hence a distribution constraint remains at extraction. Footnote 2: quantiles would also work.
- **Figure to redraw.** **Figure 1** (three panels): left, the asymmetric squared loss for $\tau=0.5$ and $0.9$; centre, expectiles of a normal distribution; right, conditional expectile regression curves for $\tau=0.5,0.9,\ldots$ rising towards the upper edge of a 2-D point cloud. Second choice **Figure 2**: toy U-maze, one-step evaluation against IQL value maps.
- **Headline result.** D4RL, 10 seeds (Table 1): locomotion-v2 total IQL 692.4 against CQL 698.5, TD3+BC 677.4, DT 672.6; antmaze-v0 total IQL 378.0 against CQL 303.6, TD3+BC 163.8, DT 112.2; run time IQL 20m, CQL 80m (JAX re-implementation), DT 960m.
- **Hyperparameters.** See (d).

## 10. SAC-N / EDAC — An, Moon, Kim, Song

- **Title.** Uncertainty-Based Offline Reinforcement Learning with Diversified Q-Ensemble. NeurIPS 2021 *(footer)*. arXiv:2110.01548 (v2).
- **Problem named.** Prior methods need an accurate behaviour-policy estimate or OOD sampling, and stay too close to the data (abstract).
- **Core objective.** See (i).
- **Component added.** A large ensemble of independent Q-networks; then a gradient-diversity regulariser.
- **Solves.** Pessimism from ensemble spread alone, no behaviour model.
- **Leaves open.** Ensemble size is tuned per environment (hopper needs far more than halfcheetah or walker2d); EDAC still needs 10–50 networks and $\eta$ varies by three orders of magnitude between Gym and Adroit.
- **Figure to redraw.** **Figure 1** (return against gradient steps for SAC-$N$ with growing $N$ on halfcheetah-medium and hopper-medium, with the CQL line) together with **Figure 2a** (clip penalty for behaviour actions against random actions).
- **Headline result.** D4RL Gym, 4 seeds (Table 1), average normalised score: BC 49.9, SAC 16.2, REM 6.2, CQL (reproduced) 73.7, SAC-$N$ 84.5, EDAC 85.2.
- **Hyperparameters.** SAC-$N$: $N\in\{5,10,20\}$ for halfcheetah and walker2d (walker2d-expert up to 100), $N\in\{100,200,500,1000\}$ for hopper. EDAC: $N\in\{10,20,50\}$, $\eta\in\{0,1,5\}$ on Gym; $N\in\{20,50,100\}$, $\eta\in\{100,\ldots,1000\}$ on Adroit.

## 11. Model-based: MOPO, MOReL, COMBO

### 11a. MOPO — Yu, Thomas, Yu, Ermon, Zou, Levine, Finn, Ma

- **Title.** MOPO: Model-based Offline Policy Optimization. NeurIPS 2020 *(footer)*. arXiv:2005.13239 (v6).
- **Problem named.** Model-free offline methods constrain the policy to the data support and so cannot generalise to unseen states; standard model-based RL has no mechanism against the offline distributional shift (abstract).
- **Core objective.** Uncertainty-penalised reward (after Assumption 4.3; Alg. 1 line 1): $\tilde r(s,a):=r(s,a)-\lambda u(s,a)$, $\lambda:=\gamma c$, in the penalised MDP $\tilde M=(\mathcal S,\mathcal A,\hat T,\tilde r,\mu_0,\gamma)$. Guarantee (Thm 4.4, Eqs. 10–11): $\eta_M(\hat\pi)\ge\sup_\pi\{\eta_M(\pi)-2\lambda\epsilon_u(\pi)\}$, with $\epsilon_u(\pi)$ the expected discounted $u$ under $\pi$ in the model. Practical form (§4.3): see (j).
- **Component added.** An ensemble of probabilistic dynamics models (Gaussian mean and covariance heads) used both to generate rollouts and to measure uncertainty; built on MBPO + SAC.
- **Solves.** Returns under the penalised model lower-bound true returns *if* $u$ is an admissible error estimator (Assumption 4.3); tasks needing behaviour outside the data.
- **Leaves open.** The practical $u$ has no guarantee (the paper says so in §4.3). §6 names narrow data distributions as the weak spot and asks why model-based beats model-free offline. COMBO (Fig. 2) shows the max-variance estimate correlates poorly with true model error on the generalisation tasks.
- **Figure to redraw.** **Figure 1**: bars for MBPO, MBPO without ensembles, and SAC on one D4RL task and one out-of-distribution task — plain model-based RL already beats model-free offline. For the mechanism, draw Algorithm 2's rollout loop.
- **Headline result.** Out-of-distribution tasks (Table 2, 6 seeds), halfcheetah-jump: batch mean −1022.6, batch max 1808.6, MOPO 4016.6 ± 144, MBPO 2971.4 ± 1262, SAC −3588.2 ± 1436, BEAR 16.8 ± 60, BRAC-p 1069.9 ± 232, BRAC-v 871 ± 41. ant-angle: MOPO 2530.9 ± 137 against batch max 2311.9.
- **Hyperparameters.** See (j).

### 11b. MOReL — Kidambi, Rajeswaran, Netrapalli, Joachims

- **Title.** MOReL: Model-Based Offline Reinforcement Learning. NeurIPS 2020 *(arXiv comment)*. arXiv:2005.05951 (v3; D4RL results were added after publication).
- **Problem named.** Model exploitation: planning directly in a learned model overestimates reward in unfamiliar regions (§1, §4).
- **Core construction.** See (j): α-USAD (Def. 1, Eq. 2) and the $(\alpha,\kappa)$-pessimistic MDP (Def. 2). Thm 1 sandwiches $J_{\hat\rho_0}(\pi,\hat M_p)$ between $J_{\rho_0}(\pi,M)$ minus terms in $D_{TV}(\rho_0,\hat\rho_0)$, $\alpha$ and $\mathbb E[\gamma^{T^\pi_{\mathcal U}}]$ (hitting time of unknown pairs), and $J_{\rho_0}(\pi,M)$ plus terms in $D_{TV}$ and $\alpha$.
- **Component added.** A learned Gaussian dynamics model, an ensemble used only as a known/unknown detector, an absorbing HALT state, and a planner (model-based natural policy gradient).
- **Solves.** A modular two-step recipe with a value sandwich for every policy; claimed minimax optimal up to log factors.
- **Leaves open.** The detector's threshold and the HALT penalty are tuned hyperparameters; the partition is hard (known/unknown), unlike MOPO's soft penalty.
- **Figure to redraw.** **Figure 1(c)**: the state-action space split into a known region (green) around the data points (blue dots) and an unknown region (orange), with arrows from the unknown region into a low-reward absorbing HALT state.
- **Headline result.** Hopper-v2, HalfCheetah-v2, Ant-v2, Walker2d-v2 × five BRAC-style datasets (Pure, eps-1, eps-3, gauss-1, gauss-3; 1M steps each), 5 seeds: best result in 12 of 20 configurations; the next best method (a BRAC variant) in 5 of 20 (Table 1).
- **Hyperparameters.** Ensemble of 4 dynamics models; threshold $=\mu_d+\beta\sigma_d$ of the dataset discrepancies; HALT reward = minimum dataset reward offset by a value from {30, 50, 100, 200}; horizon cut to 400 or 500.

### 11c. COMBO — Yu, Kumar, Rafailov, Rajeswaran, Levine, Finn

- **Title.** COMBO: Conservative Offline Model-Based Policy Optimization. NeurIPS 2021 *(footer)*. arXiv:2102.08363 (v2).
- **Problem named.** Model-based offline methods depend on explicit uncertainty quantification, which is unreliable for deep models (abstract, §3).
- **Core objective (Eq. 2).**
  $$\hat Q^{k+1}\leftarrow\arg\min_Q\ \beta\Big(\mathbb E_{s,a\sim\rho(s,a)}[Q(s,a)]-\mathbb E_{s,a\sim\mathcal D}[Q(s,a)]\Big)+\tfrac12\,\mathbb E_{s,a,s'\sim d_f}\Big[\big(Q(s,a)-\hat{\mathcal B}^\pi\hat Q^k(s,a)\big)^2\Big],$$
  with $\rho(s,a)=d^\pi_{\hat M}(s)\pi(a|s)$ (model rollouts) and $d_f=f\,d(s,a)+(1-f)\,d^\mu_{\hat M}(s,a)$. Policy step Eq. 3.
- **Component added.** MOPO's dynamics model, but used to supply the states where Q is pushed down; no uncertainty estimate.
- **Solves.** Prop. 4.1: for large enough $\beta$, $\mathbb E_{s\sim\mu_0,a\sim\pi}[\hat Q^\pi]\le\mathbb E_{s\sim\mu_0,a\sim\pi}[Q^\pi]$. Prop. 4.2: a condition under which COMBO is less conservative than CQL. Prop. 4.3: safe policy improvement.
- **Leaves open.** The lower bound is on the expected value at the initial-state distribution, not pointwise; required $\beta$ may be large; $f$ and $\beta$ are picked by an offline rule; automatic choice of $f$ from model error is left to future work.
- **Figure to redraw.** **Figure 1** (CQL's Q pushed down everywhere off the data against COMBO's Q pushed down only on model-generated out-of-support points) and **Figure 2** (scatter of MOPO's max-variance uncertainty against true model error with a poor linear fit).
- **Headline result.** Table 1: halfcheetah-jump COMBO 5308.7 ± 575.5, MOPO 4016.6, MOReL 3228.7, CQL 741.1; ant-angle 2776.9 ± 43.6 / 2530.9 / 2660.3 / 2473.4; sawyer-door-close success 98.3% ± 3.0% / 65.8% / 42.9% / 36.7%.
- **Hyperparameters.** $f=0.5$; rollout length $h=1$ (walker2d, sawyer-door-close), 5 (hopper, halfcheetah, halfcheetah-jump), 25 (ant-angle); $\beta\in\{0.5,1.0,5.0\}$ (0.5 for diverse data, 5.0 for narrow medium / medium-expert data).

## 12. Sequence modelling and supervised learning

### 12a. Decision Transformer — Chen, Lu, Rajeswaran, Lee, Grover, Laskin, Abbeel, Srinivas, Mordatch

- **Title.** Decision Transformer: Reinforcement Learning via Sequence Modeling. NeurIPS 2021 *(via refs: Paster et al.)*. arXiv:2106.01345 (v2).
- **Problem named.** RL recast as conditional sequence modelling, to avoid bootstrapping and discounting (abstract, §1).
- **Core object (Eq. 2).** $\tau=\big(\hat R_1,s_1,a_1,\hat R_2,s_2,a_2,\ldots,\hat R_T,s_T,a_T\big)$ with returns-to-go $\hat R_t=\sum_{t'=t}^{T}r_{t'}$ (undiscounted). Loss: cross-entropy (discrete) or mean-squared error (continuous) on the action predicted at each $s_t$ token, over the last $K$ timesteps ($3K$ tokens). No equation number is given to the loss.
- **Component added.** A causally masked GPT; a user-chosen target return at test time, decremented by observed reward.
- **Solves / leaves open.** See (k).
- **Figure to redraw.** **Figure 1** (architecture: return, state, action tokens → causal transformer → action) and **Figure 2** (a small directed graph, random-walk training data with per-node returns-to-go, the shortest path produced by conditioning on the best return).
- **Headline result.** D4RL Gym, 3 seeds (Table 2), average without Reacher: DT 74.7, CQL 63.9, BEAR 48.2, BRAC-v 36.9, AWR 34.3, BC 46.4.
- **Hyperparameters (Gym).** 3 layers, 1 head, embedding 128, $K=20$ (HalfCheetah, Hopper, Walker), target returns 6000 / 3600 / 5000, learning rate 1e-4, dropout 0.1. Atari: $K=30$ ($K=50$ for Pong).

### 12b. Trajectory Transformer — Janner, Li, Levine

- **Title.** Offline Reinforcement Learning as One Big Sequence Modeling Problem. NeurIPS 2021 *(footer; arXiv comment: spotlight)*. arXiv:2106.02039 (v4).
- **Core object.** A trajectory as $T(N+M+1)$ discrete tokens, each state and action dimension discretised separately (uniform or quantile bins), with reward and reward-to-go tokens; maximum-likelihood training (§3.1); planning by beam search (Alg. 1) in which transition log-probabilities are replaced by predicted reward plus reward-to-go (§3.2).
- **Adds.** A learned joint model of states, actions and rewards — a model-based planner, in contrast to DT's return-conditioned policy.
- **Result.** D4RL locomotion v2 (Table 1) average: BC 47.7, MBOP 47.8, BRAC 36.9, CQL 77.6, DT 74.7, TT uniform 72.6, TT quantile 78.9. AntMaze v0 with IQL's Q-function as the search heuristic (Table 2), average: BC 10.9, CQL 44.9, IQL 63.2, DT 11.8, TT(+Q) 84.0 (15 seeds).
- **Leaves open (its own Discussion).** Slow: up to several seconds per action with long contexts. For sparse rewards the Monte Carlo reward-to-go is too uninformative and a Q-function from dynamic programming is needed.
- **Figure to redraw.** **Figure 3** (accumulated prediction error against horizon: Transformer against a feed-forward ensemble).

### 12c. RvS — Emmons, Eysenbach, Kostrikov, Levine

- **Title.** RvS: What is Essential for Offline RL via Supervised Learning? ICLR 2022 *(footer)*. arXiv:2112.10751 (v2).
- **Objective (Eq. 1).** $\max_\theta\sum_{\tau\in\mathcal D}\sum_{1\le t\le|\tau|}\mathbb E_{\omega\sim f(\omega|\tau_{t:H})}\big[\log\pi_\theta(a_t|s_t,\omega)\big]$, with $\omega$ a future state (RvS-G) or the average future return (RvS-R).
- **Finding.** See (k).
- **Figure to redraw.** **Figure 6**: walker2d-medium-expert, achieved return against target return — a staircase with two plateaus (the two modes of the data), no interpolation.
- **Result (Table 1).** gym-v2 average: BC 39.6, Filtered BC 56.2, TD3+BC 58.2, Onestep 61.4, CQL-r 63.0, DT 57.0, RvS-R 54.7. AntMaze average: BC 16.7, Filtered BC 41.4, TD3+BC 27.3*, Onestep 20.9*, CQL-r 11.4, CQL-p 50.6*, DT 19.8, RvS-R 25.6, RvS-G 53.5 (* = AntMaze v0). Column assignment was read from a text extraction of a wide table — check against the PDF before printing numbers on a slide.

### 12d. Diffuser — Janner, Du, Tenenbaum, Levine

- **Title.** Planning with Diffusion for Flexible Behavior Synthesis. ICML 2022 *(footer; arXiv comment: long talk)*. arXiv:2205.09991 (v2).
- **Core equations.** Perturbed distribution (Eq. 1) $\tilde p_\theta(\tau)\propto p_\theta(\tau)h(\tau)$; trajectory as a 2-D array of states and actions, one column per timestep (Eq. 2); training $\mathcal L(\theta)=\mathbb E_{i,\epsilon,\tau^0}\big[\|\epsilon-\epsilon_\theta(\tau^i,i)\|^2\big]$ (unnumbered); guided reverse step (Eq. 3) $p_\theta(\tau^{i-1}|\tau^i,\mathcal O_{1:T})\approx\mathcal N(\tau^{i-1};\mu+\Sigma g,\Sigma)$ with $g=\nabla_\tau\log p(\mathcal O_{1:T}|\tau)|_{\tau=\mu}=\sum_t\nabla_{s_t,a_t}r(s_t,a_t)=\nabla\mathcal J(\mu)$. Alg. 1 samples $\tau^{i-1}\sim\mathcal N(\mu+\alpha\Sigma\nabla\mathcal J(\mu),\Sigma^i)$ and overwrites the first state with the observed one.
- **Adds.** A diffusion model over whole trajectories (temporal U-Net) and a separate return predictor $\mathcal J_\phi$ for guidance; goals by inpainting.
- **Result.** Maze2D single-task average (Table 1): MPPI 16.2, CQL 7.7, IQL 47.0, Diffuser 119.5; multi-task 21.5 / – / 16.9 / 129.4. D4RL locomotion average: Diffuser 77.5 (CQL 77.6, IQL 77.0, DT 74.7, TT 78.9, MOPO 42.1, MOReL 72.9, MBOP 47.8, BC 51.9).
- **Leaves open.** Individual plans are slow to generate (its own appendix on warm-starting); on dense-reward locomotion it only matches the model-free methods.
- **Figure to redraw.** **Figure 3b** (temporal compositionality: trained on two straight-line trajectories that cross, the model produces a V-shaped path that stitches them).
- **Defaults.** $N=20$ diffusion steps for locomotion, 100 for block stacking.

## 13. D4RL — Fu, Kumar, Nachum, Tucker, Levine

- **Title.** D4RL: Datasets for Deep Data-Driven Reinforcement Learning. arXiv:2004.07219 (v4, 6 Feb 2021). **arXiv only** on the arXiv record.
- **Problem named.** Existing offline benchmarks use data from partially trained online agents and miss properties of real data: narrow distributions, undirected and multitask data, sparse rewards, suboptimal data, non-representable and non-Markovian behaviour policies, partial observability (§4).
- **Contents, score, AntMaze.** See (l).
- **Finding of its own benchmark (§6).** Methods do best on data from RL-trained policies (Gym, Adroit); undirected data (Maze2D, AntMaze, Kitchen, CARLA) is hard; on medium-expert mixtures the methods performed roughly like on medium data, except hopper.
- **Figure to redraw.** **Figure 2**: two trajectories A→B and B→C in the data, and the A→C trajectory formed by joining them.
- **Protocol.** Table 2: 3 seeds; evaluated SAC (online and offline), BEAR, BRAC-p, BRAC-v, BC, AWR, BCQ, cREM, AlgaeDICE; a training/evaluation task split for hyperparameter tuning (Appendix D).

## 14. Tutorial — Levine, Kumar, Tucker, Fu

- **Title.** Offline Reinforcement Learning: Tutorial, Review, and Perspectives on Open Problems. arXiv:2005.01643 (v3). **arXiv only.**
- **Problem named (§2.4).** Beyond the absence of exploration, the core difficulty is *distributional shift*: offline RL must answer *counterfactual queries*, so the function approximator is evaluated on a distribution different from its training one — through the changed state visitation and, more subtly, through maximisation of the expected return.
- **Quantitative illustration (§2.4).** Thm 2.1 (from Ross et al. 2011): behaviour cloning with optimal labels on $s\sim d^{\pi_\beta}$ has best possible mistake bound $\ell(\pi)\le C+H^2\epsilon$; Thm 2.2: with on-policy labelling (DAgger) $\ell(\pi)\le C+H\epsilon$. Quadratic against linear in the horizon.
- **Organisation.** §3 importance sampling (off-policy evaluation, off-policy policy gradient, marginalised importance sampling); §4 dynamic programming (linear value functions; distributional shift; policy constraints; uncertainty estimation; conservative Q-learning); §5 model-based; §6 evaluation, benchmarks and applications; §7 perspectives. Each algorithm section ends with "Challenges and Open Problems".
- **Open problem it flags.** Footnote 2: no known non-trivial sufficiency condition on $\mathcal D$ under which an offline algorithm is guaranteed to recover a near-optimal policy.
- **Figures to redraw.** **Figure 1** (online RL, off-policy RL, offline RL as three loops). **Figure 2** (BEAR's HalfCheetah plot, relabelled the *unlearning effect*: return rises then collapses, and more data does not prevent it). **Figure 3** (1-D lineworld from S to G with a behaviour policy that mostly moves left: a distribution constraint cannot find the optimal policy, a support constraint can).

## 15. Agarwal, Schuurmans, Norouzi

- **Title.** An Optimistic Perspective on Offline Reinforcement Learning. ICML 2020 *(footer: Proc. 37th ICML, PMLR 119)*. arXiv:1907.04543 (v4). An earlier version was titled "Striving for Simplicity in Off-Policy Deep Reinforcement Learning".
- **Problem named.** Recent work gave a discouraging view that standard off-policy deep RL fails offline; the paper asks whether that holds with a large and diverse dataset (§1).
- **Core objective — REM (Eq. 7).**
  $$\mathcal L(\theta)=\mathbb E_{s,a,r,s'\sim\mathcal D}\Big[\mathbb E_{\alpha\sim P_\Delta}\big[\ell_\lambda\big(\Delta^\alpha_\theta(s,a,r,s')\big)\big]\Big],\quad
  \Delta^\alpha_\theta=\sum_k\alpha_kQ^k_\theta(s,a)-r-\gamma\max_{a'}\sum_k\alpha_kQ^k_{\theta'}(s',a'),$$
  $\alpha$ drawn on the $(K-1)$-simplex per mini-batch ($\ell_\lambda$ = Huber loss); actions from the mean of the $K$ heads.
- **Component added.** The *DQN Replay Dataset*: the whole replay of a DQN agent, about 50M tuples (200M frames) per game, 60 Atari games, 5 runs, sticky actions. And REM, a random convex mixture of $K$ Q-heads.
- **Solves / shows.** Standard algorithms trained only on this data beat the fully trained DQN that produced it. No policy constraint, no pessimism.
- **Leaves open.** With 1% of the data performance collapses (Fig. 6); the claim depends on size and diversity of the data. CQL's Table 3 later shows CQL well ahead of REM and QR-DQN with 1% and 10% data.
- **Figure to redraw.** **Figure 1(a)**: median normalised score against training iteration for offline DQN (Nature), offline QR-DQN, offline REM, with horizontal lines at online DQN (100%) and online C51 (119%).
- **Headline result (Table 1; 60 games, 5 runs, median normalised score / number of games above fully trained DQN).** Offline DQN (Nature) 83.4% / 17; DQN (Adam) 111.9% / 41; Ensemble-DQN 111.0% / 39; Averaged Ensemble-DQN 112.1% / 43; QR-DQN 118.9% / 45; REM 123.8% / 49.
- **Other facts.** With ≥10% of the data REM and QR-DQN stay comparable to online DQN on most of the five games tested. §6 "Algorithm choice": in BCQ's final-buffer setting, offline TD3 beats the data-collecting DDPG and offline DDPG and is comparable to BCQ (Fig. 8). $K=200$ heads in the multi-head architecture.

## 16. Kumar, Hong, Singh, Levine

- **Title.** When Should We Prefer Offline Reinforcement Learning Over Behavioral Cloning? ICLR 2022 *(footer)*. arXiv:2204.05618 (v1).
- **Problem named.** Whether offline RL can beat BC given the same amount of expert data, where BC is the natural choice (abstract).
- **Core statements.** Condition 3.1: concentrability $d^*(s,a)/\mu(s,a)\le C^*$ ($C^*=1$ means data from $\pi^*$). Condition 3.2: the return of any trajectory is at most 1 (sparse reward). Thm 4.1 (BC): $\mathrm{SubOpt}(\hat\pi_\beta)\lesssim\dfrac{(C^*-1)H}{2}+\dfrac{|\mathcal S|H\iota}{N}$. Thm 4.3: with $C^*=1$, any learner suffers $\gtrsim|\mathcal S|H/N$. Corollary 4.1 and Corollary 4.2: see (m).
- **Component added.** Theory only; experiments use CQL (with an offline tuning procedure) against BC and one-step methods.
- **Leaves open.** Cor. 4.1 is proved for one policy-constraint algorithm under full state coverage ($d^{\pi^*}=\mu$, $n(s,a)\ge n_0$); the paper only conjectures it extends to offline RL in general.
- **Figure to redraw.** **Figure 1**: a navigation map with wide regions A and C, where many actions lead to the goal, and a thin tunnel B where few do — the critical states.
- **Headline result.** Gridworlds with a varying number of critical points (Fig. 3); Atari (7 games, IQM, Fig. 4) and manipulation (Table 2): CQL on noisy-expert data beats BC on expert data of the same size.

## 17. Limits of return conditioning

### 17a. Brandfonbrener, Bietti, Buckman, Laroche, Bruna

- **Title.** When does return-conditioned supervised learning work for offline reinforcement learning? NeurIPS 2022 *(footer)*. arXiv:2206.01079 (v3).
- **Core statements.** RCSL policy at infinite data (Eq. 3): $\pi_f^{\text{RCSL}}(a|s)=P_\beta(a|s,f(s))=\beta(a|s)\dfrac{P_\beta(f(s)|s,a)}{P_\beta(f(s)|s)}$ — the behaviour policy re-weighted by the return distribution. Thm 1 (Eq. 4): under return coverage, near determinism and consistency of $f$, $\ \mathbb E_{s_1}[f(s_1)]-J(\pi_f^{\text{RCSL}})\le\epsilon\big(\tfrac1{\alpha_f}+2\big)H^2$. Corollary 1 (Eq. 5): $J(\pi^*)-J(\pi_f^{\text{RCSL}})\le\epsilon\big(\tfrac1{\alpha_f}+3\big)H^2$. Details in (k).
- **Leaves open.** Says return-conditioning alone is unlikely to be a general solution but is promising in deterministic MDPs with high-quality behaviour data.
- **Figure to redraw.** **Figure 1** (three tiny MDPs where RCSL fails with infinite data) and **Figure 2** (an MDP where the needed return has exponentially small probability under the behaviour policy).

### 17b. Paster, McIlraith, Ba

- **Title.** You Can't Count on Luck: Why Decision Transformers and RvS Fail in Stochastic Environments. NeurIPS 2022 *(footer)*. arXiv:2205.15967 (v2).
- **Problem named.** In a stochastic environment a trajectory may have reached its return through luck, so conditioning on return imitates lucky gambles (abstract, §1).
- **Core statement.** Thm 2.1: a goal $z$ is *consistently achievable* iff the environment transitions are independent of the conditioning statistic: $p_{\pi_D}(s_t|s_0,a_0,\ldots,a_{t-1})=p_{\pi_D}(s_t|s_0,a_0,\ldots,a_{t-1},I(\tau)=z)$.
- **Adds.** ESPER: cluster trajectories (adversarially, so cluster identity carries no information about stochastic outcomes) and condition on the cluster's average return.
- **Figure to redraw.** **Figure 1**: a one-step gambling environment with three actions; $a_2$ always pays 1, $a_0$ and $a_1$ are gambles; data policy uniform (33% each). Conditioned on return 1 the cloned policy takes $a_1$ a third of the time and earns $-2.5\times\tfrac13+1\times\tfrac23=-0.17$ on average.
- **Result.** 2048, Connect Four against a stochastic opponent, and the gambling task: ESPER's achieved return tracks the target where return-conditioned DT does not (numbers not transcribed).

## 18. Jin, Yang, Wang — the pessimism principle

- **Title.** Is Pessimism Provably Efficient for Offline RL? ICML 2021 *(via refs: PMLR, pp. 5084–5096)*. arXiv:2012.15085 (v3, which adds RKHS results).
- **Statement in one paragraph.** Estimate the Bellman backup from data, then **subtract** an uncertainty quantifier before acting greedily: $\bar Q_h(x,a)=(\hat{\mathbb B}_h\hat V_{h+1})(x,a)-\Gamma_h(x,a)$ (Algorithm 1, PEVI). $\Gamma_h$ is a *ξ-uncertainty quantifier* (Def. 4.1, Eq. 4.1) if, with probability at least $1-\xi$, $|(\hat{\mathbb B}_h\hat V_{h+1})(x,a)-(\mathbb B_h\hat V_{h+1})(x,a)|\le\Gamma_h(x,a)$ for all $(x,a)$ and $h$; it is the online exploration bonus with its sign flipped. Then (Thm 4.2, Eq. 4.2)
  $$\mathrm{SubOpt}\big(\mathrm{Pess}(\mathcal D);x\big)\le2\sum_{h=1}^{H}\mathbb E_{\pi^*}\big[\Gamma_h(s_h,a_h)\,\big|\,s_1=x\big].$$
  The bound needs **no uniform coverage** assumption: only the uncertainty along the *optimal* policy's trajectory matters. Pessimism removes the *spurious correlation* term (data that happens to make an uncovered action look good); what remains is the *intrinsic uncertainty*, which no algorithm can remove. For linear MDPs $\Gamma_h(x,a)=\beta\big(\phi(x,a)^\top\Lambda_h^{-1}\phi(x,a)\big)^{1/2}$ (§4.2, the display after Eq. 4.6) and the bound matches the information-theoretic lower bound up to factors of dimension and horizon.
- **Figure to redraw.** **Figure 1**: a multi-armed bandit where an arm with few samples gets a large empirical mean by chance and misleads the greedy policy.

## 19. COMs — Trabucco, Kumar, Geng, Levine

- **Title.** Conservative Objective Models for Effective Offline Model-Based Optimization. ICML 2021 *(footer: Proc. 38th ICML)*. arXiv:2107.06882 (v1).
- **Objective (Eq. 4).**
  $$\hat f_\theta^\star\leftarrow\arg\min_{\theta\in\Theta}\ \alpha\Big(\mathbb E_{x\sim\mu(x)}\big[\hat f_\theta(x)\big]-\mathbb E_{x\sim\mathcal D}\big[\hat f_\theta(x)\big]\Big)+\tfrac12\,\mathbb E_{(x,y)\sim\mathcal D}\Big[\big(\hat f_\theta(x)-y\big)^2\Big],$$
  with $\mu(x)$ the points reached by $T$ gradient-ascent steps on $\hat f_\theta$ from dataset points (Eq. 3, $T=50$).
- **Relation to CQL.** See (n).

---

# Part B. The fourteen facts, each with its supporting equation or section

## (a) AWR — is $\mu$ a prior, and does it cancel?

**Yes, $\mu$ appears as a prior in $\pi^*$. It does not need to be known, because the projection turns it into the sampling distribution. What is silently dropped is $Z(s)$, not $\mu$.**

Derivation as in the paper (§3.1, Eqs. 3–10; Appendix A, Eqs. 30–39):

1. Objective = expected improvement over the sampling policy: $\eta(\pi)=J(\pi)-J(\mu)=\mathbb E_{s\sim d_\pi}\mathbb E_{a\sim\pi}\big[\mathcal R^\mu_{s,a}-V^\mu(s)\big]$ (Eq. 3).
2. Replace $d_\pi$ by $d_\mu$ (first-order surrogate, Eq. 4) and add a KL trust region:
   $\arg\max_\pi\int_s d_\mu(s)\int_a\pi(a|s)\big[\mathcal R^\mu_{s,a}-V^\mu(s)\big]\,da\,ds$ (Eq. 5) s.t. $\int_s d_\mu(s)\,D_{\mathrm{KL}}\big(\pi(\cdot|s)\,\|\,\mu(\cdot|s)\big)\,ds\le\epsilon$ (Eq. 6).
3. Lagrangian with multiplier $\beta$ (Eq. 7); stationarity in $\pi(a|s)$ (Eqs. 32–34) gives
   $$\pi^*(a|s)=\frac1{Z(s)}\,\mu(a|s)\exp\!\Big(\frac1\beta\big(\mathcal R^\mu_{s,a}-V^\mu(s)\big)\Big)\qquad\text{(Eq. 8 = Eq. 36)},$$
   with $Z(s)=\int_{a'}\mu(a'|s)\exp\!\big(\tfrac1\beta(\mathcal R^\mu_{s,a'}-V^\mu(s))\big)\,da'$ (Eq. 35).
4. Projection onto the policy class with the **forward** KL: $\arg\min_\pi\mathbb E_{s\sim\mathcal D}\big[D_{\mathrm{KL}}(\pi^*(\cdot|s)\,\|\,\pi(\cdot|s))\big]$ (Eq. 9). Since $D_{\mathrm{KL}}(\pi^*\|\pi)=\text{const}-\int_a\pi^*(a|s)\log\pi(a|s)\,da$ and $\pi^*\propto\mu\exp(\cdot)$, the integral against $\mu(a|s)$ is an expectation over data actions:
   $$\arg\max_\pi\ \mathbb E_{s\sim d_\mu(s)}\,\mathbb E_{a\sim\mu(a|s)}\Big[\log\pi(a|s)\exp\!\Big(\frac1\beta\big(\mathcal R^\mu_{s,a}-V^\mu(s)\big)\Big)\Big]\qquad\text{(Eq. 10 = Eq. 39)}.$$

How to say it on a slide: *$\mu$ is absorbed into the expectation over the dataset, so its density is never evaluated.* "Cancels" is loose: nothing is divided out. Between Eq. 38 and Eq. 39 the factor $1/Z(s)$ disappears with no comment in AWR; it depends on $s$, so this is an approximation. AWAC's Appendix says prior work, AWR included, omitted $Z(s)$ without justification, and shows empirically (Table I) that estimating it hurts.

Two further points. The baseline $V^\mu$ comes from maximising *improvement* rather than return, and the paper presents that as its difference from reward-weighted regression. With a replay buffer, $\mu$ is a mixture of past policies and the baseline becomes one value function fitted to all buffer returns (Eqs. 13–16).

## (b) AWAC — what changes, and what it says about behaviour-model methods

- **Change relative to AWR.** The advantage comes from an **off-policy Q-function learned by TD bootstrapping**, $y=r+\gamma\,\mathbb E_{s',a'}[Q_{\phi_{k-1}}(s',a')]$ with $a'\sim\pi$ (Alg. 1, lines 6–7; "Policy evaluation" paragraph in §IV), instead of AWR's Monte Carlo / TD($\lambda$) returns with a state-value baseline. The actor update keeps the same weighted-likelihood form (Eq. 13). The paper states this as the main difference from AWR (§IV, "Avoiding explicit behavior modeling").
- **On explicit behaviour models (§III-D).** Methods that fit $\hat\pi_\beta$ by maximum likelihood and constrain against it (BEAR, BCQ, BRAC, ABM) do well offline but improve very slowly online. The stated cause: the behaviour model has to be refitted online to a growing mixture of offline and online data, its fit degrades, and the constraint then becomes too conservative. AWAC enforces the same KL constraint (Eqs. 8–9) *implicitly* by sampling from the buffer, with the forward KL; the paper notes that the reverse KL would give the explicit-penalty methods that need a behaviour density.
- **Figure 3 (four panels, HalfCheetah-v2, average return against timesteps 0–200K; prior data = 15 expert demonstrations + 100 suboptimal trajectories from a BC policy).**
  1. *Data efficiency*: on-policy and Monte Carlo methods (DAPG, AWR, MARWIL) climb slowly; AWAC is shown for contrast.
  2. *Actor-critic methods*: SAC from scratch, SACfD-prior (prior data in the buffer) and SACfD-pretrain (BC-pretrained) — the last shows an initial dip and ends like training from scratch.
  3. *Policy-constraint methods*: BEAR offline then online — a good start at 0K, then a nearly flat slope; "BEAR-loose" (weakened constraint) dips like SAC.
  4. *Behaviour-model fit*: $\log\hat\pi_\beta$ on the data during offline training and online fine-tuning — the likelihood falls once online data arrives.

## (c) CQL — where $\alpha$ sits, what each theorem bounds, typical values

- **Eq. 1 (push down only).** $\hat Q^{k+1}\leftarrow\arg\min_Q\ \alpha\,\mathbb E_{s\sim\mathcal D,a\sim\mu(a|s)}[Q(s,a)]+\tfrac12\,\mathbb E_{s,a\sim\mathcal D}\big[(Q(s,a)-\hat{\mathcal B}^\pi\hat Q^k(s,a))^2\big]$.
- **Eq. 2 (push down under $\mu$, push up under the data).** $\hat Q^{k+1}\leftarrow\arg\min_Q\ \alpha\big(\mathbb E_{s\sim\mathcal D,a\sim\mu(a|s)}[Q(s,a)]-\mathbb E_{s\sim\mathcal D,a\sim\hat\pi_\beta(a|s)}[Q(s,a)]\big)+\tfrac12\,\mathbb E_{s,a,s'\sim\mathcal D}\big[(Q(s,a)-\hat{\mathcal B}^\pi\hat Q^k(s,a))^2\big]$.
- **Eq. 3, CQL($\mathcal R$).** $\min_Q\max_\mu\ \alpha\big(\mathbb E_{s\sim\mathcal D,a\sim\mu}[Q]-\mathbb E_{s\sim\mathcal D,a\sim\hat\pi_\beta}[Q]\big)+\tfrac12\,\mathbb E_{s,a,s'\sim\mathcal D}\big[(Q-\hat{\mathcal B}^{\pi_k}\hat Q^k)^2\big]+\mathcal R(\mu)$.
- **Eq. 4, CQL($\mathcal H$).**
  $$\min_Q\ \alpha\,\mathbb E_{s\sim\mathcal D}\Big[\log\sum_a\exp\big(Q(s,a)\big)-\mathbb E_{a\sim\hat\pi_\beta(a|s)}\big[Q(s,a)\big]\Big]+\frac12\,\mathbb E_{s,a,s'\sim\mathcal D}\Big[\big(Q-\hat{\mathcal B}^{\pi_k}\hat Q^k\big)^2\Big].$$
  **$\alpha$ multiplies the conservative regulariser; the Bellman error carries the fixed factor $\tfrac12$.** It arises from $\mathcal R(\mu)=-D_{\mathrm{KL}}(\mu,\rho)$ with $\rho$ uniform, for which the inner maximum is $\mu\propto\exp Q$. With $\rho=\hat\pi^{k-1}$ one gets CQL($\rho$).
- **Theorem 3.1** (about Eq. 1). For any $\mu$ with $\operatorname{supp}\mu\subset\operatorname{supp}\hat\pi_\beta$, with probability $\ge1-\delta$, $\hat Q^\pi(s,a)\le Q^\pi(s,a)-\alpha\big[(I-\gamma P^\pi)^{-1}\tfrac{\mu}{\hat\pi_\beta}\big](s,a)+\big[(I-\gamma P^\pi)^{-1}\tfrac{C_{r,T,\delta}R_{\max}}{(1-\gamma)\sqrt{|\mathcal D|}}\big](s,a)$ for all $s\in\mathcal D$ and all $a$. So for $\alpha$ large enough it is a **pointwise** lower bound on $Q^\pi$; with no sampling error any $\alpha>0$ suffices.
- **Theorem 3.2** (about Eq. 2, with $\mu=\pi$). $\hat V^\pi(s)=\mathbb E_{\pi(a|s)}[\hat Q^\pi(s,a)]\le V^\pi(s)-\alpha\big[(I-\gamma P^\pi)^{-1}\mathbb E_\pi\big[\tfrac{\pi}{\hat\pi_\beta}-1\big]\big](s)+\big[(I-\gamma P^\pi)^{-1}\tfrac{C_{r,T,\delta}R_{\max}}{(1-\gamma)\sqrt{|\mathcal D|}}\big](s)$ for all $s\in\mathcal D$. It lower-bounds **only the value $V^\pi$**, the expectation of $\hat Q$ under $\pi$, and the bound is tighter. The paper says explicitly that this $\hat Q$ is **not** a pointwise lower bound, because Q is pushed up on actions likely under $\hat\pi_\beta$; and (Appendix D.2) that the push-up term gives a lower bound only when taken under $\hat\pi_\beta$.
- **Theorem 3.3** extends this to the CQL($\mathcal R$) family used in practice: $\hat V^{k+1}(s)\le V^{k+1}(s)$ if the policy changes slowly relative to $\hat Q^k$. That is the paper's reason for the small policy learning rate.
- **Typical $\alpha$ (Appendix F).** Fixed $\alpha=5.0$, or the Lagrange version (Eq. 30)
  $$\min_Q\max_{\alpha\ge0}\ \alpha\Big(\mathbb E_{s\sim d^{\pi_\beta}(s)}\Big[\log\sum_a\exp Q(s,a)-\mathbb E_{a\sim\pi_\beta(a|s)}[Q(s,a)]\Big]-\tau\Big)+\frac12\,\mathbb E_{s,a,s'\sim\mathcal D}\Big[\big(Q-\mathcal B^{\pi_k}\hat Q^k\big)^2\Big],$$
  with $\tau=10.0$ (Gym-MuJoCo) and $\tau=5.0$ (Kitchen, Adroit); the D4RL experiments in the paper use the Lagrange version. Atari: fixed $\alpha=1.0$ (10% data), $4.0$ (1% data), $0.5$ (Fig. 1). The EDAC paper reports that the official code's later recommendation for Gym is fixed $\alpha\in\{5,10\}$.

## (d) IQL — expectile loss, three losses, $\tau$ and $\beta$, the limit, fine-tuning

- **Expectile loss (§4.1, unnumbered).** $L_2^\tau(u)=|\tau-\mathbb 1(u<0)|\,u^2$; the $\tau$-expectile of $X$ is $\arg\min_{m_\tau}\mathbb E_{x\sim X}[L_2^\tau(x-m_\tau)]$. $\tau=0.5$ is ordinary mean-squared error.
- **Three losses.**
  $$L_V(\psi)=\mathbb E_{(s,a)\sim\mathcal D}\big[L_2^\tau\big(Q_{\hat\theta}(s,a)-V_\psi(s)\big)\big]\quad\text{(Eq. 5)}$$
  $$L_Q(\theta)=\mathbb E_{(s,a,s')\sim\mathcal D}\big[\big(r(s,a)+\gamma V_\psi(s')-Q_\theta(s,a)\big)^2\big]\quad\text{(Eq. 6)}$$
  $$L_\pi(\phi)=\mathbb E_{(s,a)\sim\mathcal D}\big[\exp\!\big(\beta(Q_{\hat\theta}(s,a)-V_\psi(s))\big)\log\pi_\phi(a|s)\big]\quad\text{(Eq. 7)}$$
  Eq. 7 is printed as a loss but is the AWR objective to be *maximised*; write a minus sign on the slide. $\beta$ here is an **inverse** temperature (AWR's $\beta$ and AWAC's $\lambda$ are temperatures).
- **Why a separate $V$ (§4.2).** An expectile taken directly over TD targets $r+\gamma Q(s',a')$ would also reward lucky transitions $s'$; putting the expectile on $V$ (over actions only) and a mean-squared loss on $Q$ (averaging over $s'$) removes that.
- **Limit statement (§4.4).** Lemma 1: for bounded $X$ with supremum $x^*$, $\lim_{\tau\to1}m_\tau=x^*$. Lemma 2: $V_{\tau_1}(s)\le V_{\tau_2}(s)$ for $\tau_1<\tau_2$. Corollary 2.1: $V_\tau(s)\le\max_{a:\,\pi_\beta(a|s)>0}Q^*(s,a)$. **Theorem 3:**
  $$\lim_{\tau\to1}V_\tau(s)=\max_{\substack{a\in\mathcal A\\ \text{s.t. }\pi_\beta(a|s)>0}}Q^*(s,a),$$
  where $Q^*$ is the optimal value function *constrained to dataset support*. The method spans SARSA ($\tau=0.5$) to in-support Q-learning ($\tau\to1$).
- **Values (Appendix B, C).** MuJoCo locomotion $\tau=0.7$, $\beta=3.0$. AntMaze $\tau=0.9$, $\beta=10.0$ (reward shifted by −1). Kitchen and Adroit $\tau=0.7$, $\beta=0.5$, policy dropout 0.1. Fine-tuning on dexterous hands $\tau=0.8$, $\beta=3.0$. Common: Adam 3e-4, two 256-unit layers, target rate 0.005, exponentiated advantages clipped at 100, clipped double Q for the $V$ and policy updates.
- **Online fine-tuning: yes.** §5.3 and Table 2 (1M offline gradient steps, then 1M online steps, one update per environment step). AntMaze total, before → after: AWAC 107.7 → 108.3, CQL 151.5 → 231.1, IQL 370.1 → 473.7. Dexterous hand total: AWAC 46.7 → 103.1, CQL 31.5 → 9.9, IQL 38.1 → 124.0. IQL is best overall and on every task except pen-binary (AWAC 70.3 against IQL 60.7).

## (e) TD3+BC

- **Actor (Eq. 3).** $\pi=\operatorname*{argmax}_\pi\mathbb E_{(s,a)\sim\mathcal D}\big[\lambda\,Q(s,\pi(s))-(\pi(s)-a)^2\big]$.
- **$\lambda$ normalisation (Eq. 5).** $\lambda=\alpha\big/\big(\tfrac1N\sum_{(s_i,a_i)}|Q(s_i,a_i)|\big)$, estimated on the mini-batch, not differentiated. Reason given: with actions in $[-1,1]$ the BC term is at most 4 while the scale of $Q$ follows the reward scale.
- **$\alpha=2.5$** (§5); ablation over 1–4 in Fig. 6.
- **State normalisation (Eq. 4).** $s_i\leftarrow(s_i-\mu_i)/(\sigma_i+\epsilon)$, $\epsilon=10^{-3}$, per feature over the dataset.
- **The paper's own claims.** Abstract: matches the state of the art by adding a BC term and normalising the data, and more than halves overall run time. §1: the change to the policy update is a single line of code. Conclusion: a few lines changed from TD3, less than half the computation time of competing algorithms, one additional hyperparameter. Evidence: Table 3 (39m against 4h 11m for CQL and about 2h 10m for Fisher-BRC).

## (f) BRAC — the actual finding

- **Finding (abstract, §4, §5).** Many of the technical complexities of recent methods are **unnecessary**:
  - *Adaptive Lagrange weight (BEAR)* — not needed; a fixed $\alpha$ is modestly better (§4.1, Fig. 1). With BEAR's recommended threshold the learned $\alpha$ kept increasing, i.e. the MMD constraint was almost never met.
  - *Weighted min/max ensemble target and larger ensembles* — not needed; $k=1$ sometimes fails, $k=2$ is enough, $k=4$ gives a marginal gain, and a plain minimum is slightly better than the mixture (§4.2, Figs. 2–3).
  - *Choice of divergence* — MMD, KL (primal), KL (dual) and Wasserstein perform similarly (§4.4, Fig. 5). The paper says it does **not** find support for BEAR's support-matching argument on these tasks, and conjectures that the noise in the data shows up as diversity of states rather than of actions at a state.
  - *Value penalty against policy regularisation* — value penalty is slightly better (§4.3, Fig. 4) and slightly more hyperparameter-sensitive (§4.6).
  - *What does matter* — proper hyperparameters (policy learning rate, regularisation weight). And learned Q-values are not a usable signal for choosing them (Fig. 7).
- **Definitions.** *Value penalty (vp)*: the divergence term enters both the Q-target (Eq. 6) and the actor objective (Eq. 7). *Policy regularisation (pr)*: same equations with $\alpha=0$ in the Q-update and $\alpha>0$ in the actor update.
- **Naming.** The BRAC paper writes "vp" and "pr" (e.g. `kl_vp`). The labels **BRAC-v** and **BRAC-p** are the D4RL paper's (Table 2 caption: policy or value regularisation); CQL, MOPO and TD3+BC took them from there.

## (g) BEAR — support matching against distribution matching

- **Argument (§4).** A constraint on closeness of distributions (BCQ is the example given) is enough to keep actions in the data but is *overly restrictive*: if the behaviour policy is near uniform, the learned policy behaves randomly even though the data suffice for a good policy. BEAR asks only that $\pi(a|s)$ be zero where $\beta(a|s)<\varepsilon$, leaving probabilities inside the support free. Thm 4.1 gives the trade-off (concentrability $C(\Pi)$ grows and suboptimality $\alpha(\Pi)$ shrinks as $\Pi$ widens); Thm 4.2 shows the support set keeps $C(\Pi_\varepsilon)$ bounded.
- **Illustration and experiments.** **Figure 2** (gridworld error maps for three choices of $\Pi$). **§6.3 and Figure 6(a)**: replacing MMD by a KL constraint is worse on medium-quality data (average of Hopper-v2 and Walker2d-v2), even when the KL weight is hand-tuned. Figure 5: BCQ fails on random data.
- **Why sampled MMD with few samples (§5, Appendix C.3, Figure 7).** MMD needs only samples, no density of the unknown $\beta$. Empirically, with a low-to-intermediate number of samples the sampled MMD between $P$ and $Q$ behaves like the MMD between $Q$ and a *uniform distribution over $P$'s support*, so minimising it does not force the densities to agree. Figure 7 shows on Gaussians that for $n\approx1$–10 the estimate against the uniform-on-support distribution can be lower than the estimate of $P$ against itself. Figure 6(b): 4 samples beat 10.
- **Counter-evidence to mention.** BRAC §4.4 could not reproduce the advantage of MMD over KL once each was tuned.
- **The divergence plot = Figure 1.** SAC on HalfCheetah-v2 trained on static **expert** data, for $n=1000,\ 10000,\ 100000,\ 1000000$ training points. Left panel "AverageReturn": vertical axis from −1000 to 1000. Right panel "log(Q)": vertical axis 0 to 30. Horizontal axis "TrainSteps", ticks 0.0K to 1.0K (Figure 3's caption says one x-step is 1000 gradient steps; Figure 1's caption does not repeat this). Message in the caption: returns are negative while log Q-values are large and positive, and more samples do not fix it. A slide should say "log Q on a 0–30 scale", i.e. Q-values of astronomically large size, rather than quote a single number: the curves' exact values are not given in the text.

## (h) BCQ — the three experiments of §3.1

All on Hopper-v1, an off-policy DDPG agent trained with **no interaction**, compared with the behavioural agent (Fig. 1):

- **Batch 1, final buffer.** A DDPG agent is trained for 1M steps with $\mathcal N(0,0.5)$ exploration noise and every transition is stored — a diverse dataset aimed at coverage. *Shown:* even with large, diverse data the value estimate is unstable and performance suffers.
- **Batch 2, concurrent.** A behavioural DDPG agent ($\mathcal N(0,0.1)$ noise) trains for 1M steps; the off-policy agent trains at the same time on the same replay buffer, never acting. *Shown:* identical data, same algorithm, yet a large performance gap in every trial — a difference in initial policy and hence state distribution is enough.
- **Batch 3, imitation.** A trained DDPG expert collects 1M transitions. *Shown:* the off-policy agent quickly learns non-expert actions, its value estimate diverges, and it fails.
- **Summary given by the paper.** In every case the off-policy agent is significantly worse than the behavioural agent. With maximisation, extrapolation error yields persistent overestimation; online this is corrected by collecting data in the over-valued region, offline it is never corrected.
- **Term.** *Extrapolation error* is introduced in the Introduction and defined in §3 as error from the mismatch between the dataset and the true state-action visitation of the current policy, with three causes: absent data, model bias, training mismatch. (BEAR's *bootstrapping error* and *OOD actions* name the same phenomenon from the backup's side.) §5 adds a fourth test for BCQ only: *imperfect demonstrations*.

## (i) SAC-N and EDAC

- **SAC-$N$ (Eq. 2).** SAC with $N$ independent Q-networks and the minimum over all $N$ in both target and actor:
  $$\min_{\phi_i}\mathbb E_{s,a,s'\sim\mathcal D}\Big[\Big(Q_{\phi_i}(s,a)-\big(r(s,a)+\gamma\,\mathbb E_{a'\sim\pi_\theta(\cdot|s')}\big[\min_{j=1..N}Q_{\phi'_j}(s',a')-\beta\log\pi_\theta(a'|s')\big]\big)\Big)^2\Big],$$
  $$\max_\theta\mathbb E_{s\sim\mathcal D,a\sim\pi_\theta(\cdot|s)}\Big[\min_{j=1..N}Q_{\phi_j}(s,a)-\beta\log\pi_\theta(a|s)\Big].$$
- **How many networks.** Tuned per environment: $N\in\{5,10,20\}$ for halfcheetah and walker2d (walker2d-expert up to 100); $N\in\{100,200,500,1000\}$ for hopper. §4 gives $N=500$ for hopper-medium; §5.1 says hopper needs 200 to 500 networks under SAC-$N$ and fewer than 50 under EDAC (Fig. 5).
- **Why this is uncertainty-based pessimism (§3, Eq. 3).** If $Q(s,a)$ is Gaussian with mean $m$ and standard deviation $\sigma$, then
  $$\mathbb E\Big[\min_{j=1..N}Q_j(s,a)\Big]\approx m(s,a)-\Phi^{-1}\!\Big(\frac{N-\frac\pi8}{N-\frac\pi4+1}\Big)\,\sigma(s,a),$$
  a lower confidence bound whose multiplier grows with $N$. Dataset actions have low ensemble variance because the Bellman loss ties the networks together there; OOD actions have high variance, so they are penalised more (Fig. 2a–c).
- **What EDAC adds (§4).** SAC-$N$ needs many networks when the action-gradients $\nabla_aQ_{\phi_j}(s,a)$ of the members align (Fig. 4). EDAC adds the regulariser
  $$J_{\mathrm{ES}}(Q_\phi):=\mathbb E_{s,a\sim\mathcal D}\Big[\frac1{N-1}\sum_{1\le i\ne j\le N}\big\langle\nabla_aQ_{\phi_i}(s,a),\nabla_aQ_{\phi_j}(s,a)\big\rangle\Big]$$
  (cosine similarity of normalised gradients, weight $\eta$), which raises the variance of Q-values near dataset actions in every direction. $\eta=0$ gives SAC-$N$; additionally $N=2$ gives SAC. The abstract's summary: ensemble size reduced to about a tenth.

## (j) MOPO, MOReL, COMBO

- **MOPO.** Theory: $\tilde r(s,a)=r(s,a)-\lambda u(s,a)$ with $u$ an admissible error estimator, $d_{\mathcal F}(\hat T(s,a),T(s,a))\le u(s,a)$ (Assumption 4.3), $\lambda=\gamma c$. **Practice (§4.3; Alg. 2, line 9):**
  $$\tilde r(s,a)=\hat r(s,a)-\lambda\max_{i=1,\ldots,N}\big\|\Sigma^i_\phi(s,a)\big\|_F,$$
  the largest, over ensemble members, of the Frobenius norm of the predicted covariance (the paper calls it the maximum standard deviation of the learned models); $\hat r$ is the mean predicted reward. The paper states this estimator has no theoretical guarantee and takes the max rather than the mean to be more conservative. Ensemble: 7 models trained, best 5 kept. **Rollout length $h$ and $\lambda$ searched over $\{1,5\}^2$** on D4RL (Table 6), short branched rollouts from dataset states as in MBPO; $h=5$ for halfcheetah-jump, 25 for ant-angle. Each SAC batch: 5% real, 95% model data.
- **MOReL.** **α-USAD (Def. 1, Eq. 2):** $U^\alpha(s,a)=\text{FALSE (known)}$ if $D_{TV}\big(\hat P(\cdot|s,a),P(\cdot|s,a)\big)\le\alpha$ can be guaranteed, TRUE (unknown) otherwise. **Pessimistic MDP (Def. 2):** state space $\mathcal S\cup\{\text{HALT}\}$;
  $$\hat P_p(s'|s,a)=\begin{cases}\delta(s'=\text{HALT})&\text{if }U^\alpha(s,a)=\text{TRUE or }s=\text{HALT}\\ \hat P(s'|s,a)&\text{otherwise}\end{cases}\qquad r_p(s,a)=\begin{cases}-\kappa&\text{if }s=\text{HALT}\\ r(s,a)&\text{otherwise.}\end{cases}$$
  HALT is absorbing. The text adds that unknown state-action pairs get reward $-\kappa$. **Practice (Eq. 3):** $\text{disc}(s,a)=\max_{i,j}\|f_{\phi_i}(s,a)-f_{\phi_j}(s,a)\|_2$ over an ensemble of 4 mean predictors; unknown iff $\text{disc}>\text{threshold}$; a model rollout that crosses the threshold is truncated and given a large negative reward.
- **COMBO and CQL.** COMBO states that it extends conservative Q-learning to the model-based setting (§3). Its Eq. 2 is CQL's Eq. 2 with (i) the push-down distribution $\rho(s,a)$ taken from **model rollouts** of the current policy instead of $\mu(a|s)$ at dataset states, (ii) the push-up on real data, (iii) the Bellman error on the mixture $d_f$ of real and model data. No $u(s,a)$ anywhere; the implementation otherwise follows MOPO, with the reward penalty replaced by conservative evaluation. Prop. 4.2 gives a condition under which it is less conservative than CQL; Remark 1 says it does not underestimate at every dataset state, as CQL does.

## (k) Decision Transformer, RvS, Brandfonbrener

- **What DT conditions on.** The last $K$ timesteps of (return-to-go, state, action), with $\hat R_t=\sum_{t'\ge t}r_{t'}$ undiscounted (Eq. 2); at test time a user-chosen target return, decremented by each observed reward. It predicts actions only. Gym: $K=20$.
- **Stitching evidence in the DT paper.** Only the toy graph (Fig. 2 and Appendix: 1,000 random walks of 10 steps on a 20-node graph). 15.8% of generated paths are not in the data and are described as stitched from suboptimal segments — with a **prior on returns that the other experiments do not use**. There is no AntMaze experiment in the paper.
- **Criticism from later papers.** IQL Table 1: DT scores 0.0 on all four medium and large AntMaze datasets (antmaze total 112.2 against IQL's 378.0). TT Table 2: DT averages 11.8 on AntMaze. Brandfonbrener et al. §3 and Appendix B: return-conditioned methods cannot stitch in general, even with infinite data. Paster et al.: fails under stochastic dynamics.
- **RvS finding.** A two-layer feed-forward MLP trained by maximum likelihood on (state, outcome) → action is competitive with TD methods and with DT; what matters is **model capacity with regularisation** (larger networks, dropout) and **which variable is conditioned on**. Goal conditioning (RvS-G) is strong on AntMaze and Kitchen; return conditioning (RvS-R) matches DT on Gym. Limits stated: weak on random data, where TD methods do better; on walker2d-medium-expert the achieved return takes only the two values present in the data (Fig. 6), i.e. the policy picks a subset of the data to imitate and does not interpolate. The paper finds it surprising that RvS-G does as well as dynamic-programming methods on tasks said to need stitching, and speculates that goals give compositionality in space.
- **Brandfonbrener's conditions (Thm 1).**
  1. *Return coverage*: $P_\beta(g=f(s_1)\,|\,s_1)\ge\alpha_f$ for all initial states — the conditioning return must actually occur in the data with probability at least $\alpha_f$.
  2. *Near determinism*: $P(r\ne r(s,a)\text{ or }s'\ne T(s,a)\,|\,s,a)\le\epsilon$ for all $(s,a)$ (the initial state may be random).
  3. *Consistency of $f$*: $f(s)=f(s')+r$ (the return-to-go bookkeeping).
  Then $\mathbb E_{s_1}[f(s_1)]-J(\pi_f^{\text{RCSL}})\le\epsilon\big(\tfrac1{\alpha_f}+2\big)H^2$, tight up to constants. Corollary 2: with $\epsilon=0$, $\alpha_f>0$ and $f(s_1)=V^*(s_1)$ the optimal policy is recovered. §4: $1/\alpha_f$ can be exponential in the horizon even in a deterministic MDP (Fig. 2). The introduction lists the three things RCSL needs and dynamic programming does not: nearly deterministic dynamics, knowledge of the right value to condition on, and that value being supported by the returns in the data.

## (l) D4RL

- **Gym-MuJoCo dataset types as defined in the paper (§5).**
  - *random*: rollouts of a randomly initialised policy.
  - *medium*: 1M samples from a SAC policy trained online and stopped early.
  - *medium-replay*: all samples in the replay buffer until the policy reaches the medium level.
  - *medium-expert*: equal amounts of expert demonstrations and suboptimal data (from a partially trained policy or a uniform-at-random policy).
  - *expert*: **not listed in the paper (v4)**. Its tables give four datasets per environment. The fully trained *expert* datasets are part of the D4RL release and are used by later papers (TD3+BC Table 2, EDAC Table 1), so "five types" is correct for the benchmark as used and incorrect as a description of the paper's tables.
  - "Medium is about one third of expert performance" is **not in the paper text** — UNVERIFIED there.
- **Normalised score (§6).** $\text{normalized score}=100\times\dfrac{\text{score}-\text{random score}}{\text{expert score}-\text{random score}}$. 0 = average return of a uniformly random policy over 100 episodes; 100 = a domain-specific expert (SAC for Gym-MuJoCo; the data-collecting controller for Maze2D and Flow; an estimate of the maximum possible score for AntMaze, Kitchen and CARLA; BC on human demonstrations fine-tuned with RL for Adroit). The paper says "roughly" 0–100; scores above 100 occur.
- **AntMaze and stitching.** An 8-DoF Ant in the Maze2D layouts (umaze, medium, large) with a **sparse 0–1 reward** at the goal. Data come from a goal-reaching policy following a waypoint planner. Three flavours: fixed start to the evaluation goal (antmaze-umaze); *diverse*: random goals from random starts; *play*: hand-picked goals, not necessarily the evaluation goal, from hand-picked starts. Hence no single trajectory in the diverse and play data needs to solve the evaluation task: the agent must join pieces of trajectories (Fig. 2: A→B and B→C give A→C), which the paper calls *stitching*, and the sparse reward means credit must be propagated through the joins. The behaviour policy is non-Markovian (it tracks visited waypoints).

## (m) Kumar et al. 2022 — when offline RL beats BC on expert data

- **Baseline fact (Thm 4.3, Practical Observation 4.1).** With exactly optimal data ($C^*=1$) and no structural assumption, no offline learner beats $|\mathcal S|H/N$; BC attains it. Offline RL and BC are then equally poor.
- **Condition 1: a few critical states (§4.2, Def. 4.1, Condition 4.1, Cor. 4.1).** A state is *non-critical* if a large set $G(s)$ of actions is good enough (each within $\varepsilon/H$ of the best value) while the other actions are worse by a gap $\Delta(s)$. If, under any policy, the occupancy of critical states is at most $p_c$, and $p_c=1/H$, a policy-constraint offline RL algorithm satisfies $\mathrm{SubOpt}(\hat\pi^*)\lesssim\mathrm{SubOpt}(\hat\pi_{BC})$.
  *Plain terms:* in most states many actions are fine and reward tells you which; RL learns those quickly from reward, while BC, which ignores reward, must see each state enough times to copy it. Only at the few states where one precise action matters (the narrow doorway, the grasp) are the two equally dependent on the data. The paper's counter-example is cliff-walking, where every state is critical.
- **Condition 2: initial-state shift (§4.2, Practical Observation 4.2).** If the start-state distribution changes between collection and deployment, $C^*>1$ even for a perfect expert, and offline RL can be preferred.
- **Condition 3: noisy-expert data on long horizons (§4.3, Cor. 4.2, Practical Observation 4.3).** With the coverage Condition 4.2, conservative offline RL on *noisy* data has suboptimality $\tilde O(\sqrt H)$, against $\tilde O(H)$ for BC with the same amount of *expert* data. Thm 4.4: one step of policy improvement is worse than $k$ steps here.
- **Standing assumptions.** Condition 3.2 (trajectory return bounded by 1: sparse, succeed-or-fail tasks) is what turns $H^2$ into $H$ throughout. Cor. 4.1 is proved under full state coverage.

## (n) COMs and CQL

The one verbatim statement in the COMs paper (arXiv v1, §3.1, just before Eq. 4): the approach is inspired by offline RL work (citing Kumar et al., 2020), where "a similar objective is used to learn conservative value functions".

Around it, in the paper's own account:

- §1: COMs builds on recent offline RL work (Levine et al. 2020; Kumar et al. 2020); it mines out-of-distribution inputs with overestimated values and penalises the predictions there.
- §4: the lower-bound result (Proposition 1) is proved by building on the analysis of conservative Q-learning; Appendix follows the proof of CQL's Theorem D.1 (the linear / NTK case).
- §3.1 promises to elaborate on the connection in Section 5, but **Section 5 (Related Work) of arXiv v1 discusses Bayesian optimisation, offline model-based optimisation and adversarial examples, and does not return to CQL.**

Precise relation, read off the two equations: COMs Eq. 4 has the form of **CQL's Eq. 2** — $\alpha\,(\mathbb E_{\mu}[\cdot]-\mathbb E_{\mathcal D}[\cdot])+\tfrac12\,$(squared error) — with $Q(s,a)\to\hat f_\theta(x)$ and the Bellman target $\hat{\mathcal B}^\pi\hat Q^k\to$ the observed label $y$. So there is **no bootstrapping**: it is supervised regression plus the conservative regulariser. The distribution $\mu(x)$ is built by gradient ascent on $\hat f_\theta$ from data points (the adversarial inputs the optimiser will visit), where CQL($\mathcal H$) uses the closed-form soft-max over actions. COMs is the one-step, contextless counterpart of CQL.

---

# Part C. Surprises and commonly misstated facts

1. **AWR: $\mu$ does not cancel, $Z(s)$ is dropped.** The behaviour density is never needed because the forward-KL projection turns $\mu$ into the sampling distribution. The state-dependent normaliser $Z(s)$ vanishes between Eqs. 38 and 39 without comment; AWAC points this out and tests it.
2. **Temperature conventions differ.** AWR: $\exp((R-V)/\beta)$, $\beta=0.05$. AWAC: $\exp(A/\lambda)$, $\lambda=0.3$ or $1.0$. CRR: $\exp(\hat A/\beta)$, $\beta=1$. IQL: $\exp(\beta(Q-V))$ with $\beta$ an *inverse* temperature, 3.0 or 10.0. A slide that reuses "$\beta$" across them will be wrong for one of them.
3. **CQL's two theorems are about two different objectives.** The pointwise bound (Thm 3.1) belongs to Eq. 1, which is *not* the objective anyone runs. The practical family (Eqs. 2–4) lower-bounds only $V^\pi$, and the paper says its Q is not a pointwise lower bound.
4. **CQL's $\alpha$ in the paper's D4RL runs is not a constant.** They use the Lagrange version with threshold $\tau$ (10 for Gym, 5 for Kitchen/Adroit). Fixed $\alpha=5.0$ is the alternative; 1.0, 4.0, 0.5 are Atari values.
5. **"BRAC-p" and "BRAC-v" are D4RL's names.** BRAC writes pr and vp. And BRAC's finding is negative: adaptive multipliers, weighted ensembles and the choice of divergence do not matter much; it explicitly fails to confirm BEAR's support-matching advantage.
6. **BEAR's Figure 1 is SAC on expert data**, with log Q on the right axis. It is the unlearning picture the tutorial reuses as its Figure 2.
7. **BCQ's $\Phi=0.05$ is not in the paper text** I could extract; cite the code if the number goes on a slide. $n=10$ and $\lambda=0.75$ are in the supplementary.
8. **D4RL's paper lists four Gym datasets, not five.** Expert-only datasets come from the released benchmark.
9. **Decision Transformer has no AntMaze result and its only stitching evidence is a toy graph that uses a return prior** not used elsewhere in the paper. DT also uses undiscounted returns-to-go.
10. **MOPO's practical penalty is the max over the ensemble of the Frobenius norm of the predicted covariance**, i.e. each member's learned predictive variance, with the max taken across members; it is not the disagreement between member means. The paper motivates the combination as covering both epistemic uncertainty (through the bootstrap ensemble) and aleatoric uncertainty (through the learned variance), and says itself that the estimator has no guarantee. MOReL is the one that uses disagreement between ensemble means.
11. **MOReL's HALT.** The transition to HALT is triggered by an unknown *state-action pair*; the formal reward definition attaches $-\kappa$ to the HALT state, and the prose says unknown pairs get $-\kappa$.
12. **SAC-$N$'s ensemble size is environment-specific**: 5–20 for halfcheetah and walker2d, 100–1000 (typically 200–500) for hopper. "SAC-N needs 500 networks" is true of hopper-medium only.
13. **Agarwal et al. is optimistic because of the data**: 50M tuples per game from a full DQN run. With 1% of it the result collapses. Their REM is neither a pessimistic nor a constrained method.
14. **Kumar et al. 2022 does not say offline RL beats BC on expert data in general.** With exactly optimal data and no structure they are equally bad (Thm 4.3). The gains need few critical states, a start-state shift, or noisy-expert data.
15. **COMs promises a discussion of its link to CQL in Section 5 that the arXiv version does not contain.** The verifiable link is the one sentence in §3.1 and the reuse of CQL's proof.
16. **Venues.** AWR, BRAC, AWAC, D4RL and the Levine tutorial are arXiv-only on their arXiv records (AWAC and D4RL carry no venue; BRAC and AWR are cited as preprints by IQL and TD3+BC). CQL's arXiv record still says "Preprint"; NeurIPS 2020 is confirmed through reference lists.
17. **IQL's Eq. 7 is written as a loss but must be maximised**; and IQL does report online fine-tuning (Table 2), which is often left out.
18. **TD3+BC does not solve AntMaze** (its own Table 8: 0–10 on medium and large mazes). Its claim is about Gym locomotion and run time.

# Part D. Items left UNVERIFIED

- BCQ $\Phi=0.05$ (paper text).
- BEAR ensemble size $K$ and number of backup action samples $p$ (in BEAR itself; BRAC states $k=4$).
- D4RL "medium ≈ one third of expert" (not in the paper text).
- CRR numerical results and Paster et al. numerical results (tables not transcribed).
- RvS Table 1 column assignment (wide table read from text extraction; values given, columns to be checked on the PDF).
- Jin et al.: the equation number of the linear-MDP $\Gamma_h$ (it is the display following Eq. 4.6).
- OpenReview pages were not opened (browser check). ICLR 2022 for IQL rests on Diffuser's reference list; RvS and Kumar et al. 2022 print ICLR 2022 in their own headers.

Source texts used for this report were the arXiv PDFs named above, read as text in a temporary folder that is not kept.
