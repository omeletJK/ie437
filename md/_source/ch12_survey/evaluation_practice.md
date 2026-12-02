# Offline RL survey, part B: knowing a policy is good before deploying it, and how it is done in practice

Prepared 2026-12-02 for two 90-minute final-year undergraduate lectures on offline reinforcement learning.

## How to read the verification marks

- **[OPENED]** the paper's full text was opened in this session (arXiv HTML / ar5iv / author PDF) and the stated details were read there.
- **[ABSTRACT]** only the arXiv / proceedings abstract page was opened; title, authors, venue and abstract-level claims are checked, nothing deeper.
- **[UNVERIFIED]** not opened in this session. The item is from background knowledge or a search snippet and should be checked before it goes on a slide.
- Formulas are written in one common notation (mine): behaviour policy $\pi_b$, evaluation policy $\pi_e$, horizon $H$, discount $\gamma$, $n$ logged trajectories, per-step ratio $\rho_t=\pi_e(a_t\mid s_t)/\pi_b(a_t\mid s_t)$, cumulative ratio $\rho_{1:t}=\prod_{k=1}^{t}\rho_k$. Where a paper's own equation was read, the equation number is given.
- Direct quotation is avoided on purpose; findings are paraphrased. Numbers are the papers' own unless a line says "constructed here".
- Toy examples marked **constructed here** are mine; their arithmetic was checked numerically in this session.

---

# Part 1 — Off-policy evaluation (OPE)

The question: given logged trajectories from $\pi_b$, estimate $V(\pi_e)=\mathbb{E}_{\pi_e}\big[\sum_{t=1}^{H}\gamma^{t-1}r_t\big]$ without running $\pi_e$.

## 1.1 Importance sampling family

**Citation.** Doina Precup, Richard S. Sutton, Satinder P. Singh. "Eligibility Traces for Off-Policy Policy Evaluation." Proc. 17th International Conference on Machine Learning (ICML 2000), pp. 759–766. Citation metadata confirmed on a bibliographic record and by search; **the paper's own text is [UNVERIFIED]** (the UMass repository and CORE both returned HTTP 403, and Sutton's site failed on a certificate error). The estimator formulas below were read as restated in Jiang & Li 2016 (Eqs. 4–5), Thomas et al. 2015 (Eq. 1) and Levine et al. 2020 (Eq. 5 and following), all [OPENED].

**Trajectory-wise (ordinary) IS.**

$$\hat V_{\mathrm{IS}}=\frac{1}{n}\sum_{i=1}^{n}\rho^{(i)}_{1:H}\,\Big(\sum_{t=1}^{H}\gamma^{t-1}r^{(i)}_t\Big)$$

**Weighted (self-normalised) IS.**

$$\hat V_{\mathrm{WIS}}=\frac{\sum_{i=1}^{n}\rho^{(i)}_{1:H}\,G^{(i)}}{\sum_{i=1}^{n}\rho^{(i)}_{1:H}},\qquad G^{(i)}=\sum_{t=1}^{H}\gamma^{t-1}r^{(i)}_t$$

**Per-decision (step-wise) IS.** A reward at time $t$ does not depend on later actions, so it is weighted only by the ratios up to $t$:

$$\hat V_{\mathrm{PDIS}}=\frac{1}{n}\sum_{i=1}^{n}\sum_{t=1}^{H}\gamma^{t-1}\rho^{(i)}_{1:t}\,r^{(i)}_t$$

**Assumptions.**
1. Coverage (positivity / absolute continuity): $\pi_b(a\mid s)>0$ wherever $\pi_e(a\mid s)>0$. Thomas et al. 2015 [OPENED] state that IS is unbiased under exactly this condition, and show in their appendix that when it fails and returns are non-negative, the expected IS estimate is only a lower bound on the true value.
2. The behaviour probabilities $\pi_b(a_t\mid s_t)$ are known or can be estimated well.
3. No unobserved confounding: the logged state contains everything the behaviour policy used.
4. i.i.d. trajectories, and $\pi_e$ chosen independently of the evaluation data (Jiang & Li 2016 [OPENED] state the independence requirement and recommend a data split).

**Properties.** Ordinary IS and PDIS are unbiased; WIS is biased for finite $n$ but consistent. Thomas & Brunskill 2016 [OPENED] give the cleanest intuition for the WIS bias: with a single trajectory the weight normalises to 1, so the estimator returns the behaviour policy's return; as $n$ grows its expectation moves from $V(\pi_b)$ to $V(\pi_e)$.

**Known failure mode.** The weight is a product of $H$ ratios, so its variance grows exponentially in the horizon (Liu et al. 2018 [OPENED]; Liu, Bacon & Brunskill, arXiv:1910.06508 [OPENED], prove a lower bound exponential in $H$ with a rate set by the KL divergence between the two policies, and note that the typical weight shrinks towards zero while rare trajectories carry the mean). Symptoms in practice: a tiny effective sample size, an estimate dominated by a handful of trajectories, and ordinary-IS values far outside the range of possible returns. WIS and PDIS reduce variance but do not remove the exponential dependence. Liu, Bacon & Brunskill also give two-step counter-examples in which PDIS or the stationary estimator has *higher* variance than plain IS, so "drop more ratios" is not a theorem.

## 1.2 Doubly robust (DR)

**Citations.**
- Nan Jiang, Lihong Li. "Doubly Robust Off-policy Value Evaluation for Reinforcement Learning." ICML 2016 (arXiv:1511.03722). [OPENED]
- Philip S. Thomas, Emma Brunskill. "Data-Efficient Off-Policy Policy Evaluation for Reinforcement Learning." ICML 2016, PMLR 48:2139–2148 (arXiv:1604.00923). [OPENED]

**Estimator (Jiang & Li, Eq. 10).** With an approximate $\hat Q$ and $\hat V(s)=\sum_a\pi_e(a\mid s)\hat Q(s,a)$, computed backwards along each trajectory:

$$V_{\mathrm{DR}}^{0}:=0,\qquad V_{\mathrm{DR}}^{H+1-t}:=\hat V(s_t)+\rho_t\Big(r_t+\gamma V_{\mathrm{DR}}^{H-t}-\hat Q(s_t,a_t)\Big)$$

and the estimate is the average of $V_{\mathrm{DR}}^{H}$ over trajectories. Unrolled, it is the model's prediction plus importance-weighted corrections of the model's one-step errors:

$$\hat V_{\mathrm{DR}}=\frac{1}{n}\sum_{i=1}^{n}\Big[\hat V(s^{(i)}_1)+\sum_{t=1}^{H}\gamma^{t-1}\rho^{(i)}_{1:t}\big(r^{(i)}_t+\gamma\hat V(s^{(i)}_{t+1})-\hat Q(s^{(i)}_t,a^{(i)}_t)\big)\Big]$$

**Assumptions.** Same as IS (known $\pi_b$, coverage, independence of $\hat Q$ and $\pi_e$ from the evaluation trajectories). "Doubly robust" means the estimate is right if *either* the ratios are right *or* $\hat Q$ is right.

**Properties (Jiang & Li, Theorem 1).** Unbiased for any $\hat Q$ that is independent of the evaluation data; $\hat Q$ enters the variance only through $\hat Q-Q$, so a better model means lower variance; step-wise IS is the special case $\hat Q\equiv 0$. Their Cramér–Rao-style lower bound for tree MDPs shows that the part of the variance due to transition randomness cannot be removed by any unbiased estimator, and DR with a perfect $\hat Q$ attains the bound.

**Thomas & Brunskill's additions.** Weighted DR (WDR) replaces $\rho^{(i)}_{1:t}/n$ by the self-normalised weight $w^{(i)}_t=\rho^{(i)}_{1:t}/\sum_j\rho^{(j)}_{1:t}$: biased, strongly consistent, usually much lower MSE. MAGIC blends the pure model-based estimate and WDR by mixing partial-horizon returns with weights chosen to minimise estimated MSE. Their two toy domains make the trade-off concrete: **ModelFail** (4 states, horizon 2, three states aliased, so the fitted MDP model is wrong even with infinite data; IS-type estimators win) and **ModelWin** (stochastic 4-state MDP, horizon 20, model class correct; the model wins and IS-type estimators are noisy).

**Known failure mode.** The importance weights are still inside, so with a long horizon and a mediocre $\hat Q$ the variance is still exponential. With an *estimated* behaviour policy and little data, hybrids can do worse than the direct method they wrap (Voloshin et al. [OPENED]).

## 1.3 Fitted Q Evaluation (FQE)

**Citation.** Hoang M. Le, Cameron Voloshin, Yisong Yue. "Batch Policy Learning under Constraints." ICML 2019, PMLR 97:3703–3712 (arXiv:1903.08738). [OPENED]

**Roots.** Le et al. present FQE as Fitted Q Iteration (Ernst, Geurts & Wehenkel, JMLR 2005 [UNVERIFIED, as cited by Le et al.]) with the max over next actions replaced by the evaluated policy's action, and contrast their analysis with the approximate-dynamic-programming analysis of Munos & Szepesvári (JMLR 2008 [UNVERIFIED, as cited by Le et al.]). The linear special case is LSTD-Q inside LSPI (Lagoudakis & Parr, JMLR 2003 [UNVERIFIED]).

**Algorithm.** Start from $Q_0$; for $k=1,\dots,K$ solve the regression

$$Q_k=\arg\min_{f\in\mathcal F}\frac{1}{n}\sum_{i=1}^{n}\Big(f(s_i,a_i)-\big[r_i+\gamma\,Q_{k-1}(s'_i,\pi_e(s'_i))\big]\Big)^2,\qquad \hat V_{\mathrm{FQE}}=\mathbb{E}_{s_0}\big[Q_K(s_0,\pi_e(s_0))\big]$$

(for a stochastic $\pi_e$, replace $Q_{k-1}(s',\pi_e(s'))$ by $\mathbb{E}_{a'\sim\pi_e}Q_{k-1}(s',a')$). No importance weights appear, and $\pi_b$ need not be known.

**Assumptions.** (a) Concentrability: the data distribution covers the state-actions $\pi_e$ visits, with a bounded ratio; (b) the function class is (approximately) closed under the policy's Bellman backup, i.e. small inherent Bellman error.

**Guarantee (Le et al., Theorem 4.2).** The error is bounded by a factor of order $\gamma^{1/2}/(1-\gamma)^{3/2}$ times $\sqrt{\beta_\mu}$ (the concentrability coefficient) times the inherent Bellman error plus the regression error, plus a term that decays as $\gamma^{K/2}$.

**Known failure mode.** FQE is offline RL's own disease in a milder form: if $\pi_e$ takes actions the data does not contain, the regression target queries $Q_{k-1}$ where it was never fitted, and the error is bootstrapped. It has its own hyperparameters (network, steps, learning rate) that again cannot be tuned offline (Zhang & Jiang 2021 [ABSTRACT] call this the chicken-and-egg problem). Paine et al. [OPENED] saw FQE diverge for one D4PG/cartpole case. In Fu et al. [OPENED] every estimator, FQE included, was much less reliable on narrow, D4RL-style data than on broad data.

## 1.4 Marginalised importance sampling and the DICE family

**Citations.**
- Qiang Liu, Lihong Li, Ziyang Tang, Dengyong Zhou. "Breaking the Curse of Horizon: Infinite-Horizon Off-Policy Estimation." NeurIPS 2018, spotlight (arXiv:1810.12429). [OPENED]
- Ofir Nachum, Yinlam Chow, Bo Dai, Lihong Li. "DualDICE: Behavior-Agnostic Estimation of Discounted Stationary Distribution Corrections." NeurIPS 2019 (arXiv:1906.04733). [OPENED]

**The paragraph for the lecture.** Trajectory IS asks "how much more likely is this *whole trajectory* under the new policy?", and the answer is a product of $H$ ratios; a product of $H$ random factors has a variance that grows exponentially in $H$, and that is the *curse of horizon*. But the value of a policy depends only on *how often it visits each state-action pair*, not on the order of visits. So ask instead "how much more often does the new policy visit *this state*?" That is one ratio per sample, $w(s)=d^{\pi_e}(s)/d^{\pi_b}(s)$, with no product over time:

$$V(\pi_e)\;\propto\;\mathbb{E}_{(s,a)\sim d^{\pi_b}}\big[\,w(s)\,\tfrac{\pi_e(a\mid s)}{\pi_b(a\mid s)}\,r(s,a)\big]$$

(Liu et al.; their empirical estimator self-normalises the weights). The price is that $w$ is unknown and must be *learned* from the same data, by solving a minimax problem that enforces the stationarity (flow-balance) equation of $d^{\pi_e}$. DualDICE goes one step further and estimates the state-action ratio $w_{\pi/\mathcal D}(s,a)=d^{\pi_e}(s,a)/d^{\mathcal D}(s,a)$ directly, so that $V(\pi_e)=\mathbb{E}_{(s,a,r)\sim d^{\mathcal D}}[w_{\pi/\mathcal D}(s,a)\,r]$ and the behaviour policy never has to be known ("behaviour-agnostic"). Its objective (Eq. 6) is

$$\min_{\nu}\;\tfrac12\,\mathbb{E}_{(s,a)\sim d^{\mathcal D}}\big[(\nu-\mathcal B^{\pi_e}\nu)(s,a)^2\big]-(1-\gamma)\,\mathbb{E}_{s_0,\;a_0\sim\pi_e}\big[\nu(s_0,a_0)\big],\qquad \mathcal B^{\pi_e}\nu(s,a)=\gamma\,\mathbb{E}_{s',\,a'\sim\pi_e}\nu(s',a')$$

and the Bellman residual of the minimiser equals the wanted ratio.

**Assumptions.** Coverage of states and actions ($d^{\pi_e}>0\Rightarrow d^{\mathcal D}>0$, bounded ratio); a discriminator / function class rich enough; ergodicity (average-reward case) or $\gamma<1$.

**Known failure mode.** The variance problem is traded for an optimisation and function-approximation problem: a saddle-point objective that is hard to train, with bias from the function class. In Fu et al.'s deep benchmark [OPENED] the DICE method and VPM were clearly worse than FQE and model-based estimators on the RL Unplugged tasks. In Voloshin et al. [OPENED] the Liu et al. estimator ("IH") was strong for long horizons and large policy mismatch in tabular problems and weak on pixel domains.

## 1.5 Model-based OPE (the "approximate model" or direct method)

**What it is.** Fit a dynamics and reward model $\hat P,\hat r$ to the logged transitions by supervised learning, then roll $\pi_e$ out inside the model:

$$\hat V_{\mathrm{MB}}=\mathbb{E}_{s_0\sim\hat d_0}\,\mathbb{E}_{\hat P,\pi_e}\Big[\sum_{t=1}^{H}\gamma^{t-1}\hat r(s_t,a_t)\Big]$$

**Citations.** For deep continuous control: Michael R. Zhang, Tom Le Paine, Ofir Nachum, Cosmin Paduraru, George Tucker, Ziyu Wang, Mohammad Norouzi. "Autoregressive Dynamics Models for Offline Policy Evaluation and Optimization." ICLR 2021 (arXiv:2104.13877) [ABSTRACT]: models that generate the next-state dimensions one after another fit held-out data better than feed-forward ones and gave the best OPE on RL Unplugged. As a baseline family it is "AM" in Thomas & Brunskill 2016 and Voloshin et al. and "MB-FF / MB-AR" in Fu et al. (all [OPENED]). The classical analysis of plug-in model estimates (Mannor, Simester, Sun & Tsitsiklis, Management Science 2007) and the simulation lemma (Kearns & Singh 2002) are [UNVERIFIED].

**Assumptions.** The model class can represent the true dynamics (no aliasing or hidden state), and the data covers the state-actions that $\pi_e$'s *model rollouts* visit.

**Known failure mode.** One-step model errors compound over the rollout. Levine et al. 2020 [OPENED] reproduce the Janner et al. bound in which the gap between true and model return is controlled by $\dfrac{2\gamma r_{\max}(\epsilon_m+2\epsilon_\pi)}{(1-\gamma)^2}+\dfrac{4r_{\max}\epsilon_\pi}{1-\gamma}$, with $\epsilon_m$ the model's one-step error and $\epsilon_\pi$ the policy shift. If the model class is wrong, the estimate is biased even with infinite data (ModelFail). Gottesman et al. 2018 [OPENED] show the practical face of this on sepsis data: the model-based estimate was so optimistic that it implied almost zero mortality. Evidence is mixed: the approximate model was often among the worst methods in Voloshin et al., yet among the best with FQE in Fu et al.'s RL Unplugged tasks.

## 1.6 Empirical comparisons

### Voloshin, Le, Jiang, Yue — "Empirical Study of Off-Policy Policy Evaluation for Reinforcement Learning"
arXiv:1911.06854 (v1 Nov 2019, v3 Nov 2021); NeurIPS 2021 Datasets and Benchmarks track (venue confirmed by search on the NeurIPS site, paper text [OPENED] on ar5iv). Benchmark suite: COBS.

- **Metric.** Relative MSE (MSE over seeds divided by the squared true value), plus "near-top frequency": the share of experimental conditions in which a method is within 10% of the best.
- **Methods.** IPS family (IS, PDIS, WIS, PDWIS); direct methods (approximate model, FQE, Q-Reg, MRDR, $Q^\pi(\lambda)$, Retrace($\lambda$), Tree-Backup($\lambda$), IH); hybrids (DR, WDR, MAGIC).
- **Findings.** No method or class wins everywhere. Among IPS variants the weighted per-decision one is best. Among direct methods FQE, $Q^\pi(\lambda)$ and IH are best; FQE is the most data-efficient. WDR usually beats DR; MAGIC wrapped around FQE was the single most frequently near-top method (30.0%), then FQE (23.7%), IH (19.0%), $Q^\pi(\lambda)$ (15.0%), PDWIS (4.7%).
- **Guidelines.** IPS degrades with horizon because the weights blow up; policy mismatch can matter as much as horizon; direct methods degrade more gracefully with mismatch; hybrids help when the function class is badly misspecified and data is plentiful, and hurt with little data and an estimated behaviour policy or in very stochastic environments. In one very long, sparse-reward pixel domain, no direct method convincingly beat simply averaging the logged returns.

### Fu, Norouzi, Nachum, Tucker, Wang, Novikov, Yang, Zhang, Chen, Kumar, Paduraru, Levine, Paine — "Benchmarks for Deep Off-Policy Evaluation" (DOPE)
ICLR 2021 (arXiv:2103.16596). [OPENED]

- **Metrics.** (1) Absolute error $|V^\pi-\hat V^\pi|$; (2) **Spearman rank correlation** between estimated and true values across a set of candidate policies; (3) **regret@k**: true value of the best policy in the whole set minus the true value of the best policy among the top-$k$ by estimated value.
- **Methods.** FQE (two implementations), model-based (feed-forward and autoregressive), IS with a learned behaviour policy, DR, DICE, VPM.
- **Findings.** On RL Unplugged tasks (broad data) FQE and the model-based estimators clearly beat IS, VPM and DICE on all three metrics. On D4RL tasks (narrower data) FQE was best on absolute error and regret@1, while IS and DR were better on rank correlation. Average rank correlation fell from 0.69 (RL Unplugged) to 0.25 (D4RL). No method was close to an oracle on any metric, none was robust to changes in the dataset, and on long-horizon AntMaze no method achieved a good absolute error.

### What the two studies agree on (for the slide)
FQE is the most consistently reliable single estimator; importance sampling is usable only for short horizons and policies close to the data; nothing is reliable enough to be trusted alone; and "accurate value" and "correct ranking" are different goals that can favour different estimators.

## 1.7 High-confidence OPE and safe policy improvement

**Citations.**
- Philip S. Thomas, Georgios Theocharous, Mohammad Ghavamzadeh. "High Confidence Off-Policy Evaluation." AAAI 2015. [OPENED — author's PDF; the venue is the standard citation and is not printed on the pages read.]
- Philip S. Thomas, Georgios Theocharous, Mohammad Ghavamzadeh. "High Confidence Policy Improvement." ICML 2015, PMLR 37:2380–2388. [ABSTRACT]

**The paragraph for the lecture.** A point estimate is not what a plant manager needs; the question is "with 95% confidence, is the new policy at least as good as the current one?" Thomas et al. compute one importance-weighted return per logged trajectory, which is an unbiased sample of $V(\pi_e)$, and apply a concentration inequality to obtain a lower confidence bound. The obstacle is the heavy upper tail of those samples. In their mountain-car illustration with 100,000 trajectories the largest *possible* importance-weighted return is about $10^{9.4}$, the largest *observed* is about 316, and the mean is 0.191; Hoeffding's bound returned a lower bound of about −5.8 million and the empirical Bernstein bound about −130,000, both useless, while their new bound, which truncates the tail at a data-chosen threshold, returned 0.154. On a digital-marketing problem built from real logs (horizon 20, about 0.4% of steps rewarded), 2 million logged trajectories were enough to certify with 95% confidence that a new policy (true value about 0.086) beat the deployed one (about 0.0765); the bound tightened with 5 million. High-confidence *policy improvement* closes the loop: split the data, propose a candidate on one part, run the safety test on the other, and return no policy at all unless the candidate passes, so that the probability of deploying a policy worse than the user's threshold is at most $\delta$. The lesson for students: the guarantee is real, but it is bought with millions of trajectories on a horizon of 20, and it inherits every IS assumption (known behaviour probabilities, coverage, no hidden confounders).

---

# Part 2 — Offline model selection and workflow

The practical form of the OPE question: an offline RL run produces dozens of candidate policies (algorithms × hyperparameters × checkpoints). Which one is deployed, when none may be tried?

## 2.1 Paine et al. — "Hyperparameter Selection for Offline Reinforcement Learning"
Tom Le Paine, Cosmin Paduraru, Andrea Michi, Caglar Gulcehre, Konrad Zolna, Alexander Novikov, Ziyu Wang, Nando de Freitas. arXiv:2007.09055, July 2020 (arXiv preprint; no peer-reviewed venue is listed on the arXiv page). [OPENED]

- **Setup.** 256 policies per task (64 behaviour cloning, 128 CRR, 64 D4PG) on DM Control Suite, a Jaco-arm manipulation suite with camera input, and DM Locomotion humanoids from egocentric images. Offline statistics compared: the critic's value at initial states $\hat V(s_0)$, a soft classification-style statistic, average Q over the dataset, and TD error; each computed either from the critic the offline RL algorithm itself trained, or from a fresh critic trained by FQE for the finished policy. Metrics: Spearman rank correlation, regret@k, absolute error.
- **Finding 1.** Offline RL algorithms are not robust to hyperparameters, so selection matters.
- **Finding 2.** The algorithm's own critic overestimates on every task; the overestimation is largest for D4PG (no constraint towards the data), then CRR, then BC, and it is worse on the harder domains. TD error is a poor ranking signal.
- **Finding 3.** Re-evaluating each policy with FQE and ranking by $\hat V(s_0)$ was the best recipe: rank correlation above 0.9 on most tasks for BC and CRR, regret@5 often near zero. It fails where the policy leaves the data (D4PG on the locomotion tasks).
- **The three takeaways, as the authors list them.** Use an algorithm that keeps the policy close to the behaviour policy; re-estimate its value with FQE; rank by the FQE value at the initial states.
- **How to tell it in class.** Offline selection works exactly as far as the candidates stay inside the data. The selection problem and the learning problem have the same cure.

## 2.2 Kumar, Singh, Tian, Finn, Levine — "A Workflow for Offline Model-Free Robotic Reinforcement Learning"
CoRL 2021 (arXiv:2109.10813). [OPENED]

The paper treats conservative Q-learning (CQL) like supervised learning and asks for the analogue of "training loss against validation loss", using only quantities visible during offline training.

| Symptom during training | Diagnosis | Remedy |
|---|---|---|
| Average Q-value on dataset samples rises, then falls with more gradient steps; the CQL training objective and regulariser become very small | **Overfitting** | Reduce capacity or regularise: dropout on the Q-network, a variational information bottleneck on the representation. Select the checkpoint at the Q-value peak (just after it, if the actor lags the critic) |
| TD error and CQL regulariser stay large, and both drop when the same run is repeated with a bigger network | **Underfitting** | Add capacity: a ResNet-style network, the DR3 regulariser |
| Still overfitting after the remedies | — | Lower the conservatism weight $\alpha$ |
| Still underfitting after adding capacity | — | Raise $\alpha$ |

A rule of thumb from the paper for underfitting: the Q-error is roughly the TD error divided by $(1-\gamma)$; if that spans the whole range of feasible Q-values, the fit is too poor to trust.

**Real-robot evidence (small trial counts).** Sawyer, two tasks, 100 trajectories each: baseline CQL 0/12 and 0/12; after the underfitting fix (ResNet) 9/12 and 8/12. WidowX pick-and-place, 200 trajectories from a noisy scripted policy with 35% success: baseline CQL at the checkpoint the rule selects scored 7/9 and decayed to 2/9 at later checkpoints; with the information bottleneck, later checkpoints scored 7/9 to 8/9. The diagnostics are specific to CQL and are heuristics, not guarantees.

## 2.3 Work since 2021 on offline policy selection and online budgets

- **Konyushkova, Chen, Paine, Gulcehre, Paduraru, Mankowitz, Denil, de Freitas. "Active Offline Policy Selection." NeurIPS 2021 (arXiv:2106.10251). [OPENED]** Treats selection as a budgeted experiment: a Gaussian process over policy values, started from FQE estimates, with a kernel that says two policies are similar if they choose similar actions on the dataset's states, and a UCB rule choosing which policy to run next. With 50 to 200 candidates, some tens to about 200 online episodes cut the regret of OPE-only selection substantially (more than halved before 100 episodes on the manipulation suite); spending the same episodes uniformly was *worse* than OPE alone because single-episode returns are noisy. Includes a real-robot test.
- **Kurenkov, Kolesnikov. "Showing Your Offline Reinforcement Learning Work: Online Evaluation Budget Matters." ICML 2022 (arXiv:2110.04156). [OPENED]** Defines the online evaluation budget as the number of trained policies that are deployed for evaluation, and reports "expected online performance" as a function of it. Rankings of algorithms flip with the budget: on a NeoRL Hopper dataset BC is ahead of CQL at budgets 1 and 3 (1794 against 1773, then 2179 against 2072), while CQL's commonly reported figure (2832) needs 30 deployed policies. Behaviour cloning is often the right choice when the budget is small.
- **Qin, Gao, Zhang, Xu, Huang, Li, Zhang, Yu. "NeoRL: A Near Real-World Benchmark for Offline Reinforcement Learning." arXiv:2102.00714, 2021. [OPENED]** Conservative-data benchmark with held-out data for validation. FQE-based selection on nine Walker2d tasks had an average rank correlation of about zero (−0.005 ± 0.222) and was worse than random selection in 5 of 9 tasks. In online evaluation, offline RL failed to beat BC in 153 of 306 configurations.
- **Tang, Wiens. "Model Selection for Offline Reinforcement Learning: Practical Considerations for Healthcare Settings." MLHC 2021 (arXiv:2107.11003). [OPENED]** On a sepsis simulator with 96 candidate Q-networks, FQE ranked best (Spearman about 0.89) but is expensive; WIS about 0.74; the approximate model about 0.66; the learner's own Q-values and TD errors below 0.3. Proposes a two-stage filter: cheap WIS to prune, FQE on the survivors.
- **Zhang, Jiang. "Towards Hyperparameter-free Policy Selection for Offline Reinforcement Learning." NeurIPS 2021 (arXiv:2110.14000). [ABSTRACT]** Names the chicken-and-egg problem (OPE needs its own hyperparameters) and proposes selection by a tournament among candidate value functions (BVFT).
- **Nie, Flet-Berliac, Jordan, Steenbergen, Brunskill. "Data-Efficient Pipeline for Offline Reinforcement Learning with Limited Data." NeurIPS 2022 (arXiv:2210.08642). [ABSTRACT]** Brings repeated train/validation splitting from supervised learning to offline RL; reports that with small datasets a single split gives unreliable selection.
- **Liu, Nagarajan, Patterson, White. "When is Offline Policy Selection Sample Efficient for Reinforcement Learning?" arXiv:2312.02355 (Dec 2023; arXiv comment: AAMAS 2026). [ABSTRACT]** Proves that offline policy selection is, in the worst case, as hard as OPE itself (by reducing OPE to selection); Bellman-error-based selection can be cheaper but needs stronger assumptions. This is the cleanest theoretical statement of "fully offline tuning cannot be easy in general".
- **Kiyohara, Kishimoto, Kawakami, Kobayashi, Nakata, Saito. "Towards Assessing and Benchmarking Risk-Return Tradeoff of Off-Policy Evaluation." ICLR 2024 (arXiv:2311.18207). [ABSTRACT]** Views OPE as shortlisting the top-$k$ policies for an online A/B test and scores estimators by a Sharpe-ratio-style metric (SharpeRatio@k), so that an estimator that occasionally shortlists a dangerous policy is penalised.
- **Jackson, Berdica, Liesen, Whiteson, Foerster. "A Clean Slate for Offline Reinforcement Learning." arXiv:2504.11453, April 2025 (venue not stated on the page). [OPENED]** Argues that published offline RL results mix algorithm quality with hidden online tuning budgets. Protocol: train a set of policies over the method's hyperparameter range, let a UCB bandit choose among them with noisy single-episode returns, and plot the true score of the chosen policy against the number of online evaluation episodes. No algorithm is best across datasets; the model-based methods tested never beat BC on the non-locomotion datasets; the ranking depends on the budget.
- **Liu, Zhao, Agarwal, Liu, Huang, Amortila, Jiang. "Model Selection for Off-policy Evaluation: New Algorithms and Experimental Protocol." arXiv:2502.08021, 2025. [ABSTRACT]** Tuning the evaluator itself: selecting among candidate value functions or candidate dynamics models for OPE, with guarantees.
- **Bozkurt, Xu, Zhang, Pajic, Motai. "Adaptive Policy Selection and Fine-Tuning under Interaction Budgets for Offline-to-Online Reinforcement Learning." arXiv:2605.05123, May 2026. [ABSTRACT]** Starts from the premise that OPE is unreliable enough that committing to the single top-ranked policy is fragile; trains several candidates, uses OPE as the prior, and spends a fixed interaction budget on selection and fine-tuning together with a UCB rule.

**The honest summary for the slide.** As of 2026 there is no method that reliably picks the best offline-trained policy from logged data alone. The field has moved from "solve offline selection" to "state the online budget and spend it well": OPE to shortlist, then a small, careful online test.

## 2.4 What D4RL-style papers actually do, and the criticism

- **D4RL itself** (Fu, Kumar, Nachum, Tucker, Levine. "D4RL: Datasets for Deep Data-Driven Reinforcement Learning." arXiv:2004.07219). [OPENED] Every task ships a simulator, and the reported number is the online return in it, normalised as $100\times(\text{score}-\text{random})/(\text{expert}-\text{random})$. The authors say OPE is not yet reliable enough to replace this, criticise earlier work for tuning hyperparameters online in the simulator, and propose a split into "training" tasks (tuning allowed) and "evaluation" tasks (no tuning).
- **In practice** the split is rarely honoured. Fujimoto & Gu, "A Minimalist Approach to Offline Reinforcement Learning" (arXiv:2106.06860; NeurIPS 2021 venue [UNVERIFIED]) [OPENED] point out that tuning by environment interaction contradicts the purpose of offline RL, that some prior methods report no train/validation split for their changes, and that offline-trained policies show large episode-to-episode and checkpoint-to-checkpoint variation, so *which checkpoint is reported* matters.
- **The criticisms, collected.** (1) Hyperparameters are selected with online rollouts per dataset, so the reported score is a best-of-$N$ that an actual offline user could not obtain (Kurenkov & Kolesnikov; Jackson et al.). (2) The number of tuning runs is often not reported. (3) Scores are compared against the dataset's average return, when the fair baseline is behaviour cloning or the deterministic version of the behaviour policy (NeoRL). (4) Benchmark data comes from exploratory or replay-buffer policies; real logs are narrow and come from a competent, conservative controller (NeoRL; Levine et al. 2020 call replay-buffer evaluation unrealistic). (5) With a realistic budget of one to a few deployments, BC is frequently as good as the offline RL method.

---

# Part 3 — Theory in plain words

## 3.1 Why offline RL is impossible without coverage or structure

- **Concentrability.** Jinglin Chen, Nan Jiang. "Information-Theoretic Considerations in Batch Reinforcement Learning." ICML 2019 (arXiv:1905.00360). [OPENED] The concentrability coefficient $C$ is the smallest number such that every state-action distribution $\nu$ that *some* policy can reach satisfies $\nu(s,a)/\mu(s,a)\le C$ for the data distribution $\mu$. Plain words: nothing any policy might do is more than $C$ times under-represented in the data. Under this assumption and Bellman completeness (the function class is closed under the Bellman backup, which is stronger than merely containing $Q^\star$), fitted Q iteration needs about $n=O\!\big(C\ln(|\mathcal F|/\delta)\,/\,(\epsilon^2(1-\gamma)^4)\big)$ samples. Without a bound on $C$ the paper gives MDP families where no batch algorithm has polynomial sample complexity, even if the learner may choose the data distribution; and it conjectures that realizability alone (the class contains $Q^\star$) is not enough even with concentrability.
- **Linear realizability is not enough.** Ruosong Wang, Dean P. Foster, Sham M. Kakade. "What are the Statistical Limits of Offline RL with Linear Function Approximation?" ICLR 2021 (arXiv:2010.11895; venue confirmed by search, text [OPENED]). Suppose the value of *every* policy is exactly linear in $d$ known features, and the data covers every feature direction well (smallest eigenvalue of the feature covariance $1/d$, the best possible). Even so, estimating the value of a given policy to constant accuracy needs $\Omega\big((d/2)^{H}\big)$ samples. Plain words: a well-specified linear model with well-spread data can still be useless offline, because an error in a direction the data sees weakly is multiplied at every backup (geometric error amplification). What rescues it: small distribution shift between the data and the target policy, or Bellman completeness.
- **The conjecture resolved.** Dylan J. Foster, Akshay Krishnamurthy, David Simchi-Levi, Yunzong Xu. "Offline Reinforcement Learning: Fundamental Barriers for Value Function Approximation." COLT 2022 (arXiv:2111.10919). [ABSTRACT] Proves Chen & Jiang's conjecture: with concentrability *and* realizability both holding, any algorithm can still need a number of samples polynomial in the size of the state space. Plain words: good coverage plus a function class that contains the answer is still not sufficient; offline RL needs either stronger coverage or a stronger structural assumption than supervised learning does. The paper names the cause "over-coverage": the data may contain states the relevant policies never reach, and those can mislead.

**One sentence for the students.** Supervised learning needs "the right function is in my class and my test points look like my training points"; offline RL needs more than both, because a policy changes which states are visited and the Bellman backup recycles its own errors.

## 3.2 The pessimism principle and single-policy concentrability

- Ying Jin, Zhuoran Yang, Zhaoran Wang. "Is Pessimism Provably Efficient for Offline RL?" ICML 2021, PMLR 139:5084–5096 (arXiv:2012.15085). [OPENED] Pessimistic value iteration subtracts an uncertainty quantifier from the estimated backup, $\bar Q_h=\hat{\mathbb B}_h\hat V_{h+1}-\Gamma_h$; it is the exploration bonus of online RL with the sign flipped. Main bound (Theorem 4.2): $\mathrm{SubOpt}\le 2\sum_{h=1}^{H}\mathbb{E}_{\pi^\star}\big[\Gamma_h(s_h,a_h)\big]$. The expectation is under the *optimal* policy: only the uncertainty along the path a good policy takes costs anything. For linear MDPs the bound matches a lower bound up to factors of $d$ and $H$.
- Paria Rashidinejad, Banghua Zhu, Cong Ma, Jiantao Jiao, Stuart Russell. "Bridging Offline Reinforcement Learning and Imitation Learning: A Tale of Pessimism." NeurIPS 2021 and IEEE Transactions on Information Theory (arXiv:2103.12021). [OPENED] Defines single-policy concentrability $C^\star=\max_{s,a}d^{\pi^\star}(s,a)/\mu(s,a)$ and shows that a lower-confidence-bound algorithm has suboptimality of order $\sqrt{S\,C^\star/((1-\gamma)^5N)}$ in tabular MDPs, improving to a $1/N$ rate when the data is nearly expert ($C^\star\approx 1$). So one algorithm interpolates between imitation learning (expert data) and offline RL (broad data).
- Tengyang Xie, Ching-An Cheng, Nan Jiang, Paul Mineiro, Alekh Agarwal. "Bellman-consistent Pessimism for Offline Reinforcement Learning." NeurIPS 2021, oral (arXiv:2106.06926). [ABSTRACT] Per-state-action penalties can be too pessimistic with general function approximation; instead, keep every value function in the class that is consistent with the Bellman equations on the data, and choose the policy whose *worst* consistent value at the initial state is best.

**"You only need the data to cover a good policy, not all policies", in plain words.** All-policy concentrability asks that the log contains enough of everything any policy could do, which no real log satisfies. Pessimism changes the requirement. If the learner refuses to credit any action it has not seen enough of, then unseen regions can only make it *miss* a good policy; they can never make it *choose* a bad one. Its guarantee therefore reads: "I do nearly as well as the best policy whose behaviour is well represented in the data." If the plant's log contains a good operator's behaviour somewhere, that is enough, however badly the log covers everything else. And if the log covers no good policy, the guarantee honestly degrades to "about as good as what the data shows". The two bandit examples in Part 5 (iv) are the smallest demonstrations.

## 3.3 Error compounding with the horizon

- **Imitation: $O(\epsilon T^2)$.** Stéphane Ross, J. Andrew Bagnell. "Efficient Reductions for Imitation Learning." AISTATS 2010, PMLR 9:661–668. [ABSTRACT — the page confirms the quadratic growth; the explicit form below was read in Levine et al. 2020, Theorem 2.1.] A cloned policy that errs with probability $\epsilon$ per step on the expert's states has total cost at most $C+H^2\epsilon$: one mistake puts it in states the expert never visited, where it may keep erring for the remaining $O(H)$ steps, and there are $H$ chances for the first mistake. With labels on the learner's own states (DAgger) the bound is $C+H\epsilon$.
- **Value-based offline RL: $1/(1-\gamma)^2$.** Sergey Levine, Aviral Kumar, George Tucker, Justin Fu. "Offline Reinforcement Learning: Tutorial, Review, and Perspectives on Open Problems." arXiv:2005.01643, 2020. [OPENED] The tutorial states that the error in policy performance compounds with a factor depending on $1/(1-\gamma)^2\approx H^2$, citing Farahmand et al. 2010, Kumar et al. 2019 and Kidambi et al. 2020.
- **The BEAR bound.** Aviral Kumar, Justin Fu, Matthew Soh, George Tucker, Sergey Levine. "Stabilizing Off-Policy Q-Learning via Bootstrapping Error Reduction." NeurIPS 2019 (arXiv:1906.00949). [OPENED] Theorem 4.1:

$$\lim_{k\to\infty}\mathbb{E}_{\rho_0}\big[|V^{\pi_k}(s)-V^\star(s)|\big]\;\le\;\frac{\gamma}{(1-\gamma)^2}\Big[\,C(\Pi)\;\mathbb{E}_{\mu}\big[\max_{\pi\in\Pi}\mathbb{E}_{\pi}[\delta(s,a)]\big]+\frac{1-\gamma}{\gamma}\,\alpha(\Pi)\Big]$$

  with $\delta$ the per-iteration Bellman error, $C(\Pi)$ the concentrability of the allowed policy set $\Pi$ (equal to 1 if $\Pi$ contains only the behaviour policy) and $\alpha(\Pi)$ the price of restricting the backup to $\Pi$. Read it as the whole lecture in one line: a larger policy set lowers $\alpha$ and raises $C$; a smaller one does the opposite; and the fitting error is multiplied by $C$ and by the squared effective horizon.
- **Model-based version.** The Janner et al. bound quoted in §1.5 has the same $1/(1-\gamma)^2$ in front of the model error.

**One sentence for the students.** With $\gamma=0.99$ the effective horizon is 100 and the factor is $10^4$: a one-percent per-step error is enough to make the bound vacuous, which is why every practical method spends its effort on keeping the per-step error small *on the states the learned policy will visit*.

---

# Part 4 — Real applications and case studies (one slide each)

Each case is given as: data → algorithm family → how the policy was validated before and during deployment → outcome → caveat. The validation column is the point of the lecture: **none of these relied on OPE alone.**

## 4.1 Industrial process control / power plants — DeepThermal
Xianyuan Zhan, Haoran Xu, Yue Zhang, Xiangyu Zhu, Honglei Yin, Yu Zheng. "DeepThermal: Combustion Optimization for Thermal Power Generating Units Using Offline Reinforcement Learning." AAAI 2022 (arXiv:2102.11492). [OPENED]

- **Data.** One to two years of historical operation per unit; more than 800 sensors considered, about 100 control variables; after feature engineering roughly 100–170 state and 30–50 action dimensions; resampled at 20–30 s, giving about 1–2 million records. Older data was dropped because equipment had changed.
- **Algorithm.** Model-based offline RL ("MORE") for a constrained MDP: an LSTM-based simulator learned from the logs; safety limits (load, pressure, temperature) as cost functions with a separate cost critic and a Lagrangian method; "restrictive exploration", which keeps simulated transitions only where the model is insensitive to input noise and the data is dense, and penalises the rest. Reward: weighted combustion efficiency (weight 0.8) and NOx.
- **Validation.** Simulator accuracy against held-out data and forecasting baselines; no separate OPE step is described; acceptance checks by industry experts; then human-in-the-loop field tests in which operators applied the recommended set-points shown beside current values in the control room, in before/after tests of 1 to 1.5 hours.
- **Outcome.** Deployed at four coal-fired plants in China. Reported efficiency gains in the tests of about 0.3 to 0.65 percentage points (for example 93.34% to 93.99% at 200 MW in one plant, with NOx falling from about 128 to 119 mg/Nm³).
- **Caveat.** Short before/after tests with operators in the loop, not a long randomised comparison; periodic retraining every few months as equipment drifts.

## 4.2 Energy — data-centre cooling
Xianyuan Zhan, Xiangyu Zhu, Peng Cheng, Xiao Hu, Ziteng He, Hanfei Geng, Jichao Leng, Huiwen Zheng, Chenhui Liu, Tianshun Hong, Yan Liang, Yunxin Liu, Feng Zhao. "Data Center Cooling System Optimization Using Offline Reinforcement Learning." ICLR 2025 (arXiv:2501.15085). [OPENED]

- **Data.** Two production server rooms: about 20 months and 15 months of logs at 5-minute resolution (roughly 180,000 and 140,000 samples; about 100 features; 11 and 10 air-cooling units). No simulator at any stage.
- **Algorithm.** A physics-informed latent dynamics model (graph network with a time-reversal-symmetry constraint) used as the representation; a TD3+BC-style policy constraint in the latent space; safety through reward penalties on cold-aisle temperature (the authors note this is not a hard constraint).
- **Validation.** Offline checks and open-loop inspection of recommended actions for model selection; then a small physical testbed (22 servers, one cooling unit) against PID, MPC and other offline RL baselines, 6 hours per method at three load levels; then staged roll-out in production, 4 units, then 6, then all; comparison with the incumbent PID controller over periods of similar server load, including a 14-day comparison.
- **Outcome.** 14–21% reduction of cooling energy against PID over more than 2,000 hours of closed-loop experiments in 2024, with no thermal safety violation observed in production. On the testbed two baselines, including CQL, saved energy but violated the temperature limit.
- **Caveat.** The comparison is matched-period, not randomised; safety is by penalty.

## 4.3 Energy — commercial chiller plants (HVAC)
Jerry Luo, Cosmin Paduraru, and about thirty co-authors (DeepMind, Google, Trane Technologies). "Controlling Commercial Cooling Systems Using Reinforcement Learning." arXiv:2211.07357, 2022 (venue not checked). [OPENED]

- **Data.** Less than a year of logs from the existing heuristic controller per site, at 5-minute resolution (about 10,000 samples a month), plus the agent's own data; retrained daily on everything logged so far. Mostly offline, but strictly a slow offline-to-online loop.
- **Algorithm.** A value-based learner with an ensemble predicting energy use and constraint violations; actions chosen by searching sampled candidates; pessimism through the ensemble's standard deviation.
- **Validation and safeguards.** Hard action constraints; actions predicted to violate observation constraints are filtered out; if no feasible action remains, control returns to the incumbent controller; operators can switch the agent off; A/B test by alternating days between agent and incumbent, discarding two hours after each hand-over, normalised by weather and load.
- **Outcome.** About 9% and 13% energy saving at two sites (a university campus plant and a mixed-use commercial building) over three-month tests against a tuned heuristic controller.

## 4.4 Building control — batch RL on a real building
Hsin-Yu Liu, Bharathan Balaji, Sicun Gao, Rajesh Gupta, Dezhi Hong. "Safe HVAC Control via Batch Reinforcement Learning." ACM/IEEE ICCPS 2022. [OPENED]

- **Data.** One year (July 2017 to June 2018) of building-management logs every 9 minutes from 15 rooms on three floors; about 170,000 to 260,000 transitions per floor. The incumbent rule-based controller is the behaviour policy.
- **Algorithm.** Policy-constraint family: batch-constrained Q-learning (BCQ) with an added KL penalty that keeps each new policy close to the previous one.
- **Validation.** A data-driven simulator built from the logs to compare algorithms first; then direct deployment on the real zones for about one week per method, compared with historical weeks of similar outdoor temperature (matched by dynamic time warping).
- **Outcome.** 16.7% less energy than the default rule-based control, and 7.2% less than the best prior batch RL method, with thermal comfort maintained.
- **Caveat.** One week, one building, matched-week comparison; long-term performance left as future work by the authors.

## 4.5 Logistics and operations — ride-hailing order dispatching at DiDi
Zhiwei (Tony) Qin, Xiaocheng Tang, Yan Jiao, Fan Zhang, Zhe Xu, Hongtu Zhu, Jieping Ye. "Ride-Hailing Order Dispatching at DiDi via Reinforcement Learning." INFORMS Journal on Applied Analytics (Interfaces) 50(5):272–286, 2020; Daniel H. Wagner Prize 2019. [OPENED — the authors' manuscript; journal volume and pages from search results.]

- **Data.** Historical trips and idle cruising of drivers on a platform matching tens of millions of requests a day.
- **Algorithm.** Offline *policy evaluation* as the learning step: a driver-centred state-value function (place, time) learned from historical data by TD learning, first tabular and later a deep value network; that value then enters the online combinatorial matching as a long-term term. One step of policy iteration, repeated as new data arrives.
- **Validation.** (1) A simulator that replays historical orders and simulates drivers, used for hyperparameter search and relative comparison; the authors say explicitly that it is not meant to reproduce the marketplace exactly. (2) Online A/B tests by **time-slice rotation**: a randomised user split is impossible because both policies would compete for the same drivers, so the two algorithms alternate in 3-hour slices and the order is reversed on alternate days.
- **Outcome.** The tabular version went into production in more than 20 major Chinese cities; the deep value network showed a further 0.5–2% improvement in total driver income, response rate and fulfilment rate in A/B tests.
- **Teaching point.** A/B testing itself needs design when the units interfere with each other.

## 4.6 Logistics and operations — inventory control at Amazon
Dhruv Madeka, Kari Torkkola, Carson Eisenach, Anna Luo, Dean P. Foster, Sham M. Kakade. "Deep Inventory Management." arXiv:2210.03137, 2022 (no venue on the arXiv page). [OPENED]

- **Data.** Weekly history of 80,000 products, April 2017 to August 2019; 104 weeks for training, the last 19 held out.
- **Algorithm.** The historical record is turned into a simulator by assuming demand, prices, costs and vendor lead times are *exogenous*, that is, unaffected by the buying policy; each product's history is then one replayable path for any policy. The policy is trained by backpropagating through this differentiable simulator. Lost sales are handled by correcting observed demand for out-of-stock periods.
- **Validation.** Backtest on the held-out 19 weeks against newsvendor and model-free RL baselines; then a randomised field test on 10,000 products for 26 weeks, treatment against the newsvendor policy.
- **Outcome.** Inventory about 12% lower (± 6%) with no statistically detectable change in revenue.
- **Teaching point.** The exogeneity assumption is exactly what removes the counterfactual problem; it is a structural assumption standing in for coverage, and it is false if the policy moves the market.

## 4.7 Healthcare — sepsis treatment and its critiques
- **The claim.** Matthieu Komorowski, Leo A. Celi, Omar Badawi, Anthony C. Gordon, A. Aldo Faisal. "The Artificial Intelligence Clinician learns optimal treatment strategies for sepsis in intensive care." Nature Medicine 24:1716–1720, 2018. [ABSTRACT, via the Imperial College repository; the Nature page is behind a login.] A policy for intravenous fluids and vasopressors learned from intensive-care records, evaluated off-policy on an independent cohort; the estimated value of its choices exceeded the clinicians', and mortality was lowest where clinicians' doses matched the policy's. Design details as described by the critiques below, which were [OPENED]: 4-hour time steps, 750 discrete states, 25 actions (5 × 5 dose bins), reward ±100 on 90-day survival, importance-sampling-based evaluation. Cohort sizes reported in press coverage (about 17,000 patients for development, about 79,000 for testing) are [UNVERIFIED].
- **Critique 1.** Omer Gottesman et al. "Evaluating Reinforcement Learning Algorithms in Observational Health Settings." arXiv:1805.12298, 2018. [OPENED] On 19,275 MIMIC-III sepsis patients: (a) of 3,855 test patients, the importance weights of a learned policy concentrate on about 25, and those are short stays (3.7 intervals against 13 on average); even a deterministic policy built to mimic physicians retains about 167; (b) unweighted IS estimates were orders of magnitude outside the range of possible returns; (c) under weighted per-decision IS a policy that **never treats** scored best, because only patients who needed no treatment keep non-zero weight; (d) the model-based estimate was implausibly optimistic; (e) the popular plot of mortality against "dose difference from the AI", a U-shape with its minimum at zero, also appears for random and do-nothing policies; (f) changing the random seed of the state clustering changed the recommended action in most states (about 26% agreement).
- **Critique 2.** Russell Jeter, Christopher Josef, Supreeth Shashikumar, Shamim Nemati. "Does the 'Artificial Intelligence Clinician' learn optimal treatment strategies for sepsis in intensive care?" arXiv:1902.03271, 2019. [OPENED] In their re-implementation a zero-drug policy beats the clinicians under the same evaluation in most runs; about two thirds of patients never received vasopressors, so recommending nothing is rewarded; 4-hour bins hide a blood-pressure drop and its treatment inside one step; in one example the policy recommends no treatment through hours of hypotension.
- **The guidelines.** Omer Gottesman, Fredrik Johansson, Matthieu Komorowski, Aldo Faisal, David Sontag, Finale Doshi-Velez, Leo Anthony Celi. "Guidelines for reinforcement learning in healthcare." Nature Medicine 25:16–18, 2019. [UNVERIFIED full text — citation confirmed on a co-author's lab page and by search; the PDF returned HTTP 403. The points below are from the companion arXiv paper above.] Check that every variable clinicians used to decide is recorded (confounding); report the effective sample size and look at the weight distribution; stay close to observed practice; prefer stochastic policies; distrust ad-hoc plots; have clinicians inspect the states, the reward and the recommendations; and then test prospectively. The companion paper's own summary is the line for the slide: "we cannot evaluate things that we have not tried."
- **Outcome.** No deployment; the case is in the lecture as a lesson in evaluation, not as a success.

## 4.8 Recommender systems — YouTube
Minmin Chen, Alex Beutel, Paul Covington, Sagar Jain, Francois Belletti, Ed Chi. "Top-K Off-Policy Correction for a REINFORCE Recommender System." WSDM 2019 (arXiv:1812.02353). [OPENED]

- **Data.** Logged implicit feedback (clicks, watch time) from earlier recommenders; an action space of millions of items.
- **Algorithm.** Policy gradient with a one-step importance weight $\pi_\theta(a\mid s)/\beta(a\mid s)$ in place of the full product (bias accepted for variance); the behaviour policy $\beta$ is *estimated* by a separate softmax head; weights are capped; an extra factor $\lambda_K(s,a)=K(1-\pi_\theta(a\mid s))^{K-1}$ corrects for recommending $K$ items at once.
- **Validation.** Toy simulations, then live A/B experiments on YouTube lasting days.
- **Outcome.** The top-K correction raised view time by 0.85% over the standard correction; loosening the weight cap from $e^3$ to $e^5$ *lowered* view time by 0.52%; training with data from a 5% exploratory slice gave +0.07%.
- **Teaching point.** Recommenders are the friendly case: horizon effectively one, behaviour probabilities loggable or estimable, cheap and safe A/B tests. Even so the weights need capping.

## 4.9 Robotics
- **QT-Opt.** Dmitry Kalashnikov, Alex Irpan, Peter Pastor, Julian Ibarz, Alexander Herzog, Eric Jang, Deirdre Quillen, Ethan Holly, Mrinal Kalakrishnan, Vincent Vanhoucke, Sergey Levine. "QT-Opt: Scalable Deep Reinforcement Learning for Vision-Based Robotic Manipulation." CoRL 2018 (arXiv:1806.10293). [OPENED] 580,000 real grasp attempts from 7 arms over about four months (800 robot-hours). Q-learning on the logged data alone reached 87% grasp success on unseen objects; adding about 28,000 on-policy grasps raised it to 96%. Validation is direct: 7 robots × 102 test grasps on held-out objects. The nine points between 87% and 96% are the most quotable number on the value of a little online data.
- **Q-Transformer.** Yevgen Chebotar, Quan Vuong, et al. (Google DeepMind). "Q-Transformer: Scalable Offline Reinforcement Learning via Autoregressive Q-Functions." CoRL 2023 (arXiv:2309.10150). [OPENED] About 38,000 successful demonstrations plus 20,000 failed autonomous episodes, over 700 tasks, 13 robots; conservative offline Q-learning with a Transformer. Real-robot evaluation on 72 tasks: 56% success against 33% (Decision Transformer), 27% (IQL) and 25% (imitation with RT-1). The gain comes from being able to use the failures.
- **The workflow paper** (§2.2): 100–200 trajectories per task, policies selected with offline diagnostics only, then counted successes out of 9 or 12 real trials.
- **Teaching point.** In robotics the validation is a physical trial count on held-out objects or tasks; OPE plays almost no role in these papers.

## 4.10 The pattern across the cases (a summary slide)

| Case | Family | Pre-deployment check | Deployment check |
|---|---|---|---|
| Power plant (DeepThermal) | model-based, constrained | model accuracy, expert acceptance | operator-in-the-loop before/after tests |
| Data-centre cooling | policy constraint in a learned latent model | open-loop inspection, physical testbed | staged roll-out, matched-load comparison |
| Chiller plants | value-based, ensemble pessimism | constraint prediction, fallback controller | alternating-day A/B, 3 months |
| Building HVAC | policy constraint (BCQ + KL) | simulator learned from logs | one week live, matched weeks |
| Ride-hailing | offline policy evaluation + one improvement step | order-replay simulator | time-slice A/B |
| Inventory | exogenous replay as simulator | held-out backtest | randomised test, 10,000 products, 26 weeks |
| Sepsis | tabular value-based | IS-type OPE only | none — and the OPE was shown to mislead |
| YouTube | off-policy-corrected policy gradient | toy simulation | live A/B |
| Robot grasping | offline Q-learning | — | physical trials on held-out objects |

Three regularities: (1) the learned policy is kept close to the logged behaviour, or has a fallback to the incumbent controller; (2) the decisive evidence is always a controlled online comparison, staged from advisory or small scale to full control; (3) the one case validated by OPE alone is the one whose conclusions did not survive scrutiny.

---

# Part 5 — Teaching devices

## (i) Importance sampling for a policy change

**Sourced device — the ten-item recommender (Chen et al., WSDM 2019, simulation section). [OPENED]** Ten items; item $i$ gives reward $i$, so item 10 is best. The logging policy prefers poor items: $\beta(a_i)=(11-i)/55$, that is 10/55 for item 1 down to 1/55 for item 10. A policy trained on the log without correction converges to $\pi(a_i)\propto r(a_i)\,\beta(a_i)=i(11-i)$, which peaks at items 5 and 6 with probability about 0.136 each and gives item 10 only about 0.045 (these proportions are computed here from the paper's two definitions: the weights are 10, 18, 24, 28, 30, 30, 28, 24, 18, 10, summing to 220). With the importance weight $\pi/\beta$ the policy converges to always choosing item 10. One picture, two bar charts: what the log shows most is not what is best.

**Constructed here — two set-points, ten logged shifts.** The operator uses set-point A on 80% of shifts and B on 20%. A yields 1, B yields 3. The log's average is $0.8\cdot1+0.2\cdot3=1.4$. The proposed policy uses B on 90% of shifts; its true value is $0.1\cdot1+0.9\cdot3=2.8$. Weights: $0.1/0.8=0.125$ for an A-shift, $0.9/0.2=4.5$ for a B-shift. Each B-shift in the log now counts for 4.5 shifts, each A-shift for an eighth.

| B-shifts among the 10 logged | Ordinary IS | Weighted IS |
|---|---|---|
| 1 | 1.4625 | 2.60 |
| 2 (the expected number) | 2.80 | 2.80 |
| 3 | 4.1375 | 2.88 |

The true answer is 2.8. Ordinary IS is right on average but swings from 1.46 to 4.14 on one extra or one missing B-shift, and 4.14 is larger than the best possible reward of 3. Weighted IS stays between 2.6 and 2.9. This single table shows unbiased-but-wild against biased-but-sane, and it shows that the whole estimate rests on the two or three rare shifts.

## (ii) The exponential variance of trajectory IS with horizon

**Sourced device — Sutton & Barto, *Reinforcement Learning: An Introduction*, 2nd ed. (2018), Example 5.5 "Infinite Variance", Figure 5.4.** One non-terminal state, two actions. *Right* ends the episode with reward 0. *Left* returns to the same state with probability 0.9 and ends the episode with reward +1 with probability 0.1. Target policy: always left, so its value is 1 (no discounting). Behaviour policy: left or right with probability 1/2 each. An episode that goes left $k+1$ times and then ends has weight $2^{k+1}$; any episode containing a right has weight 0. [The MDP and the weight rule were verified against a public reproduction of the book's figure, which was OPENED; the book PDF itself was too large to fetch, so the text of the example is UNVERIFIED and the calculation that follows is mine, checked numerically.] The mean of the weighted return is $\sum_{k\ge0}(0.45)^k(0.05)\,2^{k+1}=0.1\sum_k 0.9^k=1$, as it should be, but its second moment is $\sum_{k\ge0}(0.45)^k(0.05)\,4^{k+1}=0.2\sum_k 1.8^k=\infty$. The ordinary IS estimate never settles, even after millions of episodes; the weighted estimate equals exactly 1 from the first episode that ends by going left.

**Constructed here — the coin-flip log.** The new policy is deterministic; the logged operator chose between two actions with equal probability at each of $T$ steps. A logged trajectory is usable only if the operator happened to pick the new policy's action at every step: probability $2^{-T}$, weight $2^{T}$, otherwise weight 0. Mean weight 1, variance $2^{T}-1$.

| Horizon $T$ | Logged trajectories needed for one usable one |
|---|---|
| 10 | 1,024 |
| 20 | about 1 million |
| 30 | about 1 billion |
| 50 | about $10^{15}$ |

**Constructed here — a mild change still explodes.** Operator 50/50, new policy 60/40. Per-step ratios are 1.2 or 0.8, so $\mathbb{E}_b[\rho^2]=1.04$, and the variance of the product is $1.04^{T}-1$: 0.48 at $T=10$, 6.1 at $T=50$, 49.5 at $T=100$, about 2,550 at $T=200$, about $3.3\times10^{8}$ at $T=500$, about $10^{17}$ at $T=1000$. A four-percent effect per step, compounded.

**Real-data anchors.** (a) Gottesman et al. 2018 [OPENED]: 3,855 test patients, effective sample size about 25 (0.65%). (b) Thomas et al. 2015 [OPENED]: 100,000 mountain-car trajectories, largest possible weighted return about $10^{9.4}$, largest observed about 316, mean 0.191. (c) Liu, Bacon & Brunskill [OPENED]: the typical weight decays like $e^{-cT}$ with $c$ the KL divergence between the policies, while the mean stays 1, so nearly all trajectories count for nothing and a vanishing few count for everything.

## (iii) Missing support and the positivity assumption

**Constructed here — the valve that was never opened.** The operator always used A (reward 1) and never B. The new policy uses B half the time. Every logged sample is an A with weight $0.5/1$; the IS estimate is 0.5, whatever B's reward is. If B's reward is 3, the truth is 2; if B's reward is −10, the truth is −4.5. The data cannot tell these apart, and IS silently reports a number as if B's reward were 0.

**Sourced statement.** Thomas, Theocharous & Ghavamzadeh 2015 [OPENED]: IS is unbiased when the evaluation policy puts zero probability wherever the behaviour policy does; otherwise, with returns normalised to be non-negative, the expectation of the IS estimate is only a lower bound on the true value. For bandits with a large action set, Sachdeva, Su & Joachims, "Off-policy Bandits with Deficient Support", KDD 2020 (arXiv:2006.09438) [ABSTRACT], treat exactly this and list three remedies: restrict the actions, extrapolate the rewards, restrict the policy class. These three are the three families of offline RL.

**Real-data device — the "never treat" policy (Gottesman et al. 2018). [OPENED]** Evaluated on intensive-care records with weighted per-decision IS, the policy that never gives fluids or vasopressors comes out best. Only patients whom clinicians also never treated keep non-zero weight; those are the healthiest patients; their survival is credited to the policy. The estimator is not wrong about them; it has nothing to say about everyone else and says nothing loudly. Jeter et al. [OPENED] reproduce the same effect on the published model.

## (iv) Why a high learned Q-value is not evidence

**Sourced device — the arm that was pulled once.** Rashidinejad et al. 2021 [OPENED]: arm 1 pays exactly 1/2 every time and makes up almost all of the data; another arm pays 1 with probability 1/4, has been pulled once, and that once paid 1. Its empirical mean is 1, the greedy choice takes it, and its true mean is half of arm 1's. Jin, Yang & Wang 2021 [OPENED] tell the same story and name it spurious correlation: the sub-optimality comes from the luck of a poorly covered arm, not from any shortage of data on the good arm. Numbers to add (constructed here): with ten such arms each pulled once, the chance that at least one shows a mean of 1 is $1-0.75^{10}\approx0.94$, so the greedy learner is fooled 94% of the time, and adding more data *on arm 1* never helps. The pessimistic fix subtracts $b(a)=\sqrt{\ln(2|\mathcal A|/\delta)/(2N(a))}$: with 11 arms and $\delta=0.05$ that is about 1.74 for an arm seen once, giving a lower bound of $1-1.74<0$, and about 0.055 for an arm seen 1,000 times, giving $0.5-0.055=0.445$. Arm 1 wins.

**Sourced device — more data does not fix it.** Kumar, Fu, Soh, Tucker & Levine 2019, Figure 1, also in Kumar's BAIR blog post "Data-Driven Deep Reinforcement Learning" (5 December 2019) [both OPENED]: soft actor-critic trained only on logged expert HalfCheetah data, for several dataset sizes. The learned Q-values are plotted on a log scale and are huge; the actual return is poor (negative, as the paper describes the figure); enlarging the dataset does not close the gap. The reason is the max (or the policy's own action) in the backup target: it looks for the action with the highest estimated value, and the largest estimates are the largest errors, sitting on actions the data does not contain. Online, the agent would try such an action and be corrected; offline, the error is copied into the target and grows.

**Sourced device — same data, different result.** Fujimoto, Meger & Precup, "Off-Policy Deep Reinforcement Learning without Exploration", ICML 2019, PMLR 97:2052–2062 (arXiv:1812.02900), Figure 1 [OPENED]: two DDPG agents on Hopper trained on the *same* replay buffer for 1 million steps; only one of them is choosing the actions that fill the buffer. The one that merely watches performs clearly worse in every trial, and its value estimates are unstable or divergent while the acting agent's are stable. An appendix example with two states and two actions shows a value method extrapolating to an action absent from the batch and converging to always choosing it.

**Sourced measurements.** Paine et al. 2020 [OPENED]: the critic an offline algorithm learns for itself overestimates on every task, most for the algorithm with no constraint towards the data. Kumar et al. 2021 [OPENED]: with a conservative method the informative signal is not the *level* of Q but its *shape* over training; rising then falling means overfitting. Tang & Wiens 2021 [OPENED]: ranking candidate policies by their own learned Q-values gave rank correlation below 0.3.

**The sentence for the slide.** A learned Q-value is the model's opinion about data it may never have seen; the maximisation picks the opinions that are most wrong in the optimistic direction.

---

# The five things a final-year undergraduate should leave knowing

1. **OPE is counterfactual estimation, and each estimator fails in its own way.** Importance sampling is unbiased with exponentially growing variance; fitted Q evaluation and learned models have low variance and a bias that grows as the policy leaves the data; hybrids and marginalised ratios trade between the two. Best single citation: Voloshin, Le, Jiang & Yue, "Empirical Study of Off-Policy Policy Evaluation for Reinforcement Learning", NeurIPS 2021 Datasets and Benchmarks.
2. **No reweighting can evaluate what was never tried.** Check coverage and the effective sample size before believing any number. Best single citation: Gottesman et al., "Guidelines for reinforcement learning in healthcare", Nature Medicine 2019 (with the arXiv companion 1805.12298 for the numbers).
3. **A learned Q-value is not evidence of performance; score the policy with a separate evaluator, and keep the candidates close to the data.** Best single citation: Paine et al., "Hyperparameter Selection for Offline Reinforcement Learning", arXiv 2020.
4. **Coverage of one good policy plus pessimism is enough; coverage of everything is not needed, and without either nothing works.** Best single citation: Rashidinejad, Zhu, Ma, Jiao & Russell, "Bridging Offline Reinforcement Learning and Imitation Learning: A Tale of Pessimism", NeurIPS 2021. (For the impossibility side: Wang, Foster & Kakade, ICLR 2021.)
5. **In practice, offline evidence shortlists and a staged online test decides; report the online budget.** Fully offline tuning is not solved. Best single citation: Kurenkov & Kolesnikov, "Showing Your Offline Reinforcement Learning Work: Online Evaluation Budget Matters", ICML 2022. (Best industrial illustration: Zhan et al., data-centre cooling, ICLR 2025.)

---

# Verification ledger

**Not opened, or opened only in part — check before use.**
- Precup, Sutton & Singh 2000: paper text not opened (403 and certificate errors); citation confirmed bibliographically; formulas taken from later papers that restate them.
- Sutton & Barto Example 5.5: book text not opened (file too large); MDP confirmed from a public reproduction of Figure 5.4; variance series derived and checked here.
- Komorowski et al. 2018: only the abstract was read (institutional repository); design details are as reported by Jeter et al. and Gottesman et al.; cohort sizes come from press coverage.
- Gottesman et al. 2019 (Nature Medicine): full text not opened; one search result reported a page range of 14–18 on a PDF header against the usual 16–18, so check the pages.
- Thomas et al. 2015 HCOPE: text opened; the venue (AAAI 2015) is not printed on the pages read. The paper's text gives a final 95% lower bound of "0.81" for 6 million trajectories, which is almost certainly a misprint for 0.081 (the true value is about 0.086); do not put that figure on a slide without checking the figure in the paper.
- Abstract only: Thomas et al. 2015 HCPI; Zhang et al. 2021 (autoregressive models); Foster et al. 2022; Xie et al. 2021; Ross & Bagnell 2010; Zhang & Jiang 2021; Nie et al. 2022; Liu et al. 2023 (offline policy selection); Kiyohara et al. 2024; Liu et al. 2025; Bozkurt et al. 2026; Sachdeva et al. 2020.
- Venues taken from general knowledge or search snippets, not from an opened page: Fujimoto & Gu (NeurIPS 2021); Liu, Bacon & Brunskill (ICML 2020, not stated in this report as verified); Luo et al. 2022 (venue unknown); Jackson et al. 2025 (venue unknown); Paine et al. 2020 (arXiv only, as far as the arXiv page shows).
- Cited through another paper only: Ernst et al. 2005; Munos & Szepesvári 2008; Lagoudakis & Parr 2003; Mannor et al. 2007; Kearns & Singh 2002; Farahmand et al. 2010; Janner et al. 2019; Kidambi et al. 2020.
- Fu et al. 2021: the ar5iv page was read to character 100,000 of about 121,000; the per-task regret@1 table was not read.
- "Constructed here" examples in Part 5 are mine, not from any paper.

**Opened in this session (URLs).**
- arxiv.org/abs/ and ar5iv.labs.arxiv.org/html/ for: 1511.03722, 1604.00923, 1903.08738, 1810.12429, 1906.04733, 1911.06854, 2103.16596, 2007.09055, 2109.10813, 2005.01643, 1905.00360, 2010.11895, 2111.10919, 2012.15085, 2103.12021, 2106.06926, 1906.00949, 1812.02900, 2110.04156, 2106.10251, 2107.11003, 2110.14000, 2210.08642, 2312.02355, 2311.18207, 2502.08021, 2605.05123, 2102.00714, 2004.07219, 2106.06860, 2102.11492, 2211.07357, 2210.03137, 1812.02353, 1806.10293, 2309.10150, 1805.12298, 1902.03271, 1903.02345, 1910.06508, 2006.09438, 2104.13877
- arxiv.org/html/2504.11453 and arxiv.org/html/2501.15085
- proceedings.mlr.press: v48/thomasa16 (page and PDF), v97/le19a, v37/thomas15, v139/jin21e, v97/fujimoto19a, v9/ross10a
- papers.nips.cc (BEAR abstract page)
- people.cs.umass.edu/~pthomas/papers/Thomas2015.pdf (HCOPE)
- conferences.computer.org ICCPS 2022 PDF (Liu et al., Safe HVAC Control via Batch RL)
- mktal.github.io/pdfs/rl_dispatching_wagner-full-rev4.pdf (DiDi manuscript)
- bair.berkeley.edu/blog/2019/12/05/bear/
- spiral.imperial.ac.uk record of Komorowski et al. 2018
- clinicalml.org record of Gottesman et al. 2019
- www.cs.utexas.edu/~shivaram/readings/b2hd-PrecupSS2000.html (bibliographic record)
- raw.githubusercontent.com/ShangtongZhang/reinforcement-learning-an-introduction/master/chapter05/infinite_variance.py
