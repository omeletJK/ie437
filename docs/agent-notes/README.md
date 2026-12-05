# Agent notes — the decisions behind these decks

Carried over on 2026-10-25 from the memory of the agent that authored the decks, with everything
personal left out: no student names, grades or submissions appear here, and nothing of the
instructor-only material does. Dates are when each decision was made. Each note ends with **Why**
and **How to apply**; the second part is the one to follow. When a decision changes, update its
note in the same commit as the change, so a clone always carries the current rules.

## How the professor wants slides to teach — read before editing a deck

- [Demos: a literal count, not a derived statistic](demos-show-the-picture.md) — three curse-of-dimensionality demos were rejected; the professor asked for counting cells to fill the space (10^d)
- [Examples as pictures, not arithmetic](examples-as-pictures.md) — numeric worked examples in prose are hard to lecture; draw them, keep concept sentences
- [One figure format per story](one-figure-format-per-story.md) — related slides share the figure students met first (Ch 5 COMs → Act 1 chart); no panel ahead of its concept
- [Label every formula block](label-every-formula-block.md) — an unlabelled L_opt block read as "another interpretation"; say what a formula is and where it is used, then show the mechanism
- [Titles say what the slide says](direct-titles.md) — *feedback, 2026-11-30*: a title states the slide's claim in plain words; no bills, ledgers, teachers or lit maps. Ch 11 swept; the other chapters not
- [One term, one picture](one-term-one-picture.md) — losses built term by term get one panel per objective, revealed with the term; the \htmlClass{frag} trick for growing an equation
- [Simplify confusing slides: picture + one keypoint; derivations in the body](simplify-confusing-slides.md) — the Lec 5 p.30–31 merge the professor asked for, the two map files to renumber when headings merge, and the 2026-11-11 rule that derivations are taught in the body, not archived
- [Build on what they know — an undergraduate course](build-on-what-they-know.md) — advanced models are built in the main body from Ch 1–3's Bayes and optimisation; the Ch 6 ELBO restoration (2026-10-26)
- [Papers serve the flow](papers-serve-the-flow.md) — no paper tours; cite only famous papers that carry a step of the core argument
- [Introduce a paper: why here, what it is, why it matters](introduce-papers.md) — every slide that introduces a paper carries a `::: paper` card; Ch 5 and 6 done 2026-10-26, Ch 8–12 not yet
- [Relations between methods: a ladder of deletions](algorithm-relations-as-a-ladder.md) — a family of algorithms is one formula on indented plates, the changed token in red, a loop arrow per scope (Ch 7 summary, 2026-11-09)
- [One idea per line when contrasting](one-idea-per-line.md) — two concepts set against each other get two sentences on two lines, not one run joined by a semicolon
- [One sentence, one line](one-sentence-per-line.md) — no sentence starts mid-line and no word is stranded by a wrap; `lede`, `small` and captions now break where the source breaks, as keypoints do (Ch 8, 2026-11-11)
- [Formula, then algorithm, then the moving picture](formula-then-algorithm-then-demo.md) — an animated demo of a procedure comes after the labelled update rule and an algorithm box in the standard form (Ch 7 policy evaluation, 2026-11-09)
- [algorithm-box](algorithm-box.md) — pseudocode as structure: keyword column, indentation for scope, one lit update line; `::: algorithm` replaced the ten `::: block Algorithm` panels (2026-11-11); since 2026-12-02 every update line is an assignment one can program from, never *raise* or *lower*

## Decisions about the course, the repository and the packages

- [The whole-course pass — every rule applied to all chapters](whole-course-pass.md) — planned 2026-11-30 for after the Ch 11 lecture: the twelve rules A1–A12 with their origins, each chapter measured against them (wrap, density, cards, boxes, appendix, figurative titles), the backlog in order (Ch 12 first), the per-chapter procedure
- [IE437 HTML lecture notes — plan](html-lecture-notes-plan.md) — the four authoring decisions, pilot-then-rollout status, and the lecture-numbering drift to watch
- [IE437 distribution site](landing-site.md) — the landing-page decisions, and what still blocks going live
- [IE437 git identity: noreply address](git-identity.md) — the repo commits as the GitHub noreply email because the account blocks private-email pushes; never switch it back
- [QA: the visual pass without Playwright browsers](qa-visual-pass.md) — what to check per slide (footer clearance is not enough: check block overlap), and launching Chrome when Playwright has no browser
- [Ch 4 MOBO: restored source diagrams](ch04-mobo-restored-diagrams.md) — multi-objective slides minimise on purpose, as the source does; do not flip back to maximisation
- [Ch 4 Frontier: three walls + lab papers](ch04-frontier-lab-papers.md) — where the lab-paper map lives, how to add papers, and the re-render click trap
- [Ch 5/6: streams with representative papers](ch05-ch06-streams.md) — Ch 5 conservatism / uncertainty / system knowledge; Ch 6 four intervention points G1–G4; both rewritten and committed 2026-10-13
- [Ch 7: rebuilt around the source deck's diagrams](ch07-source-pictures.md) — backup-tree and mdp-pictures widgets redraw the original PowerPoint figures; arithmetic to the appendix (2026-11-09); the `ladder` mode is the p. 53 summary
- [Ch 8 rework plan — four reviews, consolidated](ch08-rework-plan.md) — what Ch 8 needed to meet the Ch 7 rules and what was done on 2026-11-11: sampled backup-tree modes, roadmap tracker, six rooms, DQN pictures, bandit, the six-rung ladder
- [Ch 9 rework plan — the Ch 7 and Ch 8 rules applied](ch09-rework-plan.md) — approved and applied 2026-11-15: discrete-time LQR derived from Act 1, the Riccati recursion as value iteration on the heater, one running system, four algorithm boxes, a five-rung ladder, the control grid as tracker, the field-against-trajectory picture, the appendix dissolved
- [Ch 10 rework plan — the Ch 7–9 rules, the theorem derived in Lecture 9's order, then the flow as a chain of problems](ch10-rework-plan.md) — applied 2026-11-21 to 23: Route 1 then Route 2 one source page per slide, the scored-trajectory figures, the Ψ_t ladder, the heater through all four acts, six algorithms in one format; on 2026-11-23 the acts were re-cut so that each is forced by the problem the previous one leaves (the wall opens the chapter, Act 3 is data reuse, no map openers, no imposed scheme)
- [Ch 11 rework plan — the Ch 7–10 rules, the loop and what goes wrong with it at every step](ch11-rework-plan.md) — written and applied 2026-11-28 with the recommended option on every decision: three acts as a chain (plan in the learned model, learn a policy from it, fit it for the task), the source's own figures restored, eight boxes, the lit ladder as tracker, the heater with its model unknown, the appendix and the two extension sections dissolved
- [Ch 12 rework plan — offline RL as a chain of four questions, in two 90-minute sessions](ch12-rework-plan.md) — approved and built 2026-12-02: the survey of ten courses and about eighty papers (`md/_source/ch12_survey/`), six research streams from early to latest tied to Lectures 5–6, the heater with a two-shift log, the slice and the plane as the two figure formats, six boxes, a six-plate ladder, seventeen cards; the "As built" sections hold the verified numbers and the lessons (why the thin log must stay, which sweep the failure figure draws, CQL in actor-critic form)
- [Ch 11 widget review — what each experiment is for, and how to make it sayable](ch11-widget-review.md) — 2026-11-30, proposals only: the six computed demos each cut to one message, one panel, one dial, one number; one heater slide up front; the cluster picture as Act 1's one figure format; two honesty fixes (slide 16's "re-planned" is one step from the measured state; slide 50's speed-up is extra updates unless the learner goes online)
- [Plain sentences: subject, verb, then the rest](plain-sentences.md) — 2026-11-30, from the Ch 11 fan caption: short sentences, subject and verb together, no stacked phrases or inverted syntax; Ch 11 fan fixed, the rest not swept
- [One colour code for the heater pictures](figure-colour-code.md) — green the data, blue the model and its plan, red the truth and the gap; 2026-11-30, from the cluster slide's green-then-red p_{π_f}
- [Midterm project — a two-week take-home in the Assignment 1 form](midterm-project.md) — what it asks, the decisions behind v2.0–2.2, due 2026-11-02 10:00 KST, and the rules for editing it before the deadline

The agent brief for building a whole chapter is `md/_AGENT_BRIEF.md`; the handoff chain is
`md/_CHAIN.md`; the markdown schema is `md/_SCHEMA.md`. Start from `CLAUDE.md` at the repository
root.
