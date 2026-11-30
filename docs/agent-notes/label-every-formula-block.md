# Label every formula block

*A formula block under a panel must say what it is and where it is used; the professor read an unlabelled L_opt block on the COMs algorithm slide as \"an interpretation from another viewpoint\" and asked for easy, intuitive explanations to be displayed*

On the Ch 5 slide "COMs as an algorithm" (2026-10-13) the bottom block — the trust-region objective $L_{\text{opt}}$ with its second-order expansion and a "trust region" paragraph — sat under the two pseudocode columns with nothing saying it *defines the `L_opt` in Algorithm 2*. The professor asked whether it was "a different-viewpoint interpretation" and said easy, intuitive explanations should be shown and explained.

**Why:** the professor lectures from the slide; a block whose role is not stated cannot be narrated, however correct it is.

**How to apply:** every display formula that follows a panel gets (1) a label or annotation tying it to the panel (`← L_opt: f̂ with a brake, next slide` inside the pseudocode), (2) underbraces in plain words ("what the surrogate says here" / "what it promises one trial step up"), and (3) a sketch or widget showing the mechanism before any second-order expansion. The fix here was a new slide "The brake — what Algorithm 2 climbs" with the `lookahead-brake` widget (flat point → steep point → the curve the search climbs). Related: [examples-as-pictures](examples-as-pictures.md), [one-figure-format-per-story](one-figure-format-per-story.md).

**2026-11-30, Ch 11 "the plan acts on the model's mean".** The professor read the three-line
error split as too thin: the step from the first line to the second was unexplained, and the
notation had to be stated inside the panel. The slide now opens its aligned block with three
zero-width rows (`&\mathrlap{\scriptstyle ...}`: the label of the block, then `X, Y, f, f̂`), so
the notation sits in the panel without widening the equation column, and the derivation walks five
presses in the textbook order: insert the truth, expand the square in full symbols, *then* name
`ε = Y − f(X)` and `δ = f(X) − f̂(X)` and rewrite the same line shorter, the cross term through the
tower rule, drop it and name the two terms. The professor's correction on the first attempt
(2026-11-30): never open with a new shorthand; write `Y, f(X), f̂(X)` in full until the moment the
substitution is made on its own press, because a definition given up front cannot be followed.
`\rlap` is text-mode in KaTeX and breaks on `\E`; `\mathrlap` is the one to use. A derivation that
a student could not reproduce from the slide is too short; the step they would miss gets its own press.
