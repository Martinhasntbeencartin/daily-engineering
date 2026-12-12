/* Kamran Iqbal, Introduction to Control Systems (University of Arkansas at Little Rock; CC BY-NC-SA 4.0), via
   Engineering LibreTexts. The book models physical systems by ODEs and transfer functions, then designs feedback
   controllers: static, lead–lag and PID controllers, rate feedback, root-locus and frequency-response design,
   sampled-data systems and digital controllers, and state-variable models with pole placement and tracking.
   The book sets no exercises, so these are its worked examples rebuilt as problems: the example's setup, now for the
   reader to work out, named by the book's own number ("example 2.4.4", which the book prints as Example 2.4.4) and
   linked to its section.
   Where the book's printed numbers are wrong, the problem uses the right ones and says so in its credit note (2.4.4,
   2.4.5, 2.5.7, 4.4.1, 5.1.4, 5.3.5, 5.4.1, 6.1.4, 6.2.1, 7.1.4, 7.3.3, 7.4.2, 7.6.2, 8.1.3, 9.1.1, 9.3.2, 10.2.2 and
   10.2.4). The book uses the numbers 4.1.3 and 6.2.1 twice; the problems under them are the first of each pair.
   Every answer is worked out here, with verify() recomputing it another way: responses by integrating the ODEs
   (Runge–Kutta) or running difference equations step by step; poles and gain bounds from numerical roots of the
   characteristic polynomial; frequency responses as complex quotients, with crossovers and peaks found by search;
   step-response specifications measured on the simulated response; and state-variable results by matrix exponentials
   and iteration.
   Left out: worked examples that only draw a plot or a block diagram, those that give MATLAB commands without
   numbers, and those whose printed data contradict their own results (2.5.5, 5.5.3, the second 6.2.1).
   Figures: the book's own, at twice the size shown. None shows an answer.
   Levels 1–4, under Control (and Motors for the DC motor model). The batch starts at FROM, after every other book's
   start, so no day already shown changes. */
{
    const BU = 'https://eng.libretexts.org/Bookshelves/Industrial_and_Systems_Engineering/Introduction_to_Control_Systems_(Iqbal)/';
    const FROM = '2027-01-06'; // later than every other book's start, so no day already shown changes
    book('iqbal', {
        title: 'Introduction to Control Systems', short: 'Iqbal, Control Systems', author: 'Kamran Iqbal', kind: 'Open textbook (University of Arkansas at Little Rock)',
        url: BU, license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/', chapterCount: 10, unit: 'problem', // worked examples, not exercises
        about: 'An introductory course text on feedback control: ODE and transfer-function models of mechanical, electrical and electromechanical systems; poles, stability and the step and frequency responses; feedback with static, lead–lag, PI, PD, PID and rate-feedback controllers; design for stability, transient response, steady-state error and disturbance rejection; root-locus and frequency-response design; sampled-data systems and digital controllers; and state-variable models with pole placement, tracking and deadbeat control. The book sets no exercises, so these are its worked examples rebuilt as problems. Levels 1–4.',
        changes: 'A worked example from the book, rebuilt as a problem: the book’s setup, now for the reader to work out, under the book’s own number. Where the book’s printed numbers are wrong, the right ones are used and the credit note says so. Wording edited and typeset; any figure is the book’s own. Answers worked out and checked independently; hints and worked steps added.'
    });
    const CH = {1: '01%3A_Mathematical_Models_of_Physical_Systems', 2: '02%3A_Transfer_Function_Models', 3: '03%3A_Feedback_Control_System_Models', 4: '04%3A_Control_System_Design_Objectives',
        5: '05%3A_Control_System_Design_with_Root_Locus', 6: '06%3A_Compensator_Design_with_Frequency_Response_Methods', 7: '07%3A_Design_of_Sampled-Data_Systems',
        8: '08%3A_State_Variable_Models', 9: '09%3A_Controller_Design_for_State_Variable_Models', 10: '10%3A_Controllers_for_Discrete_State_Variable_Models'};
    const SEC = {'1.3': '1.03%3A_Second-Order_ODE_Models', '1.4': '1.04%3A_An_Electro-Mechanical_System_Model', '1.7': '1.07%3A_Linearization_of_Nonlinear_Models',
        '2.1': '2.01%3A_System_Poles_and_Zeros', '2.2': '2.02%3A_System_Natural_Response', '2.4': '2.04%3A_System_Response_to_Inputs', '2.5': '2.05%3A_Sinusoidal_Response_of_a_System',
        '3.1': '3.01%3A_Feedback_Control_System_with_Static_Controller', '3.2': '3.02%3A_Dynamic_Feedback_Loop_Controllers', '3.3': '3.3%3A_PI_PD_and_PID_Controllers', '3.4': '3.4%3A_Rate_Feedback_Controllers',
        '4.1': '4.01%3A_Stability_of_the_Closed-Loop_System', '4.2': '4.02%3A_Transient_Response_Improvement', '4.3': '4.03%3A_Steady-State_Error_Improvement', '4.4': '4.04%3A_Disturbance_Rejection',
        '5.1': '5.01%3A_Control_System_Design_with_Root_Locus', '5.2': '5.02%3A_Static_Controller_Design', '5.3': '5.03%3A_Dynamic_Controller_Design', '5.4': '5.04%3A_Steady-State_Error_Improvement', '5.6': '5.06%3A_Controller_Realization',
        '6.1': '6.01%3A_Frequency_Response_Plots', '6.2': '6.02%3A_Measures_of_Performance', '6.3': '6.03%3A_Frequency_Response_Design',
        '7.1': '7.01%3A_Models_of_Sampled-Data_Systems', '7.2': '7.02%3A_Sampled-Data_System_Response', '7.3': '7.03%3A_Stability_of_Sampled-Data_Systems', '7.4': '7.04%3A_Closed-Loop_System_Response', '7.6': '7.06%3A_Root_Locus_Design_of_Digital_Controllers',
        '8.1': '8.01%3A_State_Variable_Models', '8.2': '8.02%3A_State-Transition_Matrix_and_Asymptotic_Stability', '8.3': '8.03%3A_Realization_of_Transfer_Function_Models', '8.4': '8.04%3A_Linear_Transformation_of_State_Variables',
        '9.1': '9.01%3A_Controller_Design_in_Sate-Space', '9.2': '9.02%3A_Tracking_System_Design', '9.3': '9.03%3A_Tracking_PI_Controller_Design',
        '10.1': '10.01%3A_State_Variable_Models_of_Sampled-Data_Systems', '10.2': '10.02%3A_Controllers_for_Discrete_State_Variable_Models'};
    const chUrl = c => BU + CH[c];
    /* A worked example, under the book's number (chapter.section.k), ordered by it and linked to its section's page. */
    const X = (num, it) => { const [c, s, k] = num.split('.').map(Number), sec = `${c}.${s}`; return {n: s * 100 + k, num, word: 'example', url: BU + CH[c] + '/' + SEC[sec], ...it}; };
    const dans = (label, v) => ({...bnum(label, v, '°'), abs: 0.2});
    const yesno = (label, ans) => bchoice(label, ['yes', 'no'], ans);
    const PI = Math.PI, D = r => r * 180 / PI, R = d => d * PI / 180;
    /* Polynomials, highest power first: product, sum, value at a real or complex point, roots, largest real part. */
    const pmul = (...ps) => ps.reduce((a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; })); return r; });
    const padd = (a, b) => { const n = Math.max(a.length, b.length), A = Array(n - a.length).fill(0).concat(a), B = Array(n - b.length).fill(0).concat(b); return A.map((x, i) => x + B[i]); };
    const psc = (a, k) => a.map(x => x * k);
    const preal = (p, x) => p.reduce((s, a) => s * x + a, 0);
    const pval = (p, z) => p.reduce((s, a) => ca(cm(s, z), cx(a)), cx(0));
    const roots = p => NUM.polyRoots(p);
    const maxRe = p => Math.max(...roots(p).map(r => r.re));
    const carg = a => Math.atan2(a.im, a.re);
    /* A transfer function num/den at a complex point, and on the jω axis. */
    const tf = (num, den, s) => cd(pval(num, s), pval(den, s));
    const tfj = (num, den, w) => tf(num, den, cx(0, w));
    /* Unity-feedback closed loop of K·num/den: [num, den]. */
    const cl = (num, den, K = 1) => [psc(num, K), padd(den, psc(num, K))];
    /* Fourth-order Runge–Kutta for ẋ = f(t, x), recording every step: [{t, x}]. */
    const rk4 = (f, x0, T, dt) => { let x = x0.slice(), t = 0; const out = [{t, x}];
        while (t < T - 1e-12) { const k1 = f(t, x), k2 = f(t + dt / 2, x.map((v, i) => v + dt / 2 * k1[i])), k3 = f(t + dt / 2, x.map((v, i) => v + dt / 2 * k2[i])), k4 = f(t + dt, x.map((v, i) => v + dt * k3[i]));
            x = x.map((v, i) => v + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])); t += dt; out.push({t, x}); }
        return out; };
    /* A transfer function's response to u(t) (or, with imp, its impulse response), integrated in controllable canonical
       form: [{t, y}]. */
    const tfsim = (num, den, u, T, dt = 1e-3, imp = false) => {
        const a = den.map(v => v / den[0]), n = a.length - 1, b = Array(n + 1 - num.length).fill(0).concat(num).map(v => v / den[0]), uu = imp ? () => 0 : u;
        const f = (t, x) => x.map((v, i) => i < n - 1 ? x[i + 1] : uu(t) - x.reduce((s, xi, k) => s + a[n - k] * xi, 0));
        const x0 = Array(n).fill(0); if (imp) x0[n - 1] = 1;
        return rk4(f, x0, T, dt).map(p => ({t: p.t, y: p.x.reduce((s, xi, k) => s + (b[n - k] - a[n - k] * b[0]) * xi, 0) + b[0] * uu(p.t)})); };
    const one = () => 1;
    /* On a simulated response: the value at t (linear interpolation), the largest and smallest points, and the first
       time it crosses a level after t0. */
    const at = (pts, t) => { const dt = pts[1].t - pts[0].t, i = Math.min(pts.length - 2, Math.floor(t / dt + 1e-9)), f = (t - pts[i].t) / dt; return pts[i].y + f * (pts[i + 1].y - pts[i].y); };
    const top = pts => pts.reduce((m, p) => p.y > m.y ? p : m);
    const bottom = pts => pts.reduce((m, p) => p.y < m.y ? p : m);
    const cross = (pts, level, t0 = 0) => { for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; if (a.t >= t0 && (a.y - level) * (b.y - level) <= 0 && a.y !== b.y) return a.t + (level - a.y) / (b.y - a.y) * (b.t - a.t); } return NaN; };
    /* Steady-state sinusoidal response of num/den to sin ωt: amplitude and phase (degrees), by simulating and taking the
       Fourier coefficients over the last two periods. */
    const harm = (num, den, w, periods = 30) => { const P = 2 * PI / w, dt = P / 2000, pts = tfsim(num, den, t => Math.sin(w * t), periods * P, dt), last = pts.slice(pts.length - 4001);
        let a = 0, b = 0; for (let i = 0; i < 4000; i++) { const p = last[i]; a += p.y * Math.sin(w * p.t); b += p.y * Math.cos(w * p.t); }
        a *= 2 / 4000; b *= 2 / 4000; return {amp: Math.hypot(a, b), ph: D(Math.atan2(b, a))}; };
    /* A pulse transfer function num/den in z (highest power first) run as a difference equation on the input sequence
       u(k): y(0), …, y(N). */
    const dsim = (num, den, u, N) => { const n = den.length, b = Array(n - num.length).fill(0).concat(num), y = [];
        for (let k = 0; k <= N; k++) { let s = 0; for (let i = 0; i < n; i++) if (k - i >= 0) s += b[i] * u(k - i) - (i ? den[i] * y[k - i] : 0); y.push(s / den[0]); }
        return y; };
    /* Search: a root by bisection, and the maximum of a smooth function on [a, b] (golden section after a coarse scan). */
    const bis = NUM.bisect;
    const argmax = (g, a, b) => { let best = a; for (let i = 0; i <= 400; i++) { const x = a + (b - a) * i / 400; if (g(x) > g(best)) best = x; }
        let lo = Math.max(a, best - (b - a) / 400), hi = Math.min(b, best + (b - a) / 400);
        for (let i = 0; i < 200; i++) { const m1 = lo + (hi - lo) * 0.382, m2 = lo + (hi - lo) * 0.618; if (g(m1) < g(m2)) lo = m1; else hi = m2; }
        return (lo + hi) / 2; };
    /* Matrices: exponential, product, and the characteristic polynomial (Faddeev–LeVerrier), highest power first. */
    const MM = NUM.matMul, MV = NUM.matVec, EXP = NUM.expm;
    const charpoly = A => { const n = A.length; let M = NUM.eye(n), c = [1];
        for (let k = 1; k <= n; k++) { const AM = MM(A, M), ck = -AM.reduce((s, r, i) => s + r[i], 0) / k; c.push(ck); M = NUM.add(AM, NUM.scale(NUM.eye(n), ck)); }
        return c; };
    Object.assign(BOOKS.iqbal.figures, {
        'f1.3.3': [300, 150, 'A mass m attached to a wall on its left by a spring k (above) and a damper b (below); a force f(t) pushes it to the right, and its displacement x(t) is measured to the right.', 'Figure 1.3.3: a mass–spring–damper system'],
        'f1.4.1': [420, 141, 'An armature-controlled DC motor: the armature voltage v_a(t) drives the current i_a(t) through the armature resistance R_a and inductance L_a into the motor, whose back emf is e(t); the shaft, with friction f, turns at speed ω(t) and drives a load of inertia J.', 'Figure 1.4.1: an armature-controlled DC motor'],
        'f1.7.1': [400, 119, 'Block diagram of the cruise control: the reference speed minus the measured car speed gives the error, which drives the cruise controller C; a road disturbance is added to the controller’s output, which drives the car dynamics P; their output, the car speed, is fed back.', 'Figure 1.7.1: block diagram of a vehicle cruise control system']
    });
    chapter('iqbal', {no: 1, title: 'Mathematical Models of Physical Systems', url: chUrl(1), topic: 'control', level: 1, from: FROM,
        prereq: 'Laplace transforms with partial fractions, second-order ODEs, and the DC motor’s electrical and mechanical equations.',
        idea: 'A physical system becomes an ODE, and the Laplace transform turns the ODE into algebra: its characteristic roots fix the natural response (real roots creep, complex roots oscillate), partial fractions give the time response, and a nonlinear model is linearized about its operating point by a first-order Taylor expansion.'}, [
        X('1.3.4', {title: 'Step response of an overdamped mass–spring–damper', figs: ['f1.3.3'], text: T`A mass–spring–damper (figure) has $m = 1$, $b = 3$ and $k = 2$ in consistent units, so $\ddot x + 3\dot x + 2x = f(t)$. It starts at rest, and a step force $f(t) = 2u(t)$ is applied. Expand $X(s)$ in partial fractions, $\dfrac{A}{s} + \dfrac{B}{s + 1} + \dfrac{C}{s + 2}$, and find (a) $A$, (b) $B$ and (c) $C$. (d) Find $x(1)$.`,
            parts: [bnum('(a) $A$', 1), bnum('(b) $B$', -2), bnum('(c) $C$', 1), bnum('(d) $x(1)$', 1 - 2 * Math.exp(-1) + Math.exp(-2))],
            printed: [1, -2, 1, null],
            hints: [T`With zero initial conditions, $X(s) = \dfrac{2}{s(s^2 + 3s + 2)} = \dfrac{2}{s(s + 1)(s + 2)}$.`, T`Cover-up: $A = sX(s)$ at $s = 0$, $B = (s + 1)X(s)$ at $s = -1$, $C = (s + 2)X(s)$ at $s = -2$.`],
            steps: [T`The characteristic equation $s^2 + 3s + 2 = 0$ has real roots $s = -1, -2$: the system is overdamped.`,
                T`(a) $A = \dfrac{2}{(1)(2)} = 1$. (b) $B = \dfrac{2}{(-1)(1)} = -2$. (c) $C = \dfrac{2}{(-2)(-1)} = 1$.`,
                T`(d) $x(t) = 1 - 2e^{-t} + e^{-2t}$, so $x(1) = 1 - 0.73576 + 0.13534 = 0.3996$. The mass creeps toward its final position $x = 1$ without overshoot.`],
            changes: 'The book’s worked example, as a problem; x(1) added. Hints and worked steps added.',
            // integrate the ODE and read x(1); the coefficients by fitting the simulated response at three times (a linear solve)
            verify: () => { const run = rk4((t, x) => [x[1], 2 - 3 * x[1] - 2 * x[0]], [0, 0], 3, 1e-4), xt = t => run[Math.round(t / 1e-4)].x[0], ts = [0.5, 1.5, 3];
                const [A, B, Cc] = NUM.solve(ts.map(t => [1, Math.exp(-t), Math.exp(-2 * t)]), ts.map(xt)); return [A, B, Cc, xt(1)]; }}),
        X('1.3.5', {level: 2, minutes: '10–15 min', title: 'Step response of an underdamped mass–spring–damper', figs: ['f1.3.3'], text: T`The same mass–spring–damper now has $m = 1$, $b = 2$ and $k = 2$, so $\ddot x + 2\dot x + 2x = f(t)$, and again $f(t) = 2u(t)$ from rest. Find (a) the real part and (b) the positive imaginary part of the characteristic roots. Then find (c) the time of the first peak of $x(t)$, (d) the peak value and (e) the percentage overshoot.`,
            parts: [bnum('(a) Real part', -1), bnum('(b) Imaginary part', 1), bnum('(c) Peak time', PI, 's'), bnum('(d) Peak value', 1 + Math.exp(-PI)), bnum('(e) Overshoot', 100 * Math.exp(-PI), '%')],
            hints: [T`$X(s) = \dfrac{2}{s(s^2 + 2s + 2)} = \dfrac{1}{s} - \dfrac{s + 1}{(s + 1)^2 + 1} - \dfrac{1}{(s + 1)^2 + 1}$.`, T`So $x(t) = 1 - e^{-t}(\cos t + \sin t)$. Differentiate and set $\dot x = 0$.`],
            steps: [T`(a), (b) $s^2 + 2s + 2 = 0$ gives $s = -1 \pm j1$: complex roots, so the response oscillates as it settles.`,
                T`From the partial fractions, $x(t) = 1 - e^{-t}\cos t - e^{-t}\sin t$, with final value 1.`,
                T`(c) $\dot x = e^{-t}(\cos t + \sin t) - e^{-t}(\cos t - \sin t) = 2e^{-t}\sin t$, zero first (after $t = 0$) at $t = \pi = 3.1416$ s.`,
                T`(d) $x(\pi) = 1 - e^{-\pi}(-1 + 0) = 1 + e^{-\pi} = 1.0432$. (e) The overshoot is $4.32\,\%$.`],
            changes: 'The book’s worked example, as a problem; the peak and overshoot added. Hints and worked steps added.',
            // roots numerically; peak measured on the integrated response
            verify: () => { const r = roots([1, 2, 2]).find(z => z.im > 0), pts = rk4((t, x) => [x[1], 2 - 2 * x[1] - 2 * x[0]], [0, 0], 6, 1e-4).map(p => ({t: p.t, y: p.x[0]})), pk = top(pts);
                return [r.re, r.im, pk.t, pk.y, 100 * (pk.y - 1)]; }}),
        X('1.4.1', {topic: 'motors', level: 2, minutes: '10–20 min', title: 'A small DC motor’s step response', figs: ['f1.4.1'], text: T`A small armature-controlled DC motor (figure) has $R = 1\ \Omega$, $L = 0.01$ H, $J = 0.01$ kg·m², $b = 0.1$ N·m·s/rad and $k_t = k_b = 0.05$ (SI units). Its transfer function from armature voltage to speed is $\dfrac{\omega(s)}{V_a(s)} = \dfrac{k_t}{(Ls + R)(Js + b) + k_tk_b}$. Find the magnitudes of (a) the slower and (b) the faster pole. For a 1 V step, find (c) the final speed and the partial-fraction coefficients of (d) the slower and (e) the faster pole's exponential in $\omega(t)$.`,
            parts: [bnum('(a) Slower pole', 55 - Math.sqrt(2000), 's⁻¹'), bnum('(b) Faster pole', 55 + Math.sqrt(2000), 's⁻¹'), bnum('(c) Final speed', 500 / 1025, 'rad/s'),
                bnum('(d) Coefficient, slower', 500 / (-(55 - Math.sqrt(2000)) * 2 * Math.sqrt(2000)), 'rad/s'), bnum('(e) Coefficient, faster', 500 / ((55 + Math.sqrt(2000)) * 2 * Math.sqrt(2000)), 'rad/s')],
            printed: [10.28, 99.72, 0.488, -0.544, 0.056],
            hints: [T`Multiply out: $(0.01s + 1)(0.01s + 0.1) + 0.0025 = 10^{-4}(s^2 + 110s + 1025)$, so $\dfrac{\omega}{V_a} = \dfrac{500}{s^2 + 110s + 1025}$.`, T`Then $\omega(s) = \dfrac{500}{s(s + p_1)(s + p_2)}$; use the cover-up rule at each pole.`],
            steps: [T`(a), (b) $s = -55 \pm \sqrt{55^2 - 1025} = -55 \pm 44.72$: poles at $-10.28$ and $-99.72\ \text{s}^{-1}$. They sit near $-1/\tau_m = -b/J = -10$ and $-1/\tau_e = -R/L = -100$, the mechanical and electrical time constants.`,
                T`(c) Final value: $500/1025 = 0.4878$ rad/s per volt.`,
                T`(d) At $s = -10.28$: $\dfrac{500}{(-10.28)(99.72 - 10.28)} = \dfrac{500}{(-10.28)(89.44)} = -0.5439$.`,
                T`(e) At $s = -99.72$: $\dfrac{500}{(-99.72)(10.28 - 99.72)} = 0.0561$. So $\omega(t) = 0.488 - 0.544e^{-10.28t} + 0.056e^{-99.72t}$: the fast electrical term dies out within a few tens of milliseconds.`],
            changes: 'The book’s worked example, as a problem. Hints and worked steps added.',
            // integrate the motor's electrical and mechanical equations; poles as eigenvalues via the characteristic polynomial of the state matrix; coefficients fitted to the simulated speed
            verify: () => { const A = [[-1 / 0.01, -0.05 / 0.01], [0.05 / 0.01, -0.1 / 0.01]], p = roots(charpoly(A)).map(z => -z.re).sort((x, y) => x - y);
                const run = rk4((t, x) => [(1 - x[0] - 0.05 * x[1]) / 0.01, (0.05 * x[0] - 0.1 * x[1]) / 0.01], [0, 0], 1.5, 1e-5), w = t => run[Math.round(t / 1e-5)].x[1], ts = [0.01, 0.05, 1.5];
                const [c0, c1, c2] = NUM.solve(ts.map(t => [1, Math.exp(-p[0] * t), Math.exp(-p[1] * t)]), ts.map(w)); return [p[0], p[1], c0, c1, c2]; }}),
        X('1.4.2', {topic: 'motors', title: 'The DC motor’s first-order model', figs: ['f1.4.1'], text: T`Ignoring the armature inductance ($L \to 0$) reduces the motor of example 1.4.1 ($R = 1\ \Omega$, $J = 0.01$ kg·m², $b = 0.1$ N·m·s/rad, $k_t = k_b = 0.05$) to a first-order model, $\dfrac{\omega(s)}{V_a(s)} = \dfrac{k_t/R}{Js + b + k_tk_b/R}$. Find (a) its time constant $\tau_m = \dfrac{JR}{bR + k_tk_b}$ in ms, (b) the final speed for a 1 V step and (c) the speed 0.1 s after the step. (d) What is the electrical time constant $L/R$ that the simplification ignores, in ms?`,
            parts: [bnum('(a) $\\tau_m$', 0.01 / 0.1025 * 1e3, 'ms'), bnum('(b) Final speed', 5 / 10.25, 'rad/s'), bnum('(c) $\\omega(0.1\\ \\text{s})$', 5 / 10.25 * (1 - Math.exp(-1.025)), 'rad/s'), bnum('(d) $L/R$', 10, 'ms')],
            printed: [97.6, 0.488, null, null],
            hints: [T`Divide through by $J$: $\dfrac{\omega}{V_a} = \dfrac{5}{s + 10.25}$.`, T`The step response is $\omega(t) = \omega_\infty\left(1 - e^{-t/\tau_m}\right)$.`],
            steps: [T`(a) $\tau_m = \dfrac{(0.01)(1)}{(0.1)(1) + 0.0025} = \dfrac{0.01}{0.1025} = 0.09756$ s $= 97.56$ ms, close to the slow pole of the full model ($1/10.28 = 97.3$ ms).`,
                T`(b) $\omega_\infty = 5/10.25 = 0.4878$ rad/s, the same as the full model: the inductance does not change the steady state.`,
                T`(c) $\omega(0.1) = 0.4878\left(1 - e^{-1.025}\right) = 0.4878(0.6412) = 0.3128$ rad/s.`,
                T`(d) $L/R = 0.01/1 = 10$ ms, ten times faster than $\tau_m$, which is why it can be ignored.`],
            changes: 'The book’s worked example, as a problem; the speed at 0.1 s and the electrical time constant added. Hints and worked steps added.',
            // integrate the first-order model and measure the 63 % time, the final value and ω(0.1)
            verify: () => { const pts = rk4((t, x) => [(0.05 * (1 - 0.05 * x[0]) - 0.1 * x[0]) / 0.01], [0], 2, 1e-5).map(p => ({t: p.t, y: p.x[0]})), wf = pts[pts.length - 1].y;
                return [cross(pts, wf * (1 - Math.exp(-1))) * 1e3, wf, at(pts, 0.1), 0.01 / 1 * 1e3]; }}),
        X('1.7.1', {level: 2, minutes: '10–20 min', title: 'Linearizing a car’s cruise dynamics', figs: ['f1.7.1'], text: T`A car of mass $m = 1440$ kg cruises at 20 m/s (figure). Aerodynamic drag is $F_d = \tfrac12\rho v^2Ac_d$ with $\rho = 1.2$ kg/m³, $A = 4$ m² and $c_d = 0.25$; rolling friction is $F_r = 0.015mg$ with $g = 9.8$ m/s². The engine torque $T_e$ drives wheels of radius $r = 0.33$ m; take $T_e/r = 3T_e$, as the book does, so $m\,\dfrac{dv}{dt} = 3T_e - F_r - F_d$. Find (a) the drag at 20 m/s, (b) the slope $dF_d/dv$ there, (c) $F_r$ and (d) the torque that holds 20 m/s. For the linearized model in $\delta v$ and $\delta T_e$, find (e) the time constant and (f) the steady-state gain $\delta v/\delta T_e$.`,
            parts: [bnum('(a) $F_d$', 240, 'N'), bnum('(b) $dF_d/dv$', 24, 'N·s/m'), bnum('(c) $F_r$', 0.015 * 1440 * 9.8, 'N'), bnum('(d) $T_e$', (240 + 0.015 * 1440 * 9.8) / 3, 'N·m'), bnum('(e) Time constant', 60, 's'), bnum('(f) Gain', 0.125, 'm/s per N·m')],
            printed: [null, 24, 212, null, null, null],
            hints: [T`$\tfrac12\rho Ac_d = \tfrac12(1.2)(4)(0.25) = 0.6$, so $F_d = 0.6v^2$ and $dF_d/dv = 1.2v$.`, T`Linearized: $1440\,\dfrac{d\,\delta v}{dt} + 24\,\delta v = 3\,\delta T_e$. Divide by 24.`],
            steps: [T`(a) $F_d = 0.6(20)^2 = 240$ N. (b) $dF_d/dv = 1.2(20) = 24$ N per m/s, so $\delta F_d \approx 24\,\delta v$.`,
                T`(c) $F_r = 0.015(1440)(9.8) = 211.7$ N (the book rounds to 212 N).`,
                T`(d) At steady speed $dv/dt = 0$: $3T_e = 211.7 + 240$, so $T_e = 150.6$ N·m.`,
                T`(e), (f) $\dfrac{1440}{24}\dfrac{d\,\delta v}{dt} + \delta v = \dfrac{3}{24}\delta T_e$: time constant $60$ s and gain $0.125$ m/s per N·m. A 10 N·m increase raises the cruising speed by about 1.25 m/s, reached in about four minutes ($4\tau$).`],
            changes: 'The book’s worked example, as a problem; the cruising torque and the linear model’s time constant and gain added. Hints and worked steps added.',
            // drag slope by a central difference; equilibrium torque by bisection; the nonlinear model integrated for a small torque step, gain from the new steady speed and time constant from the 63 % time
            verify: () => { const Fd = v => 0.5 * 1.2 * v * v * 4 * 0.25, Fr = 0.015 * 1440 * 9.8, Te = bis(T => 3 * T - Fr - Fd(20), 0, 500), dT = 0.01;
                const pts = rk4((t, x) => [(3 * (Te + dT) - Fr - Fd(x[0])) / 1440], [20], 600, 0.05).map(p => ({t: p.t, y: p.x[0] - 20})), dv = pts[pts.length - 1].y;
                return [Fd(20), (Fd(20.001) - Fd(19.999)) / 0.002, Fr, Te, cross(pts, dv * (1 - Math.exp(-1))), dv / dT]; }})
    ]);
    chapter('iqbal', {no: 2, title: 'Transfer Function Models', url: chUrl(2), topic: 'control', level: 1, from: FROM,
        prereq: 'Transfer functions, poles and zeros, partial fractions, and complex numbers in polar form.',
        idea: 'A transfer function’s poles fix the system’s behaviour: complex poles −ζωₙ ± jωₙ√(1 − ζ²) give overshoot e^{−ζπ/√(1 − ζ²)} and peak time π/ω_d; a sinusoid comes out scaled by |G(jω)| and shifted by ∠G(jω); a right-half-plane zero makes the response start the wrong way.'}, [
        X('2.1.4', {title: 'Natural frequency and damping from the poles', text: T`A mass–spring–damper has $G(s) = \dfrac{1}{ms^2 + bs + k}$ with $m = 1$ and $b = k = 2$. Find (a) the discriminant $b^2 - 4mk$, then, for its complex poles, (b) the natural frequency $\omega_n$, (c) the damping ratio $\zeta$ and (d) the angle $\theta$ between a pole and the negative real axis.`,
            parts: [bnum('(a) Discriminant', -4), bnum('(b) $\\omega_n$', Math.SQRT2, 'rad/s'), bnum('(c) $\\zeta$', Math.SQRT1_2), dans('(d) $\\theta$', 45)],
            printed: [null, Math.SQRT2, Math.SQRT1_2, 45],
            hints: [T`A negative discriminant means complex poles, $s = -\dfrac{b}{2m} \pm j\sqrt{\dfrac{k}{m} - \left(\dfrac{b}{2m}\right)^2}$.`, T`Compare $s^2 + 2s + 2$ with $s^2 + 2\zeta\omega_ns + \omega_n^2$. The pole's distance from the origin is $\omega_n$, and $\cos\theta = \zeta$.`],
            steps: [T`(a) $b^2 - 4mk = 4 - 8 = -4$: complex poles, at $s = -1 \pm j1$.`,
                T`(b) $\omega_n^2 = 2$, so $\omega_n = \sqrt2 = 1.414$ rad/s, the distance $|{-1} + j1|$ from the origin.`,
                T`(c) $2\zeta\omega_n = 2$, so $\zeta = 1/\sqrt2 = 0.707$.`,
                T`(d) $\theta = \tan^{-1}(1/1) = 45°$, and indeed $\cos45° = 0.707 = \zeta$.`],
            changes: 'The book’s worked example, as a problem; the discriminant asked for. Hints and worked steps added.',
            // the poles found numerically; ωₙ as their modulus, ζ as minus the real part over the modulus, θ from their argument
            verify: () => { const p = roots([1, 2, 2]).find(z => z.im > 0), wn = cabs(p); return [2 * 2 - 4 * 1 * 2, wn, -p.re / wn, 180 - D(carg(p))]; }}),
        X('2.2.4', {title: 'Impulse response with a zero', text: T`Find the impulse response of $G(s) = \dfrac{s}{s^2 + 2s + 2}$: (a) $g(0)$, (b) the time it first crosses zero, (c) the time of its minimum and (d) the minimum value.`,
            parts: [bnum('(a) $g(0)$', 1), bnum('(b) Zero crossing', PI / 4, 's'), bnum('(c) Time of minimum', PI / 2, 's'), bnum('(d) Minimum', -Math.exp(-PI / 2))],
            hints: [T`Write $G(s) = \dfrac{(s + 1) - 1}{(s + 1)^2 + 1^2}$, so $g(t) = e^{-t}(\cos t - \sin t)$.`, T`$\cos t - \sin t = \sqrt2\cos(t + 45°)$, and $\dot g = -2e^{-t}\cos t$.`],
            steps: [T`(a) $g(t) = e^{-t}(\cos t - \sin t)$, so $g(0) = 1$. (A second-order system's impulse response usually starts at zero; the zero at $s = 0$ makes this one jump.)`,
                T`(b) $g = \sqrt2e^{-t}\cos(t + 45°)$ first vanishes at $t + 45° = 90°$, $t = \pi/4 = 0.785$ s.`,
                T`(c) $\dot g = e^{-t}(-\sin t - \cos t - \cos t + \sin t) = -2e^{-t}\cos t = 0$ at $t = \pi/2 = 1.571$ s.`,
                T`(d) $g(\pi/2) = e^{-\pi/2}(0 - 1) = -0.2079$. After that the response dies out, since both poles are in the left half-plane.`],
            changes: 'The book’s worked example, as a problem; the zero crossing and the minimum added. Hints and worked steps added.',
            // the impulse response integrated from the state-space realization (initial state from the input vector), and its features measured
            verify: () => { const pts = tfsim([1, 0], [1, 2, 2], null, 4, 1e-4, true), lo = bottom(pts); return [pts[0].y, cross(pts, 0), lo.t, lo.y]; }}),
        X('2.4.2', {title: 'Ramp-like step response of a type-1 system', text: T`Find the unit-step response of $G(s) = \dfrac{1}{s(2s + 1)}$: (a) $y(4)$; then, for its straight-line asymptote $y \approx t - t_0$ at large $t$, (b) its slope and (c) the lag $t_0$.`,
            parts: [bnum('(a) $y(4)$', 2 + 2 * Math.exp(-2)), bnum('(b) Slope', 1, 's⁻¹'), bnum('(c) Lag $t_0$', 2, 's')],
            hints: [T`$Y(s) = \dfrac{1}{s^2(2s + 1)} = \dfrac{1}{s^2} - \dfrac{2}{s} + \dfrac{4}{2s + 1}$.`],
            steps: [T`Inverting term by term, $y(t) = t - 2 + 2e^{-t/2}$.`, T`(a) $y(4) = 4 - 2 + 2e^{-2} = 2.271$.`,
                T`(b), (c) As $t \to \infty$ the exponential dies out, leaving $y \approx t - 2$: slope 1, lagging the input ramp by $t_0 = 2$ s, the time constant of the pole at $s = -1/2$.`],
            changes: 'The book’s worked example, as a problem; the value at 4 s and the asymptote asked for. Hints and worked steps added.',
            // integrate the response; slope and lag from two late points
            verify: () => { const pts = tfsim([1], [2, 1, 0], one, 30, 1e-3), y1 = at(pts, 25), y2 = at(pts, 30), sl = (y2 - y1) / 5; return [at(pts, 4), sl, 30 - y2 / sl]; }}),
        X('2.4.4', {level: 2, minutes: '10–15 min', title: 'Step response with complex poles', text: T`A mass–spring–damper has $m = 1$ kg, $b = 6$ N·s/m and $k = 25$ N/m, so $G(s) = \dfrac{1}{s^2 + 6s + 25}$. For a unit-step force, find (a) the final displacement, (b) the peak time, (c) the peak displacement and (d) the percentage overshoot.`,
            parts: [bnum('(a) Final value', 0.04, 'm'), bnum('(b) Peak time', PI / 4, 's'), bnum('(c) Peak value', 0.04 * (1 + Math.exp(-3 * PI / 4)), 'm'), bnum('(d) Overshoot', 100 * Math.exp(-3 * PI / 4), '%')],
            hints: [T`$s^2 + 6s + 25 = (s + 3)^2 + 4^2$: poles at $-3 \pm j4$. Then $y(t) = \tfrac{1}{25}\left[1 - e^{-3t}\left(\cos4t + \tfrac34\sin4t\right)\right]$.`, T`The peak comes half a damped period after the start, $t_p = \pi/\omega_d$.`],
            steps: [T`(a) Final value $G(0) = 1/25 = 0.04$ m.`,
                T`(b) $\omega_d = 4$ rad/s, so $t_p = \pi/4 = 0.785$ s (where $\dot y \propto e^{-3t}\sin4t$ first vanishes).`,
                T`(c) At $4t = \pi$: $y = 0.04\left(1 + e^{-3\pi/4}\right) = 0.04(1.0948) = 0.04379$ m.`,
                T`(d) Overshoot $e^{-3\pi/4} = 9.48\,\%$, consistent with $\zeta = 3/5 = 0.6$: $e^{-\zeta\pi/\sqrt{1 - \zeta^2}} = e^{-0.75\pi}$.`],
            changes: 'The book’s worked example, as a problem; the peak and overshoot added. The book prints the denominator as s² + 5s + 25, but its data (b = 6) and its poles (−3 ± j4) give s² + 6s + 25, used here. Hints and worked steps added.',
            // integrate the ODE and measure the response
            verify: () => { const pts = rk4((t, x) => [x[1], 1 - 6 * x[1] - 25 * x[0]], [0, 0], 5, 1e-4).map(p => ({t: p.t, y: p.x[0]})), yf = pts[pts.length - 1].y, pk = top(pts);
                return [yf, pk.t, pk.y, 100 * (pk.y - yf) / yf]; }}),
        X('2.4.5', {level: 3, minutes: '15–25 min', title: 'Dead time and its Padé approximation', text: T`A stirred-tank bioreactor has the first-order-plus-dead-time model $G(s) = \dfrac{20e^{-s}}{0.5s + 1}$. A first-order Padé approximation of the delay gives $G_a(s) = \dfrac{20(1 - 0.5s)}{(0.5s + 1)^2}$. For a unit step, find (a) the true response at $t = 2$ s and (b) the approximate model's response at $t = 2$ s. The approximate model first moves the wrong way: find (c) the time of its minimum, (d) the minimum value and (e) the time it crosses back through zero.`,
            parts: [bnum('(a) $y(2)$, true', 20 * (1 - Math.exp(-2))), bnum('(b) $y(2)$, Padé', 20 * (1 - 9 * Math.exp(-4))), bnum('(c) Time of minimum', 0.25, 's'), bnum('(d) Minimum', 20 * (1 - 2 * Math.exp(-0.5))), bnum('(e) Zero crossing', 0.62822, 's')],
            hints: [T`The true response is $20\left(1 - e^{-2(t - 1)}\right)$ for $t \ge 1$ s, zero before.`, T`$Y_a(s) = \dfrac{80(1 - 0.5s)}{s(s + 2)^2} = \dfrac{20}{s} - \dfrac{20}{s + 2} - \dfrac{80}{(s + 2)^2}$, so $y_a(t) = 20\left[1 - (1 + 4t)e^{-2t}\right]$.`],
            steps: [T`(a) $y(2) = 20\left(1 - e^{-2}\right) = 17.29$.`,
                T`(b) $y_a(2) = 20\left[1 - 9e^{-4}\right] = 16.70$: the approximation tracks the true response well once the delay has passed.`,
                T`(c) $\dot y_a = 20e^{-2t}\left[2(1 + 4t) - 4\right] = 20e^{-2t}(8t - 2)$, zero at $t = 0.25$ s.`,
                T`(d) $y_a(0.25) = 20(1 - 2e^{-0.5}) = -4.261$: the right-half-plane zero at $s = 2$ makes the model undershoot, where the real process simply waits.`,
                T`(e) Solve $(1 + 4t)e^{-2t} = 1$ numerically: $t = 0.628$ s.`],
            changes: 'The book’s worked example, as a problem; the undershoot and the zero crossing added. The book prints the Padé response as 20(1 − (1 − 4t)e^{−2t}); its own partial fractions give (1 + 4t), used here. Hints and worked steps added.',
            // the true response by integrating the lag with a delayed step; the approximation integrated from its transfer function; the dip and crossing measured
            verify: () => { const tr = rk4((t, x) => [((t >= 1 ? 20 : 0) - x[0]) / 0.5], [0], 2, 1e-4).pop().x[0], pa = tfsim([-10, 20], [0.25, 1, 1], one, 3, 1e-4), lo = bottom(pa);
                return [tr, at(pa, 2), lo.t, lo.y, cross(pa, 0, 0.1)]; }}),
        X('2.5.2', {title: 'Sinusoidal steady state of a mass–spring–damper', text: T`The input $u(t) = \sin\pi t$ drives $G(s) = \dfrac{1}{s^2 + 2s + 5}$. Once the transient has died out, $y_{ss} = M\sin(\pi t + \phi)$. Find (a) $M$, (b) $\phi$ and (c) the time by which the output lags the input.`,
            parts: [bnum('(a) $M$', 1 / Math.hypot(5 - PI * PI, 2 * PI)), dans('(b) $\\phi$', -D(Math.atan2(2 * PI, 5 - PI * PI))), bnum('(c) Time lag', Math.atan2(2 * PI, 5 - PI * PI) / PI, 's')],
            printed: [0.126, -128, null],
            hints: [T`$G(j\pi) = \dfrac{1}{5 - \pi^2 + j2\pi}$: $M = |G(j\pi)|$ and $\phi = \angle G(j\pi)$.`, T`The denominator has a negative real part, so its angle is in the second quadrant.`],
            steps: [T`$5 - \pi^2 = -4.870$ and $2\pi = 6.283$, so the denominator is $7.949\angle127.8°$.`,
                T`(a) $M = 1/7.949 = 0.1258$. (b) $\phi = -127.8°$.`,
                T`(c) The lag is $127.8°/180° \times 1$ s $= 0.710$ s, since one cycle at $\omega = \pi$ takes 2 s. The input is above the resonance near $\omega = \sqrt3$, so the phase is past $-90°$.`],
            changes: 'The book’s worked example, as a problem; the time lag added. Hints and worked steps added.',
            // simulate the response until the transient has died away, and fit the steady sinusoid
            verify: () => { const h = harm([1], [1, 2, 5], PI); return [h.amp, h.ph, -h.ph / 180]; }}),
        X('2.5.7', {level: 2, minutes: '10–15 min', title: 'Resonant peak of a second-order system', text: T`For $G(s) = \dfrac{10}{s^2 + 2s + 10}$, find (a) $\omega_n$ and (b) $\zeta$, then (c) the resonant frequency $\omega_r$ where $|G(j\omega)|$ peaks, (d) the peak magnitude $M_p$ and (e) the peak in dB.`,
            parts: [bnum('(a) $\\omega_n$', Math.sqrt(10), 'rad/s'), bnum('(b) $\\zeta$', 1 / Math.sqrt(10)), bnum('(c) $\\omega_r$', Math.sqrt(8), 'rad/s'), bnum('(d) $M_p$', 5 / 3), bnum('(e) $M_p$', 20 * Math.log10(5 / 3), 'dB')],
            printed: [Math.sqrt(10), 1 / Math.sqrt(10), null, 1.67, 4.44],
            hints: [T`$\omega_r = \omega_n\sqrt{1 - 2\zeta^2}$ and $M_p = \dfrac{1}{2\zeta\sqrt{1 - \zeta^2}}$, valid for $\zeta < 0.707$.`],
            steps: [T`(a) $\omega_n^2 = 10$: $\omega_n = 3.162$ rad/s. (b) $2\zeta\omega_n = 2$: $\zeta = 1/\sqrt{10} = 0.3162$.`,
                T`(c) $\omega_r = \sqrt{10}\sqrt{1 - 0.2} = \sqrt8 = 2.828$ rad/s.`,
                T`(d) $M_p = \dfrac{1}{2(0.3162)\sqrt{0.9}} = \dfrac{1}{0.6} = 1.667$. (e) $20\log_{10}1.667 = 4.44$ dB.`],
            changes: 'The book’s worked example, as a problem. The book prints ω_r = 8 rad/s; the formula gives √8 = 2.83 rad/s, used here. Hints and worked steps added.',
            // the poles numerically; the peak of |G(jω)| found by search on the complex frequency response
            verify: () => { const p = roots([1, 2, 10]).find(z => z.im > 0), wn = cabs(p), g = w => cabs(tfj([10], [1, 2, 10], w)), wr = argmax(g, 0.1, 10);
                return [wn, -p.re / wn, wr, g(wr), 20 * Math.log10(g(wr))]; }})
    ]);
    Object.assign(BOOKS.iqbal.figures, {
        'f3.4.5': [440, 109, 'Block diagram: the reference r(t) passes through K + k_i/s into a summing junction; the junction’s output e(t) passes through a unity block to give u(t), which drives the plant G(s), giving y(t); y(t) is fed back through k_f s + k_i/s + K and subtracted at the junction.', 'Figure 3.4.5: alternate structure for rate feedback with a cascade PI controller']
    });
    chapter('iqbal', {no: 3, title: 'Feedback Control System Models', url: chUrl(3), topic: 'control', level: 1, from: FROM,
        prereq: 'Closed-loop transfer functions, second-order specifications (ζ, ωₙ, overshoot), and lead and PI controllers.',
        idea: 'A controller is designed by choosing where the closed-loop poles should be and matching the characteristic polynomial’s coefficients; a lead controller adds phase, rate feedback adds damping, and integral action removes steady-state error, though its zero adds overshoot.'}, [
        X('3.1.2', {title: 'A static gain for a chosen characteristic polynomial', text: T`A position control system has $G(s) = \dfrac{1}{s(0.1s + 1)}$ under unity feedback with a static gain $K$, so the characteristic polynomial is $s(0.1s + 1) + K$. To match the desired polynomial $0.1(s^2 + 10s + 50)$, find (a) $K$. For the closed loop, find (b) $\omega_n$, (c) $\zeta$ and (d) the step response's percentage overshoot.`,
            parts: [bnum('(a) $K$', 5), bnum('(b) $\\omega_n$', Math.sqrt(50), 'rad/s'), bnum('(c) $\\zeta$', Math.SQRT1_2), bnum('(d) Overshoot', 100 * Math.exp(-PI), '%')],
            printed: [5, null, null, null],
            hints: [T`Expand both polynomials: $0.1s^2 + s + K$ and $0.1s^2 + s + 5$.`, T`Compare $s^2 + 10s + 50$ with $s^2 + 2\zeta\omega_ns + \omega_n^2$; the overshoot is $e^{-\zeta\pi/\sqrt{1 - \zeta^2}}$.`],
            steps: [T`(a) The $s^2$ and $s$ terms already match, so $K = 5$.`, T`(b) $\omega_n = \sqrt{50} = 7.071$ rad/s. (c) $\zeta = \dfrac{10}{2(7.071)} = 0.7071$.`,
                T`(d) $\zeta/\sqrt{1 - \zeta^2} = 1$, so the overshoot is $e^{-\pi} = 4.32\,\%$.`],
            changes: 'The book’s worked example, as a problem; the closed loop’s ωₙ, ζ and overshoot added. Hints and worked steps added.',
            // K by matching the polynomials' values at s = 1; the closed-loop step response simulated, ωₙ and ζ from its poles, overshoot measured
            verify: () => { const K = 0.1 * (1 + 10 + 50) - 1 * (0.1 + 1), [n, d] = cl([1], [0.1, 1, 0], K), p = roots(d).find(z => z.im > 0), pts = tfsim(n, d, one, 3, 1e-4);
                return [K, cabs(p), -p.re / cabs(p), 100 * (top(pts).y - 1)]; }}),
        X('3.2.1', {title: 'Phase contributed by a lead controller', text: T`A phase-lead controller is $K(s) = \dfrac{s + 1}{s + 10}$. Find (a) its low-frequency gain $K(0)$, (b) the frequency at which its phase lead is largest, (c) that largest lead and (d) the controller's gain $|K(j\omega)|$ at that frequency.`,
            parts: [bnum('(a) $K(0)$', 0.1), bnum('(b) $\\omega_m$', Math.sqrt(10), 'rad/s'), dans('(c) $\\phi_{max}$', D(Math.asin(9 / 11))), bnum('(d) $|K(j\\omega_m)|$', Math.sqrt(0.1))],
            hints: [T`$\angle K(j\omega) = \tan^{-1}\omega - \tan^{-1}(\omega/10)$, largest at the geometric mean of the zero and pole, $\omega_m = \sqrt{z_cp_c}$.`, T`There, $\sin\phi_{max} = \dfrac{p_c - z_c}{p_c + z_c}$.`],
            steps: [T`(a) $K(0) = 1/10 = 0.1$: a lead controller attenuates low frequencies.`, T`(b) $\omega_m = \sqrt{(1)(10)} = 3.162$ rad/s.`,
                T`(c) $\sin\phi_{max} = 9/11$, so $\phi_{max} = 54.9°$. Check: $\tan^{-1}3.162 - \tan^{-1}0.3162 = 72.45° - 17.55° = 54.9°$.`,
                T`(d) $|K(j\omega_m)| = \sqrt{\dfrac{1 + 10}{100 + 10}} = \sqrt{0.1} = 0.3162$, halfway (in dB) between the low-frequency gain 0.1 and the high-frequency gain 1.`],
            changes: 'The book’s worked example (which only plots the phase), as a problem with the plot’s numbers asked for. Hints and worked steps added.',
            // the phase of the complex frequency response maximized by search
            verify: () => { const ph = w => D(carg(tfj([1, 1], [1, 10], w))), wm = argmax(ph, 0.01, 100); return [cabs(tfj([1, 1], [1, 10], 0)), wm, ph(wm), cabs(tfj([1, 1], [1, 10], wm))]; }}),
        X('3.2.3', {level: 2, minutes: '10–15 min', title: 'A lead controller that cancels a plant pole', text: T`For the position control plant $G(s) = \dfrac{1}{s(0.1s + 1)}$, a phase-lead controller $K(s) = K\,\dfrac{0.1s + 1}{0.02s + 1}$ is used with unity feedback. Its zero cancels the plant's pole, so the characteristic polynomial becomes $s(0.02s + 1) + K$. To match $0.02(s^2 + 50s + 1000)$, find (a) $K$. Then find (b) $\omega_n$, (c) $\zeta$ and (d) the percentage overshoot of the closed loop.`,
            parts: [bnum('(a) $K$', 20), bnum('(b) $\\omega_n$', Math.sqrt(1000), 'rad/s'), bnum('(c) $\\zeta$', 25 / Math.sqrt(1000)), bnum('(d) Overshoot', 100 * Math.exp(-PI * (25 / Math.sqrt(1000)) / Math.sqrt(1 - 0.625)), '%')],
            printed: [20, null, null, null],
            hints: [T`$KG(s) = \dfrac{K(0.1s + 1)}{s(0.1s + 1)(0.02s + 1)} = \dfrac{K}{s(0.02s + 1)}$.`],
            steps: [T`(a) $0.02s^2 + s + K = 0.02s^2 + s + 20$, so $K = 20$, and $K(s) = 20\,\dfrac{0.1s + 1}{0.02s + 1}$.`,
                T`(b) $\omega_n = \sqrt{1000} = 31.62$ rad/s, about 4.5 times faster than the static-gain design of example 3.1.2. (c) $\zeta = 50/(2 \times 31.62) = 0.791$.`,
                T`(d) $\zeta/\sqrt{1 - \zeta^2} = 0.791/0.612 = 1.291$, so the overshoot is $e^{-1.291\pi} = 1.73\,\%$.`],
            changes: 'The book’s worked example, as a problem; the closed loop’s ωₙ, ζ and overshoot added. Hints and worked steps added.',
            // full loop (no cancellation assumed) closed and simulated; K by matching the reduced polynomials at s = 1
            verify: () => { const K = 0.02 * (1 + 50 + 1000) - (0.02 + 1), [n, d] = cl(pmul([0.1, 1]), pmul([0.1, 1, 0], [0.02, 1]), K), pts = tfsim(n, d, one, 0.6, 1e-5);
                const p = roots(d).filter(z => z.im > 1e-6)[0]; return [K, cabs(p), -p.re / cabs(p), 100 * (top(pts).y - 1)]; }}),
        X('3.3.1', {level: 3, minutes: '15–25 min', title: 'Speeding up a slow process with filtered PD control', text: T`An environment control system is modeled as $G(s) = \dfrac{1}{25s + 1}$, a 25 s time constant. A PD controller with a derivative filter, $K(s) = 10 + \dfrac{s}{0.05s + 1}$, closes a unity-feedback loop. Find (a) the slower and (b) the faster closed-loop pole, (c) the effective time constant set by the slower one, and (d) the final value of the unit-step response.`,
            parts: [bnum('(a) Slower pole', (-21.24 + Math.sqrt(21.24 ** 2 - 35.2)) / 2, 's⁻¹'), bnum('(b) Faster pole', (-21.24 - Math.sqrt(21.24 ** 2 - 35.2)) / 2, 's⁻¹'), bnum('(c) Time constant', 2 / (21.24 - Math.sqrt(21.24 ** 2 - 35.2)), 's'), bnum('(d) Final value', 10 / 11)],
            hints: [T`$K(s) = \dfrac{10(0.05s + 1) + s}{0.05s + 1} = \dfrac{1.5s + 10}{0.05s + 1}$.`, T`The characteristic polynomial is $(0.05s + 1)(25s + 1) + 1.5s + 10$. The final value is $\dfrac{K(0)G(0)}{1 + K(0)G(0)}$.`],
            steps: [T`$(0.05s + 1)(25s + 1) + 1.5s + 10 = 1.25s^2 + 26.55s + 11$, or $s^2 + 21.24s + 8.8$.`,
                T`(a), (b) $s = \dfrac{-21.24 \pm \sqrt{451.14 - 35.2}}{2} = \dfrac{-21.24 \pm 20.395}{2}$: $-0.4227$ and $-20.82\ \text{s}^{-1}$.`,
                T`(c) $\tau = 1/0.4227 = 2.366$ s, ten times faster than the open loop (the book quotes about 2.5 s from its plot).`,
                T`(d) $K(0)G(0) = 10$, so the output settles at $10/11 = 0.909$: without integral action, a 9 % steady-state error remains.`],
            changes: 'The book’s worked example, as a problem; the closed-loop poles and the final value asked for. Hints and worked steps added.',
            // the closed loop simulated from the block-diagram polynomials; the final value and the slow pole from three late, equally spaced samples (a geometric tail), the fast pole from the sum of the poles
            verify: () => { const [n, d] = cl([1.5, 10], pmul([0.05, 1], [25, 1])), pts = tfsim(n, d, one, 16, 1e-3), [y1, y2, y3] = [10, 13, 16].map(t => at(pts, t)), yf = (y1 * y3 - y2 * y2) / (y1 + y3 - 2 * y2), s1 = Math.log((yf - y3) / (yf - y2)) / 3;
                return [s1, -d[1] / d[0] - s1, -1 / s1, yf]; }}),
        X('3.4.2', {level: 2, minutes: '10–20 min', title: 'Rate feedback with a cascade PI controller', figs: ['f3.4.5'], text: T`A mass–spring–damper $G(s) = \dfrac{1}{s^2 + 2s + 10}$ is controlled with rate feedback $k_f s$ and a cascade PI controller $K + k_i/s$ (figure). The closed-loop characteristic polynomial is $s^3 + (k_f + 2)s^2 + (K + 10)s + k_i$. To match $(s^2 + 10s + 25)(s + 5)$, find (a) $k_f$, (b) $K$ and (c) $k_i$. (d) Where are the closed-loop poles? (e) What is the step response's percentage overshoot?`,
            parts: [bnum('(a) $k_f$', 13), bnum('(b) $K$', 65), bnum('(c) $k_i$', 125), bnum('(d) Poles', -5, 's⁻¹'), bnum('(e) Overshoot', 16.285, '%')],
            printed: [13, 65, 125, null, null],
            hints: [T`Expand the target: $(s^2 + 10s + 25)(s + 5) = s^3 + 15s^2 + 75s + 125$.`, T`The closed-loop transfer function is $\dfrac{Ks + k_i}{\Delta(s)}$: the PI controller's zero shapes the response.`],
            steps: [T`(a) $k_f + 2 = 15$: $k_f = 13$. (b) $K + 10 = 75$: $K = 65$. (c) $k_i = 125$.`,
                T`(d) $s^2 + 10s + 25 = (s + 5)^2$, so all three poles sit at $s = -5$.`,
                T`(e) With a triple real pole there is no oscillation, but the zero at $s = -125/65 = -1.92$ adds overshoot: simulating $\dfrac{65s + 125}{(s + 5)^3}$ gives a peak of 1.163 at 0.65 s, a $16.3\,\%$ overshoot, and no steady-state error, thanks to the integrator.`],
            changes: 'The book’s worked example, as a problem; the pole location and overshoot added (the book reads about 18 % off its plot; the simulation gives 16.3 %). Hints and worked steps added.',
            // gains by matching polynomial values at three points (a linear solve); poles numerically; the loop built from its blocks (inner rate loop, outer PI loop) and simulated
            verify: () => { const des = s => (s * s + 10 * s + 25) * (s + 5), base = s => s ** 3 + 2 * s * s + 10 * s, ss = [1, 2, 3], [kf, K, ki] = NUM.solve(ss.map(s => [s * s, s, 1]), ss.map(s => des(s) - base(s)));
                const inner = padd([1, 2, 10], [kf, 0]), [n, d] = cl([K, ki], pmul(inner, [1, 0])), pts = tfsim(n, d, one, 6, 1e-4);
                return [kf, K, ki, roots(d).reduce((s, z) => s + z.re, 0) / 3, 100 * (top(pts).y - 1)]; }})
    ]);
    chapter('iqbal', {no: 4, title: 'Control System Design Objectives', url: chUrl(4), topic: 'control', level: 1, from: FROM,
        prereq: 'Routh–Hurwitz stability tests, second-order step specifications, and error constants.',
        idea: 'Design objectives become conditions on the closed loop: stability bounds the gains (Routh), transient specifications place the dominant poles, error constants (K_p, K_v) set the steady-state error, and a high loop gain also rejects disturbances — at the cost of damping.'}, [
        X('4.1.3', {level: 2, minutes: '10–20 min', title: 'Stability limits on PID gains', text: T`A small DC motor's position model is $\dfrac{\theta(s)}{V_a(s)} = \dfrac{10}{s(s + 6)}$, controlled by a PID controller $K(s) = k_p + k_ds + \dfrac{k_i}{s}$ with unity feedback, so $\Delta(s) = s^3 + (6 + 10k_d)s^2 + 10k_ps + 10k_i$. With $k_p = k_d = 1$, find (a) the largest $k_i$ for which the closed loop is stable and (b) the frequency at which it oscillates at that limit. (c) Is the book's choice $k_p = k_i = k_d = 1$ stable?`,
            parts: [bnum('(a) Largest $k_i$', 16), bnum('(b) Oscillation frequency', Math.sqrt(10), 'rad/s'), yesno('(c) Stable?', 'yes')],
            hints: [T`For $s^3 + a_2s^2 + a_1s + a_0$, the Routh conditions are $a_2, a_1, a_0 > 0$ and $a_2a_1 > a_0$.`, T`At the limit, the auxiliary equation from the $s^2$ row, $a_2s^2 + a_0 = 0$, gives the roots on the imaginary axis.`],
            steps: [T`With $k_p = k_d = 1$: $\Delta = s^3 + 16s^2 + 10s + 10k_i$.`,
                T`(a) Stability needs $16 \times 10 > 10k_i$, so $k_i < 16$.`,
                T`(b) At $k_i = 16$: $16s^2 + 160 = 0$, so $s = \pm j\sqrt{10}$, an oscillation at $3.162$ rad/s.`,
                T`(c) $k_i = 1 < 16$: yes, stable. In general the conditions are $k_p, k_i > 0$, $6 + 10k_d > 0$ and $k_p(6 + 10k_d) > k_i$.`],
            changes: 'The first of the book’s two examples numbered 4.1.3, as a problem: the stability conditions applied to find the limit on k_i. Hints and worked steps added.',
            // the closed-loop polynomial built from the blocks; the stability limit by bisection on its rightmost root, the frequency from the imaginary root there
            verify: () => { const dp = ki => padd(pmul([1, 6, 0], [1, 0]), psc([1, 1, ki], 10)), kmax = bis(ki => maxRe(dp(ki)), 1, 100);
                return [kmax, Math.max(...roots(dp(kmax)).map(z => z.im)), maxRe(dp(1)) < 0 ? 'yes' : 'no']; }}),
        X('4.2.1', {title: 'Specifications of a prototype second-order system', text: T`A closed-loop system has $T(s) = \dfrac{25}{s^2 + 6s + 25}$. Find (a) $\omega_n$ and (b) $\zeta$, then for its unit-step response (c) the peak time and (d) the percentage overshoot.`,
            parts: [bnum('(a) $\\omega_n$', 5, 'rad/s'), bnum('(b) $\\zeta$', 0.6), bnum('(c) Peak time', PI / 4, 's'), bnum('(d) Overshoot', 100 * Math.exp(-0.75 * PI), '%')],
            printed: [5, 0.6, 0.78, null],
            hints: [T`The poles are at $-3 \pm j4$. $t_p = \pi/\omega_d$ and $\%OS = 100e^{-\zeta\pi/\sqrt{1 - \zeta^2}}$.`],
            steps: [T`(a) $\omega_n^2 = 25$: $\omega_n = 5$ rad/s. (b) $2\zeta\omega_n = 6$: $\zeta = 0.6$.`,
                T`(c) $\omega_d = \omega_n\sqrt{1 - \zeta^2} = 4$ rad/s, so $t_p = \pi/4 = 0.785$ s.`,
                T`(d) $\zeta/\sqrt{1 - \zeta^2} = 0.75$, so $\%OS = 100e^{-0.75\pi} = 9.48\,\%$. The book also reads $t_r \approx 0.47$ s and a 2 % settling time of about 1.19 s off the plot.`],
            changes: 'The book’s worked example, as a problem. Hints and worked steps added.',
            // simulate the step response and measure; ωₙ and ζ from the numerical poles
            verify: () => { const p = roots([1, 6, 25]).find(z => z.im > 0), pts = tfsim([25], [1, 6, 25], one, 4, 1e-4), pk = top(pts); return [cabs(p), -p.re / cabs(p), pk.t, 100 * (pk.y - 1)]; }}),
        X('4.2.4', {title: 'A static gain from transient specifications', text: T`For the DC motor model $G(s) = \dfrac{10}{s(s + 6)}$ with a static gain $K$ and unity feedback, $\Delta(s) = s^2 + 6s + 10K$. The specifications are an overshoot of at most 10 % and a settling time $t_s \le 1.5$ s. Using the book's rule $\sigma \ge 4.5/t_s$, find (a) the smallest allowed real part $\sigma$ of the closed-loop poles. Choosing poles at $-3 \pm j4$, find (b) $K$, (c) $\zeta$ and (d) the overshoot that results.`,
            parts: [bnum('(a) $\\sigma_{min}$', 3, 's⁻¹'), bnum('(b) $K$', 2.5), bnum('(c) $\\zeta$', 0.6), bnum('(d) Overshoot', 100 * Math.exp(-0.75 * PI), '%')],
            printed: [null, 2.5, 0.6, null],
            hints: [T`The desired polynomial for poles at $-3 \pm j4$ is $(s + 3)^2 + 16$.`],
            steps: [T`(a) $\sigma \ge 4.5/1.5 = 3\ \text{s}^{-1}$. An overshoot below 10 % needs $\zeta \ge 0.6$; poles at $-3 \pm j4$ meet both.`,
                T`(b) $(s + 3)^2 + 16 = s^2 + 6s + 25$, so $10K = 25$: $K = 2.5$.`,
                T`(c) $\zeta = 3/5 = 0.6$. (d) $\%OS = 9.48\,\%$, just inside the limit. The book's plot shows $t_s \approx 1.06$ s.`],
            changes: 'The book’s worked example, as a problem; the settling-time bound and the overshoot asked for. Hints and worked steps added.',
            // K by bisection until the closed-loop poles reach −3 ± j4 in modulus; overshoot and ζ from the simulated closed loop
            verify: () => { const K = bis(k => cabs(roots(cl([10], [1, 6, 0], k)[1]).find(z => z.im > 0) || cx(0)) - 5, 1, 10), [n, d] = cl([10], [1, 6, 0], K), pts = tfsim(n, d, one, 4, 1e-4), p = roots(d).find(z => z.im > 0);
                return [4.5 / 1.5, K, -p.re / cabs(p), 100 * (top(pts).y - 1)]; }}),
        X('4.2.6', {level: 3, minutes: '15–25 min', title: 'Tuning a dead-time process to the ITAE polynomial', text: T`An industrial process has the model $G(s) = \dfrac{e^{-s}}{s + 1}$. The Padé approximation $e^{-s} \approx \dfrac{2 - s}{2 + s}$ gives $G(s) \approx \dfrac{2 - s}{(s + 1)(s + 2)}$. With a static gain $K$ and unity feedback, $\Delta(s) = (s + 1)(s + 2) + K(2 - s)$. Matching it to the ITAE second-order polynomial $s^2 + 1.4\omega_ns + \omega_n^2$, find (a) $\omega_n$ and (b) $K$. (c) What damping ratio does the ITAE polynomial give? (d) What fraction of a unit step does the output settle at?`,
            parts: [bnum('(a) $\\omega_n$', (-2.8 + Math.sqrt(39.84)) / 2, 'rad/s'), bnum('(b) $K$', 3 - 0.7 * (-2.8 + Math.sqrt(39.84))), bnum('(c) $\\zeta$', 0.7), bnum('(d) Final value', (3 - 0.7 * (-2.8 + Math.sqrt(39.84))) / (4 - 0.7 * (-2.8 + Math.sqrt(39.84))))],
            printed: [1.76, 0.54, null, null],
            hints: [T`$\Delta(s) = s^2 + (3 - K)s + 2 + 2K$. Compare coefficients: $3 - K = 1.4\omega_n$ and $2 + 2K = \omega_n^2$.`, T`Eliminate $K$ to get a quadratic in $\omega_n$. The final value is $\dfrac{KG(0)}{1 + KG(0)}$, with $G(0) = 1$.`],
            steps: [T`From the $s$ coefficient, $K = 3 - 1.4\omega_n$; then $2 + 6 - 2.8\omega_n = \omega_n^2$, or $\omega_n^2 + 2.8\omega_n - 8 = 0$.`,
                T`(a) $\omega_n = \dfrac{-2.8 + \sqrt{7.84 + 32}}{2} = 1.756$ rad/s. (b) $K = 3 - 1.4(1.756) = 0.542$.`,
                T`(c) $2\zeta = 1.4$: $\zeta = 0.7$.`,
                T`(d) $\dfrac{0.542}{1.542} = 0.351$: a static controller leaves a large steady-state error (65 %) here, since the low gain needed for stability with the dead time gives little loop gain. Integral action would remove it.`],
            changes: 'The book’s worked example, as a problem; the damping ratio and final value added. Hints and worked steps added.',
            // ωₙ by bisection on the coefficient-matching condition; the Padé closed loop simulated for its final value and ζ from its poles
            verify: () => { const K = bis(k => (3 - k) ** 2 / 1.96 - (2 + 2 * k), 0, 2.9), [n, d] = cl([-1, 2], pmul([1, 1], [1, 2]), K), p = roots(d).find(z => z.im > 0), pts = tfsim(n, d, one, 20, 1e-3);
                return [cabs(p), K, -p.re / cabs(p), at(pts, 20)]; }}),
        X('4.3.3', {level: 2, minutes: '10–15 min', title: 'Ramp error of a type-1 loop', text: T`A unity-feedback loop has $KG(s) = \dfrac{K}{s(s + 2)}$. With $K = 1$, find (a) the closed-loop poles (both at the same point), (b) the velocity error constant $K_v$ and (c) the steady-state error to a unit ramp. To cut the ramp error to 0.5, find (d) the gain needed and (e) the damping ratio that gain gives.`,
            parts: [bnum('(a) Poles', -1, 's⁻¹'), bnum('(b) $K_v$', 0.5, 's⁻¹'), bnum('(c) Ramp error', 2), bnum('(d) $K$', 4), bnum('(e) $\\zeta$', 0.5)],
            printed: [-1, null, 2, null, null],
            hints: [T`$K_v = \lim_{s \to 0} sKG(s)$ and $e_{ss} = 1/K_v$ for a unit ramp.`, T`$\Delta = s^2 + 2s + K$, so $\omega_n = \sqrt K$ and $\zeta = 1/\sqrt K$.`],
            steps: [T`(a) $s^2 + 2s + 1 = (s + 1)^2$: a double pole at $-1$.`, T`(b) $K_v = K/2 = 0.5\ \text{s}^{-1}$. (c) $e_{ss} = 1/0.5 = 2$ (the book also gets this as $\sum 1/p_i = 1 + 1$).`,
                T`(d) $e_{ss} = 2/K = 0.5$ gives $K = 4$. (e) $\zeta = 1/\sqrt4 = 0.5$: the smaller ramp error costs damping (16 % overshoot), the usual trade-off.`],
            changes: 'The book’s worked example, as a problem; the gain for a smaller error and its damping added. Hints and worked steps added.',
            // closed loop simulated with a ramp input, error read late; K for 0.5 by bisection on the simulated error; ζ from the poles
            verify: () => { const err = K => { const [n, d] = cl([1], [1, 2, 0], K), pts = tfsim(n, d, t => t, 30, 2e-3); return 30 - at(pts, 30); }, K4 = bis(k => err(k) - 0.5, 2, 8), p = roots(cl([1], [1, 2, 0], K4)[1]).find(z => z.im > 0);
                return [roots([1, 2, 1])[0].re, 1 / err(1), err(1), K4, -p.re / cabs(p)]; }}),
        X('4.4.1', {topic: 'motors', level: 2, minutes: '15–20 min', title: 'Disturbance rejection by a static gain', text: T`A small DC motor ($R = 1\ \Omega$, $L = 10$ mH, $J = 0.01$ kg·m², $b = 0.1$ N·m·s/rad, $k_t = k_b = 0.05$) has $G(s) = \dfrac{500}{s^2 + 110s + 1025}$ and is controlled by a static gain $K$ with unity feedback; a disturbance $d$ adds to the controller's output at the plant input. Find (a) the largest $K$ that keeps $\zeta \ge 0.6$. Taking $K = 14$, find (b) $\zeta$, (c) the steady-state error per unit step of reference and (d) the size of the steady-state error per unit step of disturbance.`,
            parts: [bnum('(a) Largest $K$', ((55 / 0.6) ** 2 - 1025) / 500), bnum('(b) $\\zeta$', 55 / Math.sqrt(8025)), bnum('(c) Error per unit reference', 1 / (1 + 14 * 500 / 1025)), bnum('(d) Error per unit disturbance', (500 / 1025) / (1 + 14 * 500 / 1025))],
            printed: [14.75, null, null, null],
            hints: [T`$\Delta(s) = s^2 + 110s + 1025 + 500K$, so $\zeta = \dfrac{55}{\sqrt{1025 + 500K}}$.`, T`$e(\infty) = \dfrac{r}{1 + KG(0)} - \dfrac{G(0)\,d}{1 + KG(0)}$, with $G(0) = 500/1025$.`],
            steps: [T`(a) $\zeta \ge 0.6$ needs $1025 + 500K \le (55/0.6)^2 = 8402.8$, so $K \le 14.76$.`,
                T`(b) $K = 14$: $\zeta = 55/\sqrt{8025} = 0.614$.`,
                T`(c) $KG(0) = 14(0.4878) = 6.829$, so the error is $1/7.829 = 0.128$ per unit of reference.`,
                T`(d) $0.4878/7.829 = 0.0623$ per unit of disturbance. The book rounds $G(0)$ to 0.5 and gets $1/8$ and $1/16$. A larger $K$ would shrink both errors but lower the damping.`],
            changes: 'The book’s worked example, as a problem. The book writes the damping limit as ζ ≤ 0.6 where it means ζ ≥ 0.6, and rounds G(0) to 0.5; exact values are used here. Hints and worked steps added.',
            // K limit by bisection on ζ from the numerical poles; the motor loop simulated with a step reference, then a step disturbance, and the errors read at the end
            verify: () => { const z = K => { const p = roots(padd([1, 110, 1025], [500 * K])).find(q => q.im > 0); return -p.re / cabs(p); }, Kmax = bis(K => z(K) - 0.6, 5, 30);
                const run = dd => rk4((t, x) => [x[1], 500 * (14 * (1 - x[0]) + dd) - 110 * x[1] - 1025 * x[0]], [0, 0], 0.5, 1e-5).pop().x[0];
                return [Kmax, z(14), 1 - run(0), run(1) - run(0)]; }})
    ]);
    Object.assign(BOOKS.iqbal.figures, {
        'f5.3.7': [380, 220, 'Top: rate feedback configuration — the reference r(t) minus the output y(t) gives e(t), which passes through K(s) into an inner junction that subtracts k_f·s·y(t), giving u(t), which drives the plant G(s). Bottom: the equivalent diagram — r(t) passes through K(s) into a junction that subtracts y(t) fed back through k_f s + K(s); a unity block then gives u(t), which drives G(s).', 'Figure 5.3.7: rate feedback configuration (top); equivalent diagram (bottom)'],
        'f5.6.1': [300, 176, 'An op-amp in the inverting configuration: the input V_i drives the impedance Z_i into the inverting input; the feedback impedance Z_f connects the inverting input to the output V_o; the non-inverting input is grounded.', 'Figure 5.6.1: operational amplifier in the inverting configuration']
    });
    const brk = (num, den) => s => -preal(den, s) / preal(num, s); // the gain K that puts a closed-loop root at real s, from 1 + K·num/den = 0
    chapter('iqbal', {no: 5, title: 'Control System Design with Root Locus', url: chUrl(5), topic: 'control', level: 2, minutes: '10–20 min', from: FROM,
        prereq: 'Root-locus rules (angle and magnitude conditions, break points, asymptotes) and complex arithmetic.',
        idea: 'A point is on the root locus when the loop’s angle there is 180°; the magnitude condition then gives the gain. A controller is designed by supplying the missing angle at the desired pole with a zero (PD, lead), and a lag pair near the origin raises the error constant while barely moving the dominant poles.'}, [
        X('5.1.3', {title: 'Break-away and break-in points', text: T`For the loop $KGH(s) = \dfrac{K(s + 3)}{s(s + 2)}$, the closed-loop characteristic polynomial is $s^2 + (K + 2)s + 3K$. The root locus leaves the real axis between the poles and returns to it left of the zero. Find (a) the break-away point and (b) the gain there, then (c) the break-in point and (d) the gain there. (e) Off the real axis the locus is a circle centred on the zero: what is its radius?`,
            parts: [bnum('(a) Break-away point', -3 + Math.sqrt(3)), bnum('(b) $K$ there', 4 - 2 * Math.sqrt(3)), bnum('(c) Break-in point', -3 - Math.sqrt(3)), bnum('(d) $K$ there', 4 + 2 * Math.sqrt(3)), bnum('(e) Radius', Math.sqrt(3))],
            printed: [-1.27, null, -4.73, null, null],
            hints: [T`Break points satisfy $\dfrac{1}{\sigma} + \dfrac{1}{\sigma + 2} = \dfrac{1}{\sigma + 3}$, which reduces to $\sigma^2 + 6\sigma + 6 = 0$.`, T`On the real axis, $K = -\dfrac{\sigma(\sigma + 2)}{\sigma + 3}$.`],
            steps: [T`(a), (c) $\sigma = -3 \pm \sqrt3$: break-away at $-1.268$ (between the poles at 0 and $-2$) and break-in at $-4.732$ (left of the zero).`,
                T`(b) $K = -\dfrac{(-1.268)(0.732)}{1.732} = 0.536$. (d) $K = -\dfrac{(-4.732)(-2.732)}{-1.732} = 7.464$.`,
                T`(e) The break points lie at $-3 \pm \sqrt3$, symmetric about the zero, so the circle has radius $\sqrt3 = 1.732$. For $0.536 < K < 7.464$ the closed-loop poles are complex, on this circle; beyond 7.464, one goes to the zero and the other to $-\infty$.`],
            changes: 'The book’s worked example (which sketches the locus), as a problem; the gains at the break points and the circle’s radius added. Hints and worked steps added.',
            // the break points as the extremes of K(σ) on the real axis (searched), and the radius from a complex closed-loop root at an intermediate gain
            verify: () => { const K = brk([1, 3], [1, 2, 0]), ba = argmax(K, -1.99, -0.01), bi = argmax(s => -K(s), -20, -3.01), p = roots([1, 2 + 3, 9]).find(z => z.im > 0);
                return [ba, K(ba), bi, K(bi), cabs(ca(p, cx(3)))]; }}),
        X('5.1.4', {title: 'Root locus of a third-order loop', text: T`For $KGH(s) = \dfrac{K}{s(s + 1)(s + 2)}$, the characteristic polynomial is $s^3 + 3s^2 + 2s + K$. Find (a) the break-away point between 0 and $-1$, (b) the gain there, (c) the point where the asymptotes meet and (d) the angle of the asymptote in the upper half-plane.`,
            parts: [bnum('(a) Break-away point', -1 + 1 / Math.sqrt(3)), bnum('(b) $K$ there', 2 / (3 * Math.sqrt(3))), bnum('(c) Centroid $\\sigma_a$', -1), dans('(d) Asymptote angle', 60)],
            hints: [T`Break points satisfy $\dfrac{1}{\sigma} + \dfrac{1}{\sigma + 1} + \dfrac{1}{\sigma + 2} = 0$, i.e. $3\sigma^2 + 6\sigma + 2 = 0$.`, T`$\sigma_a = \dfrac{\sum p_i - \sum z_i}{n - m}$, and the angles are $\dfrac{(2k + 1)180°}{n - m}$.`],
            steps: [T`(a) $\sigma = \dfrac{-6 \pm \sqrt{36 - 24}}{6} = -1 \pm 0.577$: the break-away point is $-0.423$ (the other root, $-1.577$, lies on the locus for $K < 0$).`,
                T`(b) $K = -\sigma(\sigma + 1)(\sigma + 2) = (0.4226)(0.5774)(1.5774) = 0.385$.`,
                T`(c) $\sigma_a = (0 - 1 - 2)/3 = -1$. (d) The three asymptotes point at $\pm60°$ and $180°$: two branches bend toward the right half-plane, so a large enough gain destabilizes the loop (example 5.2.2).`],
            changes: 'The book’s worked example (which sketches the locus), as a problem; the break-away gain added. The book reduces the break-point equation correctly to 3σ² + 6σ + 2 = 0 but prints its roots as −0.38 and −2.62; the roots are −0.423 and −1.577, used here. Hints and worked steps added.',
            // break-away as the maximum of K(σ) between the poles; centroid from the average of the closed-loop roots at a large gain minus the real root; angle from a root at a very large gain
            verify: () => { const K = brk([1], [1, 3, 2, 0]), ba = argmax(K, -0.99, -0.01), big = roots([1, 3, 2, 1e6]).find(z => z.im > 0), centroid = roots([1, 3, 2, 1e6]).reduce((s, z) => s + z.re, 0) / 3;
                return [ba, K(ba), centroid, D(carg(cs(big, cx(-1))))]; }}),
        X('5.1.5', {level: 1, minutes: '5–15 min', title: 'Magnitude and angle conditions at a point', text: T`For $KGH(s) = \dfrac{K}{s(s + 1)(s + 2)}$, test the point $s_1 = j\sqrt2$. Find the angles of the vectors to $s_1$ from (a) the pole at $-1$ and (b) the pole at $-2$, and (c) the total angle of $GH(s_1)$. (d) Find the gain that puts a closed-loop pole at $s_1$.`,
            parts: [dans('(a) From $-1$', D(Math.atan(Math.SQRT2))), dans('(b) From $-2$', D(Math.atan(Math.SQRT1_2))), dans('(c) $\\angle GH(s_1)$', -180), bnum('(d) $K$', 6)],
            hints: [T`The vector from $-1$ to $s_1$ is $1 + j\sqrt2$; from $-2$ it is $2 + j\sqrt2$; from the origin it is $j\sqrt2$, at $90°$.`, T`$K = |s_1|\,|s_1 + 1|\,|s_1 + 2|$, the product of the distances from the poles.`],
            steps: [T`(a) $\tan^{-1}\sqrt2 = 54.74°$. (b) $\tan^{-1}(\sqrt2/2) = 35.26°$.`,
                T`(c) $-(90° + 54.74° + 35.26°) = -180°$: the angle condition holds, so $s_1$ is on the locus.`,
                T`(d) $K = \sqrt2 \cdot \sqrt3 \cdot \sqrt6 = \sqrt{36} = 6$, the gain at which the locus crosses the imaginary axis.`],
            changes: 'The book’s worked example (which states the conditions), as a problem with their values asked for. Hints and worked steps added.',
            // GH evaluated as a complex number at s₁; the gain from the closed-loop roots by bisection on the real part of the complex pair
            verify: () => { const s1 = cx(0, Math.SQRT2), g = tf([1], [1, 3, 2, 0], s1), Kc = bis(k => maxRe([1, 3, 2, k]), 1, 20);
                return [D(carg(ca(s1, cx(1)))), D(carg(ca(s1, cx(2)))), D(carg(g)) > 0 ? D(carg(g)) - 360 : D(carg(g)), Kc]; }}),
        X('5.2.2', {title: 'Range of stable gain', text: T`For $KGH(s) = \dfrac{K}{s(s + 1)(s + 2)}$ with unity feedback, $\Delta(s) = s^3 + 3s^2 + 2s + K$. Find (a) the largest $K$ for stability, (b) the frequency at which the loop oscillates at that gain and (c) the third closed-loop pole then. (d) If the loop runs at $K = 1$, what is its gain margin in dB?`,
            parts: [bnum('(a) Largest $K$', 6), bnum('(b) Frequency', Math.SQRT2, 'rad/s'), bnum('(c) Third pole', -3, 's⁻¹'), bnum('(d) Gain margin', 20 * Math.log10(6), 'dB')],
            printed: [6, Math.SQRT2, -3, null],
            hints: [T`Routh: for $s^3 + a_2s^2 + a_1s + a_0$, stability needs $a_2a_1 > a_0$.`, T`At the limit, $\Delta(s) = (s + 3)(s^2 + 2)$.`],
            steps: [T`(a) $3 \times 2 > K$: $0 < K < 6$.`, T`(b), (c) $s^3 + 3s^2 + 2s + 6 = (s + 3)(s^2 + 2)$: roots $\pm j\sqrt2$ and $-3$. The impulse response then oscillates at $\sqrt2 = 1.414$ rad/s without decaying.`,
                T`(d) The gain can rise by a factor of 6 before instability: $20\log_{10}6 = 15.6$ dB.`],
            changes: 'The book’s worked example, as a problem; the gain margin at K = 1 added. Hints and worked steps added.',
            // the limit by bisection on the rightmost root; the phase crossover of GH(jω) by bisection, and the gain margin from |GH| there
            verify: () => { const Kc = bis(k => maxRe([1, 3, 2, k]), 1, 20), r = roots([1, 3, 2, Kc]), wpc = bis(w => tfj([1], [1, 3, 2, 0], w).im, 0.5, 3);
                return [Kc, Math.max(...r.map(z => z.im)), Math.min(...r.map(z => z.re)), -20 * Math.log10(cabs(tfj([1], [1, 3, 2, 0], wpc)))]; }}),
        X('5.3.1', {level: 3, minutes: '20–30 min', title: 'Phase-lead design by the angle condition', text: T`For $G(s) = \dfrac{2}{s(s + 2)}$, a phase-lead controller should give $\zeta \approx 0.7$ and $t_s \le 2$ s, so the desired closed-loop pole is $s_1 = -2.5 + j2.5$. Find (a) $|G(s_1)|$ and (b) $\angle G(s_1)$, and (c) the phase lead the controller must supply at $s_1$. Taking $K(s) = K\,\dfrac{s + 2}{s + 5}$, find (d) the gain $K$ that places a pole at $s_1$ and (e) the closed loop's damping ratio.`,
            parts: [bnum('(a) $|G(s_1)|$', 2 / Math.sqrt(81.25)), dans('(b) $\\angle G(s_1)$', 180 - D(Math.atan(1.5))), dans('(c) Lead needed', D(Math.atan(1.5))), bnum('(d) $K$', 6.25), bnum('(e) $\\zeta$', Math.SQRT1_2)],
            printed: [0.222, 123.7, 56.3, 6.29, 0.7],
            hints: [T`$s_1(s_1 + 2) = (-2.5 + j2.5)(-0.5 + j2.5) = -5 - j7.5$.`, T`The controller zero cancels the plant pole at $-2$, leaving $KG(s)K(s) = \dfrac{2K}{s(s + 5)}$.`],
            steps: [T`(a), (b) $G(s_1) = \dfrac{2}{-5 - j7.5}$: magnitude $2/9.014 = 0.2219$, angle $-(-123.7°) = 123.7°$.`,
                T`(c) The loop needs $180°$ at $s_1$: $180° - 123.7° = 56.3°$ of lead.`,
                T`(d) $\dfrac{s_1 + 2}{s_1 + 5} = \dfrac{-0.5 + j2.5}{2.5 + j2.5} = 0.7211\angle56.3°$, exactly the lead needed. Then $K = \dfrac{1}{(0.2219)(0.7211)} = 6.25$. Check: $\Delta = s^2 + 5s + 2K = s^2 + 5s + 12.5$, whose roots are $-2.5 \pm j2.5$.`,
                T`(e) $\zeta = 2.5/\sqrt{12.5} = 0.707$, and $t_s \approx 4/2.5 = 1.6$ s meets the 2 s limit.`],
            changes: 'The book’s worked example, as a problem. The book quotes the controller’s phase at s₁ as 55° and reads K = 6.29 off its plot; the exact values are 56.3° and 6.25, used here. Hints and worked steps added.',
            // G(s₁) as a complex quotient; K by bisection until the closed-loop poles of the full (uncancelled) loop reach |s₁|; ζ from those poles
            verify: () => { const s1 = cx(-2.5, 2.5), g = tf([2], [1, 2, 0], s1), pole = K => roots(cl(psc([1, 2], 2), pmul([1, 2, 0], [1, 5]), K)[1]).find(z => z.im > 1e-6) || cx(-20), K = bis(k => cabs(pole(k)) - cabs(s1), 3.2, 20), p = pole(K);
                return [cabs(g), D(carg(g)), 180 - D(carg(g)), K, -p.re / cabs(p)]; }}),
        X('5.3.2', {level: 3, minutes: '20–30 min', title: 'PD design, then a lead approximation', text: T`For the same plant $G(s) = \dfrac{2}{s(s + 2)}$ and target pole $s_1 = -2.5 + j2.5$, design a PD controller $K(s) = K(s + z_c)$. Find (a) the zero $z_c$ whose angle at $s_1$ supplies the needed $56.3°$, (b) $|s_1 + z_c|$ and (c) the gain $K$. To limit noise, the PD controller is replaced by a lead controller $K(s) = K_c\,\dfrac{s + 4}{s + 55}$: find (d) the angle it supplies at $s_1$ and (e) the gain $K_c$ that places a pole at $s_1$.`,
            parts: [bnum('(a) $z_c$', 25 / 6), bnum('(b) $|s_1 + z_c|$', Math.hypot(5 / 3, 2.5)), bnum('(c) $K$', 1.5), dans('(d) Lead angle', D(Math.atan2(2.5, 1.5) - Math.atan2(2.5, 52.5))), bnum('(e) $K_c$', Math.hypot(52.5, 2.5) / Math.hypot(1.5, 2.5) / (2 / Math.sqrt(81.25)))],
            printed: [4.17, 3, 1.5, null, 81.25],
            hints: [T`The zero's vector to $s_1$ is $(z_c - 2.5) + j2.5$; its angle must be $56.3°$, i.e. $\tan56.3° = 1.5$.`, T`Magnitude condition: $K\,|s_1 + z_c|\,|G(s_1)| = 1$, with $|G(s_1)| = 0.2219$ from example 5.3.1.`],
            steps: [T`(a) $\dfrac{2.5}{z_c - 2.5} = 1.5$, so $z_c = 2.5 + 1.667 = 4.167$.`,
                T`(b) $|1.667 + j2.5| = 3.005$. (c) $K = \dfrac{1}{(3.005)(0.2219)} = 1.50$. Check: $\Delta = s^2 + 2s + 3(s + 4.167) = s^2 + 5s + 12.5$.`,
                T`(d) $\angle(s_1 + 4) - \angle(s_1 + 55) = \tan^{-1}\dfrac{2.5}{1.5} - \tan^{-1}\dfrac{2.5}{52.5} = 59.04° - 2.73° = 56.31°$: the far pole costs little phase.`,
                T`(e) $K_c = \dfrac{|s_1 + 55|}{|s_1 + 4|\,|G(s_1)|} = \dfrac{52.56}{(2.916)(0.2219)} = 81.25$. The two designs give almost identical step responses.`],
            changes: 'The book’s worked example, as a problem; the lead controller’s angle asked for. Hints and worked steps added.',
            // z_c by bisection on the angle of (s₁ + z) − 56.3°; each gain by bisection until the closed loop has a root at |s₁|
            verify: () => { const s1 = cx(-2.5, 2.5), need = 180 - D(carg(tf([2], [1, 2, 0], s1))), zc = bis(z => D(carg(ca(s1, cx(z)))) - need, 2.6, 10);
                const gainFor = (num, den, lo, hi) => bis(k => { const p = roots(cl(num, den, k)[1]).filter(z => z.im > 1e-6).sort((a, b) => cabs(cs(a, s1)) - cabs(cs(b, s1)))[0] || cx(-30); return p.re + 2.5; }, lo, hi);
                return [zc, cabs(ca(s1, cx(zc))), gainFor(psc([1, zc], 2), [1, 2, 0], 0.2, 6), D(carg(tf([1, 4], [1, 55], s1))), gainFor([2, 8], pmul([1, 2, 0], [1, 55]), 10, 300)]; }}),
        X('5.3.5', {level: 3, minutes: '20–30 min', title: 'Rate feedback designed by two root loci', figs: ['f5.3.7'], text: T`For $G(s) = \dfrac{10}{s(s + 2)(s + 5)}$, a rate-feedback loop $k_fs$ (figure) is closed first, then an outer loop with gain $K$. With $k_f = 2$, the closed minor loop is $G_{ml}(s) = \dfrac{10}{s\left[(s + 2)(s + 5) + 10k_f\right]}$. Find (a) the damping ratio of the minor loop's complex poles. With $K = 5.4$ in the outer loop, find (b) the real closed-loop pole, (c) the damping ratio of the complex pair and (d) the coefficient of the real pole's exponential term in the unit-step response.`,
            parts: [bnum('(a) Minor-loop $\\zeta$', 3.5 / Math.sqrt(30)), bnum('(b) Real pole', -3, 's⁻¹'), bnum('(c) $\\zeta$', 2 / Math.sqrt(18)), bnum('(d) Coefficient', -1.2)],
            printed: [0.64, -3, 0.47, null],
            hints: [T`$(s + 2)(s + 5) + 20 = s^2 + 7s + 30$. The outer loop gives $\Delta = s(s^2 + 7s + 30) + 10K = s^3 + 7s^2 + 30s + 54$.`, T`Try $s = -3$ in $\Delta$. The coefficient is the residue of $\dfrac{54}{s\,\Delta(s)}$ at that pole.`],
            steps: [T`(a) $s^2 + 7s + 30$: $\omega_n = \sqrt{30} = 5.477$, $\zeta = 3.5/5.477 = 0.639$, poles $-3.5 \pm j4.21$.`,
                T`(b) $\Delta(-3) = -27 + 63 - 90 + 54 = 0$, so $\Delta = (s + 3)(s^2 + 4s + 18)$: a real pole at $-3$.`,
                T`(c) $s^2 + 4s + 18$: $\zeta = 2/\sqrt{18} = 0.471$, poles $-2 \pm j3.74$.`,
                T`(d) $\dfrac{54}{s(s^2 + 4s + 18)}$ at $s = -3$: $\dfrac{54}{(-3)(9 - 12 + 18)} = -1.2$. This large negative term slows the rise, so despite $\zeta = 0.47$ (which alone would give 19 % overshoot) the step response overshoots only about 4 % and settles in about 1.5 s.`],
            changes: 'The book’s worked example, as a problem; the residue of the real pole added. The book writes the minor loop as (s + 2)(s + 5) + k_f, which should read + 10k_f (its own result, s² + 7s + 30, uses 10k_f). Hints and worked steps added.',
            // both loops closed from the block diagram (inner rate loop, then unity outer loop); poles numerically; the coefficient by fitting the simulated step response's real-pole term
            verify: () => { const inner = padd(pmul([1, 0], [1, 2], [1, 5]), psc([10, 0], 2)), mr = roots(charpoly([[0, 1], [-30, -7]])).find(z => z.im > 0), [n, d] = cl([10], inner, 5.4), r = roots(d);
                const real = r.find(z => Math.abs(z.im) < 1e-6).re, cp = r.find(z => z.im > 1e-6), pts = tfsim(n, d, one, 4, 1e-4), ts = [0.4, 0.8, 1.2, 1.6];
                const fit = NUM.solve(ts.map(t => [Math.exp(real * t), Math.exp(cp.re * t) * Math.cos(cp.im * t), Math.exp(cp.re * t) * Math.sin(cp.im * t), 1]), ts.map(t => at(pts, t)));
                return [-mr.re / cabs(mr), real, -cp.re / cabs(cp), fit[0]]; }}),
        X('5.4.1', {level: 3, minutes: '20–30 min', title: 'A phase-lag controller for ramp error', text: T`For $G(s) = \dfrac{10}{s(s + 2)(s + 5)}$, the specifications are $\zeta \ge 0.6$ and a ramp error of at most 0.1. A static gain $K = 0.7$ gives $\Delta = s^3 + 7s^2 + 10s + 7$. Find (a) the real part of its dominant complex poles, (b) their damping ratio and (c) the velocity error constant $K_v$. Adding a lag controller $\dfrac{s + 0.02}{s + 0.0012}$, find (d) the new $K_v$, (e) the ramp error and (f) the angle the lag controller adds at the dominant pole.`,
            parts: [bnum('(a) Real part', -0.80791, 's⁻¹'), bnum('(b) $\\zeta$', 0.70856), bnum('(c) $K_v$', 0.7, 's⁻¹'), bnum('(d) New $K_v$', 0.7 * 0.02 / 0.0012, 's⁻¹'), bnum('(e) Ramp error', 0.0012 / (0.7 * 0.02)), dans('(f) Lag angle', -0.67548)],
            printed: [-0.8, 0.7, 0.7, 11.67, null, null],
            hints: [T`Dividing $\Delta$ by its real root ($\approx -5.38$) leaves the quadratic $s^2 + 1.62s + 1.30$.`, T`$K_v = \lim_{s \to 0} sK(s)G(s)$; the lag controller multiplies it by $0.02/0.0012$.`],
            steps: [T`(a), (b) $\Delta = (s + 5.384)(s^2 + 1.616s + 1.300)$: dominant poles $-0.808 \pm j0.805$, $\omega_n = 1.140$, $\zeta = 0.808/1.140 = 0.709$.`,
                T`(c) $K_v = 0.7 \times 10/(2 \times 5) = 0.7\ \text{s}^{-1}$, a ramp error of 1.43: far too large.`,
                T`(d) $K_v = 0.7 \times \dfrac{0.02}{0.0012} = 11.67\ \text{s}^{-1}$. (e) Ramp error $1/11.67 = 0.0857 \le 0.1$.`,
                T`(f) $\angle(s_1 + 0.02) - \angle(s_1 + 0.0012) = 134.39° - 135.06° = -0.68°$: so small that the dominant poles barely move. A slow closed-loop pole appears near $-0.0202$, almost cancelled by the zero at $-0.02$.`],
            changes: 'The book’s worked example, as a problem; the ramp error and the dominant poles asked for. The book quotes the lag controller’s angle at the dominant pole as −0.3°; it is −0.68°, used here. Hints and worked steps added.',
            // dominant poles from the companion matrix's characteristic roots; K_v from the simulated ramp error of the closed loop with and without lag; the angle as a complex quotient
            verify: () => { const p = roots(charpoly([[0, 1, 0], [0, 0, 1], [-7, -10, -7]])).find(z => z.im > 0), err = (num, den, T, dt) => { const [n, d] = cl(num, den, 0.7), pts = tfsim(n, d, t => t, T, dt); return T - at(pts, T); };
                const e0 = err([10], [1, 7, 10, 0], 40, 5e-3), e1 = err(psc([1, 0.02], 10), pmul([1, 7, 10, 0], [1, 0.0012]), 1500, 1e-2);
                return [p.re, -p.re / cabs(p), 1 / e0, 1 / e1, e1, D(carg(tf([1, 0.02], [1, 0.0012], p)))]; }}),
        X('5.6.1', {level: 1, minutes: '5–15 min', title: 'An op-amp lead controller', figs: ['f5.6.1'], text: T`The lead controller $K(s) = \dfrac{5(s + 1)}{s + 10} = \dfrac{0.5(s + 1)}{0.1s + 1}$ is built with an inverting op-amp (figure), where $Z_i$ is $R_i$ in parallel with $C_i$ and $Z_f$ is $R_f$ in parallel with $C_f$, so the stage gives $-\dfrac{R_f}{R_i}\,\dfrac{R_iC_is + 1}{R_fC_fs + 1}$ (a second inverting stage removes the sign). With $R_i = 100$ kΩ, find (a) $R_f$, (b) $C_i$ and (c) $C_f$. (d) What is the controller's high-frequency gain?`,
            parts: [bnum('(a) $R_f$', 50, 'kΩ'), bnum('(b) $C_i$', 10, 'µF'), bnum('(c) $C_f$', 2, 'µF'), bnum('(d) High-frequency gain', 5)],
            printed: [50, 10, 2, null],
            hints: [T`Match: $R_iC_i = 1$ s, $R_fC_f = 0.1$ s and $R_f/R_i = 0.5$.`],
            steps: [T`(a) $R_f = 0.5 \times 100 = 50$ kΩ. (b) $C_i = 1/(100\times10^3) = 10$ µF. (c) $C_f = 0.1/(50\times10^3) = 2$ µF.`,
                T`(d) As $s \to \infty$ the capacitors dominate: $\dfrac{R_f}{R_i}\,\dfrac{R_iC_i}{R_fC_f} = \dfrac{C_i}{C_f} = 5$, matching $K(s) \to 5$.`],
            changes: 'The book’s worked example, as a problem; the high-frequency gain added. Hints and worked steps added.',
            // each component by bisection so that the circuit's complex impedance ratio Z_f/Z_i matches K(jω): at DC (R_f), at the zero's and pole's frequencies (C_i, C_f); the gain at a very high frequency
            verify: () => { const Zp = (R, C, w) => cd(cx(R), cx(1, w * R * C)), H = (Rf, Ci, Cf, w) => cd(Zp(Rf, Cf, w), Zp(1e5, Ci, w));
                const Rf = bis(r => cabs(H(r, 0, 0, 0)) - 0.5, 1e3, 1e6), Ci = bis(c => cabs(cd(cx(1), Zp(1e5, c, 1))) * 1e5 - Math.SQRT2, 1e-7, 1e-4), Cf = bis(c => cabs(Zp(Rf, c, 10)) / Rf - Math.SQRT1_2, 1e-8, 1e-4);
                return [Rf / 1e3, Ci * 1e6, Cf * 1e6, cabs(H(Rf, Ci, Cf, 1e7))]; }})
    ]);
    const G6 = [2], D6 = [1, 3, 2, 0]; // the book's running example, G(s) = 2/[s(s + 1)(s + 2)]
    const g6 = w => tfj(G6, D6, w), ph6 = w => -90 - D(Math.atan(w)) - D(Math.atan(w / 2)); // its frequency response, and its phase written out
    const t40 = Math.tan(R(40)), w631 = (-1.5 + Math.sqrt(2.25 + 2 * t40 * t40)) / t40; // 6.3.1: where the phase is −130°
    const x621 = (1 + Math.sqrt(3)) / 2; // 6.2.1: ω² where the return difference is smallest
    const wg633 = 2 / Math.tan(R(50)), a633 = (1 + Math.sin(R(60))) / (1 - Math.sin(R(60))); // 6.3.3: target crossover and lead ratio
    /* Crossovers of a loop frequency response L(ω): gain (|L| = 1) and phase (∠L = −180°), searched on [lo, hi]. */
    const wgc = (L, lo, hi) => bis(w => cabs(L(w)) - 1, lo, hi);
    const unwrap = a => (a > 0 ? a - 360 : a); // these loops' phase lies between −90° and −270°
    chapter('iqbal', {no: 6, title: 'Compensator Design with Frequency Response Methods', url: chUrl(6), topic: 'control', level: 2, minutes: '10–20 min', from: FROM,
        prereq: 'Bode magnitude and phase of factored transfer functions, and gain and phase margins.',
        idea: 'The frequency response shows stability margins directly: the gain margin is how far |L| is below 1 where the phase is −180°, the phase margin how far the phase is above −180° where |L| = 1. Gain compensation moves the crossover to where the phase is right; a lead compensator adds phase at the crossover, with its maximum sin⁻¹[(α − 1)/(α + 1)] at the geometric mean of its corners.'}, [
        X('6.1.4', {title: 'Bode and Nyquist plots of a third-order loop', text: T`For $G(s) = \dfrac{2}{s(s + 1)(s + 2)}$, find (a) $|G(j1)|$ and (b) $\angle G(j1)$. On the polar plot, find (c) the frequency where the plot crosses the negative real axis and (d) the magnitude there. (e) Up to what gain $K$ is the closed loop with $KG(s)$ stable?`,
            parts: [bnum('(a) $|G(j1)|$', 2 / Math.sqrt(10)), dans('(b) $\\angle G(j1)$', ph6(1)), bnum('(c) Phase crossover', Math.SQRT2, 'rad/s'), bnum('(d) Magnitude there', 1 / 3), bnum('(e) Largest $K$', 3)],
            printed: [0.632, null, null, 0.33, 3],
            hints: [T`$G(j\omega) = \dfrac{2}{\omega\sqrt{1 + \omega^2}\sqrt{4 + \omega^2}}\ \angle\left(-90° - \tan^{-1}\omega - \tan^{-1}\dfrac{\omega}{2}\right)$.`, T`The crossing is where $\tan^{-1}\omega + \tan^{-1}(\omega/2) = 90°$, i.e. $\omega \cdot \omega/2 = 1$.`],
            steps: [T`(a) $|G(j1)| = \dfrac{2}{1 \cdot \sqrt2 \cdot \sqrt5} = 0.632$ ($-4$ dB). (b) $\angle G(j1) = -90° - 45° - 26.57° = -161.6°$.`,
                T`(c) The two angles add to $90°$ when $\omega^2/2 = 1$: $\omega = \sqrt2 = 1.414$ rad/s.`,
                T`(d) $|G(j\sqrt2)| = \dfrac{2}{\sqrt2\sqrt3\sqrt6} = \dfrac{2}{6} = 0.333$: the plot crosses at $-1/3$.`,
                T`(e) Scaling by $K$ moves the crossing to $-K/3$; it reaches the critical point $-1$ at $K = 3$, so the loop is stable for $K < 3$. For $K = 4$ the Nyquist plot encircles $-1$ twice, clockwise: two unstable closed-loop poles.`],
            changes: 'The book’s worked example, as a problem. The book writes the phase with tan⁻¹2ω (it should be tan⁻¹(ω/2)), prints ∠G(j1) as −108° (it is −161.6°) and places the real-axis crossing at ω = 3.32 rad/s (it is at √2 rad/s); its crossing value, 1/3, and its gain limit, 3, are right. Hints and worked steps added.',
            // G(jω) as a complex quotient; the phase crossover by bisection on its imaginary part; the gain limit by bisection on the closed loop's rightmost root
            verify: () => { const wpc = bis(w => g6(w).im, 0.5, 3); return [cabs(g6(1)), unwrap(D(carg(g6(1)))), wpc, cabs(g6(wpc)), bis(k => maxRe(padd(D6, psc(G6, k))), 1, 10)]; }}),
        X('6.2.1', {title: 'Phase margin and return difference', text: T`For the loop $KG(s) = \dfrac{1}{s(s + 1)}$, find (a) the gain crossover frequency and (b) the phase margin. (c) Find the smallest distance from the Nyquist plot to the critical point, $\min_\omega|1 + KG(j\omega)|$, and (d) the frequency where it occurs.`,
            parts: [bnum('(a) $\\omega_{gc}$', Math.sqrt((Math.sqrt(5) - 1) / 2), 'rad/s'), dans('(b) Phase margin', 90 - D(Math.atan(Math.sqrt((Math.sqrt(5) - 1) / 2)))), bnum('(c) Smallest $|1 + KG|$', Math.sqrt(1 - (2 * x621 - 1) / (x621 * x621 + x621))), bnum('(d) Frequency', Math.sqrt(x621), 'rad/s')],
            printed: [null, 51.8, null, null],
            hints: [T`Gain crossover: $\omega\sqrt{1 + \omega^2} = 1$, a quadratic in $\omega^2$.`, T`With $x = \omega^2$: $|1 + KG|^2 = \dfrac{(1 - x)^2 + x}{x^2 + x} = 1 - \dfrac{2x - 1}{x^2 + x}$. Maximize the fraction.`],
            steps: [T`(a) $x^2 + x - 1 = 0$: $x = 0.618$, $\omega_{gc} = 0.786$ rad/s.`,
                T`(b) $\angle KG = -90° - \tan^{-1}0.786 = -128.2°$, so the phase margin is $51.8°$. The gain margin is infinite: the phase never reaches $-180°$.`,
                T`(c), (d) $\dfrac{d}{dx}\dfrac{2x - 1}{x^2 + x} = 0$ gives $-2x^2 + 2x + 1 = 0$, $x = \dfrac{1 + \sqrt3}{2} = 1.366$, so $\omega = 1.169$ rad/s. There the fraction is $\dfrac{1.732}{3.232} = 0.536$, and $|1 + KG| = \sqrt{0.464} = 0.681$.`,
                T`The book reads the minimum return difference as 1 off its plot; the plot's closest approach to $-1$ is $0.681$, a modest robustness margin despite the comfortable phase margin.`],
            changes: 'The first of the book’s two examples numbered 6.2.1, as a problem; the crossover frequency added. The book gives the minimum return difference as 1; it is 0.681, used here. Hints and worked steps added.',
            // the crossover by bisection on |KG(jω)|; the return difference minimized by search on the complex frequency response
            verify: () => { const L = w => tfj([1], [1, 1, 0], w), w0 = wgc(L, 0.1, 3), rd = w => -cabs(ca(cx(1), L(w))), wm = argmax(rd, 0.2, 10);
                return [w0, 180 + D(carg(L(w0))), -rd(wm), wm]; }}),
        X('6.3.1', {level: 3, minutes: '20–30 min', title: 'Gain compensation for a phase margin', text: T`For $G(s) = \dfrac{2}{s(s + 1)(s + 2)}$ with $K = 1$, find (a) the gain crossover frequency, (b) the phase margin and (c) the gain margin in dB. The specification is a $50°$ phase margin. Find (d) the frequency where $\angle G(j\omega) = -130°$, which must become the new crossover, and (e) the gain $K$ that puts it there.`,
            parts: [bnum('(a) $\\omega_{gc}$', 0.749368, 'rad/s'), dans('(b) Phase margin', 32.6131), bnum('(c) Gain margin', 20 * Math.log10(3), 'dB'), bnum('(d) New $\\omega_{gc}$', w631, 'rad/s'), bnum('(e) $K$', w631 * Math.sqrt(1 + w631 * w631) * Math.sqrt(4 + w631 * w631) / 2)],
            printed: [0.749, 32.6, 9.54, 0.49, 0.56],
            hints: [T`Gain crossover: $\omega\sqrt{1 + \omega^2}\sqrt{4 + \omega^2} = 2$. The phase crossover is at $\sqrt2$ rad/s, where $|G| = 1/3$ (example 6.1.4).`, T`$\angle G = -130°$ needs $\tan^{-1}\omega + \tan^{-1}(\omega/2) = 40°$; take the tangent of both sides.`],
            steps: [T`(a) Solving $\omega^2(1 + \omega^2)(4 + \omega^2) = 4$ numerically: $\omega_{gc} = 0.749$ rad/s. (b) $\angle G = -90° - 36.8° - 20.5° = -147.4°$: phase margin $32.6°$.`,
                T`(c) $|G(j\sqrt2)| = 1/3$, so the gain margin is $3$, or $9.54$ dB.`,
                T`(d) $\dfrac{1.5\omega}{1 - \omega^2/2} = \tan40° = 0.839$ gives $0.4195\omega^2 + 1.5\omega - 0.839 = 0$, so $\omega = 0.492$ rad/s.`,
                T`(e) $|G(j0.492)| = \dfrac{2}{(0.492)(1.114)(2.060)} = 1.772$ ($+4.97$ dB), so $K = 1/1.772 = 0.564$: lowering the gain by 5 dB moves the crossover down to where the phase margin is $50°$. The loop becomes $\dfrac{1.13}{s(s + 1)(s + 2)}$.`],
            changes: 'The book’s worked example, as a problem. Hints and worked steps added.',
            // crossovers by bisection on the complex frequency response; the −130° frequency by bisection on the phase; K from the magnitude there; the new margin confirmed by search on KG
            verify: () => { const w0 = wgc(g6, 0.1, 1.4), wpc = bis(w => g6(w).im, 0.5, 3), w1 = bis(w => unwrap(D(carg(g6(w)))) + 130, 0.1, 1.4), K = 1 / cabs(g6(w1));
                return [w0, 180 + unwrap(D(carg(g6(w0)))), -20 * Math.log10(cabs(g6(wpc))), wgc(w => cm(cx(K), g6(w)), 0.1, 1.4), K]; }}),
        X('6.3.3', {level: 4, minutes: '30–45 min', title: 'Phase-lead compensator from the frequency response', text: T`For $G(s) = \dfrac{2}{s(s + 1)(s + 2)}$, design a lead compensator $K(s) = K\,\dfrac{s + \omega_z}{s + \omega_p}$ for a $50°$ phase margin and a settling time $t_s = 4$ s. Using $\tan\phi_m = \dfrac{8}{t_s\omega_{gc}}$, find (a) the target crossover $\omega_{gc}$ and (b) $\angle G(j\omega_{gc})$. Taking a maximum lead of $\theta = 60°$ (the $59°$ needed, rounded up), find (c) $\alpha = \omega_p/\omega_z = \dfrac{1 + \sin\theta}{1 - \sin\theta}$, (d) $\omega_z$ and (e) $\omega_p$, placed so the maximum lead falls at $\omega_{gc}$, and (f) the gain $K$. (g) What phase margin does the design achieve?`,
            parts: [bnum('(a) $\\omega_{gc}$', wg633, 'rad/s'), dans('(b) $\\angle G(j\\omega_{gc})$', ph6(wg633)), bnum('(c) $\\alpha$', a633), bnum('(d) $\\omega_z$', wg633 / Math.sqrt(a633), 'rad/s'), bnum('(e) $\\omega_p$', wg633 * Math.sqrt(a633), 'rad/s'),
                bnum('(f) $K$', Math.sqrt(a633) / cabs(g6(wg633))), dans('(g) Phase margin', 180 + ph6(wg633) + 60)],
            printed: [1.68, -189, 13.93, 0.45, 6.27, 16, null],
            hints: [T`$\omega_{gc} = \dfrac{8}{4\tan50°}$. The lead needed is $50° - (180° + \angle G(j\omega_{gc}))$.`, T`The maximum lead occurs at $\sqrt{\omega_z\omega_p}$, so $\omega_z = \omega_{gc}/\sqrt\alpha$ and $\omega_p = \omega_{gc}\sqrt\alpha$; there $\left|\dfrac{j\omega + \omega_z}{j\omega + \omega_p}\right| = 1/\sqrt\alpha$, so $K = \sqrt\alpha/|G(j\omega_{gc})|$.`],
            steps: [T`(a) $\omega_{gc} = 2/\tan50° = 1.678$ rad/s.`,
                T`(b) $|G(j1.678)| = \dfrac{2}{(1.678)(1.953)(2.611)} = 0.234$, $\angle G = -90° - 59.2° - 40.0° = -189.2°$: the uncompensated phase is already past $-180°$, so the lead must supply $50° + 9.2° = 59.2°$.`,
                T`(c) $\sin60° = 0.866$: $\alpha = 1.866/0.134 = 13.93$, and $\sqrt\alpha = 3.732$.`,
                T`(d) $\omega_z = 1.678/3.732 = 0.450$ rad/s. (e) $\omega_p = 1.678 \times 3.732 = 6.263$ rad/s.`,
                T`(f) $K = 3.732/0.2337 = 15.97 \approx 16$: $K(s) = 16\,\dfrac{s + 0.45}{s + 6.27}$.`,
                T`(g) At $\omega_{gc}$ the loop phase is $-189.2° + 60° = -129.2°$: a phase margin of $50.8°$ (the book's plot reads $50.4°$).`],
            changes: 'The book’s worked example, as a problem. Hints and worked steps added.',
            // G(jω) as a complex quotient; ω_z and ω_p by bisection so that the compensator's phase peaks at θ at ω_gc; K by bisection on |KG| = 1 there; the margin from the compensated loop's crossover, found by search
            verify: () => { const w = 2 / Math.tan(R(50)), lead = (z, p, x) => D(carg(cd(cx(z, x), cx(p, x)))), ratio = bis(a => D(Math.asin((a - 1) / (a + 1))) - 60, 1.5, 100), wz = w / Math.sqrt(ratio), wp = w * Math.sqrt(ratio);
                const Kc = bis(k => k * cabs(cd(cx(wz, w), cx(wp, w))) * cabs(g6(w)) - 1, 1, 100), L = x => cm(cx(Kc), cm(cd(cx(wz, x), cx(wp, x)), g6(x))), w2 = wgc(L, 0.5, 5);
                return [w, unwrap(D(carg(g6(w)))), (1 + Math.sin(R(lead(wz, wp, w)))) / (1 - Math.sin(R(lead(wz, wp, w)))), wz, wp, Kc, 180 + unwrap(D(carg(L(w2))))]; }})
    ]);
    /* A plant G(s) = num/den held by a zero-order hold and sampled every T: its pulse response g(k) = s(k) − s(k − 1),
       from the continuous unit-step response s(t) integrated finely. */
    const zohPulse = (num, den, T, N) => { const pts = tfsim(num, den, one, N * T, T / 400), s = k => (k < 0 ? 0 : at(pts, k * T)); return Array.from({length: N}, (_, k) => s(k) - s(k - 1)); };
    /* A second-order pulse transfer function (b1 z + b0)/(z² + a1 z + a0) fitted to its pulse response g(1…4). */
    const fit2z = g => { const [a1, a0] = NUM.solve([[g[2], g[1]], [g[3], g[2]]], [-g[3], -g[4]]); return {b1: g[1], b0: g[2] + a1 * g[1], a1, a0}; };
    const step = k => (k >= 0 ? 1 : 0), delta = k => (k === 0 ? 1 : 0);
    const e1 = Math.exp(-1), e02 = Math.exp(-0.2);
    chapter('iqbal', {no: 7, title: 'Design of Sampled-Data Systems', url: chUrl(7), topic: 'control', level: 2, minutes: '10–20 min', from: FROM,
        prereq: 'z-transforms, partial fractions in z, difference equations, and the zero-order hold.',
        idea: 'A sampled loop is analysed in z: G(z) = (1 − z⁻¹)𝒵{G(s)/s} for a plant behind a hold, s-plane poles map to z = e^{sT}, and stability needs every pole inside the unit circle. The hold’s half-sample delay costs about ω_gc T/2 of phase margin, so sampling lowers the stable gain and raises the overshoot.'}, [
        X('7.1.4', {title: 'Recovering a sequence from its z-transform', text: T`The output of a feedback control system is $y(z) = \dfrac{0.2z(z + 0.9)}{(z - 1)(z - 0.6)(z - 0.9)}$. Expanding $y(z)/z$ in partial fractions gives $y(k) = A + B(0.9)^k + C(0.6)^k$. Find (a) $A$, (b) $B$ and (c) $C$, then (d) $y(3)$.`,
            parts: [bnum('(a) $A$', 9.5), bnum('(b) $B$', -12), bnum('(c) $C$', 2.5), bnum('(d) $y(3)$', 9.5 - 12 * 0.729 + 2.5 * 0.216)],
            hints: [T`$\dfrac{y(z)}{z} = \dfrac{0.2(z + 0.9)}{(z - 1)(z - 0.6)(z - 0.9)}$: use the cover-up rule at each pole.`, T`Check with long division: $y(z) = 0.2z^{-1} + 0.68z^{-2} + \dots$`],
            steps: [T`(a) At $z = 1$: $\dfrac{0.2(1.9)}{(0.4)(0.1)} = 9.5$, the final value.`, T`(b) At $z = 0.9$: $\dfrac{0.2(1.8)}{(-0.1)(0.3)} = -12$. (c) At $z = 0.6$: $\dfrac{0.2(1.5)}{(-0.4)(-0.3)} = 2.5$.`,
                T`So $y(k) = 9.5 - 12(0.9)^k + 2.5(0.6)^k$. Check: $y(0) = 0$ and $y(1) = 9.5 - 10.8 + 1.5 = 0.2$, the first term of the long division.`,
                T`(d) $y(3) = 9.5 - 12(0.729) + 2.5(0.216) = 1.292$.`],
            changes: 'The book’s worked example, as a problem. The book’s printed expansion (4.75, −6, 1.25) and sequence (0.1, 0.34, 0.65, …) belong to a numerator of 0.1z(z + 0.9), half the one it states; the stated 0.2z(z + 0.9) is used here. Hints and worked steps added.',
            // the sequence by running y(z) as a difference equation on a unit pulse (long division in effect); A, B, C fitted to three of its samples
            verify: () => { const y = dsim([0.2, 0.18, 0], pmul([1, -1], [1, -0.6], [1, -0.9]), delta, 20), ks = [2, 6, 12], [A, B, Cc] = NUM.solve(ks.map(k => [1, 0.9 ** k, 0.6 ** k]), ks.map(k => y[k])); return [A, B, Cc, y[3]]; }}),
        X('7.2.2', {title: 'Pulse transfer function with a zero-order hold', text: T`A plant $G(s) = \dfrac{1}{s(s + 1)}$ is driven through a zero-order hold and sampled every $T = 0.2$ s. Its pulse transfer function, $G(z) = (1 - z^{-1})\,\mathcal{Z}\left\{\dfrac{G(s)}{s}\right\}$, has the form $\dfrac{b_1(z - z_0)}{(z - 1)(z - p)}$. Find (a) $p$, (b) $b_1$ and (c) the zero $z_0$. (d) Find the velocity error constant $K_v = \lim_{z \to 1}\dfrac{z - 1}{T}G(z)$.`,
            parts: [bnum('(a) $p$', e02), bnum('(b) $b_1$', 0.2 - (1 - e02)), bnum('(c) $z_0$', -((1 - e02) - 0.2 * e02) / (0.2 - (1 - e02))), bnum('(d) $K_v$', 1, 's⁻¹')],
            printed: [0.819, 0.0187, -0.936, null],
            hints: [T`$\dfrac{G(s)}{s} = \dfrac{1}{s^2} - \dfrac{1}{s} + \dfrac{1}{s + 1}$, whose z-transforms are $\dfrac{Tz}{(z - 1)^2}$, $\dfrac{z}{z - 1}$ and $\dfrac{z}{z - e^{-T}}$.`, T`The result is $G(z) = \dfrac{T(z - e^{-T}) - (z - 1)(1 - e^{-T})}{(z - 1)(z - e^{-T})}$.`],
            steps: [T`(a) The pole $s = -1$ maps to $p = e^{-T} = e^{-0.2} = 0.8187$.`,
                T`(b) Numerator: $0.2(z - 0.8187) - 0.1813(z - 1) = 0.01873z + 0.01752$, so $b_1 = 0.01873$.`,
                T`(c) $z_0 = -0.01752/0.01873 = -0.9355$: sampling adds a zero near $z = -1$.`,
                T`(d) $K_v = \dfrac{1}{0.2}\cdot\dfrac{0.01873 + 0.01752}{1 - 0.8187} = 5 \times 0.2 = 1.0\ \text{s}^{-1}$, the same as the analog plant's $\lim sG(s) = 1$.`],
            changes: 'The book’s worked example, as a problem; the velocity error constant added. Hints and worked steps added.',
            // the continuous step response integrated and sampled; the pulse response fitted by a second-order recursion; pole and zero as roots; K_v from the late slope of the sampled ramp-like step response
            verify: () => { const g = zohPulse([1], [1, 1, 0], 0.2, 8), f = fit2z(g), ps = roots([1, f.a1, f.a0]).map(z => z.re).sort((a, b) => a - b), y = zohPulse([1], [1, 1, 0], 0.2, 120);
                return [ps[0], f.b1, -f.b0 / f.b1, y[119] / 0.2]; }}),
        X('7.3.3', {level: 3, minutes: '15–25 min', title: 'Sampling limits the stable gain', text: T`With $T = 0.2$ s, the plant of example 7.2.2 has $G(z) = \dfrac{0.0187z + 0.0175}{(z - 1)(z - 0.819)}$, and a gain $K$ in a unity-feedback loop gives $\Delta(z) = z^2 + (0.0187K - 1.819)z + 0.0175K + 0.819$. Find (a) the largest $K$ for stability. At that gain the roots lie on the unit circle at $e^{\pm j\theta}$: find (b) $\theta$ and (c) the frequency $\theta/T$ at which the loop oscillates.`,
            parts: [bnum('(a) Largest $K$', 0.181 / 0.0175), bnum('(b) $\\theta$', Math.acos((1.819 - 0.0187 * 0.181 / 0.0175) / 2), 'rad'), bnum('(c) Frequency', Math.acos((1.819 - 0.0187 * 0.181 / 0.0175) / 2) / 0.2, 'rad/s')],
            printed: [10.34, null, null],
            hints: [T`For $z^2 + a_1z + a_0$, the roots are inside the unit circle when $|a_0| < 1$, $\Delta(1) > 0$ and $\Delta(-1) > 0$ (Jury's test).`, T`On the unit circle, the complex roots have product $a_0 = 1$ and sum $2\cos\theta = -a_1$.`],
            steps: [T`$\Delta(1) = 0.0362K > 0$ and $\Delta(-1) = 3.638 - 0.0012K > 0$ (true below $K = 3031$). The binding condition is $0.0175K + 0.819 < 1$: (a) $K < 10.34$.`,
                T`(b) At $K = 10.34$: $a_1 = 0.1934 - 1.819 = -1.6256$, so $\cos\theta = 0.8128$ and $\theta = 0.622$ rad.`,
                T`(c) $\theta/T = 0.622/0.2 = 3.11$ rad/s. The analog loop $K/[s(s + 1)]$ is stable for every $K > 0$; the hold's delay is what destabilizes the sampled loop. (The book reaches the same limit through the bilinear transform to the $w$-plane.)`],
            changes: 'The book’s worked example, as a problem; the oscillation at the limit added. The book prints the plant’s pole as (z − 0.181); it is (z − 0.819), as its own characteristic polynomial shows. Hints and worked steps added.',
            // the limit by bisection on the largest root magnitude; the angle from the roots there
            verify: () => { const dz = K => [1, 0.0187 * K - 1.819, 0.0175 * K + 0.819], Km = bis(K => Math.max(...roots(dz(K)).map(cabs)) - 1, 1, 30), th = Math.abs(carg(roots(dz(Km))[0])); return [Km, th, th / 0.2]; }}),
        X('7.4.2', {level: 3, minutes: '20–30 min', title: 'Step response of a sampled loop', text: T`The plant $G(s) = \dfrac{1}{s(s + 1)}$ is controlled through a zero-order hold sampled every $T = 1$ s, with $K = 1$ and unity feedback. Its pulse transfer function is $G(z) = \dfrac{b_1z + b_0}{(z - 1)(z - e^{-T})}$. Find (a) $b_1$ and (b) $b_0$. For a unit-step reference, find the output samples (c) $y(2)$ and (d) $y(3)$. (e) The hold's delay costs about $\omega_{gc}T/2$ of phase margin; with the analog loop's $\omega_{gc} = 0.786$ rad/s, how many degrees is that?`,
            parts: [bnum('(a) $b_1$', e1), bnum('(b) $b_0$', 1 - 2 * e1), bnum('(c) $y(2)$', 1), bnum('(d) $y(3)$', 1 + (1 - e1) ** 2), bnum('(e) Phase lost', D(0.786 / 2), '°')],
            printed: [null, null, 1, 1.4, null],
            hints: [T`With $T = 1$: $b_1 = T - (1 - e^{-T})$ and $b_0 = (1 - e^{-T}) - Te^{-T}$ (from example 7.2.2's formula).`, T`The closed loop is $\dfrac{b_1z + b_0}{z^2 - z + 0.632}$: run $y(k) = y(k - 1) - 0.632\,y(k - 2) + b_1r(k - 1) + b_0r(k - 2)$.`],
            steps: [T`(a) $b_1 = e^{-1} = 0.368$. (b) $b_0 = 1 - 2e^{-1} = 0.264$.`,
                T`Closing the loop: $(z - 1)(z - 0.368) + 0.368z + 0.264 = z^2 - z + 0.632$.`,
                T`$y(1) = 0.368$; (c) $y(2) = 0.368 - 0 + 0.368 + 0.264 = 1.000$; (d) $y(3) = 1.000 - 0.632(0.368) + 0.632 = 1.400$, and $y(4) = 1.400$ again, then $1.147, 0.894, \dots$`,
                T`(e) $0.786 \times 1/2 = 0.393$ rad $= 22.5°$: the analog loop's $52°$ margin drops to about $29°$, hence the 40 % overshoot, against 16.3 % for the analog loop. With $T = 0.2$ s the loss would be only $4.5°$.`],
            changes: 'The book’s worked example, as a problem. The book states T = 0.2 s, but the sequence it prints (0.368, 1, 1.4, 1.4, 1.15) is the response for T = 1 s, which is used here. Hints and worked steps added.',
            // the ZOH pulse response from the integrated continuous step response, fitted for b₁ and b₀; the closed loop run as a difference equation built from the fitted G(z)
            verify: () => { const f = fit2z(zohPulse([1], [1, 1, 0], 1, 8)), y = dsim([f.b1, f.b0], padd([1, f.a1, f.a0], [f.b1, f.b0]), step, 6); return [f.b1, f.b0, y[2], y[3], D(0.786 * 1 / 2)]; }}),
        X('7.6.2', {level: 3, minutes: '20–30 min', title: 'Digital gain for a damping ratio', text: T`For $G(z) = \dfrac{0.0187z + 0.0175}{(z - 1)(z - 0.819)}$ ($T = 0.2$ s) with gain $K$, $\Delta(z) = z^2 + (0.0187K - 1.819)z + 0.0175K + 0.819$. A pole $z = re^{\pm j\theta}$ maps to $s = (\ln r \pm j\theta)/T$. Find (a) the gain that gives $\zeta = 0.7$, then for those poles (b) $r$, (c) $\theta$, (d) $\omega_n$ and (e) the time constant $\tau = 1/(\zeta\omega_n)$.`,
            parts: [bnum('(a) $K$', 0.461967), bnum('(b) $r$', 0.909442), bnum('(c) $\\theta$', 0.0968421, 'rad'), bnum('(d) $\\omega_n$', 0.678030, 'rad/s'), bnum('(e) $\\tau$', 2.10694, 's')],
            printed: [null, 0.91, 0.096, null, 2.1],
            hints: [T`With $s = -\zeta\omega_n \pm j\omega_n\sqrt{1 - \zeta^2}$: $\zeta = \dfrac{-\ln r}{\sqrt{\ln^2r + \theta^2}}$ and $\omega_n = \dfrac{\sqrt{\ln^2r + \theta^2}}{T}$.`, T`$r^2 = 0.0175K + 0.819$ and $2r\cos\theta = 1.819 - 0.0187K$. Try values of $K$ near 0.5.`],
            steps: [T`(a) Searching $K$ until $\zeta = 0.7$: $K = 0.462$.`,
                T`(b), (c) The roots are $0.9052 \pm j0.0879$: $r = 0.9094$, $\theta = 0.0968$ rad.`,
                T`(d) $\ln r = -0.0949$, so $\omega_n = \sqrt{0.0949^2 + 0.0968^2}/0.2 = 0.678$ rad/s.`,
                T`(e) $\tau = T/(-\ln r) = 0.2/0.0949 = 2.11$ s, so the settling time is about $4.6\tau = 9.7$ s.`],
            changes: 'The book’s worked example, as a problem; the gain asked for. The book gives ω_n = 0.74 rad/s; its own pole values give 0.678 rad/s, used here. Hints and worked steps added.',
            // K by bisection on the damping ratio, with each pole's radius and angle taken from the polynomial's coefficients (r² = a₀, 2r cos θ = −a₁) rather than its roots; the sampled step response checked to settle at 1
            verify: () => { const rt = K => { const a1 = 0.0187 * K - 1.819, a0 = 0.0175 * K + 0.819, r = Math.sqrt(a0); return {r, th: Math.acos(Math.min(1, -a1 / (2 * r)))}; }, z = K => { const {r, th} = rt(K); return -Math.log(r) / Math.hypot(Math.log(r), th); };
                const K = bis(k => z(k) - 0.7, 0.2, 2), {r, th} = rt(K), y = dsim([0.0187 * K, 0.0175 * K], padd([1, -1.819, 0.819], [0.0187 * K, 0.0175 * K]), step, 400);
                if (Math.abs(y[400] - 1) > 0.02) return [NaN];
                return [K, r, th, Math.hypot(Math.log(r), th) / 0.2, -0.2 / Math.log(r)]; }})
    ]);
    const AM = [[-100, -5], [5, -10]], BM = [100, 0]; // the small DC motor in states (i_a, ω), output ω
    const pm1 = 55 - Math.sqrt(2000), pm2 = 55 + Math.sqrt(2000); // its poles' magnitudes, 10.28 and 99.72 s⁻¹
    chapter('iqbal', {no: 8, title: 'State Variable Models', url: chUrl(8), topic: 'control', level: 2, minutes: '10–20 min', from: FROM,
        prereq: 'Matrix algebra (products, inverses, determinants), eigenvalues, and Laplace transforms.',
        idea: 'A state-variable model ẋ = Ax + bu carries the same information as its transfer function cᵀ(sI − A)⁻¹b, and its state-transition matrix e^{At} gives the free and forced responses. Changing state variables (modal or controller form) changes the matrices but not the eigenvalues or the transfer function.'}, [
        X('8.1.3', {word: 'exercise', topic: 'motors', level: 3, minutes: '15–25 min', title: 'Impulse and step response from the state equations', text: T`A small DC motor has the state model $\dfrac{d}{dt}\begin{bmatrix} i_a \\ \omega \end{bmatrix} = \begin{bmatrix} -100 & -5 \\ 5 & -10 \end{bmatrix}\begin{bmatrix} i_a \\ \omega \end{bmatrix} + \begin{bmatrix} 100 \\ 0 \end{bmatrix}V_a$, with output $\omega$. Its impulse response $g(t) = \mathbf c^Te^{\mathbf At}\mathbf b$ has the form $g = G_0\left(e^{-p_1t} - e^{-p_2t}\right)$ with $p_1 < p_2$. Find (a) $G_0$, (b) the time of the impulse response's peak, in ms, and (c) the peak value. (d) For a 1 V step, find $\omega$ at $t = 0.1$ s.`,
            parts: [bnum('(a) $G_0$', 500 / (pm2 - pm1), 'rad/s²'), bnum('(b) Peak time', Math.log(pm2 / pm1) / (pm2 - pm1) * 1e3, 'ms'), bnum('(c) Peak $g$', 500 / (pm2 - pm1) * (Math.exp(-pm1 * Math.log(pm2 / pm1) / (pm2 - pm1)) - Math.exp(-pm2 * Math.log(pm2 / pm1) / (pm2 - pm1))), 'rad/s²'),
                bnum('(d) $\\omega(0.1)$', 500 / 1025 - 500 / (pm1 * (pm2 - pm1)) * Math.exp(-0.1 * pm1) + 500 / (pm2 * (pm2 - pm1)) * Math.exp(-0.1 * pm2), 'rad/s')],
            printed: [5.6, null, null, null],
            hints: [T`$\mathbf c^T(s\mathbf I - \mathbf A)^{-1}\mathbf b = \dfrac{500}{s^2 + 110s + 1025} = \dfrac{500}{(s + 10.28)(s + 99.72)}$.`, T`$\dfrac{500}{(s + p_1)(s + p_2)} = \dfrac{500}{p_2 - p_1}\left(\dfrac{1}{s + p_1} - \dfrac{1}{s + p_2}\right)$. The peak is where $\dot g = 0$: $p_1e^{-p_1t} = p_2e^{-p_2t}$.`],
            steps: [T`(a) $G_0 = 500/(99.72 - 10.28) = 500/89.44 = 5.590$ rad/s², so $g(t) = 5.590\left(e^{-10.28t} - e^{-99.72t}\right)$: positive, since a voltage impulse spins the motor forward.`,
                T`(b) $t = \dfrac{\ln(p_2/p_1)}{p_2 - p_1} = \dfrac{\ln9.702}{89.44} = 0.02541$ s $= 25.4$ ms.`,
                T`(c) $g = 5.590\left(e^{-0.2612} - e^{-2.534}\right) = 5.590(0.7701 - 0.0794) = 3.861$ rad/s².`,
                T`(d) The step response is the integral of $g$: $\omega = 0.488 - 0.544e^{-10.28t} + 0.056e^{-99.72t}$, so $\omega(0.1) = 0.4878 - 0.5439(0.3578) + 0.0561(0.00005) = 0.293$ rad/s.`],
            changes: 'The book’s exercise 8.1.3, as a problem; the impulse response’s peak and a step-response value asked for. The book prints g(t) = 5.6(e^{−99.7t} − e^{−10.3t}), the negative of the right result; the sign is corrected here. Hints and worked steps added.',
            // g(t) = cᵀe^{At}b by matrix exponentials; its peak by search; the step response by integrating the state equations
            verify: () => { const g = t => MV(EXP(NUM.scale(AM, t)), BM)[1], tp = argmax(g, 0.001, 0.2), w = rk4((t, x) => MV(AM, x).map((v, i) => v + BM[i]), [0, 0], 0.1, 1e-5).pop().x[1];
                return [g(0.05) / (Math.exp(-pm1 * 0.05) - Math.exp(-pm2 * 0.05)), tp * 1e3, g(tp), w]; }}),
        X('8.2.1', {title: 'State-transition matrix by diagonalization', text: T`A mass–spring–damper with $m = 1$, $k = 2$ and $b = 3$ has the state matrix $\mathbf A = \begin{bmatrix} 0 & 1 \\ -2 & -3 \end{bmatrix}$ (states: position and velocity), with eigenvalues $-1$ and $-2$. Using $e^{\mathbf At} = \mathbf Me^{\mathbf\Lambda t}\mathbf M^{-1}$, find the entries of $e^{\mathbf At}$ at $t = 1$ s: (a) row 1, column 1, (b) row 1, column 2, (c) row 2, column 1 and (d) row 2, column 2.`,
            parts: [bnum('(a) $\\Phi_{11}(1)$', 2 * Math.exp(-1) - Math.exp(-2)), bnum('(b) $\\Phi_{12}(1)$', Math.exp(-1) - Math.exp(-2)), bnum('(c) $\\Phi_{21}(1)$', 2 * Math.exp(-2) - 2 * Math.exp(-1)), bnum('(d) $\\Phi_{22}(1)$', 2 * Math.exp(-2) - Math.exp(-1))],
            hints: [T`Eigenvectors: for $\lambda = -1$, $(1, -1)$; for $\lambda = -2$, $(1, -2)$. So $\mathbf M = \begin{bmatrix} 1 & 1 \\ -1 & -2 \end{bmatrix}$ (the book uses the negatives of these columns, with the same result).`, T`$\mathbf M^{-1} = \begin{bmatrix} 2 & 1 \\ -1 & -1 \end{bmatrix}$.`],
            steps: [T`$e^{\mathbf At} = \begin{bmatrix} 1 & 1 \\ -1 & -2 \end{bmatrix}\begin{bmatrix} e^{-t} & 0 \\ 0 & e^{-2t} \end{bmatrix}\begin{bmatrix} 2 & 1 \\ -1 & -1 \end{bmatrix} = \begin{bmatrix} 2e^{-t} - e^{-2t} & e^{-t} - e^{-2t} \\ 2e^{-2t} - 2e^{-t} & 2e^{-2t} - e^{-t} \end{bmatrix}$.`,
                T`At $t = 1$: $e^{-1} = 0.36788$, $e^{-2} = 0.13534$. (a) $0.6004$. (b) $0.2325$. (c) $-0.4651$. (d) $-0.0972$.`,
                T`Every entry decays to zero, so the free motion is asymptotically stable. Column 1 is the motion from unit initial displacement: at 1 s the mass is at 0.600 and moving back at 0.465 per second.`],
            changes: 'The book’s worked example, as a problem: its state-transition matrix evaluated at t = 1 s. Hints and worked steps added.',
            // the matrix exponential by scaling and squaring; one entry cross-checked by integrating the free response
            verify: () => { const P = EXP([[0, 1], [-2, -3]]), x = rk4((t, v) => [v[1], -2 * v[0] - 3 * v[1]], [1, 0], 1, 1e-4).pop().x; return [x[0], P[0][1], x[1], P[1][1]]; }}),
        X('8.3.4', {level: 3, minutes: '15–25 min', title: 'Modal realization with a complex pair', text: T`The model $G(s) = \dfrac{2(s^2 + s + 1)}{(s + 2)(s^2 + 2s + 2)}$ splits into a real-pole term and a complex-pair term for a modal realization. Find (a) the residue $A$ in $\dfrac{A}{s + 2}$, (b) the DC gain $G(0)$, and the impulse response at (c) $t = 0$ and (d) $t = 1$ s.`,
            parts: [bnum('(a) $A$', 3), bnum('(b) $G(0)$', 0.5), bnum('(c) $g(0)$', 2), bnum('(d) $g(1)$', 3 * Math.exp(-2) - Math.exp(-1) * (Math.cos(1) + Math.sin(1)))],
            printed: [3, null, null, null],
            hints: [T`Cover-up at $s = -2$: $A = \dfrac{2(4 - 2 + 1)}{4 - 4 + 2}$. The rest is $G(s) - \dfrac{A}{s + 2} = -\dfrac{s + 2}{s^2 + 2s + 2}$.`, T`$\dfrac{s + 2}{(s + 1)^2 + 1} = \dfrac{s + 1}{(s + 1)^2 + 1} + \dfrac{1}{(s + 1)^2 + 1}$.`],
            steps: [T`(a) $A = \dfrac{2(3)}{2} = 3$, and $G(s) = \dfrac{3}{s + 2} - \dfrac{s + 2}{s^2 + 2s + 2}$.`,
                T`(b) $G(0) = \dfrac{2}{(2)(2)} = 0.5$ (or $3/2 - 2/2$).`,
                T`(c), (d) $g(t) = 3e^{-2t} - e^{-t}(\cos t + \sin t)$: $g(0) = 3 - 1 = 2$, the ratio of the leading coefficients; $g(1) = 0.4060 - 0.3679(1.3818) = -0.1023$.`,
                T`One modal realization is $\mathbf A = \begin{bmatrix} -2 & 0 & 0 \\ 0 & -1 & 1 \\ 0 & -1 & -1 \end{bmatrix}$, $\mathbf b = (1, 0, 1)^T$, $\mathbf c^T = (3, -1, -1)$: a $1\times1$ block for the real pole and a $2\times2$ block holding the complex pair's real and imaginary parts.`],
            changes: 'The book’s worked example, as a problem; the DC gain and impulse-response values asked for. Hints and worked steps added.',
            // from the book's real-and-imaginary modal realization: g(t) = cᵀe^{At}b by matrix exponentials, the DC gain −cᵀA⁻¹b by a linear solve, the residue from the weight of the real mode
            verify: () => { const A = [[-2, 0, 0], [0, -1, 1], [0, -1, -1]], b = [1, 0, 1], c = [3, -1, -1], g = t => c.reduce((s, ci, i) => s + ci * MV(EXP(NUM.scale(A, t)), b)[i], 0), x = NUM.solve(A, b);
                return [c[0] * b[0], -c.reduce((s, ci, i) => s + ci * x[i], 0), g(0), g(1)]; }}),
        X('8.4.1', {topic: 'motors', title: 'Controllability and the controller form', text: T`The DC motor model $\dot{\mathbf x} = \begin{bmatrix} -100 & -5 \\ 5 & -10 \end{bmatrix}\mathbf x + \begin{bmatrix} 100 \\ 0 \end{bmatrix}V_a$ (states $i_a$, $\omega$) has $G(s) = \dfrac{500}{s^2 + 110s + 1025}$. Form the controllability matrix $\mathbf M_C = [\mathbf b,\ \mathbf A\mathbf b]$: find the (a) first and (b) second entries of $\mathbf A\mathbf b$, and (c) $\det\mathbf M_C$. The controller form has $\mathbf M_{CF} = \begin{bmatrix} 0 & 1 \\ 1 & -110 \end{bmatrix}$, and $\mathbf x = \mathbf Q\bar{\mathbf x}$ with $\mathbf Q = \mathbf M_C\mathbf M_{CF}^{-1}$: find (d) $Q_{11}$ and (e) $Q_{21}$.`,
            parts: [bnum('(a) $(\\mathbf{Ab})_1$', -1e4), bnum('(b) $(\\mathbf{Ab})_2$', 500), bnum('(c) $\\det\\mathbf M_C$', 5e4), bnum('(d) $Q_{11}$', 1000), bnum('(e) $Q_{21}$', 500)],
            printed: [-1e4, 500, null, 1000, 500],
            hints: [T`$\mathbf A\mathbf b = (-100 \times 100,\ 5 \times 100)$. A nonzero determinant means the model is controllable.`, T`$\mathbf M_{CF}^{-1} = \begin{bmatrix} 110 & 1 \\ 1 & 0 \end{bmatrix}$.`],
            steps: [T`(a), (b) $\mathbf A\mathbf b = (-10^4,\ 500)$, so $\mathbf M_C = \begin{bmatrix} 100 & -10^4 \\ 0 & 500 \end{bmatrix}$.`,
                T`(c) $\det\mathbf M_C = (100)(500) - 0 = 5\times10^4 \ne 0$: full rank, so the motor is controllable.`,
                T`(d), (e) $\mathbf Q = \begin{bmatrix} 100 & -10^4 \\ 0 & 500 \end{bmatrix}\begin{bmatrix} 110 & 1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 1000 & 100 \\ 500 & 0 \end{bmatrix}$. Then $\mathbf P = \mathbf Q^{-1} = \begin{bmatrix} 0 & 0.002 \\ 0.01 & -0.02 \end{bmatrix}$, and $\mathbf{PAQ}$ is the controller form $\begin{bmatrix} 0 & 1 \\ -1025 & -110 \end{bmatrix}$.`],
            changes: 'The book’s worked example, as a problem. Hints and worked steps added.',
            // Q found instead from its defining equations, AQ = Q·A_cf and Q·b_cf = b, solved for its four entries; Ab by a matrix product
            verify: () => { const Acf = [[0, 1], [-1025, -110]], rows = [], rhs = [];
                for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { const r = Array(4).fill(0); for (let k = 0; k < 2; k++) { r[k * 2 + j] += AM[i][k]; r[i * 2 + k] -= Acf[k][j]; } rows.push(r); rhs.push(0); }
                rows.push([0, 1, 0, 0]); rhs.push(100); rows.push([0, 0, 0, 1]); rhs.push(0);
                const N = rows[0].map((_, a) => rows[0].map((_, c) => rows.reduce((s, r) => s + r[a] * r[c], 0))), q = NUM.solve(N, rows[0].map((_, a) => rows.reduce((s, r, k) => s + r[a] * rhs[k], 0))), Ab = MV(AM, BM); // least squares on all six equations
                return [Ab[0], Ab[1], BM[0] * Ab[1] - BM[1] * Ab[0], q[0], q[2]]; }})
    ]);
    /* Closed-loop matrix A − b kᵀ, and the state feedback gains that give a desired characteristic polynomial, found by
       solving the coefficient equations (linear in the gains) numerically from charpoly at a few gain vectors. */
    const Abk = (A, b, k) => A.map((r, i) => r.map((v, j) => v - b[i] * k[j]));
    const placeK = (A, b, des) => { const n = A.length, c0 = charpoly(Abk(A, b, Array(n).fill(0))), cols = Array.from({length: n}, (_, j) => charpoly(Abk(A, b, Array.from({length: n}, (_, i) => +(i === j)))).map((v, i) => v - c0[i]));
        return NUM.solve(Array.from({length: n}, (_, r) => cols.map(c => c[r + 1])), Array.from({length: n}, (_, r) => des[r + 1] - c0[r + 1])); };
    chapter('iqbal', {no: 9, title: 'Controller Design for State Variable Models', url: chUrl(9), topic: 'control', level: 3, minutes: '15–25 min', from: FROM,
        prereq: 'State-variable models, characteristic polynomials of matrices, and steady-state analysis.',
        idea: 'With full state feedback u = −kᵀx, every closed-loop pole can be placed (when the model is controllable) by matching det(sI − A + bkᵀ) to a desired polynomial. Pole placement alone does not give unit DC gain: a feedforward gain, or an integrator state for robust tracking, fixes the steady state.'}, [
        X('9.1.1', {title: 'Pole placement for a DC motor', text: T`The DC motor model $\dfrac{d}{dt}\begin{bmatrix} i_a \\ \omega \end{bmatrix} = \begin{bmatrix} -100 & -5 \\ 5 & -10 \end{bmatrix}\begin{bmatrix} i_a \\ \omega \end{bmatrix} + \begin{bmatrix} 100 \\ 0 \end{bmatrix}V_a$ (output $\omega$) has time constants of about 10 ms and 100 ms. State feedback $V_a = -k_1i_a - k_2\omega + r$ should place the closed-loop poles at $-50$ and $-100$. The closed-loop characteristic polynomial is $(s + 10)\left[s + 100(1 + k_1)\right] + 25(1 + 20k_2)$. Find (a) $k_1$ and (b) $k_2$, (c) the closed-loop matrix's entry in row 1, column 2, and (d) the steady-state speed per unit of $r$.`,
            parts: [bnum('(a) $k_1$', 0.4), bnum('(b) $k_2$', 7.15), bnum('(c) $(\\mathbf A - \\mathbf b\\mathbf k^T)_{12}$', -720), bnum('(d) $\\omega_{ss}/r$', 0.1)],
            printed: [0.4, 7.15, null, 0.1],
            hints: [T`The target is $(s + 50)(s + 100) = s^2 + 150s + 5000$. Expand the closed-loop polynomial and compare coefficients.`, T`$\mathbf A - \mathbf b\mathbf k^T = \begin{bmatrix} -100(1 + k_1) & -5 - 100k_2 \\ 5 & -10 \end{bmatrix}$. In steady state, $\mathbf x_{ss} = -(\mathbf A - \mathbf b\mathbf k^T)^{-1}\mathbf b\,r$.`],
            steps: [T`Expanding: $s^2 + (110 + 100k_1)s + 1000(1 + k_1) + 25 + 500k_2$.`,
                T`(a) $110 + 100k_1 = 150$: $k_1 = 0.4$. (b) $1400 + 25 + 500k_2 = 5000$: $k_2 = 7.15$. The control law is $V_a = -0.4i_a - 7.15\omega + r$.`,
                T`(c) $-5 - 100(7.15) = -720$, so $\mathbf A - \mathbf b\mathbf k^T = \begin{bmatrix} -140 & -720 \\ 5 & -10 \end{bmatrix}$.`,
                T`(d) Its determinant is $1400 + 3600 = 5000$, and $-(\mathbf A - \mathbf b\mathbf k^T)^{-1}\mathbf b = \dfrac{1}{5000}\begin{bmatrix} 1000 \\ 500 \end{bmatrix} = \begin{bmatrix} 0.2 \\ 0.1 \end{bmatrix}$: $\omega_{ss} = 0.1r$. Pole placement alone does not give unity gain; example 9.2.1 adds a feedforward gain.`],
            changes: 'The book’s worked example, as a problem; the steady-state gain asked for. The book prints the closed-loop matrix entry as −20; it is −5 − 100k₂ = −720. Hints and worked steps added.',
            // gains by solving the characteristic-polynomial equations from the matrices; the steady state by integrating the closed loop with r = 1
            verify: () => { const k = placeK(AM, BM, [1, 150, 5000]), Ac = Abk(AM, BM, k), x = rk4((t, v) => MV(Ac, v).map((u, i) => u + BM[i]), [0, 0], 0.5, 1e-5).pop().x; return [k[0], k[1], Ac[0][1], x[1]]; }}),
        X('9.1.2', {level: 1, minutes: '5–15 min', title: 'Raising the damping by state feedback', text: T`A mass–spring–damper is modelled in controller form as $\dfrac{d}{dt}\begin{bmatrix} x \\ v \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -10 & -1 \end{bmatrix}\begin{bmatrix} x \\ v \end{bmatrix} + \begin{bmatrix} 0 \\ 1 \end{bmatrix}f$. Find (a) its damping ratio. To raise the damping, state feedback $f = -k_1x - k_2v$ gives the desired polynomial $s^2 + 4s + 10$. Find (b) $k_1$, (c) $k_2$ and (d) the damping ratio achieved.`,
            parts: [bnum('(a) Open-loop $\\zeta$', 1 / (2 * Math.sqrt(10))), bnum('(b) $k_1$', 0), bnum('(c) $k_2$', 3), bnum('(d) $\\zeta$', 2 / Math.sqrt(10))],
            printed: [null, 0, 3, null],
            hints: [T`In controller form the last row of $\mathbf A$ holds the negated coefficients of $s^2 + s + 10$; feedback subtracts $k_1$ and $k_2$ from them.`],
            steps: [T`(a) $s^2 + s + 10$: $\omega_n = \sqrt{10} = 3.162$, $\zeta = 1/(2 \times 3.162) = 0.158$.`,
                T`(b), (c) Closed loop: $s^2 + (1 + k_2)s + (10 + k_1)$. Matching $s^2 + 4s + 10$: $k_1 = 0$, $k_2 = 3$: velocity feedback alone, like a rate-feedback controller.`,
                T`(d) $\zeta = 4/(2\sqrt{10}) = 0.632$, slightly above the 0.6 the design aimed for ($s^2 + 3.79s + 10$ would give exactly 0.6).`],
            changes: 'The book’s worked example, as a problem; the damping ratios asked for. Hints and worked steps added.',
            // gains from the characteristic-polynomial equations of A − bkᵀ; damping ratios from the numerical eigenvalues
            verify: () => { const A = [[0, 1], [-10, -1]], b = [0, 1], k = placeK(A, b, [1, 4, 10]), z = M => { const p = roots(charpoly(M)).find(q => q.im > 0); return -p.re / cabs(p); };
                return [z(A), k[0], k[1], z(Abk(A, b, k))]; }}),
        X('9.2.1', {level: 2, minutes: '10–20 min', title: 'Feedforward gain for zero tracking error', text: T`The DC motor of example 9.1.1 has the pole-placement law $V_a = -0.4i_a - 7.15\omega$, giving the closed-loop matrix $\begin{bmatrix} -140 & -720 \\ 5 & -10 \end{bmatrix}$ with input vector $(100, 0)^T$. A feedforward term makes it $V_a = -0.4i_a - 7.15\omega + k_rr$. Find (a) the $k_r$ that gives zero steady-state error to a step in $r$. For $r = 1$ rad/s, find the steady-state (b) armature current and (c) armature voltage.`,
            parts: [bnum('(a) $k_r$', 10), bnum('(b) $i_{a,ss}$', 2, 'A'), bnum('(c) $V_{a,ss}$', 2.05, 'V')],
            printed: [10, null, null],
            hints: [T`$\mathbf x_{ss} = -(\mathbf A - \mathbf b\mathbf k^T)^{-1}\mathbf b\,k_rr = \begin{bmatrix} 0.2 \\ 0.1 \end{bmatrix}k_rr$ (example 9.1.1).`],
            steps: [T`(a) $\omega_{ss} = 0.1k_rr = r$ needs $k_r = 10$.`, T`(b) $i_{a,ss} = 0.2 \times 10 \times 1 = 2$ A.`,
                T`(c) $V_a = -0.4(2) - 7.15(1) + 10(1) = 2.05$ V. Check with the motor itself: $V_a = Ri_a + k_b\omega = 2 + 0.05 = 2.05$ V. The current holds the torque $k_ti_a = 0.1$ N·m against the friction $b\omega = 0.1$ N·m.`],
            changes: 'The book’s worked example, as a problem; the steady-state current and voltage added. Hints and worked steps added.',
            // integrate the closed loop with the feedforward gain found by bisection on the final speed; read the final current and voltage
            verify: () => { const run = kr => rk4((t, v) => { const u = -0.4 * v[0] - 7.15 * v[1] + kr; return [-100 * v[0] - 5 * v[1] + 100 * u, 5 * v[0] - 10 * v[1]]; }, [0, 0], 0.5, 1e-5).pop().x, kr = bis(k => run(k)[1] - 1, 1, 30), x = run(kr);
                return [kr, x[0], -0.4 * x[0] - 7.15 * x[1] + kr]; }}),
        X('9.3.2', {level: 4, minutes: '30–40 min', title: 'A tracking PI controller by pole placement', text: T`For the same DC motor, a tracking PI controller $V_a = -k_1i_a - k_2\omega + k_i\displaystyle\int(r - \omega)\,dt$ adds the integrator state $\dot x_a = r - \omega$. Write the augmented closed-loop matrix and its characteristic polynomial, then match it to $(s + 50)(s^2 + 100s + 5000)$, which settles in about 0.1 s. Find (a) $k_1$, (b) $k_2$ and (c) $k_i$. For comparison, a cascade PI controller $K(s) = \dfrac{10(s + 10)}{s}$ on $G(s) = \dfrac{500}{s^2 + 110s + 1025}$: (d) where is its real closed-loop pole?`,
            parts: [bnum('(a) $k_1$', 0.4), bnum('(b) $k_2$', 17.15), bnum('(c) $k_i$', 500), bnum('(d) Real pole', -9.93947, 's⁻¹')],
            printed: [0.4, 17.2, 500, -9.94],
            hints: [T`The augmented closed-loop matrix is $\begin{bmatrix} -100 - 100k_1 & -5 - 100k_2 & 100k_i \\ 5 & -10 & 0 \\ 0 & -1 & 0 \end{bmatrix}$; its characteristic polynomial is $s^3 + (110 + 100k_1)s^2 + (1025 + 1000k_1 + 500k_2)s + 500k_i$.`, T`The target expands to $s^3 + 150s^2 + 10000s + 250000$. For the cascade loop, $\Delta = s(s^2 + 110s + 1025) + 5000(s + 10)$.`],
            steps: [T`(a) $110 + 100k_1 = 150$: $k_1 = 0.4$.`, T`(b) $1025 + 400 + 500k_2 = 10000$: $k_2 = 17.15$.`, T`(c) $500k_i = 250000$: $k_i = 500$. So $V_a = -0.4i_a - 17.15\omega + 500\displaystyle\int(r - \omega)\,dt$.`,
                T`(d) $s^3 + 110s^2 + 6025s + 50000$ has roots $-9.94$ and $-50.0 \pm j50.3$. The slow real pole sits near the PI zero at $-10$, so its mode is small, and both designs settle in about 0.1 s.`],
            changes: 'The book’s worked example, as a problem. The book prints the characteristic polynomial’s s² coefficient as 100k₁ + 100 and its constant as −500k_i; they are 100k₁ + 110 and +500k_i (its gains are right, with k₂ rounded to 17.2). Hints and worked steps added.',
            // gains from the augmented matrix's characteristic polynomial (solved numerically for the gains); the cascade loop's real root by bisection on its polynomial
            verify: () => { const M = k => [[-100 - 100 * k[0], -5 - 100 * k[1], 100 * k[2]], [5, -10, 0], [0, -1, 0]], c0 = charpoly(M([0, 0, 0])), cols = [0, 1, 2].map(j => charpoly(M([0, 1, 2].map(i => +(i === j)))).map((v, i) => v - c0[i])), des = pmul([1, 50], [1, 100, 5000]);
                const k = NUM.solve([1, 2, 3].map(r => cols.map(c => c[r])), [1, 2, 3].map(r => des[r] - c0[r])), cp = padd(pmul([1, 0], [1, 110, 1025]), [5000, 50000]);
                return [k[0], k[1], k[2], bis(s => preal(cp, s), -20, -5)]; }})
    ]);
    const AD = [[0.134, -0.038], [0.038, 0.816]], BD = [0.863, 0.053]; // the DC motor sampled every 0.02 s, as the book rounds it
    /* Gains k for which det(zI − A_d + b_d kᵀ) = z² + c1 z + c0, from the trace and determinant written out (both linear in k). */
    const dk = (c1, c0) => { const [[a, b], [c, d]] = AD, [p, q] = BD; // trace a + d − p·k₁ − q·k₂ = −c₁; det (ad − bc) − (dp − bq)k₁ − (aq − cp)k₂ = c₀
        return NUM.solve([[p, q], [-(d * p - b * q), -(a * q - c * p)]], [a + d + c1, c0 - (a * d - b * c)]); };
    const kPl = dk(-(Math.exp(-1) + Math.exp(-2)), Math.exp(-3)), kDb = dk(0, 0);
    const wss = k => { const M = [[1 - AD[0][0] + BD[0] * k[0], -AD[0][1] + BD[0] * k[1]], [-AD[1][0] + BD[1] * k[0], 1 - AD[1][1] + BD[1] * k[1]]], det = M[0][0] * M[1][1] - M[0][1] * M[1][0]; return (M[0][0] * BD[1] - M[1][0] * BD[0]) / det; };
    chapter('iqbal', {no: 10, title: 'Controllers for Discrete State Variable Models', url: chUrl(10), topic: 'control', level: 3, minutes: '15–25 min', from: FROM,
        prereq: 'Discrete state models x_{k+1} = A_d x_k + b_d u_k, the map z = e^{sT}, and 2 × 2 matrix algebra.',
        idea: 'Digital state feedback works like the continuous case with z in place of s: desired poles map through z = e^{sT}, and gains come from matching det(zI − A_d + b_d kᵀ). Placing every pole at z = 0 gives a deadbeat controller, whose response settles in n samples.'}, [
        X('10.1.2', {level: 2, minutes: '10–15 min', title: 'Iterating a discrete state model', text: T`Sampled every $T = 0.02$ s, a DC motor has the discrete model $\mathbf x_{k+1} = \mathbf A_d\mathbf x_k + \mathbf b_du_k$, $y_k = \omega_k$, with $\mathbf A_d = \begin{bmatrix} 0.134 & -0.038 \\ 0.038 & 0.816 \end{bmatrix}$ and $\mathbf b_d = \begin{bmatrix} 0.863 \\ 0.053 \end{bmatrix}$ (states $i_a$, $\omega$). From rest, with $u_k = 1$ for all $k \ge 0$, find (a) $y_1$, (b) $y_2$ and (c) $y_3$, and (d) the steady-state output.`,
            parts: [bnum('(a) $y_1$', 0.053, 'rad/s'), bnum('(b) $y_2$', 0.038 * 0.863 + 0.816 * 0.053 + 0.053, 'rad/s'), bnum('(c) $y_3$', 0.038 * (0.134 * 0.863 - 0.038 * 0.053 + 0.863) + 0.816 * (0.038 * 0.863 + 0.816 * 0.053 + 0.053) + 0.053, 'rad/s'), bnum('(d) $y_{ss}$', wss([0, 0]), 'rad/s')],
            printed: [0.053, 0.128, 0.194, null],
            hints: [T`$\mathbf x_1 = \mathbf b_d$, $\mathbf x_2 = \mathbf A_d\mathbf x_1 + \mathbf b_d$, and so on; $y_k$ is the second entry.`, T`In steady state $\mathbf x = \mathbf A_d\mathbf x + \mathbf b_d$, so $\mathbf x_{ss} = (\mathbf I - \mathbf A_d)^{-1}\mathbf b_d$.`],
            steps: [T`(a) $\mathbf x_1 = (0.863, 0.053)$: $y_1 = 0.053$.`,
                T`(b) $\mathbf x_2 = (0.134(0.863) - 0.038(0.053) + 0.863,\ 0.038(0.863) + 0.816(0.053) + 0.053) = (0.9766, 0.1290)$: $y_2 = 0.129$.`,
                T`(c) $y_3 = 0.038(0.9766) + 0.816(0.1290) + 0.053 = 0.1954$.`,
                T`(d) $\mathbf I - \mathbf A_d = \begin{bmatrix} 0.866 & 0.038 \\ -0.038 & 0.184 \end{bmatrix}$, determinant $0.16079$: $\omega_{ss} = \dfrac{0.866(0.053) + 0.038(0.863)}{0.16079} = 0.489$ rad/s, matching the continuous model's 0.488.`],
            changes: 'The book’s worked example, as a problem; the steady state added. The book’s sequence (0.053, 0.128, 0.194, …) comes from the unrounded matrices, so its third figures differ slightly. Hints and worked steps added.',
            // iterate the state equations; the steady state from a long run
            verify: () => { let x = [0, 0]; const y = []; for (let k = 0; k <= 400; k++) { y.push(x[1]); x = MV(AD, x).map((v, i) => v + BD[i]); } return [y[1], y[2], y[3], y[400]]; }}),
        X('10.2.2', {title: 'Discrete pole placement', text: T`For the sampled DC motor of example 10.1.2 ($T = 0.02$ s), state feedback $u_k = -k_1i_k - k_2\omega_k + r_k$ should give closed-loop poles equivalent to $s = -50$ and $s = -100$. Find the desired characteristic polynomial $z^2 + c_1z + c_0$: (a) $c_1$ and (b) $c_0$. Find (c) $k_1$ and (d) $k_2$, and (e) the steady-state speed per unit step of $r$.`,
            parts: [bnum('(a) $c_1$', -(Math.exp(-1) + Math.exp(-2))), bnum('(b) $c_0$', Math.exp(-3)), bnum('(c) $k_1$', kPl[0]), bnum('(d) $k_2$', kPl[1]), bnum('(e) $\\omega_{ss}$', wss(kPl), 'rad/s')],
            printed: [null, 0.05, 0.247, 4.435, 0.143],
            hints: [T`$z = e^{sT}$: the poles go to $e^{-1}$ and $e^{-2}$, and $\Delta_{des} = (z - e^{-1})(z - e^{-2})$.`, T`$\det(z\mathbf I - \mathbf A_d + \mathbf b_d\mathbf k^T) = z^2 + (0.863k_1 + 0.053k_2 - 0.95)z + 0.1108 - 0.7062k_1 + 0.0257k_2$.`],
            steps: [T`(a), (b) $\Delta_{des} = z^2 - (0.3679 + 0.1353)z + e^{-3} = z^2 - 0.5032z + 0.0498$.`,
                T`(c), (d) $0.863k_1 + 0.053k_2 = 0.4468$ and $-0.7062k_1 + 0.0257k_2 = -0.0610$ give $k_1 = 0.247$ and $k_2 = 4.41$.`,
                T`(e) The closed-loop matrix is $\begin{bmatrix} -0.079 & -3.844 \\ 0.025 & 0.582 \end{bmatrix}$; $\mathbf x_{ss} = (\mathbf I - \mathbf A_d + \mathbf b_d\mathbf k^T)^{-1}\mathbf b_d$ gives $\omega_{ss} = 0.144$ rad/s per unit of $r$, so a feedforward gain of about 7 would be needed for unity tracking.`],
            changes: 'The book’s worked example, as a problem. The book prints the desired polynomial as z² − 0.95z + 0.05; its z coefficient should be −(e^{−1} + e^{−2}) = −0.503 (0.95 is the open-loop trace). Its gains (0.247, 4.435) come from the unrounded matrices; from the rounded ones given here, k₂ = 4.41. Hints and worked steps added.',
            // gains by matching the characteristic polynomial of A_d − b_d kᵀ (computed from the matrix at three gain vectors) to the target; the steady state by iterating the closed loop
            verify: () => { const c0 = charpoly(Abk(AD, BD, [0, 0])), cA = charpoly(Abk(AD, BD, [1, 0])), cB = charpoly(Abk(AD, BD, [0, 1])), des = pmul([1, -Math.exp(-1)], [1, -Math.exp(-2)]);
                const k = NUM.solve([[cA[1] - c0[1], cB[1] - c0[1]], [cA[2] - c0[2], cB[2] - c0[2]]], [des[1] - c0[1], des[2] - c0[2]]), Ac = Abk(AD, BD, k); let x = [0, 0]; for (let i = 0; i < 300; i++) x = MV(Ac, x).map((v, j) => v + BD[j]);
                return [des[1], des[2], k[0], k[1], x[1]]; }}),
        X('10.2.4', {title: 'A deadbeat controller', text: T`For the same sampled motor, a deadbeat controller $u_k = -k_1i_k - k_2\omega_k + r_k$ places both closed-loop poles at $z = 0$. Using the characteristic polynomial from example 10.2.2, find (a) $k_1$ and (b) $k_2$. (c) After how many samples does the step response reach its steady state? (d) What is that steady-state speed per unit of $r$?`,
            parts: [bnum('(a) $k_1$', kDb[0]), bnum('(b) $k_2$', kDb[1]), bround('(c) Samples', '2'), bnum('(d) $\\omega_{ss}$', wss(kDb), 'rad/s')],
            printed: [0.509, 9.702, 2, null],
            hints: [T`Set both coefficients of $\Delta(z)$ to zero: $0.863k_1 + 0.053k_2 = 0.95$ and $0.7062k_1 - 0.0257k_2 = 0.1108$.`, T`With $\Delta(z) = z^2$, the closed-loop matrix $\mathbf M$ satisfies $\mathbf M^2 = \mathbf 0$ (Cayley–Hamilton), so the state stops changing after $n = 2$ steps.`],
            steps: [T`(a), (b) From the first equation $k_2 = 17.92 - 16.28k_1$; substituting, $1.1246k_1 = 0.5713$: $k_1 = 0.508$, $k_2 = 9.65$.`,
                T`(c) 2 samples (0.04 s): $\mathbf x_2 = \mathbf M\mathbf b_d + \mathbf b_d$, and every later state is the same, since $\mathbf M^2 = \mathbf 0$.`,
                T`(d) $\omega_{ss} = \omega_2 = 0.0787$ rad/s per unit of $r$: the fast response comes with a small gain, and a feedforward gain of about 12.7 would be needed for unity tracking.`],
            changes: 'The book’s worked example, as a problem; the steady state added. The book prints k₁ = 0.501 (its approximate design gives 0.509) and writes the update rule with + signs where the law u = −kᵀx needs − signs; its gains come from the unrounded matrices, and those from the rounded ones given here differ in the third figure. Hints and worked steps added.',
            // gains by matching the characteristic polynomial of A_d − b_d kᵀ (computed from the matrix at three gain vectors) to z²; the closed loop iterated from rest for a unit step, counting the steps until the state stops changing
            verify: () => { const c0 = charpoly(Abk(AD, BD, [0, 0])), cA = charpoly(Abk(AD, BD, [1, 0])), cB = charpoly(Abk(AD, BD, [0, 1])), k = NUM.solve([[cA[1] - c0[1], cB[1] - c0[1]], [cA[2] - c0[2], cB[2] - c0[2]]], [-c0[1], -c0[2]]);
                const Ac = Abk(AD, BD, k), xs = [[0, 0]]; for (let i = 0; i < 50; i++) xs.push(MV(Ac, xs[i]).map((v, j) => v + BD[j])); const n = xs.findIndex(x => Math.hypot(x[0] - xs[50][0], x[1] - xs[50][1]) < 1e-9);
                return [k[0], k[1], n, xs[50][1]]; }})
    ]);
}
