# The whole-course pass — every rule settled on one chapter, applied to all (planned 2026-11-30)

*Written at the professor's request on 2026-11-30, the day of the Ch 11 lecture: "after today's
class I will update all the lecture material at once; collect the principles that came out of the
partial work and the places where the whole has to be made consistent with them, together with
the ways we discussed for improving the slides and the flow." Part A is the rule book, Part B is
where each chapter stands against it (measured on 2026-11-30), Part C is the backlog in the order
to do it, Part D is the procedure per chapter. Nothing here is applied yet.*

## A. The rules, as they were settled

Each rule names the chapter it came from and the note that carries its history. The *feedback*
notes override an agent's own taste.

### A1. The flow: acts fall where the problem changes
A chapter is a chain of problems. Each act is forced by the problem the previous act leaves,
and the opening slide names the problem the chapter exists for (the wall opens Ch 10, the two
set-aside models open Ch 11). No act scheme is imposed from outside, no "map openers", and no
tracker that does not move: a tracker slide earns its place only when the thing it tracks changes
on that slide. Ch 10 (2026-11-23) and Ch 11 (2026-11-28) were cut this way; Ch 11's Act 1 was
re-cut on 2026-11-30 as "a first answer, then a second answer".
Notes: `ch10-rework-plan.md`, `ch11-rework-plan.md`.

### A2. Titles say what the slide says (2026-11-30)
A title is the sentence the slide stands for; so are the paper card's three lines and the
keypoint. No bill, ledger, tax, detour, teacher, hazard, lit map, "what we hand on". A figure may
keep its own name in its caption (the staircase, the fan, the ladder); the title does not lean on
it. The reader must not interpret text and infer the meaning.
Note: `direct-titles.md`.

### A3. A slide is a picture plus one key sentence; density is measured (2026-11-29)
Too many fonts and too many words per slide hide the one point. A card slide is the card, one
formula with one red token, and a two-line keypoint; the "What breaks / The change" block and
every gloss paragraph move to the presenter note. Visible words per slide (notes and widget text
excluded): a card slide near 110, a derivation under about 170, the chapter mean under 90.
Measured with `_density.mjs`. Numbers go to the presenter note, never the slide.
Note: `ch11-rework-plan.md` (density pass); memory `ie437-slide-density`.

### A4. One sentence, one line (2026-11-11)
No sentence starts mid-line and no word is stranded at a wrap; `lede`, `small`, captions and
keypoints break where the source breaks. Contrasted ideas go on separate lines, never joined by a
semicolon. Checked with `_wrap.mjs` (must read 0/0).
Notes: `one-sentence-per-line.md`, `one-idea-per-line.md`.

### A5. Label every formula block; derive in the body, one line per press; no appendix (2026-11-11)
Every formula block says what it is and where it is used before the mechanism is shown. A
derivation or a piece of theory stays in the body right after the idea it supports, revealed one
line per press, with the `\step{k}{}` macro; nothing is archived in an appendix or a backup
section. Define every symbol before it is used, in its own definitions block when a slide turns
on two or three symbols (π₀, π_f, p_π on Ch 11's cluster slide, 2026-11-29), not hidden in a
sentence. One notation per chapter, with a notation slide at the close.
Notes: `label-every-formula-block.md`, `simplify-confusing-slides.md`, `build-on-what-they-know.md`.

### A6. Formula, then algorithm box, then the moving picture (2026-11-09 and 11)
An animated procedure is preceded by its labelled update rule and an `::: algorithm` box in the
standard form: keyword column, indentation for scope, one lit update line, tricks in the footer.
Plain-prose pseudocode and the old `::: block Algorithm` panels are not accepted. The demo then
runs the box.
Notes: `formula-then-algorithm-then-demo.md`, `algorithm-box.md`.

### A7. Relations between methods: a ladder of plates (2026-11-09)
A family of algorithms is one formula on indented plates, the changed token in red, a loop arrow
per scope; it is the chapter's summary and, lit, its tracker. Ch 7 (four rungs), 8 (six), 9
(five), 10 (the Ψ_t ladder), 11 (the four versions, the three ways).
Note: `algorithm-relations-as-a-ladder.md`.

### A8. Papers serve the flow, and each one gets a card
Cite a paper only when it carries a step of the argument, never as a tour. The slide that
introduces it carries a `::: paper` card: why it is here, what it is, why it matters, one clause
each. Representative papers per research stream (Ch 5, 6).
Notes: `papers-serve-the-flow.md`, `introduce-papers.md`, `ch05-ch06-streams.md`.

### A9. One figure format per story, drawn from the source deck
Related slides share the figure the students met first; no panel appears before its concept. The
figure-free chapters are rebuilt around their source deck's own diagrams, redrawn as widgets
(Ch 7's `backup-tree` and `mdp-pictures`, Ch 10's `pg-trajectory`, Ch 11's `plan-pictures`).
Backup trees: thick blue is executed, thin red is value only read, no dashed choices. One term,
one picture: a loss built term by term gets one panel per term, revealed with it.
Notes: `one-figure-format-per-story.md`, `ch07-source-pictures.md`, `one-term-one-picture.md`;
memory `ie437-backup-tree-taken-vs-read`.

### A10. Demos show the picture: one message, one panel, one dial, one number
A demo is a literal count or a drawn example, not a derived statistic in prose. Each computed
widget carries one message, one panel, one slider and one number; the setting (the heater's band
and bend) is explained once, up front, not in every caption. The Ch 11 widget review (2026-11-30)
found none of Ch 11's six demos meeting this yet.
Notes: `demos-show-the-picture.md`, `examples-as-pictures.md`, `ch11-widget-review.md`.

### A11. The running system and the names
One system runs through a chapter and across the control chapters: the heater of Lectures 9, 10
and 11, with its model known, then unknown. Names are the course's own and stay fixed: "Way",
not "Route", for the alternatives of a method (settled in Ch 11; Ch 10 still says Route);
"Version n" for a loop changed one line at a time; "Act" for the chain of problems.
Notes: `ch09-rework-plan.md`, `ch11-rework-plan.md`.

### A12. Prose and QA
English, British spelling, prose over bullets, no exclamation marks. Before a chapter is called
finished: build, `_wrap.mjs` 0/0, `_density.mjs`, the full QA walk (every press: nothing past
the footer, no overlapping blocks, no console error), then the visual look at the slides that
changed. A student-comprehension read by a fresh agent (define before use, one notation, the
demo runs the box) closed Ch 8, 10 and 11.
Note: `qa-visual-pass.md`.

### A13. Plain sentences: the message comes through at once (2026-11-30)
Every caption, keypoint and lede is a short engineer's sentence: subject and verb next to each
other, then the rest. No stacked noun phrases, no trailing participles, no fronted or inverted
syntax, no figure of speech standing in for the thing. What does not fit in two plain lines
moves to the presenter note. The professor's words when he started the pass (2026-11-30): the
message of every slide must come through intuitively and clearly; sentences as simple and clear
as possible; no complex sentence forms. Ch 11 was swept the same day (39 lines); no other chapter.
Note: `plain-sentences.md`.

## B. Where each chapter stands (measured 2026-11-30)

Counts from the markdown and the built html. "chain" = rebuilt as a chain of problems with source
figures (A1, A9); "cards" = `::: paper` cards against slides whose subtitle cites a paper (A8);
"boxes" = `::: algorithm` boxes, with old `::: block` panels in brackets (A6); "appendix" = an
appendix or backup section still present (A5); "wrap" = `_wrap.mjs` blocks with a sentence
starting mid-line / orphan lines (A4); "words" = mean visible words per slide, max, and slides
over 110 (A3); "figurative" = titles found by a word search for metaphor words (A2), a lower
bound.

| chapter | slides | chain | cards / cited | boxes (old) | appendix | wrap | words mean / max / >110 | figurative titles |
|---|---|---|---|---|---|---|---|---|
| Ch 0 Introduction | 68 | no | 1 / 1 | 0 (0) | no | 0 / 0 | 55 / 144 / 3 | none (pass 2026-12-09) |
| Ch 1 Optimisation | 87 | no | 2 / 2 | 1 (0) | no | 0 / 0 | 76 / 143 / 15 | none (pass 2026-12-09) |
| Ch 2 Bayesian statistics (2026-12-09) | 89 | no (sections kept, F4) | 0 / 0 | 0 (0) | no | 0 / 0 | 60 / 132 / 2 | none |
| Ch 3 Bayesian networks (2026-12-09) | 110 | no (acts kept, F4) | 0 / 0 | 0 (0) | no | 0 / 0 | 54 / 134 / 7 | none; the wall, the catch and the seed are gone |
| Ch 4 Bayesian optimisation (2026-12-09) | 94 | no (acts kept, F4) | 8 / 8 | 1 (0) | no | 0 / 0 | 81 / 162 / 24 | none; Wall 1–3 kept with plain right halves (F7) |
| Ch 5 Surrogate design (2026-12-09) | 71 | streams | 11 / 12 | 5 (0) | no | 0 / 0 | 75 / 161 / 12 | none |
| Ch 6 Generative design (2026-12-09) | 94 | streams | 17 / 13 | 1 (0) | no | 0 / 0 | 86 / 179 / 26 | none; inverse map kept as a term |
| Ch 7 MDP and DP | 59 | yes | 0 / 0 | 3 (2 quotations) | no | 0 / 0 | 73 / 221 / 8 | swept 2026-12-01; strip as Ch 11 |
| Ch 8 Value-based RL | 76 | yes | 4 / 3 | 7 (1 statement block) | no | 0 / 0 | 67 / 227 / 6 | swept 2026-12-08; act-map slides removed, map once on the route |
| Ch 9 Optimal control | 54 | yes | 2 / 2 | 4 (0) | no | 0 / 0 | 72 / 233 / 8 | swept 2026-12-08; act-map slides removed, Fact and Theorem as labelled paragraphs |
| Ch 10 Policy-based RL | 78 | yes | 8 / 5 | 7 (0) | no | 0 / 0 | 89 / 175 / 25 | swept 2026-12-01; Way; strip as Ch 11 |
| Ch 11 Model-based RL | 76 | yes | 12 / 13 | 10 (0) | no | 0 / 2 | 93 / 172 / 28 | swept 2026-11-30 |
| Ch 12 Offline RL | 43 | no | 0 / 2 | 0 (3) | yes (Backup 1–4) | 80 / 9 | 107 / 231 / 19 | escape hatch, the disease, fence, the dial, the tour and the face, the price of the family |
| Appendix Probability | 33 | — | 0 / 0 | 0 (2 quotations) | no | 0 / 0 | 76 / 156 / 9 | swept 2026-12-01 |

Ch 11's two orphan lines and Ch 9's one block were read on a working tree that another
session was editing (the widget review being applied); they belong to that work, not to the
committed decks.

Density reads against A3: only Ch 0, 2, 8 and 9 have a mean under 90, and Ch 11 itself, after
its density pass, still has 28 slides over 110 (its derivations and card slides), so A3 is a
whole-course job including the chapters already rebuilt.

Trackers that may not move (A1): Ch 8 and 9 each have four "Act n on the map" slides and a
"Where we are" opener; Ch 1, 3, 4, 5, 6, 10, 12 have two each. Ch 10's rule rejected map openers
and static trackers; whether the Ch 8/9 act slides stay is a decision for the professor (they
were accepted on 2026-11-11 and 15, before the Ch 10 rule).

## C. The backlog, in the order to do it

1. **Ch 12 Offline RL — the next lecture, and the furthest behind.** Figure-free, no paper
   cards, no algorithm boxes, three old block panels, four Backup slides and three
   appendix-like closers, seven figurative titles, two trackers. Rebuild to the Ch 7–11 recipe
   (A1, A5–A9): the chain of problems (the log is fixed, so a wrong value can no longer be
   checked), the source deck's own figures redrawn, TD3+BC / CQL / IQL / OPE as boxes on one
   ladder, the heater's log through the acts (the "Temperature thread" slides already exist),
   the Backups dissolved into the body. Needs the source PDF (`lecture_slides/`, not in the
   repository). On 2026-11-30 `lecture_slides/` on the authoring machine held decks 0–10 only,
   so the Offline RL source is missing there too; the professor has to supply it before this
   item can start.
   **2026-12-02:** unblocked. The professor supplied two reference decks (reference only) and
   set the direction: research streams from early to latest papers, tied to Lectures 5–6, two
   90-minute sessions. The plan is `ch12-rework-plan.md`; it replaces this item.
   Built the same day, both sessions; see the plan's "As built" sections. Table B's Ch 12 row is
   out of date: 77 slides, a chain of four questions, 17 cards, 6 boxes, no appendix, wrap 0 / 0,
   mean 89 visible words after the review.
2. **Ch 10 — the last chapter in the old card format.** Density pass (A3: the "What breaks /
   The change" blocks to the notes), Route → Way (A11), titles (A2: the debt and the hand, the
   wall argued twice, the honest detour, what we hand on), then wrap and the walk.
3. **Ch 8 and Ch 9 — titles and density.** The tax, the ledger, the price, the hazard, the map
   filled (A2); density measured (A3); Ch 9's two old block panels (A6); decide the "Act n on
   the map" slides (A1).
4. **Ch 7 — the three `::: block Algorithm` panels to `::: algorithm` boxes** (A6) and the two
   other blocks; titles (the road ahead, the coin); density.
5. **Ch 0–6 and the probability appendix — the pre-RL half, never passed.** Per chapter: the
   wrap detector (A4; hundreds of blocks each, mechanical but large), the appendix dissolved into
   the body or deleted (A5), old block panels to the current containers (A6), paper cards where a
   paper is cited (Ch 4's six, A8), density (A3), figurative titles (A2; Ch 4's Wall 1–3 and
   Ch 1/3's walls are one device across the course and need one decision), trackers (A1). Ch 5
   and 6 already have cards and streams; Ch 2 and 3 are the largest decks and will take the most
   mechanical work.
6. **Ch 11 — the widget review's proposals** (A10): six demos to one message, one panel, one
   dial, one number; one heater slide up front; the cluster picture as Act 1's one figure
   format; the two honesty fixes (slide 16 "re-planned", slide 50's speed-up). Proposals in
   `ch11-widget-review.md`.
7. **Cross-chapter consistency, once the chapters are done:** the heater's symbols and the band
   identical in Ch 9–11; "Act", "Version", "Way" used the same way everywhere; one notation
   slide per chapter; the lecture-numbering drift (`html-lecture-notes-plan.md`); the stale
   `tests/paper-selection.mjs` headings, or delete the test.

## D. The procedure per chapter

1. Read the chapter's rework note if it has one, then the markdown end to end.
2. Titles first (A2), then the cut (A1), then the slides (A3, A5–A9), then the demos (A10).
3. `node build.mjs chNN --no-pdf`; `node _wrap.mjs html/chNN_*.html` to 0/0;
   `node _density.mjs html/chNN_*.html` (mean under 90, cards near 110).
4. The QA walk (`_qa11.mjs` adapted to the chapter; every press) and the visual look at the
   changed slides.
5. A student-comprehension read by a fresh agent for the chapters cut anew (Ch 12, Ch 10).
6. Update the chapter's note and this table in the same commit; commit per chapter when the
   professor says so; a push redeploys the site.

## E. The pass started (2026-11-30)

The professor opened the pass on the evening of the Ch 11 lecture with two sentences: apply
the Ch 11 principles to every other section; the message must come through intuitively, the
sentences as simple and clear as possible (A13). The work was split by chapter across parallel
sessions in one working tree, each touching only its own chapters' markdown and widgets and
committing only when asked: Ch 10, then Ch 7 and the probability appendix, in the session that
ran the Ch 11 work; Ch 8 and 9, Ch 4–6, Ch 0–1 and Ch 2–3 in four sessions of their own. Ch 12
waits for its source PDF (item C1). Each session appends to its chapter's note and replaces its
own row in the table above.

Done in the first session by 2026-12-01, committed on 2026-12-02 when the professor asked: Ch 10
(`ch10-rework-plan.md`), Ch 7 (`ch07-source-pictures.md`) and the probability appendix, which has
no note of its own. The appendix pass: the Appendix section dissolved (its reading guide now sits
in the Closing before the standout); the two figurative titles ("the estimator's wall", "the toolbox
map") and two others made direct; every two-sentence paragraph, caption and keypoint split into one
sentence per line or rewritten as one sentence (47 flagged blocks to none); the Chapter 4 numbers
of the Property 4 slide and the Monte Carlo event probability moved to notes; `mc-estimator` and
`variance-split` readouts given line breaks; the two law blocks stay as `::: block` because they
are statements, not algorithms. Density 85 → 76 mean, 198 → 156 longest. The walks: Ch 10 83
slides and Ch 7 64 slides, 0 flagged, 0 console errors; the appendix 39 slides, 0 errors, one
overflow on the closing table (nine rows did not fit), fixed by merging the two sampling rows.

## F. The second pass: every chapter, and every sentence (planned 2026-12-08)

*The professor's instruction on 2026-12-08: take the principles and the way of writing settled on
Ch 10, 11 and 12 and apply them to every chapter from Ch 1 to the end; above all fix the
sentences, which are long, complex and oddly ordered. A sentence is direct: subject, verb,
object. Colloquial phrasing, complex inversion and elision are excluded. Nothing of this part is
applied yet; Parts A to E stand, and this part sharpens A13 and reorders Part C.*

### F1. What the first pass left

Done and committed: Ch 7, Ch 10, the probability appendix (4635cbd, 2026-12-02), Ch 11
(2026-11-30 to 12-02) and Ch 12 (built anew, 2026-12-02 to 12-07). The four sessions proposed
for Ch 8–9, Ch 4–6, Ch 0–1 and Ch 2–3 never landed: nothing of them is in the history and the
tree is clean. So the pre-RL half (Ch 0–6) stands exactly as Table B measured it, and Ch 8 and 9
still carry their figurative titles, old block panels and "Act n on the map" slides.

The plain-sentence sweep of Ch 11 touched 39 caption and keypoint lines. Body paragraphs,
ledes, `small` asides, quiz explanations, paper-card cells and table cells were not read for
sentence form in any chapter. The second pass reads every visible sentence.

### F2. The sentence contract (A13, made checkable)

The professor's words: 문장은 주어 동사 목적어 등 직설적이고 direct한 문장이어야 한다; 구어체나
복잡한 도치나 생략이 많은 문장은 배제하라. As rules an agent can apply and a script can count:

- **S1 Order.** Subject, verb, then object or complement, in that order, with the subject and
  verb next to each other. The main clause comes first. A condition may lead only when it is
  short (about five words, "If the problem is infeasible, …"); a longer one follows the main
  clause or becomes its own sentence. No fronted object or complement ("Prior in, posterior
  out", "a bend its class cannot draw, it cannot doubt").
- **S2 One claim.** One claim per sentence, about twenty words, never more than twenty-five.
  One sentence per source line (A4). Two claims are two sentences, each with its own subject.
- **S3 No joins.** No em-dash inside a sentence. No semicolon in prose: the two clauses become
  two sentences. This tightens A4, which allowed a semicolon between two short clauses; the
  semicolon stays only inside a formula-like list. A colon introduces a list or a formula, never
  a second clause.
- **S4 No fragments.** Every sentence has a finite verb. "Model-based — the objective,
  constraints, transition and dynamics are given" becomes "A model-based problem gives the
  objective, the constraints and the dynamics". Exceptions: the keyword column of an algorithm
  box, table cells, legends, axis labels, the notation list, and a title's left half (see S7).
- **S5 No asides.** No parenthesis inside a sentence, no trailing participle, no afterthought
  tail ("— and that is the catch", ", which is why BO could afford to seek uncertainty"). The
  aside is its own sentence or moves to the presenter note.
- **S6 No colloquial or figurative phrasing.** Gone: "worth naming", "the one to remember",
  "nothing to check", "a solver loves", "the catch", "the trick", "indeed", "that is what data
  buys", "is born", "all the way down", "at heart", rhetorical questions in body text (quiz stems
  excepted), and asides addressed to the reader ("you have only data" becomes "only data is
  given"). Say the thing, not a picture of it (A2, A13).
- **S7 Titles.** A title states the slide's claim (A2). The course's title form "topic — claim"
  stays, and its right half is a plain sentence or a plain noun phrase that a reader can take
  literally ("The wall — a joint distribution is exponentially large" passes; "Every
  distribution is a Bayesian network — and that is the catch" does not).
- **S8 Where the rest goes.** What does not fit in plain sentences moves to the presenter note
  (A3). The note is also written in plain sentences, but it may run to a paragraph and it is not
  measured.

Scope: every visible string, which is titles and subtitles, `lede`, body, `reveal`, `small`,
`keypoint`, widget and figure captions, quiz stems, options and explanations, `paper` cells,
table cells, algorithm-box footers, closing and standout lines.

Examples from the unswept chapters, rewritten under the contract:

| chapter | as it stands | under the contract |
|---|---|---|
| Ch 0 | The blue band collapses like 1/√n — that is what data buys. | Data narrows the blue band at the rate 1/√n. |
| Ch 0 | Data-driven — you have only data. | A data-driven problem gives only data. |
| Ch 1 | Two degenerate cases worth naming: p* = +∞ if the problem is infeasible (no x satisfies the constraints), and p* = −∞ if it is unbounded below. | Two cases are degenerate. The problem is infeasible when no x satisfies the constraints, and then p* = +∞. The problem is unbounded below when the cost has no floor, and then p* = −∞. |
| Ch 1 | The epigraph form is the one to remember: every convex problem can be written with a linear objective, because the difficulty pushes into the single constraint f(x) ≤ t. | The epigraph form matters most. It writes every convex problem with a linear objective. The one constraint f(x) ≤ t carries all the difficulty. |
| Ch 2 | Prior in, posterior out. The likelihood tells us how to reweight the candidates. | The prior goes in and the posterior comes out. The likelihood reweights the candidates. |
| Ch 3 | Every distribution is a Bayesian network — and that is the catch (title) | Every distribution is a Bayesian network — the graph alone saves nothing |
| Ch 5 | Online, an over-rated point is queried, found wanting, and the model repairs itself — which is why BO could afford to seek uncertainty. | Online, the loop queries an over-rated point and sees its true value. The model then corrects itself. That is why BO could afford to seek uncertainty. |
| Ch 5 | The faint curve is the true f — drawn so that we can watch; the optimiser never sees it. | The faint curve is the true f. We draw it to watch, and the optimiser never sees it. |

### F3. Where the sentences stand (measured 2026-12-08)

`_sentences.mjs` (scratch, at the repository root, ignored) reads a chapter's markdown, drops
the presenter notes, maths, tables and widget parameters, splits the rest into sentences and
counts the signals of the contract. Shares are of all visible sentences. "dash" = an em-dash
inside the sentence (titles included, so the title form inflates it); "semi" = a semicolon;
"front" = a fronted subordinate clause or participle; "colloq" = a hit on the colloquial-phrase
list (a lower bound).

| chapter | sentences | mean words | > 20 words | dash | semi | front | colloq |
|---|---|---|---|---|---|---|---|
| Ch 0 | 354 | 10.7 | 1% | 14%, titles only | 0% | 2% | 0 |
| Ch 1 | 636 | 10.5 | 0% | 8%, titles only | 0% | 2% | 0 |
| Ch 2 (2026-12-09) | 548 | 9.7 | 0% | 12%, titles only | 0% | 2%⁴ | 0 |
| Ch 3 (2026-12-09) | 616 | 9.8 | 0% | 15%, titles only | 0% | 5%⁴ | 0 |
| Ch 4 (2026-12-09) | 611 | 11.1 | 2% | 12% | 0% | 4% | 0 |
| Ch 5 (2026-12-09) | 448 | 11.4 | 2% | 10%, titles only | 0% | 4% | 0 |
| Ch 6 (2026-12-09) | 609 | 11.6 | 1% | 5%, titles only | 0% | 2% | 0 |
| Ch 7 (swept 2026-12-08) | 344 | 11.7 | 6% | 0% | 0% | 1% | 0 |
| Ch 8 (swept 2026-12-08)³ | 374 | 11.9 | 6% | 0% | 0% | 4.5% | 0 |
| Ch 9 (swept 2026-12-08)³ | 259 | 12.0 | 2% | 0% | 0% | 4.6% | 0 |
| Ch 10 (swept 2026-12-08) | 476 | 12.9 | 8% | 0%¹ | 0%² | 3% | 0 |
| Ch 11 (swept 2026-12-08) | 545 | 13.3 | 8% | 0% | 0% | 2% | 0 |
| Ch 12 (swept 2026-12-08) | 470 | 14.7 | 15% | 0% | 0%² | 3% | 0 |
| Appendix (swept 2026-12-08) | 234 | 11.5 | 4% | 0% | 0% | 1% | 0 |

The five swept rows are measured differently from the rest, and the difference matters.
`_sentences.mjs` toggles its maths state only on a line that starts with `$$`, so a block that
closes with `\end{aligned}$$` on its own line leaves it in maths mode until the next block opens,
and whole runs of prose go uncounted. The swept rows come from `_s3flag.mjs` (scratch, at the
root), which fixes that, leaves out table cells, and does not count the title form "topic — claim"
as a dash. Read with it, the five decks before the sweep had: Ch 7 311 sentences, 16 over 25
words, 29 dashes, 5 semicolons, fronted 8%; Ch 10 455, 11, 40, 35, 9%; Ch 11 472, 44, 4, 90, 6%;
Ch 12 466, 6, 0, 28, 10%; the appendix 214, 13, 14, 3, 15%. After the sweep no swept deck has a
sentence over 25 words. ¹ Nine en-dashes remain inside compound names (actor–critic,
bias–variance, Ornstein–Uhlenbeck, pp. 86–87). ² Semicolons remain only between two formula
actions inside an algorithm-box line: nine in Ch 10, two in Ch 12. ³ Ch 8 and Ch 9 are read with
`_s89.mjs` (scratch, at the root), the same fix as `_s3flag.mjs`; before the sweep they had
Ch 8 349 sentences, 23 over 25 words, 22 dashes, 44 semicolons, fronted 8.6%, 12 colloquial;
Ch 9 254, 5, 16, 25, 9.4%, 4. The fronted residue is gerund subjects, quiz options that answer
"Because …", and short conditions inside derivation lines.

Two readings. First, the mean sentence is not long anywhere; the fault is form, not length: a
fifth to a third of the sentences in Ch 0–6 are joined by a dash, and one in six opens with a
subordinate clause. Second, the chapters already passed (Ch 7, 10, 11, 12) are not clean under
the contract either: Ch 11 has the longest sentences and the most semicolons, because the first
sweep read only captions and keypoints. The second pass therefore covers all fourteen decks,
with a lighter hand on the rebuilt ones.

Targets per chapter when it is called done: no dash inside a sentence (the title form apart),
no semicolon in prose, no sentence over twenty-five words, no hit on the colloquial list,
fronted clauses under five per cent; `_wrap.mjs` 0/0; `_density.mjs` mean under 90.

### F4. The work per chapter

Three kinds of chapter, three scopes:

1. **Ch 0–6, never passed: the full rule book plus the sentence contract.** Per chapter, in
   this order: titles (A2, S7); the appendix dissolved into the body or deleted (A5); the old
   `::: block` panels to `::: algorithm` boxes or plain blocks (A6: Ch 1 has four, Ch 0 three);
   paper cards where a paper is cited (A8: Ch 4's six slides; Ch 5–6 already have cards);
   trackers that do not move (A1: two per chapter, "Where we are" and "Learning route"; the
   decision is the professor's, see F6); then every sentence (S1–S8), which also delivers A4
   and most of A3 because glosses and asides leave the slide; then wrap, density, the walk.
   The structure of these chapters is not re-cut: they keep their acts and their figures, which
   the professor accepted; only Ch 4's "Wall 1–3" device is a decision (F6).
2. **Ch 8 and 9: the backlog items C3 plus the contract.** Titles (the ledger, the tax, the
   price, the wall, the hazard), Ch 9's two old block panels, the "Act n on the map" slides
   (F6), then every sentence.
3. **Ch 7, 10, 11, 12 and the appendix: the contract only.** Every visible sentence read once
   under S1–S8, nothing structural. Ch 12 first among these if its lecture is still ahead.

A chapter's sentences are rewritten in the markdown by hand, slide by slide, with the slide's
picture in view, never by search-and-replace: the same dash is sometimes a title form, sometimes
a join, and the rewrite must say what the slide means. The detector counts, it does not edit.

### F5. Order and split

Stage 1, four sessions in one working tree, one chapter pair each, the rules of
`ie437-two-sessions-one-tree`: Ch 0 and 1; Ch 2 and 3 (the largest decks, the most mechanical
work); Ch 4 (its own session: the GP derivations and the six paper cards); Ch 5 and 6 (cards
and streams exist; the most dash-joined prose of the course). Stage 2: Ch 8 and 9 in one
session. Stage 3: the contract-only sweep of Ch 7, 10, 11, 12 and the appendix, one session.
Stage 4: cross-chapter consistency (C7): the heater's symbols, "Act / Version / Way", one
notation slide per chapter, the stale paper-selection test.

Each session touches only its chapters' markdown and widgets, never the engine, stages only its
own files, commits only when the professor asks, appends to its chapter's note and replaces its
rows in Tables B and F3. A fresh-agent comprehension read (A12) closes each Stage 1 chapter.
The procedure of Part D applies with one step added between 2 and 3: the sentence read, then
`_sentences.mjs` to the F3 targets.

### F6. Decisions for the professor before Stage 1 starts

1. **The "Wall" device.** Ch 1, 3 and 4 each title a slide "The wall — …" and Ch 4 has
   "Wall 1–3" as the frontier's structure. Under S7 the form passes when the right half is a
   plain claim; the question is whether the word stays as the course's name for a hard limit, or
   goes everywhere.
2. **Trackers.** "Where we are" and "Learning route" open every chapter of Ch 0–6; Ch 8 and 9
   add four "Act n on the map" slides each. The Ch 10 rule rejects trackers that do not move.
   Keep them as the course's opening ritual, cut them, or keep only the opener.
3. **Semicolons in A4.** S3 removes the semicolon from prose altogether. Confirm, or keep A4's
   allowance for two short clauses.
4. **Depth on the rebuilt chapters.** Stage 3 reads Ch 7, 10, 11, 12 once for sentence form
   only. Confirm that nothing structural is reopened there.

### F7. The decisions, settled (2026-12-08)

The professor approved the plan and left the four decisions of F6 to the agent's judgement
("너의 계획과 의견대로 수정하자"). They follow the pattern of Ch 11 and 12, the most recent decks
the professor accepted.

1. **The Wall device.** Ch 4 keeps "Wall 1–3". It is the accepted structure of the frontier
   section (2026-10-07), it names three literal limits, and each right half is already a plain
   claim. Everywhere else the word goes and the title states the limit. Ch 3's "The wall — a
   joint distribution is exponentially large" becomes "A joint distribution is exponentially
   large". Ch 1's "Why can the optimum stop at a wall?" becomes a title about the constraint
   boundary.
2. **Trackers.** Each chapter keeps one opener and one "Learning route" slide, as Ch 11 and 12
   do. The opener's title is a plain claim about the previous lecture ("Lectures 8 and 10 each
   built a model, then set it aside"), not "Where we are — …". The Learning route slide lists
   the chapter's questions or acts once. The "Act n on the map" slides of Ch 8 and 9 go; the
   act's question moves to the `## Act n — …` divider, and the map is shown once on the
   Learning route slide. A mid-chapter tracker stays only if its picture changes on that slide
   and the slide says what changed.
3. **Semicolons.** S3 stands: no semicolon in prose. Two clauses become two sentences. The
   semicolon survives only inside a formula or a formula-like list.
4. **Rebuilt chapters.** Ch 7, 10, 11, 12 and the appendix get the sentence contract only.
   Nothing structural is reopened; a slide that overflows after a rewrite is shortened, not
   re-cut.

### F8. The sessions (started 2026-12-08)

Six sessions in this working tree, each touching only its own chapters' markdown, widgets and
notes, never the engine; none commits until the professor asks. Stage 1: Ch 0+1, Ch 2+3, Ch 4,
Ch 5+6. Stage 2: Ch 8+9. Stage 3: the sentence-only sweep of Ch 7, 10, 11, 12 and the appendix.
Stage 4 (cross-chapter consistency, C7) waits until all six are done.

**Stage 3 done (2026-12-08).** Ch 12 was swept in the Stage 3 session and Ch 11, Ch 10, and Ch 7
with the appendix by three helpers of it, each on its own file; each chapter's note has the
record, and Table F3 has the rows. The appendix has no note of its own, so its record is here:
about 110 sentences rewritten, the front matter included; three new `::: note` blocks take the
chapter references of the linearity uses, the PETS per-member variance remark and the KL asymmetry
numbers; the sample counts 339 / 74,000 / 3.4 million joined the `mc-estimator` note; titles
"Conditioning, in your hands" → "Gaussian conditioning — the slice at the observed value", "Where
Property 4 did the work" → "Property 4 gives three results of the course", "sample here, answer
about there" → "draw from one distribution, estimate under another", "the workhorse" → "the
most-used distribution", and the standout "The course rests on an expectation and a Gaussian."
Wrap 0 / 0, density 75.8 → 72.4 mean, walk 39 slides and 47 presses with 0 flagged and 0 console
errors. All five decks: wrap 0 / 0, walks clean (Ch 12 keeps the committed deck's three flags on
untouched maths, slides 32, 37 and 61), nothing committed.

**Ch 4 done (2026-12-09).** Stage 1's Ch 4 session rewrote every visible sentence slide by slide
under S1–S8, in the markdown and in the readouts of the thirteen Ch 4 widgets. The opener is "Lectures
2 and 3 built a belief but never used it to choose"; the acts were not re-cut and the GP
derivations stay in the body. The appendix and the extensions section are dissolved: the EI closed
form became a stepped slide after EI, the bandit toolkit a table in Act 4, the multi-output slides
the end of Act 2, Computing EHVI a slide after HVPI, the GP-and-network table a frontier slide, the
reading guide the Closing; backups 1 and 2 and the computational exercises went to notes. The old
`::: block` became a reveal keypoint, and a new `::: algorithm` box "Bayesian optimisation with
expected improvement" follows the BO loop. Eight slides got `::: paper` cards (the three inner
solvers, EGO and Snoek et al. in one card per column, Gardner et al. 2014, Gómez-Bombarelli et al.
2018, DiBO); the citation and venue moved to the `sub:`, page references to the notes. Walls 1–3
keep their names with plain claims on the right; the frontier section heading lost its "Frontier
—" lead, which the build doubled in the kicker. Numbers on prose slides went to the notes. Engine
untouched; two widgets gained a `scale` option (`acq-optimisers`, `ucb-heater`) that shrinks their
drawings by CSS on the slides that also carry a paper card. Measured: sentences 611 with the
fixed counter, 0 prose semicolons, 0 colloquial hits, no dash inside a sentence, fronted 4%, no
sentence over 25 words (the five flagged are the Way A / Way B tracker's HTML); wrap 0 / 0 from
151 / 26; density mean 81.5 from 103, max 162; walk 94 slides, 0 console errors, nothing past the
footer, no overlap. Accepted flags: slides 21 and 66 have 3–5 px of fill scrollHeight with every
block inside the fill, and the four `flowloop` slides report the engine's return-arrow label (18
px) under the fourth check. The shared `_sentences.mjs` leaves maths mode only on a line that starts
with `$$`, so a display block whose closing `$$` ends a line of maths silences the rest of the
chapter (Ch 4: 455 against 611, and 220 before the pass); `_sentences04.mjs` carries the one-line
fix, and the F3 rows of other chapters may be undercounts.

A fresh-agent comprehension read (F5) found seven errors and twelve minor points; all arithmetic on
the slides checked out. Fixed:
- **Acquisition symbol.** One letter named the acquisition as A(x), a_t and A_t, the bandit action and
  action set, and the non-dominated region. The acquisition is now α(x), α_t throughout, in the
  markdown and in the `acq-optimisers` and `ucb-heater` labels (α kept in lower case inside the
  upper-case widget bars). a_t is the bandit action only, the action set is 𝒜, and A(P) is the
  region only. The bandit step became η_k = 1/(k+1), the same letter as the ascent step.
- **Test input against optimum.** x* and f* were both the GP test input of Act 2 and the optimum.
  Act 2 now writes the test input x̃, f̃ and k̃, and the regret subtitle defines f* = max f.
- **PI keypoint.** "An uncertain large gain scores at most ½" regained its condition: whose mean
  does not beat f⁺.
- **Constraint threshold.** The threshold λ clashed with the length scale; it is c_max in the
  markdown and in `constrained-ei`. The CMA-ES slide now says that its λ, μ and σ are CMA-ES's
  own symbols.
- **`acquisition-zoo`.** The demo applied the margin ξ to EI, which the table gives no margin; EI
  is now computed without ξ, and "valley" became "gap".
- **Definitions before use.** f⁺ and Φ are defined on the PI slide and φ on the EI slide, and I(x)
  is defined at the constrained-EI slide instead of being recalled with f(x⁺).
- **Fitting-the-kernel slides.** They said a short λ keeps the data fit near 0, which the widget
  contradicts; they now say the fit peaks at a moderate λ and falls beyond it.
- **Minor points.** The algorithm box uses x_{t+1} like the other slides and says that the demo
  holds the hyperparameters fixed. The greedy slide quotes the first fit. The CMA-ES formula lost
  c_m and the index k. DiBO uses κ and ensemble parameters ω. Deep kernel learning uses h_θ. The
  MOBO arguments drop r, and the product density is written with 𝒩. ICM names D. The prior vector
  uses m and s₀. The budget is tens to a hundred. Two paper cards, Wilson et al. and Gardner et al.,
  say what the paper adds.

Left as they are:
- the heater thread's x for the room error, which is the course-wide state of that thread;
- c reused as cost, context and constraint on separate slides;
- C_μ against C^{(g+1)} in CMA-ES.

After the fixes: wrap 0 / 0, density mean 82.8, fronted 4%. The walk is unchanged: 0 console
errors, nothing past the footer, the same accepted flags.

Stage 4 (C7) added the closing notation in Ch 11's format, before the Reading guide. About 100
symbols did not fit one table of single-line rows, so there are three slides, cut at the acts:
"Notation — the symbols of Acts 1 and 2", "… of Act 3 and the bandit" and "… of the extensions and
the frontier". Each `::: note` names the clashes to say aloud: the GP's σ against CMA-ES's, μ and
λ, f⁺ against f* and f̃, K, u, m, N, r, c, β, B, ε and ρ, and the minimisation of the MOBO
section. The deck now has 97 slides; wrap 0 / 0, and the walk adds no flag.

**Ch 0 and Ch 1 done (2026-12-09).** One session rewrote every visible sentence of both chapters
under S1–S8, slide by slide, in the markdown and in the visible strings of eight widgets
(`opt-ontology`, `course-cube`, `ai-vs-decision`, `given-ledger`, `kkt-wall`, `kkt-point`,
`trust-region`, `convex-watershed`; `course-cube` and `convex-watershed` are also used by Ch 12 and
Ch 11, whose text there was not touched). Ch 0: the opener is "The course asks one question — how to
decide well under uncertainty", with a Learning route; the appendix is dissolved into the body (the
five Case A and three Case B slides after their category, the research outlook after the Kool slide);
the reading guide is deleted; the three old blocks became reveal text or keypoints; the Kool et al.
slide has a `::: paper` card; source-deck page numbers moved from the subtitles to the notes; the
four case titles lost their ①②③ numbers, which collided with the category badges. Ch 1: the opener
is "Lecture 0 named the decision, and this lecture writes it as mathematics", with the tracker and a
Learning route; the modelling extensions are dissolved into Act 2, the wall slide is "An active
constraint stops the optimum on its boundary", the KKT proof backup went to a note, the general
Lagrangian backup and the reading guide are deleted, the SCP backup became the `::: algorithm` box
"Trust-region SCP" (grow test r > 0.75 as in the widget), the full wind-farm case and the
optimisation-layer and heater-placement slides moved into Act 4; OptNet and ICNN have paper cards.
A fresh-agent comprehension read found real errors, now fixed: Ch 1's duality text said a dual point
bounds "the distance to the optimum", the OptNet keypoint ran the training signal forward, and the
chapter used undefined acronyms (MARL, GNN, ICGNN, CMA-ES, MAPE, BO, MPC, OCP, KPI) and colliding
indices in the wind farm (speed and direction bins are now a and b, the spacing vector δ_ij); the
efficiency of the wind farm is now defined. Measured with the fixed counter `_sent01.mjs`: Ch 0 354
sentences, Ch 1 636 (the shared counter saw 394 for Ch 1, the bug noted under Ch 4); no prose
semicolon, no dash inside a sentence (the dash share is the title form), no sentence over 25 words,
0 colloquial hits, fronted 2%; wrap 0 / 0 for both (from 17 and 27 flagged during the pass); density
mean 55 and 76; walks of 67 and 86 slides at every press with nothing past the footer, no overlap,
no shrunk column and 0 console errors. Open points for the professor: Ch 0 calls Lectures 1–3
category ① (the professor's table) and the text now agrees with it, but the parts table still makes
Part II Ch 2–4; "OI Factory" and "SILAB" are left as proper names; KKT and Slater are named in
the Learning route before Act 3 defines them.
Stage 4 (C7, 2026-12-09): both chapters end with "### Notation — the symbols of this lecture" before
the closing standouts, in Ch 11's format (Ch 0: 6 rows, including the two lineages' names for state
and action; Ch 1: 8 rows, one maths span per symbol cell so the column does not wrap); the robust and
chance constraints now write their coefficients a_i, b_i, as the LP does, so g_i, h_j stay the
standard form's functions; the notes list the clashes to say aloud; wrap 0 / 0, walks 68 and 87
slides clean.

**Ch 2 and Ch 3 done (2026-12-09).** One session rewrote every visible sentence of both chapters
under S1–S8, slide by slide, in the markdown and in the visible strings of seven widgets
(`bayes-regression`, `ch02-experiments`, `ridge-lasso-prior` for Ch 2; `factor-count`,
`explaining-away`, `inference-cost`, `influence-diagram` for Ch 3). The sections and acts were
not re-cut and no figure was replaced. Ch 2: the opener is "Lecture 1 optimised a model whose
coefficients were given" (a Lecture 1 | This lecture table), the Learning route lists the four
sections once, and keypoints such as "Prior in, posterior out." are full sentences. The appendix is
dissolved: the MLE/MAP/mean table became "Three point estimates — MLE, MAP and the posterior mean"
after the Beta(4,3) interval, the Poisson–Gamma predictive and the model check became two slides
after "One new district", the lasso corner became a slide before Experiment 12, the reading guide
moved before the closing standout, and the remaining derivations (Beta–Binomial moments, Dirichlet
predictive, completing the square) went to notes. The old `::: block` became a reveal keypoint, and
the experiment captions are Predict / Try / Explain lines. Ch 3: the opener is "Lecture 2 updated a
belief about one unknown", the Learning route is "four acts and one interlude", the Q1–Q4 act
questions are one sentence each, the wall title is "A joint distribution is exponentially large",
and "Every distribution is a Bayesian network — the graph alone saves nothing" has its literal
right half. The appendix and the extensions are dissolved: the hybrid aircraft network (five
slides) sits before Naive Bayes, structure learning after parameter learning, the AR model, changing
coefficients, the changing-model table and ARCH/GARCH before the Kalman filter, and Backup 3 became
"Many decisions — sums and maxima in the order of information" before the MDP slide; Backups 1 and
2 went to the notes of the elimination-cost and sampling slides. The `::: block.accent` "Where you
will meet this again" became a reveal small, the PhD numbers moved to the note, and the closing is
"Lecture 3 hands on structured belief with decision and utility nodes" with the standout
"Conditional independence turns an unmanageable joint distribution into a graph." Neither chapter
cites a paper that carries a step, so neither has a card (A8). Measured with the fixed counter
`_sent23.mjs` (the shared `_sentences.mjs` saw 39 of 89 Ch 2 slides and 28 of 110 Ch 3 slides,
the bug noted under Ch 4): before, Ch 2 576 sentences with 5% over 20 words, 8% semicolons, 15%
fronted and 1 colloquial hit, and Ch 3 641 with 8%, 10%, 16% and 6; after, the F3 rows. No prose
semicolon, no dash inside a sentence, no sentence over 25 words, 0 colloquial hits. ⁴ The fronted
share left is gerund nouns that the PART pattern catches ("Learning", "Filtering", "Running");
read by hand, no fronted clause remains. Wrap 0 / 0 for both (from 97 / 9 and 104 / 19); density
mean 60 and 54 (from 65 and 67), max 132 and 134; walks of 89 and 110 slides at every press with 0
console errors and no overlap. Accepted flag: Ch 3 slide 5 (the eight-row joint table, unchanged
since HEAD) reports 4 px of fill scrollHeight with every block above the footer. Several Ch 3
figure widths went down by 4–9% (cycle-dag, graph-vocabulary, three-structures, satellite-observed,
wet-grass, alarm, query-evidence, transition-counts, markov-marginal, sequential-decisions) so the
two-line keypoints fit. Fresh-agent comprehension read (F5, 2026-12-09): one fresh subagent per
chapter read the markdown, the built deck and the widget code as a student and recomputed every
number; nearly all checked out. Real errors fixed. Ch 2: the Beta-Binomial keypoint said the extra
3/49 of variance is "the uncertainty in θ"; it is the net m(m−1)Var(θ | D), since the θ term
6/49 is offset by a smaller expected Binomial variance. Ch 3: the likelihood-weighting example
weighted the three rows that had survived rejection, which counts the evidence twice and
contradicted "rejection and weighting estimate the same posterior"; the rows are now three fresh
weighted draws, and 0.493 is no longer set against 1/3 as the better number. The inference-cost
caption compared 262 144 terms with 146 multiplications (now about ten million multiplications
against 146). The elimination-cost keypoint drew "so the cost is often linear" from NP-hardness.
Four states of the `explaining-away` widget printed false verdicts (dry grass, a rise to 1.000 called
a drop, the sprinkler observed); three new branches handle them. The Kalman caption pointed at the
wrong slide. The utility-curve caption said "nonnegative money" for curves that cover losses.
Gaps closed: Ch 2 defines S and n where θ̂ = S/n first appears, Y_i = 1 for a head, B(α, β) in
gammas, α′ and β′ on the batch slide, the temperature thread's data weight (renamed κ from K, which
was also the head count) as τ₀²/(τ₀² + σ²), the regression prior on the completing-the-square
slide, a_j and r_j for the lasso coordinate step, and "the variance falls like 1/(ν + 1)". Ch 3
defines the superscript-value convention (b¹ means B = 1) and O¹ as the first test, N_ij as moves
from j to i with M̂_31 = θ̂_3|1, 𝒳_i in the many-decisions formula, and r_{t+1}. It also names the
filtering alarm as a different sensor and the rare-cause C and D as a new example, links
U¹ = U_separation, and replaces "treewidth" in the quiz answer by the largest intermediate factor.
The PhD slide now carries U_C, U_B and p(I | E, no prize), with the 174 from the prize in the
note. Left as open points: λ is still both the Poisson rate and the penalty (Experiment 11
now says "the penalty weight λ"), and Ch 3 keeps P for the Kalman covariance and for the prize.
The start-up slide's p(I | S, P) is visible only in the widget's branch rows. The factor-count
readout says "at most k parents" where each node has min(i, k). The HMM query slides use y_{1:s}
and y_{1:u} beside y_{1:t}. After the fixes, wrap is 0 / 0 for both decks, and the walks show 0
flags on Ch 2 and only the accepted slide 5 on Ch 3, with 0 console errors.
Stage 4 (C7, 2026-12-09): both chapters now end with "### Notation — the symbols of this lecture"
before the Reading guide, in Ch 11's format: eight rows of four columns, with subtitles naming
Lecture 1 (Ch 2) and Lecture 2 (Ch 3). The notes give the clashes to say aloud: λ, K and κ, b,
B and A in Ch 2; S, B, E, D, C, A, R, T, M, P, W, G, w, h_t and the superscript convention in Ch 3.
The decks now have 90 and 111 slides; wrap is 0 / 0, and the walks are clean on the new slides
(Ch 2 slide 88, Ch 3 slide 108).

**Ch 5 and Ch 6 done (2026-12-09).** One session rewrote every visible sentence of both chapters
under S1–S8, slide by slide, in the markdown and in the visible strings of their widgets. The
streams were not re-cut and no figure was replaced. Ch 5: the opener is "Lecture 4 measured every
design it chose, and this lecture can measure none", with a Learning route; the appendix is
dissolved (the offline-against-BO table opens the lecture, the tabular COMs solution and RoMA's two
stages follow their methods, the benchmark and LCOMs moved to the closing, NEMO made tractable and
the two reading guides went to notes); five new `::: algorithm` boxes (Bayesian optimisation, naive
offline optimisation, train the conservative surrogate, search the surrogate slowly, NEMO).
Widgets: `coms-tabular`, `conservative-coms`, `ensemble-alarm`, `fgm-stitch`, `ko-discrepancy`,
`lcb-flip`, `lookahead-brake`, `nml-explain`, `offline-heater`, `surrogate-exploit`, and the CH05
lines of `mbo-papers`. Ch 6: the opener is "Lecture 5 judged designs, and this lecture proposes
them", the Learning route a session | act | question table; the four act headings are plain claims
("Act 3 — a performance signal moves the coordinates or the distribution"); every title is a
literal claim ("G1 buys validity…" → "G1 gains validity…"). The appendix is dissolved: the KL-weight
backup, diffusion's ELBO as a sum of per-step KLs, the DDPM squared-error collapse, the implied
classifier of classifier-free guidance, the MINs table, the GFlowNet flow balance, the BootGen
loop and the BootGen table became body slides after the idea each supports; the three reading
guides, the VAE calculation, the families backup, score matching, the inverse-map backup, the
MINs ablation and the DDOM/BootGen numbers went to notes. The tagged CbAS equation became the
`::: algorithm` box "CbAS", which keeps the `\htmlClass{alg1..4}` tags so `cbas-ladder` still
lights one line per press; `until` sits on the `repeat` line and the citation is on the CbAS card,
so the box fits under the demo (`cbas-ladder` drawing height 180 → 162). Derivations reveal one line
per press (`\step`): the four identities, dividing by q, importance sampling, the KL tilt, the
guidance and the dial. Widgets: `manifold-search`, `forward-inverse`, `kl-direction`, `elbo-views`,
`cond-bars`, `flow-balance`, `mins-explain`, `condition-shift`, `kl-tilt`, `cbas-ladder`,
`cfg-guide`, `latent-beta`, and the CH06 lines of `mbo-papers` (its per-paper pop-ups were not
swept; the "label — gloss" SVG annotations of `gen-pictures` are kept). Measured with the fixed
counter `_sent56.mjs` (the shared counter saw 237 Ch 6 sentences before the pass): the F3 rows; no
prose semicolon, no dash inside a sentence (the dash share is the title form), no sentence over 25
words, 0 colloquial hits; the remaining paren share is figure-source captions. Wrap 0 / 0 for both
(from 66 / 46 and 80 / 24); density mean 74 and 86 (from 89 and 98). Walks of 70 and 92 slides at
every press: 0 console errors, nothing past the footer, no overlap. Accepted flags, all with every
block above the footer: Ch 5 slides 48 and 59 (13 and 9 px of fill scrollHeight) and WIDE 5 on 25,
as at HEAD; Ch 6 slides 8, 17 and 41 (9–13 px, as at HEAD), 19 and 25 (11 and 14 px, new), WIDE 22
on the maximum-likelihood display of slide 14 (as at HEAD), the CbAS box's 4 px (the engine fitting
its maths) and the `flowloop` return-arrow label on slide 75. `tests/paper-selection.mjs` (not in
CI) still expects "Reading guide —" and "Appendix —" headings in Ch 5 and Ch 6 and now fails; it
belongs to Stage 4 (C7). Fresh-agent comprehension read (F5, A12), one agent per chapter given only
the markdown, the built deck and the chapter's widget code, reading as a student. Fixed after
checking each finding against the source. Ch 5: the attacker's distribution was μ_θ, the same
letter as the predictive mean of Act 3, and is now ρ_θ in the COMs slides, the tabular solution
and the `coms-tabular` and `conservative-coms` labels; the attacker's steps are K on the COMs
slide as in the box; the COMs slide now says the toy demos keep every point the ascent passes,
which is what `conservative-coms` does; false sentences corrected (the Design-Bench card claimed
every method of Lectures 5 and 6 reports on it, the quiz said too much conservatism under-rates
every unseen design, the naive slide said the real f is not differentiable, "to second order"
was a first-order expansion, the benchmark title covered MINs and CbAS, which restrict no
surrogate); undefined symbols defined on the slide (the opener table's E, N, n, m_t, C_t and A_t
replaced by words and a_t, Q, 𝓑^π and π̂_β on the CQL slide, Opt(f_θ) on PRIME with its weight now
γ, RoMA's neighbourhood written Θ_ε(θ) and defined, LCOMs' encoder, composition and energy U_θ,
NML expanded, the label range behind NEMO's mid-range mean, T in NEMO's box, which returns
x_{T+1}); the ensemble's members are "different starts or resamples", as `ensemble-alarm`
fits them; `ko-discrepancy` names the simulator s, not η; the NEMO, Kennedy & O'Hagan and LCOMs
cards now say why the paper matters; "the source" became "the original lecture slides";
`mbo-papers` lost a wrong "slide 7" reference. Ch 6: the MINs table mixed signs in its Faces rows,
which are now all negative age, and MIN beats the dataset's best on all six tasks, not five; the
importance-sampling slide separates last round's proposal from the model being refit; the
protein slide calls the learned model the predictor, keeping "oracle" for the hidden scorer; the
CbAS box comments name N, ŷ, Q and success ŷ ≥ γ_t; the 70% keypoint was false (q puts 50% on C,
success-only weights give 70%); diffusion's ELBO defines α_t and ᾱ_t, names Bayes' rule, uses
the fixed p(x_T) and ᾱ_T; the DDPM slide states the reverse step's fixed variance and writes μ̃_t
through the noise; the tilt derivation ends with its inequality; the classifier-free slide
defines the score and why noise prediction estimates it; the KL weight slide states that the
data follow the decoder, names the eigenvalue λ, and its caption says the means collapse while
the blur widens; the classifier and BootGen's proxy are ψ, not φ; RGD's strength is w as in
classifier-free guidance; "secured validity" became "addressed"; five cards now say what the
paper does rather than who wrote it. Not changed, left for the professor: β is still both the VAE's
KL weight and the tilt's strength, w still names Jensen's variable, importance weights and the
guidance strength, 𝓛 is maximised for the VAE and minimised for diffusion, the inverse map is
f⁻¹_θ in Act 1 and g in MINs, and Goodfellow et al. and CQL carry a step without a card. After the
fixes: wrap 0 / 0 for both, the walks again 0 console errors and nothing past the footer, with the
accepted flags above; slide 77 (the tilt) sits 1 px over.
Notation slides (Stage 4, C7): Ch 5 closes with "Notation — the symbols of this lecture" and Ch 6,
whose symbols do not fit one table, with "Notation — the symbols of Session 1" and "… of Session 2",
all in Ch 11's format before the standout, every symbol shown on a slide in seven or eight
one-line rows, and the clashes above moved into their notes to be said aloud. Three clean fixes
came with them: the attacker's run count in Ch 5 is J, so M is only the ensemble size; diffusion's
ELBO writes D_KL like every other slide; the generic function of the four identities is h, since g
is MINs' inverse map. Wrap 0 / 0 for both; the three new slides fit (fill 526 / 526);
Ch 5 now has 71 slides and Ch 6 94.

### F9. Stage 4 and the close of the second pass (2026-12-09)

All six sessions finished and the main session checked their work, not their reports. Every
chapter meets F3: no dash inside a sentence, no semicolon in prose, no sentence over 25 words
(the four flagged lines in Ch 3 and Ch 12 are separate sentences joined by `<br>`), 0 colloquial
hits, fronted clauses 2–5%. `_sentences.mjs` had a bug that the sessions reported: a `$$` opening a
multi-line block was never closed, so it read only the part of a chapter before the first such
block. Fixed on 2026-12-09; the numbers here come from the fixed counter. `_sentcheck.mjs` (root,
ignored) lists what is left of dashes, long sentences and semicolons outside titles.

Stage 1 closed with a fresh-agent comprehension read for every chapter of Ch 0–6. Each read
found real errors, and each session fixed them (records above).

Stage 4, cross-chapter consistency (C7):
- **The heater.** Ch 9–12 state the same system: x' = x + u, cost x² + u², the band |x| ≤ 1.2,
  gain 0.618 undiscounted (Ch 9) and 0.588 at γ = 0.9 (Ch 10–12). Ch 9 indexes time by k, the
  later chapters by t; Ch 9's notation note says so. No change was needed.
- **Names.** "Route" is gone from every chapter. "Way" is used in Ch 4, 10 and 11. "Version n" is
  Ch 11's alone. Ch 7–10 cut by Act, Ch 11–12 by question, as settled.
- **Notation slides.** Every chapter now closes with "Notation — the symbols of this lecture" in
  Ch 11's format, before the Reading guide or the standout. Ch 4 has three of them and Ch 6 two,
  one per session. Ch 1's robust and chance constraints now use a_i, b_i, so g_i and h_j stay
  the standard form's functions.
- **Tests.** `tests/paper-selection.mjs` lost its heading-placement checks, which encoded the
  retired appendix structure. It now checks four quizzes per deck and no Appendix or Backup
  heading, and recomputes the worked-example numbers. It passes.

Final state: `node build.mjs --all --no-pdf` gives 14 decks and 1114 slides; paper-selection,
worked-examples and the static half of test:assignments pass. The browser half of
test:assignments needs Playwright's own Chromium, which this machine lacks; CI installs it. The
PDFs are older than every deck and are rebuilt by CI on the next push. Nothing is committed.

Open points for the professor, collected from the session records above: Ch 0's parts table
still places Ch 2–4 in Part II while its text calls Lectures 1–3 category ①; Ch 1 names KKT and
Slater on its Learning route slide before Act 3 defines them; the notation collisions that each
chapter's notation note lists as clashes to say aloud.
