/* MIT OpenCourseWare 16.30/16.31 Feedback Control Systems, Fall 2010 (Jonathan How and Emilio Frazzoli; CC BY-NC-SA
   4.0): problems from homeworks 1–7, the worked examples of recitations 1, 2, 3, 7, 8, 11, 12 and 13, the lecture
   notes' worked examples (Topics 2–24) and lab 1, named by handout ("Homework 2, problem 1(b)", "Recitation 8,
   example 2", "Topic 21, example 1"). The homeworks post no solutions, so every answer here was
   worked out for this book and checked against an independent calculation outside it; the recitations are the course's
   own worked solutions, and their printed values are compared with the answers (printed). Every answer is also worked
   out a second way in verify(): root-locus crossings by bisecting on the closed-loop poles instead of Routh's array,
   breakaway points by maximising the gain along the real axis, asymptote centroids from the poles at very large gain,
   compensators from the complex magnitude-and-angle condition solved as one complex equation, crossover frequencies
   and margins by bisecting the complex frequency response, linearizations by numerical differentiation, transfer
   functions by solving (sI − A)x = B at test points, ranks by elimination, unobservable modes by the PBH test, pole
   placement by matching characteristic-polynomial coefficients, Riccati equations by integrating the Riccati
   differential equation to steady state (the answers use the course's algebra or Newton–Kleinman iteration), LQR
   poles by the symmetric root locus, matrix exponentials by series with scaling and squaring, and steady states by
   simulating the step response. In the second batch: describing functions by numerical Fourier integration and
   Newton's method on 1 + N(A)G(jω) = 0, peak gains by scanning the frequency response (the answers bisect on γ, the
   bounded-gain test), Lyapunov derivatives by differencing V along an RK4 step, and stability verdicts by simulation.
   Corrected here, with the course's value named in the problem's changes note: recitation 8 prints the DOFB
   compensator's numerator as 144s − 160 but names its zero at −10/9; the numerator is 144s + 160. Recitation 11
   writes the gain limit as 1/0.0442; the crossing is at −0.442k, so the limit is 1/0.442 = 2.26, as the recitation
   then says. Topic 21 prints A = 2.921 for the relay with hysteresis, read at the nearest of its plotted
   frequencies; solving exactly gives 2.885. Lab 1's table lists the inertias in N·m and Kτ in N/s; they are kg·m² and
   N·s.
   Added: homework problems ask for sketches and Matlab plots; values read from them are asked instead (crossings,
   margins, gains, poles). Recitation 3's car has no numbers in the course (only "65 mph"); metric values are given
   here. Homework 3's optional predator–prey problem and homework 6's exponentially weighted LQR are given numbers
   to answer with. Homework 2's Bode questions are asked from the exact frequency response; the course asks for the
   asymptotic sketch, which comes close. Recitations 12 and 13 work symbolically; numbers are given here. Homework
   7's proofs are asked as values from given Lyapunov functions.
   Left out: problems the course removed for copyright (Van de Vegte 8.10, 8.16, 8.18; Nelson 5.8), proofs (homework
   4 problem 4, homework 5 problem 4, homework 6 parts (d)–(e) of problem 3), open-ended Matlab designs (homework 1
   problem 4, homework 2 problem 4, homework 6 problem 1(c)), homework 7's problems 1–3 (removed for
   copyright), recitation 10 (no worked example), the notes' proofs and examples without numbers, and lab 2 (an
   open-ended design).
   Figures: homework 1's Figures 1 and 2, the notes' spring–mass chain (Topic 7), recitation 13's mass–spring–damper
   and lab 1's helicopter sketches, cut from the handouts with the course's credit lines. None shows an answer.
   Units: the course is metric already (the glider in m/s; the satellite in kg, N and m).
   Two batches, Levels 2–4: the first from FROM, after every other book's start, and the second from FROM2, a day
   later, so its runs come after every existing one and no day already shown changes. */
{
    const OCW = 'https://ocw.mit.edu/courses/16-30-feedback-control-systems-fall-2010/';
    const url = p => `${OCW}resources/mit16_30f10_${p}/`;
    const FROM = '2027-01-18'; // later than every other book's start, so no day already shown changes
    book('mit1630', {
        title: '16.30 Feedback Control Systems', short: 'MIT 16.30', author: 'Jonathan How and Emilio Frazzoli (MIT OpenCourseWare)', kind: 'Open course (MIT OCW)',
        url: OCW, license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/', chapterCount: 31, part: 'course', unit: 'problem',
        scope: 'homeworks 1–7, eight worked recitations, the lecture notes’ examples and lab 1',
        about: 'MIT’s aerospace feedback-control course, Fall 2010: root locus, lead and lag design, Nyquist and Bode margins, linearization of a glider, state-space models, controllability and observability, pole placement, LQR by hand and by Riccati equation, estimators and dynamic output feedback, time delays, describing functions, Lyapunov stability, robust performance and the Quanser helicopter lab. Levels 2–4.',
        changes: 'A problem from the course’s homeworks or lab, or a worked example from its recitations or lecture notes, typeset. Where the course asks for a sketch or a Matlab plot, values read from it are asked instead. Every answer is worked out a second way; hints and worked steps added.'
    });
    const F = (w, h, alt, cap) => [w, h, alt, cap];
    Object.assign(BOOKS.mit1630.figures, {
        motor: F(600, 200, 'Two block diagrams titled DC Motor Control System. (a) θr enters a summing junction (+), then gain Kp, then a second summing junction (+), gain K, and the motor Km/(s(1 + τm s)); a pickoff after the motor feeds back through kt s to the minus input of the second junction; the motor output passes through 1/k to the output θ, which feeds back to the minus input of the first junction. (b) θr enters a junction (+), then K′/(s(1 + τm s)) to the output θ, which feeds back through 1 + k′t s to the minus input. Image by MIT OpenCourseWare.', 'Homework 1, Figure 1'),
        booster: F(520, 267, 'Booster control system. (a) A rocket body tilted from vertical, its centre of gravity marked CG, velocity v along its path, attitude angle θ between the body axis and a reference line, and thrust FT at the base deflected by the engine angle δ. (b) θc(s) enters a junction (+), then gain KP, then a second junction (+) whose output δ(s) drives GP(s) to give θ(s); θ(s) feeds back through KD s to the minus input of the second junction, and directly to the minus input of the first. Image by MIT OpenCourseWare.', 'Homework 1, Figure 2'),
    });

    const g = (v, s = 4) => String(roundSig(v, s)); // a value in the steps, to s significant figures
    const sg = (v, s = 4) => v < 0 ? `- ${g(-v, s)}` : `+ ${g(v, s)}`; // a signed term in a sum
    const ang = (label, v) => ({...bnum(label, v, '°'), abs: 0.2});
    const DEG = 180 / Math.PI;
    const pol = (m, rad) => cx(m * Math.cos(rad), m * Math.sin(rad)), sc = (k, a) => cx(k * a.re, k * a.im);
    const bis = (f, a, b, n = 200) => { let fa = f(a); for (let i = 0; i < n; i++) { const m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
    /* The maximum of a unimodal function on [a, b], by golden-section search. */
    const gmax = (f, a, b) => { const r = (Math.sqrt(5) - 1) / 2; let c = b - r * (b - a), d = a + r * (b - a);
        for (let i = 0; i < 200; i++) { if (f(c) > f(d)) b = d; else a = c; c = b - r * (b - a); d = a + r * (b - a); } return (a + b) / 2; };

    /* ---- Polynomials, highest power first ---- */
    const pmul = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; })); return r; };
    const padd = (a, b) => { const n = Math.max(a.length, b.length), A = [...Array(n - a.length).fill(0), ...a], B = [...Array(n - b.length).fill(0), ...b]; return A.map((x, i) => x + B[i]); };
    const psc = (k, a) => a.map(x => k * x);
    const rval = (p, x) => p.reduce((acc, c) => acc * x + c, 0);
    const pval = (p, s) => p.reduce((acc, c) => ca(cm(acc, s), cx(c)), cx(0));
    const pder = p => p.slice(0, -1).map((c, i) => c * (p.length - 1 - i));
    /* All roots by the Durand–Kerner iteration, polished by Newton's method; sorted by real part, then imaginary. */
    const proots = p => { let i0 = 0; while (Math.abs(p[i0]) === 0) i0++; const a = p.slice(i0).map(c => c / p[i0]), n = a.length - 1, R = 2 * Math.max(1e-300, ...a.slice(1).map((c, k) => Math.abs(c) ** (1 / (k + 1)))), d1 = pder(a); // Fujiwara's bound on the roots
        let z = Array.from({length: n}, (_, k) => pol(R, 2 * Math.PI * k / n + 0.4));
        for (let it = 0; it < 800; it++) { let dmax = 0;
            z = z.map((zi, i) => { let den = cx(1); z.forEach((zj, j) => { if (j !== i) den = cm(den, cs(zi, zj)); }); const d = cd(pval(a, zi), den); dmax = Math.max(dmax, cabs(d)); return cs(zi, d); });
            if (dmax < 1e-15 * R) break; }
        z = z.map(r => { for (let k = 0; k < 3; k++) { const dv = pval(d1, r); if (cabs(dv) < 1e-12) break; const st = cd(pval(a, r), dv); if (!(cabs(st) < 1e-6 * (1 + cabs(r)))) break; r = cs(r, st); } return r; });
        return z.map(r => Math.abs(r.im) < 1e-9 * (1 + cabs(r)) ? cx(r.re, 0) : r).sort((x, y) => x.re - y.re || x.im - y.im); };
    const maxRe = p => Math.max(...proots(p).map(r => r.re));
    /* Roots of a real quadratic as+bs+c, the larger real part first. */
    const quad = (a, b, c) => { const D = b * b - 4 * a * c; return D >= 0 ? [cx((-b + Math.sqrt(D)) / (2 * a)), cx((-b - Math.sqrt(D)) / (2 * a))] : [cx(-b / (2 * a), Math.sqrt(-D) / (2 * a)), cx(-b / (2 * a), -Math.sqrt(-D) / (2 * a))]; };

    /* ---- Real matrices (arrays of rows) ---- */
    const mm = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
    const madd = (A, B, k = 1) => A.map((r, i) => r.map((x, j) => x + k * B[i][j]));
    const msc = (k, A) => A.map(r => r.map(x => k * x));
    const eye = n => Array.from({length: n}, (_, i) => Array.from({length: n}, (_, j) => +(i === j)));
    const tr = A => A[0].map((_, j) => A.map(r => r[j]));
    const col = v => v.map(x => [x]), row = v => [v];
    /* A real linear system by Gaussian elimination with partial pivoting. */
    const rsolve = (A, b) => { const n = b.length, M = A.map((r, i) => [...r, b[i]]);
        for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r; [M[c], M[p]] = [M[p], M[c]];
            for (let r = c + 1; r < n; r++) { const f = M[r][c] / M[c][c]; if (f) for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; } }
        const x = Array(n).fill(0); for (let r = n - 1; r >= 0; r--) { let s = M[r][n]; for (let k = r + 1; k < n; k++) s -= M[r][k] * x[k]; x[r] = s / M[r][r]; } return x; };
    const minv = A => tr(A.map((_, c) => rsolve(A, A.map((_, r) => +(r === c)))));
    /* Rank by elimination, ignoring pivots below tol times the largest entry. */
    const rank = (A, tol = 1e-9) => { const M = A.map(r => [...r]), m = M.length, n = M[0].length, big = Math.max(1e-300, ...M.flat().map(Math.abs)); let r = 0;
        for (let c = 0; c < n && r < m; c++) { let p = r; for (let i = r + 1; i < m; i++) if (Math.abs(M[i][c]) > Math.abs(M[p][c])) p = i; if (Math.abs(M[p][c]) <= tol * big) continue; [M[r], M[p]] = [M[p], M[r]];
            for (let i = r + 1; i < m; i++) { const f = M[i][c] / M[r][c]; for (let k = c; k < n; k++) M[i][k] -= f * M[r][k]; } r++; }
        return r; };
    /* The characteristic polynomial det(sI − A), by the Faddeev–LeVerrier recursion. */
    const charpoly = A => { const n = A.length; let M = msc(0, eye(n)); const c = [1];
        for (let k = 1; k <= n; k++) { M = madd(mm(A, M), eye(n), c[k - 1]); const AM = mm(A, M); c.push(-AM.reduce((s, r, i) => s + r[i], 0) / k); } return c; };
    const eig = A => proots(charpoly(A));
    const ctrb = (A, B) => { let blk = B, out = B.map(r => [...r]); for (let k = 1; k < A.length; k++) { blk = mm(A, blk); out = out.map((r, i) => [...r, ...blk[i]]); } return out; };
    const obsv = (A, C) => { let blk = C, out = C.map(r => [...r]); for (let k = 1; k < A.length; k++) { blk = mm(blk, A); out = [...out, ...blk]; } return out; };
    /* C (sI − A)^−1 B + D at a complex s, by solving the linear system (one input column b, one output row c). */
    const tfAt = (A, b, c, s, D = 0) => { const n = A.length, M = A.map((r, i) => r.map((x, j) => cs(i === j ? s : cx(0), cx(x)))), x = complexSolve(M, b.map(v => cx(v)));
        return x.reduce((acc, xi, i) => ca(acc, cm(cx(c[i]), xi)), cx(D)); };
    /* The PBH test: λ is an unobservable mode when [λI − A; C] loses rank (real λ). */
    const pbhObs = (A, C, lam) => rank([...madd(msc(lam, eye(A.length)), A, -1), ...C], 1e-7) < A.length;
    const pbhCtrb = (A, B, lam) => rank(madd(msc(lam, eye(A.length)), A, -1).map((r, i) => [...r, ...B[i]]), 1e-7) < A.length;
    /* e^{At}: Taylor series on A t / 2^k, then k squarings. */
    const expm = A => { const n = A.length, nrm = Math.max(...A.map(r => r.reduce((s, x) => s + Math.abs(x), 0))), k = Math.max(0, Math.ceil(Math.log2(nrm + 1e-300)) + 4), As = msc(2 ** -k, A);
        let E = eye(n), Tm = eye(n); for (let i = 1; i < 30; i++) { Tm = msc(1 / i, mm(Tm, As)); E = madd(E, Tm); } for (let i = 0; i < k; i++) E = mm(E, E); return E; };
    /* One fourth-order Runge–Kutta step of dy/dt = f(t, y). */
    const rk4 = (f, t, y, h) => { const k1 = f(t, y), k2 = f(t + h / 2, y.map((v, i) => v + h / 2 * k1[i])), k3 = f(t + h / 2, y.map((v, i) => v + h / 2 * k2[i])), k4 = f(t + h, y.map((v, i) => v + h * k3[i]));
        return y.map((v, i) => v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])); };
    /* Ackermann's formula, K = [0 … 0 1] Mc^−1 Φ(A), for one input b and desired polynomial phi (highest power first). */
    const polyOfA = (phi, A) => phi.reduce((acc, c) => madd(mm(acc, A), eye(A.length), c), msc(0, eye(A.length)));
    const acker = (A, b, phi) => { const Mc = ctrb(A, col(b)), n = A.length, last = minv(Mc)[n - 1]; return mm(row(last), polyOfA(phi, A))[0]; };
    /* Pole placement by matching coefficients, for the checks: the closed-loop polynomial is affine in K, so its
       coefficients for K = 0 and for each unit gain give a linear system for K. */
    const placeByCoeffs = (A, b, phi) => { const n = A.length, cl = K => charpoly(madd(A, mm(col(b), row(K)), -1)).slice(1), c0 = cl(Array(n).fill(0));
        const M = c0.map((_, i) => Array.from({length: n}, (_, j) => cl(Array.from({length: n}, (_, k) => +(k === j)))[i] - c0[i]));
        return rsolve(M, phi.slice(1).map((p, i) => p - c0[i])); };
    /* The Lyapunov equation Acᵀ P + P Ac = −Qm, written out as a linear system in the entries of P. */
    const lyap = (Ac, Qm) => { const n = Ac.length, N = n * n, M = Array.from({length: N}, () => Array(N).fill(0)), rhs = Array(N);
        for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const r = i * n + j; rhs[r] = -Qm[i][j]; for (let k = 0; k < n; k++) { M[r][k * n + j] += Ac[k][i]; M[r][i * n + k] += Ac[k][j]; } }
        const p = rsolve(M, rhs); return Array.from({length: n}, (_, i) => p.slice(i * n, i * n + n)); };
    /* LQR for one input: Newton–Kleinman iteration from a stabilizing gain K0 (each step a Lyapunov equation). */
    const lqrNK = (A, b, Qm, R, K0) => { let K = K0, P;
        for (let it = 0; it < 60; it++) { const Ac = madd(A, mm(col(b), row(K)), -1); P = lyap(Ac, madd(Qm, msc(R, mm(col(K), row(K))))); const Kn = mm(row(b), P)[0].map(x => x / R);
            const d = Math.max(...Kn.map((x, i) => Math.abs(x - K[i]))); K = Kn; if (d < 1e-14 * (1 + Math.max(...K.map(Math.abs)))) break; }
        return {K, P}; };
    /* LQR for the checks: the Riccati differential equation dP/dt = AᵀP + PA + Q − P b bᵀ P / R, run from P = 0 to its
       steady state by RK4. */
    const lqrRDE = (A, b, Qm, R, h, tEnd) => { const n = A.length, f = (t, p) => { const P = Array.from({length: n}, (_, i) => p.slice(i * n, i * n + n)), Pb = mm(P, col(b));
            return madd(madd(mm(tr(A), P), mm(P, A)), madd(Qm, msc(1 / R, mm(Pb, tr(Pb))), -1)).flat(); };
        let p = Array(n * n).fill(0); for (let t = 0; t < tEnd; t += h) p = rk4(f, t, p, h);
        const P = Array.from({length: n}, (_, i) => p.slice(i * n, i * n + n)); return {P, K: mm(row(b), P)[0].map(x => x / R)}; };
    let order = 0;
    const Q = (q, it) => ({n: ++order, q, ...it});

    /* ---------------- Homework 1: root locus ---------------- */
    const H1a = {P: [1, 8, 25, 46, 40], poles: [cx(-2), cx(-4), cx(-1, 2), cx(-1, -2)]};
    H1a.b1 = (8 * 25 - 46) / 8; H1a.Kc = (H1a.b1 * 46 - 8 * 40) / 8; H1a.wc = Math.sqrt((40 + H1a.Kc) / H1a.b1);
    H1a.brk = proots(pder(H1a.P)).find(r => !r.im && r.re > -4 && r.re < -2).re; H1a.Kbrk = -rval(H1a.P, H1a.brk);
    H1a.dep = 180 - [cx(-2), cx(-4), cx(-1, -2)].reduce((s, q) => s + cphase(cs(cx(-1, 2), q)), 0);
    const H1b = {s: (1 - Math.sqrt(5)) / 2}; H1b.K = -H1b.s * (H1b.s + 2) / (H1b.s ** 2 - 2 * H1b.s + 2);
    const clb = K => [1 + K, 2 - 2 * K, 2 * K], clc = K => [1, 0, -4, K, 3 * K];
    const TAU = 0.25; // Figure 1(b) closed: τs² + (1 + K′k′t)s + K′, so ζ = (1 + K′k′t)/(2√(τK′))
    const H1m = {K: 1 / (4 * 0.2 ** 2 * TAU)}; H1m.wn = Math.sqrt(H1m.K / TAU); H1m.e0 = 1 / H1m.K;
    H1m.kt = (0.7 * 2 * Math.sqrt(TAU * H1m.K) - 1) / H1m.K; H1m.e1 = (1 + H1m.K * H1m.kt) / H1m.K;
    /* The motor loop of Figure 1(b) simulated: θ'' = (K′(θr − θ − k′t θ') − θ')/τ, from rest, to time tEnd. */
    const motorSim = (K, kt, ref, tEnd = 30, h = 0.002) => { let y = [0, 0], t = 0; const f = (t, [th, w]) => [w, (K * (ref(t) - th - kt * w) - w) / TAU];
        while (t < tEnd - 1e-9) { y = rk4(f, t, y, h); t += h; } return ref(tEnd) - y[0]; };
    const BO = {K0: 0.03 / 0.9, KD: 0.4 / 0.9, KP: (0.13 + 0.03) / 0.9}; BO.Kcx = (0.04 + 0.03) / 0.9; BO.zeta = 0.2 / Math.sqrt(0.13);
    const boRoots = (KP, KD) => quad(1, 0.9 * KD, 0.9 * KP - 0.03);
    chapter('mit1630', {slug: 'hw1', title: 'Homework 1', word: 'problem', url: url('assn01'), topic: 'control', level: 2, from: FROM, minutes: '15–25 min',
        prereq: T`The root locus of $1 + KG(s) = 0$: it starts at the open-loop poles and ends at the zeros or at infinity; the real axis is on it to the left of an odd number of real poles and zeros; $n - m$ asymptotes leave the centroid $\sigma = (\sum p_i - \sum z_i)/(n - m)$ at angles $(2l + 1)180^\circ/(n - m)$; Routh’s array finds where it crosses the imaginary axis.`,
        idea: 'The course opens by refreshing classical analysis: sketch where the closed-loop poles go as the gain rises, then use that picture to pick gains, add rate feedback to a motor, and stabilize a booster that cannot be stabilized by gain alone.'}, [
        Q('1a', {say: '1(a)', title: 'A fourth-order root locus', minutes: '15–25 min', text: T`A unity-feedback loop has $G_cG_p(s) = \dfrac{K}{(s^2 + 6s + 8)(s^2 + 2s + 5)}$, $K > 0$. For its root locus find (a) the centroid of the asymptotes and (b) the smallest positive asymptote angle; (c) the gain $K$ and (d) the frequency at which the locus crosses the imaginary axis; (e) the breakaway point on the real axis between $-4$ and $-2$; and (f) the angle at which the locus leaves the pole $-1 + 2j$.`,
            parts: [bnum('(a) Centroid', -2), ang('(b) Asymptote angle', 45), bnum('(c) $K$ at the crossing', H1a.Kc), bnum('(d) $\\omega$ at the crossing', H1a.wc, 'rad/s'), bnum('(e) Breakaway point', H1a.brk), ang('(f) Departure angle from $-1 + 2j$', H1a.dep)],
            hints: [T`The poles are $-2$, $-4$ and $-1 \pm 2j$; there are no zeros, so four asymptotes.`, T`The closed-loop polynomial is $s^4 + 8s^3 + 25s^2 + 46s + 40 + K$. In Routh’s array, the $s^1$ row vanishes at the crossing gain; the $s^2$ row then gives the frequency.`, T`On the real axis $K = -(s^2 + 6s + 8)(s^2 + 2s + 5)$; the breakaway point is where $dK/ds = 0$. The departure angle is $180^\circ$ minus the angles from the other three poles.`],
            steps: [T`(a, b) $\sigma = (-2 - 4 - 1 - 1)/4 = -2$, and the four asymptotes leave it at $\pm45^\circ$ and $\pm135^\circ$.`,
                T`Routh: rows $s^4\!: 1,\ 25,\ 40 + K$; $s^3\!: 8,\ 46$; $s^2\!: (8\cdot25 - 46)/8 = ${g(H1a.b1)},\ 40 + K$; $s^1\!: 46 - 8(40 + K)/${g(H1a.b1)}$.`,
                T`(c) The $s^1$ entry is zero at $K = (${g(H1a.b1)}\cdot46 - 320)/8 = ${g(H1a.Kc, 6)}$. (d) Then $${g(H1a.b1)}\,s^2 + 40 + K = 0$ gives $\omega = \sqrt{${g(40 + H1a.Kc, 6)}/${g(H1a.b1)}} = ${g(H1a.wc)}\ \text{rad/s}$. Above this gain the loop is unstable.`,
                T`(e) $dK/ds = -(4s^3 + 24s^2 + 50s + 46) = 0$ has one real root, $s = ${g(H1a.brk)}$, where $K = ${g(H1a.Kbrk)}$: the branches from $-2$ and $-4$ meet there and leave the axis.`,
                T`(f) From $-1 + 2j$ the other poles are at angles $\angle(1 + 2j) = ${g(cphase(cx(1, 2)))}^\circ$, $\angle(3 + 2j) = ${g(cphase(cx(3, 2)))}^\circ$ and $\angle(4j) = 90^\circ$, so the locus leaves at $180^\circ - ${g(180 - H1a.dep)}^\circ = ${g(H1a.dep)}^\circ$: almost straight to the right, towards the imaginary axis.`],
            changes: 'The course asks for a sketch, checked in Matlab; the values that fix the sketch are asked here.',
            verify: () => { const big = 1e16, far = proots(padd(H1a.P, [big])), cen = far.reduce((s, r) => s + r.re, 0) / 4, q1 = far.find(r => r.re > cen && r.im > 0);
                const Kc = bis(K => maxRe(padd(H1a.P, [K])), 1, 200), w = Math.max(...proots(padd(H1a.P, [Kc])).map(r => r.im)), brk = gmax(s => -rval(H1a.P, s), -4, -2);
                const near = proots(padd(H1a.P, [1e-4])).reduce((b, r) => cabs(cs(r, cx(-1, 2))) < cabs(cs(b, cx(-1, 2))) ? r : b);
                return [cen, cphase(cs(q1, cx(cen))), Kc, w, brk, cphase(cs(near, cx(-1, 2)))]; }}),
        Q('1b', {say: '1(b)', title: 'A locus that ends on complex zeros', minutes: '15–20 min', text: T`A unity-feedback loop has $G_cG_p(s) = \dfrac{K(s^2 - 2s + 2)}{s(s + 2)}$, $K > 0$. Find (a) the largest $K$ for which the closed loop is stable and (b) the frequency at which the locus then crosses the imaginary axis, (c) the breakaway point on the real axis and (d) the gain there. (e) Where do the closed-loop poles go as $K \to \infty$?`,
            parts: [bnum('(a) Largest stable $K$', 1), bnum('(b) $\\omega$ at the crossing', 1, 'rad/s'), bnum('(c) Breakaway point', H1b.s), bnum('(d) $K$ at breakaway', H1b.K),
                bchoice('(e) As $K \\to \\infty$ the poles go', ['to the zeros 1 ± j', 'to infinity along asymptotes', 'back to the poles 0 and −2'], 'to the zeros 1 ± j')],
            hints: [T`The closed-loop polynomial is $s(s + 2) + K(s^2 - 2s + 2) = (1 + K)s^2 + (2 - 2K)s + 2K$. A second-order polynomial is stable when all its coefficients have the same sign.`, T`On the real axis $K = -\dfrac{s(s + 2)}{s^2 - 2s + 2}$; set $dK/ds = 0$.`],
            steps: [T`(a) All three coefficients are positive for $0 < K < 1$; at $K = 1$ the middle one vanishes. (b) Then $2s^2 + 2 = 0$, so $s = \pm j$: $\omega = 1\ \text{rad/s}$.`,
                T`(c) $\dfrac{dK}{ds} = 0$ gives $(2s + 2)(s^2 - 2s + 2) - s(s + 2)(2s - 2) = -4s^2 + 4s + 4 = 0$, so $s^2 - s - 1 = 0$ and $s = (1 - \sqrt5)/2 = ${g(H1b.s)}$ (the other root, $1.618$, is not on the locus). (d) There $K = ${g(H1b.K)}$.`,
                T`(e) The two branches leave the real axis at $${g(H1b.s)}$, cross into the right half plane at $\pm j$ when $K = 1$ and end on the zeros $1 \pm j$: the non-minimum-phase zeros cap the usable gain.`],
            changes: 'The course asks for a sketch, checked in Matlab; values that fix the sketch are asked here.',
            verify: () => { const Km = bis(K => maxRe(clb(K)), 0.01, 10), w = Math.max(...proots(clb(Km)).map(r => Math.abs(r.im))), s = gmax(x => -x * (x + 2) / (x * x - 2 * x + 2), -2, 0);
                const far = proots(clb(1e9)), atZeros = far.every(r => Math.abs(r.re - 1) < 1e-3 && Math.abs(Math.abs(r.im) - 1) < 1e-3);
                return [Km, w, s, -s * (s + 2) / (s * s - 2 * s + 2), atZeros ? 'to the zeros 1 ± j' : 'to infinity along asymptotes']; }}),
        Q('1c', {say: '1(c)', title: 'A loop no gain can stabilize', minutes: '10–15 min', text: T`A unity-feedback loop has $G_cG_p(s) = \dfrac{K(s + 3)}{s^4 - 4s^2}$, $K > 0$. Find (a) the centroid and (b) the number of the root locus’s asymptotes. (c) For which gains is the closed loop stable?`,
            parts: [bnum('(a) Centroid', 1), bnum('(b) Number of asymptotes', 3), bchoice('(c) Stable', ['for small K only', 'for large K only', 'for no K'], 'for no K')],
            hints: [T`$s^4 - 4s^2 = s^2(s - 2)(s + 2)$: poles at $0, 0, 2, -2$; one zero at $-3$.`, T`Write out the closed-loop polynomial and look at its $s^3$ coefficient.`],
            steps: [T`(a, b) Four poles and one zero leave $4 - 1 = 3$ asymptotes, at $60^\circ$, $180^\circ$ and $300^\circ$ from $\sigma = (0 + 0 + 2 - 2 - (-3))/3 = 1$: in the right half plane.`,
                T`(c) The closed-loop polynomial is $s^4 + 0\cdot s^3 - 4s^2 + Ks + 3K$. A missing ($s^3$) and a negative ($s^2$) coefficient mean some root has a non-negative real part whatever $K$ is: no gain stabilizes this loop. The pole at $+2$ and the double pole at the origin pull two branches along the asymptotes at $\pm60^\circ$ into the right half plane; a compensator must add zeros (phase lead) to bend them back.`],
            changes: 'The course asks for a sketch, checked in Matlab; the asymptotes and the stability question are asked here.',
            verify: () => { const far = proots(clc(1e9)).filter(r => cabs(cs(r, cx(-3))) > 1), stab = Array.from({length: 241}, (_, i) => 10 ** (-3 + i * 0.05)).some(K => maxRe(clc(K)) < 0);
                return [far.reduce((s, r) => s + r.re, 0) / far.length, proots(clc(1e9)).filter(r => cabs(r) > 100).length, stab ? 'for small K only' : 'for no K']; }}),
        Q('2', {title: 'Rate feedback on a DC motor', minutes: '20–30 min', figs: ['motor'], text: T`Figure 1(b) has the same transfer function as Figure 1(a) when $K' = K_pKK_m/k$ and $k_t' = kk_t/K_p$. Take $\tau_m = 0.25$ s. (a) With no rate feedback ($k_t' = 0$), find $K'$ for a closed-loop damping ratio $\zeta = 0.2$, and (b) the natural frequency. (c) What is the system’s type with respect to tracking $\theta_r$? (d) With that $K'$ and $k'_t = 0$, find the steady-state error $e = \theta_r - \theta$ when $\theta_r$ is a ramp of 1 rad/s. (e) Keeping $K'$, find the $k_t'$ that raises the damping ratio to 0.7, and (f) the ramp error then. (g) Raising $k_t'$ makes the ramp error larger or smaller?`,
            parts: [bnum("(a) $K'$", H1m.K, '1/s'), bnum('(b) $\\omega_n$', H1m.wn, 'rad/s'), bnum('(c) System type', 1), bnum('(d) Ramp error', H1m.e0, 'rad'), bnum("(e) $k_t'$", H1m.kt, 's'), bnum('(f) Ramp error', H1m.e1, 'rad'),
                bchoice("(g) Raising $k_t'$ makes the ramp error", ['smaller', 'larger'], 'larger')],
            hints: [T`Closing the loop of Figure 1(b): $\dfrac{\theta}{\theta_r} = \dfrac{K'}{\tau_ms^2 + (1 + K'k_t')s + K'}$.`, T`Divide by $\tau_m$ and compare with $s^2 + 2\zeta\omega_ns + \omega_n^2$.`, T`The error transfer function is $1 - \theta/\theta_r$; apply the final-value theorem to a step and to a ramp $1/s^2$.`],
            steps: [T`With $k_t' = 0$: $s^2 + 4s + 4K' = 0$, so $2\zeta\omega_n = 4$. (a, b) For $\zeta = 0.2$, $\omega_n = 10$ rad/s and $K' = \omega_n^2/4 = ${g(H1m.K)}\ \text{s}^{-1}$: the poles are $-2 \pm j${g(Math.sqrt(96))}$.`,
                T`(c) $\dfrac{E}{\theta_r} = \dfrac{s(\tau_ms + 1 + K'k_t')}{\tau_ms^2 + (1 + K'k_t')s + K'}$ has one zero at the origin: a step leaves no error, a ramp a constant one. The system is type 1, with velocity constant $K_v = K'/(1 + K'k_t')$.`,
                T`(d) $e_{ss} = 1/K_v = (1 + K'k_t')/K' = 1/${g(H1m.K)} = ${g(H1m.e0)}$ rad.`,
                T`(e) Now $s^2 + 4(1 + 25k_t')s + 100 = 0$: $\omega_n$ stays 10 rad/s and $2\zeta\omega_n = 4(1 + 25k_t')$, so $\zeta = 0.7$ needs $1 + 25k_t' = 3.5$: $k_t' = ${g(H1m.kt)}$ s.`,
                T`(f) $e_{ss} = 3.5/25 = ${g(H1m.e1)}$ rad. (g) Rate feedback buys damping at the cost of ramp tracking ($e_{ss} = 1/K' + k_t'$ grows with $k_t'$); raising $K'$ shrinks it.`],
            changes: 'Part (a) of the course’s problem (matching the two diagrams) is given in the statement; the sketch of part (c) is replaced by one point on the locus, the rate gain for ζ = 0.7.',
            verify: () => { const zeta = (K, kt) => { const r = proots([TAU, 1 + K * kt, K])[0]; return -r.re / cabs(r); };
                const K = bis(k => zeta(k, 0) - 0.2, 1, 1000), wn = cabs(proots([TAU, 1, K])[0]), kt = bis(k => zeta(K, k) - 0.7, 0, 1);
                const stepErr = motorSim(K, 0, () => 1), e0 = motorSim(K, 0, t => t), e1 = motorSim(K, kt, t => t);
                return [K, wn, Math.abs(stepErr) < 1e-8 && e0 > 1e-6 ? 1 : 0, e0, kt, e1, e1 > e0 ? 'larger' : 'smaller']; }}),
        Q('3', {title: 'Stabilizing a booster', minutes: '20–30 min', figs: ['booster'], text: T`A booster’s attitude $\theta$ responds to the engine angle $\delta$ as $G_p(s) = \dfrac{0.9}{s^2 - 0.03}$. It is controlled as in Figure 2(b): $\delta = K_P(\theta_c - \theta) - K_Ds\theta$. (a) With $K_D = 0$, find the gain $K_P$ at which both closed-loop poles reach the origin, and (b) say how the loop behaves for larger $K_P$. Design the compensator to put the closed-loop poles at $s = -0.2 \pm 0.3j$: find (c) $K_D$ and (d) $K_P$. (e) With that $K_D$, above what $K_P$ are the closed-loop poles complex? (f) What is the damping ratio of the design?`,
            parts: [bnum('(a) $K_P$ with the poles at the origin', BO.K0), bchoice('(b) For larger $K_P$', ['unstable', 'undamped oscillation', 'decaying oscillation'], 'undamped oscillation'),
                bnum('(c) $K_D$', BO.KD, 's'), bnum('(d) $K_P$', BO.KP), bnum('(e) $K_P$ for complex poles', BO.Kcx), bnum('(f) $\\zeta$', BO.zeta)],
            hints: [T`Close the loop: $s^2 - 0.03 + 0.9(K_P + K_Ds) = 0$.`, T`With $K_D = 0$ there is no $s$ term, so the roots are $\pm\sqrt{0.03 - 0.9K_P}$.`, T`The design polynomial is $(s + 0.2)^2 + 0.3^2 = s^2 + 0.4s + 0.13$.`],
            steps: [T`(a) With $K_D = 0$ the poles are $\pm\sqrt{0.03 - 0.9K_P}$: a stable and an unstable real pole until $K_P = 0.03/0.9 = ${g(BO.K0)}$, where both reach the origin.`,
                T`(b) Above that they sit on the imaginary axis at $\pm j\sqrt{0.9K_P - 0.03}$: an undamped oscillation. Gain alone adds no damping, so $K_P$ alone cannot stabilize the booster; the root locus runs along the imaginary axis.`,
                T`(c, d) Matching $s^2 + 0.9K_Ds + 0.9K_P - 0.03$ to $s^2 + 0.4s + 0.13$: $K_D = 0.4/0.9 = ${g(BO.KD)}$ s and $K_P = 0.16/0.9 = ${g(BO.KP)}$.`,
                T`(e) With $K_D$ fixed the poles are real while $0.16 \geq 4(0.9K_P - 0.03)$, that is up to $K_P = 0.07/0.9 = ${g(BO.Kcx)}$; above it they move vertically along $\text{Re}\,s = -0.2$, and the loop is stable for every $K_P > ${g(BO.K0)}$.`,
                T`(f) $\omega_n = \sqrt{0.13} = ${g(Math.sqrt(0.13))}$ rad/s and $\zeta = 0.2/\omega_n = ${g(BO.zeta)}$: the 5 s time constant comes from $1/0.2$.`],
            changes: 'The course’s root-locus sketches are asked as their key gains; part (d)’s Matlab impulse response is left out.',
            verify: () => { const K0 = bis(K => maxRe([1, 0, 0.9 * K - 0.03]) > 1e-12 ? 1 : -1, 0, 1), r2 = boRoots(2 * K0, 0)[0];
                const s = cx(-0.2, 0.3), s2 = cm(s, s), [KD, KP] = rsolve([[0.9 * s.re, 0.9], [0.9 * s.im, 0]], [0.03 - s2.re, -s2.im]);
                const Kcx = bis(K => boRoots(K, KD)[0].im > 0 ? 1 : -1, 0.04, 1), d = boRoots(KP, KD)[0];
                return [K0, Math.abs(r2.re) < 1e-12 && r2.im > 0 ? 'undamped oscillation' : 'unstable', KD, KP, Kcx, -d.re / cabs(d)]; }}),
    ]);

    /* ---------------- Recitation 1: a stability augmentation system for a B747 ---------------- */
    const GP1 = {num: [-1.1569, -0.3435], den: [1, 0.7410, 0.9272]}, PD1 = cx(-1.8, 2.4);
    GP1.z = -0.3435 / 1.1569; GP1.p = quad(...GP1.den);
    const angTo = q => cphase(cs(PD1, q));
    const R1 = {sum: angTo(cx(GP1.z)) - angTo(GP1.p[0]) - angTo(GP1.p[1])};
    R1.need = angTo(GP1.p[0]) + angTo(GP1.p[1]) - 180; R1.zc = PD1.re - PD1.im / Math.tan(R1.need / DEG);
    R1.Kmag = cabs(cs(PD1, GP1.p[0])) * cabs(cs(PD1, GP1.p[1])) / cabs(cs(PD1, cx(R1.zc))); R1.Kc = -R1.Kmag / 1.1569;
    R1.ess = 1 / (1 + R1.Kc * (-R1.zc) / (-GP1.z) * (-0.3435 / 0.9272));
    R1.needp = 180 + R1.sum; R1.pc = PD1.re - PD1.im / Math.tan(R1.needp / DEG);
    R1.Kc2 = -cabs(cs(PD1, GP1.p[0])) * cabs(cs(PD1, GP1.p[1])) * cabs(cs(PD1, cx(R1.pc))) / cabs(cs(PD1, cx(GP1.z))) / 1.1569;
    R1.third = -(0.7410 - R1.pc) - 2 * PD1.re; // the closed-loop poles sum to −(0.741 − p_c)
    R1.ess2 = 1 / (1 + R1.Kc2 / (-R1.pc) * (-0.3435 / 0.9272));
    const GPTXT = T`A B747’s stability augmentation loop has the plant $G_p(s) = -\dfrac{1.1569s + 0.3435}{s^2 + 0.7410s + 0.9272}$ in a unity-feedback loop with a compensator $G_c(s)$. The closed-loop dominant poles should have $\omega_n = 3$ rad/s and $\zeta = 0.6$, that is $s = -1.8 \pm 2.4j$.`;
    chapter('mit1630', {slug: 'rec1', title: 'Recitation 1', word: 'example', url: url('rec01'), topic: 'control', level: 3, from: FROM, minutes: '20–30 min',
        prereq: T`The angle condition $\sum\angle(s - z_i) - \sum\angle(s - p_i) = (2l + 1)180^\circ$ for $s$ on the positive-gain root locus, and the magnitude condition $|K| = \prod|s - p_i|/\prod|s - z_i|$; a compensator $G_c(s) = K_c\dfrac{s - z_c}{s - p_c}$.`,
        idea: 'Worked by hand with only the angle and magnitude conditions: a pole the loop needs is not on the locus, so a compensator bends the locus through it. Watch the plant’s negative gain, which is easy to miss.'}, [
        Q('1', {title: 'A lag compensator that cancels the zero', minutes: '20–30 min', text: T`${GPTXT} (a) Find the angle $\angle(s - z_1) - \angle(s - p_1) - \angle(s - p_2)$ at $s = -1.8 + 2.4j$, where $z_1$ is the plant’s zero and $p_{1,2}$ its poles: is this point on the locus for proportional feedback? Now use $G_c(s) = K_c\dfrac{s - z_c}{s - p_c}$ with $p_c = z_1$, cancelling the plant’s zero. Find (b) $z_c$ and (c) $K_c$ that put the closed-loop poles at $-1.8 \pm 2.4j$, and (d) the steady-state error to a unit step, in percent.`,
            parts: [ang('(a) Angle sum', R1.sum), bnum('(b) $z_c$', R1.zc), bnum('(c) $K_c$', R1.Kc), bnum('(d) Step error', R1.ess * 100, '%')],
            printed: [-124.84, -2.82, -2.471, null],
            hints: [T`In root-locus form $G_p(s) = -1.1569\dfrac{s + ${g(-GP1.z)}}{s^2 + 0.7410s + 0.9272}$: zero $${g(GP1.z)}$, poles $${g(GP1.p[0].re)} \pm ${g(GP1.p[0].im)}j$, and a negative gain.`, T`With the zero cancelled, the angle condition is $\angle(s - z_c) - \angle(s - p_1) - \angle(s - p_2) = (2l + 1)180^\circ$.`, T`The magnitude condition gives the total loop gain $|K_cK_p|$; its sign must make $K_cK_p$ positive.`, T`For a unity loop the step error is $1/(1 + L(0))$.`],
            steps: [T`(a) $\angle(s - z_1) = ${g(angTo(cx(GP1.z)))}^\circ$, $\angle(s - p_1) = ${g(angTo(GP1.p[0]))}^\circ$, $\angle(s - p_2) = ${g(angTo(GP1.p[1]))}^\circ$: the sum is $${g(R1.sum)}^\circ$, not an odd multiple of $180^\circ$ (nor even), so no proportional gain puts a pole there.`,
                T`(b) With $p_c = z_1$: $\angle(s - z_c) = ${g(angTo(GP1.p[0]) + angTo(GP1.p[1]))}^\circ - 180^\circ = ${g(R1.need)}^\circ$. Then $\tan${g(R1.need)}^\circ = 2.4/(-1.8 - z_c)$, so $z_c = -1.8 - 2.4/\tan${g(R1.need)}^\circ = ${g(R1.zc)}$: a lag compensator, its pole nearer the origin than its zero.`,
                T`(c) $|K| = \dfrac{|s - p_1||s - p_2|}{|s - z_c|} = \dfrac{${g(cabs(cs(PD1, GP1.p[0])))}\times${g(cabs(cs(PD1, GP1.p[1])))}}{${g(cabs(cs(PD1, cx(R1.zc))))}} = ${g(R1.Kmag)}$, and $|K_c| = ${g(R1.Kmag)}/1.1569 = ${g(-R1.Kc)}$. The plant’s gain is negative, so $K_c = ${g(R1.Kc)}$: $G_c(s) = ${g(R1.Kc)}\dfrac{s + ${g(-R1.zc, 3)}}{s + ${g(-GP1.z)}}$.`,
                T`A check: $1 + G_cG_p = 0$ becomes $s^2 + 0.741s + 0.9272 + ${g(R1.Kmag)}(s + ${g(-R1.zc)}) = s^2 + 3.6s + 9$, exactly the target.`,
                T`(d) $L(0) = G_c(0)G_p(0) = (${g(R1.Kc)}\times${g(-R1.zc)}/${g(-GP1.z)})(-0.3435/0.9272) = ${g(1 / R1.ess - 1)}$, so the step error is $1/(1 + ${g(1 / R1.ess - 1)}) = ${g(R1.ess * 100, 3)}\%$.`],
            changes: 'The recitation’s design, with the angle and gain asked as answers; the steady-state error is added (the recitation shows the step response).',
            verify: () => { const Gp = s => cd(pval(GP1.num, s), pval(GP1.den, s)), W = cd(sc(-1, cs(PD1, cx(GP1.z))), Gp(PD1)); // K_c(s − z_c) = −(s − z_1)/G_p(s)
                const Kc = W.im / PD1.im, zc = PD1.re - W.re / Kc;
                const Np = psc(Kc, pmul([1, -zc], GP1.num)), Dp = pmul([1, -GP1.z], GP1.den), T0 = rval(Np, 0) / (rval(Dp, 0) + rval(Np, 0));
                return [cphase(cd(Gp(PD1), cx(-1.1569))), zc, Kc, (1 - T0) * 100]; }}),
        Q('2', {title: 'A compensator with only a pole', minutes: '20–30 min', text: T`${GPTXT} Try instead $G_c(s) = \dfrac{K_c}{s - p_c}$. Find (a) $p_c$ and (b) $K_c$ that put two closed-loop poles at $-1.8 \pm 2.4j$, (c) the third closed-loop pole, and (d) the steady-state error to a unit step, in percent.`,
            parts: [bnum('(a) $p_c$', R1.pc), bnum('(b) $K_c$', R1.Kc2), bnum('(c) Third pole', R1.third), bnum('(d) Step error', R1.ess2 * 100, '%')],
            printed: [-3.47, -6.658, null, null],
            hints: [T`Without the compensator the angle sum at $-1.8 + 2.4j$ is $${g(R1.sum)}^\circ$; the new pole must take away enough to reach $-180^\circ$.`, T`The magnitude condition now has three poles and one zero.`, T`The sum of the closed-loop poles is minus the $s^2$ coefficient of $(s - p_c)(s^2 + 0.741s + 0.9272) - K_c(1.1569s + 0.3435)$.`],
            steps: [T`(a) $${g(R1.sum)}^\circ - \angle(s - p_c) = -180^\circ$ needs $\angle(s - p_c) = ${g(R1.needp)}^\circ$: $p_c = -1.8 - 2.4/\tan${g(R1.needp)}^\circ = ${g(R1.pc)}$.`,
                T`(b) $|K| = \dfrac{|s - p_1||s - p_2||s - p_c|}{|s - z_1|} = ${g(-R1.Kc2 * 1.1569)}$, and with the plant’s negative gain $K_c = -${g(-R1.Kc2 * 1.1569)}/1.1569 = ${g(R1.Kc2)}$.`,
                T`(c) The closed-loop polynomial is $s^3 + ${g(0.741 - R1.pc)}s^2 + \dots$; two of its roots sum to $-3.6$, so the third is $-${g(0.741 - R1.pc)} + 3.6 = ${g(R1.third)}$: slower than the poles we placed, so it dominates the response.`,
                T`(d) $L(0) = \dfrac{K_c}{-p_c}\cdot\dfrac{-0.3435}{0.9272} = ${g(1 / R1.ess2 - 1)}$, so the step error is $1/(1 + ${g(1 / R1.ess2 - 1)}) = ${g(R1.ess2 * 100, 3)}\%$. Placing two poles is not the whole design: the lag compensator of example 1 is far better.`],
            changes: 'The recitation’s second design, with the third pole and the step error (which the recitation shows in a plot) asked as numbers.',
            verify: () => { const Gp = s => cd(pval(GP1.num, s), pval(GP1.den, s)), G = Gp(PD1), Kc = -PD1.im / G.im, pc = PD1.re + Kc * G.re; // K_c G_p(s) = −(s − p_c)
                const cl = padd(pmul([1, -pc], GP1.den), psc(Kc, GP1.num)), third = proots(cl).find(r => !r.im).re, T0 = Kc * GP1.num[1] / rval(cl, 0);
                return [pc, Kc, third, (1 - T0) * 100]; }}),
    ]);

    /* ---------------- Recitation 2: lead design for a radar tracker ---------------- */
    const RD = {K1: 1 / 0.02, K2: 20 * 5, K3: 2500 / 10, PMs: 90 - 45 * Math.log10(50)};
    RD.wx = Math.sqrt((-1 + Math.sqrt(1 + 0.04 * RD.K3 ** 2)) / 0.02); RD.PMx = 90 - Math.atan(0.1 * RD.wx) * DEG;
    RD.lead = Math.asin(4 / 6) * DEG; RD.z = 50 / Math.sqrt(5); RD.p = 50 * Math.sqrt(5); RD.K = RD.z * 50 / 10;
    { const {K, z, p} = RD, x = proots([0.01 / p ** 2, 0.01 + 1 / p ** 2, 1 - K * K / (z * z), -K * K]).find(r => !r.im && r.re > 0).re; RD.wc = Math.sqrt(x);
      RD.PM = 90 - Math.atan(0.1 * RD.wc) * DEG + Math.atan(RD.wc / z) * DEG - Math.atan(RD.wc / p) * DEG; }
    const Lrd = (w, K = RD.K, z = RD.z, p = RD.p) => { const s = cx(0, w); return cd(cm(cx(K), ca(cd(s, cx(z)), cx(1))), cm(cm(s, ca(sc(0.1, s), cx(1))), ca(cd(s, cx(p)), cx(1)))); };
    RD.S5 = 1 / cabs(ca(cx(1), Lrd(5)));
    const RADAR = T`A radar tracker has $G(s) = \dfrac{1}{s(0.1s + 1)}$ in a unity-feedback loop with a series compensator $G_c(s)$. The specifications: (1) the steady-state error to a ramp at most 2% of its slope; (2) the error to sinusoids up to 5 rad/s at most about 5%; (3) crossover near 50 rad/s; (4) the break frequencies of $G_c$ no more than a factor 5 apart; (5) a phase margin of about $50^\circ$.`;
    chapter('mit1630', {slug: 'rec2', title: 'Recitation 2', word: 'example', url: url('rec02'), topic: 'control', level: 3, from: FROM, minutes: '20–30 min',
        prereq: T`Straight-line (asymptotic) Bode plots; crossover frequency and phase margin; the ramp error $1/K_v$ of a type-1 loop; the sensitivity $S = 1/(1 + L)$; a lead compensator $\dfrac{s/z + 1}{s/p + 1}$ with its largest phase lead $\sin^{-1}\dfrac{p/z - 1}{p/z + 1}$ at $\sqrt{zp}$.`,
        idea: 'Each specification becomes a line the Bode plot must clear. Gain alone meets the error specifications and the bandwidth, but leaves almost no phase margin; a lead compensator centred on crossover buys the margin back.'}, [
        Q('1', {title: 'What gain alone can do', minutes: '15–25 min', text: T`${RADAR} Using the straight-line Bode plot, find the gain $K$ of $G_c(s) = K$ that (a) just meets specification (1), (b) just meets specification (2), and (c) puts crossover at 50 rad/s. (d) Estimate the phase margin with $K$ from (c), taking the phase of $1/(0.1s + 1)$ as falling linearly with $\log\omega$ from $0^\circ$ at 1 rad/s to $-90^\circ$ at 100 rad/s. With the exact frequency response and that $K$, find (e) the crossover frequency and (f) the phase margin.`,
            parts: [bnum('(a) $K$ for the ramp error', RD.K1), bnum('(b) $K$ for the sinusoids', RD.K2), bnum('(c) $K$ for crossover at 50 rad/s', RD.K3), ang('(d) Estimated phase margin', RD.PMs), bnum('(e) Crossover', RD.wx, 'rad/s'), ang('(f) Phase margin', RD.PMx)],
            printed: [50, 100, 250, 13.5, null, null],
            hints: [T`The loop is type 1 with $K_v = K$; the ramp error is $1/K_v$.`, T`Below 10 rad/s the straight-line magnitude is $K/\omega$; the error to a sinusoid is about $1/|L|$, so ask for $|L(j5)| \geq 20$.`, T`Above 10 rad/s the straight line falls as $10K/\omega^2$. Exactly, $|L(j\omega)|^2 = K^2/(\omega^2(1 + 0.01\omega^2))$.`],
            steps: [T`(a) $1/K \leq 0.02$: $K \geq ${g(RD.K1)}$. (b) $K/5 \geq 20$: $K \geq ${g(RD.K2)}$ (by the straight line; the true magnitude is a little lower, an accepted approximation).`,
                T`(c) At 50 rad/s the straight line is $10K/50^2$; for it to be 1, $K = ${g(RD.K3)}$. (With $K = 100$ it crossed at $\sqrt{1000} = 31.6$ rad/s, and is $10/25 = 0.4$ at 50 rad/s, so the gain must rise by 2.5.)`,
                T`(d) The phase at 50 rad/s is about $-90^\circ - 90^\circ\log_{10}50/2 = ${g(-180 + RD.PMs)}^\circ$: a margin of only $${g(RD.PMs, 3)}^\circ$.`,
                T`(e) Exactly: $0.01\omega^4 + \omega^2 - K^2 = 0$ gives $\omega^2 = \dfrac{-1 + \sqrt{1 + 0.04K^2}}{0.02}$, $\omega_c = ${g(RD.wx)}$ rad/s. (f) $\text{PM} = 90^\circ - \tan^{-1}(0.1\omega_c) = ${g(RD.PMx)}^\circ$. Specifications (1)–(3) are met; (5) is far from it.`],
            changes: 'The recitation’s gain design, with the exact crossover and phase margin added beside its straight-line estimates.',
            verify: () => { const Kv1 = 1e-6 * cabs(Lrd(1e-6, 1, 1e9, 1e9)), asym = (w, K) => K / w / Math.max(1, w / 10);
                const K3 = bis(K => asym(50, K) - 1, 1, 1e4), wx = bis(w => cabs(Lrd(w, K3, 1e12, 1e12)) - 1, 1, 200);
                return [1 / (0.02 * Kv1), bis(K => asym(5, K) - 20, 1, 1e4), K3, 180 + (-90 - 90 * Math.min(1, Math.max(0, Math.log10(50) / 2))), wx, 180 + cphase(Lrd(wx, K3, 1e12, 1e12))]; }}),
        Q('2', {title: 'A lead compensator', minutes: '20–30 min', text: T`${RADAR} Use $G_c(s) = K\dfrac{s/z + 1}{s/p + 1}$ with $p = 5z$. (a) What is the largest phase lead such a compensator can give? (b) Place it to give that lead at 50 rad/s: find $z$ and (c) $p$. (d) With the straight-line plot, find $K$ that puts crossover back at 50 rad/s. With the exact frequency response, find (e) the crossover frequency, (f) the phase margin and (g) the error to a 5 rad/s sinusoid, $|S(j5)| = 1/|1 + L(j5)|$, in percent.`,
            parts: [ang('(a) Largest lead', RD.lead), bnum('(b) $z$', RD.z, 'rad/s'), bnum('(c) $p$', RD.p, 'rad/s'), bnum('(d) $K$', RD.K), bnum('(e) Crossover', RD.wc, 'rad/s'), ang('(f) Phase margin', RD.PM), bnum('(g) $|S(j5)|$', RD.S5 * 100, '%')],
            printed: [null, 22.36, 111.8, 111.8, null, null, null],
            hints: [T`The lead peaks at the geometric mean of the breaks, $\sqrt{zp} = z\sqrt5$, and is $\sin^{-1}\dfrac{5 - 1}{5 + 1}$ there.`, T`Between $z$ and $p$ the straight-line magnitude of $L$ is $K\dfrac{\omega/z}{\omega\cdot\omega/10} = \dfrac{10K}{z\omega}$.`, T`Exactly, $|L|^2 = \dfrac{K^2(1 + \omega^2/z^2)}{\omega^2(1 + 0.01\omega^2)(1 + \omega^2/p^2)}$; it is a cubic in $\omega^2$.`],
            steps: [T`(a) $\phi_\text{max} = \sin^{-1}(4/6) = ${g(RD.lead)}^\circ$ (the straight-line estimate $45^\circ\log_{10}5$ gives only $31^\circ$).`,
                T`(b, c) $z\sqrt5 = 50$: $z = ${g(RD.z)}$ rad/s and $p = 5z = ${g(RD.p)}$ rad/s.`,
                T`(d) With $K = 250$ the lead raises the high-frequency gain and crossover moves out. On the straight line $|L(j50)| = 10K/(50z) = 1$ gives $K = 5z = ${g(RD.K)}$, still above the 100 that specification (2) needs: $G_c(s) = ${g(RD.K)}\dfrac{s/${g(RD.z)} + 1}{s/${g(RD.p)} + 1} = ${g(RD.K * RD.p / RD.z)}\dfrac{s + ${g(RD.z)}}{s + ${g(RD.p)}}$.`,
                T`(e) Solving $|L(j\omega)| = 1$ exactly: $\omega_c = ${g(RD.wc)}$ rad/s. (f) $\text{PM} = 90^\circ - \tan^{-1}(0.1\omega_c) + \tan^{-1}(\omega_c/z) - \tan^{-1}(\omega_c/p) = ${g(RD.PM)}^\circ$.`,
                T`(g) $|L(j5)| = ${g(cabs(Lrd(5)))}$ and $|S(j5)| = ${g(RD.S5 * 100, 3)}\%$: every specification is met.`],
            changes: 'The recitation’s lead design, with the exact crossover, phase margin and sinusoid error added. Part (a) is the exact peak lead; the recitation estimates about 40°.',
            verify: () => { const lead = w => cphase(ca(cx(1), cx(0, w / RD.z))) - cphase(ca(cx(1), cx(0, w / (5 * RD.z)))), wm = Math.exp(gmax(l => lead(Math.exp(l)), 0, 8));
                const z = bis(zz => Math.sqrt(zz * 5 * zz) - 50, 1, 50), K = bis(k => 10 * k / (z * 50) - 1, 1, 1e3), wc = bis(w => cabs(Lrd(w, K, z, 5 * z)) - 1, 10, 200);
                const D = pmul(pmul([1, 0], [0.1, 1]), [1 / (5 * z), 1]), S = cd(pval(D, cx(0, 5)), pval(padd(D, [K / z, K]), cx(0, 5)));
                return [lead(wm), z, 5 * z, K, wc, 180 + cphase(Lrd(wc, K, z, 5 * z)), cabs(S) * 100]; }}),
    ]);

    /* ---------------- Homework 2: Nyquist and Bode ---------------- */
    const wrapNeg = d => { while (d > 0) d -= 360; while (d <= -360) d += 360; return d; }; // a phase in (−360°, 0°]
    /* Count the closed-loop right-half-plane poles from Routh's first column (no zero entries arise here). */
    const routhRHP = p => { let rows = [p.filter((_, i) => i % 2 === 0), p.filter((_, i) => i % 2 === 1)], first = [rows[0][0], rows[1][0]];
        while (first.length < p.length) { const [a, b] = rows, nxt = a.slice(1).map((x, i) => (b[0] * x - a[0] * (b[i + 1] || 0)) / b[0]); rows = [b, nxt.length ? nxt : [0]]; first.push(nxt[0] ?? 0); }
        let ch = 0; for (let i = 1; i < first.length; i++) if (Math.sign(first[i]) !== Math.sign(first[i - 1])) ch++; return ch; };
    /* Newton's method for one complex root of p from z, for the checks. */
    const newtonRoot = (p, z) => { const d = pder(p); for (let i = 0; i < 100; i++) z = cs(z, cd(pval(p, z), pval(d, z))); return z; };
    /* The change in the argument of 1 + G(jω) as ω runs from −W to W, in turns (counterclockwise positive). */
    const windings = (G, W = 1e4, n = 200001) => { let prev = null, tot = 0;
        for (let i = 0; i < n; i++) { const u = -1 + 2 * i / (n - 1), w = Math.sign(u) * W * (10 ** (8 * Math.abs(u)) - 1) / (1e8 - 1), a = Math.atan2(...(v => [v.im, v.re])(ca(cx(1), G(w))));
            if (prev !== null) { let d = a - prev; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; tot += d; } prev = a; }
        return tot / (2 * Math.PI); };
    const NA = [12, 60], DA = pmul([1, 0], pmul([2.5, 1], [1, 1])), GA = w => cd(pval(NA, cx(0, w)), pval(DA, cx(0, w)));
    const H2a = {cl: padd(DA, NA)}; H2a.rhp = routhRHP(H2a.cl);
    H2a.wc = Math.sqrt(proots([6.25, 7.25, 1 - 144, -3600]).find(r => !r.im && r.re > 0).re); // 144(x + 25) = x(6.25x + 1)(x + 1), x = ω²
    H2a.PM = 180 - 90 - Math.atan(2.5 * H2a.wc) * DEG - Math.atan(H2a.wc) * DEG + Math.atan(H2a.wc / 5) * DEG;
    H2a.w180 = Math.sqrt(60 / 108); H2a.m180 = 12 * Math.hypot(5, H2a.w180) / (H2a.w180 * Math.hypot(1, 2.5 * H2a.w180) * Math.hypot(1, H2a.w180));
    const NB = [30, 30], DB = pmul([1, 0.1], pmul([1, -2], [1, 8])), GB = w => cd(pval(NB, cx(0, w)), pval(DB, cx(0, w)));
    const H2b = {cl: padd(DB, NB)}; H2b.rhp = routhRHP(H2b.cl);
    H2b.K = (1.6 - 6.1 * 15.4) / (30 - 6.1 * 30); H2b.w = Math.sqrt(-15.4 + 30 * H2b.K); // Routh: 6.1(30K − 15.4) = 30K − 1.6
    const NC = [0.1, 0.01], DC = pmul([1, 5], [1, 0, 4]);
    const H2c = {cl: padd(DC, NC)}; H2c.rhp = routhRHP(H2c.cl); H2c.r = proots(H2c.cl).find(r => r.im > 0); H2c.zeta = -H2c.r.re / cabs(H2c.r);
    /* Homework 2, problem 2: G = (10s + 1)/((s + 1)(s/3.16 + 1)²) · K/(s/p + 1). */
    const A316 = 3.16, G2 = (w, K = 1, p = 10) => { const s = cx(0, w), a = ca(cd(s, cx(A316)), cx(1)); return cd(cm(cx(K), ca(sc(10, s), cx(1))), cm(cm(ca(s, cx(1)), cm(a, a)), ca(cd(s, cx(p)), cx(1)))); };
    const ph2 = (w, p = 10) => (Math.atan(10 * w) - Math.atan(w) - 2 * Math.atan(w / A316) - Math.atan(w / p)) * DEG;
    const wc2 = (K = 1, p = 10) => { const L = padd(pmul(pmul([1, 1], pmul([1 / A316 ** 2, 1], [1 / A316 ** 2, 1])), [1 / p ** 2, 1]), psc(-K * K, [100, 1])); // |D|² − K²|N|² in x = ω²
        return Math.sqrt(Math.max(...proots(L).filter(r => !r.im && r.re > 1e-9).map(r => r.re))); };
    const H2 = {wc: wc2()}; H2.PM = 180 + ph2(H2.wc); H2.w180 = bis(w => ph2(w) + 180, 1, 100); H2.GM = -20 * Math.log10(cabs(G2(H2.w180)));
    H2.w160 = bis(w => ph2(w) + 160, 1, 100); H2.K = 1 / cabs(G2(H2.w160)); H2.p = bis(p => 180 + ph2(wc2(1, p), p) - 20, 11, 60);
    const NYQ = T`For each of these open-loop transfer functions in a unity negative-feedback loop, the course asks for the root locus, the Nyquist plot and the asymptotic Bode plot, noting when a method cannot be used.`;
    chapter('mit1630', {slug: 'hw2', title: 'Homework 2', word: 'problem', url: url('assn02'), topic: 'control', level: 3, from: FROM, minutes: '20–30 min',
        prereq: T`The Nyquist criterion $Z = N + P$ ($Z$ closed-loop poles in the right half plane, $P$ open-loop ones, $N$ clockwise encirclements of $-1$); gain and phase margins and when they mean something (stable open loop, a single crossover); Routh’s array.`,
        idea: 'Three loops that each break one of the easy rules: one that margins say is unstable, one that is open-loop unstable yet stable when closed, and one with open-loop poles on the imaginary axis. Then margins put to work, choosing a gain or a filter for a given phase margin.'}, [
        Q('1a', {say: '1(a)', title: 'A loop the margins call unstable', minutes: '20–30 min', text: T`${NYQ} Here $G(s) = \dfrac{60(s/5 + 1)}{s(s/0.4 + 1)(s + 1)}$. Find (a) the number of closed-loop poles in the right half plane, (b) the gain crossover frequency and (c) the phase margin, (d) the phase crossover frequency (where the phase is $-180^\circ$), and (e) the factor by which the gain must be reduced to make the closed loop stable.`,
            parts: [bnum('(a) Closed-loop RHP poles', H2a.rhp), bnum('(b) Gain crossover', H2a.wc, 'rad/s'), ang('(c) Phase margin', H2a.PM), bnum('(d) Phase crossover', H2a.w180, 'rad/s'), bnum('(e) Gain reduction factor', H2a.m180)],
            hints: [T`$G(s) = \dfrac{12(s + 5)}{s(2.5s + 1)(s + 1)}$: the closed-loop polynomial is $2.5s^3 + 3.5s^2 + 13s + 60$.`, T`$|G(j\omega)| = 1$ becomes a cubic in $\omega^2$. The phase is $-90^\circ - \tan^{-1}2.5\omega - \tan^{-1}\omega + \tan^{-1}(\omega/5)$.`, T`$G(j\omega)$ is real where the imaginary part of $N(j\omega)\overline{D(j\omega)}$ vanishes.`],
            steps: [T`(a) Routh’s first column: $2.5,\ 3.5,\ (3.5\cdot13 - 2.5\cdot60)/3.5 = ${g((3.5 * 13 - 150) / 3.5)},\ 60$. Two sign changes: two closed-loop poles in the right half plane.`,
                T`(b) $144(\omega^2 + 25) = \omega^2(6.25\omega^2 + 1)(\omega^2 + 1)$ gives $\omega_c = ${g(H2a.wc)}$ rad/s. (c) The phase there is $${g(H2a.PM - 180)}^\circ$, so $\text{PM} = ${g(H2a.PM)}^\circ$: negative, as the Nyquist plot shows by encircling $-1$ twice.`,
                T`(d) With $D(j\omega) = -3.5\omega^2 + j(\omega - 2.5\omega^3)$ and $N = 60 + 12j\omega$, $\text{Im}\,N\bar D = -60\omega + 108\omega^3 = 0$: $\omega_{180} = \sqrt{60/108} = ${g(H2a.w180)}$ rad/s.`,
                T`(e) There $|G| = ${g(H2a.m180)}$, so the gain must fall by that factor (${g(20 * Math.log10(H2a.m180), 3)} dB) before the plot stops encircling $-1$. The open loop is stable (the pole at the origin is taken around), so the margins mean what they usually do.`],
            changes: 'The course asks for three hand-drawn plots; the values that decide stability on them are asked instead.',
            verify: () => { const z = proots(H2a.cl).filter(r => r.re > 0).length, wc = bis(w => cabs(GA(w)) - 1, 0.5, 20), w180 = bis(w => GA(w).im, 0.2, 2), Kc = bis(K => maxRe(padd(DA, psc(K, NA))), 1e-3, 1);
                return [z, wc, 180 + wrapNeg(cphase(GA(wc))), w180, 1 / Kc]; }}),
        Q('1b', {say: '1(b)', title: 'An unstable plant, stable in the loop', minutes: '20–30 min', text: T`${NYQ} Here $G(s) = \dfrac{30(s + 1)}{(s + 0.1)(s - 2)(s + 8)}$. Find (a) the number of open-loop poles in the right half plane and (b) of closed-loop poles there, (c) the number of counterclockwise encirclements of $-1$ the Nyquist plot must make, (d) the factor by which the gain can be reduced before the loop goes unstable, and (e) the frequency at which it then oscillates.`,
            parts: [bnum('(a) Open-loop RHP poles', 1), bnum('(b) Closed-loop RHP poles', H2b.rhp), bnum('(c) Counterclockwise encirclements', 1), bnum('(d) Gain factor', H2b.K), bnum('(e) Frequency', H2b.w, 'rad/s')],
            hints: [T`The closed-loop polynomial is $(s + 0.1)(s - 2)(s + 8) + 30K(s + 1) = s^3 + 6.1s^2 + (30K - 15.4)s + 30K - 1.6$.`, T`$Z = N + P$ with $N$ counted clockwise: $Z = 0$ and $P = 1$ need one counterclockwise encirclement.`, T`At the stability boundary the Routh condition $6.1(30K - 15.4) = 30K - 1.6$ holds; the auxiliary equation from the $s^2$ row gives the frequency.`],
            steps: [T`(a) The pole at $+2$. (b) With $K = 1$: $s^3 + 6.1s^2 + 14.6s + 28.4$; $6.1\times14.6 = 89.1 > 28.4$, so all three roots are in the left half plane.`,
                T`(c) $Z = N + P$: $0 = N + 1$, so $N = -1$: one counterclockwise encirclement. The plot starts at $G(0) = 30/(0.1\cdot(-2)\cdot8) = -18.75$, on the negative real axis beyond $-1$.`,
                T`(d) Lower $K$ until Routh fails: $6.1(30K - 15.4) = 30K - 1.6$ gives $153K = 92.34$, $K = ${g(H2b.K)}$ (${g(20 * Math.log10(H2b.K), 3)} dB): this loop has a lower gain limit, not an upper one.`,
                T`(e) Then $6.1s^2 + 30K - 1.6 = 0$: $\omega = \sqrt{30K - 15.4} = ${g(H2b.w)}$ rad/s. With an unstable open loop, “phase margin” and “gain margin” read off a Bode plot mislead; the Nyquist count is what decides.`],
            changes: 'The course asks for three hand-drawn plots; the values that decide stability on them are asked instead.',
            verify: () => { const Kl = bis(K => maxRe(padd(DB, psc(K, NB))), 0.3, 1), w = Math.max(...proots(padd(DB, psc(Kl, NB))).map(r => r.im));
                return [proots(DB).filter(r => r.re > 0).length, proots(H2b.cl).filter(r => r.re > 0).length, Math.round(windings(GB)), Kl, w]; }}),
        Q('1c', {say: '1(c)', title: 'Open-loop poles on the imaginary axis', minutes: '15–25 min', text: T`${NYQ} Here $G(s) = \dfrac{0.1(s + 0.1)}{(s + 5)(s^2 + 4)}$. Find (a) the number of closed-loop poles in the right half plane, (b) the damping ratio and (c) the frequency of the lightly damped closed-loop pair, and (d) for which positive gains the closed loop is stable.`,
            parts: [bnum('(a) Closed-loop RHP poles', H2c.rhp), bnum('(b) Damping ratio', H2c.zeta), bnum('(c) Frequency', H2c.r.im, 'rad/s'), bchoice('(d) Stable for', ['small gains only', 'large gains only', 'every positive gain'], 'every positive gain')],
            hints: [T`The closed-loop polynomial is $(s + 5)(s^2 + 4) + 0.1K(s + 0.1) = s^3 + 5s^2 + (4 + 0.1K)s + 20 + 0.01K$.`, T`The open-loop poles $\pm2j$ sit on the imaginary axis: the Bode magnitude is infinite at 2 rad/s, and the Nyquist contour must detour around them.`],
            steps: [T`(a) With $K = 1$: $s^3 + 5s^2 + 4.1s + 20.01$. Routh: $5\times4.1 = 20.5 > 20.01$, so no right-half-plane poles, by a slim margin.`,
                T`(b, c) The roots are $${g(proots(H2c.cl).find(r => !r.im).re)}$ and $${g(H2c.r.re, 3)} \pm ${g(H2c.r.im)}j$: the pair barely moves off the imaginary axis, $\zeta = ${g(H2c.zeta)}$.`,
                T`(d) For any $K > 0$, $5(4 + 0.1K) = 20 + 0.5K > 20 + 0.01K$: stable for every positive gain, but never well damped at this gain. The root locus shows the poles at $\pm2j$ leaving into the left half plane; asymptotic Bode margins cannot be used here.`],
            changes: 'The course asks for three hand-drawn plots; the closed-loop poles and the stable range are asked instead.',
            verify: () => { const r = newtonRoot(H2c.cl, cx(0, 2.1)), stable = [0.01, 0.1, 1, 10, 100, 1e4].every(K => maxRe(padd(DC, psc(K, NC))) < 0);
                return [proots(H2c.cl).filter(r => r.re > 0).length, -r.re / cabs(r), r.im, stable ? 'every positive gain' : 'small gains only']; }}),
        Q('2', {title: 'A filter’s effect on the margins', minutes: '25–35 min', text: T`A unity negative-feedback loop has $G(s) = G_p(s)G_f(s)$ with the plant $G_p(s) = \dfrac{10s + 1}{(s + 1)(s/3.16 + 1)^2}$ and a low-pass filter $G_f(s) = \dfrac{K}{s/p + 1}$. With $K = 1$ and $p = 10$, find (a) the gain crossover frequency, (b) the phase margin and (c) the gain margin. (d) Keeping $p = 10$, find $K$ for a phase margin of $20^\circ$. (e) Keeping $K = 1$, find $p$ for a phase margin of $20^\circ$.`,
            parts: [bnum('(a) Crossover', H2.wc, 'rad/s'), ang('(b) Phase margin', H2.PM), bnum('(c) Gain margin', H2.GM, 'dB', 0.02), bnum('(d) $K$', H2.K), bnum('(e) $p$', H2.p, 'rad/s')],
            hints: [T`The phase is $\tan^{-1}10\omega - \tan^{-1}\omega - 2\tan^{-1}(\omega/3.16) - \tan^{-1}(\omega/p)$; it does not depend on $K$.`, T`$|G(j\omega)|^2 = \dfrac{K^2(100\omega^2 + 1)}{(1 + \omega^2)(1 + \omega^2/3.16^2)^2(1 + \omega^2/p^2)}$.`, T`For (d), find where the phase is $-160^\circ$ and choose $K$ to make $|G| = 1$ there. For (e), raising $p$ removes phase lag near crossover.`],
            steps: [T`(a) Solving $|G| = 1$: $\omega_c = ${g(H2.wc)}$ rad/s. (b) The phase there is $${g(ph2(H2.wc))}^\circ$: $\text{PM} = ${g(H2.PM)}^\circ$.`,
                T`(c) The phase reaches $-180^\circ$ at $${g(H2.w180)}$ rad/s, where $|G| = ${g(cabs(G2(H2.w180)))}$: $\text{GM} = ${g(H2.GM)}$ dB. Both margins are positive, so the loop is stable, but only just.`,
                T`(d) The phase is $-160^\circ$ at $${g(H2.w160)}$ rad/s, where $|G| = ${g(1 / H2.K)}$ with $K = 1$; so $K = ${g(H2.K)}$ moves crossover there. Lowering $K$ shifts the whole magnitude plot down and leaves the phase alone.`,
                T`(e) Raising $p$ moves the filter’s lag out of the crossover region: $p = ${g(H2.p)}$ rad/s gives $\text{PM} = 20^\circ$ at $\omega_c = ${g(wc2(1, H2.p))}$ rad/s. A faster filter buys margin; a lower gain does too, but costs low-frequency performance.`],
            changes: 'The course asks for the answers from an asymptotic Bode sketch, checked with sisotool; the exact values are asked here (the sketch gives about the same).',
            verify: () => { const wc = bis(w => cabs(G2(w)) - 1, 3, 30), w180 = bis(w => G2(w).im, 8.5, 12), pm = (K, p) => { const w = bis(x => cabs(G2(x, K, p)) - 1, 2, 40); return 180 + wrapNeg(cphase(G2(w, K, p))); };
                return [wc, 180 + wrapNeg(cphase(G2(wc))), -20 * Math.log10(cabs(G2(w180))), bis(K => pm(K, 10) - 20, 0.5, 0.95), bis(p => pm(1, p) - 20, 11, 60)]; }}),
    ]);

    /* ---------------- Recitation 3: linearity and linearization ---------------- */
    const CAR = {m: 1200, rho: 1.2, Scx: 0.7, v: 29, gam: 2 / DEG, gr: 9.81};
    CAR.ue = 0.5 * CAR.rho * CAR.Scx * CAR.v ** 2 + CAR.m * CAR.gr * Math.sin(CAR.gam); CAR.A = -CAR.rho * CAR.Scx * CAR.v / CAR.m; CAR.B = 1 / CAR.m;
    const carF = (v, u) => -CAR.rho * CAR.Scx * v * v / (2 * CAR.m) - CAR.gr * Math.sin(CAR.gam) + u / CAR.m;
    chapter('mit1630', {slug: 'rec3', title: 'Recitation 3', word: 'example', url: url('rec03'), topic: 'control', level: 2, from: FROM, minutes: '10–20 min',
        prereq: T`A system is linear when the response to $\alpha u_1 + \beta u_2$ is $\alpha y_1 + \beta y_2$, and time-invariant when delaying the input only delays the output. Linearizing $\dot x = f(x, u)$ about an equilibrium: $\delta\dot x = \dfrac{\partial f}{\partial x}\delta x + \dfrac{\partial f}{\partial u}\delta u$.`,
        idea: 'Two definitions tested on simple systems, and then the step that makes state-space control possible: replacing a nonlinear model by a linear one about an operating point, here a car holding speed up a hill.'}, [
        Q('1', {title: 'Linear? Time-invariant?', minutes: '10–15 min', text: T`Classify two systems. (a, b) $y(t) = u(t) + 1$: linear or nonlinear, time-invariant or time-varying? (c, d) $y(t) = 2t^3u(t)$: the same two questions.`,
            parts: [bchoice('(a) $y = u + 1$', ['linear', 'nonlinear'], 'nonlinear'), bchoice('(b) $y = u + 1$', ['time-invariant', 'time-varying'], 'time-invariant'), bchoice('(c) $y = 2t^3u$', ['linear', 'nonlinear'], 'linear'), bchoice('(d) $y = 2t^3u$', ['time-invariant', 'time-varying'], 'time-varying')],
            hints: [T`Try the zero input: a linear system must give the zero output.`, T`Delay the input by $T$, then compare with the output delayed by $T$.`],
            steps: [T`(a) $u = 0$ gives $y = 1$, not 0: nonlinear (it is affine). (b) Delaying first or last both give $u(t - T) + 1$: time-invariant.`,
                T`(c) $2t^3(\alpha u_1 + \beta u_2) = \alpha\,2t^3u_1 + \beta\,2t^3u_2$: linear. (d) Delaying the output gives $2(t - T)^3u(t - T)$, but feeding a delayed input gives $2t^3u(t - T)$: time-varying.`],
            changes: 'The recitation’s two systems, its four conclusions asked as choices.',
            verify: () => { const S1 = (u, t) => u(t) + 1, S2 = (u, t) => 2 * t ** 3 * u(t), u1 = t => Math.sin(1.3 * t), u2 = t => Math.cos(0.7 * t) + t, ts = [0.3, 1.1, 2.7], Td = 0.9;
                const lin = S => ts.every(t => Math.abs(S(x => 2 * u1(x) - 3 * u2(x), t) - (2 * S(u1, t) - 3 * S(u2, t))) < 1e-9), ti = S => ts.every(t => Math.abs(S(x => u1(x - Td), t) - S(u1, t - Td)) < 1e-9);
                return [lin(S1) ? 'linear' : 'nonlinear', ti(S1) ? 'time-invariant' : 'time-varying', lin(S2) ? 'linear' : 'nonlinear', ti(S2) ? 'time-invariant' : 'time-varying']; }}),
        Q('2', {title: 'A car on a hill, linearized', minutes: '15–20 min', text: T`A car of mass $m = 1200$ kg climbs a road inclined at $\gamma = 2^\circ$. Along the road $\dot v = -\dfrac{\rho Sc_x}{2m}v^2 - g\sin\gamma + \dfrac{u}{m}$, with $\rho = 1.2\ \text{kg/m}^3$, $Sc_x = 0.7\ \text{m}^2$, $g = 9.81\ \text{m/s}^2$ and $u$ the wheel traction. To hold $\bar v = 29$ m/s, find (a) the traction $u_e$. Linearize, $\delta\dot v = A\,\delta v + B\,\delta u$: find (b) $A$ and (c) $B$, (d) the time constant of the linear model, and (e) by how much 100 N more traction would raise the steady speed, by the linear model.`,
            parts: [bnum('(a) $u_e$', CAR.ue, 'N'), bnum('(b) $A$', CAR.A, '1/s'), bnum('(c) $B$', CAR.B * 1e4, '×10⁻⁴ 1/kg'), bnum('(d) Time constant', -1 / CAR.A, 's'), bnum('(e) Speed change', -CAR.B / CAR.A * 100, 'm/s')],
            hints: [T`At equilibrium $\dot v = 0$: the traction balances drag and the slope.`, T`$A = \partial f/\partial v = -\rho Sc_x\bar v/m$ and $B = \partial f/\partial u = 1/m$.`, T`In steady state $0 = A\,\delta v + B\,\delta u$.`],
            steps: [T`(a) Drag $\tfrac12\rho Sc_x\bar v^2 = \tfrac12(1.2)(0.7)(29^2) = ${g(0.5 * CAR.rho * CAR.Scx * CAR.v ** 2)}$ N; slope $mg\sin\gamma = ${g(CAR.m * CAR.gr * Math.sin(CAR.gam))}$ N; $u_e = ${g(CAR.ue)}$ N.`,
                T`(b) $A = -\dfrac{1.2\times0.7\times29}{1200} = ${g(CAR.A)}\ \text{s}^{-1}$. (c) $B = 1/1200 = ${g(CAR.B * 1e4)}\times10^{-4}\ \text{kg}^{-1}$.`,
                T`(d) $\tau = -1/A = ${g(-1 / CAR.A)}$ s: speed responds slowly to traction, because drag changes little for a small change of speed.`,
                T`(e) $\delta v = -B\,\delta u/A = 100/(\rho Sc_x\bar v) = ${g(-CAR.B / CAR.A * 100)}$ m/s. (The nonlinear model gives ${g(Math.sqrt((CAR.ue + 100 - CAR.m * CAR.gr * Math.sin(CAR.gam)) / (0.5 * CAR.rho * CAR.Scx)) - CAR.v, 3)} m/s: the linear model is good for small changes only.)`],
            changes: 'The recitation linearizes the car symbolically about “65 mph”; metric numbers are given here (29 m/s is 104 km/h, about 65 mph) and the results asked as values.',
            verify: () => { const h = 1e-4, ue = bis(u => carF(CAR.v, u), 0, 5000), A = (carF(CAR.v + h, ue) - carF(CAR.v - h, ue)) / (2 * h), B = (carF(CAR.v, ue + 1) - carF(CAR.v, ue - 1)) / 2;
                return [ue, A, B * 1e4, -1 / A, -B / A * 100]; }}),
    ]);

    /* ---------------- Homework 3: a glider, and predators and prey ---------------- */
    const GL = {k1: 61.6594, k2: 4.8747e-5, gam: -0.15, v: 50.8691, gr: 9.81};
    GL.n = Math.cos(GL.gam);
    const glF = ([gm, v], n) => [(-Math.cos(gm) + n) * GL.gr / v, -Math.sin(gm) * GL.gr - GL.k1 * n * n * GL.gr / (v * v) - GL.k2 * v * v * GL.gr];
    GL.A = [[Math.sin(GL.gam) * GL.gr / GL.v, (Math.cos(GL.gam) - GL.n) * GL.gr / GL.v ** 2], [-Math.cos(GL.gam) * GL.gr, 2 * GL.k1 * GL.n ** 2 * GL.gr / GL.v ** 3 - 2 * GL.k2 * GL.v * GL.gr]];
    GL.B = [GL.gr / GL.v, -2 * GL.k1 * GL.n * GL.gr / GL.v ** 2];
    { const [[a11], [a21, a22]] = GL.A, [b1, b2] = GL.B; GL.zero = a11 - a21 * b1 / b2; GL.dc = (a21 * b1 - a11 * b2) / (a11 * a22); GL.Kmax = -a11 * a22 / (a21 * b1 - a11 * b2); }
    const GLTXT = T`A simplified glider model is $\dot\gamma = (n - \cos\gamma)\dfrac{g}{v}$, $\dot v = -g\sin\gamma - k_1n^2\dfrac{g}{v^2} - k_2v^2g$, where $\gamma$ is the flight-path angle (rad), $v$ the airspeed (m/s), $n = L/mg$ the load factor, $k_1 = 61.6594$, $k_2 = 4.8747\times10^{-5}$ and $g = 9.81\ \text{m/s}^2$. The glider flies at $\gamma = -0.15$ rad and $v = 50.8691$ m/s.`;
    const LV = {al: 2, be: 0.5, u: 1.5}; LV.x1 = LV.al / LV.be; LV.x2 = LV.u / LV.be; LV.w = Math.sqrt(LV.al * LV.u);
    const lvF = ([x1, x2]) => [x1 * (LV.u - LV.be * x2), x2 * (-LV.al + LV.be * x1)];
    chapter('mit1630', {slug: 'hw3', title: 'Homework 3', word: 'problem', url: url('assn03'), topic: 'control', level: 3, from: FROM, minutes: '20–30 min',
        prereq: T`Equilibria of $\dot x = f(x, u)$; the Jacobians $A = \partial f/\partial x$ and $B = \partial f/\partial u$ at an equilibrium; the transfer function $C(sI - A)^{-1}B$; eigenvalues of a triangular matrix are its diagonal entries.`,
        idea: 'Two nonlinear models brought to state space: a glider’s flight path and speed, and a predator–prey pair. Linearization gives poles, zeros and gain limits, and tells you when it cannot tell you anything.'}, [
        Q('3a', {say: '3(a, b)', title: 'A glider’s equilibrium, linearized', minutes: '20–30 min', text: T`${GLTXT} (a) Find the load factor $n$ that holds this equilibrium. With state $[\gamma\ v]^T$ and input $n$, linearize: find (b) $A_{11}$, (c) $A_{21}$ and (d) $A_{22}$ of the matrix $A$ ($A_{12}$ is zero here), and (e) $B_1$ and (f) $B_2$.`,
            parts: [bnum('(a) $n$', GL.n), bnum('(b) $A_{11}$', GL.A[0][0], '1/s'), bnum('(c) $A_{21}$', GL.A[1][0], 'm/s²'), bnum('(d) $A_{22}$', GL.A[1][1], '1/s'), bnum('(e) $B_1$', GL.B[0], 'rad/s'), bnum('(f) $B_2$', GL.B[1], 'm/s²')],
            hints: [T`$\dot\gamma = 0$ needs $n = \cos\gamma$. Check that $\dot v$ then vanishes too.`, T`Differentiate each right-hand side by $\gamma$, $v$ and $n$, then put in the equilibrium values.`],
            steps: [T`(a) $n = \cos(-0.15) = ${g(GL.n, 6)}$; with it $\dot v = ${g(glF([GL.gam, GL.v], GL.n)[1], 2)}$, zero to the precision of the data.`,
                T`(b) $\partial\dot\gamma/\partial\gamma = \dfrac{g\sin\gamma}{v} = ${g(GL.A[0][0])}\ \text{s}^{-1}$; $\partial\dot\gamma/\partial v = -(n - \cos\gamma)g/v^2 = 0$ at equilibrium.`,
                T`(c) $\partial\dot v/\partial\gamma = -g\cos\gamma = ${g(GL.A[1][0])}$; (d) $\partial\dot v/\partial v = \dfrac{2k_1n^2g}{v^3} - 2k_2vg = ${g(GL.A[1][1])}\ \text{s}^{-1}$.`,
                T`(e) $\partial\dot\gamma/\partial n = g/v = ${g(GL.B[0])}$; (f) $\partial\dot v/\partial n = -\dfrac{2k_1ng}{v^2} = ${g(GL.B[1])}$: more lift raises the path and costs speed (induced drag).`],
            changes: 'Parts (a) and (b) of the course’s problem, with the linearized matrices asked entry by entry.',
            verify: () => { const h = 1e-6, x0 = [GL.gam, GL.v], n = bis(nn => glF(x0, nn)[0], 0.5, 1.5), d = (i, j) => { const p = [...x0], m = [...x0]; p[j] += h; m[j] -= h; return (glF(p, n)[i] - glF(m, n)[i]) / (2 * h); };
                return [n, d(0, 0), d(1, 0), d(1, 1), (glF(x0, n + h)[0] - glF(x0, n - h)[0]) / (2 * h), (glF(x0, n + h)[1] - glF(x0, n - h)[1]) / (2 * h)]; }}),
        Q('3c', {say: '3(c, d)', title: 'The glider’s speed loop', minutes: '20–30 min', text: T`${GLTXT} Its linearization about this equilibrium, with state $[\gamma\ v]^T$ and input $n$, is $A = \begin{bmatrix}${g(GL.A[0][0])} & 0\\ ${g(GL.A[1][0])} & ${g(GL.A[1][1])}\end{bmatrix}$, $B = \begin{bmatrix}${g(GL.B[0])}\\ ${g(GL.B[1])}\end{bmatrix}$, and the output is $v$. Find (a) the slower and (b) the faster open-loop pole, (c) the zero of the transfer function from $n$ to $v$, and (d) its steady-state gain. (e) With unity negative feedback $\delta n = -K\,\delta v$, what is the largest $K > 0$ for which the loop is stable?`,
            parts: [bnum('(a) Slower pole', GL.A[0][0], '1/s'), bnum('(b) Faster pole', GL.A[1][1], '1/s'), bnum('(c) Zero', GL.zero, '1/s'), bnum('(d) Steady-state gain', GL.dc, 'm/s'), bnum('(e) Largest $K$', GL.Kmax * 1e4, '×10⁻⁴ s/m')],
            hints: [T`$A$ is triangular.`, T`$\dfrac{v(s)}{n(s)} = \dfrac{B_2s + A_{21}B_1 - A_{11}B_2}{(s - A_{11})(s - A_{22})}$.`, T`Closing the loop adds $K$ times the numerator to the denominator; both coefficients must stay positive.`],
            steps: [T`(a, b) The poles are the diagonal entries: $${g(GL.A[0][0])}$ (the flight path) and $${g(GL.A[1][1])}$ (the speed), both stable and slow, with time constants of ${g(-1 / GL.A[0][0], 3)} s and ${g(-1 / GL.A[1][1], 3)} s.`,
                T`(c) The numerator $B_2s + A_{21}B_1 - A_{11}B_2 = ${g(GL.B[1])}s ${sg(GL.A[1][0] * GL.B[0] - GL.A[0][0] * GL.B[1])}$ vanishes at $s = ${g(GL.zero)}$.`,
                T`(d) At $s = 0$: $\dfrac{${g(GL.A[1][0] * GL.B[0] - GL.A[0][0] * GL.B[1])}}{${g(GL.A[0][0] * GL.A[1][1], 3)}} = ${g(GL.dc)}$ m/s per unit of load factor: pulling up slows the glider a great deal in the end.`,
                T`(e) The closed-loop polynomial is $s^2 + (${g(-GL.A[0][0] - GL.A[1][1])} ${sg(GL.B[1])}K)s + ${g(GL.A[0][0] * GL.A[1][1], 3)} ${sg(GL.A[1][0] * GL.B[0] - GL.A[0][0] * GL.B[1])}K$. The constant term turns negative above $K = ${g(GL.Kmax * 1e4)}\times10^{-4}$: since the steady-state gain is negative, negative feedback on $v$ is positive feedback at low frequency, and only a tiny gain is tolerated.`],
            changes: 'Parts (c) and (d) of the course’s problem; the root locus it asks for in Matlab is replaced by its open-loop poles, zero and stable gain range.',
            verify: () => { const A = GL.A, b = GL.B, c = [0, 1], G = s => tfAt(A, b, c, cx(s)), ev = eig(A).map(r => r.re).sort((x, y) => y - x);
                const zero = bis(s => G(s).re, -10, -1), Kmax = bis(K => maxRe(charpoly(madd(A, mm(col(b), row(c.map(x => K * x))), -1))), 1e-6, 0.01);
                return [ev[0], ev[1], zero, G(0).re, Kmax * 1e4]; }}),
        Q('5', {title: 'Predators and prey', minutes: '20–30 min', text: T`The system $\dot x_1 = x_1(u - \beta x_2)$, $\dot x_2 = x_2(-\alpha + \beta x_1)$ models prey $x_1$ and predators $x_2$; take $\alpha = 2$, $\beta = 0.5$ and a constant input $u = 1.5$. Is the system (a) linear or nonlinear, (b) time-invariant or time-varying? Find the positive equilibrium, (c) $x_1$ and (d) $x_2$. (e) Linearized about it, at what frequency does the system oscillate? (f) What does the linearization say about the stability of the nonlinear system there?`,
            parts: [bchoice('(a)', ['linear', 'nonlinear'], 'nonlinear'), bchoice('(b)', ['time-invariant', 'time-varying'], 'time-invariant'), bnum('(c) $x_1$', LV.x1), bnum('(d) $x_2$', LV.x2), bnum('(e) Frequency', LV.w, 'rad/s'),
                bchoice('(f) The linearization says', ['asymptotically stable', 'unstable', 'nothing: its eigenvalues are on the imaginary axis'], 'nothing: its eigenvalues are on the imaginary axis')],
            hints: [T`Products of states (and of state and input) make it nonlinear; nothing depends on $t$ explicitly.`, T`At an equilibrium with both populations nonzero, both brackets vanish.`, T`The Jacobian is $\begin{bmatrix}u - \beta x_2 & -\beta x_1\\ \beta x_2 & -\alpha + \beta x_1\end{bmatrix}$.`],
            steps: [T`(a, b) Nonlinear (the products $x_1x_2$ and $x_1u$) and time-invariant. (c, d) $u = \beta x_2$ and $\alpha = \beta x_1$: $x_1 = \alpha/\beta = ${g(LV.x1)}$, $x_2 = u/\beta = ${g(LV.x2)}$ (the other equilibrium is the origin).`,
                T`(e) There the Jacobian is $\begin{bmatrix}0 & -\alpha\\ u & 0\end{bmatrix} = \begin{bmatrix}0 & -2\\ 1.5 & 0\end{bmatrix}$, with eigenvalues $\pm j\sqrt{\alpha u} = \pm j${g(LV.w)}$: an oscillation of period ${g(2 * Math.PI / LV.w)} s.`,
                T`(f) Eigenvalues on the imaginary axis leave the question to the nonlinear terms: Lyapunov’s indirect method says nothing. (In fact the populations cycle around the equilibrium for every $u > 0$, the classic Lotka–Volterra orbits; for $u \leq 0$ there is no positive equilibrium.)`],
            changes: 'The course’s optional problem, worked symbolically there; numbers are given here so that the equilibrium and the frequency can be asked.',
            verify: () => { let x = [3, 2]; const h = 1e-7, J = p => [0, 1].map(i => [0, 1].map(j => { const a = [...p], b = [...p]; a[j] += h; b[j] -= h; return (lvF(a)[i] - lvF(b)[i]) / (2 * h); }));
                for (let i = 0; i < 50; i++) { const d = rsolve(J(x), lvF(x)); x = [x[0] - d[0], x[1] - d[1]]; }
                const nl = Math.abs(lvF([2 * x[0], 2 * x[1]])[0]) > 1e-9; // doubling an equilibrium is not an equilibrium
                let y = [x[0] + 1e-3, x[1]], t = 0, last = null; const cross = [], dt = 1e-3, f = (_, p) => lvF(p);
                while (t < 20) { const yn = rk4(f, t, y, dt); if (y[1] - x[1] < 0 && yn[1] - x[1] >= 0) cross.push(t + dt * (x[1] - y[1]) / (yn[1] - y[1])); y = yn; t += dt; }
                const per = (cross[cross.length - 1] - cross[0]) / (cross.length - 1), Jx = J(x), tr0 = Math.abs(Jx[0][0] + Jx[1][1]) < 1e-6;
                return [nl ? 'nonlinear' : 'linear', 'time-invariant', x[0], x[1], 2 * Math.PI / per, tr0 ? 'nothing: its eigenvalues are on the imaginary axis' : 'asymptotically stable']; }}),
    ]);

    /* ---------------- Homework 4: modes, transfer matrices, controllability and observability ---------------- */
    const H4A = [[-6, 1], [-5, 0]], H4B = K => [1, K], H4C = [1, 0];
    const H4K = quad(1, -6, 5).map(r => r.re).sort((a, b) => a - b); // det Mc = −(K² − 6K + 5)
    const H4D = [1, 6, 33, 150, 200], H4N = [1, -4, 3], H4cl = padd(H4D, psc(15, H4N)); // u = Ky with K = −15: D − KN
    const H4r = proots(H4cl).filter(r => r.im > 0).sort((a, b) => b.re - a.re), H4dom = H4r[0], H4fast = H4r[1];
    /* The transfer matrix of problem 3 and its residues at −2, −3 and −5 (worked by partial fractions). */
    const H4G = s => [[cd(cx(7), ca(s, cx(2))), cd(ca(sc(2, s), cx(8)), pval([1, 5, 6], s))], [cd(ca(sc(3, s), cx(15)), pval([1, 7, 10], s)), cd(cx(5), ca(s, cx(3)))]];
    const H4res = {'-2': [[7, 4], [3, 0]], '-3': [[0, -2], [0, 5]], '-5': [[0, 0], [0, 0]]};
    chapter('mit1630', {slug: 'hw4', title: 'Homework 4', word: 'problem', url: url('assn04'), topic: 'control', level: 3, from: FROM, minutes: '20–30 min',
        prereq: T`$G(s) = C(sI - A)^{-1}B + D$; the controllability matrix $M_c = [B\ AB\ \cdots\ A^{n-1}B]$ and observability matrix $M_o = [C;\ CA;\ \cdots;\ CA^{n-1}]$; a pole–zero cancellation in $G(s)$ signals a mode that is uncontrollable or unobservable; modes $e^{\lambda_it}$ and their eigenvectors.`,
        idea: 'What a transfer function hides: a state-space model can have more states than its transfer function shows, when a mode cannot be reached by the input or seen at the output. Then feedback moves the modes, and a matrix of transfer functions needs a minimal realization.'}, [
        Q('1', {title: 'A parameter that hides a mode', minutes: '15–25 min', text: T`A system has $A = \begin{bmatrix}-6 & 1\\ -5 & 0\end{bmatrix}$, $B = \begin{bmatrix}1\\ K\end{bmatrix}$, $C = \begin{bmatrix}1 & 0\end{bmatrix}$. Its transfer function is $G(s) = \dfrac{s + K}{(s + 1)(s + 5)}$. Find (a) the smaller and (b) the larger value of $K$ for which the system is not controllable. (c) For which $K$ is it observable? Find the pole left in $G(s)$ (d) when $K = 5$ and (e) when $K = 1$.`,
            parts: [bnum('(a) Smaller $K$', H4K[0]), bnum('(b) Larger $K$', H4K[1]), bchoice('(c) Observable', ['for all K', 'except K = 1 and K = 5', 'for no K'], 'for all K'), bnum('(d) Pole for $K = 5$', -1), bnum('(e) Pole for $K = 1$', -5)],
            hints: [T`$M_c = [B\ AB] = \begin{bmatrix}1 & K - 6\\ K & -5\end{bmatrix}$; it loses rank where its determinant vanishes.`, T`$M_o = \begin{bmatrix}C\\ CA\end{bmatrix} = \begin{bmatrix}1 & 0\\ -6 & 1\end{bmatrix}$ does not involve $K$.`],
            steps: [T`(a, b) $\det M_c = -5 - K(K - 6) = -(K^2 - 6K + 5) = -(K - 1)(K - 5)$: controllability is lost at $K = ${g(H4K[0])}$ and $K = ${g(H4K[1])}$.`,
                T`(c) $\det M_o = 1$ whatever $K$ is: observable for all $K$.`,
                T`(d) At $K = 5$, $G(s) = \dfrac{s + 5}{(s + 1)(s + 5)} = \dfrac{1}{s + 1}$: the mode at $-5$ cancels. (e) At $K = 1$ the mode at $-1$ cancels, leaving $\dfrac{1}{s + 5}$.`,
                T`The cancellations happen exactly where controllability is lost: the input cannot excite the cancelled mode, so it disappears from the transfer function, while the output can still see it if the initial state starts it.`],
            changes: 'The course’s problem, with its discussion asked as the two gains, the observability and the surviving poles.',
            verify: () => { const dc = K => { const M = ctrb(H4A, col(H4B(K))); return M[0][0] * M[1][1] - M[0][1] * M[1][0]; }, obs = [-3, 0, 1, 2.5, 5, 9].every(K => rank(obsv(H4A, row(H4C))) === 2);
                const pole = K => { const s = cx(2), G = tfAt(H4A, H4B(K), H4C, s); return cs(s, cd(cx(1), G)).re; };
                return [bis(dc, 0, 3), bis(dc, 3, 8), obs ? 'for all K' : 'for no K', pole(5), pole(1)]; }}),
        Q('2', {title: 'Modes before and after feedback', minutes: '20–30 min', text: T`A system has $\dfrac{Y(s)}{U(s)} = \dfrac{s^2 - 4s + 3}{(s^2 + 6s + 8)(s^2 + 25)}$. (a) With $u = 0$, which mode dominates the response? Now apply $u = Ky$ with $K = -15$. For the dominant (slowest-decaying) closed-loop pair, find (b) its real part, (c) its frequency and (d) its damping ratio; for the other pair find (e) its real part and (f) its frequency.`,
            parts: [bchoice('(a) Dominant open-loop mode', ['the mode at −2', 'the mode at −4', 'the undamped oscillation at 5 rad/s'], 'the undamped oscillation at 5 rad/s'),
                bnum('(b) Real part', H4dom.re, '1/s'), bnum('(c) Frequency', H4dom.im, 'rad/s'), bnum('(d) Damping ratio', -H4dom.re / cabs(H4dom)), bnum('(e) Real part', H4fast.re, '1/s'), bnum('(f) Frequency', H4fast.im, 'rad/s')],
            hints: [T`The open-loop poles are $-2$, $-4$ and $\pm5j$.`, T`With $u = Ky$, $Y = G\,KY$ closes into the characteristic polynomial $D(s) - KN(s)$.`],
            steps: [T`(a) The modes at $-2$ and $-4$ decay; the pair $\pm5j$ never does, so the 5 rad/s oscillation dominates.`,
                T`With $K = -15$: $D + 15N = s^4 + 6s^3 + 33s^2 + 150s + 200 + 15s^2 - 60s + 45 = s^4 + 6s^3 + 48s^2 + 90s + 245$.`,
                T`Its roots are $${g(H4dom.re)} \pm ${g(H4dom.im)}j$ and $${g(H4fast.re)} \pm ${g(H4fast.im)}j$. (b–d) The slower pair, $\zeta = ${g(-H4dom.re / cabs(H4dom))}$, now dominates, with a time constant of ${g(-1 / H4dom.re, 3)} s. (e, f) The other decays in ${g(-1 / H4fast.re, 3)} s.`,
                T`Feedback moved every mode: the undamped oscillation is gone, at the price of the fast real modes, which have become a lightly damped pair. (The zeros at 1 and 3 are not moved by output feedback.)`],
            changes: 'The course asks for a state-space model and a modal analysis with Matlab; the modes are asked as values.',
            verify: () => { const A = [[-6, -33, -150, -200], [1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0]], b = [1, 0, 0, 0], c = [0, 1, -4, 3]; // controllable canonical form
                const Acl = madd(A, mm(col(b), row(c.map(x => -15 * x)))), p = charpoly(Acl), r1 = newtonRoot(p, cx(-1, 2.5)), r2 = newtonRoot(p, cx(-2, 5));
                const ol = eig(A).filter(r => r.re > -1e-9); return [ol.length === 2 && Math.abs(ol[0].im) > 4 ? 'the undamped oscillation at 5 rad/s' : 'the mode at −2', r1.re, r1.im, -r1.re / cabs(r1), r2.re, r2.im]; }}),
        Q('3', {title: 'A minimal realization of a transfer matrix', minutes: '20–30 min', text: T`A two-input, two-output system has $G(s) = \begin{bmatrix}\dfrac{7}{s + 2} & \dfrac{2s + 8}{s^2 + 5s + 6}\\[2mm] \dfrac{3s + 15}{s^2 + 7s + 10} & \dfrac{5}{s + 3}\end{bmatrix}$. Gilbert’s method writes $G(s) = \sum_i R_i/(s - p_i)$ and needs $\operatorname{rank}R_i$ states for each pole. Find the rank of the residue matrix at (a) $s = -2$, (b) $s = -3$ and (c) $s = -5$, and (d) the order of a minimal realization.`,
            parts: [bnum('(a) Rank at $-2$', 2), bnum('(b) Rank at $-3$', 1), bnum('(c) Rank at $-5$', 0), bnum('(d) Minimal order', 3)],
            hints: [T`Factor the denominators: $s^2 + 5s + 6 = (s + 2)(s + 3)$ and $s^2 + 7s + 10 = (s + 2)(s + 5)$.`, T`$\dfrac{3s + 15}{(s + 2)(s + 5)} = \dfrac{3}{s + 2}$: the pole at $-5$ cancels.`],
            steps: [T`Partial fractions: $\dfrac{2s + 8}{(s + 2)(s + 3)} = \dfrac{4}{s + 2} - \dfrac{2}{s + 3}$ and $\dfrac{3s + 15}{(s + 2)(s + 5)} = \dfrac{3}{s + 2}$.`,
                T`(a) $R_{-2} = \begin{bmatrix}7 & 4\\ 3 & 0\end{bmatrix}$, determinant $-12$: rank 2. (b) $R_{-3} = \begin{bmatrix}0 & -2\\ 0 & 5\end{bmatrix}$: rank 1. (c) $R_{-5} = 0$: rank 0.`,
                T`(d) A minimal realization has $2 + 1 + 0 = 3$ states. Stacking a realization entry by entry, or by columns over a common denominator, gives more states (some uncontrollable or unobservable), which Matlab’s minreal removes.`],
            changes: 'The course asks for two realizations built in Matlab; the residue ranks and the minimal order are asked here.',
            verify: () => { const e = 1e-7, res = p => H4G(cx(p + e)).map(r => r.map(z => Math.abs(z.re * e) < 1e-4 ? 0 : z.re * e)), rk = p => rank(res(p), 1e-4); // entries without a pole there are O(e): set to zero
                /* Build Gilbert's realization from the residues and check it is controllable, observable and right. */
                const blocks = [-2, -3, -5].map(p => { const R = res(p).map(r => r.map(x => Math.abs(x) < 1e-4 ? 0 : x)), r = rk(p);
                    if (r === 2) return {p, Cb: R, Bb: [[1, 0], [0, 1]]}; if (r === 0) return null;
                    const j = Math.abs(R[0][1]) + Math.abs(R[1][1]) > Math.abs(R[0][0]) + Math.abs(R[1][0]) ? 1 : 0, i = Math.abs(R[0][j]) > Math.abs(R[1][j]) ? 0 : 1;
                    return {p, Cb: R.map(rw => [rw[j]]), Bb: [R[i].map(x => x / R[i][j])]}; }).filter(Boolean);
                const n = blocks.reduce((s, b) => s + b.Bb.length, 0), A = msc(0, eye(n)), B = [], C = [[], []]; let k = 0;
                for (const b of blocks) for (let q = 0; q < b.Bb.length; q++) { A[k][k] = b.p; B.push(b.Bb[q]); C[0].push(b.Cb[0][q]); C[1].push(b.Cb[1][q]); k++; }
                const ok = rank(ctrb(A, B)) === n && rank(obsv(A, C)) === n && [0, 1].every(i => [0, 1].every(j => cabs(cs(tfAt(A, B.map(r => r[j]), C[i], cx(0.7)), H4G(cx(0.7))[i][j])) < 1e-6));
                return [rk(-2), rk(-3), rk(-5), ok ? n : -1]; }}),
    ]);

    /* ---------------- Recitation 7: controllability, observability, LQR by hand ---------------- */
    const R7 = {A: [[0, 1], [-8, -6]], B: [[0, 0], [1, 1]], C: [[2, 1], [-4, -2]]};
    R7.rc = rank(ctrb(R7.A, R7.B)); R7.ro = rank(obsv(R7.A, R7.C));
    const L7 = {A: [[-1, 0], [-1, 0]], b: [1, 0]};
    { const bb = -1, a = quad(1, 2, 2 * bb - 1).map(r => r.re).find(x => x > 0); L7.P = [[a, bb], [bb, -bb - a * bb]]; L7.K = [a, bb]; L7.pole = -(1 + a) / 2; } // b² = 1, a² + 2a + 2b − 1 = 0, c = −b − ab
    chapter('mit1630', {slug: 'rec7', title: 'Recitation 7', word: 'example', url: url('rec07'), topic: 'control', level: 3, from: FROM, minutes: '20–30 min',
        prereq: T`Left eigenvectors $w^T(\lambda I - A) = 0$ and right eigenvectors $(\lambda I - A)v = 0$: a mode is uncontrollable when $w^TB = 0$ and unobservable when $Cv = 0$. LQR: $u = -Kx$ with $K = R^{-1}B^TP$, where $P = P^T \succ 0$ solves $A^TP + PA + Q - PBR^{-1}B^TP = 0$.`,
        idea: 'A cancellation in a transfer matrix tracked down to the mode that cannot be seen, and then an LQR problem solved by hand: three scalar equations, several roots, and Sylvester’s criterion to pick the right one.'}, [
        Q('1', {title: 'Which mode is hidden', minutes: '15–25 min', text: T`A system has $A = \begin{bmatrix}0 & 1\\ -8 & -6\end{bmatrix}$, $B = \begin{bmatrix}0 & 0\\ 1 & 1\end{bmatrix}$, $C = \begin{bmatrix}2 & 1\\ -4 & -2\end{bmatrix}$. Its transfer matrix is a scalar function times a constant matrix. Find (a) the one pole left in $G(s)$ and (b) the entry $G_{11}(0)$; the ranks of (c) $M_c$ and (d) $M_o$; (e) the mode that cannot be seen at the output. (f) Is that mode controllable?`,
            parts: [bnum('(a) Pole of $G(s)$', -4), bnum('(b) $G_{11}(0)$', 0.25), bnum('(c) Rank of $M_c$', R7.rc), bnum('(d) Rank of $M_o$', R7.ro), bnum('(e) Unobservable mode', -2), bchoice('(f) Controllable', ['yes', 'no'], 'yes')],
            hints: [T`$(sI - A)^{-1} = \dfrac{1}{(s + 2)(s + 4)}\begin{bmatrix}s + 6 & 1\\ -8 & s\end{bmatrix}$.`, T`Every row of $M_o$ is a multiple of $[2\ 1]$.`, T`At $\lambda = -2$: the right eigenvector is $v = [1\ {-2}]^T$, the left one $w = [4\ 1]^T$.`],
            steps: [T`$G(s) = \dfrac{1}{(s + 2)(s + 4)}\begin{bmatrix}s + 2 & s + 2\\ -2(s + 2) & -2(s + 2)\end{bmatrix} = \dfrac{1}{s + 4}\begin{bmatrix}1 & 1\\ -2 & -2\end{bmatrix}$. (a) The pole at $-2$ cancels, leaving $-4$; (b) $G_{11}(0) = 1/4$.`,
                T`(c) $M_c = \begin{bmatrix}0 & 0 & 1 & 1\\ 1 & 1 & -6 & -6\end{bmatrix}$ has rank 2: controllable. (d) $M_o = \begin{bmatrix}2 & 1\\ -4 & -2\\ -8 & -4\\ 16 & 8\end{bmatrix}$ has rank 1: not observable.`,
                T`(e) $Cv = \begin{bmatrix}2 - 2\\ -4 + 4\end{bmatrix} = 0$ for the mode at $-2$: it is unobservable. (f) $w^TB = [4\ 1]\begin{bmatrix}0 & 0\\ 1 & 1\end{bmatrix} = [1\ 1] \neq 0$: it is controllable. The cancellation is the unobservable mode.`],
            changes: 'The recitation’s example, with its findings asked as values.',
            verify: () => { const G11 = s => tfAt(R7.A, [0, 1], [2, 1], s), s1 = cx(1), lams = eig(R7.A).map(r => r.re), unobs = lams.filter(l => pbhObs(R7.A, R7.C, l)), unctr = lams.filter(l => pbhCtrb(R7.A, R7.B, l));
                return [cs(s1, cd(cx(1), G11(s1))).re, G11(cx(0)).re, 2 - unctr.length, 2 - unobs.length, unobs[0], unctr.includes(unobs[0]) ? 'no' : 'yes']; }}),
        Q('2', {title: 'An LQR problem solved by hand', minutes: '25–35 min', text: T`Solve the LQR problem $A = \begin{bmatrix}-1 & 0\\ -1 & 0\end{bmatrix}$, $B = \begin{bmatrix}1\\ 0\end{bmatrix}$, $Q = I$, $R = 1$ by hand, writing $P = \begin{bmatrix}a & b\\ b & c\end{bmatrix}$. Find (a) $a$, (b) $b$ and (c) $c$, the gains (d) $K_1$ and (e) $K_2$, and (f) the closed-loop poles (they coincide).`,
            parts: [bnum('(a) $a = P_{11}$', L7.P[0][0]), bnum('(b) $b = P_{12}$', L7.P[0][1]), bnum('(c) $c = P_{22}$', L7.P[1][1]), bnum('(d) $K_1$', L7.K[0]), bnum('(e) $K_2$', L7.K[1]), bnum('(f) Closed-loop poles', L7.pole)],
            hints: [T`$A^TP + PA = \begin{bmatrix}-2a - 2b & -b - c\\ -b - c & 0\end{bmatrix}$ and $PBR^{-1}B^TP = \begin{bmatrix}a^2 & ab\\ ab & b^2\end{bmatrix}$.`, T`The Riccati equation gives $1 - b^2 = 0$, $-2a - 2b + 1 - a^2 = 0$ and $-b - c - ab = 0$.`, T`$P$ must be positive definite: $a > 0$ and $ac - b^2 > 0$.`],
            steps: [T`From $1 - b^2 = 0$, $b = \pm1$. With $b = 1$: $(a + 1)^2 = 0$, $a = -1$, not positive. With $b = -1$: $a^2 + 2a - 3 = (a + 3)(a - 1) = 0$, and $a > 0$ picks $a = 1$.`,
                T`(a–c) $c = -b - ab = 1 + 1 = 2$, so $P = \begin{bmatrix}1 & -1\\ -1 & 2\end{bmatrix}$, positive definite (determinant 1).`,
                T`(d, e) $K = R^{-1}B^TP = [1\ 0]P = [1\ {-1}]$.`,
                T`(f) $A - BK = \begin{bmatrix}-2 & 1\\ -1 & 0\end{bmatrix}$, with $\det(sI - A + BK) = s^2 + 2s + 1$: a double pole at $-1$. The open-loop integrator (the pole at 0) has been pulled into the left half plane.`],
            changes: 'The recitation’s worked example, its results asked as values; the closed-loop poles are added.',
            verify: () => { const {P, K} = lqrRDE(L7.A, L7.b, eye(2), 1, 0.002, 30), cl = madd(L7.A, mm(col(L7.b), row(K)), -1); return [P[0][0], P[0][1], P[1][1], K[0], K[1], (cl[0][0] + cl[1][1]) / 2]; }}),
    ]);

    /* ---------------- Homework 5: minimality, pole placement, LQR for a satellite ---------------- */
    const H5a = {A: [[-1, 3], [1, 6]], B: [[1, 1], [0, 0]], C: [[2, -1]]}, H5b = {A: [[1, 2, 1], [1, -3, 0], [-1, 0, -3]], B: [[0], [1], [1]], C: [[1, 0, 0]]};
    H5a.min = rank(ctrb(H5a.A, H5a.B)) === 2 && rank(obsv(H5a.A, H5a.C)) === 2; H5a.lam = (5 + Math.sqrt(61)) / 2;
    H5b.rc = rank(ctrb(H5b.A, H5b.B)); H5b.ro = rank(obsv(H5b.A, H5b.C)); // the characteristic polynomial is (s + 3)(s² + 2s − 4); C v = 0 for v = [0 1 −2]ᵀ at −3
    const H5p = {A: [[-5, 1], [14, 0]], b: [1, 1], c: [1, 0]}, k2of = (zwn2, wn2) => (wn2 + 14 - zwn2 + 5) / 18; // k1 + k2 = 2ζωn − 5, k1 + 19k2 = ωn² + 14
    H5p.k2 = k2of(13, 36); H5p.k1 = 13 - 5 - H5p.k2; H5p.k2b = k2of(2 * 0.7 * 20, 400);
    const SAT = {M: 8, rho: 1}; SAT.K = [1 / SAT.rho, Math.sqrt(2 * SAT.M / SAT.rho)];
    SAT.x = t => 40 * Math.exp(-t / 4) * Math.sin(t / 4); SAT.v = t => 10 * Math.exp(-t / 4) * (Math.cos(t / 4) - Math.sin(t / 4)); // poles −1/4 ± j/4, x(0) = 0, v(0) = 10
    chapter('mit1630', {slug: 'hw5', title: 'Homework 5', word: 'problem', url: url('assn05'), topic: 'control', level: 3, from: FROM, minutes: '20–30 min',
        prereq: T`Controllable, observable, stabilizable (every uncontrollable mode stable), detectable (every unobservable mode stable), minimal (controllable and observable); full-state feedback $u = -Kx$ places the poles of $A - BK$; LQR minimises $\int(x^TQx + u^TRu)\,dt$; $x(t) = e^{At}x(0)$.`,
        idea: 'Classifying realizations, placing poles by hand (and seeing how gains grow with how far the poles move), and an LQR design for a satellite worked from the Riccati equation to the motion it produces.'}, [
        Q('1', {title: 'Minimal or not', minutes: '20–30 min', text: T`System (a): $A = \begin{bmatrix}-1 & 3\\ 1 & 6\end{bmatrix}$, $B = \begin{bmatrix}1 & 1\\ 0 & 0\end{bmatrix}$, $C = \begin{bmatrix}2 & -1\end{bmatrix}$, $D = \begin{bmatrix}1 & 0\end{bmatrix}$. System (b): $A = \begin{bmatrix}1 & 2 & 1\\ 1 & -3 & 0\\ -1 & 0 & -3\end{bmatrix}$, $B = \begin{bmatrix}0\\ 1\\ 1\end{bmatrix}$, $C = \begin{bmatrix}1 & 0 & 0\end{bmatrix}$, $D = -1$. (a) Is system (a) minimal? (b) Find its unstable eigenvalue. For system (b) find the ranks of (c) $M_c$ and (d) $M_o$ and (e) the unobservable mode. Is system (b) (f) detectable and (g) minimal?`,
            parts: [bchoice('(a) System (a)', ['minimal', 'not minimal'], H5a.min ? 'minimal' : 'not minimal'), bnum('(b) Unstable eigenvalue', H5a.lam), bnum('(c) Rank of $M_c$', H5b.rc), bnum('(d) Rank of $M_o$', H5b.ro), bnum('(e) Unobservable mode', -3),
                bchoice('(f) System (b)', ['detectable', 'not detectable'], 'detectable'), bchoice('(g) System (b)', ['minimal', 'not minimal'], 'not minimal')],
            hints: [T`System (a): $M_c = [B\ AB]$ has the columns $[1\ 0]^T$ and $[-1\ 1]^T$; $M_o = \begin{bmatrix}2 & -1\\ -3 & 0\end{bmatrix}$.`, T`System (b): $\det(sI - A) = s^3 + 5s^2 + 2s - 12 = (s + 3)(s^2 + 2s - 4)$.`, T`For each eigenvalue, check whether $C$ annihilates its eigenvector.`],
            steps: [T`(a) Both matrices of system (a) have rank 2: controllable and observable, so minimal. (b) $\det(sI - A) = s^2 - 5s - 9$: eigenvalues $(5 \pm \sqrt{61})/2$, that is $${g(H5a.lam)}$ and $${g((5 - Math.sqrt(61)) / 2)}$. Unstable, but minimal; stability is a separate question.`,
                T`(c) System (b): $M_c = \begin{bmatrix}0 & 3 & -6\\ 1 & -3 & 12\\ 1 & -3 & 6\end{bmatrix}$, rank ${H5b.rc}: controllable. (d) $M_o = \begin{bmatrix}1 & 0 & 0\\ 1 & 2 & 1\\ 2 & -4 & -2\end{bmatrix}$: its last two columns are proportional, rank ${H5b.ro}.`,
                T`(e) The eigenvalues are $-3$ and $-1 \pm \sqrt5$. At $-3$, $(A + 3I)v = 0$ gives $v = [0\ 1\ {-2}]^T$ and $Cv = 0$: the mode at $-3$ is unobservable.`,
                T`(f) It is stable, so system (b) is detectable (and stabilizable, being controllable). (g) Not observable, so not minimal: a second-order model has the same transfer function.`],
            changes: 'The course’s problem, with its conclusions asked as choices and values.',
            verify: () => { const lamA = eig(H5a.A).map(r => r.re), minA = lamA.every(l => !pbhCtrb(H5a.A, H5a.B, l) && !pbhObs(H5a.A, H5a.C, l));
                let x = [1, 1]; for (let i = 0; i < 200; i++) { const y = mm(H5a.A, col(x)).map(r => r[0]), nrm = Math.hypot(...y); x = y.map(v => v / nrm); } const lam = mm(row(x), mm(H5a.A, col(x)))[0][0];
                const lamB = eig(H5b.A).map(r => r.re), unobs = lamB.filter(l => pbhObs(H5b.A, H5b.C, l)), unctr = lamB.filter(l => pbhCtrb(H5b.A, H5b.B, l));
                return [minA ? 'minimal' : 'not minimal', lam, 3 - unctr.length, 3 - unobs.length, unobs[0], unobs.every(l => l < 0) ? 'detectable' : 'not detectable', unobs.length || unctr.length ? 'not minimal' : 'minimal']; }}),
        Q('2', {title: 'Placing poles by hand', minutes: '20–30 min', text: T`A system has $\dot x = \begin{bmatrix}-5 & 1\\ 14 & 0\end{bmatrix}x + \begin{bmatrix}1\\ 1\end{bmatrix}u$, $y = \begin{bmatrix}1 & 0\end{bmatrix}x$, with full-state feedback $u = -Kx$, $K = [k_1\ k_2]$. Find (a) the unstable and (b) the stable open-loop pole and (c) the open-loop zero. Find (d) $k_1$ and (e) $k_2$ that place the closed-loop poles at $-9$ and $-4$. (f) Find $k_2$ for poles with $\omega_n = 20$ rad/s and $\zeta = 0.7$.`,
            parts: [bnum('(a) Unstable pole', 2), bnum('(b) Stable pole', -7), bnum('(c) Zero', -1), bnum('(d) $k_1$', H5p.k1), bnum('(e) $k_2$', H5p.k2), bnum('(f) $k_2$', H5p.k2b)],
            hints: [T`$\det(sI - A) = s^2 + 5s - 14$. The zero is where $C\,\text{adj}(sI - A)B$ vanishes.`, T`$\det(sI - A + BK) = s^2 + (5 + k_1 + k_2)s + 19k_2 + k_1 - 14$.`, T`Match it to $s^2 + 2\zeta\omega_ns + \omega_n^2$: $k_1 + k_2 = 2\zeta\omega_n - 5$ and $k_1 + 19k_2 = \omega_n^2 + 14$.`],
            steps: [T`(a, b) $s^2 + 5s - 14 = (s + 7)(s - 2)$: poles at $2$ and $-7$. (c) $\text{adj}(sI - A) = \begin{bmatrix}s & 1\\ 14 & s + 5\end{bmatrix}$, so $C\,\text{adj}(sI - A)B = s + 1$: a zero at $-1$.`,
                T`The closed-loop polynomial is $(s + 5 + k_1)(s + k_2) - (1 - k_2)(14 - k_1) = s^2 + (5 + k_1 + k_2)s + k_1 + 19k_2 - 14$.`,
                T`(d, e) For $(s + 9)(s + 4) = s^2 + 13s + 36$: $k_1 + k_2 = 8$ and $k_1 + 19k_2 = 50$, so $k_2 = 42/18 = ${g(H5p.k2)}$ and $k_1 = ${g(H5p.k1)}$.`,
                T`(f) $k_1 + k_2 = 23$ and $k_1 + 19k_2 = 414$: $k_2 = 391/18 = ${g(H5p.k2b)}$ (and $k_1 = ${g(23 - H5p.k2b)}$). The gains grow with $\omega_n^2$: moving the poles a long way takes large gains.`],
            changes: 'Parts (a), (c) and (d) of the course’s problem; for part (b)’s general formula one example, ωn = 20 rad/s and ζ = 0.7, is asked.',
            verify: () => { const ev = eig(H5p.A).map(r => r.re), z = bis(s => tfAt(H5p.A, H5p.b, H5p.c, cx(s)).re, -3, 0), K = acker(H5p.A, H5p.b, [1, 13, 36]), Kb = acker(H5p.A, H5p.b, [1, 28, 400]);
                return [Math.max(...ev), Math.min(...ev), z, K[0], K[1], Kb[1]]; }}),
        Q('3', {title: 'LQR for a satellite', minutes: '25–35 min', text: T`A satellite of mass $M$ moves along one axis under thruster force $F$: $\dot{\mathbf x} = \begin{bmatrix}0 & 1\\ 0 & 0\end{bmatrix}\mathbf x + \begin{bmatrix}0\\ 1/M\end{bmatrix}F$ with $\mathbf x = [x\ v]^T$. Full-state feedback $F = -K\mathbf x$ minimises $J = \int_0^\infty(x^2 + \rho^2F^2)\,dt$. Take $\rho = 1$ and $M = 8$ kg: find (a) $K_1$ and (b) $K_2$. The satellite starts at $x(0) = 0$ with $v(0) = 10$ m/s. Find its displacement at $t = 5$ s (c) with no feedback and (d) with the optimal feedback, and (e) its velocity then with feedback. (f) Find $K_2$ for $\rho = 4$.`,
            parts: [bnum('(a) $K_1$', SAT.K[0], 'N/m'), bnum('(b) $K_2$', SAT.K[1], 'N·s/m'), bnum('(c) $x(5)$, open loop', 50, 'm'), bnum('(d) $x(5)$, closed loop', SAT.x(5), 'm'), bnum('(e) $v(5)$, closed loop', SAT.v(5), 'm/s'), bnum('(f) $K_2$ for $\\rho = 4$', Math.sqrt(2 * SAT.M / 4), 'N·s/m')],
            hints: [T`$Q = \begin{bmatrix}1 & 0\\ 0 & 0\end{bmatrix}$ and $R = \rho^2$. With $P = \begin{bmatrix}a & b\\ b & c\end{bmatrix}$ the Riccati equation gives $1 = b^2/(\rho^2M^2)$, $a = bc/(\rho^2M^2)$ and $2b = c^2/(\rho^2M^2)$.`, T`$K = R^{-1}B^TP = \dfrac{1}{\rho^2M}[b\ c]$.`, T`Closed loop, $A - BK = \begin{bmatrix}0 & 1\\ -1/8 & -1/2\end{bmatrix}$, with poles $-\tfrac14 \pm \tfrac14j$.`],
            steps: [T`$b = \rho M$ and $c = \sqrt{2b\rho^2M^2} = \sqrt{2\rho^3M^3}$, so $K = \left[\dfrac1\rho,\ \sqrt{\dfrac{2M}{\rho}}\right]$. (a, b) With $\rho = 1$, $M = 8$: $K = [1,\ 4]$, $F = -x - 4v$.`,
                T`(c) With no thrust the satellite coasts: $x(5) = 10 \times 5 = 50$ m (and $v = 10$ m/s still).`,
                T`(d) Closed loop, $s^2 + \tfrac12s + \tfrac18 = 0$ and $x(t) = 40e^{-t/4}\sin(t/4)$: $x(5) = 40e^{-1.25}\sin1.25 = ${g(SAT.x(5))}$ m. (e) $v(t) = 10e^{-t/4}(\cos(t/4) - \sin(t/4))$: $v(5) = ${g(SAT.v(5))}$ m/s, already heading back.`,
                T`(f) $K_2 = \sqrt{2\times8/4} = 2$ (and $K_1 = 0.25$): a larger $\rho$ makes thrust dearer and the gains smaller; the response is slower but uses less fuel.`],
            changes: 'The course’s problem, with part (b)’s discussion asked through one more value of ρ; its Matlab plot is left out.',
            verify: () => { const A = [[0, 1], [0, 0]], b = [0, 1 / SAT.M], Qm = [[1, 0], [0, 0]], {K} = lqrRDE(A, b, Qm, 1, 0.01, 80), K4 = lqrRDE(A, b, Qm, 16, 0.02, 160).K;
                const cl = expm(msc(5, madd(A, mm(col(b), row(K)), -1))), ol = expm(msc(5, A)); return [K[0], K[1], ol[0][1] * 10, cl[0][1] * 10, cl[1][1] * 10, K4[1]]; }}),
    ]);

    /* ---------------- Recitation 8: LQR revisited, and a DOFB compensator ---------------- */
    /* A dynamic output-feedback compensator u = −Gc(s) y for a second-order plant: Ac = A − bK − Lc, and
       Gc(s) = K adj(sI − Ac) L / det(sI − Ac), written out for 2 × 2. */
    const gc2 = (A, b, c, K, L) => { const Ac = madd(madd(A, mm(col(b), row(K)), -1), mm(col(L), row(c)), -1), [[a, bb], [cc, d]] = Ac;
        return {Ac, num: [K[0] * L[0] + K[1] * L[1], -d * K[0] * L[0] + bb * K[0] * L[1] + cc * K[1] * L[0] - a * K[1] * L[1]], den: [1, -(a + d), a * d - bb * cc]}; };
    /* The estimator gain by the dual of Ackermann's formula, L = Φ(A) Mo^−1 [0 … 0 1]ᵀ. */
    const ackerL = (A, c, phi) => { const Mo = obsv(A, row(c)), n = A.length; return mm(polyOfA(phi, A), col(rsolve(Mo, Array.from({length: n}, (_, i) => +(i === n - 1))))).map(r => r[0]); };
    const DI = {A: [[0, 1], [0, 0]], b: [0, 1], c: [1, 0]};
    const R8 = {K: [8, Math.sqrt(0 + 2 * 8)], Kb: Math.sqrt(1 + 2 * 2)}; // K = [q1, √(q2² + 2q1)]
    R8.L = ackerL(DI.A, DI.c, [1, 8, 20]); R8.gc = gc2(DI.A, DI.b, DI.c, R8.K, R8.L);
    R8.wc = Math.sqrt(proots([1, 24, 3600, -(144 ** 2), -(160 ** 2)]).find(r => !r.im && r.re > 0).re); // |144jω + 160|² = ω⁴|60 − ω² + 12jω|²
    R8.ph = Math.atan2(144 * R8.wc, 160) * DEG - Math.atan2(12 * R8.wc, 60 - R8.wc ** 2) * DEG;
    chapter('mit1630', {slug: 'rec8', title: 'Recitation 8', word: 'example', url: url('rec08'), topic: 'control', level: 4, from: FROM, minutes: '25–35 min',
        prereq: T`LQR with $Q = \text{diag}(q_1^2, q_2^2)$; an estimator $\dot{\hat x} = (A - LC)\hat x + Bu + Ly$ with $L$ from the dual of Ackermann’s formula, $L = \Phi_d(A)M_o^{-1}[0\ \cdots\ 1]^T$; the compensator $G_c(s) = K(sI - A + BK + LC)^{-1}L$ with $u = -G_c(s)y$; the separation principle.`,
        idea: 'A double integrator from end to end: an LQR gain worked by hand for any weights, an estimator to supply the velocity that cannot be measured, and the compensator they make together, which turns out to be a lead network of an unusual kind.'}, [
        Q('1', {title: 'LQR for a double integrator', minutes: '20–30 min', text: T`For $A = \begin{bmatrix}0 & 1\\ 0 & 0\end{bmatrix}$, $B = \begin{bmatrix}0\\ 1\end{bmatrix}$, $Q = \begin{bmatrix}q_1^2 & 0\\ 0 & q_2^2\end{bmatrix}$, $R = 1$, the LQR gain is $K = \left[q_1,\ \sqrt{q_2^2 + 2q_1}\right]$. Check this for $q_1 = 8$, $q_2 = 0$: find (a) $K_1$ and (b) $K_2$, and the closed-loop poles’ (c) real and (d) imaginary parts. (e) Find $K_2$ for $q_1 = 2$, $q_2 = 1$.`,
            parts: [bnum('(a) $K_1$', R8.K[0]), bnum('(b) $K_2$', R8.K[1]), bnum('(c) Real part', -R8.K[1] / 2), bnum('(d) Imaginary part', Math.sqrt(R8.K[0] - R8.K[1] ** 2 / 4)), bnum('(e) $K_2$', R8.Kb)],
            hints: [T`With $P = \begin{bmatrix}a & b\\ b & c\end{bmatrix}$ the Riccati equation reads $q_1^2 - b^2 = 0$, $a - bc = 0$, $2b + q_2^2 - c^2 = 0$.`, T`Positive definiteness picks $b = q_1$ and $c > 0$; then $K = B^TP = [b\ c]$.`, T`$\det(sI - A + BK) = s^2 + K_2s + K_1$.`],
            steps: [T`$b = \pm q_1$ and $c = \sqrt{q_2^2 \pm 2q_1}$; Sylvester’s criterion ($a = bc > 0$) needs $b = q_1$, so $P = \begin{bmatrix}q_1\sqrt{q_2^2 + 2q_1} & q_1\\ q_1 & \sqrt{q_2^2 + 2q_1}\end{bmatrix}$ and $K = [q_1,\ \sqrt{q_2^2 + 2q_1}]$.`,
                T`(a, b) $q_1 = 8$, $q_2 = 0$: $K = [8,\ \sqrt{16}] = [8,\ 4]$.`,
                T`(c, d) $s^2 + 4s + 8 = 0$: $s = -2 \pm 2j$, damping ratio 0.707.`,
                T`(e) $K_2 = \sqrt{1 + 4} = ${g(R8.Kb)}$ (and $K_1 = 2$). As $q_1 \to 0$ the gain becomes $[0,\ q_2]$, a pure velocity controller; as $q_2 \to 0$ both gains are needed to bring the position back.`],
            changes: 'The recitation’s derivation, checked at its chosen weights and one more pair.',
            verify: () => { const r = lqrRDE(DI.A, DI.b, [[64, 0], [0, 0]], 1, 0.002, 20), cl = madd(DI.A, mm(col(DI.b), row(r.K)), -1), p = quad(1, -(cl[0][0] + cl[1][1]), cl[0][0] * cl[1][1] - cl[0][1] * cl[1][0])[0];
                return [r.K[0], r.K[1], p.re, Math.abs(p.im), lqrRDE(DI.A, DI.b, [[4, 0], [0, 1]], 1, 0.002, 30).K[1]]; }}),
        Q('2', {title: 'An estimator and the compensator it makes', minutes: '25–35 min', text: T`Only the position of the double integrator $A = \begin{bmatrix}0 & 1\\ 0 & 0\end{bmatrix}$, $B = \begin{bmatrix}0\\ 1\end{bmatrix}$ is measured: $C = [1\ 0]$. Use the regulator $K = [8\ 4]$ (poles $-2 \pm 2j$) and an estimator with poles at $-4 \pm 2j$. Find the estimator gains (a) $L_1$ and (b) $L_2$. The compensator $u = -G_c(s)y$ has one zero and two poles: find (c) the zero, (d) $G_c(0)$ and (e) the natural frequency of its poles. In the loop $G_c(s)/s^2$, find (f) the crossover frequency and (g) the phase lead $G_c$ gives there.`,
            parts: [bnum('(a) $L_1$', R8.L[0]), bnum('(b) $L_2$', R8.L[1]), bnum('(c) Zero of $G_c$', -R8.gc.num[1] / R8.gc.num[0]), bnum('(d) $G_c(0)$', R8.gc.num[1] / R8.gc.den[2]), bnum('(e) $\\omega_n$ of its poles', Math.sqrt(R8.gc.den[2]), 'rad/s'),
                bnum('(f) Crossover', R8.wc, 'rad/s'), ang('(g) Phase lead', R8.ph)],
            hints: [T`$\Phi_d(s) = (s + 4)^2 + 4 = s^2 + 8s + 20$, and $M_o = \begin{bmatrix}C\\ CA\end{bmatrix} = I$.`, T`$A_c = A - BK - LC = \begin{bmatrix}-L_1 & 1\\ -K_1 - L_2 & -K_2\end{bmatrix}$ and $G_c(s) = K(sI - A_c)^{-1}L$.`, T`$|G_c(j\omega)| = \omega^2$ at crossover.`],
            steps: [T`(a, b) $\Phi_d(A) = A^2 + 8A + 20I = \begin{bmatrix}20 & 8\\ 0 & 20\end{bmatrix}$, so $L = \Phi_d(A)\begin{bmatrix}0\\ 1\end{bmatrix} = \begin{bmatrix}${g(R8.L[0])}\\ ${g(R8.L[1])}\end{bmatrix}$.`,
                T`$A_c = \begin{bmatrix}-8 & 1\\ -28 & -4\end{bmatrix}$, $\det(sI - A_c) = s^2 + 12s + 60$, and $G_c(s) = [8\ 4]\dfrac{1}{s^2 + 12s + 60}\begin{bmatrix}s + 4 & 1\\ -28 & s + 8\end{bmatrix}\begin{bmatrix}8\\ 20\end{bmatrix} = \dfrac{${g(R8.gc.num[0])}s + ${g(R8.gc.num[1])}}{s^2 + 12s + 60}$.`,
                T`(c) The zero is at $-${g(R8.gc.num[1])}/${g(R8.gc.num[0])} = ${g(-R8.gc.num[1] / R8.gc.num[0])}$ (that is, $-10/9$). (d) $G_c(0) = 160/60 = ${g(R8.gc.num[1] / R8.gc.den[2])}$. (e) The poles $-6 \pm j\sqrt{24}$ have $\omega_n = \sqrt{60} = ${g(Math.sqrt(60))}$ rad/s.`,
                T`(f) $|144j\omega + 160| = \omega^2|60 - \omega^2 + 12j\omega|$ at $\omega_c = ${g(R8.wc)}$ rad/s. (g) There $\angle G_c = ${g(R8.ph)}^\circ$: a low zero and a high complex pole pair act as a lead network, adding phase where the double integrator (at $-180^\circ$) needs it. By separation the four closed-loop poles are $-2 \pm 2j$ and $-4 \pm 2j$.`],
            changes: 'The recitation prints the compensator’s numerator as 144s − 160; with the zero it names, −10/9, and its own matrices, it is 144s + 160. The crossover and phase lead, which it reads off a Bode plot (about 37°), are asked as values.',
            verify: () => { const L = placeByCoeffs(tr(DI.A), DI.c, [1, 8, 20]), Ac = madd(madd(DI.A, mm(col(DI.b), row(R8.K)), -1), mm(col(L), row(DI.c)), -1), Gc = s => tfAt(Ac, L, R8.K, s);
                const zero = bis(s => Gc(cx(s)).re, -3, 0), p = charpoly(Ac), wc = bis(w => cabs(Gc(cx(0, w))) / (w * w) - 1, 0.5, 10);
                return [L[0], L[1], zero, Gc(cx(0)).re, Math.sqrt(p[2]), wc, cphase(Gc(cx(0, wc)))]; }}),
    ]);

    /* ---------------- Homework 6: LQR and N̄, a DOFB design, exponentially weighted LQR ---------------- */
    const H6 = {A: [[1, 5], [-2, 3]], b: [1, 0], c: [1, 0], R: 0.01};
    H6.lqr = lqrNK(H6.A, H6.b, eye(2), H6.R, acker(H6.A, H6.b, [1, 4, 4])); H6.K = H6.lqr.K;
    H6.Acl = madd(H6.A, mm(col(H6.b), row(H6.K)), -1); H6.poles = quad(1, -(H6.Acl[0][0] + H6.Acl[1][1]), H6.Acl[0][0] * H6.Acl[1][1] - H6.Acl[0][1] * H6.Acl[1][0]).map(r => r.re);
    const dcOf = Acl => rsolve(msc(-1, Acl), H6.b).reduce((s, x, i) => s + H6.c[i] * x, 0); // C(−Acl)^−1 B
    H6.dc = dcOf(H6.Acl); H6.Nbar = 1 / H6.dc; H6.errD = 1 - H6.Nbar * dcOf(madd(H6.Acl, eye(2), -0.1));
    const D6 = {A: [[-11, -10], [1, 0]], b: [1, 0], c: [1, 8]};
    D6.K = acker(D6.A, D6.b, [1, 6, 13]); D6.L = ackerL(D6.A, D6.c, [1, 12, 40]); D6.gc = gc2(D6.A, D6.b, D6.c, D6.K, D6.L);
    D6.zero = -D6.gc.num[1] / D6.gc.num[0]; D6.pu = quad(...D6.gc.den)[0].re;
    const EW = {a: 1, al: 0.5, rho: 0.25}; EW.K = (EW.a + EW.al) + Math.sqrt((EW.a + EW.al) ** 2 + 1 / EW.rho);
    chapter('mit1630', {slug: 'hw6', title: 'Homework 6', word: 'problem', url: url('assn06'), topic: 'control', level: 4, from: FROM, minutes: '25–40 min',
        prereq: T`LQR: $K = R^{-1}B^TP$ from the algebraic Riccati equation; reference tracking with $u = \bar Nr - Kx$, where $\bar N = -1/(C(A - BK)^{-1}B)$ gives unit steady-state gain; Ackermann’s formula and its dual for the estimator; the DOFB compensator $G_c(s) = K(sI - A + BK + LC)^{-1}L$.`,
        idea: 'Three designs from the second half of the course: an LQR regulator turned into a tracker (and how a small model error spoils its scaling), a dynamic output-feedback compensator built by Ackermann’s formula, and an LQR cost that guarantees a decay rate.'}, [
        Q('1', {title: 'An LQR tracker and its scaling', minutes: '30–40 min', text: T`A system has $A = \begin{bmatrix}1 & 5\\ -2 & 3\end{bmatrix}$, $B = \begin{bmatrix}1\\ 0\end{bmatrix}$, $C = [1\ 0]$. Design LQR with $Q = I$, $R = 0.01$: find (a) $K_1$ and (b) $K_2$, and (c) the slower and (d) the faster closed-loop pole. (e) With $u = r - Kx$, what is the steady-state output for a unit step $r$? (f) Find the scaling $\bar N$ in $u = \bar Nr - Kx$ that removes the steady-state error. (g) If the real plant is $A - 0.1I$, what steady-state error (in percent) does that $\bar N$ leave?`,
            parts: [bnum('(a) $K_1$', H6.K[0]), bnum('(b) $K_2$', H6.K[1]), bnum('(c) Slower pole', Math.max(...H6.poles), '1/s'), bnum('(d) Faster pole', Math.min(...H6.poles), '1/s'), bnum('(e) Steady-state output', H6.dc), bnum('(f) $\\bar N$', H6.Nbar), bnum('(g) Error', H6.errD * 100, '%')],
            hints: [T`The Riccati equation is three scalar equations in $P_{11}, P_{12}, P_{22}$; solve numerically (Newton–Kleinman iteration, or Matlab’s lqr).`, T`The steady state of $\dot x = (A - BK)x + B\bar Nr$ is $x = -(A - BK)^{-1}B\bar Nr$.`, T`For (g), keep $K$ and $\bar N$ but use $A - 0.1I - BK$.`],
            steps: [T`(a, b) Solving the Riccati equation: $P = \begin{bmatrix}${g(H6.lqr.P[0][0])} & ${g(H6.lqr.P[0][1])}\\ ${g(H6.lqr.P[1][0])} & ${g(H6.lqr.P[1][1])}\end{bmatrix}$ and $K = B^TP/R = [${g(H6.K[0])}\ \ ${g(H6.K[1])}]$.`,
                T`(c, d) $A - BK = \begin{bmatrix}${g(H6.Acl[0][0])} & ${g(H6.Acl[0][1])}\\ -2 & 3\end{bmatrix}$, with poles $${g(Math.max(...H6.poles))}$ and $${g(Math.min(...H6.poles))}$: the unstable open-loop pair $2 \pm 3j$ is now two real poles.`,
                T`(e) $C(-(A - BK))^{-1}B = ${g(H6.dc)}$: with $u = r - Kx$ the output settles at $${g(H6.dc)}$ for a unit step, the wrong sign and tiny. LQR regulates to zero; it does not track.`,
                T`(f) $\bar N = 1/${g(H6.dc)} = ${g(H6.Nbar)}$ gives exactly unit gain, for this model.`,
                T`(g) With $A - 0.1I$ the gain becomes $${g(1 - H6.errD)}$: an error of ${g(H6.errD * 100, 3)}%. $\bar N$ is a feedforward calibration and is only as good as the model; integral action (the course’s LQ servo) removes the error whatever $\Delta$ is.`],
            changes: 'Parts (a), (b) and (d) of the course’s problem, with the step-response findings asked as values; the LQ servo of part (c) is left out.',
            verify: () => { const {K} = lqrRDE(H6.A, H6.b, eye(2), H6.R, 1e-3, 6), D = [1, -4, 13], Dm = [1, 4, 13], srl = padd(pmul(D, Dm), psc(1 / H6.R, [-1, 0, 13])); // symmetric root locus: Δ(s)Δ(−s) + (1/R)(13 − s²)
                const lhp = proots(srl).filter(r => r.re < 0).map(r => r.re), step = (A, Nb) => { const Acl = madd(A, mm(col(H6.b), row(K)), -1), f = (t, x) => mm(Acl, col(x)).map((r, i) => r[0] + H6.b[i] * Nb); let x = [0, 0]; for (let t = 0; t < 10; t += 1e-3) x = rk4(f, t, x, 1e-3); return x[0]; };
                const y1 = step(H6.A, 1), Nb = 1 / y1; return [K[0], K[1], Math.max(...lhp), Math.min(...lhp), y1, Nb, (1 - step(madd(H6.A, eye(2), -0.1), Nb)) * 100]; }}),
        Q('2', {title: 'A DOFB compensator by Ackermann’s formula', minutes: '30–40 min', text: T`The plant $G(s) = \dfrac{s + 8}{(s + 1)(s + 10)}$ is written as $A = \begin{bmatrix}-11 & -10\\ 1 & 0\end{bmatrix}$, $B = \begin{bmatrix}1\\ 0\end{bmatrix}$, $C = [1\ 8]$. Place the regulator poles at $-3 \pm 2j$: find (a) $K_1$ and (b) $K_2$. Place the estimator poles at $-6 \pm 2j$: find (c) $L_1$ and (d) $L_2$. For the compensator $G_c(s) = K(sI - A + BK + LC)^{-1}L$ find (e) its zero and (f) its unstable pole.`,
            parts: [bnum('(a) $K_1$', D6.K[0]), bnum('(b) $K_2$', D6.K[1]), bnum('(c) $L_1$', D6.L[0]), bnum('(d) $L_2$', D6.L[1]), bnum('(e) Zero of $G_c$', D6.zero), bnum('(f) Unstable pole of $G_c$', D6.pu)],
            hints: [T`Ackermann: $K = [0\ 1]M_c^{-1}\Phi_d(A)$ with $\Phi_d(s) = s^2 + 6s + 13$ and $M_c = [B\ AB] = \begin{bmatrix}1 & -11\\ 0 & 1\end{bmatrix}$.`, T`The estimator: $L = \Phi_e(A)M_o^{-1}\begin{bmatrix}0\\ 1\end{bmatrix}$ with $\Phi_e(s) = s^2 + 12s + 40$ and $M_o = \begin{bmatrix}1 & 8\\ -3 & -10\end{bmatrix}$.`],
            steps: [T`(a, b) The open loop is already in controllable canonical form, $s^2 + 11s + 10$, so $K = [6 - 11,\ 13 - 10] = [${g(D6.K[0])},\ ${g(D6.K[1])}]$; Ackermann gives the same.`,
                T`(c, d) $\Phi_e(A) = A^2 + 12A + 40I = \begin{bmatrix}${g(polyOfA([1, 12, 40], D6.A)[0][0])} & ${g(polyOfA([1, 12, 40], D6.A)[0][1])}\\ ${g(polyOfA([1, 12, 40], D6.A)[1][0])} & ${g(polyOfA([1, 12, 40], D6.A)[1][1])}\end{bmatrix}$ and $M_o^{-1}[0\ 1]^T = [${g(rsolve(obsv(D6.A, row(D6.c)), [0, 1])[0])}\ \ ${g(rsolve(obsv(D6.A, row(D6.c)), [0, 1])[1])}]^T$, so $L = [${g(D6.L[0])}\ \ ${g(D6.L[1])}]^T$.`,
                T`$A_c = A - BK - LC = \begin{bmatrix}${g(D6.gc.Ac[0][0])} & ${g(D6.gc.Ac[0][1])}\\ ${g(D6.gc.Ac[1][0])} & ${g(D6.gc.Ac[1][1])}\end{bmatrix}$ and $G_c(s) = \dfrac{${g(D6.gc.num[0])}s + ${g(D6.gc.num[1])}}{s^2 + ${g(D6.gc.den[1])}s ${sg(D6.gc.den[2])}}$.`,
                T`(e) The zero is at $${g(D6.zero)}$. (f) The poles are $${g(D6.pu)}$ and $${g(quad(...D6.gc.den)[1].re)}$: the compensator itself is unstable, yet the closed loop has exactly the four poles placed, $-3 \pm 2j$ and $-6 \pm 2j$. An unstable compensator is legitimate but fragile: if the loop opens (a sensor fails), it runs away.`],
            changes: 'Part (b) of the course’s problem; the classical design of part (a) and the comparisons are left out.',
            verify: () => { const K = placeByCoeffs(D6.A, D6.b, [1, 6, 13]), L = placeByCoeffs(tr(D6.A), D6.c, [1, 12, 40]), Ac = madd(madd(D6.A, mm(col(D6.b), row(K)), -1), mm(col(L), row(D6.c)), -1);
                return [K[0], K[1], L[0], L[1], bis(s => tfAt(Ac, L, K, cx(s)).re, -3, 0), newtonRoot(charpoly(Ac), cx(3)).re]; }}),
        Q('3', {title: 'An LQR that guarantees a decay rate', minutes: '20–30 min', text: T`For $\dot x = ax + u$ with $a > 0$, minimise $J' = \int_0^\infty e^{2\alpha t}(x^2 + \rho u^2)\,dt$; the answer is the LQR gain for $a + \alpha$ in place of $a$. Take $a = 1$, $\alpha = 0.5$, $\rho = 0.25$. Find (a) the gain $K$ in $u = -Kx$ and (b) the closed-loop pole. As $\rho \to \infty$, find the limits of (c) $K$ and (d) the pole. (e) What does $K$ do as $\rho \to 0$?`,
            parts: [bnum('(a) $K$', EW.K), bnum('(b) Closed-loop pole', EW.a - EW.K, '1/s'), bnum('(c) $K$ as $\\rho \\to \\infty$', 2 * (EW.a + EW.al)), bnum('(d) Pole as $\\rho \\to \\infty$', -(EW.a + 2 * EW.al), '1/s'),
                bchoice('(e) As $\\rho \\to 0$, $K$', ['tends to 0', 'tends to 2(a + α)', 'grows without bound'], 'grows without bound')],
            hints: [T`The scalar Riccati equation: $2(a + \alpha)P + 1 - P^2/\rho = 0$, and $K = P/\rho$.`, T`The closed loop is $\dot x = (a - K)x$ for the real plant.`],
            steps: [T`$P = \rho\left[(a + \alpha) + \sqrt{(a + \alpha)^2 + 1/\rho}\right]$, so $K = (a + \alpha) + \sqrt{(a + \alpha)^2 + 1/\rho}$. (a) $K = 1.5 + \sqrt{2.25 + 4} = ${g(EW.K)}$.`,
                T`(b) The pole is $a - K = -\alpha - \sqrt{(a + \alpha)^2 + 1/\rho} = ${g(EW.a - EW.K)}$, to the left of $-\alpha$ for every $\rho$: the state decays faster than $e^{-\alpha t}$, as the weighting promised.`,
                T`(c, d) As $\rho \to \infty$ (control very expensive), $K \to 2(a + \alpha) = ${g(2 * (EW.a + EW.al))}$ and the pole $\to -a - 2\alpha = ${g(-(EW.a + 2 * EW.al))}$: the unstable pole reflected about $-\alpha$, the least effort that still gives the decay rate. (e) As $\rho \to 0$ the gain grows without bound and the pole runs to $-\infty$.`],
            changes: 'Parts (a)–(c) of the course’s problem, given numbers; the Nyquist argument of parts (d)–(e) is left out.',
            verify: () => { const Kof = rho => bis(P => 2 * (EW.a + EW.al) * P + 1 - P * P / rho, 1e-12, 1e12) / rho, K = Kof(EW.rho); return [K, EW.a - K, Kof(1e10), EW.a - Kof(1e10), Kof(1e-8) > 1e3 ? 'grows without bound' : 'tends to 0']; }}),
    ]);

    /* ---------------- Recitation 11: time delays ---------------- */
    const TD = {}; { let w = 2; for (let i = 0; i < 50; i++) w -= (Math.atan(w) + w - Math.PI) / (1 / (1 + w * w) + 1); TD.w = w; }
    TD.m = 1 / Math.sqrt(1 + TD.w ** 2); TD.k = 1 / TD.m; TD.wc = Math.sqrt(3); TD.PM0 = 180 - Math.atan(TD.wc) * DEG; TD.PMT = TD.PM0 - TD.wc * DEG;
    const Ldel = (w, k, T1 = 1) => cm(cd(cx(k), cx(1, w)), pol(1, -w * T1));
    chapter('mit1630', {slug: 'rec11', title: 'Recitation 11', word: 'example', url: url('rec11'), topic: 'control', level: 3, from: FROM, minutes: '20–30 min',
        prereq: T`A delay $T$ has transfer function $e^{-sT}$: unit magnitude, phase $-\omega T$. It lowers the phase margin by $\omega_cT$ (in radians). The first-order Padé approximation $e^{-sT} \approx \dfrac{2/T - s}{2/T + s}$.`,
        idea: 'A loop that is stable for every gain without the delay gets a gain limit with it. The Nyquist plot gives the exact limit, the phase margin shows how crossover frequency costs margin, and a Padé approximation lets the root locus estimate it.'}, [
        Q('1', {title: 'A first-order lag with a delay', minutes: '20–30 min', text: T`A loop has $L(s) = \dfrac{k}{s + 1}e^{-sT}$ with $T = 1$ s. (a) At what frequency does the Nyquist plot first cross the negative real axis, and (b) at what point, as a multiple of $-k$? (c) What is the largest $k$ for closed-loop stability? With $k = 2$, find the phase margin (d) without the delay and (e) with it. (f) With the delay replaced by its first-order Padé approximation, what largest $k$ does the root locus give?`,
            parts: [bnum('(a) Frequency', TD.w, 'rad/s'), bnum('(b) Crossing, per unit $k$', TD.m), bnum('(c) Largest $k$', TD.k), ang('(d) PM without delay', TD.PM0), ang('(e) PM with delay', TD.PMT), bnum('(f) Padé estimate', 3)],
            printed: [2.03, 0.442, 2.26, null, null, 3],
            hints: [T`The phase of $L(j\omega)$ is $-\tan^{-1}\omega - \omega T$; it reaches $-180^\circ$ where $\tan^{-1}\omega + \omega = \pi$.`, T`With $k = 2$, $|L| = 1$ at $\omega_c = \sqrt{k^2 - 1}$, with or without the delay.`, T`Padé: $(s + 1)(s + 2) + k(2 - s) = s^2 + (3 - k)s + 2 + 2k$.`],
            steps: [T`(a) Newton’s method on $\tan^{-1}\omega + \omega - \pi = 0$ gives $\omega = ${g(TD.w)}$ rad/s. (b) There $|L| = k/\sqrt{1 + \omega^2} = ${g(TD.m)}k$.`,
                T`(c) The plot encircles $-1$ once $${g(TD.m)}k > 1$: $k < 1/${g(TD.m)} = ${g(TD.k)}$. Without the delay the loop is stable for every $k > 0$.`,
                T`(d) $\omega_c = \sqrt3 = ${g(TD.wc)}$ rad/s and $\text{PM}_0 = 180^\circ - \tan^{-1}\sqrt3 = ${g(TD.PM0)}^\circ$. (e) The delay subtracts $\omega_cT = ${g(TD.wc)}$ rad $= ${g(TD.wc * DEG)}^\circ$: $\text{PM} = ${g(TD.PMT)}^\circ$.`,
                T`(f) The Padé loop’s polynomial loses its $s$ term at $k = 3$: the root locus says $k < 3$, a rough estimate of the true 2.26. The approximation puts a right-half-plane zero at $2/T$, which is what limits the gain.`],
            changes: T`The recitation’s example, with its results asked as values. It writes the gain limit as $1/0.0442$; the crossing is at $-0.442k$, so the limit is $1/0.442 = 2.26$, as it then says.`,
            verify: () => { const w = bis(x => Ldel(x, 1).im, 1.5, 2.5); let v = [2, 2]; // Newton on jω + 1 + k e^{−jω} = 0: 1 + k cos ω = 0, ω − k sin ω = 0
                for (let i = 0; i < 50; i++) { const [x, k] = v, F = [1 + k * Math.cos(x), x - k * Math.sin(x)], J = [[-k * Math.sin(x), Math.cos(x)], [1 - k * Math.cos(x), -Math.sin(x)]], d = rsolve(J, F); v = [x - d[0], k - d[1]]; }
                const wc = bis(x => cabs(Ldel(x, 2)) - 1, 0.5, 5); return [w, Math.abs(Ldel(w, 1).re), v[1], 180 + wrapNeg(cphase(Ldel(wc, 2, 0))), 180 + wrapNeg(cphase(Ldel(wc, 2))), bis(k => maxRe(padd(pmul([1, 1], [1, 2]), psc(k, [-1, 2]))), 0.1, 10)]; }}),
    ]);

    /* ======== Second batch (from: FROM2): the lecture notes' worked examples, homework 7, recitations 12 and 13, lab 1 ======== */
    const FROM2 = '2027-01-19'; // a day after the first batch, so every day already shown keeps its problem
    Object.assign(BOOKS.mit1630.figures, {
        springmass: F(500, 115, 'A row of springs and masses between two walls: wall, spring k1, mass m1, spring k2, mass m3, spring k3, mass m2, spring k4, wall; a fifth spring k5 arches over m3, joining m1 directly to m2.', 'Topic 7, page 7–12'),
        msd: F(320, 143, 'A mass m between two walls: a damper c joins it to the left wall and a spring k to the right wall; a constant force F pushes the mass to the right, and its displacement x is measured to the right.', 'Recitation 13, page 1'),
        quanser: F(500, 330, 'Three sketches of the Quanser helicopter. Roll: the rotor bar tilted by the roll angle φ about its pivot, with the left and right rotor thrusts TL and TR perpendicular to the bar. Pitch: a side view of the boom on its post, with a counterweight at one end and the rotor pair at the other, tilted up by the pitch angle θ. Travel: a top view of the boom swinging around the vertical post through the travel angle Ψ, along a dashed circle. Images by MIT OpenCourseWare.', 'Lab 1, Figures 1–3'),
    });
    /* Shared by the checks below: a simulation by RK4 that hands each step to a callback, a numerical Jacobian, and a
       controllable-canonical realization of num/den (den monic after scaling; num of lower degree). */
    const simulate = (f, y0, h, tEnd, each = () => {}) => { let y = y0, t = 0; const n = Math.round(tEnd / h); for (let i = 0; i < n; i++) { y = rk4(f, t, y, h); t += h; each(t, y); } return y; };
    const jac = (f, x, h = 1e-6) => x.map((_, j) => { const xp = [...x], xm = [...x]; xp[j] += h; xm[j] -= h; const a = f(0, xp), b = f(0, xm); return a.map((v, i) => (v - b[i]) / (2 * h)); }).reduce((M, colj, j) => { colj.forEach((v, i) => { (M[i] ||= [])[j] = v; }); return M; }, []);
    const canon = (num, den) => { const a = den.map(x => x / den[0]), n = a.length - 1, b0 = [...Array(n + 1 - num.length).fill(0), ...num.map(x => x / den[0])], D = b0[0];
        const A = Array.from({length: n}, (_, i) => Array.from({length: n}, (_, j) => i === 0 ? -a[j + 1] : +(j === i - 1)));
        return {A, b: [1, ...Array(n - 1).fill(0)], c: Array.from({length: n}, (_, j) => b0[j + 1] - D * a[j + 1]), D}; };
    /* Crossover frequencies of num/den (|L(jω)| = 1) as the positive real roots of |N(jω)|² − |D(jω)|², a polynomial in ω. */
    const magPoly = p => { const re = [], im = []; p.forEach((c, i) => { const k = p.length - 1 - i, r = k % 4; // (jω)^k = j^k ω^k
            const v = Array(k + 1).fill(0); v[0] = c; if (r === 0) re.push(v); else if (r === 1) im.push(v); else if (r === 2) re.push(v.map(x => -x)); else im.push(v.map(x => -x)); });
        const sum = list => list.reduce((s, v) => padd(s, v), [0]); const R = sum(re), I = sum(im); return padd(pmul(R, R), pmul(I, I)); };
    const crossovers = (num, den) => proots(padd(magPoly(num), psc(-1, magPoly(den)))).filter(r => Math.abs(r.im) < 1e-7 && r.re > 0).map(r => r.re).sort((a, b) => a - b);
    const Lw = (num, den, w) => cd(pval(num, cx(0, w)), pval(den, cx(0, w)));

    /* ---------------- Topic 2: root-locus design of a lead by the angle condition ---------------- */
    const T2 = {s0: cx(-1, 2)}; T2.phi0 = 180 - Math.atan2(2, 1) * DEG; T2.ab = 2 * T2.phi0 - 180;
    { const [r1, r2] = quad(20, -49, 10).map(r => r.re); // matching s³ + 10z s² + K s + K z with (s² + 2s + 5)(s + α): 20z² − 49z + 10 = 0
        T2.z = r1; T2.p = 10 * r1; T2.K = 20 * r1 + 1; T2.third = -(10 * r1 - 2); T2.z2 = r2; T2.third2 = -(10 * r2 - 2); }
    const T2L = z => cd(ca(T2.s0, cx(z)), cm(cm(T2.s0, T2.s0), ca(T2.s0, cx(10 * z)))); // the loop at s0 per unit K
    chapter('mit1630', {slug: 'top2', title: 'Topic 2: Basic Root Locus', short: 'Topic 2', word: 'example', url: url('lec02'), topic: 'control', level: 3, from: FROM2, minutes: '20–30 min',
        prereq: T`A point $s_0$ is on the root locus of $KL(s)$ when $\angle L(s_0) = 180^\circ$ (mod $360^\circ$); the gain there is $K = 1/|L(s_0)|$. Each pole subtracts the angle of the vector from it to $s_0$, each zero adds its angle.`,
        idea: 'To pull a double integrator’s poles to a chosen spot, add a lead: a zero near the origin and a pole further out. The angle condition fixes the zero once the pole-to-zero ratio is chosen, and the magnitude condition gives the gain — or, the same answer, match the closed-loop polynomial term by term.'}, [
        Q('1', {title: 'A lead for a double integrator', text: T`The plant $G_p(s) = 1/s^2$ should have closed-loop poles at $s_0 = -1 \pm 2j$, using $G_c(s) = K\dfrac{s + z}{s + p}$ with the pole ten times as far out as the zero, $p = 10z$. (a) What angle does each of the plant’s two poles at the origin contribute at $s_0$? (b) So what net angle $\alpha - \beta$ must the compensator’s zero and pole add? Taking the solution with the zero further from the origin, find (c) $z$, (d) $p$, (e) $K$ and (f) the third closed-loop pole. (g) The design equations have a second solution with a much smaller zero: where is its third closed-loop pole?`,
            parts: [ang('(a) Angle of each origin pole', T2.phi0), ang(T`(b) $\alpha - \beta$`, T2.ab), bnum('(c) $z$', T2.z), bnum('(d) $p$', T2.p), bnum('(e) $K$', T2.K), bnum('(f) Third pole', T2.third), bnum('(g) Third pole, other solution', T2.third2)],
            printed: [117, 53, 2.2253, 22.2531, 45.5062, -20.25, null],
            hints: [T`The vector from the origin to $-1 + 2j$ has angle $180^\circ - \tan^{-1}2$. Both poles at the origin subtract it.`, T`Angle condition: $-2(${g(T2.phi0)}^\circ) + \alpha - \beta = -180^\circ$.`, T`Or match $s^3 + 10z\,s^2 + Ks + Kz$ with $(s^2 + 2s + 5)(s + \alpha)$: $10z = \alpha + 2$, $K = 2\alpha + 5$, $Kz = 5\alpha$.`],
            steps: [T`(a) $\angle(-1 + 2j) = 180^\circ - \tan^{-1}2 = ${g(T2.phi0)}^\circ$ for each pole at the origin. (b) The two subtract $${g(2 * T2.phi0)}^\circ$, so the lead must add $\alpha - \beta = ${g(T2.phi0 * 2)}^\circ - 180^\circ = ${g(T2.ab)}^\circ$.`,
                T`The zero’s angle is $\alpha = \tan^{-1}\dfrac{2}{z - 1}$ and the pole’s $\beta = \tan^{-1}\dfrac{2}{10z - 1}$; with $\tan(\alpha - \beta) = ${g(Math.tan(T2.ab / DEG))}$ this is the same as matching coefficients: $\alpha = 10z - 2$, $K = 2\alpha + 5 = 20z + 1$, and $Kz = 5\alpha$ gives $20z^2 - 49z + 10 = 0$.`,
                T`(c) $z = ${g(T2.z, 5)}$, (d) $p = ${g(T2.p, 5)}$, (e) $K = 20z + 1 = ${g(T2.K, 5)}$, and (f) the third pole is $-\alpha = -(10z - 2) = ${g(T2.third)}$, far to the left of the pair.`,
                T`(g) The other root, $z = ${g(T2.z2)}$, also satisfies both conditions ($K = ${g(20 * T2.z2 + 1)}$), but its third pole $-(10z - 2) = ${g(T2.third2)}$ is slower than the pair and would dominate the response — which is why the notes keep the larger root.`],
            changes: T`The notes design the lead by the angle condition and then again by matching coefficients; both routes give the values asked. Part (g), the second root of the quadratic that the notes’ code discards, is added.`,
            verify: () => { const h = z => wrapNeg(cphase(T2L(z))) + 180, z1 = bis(h, 1.2, 5), z2 = bis(h, 0.05, 0.6), third = z => { const K = 1 / cabs(T2L(z)); return proots(padd(pmul([1, 0, 0], [1, 10 * z]), psc(K, [1, z]))).filter(r => Math.abs(r.im) < 1e-6)[0].re; };
                return [cphase(T2.s0), cphase(ca(T2.s0, cx(z1))) - cphase(ca(T2.s0, cx(10 * z1))), z1, 10 * z1, 1 / cabs(T2L(z1)), third(z1), third(z2)]; }}),
    ]);

    /* ---------------- Topic 3: a Bode plot by straight lines ---------------- */
    const T3G = w => cd(cx(1, w), cx(1, w / 10));
    const T3 = {hf: 20 * Math.log10(10), wm: Math.sqrt(10), pm: Math.asin((1 - 0.1) / (1 + 0.1)) * DEG, d1: 20 * Math.log10(cabs(T3G(1))), d10: 20 * Math.log10(cabs(T3G(10)))};
    chapter('mit1630', {slug: 'top3', title: 'Topic 3: Frequency Response Methods', short: 'Topic 3', word: 'example', url: url('lec03'), topic: 'control', level: 2, from: FROM2, minutes: '10–15 min',
        prereq: T`$|1 + j\omega/\omega_i|$ is about 1 below the corner $\omega_i$ and about $\omega/\omega_i$ above it (slope +1 on log–log axes); the phase $\tan^{-1}(\omega/\omega_i)$ goes from 0 to $90^\circ$. In decibels, $20\log_{10}|G|$.`,
        idea: 'A zero at 1 rad/s and a pole at 10 rad/s make a lead: the gain climbs 20 dB between the corners and the phase bulges in between. The straight-line sketch is off by about 3 dB at each corner.'}, [
        Q('1', {title: 'Sketching a lead', text: T`Sketch the Bode plot of $G(s) = \dfrac{s + 1}{s/10 + 1}$ with straight lines: 0 dB up to 1 rad/s, rising at 20 dB per decade to 10 rad/s, then flat. (a) What is the high-frequency gain in dB? (b) At what frequency is the phase largest, and (c) what is that largest phase? The true gain at the corners: (d) at 1 rad/s and (e) at 10 rad/s, in dB.`,
            parts: [bnum('(a) High-frequency gain', T3.hf, 'dB'), bnum('(b) Frequency of most phase', T3.wm, 'rad/s'), ang('(c) Largest phase', T3.pm), bnum('(d) Gain at 1 rad/s', T3.d1, 'dB'), bnum('(e) Gain at 10 rad/s', T3.d10, 'dB')],
            hints: [T`At high frequency $G \to s/(s/10) = 10$.`, T`A zero at $z$ and a pole at $p$ give the most phase at $\sqrt{zp}$, where $\sin\phi_{\max} = \dfrac{1 - \alpha}{1 + \alpha}$ with $\alpha = z/p$.`, T`$|G(j\omega)| = \sqrt{1 + \omega^2}\,/\sqrt{1 + \omega^2/100}$.`],
            steps: [T`(a) $20\log_{10}10 = ${g(T3.hf)}$ dB. (b) $\omega = \sqrt{1 \cdot 10} = ${g(T3.wm)}$ rad/s, the geometric middle of the corners.`, T`(c) With $\alpha = 0.1$: $\sin\phi_{\max} = 0.9/1.1$, so $\phi_{\max} = ${g(T3.pm)}^\circ$.`, T`(d) $20\log_{10}(\sqrt2/\sqrt{1.01}) = ${g(T3.d1)}$ dB against the sketch’s 0 dB; (e) $20\log_{10}(\sqrt{101}/\sqrt2) = ${g(T3.d10)}$ dB against its 20 dB. The sketch is about 3 dB off at each corner.`],
            changes: T`The notes sketch this lead to show the straight-line method; the values that fix the sketch, and its error at the corners, are asked here.`,
            verify: () => { const ph = w => cphase(T3G(w)), wm = Math.exp(gmax(x => ph(Math.exp(x)), -3, 5)); return [20 * Math.log10(cabs(T3G(1e7))), wm, ph(wm), 10 * Math.log10(2 / 1.01), 10 * Math.log10(101 / 2)]; }}),
    ]);

    /* ---------------- Topic 4: a lead by Bode, and a lag ---------------- */
    const T4G = s => cd(cx(1), cm(s, ca(s, cx(1))));
    const T4 = {ph: cphase(T4G(cx(0, 10)))}; T4.a = (1 - Math.sin(40 / DEG)) / (1 + Math.sin(40 / DEG)); T4.z = Math.sqrt(100 * T4.a); T4.p = T4.z / T4.a;
    T4.kc = 1 / cabs(cm(T4G(cx(0, 10)), cd(cx(T4.z, 10), cx(T4.p, 10)))); T4.PM = 180 + cphase(cm(cx(T4.kc), cm(T4G(cx(0, 10)), cd(cx(T4.z, 10), cx(T4.p, 10)))));
    const T4lag = {den: pmul(pmul([1, 1], [1, 1]), [0.5, 1])}; // G = 3/((s + 1)²(s/2 + 1))
    T4lag.loops = [[[3], T4lag.den], [pmul([3], [1, 0.1]), pmul(T4lag.den, [1, 0.01])], [[6], T4lag.den]];
    T4lag.pm = T4lag.loops.map(([n, d]) => { const wc = bis(w => cabs(Lw(n, d, w)) - 1, 0.3, 5); return 180 + wrapNeg(cphase(Lw(n, d, wc))); });
    chapter('mit1630', {slug: 'top4', title: 'Topic 4: Control Design using Bode Plots', short: 'Topic 4', word: 'example', url: url('lec04'), topic: 'control', level: 3, from: FROM2, minutes: '20–30 min',
        prereq: T`A lead $\dfrac{s + z}{s + p}$ ($z < p$) adds at most $\phi_{\max}$, with $\sin\phi_{\max} = \dfrac{1 - \alpha}{1 + \alpha}$, $\alpha = z/p$, at $\omega = \sqrt{zp}$. A lag ($p < z$) raises the low-frequency gain by $z/p$. Steady-state step error with unity feedback: $e_{ss} = 1/(1 + L(0))$.`,
        idea: 'Lead to buy phase at crossover, lag to buy low-frequency gain without moving crossover. Each design is a few lines of arithmetic once the target crossover and margin are set — and each has a small price: the lead’s high-frequency gain, the lag’s few degrees of phase.'}, [
        Q('1', {title: 'A lead for 40° of margin at 10 rad/s', text: T`For $G(s) = \dfrac{1}{s(s + 1)}$, design $G_c(s) = k_c\dfrac{s + z}{s + p}$ for crossover at $\omega_c = 10$ rad/s with a phase margin of about $40^\circ$. (a) What is the plant’s phase at 10 rad/s? Following the notes, treat it as $-180^\circ$, so the lead must add $40^\circ$ at $\omega_c$: find (b) $z/p$, (c) $z$ and (d) $p$ with the most phase at $\omega_c$, and (e) $k_c$ for crossover at 10 rad/s. (f) What phase margin does this design actually give?`,
            parts: [ang('(a) Plant phase at 10 rad/s', T4.ph), bnum('(b) $z/p$', T4.a), bnum('(c) $z$', T4.z), bnum('(d) $p$', T4.p), bnum('(e) $k_c$', T4.kc), ang('(f) Actual phase margin', T4.PM)],
            printed: [null, 0.22, 4.7, 21.4, null, null],
            hints: [T`$\angle G(j\omega) = -90^\circ - \tan^{-1}\omega$.`, T`$z/p = \dfrac{1 - \sin 40^\circ}{1 + \sin 40^\circ}$, and $zp = \omega_c^2 = 100$.`, T`At $\omega_c = \sqrt{zp}$ the lead’s magnitude is $\sqrt{z/p}$; pick $k_c$ so that $k_c\sqrt{z/p}\,|G(j10)| = 1$.`],
            steps: [T`(a) $-90^\circ - \tan^{-1}10 = ${g(T4.ph)}^\circ$ — close to $-180^\circ$, as the notes say.`, T`(b) $z/p = (1 - \sin 40^\circ)/(1 + \sin 40^\circ) = ${g(T4.a)}$. (c), (d) $z = \sqrt{100 \times ${g(T4.a)}} = ${g(T4.z)}$ and $p = z/${g(T4.a)} = ${g(T4.p)}$.`,
                T`(e) $|G(j10)| = 1/(10\sqrt{101}) = ${g(cabs(T4G(cx(0, 10))))}$ and the lead’s magnitude there is $\sqrt{z/p} = ${g(Math.sqrt(T4.a))}$, so $k_c = ${g(T4.kc)}$.`,
                T`(f) The plant really has $${g(180 + T4.ph)}^\circ$ to spare at 10 rad/s, so the margin is $40^\circ + ${g(180 + T4.ph)}^\circ = ${g(T4.PM)}^\circ$. (The notes’ code uses the exact phase and needs only $${g(40 - (180 + T4.ph))}^\circ$ of lead.)`],
            changes: T`The notes round the plant’s phase to $-180^\circ$ in the worked steps (giving $z/p = 0.22$, $z = 4.7$, $p = 21.4$) while their code uses the exact $-174.3^\circ$; the rounded design is asked, and the gain and the margin it actually gives are added.`,
            verify: () => { const maxPh = al => { const f = x => cphase(cd(cx(al, Math.exp(x)), cx(1, Math.exp(x)))); return f(gmax(f, -8, 4)); }; // the most phase a lead of ratio al can add
                const a = bis(al => maxPh(al) - 40, 0.01, 0.9), z = 10 * Math.sqrt(a), p = 10 / Math.sqrt(a);
                const n = psc(1, [1, z]), d = pmul([1, 1, 0], [1, p]), kc = 1 / cabs(Lw(n, d, 10)), wc = crossovers(psc(kc, n), d)[0];
                return [-90 - Math.atan(10) * DEG, a, z, p, kc, 180 + wrapNeg(cphase(Lw(psc(kc, n), d, wc)))]; }}),
        Q('2', {title: 'A lag for a smaller steady-state error', text: T`For $G(s) = \dfrac{3}{(s + 1)^2(s/2 + 1)}$ with unity feedback, find the steady-state error to a unit step (a) with $G_c = 1$ and (b) with the lag $G_c(s) = \dfrac{s + 0.1}{s + 0.01}$. (c) What error would a plain gain $G_c = 2$ give? Find the phase margin (d) with $G_c = 1$, (e) with the lag and (f) with $G_c = 2$.`,
            parts: [bnum('(a) $e_{ss}$, $G_c = 1$', 0.25), bnum('(b) $e_{ss}$, lag', 1 / 31), bnum('(c) $e_{ss}$, $G_c = 2$', 1 / 7), ang('(d) PM, $G_c = 1$', T4lag.pm[0]), ang('(e) PM, lag', T4lag.pm[1]), ang('(f) PM, $G_c = 2$', T4lag.pm[2])],
            printed: [0.25, 0.032, null, null, null, null],
            hints: [T`$e_{ss} = 1/(1 + L(0))$, and $G(0) = 3$.`, T`The lag’s DC gain is $0.1/0.01 = 10$, but near crossover (about 1.2 rad/s) it is almost 1.`, T`Find $\omega_c$ where $|L(j\omega)| = 1$, then $\text{PM} = 180^\circ + \angle L(j\omega_c)$.`],
            steps: [T`(a) $1/(1 + 3) = 0.25$. (b) $L(0) = 3 \times 10 = 30$: $1/31 = ${g(1 / 31)}$. (c) $L(0) = 6$: $1/7 = ${g(1 / 7)}$.`,
                T`(d) $|G(j\omega)| = 1$ at $\omega_c = ${g(bis(w => cabs(Lw(...T4lag.loops[0], w)) - 1, 0.3, 5))}$ rad/s, where the phase is $${g(T4lag.pm[0] - 180)}^\circ$: PM $= ${g(T4lag.pm[0])}^\circ$.`,
                T`(e) The lag barely moves crossover ($${g(bis(w => cabs(Lw(...T4lag.loops[1], w)) - 1, 0.3, 5))}$ rad/s) and costs about $${g(T4lag.pm[0] - T4lag.pm[1], 2)}^\circ$: PM $= ${g(T4lag.pm[1])}^\circ$.`,
                T`(f) Doubling the gain moves crossover to $${g(bis(w => cabs(Lw(...T4lag.loops[2], w)) - 1, 0.3, 5))}$ rad/s, where the plant’s phase is much worse: PM $= ${g(T4lag.pm[2])}^\circ$. The lag gets a ten-times-smaller error for a few degrees; the gain gets less than half the improvement for most of the margin.`],
            changes: T`The notes’ lag example (their plots show the step responses and the loop’s Bode plot); the errors they quote are asked, and the margins read from the plots are worked out.`,
            verify: () => { const ess = ([n, d]) => { const {A, b, c, D} = canon(n, padd(d, n)), x = rsolve(A.map(r => r.map(v => -v)), b); return 1 - (D + c.reduce((s, ci, i) => s + ci * x[i], 0)); }; // the closed loop's steady state, −A⁻¹b
                const pm = ([n, d]) => { const wc = crossovers(n, d)[0]; return 180 + wrapNeg(cphase(Lw(n, d, wc))); };
                return [...T4lag.loops.map(ess), ...T4lag.loops.map(pm)]; }}),
    ]);

    /* ---------------- Topic 5: a cubic spring, linearized ---------------- */
    const T5 = {k1: -1, k2: 0.5}; T5.ye = Math.sqrt(-T5.k1 / T5.k2); T5.w = Math.sqrt(T5.k1 + 3 * T5.k2 * T5.ye ** 2);
    const T5f = (t, [y, v]) => [v, -T5.k1 * y - T5.k2 * y ** 3];
    chapter('mit1630', {slug: 'top5', title: 'Topic 5: State-Space Models and Linearization', short: 'Topic 5', word: 'example', url: url('lec05'), topic: 'control', level: 2, from: FROM2, minutes: '10–20 min',
        prereq: T`For $\dot x = f(x)$, an equilibrium has $f(x_e) = 0$, and near it $\delta\dot x = A\,\delta x$ with $A = \partial f/\partial x$ at $x_e$. Eigenvalues $\pm j\omega$ mean an oscillation at $\omega$; a positive real eigenvalue means the equilibrium is unstable.`,
        idea: 'A stiffening (or softening) spring has more than one equilibrium. Linearizing about each tells you what happens near it: here the origin is a saddle and the two outer points are centres the mass oscillates about.'}, [
        Q('1', {title: 'A cubic spring with three equilibria', text: T`A unit mass on a nonlinear spring obeys $\ddot y = -k_1y - k_2y^3$, with $k_1 = -1$ and $k_2 = 0.5$. With $x = (y, \dot y)$, find (a) the positive equilibrium $y_e$. Linearizing about it, find (b) the frequency of small oscillations and (c) their period. (d) Linearized about the origin, what is the positive eigenvalue, and (e) is the origin stable?`,
            parts: [bnum('(a) $y_e$', T5.ye), bnum('(b) Frequency', T5.w, 'rad/s'), bnum('(c) Period', 2 * Math.PI / T5.w, 's'), bnum('(d) Positive eigenvalue at 0', Math.sqrt(-T5.k1)), bchoice('(e) The origin is', ['stable', 'unstable'], 'unstable')],
            hints: [T`Equilibria: $\dot y = 0$ and $k_1y + k_2y^3 = 0$, so $y = 0$ or $y^2 = -k_1/k_2$.`, T`$A = \begin{bmatrix}0 & 1\\ -k_1 - 3k_2y_e^2 & 0\end{bmatrix}$.`, T`At the origin $A = \begin{bmatrix}0 & 1\\ 1 & 0\end{bmatrix}$, with eigenvalues $\pm1$.`],
            steps: [T`(a) $y_e = \sqrt{-k_1/k_2} = \sqrt2 = ${g(T5.ye)}$.`, T`(b) There $-k_1 - 3k_2y_e^2 = 1 - 3 = -2$: $A = \begin{bmatrix}0 & 1\\ -2 & 0\end{bmatrix}$, eigenvalues $\pm j\sqrt2$, so $\omega = ${g(T5.w)}$ rad/s and (c) the period is $2\pi/\sqrt2 = ${g(2 * Math.PI / T5.w)}$ s.`,
                T`(d) At the origin the eigenvalues are $\pm1$: (e) the $+1$ makes it unstable — a saddle between the two wells at $\pm\sqrt2$.`],
            changes: T`The notes’ nonlinear-spring example, with its equilibrium and linear model asked as values; the period and the origin’s eigenvalues are added.`,
            verify: () => { const ye = bis(y => -T5.k1 * y - T5.k2 * y ** 3, 0.5, 3); let last = null, cross = []; simulate(T5f, [ye + 1e-3, 0], 1e-3, 20, (t, [y]) => { const s = Math.sign(y - ye); if (last !== null && s !== last) cross.push(t); last = s; });
                const per = (cross[cross.length - 1] - cross[0]) / ((cross.length - 1) / 2), J = jac(T5f, [0, 0]), lam = proots(charpoly(J)).map(r => r.re), grow = Math.abs(simulate(T5f, [1e-3, 0], 1e-3, 5)[0]);
                return [ye, 2 * Math.PI / per, per, Math.max(...lam), grow > 0.01 ? 'unstable' : 'stable']; }}),
    ]);

    /* ---------------- Topic 7: the modes of a spring–mass chain ---------------- */
    const T7K = [[3, -1, -1], [-1, 3, -1], [-1, -1, 2]]; // all k = 1, all m = 1
    const T7 = {lam: [2 - Math.SQRT2, 2 + Math.SQRT2, 4]}; T7.w = T7.lam.map(Math.sqrt); T7.r = T7.lam.slice(0, 2).map(l => 2 - l); // a symmetric mode (a, a, b) has b = (2 − λ)a
    chapter('mit1630', {slug: 'top7', title: 'Topic 7: Modes of State-Space Systems', short: 'Topic 7', word: 'example', url: url('lec07'), topic: 'control', level: 3, from: FROM2, minutes: '20–30 min',
        prereq: T`For $M\ddot z + Kz = 0$, written as $\dot x = Ax$ with $A = \begin{bmatrix}0 & I\\ -M^{-1}K & 0\end{bmatrix}$, the eigenvalues are $\pm j\omega_i$ with $\omega_i^2$ the eigenvalues of $M^{-1}K$, and each mode shape is the matching eigenvector.`,
        idea: 'Three masses and five springs have three ways of oscillating on their own. The slowest moves everything together; the fastest is the most constrained motion, here the outer masses swinging against each other while the middle one stays still.'}, [
        Q('1', {title: 'Three masses, five springs', figs: ['springmass'], text: T`In the chain in the figure all masses are 1 and all springs 1, so $M = I$ and $K = \begin{bmatrix}k_1 + k_2 + k_5 & -k_5 & -k_2\\ -k_5 & k_3 + k_4 + k_5 & -k_3\\ -k_2 & -k_3 & k_2 + k_3\end{bmatrix} = \begin{bmatrix}3 & -1 & -1\\ -1 & 3 & -1\\ -1 & -1 & 2\end{bmatrix}$, with the state $(z_1, z_2, z_3, \dot z_1, \dot z_2, \dot z_3)$. Find the three mode frequencies, (a) lowest, (b) middle and (c) highest. In each of the two slower modes $z_1 = z_2$: find $z_3/z_1$ (d) in the slowest mode and (e) in the middle one. (f) In which mode does $m_3$ stay still?`,
            parts: [bnum('(a) Lowest frequency', T7.w[0], 'rad/s'), bnum('(b) Middle frequency', T7.w[1], 'rad/s'), bnum('(c) Highest frequency', T7.w[2], 'rad/s'), bnum('(d) $z_3/z_1$, slowest mode', T7.r[0]), bnum('(e) $z_3/z_1$, middle mode', T7.r[1]), bchoice('(f) $m_3$ is still in', ['the slowest mode', 'the middle mode', 'the fastest mode'], 'the fastest mode')],
            printed: [0.77, 1.85, 2.00, 1.41, -1.41, null],
            hints: [T`The frequencies are the square roots of the eigenvalues of $K$.`, T`Try $z = (1, -1, 0)$: $Kz = 4z$. Then look for modes $(a, a, b)$: $2a - b = \lambda a$ and $-2a + 2b = \lambda b$.`, T`That 2 × 2 problem has $\lambda = 2 \pm \sqrt2$, with $b = (2 - \lambda)a$.`],
            steps: [T`$K(1, -1, 0)^T = (4, -4, 0)^T$: one mode has $\omega^2 = 4$, (c) $\omega = 2$ rad/s, with $m_3$ still and the outer masses in opposition — so (f) the fastest.`,
                T`For $(a, a, b)$: $\begin{bmatrix}2 & -1\\ -2 & 2\end{bmatrix}\begin{bmatrix}a\\ b\end{bmatrix} = \lambda\begin{bmatrix}a\\ b\end{bmatrix}$, so $(2 - \lambda)^2 = 2$ and $\lambda = 2 \mp \sqrt2$: (a) $\omega = \sqrt{${g(T7.lam[0])}} = ${g(T7.w[0])}$ and (b) $\sqrt{${g(T7.lam[1])}} = ${g(T7.w[1])}$ rad/s.`,
                T`(d) $b/a = 2 - \lambda = \sqrt2 = ${g(T7.r[0])}$: all three move together, the middle mass most. (e) $-\sqrt2$: the middle mass moves against the outer two.`],
            changes: T`The notes’ example with its printed eigenvalues and mode shapes asked as values (the shapes as ratios).`,
            verify: () => { const A = [...[0, 1, 2].map(i => [0, 0, 0, ...[0, 1, 2].map(j => +(i === j))]), ...T7K.map(r => [...r.map(x => -x), 0, 0, 0])], im = eig(A).map(r => Math.abs(r.im)).sort((a, b) => a - b);
                const w = [im[0], im[2], im[4]], shape = w2 => { const M = madd(T7K, msc(w2, eye(3)), -1), v = rsolve([[M[1][1], M[1][2]], [M[2][1], M[2][2]]], [-M[1][0], -M[2][0]]); return [1, ...v]; };
                const sh = w.map(x => shape(x * x)), still = sh.reduce((bi, v, i) => Math.abs(v[2]) < Math.abs(sh[bi][2]) ? i : bi, 0);
                return [w[0], w[1], w[2], sh[0][2], sh[1][2], ['the slowest mode', 'the middle mode', 'the fastest mode'][still]]; }}),
    ]);

    /* ---------------- Topic 8: zeros, and a transfer matrix's McMillan degree ---------------- */
    const T8 = {A: [[-7, -12], [1, 0]], b: [1, 0], c: [1, 2]}; T8.y = t => 2 * (Math.exp(-3 * t) - Math.exp(-4 * t)); // Y = 2/((s + 3)(s + 4))
    const T8u = t => 2 * Math.exp(-2 * t), T8f = (t, x) => mm(T8.A, col(x)).map((r, i) => r[0] + T8.b[i] * T8u(t));
    const T8G = s => [[cd(cx(1), ca(s, cx(2))), cd(cx(1), ca(s, cx(2)))], [cd(cx(1), cs(s, cx(2))), cd(cs(s, cx(2)), cm(ca(s, cx(1)), ca(s, cx(2))))]];
    const T8res = {'-1': [[0, 0], [0, -3]], '-2': [[1, 1], [0, 4]], '2': [[0, 0], [1, 0]]}; // lim (s − p) G(s), by hand
    T8.deg = Object.values(T8res).reduce((s, R) => s + rank(R), 0);
    chapter('mit1630', {slug: 'top8', title: 'Topic 8: System Zeros and Transfer Function Matrices', short: 'Topic 8', word: 'example', url: url('lec08'), topic: 'control', level: 2, from: FROM2, minutes: '15–25 min',
        prereq: T`A zero at $s_0$: $\det\begin{bmatrix}s_0I - A & -B\\ C & D\end{bmatrix} = 0$, with a direction $(x_0, u_0)$ in its null space. For a matrix of transfer functions with simple poles, the residue $R_i = \lim_{s \to p_i}(s - p_i)G(s)$ needs $\operatorname{rank}R_i$ states, and the McMillan degree (minimal order) is their sum.`,
        idea: 'A zero is a frequency and a direction: the input $u_0e^{s_0t}$ started from the right state $x_0$ produces no output at all. For several inputs and outputs, poles and zeros are found from the whole matrix, not entry by entry.'}, [
        Q('1', {title: 'A blocking zero and its direction', text: T`$G(s) = \dfrac{s + 2}{s^2 + 7s + 12}$ is realized by $A = \begin{bmatrix}-7 & -12\\ 1 & 0\end{bmatrix}$, $B = \begin{bmatrix}1\\ 0\end{bmatrix}$, $C = \begin{bmatrix}1 & 2\end{bmatrix}$, $D = 0$. (a) Where is the zero? Its direction $(x_0, u_0)$ solves $\begin{bmatrix}s_0I - A & -B\\ C & 0\end{bmatrix}\begin{bmatrix}x_0\\ u_0\end{bmatrix} = 0$; with $x_{02} = 1$, find (b) $x_{01}$ and (c) $u_0$. (d) From $x(0) = 0$, the input $u = u_0e^{s_0t}$ gives what output at $t = 0.5$ s? (e) Started from $x(0) = x_0$ instead, with the same input, the output is…`,
            parts: [bnum('(a) $s_0$', -2), bnum('(b) $x_{01}$', -2), bnum('(c) $u_0$', 2), bnum('(d) $y(0.5)$', T8.y(0.5)), bchoice('(e) The output is', ['a growing exponential', 'a decaying exponential', 'zero for all t'], 'zero for all t')],
            hints: [T`$\det\begin{bmatrix}s_0 + 7 & 12 & -1\\ -1 & s_0 & 0\\ 1 & 2 & 0\end{bmatrix}$: expand along the last column.`, T`At $s_0 = -2$: $-x_{01} - 2x_{02} = 0$ and $5x_{01} + 12x_{02} - u_0 = 0$.`, T`$Y(s) = G(s)\dfrac{u_0}{s + 2} = \dfrac{2}{(s + 3)(s + 4)}$.`],
            steps: [T`(a) The determinant is $s_0 + 2$: the zero is at $-2$, as the numerator says.`, T`(b) The middle row gives $x_{01} = -2x_{02} = -2$; (c) the first gives $u_0 = 5(-2) + 12 = 2$.`,
                T`(d) The input $2e^{-2t}$ is blocked: $Y(s) = \dfrac{2}{(s + 3)(s + 4)}$ has no term at $-2$, so $y = 2(e^{-3t} - e^{-4t})$ and $y(0.5) = ${g(T8.y(0.5))}$. (e) That leftover is exactly (minus) the response to $x(0) = x_0$; starting there, the two cancel and $y \equiv 0$.`],
            changes: T`The notes’ example with its direction and blocked response asked as values; part (e) is their remark about the initial condition, asked as a choice.`,
            verify: () => { const s0 = bis(s => tfAt(T8.A, T8.b, T8.c, cx(s)).re, -2.5, -1.5), x = rsolve(madd(msc(s0, eye(2)), T8.A, -1), T8.b);
                const Cx = v => T8.c[0] * v[0] + T8.c[1] * v[1];
                let big = 0; simulate(T8f, [x[0] / x[1], 1], 1e-4, 3, (t, v) => { big = Math.max(big, Math.abs(Cx(v))); });
                return [s0, x[0] / x[1], 1 / x[1], Cx(simulate(T8f, [0, 0], 1e-4, 0.5)), big < 1e-8 ? 'zero for all t' : '?']; }}),
        Q('2', {level: 4, minutes: '20–30 min', title: 'Poles and a zero of a 2 × 2 system', text: T`$G(s) = \begin{bmatrix}\dfrac{1}{s + 2} & \dfrac{1}{s + 2}\\[2mm] \dfrac{1}{s - 2} & \dfrac{s - 2}{(s + 1)(s + 2)}\end{bmatrix}$. (a) What is its McMillan degree (the order of a minimal state-space model)? (b) How many poles does that model have at $s = -2$? (c) What is the rank of the residue at $s = -1$? (d) Where is the transmission zero, the root of $\det G(s)$’s numerator, and (e) in which half-plane?`,
            parts: [bnum('(a) McMillan degree', T8.deg), bnum('(b) Poles at −2', rank(T8res['-2'])), bnum('(c) Rank at −1', rank(T8res['-1'])), bnum('(d) Zero', 2 / 7), bchoice('(e) The zero is in the', ['left half-plane', 'right half-plane'], 'right half-plane')],
            hints: [T`$R_{-2} = \lim_{s \to -2}(s + 2)G(s) = \begin{bmatrix}1 & 1\\ 0 & 4\end{bmatrix}$; find $R_{-1}$ and $R_2$ the same way.`, T`The degree is the sum of the residues’ ranks.`, T`$\det G(s) = \dfrac{1}{s + 2}\cdot\dfrac{s - 2}{(s + 1)(s + 2)} - \dfrac{1}{(s + 2)(s - 2)}$; put it over one denominator.`],
            steps: [T`$R_{-1} = \begin{bmatrix}0 & 0\\ 0 & -3\end{bmatrix}$ (rank 1), $R_{-2} = \begin{bmatrix}1 & 1\\ 0 & 4\end{bmatrix}$ (rank 2), $R_2 = \begin{bmatrix}0 & 0\\ 1 & 0\end{bmatrix}$ (rank 1).`,
                T`(a) The minimal model has $1 + 2 + 1 = ${T8.deg}$ states, (b) two of them at $-2$ — one more than any single entry shows — and (c) the rank at $-1$ is 1.`,
                T`(d) $\det G(s) = \dfrac{(s - 2)^2 - (s + 1)(s + 2)}{(s - 2)(s + 1)(s + 2)^2} = \dfrac{2 - 7s}{(s - 2)(s + 1)(s + 2)^2}$, so the zero is at $s = 2/7 = ${g(2 / 7)}$, (e) in the right half-plane, though no entry of $G$ has a zero there.`],
            changes: T`The notes’ first zero example: their McMillan degree and Gilbert realization are asked as values, with the transmission zero from the $2 \times 2$ minor they list.`,
            verify: () => { const res = p => { const e = 1e-7, s = cx(p + e); return T8G(s).map(r => r.map(v => { const x = cm(v, cx(e)).re; return Math.abs(x) < 1e-4 ? 0 : x; })); };
                const det = s => { const [[a, b], [c, d]] = T8G(cx(s)); return cs(cm(a, d), cm(b, c)).re; }, z = bis(det, 0.1, 0.5);
                return [rank(res(-1)) + rank(res(-2)) + rank(res(2)), rank(res(-2)), rank(res(-1)), z, z > 0 ? 'right half-plane' : 'left half-plane']; }}),
    ]);

    /* ---------------- Topic 10: one transfer function, two non-minimal models ---------------- */
    const T10 = {A: [[-2, 0], [0, -1]], m2: {b: [2, 1], c: [3, 0]}, m3: {b: [2, 0], c: [3, 2]}};
    const T10r = m => ({o: rank(obsv(T10.A, row(m.c))), c: rank(ctrb(T10.A, col(m.b)))});
    chapter('mit1630', {slug: 'top10', title: 'Topic 10: Controllability', short: 'Topic 10', word: 'example', url: url('lec10'), topic: 'control', level: 2, from: FROM2, minutes: '10–20 min',
        prereq: T`$M_c = [B\ \ AB]$ and $M_o = \begin{bmatrix}C\\ CA\end{bmatrix}$ for a second-order model; the model is controllable (observable) when the rank is 2. A mode the input cannot reach, or the output cannot see, drops out of $C(sI - A)^{-1}B$.`,
        idea: 'Two different two-state models give the same first-order transfer function, $6/(s + 2)$. Each hides the mode at $-1$, one from the output and one from the input — controllability and observability are properties of the model, not of the transfer function.'}, [
        Q('1', {title: 'The same transfer function, twice', text: T`Both models below have $A = \begin{bmatrix}-2 & 0\\ 0 & -1\end{bmatrix}$. Model 2: $B = \begin{bmatrix}2\\ 1\end{bmatrix}$, $C = \begin{bmatrix}3 & 0\end{bmatrix}$. Model 3: $B = \begin{bmatrix}2\\ 0\end{bmatrix}$, $C = \begin{bmatrix}3 & 2\end{bmatrix}$. Find, for model 2, the rank of (a) $M_o$ and (b) $M_c$, and for model 3 the rank of (c) $M_o$ and (d) $M_c$. (e) Which mode does neither transfer function show, and (f) what is their common DC gain?`,
            parts: [bnum('(a) Model 2, rank $M_o$', T10r(T10.m2).o), bnum('(b) Model 2, rank $M_c$', T10r(T10.m2).c), bnum('(c) Model 3, rank $M_o$', T10r(T10.m3).o), bnum('(d) Model 3, rank $M_c$', T10r(T10.m3).c), bnum('(e) Hidden mode', -1), bnum('(f) DC gain', tfAt(T10.A, T10.m2.b, T10.m2.c, cx(0)).re)],
            printed: [1, 2, 2, 1, null, null],
            hints: [T`Model 2: $M_o = \begin{bmatrix}3 & 0\\ -6 & 0\end{bmatrix}$.`, T`Model 3: $M_c = \begin{bmatrix}2 & -4\\ 0 & 0\end{bmatrix}$.`, T`$C(sI - A)^{-1}B = \sum c_ib_i/(s - \lambda_i)$ for a diagonal $A$.`],
            steps: [T`(a) Model 2’s $M_o = \begin{bmatrix}3 & 0\\ -6 & 0\end{bmatrix}$ has rank 1 (the second state never reaches $y$); (b) $M_c = \begin{bmatrix}2 & -4\\ 1 & -1\end{bmatrix}$ has rank 2.`,
                T`(c) Model 3’s $M_o = \begin{bmatrix}3 & 2\\ -6 & -2\end{bmatrix}$ has rank 2; (d) $M_c = \begin{bmatrix}2 & -4\\ 0 & 0\end{bmatrix}$ has rank 1 (the input never reaches the second state).`,
                T`(e) In both, the term for $-1$ is $c_2b_2/(s + 1) = 0$, so $G(s) = 6/(s + 2)$ and (f) $G(0) = 3$: the mode at $-1$ is unobservable in model 2 and uncontrollable in model 3.`],
            changes: T`The notes’ models 2 and 3, with their printed ranks; the hidden mode and the gain are added.`,
            verify: () => { const lam = [-2, -1], cnt = (m, test) => lam.filter(l => test(T10.A, m, l)).length;
                const o = m => 2 - cnt(m, (A, mm_, l) => pbhObs(A, row(mm_.c), l)), c = m => 2 - cnt(m, (A, mm_, l) => pbhCtrb(A, col(mm_.b), l));
                const hidden = lam.find(l => pbhObs(T10.A, row(T10.m2.c), l) && pbhCtrb(T10.A, col(T10.m3.b), l)), dc = [T10.m2, T10.m3].map(m => m.c.reduce((s, ci, i) => s + ci * m.b[i] / -T10.A[i][i], 0));
                return [o(T10.m2), c(T10.m2), o(T10.m3), c(T10.m3), hidden, Math.abs(dc[0] - dc[1]) < 1e-12 ? dc[0] : NaN]; }}),
    ]);

    /* ---------------- Topic 11: pole placement, and the reference gain N̄ ---------------- */
    const T11 = {A: [[1, 1], [1, 2]], b: [1, 0], c: [1, 0]}; T11.K = [11 + 3, 30 - 1 + 2 * 14]; // s² + (k1 − 3)s + (1 − 2k1 + k2) = s² + 11s + 30
    T11.dc = -2 / 30; // Y/R = (s − 2)/(s² + 11s + 30)
    const T11b = {den: pmul(pmul([1, -8], [1, -14]), [1, -20]), phi: pmul([1, 24, 288], [1, 20])}; // (s − 8)(s − 14)(s − 20), and (s + 12 ∓ 12j)(s + 20)
    T11b.A = [T11b.den.slice(1).map(x => -x), [1, 0, 0], [0, 1, 0]]; T11b.b = [1, 0, 0]; T11b.c = [0, 0, 8 * 14 * 20];
    T11b.K = T11b.phi.slice(1).map((x, i) => x - T11b.den[i + 1]); T11b.dc = 8 * 14 * 20 / T11b.phi[3];
    chapter('mit1630', {slug: 'top11', title: 'Topic 11: Full-State Feedback', short: 'Topic 11', word: 'example', url: url('lec11'), topic: 'control', level: 3, from: FROM2, minutes: '20–30 min',
        prereq: T`With $u = -Kx + \bar N r$ the closed loop is $\dot x = (A - BK)x + B\bar Nr$; its poles are the roots of $\det(sI - A + BK)$. Choose $\bar N$ so that $y/r = 1$ at DC: $\bar N = 1/\left[-C(A - BK)^{-1}B\right]$. A mode that is not controllable cannot be moved.`,
        idea: 'Full-state feedback puts the poles anywhere, if the model is controllable — but it does nothing for the steady-state gain, which can come out small or even negative. A feedforward gain N̄ fixes that.'}, [
        Q('1', {title: 'Placing two poles, and a pole that will not move', text: T`For $\dot x = \begin{bmatrix}1 & 1\\ 1 & 2\end{bmatrix}x + \begin{bmatrix}1\\ 0\end{bmatrix}u$, $y = \begin{bmatrix}1 & 0\end{bmatrix}x$, with $u = -Kx + r$, find (a) $k_1$ and (b) $k_2$ that put the closed-loop poles at $-5$ and $-6$. (c) What is the closed-loop DC gain $y/r$, and (d) what $\bar N$ would make it 1? Now take $A = \begin{bmatrix}1 & 1\\ 0 & 2\end{bmatrix}$ with the same $B$: (e) which pole stays put whatever $K$ is, and (f) what is the rank of $M_c$?`,
            parts: [bnum('(a) $k_1$', T11.K[0]), bnum('(b) $k_2$', T11.K[1]), bnum('(c) DC gain', T11.dc), bnum('(d) $\\bar N$', 1 / T11.dc), bnum('(e) Fixed pole', 2), bnum('(f) Rank of $M_c$', rank(ctrb([[1, 1], [0, 2]], col(T11.b))))],
            printed: [14, 57, -2 / 30, null, 2, null],
            hints: [T`$A - BK = \begin{bmatrix}1 - k_1 & 1 - k_2\\ 1 & 2\end{bmatrix}$, so $\det(sI - A + BK) = s^2 + (k_1 - 3)s + (1 - 2k_1 + k_2)$.`, T`Compare with $(s + 5)(s + 6) = s^2 + 11s + 30$. Then $C(sI - A + BK)^{-1}B = \dfrac{s - 2}{s^2 + 11s + 30}$.`, T`For the second $A$, $\det(sI - A + BK) = (s - 1 + k_1)(s - 2)$.`],
            steps: [T`(a) $k_1 - 3 = 11$: $k_1 = 14$. (b) $1 - 28 + k_2 = 30$: $k_2 = 57$.`, T`(c) $\dfrac{Y}{R} = \dfrac{s - 2}{s^2 + 11s + 30}$, which is $-2/30 = ${g(T11.dc)}$ at DC — a step gives a small output of the wrong sign. (d) $\bar N = 1/(${g(T11.dc)}) = ${g(1 / T11.dc)}$.`,
                T`(e) With $A = \begin{bmatrix}1 & 1\\ 0 & 2\end{bmatrix}$ the second state ignores $u$ and the closed loop keeps the pole at 2: no $K$ stabilizes it. (f) $M_c = \begin{bmatrix}1 & 1\\ 0 & 0\end{bmatrix}$ has rank 1.`],
            changes: T`The notes’ examples 1 and 2, with their gains and DC gain asked as values; $\bar N$ (their remedy, introduced a page later) and the rank are added.`,
            verify: () => { const K = acker(T11.A, T11.b, [1, 11, 30]), Acl = madd(T11.A, mm(col(T11.b), row(K)), -1), dc = tfAt(Acl, T11.b, T11.c, cx(0)).re;
                const A2 = [[1, 1], [0, 2]], fixed = eig(madd(A2, mm(col(T11.b), row([5, 7])), -1)).map(r => r.re).find(r => Math.abs(r - 2) < 1e-9);
                return [K[0], K[1], dc, 1 / dc, fixed, 2 - [1, 2].filter(l => pbhCtrb(A2, col(T11.b), l)).length]; }}),
        Q('2', {title: 'An unstable plant in companion form', text: T`The notes realize $G(s) = \dfrac{8 \cdot 14 \cdot 20}{(s - 8)(s - 14)(s - 20)}$ in controllable canonical form, $A = \begin{bmatrix}-a_1 & -a_2 & -a_3\\ 1 & 0 & 0\\ 0 & 1 & 0\end{bmatrix}$, $B = \begin{bmatrix}1\\ 0\\ 0\end{bmatrix}$, $C = \begin{bmatrix}0 & 0 & 2240\end{bmatrix}$, where $s^3 + a_1s^2 + a_2s + a_3$ is the denominator. Find (a)–(c) the gains $k_1, k_2, k_3$ that put the closed-loop poles at $-12 \pm 12j$ and $-20$. (d) With $u = -Kx + r$, what is the DC gain $y/r$, and (e) what $\bar N$ corrects it?`,
            parts: [bnum('(a) $k_1$', T11b.K[0]), bnum('(b) $k_2$', T11b.K[1]), bnum('(c) $k_3$', T11b.K[2]), bnum('(d) DC gain', T11b.dc), bnum('(e) $\\bar N$', 1 / T11b.dc)],
            hints: [T`$(s - 8)(s - 14)(s - 20) = s^3 - 42s^2 + 552s - 2240$.`, T`In this form $\det(sI - A + BK) = s^3 + (a_1 + k_1)s^2 + (a_2 + k_2)s + (a_3 + k_3)$.`, T`The closed loop is $\dfrac{2240}{s^3 + 44s^2 + 768s + 5760}$.`],
            steps: [T`The target is $(s^2 + 24s + 288)(s + 20) = s^3 + 44s^2 + 768s + 5760$.`, T`(a)–(c) $k_1 = 44 - (-42) = ${T11b.K[0]}$, $k_2 = 768 - 552 = ${T11b.K[1]}$, $k_3 = 5760 - (-2240) = ${T11b.K[2]}$: the unstable plant needs much larger gains than its stable mirror image.`,
                T`(d) $y/r = 2240/5760 = ${g(T11b.dc)}$ at DC; (e) $\bar N = 5760/2240 = ${g(1 / T11b.dc)}$ makes it 1.`],
            changes: T`The notes’ third pole-placement example, whose gains their code computes with Matlab’s place; the gains and $\bar N$ are asked as values in the same state coordinates.`,
            verify: () => { const K = acker(T11b.A, T11b.b, T11b.phi), dc = tfAt(madd(T11b.A, mm(col(T11b.b), row(K)), -1), T11b.b, T11b.c, cx(0)).re; return [...K, dc, 1 / dc]; }}),
    ]);

    /* ---------------- Topic 12: LQR poles by the symmetric root locus ---------------- */
    const T12 = {num: 8 * 14 * 20, den: pmul(pmul([1, 8], [1, 14]), [1, 20])}; T12.mden = T12.den.map((x, i) => (T12.den.length - 1 - i) % 2 ? -x : x); // den(−s)
    T12.poles = R => proots(padd(pmul(T12.den, T12.mden), [T12.num ** 2 / R])).filter(r => r.re < 0); // 1 + G(s)G(−s)/R = 0, written with den(s)den(−s)
    T12.p1 = T12.poles(1e-3); T12.p2 = T12.poles(1e-2); T12.real = ps => ps.find(r => Math.abs(r.im) < 1e-6).re; T12.cplx = ps => ps.find(r => r.im > 1e-6);
    chapter('mit1630', {slug: 'top12', title: 'Topic 12: Pole Locations by LQR', short: 'Topic 12', word: 'example', url: url('lec12'), topic: 'control', level: 4, from: FROM2, minutes: '25–35 min',
        prereq: T`LQR minimizes $\int_0^\infty (y^2 + Ru^2)\,dt$ for $y = Cx$. For one input and one output its closed-loop poles are the left-half-plane roots of $1 + \dfrac{1}{R}G(s)G(-s) = 0$, the symmetric root locus, with $G(s) = C(sI - A)^{-1}B$.`,
        idea: 'The LQR poles depend only on G(s)G(−s), so they come from the open-loop poles and zeros and their mirror images — no Riccati equation needed. A plant and its unstable mirror image give the same optimal poles.'}, [
        Q('1', {title: 'Symmetric root locus of a third-order lag', text: T`For $G(s) = \dfrac{8 \cdot 14 \cdot 20}{(s + 8)(s + 14)(s + 20)}$ and the cost $\int (y^2 + Ru^2)\,dt$, find the closed-loop LQR poles for $R = 10^{-3}$: (a) the real pole, and the complex pair’s (b) real part and (c) imaginary part. (d) Where is the real pole for $R = 10^{-2}$? (e) For the unstable plant $\dfrac{8 \cdot 14 \cdot 20}{(s - 8)(s - 14)(s - 20)}$ with $R = 10^{-3}$, the LQR poles are…`,
            parts: [bnum('(a) Real pole', T12.real(T12.p1)), bnum('(b) Pair, real part', T12.cplx(T12.p1).re), bnum('(c) Pair, imaginary part', T12.cplx(T12.p1).im), bnum('(d) Real pole, $R = 10^{-2}$', T12.real(T12.p2)), bchoice('(e) Unstable plant’s LQR poles', ['the same poles', 'their mirror images', 'slower poles'], 'the same poles')],
            hints: [T`$G(s)G(-s) = \dfrac{2240^2}{d(s)d(-s)}$ with $d(s) = s^3 + 42s^2 + 552s + 2240$.`, T`Solve $d(s)d(-s) + 2240^2/R = 0$ (a polynomial in $s^2$) and keep the three roots with negative real part.`, T`Mirroring the plant’s poles changes $d(s)$ into $-d(-s)$, which leaves $d(s)d(-s)$ unchanged.`],
            steps: [T`$d(s)d(-s) = -(s^2 - 64)(s^2 - 196)(s^2 - 400)$, so the locus is $(s^2 - 64)(s^2 - 196)(s^2 - 400) = ${g(T12.num ** 2 / 1e-3)}$ for $R = 10^{-3}$, a cubic in $s^2$.`,
                T`(a)–(c) Its left-half-plane roots are $${g(T12.real(T12.p1))}$ and $${g(T12.cplx(T12.p1).re)} \pm ${g(T12.cplx(T12.p1).im)}j$. (d) A ten-times-dearer control slows them: the real pole moves to $${g(T12.real(T12.p2))}$ (the pair to $${g(T12.cplx(T12.p2).re)} \pm ${g(T12.cplx(T12.p2).im)}j$).`,
                T`(e) The unstable plant has the same $d(s)d(-s)$, so the same symmetric root locus and the same optimal poles — though it needs far larger gains to get there.`],
            changes: T`The notes plot the step responses and symmetric root loci of examples 1 and 3 (their code uses $R = 10^{-3}$ and $10R$); the pole locations are asked as values.`,
            verify: () => { const lqrPoles = (den, R) => { const {A, b, c} = canon([T12.num], den), K0 = acker(A, b, pmul(pmul([1, 30], [1, 30]), [1, 30])), {K} = lqrNK(A, b, mm(col(c), row(c)), R, K0); return eig(madd(A, mm(col(b), row(K)), -1)); };
                const p1 = lqrPoles(T12.den, 1e-3), p2 = lqrPoles(T12.den, 1e-2), pm = lqrPoles(pmul(pmul([1, -8], [1, -14]), [1, -20]), 1e-3), same = p1.every(r => pm.some(q => cabs(cs(r, q)) < 1e-6 * cabs(r)));
                return [T12.real(p1), T12.cplx(p1).re, T12.cplx(p1).im, T12.real(p2), same ? 'the same poles' : '?']; }}),
    ]);

    /* ---------------- Topic 14: open- and closed-loop estimators ---------------- */
    const T14 = {A: [[-1, 1.5], [1, -2]], c: [1, 0], e0: [-0.5, -1]}; T14.lam = quad(1, 3, 0.5).map(r => r.re); // s² + 3s + 0.5
    T14.L = [7 - 3, 0]; T14.L[1] = (12 - 2 * (1 + T14.L[0]) + 1.5) / 1.5; // det(sI − A + LC) = s² + (3 + l1)s + 2(1 + l1) − 1.5(1 − l2) = s² + 7s + 12
    T14.Acl = madd(T14.A, mm(col(T14.L), row(T14.c)), -1); T14.ol = mm(expm(T14.A), col(T14.e0))[0][0]; T14.cl = mm(expm(T14.Acl), col(T14.e0))[0][0];
    chapter('mit1630', {slug: 'top14', title: 'Topic 14: Estimators', short: 'Topic 14', word: 'example', url: url('lec14'), topic: 'control', level: 3, from: FROM2, minutes: '20–30 min',
        prereq: T`An estimator $\dot{\hat x} = A\hat x + Bu + L(y - C\hat x)$ has error $\tilde x = x - \hat x$ with $\dot{\tilde x} = (A - LC)\tilde x$; with $L = 0$ (open loop) the error decays only as fast as the plant’s own modes.`,
        idea: 'Running a copy of the model alongside the plant reconstructs the state only as fast as the plant forgets its initial condition. Feeding back the output error lets you choose that speed.'}, [
        Q('1', {title: 'A slow plant and a fast estimator', text: T`The plant $\dot x = \begin{bmatrix}-1 & 1.5\\ 1 & -2\end{bmatrix}x + \begin{bmatrix}1\\ 0\end{bmatrix}u$, $y = \begin{bmatrix}1 & 0\end{bmatrix}x$ starts at $x(0) = (-0.5, -1)$, unknown to the estimator, which starts at $\hat x(0) = 0$. (a) What is the plant’s slowest eigenvalue? Find (b) $l_1$ and (c) $l_2$ that put the estimator poles at $-3$ and $-4$. What is the error $\tilde x_1 = x_1 - \hat x_1$ at $t = 1$ s (d) for the open-loop estimator ($L = 0$) and (e) for this one?`,
            parts: [bnum('(a) Slowest eigenvalue', T14.lam[0]), bnum('(b) $l_1$', T14.L[0]), bnum('(c) $l_2$', T14.L[1]), bnum('(d) $\\tilde x_1(1)$, open loop', T14.ol), bnum('(e) $\\tilde x_1(1)$, with $L$', T14.cl)],
            hints: [T`$\det(sI - A) = (s + 1)(s + 2) - 1.5 = s^2 + 3s + 0.5$.`, T`$A - LC = \begin{bmatrix}-1 - l_1 & 1.5\\ 1 - l_2 & -2\end{bmatrix}$; match its polynomial with $s^2 + 7s + 12$.`, T`The error obeys $\dot{\tilde x} = (A - LC)\tilde x$ from $\tilde x(0) = x(0) - \hat x(0)$, whatever $u$ is: $\tilde x(t) = e^{(A - LC)t}\tilde x(0)$.`],
            steps: [T`(a) $s = (-3 \pm \sqrt7)/2$: $${g(T14.lam[0])}$ and $${g(T14.lam[1])}$. The slow one sets how long the open-loop estimator stays wrong.`,
                T`$\det(sI - A + LC) = s^2 + (3 + l_1)s + 2(1 + l_1) - 1.5(1 - l_2)$. (b) $3 + l_1 = 7$: $l_1 = 4$. (c) $10 - 1.5 + 1.5l_2 = 12$: $l_2 = ${g(T14.L[1])}$.`,
                T`(d) With $L = 0$, $\tilde x(1) = e^{A}\tilde x(0)$: $\tilde x_1 = ${g(T14.ol)}$ — barely smaller than its start. (e) With $L$, $e^{(A - LC)}\tilde x(0)$ gives $\tilde x_1 = ${g(T14.cl)}$.`],
            changes: T`The notes’ estimator example, which their plots show by simulation; the slowest eigenvalue (which they give as $-0.18$), the gains from their code and the error at one second are asked as values.`,
            verify: () => { const lam = bis(s => s * s + 3 * s + 0.5, -1, 0), L = ackerL(T14.A, T14.c, [1, 7, 12]), f = M => (t, x) => mm(M, col(x)).map(r => r[0]);
                return [lam, L[0], L[1], simulate(f(T14.A), T14.e0, 1e-3, 1)[0], simulate(f(madd(T14.A, mm(col(L), row(T14.c)), -1)), T14.e0, 1e-3, 1)[0]]; }}),
    ]);

    /* ---------------- Topic 15: a regulator and estimator combined into a compensator ---------------- */
    const T15 = {A: [[0, 1], [-1, -1]], b: [0, 1], c: [1, 0]}; T15.K = [32 - 1, 8 - 1]; T15.L = [20 - 1, 100 - 1 - 19]; // s² + (1 + k2)s + (1 + k1); s² + (1 + l1)s + (1 + l1 + l2)
    T15.gc = gc2(T15.A, T15.b, T15.c, T15.K, T15.L); T15.zero = -T15.gc.num[1] / T15.gc.num[0]; T15.lden = pmul(T15.gc.den, [1, 1, 1]);
    T15.wc = bis(w => cabs(Lw(T15.gc.num, T15.lden, w)) - 1, 1, 10); T15.PM = 180 + wrapNeg(cphase(Lw(T15.gc.num, T15.lden, T15.wc)));
    T15.w180 = bis(w => wrapNeg(cphase(Lw(T15.gc.num, T15.lden, w))) + 180, 6, 40); T15.GM = 1 / cabs(Lw(T15.gc.num, T15.lden, T15.w180));
    chapter('mit1630', {slug: 'top15', title: 'Topic 15: Dynamic Output Feedback', short: 'Topic 15', word: 'example', url: url('lec15'), topic: 'control', level: 4, from: FROM2, minutes: '25–35 min',
        prereq: T`Regulator $u = -K\hat x$ and estimator gain $L$ together give the compensator $A_c = A - BK - LC$, $B_c = L$, $C_c = K$: $G_c(s) = K(sI - A_c)^{-1}L$, with $u = -G_c(s)y$. Phase margin at $|L(j\omega_c)| = 1$; gain margin $1/|L|$ where the phase is $-180^\circ$.`,
        idea: 'Pole placement and an estimator, designed separately, add up to an ordinary transfer-function compensator — here something that looks like a lead. Its classical margins are worth checking, because the separate designs promise nothing about them.'}, [
        Q('1', {title: 'A compensator from pole placement', text: T`For $G(s) = \dfrac{1}{s^2 + s + 1}$, with $A = \begin{bmatrix}0 & 1\\ -1 & -1\end{bmatrix}$, $B = \begin{bmatrix}0\\ 1\end{bmatrix}$, $C = \begin{bmatrix}1 & 0\end{bmatrix}$, find the regulator gains (a) $k_1$ and (b) $k_2$ for poles at $-4 \pm 4j$, and the estimator gains (c) $l_1$ and (d) $l_2$ for a double pole at $-10$. (e) Where is the compensator’s zero? For the loop $G_c(s)G(s)$, find (f) the phase margin and (g) the gain margin (as a factor).`,
            parts: [bnum('(a) $k_1$', T15.K[0]), bnum('(b) $k_2$', T15.K[1]), bnum('(c) $l_1$', T15.L[0]), bnum('(d) $l_2$', T15.L[1]), bnum('(e) Compensator zero', T15.zero), ang('(f) Phase margin', T15.PM), bnum('(g) Gain margin', T15.GM)],
            printed: [31, 7, 19, 80, -2.553, null, null],
            hints: [T`$\det(sI - A + BK) = s^2 + (1 + k_2)s + (1 + k_1)$; match $s^2 + 8s + 32$.`, T`$\det(sI - A + LC) = s^2 + (1 + l_1)s + (1 + l_1 + l_2)$; match $(s + 10)^2$.`, T`$A_c = \begin{bmatrix}-19 & 1\\ -112 & -8\end{bmatrix}$, and $G_c(s) = \dfrac{K\,\operatorname{adj}(sI - A_c)L}{\det(sI - A_c)}$.`],
            steps: [T`(a), (b) $1 + k_1 = 32$, $1 + k_2 = 8$: $K = [${T15.K}]$. (c), (d) $1 + l_1 = 20$, $1 + l_1 + l_2 = 100$: $L = [${T15.L}]^T$.`,
                T`(e) $A_c = A - BK - LC$ gives $G_c(s) = \dfrac{${g(T15.gc.num[0])}s + ${g(T15.gc.num[1])}}{s^2 + ${g(T15.gc.den[1])}s + ${g(T15.gc.den[2])}} = ${g(T15.gc.num[0])}\dfrac{s + ${g(-T15.zero)}}{s^2 + ${g(T15.gc.den[1])}s + ${g(T15.gc.den[2])}}$: a low zero and two higher poles, like a lead. The zero is at $${g(T15.zero)}$.`,
                T`(f) $|G_cG| = 1$ at $\omega_c = ${g(T15.wc)}$ rad/s, where the phase is $${g(T15.PM - 180)}^\circ$: PM $= ${g(T15.PM)}^\circ$.`,
                T`(g) The phase reaches $-180^\circ$ at $${g(T15.w180)}$ rad/s, where $|G_cG| = ${g(1 / T15.GM)}$: GM $= ${g(T15.GM)}$ (${g(20 * Math.log10(T15.GM), 3)} dB).`],
            changes: T`The notes’ compensator example: the gains and the compensator are theirs (they print the zero as $-2.553$); the margins, which they show on a Bode plot as “large”, are worked out.`,
            verify: () => { const K = acker(T15.A, T15.b, [1, 8, 32]), L = ackerL(T15.A, T15.c, [1, 20, 100]), Ac = madd(madd(T15.A, mm(col(T15.b), row(K)), -1), mm(col(L), row(T15.c)), -1);
                const z = bis(s => tfAt(Ac, L, K, cx(s)).re, -3, -2), Gc = s => tfAt(Ac, L, K, s), Lj = w => cm(Gc(cx(0, w)), tfAt(T15.A, T15.b, T15.c, cx(0, w)));
                const wc = crossovers(T15.gc.num, T15.lden)[0], w180 = bis(w => Lj(w).im, 10, 20);
                return [K[0], K[1], L[0], L[1], z, 180 + wrapNeg(cphase(Lj(wc))), 1 / cabs(Lj(w180))]; }}),
    ]);

    /* ---------------- Topic 16: what the closed-loop poles promise ---------------- */
    const T16 = {p: cx(-4, 4)}; T16.wn = cabs(T16.p); T16.z = -T16.p.re / T16.wn; T16.tr = (1 + 1.1 * T16.z + 1.4 * T16.z ** 2) / T16.wn; T16.ts = 3 / (T16.z * T16.wn);
    T16.tp = Math.PI / T16.p.im; T16.Mp = Math.exp(-T16.z * T16.wn * T16.tp);
    chapter('mit1630', {slug: 'top16', title: 'Topic 16: Reference Inputs for Output Feedback', short: 'Topic 16', word: 'example', url: url('lec16'), topic: 'control', level: 2, from: FROM2, minutes: '10–15 min',
        prereq: T`Poles $-\zeta\omega_n \pm j\omega_n\sqrt{1 - \zeta^2}$. Rules of thumb: 10–90% rise time $t_r \approx (1 + 1.1\zeta + 1.4\zeta^2)/\omega_n$, 5% settling time $t_s \approx 3/(\zeta\omega_n)$, peak time $t_p = \pi/(\omega_n\sqrt{1 - \zeta^2})$, overshoot $M_p = e^{-\zeta\omega_nt_p}$.`,
        idea: 'Before simulating, read the expected step response off the dominant poles. With the reference brought in properly, the output-feedback design of Topic 15 meets these numbers.'}, [
        Q('1', {title: 'Reading a step response off the poles', text: T`The dominant closed-loop poles of Topic 15’s design are at $-4 \pm 4j$. Find (a) $\omega_n$ and (b) $\zeta$, and from the rules of thumb (c) the 10–90% rise time and (d) the 5% settling time. Find exactly (e) the time of the peak and (f) the overshoot, as a fraction.`,
            parts: [bnum('(a) $\\omega_n$', T16.wn, 'rad/s'), bnum('(b) $\\zeta$', T16.z), bnum('(c) Rise time', T16.tr, 's'), bnum('(d) Settling time', T16.ts, 's'), bnum('(e) Peak time', T16.tp, 's'), bnum('(f) Overshoot', T16.Mp)],
            printed: [null, 0.707, 0.44, 0.75, 0.79, null],
            hints: [T`$\omega_n$ is the poles’ distance from the origin and $\zeta$ the cosine of their angle from the negative real axis.`, T`$\zeta\omega_n = 4$ and $\omega_n\sqrt{1 - \zeta^2} = 4$.`, T`$t_p = \pi/4$, and $\zeta\omega_nt_p = \pi$.`],
            steps: [T`(a) $\omega_n = \sqrt{4^2 + 4^2} = ${g(T16.wn)}$ rad/s; (b) $\zeta = 4/${g(T16.wn)} = ${g(T16.z)}$.`, T`(c) $t_r \approx (1 + 1.1 \times ${g(T16.z, 3)} + 1.4 \times ${g(T16.z ** 2, 3)})/${g(T16.wn)} = ${g(T16.tr)}$ s; (d) $t_s \approx 3/4 = ${g(T16.ts)}$ s.`,
                T`(e) $t_p = \pi/4 = ${g(T16.tp)}$ s; (f) $M_p = e^{-\pi} = ${g(T16.Mp)}$, about 4%. (A simulated step of $32/(s^2 + 8s + 32)$ has a 10–90% rise of 0.38 s and settles within 5% by 0.52 s: the first two rules are rough.)`],
            changes: T`The notes list these four expectations for the design (rounding $\omega_n$ to “about 5.5” and the overshoot to 0.04); they are asked as values, with the exact $\omega_n$ and overshoot.`,
            verify: () => { const a1 = 8, a0 = 32, wn = Math.sqrt(a0), z = a1 / (2 * wn); let best = 0, tb = 0; // y'' + 8y' + 32y = 32 from rest
                simulate((t, [y, v]) => [v, a0 - a1 * v - a0 * y], [0, 0], 1e-4, 2, (t, [y]) => { if (y > best) { best = y; tb = t; } });
                return [wn, z, (1 + 1.1 * z + 1.4 * z * z) / wn, 3 / (z * wn), tb, best - 1]; }}),
    ]);

    /* ---------------- Topic 21: describing functions of a relay, a saturation and a relay with hysteresis ---------------- */
    const T21 = {K: 1.5, T1: 3, T2: 2, T: 1}; T21.D = T21.T / 3;
    const G21 = w => cd(cx(T21.K), cm(cm(cx(0, w), cx(1, T21.T1 * w)), cx(1, T21.T2 * w)));
    T21.w0 = 1 / Math.sqrt(T21.T1 * T21.T2); T21.G0 = T21.K * T21.T1 * T21.T2 / (T21.T1 + T21.T2); // G(jω0) = −G0
    T21.Ar = 4 * T21.T * T21.G0 / Math.PI;
    const Nsat21 = A => { const r = T21.T / A; return 2 / Math.PI * (Math.asin(r) + r * Math.sqrt(1 - r * r)); };
    T21.As = bis(A => Nsat21(A) - 1 / T21.G0, 1.0001, 100);
    T21.wh = bis(w => G21(w).im + Math.PI * T21.D / (4 * T21.T), 0.05, T21.w0 - 1e-9); // Im(−1/N) = −πΔ/(4T) for every A
    T21.Gh = G21(T21.wh); T21.Ah = bis(A => A * Math.PI / (4 * T21.T) * Math.sqrt(1 - (T21.D / A) ** 2) + T21.Gh.re, T21.D * 1.0001, 100);
    /* The describing function by numerical Fourier integration over one period, N = (a1 + j b1)/A. A cell in which the
       hysteresis relay switches is split at the crossing, so N varies smoothly with A. */
    const dfNum = (y, A, n = 4000) => { const h = 2 * Math.PI / n; let a = 0, b = 0; for (let i = 0; i < n; i++) { const p = (i + 0.5) * h, v = y(p, A); a += v * Math.sin(p); b += v * Math.cos(p); } return cx(2 * a / (n * A), 2 * b / (n * A)); };
    const dfHyst = (A, D, T, n = 20000) => { const h = 2 * Math.PI / n; let out = -T, a = 0, b = 0;
        for (let i = 0; i < n; i++) { const e0 = A * Math.sin(i * h), e1 = A * Math.sin((i + 1) * h), thr = out < 0 ? D : -D; let v = out;
            if (out < 0 ? e1 >= D : e1 <= -D) { const f = (thr - e0) / (e1 - e0); v = f * out - (1 - f) * out; out = -out; }
            a += v * Math.sin((i + 0.5) * h); b += v * Math.cos((i + 0.5) * h); }
        return cx(2 * a / (n * A), 2 * b / (n * A)); };
    chapter('mit1630', {slug: 'top21', title: 'Topic 21: Describing Functions', short: 'Topic 21', word: 'example', url: url('lec21'), topic: 'control', level: 4, from: FROM2, minutes: '25–35 min',
        prereq: T`A nonlinearity driven by $A\sin\omega t$ is replaced by its describing function $N(A)$, the complex gain of the output’s fundamental. A unity loop $N(A)G(s)$ is predicted to hold a limit cycle where $1 + N(A)G(j\omega) = 0$, that is where the Nyquist plot of $G$ meets the curve $-1/N(A)$.`,
        idea: 'A loop that a linear gain would leave stable can still oscillate once a relay or saturation sits in it. The describing function predicts the oscillation’s frequency and size; hysteresis adds a phase lag, which shifts the crossing to a lower frequency and a larger amplitude.'}, [
        Q('1', {title: 'Three nonlinearities, one plant', text: T`A unity loop has the plant $G(s) = \dfrac{K}{s(T_1s + 1)(T_2s + 1)}$ with $K = 1.5$, $T_1 = 3$ s and $T_2 = 2$ s, behind a nonlinearity whose output level is $T = 1$. (a) At what frequency does the Nyquist plot of $G$ cross the negative real axis? Predict the limit cycle’s amplitude $A$ (b) with an ideal relay, $N = 4T/(\pi A)$, and (c) with a unit-slope saturation, $N(A) = \dfrac{2}{\pi}\left[\arcsin\dfrac{T}{A} + \dfrac{T}{A}\sqrt{1 - \left(\dfrac{T}{A}\right)^2}\,\right]$. With a relay with hysteresis $\Delta = T/3$, $N(A) = \dfrac{4T}{\pi A}\left[\sqrt{1 - \left(\dfrac{\Delta}{A}\right)^2} - j\dfrac{\Delta}{A}\right]$; find the limit cycle’s (d) frequency and (e) amplitude.`,
            parts: [bnum('(a) Real-axis crossing', T21.w0, 'rad/s'), bnum('(b) $A$, relay', T21.Ar), bnum('(c) $A$, saturation', T21.As), bnum('(d) Frequency, hysteresis', T21.wh, 'rad/s'), bnum('(e) $A$, hysteresis', T21.Ah)],
            printed: [null, 2.2918, 2.2111, null, null],
            hints: [T`The denominator at $s = j\omega$ is $-\omega^2(T_1 + T_2) + j\omega(1 - \omega^2T_1T_2)$; it is real when $\omega^2 = 1/(T_1T_2)$, and there $G = -KT_1T_2/(T_1 + T_2)$.`, T`For the relay $-1/N = -\pi A/(4T)$ runs along the negative real axis; for the saturation solve $N(A) = 1/|G|$ at that crossing.`, T`For the hysteresis, $-\dfrac{1}{N} = -\dfrac{\pi A}{4T}\sqrt{1 - \left(\dfrac{\Delta}{A}\right)^2} - j\dfrac{\pi\Delta}{4T}$: its imaginary part is the same for every $A$. Find where $\operatorname{Im}G(j\omega) = -\pi\Delta/(4T)$, then match real parts.`],
            steps: [T`(a) $\omega = 1/\sqrt{6} = ${g(T21.w0)}$ rad/s, where $G = -1.5 \times 6/5 = -${g(T21.G0)}$.`, T`(b) $\pi A/(4T) = ${g(T21.G0)}$: $A = ${g(T21.Ar)}$. (c) $N(A) = 1/${g(T21.G0)} = ${g(1 / T21.G0)}$; the saturation’s $N$ falls more slowly than the relay’s, so solving gives a smaller $A = ${g(T21.As)}$.`,
                T`(d) $\operatorname{Im}G(j\omega) = -\pi/12 = ${g(-Math.PI / 12)}$ at $\omega = ${g(T21.wh)}$ rad/s, below the relay’s $${g(T21.w0)}$ rad/s: the hysteresis lags. (e) There $\operatorname{Re}G = ${g(T21.Gh.re)}$, so $\dfrac{\pi A}{4}\sqrt{1 - \dfrac{1}{9A^2}} = ${g(-T21.Gh.re)}$ and $A = ${g(T21.Ah)}$.`],
            changes: T`The notes’ example of all three nonlinearities with $K = 1.5$, asked as values. For the hysteresis the notes print $A = 2.921$, read at the nearest of their plotted frequencies; solving exactly gives $${g(T21.Ah)}$.`,
            verify: () => { const {T, D} = T21, wx = bis(w => G21(w).im, 0.1, 2), Gx = cabs(G21(wx));
                const relay = (p, A) => A * Math.sin(p) >= 0 ? T : -T, sat = (p, A) => Math.max(-T, Math.min(T, A * Math.sin(p)));
                const Ar = bis(A => dfNum(relay, A).re * Gx - 1, 0.5, 20, 50), As = bis(A => dfNum(sat, A).re * Gx - 1, 1.0001, 20, 50);
                let w = 0.36, A = 2.9; const R = (N, w) => ca(cx(1), cm(N, G21(w))); // Newton on 1 + N(A)G(jω) = 0
                for (let i = 0; i < 8; i++) { const dw = 1e-6, dA = 1e-5, N0 = dfHyst(A, D, T), r = R(N0, w), rw = R(N0, w + dw), rA = R(dfHyst(A + dA, D, T), w);
                    const [x, y] = rsolve([[(rw.re - r.re) / dw, (rA.re - r.re) / dA], [(rw.im - r.im) / dw, (rA.im - r.im) / dA]], [-r.re, -r.im]); w += x; A += y; }
                return [wx, Ar, As, w, A]; }}),
    ]);

    /* ---------------- Topic 22: a Lyapunov function on a region ---------------- */
    const f22 = x => 2 / (1 + x) - x, T22 = {eq: quad(1, 1, -2).map(r => r.re), z: 0.5}; // 2 = x(1 + x)
    T22.s1 = -2 / 4 - 1; T22.s2 = -2 / 1 - 1; T22.Vd = T22.z * (2 / (2 + T22.z) - T22.z - 1);
    chapter('mit1630', {slug: 'top22', title: 'Topic 22: Lyapunov Stability', short: 'Topic 22', word: 'example', url: url('lec22'), topic: 'control', level: 2, from: FROM2, minutes: '10–20 min',
        prereq: T`Lyapunov’s direct method: if $V$ is positive definite about an equilibrium and $\dot V = \nabla V\cdot f$ is negative definite on a region around it, the equilibrium is locally asymptotically stable.`,
        idea: 'A Lyapunov function need only work on a region around the equilibrium. Here the region has to stop short of the point where the model itself breaks down.'}, [
        Q('1', {title: 'Two equilibria and a pole', text: T`The system is $\dot x = \dfrac{2}{1 + x} - x$. Find its equilibria, (a) the larger and (b) the smaller. (c) What is the slope $\partial\dot x/\partial x$ at the larger one? With $z = x - 1$ and $V = \tfrac12z^2$, (d) what is $\dot V$ at $z = 0.5$? The proof that $\dot V < 0$ needs $2 + z > 0$: (e) at what $x$ does the model itself break down? (f) What is the slope at the smaller equilibrium?`,
            parts: [bnum('(a) Larger equilibrium', T22.eq[0]), bnum('(b) Smaller equilibrium', T22.eq[1]), bnum('(c) Slope at the larger', T22.s1), bnum(T`(d) $\dot V$ at $z = 0.5$`, T22.Vd), bnum('(e) Breakdown point', -1), bnum('(f) Slope at the smaller', T22.s2)],
            printed: [1, -2, null, null, null, null],
            hints: [T`Set $\dfrac{2}{1 + x} = x$: $x^2 + x - 2 = 0$.`, T`$\dfrac{d}{dx}\left(\dfrac{2}{1 + x} - x\right) = -\dfrac{2}{(1 + x)^2} - 1$.`, T`$\dot z = \dfrac{2}{2 + z} - z - 1$ and $\dot V = z\dot z$.`],
            steps: [T`(a), (b) $(x - 1)(x + 2) = 0$: $x = 1$ and $x = -2$.`, T`(c) $-2/4 - 1 = ${g(T22.s1)}$: the linearization already shows $x = 1$ is stable. (d) $\dot V = 0.5\left(\dfrac{2}{2.5} - 1.5\right) = ${g(T22.Vd)}$.`,
                T`In general $\dot V(2 + z) = -z^2(z + 3)$, negative for $z \ne 0$ when $-2 < z$ (and $z > -3$). (e) $2 + z = 0$ is $x = -1$, the pole of $2/(1 + x)$: no trajectory crosses it, and no Lyapunov argument about $x = 1$ can reach past it. (f) $-2/1 - 1 = ${g(T22.s2)}$: the other equilibrium is stable too, on its own side of the pole.`],
            changes: T`The notes’ fourth example, with $\dot V$ at one point, the edge of the region and the other equilibrium’s slope asked as values.`,
            verify: () => { const d = x => (f22(x + 1e-6) - f22(x - 1e-6)) / 2e-6, a = bis(f22, 0, 5), b = bis(f22, -10, -1.5);
                return [a, b, d(a), T22.z * f22(1 + T22.z), bis(f22, -1.9, 0.9), d(b)]; }}),
    ]);

    /* ---------------- Topic 24: the sensitivity weight, checked by bisection on γ ---------------- */
    const T24 = {den: pmul([10, 1], pmul([0.05, 1], [0.05, 1])), num: [150]};
    T24.Sn = T24.den; T24.Sd = padd(T24.den, T24.num); T24.Wn = pmul([0.2, 5], T24.Sn); T24.Wd = pmul([1, 0.05], T24.Sd);
    /* The frequencies where |N(jω)/D(jω)| = γ: positive real roots of |N|² − γ²|D|². The peak is the largest γ with any. */
    const level24 = (N, D, gam) => proots(padd(magPoly(N), psc(-gam * gam, magPoly(D)))).filter(r => Math.abs(r.im) < 1e-6 * Math.max(1, cabs(r)) && r.re > 0).map(r => r.re);
    const peak24 = (N, D) => { const gam = bis(gm => level24(N, D, gm).length ? 1 : -1, 0.3, 10, 60), w = level24(N, D, gam * (1 - 1e-7)); return {gam, w: w.reduce((s, x) => s + x, 0) / w.length}; };
    T24.wc = crossovers(T24.num, T24.den)[0]; T24.pm = 180 + cphase(Lw(T24.num, T24.den, T24.wc));
    T24.S = peak24(T24.Sn, T24.Sd); T24.W = peak24(T24.Wn, T24.Wd);
    chapter('mit1630', {slug: 'top24', title: 'Topic 24: Bounded Gain and Robust Stability', short: 'Topic 24', word: 'example', url: url('lec24'), topic: 'control', level: 4, from: FROM2, minutes: '25–35 min',
        prereq: T`A performance spec on the sensitivity $S = 1/(1 + G_cG)$ is written $|W_s(j\omega)S(j\omega)| < 1$ for all $\omega$. The bounded-gain theorem tests $\max_\omega|H(j\omega)| < \gamma$ without plotting: for a SISO $H = N/D$ that is the same as asking whether $|N(j\omega)|^2 - \gamma^2|D(j\omega)|^2$ has a real root $\omega$.`,
        idea: 'A loop with a decent-looking crossover can still miss a sensitivity spec near crossover, where |S| peaks. Bisection on γ finds the worst case exactly instead of reading it off a plot.'}, [
        Q('1', {title: 'Does the loop meet the weight?', text: T`With $G_c = 1$ the loop is $G(s) = \dfrac{150}{(10s + 1)(0.05s + 1)^2}$. The spec is $|W_sS| < 1$ for all $\omega$, with $W_s(s) = \dfrac{s/M + \omega_B}{s + \omega_BA}$, $M = 5$, $\omega_B = 5$ rad/s and $A = 0.01$. Find (a) the crossover frequency and (b) the phase margin. (c) What is the peak of $|S(j\omega)|$, and (d) at what frequency? (e) Find $\max_\omega|W_s(j\omega)S(j\omega)|$ by bisection on $\gamma$, and (f) say how the loop does against the spec.`,
            parts: [bnum('(a) Crossover', T24.wc, 'rad/s'), ang('(b) Phase margin', T24.pm), bnum('(c) Peak $|S|$', T24.S.gam), bnum('(d) Frequency of the peak', T24.S.w, 'rad/s'), bnum('(e) Peak $|W_sS|$', T24.W.gam), bchoice('(f) Against the spec, the loop', ['meets it with room to spare', 'just fails', 'fails by a factor of two or more'], 'just fails')],
            printed: [null, null, null, null, 1.02, null],
            hints: [T`$|G(j\omega)| = 1$: $150 = \sqrt{1 + 100\omega^2}\,(1 + 0.0025\omega^2)$. Try near $\omega = 11$.`, T`$S = \dfrac{D}{D + 150}$ with $D = (10s + 1)(0.05s + 1)^2$, and $W_sS = \dfrac{(0.2s + 5)D}{(s + 0.05)(D + 150)}$.`, T`For a trial $\gamma$, $|W_sS| = \gamma$ has a real solution exactly when $|N(j\omega)|^2 - \gamma^2|D(j\omega)|^2$ (a polynomial in $\omega^2$) has a positive root — the scalar form of the Hamiltonian having an imaginary eigenvalue. Halve the bracket on $\gamma$ until the roots just vanish.`],
            steps: [T`(a) $\omega_c = ${g(T24.wc)}$ rad/s. (b) The phase there is $-90^\circ - \tan^{-1}(10\omega_c) - 2\tan^{-1}(0.05\omega_c) = ${g(T24.pm - 180)}^\circ$: PM $= ${g(T24.pm)}^\circ$.`,
                T`(c) The bisection on $|S| = \gamma$ ends at $\gamma = ${g(T24.S.gam)}$, (d) where the two roots meet at $\omega = ${g(T24.S.w)}$ rad/s, just above crossover — a ${g(T24.pm, 2)}° margin gives a sharp peak.`,
                T`(e) The same bisection on $|W_sS|$ ends at $\gamma = ${g(T24.W.gam)}$ (at $\omega \approx ${g(T24.W.w, 3)}$ rad/s), where $|W_s|$ has fallen to about $0.4$. (f) Just over 1: the loop just fails the spec, as the notes’ $\gamma = 1.02$ says.`],
            changes: T`The notes’ example, whose plot and bisection give $\gamma = 1.02$; the margins and the sensitivity peak behind it are added as values.`,
            verify: () => { const Gj = w => cd(cx(150), cm(cx(1, 10 * w), cm(cx(1, 0.05 * w), cx(1, 0.05 * w)))), S = w => 1 / cabs(ca(cx(1), Gj(w)));
                const WS = w => cabs(cd(cx(5, 0.2 * w), cx(0.05, w))) * S(w), wc = bis(w => cabs(Gj(w)) - 1, 1, 50);
                const top = f => { let bi = 0, bv = 0; for (let i = 0; i <= 4000; i++) { const w = 10 ** (-2 + 5 * i / 4000), v = f(w); if (v > bv) { bv = v; bi = w; } } const w = gmax(f, bi / 1.01, bi * 1.01); return [f(w), w]; };
                const [sp, sw] = top(S), [wp] = top(WS);
                return [wc, 180 + cphase(Gj(wc)), sp, sw, wp, wp > 1 && wp < 1.1 ? 'just fails' : wp <= 1 ? 'meets it with room to spare' : 'fails by a factor of two or more']; }}),
    ]);

    /* ---------------- Recitation 12: pointing a space telescope ---------------- */
    const vcross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], vdot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
    const R12 = {J: [2, 3, 4], k: 1.5, w: [0.1, -0.2, 0.3], d: [0, 0, 1], d0: [0.6, 0, 0.8]};
    R12.V = 0.5 * vdot(R12.w, R12.w.map((x, i) => R12.J[i] * x)) + 0.5 * vdot(R12.d.map((x, i) => x - R12.d0[i]), R12.d.map((x, i) => x - R12.d0[i]));
    R12.Vd = -R12.k * vdot(R12.w, R12.w);
    const f12 = (t, s) => { const w = s.slice(0, 3), d0 = s.slice(3), {J, k, d} = R12, Jw = w.map((x, i) => J[i] * x), gx = vcross(w, Jw), dd = vcross(d, d0);
        return [...w.map((x, i) => (-gx[i] - k * x + dd[i]) / J[i]), ...vcross(w, d0).map(x => -x)]; };
    const V12 = s => 0.5 * vdot(s.slice(0, 3), s.slice(0, 3).map((x, i) => R12.J[i] * x)) + 0.5 * R12.d.reduce((q, x, i) => q + (x - s[3 + i]) ** 2, 0);
    chapter('mit1630', {slug: 'rec12', title: 'Recitation 12', word: 'example', url: url('rec12'), topic: 'control', level: 3, from: FROM2, minutes: '20–30 min',
        prereq: T`If $V \ge 0$, $V = 0$ only at the equilibrium and $\dot V \le 0$ along trajectories, the equilibrium is stable in the sense of Lyapunov. LaSalle’s invariance principle: trajectories approach the largest invariant set inside $\{\dot V = 0\}$; if that set is the equilibrium alone, it is asymptotically stable.`,
        idea: 'A rate-damping term and a pointing-error torque steer a spacecraft to a star. The energy-like V only proves stability, because it stops falling whenever the craft is momentarily still; LaSalle shows it cannot stay still anywhere but on target.'}, [
        Q('1', {title: 'Lyapunov, then LaSalle', text: T`A space telescope with inertia $J$ and angular velocity $\vec\omega$ (body axes) obeys $J\dot{\vec\omega} + \vec\omega \times J\vec\omega = \vec\tau$; its line of sight is $\vec d$, and the star’s direction $\vec d_0$ moves in body axes as $\dot{\vec d}_0 = -\vec\omega \times \vec d_0$. The control law is $\vec\tau = -k\vec\omega + \vec d \times \vec d_0$. (a) How many equilibria does the closed loop have? Take $V = \tfrac12\vec\omega\cdot J\vec\omega + \tfrac12|\vec d - \vec d_0|^2$ with $J = \operatorname{diag}(2, 3, 4)$ kg·m², $k = 1.5$ N·m·s, $\vec d = (0, 0, 1)$, and the state $\vec\omega = (0.1, -0.2, 0.3)$ rad/s, $\vec d_0 = (0.6, 0, 0.8)$. Find (b) $V$ and (c) $\dot V$ there. (d) What does Lyapunov’s theorem with this $V$ prove about $\vec d_0 = \vec d$, $\vec\omega = 0$? (e) What does LaSalle’s theorem add?`,
            parts: [bnum('(a) Equilibria', 2), bnum('(b) $V$', R12.V), bnum(T`(c) $\dot V$`, R12.Vd), bchoice('(d) Lyapunov’s theorem proves the target is', ['asymptotically stable', 'stable in the sense of Lyapunov', 'nothing at all'], 'stable in the sense of Lyapunov'), bchoice('(e) With LaSalle, the target is', ['asymptotically stable', 'stable in the sense of Lyapunov', 'unstable'], 'asymptotically stable')],
            printed: [2, null, null, null, null],
            hints: [T`At an equilibrium $\vec\omega \times \vec d_0 = 0$, so $\vec\omega = c\vec d_0$; the component of $J\dot{\vec\omega}$ along $\vec d_0$ is then $-ck$, which forces $c = 0$. What is left needs $\vec d \times \vec d_0 = 0$.`, T`$\dot V = \vec\omega\cdot J\dot{\vec\omega} - (\vec d - \vec d_0)\cdot\dot{\vec d}_0$. Use $u\cdot(v \times w) = w\cdot(u \times v)$, and $\vec\omega\cdot(\vec\omega \times J\vec\omega) = 0$.`, T`$\dot V = 0$ whenever $\vec\omega = 0$, whatever the attitude. Can the craft stay at rest pointing anywhere but at the star (or away from it)?`],
            steps: [T`(a) $\vec d_0 = \pm\vec d$ with $\vec\omega = 0$: pointing at the star, or exactly away from it — two equilibria.`, T`(b) $\tfrac12(2(0.01) + 3(0.04) + 4(0.09)) + \tfrac12(0.36 + 0.04) = 0.25 + 0.2 = ${g(R12.V)}$.`,
                T`(c) The terms cancel to $\dot V = -k|\vec\omega|^2 = -1.5 \times 0.14 = ${g(R12.Vd)}$. (d) $\dot V$ is only negative semidefinite, so Lyapunov’s theorem gives stability in the sense of Lyapunov.`,
                T`(e) On $\{\vec\omega = 0\}$ with $\vec d_0 \ne \pm\vec d$, $J\dot{\vec\omega} = \vec d \times \vec d_0 \ne 0$, so the craft cannot stay there; near the target the largest invariant set is the target itself, which is therefore asymptotically stable.`],
            changes: T`The recitation’s argument is symbolic; the numbers for $J$, $k$ and the state are added here so that $V$ and $\dot V$ can be asked as values.`,
            verify: () => { let n = 0; for (let i = 0; i <= 1000; i++) { const th = Math.PI * i / 1000, d0 = [Math.sin(th) * Math.cos(0.7), Math.sin(th) * Math.sin(0.7), Math.cos(th)]; if (Math.hypot(...vcross(R12.d, d0)) < 1e-12) n++; }
                const s0 = [...R12.w, ...R12.d0], h = 1e-4, Vd = s => (V12(rk4(f12, 0, s, h)) - V12(rk4(f12, 0, s, -h))) / (2 * h), still = [0, 0, 0, ...R12.d0];
                const end = simulate(f12, s0, 0.01, 60), off = Math.hypot(...end.slice(0, 3)) + Math.hypot(...end.slice(3).map((x, i) => x - R12.d[i]));
                return [n, V12(s0), Vd(s0), Math.abs(Vd(still)) < 1e-7 && V12(still) > 0 ? 'stable in the sense of Lyapunov' : '?', off < 1e-3 ? 'asymptotically stable' : '?']; }}),
    ]);

    /* ---------------- Homework 7: Lyapunov functions for nonlinear systems ---------------- */
    const f7a = (t, [x, y]) => [-(x ** 3) - y * y, x * y - y ** 3], f7b = (t, [x, y]) => [y, -(x ** 3)];
    const f7c = eps => (t, [a, b]) => { const r2 = a * a + b * b, k = eps * r2 * Math.sin(r2); return [-b + k * a, a + k * b]; };
    const H7 = {Vd4: -2 * (0.5 ** 4 + 0.5 ** 4), ymax: Math.sqrt(2 * 0.25), Vd5: 2 * -0.5 * 0.5 ** 2 * Math.sin(0.5), r: Math.sqrt(Math.PI)};
    const dV = (f, V, s, h = 1e-4) => (V(rk4(f, 0, s, h)) - V(rk4(f, 0, s, -h))) / (2 * h);
    const linSays = f => eig(jac(f, [0, 0])).some(r => Math.abs(r.re) < 1e-6) ? 'decides nothing' : '?';
    const trend7 = (f, V, s0, tEnd) => { let last = V(s0), mono = true; const end = simulate(f, s0, 1e-2, tEnd, (t, s) => { const v = V(s); if (v > last + 1e-12) mono = false; last = v; }); return {mono, ratio: V(end) / V(s0)}; };
    chapter('mit1630', {slug: 'hw7', title: 'Homework 7', word: 'problem', url: url('assn07'), topic: 'control', level: 3, from: FROM2, minutes: '20–30 min',
        prereq: T`Lyapunov’s indirect method decides stability from the linearization only when no eigenvalue lies on the imaginary axis. Otherwise use the direct method: a positive definite $V$ with $\dot V \le 0$ proves stability, $\dot V < 0$ (away from the origin) asymptotic stability, and $\dot V > 0$ instability.`,
        idea: 'When the linearization has eigenvalues on the imaginary axis, the nonlinear terms decide. A well-chosen V settles it: strictly decreasing, conserved, or growing.'}, [
        Q('4', {title: 'Two systems the linearization cannot settle', text: T`System 1 is $\dot x = -x^3 - y^2$, $\dot y = xy - y^3$. With $V = x^2 + y^2$: (a) what is $\dot V$ at $(x, y) = (0.5, 0.5)$? (b) What does the linearization at the origin decide? (c) What is the origin? System 2 is $\dot x = y$, $\dot y = -x^3$. (d) With $V = x^4/4 + y^2/2$, what is the origin? (e) Started from $(1, 0)$, what is the largest $|y|$ the trajectory reaches?`,
            parts: [bnum(T`(a) $\dot V$ at $(0.5, 0.5)$`, H7.Vd4), bchoice('(b) The linearization', ['proves stability', 'proves instability', 'decides nothing'], 'decides nothing'), bchoice('(c) System 1’s origin is', ['asymptotically stable', 'stable but not asymptotically', 'unstable'], 'asymptotically stable'), bchoice('(d) System 2’s origin is', ['asymptotically stable', 'stable but not asymptotically', 'unstable'], 'stable but not asymptotically'), bnum('(e) Largest $|y|$', H7.ymax)],
            hints: [T`$\dot V = 2x\dot x + 2y\dot y$; the $xy^2$ terms cancel.`, T`At the origin every first-order term vanishes: the Jacobian is the zero matrix.`, T`For system 2, $\dot V = x^3y + y(-x^3)$. A conserved $V$ means the trajectory stays on the curve $V = V(1, 0)$.`],
            steps: [T`(a) $\dot V = -2(x^4 + y^4) = ${g(H7.Vd4)}$. (b) The Jacobian at the origin is zero, so both eigenvalues are 0: the linearization decides nothing. (c) $\dot V < 0$ everywhere except the origin, so the origin is asymptotically stable (globally, since $V$ grows without bound).`,
                T`(d) $\dot V = 0$: $V$ is conserved, so trajectories circle on closed curves — stable, but not asymptotically. (e) $V = 1/4$ on the orbit; $|y|$ is largest where $x = 0$: $y^2/2 = 1/4$, $|y| = ${g(H7.ymax)}$.`],
            changes: T`The homework asks for proofs; the Lyapunov functions are given here, and $\dot V$ at a point, the verdicts and the size of system 2’s orbit are asked instead.`,
            verify: () => { const V1 = ([x, y]) => x * x + y * y, V2 = ([x, y]) => x ** 4 / 4 + y * y / 2, k1 = trend7(f7a, V1, [0.5, 0.5], 200);
                let vmin = Infinity, vmax = -Infinity, ym = 0; simulate(f7b, [1, 0], 1e-3, 20, (t, s) => { const v = V2(s); vmin = Math.min(vmin, v); vmax = Math.max(vmax, v); ym = Math.max(ym, Math.abs(s[1])); });
                return [dV(f7a, V1, [0.5, 0.5]), linSays(f7a), k1.mono && k1.ratio < 0.05 ? 'asymptotically stable' : '?', vmax - vmin < 1e-8 && vmin > 0.2 ? 'stable but not asymptotically' : '?', ym]; }}),
        Q('5', {title: 'A spiral that ε decides', level: 4, minutes: '25–35 min', text: T`$\dot x_1 = -x_2 + \varepsilon x_1(x_1^2 + x_2^2)\sin(x_1^2 + x_2^2)$, $\dot x_2 = x_1 + \varepsilon x_2(x_1^2 + x_2^2)\sin(x_1^2 + x_2^2)$, for $\varepsilon \in [-1, 1]$. (a) What does linearization at the origin decide? Take $V = x_1^2 + x_2^2$. (b) With $\varepsilon = -0.5$, what is $\dot V$ at $(0.5, 0.5)$? What is the origin (c) for $\varepsilon < 0$ and (d) for $\varepsilon > 0$? (e) Apart from the origin, what is the radius of the smallest circle on which $\dot V = 0$?`,
            parts: [bchoice('(a) The linearization', ['proves stability', 'proves instability', 'decides nothing'], 'decides nothing'), bnum(T`(b) $\dot V$ at $(0.5, 0.5)$`, H7.Vd5), bchoice(T`(c) For $\varepsilon < 0$ the origin is`, ['asymptotically stable', 'stable but not asymptotically', 'unstable'], 'asymptotically stable'), bchoice(T`(d) For $\varepsilon > 0$ the origin is`, ['asymptotically stable', 'stable but not asymptotically', 'unstable'], 'unstable'), bnum('(e) Radius', H7.r)],
            hints: [T`The linearization is $\dot x_1 = -x_2$, $\dot x_2 = x_1$: eigenvalues $\pm j$.`, T`With $r^2 = x_1^2 + x_2^2$, the rotation terms cancel in $\dot V$: $\dot V = 2\varepsilon r^4\sin r^2$.`, T`$\sin r^2 > 0$ for $0 < r^2 < \pi$. Where it vanishes, $V$ stays constant: that circle is a trajectory.`],
            steps: [T`(a) Eigenvalues $\pm j$ lie on the imaginary axis, so linearization decides nothing.`, T`(b) $r^2 = 0.5$: $\dot V = 2(-0.5)(0.25)\sin 0.5 = ${g(H7.Vd5)}$.`,
                T`(c) For $\varepsilon < 0$, $\dot V < 0$ in $0 < r^2 < \pi$: locally asymptotically stable. (d) For $\varepsilon > 0$, $\dot V > 0$ there: unstable (Chetaev). (e) $\dot V = 0$ again where $r^2 = \pi$: $r = \sqrt\pi = ${g(H7.r)}$, a circular orbit that bounds the region of attraction.`],
            changes: T`The challenge problem asks for a study and a Lyapunov function; $V = x_1^2 + x_2^2$ is given here, and $\dot V$ at a point, the verdicts and the radius of the limit circle are asked.`,
            verify: () => { const V = ([a, b]) => a * a + b * b, neg = trend7(f7c(-0.5), V, [1, 0], 100), pos = trend7(f7c(0.5), V, [0.3, 0], 100);
                const rate = r => { const [da, db] = f7c(1)(0, [r, 0]); return r * da; };
                return [linSays(f7c(0.5)), dV(f7c(-0.5), V, [0.5, 0.5]), neg.mono && neg.ratio < 0.2 ? 'asymptotically stable' : '?', pos.ratio > 10 ? 'unstable' : '?', bis(rate, 1.5, 2)]; }}),
    ]);

    /* ---------------- Recitation 13: a mass–spring–damper, three ways ---------------- */
    const R13 = {m: 2, c: 3, k: 50, F: 10, y: 0.05, yd: 0.4}; R13.xbar = R13.F / R13.k; R13.re = -R13.c / (2 * R13.m); R13.im = Math.sqrt(R13.k / R13.m - R13.re ** 2);
    R13.V = 0.5 * R13.m * R13.yd ** 2 + 0.5 * R13.k * R13.y ** 2; R13.Vd = -R13.c * R13.yd ** 2;
    const f13 = (t, [x, v]) => [v, (R13.F - R13.c * v - R13.k * x) / R13.m], f13c = (t, [x, v]) => [v, (-R13.c * v - R13.k * x ** 3) / R13.m];
    chapter('mit1630', {slug: 'rec13', title: 'Recitation 13', word: 'example', url: url('rec13'), topic: 'control', level: 2, from: FROM2, minutes: '10–20 min',
        prereq: T`Three ways to show stability: solve the motion, check the linearization’s eigenvalues (Lyapunov’s indirect method), or find a Lyapunov function — for a mechanical system, its energy.`,
        idea: 'For a linear spring all three methods agree. Make the spring cubic and the linearization loses its stiffness, so only the energy argument still works.'}, [
        Q('1', {title: 'Energy as a Lyapunov function', figs: ['msd'], text: T`The mass in the figure has $m = 2$ kg, damping $c = 3$ N·s/m and spring $k = 50$ N/m, and a constant force $F = 10$ N pushes it: $m\ddot x + c\dot x + kx = F$. (a) Where is the equilibrium $\bar x$? The roots of $ms^2 + cs + k$ have (b) real part and (c) positive imaginary part? With $y = x - \bar x$ and $V = \tfrac12m\dot y^2 + \tfrac12ky^2$, at $y = 0.05$ m, $\dot y = 0.4$ m/s find (d) $V$ and (e) $\dot V$. Replace the spring by a cubic one, $m\ddot x + c\dot x + kx^3 = 0$ (and $F = 0$): (f) what is the nonzero eigenvalue of its linearization at the origin, and (g) what does that linearization decide?`,
            parts: [bnum('(a) $\\bar x$', R13.xbar, 'm'), bnum('(b) Real part', R13.re, '1/s'), bnum('(c) Imaginary part', R13.im, 'rad/s'), bnum('(d) $V$', R13.V, 'J'), bnum(T`(e) $\dot V$`, R13.Vd, 'W'), bnum('(f) Nonzero eigenvalue', -R13.c / R13.m, '1/s'), bchoice('(g) The linearization', ['proves stability', 'proves instability', 'decides nothing'], 'decides nothing')],
            hints: [T`At rest $kx = F$.`, T`$s = \dfrac{-c \pm \sqrt{c^2 - 4mk}}{2m}$.`, T`$\dot V = \dot y(m\ddot y + ky) = -c\dot y^2$. For the cubic spring the linearization is $\begin{bmatrix}0 & 1\\ 0 & -c/m\end{bmatrix}$.`],
            steps: [T`(a) $\bar x = 10/50 = ${g(R13.xbar)}$ m. (b), (c) $s = (-3 \pm \sqrt{9 - 400})/4 = ${g(R13.re)} \pm ${g(R13.im)}j$: both in the left half-plane.`,
                T`(d) $V = \tfrac12(2)(0.16) + \tfrac12(50)(0.0025) = ${g(R13.V)}$ J. (e) $\dot V = -c\dot y^2 = -3(0.16) = ${g(R13.Vd)}$ W — the power the damper dissipates.`,
                T`(f) The cubic spring has no stiffness at the origin: eigenvalues $0$ and $-c/m = ${g(-R13.c / R13.m)}$. (g) A zero eigenvalue leaves the linearization undecided; $V = \tfrac12m\dot x^2 + \tfrac14kx^4$ with $\dot V = -c\dot x^2$ settles it.`],
            changes: T`The recitation works symbolically; the values of $m$, $c$, $k$, $F$ and the state are added here so that each method gives numbers.`,
            verify: () => { const end = simulate(f13, [0, 0], 1e-3, 40), J = jac(f13, [R13.xbar, 0]), ev = eig(J).find(r => r.im > 0);
                const V = ([x, v]) => 0.5 * R13.m * v * v + 0.5 * R13.k * (x - R13.xbar) ** 2, s = [R13.xbar + R13.y, R13.yd], ec = eig(jac(f13c, [0, 0])).map(r => r.re);
                return [end[0], ev.re, ev.im, V(s), dV(f13, V, s), ec.find(r => Math.abs(r) > 1e-6), ec.some(r => Math.abs(r) < 1e-6) ? 'decides nothing' : '?']; }}),
    ]);

    /* ---------------- Lab 1: the Quanser helicopter's linearized pitch and roll ---------------- */
    const L1 = {M: 3.57, m: 1.15, lb: 0.66, lphi: 0.004, lth: 0.014, Ixx: 0.036, Iyy: 0.93, Kt: 4.25e-3, rest: -25 / DEG, g: 9.81, Lp: 0.11};
    L1.kth = L1.M * L1.g * L1.lth * Math.cos(L1.rest); L1.wth = Math.sqrt(L1.kth / L1.Iyy); L1.z = Mq => Mq / (2 * Math.sqrt(L1.Iyy * L1.kth));
    L1.wph = Math.sqrt(L1.m * L1.g * L1.lphi / L1.Ixx); L1.dc = 540 / 6 * L1.Kt * L1.lb / L1.kth;
    chapter('mit1630', {slug: 'lab1', title: 'Lab 1', word: 'problem', url: url('lab01'), topic: 'control', level: 3, from: FROM2, minutes: '20–30 min',
        prereq: T`Linearize about an operating point: $\sin(\theta + \theta_r) \approx \sin\theta_r + \cos\theta_r\,\theta$, so a pendulum term becomes a spring of stiffness $Mgl\cos\theta_r$. A second-order $I\ddot\theta + c\dot\theta + k\theta$ has $\omega_n = \sqrt{k/I}$ and $\zeta = c/(2\sqrt{Ik})$.`,
        idea: 'The lab’s helicopter is lightly sprung and lightly damped, and its damping is uncertain by a factor of nine. The linear model shows how differently the worst and best cases ring — the reason the designs must be robust.'}, [
        Q('1', {title: 'The Quanser helicopter’s pitch and roll', figs: ['quanser'], text: T`The Quanser helicopter in the figure pitches by $I_{yy}\ddot\theta = \tau_\text{coll}l_\text{boom}\cos\phi - Mgl_\theta\sin(\theta + \theta_\text{rest}) - M_q\dot\theta$ and rolls by $I_{xx}\ddot\phi = \tau_\text{cyc}l_h - mgl_\phi\sin\phi - L_p\dot\phi$ (rotor momentum and travel neglected), with thrust $\tau_\text{coll} = K_\tau\omega_\text{coll}$ and motor $\dot\omega_\text{coll} + 6\omega_\text{coll} = 540V_\text{coll}$. The values: $M = 3.57$ kg, $m = 1.15$ kg, $l_\text{boom} = 0.66$ m, $l_\theta = 0.014$ m, $l_\phi = 0.004$ m, $I_{yy} = 0.93$ kg·m², $I_{xx} = 0.036$ kg·m², $K_\tau = 4.25 \times 10^{-3}$ N·s, $\theta_\text{rest} = -25^\circ$, $g = 9.81$ m/s². Linearize about hover ($\phi = \theta = 0$). Find (a) the pitch stiffness $Mgl_\theta\cos\theta_\text{rest}$ and (b) the pitch natural frequency. The pitch damping $M_q$ lies between 0.1 and 0.9 N·m·s: find $\zeta$ (c) at $M_q = 0.1$ and (d) at $M_q = 0.9$. (e) What is the roll natural frequency? (f) What is the DC gain from $V_\text{coll}$ to $\theta$?`,
            parts: [bnum('(a) Pitch stiffness', L1.kth, 'N·m/rad'), bnum('(b) Pitch $\\omega_n$', L1.wth, 'rad/s'), bnum(T`(c) $\zeta$, $M_q = 0.1$`, L1.z(0.1)), bnum(T`(d) $\zeta$, $M_q = 0.9$`, L1.z(0.9)), bnum('(e) Roll $\\omega_n$', L1.wph, 'rad/s'), bnum('(f) DC gain', L1.dc, 'rad/V')],
            hints: [T`Only $\cos\theta_\text{rest}\,\theta$ survives from the gravity term; the constant part is balanced by the hover thrust.`, T`$\omega_n = \sqrt{k_\theta/I_{yy}}$ and $\zeta = M_q/(2\sqrt{I_{yy}k_\theta})$; for roll the stiffness is $mgl_\phi$.`, T`At DC the motor gives $\omega_\text{coll} = 540/6 = 90$ rad/s per volt, and the pitch spring gives $\theta = K_\tau l_\text{boom}\omega_\text{coll}/k_\theta$.`],
            steps: [T`(a) $k_\theta = 3.57 \times 9.81 \times 0.014 \times \cos 25^\circ = ${g(L1.kth)}$ N·m/rad. (b) $\omega_n = \sqrt{${g(L1.kth)}/0.93} = ${g(L1.wth)}$ rad/s.`,
                T`$2\sqrt{I_{yy}k_\theta} = ${g(2 * Math.sqrt(L1.Iyy * L1.kth))}$: (c) $\zeta = ${g(L1.z(0.1))}$, a ringing pendulum, and (d) $\zeta = ${g(L1.z(0.9))}$, well damped — the controller must work for both.`,
                T`(e) $\omega_n = \sqrt{1.15 \times 9.81 \times 0.004/0.036} = ${g(L1.wph)}$ rad/s. (f) $90 \times 4.25 \times 10^{-3} \times 0.66/${g(L1.kth)} = ${g(L1.dc)}$ rad/V (about ${g(L1.dc * DEG, 3)}° per volt).`],
            changes: T`The pre-lab asks for symbolic transfer functions and a classical design; the linear model’s numbers are asked instead, with the rotor momentum neglected as the lab allows. The lab’s table gives the inertias in N·m and $K_\tau$ in N/s; they are kg·m² and N·s (thrust per unit rotor speed).`,
            verify: () => { const {M, m, lb, lth, lphi, Iyy, Ixx, Kt, rest, g: gg, Lp} = L1, w0 = M * gg * lth * Math.sin(rest) / (Kt * lb), V0 = 6 * w0 / 540; // trim at hover
                const pitch = (Mq, u = 0) => (t, [w, th, thd]) => [540 * (V0 + u) - 6 * w, thd, (Kt * w * lb - M * gg * lth * Math.sin(th + rest) - Mq * thd) / Iyy];
                const pair = A => eig(A).find(r => r.im > 1e-9), x0 = [w0, 0, 0], A1 = jac(pitch(0.1), x0), p1 = pair(A1), p9 = pair(jac(pitch(0.9), x0));
                const B = pitch(0.1, 1e-6)(0, x0).map((v, i) => (v - pitch(0.1, -1e-6)(0, x0)[i]) / 2e-6), xs = rsolve(A1, B.map(v => -v));
                const er = eig(jac((t, [ph, phd]) => [phd, (-m * gg * lphi * Math.sin(ph) - Lp * phd) / Ixx], [0, 0])); // real at this damping: ωn² is their product
                return [Iyy * cabs(p1) ** 2, cabs(p1), -p1.re / cabs(p1), -p9.re / cabs(p9), Math.sqrt(cabs(cm(er[0], er[1]))), xs[1]]; }}),
    ]);
}
