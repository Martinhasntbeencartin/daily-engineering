/* MIT OpenCourseWare 6.061 Introduction to Electric Power Systems, Spring 2011 (James Kirtley; CC BY-NC-SA 4.0):
   problems from its eleven problem sets and two quizzes, named by set or quiz ("Problem set 3, problem 4"; "Quiz 2,
   problem 3"). Several sets assign problems from the course notes ("Problem 2.7 from the text") whose statements the
   posted notes leave out; those are restated here from the data in the course's posted solutions and scripts, and the
   problem's changes note says so. The course posts solutions, so the planned answers were checked against them; every
   answer is also recomputed another way in verify(): phasor circuits solved as complex networks, long lines as chains
   of many short LC sections, switching converters and line transients stepped through time, machine operating points
   found by bisection on the power and reactive-power conditions, and forces by virtual work on the stored energy.
   Corrected here, with the course's value named in the changes note: problem set 3, problem 5 (the solution prints
   9,959 V for unity power factor, which is its 0.9 power-factor square root; the unity value is 9,950 V) and quiz 2,
   problem 4 (the field current is printed 1,424.2 A; √2 × 1000 A = 1,414.2 A).
   Left out: sketches and MATLAB plots asked for on their own, the 6.690-only extensions, problems that need the
   notes' own statements and whose solutions do not give all the data (problem set 3, problem 1; problem set 5,
   problems 3–5; problem set 6, problems 1–3; problem set 7, problems 1–2; problem set 8, problems 1 and 3; problem set
   10, problems 1 and 3–5; problem set 11, problems 2a, 3 and 5), and problem set 1's circuit warm-ups.
   Figures: the course's own, cut from its PDFs. None shows an answer.
   One batch, Levels 1–4, starting at FROM, after every other book's start, so no day already shown changes. */
{
    const OCW = 'https://ocw.mit.edu/courses/6-061-introduction-to-electric-power-systems-spring-2011/';
    const url = p => `${OCW}resources/mit6_061s11_${p}/`;
    const FROM = '2027-01-08'; // later than every other book's start, so no day already shown changes
    book('mit6061', {
        title: '6.061 Introduction to Electric Power Systems', short: 'MIT 6.061', author: 'James Kirtley (MIT OpenCourseWare)', kind: 'Open course (MIT OCW)',
        url: OCW, license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/', chapterCount: 13, part: 'course', unit: 'problem',
        scope: '11 problem sets and 2 quizzes',
        about: 'MIT’s first course in electric power, Spring 2011: AC power and reactive compensation, switching converters, three-phase systems and transformers, transmission lines as circuits and as waves, symmetrical components and faults, HVDC, magnetic circuits and forces, and DC, induction and synchronous machines.',
        changes: 'A problem from the course’s problem sets or quizzes, typeset. Problems the sets take from the course notes are restated from the data in the posted solutions. Every answer is checked against the course’s solution and worked out a second way; hints and worked steps added.'
    });
    const F = (w, h, alt, cap) => [w, h, alt, cap];
    const PS = (n, p) => `Problem set ${n}, problem ${p}`, QZ = (n, p) => `Quiz ${n}, problem ${p}`;
    Object.assign(BOOKS.mit6061.figures, {
        'ps2-3': F(260, 113, 'A current source I, an open switch, a capacitor C and a resistor R, all four in parallel.', PS(2, 3)),
        'ps2-4': F(333, 112, 'A buck converter: a 50 V source and a switch feed a node that has a diode to the source’s negative side; from that node a 20 mH inductor feeds a 4 Ω load whose voltage is v_o.', PS(2, 4)),
        'ps3-3': F(335, 95, 'A boost converter: the source V_S feeds the inductor L; a transistor switch from the inductor’s far end to ground; from the same point a diode feeds R and C in parallel.', PS(3, 3)),
        'ps3-4': F(375, 96, 'An 8,000 V source with C_s across it feeds a series reactance ωL = 12 Ω; at the far end C_r and the 100 Ω load are in parallel.', PS(3, 4)),
        'ps3-5': F(300, 165, 'A current source I on the left, with terminal voltage V across it, connects through a series reactance jX to a voltage source V_S on the right.', PS(3, 5)),
        'ps4-2': F(413, 95, 'The source V_s with a shunt reactance −jX_C across it feeds R in series with jX_L; at the far end a second −jX_C and the source V_r.', PS(4, 2)),
        'ps4-3': F(420, 259, 'Six resistive loads on terminals A, B and C. Load A: 120 Ω from each terminal to a common star point. Load B: the same, with the star point grounded. Load C: 360 Ω from A to B. Load D: 360 Ω on each side of a delta. Load E: 360 Ω from A to C and 360 Ω from A to B. Load F: 120 Ω from A and 120 Ω from B to a grounded point.', PS(4, 3)),
        'ps4-4a': F(330, 199, 'A star of three current sources drives three 10 Ω load resistors, with voltages v_a, v_b and v_c, joined at a star point; a resistor carrying the voltage v_g joins that star point back to the sources’ star point.', PS(4, 4)),
        'ps4-4b': F(330, 167, 'Three square-wave currents i_a, i_b and i_c, each positive for half a cycle and negative for the other half, shifted from one another by 120°; tick marks every π/3.', PS(4, 4)),
        'ps4-5': F(300, 131, 'An ungrounded star of sources v_a, v_b and v_c drives a star of resistors: 2 Ω in phase a, 1 Ω in phases b and c.', PS(4, 5)),
        'ps5-1': F(415, 108, 'A source V_s at the left end of a 100 km two-conductor line; at the right end a switch connects a resistor across the line.', PS(5, 1)),
        'ps7-3': F(300, 298, 'Two identical U-shaped core halves facing each other across a small gap g. Labelled: depth D, leg width W, window width W_w and window height H.', PS(7, 3)),
        'ps7-4': F(415, 205, 'A maglev car on a T-shaped guideway: under each side, car-mounted poles with coils (alternating ⊗ and ⊙) face a stationary rail across a gap g; rail and pole width w, pole length L_p, gap between poles L_g.', PS(7, 4)),
        'q1-1': F(415, 192, 'Three single-phase transformers, turns N_1 : N_2. Their primaries, fed at terminals a, b and c with currents I_a, I_b and I_c, are connected in delta; their secondaries are connected in star. A single resistor joins the outer ends of the a and b secondaries.', QZ(1, 1)),
        'q1-2a': F(440, 67, 'Two voltage sources V_1 and V_2 joined by a line drawn as a series reactance jX.', QZ(1, 2)),
        'q1-2b': F(220, 155, 'Three capacitors of reactance X_c connected in star.', QZ(1, 2)),
        'q2-2': F(330, 224, 'A U-shaped lift magnet, pole width w = 10 cm and depth D = 10 cm, with a 100-turn coil carrying I around its back; a slab below it across a gap g at each pole.', QZ(2, 2)),
        'q2-3': F(300, 145, 'An induction motor’s equivalent circuit: the source V, then jX_1 in series, jX_m across, then jX_2 in series with R_2/s.', QZ(2, 3)),
    });

    const g = (v, s = 4) => String(roundSig(v, s)); // a value in the steps, to s significant figures
    const ang = (label, v) => ({...bnum(label, v, '°'), abs: 0.2});
    const W60 = 2 * Math.PI * 60, MU0 = 4e-7 * Math.PI, DEG = 180 / Math.PI;
    const pol = (m, d) => cx(m * Math.cos(d / DEG), m * Math.sin(d / DEG)), sc = (a, k) => cx(a.re * k, a.im * k), conj = a => cx(a.re, -a.im);
    const par = (a, b) => cd(cm(a, b), ca(a, b));
    const bis = (f, a, b) => { let fa = f(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
    const argmax = (f, a, b) => { for (let i = 0; i < 200; i++) { const m1 = a + (b - a) / 3, m2 = b - (b - a) / 3; if (f(m1) < f(m2)) a = m1; else b = m2; } return (a + b) / 2; };
    /* A lossless line as a chain of n short LC sections (series L dz, shunt C dz): the ABCD matrix [[A, B], [C, D]]. */
    const ladder = (L, Cap, len, w, n = 4000) => {
        const dz = len / n, z = cx(0, w * L * dz), y = cx(0, w * Cap * dz);
        let M = [[cx(1), cx(0)], [cx(0), cx(1)]];
        const S = [[ca(cx(1), sc(cm(z, y), 0.5)), z], [cm(y, ca(cx(1), sc(cm(z, y), 0.25))), ca(cx(1), sc(cm(z, y), 0.5))]]; // a symmetric π section: y/2, z, y/2
        const mul = (P, Q) => [[ca(cm(P[0][0], Q[0][0]), cm(P[0][1], Q[1][0])), ca(cm(P[0][0], Q[0][1]), cm(P[0][1], Q[1][1]))], [ca(cm(P[1][0], Q[0][0]), cm(P[1][1], Q[1][0])), ca(cm(P[1][0], Q[0][1]), cm(P[1][1], Q[1][1]))]];
        for (let k = 0; k < n; k++) M = mul(M, S);
        return M;
    };
    /* Waves on a lossless line, stepped cell by cell: fwd and bwd hold the travelling voltages in n cells; the ends apply
       their own conditions each step (srcEnd turns the arriving backward wave into the launched forward one, loadEnd the
       reverse). Returns the voltage at the probe cell through time. */
    const waves = ({n, steps, v0, srcEnd, loadEnd, probe}) => {
        let f = Array(n).fill(v0 / 2), b = Array(n).fill(v0 / 2); const out = [];
        for (let t = 0; t < steps; t++) {
            const atSrc = b[0], atLoad = f[n - 1]; // the waves arriving at each end
            f = [srcEnd(atSrc, t), ...f.slice(0, n - 1)]; b = [...b.slice(1), loadEnd(atLoad, t)];
            out.push(f[probe] + b[probe]);
        }
        return out;
    };
    let order = 0;
    const Q = (q, it) => ({n: ++order, q, ...it});

    /* ---------------- Problem set 1: the power business ---------------- */
    chapter('mit6061', {slug: 'ps1', title: 'Problem set 1', word: 'problem', url: url('assn01'), topic: 'power', level: 1, from: FROM, minutes: '10–15 min',
        prereq: T`Power is voltage times current and energy is power times time; $1\,\text{kWh} = 3600\,\text{kJ}$, and a year of 365.25 days is 8766 hours.`,
        idea: 'The course opens with the arithmetic of the power business: how much heat a load gives, how much fuel a plant burns for each kilowatt-hour, and how much carbon dioxide comes out of the stack.'}, [
        Q('1', {title: 'Fuel and carbon per kilowatt-hour', text: T`(a) An electric heater draws 50 A at 240 V. Find its power and the heat it gives in one hour.
            (b) A plant’s heat rate is the fuel energy it burns per kWh it sends out. Find the heat rate of a plant that is 50% efficient.
            (c) A 1000 MW coal plant has a heat rate of 11,600 kJ/kWh and burns coal holding 32.6 MJ/kg. Find the coal it burns per kWh, and in a year at full output (365.25 days).
            (d) A 600 MW plant has a heat rate of 10,000 kJ/kWh and burns fuel holding 32.6 MJ/kg, each kilogram of which makes 2.96 kg of CO₂. Find the CO₂ per kWh, and in a year at full output.`,
            parts: [bnum('(a) Heater power', 12, 'kW'), bnum('(a) Heat in one hour', 43.2, 'MJ'), bnum('(b) Heat rate', 7200, 'kJ/kWh'), bnum('(c) Coal per kWh', 11600 / 32600, 'kg'), bnum('(c) Coal per year', 11600 / 32600 * 1e6 * 8766 / 1e9, 'million tonnes'), bnum('(d) CO₂ per kWh', 10000 / 32600 * 2.96, 'kg'), bnum('(d) CO₂ per year', 10000 / 32600 * 2.96 * 6e5 * 8766 / 1e9, 'million tonnes')],
            hints: [T`A kWh of electricity is 3600 kJ. A plant that turns fraction $\eta$ of its fuel into electricity burns $3600/\eta$ kJ of fuel per kWh.`, T`Fuel per kWh is the heat rate divided by the fuel’s energy per kilogram. A year at full output is $P \times 8766\,\text{h}$ of energy.`],
            steps: [T`(a) $P = 240 \times 50 = 12\,\text{kW}$; in an hour that is $12\,\text{kW} \times 3600\,\text{s} = 43.2\,\text{MJ}$.`, T`(b) $3600/0.5 = 7200\,\text{kJ/kWh}$.`,
                T`(c) $\dfrac{11{,}600}{32{,}600} = ${g(11600 / 32600)}\,\text{kg/kWh}$. A year: $10^6\,\text{kW} \times 8766\,\text{h} = 8.766\times10^9\,\text{kWh}$, so $${g(11600 / 32600 * 8.766)}\times10^9\,\text{kg}$, about ${g(11600 / 32600 * 8.766, 3)} million tonnes.`,
                T`(d) $\dfrac{10{,}000}{32{,}600} \times 2.96 = ${g(10000 / 32600 * 2.96)}\,\text{kg CO}_2/\text{kWh}$; over a year, $6\times10^5 \times 8766 = 5.26\times10^9\,\text{kWh}$, so ${g(10000 / 32600 * 2.96 * 6e5 * 8766 / 1e9, 3)} million tonnes: nearly a kilogram of CO₂ for every kilowatt-hour.`],
            changes: 'Problems 1–4 of chapter 1 of the course notes, restated from the posted solution and converted to metric: the course works in BTU (3,414 BTU/kWh; coal of 30,870 BTU/kg at 11,000 BTU/kWh; fuel of 30,890 BTU/kg at 9,500 BTU/kWh). Rounded metric values are used, so the answers differ slightly from its 0.3563 kg/kWh and 4.79 million tonnes.',
            verify: () => { const hour = 240 * 50 * 3600 / 1e6, yearKWh = P => P * 365.25 * 24, fuelKg = (kWh, rate) => kWh * rate / 32600;
                return [240 * 50 / 1e3, hour, 1 / 0.5 * 3600, fuelKg(1, 11600), fuelKg(yearKWh(1e6), 11600) / 1e9, fuelKg(1, 10000) * 2.96, fuelKg(yearKWh(6e5), 10000) * 2.96 / 1e9]; }}),
    ]);

    /* ---------------- Problem set 2: AC power, an RC transient, the buck converter ---------------- */
    const rk4 = (f, y, t0, t1, dt) => { let t = t0; while (t < t1 - 1e-15) { const h = Math.min(dt, t1 - t), k1 = f(t, y), k2 = f(t + h / 2, y.map((v, i) => v + h / 2 * k1[i])), k3 = f(t + h / 2, y.map((v, i) => v + h / 2 * k2[i])), k4 = f(t + h, y.map((v, i) => v + h * k3[i])); y = y.map((v, i) => v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])); t += h; } return y; };
    const buck = (() => { const a = 4 / 0.02 / 8000, im = 12.5 * (1 - Math.exp(-a / 2)) / (1 - Math.exp(-a)); return {im, il: im * Math.exp(-a / 2)}; })();
    chapter('mit6061', {slug: 'ps2', title: 'Problem set 2', word: 'problem', url: url('assn02'), topic: 'power', level: 2, from: FROM, minutes: '15–20 min',
        prereq: T`Phasors and complex power $S = VI^* = P + jQ$; a first-order circuit’s response $v = v_\infty + (v_0 - v_\infty)e^{-t/\tau}$; in steady state an inductor’s average voltage is zero.`,
        idea: 'Power in a parallel load, the transient and steady parts of a driven RC circuit, and the buck converter, which makes a lower DC voltage by chopping a higher one and smoothing it with an inductor.'}, [
        Q('1', {title: 'Power into a parallel R and L', level: 1, minutes: '5–10 min', text: T`A 120 V (RMS) source feeds a 10 Ω resistor and an inductor of reactance 20 Ω connected in parallel. Find the magnitude of the source current, the real and reactive power, and the power factor.`,
            parts: [bnum('$|I|$', Math.hypot(12, 6), 'A'), bnum('$P$', 1440, 'W'), bnum('$Q$', 720, 'VAR'), bnum('Power factor', 12 / Math.hypot(12, 6))],
            printed: [null, 1440, 720, null],
            hints: [T`Each branch sees the full 120 V: $I_R = V/R$ is in phase with $V$, and $I_X = V/(jX)$ lags it by 90°.`, T`$P + jQ = VI^*$, with $V = 120$ as the reference.`],
            steps: [T`$I_R = 120/10 = 12\,\text{A}$ and $I_X = 120/(j20) = -j6\,\text{A}$, so $I = 12 - j6$ and $|I| = ${g(Math.hypot(12, 6))}\,\text{A}$.`, T`$P + jQ = 120 \times (12 + j6) = 1440 + j720$: 1440 W in the resistor and 720 VAR taken by the inductor.`, T`Power factor $= P/|S| = 1440/${g(120 * Math.hypot(12, 6))} = ${g(12 / Math.hypot(12, 6))}$, lagging.`],
            changes: 'Problem 2.7 of the course notes, restated from the posted solution; the power factor is asked as well.',
            verify: () => { const Z = par(cx(10), cx(0, 20)), I = cd(cx(120), Z), S = cm(cx(120), conj(I)); return [cabs(I), S.re, S.im, S.re / cabs(S)]; }}),
        Q('3', {title: 'An RC circuit switched onto a source', topic: 'circuits', figs: ['ps2-3'], text: T`In the circuit shown, $R = 500\,\Omega$ and $C = 40\,\mu\text{F}$. The switch has been closed for a long time; at $t = 0$ it opens.
            (a) With a constant source $I = 1\,\text{A}$, find the time constant and the capacitor voltage at $t = 20\,\text{ms}$.
            (b) With $I = \cos\omega t$ A and $\omega = 2\pi \times 60$, the voltage settles to $|V|\cos(\omega t + \theta)$. Find $|V|$ and $\theta$, and the value $A$ of the decaying term in $v(t) = |V|\cos(\omega t + \theta) + Ae^{-t/\tau}$.`,
            parts: [bnum('(a) $\\tau$', 20, 'ms'), bnum('(a) $v(20\\,\\text{ms})$', 500 * (1 - Math.exp(-1)), 'V'), bnum('(b) $|V|$', 500 / Math.hypot(1, W60 * 0.02), 'V'), ang('(b) $\\theta$', -Math.atan(W60 * 0.02) * DEG), bnum('(b) $A$', -500 / Math.hypot(1, W60 * 0.02) * Math.cos(Math.atan(W60 * 0.02)), 'V')],
            printed: [20, null, 65.74, null, null],
            hints: [T`With the switch closed the capacitor is shorted, so $v(0) = 0$. After it opens, $\tau = RC$ and the constant current ends up all in $R$: $v_\infty = IR$.`, T`For the sinusoid, $V = I\dfrac{R}{1 + j\omega RC}$. Then $A$ is whatever makes $v(0) = 0$.`],
            steps: [T`(a) $\tau = RC = 500 \times 40\,\mu\text{F} = 20\,\text{ms}$ and $v = 500(1 - e^{-t/\tau})$; at $t = \tau$, $v = 500(1 - e^{-1}) = ${g(500 * (1 - Math.exp(-1)))}\,\text{V}$.`,
                T`(b) $\omega RC = 377 \times 0.02 = ${g(W60 * 0.02)}$, so $|V| = \dfrac{500}{\sqrt{1 + ${g(W60 * 0.02)}^2}} = ${g(500 / Math.hypot(1, W60 * 0.02))}\,\text{V}$ and $\theta = -\tan^{-1}${g(W60 * 0.02)} = ${g(-Math.atan(W60 * 0.02) * DEG)}°$.`,
                T`$v(0) = 0$ needs $A = -|V|\cos\theta = ${g(-500 / Math.hypot(1, W60 * 0.02) * Math.cos(Math.atan(W60 * 0.02)))}\,\text{V}$: a small offset that dies away in a few tens of milliseconds.`],
            changes: 'The capacitor voltage at 20 ms and the value of the decaying term are asked for instead of the expressions, and the MATLAB simulation is left out.',
            verify: () => { const R = 500, Cc = 40e-6, dt = 1e-6, step = src => (t, y) => [(src(t) - y[0] / R) / Cc];
                const v20 = rk4(step(() => 1), [0], 0, 0.02, dt)[0], vEnd = rk4(step(() => 1), [0], 0, 0.5, 1e-5)[0], tau = 1e3 * vEnd / step(() => 1)(0, [0])[0]; // τ = final value ÷ starting slope
                const ac = step(t => Math.cos(W60 * t)), T0 = 0.3, y0 = rk4(ac, [0], 0, T0, dt)[0]; let y = y0, best = -1e9, tb = 0;
                for (let t = T0; t < T0 + 1 / 60; t += 2e-6) { y = rk4(ac, [y], t, t + 2e-6, dt)[0]; if (y > best) { best = y; tb = t + 2e-6; } }
                const th = -((W60 * tb * DEG) % 360), thN = th < -180 ? th + 360 : th, t1 = 0.004, ss = t => best * Math.cos(W60 * t + thN / DEG);
                return [tau, v20, best, thN, (rk4(ac, [0], 0, t1, dt)[0] - ss(t1)) * Math.exp(t1 / 0.02)]; }}),
        Q('4', {title: 'A buck converter’s output and ripple', figs: ['ps2-4'], text: T`In the buck converter shown (a 50 V source, a 20 mH inductor and a 4 Ω load), the switch closes 8,000 times a second and stays closed for a fraction $D$ of each period $T = 1/8000\,\text{s}$. The inductor current never falls to zero.
            (a) Find the average output voltage when $D = 0.3$. With $D = 0.5$, in steady state, find (b) the largest inductor current and (c) the peak-to-peak ripple of $v_o$.`,
            parts: [bnum('(a) Average $v_o$', 15, 'V'), bnum('(b) Largest current', buck.im, 'A'), bnum('(c) Ripple, peak to peak', 4 * (buck.im - buck.il), 'V')],
            printed: [null, null, 0.3125],
            hints: [T`In steady state the inductor’s average voltage is zero, so the load gets the average of the switched node: $D \times 50$ (the diode holds that node at zero while the switch is open).`, T`With the switch closed the current rises toward $V_s/R$ with $\tau = L/R = 5\,\text{ms}$; open, it decays toward zero. Steady state means it ends each period where it began.`],
            steps: [T`(a) $\langle v_o \rangle = DV_s = 0.3 \times 50 = 15\,\text{V}$.`,
                T`(b) Over the on time $DT = 62.5\,\mu\text{s}$, $i$ rises from $i_\ell$ to $i_m = \dfrac{V_s}{R} + \Big(i_\ell - \dfrac{V_s}{R}\Big)e^{-DT/\tau}$; over the off time it falls back: $i_\ell = i_me^{-(1-D)T/\tau}$. Together, $i_m = \dfrac{V_s}{R}\dfrac{1 - e^{-DT/\tau}}{1 - e^{-T/\tau}} = 12.5 \times \dfrac{1 - e^{-0.0125}}{1 - e^{-0.025}} = ${g(buck.im)}\,\text{A}$.`,
                T`(c) $i_\ell = ${g(buck.im)}\,e^{-0.0125} = ${g(buck.il)}\,\text{A}$, so the output ripples by $4 \times ${g(buck.im - buck.il, 3)} = ${g(4 * (buck.im - buck.il))}\,\text{V}$ around its 25 V average: about 1.2%. Almost exactly the triangle estimate $\dfrac{V_sD(1-D)T}{L}R = 0.3125\,\text{V}$, since the period is short beside $L/R$.`],
            changes: 'The average is asked at one duty cycle and the largest current is asked as well; the 6.690 ripple formula and simulation are left out.',
            verify: () => { // switch the 50 V on and off period after period, stepping the inductor current by RK4, until it repeats
                const sim = D => { const L = 0.02, R = 4, T = 1 / 8000, n = 400, h = T / n, on = Math.round(D * n); let i = 0, hi = 0, lo = 0, area = 0;
                    for (let p = 0; p < 600; p++) { area = 0; lo = i;
                        for (let k = 0; k < n; k++) { const f = x => ((k < on ? 50 : 0) - R * x) / L, k1 = f(i), k2 = f(i + h / 2 * k1), k3 = f(i + h / 2 * k2), k4 = f(i + h * k3), i2 = i + h / 6 * (k1 + 2 * k2 + 2 * k3 + k4);
                            area += R * (i + i2) / 2 * h; i = i2; if (k + 1 === on) hi = i; } }
                    return {avg: area / T, hi, lo, R}; };
                const a = sim(0.3), b = sim(0.5); return [a.avg, b.hi, b.R * (b.hi - b.lo)]; }}),
    ]);

    /* ---------------- Problem set 3: compensation, the boost converter, an inverter on the grid ---------------- */
    const ps3 = (() => { const X = W60 * 0.02, R = 10, vr = cd(cx(120 * R), cx(R, X)), Y = 1 / X - Math.sqrt(1 / X ** 2 - 1 / R ** 2); return {X, v: vr, vr: cabs(vr), C: Y / W60 * 1e6, Cmax: 1 / (W60 * X) * 1e6, Vmax: 120 * R / X}; })();
    const ps34 = (() => { const vr = cd(cx(8000 * 100), cx(100, 12)), Y = 1 / 12 - Math.sqrt(1 / 144 - 1 / 1e4); return {vr: cabs(vr), ph: cphase(vr), P: cabs(vr) ** 2 / 100, C: Y / W60 * 1e6}; })();
    const inv = psi => 1000 * Math.sin(psi) + Math.sqrt(1e8 - (1000 * Math.cos(psi)) ** 2), psi9 = Math.acos(0.9);
    chapter('mit6061', {slug: 'ps3', title: 'Problem set 3', word: 'problem', url: url('assn03'), topic: 'power', level: 2, from: FROM, minutes: '15–20 min',
        prereq: T`Voltage dividers with complex impedances; the receiving-end voltage of a line drawn as a series reactance; a switching converter’s volt-second balance (the inductor) and charge balance (the capacitor).`,
        idea: 'Holding up the far-end voltage of a line with capacitors, the boost converter, which makes a higher DC voltage from a lower one, and an inverter pushing current into the grid through a line reactance.'}, [
        Q('2', {title: 'A capacitor that holds up the load voltage', text: T`A 120 V (RMS), 60 Hz source feeds a 10 Ω load through a series inductance of 20 mH.
            (a) Find the magnitude of the load voltage. A capacitor $C$ is then connected across the load. (b) Find the smaller capacitance that makes the load voltage magnitude equal to the source’s, (c) the capacitance that makes the load voltage largest, and (d) that largest load voltage.`,
            parts: [bnum('(a) $|V_r|$', ps3.vr, 'V'), bnum('(b) $C$ for $|V_r| = 120$ V', ps3.C, 'µF'), bnum('(c) $C$ for the largest $|V_r|$', ps3.Cmax, 'µF'), bnum('(d) Largest $|V_r|$', ps3.Vmax, 'V')],
            printed: [null, 120, 351.8, 159],
            hints: [T`$X = \omega L = ${g(ps3.X)}\,\Omega$. Write $Y = \omega C$: then $\dfrac{V_r}{V_s} = \dfrac{1}{1 - XY + jX/R}$.`, T`$|V_r| = |V_s|$ when $(1 - XY)^2 + (X/R)^2 = 1$. The load voltage is largest when $1 - XY = 0$: the capacitor resonates with the line.`],
            steps: [T`(a) $V_r = 120\dfrac{R}{R + jX} = ${g(ps3.v.re)} - j${g(-ps3.v.im)}$, so $|V_r| = ${g(ps3.vr)}\,\text{V}$.`,
                T`(b) $(1 - XY)^2 = 1 - (X/R)^2$ gives $Y = \dfrac1X\Big(1 - \sqrt{1 - (X/R)^2}\Big) = ${g(ps3.C * W60 * 1e-6)}\,\text{S}$, so $C = Y/\omega = ${g(ps3.C)}\,\mu\text{F}$. (The other root, ${g((1 / ps3.X + Math.sqrt(1 / ps3.X ** 2 - 0.01)) / W60 * 1e6)} µF, overshoots and comes back.)`,
                T`(c) $XY = 1$: $C = \dfrac{1}{\omega X} = ${g(ps3.Cmax)}\,\mu\text{F}$. (d) Then $V_r = V_s\dfrac{R}{jX}$: $|V_r| = 120 \times \dfrac{10}{${g(ps3.X)}} = ${g(ps3.Vmax)}\,\text{V}$, a third more than the source.`],
            changes: 'Problem 2.11 of the course notes, restated from the posted solution; the phasor diagrams and the plot of voltage against capacitance are left out. The solution rounds (b) to 120 µF.',
            verify: () => { const Vr = Cf => { const Zp = par(cx(10), cd(cx(1), cx(0, W60 * Cf))); return cabs(cd(cm(cx(120), Zp), ca(Zp, cx(0, W60 * 0.02)))); };
                const c2 = bis(c => Vr(c * 1e-6) - 120, 10, 300), cm2 = argmax(c => Vr(c * 1e-6), 100, 600); return [cabs(cd(cx(1200), cx(10, W60 * 0.02))), c2, cm2, Vr(cm2 * 1e-6)]; }}),
        Q('3', {title: 'A boost converter at half duty', figs: ['ps3-3'], text: T`In the boost converter shown, $L = 10\,\text{mH}$, $C = 50\,\mu\text{F}$, $R = 40\,\Omega$ and $V_s = 10\,\text{V}$. The switch runs at 10 kHz and is on for $DT$ of each period $T$; the inductor current never falls to zero. With $D = 0.5$, find
            (a) the output voltage and (b) the average inductor current; (c) the peak-to-peak ripple in the inductor current, taking the output voltage as constant; and (d) the peak-to-peak ripple in the output voltage, taking the inductor current as constant.`,
            parts: [bnum('(a) $V_C$', 20, 'V'), bnum('(b) Average $i_L$', 1, 'A'), bnum('(c) $\\Delta i_L$', 0.05, 'A'), bnum('(d) $\\Delta v_C$', 0.5, 'V')],
            printed: [20, null, 0.05, 0.5],
            hints: [T`The inductor’s average voltage is zero. The switch end of the inductor sits at 0 for $DT$ and at $V_C$ for $(1 - D)T$, so its average is $V_C(1 - D)$, which must equal $V_s$.`, T`While the switch is on, $L\,\Delta i = V_sDT$, and the capacitor alone feeds the load: $C\,\Delta v = \dfrac{V_C}{R}DT$.`],
            steps: [T`(a) $V_C = \dfrac{V_s}{1 - D} = 20\,\text{V}$. (b) The load takes $20^2/40 = 10\,\text{W}$, and losslessly that comes from the source at 10 V: an average of 1 A in the inductor.`,
                T`(c) On for $50\,\mu\text{s}$ with 10 V across $L$: $\Delta i = \dfrac{10 \times 50\times10^{-6}}{0.01} = 0.05\,\text{A}$, a 5% ripple on the 1 A average.`,
                T`(d) Over the same $50\,\mu\text{s}$ the capacitor supplies the 0.5 A load: $\Delta v = \dfrac{0.5 \times 50\times10^{-6}}{50\times10^{-6}} = 0.5\,\text{V}$, or 2.5%.`],
            changes: 'The duty cycle is set to 0.5 throughout and the sketches, the question on the assumptions and the 6.690 simulation are left out.',
            verify: () => { const D = 0.5, T = 1e-4, Vc = bis(v => (v - 10) * (1 - D) - 10 * D, 10, 100), iL = Vc / 40 / (1 - D); // the off interval: L di = (V_C − V_s)(1 − D)T; the capacitor gains (i_L − V_C/R)(1 − D)T
                return [Vc, iL, (Vc - 10) * (1 - D) * T / 0.01, (iL - Vc / 40) * (1 - D) * T / 50e-6]; }}),
        Q('4', {title: 'Compensating a line at the receiving end', figs: ['ps3-4'], text: T`An 8,000 V (RMS), 60 Hz source feeds a 100 Ω load through a line represented by a reactance $\omega L = 12\,\Omega$. Capacitors $C_s$ and $C_r$ can be connected at either end.
            With both capacitors out, find (a) the magnitude of the load voltage, (b) its phase relative to the source and (c) the power in the load. (d) With $C_s$ still out, find the smaller $C_r$ that makes the load voltage magnitude equal to the source’s.`,
            parts: [bnum('(a) $|V_r|$', ps34.vr, 'V'), ang('(b) Phase of $V_r$', ps34.ph), bnum('(c) $P$', ps34.P / 1e3, 'kW'), bnum('(d) $C_r$', ps34.C, 'µF')],
            printed: [7940, -6.8, null, 1.6],
            hints: [T`Without the capacitors, $V_r = V_s\dfrac{R}{R + jX}$.`, T`With $C_r$ across the load, $\dfrac{V_r}{V_s} = \dfrac{1}{1 - XY + jX/R}$ with $Y = \omega C_r$; set its magnitude to 1.`],
            steps: [T`(a), (b) $V_r = 8000\dfrac{100}{100 + j12}$: $|V_r| = \dfrac{8000 \times 100}{\sqrt{100^2 + 12^2}} = ${g(ps34.vr)}\,\text{V}$, lagging the source by $\tan^{-1}0.12 = ${g(-ps34.ph)}°$.`,
                T`(c) $P = |V_r|^2/R = ${g(ps34.P / 1e3)}\,\text{kW}$.`,
                T`(d) $(1 - XY)^2 = 1 - (X/R)^2$: $Y = \dfrac{1}{12}\Big(1 - \sqrt{1 - 0.0144}\Big) = ${g(ps34.C * W60 * 1e-6)}\,\text{S}$, so $C_r = Y/377 = ${g(ps34.C)}\,\mu\text{F}$.`],
            changes: 'The phase and power are asked as numbers in place of the phasor diagram; the 6.690 plots are left out.',
            verify: () => { const Vr = Cf => { const Zr = par(cx(100), cd(cx(1), cx(0, W60 * Cf))); return cd(cm(cx(8000), Zr), ca(Zr, cx(0, 12))); }, v0 = Vr(1e-15);
                return [cabs(v0), cphase(v0), cabs(v0) ** 2 / 100 / 1e3, bis(c => cabs(Vr(c * 1e-6)) - 8000, 0.5, 5)]; }}),
        Q('5', {title: 'An inverter pushing current into the grid', level: 3, figs: ['ps3-5'], text: T`The current source represents an inverter injecting 250 A (RMS) into a power system, which is modelled as a 10 kV (RMS) source $V_S$ behind a line reactance $X = 4\,\Omega$. Find the magnitude of the inverter’s terminal voltage $V$ when it injects its current at
            (a) power factor 0.9, current lagging $V$; (b) unity power factor; (c) power factor 0.9, current leading $V$.`,
            parts: [bnum('(a) $|V|$, 0.9 lagging', inv(psi9), 'V'), bnum('(b) $|V|$, unity', inv(0), 'V'), bnum('(c) $|V|$, 0.9 leading', inv(-psi9), 'V')],
            printed: [10395, null, 9523.5],
            hints: [T`The current flows from $V$ through $jX$ into $V_S$: $V_S = V - jXI$. Take $V$ as the reference and $I = 250\angle{-\psi}$ (positive $\psi$ for lagging).`, T`$jXI = XI(\sin\psi + j\cos\psi)$, so $|V_S|^2 = (V - XI\sin\psi)^2 + (XI\cos\psi)^2$. Solve for $V$.`],
            steps: [T`$XI = 4 \times 250 = 1000\,\text{V}$, and $V = XI\sin\psi + \sqrt{V_S^2 - (XI\cos\psi)^2}$.`,
                T`(a) $\cos\psi = 0.9$, $\sin\psi = 0.4359$: $V = 435.9 + \sqrt{10^8 - 900^2} = 435.9 + 9959.4 = ${g(inv(psi9))}\,\text{V}$. A lagging injection supplies reactive power and pushes the voltage up.`,
                T`(b) $V = \sqrt{10^8 - 1000^2} = ${g(inv(0))}\,\text{V}$. (c) $V = -435.9 + 9959.4 = ${g(inv(-psi9))}\,\text{V}$: a leading injection absorbs reactive power and pulls the voltage down.`],
            changes: 'The solution prints 9,959.4 V for unity power factor, which is the square-root term of its two 0.9 power-factor cases; at unity, V = √(V_S² − (XI)²) = 9,949.9 V. The 6.690 plots are left out.',
            verify: () => [psi9, 0, -psi9].map(p => bis(v => cabs(cs(cx(v), cm(cx(0, 4), pol(250, -p * DEG)))) - 1e4, 9000, 11000))}),
    ]);

    /* ---------------- Problem set 4: a long line, a compensated line, three-phase loads ---------------- */
    const ln41 = (() => { const kl = W60 * 3e5 / 3e8, c = Math.cos(kl), s = Math.sin(kl), vr = cd(cx(5e5), cx(c, 0.8 * s)), is = sc(cm(vr, cx(0.8 * c, s)), 1 / 250), ss = cm(cx(5e5), conj(is));
        return {kl, c, s, open: 5e5 / c, isOpen: 5e5 * Math.tan(kl) / 250, vr: cabs(vr), is: cabs(is), P: ss.re, Q: ss.im}; })();
    const ln42 = (() => { const Yl = cd(cx(1), cx(1, 10)), Yc = cx(0, 1 / 60), V = 1e4;
        const S = d => { const vs = pol(V, d), vr = cx(V), il = cm(cs(vs, vr), Yl); return {ss: cm(vs, conj(ca(il, cm(vs, Yc)))), sr: cm(vr, conj(cs(il, cm(vr, Yc)))), il}; };
        const d = bis(x => S(x).sr.re - 7.5e6, 0, 90), s = S(d); return {d, Ps: s.ss.re, Qs: s.ss.im, Qr: s.sr.im, Il: cabs(s.il)}; })();
    const v3 = [pol(120, 0), pol(120, -120), pol(120, 120)];
    const ps45 = (() => { const [va, vb, vc] = v3, vn = cd(ca(ca(sc(va, 0.5), vb), vc), cx(2.5)); return {vn, ia: sc(cs(va, vn), 0.5), ib: cs(vb, vn)}; })();
    chapter('mit6061', {slug: 'ps4', title: 'Problem set 4', word: 'problem', url: url('assn04'), topic: 'power', level: 2, from: FROM, minutes: '15–20 min',
        prereq: T`Three-phase sources: $v_a$, $v_b$, $v_c$ of equal size, 120° apart, line-to-line voltage $\sqrt3$ times line-to-neutral. A lossless line of length $l$ and wavenumber $k = \omega/c$ links its ends by $V_s = V_r\cos kl + jZ_0I_r\sin kl$ and $I_s = I_r\cos kl + j\dfrac{V_r}{Z_0}\sin kl$.`,
        idea: 'A line hundreds of kilometres long behaves differently from a lumped reactance; how power flows over a line with capacitors at its ends; and what three-phase loads draw when they are balanced, unbalanced or not star-connected at all.'}, [
        Q('1', {title: 'A 300 km line, open and loaded', level: 3, minutes: '20–25 min', text: T`A lossless 300 km transmission line has characteristic impedance $Z_0 = 250\,\Omega$, and waves travel along it at $c = 3\times10^8\,\text{m/s}$. Its sending end is held at 500 kV (RMS), 60 Hz.
            (a) With the receiving end open, find the receiving-end voltage and the sending-end current. (b) With a resistor $R = 312.5\,\Omega$ across the receiving end, find the receiving-end voltage, the sending-end current, the power delivered to $R$ and the reactive power supplied by the source.`,
            parts: [bnum('(a) $|V_r|$, open', ln41.open / 1e3, 'kV'), bnum('(a) $|I_s|$, open', ln41.isOpen, 'A'), bnum('(b) $|V_r|$', ln41.vr / 1e3, 'kV'), bnum('(b) $|I_s|$', ln41.is, 'A'), bnum('(b) $P$', ln41.P / 1e6, 'MW'), bnum('(b) $Q_s$', ln41.Q / 1e6, 'MVAr')],
            printed: [537.764, 791.856, 512.662, 1701.9, 841.03, -129.538],
            hints: [T`$kl = \omega l/c$. With the end open, $I_r = 0$, so $V_s = V_r\cos kl$.`, T`With the resistor, $I_r = V_r/R$: then $V_s = V_r\Big(\cos kl + j\dfrac{Z_0}{R}\sin kl\Big)$ and $I_s = \dfrac{V_r}{Z_0}\Big(\dfrac{Z_0}{R}\cos kl + j\sin kl\Big)$.`],
            steps: [T`$kl = \dfrac{377 \times 3\times10^5}{3\times10^8} = ${g(ln41.kl)}\,\text{rad}$: the line is 6% of the 5,000 km wavelength. $\cos kl = ${g(ln41.c)}$, $\sin kl = ${g(ln41.s)}$.`,
                T`(a) $|V_r| = \dfrac{500}{${g(ln41.c)}} = ${g(ln41.open / 1e3)}\,\text{kV}$: the open line raises the voltage by 7.5%. $|I_s| = \dfrac{V_s\tan kl}{Z_0} = ${g(ln41.isOpen)}\,\text{A}$, all of it charging current.`,
                T`(b) $Z_0/R = 0.8$: $|V_r| = \dfrac{500}{|${g(ln41.c)} + j${g(0.8 * ln41.s)}|} = ${g(ln41.vr / 1e3)}\,\text{kV}$ and $P = |V_r|^2/R = ${g(ln41.P / 1e6)}\,\text{MW}$.`,
                T`$|I_s| = \dfrac{${g(ln41.vr / 1e3)}\,\text{kV}}{250}\,|${g(0.8 * ln41.c)} + j${g(ln41.s)}| = ${g(ln41.is)}\,\text{A}$, and $V_sI_s^* = ${g(ln41.P / 1e6)} ${ln41.Q < 0 ? '-' : '+'} j${g(Math.abs(ln41.Q) / 1e6)}\,\text{MVA}$. Below its surge-impedance load ($Z_0 = 250\,\Omega$, 1,000 MW) the line makes more reactive power than it uses, and the source has to absorb the surplus.`],
            changes: 'Problem 3.4 of the course notes, restated from the posted solution; the 250 Ω and 208 Ω loads, the plots and the compensation study are left out.',
            verify: () => { const M = ladder(250 / 3e8, 1 / (250 * 3e8), 3e5, W60), vrO = cd(cx(5e5), M[0][0]), isO = cm(M[1][0], vrO);
                const vr = cd(cx(5e5), ca(M[0][0], sc(M[0][1], 1 / 312.5))), is = ca(cm(M[1][0], vr), sc(cm(M[1][1], vr), 1 / 312.5)), ss = cm(cx(5e5), conj(is));
                return [cabs(vrO) / 1e3, cabs(isO), cabs(vr) / 1e3, cabs(is), ss.re / 1e6, ss.im / 1e6]; }}),
        Q('2', {title: 'Power over a line with capacitors at both ends', level: 4, minutes: '25–30 min', figs: ['ps4-2'], text: T`The line shown has $R = 1\,\Omega$ and $X_L = 10\,\Omega$ in series, with a shunt capacitive reactance $X_C = 60\,\Omega$ at each end. Both end voltages have magnitude 10 kV (RMS), and $V_s$ leads $V_r$ by $\delta$. Complex power is counted from the source into the line at the sending end, and from the line into the source at the receiving end.
            When 7,500 kW arrives at the receiving end, find (a) $\delta$, (b) the real power at the sending end, and the reactive power (c) at the sending end and (d) at the receiving end.`,
            parts: [ang('(a) $\\delta$', ln42.d), bnum('(b) $P_s$', ln42.Ps / 1e6, 'MW'), bnum('(c) $Q_s$', ln42.Qs / 1e6, 'MVAr'), bnum('(d) $Q_r$', ln42.Qr / 1e6, 'MVAr')],
            printed: [52.8557, 8.28451, 1.46664, -3.04509],
            hints: [T`The capacitors carry no real power. The line current is $I_L = \dfrac{V_s - V_r}{R + jX_L}$, and $P_r = \text{Re}\,V_rI_L^*$.`, T`With $|V| = 10\,\text{kV}$ and $\dfrac{1}{1 + j10} = \dfrac{1 - j10}{101}$, $P_r = \dfrac{|V|^2}{101}(\cos\delta - 1 + 10\sin\delta)$. Each capacitor adds $|V|^2/X_C = 1.667\,\text{MVAr}$ to the reactive power at its end.`],
            steps: [T`(a) $P_r = 7.5\,\text{MW}$ gives $\cos\delta + 10\sin\delta = 1 + 7.575 = 8.575$. Writing the left side as $\sqrt{101}\sin(\delta + 5.711°)$: $\delta = \sin^{-1}\dfrac{8.575}{10.05} - 5.711° = ${g(ln42.d)}°$.`,
                T`(b) $P_s = \dfrac{|V|^2}{101}(1 - \cos\delta + 10\sin\delta) = ${g(ln42.Ps / 1e6)}\,\text{MW}$. The difference, ${g((ln42.Ps - 7.5e6) / 1e3)} kW, is $|I_L|^2R$ with $|I_L| = ${g(ln42.Il)}\,\text{A}$.`,
                T`(c) The line takes $\dfrac{|V|^2}{101}\big(10(1 - \cos\delta) - \sin\delta\big)$ at the sending end, and the capacitor there supplies 1.667 MVAr of it: $Q_s = ${g(ln42.Qs / 1e6)}\,\text{MVAr}$.`,
                T`(d) At the receiving end the line delivers $\dfrac{|V|^2}{101}\big(10(\cos\delta - 1) - \sin\delta\big)$ and the capacitor adds 1.667 MVAr: $Q_r = ${g(ln42.Qr / 1e6)}\,\text{MVAr}$. Negative: the receiving source has to supply reactive power to the line.`],
            changes: 'The power circles are left out; the numbers are the posted solution’s.',
            verify: () => { const k = 1e8 / 101, d = Math.asin(8.575 / Math.sqrt(101)) - Math.atan(0.1), c = Math.cos(d), s = Math.sin(d);
                return [d * DEG, k * (1 - c + 10 * s) / 1e6, (k * (10 * (1 - c) - s) - 1e8 / 60) / 1e6, (k * (10 * (c - 1) - s) + 1e8 / 60) / 1e6]; }}),
        Q('3', {title: 'Six loads on a 120/208 V supply', level: 1, minutes: '10–15 min', figs: ['ps4-3'], text: T`A three-phase 120/208 V source has its star point grounded: $v_a$, $v_b$ and $v_c$ are 120 V (RMS) line to ground, 120° apart in the order a, b, c, and 208 V line to line. Its terminals A, B and C feed, one at a time, each of the six loads shown.
            Find the RMS current drawn from terminal A by load C; from terminal A by load D; from terminals A and B by load E; and the current in the ground connection of load F.`,
            parts: [bnum('Load C: $|i_a|$', 120 * Math.sqrt(3) / 360, 'A'), bnum('Load D: $|i_a|$', 1, 'A'), bnum('Load E: $|i_a|$', 1, 'A'), bnum('Load E: $|i_b|$', 120 * Math.sqrt(3) / 360, 'A'), bnum('Load F: ground current', 1, 'A')],
            hints: [T`Each resistor’s current is the voltage across it over its resistance; a line-to-line resistor sees 208 V. A terminal’s current is the sum of the currents of the resistors joined to it.`, T`Add phasors, not magnitudes: $v_a - v_b = 208\angle30°$ and $v_a - v_c = 208\angle{-30°}$.`],
            steps: [T`Load C: $|i_a| = 208/360 = ${g(120 * Math.sqrt(3) / 360)}\,\text{A}$, and $i_b = -i_a$. Load D: each delta resistor carries 0.5774 A and A’s two add at 60° to one another: $|i_a| = \sqrt3 \times 0.5774 = 1\,\text{A}$, the same as the star of 120 Ω (load A), which is its equivalent.`,
                T`Load E: $i_a = \dfrac{208\angle30° + 208\angle{-30°}}{360} = \dfrac{360\angle0°}{360} = 1\,\text{A}$, while B and C each carry only their own resistor’s 0.5774 A.`,
                T`Load F: the ground wire returns $\dfrac{v_a + v_b}{120} = \dfrac{120\angle{-60°}}{120}$: 1 A. The third phase is missing, so the currents no longer cancel.`],
            changes: 'Loads A and B, which draw 1 A in each phase, are left out, and the currents are asked as RMS magnitudes instead of time functions.',
            verify: () => { // sample instantaneous currents over one cycle and take their RMS values
                const N = 3600, rms = f => { let s = 0; for (let k = 0; k < N; k++) s += f(2 * Math.PI * (k + 0.5) / N) ** 2; return Math.sqrt(s / N); };
                const v = (x, ph) => Math.SQRT2 * 120 * Math.cos(x + ph * Math.PI / 180), a = x => v(x, 0), b = x => v(x, -120), c = x => v(x, 120);
                return [rms(x => (a(x) - b(x)) / 360), rms(x => (a(x) - b(x)) / 360 + (a(x) - c(x)) / 360), rms(x => (a(x) - b(x)) / 360 + (a(x) - c(x)) / 360), rms(x => (b(x) - a(x)) / 360), rms(x => (a(x) + b(x)) / 120)]; }}),
        Q('4', {title: 'Square-wave currents and a ground resistor', minutes: '10–15 min', figs: ['ps4-4a', 'ps4-4b'], text: T`A three-phase current source drives the resistive load shown: 10 Ω in each phase, with the load’s star point returned to the source’s through $R_g = 50\,\Omega$. The currents are the square waves shown, each $\pm100\,\text{A}$ and shifted 120° from the next.
            Find (a) the peak of $v_a$, (b) the peak of $v_g$, and (c) the frequency of $v_g$ as a multiple of the supply frequency.`,
            parts: [bnum('(a) Peak $|v_a|$', 1000, 'V'), bnum('(b) Peak $|v_g|$', 5000, 'V'), bnum('(c) Frequency of $v_g$ ÷ supply frequency', 3)],
            hints: [T`Each load resistor carries its own phase current, so $v_a = 10\,i_a$.`, T`The ground resistor carries $i_a + i_b + i_c$. Add the three square waves one sixth of a cycle at a time.`],
            steps: [T`(a) $v_a = 10 \times (\pm100) = \pm1000\,\text{V}$, a square wave like $i_a$; $v_b$ and $v_c$ are the same, shifted.`,
                T`(b) In every sixth of a cycle two currents have one sign and the third the other, so $i_a + i_b + i_c = \pm100\,\text{A}$, never zero. $v_g = 50 \times (\pm100) = \pm5000\,\text{V}$.`,
                T`(c) The sum changes sign every sixth of a cycle: a square wave at three times the supply frequency. Square waves are full of triple harmonics, which add in phase in the neutral instead of cancelling.`],
            changes: 'The dimensioned sketches are asked as their heights and the frequency of $v_g$.',
            verify: () => { const N = 6000, sq = (x, ph) => Math.cos(x + ph * Math.PI / 180) >= 0 ? 100 : -100; let va = 0, vg = 0, flipsA = 0, flipsG = 0, pa, pg;
                for (let k = 0; k < N; k++) { const x = 2 * Math.PI * (k + 0.5) / N, ia = sq(x, 0), ig = ia + sq(x, -120) + sq(x, 120);
                    va = Math.max(va, Math.abs(10 * ia)); vg = Math.max(vg, Math.abs(50 * ig)); if (k && ia !== pa) flipsA++; if (k && ig !== pg) flipsG++; pa = ia; pg = ig; }
                return [va, vg, flipsG / flipsA]; }}),
        Q('5', {title: 'An unbalanced star with no neutral wire', figs: ['ps4-5'], text: T`A balanced 120/208 V source, ungrounded, feeds a star of resistors: 2 Ω in phase a and 1 Ω in each of phases b and c. The load’s star point is not connected to the source’s.
            Find (a) the voltage between the two star points, and the current magnitudes in (b) phase a and (c) phase b.`,
            parts: [bnum('(a) $|V_n|$', cabs(ps45.vn), 'V'), bnum('(b) $|I_a|$', cabs(ps45.ia), 'A'), bnum('(c) $|I_b|$', cabs(ps45.ib), 'A')],
            printed: [24, 72, 109.98],
            hints: [T`With no neutral wire the three currents must add to zero: $\dfrac{v_a - V_n}{2} + \dfrac{v_b - V_n}{1} + \dfrac{v_c - V_n}{1} = 0$.`, T`$v_b + v_c = -v_a$ for a balanced set.`],
            steps: [T`(a) $V_n = \dfrac{v_a/2 + v_b + v_c}{1/2 + 1 + 1} = \dfrac{60 - 120}{2.5} = -24\,\text{V}$: the load’s star point shifts 24 V away from the lightly loaded phase.`,
                T`(b) $I_a = \dfrac{120 - (-24)}{2} = 72\,\text{A}$.`,
                T`(c) $I_b = v_b - V_n = 120\angle{-120°} + 24 = -36 - j103.9$, so $|I_b| = ${g(cabs(ps45.ib))}\,\text{A}$; $I_c$ is its mirror image, and the three add to zero.`],
            changes: 'The phasor diagram is asked as the star-point voltage and two current magnitudes.',
            verify: () => { // the star of 2, 1 and 1 Ω as its equivalent delta: 5, 2.5 and 5 Ω
                const [va, vb, vc] = v3, Rab = 5, Rbc = 2.5, Rca = 5, ia = ca(sc(cs(va, vb), 1 / Rab), sc(cs(va, vc), 1 / Rca)), ib = ca(sc(cs(vb, vc), 1 / Rbc), sc(cs(vb, va), 1 / Rab));
                return [cabs(cs(va, sc(ia, 2))), cabs(ia), cabs(ib)]; }}),
    ]);

    /* ---------------- Problem set 5: a cable, switched and at 60 Hz ---------------- */
    const cab = (() => { const Z0 = 30, Cp = 0.2e-6, L = Z0 ** 2 * Cp, u = 1 / Math.sqrt(L * Cp), kl = W60 * 100 / u, c = Math.cos(kl), s = Math.sin(kl);
        const vr = cd(cx(45e3), cx(c, 0.5 * s)), is = sc(cm(vr, cx(0.5 * c, s)), 1 / Z0), ss = cm(cx(45e3), conj(is));
        return {L, u, kl, c, s, open: 45e3 / c, isOpen: 45e3 * Math.tan(kl) / Z0, vr: cabs(vr), is: cabs(is), P: ss.re, Q: ss.im, pf: ss.re / cabs(ss)}; })();
    chapter('mit6061', {slug: 'ps5', title: 'Problem set 5', word: 'problem', url: url('assn05'), topic: 'power', level: 3, from: FROM, minutes: '20–25 min',
        prereq: T`A lossless line has $Z_0 = \sqrt{L/C}$ and wave speed $u = 1/\sqrt{LC}$ per unit length. A wave reaching a resistor $R$ is reflected with $\Gamma = \dfrac{R - Z_0}{R + Z_0}$; an ideal voltage source reflects it with $\Gamma = -1$.`,
        idea: 'One 100 km cable seen two ways: discharging through a matched resistor, where the waves can be followed one transit at a time, and running at 60 Hz, where the same physics appears as phasors.'}, [
        Q('1', {title: 'Closing a switch on a charged cable', figs: ['ps5-1'], text: T`A 100 km coaxial cable has characteristic impedance $Z_0 = 30\,\Omega$ and capacitance $0.2\,\mu\text{F/km}$. It has been charged to 45 kV DC from the source $V_s$ at its left end; at $t = 0$ the switch at the right end closes, connecting a resistor $R = Z_0$.
            Find (a) the cable’s inductance per kilometre and (b) the speed of signals along it. Then find (c) the voltage across $R$ just after the switch closes, (d) the time at which it changes, and (e) its value after that.`,
            parts: [bnum('(a) Inductance', cab.L * 1e3, 'mH/km'), bnum('(b) Speed', cab.u, 'km/s'), bnum('(c) $v_R$ at first', 22.5, 'kV'), bnum('(d) Time of the change', 1.2, 'ms'), bnum('(e) $v_R$ afterwards', 45, 'kV')],
            printed: [0.18, 1.66667e5, null, null, null],
            hints: [T`$L = Z_0^2C$ and $u = \dfrac{1}{\sqrt{LC}} = \dfrac{1}{Z_0C}$.`, T`Closing the switch launches a wave back along the cable that halves the voltage. The source holds its end at 45 kV, so it reflects that wave with the sign changed; the matched resistor absorbs whatever arrives.`],
            steps: [T`(a) $L = 30^2 \times 0.2\,\mu\text{F/km} = 0.18\,\text{mH/km}$. (b) $u = \dfrac{1}{30 \times 0.2\times10^{-6}} = 1.667\times10^5\,\text{km/s}$, a little over half the speed of light; one transit of 100 km takes 0.6 ms.`,
                T`(c) The line looks like a 45 kV source behind $Z_0$, so the matched resistor gets $45 \times \dfrac{R}{R + Z_0} = 22.5\,\text{kV}$, and a −22.5 kV wave runs back toward the source.`,
                T`(d), (e) That wave reaches the source at 0.6 ms and comes back as +22.5 kV, reaching $R$ at 1.2 ms. From then on $v_R = 45\,\text{kV}$, the steady state, since nothing further is reflected.`],
            changes: 'The dimensioned sketch is asked as its three numbers.',
            verify: () => { const n = 600, dt = 0.6 / n; // the cable as 600 cells of 1 µs each
                const out = waves({n, steps: 3 * n, v0: 45, srcEnd: atSrc => 45 - atSrc, loadEnd: atLoad => (30 - 30) / (30 + 30) * atLoad, probe: n - 1});
                const k = out.findIndex(v => v > 33.75), Cp = 0.2e-6, L = bis(x => Math.sqrt(x / Cp) - 30, 1e-6, 1e-3);
                return [L * 1e3, 1 / Math.sqrt(L * Cp), out[0], (k + 1) * dt, out[3 * n - 1]]; }}),
        Q('2', {title: 'The same cable at 60 Hz', text: T`The same cable (100 km, $Z_0 = 30\,\Omega$, $0.2\,\mu\text{F/km}$, lossless) is run at 60 Hz with 45 kV (RMS) at its sending end.
            (a) With the receiving end open, find the receiving-end voltage and the sending-end current. (b) With a 60 Ω load, find the receiving-end voltage, the sending-end current, the real power and the sending-end power factor.`,
            parts: [bnum('(a) $|V_r|$, open', cab.open, 'V'), bnum('(a) $|I_s|$, open', cab.isOpen, 'A'), bnum('(b) $|V_r|$', cab.vr, 'V'), bnum('(b) $|I_s|$', cab.is, 'A'), bnum('(b) $P$', cab.P / 1e6, 'MW'), bnum('(b) Power factor', cab.pf)],
            printed: [46176.3, 345.2, 45873.6, 820.2, 35.07, null],
            hints: [T`$kl = \omega l/u$. Open: $V_s = V_r\cos kl$ and $I_s = j\dfrac{V_r}{Z_0}\sin kl$.`, T`Loaded: $V_s = V_r\Big(\cos kl + j\dfrac{Z_0}{R}\sin kl\Big)$, $I_s = \dfrac{V_r}{Z_0}\Big(\dfrac{Z_0}{R}\cos kl + j\sin kl\Big)$. The line is lossless, so the load’s $|V_r|^2/R$ is also the power leaving the source.`],
            steps: [T`$kl = \dfrac{377 \times 100}{1.667\times10^5} = ${g(cab.kl)}\,\text{rad}$; $\cos kl = ${g(cab.c)}$, $\sin kl = ${g(cab.s)}$.`,
                T`(a) $|V_r| = 45{,}000/${g(cab.c)} = ${g(cab.open, 5)}\,\text{V}$ and $|I_s| = \dfrac{45{,}000\tan kl}{30} = ${g(cab.isOpen)}\,\text{A}$: a cable’s large capacitance draws a lot of charging current.`,
                T`(b) $|V_r| = \dfrac{45{,}000}{|${g(cab.c)} + j${g(0.5 * cab.s)}|} = ${g(cab.vr, 5)}\,\text{V}$; $P = |V_r|^2/60 = ${g(cab.P / 1e6)}\,\text{MW}$.`,
                T`$|I_s| = \dfrac{|V_r|}{30}\,|${g(0.5 * cab.c)} + j${g(cab.s)}| = ${g(cab.is)}\,\text{A}$, and $V_sI_s^* = ${g(cab.P / 1e6)} - j${g(-cab.Q / 1e6)}\,\text{MVA}$: power factor ${g(cab.pf)}, leading. Loaded at twice its surge impedance, the cable makes more reactive power in its capacitance than its inductance uses, and the source absorbs the rest.`],
            changes: 'The check that the same real power leaves the source as reaches the load is folded into the worked steps.',
            verify: () => { const M = ladder(0.18e-6, 0.2e-9, 1e5, W60), vrO = cd(cx(45e3), M[0][0]), isO = cm(M[1][0], vrO);
                const vr = cd(cx(45e3), ca(M[0][0], sc(M[0][1], 1 / 60))), is = ca(cm(M[1][0], vr), sc(cm(M[1][1], vr), 1 / 60)), ss = cm(cx(45e3), conj(is));
                return [cabs(vrO), cabs(isO), cabs(vr), cabs(is), cabs(vr) ** 2 / 60 / 1e6, ss.re / cabs(ss)]; }}),
    ]);

    /* ---------------- Problem set 6: unbalanced loads and faults by symmetrical components ---------------- */
    const A120 = pol(1, 120), A240 = pol(1, 240);
    const ps64 = (() => { const V = 480 / Math.sqrt(3), [va, vb, vc] = [pol(V, 0), pol(V, -120), pol(V, 120)], R = [10, 12, 12];
        const vn = cd(ca(ca(sc(va, 1 / R[0]), sc(vb, 1 / R[1])), sc(vc, 1 / R[2])), cx(1 / 10 + 2 / 12)), [ia, ib, ic] = [va, vb, vc].map((v, k) => sc(cs(v, vn), 1 / R[k]));
        return {V, vn, ia, i1: sc(ca(ca(ia, cm(A120, ib)), cm(A240, ic)), 1 / 3), i2: sc(ca(ca(ia, cm(A240, ib)), cm(A120, ic)), 1 / 3)}; })();
    const flt = (() => { const IBg = 1e5 / (Math.sqrt(3) * 13.8), IBl = 1e5 / (Math.sqrt(3) * 138), z1 = 0.25 + 0.05 + 0.125, z0 = 0.05 + 0.2, i0 = 1 / (2 * z1 + z0), ill = 1 / (2 * z1);
        return {IBg, IBl, z1, z0, i0, ill, slg: 3 * i0 * IBl, slgGen: Math.sqrt(3) * i0 * IBg, ll: Math.sqrt(3) * ill * IBl, llGen: 2 * ill * IBg}; })();
    chapter('mit6061', {slug: 'ps6', title: 'Problem set 6', word: 'problem', url: url('assn06'), topic: 'power', level: 3, from: FROM, minutes: '20–25 min',
        prereq: T`Symmetrical components: with $a = 1\angle120°$, $I_1 = \tfrac13(I_a + aI_b + a^2I_c)$, $I_2 = \tfrac13(I_a + a^2I_b + aI_c)$ and $I_0 = \tfrac13(I_a + I_b + I_c)$. Per-unit quantities on a common base; a delta–wye transformer shifts positive-sequence quantities by 30° one way and negative-sequence by 30° the other, and does not pass zero sequence.`,
        idea: 'Breaking unbalanced currents into balanced sets: an unbalanced load, and the two commonest short circuits on a transmission line, worked through their sequence networks.'}, [
        Q('4', {title: 'Sequence currents of an unbalanced load', text: T`A balanced 480 V (line to line) three-phase source feeds a star-connected resistive load with $R_a = 10\,\Omega$ and $R_b = R_c = 12\,\Omega$. The load’s star point is not connected to anything.
            Find (a) the voltage of the load’s star point relative to the source’s neutral, (b) the magnitude of the phase a current, and the magnitudes of (c) the positive-sequence and (d) the negative-sequence current.`,
            parts: [bnum('(a) $|V_n|$', cabs(ps64.vn), 'V'), bnum('(b) $|I_a|$', cabs(ps64.ia), 'A'), bnum('(c) $|I_1|$', cabs(ps64.i1), 'A'), bnum('(d) $|I_2|$', cabs(ps64.i2), 'A')],
            printed: [17.4, 25.97, 24.53, 1.44],
            hints: [T`With no neutral wire, the currents add to zero: $\sum_k (V_k - V_n)/R_k = 0$, so $V_n = \dfrac{\sum V_k/R_k}{\sum 1/R_k}$.`, T`$V_b + V_c = -V_a$, and the b and c currents are mirror images, so the sequence sums come out along the real axis.`],
            steps: [T`(a) Phase voltage $480/\sqrt3 = ${g(ps64.V)}\,\text{V}$. $V_n = ${g(ps64.V)} \times \dfrac{1/10 - 1/12}{1/10 + 2/12} = ${g(ps64.V)} \times 0.0625 = ${g(cabs(ps64.vn))}\,\text{V}$.`,
                T`(b) $I_a = \dfrac{${g(ps64.V)} - ${g(cabs(ps64.vn))}}{10} = ${g(cabs(ps64.ia))}\,\text{A}$.`,
                T`(c), (d) Each phase current is a balanced 23.09 A set plus a small leftover: $I_a = 23.09 + ${g(ps64.ia.re - ps64.V / 12)}$ and $I_b$, $I_c$ each carry $-${g(ps64.vn.re / 12)}$. Since $a + a^2 = -1$, the leftovers give $\tfrac13(${g(ps64.ia.re - ps64.V / 12)} + ${g(ps64.vn.re / 12)}) = ${g(cabs(ps64.i2))}$ in each of the positive and negative sequences: $I_1 = 23.09 + ${g(cabs(ps64.i2))} = ${g(cabs(ps64.i1))}\,\text{A}$ and $I_2 = ${g(cabs(ps64.i2))}\,\text{A}$. $I_0 = 0$ with no neutral wire.`],
            changes: 'Problem 10.8 of the course notes, restated from the posted solution. The solution rounds its intermediate values and gets 17.4 V for the star point; unrounded it is 17.32 V. The phasor diagrams are left out.',
            verify: () => { // the star as its equivalent delta, then the sequence currents from the instantaneous space vector
                const [va, vb, vc] = [pol(ps64.V, 0), pol(ps64.V, -120), pol(ps64.V, 120)], Rab = 384 / 12, Rca = 384 / 12, Rbc = 384 / 10;
                const ia = ca(sc(cs(va, vb), 1 / Rab), sc(cs(va, vc), 1 / Rca)), ib = ca(sc(cs(vb, vc), 1 / Rbc), sc(cs(vb, va), 1 / Rab)), ic = cs(cx(0), ca(ia, ib));
                const N = 720, inst = (I, x) => Math.SQRT2 * (I.re * Math.cos(x) - I.im * Math.sin(x)); let pos = cx(0), neg = cx(0);
                for (let k = 0; k < N; k++) { const x = 2 * Math.PI * k / N, s = ca(ca(cx(inst(ia, x)), sc(A120, inst(ib, x))), sc(A240, inst(ic, x))); pos = ca(pos, sc(cm(s, pol(1, -x * DEG)), 1 / N)); neg = ca(neg, sc(cm(s, pol(1, x * DEG)), 1 / N)); }
                return [cabs(cs(va, sc(ia, 10))), cabs(ia), cabs(pos) / (1.5 * Math.SQRT2), cabs(neg) / (1.5 * Math.SQRT2)]; }}),
        Q('5', {title: 'Faults at the end of a transmission line', level: 4, minutes: '25–30 min', text: T`A generator (13.8 kV, $x_1 = x_2 = 0.25$) feeds a 13.8/138 kV transformer ($x = 0.05$), delta on the generator side and grounded wye on the line side, which feeds a transmission line ($x_1 = x_2 = 0.125$, $x_0 = 0.2$). All reactances are per-unit on 100 MVA. The far end of the line is open and the generator’s internal voltage is 1 per-unit.
            Find the current at the fault and the largest generator phase current for (a) a fault from phase a to ground at the far end of the line, and (b) a fault from phase b to phase c there.`,
            parts: [bnum('(a) Fault current', flt.slg, 'A'), bnum('(a) Largest generator current', flt.slgGen, 'A'), bnum('(b) Fault current', flt.ll, 'A'), bnum('(b) Largest generator current', flt.llGen, 'A')],
            printed: [1141, 6587.6, 852.5, 9844],
            hints: [T`Base currents: $\dfrac{100\,\text{MVA}}{\sqrt3 \times 13.8\,\text{kV}}$ at the generator, $\dfrac{100\,\text{MVA}}{\sqrt3 \times 138\,\text{kV}}$ on the line. Positive and negative sequence see generator, transformer and line in series; zero sequence sees only the transformer and line, since the delta blocks it.`, T`Line to ground: $i_1 = i_2 = i_0 = \dfrac{1}{z_1 + z_2 + z_0}$ and $i_a = 3i_1$. Line to line: $i_1 = -i_2 = \dfrac{1}{z_1 + z_2}$ and $|i_b| = \sqrt3\,|i_1|$. In the generator, shift $i_1$ by −30° and $i_2$ by +30° and drop $i_0$.`],
            steps: [T`Base currents ${g(flt.IBg)} A (generator) and ${g(flt.IBl)} A (line). $z_1 = z_2 = 0.25 + 0.05 + 0.125 = ${g(flt.z1)}$; $z_0 = 0.05 + 0.2 = ${g(flt.z0)}$.`,
                T`(a) $i_1 = i_2 = i_0 = \dfrac{1}{${g(2 * flt.z1 + flt.z0)}} = ${g(flt.i0)}$, so the fault carries $3 \times ${g(flt.i0)} = ${g(3 * flt.i0)}$ per-unit: ${g(flt.slg)} A.`,
                T`In the generator, $i_a = ${g(flt.i0)}\,(e^{-j30°} + e^{j30°}) = \sqrt3 \times ${g(flt.i0)} = ${g(Math.sqrt(3) * flt.i0)}$ per-unit: ${g(flt.slgGen)} A in phases a and b, nothing in c. A single-phase fault on the line shows up in two generator phases.`,
                T`(b) $i_1 = -i_2 = \dfrac{1}{${g(2 * flt.z1)}} = ${g(flt.ill)}$: the fault carries $\sqrt3 \times ${g(flt.ill)} = ${g(Math.sqrt(3) * flt.ill)}$ per-unit, ${g(flt.ll)} A. In the generator the two sequences add in one phase: $2 \times ${g(flt.ill)} = ${g(2 * flt.ill)}$ per-unit, ${g(flt.llGen)} A, with half that in each of the other two.`],
            changes: 'Problem 10.16 of the course notes, restated from the data in the posted solution’s script; the per-unit currents are asked in amperes.',
            verify: () => { // phase by phase: balanced EMFs behind 0.25, the delta–wye transformer as ideal windings, the line as self and mutual reactances
                const e = [cx(1), A240, A120], r3 = Math.sqrt(3), zs = 0.05 + (0.2 + 2 * 0.125) / 3, zm = (0.2 - 0.125) / 3;
                const run = Iw => { const ig = [0, 1, 2].map(k => sc(cs(Iw[k], Iw[(k + 2) % 3]), 1 / r3)), v = e.map((ek, k) => cs(ek, cm(cx(0, 0.25), ig[k])));
                    return {ig, end: [0, 1, 2].map(k => cs(sc(cs(v[k], v[(k + 1) % 3]), 1 / r3), [0, 1, 2].reduce((s, m) => ca(s, cm(cx(0, k === m ? zs : zm), Iw[m])), cx(0))))}; };
                const solve = (pattern, cond) => { const c0 = cond(run(pattern(cx(0)))), c1 = cond(run(pattern(cx(1)))), I = cd(cs(cx(0), c0), cs(c1, c0)); return {I, ig: run(pattern(I)).ig}; };
                const a = solve(I => [I, cx(0), cx(0)], r => r.end[0]), b = solve(I => [cx(0), I, cs(cx(0), I)], r => cs(r.end[1], r.end[2]));
                return [cabs(a.I) * flt.IBl, Math.max(...a.ig.map(cabs)) * flt.IBg, cabs(b.I) * flt.IBl, Math.max(...b.ig.map(cabs)) * flt.IBg]; }}),
    ]);

    /* ---------------- Problem set 7: an inductor and a maglev suspension ---------------- */
    const maglev = (() => { const F = 40000 * 9.81, p = F / 2.4, H = Math.sqrt(2 * p / MU0); return {F, p, H, NI: H * 0.01}; })();
    chapter('mit6061', {slug: 'ps7', title: 'Problem set 7', word: 'problem', url: url('assn07'), topic: 'fields', level: 2, from: FROM, minutes: '15–20 min',
        prereq: T`In a magnetic circuit of highly permeable iron, the whole MMF $NI$ appears across the air gaps: $\sum Hg = NI$, with $B = \mu_0H$ in each gap. The pull across a gap is the magnetic pressure $\dfrac{B^2}{2\mu_0} = \tfrac12\mu_0H^2$ times its area; more generally, a force at constant current is the derivative of the coenergy.`,
        idea: 'Two magnetic circuits with air gaps: an inductor whose gap fixes its inductance and its saturation current, and the attraction that holds up a magnetically levitated train.'}, [
        Q('3', {title: 'A gapped U-core inductor', figs: ['ps7-3'], text: T`An inductor core is made of two identical U-shaped halves of highly permeable iron with an air gap $g = 0.5\,\text{mm}$ between them at each leg. The core is $D = 4\,\text{cm}$ deep, each leg is $W = 2\,\text{cm}$ wide, and the window is 2 cm by 2 cm. A coil of $N = 100$ turns is wound on it.
            Find (a) the inductance and (b) the current at which the core saturates, taking saturation at 1.8 T.`,
            parts: [bnum('(a) $L$', MU0 * 1e4 * 0.02 * 0.04 / 1e-3 * 1e3, 'mH'), bnum('(b) $I_{\\text{sat}}$', 2 * 5e-4 * 1.8 / (MU0 * 100), 'A')],
            printed: [10, 14.3],
            hints: [T`The flux crosses two gaps in series, each of area $WD$: $H \times 2g = NI$.`, T`$L = N\Phi/I$ with $\Phi = \mu_0HWD$. The core saturates when the gap flux density, which is also the core’s, reaches 1.8 T.`],
            steps: [T`(a) $B = \dfrac{\mu_0NI}{2g}$ and $\Phi = BWD$, so $L = \dfrac{\mu_0N^2WD}{2g} = \dfrac{4\pi\times10^{-7} \times 10^4 \times 0.02 \times 0.04}{0.001} = ${g(MU0 * 1e4 * 0.02 * 0.04 / 1e-3 * 1e3)}\,\text{mH}$.`,
                T`(b) $I_{\text{sat}} = \dfrac{2gB_{\text{sat}}}{\mu_0N} = \dfrac{0.001 \times 1.8}{4\pi\times10^{-7} \times 100} = ${g(2 * 5e-4 * 1.8 / (MU0 * 100))}\,\text{A}$. A wider gap would carry more current before saturating, but with less inductance for the same turns.`],
            changes: 'The window dimensions are given but not needed; the 6.690 design part is left out.',
            verify: () => { const Bof = I => MU0 * 100 * I / (2 * 5e-4), energy = I => Bof(I) ** 2 / (2 * MU0) * 2 * 5e-4 * 0.02 * 0.04; // energy stored in the two gaps
                return [2 * energy(3) / 9 * 1e3, bis(I => Bof(I) - 1.8, 1, 100)]; }}),
        Q('4', {title: 'Holding up a maglev car', topic: 'motors', level: 3, figs: ['ps7-4'], text: T`A 40 t maglev car hangs from two steel rails by magnetic attraction: car-mounted poles with coils face each rail across a gap $g$. Each rail is active over $L = 12\,\text{m}$ of length and $w = 10\,\text{cm}$ of width, and the poles alternate north and south with only small spaces between them. Rails and poles are highly permeable; take $g_n = 9.81\,\text{m/s}^2$.
            (a) Find the ampere-turns $NI$ per pole that hold the car up with a 1 cm gap. (b) Keeping that current, find the lift force if the gap opens to 1.5 cm. (c) Find the sideways restoring force when the car shifts sideways at the 1 cm gap.`,
            parts: [bnum('(a) $NI$ per pole', maglev.NI, 'A'), bnum('(b) Lift at 1.5 cm', maglev.F / 2.25 / 1e3, 'kN'), bnum('(c) Lateral force', 2 * maglev.p * 12 * 0.01 / 1e3, 'kN')],
            printed: [5102, null, 39.248],
            hints: [T`The magnetic pressure $\tfrac12\mu_0H^2$ acts over the whole rail face, $2 \times 12 \times 0.1 = 2.4\,\text{m}^2$. Flux crosses the gap down at one pole and up at the next, so each pole’s $NI$ drives one gap: $H = NI/g$.`, T`At constant current the coenergy is $W' = \tfrac12\mu_0H^2 \times (\text{gap volume})$. A sideways shift $x$ shrinks the overlap to $w - x$, and the force is $\partial W'/\partial x$.`],
            steps: [T`(a) Weight $40{,}000 \times 9.81 = ${g(maglev.F)}\,\text{N}$ over 2.4 m²: a pressure of ${g(maglev.p)} Pa. $H = \sqrt{2p/\mu_0} = ${g(maglev.H)}\,\text{A/m}$, so $NI = Hg = ${g(maglev.NI)}\,\text{A}$.`,
                T`(b) At constant $NI$, $H \propto 1/g$ and the force $\propto 1/g^2$: $${g(maglev.F / 1e3)}\,\text{kN} \times (1/1.5)^2 = ${g(maglev.F / 2.25 / 1e3)}\,\text{kN}$. The force falls as the gap opens and rises as it closes, so the suspension is unstable on its own and needs active control.`,
                T`(c) $W' = \tfrac12\mu_0H^2 \times 2Lg(w - x)$, so $|f_x| = \mu_0H^2Lg = 2pLg = 2 \times ${g(maglev.p)} \times 12 \times 0.01 = ${g(2 * maglev.p * 12 * 0.01)}\,\text{N}$, pulling the car back toward the centre: sideways, the suspension is stable.`],
            changes: 'The sketches of force against gap and against sideways shift are asked as one value each. The solution uses g = 9.812 m/s² (5,102 A per pole, 39,248 N).',
            verify: () => { // virtual work on the coenergy of both rails' gaps at constant NI
                const Wc = (NI, gap, x) => MU0 * NI ** 2 * 12 * (0.1 - x) / gap, lift = (NI, gap) => -(Wc(NI, gap * 1.0001, 0) - Wc(NI, gap * 0.9999, 0)) / (gap * 0.0002);
                const NI = bis(n => lift(n, 0.01) - 40000 * 9.81, 1000, 20000), side = -(Wc(NI, 0.01, 0.011) - Wc(NI, 0.01, 0.009)) / 0.002;
                return [NI, lift(NI, 0.015) / 1e3, side / 1e3]; }}),
    ]);

    /* ---------------- Problem set 8: synchronous machines, round and salient ---------------- */
    const tg = (() => { const Vph = 26e3 / Math.sqrt(3), I = 1e9 / (3 * Vph), Xd = W60 * 0.0036, E = ca(cx(Vph), cm(cx(0, Xd), cx(I))); return {Vph, I, Xd, E, Eaf: cabs(E), If: Math.SQRT2 * cabs(E) / (W60 * 0.056), d: cphase(E), T: 1e9 / W60}; })();
    const sm = (() => { const Zb = 4200 ** 2 / 1e6, Xd = 1.5 * Zb, Xq = Zb, Ra = 0.1, Pm = 1e6 + 3000, V = 4200 / Math.sqrt(3), I = V / (2 * Ra) - Math.sqrt((V / (2 * Ra)) ** 2 - Pm / (3 * Ra));
        const E1 = cs(cx(V - Ra * I), cx(0, Xq * I)), d = Math.atan2(E1.im, E1.re), Id = I * Math.sin(d), Eaf = cabs(E1) - (Xd - Xq) * Id, If = 100 * Eaf / V, Pin = Pm + 3 * Ra * I * I + 0.3 * If * If;
        return {Zb, Xd, Xq, Pm, V, I, E1, d: d * DEG, Id, Eaf, If, Pin, eff: 1e6 / Pin}; })();
    chapter('mit6061', {slug: 'ps8', title: 'Problem set 8', word: 'problem', url: url('assn08'), topic: 'motors', level: 3, from: FROM, minutes: '20–25 min',
        prereq: T`A round-rotor synchronous machine is an internal voltage $E_{af} = \omega MI_f/\sqrt2$ (RMS) behind the synchronous reactance $X_d$: $E_{af} = V + jX_dI$ as a generator. A salient-pole machine has different reactances on its d axis (along the field) and q axis; $E_1 = V - jX_qI$ (as a motor) lies on the q axis and fixes the torque angle.`,
        idea: 'The operating point of a gigawatt turbogenerator, and of a salient-pole motor whose two reactances and resistances set its field current and efficiency.'}, [
        Q('2', {title: 'A turbogenerator at full load', text: T`A two-pole, 60 Hz turbogenerator has a terminal voltage of 26 kV line to line, synchronous inductance $L_a - L_{ab} = 3.6\,\text{mH}$ and field-to-phase mutual inductance $M = 56\,\text{mH}$. Resistance is negligible. It delivers 1,000 MW at unity power factor.
            Find (a) the phase current, (b) the internal voltage $E_{af}$ (RMS, line to neutral), (c) the field current, (d) the torque angle $\delta$ and (e) the torque.`,
            parts: [bnum('(a) $I_a$', tg.I, 'A'), bnum('(b) $E_{af}$', tg.Eaf, 'V'), bnum('(c) $I_f$', tg.If, 'A'), ang('(d) $\\delta$', tg.d), bnum('(e) Torque', tg.T / 1e6, 'MN·m')],
            printed: [22205.7, 33668.5, 2255.38, 63.5221, 2.65258],
            hints: [T`Phase voltage $26{,}000/\sqrt3$; at unity power factor $P = 3VI$. $X_d = \omega(L_a - L_{ab})$.`, T`$E_{af} = V + jX_dI$ with $I$ in phase with $V$; $\delta$ is its angle. A two-pole machine turns at $\omega$, so torque is $P/\omega$.`],
            steps: [T`(a) $V = ${g(tg.Vph)}\,\text{V}$, $I = \dfrac{10^9}{3 \times ${g(tg.Vph)}} = ${g(tg.I)}\,\text{A}$.`,
                T`(b) $X_d = 377 \times 0.0036 = ${g(tg.Xd)}\,\Omega$; $E_{af} = ${g(tg.Vph)} + j${g(tg.E.im)}$, so $|E_{af}| = ${g(tg.Eaf)}\,\text{V}$.`,
                T`(c) $I_f = \dfrac{\sqrt2E_{af}}{\omega M} = \dfrac{\sqrt2 \times ${g(tg.Eaf)}}{377 \times 0.056} = ${g(tg.If)}\,\text{A}$.`,
                T`(d) $\delta = \tan^{-1}\dfrac{${g(tg.E.im)}}{${g(tg.Vph)}} = ${g(tg.d)}°$: a large angle, typical of a machine with a big synchronous reactance. (e) $T = 10^9/377 = ${g(tg.T / 1e6)}\,\text{MN}\cdot\text{m}$.`],
            changes: 'Problems 9.1–9.2 of the course notes, restated from the posted solution; the phasor diagram and the torque expressions are left out.',
            verify: () => { const V = 26e3 / Math.sqrt(3), Xd = W60 * 0.0036, d = bis(x => 3 * V * V * Math.tan(x) / Xd - 1e9, 0, 1.5), E = V / Math.cos(d); // unity pf: E cos δ = V, and P = 3VE sin δ / X_d
                return [1e9 / (3 * V), E, E * Math.SQRT2 / (W60 * 0.056), d * DEG, 3 * V * E * Math.sin(d) / Xd / W60 / 1e6]; }}),
        Q('4', {title: 'A salient-pole motor’s field current and efficiency', level: 4, minutes: '25–30 min', text: T`A 1,000 kW, 4,200 V (line to line), 60 Hz, eight-pole salient-pole synchronous motor has $x_d = 1.5$ and $x_q = 1.0$ per-unit on its own rating (base impedance $V^2/P$). The field current that gives rated voltage at no load is 100 A. Armature resistance is 0.1 Ω per phase, field resistance 0.3 Ω, core loss 2,000 W and friction and windage 1,000 W.
            At full load (1,000 kW from the shaft) and unity power factor, find (a) the armature current, (b) the torque angle (by how much $E_{af}$ lags the terminal voltage), (c) $E_{af}$, (d) the field current and (e) the efficiency.`,
            parts: [bnum('(a) $I_a$', sm.I, 'A'), ang('(b) Torque angle', -sm.d), bnum('(c) $E_{af}$', sm.Eaf, 'V'), bnum('(d) $I_f$', sm.If, 'A'), bnum('(e) Efficiency', sm.eff)],
            printed: [138.67, 45.4144, 4305.68, 177.563, 0.982099],
            hints: [T`The machine must convert the shaft power plus core and friction losses, ${g(sm.Pm)} W, inside its armature resistance: $3(V - R_aI)I = P_m$ at unity power factor.`, T`$E_1 = (V - R_aI) - jX_qI$ points along the q axis; then $I_d = I\sin\delta$ and $E_{af} = |E_1| - (X_d - X_q)I_d$.`],
            steps: [T`(a) $Z_B = 4200^2/10^6 = ${g(sm.Zb)}\,\Omega$, so $X_d = ${g(sm.Xd)}\,\Omega$ and $X_q = ${g(sm.Xq)}\,\Omega$. With $V = ${g(sm.V)}\,\text{V}$: $I = \dfrac{V}{2R_a} - \sqrt{\Big(\dfrac{V}{2R_a}\Big)^2 - \dfrac{P_m}{3R_a}} = ${g(sm.I, 5)}\,\text{A}$.`,
                T`(b) $E_1 = ${g(sm.E1.re)} - j${g(-sm.E1.im)}$: $|E_1| = ${g(cabs(sm.E1))}\,\text{V}$ at $${g(sm.d)}°$, so the torque angle is ${g(-sm.d)}°.`,
                T`(c) $I_d = ${g(sm.I)}\sin(${g(sm.d)}°) = ${g(sm.Id)}\,\text{A}$ and $E_{af} = ${g(cabs(sm.E1))} + ${g(sm.Xd - sm.Xq)} \times ${g(-sm.Id)} = ${g(sm.Eaf)}\,\text{V}$. (d) $I_f = 100 \times \dfrac{${g(sm.Eaf)}}{${g(sm.V)}} = ${g(sm.If)}\,\text{A}$.`,
                T`(e) Losses: armature $3R_aI^2 = ${g(3 * 0.1 * sm.I ** 2)}\,\text{W}$, field $R_fI_f^2 = ${g(0.3 * sm.If ** 2)}\,\text{W}$, core 2,000 W, friction and windage 1,000 W. Input ${g(sm.Pin)} W, so efficiency $= 10^6/${g(sm.Pin)} = ${g(sm.eff)}$.`],
            changes: 'Problem 9.6 of the course notes, restated from the data in the posted solution’s script; the Vee curves and the efficiency plot are left out.',
            verify: () => { const Zb = 4200 ** 2 / 1e6, Xd = 1.5 * Zb, Xq = Zb, V = 4200 / Math.sqrt(3), I = bis(i => 3 * (V - 0.1 * i) * i - 1.003e6, 0, 1000), Vi = V - 0.1 * I;
                // along the q axis at angle δ: V_i e^{-jδ} = (E_af + X_d I sin δ) + j X_q I cos δ; find δ from the imaginary part
                const d = bis(x => -Vi * Math.sin(x) - Xq * I * Math.cos(x), -1.5, 0), Eaf = Vi * Math.cos(d) - Xd * I * Math.sin(d), If = 100 * Eaf / V;
                return [I, -d * DEG, Eaf, If, 1e6 / (1.003e6 + 3 * 0.1 * I * I + 0.3 * If * If)]; }}),
    ]);

    /* ---------------- Problem set 9: excitation limits and winding factors ---------------- */
    const wf = (() => { const gm = 15 / DEG, kb = Math.sin(4 * gm / 2) / (4 * Math.sin(gm / 2)); return {kb, k: [kb, kb * Math.sin(165 / 2 / DEG), kb * Math.sin(150 / 2 / DEG)]}; })();
    chapter('mit6061', {slug: 'ps9', title: 'Problem set 9', word: 'problem', url: url('assn09'), topic: 'motors', level: 3, from: FROM, minutes: '15–20 min',
        prereq: T`In per-unit, a round-rotor machine has $p = \dfrac{ve_{af}}{x_d}\sin\delta$ and $q = \dfrac{ve_{af}\cos\delta - v^2}{x_d}$. A distributed winding links less flux than a concentrated one: its winding factor is a breadth factor (coils spread over slots) times a pitch factor (coils shorter than a pole).`,
        idea: 'Field current for a loaded generator and the least it can have before slipping a pole, and how much a three-phase winding gives up by being spread across slots and short-pitched.'}, [
        Q('1', {title: 'Field current and the stability limit', text: T`A round-rotor synchronous generator has $x_d = 2$ per-unit and needs 1,000 A of field current for rated voltage at no load. It runs at rated voltage and rated current, $v = i = 1$ per-unit, at power factor 0.8, overexcited (supplying reactive power).
            Find (a) $e_{af}$ in per-unit, (b) the torque angle and (c) the field current. (d) Keeping the real power at 0.8 per-unit, find the lowest field current before the machine reaches its stability limit.`,
            parts: [bnum('(a) $e_{af}$', Math.hypot(2.2, 1.6)), ang('(b) $\\delta$', Math.atan2(1.6, 2.2) * DEG), bnum('(c) $I_f$', 1000 * Math.hypot(2.2, 1.6), 'A'), bnum('(d) Lowest $I_f$', 1600, 'A')],
            printed: [2.721, 36.03, 2721, 1600],
            hints: [T`$e_{af} = v + jx_di$ with $i = 0.8 - j0.6$ (lagging, as a generator supplying reactive power).`, T`At fixed $p$, $\sin\delta = \dfrac{px_d}{ve_{af}}$. The stability limit is $\delta = 90°$.`],
            steps: [T`(a) $e_{af} = 1 + j2(0.8 - j0.6) = 2.2 + j1.6$, so $|e_{af}| = ${g(Math.hypot(2.2, 1.6))}$. (b) $\delta = \tan^{-1}(1.6/2.2) = ${g(Math.atan2(1.6, 2.2) * DEG)}°$.`,
                T`(c) Field current scales with $e_{af}$: $I_f = 1000 \times ${g(Math.hypot(2.2, 1.6))} = ${g(1000 * Math.hypot(2.2, 1.6))}\,\text{A}$.`,
                T`(d) At $\delta = 90°$, $e_{af} = px_d/v = 0.8 \times 2 = 1.6$, so $I_f = 1600\,\text{A}$. Any less and the machine cannot hold 0.8 per-unit and slips out of step.`],
            changes: 'Problem 9.5 of the course notes, parts a and b, restated from the posted solution; the angle and Vee curves and the capability curve are left out.',
            verify: () => { // solve p = 0.8 and q = 0.6 for δ, and find the e_af whose largest power is 0.8
                const d = bis(x => (0.8 * 2 / Math.sin(x) * Math.cos(x) - 1) / 2 - 0.6, 0.1, 1.5), e = 0.8 * 2 / Math.sin(d), eMin = bis(ee => Math.max(...Array.from({length: 1801}, (_, k) => ee * Math.sin(k / 1800 * Math.PI) / 2)) - 0.8, 1, 3);
                return [e, d * DEG, 1000 * e, 1000 * eMin]; }}),
        Q('3', {title: 'Winding factors of a 48-slot stator', level: 2, minutes: '10–15 min', text: T`A conventional three-phase, four-pole winding is wound in a 48-slot stator, so there are $m = 4$ slots per pole per phase. Find the winding factor (breadth factor times pitch factor) for a winding that is (a) full-pitched, (b) short-pitched by one slot and (c) short-pitched by two slots.`,
            parts: wf.k.map((k, i) => bnum(['(a) Full pitch', '(b) One slot short', '(c) Two slots short'][i], k)),
            printed: [0.957, 0.948, 0.924],
            hints: [T`Four poles span $720$ electrical degrees, so neighbouring slots are $\gamma = 720°/48 = 15°$ apart. Breadth factor $k_b = \dfrac{\sin(m\gamma/2)}{m\sin(\gamma/2)}$.`, T`A full pitch is 12 slots, 180°. A coil spanning $\alpha$ instead has pitch factor $\sin(\alpha/2)$.`],
            steps: [T`(a) $k_b = \dfrac{\sin 30°}{4\sin 7.5°} = ${g(wf.kb)}$, and the pitch factor is 1.`,
                T`(b) Eleven slots span 165°: $k_p = \sin 82.5° = ${g(Math.sin(82.5 / DEG))}$, so $k_w = ${g(wf.k[1])}$.`,
                T`(c) Ten slots span 150°: $k_p = \sin 75° = ${g(Math.sin(75 / DEG))}$, so $k_w = ${g(wf.k[2])}$. Short-pitching costs a few per cent of fundamental but suppresses the fifth and seventh harmonics strongly.`],
            changes: 'The solution rounds to 0.957, 0.948 and 0.924.',
            verify: () => wf.k.map((_, short) => { // add the EMF phasors of every coil side in one phase belt, against the same number of perfectly placed sides
                let sum = cx(0); for (let k = 0; k < 4; k++) { const th = k * 15; sum = ca(sum, cs(pol(1, th), pol(1, th + 180 - 15 * short))); }
                return cabs(sum) / 8; })}),
    ]);

    /* ---------------- Problem set 10: a 25 hp induction motor ---------------- */
    const im = (() => { const V = 600 / Math.sqrt(3), z1 = cx(0.3, 1.6), zc = par(cx(0, 75), cx(900)), p = 2;
        const op = (s, v = V) => { const zr = cx(0.375 / s, 1.9), zt = ca(z1, par(zr, zc)), It = cd(cx(v), zt), I2 = cd(cm(It, zc), ca(zc, zr)), Te = 3 * (p / W60) * 0.375 * cabs(I2) ** 2 / s, S = cm(cx(3 * v), conj(It));
            return {zt, It, I2, Te, P: S.re, Q: S.im, Pm: (W60 / p) * Te * (1 - s) - 75}; };
        const thV = cabs(cd(cm(cx(V), zc), ca(zc, z1))), thZ = par(z1, zc), m = cabs(ca(thZ, cx(0, 1.9)));
        const sb = argmax(s => op(s).Te, 0.01, 0.9), B = op(sb), sl = bis(s => op(s).Pm, 1e-7, 0.01), L = op(sl), zl = cabs(op(1).zt), K = op(1, 22.4 * zl);
        return {V, zc, thV, thZ, m, sb, T: B.Te, rpm: 1800 * (1 - sb), Ib: cabs(B.It), pf: B.P / Math.hypot(B.P, B.Q), sl, L, rpmL: 1800 * (1 - sl), zl, Vlr: 22.4 * zl, K}; })();
    /* the same machine solved another way: the stator and magnetizing branch as a Thévenin source for the rotor, and the
       terminal current from the two node equations (z_1 I_t + E = V, I_t = E(1/z_c + 1/z_r)) */
    const imCheck = (s, v) => { const z1 = cx(0.3, 1.6), zc = par(cx(0, 75), cx(900)), zr = cx(0.375 / s, 1.9), [It] = complexSolve([[z1, cx(1)], [cx(1), cs(cx(0), ca(cd(cx(1), zc), cd(cx(1), zr)))]], [cx(v), cx(0)]);
        const vth = cd(cm(cx(v), zc), ca(zc, z1)), I2 = cd(vth, ca(par(z1, zc), zr)), S = cm(cx(3 * v), conj(It)); return {It: cabs(It), P: S.re, Q: S.im, T: 3 * (2 / W60) * 0.375 * cabs(I2) ** 2 / s}; };
    chapter('mit6061', {slug: 'ps10', title: 'Problem set 10', word: 'problem', url: url('assn10'), topic: 'motors', level: 3, from: FROM, minutes: '25–30 min',
        prereq: T`An induction motor’s per-phase circuit: $R_1 + jX_1$ in series, the magnetizing branch across, then $jX_2 + R_2/s$, where slip $s$ is how far the rotor falls behind the field’s speed $\omega/p$. Torque is $T = 3\dfrac{p}{\omega}|I_2|^2\dfrac{R_2}{s}$; the stator and magnetizing branch can be replaced by their Thévenin equivalent as seen by the rotor.`,
        idea: 'One motor’s whole torque-speed story: where its breakdown torque falls, and what the two standard tests, running light and locked rotor, should read.'}, [
        Q('2a', {title: 'Breakdown torque of a 25 hp motor', level: 4, minutes: '25–30 min', say: '2, parts 1–3', text: T`A 25 hp (18.65 kW), 600 V (line to line), 60 Hz, four-pole induction motor is wye-connected, with per-phase $R_1 = 0.3\,\Omega$, $R_2 = 0.375\,\Omega$, $X_1 = 1.6\,\Omega$, $X_2 = 1.9\,\Omega$ and $X_m = 75\,\Omega$. Its 400 W core loss is modelled as a 900 Ω resistance per phase in parallel with $X_m$.
            At rated voltage, find (a) the breakdown (largest) torque, (b) the speed at which it occurs, and there (c) the terminal current and (d) the power factor.`,
            parts: [bnum('(a) Breakdown torque', im.T, 'N·m'), bnum('(b) Speed', im.rpm, 'rpm'), bnum('(c) $|I_t|$', im.Ib, 'A'), bnum('(d) Power factor', im.pf)],
            printed: [242.723, null, null, null],
            hints: [T`Replace the source, $R_1 + jX_1$ and the magnetizing branch $z_c = jX_m \parallel 900$ with a Thévenin source: $V_{th} = V\dfrac{z_c}{z_c + R_1 + jX_1}$ and $Z_{th} = (R_1 + jX_1)\parallel z_c$.`, T`The rotor’s power, and so its torque, is greatest when $R_2/s$ matches the rest of the loop: $\dfrac{R_2}{s} = |Z_{th} + jX_2|$. Then $T_{\max} = \dfrac{3p}{\omega}\,\dfrac{V_{th}^2}{2(R_{th} + |Z_{th} + jX_2|)}$.`],
            steps: [T`Phase voltage $600/\sqrt3 = ${g(im.V)}\,\text{V}$. $|V_{th}| = ${g(im.thV)}\,\text{V}$ and $Z_{th} = ${g(im.thZ.re)} + j${g(im.thZ.im)}\,\Omega$.`,
                T`(a), (b) $|Z_{th} + jX_2| = ${g(im.m)}\,\Omega$, so $s = 0.375/${g(im.m)} = ${g(im.sb)}$: ${g(im.rpm)} rpm. $T_{\max} = \dfrac{3 \times 2}{377}\,\dfrac{${g(im.thV)}^2}{2(${g(im.thZ.re)} + ${g(im.m)})} = ${g(im.T)}\,\text{N}\cdot\text{m}$, about 2.4 times the full-load torque.`,
                T`(c), (d) At that slip the whole circuit draws $|I_t| = ${g(im.Ib)}\,\text{A}$ at power factor ${g(im.pf)}: breakdown comes with heavy current.`],
            changes: 'Parts 1–3 of problem 2, with the plots asked as the breakdown point. The solution finds the breakdown torque from 500 points on a curve (242.723 N·m) and does not print the current and power factor there.',
            verify: () => { const z1 = cx(0.3, 1.6), zc = par(cx(0, 75), cx(900)), Zth = par(z1, zc), Vth = cabs(cd(cm(cx(im.V), zc), ca(zc, z1))), m = cabs(ca(Zth, cx(0, 1.9))), s = 0.375 / m, c = imCheck(s, im.V);
                return [3 * (2 / W60) * Vth ** 2 / (2 * (Zth.re + m)), 1800 * (1 - s), c.It, c.P / Math.hypot(c.P, c.Q)]; }}),
        Q('2b', {title: 'Light-running and locked-rotor tests', say: '2, parts 4–5', text: T`The same motor (600 V, 60 Hz, four-pole, wye; $R_1 = 0.3\,\Omega$, $R_2 = 0.375\,\Omega$, $X_1 = 1.6\,\Omega$, $X_2 = 1.9\,\Omega$, $X_m = 75\,\Omega$, with 900 Ω per phase across $X_m$ for core loss) has 75 W of friction and windage.
            (a) Running light at rated voltage, supplying only its friction and windage, find the real power, reactive power and current it draws. (b) In a locked-rotor test the rotor is held still and the voltage lowered until the current is 22.4 A. Find the phase voltage needed, the real and reactive power drawn and the torque produced.`,
            parts: [bnum('(a) $P$', im.L.P, 'W'), bnum('(a) $Q$', im.L.Q, 'VAR'), bnum('(a) $|I_t|$', cabs(im.L.It), 'A'), bnum('(b) Phase voltage', im.Vlr, 'V'), bnum('(b) $P$', im.K.P, 'W'), bnum('(b) $Q$', im.K.Q, 'VAR'), bnum('(b) Torque', im.K.Te, 'N·m')],
            printed: [476.681, 4697.06, 4.54297, 78.756, 994.037, 5198.21, null],
            hints: [T`Running light, the converted power $3|I_2|^2R_2\dfrac{1-s}{s}$ is just 75 W, so the slip is tiny and the rotor branch nearly open: the current is mostly magnetizing current.`, T`Locked, $s = 1$: the voltage is $22.4\,\text{A}$ times the circuit’s impedance at $s = 1$. Torque still comes from the rotor current $I_2$, which is a little less than 22.4 A.`],
            steps: [T`(a) Solving for 75 W of converted power gives $s = ${g(im.sl, 3)}$, ${g(im.rpmL, 6)} rpm. Then $|I_t| = ${g(cabs(im.L.It))}\,\text{A}$, $P = ${g(im.L.P)}\,\text{W}$ (core loss, stator copper loss and the 75 W) and $Q = ${g(im.L.Q)}\,\text{VAR}$: power factor only ${g(im.L.P / Math.hypot(im.L.P, im.L.Q), 2)}.`,
                T`(b) At $s = 1$ the circuit’s impedance is ${g(im.zl)} Ω, so the test needs $22.4 \times ${g(im.zl)} = ${g(im.Vlr)}\,\text{V}$ per phase, under a quarter of rated. $P = ${g(im.K.P)}\,\text{W}$ and $Q = ${g(im.K.Q)}\,\text{VAR}$, mostly the leakage reactances’.`,
                T`The rotor current is $|I_2| = ${g(cabs(im.K.I2))}\,\text{A}$, so $T = 3\dfrac{2}{377} \times 0.375 \times ${g(cabs(im.K.I2))}^2 = ${g(im.K.Te)}\,\text{N}\cdot\text{m}$: very little torque, which is why the test is safe to run.`],
            changes: 'Parts 4–5 of problem 2. The solution finds the light-running slip by linear interpolation (476.68 W); solved exactly it is 476.74 W. Its locked-rotor torque, 2.995 N·m, uses the terminal current in place of the rotor current; with the rotor current it is 2.846 N·m.',
            verify: () => { const s = bis(x => { const c = imCheck(x, im.V); return c.T * (W60 / 2) * (1 - x) - 75; }, 1e-7, 0.01), L = imCheck(s, im.V), one = imCheck(1, 1), v = 22.4 / one.It, K = imCheck(1, v);
                return [L.P, L.Q, L.It, v, K.P, K.Q, K.T]; }}),
    ]);

    /* ---------------- Problem set 11: an HVDC link and a series motor ---------------- */
    const hv = (() => { const X = 1.5, Vp = Math.SQRT2 * 330e3, I = 5e3, Vx = 3 / Math.PI * X * I, k = 3 * Vp / Math.PI, c = 2 * X * I / Vp;
        const a = Math.acos((400e3 + Vx) / k), u = Math.acos(Math.cos(a) - c) - a, ai = Math.PI - Math.acos((400e3 - Vx) / k), ui = Math.acos(Math.cos(ai) - c) - ai;
        return {Vp, Vx, k, c, a: a * DEG, u: u * DEG, ai: ai * DEG, ui: ui * DEG}; })();
    const harm = n => 5000 * 4 / (n * Math.PI) * Math.abs(Math.sin(n * Math.PI / 3) * Math.sin(n * Math.PI / 2));
    const ser = (() => { const Om0 = 1000 * Math.PI / 30, R = 1 / 8, G = (600 - R * 800) / (800 * Om0), Om = Om0 / 2, P = 4e5 / 8, I = Math.sqrt(P / (G * Om)); return {Om0, R, G, Om, P, I, V: (G * Om + R) * I}; })();
    const simpson = (f, a, b, n = 200) => { const h = (b - a) / n; let s = f(a) + f(b); for (let k = 1; k < n; k++) s += f(a + k * h) * (k % 2 ? 4 : 2); return s * h / 3; };
    const halve = (f, a, b, n = 60) => { let fa = f(a); for (let i = 0; i < n; i++) { const m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
    chapter('mit6061', {slug: 'ps11', title: 'Problem set 11', word: 'problem', url: url('assn11'), topic: 'power', level: 3, from: FROM, minutes: '20–25 min',
        prereq: T`A six-pulse bridge fed from line-to-line peak voltage $V_p$ gives $V_{dc} = \dfrac{3}{\pi}V_p\cos\alpha - \dfrac{3}{\pi}XI_{dc}$ at firing angle $\alpha$; while the current passes from one valve to the next (the overlap $u$), $\cos\alpha - \cos(\alpha + u) = \dfrac{2XI_{dc}}{V_p}$. Above $\alpha = 90°$ the bridge inverts. A DC series motor has $E = G\Omega I$ and $T = GI^2$.`,
        idea: 'Running a high-voltage DC link: the firing angles at its two ends, the harmonics its converters put into the AC system, and a series motor turning a fan.'}, [
        Q('1a', {title: 'Firing angles of an HVDC link', level: 4, say: '1, firing angles', text: T`An HVDC link has a six-pulse converter at each end, each fed from a 330 kV (line to line, RMS) AC system through a commutating reactance of 1.5 Ω per phase. The DC line carries 5 kA at 400 kV; take it as lossless, so both converters work at 400 kV DC.
            Find (a) the DC voltage lost to commutation overlap, (b) the rectifier’s firing angle, (c) its overlap angle, and (d) the inverter’s firing angle.`,
            parts: [bnum('(a) $V_x$', hv.Vx / 1e3, 'kV'), ang('(b) Rectifier $\\alpha$', hv.a), ang('(c) Overlap $u$', hv.u), ang('(d) Inverter $\\alpha$', hv.ai)],
            printed: [7.162, 23.9891, 4.18929, 151.822],
            hints: [T`$V_p = \sqrt2 \times 330\,\text{kV}$, and the overlap costs $V_x = \dfrac{3}{\pi}XI_{dc}$.`, T`The rectifier makes $+400\,\text{kV}$ and the inverter $-400\,\text{kV}$ with the same equation: $\dfrac{3}{\pi}V_p\cos\alpha - V_x = \pm400\,\text{kV}$.`],
            steps: [T`(a) $V_p = ${g(hv.Vp / 1e3)}\,\text{kV}$, so a bridge with no delay or overlap would give $\dfrac{3}{\pi}V_p = ${g(hv.k / 1e3)}\,\text{kV}$. $V_x = \dfrac{3}{\pi} \times 1.5 \times 5000 = ${g(hv.Vx)}\,\text{V}$.`,
                T`(b) $\cos\alpha = \dfrac{400 + ${g(hv.Vx / 1e3)}}{${g(hv.k / 1e3)}} = ${g(Math.cos(hv.a / DEG))}$: $\alpha = ${g(hv.a)}°$.`,
                T`(c) $\cos(\alpha + u) = ${g(Math.cos(hv.a / DEG))} - \dfrac{2 \times 1.5 \times 5000}{${g(hv.Vp)}} = ${g(Math.cos(hv.a / DEG) - hv.c)}$, so $\alpha + u = ${g(hv.a + hv.u)}°$ and $u = ${g(hv.u)}°$.`,
                T`(d) $\cos\alpha = \dfrac{-400 + ${g(hv.Vx / 1e3)}}{${g(hv.k / 1e3)}} = ${g(Math.cos(hv.ai / DEG))}$: $\alpha = ${g(hv.ai)}°$. Its overlap is the same ${g(hv.ui)}°, finishing at ${g(hv.ai + hv.ui)}°: the valves have ${g(180 - hv.ai - hv.ui)}° left to recover before the voltage across them reverses.`],
            changes: 'Problem 12.12 of the course notes, restated from the posted solution and its script.',
            verify: () => { // average the bridge's output over a sixth of a cycle, overlap included, by numerical integration
                const Vp = Math.SQRT2 * 330e3, XI = 1.5 * 5e3, rad = Math.PI / 180;
                const overlap = a => halve(u => simpson(t => Vp * Math.sin(t), a, a + u) - 2 * XI, 1e-6, 1);
                const vdc = a => { const u = overlap(a); return 3 / Math.PI * (simpson(t => Vp * Math.cos(t - Math.PI / 6), a, a + Math.PI / 3) - simpson(t => Vp / 2 * Math.sin(t), a, a + u)); };
                const a = halve(x => vdc(x) - 400e3, 1 * rad, 80 * rad), ai = halve(x => vdc(x) + 400e3, 100 * rad, 170 * rad);
                return [3 / Math.PI * simpson(t => Vp / 2 * Math.sin(t), a, a + overlap(a)) / 1e3, a / rad, overlap(a) / rad, ai / rad]; }}),
        Q('1b', {title: 'Harmonics from a six-pulse converter', say: '1, harmonics', minutes: '10–15 min', text: T`Neglecting overlap, each AC line current of a six-pulse converter carrying 5 kA DC is a train of rectangular pulses: +5 kA for 120°, zero for 60°, −5 kA for 120°, zero for 60°.
            Find the peak amplitudes of its fundamental and of its 5th, 7th and 11th harmonics.`,
            parts: [1, 5, 7, 11].map(n => bnum(n === 1 ? 'Fundamental' : `${n}th harmonic`, harm(n), 'A')),
            printed: [5513.3, 1102.7, 787.6, 501.2],
            hints: [T`Put the positive pulse centred on $\omega t = 90°$. The waveform then has odd symmetry about zero and half-wave symmetry, so only sine terms of odd order appear.`, T`A pulse of width $\theta$ gives $I_n = \dfrac{4I}{n\pi}\sin\dfrac{n\theta}{2}\sin\dfrac{n\pi}{2}$.`],
            steps: [T`Fundamental: $\dfrac{4 \times 5000}{\pi}\sin60° = ${g(harm(1))}\,\text{A}$, 10% more than the DC current.`,
                T`$n = 5$: $\dfrac{4 \times 5000}{5\pi}\,|\sin300°| = ${g(harm(5))}\,\text{A}$, exactly a fifth of the fundamental; $n = 7$: ${g(harm(7))} A, a seventh; $n = 11$: ${g(harm(11))} A, an eleventh.`,
                T`Triple harmonics vanish ($\sin(n \cdot 60°) = 0$ for $n = 3, 9, \ldots$), leaving orders $6k \pm 1$ with amplitude $I_1/n$. A twelve-pulse converter, two bridges 30° apart, cancels the 5th and 7th as well.`],
            changes: 'The amplitudes are asked as magnitudes (the solution gives the 5th and 7th as negative); the waveform reconstructions and the twelve-pulse case are left out.',
            verify: () => { const N = 36000, wave = x => { const d = ((x * DEG) % 360 + 360) % 360; return d > 30 && d < 150 ? 5000 : d > 210 && d < 330 ? -5000 : 0; };
                return [1, 5, 7, 11].map(n => { let s = 0, c = 0; for (let k = 0; k < N; k++) { const x = 2 * Math.PI * (k + 0.5) / N; s += wave(x) * Math.sin(n * x); c += wave(x) * Math.cos(n * x); } return 2 / N * Math.hypot(s, c); }); }}),
        Q('2b', {title: 'A series motor driving a fan', topic: 'motors', text: T`A DC series motor drives a fan whose power varies as the cube of speed. At 1,000 rpm the motor takes 800 A at 600 V and delivers 400 kW. The total resistance of its armature and series field is 1/8 Ω; neglect rotational losses.
            Find (a) the motor constant $G$ (with $E = G\Omega I$), and the (b) current and (c) terminal voltage needed to run the fan at 500 rpm.`,
            parts: [bnum('(a) $G$', ser.G * 1e3, 'mH'), bnum('(b) Current at 500 rpm', ser.I, 'A'), bnum('(c) Voltage at 500 rpm', ser.V, 'V')],
            hints: [T`$V = (G\Omega + R)I$ at the rated point, with $\Omega = 1000 \times \pi/30$.`, T`At half speed the fan takes $1/8$ of the power. The converted power is $E I = G\Omega I^2$.`],
            steps: [T`(a) $\Omega_0 = ${g(ser.Om0)}\,\text{rad/s}$ and $E = 600 - 800/8 = 500\,\text{V}$, so $G = \dfrac{500}{800 \times ${g(ser.Om0)}} = ${g(ser.G * 1e3)}\,\text{mH}$.`,
                T`(b) At 500 rpm the fan needs $400/8 = 50\,\text{kW}$: $I = \sqrt{\dfrac{P}{G\Omega}} = \sqrt{\dfrac{50{,}000}{${g(ser.G, 4)} \times ${g(ser.Om)}}} = ${g(ser.I)}\,\text{A}$. Halving the speed halves the current, since torque goes as $I^2$ and the fan’s torque as $\Omega^2$.`,
                T`(c) $V = (G\Omega + R)I = (${g(ser.G * ser.Om, 3)} + 0.125) \times ${g(ser.I)} = ${g(ser.V)}\,\text{V}$: under a third of rated voltage for half the speed.`],
            changes: 'Problem 14.5 of the course notes, restated from the posted solution; the speed-voltage curve is asked at one point.',
            verify: () => { // the fan's torque k Ω² against the motor's G I²; find the speed a voltage settles at, then the voltage for 500 rpm
                const Om0 = 1000 * Math.PI / 30, k = 4e5 / Om0 ** 3, G = 4e5 / Om0 / 800 ** 2, R = 1 / 8, cur = (v, w) => v / (G * w + R);
                const speed = v => bis(w => G * cur(v, w) ** 2 - k * w * w, 1, 300), v = bis(x => speed(x) - Om0 / 2, 10, 600);
                return [G * 1e3, cur(v, Om0 / 2), v]; }}),
    ]);

    /* ---------------- Quiz 1 ---------------- */
    const q1 = (() => { const [va, vb, vc] = v3.map(v => sc(v, 100 / 120)), VA = sc(cs(va, vb), 10), VB = sc(cs(vb, vc), 10), IR = cd(cs(VA, VB), cx(3e4)), Ia = sc(IR, 10), Ib = sc(IR, -20), Ic = sc(IR, 10);
        return {VA, VB, IR, Ia, Ib, Ic, SA: cm(va, conj(Ia)), SB: cm(vb, conj(Ib)), SC: cm(vc, conj(Ic))}; })();
    chapter('mit6061', {slug: 'quiz1', title: 'Quiz 1', word: 'problem', url: url('quiz01'), topic: 'power', level: 2, from: FROM, minutes: '15–20 min',
        prereq: T`Complex power $S = VI^*$ per source; power over a lossless line between equal voltages $\delta$ apart, $P = \dfrac{V^2}{X}\sin\delta$ and $Q = \dfrac{V^2}{X}(1 - \cos\delta)$ into it at each end; a wave launched into a line through a matched resistance has half the source voltage.`,
        idea: 'The course’s first quiz: a delta–wye transformer bank with a single resistor for a load, reactive power at the two ends of a line, and a pulse running along a line and back.'}, [
        Q('1', {title: 'One resistor on a delta–wye bank', level: 3, minutes: '20–25 min', figs: ['q1-1'], text: T`Three single-phase transformers, each with turns ratio $N_2/N_1 = 10$, have their primaries connected in delta to a three-phase source and their secondaries in star. The source’s phase voltages are $V_a = 100\,\text{V}$, $V_b = 100\angle{-120°}$ and $V_c = 100\angle120°$ (RMS). Transformer a’s primary is across terminals a and b, b’s across b and c, and c’s across c and a. The only load is a 30 kΩ resistor joined between the outer ends of the a and b secondaries.
            Find (a) the current $I_a$ drawn from terminal a and (b) the current $I_b$, each as a magnitude and angle; then (c) the real and reactive power from source A, (d) the real power from source B and (e) the reactive power from source C.`,
            parts: [bnum('(a) $|I_a|$', cabs(q1.Ia), 'A'), ang('(a) Angle of $I_a$', cphase(q1.Ia)), bnum('(b) $|I_b|$', cabs(q1.Ib), 'A'), ang('(b) Angle of $I_b$', cphase(q1.Ib)), bnum('(c) $P_A$', q1.SA.re, 'W'), bnum('(c) $Q_A$', q1.SA.im, 'VAR'), bnum('(d) $P_B$', q1.SB.re, 'W'), bnum('(e) $Q_C$', q1.SC.im, 'VAR')],
            printed: [1, 60, 2, -120, 50, -86.6, 200, 86.6],
            hints: [T`Each secondary has ten times its primary’s line-to-line voltage: $V_A = 10(V_a - V_b)$ and $V_B = 10(V_b - V_c)$. The resistor sees $V_A - V_B$.`, T`A primary winding carries ten times its secondary’s current. A line current is the difference of the two winding currents meeting at that terminal: $I_a = i_{ab} - i_{ca}$, $I_b = i_{bc} - i_{ab}$.`],
            steps: [T`$V_A = 10 \times 100\sqrt3\angle30° = 1732\angle30°$ and $V_B = 1732\angle{-90°}$, so $V_A - V_B = 3000\angle60°\,\text{V}$ and $I_R = 0.1\angle60°\,\text{A}$.`,
                T`(a), (b) Winding ab carries $10I_R = 1\angle60°$, winding bc carries $-1\angle60°$ and winding ca nothing: $I_a = 1\angle60°\,\text{A}$, $I_b = -2\angle60° = 2\angle{-120°}\,\text{A}$, and $I_c = 1\angle60°\,\text{A}$.`,
                T`(c)–(e) $S_A = 100 \times 1\angle{-60°} = 50 - j86.6$; $S_B = 100\angle{-120°} \times 2\angle120° = 200$; $S_C = 100\angle120° \times 1\angle{-60°} = 50 + j86.6$. The 300 W total is the resistor’s $|I_R|^2R$, while A and C trade 86.6 VAR between them.`],
            changes: 'The phasor sketch is asked as magnitudes and angles; the winding connections, shown in the quiz’s figure, are also stated in words.',
            verify: () => { // instantaneous voltages and currents through a cycle, then phasors and powers from cycle averages
                const N = 3600, v = (k, x) => Math.SQRT2 * 100 * Math.cos(x - k * 2 * Math.PI / 3);
                const line = x => { const iR = (10 * (v(0, x) - v(1, x)) - 10 * (v(1, x) - v(2, x))) / 3e4, ab = 10 * iR, bc = -10 * iR, ca = 0; return [ab - ca, bc - ab, ca - bc]; };
                const I = [cx(0), cx(0), cx(0)], P = [0, 0, 0], Qv = [0, 0, 0];
                for (let k = 0; k < N; k++) { const x = 2 * Math.PI * (k + 0.5) / N, i = line(x);
                    for (let m = 0; m < 3; m++) { I[m] = ca(I[m], sc(pol(1, -x * DEG), i[m] * Math.SQRT2 / N)); P[m] += v(m, x) * i[m] / N; Qv[m] += v(m, x - Math.PI / 2) * i[m] / N; } }
                return [cabs(I[0]), cphase(I[0]), cabs(I[1]), cphase(I[1]), P[0], Qv[0], P[1], Qv[2]]; }}),
        Q('2', {title: 'Reactive power at both ends of a line', figs: ['q1-2a', 'q1-2b'], text: T`Two three-phase sources, each 1,000 V line to line (RMS), are joined by a lossless line of reactance $X = 1\,\Omega$ per phase; $V_1$ leads $V_2$ by 30°.
            (a) Find the real power into the line at the left end, and the reactive power into the line (b) at the left end and (c) at the right end. (d) Star-connected capacitors of reactance $X_c$ per phase are placed across the line at each end. Find the $X_c$ that brings the left-hand source to unity power factor.`,
            parts: [bnum('(a) $P$', 500, 'kW'), bnum('(b) $Q_{\\text{left}}$', 1e3 * (1 - Math.cos(30 / DEG)), 'kVAR'), bnum('(c) $Q_{\\text{right}}$', 1e3 * (1 - Math.cos(30 / DEG)), 'kVAR'), bnum('(d) $X_c$', 1 / (1 - Math.cos(30 / DEG)), 'Ω')],
            printed: [500, 133.975, 133.975, 7.464],
            hints: [T`With line-to-line voltages, the three-phase totals are $P = \dfrac{V^2}{X}\sin\delta$ and $Q = \dfrac{V^2}{X}(1 - \cos\delta)$ into the line at each end.`, T`Star capacitors supply $3\dfrac{(V/\sqrt3)^2}{X_c} = \dfrac{V^2}{X_c}$ in total.`],
            steps: [T`(a) $\dfrac{V^2}{X} = 10^6\,\text{W}$: $P = 10^6 \sin30° = 500\,\text{kW}$, leaving the left source and arriving at the right.`,
                T`(b), (c) $Q = 10^6(1 - \cos30°) = ${g(1e3 * (1 - Math.cos(30 / DEG)), 6)}\,\text{kVAR}$ into the line at each end: the line’s reactance absorbs ${g(2e3 * (1 - Math.cos(30 / DEG)))} kVAR, $|I|^2X$, and both ends supply half.`,
                T`(d) $\dfrac{V^2}{X_c} = ${g(1e3 * (1 - Math.cos(30 / DEG)), 6)}\,\text{kVAR}$ gives $X_c = \dfrac{1}{1 - \cos30°} = ${g(1 / (1 - Math.cos(30 / DEG)))}\,\Omega$.`],
            changes: 'The posted solution’s values; complex powers are asked as their parts.',
            verify: () => { const V = 1000 / Math.sqrt(3), V1 = pol(V, 30), V2 = cx(V), I = cd(cs(V1, V2), cx(0, 1)), SL = sc(cm(V1, conj(I)), 3), SR = sc(cm(V2, conj(cs(cx(0), I))), 3);
                return [SL.re / 1e3, SL.im / 1e3, SR.im / 1e3, bis(xc => SL.im - 3 * V * V / xc, 1, 50)]; }}),
        Q('3', {title: 'A pulse on a shorted line', minutes: '10–15 min', text: T`A lossless 300 km single-phase line, on which waves travel at $3\times10^8\,\text{m/s}$, is driven at its left end by a voltage source in series with a resistance equal to the line’s characteristic impedance. The right-hand end is shorted. Starting at $t = 0$ the source puts out a single 2 kV pulse lasting 100 µs. An observer watches the voltage exactly halfway along the line.
            Find the height and starting time of (a) the first pulse and (b) the second pulse the observer sees.`,
            parts: [bnum('(a) Height', 1, 'kV'), bnum('(a) Starts at', 500, 'µs'), bnum('(b) Height', -1, 'kV'), bnum('(b) Starts at', 1500, 'µs')],
            hints: [T`Through a resistance equal to $Z_0$, the source launches $V_+ = V_s/2$.`, T`A short reflects with $\Gamma = -1$; the matched source end absorbs whatever comes back. 150 km takes 500 µs.`],
            steps: [T`(a) The launched pulse is $2/2 = 1\,\text{kV}$ high and reaches the middle after $150\,\text{km}/(3\times10^8) = 500\,\mu\text{s}$, passing in 100 µs.`,
                T`(b) It reaches the short at 1,000 µs and comes back inverted, $-1\,\text{kV}$, passing the observer at 1,500 µs. At 2,000 µs it reaches the matched source end and is absorbed: nothing more.`],
            changes: 'The quiz’s text gives the pulse as 2 kV and its figure as 20 kV; the solution’s 1 kV answer follows the text. The wave speed is stated here, and the sketch is asked as the pulses’ heights and starting times.',
            verify: () => { const n = 3000, dt = 1000 / n; // 3000 cells of 100 m, a third of a microsecond each
                const out = waves({n, steps: 7000, v0: 0, srcEnd: (atSrc, t) => (t < 300 ? 2 : 0) / 2, loadEnd: atLoad => -atLoad, probe: 1499});
                const up = out.findIndex(v => v > 0.5), down = out.findIndex(v => v < -0.5); return [Math.max(...out), (up + 1) * dt, Math.min(...out), (down + 1) * dt]; }}),
    ]);

    /* ---------------- Quiz 2 ---------------- */
    const lift = (() => { const mu = 1 / 8e5, H = 1600 / 2e-3, B = mu * H, F = B * B / (2 * mu) * 0.02; return {mu, H, B, F}; })();
    const q23 = (() => { const Vp = 200 * 10 / 12.5, Xp = 2.5 * 10 / 12.5, s = 1 / (Xp + 2), I2 = Vp / Math.hypot(1 / s, Xp + 2); return {Vp, Xp, s, Om: (1 - s) * 200 / 2, T: 3 * 2 / 200 * I2 * I2 / s, I2}; })();
    chapter('mit6061', {slug: 'quiz2', title: 'Quiz 2', word: 'problem', url: url('quiz02'), topic: 'motors', level: 2, from: FROM, minutes: '15–20 min',
        prereq: T`A DC machine: $E = K\Omega$, $T = KI$, $V = E + RI$. Magnetic pressure $B^2/2\mu_0$. An induction motor’s torque $3\dfrac{p}{\omega}|I_2|^2R_2/s$. A synchronous machine: $E_{af} = \omega MI_f$ (peak), $X_d$ from the open- and short-circuit tests.`,
        idea: 'The course’s final quiz: four machines, each worked from a couple of measurements: a permanent-magnet DC motor, a lift magnet, an induction motor and a synchronous generator.'}, [
        Q('1', {title: 'A permanent-magnet DC motor', level: 1, minutes: '5–10 min', text: T`A permanent-magnet DC machine has an armature resistance of 1 Ω. With its rotor locked, 1 A of armature current produces 1 N·m of torque.
            (a) Connected to 100 V DC with no mechanical load, how fast does it turn? (b) What terminal voltage makes it turn at 100 rad/s while delivering 5 N·m?`,
            parts: [bnum('(a) Speed', 100, 'rad/s'), bnum('(b) Voltage', 105, 'V')],
            hints: [T`The locked test gives $K = T/I = 1\,\text{N}\cdot\text{m/A}$, which is also $1\,\text{V}\cdot\text{s/rad}$.`, T`With no load there is no current, so $E = V$. Under load, $I = T/K$ and $V = K\Omega + RI$.`],
            steps: [T`(a) $K = 1$; with no current, $K\Omega = 100\,\text{V}$, so $\Omega = 100\,\text{rad/s}$.`, T`(b) $I = 5/1 = 5\,\text{A}$ and $V = 1 \times 100 + 1 \times 5 = 105\,\text{V}$.`],
            changes: 'As set in the quiz.',
            verify: () => { const K = 1 / 1, R = 1, torque = (v, w) => K * (v - K * w) / R; return [bis(w => torque(100, w), 0, 1000), bis(v => torque(v, 100) - 5, 0, 1000)]; }}),
        Q('2', {title: 'A lift magnet and its saturation limit', figs: ['q2-2'], text: T`A lift magnet has two poles, each 10 cm by 10 cm, and a 100-turn coil fed with 16 A DC. Its core and the slab it lifts have infinite permeability; take $1/\mu_0 = 800{,}000\,\text{m/H}$.
            (a) Find the total lifting force when the gap at each pole is $g = 1\,\text{mm}$. (b) The iron saturates abruptly at 2 T. Find the largest lifting force and (c) the gap at which it occurs.`,
            parts: [bnum('(a) Force at 1 mm', lift.F, 'N'), bnum('(b) Largest force', 4 * lift.F, 'N'), bnum('(c) Gap', 0.5, 'mm')],
            printed: [8000, 32000, 0.5],
            hints: [T`The flux crosses two gaps in series: $H \times 2g = NI$.`, T`Force is the pressure $B^2/2\mu_0$ over both pole faces, $0.02\,\text{m}^2$. As the gap closes, $B$ rises until it reaches 2 T.`],
            steps: [T`(a) $H = \dfrac{1600}{2\times10^{-3}} = 800{,}000\,\text{A/m}$, so $B = 1\,\text{T}$ and the pressure is $\dfrac{1}{2} \times 800{,}000 = 400{,}000\,\text{N/m}^2$: $F = 0.02 \times 400{,}000 = 8{,}000\,\text{N}$.`,
                T`(b), (c) $B$ doubles to 2 T when the gap halves to 0.5 mm, and the force goes as $B^2$: $4 \times 8{,}000 = 32{,}000\,\text{N}$. Closer than that, the iron holds $B$ at 2 T and the force stops rising.`],
            changes: 'As set in the quiz.',
            verify: () => { const mu = 1 / 8e5, Wc = g => mu * 1600 ** 2 * 0.01 / (4 * g), F = g => -(Wc(g * 1.0001) - Wc(g * 0.9999)) / (g * 2e-4), gs = bis(g => mu * 1600 / (2 * g) - 2, 1e-4, 1e-2); // coenergy of both gaps, pole area 0.01 m² each
                return [F(1e-3), F(gs), gs * 1e3]; }}),
        Q('3', {title: 'Breakdown torque from a simplified circuit', figs: ['q2-3'], text: T`A three-phase, four-pole ($p = 2$) induction motor runs at an electrical frequency of $\omega = 200\,\text{rad/s}$ from 200 V (RMS) per phase. Its per-phase circuit has $X_1 = 2.5\,\Omega$, $X_m = 10\,\Omega$, $X_2 = 2\,\Omega$ and $R_2 = 1\,\Omega$; the stator resistance is negligible.
            Find (a) the slip at breakdown, (b) the rotational speed there and (c) the breakdown torque.`,
            parts: [bnum('(a) Slip', q23.s), bnum('(b) Speed', q23.Om, 'rad/s'), bnum('(c) Breakdown torque', q23.T, 'N·m')],
            printed: [0.25, 75, 96],
            hints: [T`Thévenin-convert the source, $X_1$ and $X_m$: $V' = 200\dfrac{X_m}{X_1 + X_m}$ and $X' = X_1 \parallel X_m$.`, T`With no resistance on the source side, torque peaks when $R_2/s = X' + X_2$. Mechanical speed is $(1 - s)\omega/p$.`],
            steps: [T`$V' = 200 \times 10/12.5 = ${g(q23.Vp)}\,\text{V}$ and $X' = 2.5 \parallel 10 = ${g(q23.Xp)}\,\Omega$.`,
                T`(a), (b) $R_2/s = 2 + 2 = 4\,\Omega$: $s = 0.25$. The rotor turns at $0.75 \times 200/2 = ${g(q23.Om)}\,\text{rad/s}$.`,
                T`(c) $|I_2|^2 = \dfrac{160^2}{4^2 + 4^2} = ${g(q23.I2 ** 2)}\,\text{A}^2$, so $T = 3 \times \dfrac{2}{200} \times ${g(q23.I2 ** 2)} \times 4 = ${g(q23.T)}\,\text{N}\cdot\text{m}$.`],
            changes: 'The slip is asked as well.',
            verify: () => { const T = s => { const zr = cx(1 / s, 2), It = cd(cx(200), ca(cx(0, 2.5), par(cx(0, 10), zr))), I2 = cd(cm(It, cx(0, 10)), ca(cx(0, 10), zr)); return 3 * 2 / 200 * cabs(I2) ** 2 / s; }, s = argmax(T, 0.01, 1);
                return [s, (1 - s) * 100, T(s)]; }}),
        Q('4', {title: 'A synchronous generator from two tests', level: 3, minutes: '20–25 min', text: T`A three-phase, four-pole synchronous generator runs at 200 rad/s, an electrical frequency of 400 rad/s. At that speed, 1,000 A of field current gives 10,000 V peak per phase on open circuit and 1,000 A peak per phase on short circuit.
            (a) Driven by a balanced current source of 1,000 A peak per phase, with 1,000 A of field current, what is the largest torque it can produce? (b) Driven instead by a balanced voltage source of 10,000 V peak per phase, with the same field current? (c) As a generator with 10,000 V and 1,000 A peak per phase at unity power factor, find the torque angle and (d) the field current.`,
            parts: [bnum('(a) Largest torque, current-driven', 75, 'kN·m'), bnum('(b) Largest torque, voltage-driven', 75, 'kN·m'), ang('(c) $\\delta$', 45), bnum('(d) $I_f$', Math.SQRT2 * 1000, 'A')],
            printed: [75, 75, 45, null],
            hints: [T`Open circuit gives $M = \dfrac{E_{af}}{\omega I_f} = \dfrac{10{,}000}{400 \times 1000}$; short circuit gives $X_d = \dfrac{10{,}000\,\text{V}}{1{,}000\,\text{A}}$.`, T`With peak values, $T = \tfrac32pMII_f\sin\delta_i$ when current-driven and $T = \tfrac32\dfrac{p}{\omega}\dfrac{VE_{af}}{X_d}\sin\delta$ when voltage-driven. At unity power factor $E_{af} = V + jX_dI$.`],
            steps: [T`$M = 25\,\text{mH}$ and $X_d = 10\,\Omega$.`, T`(a) $T_{\max} = \tfrac32 \times 2 \times 0.025 \times 1000 \times 1000 = 75{,}000\,\text{N}\cdot\text{m}$. (b) $T_{\max} = \tfrac32 \times \dfrac{2}{400} \times \dfrac{10^4 \times 10^4}{10} = 75{,}000\,\text{N}\cdot\text{m}$, the same, because the test points match.`,
                T`(c), (d) $E_{af} = 10{,}000 + j10 \times 1000 = 10{,}000\sqrt2\angle45°$: $\delta = 45°$, and $I_f = \dfrac{|E_{af}|}{\omega M} = \dfrac{14{,}142}{10} = ${g(Math.SQRT2 * 1000, 5)}\,\text{A}$.`],
            changes: 'The phasor diagram is left out. The solution prints the field current as 1,424.2 A; its own expression, √2 × 1,000 A, is 1,414.2 A.',
            verify: () => { // the largest electrical power over all angles, divided by the 200 rad/s shaft speed; then unity power factor by bisection
                const E0 = 400 * 0.025 * 1000, X = 10, angles = Array.from({length: 18001}, (_, k) => k / 100);
                const tI = Math.max(...angles.map(d => 1.5 * cm(pol(E0, d), conj(cx(1000))).re)) / 200, tV = Math.max(...angles.map(d => 1.5 * cm(cx(1e4), conj(cd(cs(pol(E0, d), cx(1e4)), cx(0, X)))).re)) / 200;
                const d = bis(x => 1.5 * 1e4 * 1e4 * Math.tan(x) / X - 1.5 * 1e4 * 1000, 0.01, 1.5); // E cos δ = V (no reactive power), and P = 1.5 V E sin δ / X_d = 1.5 V I
                return [tI / 1e3, tV / 1e3, d * DEG, 1e4 / Math.cos(d) / (400 * 0.025)]; }}),
    ]);
}
