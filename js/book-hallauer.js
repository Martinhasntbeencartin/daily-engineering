/* William L. Hallauer Jr., Introduction to Linear, Time-Invariant, Dynamic Systems for Students of Engineering
   (Virginia Tech Libraries' Open Education Initiative; CC BY-NC 4.0), via Engineering LibreTexts. The book teaches
   first- and second-order systems through the Laplace transform, convolution, impulse and frequency response, then
   op-amp circuits, block diagrams, feedback control with P, PI and PD controllers, and stability by Routh's criteria,
   root loci, Bode diagrams and Nyquist plots. Each chapter ends with homework, kept here under the book's own numbers
   ("exercise 5.10") and linked to that chapter's homework page.
   Most of its homework asks for a derivation ("show that…") or a MATLAB graph. Where it does, the problem here asks
   for the numbers that derivation or graph would show, with values the book gives or, where it gives only symbols,
   values chosen here, and each such item says so. US customary data are converted to SI (14.5, 15.1).
   The LibreTexts page has lost two things the problems refer to: the table of design targets for 14.7 (targets are
   chosen here) and the circuit drawings for 9.13 and 9.17 (9.13 shows the same circuit from section 9.2; 9.17 is
   described in words).
   Every answer is worked out here, with verify() recomputing it another way: circuits by nodal analysis or by
   integrating the op-amp stage equations in time; responses by integrating the ODEs (Runge–Kutta) or evaluating the
   convolution integral numerically; step-response specifications measured on the simulated response; partial
   fractions and poles from numerical roots of the polynomials; Routh bounds by searching for the gain at which a root
   crosses the imaginary axis; and margins by searching the open-loop frequency response.
   Left out: chapters 1, 3, 7 and 10–12 (mechanical units, mass-spring vibration and its frequency response, and
   rigid-body dynamics, outside the site's electrical scope), chapter 13 (drawing block diagrams), problems that ask
   only for a graph, a sketch or a proof, and those that need values read off a graph.
   Figures: the book's own, at twice the size shown. None shows an answer.
   One batch, Levels 1–4, under Signals, Circuits, Electronics, Sensors and Control, starting at FROM, after every
   other book's start, so no day already shown changes. */
{
    const BU = 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Signal_Processing_and_Modeling/Introduction_to_Linear_Time-Invariant_Dynamic_Systems_for_Students_of_Engineering_(Hallauer)/';
    const FROM = '2027-01-03'; // later than every other book's start, so no day already shown changes
    book('hallauer', {
        title: 'Introduction to Linear, Time-Invariant, Dynamic Systems for Students of Engineering', short: 'Hallauer, LTI Dynamic Systems', author: 'William L. Hallauer Jr.', kind: 'Open textbook (Virginia Tech)',
        url: BU, license: 'CC BY-NC 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/', chapterCount: 17,
        about: 'Virginia Tech’s course text on linear dynamic systems: complex numbers and the Laplace transform, first- and second-order responses, convolution, impulses and frequency response, op-amp circuits, and an introduction to feedback control: block diagrams, P, PI and PD control, and stability by Routh’s criteria, root loci, Bode diagrams and Nyquist plots.',
        changes: 'A homework problem from the book, under its own number. Where it asks for a derivation, a proof or a MATLAB graph, it asks here for the numbers that work would give, with values added where the book gives only symbols, and it says so. US units converted to SI. Wording edited and typeset; any figure is the book’s own. Answers worked out and checked independently; hints and worked steps added.'
    });
    const CH = {2: '02%3A_Complex_Numbers_and_Arithmetic_Laplace_Transforms_and_Partial-Fraction_Expansion', 4: '04%3A_Frequency_Response_of_First_Order_Systems_Transfer_Functions_and_General_Method_for_Derivation_of_Frequency_Response',
        5: '05%3A_Basic_Electrical_Components_and_Circuits', 6: '06%3A_General_Time_Response_of_First_Order_Systems_by_Application_of_the_Convolution_Integral',
        8: '08%3A_Pulse_Inputs_Dirac_Delta_Function_Impulse_Response_Initial_Value_Theorem_Convolution_Sum', 9: '09%3A_Damped_Second_Order_Systems',
        14: '14%3A_Introduction_to_Feedback_Control', 15: '15%3A_Input-Error_Operations', 16: '16%3A_Introduction_to_System_Stability_-_Time-Response_Criteria',
        17: '17%3A_Introduction_to_System_Stability-_Frequency-Response_Criteria'};
    const HW = {2: '2.05%3A_Chapter_2_Homework', 4: '4.08%3A_Chapter_4_Homework', 5: '5.05%3A_Chapter_5_Homework', 6: '6.06%3A_Chapter_6_Homework', 8: '8.12%3A_Chapter_8_Homework',
        9: '9.11%3A_Chapter_9_Homework', 14: '14.07%3A_Chapter_14_Homework', 15: '15.05%3A_Chapter_15_Homework', 16: '16.07%3A_Chapter_16_Homework', 17: '17.05%3A_Chapter_17_Homework'};
    const chUrl = c => BU + CH[c];
    Object.assign(BOOKS.hallauer.figures, {
        'p5.4': [240, 211, 'A first-order RC high-pass filter: input voltage e_i on the left, a series capacitor C to the output node e_o, and a resistor R from the output node to ground.', 'Problem 5.4'],
        'p5.6': [300, 194, 'An op-amp integrator: input e_i through resistor R to the inverting input, capacitor C from the inverting input to the output e_o, and the non-inverting input grounded.', 'Problem 5.6'],
        'p5.7': [340, 180, 'A summing inverting amplifier: inputs e_1 through R_1 and e_2 through R_2 join at the inverting input, feedback resistor R_f to the output e_o, and the non-inverting input grounded.', 'Problem 5.7'],
        'p5.8': [300, 206, 'A non-inverting amplifier: input e_i at the non-inverting input; R_1 from the inverting input to ground with current i_1 drawn flowing through it toward the inverting input; R_2 from the inverting input to the output e_o with current i_2 drawn flowing from the inverting input toward the output; i_in into the inverting input; e_in its voltage.', 'Problem 5.8'],
        'p5.9': [380, 174, 'An inverting amplifier fed through a potentiometer: e_i drives one end of a pot of total resistance R_p, the other end grounded; the wiper divides it into αR_p on the input side and (1 − α)R_p on the ground side; from the wiper voltage e_im, a resistor R_i leads to the inverting input, with feedback resistor R_f to the output e_o.', 'Problem 5.9'],
        'p5.10': [420, 175, 'Two op-amp stages: the first has input resistor R_1 from e_i and, in its feedback path, R_2 in parallel with capacitor C, giving e_m; the second is an inverting amplifier with input resistor R_3 and feedback resistor R_4, giving e_o.', 'Problem 5.10'],
        'p5.11': [440, 151, 'An op-amp PI controller in two stages: input e_e through R_1 in parallel with C_1 to the first op-amp, whose feedback is capacitor C_2, giving e_m; then an inverting stage with input resistor R_2 and feedback resistor R_3, giving w.', 'Problem 5.11'],
        'e9.2': [240, 193, 'An LRC series circuit: input e_i(t) drives an inductor L and resistor R in series to the output node e_o(t), with capacitor C from the output node to ground; the loop current is i(t).', 'The LRC circuit of section 9.2'],
        'p14.4': [300, 84, 'Block diagram: R(s) into a summing junction with negative unity feedback, then a block s + 1, then a block 10/s², giving X(s), which feeds back to the junction.', 'Problem 14.4'],
        'p14.5': [440, 119, 'Block diagram of reaction-wheel position control: R(s) through K_r into a junction that subtracts K_θΘ(s), then a junction that subtracts K_p sΘ(s), then K_a giving moment M_a(s), the plant 1/(Js + c_θ) giving speed P(s) = sΘ(s), and an integrator 1/s giving Θ(s); rate feedback through K_p and position feedback through K_θ.', 'Problem 14.5'],
        'p14.7': [380, 133, 'Block diagram: R(s) into an outer junction with unity feedback from X(s), then an inner junction with feedback through K_2 from the velocity-like signal, then K_1/(ms), then 1/s giving X(s).', 'Problem 14.7'],
        'p15.3': [380, 120, 'Block diagram of PI speed control: R(s) through K_r into a junction that subtracts the tachometer signal K_p times the speed; then the PI controller P(1 + 1/(τ_i s)), the actuator K_a, a junction that adds the disturbance moment M_d(s), and the rotor 1/(Js), giving the speed transform L[θ̇].', 'Problem 15.3'],
        'p16.2': [360, 100, 'Block diagram: R(s) into a junction with negative unity feedback, then the block K/[s(s + 1)(s + Q)], giving X(s).', 'Problem 16.2'],
        'p16.6': [380, 110, 'Block diagram of satellite attitude control: R(s) through K_r into a junction that subtracts K_θΘ(s), then a compensator K_c(s + π)/(s + 6π), the actuator K_a and the plant 1/(Js²), giving Θ(s).', 'Problem 16.6'],
        'p16.10': [360, 122, 'Block diagram of the Wright Flyer and pilot: commanded pitch Θ_c(s) into a junction that subtracts the actual pitch (visual feedback), giving error E(s); the pilot gain Λ gives canard position Δ(s); the aircraft transfer function Θ(s)/Δ(s) gives Θ(s).', 'Problem 16.10'],
        'p17.6': [380, 164, 'Block diagram of tape-drive speed control: E_in(s) into a junction, the amplifier-actuator K_a/(τ_a s + 1), the tape drive 1/(Js + c_θ) giving speed P(s), and feedback through the speed sensor K_p/(τ_p s + 1).', 'Problem 17.6'],
        'p17.7': [400, 153, 'Block diagram: In(s) into an outer junction with unity feedback from Out(s), then an inner junction whose feedback comes through K/[s(s + 2)] from the signal after the block 4/[(s + 1)(s + 3)], which is followed by an integrator 1/s giving Out(s).', 'Problem 17.7']
    });
    /* A homework problem, in book order (n counts up as the file goes), linked to its chapter's homework page. */
    let order = 0;
    const H = (num, it) => ({n: ++order, num, url: BU + CH[num.split('.')[0]] + '/' + HW[num.split('.')[0]], ...it});
    const deg = (label, v) => ({...bnum(label, v, '°'), abs: 0.2});
    const yesno = (label, ans) => bchoice(label, ['yes', 'no'], ans);
    const PI = Math.PI, TAU = 2 * PI, D = r => r * 180 / PI, G0 = 9.81;
    const C = {c: (re, im = 0) => ({re, im}), add: (a, b) => ({re: a.re + b.re, im: a.im + b.im}), sub: (a, b) => ({re: a.re - b.re, im: a.im - b.im}),
        mul: (a, b) => ({re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re}),
        div: (a, b) => { const d = b.re * b.re + b.im * b.im; return {re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d}; },
        abs: a => Math.hypot(a.re, a.im), arg: a => Math.atan2(a.im, a.re), j: w => ({re: 0, im: w})};
    /* Polynomials, highest power first: value at a complex point, and all roots (Durand–Kerner). */
    const peval = (p, z) => p.reduce((s, a) => C.add(C.mul(s, z), C.c(a)), C.c(0));
    const roots = p => { const a = p.map(x => x / p[0]); let z = Array.from({length: p.length - 1}, (_, k) => C.mul(C.c(0.4, 0.9), C.c(Math.cos(k), Math.sin(k))));
        for (let it = 0; it < 800; it++) z = z.map((zi, i) => { let den = C.c(1); z.forEach((zj, k) => { if (k !== i) den = C.mul(den, C.sub(zi, zj)); }); return C.sub(zi, C.div(peval(a, zi), den)); });
        return z; };
    const stable = p => roots(p).every(r => r.re < -1e-9);
    /* Bisection for a sign change of g on [lo, hi]. */
    const bisect = (g, lo, hi) => { let glo = g(lo); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2, gm = g(m); if ((gm < 0) === (glo < 0)) { lo = m; glo = gm; } else hi = m; } return (lo + hi) / 2; };
    /* Fourth-order Runge–Kutta for ẋ = f(t, x), recording every step: [{t, x}]. */
    const rk4 = (f, x0, T, dt) => { let x = x0.slice(), t = 0; const out = [{t, x}];
        while (t < T - 1e-12) { const k1 = f(t, x), k2 = f(t + dt / 2, x.map((v, i) => v + dt / 2 * k1[i])), k3 = f(t + dt / 2, x.map((v, i) => v + dt / 2 * k2[i])), k4 = f(t + dt, x.map((v, i) => v + dt * k3[i]));
            x = x.map((v, i) => v + dt / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])); t += dt; out.push({t, x}); }
        return out; };
    /* Step-response specifications measured on a simulated response y(t) with final value yf: first crossing of yf
       (interpolated), time and size of the first maximum. */
    const specs = (pts, yf) => { let tr = NaN, tp = NaN, yp = -Infinity;
        for (let i = 1; i < pts.length; i++) { const [a, b] = [pts[i - 1], pts[i]];
            if (isNaN(tr) && (a.y - yf) * (b.y - yf) <= 0 && b.y !== a.y) tr = a.t + (yf - a.y) / (b.y - a.y) * (b.t - a.t);
            if (b.y > yp) { yp = b.y; tp = b.t; } else if (!isNaN(tr) && b.y < yp - 1e-9 * Math.abs(yf)) break; }
        return {tr, tp, os: (yp - yf) / yf, yp}; };
    /* Simpson's rule on [a, b] with n (even) intervals. */
    const simpson = (g, a, b, n = 2000) => { const h = (b - a) / n; let s = g(a) + g(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * g(a + i * h); return s * h / 3; };
    /* Underdamped second-order step specifications from ζ and ωₙ (the book's section 9.8). */
    const spec2 = (z, wn) => { const wd = wn * Math.sqrt(1 - z * z); return {wd, tr: (PI - Math.acos(z)) / wd, tp: PI / wd, os: Math.exp(-z * PI / Math.sqrt(1 - z * z)), ts: 4 / (z * wn)}; };

    /* Steady-state harmonic of a simulated response: run ẋ = f(t, x) for whole periods of ω until past `settle`, then
       project y over one more period onto sin ωt and cos ωt. Returns the amplitude and the phase φ in degrees of
       y ≈ amp·sin(ωt + φ). */
    const harm = (f, x0, w, settle, y = x => x[0], n = 400) => { const T = TAU / w, k = Math.max(1, Math.ceil(settle / T)), pts = rk4(f, x0, (k + 1) * T, T / n).slice(-n - 1, -1);
        let as = 0, ac = 0; pts.forEach(p => { as += y(p.x) * Math.sin(w * p.t); ac += y(p.x) * Math.cos(w * p.t); }); as *= 2 / n; ac *= 2 / n;
        return {amp: Math.hypot(as, ac), ph: D(Math.atan2(ac, as))}; };

    /* ---- chapter 2 ---- */
    chapter('hallauer', {no: 2, title: 'Complex Numbers and Arithmetic, Laplace Transforms, and Partial-Fraction Expansion', url: chUrl(2), topic: 'signals', level: 1, from: FROM, minutes: '5–15 min',
        prereq: 'Complex numbers in rectangular and polar form, the Laplace transform of a derivative, and partial fractions.',
        idea: 'The Laplace transform turns a linear ODE into algebra: the response transform is a ratio of polynomials in s, partial fractions split it into simple terms, and each term transforms back to an exponential or a decaying sinusoid. Complex arithmetic, done with care over the quadrant of the angle, carries the work.'}, [
        H('2.2', {title: 'Complex quotients in two forms', text: T`Write each complex number in rectangular form, $z = \operatorname{Re}(z) + j\operatorname{Im}(z)$, and in polar form $re^{j\theta}$ with $\theta$ in degrees, $-180° \le \theta < 180°$: (a)–(d) $z_1 = \dfrac{0.7 - j2.4}{0.5 + j1.2}$ and (e)–(h) $z_2 = \dfrac{-10 + j5}{0.6 + j0.8}$.`,
            parts: [bnum('(a) Re $z_1$', -2.53 / 1.69), bnum('(b) Im $z_1$', -2.04 / 1.69), bnum('(c) $r_1$', 2.5 / 1.3), deg('(d) $\\theta_1$', -141.1185), bnum('(e) Re $z_2$', -2), bnum('(f) Im $z_2$', 11), bnum('(g) $r_2$', Math.sqrt(125)), deg('(h) $\\theta_2$', 100.3048)],
            hints: [T`For rectangular form, multiply top and bottom by the conjugate of the denominator: $(a + jb)(a - jb) = a^2 + b^2$.`, T`For polar form, divide the magnitudes and subtract the angles. Take each angle from the quadrant its real and imaginary parts put it in, not from $\tan^{-1}$ alone.`],
            steps: [T`(a), (b) $\dfrac{(0.7 - j2.4)(0.5 - j1.2)}{0.25 + 1.44} = \dfrac{0.35 - 2.88 - j(0.84 + 1.2)}{1.69} = -1.4970 - j1.2071$.`,
                T`(c) $r_1 = \dfrac{\sqrt{0.49 + 5.76}}{\sqrt{0.25 + 1.44}} = \dfrac{2.5}{1.3} = 1.9231$. (d) Both parts are negative, so $z_1$ is in the third quadrant: $\theta_1 = \tan^{-1}\dfrac{1.2071}{1.4970} - 180° = 38.88° - 180° = -141.12°$.`,
                T`(e), (f) The denominator has magnitude 1: $(-10 + j5)(0.6 - j0.8) = -6 + 4 + j(8 + 3) = -2 + j11$.`,
                T`(g) $r_2 = \sqrt{4 + 121} = 11.180$. (h) Second quadrant: $\theta_2 = 180° - \tan^{-1}5.5 = 180° - 79.70° = 100.30°$. A calculator's plain $\tan^{-1}(11/(-2)) = -79.70°$ is wrong by 180°.`],
            changes: 'Parts 2.2.3 and 2.2.4 of the book’s problem. Hints and worked steps added.',
            // polar form first (magnitudes divided, angles subtracted with atan2), then rectangular from polar
            verify: () => [[[0.7, -2.4], [0.5, 1.2]], [[-10, 5], [0.6, 0.8]]].flatMap(([n, d]) => { const r = Math.hypot(...n) / Math.hypot(...d); let th = Math.atan2(n[1], n[0]) - Math.atan2(d[1], d[0]);
                while (th < -PI) th += TAU; while (th >= PI) th -= TAU; return [r * Math.cos(th), r * Math.sin(th), r, D(th)]; })}),
        H('2.6', {level: 2, title: 'The second-order frequency-response function', text: T`The function $Z(\beta) = \dfrac{1}{(1 - \beta^2) + j2\zeta\beta}$ will be the frequency response of a second-order system, with $\beta$ the dimensionless forcing frequency and $\zeta$ the damping ratio. In polar form $Z = re^{j\theta}$, find with a calculator, $-180° \le \theta < 180°$, for $\zeta = 0.1$: $r$ and $\theta$ at (a), (b) $\beta = 0.5$, (c), (d) $\beta = 1$ and (e), (f) $\beta = 2$; and for $\zeta = 0$ at $\beta = 2$: (g) $r$ and (h) $\theta$. (For $\zeta = 0$, $r$ must still be positive, and $\theta$ is the limit as $\zeta$ falls to a tiny positive value.)`,
            parts: [bnum('(a) $r$, $\\beta = 0.5$', 1.32164), deg('(b) $\\theta$, $\\beta = 0.5$', -7.5946), bnum('(c) $r$, $\\beta = 1$', 5), deg('(d) $\\theta$, $\\beta = 1$', -90), bnum('(e) $r$, $\\beta = 2$', 0.330409), deg('(f) $\\theta$, $\\beta = 2$', -172.4054),
                bnum('(g) $r$, $\\zeta = 0$', 1 / 3), deg('(h) $\\theta$, $\\zeta = 0$', -180)],
            hints: [T`$r = 1/\sqrt{(1 - \beta^2)^2 + (2\zeta\beta)^2}$ and $\theta = -\angle\left[(1 - \beta^2) + j2\zeta\beta\right]$.`, T`The denominator always has a positive imaginary part, so it lies in the first or second quadrant and $\theta$ between $0°$ and $-180°$. Past $\beta = 1$ its real part is negative.`],
            steps: [T`(a), (b) $\beta = 0.5$: denominator $0.75 + j0.1$, $r = 1/0.75664 = 1.3216$, $\theta = -\tan^{-1}(0.1/0.75) = -7.59°$.`,
                T`(c), (d) $\beta = 1$: denominator $j0.2$, so $r = 5$ and $\theta = -90°$: resonance, where only damping limits the response.`,
                T`(e), (f) $\beta = 2$: denominator $-3 + j0.4$ in the second quadrant, angle $180° - 7.59° = 172.41°$; $r = 1/\sqrt{9.16} = 0.33041$, $\theta = -172.41°$.`,
                T`(g), (h) With $\zeta = 0$ the denominator is $-3 + j0^+$: $r = 1/3$ (not $-1/3$), angle $180°$, so $\theta = -180°$, inside the range $-180° \le \theta < 180°$. The response is exactly out of phase with the forcing.`],
            changes: 'Part 2.6.2 of the book’s table, at β = 0.5, 1 and 2, with ζ = 0.1 and 0 as the book suggests. Hints and worked steps added.',
            // complex division and atan2, as the book's MATLAB check with abs and angle; ζ = 0 as the book's tiny 1e-10
            verify: () => [[0.1, 0.5], [0.1, 1], [0.1, 2], [1e-10, 2]].flatMap(([z, b]) => { const Z = C.div(C.c(1), C.c(1 - b * b, 2 * z * b)); return [C.abs(Z), D(C.arg(Z))]; })}),
        H('2.9', {title: 'Partial fractions and the inverse transform', text: T`Expand $F(s) = \dfrac{2(s + 1)}{s(s + 3)(s + 4)} = \dfrac{A}{s} + \dfrac{B}{s + 3} + \dfrac{C}{s + 4}$. Find (a) $A$, (b) $B$ and (c) $C$, and (d) the inverse transform $f(t)$ at $t = 0.5$. (e) Where is the zero of $F(s)$?`,
            parts: [bnum('(a) $A$', 1 / 6), bnum('(b) $B$', 4 / 3), bnum('(c) $C$', -1.5), bnum('(d) $f(0.5)$', 1 / 6 + 4 / 3 * Math.exp(-1.5) - 1.5 * Math.exp(-2)), bnum('(e) Zero at $s =$', -1)],
            printed: [1 / 6, 4 / 3, -1.5, null, null],
            hints: [T`Cover-up rule: $A = sF(s)$ at $s = 0$, $B = (s + 3)F(s)$ at $s = -3$, $C = (s + 4)F(s)$ at $s = -4$.`, T`$\mathcal{L}^{-1}\left[\dfrac{1}{s + p}\right] = e^{-pt}$.`],
            steps: [T`(a) $A = \dfrac{2(1)}{(3)(4)} = \dfrac16$. (b) $B = \dfrac{2(-2)}{(-3)(1)} = \dfrac43$. (c) $C = \dfrac{2(-3)}{(-4)(-1)} = -\dfrac32$.`,
                T`So $f(t) = \dfrac16 + \dfrac43e^{-3t} - \dfrac32e^{-4t}$, $t \ge 0$, as the book's answer says.`,
                T`(d) $f(0.5) = 0.16667 + 1.33333(0.22313) - 1.5(0.13534) = 0.26117$.`, T`(e) The numerator vanishes at $s = -1$; the poles are $0$, $-3$ and $-4$. Check: $f(0) = 1/6 + 4/3 - 3/2 = 0$, as the initial-value theorem gives ($sF(s) \to 0$).`],
            changes: 'Part 2.9.2 of the book’s problem, whose printed answer the expansion matches; f(0.5) added here. Hints and worked steps added.',
            // coefficients by matching A(s+3)(s+4) + Bs(s+4) + Cs(s+3) = 2(s+1) at three points; f(0.5) by simulating the impulse response of the state-space form
            verify: () => { const ss = [1, 2, 5], [A, B, Cc] = NUM.solve(ss.map(s => [(s + 3) * (s + 4), s * (s + 4), s * (s + 3)]), ss.map(s => 2 * (s + 1)));
                const x = rk4((t, x) => [x[1], x[2], -12 * x[1] - 7 * x[2]], [0, 0, 1], 0.5, 1e-4).pop().x; return [A, B, Cc, 2 * x[0] + 2 * x[1], bisect(s => 2 * (s + 1), -3, 0)]; }}),
        H('2.12', {level: 2, title: 'First-order response to a sine', text: T`The first-order system $\dot x - ax = bu(t)$, $x(0) = x_0$, is driven by $u(t) = U\sin\omega t$, $t > 0$. Its solution by Laplace transform is $x(t) = x_0e^{at} + \dfrac{bU\omega}{\omega^2 + a^2}\left(e^{at} - \dfrac{a}{\omega}\sin\omega t - \cos\omega t\right)$. Take $a = -2\ \text{s}^{-1}$, $b = 3\ \text{s}^{-1}$, $U = 1$, $\omega = 4$ rad/s and $x_0 = 0.5$. Find (a) $x(0.5\ \text{s})$, and, once the exponentials have died away, (b) the amplitude of the steady sinusoid and (c) how far its phase lags the input, in degrees.`,
            parts: [bnum('(a) $x(0.5)$', 0.927145), bnum('(b) Amplitude', 3 / Math.sqrt(20)), deg('(c) Phase lag', 63.4349)],
            hints: [T`$e^{at} = e^{-1}$ at $t = 0.5$ s, and $\omega t = 2$ rad.`, T`The steady part is $\dfrac{bU}{\omega^2 + a^2}(-a\sin\omega t - \omega\cos\omega t)$; write $P\sin\omega t - Q\cos\omega t$ as $R\sin(\omega t - \phi)$ with $R = \sqrt{P^2 + Q^2}$ and $\tan\phi = Q/P$.`],
            steps: [T`$\dfrac{bU\omega}{\omega^2 + a^2} = \dfrac{12}{20} = 0.6$, and $-a/\omega = 0.5$.`, T`(a) $x(0.5) = 0.5(0.36788) + 0.6\left[0.36788 + 0.5\sin 2 - \cos 2\right] = 0.18394 + 0.6(0.36788 + 0.45465 + 0.41615) = 0.92715$.`,
                T`(b) The steady part is $0.15(2\sin 4t - 4\cos 4t)$: amplitude $0.15\sqrt{20} = 0.6708 = bU/\sqrt{\omega^2 + a^2}$.`, T`(c) $\phi = \tan^{-1}(4/2) = 63.43°$ of lag, the first-order lag $\tan^{-1}(\omega\tau)$ with $\tau = 1/|a| = 0.5$ s.`],
            changes: 'Part 2.12.1 of the book’s problem, whose answer is printed there, with values chosen here for a numerical check. Hints and worked steps added.',
            // integrate the ODE (Runge–Kutta), and find the steady sinusoid by projecting the simulated response onto sin and cos
            verify: () => { const f = (t, x) => [-2 * x[0] + 3 * Math.sin(4 * t)], h = harm(f, [0.5], 4, 20); return [rk4(f, [0.5], 0.5, 1e-4).pop().x[0], h.amp, -h.ph]; }}),
        H('2.15', {level: 3, title: 'A partial-fraction expansion with complex poles', text: T`Expand $F(s) = \dfrac{3s^3 - 2s^2 + s}{-2s^4 + 3s^3 + 4s^2 + 5s + 6}$ in partial fractions, $F(s) = \sum_k \dfrac{r_k}{s - p_k}$ (the book uses MATLAB's residue command). The denominator has a root at $s = -1$. Find (a) its positive real pole and (b) the residue there, (c) the residue at $s = -1$, and, for the complex pair, (d) the real part and (e) the positive imaginary part of the pole in the upper half-plane, and (f) the real part and (g) the imaginary part of its residue.`,
            parts: [bnum('(a) Real pole', 2.72136), bnum('(b) Its residue', -0.713361), bnum('(c) Residue at $-1$', -3 / 7), bnum('(d) Re $p$', -0.110678), bnum('(e) Im $p$', 1.04410), bnum('(f) Re $r$', -0.179034), bnum('(g) Im $r$', -0.106843)],
            hints: [T`Divide out $(s + 1)$: $-2s^4 + 3s^3 + 4s^2 + 5s + 6 = (s + 1)(-2s^3 + 5s^2 - s + 6)$. Find the cubic's real root by Newton's method, then divide it out to get a quadratic.`, T`For a simple pole, $r_k = N(p_k)/D'(p_k)$ with $D'(s) = -8s^3 + 9s^2 + 8s + 5$.`],
            steps: [T`(a) The cubic $-2s^3 + 5s^2 - s + 6$ is $+6$ at $s = 0$ and $-6$ at $s = 3$; Newton's method gives $s = 2.72136$. Dividing it out leaves $-2(s^2 + 0.22136s + 1.10239)$.`,
                T`(d), (e) $s = -0.11068 \pm j\sqrt{1.10239 - 0.01225} = -0.11068 \pm j1.04410$.`,
                T`(c) $N(-1) = -3 - 2 - 1 = -6$ and $D'(-1) = 8 + 9 - 8 + 5 = 14$: $r = -3/7 = -0.42857$. (b) At $2.72136$: $N = 48.371$, $D' = -67.807$, $r = -0.71336$.`,
                T`(f), (g) At the upper complex pole $N/D'$ gives $r = -0.17903 - j0.10684$; the lower pole's residue is its conjugate. The four residues sum to $-1.5$, the ratio of the leading coefficients $3/(-2)$, a check that holds whenever the denominator is one degree higher.`],
            changes: 'The book’s problem, asked for the numbers its MATLAB session would show. Hints and worked steps added.',
            // poles as numerical roots of the quartic; residues by the cover-up product −2∏(p − q) instead of D′(p)
            verify: () => { const P = roots([-2, 3, 4, 5, 6]), res = p => { let d = C.c(-2); P.forEach(q => { if (q !== p) d = C.mul(d, C.sub(p, q)); }); return C.div(peval([3, -2, 1, 0], p), d); };
                const real = P.filter(p => Math.abs(p.im) < 1e-8), pr = real.find(p => p.re > 0), pm = real.find(p => p.re < 0), pc = P.find(p => p.im > 1e-8);
                return [pr.re, res(pr).re, res(pm).re, pc.re, pc.im, res(pc).re, res(pc).im]; }})
    ]);

    /* ---- chapter 4 ---- */
    chapter('hallauer', {no: 4, title: 'Frequency Response of First Order Systems, Transfer Functions, and General Method for Derivation of Frequency Response', url: chUrl(4), topic: 'signals', level: 1, from: FROM, minutes: '5–15 min',
        prereq: 'The first-order ODE, complex numbers, and the transfer function TF(s).',
        idea: 'Driven by a sinusoid, a stable LTI system settles to a sinusoid of the same frequency; the complex frequency-response function FRF(ω) = TF(jω) gives its magnitude ratio and phase. For a first-order low-pass system the break frequency 1/(2πτ) separates the flat region from the roll-off.'}, [
        H('4.3', {title: 'A first-order low-pass filter', text: T`A first-order low-pass filter has $\tau_1\dot x_o + x_o = x_i(t)$, so $FRF(\omega) = \dfrac{1}{1 + j\omega\tau_1}$, with $\tau_1 = 0.0145$ s. Find (a) the break frequency $f_b = 1/(2\pi\tau_1)$ and, at $f = 30$ Hz, (b) the magnitude ratio and (c) the phase.`,
            parts: [bnum('(a) $f_b$', 1 / (TAU * 0.0145), 'Hz'), bnum('(b) Magnitude ratio', 0.34360), deg('(c) Phase', -69.900)],
            hints: [T`$\omega = 2\pi f$.`, T`$|1/(1 + jx)| = 1/\sqrt{1 + x^2}$ and $\angle = -\tan^{-1}x$.`],
            steps: [T`(a) $f_b = 1/(2\pi \times 0.0145) = 10.976$ Hz.`, T`At 30 Hz, $\omega\tau_1 = 2\pi(30)(0.0145) = 2.7332$ ($f/f_b = 2.733$).`,
                T`(b) $1/\sqrt{1 + 7.4703} = 0.3436$. (c) $-\tan^{-1}2.7332 = -69.90°$: well above the break, so the output is small and lags by most of $90°$.`],
            changes: 'Parts 4.3.1 and 4.3.2 of the book’s problem, with its values; the MATLAB graph is left out. Hints and worked steps added.',
            // the break frequency where |FRF| = 1/√2 by bisection; magnitude and phase from the simulated steady state of the ODE
            verify: () => { const t1 = 0.0145, h = harm((t, x) => [(Math.sin(TAU * 30 * t) - x[0]) / t1], [0], TAU * 30, 0.3);
                return [bisect(f => C.abs(C.div(C.c(1), C.c(1, TAU * f * t1))) - Math.SQRT1_2, 1, 100), h.amp, h.ph]; }})
    ]);

    /* ---- chapter 5 ---- */
    chapter('hallauer', {no: 5, title: 'Basic Electrical Components and Circuits', url: chUrl(5), topic: 'electronics', level: 1, from: FROM, minutes: '5–15 min',
        prereq: 'Ohm’s law, the capacitor law i = C de/dt, Kirchhoff’s current law, and the ideal op-amp.',
        idea: 'An ideal op-amp with negative feedback draws no input current and holds its two inputs at the same voltage. With those two rules, current continuity at the inverting input gives the gain of amplifiers, summers, integrators and controllers, and an RC network gives first-order filters.'}, [
        H('5.4', {topic: 'circuits', title: 'An RC high-pass filter', figs: ['p5.4'], text: T`The circuit (figure) is a first-order RC high-pass filter, $\dot e_o + e_o/\tau_1 = \dot e_i$ with $\tau_1 = RC$, $R = 40$ kΩ and $C = 0.25$ µF. Its magnitude ratio is $E_o/E_i = \omega\tau_1/\sqrt{1 + (\omega\tau_1)^2}$. Find (a) the break frequency $f_b = 1/(2\pi\tau_1)$, the magnitude ratio at (b) $f = 0.1f_b$, (c) $f = f_b$ and (d) $f = 10f_b$, and (e) the phase of $e_o$ relative to $e_i$ at $f_b$. Then the input is a ramp, $e_i = e_r(t/t_r)$ for $t \ge 0$, with $e_r = 2$ V, $t_r = 0.05$ s and $e_o(0) = 0$. Find (f) the value $e_o$ settles to and (g) $e_o$ at $t = 0.01$ s.`,
            parts: [bnum('(a) $f_b$', 1 / (TAU * 0.01), 'Hz'), bnum('(b) At $0.1f_b$', 0.1 / Math.sqrt(1.01)), bnum('(c) At $f_b$', Math.SQRT1_2), bnum('(d) At $10f_b$', 10 / Math.sqrt(101)), deg('(e) Phase at $f_b$', 45), bnum('(f) Final $e_o$', 0.4, 'V'), bnum('(g) $e_o(0.01\\ \\text{s})$', 0.4 * (1 - Math.exp(-1)), 'V')],
            hints: [T`$\tau_1 = (40\times10^3)(0.25\times10^{-6}) = 0.01$ s, and $\omega\tau_1 = f/f_b$.`, T`The ramp's derivative is a step of $e_r/t_r$, so $e_o$ is a first-order step response: $e_o = (e_r/t_r)\tau_1(1 - e^{-t/\tau_1})$.`],
            steps: [T`(a) $f_b = 1/(2\pi \times 0.01) = 15.915$ Hz.`, T`(b) $0.1/\sqrt{1.01} = 0.0995$. (c) $1/\sqrt2 = 0.7071$. (d) $10/\sqrt{101} = 0.9950$: low frequencies are blocked, high ones pass.`,
                T`(e) $FRF = \dfrac{j\omega\tau_1}{1 + j\omega\tau_1}$: $90° - \tan^{-1}1 = +45°$. The high-pass output leads.`,
                T`(f) $(2/0.05)(0.01) = 0.4$ V: the capacitor passes a steady current $C\,de_i/dt = 10$ µA, which makes $0.4$ V across $R$. (g) $0.4(1 - e^{-1}) = 0.2528$ V.`],
            changes: 'Parts 5.4.2 and 5.4.3 of the book’s problem, with its R and C and the ramp values chosen here; the derivations are left out. Hints and worked steps added.',
            // the divider R/(R + Z_C) with complex impedances; the ramp response by integrating the capacitor-current equation
            verify: () => { const R = 40e3, Cc = 0.25e-6, div = f => C.div(C.c(R), C.add(C.c(R), C.div(C.c(1), C.j(TAU * f * Cc)))), fb = bisect(f => C.abs(div(f)) - Math.SQRT1_2, 1, 100);
                const ramp = (T) => rk4((t, x) => [40 - x[0] / (R * Cc)], [0], T, 1e-5).pop().x[0];
                return [fb, C.abs(div(0.1 * fb)), C.abs(div(fb)), C.abs(div(10 * fb)), D(C.arg(div(fb))), ramp(0.2), ramp(0.01)]; }}),
        H('5.6', {title: 'An op-amp integrator', figs: ['p5.6'], text: T`The op-amp circuit (figure) is an integrator, with $R = 100$ kΩ and $C = 0.1$ µF and no initial charge on the capacitor. Its transfer function is $TF(s) = -\dfrac{1}{RCs}$. (a) A constant 2 V is applied at the input for 5 ms. What is $e_o$ then? A 1 V sinusoid at 100 Hz is applied instead. Find (b) the amplitude of the sinusoidal part of $e_o$ and (c) its phase relative to the input.`,
            parts: [bnum('(a) $e_o$', -1, 'V'), bnum('(b) Amplitude', 1 / (TAU * 100 * 0.01), 'V'), deg('(c) Phase', 90)],
            hints: [T`The inverting input is a virtual ground: the input current $e_i/R$ all flows into the capacitor, so $C\dot e_o = -e_i/R$.`, T`$TF(j\omega) = -\dfrac{1}{j\omega RC} = \dfrac{j}{\omega RC}$.`],
            steps: [T`$RC = (100\times10^3)(0.1\times10^{-6}) = 0.01$ s, so $e_o = -\dfrac{1}{0.01}\int_0^t e_i\,dt$.`, T`(a) $-100 \times 2 \times 0.005 = -1$ V.`,
                T`(b) $1/(2\pi \times 100 \times 0.01) = 0.159$ V. (c) $j/(\omega RC)$ has angle $+90°$: the output is a cosine when the input is a sine. (The integral also leaves a constant offset, which depends on when the sine starts.)`],
            changes: 'The book asks for the transfer function; here it is given, and the problem asks for the output it predicts, with values chosen here. Hints and worked steps added.',
            // integrate the capacitor equation C·ė_o = −e_i/R in time; the sinusoid's amplitude and phase by projection
            verify: () => { const RC = 0.01, h = harm((t, x) => [-Math.sin(TAU * 100 * t) / RC], [0], TAU * 100, 0);
                return [rk4((t, x) => [-2 / RC], [0], 0.005, 1e-5).pop().x[0], h.amp, h.ph]; }}),
        H('5.7', {title: 'A summing amplifier', figs: ['p5.7'], text: T`For the summing inverting amplifier (figure), $R_1 = 10$ kΩ, $R_2 = 20$ kΩ and $R_f = 40$ kΩ, with $e_1 = 0.5$ V and $e_2 = -1.5$ V. Find (a) $e_o$ and (b) the current in $R_f$, toward the output, in mA. (c) What value of $e_2$ would make $e_o = 0$?`,
            parts: [bnum('(a) $e_o$', 1, 'V'), bnum('(b) Current in $R_f$', -0.025, 'mA'), bnum('(c) $e_2$', -1, 'V')],
            hints: [T`At the virtual ground the currents $e_1/R_1$ and $e_2/R_2$ arrive and leave through $R_f$.`, T`$e_o = -R_f\left(\dfrac{e_1}{R_1} + \dfrac{e_2}{R_2}\right)$.`],
            steps: [T`$e_1/R_1 = 0.05$ mA and $e_2/R_2 = -0.075$ mA.`, T`(b) Together $-0.025$ mA flows through $R_f$ toward the output: that is, $0.025$ mA from the output to the inverting input.`,
                T`(a) $e_o = 0 - (40)(-0.025) = +1$ V (kΩ times mA gives V). (c) $e_2/R_2 = -e_1/R_1$: $e_2 = -0.5 \times 20/10 = -1$ V.`],
            changes: 'The book asks for the derivation; here it asks for numbers, with values chosen here. Hints and worked steps added.',
            // nodal analysis with a finite op-amp gain of 10⁷: unknowns v₋ and e_o
            verify: () => { const A = 1e7, sol = e2 => NUM.solve([[-(1 / 10 + 1 / 20 + 1 / 40), 1 / 40], [A, 1]], [-(0.5 / 10 + e2 / 20), 0]); const [v, eo] = sol(-1.5);
                return [eo, (v - eo) / 40, bisect(e2 => sol(e2)[1], -3, 0)]; }}),
        H('5.8', {title: 'A non-inverting amplifier', figs: ['p5.8'], text: T`For the non-inverting amplifier (figure), $e_i = 1.6$ V, $R_1 = 5$ kΩ and $R_2 = 15$ kΩ. With the current directions the figure's arrows show ($i_1$ through $R_1$ from ground toward the inverting input, $i_{in}$ into that input, $i_2$ through $R_2$ from the inverting input toward the output), find (a) $e_{in}$, (b) $i_{in}$, (c) $i_1$, (d) $i_2$ and (e) $e_o$.`,
            parts: [bnum('(a) $e_{in}$', 1.6, 'V'), bnum('(b) $i_{in}$', 0, 'mA'), bnum('(c) $i_1$', -0.32, 'mA'), bnum('(d) $i_2$', -0.32, 'mA'), bnum('(e) $e_o$', 6.4, 'V')],
            hints: [T`The ideal op-amp holds its two inputs equal and draws no current.`, T`Current continuity at the inverting input: $i_1 = i_{in} + i_2$.`],
            steps: [T`(a) $e_{in} = e_i = 1.6$ V. (b) $i_{in} = 0$.`, T`(c) $i_1 = (0 - 1.6)/5 = -0.32$ mA: the current actually flows from the inverting input to ground.`,
                T`(d) $i_2 = i_1 = -0.32$ mA, so it flows from the output to the inverting input. (e) $e_o = e_{in} - i_2R_2 = 1.6 + 0.32 \times 15 = 6.4$ V $= (1 + R_2/R_1)e_i$.`],
            changes: 'Part 5.8.2 of the book’s problem, with its values. Hints and worked steps added.',
            // nodal analysis with a finite op-amp gain of 10⁷ and no input current
            verify: () => { const A = 1e7, [v, eo] = NUM.solve([[-(1 / 5 + 1 / 15), 1 / 15], [A, 1]], [0, A * 1.6]); return [v, 0, (0 - v) / 5, (v - eo) / 15, eo]; }}),
        H('5.9', {level: 2, title: 'A coefficient-setting potentiometer', figs: ['p5.9'], text: T`An inverting amplifier (input resistor $R_i$, feedback resistor $R_f$) is fed from the wiper of a potentiometer (figure): a portion $\alpha R_p$ lies between $e_i$ and the wiper voltage $e_{im}$, and the rest, $(1 - \alpha)R_p$, between the wiper and ground. Take $R_p = 10$ kΩ, $R_i = 20$ kΩ, $R_f = 100$ kΩ and $\alpha = 0.3$. Including the current that $R_i$ draws from the wiper, find (a) $e_{im}/e_i$ and (b) the gain $e_o/e_i$. (c) What would the gain be if $R_i$ drew no current from the pot? (d) For what $\alpha$ is the gain $-2.5$?`,
            parts: [bnum('(a) $e_{im}/e_i$', 0.7 / 1.105), bnum('(b) $e_o/e_i$', -3.5 / 1.105), bnum('(c) Unloaded gain', -3.5), bnum('(d) $\\alpha$', (5 - Math.sqrt(17)) / 2)],
            hints: [T`The amplifier's inverting input is a virtual ground, so $R_i$ hangs from the wiper to ground, in parallel with $(1 - \alpha)R_p$.`, T`The book's result: $\dfrac{e_{im}}{e_i} = \dfrac{1 - \alpha}{1 + \alpha(1 - \alpha)R_p/R_i}$ and $\dfrac{e_o}{e_i} = -\dfrac{R_f}{R_i}\dfrac{e_{im}}{e_i}$.`],
            steps: [T`(a) $(1 - \alpha)R_p \parallel R_i = 7\parallel20 = 5.1852$ kΩ, and the divider gives $5.1852/(3 + 5.1852) = 0.63348$. The formula agrees: $0.7/(1 + 0.21 \times 0.5) = 0.7/1.105$.`,
                T`(b) $-5 \times 0.63348 = -3.1674$.`, T`(c) Without loading the pot divides by $1 - \alpha = 0.7$: $-3.5$, so loading costs about 10 %.`,
                T`(d) $\dfrac{5(1 - \alpha)}{1 + 0.5\alpha(1 - \alpha)} = 2.5$ gives $\alpha^2 - 5\alpha + 2 = 0$, so $\alpha = (5 - \sqrt{17})/2 = 0.4384$ (the other root is above 1).`],
            changes: 'The book asks for the derivation of these formulas; here it asks for numbers, with values chosen here. Hints and worked steps added.',
            // nodal analysis of the whole circuit (wiper, inverting input, output) with a finite op-amp gain
            verify: () => { const A = 1e7, Rp = 10, Ri = 20, Rf = 100, sol = a => NUM.solve([[-(1 / (a * Rp) + 1 / ((1 - a) * Rp) + 1 / Ri), 1 / Ri, 0], [1 / Ri, -(1 / Ri + 1 / Rf), 1 / Rf], [0, A, 1]], [-1 / (a * Rp), 0, 0]);
                const [vm, , eo] = sol(0.3); return [vm, eo, -0.7 * Rf / Ri, bisect(a => sol(a)[2] + 2.5, 0.05, 0.95)]; }}),
        H('5.10', {level: 2, title: 'An analog computer for a first-order ODE', figs: ['p5.10'], text: T`In the two-stage circuit (figure) the first stage gives $\dot e_m + \dfrac{1}{R_2C}e_m = -\dfrac{1}{R_1C}e_i$ and the second $e_o = -\dfrac{R_4}{R_3}e_m$, so $\dot e_o + \dfrac{1}{\tau_1}e_o = be_i$: an analog computer for the standard first-order ODE. Take $R_1 = 10$ kΩ, $R_2 = 100$ kΩ, $C = 1$ µF, $R_3 = 10$ kΩ and $R_4 = 20$ kΩ. Find (a) $\tau_1$ and (b) $b$. A step $e_i = 0.5$ V is applied at $t = 0$ with the capacitor uncharged. Find (c) the final $e_m$, (d) the final $e_o$ and (e) $e_o$ at $t = 0.1$ s.`,
            parts: [bnum('(a) $\\tau_1$', 0.1, 's'), bnum('(b) $b$', 200, 's⁻¹'), bnum('(c) Final $e_m$', -5, 'V'), bnum('(d) Final $e_o$', 10, 'V'), bnum('(e) $e_o(0.1\\ \\text{s})$', 10 * (1 - Math.exp(-1)), 'V')],
            hints: [T`$\tau_1 = R_2C$ and $b = \dfrac{R_4}{R_3}\dfrac{1}{R_1C}$.`, T`In the steady state the capacitor carries no current, so the first stage is an inverting amplifier with gain $-R_2/R_1$.`],
            steps: [T`(a) $\tau_1 = (100\times10^3)(10^{-6}) = 0.1$ s. (b) $b = 2/(10^4 \times 10^{-6}) = 200\ \text{s}^{-1}$.`, T`(c) $e_m \to -(100/10)(0.5) = -5$ V. (d) $e_o \to -2(-5) = 10$ V $= b\tau_1e_i$.`,
                T`(e) $e_o = 10(1 - e^{-t/\tau_1})$, so at $t = \tau_1$: $10(0.6321) = 6.321$ V.`],
            changes: 'The book asks for the derivation of these ODEs; here they are given, and the problem asks for numbers, with values chosen here. Hints and worked steps added.',
            // integrate the first stage's node equation C·ė_m = −(e_i/R₁ + e_m/R₂) in time; τ₁ and b read off the simulated output
            verify: () => { const R1 = 1e4, R2 = 1e5, Cc = 1e-6, run = T => rk4((t, x) => [-(0.5 / R1 + x[0] / R2) / Cc], [0], T, 1e-4).pop().x[0], eo = T => -2 * run(T);
                const fin = eo(3), tau = -0.05 / Math.log(1 - eo(0.05) / fin); return [tau, fin / (tau * 0.5), run(3), fin, eo(0.1)]; }}),
        H('5.11', {level: 2, title: 'An op-amp PI controller', figs: ['p5.11'], text: T`The two-stage circuit (figure) is a proportional-integral (PI) controller: $\dot w = \dfrac{R_3C_1}{R_2C_2}\left(\dot e_e + \dfrac{1}{R_1C_1}e_e\right)$, so $TF(s) = P\left(1 + \dfrac{1}{\tau_is}\right)$. Take $R_1 = 1$ MΩ, $C_1 = 1$ µF, $C_2 = 0.5$ µF, $R_2 = 10$ kΩ and $R_3 = 20$ kΩ. Find (a) the proportional gain $P$ and (b) the integral time $\tau_i$. A step $e_e = 0.1$ V is applied at $t = 0$ with both capacitors uncharged. Find (c) $w$ just after the step and (d) $w$ at $t = 2$ s.`,
            parts: [bnum('(a) $P$', 4), bnum('(b) $\\tau_i$', 1, 's'), bnum('(c) $w(0^+)$', 0.4, 'V'), bnum('(d) $w(2\\ \\text{s})$', 1.2, 'V')],
            hints: [T`Match $\dfrac{R_3C_1}{R_2C_2}\left(1 + \dfrac{1}{R_1C_1s}\right)$ with $P\left(1 + \dfrac{1}{\tau_is}\right)$.`, T`The step response of $P(1 + 1/(\tau_is))$ is $P\,e_e(1 + t/\tau_i)$: a jump, then a ramp.`],
            steps: [T`(a) $P = \dfrac{(20)(1)}{(10)(0.5)} = 4$. (b) $\tau_i = R_1C_1 = (10^6)(10^{-6}) = 1$ s.`,
                T`(c) At the step, $C_1$ passes a charge $C_1(0.1) = 0.1$ µC into $C_2$, so $e_m$ jumps to $-0.2$ V and $w = -2e_m = 0.4$ V $= P\,e_e$.`,
                T`(d) Then $R_1$ carries a steady $0.1$ µA into $C_2$, ramping $e_m$ by $-0.2$ V/s: $w = 0.4(1 + t)$, $1.2$ V at 2 s.`],
            changes: 'The book asks for the derivation of the ODE and transfer function; here they are given, and the problem asks for numbers, with values chosen here. Hints and worked steps added.',
            // charge balance at the virtual ground: C₁'s charge jumps into C₂, then e_e/R₁ integrates on C₂ (Runge–Kutta)
            verify: () => { const R1 = 1e6, C1 = 1e-6, C2 = 0.5e-6, k = 20 / 10, em0 = -C1 * 0.1 / C2, em2 = rk4((t, x) => [-(0.1 / R1) / C2], [em0], 2, 1e-3).pop().x[0];
                const P = -k * em0 / 0.1; return [P, 2 / (-k * em2 / (P * 0.1) - 1), -k * em0, -k * em2]; }})
    ]);

    /* ---- chapter 6 ---- */
    chapter('hallauer', {no: 6, title: 'General Time Response of First Order Systems by Application of the Convolution Integral', url: chUrl(6), topic: 'signals', level: 2, from: FROM, minutes: '10–20 min',
        prereq: 'The first-order ODE, its step response, and the convolution integral.',
        idea: 'The response of ẋ + x/τ₁ = bu(t) from rest is the convolution x(t) = ∫₀ᵗ e^{−(t−σ)/τ₁} b u(σ) dσ. Evaluated piece by piece it gives pulse and ramp responses; evaluated step by step with u held constant it gives the recurrence x_n = φx_{n−1} + γu_{n−1}, exact for a constant input and a little late for a varying one.'}, [
        H('6.2', {title: 'Response to a flat pulse', text: T`The system $\dot x + x/\tau_1 = bu(t)$, $x(0) = 0$, receives a flat pulse $u = U$ for $0 < t < t_d$ and $u = 0$ afterwards. By the convolution integral, $x = bU\tau_1(1 - e^{-t/\tau_1})$ for $0 \le t \le t_d$ and $x = bU\tau_1(e^{-(t - t_d)/\tau_1} - e^{-t/\tau_1})$ for $t \ge t_d$. Take $\tau_1 = 2$ s, $b = 0.5\ \text{s}^{-1}$, $U = 4$ and $t_d = 1$ s. Find (a) $x(t_d)$ and (b) $x(3\ \text{s})$. For a pulse with $t_d = \tau_1$, find the dimensionless response $x/(bU\tau_1)$ (c) at its peak and (d) at $t = 5\tau_1$.`,
            parts: [bnum('(a) $x(t_d)$', 4 * (1 - Math.exp(-0.5))), bnum('(b) $x(3\\ \\text{s})$', 4 * (Math.exp(-1) - Math.exp(-1.5))), bnum('(c) Peak', 1 - Math.exp(-1)), bnum('(d) At $5\\tau_1$', Math.exp(-4) - Math.exp(-5))],
            hints: [T`$bU\tau_1 = 4$.`, T`The response rises while the pulse lasts and only decays afterwards, so the peak is at $t = t_d$.`],
            steps: [T`(a) $4(1 - e^{-0.5}) = 4(0.39347) = 1.5739$.`, T`(b) $4(e^{-1} - e^{-1.5}) = 4(0.36788 - 0.22313) = 0.5790$; equally $1.5739\,e^{-2/2}$, a free decay from $x(t_d)$.`,
                T`(c) $1 - e^{-1} = 0.6321$ at $t = \tau_1$. (d) $e^{-4} - e^{-5} = 0.01158$: four time constants after the pulse, under 2 % of the peak remains.`],
            changes: 'Parts 6.2.1 and 6.2.2 of the book’s problem: its printed answer, evaluated with values chosen here, and the numbers its sketch would show. Hints and worked steps added.',
            // the convolution integral evaluated numerically (Simpson), split at the end of the pulse
            verify: () => { const conv = (t, tau, b, U, td) => simpson(s => Math.exp(-(t - s) / tau) * b * U, 0, Math.min(t, td));
                return [conv(1, 2, 0.5, 4, 1), conv(3, 2, 0.5, 4, 1), conv(1, 1, 1, 1, 1), conv(5, 1, 1, 1, 1)]; }}),
        H('6.6', {level: 3, title: 'A declining ramp, exactly and by recurrence', text: T`The system $\dot x + x/\tau_1 = bu(t)$, $x(0) = 0$, is driven by a declining ramp $u = c(t_z - t)$, with $\tau_1 = 2.5$ s, $t_z = 10$ s, $b = 3.5$ and $c = 1$ (consistent units). The convolution integral gives exactly $x(t) = bc\tau_1\left[(t_z + \tau_1)(1 - e^{-t/\tau_1}) - t\right]$. Find (a) $x(5\ \text{s})$, (b) the time of the largest $x$, (c) that largest value and (d) $x(10\ \text{s})$. The book's recurrence (6.5.5), $x_n = \phi x_{n-1} + \gamma u_{n-1}$ with $\phi = e^{a\Delta t}$, $\gamma = (\phi - 1)b/a$ and $a = -1/\tau_1$, holds $u$ constant over each step at its value at the start. Find $x(5\ \text{s})$ from it with (e) $\Delta t = 0.5$ s and (f) $\Delta t = 0.25$ s.`,
            parts: [bnum('(a) $x(5)$', 50.8227), bnum('(b) $t$ at maximum', 2.5 * Math.log(5), 's'), bnum('(c) $x_{max}$', 52.2935), bnum('(d) $x(10)$', 19.8717), bnum('(e) $\\Delta t = 0.5$', 52.7772), bnum('(f) $\\Delta t = 0.25$', 51.7842)],
            hints: [T`$bc\tau_1 = 8.75$ and $t_z + \tau_1 = 12.5$. The maximum is where $\dot x = 0$: $(t_z + \tau_1)e^{-t/\tau_1}/\tau_1 = 1$.`, T`With $\Delta t = 0.5$: $\phi = e^{-0.2} = 0.81873$ and $\gamma = (\phi - 1)(3.5)/(-0.4) = 1.58611$; ten steps reach $t = 5$ s.`],
            steps: [T`(a) $8.75\left[12.5(1 - e^{-2}) - 5\right] = 8.75(10.8083 - 5) = 50.823$.`, T`(b) $t = \tau_1\ln\dfrac{t_z + \tau_1}{\tau_1} = 2.5\ln5 = 4.024$ s, before the input reaches zero at 10 s: the input is falling, and $x$ turns when it falls below $x/(b\tau_1)$. (c) $8.75(12.5 \times 0.8 - 4.024) = 52.29$.`,
                T`(d) $8.75\left[12.5(1 - e^{-4}) - 10\right] = 19.87$, still positive when the input crosses zero.`,
                T`(e) The recurrence gives $52.777$, 3.8 % high: holding $u$ at the start of each step over-feeds a falling input, a lag of about $\Delta t/2$. (f) Halving the step halves the error: $51.784$, 1.9 % high.`,
                T`The book suggests a refinement (its Problem 6.5) in which $u$ varies linearly over each step; for a ramp that recurrence is exact at any $\Delta t$.`],
            changes: 'Parts 6.6.1 and 6.6.2 of the book’s problem, with its values; it asks for MATLAB graphs, and here the numbers they would show. Hints and worked steps added.',
            // the ODE integrated (Runge–Kutta), its maximum found on a fine grid; the recurrence checked against Runge–Kutta with u held at each step's start
            verify: () => { const f = (t, x) => [-x[0] / 2.5 + 3.5 * (10 - t)], pts = rk4(f, [0], 10, 1e-3), at = T => pts[Math.round(T / 1e-3)].x[0];
                let best = pts[0]; pts.forEach(p => { if (p.x[0] > best.x[0]) best = p; });
                const stair = dt => { let x = [0]; for (let n = 0; n * dt < 5 - 1e-9; n++) { const u = 10 - n * dt; x = rk4((t, y) => [-y[0] / 2.5 + 3.5 * u], x, dt, dt / 50).pop().x; } return x[0]; };
                return [at(5), best.t, best.x[0], at(10), stair(0.5), stair(0.25)]; }})
    ]);

    /* ---- chapter 8 ---- */
    chapter('hallauer', {no: 8, title: 'Pulse Inputs, Dirac Delta Function, Impulse Response, Initial Value Theorem, Convolution Sum', url: chUrl(8), topic: 'signals', level: 2, from: FROM, minutes: '10–20 min',
        prereq: 'First- and second-order step responses, the flat pulse, and the convolution integral.',
        idea: 'A pulse much shorter than the system’s time scale acts like an ideal impulse of the same area I = ∫u dt. The impulse response is far easier to compute, and once the real pulse has ended the two responses differ only by a constant factor close to 1.'}, [
        H('8.3', {title: 'A short force pulse on a mass and spring', text: T`An undamped mass and spring, $m = 8.03$ kg and $k = 317$ N/m, at rest in static equilibrium, is hit by a flat force pulse of $F = 4.50$ N lasting $t_d = 0.05$ s. Its displacement is $y = \dfrac{F}{k}\left[(1 - \cos\omega_nt)H(t) - (1 - \cos\omega_n(t - t_d))H(t - t_d)\right]$. Find (a) the natural frequency in Hz and (b) the impulse $I_F$ of the pulse. Find the amplitude of the vibration after the pulse, in mm, (c) for an ideal impulse $I_F$, $y = \dfrac{I_F}{m\omega_n}\sin\omega_nt$, and (d) for the real pulse. (e) What is $y$, in mm, when the pulse ends?`,
            parts: [bnum('(a) $f_n$', 1.000, 'Hz'), bnum('(b) $I_F$', 0.225, 'N·s'), bnum('(c) Ideal amplitude', 4.45959, 'mm'), bnum('(d) Real amplitude', 4.44128, 'mm'), bnum('(e) $y(t_d)$', 0.694756, 'mm')],
            hints: [T`$\omega_n = \sqrt{k/m}$ and $I_F = Ft_d$.`, T`After the pulse $y = \dfrac{F}{k}\left[\cos\omega_n(t - t_d) - \cos\omega_nt\right]$, whose amplitude is $\dfrac{F}{k}\,2\sin\dfrac{\omega_nt_d}{2}$.`],
            steps: [T`(a) $\omega_n = \sqrt{317/8.03} = 6.2831$ rad/s: $f_n = 1.000$ Hz, a 1 s period, 20 times the pulse. (b) $I_F = 4.50 \times 0.05 = 0.225$ N·s.`,
                T`(c) $0.225/(8.03 \times 6.2831) = 4.4596$ mm.`, T`(d) $\omega_nt_d = 0.31416$ rad; $F/k = 14.196$ mm, so $14.196 \times 2\sin(0.15708) = 4.4413$ mm, 0.4 % below the ideal.`,
                T`(e) $14.196(1 - \cos0.31416) = 0.6948$ mm: while the force acts the mass has barely moved, as the impulse idealization assumes.`],
            changes: 'The book’s problem, with its values; it asks for a proof and MATLAB graphs, and here for the numbers they would show. Hints and worked steps added.',
            // integrate m·ÿ + k·y = f(t) through the pulse, then on without force, and read the amplitude as the largest |y| over a period; the ideal case from an initial velocity I_F/m
            verify: () => { const m = 8.03, k = 317, F = 4.5, td = 0.05, f = Fo => (t, x) => [x[1], (Fo - k * x[0]) / m], amp = x0 => Math.max(...rk4(f(0), x0, 1.2, 1e-4).map(q => Math.abs(q.x[0])));
                const end = rk4(f(F), [0, 0], td, 1e-5).pop().x; return [Math.sqrt(k / m) / TAU, F * td, 1e3 * amp([0, F * td / m]), 1e3 * amp(end), 1e3 * end[0]]; }}),
        H('8.5', {title: 'Ideal impulse against a real pulse', text: T`The system $\dot x + x/\tau_1 = bu(t)$, $x(0) = 0$, has unit-impulse response $h(t) = be^{-t/\tau_1}$, so an ideal impulse $u = I_U\delta(t)$ gives $x/(bI_U) = e^{-t/\tau_1}$. A real flat pulse of the same area lasts $t_d = 0.2\tau_1$ (height $I_U/t_d$). Find $x/(bI_U)$ (a) for the ideal impulse and (b) for the real pulse at $t = t_d$, and (c) for the ideal impulse and (d) for the real pulse at $t = \tau_1$. (e) For $t \ge t_d$ the ratio of the real to the ideal response is constant. What is it?`,
            parts: [bnum('(a) Ideal at $t_d$', Math.exp(-0.2)), bnum('(b) Real at $t_d$', 5 * (1 - Math.exp(-0.2))), bnum('(c) Ideal at $\\tau_1$', Math.exp(-1)), bnum('(d) Real at $\\tau_1$', 5 * (Math.exp(-0.8) - Math.exp(-1))), bnum('(e) Ratio', 5 * (Math.exp(0.2) - 1))],
            hints: [T`Use the pulse response of Problem 6.2 with $U = I_U/t_d$: $\dfrac{x}{bI_U} = \dfrac{\tau_1}{t_d}(1 - e^{-t/\tau_1})$ during the pulse.`, T`After the pulse, $\dfrac{x}{bI_U} = \dfrac{\tau_1}{t_d}\left(e^{t_d/\tau_1} - 1\right)e^{-t/\tau_1}$.`],
            steps: [T`(a) $e^{-0.2} = 0.8187$. (b) $5(1 - e^{-0.2}) = 0.9063$.`, T`(c) $e^{-1} = 0.3679$. (d) $5(e^{-0.8} - e^{-1}) = 0.4072$.`,
                T`(e) $5(e^{0.2} - 1) = 1.1070$: after the pulse the ideal impulse response is 9.7 % low at every instant, because the real pulse's input arrives on average $t_d/2$ later and has had less time to decay. During the pulse the two differ in shape, the ideal one jumping at once to its peak.`,
                T`So the impulse approximation fits only roughly with $t_d = 0.2\tau_1$; the error is about $t_d/(2\tau_1)$, and shrinks with shorter pulses.`],
            changes: 'Part 8.5.3 of the book’s problem: the comparison its MATLAB plot would show, at the book’s pulse length. Hints and worked steps added.',
            // both responses as numerical convolution integrals (Simpson): the flat pulse, and the ideal impulse as a pulse a millionth as long
            verify: () => { const pulse = td => t => simpson(s => Math.exp(-(t - s)) / td, 0, Math.min(t, td)), real = pulse(0.2), ideal = pulse(1e-6);
                return [ideal(0.2), real(0.2), ideal(1), real(1), real(0.7) / ideal(0.7)]; }})
    ]);

    /* A simulated response as [{t, y}], its local maxima (parabolic interpolation), and ωₙ, ζ and τ₂ = 1/(ζωₙ) fitted
       from the first two maxima above the final value yf (logarithmic decrement and damped period). */
    const simY = (f, x0, T, dt, out = x => x[0]) => rk4(f, x0, T, dt).map(p => ({t: p.t, y: out(p.x)}));
    const maxima = pts => { const m = []; for (let i = 1; i < pts.length - 1; i++) { const [a, b, c] = [pts[i - 1], pts[i], pts[i + 1]];
        if (b.y > a.y && b.y >= c.y) { const s = 0.5 * (a.y - c.y) / (a.y - 2 * b.y + c.y); m.push({t: b.t + s * (b.t - a.t), y: b.y - 0.25 * (a.y - c.y) * s}); } } return m; };
    const fit2 = (pts, yf) => { const [p1, p2] = maxima(pts), dl = Math.log((p1.y - yf) / (p2.y - yf)), Td = p2.t - p1.t, z = dl / Math.hypot(TAU, dl); return {z, wn: TAU / Td / Math.sqrt(1 - z * z), tau2: Td / dl}; };

    /* ---- chapter 9 ---- */
    const s99 = spec2(40 / (2 * Math.sqrt(400 * 12)), Math.sqrt(400 / 12)), [L13, R13, C13] = [1.4, 210, 0.25e-6], z13 = R13 / 2 * Math.sqrt(C13 / L13), w13 = 1 / Math.sqrt(L13 * C13), s913 = spec2(z13, w13);
    const s917 = spec2(0.2, 10), [Jg, cg, kg, Hg] = [2.2e-4, 0.0046, 0.096, 2.9e-4 * 2100 * TAU / 60], zg = cg / (2 * Math.sqrt(kg * Jg)), sg = spec2(zg, Math.sqrt(kg / Jg)), thps = Hg * 15 / kg;
    chapter('hallauer', {no: 9, title: 'Damped Second Order Systems', url: chUrl(9), topic: 'signals', level: 2, from: FROM, minutes: '10–20 min',
        prereq: 'The second-order ODE ẍ + 2ζωₙẋ + ωₙ²x = ωₙ²u, its step response, and complex roots.',
        idea: 'Any LTI second-order system, mechanical, electrical or instrument, reduces to two numbers: the natural frequency ωₙ and the damping ratio ζ. For an underdamped step response they fix every specification: rise time (π − cos⁻¹ζ)/ω_d, peak time π/ω_d, overshoot exp(−ζπ/√(1 − ζ²)) and the 2 % settling time of about four time constants 1/(ζωₙ).'}, [
        H('9.3', {level: 1, title: 'Reading a free vibration', text: T`The free response of a damped second-order system is $x(t) = 2.24e^{-0.300t}\cos(12.00t - 1.11)$ mm, $t$ in seconds. Find (a) the damped natural frequency $f_d$ in Hz, (b) the damping time constant $\tau_2$, (c) the damping ratio $\zeta$ (small-$\zeta$ approximation), (d) the initial displacement $x(0)$ in mm and (e) the initial velocity $\dot x(0)$ in mm/s.`,
            parts: [bnum('(a) $f_d$', 12 / TAU, 'Hz'), bnum('(b) $\\tau_2$', 1 / 0.3, 's'), bnum('(c) $\\zeta$', 0.025), bnum('(d) $x(0)$', 2.24 * Math.cos(1.11), 'mm'), bnum('(e) $\\dot x(0)$', 2.24 * (-0.3 * Math.cos(1.11) + 12 * Math.sin(1.11)), 'mm/s')],
            hints: [T`Compare with $Xe^{-\zeta\omega_nt}\cos(\omega_dt - \phi)$: $\omega_d = 12.00$ rad/s and $\zeta\omega_n = 1/\tau_2 = 0.300\ \text{s}^{-1}$.`, T`For small $\zeta$, $\omega_n \approx \omega_d$, so $\zeta \approx \zeta\omega_n/\omega_d$. Differentiate with the product rule for (e).`],
            steps: [T`(a) $f_d = 12/(2\pi) = 1.910$ Hz. (b) $\tau_2 = 1/0.300 = 3.333$ s.`, T`(c) $\zeta \approx 0.300/12.00 = 0.025$ (the exact value, $0.300/\sqrt{12^2 + 0.3^2}$, differs only in the fifth figure).`,
                T`(d) $2.24\cos(-1.11) = 2.24(0.4447) = 0.996$ mm.`, T`(e) $\dot x(0) = 2.24\left[-0.3\cos(1.11) + 12\sin(1.11)\right] = 2.24(-0.1334 + 10.748) = 23.78$ mm/s.`],
            changes: 'The book’s problem, with its values; the initial conditions are added here. Hints and worked steps added.',
            // the period from successive zero crossings, the decay from successive maxima (logarithmic decrement), x(0) and a central difference for ẋ(0)
            verify: () => { const x = t => 2.24 * Math.exp(-0.3 * t) * Math.cos(12 * t - 1.11), z = []; for (let t = 0; t < 2 && z.length < 3; t += 1e-3) if (x(t) * x(t + 1e-3) < 0) z.push(bisect(x, t, t + 1e-3));
                const Td = z[2] - z[0], pts = Array.from({length: 2001}, (_, i) => ({t: i * 1e-3, y: x(i * 1e-3)})), [p1, p2] = maxima(pts), dl = Math.log(p1.y / p2.y);
                return [1 / Td, Td / dl, dl / TAU, x(0), (x(1e-6) - x(-1e-6)) / 2e-6]; }}),
        H('9.9', {topic: 'control', title: 'Step specifications of a mass-damper-spring', text: T`A mass $m_0 = 10.0$ kg on a spring $k = 400$ N/m with a damper $c = 40.0$ N·s/m rests in static equilibrium. At $t = 0$ a second mass $m_1 = 2.00$ kg is placed gently on it and released: a step force $m_1g$ ($g = 9.81\ \text{m/s}^2$) on a system whose vibrating mass is now $m_0 + m_1$. Find (a) the final displacement in mm, (b) $\omega_n$, (c) $\zeta$, and, by the equations of section 9.8, (d) the rise time $t_r$, (e) the peak time $t_p$, (f) the overshoot ratio and (g) the settling time $t_s = 4/(\zeta\omega_n)$.`,
            parts: [bnum('(a) Final displacement', 2 * G0 / 400 * 1e3, 'mm'), bnum('(b) $\\omega_n$', Math.sqrt(400 / 12), 'rad/s'), bnum('(c) $\\zeta$', 40 / (2 * Math.sqrt(4800))), bnum('(d) $t_r$', s99.tr, 's'), bnum('(e) $t_p$', s99.tp, 's'), bnum('(f) Overshoot ratio', s99.os), bnum('(g) $t_s$', s99.ts, 's')],
            hints: [T`Use $m = 12$ kg throughout: $\omega_n = \sqrt{k/m}$ and $\zeta = c/(2\sqrt{km})$.`, T`$\omega_d = \omega_n\sqrt{1 - \zeta^2}$, $t_r = (\pi - \cos^{-1}\zeta)/\omega_d$, $t_p = \pi/\omega_d$, overshoot $= e^{-\zeta\pi/\sqrt{1 - \zeta^2}}$.`],
            steps: [T`(a) $m_1g/k = 19.62/400 = 0.04905$ m $= 49.05$ mm.`, T`(b) $\omega_n = \sqrt{400/12} = 5.774$ rad/s. (c) $\zeta = 40/(2\sqrt{4800}) = 0.2887$. So $\omega_d = 5.774\sqrt{1 - 0.0833} = 5.528$ rad/s.`,
                T`(d) $t_r = (\pi - 1.2779)/5.528 = 0.3371$ s. (e) $t_p = \pi/5.528 = 0.5683$ s.`, T`(f) $e^{-0.2887\pi/0.9574} = 0.3878$: the mass swings 39 % past 49 mm, to 68 mm. (g) $t_s = 4/(0.2887 \times 5.774) = 4/1.667 = 2.40$ s.`],
            changes: 'Problem 9.9 applied to the data of part 9.8.1 (the SI case). Hints and worked steps added.',
            // integrate m·ÿ + cẏ + ky = m₁g; read t_r, t_p and the overshoot off the response, and ωₙ, ζ and τ₂ from its successive peaks
            verify: () => { const pts = simY((t, x) => [x[1], (2 * G0 - 40 * x[1] - 400 * x[0]) / 12], [0, 0], 20, 1e-4, x => 1e3 * x[0]), yf = pts[pts.length - 1].y, s = specs(pts, yf), fit = fit2(pts, yf);
                return [yf, fit.wn, fit.z, s.tr, s.tp, s.os, 4 * fit.tau2]; }}),
        H('9.13', {topic: 'circuits', title: 'An LRC circuit with a real inductor', figs: ['e9.2'], text: T`A real inductor is modelled as an ideal inductance $L = 1.4$ H in series with its winding resistance $R_L = 210$ Ω. It is in series with a capacitor $C = 0.25$ µF: the LRC circuit of section 9.2 (figure), with $R = R_L$ and output $e_o$ across the capacitor, so $LC\ddot e_o + R_LC\dot e_o + e_o = e_i$. With the capacitor uncharged, a 1.50 V battery is switched on at $t = 0$. Find (a) the natural frequency $f_n$ in Hz, (b) the damping ratio $\zeta$, (c) the peak output voltage, (d) the peak time in ms and (e) the settling time $4/(\zeta\omega_n)$ in ms.`,
            parts: [bnum('(a) $f_n$', w13 / TAU, 'Hz'), bnum('(b) $\\zeta$', z13), bnum('(c) Peak $e_o$', 1.5 * (1 + s913.os), 'V'), bnum('(d) $t_p$', 1e3 * s913.tp, 'ms'), bnum('(e) $t_s$', 1e3 * s913.ts, 'ms')],
            hints: [T`Divide by $LC$: $\omega_n = 1/\sqrt{LC}$ and $2\zeta\omega_n = R_L/L$, so $\zeta = \dfrac{R_L}{2}\sqrt{C/L}$.`, T`The final value is 1.5 V (no current, so no drop across $R_L$), and the peak is $1.5(1 + \text{overshoot ratio})$.`],
            steps: [T`(a) $\omega_n = 1/\sqrt{1.4 \times 0.25\times10^{-6}} = 1690.3$ rad/s, $f_n = 269.0$ Hz.`, T`(b) $\zeta = 105\sqrt{0.25\times10^{-6}/1.4} = 0.04437$: very lightly damped.`,
                T`(c) Overshoot $e^{-0.04437\pi/0.99901} = 0.8697$, so the peak is $1.5(1.8697) = 2.80$ V, nearly twice the battery voltage.`,
                T`(d) $\omega_d = 1688.6$ rad/s, $t_p = \pi/1688.6 = 1.860$ ms. (e) $\zeta\omega_n = R_L/(2L) = 75.0\ \text{s}^{-1}$, $t_s = 4/75 = 53.3$ ms: about 29 cycles of ringing.`],
            changes: 'The book’s problem, with its values; it asks for a MATLAB graph, and here for the numbers on it. Its circuit drawing is missing on LibreTexts; the figure is the book’s LRC circuit of section 9.2. Hints and worked steps added.',
            // integrate the loop equations L·di/dt = e_i − R_L·i − v_C and C·dv_C/dt = i; read the peak off the response and ωₙ, ζ, τ₂ from its successive peaks
            verify: () => { const pts = simY((t, x) => [(1.5 - R13 * x[0] - x[1]) / L13, x[0] / C13], [0, 0], 7e-3, 1e-6, x => x[1]), s = specs(pts, 1.5), fit = fit2(pts, 1.5);
                return [fit.wn / TAU, fit.z, s.yp, 1e3 * s.tp, 4e3 * fit.tau2]; }}),
        H('9.17', {topic: 'electronics', level: 3, title: 'An analog computer for a second-order ODE', text: T`A three-op-amp circuit (its drawing is missing on LibreTexts) solves a second-order ODE. Stage 1 is a summing inverting integrator with capacitor $C$ and three inputs: the input $e_i$ through $R_a$, its own output $e_m$ through $R_c$, and a feedback voltage $e_f$ through $R_b$, so $e_m/R_c + e_f/R_b + e_i/R_a = -C\dot e_m$. Stage 2 integrates $e_m$ through $R_b$ into $C$: $e_m/R_b = -C\dot e_o$, and $e_o$ is the output. Stage 3 inverts it: $e_f = -e_o$. Take $C = 1$ µF, $R_a = 50$ kΩ, $R_b = 100$ kΩ and $R_c = 250$ kΩ. Combining the stages into $\ddot e_o + 2\zeta\omega_n\dot e_o + \omega_n^2e_o = \omega_n^2u$, find (a) $\omega_n$ and (b) $\zeta$. For a 1 V step input with the capacitors uncharged, find (c) the final $e_o$, (d) the peak $e_o$ and (e) its time.`,
            parts: [bnum('(a) $\\omega_n$', 10, 'rad/s'), bnum('(b) $\\zeta$', 0.2), bnum('(c) Final $e_o$', 2, 'V'), bnum('(d) Peak $e_o$', 2 * (1 + s917.os), 'V'), bnum('(e) $t_p$', s917.tp, 's')],
            hints: [T`From stage 2, $e_m = -R_bC\dot e_o$ and $\dot e_m = -R_bC\ddot e_o$; substitute these and $e_f = -e_o$ into stage 1.`, T`The result is $\ddot e_o + \dfrac{1}{R_cC}\dot e_o + \left(\dfrac{1}{R_bC}\right)^2e_o = \left(\dfrac{1}{R_bC}\right)^2\dfrac{R_b}{R_a}e_i$.`],
            steps: [T`Substituting: $-\dfrac{R_bC}{R_c}\dot e_o - \dfrac{e_o}{R_b} + \dfrac{e_i}{R_a} = R_bC^2\ddot e_o$; divide by $R_bC^2$ to get the form in hint 2.`,
                T`(a) $\omega_n = 1/(R_bC) = 1/0.1 = 10$ rad/s. (b) $2\zeta\omega_n = 1/(R_cC) = 4$, so $\zeta = 0.2$.`, T`(c) $u = (R_b/R_a)e_i = 2e_i$: the final output is 2 V.`,
                T`(d) Overshoot $e^{-0.2\pi/0.9798} = 0.5266$, peak $2(1.5266) = 3.053$ V. (e) $\omega_d = 9.798$ rad/s, $t_p = \pi/9.798 = 0.3206$ s. Each resistor sets one coefficient: $R_b$ the frequency, $R_c$ the damping, $R_a$ the gain.`],
            changes: 'The book asks for the derivation of the ODE and the formulas for ωₙ and ζ; here the stage equations are given and it asks for the numbers, with values chosen here. Hints and worked steps added.',
            // integrate the three stage equations together in time; read the final value and peak off the response, and ωₙ and ζ from its successive peaks
            verify: () => { const [Cc, Ra, Rb, Rc] = [1e-6, 5e4, 1e5, 2.5e5], pts = simY((t, x) => [-(x[0] / Rc + (-x[1]) / Rb + 1 / Ra) / Cc, -x[0] / (Rb * Cc)], [0, 0], 20, 1e-3, x => x[1]);
                const yf = pts[pts.length - 1].y, s = specs(pts, yf), fit = fit2(pts, yf); return [fit.wn, fit.z, yf, s.yp, s.tp]; }}),
        H('9.18', {topic: 'sensors', title: 'A rate gyroscope’s step response', text: T`A rate gyroscope has a rotor of polar inertia $J_r = 2.9\times10^{-4}$ kg·m² spinning at $\Omega_r = 2100$ rpm, and a gimbal shaft with inertia $J_\theta = 2.2\times10^{-4}$ kg·m², damping $c_\theta = 0.0046$ N·m·s/rad and stiffness $k_\theta = 0.096$ N·m/rad. The gimbal rotation obeys $J_\theta\ddot\theta + c_\theta\dot\theta + k_\theta\theta = J_r\Omega_rp(t)$, where $p$ is the turntable rate. For a step $p = 15$ °/s, find (a) the pseudo-static rotation $\theta_{ps}$ in degrees, (b) the rise time, (c) the peak time, (d) the overshoot ratio and (e) the largest $\theta$ in degrees. (f) The model assumes $\cos\theta > 0.95$. Is that satisfied?`,
            parts: [bnum('(a) $\\theta_{ps}$', thps, '°'), bnum('(b) $t_r$', sg.tr, 's'), bnum('(c) $t_p$', sg.tp, 's'), bnum('(d) Overshoot ratio', sg.os), bnum('(e) $\\theta_{max}$', thps * (1 + sg.os), '°'), yesno('(f) Satisfied?', 'yes')],
            printed: [null, null, 0.174, null, null, null],
            hints: [T`$\Omega_r = 2100 \times 2\pi/60 = 219.9$ rad/s. In the steady state $k_\theta\theta_{ps} = J_r\Omega_rP$, and the units of $P$ carry through: degrees per second in, degrees out.`, T`$\omega_n = \sqrt{k_\theta/J_\theta}$ and $\zeta = c_\theta/(2\sqrt{k_\theta J_\theta})$; then the section 9.8 formulas.`],
            steps: [T`(a) $\theta_{ps} = \dfrac{(2.9\times10^{-4})(219.9)}{0.096}(15) = 0.6643 \times 15 = 9.96°$.`, T`$\omega_n = \sqrt{0.096/2.2\times10^{-4}} = 20.89$ rad/s, $\zeta = 0.0046/(2\sqrt{2.112\times10^{-5}}) = 0.5005$, $\omega_d = 18.08$ rad/s.`,
                T`(b) $t_r = (\pi - 1.0466)/18.08 = 0.1158$ s. (c) $t_p = \pi/18.08 = 0.1737$ s, the book's 0.174 s.`, T`(d) $e^{-0.5005\pi/0.8658} = 0.1626$. (e) $9.96(1.1626) = 11.59°$.`,
                T`(f) $\cos 11.59° = 0.980 > 0.95$: yes, though a rate several times larger would break the small-angle model.`],
            changes: 'The book’s problem, with its values; the largest rotation is added as a step towards the last question. Hints and worked steps added.',
            // integrate the gimbal equation (θ in degrees, since it is linear in p); read the final value, t_r, t_p and the peak off the response
            verify: () => { const pts = simY((t, x) => [x[1], (Hg * 15 - cg * x[1] - kg * x[0]) / Jg], [0, 0], 3, 1e-5), yf = pts[pts.length - 1].y, s = specs(pts, yf);
                return [yf, s.tr, s.tp, s.os, s.yp, Math.cos(s.yp * PI / 180) > 0.95 ? 'yes' : 'no']; }})
    ]);

    /* ---- chapter 14 ---- */
    const p14 = [-5 + Math.sqrt(15), -5 - Math.sqrt(15)], r14 = [0, 1].map(i => 50 * (p14[i] + 1) / (p14[i] * (p14[i] - p14[1 - i])));
    const [J5, c5, Ka5] = [2.892e-4, 1.412e-4, 6.708e-3], w145 = Math.sqrt(Ka5 * 10 / J5), z145 = (c5 + Ka5 * 0.36) / (2 * Math.sqrt(J5 * Ka5 * 10)), s145 = spec2(z145, w145);
    const z147 = -Math.log(0.1) / Math.hypot(PI, Math.log(0.1)), w147 = (PI / 0.5) / Math.sqrt(1 - z147 * z147), s147 = spec2(z147, w147);
    chapter('hallauer', {no: 14, title: 'Introduction to Feedback Control', url: chUrl(14), topic: 'control', level: 2, from: FROM, minutes: '15–25 min',
        prereq: 'Block diagrams, the closed-loop transfer function G/(1 + GH), and second-order step specifications.',
        idea: 'Closing a loop around a plant gives a closed-loop transfer function whose denominator sets the dynamics. For a second-order loop, the gains fix ωₙ and ζ, so a designer can choose the gains to meet a required overshoot and speed, and rate feedback adds damping that position feedback alone cannot.'}, [
        H('14.4', {level: 1, title: 'Closing a unity-feedback loop', figs: ['p14.4'], text: T`For the unity-feedback system in the figure, $\dfrac{X(s)}{R(s)} = \dfrac{10(s + 1)}{s^2 + 10s + 10}$. Find (a) the damping ratio $\zeta$ of the denominator and (b), (c) its two poles $p_1 > p_2$. For a step $r = 5H(t)$ from rest, $X(s) = \dfrac{5}{s}\dfrac{10(s + 1)}{s^2 + 10s + 10} = \dfrac{A}{s} + \dfrac{B}{s - p_1} + \dfrac{C}{s - p_2}$. Find (d) $B$, (e) $C$ and (f) the final value of $x$.`,
            parts: [bnum('(a) $\\zeta$', 10 / (2 * Math.sqrt(10))), bnum('(b) $p_1$', p14[0]), bnum('(c) $p_2$', p14[1]), bnum('(d) $B$', r14[0]), bnum('(e) $C$', r14[1]), bnum('(f) Final value', 5)],
            printed: [null, -1.127, null, null, -5.728, null],
            hints: [T`$\omega_n^2 = 10$ and $2\zeta\omega_n = 10$.`, T`$B = \left.\dfrac{50(s + 1)}{s(s - p_2)}\right|_{s = p_1}$; the final value is $A = \lim_{s\to0}sX(s)$.`],
            steps: [T`(a) $\zeta = 10/(2\sqrt{10}) = 1.581$: overdamped. (b), (c) $s = -5 \pm \sqrt{15}$: $-1.127$ and $-8.873$.`,
                T`(d) $B = \dfrac{50(-0.127)}{(-1.127)(7.746)} = 0.7274$. (e) $C = \dfrac{50(-7.873)}{(-8.873)(-7.746)} = -5.727$.`,
                T`(f) $A = 50/10 = 5$, so $x = 5 + 0.7274e^{-1.127t} - 5.727e^{-8.873t}$, which tends to 5. Unity feedback around a plant with a double integrator leaves no steady error.`,
                T`Although overdamped, this $x$ rises past 5 (to about 5.35 near $t = 0.53$ s) because of the zero at $s = -1$, which the damping ratio alone does not show.`],
            changes: 'The book’s problem; its derivation of the transfer function is left out. Hints and worked steps added.',
            // simulate the loop (z̈ = e, x = 10(ż + z), e = r − x); poles from the roots of the denominator; B and C fitted to the simulated x at two times
            verify: () => { const pts = rk4((t, z) => [z[1], 5 - 10 * (z[1] + z[0])], [0, 0], 20, 1e-4), x = i => 10 * (pts[i].x[0] + pts[i].x[1]), P = roots([1, 10, 10]).map(r => r.re).sort((a, b) => b - a);
                const t1 = 2000, t2 = 6000, [B, Cc] = NUM.solve([[Math.exp(P[0] * pts[t1].t), Math.exp(P[1] * pts[t1].t)], [Math.exp(P[0] * pts[t2].t), Math.exp(P[1] * pts[t2].t)]], [x(t1) - 5, x(t2) - 5]);
                return [-(P[0] + P[1]) / (2 * Math.sqrt(P[0] * P[1])), P[0], P[1], B, Cc, x(pts.length - 1)]; }}),
        H('14.5', {title: 'Reaction-wheel position control', figs: ['p14.5'], text: T`A small reaction wheel is controlled by position feedback ($K_\theta$) plus rate feedback ($K_p$), as in the block diagram, with $\dfrac{\Theta(s)}{R(s)} = \dfrac{K_rK_a}{Js^2 + (c_\theta + K_aK_p)s + K_aK_\theta}$. In SI units its data are $J = 2.892\times10^{-4}$ kg·m², bearing friction $c_\theta = 1.412\times10^{-4}$ N·m·s/rad and actuator sensitivity $K_a = 6.708\times10^{-3}$ N·m/V, with $K_r = 15$ V/rad, $K_\theta = 10$ V/rad and $K_p = 0.36$ V·s/rad. Find (a) $\omega_n$ and (b) $\zeta$. For a step command $R_H = 30°$, find (c) the rise time, (d) the peak time, (e) the overshoot ratio, (f) the settling time and (g) the final wheel position in degrees.`,
            parts: [bnum('(a) $\\omega_n$', w145, 'rad/s'), bnum('(b) $\\zeta$', z145), bnum('(c) $t_r$', s145.tr, 's'), bnum('(d) $t_p$', s145.tp, 's'), bnum('(e) Overshoot ratio', s145.os), bnum('(f) $t_s$', s145.ts, 's'), bnum('(g) Final $\\theta$', 45, '°')],
            printed: [null, null, 0.1280, null, 0.3858, null, null],
            hints: [T`Divide by $J$: $\omega_n^2 = K_aK_\theta/J$ and $2\zeta\omega_n = (c_\theta + K_aK_p)/J$.`, T`The final value is $(K_r/K_\theta)R_H$ (set $s = 0$).`],
            steps: [T`(a) $\omega_n = \sqrt{6.708\times10^{-2}/2.892\times10^{-4}} = \sqrt{231.95} = 15.23$ rad/s.`,
                T`(b) $c_\theta + K_aK_p = 1.412\times10^{-4} + 2.415\times10^{-3} = 2.556\times10^{-3}$, so $\zeta = \dfrac{2.556\times10^{-3}}{2\sqrt{(2.892\times10^{-4})(6.708\times10^{-2})}} = 0.2902$. The rate feedback supplies 94 % of the damping.`,
                T`(c) $\omega_d = 14.57$ rad/s, $t_r = (\pi - 1.2763)/14.57 = 0.1280$ s. (d) $t_p = \pi/14.57 = 0.2156$ s.`,
                T`(e) $e^{-0.2902\pi/0.9570} = 0.3858$. (f) $t_s = 4/(0.2902 \times 15.23) = 0.905$ s. (g) $(15/10)(30°) = 45°$: with $K_r \ne K_\theta$ the wheel goes 1.5 times as far as commanded.`],
            changes: 'Case 1 of the book’s problem, its data converted from US units (lb·in·s², oz·in) to SI. Its table of partial answers matches. The MATLAB graph is left out. Hints and worked steps added.',
            // integrate the block diagram (J·ω̇ = K_a(K_r·r − K_θ·θ − K_p·ω) − c·ω); read t_r, t_p, overshoot and final value off the response, and ωₙ, ζ, τ₂ from its successive peaks
            verify: () => { const pts = simY((t, x) => [x[1], (Ka5 * (15 * 30 - 10 * x[0] - 0.36 * x[1]) - c5 * x[1]) / J5], [0, 0], 8, 1e-4), yf = pts[pts.length - 1].y, s = specs(pts, yf), fit = fit2(pts, yf);
                return [fit.wn, fit.z, s.tr, s.tp, s.os, 4 * fit.tau2, yf]; }}),
        H('14.7', {title: 'Designing two gains for a step specification', figs: ['p14.7'], text: T`For the system in the block diagram, $\dfrac{X(s)}{R(s)} = \dfrac{K_1}{ms^2 + K_1K_2s + K_1}$, with $m = 2$ (consistent units). Choose $K_1$ and $K_2$ so that a step response has an overshoot ratio of 0.10 and a peak time of 0.5 s. Find (a) the required $\zeta$, (b) the required $\omega_n$, (c) $K_1$ and (d) $K_2$, and then (e) the rise time and (f) the settling time $4/(\zeta\omega_n)$. (g) What is the final value of $x$ for a step $R_H = 0.753$?`,
            parts: [bnum('(a) $\\zeta$', z147), bnum('(b) $\\omega_n$', w147, 'rad/s'), bnum('(c) $K_1$', 2 * w147 * w147), bnum('(d) $K_2$', 2 * z147 / w147), bnum('(e) $t_r$', s147.tr, 's'), bnum('(f) $t_s$', s147.ts, 's'), bnum('(g) Final $x$', 0.753)],
            hints: [T`Invert the overshoot formula: $\zeta = \dfrac{-\ln\bar x_p}{\sqrt{\pi^2 + (\ln\bar x_p)^2}}$. The peak time gives $\omega_d = \pi/t_p$.`, T`Matching the denominator to $m(s^2 + 2\zeta\omega_ns + \omega_n^2)$: $K_1 = m\omega_n^2$ and $K_1K_2 = 2\zeta\omega_nm$.`],
            steps: [T`(a) $\ln 0.10 = -2.3026$: $\zeta = 2.3026/\sqrt{9.8696 + 5.3019} = 0.5912$.`, T`(b) $\omega_d = \pi/0.5 = 6.283$ rad/s, $\omega_n = 6.283/\sqrt{1 - 0.3495} = 7.790$ rad/s.`,
                T`(c) $K_1 = 2(7.790)^2 = 121.4$. (d) $K_2 = 2\zeta/\omega_n = 1.1823/7.790 = 0.1518$.`, T`(e) $t_r = (\pi - 0.9381)/6.283 = 0.3507$ s. (f) $t_s = 4/(0.5912 \times 7.790) = 0.869$ s. (g) The DC gain is $K_1/K_1 = 1$, so $x \to 0.753$.`],
            changes: 'The book’s table of design targets is missing on LibreTexts; the targets here are chosen to match its style. Its derivation of the transfer function is left out. Hints and worked steps added.',
            // build the loop with the designed gains and simulate it; read the overshoot, t_r and final value off the response, and ωₙ, ζ, τ₂ from its peaks; K₁, K₂ back from those
            verify: () => { const K1 = 2 * w147 * w147, K2 = 2 * z147 / w147, pts = simY((t, x) => [x[1], K1 / 2 * (0.753 - x[0] - K2 * x[1])], [0, 0], 8, 1e-4), yf = pts[pts.length - 1].y, s = specs(pts, yf), fit = fit2(pts, yf);
                return Math.abs(s.os - 0.1) > 1e-3 || Math.abs(s.tp - 0.5) > 1e-3 ? [] : [fit.z, fit.wn, 2 * fit.wn ** 2, 2 * fit.z / fit.wn, s.tr, 4 * fit.tau2, yf]; }})
    ]);

    /* ---- chapter 15 ---- */
    const J1 = 2.892e-4, KrKa = 3.954e-3, wn1 = TAU, P1 = J1 * wn1 * wn1 / KrKa, td1 = 2 * 0.1 / wn1, wd1 = wn1 * Math.sqrt(0.99), a1 = 0.1 * wn1, tpk1 = (PI - Math.atan2(2 * a1 * wd1, wd1 * wd1 - a1 * a1)) / wd1;
    const th1 = (a, t) => 1 - Math.exp(-a * t) * (Math.cos(wd1 * t) - a / wd1 * Math.sin(wd1 * t));
    chapter('hallauer', {no: 15, title: 'Input-Error Operations', url: chUrl(15), topic: 'control', level: 2, from: FROM, minutes: '15–25 min',
        prereq: 'Closed-loop transfer functions, second-order specifications, and the final-value theorem.',
        idea: 'The controller acts on the error: proportional action is a spring, derivative action a damper, and integral action removes steady error, including the droop a constant disturbance causes. Each gain maps onto ωₙ and ζ of the closed loop, so a designer can set them from the specifications, and a sign error in a gain can make the loop unstable.'}, [
        H('15.1', {title: 'Designing a PD position controller', text: T`A rotor of inertia $J$ is positioned by an ideal PD controller $P(1 + \tau_ds)$ and an actuator $K_a$, with input and feedback sensitivities $K_r = K_\theta$, so $\dfrac{\Theta}{R} = \dfrac{\omega_n^2(1 + \tau_ds)}{s^2 + 2\zeta\omega_ns + \omega_n^2}$ with $\omega_n^2 = PK_aK_\theta/J$ and $2\zeta\omega_n = \omega_n^2\tau_d$. In SI units $J = 2.892\times10^{-4}$ kg·m² and $K_rK_a = 3.954\times10^{-3}$ N·m/rad. The design asks for $f_n = 1.00$ Hz and $\zeta = 0.1$. Find (a) $P$, (b) $\tau_d$ and (c) the real part of the closed-loop poles. Its step response is $\theta = R_H\left[1 - e^{-\zeta\omega_nt}\left(\cos\omega_dt - \dfrac{\zeta\omega_n}{\omega_d}\sin\omega_dt\right)\right]$. Find (d) the peak of $\theta/R_H$ and (e) its time. Now suppose the sign of $\tau_d$ were wrong, so that $\zeta = -0.1$. Find (f) the real part of the poles and (g) $\theta$ at $t = 2.5$ s for $R_H = 0.1$ rad.`,
            parts: [bnum('(a) $P$', P1), bnum('(b) $\\tau_d$', td1, 's'), bnum('(c) Re $p$', -a1, 's⁻¹'), bnum('(d) Peak $\\theta/R_H$', th1(a1, tpk1)), bnum('(e) Time of peak', tpk1, 's'), bnum('(f) Re $p$, $\\zeta = -0.1$', a1, 's⁻¹'), bnum('(g) $\\theta(2.5\\ \\text{s})$', 0.1 * th1(-a1, 2.5), 'rad')],
            hints: [T`$P = J\omega_n^2/(K_rK_a)$ and $\tau_d = 2\zeta/\omega_n$. The poles are $-\zeta\omega_n \pm j\omega_d$.`, T`Set $d\theta/dt = 0$: $\tan\omega_dt = -\dfrac{2\zeta\omega_n\omega_d}{\omega_d^2 - (\zeta\omega_n)^2}$, taking the first positive solution.`],
            steps: [T`(a) $\omega_n = 2\pi$: $P = (2.892\times10^{-4})(39.48)/(3.954\times10^{-3}) = 2.888$. (b) $\tau_d = 0.2/(2\pi) = 0.03183$ s.`,
                T`(c) $-\zeta\omega_n = -0.6283\ \text{s}^{-1}$, with $\omega_d = 6.252$ rad/s: stable.`,
                T`(d), (e) $\omega_dt = \pi - \tan^{-1}\dfrac{7.856}{38.69} = 2.9413$, so $t = 0.4705$ s and $\theta/R_H = 1 + e^{-0.2956}(0.9800 + 0.1005 \times 0.1987) = 1.744$. The zero from the derivative action adds to the overshoot.`,
                T`(f) $+0.6283\ \text{s}^{-1}$: a right-half-plane pair, so the response grows as $e^{0.628t}$. (g) $0.1\left[1 - e^{1.571}(\cos 15.63 + 0.1005\sin 15.63)\right] = 0.576$ rad, and growing. The final-value theorem would still predict 0.1 rad: it applies only to stable systems.`],
            changes: 'Parts 15.1.1–15.1.4 of the book’s problem, its data converted from US units to SI; the residue expansion and MATLAB graphs are asked for as the numbers they show. Hints and worked steps added.',
            // P and τ_d by searching for the gains that put the closed-loop poles (numerical roots) at the specified ωₙ and ζωₙ; the responses by integrating Jθ̈ = K_aP(e + τ_d·ė), starting from the velocity the derivative of the step imparts
            verify: () => { const pol = (P, td) => roots([J1, KrKa * P * td, KrKa * P]), re = (P, td) => { const r = pol(P, td); return (r[0].re + r[1].re) / 2; };
                const P = bisect(P => C.abs(pol(P, 0)[0]) - TAU, 0.1, 20), td = bisect(t => re(P, t) + 0.1 * TAU, 1e-4, 0.1), tdn = bisect(t => re(P, t) - 0.1 * TAU, -0.1, -1e-4);
                const run = (tdx, T) => simY((t, x) => [x[1], KrKa * P * (-x[0] - tdx * x[1]) / J1 + KrKa * P * 0.1 / J1], [0, KrKa * P * tdx * 0.1 / J1], T, 1e-4), s = specs(run(td, 1.5), 0.1);
                return [P, td, re(P, td), s.yp / 0.1, s.tp, re(P, tdn), run(tdn, 2.5).pop().y]; }}),
        H('15.3', {level: 3, title: 'PI speed control with a disturbance', figs: ['p15.3'], text: T`A rotor of inertia $J$ is driven at a commanded speed by a PI controller $P\left(1 + \dfrac{1}{\tau_is}\right)$ and an actuator $K_a$, with a tachometer $K_p$ feeding back the speed $\dot\theta$ and an input transducer $K_r$ (block diagram); a disturbance moment $M_d$ also acts on the rotor. Its closed-loop transfer function is $\dfrac{L[\dot\theta]}{R} = \dfrac{K_rK_aP(\tau_is + 1)/(J\tau_i)}{s^2 + \dfrac{K_pK_aP}{J}s + \dfrac{K_pK_aP}{J\tau_i}}$. Take $J = 0.05$ kg·m², $K_a = 0.5$ N·m/V and $K_p = K_r = 0.1$ V·s/rad. Find (a) $P$ and (b) $\tau_i$ for $\omega_n = 10$ rad/s and $\zeta = 0.7$. (c) For a step command of 50 rad/s, what speed does the rotor settle to? A constant disturbance $M_d = 0.2$ N·m then starts to act. By how much does the steady speed change (d) with this PI controller and (e) with proportional control only, at the same $P$?`,
            parts: [bnum('(a) $P$', 14), bnum('(b) $\\tau_i$', 0.14, 's'), bnum('(c) Final speed', 50, 'rad/s'), bnum('(d) Change, PI', 0, 'rad/s'), bnum('(e) Change, P only', 0.2 / 0.7, 'rad/s')],
            hints: [T`$2\zeta\omega_n = K_pK_aP/J$ and $\omega_n^2 = K_pK_aP/(J\tau_i)$.`, T`For a steady disturbance, ask what steady controller output must balance it, and whether the controller can produce it with zero error.`],
            steps: [T`(a) $2(0.7)(10) = 14 = \dfrac{(0.1)(0.5)P}{0.05} = P$, so $P = 14$.`, T`(b) $\tau_i = \dfrac{K_pK_aP}{J\omega_n^2} = \dfrac{14}{100} = 0.14$ s.`,
                T`(c) Final-value theorem: $\dot\theta \to (K_r/K_p)R_H = 50$ rad/s. $K_r/K_p$ scales the command; equal sensitivities make the dial read true speed.`,
                T`(d) 0: the integrator keeps changing its output until the error is zero, so it ends up supplying $-M_d$ exactly.`,
                T`(e) With P only the actuator moment changes by $K_aPK_p\Delta\dot\theta$, which must cancel $M_d$: $\Delta\dot\theta = 0.2/(0.5 \times 14 \times 0.1) = 0.286$ rad/s, a permanent offset: a hill pushing the other way would make it a droop. That is why cruise controls use integral action.`],
            changes: 'The book asks for the derivations; here it asks for a design with values chosen here, and adds the disturbance comparison the block diagram invites. Hints and worked steps added.',
            // P and τ_i by searching for the gains that put the closed-loop poles (numerical roots of 1 + GH) at −ζωₙ ± jω_d = −7 ± j7.14; the speed and disturbance responses by integrating the loop
            verify: () => { const [J, Ka, Kp] = [0.05, 0.5, 0.1], pol = (P, ti) => roots([ti * J, ti * Kp * Ka * P, Kp * Ka * P]), P = bisect(P => { const r = pol(P, 0.1); return (r[0].re + r[1].re) / 2 + 7; }, 1, 50);
                const ti = bisect(t => Math.abs(pol(P, t)[0].im) - 10 * Math.sqrt(0.51), 0.01, 0.28);
                const run = (Ii, Md, x0, T) => rk4((t, x) => { const e = 0.1 * 50 - Kp * x[1]; return [e, (Ka * P * (e + Ii * x[0]) + Md) / J]; }, x0, T, 1e-3).pop().x;
                const pi0 = run(1 / ti, 0, [0, 0], 10), pi1 = run(1 / ti, 0.2, pi0, 10), p0 = run(0, 0, [0, 0], 10), p1 = run(0, 0.2, p0, 10);
                return [P, ti, pi0[1], pi1[1] - pi0[1], p1[1] - p0[1]]; }})
    ]);

    /* Stability helpers: the largest real part of a polynomial's roots, the parameter at which it crosses zero, and the
       frequency of the crossing pair. A Routh array (first column) built row by row, for the bounds it gives. The
       open-loop frequency response by the book's vector method: product of factor magnitudes, sum of factor angles. */
    const maxRe = p => Math.max(...roots(p).map(r => r.re));
    const crossW = p => Math.abs(roots(p).sort((a, b) => b.re - a.re)[0].im); // the crossing pair is the one furthest right
    const routh = a => { const rows = [a.filter((_, i) => i % 2 === 0), a.filter((_, i) => i % 2 === 1)]; while (rows[1].length < rows[0].length) rows[1].push(0);
        for (let k = 2; k < a.length; k++) { const [u, v] = [rows[k - 2], rows[k - 1]], next = u.slice(1).map((x, i) => (v[0] * x - u[0] * (v[i + 1] || 0)) / v[0]); next.push(0); rows.push(next); }
        return rows.map(r => r[0]); };
    /* A factor c stands for (jω + c), and [b, a] for (jω)² + b·jω + a; `num` and `den` list them. Returns {mag, ph} with ph in degrees, unwrapped into (−360°, 0°]. */
    const fac = (f, w) => Array.isArray(f) ? [Math.hypot(f[1] - w * w, f[0] * w), Math.atan2(f[0] * w, f[1] - w * w)] : [Math.hypot(w, f), Math.atan2(w, f)];
    const vec = (K, num, den, w) => { let mag = K, ph = 0; num.forEach(f => { const [m, a] = fac(f, w); mag *= m; ph += a; }); den.forEach(f => { const [m, a] = fac(f, w); mag /= m; ph -= a; });
        let d = D(ph); while (d > 0) d -= 360; while (d <= -360) d += 360; return {mag, ph: d}; };
    /* A root locus's asymptote centroid, from the ray through a far-out root: c = Re p − Im p / tan(θ), θ = 180°/(n − m). */
    const centroid = (p, nm) => { const r = roots(p).filter(r => r.im > 0).sort((a, b) => C.abs(b) - C.abs(a))[0]; return nm === 2 ? r.re : r.re - r.im / Math.tan(PI / nm); };

    /* ---- chapter 16 ---- */
    const L16 = 16 * PI * PI, R3q = [1321.32, -2306.05408, 753.93062], L1610 = (-R3q[1] + Math.sqrt(R3q[1] ** 2 - 4 * R3q[0] * R3q[2])) / (2 * R3q[0]);
    const ch1610 = L => [1, 6.62, 11 * L - 6.212, 38.5 * L - 0.072, 16.5 * L - 17.136];
    chapter('hallauer', {no: 16, title: 'Introduction to System Stability: Time-Response Criteria', url: chUrl(16), topic: 'control', level: 3, from: FROM, minutes: '20–40 min',
        prereq: 'Characteristic equations, closed-loop poles, and the open-loop transfer function of a feedback loop.',
        idea: 'A linear system is stable when every root of its characteristic equation has a negative real part. Routh’s criteria decide that from the coefficients alone, and give the gain at which a root crosses the imaginary axis; Evans’ root locus shows how the roots move as a gain rises, from the open-loop poles towards the zeros and along asymptotes from a centroid.'}, [
        H('16.1', {level: 1, title: 'Routh’s criteria at a glance', text: T`Use Routh's criteria (every coefficient positive, and for a cubic $a_1p^3 + a_2p^2 + a_3p + a_4$ also $a_2a_3 > a_1a_4$; for a quartic, the conditions of Problem 16.9) to decide whether all the roots have negative real parts: (a) $p^2 + 2p + 8 = 0$, (b) $2p^2 - 9p + 29 = 0$, (c) $2p^3 + 4p^2 + 4p + 12 = 0$, (d) $p^3 + 6p^2 + 12p + 8 = 0$, (e) $p^4 - p^3 + 7p^2 + p - 8 = 0$. (f) How many roots of (c) lie in the right half-plane?`,
            parts: [yesno('(a) Stable?', 'yes'), yesno('(b) Stable?', 'no'), yesno('(c) Stable?', 'no'), yesno('(d) Stable?', 'yes'), yesno('(e) Stable?', 'no'), bround('(f) Right-half-plane roots', '2')],
            hints: [T`A coefficient that is negative (or zero) settles it at once: unstable.`, T`In a Routh array the number of sign changes in the first column is the number of right-half-plane roots.`],
            steps: [T`(a) All positive and second order: stable (roots $-1 \pm j2.65$). (b) $-9 < 0$: unstable (roots $2.25 \pm j3.07$).`,
                T`(c) All positive, but $a_2a_3 - a_1a_4 = 16 - 24 = -8 < 0$: unstable. (d) $72 - 8 = 64 > 0$: stable; in fact it is $(p + 2)^3$.`,
                T`(e) $-1$ and $-8$ are negative: unstable (roots $\pm1$ and $0.5 \pm j2.78$).`, T`(f) For (c) the first column is $2, 4, -2, 12$: two sign changes, so two roots in the right half-plane (a complex pair, $0.139 \pm j1.617$, with the third at $-2.278$).`],
            changes: 'Parts 16.1.3–16.1.7 of the book’s problem; the count of right-half-plane roots is added. Hints and worked steps added.',
            // the roots themselves (Durand–Kerner)
            verify: () => { const ps = [[1, 2, 8], [2, -9, 29], [2, 4, 4, 12], [1, 6, 12, 8], [1, -1, 7, 1, -8]]; return [...ps.map(p => stable(p) ? 'yes' : 'no'), roots(ps[2]).filter(r => r.re > 0).length]; }}),
        H('16.2', {level: 2, title: 'A stable range of loop gain', figs: ['p16.2'], text: T`For the unity-feedback loop in the figure, with forward transfer function $\dfrac{K}{s(s + 1)(s + Q)}$, the characteristic equation is $p^3 + (1 + Q)p^2 + Qp + K = 0$. Find the largest $K$ for which the loop is stable when (a) $Q = 0.5$, (b) $Q = 1$ and (c) $Q = 1.5$. (d) Is there any $K$ that makes it stable when $Q = -0.5$? (e) At what frequency does the loop oscillate at the stability limit for $Q = 1$?`,
            parts: [bnum('(a) $K_{max}$, $Q = 0.5$', 0.75), bnum('(b) $K_{max}$, $Q = 1$', 2), bnum('(c) $K_{max}$, $Q = 1.5$', 3.75), yesno('(d) Stable $K$ for $Q = -0.5$?', 'no'), bnum('(e) $\\omega$', 1, 'rad/s')],
            hints: [T`Routh for a cubic: all coefficients positive, and $a_2a_3 > a_1a_4$, here $(1 + Q)Q > K$.`, T`At the limit $p = j\omega$ is a root; the imaginary part of the characteristic equation gives $\omega^2 = a_3/a_1$.`],
            steps: [T`Stability needs $K > 0$, $Q > 0$, $1 + Q > 0$ and $K < Q(1 + Q)$.`, T`(a) $0.5 \times 1.5 = 0.75$. (b) $1 \times 2 = 2$. (c) $1.5 \times 2.5 = 3.75$: a faster pole at $-Q$ lets the loop take more gain.`,
                T`(d) No: $Q = -0.5$ makes the coefficient of $p$ negative (the plant has a pole at $+0.5$), and no $K$ can fix a coefficient $K$ does not touch.`, T`(e) $\omega^2 = Q = 1$: 1 rad/s. Check: $(j)^3 + 2(j)^2 + j + 2 = -j - 2 + j + 2 = 0$.`],
            changes: 'The book’s problem, cases (a)–(c) as the largest stable gain. Hints and worked steps added.',
            // the gain where a root crosses the imaginary axis, by bisection on the roots' largest real part; Q = −0.5 checked over a grid of K
            verify: () => { const lim = Q => bisect(K => maxRe([1, 1 + Q, Q, K]), 1e-3, 20), K1 = lim(1); let any = false; for (let K = -5; K <= 20; K += 0.05) if (stable([1, 0.5, -0.5, K])) any = true;
                return [lim(0.5), K1, lim(1.5), any ? 'yes' : 'no', crossW([1, 2, 1, K1])]; }}),
        H('16.3', {level: 1, title: 'Roots of a mass-damper-spring as stiffness varies', text: T`The characteristic equation of a mass-damper-spring is $p^2 + 2Cp + K = 0$, with $C = c/(2m) = 6\ \text{s}^{-1}$ and $K = k/m$. Find (a) the stiffness $K_c$ that makes the damping critical and (b) the double root there. Find (c) the nonzero root for $K = 0$, (d) the real part and (e) the positive imaginary part of the roots for $K = 2K_c$, and (f) the positive root for $K = -3K_c$. (g) Is the system stable for any negative $K$?`,
            parts: [bnum('(a) $K_c$', 36, 's⁻²'), bnum('(b) Double root', -6, 's⁻¹'), bnum('(c) Root, $K = 0$', -12, 's⁻¹'), bnum('(d) Re, $K = 2K_c$', -6, 's⁻¹'), bnum('(e) Im, $K = 2K_c$', 6, 's⁻¹'), bnum('(f) Root, $K = -3K_c$', 6, 's⁻¹'), yesno('(g) Stable for $K < 0$?', 'no')],
            hints: [T`$p = -C \pm \sqrt{C^2 - K}$.`, T`For $K < 0$ the square root exceeds $C$.`],
            steps: [T`(a) Critical when $C^2 - K = 0$: $K_c = 36\ \text{s}^{-2}$. (b) $p = -6$ twice: the break-away point of the locus.`, T`(c) $K = 0$: $p = 0$ and $p = -12$.`,
                T`(d), (e) $K = 72$: $p = -6 \pm j6$. For every $K > K_c$ the roots stay on the vertical line $\operatorname{Re}p = -6$, so the positive damping keeps them in the left half-plane.`,
                T`(f) $K = -108$: $p = -6 \pm 12 = 6$ or $-18$. (g) No: for any $K < 0$, $\sqrt{36 - K} > 6$, so one root is positive. A negative spring pushes the mass away.`],
            changes: 'The book’s problem; the sketch of the loci is asked for as the roots that mark it. Hints and worked steps added.',
            // the roots (Durand–Kerner); K_c by bisection on the switch from real to complex roots
            verify: () => { const R = K => roots([1, 12, K]), g = K => { const r = R(K); return Math.abs(r[0].im) > 1e-9 ? Math.abs(r[0].im) : -Math.abs(r[0].re - r[1].re); }, Kc = bisect(g, 1, 100), up = R(72).find(r => r.im > 0);
                return [Kc, (R(Kc)[0].re + R(Kc)[1].re) / 2, Math.min(...R(0).map(r => r.re)), up.re, up.im, Math.max(...R(-108).map(r => r.re)), [-1, -10, -100].some(K => stable([1, 12, K])) ? 'yes' : 'no']; }}),
        H('16.6', {title: 'Placing a satellite’s poles with a compensator', figs: ['p16.6'], text: T`The loop in the figure controls a satellite's attitude through a compensator $K_c\dfrac{s + \pi}{s + 6\pi}$, an actuator $K_a$ and the plant $1/(Js^2)$, with feedback $K_\theta$. With $\Lambda = K_cK_aK_\theta/J$ the characteristic equation is $p^2(p + 6\pi) + \Lambda(p + \pi) = 0$. The compensator is meant to put a pair of closed-loop poles at $2\pi(-1 \pm j)$. Find (a) the $\Lambda$ that does it, (b) the third closed-loop pole then, (c) $\omega_n$ of the pair, and (d) the centroid of the root-locus asymptotes.`,
            parts: [bnum('(a) $\\Lambda$', L16, 's⁻²'), bnum('(b) Third pole', -TAU, 's⁻¹'), bnum('(c) $\\omega_n$', TAU * Math.SQRT2, 'rad/s'), bnum('(d) Centroid', -5 * PI / 2, 's⁻¹')],
            hints: [T`Substitute $p = 2\pi(-1 + j)$, so $p^2 = -8\pi^2j$, and set the real and imaginary parts to zero.`, T`The roots sum to $-6\pi$. The centroid is $\dfrac{\sum\text{poles} - \sum\text{zeros}}{n - m}$.`],
            steps: [T`$p^2(p + 6\pi) = -8\pi^2j \cdot 2\pi(2 + j) = 16\pi^3 - 32\pi^3j$ and $\Lambda(p + \pi) = \Lambda\pi(-1 + 2j)$.`,
                T`(a) Real part: $16\pi^3 = \Lambda\pi$, so $\Lambda = 16\pi^2 = 157.9\ \text{s}^{-2}$; the imaginary part, $-32\pi^3 + 32\pi^3 = 0$, agrees.`,
                T`(b) $-6\pi - 2(-2\pi) = -2\pi = -6.283\ \text{s}^{-1}$, as far left as the pair. (c) $\omega_n = 2\pi\sqrt2 = 8.886$ rad/s ($\zeta = 1/\sqrt2$).`,
                T`(d) Poles $0, 0, -6\pi$; zero $-\pi$: $(-6\pi + \pi)/2 = -2.5\pi = -7.854\ \text{s}^{-1}$, with vertical asymptotes. Without the compensator's zero the pair would stay on the imaginary axis.`,
                T`Putting $p = a(-1 + j)$ in general gives $2a^2 - 7\pi a + 6\pi^2 = 0$, so $a = 2\pi$ or $1.5\pi$: a second gain, $\Lambda = 13.5\pi^2 = 133.2$, also gives $\zeta = 1/\sqrt2$, but with the slower pair $1.5\pi(-1 \pm j)$.`],
            changes: 'Parts 16.6.1 and 16.6.3 of the book’s problem; the MATLAB loci are asked for as the numbers that mark them. Hints and worked steps added.',
            // Λ by bisection for the complex pair at 135° (ζ = 1/√2) among the numerical roots; the centroid from the roots at a very large Λ
            verify: () => { const ch = L => [1, 6 * PI, L, L * PI], pair = L => roots(ch(L)).find(r => r.im > 1e-6), L = bisect(L => pair(L).re + pair(L).im, 150, 190), r = roots(ch(L));
                return [L, r.find(x => Math.abs(x.im) < 1e-6).re, C.abs(pair(L)), centroid(ch(1e10), 2)]; }}),
        H('16.7', {title: 'Root locus of a tape-drive speed loop', text: T`A tape-drive speed loop has three first-order parts: actuator time constant $\tau_a = 1.0$ s, tape drive $J = 4.0$ N·m·s² with damping $c_\theta = 1.0$ N·m·s, and speed sensor $K_p = 1.25$ V·s/rad with time constant $\tau_p = 0.5$ s. Its characteristic equation is $(p + c_\theta/J)(p + 1/\tau_a)(p + 1/\tau_p) + \Lambda = 0$ with $\Lambda = K_aK_p/(J\tau_a\tau_p)$. Find (a) the centroid of the asymptotes, (b) the break-away point on the real axis and (c) the $\Lambda$ there, (d) the upper stability bound $\Lambda_{ub}$ and (e) the frequency of oscillation there, and (f) the actuator sensitivity $K_a$ at $\Lambda_{ub}$.`,
            parts: [bnum('(a) Centroid', -3.25 / 3, 's⁻¹'), bnum('(b) Break-away', (-6.5 + Math.sqrt(9.25)) / 6, 's⁻¹'), bnum('(c) $\\Lambda$ there', 0.196838, 's⁻³'), bnum('(d) $\\Lambda_{ub}$', 8.4375, 's⁻³'), bnum('(e) $\\omega$', Math.sqrt(11) / 2, 'rad/s'), bnum('(f) $K_a$', 13.5, 'N·m/V')],
            hints: [T`Open-loop poles $-0.25$, $-1$, $-2$; no zeros, so three asymptotes at $\pm60°$ and $180°$. The break-away point is where $\Lambda = -(p + 0.25)(p + 1)(p + 2)$ is largest between $-1$ and $-0.25$.`, T`Expanded: $p^3 + 3.25p^2 + 2.75p + 0.5 + \Lambda = 0$; Routh gives $3.25 \times 2.75 > 0.5 + \Lambda$.`],
            steps: [T`(a) $(-0.25 - 1 - 2)/3 = -1.083\ \text{s}^{-1}$.`, T`(b) $\dfrac{d}{dp}\left[(p + 0.25)(p + 1)(p + 2)\right] = 3p^2 + 6.5p + 2.75 = 0$: $p = -0.5764$ (the other root, $-1.59$, is not on the locus). (c) $\Lambda = (0.3264)(0.4236)(1.4236) = 0.1968\ \text{s}^{-3}$.`,
                T`(d) $\Lambda_{ub} = 8.9375 - 0.5 = 8.4375\ \text{s}^{-3}$. (e) $\omega^2 = a_3/a_1 = 2.75$: $\omega = \sqrt{11}/2 = 1.658$ rad/s, the value the book gives.`,
                T`(f) $K_a = \Lambda J\tau_a\tau_p/K_p = 8.4375 \times 4 \times 1 \times 0.5/1.25 = 13.5$ N·m/V.`],
            changes: 'Parts 16.7.2 and 16.7.3 of the book’s problem; the sketch is asked for as the numbers that mark it, and K_a is added. Hints and worked steps added.',
            // centroid from far-out roots; the break-away point where the real roots meet (bisection on real-to-complex); Λ_ub by bisection on the roots' largest real part
            verify: () => { const ch = L => [1, 3.25, 2.75, 0.5 + L], g = L => { const r = roots(ch(L)).filter(x => x.re > -1.5); return Math.abs(r[0].im) > 1e-9 ? Math.abs(r[0].im) : -Math.abs(r[0].re - r[1].re); };
                const Lb = bisect(g, 0.05, 1), pb = roots(ch(Lb)).filter(x => x.re > -1.5), Lub = bisect(L => maxRe(ch(L)), 1, 20);
                return [centroid(ch(1e12), 3), (pb[0].re + pb[1].re) / 2, Lb, Lub, crossW(ch(Lub)), Lub * 4 * 1 * 0.5 / 1.25]; }}),
        H('16.8', {title: 'A stable gain that becomes unstable and stable again', text: T`A control system has open-loop transfer function $\Lambda\dfrac{s^2 + 4s + 104}{(s + 1)(s^2 + 2s + 26)}$, so its characteristic equation is $p^3 + (3 + \Lambda)p^2 + 4(7 + \Lambda)p + 26(1 + 4\Lambda) = 0$, $\Lambda \ge 0$. Routh's criteria give two bounds $\Lambda_1 < \Lambda_2$. Find (a) $\Lambda_1$ and (b) $\Lambda_2$, and the frequencies (c) $\omega_{d1}$ and (d) $\omega_{d2}$ at which the loop oscillates at each bound. (e) Is the loop stable at $\Lambda = 5$?`,
            parts: [bnum('(a) $\\Lambda_1$', 8 - Math.sqrt(49.5), 's⁻¹'), bnum('(b) $\\Lambda_2$', 8 + Math.sqrt(49.5), 's⁻¹'), bnum('(c) $\\omega_{d1}$', Math.sqrt(4 * (15 - Math.sqrt(49.5))), 'rad/s'), bnum('(d) $\\omega_{d2}$', Math.sqrt(4 * (15 + Math.sqrt(49.5))), 'rad/s'), yesno('(e) Stable at $\\Lambda = 5$?', 'no')],
            printed: [0.964376, 15.0356, null, null, null],
            hints: [T`All coefficients are positive for $\Lambda \ge 0$, so only $a_2a_3 > a_1a_4$ matters: $4(3 + \Lambda)(7 + \Lambda) > 26(1 + 4\Lambda)$.`, T`At a bound, $p = j\omega$: the imaginary part gives $\omega^2 = a_3/a_1 = 4(7 + \Lambda)$.`],
            steps: [T`The condition simplifies to $4\Lambda^2 - 64\Lambda + 58 > 0$, that is $\Lambda^2 - 16\Lambda + 14.5 > 0$.`, T`(a), (b) $\Lambda = 8 \pm \sqrt{49.5}$: $0.9644$ and $15.036\ \text{s}^{-1}$. The quadratic is positive outside them, so the loop is stable for $\Lambda < 0.964$ and for $\Lambda > 15.04$.`,
                T`(c) $\omega_{d1} = \sqrt{4(7.9644)} = 5.644$ rad/s. (d) $\omega_{d2} = \sqrt{4(22.036)} = 9.388$ rad/s.`, T`(e) No: 5 lies between the bounds. On the root locus the complex pair from $-1 \pm j5$ crosses into the right half-plane at $\Lambda_1$, $j5.64$, and comes back at $\Lambda_2$, $j9.39$, on its way to the zeros $-2 \pm j10$.`],
            changes: 'Part 16.8.2 of the book’s problem; its printed bounds match. Hints and worked steps added.',
            // both bounds by bisection on the numerical roots' largest real part, the frequencies from the crossing roots
            verify: () => { const ch = L => [1, 3 + L, 4 * (7 + L), 26 * (1 + 4 * L)], L1 = bisect(L => maxRe(ch(L)), 0.1, 5), L2 = bisect(L => maxRe(ch(L)), 5, 40);
                return [L1, L2, crossW(ch(L1)), crossW(ch(L2)), stable(ch(5)) ? 'yes' : 'no']; }}),
        H('16.9', {title: 'A window of stability', text: T`A system's characteristic equation is $1 + \Lambda\dfrac{p + 1}{(p - 1)(p + 3)(p^2 + 2p + 2)} = 0$, $\Lambda \ge 0$, so $p^4 + 4p^3 + 3p^2 + (\Lambda - 2)p + (\Lambda - 6) = 0$. One locus runs along the real axis from the open-loop pole at $+1$ to the zero at $-1$. Find (a) the $\Lambda$ at which it crosses $p = 0$, (b) the centroid of the asymptotes and, by Routh's criteria for a quartic ($a_i > 0$, $R_2 = a_2a_3 - a_1a_4 > 0$, $R_3 = R_2a_4 - a_2^2a_5 > 0$), (c) the upper bound of the stable range of $\Lambda$ and (d) the frequency of oscillation there.`,
            parts: [bnum('(a) $\\Lambda$ at $p = 0$', 6), bnum('(b) Centroid', -1), bnum('(c) Upper bound', Math.sqrt(68)), bnum('(d) $\\omega$', Math.sqrt((Math.sqrt(68) - 2) / 4), 'rad/s')],
            hints: [T`At $p = 0$ the characteristic equation is $\Lambda - 6 = 0$.`, T`$R_2 = 12 - (\Lambda - 2) = 14 - \Lambda$ and $R_3 = (14 - \Lambda)(\Lambda - 2) - 16(\Lambda - 6) = 68 - \Lambda^2$.`],
            steps: [T`(a) $\Lambda = 6$: below it the real root is positive, above it negative.`, T`(b) Poles $1, -3, -1 \pm j$ (sum $-4$), zero $-1$: $(-4 + 1)/3 = -1$, with asymptotes at $\pm60°$ and $180°$.`,
                T`(c) $a_5 > 0$ needs $\Lambda > 6$, $R_2 > 0$ needs $\Lambda < 14$, and $R_3 > 0$ needs $\Lambda < \sqrt{68} = 8.246$. So the system is stable only for $6 < \Lambda < 8.246$.`,
                T`(d) At the bound the complex pair crosses at $\omega^2 = a_4/a_2 = (8.246 - 2)/4 = 1.5616$: $\omega = 1.250$ rad/s.`],
            changes: 'Parts 16.9.2 and 16.9.3 of the book’s problem; the centroid is added. Hints and worked steps added.',
            // the real root's zero crossing and the complex pair's crossing, both by bisection on the numerical roots; the centroid from far-out roots
            verify: () => { const ch = L => [1, 4, 3, L - 2, L - 6], realRoot = L => roots(ch(L)).filter(r => Math.abs(r.im) < 1e-7 && r.re > -2.5).sort((a, b) => b.re - a.re)[0].re, Lub = bisect(L => maxRe(ch(L)), 7, 12);
                return [bisect(realRoot, 4, 7), centroid(ch(1e12), 3), Lub, crossW(ch(Lub))]; }}),
        H('16.10', {level: 4, title: 'The Wright Flyer and its pilot', figs: ['p16.10'], text: T`The 1903 Wright Flyer was unstable in pitch by itself; its pilot stabilized it by moving the canard. Modelling the pilot as a gain $\Lambda$ (figure), with aircraft transfer function $\dfrac{\Theta}{\Delta} = \dfrac{11.0(s + 0.5)(s + 3.0)}{(s^2 + 5.9s - 11.9)(s^2 + 0.72s + 1.44)}$, the characteristic equation is $p^4 + 6.62p^3 + (11\Lambda - 6.212)p^2 + (38.5\Lambda - 0.072)p + (16.5\Lambda - 17.136) = 0$. By Routh's criteria for a quartic ($a_i > 0$, $R_2 = a_2a_3 - a_1a_4 > 0$, $R_3 = R_2a_4 - a_2^2a_5 > 0$), find the lower bound on $\Lambda$ set by (a) $a_5 > 0$, (b) $R_2 > 0$ and (c) $R_3 > 0$, and (d) the frequency at which the loop oscillates at the stability bound. At the pilot gain $\Lambda = 3.24$, find for the oscillatory mode (e) $\zeta$ and (f) $\omega_n$, and (g) the slower of the two real poles.`,
            parts: [bnum('(a) From $a_5$', 17.136 / 16.5), bnum('(b) From $R_2$', 41.05144 / 34.32), bnum('(c) From $R_3$', L1610), bnum('(d) $\\omega$', 2.757735, 'rad/s'), bnum('(e) $\\zeta$', 0.1100645), bnum('(f) $\\omega_n$', 4.691225, 'rad/s'), bnum('(g) Slow real pole', -0.312931, 's⁻¹')],
            printed: [null, null, 1.3096, null, 0.11, null, null],
            hints: [T`$R_2 = 6.62(11\Lambda - 6.212) - (38.5\Lambda - 0.072) = 34.32\Lambda - 41.051$.`, T`$R_3$ is a quadratic in $\Lambda$: $1321.32\Lambda^2 - 2306.054\Lambda + 753.931$; take its larger root. At the bound, substitute $p = j\omega$: the imaginary part gives $\omega^2 = a_4/a_2$.`],
            steps: [T`(a) $\Lambda > 17.136/16.5 = 1.0385$ (the other coefficients need less). (b) $\Lambda > 41.051/34.32 = 1.1961$.`,
                T`(c) $R_3 = (34.32\Lambda - 41.051)(38.5\Lambda - 0.072) - 43.824(16.5\Lambda - 17.136) = 1321.32\Lambda^2 - 2306.05\Lambda + 753.93$, whose larger root is $1.3096$: the book's answer, $\Lambda > 1.3096$, the binding bound.`,
                T`(d) At $\Lambda = 1.3096$: $a_2\omega^2 = a_4$ gives $\omega^2 = 50.347/6.62 = 7.605$, $\omega = 2.758$ rad/s.`,
                T`(e)–(g) At $\Lambda = 3.24$ the roots are $-0.516 \pm j4.663$, $-5.274$ and $-0.313$: $\omega_n = 4.691$ rad/s and $\zeta = 0.516/4.691 = 0.110$, the 50 %-per-cycle decay the book cites. The slow real pole at $-0.313$ (time constant 3.2 s) will dominate the later response, with the lightly damped oscillation on top at first.`],
            changes: 'Parts 16.10.3 and 16.10.4 of the book’s problem; its printed bound matches. The MATLAB loci and residues are left out. Hints and worked steps added.',
            // a Routh array built row by row, each bound where a first-column entry changes sign; the stability bound again from the numerical roots, and the roots at Λ = 3.24
            verify: () => { const col = (L, k) => routh(ch1610(L))[k], Lub = bisect(L => maxRe(ch1610(L)), 1.25, 2), r = roots(ch1610(3.24)), pair = r.find(x => x.im > 0.1), slow = r.filter(x => Math.abs(x.im) < 1e-7).sort((a, b) => b.re - a.re)[0];
                return [bisect(L => col(L, 4), 0.9, 1.2), bisect(L => col(L, 2), 0.9, 1.5), Lub, crossW(ch1610(Lub)), -pair.re / C.abs(pair), C.abs(pair), slow.re]; }})
    ]);

    /* ---- chapter 17 ---- */
    const ol173 = (L, w) => vec(L * 9e4, [], [0, 100, [300 * Math.SQRT2, 9e4]], w);
    chapter('hallauer', {no: 17, title: 'Introduction to System Stability: Frequency-Response Criteria', url: chUrl(17), topic: 'control', level: 4, from: FROM, minutes: '20–40 min',
        prereq: 'Open-loop transfer functions, Bode diagrams, and Routh’s criteria.',
        idea: 'Stability can be read from the open-loop frequency response: at the phase-crossover frequency (−180°) the magnitude ratio must be below 1, and the gain margin says by what factor the gain could rise; at the gain-crossover frequency (magnitude 1) the phase margin says how much more lag the loop could take. Both predict the neutral-stability gain that Routh’s criteria give.'}, [
        H('17.1', {topic: 'signals', level: 2, title: 'An RC band-pass filter', text: T`An RC band-pass filter has $TF(s) = \dfrac{\omega_Ls}{(s + \omega_H)(s + \omega_L)}$ with $\omega_H = 5$ rad/s and $\omega_L = 500$ rad/s. Its frequency response is $MR(\omega)e^{j\phi(\omega)}$, with $\phi = \pi/2 - \tan^{-1}(\omega/\omega_H) - \tan^{-1}(\omega/\omega_L)$. Find $MR$ and $\phi$ (in degrees) at (a), (b) $\omega = 50$ rad/s, (c), (d) $\omega = 5$ rad/s and (e), (f) $\omega = 5000$ rad/s.`,
            parts: [bnum('(a) $MR(50)$', 0.990099), deg('(b) $\\phi(50)$', 0), bnum('(c) $MR(5)$', 0.7070714), deg('(d) $\\phi(5)$', 44.42706), bnum('(e) $MR(5000)$', 0.09950367), deg('(f) $\\phi(5000)$', -84.23211)],
            hints: [T`Draw vectors to $j\omega$ from the zero at 0 and the poles at $-\omega_H$ and $-\omega_L$: $MR = \dfrac{\omega_L\,\omega}{\sqrt{\omega^2 + \omega_H^2}\sqrt{\omega^2 + \omega_L^2}}$.`, T`At $\omega = \sqrt{\omega_H\omega_L} = 50$ the two arctangents are complementary.`],
            steps: [T`(a) $\dfrac{500 \times 50}{\sqrt{2525}\sqrt{252\,500}} = 0.9901$. (b) $90° - 84.29° - 5.71° = 0°$: the centre of the pass band.`,
                T`(c) $\dfrac{2500}{7.071 \times 500.02} = 0.7071$. (d) $90° - 45° - 0.57° = 44.43°$: the lower break, nearly a pure high-pass there.`,
                T`(e) $\dfrac{2.5\times10^6}{5000 \times 5024.9} = 0.0995$. (f) $90° - 89.94° - 84.29° = -84.23°$: a decade above the upper break, it rolls off like a low-pass.`],
            changes: 'Parts 17.1.1 and 17.1.2 of the book’s problem: its Bode diagram, asked for at three frequencies. Hints and worked steps added.',
            // simulate the filter as a high-pass stage then a low-pass stage, and take the steady sinusoid's amplitude and phase by projection
            verify: () => [50, 5, 5000].flatMap(w => { const h = harm((t, x) => [w * Math.cos(w * t) - 5 * x[0], 500 * (x[0] - x[1])], [0, 0], w, 3, x => x[1], w > 1000 ? 100 : 400); return [h.amp, Math.round(h.ph * 1e4) / 1e4]; })}),
        H('17.3', {title: 'Margins of a filtered position loop', text: T`A damped rotor with position feedback through a second-order low-pass filter has open-loop transfer function $\Lambda\dfrac{\omega_b^2}{s(s + c_\theta/J)(s^2 + 2\gamma\omega_bs + \omega_b^2)}$ with $\omega_b = 300$ rad/s, $c_\theta/J = 100\ \text{s}^{-1}$ and $\gamma = 1/\sqrt2$. Find (a) the phase-crossover frequency and (b) the neutral-stability gain $\Lambda_{ns}$. For $\Lambda = 3400\ \text{s}^{-2}$, find (c) the gain margin, (d) the same in dB, (e) the gain-crossover frequency and (f) the phase margin.`,
            parts: [bnum('(a) Phase crossover', 131.0226, 'rad/s'), bnum('(b) $\\Lambda_{ns}$', 21985.01, 's⁻²'), bnum('(c) GM', 21985.01 / 3400), bnum('(d) GM', 20 * Math.log10(21985.01 / 3400), 'dB'), bnum('(e) Gain crossover', 32.34745, 'rad/s'), deg('(f) PM', 63.30443)],
            printed: [null, 22000, null, null, null, null],
            hints: [T`Phase: $-90° - \tan^{-1}(\omega/100) - \tan^{-1}\dfrac{2\gamma\omega_b\omega}{\omega_b^2 - \omega^2}$; find where it is $-180°$. $\Lambda_{ns} = 1/MR_1$ there.`, T`$GM = \Lambda_{ns}/\Lambda$; $PM = 180° + \angle OLFRF$ where $MR = 1$.`],
            steps: [T`(a) Solving $\tan^{-1}(\omega/100) + \tan^{-1}\dfrac{424.3\omega}{90\,000 - \omega^2} = 90°$ gives $\omega = 131.0$ rad/s.`,
                T`(b) There $MR_1 = \dfrac{90\,000}{(131.0)(164.8)(91\,620)} = 4.548\times10^{-5}$ for $\Lambda = 1$, so $\Lambda_{ns} = 1/MR_1 = 21\,985\ \text{s}^{-2}$, the book's 22 000; Routh's criteria give the same.`,
                T`(c) $21\,985/3400 = 6.47$. (d) $20\log_{10}6.47 = 16.2$ dB.`, T`(e) $MR = 1$ at $\omega = 32.35$ rad/s. (f) The phase there is $-116.7°$, so $PM = 63.3°$: comfortable margins, consistent with $\zeta \approx 0.7$.`],
            changes: 'Part 17.3.2 of the book’s problem; the MATLAB Bode diagram and margin command are asked for as their numbers. Hints and worked steps added.',
            // the neutral gain and crossing frequency from the closed-loop roots (bisection on the largest real part); the gain crossover and phase margin by the vector method
            verify: () => { const ch = L => [1, 100 + 300 * Math.SQRT2, 9e4 + 100 * 300 * Math.SQRT2, 9e6, 9e4 * L], Lns = bisect(L => maxRe(ch(L)), 1e3, 1e5), wg = bisect(w => ol173(3400, w).mag - 1, 1, 1000);
                return [crossW(ch(Lns)), Lns, Lns / 3400, 20 * Math.log10(Lns / 3400), wg, 180 + ol173(3400, wg).ph]; }}),
        H('17.6', {title: 'Margins of the tape-drive speed loop', figs: ['p17.6'], text: T`The tape-drive speed loop of Problem 16.7 (figure: $\tau_a = 1.0$ s, $J = 4.0$ N·m·s², $c_\theta = 1.0$ N·m·s, $K_p = 1.25$ V·s/rad, $\tau_p = 0.5$ s) has $\dfrac{P}{E_{in}} = \dfrac{K_a}{J\tau_a}\dfrac{s + 1/\tau_p}{(s + c_\theta/J)(s + 1/\tau_a)(s + 1/\tau_p) + \Lambda}$ with $\Lambda = K_aK_p/(J\tau_a\tau_p)$. Find (a) the $K_a$ that makes the steady speed 0.750 rad/s per volt of input and (b) the $\Lambda$ it gives. Its open-loop frequency response is $\dfrac{\Lambda}{(j\omega + 0.25)(j\omega + 1)(j\omega + 2)}$. Find (c) the phase-crossover frequency, (d) the gain margin for $\Lambda = 1$ and (e) for the $\Lambda$ of (b), and, for that $\Lambda$, (f) the gain-crossover frequency and (g) the phase margin.`,
            parts: [bnum('(a) $K_a$', 12, 'N·m/V'), bnum('(b) $\\Lambda$', 7.5, 's⁻³'), bnum('(c) $\\omega_{ns}$', Math.sqrt(11) / 2, 'rad/s'), bnum('(d) GM for $\\Lambda = 1$', 8.4375), bnum('(e) GM', 1.125), bnum('(f) Gain crossover', 1.56755, 'rad/s'), deg('(g) PM', 3.508369)],
            printed: [null, 7.5, null, 8.4375, null, null, null],
            hints: [T`Final-value theorem: $\dfrac{p}{e_{in}} \to \dfrac{K_a/(J\tau_a\tau_p)}{0.5 + \Lambda}$, and $\Lambda = 0.625K_a$.`, T`Phase crossover where $\tan^{-1}4\omega + \tan^{-1}\omega + \tan^{-1}(\omega/2) = 180°$; then $GM = 1/MR$ there.`],
            steps: [T`(a) $\dfrac{0.5K_a}{0.5 + 0.625K_a} = 0.75$: $0.03125K_a = 0.375$, $K_a = 12$ N·m/V. (b) $\Lambda = 0.625 \times 12 = 7.50\ \text{s}^{-3}$.`,
                T`(c) $\omega_{ns} = \sqrt{11}/2 = 1.658$ rad/s, the crossing found in Problem 16.7. (d) $MR_1 = 1/\sqrt{(2.8125)(3.75)(6.75)} = 0.1185$, so $GM_1 = 8.4375$, equal to $\Lambda_{ub}$.`,
                T`(e) $8.4375/7.5 = 1.125$. (f) $(\omega^2 + 0.0625)(\omega^2 + 1)(\omega^2 + 4) = 56.25$ gives $\omega_1 = 1.568$ rad/s.`,
                T`(g) The phase there is $-176.5°$: $PM = 3.5°$. A gain margin of 1.125 and a phase margin of 3.5° mean a barely stable, badly ringing loop: its closed-loop poles are $-0.036 \pm j1.586$, so it rings for about 110 s. The steady-state requirement costs nearly all the stability.`],
            changes: 'Parts 17.6.1–17.6.3 of the book’s problem; its printed Λ and GM₁ match. The Nyquist plot is left out. Hints and worked steps added.',
            // K_a by bisection on the steady speed, from the loop's state equations (actuator moment, tape speed, sensor) with their derivatives set to zero; ω_ns and GM from the closed-loop roots; ω₁ and PM by the vector method
            verify: () => { const dc = Ka => NUM.solve([[-1, 0, -1.25 * Ka], [1, -1, 0], [0, 1, -1]], [-Ka, 0, 0])[1], Ka = bisect(K => dc(K) - 0.75, 1, 50), L = Ka * 1.25 / 2;
                const ch = Lm => [1, 3.25, 2.75, 0.5 + Lm], Lub = bisect(Lm => maxRe(ch(Lm)), 1, 20), w1 = bisect(w => vec(L, [], [0.25, 1, 2], w).mag - 1, 0.1, 3);
                return [Ka, L, crossW(ch(Lub)), Lub, Lub / L, w1, 180 + vec(L, [], [0.25, 1, 2], w1).ph]; }}),
        H('17.7', {title: 'A loop with an inner feedback gain', figs: ['p17.7'], text: T`Combining the two loops in the block diagram gives $G(s) = \dfrac{4}{s(s + 1)(s + 3)}$ and $H(s) = \dfrac{s + 2 + K}{s + 2}$, so the characteristic equation is $p^4 + 6p^3 + 11p^2 + 10p + (8 + 4K) = 0$. Find (a) the lower and (b) the upper bound of $K$ for stability, and (c) the frequency of oscillation at the upper bound. With $GH(j\omega)$ as the open-loop frequency response, find (d) the phase margin for $K = 0$ and (e) the $K$ that gives a phase margin of $35°$.`,
            parts: [bnum('(a) Lower bound', -2), bnum('(b) Upper bound', 272 / 144), bnum('(c) $\\omega$', Math.sqrt(10 / 6), 'rad/s'), deg('(d) PM, $K = 0$', 29.7738), bnum('(e) $K$ for 35°', -0.216305)],
            hints: [T`Routh for a quartic: $a_5 = 8 + 4K > 0$, $R_2 = 6 \times 11 - 10 = 56 > 0$, $R_3 = 56 \times 10 - 36(8 + 4K) > 0$.`, T`$GH(j\omega) = \dfrac{4(j\omega + 2 + K)}{j\omega(j\omega + 1)(j\omega + 3)(j\omega + 2)}$; with $K = 0$ it is $\dfrac{4}{j\omega(j\omega + 1)(j\omega + 3)}$.`],
            steps: [T`(a) $K > -2$. (b) $560 - 288 - 144K > 0$: $K < 272/144 = 1.889$.`, T`(c) At the bound $\omega^2 = a_4/a_2 = 10/6$: $\omega = 1.291$ rad/s.`,
                T`(d) $K = 0$: $MR = 1$ where $\omega\sqrt{\omega^2 + 1}\sqrt{\omega^2 + 9} = 4$, $\omega = 0.932$ rad/s; the phase there is $-90° - 43.0° - 17.3° = -150.2°$, so $PM = 29.8°$.`,
                T`(e) More margin needs less gain, so $K < 0$: searching gives $K = -0.216$ (gain crossover $0.876$ rad/s). Here $K$ adds a zero and changes the gain at once, so it does not act like $\Lambda$, as the book warns.`],
            changes: 'Parts 17.7.1 and 17.7.2 of the book’s problem; the phase margin at K = 0 is added. The Nyquist plots are left out. Hints and worked steps added.',
            // the bounds by bisection on the closed-loop roots' largest real part; the margins by the vector method, K by bisection on the margin
            verify: () => { const ch = K => [1, 6, 11, 10, 8 + 4 * K], up = bisect(K => maxRe(ch(K)), 0, 5), pm = K => { const w = bisect(w => vec(4, [2 + K], [0, 1, 3, 2], w).mag - 1, 0.01, 10); return 180 + vec(4, [2 + K], [0, 1, 3, 2], w).ph; };
                return [bisect(K => maxRe(ch(K)), -3, -1), up, crossW(ch(up)), pm(0), bisect(K => pm(K) - 35, -1.9, 1.8)]; }})
    ]);
}
