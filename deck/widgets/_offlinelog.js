/* ============================================================
   _offlinelog — the one log of Chapter 12                    (shared)
   Not a widget. A helper every Ch 12 heater picture and demo loads
   after _heater.js, so that the slice, the plane and every dial
   are computed from the SAME 240 transitions and the SAME critic,
   and a student can set any two slides side by side.

   The system is the heater of Lectures 9, 10 and 11 (_heater.js):
     x' = x + u inside the band |x| ≤ 1.2,  r = −(x² + u²),  γ = 0.9,
     optimal gain 0.588 (Lecture 10's discounted Riccati gain).
   The learner never sees that. It sees a LOG left by two shifts:
     night shift  u = −0.15 x + N(0, 0.04²)     10 episodes
     day shift    u = −0.40 x + N(0, 0.04²)     10 episodes
   each episode 12 steps from x ~ U(−1.2, 1.2): 240 transitions
   (x, u, r, x', u'), u' being the action the same shift took next.
   Nobody ran the optimum, and each shift does nearly the same thing
   at the same state, so the log says almost nothing about any other
   action. That is what makes it an offline problem.

   The critic is "a small network whose last layer is fitted":
     Q_w(x,u) = w · φ(x,u),  φ = 1 and 150 fixed random ReLU units,
   w by ridge least squares (one LU factorisation per regulariser).
   Off the data it is as free as a network is.

   API (all deterministic, all cached):
     L.D, L.G, L.SHIFT, L.SIG, L.KSTAR, L.AMAX, L.ACT
     L.phi(x,u)  L.Q(w,x,u)  L.fit(y, ridge[, extra])
     L.J(k)            true discounted return of u = −k x, mean over 24 starts
     L.Jpol(fn)        the same for any policy
     L.qstar(x,u)      −(x²+u²) + γ · (return of gain 0.588 from x')  — the slice's truth
     L.bc()            {k, J}   least-squares clone of the log
     L.naive(ridge)    fitted Q iteration, max over ALL actions: {hist:[{v, J, a1}], w}
     L.sarsa(ridge)    {w, v}   the critic of the two shifts (target uses the logged u')
     L.weighted(lam, ridge)   {k, J, wts}   advantage-weighted cloning
     L.td3bc(omega, ridge)    {k, J, w}     TD3+BC with a linear actor
     L.cql(alpha, ridge)      {k, J, w, promise}   CQL, actor-critic form, linear actor, no cloning term
     L.iql(tau, lam, ridge)   {w, v, k, J, ess, promise}   IQL: expectile V, then weighted cloning
     L.promiseOf(w, k)  what a critic promises for the gain k;  L.Vgain(k, x)  the true value of a gain
     L.make({ fseed: n })     the same log with another draw of the critic's features (ensemble members)
   VERIFIED IN NODE — see the table printed by _ch12_verify.mjs and
   copied into log-heater.js's header.
   ============================================================ */
IE437.offlineLog = (function () {
  function make(cfg) {
  cfg = cfg || {};
  var HT = IE437.heater;
  var G = 0.9, T = 12, NEP = 20, SIG = cfg.sig == null ? 0.04 : cfg.sig, SHIFT = cfg.shift || [0.15, 0.40], KSTAR = 0.58840, NF = 150, AMAX = 2.5;
  var SEED = cfg.seed == null ? 11 : cfg.seed, FSEED = cfg.fseed == null ? 7 : cfg.fseed;
  function gaussOf(rand) { return function () { var a = rand(); if (a < 1e-12) a = 1e-12; var b = rand(); return Math.sqrt(-2 * Math.log(a)) * Math.cos(2 * Math.PI * b); }; }
  function rew(x, u) { return -(x * x + u * u); }

  /* ---------- the log ---------- */
  var rand = IE437.rng(SEED), gauss = gaussOf(rand), D = [], e, t;
  for (e = 0; e < NEP; e++) {
    var sh = e % 2, kk = SHIFT[sh], x = (rand() * 2 - 1) * 1.2, u = -kk * x + SIG * gauss();
    for (t = 0; t < T; t++) {
      var x2 = HT.step(x, u), u2 = -kk * x2 + SIG * gauss();
      D.push({ x: x, u: u, r: rew(x, u), x2: x2, u2: u2, shift: sh, ep: e });
      x = x2; u = u2;
    }
  }
  var N = D.length;

  /* ---------- the critic's features ---------- */
  var fr = IE437.rng(FSEED), fg = gaussOf(fr), W = [], h;
  for (h = 0; h < NF; h++) W.push([fg() * 1.2, fg() * 1.2, fg()]);
  var P = NF + 1;
  function phi(x, u) { var f = new Float64Array(P), z, i; f[0] = 1; for (i = 0; i < NF; i++) { z = W[i][0] * x + W[i][1] * u + W[i][2]; f[i + 1] = z > 0 ? z : 0; } return f; }
  function dot(w, f) { var s = 0, i; for (i = 0; i < P; i++) s += w[i] * f[i]; return s; }
  function Q(w, x, u) { return dot(w, phi(x, u)); }
  var F = D.map(function (d) { return phi(d.x, d.u); });
  var A0 = [], i, j, n;
  for (i = 0; i < P; i++) A0.push(new Float64Array(P));
  for (n = 0; n < N; n++) for (i = 0; i < P; i++) { var fi = F[n][i]; if (fi !== 0) for (j = 0; j < P; j++) A0[i][j] += fi * F[n][j]; }

  /* one LU factorisation (partial pivoting) per regulariser, reused by every fit */
  var luCache = {};
  function lu(ridge) {
    var key = String(ridge); if (luCache[key]) return luCache[key];
    var M = [], perm = [], c, p, r, f;
    for (i = 0; i < P; i++) { M.push(Float64Array.from(A0[i])); M[i][i] += ridge * N; perm.push(i); }
    for (c = 0; c < P; c++) {
      p = c; for (r = c + 1; r < P; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
      if (p !== c) { var tmp = M[c]; M[c] = M[p]; M[p] = tmp; var tp = perm[c]; perm[c] = perm[p]; perm[p] = tp; }
      for (r = c + 1; r < P; r++) { f = M[r][c] / M[c][c]; M[r][c] = f; if (f !== 0) for (j = c + 1; j < P; j++) M[r][j] -= f * M[c][j]; }
    }
    return (luCache[key] = { M: M, perm: perm });
  }
  /* w = argmin Σ (w·φ_n − y_n)² + ridge·N·|w|² − 2 extra·w   (extra: a linear term, used by the conservative critic) */
  function fit(y, ridge, extra) {
    var L = lu(ridge), M = L.M, perm = L.perm, b = new Float64Array(P), z = new Float64Array(P), w = new Float64Array(P), s;
    for (n = 0; n < N; n++) { var yn = y[n], fn = F[n]; for (i = 0; i < P; i++) b[i] += fn[i] * yn; }
    if (extra) for (i = 0; i < P; i++) b[i] += extra[i];
    for (i = 0; i < P; i++) { s = b[perm[i]]; for (j = 0; j < i; j++) s -= M[i][j] * z[j]; z[i] = s; }
    for (i = P - 1; i >= 0; i--) { s = z[i]; for (j = i + 1; j < P; j++) s -= M[i][j] * w[j]; w[i] = s / M[i][i]; }
    return w;
  }

  /* ---------- the truth, for the pictures and the "earned" numbers only ---------- */
  var STARTS = []; for (i = -12; i <= 12; i++) if (i !== 0) STARTS.push(i / 10);
  function Jfrom(x0, pol, TT) { var xx = x0, g = 1, Jv = 0, tt, uu; for (tt = 0; tt < (TT || 60); tt++) { uu = pol(xx); Jv += g * rew(xx, uu); xx = HT.step(xx, uu); g *= G; if (Math.abs(xx) > 1e6) { Jv = -1e9; break; } } return Jv; }
  function Jpol(pol) { var s = 0; STARTS.forEach(function (x0) { s += Jfrom(x0, pol); }); return s / STARTS.length; }
  function J(k) { return Jpol(function (xx) { return -k * xx; }); }
  function qstar(x, u) { return rew(x, u) + G * Jfrom(HT.step(x, u), function (xx) { return -KSTAR * xx; }); }

  var ACT = []; for (i = -25; i <= 25; i++) ACT.push(i / 10);
  var cache = {};
  function memo(key, fnc) { if (!(key in cache)) cache[key] = fnc(); return cache[key]; }

  function bc() { return memo('bc', function () { var sxu = 0, sxx = 0; D.forEach(function (d) { sxu += d.x * d.u; sxx += d.x * d.x; }); var k = -sxu / sxx; return { k: k, J: J(k) }; }); }

  /* greedy action of a critic on a grid of states, then a lookup policy */
  function greedy(w) {
    var xs = [], as = [], xi, best, ba, q, a;
    for (xi = -60; xi <= 60; xi++) { var xv = xi / 20; best = -Infinity; ba = 0; for (a = 0; a < ACT.length; a++) { q = Q(w, xv, ACT[a]); if (q > best) { best = q; ba = ACT[a]; } } xs.push(xv); as.push(ba); }
    return function (xx) { var id = Math.round(xx * 20) + 60; if (id < 0) id = 0; if (id > 120) id = 120; return as[id]; };
  }
  function maxQ(w, xv) { var best = -Infinity, a, q; for (a = 0; a < ACT.length; a++) { q = Q(w, xv, ACT[a]); if (q > best) best = q; } return best; }

  /* Lecture 8's fitted Q iteration on the log, the max over every action */
  function naive(ridge, sweeps) {
    sweeps = sweeps || 40;
    return memo('naive' + ridge + '/' + sweeps, function () {
      var w = new Float64Array(P), hist = [], ws = [], k, y = new Float64Array(N), pol, v;
      for (k = 0; k < sweeps; k++) {
        for (n = 0; n < N; n++) y[n] = D[n].r + G * maxQ(w, D[n].x2);
        w = fit(y, ridge); ws.push(w); pol = greedy(w); v = 0;
        STARTS.forEach(function (x0) { v += Q(w, x0, pol(x0)); });
        hist.push({ v: v / STARTS.length, J: Jpol(pol), a1: pol(1) });
        if (!isFinite(w[0]) || Math.abs(v) > 1e60) break;
      }
      return { hist: hist, w: w, ws: ws };
    });
  }
  /* the critic of the two shifts: the target uses the action the log took next */
  function sarsa(ridge) {
    return memo('sarsa' + ridge, function () {
      var w = new Float64Array(P), k, y = new Float64Array(N);
      for (k = 0; k < 80; k++) { for (n = 0; n < N; n++) y[n] = D[n].r + G * Q(w, D[n].x2, D[n].u2); w = fit(y, ridge); }
      /* V(x) = v0 + v1 x², the mean of Q over the logged actions at a state */
      var q = D.map(function (d) { return Q(w, d.x, d.u); }), a = 0, b = 0, c = 0, p = 0, q2 = 0;
      D.forEach(function (d, m) { var z = d.x * d.x; a += 1; b += z; c += z * z; p += q[m]; q2 += z * q[m]; });
      var det = a * c - b * b;
      return { w: w, q: q, v: [(p * c - b * q2) / det, (a * q2 - b * p) / det] };
    });
  }
  /* advantage-weighted cloning of a linear policy: k = −Σ w x u / Σ w x²,  w = exp(A/λ) */
  function weighted(lam, ridge) {
    return memo('aw' + lam + '/' + ridge, function () {
      var S = sarsa(ridge), sxu = 0, sxx = 0, wts = [], wmax = 0;
      D.forEach(function (d, m) { var adv = S.q[m] - (S.v[0] + S.v[1] * d.x * d.x), wt = Math.exp(Math.min(adv / lam, 50)); wts.push(wt); if (wt > wmax) wmax = wt; sxu += wt * d.x * d.u; sxx += wt * d.x * d.x; });
      var k = -sxu / sxx, s1 = 0, s2 = 0; wts.forEach(function (v) { s1 += v; s2 += v * v; });
      return { k: k, J: J(k), wts: wts.map(function (v) { return v / wmax; }), ess: s1 * s1 / s2 };
    });
  }
  /* ∂Q_w/∂u at (x,u): the critic's slope along the action, which the actor follows */
  function dQdu(w, x, u) { var s = 0, z, i; for (i = 0; i < NF; i++) { z = W[i][0] * x + W[i][1] * u + W[i][2]; if (z > 0) s += w[i + 1] * W[i][1]; } return s; }
  /* TD3+BC with the actor u = −k x. The critic's target uses the actor's action at x';
     the actor climbs  ω̄ Q(x, −kx) − (−kx − u)²  by its gradient in k, ω̄ = ω / mean|Q| as in the paper.
     The step is scaled by 2Σx², the curvature of the cloning term, so ω = 0 lands on the clone in one step. */
  function td3bc(omega, ridge) {
    return memo('td' + omega + '/' + ridge, function () {
      var k = bc().k, w = new Float64Array(P), it, s, y = new Float64Array(N), hist = [k], sxx = 0, m;
      for (m = 0; m < N; m++) sxx += D[m].x * D[m].x;
      for (it = 0; it < 400; it++) {
        for (s = 0; s < 1; s++) { for (n = 0; n < N; n++) y[n] = D[n].r + G * Q(w, D[n].x2, -k * D[n].x2); w = fit(y, ridge); }
        var qm = 0; for (n = 0; n < N; n++) qm += Math.abs(dot(w, F[n])); qm /= N;
        var lam = omega / qm, g = 0, a;
        for (m = 0; m < N; m++) { a = -k * D[m].x; g += (lam * dQdu(w, D[m].x, a) - 2 * (a - D[m].u)) * (-D[m].x); }
        k += 0.06 * g / (2 * sxx); if (k < -0.5) k = -0.5; if (k > 2.5) k = 2.5; hist.push(k);
      }
      return { k: k, J: J(k), w: w, hist: hist };
    });
  }

  /* the value a critic promises for its own linear policy, averaged over the start states */
  function promiseOf(w, k) { var v = 0; STARTS.forEach(function (x0) { v += Q(w, x0, -k * x0); }); return v / STARTS.length; }

  /* CQL in its actor-critic form (the paper's Eq. 2 with mu = pi), actor u = −k x.
     critic: fit Q to r + γ Q(x', −k x')  and add  α Σ_n [ Q(x_n, −k x_n) − Q(x_n, u_n) ]:
             push down at the policy's action, hold up at the logged one. The term is linear in w,
             so each sweep is one solve (the `extra` of fit), damped by a half.
     actor:  climb Σ_n Q(x_n, −k x_n) in k, slowly; there is NO cloning term.
     Stable for α ≤ 0.1 on this log; above that the alternation chatters between the action bounds.
     downOnly = true leaves out the hold-up term (the paper's Eq. 1): for the three-term picture only. */
  function cql(alpha, ridge, downOnly) {
    return memo('cql' + alpha + '/' + ridge + (downOnly ? '/down' : ''), function () {
      var k = bc().k, w = new Float64Array(P), y = new Float64Array(N), it, m, sxx = 0, hist = [k];
      for (m = 0; m < N; m++) sxx += D[m].x * D[m].x;
      for (it = 0; it < 400; it++) {
        for (n = 0; n < N; n++) y[n] = D[n].r + G * Q(w, D[n].x2, -k * D[n].x2);
        var extra = null;
        if (alpha > 0) { extra = new Float64Array(P); for (n = 0; n < N; n++) { var fa = phi(D[n].x, -k * D[n].x), fd = F[n]; for (i = 0; i < P; i++) extra[i] -= (alpha / 2) * (fa[i] - (downOnly ? 0 : fd[i])); } }
        var wn = fit(y, ridge, extra); for (i = 0; i < P; i++) w[i] = 0.5 * w[i] + 0.5 * wn[i];
        var g = 0; for (m = 0; m < N; m++) g += dQdu(w, D[m].x, -k * D[m].x) * (-D[m].x);
        k += 0.02 * g / sxx; if (k < -0.5) k = -0.5; if (k > 2.5) k = 2.5; hist.push(k);
      }
      return { k: k, J: J(k), w: w, promise: promiseOf(w, k), hist: hist };
    });
  }

  /* IQL. V(x) = v0 + v1 x² is the τ-expectile of Q over the LOGGED actions (iteratively reweighted
     least squares); Q is fitted to r + γ V(x'): no action at x' is ever read. τ = 0.5 is SARSA on
     the log. The policy is then taken out by Q2's weighted cloning at temperature lam. */
  function iql(tau, lam, ridge) {
    lam = lam || 0.05;
    return memo('iql' + tau + '/' + lam + '/' + ridge, function () {
      var w = new Float64Array(P), v = [0, 0], y = new Float64Array(N), k, it, q;
      function expectile(qq) {
        var vv = [v[0], v[1]], a, b, c, p, q2, det, m, z, wg;
        for (it = 0; it < 300; it++) { a = b = c = p = q2 = 0;
          for (m = 0; m < N; m++) { z = D[m].x * D[m].x; wg = qq[m] > vv[0] + vv[1] * z ? tau : 1 - tau; a += wg; b += wg * z; c += wg * z * z; p += wg * qq[m]; q2 += wg * z * qq[m]; }
          det = a * c - b * b; vv = [(p * c - b * q2) / det, (a * q2 - b * p) / det]; }
        return vv;
      }
      for (k = 0; k < 100; k++) { q = D.map(function (d, m) { return dot(w, F[m]); }); v = expectile(q);
        for (n = 0; n < N; n++) y[n] = D[n].r + G * (v[0] + v[1] * D[n].x2 * D[n].x2); w = fit(y, ridge); }
      var sxu = 0, sxx = 0, s1 = 0, s2 = 0, wts = [], wmax = 0;
      D.forEach(function (d, m) { var adv = dot(w, F[m]) - (v[0] + v[1] * d.x * d.x), wt = Math.exp(Math.min(adv / lam, 50)); wts.push(wt); if (wt > wmax) wmax = wt; sxu += wt * d.x * d.u; sxx += wt * d.x * d.x; s1 += wt; s2 += wt * wt; });
      var kk = -sxu / sxx, pv = 0; STARTS.forEach(function (x0) { pv += v[0] + v[1] * x0 * x0; });
      return { w: w, v: v, k: kk, J: J(kk), ess: s1 * s1 / s2, promise: pv / STARTS.length, wts: wts.map(function (t) { return t / wmax; }) };
    });
  }
  /* the true value at state x of following the gain k for ever: −P_k x² inside the band */
  function Vgain(k, x) { return -(1 + k * k) / (1 - G * (1 - k) * (1 - k)) * x * x; }

  /* for the slice: the critic along the action axis at one state, and the logged actions near that state
     (transitions whose state is within tol of x0, their action scaled to x0 by the shift's own rule u ∝ x) */
  function curve(w, x0, du) { var out = [], uu; for (uu = -AMAX; uu <= AMAX + 1e-9; uu += (du || 0.05)) out.push([uu, Q(w, x0, uu)]); return out; }
  function near(x0, tol) { var out = []; D.forEach(function (d, m) { if (Math.abs(d.x - x0) <= (tol || 0.25) && Math.abs(d.x) > 0.3) out.push({ u: d.u * x0 / d.x, shift: d.shift, i: m }); }); return out; }

  return { D: D, N: N, G: G, SHIFT: SHIFT, SIG: SIG, KSTAR: KSTAR, AMAX: AMAX, ACT: ACT, STARTS: STARTS, P: P, RIDGE: 1e-5,
    phi: phi, Q: Q, fit: fit, J: J, Jpol: Jpol, qstar: qstar, bc: bc, naive: naive, sarsa: sarsa, weighted: weighted, td3bc: td3bc,
    greedy: greedy, maxQ: maxQ, dQdu: dQdu, curve: curve, near: near, cql: cql, iql: iql, promiseOf: promiseOf, Vgain: Vgain };
  }
  /* the chapter's log, and a factory for the one control the failure demo needs:
     make({ shift: [0.3, 0.3], sig: 0.3 }) is a single operator who tried many actions */
  var L = make();
  L.make = (function () { var c = {}; return function (cfg) { var key = JSON.stringify(cfg || {}); if (!c[key]) c[key] = make(cfg); return c[key]; }; })();
  return L;
})();
