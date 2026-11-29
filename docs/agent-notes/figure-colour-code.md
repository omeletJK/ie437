# One colour code for the heater pictures: green the data, blue the model, red the truth (2026-11-30)

**Feedback.** On the Ch 11 cluster slide ("No — the plan goes where the data is not") the professor
saw $p_{\pi_f}$ written in green on one line and in red on the next, and asked for one consistent
rule. Two were on the table: data green and the plan red, or the real dynamics blue and the gap red
as a warning. The rule settled on is the second, with blue meaning the model rather than the real
dynamics, because that is what the chapter's heater pictures already did everywhere but one line.

## The rule

| colour | meaning | on the cluster slide |
|---|---|---|
| green `#16A34A` | the data and the policy that collected it | the band, the 25 points, $p_{\pi_0}(s)$ |
| blue `#2563EB` | the model and whatever it produces | the fitted line, the plan's arrows, $p_{\pi_f}(s)$ |
| red `#D64545` | the truth, and the gap between model and truth | the true curve, the dashed gap at $x = 2.8$, the ≠, the warning line |

Why the plan is blue and not red: red already means "look here" across the deck (`\red{}` marks the
changed token in a formula, the lit line of an algorithm box, the gap). A red plan would read as
wrong from the start, and would walk beside the red truth curve with a different meaning. Why the
plan is blue and not green: the plan is born in the model and walks only where the model says. The
pay-off is Version 2's sentence told in colour: the blue arrows go out, the plan is executed, and the
points it brings back are green, so "after a few rounds $p_{\pi_f}$ is what $\hat f$ was fitted on".

## Where it is applied

- `plan-pictures` cluster: arrows, their circles, "the plan goes where the data is not" and
  $p_{\pi_f}(s)$ in blue; the line $p_{\pi_f}(s) \ne p_{\pi_0}(s)$ keeps each symbol in its own colour
  and only the ≠ red, through the new `\blue{}` and `\green{}` commands of `IE437.math` (beside
  `\red{}` and `\hl{}` in `deck/deck.js`).
- `plan-pictures` lane: the plan arrows and the correction arrow blue (they were green).
- `rollout-drift`: truth red, the open-loop rollout blue, the measured-state curve green (it was
  truth blue, model amber).
- `plan-pictures` fan already followed the rule; `heater-model` fit now shows only the gain curve.
- Not touched: `task-vs-prediction` (Act 3) compares two fitted models against an expert, a different
  story; `dyna-gain` is not a heater picture. If either is redrawn as truth against model, use the code.

The markdown macros stay `\red{}` only; the rule lives in the figures and their notes.
