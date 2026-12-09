# Ch 12 rework plan — offline RL as a chain of four questions, in two 90-minute sessions (2026-12-02)

*What Ch 12 (Offline Reinforcement Learning, 43 slides, figure-free, the last chapter in the old
card format) needs to become the course's two closing lectures. Written before the work, for the
professor's approval. Nothing in `md/ch12_offline_rl.md` or `deck/` has been changed. This plan
replaces item C1 of `whole-course-pass.md`, which was blocked on a source deck: on 2026-12-02 the
professor supplied two reference decks and said to treat both as reference only.*

## The brief (the professor's direction, 2026-12-02)

- Two lectures of 90 minutes each, for final-year undergraduates.
- Intuitive, easy to follow, and still an accurate picture of the research flow up to today.
- Composed around the logic of the existing markdown: the core principle first, then the research
  streams that make up offline RL, **categorised by us after a literature survey**, each stream
  told from its important early papers to its latest ones.
- Tied to the offline design optimisation of Lectures 5 and 6.
- Built to the flow and the production rules of Ch 1–11, with new pictures and new widgets.
- The flow designed after looking at how other universities teach the topic.

## Sources, and what each is used for

| source | what it is | used for |
|---|---|---|
| `md/ch12_offline_rl.md` and `md/_source/ch12_spec.md` | the current deck and its spec: what breaks → constrain the policy → constrain the value → how would you know | the chain of logic, the four questions, the stitching demo, the off-policy evaluation material |
| the professor's Beamer draft, "From Offline Design Optimization to Dynamic Sequential Decision-Making" (96 frames, text only; outside the repository) | Part 0 static against dynamic; BCQ, CQL, AWR/AWAC; BEAR, BRAC, IQL; MOPO, MOReL; Part 4 the mapping back to design optimisation | the static-to-dynamic frame, the core paper set, the per-paper template (motivation, each term of the objective and its intent, algorithm, performance, limits), the depth signal: AWR/AWAC and IQL's expectile got 13 and 14 frames |
| the 2023 lecture deck, "14. Offline Reinforcement Learning" (64 pages; outside the repository) | Levine et al.'s 2020 tutorial in slide form, then AWR, AWAC, CQL and NEMO as paper reviews | the correct Lagrangian derivation of AWR (p. 37), CQL's three coloured terms (p. 49), the A–B–C stitching picture (p. 5), AWAC's fine-tuning motivation (pp. 42–47) |
| `md/_source/ch12_survey/lectures.md` | how ten courses and tutorials teach the topic, slide by slide (Berkeley CS285 2020–2026, the NeurIPS 2020 tutorial, Stanford CS224R and CS234, CMU 10-403 and 10-703, MIT, Waterloo, Cornell, Wisconsin) | the session design, the teaching devices, what to leave out for undergraduates |
| `md/_source/ch12_survey/foundations_2019_2022.md` | 25 core papers read from their arXiv PDFs: exact objectives with equation numbers, what each adds, solves and leaves, the figure worth redrawing | every formula and every claim about a 2019–2022 paper; the list of commonly misstated facts |
| `md/_source/ch12_survey/frontier_2023_2026.md` | about 55 papers from 2023 to mid-2026 by stream, the field's own open problems, the links to offline model-based optimisation | the "where the stream stands today" slides, the shortlist of six recent papers |
| `md/_source/ch12_survey/evaluation_practice.md` | off-policy evaluation, model selection, theory in plain words, nine deployed cases, teaching devices with numbers | Question 4 |
| `_ch12_proto_naive.mjs`, `_ch12_proto_streams.mjs`, `_ch12_proto_mixed.mjs` (ignored scratch at the root) | node prototypes of the heater demos | the feasibility numbers quoted below |

The survey files mark every item as opened, abstract only, or unverified. An equation goes on a
slide only after it has been read against the paper's PDF once more at authoring time.

**Corrections to the two reference decks, so that they are not copied.**
- The Beamer draft files BCQ and AWR/AWAC under "conservative value estimation" and IQL under
  "policy constraint", and its own Part 4 then puts BCQ with BEAR and BRAC. By mechanism BCQ and
  AWR/AWAC constrain the policy and IQL is in-sample value learning.
- Its AWR derivation drops $\beta\log\pi_{\text{old}}$ as a constant in Step 1, which gives
  $\pi^*\propto e^{Q/\beta}$ with no operator in it, and then drops $\mu(a\mid s)$ from the
  importance weight in Step 3. The two slips cancel in the final formula and lose the point of
  the method. The paper's derivation (Eqs. 5–10) is the 2023 deck's: $\pi^*(a\mid s)=\frac1{Z(s)}
  \mu(a\mid s)e^{A/\beta}$, and the projection $\min_\pi D_{\mathrm{KL}}(\pi^*\,\|\,\pi)$ becomes
  an expectation over the log's own actions, so the operator's density is never evaluated. What
  is dropped is the normaliser $Z(s)$, an approximation the AWAC paper points out and tests.
- Its CQL objective puts $\alpha$ on the log-sum-exp term only. In the paper (Eq. 4) $\alpha$
  multiplies the difference of the two terms. "A lower bound on the true Q" needs its condition:
  the objective that is actually run bounds the policy's value $V^\pi$, not every entry of $Q$.
- "BRAC-p" and "BRAC-v" are D4RL's names; BRAC's own finding is negative (the choice of
  divergence, adaptive multipliers and large ensembles matter little; tuning matters). IQL does
  report online fine-tuning. An AWR weight is $e^{0}=1$ at zero advantage, not near zero.
- Both decks stop at 2022 and neither has a figure for the failure, a running example, TD3+BC,
  ensembles, return-conditioned policies, deployment or evaluation as it is practised.

## What other courses do, and what we take from them

The survey read the slide PDFs of each course (`md/_source/ch12_survey/lectures.md`, with slide
numbers). The spine is nearly the same everywhere, in five steps: the setting as on-policy,
off-policy, offline; why not imitate, answered by **stitching** on a tiny graph; why not plain
Q-learning, shown by one empirical shock and one cartoon; two or three families of repair; a
practical close.

| course | how it runs | what this plan takes |
|---|---|---|
| Berkeley CS285, Spring 2026 (two lectures) | three principles: policy constraints, pessimism, avoid out-of-distribution actions in the update; 29% of lecture 2 on offline-to-online; homework is SAC+BC, IQL and FQL on OGBench | the loop with the collect box crossed out; the HalfCheetah return against log-Q plot; the "reliable values / unreliable values" picture over one action axis; online against offline dots; the present-day ending (FQL, fine-tuning) |
| Stanford CS224R, 2023–2026 | a ladder from imitation: filtered cloning → advantage-weighted regression → AWAC → IQL; each method introduced as the repair of the last one's stated weakness; CQL dropped in 2026 | the ladder from imitation as Question 2's order; the expectile histogram with a mean line and an upper line |
| CMU 10-403, Spring 2026 (undergraduate, two lectures) | BCQ's two agents on one buffer; "given / generated" on the backup; **a one-step, non-sequential problem first**: fit a reward model, the policy lands on a spurious peak, push the model down there; then CQL | the one-step bridge, which is Lecture 5's picture with "design" renamed "action"; no course names COMs or offline model-based optimisation on these slides, so this course can state the link and spend its time on what the sequence adds |
| CMU 10-703, Fall 2026 | the combination lock for stitching and coverage; "the principle of pessimism"; CQL called unstable and too conservative in practice; Cal-QL, RLPD, warm-start RL | the plain statement of pessimism; the honest line on CQL in practice |
| Cornell CS 4756 (undergraduate, one lecture) | two hand-computable trees with think-pair-share: tabular Q-learning picks the unseen action whose value stayed at its initial 0; a return-conditioned policy gambles because it cannot tell luck from skill | both trees, as the two checks of Session 1 |
| Stanford CS234; Wisconsin CS839 | a third or more on off-policy evaluation: overlap, censored data, importance weights | the weight of Question 4; the robotics courses give evaluation nothing, and an industrial-engineering course should not follow them there |
| MIT 6.8200; Cornell | "is dynamic programming necessary": Decision Transformer and its failure | return-conditioned policies as one rung, with their failure, not as a stream of equal weight |
| NeurIPS 2020 tutorial; Levine et al. (2020) | taxonomy by what the method modifies: the policy, the value, the reward or model | the organising question; it is also how Lectures 5 and 6 were organised (where to look, what to trust) |

**What the undergraduate decks leave out, and this plan leaves out too:** CQL's bounds and the
log-sum-exp algebra (one line in the note), MMD and BEAR's support argument (one line), doubly
robust and marginalised importance sampling (one row of a table), coverage coefficients, LSTD.

**Where this plan departs from all of them.** (1) The link to Lectures 5 and 6 is stated, used as
the frame, and returned to in the closing table. (2) One system, the heater of Lectures 9–11,
carries every demo, so that each method ends on one number a student can compare: the gain it
learned from the same log. (3) The duality behind advantage-weighted regression, which CS285
states without proof and CMU spends five slides on, costs one line here, because Lecture 6 already
derived the same theorem (the KL-regularised tilt). (4) Evaluation and deployment get a question
of their own.

## Diagnosis of the current deck

Measured on 2026-11-30 (`whole-course-pass.md`, table B): 43 slides, no chain of problems drawn
from figures, 0 paper cards against 2 cited subtitles, 0 algorithm boxes and 3 old block panels,
an appendix with Backups 1–4 and three more slides after the closing, `_wrap.mjs` 80 / 9, mean
107 visible words per slide with 19 slides over 110, and seven figurative titles (the escape
hatch, the disease, fence, the dial, the tour and the face, the price of the family).

- **The logic is sound and stays.** What breaks; constrain the policy; constrain the value; how
  would you know. The four questions of the `qstrip` are kept.
- **Thirty-seven of forty-three slides have no picture.** The widgets are `deadly-triad` (Ch 8's),
  `offline-divergence`, `offline-stitch`, `conservative-cql`, `ope-variance` and `course-cube`.
  The failure itself is argued in three paragraphs and one formula.
- **No running system.** The two computed demos run a ten-step machine with a cliff; the heater
  appears in two arithmetic slides ("Temperature thread", "Try it") with two actions and one step.
- **Arithmetic in prose**: "A target can grow without one new observation", "Expectile regression
  — two observed actions", "Importance sampling — change frequencies", the temperature thread.
- **A paper table where a chain should be**: "Three ways to say stay close" (BCQ, BEAR, BRAC).
- **Research flow stops at 2022.** Model-based and sequence methods are appendix slides; nothing
  on ensembles, expressive policies, the 2024 diagnosis, the horizon, fine-tuning or deployment.
- **Derivations archived**: CQL term by term, the expectile limit, the OPE estimators.
- **Seams open.** Lecture 5's slide "The same disease, one rung up the course" says Lecture 12
  takes it up; Lecture 11 closes on Version 2 with its append line struck and promises that "Q2's
  $\sigma_m$ returns there as a penalty: MOPO and MOReL"; Lecture 10's TD3 card says "with
  behaviour cloning it is Lecture 12's method". All three must be picked up by name.
- **Clean-up**: US spellings (optimization, behavior, favor, normalizer), bullets, three `block`
  panels, `{p}` citations without cards.

## Design principles for this chapter

1. **One sentence carries both sessions.** A value learned from a log is an opinion wherever the
   log has no data; the backup reads that opinion, the max selects the most optimistic one, and
   nothing can correct it. Every method is one way to keep the learner from acting on it.
2. **One figure for the failure and for every repair** (A9): the *slice*, the fitted value against
   the action at one state, with the logged actions as green dots, the fit in blue and the truth
   in red. It is Lecture 5's surrogate chart, Lecture 10's critic spike and Lecture 11's band and
   bend, with the same colour code (green data, blue model, red truth). Each stream is one edit
   to this picture, revealed with its term (one term, one picture).
3. **One figure for the outcome**: the *plane* of state and action, with the log as dots and each
   learned policy as a line $u=-kx$. A method's result is its line, and one number, its gain.
4. **One system** (A11): the heater of Lectures 9, 10 and 11, with a log left by two shifts.
5. **One dial per method, and both ends are bad** (A10): the temperature, the cloning weight, the
   conservatism weight, the expectile. Too little and the learner leaves the data; too much and
   it copies the operator. It is Lecture 5's $\alpha$.
6. **Each method is introduced by what the previous one leaves** (A1), and each paper is told as
   assumption added → what it solves → what it leaves (the Ch 5–6 rule).
7. **Borrow, do not re-derive.** The tilt is Lecture 6's theorem, the conservative objective is
   Lecture 5's, the lower confidence bound is Lecture 4's with the sign turned, the ensemble's
   disagreement is Lecture 11's $\sigma_m$, TD3 is Lecture 10's, the backup tree is Lecture 7's.
   What is new here is what time adds: the error copied through the backup, the drifting state,
   stitching, and the expectile.
8. **Two derivations only, one line per press** (A5): weighted cloning from the KL budget, and
   the expectile. CQL is three pictures. Every other paper is one labelled equation and one
   picture; numbers go to the notes.
9. **Plain titles, plain sentences** (A2, A13). A title is the slide's claim.

## The spine — one backup, and what each repair leaves

Read down the middle column. The four questions fall where the problem changes, and they are the
four the `qstrip` already has.

| what we have | what breaks | what changes, and where it comes from |
|---|---|---|
| Lecture 11's loop, every version of which appended new transitions to $\mathcal D$ | the append line is struck: the log was collected by someone else and will not grow | **the setting**: a log $\mathcal D$ from an operator $\pi_\beta$; Lecture 4 → 5 made the same step for designs |
| the log | — | copy the operator: behaviour cloning, supervised learning, no reward |
| behaviour cloning | it reproduces the log's average and cannot use the reward | what a log can give that copying cannot: **stitching** by the backup |
| Lecture 8's Q-learning, run on the log unchanged | the value climbs without bound and the greedy policy fails; more data does not fix it (Kumar et al., 2019, Fig. 1) | **Q1, the diagnosis**: the target reads $Q(s',a')$ at actions nobody took; the fit is free there; the max picks the highest error; the backup copies it one state back; no new sample corrects it |
| the diagnosis | it is Lecture 5's surrogate exploited by its optimiser, with $a$ for $x$ | what time adds: the error is copied through the horizon, the state drifts at deployment, and there is stitching to gain; three places to repair the backup |
| **Q2.** copy only the good episodes (filtered cloning) | needs someone to have done well from start to finish | ask a conditional policy for a return: Decision Transformer, Lecture 6's G3 on a trajectory |
| return-conditioned policy | cannot tell luck from skill, needs the asked return in the log, cannot join episodes (Brandfonbrener et al., 2022) | judge single actions: the advantage, under a KL budget to the operator; the optimum is the operator tilted by $e^{A/\lambda}$, Lecture 6's theorem; fitted by weighted cloning (AWR, AWAC) |
| weighted cloning | the policy cannot leave the logged actions, and at a hard tilt a few samples carry all the weight (Park et al., 2024) | follow the critic's slope with a pull to the log: the fenced max (BCQ), then the soft pull (TD3+BC) |
| TD3+BC | a single-mode policy averages two operators into an action nobody took | the operator model becomes a generator and the actor stays close to it: Diffusion-QL, Flow Q-learning (2025) |
| every Q2 method | each trusted a critic, and the critic's own target still reads $Q(s',\pi(s'))$ | **Q3**: make the value itself distrust what the log does not support |
| the arm pulled once | a high estimate from little data wins the max | the pessimism principle: subtract according to how little is known; Lecture 4's bound with the sign turned |
| CQL: push down where the policy looks, hold up on the log | the weight $\alpha$ is set by hand, and in practice it is hard to tune | let the data set the penalty: an ensemble's minimum (SAC-N, EDAC); the same rule on Lecture 11's model (MOPO) |
| CQL, the ensembles, MOPO | all of them still score actions that are not in the log, in order to lower them | never ask: IQL backs up through $V(s')$, an expectile of $Q$ over logged actions only; its policy comes out by Q2's weighted cloning |
| a learned value and an extracted policy | which part limits performance? and the backup's error grows with the horizon | the 2024 diagnosis (value, extraction, the states met at deployment); the horizon as the field's named open problem (2025) |
| a trained policy | its own value is not evidence, and it cannot be run to find out | **Q4**: off-policy evaluation; weights multiply over the horizon; nothing evaluates an action the log never took |
| off-policy evaluation | the one case that relied on it alone did not hold up (sepsis) | what deployed systems did: stay near the operator, test in stages; then the struck line comes back (offline to online) |

## The research streams, early to latest

Our categorisation after the survey. Streams are combinable principles, not exclusive classes
(IQL extracts its policy with stream B's weighted cloning; COMBO is stream C on stream E's
rollouts). "Depth" follows the Ch 5–6 rule: a full treatment for the stream's lead paper, one
equation and one picture for the others, a sentence for the rest.

| stream | the principle in one line | Lecture 5–6 counterpart | early → latest | depth here |
|---|---|---|---|---|
| **A. Supervised learning on the log** | imitate; imitate the best; imitate conditioned on the outcome | G3, ask the inverse map for a score (MINs, DDOM); "how far past the data can you ask" | behaviour cloning → filtered cloning → Decision Transformer (Chen et al., NeurIPS 2021), RvS (Emmons et al., ICLR 2022) → limits (Brandfonbrener et al., NeurIPS 2022; Paster et al., 2022) → advantage-conditioned generative policies (RECAP, 2025) | DT one slide and the luck tree; the rest a sentence |
| **B. Policy constraint** | search only where the operator acted; "where to look" | the KL-regularised tilt $q^\star\propto p\,e^{\beta\hat f}$ (CbAS); a generator decides where to look | BCQ (Fujimoto et al., ICML 2019), BEAR (NeurIPS 2019), BRAC (2019) → AWR (2019), AWAC (2020), CRR (NeurIPS 2020) → TD3+BC (Fujimoto & Gu, NeurIPS 2021) → ReBRAC (NeurIPS 2023), Diffusion-QL (ICLR 2023), IDQL (2023) → Flow Q-learning (Park, Li & Levine, ICML 2025) | **weighted cloning derived** (AWAC); TD3+BC a card, a box and a demo; BCQ one slide; FQL one slide; BEAR, BRAC, CRR, ReBRAC a sentence each |
| **C. Pessimistic values** | lower the value where the log gives no support; "what to trust" | COMs (same objective, a label in place of the Bellman target); $\mu-\kappa\sigma$ from an ensemble | the pessimism principle (Jin et al., ICML 2021; Rashidinejad et al., NeurIPS 2021) · CQL (Kumar et al., NeurIPS 2020) → SAC-N, EDAC (An et al., NeurIPS 2021), PBRL (ICLR 2022) → Cal-QL (NeurIPS 2023), conservative Q-learning at scale (Kumar et al., ICLR 2023; Q-Transformer, CoRL 2023) | **CQL in three pictures**, a box and a demo; the arm pulled once; ensembles one slide; Cal-QL in Q4 |
| **D. In-sample value learning** | never score an action the log does not contain | none: it exists because of the bootstrap | SARSA on the log → IQL (Kostrikov et al., ICLR 2022) → XQL and SQL/EQL (ICLR 2023), IDQL (2023), HIQL (NeurIPS 2023) | **the expectile derived**, IQL a card, a box and a demo; successors a sentence |
| **E. Model-based** | learn the model from the log and penalise where it is unsure | Lecture 11's $\sigma_m$ and short rollouts; Lecture 5's uncertainty stream | MOPO (Yu et al., NeurIPS 2020), MOReL (NeurIPS 2020) → COMBO (NeurIPS 2021) → RAMBO (2022), MOBILE (ICML 2023) | MOPO one slide and a box; MOReL, COMBO a sentence each |
| **F. Evaluation and deployment** | know how good the policy is before it runs, and what to do once it may | Lecture 5's "performance, validity, reliability"; "only an evaluation decides" | importance sampling (Precup et al., 2000), doubly robust (Jiang & Li, 2016), fitted Q evaluation (Le et al., 2019), benchmarks (Fu et al., ICLR 2021; Voloshin et al., 2021), selection (Paine et al., 2020) → offline to online: AWAC → Cal-QL, RLPD (ICML 2023), WSRL (ICLR 2025) → deployments (DeepThermal, AAAI 2022; data-centre cooling, ICLR 2025) | Question 4 |
| **across the streams** | how the field measures and diagnoses itself | Design-Bench and its oracle | D4RL (2020) → CORL (2023) → "Is value learning really the main bottleneck?" (Park et al., NeurIPS 2024) → OGBench (ICLR 2025) → the horizon (Park et al., NeurIPS 2025), action chunking (Li et al., NeurIPS 2025) | D4RL one slide; the 2024 and 2025 papers one slide each |

What the survey says about today, to be said on the slides in one sentence each: recent papers
compare against IQL, ReBRAC and, since 2025, FQL; CQL has left the main tables and survives in
applications; the benchmark moved from D4RL to OGBench; fully offline tuning is unsolved; the
horizon is the open problem.

## Two sessions of 90 minutes

Session 1 is the failure and the policy side; Session 2 is the value side, evaluation and the
close. The boundary falls on a question boundary, as in Lectures 5 and 6, with a closing slide
for Session 1 and a recap slide opening Session 2. About 76 slides and four dividers, 36 and 40.

| session | block | slides | minutes | content |
|---|---|---|---|---|
| 1 | opening | 5 | 8 | the struck line; why a log; the same step for designs; the route |
| 1 | Q1 what breaks | 14 | 35 | the heater's log; cloning; stitching; the benchmark; Q-learning on the log fails; why, on the tree and on the slice; Lecture 5's failure with $a$ for $x$; what time adds; three places to repair; check |
| 1 | Q2 constrain the policy | 17 | 44 | filtered cloning; return-conditioned policy and luck; the KL budget; the tilt; weighted cloning derived, boxed and run; it cannot leave the log; BCQ; TD3+BC boxed and run; two operators and a generator; what is left; check |
| 1 | slack | | 3 | |
| 2 | recap | 1 | 4 | where Session 1 left off |
| 2 | Q3 constrain the value | 20 | 46 | the arm pulled once; CQL in three pictures, COMs beside it, boxed, promised, run; the ensemble's minimum; MOPO; never ask; SARSA on the log; the expectile; IQL boxed and run; the 2024 diagnosis; the horizon; the ladder; check |
| 2 | Q4 how would you know | 11 | 27 | the learned value is not evidence; importance sampling; weights multiply; no support, no answer; sepsis; three estimators; deployed systems; the data centre; offline to online; which method first; check |
| 2 | closing | 8 | 12 | four streams side by side; designs to decisions; what each method learned; the cube; notation; reading guide; standout; questions |

Slides marked *if time allows* in their `sub` line, to be skipped first: the benchmark (1.4),
BCQ (2.10), the MOPO box (3.11), sepsis (4.5), the generator slide (2.15).

## The heater's log — the one system (A11)

*Superseded in its constants by "As built, Session 1" at the end of this file: the shifts are 0.15 and 0.40, and every number below was re-measured on the deck's own random generator.*

Lecture 9's heater with Lecture 10's and 11's reward and discount: $x_{t+1}=x_t+u_t$ inside the
band, $r=-(x^2+u^2)$, $\gamma=0.9$, optimal gain $0.588$. The truth is `deck/widgets/_heater.js`,
unchanged; the learner does not know it.

**The log.** Two shifts ran the heater: a night shift with gain $0.2$ and a day shift with gain
$0.5$, each nearly the same action at the same state (noise sd $0.04$), twenty episodes of twelve
steps from starts inside the band, 240 transitions. Nobody ran the optimum. A mixed log is what
D4RL calls medium-expert, and it is what makes every method's dial visible: the two shifts are
two clusters of dots on the slice.

**The learner.** A critic with 150 fixed random ReLU features and a least-squares last layer, "a
small network whose last layer is fitted", as flexible off the data as a network is; a linear
actor $u=-kx$, so that every result is one gain.

**Prototype, run in node on 2026-12-02** (`_ch12_proto_mixed.mjs`, seed 11; true returns are the
mean discounted return over 24 starts in the band, on the true heater):

| learner on the same 240 transitions | gain | true return | note |
|---|---|---|---|
| night shift alone | 0.20 | −1.329 | |
| day shift alone | 0.50 | −0.874 | |
| the optimum, which nobody ran | 0.588 | −0.860 | Lecture 9's Riccati gain under $\gamma=0.9$ |
| behaviour cloning | 0.26 | −1.142 | a least-squares line through both shifts |
| Q-learning on the log, unchanged, weak regulariser | runs to the action limit | −191.3 | promised value $4\times10^{7}$ after 60 sweeps |
| the same, stronger regulariser | −1.0 at $x=1$ | −1.061 | promises −0.764: no divergence, still worse than the day shift |
| weighted cloning, temperature $1 \to 0.3 \to 0.1$ | $0.31 \to 0.45 \to 0.55$ | $-1.042 \to -0.895 \to -0.863$ | saturates near the day shift: it cannot leave the logged actions |
| TD3+BC, weight on the critic $0.05 \to 0.2 \to 2.5 \to 100$ | $0.43 \to 0.63 \to 0.78 \to 0.80$ | $-0.907 \to -0.863 \to -0.912 \to -0.922$ | passes the optimum and overshoots: both ends are worse |
| IQL value, expectile $0.5 \to 0.9 \to 0.99$ | $V(1)$: $-2.31 \to -1.77 \to -1.62$ | — | moves from the mean of the two shifts' values toward the day shift's |

Three findings that shape the widgets:
- On a *varied* log (one operator, noise sd 0.15) the same Q-learning works: the heater's value
  is a concave quadratic and the features extrapolate it sensibly. The failure needs a log that
  did not try things, and a critic free to say anything off it. This is the honest statement and
  goes in the note of the failure demo: the log, not the algorithm.
- On a *single* thin operator the expectile has nothing to climb and weighted cloning gains
  little ($0.29 \to 0.36$). The two-shift log is therefore the default.
- A first conservative-value prototype with a uniform push-down did not behave (it pushed the
  policy to the weakest action and the value up). CQL on the heater has to be the convex
  per-state solve `conservative-cql.js` already performs on its machine. **Not yet verified on
  the heater**; see the decisions.

Every constant is fixed in node before its widget is written, as in Lectures 9–11, and the numbers
above are prototype values, not slide values. The gap between the day shift and the optimum is
small ($-0.874$ against $-0.860$); if the demos need more room, the shifts become $0.15$ and
$0.4$ (returns to be measured).

## Slide by slide

Titles are the claims the slides stand for and may be shortened at authoring time, not made
figurative. "Picture" names a mode of the new widgets specified below. Every numeric detail in
the last column goes to the presenter note, never the slide. A `[card]` is a `::: paper` card, a
`[box]` an `::: algorithm` box, `(k presses)` the number of reveals.

### Opening (5 slides, 8 minutes)

| # | title | on the slide | the one sentence | seam, source, note |
|---|---|---|---|---|
| 0.1 | Offline Reinforcement Learning | title | | subtitle: "Learn from a log that will not grow" |
| 0.2 | Lectures 8 to 11 collected new data while they learned | Lecture 11's closing `[box]` quoted: Version 2 with the append line struck; beside it picture `loop` (collect → fit → improve, the collect box crossed) | The log was collected by someone else, and no new transition will arrive during training. | Ch 11 "What Lecture 12 inherits"; CS285's crossed loop. Press 2 labels the fit "valid where the operator acted" and the improvement "used where the new policy acts" |
| 0.3 | Why learn from a log: trying is expensive, slow or unsafe | a strip of three drawn logs: a plant's set-points, a dispatcher's assignments, a buyer's orders, each a table of (state, action, outcome) rows | Operations already keep the data; what they cannot afford is the experiment. | cases return in Q4 with their results; no numbers here |
| 0.4 | The same step was taken once before, for designs | two rows: static, Lecture 4 (may query) → Lectures 5–6 (fixed dataset); dynamic, Lectures 8–11 (may interact) → Lecture 12 (fixed log); `given-ledger`'s "right to query" row goes dark | Lecture 5 lost the query; this lecture loses the interaction, and the same two repairs return. | Ch 0 `given-ledger`; `ch12_spec.md` |
| 0.5 | Learning route: four questions | `qstrip`; a `lede` of the chain in three sentences; keypoint: the heater runs through all four, and its log is 240 transitions from two shifts | Four questions, and each opens on what the one before it leaves. | "Bring from" in the note: Lecture 8 Q-learning and the max bias; Lecture 10 TD3 and the KL budget; Lecture 11 $\sigma_m$ and short rollouts; Lectures 5–6 COMs, $\mu-\kappa\sigma$, the tilt, G3 |

### Q1 — what breaks (14 slides, 35 minutes)

| # | title | on the slide | the one sentence | seam, source, note |
|---|---|---|---|---|
| 1.1 | The heater's log: two shifts, 240 transitions, and no more | picture `plane` with `intro`: state against action, the night shift's dots along $u=-0.2x$, the day shift's along $u=-0.5x$; press 2 draws Lecture 9's $u=-0.588x$ dashed red | Every demo of this lecture learns from these dots; the red line is the answer, and the learner never sees it. | the Ch 11 "band and bend" slide's role; constants and noise in the note |
| 1.2 | First answer: copy the operator | labelled formula $\max_\pi \E_{\mathcal D}[\log\pi(a\mid s)]$; `plane` with the cloned line between the two shifts | Cloning is supervised learning; it uses no reward, so it returns the log's average. | Ch 6's Diffusion Policy slide named as the same thing at scale; gain 0.26 in the note |
| 1.3 | What a log can give that copying cannot: stitching | widget `offline-stitch` (kept) | The backup joins the good half of one run to the good half of another: a route nobody drove, made of steps somebody took. | 2023 deck p. 5; CS285 "macro-scale stitching"; costs 7, 7, 4 in the note |
| 1.4 | How the field scores it: D4RL | `[card]` Fu et al. (2020); a three-row table: data from a random, a half-trained, a mixed operator; score 0 = random, 100 = expert; AntMaze = sparse reward, no logged run solves the task | Read every table in this lecture's papers with two questions: who collected the log, and does the task need stitching. | *if time allows*; D4RL's paper lists four Gym data types, the release five |
| 1.5 | Second answer: run Lecture 8's Q-learning on the log, unchanged | `[box]` fitted Q-learning on a log: Lecture 8's box with the act line struck, the target $r+\gamma\max_{a'}Q(s',a')$ lit | Nothing in the update needs the environment, so it runs. | Ch 8 "Algorithm — Q-learning with function approximation" |
| 1.6 | It does not work: the value climbs and the policy fails | widget `log-heater` `naive`: promised value against sweeps on a log axis, the greedy policy's true return beside it | The critic promises more every sweep, and the heater it controls gets worse. | prototype: $4\times10^{7}$ promised, −191 earned; the note states that on a varied log the same code works |
| 1.7 | The same at full scale: more data does not fix it | picture `explosion`: return flat and poor, log-Q climbing, for four dataset sizes; `[card]` Kumar et al. (2019) | A thousand times more logged transitions leave the gap as it was. | BEAR Fig. 1, the paper's shape and not its data (SAC on expert HalfCheetah, log Q on a 0–30 axis); BCQ's two agents on one buffer in the note |
| 1.8 | Why: the target reads actions nobody took | `backup-tree` mode `offline` (3 presses): the logged transition thick blue; at $s'$ the three actions thin red with the max arc; "given" on $(s,a,r,s')$, "generated" on $a'$ | The transition was measured; the action the max picks at $s'$ was not. | Ch 8's `qlearn` tree, where the red edges were "read, not executed": here nobody executed them, ever |
| 1.9 | On one state: the max lands where the fit is wrong | picture `slice` `naive` (3 presses): green dots, blue fit, red truth at $x=1$; (1) off the dots the fit is free; (2) the max goes to its highest point; (3) that value becomes the target one state back | Three things together: an unchecked fit, a max that selects its error, a backup that copies it. | `[card]` Fujimoto, Meger & Precup (2019), who name it extrapolation error; Ch 8 `max-bias`; Ch 10 TD3 spike |
| 1.10 | Online the next sample corrects it; offline nothing does | `slice` `online` (2 presses): a new dot lands under the peak and pulls the curve down; offline, the same peak and no dot | Optimism is cheap when it will be tested. | CS285 "issues with generalization are not corrected"; Lecture 4 against Lecture 5 |
| 1.11 | This is Lecture 5's failure, with an action for a design | picture `onestep`: Lecture 5's chart (design, surrogate, optimiser) beside the slice (action, critic, max), the same three colours | A model fitted on fixed data, and an optimiser that goes where it is wrong: we have met it. | CMU 10-403's one-step build; Ch 5 "The optimiser is an adversary" |
| 1.12 | What time adds: the error is copied back, the state drifts, and there is more to gain | three lines, one per press, each with a small mark on the tree: the backup carries the error to every earlier state; a new policy visits states the operator did not; stitching | Lecture 5 had one step; here the same error is copied through the horizon. | the Beamer draft's Part 0 table goes to the closing; the $1/(1-\gamma)^2$ factor in the note |
| 1.13 | Three places to repair one backup | the target $r+\gamma\max_{a'}Q(s',a')$ with three tokens boxed: who proposes $a'$ (Q2), what $Q$ says off the log (Q3), what evidence the result has (Q4) | Where to look, what to trust, and how to know: Lecture 6's closing sentence, on a backup. | NeurIPS 2020 tutorial's "what does the method modify" |
| 1.14 | Check: which action does Q-learning pick? | `quiz`: a root to $S_1$ or $S_2$; the log holds $S_1$–left (+1) and $S_2$–right (−1); $S_2$–left was never taken and truly pays −10; tabular values start at 0 | | Cornell CS 4756; answer: the unseen action keeps 0 and beats −1 |

### Q2 — constrain the policy (17 slides, 44 minutes)

Divider text: "If the trouble is the actions nobody took, learn only from the ones somebody did."

| # | title | on the slide | the one sentence | seam, source, note |
|---|---|---|---|---|
| 2.1 | Copy only the good episodes | `plane` `filtered`: the night shift's dots fade, the cloned line moves onto the day shift | Rank the episodes by return and clone the top ones. | filtered cloning; leaves: it needs whole good episodes, and cannot mix two |
| 2.2 | Ask for a return: a policy conditioned on the outcome | `[card]` Chen et al. (2021), Decision Transformer; picture `tokens`: (return-to-go, state, action) triples; train by supervised learning, act by asking for a high return | Lecture 6's G3 on a trajectory: the inverse map, asked for a score. | Ch 6 "G3 — ask the inverse map for a score", MINs, DDOM; RvS (2022): a plain network does as well, in the note |
| 2.3 | Asking for a return confuses luck with skill | picture `luck`: three actions, one a gamble that sometimes pays the asked return, one that always pays it | A conditioned policy copies whatever once reached the return; it cannot tell a lucky run from a good action, and it cannot join two runs. | Cornell's tree; Brandfonbrener et al. (2022): near-deterministic dynamics, the asked return present in the log; Ch 6 "How far past the data can you ask?" |
| 2.4 | Judge each logged action, and improve under a budget | labelled problem: $\max_\pi \E_{a\sim\pi}[A(s,a)]$ subject to $D_{\mathrm{KL}}(\pi\,\Vert\,\pi_\beta)\le\epsilon$, with the definitions block for $A$, $\pi_\beta$, $\epsilon$ | The advantage scores one action; the budget keeps the policy where the operator acted. | Lecture 10's TRPO budget, measured to the operator and not to the last policy |
| 2.5 | The best policy under the budget is the operator, tilted by the advantage | $\pi^\star(a\mid s)\propto\pi_\beta(a\mid s)\,e^{A(s,a)/\lambda}$ quoted from Lecture 6's theorem with $p\to\pi_\beta$, $\hat f\to A$, $\beta\to1/\lambda$; widget `kl-tilt` on the logged actions at $x=1$ (two clusters; the tilt moves the mass to the day shift's) | Lecture 6 proved it for designs; nothing in the proof knew what $x$ was. | Ch 6 "A KL-regularised view"; 2023 deck p. 37; AWR Eqs. 5–8 |
| 2.6 | Fit a network to the tilted policy: weighted cloning | three `\step` lines: $\min_\theta D_{\mathrm{KL}}(\pi^\star\Vert \pi_\theta)$ → $\max_\theta\E_{a\sim\pi^\star}[\log\pi_\theta]$ → $\max_\theta\E_{(s,a)\sim\mathcal D}[e^{A/\lambda}\log\pi_\theta(a\mid s)]$ | The log's own actions are the samples of $\pi_\beta$, so the operator is never modelled. | AWR Eqs. 9–10; the normaliser $Z(s)$ is dropped, an approximation (AWAC Table I), in the note; this is Lecture 10's "weighted maximum likelihood" slide |
| 2.7 | Algorithm: advantage-weighted cloning | `[card]` Nair et al. (2020), AWAC, with Peng et al. (2019) in the `sub`; `[box]`: fit $Q$ by TD on the log; $A=Q-V$; weighted cloning, lit | A critic, an exponential, and Lecture 2's maximum likelihood. | AWR used Monte Carlo returns; AWAC's change is the TD critic, which is why it fine-tunes fast |
| 2.8 | On the heater's log: the temperature is the dial | widget `log-heater` `weighted`: the plane, dots sized by their weight, the fitted line; one slider $\lambda$; one number, the gain | A warm temperature clones the average; a cold one clones the best logged action. | prototype: $0.31\to0.45\to0.55$ |
| 2.9 | Weighted cloning cannot leave the logged actions | `plane`: the line stops at the day shift; the optimum is further | It only reweights what was done, and at a cold temperature a few transitions carry all the weight. | Park et al. (2024): it stays inside the hull of the logged actions; their card comes in Q3 |
| 2.10 | The first way out: take the max over generated actions only | $y=r+\gamma\max_{a'\in\{G(s')\}}Q(s',a')$ with $G$ a generator of the operator's actions; `slice` `fence` | BCQ fences the max: Lecture 6's generator proposes, the critic picks among its proposals. | *if time allows*; Fujimoto et al. (2019); BEAR and BRAC in one line of the note (support against distribution; BRAC found the choice of distance matters less than tuning) |
| 2.11 | TD3+BC: follow the critic's slope, held by a spring to the logged action | `[card]` Fujimoto & Gu (2021); labelled actor objective $\max_\pi \E_{\mathcal D}[\,\omega\,Q(s,\pi(s))-(\pi(s)-a)^2\,]$; `slice` `pull` | Lecture 10's TD3 with one term added. | Ch 10 TD3 card: "with behaviour cloning it is Lecture 12's method"; the paper's $\lambda=\alpha/\text{mean}\lvert Q\rvert$, $\alpha=2.5$, written $\omega$ here (see Notation) |
| 2.12 | Algorithm: TD3+BC, the lines that differ from TD3 | `[box]`, two lines lit: no acting, and the actor's loss | Minutes of training where the methods before it took hours. | 39 minutes against CQL's 4 h 11 min; it does not solve AntMaze's larger mazes: both in the note |
| 2.13 | On the heater's log: one dial, and both ends are worse | widget `log-heater` `td3bc`: the plane and the learned line; slider $\omega$; number, the gain and its true return | Too little and it clones; too much and it trusts the critic past the log. | prototype: $0.43\to0.63\to0.78$, the optimum passed on the way |
| 2.14 | Two operators, and their average is an action nobody took | `plane` zoom at one state: two clusters of dots and a single-mode policy placed between them | A policy with one mode cannot stay close to a log with two. | Ch 6 "One $y$, many $x$ — the average answer can be invalid" |
| 2.15 | The stream today: the operator is a generator, and the actor stays close to it | `[card]` Park, Li & Levine (2025), Flow Q-learning; the TD3+BC objective with the logged action replaced by the generator's sample | The same two terms, with Lecture 6's generator standing in for the log. | *if time allows*; Diffusion-QL (2023) was the first; ReBRAC (2023): a tuned TD3+BC matched the later methods; today's baselines are IQL, ReBRAC and FQL |
| 2.16 | Session 1: what constraining the policy fixed, and what it left | table, method by method: assumption added, what it solves, what it leaves | Every method here trusted a critic or a return, and the critic's own target still reads the new policy's actions. | the Session 1 close, as Lecture 5's |
| 2.17 | Check: what does the conditioned policy do? | `quiz` on slide 2.3's tree: which action is best, and which does a return-conditioned policy take | | Cornell's second tree |

### Q3 — constrain the value (20 slides, 46 minutes)

Divider text: "Do not only limit where the policy looks. Make the value say less where the log says nothing."

| # | title | on the slide | the one sentence | seam, source, note |
|---|---|---|---|---|
| 3.1 | Session 2: where Session 1 left off | the backup of 1.13 with Q2's token greyed; the `plane` with Session 1's three lines | The policy was kept near the log; the value it climbs was not yet questioned. | |
| 3.2 | A high estimate from little data is not evidence | widget `max-bias` with `counts`: one arm pulled a thousand times, ten arms pulled once; the max picks a once-pulled arm; press 2 subtracts a margin that shrinks with the count | Subtract according to how little you know: Lecture 4's bound with the sign turned. | `[card]` Rashidinejad et al. (2021); Jin et al. (2021); the 94% in the note; Ch 5 "Uncertainty is Lecture 4's tool, with the sign turned" |
| 3.3 | CQL: push the value down where the policy looks, hold it up on the log | `[card]` Kumar et al. (2020); the objective with three labelled terms and one red token, $\alpha$ | The Bellman fit, plus a penalty on what the learner would pick, minus the same on what the log contains. | CQL Eq. 2 with $\mu=\pi$; the log-sum-exp form (Eq. 4) is the same with the best $\mu$ in closed form: note |
| 3.4 | Three terms, three fits | `slice` `cql` (3 presses, one term each): the fit alone; pushed down everywhere the policy goes; held up at the dots | The peak the max used to find is no longer there. | Ch 5 "Three terms, three fits", the same format on purpose; 2023 deck p. 49 |
| 3.5 | CQL is Lecture 5's COMs, with a Bellman target for the label | the two objectives side by side, the one differing token in red | Same authors, same objective; the difference is that the target here is itself an estimate. | Ch 5 "The same disease, one rung up the course", which promised this slide; COMs §3.1 says so in one sentence |
| 3.6 | Algorithm: CQL, the lines that differ from Q-learning on the log | `[box]`, the loss line lit | One term in the critic's loss; the policy maximises as before. | |
| 3.7 | What CQL promises: the policy's value is not overstated | one labelled line, $\E_{a\sim\pi}[\hat Q(s,a)]\le V^\pi(s)$ | The bound is on the value of the policy, not on every entry of the table. | Thm 3.2; the pointwise Thm 3.1 is about an objective nobody runs; in practice hard to tune (CORL, CMU 10-703): note |
| 3.8 | On the heater's log: the weight is the dial | widget `log-heater` `cql`: the slice with the fit sinking off the dots; slider $\alpha$; number, promised against earned | Too little and the value is exploited; too much and the best action is the operator's most common one. | to be verified in node (see decisions); Lecture 5's "Turning the dial" |
| 3.9 | Let the data set the penalty: the minimum of an ensemble | `[card]` An et al. (2021); `slice` `ensemble`: several fits that agree at the dots and fan out off them; their minimum | The minimum of $N$ critics is a mean minus a multiple of their spread: $\mu-\kappa\sigma$ again. | SAC-N, EDAC Eq. 3; Lecture 5's warning that the alarm can be too quiet; hopper needed hundreds of critics: note |
| 3.10 | The same rule on Lecture 11's model: MOPO | `[card]` Yu et al. (2020); $\tilde r(s,a)=r(s,a)-\kappa\,u(s,a)$; Lecture 11's cluster picture with the ensemble's spread past the band shaded | Learn the model from the log, imagine short rollouts from logged states, and charge the reward for the model's doubt. | Ch 11's closing promise; MOPO's own $u$ is the largest predicted variance in the ensemble, MOReL's the disagreement of means: note |
| 3.11 | Algorithm: MOPO, Lecture 11's recipe with two lines changed | `[box]`: the Dyna-style recipe, no append line, the reward line lit | | *if time allows*; footer: MOReL halts the rollout instead; COMBO applies CQL to the imagined data |
| 3.12 | Every method so far still scores actions the log does not hold | `backup-tree` `offline` again, the red edge at $s'$ now labelled $a'\sim\pi$ | To lower a value you must first ask for it. Can the backup use logged actions only? | IQL's own motivation |
| 3.13 | Use the logged next action: this values the operator | `backup-tree` mode `insample`, press 1: the action taken next in the log, thick blue, stands in the target | It is Lecture 8's SARSA on the log, and it evaluates the two shifts; it does not improve on them. | "one-step" methods; Lecture 8 "SARSA — TD control on the backup tree" |
| 3.14 | An expectile moves the average toward the best logged action | picture `expectile`: the two shifts' values at one state as two bars, a line that rises from their mean as $\tau$ grows, the tilted parabola beside it; slider $\tau$; one labelled line, $\tau\,(q_{\text{high}}-m)=(1-\tau)(m-q_{\text{low}})$ | Weigh being too low more than being too high, and the fit climbs toward the top of what was observed. | IQL Fig. 1; the old deck's 2 and 6 → 4, 5.2, 6 as the picture, not as arithmetic |
| 3.15 | IQL: three losses, and none reads an unseen action | `[card]` Kostrikov et al. (2022); the three labelled losses; `backup-tree` `insample`, press 2: the target reads $V(s')$ and no $a'$ | The max is replaced by an expectile over the actions the log holds. | Eqs. 5–7; as $\tau\to1$ the in-support maximum (Thm 3); $\tau=0.5$ is slide 3.13 |
| 3.16 | Algorithm: IQL | `[box]`: value, critic, then the policy by Q2's weighted cloning, lit | Stream D's value, stream B's policy. | $\tau=0.7$ and $0.9$; its $\beta$ is an inverse temperature: note |
| 3.17 | On the heater's log: the expectile is the dial | widget `log-heater` `iql`: the slice with the $V$ line rising between the two clusters; slider $\tau$; number, $V$ and the gain after extraction | At a half it values the average operator; near one it values the better shift. | prototype: $V(1)$ from −2.31 to −1.62 |
| 3.18 | Which part limits performance: the value, the extraction, or the states met at deployment | `[card]` Park et al. (2024); picture `bottlenecks`: three boxes and one data-scaling grid | Often it is not the value: how the policy is taken out of it matters as much, and the policy is tested on states the log does not hold. | DDPG+BC matches or beats weighted cloning in 15 of 16 settings; this is why 2.9 led to 2.11 |
| 3.19 | The open problem: the backup's error grows with the horizon | `[card]` Park et al. (2025); picture `horizon`: success against log size from a million to a billion transitions, flat; with a shorter horizon, rising | A thousand times more data did not help on long tasks; shortening the chain of backups did. | the paper's shape; action chunking (Li et al., 2025) and $n$-step returns in the note; Lecture 5 had no such problem: its horizon was one |
| 3.20 | One backup, one token changed per method | the ladder of plates | | see "The ladder" |
| 3.21 | Check: the expectile | `quiz`: two logged actions worth 2 and 6; what does the fit approach as $\tau\to1$, and what does it never use | | |

### Q4 — how would you know (11 slides, 27 minutes)

Divider text: "The policy is trained. Nothing in the log says how good it is."

| # | title | on the slide | the one sentence | seam, source, note |
|---|---|---|---|---|
| 4.1 | The learned value is not evidence of performance | widget `log-heater` `all`, view `promise`: for each method of Q2 and Q3, the value it promised beside the return it earned | The number a learner reports about itself is the number this lecture was about. | Paine et al. (2020): the learner's own critic overestimates on every task |
| 4.2 | Importance sampling: change the frequencies, not the rewards | picture `reweight`: ten logged shifts on two set-points, each bar rescaled by new over old probability; one labelled line | Count each logged outcome as often as the new policy would have produced it. | the survey's two-set-point device (1.46, 2.80, 4.14 in the note); Lecture 6's importance ratio; Lecture 10's PPO ratio |
| 4.3 | Over many steps the weights multiply, and a few episodes carry everything | widget `ope-variance`, cut to one panel, one slider (the horizon), one number | Each step multiplies the weight, so the error grows with the horizon as a power. | $2^{T}$ usable-episode table and the 60/40 example in the note |
| 4.4 | No estimator can score an action the log never took | picture `support`: the operator's actions and the new policy's over one axis, the part with no logged action shaded; "the valve that was never opened" | The estimate comes out the same whatever that action would have paid. | the positivity assumption; the old deck's "no heating actions" slide |
| 4.5 | The case that relied on this alone did not hold up | `[card]` Gottesman et al. (2018) on the sepsis study; two facts drawn as bars: 3,855 test patients, the weight on about 25; a policy that never treats scored best | The estimator said nothing about most patients, and said it with a number. | *if time allows*; Komorowski et al. (2018) is the study; no deployment followed |
| 4.6 | Three ways to estimate, three ways to fail | table: reweight the log (variance grows with the horizon); fit a value for the new policy, Lecture 8's evaluation on the log (biased off the data); roll out a learned model, Lecture 11 (compounding) | None is close to an oracle; fitted evaluation is the most reliable of the three in the benchmarks. | Fu et al. (2021), Voloshin et al. (2021); doubly robust as one line of the note; offline tuning is unsolved (Kurenkov & Kolesnikov, 2022) |
| 4.7 | What deployed systems did: stay near the operator, then test in stages | table, five rows: power plant, data centre, chiller plant, ride dispatch, inventory; columns: method family, check before, check during | In every success the decisive evidence was a staged comparison on the real system. | `evaluation_practice.md` §4.10; numbers in the note |
| 4.8 | The heater at scale: a data centre cooled for two thousand hours | `[card]` Zhan et al. (2025); three lines: logs of a controller whose set-points rarely moved; TD3+BC on a model built with physical structure; rolled out to 4, then 6, then all units | Session 1's method, Lecture 5's system knowledge, and a staged test. | 14–21% less cooling energy against PID; CQL violated the temperature limit on the testbed: note |
| 4.9 | Then the struck line comes back: offline to online | Lecture 11's box with the append line restored in blue; picture `dip`: success across the boundary, with and without the repair | A pessimistic value starts too low and unlearns before it improves; keep its scale honest, or mix the log into every batch. | `[card]` Nakamoto et al. (2023), Cal-QL; RLPD (2023): half of each batch from the log; AWAC's motivation in the 2023 deck |
| 4.10 | Which method first | `flow`: cloning as the bar to beat → TD3+BC, tuned → IQL when the log is narrow → a generator when the log has several modes → fine-tune if any interaction is allowed; under it, what to report: coverage, the estimator, the online budget | Start with the simplest method that could be wrong in a way you can see. | the survey's synthesis of 2023–2026 advice (CORL, D5RL, Park 2024, OGBench) |
| 4.11 | Check: the valve that was never opened | `quiz`: the operator always chose A (reward 1); the new policy takes B half the time; what does importance sampling report, and what is the truth if B pays 3, or −10 | | answer: 0.5 in both cases |

### Closing (8 slides, 12 minutes)

| # | title | on the slide | the one sentence |
|---|---|---|---|
| C.1 | Four streams, side by side | table: imitation and conditioning, policy constraint, pessimistic value and model, in-sample value; rows: in depth, what is changed, assumption added, what it leaves, Lecture 5–6's counterpart | Not rivals: IQL takes its policy from weighted cloning, and the data centre ran TD3+BC on a physical model. |
| C.2 | From designs to decisions: what carried over, and what is new | the mapping table: exploited surrogate ↔ exploited critic; tilt ↔ weighted cloning; COMs ↔ CQL; $\mu-\kappa\sigma$ ↔ ensembles and MOPO; G3 ↔ return-conditioned policy; system knowledge ↔ a physical model; and three rows with no counterpart: stitching, the horizon, the drifting state | Offline design optimisation is this lecture with a horizon of one. |
| C.3 | What each method learned from the same 240 transitions | widget `log-heater` `all`, view `plane`: every method's line on the plane, the two shifts and the optimum | One log, seven learners, seven gains. |
| C.4 | The map, complete | `course-cube` step 5; the agents axis as the one not crossed, IE579 | |
| C.5 | Notation: the symbols of this lecture | table; where they differ from the papers and from Lectures 6, 10 and 11 | |
| C.6 | Reading guide — one paper per stream, then the present | six lines | the one "Reading guide —" heading the audit expects |
| C.7 | A value learned from a log is an opinion wherever the log is silent. Offline RL is the discipline of not acting on it. | `standout` | |
| C.8 | Questions? | `standout`; the hand-over to IE579 in two plain sentences | |

## Algorithm boxes (`::: algorithm`), six

Same keyword column and rhythm as Lectures 7–11; each box comes before the demo that runs it
(A6), and every box after the first is written as "the lines that differ".

1. **Fitted Q-learning on a log** (1.5): Lecture 8's box, the `act` line struck, the target lit.
2. **Advantage-weighted cloning, AWAC** (2.7): critic by TD on the log; $A=Q-V$; the weighted
   log-likelihood lit.
3. **TD3+BC, the lines that differ from TD3** (2.12): no acting; the actor's loss with the
   cloning term in red.
4. **CQL, the lines that differ from box 1** (3.6): the critic's loss with the conservative term.
5. **MOPO, Lecture 11's Dyna-style recipe with two lines changed** (3.11): the append line gone,
   the penalised reward lit; MOReL and COMBO in the footer.
6. **IQL** (3.16): the expectile loss for $V$, the critic's target $r+\gamma V(s')$, the policy by
   box 2's last line.

BCQ and Decision Transformer are one labelled formula and one picture each, no box.

## The ladder of plates — one backup, the token changed (A7)

`mdp-pictures` ladder plates from the markdown, as in Lectures 8–11. Every plate shares "sample
$(s,a,r,s')$ from the log; target $y=r+\gamma\,\square$; fit $Q$ to $y$" and changes the red token:

1. *Q-learning on the log* — $\max_{a'}Q(s',a')$ over every action.
2. *BCQ* — $\max_{a'\in G(s')}Q(s',a')$, over generated actions only.
3. *AWAC, TD3+BC* — $Q(s',\pi(s'))$, with $\pi$ held to the logged actions by a weight or a spring.
4. *CQL* — the same target; the loss gains $\alpha\,(\E_{\pi}Q-\E_{\mathcal D}Q)$.
5. *SAC-N, EDAC* — $\min_{j\le N}Q_j(s',\pi(s'))$.
6. *MOPO* — $r-\kappa u$ in place of $r$, and $s'$ imagined from a logged state.
7. *IQL* — $V(s')$, an expectile of $Q$ over logged actions; no $a'$ at all.

The plate notes name the stream. It is the summary slide of Q3 and the last picture before the
check; it is not a tracker and is shown once.

## Pictures — the chapter's own figure family (A9)

One new widget, `offline-pictures`, in the manner of `plan-pictures` and `pg-pictures`: one
function per mode, stepped, plain figure panels, the Ch 11 colour code (green the data and the
operator, blue the model and whatever it produces, red the truth and the gap). The slice and the
plane are **computed** from the shared log and critic (`_offlinelog.js`), not sketched, so that
the picture on a concept slide and the demo that follows it show the same curve.

| mode | what it draws | presses | used on |
|---|---|---|---|
| `loop` | collect → fit → improve, the collect box crossed; then "fitted where the operator acted" against "used where the new policy acts" | 2 | 0.2 |
| `plane` | state against action: the log's dots by shift; options `intro` (the optimum dashed red), `clone`, `filtered`, `modes` (a zoom on one state with a one-mode policy between two clusters), and `lines` (any list of gains drawn as blue lines) | 1–2 | 1.1, 1.2, 2.1, 2.9, 2.14, 3.1 |
| `slice` | the fitted value against the action at $x=1$: green dots, blue fit, red truth; variants `naive`, `online`, `fence`, `pull`, `cql` (one press per term), `ensemble` | 2–3 | 1.9, 1.10, 2.10, 2.11, 3.4, 3.9 |
| `onestep` | Lecture 5's surrogate chart beside the slice, the same three colours and the same peak | 1 | 1.11 |
| `explosion` | return against training steps, flat and poor, beside log-Q climbing, for four log sizes: the shape of Kumar et al. (2019), Fig. 1 | 1 | 1.7 |
| `tokens` | (return-to-go, state, action) triples along a trajectory; training as supervised prediction of the action; acting as asking for a return | 2 | 2.2 |
| `luck` | the three-action tree with its outcomes, then the action a conditioned policy takes | 2 | 2.3, 2.17 |
| `expectile` | two bars, the fitted line and the tilted parabola, with a slider for $\tau$ | slider | 3.14 |
| `bottlenecks` | value → extraction → states at deployment, and one 5 × 5 data-scaling grid coloured by score with its arrow | 2 | 3.18 |
| `horizon` | success against log size on a log axis, flat; press 2 the same with a shorter horizon, rising | 2 | 3.19 |
| `reweight` | ten logged shifts on two set-points as bars; each bar rescaled by the probability ratio | 2 | 4.2 |
| `support` | the operator's and the new policy's actions over one axis, the unsupported part shaded | 2 | 4.4 |
| `dip` | success across the offline-to-online boundary, the dip and the repair | 2 | 4.9 |

`explosion`, `bottlenecks`, `horizon` and `dip` redraw the *shape* of a published figure and the
note says so, as Lecture 11's "about 10 minutes against about 10 days" does.

**Extensions of existing widgets.**
- `backup-tree`: mode `offline` (the logged transition thick blue, the actions at $s'$ thin red
  with the max arc, the labels "given" and "generated"; the red edges are read by the target and
  were executed by nobody) and mode `insample` (press 1: the logged next action thick blue in
  the target, SARSA on the log; press 2: the target reads $V(s')$ and the action level at $s'$ is
  not drawn). The taken-against-read convention of 2026-11-11 is the whole point here.
- `max-bias`: a `counts` option, arms with unequal numbers of pulls, and a second press that
  subtracts a margin shrinking with the count.
- `kl-tilt`: a `set: "actions"` option that tilts the logged actions at one state by $A/\lambda$.
- `plan-pictures` `cluster`: a `penalty` option shading the ensemble's spread past the band.
- `ope-variance`: cut to one panel, one slider, one number (A10); the estimator comparison and
  the verification table move to the note.
- `offline-stitch`, `course-cube`: kept as they are. `deadly-triad` leaves the chapter (one
  sentence in the note of 1.9).

## Computed demos — the heater's log (A10)

One new widget, `log-heater`, with a shared helper `_offlinelog.js` (the log, the feature
critic, the ridge fit, the true return of a gain), loaded after `_heater.js` as Lecture 11's
heater demos load theirs. Each mode has one message, one panel, one dial and one number, with the
verification numbers in the file header and the slide's note.

| mode | message | panel | dial | number | status |
|---|---|---|---|---|---|
| `naive` | Q-learning on the log promises more every sweep and controls worse | promised value against sweeps, log axis, with the true return of the greedy policy under it | the sweep (play) | promised against earned | prototyped: diverges with a weak regulariser, merely wrong with a strong one |
| `weighted` | the temperature moves the clone from the average to the best logged action, and no further | the plane, dots sized by weight, the fitted line | $\lambda$ | the gain | prototyped |
| `td3bc` | the critic's slope takes the policy past the log; too much and it overshoots | the plane, the learned line | $\omega$ | the gain and its true return | prototyped at a moderate regulariser |
| `cql` | pushing the value down off the log removes the peak; too much and only the commonest action is left | the slice | $\alpha$ | promised against earned | **to be built from `conservative-cql.js`'s convex solve and verified** |
| `iql` | the expectile moves the value from the average operator to the better one | the slice with the $V$ line | $\tau$ | $V$ at the state, and the gain after extraction | value prototyped; the extraction's temperature to be fixed |
| `all` | one log, every learner | view `promise`: promised beside earned, per method; view `plane`: every learned line | none | — | assembled from the others |

`offline-divergence` and `conservative-cql` (the ten-step machine with a cliff) are retired if
the heater's `naive` and `cql` modes verify; see the decisions for the fallback.

## Paper cards (`::: paper`), seventeen (A8)

Each paper is on the slide where it carries a step, with its three lines: why it is here, what it
is, why it matters. Title, authors and venue go in the `sub` line.

| # | paper | slide | the step it carries |
|---|---|---|---|
| 1 | Fu et al. (2020), D4RL | 1.4 | how every number in the field is measured |
| 2 | Kumar et al. (2019), BEAR | 1.7 | the failure at scale: more data does not help |
| 3 | Fujimoto, Meger & Precup (2019), BCQ | 1.9 | names the cause, extrapolation error; first repair (2.10) |
| 4 | Chen et al. (2021), Decision Transformer | 2.2 | offline RL as conditional generation |
| 5 | Nair et al. (2020), AWAC (with Peng et al., 2019) | 2.7 | the tilt, fitted by weighted cloning |
| 6 | Fujimoto & Gu (2021), TD3+BC | 2.11 | one term added to TD3 |
| 7 | Park, Li & Levine (2025), Flow Q-learning | 2.15 | the policy stream today |
| 8 | Rashidinejad et al. (2021), pessimism | 3.2 | why the value must be lowered where data is thin |
| 9 | Kumar et al. (2020), CQL | 3.3 | the conservative value |
| 10 | An et al. (2021), SAC-N and EDAC | 3.9 | the penalty set by an ensemble |
| 11 | Yu et al. (2020), MOPO | 3.10 | the same penalty on a learned model |
| 12 | Kostrikov, Nair & Levine (2022), IQL | 3.15 | a backup that never reads an unseen action |
| 13 | Park et al. (2024), "Is value learning really the main bottleneck?" | 3.18 | what limits a method today |
| 14 | Park et al. (2025), "Horizon reduction makes RL scalable" | 3.19 | the open problem |
| 15 | Gottesman et al. (2018), evaluating RL in observational health data | 4.5 | what off-policy evaluation alone cannot carry |
| 16 | Zhan et al. (2025), data-centre cooling | 4.8 | a deployed system, and how it was validated |
| 17 | Nakamoto et al. (2023), Cal-QL | 4.9 | what pessimism costs once interaction is allowed |

Cal-QL may share its slide with RLPD as a sentence instead, which leaves sixteen. Sentences or notes only: BEAR's and BRAC's constraints, CRR,
ReBRAC, Diffusion-QL, IDQL, XQL, SQL/EQL, HIQL, MOReL, COMBO, MOBILE, RvS, Brandfonbrener et al.,
RLPD, WSRL, RECAP, Q-Transformer, OGBench, CORL, Paine et al., Fu et al. (2021), the Levine et
al. (2020) tutorial (the reading guide's first line). The lab's own offline-RL papers, if any are
to be shown, are the professor's to name; none was searched for.

## Notation — one per chapter (A5)

| symbol | meaning | where the papers or earlier lectures differ |
|---|---|---|
| $\mathcal D$ | the log of $(s,a,r,s')$ | "batch", "dataset" |
| $\pi_\beta$ | the operator, the policy that collected the log | $\mu$ in AWR and CQL's penalty; $\beta$ in the old deck; Lecture 5's slide already prints $\hat\pi_\beta$ |
| $\pi_\theta$, $Q_w$, $V_\psi$ | the learned policy, critic and state value | as Lecture 10 |
| $A=Q-V$ | the advantage | |
| $\lambda$ | temperature of weighted cloning | AWAC's $\lambda$; AWR's $\beta$; Lecture 6's tilt used $\beta=1/\lambda$; IQL's $\beta$ is $1/\lambda$ |
| $\omega$ | TD3+BC's weight on the critic | the paper's $\lambda=\alpha/\text{mean}\lvert Q\rvert$; renamed because $\lambda$ and $\alpha$ are taken |
| $\alpha$ | CQL's conservatism weight | as the paper, and as Lecture 5's COMs |
| $\kappa$ | weight of an uncertainty penalty | MOPO's $\lambda$; chosen to match Lecture 5's $\mu-\kappa\sigma$ |
| $\tau$ | IQL's expectile level | as the paper; Lecture 10 used $\tau$ for a trajectory, which this lecture calls an episode |
| $u(s,a)$ | a model's uncertainty at $(s,a)$ | Lecture 11's $\sigma_m$ |
| $\rho_t$ | the per-step probability ratio | Lecture 10's PPO ratio |

Every symbol is defined in a definitions block on the slide that first uses it.

## The four checks

Four `quiz` blocks, one per question, each placed after the idea it needs: the unseen action
whose value stayed at 0 (1.14); the return-conditioned gamble (2.17); the expectile of 2 and 6
(3.21); the valve that was never opened (4.11). The first two are hand-computable trees used as
think-pair-share at Cornell; the last two come from the old deck's arithmetic slides.

## The seams

- **Lecture 0**: `given-ledger`'s "right to query" row goes dark for good (0.4); the cube closes
  on the cell it has been in since Lecture 8 (C.4).
- **Lecture 4 → 5 against Lecture 11 → 12**: the same removal, static and dynamic (0.4).
- **Lecture 5**: the optimiser as adversary (1.11); "The same disease, one rung up the course"
  is answered by name (3.5); $\mu-\kappa\sigma$ and the too-quiet alarm (3.9); the system-knowledge
  stream (4.8); the $\alpha$ dial (3.8).
- **Lecture 6**: the KL-regularised tilt is the theorem behind weighted cloning (2.5); G3 is the
  return-conditioned policy (2.2), with "how far past the data can you ask" (2.3); "one $y$, many
  $x$" is the two-operator log (2.14); the generator is BCQ's and FQL's operator model (2.10,
  2.15); Diffusion Policy was already named as imitation (1.2); the closing sentence "a generator
  decides where to look, a performance model decides what to trust" is 1.13.
- **Lecture 7**: the backup tree, extended by two modes (1.8, 3.13, 3.15).
- **Lecture 8**: the Q-learning box (1.5), `max-bias` (3.2), SARSA (3.13), the deadly triad in
  one sentence of a note.
- **Lecture 9**: the heater and its gain.
- **Lecture 10**: TD3 and its spike (1.9, 2.11), the KL budget of TRPO (2.4), weighted maximum
  likelihood (2.6), the probability ratio (4.2).
- **Lecture 11**: the struck line (0.2) and its return (4.9); $\sigma_m$ as MOPO's penalty
  (3.10), as the closing of Lecture 11 promises; short rollouts from real states (3.11).
- **IE579**: the agents axis, two plain sentences on the last slide.

## Facts to keep straight (from the verification survey)

1. AWR: the operator appears in $\pi^\star$ as a prior and is absorbed by the expectation over
   the log; $Z(s)$ is what is dropped.
2. Temperatures: AWR $\beta=0.05$ and AWAC $\lambda\in\{0.3,1\}$ are temperatures; IQL's
   $\beta\in\{3,10\}$ is an inverse temperature.
3. CQL: Eq. 4 has $\alpha$ on the whole regulariser; Thm 3.1 (pointwise) is about Eq. 1, which
   nobody runs; Thm 3.2 bounds $V^\pi$ only. The paper's D4RL runs use the Lagrange form.
4. IQL: $\tau=0.7$ on locomotion, $0.9$ on AntMaze; Thm 3 gives the in-support maximum as
   $\tau\to1$; it reports fine-tuning (Table 2).
5. TD3+BC: $\alpha=2.5$, state normalisation, 39 minutes against 4 h 11 min; near zero on the
   medium and large AntMaze tasks.
6. BRAC: a negative result; "BRAC-p / BRAC-v" are D4RL's labels.
7. BEAR's Fig. 1 is SAC on *expert* HalfCheetah data with log Q on a 0–30 axis; quote the shape,
   not a number.
8. SAC-N needed 5–20 critics on two environments and 100–1000 on hopper.
9. MOPO's practical $u$ is the largest predicted variance in the ensemble, without a guarantee;
   MOReL uses disagreement of means and a halting state; COMBO has no $u$.
10. Decision Transformer's only stitching evidence is a toy graph; it scores zero on the larger
    AntMaze tasks in IQL's table.
11. Kumar et al. (2022): with exactly optimal data offline RL and cloning tie; RL wins with few
    critical states, a start-state shift, or noisy-expert data.
12. COMs states its link to CQL in one sentence (§3.1); its Eq. 4 is CQL's Eq. 2 with a label for
    the Bellman target.
13. AWR, AWAC, BRAC, D4RL and the 2020 tutorial are arXiv-only; cite them so.
14. Deployments: every success was decided by a staged online comparison; the sepsis study was
    validated by off-policy evaluation alone.

## What leaves the old deck, and where it goes

- "The deadly triad, with the escape hatch removed" and its widget → one sentence in a note.
- "A target can grow without one new observation" (arithmetic) → the slice (1.9).
- "The same disease, one rung up the course" → 1.11 for the failure and 3.5 for the objectives.
- "Three ways to say stay close" (BCQ, BEAR, BRAC table) → BCQ on 2.10, the other two in a note.
- "Expectile regression — two observed actions" (arithmetic) → the picture on 3.14, the check.
- "One dial, and both ends are bad" (table) → the four dial demos; the table's content to C.1.
- "Temperature thread" and "Try it" (two actions, one step) → 4.2 and 4.4 as pictures, 4.11 as
  the check; the heater now runs through every question, as in Lectures 9–11.
- "The variance, measured" → 4.3 with the widget cut to one panel.
- Backups 1–4 and the three slides after the closing → dissolved: CQL term by term to 3.3–3.4,
  the expectile to 3.14–3.15, the estimators to 4.6, "what the lower bound covers" to 3.7,
  "policy, value — and model" to 3.10, "or drop the Bellman equation entirely" to 2.2–2.3,
  "what a practitioner actually runs" to 4.10.
- The ten-step machine of `offline-divergence` and `conservative-cql` → the heater's log.

## Rules checklist (A1–A13) and QA

- A1: four questions, each opening on what the last one leaves; no act scheme, no tracker; the
  ladder is shown once. A2: every title above is a claim; the seven figurative titles are gone.
  A3: a card slide is the card, one formula with one red token and a two-line keypoint; target
  mean under 90 visible words, measured with `_density.mjs`. A4: `_wrap.mjs` 0 / 0. A5: two
  derivations in the body, one line per press, every formula labelled, a definitions block for
  new symbols, no appendix. A6: six boxes, each before its demo. A7: one ladder. A8: sixteen or
  seventeen cards. A9: the slice and the plane as the two figure formats. A10: one message, one
  panel, one dial, one number per demo. A11: the heater. A12: British spelling, prose, no
  exclamation marks; the full walk at 1280 × 720, every press, no overflow, no overlap, no
  console error; then a student-comprehension read by a fresh agent (define before use, one
  notation, the demo runs the box). A13: plain sentences.
- **Tests and maps.** Keep exactly four `::: quiz` blocks and one "Reading guide —" heading.
  `tests/paper-selection.mjs` has an `order('ch12', …)` line naming old headings; it is updated
  to the new ones. The three authoring audits already fail on other chapters (paper-selection on
  Ch 8, teaching-route on Ch 2, source-fidelity on Ch 4, measured 2026-12-02) and are not part of
  CI; `md/_source/teaching_route_map.json` and `source_fidelity_map.json` are refreshed by heading
  lookup. `md/_SCHEMA.md` §5's widget table gains the Ch 12 row; `md/_source/ch12_spec.md` gets a
  line pointing here. The front matter's subtitle, tagline and blurb are rewritten in plain words.

## Decisions for the professor

Each with the recommended option first. The plan above assumes the recommended option throughout.

1. **The four questions and where return-conditioned policies sit.** What breaks; constrain the
   policy; constrain the value; how would you know, with Decision Transformer as one rung of
   Question 2's ladder from imitation (recommended, two slides). Alternative: a fifth part,
   "without a value function", as MIT and Cornell do, at the cost of Question 4.
2. **The heater's two-shift log as the one system**, with the ten-step machine retired
   (recommended). Fallback if CQL does not verify on the heater: keep `conservative-cql` on its
   machine for slide 3.8 only, and say on the slide that the machine is a different system.
3. **Depth.** Two derivations (weighted cloning by Lecture 6's theorem; the expectile), CQL as
   three pictures without its bounds, every other paper one equation and one picture
   (recommended). Alternative: the Beamer draft's depth for BEAR and BRAC (MMD and KL, eight
   frames each), which the survey found no undergraduate course doing.
4. **The weight of Question 4.** Eleven slides, 27 minutes, on evaluation, deployed cases and
   fine-tuning (recommended for industrial engineers; Stanford CS234 gives it a third). Alternative:
   six slides, and the time to IQL's successors or to model-based methods.
5. **How much of 2023–2026.** Six recent papers with a slide each: Flow Q-learning, the 2024
   bottleneck paper, the 2025 horizon paper, the data-centre deployment, Cal-QL with RLPD, and
   ReBRAC in a sentence (recommended). RECAP and the robot foundation models are one sentence
   in the note of 2.2; say if they should have a slide.
6. **Symbols renamed from the papers** where they collide: TD3+BC's $\lambda\to\omega$, MOPO's
   $\lambda\to\kappa$, the operator $\pi_\beta$ (recommended), or each paper's own symbols with a
   translation table.
7. **Session boundary** after Question 2, with a closing slide and a recap slide (recommended).
8. **The lab's papers.** None is planned. If a lab paper belongs in a stream, name it and it
   gets a card on the slide where it carries a step, as in Lecture 6.
9. **Where the survey lives.** The four survey files are in `md/_source/ch12_survey/`, untracked.
   Commit them with the chapter (recommended; they carry the equation numbers the notes cite), or
   keep them outside the public repository.

## Effort, and the order of work

Comparable to Lecture 10 or 11: about four working days, parallel in places.

1. **Half a day — the numbers.** `_offlinelog.js` and the five demo computations fixed in node:
   the log's constants, the critic's regulariser, the CQL solve, the IQL extraction; the table
   of this plan re-measured with the final constants.
2. **One day — the markdown.** Front matter, the 76 slides, six boxes, the ladder plates, the
   cards, the notes with every number and source, four checks. The slice and plane slides are
   written against the widget options named above.
3. **One and a half days — the widgets**, split as Lecture 8's were: `offline-pictures`
   (thirteen modes); `log-heater` (six modes) with its helper; the extensions of `backup-tree`,
   `max-bias`, `kl-tilt`, `plan-pictures`, `ope-variance`.
4. **Half a day — the passes.** Build, wrap, density, the walk, the comprehension read, the
   maps, the audits' Ch 12 line.
5. **Notes.** This file gains an "as built" section; `whole-course-pass.md` item C1 is closed;
   `README.md` in this folder and `CLAUDE.md` are updated with the chapter.

**If the first session is close**, the order is: step 1; then the markdown for the opening, Q1
and Q2 with `offline-pictures` modes `loop`, `plane`, `slice`, `onestep`, `luck`, the
`backup-tree` `offline` mode and `log-heater` `naive`, `weighted`, `td3bc`. That is Session 1
complete. Session 2 follows with the remaining modes. `explosion`, `bottlenecks`, `horizon` and
`dip` can stand as static SVG figures in `assets/ch12/` for a first delivery.

## As built — Session 1 (2026-12-02)

The professor approved the plan with the recommended option on every decision ("start"), and
Session 1 was built the same day. Nothing is committed. Session 2 (Q3, Q4, the closing) is still
the earlier draft, kept in the deck as a placeholder under the new section headings.

**What exists.**
- `md/ch12_offline_rl.md`: new front matter; the opening (5 slides), Q1 (14) and Q2 (18), 37
  slides, each with its note, source and numbers; two of the four checks. Q2 has one slide more
  than planned: TD3+BC's card with its formula, and the slice picture of the slope against the
  pull, are two slides.
- `deck/widgets/_offlinelog.js`, the shared helper: the log, the critic, the true return of a
  gain, and the learners (`naive`, `sarsa`, `weighted`, `td3bc`), cached; `make(cfg)` builds a
  second log for the one control the failure demo needs.
- `deck/widgets/log-pictures.js` (computed from the helper): `plane` (`intro`, `clone`,
  `filtered`, `modes`, `lines`), `slice` (`naive`, `online`, `fence`, `pull`), `onestep`, `tilt`.
  `deck/widgets/offline-pictures.js` (drawn): `loop`, `explosion`, `tokens`, `luck`. The plan's
  one picture widget became two files, computed and drawn, so that they could be built in
  parallel; the Session 2 modes go to the same two files.
- `deck/widgets/log-heater.js`: `naive` (autoplay, a toggle for a log that tried many actions),
  `weighted` (slider λ), `td3bc` (slider ω).
- `deck/widgets/backup-tree.js`: modes `offline` (with `policy`) and `insample`; all 83 steps of
  the 18 existing mounts in Ch 7–10 were compared before and after, byte-identical.
- `deck/widgets/offline-stitch.js`: its three side notes rewritten as short sentences.
- `tests/paper-selection.mjs`: the ch12 order line; `md/_SCHEMA.md`: the Ch 12 widget row.

**The log and the numbers, as verified in node** (`node _ch12_v2.mjs table`; the helper's header
and each widget's header carry them). Night shift u = −0.15x, day shift u = −0.40x, noise sd
0.04, twenty episodes of twelve steps from starts uniform in the band, seed 11; the critic is
150 fixed random ReLU features with ridge 1e-5, the same for every learner.

| learner | gain | true return |
|---|---|---|
| night shift, day shift | 0.15, 0.40 | −1.584, −0.929 |
| the optimum | 0.588 | −0.860 |
| the clone | 0.256 | −1.150 |
| Q-learning on the log | runs to the action limit | −191.3; the promise reaches 2.3 × 10⁷ at sweep 60 |
| the same code on one operator who tried many actions (gain 0.3, sd 0.3) | −0.6 at x = 1 | −0.960; the promise settles at −1.0 |
| weighted cloning, λ = 3, 1, 0.3, 0.1, 0.05 | 0.27, 0.30, 0.38, 0.43, 0.43 | −1.11, −1.05, −0.95, −0.91, −0.91; the weight sits on 240, 235, 133, 3, 2 transitions |
| TD3+BC, ω = 0, 0.03, 0.1, 0.2, 0.5, 1 | 0.26, 0.40, 0.57, 0.67, 0.80, leaves the log | −1.150, −0.928, −0.861, −0.870, −0.924, −96 |

**Lessons from the build, for Session 2 and for anyone changing the log.**
- *The divergence is a property of this log and this critic, and the notes say so.* With a
  stronger regulariser the same learner does not diverge and earns −5 to −70. With starts spread
  evenly on both sides of the set-point, or with shorter episodes that spread the dots, it does
  not diverge either: it over-promises and earns −1.2 to −2.9. The logged states run from −0.5 to
  1.2 and pile up at the set-point; that thinness is what the failure needs, so the log was kept
  and the plane was zoomed to where the log is, with each shift's rule drawn as a faint line.
- *The failure figure must show a fit that is right on the data.* The first version drew the
  ninth sweep, where the whole critic already floats above the truth. The fifth sweep agrees
  with the truth at the eight logged actions and rises to the left of them; the sixth, drawn on
  the last press, has the logged actions themselves three units higher. That pair is the picture
  of "selected, then copied back".
- *One critic for every demo.* Ridge 1e-5 gives a divergent naive learner and a smooth TD3+BC
  dial; 1e-7 made TD3+BC jump. TD3+BC is run as the actor's gradient step with a slow actor (400
  iterations, step 0.06), not as a grid search: about 0.25 s per setting, cached.
- *Weighted cloning against TD3+BC is visible on this log:* the weighted clone stops at 0.43,
  next to the day shift, with the weight on two or three transitions; TD3+BC reaches 0.57. This
  is slide 2.9's claim and Park et al. (2024)'s, measured.
- CQL and IQL on the heater were verified with Session 2 (next section).

**QA.** Build clean, 71 slides with the placeholder. The walk at 1280 × 720 over every press
(`_qa12.mjs`): no overflow, no overlap, no slide past the footer and no console error on slides
1–39 after two fixes (a card shortened on the slice slide, the tilt slide's keypoint cut to two
lines). `_wrap.mjs`: 0 / 0 on slides 1–39. `_density.mjs`: the derivation slides read 234 and
257 in a convention where Ch 11's read 337–450; card slides 90–145; the rest under 110. Every
widget slide was looked at in the built deck. The comprehension
read by a fresh agent, the PDF and the visual pass of Session 2 wait for Session 2.

**Still to do at that point:** Session 2, recorded in the next section.

## As built — Session 2 (2026-12-02)

The professor read Session 1 and said to proceed. Q3 (21 slides), Q4 (11) and the closing (8)
replace the earlier draft; the appendix, the backups and the two extension sections are gone,
their content in the body or the notes as the plan mapped it. The deck is 77 slides and five
dividers, 37 in Session 1 and 40 in Session 2. Nothing is committed.

**What was added.**
- `_offlinelog.js`: `cql(alpha)`, `iql(tau, lam)`, `promiseOf`, `Vgain`, and `make({fseed})` for
  ensemble members; `fit` takes a linear term.
- `log-pictures.js`: slice variants `cql` and `ensemble`.
- `log-heater.js`: modes `cql`, `iql`, and `all` with the views `promise` and `plane`.
- `offline-pictures.js`: `arms`, `expectile` (a slider), `mopo`, `bottlenecks`, `horizon`,
  `reweight`, `support`, `dip`.
- `backup-tree.js`: mounts of `offline` and `insample` take `from` and `upto`, so that SARSA on
  the log and the V(s′) target can sit on different slides; absent, nothing changes.
- `ope-variance.js`: the default view is two curves, the horizon and one number; the five
  estimators are behind `{"all": true}`.
- `course-cube.js`: its last two captions rewritten in plain words (this changes Lecture 0's
  last cube step as well).
- `offline-divergence.js` and `conservative-cql.js` are no longer mounted by any chapter; the
  files are left in place for the professor to delete or keep.

**The Session 2 numbers, verified in node** (`node _ch12_v2.mjs table2`).

| learner | setting | gain | earns | its critic promised |
|---|---|---|---|---|
| CQL, actor-critic form, no cloning term | α = 0 | 1.22 | −1.410 | −0.634 |
| | α = 0.001 | 0.65 | −0.866 | −0.847 |
| | α = 0.003 | 0.575 | −0.861 | −0.875 |
| | α = 0.01, 0.03, 0.1 | 0.50, 0.45, 0.41 | −0.873, −0.895, −0.919 | −0.896, −0.951, −1.148 |
| IQL, λ = 0.03 | τ = 0.5, 0.7, 0.9, 0.99 | 0.43, 0.43, 0.43, 0.40 | −0.908, −0.906, −0.909, −0.926 | V(1) = −2.26, −2.01, −1.80, −1.64 |
| TD3+BC | ω = 0.1 | 0.571 | −0.861 | −0.735 |
| Q-learning on the log | | none | −191 | 2.3 × 10⁷ |

True values at x = 1: following the night shift −2.92, the day shift −1.72, the optimum −1.59.

**Lessons from the build.**
- *CQL on the heater works in the actor-critic form of the paper's Eq. 2, not as a greedy max.*
  A greedy policy over 51 actions with a linear push-down at its own argmax chattered (the
  pushed action changes every sweep), a uniform push-down raised values elsewhere, and a
  log-sum-exp penalty solved by majorise-minimise was slow and its greedy policy failed on
  states the log does not hold. With a linear actor u = −kx that climbs the critic slowly and a
  push-down at the actor's own action, held up at the logged one, each sweep is one linear solve
  and the dial is clean for α ≤ 0.1; above that the alternation is unstable, so the dial stops.
  The picture is two presses (without the penalty, with it), not three terms: the hold-up term
  moves the critic by 0.02 on this problem, which the note says.
- *The lower bound is visible.* From α = 0.003 the promise is below the earned return; at α = 0
  and for TD3+BC it is above. Slide 4.1 is built on that.
- *IQL moves the value and not the policy.* V at x = 1 goes from the average of the two shifts
  to the day shift's and a little past it; the policy extracted by weighted cloning stays at
  0.43 for every τ. That is Park et al. (2024)'s point, and slide 3.17's note hands over to it.
- *An ensemble's minimum is still too high off the log* (−2.8 against a truth of −6.4 at
  u = −2): the picture is used with Lecture 5's warning, not as a success.
- *The ladder holds six plates on one slide.* BCQ, AWAC and TD3+BC share the plate "the policy
  held to the log".
- The plan's `max-bias` counts option became the `arms` mode of `offline-pictures`, so that
  Lecture 8's widget is untouched; the MOPO picture is a drawn mode of `offline-pictures`,
  because `plan-pictures.js` was being edited by another session.

**QA.** Build clean, 82 built slides. Walk at 1280 × 720 over every press: no overflow, no
overlap, nothing past the footer, 0 console errors. `_wrap.mjs` 0 / 0 on the whole chapter.
`_density.mjs`: mean 83 visible words per slide; the two derivation slides read 234 and 257 in
the convention where Ch 11's read 337–450. Every widget slide was looked at in the built deck.
A comprehension read and a fact check by a fresh agent were run and their findings applied (next
paragraph); after them the walk, the wrap check (0 / 0) and the density (mean 89) were repeated. Not done: the PDF (`node build.mjs ch12`), the
`--all` build and the CI test suites, left for the commit.

**What the comprehension read and the fact check changed.**
- The slides now say where 0.588 comes from (the discount 0.9 of Lectures 10 and 11; Lecture 9's
  0.618 without it) and call it "the best gain", in the text and in the widgets' labels.
- "Lectures 8 to 11 collected new data" became "Lectures 8, 10 and 11": Lecture 9 had a model.
- TD3+BC's weight: the slide writes the normaliser, ω/mean|Q|, so that the dial's ω is the
  paper's α; the box says the paper uses 2.5 and that this thin log needs far less (the dial
  fails from 1 on).
- The advantage-weighted box now is what the demo runs (the critic of the logged behaviour with
  the logged next action, then one weighted fit); AWAC's own loop is in the footer and the note.
- Where the Q2 critic comes from, λ as the price of the budget, Z(s), y, π, α, the hats and
  L₂^τ are defined on the slides that use them; "BC" is expanded; "the slice" is named where it
  first appears.
- MOPO: the visible text says "where the model is unsure" and writes σ_m (Lecture 11's symbol)
  for the paper's u, because u is the heater's action; the note keeps the paper's definition
  (the largest predicted standard deviation, not the disagreement of means).
- The sepsis slide no longer attributes 3,855 and 25 to the original study: they are the
  re-examination's own cohort.
- "grows as a power" became "grows exponentially"; "IQL when the log is narrow" became "reads
  no unseen action"; the closing table is headed by the four lead methods, with their families
  in the first row; several figurative sentences were rewritten.
- Small factual corrections in notes: BCQ's target (a mix of min and max), AWAC's data, the
  chillers' and the power plants' logs, CQL on AntMaze, the count of lines in Lecture 8's box.
- Left as it is: Lecture 11's closing slide still says MOPO subtracts "the ensemble's
  disagreement"; that file belongs to another session.

**The audits.** `tests/paper-selection.mjs` has the new ch12 order line. The maps of the two
other audits (`teaching_route_map.json`, `source_fidelity_map.json`) still describe the
September structure for Ch 12, as they do for Ch 10 and Ch 11; those audits already fail on
earlier chapters and are not in CI.

**Open points for the professor.**
- The lab's papers: none is shown; name one and it gets a card.
- `offline-divergence.js` and `conservative-cql.js`: delete, or keep for reference.
- The demos pause the page for a second or two on first entry (the learners are computed in the
  browser and cached); entering the slides in lecture order spreads the cost.

## Revision — "What time adds" as three picture slides and a summary (2026-12-02)

The professor asked, after reading the table slide 1.12 ("What time adds — three things Lecture
5 did not have"), for the three rows to be explained more fully. By the slide rules (a picture
plus one key sentence; numbers in the note) that is three slides, one per row, with the table
kept as their summary. Q1 is now 17 slides and Session 1 is 40; the deck is 85 with the
dividers. The plan's own 1.12 row had asked for "three lines, one per press, each with a small
mark on the tree", and the table had replaced it; this revision is closer to the plan than the
table was.

| slide | picture | the one sentence |
|---|---|---|
| 1.12a The selected error is copied into every earlier state | `offline-pictures` `chain` (new, drawn, 3 presses): four states of one logged episode, the max's fan at the last one as on the backup tree; +ε at the argmax, then +γε, +γ²ε, +γ³ε under the earlier values with red arrows, and the line "Lecture 5 stopped at the first arrow" | In Lecture 5 the error was selected once and the loss paid once; here it is selected once and copied, discounted but uncorrected, into every earlier value. |
| 1.12b The new policy reaches states the operator never visited | `log-pictures` `states` (new, computed, 2 presses): three strips over one state axis, the 240 logged states, the naive greedy policy's 288 rollout states (all between −4.6 and −1.4: the heater has no wall), and the best gain's rollout from the same starts (its starts below −0.5 off the log) | In Lecture 5 the model was asked at one design; here along the new policy's whole path, and the path leaves the log. |
| 1.12c There is more to gain than the best logged run | `offline-pictures` `gain` (new, drawn, 1 press): Lecture 5's dots with the best design ringed and a short step past it; the stitching diamond with the joined route at cost 4 | With one decision there is nothing to join; with a sequence the backup that copied the error is the backup that joins two runs. |
| 1.12d the table | unchanged; its keypoint's last line now says "the three rows"; its note states what each row means for the repairs | Offline design optimisation is this lecture's problem with a horizon of one. |

The point the three slides add, which the table could not carry: compounding and stitching are
one mechanism, the target copying the next state's value back. A measured value copied is
stitching; the fit's peak at an untried action copied is the error. So the copy cannot be
removed without losing the gain, and every method of Q2 and Q3 is a way of letting the measured
values through and stopping the invented ones. That sentence is in 1.12c's note and the table's.

Measured after the change: the Chrome walk over every press of all 85 slides is clean (no
overflow, overlap, slide past the footer or console error; the IQL three-losses slide reports a
pre-existing "shrunk" div of 5 px that is not from this change); `_wrap.mjs` 0 / 0; the four
slides read 64, 64, 84 and 99 visible words. The numbers behind the `states` picture were
checked in node (`_w12e_states.mjs`): logged x from −0.509 to 1.159, the naive policy's rollout
states in −4.6 … −1.4 with true return −191.3, the best gain's rollout mostly inside the band.
The engine's press order is unchanged: the reveal (the keypoint) opens before the widget's
steps, as on every widget slide of the chapter. The patch scripts that made the change were
deleted; `_w12e_shots.mjs` (the four-slide walk) and `_w12e_states.mjs` remain at the root.

## Revision — the budget problem proved, and the tilt marked as a formula (2026-12-02)

The professor asked what slides 29 and 30 (the tilted policy; weighted cloning) add to each
other, since both carry e^{A/λ}, and then asked for three things: the proof that the tilted
policy answers the budget problem of slide 28, on the slides; one line on each of the two
slides saying that the tilt is the form of the answer and not a program; and an opinion on
telling slide 30 as "the computation of 29 from samples alone".

- New slide 2.6a "The answer to the budget problem, in four lines": the priced objective
  L(π) = E_π[A] − λ KL(π‖π_β), rewritten one line per press into λ log Z − λ KL(π‖π*), and the
  keypoint that a KL is never negative, so π* is the best policy. It is Lecture 6's proof with
  p = π_β, f̂ = A, β = 1/λ; AWR Eqs. 5–8; the 2023 deck p. 37. 165 visible words in the
  derivation convention.
- Slide 2.6 (the tilt widget) keeps its formula and widget; its keypoint's second line is now
  "This is the form of the answer, not a program: we hold neither π_β nor Z(s), only the rows
  they produced", and its note names that as the bridge.
- Slide 2.7 is retitled "A formula is not a program — fit a network to the tilted policy from
  the log alone", and its lede says π* needs three things the log does not hold (its density,
  the operator's density, Z) and that each press removes one.

Q2 is now 19 slides, the deck 81 (86 with dividers). Walk of slides 28–31 over every press:
nothing past the footer, no overlap, no console error; `_wrap.mjs` 0 / 0. The tilt and the
cloning slides report a 4–9 px fill scroll overflow at press 0 only, before their keypoint
opens; the committed version measures the same, so it is the pinned keypoint's reserved space,
not this change. Lesson for the patch scripts: a replacement string passed to JavaScript's
`String.replace` turns `$$` into `$`, which silently un-delimits a maths block; use a function
replacement or check the build's slide for a raw `\begin{aligned}`.

## Revision — weighted cloning derived with the importance weight written out (2026-12-02)

The professor found the four-line derivation of weighted cloning hard to follow: the step from an
average under π* to an average under π_β was one line, and π* itself was not on the slide. The
slide is now two, each opening with π* = π_β e^{A/λ}/Z written at the top.

- 2.7a "A formula is not a program — fitting a network needs only draws from π*": the
  projection, the KL written out as an average under π*, and the min turned into a max once
  log π* is dropped. Keypoint: maximum likelihood needs draws from π* and never its density,
  but π* cannot be drawn from either, only the log.
- 2.7b "Draws from the log stand in for draws from π* — the importance weight": for any f,
  E_{π*}[f] = ∫ π_β (π*/π_β) f = E_{π_β}[w f]; then w = π*/π_β = e^{A/λ}/Z with π_β cancelled;
  then the last slide's line with f = log π_θ; then the rows of D as the operator's draws and Z
  dropped.

Q2 is 20 slides, the deck 82 (87 with dividers). Both slides walked over every press: nothing
past the footer, no overlap, no console error, `_wrap.mjs` 0 / 0; the same pre-final-press
fill overflow of a few pixels as every derivation slide with a pinned keypoint. One title and
two glosses were shortened after the first build (the title wrapped and stranded a word; the
glosses ran past the panel's right edge).

## Revision — TD3+BC's objective built from TD3 and cloning (2026-12-02)

The professor asked for the intuition and the derivation behind TD3+BC's actor objective. A
derivation slide now stands before the paper card, "TD3's term plus cloning's term — the actor
stops where the slope meets the pull", one line per press: TD3's actor objective (Lecture 10,
climb the critic's slope at the actor's action); cloning of a deterministic actor as Lecture 2's
maximum likelihood with a fixed variance, which is least squares to the logged action; the budget
problem of Q2 with the squared distance in place of the KL; the Lagrangian, divided by μ and by
the critic's mean size, so that ω = 1/μ is a unit-free exchange rate; and at one state the
derivative, the weighted slope against the pull 2(u − a), zero where the actor stops. Keypoint:
ω → 0 copies the operator, ω → ∞ is TD3 and Q1's failure, and between them the actor leaves the
logged action by the step the critic's slope pays for. The card follows and now reads as the
conclusion; the slope-against-pull picture draws the last line.

Q2 is 21 slides, the deck 83 (88 with dividers). Walked over every press: nothing past the
footer, no overlap, no console error, `_wrap.mjs` 0 / 0. The first build's title wrapped to two
lines and its glosses ran past the panel; both were shortened.

## Revision — Session 2's results derived, one line per press (2026-12-05)

The professor asked whether the second half met the rule Q2 had just been brought to (no result
stated without its derivation, one line per press), and on the review's answer: fix them all.
Four places stated a result without the step that produces it; each now has it in the body.

- **Expectile.** New slide before the picture, "The expectile of two logged values — where the
  two weighted misses balance": the loss for two equally frequent values, the zero-slope
  condition, the balance, m = (1−τ)q_low + τq_high, and the two ends (τ = ½ the mean, τ → 1 the
  best logged value). The picture slide now carries only that answer as its formula. IQL's
  notation row calls L_2^τ "the expectile's loss" (it used to point at a slide that never printed
  it).
- **CQL.** New slide after the box, "One backup solved at one state — each value moves with π
  over π_β": a table critic with the target held fixed, the per-action stationarity condition,
  Q̂ = y − α(π/π_β − 1), and the log's average left unchanged, which is "hold it up on the log"
  as a formula. The guarantee slide now proves its bound: averaged over the policy the penalty is
  αD(s) with D(s) = Σ_a π_β(π/π_β − 1)² ≥ 0 (χ², the paper's D_CQL); at the fixed point V̂ obeys
  Bellman's equation for π with reward r − αD, so V̂ = V^π − α E_π[Σγ^t D(s_t)] ≤ V^π. Exact
  backups; the paper's sampling-error term is in the note. Checked on a random 4-state, 3-action
  MDP in numpy: the bound holds, the closed form matches to 1e−15, and seven entries of Q̂ sit
  above their targets (not pointwise, as the keypoint says).
- **Importance sampling.** The estimator is now derived: V(π) = E_{a∼π}[r] = E_{a∼π_β}[(π/π_β)r]
  (Q2's identity with f = r, where π_β does not cancel) ≈ the average over the log. The
  reweighting figure is at scale 0.8 so the slide fits.
- **Horizon.** New slide after the ope-variance picture, "The weight's average stays one, and its
  square grows exponentially": W = Πρ_t, E[W] = 1, E[W²] = (1 + D)^H with the same D as CQL's
  guarantee. The widget's 1.64^H and its values at H = 1, 10, 24 are in the note.

Ch 12 is 91 slides with dividers after this revision (three new slides). Walk clean, wrap 0 / 0,
console errors 0. `tests/paper-selection.mjs`: the Ch 12 line named "Fit a network to the tilted
policy", a heading the Q2 rework renamed; it now names "Algorithm — advantage-weighted". The test
still stops earlier, on Ch 8 ("What comes after DQN"), which is the Ch 8 session's.

## Revision — the MOPO slide named as model-based offline RL (2026-12-07)

The professor asked whether MOPO belongs in Ch 11, since it is model-based. It stays in Ch 12:
everything but the penalty is Lecture 11's recipe (ensemble, short branched rollouts, SAC), and
the one thing it adds answers the offline problem; Ch 11's closing already hands σ_m to Lecture 12
as a penalty; Q3's chain (one pull, CQL's hand-set weight, the ensemble's minimum, the same rule on
the model, then never ask) needs it; CS285 and CMU 10-403 teach it in their offline lectures. The
old title, "The same rule on Lecture 11's model — MOPO", read as a return to Lecture 11, so the
slide is now "Model-based offline RL — lower the reward where Lecture 11's model is unsure".

## Revision — why evaluate the operator (2026-12-07)

The professor asked, on the slides before IQL: the logged next action gives the critic of the
operator, which may be a poor policy, so why is it a good strategy? Slide "Use the logged next
action" ended on "it does not improve on them" and left that question open. Its keypoint now
answers it: one improvement step on that value already beats the operator (Lecture 7's policy
improvement; Q2's weighted cloning on the heater, gain 0.43, earns −0.91 against −1.58 and −0.93),
and an expectile in place of the average turns the critic into the value of the best logged
actions (V at x = 1 from −2.26 at τ = 0.5 to −1.64 at τ = 0.99; day shift −1.72, optimum −1.59).
The note gives both with their numbers and the limit (no action the log never took).

## Revision — Q4 narrowed to evaluation, practice moved to the close (2026-12-07)

The professor could not tell what Q4 was about. It mixed three topics: off-policy evaluation, what
deployed systems did, and what to do once interaction is allowed (Cal-QL, "Which method first").
The title "how would you know" did not say what was to be known.

- Q4 is now "evaluate the policy from the log" (qstrip: "Evaluate it from the log?"), the same verb
  form as Q2 and Q3. It keeps seven slides and its check: the learned value is not evidence,
  importance sampling, the weights multiply, the weight's two moments, no support, the sepsis
  re-examination, three estimators.
- The Closing opens with the practice slides: deployed systems, the data centre, offline to online;
  then the methods side by side, then "Which method first", then the rest as before. Its divider:
  a log cannot prove a policy, so practice tests it on the real system in stages.
- The learning-route lede ends "and evaluate the result from the log"; two notes name Q4 and the
  close separately. Slide count unchanged (91), walk clean, wrap 0/0.

## Revision — CQL's fixed point and its bound taught on two actions (2026-12-07)

The professor could not tell what the two derivation slides after the CQL box were for: a
notation row of four symbols, three substitutions, an identity nobody asked for, two Bellman
steps. Each slide had a one-line message that the maths hid. Both now open with a picture and keep
the derivation shorter.

- **New widget mode `offline-pictures` `pushpull`.** One state, two actions, the operator 50:50
  and the new policy 80:20 (left panel, a pair of bars per action, π_β green, π blue); the
  critic's value of each action (right panel, the target as a dashed level). Step 1 the ratios
  1.6 and 0.4 in red and the moves −0.6α and +0.6α as red arrows to the solid Q̂ levels; step 2
  in green the log's average 0.5(−0.6α) + 0.5(+0.6α) = 0. `variant: "value"` opens with all of
  that and adds in blue the policy's average 0.8(−0.6α) + 0.2(+0.6α) = −0.36α. 780 × 250, drawn
  at scale 1.2 on both slides.
- **Four slides for two.** "One state, two actions — each value moves with π over π_β" (the
  picture, keypoint: pushed below the target where π acts more often, lifted where less, the
  log's average untouched); "The same in symbols — one backup solved at one state" (the loss at
  one s, the derivative of one entry, Q̂ = y − α(π/π_β − 1) glossed with the picture's numbers,
  the log's average; the notation row is gone, the keypoint names the three symbols and the ratio
  as Q2's importance weight); "What CQL guarantees — the policy's value is not overstated" (the
  picture's value variant, keypoint: averaged the policy's way the lift never makes up for the
  push); "Why the promise stays below the truth — a tax on every step" (three lines: V̂ = Σπy −
  αD with D ≥ 0 glossed "0.36 in the picture", Bellman with reward r − αD, the discounted sum ≤
  V^π). The χ² identity is a gloss and the note, not a press.
- Numbers of the picture: ratios 1.6 and 0.4, moves ∓0.6α, log's average 0, policy's average
  −0.36α, and D(s) = 0.8·0.6 − 0.2·0.6 = 0.5·0.36 + 0.5·0.36 = 0.36, so the one-state picture
  and the bound's D agree.

Ch 12 is 93 slides after this revision. Walk clean (the two picture slides show the pinned-keypoint
fill overflow of 6–7 px before their last press, nothing past the footer, as the other picture
slides do), wrap 0 / 0, console errors 0. `md/_SCHEMA.md` lists the mode.

## Revision — importance sampling drawn as three counted rows (2026-12-07)

The professor could not read the `reweight` picture: its second row drew the ten logged shifts
with widths proportional to their weights (A shrunk to 0.125, B stretched to 4.5), a metaphor
nobody reads. Redrawn as three rows of ten boxes, each with its arithmetic at the right.

- Row 1, green: the log, eight A (outcome 1) and two B (outcome 3), average (8·1 + 2·3)/10 = 1.4.
- Row 2, blue: the ten shifts the new policy would have produced, one A and nine B, value
  (1·1 + 9·3)/10 = 2.8, "wanted, and cannot be run to find out".
- Row 3: the log's own ten boxes again, a blue weight over each (×0.125 on A, ×4.5 on B),
  (8·0.125·1 + 2·4.5·3)/10 = 2.8, "the same number, from the log alone".

The keypoint says what the rows are: the second row is the number we want and it cannot be
measured; the third reaches it from the log alone, the same rewards each counted new probability
over old. The caption is gone (the rows carry their own labels) and the figure is at scale 0.92.
Slide walk clean, console errors 0. 780 × 262.

## Revision — the horizon taught by a count, not by (1 + D)^H (2026-12-07)

The professor asked whether the slide "The weight's average stays one, and its square grows
exponentially" needed its formulas. It did not: its one message, a product of ratios lets a few
episodes decide the estimate, is already in the `ope-variance` picture, and the derivation brought
in D, independence and CQL's sum to say it. The slide is deleted (this supersedes the "Horizon"
item of the 2026-12-05 revision). The picture slide's keypoint now carries a count: a coin-flip
operator and a deterministic new policy, one logged episode in 2^H follows it all the way, with
weight 2^H, every other zero. The (1 + D)^H statement and its numbers (1.64^H) moved to that
slide's note for a student who asks. Same rule as the curse-of-dimensionality demo: a literal count
over a derived statistic.

## Revision — importance sampling and the horizon, made legible (2026-12-07)

The professor could not tell what the importance-sampling slide and the horizon slide were for;
the horizon slide was "only a picture". Two causes. The engine walks a widget's steps after the
slide's reveals, so the importance-sampling keypoint ("the second row … the third row") appeared
before the picture's second and third rows, and the slide also stepped a formula before the
picture. The horizon slide's claim, a few episodes carry everything, had no episodes in its
picture: an error curve on a log axis, with the problem it measures only in the note.

- Engine: an opt-in slide attribute `{widget: first}` (build.mjs writes `data-wfirst`; deck.js
  `showStep` walks the widget's steps before the reveals). No existing slide changes; documented in
  `md/_SCHEMA.md`. Used on the three Q4 picture slides (reweight, episodes, support).
- Importance sampling is two slides: the ten-shift picture alone (log, new policy, log recounted),
  keypoint after the third row; then the formula, each line labelled with the picture's row it
  generalises, keypoint on what it needs (π_β known, the new actions present in the log).
- The horizon slide is a new `ope-variance` mode `episodes`: 200 logged episodes as strips, one
  cell per step, blue where the operator's coin matched a deterministic new policy; presses
  H = 1, 4, 10; seed 27 gives 102, 12, 0 matches, estimates 1.02, 3.84, 0 against 1, 4, 10. The
  error curve (default view) is no longer mounted; its numbers and the (1 + D)^H statement are in
  the note. Ch 12 is 93 slides.

## Revision — the expectile picture carried into IQL's losses (2026-12-07)

The professor liked the expectile picture and could not see how it became the IQL card: the
three losses arrived as pseudocode. Two slides now sit between the picture and the card, each
one piece of the picture renamed.

- "The picture in IQL's symbols — the bars are the critic, the level is V(s)": the `expectile`
  widget with `names: "iql"` (the bars "Q(s,a₁) = 2", "Q(s,a₂) = 6" under "the critic at the two
  actions the log holds at s", the level "V(s), the τ-expectile" on the left where it clears the
  tall bar, the loss's axis "Q(s,a) − V(s)"), opened at τ = 0.8, with L_V above it glossed "the
  picture's loss, added over every logged pair".
- "The target reads the level at the next state — no action there at all": the `backup-tree`
  `insample` mode from step 2, the cone V(s′) and the target y = r + γV(s′), which the mode had
  always held for this slide (the schema's "3.15") and nothing mounted. The keypoint carries the
  SARSA-on-the-log / Q-learning-over-logged-actions reading that the card used to.
- The card's glosses now name the pieces (the level, the target, the actions above the level)
  and its keypoint says "three losses, one per piece of the picture".

Engine lessons: a title with inline maths is 4 px taller than a plain one, and a keypoint line
with \tfrac12 is 4 px taller than one with 0.5; on a backup-tree slide (figure 324 px tall) either
tips the fill past its box. Both were removed. Ch 12 is 95 slides. Walk clean, wrap 0 / 0.

## Revision — the two-action CQL picture removed (2026-12-07)

The professor found the `pushpull` picture (one state, two actions, 0.5:0.5 against 0.8:0.2, moves
−0.6α and +0.6α) more confusing than the formula, and asked for the example to go. Both slides that
mounted it are deleted: "One state, two actions — each value moves with π over π_β" and the
picture version of "What CQL guarantees". The symbols slide takes back its title "One backup solved
at one state — each value moves with π over π_β" and the picture's keypoint (pushed below the
target where the policy acts more, lifted where less, nothing moves on the log's average); its
third label reads π > π_β: below y, π < π_β: above y. The derivation slide takes back "What CQL
guarantees — the policy's value is not overstated", with no reference to the picture. The two-line
example, the two limits (an unseen action sinks without bound; a table, not features) and "a critic
that understates can be compared safely" moved to the notes. The `pushpull` mode stays in
`offline-pictures.js`, unmounted.

## Revision — the sentence contract, every visible sentence (2026-12-08)

The whole-course pass, Part F, Stage 3 (`whole-course-pass.md` F2, F7 decision 4): sentences only,
nothing structural. Every visible string was read and about 180 lines were rewritten by hand under
S1–S8: the 28 prose semicolons became two sentences or one clause (two remain, between two
assignments inside an algorithm line); the six sentences over 25 words were cut; fronted clauses
went from 10% to 3% of non-cell sentences ("Here it is asked…", "With a sequence, …", "So the
objective…" now open on their subject); the rhetorical "Can the backup be written…?" became a
statement; verbless captions ("Left: the value…", "The slice: …", "One logged episode, and…") got
a subject and a verb; figurative words left the visible text ("climbs", "sinks", "lands",
"unlearns", "the price is", "the whole story") and the four "… is the dial" titles now state what
the setting does. Paper cells are sentences without semicolons; footers with two remarks became
two footer lines. Three asides moved to notes (the shift's near-determinism, "the first term is
Lecture 8's fit", the improvement step of the SARSA-on-the-log slide), plus Lecture 4's sign turn
on the pessimism slide. Measured with `_s3flag.mjs` (non-cell sentences; `_sentences.mjs` loses
track of `$$` blocks that close on a line of their own and undercounts): semicolons 28 → 2,
over 25 words 6 → 0, dashes 0, colloquial 1 → 0, fronted 10% → 3%, mean 14.8 → 14.7 words.
Wrap 0 / 0 after seven paper cells, one title and the closing line were shortened. Walk: 93
slides, 0 console errors, the same three flags as the committed deck (two wide formulas, slides
32 and 37, and the expectile derivation's frag box, slide 61; all in untouched maths). Density
by `_density.mjs` 99 mean before and after, slides over 110 visible words 26 → 27.
