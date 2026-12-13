/* MIT OpenCourseWare 6.685 Electric Machines, Fall 2013 (James Kirtley; CC BY-NC-SA 4.0): problems from problem
   sets 1–8 and both quizzes, named by set or quiz ("Problem set 3, problem 2"; "Quiz 2, problem 3"). The course posts
   solutions to every set and quiz, so the planned answers were checked against them; every answer is also worked out
   a second way in verify(): fields inside the shell by stepping its differential equation through time, inductances
   by integrating the flux linked turn by turn, forces by differentiating the coenergy, winding factors by adding the
   coil voltages as phasors slot by slot, air-gap fields by a numerical Fourier analysis of the stepped MMF, machine
   operating points from the dq equations or by bisection, and torque-speed curves by searching the full equivalent
   circuit.
   Corrected here, with the course's value named in the problem's changes note: problem set 3, problem 3 (the leakage
   permeance is printed 2.5 × 10⁻⁹; µ0 × 0.6 × 0.1/3 is 2.5 × 10⁻⁸, so the leakage reactance is 151.7 Ω, not 15.15 Ω);
   problem set 3, problem 4 (the optimal sheet uses a hysteresis loss of 2.75 W/kg, an older year's figure; with the
   2.5 W/kg set here it is 0.294 mm, not 0.303 mm); problem set 3, problem 5 (L_d is printed 2.585 mH; the solution's
   own check uses 3.585 mH, which is right); problem set 4, problem 3 (the mutual inductance's swing is printed
   (L_d − L_q)/6; the product the solution sets up gives (L_d − L_q)/3); problem set 5, problem 3 (the voltages use a
   radius of 19.5 cm rather than the stated 20 cm); and problem set 8, problem 2 (the text gives the runaway speed as
   30.2 m/s; the solution's own script prints 39.19 m/s, which is right for the drag it uses).
   Problem set 8, problem 2 states a drag force proportional to speed; the solution's script takes it proportional to
   the square of speed (wind resistance), and so does this book.
   Problem statements that the course itself corrected are set as corrected: the C-core spacer (problem set 3,
   problem 2) makes 1 mm of gap in all, and the transformer's flux density (problem set 3, problem 3) is 1.25 T peak.
   The 10 hp motor of problem set 6 is given in metric units (7.5 kW; 144.8 mm, 152.4 mm, 0.47 mm).
   Problem set 1's problems 1 and 2 (the same coil) are one problem here.
   Left out: proofs, derivations and plots asked for on their own (problem set 3, problem 1; problem set 4, problem 1;
   problem set 5, problem 1; problem set 6, problems 2–4; problem set 7, problem 3; problem set 8, problem 1), and
   problem sets 10 and 11 (magnet fields, a doubly fed generator, reluctance and single-phase motors, damping), whose
   solutions are mostly plots and derivations; also the parts of the problems kept here that ask only for a plot.
   Figures: the course's own, cut from the problem PDFs (not the solutions). None shows an answer.
   One batch, Levels 1–4, starting at FROM, after every other book's start, so no day already shown changes. */
{
    const OCW = 'https://ocw.mit.edu/courses/6-685-electric-machines-fall-2013/';
    const url = p => `${OCW}resources/mit6_685f13_${p}/`;
    const FROM = '2027-01-14'; // later than every other book's start, so no day already shown changes
    book('mit6685', {
        title: '6.685 Electric Machines', short: 'MIT 6.685', author: 'James Kirtley (MIT OpenCourseWare)', kind: 'Open course (MIT OCW)',
        url: OCW, license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/', chapterCount: 10, part: 'course', unit: 'problem',
        scope: 'problem sets 1–8 and both quizzes',
        about: 'MIT’s graduate course on electric machines, Fall 2013: magnetic circuits, forces and shielding, inductors and transformers, iron losses, round-rotor and salient-pole synchronous machines, winding factors and air-gap fields, induction motors and variable-frequency drives, DC machines, permanent-magnet and reluctance machines, and doubly fed generators.',
        changes: 'A problem from the course’s problem sets or quizzes, typeset. Where the course asks for a plot, values read from it are asked instead. Every answer is checked against the course’s solution and worked out a second way; hints and worked steps added.'
    });
    const F = (w, h, alt, cap) => [w, h, alt, cap];
    const PS = (n, p) => `Problem set ${n}, problem ${p}`, QZ = (n, p) => `Quiz ${n}, problem ${p}`;
    Object.assign(BOOKS.mit6685.figures, {
        'ps1-2a': F(334, 281, 'A cross-section of a closed core of infinite permeability with a cylindrical cavity of height h. A coil of N turns and radial thickness w lines the cavity’s outer wall, out to radius R; a thin conducting cylinder of radius R_c and surface conductivity σ_s stands inside it on the same axis.', PS(1, 2)),
        'ps1-2b': F(335, 173, 'The coil current I(t): a triangle that rises linearly from 0 at t = 0 to 10 A at 10 ms and falls back to 0 at 20 ms.', PS(1, 2)),
        'ps2-2a': F(336, 144, 'A magnet slides at speed u along a drift tube and through a short coil wound around the tube; position x is measured from the coil’s centre.', PS(2, 2)),
        'ps2-2b': F(391, 318, 'The open-circuit coil voltage against time from −15 to 15 ms: it dips to −2 V at about −2 ms, crosses zero at t = 0 when the magnet is centred, peaks at +2 V at about +2 ms and decays back toward zero.', PS(2, 2)),
        'ps2-3a': F(440, 229, 'A suspension magnet: a moving yoke carrying a coil runs under a fixed rail and is pulled up toward it. A cross-section (section A–A) and a side view along the magnet’s length L, in the direction of motion.', PS(2, 3)),
        'ps2-3b': F(296, 189, 'The magnet in section: a rail 2w wide, of infinite permeability, sits a gap g above a yoke whose two poles are each w wide, with a w × w slot between them holding an N-turn coil carrying I. Lateral displacement x is to the right.', PS(2, 3)),
        'ps3-2': F(267, 263, 'One C core: a block 6 cm tall and 4 cm deep with a slot 2 cm wide and 4 cm deep cut down into its top, leaving two legs.', PS(3, 2)),
        'ps3-3': F(400, 332, 'A shell-type transformer core of depth D with two windows, each W wide and h tall, one either side of a central column W_c wide.', PS(3, 3)),
        'ps8-4': F(348, 271, 'The generator’s open-circuit voltage against field current from 0 to 10 A: it rises steeply to about 250 V by 3 A, then slowly to 300 V at 10 A.', PS(8, 4)),
        'q1-1': F(270, 118, 'The per-phase equivalent circuit: a 200 V source, a series j2.5 Ω, a shunt j10 Ω, then a series j2 Ω and the resistance R2/s.', QZ(1, 1)),
        'q1-3': F(334, 277, 'A pot core of infinite permeability with a cavity of height h. A coil of N turns lines the cavity’s outer wall at radius R; a thin conducting shell of radius R_c and surface conductivity σ_s stands inside it on the same axis.', QZ(1, 3)),
        'q2-3': F(271, 111, 'The doubly fed machine’s magnetic model: from the stator flux λ_S, a series jX₁, a shunt magnetizing branch jX_φ, a series jX₂ and a 1:3 ideal transformer to the rotor flux λ_R.', QZ(2, 3)),
        'q2-4': F(331, 181, 'A cross-section of a surface-mount permanent-magnet motor: four magnets, two north and two south, alternate around the rotor inside the stator; the armature winding’s conductors sit in four slots, 90° apart.', QZ(2, 4)),
    });

    const g = (v, s = 4) => String(roundSig(v, s)); // a value in the steps, to s significant figures
    const ang = (label, v) => ({...bnum(label, v, '°'), abs: 0.2});
    const W60 = 2 * Math.PI * 60, MU0 = 4e-7 * Math.PI, DEG = 180 / Math.PI;
    const pol = (m, d) => cx(m * Math.cos(d / DEG), m * Math.sin(d / DEG)), conj = a => cx(a.re, -a.im);
    const par = (a, b) => cd(cm(a, b), ca(a, b));
    const bis = (f, a, b) => { let fa = f(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
    const argmax = (f, a, b) => { for (let i = 0; i < 200; i++) { const m1 = a + (b - a) / 3, m2 = b - (b - a) / 3; if (f(m1) < f(m2)) a = m1; else b = m2; } return (a + b) / 2; };
    const simpson = (f, a, b, n = 400) => { const h = (b - a) / n; let s = f(a) + f(b); for (let k = 1; k < n; k++) s += f(a + k * h) * (k % 2 ? 4 : 2); return s * h / 3; };
    /* One fourth-order Runge–Kutta step of dy/dt = f(t, y) for a vector y. */
    const rk4 = (f, t, y, h) => { const k1 = f(t, y), k2 = f(t + h / 2, y.map((v, i) => v + h / 2 * k1[i])), k3 = f(t + h / 2, y.map((v, i) => v + h / 2 * k2[i])), k4 = f(t + h, y.map((v, i) => v + h * k3[i]));
        return y.map((v, i) => v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])); };
    /* The amplitude of harmonic n of a function sampled over one period [0, 2π), by direct summation. */
    const fourier = (f, n, N = 7200) => { let a = 0, b = 0; for (let k = 0; k < N; k++) { const th = 2 * Math.PI * (k + 0.5) / N, v = f(th); a += v * Math.cos(n * th); b += v * Math.sin(n * th); } return 2 * Math.hypot(a, b) / N; };
    let order = 0;
    const Q = (q, it) => ({n: ++order, q, ...it});

    /* ---------------- Problem set 1: a coil in a core, a conducting shell, sizing a rotor ---------------- */
    /* The coil and shell of problem set 1: N turns, outer radius R, height h, winding thickness w; a shell of radius Rc. */
    const pc = {N: 1000, R: 0.2, h: 0.1, w: 0.01, Rc: 0.1, t: 1e-3, sig: 6e7, lam: 0.5, T: 0.01, I0: 10};
    /* Flux linked by the coil per ampere, integrated turn by turn: inside radius a the field is held at zero (a shell
       that lets no flux through), between a and the winding it is Ni/h, and across the winding it falls linearly to 0. */
    const linkedPerAmp = (a, w) => { const {N, R, h} = pc, H = r => r < a || r >= R ? 0 : r < R - w ? N / h : N / h * (R - r) / w;
        if (w === 0) return MU0 * N * simpson(r => H(r) * 2 * Math.PI * r, a, R, 2000);
        const flux = r => MU0 * (simpson(r2 => H(r2) * 2 * Math.PI * r2, a, R - w, 400) + simpson(r2 => H(r2) * 2 * Math.PI * r2, R - w, r, 200));
        return simpson(r => N / w * flux(r), R - w, R, 200); };
    /* The field inside the shell, stepped through time from Faraday’s law around the shell: the EMF 2πRc·J/σs drives the
       current sheet J = Ho − Hi, and it equals the rate of change of the flux µ0πRc²Hi inside. */
    const shellH = tEnd => { const {N, h, Rc, t, sig, T, I0} = pc, ss = sig * t, Ho = tt => N / h * (tt < T ? I0 * tt / T : tt < 2 * T ? I0 * (2 * T - tt) / T : 0);
        const f = (tt, y) => [(2 * Math.PI * Rc / ss) * (Ho(tt) - y[0]) / (MU0 * Math.PI * Rc * Rc)]; const n = Math.round(tEnd / 1e-6); let y = [0];
        for (let k = 0; k < n; k++) y = rk4(f, k * tEnd / n, y, tEnd / n); return y[0]; };
    const p12 = (() => { const {N, R, h, w, Rc, t, sig, lam, T, I0} = pc, H0 = N * I0 / h, tau = MU0 * sig * t * Rc / 2, Lthin = MU0 * Math.PI * N * N * R * R / h, Lthick = Lthin * (1 - 4 * w / (3 * R) + w * w / (2 * R * R)),
        Rw = 2 * Math.PI * (R - w / 2) * N * N / (h * w * lam * sig), L0 = MU0 * Math.PI * N * N / h * (R * R - Rc * Rc - 4 * R * w / 3 + w * w / 2), e = Math.exp(-T / tau),
        H10 = H0 * (1 - tau / T * (1 - e)), H20 = H0 * tau / T * (1 - e) ** 2, dH = (H0 - H10) / tau, Ain = N * MU0 * Math.PI * Rc * Rc;
        return {H0, tau, Lthin, Lthick, Rw, L0, H10, H20, dH, Ain, v: Rw * I0 + L0 * I0 / T + Ain * dH}; })();
    chapter('mit6685', {slug: 'ps1', title: 'Problem set 1', word: 'problem', url: url('ps01'), topic: 'fields', level: 3, from: FROM, minutes: '30–40 min',
        prereq: T`Ampère’s law around a long coil, $H = Ni/h$; flux linkage $\lambda = Li$; Faraday’s law $\oint \vec E\cdot d\vec\ell = -\tfrac{d}{dt}\int \vec B\cdot d\vec a$; a first-order lag $\tau\dot y + y = x$.`,
        idea: 'The course starts with the tools of the whole term: inductance from the field a coil makes, how a conducting shell delays a changing field (the eddy currents that make shielding and loss), and the shear stress that sets how big a motor must be for its torque.'}, [
        Q('2', {title: 'A coil, a conducting shell and a triangle of current', figs: ['ps1-2a', 'ps1-2b'], text: T`A coil of $N = 1000$ turns lines the inside of a cylindrical cavity in a core of infinite permeability, as shown: outer radius $R = 20\,\text{cm}$, height $h = 10\,\text{cm}$. Its winding is $w = 1\,\text{cm}$ thick, half of that cross-section is conductor (space factor $\lambda_w = 0.5$), and the conductor’s conductivity is $\sigma = 6\times10^7\,\text{S/m}$.
            (a) Without the shell, find the coil’s inductance treating the winding as thin ($w \to 0$), and (b) taking its 1 cm thickness into account.
            A thin conducting cylinder of radius $R_c = 10\,\text{cm}$ is now added on the axis: 1 mm thick, of the same conductivity, so its surface conductivity is $\sigma_s = \sigma t$. The coil current is the triangle shown, rising from 0 to 10 A in 10 ms and falling back to 0 at 20 ms.
            (c) Find the time constant with which the field inside the cylinder follows the field outside it. Find the field inside at (d) $t = 10\,\text{ms}$ and (e) $t = 20\,\text{ms}$.
            (f) Find the coil’s resistance and (g) its terminal voltage just before $t = 10\,\text{ms}$.`,
            parts: [bnum('(a) $L$, thin coil', p12.Lthin, 'H'), bnum('(b) $L$, 1 cm thick', p12.Lthick, 'H'), bnum('(c) Time constant', p12.tau * 1e3, 'ms'), bnum('(d) $H$ inside at 10 ms', p12.H10, 'A/m'), bnum('(e) $H$ inside at 20 ms', p12.H20, 'A/m'),
                bnum('(f) Coil resistance', p12.Rw, 'Ω'), bnum('(g) Voltage just before 10 ms', p12.v, 'V')],
            printed: [null, 1.47, null, null, null, 40.8, null],
            hints: [T`In the cavity $H = Ni/h$ everywhere inside the winding. Across a thick winding it falls linearly to zero at $R$, so a turn at radius $r$ links less flux than one at the inside edge: average the flux linked over the turns.`,
                T`Around the cylinder, the EMF $2\pi R_c \times (\text{current per metre})/\sigma_s$ equals $\mu_0\pi R_c^2\,dH_i/dt$, and the current per metre of height is $H_o - H_i$. That gives $\tau\,\dot H_i + H_i = H_o$.`,
                T`The response to a ramp is the integral of the step response. The coil’s flux linkage is $L_0 i$ for the space between cylinder and coil, plus $N\mu_0\pi R_c^2 H_i$ for the space inside the cylinder.`],
            steps: [T`(a) $L = \dfrac{\mu_0\pi N^2R^2}{h} = \dfrac{4\pi\times10^{-7} \times \pi \times 10^6 \times 0.04}{0.1} = ${g(p12.Lthin)}\,\text{H}$.`,
                T`(b) Averaging the flux over a winding whose field falls linearly: $L = \dfrac{\mu_0\pi N^2R^2}{h}\left(1 - \dfrac{4w}{3R} + \dfrac{w^2}{2R^2}\right) = ${g(p12.Lthin)} \times ${g(p12.Lthick / p12.Lthin)} = ${g(p12.Lthick)}\,\text{H}$.`,
                T`(c) $\dfrac{2\pi R_c}{\sigma_s}(H_o - H_i) = \mu_0\pi R_c^2\dfrac{dH_i}{dt}$, so $\tau = \dfrac{\mu_0\sigma t R_c}{2} = \dfrac{4\pi\times10^{-7} \times 6\times10^4 \times 0.1}{2} = ${g(p12.tau * 1e3)}\,\text{ms}$.`,
                T`(d) Outside the cylinder $H_o$ ramps to $H_0 = NI/h = 10^5\,\text{A/m}$ in $T = 10\,\text{ms}$. For a ramp, $H_i = H_0\left[\dfrac{t}{T} - \dfrac{\tau}{T}\left(1 - e^{-t/\tau}\right)\right]$; at $t = T$, $H_i = 10^5\left[1 - ${g(p12.tau / pc.T)}\left(1 - e^{-${g(pc.T / p12.tau)}}\right)\right] = ${g(p12.H10)}\,\text{A/m}$.`,
                T`(e) The falling half is the same ramp inverted and delayed by $T$; adding the two, at $2T$: $H_i = H_0\dfrac{\tau}{T}\left(1 - e^{-T/\tau}\right)^2 = ${g(p12.H20)}\,\text{A/m}$. The field outside is back to zero, but the cylinder’s current still holds a third of the peak inside it.`,
                T`(f) The mean turn is $2\pi(R - w/2)$ long and each conductor’s area is $hw\lambda_w/N$: $R_w = \dfrac{2\pi(R - w/2)N^2}{\sigma h w\lambda_w} = ${g(p12.Rw)}\,\Omega$.`,
                T`(g) $L_0 = \dfrac{\mu_0\pi N^2}{h}\left(R^2 - R_c^2 - \dfrac{4Rw}{3} + \dfrac{w^2}{2}\right) = ${g(p12.L0)}\,\text{H}$ and $\dfrac{dH_i}{dt} = \dfrac{H_0 - H_i}{\tau} = ${g(p12.dH)}\,\text{A/(m}\cdot\text{s)}$, so
                $v = R_wI + L_0\dfrac{dI}{dt} + N\mu_0\pi R_c^2\dfrac{dH_i}{dt} = ${g(p12.Rw * 10)} + ${g(p12.L0 * 1000)} + ${g(p12.Ain * p12.dH)} = ${g(p12.v)}\,\text{V}$.`],
            changes: 'Problems 1 and 2 of the set, combined. Values asked instead of the expressions and the plots of the field and voltage; the space factor is called λw. The cylinder is taken as 1 mm thick, which the course states.',
            verify: () => { const {N, h, Rc, t, sig, lam, w, R, T, I0} = pc, ss = sig * t;
                /* the time constant read off a simulated step: the time at which the inside field reaches 1 − 1/e of the outside */
                const step = tEnd => { const f = (tt, y) => [(2 * Math.PI * Rc / ss) * (1 - y[0]) / (MU0 * Math.PI * Rc * Rc)]; let y = [0]; const n = 400; for (let k = 0; k < n; k++) y = rk4(f, k * tEnd / n, y, tEnd / n); return y[0]; };
                const tau = bis(tt => step(tt) - (1 - Math.exp(-1)), 1e-4, 0.02);
                const turnLen = simpson(r => N / w * 2 * Math.PI * r, R - w, R), Rw = turnLen / (sig * h * w * lam / N);
                const L0 = linkedPerAmp(Rc, w), lam10 = tt => L0 * I0 * tt / T + N * MU0 * Math.PI * Rc * Rc * shellH(tt), d = 2e-5;
                return [linkedPerAmp(0, 0), linkedPerAmp(0, w), tau * 1e3, shellH(T), shellH(2 * T), Rw, Rw * I0 + (lam10(T) - lam10(T - 2 * d)) / (2 * d)]; }}),
        Q('4', {title: 'Sizing a rotor from its shear stress', topic: 'motors', level: 1, minutes: '5–10 min', text: T`A motor is to be rated 10 kW at 10,000 RPM, and its rotor surface can carry a magnetic shear stress of 10 kPa.
            (a) What torque must it give, and (b) what rotor volume does that take?
            (c) If the rotor’s surface speed is limited to 230 m/s, what are its diameter and (d) its length?`,
            parts: [bnum('(a) Torque', 1e4 / (1e4 * Math.PI / 30), 'N·m'), bnum('(b) Rotor volume', 1e4 / (1e4 * Math.PI / 30) / 2e4 * 1e6, 'cm³'), bnum('(c) Diameter', 2 * 230 / (1e4 * Math.PI / 30) * 100, 'cm'), bnum('(d) Length', 1e4 / (1e4 * Math.PI / 30) / 2e4 / (Math.PI * (230 / (1e4 * Math.PI / 30)) ** 2) * 1e3, 'mm')],
            printed: [9.55, 477, 44, null],
            hints: [T`Torque is the shear stress times the rotor’s surface area times its radius: $T = \tau \times 2\pi RL \times R = 2\tau V_r$, where $V_r = \pi R^2 L$ is the rotor volume.`, T`Surface speed is $\Omega R$, so the speed limit fixes $R$; the volume then fixes $L$.`],
            steps: [T`(a) $\Omega = 10{,}000 \times 2\pi/60 = ${g(1e4 * Math.PI / 30)}\,\text{rad/s}$, so $T = 10^4/${g(1e4 * Math.PI / 30)} = ${g(1e4 / (1e4 * Math.PI / 30))}\,\text{N}\cdot\text{m}$.`,
                T`(b) $V_r = \dfrac{T}{2\tau} = \dfrac{${g(1e4 / (1e4 * Math.PI / 30))}}{2 \times 10^4} = ${g(1e4 / (1e4 * Math.PI / 30) / 2e4)}\,\text{m}^3$, about ${g(1e4 / (1e4 * Math.PI / 30) / 2e4 * 1e6)} cm³.`,
                T`(c) $R = 230/${g(1e4 * Math.PI / 30)} = ${g(230 / (1e4 * Math.PI / 30))}\,\text{m}$, a diameter of ${g(2 * 230 / (1e4 * Math.PI / 30) * 100)} cm.`,
                T`(d) $L = V_r/(\pi R^2) = ${g(1e4 / (1e4 * Math.PI / 30) / 2e4 / (Math.PI * (230 / (1e4 * Math.PI / 30)) ** 2) * 1e3)}\,\text{mm}$: a thin disc. Running at the speed limit makes the rotor as fat as it can be; a real design would turn slower at the surface and be longer.`],
            changes: 'The torque is asked as a part of its own, and the volume in cubic centimetres. The posted solution numbers this problem 3.',
            verify: () => { const Om = 2 * Math.PI * 1e4 / 60, T = 1e4 / Om, R = 230 / Om, L = bis(l => 1e4 * 2 * Math.PI * R * l * R - T, 1e-6, 1);
                return [T, Math.PI * R * R * L * 1e6, 2 * R * 100, L * 1e3]; }}),
    ]);

    /* ---------------- Problem set 2: torque from two coils, a coil gun, a lifting magnet ---------------- */
    const tc = {L2: 0.1, M: 0.08, I1: 5, R: 20};
    /* The steady periodic solution of a linear first-order ODE over one period Tp, sampled at n + 1 points: one period
       from y = 0 and one from y = 1 give the period map y(Tp) = m·y(0) + b, whose fixed point starts the periodic run. */
    const periodic1 = (f, Tp, n = 800) => { const run = y0 => { const ys = [y0]; let y = [y0]; for (let k = 0; k < n; k++) { y = rk4(f, k * Tp / n, y, Tp / n); ys.push(y[0]); } return ys; };
        const a0 = run(0), a1 = run(1), m = a1[n] - a0[n]; return run(a0[n] / (1 - m)); };
    /* Coil 2 shorted through R at speed w: i2 from L2 di2/dt + R i2 = −d(M cos θ)/dt · I1; torque −I1 i2 M sin θ. */
    const twoCoil = w => { const {L2, M, I1, R} = tc, Tp = 2 * Math.PI / w, n = 800, i2 = periodic1((t, y) => [(w * M * I1 * Math.sin(w * t) - R * y[0]) / L2], Tp, n);
        let avg = 0; for (let k = 0; k < n; k++) avg += -I1 * i2[k] * M * Math.sin(w * k * Tp / n) / n; return {peak: Math.max(...i2.map(Math.abs)), avg}; };
    const tcI2 = W60 * tc.M * tc.I1 / Math.hypot(tc.R, W60 * tc.L2), tcAvg = w => 0.5 * (tc.M * tc.I1) ** 2 * w * tc.R / (tc.R ** 2 + (w * tc.L2) ** 2);
    /* The lifting magnet: two gaps in series, pole overlaps w/2 + x and w/2 − x, length L. */
    const mg = {F: 5e4, L: 1, w: 0.05, g: 0.015}, mgP = (gap, x) => 1 / (gap / (MU0 * mg.L * (mg.w / 2 + x)) + gap / (MU0 * mg.L * (mg.w / 2 - x)));
    const mgB = Math.sqrt(2 * MU0 * mg.F / (mg.w * mg.L)), mgNI = x => Math.sqrt(8 * mg.F * mg.w * mg.g ** 2 / (MU0 * mg.L * (mg.w ** 2 - 4 * x * x))), mgFx = x => 8 * mg.g * mg.F * x / (mg.w ** 2 - 4 * x * x);
    /* The coil gun: dλ/dx = v/u with t = x/u, from v(t) = A t e^(−α|t|). */
    const gun = {A: 1000 * Math.E, a: 500, u: 5, m: 0.05}, gunF = x => gun.A / gun.u ** 2 * x * Math.exp(-gun.a * Math.abs(x) / gun.u), gunI0 = gun.m * 9.81 / (gun.A / gun.u ** 2 * 2e-4 / Math.E);
    chapter('mit6685', {slug: 'ps2', title: 'Problem set 2', word: 'problem', url: url('ps02'), topic: 'motors', level: 2, from: FROM, minutes: '20–30 min',
        prereq: T`Coenergy: for a system driven by currents, force and torque are $\partial W'/\partial x$ and $\partial W'/\partial\theta$ with the currents held fixed; for two coils $W' = \tfrac12 L_1i_1^2 + Mi_1i_2 + \tfrac12 L_2i_2^2$. A gap of length $g$ and area $A$ has permeance $\mu_0A/g$.`,
        idea: 'Forces from coenergy in three settings: two coupled coils that turn, which already behave like a synchronous machine and an induction machine; a magnet shot out of a coil; and the lifting magnet of a magnetically levitated train.'}, [
        Q('1a', {title: 'Two coils on a shaft: fixed current and shorted coil', minutes: '15–20 min', text: T`A two-coil rotary system has flux linkages $\lambda_1 = L_1i_1 + M\cos\theta\,i_2$ and $\lambda_2 = M\cos\theta\,i_1 + L_2i_2$, with $L_1 = L_2 = 100\,\text{mH}$ and $M = 80\,\text{mH}$. It turns at a constant 3600 RPM ($\theta = \omega t$, $\omega = 2\pi \times 60\,\text{rad/s}$), and coil 1 carries a constant $I_1 = 5\,\text{A}$. Ignore resistance.
            Find the peak torque and the peak voltage at coil 1’s terminals (a) when coil 2 carries a constant 5 A, and (b) when coil 2 is shorted, so that its flux linkage stays zero.`,
            parts: [bnum('(a) Peak torque', 2, 'N·m'), bnum('(a) Peak voltage of coil 1', W60 * 0.08 * 5, 'V'), bnum('(b) Peak torque', 0.8, 'N·m'), bnum('(b) Peak voltage of coil 1', W60 * 0.08 ** 2 * 5 / 0.1, 'V')],
            hints: [T`$T = \partial W'/\partial\theta = i_1i_2\,\dfrac{d}{d\theta}(M\cos\theta) = -Mi_1i_2\sin\theta$.`, T`With $\lambda_2 = 0$, $i_2 = -\dfrac{M\cos\theta}{L_2}I_1$: put that into the torque and into $\lambda_1$, then differentiate $\lambda_1$ for the voltage.`],
            steps: [T`(a) $T = -MI_1I_2\sin\omega t$, peak $0.08 \times 5 \times 5 = 2\,\text{N}\cdot\text{m}$, averaging zero. $v_1 = \dfrac{d}{dt}(M\cos\omega t)I_2 = -\omega MI_2\sin\omega t$, peak $377 \times 0.08 \times 5 = ${g(W60 * 0.4)}\,\text{V}$.`,
                T`(b) $i_2 = -\dfrac{M}{L_2}I_1\cos\omega t$, so $T = \dfrac{(MI_1)^2}{L_2}\sin\omega t\cos\omega t = \dfrac{(MI_1)^2}{2L_2}\sin 2\omega t$, peak $\dfrac{0.4^2}{0.2} = 0.8\,\text{N}\cdot\text{m}$, at twice the speed.`,
                T`$\lambda_1 = L_1I_1 - \dfrac{M^2I_1}{L_2}\cos^2\omega t$, so $v_1 = \dfrac{\omega M^2I_1}{L_2}\sin 2\omega t$, peak $\dfrac{377 \times 0.0064 \times 5}{0.1} = ${g(W60 * 0.08 ** 2 * 5 / 0.1)}\,\text{V}$.`],
            changes: 'The first two of the problem’s three cases, with the peaks asked instead of plots. The third case is the next problem.',
            verify: () => { const {L2, M, I1} = tc, L1 = 0.1, Wc = (th, i1, i2) => 0.5 * L1 * i1 * i1 + M * Math.cos(th) * i1 * i2 + 0.5 * L2 * i2 * i2, d = 1e-6, n = 720;
                let Ta = 0, Va = 0, Tb = 0, Vb = 0;
                for (let k = 0; k < n; k++) { const th = 2 * Math.PI * k / n, t = th / W60, dt = 1e-7;
                    Ta = Math.max(Ta, Math.abs((Wc(th + d, I1, 5) - Wc(th - d, I1, 5)) / (2 * d)));
                    const lamA = tt => L1 * I1 + M * Math.cos(W60 * tt) * 5; Va = Math.max(Va, Math.abs((lamA(t + dt) - lamA(t - dt)) / (2 * dt)));
                    const i2 = th2 => -M * Math.cos(th2) * I1 / L2; Tb = Math.max(Tb, Math.abs((Wc(th + d, I1, i2(th)) - Wc(th - d, I1, i2(th))) / (2 * d)));
                    const lamB = tt => L1 * I1 + M * Math.cos(W60 * tt) * i2(W60 * tt); Vb = Math.max(Vb, Math.abs((lamB(t + dt) - lamB(t - dt)) / (2 * dt))); }
                return [Ta, Va, Tb, Vb]; }}),
        Q('1b', {title: 'Two coils on a shaft: an induction brake', level: 3, minutes: '15–20 min', text: T`The same two-coil system ($\lambda_1 = L_1i_1 + M\cos\theta\,i_2$, $\lambda_2 = M\cos\theta\,i_1 + L_2i_2$; $L_1 = L_2 = 100\,\text{mH}$, $M = 80\,\text{mH}$, $I_1 = 5\,\text{A}$ constant) now has coil 2 shorted through a resistor, so that its circuit totals 20 Ω.
            In the steady state at 3600 RPM, find (a) the amplitude of the current in coil 2 and (b) the average torque, which brakes the rotor.
            (c) At what speed is the average braking torque greatest, and (d) how large is it?`,
            parts: [bnum('(a) Amplitude of $i_2$', tcI2, 'A'), bnum('(b) Average braking torque', tcAvg(W60), 'N·m'), bnum('(c) Speed of greatest torque', tc.R / tc.L2 * 30 / Math.PI, 'RPM'), bnum('(d) Greatest average torque', tcAvg(tc.R / tc.L2), 'N·m')],
            hints: [T`Coil 2 obeys $L_2\dfrac{di_2}{dt} + Ri_2 = -I_1\dfrac{d}{dt}(M\cos\omega t)$, a sinusoidal drive of amplitude $\omega MI_1$: use phasors.`, T`Only the part of $i_2$ in phase with $\sin\omega t$ gives average torque. You should find $\bar T = \dfrac{(MI_1)^2}{2}\,\dfrac{\omega R}{R^2 + (\omega L_2)^2}$; make it largest over $\omega$.`],
            steps: [T`(a) $|I_2| = \dfrac{\omega MI_1}{\sqrt{R^2 + (\omega L_2)^2}} = \dfrac{${g(W60 * 0.4)}}{\sqrt{400 + ${g(W60 * 0.1)}^2}} = ${g(tcI2)}\,\text{A}$, lagging the drive by $\tan^{-1}(\omega L_2/R) = ${g(Math.atan(W60 * 0.1 / 20) * DEG)}°$.`,
                T`(b) $T = -MI_1\,i_2\sin\omega t$ averages to $\dfrac{MI_1|I_2|}{2}\cdot\dfrac{R}{\sqrt{R^2 + (\omega L_2)^2}} = ${g(tcAvg(W60))}\,\text{N}\cdot\text{m}$, against the rotation.`,
                T`(c) $\dfrac{\omega R}{R^2 + (\omega L_2)^2}$ is greatest at $\omega = R/L_2 = 200\,\text{rad/s}$, which is ${g(tc.R / tc.L2 * 30 / Math.PI)} RPM: the speed at which coil 2’s reactance equals its resistance.`,
                T`(d) $\bar T_{max} = \dfrac{(MI_1)^2}{4L_2} = \dfrac{0.16}{0.4} = 0.4\,\text{N}\cdot\text{m}$. This is the pull-out torque of an induction machine in miniature; between 1500 and 2500 RPM the torque stays within 4% of it.`],
            changes: 'The problem’s third case, with values asked instead of the plots; the course asks for the average torque over 1500–2500 RPM as a plot.',
            verify: () => { const at = twoCoil(W60), best = (() => { let a = 100, b = 400; for (let k = 0; k < 50; k++) { const m1 = a + (b - a) / 3, m2 = b - (b - a) / 3; if (-twoCoil(m1).avg < -twoCoil(m2).avg) a = m1; else b = m2; } return (a + b) / 2; })();
                return [at.peak, -at.avg, best * 30 / Math.PI, -twoCoil(best).avg]; }}),
        Q('2', {title: 'A coil gun from a measured voltage', topic: 'fields', level: 2, minutes: '15–20 min', figs: ['ps2-2a', 'ps2-2b'], text: T`A permanent magnet slides without friction along a plastic drift tube, through a short coil wound around it. Pushed through at $u = 5\,\text{m/s}$, it makes the open-circuit coil voltage shown: $v(t) = At\,e^{-\alpha|t|}$, with $A = 1000e \approx 2718\,\text{V/s}$ and $\alpha = 500\,\text{s}^{-1}$, and $t = 0$ when the magnet is centred in the coil ($x = 0$).
            (a) The magnet is held still and the coil carries 1 A. Find the greatest force on it and (b) the distance from the coil’s centre at which it acts.
            (c) The tube stands upright. The 50 g magnet rests at $x = 1\,\text{cm}$ when the coil current is stepped from zero to $I_0$. What $I_0$ shoots it to a height of 1 m? (Take $g = 9.81\,\text{m/s}^2$.)`,
            parts: [bnum('(a) Greatest force at 1 A', 0.4, 'N'), bnum('(b) Distance from the centre', 1, 'cm'), bnum('(c) $I_0$', gunI0, 'A')],
            printed: [null, null, 61.25],
            hints: [T`With the current fixed, $W' = \tfrac12 Li^2 + \lambda_m(x)\,i$, so $f = i\,\dfrac{d\lambda_m}{dx}$. The measured voltage gives that slope: $v = \dfrac{d\lambda}{dt} = u\dfrac{d\lambda}{dx}$, with $t = x/u$.`, T`The coil’s work, $\int_{0.01}^{\infty} f\,dx$, must equal $mgh$. Use $\int_a^\infty xe^{-bx}dx = e^{-ab}\left(\dfrac{a}{b} + \dfrac{1}{b^2}\right)$.`],
            steps: [T`(a) $\dfrac{d\lambda}{dx} = \dfrac{v}{u} = \dfrac{A}{u^2}\,x\,e^{-\alpha x/u} = 40e\,x\,e^{-100x}$, so at 1 A, $f = 40e\,x\,e^{-100x}$ newtons.`,
                T`(b) It peaks where $\dfrac{d}{dx}\left(xe^{-100x}\right) = 0$: $x = 1/100\,\text{m} = 1\,\text{cm}$, where $f = 40e \times 0.01 \times e^{-1} = 0.4\,\text{N}$.`,
                T`(c) $\int_{0.01}^{\infty} 40e\,x\,e^{-100x}dx = 40e \times e^{-1}\left(10^{-4} + 10^{-4}\right) = 0.008\,\text{J}$ per ampere, and $mgh = 0.05 \times 9.81 \times 1 = 0.4905\,\text{J}$, so $I_0 = 0.4905/0.008 = ${g(gunI0)}\,\text{A}$.`],
            changes: 'The force is asked at its greatest instead of as a function of position, and the voltage is written with |t|, as the plot shows. The course takes g = 9.8 m/s².',
            /* the force is greatest where dλ/dx is, so where the measured voltage peaks; the work is the force integrated over the flight */
            verify: () => { const v = t => gun.A * t * Math.exp(-gun.a * Math.abs(t)), tm = argmax(v, 1e-4, 0.01), f = x => v(x / gun.u) / gun.u, work = simpson(f, 0.01, 0.25, 2000);
                return [f(gun.u * tm), gun.u * tm * 100, gun.m * 9.81 / work]; }}),
        Q('3', {title: 'A lifting magnet for a maglev car', topic: 'fields', level: 3, minutes: '20–30 min', figs: ['ps2-3a', 'ps2-3b'], text: T`A magnet on a car is pulled up toward a fixed rail, as shown. Both are of infinite permeability. The magnet is $L = 1\,\text{m}$ long, its two poles are each $w = 5\,\text{cm}$ wide, its coil fills a $w \times w$ slot between them, and the gap is $g = 1.5\,\text{cm}$. The rail is $2w$ wide, so with the magnet centred each pole overlaps it by $w/2$. The magnet must lift 50 kN.
            With the magnet centred, find (a) the flux density in the gaps and (b) the ampere-turns $NI$ of its coil.
            The car moves sideways by $x = w/4$ while the gap stays 1.5 cm and the lift 50 kN. Find (c) the ampere-turns now needed and (d) the sideways restoring force.`,
            parts: [bnum('(a) $B$ in the gaps', mgB, 'T'), bnum('(b) $NI$', mgNI(0), 'A'), bnum('(c) $NI$ at $x = w/4$', mgNI(mg.w / 4), 'A'), bnum('(d) Restoring force', mgFx(mg.w / 4), 'N')],
            printed: [null, 37720, null, null],
            hints: [T`Each pole’s overlap is a gap of permeance $\mu_0L(w/2 \pm x)/g$, and the two are in series. The coenergy is $W' = \tfrac12 (NI)^2\mathcal P(g, x)$.`, T`Lift is $-\partial W'/\partial g$ and the sideways force is $\partial W'/\partial x$, both with $NI$ held fixed.`],
            steps: [T`(a) The lift is the magnetic pressure $B^2/2\mu_0$ over the overlap area $wL = 0.05\,\text{m}^2$: $B = \sqrt{2\mu_0F/(wL)} = ${g(mgB)}\,\text{T}$.`,
                T`(b) The flux crosses two gaps: $NI = 2gB/\mu_0 = ${g(mgNI(0))}\,\text{A}$.`,
                T`(c) $\mathcal P = \dfrac{\mu_0L}{g}\cdot\dfrac{(w/2)^2 - x^2}{w}$, so $F = \dfrac{(NI)^2}{2}\cdot\dfrac{\mu_0L(w^2 - 4x^2)}{4g^2w}$ and $NI = \sqrt{\dfrac{8Fg^2w}{\mu_0L(w^2 - 4x^2)}} = ${g(mgNI(mg.w / 4))}\,\text{A}$ at $x = w/4$: 15% more current.`,
                T`(d) $F_x = \dfrac{\partial W'}{\partial x} = -\dfrac{(NI)^2\mu_0Lx}{gw}$; with the current of (c), $|F_x| = \dfrac{8gFx}{w^2 - 4x^2} = ${g(mgFx(mg.w / 4))}\,\text{N}$, pushing the car back toward the centre.`],
            changes: 'Values at x = w/4 asked instead of the plots of current and force against position. The problem’s last part holds a 1 cm gap, but the posted solution plots it at 1.5 cm, as here.',
            verify: () => { const d = 1e-7, lift = (NI, x) => -(0.5 * NI * NI * (mgP(mg.g + d, x) - mgP(mg.g - d, x)) / (2 * d)), NIx = x => bis(NI => lift(NI, x) - mg.F, 1e3, 1e5);
                const n0 = NIx(0), n4 = NIx(mg.w / 4), fx = 0.5 * n4 * n4 * (mgP(mg.g, mg.w / 4 + d) - mgP(mg.g, mg.w / 4 - d)) / (2 * d);
                return [n0 * mgP(mg.g, 0) / (mg.L * mg.w / 2), n0, n4, Math.abs(fx)]; }}),
    ]);

    /* ---------------- Problem set 3: an inductor, a transformer, laminations, a big generator ---------------- */
    /* The C-core inductor: 1/µ0 = 800,000 m/A, leg area 2 cm × 4 cm, a 14 cm mean path in each core, two windows 2 cm × 4 cm. */
    const cc = {mu0: 1 / 8e5, A: 8e-4, lc: 0.14, win: 2 * 0.02 * 0.04, J: 3e6, gap: 1e-3, N: 100};
    const ccL = (N, gap, mur) => cc.mu0 * N * N * cc.A / (gap + 2 * cc.lc / mur), ccIsat = (N, gap, mur) => 2 / cc.mu0 * (gap + 2 * cc.lc / mur) / N;
    const ccGeff = cc.J * cc.win * cc.mu0 / 2, ccN = Math.sqrt(0.01 * ccGeff / (cc.mu0 * cc.A));
    /* The distribution transformer: core 100 mm column, 100 × 200 mm windows, 60 mm deep; 1.25 T peak; M-19 at 60 Hz. */
    const tf = {Ac: 0.1 * 0.06, B: 1.25, V1: 8000, V2: 240, S: 5e4, lc: 0.8, rho: 7650, D: 0.06, h: 0.2, W: 0.1};
    const tfVt = W60 * tf.B * tf.Ac / Math.SQRT2, tfNp = tf.V1 / tfVt, tfNs = tf.V2 / tfVt, tfJ = tfNp * tf.S / tf.V1 / (tf.W * tf.h / 2);
    const tfLm = 1.25 / 157 * tf.Ac * tfNp ** 2 / tf.lc, tfXm = W60 * tfLm, tfLl = MU0 * (2 * tf.D / tf.h) * (tf.W / 3) * tfNp ** 2, tfXl = W60 * tfLl;
    const tfMass = (0.4 * 0.3 - 2 * tf.W * tf.h) * tf.D * tf.rho, tfPc = tfMass * 2.31;
    /* Laminations: σ = 3 × 10⁶ S/m, 7200 kg/m³, 0.5 mm sheets, 0.05 mm spacers, 1 T RMS at 60 Hz; hysteresis 2.5 W/kg at 1 T. */
    const lm = {sig: 3e6, rho: 7200, hb: 5e-4, hf: 5e-5, Ph: 2.5}, lmPe = W60 ** 2 * lm.hb ** 2 * lm.sig / 12 / lm.rho;
    const lmPt = h => (lmPe * (h / lm.hb) ** 2 + lm.Ph) * ((h + lm.hf) / h) ** 2, lmH = Math.cbrt(lm.Ph / lmPe * lm.hf * lm.hb ** 2);
    /* The 1000 MVA generator: 26 kV, AFNL 2501 A, AFSI 5003 A. */
    const sg = {V: 26e3 / Math.sqrt(3), S: 1e9, AFNL: 2501, AFSI: 5003}, sgI = sg.S / (3 * sg.V), sgM = Math.SQRT2 * sg.V / (W60 * sg.AFNL), sgLd = sgM * sg.AFSI / (Math.SQRT2 * sgI);
    chapter('mit6685', {slug: 'ps3', title: 'Problem set 3', word: 'problem', url: url('ps03'), topic: 'fields', level: 2, from: FROM, minutes: '20–30 min',
        prereq: T`Magnetic circuits: reluctances $\ell/(\mu A)$ add in series, $\lambda = N\Phi$ and $L = N^2/\mathcal R$. Faraday’s law for a sinusoid, $V_{rms} = \omega N\Phi_{pk}/\sqrt2$. A synchronous machine’s internal voltage $E_{af} = \omega MI_f/\sqrt2$ (RMS) behind a synchronous reactance $X_d = \omega L_d$.`,
        idea: 'Designing magnetic parts by hand: an inductor whose gap is chosen so it saturates and overheats at the same current, a distribution transformer’s turns, reactances and core loss, how thin laminations should be, and the two tests that give a big generator’s inductances.'}, [
        Q('2', {title: 'An inductor from two C cores', figs: ['ps3-2'], text: T`An inductor is made from two C cores like the one shown, put together leg to leg with a non-magnetic spacer between them, so that the flux crosses the spacer twice. Each core is 6 cm tall and 4 cm deep, with two legs 2 cm wide either side of a 2 cm × 4 cm slot. Coils on the legs total $N = 100$ turns. Take $1/\mu_0 = 800{,}000\,\text{m/A}$.
            The spacer is 0.5 mm thick, so the gap totals 1 mm. (a) With the core’s permeability taken as infinite, find the inductance. (b) Find it if the core has $\mu = 100\mu_0$, taking each core’s magnetic path as the 14 cm line midway between its inner and outer surfaces.
            With $\mu = 100\mu_0$, find the current at which (c) the core’s flux density reaches 2 T, and (d) the current density in the coils reaches $3\times10^6\,\text{A/m}^2$, taking the coils to fill both cores’ slots.
            (e) Now change the spacer and the turns so that the inductance is still 10 mH and both limits fall at the same current. What total gap (both crossings) and (f) how many turns does that take?`,
            parts: [bnum('(a) $L$, infinite permeability', 10, 'mH'), bnum('(b) $L$ with $\\mu = 100\\mu_0$', ccL(100, cc.gap, 100) * 1e3, 'mH'), bnum('(c) Saturation limit', ccIsat(100, cc.gap, 100), 'A'), bnum('(d) Heating limit', cc.J * cc.win / 100, 'A'),
                bnum('(e) Total gap', (ccGeff - 2 * cc.lc / 100) * 1e3, 'mm'), bnum('(f) Turns', ccN)],
            printed: [10, 2.6, 60.8, 48, 0.2, 173],
            hints: [T`The flux crosses a total gap $2g = 1\,\text{mm}$ in series with two core paths of $0.14\,\text{m}$ each. With finite $\mu_r$ the core adds an equivalent gap of $2\ell_c/\mu_r$.`,
                T`The heating limit is $NI = J \times$ (window area): two windows of 2 cm × 4 cm. Saturation is at $NI = \dfrac{B}{\mu_0}g_{eff}$, so the limits meet when $g_{eff} = \mu_0 J A_w/B$; then choose $N$ for 10 mH.`],
            steps: [T`(a) $L = \dfrac{\mu_0N^2A}{2g} = \dfrac{10^4 \times 8\times10^{-4}}{800{,}000 \times 0.001} = 10\,\text{mH}$.`,
                T`(b) $g_{eff} = 2g + \dfrac{2\ell_c}{\mu_r} = 0.001 + 0.0028 = 3.8\,\text{mm}$, so $L = \dfrac{8}{800 + 2240} = ${g(ccL(100, cc.gap, 100) * 1e3)}\,\text{mH}$: a low-permeability core undoes most of the gap’s work.`,
                T`(c) $NI = \dfrac{B}{\mu_0}g_{eff} = 2 \times 800{,}000 \times 0.0038 = 6080$, so $I = 60.8\,\text{A}$.`,
                T`(d) $NI = JA_w = 3\times10^6 \times 2 \times 0.02 \times 0.04 = 4800$, so $I = 48\,\text{A}$: heating comes first.`,
                T`(e) The limits meet when $\dfrac{B}{\mu_0}g_{eff} = 4800$: $g_{eff} = \dfrac{4800}{1{,}600{,}000} = 3\,\text{mm}$. The cores supply 2.8 mm of it, so the gap is only $0.2\,\text{mm}$ in all.`,
                T`(f) $N = \sqrt{\dfrac{g_{eff}L}{\mu_0A}} = \sqrt{\dfrac{0.003 \times 0.01 \times 800{,}000}{8\times10^{-4}}} = ${g(ccN)}$, so 173 turns.`],
            changes: 'The problem states a 1 mm spacer; the course then told students to take the total gap 2g as 1 mm, so the spacer here is 0.5 mm. The turns and gap of the last part are asked as values.',
            /* an independent route: the inductance from the energy stored in the gap and the core, W = ½LI² */
            verify: () => { const energyL = (N, gap, mur) => { const I = 1, H = N * I / (gap + 2 * cc.lc / mur), B = cc.mu0 * H; // H here is B/µ0 in the gap
                    const W = B * B / (2 * cc.mu0) * cc.A * gap + B * B / (2 * cc.mu0 * mur) * cc.A * 2 * cc.lc; return 2 * W / (I * I); };
                const Bat = (N, gap, mur, I) => cc.mu0 * N * I / (gap + 2 * cc.lc / mur), Isat = (N, gap, mur) => bis(I => Bat(N, gap, mur, I) - 2, 0, 1e4);
                const Nfor = gap => bis(N => energyL(N, gap, 100) - 0.01, 10, 1000), G = bis(gap => Isat(Nfor(gap), gap, 100) - cc.J * cc.win / Nfor(gap), 1e-6, 1e-2);
                return [energyL(100, cc.gap, 1e12) * 1e3, energyL(100, cc.gap, 100) * 1e3, Isat(100, cc.gap, 100), cc.J * cc.win / 100, G * 1e3, Nfor(G)]; }}),
        Q('3', {title: 'Designing a distribution transformer', topic: 'power', level: 3, minutes: '30–40 min', figs: ['ps3-3'], text: T`The core shown is to make a 50 kVA, 60 Hz pole transformer, 8000 V to 240 V RMS. Its central column is $W_c = 100\,\text{mm}$ wide, each window $W = 100\,\text{mm}$ wide and $h = 200\,\text{mm}$ high, and the core $D = 60\,\text{mm}$ deep; both windings go round the central column, and each fills half of each window. The peak flux density in the column is 1.25 T.
            The core is M-19 steel, 7650 kg/m³. At 60 Hz it needs $H = 137\,\text{A/m}$ at 1.2 T and 177 A/m at 1.3 T, and loses 1.89 W/kg at 1.2 T and 2.73 W/kg at 1.3 T; interpolate between them. Take the flux’s mean path as 0.8 m.
            Find (a) the primary and (b) the secondary turns, (c) the current density in the windings at full load, (d) the magnetizing reactance seen from the 8000 V side, (e) the leakage reactance seen from that side, counting only the windings inside the windows, and (f) the core loss.`,
            parts: [bnum('(a) Primary turns', tfNp), bnum('(b) Secondary turns', tfNs), bnum('(c) Current density', tfJ / 1e6, 'A/mm²'), bnum('(d) Magnetizing reactance', tfXm / 1e3, 'kΩ'), bnum('(e) Leakage reactance', tfXl, 'Ω'), bnum('(f) Core loss', tfPc, 'W')],
            printed: [4000, 120, 2.5, null, null, 85],
            hints: [T`Volts per turn $= \omega B_{pk}A_c/\sqrt2$ with $A_c = W_cD$. Each winding’s ampere-turns, $N_pI_p = N_sI_s$, fill half of a window.`,
                T`Magnetizing: $\mu = B/H$ at 1.25 T, and $L = \mu A_cN^2/\ell_c$. Leakage: for windings of widths $w_1$ and $w_2$ filling a window of height $h$, the permeance is $\mu_0\dfrac{D}{h}\cdot\dfrac{w_1 + w_2}{3}$ per window, and the coils pass through two windows.`,
                T`The core is 400 mm wide (outer legs 50 mm) and 300 mm high (yokes 50 mm), less two 100 × 200 mm windows.`],
            steps: [T`(a, b) $\dfrac{V}{N} = \dfrac{377 \times 1.25 \times 0.006}{\sqrt2} = ${g(tfVt)}\,\text{V}$ RMS per turn, so $N_p = 8000/${g(tfVt)} = ${g(tfNp)}$ and $N_s = ${g(tfNs)}$: 4000 and 120 turns.`,
                T`(c) $I_p = 50{,}000/8000 = 6.25\,\text{A}$; $N_pI_p = ${g(tfNp * 6.25, 5)}$ ampere-turns in half a window, $0.1 \times 0.2/2 = 0.01\,\text{m}^2$: $J = ${g(tfJ / 1e6)}\,\text{A/mm}^2$.`,
                T`(d) Interpolating, $H = 157\,\text{A/m}$ at 1.25 T, so $\mu = 1.25/157 = ${g(1.25 / 157)}\,\text{H/m}$, about 6300 $\mu_0$. $L = \dfrac{\mu A_cN_p^2}{\ell_c} = ${g(tfLm)}\,\text{H}$ and $X = \omega L = ${g(tfXm / 1e3)}\,\text{k}\Omega$.`,
                T`(e) $\mathcal P = \mu_0\dfrac{2D}{h}\cdot\dfrac{W}{3} = \mu_0 \times 0.6 \times 0.0333 = ${g(MU0 * 0.6 * 0.1 / 3)}\,\text{H}$, so $L_\ell = \mathcal PN_p^2 = ${g(tfLl)}\,\text{H}$ and $X_\ell = ${g(tfXl)}\,\Omega$, which is ${g(tfXl / (8000 ** 2 / 5e4) * 100, 3)}% of the base impedance $8000^2/50{,}000 = 1280\,\Omega$.`,
                T`(f) Core volume $(0.4 \times 0.3 - 2 \times 0.1 \times 0.2) \times 0.06 = 0.0048\,\text{m}^3$, or $${g(tfMass)}\,\text{kg}$. At 2.31 W/kg the core loses $${g(tfPc)}\,\text{W}$: under 0.2% of the rating, all day, every day.`],
            changes: 'The problem states 1.25 T RMS; the course corrected it to 1.25 T peak, as here. The posted solution prints the leakage permeance as 2.5 × 10⁻⁹; µ0 × 0.6 × 0.1/3 is 2.5 × 10⁻⁸, so the leakage reactance is 151.7 Ω, not its 15.15 Ω. The full-load loss is left out: the solution’s winding area is also ten times too large. The M-19 data are quoted from the course’s reading of its data sheet, and the mean path is given.',
            /* independent routes: turns by bisection on Faraday’s law; leakage from the field energy in the windows, with H rising
               linearly across one winding and falling across the other; mass by adding up the core’s legs and yokes */
            verify: () => { const Np = bis(N => W60 * N * tf.B * tf.Ac / Math.SQRT2 - tf.V1, 1, 1e5), Ns = bis(N => W60 * N * tf.B * tf.Ac / Math.SQRT2 - tf.V2, 1, 1e5), Ip = tf.S / tf.V1;
                const Hat = B => 137 + (B - 1.2) / 0.1 * 40, lossAt = B => 1.89 + (B - 1.2) / 0.1 * 0.84, Lm = (Np * tf.B * tf.Ac) / (Hat(tf.B) * tf.lc / Np);
                const NI = Np * Ip, Hx = x => x < tf.W / 2 ? NI / tf.h * x / (tf.W / 2) : NI / tf.h * (tf.W - x) / (tf.W / 2), Wl = 2 * 0.5 * MU0 * simpson(x => Hx(x) ** 2, 0, tf.W, 400) * tf.h * tf.D;
                const vol = (0.1 * 0.2 + 2 * 0.05 * 0.2 + 2 * 0.4 * 0.05) * tf.D; return [Np, Ns, NI / (tf.W * tf.h / 2) / 1e6, W60 * Lm / 1e3, W60 * 2 * Wl / (Ip * Ip), vol * tf.rho * lossAt(tf.B)]; }}),
        Q('4', {title: 'How thin should laminations be?', minutes: '15–20 min', text: T`Electrical steel of conductivity $3\times10^6\,\text{S/m}$ and density 7200 kg/m³ is rolled into sheets 0.5 mm thick. It carries a flux density of 1 T RMS at 60 Hz, along the sheet.
            (a) Find the eddy-current loss in W/kg.
            (b) The sheets are stacked with 0.05 mm insulating spacers. Find the eddy-current loss when the average flux density over the stack is 1 T RMS.
            (c) The steel also has hysteresis loss, which does not depend on thickness: take it as 2.5 W/kg at 1 T and 60 Hz, rising as the square of the flux density. The steel may now be rolled to any thickness, still with 0.05 mm spacers and 1 T RMS over the stack. What thickness gives the least total loss, and (d) what is that loss?`,
            parts: [bnum('(a) Eddy loss', lmPe, 'W/kg'), bnum('(b) Eddy loss in the stack', lmPe * 1.21, 'W/kg'), bnum('(c) Best thickness', lmH * 1e3, 'mm'), bnum('(d) Least total loss', lmPt(lmH), 'W/kg')],
            printed: [1.2337, 1.4928, null, null],
            hints: [T`Faraday’s law across the sheet gives $E = \omega By$ at distance $y$ from its middle (peak values). The loss $\sigma E^2$ averaged over the sheet and over time is $\dfrac{\sigma\omega^2B_{rms}^2h^2}{12}$ per cubic metre.`,
                T`In the stack the steel carries $\dfrac{h + h_f}{h}$ times the average flux density. Total loss $= \left[P_{e0}\left(\dfrac{h}{h_0}\right)^2 + P_h\right]\left(\dfrac{h + h_f}{h}\right)^2$; set its derivative to zero.`],
            steps: [T`(a) $\dfrac{3\times10^6 \times 377^2 \times (5\times10^{-4})^2}{12} = ${g(lmPe * lm.rho)}\,\text{W/m}^3$, or ${g(lmPe)} W/kg.`,
                T`(b) The steel fills $0.5/0.55$ of the stack, so it carries 1.1 T and loses $1.1^2 \times ${g(lmPe)} = ${g(lmPe * 1.21)}\,\text{W/kg}$.`,
                T`(c) Setting the derivative to zero leaves $P_{e0}\dfrac{1}{h_0^2} = P_h\dfrac{h_f}{h^3}$, so $h = \left(\dfrac{P_h}{P_{e0}}h_fh_0^2\right)^{1/3} = \left(\dfrac{2.5}{${g(lmPe)}} \times 0.05 \times 0.5^2\right)^{1/3} = ${g(lmH * 1e3)}\,\text{mm}$.`,
                T`(d) At that thickness the eddy loss is $${g(lmPe)} \times (${g(lmH / lm.hb)})^2 = ${g(lmPe * (lmH / lm.hb) ** 2)}$ W/kg, and the steel carries ${g((lmH + lm.hf) / lmH)} times the stack’s flux density: $(${g(lmPe * (lmH / lm.hb) ** 2)} + 2.5) \times ${g(((lmH + lm.hf) / lmH) ** 2)} = ${g(lmPt(lmH))}\,\text{W/kg}$. Thinner sheets would waste more of the stack on spacers.`],
            changes: 'The least total loss is asked as well. The posted solution uses a hysteresis loss of 2.75 W/kg and finds 0.303 mm; with the 2.5 W/kg the problem states, the best thickness is 0.294 mm.',
            /* the eddy loss by integrating σE² across the sheet; the best thickness by searching the total loss */
            verify: () => { const eddy = (h, Brms) => simpson(y => lm.sig * (W60 * Math.SQRT2 * Brms * y) ** 2 / 2, -h / 2, h / 2, 200) / h / lm.rho;
                const total = h => { const B = (h + lm.hf) / h; return eddy(h, B) + lm.Ph * B * B; }, hb = argmax(h => -total(h), 5e-5, 2e-3);
                return [eddy(lm.hb, 1), eddy(lm.hb, 1.1), hb * 1e3, total(hb)]; }}),
        Q('5', {title: 'Inductances of a 1000 MVA generator from two tests', topic: 'motors', minutes: '10–15 min', text: T`A two-pole, 60 Hz, three-phase round-rotor generator is rated 1000 MVA at 26 kV RMS line to line (about 15,011 V per phase). With the stator open at rated speed, a field current of 2501 A gives rated terminal voltage. With the stator terminals shorted, a field current of 5003 A drives rated current. Neglect armature resistance.
            Find (a) the rated armature current, (b) the field-to-phase mutual inductance, (c) the synchronous inductance, and (d) the synchronous reactance in per unit.`,
            parts: [bnum('(a) Rated current', sgI, 'A'), bnum('(b) Mutual inductance $M$', sgM * 1e3, 'mH'), bnum('(c) Synchronous inductance $L_d$', sgLd * 1e3, 'mH'), bnum('(d) $x_d$', W60 * sgLd / (sg.V / sgI), 'per unit')],
            printed: [22206, 22.52, 3.585, 2],
            hints: [T`On open circuit the terminal voltage is the internal voltage: $V = \omega MI_f/\sqrt2$ (RMS), with $I_f = 2501\,\text{A}$.`, T`On short circuit all of the internal voltage drives the current through $X_d$: $\omega MI_f/\sqrt2 = X_dI_a$ with $I_f = 5003\,\text{A}$.`],
            steps: [T`(a) $I_a = \dfrac{10^9}{3 \times 15{,}011} = ${g(sgI, 5)}\,\text{A}$.`,
                T`(b) $M = \dfrac{\sqrt2 V}{\omega I_f} = \dfrac{\sqrt2 \times 15{,}011}{377 \times 2501} = ${g(sgM * 1e3)}\,\text{mH}$.`,
                T`(c) $L_d = \dfrac{MI_{f,sc}}{\sqrt2 I_a} = \dfrac{${g(sgM)} \times 5003}{\sqrt2 \times ${g(sgI, 5)}} = ${g(sgLd * 1e3)}\,\text{mH}$, so $X_d = ${g(W60 * sgLd)}\,\Omega$.`,
                T`(d) Base impedance $15{,}011/${g(sgI, 5)} = ${g(sg.V / sgI)}\,\Omega$, so $x_d = ${g(W60 * sgLd / (sg.V / sgI))}$: simply the ratio of the two field currents, 5003/2501.`],
            changes: 'The per-unit reactance is asked as well. The posted solution prints Ld as 2.585 mH, then works with 3.585 mH, which is right.',
            verify: () => { const S = 1e9, Ia = S / (Math.sqrt(3) * 26e3), M = bis(m => W60 * m * sg.AFNL / Math.SQRT2 - 26e3 / Math.sqrt(3), 1e-6, 1), Xd = bis(x => W60 * M * sg.AFSI / Math.SQRT2 / x - Ia, 1e-3, 100);
                return [Ia, M * 1e3, Xd / W60 * 1e3, Xd * Ia / (26e3 / Math.sqrt(3))]; }}),
    ]);

    /* ---------------- Problem set 4: a salient-pole generator, the phase inductance matrix ---------------- */
    /* The 150 MVA salient-pole machine: 13.8 kV, Xd 2.5 Ω, Xq 1.5 Ω, 600 A of field for rated open-circuit voltage, 7 pole pairs. */
    const sp = {V: 13800 / Math.sqrt(3), Xd: 2.5, Xq: 1.5, Ra: 0.009, Rf: 1, Pc: 1e6, AFNL: 600, p: 7, S: 150e6};
    const spP = (E, d) => 3 * sp.V * E / sp.Xd * Math.sin(d) + 1.5 * sp.V ** 2 * (1 / sp.Xq - 1 / sp.Xd) * Math.sin(2 * d);
    const spQ = (E, d) => 3 * sp.V * E / sp.Xd * Math.cos(d) + 1.5 * sp.V ** 2 * (1 / sp.Xq - 1 / sp.Xd) * Math.cos(2 * d) - 1.5 * sp.V ** 2 * (1 / sp.Xq + 1 / sp.Xd);
    const spRated = (() => { const Ia = sp.S / (3 * sp.V), E1 = cx(sp.V, sp.Xq * Ia), d = Math.atan2(E1.im, E1.re), Id = Ia * Math.sin(d), E = cabs(E1) + (sp.Xd - sp.Xq) * Id;
        const dm = argmax(x => spP(E, x), 0.5, 2), Pa = 3 * sp.Ra * Ia * Ia, Pf = sp.Rf * (sp.AFNL * E / sp.V) ** 2;
        return {Ia, E1, d, Id, E, If: sp.AFNL * E / sp.V, dm, Pm: spP(E, dm), eff: sp.S / (sp.S + Pa + Pf + sp.Pc), Pa, Pf}; })();
    /* At the stability limit dP/dδ = 0: solve 0 = (3VE/Xd)cos δ + 3V²(1/Xq − 1/Xd)cos 2δ together with P(E, δ) = 75 MW. */
    const spLimit = (() => { const Pw = 75e6, Ed = d => (Pw - 1.5 * sp.V ** 2 * (1 / sp.Xq - 1 / sp.Xd) * Math.sin(2 * d)) / (3 * sp.V / sp.Xd * Math.sin(d));
        const d = bis(x => 3 * sp.V * Ed(x) / sp.Xd * Math.cos(x) + 3 * sp.V ** 2 * (1 / sp.Xq - 1 / sp.Xd) * Math.cos(2 * x), 0.2, Math.PI / 2 - 1e-6), E = Ed(d);
        return {d, E, If: sp.AFNL * E / sp.V, Q: spQ(E, d)}; })();
    /* The same machine worked as phasors on the d and q axes (generator convention, E on the q axis at angle δ ahead of V):
       Id = (E − V cos δ)/Xd, Iq = V sin δ/Xq, and S = 3VI*. Used by the checks. */
    const spS = (E, d) => { const q = cx(Math.cos(d), Math.sin(d)), dd = cx(Math.sin(d), -Math.cos(d)), I = ca(cm(cx((sp.V * Math.sin(d)) / sp.Xq), q), cm(cx((E - sp.V * Math.cos(d)) / sp.Xd), dd));
        return {I, S: cm(cx(3 * sp.V), conj(I))}; };
    /* Phase inductances from the dq inductances, by the matrix product T⁻¹ L T at rotor angle φ. */
    const phaseL = (Ld, Lq, L0, f) => { const a = 2 * Math.PI / 3, T = [[Math.cos(f), Math.cos(f - a), Math.cos(f + a)].map(v => 2 / 3 * v), [-Math.sin(f), -Math.sin(f - a), -Math.sin(f + a)].map(v => 2 / 3 * v), [1 / 3, 1 / 3, 1 / 3]];
        const Ti = [[Math.cos(f), -Math.sin(f), 1], [Math.cos(f - a), -Math.sin(f - a), 1], [Math.cos(f + a), -Math.sin(f + a), 1]], L = [Ld, Lq, L0];
        return Ti.map(row => [0, 1, 2].map(j => row.reduce((s, v, k) => s + v * L[k] * T[k][j], 0))); };
    chapter('mit6685', {slug: 'ps4', title: 'Problem set 4', word: 'problem', url: url('ps04'), topic: 'motors', level: 3, from: FROM, minutes: '25–35 min',
        prereq: T`A salient-pole machine has different reactances on its two axes: $\underline E_{af} = \underline V + jX_d\underline I_d + jX_q\underline I_q$, and its power is $P = \dfrac{3VE_{af}}{X_d}\sin\delta + \dfrac{3V^2}{2}\left(\dfrac1{X_q} - \dfrac1{X_d}\right)\sin2\delta$. Park’s transformation takes phase quantities to the rotor’s d and q axes.`,
        idea: 'A salient-pole generator of the kind driven by water turbines: the field current for full load, the extra torque its saliency gives, how far it can be under-excited before it slips a pole, and the inductance matrix its saliency makes vary with rotor angle.'}, [
        Q('2a', {title: 'A salient-pole generator at full load', text: T`A 150 MVA, 13.8 kV (7967 V per phase, RMS), wye-connected salient-pole generator has 7 pole pairs and runs at 60 Hz. Its reactances are $X_d = 2.5\,\Omega$ and $X_q = 1.5\,\Omega$, and 600 A of field current gives rated voltage on open circuit. Its armature resistance is 0.009 Ω per phase, its field resistance 1.0 Ω, and its core loss 1.0 MW at rated voltage.
            For rated power, 150 MW at unity power factor and rated voltage, find (a) the torque angle and (b) the field current, ignoring resistances.
            Holding that field current at rated voltage, find (c) the greatest power the machine can give, (d) the angle at which it gives it, and (e) the greatest torque.
            (f) Counting armature, field and core losses, find the efficiency at the rated operating point.`,
            parts: [ang('(a) Torque angle', spRated.d * DEG), bnum('(b) Field current', spRated.If, 'A'), bnum('(c) Greatest power', spRated.Pm / 1e6, 'MW'), ang('(d) Its angle', spRated.dm * DEG), bnum('(e) Greatest torque', spRated.Pm * sp.p / W60 / 1e6, 'MN·m'), bnum('(f) Efficiency', spRated.eff * 100, '%')],
            hints: [T`Find the q axis first: $\underline E_1 = \underline V + jX_q\underline I_a$ lies on it, and its angle is the torque angle. Then $E_{af} = |\underline E_1| + (X_d - X_q)I_d$, where $I_d = I_a\sin\delta$.`,
                T`For the greatest power, set $\dfrac{dP}{d\delta} = 0$ in the power–angle curve (or search it). Torque is $P$ divided by the shaft speed $\omega/p$. The field current scales with $E_{af}$: $I_f = 600 \times E_{af}/7967$.`],
            steps: [T`(a) $I_a = \dfrac{150\times10^6}{3 \times 7967} = ${g(spRated.Ia)}\,\text{A}$, and $\underline E_1 = 7967 + j1.5 \times ${g(spRated.Ia)} = 7967 + j${g(spRated.E1.im)}$, at $\delta = ${g(spRated.d * DEG)}°$.`,
                T`(b) $I_d = ${g(spRated.Ia)}\sin\delta = ${g(spRated.Id)}\,\text{A}$, so $E_{af} = ${g(cabs(spRated.E1))} + 1.0 \times ${g(spRated.Id)} = ${g(spRated.E)}\,\text{V}$ and $I_f = 600 \times ${g(spRated.E)}/7967 = ${g(spRated.If)}\,\text{A}$.`,
                T`(c, d) $P = ${g(3 * sp.V * spRated.E / sp.Xd / 1e6)}\sin\delta + ${g(1.5 * sp.V ** 2 * (1 / sp.Xq - 1 / sp.Xd) / 1e6)}\sin2\delta$ MW peaks at $\delta = ${g(spRated.dm * DEG)}°$ (before 90°, because of the saliency term) at ${g(spRated.Pm / 1e6)} MW.`,
                T`(e) The shaft turns at $377/7 = ${g(W60 / 7)}\,\text{rad/s}$ (514 RPM), so $T_{max} = ${g(spRated.Pm / 1e6)}\,\text{MW}/${g(W60 / 7)} = ${g(spRated.Pm * sp.p / W60 / 1e6)}\,\text{MN}\cdot\text{m}$.`,
                T`(f) Armature $3 \times 0.009 \times ${g(spRated.Ia)}^2 = ${g(spRated.Pa / 1e6)}\,\text{MW}$, field $${g(spRated.If)}^2 \times 1 = ${g(spRated.Pf / 1e6)}\,\text{MW}$, core 1 MW: $\eta = \dfrac{150}{150 + ${g((spRated.Pa + spRated.Pf + sp.Pc) / 1e6)}} = ${g(spRated.eff * 100)}\%$.`],
            changes: 'Part 3 and the full-load point of part 4 of the problem, with values asked instead of the torque–angle and efficiency plots; the greatest power, its angle and torque are read from the curve.',
            /* the rated point by searching δ and E with the dq phasor model (unity power factor, then 150 MW), and the
               peak of the power computed from those phasors */
            verify: () => { const Eunity = d => bis(E => spS(E, d).S.im, 1e3, 5e4), d = bis(x => spS(Eunity(x), x).S.re - sp.S, 0.1, 1.4), E = Eunity(d), If = sp.AFNL * E / sp.V;
                const dm = argmax(x => spS(E, x).S.re, 0.5, 2.5), Pm = spS(E, dm).S.re, Ia = cabs(spS(E, d).I), eff = sp.S / (sp.S + 3 * sp.Ra * Ia * Ia + sp.Rf * If * If + sp.Pc);
                return [d * DEG, If, Pm / 1e6, dm * DEG, Pm / (W60 / sp.p) / 1e6, eff * 100]; }}),
        Q('2b', {title: 'Under-excited stability limit of a salient-pole generator', level: 4, minutes: '25–35 min', text: T`The same 150 MVA, 13.8 kV (7967 V per phase) salient-pole generator: $X_d = 2.5\,\Omega$, $X_q = 1.5\,\Omega$, 600 A of field for rated open-circuit voltage. Ignore resistance and core loss.
            As its field current is lowered at constant real power, the machine absorbs more reactive power, and at some point it reaches its stability limit: the torque angle at which a little more angle no longer gives more torque. Because of saliency, that angle is not 90°.
            At rated voltage and 75 MW, find (a) the torque angle at the stability limit, (b) the field current there, and (c) the reactive power the machine gives out (negative if it absorbs).`,
            parts: [ang('(a) Torque angle', spLimit.d * DEG), bnum('(b) Field current', spLimit.If, 'A'), bnum('(c) Reactive power', spLimit.Q / 1e6, 'MVAR')],
            hints: [T`The limit is where $\dfrac{dP}{d\delta} = \dfrac{3VE_{af}}{X_d}\cos\delta + 3V^2\left(\dfrac1{X_q} - \dfrac1{X_d}\right)\cos2\delta = 0$, and also $P = 75\,\text{MW}$. Eliminate $E_{af}$ using the power equation, then solve for $\delta$ numerically.`,
                T`$Q = \dfrac{3VE_{af}}{X_d}\cos\delta + \dfrac{3V^2}{2}\left(\dfrac1{X_q} - \dfrac1{X_d}\right)\cos2\delta - \dfrac{3V^2}{2}\left(\dfrac1{X_q} + \dfrac1{X_d}\right)$.`],
            steps: [T`From $P = 75\,\text{MW}$, $E_{af}(\delta) = \dfrac{75\times10^6 - ${g(1.5 * sp.V ** 2 * (1 / sp.Xq - 1 / sp.Xd) / 1e6)}\times10^6\sin2\delta}{${g(3 * sp.V / sp.Xd)}\sin\delta}$. Put that into $dP/d\delta = 0$ and search: $\delta = ${g(spLimit.d * DEG)}°$.`,
                T`(b) Then $E_{af} = ${g(spLimit.E)}\,\text{V}$, so $I_f = 600 \times ${g(spLimit.E)}/7967 = ${g(spLimit.If)}\,\text{A}$: below the open-circuit field, because the reluctance torque carries part of the load.`,
                T`(c) $Q = ${g(spLimit.Q / 1e6)}\,\text{MVAR}$: at half load, the machine can absorb this much before it loses synchronism.`],
            changes: 'Parts 1 and 2 of the problem at one power, 75 MW, with values asked instead of the plots of angle, field current and reactive power against power.',
            /* the limit as the field at which the most power the phasor model can give, over all δ, is just 75 MW */
            verify: () => { const best = E => { const d = argmax(x => spS(E, x).S.re, 0.05, Math.PI - 0.05); return {d, P: spS(E, d).S.re}; }, E = bis(e => best(e).P - 75e6, 100, 2e4), b = best(E);
                return [b.d * DEG, sp.AFNL * E / sp.V, spS(E, b.d).S.im / 1e6]; }}),
        Q('3', {title: 'The phase inductance matrix of a salient-pole machine', level: 2, minutes: '15–20 min', text: T`A salient-pole machine has $L_d = 6\,\text{mH}$, $L_q = 4\,\text{mH}$ and $L_0 = 1\,\text{mH}$, in the frame given by Park’s transformation
            $i_d = \tfrac23\left[i_a\cos\phi + i_b\cos(\phi - \tfrac{2\pi}{3}) + i_c\cos(\phi + \tfrac{2\pi}{3})\right]$, $i_q = -\tfrac23\left[i_a\sin\phi + i_b\sin(\phi - \tfrac{2\pi}{3}) + i_c\sin(\phi + \tfrac{2\pi}{3})\right]$, $i_0 = \tfrac13(i_a + i_b + i_c)$, with $\lambda_d = L_di_d$, $\lambda_q = L_qi_q$, $\lambda_0 = L_0i_0$.
            Each phase self-inductance and mutual inductance is a constant plus a term in $\cos2\phi$ (shifted for the other phases). For phase a’s self-inductance $L_a(\phi)$ find (a) the average and (b) the amplitude of the varying term; for the mutual inductance $L_{ab}(\phi)$, find (c) the average and (d) the amplitude.`,
            parts: [bnum('(a) Average of $L_a$', 11 / 3, 'mH'), bnum('(b) Amplitude in $L_a$', 2 / 3, 'mH'), bnum('(c) Average of $L_{ab}$', -4 / 3, 'mH'), bnum('(d) Amplitude in $L_{ab}$', 2 / 3, 'mH')],
            printed: [null, null, -1.333, null],
            hints: [T`The phase inductances are $L_{ph} = T^{-1}L_{dq}T$. Phase a’s flux is $\lambda_a = \lambda_d\cos\phi - \lambda_q\sin\phi + \lambda_0$.`, T`Put $i_a = 1$ alone for $L_a$, and read $\lambda_b$ for $L_{ab}$. Then use $\cos A\cos B = \tfrac12[\cos(A - B) + \cos(A + B)]$.`],
            steps: [T`With $i_a = 1$: $i_d = \tfrac23\cos\phi$, $i_q = -\tfrac23\sin\phi$, $i_0 = \tfrac13$, so $L_a = \tfrac23(L_d\cos^2\phi + L_q\sin^2\phi) + \tfrac13L_0 = \tfrac13\left[(L_d + L_q) + (L_d - L_q)\cos2\phi + L_0\right]$.`,
                T`(a, b) Average $\tfrac13(10 + 1) = ${g(11 / 3)}\,\text{mH}$; the $\cos2\phi$ term has amplitude $\tfrac13(6 - 4) = ${g(2 / 3)}\,\text{mH}$.`,
                T`$L_{ab} = \tfrac23\left[L_d\cos\phi\cos(\phi - \tfrac{2\pi}{3}) + L_q\sin\phi\sin(\phi - \tfrac{2\pi}{3})\right] + \tfrac13L_0 = -\tfrac16(L_d + L_q) + \tfrac13(L_d - L_q)\cos(2\phi - \tfrac{2\pi}{3}) + \tfrac13L_0$.`,
                T`(c, d) Average $-\tfrac{10}{6} + \tfrac13 = ${g(-4 / 3)}\,\text{mH}$; amplitude $\tfrac13(6 - 4) = ${g(2 / 3)}\,\text{mH}$, the same swing as the self-inductance.`],
            changes: 'The averages and amplitudes are asked instead of the full matrix. The posted solution prints the amplitude of the mutual inductance’s term as (Ld − Lq)/6; working its own product through gives (Ld − Lq)/3.',
            verify: () => { const n = 360, La = [], Lab = []; for (let k = 0; k < n; k++) { const M = phaseL(6, 4, 1, 2 * Math.PI * k / n); La.push(M[0][0]); Lab.push(M[0][1]); }
                const avg = a => a.reduce((s, v) => s + v, 0) / a.length, amp = a => (Math.max(...a) - Math.min(...a)) / 2; return [avg(La), amp(La), avg(Lab), amp(Lab)]; }}),
    ]);

    /* ---------------- Problem set 5: winding factors, a five-phase machine ---------------- */
    const wf = {g: Math.PI / 12, q: 4}, wfKb = n => Math.sin(n * wf.q * wf.g / 2) / (wf.q * Math.sin(n * wf.g / 2)), wfKp = (n, a) => Math.sin(n * a / 2);
    const wfConc = n => (Math.sin(n * 7 * wf.g / 2) + 2 * Math.sin(n * 9 * wf.g / 2) + 3 * Math.sin(n * 11 * wf.g / 2)) / 6;
    /* A winding factor by adding coil voltages as phasors: each coil has sides at slot angles a and a + span, and a full-pitch
       coil’s |1 − e^(jnπ)| = 2 is the reference. */
    const coilSum = (n, coils) => { let re = 0, im = 0, ref = 0; for (const [a, span, turns] of coils) { re += turns * (Math.cos(n * a) - Math.cos(n * (a + span))); im += turns * (Math.sin(n * a) - Math.sin(n * (a + span))); ref += 2 * Math.abs(turns); } return Math.hypot(re, im) / ref; };
    /* Phase A of the 24-slot, two-pole lap winding with the given coil span (in slots): four coils in the A+ belt and four,
       reversed, in the A− belt half a turn later. */
    const lapA = span => [0, 1, 2, 3].flatMap(k => [[k * wf.g, span * wf.g, 1], [Math.PI + k * wf.g, span * wf.g, -1]]);
    /* The concentric winding: a phase belt of six slots holding 1 2 3 3 2 1 conductors, the A− belt the same reversed,
       half a turn on; its winding factor is the magnitude of the conductors’ phasor sum over their total. */
    const concA = n => { const c = [1, 2, 3, 3, 2, 1]; let re = 0, im = 0; c.forEach((v, k) => { for (const [off, sg] of [[0, 1], [Math.PI, -1]]) { re += sg * v * Math.cos(n * (off + k * wf.g)); im += sg * v * Math.sin(n * (off + k * wf.g)); } }); return Math.hypot(re, im) / 24; };
    /* The five-phase machine: 4 poles, 40 slots (20 per pole pair, 18° electrical apart), R 20 cm, gap 5 mm, length 50 cm,
       150 turns in series per phase, coil throw 9 slots. */
    const f5 = {R: 0.2, g: 5e-3, L: 0.5, N: 150, p: 2, I: 50, throw: 9}, f5g = 4 * Math.PI / 40, f5a = Math.PI - f5g;
    const f5k = n => Math.sin(n * f5a / 2) * Math.sin(n * f5g) / (2 * Math.sin(n * f5g / 2));
    const f5B = n => MU0 / f5.g * 2.5 * (4 / Math.PI) * f5.N * f5.I / (2 * f5.p) * f5k(n) / n, f5V = W60 * f5.N * f5k(1) * 2 * f5.R * f5.L * 1.25 / f5.p;
    /* Per pole pair, phase k (0–4) has coils with top sides in slots 4k and 4k + 1 (A+ belt) and in 4k + 10 and 4k + 11
       (reversed), each returning in the bottom layer 9 slots on, with 75/4 turns. Slot s is centred at 18°·s + 9°. */
    const f5coils = k => [4 * k, 4 * k + 1, 4 * k + 10, 4 * k + 11].map((s, i) => ({s, sign: i < 2 ? 1 : -1, turns: f5.N / f5.p / 4}));
    const f5slot = s => f5g * (((s % 20) + 20) % 20) + f5g / 2;
    /* The air-gap flux density at time t (ωt in radians) from the slot currents: the MMF is the running sum of slot
       ampere-turns, less its mean, and B = µ0·MMF/g. Peak phase current I0. */
    const f5field = (wt, I0) => { const cur = Array(20).fill(0);
        for (let k = 0; k < 5; k++) { const i = I0 * Math.cos(wt - 2 * Math.PI * k / 5); for (const c of f5coils(k)) { cur[c.s % 20] += c.sign * c.turns * i; cur[(c.s + f5.throw) % 20] -= c.sign * c.turns * i; } }
        const F = th => { let s = 0; for (let j = 0; j < 20; j++) if (f5slot(j) < th) s += cur[j]; return s; }, n = 2000; let mean = 0; for (let k = 0; k < n; k++) mean += F(2 * Math.PI * (k + 0.5) / n) / n;
        return th => MU0 * (F(th) - mean) / f5.g; };
    /* Complex harmonic n of a field sampled over one pole pair. */
    const cfour = (f, n, N = 7200) => { let re = 0, im = 0; for (let k = 0; k < N; k++) { const th = 2 * Math.PI * (k + 0.5) / N, v = f(th); re += v * Math.cos(n * th); im -= v * Math.sin(n * th); } return cx(2 * re / N, 2 * im / N); };
    /* Phase k’s flux-linkage phasor in a field B1·cos(θ − ωt): each coil links R·L/p times the field integrated over its span
       in electrical angle, and there are p pole pairs. */
    const f5link = (k, B1) => { let re = 0, im = 0; for (const c of f5coils(k)) { const a = f5slot(c.s), b = a + f5.throw * f5g;
        re += c.sign * c.turns * simpson(th => B1 * Math.cos(th), a, b, 200); im -= c.sign * c.turns * simpson(th => B1 * Math.sin(th), a, b, 200); }
        return cx(re * f5.R * f5.L, im * f5.R * f5.L); };
    chapter('mit6685', {slug: 'ps5', title: 'Problem set 5', word: 'problem', url: url('ps05'), topic: 'motors', level: 2, from: FROM, minutes: '20–30 min',
        prereq: T`A winding’s factor for space harmonic $n$ is $k_{wn} = k_{pn}k_{bn}$: the pitch factor $\sin(n\alpha/2)$ for coils spanning electrical angle $\alpha$, times the breadth factor $\dfrac{\sin(nm\gamma/2)}{m\sin(n\gamma/2)}$ for $m$ coils in slots $\gamma$ apart. A balanced $q$-phase winding of $N_a$ turns makes an air-gap field $B_1 = \dfrac{\mu_0}{g}\cdot\dfrac{q}{2}\cdot\dfrac4\pi\cdot\dfrac{N_ak_{w1}I}{2p}$.`,
        idea: 'How the way coils are laid in slots shapes the field: pitch and breadth factors that let the fundamental through and choke the fifth and seventh harmonics, and a five-phase machine whose field, voltages and reactance follow from its winding.'}, [
        Q('2', {title: 'Winding factors of a 24-slot winding', minutes: '15–20 min', text: T`A two-pole, three-phase stator has 24 slots. Compare windings for it by their winding factors for the fundamental and the 5th and 7th space harmonics.
            For ordinary two-layer windings find (a) the breadth factor for the fundamental, then, with a 5/6 pitch, the winding factor for (b) the fundamental, (c) the 5th harmonic and (d) the 7th harmonic (as magnitudes), and (e) the winding factor for the fundamental with a 2/3 pitch.
            A concentric winding instead spreads each phase belt over six slots, with turns in the ratio 1 2 3 3 2 1. Find its winding factor for (f) the fundamental and (g) the 5th harmonic.`,
            parts: [bnum('(a) Breadth factor $k_{b1}$', wfKb(1)), bnum('(b) $k_{w1}$, 5/6 pitch', wfKb(1) * wfKp(1, 5 * Math.PI / 6)), bnum('(c) $|k_{w5}|$, 5/6 pitch', Math.abs(wfKb(5) * wfKp(5, 5 * Math.PI / 6))), bnum('(d) $|k_{w7}|$, 5/6 pitch', Math.abs(wfKb(7) * wfKp(7, 5 * Math.PI / 6))),
                bnum('(e) $k_{w1}$, 2/3 pitch', wfKb(1) * wfKp(1, 2 * Math.PI / 3)), bnum('(f) Concentric $k_{w1}$', wfConc(1)), bnum('(g) Concentric $|k_{w5}|$', Math.abs(wfConc(5)))],
            printed: [0.9577, 0.925, 0.0531, 0.0408, 0.8294, 0.9359, 0.1039],
            hints: [T`24 slots over 2 poles is 12 slots a pole, so the slots are $\gamma = 15°$ apart (electrical), and each phase belt holds $m = 24/6 = 4$ slots. A 5/6 pitch spans 10 slots, $\alpha = 150°$.`,
                T`For the concentric winding, pair up conductors in the belt and in the reversed belt half a turn away: you get coils spanning 7, 9 and 11 slots with turns 1, 2 and 3. Average their pitch factors, weighted by turns.`],
            steps: [T`(a) $k_{b1} = \dfrac{\sin(4 \times 7.5°)}{4\sin7.5°} = \dfrac{0.5}{4 \times 0.1305} = ${g(wfKb(1))}$.`,
                T`(b–d) $k_{p1} = \sin75° = 0.9659$, so $k_{w1} = ${g(wfKb(1) * wfKp(1, 5 * Math.PI / 6))}$. Fifth: $k_{b5} = \dfrac{\sin150°}{4\sin37.5°} = ${g(wfKb(5))}$ and $k_{p5} = \sin375° = 0.2588$, so $k_{w5} = ${g(wfKb(5) * wfKp(5, 5 * Math.PI / 6))}$. Seventh: $k_{b7} = ${g(wfKb(7))}$, $k_{p7} = \sin525° = 0.2588$, $k_{w7} = ${g(wfKb(7) * wfKp(7, 5 * Math.PI / 6))}$.`,
                T`(e) $k_{p1} = \sin60° = 0.866$, so $k_{w1} = ${g(wfKb(1) * wfKp(1, 2 * Math.PI / 3))}$. A 2/3 pitch removes the third harmonic, which a three-phase winding cancels anyway, and costs 10% of the fundamental.`,
                T`(f, g) $k_w = \dfrac{\sin(n \cdot 52.5°) + 2\sin(n \cdot 67.5°) + 3\sin(n \cdot 82.5°)}{6}$: ${g(wfConc(1))} for the fundamental and ${g(Math.abs(wfConc(5)))} for the fifth. The 5/6-pitch lap winding suppresses the fifth better.`],
            changes: 'The winding diagrams and the full-pitch winding are left out, and so are the 23rd and 25th harmonics (the slot harmonics, whose winding factors equal the fundamental’s). Harmonic factors are asked as magnitudes.',
            verify: () => { const c56 = lapA(10), c23 = lapA(8); return [coilSum(1, lapA(12)), coilSum(1, c56), coilSum(5, c56), coilSum(7, c56), coilSum(1, c23), concA(1), concA(5)]; }}),
        Q('3a', {title: 'The air-gap field of a five-phase winding', level: 3, minutes: '20–30 min', text: T`A five-phase, four-pole machine has 40 stator slots, a rotor radius of 20 cm, a magnetic gap of 5 mm, an active length of 50 cm and 150 turns in series per phase. Its winding is an ordinary two-layer lap winding, short-pitched by one slot. Treat each slot’s conductors as concentrated at the slot.
            (a) What is the coil throw, in slots?
            The winding carries balanced five-phase currents of 50 A peak. Find (b) the amplitude of the fundamental air-gap flux density wave, (c) the order of the lowest space harmonic that travels the opposite way from the fundamental, and (d) that harmonic’s amplitude.`,
            parts: [bnum('(a) Coil throw', 9, 'slots'), bnum('(b) Fundamental $B_1$', f5B(1), 'T'), bnum('(c) Order', 9), bnum('(d) Its amplitude', Math.abs(f5B(9)) * 1e3, 'mT')],
            printed: [9, 1.463, 9, null],
            hints: [T`40 slots over 4 poles is 10 slots a pole, so the slots are $\gamma = 18°$ electrical apart, each phase belt has 2 slots, and a coil one slot short of full pitch spans $\alpha = 162°$.`,
                T`For harmonic $n$ the field is $\dfrac{\mu_0}{g}\cdot\dfrac52\cdot\dfrac{4}{\pi}\cdot\dfrac{N_ak_{wn}I}{2pn}$. With five phases only orders $10k \pm 1$ survive; $10k + 1$ travel with the fundamental and $10k - 1$ against it.`],
            steps: [T`(a) A full-pitch coil spans the 10 slots of a pole; one slot short is a throw of 9.`,
                T`(b) $k_p = \sin81° = ${g(Math.sin(f5a / 2))}$ and $k_b = \dfrac{\sin18°}{2\sin9°} = ${g(Math.sin(f5g) / (2 * Math.sin(f5g / 2)))}$, so $k_{w1} = ${g(f5k(1))}$ and $B_1 = \dfrac{4\pi\times10^{-7}}{0.005} \times 2.5 \times \dfrac4\pi \times \dfrac{150 \times ${g(f5k(1))} \times 50}{4} = ${g(f5B(1))}\,\text{T}$.`,
                T`(c) The harmonics of a five-phase winding are $n = 1, 9, 11, 19, 21, \ldots$: 3, 5 and 7 cancel among the phases. The 9th (and 19th, 29th…) turns backward; the 11th (and 21st…) forward.`,
                T`(d) $k_{w9} = \sin(9 \times 81°)\dfrac{\sin(9 \times 18°)}{2\sin(9 \times 9°)} = ${g(f5k(9))}$, so $|B_9| = \dfrac{${g(f5B(1))}}{${g(f5k(1))}} \times \dfrac{${g(Math.abs(f5k(9)))}}{9} = ${g(Math.abs(f5B(9)) * 1e3)}\,\text{mT}$: a quarter of a percent of the fundamental.`],
            changes: 'The plots of the field are left out, and of the harmonics through order 41 only the lowest backward one is asked.',
            /* the field built from slot currents, analysed numerically; direction from how each harmonic’s phase moves in time */
            verify: () => { const B0 = f5field(0, f5.I), Bt = f5field(0.01, f5.I), dir = n => { const a = cfour(B0, n), b = cfour(Bt, n); return Math.sign(cphase(cd(b, a))); };
                const d1 = dir(1); let back = 0; for (let n = 2; n <= 41 && !back; n++) if (cabs(cfour(B0, n)) > 1e-4 && dir(n) === -d1) back = n;
                return [40 / (2 * f5.p) - 1, cabs(cfour(B0, 1)), back, cabs(cfour(B0, back)) * 1e3]; }}),
        Q('3b', {title: 'Voltages and reactance of a five-phase machine', level: 3, minutes: '15–20 min', text: T`The same five-phase, four-pole machine (40 slots, two-layer lap winding with a coil throw of 9 slots, 150 turns in series per phase, rotor radius 20 cm, active length 50 cm, gap 5 mm) runs at 60 Hz, and its field winding makes a fundamental air-gap flux density of 1.25 T.
            Find (a) the RMS phase voltage, and the RMS voltage between (b) adjacent phases and (c) non-adjacent phases.
            (d) Ignoring leakage, find the per-unit synchronous reactance if rated current is 100 A peak. (With balanced 50 A peak currents the winding makes a fundamental air-gap field of ${g(f5B(1))} T.)`,
            parts: [bnum('(a) Phase voltage', f5V / Math.SQRT2, 'V'), bnum('(b) Adjacent phases', f5V / Math.SQRT2 * 2 * Math.sin(Math.PI / 5), 'V'), bnum('(c) Non-adjacent phases', f5V / Math.SQRT2 * 2 * Math.sin(2 * Math.PI / 5), 'V'), bnum('(d) $x_d$', 2 * f5B(1) / 1.25, 'per unit')],
            hints: [T`The flux per pole is $\Phi = \dfrac{2RLB_1}{p}$, and the phase voltage is $V = \omega N_ak_{w1}\Phi$ (peak).`, T`The five phases are 72° apart, so phases one step apart differ by $2V\sin36°$ and two steps apart by $2V\sin72°$. Per-unit reactance compares the field the rated current makes with the 1.25 T that makes rated voltage.`],
            steps: [T`(a) $\Phi = \dfrac{2 \times 0.2 \times 0.5 \times 1.25}{2} = 0.125\,\text{Wb}$, so $V = 377 \times 150 \times ${g(f5k(1))} \times 0.125 = ${g(f5V)}\,\text{V}$ peak, or ${g(f5V / Math.SQRT2)} V RMS.`,
                T`(b, c) $2 \times ${g(f5V / Math.SQRT2)} \times \sin36° = ${g(f5V / Math.SQRT2 * 2 * Math.sin(Math.PI / 5))}\,\text{V}$ and $2 \times ${g(f5V / Math.SQRT2)} \times \sin72° = ${g(f5V / Math.SQRT2 * 2 * Math.sin(2 * Math.PI / 5))}\,\text{V}$.`,
                T`(d) At 100 A the armature makes $2 \times ${g(f5B(1))} = ${g(2 * f5B(1))}\,\text{T}$, so the voltage across the synchronous reactance at rated current is ${g(2 * f5B(1))}/1.25 of rated voltage: $x_d = ${g(2 * f5B(1) / 1.25)}$ per unit.`],
            changes: 'The posted solution works its voltages with a flux of 0.1219 Wb (a radius of 19.5 cm) and finds 4755 V, 5592 V and 9045 V; with the stated 20 cm they are 4876 V, 5732 V and 9275 V. The field at 50 A is given here, from the previous problem.',
            /* voltages from each coil’s linked flux, integrated over its span; the reactance from the armature field’s fundamental,
               found numerically from the slot currents at 100 A */
            verify: () => { const L = [0, 1, 2].map(k => f5link(k, 1.25)), v = z => W60 * cabs(z) / Math.SQRT2, Barm = cabs(cfour(f5field(0, 100), 1));
                return [v(L[0]), v(cs(L[0], L[1])), v(cs(L[0], L[2])), cabs(f5link(0, Barm)) / cabs(L[0])]; }}),
    ]);

    /* ---------------- Problem set 6: the winding of a 7.5 kW induction motor ---------------- */
    /* Rotor diameter 144.8 mm, length 152.4 mm, gap 0.47 mm, 48 slots, 4 poles; each phase has two groups of six concentric
       coils with 6, 12, 18, 18, 12 and 6 turns spanning 17, 15, 13, 11, 9 and 7 slots. */
    const cp = {R: 0.1448 / 2, L: 0.1524, g: 0.47e-3, p: 2, turns: [6, 12, 18, 18, 12, 6], spans: [17, 15, 13, 11, 9, 7], Vll: 480}, cpG = 2 * Math.PI / 24;
    const cpNa = 2 * cp.turns.reduce((s, v) => s + v, 0), cpKw = n => cp.turns.reduce((s, v, i) => s + v * Math.sin(n * cp.spans[i] * cpG / 2), 0) / (cpNa / 2);
    const cpLm = 1.5 * (4 / Math.PI) * MU0 * cp.R * cp.L / (cp.p ** 2 * cp.g) * cpNa ** 2 * cpKw(1) ** 2, cpB1 = cp.p / W60 * Math.SQRT2 * cp.Vll / Math.sqrt(3) / (2 * cp.R * cp.L * cpNa * cpKw(1));
    /* Phase A’s winding function around the 48 slots (mechanical angle): each group’s coils are centred between slots 8 and 9
       (and 24 slots on), coil i running from slot 5 − i… with its turns; the function is the running count of turns, less its mean. */
    const cpWind = (() => { const c = Array(48).fill(0); for (const base of [0, 24]) cp.turns.forEach((t, i) => { const a = base + i, b = a + cp.spans[i]; c[a % 48] += t; c[b % 48] -= t; });
        const at = th => { let s = 0; for (let k = 0; k < 48; k++) if ((k + 0.5) * 2 * Math.PI / 48 < th) s += c[k]; return s; }; let mean = 0; const n = 4800; for (let k = 0; k < n; k++) mean += at(2 * Math.PI * (k + 0.5) / n) / n;
        return th => at(th) - mean; })();
    chapter('mit6685', {slug: 'ps6', title: 'Problem set 6', word: 'problem', url: url('ps06'), topic: 'motors', level: 3, from: FROM, minutes: '20–30 min',
        prereq: T`A phase of $N_a$ series turns with winding factor $k_{w1}$ in a machine with $p$ pole pairs, rotor radius $R$, length $\ell$ and gap $g$ has a three-phase magnetizing inductance $L_m = \dfrac32\cdot\dfrac4\pi\cdot\dfrac{\mu_0R\ell}{p^2g}N_a^2k_{w1}^2$, and its voltage is $V = \omega N_ak_{w1}\Phi$ with flux per pole $\Phi = 2R\ell B_1/p$.`,
        idea: 'A real small induction motor’s concentric, consequent-pole winding: how many turns it has, how well it rejects the belt harmonics, its magnetizing reactance, and how hard its iron works at no load.'}, [
        Q('1', {title: 'The winding of a 7.5 kW induction motor', text: T`A 7.5 kW, four-pole induction motor has a rotor 144.8 mm in diameter and 152.4 mm long, an air gap of 0.47 mm and 48 stator slots. Its winding is consequent-pole: each phase is wound round only two of the four poles, as two groups of six concentric coils on the same axis. In each group the coils have 6, 12, 18, 18, 12 and 6 turns and span 17, 15, 13, 11, 9 and 7 slots. All coils of a phase are in series.
            Find (a) the number of turns in series per phase, and the winding factors for (b) the fundamental, (c) the 5th and (d) the 7th space harmonics.
            (e) Find the magnetizing reactance at 60 Hz. (f) The motor is wye-connected and run at no load from 480 V (RMS, line to line); taking the air-gap voltage as the terminal voltage, find the peak air-gap flux density.`,
            parts: [bnum('(a) Turns per phase', cpNa), bnum('(b) $k_{w1}$', cpKw(1)), bnum('(c) $k_{w5}$', cpKw(5)), bnum('(d) $k_{w7}$', cpKw(7)), bnum('(e) Magnetizing reactance', W60 * cpLm, 'Ω'), bnum('(f) Peak flux density', cpB1, 'T')],
            printed: [144, 0.9359, 0.1039, 0.0253, 96.46, 0.6992],
            hints: [T`48 slots over 4 poles is 12 slots a pole, so the slots are $\gamma = 15°$ electrical apart. A coil spanning $s$ slots has pitch factor $\sin(ns\gamma/2)$; the winding factor is the turns-weighted average of its coils’ pitch factors.`,
                T`$X_m = \omega L_m$ with $p = 2$. For the flux density, $V_{ph} = 480/\sqrt3$ RMS, so $\sqrt2V_{ph} = \omega N_ak_{w1}\cdot\dfrac{2R\ell B_1}{p}$.`],
            steps: [T`(a) Each group has $6 + 12 + 18 + 18 + 12 + 6 = 72$ turns, so $N_a = 144$.`,
                T`(b–d) The spans are 255°, 225°, 195°, 165°, 135° and 105° electrical. $k_{w1} = \dfrac{2(6\sin127.5° + 12\sin112.5° + 18\sin97.5°)}{144} = ${g(cpKw(1))}$; the same with $5\times$ and $7\times$ the angles gives $k_{w5} = ${g(cpKw(5))}$ and $k_{w7} = ${g(cpKw(7))}$.`,
                T`(e) $L_m = \dfrac32\cdot\dfrac4\pi\cdot\dfrac{4\pi\times10^{-7} \times 0.0724 \times 0.1524}{4 \times 0.00047} \times 144^2 \times ${g(cpKw(1))}^2 = ${g(cpLm)}\,\text{H}$, so $X_m = ${g(W60 * cpLm)}\,\Omega$.`,
                T`(f) $B_1 = \dfrac{p\sqrt2V_{ph}}{\omega \times 2R\ell N_ak_{w1}} = \dfrac{2 \times ${g(Math.SQRT2 * cp.Vll / Math.sqrt(3))}}{377 \times 2 \times 0.0724 \times 0.1524 \times 144 \times ${g(cpKw(1))}} = ${g(cpB1)}\,\text{T}$: a moderate field, typical of a small motor.`],
            changes: 'Parts 2, 4 and 5 of the problem; the winding plans and the lap-winding comparison are left out, and so are the 23rd and 25th harmonics. Dimensions in millimetres (the course gives 5.7 in, 6 in and 0.0185 in) and the rating in kilowatts (10 hp); the problem also mentions coils of 8 and 9 turns, left over from another version.',
            /* the winding factors from the Fourier series of the winding function; the reactance from its fundamental, and the
               flux density from the flux that function links per tesla */
            verify: () => { const N1 = n => fourier(cpWind, 2 * n, 9600), kw = n => N1(n) * 2 * cp.p * n * Math.PI / (4 * cpNa), A = N1(1);
                const Lself = MU0 * cp.R * cp.L / cp.g * Math.PI * A * A, link = B => Math.hypot(simpson(th => cpWind(th) * B * Math.cos(2 * th), 0, 2 * Math.PI, 9600), simpson(th => cpWind(th) * B * Math.sin(2 * th), 0, 2 * Math.PI, 9600)) * cp.R * cp.L;
                return [cpNa, kw(1), kw(5), kw(7), W60 * 1.5 * Lself, Math.SQRT2 * cp.Vll / Math.sqrt(3) / (W60 * link(1))]; }}),
    ]);

    /* ---------------- Problem set 7: a 350 kW induction motor, on the line and on a drive ---------------- */
    const im = {V: 600 / Math.sqrt(3), p: 4, R1: 0.017, X1: 0.038, R2: 0.010, X2: 0.114, Xm: 3.5};
    const imV = f => f <= 60 ? im.V * f / 60 : im.V;
    /* Torque from the full equivalent circuit at slip s and frequency f (reactances scale with f). */
    const imT = (s, f) => { const k = f / 60, Zr = cx(im.R2 / s, im.X2 * k), Zm = cx(0, im.Xm * k), I1 = cd(cx(imV(f)), ca(cx(im.R1, im.X1 * k), par(Zm, Zr))), I2 = cd(cm(I1, Zm), ca(Zm, Zr));
        return 3 * cabs(I2) ** 2 * im.R2 / s * im.p / (2 * Math.PI * f); };
    const imMax = f => { const s = argmax(x => imT(x, f), 1e-4, 1); return {s, T: imT(s, f), rpm: (1 - s) * 60 * f / im.p}; };
    const imRated = (() => { const Pm = s => imT(s, 60) * (1 - s) * 2 * Math.PI * 60 / im.p, s = bis(x => Pm(x) - 350e3, 1e-5, 0.05); return {s, rpm: (1 - s) * 900, T: imT(s, 60)}; })();
    const im60 = imMax(60), im20 = imMax(20), im120 = imMax(120);
    /* The Thevenin equivalent seen by the rotor branch at frequency f, for the checks: Tmax at s = R2/|Zth + jX2|. */
    const imTh = f => { const k = f / 60, Zm = cx(0, im.Xm * k), Z1 = cx(im.R1, im.X1 * k), Vth = cabs(cd(cm(cx(imV(f)), Zm), ca(Z1, Zm))), Zth = par(Z1, Zm), ws = 2 * Math.PI * f / im.p;
        const T = s => 3 * Vth ** 2 * im.R2 / s / ((Zth.re + im.R2 / s) ** 2 + (Zth.im + im.X2 * k) ** 2) / ws, smax = im.R2 / Math.hypot(Zth.re, Zth.im + im.X2 * k);
        return {T, smax, Tmax: 3 * Vth ** 2 / (2 * ws * (Zth.re + Math.hypot(Zth.re, Zth.im + im.X2 * k))), ws}; };
    chapter('mit6685', {slug: 'ps7', title: 'Problem set 7', word: 'problem', url: url('ps07'), topic: 'motors', level: 2, from: FROM, minutes: '20–30 min',
        prereq: T`The induction motor’s per-phase circuit: $R_1 + jX_1$ in series, $jX_m$ across, then $jX_2 + R_2/s$. Air-gap power $P_{ag} = 3|I_2|^2R_2/s$, torque $T = P_{ag}/\Omega_s$ with $\Omega_s = \omega/p$, and mechanical power $(1 - s)P_{ag}$.`,
        idea: 'A large induction motor’s torque–speed curve on the line, then on a variable-frequency drive: constant volts per hertz keeps the torque up at low speed, and above base speed, at fixed voltage, the torque it can give falls away.'}, [
        Q('1', {title: 'Torque–speed curve of a 350 kW induction motor', text: T`A 350 kW, 600 V (line to line, RMS), 60 Hz induction motor has 4 pole pairs and per-phase values $X_1 = 38\,\text{m}\Omega$, $R_1 = 17\,\text{m}\Omega$, $X_2 = 114\,\text{m}\Omega$, $R_2 = 10\,\text{m}\Omega$ and $X_m = 3.5\,\Omega$. Ignore core, friction, windage and stray losses.
            At rated voltage and frequency find (a) the breakdown (greatest) torque and (b) the speed at which it occurs, and (c) the starting torque.
            (d) At what speed does the motor give 350 kW of mechanical power, and (e) with what torque?`,
            parts: [bnum('(a) Breakdown torque', im60.T, 'N·m'), bnum('(b) Speed at breakdown', im60.rpm, 'RPM'), bnum('(c) Starting torque', imT(1, 60), 'N·m'), bnum('(d) Speed at 350 kW', imRated.rpm, 'RPM'), bnum('(e) Torque at 350 kW', imRated.T, 'N·m')],
            printed: [11000, null, null, null, null],
            hints: [T`Synchronous speed is $3600/4 = 900\,\text{RPM}$ and $\Omega_s = 377/4 = 94.25\,\text{rad/s}$. Work out $I_2$ at a given slip and sweep the slip, or replace everything left of the rotor by its Thevenin equivalent.`,
                T`With the Thevenin source $V_{th}$ and impedance $R_{th} + jX_{th}$, breakdown is at $s = R_2/\sqrt{R_{th}^2 + (X_{th} + X_2)^2}$, where $T_{max} = \dfrac{3V_{th}^2}{2\Omega_s\left(R_{th} + \sqrt{R_{th}^2 + (X_{th} + X_2)^2}\right)}$.`],
            steps: [T`$V_{th} = 346.4 \times \dfrac{j3.5}{0.017 + j3.538} = ${g(cabs(cd(cm(cx(im.V), cx(0, 3.5)), cx(0.017, 3.538))))}\,\text{V}$ and $Z_{th} = (0.017 + j0.038) \parallel j3.5 = ${g(par(cx(0.017, 0.038), cx(0, 3.5)).re)} + j${g(par(cx(0.017, 0.038), cx(0, 3.5)).im)}\,\Omega$.`,
                T`(a, b) Breakdown at $s = 0.01/\sqrt{${g(par(cx(0.017, 0.038), cx(0, 3.5)).re)}^2 + ${g(par(cx(0.017, 0.038), cx(0, 3.5)).im + 0.114)}^2} = ${g(im60.s)}$: ${g(im60.rpm)} RPM, with $T_{max} = ${g(im60.T)}\,\text{N}\cdot\text{m}$.`,
                T`(c) At $s = 1$: $T = \dfrac{3V_{th}^2R_2}{\Omega_s\left[(R_{th} + R_2)^2 + (X_{th} + X_2)^2\right]} = ${g(imT(1, 60))}\,\text{N}\cdot\text{m}$: a seventh of the breakdown torque, since the rotor resistance is small.`,
                T`(d, e) Searching the slip for $(1 - s)P_{ag} = 350\,\text{kW}$: $s = ${g(imRated.s)}$, ${g(imRated.rpm)} RPM, and $T = 350\,\text{kW}/${g((1 - imRated.s) * 2 * Math.PI * 60 / 4)}\,\text{rad/s} = ${g(imRated.T)}\,\text{N}\cdot\text{m}$.`],
            changes: 'Values read from the torque–speed curve are asked instead of the plot, and the operating point at 350 kW is asked as well. The efficiency and power-factor plots of the problem are left out.',
            verify: () => { const t = imTh(60), Pm = s => t.T(s) * (1 - s) * t.ws, s350 = bis(s => Pm(s) - 350e3, 1e-5, 0.05);
                return [t.Tmax, (1 - t.smax) * 900, t.T(1), (1 - s350) * 900, t.T(s350)]; }}),
        Q('2', {title: 'The same motor on a variable-frequency drive', level: 3, text: T`The 350 kW motor (600 V, 60 Hz, 4 pole pairs; $X_1 = 38\,\text{m}\Omega$, $R_1 = 17\,\text{m}\Omega$, $X_2 = 114\,\text{m}\Omega$, $R_2 = 10\,\text{m}\Omega$, $X_m = 3.5\,\Omega$, reactances at 60 Hz) is run from a drive. Below 60 Hz the drive keeps volts per hertz constant; above 60 Hz it holds 600 V.
            At 20 Hz find (a) the breakdown torque, (b) the speed at which it occurs and (c) the starting torque. At 120 Hz find (d) the breakdown torque and (e) its speed.`,
            parts: [bnum('(a) Breakdown torque, 20 Hz', im20.T, 'N·m'), bnum('(b) Its speed', im20.rpm, 'RPM'), bnum('(c) Starting torque, 20 Hz', imT(1, 20), 'N·m'), bnum('(d) Breakdown torque, 120 Hz', im120.T, 'N·m'), bnum('(e) Its speed', im120.rpm, 'RPM')],
            printed: [8900, null, null, 2950, null],
            hints: [T`At 20 Hz the voltage is 200 V (115.5 V per phase), every reactance is a third of its 60 Hz value, and synchronous speed is 300 RPM. At 120 Hz the reactances double, the voltage stays 600 V, and synchronous speed is 1800 RPM.`,
                T`At low frequency the stator resistance is no longer small beside the shrunken reactances, so the breakdown torque falls below the 60 Hz value. Above 60 Hz, torque falls roughly as $1/f^2$.`],
            steps: [T`(a, b) At 20 Hz, $Z_{th} = (0.017 + j0.01267) \parallel j1.1667$ and $V_{th} = ${g(cabs(cd(cm(cx(imV(20)), cx(0, 3.5 / 3)), ca(cx(0.017, 0.038 / 3), cx(0, 3.5 / 3)))))}\,\text{V}$: breakdown at $s = ${g(im20.s)}$, ${g(im20.rpm)} RPM, with ${g(im20.T)} N·m, 80% of the 60 Hz value.`.replace('N·m', '$\\text{N}\\cdot\\text{m}$'),
                T`(c) At standstill on 20 Hz the rotor sees a third of the reactance it does at 60 Hz, and the starting torque rises to ${g(imT(1, 20))} N·m: more than twice the 60 Hz value. That is why drives start motors at low frequency.`.replace('N·m', '$\\text{N}\\cdot\\text{m}$'),
                T`(d, e) At 120 Hz, with reactances doubled and 600 V: breakdown at $s = ${g(im120.s)}$, ${g(im120.rpm)} RPM, with ${g(im120.T)} N·m, about a quarter of the 60 Hz value: at fixed voltage the breakdown torque falls nearly as $1/f^2$.`.replace('N·m', '$\\text{N}\\cdot\\text{m}$')],
            changes: 'Values from the curves at 20 Hz and 120 Hz are asked instead of the plots at six frequencies; the efficiency and power-factor plots at 175 kW are left out.',
            verify: () => { const a = imTh(20), b = imTh(120); return [a.Tmax, (1 - a.smax) * 300, a.T(1), b.Tmax, (1 - b.smax) * 1800]; }}),
    ]);

    /* ---------------- Problem set 8: a tram’s series DC motor, a self-excited dynamo ---------------- */
    /* The tram: 400 kW at 1500 RPM (25 m/s), 600 V, 800 A; 40 t; 75 kW of drag at 25 m/s, drag force growing as speed squared. */
    const lrv = {m: 4e4, V: 600, R: 100 / 800, G: 500 / (25 * 800), K: 3000 / 625, L: 10, g: 9.81};
    const lrvTop = bis(u => Math.sqrt(lrv.K / lrv.G) * u * (lrv.R + lrv.G * u) - lrv.V, 1, 200), lrvI25 = Math.sqrt(3000 / lrv.G), lrvRadd = (lrv.V - lrv.G * 25 * lrvI25) / lrvI25 - lrv.R;
    const lrvTh = Math.asin(lrv.G * 2000 ** 2 / (lrv.m * lrv.g)), lrvU2 = (lrv.V - lrv.R * 2000) / (lrv.G * 2000), lrvI4 = Math.sqrt(lrv.m * lrv.g * Math.sin(4 / DEG) / lrv.G);
    const lrvU4 = bis(u => { const I = lrv.V / (lrv.R + lrv.G * u); return lrv.G * I * I - lrv.m * lrv.g * Math.sin(4 / DEG) - lrv.K * u * u; }, 0.1, 60);
    /* The dynamo: E = (n/500)(5 If + 250(1 − e^(−If))), field 249 Ω across the terminals, armature 1 Ω, 1000 field turns. */
    const dyn = {Rf: 249, Ra: 1, Lf: 10, Nf: 1000}, dynE = (If, n) => n / 500 * (5 * If + 250 * (1 - Math.exp(-If)));
    const dynIf = bis(If => dynE(If, 750) - (dyn.Rf + dyn.Ra) * If, 0.01, 5), dynSlope = 750 / 500 * (5 + 250 * Math.exp(-dynIf));
    chapter('mit6685', {slug: 'ps8', title: 'Problem set 8', word: 'problem', url: url('ps08'), topic: 'motors', level: 2, from: FROM, minutes: '20–30 min',
        prereq: T`A DC machine’s back voltage is proportional to speed and flux; in a series machine the flux follows the armature current, so $E = GuI$ and the force is $GI^2$. A self-excited generator settles where its open-circuit curve meets the field circuit’s resistance line.`,
        idea: 'DC machines at work: the series motor of a light-rail car, which runs away on an open line and is tamed by resistance, climbs a grade on a current limit; and a dynamo that builds up its own field, and a few series turns that hold its voltage up under load.'}, [
        Q('2a', {title: 'A series DC motor driving a tram', text: T`A light-rail car is driven by a series-connected DC motor. On test the motor gave 400 kW at 1500 RPM from 600 V, drawing 800 A. The car is geared to travel at 25 m/s when the motor turns at 1500 RPM. On level track it needs 75 kW to overcome drag at 25 m/s, and the drag force grows as the square of speed.
            Writing the back voltage as $E = GuI$, with $u$ the car’s speed, find (a) the motor’s resistance and (b) $G$. (c) What current does the motor draw at 25 m/s on level track? (d) How fast would the car go if connected straight to the 600 V line?`,
            parts: [bnum('(a) Resistance', lrv.R, 'Ω'), bnum('(b) $G$', lrv.G, 'V·s/(m·A)'), bnum('(c) Current at 25 m/s', lrvI25, 'A'), bnum('(d) Top speed at 600 V', lrvTop, 'm/s')],
            printed: [0.125, 0.025, 346.4, 39.19],
            hints: [T`On test the back voltage is $400\,\text{kW}/800\,\text{A}$; the rest of the 600 V is dropped in the resistance. The force on the car is $EI/u = GI^2$.`, T`Drag is 3000 N at 25 m/s, so $F_d = 4.8u^2$. At top speed $GI^2 = 4.8u^2$ and $600 = I(R + Gu)$.`],
            steps: [T`(a) $E = 400{,}000/800 = 500\,\text{V}$, so $R = (600 - 500)/800 = 0.125\,\Omega$.`,
                T`(b) $G = \dfrac{E}{uI} = \dfrac{500}{25 \times 800} = 0.025\,\text{V}\cdot\text{s/(m}\cdot\text{A)}$.`,
                T`(c) Drag at 25 m/s is $75{,}000/25 = 3000\,\text{N} = GI^2$, so $I = \sqrt{3000/0.025} = ${g(lrvI25)}\,\text{A}$.`,
                T`(d) $I = u\sqrt{4.8/0.025} = 13.86u$, so $600 = 13.86u(0.125 + 0.025u)$, a quadratic in $u$: $u = ${g(lrvTop)}\,\text{m/s}$, about 141 km/h: a series motor on an open line runs away.`],
            changes: 'The problem says the drag force is proportional to speed; the posted solution’s script takes it proportional to the square of speed, as here, and prints 39.19 m/s (its text says 30.2 m/s). The resistance and G are asked as parts of their own.',
            /* the top speed by running the car up from rest on the 600 V line until it settles */
            verify: () => { const f = (t, y) => { const [u, I] = y; return [(lrv.G * I * I - lrv.K * u * u) / lrv.m, (lrv.V - lrv.R * I - lrv.G * u * I) / lrv.L]; }; let y = [0, 0]; const dt = 0.05; for (let k = 0; k < 60000; k++) y = rk4(f, k * dt, y, dt);
                const E = 400e3 / 800, R = (600 - E) / 800, G = E / (25 * 800); return [R, G, Math.sqrt(3000 / G), y[0]]; }}),
        Q('2b', {title: 'Holding back and climbing with a series DC motor', level: 3, text: T`The light-rail car again: 40,000 kg, a series DC motor with resistance 0.125 Ω and back voltage $E = GuI$ with $G = 0.025\,\text{V}\cdot\text{s/(m}\cdot\text{A)}$ ($u$ the car’s speed), 3000 N of drag at 25 m/s growing as the square of speed. The line is 600 V; take $g = 9.81\,\text{m/s}^2$.
            (a) What resistance must be added in series to limit the car to 25 m/s on level track, and (b) how much power does it waste then?
            Ignoring drag: (c) if the motor current is limited to 2000 A, how steep a grade can the car climb, and (d) how fast can it climb it at 600 V? (e) What current holds the car at a steady speed on a 4° grade?
            (f) Now with drag: the car starts up the 4° grade on the full 600 V. At what speed does it settle?`,
            parts: [bnum('(a) Added resistance', lrvRadd, 'Ω'), bnum('(b) Power wasted', lrvRadd * lrvI25 ** 2 / 1e3, 'kW'), ang('(c) Steepest grade', lrvTh * DEG), bnum('(d) Speed up it', lrvU2, 'm/s'), bnum('(e) Current on 4°', lrvI4, 'A'), bnum('(f) Settling speed on 4°', lrvU4, 'm/s')],
            printed: [null, null, null, 7, 1046, null],
            hints: [T`At 25 m/s the motor still needs the 346 A that balances drag, and its back voltage is $GuI$; the rest of the 600 V must drop across the resistances.`,
                T`At 2000 A the force is $G \times 2000^2$; it holds $mg\sin\theta$. On any grade the speed follows from $600 = I(R + Gu)$.`, T`For (f), the settled state has $GI^2 = mg\sin4° + 4.8u^2$ with $I = 600/(R + Gu)$: solve numerically.`],
            steps: [T`(a) $E = 0.025 \times 25 \times ${g(lrvI25)} = ${g(lrv.G * 25 * lrvI25)}\,\text{V}$, so the total resistance is $\dfrac{600 - ${g(lrv.G * 25 * lrvI25)}}{${g(lrvI25)}} = ${g(lrvRadd + lrv.R)}\,\Omega$, of which ${g(lrvRadd)} Ω is added.`,
                T`(b) $${g(lrvRadd)} \times ${g(lrvI25)}^2 = ${g(lrvRadd * lrvI25 ** 2 / 1e3)}\,\text{kW}$, more than the drag takes: resistance control is wasteful.`,
                T`(c) $F = 0.025 \times 2000^2 = 100\,\text{kN}$ and $\sin\theta = \dfrac{10^5}{40{,}000 \times 9.81} = ${g(Math.sin(lrvTh))}$, so $\theta = ${g(lrvTh * DEG)}°$.`,
                T`(d) $u = \dfrac{600 - 0.125 \times 2000}{0.025 \times 2000} = \dfrac{350}{50} = 7\,\text{m/s}$.`,
                T`(e) $GI^2 = mg\sin4°$: $I = \sqrt{\dfrac{40{,}000 \times 9.81 \times ${g(Math.sin(4 / DEG))}}{0.025}} = ${g(lrvI4)}\,\text{A}$.`,
                T`(f) Searching $u$ for force balance with $I = 600/(0.125 + 0.025u)$: $u = ${g(lrvU4)}\,\text{m/s}$, where the motor draws ${g(lrv.V / (lrv.R + lrv.G * lrvU4))} A.`],
            changes: 'Parts 3 and 4 of the problem, with the steady current on the 4° grade and the speed the stiff-supply simulation of part 5 settles to asked instead of the simulations. The posted solution writes 600 − 0.125 × 200 for 600 − 0.125 × 2000.',
            /* the settling speed by simulating the start up the grade (10 H of motor inductance); the rest by bisection */
            verify: () => { const th = 4 / DEG, f = (t, y) => { const [u, I] = y; return [(lrv.G * I * I - lrv.K * u * u - lrv.m * lrv.g * Math.sin(th)) / lrv.m, (lrv.V - lrv.R * I - lrv.G * u * I) / lrv.L]; };
                let y = [0, 0]; const dt = 0.05; for (let k = 0; k < 80000; k++) { y = rk4(f, k * dt, y, dt); if (y[0] < 0) y[0] = 0; }
                const Rt = bis(r => 600 - r * lrvI25 - lrv.G * 25 * lrvI25, 0, 5), grade = bis(t => lrv.m * lrv.g * Math.sin(t) - lrv.G * 4e6, 0, 1.5);
                return [Rt - lrv.R, (Rt - lrv.R) * lrvI25 ** 2 / 1e3, grade * DEG, bis(u => 2000 * (lrv.R + lrv.G * u) - 600, 0, 100), bis(I => lrv.G * I * I - lrv.m * lrv.g * Math.sin(th), 0, 1e4), y[0]]; }}),
        Q('4', {title: 'A dynamo that builds up its own field', level: 3, figs: ['ps8-4'], text: T`A DC generator has field resistance 249 Ω, armature resistance 1 Ω, field inductance 10 H and 1000 field turns. At 500 RPM its open-circuit voltage is close to $E = 5I_f + 250\left(1 - e^{-I_f/I_{f0}}\right)$ with $I_{f0} = 1\,\text{A}$ (the curve shown), and it is proportional to speed. It is set up as a dynamo: the field winding is connected straight across the armature terminals.
            (a) Above what speed will it build up its own voltage?
            At 750 RPM with no load, find (b) the field current and (c) the terminal voltage.
            (d) A series field winding is added, carrying the load current, to make the machine flat-compounded at 750 RPM: its internal voltage should rise with load just enough to make up the armature’s resistive drop. About how many series turns does that take?`,
            parts: [bnum('(a) Least speed', 500 * 250 / 255, 'RPM'), bnum('(b) Field current', dynIf, 'A'), bnum('(c) Terminal voltage', dyn.Rf * dynIf, 'V'), bnum('(d) Series turns', dyn.Nf * dyn.Ra / dynSlope, '', 0.1)],
            hints: [T`The field current flows through both resistances, 250 Ω in all. Build-up starts if the open-circuit curve near zero is steeper than the 250 Ω line: at speed $n$ its slope there is $\dfrac{n}{500}(5 + 250)$.`,
                T`Solve $E(I_f) = 250I_f$ at 750 RPM numerically; the terminal voltage is $249I_f$. A load current $I_L$ through $N_s$ series turns acts like $N_sI_L/1000$ extra field amperes, raising $E$ by $\dfrac{dE}{dI_f}\cdot\dfrac{N_sI_L}{1000}$, which should equal $R_aI_L$.`],
            steps: [T`(a) $\dfrac{n}{500} \times 255 > 250$ needs $n > ${g(500 * 250 / 255)}\,\text{RPM}$.`,
                T`(b) At 750 RPM, $1.5\left[5I_f + 250(1 - e^{-I_f})\right] = 250I_f$ gives $I_f = ${g(dynIf)}\,\text{A}$.`,
                T`(c) $E = ${g(dynE(dynIf, 750))}\,\text{V}$, and the terminals are at $249 \times ${g(dynIf)} = ${g(dyn.Rf * dynIf)}\,\text{V}$.`,
                T`(d) $\dfrac{dE}{dI_f} = 1.5\left(5 + 250e^{-${g(dynIf)}}\right) = ${g(dynSlope)}\,\text{V/A}$, so $N_s = \dfrac{1000 \times 1}{${g(dynSlope)}} = ${g(dyn.Nf * dyn.Ra / dynSlope, 3)}$: six or seven turns.`],
            changes: 'Values asked instead of the plots against speed and load and the build-up simulation. The figure’s title says 1,200 RPM; its caption and the problem say 500 RPM, which the formula fits.',
            /* build-up simulated from 0.1 A; the least speed by bisection on growth from a tiny field; flat compounding by solving the
               loaded machine (shunt field across the terminals, series field carrying the load) and making dV/dI_L zero */
            verify: () => { let y = [0.1]; const f = (t, z) => [(dynE(z[0], 750) - (dyn.Rf + dyn.Ra) * z[0]) / dyn.Lf], dt = 0.01; for (let k = 0; k < 20000; k++) y = rk4(f, k * dt, y, dt);
                const nmin = bis(n => dynE(1e-7, n) - (dyn.Rf + dyn.Ra) * 1e-7, 100, 1000);
                const Vt = (Ns, IL) => { const If = bis(x => dynE(x + Ns * IL / dyn.Nf, 750) - dyn.Ra * (x + IL) - dyn.Rf * x, 0.01, 5); return dyn.Rf * If; };
                const Ns = bis(n => Vt(n, 0.01) - Vt(n, -0.01), 0, 50); return [nmin, y[0], dyn.Rf * y[0], Ns]; }}),
    ]);

    /* ---------------- Quiz 1 ---------------- */
    /* Problem 1: X1 2.5 Ω, Xm 10 Ω, X2 2 Ω, R1 = 0; 200 V per phase at 400 rad/s, four poles. */
    const qim = (s, R2) => { const Zr = cx(R2 / s, 2), I1 = cd(cx(200), ca(cx(0, 2.5), par(cx(0, 10), Zr))), I2 = cd(cm(I1, cx(0, 10)), ca(cx(0, 10), Zr)); return 3 * cabs(I2) ** 2 * R2 / s / 200; };
    /* Problem 3: 1/µ0 = 800,000; N 1000, Rc 10 cm, R 20 cm, h 10 cm, σs 80,000 S, a 10 A step. */
    const pot = {mu0: 1 / 8e5, N: 1000, Rc: 0.1, R: 0.2, h: 0.1, ss: 8e4, I: 10}, potTau = pot.mu0 * pot.ss * pot.Rc / 2, potB0 = pot.mu0 * pot.N * pot.I / pot.h;
    chapter('mit6685', {slug: 'quiz1', title: 'Quiz 1', word: 'problem', url: url('quiz01'), topic: 'motors', level: 2, from: FROM, minutes: '10–20 min',
        prereq: T`The induction motor’s Thevenin equivalent and its breakdown slip; a DC machine’s $E = K\omega$ and $T = KI$; a conducting shell’s time constant $\tau = \mu_0\sigma_sR_c/2$; a synchronous machine’s $E_{af} = \omega MI_f$ and torque $\tfrac32 pMII_f\sin\delta_i$ (peak quantities).`,
        idea: 'The course’s first quiz, closed book: each problem is the core of a topic from the first half of the term, small enough to do with a pencil.'}, [
        Q('1', {title: 'Breakdown torque from the breakdown speed', text: T`A three-phase, four-pole induction motor has the per-phase circuit shown, with negligible stator resistance. It is fed with 200 V per phase (RMS) at 400 rad/s, and reaches its peak torque at 160 rad/s.
            Find (a) the peak torque and (b) $R_2$.`, figs: ['q1-1'],
            parts: [bnum('(a) Peak torque', 48, 'N·m'), bnum('(b) $R_2$', 0.8, 'Ω')],
            printed: [48, 0.8],
            hints: [T`Synchronous speed is $400/2 = 200\,\text{rad/s}$, so peak torque is at $s = 0.2$. Replace the source, $j2.5$ and $j10$ by their Thevenin equivalent.`, T`With no resistance on the source side, peak torque comes where $R_2/s$ equals the total reactance $X_{th} + X_2$; there $T = \dfrac{3V_{th}^2}{2\Omega_s(X_{th} + X_2)}$.`],
            steps: [T`$V_{th} = 200 \times \dfrac{10}{12.5} = 160\,\text{V}$ and $X_{th} = 2.5 \parallel 10 = 2\,\Omega$.`,
                T`(b) $R_2/s = X_{th} + X_2 = 4\,\Omega$ at $s = 0.2$, so $R_2 = 0.8\,\Omega$.`,
                T`(a) $T = \dfrac{3 \times 160^2}{2 \times 200 \times 4} = 48\,\text{N}\cdot\text{m}$.`],
            changes: 'Typeset from the quiz; the answers are the posted solution’s.',
            /* R2 by bisection, so that a sweep of the full circuit peaks at 160 rad/s */
            verify: () => { const sPeak = R2 => argmax(s => qim(s, R2), 1e-3, 1), R2 = bis(r => sPeak(r) - 0.2, 0.05, 3); return [qim(sPeak(R2), R2), R2]; }}),
        Q('2', {title: 'A permanent-magnet DC motor under load', level: 1, minutes: '5–10 min', text: T`A permanent-magnet DC motor runs from 250 V DC. Running light it draws negligible current and turns at 200 rad/s. Its armature resistance is 1 Ω. It is then loaded with 100 N·m, still on 250 V.
            Find (a) the current it draws and (b) its speed.`.replace('N·m', '$\\text{N}\\cdot\\text{m}$'),
            parts: [bnum('(a) Current', 80, 'A'), bnum('(b) Speed', 136, 'rad/s')],
            printed: [80, 136],
            hints: [T`Running light, the back voltage is the whole 250 V: $K = 250/200 = 1.25\,\text{V}\cdot\text{s}$, which is also the torque per ampere.`, T`Loaded, $I = T/K$ and $K\omega = 250 - RI$.`],
            steps: [T`(a) $I = 100/1.25 = 80\,\text{A}$.`, T`(b) $\omega = \dfrac{250 - 1 \times 80}{1.25} = 136\,\text{rad/s}$, about 1300 RPM.`],
            changes: 'Typeset from the quiz; the answers are the posted solution’s.',
            verify: () => { const K = 250 / 200, w = bis(x => K * (250 - K * x) / 1 - 100, 0, 200); return [(250 - K * w) / 1, w]; }}),
        Q('3', {title: 'Inductance and a shell’s time constant in a pot core', topic: 'fields', figs: ['q1-3'], text: T`A pot core of infinite permeability holds, in its cavity, a thin coil of $N = 1000$ turns at radius $R = 20\,\text{cm}$ and a thin conducting shell of radius $R_c = 10\,\text{cm}$; both are $h = 10\,\text{cm}$ high, the cavity’s full height. Take $1/\mu_0 = 800{,}000\,\text{m/A}$.
            (a) Ignoring the shell, find the coil’s inductance. (b) Find it if the shell lets no flux through (as with infinite conductivity).
            The shell’s surface conductivity is 80,000 S, and the coil current steps to 10 A. Find (c) the time constant with which the flux density inside the shell follows, (d) its final value, and (e) its value 5 ms after the step.`,
            parts: [bnum('(a) $L$ without the shell', Math.PI / 2, 'H'), bnum('(b) $L$, shell blocking flux', 3 * Math.PI / 8, 'H'), bnum('(c) Time constant', potTau * 1e3, 'ms'), bnum('(d) Final $B$', potB0, 'T'), bnum('(e) $B$ at 5 ms', potB0 * (1 - Math.exp(-1)), 'T')],
            printed: [1.571, 1.178, 5, 0.125, 0.079],
            hints: [T`Inside the coil $H = Ni/h$. With the shell blocking flux, only the ring between $R_c$ and $R$ carries it.`, T`Around the shell, $\dfrac{2\pi R_c}{\sigma_s}(H_o - H_i) = \mu_0\pi R_c^2\dfrac{dH_i}{dt}$, which makes $\tau = \mu_0\sigma_sR_c/2$.`],
            steps: [T`(a) $L = \dfrac{\mu_0N^2\pi R^2}{h} = \dfrac{10^6 \times \pi \times 0.04}{800{,}000 \times 0.1} = \dfrac{\pi}{2} = ${g(Math.PI / 2)}\,\text{H}$.`,
                T`(b) $L = \dfrac{\mu_0N^2\pi(R^2 - R_c^2)}{h} = \dfrac{3\pi}{8} = ${g(3 * Math.PI / 8)}\,\text{H}$.`,
                T`(c) $\tau = \dfrac{80{,}000 \times 0.1}{2 \times 800{,}000} = 5\,\text{ms}$.`,
                T`(d, e) Outside the shell $B = \mu_0Ni/h = \dfrac{10^4}{800{,}000 \times 0.1} = 0.125\,\text{T}$; inside, $B = 0.125\left(1 - e^{-t/5\,\text{ms}}\right)$, which at 5 ms is $0.125(1 - e^{-1}) = ${g(potB0 * (1 - Math.exp(-1)))}\,\text{T}$.`],
            changes: 'The field inside the shell is asked at its final value and at 5 ms instead of as a function of time; the time constant is asked as a part of its own.',
            verify: () => { const {mu0, N, Rc, R, h, ss, I} = pot, link = a => mu0 * N * simpson(r => N / h * 2 * Math.PI * r, a, R, 400);
                const f = (t, y) => [(2 * Math.PI * Rc / ss) * (N * I / h - y[0]) / (mu0 * Math.PI * Rc * Rc)], Hin = tEnd => { let y = [0]; const n = 2000; for (let k = 0; k < n; k++) y = rk4(f, k * tEnd / n, y, tEnd / n); return y[0]; };
                const tau = bis(t => Hin(t) - (1 - Math.exp(-1)) * N * I / h, 1e-4, 0.05); return [link(0), link(Rc), tau * 1e3, mu0 * Hin(0.2), mu0 * Hin(0.005)]; }}),
        Q('4', {title: 'Field currents and torque limits of a synchronous machine', text: T`A three-phase, two-pole synchronous machine is rated 3 MVA at 1 kV (peak, per phase), with synchronous inductance $L_a - L_{ab} = 2.5\,\text{mH}$, field-to-phase mutual inductance $M = 25\,\text{mH}$ and synchronous frequency 400 rad/s. Armature resistance is negligible.
            Find the field current needed (a) on open circuit at rated speed for rated voltage and (b) on short circuit for rated current.
            Running at rated speed with a field current of 300 A, find the greatest torque (c) at rated terminal voltage and (d) with the armature driven instead by balanced currents of 3000 A peak.`,
            parts: [bnum('(a) Open-circuit field', 100, 'A'), bnum('(b) Short-circuit field', 200, 'A'), bnum('(c) Torque at rated voltage', 11250, 'N·m'), bnum('(d) Torque at 3000 A', 33750, 'N·m')],
            printed: [100, 200, 11250, 33750],
            hints: [T`With peak quantities, $E_{af} = \omega MI_f$ and the rated current is $\dfrac{2P}{3V} = 2000\,\text{A}$. On short circuit $E_{af} = \omega L_dI_a$.`, T`Voltage-driven: $P_{max} = \dfrac32\cdot\dfrac{VE_{af}}{X_d}$ and $T = P/\Omega$. Current-driven: $T_{max} = \dfrac32 pMI_aI_f$.`],
            steps: [T`(a) $I_f = \dfrac{V}{\omega M} = \dfrac{1000}{400 \times 0.025} = 100\,\text{A}$.`,
                T`(b) $I_a = \dfrac{2 \times 3\times10^6}{3 \times 1000} = 2000\,\text{A}$, and $I_f = \dfrac{L_dI_a}{M} = \dfrac{0.0025 \times 2000}{0.025} = 200\,\text{A}$.`,
                T`(c) $E_{af} = 400 \times 0.025 \times 300 = 3000\,\text{V}$ and $X_d = 1\,\Omega$, so $P_{max} = 1.5 \times 1000 \times 3000 = 4.5\,\text{MW}$ and $T = 4.5\times10^6/400 = 11{,}250\,\text{N}\cdot\text{m}$.`,
                T`(d) $T = 1.5 \times 1 \times 0.025 \times 3000 \times 300 = 33{,}750\,\text{N}\cdot\text{m}$: three times as much, because a current source is not held back by the synchronous reactance.`],
            changes: 'Typeset from the quiz; the answers are the posted solution’s.',
            verify: () => { const w = 400, M = 0.025, Ld = 0.0025, Ia = 2 * 3e6 / (3 * 1000), E = w * M * 300;
                const dm = argmax(d => 1.5 * 1000 * E / (w * Ld) * Math.sin(d), 0, Math.PI), di = argmax(d => 1.5 * M * 3000 * 300 * Math.sin(d), 0, Math.PI);
                return [bis(If => w * M * If - 1000, 0, 1e4), bis(If => w * M * If / (w * Ld) - Ia, 0, 1e4), 1.5 * 1000 * E / (w * Ld) * Math.sin(dm) / w, 1.5 * M * 3000 * 300 * Math.sin(di)]; }}),
    ]);

    /* ---------------- Quiz 2 ---------------- */
    /* Problem 4: g 0.5 mm, magnets 4 mm, R 10 cm, L 20 cm, 4 poles, magnets 120° electrical wide, Br 1 T, 20 turns, 500 rad/s. */
    const spm = {g: 5e-4, hm: 4e-3, R: 0.1, L: 0.2, Br: 1, N: 20, W: 500}, spmB = spm.Br * spm.hm / (spm.hm + spm.g), spmV = 2 * spm.N * spm.R * spm.L * spm.W * spmB;
    /* The winding’s voltage at rotor angle phi (mechanical), from its flux linkage: four coils of 5 turns, alternating, with sides
       90° apart around the stator and the given span. Over one pole pair (180° of rotation) the gap field is +B over a magnet
       for 60°, zero for 30°, −B for 60° and zero for 30°; P is its exact integral from 0, which repeats every 180°. */
    const spmP = x => { const T = Math.PI, u = ((x % T) + T) % T, c = (v, a, b) => Math.min(Math.max(v - a, 0), b - a);
        return spmB * (c(u, 0, T / 6) - c(u, T / 3, 2 * T / 3) + c(u, 5 * T / 6, T)); };
    const spmEmf = (span, phi) => { const lam = ph => { let s = 0; for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; s += (k % 2 ? -1 : 1) * spm.N / 4 * spm.R * spm.L * (spmP(a + span - ph + Math.PI / 6) - spmP(a - ph + Math.PI / 6)); } return s; };
        const d = 1e-6; return spm.W * (lam(phi + d) - lam(phi - d)) / (2 * d); };
    chapter('mit6685', {slug: 'quiz2', title: 'Quiz 2', word: 'problem', url: url('quiz02'), topic: 'motors', level: 2, from: FROM, minutes: '10–20 min',
        prereq: T`In the dq frame, torque is $T = \tfrac32 p(\lambda_di_q - \lambda_qi_d)$ (peak quantities). A doubly fed machine passes slip power $sP_{ag}$ through its rotor. A conductor moving at speed $u$ through a field $B$ over length $L$ has EMF $BLu$.`,
        idea: 'The course’s second quiz: permanent-magnet and reluctance motors worked in the dq frame, the doubly fed generator of a wind turbine above and below synchronous speed, and the back-EMF waveform a surface-magnet rotor makes in a concentrated winding.'}, [
        Q('1', {title: 'Torque limit of a surface-magnet motor', text: T`A three-phase, four-pole surface-magnet motor has $L_d = L_q = 5\,\text{mH}$ and negligible stator resistance. With its shaft turned slowly and one phase carrying 10 A DC, its torque varies sinusoidally with a peak of 10 N·m. It is then run from balanced voltages $v_a = 100\cos\omega t$ (and $b$, $c$ at ∓120°) with $\omega = 200\,\text{rad/s}$.
            Find (a) the greatest torque it can make and (b) the greatest mechanical power.`.replace('N·m', '$\\text{N}\\cdot\\text{m}$'),
            parts: [bnum('(a) Greatest torque', 150, 'N·m'), bnum('(b) Greatest power', 15, 'kW')],
            printed: [150, 15],
            hints: [T`One phase alone gives $T = p\lambda_mI\sin p\theta$: that finds the magnet flux linkage $\lambda_m$. At $\omega = 200$, $E = \omega\lambda_m$ and $X = \omega L_d$.`, T`Driven by voltage, $P_{max} = \dfrac32\cdot\dfrac{VE}{X}$ (peak values), and the shaft turns at $\omega/p$.`],
            steps: [T`$p\lambda_m \times 10 = 10$ with $p = 2$, so $\lambda_m = 0.5\,\text{Wb}$; at 200 rad/s, $E = 100\,\text{V}$ and $X = 1\,\Omega$.`,
                T`(b) $P_{max} = 1.5 \times \dfrac{100 \times 100}{1} = 15\,\text{kW}$.`, T`(a) The shaft turns at $200/2 = 100\,\text{rad/s}$, so $T = 15{,}000/100 = 150\,\text{N}\cdot\text{m}$.`],
            changes: 'Typeset from the quiz; the answers are the posted solution’s.',
            /* the torque from the dq equations, searching the angle of the internal voltage behind the applied one */
            verify: () => { const lm = bis(l => 2 * l * 10 - 10, 0, 10), w = 200, L = 5e-3, T = d => { const id = (100 * Math.cos(d) - w * lm) / (w * L), iq = 100 * Math.sin(d) / (w * L); return 1.5 * 2 * lm * iq; }, d = argmax(T, 0, Math.PI);
                return [T(d), T(d) * w / 2 / 1e3]; }}),
        Q('2', {title: 'A synchronous reluctance motor', text: T`A three-phase, four-pole synchronous reluctance motor has $L_d = 3\,\text{mH}$ and $L_q = 12\,\text{mH}$. It runs at an electrical frequency of 1000 rad/s with balanced currents of 10 A peak, at the phase angle that gives the most torque.
            Find (a) the torque, (b) the real power and (c) the reactive power it draws.`,
            parts: [bnum('(a) Torque', 1.35, 'N·m'), bnum('(b) Real power', 675, 'W'), bnum('(c) Reactive power', 1125, 'VAR')],
            printed: [1.35, 675, 1125],
            hints: [T`$T = \tfrac32p(L_q - L_d)i_di_q$ in magnitude, with $i_d^2 + i_q^2 = 10^2$: it is greatest when $i_d = i_q = 10/\sqrt2$.`, T`Real power is $T\omega/p$. Reactive power is $\tfrac32\omega(L_di_d^2 + L_qi_q^2)$.`],
            steps: [T`(a) $T = 1.5 \times 2 \times 0.009 \times 50 = 1.35\,\text{N}\cdot\text{m}$.`, T`(b) $P = 1.35 \times 1000/2 = 675\,\text{W}$.`, T`(c) $Q = 1.5 \times 1000 \times (0.003 \times 50 + 0.012 \times 50) = 1125\,\text{VAR}$: a reluctance motor draws more reactive than real power.`],
            changes: 'Typeset from the quiz; the answers are the posted solution’s.',
            /* torque searched over the current angle; P and Q from v·i in the dq frame */
            verify: () => { const w = 1000, Ld = 3e-3, Lq = 12e-3, at = a => { const id = 10 * Math.cos(a), iq = 10 * Math.sin(a), vd = -w * Lq * iq, vq = w * Ld * id;
                    return {T: Math.abs(1.5 * 2 * (Ld * id * iq - Lq * iq * id)), P: 1.5 * (vd * id + vq * iq), Q: 1.5 * (vq * id - vd * iq)}; }, a = argmax(x => at(x).T, 0, Math.PI / 2), r = at(a);
                return [r.T, Math.abs(r.T * w / 2), Math.abs(r.Q)]; }}),
        Q('3', {title: 'A doubly fed wind generator', topic: 'power', level: 3, figs: ['q2-3'], text: T`A three-phase, wye-connected, six-pole doubly fed machine has the magnetic model shown, with the magnetizing reactance taken as infinite and $X_1 + X_2 = 1\,\Omega$. The rotor has three times the effective turns of the stator. The stator runs at 1000 V per phase (RMS) on a 60 Hz system, giving out 1 MW at unity power factor.
            Find the real power fed into the rotor terminals (negative if it comes out) at (a) 900 RPM and (b) 1500 RPM, (c) the reactive power fed into the rotor (the same at both speeds), (d) the rotor current and (e) the magnitude of the rotor voltage (RMS, the same at both speeds).`,
            parts: [bnum('(a) $P_r$ at 900 RPM', 250, 'kW'), bnum('(b) $P_r$ at 1500 RPM', -250, 'kW'), bnum('(c) $Q_r$', 0.25 * 3 * (1e6 / 3000) ** 2 / 1e3, 'kVAR'), bnum('(d) Rotor current', 1e6 / 3000 / 3, 'A'), bnum('(e) Rotor voltage', 0.75 * Math.hypot(1000, 1e6 / 3000), 'V')],
            printed: [250, -250, 83.33, 111.1, 790.6],
            hints: [T`Synchronous speed is 1200 RPM, so the slip is $+0.25$ at 900 RPM and $-0.25$ at 1500 RPM. With no magnetizing current the rotor current, referred to the stator, equals the stator current.`,
                T`Behind the leakage reactance the voltage is $\underline V + jX\underline I$. The rotor sees it scaled by the turns ratio and the slip: $|\underline V_r| = 3|s|\,|\underline V + jX\underline I|$, and $P_r + jQ_r = |s|\,(\ldots)$ follows the slip power.`],
            steps: [T`$I_s = \dfrac{10^6}{3 \times 1000} = 333.3\,\text{A}$, and the rotor current is $333.3/3 = 111.1\,\text{A}$.`,
                T`(a, b) The rotor carries the slip power $sP_{ag} = \pm0.25 \times 1\,\text{MW}$: 250 kW in at 900 RPM, and 250 kW out at 1500 RPM, when the rotor generates too.`,
                T`(c) The leakage absorbs $3I_s^2X = 333.3\,\text{kVAR}$ at 60 Hz; the rotor supplies it at a quarter of the frequency, so $Q_r = 0.25 \times 333.3 = 83.33\,\text{kVAR}$.`,
                T`(e) $\underline V + jX\underline I = 1000 + j333.3$, so $|\underline V_r| = 3 \times 0.25 \times 1054 = ${g(0.75 * Math.hypot(1000, 1e6 / 3000))}\,\text{V}$: the converter on the rotor needs only a quarter of the machine’s rating.`],
            changes: 'The rotor voltage is asked as a magnitude (the posted solution gives 750 + j250 V at 900 RPM and −750 + j250 V at 1500 RPM).',
            /* power balance: the turbine’s mechanical power is torque times speed, with the torque set by the air-gap power, and
               the rotor makes up the difference from the stator output; the rotor voltage from the rotor’s apparent power */
            verify: () => { const Ps = 1e6, ws = 2 * Math.PI * 60 / 3, T = Ps / ws, Pr = rpm => Ps - T * rpm * Math.PI / 30, Is = Ps / (3 * 1000), Q = 0.25 * 3 * Is * Is * 1, Ir = Is / 3;
                return [Pr(900) / 1e3, Pr(1500) / 1e3, Q / 1e3, Ir, Math.hypot(Pr(900), Q) / (3 * Ir)]; }}),
        Q('4', {title: 'Back EMF of a surface-magnet motor', level: 3, figs: ['q2-4'], text: T`The four-pole surface-magnet motor shown has a gap of $g = 0.5\,\text{mm}$, magnets $h_m = 4\,\text{mm}$ thick with remanent flux density 1.0 T, a stator inner radius of 10 cm and an active length of 20 cm. Each magnet spans 120° electrical (60° of rotation). The single stator winding has 20 turns in all, concentrated in one slot per pole, and the rotor turns at 500 rad/s. Take the gap field as uniform over each magnet and zero between them.
            Find (a) the gap flux density over a magnet, (b) the peak voltage of the winding, and (c) for how many degrees of rotation it holds that peak in each half-cycle.
            The winding is changed to a 5/6 pitch, still with 20 turns. (d) For how many degrees does the voltage now hold its peak in each half-cycle, and (e) what is the level of the step on either side?`,
            parts: [bnum('(a) Gap flux density', spmB, 'T'), bnum('(b) Peak voltage', spmV, 'V'), bnum('(c) Flat top, full pitch', 60, '°'), bnum('(d) Flat top, 5/6 pitch', 45, '°'), bnum('(e) Step level', spmV / 2, 'V')],
            printed: [null, 355.6, 60, 45, 178],
            hints: [T`With iron on both sides, $B = B_r\dfrac{h_m}{h_m + g}$. Each conductor under a magnet has EMF $BLu$ with $u = R\Omega = 50\,\text{m/s}$; 20 turns are 40 conductors, all adding while every slot faces a magnet.`,
                T`A pole is 90° of rotation and a magnet 60°, so each conductor sees the field for 60° and nothing for 30°. Short-pitching moves one side of each coil by 15°, so for 15° at each edge only half the conductors see a magnet.`],
            steps: [T`(a) $B = 1.0 \times \dfrac{4}{4.5} = ${g(spmB)}\,\text{T}$.`,
                T`(b) $e = BLu = ${g(spmB)} \times 0.2 \times 50 = ${g(spmB * 0.2 * 50)}\,\text{V}$ per conductor, and $40 \times ${g(spmB * 0.2 * 50)} = ${g(spmV)}\,\text{V}$.`,
                T`(c) The voltage is a flat ${g(spmV)} V for the 60° a magnet takes to pass, then zero for 30°, then the same reversed.`,
                T`(d, e) With 5/6 pitch both sides of a coil see a magnet for $60° - 15° = 45°$: ${g(spmV)} V. For 15° either side, only one side does: ${g(spmV / 2)} V.`],
            changes: 'The voltage waveforms the quiz asks to be sketched are described by their levels and widths.',
            /* the voltage from the winding’s flux linkage, differentiated, sampled over a revolution */
            verify: () => { const n = 1440, wave = span => Array.from({length: n}, (_, k) => Math.abs(spmEmf(span, 2 * Math.PI * (k + 0.5) / n)));
                const full = wave(Math.PI / 2), short = wave(5 * Math.PI / 12), pk = Math.max(...full), width = (a, lo, hi) => a.filter(v => v > lo * pk && v < hi * pk).length * 360 / n / 4;
                const mid = short.filter(v => v > 0.3 * pk && v < 0.7 * pk);
                return [spmB, pk, width(full, 0.99, 2), width(short, 0.99, 2), mid.reduce((s, v) => s + v, 0) / mid.length]; }}),
    ]);
    }
