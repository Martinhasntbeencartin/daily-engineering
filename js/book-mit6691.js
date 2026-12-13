/* MIT OpenCourseWare 6.691 Seminar in Electric Power Systems, Spring 2006 (James Kirtley; CC BY-NC-SA 4.0): problems
   from all seven problem sets, named by set and topic ("Problem set 3, load flow"). The course posts solutions to every
   set, so the planned answers were checked against them; every answer is also worked out a second way in verify():
   load flows by Gauss–Seidel iteration against the Newton–Raphson method used for the answers, the voltage-collapse
   point by loading the bus step by step until no load flow exists rather than by tracing the curve in voltage, line
   constants and end conditions by cascading thousands of short π sections, the machine's operating point from its
   flux–current relations, eigenvalues by Newton's method on det(sI − J) with J differentiated numerically from the
   nonlinear model, simulations with a different integrator that solves the flux–current relations at every step,
   and the cost of energy by summing the discounted payments year by year. The three simulations of problem set 5 and
   the nose of problem set 3's voltage curve take too long to run every time the page loads, so their results are
   stored, with the method that found them beside each; their verify() functions run in full.
   Problem set 1 assigns problems from the course's textbook (Bergen and Vittal, Power Systems Analysis), whose
   statements are not in the course materials; problems 4.1, 4.2, 4.15 and 4.27 are set here from the data in the
   course's solution scripts, and 2.7 and 2.11, whose circuits the solutions do not give, are left out.
   Corrected here, with the course's value named in the problem's changes note: problem 4.15 (the script takes the
   load's reactive power as P sin φ; at 0.95 power factor it is P tan φ); problem 4.27 (the script adds the reactive
   power arriving over the line with the wrong sign: the load bus must supply 0.563 per unit, not 0.437); problem set
   3's generator (the solution measures q at the system end of the 0.1 reactance; the problem asks for the machine's
   output, at its terminals); problem set 5's simulations (the scripts build the q-axis damper's reactance from x_ad
   instead of x_aq; with Figure 1's values the critical open-circuit time is 316 ms, where the course found 300–301 ms,
   and the peak torques are lower than its plots show); problem set 6 (the posted solution is from 2004 and prices
   fuel at $25 and $15/MWh; the 2006 statement's $35 and $25 are used); and problem set 7 (the script takes the line
   as 10,000 m long; the problem and the script's own comment say 100 km, so the negative-sequence current is 26%,
   not 3.3%).
   Problem set 2's figure labels lines 11, 15 and 19 as 1.089 + j4.48, 1.866 + j10.63 and 4.642 + j15.54 Ω; the
   course's scripts, which produced its printed results, use 1.089 + j4.46, 1.886 + j10.63 and 4.462 + j15.54 Ω, and
   so does this book (the line-table figure gives them). Problem set 3's combined case: the course reports 23.5 MW as
   the largest load at which its decoupled solver converged; the nose of the curve is at 23.4 MW. For the eigenvalues
   of problem set 5 the course lumps the line's reactance into the armature leakage and puts the 0.85 power factor
   operating point at the infinite bus (its "small scale fraud"); so does this book.
   Units: problem set 1's line constants are given per kilometre (the textbook's are per mile) and its 400-mile line
   is 640 km; the rest of the course is in per unit, kV, MW and dollars already.
   Left out: the plots on their own (problem set 3's voltage curves are asked at chosen points instead), the
   comparison of solution methods asked in problem set 2, and the penalty factors of problem set 6.
   Figures: the course's own, cut from the problem PDFs, and the line table from problem set 2's solution with only
   its ohm columns (the per-unit columns, which are answers, are cut off). None shows an answer.
   One batch, Levels 1–4, starting at FROM, after every other book's start, so no day already shown changes. */
{
    const OCW = 'https://ocw.mit.edu/courses/6-691-seminar-in-electric-power-systems-spring-2006/';
    const url = p => `${OCW}resources/${p}/`;
    const FROM = '2027-01-16'; // later than every other book's start, so no day already shown changes
    book('mit6691', {
        title: '6.691 Seminar in Electric Power Systems', short: 'MIT 6.691', author: 'James Kirtley (MIT OpenCourseWare)', kind: 'Open course (MIT OCW)',
        url: OCW, license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/', chapterCount: 7, part: 'course', unit: 'problem',
        scope: 'all seven problem sets',
        about: 'MIT’s graduate seminar on power systems, Spring 2006: transmission lines, per unit, load flow on a 17-bus example system and what happens when a transformer trips, Thevenin equivalents, a large turbine generator’s steady state, faults, transient stability and eigenvalues, the cost of a kilowatt-hour, and the negative-sequence current an untransposed line makes. Levels 1–4.',
        changes: 'A problem from the course’s problem sets, typeset. Where the course asks for a plot, values from it are asked instead. Every answer is checked against the course’s solution and worked out a second way; hints and worked steps added.'
    });
    const F = (w, h, alt, cap) => [w, h, alt, cap];
    const PS = (n, t) => `Problem set ${n}, ${t}`;
    Object.assign(BOOKS.mit6691.figures, {
        system: F(600, 505, 'The example power system: a one-line diagram of 17 numbered buses (squares) joined by 20 numbered lines (circles), each labelled with its impedance in ohms, R + jX. Solid lines are 161 kV and dashed lines 69 kV. Generators with step-up transformers feed buses 1, 2 and 3; transformers join bus 9 to bus 17 and bus 15 to bus 16. Arrows mark the loads in MW + j Mvar: 35 + j10 at bus 14, 75 + j15 at 11, 10 + j5 at 9, 60 + j10 at 4, 100 + j30 at 5, 40 + j5 at 8, 40 + j15 at 12, 15 + j10 at 10, 90 + j20 at 7, 80 + j15 at 6, 10 + j0 at 15 and 30 + j10 at 13.', PS(2, 'Figure 1')),
        lines: F(305, 393, 'A table of the 20 lines: line number, the two buses it joins, and its impedance in ohms. 1: buses 1–14, 3.629 + j20.530. 2: 1–11, 4.718 + j26.700. 3: 14–2, 3.085 + j17.470. 4: 11–2, 2.774 + j15.660. 5: 1–9, 3.085 + j17.470. 6: 9–4, 2.411 + j13.690. 7: 11–5, 2.514 + j14.180. 8: 2–12, 2.618 + j14.780. 9: 5–8, 1.996 + j8.170. 10: 5–4, 1.529 + j6.300. 11: 5–7, 1.089 + j4.460. 12: 5–6, 1.970 + j8.090. 13: 12–3, 3.551 + j20.090. 14: 6–3, 3.551 + j20.090. 15: 7–15, 1.886 + j10.630. 16: 3–15, 3.003 + j17.160. 17: 17–10, 3.433 + j11.490. 18: 10–13, 3.033 + j10.150. 19: 13–16, 4.462 + j15.540. 20: 8–12, 1.270 + j7.130.', 'Problem set 2: the line data the course’s load-flow scripts use (from its solution, ohm columns only)'),
        'gen-bus': F(335, 106, 'A source e_af in series with a reactance j2, then a reactance j0.1, then a source V∞ = 1.0; the generator’s terminals are the node between the two reactances.', PS(3, 'Figure 1')),
        dq: F(399, 233, 'Two per-unit equivalent circuits. Direct axis: armature resistance .0058 and leakage .1 in series, then three parallel branches: the magnetizing reactance 2.1; the damper, .183 in series with .00706; and the field, .42 in series with .00134 and the field source v_f. Quadrature axis: .0058 and .1 in series, then the magnetizing reactance 1.9 in parallel with the damper, .128 in series with .079.', PS(4, 'Figure 1')),
        omib: F(355, 110, 'A generator G feeds a transformer T1 (delta on the generator side, grounded wye on the line side) at bus B1; a transmission line runs from B1 to bus B2, an infinite bus.', PS(7, 'Figure 1')),
        tower: F(300, 200, 'A transmission tower: a horizontal crossarm on two poles carrying three insulator strings in a flat row, phases A, B and C from left to right, B in the middle.', PS(7, 'Figure 2')),
    });

    const g = (v, s = 4) => String(roundSig(v, s)); // a value in the steps, to s significant figures
    const ang = (label, v) => ({...bnum(label, v, '°'), abs: 0.2});
    const DEG = 180 / Math.PI, W0 = 120 * Math.PI, R3 = Math.sqrt(3);
    const conj = a => cx(a.re, -a.im), sc = (k, a) => cx(k * a.re, k * a.im), pol = (m, rad) => cx(m * Math.cos(rad), m * Math.sin(rad));
    const cexp = a => pol(Math.exp(a.re), a.im), clog = a => cx(Math.log(cabs(a)), Math.atan2(a.im, a.re));
    const ccosh = a => sc(0.5, ca(cexp(a), cexp(sc(-1, a)))), csinh = a => sc(0.5, cs(cexp(a), cexp(sc(-1, a))));
    const bis = (f, a, b) => { let fa = f(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
    /* A real linear system by Gaussian elimination with partial pivoting. */
    const rsolve = (A, b) => { const n = b.length, M = A.map((r, i) => [...r, b[i]]);
        for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r; [M[c], M[p]] = [M[p], M[c]];
            for (let r = c + 1; r < n; r++) { const f = M[r][c] / M[c][c]; if (f) for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; } }
        const x = Array(n).fill(0); for (let r = n - 1; r >= 0; r--) { let s = M[r][n]; for (let k = r + 1; k < n; k++) s -= M[r][k] * x[k]; x[r] = s / M[r][r]; } return x; };
    /* The determinant of a complex matrix, by elimination. */
    const cdet = A => { const n = A.length, M = A.map(r => [...r]); let d = cx(1);
        for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (cabs(M[r][c]) > cabs(M[p][c])) p = r; if (p !== c) { [M[c], M[p]] = [M[p], M[c]]; d = sc(-1, d); }
            d = cm(d, M[c][c]); for (let r = c + 1; r < n; r++) { const f = cd(M[r][c], M[c][c]); for (let k = c; k < n; k++) M[r][k] = cs(M[r][k], cm(f, M[c][k])); } }
        return d; };
    /* One step of an autonomous system dy/dt = f(y): fourth-order Runge–Kutta, and Heun's second-order method. */
    const rk4 = (f, y, h) => { const k1 = f(y), k2 = f(y.map((v, i) => v + h / 2 * k1[i])), k3 = f(y.map((v, i) => v + h / 2 * k2[i])), k4 = f(y.map((v, i) => v + h * k3[i]));
        return y.map((v, i) => v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])); };
    const heun = (f, y, h) => { const k1 = f(y), k2 = f(y.map((v, i) => v + h * k1[i])); return y.map((v, i) => v + h / 2 * (k1[i] + k2[i])); };
    let order = 0;
    const Q = (q, it) => ({n: ++order, q, ...it});

    /* ---------------- The example system of problem sets 2, 3 and 6 ---------------- */
    /* Lines 1–20 in ohms (17–19 are at 69 kV, the rest at 161 kV) and the buses each joins; lines 21 and 22 are the
       150 MVA transformers 9–17 and 15–16, 8% on their own base. System base 100 MVA. */
    const OHMS = [[3.629, 20.53], [4.718, 26.7], [3.085, 17.47], [2.774, 15.66], [3.085, 17.47], [2.411, 13.69], [2.514, 14.18], [2.618, 14.78], [1.996, 8.17], [1.529, 6.30],
        [1.089, 4.46], [1.97, 8.09], [3.551, 20.09], [3.551, 20.09], [1.886, 10.63], [3.003, 17.16], [3.433, 11.49], [3.033, 10.15], [4.462, 15.54], [1.270, 7.13]];
    const ENDS = [[1, 14], [1, 11], [14, 2], [11, 2], [1, 9], [9, 4], [11, 5], [2, 12], [5, 8], [5, 4], [5, 7], [5, 6], [12, 3], [6, 3], [7, 15], [3, 15], [17, 10], [10, 13], [13, 16], [8, 12], [9, 17], [15, 16]];
    const ZB161 = 161 ** 2 / 100, ZB69 = 69 ** 2 / 100, IB161 = 1e5 / (R3 * 161), IB69 = 1e5 / (R3 * 69), XT = 0.08 * 100 / 150; // Ω, Ω, A, A, per unit
    const at69 = k => k >= 17 && k <= 19;
    const zLine = k => k <= 20 ? sc(1 / (at69(k) ? ZB69 : ZB161), cx(...OHMS[k - 1])) : cx(0, XT);
    const LOADS = {4: [60, 10], 5: [100, 30], 6: [80, 15], 7: [90, 20], 8: [40, 5], 9: [10, 5], 10: [15, 10], 11: [75, 15], 12: [40, 15], 13: [30, 10], 14: [35, 10], 15: [10, 0]}; // MW, Mvar
    const NB = 17;
    const ybus = (out = []) => { const Y = Array.from({length: NB}, () => Array.from({length: NB}, () => cx(0)));
        for (let k = 1; k <= 22; k++) if (!out.includes(k)) { const [a, b] = ENDS[k - 1].map(i => i - 1), y = cd(cx(1), zLine(k));
            Y[a][a] = ca(Y[a][a], y); Y[b][b] = ca(Y[b][b], y); Y[a][b] = cs(Y[a][b], y); Y[b][a] = cs(Y[b][a], y); }
        return Y; };
    /* Scheduled injections in per unit: the plants at buses 2 and 3 (MW, Mvar), the loads, and capacitors (Mvar). */
    const sched = ({gen = {2: [220, 70], 3: [220, 70]}, loads = LOADS, caps = {}} = {}) => { const S = Array.from({length: NB}, () => cx(0));
        for (const k in loads) S[k - 1] = cs(S[k - 1], cx(loads[k][0] / 100, loads[k][1] / 100));
        for (const k in gen) S[k - 1] = ca(S[k - 1], cx(gen[k][0] / 100, gen[k][1] / 100));
        for (const k in caps) S[k - 1] = ca(S[k - 1], cx(0, caps[k] / 100));
        return S; };
    const powers = (Y, V, th) => { const P = Array(NB).fill(0), Qr = Array(NB).fill(0);
        for (let i = 0; i < NB; i++) for (let k = 0; k < NB; k++) { const d = th[i] - th[k], G = Y[i][k].re, B = Y[i][k].im; if (!G && !B) continue;
            P[i] += V[i] * V[k] * (G * Math.cos(d) + B * Math.sin(d)); Qr[i] += V[i] * V[k] * (G * Math.sin(d) - B * Math.cos(d)); }
        return {P, Q: Qr}; };
    /* Newton–Raphson load flow in polar form with the analytic Jacobian; bus 1 is the swing bus at V1∠0. With fixV,
       one bus's voltage is held and its real-power balance dropped (its load becomes the unknown). */
    const newton = (opt = {}) => {
        const {out = [], V1 = 1, fixV = null, warm = null} = opt, Y = ybus(out), S = sched(opt), fb = fixV ? fixV.bus - 1 : -1;
        let V = warm ? [...warm.V] : Array(NB).fill(1), th = warm ? [...warm.th] : Array(NB).fill(0); V[0] = V1; th[0] = 0; if (fixV) V[fb] = fixV.V;
        const buses = [...Array(NB - 1).keys()].map(i => i + 1), pRows = buses.filter(i => i !== fb), vCols = buses.filter(i => i !== fb);
        for (let it = 0; it < 40; it++) {
            const {P, Q: Qr} = powers(Y, V, th), E = [...pRows.map(i => S[i].re - P[i]), ...buses.map(i => S[i].im - Qr[i])];
            if (Math.max(...E.map(Math.abs)) < 1e-11) return {V, th, P, Q: Qr, ok: true};
            const dP = (i, k, wrt) => { const G = Y[i][k].re, B = Y[i][k].im, d = th[i] - th[k];
                if (wrt === 't') return i === k ? -Qr[i] - Y[i][i].im * V[i] ** 2 : V[i] * V[k] * (G * Math.sin(d) - B * Math.cos(d));
                return i === k ? P[i] / V[i] + Y[i][i].re * V[i] : V[i] * (G * Math.cos(d) + B * Math.sin(d)); };
            const dQ = (i, k, wrt) => { const G = Y[i][k].re, B = Y[i][k].im, d = th[i] - th[k];
                if (wrt === 't') return i === k ? P[i] - Y[i][i].re * V[i] ** 2 : -V[i] * V[k] * (G * Math.cos(d) + B * Math.sin(d));
                return i === k ? Qr[i] / V[i] - Y[i][i].im * V[i] : V[i] * (G * Math.sin(d) - B * Math.cos(d)); };
            const cols = [...buses.map(k => [k, 't']), ...vCols.map(k => [k, 'v'])];
            const nz = (i, k) => i === k || Y[i][k].re || Y[i][k].im; // Ybus is sparse: most terms are zero
            const J = [...pRows.map(i => cols.map(([k, w]) => nz(i, k) ? dP(i, k, w) : 0)), ...buses.map(i => cols.map(([k, w]) => nz(i, k) ? dQ(i, k, w) : 0))];
            const dx = rsolve(J, E);
            buses.forEach((k, j) => { th[k] += dx[j]; }); vCols.forEach((k, j) => { V[k] += dx[NB - 1 + j]; });
            if (!dx.every(Number.isFinite) || Math.min(...V) < 0.05) break;
        }
        return {V, th, ok: false};
    };
    /* Gauss–Seidel load flow on complex voltages (accelerated), for the checks. Returns the voltages and Ybus. */
    const gaussSeidel = (opt = {}) => { const {out = [], V1 = 1} = opt, Y = ybus(out), S = sched(opt); const V = Array.from({length: NB}, () => cx(1)); V[0] = cx(V1);
        for (let it = 0; it < 50000; it++) { let dmax = 0;
            for (let i = 1; i < NB; i++) { let sum = cx(0); for (let k = 0; k < NB; k++) if (k !== i) sum = ca(sum, cm(Y[i][k], V[k]));
                const vn = cd(cs(cd(conj(S[i]), conj(V[i])), sum), Y[i][i]), step = sc(1.3, cs(vn, V[i])); dmax = Math.max(dmax, cabs(step)); V[i] = ca(V[i], step); }
            if (dmax < 1e-13) break; }
        return {V, Y}; };
    const busInj = (Y, V, i) => { let I = cx(0); for (let k = 0; k < NB; k++) I = ca(I, cm(Y[i][k], V[k])); return cm(V[i], conj(I)); }; // per unit
    const ampsPolar = (r, k) => { const [a, b] = ENDS[k - 1].map(i => i - 1); return cabs(cs(pol(r.V[a], r.th[a]), pol(r.V[b], r.th[b]))) / cabs(zLine(k)) * (at69(k) ? IB69 : IB161); };
    /* Line current from the power sent into it: |S_ab|/|V_a| in per unit. */
    const ampsGS = (V, k) => { const [a, b] = ENDS[k - 1].map(i => i - 1), Sab = cm(V[a], conj(cd(cs(V[a], V[b]), zLine(k)))); return cabs(Sab) / cabs(V[a]) * (at69(k) ? IB69 : IB161); };

    /* ---------------- The 907 MVA turbine generator of problem sets 4 and 5 ---------------- */
    const GEN = {xad: 2.1, xaq: 1.9, xkdl: .183, xkql: .128, xfl: .42, rkd: .00706, rkq: .079, rf: .00134, ra: .0058, H: 4};
    /* Reactances, the inverse inductance matrices y and the rated operating point (1 per unit current at 0.85 power
       factor lagging, terminal voltage 1), following the course: δ is the angle of E1 = V + (r_a + jx_q)I. */
    const machine = (xal = 0.1) => {
        const p = GEN, xd = p.xad + xal, xq = p.xaq + xal, xkd = p.xad + p.xkdl, xkq = p.xaq + p.xkql, xf = p.xad + p.xfl;
        const Ld = [[xd, p.xad, p.xad], [p.xad, xkd, p.xad], [p.xad, p.xad, xf]], Lq = [[xq, p.xaq], [p.xaq, xkq]];
        const yd = [0, 1, 2].map(c => rsolve(Ld, [0, 1, 2].map(r => r === c ? 1 : 0))), dq = xq * xkq - p.xaq ** 2, yq = [[xkq / dq, -p.xaq / dq], [-p.xaq / dq, xq / dq]];
        const I = cx(0.85, -Math.sqrt(1 - 0.85 ** 2)), E1 = ca(cx(1), cm(cx(p.ra, xq), I)), delta = Math.atan2(E1.im, E1.re), psi = Math.atan2(I.im, I.re);
        const idg = Math.sin(delta - psi), iqg = Math.cos(delta - psi), ea = cabs(E1) + (xd - xq) * idg, ifd = ea / p.xad;
        const psid = Math.cos(delta) + p.ra * iqg, psiq = -(Math.sin(delta) + p.ra * idg), psikd = psid + xal * idg, psikq = psiq + xal * iqg, psif = psikd + p.xfl * ifd;
        return {p, xal, xd, xq, xkd, xkq, xf, Ld, Lq, yd, yq, delta, idg, iqg, ea, ifd, psid, psiq, psikd, psikq, psif, vf: p.rf * ifd, x0: [psid, psiq, psikd, psikq, psif, W0, delta]};
    };
    /* Currents from fluxes (motor reference: currents into the machine), by the y matrices or, for the checks, by
       solving the inductance relations directly. */
    const currents = (m, x) => { const [pd, pq, pkd, pkq, pf] = x, {yd, yq} = m;
        return {id: yd[0][0] * pd + yd[0][1] * pkd + yd[0][2] * pf, ikd: yd[1][0] * pd + yd[1][1] * pkd + yd[1][2] * pf, ifd: yd[2][0] * pd + yd[2][1] * pkd + yd[2][2] * pf,
            iq: yq[0][0] * pq + yq[0][1] * pkq, ikq: yq[1][0] * pq + yq[1][1] * pkq}; };
    const currentsSolve = (m, x) => { const [id, ikd, ifd] = rsolve(m.Ld, [x[0], x[2], x[4]]), [iq, ikq] = rsolve(m.Lq, [x[1], x[3]]); return {id, ikd, ifd, iq, ikq}; };
    /* The course's seventh-order model: states ψd, ψq, ψkd, ψkq, ψf, ω, δ against a bus of voltage V (v_d = V sin δ,
       v_q = V cos δ), electrical torque T_e = ψd i_q − ψq i_d, mechanical torque Tm, field voltage vf. */
    const model = (m, V, Tm, vf = m.vf, cur = currents) => x => { const {p} = m, [pd, pq, , , , om, de] = x, c = cur(m, x), Te = pd * c.iq - pq * c.id;
        return [W0 * V * Math.sin(de) + om * pq - W0 * p.ra * c.id, W0 * V * Math.cos(de) - om * pd - W0 * p.ra * c.iq, -W0 * p.rkd * c.ikd, -W0 * p.rkq * c.ikq, W0 * vf - W0 * p.rf * c.ifd, W0 / (2 * p.H) * (Te + Tm), om - W0]; };
    const torque = (m, x, cur = currents) => { const c = cur(m, x); return x[0] * c.iq - x[1] * c.id; };

    /* ---------------- Problem set 1: transmission lines and power flow ---------------- */
    /* Line constants per kilometre: γ = √(zy), Zc = √(z/y). */
    const lineConst = (z, y) => ({g: croot(cm(z, y)), Zc: croot(cd(z, y))});
    /* The ABCD matrix of len km of line built from n nominal-π sections, for the checks. */
    const mul2 = (A, B) => [[ca(cm(A[0][0], B[0][0]), cm(A[0][1], B[1][0])), ca(cm(A[0][0], B[0][1]), cm(A[0][1], B[1][1]))], [ca(cm(A[1][0], B[0][0]), cm(A[1][1], B[1][0])), ca(cm(A[1][0], B[0][1]), cm(A[1][1], B[1][1]))]];
    const cascade = (z, y, len, n) => { const Zs = sc(len / n, z), Yh = sc(len / n / 2, y), A = ca(cx(1), cm(Zs, Yh)), sec = [[A, Zs], [cm(Yh, ca(cx(2), cm(Zs, Yh))), A]];
        let M = [[cx(1), cx(0)], [cx(0), cx(1)]]; for (let i = 0; i < n; i++) M = mul2(M, sec); return M; };
    /* γ and Zc read back from a cascade 100 km long: A = cosh γℓ, Zc = √(B/C). */
    const fromCascade = (z, y) => { const M = cascade(z, y, 100, 4000), A = M[0][0], gl = clog(ca(A, croot(cs(cm(A, A), cx(1))))); return {g: sc(1 / 100, gl), Zc: croot(cd(M[0][1], M[1][0]))}; };
    const L138 = {z: cx(0.106, 0.491), y: cx(0, 3.36e-6)}, L765 = {z: cx(0.0124, 0.336), y: cx(0, 4.85e-6)}, BFREE = W0 / 299792.458; // per km; free-space β in rad/km
    const c138 = lineConst(L138.z, L138.y), c765 = lineConst(L765.z, L765.y);
    /* Problem 4.15: 640 km of the 765 kV line delivering 100 MW at 0.95 power factor lagging, 750 kV. */
    const p415 = (() => { const {z, y} = L765, {g: gm, Zc} = c765, gl = sc(640, gm), A = ccosh(gl), B = cm(Zc, csinh(gl)), C = cd(csinh(gl), Zc), Vr = cx(750e3 / R3), P = 100e6, Qv = P * Math.tan(Math.acos(0.95));
        const Ir = cx(P / (3 * Vr.re), -Qv / (3 * Vr.re)), Vs = ca(cm(A, Vr), cm(B, Ir)), Is = ca(cm(C, Vr), cm(A, Ir)), Ss = sc(3, cm(Vs, conj(Is)));
        return {gl, A, B, C, Ir, Vs, Is, Ss, Qv, eta: P / Ss.re, sil: 750 ** 2 / cabs(Zc), z, y}; })();
    /* Problem 4.27: bus 2 lags bus 1 by δ; both at 1 per unit; z = 0.01 + j0.1; 0.5 per unit arrives at bus 2. */
    const p427 = (() => { const R = 0.01, X = 0.1, z2 = R * R + X * X, P2 = d => (X * Math.sin(d) - R * (1 - Math.cos(d))) / z2;
        let d = 0.1; for (let i = 0; i < 40; i++) d -= (P2(d) - 0.5) / ((X * Math.cos(d) - R * Math.sin(d)) / z2);
        const Q2 = -(X * (1 - Math.cos(d)) + R * Math.sin(d)) / z2, P1 = (R * (1 - Math.cos(d)) + X * Math.sin(d)) / z2, Q1 = (X * (1 - Math.cos(d)) - R * Math.sin(d)) / z2;
        return {d, Q2, P1, Q1, Qc: 0.5 - Q2, loss: P1 - 0.5}; })();
    chapter('mit6691', {slug: 'ps1', title: 'Problem set 1', word: 'problem', url: url('ps1'), topic: 'power', level: 2, from: FROM, minutes: '15–25 min',
        prereq: T`Complex power $S = VI^*$; a line’s series impedance $z$ and shunt admittance $y$ per unit length; $\gamma = \sqrt{zy} = \alpha + j\beta$ and $Z_c = \sqrt{z/y}$; the long-line equations $V_s = V_r\cosh\gamma\ell + I_rZ_c\sinh\gamma\ell$, $I_s = I_r\cosh\gamma\ell + (V_r/Z_c)\sinh\gamma\ell$.`,
        idea: 'The course opens with the line itself: how fast a wave on it decays and turns, why a lightly loaded long line raises its own voltage, and what it takes to hold two buses at the same voltage while power flows between them.'}, [
        Q('4.1', {title: 'Propagation on a 138 kV line', minutes: '10–15 min', text: T`A 138 kV transmission line has series impedance $z = 0.106 + j0.491\,\Omega/\text{km}$ and shunt admittance $y = j3.36\,\mu\text{S/km}$ at 60 Hz. Find (a) its attenuation constant $\alpha$ and (b) its phase constant $\beta$, and (c) the magnitude and (d) the angle of its characteristic impedance $Z_c$.`,
            parts: [bnum('(a) $\\alpha$', c138.g.re * 1e4, '×10⁻⁴ Np/km'), bnum('(b) $\\beta$', c138.g.im * 1e3, '×10⁻³ rad/km'), bnum('(c) $|Z_c|$', cabs(c138.Zc), 'Ω'), ang('(d) Angle of $Z_c$', cphase(c138.Zc))],
            hints: [T`Multiply $z$ and $y$ as complex numbers, then take the square root: its real part is $\alpha$, its imaginary part $\beta$.`, T`$Z_c = \sqrt{z/y}$. Dividing by $j\omega C$ turns the series reactance into a positive real part; the series resistance gives a small negative angle.`],
            steps: [T`$zy = (0.106 + j0.491)(j3.36\times10^{-6}) = ${g(cm(L138.z, L138.y).re * 1e6)}\times10^{-6} + j${g(cm(L138.z, L138.y).im * 1e6)}\times10^{-6}\ \text{km}^{-2}$.`,
                T`$\gamma = \sqrt{zy} = ${g(c138.g.re * 1e4)}\times10^{-4} + j${g(c138.g.im * 1e3)}\times10^{-3}\ \text{km}^{-1}$: (a) $\alpha = ${g(c138.g.re * 1e4)}\times10^{-4}\,\text{Np/km}$, (b) $\beta = ${g(c138.g.im * 1e3)}\times10^{-3}\,\text{rad/km}$.`,
                T`(c, d) $Z_c = \sqrt{z/y} = \sqrt{${g(cd(L138.z, L138.y).re)} - j${g(-cd(L138.z, L138.y).im)}}\ \Omega^2 = ${g(cabs(c138.Zc))}\angle${g(cphase(c138.Zc), 3)}^\circ\,\Omega$.`,
                T`A check: light in free space has $\beta = \omega/c = ${g(BFREE * 1e3)}\times10^{-3}\,\text{rad/km}$. The line’s wave is only ${g((c138.g.im / BFREE - 1) * 100, 2)}% slower, and it loses only ${g(c138.g.re * 1000 * 8.686, 2)} dB per 1000 km.`],
            changes: 'Bergen and Vittal’s problem 4.1, set from the data in the course’s solution script, with the line constants per kilometre (the textbook’s are per mile: 0.17 + j0.79 Ω and j5.4 µS).',
            verify: () => { const r = fromCascade(L138.z, L138.y); return [r.g.re * 1e4, r.g.im * 1e3, cabs(r.Zc), cphase(r.Zc)]; }}),
        Q('4.2', {title: 'Propagation on a 765 kV line', minutes: '10–15 min', text: T`A 765 kV line has $z = 0.0124 + j0.336\,\Omega/\text{km}$ and $y = j4.85\,\mu\text{S/km}$ at 60 Hz. Find (a) $\alpha$, (b) $\beta$, (c) $|Z_c|$ and (d) the ratio of $\beta$ to the phase constant of a wave in free space, $\omega/c$.`,
            parts: [bnum('(a) $\\alpha$', c765.g.re * 1e5, '×10⁻⁵ Np/km'), bnum('(b) $\\beta$', c765.g.im * 1e3, '×10⁻³ rad/km'), bnum('(c) $|Z_c|$', cabs(c765.Zc), 'Ω'), bnum('(d) $\\beta/(\\omega/c)$', c765.g.im / BFREE, '', 0.002)],
            hints: [T`As for any line, $\gamma = \sqrt{zy}$ and $Z_c = \sqrt{z/y}$.`, T`Free space: $\omega/c = 2\pi \cdot 60/299{,}792\ \text{km/s}$.`],
            steps: [T`$zy = ${g(cm(L765.z, L765.y).re * 1e6)}\times10^{-6} + j${g(cm(L765.z, L765.y).im * 1e6)}\times10^{-6}\ \text{km}^{-2}$, so $\gamma = ${g(c765.g.re * 1e5)}\times10^{-5} + j${g(c765.g.im * 1e3)}\times10^{-3}\ \text{km}^{-1}$.`,
                T`(c) $Z_c = \sqrt{z/y} = ${g(cabs(c765.Zc))}\angle${g(cphase(c765.Zc), 3)}^\circ\,\Omega$: the bigger conductors and wider spacing of an extra-high-voltage line give it a lower surge impedance than the 138 kV line’s 387 Ω.`,
                T`(d) $\omega/c = ${g(BFREE * 1e3)}\times10^{-3}\,\text{rad/km}$, so $\beta/(\omega/c) = ${g(c765.g.im / BFREE)}$. The phase constants of the two lines are nearly the same (both close to free space), but this line’s decay rate is about a sixth of the 138 kV line’s: its resistance is far lower for its size.`],
            changes: 'Bergen and Vittal’s problem 4.2, set from the data in the course’s solution script, per kilometre (the textbook’s constants are per mile: 0.02 + j0.54 Ω and j7.8 µS). Part (d) is the comparison the course’s solution makes.',
            verify: () => { const r = fromCascade(L765.z, L765.y); return [r.g.re * 1e5, r.g.im * 1e3, cabs(r.Zc), r.g.im / BFREE]; }}),
        Q('4.15', {title: 'A long, lightly loaded line', level: 3, minutes: '20–30 min', text: T`The 765 kV line of $z = 0.0124 + j0.336\,\Omega/\text{km}$ and $y = j4.85\,\mu\text{S/km}$ is 640 km long. At its receiving end it delivers 100 MW at 0.95 power factor lagging, at 750 kV line to line. Using the long-line equations, find at the sending end (a) the line-to-line voltage, (b) the line current, (c) the real power and (d) the reactive power, and (e) the line’s efficiency. (f) What is its surge impedance loading at 750 kV?`,
            parts: [bnum('(a) $V_s$, line to line', cabs(p415.Vs) * R3 / 1e3, 'kV'), bnum('(b) $|I_s|$', cabs(p415.Is), 'A'), bnum('(c) $P_s$', p415.Ss.re / 1e6, 'MW'), bnum('(d) $Q_s$', p415.Ss.im / 1e6, 'Mvar'), bnum('(e) Efficiency', p415.eta * 100, '%'), bnum('(f) Surge impedance loading', p415.sil, 'MW')],
            hints: [T`Work per phase, line to neutral: $V_r = 750/\sqrt3\ \text{kV}$ and $I_r = (P - jQ)/(3V_r)$ with $Q = P\tan(\cos^{-1}0.95)$.`, T`$\gamma\ell$ and $Z_c$ from the line constants; then $V_s = V_r\cosh\gamma\ell + I_rZ_c\sinh\gamma\ell$ and $I_s = I_r\cosh\gamma\ell + (V_r/Z_c)\sinh\gamma\ell$.`, T`Three-phase power at the sending end is $3V_sI_s^*$. Surge impedance loading is $V^2/|Z_c|$ with $V$ line to line.`],
            steps: [T`$\gamma\ell = 640(${g(c765.g.re * 1e5)}\times10^{-5} + j${g(c765.g.im * 1e3)}\times10^{-3}) = ${g(p415.gl.re)} + j${g(p415.gl.im)}$, and $Z_c = ${g(c765.Zc.re)} ${c765.Zc.im < 0 ? '-' : '+'} j${g(Math.abs(c765.Zc.im))}\,\Omega$.`,
                T`$\cosh\gamma\ell = ${g(p415.A.re)} + j${g(p415.A.im)}$; $Z_c\sinh\gamma\ell = ${g(p415.B.re)} + j${g(p415.B.im)}\,\Omega$; $\sinh(\gamma\ell)/Z_c = ${g(p415.C.re * 1e3)}\times10^{-3} + j${g(p415.C.im * 1e3)}\times10^{-3}\,\text{S}$.`,
                T`$V_r = ${g(750 / R3)}\,\text{kV}$; $Q = ${g(p415.Qv / 1e6)}\,\text{Mvar}$, so $I_r = ${g(p415.Ir.re)} - j${g(-p415.Ir.im)}\,\text{A}$.`,
                T`(a) $V_s = ${g(p415.Vs.re / 1e3)} + j${g(p415.Vs.im / 1e3)}\,\text{kV}$ per phase, $|V_s| = ${g(cabs(p415.Vs) / 1e3)}\,\text{kV}$, or ${g(cabs(p415.Vs) * R3 / 1e3)} kV line to line: far below the 750 kV at the far end. (b) $|I_s| = ${g(cabs(p415.Is))}\,\text{A}$, mostly the line’s own charging current.`,
                T`(c, d) $S_s = 3V_sI_s^* = ${g(p415.Ss.re / 1e6)}\,\text{MW} ${p415.Ss.im < 0 ? '-' : '+'} j${g(Math.abs(p415.Ss.im) / 1e6)}\,\text{Mvar}$: the line’s capacitance makes far more reactive power than 100 MW of load can use, and the sending end must absorb it. (e) $\eta = 100/${g(p415.Ss.re / 1e6)} = ${g(p415.eta * 100, 3)}\%$.`,
                T`(f) $P_\text{SIL} = 750^2/${g(cabs(c765.Zc))} = ${g(p415.sil)}\,\text{MW}$. Loaded near that, the line’s reactive power balances itself and both ends sit near the same voltage; at 100 MW it is lightly loaded, which is why the voltage rises so much along it (the Ferranti effect).`],
            changes: T`Bergen and Vittal’s problem 4.15, set from the data in the course’s solution script, in kilometres (the textbook’s line is 400 miles, 644 km). The script takes the load’s reactive power as $P\sin\varphi = 31.2$ Mvar; at 0.95 power factor it is $P\tan\varphi = 32.9$ Mvar, used here. The surge impedance loading is a check the solution adds.`,
            verify: () => { const M = cascade(p415.z, p415.y, 640, 6400), Vr = cx(750e3 / R3), Ir = cx(100e6 / (3 * Vr.re), -100e6 * Math.tan(Math.acos(0.95)) / (3 * Vr.re)), Vs = ca(cm(M[0][0], Vr), cm(M[0][1], Ir)), Is = ca(cm(M[1][0], Vr), cm(M[1][1], Ir)), Ss = sc(3, cm(Vs, conj(Is))), Zc = croot(cd(M[0][1], M[1][0]));
                return [cabs(Vs) * R3 / 1e3, cabs(Is), Ss.re / 1e6, Ss.im / 1e6, 1e8 / Ss.re * 100, 750 ** 2 / cabs(Zc)]; }}),
        Q('4.27', {title: 'Holding two buses at the same voltage', level: 3, minutes: '20–30 min', text: T`Two buses are joined by a line of impedance $0.01 + j0.1$ per unit. Bus 1 has a generator that holds its voltage at 1.0 per unit and a local load of $0.5 + j0.5$ per unit. Bus 2 has a load of $0.5 + j0.5$ per unit and a source of reactive power (a capacitor bank or a synchronous condenser) that holds its voltage at 1.0 per unit too. Find (a) the angle by which bus 2’s voltage lags bus 1’s, (b) the reactive power the source at bus 2 must supply, the generator’s (c) real and (d) reactive output, and (e) the real power lost in the line.`,
            parts: [ang('(a) $\\delta$', p427.d * DEG), bnum('(b) $Q$ at bus 2', p427.Qc, 'pu'), bnum('(c) $P_g$', p427.P1 + 0.5, 'pu'), bnum('(d) $Q_g$', p427.Q1 + 0.5, 'pu'), bnum('(e) Line loss', p427.loss, 'pu')],
            printed: [null, null, 1.00254, 0.46257, 0.00253947],
            hints: [T`With $V_1 = 1\angle0$ and $V_2 = 1\angle{-\delta}$, the power arriving at bus 2 is $S_2 = V_2I^* = \dfrac{e^{-j\delta} - 1}{R - jX}$. Its real part must be the 0.5 per unit load.`, T`Solve for $\delta$ (Newton’s method converges in a few steps from $\delta = 0.1$). The imaginary part of $S_2$ is the reactive power the line brings to bus 2, which may be negative.`, T`The source at bus 2 makes up the difference between its load’s 0.5 per unit and what the line brings. At bus 1, the generator supplies its own load plus $S_1 = (1 - e^{j\delta})/(R - jX)$.`],
            steps: [T`$P_2 = \dfrac{X\sin\delta - R(1 - \cos\delta)}{R^2 + X^2} = 0.5$ gives (a) $\delta = ${g(p427.d, 4)}\,\text{rad} = ${g(p427.d * DEG)}^\circ$.`,
                T`$Q_2 = -\dfrac{X(1 - \cos\delta) + R\sin\delta}{R^2 + X^2} = ${g(p427.Q2)}$: the line delivers no reactive power to bus 2; bus 2 has to feed some into it. (b) So the source supplies $0.5 - (${g(p427.Q2)}) = ${g(p427.Qc)}$ per unit, more than the load itself.`,
                T`At bus 1 the line takes $S_1 = \dfrac{R(1 - \cos\delta) + X\sin\delta}{R^2 + X^2} + j\dfrac{X(1 - \cos\delta) - R\sin\delta}{R^2 + X^2} = ${g(p427.P1, 5)} ${p427.Q1 < 0 ? '-' : '+'} j${g(Math.abs(p427.Q1))}$. With its own load, the generator makes (c) $P_g = ${g(p427.P1 + 0.5, 6)}$ and (d) $Q_g = ${g(p427.Q1 + 0.5)}$ per unit.`,
                T`(e) The loss is $P_1 - P_2 = ${g(p427.loss)}$ per unit, which is $R|I|^2$ with $|I| = ${g(Math.hypot(p427.P1, p427.Q1))}$; the line’s reactive power $X|I|^2 = ${g(0.1 * (p427.P1 ** 2 + p427.Q1 ** 2))}$ is supplied from both ends.`],
            changes: 'Bergen and Vittal’s problem 4.27, set from the data in the course’s solution script. The script reports 0.437 per unit at bus 2: it adds the reactive power arriving over the line (−0.063) to the load’s 0.5 instead of subtracting it. Its own power balance confirms 0.563.',
            verify: () => { const z = cx(0.01, 0.1), arr = d => { const V2 = pol(1, -d), I = cd(cs(cx(1), V2), z); return {S2: cm(V2, conj(I)), S1: conj(I)}; };
                const d = bis(t => arr(t).S2.re - 0.5, 0, 0.5), {S1, S2} = arr(d); return [d * DEG, 0.5 - S2.im, S1.re + 0.5, S1.im + 0.5, S1.re - S2.re]; }}),
    ]);

    /* ---------------- Problem set 2: per unit and the load flow ---------------- */
    const base = newton(), S1 = cx(base.P[0], base.Q[0]);
    const pu = k => zLine(k), lossMW = r => r.P.reduce((s, v) => s + v, 0) * 100;
    const SYS = T`The example system of the figure: 161 kV lines (solid) and 69 kV lines (dashed), with the line impedances in the table, loads in MW + j Mvar at the buses, and two 150 MVA transformers (bus 9 to bus 17 and bus 15 to bus 16) of 8% reactance on their own base. Work on a 100 MVA base with base voltages 161 kV and 69 kV.`;
    const LF = T`The plants at buses 2 and 3 each make 220 MW and 70 Mvar; the plant at bus 1 (the swing bus) holds bus 1 at 161 kV, angle 0, and makes up whatever real and reactive power is needed.`;
    chapter('mit6691', {slug: 'ps2', title: 'Problem set 2', word: 'problem', url: url('ps2'), topic: 'power', level: 4, from: FROM, minutes: '40–60 min',
        prereq: T`Per unit: $Z_\text{base} = V_\text{base}^2/S_\text{base}$ and $I_\text{base} = S_\text{base}/(\sqrt3V_\text{base})$; the bus admittance matrix; the load-flow equations $P_i - jQ_i = V_i^*\sum_k Y_{ik}V_k$ and their solution by Gauss–Seidel or Newton–Raphson iteration.`,
        idea: 'A real network is a tangle of lines, transformers and loads at two voltage levels. Put it in per unit and it becomes one matrix; then the load flow, the workhorse of power-system analysis, finds every bus voltage and every line current from the loads and the generators’ settings.'}, [
        Q('1', {title: 'The example system in per unit', level: 1, minutes: '10–15 min', figs: ['system', 'lines'], text: T`${SYS} Find (a) the base impedance at 161 kV and (b) at 69 kV; (c) the resistance and (d) the reactance of line 1 (bus 1 to bus 14) in per unit; (e) the reactance of line 17 (bus 17 to bus 10) in per unit; and (f) the transformers’ reactance on the system base.`,
            parts: [bnum('(a) $Z_\\text{base}$, 161 kV', ZB161, 'Ω'), bnum('(b) $Z_\\text{base}$, 69 kV', ZB69, 'Ω'), bnum('(c) $r$, line 1', pu(1).re, 'pu'), bnum('(d) $x$, line 1', pu(1).im, 'pu'), bnum('(e) $x$, line 17', pu(17).im, 'pu'), bnum('(f) $x_t$ on 100 MVA', XT, 'pu')],
            printed: [null, null, 0.0140, 0.0792, 0.2413, 0.0533],
            hints: [T`$Z_\text{base} = V_\text{base}^2/S_\text{base}$ with the line-to-line voltage and the three-phase power.`, T`Each line goes on the base of its own voltage level: line 17 is at 69 kV.`, T`A transformer’s percent reactance is on its own rating. Changing the base power at the same base voltage scales it by $S_\text{new}/S_\text{old}$.`],
            steps: [T`(a) $161^2/100 = ${g(ZB161, 5)}\,\Omega$; (b) $69^2/100 = ${g(ZB69, 4)}\,\Omega$.`,
                T`(c, d) Line 1: $(3.629 + j20.53)/${g(ZB161, 5)} = ${g(pu(1).re, 3)} + j${g(pu(1).im, 3)}$ per unit.`,
                T`(e) Line 17 is a 69 kV line: $(3.433 + j11.49)/${g(ZB69, 4)} = ${g(pu(17).re, 3)} + j${g(pu(17).im, 4)}$. The same ohms are worth almost 5.5 times as much per unit at 69 kV.`,
                T`(f) $0.08 \times 100/150 = ${g(XT, 3)}$ per unit. The transformers’ voltage ratings match the base voltages, so the turns ratio drops out of the per-unit network entirely.`],
            changes: 'Part 1 of the set, with the per-unit values of a few elements asked instead of the redrawn diagram.',
            verify: () => { const Vph = kv => kv * 1e3 / R3, Ib = kv => 100e6 / (R3 * kv * 1e3), Zb = kv => Vph(kv) / Ib(kv);
                return [Zb(161), Zb(69), 3.629 / Zb(161), 20.53 / Zb(161), 11.49 / Zb(69), 0.08 * (161 / 161) ** 2 * (100 / 150)]; }}),
        Q('2a', {title: 'Load flow: bus voltages', minutes: '45–60 min', figs: ['system', 'lines'], text: T`${SYS} ${LF} Solve the load flow and find (a) the voltage magnitude and (b) angle at bus 10, (c) the magnitude and (d) angle at bus 13, and the swing plant’s (e) real and (f) reactive output.`,
            parts: [bnum('(a) $|V_{10}|$', base.V[9], 'pu', 0.002), ang('(b) Angle of $V_{10}$', base.th[9] * DEG), bnum('(c) $|V_{13}|$', base.V[12], 'pu', 0.002), ang('(d) Angle of $V_{13}$', base.th[12] * DEG), bnum('(e) $P_1$', S1.re * 100, 'MW'), bnum('(f) $Q_1$', S1.im * 100, 'Mvar')],
            printed: [0.9073, -7.59, 0.8981, -8.91, 154.894, 58.3641],
            hints: [T`Build $Y_\text{bus}$: each line adds $1/z$ to the diagonal entries of its two buses and subtracts it from the two off-diagonal entries joining them. Lines 21 and 22 are the transformers, $j${g(XT, 3)}$.`, T`Scheduled injections in per unit: $+2.2 + j0.7$ at buses 2 and 3, minus each load (bus 10: $-0.15 - j0.1$). Buses 16 and 17 have none.`, T`Newton–Raphson from a flat start (all voltages $1\angle0$) converges in about five iterations; Gauss–Seidel needs hundreds but gets there too. Bus 1’s injection is whatever balances the rest.`],
            steps: [T`With 17 buses there are 16 unknown angles and 16 unknown magnitudes. Newton–Raphson corrects all 32 at once from the mismatches $\Delta P_i, \Delta Q_i$ and the Jacobian; the mismatches fall below $10^{-11}$ in five iterations.`,
                T`(a, b) $V_{10} = ${g(base.V[9])}\angle${g(base.th[9] * DEG, 3)}^\circ$ and (c, d) $V_{13} = ${g(base.V[12])}\angle${g(base.th[12] * DEG, 3)}^\circ$: the far end of the 69 kV network, fed through the transformer at bus 9 and back from bus 16, is the weak part of the system. Every other bus is within 5% of nominal; bus 10 is 9% low and bus 13 10% low.`,
                T`(e, f) The swing plant makes $S_1 = ${g(S1.re * 100)} + j${g(S1.im * 100)}$ MVA. The loads total 585 MW and the plants 440 MW plus this, so the lines lose ${g(lossMW(base))} MW.`],
            changes: 'Part 2 of the set: a few of the bus voltages and the swing plant’s output asked instead of the full table, and the comparison of solution methods left out.',
            verify: () => { const {V, Y} = gaussSeidel(), s1 = busInj(Y, V, 0); return [cabs(V[9]), cphase(V[9]), cabs(V[12]), cphase(V[12]), s1.re * 100, s1.im * 100]; }}),
        Q('2b', {title: 'Load flow: line currents and losses', minutes: '45–60 min', figs: ['system', 'lines'], text: T`${SYS} ${LF} From the load-flow solution, find the current in (a) line 4 (bus 11 to bus 2), (b) line 5 (bus 1 to bus 9) and (c) line 17 (bus 17 to bus 10, at 69 kV), (d) the current in the transformer from bus 9 to bus 17, on its 161 kV side, and (e) the total real power lost in the network.`,
            parts: [bnum('(a) Line 4', ampsPolar(base, 4), 'A'), bnum('(b) Line 5', ampsPolar(base, 5), 'A'), bnum('(c) Line 17', ampsPolar(base, 17), 'A'), bnum('(d) Transformer 9–17', ampsPolar(base, 21), 'A'), bnum('(e) Losses', lossMW(base), 'MW')],
            printed: [370.1, 358.8, 246.3, 105.5, null],
            hints: [T`Solve the load flow first (Newton–Raphson converges in about five iterations). A line’s per-unit current is $|V_a - V_b|/|z|$.`, T`Convert with the base current of the line’s own voltage level: $I_\text{base} = 100\,\text{MVA}/(\sqrt3 \times 161\,\text{kV}) = ${g(IB161)}\,\text{A}$ or $100/(\sqrt3 \times 69) = ${g(IB69)}\,\text{A}$.`, T`The total loss is the sum of every bus’s injected real power, generators positive and loads negative.`],
            steps: [T`(a) Line 4: $|V_{11} - V_2|/|z_4| = ${g(ampsPolar(base, 4) / IB161)}$ per unit, $\times ${g(IB161)} = ${g(ampsPolar(base, 4))}\,\text{A}$. (b) Line 5 carries ${g(ampsPolar(base, 5))} A.`,
                T`(c) Line 17: ${g(ampsPolar(base, 17) / IB69)} per unit $\times ${g(IB69)} = ${g(ampsPolar(base, 17))}\,\text{A}$. (d) The transformer: ${g(ampsPolar(base, 21) / IB161)} per unit, ${g(ampsPolar(base, 21))} A on the 161 kV side (${g(ampsPolar(base, 21) / IB161 * IB69)} A on the 69 kV side).`,
                T`(e) $\sum P_i = ${g(S1.re)} + 2.2 + 2.2 - 5.85 = ${g(lossMW(base) / 100)}$ per unit: ${g(lossMW(base))} MW, ${g(lossMW(base) / 585 * 100, 2)}% of the load.`],
            changes: 'Part 2 of the set: a few of the line currents asked instead of the full table, and the total loss added.',
            verify: () => { const {V, Y} = gaussSeidel(); let loss = 0; for (let i = 0; i < NB; i++) loss += busInj(Y, V, i).re; return [ampsGS(V, 4), ampsGS(V, 5), ampsGS(V, 17), ampsGS(V, 21), loss * 100]; }}),
    ]);

    /* ---------------- Problem set 3: contingencies, a generator’s voltage, a Thevenin equivalent ---------------- */
    const trip = newton({out: [21]}), L35 = {...LOADS, 10: [35, 10]}, heavy = newton({loads: L35});
    const tripAt = P => newton({out: [21], loads: {...LOADS, 10: [P, 10]}});
    const trip20 = tripAt(20);
    /* The nose of the PV curve at bus 10 with the transformer out, found once offline (it takes some 150 load flows,
       too slow to repeat every time the page loads): hold |V10|, solve for the load it carries, step |V10| down by
       0.002 from the tripped operating point and fit a parabola through the largest three. verify() finds the largest
       load a different way, by stepping the load up until the ordinary load flow fails. */
    const nose = {V: 0.5215058, P: 23.420721};
    /* A generator behind x_d = 2 on a 1.0 per unit bus through 0.1: terminal voltage for output p, q at its terminals. */
    const termV = (p, q, x = 0.1) => { let V = 1, th = 0;
        for (let i = 0; i < 60; i++) { const P = V * Math.sin(th) / x, Qv = (V * V - V * Math.cos(th)) / x, J = [[Math.sin(th) / x, V * Math.cos(th) / x], [(2 * V - Math.cos(th)) / x, V * Math.sin(th) / x]], d = rsolve(J, [p - P, q - Qv]); V += d[0]; th += d[1]; }
        return {V, th, ea: cabs(ca(cx(V), cm(cx(0, 2), cx(p / V, -q / V))))}; };
    const tv = [[1, 0], [0.5, 0.5], [0, -0.5]].map(([p, q]) => termV(p, q)), ev = [[1, 0], [1, 0.5], [0, -0.5]].map(([p, q]) => termV(p, q));
    /* Thevenin equivalent seen from bus 1: y11 and Vth = −Σ y1k Vk / y11 with the other buses’ voltages as solved. */
    const thev = (() => { const Y = ybus(), Vc = base.V.map((v, i) => pol(v, base.th[i])); let s = cx(0); for (let k = 1; k < NB; k++) s = ca(s, cm(Y[0][k], Vc[k]));
        const Vth = sc(-1, cd(s, Y[0][0])); return {y11: Y[0][0], Vth, Zth: cd(cx(1), Y[0][0])}; })();
    chapter('mit6691', {slug: 'ps3', title: 'Problem set 3', word: 'problem', url: url('ps3'), topic: 'power', level: 4, from: FROM, minutes: '40–60 min',
        prereq: T`A working load flow (problem set 2); power over a reactance, $p = \dfrac{VV_\infty}{x}\sin\theta$; a round-rotor generator’s internal voltage $e_{af} = V + jx_dI$; a Thevenin equivalent.`,
        idea: 'With a load flow in hand, the questions an operator asks become easy to answer: what if this transformer trips, what if that load grows? Here the answer to both together is that no operating point exists at all: the voltage collapses.'}, [
        Q('1a', {title: 'A transformer trips', minutes: '30–45 min', figs: ['system', 'lines'], text: T`${SYS} ${LF} The transformer between buses 9 and 17 trips out of service. Solve the load flow again and find (a) the voltage magnitude at bus 10 and (b) at bus 13, (c) the current in line 19 (bus 13 to bus 16, at 69 kV), and (d) the current in the transformer from bus 15 to bus 16, on its 161 kV side.`,
            parts: [bnum('(a) $|V_{10}|$', trip.V[9], 'pu', 0.002), bnum('(b) $|V_{13}|$', trip.V[12], 'pu', 0.002), bnum('(c) Line 19', ampsPolar(trip, 19), 'A'), bnum('(d) Transformer 15–16', ampsPolar(trip, 22), 'A')],
            printed: [0.6952, 0.7405, 567.5, 243.2],
            hints: [T`Take branch 21 out of $Y_\text{bus}$. Bus 17 is then joined only to bus 10, carries no load, and simply sits at bus 10’s voltage.`, T`All of the 69 kV network’s load now comes in through the transformer at bus 15–16 and down lines 19 and 18. Start Newton–Raphson from the normal solution or from a flat start.`],
            steps: [T`With the transformer out, the 69 kV loads at buses 10 and 13 (45 MW in all) are fed from one end only, over lines 19 and 18 in series.`,
                T`(a) $|V_{10}| = ${g(trip.V[9])}$ and (b) $|V_{13}| = ${g(trip.V[12])}$ per unit, about 30% and 26% low; bus 10’s angle swings to ${g(trip.th[9] * DEG, 3)}°.`,
                T`(c) Line 19 now carries ${g(ampsPolar(trip, 19))} A, against ${g(ampsPolar(base, 19))} A normally; (d) the transformer at bus 15–16 carries ${g(ampsPolar(trip, 22))} A on its 161 kV side (${g(ampsPolar(base, 22))} A before). The 9–17 transformer is needed for normal operation.`],
            changes: 'The first case of the set’s load-flow part; a few voltages and currents asked instead of the tables.',
            verify: () => { const {V} = gaussSeidel({out: [21]}); return [cabs(V[9]), cabs(V[12]), ampsGS(V, 19), ampsGS(V, 22)]; }}),
        Q('1b', {title: 'A load grows', minutes: '30–45 min', figs: ['system', 'lines'], text: T`${SYS} ${LF} With every element in service, the load at bus 10 grows from 15 to 35 MW (its reactive load stays 10 Mvar). Find (a) the voltage magnitude at bus 10 and (b) at bus 13, (c) the current in line 17 (bus 17 to bus 10) and (d) the current in the transformer from bus 9 to bus 17, on its 161 kV side.`,
            parts: [bnum('(a) $|V_{10}|$', heavy.V[9], 'pu', 0.002), bnum('(b) $|V_{13}|$', heavy.V[12], 'pu', 0.002), bnum('(c) Line 17', ampsPolar(heavy, 17), 'A'), bnum('(d) Transformer 9–17', ampsPolar(heavy, 21), 'A')],
            printed: [0.8867, 0.8821, 371.1, 159.0],
            hints: [T`Change bus 10’s scheduled injection to $-0.35 - j0.1$ per unit and solve again.`, T`Most of the extra 20 MW comes through the transformer at bus 9–17 and line 17.`],
            steps: [T`(a) $|V_{10}| = ${g(heavy.V[9])}$ and (b) $|V_{13}| = ${g(heavy.V[12])}$: bus 10 drops a further ${g((base.V[9] - heavy.V[9]) * 100, 2)}%.`,
                T`(c) Line 17 carries ${g(ampsPolar(heavy, 17))} A (${g(ampsPolar(base, 17))} A before) and (d) the transformer ${g(ampsPolar(heavy, 21))} A on its 161 kV side. Nothing is badly wrong, except a lower voltage on bus 10.`],
            changes: 'The second case of the set’s load-flow part; a few voltages and currents asked instead of the tables.',
            verify: () => { const {V} = gaussSeidel({loads: L35}); return [cabs(V[9]), cabs(V[12]), ampsGS(V, 17), ampsGS(V, 21)]; }}),
        Q('1c', {title: 'Both at once: voltage collapse', minutes: '45–60 min', figs: ['system', 'lines'], text: T`${SYS} ${LF} Now the transformer between buses 9 and 17 is out and the load at bus 10 grows (its reactive load stays 10 Mvar). (a) Find the voltage at bus 10 when its load is 20 MW. (b) Show that no load-flow solution exists at 35 MW: what is the largest real load bus 10 can take? (c) What is bus 10’s voltage at that largest load?`,
            parts: [bnum('(a) $|V_{10}|$ at 20 MW', trip20.V[9], 'pu', 0.002), bnum('(b) Largest load at bus 10', nose.P, 'MW'), bnum('(c) $|V_{10}|$ at that load', nose.V, 'pu', 0.02)],
            printed: [null, 23.5, null],
            hints: [T`Increase bus 10’s load step by step, starting each load flow from the last solution. Near the limit Newton–Raphson slows down; past it, it no longer converges at all.`, T`A cleaner way to the limit: hold $|V_{10}|$ fixed and treat its real load as the unknown. Lowering $|V_{10}|$ step by step traces the curve of load against voltage; the largest load is the top of that curve, the ‘nose’.`],
            steps: [T`(a) At 20 MW, $|V_{10}| = ${g(trip20.V[9])}$ per unit: already 37% low.`,
                T`(b) Holding $|V_{10}|$ and solving for the load, the load rises as the voltage falls, peaks and then falls again. The peak is ${g(nose.P)} MW: beyond that there is no solution, so 35 MW cannot be served, and as the load approaches the limit the voltage drops ever faster. That is voltage collapse.`,
                T`(c) At the nose $|V_{10}| = ${g(nose.V, 3)}$ per unit. Below it lies the lower half of the curve: mathematically valid solutions at very low voltage that no system could operate at.`],
            changes: T`The third case of the set’s load-flow part. The course reports 23.5 MW as the largest load at which its (decoupled, loosely converged) solver found a solution, with $|V_{10}| = 0.53$; the exact top of the curve is ${g(nose.P)} MW. Part (a) added.`,
            verify: () => { const {V} = gaussSeidel({out: [21], loads: {...LOADS, 10: [20, 10]}});
                /* the limit by loading bus 10 step by step until the load flow fails, then halving the step */
                let warm = trip, lo = 15, hi = 40; for (let P = 15.5; P < 40; P += 0.5) { const r = newton({out: [21], loads: {...LOADS, 10: [P, 10]}, warm}); if (!r.ok) { hi = P; break; } warm = r; lo = P; }
                for (let k = 0; k < 24; k++) { const m = (lo + hi) / 2, r = newton({out: [21], loads: {...LOADS, 10: [m, 10]}, warm}); if (r.ok) { lo = m; warm = r; } else hi = m; }
                /* the nose voltage by golden-section search on the load carried at a held voltage */
                const Pat = v => -newton({out: [21], fixV: {bus: 10, V: v}, warm: trip}).P[9];
                let a = 0.45, b = 0.6; for (let k = 0; k < 40; k++) { const m1 = b - 0.618 * (b - a), m2 = a + 0.618 * (b - a); if (Pat(m1) > Pat(m2)) b = m2; else a = m1; }
                return [cabs(V[9]), lo, (a + b) / 2]; }}),
        Q('2a', {title: 'A generator’s terminal voltage', level: 3, minutes: '20–30 min', figs: ['gen-bus'], text: T`A round-rotor generator is connected to a power system that looks, from the generator’s terminals, like a Thevenin source of 1.0 per unit behind a reactance of 0.1 per unit (resistance negligible), as shown. Find the generator’s terminal voltage when its output, measured at its terminals, is (a) $p = 1$, $q = 0$; (b) $p = 0.5$, $q = 0.5$; (c) $p = 0$, $q = -0.5$ per unit.`,
            parts: tv.map((r, i) => bnum(`(${'abc'[i]}) $V$`, r.V, 'pu', 0.002)),
            hints: [T`Put the infinite bus at angle 0 and the terminal voltage at $V\angle\theta$. The power the generator sends into the 0.1 reactance is $p = \dfrac{V\sin\theta}{0.1}$, $q = \dfrac{V^2 - V\cos\theta}{0.1}$.`, T`Eliminate $\theta$: $(V\cos\theta)^2 + (V\sin\theta)^2 = V^2$ gives a quadratic in $V^2$. Or solve the two equations together by Newton’s method.`],
            steps: [T`From $V\sin\theta = px$ and $V\cos\theta = V^2 - qx$ with $x = 0.1$: $(V^2 - qx)^2 + (px)^2 = V^2$, a quadratic in $u = V^2$: $u^2 - (1 + 2qx)u + (qx)^2 + (px)^2 = 0$. Take the larger root.`,
                T`(a) $p = 1$, $q = 0$: $V = ${g(tv[0].V)}$ at $\theta = ${g(tv[0].th * DEG, 3)}^\circ$. Even at unity power factor the terminal voltage sags a little: the reactance consumes reactive power that must come from the system.`,
                T`(b) $V = ${g(tv[1].V)}$ and (c) $V = ${g(tv[2].V)}$: reactive output raises the terminal voltage and absorbing reactive power lowers it, about 0.1 per unit of voltage for each per unit of reactive power here.`],
            changes: T`The set asks for plots over $-0.5 < q < 0.5$; three points are asked here. The course’s solution measures $q$ at the system end of the 0.1 reactance; here it is the machine’s output at its terminals, as the problem states (at $p = 1$, $q = 0$ the solution’s curve gives 1.005).`,
            verify: () => [[1, 0], [0.5, 0.5], [0, -0.5]].map(([p, q]) => { const x = 0.1, b = 1 + 2 * q * x, c = (q * x) ** 2 + (p * x) ** 2; return Math.sqrt((b + Math.sqrt(b * b - 4 * c)) / 2); })}),
        Q('2b', {title: 'A generator’s internal voltage', level: 3, minutes: '20–30 min', figs: ['gen-bus'], text: T`The round-rotor generator of the figure has synchronous reactance $x_d = 2$ per unit and is connected through 0.1 per unit to a 1.0 per unit infinite bus. Find its internal voltage $|e_{af}|$ when its output at its terminals is (a) $p = 1$, $q = 0$; (b) $p = 1$, $q = 0.5$; (c) $p = 0$, $q = -0.5$ per unit. (d) In case (c), is $e_{af}$ in phase with the terminal voltage or opposite to it?`,
            parts: [...ev.map((r, i) => bnum(`(${'abc'[i]}) $|e_{af}|$`, r.ea, 'pu', i === 2 ? 0.02 : 0.01)), bchoice('(d) $e_{af}$ in case (c)', ['in phase', 'opposite'], 'opposite')],
            hints: [T`First find the terminal voltage $V$ for each case (the previous problem’s quadratic). Then take $V$ as the reference: the current out of the machine is $I = (p - jq)/V$.`, T`$e_{af} = V + jx_dI$. With $p = 0$ the current is purely reactive and $e_{af} = V + x_dq/V$, a real number.`],
            steps: [T`(a) $V = ${g(ev[0].V)}$, $I = ${g(1 / ev[0].V)}$, $e_{af} = ${g(ev[0].V)} + j2 \times ${g(1 / ev[0].V)}$: $|e_{af}| = ${g(ev[0].ea)}$.`,
                T`(b) $V = ${g(ev[1].V)}$, $I = (1 - j0.5)/${g(ev[1].V)}$, so $e_{af} = ${g(ev[1].V + 1 / ev[1].V)} + j${g(2 / ev[1].V)}$ and $|e_{af}| = ${g(ev[1].ea)}$: over-excited, the field works hardest.`,
                T`(c) $V = ${g(ev[2].V)}$ and $e_{af} = V + 2q/V = ${g(ev[2].V)} - ${g(1 / ev[2].V)} = ${g(ev[2].V - 1 / ev[2].V)}$. (d) It is negative: the field has gone through zero and reversed. That is the kink in the course’s plot of $e_{af}$, and a machine absorbing so much reactive power with no load would not stay stable.`],
            changes: 'The second part of the set’s voltage problem: three points asked instead of the plots, and part (d) added. The output is measured at the machine’s terminals, as stated (the course’s solution measures q at the system end).',
            verify: () => { /* the terminal voltage from the quadratic, the current from the drop across the 0.1 reactance to the infinite bus */
                const out = [[1, 0], [1, 0.5], [0, -0.5]].map(([p, q]) => { const x = 0.1, b = 1 + 2 * q * x, c = (q * x) ** 2 + (p * x) ** 2, V = Math.sqrt((b + Math.sqrt(b * b - 4 * c)) / 2), Vt = pol(V, Math.asin(p * x / V)), I = cd(cs(Vt, cx(1)), cx(0, x)); return {e: ca(Vt, cm(cx(0, 2), I)), Vt}; });
                return [...out.map(r => cabs(r.e)), cm(out[2].e, conj(out[2].Vt)).re > 0 ? 'in phase' : 'opposite']; }}),
        Q('3', {title: 'The Thevenin equivalent at bus 1', minutes: '30–45 min', figs: ['system', 'lines'], text: T`${SYS} ${LF} The generating unit at bus 1 sees the rest of the network as a Thevenin equivalent: the voltage that would appear at bus 1 if its current were zero while every other bus voltage stayed as solved, behind the driving-point impedance. From the normal load-flow solution, find (a) the real and (b) the imaginary part of the driving-point admittance $y_{11}$, and (c) the magnitude and (d) the angle of the Thevenin voltage.`,
            parts: [bnum('(a) $G_{11}$', thev.y11.re, 'pu'), bnum('(b) $B_{11}$', thev.y11.im, 'pu'), bnum('(c) $|V_\\text{th}|$', cabs(thev.Vth), 'pu', 0.002), ang('(d) Angle of $V_\\text{th}$', cphase(thev.Vth))],
            printed: [6.36863, -36.0464, null, null],
            hints: [T`The current into bus 1 is $I_1 = y_{11}V_1 + \sum_{k\ne1} y_{1k}V_k$. Set it to zero with the other voltages fixed.`, T`$y_{11}$ is the sum of the admittances of the three lines that meet at bus 1 (lines 1, 2 and 5).`],
            steps: [T`(a, b) $y_{11} = \dfrac1{z_1} + \dfrac1{z_2} + \dfrac1{z_5} = ${g(thev.y11.re)} - j${g(-thev.y11.im)}$, so the Thevenin impedance is $1/y_{11} = ${g(thev.Zth.re)} + j${g(thev.Zth.im)}$ per unit.`,
                T`(c, d) $V_\text{th} = -\dfrac1{y_{11}}\sum_{k\ne1} y_{1k}V_k = ${g(thev.Vth.re)} - j${g(-thev.Vth.im)} = ${g(cabs(thev.Vth))}\angle${g(cphase(thev.Vth), 3)}^\circ$.`,
                T`A check: $I_1 = (V_1 - V_\text{th})\,y_{11}$ must carry the swing plant’s $S_1 = ${g(S1.re)} + j${g(S1.im)}$: $(1 - V_\text{th})\,y_{11} = ${g(cm(cs(cx(1), thev.Vth), thev.y11).re)} ${cm(cs(cx(1), thev.Vth), thev.y11).im < 0 ? '-' : '+'} j${g(Math.abs(cm(cs(cx(1), thev.Vth), thev.y11).im))} = S_1^*/V_1^*$. It does.`],
            changes: 'The set’s third problem, with the parts of the equivalent asked one by one.',
            verify: () => { const {V, Y} = gaussSeidel(), y11 = [1, 2, 5].reduce((s, k) => ca(s, cd(cx(1), zLine(k))), cx(0)), s1 = busInj(Y, V, 0), I1 = conj(cd(s1, V[0])), Vth = cs(V[0], cd(I1, y11));
                return [y11.re, y11.im, cabs(Vth), cphase(Vth)]; }}),
    ]);

    /* ---------------- Problem set 4: the generator at its rated point ---------------- */
    const M1 = machine(0.1), TM = -torque(M1, M1.x0); // the steam turbine’s torque, equal and opposite to the rated electrical torque
    const GENTXT = T`A large turbine generator is rated 907 MVA at 24 kV line to line, with inertia constant $H = 4.0\,\text{s}$; its direct- and quadrature-axis equivalent circuits are shown, all values in per unit (in the direct axis: armature resistance $r_a = 0.0058$, leakage $x_{al} = 0.1$, magnetizing $x_{ad} = 2.1$, damper $x_{kdl} = 0.183$ and $r_{kd} = 0.00706$, field $x_{fl} = 0.42$ and $r_f = 0.00134$; in the quadrature axis $x_{aq} = 1.9$, damper $x_{kql} = 0.128$ and $r_{kq} = 0.079$).`;
    const DQTXT = T`Take the terminal voltage as the reference and $\delta$ as the angle by which the q axis leads it, with the d axis $90^\circ$ behind the q axis, so that $v_d = V\sin\delta$ and $v_q = V\cos\delta$.`;
    /* The rated point a second way: bisect for the δ at which the d-axis voltage equation holds, v_d = x_q i_q − r_a i_d. */
    const ratedCheck = () => { const psi = -Math.acos(0.85), xq = M1.xq, ra = GEN.ra, f = d => Math.sin(d) - (xq * Math.cos(d - psi) - ra * Math.sin(d - psi)), d = bis(f, 0.1, 1.4);
        const id = Math.sin(d - psi), iq = Math.cos(d - psi), ea = Math.cos(d) + ra * iq + M1.xd * id; return {d, id, iq, ea, ifd: ea / GEN.xad}; };
    chapter('mit6691', {slug: 'ps4', title: 'Problem set 4', word: 'problem', url: url('ps4'), topic: 'power', level: 3, from: FROM, minutes: '25–35 min',
        prereq: T`Two-reaction theory of a synchronous machine: $x_d = x_{ad} + x_{al}$, $x_q = x_{aq} + x_{al}$; the voltage behind $r_a + jx_q$ lies on the q axis; per-unit flux linkages $\psi = x\,i$ summed over the windings on each axis.`,
        idea: 'Before you can simulate a machine you need its state: not just the terminal quantities but the flux in every winding. This set finds them for a 907 MVA turbine generator at full load, and checks the result the way a simulation would, by computing the torque two ways.'}, [
        Q('1', {title: 'The phasor diagram at rated load', minutes: '20–30 min', figs: ['dq'], text: T`${GENTXT} It runs at rated kVA and 0.85 power factor lagging (over-excited), at rated terminal voltage. ${DQTXT} Find (a) the torque angle $\delta$; the (b) d- and (c) q-axis components of the armature current (generator convention, so both are positive here); (d) the internal voltage $e_{af}$ (the voltage behind synchronous reactance); and the terminal voltage’s (e) d- and (f) q-axis components.`,
            parts: [ang('(a) $\\delta$', M1.delta * DEG), bnum('(b) $i_d$', M1.idg, 'pu'), bnum('(c) $i_q$', M1.iqg, 'pu'), bnum('(d) $e_{af}$', M1.ea, 'pu'), bnum('(e) $v_d$', Math.sin(M1.delta), 'pu'), bnum('(f) $v_q$', Math.cos(M1.delta), 'pu')],
            printed: [39.5009, 0.94715, 0.320792, 2.85721, null, null],
            hints: [T`$x_d = 2.2$ and $x_q = 2.0$. The current is $I = 0.85 - j0.527$ (1 per unit, lagging by $31.8^\circ$).`, T`$E_1 = V + (r_a + jx_q)I$ lies on the q axis, so its angle is $\delta$. Then $i_d = |I|\sin(\delta - \psi)$ and $i_q = |I|\cos(\delta - \psi)$, where $\psi$ is the current’s angle.`, T`$E_1$ is not $e_{af}$: the d-axis current sees $x_d$, not $x_q$, so $e_{af} = |E_1| + (x_d - x_q)\,i_d$.`],
            steps: [T`$E_1 = 1 + (0.0058 + j2.0)(0.85 - j0.5268) = ${g(ca(cx(1), cm(cx(GEN.ra, M1.xq), cx(0.85, -Math.sqrt(1 - 0.85 ** 2)))).re)} + j${g(ca(cx(1), cm(cx(GEN.ra, M1.xq), cx(0.85, -Math.sqrt(1 - 0.85 ** 2)))).im)}$, so (a) $\delta = ${g(M1.delta * DEG)}^\circ$.`,
                T`The current lags the voltage by $\psi = -31.79^\circ$, so it is $\delta - \psi = ${g((M1.delta + Math.acos(0.85)) * DEG)}^\circ$ behind the q axis: (b) $i_d = \sin ${g((M1.delta + Math.acos(0.85)) * DEG)}^\circ = ${g(M1.idg)}$ and (c) $i_q = \cos ${g((M1.delta + Math.acos(0.85)) * DEG)}^\circ = ${g(M1.iqg)}$.`,
                T`(d) $e_{af} = |E_1| + (x_d - x_q)i_d = ${g(M1.ea - 0.2 * M1.idg)} + 0.2 \times ${g(M1.idg)} = ${g(M1.ea)}$ per unit.`,
                T`(e) $v_d = \sin\delta = ${g(Math.sin(M1.delta))}$ and (f) $v_q = \cos\delta = ${g(Math.cos(M1.delta))}$. A check: $v_di_d + v_qi_q = ${g(Math.sin(M1.delta) * M1.idg + Math.cos(M1.delta) * M1.iqg)} = 0.85$, the real power.`],
            changes: T`Part 1 of the set, with the values off the phasor diagram asked instead of the drawing. The course’s solution gives as “d- and q-axis voltage” the components of the voltage behind $r_a$ (0.6416 and 0.7735, equal to $-\psi_q$ and $\psi_d$); the terminal voltage’s components are asked here.`,
            verify: () => { const r = ratedCheck(); return [r.d * DEG, r.id, r.iq, r.ea, Math.sin(r.d), Math.cos(r.d)]; }}),
        Q('2', {title: 'The fluxes inside the machine', minutes: '25–35 min', figs: ['dq'], text: T`${GENTXT} It runs at rated kVA, 0.85 power factor lagging, rated voltage. ${DQTXT} In this convention, with the generator’s currents $i_d, i_q$, the steady-state stator equations are $\psi_d = v_q + r_ai_q$ and $\psi_q = -(v_d + r_ai_d)$. Find (a) $\psi_d$ and (b) $\psi_q$, the damper fluxes (c) $\psi_{kd}$ and (d) $\psi_{kq}$, (e) the field current $i_f$ and (f) the field flux $\psi_f$, all in per unit.`,
            parts: [bnum('(a) $\\psi_d$', M1.psid, 'pu'), bnum('(b) $\\psi_q$', M1.psiq, 'pu'), bnum('(c) $\\psi_{kd}$', M1.psikd, 'pu'), bnum('(d) $\\psi_{kq}$', M1.psikq, 'pu'), bnum('(e) $i_f$', M1.ifd, 'pu'), bnum('(f) $\\psi_f$', M1.psif, 'pu')],
            printed: [0.773476, -0.641583, 0.868191, -0.609504, 1.36057, 1.43963],
            hints: [T`Find $\delta$, $i_d$, $i_q$ and $e_{af}$ first (the phasor diagram: $E_1 = V + (r_a + jx_q)I$ is on the q axis).`, T`In steady state the dampers carry no current, so each damper links the air-gap flux of its axis: the stator flux plus the flux of the stator’s own leakage, $\psi_{kd} = \psi_d + x_{al}i_d$ and $\psi_{kq} = \psi_q + x_{al}i_q$.`, T`$e_{af} = x_{ad}i_f$, and the field links the air-gap flux plus its own leakage flux: $\psi_f = \psi_{kd} + x_{fl}i_f$.`],
            steps: [T`From the phasor diagram: $\delta = ${g(M1.delta * DEG)}^\circ$, $i_d = ${g(M1.idg)}$, $i_q = ${g(M1.iqg)}$, $e_{af} = ${g(M1.ea)}$.`,
                T`(a) $\psi_d = \cos\delta + r_ai_q = ${g(Math.cos(M1.delta))} + 0.0058 \times ${g(M1.iqg)} = ${g(M1.psid)}$; (b) $\psi_q = -(\sin\delta + r_ai_d) = ${g(M1.psiq)}$.`,
                T`(c) $\psi_{kd} = ${g(M1.psid)} + 0.1 \times ${g(M1.idg)} = ${g(M1.psikd)}$; (d) $\psi_{kq} = ${g(M1.psiq)} + 0.1 \times ${g(M1.iqg)} = ${g(M1.psikq)}$.`,
                T`(e) $i_f = e_{af}/x_{ad} = ${g(M1.ea)}/2.1 = ${g(M1.ifd)}$; (f) $\psi_f = ${g(M1.psikd)} + 0.42 \times ${g(M1.ifd)} = ${g(M1.psif)}$. With the machine’s rotor angle, these five fluxes and the speed are the seven states a simulation starts from.`],
            changes: 'Part 2 of the set: the five internal fluxes, with the field current asked as well.',
            verify: () => { /* the flux–current relations directly, with currents into the machine: i_d = −i_d(gen), dampers idle */
                const r = ratedCheck(), x = M1, idm = -r.id, iqm = -r.iq; return [x.xd * idm + GEN.xad * r.ifd, x.xq * iqm, GEN.xad * idm + GEN.xad * r.ifd, GEN.xaq * iqm, r.ifd, GEN.xad * idm + x.xf * r.ifd]; }}),
        Q('3', {title: 'Torque two ways', level: 2, minutes: '10–15 min', figs: ['dq'], text: T`${GENTXT} At rated kVA and 0.85 power factor lagging its d- and q-axis currents are $i_d = ${g(M1.idg)}$ and $i_q = ${g(M1.iqg)}$ per unit, and its stator fluxes $\psi_d = ${g(M1.psid)}$ and $\psi_q = ${g(M1.psiq)}$. Find (a) the armature loss and (b) the torque from the power balance (output plus armature loss; per-unit power and torque are the same at synchronous speed), and (c) the torque as flux times current, $\psi_di_q - \psi_qi_d$. (d) The machine has two poles and turns at 3600 RPM: what is the torque in meganewton-metres?`,
            parts: [bnum('(a) Armature loss', GEN.ra * (M1.idg ** 2 + M1.iqg ** 2), 'pu'), bnum('(b) $T$ from power', 0.85 + GEN.ra, 'pu'), bnum('(c) $T = \\psi_di_q - \\psi_qi_d$', M1.psid * M1.iqg - M1.psiq * M1.idg, 'pu'), bnum('(d) Torque', (0.85 + GEN.ra) * 907e6 / W0 / 1e6, 'MN·m')],
            printed: [null, 0.8558, 0.8558, null],
            hints: [T`The armature loss is $r_a(i_d^2 + i_q^2) = r_a|I|^2$.`, T`Torque base: rated power over mechanical speed. A two-pole machine at 3600 RPM turns at $2\pi \cdot 60\ \text{rad/s}$.`],
            steps: [T`(a) $|I| = 1$, so the loss is $r_a = 0.0058$ per unit. (b) The turbine must supply $0.85 + 0.0058 = 0.8558$ per unit.`,
                T`(c) $\psi_di_q - \psi_qi_d = ${g(M1.psid)} \times ${g(M1.iqg)} + ${g(-M1.psiq)} \times ${g(M1.idg)} = ${g(M1.psid * M1.iqg - M1.psiq * M1.idg)}$: the same, so the fluxes are consistent.`,
                T`(d) $T_\text{base} = 907\times10^6/(2\pi \cdot 60) = ${g(907 / W0)}\,\text{MN}\cdot\text{m}$, so $T = 0.8558 \times ${g(907 / W0)} = ${g(0.8558 * 907 / W0)}\,\text{MN}\cdot\text{m}$.`],
            changes: 'Part 3 of the set, with the armature loss and the torque in newton-metres added.',
            verify: () => { const r = ratedCheck(), ps = [M1.xd * -r.id + GEN.xad * r.ifd, M1.xq * -r.iq], Pout = Math.sin(r.d) * r.id + Math.cos(r.d) * r.iq, loss = GEN.ra * (r.id ** 2 + r.iq ** 2);
                return [loss, Pout + loss, ps[0] * r.iq - ps[1] * r.id, (Pout + loss) * 907e6 / (2 * Math.PI * 3600 / 60) / 1e6]; }}),
    ]);

    /* ---------------- Problem set 5: faults, stability and eigenvalues ---------------- */
    /* Peaks over a simulation: torque, current-vector magnitude, field current. */
    const peaks = (m, f, x0, tEnd, h, step = rk4, cur = currents) => { let x = [...x0], T = 0, I = 0, F = 0;
        for (let t = 0; t < tEnd - h / 2; t += h) { x = step(f, x, h); const c = cur(m, x), te = x[0] * c.iq - x[1] * c.id; T = Math.max(T, Math.abs(te)); I = Math.max(I, Math.hypot(c.id, c.iq)); F = Math.max(F, c.ifd); }
        return {T, I, F}; };
    /* The simulations' results are stored, found once offline with the code below them in verify()'s place: fourth-order
       Runge–Kutta with 50 µs steps (0.2 ms for the open-circuit search) and the currents from the inverted inductance
       matrices. They take too long to repeat on every page load. Each verify() repeats its simulation with Heun's method
       at smaller steps, the currents found by solving the inductance relations at every step. */
    const fault = {T: 5.309245, I: 9.084703, F: 3.633340}; // V = 0 at t = 0, half a second
    const X120 = [1, 0, 1, 0, 1 + GEN.xfl / GEN.xad, W0, -2 * Math.PI / 3];
    const sync120 = {T: 11.509945, I: 14.869182, F: 4.619874}; // connected 120° out of phase, one second
    /* Open circuit: i_d = i_q = 0, so the stator fluxes follow the rotor’s and only ψkd, ψkq, ψf, ω, δ remain. */
    const openModel = m => { const {yd, yq} = m, p = m.p, a = yd[1][1] - yd[0][1] ** 2 / yd[0][0], b = yd[1][2] - yd[0][1] * yd[0][2] / yd[0][0], c = yd[2][2] - yd[0][2] ** 2 / yd[0][0], e = yq[1][1] - yq[0][1] ** 2 / yq[0][0];
        return x => { const [pkd, pkq, pf, om] = x; return [-W0 * p.rkd * (a * pkd + b * pf), -W0 * p.rkq * e * pkq, W0 * m.vf - W0 * p.rf * (b * pkd + c * pf), W0 / (2 * p.H) * TM, om - W0]; }; };
    /* Reclosing: the stator fluxes that make i_d = i_q = 0, the voltage-divider relation of the course. */
    const reclose = (m, y) => [-(m.yd[0][1] * y[0] + m.yd[0][2] * y[2]) / m.yd[0][0], -(m.yq[0][1] * y[1]) / m.yq[0][0], ...y];
    const openFor = (m, tc, h, step) => { let y = [M1.psikd, M1.psikq, M1.psif, W0, M1.delta]; const n = Math.max(1, Math.round(tc / h)); for (let k = 0; k < n; k++) y = step(openModel(m), y, tc / n); return reclose(m, y); };
    /* Critical open time: bisection on t_o, the machine counted as lost if δ runs 2π past its start within 3 s of
       reconnection. While open the rotor accelerates uniformly, so the angle at reconnection follows from t_o. */
    const crit = (tc => ({tc, dRe: M1.delta + W0 * TM / (4 * GEN.H) * tc * tc}))(0.3160995);
    /* Small-signal model: the course lumps the 0.1 line reactance into the leakage (x_al = 0.2) with the rated point at the bus. */
    const M2 = machine(0.2);
    const eig = (() => { const m = M2, {yd, yq} = m, C = 0.5 * W0 / GEN.H, d = m.delta, id = -m.idg, iq = -m.iqg, ra = GEN.ra, Z = () => Array(7).fill(0);
        const [ydd, ydk, ydf] = yd[0], ykd = yd[1][1], ykf = yd[1][2], yff = yd[2][2], yqq = yq[0][0], yqk = yq[0][1], ykq = yq[1][1];
        /* states ψd, ψkd, ψf, ψq, ψkq, ω, δ, as in the course’s script */
        const M = [Z(), Z(), Z(), Z(), Z(), Z(), Z()];
        M[0] = [-W0 * ra * ydd, -W0 * ra * ydk, -W0 * ra * ydf, W0, 0, m.psiq, W0 * Math.cos(d)];
        M[1] = [-W0 * GEN.rkd * ydk, -W0 * GEN.rkd * ykd, -W0 * GEN.rkd * ykf, 0, 0, 0, 0];
        M[2] = [-W0 * GEN.rf * ydf, -W0 * GEN.rf * ykf, -W0 * GEN.rf * yff, 0, 0, 0, 0];
        M[3] = [-W0, 0, 0, -W0 * ra * yqq, -W0 * ra * yqk, -m.psid, -W0 * Math.sin(d)];
        M[4] = [0, 0, 0, -W0 * GEN.rkq * yqk, -W0 * GEN.rkq * ykq, 0, 0];
        M[5] = [C * (iq - ydd * m.psiq), -C * ydk * m.psiq, -C * ydf * m.psiq, C * (yqq * m.psid - id), C * yqk * m.psid, 0, 0];
        M[6] = [0, 0, 0, 0, 0, 1, 0];
        /* characteristic polynomial (Faddeev–LeVerrier), roots by Durand–Kerner */
        const mm = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
        let Mk = M.map((r, i) => r.map((_, j) => i === j ? 1 : 0)); const c = [1];
        for (let k = 1; k <= 7; k++) { const AM = mm(M, Mk), ck = -AM.reduce((s, r, i) => s + r[i], 0) / k; c.push(ck); Mk = AM.map((r, i) => r.map((v, j) => v + (i === j ? ck : 0))); }
        const poly = z => c.reduce((s, ck) => ca(cm(s, z), cx(ck)), cx(0));
        let z = [...Array(7).keys()].map(k => pol(100, 2 * Math.PI * k / 7 + 0.4));
        for (let it = 0; it < 300; it++) z = z.map((zi, i) => { let den = cx(1); z.forEach((zj, j) => { if (j !== i) den = cm(den, cs(zi, zj)); }); return cs(zi, cd(poly(zi), den)); });
        const swing = z.find(q => q.im > 1 && q.im < 100), field = z.filter(q => Math.abs(q.im) < 1e-6).sort((a, b) => Math.abs(a.re) - Math.abs(b.re))[0], stator = z.find(q => q.im > 100);
        const w2 = swing.re ** 2 + swing.im ** 2; return {z, swing, field, stator, A: w2 * 2 * GEN.H / W0, B: -2 * swing.re * 2 * GEN.H / W0}; })();
    const MODELTXT = T`Use the course’s simulation model, in per unit with time in seconds, $\omega_0 = 2\pi \cdot 60$ and currents into the machine: $\dot\psi_d = \omega_0v_d + \omega\psi_q - \omega_0r_ai_d$, $\dot\psi_q = \omega_0v_q - \omega\psi_d - \omega_0r_ai_q$, $\dot\psi_{kd} = -\omega_0r_{kd}i_{kd}$, $\dot\psi_{kq} = -\omega_0r_{kq}i_{kq}$, $\dot\psi_f = \omega_0v_f - \omega_0r_fi_f$, $\dot\omega = \dfrac{\omega_0}{2H}(T_e + T_m)$, $\dot\delta = \omega - \omega_0$, with $T_e = \psi_di_q - \psi_qi_d$, the currents found from the fluxes through each axis’s inductance matrix (from the figure’s circuits), and a stiff bus of voltage $V$ giving $v_d = V\sin\delta$, $v_q = V\cos\delta$.`;
    const STARTTXT = T`It starts at its rated point (907 MVA, 0.85 power factor lagging, 1 per unit voltage), where $\psi_d = ${g(M1.psid)}$, $\psi_q = ${g(M1.psiq)}$, $\psi_{kd} = ${g(M1.psikd)}$, $\psi_{kq} = ${g(M1.psikq)}$, $\psi_f = ${g(M1.psif)}$, $\delta = ${g(M1.delta, 4)}\,\text{rad}$, with constant turbine torque $T_m = ${g(TM)}$ and field voltage $v_f = r_fi_f = ${g(M1.vf)}$.`;
    chapter('mit6691', {slug: 'ps5', title: 'Problem set 5', word: 'problem', url: url('ps5'), topic: 'power', level: 4, from: FROM, minutes: '45–60 min',
        prereq: T`The seventh-order (Park) model of a synchronous machine: flux linkages as states, currents from the inverse inductance matrices; numerical integration of stiff ODEs; linearization $\dot S = MS$ and eigenvalues; the swing equation $\dfrac{2H}{\omega_0}\ddot\delta = T_e + T_m$.`,
        idea: 'With the machine’s state in hand, a simulation can answer what a phasor diagram cannot: how hard a fault twists the shaft, how long the machine can be cut off and still pull back into step, what a wiring mistake does, and how fast its swings die away.'}, [
        Q('1', {title: 'A fault at the terminals', minutes: '45–60 min', figs: ['dq'], text: T`${GENTXT} ${MODELTXT} ${STARTTXT} At $t = 0$ a fault sets the terminal voltage to zero ($V = 0$). Simulate the first half second and find (a) the largest magnitude of the electrical torque, (b) the largest magnitude of the armature current, $\sqrt{i_d^2 + i_q^2}$, and (c) the largest field current, all in per unit.`,
            parts: [bnum('(a) Peak $|T_e|$', fault.T, 'pu'), bnum('(b) Peak $|i|$', fault.I, 'pu'), bnum('(c) Peak $i_f$', fault.F, 'pu')],
            hints: [T`Invert each axis’s inductance matrix once: $\begin{bmatrix}i_d\\i_{kd}\\i_f\end{bmatrix} = \begin{bmatrix}x_d & x_{ad} & x_{ad}\\x_{ad} & x_{kd} & x_{ad}\\x_{ad} & x_{ad} & x_f\end{bmatrix}^{-1}\begin{bmatrix}\psi_d\\\psi_{kd}\\\psi_f\end{bmatrix}$ with $x_{kd} = x_{ad} + x_{kdl}$ and $x_f = x_{ad} + x_{fl}$, and likewise on the q axis.`, T`The stator fluxes oscillate at 60 Hz in the rotor’s frame after the fault, so the step must be a small fraction of a cycle: fourth-order Runge–Kutta with $50\,\mu\text{s}$ steps is plenty.`, T`Track $T_e$, $\sqrt{i_d^2 + i_q^2}$ and $i_f$ at every step and keep the largest.`],
            steps: [T`With $V = 0$ the stator’s flux is trapped at the instant of the fault and the rotor turns under it: in the rotor’s frame it appears as a 60 Hz oscillation, which the dampers and field oppose with large currents.`,
                T`(a) The torque swings at 60 Hz between about ${g(-fault.T, 3)} and +3.7 per unit: its largest magnitude is ${g(fault.T)} per unit, about six times the rated torque, applied suddenly to the shaft.`,
                T`(b) The armature current peaks at ${g(fault.I)} per unit in the first half cycle (set by the subtransient reactance, about 0.2), then decays as the damper currents die away. (c) The field current jumps from ${g(M1.ifd)} to ${g(fault.F)} per unit to hold the field’s flux linkage.`],
            changes: T`The set asks for plots of the phase currents and torque; their peaks are asked here, the current as the magnitude $\sqrt{i_d^2 + i_q^2}$, which does not depend on the instant in the cycle when the fault strikes. The course’s scripts take the q-axis damper reactance as $x_{ad} + x_{kql}$; with the figure’s $x_{aq} + x_{kql}$ used here, the peak torque is a little lower than the course’s scripts give (about 5.4 per unit).`,
            verify: () => { const p = peaks(M1, model(M1, 0, TM, M1.vf, currentsSolve), M1.x0, 0.5, 2e-5, heun, currentsSolve); return [p.T, p.I, p.F]; }}),
        Q('2', {title: 'How long can it be cut off?', minutes: '45–60 min', figs: ['dq'], text: T`${GENTXT} ${MODELTXT} ${STARTTXT} At $t = 0$ the generator is suddenly open-circuited ($i_d = i_q = 0$), while the turbine keeps driving it; after a time $t_o$ it is reconnected to the 1 per unit bus. (a) What is the longest $t_o$ for which it pulls back into synchronism? (b) At that $t_o$, what is the torque angle at the instant of reconnection?`,
            parts: [bnum('(a) Critical open time', crit.tc * 1e3, 'ms', 0.02), ang('(b) $\\delta$ at reconnection', crit.dRe * DEG)],
            hints: [T`While open, only $\psi_{kd}$, $\psi_{kq}$, $\psi_f$, $\omega$ and $\delta$ evolve: with $i_d = 0$, eliminate $\psi_d$ from the d-axis current equations (and $\psi_q$ likewise), and the electrical torque is zero, so the rotor accelerates steadily.`, T`At reconnection, choose $\psi_d$ and $\psi_q$ so that $i_d = i_q = 0$ at that instant: $\psi_d = -(y_{dk}\psi_{kd} + y_{df}\psi_f)/y_{dd}$ and $\psi_q = -y_{qk}\psi_{kq}/y_{qq}$.`, T`Then integrate the full model for a few seconds. If $\delta$ runs away (the machine slips a pole), $t_o$ was too long. Bisect on $t_o$.`],
            steps: [T`Open, the rotor accelerates under the full turbine torque: $\delta = \delta_0 + \dfrac{\omega_0T_m}{4H}t^2$, so after $t_o$ it has gained $${g(W0 * TM / (4 * GEN.H))}\,t_o^2$ radians and is running fast.`,
                T`(a) Bisecting on $t_o$, the machine recovers for $t_o$ up to ${g(crit.tc * 1e3, 4)} ms and slips poles for anything longer. Reclosed later, it oscillates with $\delta$ running away by $2\pi$ each slip.`,
                T`(b) At the critical $t_o$, $\delta = ${g(M1.delta, 4)} + ${g(W0 * TM / (4 * GEN.H))} \times ${g(crit.tc, 4)}^2 = ${g(crit.dRe, 4)}\,\text{rad} = ${g(crit.dRe * DEG)}^\circ$: well past $90^\circ$, but the damper and field currents and the speed still allow it to be caught, just. A 60 Hz cycle lasts 17 ms, so a breaker’s timing is critical.`],
            changes: T`Part 2 of the set. The course finds the critical time between 300 and 301 ms, but its scripts take the q-axis damper reactance as $x_{ad} + x_{kql}$ (with that, this book’s integrator gives 306 ms). With the figure’s $x_{aq} + x_{kql}$ it is ${g(crit.tc * 1e3)} ms. Part (b) added.`,
            verify: () => { /* Heun’s method with the currents found by solving the inductance relations at every step; the angle at reconnection from the uniform acceleration while open */
                const held = tc => { const h = 1e-4; let x = openFor(M1, tc, h, heun); const f = model(M1, 1, TM, M1.vf, currentsSolve);
                    for (let t = tc; t < 3; t += h) { x = heun(f, x, h); if (x[6] > M1.delta + 2 * Math.PI) return false; } return true; };
                let lo = 0.3, hi = 0.33; for (let k = 0; k < 12; k++) { const m = (lo + hi) / 2; if (held(m)) lo = m; else hi = m; }
                const tc = (lo + hi) / 2; return [tc * 1e3, (M1.delta + W0 * TM / (4 * GEN.H) * tc * tc) * DEG]; }}),
        Q('3', {title: 'Synchronized 120° out of phase', minutes: '45–60 min', figs: ['dq'], text: T`${GENTXT} ${MODELTXT} In a new plant, the synchronizing equipment is miswired, so the first time the generator is connected to the system it is $120^\circ$ out of phase. Before connection it runs at synchronous speed on open circuit making 1 per unit voltage: $\psi_d = \psi_{kd} = 1$, $\psi_q = \psi_{kq} = 0$, $\psi_f = 1 + x_{fl}/x_{ad}$, field voltage $v_f = r_f/x_{ad}$, no turbine torque ($T_m = 0$). At $t = 0$ it is connected to a stiff 1 per unit bus with $\delta = -120^\circ$. Simulate the first second and find (a) the largest magnitude of the electrical torque, (b) the largest armature current $\sqrt{i_d^2 + i_q^2}$, and (c) the largest field current, in per unit.`,
            parts: [bnum('(a) Peak $|T_e|$', sync120.T, 'pu'), bnum('(b) Peak $|i|$', sync120.I, 'pu'), bnum('(c) Peak $i_f$', sync120.F, 'pu')],
            hints: [T`The same model and integrator as for a fault; only the initial state, $T_m$ and $v_f$ differ.`, T`The voltage across the machine at connection is the difference of two unit phasors $120^\circ$ apart, $\sqrt3$ per unit, driven through the subtransient reactances.`],
            steps: [T`At connection the bus and the machine’s internal voltage are $120^\circ$ apart, so $\sqrt3 \approx 1.7$ per unit of voltage drives current through the small subtransient reactance, and the rotor is yanked toward the bus’s phase.`,
                T`(a) The torque peaks at ${g(sync120.T)} per unit within the first cycle, more than thirteen times rated: worse than a terminal fault, and enough to damage a shaft or coupling.`,
                T`(b) The armature current reaches ${g(sync120.I)} per unit and (c) the field current ${g(sync120.F)} per unit. The rotor then swings and settles into step with the bus.`],
            changes: T`Part 3 of the set; the peaks are asked instead of the plots. With the figure’s q-axis damper reactance ($x_{aq} + x_{kql}$; the course’s scripts use $x_{ad} + x_{kql}$) the peak torque is ${g(sync120.T, 3)} per unit, where the course’s scripts give about 15.`,
            verify: () => { const p = peaks(M1, model(M1, 1, 0, GEN.rf / GEN.xad, currentsSolve), X120, 1, 2e-5, heun, currentsSolve); return [p.T, p.I, p.F]; }}),
        Q('4', {title: 'Eigenvalues and the swing equation', minutes: '45–60 min', figs: ['dq'], text: T`${GENTXT} ${MODELTXT} The generator is connected to an infinite bus through a reactance of 0.1 per unit and driven by a steam turbine acting as a pure torque source. As the course does, lump the 0.1 into the armature leakage ($x_{al} = 0.2$) and take the rated operating point (1 per unit current at 0.85 power factor lagging, 1 per unit voltage) at the infinite bus. Linearize the model about that point, $\dot S = MS$, and find its eigenvalues. (a) The swing mode is a complex pair $-\sigma \pm j\omega_s$: find $\sigma$ and (b) $\omega_s$. (c) One eigenvalue, the field’s, is real and small: find its magnitude. A simple model of the swings is $\dfrac{2H}{\omega_0}\ddot\delta_1 + B\dot\delta_1 + A\delta_1 = 0$: find the (d) $A$ and (e) $B$ that give it the same swing frequency and damping.`,
            parts: [bnum('(a) $\\sigma$', -eig.swing.re, 's⁻¹'), bnum('(b) $\\omega_s$', eig.swing.im, 'rad/s'), bnum('(c) Field eigenvalue', -eig.field.re, 's⁻¹'), bnum('(d) $A$', eig.A, 'pu'), bnum('(e) $B$', eig.B, 'pu·s')],
            printed: [1.22, 9.55, 0.49, 1.97, null],
            hints: [T`Perturb every state, $\psi = \psi_0 + \psi_1$ and so on, and keep first-order terms: $\omega\psi_q$ becomes $\omega_0\psi_{q1} + \omega_1\psi_{q0}$, $V\sin\delta$ becomes $V\cos\delta_0\,\delta_1$, and $T_{e1} = \psi_{d0}i_{q1} + \psi_{d1}i_{q0} - \psi_{q0}i_{d1} - \psi_{q1}i_{d0}$.`, T`Write the currents in terms of the fluxes with the inverse inductance matrices, collect the $7\times7$ matrix $M$ and find its eigenvalues numerically. Expect a fast stator pair near $\pm j377$, a slower swing pair near $\pm j10$, and three real values for the dampers and field.`, T`The simple model’s characteristic equation is $s^2 + \dfrac{\omega_0B}{2H}s + \dfrac{\omega_0A}{2H} = 0$; match it to $(s + \sigma)^2 + \omega_s^2$.`],
            steps: [T`The eigenvalues of $M$: $${eig.z.slice().sort((a, b) => a.re - b.re).map(q => Math.abs(q.im) < 1e-6 ? g(q.re) : `${g(q.re)} ${q.im < 0 ? '-' : '+'} j${g(Math.abs(q.im))}`).join(', ')}$.`,
                T`The pair near $\pm j${g(eig.stator.im, 3)}$ is the stator’s (the 60 Hz transient seen in the rotor’s frame). (a, b) The swing pair is $${g(eig.swing.re)} \pm j${g(eig.swing.im)}$: $\sigma = ${g(-eig.swing.re)}\,\text{s}^{-1}$ and the rotor swings at ${g(eig.swing.im / (2 * Math.PI), 3)} Hz.`,
                T`(c) The smallest real eigenvalue, $${g(eig.field.re)}$, belongs to the field: its time constant is ${g(-1 / eig.field.re, 3)} s. The other two real eigenvalues belong to the dampers.`,
                T`(d) $\dfrac{\omega_0A}{2H} = \sigma^2 + \omega_s^2 = ${g(eig.swing.re ** 2 + eig.swing.im ** 2)}$, so $A = ${g(eig.swing.re ** 2 + eig.swing.im ** 2)} \times 8/377 = ${g(eig.A)}$ per unit torque per radian (the synchronizing coefficient). (e) $\dfrac{\omega_0B}{2H} = 2\sigma$, so $B = ${g(2 * -eig.swing.re)} \times 8/377 = ${g(eig.B)}$ per unit torque per rad/s.`],
            changes: T`Part 4 of the set. The course writes the fitted damping in the form $\dot\omega = -B\omega - \ldots$ (it gives $B = 2.44$, which is $2\sigma$); here $B$ is the coefficient in the equation as the problem writes it.`,
            verify: () => { /* the Jacobian of the nonlinear model by central differences, then Newton’s method on det(sI − J) */
                const f = model(M2, 1, -torque(M2, M2.x0)), x0 = M2.x0, J = Array.from({length: 7}, () => Array(7).fill(0));
                for (let j = 0; j < 7; j++) { const h = 1e-6 * Math.max(1, Math.abs(x0[j])), xp = [...x0], xm = [...x0]; xp[j] += h; xm[j] -= h; const fp = f(xp), fm = f(xm); for (let i = 0; i < 7; i++) J[i][j] = (fp[i] - fm[i]) / (2 * h); }
                const D = s => cdet(J.map((r, i) => r.map((v, j) => cs(i === j ? s : cx(0), cx(v)))));
                const root = s => { for (let k = 0; k < 60; k++) { const e = 1e-6, d = cd(cs(D(ca(s, cx(e))), D(cs(s, cx(e)))), cx(2 * e)); s = cs(s, cd(D(s), d)); } return s; };
                const sw = root(cx(-1, 10)), fl = root(cx(-0.3, 0)), w2 = sw.re ** 2 + sw.im ** 2; return [-sw.re, sw.im, -fl.re, w2 * 2 * GEN.H / W0, -2 * sw.re * 2 * GEN.H / W0]; }}),
    ]);

    /* ---------------- Problem set 6: the cost of a kilowatt-hour ---------------- */
    const CRF = 0.12 / (1 - 1.12 ** -40), PLANTS = 40e6 + 2 * 192e6, LOADMW = Object.values(LOADS).reduce((s, l) => s + l[0], 0);
    const EYR = LOADMW * 24 * 365.25 * 0.7; // MWh a year at a 70% load factor
    const price = (P1, capMvar) => { const fuel = P1 * 35 + 512 * 25, cap = CRF * (PLANTS + 15e3 * capMvar); return {fuel, cap, capMWh: cap / EYR, total: cap / EYR + fuel / LOADMW}; }; // $/h, $/yr, $/MWh, $/MWh
    const GENA = {2: [256, 70], 3: [256, 70]}, CAPS = {10: 6, 13: 12.5}, GENB = {2: [256, 70], 3: [256, 95]};
    const dA = newton({gen: GENA, caps: CAPS}), dB = newton({gen: GENB, V1: 1.03});
    const vmin = r => Math.min(...r.V), vmax = r => Math.max(...r.V);
    const pA = price(dA.P[0] * 100, 18.5), pB = price(dB.P[0] * 100, 0);
    const COST = T`Costs: the plant at bus 1 (the swing bus) is rated 100 MW and 125 MVA, cost 40 million dollars, and burns 35 dollars per MWh of fuel and variable operation; the plants at buses 2 and 3 are rated 256 MW and 320 MVA, cost 192 million dollars each, and burn 25 dollars per MWh. Reactive power from the plants is free; capacitors cost 15 dollars per kvar. Capital is charged at 12% interest over a 40-year life, and the system runs at an average load factor of 70% of the system’s 585 MW of load.`;
    /* The capital recovery factor a second way: the level annual payment whose discounted sum over 40 years repays the cost. */
    const crfSum = () => { let pv = 0; for (let n = 1; n <= 40; n++) pv += 1.12 ** -n; return 1 / pv; };
    const priceGS = (opt, capMvar) => { const {V, Y} = gaussSeidel(opt), s1 = busInj(Y, V, 0), crf = crfSum(), E = 585 * 8766 * 0.7;
        const fuel = s1.re * 100 * 35 + 512 * 25, total = crf * (424e6 + 15e3 * capMvar) / E + fuel / 585, vs = V.map(cabs);
        return {P1: s1.re * 100, Q1: s1.im * 100, vmin: Math.min(...vs), fuel, total}; };
    chapter('mit6691', {slug: 'ps6', title: 'Problem set 6', word: 'problem', url: url('ps6'), topic: 'power', level: 4, from: FROM, minutes: '30–45 min',
        prereq: T`The load flow of the example system (problem set 2); the capital recovery factor $\dfrac{i}{1 - (1 + i)^{-n}}$, which turns a capital cost into a level annual charge; energy as average power times hours.`,
        idea: 'A kilowatt-hour costs fuel and capital. Running the cheap plants flat out saves fuel, but the network still needs reactive power to hold its voltages: from capacitors, which cost money, or from the plants, which is free but has to be steered. The load flow tells you which dispatch works; the arithmetic tells you which is cheaper.'}, [
        Q('1', {title: 'Turning capital into a price', level: 2, minutes: '10–15 min', text: T`${COST} Find (a) the capital recovery factor (the fraction of the capital cost to be charged each year), (b) the annual capital charge for the three plants, in millions of dollars, and (c) that charge per megawatt-hour of energy delivered. Take a year as 365.25 days.`,
            parts: [bnum('(a) Capital recovery factor', CRF), bnum('(b) Annual charge', CRF * PLANTS / 1e6, 'million dollars'), bnum('(c) Capital cost of energy', CRF * PLANTS / EYR, 'dollars/MWh')],
            printed: [null, 51.432737, 14.33],
            hints: [T`$\text{CRF} = \dfrac{i}{1 - (1 + i)^{-n}}$ with $i = 0.12$ and $n = 40$.`, T`The plants cost $40 + 2 \times 192 = 424$ million dollars; the energy delivered in a year is $585\,\text{MW} \times 0.7 \times 8766\,\text{h}$.`],
            steps: [T`(a) $\text{CRF} = 0.12/(1 - 1.12^{-40}) = ${g(CRF, 6)}$: barely more than the interest alone, because over 40 years the repayment of principal adds little.`,
                T`(b) $${g(CRF, 6)} \times 424 = ${g(CRF * PLANTS / 1e6)}$ million dollars a year.`,
                T`(c) The energy is $585 \times 0.7 \times 8766 = ${g(EYR / 1e6, 5)}$ million MWh a year, so capital costs $${g(CRF * PLANTS / 1e6)}/${g(EYR / 1e6, 5)} = ${g(CRF * PLANTS / EYR)}$ dollars per MWh: about 1.4¢ of every kilowatt-hour, whatever the dispatch.`],
            changes: 'The capital part of the set’s question 2, asked on its own.',
            verify: () => { const c = crfSum(); return [c, c * 424, c * 424e6 / (585 * 8766 * 0.7)]; }}),
        Q('2', {title: 'Dispatch with capacitors', minutes: '30–45 min', figs: ['system', 'lines'], text: T`${SYS} ${COST} One dispatch runs the cheap plants at buses 2 and 3 at their full 256 MW, each making 70 Mvar, holds bus 1 at 1.0 per unit, and adds capacitors of 6 Mvar at bus 10 and 12.5 Mvar at bus 13 (treat them as fixed injections of reactive power). Find (a) the real and (b) the reactive power of the plant at bus 1, (c) the lowest bus voltage (it should be within 5% of nominal), (d) the fuel cost per hour, and (e) the price of energy, fuel and capital including the capacitors, in cents per kilowatt-hour.`,
            parts: [bnum('(a) $P_1$', dA.P[0] * 100, 'MW'), bnum('(b) $Q_1$', dA.Q[0] * 100, 'Mvar'), bnum('(c) Lowest voltage', vmin(dA), 'pu'), bnum('(d) Fuel cost', pA.fuel, 'dollars/h'), bnum('(e) Price', pA.total / 10, '¢/kWh')],
            printed: [82.66, 38.85, 0.9512, null, null],
            hints: [T`Run the load flow of problem set 2 with the new schedule: buses 2 and 3 inject $2.56 + j0.70$ per unit, buses 10 and 13 get extra injections of $j0.06$ and $j0.125$.`, T`Fuel: $35P_1 + 25 \times 512$ dollars an hour. Per MWh of load, divide by 585 MW.`, T`The capital charge now includes $15 \times 18{,}500$ dollars for the capacitors; spread it over the year’s energy as in the plants’ case.`],
            steps: [T`(a, b) The load flow converges with the plant at bus 1 making $${g(dA.P[0] * 100)} + j${g(dA.Q[0] * 100)}$ MW, Mvar: the losses are ${g(dA.P[0] * 100 + 512 - 585, 3)} MW.`,
                T`(c) The lowest voltage is ${g(vmin(dA))} per unit at bus ${dA.V.indexOf(vmin(dA)) + 1}, just inside the 5% band; the highest is ${g(vmax(dA))}. Without the capacitors bus 10 would sag below 0.95.`,
                T`(d) Fuel: $35 \times ${g(dA.P[0] * 100)} + 25 \times 512 = ${g(pA.fuel, 6)}$ dollars an hour, or ${g(pA.fuel / LOADMW)} dollars per MWh of load.`,
                T`(e) Capital: $${g(CRF, 6)} \times (424 + ${g(15e3 * 18.5 / 1e6, 4)}) = ${g(pA.cap / 1e6, 6)}$ million dollars a year, ${g(pA.capMWh)} dollars per MWh. Total ${g(pA.total, 5)} dollars per MWh, or ${g(pA.total / 10)}¢ per kilowatt-hour.`],
            changes: T`The set asks for the cheapest dispatch, a question with many acceptable answers; here the course’s own dispatch is given and its results asked. The course’s posted solution is from 2004 and prices fuel at 25 and 15 dollars per MWh; the 2006 statement’s 35 and 25 dollars are used, so the price is ${g(pA.total / 10, 3)}¢ rather than its 3.10¢.`,
            verify: () => { const r = priceGS({gen: {2: [256, 70], 3: [256, 70]}, caps: {10: 6, 13: 12.5}}, 18.5); return [r.P1, r.Q1, r.vmin, r.fuel, r.total / 10]; }}),
        Q('3', {title: 'Dispatch without capacitors', minutes: '30–45 min', figs: ['system', 'lines'], text: T`${SYS} ${COST} A second dispatch also runs the plants at buses 2 and 3 at 256 MW, but uses no capacitors: instead it raises bus 1 to 1.03 per unit and has the plant at bus 3 make 95 Mvar (bus 2 still makes 70 Mvar). Find (a) the real and (b) the reactive power of the plant at bus 1, (c) the lowest bus voltage and (d) the price of energy (fuel and capital) in cents per kilowatt-hour. (e) The dispatch with capacitors costs ${g(pA.total / 10)}¢/kWh: which is cheaper?`,
            parts: [bnum('(a) $P_1$', dB.P[0] * 100, 'MW'), bnum('(b) $Q_1$', dB.Q[0] * 100, 'Mvar'), bnum('(c) Lowest voltage', vmin(dB), 'pu'), bnum('(d) Price', pB.total / 10, '¢/kWh'),
                bchoice('(e) Cheaper', ['with capacitors', 'without capacitors'], 'without capacitors')],
            printed: [82.34, 30.33, 0.9501, null, null],
            hints: [T`Run the load flow with bus 1 at 1.03 per unit and bus 3 injecting $2.56 + j0.95$.`, T`No capacitors, so the capital charge is the plants’ alone, ${g(CRF * PLANTS / EYR)} dollars per MWh.`],
            steps: [T`(a, b) The plant at bus 1 makes $${g(dB.P[0] * 100)} + j${g(dB.Q[0] * 100)}$: raising its voltage and the reactive power from bus 3 cut the losses to ${g(dB.P[0] * 100 + 512 - 585, 3)} MW.`,
                T`(c) The lowest voltage is ${g(vmin(dB))} per unit, at bus ${dB.V.indexOf(vmin(dB)) + 1}, just inside the band; the highest is ${g(vmax(dB))}.`,
                T`(d) Fuel: $35 \times ${g(dB.P[0] * 100)} + 12{,}800 = ${g(pB.fuel, 6)}$ dollars an hour, ${g(pB.fuel / LOADMW)} dollars per MWh; capital ${g(pB.capMWh)} dollars per MWh; total ${g(pB.total, 5)} dollars per MWh, ${g(pB.total / 10)}¢/kWh.`,
                T`(e) The dispatch without capacitors is cheaper, by ${g(pA.total - pB.total, 2)} dollars per MWh (${g((pA.total - pB.total) / 10, 2)}¢/kWh): it saves the capacitors and a little fuel. The difference is tiny next to the price; the real lesson is that both are dominated by fuel and capital for the plants, which the dispatch cannot change.`],
            changes: T`The course’s second dispatch, given here with its results asked; 2006 fuel prices as in the previous problem (the course’s 2004 figure is 3.0975¢).`,
            verify: () => { const a = priceGS({gen: {2: [256, 70], 3: [256, 70]}, caps: {10: 6, 13: 12.5}}, 18.5), b = priceGS({gen: {2: [256, 70], 3: [256, 95]}, V1: 1.03}, 0);
                return [b.P1, b.Q1, b.vmin, b.total / 10, b.total < a.total ? 'without capacitors' : 'with capacitors']; }}),
    ]);

    /* ---------------- Problem set 7: an untransposed line ---------------- */
    const A3 = pol(1, 2 * Math.PI / 3), A32 = cm(A3, A3), LEN = 100e3, ZB7 = 161 ** 2 / 100;
    const LPH = [[2.4e-6, 2.06e-6, 1.03e-6], [2.06e-6, 2.4e-6, 2.06e-6], [1.03e-6, 2.06e-6, 2.4e-6]];
    const cmat = (P, Q2) => P.map(r => Q2[0].map((_, j) => r.reduce((s, v, k) => ca(s, cm(v, Q2[k][j])), cx(0))));
    const SA = [[1, 1, 1], [1, A3, A32], [1, A32, A3]].map(r => r.map(v => sc(1 / 3, typeof v === 'number' ? cx(v) : v)));
    const SAi = [[1, 1, 1], [1, A32, A3], [1, A3, A32]].map(r => r.map(v => typeof v === 'number' ? cx(v) : v));
    const ZPH = LPH.map(r => r.map(l => cx(0, W0 * l * LEN / ZB7))), ZS = cmat(cmat(SA, ZPH), SAi);
    const X1 = ZS[1][1].im, XD = 2, X2 = 0.2, XTR = 0.1, XSUM = XD + XTR + X1;
    const ZTOT = ZS.map((r, i) => r.map((z, j) => i === j ? ca(z, cx(0, [XTR, XD + XTR, X2 + XTR][i])) : z));
    const ISEQ = complexSolve(ZTOT, [cx(0), cx(0, XSUM), cx(0)]);
    const LINE7 = T`A generator feeds an infinite bus through a delta–grounded-wye step-up transformer (delta on the generator side) and a 100 km, 60 Hz transmission line whose three conductors hang in a flat row, A, B, C. The line is not transposed, so its mutual inductances are unequal: per metre, $L_a = L_b = L_c = 2.40\,\mu\text{H}$, $L_{ab} = L_{bc} = 2.06\,\mu\text{H}$ and $L_{ac} = 1.03\,\mu\text{H}$ (resistance negligible). Work in per unit on 100 MVA and 161 kV.`;
    const SEQDEF = T`Use the symmetrical-component transformation $\begin{bmatrix}v_0\\v_1\\v_2\end{bmatrix} = \dfrac13\begin{bmatrix}1&1&1\\1&a&a^2\\1&a^2&a\end{bmatrix}\begin{bmatrix}v_a\\v_b\\v_c\end{bmatrix}$ with $a = e^{j2\pi/3}$.`;
    chapter('mit6691', {slug: 'ps7', title: 'Problem set 7', word: 'problem', url: url('ps7'), topic: 'power', level: 3, from: FROM, minutes: '25–40 min',
        prereq: T`Symmetrical components: the transformation $A$ and its inverse; sequence impedances $Z_s = AZ_\text{ph}A^{-1}$; how a delta winding blocks zero-sequence current; the steady-state phasor diagram of a round-rotor generator.`,
        idea: 'A flat row of conductors is not symmetric: the outer phases are farther apart than either is from the middle one. Unless the line is transposed, a perfectly balanced generator drives unbalanced currents through it, and the negative-sequence part heats the generator’s rotor.'}, [
        Q('1', {title: 'The line’s sequence impedances', minutes: '20–30 min', figs: ['tower'], text: T`${LINE7} ${SEQDEF} Find the line’s per-unit impedance matrix in sequence components, $\mathbf{v}_s = \mathbf{z}_s\mathbf{i}_s$: (a) the zero-sequence reactance $x_{00}$, (b) the positive-sequence reactance $x_{11}$ (equal to $x_{22}$), and the magnitudes of the coupling terms (c) $|z_{12}|$ and (d) $|z_{01}|$.`,
            parts: [bnum('(a) $x_{00}$', ZS[0][0].im, 'pu'), bnum('(b) $x_{11}$', X1, 'pu'), bnum('(c) $|z_{12}|$', cabs(ZS[1][2]), 'pu'), bnum('(d) $|z_{01}|$', cabs(ZS[0][1]), 'pu')],
            hints: [T`Build the phase impedance matrix $j\omega\ell\begin{bmatrix}L_a&L_{ab}&L_{ac}\\L_{ab}&L_a&L_{ab}\\L_{ac}&L_{ab}&L_a\end{bmatrix}$ with $\ell = 100\,\text{km}$, and divide by $Z_\text{base} = 161^2/100\,\Omega$.`, T`$\mathbf{z}_s = A\,\mathbf{z}_\text{ph}A^{-1}$, with $A^{-1} = \begin{bmatrix}1&1&1\\1&a^2&a\\1&a&a^2\end{bmatrix}$.`, T`The diagonal terms come out as $L_{00} = L_a + \tfrac43L_{ab} + \tfrac23L_{ac}$ and $L_{11} = L_{22} = L_a - \tfrac23L_{ab} - \tfrac13L_{ac}$. If $L_{ac}$ were equal to $L_{ab}$ the off-diagonal terms would vanish.`],
            steps: [T`The self reactance of a phase is $377 \times 2.40\times10^{-6} \times 10^5 = ${g(W0 * 0.24)}\,\Omega$, or ${g(W0 * 0.24 / ZB7)} per unit on $Z_\text{base} = ${g(ZB7, 5)}\,\Omega$.`,
                T`(a) $x_{00} = 377 \times 10^5 \times (2.40 + \tfrac43 \times 2.06 + \tfrac23 \times 1.03)\times10^{-6}/${g(ZB7, 5)} = ${g(ZS[0][0].im)}$. (b) $x_{11} = 377 \times 10^5 \times (2.40 - \tfrac23 \times 2.06 - \tfrac13 \times 1.03)\times10^{-6}/${g(ZB7, 5)} = ${g(X1)}$: almost nine times smaller, because the positive-sequence currents nearly cancel each other’s fields.`,
                T`(c) $z_{12} = ${g(ZS[1][2].re, 3)} ${ZS[1][2].im < 0 ? '-' : '+'} j${g(Math.abs(ZS[1][2].im), 3)}$, magnitude ${g(cabs(ZS[1][2]))}: as large as $x_{11}$ itself, so positive-sequence current drives negative-sequence voltage strongly. (d) $z_{01} = ${g(ZS[0][1].re, 3)} ${ZS[0][1].im < 0 ? '-' : '+'} j${g(Math.abs(ZS[0][1].im), 3)}$, magnitude ${g(cabs(ZS[0][1]))}.`],
            changes: T`The first bullet of the set, with the matrix’s main entries asked. The course’s script takes the line as 10,000 m, so its matrix is a tenth of this one; the problem says 100 km.`,
            verify: () => { /* the course’s closed forms for the diagonal; the couplings by driving one sequence current and resolving the phase voltages */
                const k = W0 * LEN / ZB7, [La, Lab, Lac] = [2.4e-6, 2.06e-6, 1.03e-6];
                const seqV = j => { const ip = [cx(1), j === 1 ? A32 : A3, j === 1 ? A3 : A32], vp = ZPH.map(r => r.reduce((s, z, m) => ca(s, cm(z, ip[m])), cx(0)));
                    const v0 = sc(1 / 3, ca(ca(vp[0], vp[1]), vp[2])), v1 = sc(1 / 3, ca(ca(vp[0], cm(A3, vp[1])), cm(A32, vp[2]))); return {v0, v1}; };
                return [k * (La + 4 / 3 * Lab + 2 / 3 * Lac), k * (La - 2 / 3 * Lab - 1 / 3 * Lac), cabs(seqV(2).v1), cabs(seqV(1).v0)]; }}),
        Q('2', {title: 'The operating point', level: 2, minutes: '10–15 min', figs: ['omib'], text: T`${LINE7} The generator has synchronous reactance $x_d = 2.0$ per unit and the transformer leakage reactance $x_t = 0.1$, both on the same base. It delivers 1 per unit (rated) power at unity power factor to the infinite bus, whose voltage is 1 per unit. Using positive-sequence quantities only, find (a) the line’s positive-sequence reactance $x_1 = \omega\ell(L_a - \tfrac23L_{ab} - \tfrac13L_{ac})/Z_\text{base}$, (b) the torque angle $\delta$ of the internal voltage relative to the infinite bus, (c) the internal voltage $e_a$, and (d) the magnitude of the vector difference between the internal and infinite-bus voltages.`,
            parts: [bnum('(a) $x_1$', X1, 'pu'), ang('(b) $\\delta$', Math.atan(XSUM) * DEG), bnum('(c) $e_a$', Math.hypot(1, XSUM), 'pu'), bnum('(d) $|e_a - v_\\infty|$', XSUM, 'pu')],
            hints: [T`$Z_\text{base} = 161^2/100 = 259.21\,\Omega$ and $\omega\ell = 377 \times 10^5\ \text{rad/s}\cdot\text{m}$.`, T`At unity power factor at the bus the current is $1\angle0^\circ$, so $e_a = 1 + j(x_d + x_t + x_1) \times 1$.`],
            steps: [T`(a) $x_1 = 377 \times 10^5 \times (2.40 - 1.373 - 0.343)\times10^{-6}/259.21 = ${g(X1)}$ per unit.`,
                T`The total reactance between the internal voltage and the bus is $2.0 + 0.1 + ${g(X1)} = ${g(XSUM)}$; with 1 per unit current in phase with the bus voltage, $e_a = 1 + j${g(XSUM)}$.`,
                T`(b) $\delta = \arctan ${g(XSUM)} = ${g(Math.atan(XSUM) * DEG)}^\circ$; (c) $e_a = \sqrt{1 + ${g(XSUM)}^2} = ${g(Math.hypot(1, XSUM))}$ per unit; (d) the difference is $j${g(XSUM)}$, magnitude ${g(XSUM)} per unit: the positive-sequence voltage that drives the currents through the network in the next problem.`],
            changes: T`The operating-point bullets of the set, with the line’s length as the problem states it (100 km; the course’s script uses 10 km, giving $\delta = 64.6^\circ$).`,
            verify: () => { const x1 = 1 / 3 * (W0 * LEN / ZB7) * (3 * 2.4e-6 - 2 * 2.06e-6 - 1.03e-6), V = cx(1), E = ca(V, cm(cx(0, XD + XTR + x1), cx(1))); return [x1, cphase(E), cabs(E), cabs(cs(E, V))]; }}),
        Q('3', {title: 'Negative-sequence current', level: 4, minutes: '25–40 min', figs: ['omib', 'tower'], text: T`${LINE7} ${SEQDEF} The generator has synchronous reactance $x_d = 2.0$ and negative-sequence reactance $x_2 = 0.2$ per unit; the transformer’s leakage reactance $x_t = 0.1$ appears in every sequence network, but the delta winding blocks zero-sequence current from the generator, so the zero-sequence path is the line and the transformer’s grounded wye alone. The infinite bus is solidly grounded. The generator delivers 1 per unit at unity power factor, so the positive-sequence voltage driving the network is $v_1 = e_a - v_\infty = j(x_d + x_t + x_1)$ with $x_1 = ${g(X1)}$ the line’s positive-sequence reactance; the other sequences have no source. With the line’s coupled sequence impedances, find the magnitude of (a) the negative-sequence current in the generator and (b) the zero-sequence current, in per unit. (c) Where does the zero-sequence current flow?`,
            parts: [bnum('(a) $|i_2|$', cabs(ISEQ[2]), 'pu'), bnum('(b) $|i_0|$', cabs(ISEQ[0]), 'pu'),
                bchoice('(c) Zero-sequence path', ['in the generator and the line', 'in the line and the transformer’s wye winding, not the generator', 'nowhere: it cannot flow'], 'in the line and the transformer’s wye winding, not the generator')],
            hints: [T`Find the line’s sequence matrix $\mathbf{z}_s = A\mathbf{z}_\text{ph}A^{-1}$ (on 100 MVA, 161 kV), then add the source impedances on its diagonal: $jx_t$ for zero sequence, $j(x_d + x_t)$ for positive and $j(x_2 + x_t)$ for negative.`, T`Solve $(\mathbf{z}_s + \mathbf{z}_g)\,\mathbf{i}_s = \begin{bmatrix}0\\v_1\\0\end{bmatrix}$ for the three sequence currents.`, T`A delta winding lets zero-sequence current circulate inside it but not pass through to the generator’s terminals.`],
            steps: [T`The line’s sequence matrix has $x_{00} = ${g(ZS[0][0].im)}$ and $x_{11} = x_{22} = ${g(X1)}$ on its diagonal, and couplings as large as ${g(cabs(ZS[1][2]))} per unit between sequences, because the line is not transposed.`,
                T`Adding $j0.1$, $j2.1$ and $j0.3$ to the diagonal and solving with $v_1 = j${g(XSUM)}$ gives $|i_1| = ${g(cabs(ISEQ[1]))}$ (close to the balanced value, 1), and`,
                T`(a) $|i_2| = ${g(cabs(ISEQ[2]))}$ per unit: ${g(100 * cabs(ISEQ[2]), 2)}% of rated current, far more than a turbine generator can carry continuously (around 10% is a typical limit). Negative-sequence current induces double-frequency currents in the rotor, which heat it. A 100 km untransposed line is long enough to matter: transpose it.`,
                T`(b) $|i_0| = ${g(cabs(ISEQ[0]))}$ per unit. (c) It flows in the line and returns through the ground and the transformer’s grounded wye winding, circulating in the delta; none reaches the generator, which is why the generator’s zero-sequence reactance does not appear.`],
            changes: T`The last bullets of the set. The course’s script takes the line as 10,000 m and finds $i_2 = 0.0327$ and $i_0 = 0.0279$; for the 100 km the problem states, the currents are ${g(cabs(ISEQ[2]), 3)} and ${g(cabs(ISEQ[0]), 3)}, and its conclusion (“should not be a problem for this generator”) reverses.`,
            verify: () => { /* in phase coordinates: the sources’ sequence impedances moved into the phase domain, driven by a positive-sequence set */
                const zg = [[cx(0, XTR), cx(0), cx(0)], [cx(0), cx(0, XD + XTR), cx(0)], [cx(0), cx(0), cx(0, X2 + XTR)]], zgPh = cmat(cmat(SAi, zg), SA);
                const Zp = ZPH.map((r, i) => r.map((z, j) => ca(z, zgPh[i][j]))), x1 = (W0 * LEN / ZB7) * (2.4e-6 - 2 / 3 * 2.06e-6 - 1 / 3 * 1.03e-6), v1 = cx(0, XD + XTR + x1);
                const ip = complexSolve(Zp, [v1, cm(A32, v1), cm(A3, v1)]), i0 = sc(1 / 3, ca(ca(ip[0], ip[1]), ip[2])), i2 = sc(1 / 3, ca(ca(ip[0], cm(A32, ip[1])), cm(A3, ip[2])));
                return [cabs(i2), cabs(i0), cabs(i0) > 1e-3 ? 'in the line and the transformer’s wye winding, not the generator' : 'nowhere: it cannot flow']; }}),
    ]);
}
