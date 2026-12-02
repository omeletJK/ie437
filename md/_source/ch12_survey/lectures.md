# How offline reinforcement learning is taught: a survey of courses, tutorials and surveys

Compiled 2026-12-02. Every source below was opened in this session unless it is marked **NOT OPENED** or **UNVERIFIED**.
Slide titles in quotation marks are copied from the slide text (PDF text extraction; a few were also viewed as page images).
Time shares are estimated from slide counts, not from the recordings; no video was watched.

Reading conventions:
- "full" = derivation or algorithm box on the slides; "one equation" = objective shown without derivation; "name" = mentioned only.
- pi_beta = behaviour policy, D = dataset, OOD = out-of-distribution.

---

## 0. Access log (what could and could not be opened)

| Source | Status |
|---|---|
| UC Berkeley CS 185/285, current page + lec-17, lec-18 PDFs + HW5 PDF | opened, read in full |
| UC Berkeley CS285 Fall 2023 lec-15, lec-16 + HW5 | opened, read |
| UC Berkeley CS285 Fall 2020 lec-15 (Aviral Kumar) | opened, read |
| CS285 Fall 2021 / Fall 2022 slide PDFs | 404 at the guessed paths; only the index pages were seen through search snippets |
| NeurIPS 2020 tutorial slides (Levine and Kumar), 80 slides | opened, read |
| Levine, Kumar, Tucker, Fu (2020) arXiv:2005.01643v3 | opened, table of contents extracted |
| Stanford CS224R Spring 2026, Spring 2025, Spring 2023 offline RL decks + HW3 (2023, 2025) | opened, read |
| Stanford CS234 Winter 2026 (lectures 7 to 11), Spring 2024 lecture 10, Winter 2022 lecture 13 | opened, read |
| CMU 10-403 Spring 2026 (undergraduate) offline RL deck and model-based offline deck | opened, read |
| CMU 10-703 Fall 2026 lecture 12 (Max Simchowitz) | opened, read |
| CMU 10-703 Fall 2025 lectures 15 and 16 (Aviral Kumar, Katerina Fragkiadaki) | **NOT OPENED**: the Google Drive links require sign-in. Only the schedule row and reading list were read |
| MIT 6.8200 Spring 2024 "Offline_RL.pdf" | opened, read |
| Waterloo CS885 Winter 2025 lecture 7 | opened, read |
| Cornell CS 4756 Fall 2024 lecture 19 | opened, read |
| UW-Madison CS839 Fall 2025 lecture 24 | opened, read (lecture 25 not found) |
| DeepMind x UCL RL series 2021 | official page redirected to a generic site; lecture list seen only in search snippets |
| EPFL EE-568 2025 | topic listing only, partially read |
| ETH, Oxford, Toronto, KAIST, SNU | no dedicated offline RL lecture page found in the searches run; **nothing verified** |
| Prudencio, Maximo, Colombini (2023) arXiv:2203.01387v3 | opened, taxonomy section read |
| Chen et al. (2024) arXiv:2402.13777; Park et al. (2024) arXiv:2406.09329; Park et al. (2025) arXiv:2506.04168 | abstract pages opened |
| Seohong Park, "Q-learning is not yet scalable" (blog, June 2025) | opened |
| Sergey Levine blog posts on offline RL | none opened; nothing reported from them |

---

## 1. UC Berkeley CS 185/285 Deep RL (Sergey Levine)

### 1a. Most recent offering: Spring 2026 slides, on the page now labelled for Spring 2027

1. **URLs.**
   - https://rail.eecs.berkeley.edu/deeprlcourse/ (staff address reads `sp2027`; the page links "Recordings of lectures from Spring 2026", playlist https://www.youtube.com/playlist?list=PLKq1TCpsv3Y4)
   - https://rail.eecs.berkeley.edu/deeprlcourse/static/slides/lec-17.pdf (25 slides, PDF created 2025-12-30)
   - https://rail.eecs.berkeley.edu/deeprlcourse/static/slides/lec-18.pdf (35 slides, PDF created 2025-12-30)
   - https://rail.eecs.berkeley.edu/deeprlcourse/static/homeworks/hw5.pdf (header: "Spring 2026 Assignment 5: Offline RL")
   - Lecturer: Sergey Levine. Course is now numbered "CS 185/285".
   - Position in the course: Lecture 17 "Offline RL Part 1", Lecture 18 "Offline RL Part 2", directly after "Model-Based RL Part 1/2" (15, 16) and before "Exploration" (19).

2. **Ordered topics.**

   Lecture 17, "Offline Reinforcement Learning"
   | Part | Slides | Share | Slide titles |
   |---|---|---|---|
   | "Part 1: What is offline reinforcement learning?" | 2-8 | ~30% | "Offline reinforcement learning"; (AlphaGo Move 37 against image generation); "So where does that leave us?"; "The big picture"; "How is this even possible?"; "What do we expect offline RL methods to do?" |
   | "Part 2: Distributional shift" | 9-18 | ~40% | "The basic challenge with offline RL"; "An example"; "Revisiting distributional shift"; "More precisely..."; "Where does it appear for each off-policy RL method?" (three slides: Q-learning, model-based, off-policy policy gradient); "An example with soft actor-critic"; "Issues with generalization are not corrected" |
   | "Part 3: Policy constraints" | 19-25 | ~30% | "Some principles for offline RL"; "Policy constraints"; "Why does a policy constraint fix the problem?"; "What kind of constraint do we use?" (two slides, forward against reverse KL); "What is the 'ideal' constraint?" |

   Lecture 18, "Offline RL Algorithms"
   | Part | Slides | Share | Slide titles |
   |---|---|---|---|
   | recap | 2 | 3% | "Some principles for offline RL" |
   | "Part 1: Policy constraints continued" | 3-10 | ~23% | "Policy constraints review"; "Explicit policy constraint methods" (two slides); "Example: BRAC-like algorithm"; "Example: AC+BC-like algorithm"; "Implicit policy constraint methods"; "Example: AWAC-like algorithm" |
   | "Part 2: Implicit Q-learning" | 11-15 | ~14% | "Can we avoid all OOD actions in the Q update?"; "Implicit Q-learning (IQL)" (three slides) |
   | "Intermission" | 16 | | |
   | "Part 3: Conservative Q-learning" | 17-21 | ~14% | "Conservative Q-learning (CQL)" (four slides) |
   | "Part 4: Offline-to-online RL" | 22-31 | ~29% | "The big picture"; "What's the problem?"; "The quest for the one ultimate algorithm"; "An embarrassingly effective method"; "An unlikely hero?"; "Aside"; "IDQL: simple offline-to-online RL with diffusion"; "FQL: actor that stays 'close' to diffusion model"; "Diffusion steering" |
   | "Part 5: Model-based offline RL" | 32-35 | ~11% | "How does model-based RL work?"; "MOPO: Model-Based Offline Policy Optimization"; "COMBO: Conservative Model-Based RL" |

3. **How the core difficulty is motivated (figures, redrawable).**
   - *The loop with one arrow crossed out* ("The basic challenge with offline RL"). The usual three-box RL loop: orange box "generate samples (i.e. run the policy)", green box "fit a model to estimate return", blue box "improve the policy". The orange box carries a large red cross. Labels: "fits 'model' to pi_beta" above the green box, "uses 'model' to train pi_theta" under the blue box. Right column: the model "is valid under s,a ~ pi_beta" and "not valid under s,a ~ pi_theta"; "model could be Q-function", "model could be dynamics". This single picture frames both model-free and model-based offline RL as the same failure.
   - *The car* ("An example", "Fundamental problem: counterfactual queries"). Two lanes drawn as parallel lines with a dashed centre line. Left panel "Training data": car and a straight arrow. Right panel "What the policy wants to do": the arrow turns 90 degrees and leaves the road. Caption "Is this good? Bad? How do we know if we didn't see it in the data?"
   - *The 1-D regression curve* ("More precisely..."). Axes x, y. A smooth green true function and a blue fitted curve that tracks it but has small wiggles and one overshooting peak. Text: "what if we pick x* <- arg max_x f_theta(x)?" Beside it the panda + adversarial noise = "gibbon" image. The same curve returns in lecture 18 with a red arrow and red circle on the spike under "pessimism (e.g., CQL)". **This is exactly the failure mode of naive offline model-based optimisation**, although the slide does not say so.
   - *Where the shift enters the equations.* Critic objective with `E_{s,a ~ pi_beta}` circled in red, target `E_{a' ~ pi_theta}` circled in red; "worse: theta <- arg max E_{a~pi_theta}[Q]".
   - *The HalfCheetah plot* ("An example with soft actor-critic"). Two small panels. Left "HalfCheetah-v2: AverageReturn" against TrainSteps (0 to 1.0K), four curves n=1000, 10000, 100000, 1000000, all between about -750 and 0; captioned "how well it does". Right "HalfCheetah-v2: log(Q)", y from 0 to 30, the n=1000 curve climbing to about 20, n=100000 to about 15, n=1000000 flat near 7; captioned "how well it thinks it does (Q-values)". Arrows label "amount of data" and "log scale (massive overestimation)". The Fall 2020 deck attributes this figure to Kumar, Fu, Tucker, Levine (BEAR, NeurIPS 2019).
   - *Online against offline dots* ("Issues with generalization are not corrected"). Axes a (horizontal), R (vertical). Online panel: a bump-shaped curve with five green dots, a gold star at an erroneous peak, and a new dot sampled under the star that pulls the fitted curve down. Offline panel: same curve and star, but only four dots and no correction.
   - *Stitching* ("How is this even possible?", "What do we expect offline RL methods to do?"). (i) Two boxes with nodes A, B, C: data has A->B and B->C (blue elbow arrows); the learned behaviour A->C (green arrow). Called "'Macro-scale' stitching". (ii) "'Micro-scale' stitching": several wavy black trajectories between a green start dot and an orange goal dot, with a straight blue arrow through them. (iii) A maze image before and after with a red route. (iv) Black scribble trajectories labelled D with a red pi_theta path picking a direct route.
   - *Why a constraint helps* ("Why does a policy constraint fix the problem?"). Axis a. Blue bell pi_beta; narrower green bell pi inside it labelled "best policy w/ constraint"; orange Q curve passing through orange data dots inside the bell ("reliable values") and rising without data to the right ("unreliable OOD values").
   - *Forward and reverse KL*. Bimodal grey pi_beta; a wide single Gaussian covering both modes ("mode covering") against a narrow Gaussian on one mode ("mode seeking"); then a third panel with a narrow spike between the modes labelled "in support".

4. **Algorithms, order and depth.**
   | Order | Method | Depth |
   |---|---|---|
   | 1 | Policy constraint as a KL bound; forward vs reverse KL; support constraint | concept + pictures; no derivation |
   | 2 | Explicit constraint in the actor (Lagrange multiplier), "[method]+BC (e.g., DDPG+BC, TD3+BC, SAC+BC, etc.)" | one equation + algorithm box ("AC+BC-like") |
   | 3 | Constraint through the reward (BRAC, Wu, Tucker, Nachum 2019) | one equation + algorithm box |
   | 4 | Implicit constraint: AWR / AWAC | one equation ("straightforward to show via duality" stated, not derived) + algorithm box |
   | 5 | IQL | full: expectile loss, the two-trajectory example with Q = -10 and +10 so that V moves from 0 to 9.7, histogram of P(Q) with "mean" and "upper quantile" lines, five-line algorithm |
   | 6 | CQL | full objective in three builds (push down, then push up, then entropy regulariser R(mu) giving log-sum-exp); the lower-bound statements are asserted, not proved |
   | 7 | Offline-to-online: the CQL dip; RLPD-style half/half sampling (Ball, Smith, Kostrikov, Levine); IDQL; FQL; diffusion steering | picture + recipe; one slide each |
   | 8 | MOPO, COMBO (MOReL as "see also") | one equation each |

5. **Coverage of the listed topics.**
   | Topic | Covered? |
   |---|---|
   | Off-policy evaluation | No (importance sampling survives only as one slide showing the exploding ratio) |
   | Model-based offline RL | Yes, 4 slides at the end |
   | Sequence models (Decision Transformer) | Not in these two lectures (Trajectory Transformer was removed) |
   | Diffusion / flow policies | Yes, inside offline-to-online (IDQL, FQL, diffusion steering) |
   | Offline-to-online fine-tuning | Yes, the largest block of lecture 18 |
   | Workflow / hyperparameter selection | Not in the slides; it lives in the homework (tuning alpha) |

6. **Homework.** "Assignment 5: Offline RL" (Spring 2026): implement three algorithms, SAC+BC, IQL and FQL (flow policies), on OGBench tasks (cube-single, antsoccer-arena, antmaze-medium). Each part asks for tuning one coefficient and for "Training curves with different values of alpha (of your choice, at least 3 different values)". The handout also gives sanity ranges for Q values. Runs of up to about 6 hours each.

7. **Newest content (2023 or later).** RLPD (2023), IDQL (2023), FQL (Park, Li, Levine 2025), "Steering Your Diffusion Policy with Latent Space RL" (Wagenmaker et al. 2025), DPPO (Ren et al.), OGBench (2025) in the homework.

### 1b. Fall 2023 (the long-standing two-lecture version)

1. **URLs.** https://rail.eecs.berkeley.edu/deeprlcourse-fa23/ ; `.../deeprlcourse-fa23/static/slides/lec-15.pdf` (32 slides) and `lec-16.pdf` (28 slides); `.../static/homeworks/hw5.pdf`. Lecturer: Sergey Levine. Lectures 15 and 16, placed after Exploration.
2. **Topics.** Lecture 15: motivation ("The generalization gap", "What makes modern machine learning work?", "Can we develop data-driven RL methods?", "What does offline RL mean?", "Types of offline RL problems", "How is this even possible?", "What do we expect offline RL methods to do?", "A vivid example", "Why should we care?", "Does it work?" twice) ~35%; "Why is offline RL hard?" through "Issues with generalization are not corrected" ~15%; "Batch RL via Importance Sampling" (off-policy policy gradient, "The doubly robust estimator", "Marginalized importance sampling") ~22%; "Batch RL via Linear Fitted Value Functions" (LSTD, LSPI) ~25%. Lecture 16: recap; policy constraints (explicit, implicit) ~18%; IQL ~7%; CQL ~18%; "Model-Based Offline RL" (MOPO, "MOPO: Theoretical Analysis", COMBO, "Trajectory Transformer") ~21%; "Summary, Applications, Open Questions" ~25%.
3. **Motivation.** Same HalfCheetah plot, same car, same 1-D curve. Additional: "A vivid example" (COG, robot opening a drawer blocked by an object) and "Does it work?" with the QT-Opt table (offline 580k grasps, 87% success).
4. **Algorithms.** Importance-sampled policy gradient (derivation), doubly robust (bandit case), marginalised IS (one equation), LSTD/LSPI (derivation), policy constraints, AWR/AWAC, IQL, CQL, MOPO, COMBO, Trajectory Transformer.
5. **Coverage.** OPE: yes, as importance sampling and doubly robust. Model-based: yes. Sequence models: Trajectory Transformer slide here plus a separate Lecture 21 "RL with Sequence Models". Diffusion: no. Offline-to-online: only in the summary slide and homework. Workflow: the slide "Which offline RL algorithm do I use?" with three cases (train offline only: CQL "just one hyperparameter" or IQL; offline then fine-tune: AWAC or IQL; good model available: COMBO or Trajectory Transformer).
6. **Homework.** "HW5: Exploration and Offline Reinforcement Learning": analysis section on reward bonuses as a Lagrangian for the policy constraint; code for RND exploration to *generate* the dataset, then CQL, AWAC and IQL, "Data ablations", and "Online Fine-Tuning".

### 1c. Fall 2020 (Aviral Kumar, guest lecture, single session)

1. **URL.** https://rail.eecs.berkeley.edu/deeprlcourse-fa20/static/slides/lec-15.pdf (43 slides). Lecturer: Aviral Kumar.
2. **Topics.** "Part 1: Classic Offline RL Algorithms and Challenges With Offline RL" (generic off-policy loop, LSTD/LSPI and IS in one slide each, "Modern Offline RL: A Simple Experiment", "Let's see how the Q-function is updated", "Why are erroneous backups a big deal?", "Distributional Shift in Offline RL", "Error Compounds in RL") ~25%; "Part 2: Deep RL Algorithms to Address Distribution Shift" (policy constraints, support against distribution constraints, model-based MOPO/MOReL, CQL in three slides, "CQL, Empirically") ~37%; "Part 3: Related Problems, Evaluation Protocols, Applications" (OPE, "How should we evaluate offline RL methods?", D4RL, dialogue and robot applications) ~17%.
3. **Motivation.** The BEAR HalfCheetah plot annotated "Performance doesn't improve with more data", "Learning diverges", "Policy unlearning", "Not a classical overfitting issue!".
5. **Coverage.** OPE yes (IS, marginalised IS, model-based, FQE). Model-based yes. Benchmarks (D4RL) yes.

### 1d. How CS285 changed

| | Fall 2020 | Fall 2021 to Fall 2023 | Spring 2026 |
|---|---|---|---|
| Lecturer | Aviral Kumar (one lecture) | Levine (two lectures) | Levine (two lectures) |
| Classical batch RL (IS policy gradient, doubly robust, LSTD/LSPI) | one slide each | about half of lecture 1 | **removed** |
| Opening | sample complexity, safety | "generalization gap", big datasets | Move 37 against generative AI: "Data without optimization" against "Optimization without data" |
| Organising idea | policy constraint vs lower-bounded values | policy constraint, then IQL, then CQL | **three principles**: "policy constraints", "pessimism (e.g., CQL)", "avoid OOD actions in updates (e.g., IQL)" |
| Offline-to-online | no | one summary line | **largest block** |
| Diffusion / flow | no | no | IDQL, FQL, steering |
| Sequence models | no | Trajectory Transformer | removed from these lectures |
| OPE | yes | IS only | removed |
| "Which algorithm do I use?" | table | yes | removed |
| Homework | CQL-era | RND data + CQL, AWAC, IQL + fine-tuning | SAC+BC, IQL, FQL on OGBench |

(Fall 2021 and Fall 2022 are listed as "Lecture 15: Offline Reinforcement Learning (Part 1)" and "(Part 2)" in search snippets of their index pages; their PDFs were not opened.)

---

## 2. NeurIPS 2020 tutorial and the 2020 tutorial paper

### 2a. "Offline Reinforcement Learning: From Algorithms to Practical Challenges" (Levine and Kumar, NeurIPS 2020)

1. **URLs.** https://sites.google.com/view/offlinerltutorial-neurips2020/home ; slides https://tinyurl.com/offline-rl-slides-pdf (redirects to a Google Drive file, 80 slides, downloaded and read); video https://slideslive.com/38935785 (not watched); a Colab exercise is linked (https://tinyurl.com/offline-rl-colab, not opened).
2. **Outline, copied from slide 5.**
   1. "Reinforcement learning primer"
   2. "The offline reinforcement learning problem"
   3. "Classic batch reinforcement learning algorithms": "Importance-sampled policy gradients"; "Least-squares temporal difference (LSTD)"
   4. "Modern offline reinforcement learning algorithms": "Policy constraint methods"; "Model-based offline RL"; "Value function regularization"; "Uncertainty-based methods"; "Comparisons and discussion"
   5. "Off-policy evaluation and model selection": "Problem statement"; "Direct methods and importance sampling methods"; "Doubly robust methods"
   6. "How should we evaluate offline RL methods?": "When and why does offline RL work?"; "How do we benchmark offline RL methods?"
   7. "Conclusions, discussion, and open problems"

   Shares by slide count: primer 11%, problem 15%, classic 16%, modern 25%, OPE 8%, evaluation 8%, open problems 5%.
3. **Motivation.** The HalfCheetah plot; "Why is offline reinforcement learning hard?" with the DAgger-style drift picture ("Feedback: when we use a learned model/policy/etc. to act, it changes what we see"); "Distribution shift in a nutshell" (the 1-D curve); "Sampling & function approximation error" (online against offline dots).
4. **Taxonomy (slide 60, "Summary of Offline RL Methods").** A four-row table:

   | Method type | Modifies | Modification type | Extra requirements |
   |---|---|---|---|
   | Policy constraints | Learned policy | probabilistic, support or state-marginal constraint | behaviour policy estimation (except implicit constraints) |
   | Model-based | Reward function | subtracts an uncertainty function | an uncertainty / conservatism metric |
   | Value regularization | Q-function | modified Q training objective | a regulariser |
   | Uncertainty-based | Q-function or model | subtract an uncertainty | uncertainty estimation |

   The hinge between the first and the later rows is the slide "Let's revisit the motivating example....": policy constraints "over-do" it; "Can we directly tackle the overestimation issue?"
5. **Coverage.** OPE yes (direct/FQE, per-decision IS, doubly robust, marginalised IS, "Summary of OPE and Model Selection"). Model-based yes ("Conservative Reward Functions in Offline RL": r~ = r - lambda u). Benchmarks yes (D4RL design principles). Hyperparameter tuning as an open problem ("Open Problems: Hyperparameter Tuning", citing Paine et al. 2020). Sequence models, diffusion, offline-to-online: no (2020).

### 2b. Levine, Kumar, Tucker, Fu (2020), "Offline Reinforcement Learning: Tutorial, Review, and Perspectives on Open Problems"

1. **URL.** https://arxiv.org/abs/2005.01643 (v3, 1 Nov 2020).
2. **Section structure (extracted from the PDF).**
   - 2 "Offline Reinforcement Learning Problem Statement and Overview"
   - 3 "Offline Evaluation and Reinforcement Learning via Importance Sampling" (3.1 OPE via IS; 3.2 off-policy policy gradient; 3.3 approximate off-policy policy gradients; 3.4 marginalized IS)
   - 4 "Offline Reinforcement Learning via Dynamic Programming" (4.1 linear value functions; 4.2 "Distributional Shift in Offline Reinforcement Learning via Dynamic Programming"; 4.3 "Policy Constraints for Off-Policy Evaluation and Improvement"; 4.4 "Offline Approximate Dynamic Programming with Uncertainty Estimation"; 4.5 "Conservative Q-Learning and Pessimistic Value Functions")
   - 5 "Offline Model-Based Reinforcement Learning"
   - 6 "Applications and Evaluation"; 7 "Discussion and Perspectives"
3. **Taxonomy.** By *what is estimated from data*: importance weights, value functions by dynamic programming (then split by remedy: policy constraint, uncertainty, conservatism), or a model. Each top-level section ends with "Challenges and Open Problems".
4. **Connection to offline model-based optimisation.** A text search of the paper finds bandits only as an application (recommender systems as contextual bandits); it does not develop offline MBO or design.

---

## 3. Stanford CS224R Deep RL (Chelsea Finn)

### 3a. Spring 2026 (current)

1. **URLs.** https://cs224r.stanford.edu/ ; https://cs224r.stanford.edu/slides/07_cs224r_offline_rl_2026.pdf (29 slides). One lecture, Wed 22 April 2026, listed reading: Kostrikov et al., Implicit Q-Learning. Instructor of record: Chelsea Finn (the page does not attribute individual lectures). Placed after "Off-Policy Actor Critic Methods" and "Q-learning", before "Reward Learning".
2. **Ordered topics** ("The plan for today"): "1. Why offline RL?" (3 slides); "2. Data stitching example" (1 slide); "Can we just use off-policy algorithms?" (2 slides) and "How to mitigate overestimation in offline RL?"; "3. Core method ideas: 1. Constraining policy to actions in the data" ("A simple way to leverage rewards in imitation", "Better way to do weighted imitation learning?" twice, "Advantage-weighted regression" twice, "Can we get a better advantage estimate?"); "2. Estimating better value functions without OOD queries" ("Can we do better?", "Aside: Expectile regression", "Can we do better?" with the full algorithm); "Summary". Shares: motivation 20%, failure 12%, weighted imitation 30%, IQL 15%, recap and logistics the rest.
   Stated learning goals: "the key challenges arising in offline reinforcement learning"; "two core techniques for offline RL (& why they work!)"; "how offline RL can improve over imitation learning".
3. **Motivation figures.**
   - *Stitching graph* ("Why offline RL versus imitation learning?"). Two trajectories drawn as dot-and-arrow chains that cross at one node. Teal chain s1 -> s2 -> s3 -> s4 -> s5 -> s6 ends with "r(s6) = -1". Dark-blue chain s1 -> ... -> s7 -> s8 -> s9 ends at a gold star with "r(s9) = +1". Teal s3 and blue s7 are the same point. Text: "s1 -> s3 is good behavior", "s7 -> s9 is good behavior", "Can we learn a policy that goes from s1 to s9?". Two questions put to the class: what would imitation do; what should RL do, and "Does it depend on whether you use TD or MC for value function learning?"
   - *Random Q with a support bar* ("Can we just use off-policy algorithms?"). Axes: "action a'" horizontal, "Q(s',a')" vertical. A blue wavy curve labelled "Randomly init. Q-function for state s'". A short green bracket on the axis labelled "data support" sits under a low part of the curve; the highest hump is outside it. Three bullets: Q "will be unreliable on OOD actions"; "policy will seek out actions where Q-function is over-optimistic"; after the update Q-values "will become substantially overestimated". The offending target term is circled in pink.
   - *Advantage weights at the junction.* The same graph with an inset box "Adv. weights for s3": a thick arrow towards s8 and a thin one towards s4.
   - *Expectile.* Left: l2 (symmetric parabola) against l2^tau (tilted parabola). Right: "Histogram of V(s)" with a dashed line at the mean ("l2 loss gives us this!") and one at the right edge ("V(s) for best policy in data support"; "Can we use another loss to get this?"). Next slide: curves for lambda = 0.01 ... 0.99 over a 2-D scatter.
4. **Algorithms.** Filtered BC (three-step recipe, called "a good baseline to test against") -> AWR with Monte Carlo advantages (two-step algorithm, pros and cons listed) -> AWAC (TD critic; pro and con: "Queries Q on OOD actions") -> IQL (three-line algorithm, with plus points: never queries OOD actions, policy only trained on data actions, decoupled actor and critic). The KL-constrained derivation of AWR is an "Aside" stated without proof. **CQL is absent in 2026.** Every step is introduced as the repair of the previous step's weakness.
5. **Coverage.** OPE no. Model-based no. Decision Transformer no (2026). Diffusion no (covered in the imitation lecture). Offline-to-online: one line ("offline pretraining -> online fine-tuning"). Workflow no.
6. **Homework.** Slides say "You will implement AWAC in homework 3!" and "You will implement IQL in homework 3!"; the plan slide brackets the method ideas as "Part of homework 3!". (The 2026 HW3 handout itself was not opened.)
7. **Newest content.** None after 2022 in this deck.

### 3b. Spring 2025

1. **URL.** https://cs224r.stanford.edu/spring_2025/slides/07_cs224r_offline_rl_2025.pdf (33 slides); homework https://cs224r.stanford.edu/spring_2025/material/CS224r_Homework3_updated.pdf.
2. **Plan.** "1. Why offline RL? Can we just run off-policy methods? 2. Implicit policy constraint methods 3. Conservative methods". Order: failure of off-policy -> stitching -> filtered BC -> AWR -> AWAC -> expectile -> IQL -> CQL (push down large Q, then full objective, then how to compute it) -> "An example application" (LinkedIn notifications, Prabhakar et al. 2022) -> "Which offline RL algorithm to use?".
3. **"Which offline RL algorithm to use?"** Train offline only: filtered BC ("Good first approach"), IQL, CQL ("Just one hyperparameter"); offline pre-training plus online fine-tuning: IQL; "See also: IDQL"; "Note: Still an active area of research!"
4. **Homework 3 (2025).** "implement two offline reinforcement learning algorithms: Implicit Q-Learning and Conservative Q-Learning", on a "Simple PointMass" simulator, with datasets collected by random and by RND exploration; students "Analyze differences between the quality of different offline data".

### 3c. Spring 2023 (two lectures)

1. **URLs.** https://cs224r.stanford.edu/spring_2023/slides/cs224r_offline_rl_1.pdf (25 slides) and `cs224r_offline_rl_2.pdf` (28 slides); `.../material/cs224r_hw3_2022.pdf`.
2. **Part 1.** Why offline; "Can we just use off-policy algorithms?"; "2. Data constraint methods" (support constraint "+ close to what we want - challenging to implement in practice" against KL "+ easy to implement - not necessarily what we want"; implement through the actor or through the reward; "Slide adapted from Sergey Levine"); "3. Conservative methods" (CQL); "Aside: Model-based offline RL" (COMBO in one slide); stitching last.
3. **Part 2.** Filtered BC -> AWR -> AWAC -> IQL; then "Revisiting Filtered Behavior Cloning" and "Return-conditioned policies" (upside-down RL, reward-conditioned policies, Decision Transformer, with the class questions "Can this approach do data stitching?" and "When would a sequence model be helpful?"); then **"Hyperparameter tuning for offline RL"** (two slides); "Some example applications" (LinkedIn notifications; robot data reuse with LOMPO); "Which offline RL algorithm to use?".
4. **The hyperparameter slides.** State that there is "no general, reliable way to evaluate offline", then three strategies with pros and cons: roll out in the real world; evaluate in a high-fidelity simulator or model; heuristics, with the example "Look at peak average Q-value before decline" for CQL early stopping (Kumar, Singh, Tian, Finn, Levine, CoRL 2021 workflow paper).
5. **Homework 3 (2023).** IQL and CQL in MuJoCo with random and RND datasets.

### 3d. How CS224R changed

Two lectures (2023) shrank to one (2025, 2026). The order flipped: 2023 went constraint -> CQL -> stitching -> imitation-based methods; 2025 and 2026 go stitching -> imitation-based ladder -> IQL (-> CQL in 2025 only). Dropped along the way: explicit constraints and KL-vs-support (after 2023), COMBO, return-conditioned policies, hyperparameter tuning, applications, CQL (2026). The surviving spine is a single ladder: BC -> filtered BC -> AWR -> AWAC -> IQL.

---

## 4. Stanford CS234 (Emma Brunskill)

### 4a. Spring 2024 Lecture 10: "Batch / Offline RL Policy Evaluation & Optimization"

1. **URLs.** https://web.stanford.edu/class/cs234/CS234Spr2024/modules.html ; https://web.stanford.edu/class/cs234/CS234Spr2024/slides/lecture10pre.pdf (89 pages including builds). Lecturer: Emma Brunskill. The Spring 2024 calendar lists "Offline RL 1", "Offline RL 2", "Offline RL 3"; in the posted decks these are Lecture 8 "Imitation Learning and RLHF", Lecture 9 "RLHF and Guest Lecture on DPO", and Lecture 10.
2. **"Outline for Today".** "1. Introduction and Setting 2. Offline batch policy evaluation: a. Using models b. Using model free methods c. Use importance sampling 3. Offline policy learning / optimization". Shares: setting about 25%, evaluation about 33%, optimisation about 30%, safety constraints about 8%.
3. **Motivation figures.**
   - *Patients* ("'What If?' Reasoning Given Past Data"). Row 1: "Patient group 1" -> icons (medicine bottle, stethoscope) -> "Outcome: 92". Row 2: "Patient group 2" -> (medicine, medicine) -> "Outcome: 91". Row 3: a silhouette -> "?". Question to the class: what would you need to know to treat the new patient. Next slide retitled "Data Is Censored in that Only Observe Outcomes for Decisions Made"; then "Need for Generalization" with four differently shaped silhouettes and a third outcome of 85.
   - *Overlap* ("Overlap Requirement: Data Must Support Policy Wish to Evaluate"). Horizontal axis three interventions (Antibiotics, Mechanical Ventilation, Vasopressor), vertical "Probability of intervention". Black dots and line: "Policy used to gather data"; grey dots: "Policy wish to evaluate". On the next slide the black dot for Vasopressor drops to zero: "No Overlap for Vasopressor => Can't Do Off Policy Estimation for Desired Policy". The third build says "Seen Data Distribution Shift Challenge Before. PPO. DPO. RLHF...".
   - "Why Can't We Just Use Q-Learning?": the deadly triad, followed by "Important in Practice" showing a figure credited to BCQ (Fujimoto, Meger, Precup, ICML 2019).
   - *Chain MDP* ("Illustrative Examples"; Liu, Swaminathan, Agarwal, Brunskill, NeurIPS 2020). States s0 (grey), s1, s2, ..., s9 (red, "r ~ Ber(0.5)"), and s10 (green, r = 0.8); behaviour probability mu = 0.5 along the chain. Next to it "Recent Conservative Batch Reinforcement Learning Are Insufficient": success rate against sample size (64 to 4096) where AVI, API, BCQL and CQL dip to about 0.6 to 0.75 near 1024 samples while MBS-QI stays at 1.0. Reason given: constraints based on dist(pi(a|s), pi_b(a|s)) miss a *rare state* reached by individually likely actions.
4. **Algorithms.** OPE: model-based (learn dynamics and reward, with the point that a better-fitting model need not give a better evaluation), Fitted Q Evaluation (one guarantee stated), importance sampling (full derivation with two check-your-understanding exercises, per-decision IS, variance growing with horizon), doubly robust and marginalised IS as "Extensions" (names). Optimisation: pessimism by a filtration function zeta(s,a) = 1(mu_hat(s,a) > b) (the lecturer's own MBS-QI / MBS-PI, moderately detailed), MOPO and MOReL as "Concurrent Work", CQL and BCQ only as baselines in plots; then safe / constrained offline RL (Seldonian, Science 2019) with the insulin dosing example.
5. **Coverage.** OPE: yes, the centre of gravity. Model-based: yes (evaluation, and pessimistic model-based learning by name). Sequence models, diffusion, offline-to-online: no. Workflow: not as hyperparameter selection, but as "when can I trust this" (overlap).
6. **Exercises.** In-slide "Check Your Understanding: Importance Sampling" and an optional variance exercise (behaviour probability 0.1, target probability 1, horizon H). "What You Should Know": define and apply IS for OPE; limits of model and model-free OPE; variance of IS; "Explain when and why offline RL may outperform imitation learning"; "Describe the idea of pessimism under uncertainty and why it is useful".
7. **Newest content.** The surrounding lectures on RLHF and DPO (2023). The offline deck itself stops at 2020.

### 4b. Winter 2022 Lecture 13 and Winter 2026

- Winter 2022: https://web.stanford.edu/class/archive/cs/cs234/cs234.1224/slides/lecture13_post.pdf , "Batch / Offline RL Policy Evaluation" (73 pages): same patient and overlap figures; adds "Common Tasks: Off Policy Evaluation & Optimization", "Common Assumptions", "How to Evaluate Sufficient Overlap in Real Data?"; evaluation only (the optimisation half was a separate "Lecture 15 Batch Policy Learning", link dead, not opened).
- Winter 2026 (current, https://web.stanford.edu/class/cs234/): the draft schedule lists "Offline RL, Imitation Learning" (28 Jan), "Offline RL, RLHF" (2 Feb), "Offline RL / Bandits" (9 Feb). The posted decks for lectures 7 and 8 are titled "Policy Gradients and Imitation learning" and contain imitation, max-entropy IRL, preference learning, RLHF and DPO; lectures 9 to 11 are bandits. Lecture 7 ends with "Importance Sampling for Off Policy, Policy Gradient". I did not find a batch-RL evaluation deck among lectures 7 to 11 of Winter 2026; lectures 12 onwards were not opened. So in the current offering "offline RL" is used as an umbrella for learning from past decisions *and* past human preferences.

---

## 5. Carnegie Mellon deep RL courses

### 5a. 10-403 (undergraduate), Spring 2026, Katerina Fragkiadaki

1. **URLs.** https://cmudeeprl.github.io/403website_s26/lectures/ ; slides `offlineRLS26_latest.pdf` on Dropbox (91 slides), `MBRL_offlineS26.pdf` (125 slides). Schedule: 16 March "Lecture #16: Model-based Methods for offline RL"; 18 March "Lecture #17: Guided Diffusion"; 23 March "Lecture #18: Offline RL"; 25 March "Lecture #19: Offline RL (Cont.)"; 27 March "Recitation #9: Offline RL & HW7". Readings: IQL, CQL, TD3+BC ("A Minimalist Approach"), IRIS. Slide 2 credits Levine, Finn, Kumar and the BCQ authors' talk.
2. **Ordered topics.**
   | Block | Slides | Share |
   |---|---|---|
   | Definitions: on-policy, off-policy, "Offline or Batch RL", "Why offline RL?", "Offline RL Versus Imitation learning" | 3-10 | 9% |
   | "Can we use standard off policy RL methods for offline RL?": the BCQ experiment, "Surprise!", "The Difference?", "Off-policy deep RL fails when truly off-policy.", "Extrapolation Error" (six builds), "Why standard RL fails offline? Over-estimation of Q values" | 11-29 | 21% |
   | "Solutions": "Policy constraints": "Filtered Behavior Cloning", "Combine Behavior Cloning with TD3", "Batch Constrained Q Learning", "BCQ Critic Update", BCQ pseudocode | 30-40 | 12% |
   | "Conservative reward/Q learning": "One-step (non sequential) setup" (four builds), "The Key Challenge in Offline RL", "Idea: Which Reward Models Do Not Hurt?", "Learning Conservative Models for Offline RL" (six builds), "Conservative Q Learning Loss", "Conservative Q Learning", "Benchmark Results" | 41-58 | 20% |
   | "Implicit policy extraction": "Advantage-Weighted Behavior Cloning", AWR offline and online, derivation through the performance difference lemma ("Step 2: functional derivative", "Step 4: Projecting pi* onto the manifold of parameterized policies", "Key result"), "Can we do better?", "Expectile regression", "Implicit Q learning" | 59-73 | 16% |
   | Large-scale demonstrations and IRIS (goal-conditioned BC + cVAE subgoals + value) | 74-91 | 20% |
3. **Motivation figures.**
   - *Orange and blue agents* (from the BCQ talk). Two DDPG agents, "The same off-policy algorithm (DDPG)" and "The same dataset"; "Agent orange: Interacted with the environment"; "Agent blue: Never interacted with the environment", trained concurrently on orange's buffer. Blue fails. Conclusion slide: "Off-policy deep RL fails when truly off-policy."
   - *Extrapolation error.* The backup Q(s,a) <- r + gamma Q(s',a') with (s,a,r,s') labelled "GIVEN" and a' labelled "GENERATED"; then "(s',a') not in Dataset -> Q(s',a') bad -> Q(s,a) bad".
   - *Stitching with letters.* "Dataset: A -> D via B; D -> C via B"; imitation takes the wrong action at B "50% of the time"; offline RL "Finds path better than data, by stitching".
   - **The one-step picture (the link to offline model-based optimisation).** Slide "One-step (non sequential) setup": D = {(x_i, a_i, r(x_i,a_i))}, colour-coded "observation", "action", "reward value". Axes: "action" horizontal, "Reward value" vertical; a dark-blue "Ground-truth reward r(x,a)" curve; green crosses (data) only between two dashed orange vertical lines. Build 2: database icon -> box 1 "Fit a model to the reward values" -> box 2 "Train the policy to maximize reward", with r struck out and replaced by r_hat. Build 3: a red "Reward model" curve that matches blue inside the dashed band and rises to a spurious peak on the right; text "r ~ r_hat in expectation under p_data(a|x)", "but not for unseen actions", yellow tag "Distribution shift". Build 4: a yellow policy bump placed on the spurious region, an orange circle on the peak, a double arrow marked "Much lower actual reward". Then "The Key Challenge in Offline RL" (model "incorrect on unseen actions"; "Policy exploits errors in reward/Q function"). Then "Idea: Which Reward Models Do Not Hurt?": "if we can ensure r_hat(x, a_bar) <= r(x, a_bar) on unseen actions". Then six builds of "Learning Conservative Models for Offline RL": "Find an unseen action that maximizes the learned reward model" (a grey bump slides to the red peak) "...and push its value down" (green arrow), repeated on the other side until the red curve lies below blue outside the band; final slide "Conservative model". Only then: "Conservative Q Learning Loss" with colour-coded terms "Push down large Q values", "Push up Q values within data support", "Maximum entropy regularizer", and "No need to construct mu explicitly!".
     The deck cites the CQL paper under this figure and does not use the words "model-based optimisation" or "COMs"; the picture is nevertheless the conservative-objective-model picture with "design" renamed "action".
4. **Algorithms.** Filtered BC (recipe), TD3+BC (one equation with lambda normalisation and alpha = 2.5), BCQ (full pseudocode with the conditional VAE and perturbation network), CQL (objective, motivated in one step first), AWR (full derivation), IQL (objective), IRIS (system).
5. **Coverage.** OPE no. Model-based offline: its own lecture, which is in fact MuZero Unplugged / Reanalyse ("Learning from reanalysed trajectories") followed by Diffuser ("Planning with diffusion models", goal inpainting, reward-gradient guidance) and Diffusion-ES. Sequence models: Diffuser. Diffusion policies: taught earlier ("Diffusion Models for Imitation Learning", two lectures) and later ("Training Diffusion Models with RL", readings DSRL, DPPO, DDPO). Offline-to-online: not in this deck. Workflow: no.
6. **Homework.** "Recitation #9: Offline RL & HW7" (handout not opened).
7. **Newest content.** Diffusion steering and DPPO in the adjacent lecture; the offline deck itself ends at IQL (2021).

### 5b. 10-703 (graduate), Fall 2026, lecture by Max Simchowitz

1. **URLs.** https://cmudeeprl.github.io/703website_f26/lectures/ ; "Lecture #12 (Max): Offline and Offline-to-Online RL", 7 October 2026, Google Drive PDF (67 slides, opened). Readings listed: the NeurIPS 2020 tutorial and Levine et al. 2020, TD3+BC. One lecture only (two in Fall 2025).
2. **Ordered topics.** "Key Idea"; "Offline RL Protocol"; "The Combination Lock" (slides 4-14, 16%); "Notions of 'Coverage'" (15-21, 10%); "A naive algorithm + problems" (22-27, 9%); "Known Unknowns", "Unknown Unknowns", "The Principle of Pessimism", "The Pessimistic Algorithm Template" (28-33, 9%); "Conservative Q Learning (CQL)" from "Warmup: Conservative Reward Learning" through "(v0)" to "(v3)" and "Calibrated Q-Learning" (34-54, 31%); "Offline-to-Online RL" (55-67, 19%).
3. **Motivation figures.**
   - *Combination lock MDP.* A row of four blue circles joined by black arrows to a "Goal State" (tick). From every blue circle a red arc drops to one "bad state" (red cross). Definition box: states {1,...,H+2}, actions {0,1}, the good action moves right, any other action goes to the bad state; "sparse reward r = I(s = goal)"; a yellow box b = {pi*(1),...,pi*(H)} "The combination to the lock". "Observation": a uniformly random policy reaches the goal with probability 2^-H, "So imitation of this policy is bad." "Question": "But could I learn offline from this data?" Then "Dynamic Programming" boxes that step backwards: V(goal) = 1, V(bad) = 0; Q(s_H, good) = 1, Q(s_H, other) = 0; "Process repeats....". Title changes to "Dynamic Programming as Stitching".
   - *Stitching in denser MDPs.* Three copies of the lock side by side, each an independent trial with its own reward; success in all K trials has probability p_goal^K, but each trial is solved somewhere in the data; "decoupling" them is stitching.
   - *Coverage.* "Trajectory Coverage" (sup over trajectories of the probability ratio between pi and pi_ref; equals p_goal^-K in the example, "how many trajectories I'd have to see before observing an optimal one") against "State-Action Coverage" (sup over (s,a,h); Theta(1/p_goal)); "'Coupon collector' for seeing all copies".
   - *Unknowns.* The lock with an extra unobserved action: "Known Unknowns" ("What if there are other actions I don't see taken"), "Unknown Unknowns" (a "$$$" bubble: "could lead to crazy reward...", then "...these could just lead to failure"), and "The Principle of Pessimism": "All else being equal, avoid unknowns in offline RL."
4. **Algorithms.**
   - Naive offline actor-critic (TD critic + TD3-style actor), with "Problem 1: Self Fitting Error" and "Problem 2: Overestimation Bias", target networks, double Q and "Aside: Critic Ensemble-ing".
   - "The Pessimistic Algorithm Template": the critic target minus lambda u_psi(s,a); with u = log(pi_theta / mu) it "gives AWR".
   - **"Warmup: Conservative Reward Learning"**: "One-step MDP (bandit)" with a batch of (s,a,r); max over policy, min over reward model of the policy's predicted reward subject to the model fitting the data; annotation "Best policy for 'worst plausible reward' that fits data"; then a "Regularized version". CQL is then derived as the same max-min with the TD error in place of the regression error: v0 (max-min of policy loss + alpha x critic loss), v1 (subtract the data Q, giving an advantage "as in performance difference"), v2 (add a KL regulariser to a reference policy), v3 (swap min and max; the inner problem becomes AWR). Remark on the slide: CQL "is cool in theory, but joint optimization of critic and policy is unstable in practice and often too conservative in practice".
   - Cal-QL (replace Q by max{Q, V_ref}), RLPD ("1. Batch Balancing 2. Architectural Layer Norm 3. Multiple Update Steps per transition"), Warm-Start RL.
5. **Coverage.** OPE no. Model-based no (separate world-model lectures). Sequence models no. Diffusion: separate lecture "Reinforcement Learning & Generative Modeling". Offline-to-online yes (19%), including "Offline-to-Online Performance Dip" and "What can go wrong in adaptation?" (critic predictions against sampled returns; over- and under-estimation panels). Workflow: partly (diagnosing the critic).
6. **Homework.** Not identified.
7. **Newest content.** Cal-QL (2023), RLPD (2023), WSRL (2025), VLA pre-training as "Step 1: BC Warmup".

### 5c. 10-703, Fall 2025, Aviral Kumar and Katerina Fragkiadaki

- https://cmudeeprl.github.io/703website_f25/lectures/ : 20 October "Lecture #15: Offline RL"; 22 October "Lecture #16: Offline RL (Cont.)"; 27 October "Lecture #17: Model-based Methods for offline RL"; 31 October "Recitation #8: Offline RL and HW6".
- Readings on the schedule: the NeurIPS 2020 tutorial; Levine et al. 2020; BEAR; "Reinforcement Learning from Static Datasets (Chapters 1 to 5)" (Kumar's 2023 Berkeley thesis); TD3+BC; MuZero Unplugged; CQL; MOReL.
- **Slides NOT OPENED** (Google Drive sign-in wall). Nothing about their content is reported here. The Fall 2026 lecture above is by a different instructor.
- Earlier in the same course, lecture 6 lists "Stop Regressing: Training Value Functions via Classification" and lecture 5 lists "Diagnosing Bottlenecks in Deep Q-learning Algorithms" as readings (schedule only).

---

## 6. MIT 6.8200 Computational Sensorimotor Learning (Pulkit Agrawal), Spring 2024

1. **URLs.** https://pulkitag.github.io/6.8200/lectures (Lecture 21, 25 April, "Offline Reinforcement Learning"); deck "Offline_RL.pdf" in the course Dropbox folder (64 pages; file dated 29 April 2024; title slide "OFFLINE DECISION MAKING"). I did not verify who delivered it.
2. **Ordered topics.** "MOTIVATION" (playlist recommendation example, "Online Data Collection NOT always practical") 8%; "A simple strategy? perform behavior cloning on the dataset and deploy!"; "Run Off-Policy RL on offline data"; "Distributional Shift in Offline RL" (together 11%); "OFFLINE RL ALGORITHMS" (BEAR with MMD, BCQ, BRAC "Value Penalty (vp) outperforms policy regularization", D4RL, CQL) 14%; OPAL (offline primitive discovery) 11%; "ISSUES IN OFFLINE RL" ("High variance in evaluation performance!", TD3+BC) 11%; "IS DYNAMIC PROGRAMMING NECESSARY?" -> "DECISION TRANSFORMERS" 12%; "DECISION DIFFUSERS" 28%.
3. **Motivation.** Two failures stated side by side on one slide: "Behavior Cloning: straightforward, suboptimal, co-variate shift" and "Off-Policy RL: overestimate in Q-values -> bad policy", with the question "Why is this not a problem in typical off-policy RL? (Due to online data collection!)". The stitching figure is the D4RL maze: "Go to C"; imitation is "Suboptimal, Need Dynamic Programming"; a Q-function gives "Trajectory stitching leads to optimal path"; then "Estimating Q-function from offline data is unstable".
4. **Algorithms.** BEAR, BCQ, BRAC, CQL, TD3+BC at one equation each; OPAL in some detail; Decision Transformer (architecture and results); Decision Diffuser (conditional trajectory diffusion, classifier-free guidance, conditioning on constraints and skills) in most detail.
5. **Coverage.** OPE no. Model-based no. Sequence models yes. Diffusion yes (as a return-conditioned trajectory generator). Offline-to-online no. Workflow: the "high variance in evaluation" slides only.
7. **Newest.** Decision Diffuser (2023).

---

## 7. Waterloo CS885 (Pascal Poupart), Winter 2025

1. **URLs.** https://cs.uwaterloo.ca/~ppoupart/teaching/cs885-winter25/schedule.html (28 January, "7 Offline RL"); https://cs.uwaterloo.ca/~ppoupart/teaching/cs885-winter25/slides/cs885-lecture7.pdf (14 slides). The Fall 2022 schedule lists the same lecture and readings (Levine et al.; CQL).
2. **Topics.** "Outline"; online against offline; "Off-Policy RL"; "Distribution Shift"; "Offline RL Techniques" (a five-item list: importance sampling, policy constraints, penalty methods, conservative Q-learning / conservative SAC, model-based RL); then the remaining nine slides are all CQL: "Off-Policy Evaluation by Q-learning", "Conservative Off-Policy Evaluation" (penalty term and the theorem Q_hat <= Q under a support condition), "Improved Bound" (V_hat <= V), "Conservative Q-learning", pseudocode for "Conservative Q-Learning", "Conservative Soft Q-Learning", "Conservative Soft Actor Critic (SAC)", "Empirical Evaluation".
3. **Motivation.** A generic train/test distribution-shift illustration; "may choose actions with overestimated Q-values". No toy example.
4. **Depth.** CQL at theorem level and as three pseudocode variants; everything else by name.
5. **Coverage.** A separate lecture 13 "RL with Sequence Modeling" (Decision Transformer and others). No OPE beyond the CQL evaluation step, no model-based, no fine-tuning.

---

## 8. Other courses with a dedicated lecture

### 8a. Cornell CS 4756 Robot Learning (Sanjiban Choudhury), Fall 2024 (undergraduate)

1. **URL.** https://cs.cornell.edu/courses/cs4756/2024fa/assets/slides_notes/lec19_slides.pdf (72 slides), "Offline Reinforcement Learning".
2. **"Today's class".** "What is offline RL? Why do we need it for robots?"; "Paradigm 1: Offline RL via Pessimism" ("Problem with Q-learning", "Pessimism to the rescue"); "Paradigm 2: RL via Supervised Learning" ("Return-conditioned Supervised Learning", "Problem in Stochastic MDPs"). Shares: motivation 26%, pessimism 28%, supervised 36%.
3. **Motivation figures (two in-class activities, each a "Think-Pair-Share!").**
   - *Tree for Q-learning.* Root S0 goes to S1 or S2 with 50% each. S1: action L gives +1, R gives -10. S2: L gives -10, R gives -1. Data (blue highlight) covers only S1-L and S2-R ("Collect data with a policy pi_beta that is pretty good"). "Assume we are in tabular case", "Initialize Q values with 0's". Question: "What policy would Q-learning pick in the tabular setting? Why? Ideas to fix it?" The answer slide was not among the pages I viewed; my reading of the intended answer is that at S2 the unseen action L keeps its initial Q = 0, which beats the logged -1, so the greedy policy picks L and receives -10. Followed by the car slide (credit: Levine) with the line "Q-learning can be incorrectly optimistic about actions it has not see in the data".
   - *Tree for return-conditioned learning.* From s0: a0 gives r = -5 or -15 with 50% each; a1 gives r = 1 or -6; a2 gives r = 1 for certain. Question: "What is the optimal action? What will RvS pick?" Answer slide: "RvS will always gamble and take a1 some of the time rather than a2 all of the time"; "Can't tell when it just got lucky".
4. **Algorithms.** Policy constraint (concept), "TD3+BC: Most simple and effective offline RL!" (one equation, plus "Works on real self-driving problems!"), pessimistic Q values (one slide, "Optimize the best worst case performance"), "BC%" ("An embarrassingly simply algorithm": keep the top % of trajectories), RvS-G and RvS-R, Decision Transformer.
5. **Coverage.** OPE no; model-based no; sequence models yes; diffusion no; fine-tuning no.

### 8b. UW-Madison CS839 Advanced Topics in RL (Josiah Hanna), Fall 2025

1. **URL.** https://pages.cs.wisc.edu/~jphanna/teaching/25fall_cs839/documents/lec24-offline-I.pdf (29 slides).
2. **Topics.** Introduction, motivation, formalism; "Warm-up: Imitation learning"; "Challenges"; "What do we want in offline RL?"; "Offline RL Method Classes" (importance sampling for policy gradients; model-based policy optimisation; action-value methods; decision transformers); "Overly Optimistic Q-Learning"; "Constrained Policy Iteration"; "Conservative Q-Learning"; "Advanced Challenges" (non-stationarity) and **"Unobserved Confounders"**; then "Off-Policy Evaluation": IS, model-based, FQE, "Which OPE method to use?" (decision figure from Voloshin et al.).
3. Notable: about a third of the lecture is OPE, and it is the only deck here with a slide on confounding in logged data. A student presentation of the BCQ paper is embedded.

### 8c. Not found or not verified

- **DeepMind x UCL RL Lecture Series 2021 (Hado van Hasselt and colleagues).** The official page did not load. Search snippets list 13 lectures ending "Multi-step & Off Policy [11/13]", "Deep Reinforcement Learning #1 [12/13]", "Deep Reinforcement Learning #2 [13/13]". On that evidence there is no dedicated offline RL lecture. **UNVERIFIED beyond the snippet.**
- **EPFL EE-568 (2025).** The topic listing at https://www.epfl.ch/labs/lions/teaching/reinforcement-learning/ee-568-slides-2025 shows an "Imitation Learning" lecture (max causal entropy IRL, GAIL); I saw no offline RL lecture in the part I could read. Partial read.
- **ETH Zurich, Oxford, Toronto, KAIST, SNU.** The searches I ran returned no course page with a dedicated offline RL lecture. I did not open any such page and report nothing about them.
- A Sharif "Deep RL" course (Spring 2025) appeared in results with an offline RL lecture "adapted from UC Berkeley CS 285" (snippet only, not opened).

---

## 9. Surveys and taxonomies

### 9a. Prudencio, Maximo, Colombini, "A Survey on Offline Reinforcement Learning: Taxonomy, Review, and Open Problems"

1. **URL.** https://arxiv.org/abs/2203.01387 (v3, April 2023; IEEE TNNLS, DOI 10.1109/TNNLS.2023.3250269).
2. **Structure.** I Introduction; II Background; III Taxonomy; IV Algorithmic Review; V Off-Policy Evaluation; VI Benchmark Review; VII Practical Applications; VIII Open Problems.
3. **Taxonomy (Section III, Fig. 2 and Fig. 3, Table I).** Two layers.
   - *Is-a* (the flow chart): the dataset is "optionally filtered", then used to (i) learn a dynamics model, (ii) learn a trajectory distribution, or (iii) learn a policy model-free. Model and trajectory distribution can be used for planning; the model can also generate rollouts for policy learning. Policy learning is actor-critic (split into **one-step** and **multistep**) or **imitation learning** (optionally conditional).
   - *Has-a* (modifications that can be added to either the evaluation or the improvement step): the eight subsection titles are "Policy Constraints" (direct against implicit), "Importance Sampling", "Regularization", "Uncertainty Estimation", "Model-Based Methods", "One-Step Methods", "Imitation Learning", "Trajectory Optimization".
4. Section V covers OPE as its own problem ("Model-Based Approach", "Importance Sampling", "Fit Q Evaluation").
5. The text mentions "design" only in the general sense; offline MBO is not part of the taxonomy.

### 9b. Later surveys (abstract pages only)

- Chen, Ganguly, Xu, Mei, Lan, Aggarwal (2024), "Deep Generative Models for Offline Policy Learning: Tutorial, Survey, and Perspectives on Future Directions", https://arxiv.org/abs/2402.13777 . Organised by generative model family (VAEs, GANs, normalizing flows, Transformers, diffusion models), each split into offline RL and imitation learning.
- Zhu et al., "Diffusion Models for Reinforcement Learning: A Survey", arXiv:2311.01223 (v4 Feb 2024), and "Diffusion Models for Reinforcement Learning: Foundations, Taxonomy, and Development", arXiv:2510.12253 (2025). **Seen in search results only; not opened.**
- "Offline Model-Based Optimization: Comprehensive Review", arXiv:2503.17286 (2025). **Seen in search results only; not opened.** Listed because it is the survey on the students' earlier topic.
- I found no dedicated 2024 to 2025 survey of offline-to-online RL or of Decision Transformers in the searches run.

---

## 10. Recent reframings by researchers

### 10a. Park, Frans, Levine, Kumar (NeurIPS 2024), "Is Value Learning Really the Main Bottleneck in Offline RL?"
https://arxiv.org/abs/2406.09329 (abstract page). Splits an offline RL algorithm into three parts: **value learning**, **policy extraction**, **policy generalisation** to test-time states. Findings: the policy-extraction rule often matters more than the value objective, and value-weighted BC (AWR) under-uses the critic compared with behaviour-constrained policy gradient (DDPG+BC); and the dominant failure is often generalisation to states outside the data rather than fitting in-distribution. This is a different axis from every lecture taxonomy above, which classify by *how OOD actions are avoided*.

### 10b. Seohong Park, "Q-learning is not yet scalable" (blog, June 2025)
https://seohong.me/blog/q-learning-is-not-yet-scalable/ . Section headings: "Does RL scale?"; "Q-learning is not yet scalable"; "What's the problem?"; "Empirical scaling study"; "Horizon reduction makes RL scalable"; "Call for research: find a scalable off-policy RL objective". Argument: scaling in "depth" (longer horizon) is different from scaling in "width" (more tasks); bootstrapped targets are biased and the bias accumulates over the horizon. Experiment: OGBench tasks needing more than 1,000 steps (cube, puzzle, humanoidmaze), datasets up to 1B transitions; flow BC, IQL, CRL and SAC+BC plateau below optimal. Only horizon reduction (n-step returns, hierarchy) helped. Companion paper: Park, Frans, Mann, Eysenbach, Kumar, Levine, "Horizon Reduction Makes RL Scalable" (NeurIPS 2025, https://arxiv.org/abs/2506.04168), which proposes SHARSA.

### 10c. Levine and Kumar
- The clearest statement of Levine's current framing is the 2026 lecture itself: "Data without optimization doesn't allow us to solve new problems in new ways" against "Optimization without data is hard to apply to the real world outside of simulators", with offline RL as *pre-training* and "fast, safe online RL finetuning" after it.
- A search snippet (not opened) points to Kumar et al., "Offline Q-Learning on Diverse Multi-Task Data Both Scales and Generalizes" (arXiv:2211.15144) as the counter-position to 10b. **UNVERIFIED beyond the snippet.**
- Kumar's guest slot in CMU 10-403 (20 April 2026) is titled "Exploration, Extrapolation, and Chains of Thought" (schedule only), which suggests his recent teaching has moved to RL for language-model reasoning.

---

## 11. SYNTHESIS

### (a) The common spine

Nearly every course walks the same five steps, in this order.

1. **The setting, as a contrast.** On-policy, off-policy with a replay buffer, offline with a fixed D from an unknown pi_beta. (CS285, CS224R, CMU 10-403, Waterloo, Wisconsin.)
2. **Why not just imitate?** Data is suboptimal; rewards let you do better than the data; the mechanism is **stitching** by dynamic programming. Always a tiny graph: A-B-C (CS285), crossing chains s1..s9 (CS224R), letters via B (CMU 10-403), combination lock (CMU 10-703), maze (MIT).
3. **Why not just run Q-learning / SAC / DDPG?** One empirical shock (the BEAR HalfCheetah return against log-Q plot in CS285 and the tutorial, with a CQL-paper figure playing the same role in Wisconsin; the BCQ orange and blue agents in CMU 10-403, and a BCQ figure in CS234) and one cartoon (a 1-D curve over actions with a spurious peak outside the data: CS285, CS224R, CMU 10-403). The explanation is always the same sentence in three parts: the target queries actions not in the data; the policy is trained to find where Q is largest, hence where it is most wrong; nothing collects the data that would correct it.
4. **Two or three families of fixes.** Constrain the policy to the data; make the values pessimistic; never query OOD actions at all. Canonical representatives: TD3+BC (or BCQ/BEAR/BRAC), CQL, IQL (reached through filtered BC and AWR).
5. **A practical close.** Either "which algorithm should I use" (CS285 to 2023, CS224R 2023 and 2025), or offline-to-online (CS285 2026, CMU 10-703 2026), or "is dynamic programming necessary" with Decision Transformer (MIT, Cornell, CS224R 2023).

Shared habits worth copying: each method is introduced as the repair of the previous method's stated weakness (CS224R makes this explicit with + and - lists); objectives are shown with coloured or bracketed terms named in words ("push down", "push up"); proofs are replaced by "can show".

### (b) Where courses differ, and why

| Axis | One end | Other end | Reason |
|---|---|---|---|
| Evaluation against optimisation | CS234, Wisconsin: OPE is a third to a half; overlap and censoring pictures | CS285 2026, CS224R, CMU: no OPE at all | Brunskill's applications are health and education, where the question is "can I trust this policy before deployment"; the robotics courses can roll out in simulation |
| Classical batch RL | CS285 to 2023, NeurIPS tutorial: IS policy gradient, doubly robust, LSTD/LSPI | dropped everywhere after 2024 | Space was needed for fine-tuning and generative policies |
| Which method is central | CQL (Waterloo, CMU 10-703, tutorial) | IQL via weighted imitation (CS224R 2026) | CQL has a clean lower-bound story; IQL is simpler to implement and is what homework uses. CMU 10-703 2026 says outright that CQL is unstable and too conservative in practice |
| Entry point to pessimism | sequential from the start (CS285) | **one-step / bandit first** (CMU 10-403, CMU 10-703) | Lets the idea be shown without bootstrapping |
| "RL via supervised learning" | Cornell and MIT give it a third or more | CS285 2026 and CS224R 2026 give it nothing | Depends on whether the course treats sequence models elsewhere, and on the instructor's view of stitching |
| Model-based offline RL | CS285: MOPO, COMBO; CS234 by name | CS224R 2026, Cornell, MIT: absent; CMU: replaced by MuZero Unplugged and Diffuser | It is cheap only if model-based RL was just taught (CS285 places offline RL right after it) |
| Offline-to-online | CS285 2026 (29% of lecture 2), CMU 10-703 2026 (19%) | absent before 2024 | The field's centre moved from "pure offline" to "pre-train then fine-tune" |
| Theory | CMU 10-703 (coverage coefficients), CS234 (overlap, concentrability), Waterloo (CQL theorems) | CS224R, Cornell: none | Graduate against undergraduate audience |
| Amount of time | two lectures (CS285; CS224R 2023; CMU 10-403; CMU 10-703 2025) | one (CS224R 2025 and 2026; CMU 10-703 2026; MIT; Waterloo; Cornell) | Pressure from RL-for-LLM lectures |

### (c) Taxonomies compared

| Source (year) | Top-level split | Categories as named in the source |
|---|---|---|
| Levine, Kumar, Tucker, Fu (2020) | what is estimated from data | importance sampling; dynamic programming (policy constraints; uncertainty estimation; conservative / pessimistic values); model-based |
| NeurIPS 2020 tutorial | what the method modifies | policy constraints (modifies the policy); model-based (modifies the reward); value regularization (modifies Q); uncertainty-based (Q or model) |
| CS285 Spring 2026 | principle used to fix distribution shift | "policy constraints"; "pessimism (e.g., CQL)"; "avoid OOD actions in updates (e.g., IQL)"; then offline-to-online and model-based as separate parts |
| CS224R 2023 | where the constraint acts | data constraint (explicit, needs pi_beta); conservative (penalise Q); weighted imitation (filtered BC, AWR, AWAC, IQL); return-conditioned |
| CS224R 2026 | a ladder from imitation | constrain the policy to data actions (filtered BC, AWR, AWAC); better values without OOD queries (IQL) |
| CS234 (2022, 2024) | task | evaluation (model, FQE, importance sampling) against optimisation (pessimism in the model or in Q; constraints on future performance) |
| CMU 10-403 (2026) | "Solutions" | "Policy constraints"; "Conservative reward/Q learning"; "Implicit policy extraction" |
| CMU 10-703 (2026) | one template | pessimistic critic target with penalty u; AWR and CQL as instances |
| Cornell CS 4756 (2024) | two paradigms | "Offline RL via Pessimism"; "RL via Supervised Learning" |
| MIT 6.8200 (2024) | is dynamic programming used | off-policy RL with constraints or conservatism; primitives; Decision Transformer; Decision Diffuser |
| Waterloo CS885 (2025) | list | importance sampling; policy constraints; penalty methods; conservative Q-learning; model-based |
| Wisconsin CS839 (2025) | by base algorithm | importance-sampled policy gradient; model-based; action-value based; decision transformers |
| Prudencio et al. (2023) | is-a plus has-a | model-based; trajectory optimisation; model-free actor-critic (one-step, multistep); imitation learning; plus modifications: policy constraints, importance sampling, regularization, uncertainty estimation |
| Chen et al. (2024) | generative model used | VAE; GAN; normalizing flow; Transformer; diffusion |
| Park et al. (2024) | where the bottleneck is | value learning; policy extraction; policy generalisation |

Reading across the rows: the stable core is a three-way split (constrain the policy / lower the values / stay in-sample), with model-based and "supervised" methods attached as a fourth and fifth branch. The NeurIPS 2020 table ("what does the method modify: policy, reward, Q") is the most compact organising question and is the one closest to how offline MBO methods are usually organised (modify the surrogate, modify the search, or generate conditionally).

### (d) What is too hard, or skipped, for undergraduates

Observed by comparing the two undergraduate-facing decks (CMU 10-403, Cornell 4756) and the lightest graduate one (CS224R) with the rest.

- **Skipped by all three:** off-policy evaluation by importance sampling, doubly robust and marginalised IS; LSTD/LSPI; CQL lower-bound proofs; concentrability and coverage coefficients; MMD and support-against-distribution constraints; MOPO's return bound; Cal-QL.
- **Stated without proof:** "AWR approximates a KL-constrained objective" (CS224R: an "Aside" box; CS285: "straightforward to show via duality"). Only CMU 10-403 derives it, and that takes five slides.
- **Shown as picture only:** forward against reverse KL (CS285), expectile regression (histogram plus tilted parabola; nobody derives the expectile).
- **Known to confuse:** CQL's inner max over mu and the log-sum-exp. Every deck that teaches CQL needs three or four builds for one objective; CS224R dropped CQL in 2026; CMU 10-703 warns it is unstable.
- **Replaced by an activity:** Cornell uses two hand-computable trees with a timed think-pair-share; CS224R poses two questions on its stitching graph; CS234 has check-your-understanding items on IS weights.
- **Compute:** the CS285 2026 homework needs about 6 hours per run; CS224R moved its homework from MuJoCo (2023) to a point-mass simulator (2025). For an undergraduate course without a GPU budget, tabular and 1-D demonstrations are the realistic route.

### (e) Recommendations for two 90-minute sessions

Audience assumed: final-year industrial engineering students who know Q-learning, DQN, DDPG/TD3/PPO, Dyna, MPC, PETS/MBPO, and who have already studied offline model-based optimisation for static design (conservative objective models, ensembles with lower confidence bounds, generative and conditional design).

**The single most useful borrowing.** Both CMU decks enter pessimism through a **one-step problem**: fit a reward model on logged (context, action, reward), maximise it, watch the optimiser land on a spurious peak outside the data, then push the model down at the actions the optimiser finds. That is the students' COMs lecture with "design x" renamed "action a". CS285's own distribution-shift slide ("what if we pick x* <- arg max_x f_theta(x)?") is the same picture. No course surveyed names offline MBO or COMs on these slides; the connection is available but unstated, so this course can state it. The lecture then only has to teach what is *new* in the sequential case:

1. the erroneous value is not just selected, it is **copied backwards** through the Bellman target and compounds over the horizon (CMU 10-403's "GIVEN / GENERATED" build; Park's horizon argument);
2. the shift is in **states** as well as actions once the policy is deployed;
3. there is something to gain that static design does not have: **stitching**.

A mapping table that can be shown once and reused as the tracker for both sessions:

| Static design (already taught) | Offline RL (these two sessions) | Where it is taught |
|---|---|---|
| surrogate f(x) exploited by the optimiser | Q(s,a) exploited by max over a' and by the actor | CS285 "More precisely..."; CS224R "Can we just use off-policy algorithms?" |
| stay near the data when searching | policy constraint: TD3+BC, BCQ | CS285 "Why does a policy constraint fix the problem?" |
| conservative objective model | CQL | CMU 10-403 "Which Reward Models Do Not Hurt?"; CMU 10-703 "Warmup: Conservative Reward Learning" |
| ensemble with lower confidence bound | MOPO / MOReL (reward minus model uncertainty) | NeurIPS tutorial "Conservative Reward Functions in Offline RL"; CS285 "MOPO" |
| pick the best of the data, weighted regression | filtered BC, AWR, IQL | CS224R ladder |
| conditional generative design (condition on a high score) | return-conditioned policy, Decision Transformer, Decision Diffuser | Cornell "Paradigm 2"; MIT "DECISION DIFFUSERS" |
| (no counterpart) | stitching; error compounding; offline-to-online | CMU 10-703 lock; CS285 Part 4 |

**Session 1: why learning from a fixed log breaks, and the first two repairs.**

| Min | Content | Borrowed from |
|---|---|---|
| 0-10 | Setting and the crossed-out arrow. One industrial example with logged decisions (the CS234 patient rows translate directly to dispatch or dosing logs; CS224R's notification-volume example is an operations case). | CS285 "The basic challenge with offline RL"; CS234 "Data Is Censored..." |
| 10-25 | What a fixed log can give that imitation cannot: stitching. Use the crossing-chains graph and ask what BC does and what TD does; then show the backward sweep on the combination lock. | CS224R slide 11; CMU 10-703 slides 5-12 |
| 25-45 | The failure. First the hand-computable tree (unseen action keeps Q = 0 and wins the max), then the 1-D Q curve with a support bar, then one real plot (return flat, log-Q exploding). Name the three ingredients. | Cornell slides 25-28; CS224R slide 14; CS285 "An example with soft actor-critic" |
| 45-60 | Bridge from static design: the one-step build, ending in "this is the conservative objective model"; then the two things that are worse in the sequential case (copied through the backup; state shift). | CMU 10-403 slides 42-53 |
| 60-75 | Repair 1, constrain the policy: TD3+BC as one extra term on an algorithm they already know; the "reliable values / unreliable OOD values" picture; one sentence on BCQ. Demo dial: the BC weight alpha from pure BC to pure TD3. | CS285 slide 22; CMU 10-403 "Combine Behavior Cloning with TD3"; CS285 HW5 asks for exactly this alpha sweep |
| 75-90 | Repair 2, pessimistic values: CQL as "push down where the policy looks, push up on the data". Leave the log-sum-exp to the notes. | CS285 lecture 18 slides 18-19; CMU 10-403 colour-coded loss |

**Session 2: staying inside the data, using a model, and using the result.**

| Min | Content | Borrowed from |
|---|---|---|
| 0-10 | Recap with the mapping table; the criticism of repairs 1 and 2 (need pi_beta or over-conservative). | NeurIPS tutorial "Shortcomings of Policy Constraint Methods" |
| 10-35 | Repair 3 as a ladder with one figure reused: filtered BC -> advantage-weighted regression -> the problem of estimating the advantage -> expectile -> IQL. The histogram with the "mean" line and the "best in support" line is the key picture; the -10 / +10 two-trajectory example gives a number to compute. | CS224R slides 17-26; CS285 lecture 18 slide 12 |
| 35-50 | Model-based offline RL in one step from what they know: MBPO plus "reward minus ensemble disagreement" (MOPO/MOReL). Show that it is the lower-confidence-bound rule from the design chapter. COMBO in one sentence. | CS285 Part 5; NeurIPS tutorial slides 50-52 |
| 50-62 | Do we need dynamic programming? Return-conditioned policies as conditional generation; the three-action stochastic tree shows the failure (it confuses luck with skill) and why stitching needs a value function. | Cornell slides 52-71; CS224R 2023 "Return-conditioned policies" |
| 62-77 | Can I trust the policy before I deploy it? Overlap picture; three evaluation routes with one line each (model rollouts, fitted Q evaluation, importance weights and why they explode with horizon); practical rules for tuning without rollouts. This is the part most relevant to industrial practice and the part the robotics courses omit. | CS234 "Overlap Requirement"; CS224R 2023 "Hyperparameter tuning for offline RL"; NeurIPS tutorial "Summary of OPE and Model Selection" |
| 77-87 | After offline: fine-tuning. The dip plot; "half the batch from the log, half from new data"; one slide of frontier (expressive flow or diffusion policies; long horizons as the open scaling problem). | CS285 "What's the problem?", "An embarrassingly effective method"; Park 2025 |
| 87-90 | Which method when: a three-row decision slide. | CS285 Fall 2023 "Which offline RL algorithm do I use?"; CS224R 2025 |

**What to leave out of the slides** (presenter notes or reading only): CQL bounds and log-sum-exp; the duality behind AWR; forward against reverse KL beyond one picture; MMD and BEAR; doubly robust and marginalised IS; LSTD/LSPI; coverage coefficients; Cal-QL; training diffusion policies.

**Demos that the surveyed material suggests are feasible without a GPU.**
1. The Cornell tree in a table: run tabular Q-learning on the two logged branches and watch the unseen action win; then add a penalty or a constraint and watch it lose.
2. A 1-D action slice of Q with a draggable data-support bar and an "apply one backup" button (CS224R slide 14 made live), reusing whatever widget drew the surrogate with a spurious peak in the design chapter.
3. Expectile slider: a histogram of Q over logged actions with a moving line from the mean (tau = 0.5) towards the maximum (CS224R slides 24-25).
4. The stitching graph with BC, Monte Carlo and TD answers side by side (CS224R's two questions).
5. An alpha dial for TD3+BC on a small continuous system, reporting true return against the critic's estimate (the two panels of the HalfCheetah plot, at toy scale).

**Courses that explicitly connect offline RL to offline model-based optimisation.** None uses the term. The closest are (i) CMU 10-403 Spring 2026, slides 42-53, "One-step (non sequential) setup" to "Conservative model"; (ii) CMU 10-703 Fall 2026, slides 35-37, "Warmup: Conservative Reward Learning", a one-step bandit max-min; (iii) CS285, "More precisely...", the arg-max over a fitted 1-D function. Whether Kumar's own Fall 2025 CMU lectures make the link is unknown because those slides could not be opened.

---

## 12. Source list (opened)

- https://rail.eecs.berkeley.edu/deeprlcourse/ ; `/static/slides/lec-17.pdf` ; `/static/slides/lec-18.pdf` ; `/static/homeworks/hw5.pdf`
- https://rail.eecs.berkeley.edu/deeprlcourse-fa23/ ; `/deeprlcourse-fa23/static/slides/lec-15.pdf` ; `lec-16.pdf` ; `/static/homeworks/hw5.pdf`
- https://rail.eecs.berkeley.edu/deeprlcourse-fa20/static/slides/lec-15.pdf
- https://sites.google.com/view/offlinerltutorial-neurips2020/home ; https://tinyurl.com/offline-rl-slides-pdf
- https://arxiv.org/abs/2005.01643 ; https://arxiv.org/abs/2203.01387 ; https://arxiv.org/abs/2402.13777 ; https://arxiv.org/abs/2406.09329 ; https://arxiv.org/abs/2506.04168
- https://cs224r.stanford.edu/ ; `/slides/07_cs224r_offline_rl_2026.pdf` ; `/spring_2025/slides/07_cs224r_offline_rl_2025.pdf` ; `/spring_2025/material/CS224r_Homework3_updated.pdf` ; `/spring_2023/slides/cs224r_offline_rl_1.pdf` ; `/spring_2023/slides/cs224r_offline_rl_2.pdf` ; `/spring_2023/material/cs224r_hw3_2022.pdf`
- https://web.stanford.edu/class/cs234/ ; `/modules.html` ; `/slides/lecture7post.pdf` to `lecture11post.pdf` ; `/CS234Spr2024/modules.html` ; `/CS234Spr2024/slides/lecture8pre.pdf`, `lecture9pre.pdf`, `lecture10pre.pdf` ; https://web.stanford.edu/class/archive/cs/cs234/cs234.1224/slides/lecture13_post.pdf
- https://cmudeeprl.github.io/403website_s26/lectures/ (and the two Dropbox decks linked there) ; https://cmudeeprl.github.io/703website_f26/lectures/ (lecture 12 deck) ; https://cmudeeprl.github.io/703website_f25/lectures/ (schedule only)
- https://pulkitag.github.io/6.8200/lectures (and "Offline_RL.pdf" from the linked Dropbox folder)
- https://cs.uwaterloo.ca/~ppoupart/teaching/cs885-winter25/schedule.html ; `/slides/cs885-lecture7.pdf` ; `/cs885-fall22/schedule.html`
- https://cs.cornell.edu/courses/cs4756/2024fa/assets/slides_notes/lec19_slides.pdf
- https://pages.cs.wisc.edu/~jphanna/teaching/25fall_cs839/documents/lec24-offline-I.pdf
- https://seohong.me/blog/q-learning-is-not-yet-scalable/
