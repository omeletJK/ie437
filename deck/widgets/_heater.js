/* ============================================================
   _heater — the one heater of Chapter 11                   (shared)
   Not a widget. A helper every Ch 11 heater demo loads first, so
   that all of them run on the SAME truth and a student can check
   any demo's number from one formula. A widget asks for it with a
   comment line reading  shared: _heater  between slash-star marks
   in its source; build.mjs then inlines this file once, before the
   widgets (see md/_SCHEMA.md §5).

   Lecture 9's heater is x' = x + u with cost x² + u², Riccati gain
   0.618 (0.588 under γ = 0.9). Chapter 11 takes the model away and
   needs the truth to be linear only where a base policy collects
   its data and to bend further out, so that a model fitted on that
   data is wrong where a plan goes. The bend is one saturating
   pull-back toward the origin, quadratic in the distance past the
   band's edge:

     x' = x + u − c · sign(x) · max(0, |x| − B)²,    B = 1.2,  c = 0.35

   Inside |x| ≤ B it is exactly x' = x + u, so a linear model fitted
   on transitions that START inside the band is exact there, a = b = 1,
   whatever x' they reach. Checked in node (2026-11-29), at u = 0:
     x = 1.5 → 1.468   x = 2 → 1.776   x = 2.5 → 1.909   x = 2.8 → 1.904
     x = 3   → 1.866   x = 4 → 1.256   x = 4.4 → 0.816  (the map tops out
     near 1.91 at x ≈ 2.6 and falls after it);  the pull-back alone is
     0.22 at x = 2, 0.59 at 2.5, 0.90 at 2.8, 1.13 at 3.
   Measurement noise is not part of the truth; each demo states its
   own in its header. Users: heater-model (fit), plan-pictures
   (cluster, fan), rollout-drift, task-vs-prediction, dyna-gain.
   heater-pictures, Chapter 9's widget, is handed the numbers this
   truth gives as mount options instead (x0 = 3 → measured 0.366).
   ============================================================ */
IE437.heater = (function () {
  var B = 1.2, C = 0.35;
  function bend(x) { var e = Math.max(0, Math.abs(x) - B); return C * (x < 0 ? -1 : 1) * e * e; }
  return { B: B, C: C, bend: bend, step: function (x, u) { return x + u - bend(x); } };
})();
