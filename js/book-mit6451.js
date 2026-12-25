/* MIT OpenCourseWare 6.451 Principles of Digital Communication II, Spring 2005 (G. David Forney; CC BY-NC-SA 4.0):
   problems from nine of the ten problem sets and five of the six exams (2002, 2003 and 2005), named by set or exam
   ("Problem set 5, problem 5.5"; "Final 2003, problem F.1"). The course posts a solution to every set but the last and
   to every exam, so the planned answers were checked against them; every answer is also worked out a second way in
   verify(): constellations by listing their points, codes by listing their codewords, trellis state spaces by ranks of
   projections and subcodes of the generator matrix, field arithmetic by multiplying polynomials, decoders by brute
   force over every codeword, error probabilities by integrating the Gaussian density, thresholds and fixed points of
   iterative decoding by solving the curve equations directly, and lattice kissing numbers by counting vectors.
   Corrected here, with the course's value named in the problem's changes note: problem 1.1 (with the exact 0.2119 dB,
   money doubles at 5% in 14.21 years; the course's 14.33 comes from table values rounded to 0.21 dB), problem 8.3 (the
   intrinsic table prints 0.37 for p(Y₇ = 1 | r₇); it is 0.27), and the 2003 midterm's problem M.1 (at a tenth of the
   power the coded rate is 3.14 times, 4.97 dB, below capacity, not "3.3 times (5.2 dB)"; and uncoded 2-PAM is 10.97 dB
   below capacity, where the course's 11.2 dB uses the low-SNR approximation to capacity). The course rounds the 2-PAM
   requirement at 10⁻⁵ to Eb/N0 ≈ 9 (9.6 dB); the problems use 9.09 (9.59 dB) and say so.
   Left out: proofs and derivations (1.2, 2.2, 2.3, 3.1, 4.1, 4.5–4.8, 5.1, 5.2, 5.4, 5.8, 6.1–6.5, 7.2, 7.4, 8.1, 8.2,
   9.1, 9.4, 9.5, 10.2, 10.3, and the exams' true-or-false propositions), problem set 10's other parts, the 2002 midterm
   (whose posted solution has no readable text), and exam parts that ask for sketches, graphs or algorithms.
   Figures: the course's own, cut from the PDFs: problem 1.3's three 16-QAM sets and the 2005 final's RA encoder.
   One batch, Levels 1–4, starting at FROM, after every other book's start, so no day already shown changes. */
{
    const OCW = 'https://ocw.mit.edu/courses/6-451-principles-of-digital-communication-ii-spring-2005/';
    const url = p => `${OCW}resources/${p}/`;
    const FROM = '2027-01-21'; // later than every other book's start, so no day already shown changes
    book('mit6451', {
        title: '6.451 Principles of Digital Communication II', short: 'MIT 6.451', author: 'G. David Forney (MIT OpenCourseWare)', kind: 'Open course (MIT OCW)',
        url: OCW, license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/', chapterCount: 16, part: 'course', unit: 'problem',
        scope: 'problems from nine of the ten problem sets and five of the six exams',
        about: 'MIT’s graduate course on coding for the AWGN channel, Spring 2005: signal constellations and coding gain, orthogonal, simplex and biorthogonal sets, Reed–Muller and Reed–Solomon codes, finite fields, trellises and the Viterbi algorithm, BCJR and iterative decoding on graphs, LDPC and repeat–accumulate codes on the erasure channel, and lattices. Levels 1–4.',
        changes: 'A problem from the course’s problem sets and exams, typeset. Where the course asks for a proof, an expression or a sketch, values from it are asked instead. Every answer is checked against the course’s solution and worked out a second way; hints and worked steps added.'
    });
    const F = (w, h, alt, cap) => [w, h, alt, cap];
    Object.assign(BOOKS.mit6451.figures, {
        qam16: F(360, 145, 'Three 16-point constellations side by side. (a) A 4 by 4 square grid with coordinates −3, −1, 1 and 3 on each axis. (b) The V.29 set: four inner points at (±1, ±1), points at ±3 and ±5 on both axes, and four corner points at (±3, ±3). (c) A hexagonal set in five rows at heights 2√3, √3, 0, −√3 and −2√3, with 2, 4, 4, 4 and 2 points; the middle row is at x = −2.5, −0.5, 1.5 and 3.5.', 'Problem set 1, problem 1.3: (a) the 4 × 4 set, (b) the V.29 set and (c) the hexagonal set, all with d²min = 4'),
        ra: F(360, 45, 'A chain of blocks: info bits enter a (3, 1, 3) repetition encoder, then a permutation Π, whose output u(D) enters a 1/(1 + D) accumulator, whose output is y(D).', 'Final 2005, problem F.2: the rate-1/3 repeat–accumulate encoder'),
    });

    const PI = Math.PI, LN2 = Math.LN2;
    const g = (v, s = 4) => String(roundSig(v, s)); // a value in the steps, to s significant figures
    const dB = x => 10 * Math.log10(x);
    const bis = (f, a, b, n = 60) => { let fa = f(a); for (let i = 0; i < n; i++) { const m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
    const simpson = (f, a, b, n = 2000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
    /* Golden-section search for a minimum of f on [a, b]. */
    const golden = (f, a, b) => { const r = (Math.sqrt(5) - 1) / 2; let x1 = b - r * (b - a), x2 = a + r * (b - a), f1 = f(x1), f2 = f(x2);
        for (let i = 0; i < 80; i++) { if (f1 < f2) { b = x2; x2 = x1; f2 = f1; x1 = b - r * (b - a); f1 = f(x1); } else { a = x1; x1 = x2; f1 = f2; x2 = a + r * (b - a); f2 = f(x2); } } return (a + b) / 2; };
    const gauss = x => Math.exp(-x * x / 2) / Math.sqrt(2 * PI);
    const Qnum = x => simpson(gauss, x, x + 14, 2000); // the Gaussian tail by integration, for the checks (the answers use erfc)
    const Qinv = p => bis(x => Qfn(x) - p, 0, 10); // answers
    const QinvNum = p => bis(x => Qnum(x) - p, 0, 10, 45); // checks
    const nCk = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); };
    const wt = x => { let c = 0; while (x) { c += x & 1; x >>>= 1; } return c; };
    const norm2 = v => v.reduce((s, x) => s + x * x, 0);
    const dist2 = (a, b) => a.reduce((s, x, i) => s + (x - b[i]) ** 2, 0);
    const dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0);
    /* A constellation's mean energy, minimum squared distance and mean number of nearest neighbours, by listing its points. */
    const cstats = P => { const n = P.length, d = P[0].length, m = Array.from({length: d}, (_, j) => P.reduce((s, p) => s + p[j], 0) / n);
        let d2 = Infinity; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) d2 = Math.min(d2, dist2(P[i], P[j]));
        let K = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j && dist2(P[i], P[j]) < d2 + 1e-9) K++;
        return {E: P.reduce((s, p) => s + norm2(p), 0) / n, E0: P.reduce((s, p) => s + dist2(p, m), 0) / n, d2, K: K / n, m}; };
    /* GF(2) rank of a list of 0/1 rows. */
    const rank2 = rows => { const R = rows.map(r => r.slice()), n = R.length ? R[0].length : 0; let rk = 0;
        for (let c = 0; c < n && rk < R.length; c++) { let p = -1; for (let i = rk; i < R.length; i++) if (R[i][c]) { p = i; break; } if (p < 0) continue;
            [R[rk], R[p]] = [R[p], R[rk]]; for (let i = 0; i < R.length; i++) if (i !== rk && R[i][c]) for (let j = c; j < n; j++) R[i][j] ^= R[rk][j]; rk++; } return rk; };
    const cols = (G, a, b) => G.map(r => r.slice(a, b));
    /* Minimal-trellis state and branch dimensions from ranks of the generator matrix restricted to past and future. */
    const stateDims = G => { const n = G[0].length, k = rank2(G); return Array.from({length: n + 1}, (_, t) => rank2(cols(G, 0, t)) + rank2(cols(G, t, n)) - k); };
    const branchDims = G => { const n = G[0].length, k = rank2(G); return Array.from({length: n}, (_, j) => rank2(cols(G, 0, j + 1)) + rank2(cols(G, j, n)) - k); };
    /* Generator rows of RM(r, m): the monomials of degree ≤ r evaluated at the 2^m points. */
    const rmGen = (r, m) => { const rows = []; for (let S = 0; S < 1 << m; S++) if (wt(S) <= r) rows.push(Array.from({length: 1 << m}, (_, x) => (x & S) === S ? 1 : 0)); return rows; };
    const kRM = (r, m) => { let k = 0; for (let j = 0; j <= r; j++) k += nCk(m, j); return k; };
    const UNC = Qinv(1e-5) ** 2 / 2; // Eb/N0 for Pb(E) = 1e-5 with uncoded 2-PAM, about 9.09 (9.59 dB)

    let order = 0;
    const Q = (q, it) => ({n: ++order, q, ...it});
    const NCG = T`Nominal coding gain of a binary $(n, k, d)$ code’s 2-PAM image: $\gamma_c = kd/n$; spectral efficiency $\rho = 2k/n$ b/2D. In general $\gamma_c = d^2_{\min}/4E_b$.`;
    const THUMB = T`Rule of thumb: each factor of two in $K_b$ (nearest neighbours per information bit) costs about 0.2 dB of effective coding gain at $P_b(E) \approx 10^{-5}$.`;

    /* ---------------- Problem set 1: decibels and signal sets ---------------- */
    const HEX = [[-0.5, 2], [1.5, 2], [-3.5, 1], [-1.5, 1], [0.5, 1], [2.5, 1], [-2.5, 0], [-0.5, 0], [1.5, 0], [3.5, 0], [-3.5, -1], [-1.5, -1], [0.5, -1], [2.5, -1], [-0.5, -2], [1.5, -2]].map(([x, y]) => [x, y * Math.sqrt(3)]);
    const V29 = [[1, 1], [-1, 1], [1, -1], [-1, -1], [3, 0], [-3, 0], [0, 3], [0, -3], [3, 3], [-3, 3], [3, -3], [-3, -3], [5, 0], [-5, 0], [0, 5], [0, -5]];
    const SQ16 = [-3, -1, 1, 3].flatMap(x => [-3, -1, 1, 3].map(y => [x, y]));
    const shape = n => { let f = 1; for (let i = 2; i <= n / 2; i++) f *= i; return PI * (n + 2) / (12 * f ** (2 / n)); };
    chapter('mit6451', {slug: 'ps1', title: 'Problem set 1', word: 'problem', url: url('ps1'), topic: 'modulation', level: 2, from: FROM, minutes: '10–20 min'}, [
        Q('1.1', {title: 'Compound interest in decibels', topic: 'infotheory', level: 1, minutes: '5–10 min',
            text: T`How long does it take to double your money at an interest rate of $P$%? The bankers’ “Rule of 72” says about $72/P$ years. Doubling is a gain of $10\log_{10}2 = 3.01$ dB, so money growing at $x$ dB a year doubles in about $3.01/x$ years. At 5% a year, find (a) the yearly growth factor 1.05 in decibels and (b) the exact doubling time with interest compounded annually. (c) An engineer interpolates the dB table linearly, $1 + p \leftrightarrow 4p$ dB; what doubling time does this give at 5%? (d) What is the doubling time if 5% is compounded continuously, so that money grows as $e^{0.05Y}$?`,
            parts: [bnum('(a) Growth per year', dB(1.05), 'dB'), bnum('(b) Doubling time, annual compounding', Math.log(2) / Math.log(1.05), 'years'), bnum('(c) Engineer’s estimate', 3 / (4 * 0.05), 'years'), bnum('(d) Doubling time, continuous compounding', Math.log(2) / 0.05, 'years')],
            hints: [T`$10\log_{10}1.05 = 10\log_{10}(21/20) = 10\log_{10}3 + 10\log_{10}7 - 10\log_{10}2 - 10$.`, T`Doubling takes $Y$ years where $1.05^Y = 2$: $Y = \ln2/\ln1.05$.`, T`With $1 + p \leftrightarrow 4p$ dB, $Y = 3/(4p)$: a “Rule of 75”. Continuous compounding gives $e^{pY} = 2$: the “Rule of 69.3”.`],
            steps: [T`(a) $10\log_{10}1.05 = 4.771 + 8.451 - 3.010 - 10 = ${g(dB(1.05))}$ dB.`,
                T`(b) $Y = 3.0103/${g(dB(1.05))} = \ln2/\ln1.05 = ${g(Math.log(2) / Math.log(1.05))}$ years, close to the Rule of 72’s 14.4.`,
                T`(c) $Y = 3/(4\cdot0.05) = ${g(3 / 0.2)}$ years: the linear interpolation is exact near 25%, not 5%, and overestimates here.`,
                T`(d) $Y = \ln2/0.05 = ${g(Math.log(2) / 0.05)}$ years. As $p \to 0$, $1 + p \leftrightarrow 4.343p$ dB, which gives this “Rule of 69.3”. The Rule of 72 is the linear approximation that happens to be exact near 5%, and 72 has many divisors.`],
            changes: 'Problem 1.1 compares the rules in words; here the four doubling estimates are asked as values. The course’s own part (c) uses table values rounded to 0.21 dB and gets 14.33 years; with the exact 0.2119 dB it is 14.21 years, part (b) here.',
            prereq: T`Decibels: $10\log_{10}$ of a power ratio; $10\log_{10}2 = 3.01$, $10\log_{10}e = 4.343$.`,
            idea: 'Decibels turn growth by a constant factor into steady addition, so doubling times are a division.',
            verify: () => { let s = 0; for (let k = 1; k < 60; k++) s += (k % 2 ? 1 : -1) * 0.05 ** k / k; // ln 1.05 by its series
                return [10 * s / Math.log(10), bis(Y => Y * s - 0.6931471805599453, 1, 30), 75 / 5, bis(Y => Math.exp(0.05 * Y) - 2, 1, 30)]; }}),
        Q('1.3', {title: 'Three 16-QAM signal sets', figs: ['qam16'], minutes: '10–15 min',
            text: T`The figure shows three 16-point two-dimensional signal sets, all with minimum squared distance $d^2_{\min} = 4$: (a) the standard $4\times4$ set with coordinates $\pm1, \pm3$; (b) the V.29 set: $(\pm1, \pm1)$, $(\pm3, 0)$ and $(0, \pm3)$, $(\pm3, \pm3)$, and $(\pm5, 0)$ and $(0, \pm5)$; (c) a hexagonal set: rows at $y = 0$ ($x = -2.5, -0.5, 1.5, 3.5$), $y = \pm\sqrt3$ ($x = -3.5, -1.5, 0.5, 2.5$) and $y = \pm2\sqrt3$ ($x = -0.5, 1.5$). With all points equiprobable, find the average energy of each set, and (d) how many dB more the V.29 set needs than the $4\times4$ set, and (e) how many dB less the hexagonal set needs.`,
            parts: [bnum('(a) 4 × 4 set', 10, ''), bnum('(b) V.29 set', 13.5, ''), bnum('(c) Hexagonal set', 8.75, ''), bnum('(d) V.29 penalty', dB(1.35), 'dB'), bnum('(e) Hexagonal saving', dB(10 / 8.75), 'dB')],
            hints: [T`Group the points by squared norm: in the $4\times4$ set, 4 have 2, 8 have 10 and 4 have 18.`, T`For the hexagonal set, list $x^2 + y^2$ row by row; $(\sqrt3)^2 = 3$ and $(2\sqrt3)^2 = 12$.`, T`At equal $d_{\min}$ the power efficiency compares as the ratio of average energies.`],
            steps: [T`(a) $E = \tfrac14\cdot2 + \tfrac12\cdot10 + \tfrac14\cdot18 = 10$ (10.00 dB). Equivalently each coordinate has mean square $(1 + 9)/2 = 5$.`,
                T`(b) Four points each at squared norms 2, 9, 18 and 25: $E = (2 + 9 + 18 + 25)/4 = 13.5$ (11.30 dB).`,
                T`(c) Squared norms $\tfrac14, \tfrac94, \tfrac{13}{4}\times2, \tfrac{21}{4}\times2, \tfrac{25}{4}, \tfrac{37}{4}\times2, \tfrac{49}{4}\times3, \tfrac{57}{4}\times2, \tfrac{61}{4}\times2$ sum to 140, so $E = 140/16 = 8.75$ (9.42 dB). The set has zero mean.`,
                T`(d) $10\log_{10}(13.5/10) = ${g(dB(1.35))}$ dB worse; (e) $10\log_{10}(10/8.75) = ${g(dB(10 / 8.75))}$ dB better. The hexagonal set packs its 16 disks of radius 1 most tightly; V.29 buys its loss back in resistance to phase jitter, since its outer points sit away from the angular decision boundaries.`],
            changes: 'Problem 1.3 also asks for sketches of the decision regions and a phase-jitter comparison in words; those parts are left out.',
            prereq: T`Average energy $E = \tfrac1M\sum\|a_j\|^2$ of an equiprobable signal set; decibels.`,
            idea: 'At the same minimum distance, the set whose points pack more tightly needs less average energy.',
            verify: () => { const a = cstats(SQ16), b = cstats(V29), c = cstats(HEX); return [a.E0, b.E0, c.E0, 10 * Math.log10(b.E0 / a.E0), 10 * Math.log10(a.E0 / c.E0)].map((v, i) => [a, b, c].every(s => Math.abs(s.d2 - 4) < 1e-9) ? v : NaN); }}),
        Q('1.4', {title: 'Shaping gain of spherical signal sets', minutes: '15–20 min',
            text: T`An $n$-cube signal set is all odd-integer $n$-tuples inside a cube of side $2M$; an $n$-sphere signal set is all odd-integer $n$-tuples inside a sphere of radius $r$. Both have $d^2_{\min} = 4$ and a decision cube of volume $2^n$ per point. For large sets, approximate the number of points by the region’s volume over $2^n$ and the average energy by the region’s average energy under a uniform distribution: $nM^2/3$ for the cube, and for the sphere (with $n$ even) volume $(\pi r^2)^{n/2}/(n/2)!$ and average energy $nr^2/(n+2)$. With the same number of points in each, find how many dB less energy the sphere set needs (a) for $n = 2$ and (b) for $n = 16$, and (c) the limit as $n \to \infty$.`,
            parts: [bnum(T`(a) $n = 2$`, dB(shape(2)), 'dB'), bnum(T`(b) $n = 16$`, dB(shape(16)), 'dB'), bnum(T`(c) $n \to \infty$`, dB(PI * Math.E / 6), 'dB')],
            hints: [T`Equal numbers of points means equal volumes: $(2M)^n = (\pi r^2)^{n/2}/(n/2)!$, so $M^2 = \pi r^2/\big(4((n/2)!)^{2/n}\big)$.`, T`The energy ratio is then $\dfrac{E_\text{cube}}{E_\text{sphere}} = \dfrac{nM^2/3}{nr^2/(n+2)} = \dfrac{\pi(n+2)}{12((n/2)!)^{2/n}}$.`, T`Stirling: $m! \approx (m/e)^m$, so $((n/2)!)^{2/n} \to n/2e$.`],
            steps: [T`(a) For $n = 2$ the ratio is $4\pi/12 = \pi/3 = ${g(shape(2))}$, or ${g(dB(shape(2)))} dB: a circle instead of a square saves only 0.2 dB.`,
                T`(b) For $n = 16$: $\dfrac{18\pi}{12\,(8!)^{1/8}} = \dfrac{18\pi}{12\cdot${g(40320 ** 0.125)}} = ${g(shape(16))}$, or ${g(dB(shape(16)))} dB.`,
                T`(c) With Stirling the ratio tends to $\dfrac{\pi(n+2)}{12}\cdot\dfrac{2e}{n} \to \dfrac{\pi e}{6} = ${g(PI * Math.E / 6)}$, or ${g(dB(PI * Math.E / 6))} dB. The ratio rises steadily with $n$, so 1.53 dB is the most that shaping can ever give.`],
            changes: 'Problem 1.4 also asks to show the cube approximations; here the three shaping gains are asked.',
            prereq: 'Volume and average energy of a cube and of a ball; Stirling’s approximation.',
            idea: 'A ball holds the same volume as a cube with less average energy, and the saving grows with dimension toward 1.53 dB.',
            verify: () => { const fact = m => simpson(t => t ** m * Math.exp(-t), 0, 6 * m + 40, 6000); // m! = Γ(m + 1) by integration
                const ratio = n => { const E = simpson(rr => rr * rr * n * rr ** (n - 1), 0, 1, 2000), M2 = PI / (4 * fact(n / 2) ** (2 / n)); return (n * M2 / 3) / E; };
                let lf = 0; const N = 200000; for (let i = 2; i <= N / 2; i++) lf += Math.log(i);
                return [dB(ratio(2)), dB(ratio(16)), dB(PI * (N + 2) / (12 * Math.exp(lf * 2 / N)))]; }}),
    ]);

    /* ---------------- Problem set 2: error probability ---------------- */
    const S24 = 0.5, LAM = Math.log(0.8 / 0.2), T24 = S24 ** 2 * LAM / 2;
    const P24 = [Qfn(1 / S24 + S24 * LAM / 2), Qfn(1 / S24 - S24 * LAM / 2)];
    const P4 = 1.5 * Qfn(3);
    chapter('mit6451', {slug: 'ps2', title: 'Problem set 2', word: 'problem', url: url('ps2'), topic: 'modulation', level: 2, from: FROM, minutes: '10–15 min'}, [
        Q('2.4', {title: 'Signals that are not equally likely', minutes: '10–20 min',
            text: T`Two signals, $a = -1$ sent with probability 0.8 and $a' = +1$ sent with probability 0.2, cross a discrete-time AWGN channel with noise standard deviation $\sigma = 0.5$, and the receiver uses the maximum-a-posteriori (MAP) rule. Find (a) the MAP threshold: the received value above which the receiver decides $a'$. Find the pairwise error probabilities (b) $\Pr\{a \to a'\}$ and (c) $\Pr\{a' \to a\}$, and the average error probability (d) of the MAP rule and (e) of the midpoint rule that ignores the priors.`,
            parts: [bnum('(a) Threshold', T24, ''), bnum(T`(b) $\Pr\{a \to a'\}$`, P24[0] * 1e3, '×10⁻³'), bnum(T`(c) $\Pr\{a' \to a\}$`, P24[1] * 1e3, '×10⁻³'), bnum('(d) MAP error probability', (0.8 * P24[0] + 0.2 * P24[1]) * 1e3, '×10⁻³'), bnum('(e) Midpoint-rule error probability', Qfn(2) * 1e3, '×10⁻³')],
            hints: [T`MAP: decide $a$ when $p(y \mid a)p(a) > p(y \mid a')p(a')$. Taking logarithms, $\|y - a\|^2 < \|y - a'\|^2 + 2\sigma^2\lambda$ with $\lambda = \ln\big(p(a)/p(a')\big)$.`, T`The boundary stays perpendicular to $a' - a$ but moves from the midpoint toward the less likely signal by $\sigma^2\lambda/d$, where $d = \|a' - a\|$.`, T`$\Pr\{a \to a'\} = Q\!\left(\dfrac{d}{2\sigma} + \dfrac{\sigma\lambda}{d}\right)$ and $\Pr\{a' \to a\} = Q\!\left(\dfrac{d}{2\sigma} - \dfrac{\sigma\lambda}{d}\right)$.`],
            steps: [T`$\lambda = \ln(0.8/0.2) = ${g(LAM)}$, $d = 2$, so the threshold moves from 0 toward $a'$ by $\sigma^2\lambda/d = 0.25\cdot${g(LAM)}/2 = ${g(T24)}$: (a) decide $a'$ above $y = ${g(T24)}$.`,
                T`(b) $a$ must be pushed $1 + ${g(T24)}$, or $${g((1 + T24) / S24)}\sigma$: $Q(${g((1 + T24) / S24)}) = ${g(P24[0] * 1e3)}\times10^{-3}$. (c) $a'$ need only be pushed $1 - ${g(T24)}$, or $${g((1 - T24) / S24)}\sigma$: $Q(${g((1 - T24) / S24)}) = ${g(P24[1] * 1e3)}\times10^{-3}$.`,
                T`(d) $0.8\cdot${g(P24[0] * 1e3)} + 0.2\cdot${g(P24[1] * 1e3)} = ${g((0.8 * P24[0] + 0.2 * P24[1]) * 1e3)}$, times $10^{-3}$. (e) The midpoint rule errs with $Q(d/2\sigma) = Q(2) = ${g(Qfn(2) * 1e3)}\times10^{-3}$ whichever signal is sent, so the priors are worth about a quarter of the errors.`],
            changes: 'Problem 2.4 asks for the MAP rule and the pairwise error probability in general; here they are asked for a two-signal example with numbers chosen for this site.',
            prereq: T`Bayes’ rule; the Gaussian tail $Q(x)$; the minimum-distance rule for equiprobable signals.`,
            idea: 'Unequal priors slide the decision boundary toward the less likely signal by σ²λ/d, trading its errors for fewer errors on the likely one.',
            verify: () => { const Pe = t => 0.8 * Qnum((t + 1) / S24) + 0.2 * Qnum((1 - t) / S24), t = golden(Pe, -0.9, 0.9);
                return [t, Qnum((t + 1) / S24) * 1e3, Qnum((1 - t) / S24) * 1e3, Pe(t) * 1e3, Pe(0) * 1e3]; }}),
        Q('2.5', {title: 'The union bound for M-PAM is exact', level: 1, minutes: '10–15 min',
            text: T`An $M$-PAM constellation has $M$ equally spaced points $d$ apart, sent equiprobably over an AWGN channel with noise standard deviation $\sigma$, and $d/2\sigma = 3$. For $M = 8$, find (a) the average number of nearest neighbours $K_{\min}$ and (b) the symbol error probability, which the union bound estimate $K_{\min}Q(d/2\sigma)$ gives exactly. (c) A $(4\times4)$-QAM set is the Cartesian product of two 4-PAM sets; for the same $d/2\sigma$, find its exact symbol error probability.`,
            parts: [bnum(T`(a) $K_{\min}$`, 1.75, ''), bnum('(b) 8-PAM error probability', 1.75 * Qfn(3) * 1e3, '×10⁻³'), bnum('(c) 16-QAM error probability', (1 - (1 - P4) ** 2) * 1e3, '×10⁻³')],
            hints: [T`The $M - 2$ inner points have two nearest neighbours, the two end points one.`, T`An inner point errs if the noise exceeds $d/2$ either way, $2Q(d/2\sigma)$; an end point only one way, $Q(d/2\sigma)$. In one dimension the error events do not overlap, so the union bound is exact.`, T`A QAM point is received correctly only if both coordinates are: $\Pr(E) = 1 - (1 - P_4)^2$.`],
            steps: [T`(a) $K_{\min} = \dfrac{(M-2)\cdot2 + 2\cdot1}{M} = \dfrac{2(M-1)}{M} = 14/8 = 1.75$.`,
                T`(b) $\Pr(E) = 1.75\,Q(3) = 1.75\cdot${g(Qfn(3) * 1e3)}\times10^{-3} = ${g(1.75 * Qfn(3) * 1e3)}\times10^{-3}$.`,
                T`(c) For 4-PAM, $P_4 = 1.5\,Q(3) = ${g(P4 * 1e3)}\times10^{-3}$, so $\Pr(E) = 1 - (1 - P_4)^2 = ${g((1 - (1 - P4) ** 2) * 1e3)}\times10^{-3}$, a hair under $2P_4$: twice the error coefficient of 4-PAM, as a twofold Cartesian product should have.`],
            changes: 'Problem 2.5 asks for the union bound estimate as an expression; here it is evaluated for 8-PAM at d/2σ = 3, with the 16-QAM error probability of problem 2.1(c) added.',
            prereq: T`The Gaussian tail $Q(x)$; minimum-distance decisions on a line.`,
            idea: 'On a line the pairwise error events cannot overlap, so the union bound estimate is the exact error probability.',
            verify: () => { const inner = 1 - simpson(gauss, -3, 3, 4000), edge = Qnum(3), p8 = (6 * inner + 2 * edge) / 8, p4 = (2 * inner + 2 * edge) / 4;
                return [(6 * 2 + 2 * 1) / 8, p8 * 1e3, (1 - (1 - p4) * (1 - p4)) * 1e3]; }}),
    ]);

    /* ---------------- Problem set 3: orthogonal, simplex and biorthogonal sets ---------------- */
    const E32 = 4 * 10 ** 0.6;
    const PSK8 = 1 / Math.sin(PI / 8) ** 2, V8 = (8 + 4 * (1 + Math.sqrt(3)) ** 2) / 8;
    const HAD = n => Array.from({length: n}, (_, i) => Array.from({length: n}, (_, j) => wt(i & j) % 2 ? -1 : 1));
    /* Every word of length n whose 1s sit at positions with XOR 0 (positions 1…n): the Hamming code of length 2^m − 1. */
    const hamming = n => { const C = []; for (let x = 0; x < 1 << n; x++) { let s = 0; for (let i = 0; i < n; i++) if (x >> i & 1) s ^= i + 1; if (!s) C.push(x); } return C; };
    chapter('mit6451', {slug: 'ps3', title: 'Problem set 3', word: 'problem', url: url('ps3'), topic: 'modulation', level: 2, from: FROM, minutes: '10–20 min'}, [
        Q('3.2', {title: 'Orthogonal signal sets and the 1.42 dB threshold', topic: 'infotheory', minutes: '15–20 min',
            text: T`An orthogonal signal set is $M$ orthogonal vectors in $\mathbb{R}^M$ with equal energy $E(A)$. For $M = 16$ find (a) the nominal spectral efficiency $\rho$ in bits per two dimensions and (b) the number of nearest neighbours of each signal. With noise variance $N_0/2$ per dimension, find (c) the union bound estimate $(M-1)Q\big(\sqrt{E(A)/N_0}\big)$ of the error probability at $E_b/N_0 = 6$ dB. As $M \to \infty$ with $E_b$ fixed, the bound $Q(x) \le e^{-x^2/2}$ shows that $\Pr(E) \to 0$ whenever $E_b/N_0$ exceeds a threshold: find (d) that threshold in dB and (e) how many dB it lies above the ultimate Shannon limit $E_b/N_0 = \ln2$.`,
            parts: [bnum(T`(a) $\rho$`, 0.5, 'b/2D'), bnum('(b) Nearest neighbours', 15, ''), bnum('(c) Error probability', 15 * Qfn(Math.sqrt(E32)) * 1e4, '×10⁻⁴'), bnum('(d) Threshold', dB(2 * LN2), 'dB'), bnum('(e) Distance from the Shannon limit', dB(2), 'dB')],
            hints: [T`$\log_2M$ bits ride on $M$ dimensions: $\rho = (2/M)\log_2M$.`, T`$\|a_j - a_{j'}\|^2 = 2E(A)$ for every pair, so all $M - 1$ others are nearest neighbours, and each pairwise error is $Q\big(\sqrt{d^2/2N_0}\big) = Q\big(\sqrt{E(A)/N_0}\big)$.`, T`$E(A) = E_b\log_2M$. The bound is below $M e^{-E(A)/2N_0} = \exp\big(\log_2M\,(\ln2 - E_b/2N_0)\big)$.`],
            steps: [T`(a) $\rho = 2\cdot4/16 = 0.5$ b/2D. (b) Every other signal is at squared distance $2E(A)$: 15 nearest neighbours.`,
                T`(c) At 6 dB, $E_b/N_0 = ${g(10 ** 0.6)}$ and $E(A)/N_0 = 4E_b/N_0 = ${g(E32)}$, so $\Pr(E) \approx 15\,Q(${g(Math.sqrt(E32))}) = ${g(15 * Qfn(Math.sqrt(E32)) * 1e4)}\times10^{-4}$.`,
                T`(d) The exponent $\log_2M\,(\ln2 - E_b/2N_0)$ goes to $-\infty$ as $M$ grows when $E_b/N_0 > 2\ln2 = ${g(2 * LN2)}$, or ${g(dB(2 * LN2))} dB.`,
                T`(e) That is a factor of 2, ${g(dB(2))} dB, above $\ln2$ (−1.59 dB). A tighter argument shows orthogonal signalling reaches the Shannon limit itself, but its spectral efficiency $(2/M)\log_2M$ goes to zero.`],
            changes: 'Problem 3.2 asks for ρ, E_b, d²min and the bound as expressions; here they are evaluated for M = 16, with the error probability at 6 dB added.',
            prereq: T`Orthogonal vectors; the union bound; $Q(x) \le e^{-x^2/2}$; the ultimate Shannon limit $E_b/N_0 > \ln2$.`,
            idea: 'With enough orthogonal signals the error probability vanishes above 2 ln 2, within 3 dB of the Shannon limit, at the price of vanishing spectral efficiency.',
            verify: () => { const M = 16, A = Array.from({length: M}, (_, i) => Array.from({length: M}, (_, j) => i === j ? 1 : 0)), s = cstats(A), Eb = 1 / Math.log2(M), N0 = Eb / 10 ** 0.6;
                const thr = bis(x => 40 * Math.log(2) - x * 40 / 2, 0.1, 10); let ln2 = 0; for (let k = 1; k < 60; k++) ln2 += 1 / (k * 2 ** k); // ln 2 = Σ 1/(k·2^k)
                return [2 * Math.log2(M) / A[0].length, s.K, s.K * Qnum(Math.sqrt(s.d2 / (2 * N0))) * 1e4, 10 * Math.log10(thr), 10 * Math.log10(thr / ln2)]; }}),
        Q('3.3', {title: 'From orthogonal to simplex', level: 1, minutes: '10–15 min',
            text: T`Subtract the mean $\mathbf m(A)$ from an orthogonal set $A$ of $M = 8$ signals, each of energy $E(A) = 1$, to get the simplex set $A' = A - \mathbf m(A)$. Find (a) $\|\mathbf m(A)\|^2$, (b) the energy of each simplex signal, (c) the inner product of two different simplex signals, and (d) how many dB less average energy the simplex set needs than the orthogonal set for the same minimum distance.`,
            parts: [bnum(T`(a) $\|\mathbf m(A)\|^2$`, 1 / 8, ''), bnum('(b) Simplex energy', 7 / 8, ''), bnum('(c) Inner product', -1 / 8, ''), bnum('(d) Saving', dB(8 / 7), 'dB')],
            hints: [T`$\mathbf m(A) = \tfrac1M\sum_j\mathbf a_j$; by orthogonality $\|\mathbf m\|^2 = \tfrac{1}{M^2}\sum_j\|\mathbf a_j\|^2$.`, T`$\langle\mathbf a_j, \mathbf m\rangle = E(A)/M$ for every $j$.`, T`Translation does not change distances, so the minimum distance is the same.`],
            steps: [T`(a) $\|\mathbf m\|^2 = M\,E(A)/M^2 = 1/8$.`,
                T`(b) $\|\mathbf a_j - \mathbf m\|^2 = 1 - 2/8 + 1/8 = 7/8$: the energy falls by the factor $(M-1)/M$.`,
                T`(c) $\langle\mathbf a_j - \mathbf m, \mathbf a_k - \mathbf m\rangle = 0 - 1/8 - 1/8 + 1/8 = -1/8$, that is $-E(A')/(M-1)$.`,
                T`(d) Same distances with $7/8$ of the energy: $10\log_{10}(8/7) = ${g(dB(8 / 7))}$ dB less. The saving matters for small $M$ and vanishes as $M$ grows.`],
            changes: 'Problem 3.3 asks for these quantities for general M, with sketches for M = 2, 3, 4; here they are evaluated for M = 8.',
            prereq: 'Inner products and norms; the mean of a signal set.',
            idea: 'Removing the mean of an orthogonal set keeps every distance and saves the energy of the mean: the simplex.',
            verify: () => { const M = 8, A = Array.from({length: M}, (_, i) => Array.from({length: M}, (_, j) => i === j ? 1 : 0)), s = cstats(A), S = A.map(a => a.map((x, j) => x - s.m[j]));
                return [norm2(s.m), norm2(S[3]), dot(S[1], S[5]), 10 * Math.log10(s.E / cstats(S).E)]; }}),
        Q('3.4', {title: 'A biorthogonal set from a Hadamard matrix', minutes: '10–15 min',
            text: T`A biorthogonal set is an orthogonal set of $M$ signals together with their negatives. Build one with $2M = 2^k = 64$ signals from the rows of a $32\times32$ Hadamard matrix (entries $\pm1$) and their negatives. Find (a) its nominal spectral efficiency $\rho$ in b/2D, (b) its nominal coding gain $\gamma_c = d^2_{\min}/4E_b$ in dB and (c) the number of nearest neighbours of each signal.`,
            parts: [bnum(T`(a) $\rho$`, 4 * 6 / 64, 'b/2D'), bnum(T`(b) $\gamma_c$`, dB(3), 'dB'), bnum('(c) Nearest neighbours', 62, '')],
            hints: [T`$k = \log_2 64 = 6$ bits ride on $M = 32$ dimensions.`, T`Each row has energy $E = 32$; two orthogonal rows are at squared distance $2E$, a row and its negative at $4E$.`, T`$E_b = E/k$.`],
            steps: [T`(a) $\rho = 2k/M = 12/32 = 4k2^{-k} = ${g(0.375)}$ b/2D.`,
                T`(b) $d^2_{\min} = 2E = 64$ and $E_b = 32/6$, so $\gamma_c = 64/(4\cdot32/6) = k/2 = 3$, or ${g(dB(3))} dB.`,
                T`(c) Every signal is orthogonal to all others except its own negative: $2M - 2 = 62$ nearest neighbours.`],
            changes: 'Problem 3.4 asks for these in general (ρ = 4k2⁻ᵏ, γc = k/2, Kmin = 2ᵏ − 2); here they are evaluated for 64 signals built as in problem 1.2.',
            prereq: NCG,
            idea: 'Adding the negatives doubles an orthogonal set for one extra bit, at no cost in distance.',
            verify: () => { const H = HAD(32), B = [...H, ...H.map(r => r.map(x => -x))], s = cstats(B), Eb = s.E / Math.log2(B.length);
                return [2 * Math.log2(B.length) / 32, 10 * Math.log10(s.d2 / (4 * Eb)), s.K]; }}),
        Q('3.5', {title: 'Small constellations', level: 3, minutes: '20–30 min',
            text: T`Four points in two dimensions: the $(2\times2)$-QAM set $\{(\pm1, \pm1)\}$ has $d^2_{\min} = 4$ and average energy 2. Another four-point set with the same $d^2_{\min}$ is the hexagonal patch $\{(0, 0), (1, \sqrt3), (2, 0), (3, \sqrt3)\}$. Find (a) its average energy once its mean is removed and (b) its average number of nearest neighbours. In three dimensions the four points $(1, 1, 1)$, $(1, -1, -1)$, $(-1, 1, -1)$, $(-1, -1, 1)$, the vertices of a regular tetrahedron, carry 2 bits each: find (c) their nominal coding gain $\gamma_c = d^2_{\min}/4E_b$ in dB and (d) their nominal spectral efficiency in b/2D. Eight points in two dimensions, all with $d_{\min} = 2$: find the average energy of (e) 8-PSK, (f) a set with four points at $(\pm1, \pm1)$ and four at $(\pm(1+\sqrt3), 0)$ and $(0, \pm(1+\sqrt3))$, and (g) a hexagonal set: the origin, the six points at distance 2 around it, and one more point at squared radius 12 touching two of them, with its mean removed.`,
            parts: [bnum('(a) Hexagonal patch energy', 2, ''), bnum(T`(b) Its $K_{\min}$`, 2.5, ''), bnum(T`(c) Tetrahedron $\gamma_c$`, dB(4 / 3), 'dB'), bnum(T`(d) Tetrahedron $\rho$`, 4 / 3, 'b/2D'), bnum('(e) 8-PSK', PSK8, ''), bnum('(f) Four inner, four outer', V8, ''), bnum('(g) Hexagonal 8-point set', 4.5 - 12 / 64, '')],
            hints: [T`Removing the mean lowers the energy by $\|\mathbf m\|^2$: $E(A') = E(A) - \|\mathbf m\|^2$.`, T`The tetrahedron’s points differ in two coordinates: $d^2_{\min} = 8$, and $E_b = 3/2$.`, T`8-PSK of radius $r$ has $d_{\min} = 2r\sin22.5^\circ$.`],
            steps: [T`(a) Energy about the origin $(0 + 4 + 4 + 12)/4 = 5$; the mean is $(1.5, \sqrt3/2)$ with $\|\mathbf m\|^2 = 3$, so $E = 2$, the same as $(2\times2)$-QAM: the same coding gain. (b) Two points have two neighbours at distance 2 and two have three: $K_{\min} = 2.5$, a little worse than QAM’s 2 (about 0.05 dB).`,
                T`(c) $d^2_{\min} = 8$, $E = 3$, $E_b = 3/2$: $\gamma_c = 8/6 = 4/3$, or ${g(dB(4 / 3))} dB better than QAM, but (d) $\rho = 2\cdot2/3 = ${g(4 / 3)}$ b/2D instead of 2, and each point has 3 neighbours.`,
                T`(e) $r = 1/\sin22.5^\circ = ${g(Math.sqrt(PSK8))}$, energy $r^2 = ${g(PSK8)}$ (${g(dB(PSK8))} dB).`,
                T`(f) $(1+\sqrt3, 0)$ is at squared distance $3 + 1 = 4$ from $(1, 1)$, so $d_{\min} = 2$ holds: $E = (4\cdot2 + 4(1+\sqrt3)^2)/8 = ${g(V8)}$ (${g(dB(V8))} dB).`,
                T`(g) Energy $(0 + 6\cdot4 + 12)/8 = 4.5$; the mean has length $\sqrt{12}/8$, and removing it saves $12/64$: $E = ${g(4.5 - 12 / 64)}$ (${g(dB(4.3125))} dB), ${g(dB(PSK8 / 4.3125))} dB better than 8-PSK.`],
            changes: 'Problem 3.5 asks to show these comparisons and to propose 8-point sets; here the energies and gains are asked, using the course’s own candidate sets. The UBE plot of part (c) is left out.',
            prereq: NCG,
            idea: 'Small constellations trade spectral efficiency, energy and error coefficient; hexagonal packing usually wins on energy.',
            verify: () => { const r3 = Math.sqrt(3), h4 = cstats([[0, 0], [1, r3], [2, 0], [3, r3]]), te = cstats([[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]]);
                const psk = cstats(Array.from({length: 8}, (_, i) => [Math.cos(i * PI / 4), Math.sin(i * PI / 4)])), c = 1 + r3;
                const v8 = cstats([[1, 1], [-1, 1], [1, -1], [-1, -1], [c, 0], [-c, 0], [0, c], [0, -c]]);
                const hx = cstats([[0, 0], ...Array.from({length: 6}, (_, i) => [2 * Math.cos(i * PI / 3), 2 * Math.sin(i * PI / 3)]), [3, r3]]);
                const ok = Math.abs(h4.d2 - 4) + Math.abs(v8.d2 - 4) + Math.abs(hx.d2 - 4) < 1e-9;
                return [h4.E0, h4.K, 10 * Math.log10(te.d2 / (4 * te.E / 2)), 2 * 2 / 3, psk.E * 4 / psk.d2, ok ? v8.E0 : NaN, hx.E0]; }}),
        Q('3.6', {title: 'An overall parity check raises the coding gain', topic: 'infotheory', level: 1, minutes: '5–10 min',
            text: T`Appending an overall parity bit to every codeword of an $(n, k, d)$ binary linear code with $d$ odd gives an $(n+1, k, d+1)$ code. Find the nominal coding gain $\gamma_c = kd/n$ in dB (a) of the $(7, 4, 3)$ Hamming code and (b) of the $(8, 4, 4)$ code made from it, and (c) how many dB extending the $(15, 11, 3)$ Hamming code to $(16, 11, 4)$ gains.`,
            parts: [bnum('(a) (7, 4, 3)', dB(12 / 7), 'dB'), bnum('(b) (8, 4, 4)', dB(2), 'dB'), bnum('(c) Gain from (15, 11, 3) to (16, 11, 4)', dB(44 / 16 * 15 / 33), 'dB')],
            hints: [T`Every odd-weight codeword gets a 1 appended, so the minimum weight rises from $d$ to $d + 1$.`, T`$\dfrac{k(d+1)}{n+1} > \dfrac{kd}{n}$ whenever $d < n$.`],
            steps: [T`(a) $\gamma_c = 4\cdot3/7 = ${g(12 / 7)}$, or ${g(dB(12 / 7))} dB. (b) $4\cdot4/8 = 2$, or ${g(dB(2))} dB: ${g(dB(2) - dB(12 / 7))} dB more.`,
                T`(c) $11\cdot3/15 = 2.2$ (${g(dB(2.2))} dB) becomes $11\cdot4/16 = 2.75$ (${g(dB(2.75))} dB), a gain of ${g(dB(2.75 / 2.2))} dB. Only a repetition code ($d = n$) gains nothing, which is why codes with $d$ even are the ones to study.`],
            changes: 'Problem 3.6 asks to show that the gain always rises; here it is evaluated for two Hamming codes.',
            prereq: NCG,
            idea: 'One more bit of length buys one more unit of distance for every odd-distance code.',
            verify: () => { const res = []; for (const n of [7, 15]) { const C = hamming(n), k = Math.log2(C.length), d = Math.min(...C.filter(x => x).map(wt)), d1 = Math.min(...C.filter(x => x).map(x => wt(x) + wt(x) % 2)); res.push([k * d / n, k * d1 / (n + 1)]); }
                return [10 * Math.log10(res[0][0]), 10 * Math.log10(res[0][1]), 10 * Math.log10(res[1][1] / res[1][0])]; }}),
    ]);

    /* ---------------- Problem set 4: Reed–Muller codes ---------------- */
    const geffSPC = n => dB(2 * (n - 1) / n) - 0.2 * Math.log2(n / 2);
    const geffEH = m => { const n = 2 ** m, k = n - m - 1, N4 = n * (n - 1) * (n - 2) / 24; return dB(4 * k / n) - 0.2 * Math.log2(N4 / k); };
    chapter('mit6451', {slug: 'ps4', title: 'Problem set 4', word: 'problem', url: url('ps4'), topic: 'infotheory', level: 1, from: FROM, minutes: '10–15 min'}, [
        Q('4.2', {title: 'Reed–Muller code parameters', minutes: '5–10 min',
            text: T`The Reed–Muller code RM$(r, m)$ has length $n = 2^m$, minimum distance $d = 2^{m-r}$ and dimension $k(r, m) = \sum_{j=0}^{r}\binom{m}{j}$. Find the dimension of the RM code of length 64 with (a) $d = 16$ and (b) $d = 8$, and of length 128 with (c) $d = 32$ and (d) $d = 16$.`,
            parts: [bnum('(a) n = 64, d = 16', kRM(2, 6), ''), bnum('(b) n = 64, d = 8', kRM(3, 6), ''), bnum('(c) n = 128, d = 32', kRM(2, 7), ''), bnum('(d) n = 128, d = 16', kRM(3, 7), '')],
            hints: [T`$d = 2^{m-r}$ fixes $r$: for $n = 64$ ($m = 6$), $d = 16$ means $r = 2$.`, T`Or build the table row by row with $k(r, m) = k(r, m-1) + k(r-1, m-1)$.`],
            steps: [T`(a) $r = 2$, $m = 6$: $1 + 6 + 15 = 22$, the $(64, 22, 16)$ code. (b) $r = 3$: $22 + 20 = 42$, $(64, 42, 8)$.`,
                T`(c) $r = 2$, $m = 7$: $1 + 7 + 21 = 29$, $(128, 29, 32)$. (d) $r = 3$: $29 + 35 = 64$, $(128, 64, 16)$, a rate-1/2 code.`,
                T`The full lists: $(64, 64, 1), (64, 63, 2), (64, 57, 4), (64, 42, 8), (64, 22, 16), (64, 7, 32), (64, 1, 64)$ and $(128, 127, 2), (128, 120, 4), (128, 99, 8), (128, 64, 16), (128, 29, 32), (128, 8, 64), (128, 1, 128)$.`],
            changes: 'Problem 4.2 asks for all the codes of lengths 64 and 128; here four of them are asked.',
            prereq: 'Reed–Muller codes; binomial coefficients.',
            idea: 'Each Reed–Muller dimension is a partial row sum of Pascal’s triangle.',
            verify: () => [rank2(rmGen(2, 6)), rank2(rmGen(3, 6)), rank2(rmGen(2, 7)), rank2(rmGen(3, 7))]}),
        Q('4.3', {title: 'The best single-parity-check and extended Hamming codes', level: 3, minutes: '15–25 min',
            text: T`Use the rule of thumb that each factor of two in $K_b$, the number of nearest neighbours per information bit, costs 0.2 dB of effective coding gain. (a) An $(n, n-1, 2)$ single-parity-check code has $\gamma_c = 2(n-1)/n$ and $N_2 = n(n-1)/2$ weight-2 codewords. Find the length $n$ that maximizes its effective coding gain and (b) that maximum in dB. An extended Hamming code $(2^m, 2^m - m - 1, 4)$ has $N_4 = 2^m(2^m-1)(2^m-2)/24$ weight-4 codewords; find its effective coding gain for (c) $m = 5$ and (d) $m = 6$.`,
            parts: [bnum('(a) Best length', 16, ''), bnum('(b) Its effective gain', geffSPC(16), 'dB'), bnum('(c) (32, 26, 4)', geffEH(5), 'dB'), bnum('(d) (64, 57, 4)', geffEH(6), 'dB')],
            hints: [T`For the SPC code $K_b = N_2/k = n/2$, so $\gamma_\text{eff} \approx 10\log_{10}\dfrac{2(n-1)}{n} - 0.2\log_2\dfrac n2$ dB.`, T`Treat $n$ as continuous and set the derivative to zero: $4.343\left(\dfrac{1}{n-1} - \dfrac1n\right) = \dfrac{0.2}{n\ln2}$.`, T`For the extended Hamming code, $\gamma_c = 4k/n$ and $K_b = N_4/k$.`],
            steps: [T`(a) The derivative condition gives $n - 1 = 4.343\ln2/0.2 \approx 15$, so $n = 16$. (b) $\gamma_c = 30/16$ (${g(dB(30 / 16))} dB) and $K_b = 8$, three factors of two: $${g(dB(30 / 16))} - 0.6 = ${g(geffSPC(16))}$ dB.`,
                T`(c) $m = 5$: $k = 26$, $\gamma_c = 104/32$ (${g(dB(3.25))} dB), $N_4 = 32\cdot31\cdot30/24 = 1240$, $K_b = ${g(1240 / 26)}$: $\gamma_\text{eff} = ${g(geffEH(5))}$ dB.`,
                T`(d) $m = 6$: $k = 57$, $\gamma_c = 228/64$ (${g(dB(228 / 64))} dB), $N_4 = 64\cdot63\cdot62/24 = 10416$, $K_b = ${g(10416 / 57)}$: $\gamma_\text{eff} = ${g(geffEH(6))}$ dB. The curve is flat there (${g(geffEH(4))} dB at $m = 4$, ${g(geffEH(7))} dB at $m = 7$): about 4.0 dB is the most an extended Hamming code gives.`],
            changes: 'Problem 4.3 asks for the optimum lengths; here the extended Hamming gains are asked at the two lengths the course finds best.',
            prereq: NCG + ' ' + THUMB,
            idea: 'Longer simple codes gain distance-to-energy ratio but pile up nearest neighbours, so each family has a best length.',
            verify: () => { let best = 0, bv = -1; for (let n = 3; n <= 200; n++) { const v = 10 / Math.log(10) * Math.log(2 * (n - 1) / n) - 0.2 * Math.log(n / 2) / Math.log(2); if (v > bv) { bv = v; best = n; } }
                const eh = m => { const n = 2 ** m, k = n - m - 1; let N4 = 0; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) { const d = a ^ b ^ c; if (d > c) N4++; } return 10 * Math.log10(4 * k / n) - 0.2 * Math.log2(N4 / k); };
                return [best, bv, eh(5), eh(6)]; }}),
        Q('4.4', {title: 'Biorthogonal, orthogonal and simplex codes', minutes: '10–15 min',
            text: T`The first-order Reed–Muller code RM$(1, 6)$ is a $(64, 7, 32)$ binary linear code containing the all-ones word. Find (a) how many of its codewords have weight 32, and (b) how many have a 0 in a given coordinate; under the 2-PAM map $0 \to +1$, $1 \to -1$ these form an orthogonal set. Deleting that coordinate gives a $(63, 6, 32)$ code: find (c) the energy of each codeword’s image and (d) the inner product of the images of two different codewords.`,
            parts: [bnum('(a) Weight-32 codewords', 126, ''), bnum('(b) Codewords with a 0 there', 64, ''), bnum('(c) Energy', 63, ''), bnum('(d) Inner product', -1, '')],
            hints: [T`With $\mathbf x$ the code contains its complement $\mathbf x + \mathbf 1$, of weight $64 - w$. Since the minimum nonzero weight is 32, only the all-zero and all-ones words avoid weight 32.`, T`$\langle s(\mathbf x), s(\mathbf y)\rangle = n - 2d_H(\mathbf x, \mathbf y)$.`, T`The deleted coordinate was 0 in all these words, so no distance changes.`],
            steps: [T`(a) $2^7 - 2 = 126$ codewords of weight 32, one of weight 0 and one of weight 64.`,
                T`(b) Exactly half the codewords, $2^6 = 64$, have a 0 in any given place (the code is linear and not all zero there). Any two of them are 32 apart: $\langle s(\mathbf x), s(\mathbf y)\rangle = 64 - 64 = 0$, an orthogonal set.`,
                T`(c) After puncturing, each image is 63 values $\pm1$: energy 63. (d) Distances stay 32: $63 - 64 = -1 = -E/(M-1)$ with $M = 64$, the inner product of a 64-point simplex.`],
            changes: 'Problem 4.4 asks to show these facts for general m; here they are counted for m = 6.',
            prereq: 'Reed–Muller codes; the 2-PAM image of a binary code; orthogonal and simplex signal sets.',
            idea: 'One first-order Reed–Muller code holds a biorthogonal, an orthogonal and a simplex set inside it.',
            verify: () => { const G = rmGen(1, 6), W = []; for (let u = 0; u < 128; u++) { const w = new Array(64).fill(0); G.forEach((r, i) => { if (u >> i & 1) r.forEach((b, j) => { w[j] ^= b; }); }); W.push(w); }
                const z = W.filter(w => w[0] === 0).map(w => w.slice(1).map(b => 1 - 2 * b)); let ip = -Infinity, lo = Infinity;
                for (let i = 0; i < z.length; i++) for (let j = i + 1; j < z.length; j++) { const v = dot(z[i], z[j]); ip = Math.max(ip, v); lo = Math.min(lo, v); }
                return [W.filter(w => w.reduce((s, b) => s + b, 0) === 32).length, z.length, norm2(z[5]), ip === lo ? ip : NaN]; }}),
    ]);

    /* ---------------- Problem set 5: finite fields and MDS codes ---------------- */
    const NIRR = (() => { const N = [0]; for (let m = 1; m <= 6; m++) { let s = 2 ** m; for (let d = 1; d < m; d++) if (m % d === 0) s -= d * N[d]; N.push(s / m); } return N; })();
    const POLY = x => { const t = []; for (let i = 4; i >= 0; i--) if (x >> i & 1) t.push(i === 0 ? '1' : i === 1 ? 'x' : 'x' + '⁰¹²³⁴'[i]); return t.join(' + ') || '0'; };
    const F32OPT = ['x⁴ + x³', 'x⁴ + x³ + x² + x', 'x³ + x² + 1', 'x⁴ + x² + x'];
    /* Every codeword of the code over F_q spanned by the generator rows G (lists of field elements, q prime). */
    const spanq = (G, q) => { const k = G.length, n = G[0].length, W = []; for (let u = 0; u < q ** k; u++) { const w = new Array(n).fill(0); let v = u; for (let i = 0; i < k; i++) { const a = v % q; v = (v - a) / q; for (let j = 0; j < n; j++) w[j] = (w[j] + a * G[i][j]) % q; } W.push(w); } return W; };
    const wq = w => w.filter(x => x).length;
    chapter('mit6451', {slug: 'ps5', title: 'Problem set 5', word: 'problem', url: url('ps5'), topic: 'infotheory', level: 2, from: FROM, minutes: '10–20 min'}, [
        Q('5.3', {title: 'Counting prime binary polynomials', minutes: '10–20 min',
            text: T`A binary polynomial is prime (irreducible) if it has no factor of lower degree. (a) Of the 32 binary polynomials of degree 5, how many survive the first sieve: a constant term 1 (no factor $x$) and an odd number of terms (no factor $x + 1$)? Find how many prime polynomials there are of degree (b) 4 and (c) 5, and (d) of degree 6, using the fact that $x^{2^m} + x$ is the product of all the prime polynomials whose degrees divide $m$.`,
            parts: [bnum('(a) Survivors of the first sieve', 8, ''), bnum('(b) Degree 4', NIRR[4], ''), bnum('(c) Degree 5', NIRR[5], ''), bnum('(d) Degree 6', NIRR[6], '')],
            hints: [T`$x$ divides $f$ when the constant term is 0; $x + 1$ divides $f$ when $f(1) = 0$, an even number of terms.`, T`What remains need only be tested against the primes of degree up to half its degree: $x^2 + x + 1$, $x^3 + x + 1$ and $x^3 + x^2 + 1$.`, T`Comparing degrees in $x^{2^m} + x = \prod f$: $2^m = \sum_{d \mid m} d\,N_d$, with $N_d$ the number of primes of degree $d$.`],
            steps: [T`(a) Of the 16 degree-5 polynomials with constant term 1 (the middle four coefficients free), half have an odd number of terms: 8.`,
                T`(b) Degree 4: four survive the sieve, and one is $(x^2 + x + 1)^2 = x^4 + x^2 + 1$; three are prime: $x^4 + x + 1$, $x^4 + x^3 + 1$, $x^4 + x^3 + x^2 + x + 1$. Check: $16 = 1\cdot2 + 2\cdot1 + 4N_4$ gives $N_4 = 3$.`,
                T`(c) Degree 5: of the 8, two are $(x^2 + x + 1)(x^3 + x + 1) = x^5 + x^4 + 1$ and its reverse $x^5 + x + 1$; six are prime. Check: $32 = 2 + 5N_5$.`,
                T`(d) Degree 6: $64 = 1\cdot2 + 2\cdot1 + 3\cdot2 + 6N_6$, so $N_6 = 54/6 = 9$.`],
            changes: 'Problem 5.3 asks to list the prime polynomials of degrees 4 and 5 and to check the factorizations of x¹⁶ + x and x³² + x; here they are counted, with degree 6 added.',
            prereq: 'Polynomials over F₂; divisibility and remainders; prime (irreducible) polynomials.',
            idea: 'The factorization of x^(2^m) + x counts the prime polynomials of every degree at once.',
            verify: () => { const mod = (a, b) => { const db = 31 - Math.clz32(b); while (a && 31 - Math.clz32(a) >= db) a ^= b << (31 - Math.clz32(a) - db); return a; };
                const prime = p => { const d = 31 - Math.clz32(p); for (let q = 2; 31 - Math.clz32(q) <= d / 2; q++) if (!mod(p, q)) return false; return true; };
                const cnt = d => { let c = 0; for (let p = 1 << d; p < 2 << d; p++) if (prime(p)) c++; return c; };
                let s = 0; for (let p = 32; p < 64; p++) if (p & 1 && wt(p) % 2) s++; return [s, cnt(4), cnt(5), cnt(6)]; }}),
        Q('5.5', {title: 'Arithmetic in the field of 32 elements', minutes: '15–20 min',
            text: T`Build $\mathbb F_{32}$ as the binary polynomials of degree at most 4 with arithmetic modulo $g(x) = x^5 + x^2 + 1$, and let $\alpha = x$, so that $\alpha^5 = \alpha^2 + 1$. Every nonzero element is a power $\alpha^i$, $0 \le i \le 30$. Find the exponent $i$ for (a) $x^4 + x^3 + x$ and (b) $x^3 + x^2 + x$; find (c) the exponent of their product and (d) the product as a polynomial; (e) find the exponent of the multiplicative inverse of $x^2 + x + 1$, and (f) how many of the 31 nonzero elements are primitive (have order 31).`,
            parts: [bnum('(a) Exponent of x⁴ + x³ + x', 9, ''), bnum('(b) Exponent of x³ + x² + x', 12, ''), bnum('(c) Exponent of the product', 21, ''), bchoice('(d) The product', F32OPT, 'x⁴ + x³'), bnum('(e) Exponent of the inverse of x² + x + 1', 20, ''), bnum('(f) Primitive elements', 30, '')],
            hints: [T`Build the log table: multiply by $x$ each step and replace $x^5$ by $x^2 + 1$: $\alpha^5 = x^2 + 1$, $\alpha^6 = x^3 + x$, $\alpha^7 = x^4 + x^2$, …`, T`Then $\alpha^i\alpha^j = \alpha^{(i+j) \bmod 31}$ and $(\alpha^i)^{-1} = \alpha^{31 - i}$.`, T`Every nonzero element’s order divides 31, which is prime.`],
            steps: [T`The table runs $\alpha^8 = x^3 + x^2 + 1$, $\alpha^9 = x^4 + x^3 + x$, $\alpha^{10} = x^4 + 1$, $\alpha^{11} = x^2 + x + 1$, $\alpha^{12} = x^3 + x^2 + x$, …, $\alpha^{20} = x^3 + x^2$, $\alpha^{21} = x^4 + x^3$, …, $\alpha^{31} = 1$. So (a) 9 and (b) 12.`,
                T`(c) $\alpha^9\alpha^{12} = \alpha^{21}$, (d) which the table gives as $x^4 + x^3$. Multiplying out directly, $(x^4 + x^3 + x)(x^3 + x^2 + x) = x^7 + x^5 + x^4 + x^3 + x^2$, and reducing with $x^5 = x^2 + 1$ gives the same.`,
                T`(e) $x^2 + x + 1 = \alpha^{11}$, so its inverse is $\alpha^{20} = x^3 + x^2$: indeed $\alpha^{11}\alpha^{20} = \alpha^{31} = 1$.`,
                T`(f) Only 1 has order 1; every other nonzero element has order 31, so all 30 are primitive, and any of them, $x$ included, generates the field.`],
            changes: 'Problem 5.5 asks to build the field and its log table and to discuss multiplication; here the table is used for a product, an inverse and a count.',
            prereq: 'Polynomial arithmetic modulo a prime polynomial; the multiplicative group of a finite field is cyclic.',
            idea: 'A log table turns multiplication in a finite field into addition of exponents modulo 31.',
            verify: () => { const mul = (a, b) => { let r = 0; for (let i = 0; i < 5; i++) if (b >> i & 1) r ^= a << i; for (let i = 8; i >= 5; i--) if (r >> i & 1) r ^= 0b100101 << (i - 5); return r; };
                const pw = [1]; for (let i = 1; i < 31; i++) pw.push(mul(pw[i - 1], 2)); const lg = x => pw.indexOf(x);
                const p = mul(0b11010, 0b01110); let inv = 1; while (mul(0b00111, inv) !== 1) inv++;
                const order = x => { let y = x, k = 1; while (y !== 1) { y = mul(y, x); k++; } return k; }; let prim = 0; for (let x = 1; x < 32; x++) if (order(x) === 31) prim++;
                return [lg(0b11010), lg(0b01110), lg(p), POLY(p), lg(inv), prim]; }}),
        Q('5.7', {title: 'Weights in MDS codes', level: 3, minutes: '15–20 min',
            text: T`In an $(n, k, d)$ linear MDS code over $\mathbb F_q$, with $d = n - k + 1$, there are $q - 1$ codewords of weight $d$ on every set of $d$ coordinates, so $N_d = (q - 1)\binom nd$, and (problem 5.6) $N_{d+1} = \binom{n}{d+1}(q-1)(q-d)$. Find (a) $N_3$ for the $(4, 2, 3)$ tetracode over $\mathbb F_3$, and (b) $N_2$ and (c) $N_3$ for the $(3, 2, 2)$ zero-sum code over $\mathbb F_3$. For the $(15, 11, 5)$ Reed–Solomon code over $\mathbb F_{16}$, find (d) $N_5$ and (e) $N_6$.`,
            parts: [bnum(T`(a) Tetracode $N_3$`, 8, ''), bnum(T`(b) Zero-sum $N_2$`, 6, ''), bnum(T`(c) Zero-sum $N_3$`, 2, ''), bnum(T`(d) RS $N_5$`, 15 * nCk(15, 5), ''), bnum(T`(e) RS $N_6$`, nCk(15, 6) * 15 * 11, '')],
            hints: [T`Fixing $k$ coordinates of an MDS code fixes the codeword, so any $k - 1$ zeros and one more free coordinate leave a one-dimensional family: $q - 1$ words of weight exactly $d$.`, T`$N_{d+1}$: on $d + 1$ coordinates there are $q^2 - 1$ nonzero words, of which $\binom{d+1}{d}(q-1)$ have weight $d$.`],
            steps: [T`(a) Tetracode: $N_3 = 2\binom43 = 8$: every nonzero word has weight 3, since $N_4 = \binom44\cdot2\cdot(3-3) = 0$. Its words are $0000, 1110, 2220, 0121, 1201, 2011, 0212, 1022, 2102$.`,
                T`(b) $N_2 = 2\binom32 = 6$ and (c) $N_3 = \binom33\cdot2\cdot(3-2) = 2$: the words are $000, 111, 222, 012, 120, 201, 021, 102, 210$, so a zero-sum code over $\mathbb F_3$, unlike the binary one, has odd-weight words.`,
                T`(d) $N_5 = 15\binom{15}{5} = 15\cdot3003 = ${g(15 * 3003, 6)}$; (e) $N_6 = \binom{15}{6}\cdot15\cdot11 = 5005\cdot165 = ${g(5005 * 165, 7)}$. Since $N_{d+1} \ge 0$ needs $d \le q$, no MDS code has $q < d < n$; the only binary MDS codes are the trivial ones.`],
            changes: 'Problems 5.6 and 5.7 ask to derive N_{d+1} and to compute these counts for general n; here the counts are asked for the course’s small codes, with a (15, 11, 5) Reed–Solomon code added.',
            prereq: 'Linear codes over finite fields; MDS codes (d = n − k + 1); binomial coefficients.',
            idea: 'In an MDS code every set of k coordinates is an information set, which fixes how many words of each low weight there are.',
            verify: () => { const T4 = spanq([[1, 1, 1, 0], [0, 1, 2, 1]], 3), Z3 = spanq([[1, 1, 1], [0, 1, 2]], 3);
                const A = (n, k, q, w) => { const d = n - k + 1; let s = 0; for (let j = 0; j <= w - d; j++) s += (j % 2 ? -1 : 1) * nCk(w, j) * (q ** (w - d + 1 - j) - 1); return nCk(n, w) * s; }; // MDS weight enumerator
                return [T4.filter(w => wq(w) === 3).length, Z3.filter(w => wq(w) === 2).length, Z3.filter(w => wq(w) === 3).length, A(15, 11, 16, 5), A(15, 11, 16, 6)]; }}),
    ]);

    /* ---------------- Problem set 6: the Viterbi algorithm ---------------- */
    const R8 = [0.1, -1.0, -0.7, 0.8, 1.1, 0.3, -0.9, 0.5];
    chapter('mit6451', {slug: 'ps6', title: 'Problem set 6', word: 'problem', url: url('ps6'), topic: 'infotheory', level: 2, from: FROM, minutes: '15–20 min'}, [
        Q('6.6', {title: 'Viterbi decoding of a parity-check code',
            text: T`An $(8, 7, 2)$ single-parity-check code has a two-state trellis whose state is the running parity. Its bits are sent as 2-PAM, $0 \to +1$ and $1 \to -1$, and the received sequence is $\mathbf r = (0.1, -1.0, -0.7, 0.8, 1.1, 0.3, -0.9, 0.5)$. Run the Viterbi algorithm with branch metric $+r_j$ for $y_j = 0$ and $-r_j$ for $y_j = 1$, keeping the larger total. Find (a) the metric of the survivor into state 0 (even parity so far) after four symbols, (b) the metric of the final survivor, and (c) the decoded codeword. (d) Wagner decoding makes hard decisions and, if the parity fails, flips the least reliable one: which position (1 to 8) does it flip?`,
            parts: [bnum('(a) State-0 metric after four symbols', 2.6, ''), bnum('(b) Final metric', 5.2, ''), bchoice('(c) Decoded codeword', ['01100010', '11100010', '01100011', '01110010'], '11100010'), bnum('(d) Position flipped', 1, '')],
            hints: [T`Maximizing $\sum_j r_js(y_j)$ is the same as minimizing $\|\mathbf r - s(\mathbf y)\|^2$, since all codewords have the same energy.`, T`At each time, each state has two entering paths (from the same and the other parity); keep the one with the larger total.`, T`Hard decisions: $y_j = 0$ where $r_j > 0$.`],
            steps: [T`Time 1: state 0 (path 0) has $+0.1$, state 1 (path 1) $-0.1$. Time 2: into state 0, $00$ gives $-0.9$ and $11$ gives $+0.9$: keep $11$. Into state 1, $01$ gives $1.1$.`,
                T`Time 3: $011$ into state 0 with 1.8, $111$ into state 1 with 1.6. Time 4: (a) $0110$ into state 0 with $1.8 + 0.8 = 2.6$; $1110$ into state 1 with 2.4.`,
                T`Times 5–6 add $1.1 + 0.3$ to both. Time 7: $1110001$ into state 0 with 4.7, $0110001$ into state 1 with 4.9. Time 8 must end in state 0: $11100010$ with $4.7 + 0.5 = 5.2$ (b), against $4.9 - 0.5 = 4.4$ for the other.`,
                T`(c) $11100010$. (d) Hard decisions give $01100010$, of odd weight; the least reliable symbol is $r_1 = 0.1$, so Wagner flips position 1 and gets the same codeword with far less work. The two survivors always differ only in the least reliable position so far.`],
            changes: 'Problem 6.6 asks for the decoding in words and a comparison with Wagner decoding; here the metrics, the decision and the flipped position are asked.',
            prereq: 'The Viterbi algorithm on a trellis; 2-PAM; single-parity-check codes.',
            idea: 'For a parity-check code the Viterbi survivors differ only in the least reliable symbol, which is why Wagner decoding is optimal.',
            verify: () => { const met = (bits, n) => bits.slice(0, n).reduce((s, b, j) => s + (b ? -R8[j] : R8[j]), 0); let a = -Infinity, b = -Infinity, best = null;
                for (let x = 0; x < 256; x++) { const bits = Array.from({length: 8}, (_, j) => x >> 7 - j & 1);
                    if (bits.slice(0, 4).reduce((s, v) => s + v, 0) % 2 === 0) a = Math.max(a, met(bits, 4));
                    if (wt(x) % 2 === 0 && met(bits, 8) > b) { b = met(bits, 8); best = bits.join(''); } }
                const abs = R8.map(Math.abs); return [a, b, best, abs.indexOf(Math.min(...abs)) + 1]; }}),
    ]);

    /* ---------------- Problem set 7: trellis complexity ---------------- */
    const RSN = 15, RSK = 11, RSST = t => 16 ** Math.min(t, RSN - t, RSK, RSN - RSK);
    const KMAX8 = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 3, 4, 5, 5, 6, 7, 8, 9, 10, 11, 12];
    const MUD = Array.from({length: 25}, (_, t) => 2 ** (12 - KMAX8[t] - KMAX8[24 - t]));
    const TOG = [[1, 8], [2, 15], [3, 14], [5, 12], [9, 16]]; // spans of the (16, 5, 8) trellis-oriented generators
    const togState = t => TOG.filter(([s, e]) => s <= t && t < e).length, togBranch = j => TOG.filter(([s, e]) => s <= j && j <= e).length;
    let TOGS = 0, TOGB = 0; for (let t = 0; t <= 16; t++) TOGS += 2 ** togState(t); for (let j = 1; j <= 16; j++) TOGB += 2 ** togBranch(j);
    chapter('mit6451', {slug: 'ps7', title: 'Problem set 7', word: 'problem', url: url('ps7'), topic: 'infotheory', level: 3, from: FROM, minutes: '15–25 min'}, [
        Q('7.1', {title: 'The central state space of Reed–Muller trellises',
            text: T`Split the coordinates of RM$(r, m)$ into a first half (the past) and a second half (the future). With the $|\mathbf u|\mathbf u + \mathbf v|$ construction, the past and future subcodes are both RM$(r-1, m-1)$ and the projections are both RM$(r, m-1)$, so the minimal trellis’s central state space has dimension $\dim S = \dim\text{RM}(r, m-1) - \dim\text{RM}(r-1, m-1)$. Find $\dim S$ for (a) the $(16, 11, 4)$ code, (b) the $(32, 16, 8)$ code and (c) the $(32, 6, 16)$ code; (d) how many states the $(32, 16, 8)$ code’s minimal trellis has at its centre; and (e) $\dim S$ at the centre of the $(64, 22, 16)$ code.`,
            parts: [bnum('(a) (16, 11, 4)', kRM(2, 3) - kRM(1, 3), ''), bnum('(b) (32, 16, 8)', kRM(2, 4) - kRM(1, 4), ''), bnum('(c) (32, 6, 16)', kRM(1, 4) - kRM(0, 4), ''), bnum('(d) States at the centre of (32, 16, 8)', 2 ** (kRM(2, 4) - kRM(1, 4)), ''), bnum('(e) (64, 22, 16)', kRM(2, 5) - kRM(1, 5), '')],
            hints: [T`$\dim S = \dim C|_\mathcal{P} - \dim C_\mathcal{P}$: the projection on the past less the subcode living entirely in the past.`, T`The $(16, 11, 4)$ code is RM(2, 4): its halves give $(8, 7, 2)$ and $(8, 4, 4)$.`, T`States $= 2^{\dim S}$.`],
            steps: [T`(a) RM(2, 4): $\dim(8, 7, 2) - \dim(8, 4, 4) = 7 - 4 = 3$.`,
                T`(b) RM(2, 5): $\dim(16, 11, 4) - \dim(16, 5, 8) = 11 - 5 = 6$. (c) RM(1, 5): $\dim(16, 5, 8) - \dim(16, 1, 16) = 4$.`,
                T`(d) $2^6 = 64$ states at the centre of the $(32, 16, 8)$ trellis.`,
                T`(e) RM(2, 6): $\dim(32, 16, 8) - \dim(32, 6, 16) = 10$, or 1024 states. Repetition and parity-check codes always give $\dim S = 1$.`],
            changes: 'Problem 7.1 asks to show the subcode and projection structure and to tabulate dim S for all lengths up to 32; here five values are asked, with the (64, 22, 16) code added.',
            prereq: T`Trellis state spaces: $\dim S = \dim C|_\mathcal{P} - \dim C_\mathcal{P}$; Reed–Muller codes and the $|\mathbf u|\mathbf u + \mathbf v|$ construction.`,
            idea: 'The state space at a cut counts what the past must tell the future: the past projection modulo the past subcode.',
            verify: () => { const sdim = (G, t) => rank2(cols(G, 0, t)) + rank2(cols(G, t, G[0].length)) - rank2(G), c = sdim(rmGen(2, 5), 16);
                return [sdim(rmGen(2, 4), 8), c, sdim(rmGen(1, 5), 16), 2 ** c, sdim(rmGen(2, 6), 32)]; }}),
        Q('7.3', {title: 'A minimal trellis for the (16, 5, 8) code',
            text: T`The $(16, 5, 8)$ Reed–Muller code has the trellis-oriented generator matrix with rows $1111111100000000$, $0101010110101010$, $0011001111001100$, $0000111111110000$ and $0000000011111111$. Each generator is active from the start of its span up to its end. Find (a) the dimension of the minimal trellis’s state space at the centre (after 8 symbols), (b) the largest number of states at any time, (c) the number of states summed over the 17 times 0 to 16, and (d) the number of branches summed over the 16 symbols.`,
            parts: [bnum('(a) Centre dimension', togState(8), ''), bnum('(b) Most states', 2 ** Math.max(...Array.from({length: 17}, (_, t) => togState(t))), ''), bnum('(c) Total states', TOGS, ''), bnum('(d) Total branches', TOGB, '')],
            hints: [T`The spans start at symbols $1, 2, 3, 5, 9$ and end at $8, 12, 14, 15, 16$, all different: the matrix is trellis-oriented.`, T`State dimension at time $t$: the generators with start $\le t <$ end. Branch dimension at symbol $j$: the generators with start $\le j \le$ end.`],
            steps: [T`State dimensions for $t = 0, \dots, 16$: $0, 1, 2, 3, 3, 4, 4, 4, 3, 4, 4, 4, 3, 3, 2, 1, 0$. (a) 3 at the centre, matching $\dim(8, 4, 4) - \dim(8, 1, 8)$. (b) At most $2^4 = 16$ states.`,
                T`(c) $1 + 2 + 4 + 8 + 8 + 16\cdot3 + 8 + 16\cdot3 + 8 + 8 + 4 + 2 + 1 = ${TOGS}$ states.`,
                T`(d) Branch dimensions $1, 2, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 3, 3, 2, 1$ give $${TOGB}$ branches. Both profiles meet the Muder bound, so no $(16, 5, 8)$ code has a smaller trellis.`],
            changes: 'Problem 7.3 asks to find the trellis-oriented matrix and the two profiles; here the matrix is given and the profiles are asked through their key values and totals.',
            prereq: 'Trellis-oriented generator matrices; state and branch complexity profiles.',
            idea: 'With distinct starts and ends, counting the active generators at each time reads the minimal trellis off the matrix.',
            verify: () => { const s = stateDims(rmGen(1, 4)), b = branchDims(rmGen(1, 4)); return [s[8], 2 ** Math.max(...s), s.reduce((a, x) => a + 2 ** x, 0), b.reduce((a, x) => a + 2 ** x, 0)]; }}),
        Q('7.5', {title: 'MDS trellises and the Wolf bound', level: 2, minutes: '10–15 min',
            text: T`In a linear $(n, k, d = n - k + 1)$ MDS code over $\mathbb F_q$ the trellis-oriented generators all have span $d$, each starting one place after the last, so the minimal trellis has $q^{\min(t,\,n-t,\,k,\,n-k)}$ states at time $t$: the most any linear $(n, k)$ code over $\mathbb F_q$ can need (the Wolf bound). For the $(15, 11, 5)$ Reed–Solomon code over $\mathbb F_{16}$, find the number of states (a) at time $t = 2$ and (b) at its largest, and (c) the number of states summed over $t = 0, \dots, 15$. (d) What does the Wolf bound allow at most for any binary $(24, 12)$ code?`,
            parts: [bnum('(a) At t = 2', RSST(2), ''), bnum('(b) Most states', RSST(7), ''), bnum('(c) Total states', Array.from({length: 16}, (_, t) => RSST(t)).reduce((a, x) => a + x, 0), ''), bnum('(d) Wolf bound, binary (24, 12)', 2 ** 12, '')],
            hints: [T`The profile climbs by a factor $q$ per step from both ends and flattens at $q^{\min(k, n-k)}$.`, T`Here $n - k = 4$, so it flattens at $16^4$.`],
            steps: [T`(a) $16^2 = 256$. (b) $16^{\min(11, 4)} = 16^4 = ${RSST(7)}$ for $4 \le t \le 11$.`,
                T`(c) $2(1 + 16 + 256 + 4096) + 8\cdot65536 = ${Array.from({length: 16}, (_, t) => RSST(t)).reduce((a, x) => a + x, 0)}$ states.`,
                T`(d) $2^{\min(12, 12)} = 4096$. The Muder bound of problem 7.6 shows a $(24, 12, 8)$ code can do with 512.`],
            changes: 'Problem 7.5 asks to prove the form of the generator matrix and the Wolf bound; here the profile is evaluated for a Reed–Solomon code.',
            prereq: 'Trellis state spaces; MDS and Reed–Solomon codes.',
            idea: 'MDS codes pack their generators as tightly as possible, which makes their trellises as large as any code’s can be.',
            verify: () => { const prof = (n, k) => Array.from({length: n + 1}, (_, t) => { let c = 0; for (let i = 0; i < k; i++) if (i < t && t <= i + n - k) c++; return c; });
                const rs = prof(RSN, RSK).slice(0, 16); return [16 ** rs[2], 16 ** Math.max(...rs), rs.reduce((a, x) => a + 16 ** x, 0), 2 ** Math.max(...prof(24, 12))]; }}),
        Q('7.6', {title: 'Muder bounds for the Golay code',
            text: T`The largest dimension of a binary linear code of length $n$ with $d \ge 8$ is $k_{\max}(n) = 0$ for $n \le 7$, then $1, 1, 1, 1, 2, 2, 3, 4, 5, 5, 6, 7, 8, 9, 10, 11, 12$ for $n = 8, \dots, 24$. In a minimal trellis for a $(24, 12, 8)$ code (a Golay code), the past and future subcodes at time $t$ are codes with $d \ge 8$ and lengths $t$ and $24 - t$, so the state dimension is at least $12 - k_{\max}(t) - k_{\max}(24 - t)$: the Muder bound. Find the least possible number of states (a) at the centre, $t = 12$, (b) at $t = 11$ and (c) at the largest, and (d) the least possible number of states summed over $t = 0, \dots, 24$.`,
            parts: [bnum('(a) At t = 12', MUD[12], ''), bnum('(b) At t = 11', MUD[11], ''), bnum('(c) Largest', Math.max(...MUD), ''), bnum('(d) Total', MUD.reduce((a, x) => a + x, 0), '')],
            hints: [T`At $t = 12$ both subcodes have length 12, so each has dimension at most 2.`, T`At $t = 11$: lengths 11 and 13, dimensions at most 1 and 2.`],
            steps: [T`(a) $12 - 2 - 2 = 8$: $2^8 = 256$ states. (b) $12 - 1 - 2 = 9$: 512 states, more than at the centre.`,
                T`The whole bound runs $1, 2, 4, 8, 16, 32, 64, 128, 64, 128, 256, 512, 256, 512, 256, 128, 64, 128, 64, 32, 16, 8, 4, 2, 1$. (c) Its largest value is 512; (d) the sum is ${MUD.reduce((a, x) => a + x, 0)}.`,
                T`A standard ordering of the Golay code meets this bound at every time, far below the Wolf bound of 4096.`],
            changes: 'Problem 7.6 asks to show the whole state and branch profiles; here key values and the total of the state profile are asked.',
            prereq: 'Trellis state spaces; past and future subcodes; best known code dimensions.',
            idea: 'The best possible past and future subcodes put a floor under every state space of a trellis.',
            verify: () => { const ends = []; for (let n = 1; n <= 24; n++) if (KMAX8[n] > KMAX8[n - 1]) ends.push(n); const starts = ends.map(e => 25 - e);
                const st = Array.from({length: 25}, (_, t) => 2 ** (starts.filter(s => s <= t).length - ends.filter(e => e <= t).length)); // spans read from k_max, counted at each time
                return [st[12], st[11], Math.max(...st), st.reduce((a, x) => a + x, 0)]; }}),
    ]);

    /* ---------------- Problem set 9: BCJR and iterative decoding on the erasure channel ---------------- */
    const TH = R8.map(Math.tanh), EXT = k => TH.reduce((p, t, j) => j === k ? p : p * t, 1);
    const APP0 = k => { const i0 = 1 / (1 + Math.exp(-2 * R8[k])), e0 = (1 + EXT(k)) / 2; return i0 * e0 / (i0 * e0 + (1 - i0) * (1 - e0)); };
    const FP = (() => { let q = 1; for (let i = 0; i < 400; i++) q = 1 - (1 - 0.45 * q * q) ** 5; return q; })();
    const pLD = x => (1 - (1 - x) ** 0.2) / (x * x), XLD = golden(pLD, 0.3, 0.99), PLD = pLD(XLD);
    chapter('mit6451', {slug: 'ps9', title: 'Problem set 9', word: 'problem', url: url('ps9'), topic: 'infotheory', level: 3, from: FROM, minutes: '15–25 min'}, [
        Q('8.3', {title: 'BCJR decoding of a parity-check code', level: 4, minutes: '25–35 min',
            text: T`The $(8, 7, 2)$ single-parity-check code is sent over a discrete-time AWGN channel with inputs $\pm1$ ($0 \to +1$, $1 \to -1$) and noise variance $\sigma^2 = 1$, and $\mathbf r = (0.1, -1.0, -0.7, 0.8, 1.1, 0.3, -0.9, 0.5)$ is received. The intrinsic probability of symbol $Y_k$ is $p(Y_k = 0 \mid r_k) = e^{r_k}/(e^{r_k} + e^{-r_k})$, and the BCJR (sum-product) algorithm on the two-state trellis combines it with the extrinsic information from all the other symbols. Find (a) $p(Y_0 = 0 \mid r_0)$, (b) the extrinsic probability $\varepsilon_0(0)$ that $Y_0 = 0$ given $r_1, \dots, r_7$, (c) the a posteriori probability $p(Y_0 = 0 \mid \mathbf r)$, and (d) $p(Y_5 = 0 \mid \mathbf r)$. (e) The max-product (Viterbi) algorithm finds the most likely codeword instead: what does it decide for $Y_0$?`,
            parts: [bnum(T`(a) $p(Y_0 = 0 \mid r_0)$`, 1 / (1 + Math.exp(-2 * R8[0])), ''), bnum(T`(b) $\varepsilon_0(0)$`, (1 + EXT(0)) / 2, ''), bnum(T`(c) $p(Y_0 = 0 \mid \mathbf r)$`, APP0(0), ''), bnum(T`(d) $p(Y_5 = 0 \mid \mathbf r)$`, APP0(5), ''), bchoice(T`(e) Max-product decision for $Y_0$`, ['0', '1'], '1')],
            hints: [T`In the Hadamard (difference) form, a probability pair $\{p_0, p_1\}$ becomes $I = p_0 - p_1$; for the intrinsic pair $I_k = \tanh(r_k/\sigma^2)$.`, T`A zero-sum (parity) constraint multiplies the differences: the extrinsic difference for $Y_0$ is $E_0 = \prod_{k=1}^{7}I_k$, and $\varepsilon_0(0) = (1 + E_0)/2$.`, T`The a posteriori pair is the normalized product of intrinsic and extrinsic: $p(Y_0 = 0 \mid \mathbf r) \propto \iota_0(0)\,\varepsilon_0(0)$.`],
            steps: [T`(a) $p(Y_0 = 0 \mid r_0) = 1/(1 + e^{-0.2}) = ${g(1 / (1 + Math.exp(-0.2)))}$.`,
                T`(b) $I_k = \tanh r_k$: $${TH.slice(1).map(t => g(t, 3)).join(',\\ ')}$. Their product is $E_0 = ${g(EXT(0))}$, so $\varepsilon_0(0) = ${g((1 + EXT(0)) / 2)}$: seven noisy symbols say almost nothing about $Y_0$.`,
                T`(c) $\dfrac{${g(1 / (1 + Math.exp(-0.2)))}\cdot${g((1 + EXT(0)) / 2)}}{${g(1 / (1 + Math.exp(-0.2)))}\cdot${g((1 + EXT(0)) / 2)} + ${g(1 - 1 / (1 + Math.exp(-0.2)))}\cdot${g((1 - EXT(0)) / 2)}} = ${g(APP0(0))}$: still above 1/2.`,
                T`(d) For $Y_5$: $E_5 = ${g(EXT(5))}$, and with $p(Y_5 = 0 \mid r_5) = ${g(1 / (1 + Math.exp(-0.6)))}$ the a posteriori probability is $${g(APP0(5))}$. Every symbol’s APP sits close to its intrinsic value, so bitwise decisions give $01100010$, which is not a codeword.`,
                T`(e) The max-product algorithm keeps only the best path, and the most likely codeword is $11100010$ (problem 6.6): it decides $Y_0 = 1$. BCJR minimizes the bit error probability; Viterbi minimizes the word error probability.`],
            changes: 'Problem 8.3 (revised, on problem set 9) asks for the APP vector of every symbol and a complexity comparison; here four of the probabilities and the max-product decision are asked. The solution’s intrinsic table prints 0.37 for p(Y₇ = 1 | r₇); it is 0.27.',
            prereq: 'The sum-product (BCJR) algorithm; a posteriori probabilities; the tanh rule for parity checks.',
            idea: 'A parity check passes on only the product of the other symbols’ reliabilities, which fades quickly when they are noisy.',
            verify: () => { let Z = 0, z0 = 0, z5 = 0, best = -Infinity, y0 = '';
                for (let x = 0; x < 256; x++) { if (wt(x) % 2) continue; const bits = Array.from({length: 8}, (_, j) => x >> j & 1), m = bits.reduce((s, b, j) => s + (b ? -R8[j] : R8[j]), 0), L = Math.exp(m);
                    Z += L; if (!bits[0]) z0 += L; if (!bits[5]) z5 += L; if (m > best) { best = m; y0 = String(bits[0]); } }
                let e0 = 0, ez = 0; for (let x = 0; x < 128; x++) { const bits = Array.from({length: 7}, (_, j) => x >> j & 1), L = Math.exp(bits.reduce((s, b, j) => s + (b ? -R8[j + 1] : R8[j + 1]), 0)); ez += L; if (wt(x) % 2 === 0) e0 += L; }
                return [Math.exp(0.1) / (Math.exp(0.1) + Math.exp(-0.1)), e0 / ez, z0 / Z, z5 / Z, y0]; }}),
        Q('9.2', {title: 'Where LDPC decoding gets stuck',
            text: T`A long regular $(d_\lambda = 3, d_\rho = 6)$ LDPC code is decoded iteratively on a binary erasure channel with erasure probability $p = 0.45$. The erasure probabilities of the messages obey $q_{\ell\to r} = p\,(q_{r\to\ell})^2$ (a bit node’s outgoing message is erased only if its channel bit and both other incoming messages are) and $q_{r\to\ell} = 1 - (1 - q_{\ell\to r})^5$ (a check’s outgoing message is erased unless all five other incoming messages are known). Starting from $q_{r\to\ell} = 1$, find (a) $q_{r\to\ell}$ after one full iteration, and the fixed point at which decoding gets stuck: (b) $q_{r\to\ell}$ and (c) $q_{\ell\to r}$, to six significant figures.`,
            parts: [{...bnum(T`(a) $q_{r\to\ell}$ after one iteration`, 1 - 0.55 ** 5, ''), tolerance: 1e-4}, {...bnum(T`(b) $q_{r\to\ell}$ at the fixed point`, FP, ''), tolerance: 1e-5}, {...bnum(T`(c) $q_{\ell\to r}$ at the fixed point`, 0.45 * FP * FP, ''), tolerance: 1e-5}],
            hints: [T`One iteration: $q_{\ell\to r} = 0.45\cdot1^2 = 0.45$, then $q_{r\to\ell} = 1 - 0.55^5$.`, T`Keep iterating; the values fall quickly at first and then creep toward the fixed point, where $x = 1 - (1 - 0.45x^2)^5$.`],
            steps: [T`(a) $q_{\ell\to r} = 0.45$, so $q_{r\to\ell} = 1 - 0.55^5 = ${g(1 - 0.55 ** 5, 6)}$.`,
                T`Next: $q_{\ell\to r} = 0.45\cdot${g(1 - 0.55 ** 5, 6)}^2 = ${g(0.45 * (1 - 0.55 ** 5) ** 2, 6)}$, $q_{r\to\ell} = ${g(1 - (1 - 0.45 * (1 - 0.55 ** 5) ** 2) ** 5, 6)}$, and so on, slower each time.`,
                T`After 15–30 iterations nothing moves: (b) $q_{r\to\ell} = ${g(FP, 6)}$ and (c) $q_{\ell\to r} = ${g(0.45 * FP * FP, 6)}$. Here the two EXIT curves cross, so a third of the messages stay erased however long the decoder runs: $p = 0.45$ is above this code’s threshold.`],
            changes: 'Problem 9.2 asks for a simulation and about how many iterations it takes; here the first step and the fixed point are asked.',
            prereq: 'Iterative (sum-product) decoding on the erasure channel; density evolution for regular LDPC codes.',
            idea: 'On the erasure channel, density evolution reduces to one equation, and decoding stalls at its largest fixed point.',
            verify: () => { const h = x => 1 - (1 - 0.45 * x * x) ** 5 - x, x = bis(h, 0.85, 0.95); return [1 - (1 - 0.45) ** 5, x, 0.45 * x * x]; }}),
        Q('9.3', {title: 'The iterative decoding threshold', level: 4, minutes: '20–30 min',
            text: T`For the same regular $(3, 6)$ LDPC code on an erasure channel with erasure probability $p$, one full iteration maps $x = q_{r\to\ell}$ to $1 - (1 - px^2)^5$, and decoding fails when this map has a fixed point in $0 < x < 1$. Find (a) the threshold $p^*$, the smallest $p$ for which it has one, to three significant figures, and (b) the value of $x$ where the curve first touches the line $y = x$. (c) The code has rate 1/2 and the channel’s capacity is $1 - p$: what fraction of the capacity does the code reach at $p^*$?`,
            parts: [{...bnum('(a) Threshold', PLD, ''), tolerance: 2e-3}, bnum('(b) Touching point', XLD, ''), bnum('(c) Fraction of capacity', 0.5 / (1 - PLD), '')],
            hints: [T`Solve the fixed-point equation for $p$: $p(x) = \dfrac{1 - (1 - x)^{1/5}}{x^2}$; the threshold is the smallest value of $p(x)$ on $0 < x < 1$.`, T`At the threshold the curve is tangent to the line: it meets it with slope 1.`],
            steps: [T`(a) Minimizing $p(x)$ numerically: the minimum is $p^* = ${g(PLD)}$, (b) at $x = ${g(XLD)}$. Below $p^*$ the map lies below the line everywhere and the iteration slides down to 0; above it, the iteration stalls where the two meet.`,
                T`(c) $0.5/(1 - ${g(PLD)}) = ${g(0.5 / (1 - PLD))}$: the code works up to ${g(100 * 0.5 / (1 - PLD), 3)}% of capacity. A random rate-1/2 code with maximum-likelihood decoding would work up to $p = 0.5$; irregular LDPC codes close that gap.`],
            changes: 'Problem 9.3 asks to show that p* = 0.429… and to explain its significance; here the threshold, the touching point and the fraction of capacity are asked.',
            prereq: 'Density evolution for LDPC codes on the erasure channel; fixed points and tangency.',
            idea: 'The threshold of iterative decoding is where the decoder’s one-step map first touches the diagonal.',
            verify: () => { const ok = p => { let q = 1; for (let i = 0; i < 20000; i++) { q = 1 - (1 - p * q * q) ** 5; if (q < 1e-9) return true; } return false; };
                let lo = 0.40, hi = 0.45; for (let i = 0; i < 36; i++) { const m = (lo + hi) / 2; if (ok(m)) lo = m; else hi = m; }
                const slope = x => { const p = (1 - (1 - x) ** 0.2) / (x * x); return 10 * p * x * (1 - p * x * x) ** 4 - 1; }; // tangency: the map's slope is 1
                return [lo, bis(slope, 0.5, 0.95), 0.5 / (1 - lo)]; }}),
    ]);

    /* ---------------- Problem set 10: mod-2 lattices ---------------- */
    const lat = (n, k, d, Nd) => { const d2 = Math.min(d, 4), K = d < 4 ? 2 ** d * Nd : d > 4 ? 2 * n : 2 ** d * Nd + 2 * n; return {K, gc: d2 * 2 ** (-2 * (n - k) / n)}; };
    chapter('mit6451', {slug: 'ps10', title: 'Problem set 10', word: 'problem', url: url('ps10'), topic: 'modulation', level: 3, from: FROM, minutes: '15–25 min'}, [
        Q('10.1', {title: 'Lattices from binary codes',
            text: T`A binary linear $(n, k, d)$ code $C$ defines the mod-2 lattice $\Lambda_C = \{\mathbf x \in \mathbb Z^n : \mathbf x \equiv \mathbf c \bmod 2 \text{ for some } \mathbf c \in C\}$, with $d^2_{\min} = \min\{d, 4\}$, volume $V = 2^{n-k}$ per point and nominal coding gain $\gamma_c = d^2_{\min}/V^{2/n}$. Its kissing number is $K_{\min} = 2^dN_d$ if $d < 4$, $2n$ if $d > 4$, and $2^dN_d + 2n$ if $d = 4$, with $N_d$ the number of weight-$d$ codewords. For the $(8, 4, 4)$ code ($N_4 = 14$) find (a) $K_{\min}$ and (b) $\gamma_c$ in dB; (c) for the $(4, 3, 2)$ code, $\gamma_c$ in dB. For the $(16, 11, 4)$ extended Hamming code ($N_4 = 140$) find (d) $K_{\min}$ and (e) $\gamma_c$ in dB.`,
            parts: [bnum(T`(a) $K_{\min}$, (8, 4, 4)`, lat(8, 4, 4, 14).K, ''), bnum(T`(b) $\gamma_c$, (8, 4, 4)`, dB(lat(8, 4, 4, 14).gc), 'dB'), bnum(T`(c) $\gamma_c$, (4, 3, 2)`, dB(lat(4, 3, 2, 6).gc), 'dB'), bnum(T`(d) $K_{\min}$, (16, 11, 4)`, lat(16, 11, 4, 140).K, ''), bnum(T`(e) $\gamma_c$, (16, 11, 4)`, dB(lat(16, 11, 4, 140).gc), 'dB')],
            hints: [T`The shortest vectors are either $\pm2$ in one place (norm 4, $2n$ of them) or $\pm1$ on the support of a weight-$d$ codeword (norm $d$, $2^d$ sign choices each).`, T`$V^{2/n} = 2^{2(n-k)/n} = 2^\eta$, with $\eta$ the code’s redundancy in bits per two dimensions.`],
            steps: [T`(a) $2^4\cdot14 + 2\cdot8 = 224 + 16 = 240$: this lattice is a version of $E_8$. (b) $\eta = 1$, so $\gamma_c = 4/2 = 2$, or ${g(dB(2))} dB.`,
                T`(c) $d^2_{\min} = 2$ and $\eta = 1/2$: $\gamma_c = 2/\sqrt2 = \sqrt2$, or ${g(dB(Math.SQRT2))} dB, the same as for the $(4, 1, 4)$ code’s lattice ($4/2^{3/2}$): both are versions of $D_4$, with $K_{\min} = 24$.`,
                T`(d) $2^4\cdot140 + 32 = ${lat(16, 11, 4, 140).K}$. (e) $\eta = 10/16$: $\gamma_c = 4\cdot2^{-0.625} = ${g(lat(16, 11, 4, 140).gc)}$, or ${g(dB(lat(16, 11, 4, 140).gc))} dB. With $d^2_{\min}$ capped at 4 and $\eta > 0$, no mod-2 lattice beats $\gamma_c = 4$ (6.02 dB).`],
            changes: 'Problem 10.1 asks to derive these parameters and to show the gains of the D₄ and E₈ versions; here they are evaluated, with the (16, 11, 4) code added.',
            prereq: 'Lattices; minimum squared distance, kissing number, fundamental volume; nominal coding gain of a lattice.',
            idea: 'A binary code lifted mod 2 into the integers gives a dense lattice whose gain is the code’s distance traded against its redundancy.',
            verify: () => { const C8 = new Set(); const G = rmGen(1, 3).map(r => parseInt(r.join(''), 2)); for (let u = 0; u < 16; u++) { let w = 0; for (let i = 0; i < 4; i++) if (u >> i & 1) w ^= G[i]; C8.add(w); }
                let K8 = 0, v = new Array(8).fill(-2); for (let it = 0; it < 5 ** 8; it++) { let s = 0, par = 0; for (let j = 0; j < 8; j++) { s += v[j] * v[j]; par = par * 2 + (v[j] & 1); } if (s === 4 && C8.has(par)) K8++; for (let j = 0; j < 8; j++) { if (v[j] < 2) { v[j]++; break; } v[j] = -2; } }
                let d2 = 4; for (let x = 1; x < 16; x++) if (wt(x) % 2 === 0) d2 = Math.min(d2, wt(x)); // (4, 3, 2): ±1 on an even-weight support, or a single ±2
                let N4 = 0; for (let a = 0; a < 16; a++) for (let b = a + 1; b < 16; b++) for (let c = b + 1; c < 16; c++) if ((a ^ b ^ c) > c) N4++;
                return [K8, 10 * Math.log10(4 / 16 ** (2 / 8)), 10 * Math.log10(d2 / 2 ** (2 / 4)), 16 * N4 + 32, 10 * Math.log10(4 / 32 ** (2 / 16))]; }}),
    ]);

    /* ---------------- Exams ---------------- */
    const RC = P => P / 10 ** ((dB(UNC) - 6) / 10), CAP = P => 1e6 * Math.log2(1 + P / 1e6);
    chapter('mit6451', {slug: 'mt03', title: 'Midterm 2003', word: 'problem', url: url('midterm03'), topic: 'infotheory', level: 3, from: FROM, minutes: '20–30 min'}, [
        Q('M.1', {title: 'A feasibility study at 953 MHz',
            text: T`You may use the band from 953 to 954 MHz with signal power $P = 10^6$ power units, in additive white Gaussian noise of one-sided density $N_0 = 1$ unit per Hz. Assume ideal bandwidth-efficient modulation and brick-wall filters, and a target bit error rate of about $10^{-5}$, where uncoded 2-PAM needs $E_b/N_0 = 9.09$ (9.59 dB). Find (a) the Shannon limit on the data rate, (b) the highest rate with uncoded 2-PAM, and (c) the highest rate with the $(64, 22, 16)$ Reed–Muller code, whose effective coding gain at $10^{-5}$ is 6.0 dB. Now the power falls to $P = 10^5$: find (d) the Shannon limit, (e) the uncoded rate and (f) how many dB it lies below capacity, (g) the rate with the same Reed–Muller code and (h) how many dB that lies below capacity.`,
            parts: [bnum('(a) Capacity', CAP(1e6) / 1e3, 'kb/s'), bnum('(b) Uncoded rate', 1e6 / UNC / 1e3, 'kb/s'), bnum('(c) Coded rate', RC(1e6) / 1e3, 'kb/s'), bnum('(d) Capacity', CAP(1e5) / 1e3, 'kb/s'), bnum('(e) Uncoded rate', 1e5 / UNC / 1e3, 'kb/s'), bnum('(f) Uncoded shortfall', dB(CAP(1e5) / (1e5 / UNC)), 'dB'), bnum('(g) Coded rate', RC(1e5) / 1e3, 'kb/s'), bnum('(h) Coded shortfall', dB(CAP(1e5) / RC(1e5)), 'dB')],
            hints: [T`$W = 1$ MHz and $\text{SNR} = P/N_0W$; capacity is $W\log_2(1 + \text{SNR})$.`, T`With $E_b = P/R$, a required $E_b/N_0$ fixes the rate: $R = P/(N_0\cdot E_b/N_0)$.`, T`A 6.0 dB coding gain lowers the required $E_b/N_0$ to $9.59 - 6.0 = 3.59$ dB.`],
            steps: [T`(a) SNR $= 10^6/10^6 = 1$: $C = 10^6\log_22 = 1000$ kb/s, a spectral efficiency of 1 b/2D: the power-limited regime.`,
                T`(b) $R = 10^6/9.09 = ${g(1e6 / UNC / 1e3)}$ kb/s, 9.59 dB below capacity. (c) 3.59 dB is $${g(10 ** ((dB(UNC) - 6) / 10))}$, so $R = ${g(RC(1e6) / 1e3)}$ kb/s; at $\rho = 2\cdot22/64 = 0.6875$ b/2D that needs only ${g(RC(1e6) / 0.6875 / 1e3, 3)} kHz of the band.`,
                T`(d) SNR = 0.1: $C = 10^6\log_21.1 = ${g(CAP(1e5) / 1e3)}$ kb/s. (e) $R = 10^5/9.09 = ${g(1e5 / UNC / 1e3)}$ kb/s, (f) a factor ${g(CAP(1e5) / (1e5 / UNC))}, or ${g(dB(CAP(1e5) / (1e5 / UNC)))} dB, below capacity.`,
                T`(g) $R = ${g(RC(1e5) / 1e3)}$ kb/s, (h) a factor ${g(CAP(1e5) / RC(1e5), 3)}, or ${g(dB(CAP(1e5) / RC(1e5)))} dB, below capacity. A biorthogonal code cannot do better here: the $(256, 9, 128)$ code has $\gamma_c = 6.53$ dB but $K_b \approx 57$, about 5.3 dB effective.`],
            changes: 'The 2003 midterm’s problem M.1 asks part (f) for the best code introduced so far; here the (64, 22, 16) code, the course’s answer, is given. The course rounds the uncoded requirement to E_b/N₀ ≈ 9 and the rates to 110,000, 440,000, 11,000 and 44,000 b/s. For part (h) it gives “3.3 times (5.2 dB)”; 137.5/43.8 is 3.14, 4.97 dB. For part (f) its 11.2 dB uses the low-SNR approximation C ≈ (P/N₀)log₂e; with the exact capacity it is 10.97 dB.',
            prereq: T`Shannon capacity $W\log_2(1 + \text{SNR})$; $E_b/N_0$ and data rate; effective coding gain.`,
            idea: 'In the power-limited regime the data rate is the power divided by the required energy per bit, so every dB of coding gain is a dB of rate.',
            verify: () => { const cap = P => 1e6 * simpson(s => 1 / (1 + s), 0, P / 1e6, 2000) / Math.log(2), x = QinvNum(1e-5) ** 2 / 2, xc = x / 10 ** 0.6;
                return [cap(1e6) / 1e3, 1e6 / x / 1e3, 1e6 / xc / 1e3, cap(1e5) / 1e3, 1e5 / x / 1e3, 10 * Math.log10(cap(1e5) * x / 1e5), 1e5 / xc / 1e3, 10 * Math.log10(cap(1e5) * xc / 1e5)]; }}),
    ]);
    chapter('mit6451', {slug: 'mt05', title: 'Midterm 2005', word: 'problem', url: url('midterm005-1'), topic: 'infotheory', level: 2, from: FROM, minutes: '15–20 min'}, [
        Q('M.1', {title: 'Product codes',
            text: T`The product of binary linear codes $(n_1, k_1, d_1)$ and $(n_2, k_2, d_2)$ encodes a $k_2\times k_1$ array of bits by rows with the first code and then by columns with the second, giving an $(n_1n_2, k_1k_2, d_1d_2)$ code. Take both to be the $(8, 4, 4)$ Reed–Muller code. Find the product code’s (a) dimension, (b) minimum distance and (c) nominal coding gain $kd/n$ in dB, and (d) how many dB less that is than the nominal coding gain of the $(64, 22, 16)$ Reed–Muller code. (e) Decoding the rows optimally and then the columns from hard decisions can fail on an error of squared norm $(d_2/2)\,d_1\alpha^2$ instead of $d_1d_2\alpha^2$: how many dB does that two-step decoder lose? (f) Counting optimal decoding of a code with $k$ information bits as about $2^k$ operations, how many times cheaper is the two-step decoder, at $n_2 2^{k_1} + n_1 2^{k_2}$?`,
            parts: [bnum('(a) Dimension', 16, ''), bnum('(b) Minimum distance', 16, ''), bnum('(c) Nominal coding gain', dB(4), 'dB'), bnum('(d) Shortfall against RM(2, 6)', dB(5.5 / 4), 'dB'), bnum('(e) Two-step loss', dB(2), 'dB'), bnum('(f) Complexity ratio', 2 ** 16 / (8 * 16 + 8 * 16), '')],
            hints: [T`$k = k_1k_2$ and $d = d_1d_2$; the coding gain multiplies: $\gamma_c(C) = \gamma_c(C_1)\gamma_c(C_2)$.`, T`The $(64, 22, 16)$ code has $\gamma_c = 22\cdot16/64$.`, T`A column decoder for $d_2 = 4$ can be fooled by two wrong rows, each wrong by a codeword of weight $d_1$.`],
            steps: [T`(a) $k = 4\cdot4 = 16$ and (b) $d = 4\cdot4 = 16$: a $(64, 16, 16)$ code. (c) $\gamma_c = 16\cdot16/64 = 4 = 2\cdot2$, or ${g(dB(4))} dB.`,
                T`(d) RM(2, 6) has the same $n$ and $d$ but $k = 22$: $\gamma_c = 5.5$ (${g(dB(5.5))} dB), ${g(dB(5.5 / 4))} dB more. No product of shorter RM codes beats the RM code of the same length and distance.`,
                T`(e) $d_1d_2/\big((d_2/2)d_1\big) = 2$: the two-step decoder loses ${g(dB(2))} dB.`,
                T`(f) Optimal: $2^{16} = 65536$; two-step: $8\cdot2^4 + 8\cdot2^4 = 256$, ${g(2 ** 16 / 256)} times cheaper.`],
            changes: 'The 2005 midterm’s problem M.1 asks for proofs and comparisons in general; here they are evaluated for the (8, 4, 4) × (8, 4, 4) product, the example the course suggests.',
            prereq: NCG,
            idea: 'Product codes multiply distances and gains, and decode cheaply row by row and column by column, at a price in distance.',
            verify: () => { const G1 = rmGen(1, 3), rows = []; for (const a of G1) for (const b of G1) rows.push(a.flatMap(x => b.map(y => x & y)));
                const lo = rows.map(r => parseInt(r.slice(32).join(''), 2)), hi = rows.map(r => parseInt(r.slice(0, 32).join(''), 2)); let L = 0, H = 0, dmin = 64;
                for (let i = 1; i < 1 << 16; i++) { const j = 31 - Math.clz32(i & -i); L = (L ^ lo[j]) >>> 0; H = (H ^ hi[j]) >>> 0; dmin = Math.min(dmin, wt(L) + wt(H)); } // Gray-code walk through all 2^16 codewords
                const k = rank2(rows), d1 = Math.min(...Array.from({length: 15}, (_, u) => { const w = new Array(8).fill(0); G1.forEach((r, i) => { if ((u + 1) >> i & 1) r.forEach((b, j) => { w[j] ^= b; }); }); return w.reduce((s, b) => s + b, 0); }));
                return [k, dmin, 10 * Math.log10(k * dmin / 64), 10 * Math.log10(rank2(rmGen(2, 6)) * 16 / 64 / (k * dmin / 64)), 10 * Math.log10(d1 * d1 / (d1 / 2 * d1)), 2 ** k / (8 * 2 ** rank2(G1) * 2)]; }}),
    ]);
    /* F4 = {0, 1, α, α²} as 2-bit words 00, 01, 10, 11 (α² = α + 1): addition is XOR. */
    const F4MUL = (a, b) => a && b ? [1, 2, 3][([0, 0, 1, 2][a] + [0, 0, 1, 2][b]) % 3] : 0;
    chapter('mit6451', {slug: 'f02', title: 'Final 2002', word: 'problem', url: url('final02'), topic: 'infotheory', level: 4, from: FROM, minutes: '25–35 min'}, [
        Q('F.1', {title: 'A convolutional code over F₄ and its binary images',
            text: T`A rate-1/2 convolutional code over $\mathbb F_4 = \{0, 1, \alpha, \alpha^2\}$, with $\alpha^2 = \alpha + 1$, has input $u_k \in \mathbb F_4$ and outputs $y_{1k} = u_k + u_{k-1}$ and $y_{2k} = \alpha u_k + \alpha^2u_{k-1}$, so $\mathbf g(D) = (1 + D, \alpha + \alpha^2D)$. Find (a) its free Hamming distance over $\mathbb F_4$ and (b) the number of minimum-weight code sequences starting at a given time. Its binary image maps each output symbol to two bits ($0 \to 00$, $1 \to 01$, $\alpha \to 10$, $\alpha^2 \to 11$), a rate-2/4 binary code: find (c) its free distance and (d) its nominal coding gain $d_\text{free}k/n$ in dB. Mapping each symbol instead to a word of the $(3, 2, 2)$ parity-check code ($0 \to 000$, $1 \to 011$, $\alpha \to 101$, $\alpha^2 \to 110$) gives a rate-2/6 code with $K_b = 3/2$ nearest neighbours per bit: find (e) its free distance and (f) its effective coding gain in dB by the rule of thumb.`,
            parts: [bnum('(a) Free distance over F₄', 4, ''), bnum('(b) Minimum-weight sequences', 3, ''), bnum('(c) Binary image free distance', 5, ''), bnum('(d) Its nominal coding gain', dB(5 / 2), 'dB'), bnum('(e) Parity-check image free distance', 8, ''), bnum('(f) Its effective coding gain', dB(8 / 3) - 0.2 * Math.log2(1.5), 'dB')],
            hints: [T`The encoder has 4 states (the previous input). A path leaves state 0 with output $(u, \alpha u)$ and returns with $(u', \alpha^2u')$: weight 2 each way, and the branches in between have weight at least 1.`, T`The binary image of $u = \alpha$ is $(\alpha, \alpha^2)$ then $(\alpha, 1)$: $1011\ 1001$, weight 5.`, T`Every nonzero symbol maps to a parity-check word of weight 2, so the weights simply double.`, THUMB],
            steps: [T`(a) $\mathbf g(D)$ itself has weight 4, and any longer path adds weight in the middle: $d_\text{free} = 4$. (b) Only $\mathbf g$, $\alpha\mathbf g$ and $\alpha^2\mathbf g$ reach it: $K_{\min} = 3$.`,
                T`(c) The impulse responses to $\alpha$ and to 1 have binary weight 5, their sum 6, and longer paths more: $d_\text{free} = 5$. (d) $\gamma_c = 5\cdot2/4 = 2.5$, or ${g(dB(2.5))} dB, and $K_b = 1$: exactly as good as the best rate-1/2 four-state binary code.`,
                T`(e) $2\cdot4 = 8$. (f) $\gamma_c = 8\cdot2/6 = 8/3$ (${g(dB(8 / 3))} dB), less $0.2\log_2 1.5 = ${g(0.2 * Math.log2(1.5))}$ dB: about ${g(dB(8 / 3) - 0.2 * Math.log2(1.5))} dB, the same nominal gain as the best rate-1/3 four-state binary code with half its error coefficient.`],
            changes: 'The 2002 final’s problem F.1 also asks to show linearity, draw a trellis section and check that the encoder is noncatastrophic; here the distances and gains are asked. The course rounds part (f) to 4.15 dB.',
            prereq: 'Convolutional codes and trellises; free distance; arithmetic in F₄; nominal and effective coding gain.',
            idea: 'A code over F₄ can be read as a binary code in several ways, and a good binary map can preserve or even double its distance.',
            verify: () => { let dq = 99, nq = 0, db = 99, ds = 99; const spw = [0, 2, 2, 2];
                for (let L = 1; L <= 5; L++) for (let c = 0; c < 4 ** L; c++) { const u = Array.from({length: L}, (_, i) => Math.floor(c / 4 ** i) % 4); if (!u[0] || !u[L - 1]) continue;
                    let wqq = 0, wb = 0, ws = 0; for (let t = 0; t <= L; t++) { const a = t < L ? u[t] : 0, p = t ? u[t - 1] : 0, y1 = a ^ p, y2 = F4MUL(2, a) ^ F4MUL(3, p);
                        wqq += (y1 ? 1 : 0) + (y2 ? 1 : 0); wb += wt(y1) + wt(y2); ws += spw[y1] + spw[y2]; }
                    if (wqq < dq) { dq = wqq; nq = 0; } if (wqq === dq) nq++; db = Math.min(db, wb); ds = Math.min(ds, ws); }
                return [dq, nq, db, 10 * Math.log10(db * 2 / 4), ds, 10 * Math.log10(ds * 2 / 6) - 0.2 * Math.log(1.5) / Math.log(2)]; }}),
    ]);
    const ET = Qinv(0.5e-5) ** 2 / 1.5;
    chapter('mit6451', {slug: 'f03', title: 'Final 2003', word: 'problem', url: url('final03'), topic: 'infotheory', level: 3, from: FROM, minutes: '20–30 min'}, [
        Q('F.1', {title: 'Coding with trits',
            text: T`A 3-simplex signal set $A$ (the three corners of an equilateral triangle centred on the origin, each of energy $E(A)$) carries one trit, $\log_23$ bits, per symbol over an AWGN channel with one-sided noise density $N_0$. Measure everything per information trit: $E_t/N_0$ and the trit error probability $P_t(E)$. Find (a) the ultimate Shannon limit on $E_t/N_0$ in dB; (b) the $E_t/N_0$ in dB at which the uncoded set reaches $P_t(E) = 10^{-5}$, by its union bound estimate $2Q\big(\sqrt{\tfrac32E_t/N_0}\big)$; and (c) how many dB that is above the limit. The $(4, 2, 3)$ tetracode over $\mathbb F_3$, mapped symbol by symbol onto $A$: find (d) the largest number of states in its minimal trellis and (e) its nominal coding gain $kd/n$ in dB. The rate-1/2 convolutional code over $\mathbb F_3$ with $\mathbf g(D) = (1 + D, 1 + 2D)$: find (f) its free Hamming distance and (g) its nominal coding gain in dB.`,
            parts: [bnum('(a) Shannon limit', dB(Math.log(3)), 'dB'), bnum('(b) Uncoded requirement', dB(ET), 'dB'), bnum('(c) Gap', dB(ET / Math.log(3)), 'dB'), bnum('(d) Most trellis states', 9, ''), bnum('(e) Tetracode gain', dB(1.5), 'dB'), bnum('(f) Free distance', 4, ''), bnum('(g) Convolutional gain', dB(2), 'dB')],
            hints: [T`Capacity in trits per two dimensions is $\log_3(1 + \text{SNR})$ with $\text{SNR} = \rho_tE_t/N_0$; let $\rho_t \to 0$. Or: $\ln2$ per bit times $\log_23$ bits per trit.`, T`For the triangle $d^2_{\min} = 3E(A)$ and each point has two neighbours.`, T`The tetracode is MDS: its trellis-oriented generators have spans of length 3, overlapping in the middle. The convolutional code’s paths leave and return with weight-2 branches and have weight-1 branches between.`],
            steps: [T`(a) $E_t/N_0 \ge (3^{\rho_t} - 1)/\rho_t \to \ln3 = ${g(Math.log(3))}$, or ${g(dB(Math.log(3)))} dB.`,
                T`(b) $2Q(x) = 10^{-5}$ at $x = ${g(Qinv(0.5e-5))}$, so $E_t/N_0 = x^2/1.5 = ${g(ET)}$, or ${g(dB(ET))} dB, and (c) ${g(dB(ET / Math.log(3)))} dB above the limit.`,
                T`(d) State profile $1, 3, 9, 3, 1$: at most 9 states (branch profile $3, 9, 9, 3$). (e) All 8 nonzero words have weight 3: $\gamma_c = 2\cdot3/4 = 1.5$, or ${g(dB(1.5))} dB; its 9 images form a 9-simplex, and doubling $K_t$ costs about 0.2 dB of that.`,
                T`(f) Paths of length 2, $\mathbf g$ and $2\mathbf g$, have weight $2 + 2 = 4$; longer ones more. (g) $\gamma_c = 4/2 = 2$, or ${g(dB(2))} dB, with the same 3-state, 9-branch trellis as the tetracode: about 1.5 dB more for the same work.`],
            changes: 'The 2003 final’s problem F.1 asks for the performance curves in words; here the limit, the uncoded requirement and the gains are asked. The course estimates part (b) as 9.6 + 1.25 + 0.2 ≈ 11 dB and the gap as about 10.6 dB; solving the estimate exactly gives 11.14 dB and 10.73 dB.',
            prereq: 'The ultimate Shannon limit; simplex signal sets; MDS codes and trellises; convolutional codes over a finite field.',
            idea: 'Codes over F₃ on a triangular constellation follow the same rules as binary codes on 2-PAM, with trits in place of bits.',
            verify: () => { const tri = cstats([0, 1, 2].map(i => [Math.cos(2 * PI * i / 3), Math.sin(2 * PI * i / 3)])), r = 1e-7;
                const x = bis(z => 2 * Qnum(Math.sqrt(tri.d2 / tri.E * z / 2)) - 1e-5, 1, 40, 45), lim = (3 ** r - 1) / r;
                const T4 = spanq([[1, 1, 1, 0], [0, 1, 2, 1]], 3), key = (w, a, b) => w.slice(a, b).join('');
                const states = Math.max(...[0, 1, 2, 3, 4].map(t => new Set(T4.map(w => key(w, 0, t))).size / T4.filter(w => w.slice(t).every(v => !v)).length));
                let dc = 99; for (let L = 1; L <= 5; L++) for (let c = 0; c < 3 ** L; c++) { const u = Array.from({length: L}, (_, i) => Math.floor(c / 3 ** i) % 3); if (!u[0] || !u[L - 1]) continue;
                    let w = 0; for (let t = 0; t <= L; t++) { const a = t < L ? u[t] : 0, p = t ? u[t - 1] : 0; w += ((a + p) % 3 ? 1 : 0) + ((a + 2 * p) % 3 ? 1 : 0); } dc = Math.min(dc, w); }
                const dt = Math.min(...T4.filter(w => wq(w)).map(wq));
                return [10 * Math.log10(lim), 10 * Math.log10(x), 10 * Math.log10(x / lim), states, 10 * Math.log10(2 * dt / 4), dc, 10 * Math.log10(dc / 2)]; }}),
    ]);
    const pRA = x => { const s = Math.sqrt(1 - x); return (1 - s) / (1 - s + s * x * x); }, XRA = golden(pRA, 0.05, 0.99), PRA = pRA(XRA);
    chapter('mit6451', {slug: 'f05', title: 'Final 2005', word: 'problem', url: url('final05'), topic: 'infotheory', level: 4, from: FROM, minutes: '20–30 min'}, [
        Q('F.2', {title: 'A repeat–accumulate code on the erasure channel', figs: ['ra'],
            text: T`The figure shows a rate-1/3 repeat–accumulate code: each information bit is repeated three times, the stream is permuted, and an accumulator $y_k = u_k + y_{k-1}$ produces the code bits, which cross a binary erasure channel with erasure probability $p$. For a very long code, iterative decoding alternates between the repetition (left) and accumulator (right) constraints, and the erasure probabilities of the messages obey $q_{\ell\to r} = (q_{r\to\ell})^2$ and $q_{r\to\ell} = 1 - \dfrac{(1-p)^2}{(1 - p + p\,q_{\ell\to r})^2}$. (a) By the area theorem, decoding can succeed only if the areas under the two curves of the EXIT chart, $\int_0^1q^2\,dq$ and $p$, sum to less than 1: below what erasure probability is that? At $p = 0.6$, starting from $q_{\ell\to r} = 1$, find (b) $q_{r\to\ell}$ after the first right-side update and (c) $q_{\ell\to r}$ after the next left-side update. (d) Find the actual threshold, to three significant figures: the largest $p$ for which the iteration drives both probabilities to zero.`,
            parts: [bnum('(a) Area-theorem limit', 2 / 3, ''), bnum(T`(b) $q_{r\to\ell}$`, 0.84, ''), bnum(T`(c) $q_{\ell\to r}$`, 0.84 ** 2, ''), {...bnum('(d) Threshold', PRA, ''), tolerance: 2e-3}],
            hints: [T`$\int_0^1q^2dq = 1/3$, so the condition is $1/3 + p < 1$: the code’s rate must be below the channel’s capacity $1 - p$.`, T`With $q_{\ell\to r} = 1$: $q_{r\to\ell} = 1 - 0.4^2/1^2$.`, T`Decoding stalls where the composed map $x \mapsto 1 - (1-p)^2/(1 - p + px^2)^2$ meets $y = x$. Solving that for $p$ gives $p(x) = \dfrac{1 - s}{1 - s + sx^2}$ with $s = \sqrt{1 - x}$; the threshold is its minimum.`],
            steps: [T`(a) $1/3 + p < 1$ gives $p < 2/3 = ${g(2 / 3)}$: the capacity $1 - p$ must exceed the rate $1/3$.`,
                T`(b) $q_{r\to\ell} = 1 - 0.16/1 = 0.84$. (c) $q_{\ell\to r} = 0.84^2 = ${g(0.84 ** 2)}$. Continuing, the pair runs $0.764$, $0.584$, $0.716$, … and reaches zero in about 20 rounds: decoding succeeds at $p = 0.6$.`,
                T`(d) Minimizing $p(x)$ gives $p^* = ${g(PRA)}$ at $x = ${g(XRA)}$: this regular RA code works up to ${g(100 * (1 / 3) / (1 - PRA), 3)}% of capacity, close to the area-theorem limit of 2/3.`],
            changes: 'The 2005 final’s problem F.2 asks to derive the two update equations and the area-theorem limit, and (for extra credit) whether decoding succeeds at p = 0.6; here the limit, the first updates at p = 0.6 and the threshold itself are asked.',
            prereq: 'Iterative decoding on the erasure channel; EXIT charts and the area theorem; repeat–accumulate codes.',
            idea: 'An EXIT chart shows iterative decoding as a staircase between two curves, and the area theorem bounds how close they can come to capacity.',
            verify: () => { const step = (p, q) => 1 - (1 - p) ** 2 / (1 - p + p * q) ** 2, ok = p => { let qr = 1; for (let i = 0; i < 20000; i++) { qr = step(p, qr * qr); if (qr < 1e-9) return true; } return false; };
                const area = p => simpson(q => step(p, q), 0, 1, 400); const pa = bis(p => 1 / 3 + area(p) - 1, 0.3, 0.9, 40);
                let lo = 0.6, hi = 0.66; for (let i = 0; i < 36; i++) { const m = (lo + hi) / 2; if (ok(m)) lo = m; else hi = m; }
                const qr = step(0.6, 1); return [pa, qr, qr * qr, lo]; }}),
    ]);
}
