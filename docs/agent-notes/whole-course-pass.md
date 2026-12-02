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
| Ch 0 Introduction | 61 | no | 0 / 1 | 0 (3) | yes | 69 / 6 | 62 / 166 / 9 | route, engine ×3 |
| Ch 1 Optimisation | 84 | no | 0 / 1 | 0 (4) | yes | 148 / 11 | 91 / 190 / 28 | wall, price, "Where we are — map" |
| Ch 2 Bayesian statistics | 91 | no | 0 / 0 | 0 (1) | yes | 97 / 9 | 65 / 173 / 7 | none found (coin is the example) |
| Ch 3 Bayesian networks | 105 | no | 0 / 0 | 0 (1) | yes | 104 / 19 | 67 / 217 / 23 | the wall, the catch, the seed |
| Ch 4 Bayesian optimisation | 92 | no | 0 / 6 | 0 (1) | yes | 151 / 26 | 103 / 248 / 43 | the bridge, Wall 1–3 (the frontier's structure) |
| Ch 5 Surrogate design | 69 | streams | 11 / 12 | 0 (0) | yes | 66 / 46 | 89 / 217 / 23 | none found |
| Ch 6 Generative design | 96 | streams | 17 / 13 | 0 (1) | yes | 80 / 24 | 98 / 237 / 38 | inverse map (a term, keep) |
| Ch 7 MDP and DP | 59 | yes | 0 / 0 | 3 (2 quotations) | no | 0 / 0 | 73 / 221 / 8 | swept 2026-12-01; strip as Ch 11 |
| Ch 8 Value-based RL | 75 | yes | 4 / 3 | 7 (1) | no | 0 / 0 | 67 / 225 / 8 | the ledger, the tax ×2, the price, the wall ×2, the map filled |
| Ch 9 Optimal control | 53 | yes | 2 / 2 | 4 (2) | no | 1 / 0 | 68 / 236 / 8 | the hazard, "Act n on the map" ×4 |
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
