/* MIT OpenCourseWare 6.013 Electromagnetics and Applications, Spring 2009 (David Staelin; CC BY-NC-SA 4.0): problems
   from its problem sets, two quizzes and final exam, named by set, quiz or exam ("Problem set 9, problem 3"; "Final
   exam, problem 4"). Many of the course's questions are symbolic or ask for a sketch; where a numerical answer is
   asked here instead, the numbers are given in the text and the problem's changes note says so. The course posts
   solutions for most sets (not sets 1, 8 and 10); the planned answers were checked against them, and every answer is
   also recomputed another way in verify(): line transients stepped wave by wave, tapers and matches solved as chains
   of short sections or by scanning along the line, apertures and arrays summed element by element, cavity Q from the
   integrated stored energy and loss, forces by virtual work, and particle paths by stepping the Lorentz force.
   Corrected here, with the course's value named in the changes note: problem set 3, problem 3 (the electron's range
   is printed 5.38×10⁸ m; its own formula gives 675 m), problem set 11, problem 4(d) (the Earth's 250 K adds to the
   receiver's 100 K, so the antenna grows 3.5 times, not 2.5) and problem set 12, problem 3(c) (the line width is
   estimated from the photon lifetime; the posted estimate is about twice as wide).
   Left out: sketches and discussion questions asked on their own, problems whose data are only in a figure that
   cannot be restated, acoustics (problem set 12, problems 4–6), lasers' level diagrams, and problem set 8 (a
   resonator coupling question with no posted solution and a mode read from a sketch).
   Figures: the course's own, cut from its PDFs. None shows an answer.
   One batch, Levels 1–4, starting at FROM, after every other book's start, so no day already shown changes. */
{
    const OCW = 'https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/';
    const url = p => `${OCW}resources/mit6_013s09_${p}/`;
    const FROM = '2027-01-10'; // later than every other book's start, so no day already shown changes
    book('mit6013', {
        title: '6.013 Electromagnetics and Applications', short: 'MIT 6.013', author: 'David Staelin (MIT OpenCourseWare)', kind: 'Open course (MIT OCW)',
        url: OCW, license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/', chapterCount: 14, part: 'course', unit: 'problem',
        scope: '11 problem sets, 2 quizzes and the final exam',
        about: 'MIT’s electromagnetics course, Spring 2009: fields and forces, plane waves and polarization, reflection and plasmas, transmission lines in time and at one frequency, matching, waveguides and cavities, antennas, arrays and apertures, link budgets and radar, and optical fibres and lasers.',
        changes: 'A problem from the course’s problem sets, quizzes or final exam, typeset. Where the course asks for an expression or a sketch, numbers are given and a value is asked. Every answer is checked against the course’s solution where one is posted and worked out a second way; hints and worked steps added.'
    });
    const F = (w, h, alt, cap) => [w, h, alt, cap];
    const PS = (n, p) => `Problem set ${n}, problem ${p}`, QZ = (n, p) => `Quiz ${n}, problem ${p}`, EX = p => `Final exam, problem ${p}`;
    Object.assign(BOOKS.mit6013.figures, {
        'ps3-1': F(297, 128, 'Two flat metal plates, one above the other, a distance d apart, with a voltage V across them; the top plate has length a and the bottom b along x, they overlap along x, and both have width L into the page.', PS(3, 1)),
        'ps3-2': F(192, 144, 'Jupiter, rotating, with a magnetic field line B looping out past its moon Io; Io moves along its orbit in the direction v.', PS(3, 2)),
        'ps4-3': F(195, 137, 'A parallel-plate capacitor of area A filled with two slabs, each d thick: the top slab has permittivity ε and conductivity σa = 10σb, the bottom ε and σb. The top plate is at V, the junction at Vm and the bottom plate at 0.', PS(4, 3)),
        'ps6-1': F(434, 72, 'A stripline: a strip of width W held a distance d above a wide ground plane, with μo, 4εo between them and μo, εo above.', PS(6, 1)),
        'ps6-2': F(378, 111, 'A 2u(t) volt source with a 100 Ω source resistance drives a 30 cm air-filled 100 Ω line from z = 0; the load at z = 30 cm is a box. Beside it, the third load: a diode in series with a 1 V battery.', PS(6, 2)),
        'ps6-3': F(406, 126, 'A 10u(t) volt source with a 50 Ω source resistance drives a 2 cm, 200 Ω line filled with 4εo; at the far end a 50 Ω flip-flop input with voltage vL(t).', PS(6, 3)),
        'ps11-0': F(238, 98, 'A metal roof sloping at 30° toward the transmitter, with a dipole antenna a distance D from the roof; the signal arrives from the horizon.', PS(11, 0)),
        'ps11-3': F(256, 121, 'Two square apertures, each D on a side, side by side along y with a gap D between them; θ is measured from z in the x–z plane and φ in the y–z plane.', PS(11, 3)),
        'ps12-1': F(275, 119, 'A slab waveguide: a core of permittivity ε1 and thickness D1 between cladding layers of ε2; a ray inside the core meets the boundary at angle θi.', PS(12, 1)),
        'q1-2': F(249, 292, 'Molten metal flows along an insulating sluice of width W through a vertical magnetic field B; a voltmeter is connected across the width of the channel.', QZ(1, 2)),
        'q1-4': F(235, 313, 'Top: a toroid of major diameter D and cross-section A, wound uniformly with N turns carrying I. Bottom: the same toroid with iron wire filling one percent of its core.', QZ(1, 4)),
        'ex1a': F(169, 69, 'Two square plates of side b, a distance d apart in air, carrying charges +Q and −Q.', EX(1)),
        'ex1b': F(249, 102, 'The same capacitor with a perfectly conducting slab slid in a distance L between the plates, leaving a gap of d/10 above and below it.', EX(1)),
        'ex2': F(440, 79, 'A long parallel-plate line, 100.25 wavelengths from end A to end B, whose plate spacing grows slowly so its impedance rises from Zo at A to 4Zo at B; B is terminated in 4Zo.', EX(2)),
        'ex3': F(244, 111, 'A switch closes at t = 0, connecting a voltage V to an air line of impedance Zo and length D whose far end, at z = D, is shorted; iA flows from the source and iB in the short.', EX(3)),
        'ex4': F(263, 109, 'A 100 Ω line terminated in a 100 Ω resistor in series with a capacitor of 10⁻¹⁰/2π farad.', EX(4)),
        'ex8': F(440, 123, 'A transmitter radiating circularly polarized power PT toward a receiver a distance R away; halfway between them, a metal fence with a round hole of area A on the line of sight.', EX(8)),
        'ex10': F(138, 241, 'Two isotropic sources on the z axis, 2λ apart, fed with equal currents in opposite phase; θ is measured from the z axis.', EX(10)),
    });

    const g = (v, s = 4) => String(roundSig(v, s)); // a value in the steps, to s significant figures
    const ang = (label, v) => ({...bnum(label, v, '°'), abs: 0.2});
    const zero = (label, unit, abs) => ({...bnum(label, 0, unit), abs}); // an answer of zero, accepted within ±abs
    const MU0 = 4e-7 * Math.PI, C0 = 299792458, EPS0 = 1 / (MU0 * C0 * C0), ETA0 = MU0 * C0, QE = 1.602177e-19, ME = 9.10938e-31, KB = 1.380649e-23, DEG = 180 / Math.PI, TAU = 2 * Math.PI;
    const pol = (m, d) => cx(m * Math.cos(d / DEG), m * Math.sin(d / DEG)), sc = (a, k) => cx(a.re * k, a.im * k), conj = a => cx(a.re, -a.im), ex = th => cx(Math.cos(th), Math.sin(th));
    const csqrt = a => { const r = cabs(a), re = Math.sqrt((r + a.re) / 2), im = Math.sign(a.im || 1) * Math.sqrt(Math.max(0, (r - a.re) / 2)); return cx(re, im); };
    const bis = (f, a, b) => { let fa = f(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
    const argmax = (f, a, b) => { for (let i = 0; i < 200; i++) { const m1 = a + (b - a) / 3, m2 = b - (b - a) / 3; if (f(m1) < f(m2)) a = m1; else b = m2; } return (a + b) / 2; };
    /* The first point after a where f changes sign, found by stepping n times to b and then bisecting. */
    const firstRoot = (f, a, b, n = 20000) => { let x0 = a, f0 = f(a); for (let i = 1; i <= n; i++) { const x1 = a + (b - a) * i / n, f1 = f(x1); if ((f1 > 0) !== (f0 > 0)) return bis(f, x0, x1); x0 = x1; f0 = f1; } return NaN; };
    /* Every point on [a, b] where f changes sign, found on a grid of n steps and refined. */
    const roots = (f, a, b, n = 20000) => { const out = []; let x0 = a, f0 = f(a); for (let i = 1; i <= n; i++) { const x1 = a + (b - a) * i / n, f1 = f(x1); if ((f1 > 0) !== (f0 > 0)) out.push(bis(f, x0, x1)); x0 = x1; f0 = f1; } return out; };
    /* Local maxima of f on [a, b], found on a grid of n steps and refined. */
    const peaks = (f, a, b, n = 20000) => { const out = [], h = (b - a) / n; for (let i = 1; i < n; i++) { const x = a + i * h; if (f(x) > f(x - h) && f(x) >= f(x + h)) out.push(argmax(f, x - h, x + h)); } return out; };
    const zin = (ZL, Z0, bl) => { const t = Math.tan(bl); return sc(cd(ca(ZL, cx(0, Z0 * t)), ca(cx(Z0), cm(cx(0, t), ZL))), Z0); }; // impedance a length with βl = bl from ZL
    /* Waves on a lossless line, stepped cell by cell (one cell per time step): f and b hold the forward and backward
       voltages; srcEnd(arriving, t) gives the wave launched forward at z = 0, loadEnd(arriving, t) the one sent back.
       each(f, b, t), if given, is called after every step; the final waves are returned. */
    const waves = ({n, steps, srcEnd, loadEnd, each}) => {
        let f = new Float64Array(n), b = new Float64Array(n);
        for (let t = 0; t < steps; t++) {
            const atSrc = b[0], atLoad = f[n - 1];
            f.copyWithin(1, 0, n - 1); b.copyWithin(0, 1, n);
            f[0] = srcEnd(atSrc, t); b[n - 1] = loadEnd(atLoad, t);
            if (each) each(f, b, t);
        }
        return {f, b};
    };
    let order = 0;
    const Q = (q, it) => ({n: ++order, q, ...it});

    /* ---------------- Problem set 1: fields of wires and spheres ---------------- */
    const ps13 = {a: MU0 / (TAU * 1e-6), b: Math.sqrt(MU0 * 5e-3 / (TAU * 1e-6))};
    chapter('mit6013', {slug: 'ps1', title: 'Problem set 1', word: 'problem', url: url('pset01'), topic: 'fields', level: 2, from: FROM, minutes: '10–15 min',
        prereq: T`A long straight current makes $B = \mu_0 I/2\pi r$; a sphere of charge $Q$ makes $E = Q/4\pi\varepsilon r^2$ outside it, and the voltage between two radii is the integral of $E$.`,
        idea: 'Two warm-ups on the size of fields: how close a compass can sit to a wire, and why sharp corners on a chip set the voltage it can stand.'}, [
        Q('3', {title: 'A compass near a wire and near a lamp cord', text: T`Earth’s field is about $10^{-4}\,\text{T}$. A compass reads it well if any other field is at most 1% of that, $10^{-6}\,\text{T}$.
            (a) A long straight wire carries 1 A of direct current. How far from it must the compass be?
            (b) A lamp cord is two parallel wires $D = 5\,\text{mm}$ apart carrying 1 A in opposite directions. In the plane of the two wires, far from the cord ($R \gg D$), at what distance from it does their combined field fall to $10^{-6}\,\text{T}$? Keep only the leading term in $D/R$.`,
            parts: [bnum('(a) $R_\\text{min}$, one wire', ps13.a * 100, 'cm'), bnum('(b) $R_\\text{min}$, lamp cord', ps13.b * 100, 'cm')],
            printed: [20, null],
            hints: [T`(a) Set $\mu_0 I/2\pi R = 10^{-6}$ and solve for $R$.`, T`(b) The two opposite currents are $R - D/2$ and $R + D/2$ away. Their fields nearly cancel: $\dfrac{\mu_0 I}{2\pi}\Big(\dfrac{1}{R - D/2} - \dfrac{1}{R + D/2}\Big) \approx \dfrac{\mu_0 I D}{2\pi R^2}$.`],
            steps: [T`(a) $R = \dfrac{\mu_0 I}{2\pi B} = \dfrac{2\times10^{-7} \times 1}{10^{-6}} = 0.2\,\text{m} = 20\,\text{cm}$.`,
                T`(b) $B \approx \dfrac{\mu_0 I D}{2\pi R^2}$, so $R = \sqrt{\dfrac{\mu_0 I D}{2\pi B}} = \sqrt{\dfrac{2\times10^{-7} \times 0.005}{10^{-6}}} = ${g(ps13.b * 100)}\,\text{cm}$.`,
                T`The field of the pair falls as $1/R^2$ instead of $1/R$, so the cord is safe six times closer than a single wire. Twisting the pair makes the two loops of each twist cancel as well, so the field falls faster still.`],
            changes: 'Part (b) uses the same allowed field as part (a), 1% of Earth’s field; the set prints 10⁻⁴ T there, which would put the distance inside the cord’s own spacing. A 5 mm spacing is given for the symbolic answer; the tutorial question (c) is left out.',
            verify: () => { const Bw = R => MU0 * 1 / (TAU * R), pair = R => MU0 / TAU * (1 / (R - 2.5e-3) - 1 / (R + 2.5e-3)), far = pair(1000) * 1000 ** 2; // the far-field coefficient B·R², read off the exact sum
                return [bis(R => Bw(R) - 1e-6, 0.01, 10) * 100, Math.sqrt(far / 1e-6) * 100]; }}),
        Q('4', {title: 'Breakdown at the corners of a chip', text: T`A chip’s wiring has corners with a radius of curvature of 1 µm, and wires at different voltages are never closer than a few microns. As a rough model, take the field at a corner to be that at the inner of two concentric spheres of radii $r_1 = 1\,\mu\text{m}$ and $r_2 = 3\,\mu\text{m}$ with the voltage $V$ between them.
            (a) Find the field at the inner sphere per volt applied. (b) If the breakdown field is $E_b = 10^6\,\text{V/m}$, find the largest voltage the circuit can stand.`,
            parts: [bnum('(a) $E(r_1)/V$', 1.5e6, 'V/m per volt'), bnum('(b) $V_\\text{max}$', 2 / 3, 'V')],
            hints: [T`Between the spheres $E = \dfrac{Q}{4\pi\varepsilon r^2}$, and $V = \displaystyle\int_{r_1}^{r_2} E\,dr = \dfrac{Q}{4\pi\varepsilon}\Big(\dfrac{1}{r_1} - \dfrac{1}{r_2}\Big)$.`, T`Divide $E(r_1)$ by $V$: the charge cancels.`],
            steps: [T`$\dfrac{E(r_1)}{V} = \dfrac{1/r_1^2}{1/r_1 - 1/r_2} = \dfrac{r_2}{r_1(r_2 - r_1)} = \dfrac{3}{1 \times 2}\times10^{6} = 1.5\times10^6\,\text{V/m per volt}$.`,
                T`(b) $V_\text{max} = E_b \Big/ 1.5\times10^6 = ${g(2 / 3)}\,\text{V}$. Under a volt: with corners this sharp, the field at the corner is 1.5 million times the voltage, so either the corners are rounded, the insulation is far stronger than air, or the circuit runs at a volt or two.`],
            changes: 'The field per volt is asked as a value; the tutorial discussion is left out. The chip’s photograph is not reproduced in the course’s posted set.',
            verify: () => { const r1 = 1e-6, r2 = 3e-6, k = 1e6 * r1 * r1, n = 2000, h = (r2 - r1) / n; let V = 0; // E = k/r² with E(r1) = Eb, integrated by Simpson’s rule
                for (let i = 0; i <= n; i++) V += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * k / (r1 + i * h) ** 2; V *= h / 3;
                return [1e6 / V, V]; }}),
    ]);

    /* ---------------- Problem set 2: reading a plane wave ---------------- */
    const ps23 = (() => { const w = 1e7 * Math.PI, k = 0.2, v = w / k; return {f: w / TAU, lam: TAU / k, v, er: (C0 / v) ** 2, eta: MU0 * v}; })();
    chapter('mit6013', {slug: 'ps2', title: 'Problem set 2', word: 'problem', url: url('pset02'), topic: 'fields', level: 2, from: FROM, minutes: '10–15 min',
        prereq: T`A wave $\cos(\omega t - kz)$ travels toward $+z$ at $v = \omega/k$, with $f = \omega/2\pi$ and $\lambda = 2\pi/k$; in a medium, $v = 1/\sqrt{\mu\varepsilon}$ and $\eta = \sqrt{\mu/\varepsilon} = \mu v$, and $\mathbf{E} = \eta\,\mathbf{H}\times\hat z$ for a wave going toward $+z$.`,
        idea: 'Everything about a plane wave can be read from one formula for its field: frequency, wavelength, speed, the medium it is in, the other field, and its polarization.'}, [
        Q('3', {title: 'A wave read from its magnetic field', text: T`A wave in a non-magnetic medium ($\mu = \mu_0$) has magnetic field
            $\mathbf{H} = \hat x\sin(10^7\pi t - 0.2z) + \hat y\cos(10^7\pi t - 0.2z - 2.5\pi)$ A/m.
            Find (a) its frequency, (b) its wavelength, (c) the speed of light in the medium and its relative permittivity, (d) the amplitude of the $x$ component of $\mathbf{E}$, and (e) its polarization.`,
            parts: [bnum('(a) $f$', ps23.f / 1e6, 'MHz'), bnum('(b) $\\lambda$', ps23.lam, 'm'), bnum('(c) $v$', ps23.v, 'm/s'), bnum('(c) $\\varepsilon_r$', ps23.er), bnum('(d) $|E_x|$', ps23.eta, 'V/m'), bchoice('(e) Polarization', ['linear', 'circular', 'elliptical'], 'linear')],
            printed: [5, 31.42, 1.571e8, null, 197.4, null],
            hints: [T`Match the phase to $\omega t - kz$: $\omega = 10^7\pi$ and $k = 0.2\,\text{rad/m}$. Then $\varepsilon_r = (c_0/v)^2$.`, T`$\cos(\theta - 2.5\pi) = \cos(\theta - \pi/2) = \sin\theta$. So both components are in step.`],
            steps: [T`(a) $f = \dfrac{10^7\pi}{2\pi} = 5\,\text{MHz}$. (b) $\lambda = \dfrac{2\pi}{0.2} = 10\pi = ${g(ps23.lam)}\,\text{m}$.`,
                T`(c) $v = \dfrac{\omega}{k} = \dfrac{10^7\pi}{0.2} = ${g(ps23.v)}\,\text{m/s}$, so $\varepsilon_r = \Big(\dfrac{3\times10^8}{${g(ps23.v)}}\Big)^2 = ${g(ps23.er, 3)}$.`,
                T`(d) $\eta = \mu_0 v = 4\pi\times10^{-7} \times ${g(ps23.v)} = ${g(ps23.eta)}\,\Omega$. With $\mathbf{H} = (\hat x + \hat y)\sin(\omega t - kz)$, $\mathbf{E} = \eta\,\mathbf{H}\times\hat z = \eta(\hat x - \hat y)\sin(\omega t - kz)$: each component has amplitude ${g(ps23.eta)} V/m.`,
                T`(e) The two components rise and fall together, so the field swings back and forth along one line (at 45° between $\hat x$ and $\hat y$ for $\mathbf{H}$): linear polarization.`],
            changes: 'Part (c) also asks the relative permittivity; part (d) asks the amplitude of E’s x component instead of the whole expression. The time-delay question (f) and the complex-notation question (g) are left out.',
            verify: () => { const w = 1e7 * Math.PI, T0 = firstRoot(t => Math.sin(w * t - 1e-9), 1e-9, 1e-6) * 2, lam = firstRoot(z => Math.sin(-0.2 * z + 1e-9), 1e-3, 40) * 2, v = lam / T0;
                let lo = Infinity, hi = 0; for (let i = 0; i < 400; i++) { const t = i * T0 / 400, hx = Math.sin(w * t), hy = Math.cos(w * t - 2.5 * Math.PI), m = Math.hypot(hx, hy); lo = Math.min(lo, m); hi = Math.max(hi, m); }
                const eps = 1 / (MU0 * v * v); return [1 / T0 / 1e6, lam, v, eps / EPS0, Math.sqrt(MU0 / eps), lo < 1e-6 * hi ? 'linear' : Math.abs(lo - hi) < 1e-6 ? 'circular' : 'elliptical']; }}),
    ]);

    /* ---------------- Problem set 3: forces on plates, a moon and an electron beam ---------------- */
    const io = (() => { const B = 1e-4, v = 7200, d = 3.34e6, V = v * B * d, I = V / 1; return {V, F: I * d * B, P: I * I * 1}; })();
    const beam = (() => { const KE = 1e6 * QE, v = Math.sqrt(2 * KE / ME), gam = 1 + KE / (ME * C0 * C0), p = ME * C0 * Math.sqrt(gam * gam - 1); return {v, r: 2 * ME * v / (QE * 1e-5), rr: 2 * p / (QE * 1e-5)}; })();
    chapter('mit6013', {slug: 'ps3', title: 'Problem set 3', word: 'problem', url: url('pset03'), topic: 'fields', level: 2, from: FROM, minutes: '15–20 min',
        prereq: T`Electric pressure on a conductor is $\tfrac12\varepsilon E^2$; force is the derivative of stored energy (at constant charge or constant voltage); a conductor moving at $v$ through $B$ feels $\mathbf{E} = \mathbf{v}\times\mathbf{B}$; a charge in a magnetic field circles with radius $r = p/qB$.`,
        idea: 'Forces and voltages from fields: how hard charged plates pull, the 2-million-volt generator that Jupiter’s field makes of its moon Io, and why a beam of electrons cannot go far in Earth’s field.'}, [
        Q('1', {title: 'How hard two charged plates pull', figs: ['ps3-1'], text: T`Two parallel metal plates a distance $d = 0.5\,\text{mm}$ apart overlap a length $b = 2\,\text{cm}$ along $x$ and have width $L = 2\,\text{cm}$ into the page, as shown. They are held at $V = 500\,\text{V}$, so the field between them is $10^6\,\text{V/m}$, about the most air will stand. Neglecting fringing, find (a) the force pulling the plates together in the $y$ direction and (b) the force pulling them toward more overlap in the $x$ direction.`,
            parts: [bnum('(a) $f_\\perp$', EPS0 * 500 ** 2 * 0.02 * 0.02 / (2 * 5e-4 ** 2) * 1e3, 'mN'), bnum('(b) $f_\\parallel$', EPS0 * 500 ** 2 * 0.02 / (2 * 5e-4) * 1e6, 'µN')],
            hints: [T`Stored energy $W = \tfrac12 CV^2$ with $C = \varepsilon_0 bL/d$. At constant voltage, the force along any coordinate is $+\partial W/\partial x$.`, T`(a) is the electric pressure $\tfrac12\varepsilon_0E^2$ times the overlap area; (b) comes from $\partial C/\partial b = \varepsilon_0L/d$.`],
            steps: [T`(a) $f_\perp = \tfrac12\varepsilon_0 E^2 \times bL = \tfrac12 \times 8.854\times10^{-12} \times (10^6)^2 \times 4\times10^{-4} = ${g(EPS0 * 1e12 / 2 * 4e-4 * 1e3)}\,\text{mN}$.`,
                T`(b) $f_\parallel = \tfrac12V^2\,\dfrac{\partial C}{\partial b} = \dfrac{\varepsilon_0 V^2 L}{2d} = \dfrac{8.854\times10^{-12} \times 500^2 \times 0.02}{2 \times 5\times10^{-4}} = ${g(EPS0 * 500 ** 2 * 0.02 / (2 * 5e-4) * 1e6)}\,\mu\text{N}$.`,
                T`The sideways force is the pressure acting on just the plate’s edge, $Ld$, so it is $b/d = 40$ times smaller. Pressures of a few newtons per square metre are why electrostatic motors need huge areas or tiny gaps, and why they shine in micromachines.`],
            changes: 'Numbers are given for the symbolic parts (a) and (b); the one-litre motor design (c)–(e) is left out.',
            verify: () => { const W = (d, b) => 0.5 * EPS0 * b * 0.02 / d * 500 ** 2, h = 1e-9; // force = ∂W/∂x at constant V
                return [Math.abs(W(5e-4 + h, 0.02) - W(5e-4 - h, 0.02)) / (2 * h) * 1e3, (W(5e-4, 0.02 + h) - W(5e-4, 0.02 - h)) / (2 * h) * 1e6]; }}),
        Q('2', {title: 'Io, a moon that is a generator', figs: ['ps3-2'], text: T`Jupiter’s magnetic field, about $10^{-4}\,\text{T}$ at its moon Io, is carried round with the planet, so it sweeps past Io (in the direction Io orbits) at a relative speed of about 7200 m/s. Io is a conductor about 3340 km across.
            (a) Find the largest voltage induced across Io. (b) This voltage drives a current along the field lines, through Jupiter’s ionosphere and back through Io, with a total circuit resistance of about 1 Ω. Find the magnetic force on Io, and say whether it speeds Io up or slows it down in its orbit. (c) Find the mechanical power delivered to Io.`,
            parts: [bnum('(a) $V$', io.V / 1e6, 'MV'), bnum('(b) $|f|$', io.F, 'N'), bchoice('(b) The force', ['speeds Io up', 'slows Io down'], 'speeds Io up'), bnum('(c) $P$', io.P, 'W')],
            printed: [2.4, 8.016e8, null, 5.76e12],
            hints: [T`Seen from the field, Io moves at 7200 m/s, so $E = vB$ inside it and $V = vBd$.`, T`The current is $I = V/R$; the force on it is $IdB$. Lenz’s law: the force opposes Io’s motion relative to the field, and the field is overtaking Io.`],
            steps: [T`(a) $V = vBd = 7200 \times 10^{-4} \times 3.34\times10^6 = ${g(io.V / 1e6)}\,\text{MV}$.`,
                T`(b) $I = V/R = ${g(io.V)}\,\text{A}$ and $f = IdB = ${g(io.V)} \times 3.34\times10^6 \times 10^{-4} = ${g(io.F)}\,\text{N}$. The force drags Io along with the field, which moves faster than Io does, so it speeds Io up.`,
                T`(c) $P = V^2/R = ${g(io.P)}\,\text{W}$, the same as the force times the relative speed, $${g(io.F)} \times 7200$: about 6 terawatts, thousands of times the ~1 GW these currents radiate as radio waves.`],
            changes: 'The direction of the force is asked as a choice; the sketch is left out.',
            verify: () => { const B = [0, -1e-4, 0], vRel = [0, 0, -7200], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; // Io’s velocity relative to the field is backward (−z here), and its orbit runs toward +z
                const E = cross(vRel, B), V = Math.hypot(...E) * 3.34e6, dirI = E.map(e => e / Math.hypot(...E)), I = V / 1, F = cross(dirI.map(u => u * I * 3.34e6), B);
                return [V / 1e6, Math.hypot(...F), F[2] > 0 ? 'speeds Io up' : 'slows Io down', F[2] * 7200]; }}),
        Q('3', {title: 'How far a 1 MeV electron beam reaches', text: T`A firm suggests its accelerators, which give electrons $10^6\,\text{eV}$ of kinetic energy ($1\,\text{eV} = 1.602\times10^{-19}\,\text{J}$), could attack targets in space. At those altitudes Earth’s field is about $10^{-5}\,\text{T}$, and the beam is aimed perpendicular to it, so each electron moves on a circle; the farthest it gets is the circle’s diameter.
            (a) Ignoring relativity, find the electron’s speed and the beam’s range. (b) Find the range again using the relativistic momentum.`,
            parts: [bnum('(a) Speed, non-relativistic', beam.v, 'm/s'), bnum('(a) Range, non-relativistic', beam.r, 'm'), bnum('(b) Range, relativistic', beam.rr, 'm')],
            hints: [T`Non-relativistic: $\tfrac12mv^2 = 10^6e$, and the circle has radius $r = mv/eB$.`, T`Relativistic: $\gamma = 1 + \dfrac{K}{mc^2}$ with $mc^2 = 0.511\,\text{MeV}$, and $r = \dfrac{p}{eB}$ with $p = mc\sqrt{\gamma^2 - 1}$.`],
            steps: [T`(a) $v = \sqrt{\dfrac{2 \times 1.602\times10^{-13}}{9.109\times10^{-31}}} = ${g(beam.v)}\,\text{m/s}$: twice the speed of light, which shows the non-relativistic answer is not to be trusted.`,
                T`Its range: $2r = \dfrac{2mv}{eB} = \dfrac{2 \times 9.109\times10^{-31} \times ${g(beam.v)}}{1.602\times10^{-19} \times 10^{-5}} = ${g(beam.r)}\,\text{m}$.`,
                T`(b) $\gamma = 1 + \dfrac{1}{0.511} = ${g(1 + 1e6 * QE / (ME * C0 * C0))}$, $p = mc\sqrt{\gamma^2 - 1} = ${g(beam.rr * QE * 1e-5 / 2)}\,\text{kg}\cdot\text{m/s}$, so $2r = \dfrac{2p}{eB} = ${g(beam.rr)}\,\text{m}$.`,
                T`Either way, under a kilometre: Earth’s field curls the beam back long before it reaches anything in orbit.`],
            changes: 'The posted solution prints the range as 5.38×10⁸ m (and 7×10⁸ m with relativity); its own formula gives 675 m and 949 m, so the powers of ten slipped. The speed is asked as well, and part (b), the relativistic range, is the solution’s optional extension.',
            verify: () => { // step the Lorentz force for half a turn and take the farthest point from the start
                const run = rel => { const B = 1e-5, KE = 1e6 * QE, gam = rel ? 1 + KE / (ME * C0 * C0) : 1, m = gam * ME, v0 = rel ? C0 * Math.sqrt(1 - 1 / gam ** 2) : Math.sqrt(2 * KE / ME);
                    let s = [0, 0, v0, 0]; const f = y => [y[2], y[3], -QE / m * y[3] * B, QE / m * y[2] * B], n = 20000, Tp = TAU * m / (QE * B), h = 0.6 * Tp / n; let far = 0;
                    for (let i = 0; i < n; i++) { const k1 = f(s), k2 = f(s.map((x, j) => x + h / 2 * k1[j])), k3 = f(s.map((x, j) => x + h / 2 * k2[j])), k4 = f(s.map((x, j) => x + h * k3[j])); s = s.map((x, j) => x + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); far = Math.max(far, Math.hypot(s[0], s[1])); }
                    return {far, v0}; };
                const a = run(false), b = run(true); return [a.v0, a.far, b.far]; }}),
    ]);

    /* ---------------- Problem set 4: a reluctance motor and a leaky two-layer capacitor ---------------- */
    const rel = (() => { const B = 2, g0 = 1e-4, A = 9e-4, D = 0.03, Wm = B * B / (2 * MU0); return {Wm, fz: Wm * A, fx: Wm * 2 * g0 * D, V: 100 * B * D * 1}; })();
    const leak = (() => { const V = 1000, e = 4 * EPS0, d = 1e-3, sb = 1e-12, sa = 1e-11, Vm = V * sa / (sa + sb), rf = e * (2 * Vm - V) / d, rp = -(e - EPS0) * (2 * Vm - V) / d, ta = e / sa, tb = e / sb, v0 = (2 * Vm - V) / 2, tp = Math.log(tb / ta) * ta * tb / (tb - ta);
        return {Vm, rf, rp, v0, ta, tb, tp, Vp: v0 * (Math.exp(-tp / tb) - Math.exp(-tp / ta))}; })();
    chapter('mit6013', {slug: 'ps4', title: 'Problem set 4', word: 'problem', url: url('pset04'), topic: 'fields', level: 3, from: FROM, minutes: '20–25 min',
        prereq: T`Magnetic energy density $B^2/2\mu_0$ and force as the derivative of energy; Faraday’s law $v = N\,d\Phi/dt$; in a leaky dielectric the steady current divides the voltage by conductance, while the free charge at a junction is the jump in $D = \varepsilon E$.`,
        idea: 'A linear reluctance motor, where force comes from the field wanting a shorter air path, and a capacitor that recharges itself after being shorted because charge is trapped inside it.'}, [
        Q('2', {title: 'A linear reluctance motor', text: T`A horseshoe electromagnet (core $\mu \gg \mu_0$, wound with $N = 100$ turns) has two pole faces, one above the other. A high-permeability bar slides along $x$ between them, leaving an air gap $g = 10^{-4}\,\text{m}$ above and below it. The magnet and bar are 3 cm deep into the page, and right now they overlap by 3 cm along $x$, so each gap has area $A = 9\times10^{-4}\,\text{m}^2$; the field in the gaps is 2 T.
            (a) Find the largest magnetic energy density (it is in the gaps). (b) Find the force pulling the bar and a pole face together across one gap. (c) Find the force pulling the bar further in along $x$. (d) The current is held constant while the bar is pulled out at 1 m/s. Find the voltage induced across the coil.`,
            parts: [bnum('(a) $W_m$', rel.Wm / 1e6, 'MJ/m³'), bnum('(b) $f_z$', rel.fz, 'N'), bnum('(c) $f_x$', rel.fx, 'N'), bnum('(d) $V_o$', rel.V, 'V')],
            printed: [null, 1432, 9.549, null],
            hints: [T`Energy density $B^2/2\mu_0$; the force across a gap is that energy density (a pressure) times the gap area.`, T`(c) Pulling the bar in by $dx$ fills air gap volume $2g \times 3\,\text{cm} \times dx$ with iron, releasing energy $W_m \times$ that volume. (d) $V = N\,d\Phi/dt$ with $\Phi = BA$ and $A$ shrinking at $3\,\text{cm} \times v$.`],
            steps: [T`(a) $W_m = \dfrac{B^2}{2\mu_0} = \dfrac{4}{2 \times 4\pi\times10^{-7}} = ${g(rel.Wm / 1e6)}\,\text{MJ/m}^3$.`,
                T`(b) $f_z = W_mA = ${g(rel.Wm)} \times 9\times10^{-4} = ${g(rel.fz)}\,\text{N}$: about 146 kg-weight on a 3 cm square.`,
                T`(c) $f_x = W_m \times 2g \times 0.03 = ${g(rel.Wm)} \times 2\times10^{-4} \times 0.03 = ${g(rel.fx)}\,\text{N}$, a hundred and fifty times weaker, because only the gap’s thin edge moves.`,
                T`(d) $V_o = NB \times 0.03 \times v = 100 \times 2 \times 0.03 \times 1 = ${g(rel.V)}\,\text{V}$.`],
            changes: 'The figure is described in words. A 100-turn coil and a 1 m/s speed are given for part (d), which the course answers as 0.06Nv.',
            verify: () => { const B = 2, g0 = 1e-4, D = 0.03, NI = B * 2 * g0 / MU0, h = 1e-9; // coenergy ½Li² with L = N²μ0·A/(g1 + g2), at constant current
                const Wc = (x, g1) => 0.5 * MU0 * D * x / (g1 + g0) * NI * NI, lam = x => 100 * MU0 * NI * D * x / (2 * g0);
                return [Wc(0.03, g0) / (2 * g0 * D * 0.03) / 1e6, Math.abs(Wc(0.03, g0 + h) - Wc(0.03, g0 - h)) / (2 * h), (Wc(0.03 + h, g0) - Wc(0.03 - h, g0)) / (2 * h), (lam(0.03) - lam(0.03 - h)) / h * 1]; }}),
        Q('3', {title: 'A capacitor that recharges itself', level: 4, minutes: '25–30 min', figs: ['ps4-3'], text: T`A capacitor charged to $V = 1000\,\text{V}$ is filled with two slabs, each $d = 1\,\text{mm}$ thick, both of permittivity $\varepsilon = 4\varepsilon_0$. The upper slab (next to the plate at $V$) has conductivity $\sigma_a = 10\sigma_b$, with $\sigma_b = 10^{-12}\,\text{S/m}$.
            (a) In the steady state, find the voltage $V_m$ at the junction between the slabs. (b) Find the free surface charge density at the junction, and (c) the net polarization surface charge density there, with its sign.
            (d) The capacitor is now shorted for an instant and then left open; the free charge at the junction has no time to move. Find the peak voltage the capacitor then recovers to, (e) how long after the short it peaks, and (f) the time constant of the slow decay that follows.`,
            parts: [bnum('(a) $V_m$', leak.Vm, 'V'), bnum('(b) $\\rho_{fm}$', leak.rf * 1e6, 'µC/m²'), bnum('(c) $\\rho_{pm}$', leak.rp * 1e6, 'µC/m²'), bnum('(d) $V_p$', leak.Vp, 'V'), bnum('(e) Time to the peak', leak.tp, 's'), bnum('(f) Decay time constant', leak.tb, 's')],
            printed: [909, null, null, 285.1, null, null],
            hints: [T`In the steady state no charge moves into the capacitor, so the same current density $\sigma E$ crosses both slabs: the slabs divide the voltage like resistors, $V_m = V\dfrac{\sigma_a}{\sigma_a + \sigma_b}$. The free charge is the jump in $\varepsilon E$; the polarization charge is minus the jump in $(\varepsilon - \varepsilon_0)E$.`,
                T`Just after the short, the two slab voltages are equal and opposite, and the trapped charge sets them: $v_b = -v_a = \rho_{fm}d/2\varepsilon$. Left open, each slab then discharges through itself with its own $\tau = \varepsilon/\sigma$, so $V(t) = v_b(e^{-t/\tau_b} - e^{-t/\tau_a})$.`],
            steps: [T`(a) $V_m = 1000 \times \dfrac{10}{11} = ${g(leak.Vm)}\,\text{V}$, so the upper slab holds only ${g(1000 - leak.Vm)} V and the lower ${g(leak.Vm)} V.`,
                T`(b) The fields are $E_a = ${g(1000 - leak.Vm)}/d$ and $E_b = ${g(leak.Vm)}/d$ (both downward), so $\rho_{fm} = \varepsilon(E_b - E_a) = \dfrac{4\varepsilon_0 \times ${g(2 * leak.Vm - 1000)}}{10^{-3}} = ${g(leak.rf * 1e6)}\,\mu\text{C/m}^2$.`,
                T`(c) $\rho_{pm} = -(\varepsilon - \varepsilon_0)(E_b - E_a) = -\dfrac{3\varepsilon_0 \times ${g(2 * leak.Vm - 1000)}}{10^{-3}} = ${g(leak.rp * 1e6)}\,\mu\text{C/m}^2$: the slabs’ polarization cancels three quarters of the free charge.`,
                T`(d) After the short, $v_b = \dfrac{\rho_{fm}d}{2\varepsilon} = ${g(leak.v0)}\,\text{V}$ and $v_a = -${g(leak.v0)}\,\text{V}$. With $\tau_a = \varepsilon/\sigma_a = ${g(leak.ta)}\,\text{s}$ and $\tau_b = ${g(leak.tb)}\,\text{s}$, $V(t) = ${g(leak.v0)}(e^{-t/\tau_b} - e^{-t/\tau_a})$.`,
                T`(e) Setting $dV/dt = 0$: $t^* = \dfrac{\tau_a\tau_b\ln(\tau_b/\tau_a)}{\tau_b - \tau_a} = ${g(leak.tp)}\,\text{s}$. Then $V_p = ${g(leak.v0)}(e^{-${g(leak.tp / leak.tb)}} - e^{-${g(leak.tp / leak.ta)}}) = ${g(leak.Vp)}\,\text{V}$.`,
                T`(f) After the peak the slow slab sets the pace: $\tau_b = \varepsilon/\sigma_b = ${g(leak.tb)}\,\text{s}$. So a capacitor with layered insulation that was shorted only briefly can bite back with hundreds of volts seconds later; high-voltage capacitors are stored with their terminals shorted.`],
            changes: 'Numbers are given for ε, d and σ, so the charges and times come out as values; the course leaves them in symbols and gives 909 V and 285 V. The time of the peak is asked as well.',
            verify: () => { // the two slabs as RC sections in series; the trapped charge, the short and the open circuit followed in time
                const e = 4 * EPS0, d = 1e-3, A = 1, Ca = e * A / d, Cb = Ca, Ra = d / (1e-11 * A), Rb = d / (1e-12 * A);
                const vb = 1000 * Rb / (Ra + Rb), va = 1000 - vb, qm = Cb * vb - Ca * va, pol = Cb * vb * (1 - EPS0 / e) - Ca * va * (1 - EPS0 / e);
                let a = -qm / (Ca + Cb), b = qm / (Ca + Cb), t = 0, best = 0, tb = 0, h = 1e-3; const v0 = b;
                while (t < 60) { a *= Math.exp(-h / (Ra * Ca)); b *= Math.exp(-h / (Rb * Cb)); t += h; if (a + b > best) { best = a + b; tb = t; } }
                let s = 0, u = 0; for (let k = 0; k < 2000; k++) { const tt = 100 + k * 0.01; s += Math.log((v0 * Math.exp(-tt / (Rb * Cb)) - v0 * Math.exp(-tt / (Ra * Ca))) / (v0 * Math.exp(-(tt + 0.01) / (Rb * Cb)) - v0 * Math.exp(-(tt + 0.01) / (Ra * Ca)))); u += 0.01; }
                return [vb, qm / A * 1e6, -pol / A * 1e6, best, tb, u / s]; }}),
    ]);

    /* ---------------- Problem set 5: polarizers, plasmas and a lossy medium ---------------- */
    const plasma = (() => { const wp = Math.sqrt(1e30 * QE * QE / (ME * EPS0)), d = C0 / wp, s = 1e7, w = 2 / (d * d) / Math.sqrt(MU0 * MU0 * s * s - 4 * MU0 * EPS0 / (d * d)); return {fp: wp / TAU, d, f: w / TAU}; })();
    const iono = (() => { const fp = 1e6 * Math.cos(Math.PI / 4); return {fp, ne: (TAU * fp) ** 2 * ME * EPS0 / (QE * QE)}; })();
    const lossy = (() => { const x = 1e-4 / (TAU * 1e9 * EPS0), E0 = Math.sqrt(2 * ETA0 * 1), a = 1e-4 * ETA0 / 2; return {x, E0, H0: E0 / ETA0, a, half: Math.log(2) / (2 * a), lag: Math.atan(x) / 2 * DEG}; })();
    chapter('mit6013', {slug: 'ps5', title: 'Problem set 5', word: 'problem', url: url('pset05'), topic: 'fields', level: 2, from: FROM, minutes: '15–20 min',
        prereq: T`Reflection at normal incidence $\Gamma = \dfrac{\eta_2 - \eta_1}{\eta_2 + \eta_1}$; Brewster’s angle $\tan\theta_B = \sqrt{\varepsilon_2/\varepsilon_1}$; a plasma has $\varepsilon = \varepsilon_0(1 - \omega_p^2/\omega^2)$ with $\omega_p = \sqrt{n_ee^2/m\varepsilon_0}$; a good conductor’s skin depth is $\delta = \sqrt{2/\omega\mu\sigma}$.`,
        idea: 'Waves meeting matter: wave plates between polarizers, a metal treated as a plasma of free electrons, the ionosphere bending radio back to Earth, and a slightly lossy medium.'}, [
        Q('1', {title: 'Crossed polarizers and a wave plate', text: T`Two ideal polarizing sheets are crossed at right angles, so with nothing between them no light gets through; each passes half of unpolarized light when the two are aligned. A transparent plate with a fast and a slow axis is placed between them.
            (a) When the plate is a quarter-wave plate, what is the largest fraction of the incident unpolarized light that gets through, and (b) at what angle between the plate’s fast axis and the first polarizer? (c) What is the largest fraction if the plate is a half-wave plate instead?
            The plate has $\varepsilon = 4\varepsilon_0$. (d) What fraction of the power is reflected at its front surface at normal incidence, and (e) what is its Brewster angle?`,
            parts: [bnum('(a) $F_\\text{max}$, quarter-wave plate', 0.25), ang('(b) Plate angle', 45), bnum('(c) $F_\\text{max}$, half-wave plate', 0.5), bnum('(d) Reflected fraction', 1 / 9), ang('(e) $\\theta_B$', Math.atan(2) * DEG)],
            printed: [0.25, null, 0.5, 0.1111, 63.43],
            hints: [T`Split the light leaving the first polarizer into components along the plate’s two axes, $\cos\theta$ and $\sin\theta$; the plate delays one by $\varphi$ (90° or 180°). What reaches the second polarizer is the part along its axis.`, T`For the plate, $\eta = \eta_0/2$, so $\Gamma = \dfrac{1/2 - 1}{1/2 + 1}$; Brewster’s angle is $\tan^{-1}\sqrt{4}$.`],
            steps: [T`(a)–(b) The second polarizer passes $\sin\theta\cos\theta\,|1 - e^{-j\varphi}|$ of the field. For a quarter-wave plate $|1 - e^{-j\pi/2}| = \sqrt2$, so the power is $\tfrac12\sin^2 2\theta$, largest at $\theta = 45°$, where the light is circular and half of it passes. With the first polarizer’s ½: $F = 0.25$.`,
                T`(c) A half-wave plate at 45° turns the polarization through 90°, so all of it passes the second sheet: $F = 0.5$.`,
                T`(d) $\Gamma = \dfrac{0.5 - 1}{0.5 + 1} = -\dfrac13$, so $|\Gamma|^2 = \dfrac19 = ${g(1 / 9)}$ of the power is reflected, and about as much again at the back face.`,
                T`(e) $\theta_B = \tan^{-1}2 = ${g(Math.atan(2) * DEG)}°$.`],
            changes: 'Part (a)’s control voltage and part (b)’s F(V, d) are left out (the set’s ε_fast = ε_slow + 10⁻⁵V would need only a few nanovolts); the largest transmissions, the plate angle, the reflection and Brewster’s angle are asked.',
            verify: () => { // Jones vectors: x polarizer, plate at θ with retardance φ, y polarizer; reflection and Brewster’s angle from the Fresnel formulas
                const pass = (th, ph) => { const c = Math.cos(th), s = Math.sin(th), d = ex(-ph), ey = ca(sc(cx(c * s), 1), sc(d, -s * c)); return 0.5 * cabs(ey) ** 2; };
                const tq = argmax(th => pass(th, Math.PI / 2), 0.1, 1.4), n = 2, rp = th => { const k = Math.sqrt(n * n - Math.sin(th) ** 2); return (n * n * Math.cos(th) - k) / (n * n * Math.cos(th) + k); };
                return [pass(tq, Math.PI / 2), tq * DEG, pass(argmax(th => pass(th, Math.PI), 0.1, 1.4), Math.PI), ((1 - n) / (1 + n)) ** 2, bis(rp, 0.1, 1.5) * DEG]; }}),
        Q('2', {title: 'A metal as a plasma of electrons', level: 3, minutes: '15–20 min', text: T`Treat a metal as a plasma of free electrons, $n_e = 10^{30}\,\text{m}^{-3}$, with $\mu = \mu_0$ and $\varepsilon = \varepsilon_0$ apart from the electrons.
            (a) Find its plasma frequency $f_p$. (b) Find the penetration (skin) depth $\delta$ of radio waves in the low-frequency limit ($\omega \to 0$). (c) For a metal of conductivity $\sigma = 10^7\,\text{S/m}$, at what frequency is the skin depth the same?`,
            parts: [bnum('(a) $f_p$', plasma.fp, 'Hz'), bnum('(b) $\\delta$', plasma.d * 1e9, 'nm'), bnum('(c) $f$', plasma.f, 'Hz')],
            printed: [null, 5.32, 8.99e14],
            hints: [T`Below $\omega_p$, $k = \dfrac1c\sqrt{\omega^2 - \omega_p^2}$ is imaginary; as $\omega \to 0$, $\delta = 1/|k| = c/\omega_p$.`, T`For the conductor, $\delta = \sqrt{2/\omega\mu_0\sigma}$ gives $\omega = 2/\delta^2\mu_0\sigma$. Check afterwards that $\sigma \gg \omega\varepsilon_0$; the exact dispersion $k^2 = \omega^2\mu_0\varepsilon_0(1 - j\sigma/\omega\varepsilon_0)$ refines it.`],
            steps: [T`(a) $\omega_p = \sqrt{\dfrac{10^{30} \times (1.602\times10^{-19})^2}{9.109\times10^{-31} \times 8.854\times10^{-12}}} = ${g(plasma.fp * TAU)}\,\text{rad/s}$, so $f_p = ${g(plasma.fp)}\,\text{Hz}$, in the far ultraviolet: metals reflect visible light.`,
                T`(b) $\delta = \dfrac{c}{\omega_p} = \dfrac{3\times10^8}{${g(plasma.fp * TAU)}} = ${g(plasma.d * 1e9)}\,\text{nm}$, a few dozen atoms.`,
                T`(c) $\omega = \dfrac{2}{\delta^2\mu_0\sigma} = ${g(2 / (plasma.d ** 2 * MU0 * 1e7))}\,\text{rad/s}$. There $\omega\varepsilon_0 = ${g(2 / (plasma.d ** 2 * MU0 * 1e7) * EPS0, 2)}\,\text{S/m} \ll 10^7$, so the good-conductor formula holds; solving the exact dispersion gives $f = ${g(plasma.f)}\,\text{Hz}$, near-infrared light.`],
            changes: 'The plasma frequency is asked as well. Part (c) asks the exact frequency, which the posted solution works out after its good-conductor estimate (5.6×10¹⁵ rad/s); the two differ by a quarter of a percent.',
            verify: () => { const wp = Math.sqrt(1e30 * QE * QE / (ME * EPS0)), kp = w => cs(cx(w * w), cx(wp * wp)), dPlasma = 1 / cabs(csqrt(kp(1e3))) * C0; // k·c = √(ω² − ωp²), at a low frequency
                const depth = w => 1 / Math.abs(csqrt(cx(w * w * MU0 * EPS0, -w * MU0 * 1e7)).im), f = bis(lw => Math.log(depth(Math.exp(lw)) / dPlasma), Math.log(1e13), Math.log(1e17));
                return [firstRoot(fp => fp * TAU - Math.sqrt(cabs(kp(0))), 1e14, 1e17) , dPlasma * 1e9, Math.exp(f) / TAU]; }}),
        Q('3', {title: 'The ionosphere’s plasma frequency', text: T`John hears his local 1 MHz station near home, loses it as he drives away, and then, about 320 km out, suddenly hears it again: the waves that come back down from the ionosphere are the ones that met it beyond its critical angle, and from where they land he works out $\theta_c = 45°$. Treat the ionosphere as a plasma, $\varepsilon = \varepsilon_0(1 - f_p^2/f^2)$, entered from air.
            (a) Find its plasma frequency. (b) Find its electron density.`,
            parts: [bnum('(a) $f_p$', iono.fp / 1e3, 'kHz'), bnum('(b) $n_e$', iono.ne, 'm⁻³')],
            printed: [707, null],
            hints: [T`Snell’s law from air: $\sin\theta_c = \sqrt{\varepsilon/\varepsilon_0} = \sqrt{1 - f_p^2/f^2}$.`, T`$\omega_p^2 = \dfrac{n_ee^2}{m\varepsilon_0}$, so $n_e = \dfrac{(2\pi f_p)^2 m\varepsilon_0}{e^2}$.`],
            steps: [T`(a) $1 - f_p^2/f^2 = \sin^2 45° = \tfrac12$, so $f_p = f\cos 45° = ${g(iono.fp / 1e3)}\,\text{kHz}$.`,
                T`(b) $n_e = \dfrac{(2\pi \times ${g(iono.fp)})^2 \times 9.109\times10^{-31} \times 8.854\times10^{-12}}{(1.602\times10^{-19})^2} = ${g(iono.ne)}\,\text{m}^{-3}$: a very thin gas of electrons is enough to bend 1 MHz waves back.`],
            changes: 'The distance is given in kilometres (the set says 200 miles; it is not needed). The electron density is asked as well; the Poynting-vector part (b) is left out.',
            verify: () => { const thc = fp => Math.asin(Math.sqrt(1 - (fp / 1e6) ** 2)), fp = bis(x => thc(x) - Math.PI / 4, 1e4, 9.99e5), wp = TAU * fp;
                return [fp / 1e3, bis(n => Math.sqrt(n * QE * QE / (ME * EPS0)) - wp, 1e6, 1e13)]; }}),
        Q('4', {title: 'A plane wave in a slightly lossy medium', level: 3, text: T`A 1 GHz plane wave carrying $1\,\text{W/m}^2$ travels toward $+z$ in a medium with $\varepsilon_0$, $\mu_0$ and a small conductivity $\sigma = 10^{-4}\,\text{S/m}$.
            Find (a) the amplitude of $\mathbf{E}$, (b) the amplitude of $\mathbf{H}$, (c) the field attenuation constant $\alpha$, (d) the distance over which the power halves, and (e) the angle by which $\mathbf{H}$ lags $\mathbf{E}$ in time.`,
            parts: [bnum('(a) $E_0$', lossy.E0, 'V/m'), bnum('(b) $H_0$', lossy.H0, 'A/m'), bnum('(c) $\\alpha$', lossy.a, 'Np/m'), bnum('(d) Half-power distance', lossy.half, 'm'), bnum('(e) Lag of $\\mathbf{H}$', lossy.lag, '°')],
            hints: [T`$\sigma/\omega\varepsilon_0 = ${g(lossy.x, 3)}$ is tiny, so $\eta \approx \eta_0$ and $S = E_0^2/2\eta_0$.`, T`Write $\varepsilon_\text{eff} = \varepsilon_0(1 - jx)$ with $x = \sigma/\omega\varepsilon_0$: then $k \approx k_0(1 - jx/2)$, so $\alpha = k_0x/2 = \sigma\eta_0/2$, and $\eta \approx \eta_0(1 + jx/2)$, a phase of $x/2$ radians.`],
            steps: [T`(a) $E_0 = \sqrt{2\eta_0S} = \sqrt{2 \times 376.7 \times 1} = ${g(lossy.E0)}\,\text{V/m}$; (b) $H_0 = E_0/\eta_0 = ${g(lossy.H0)}\,\text{A/m}$.`,
                T`(c) $\alpha = \dfrac{\sigma\eta_0}{2} = \dfrac{10^{-4} \times 376.7}{2} = ${g(lossy.a)}\,\text{Np/m}$ (independent of frequency while $\sigma \ll \omega\varepsilon$).`,
                T`(d) Power falls as $e^{-2\alpha z}$, so it halves in $\dfrac{\ln 2}{2\alpha} = ${g(lossy.half)}\,\text{m}$.`,
                T`(e) $x = \dfrac{10^{-4}}{2\pi\times10^9 \times 8.854\times10^{-12}} = ${g(lossy.x, 3)}$, so $\mathbf{H}$ lags by $x/2 = ${g(lossy.lag * Math.PI / 180, 3)}\,\text{rad} = ${g(lossy.lag, 3)}°$: for all practical purposes, in phase.`],
            changes: 'The fields are asked as amplitudes, with the attenuation, half-power distance and phase lag, instead of the complex expressions; the reflection parts (b)–(d) are left out.',
            verify: () => { const w = TAU * 1e9, ec = cx(EPS0, -1e-4 / w), k = sc(csqrt(cm(cx(MU0), ec)), w), eta = csqrt(cd(cx(MU0), ec)); // exact complex k and η
                const S = E => 0.5 * E * E * cd(cx(1), conj(eta)).re, E0 = bis(E => S(E) - 1, 1, 100), loss = 0.5 * 1e-4 * E0 * E0; // α from the power lost per metre
                return [E0, E0 / cabs(eta), loss / (2 * 1), Math.log(2) / (-2 * k.im), cphase(eta)]; }}),
    ]);

    /* ---------------- Problem set 6: transmission lines in time ---------------- */
    const strip = (() => { const eta = ETA0 / 2, W = 1e-6 * eta / 50; return {W, I: 1e12 / eta, P: 1 / 50, We: 0.5 * 4 * EPS0 * W / 1e-6}; })();
    const capL = {vL: 2 * (1 - Math.exp(-0.5e-9 / 2e-10)), v25: 2 - 2 * Math.exp(-(0.5e-9 - 0.05 / 3e8) / 2e-10)}; // the course’s 3×10⁸ m/s: the 30 cm line is 1 ns long
    chapter('mit6013', {slug: 'ps6', title: 'Problem set 6', word: 'problem', url: url('pset06'), topic: 'rfcircuits', level: 3, from: FROM, minutes: '20–25 min',
        prereq: T`A TEM line has $Z_0 = \sqrt{L/C}$ and speed $1/\sqrt{LC}$; a step launches $v_+ = V_s\dfrac{Z_0}{Z_0 + R_s}$, each end reflects $\Gamma = \dfrac{Z - Z_0}{Z + Z_0}$, the voltage is $v_+ + v_-$ and the current $(v_+ - v_-)/Z_0$.`,
        idea: 'Transmission lines in the time domain: a stripline’s geometry and power, a step meeting three different loads, and how a mismatched line delays a flip-flop’s trigger.'}, [
        Q('1', {title: 'A stripline’s width, power and stored energy', level: 2, minutes: '10–15 min', figs: ['ps6-1'], text: T`A stripline can be treated as an ideal parallel-plate line when its width $W$ is much more than the spacing $d$. Here $d = 1\,\mu\text{m}$ and the dielectric has $\mu_0$, $4\varepsilon_0$.
            (a) For what width is the line’s impedance 50 Ω? A 1 V DC wave travels along it. Find (b) the power density (Poynting vector) between the plates, (c) the power the line carries, and (d) the electric energy stored per metre.`,
            parts: [bnum('(a) $W$', strip.W * 1e6, 'µm'), bnum('(b) Power density', strip.I, 'W/m²'), bnum('(c) Power', strip.P, 'W'), bnum('(d) $W_e$ per metre', strip.We * 1e12, 'pJ/m')],
            printed: [3.77, 5.305e9, 0.02, 66.7],
            hints: [T`A parallel-plate line has $Z_0 = \eta d/W$, with $\eta = \eta_0/\sqrt{4} = 188.5\,\Omega$.`, T`$E = V/d$, and the power density of the wave is $E^2/\eta$ (DC, so no factor of ½). The capacitance per metre is $\varepsilon W/d$ and $W_e = \tfrac12CV^2$.`],
            steps: [T`(a) $W = \dfrac{\eta d}{Z_0} = \dfrac{188.5 \times 10^{-6}}{50} = ${g(strip.W * 1e6)}\,\mu\text{m}$, only 3.8 times $d$, so fringing is not quite negligible.`,
                T`(b) $E = 10^6\,\text{V/m}$, so $S = E^2/\eta = 10^{12}/188.5 = ${g(strip.I)}\,\text{W/m}^2$. (c) $P = V^2/Z_0 = 1/50 = 0.02\,\text{W}$, the same as $S \times Wd$.`,
                T`(d) $C = \dfrac{4\varepsilon_0W}{d} = ${g(4 * EPS0 * strip.W / 1e-6 * 1e12)}\,\text{pF/m}$, so $W_e = \tfrac12CV^2 = ${g(strip.We * 1e12)}\,\text{pJ/m}$. The magnetic energy is the same, and $(W_e + W_m)\times c/2 = 0.02\,\text{W}$, the power again.`],
            changes: 'The power carried is asked as a value, and the energy-flow and superposition proofs (d)–(e) are left out.',
            verify: () => { const Lp = W => MU0 * 1e-6 / W, Cp = W => 4 * EPS0 * W / 1e-6, W = bis(W => Math.sqrt(Lp(W) / Cp(W)) - 50, 1e-7, 1e-4), P = 1 / 50;
                return [W * 1e6, P / (W * 1e-6), Math.sqrt(Cp(W) / Lp(W)) * 1, 0.5 * Lp(W) * (P / 1) ** 2 * 1e12]; }}), // Wm = ½LI² equals We on a TEM line
        Q('2', {title: 'A step meeting three loads', figs: ['ps6-2'], text: T`A 30 cm air-filled 100 Ω line is driven by a matched source (100 Ω) whose voltage is a 2 V step at $t = 0$. Take $z = 0$ at the source and the load at $z = 30\,\text{cm}$, and look at the line at $t = 1.5\,\text{ns}$.
            (a) With a 300 Ω load, find the voltage and current just in front of the load.
            (b) With a 2 pF capacitor as the load, find the load voltage, and the line voltage 5 cm in front of the load.
            (c) With the load a diode in series with a 1 V battery that back-biases it, as shown, find the current on the line.`,
            parts: [bnum('(a) $v$ near the load', 1.5, 'V'), bnum('(a) $i$ near the load', 5, 'mA'), bnum('(b) $v_L$', capL.vL, 'V'), bnum('(b) $v$ at $z = 25\\,\\text{cm}$', capL.v25, 'V'), bnum('(c) $i$', 10, 'mA')],
            hints: [T`The matched source launches $v_+ = 1\,\text{V}$, $i_+ = 10\,\text{mA}$; the line is 1 ns long, so at 1.5 ns the reflection has come back halfway.`, T`(b) The arriving wave sees a Thevenin source $2v_+$ behind $Z_0$, so $v_C = 2(1 - e^{-t'/Z_0C})$ with $Z_0C = 0.2\,\text{ns}$, and the reflection is $v_- = v_C - v_+$. (c) Unclamped, the load would rise to 2 V, so the diode conducts and holds it at 1 V.`],
            steps: [T`(a) $\Gamma_L = \dfrac{300 - 100}{300 + 100} = 0.5$: behind the returning front, $v = 1 + 0.5 = 1.5\,\text{V}$ and $i = \dfrac{1 - 0.5}{100} = 5\,\text{mA}$.`,
                T`(b) At 1.5 ns the capacitor has charged for 0.5 ns: $v_L = 2(1 - e^{-2.5}) = ${g(capL.vL)}\,\text{V}$. The wave 5 cm in front left the load 0.167 ns earlier, at $t' = 0.333\,\text{ns}$, when $v_- = 1 - 2e^{-1.667} = ${g(capL.v25 - 1)}\,\text{V}$, so $v = ${g(capL.v25)}\,\text{V}$. (At the midpoint the reflection left as the step arrived, when the empty capacitor reflected $-1$ V: $v = 0$ there.)`,
                T`(c) The diode clamps the load at 1 V, exactly $v_+$, so nothing is reflected: $v = 1\,\text{V}$ and $i = 10\,\text{mA}$ all along the line, the battery soaking up the power.`],
            changes: 'Values at two points on the line are asked instead of the sketches.',
            verify: () => { const n = 3000, dt = 1e-9 / n, k = Math.exp(-dt / 2e-10), run = load => { let out = {}; waves({n, steps: 1.5 * n, srcEnd: () => 1, loadEnd: load, each: (f, b, t) => { if (t === 1.5 * n - 1) out = {v: f[n - 2] + b[n - 2], i: (f[n - 2] - b[n - 2]) / 100 * 1e3, v25: f[Math.round(n * 5 / 6)] + b[Math.round(n * 5 / 6)]}; }}); return out; };
                const a = run(x => 0.5 * x); let vc = 0; const b = run(x => { const r = vc - x; vc = 2 * x + (vc - 2 * x) * k; return r; }); const vcEnd = vc, c = run(x => 2 * x > 1 ? 1 - x : x);
                return [a.v, a.i, vcEnd, b.v25, c.i]; }}),
        Q('3', {title: 'A mismatched line delays a flip-flop', figs: ['ps6-3'], text: T`A line driver (a 10 V step with 50 Ω source resistance) triggers a flip-flop (a 50 Ω input) through a 2 cm, 200 Ω line filled with $\varepsilon = 4\varepsilon_0$. The flip-flop triggers when its input reaches 4 V.
            Find (a) the voltage of the first wave launched, (b) the load voltage when that wave first arrives, (c) the load voltage after the next round trip, (d) the time at which the flip-flop triggers, and (e) the final load voltage.`,
            parts: [bnum('(a) $v_+$', 8, 'V'), bnum('(b) First $v_L$', 3.2, 'V'), bnum('(c) Second $v_L$', 4.352, 'V'), bnum('(d) Trigger time', 3 * 0.02 / (C0 / 2) * 1e9, 'ns'), bnum('(e) Final $v_L$', 5, 'V')],
            printed: [8, 3.2, 4.352, 0.4, 5],
            hints: [T`$v_+ = 10 \times \dfrac{200}{250}$. Both ends have $\Gamma = \dfrac{50 - 200}{50 + 200} = -0.6$. The line’s delay is $\tau = \dfrac{0.02}{c/2} = 0.133\,\text{ns}$.`, T`Each arrival adds $v(1 + \Gamma_L)$ to the load, with the wave reduced by $\Gamma_S\Gamma_L = 0.36$ every round trip; in the end the line is just a wire, and the load sees $10 \times \frac{50}{100}$.`],
            steps: [T`(a) $v_+ = 8\,\text{V}$. (b) At $t = \tau$: $v_L = 8(1 - 0.6) = 3.2\,\text{V}$, below 4 V.`,
                T`(c) The reflected −4.8 V returns to the source and comes back as $+2.88\,\text{V}$; at $3\tau$ the load gains $2.88 \times 0.4 = 1.152\,\text{V}$: $v_L = 4.352\,\text{V}$.`,
                T`(d) So it triggers at $3\tau = 3 \times ${g(0.02 / (C0 / 2) * 1e9)} = ${g(3 * 0.02 / (C0 / 2) * 1e9)}\,\text{ns}$, three times the line’s delay. (e) $v_L \to 5\,\text{V}$. A line matched to 50 Ω would deliver the full 5 V at $\tau$.`],
            changes: 'Values are asked instead of the sketches of v(t, z); the matched-line question (e) and the equation (f) are folded into the steps.',
            verify: () => { const n = 200, dt = 0.02 / (C0 / 2) / n; let trig = null, last = 0, first = null, second = null;
                waves({n, steps: 40 * n, srcEnd: x => 8 - 0.6 * x, loadEnd: (x, t) => { const r = -0.6 * x, vL = x + r; // the load voltage, as each step’s wave arrives
                    if (first === null && vL > 0.1) first = vL; else if (first !== null && second === null && vL > first + 0.1) second = vL; if (trig === null && vL >= 4) trig = t * dt; last = vL; return r; }});
                return [10 * 200 / 250, first, second, trig * 1e9, last]; }}),
    ]);

    /* ---------------- Problem set 7: standing waves and matching ---------------- */
    const m71 = (() => { const lam = C0 / 1e8, Zn = cd(ca(cx(0.5), cx(0, -1)), ca(cx(1), cx(0, -0.5))), d = Math.atan(3 + 2 * Math.sqrt(2)) / TAU; return {lam, ZL: sc(Zn, 50), d: d * lam, C: Math.SQRT1_2 / (TAU * 1e8 * 50)}; })();
    const ham = {d: 4 / 6, s: 4 * Math.atan(Math.sqrt(3) / 2) / TAU};
    const coat = (() => { const n1 = Math.sqrt(2), d = 0.5e-6 / (4 * n1), dl = TAU * n1 * d / 1e-6, Z = zin(cx(0.5), 1 / n1, dl), G = cd(cs(Z, cx(1)), ca(Z, cx(1))); return {d, R: cabs(G) ** 2}; })();
    chapter('mit6013', {slug: 'ps7', title: 'Problem set 7', word: 'problem', url: url('pset07'), topic: 'rfcircuits', level: 3, from: FROM, minutes: '20–25 min',
        prereq: T`$Z(z) = Z_0\dfrac{Z_L + jZ_0\tan\beta l}{Z_0 + jZ_L\tan\beta l}$ a distance $l$ from the load; $\text{VSWR} = \dfrac{1 + |\Gamma|}{1 - |\Gamma|}$; at a voltage minimum $\Gamma = -|\Gamma|$ and $Z = Z_0/\text{VSWR}$; a shorted stub of length $s$ has $Z = jZ_0\tan\beta s$.`,
        idea: 'Reading a load from a standing wave, matching it with a capacitor or a stub, a quarter-wave coating on a solar cell, and the series and parallel resonators that filters are built from.'}, [
        Q('1', {title: 'A load read from its standing wave, then matched', text: T`On a 50 Ω air line at 100 MHz, $|V(z)|$ swings between 2 V and 1 V, and the voltage minimum nearest the load is $\lambda/8$ from it.
            (a) Find the load impedance. (b) The load is to be matched with a capacitor connected across the line. At the nearest point where that works, how far from the load is it, and (c) what capacitance does it need?`,
            parts: [bnum('(a) $R_L$', m71.ZL.re, 'Ω'), bnum('(a) $X_L$', m71.ZL.im, 'Ω'), bnum('(b) Distance', m71.d * 100, 'cm'), bnum('(c) $C_m$', m71.C * 1e12, 'pF')],
            hints: [T`VSWR = 2, so $|\Gamma| = 1/3$, and at the minimum $Z = Z_0/2$. Move $\lambda/8$ back toward the load: $Z_L = Z_0\dfrac{0.5 - j\tan(\pi/4)}{1 - j0.5\tan(\pi/4)}$.`, T`A shunt capacitor adds $+jB$, so look for the first point toward the generator where $Y = Y_0(1 - jb)$. With $t = \tan\beta l$, $\text{Re}(Y/Y_0) = 1$ gives $t^2 - 6t + 1 = 0$.`],
            steps: [T`(a) $Z_L = 50\,\dfrac{0.5 - j}{1 - j0.5} = 50(0.8 - j0.6) = ${g(m71.ZL.re)} ${g(m71.ZL.im)}j\,\Omega$.`,
                T`(b) $t = 3 \pm 2\sqrt2$; the root that leaves a negative susceptance is $t = 3 + 2\sqrt2$: $\beta l = ${g(Math.atan(3 + 2 * Math.sqrt(2)))}\,\text{rad}$, $l = 0.2230\lambda$. With $\lambda = 3\,\text{m}$: $${g(m71.d * 100)}\,\text{cm}$. (The other root, $0.027\lambda$, would need an inductor.)`,
                T`(c) There $Y = Y_0(1 - j0.7071)$, so $\omega C_m = 0.7071/50$: $C_m = \dfrac{0.7071}{2\pi\times10^8 \times 50} = ${g(m71.C * 1e12)}\,\text{pF}$.`],
            changes: 'Problem 7.1(b)–(c) with numbers: the set reads the standing wave from a figure and leaves C_m in terms of ω and Z₀; here Z₀ = 50 Ω and f = 100 MHz are given. Part (a), read from a second figure, is left out.',
            verify: () => { const lam = C0 / 1e8, b = TAU / lam, GL = sc(ex(2 * b * lam / 8), -1 / 3), ZL = sc(cd(ca(cx(1), GL), cs(cx(1), GL)), 50); // Γ rotates back from the minimum
                const Y = l => cd(cx(1), zin(ZL, 50, b * l)), l = roots(x => Y(x).re * 50 - 1, 1e-6, lam / 2).find(x => Y(x).im < 0); return [ZL.re, ZL.im, l * 100, -Y(l).im / (TAU * 1e8) * 1e12]; }}),
        Q('2', {title: 'Matching a ham antenna with a stub', level: 4, minutes: '25–30 min', text: T`A radio ham feeds her 50 MHz antenna through 300 Ω twin-lead. Sliding a small pickup coil with a neon bulb along the powered line, she finds the bulb is brightest every 2 m, and one of those spots is 1 m from the antenna. The VSWR is 3.
            (a) Find the antenna’s impedance $Z_A$. (b) She will match it with the shortest possible short-circuited stub of the same twin-lead, connected either in series with the line or across it. Find the stub’s length, (c) how far from the antenna it goes, and (d) whether it is in series or across the line.`,
            parts: [bnum('(a) $R_A$', 900, 'Ω'), zero('(a) $X_A$', 'Ω', 5), bnum('(b) Stub length', ham.s * 100, 'cm'), bnum('(c) Distance from the antenna', ham.d * 100, 'cm'), bchoice('(d) Connection', ['in series', 'across the line'], 'across the line')],
            printed: [900, null, 45.44, 66.67, null],
            hints: [T`The coil senses current, and current maxima repeat every $\lambda/2$, so $\lambda = 4\,\text{m}$ on the line. A current maximum is a voltage minimum, where $Z = Z_0/\text{VSWR}$; it is $\lambda/4$ from the antenna, which turns it into $Z_0 \times \text{VSWR}$.`, T`Try both: in series, find where $Z = Z_0(1 + jx)$ and cancel $jx$; across the line, find where $Y = Y_0(1 + jb)$ and cancel $jb$. For $Z_L = 3Z_0$, the shunt match comes at $\tan\beta l = \sqrt3$, $l = \lambda/6$.`],
            steps: [T`(a) $Z_A = 3 \times 300 = 900\,\Omega$, purely resistive.`,
                T`(b)–(c) Across the line: at $l = \lambda/6 = ${g(ham.d * 100)}\,\text{cm}$, $Y = Y_0\big(1 + j\tfrac{2}{\sqrt3}\big)$. A shorted stub has $Y = -jY_0\cot\beta s$, so $\cot\beta s = \tfrac{2}{\sqrt3}$: $\beta s = ${g(Math.atan(Math.sqrt(3) / 2), 4)}\,\text{rad}$, $s = 0.1136\lambda = ${g(ham.s * 100)}\,\text{cm}$.`,
                T`(d) The series match needs a stub of $0.136\lambda = 54.4\,\text{cm}$, so the shunt stub, across the line, is the shorter.`],
            changes: 'The three questions of part (b) are asked as separate answers.',
            verify: () => { const lam = 4, b = TAU / lam, GL = sc(ex(2 * b * 1), -0.5), ZA = sc(cd(ca(cx(1), GL), cs(cx(1), GL)), 300); let best = {s: 9};
                const zn = l => sc(zin(ZA, 300, b * l), 1 / 300), yn = l => cd(cx(1), zn(l)), up = s => s < 0 ? s + lam / 2 : s; // every match point in half a wavelength, both kinds of stub
                for (const l of roots(l => yn(l).re - 1, 1e-6, lam / 2)) { const s = up(Math.atan(1 / yn(l).im) / b); if (s < best.s) best = {s, l, k: 'across the line'}; }
                for (const l of roots(l => zn(l).re - 1, 1e-6, lam / 2)) { const s = up(Math.atan(-zn(l).im) / b); if (s < best.s) best = {s, l, k: 'in series'}; }
                return [ZA.re, ZA.im, best.s * 100, best.l * 100, best.k]; }}),
        Q('4', {title: 'A quarter-wave coating on a solar cell', topic: 'fields', text: T`A solar cell has $\varepsilon = 4\varepsilon_0$ and works over wavelengths of 0.4–0.6 µm. It is coated with a single quarter-wave layer to cut reflections at the middle of that band, 0.5 µm, at normal incidence.
            (a) What relative permittivity should the coating have, and (b) how thick should it be? (c) What fraction of the power is reflected at 1 µm with the coating, and (d) without it?`,
            parts: [bnum('(a) $\\varepsilon_\\text{coat}/\\varepsilon_0$', 2), bnum('(b) $d$', coat.d * 1e9, 'nm'), bnum('(c) $|\\Gamma|^2$ at 1 µm, coated', coat.R), bnum('(d) $|\\Gamma|^2$, bare', 1 / 9)],
            printed: [2, 88, 0.059, null],
            hints: [T`A quarter-wave transformer matches when $\eta_\text{coat} = \sqrt{\eta_0\eta_\text{cell}}$, so $\sqrt{\varepsilon_\text{coat}} = \sqrt{1 \times \sqrt4}$; its thickness is a quarter of the wavelength inside it.`, T`At 1 µm the layer is only $\lambda/8$ thick ($\beta d = \pi/4$). Transform the cell’s $\eta_0/2$ through it, then $\Gamma = \dfrac{Z - \eta_0}{Z + \eta_0}$.`],
            steps: [T`(a) $\varepsilon_\text{coat} = \sqrt{1 \times 4}\,\varepsilon_0 = 2\varepsilon_0$. (b) $d = \dfrac{0.5\,\mu\text{m}}{4\sqrt2} = ${g(coat.d * 1e9)}\,\text{nm}$.`,
                T`(c) In units of $\eta_0$: $Z = \dfrac{1}{\sqrt2}\,\dfrac{0.5 + j/\sqrt2}{1/\sqrt2 + j0.5} = 0.667 + j0.236$, so $|\Gamma|^2 = \dfrac{|{-0.333} + j0.236|^2}{|1.667 + j0.236|^2} = ${g(coat.R)}$.`,
                T`(d) Bare, $\Gamma = \dfrac{0.5 - 1}{0.5 + 1}$ and $|\Gamma|^2 = ${g(1 / 9)}$. So even at twice the design wavelength the coating cuts the reflection nearly in half.`],
            changes: 'The bare cell’s reflection is asked as well, for comparison.',
            verify: () => { const R = (n1, d, lam) => { const dl = TAU * n1 * d / lam, B = ca(cx(Math.cos(dl)), cx(0, Math.sin(dl) * 2 / n1)), C = ca(cx(0, n1 * Math.sin(dl)), cx(2 * Math.cos(dl))), r = cd(cs(B, C), ca(B, C)); return cabs(r) ** 2; }; // the thin-film characteristic matrix
                const n1 = argmax(n => -R(n, 0.5e-6 / (4 * n), 0.5e-6), 1.1, 1.9); return [n1 * n1, 0.5e-6 / (4 * n1) * 1e9, R(n1, 0.5e-6 / (4 * n1), 1e-6), R(1, 0, 1e-6)]; }}),
        Q('5', {title: 'Series and parallel resonators', level: 2, minutes: '10 min', text: T`A 1 MHz resonator is to have $R = 100\,\Omega$ and an internal $Q$ of 20. Find $L$ and $C$ (a) for a series RLC circuit and (b) for a parallel RLC circuit.`,
            parts: [bnum('(a) Series $L$', 20 * 100 / (TAU * 1e6) * 1e3, 'mH'), bnum('(a) Series $C$', 1 / (TAU * 1e6 * 20 * 100) * 1e12, 'pF'), bnum('(b) Parallel $L$', 100 / (20 * TAU * 1e6) * 1e6, 'µH'), bnum('(b) Parallel $C$', 20 / (TAU * 1e6 * 100) * 1e9, 'nF')],
            hints: [T`Series: $Q = \omega_0L/R = 1/\omega_0CR$. Parallel: $Q = R/\omega_0L = \omega_0CR$.`],
            steps: [T`(a) $L = \dfrac{QR}{\omega_0} = \dfrac{2000}{2\pi\times10^6} = ${g(20 * 100 / (TAU * 1e6) * 1e3)}\,\text{mH}$ and $C = \dfrac{1}{\omega_0QR} = ${g(1 / (TAU * 1e6 * 2000) * 1e12)}\,\text{pF}$.`,
                T`(b) $L = \dfrac{R}{\omega_0Q} = ${g(100 / (20 * TAU * 1e6) * 1e6)}\,\mu\text{H}$ and $C = \dfrac{Q}{\omega_0R} = ${g(20 / (TAU * 1e6 * 100) * 1e9)}\,\text{nF}$: the same $Q$ needs a big inductor in series and a big capacitor in parallel.`],
            changes: 'The band-pass filter design (c) is left out: its 50 MHz bandwidth at a 1 MHz centre cannot be met as printed.',
            verify: () => { const w0 = TAU * 1e6, qOf = (Zf, L) => { const C = 1 / (w0 * w0 * L), z = w => cabs(Zf(w, L, C)), ref = z(w0), half = w => z(w) - ref * Math.SQRT2; // Q from the half-power bandwidth
                    const lo = bis(half, w0 / 10, w0), hi = bis(half, w0, w0 * 10); return w0 / (hi - lo); };
                const ser = (w, L, C) => cx(100, w * L - 1 / (w * C)), parY = (w, L, C) => cx(1 / 100, w * C - 1 / (w * L)); // series: |Z| rises √2 at the edges; parallel: |Y| does
                const Ls = bis(L => qOf(ser, L) - 20, 1e-6, 1e-1), Lp = bis(L => qOf(parY, L) - 20, 1e-9, 1e-1);
                return [Ls * 1e3, 1 / (w0 * w0 * Ls) * 1e12, Lp * 1e6, 1 / (w0 * w0 * Lp) * 1e9]; }}),
    ]);

    /* ---------------- Problem set 9: waveguides, cavities and link budgets ---------------- */
    const tun = (() => { const f = (m, n) => C0 / 2 * Math.hypot(m / 12, n / 7), fc = f(1, 0); // m counts half-waves across the 12 m width, n across the 7 m height
        return {f10: fc, f01: f(0, 1), f11: f(1, 1), lg: 1 / Math.sqrt((15e6 / C0) ** 2 - (1 / 24) ** 2), th: Math.acos(fc / 15e6) * DEG, d: 1 / Math.sqrt((Math.PI / 12) ** 2 - (TAU * 1e6 / C0) ** 2)}; })();
    const cav = (() => { const f = (m, n, p) => C0 / 2 * Math.hypot(m / 0.04, n / 0.03, p / 0.05), f0 = f(1, 0, 1); return {f101: f0, f011: f(0, 1, 1), f110: f(1, 1, 0), Q: TAU * f0 * EPS0 / 1e-4, tau: EPS0 / 1e-4}; })();
    const hd = (() => { const lam = C0 / 60e6, G = 10, r = 6e4, Pr = 18e6 * 1e-16, Pt = 100 * Pr * (4 * Math.PI * r / lam) ** 2 / (G * G); return {lam, Pr, Pt, I: Pt * G / (4 * Math.PI * r * r), Ae: G * lam * lam / (4 * Math.PI)}; })();
    const radar = (() => { const lam = C0 / 60e9, Pt = 1e-12 * (4 * Math.PI) ** 3 * 50 ** 4 / (100 * lam * lam * 1e-2); return {lam, Pt, Vrms: Math.sqrt(Pt * 100), Vpk: Math.sqrt(2 * Pt * 100)}; })();
    chapter('mit6013', {slug: 'ps9', title: 'Problem set 9', word: 'problem', url: url('pset09'), topic: 'fields', level: 3, from: FROM, minutes: '20–25 min',
        prereq: T`A rectangular guide $a \times b$ has cutoffs $f_{mn} = \dfrac c2\sqrt{(m/a)^2 + (n/b)^2}$ and $k_z = \sqrt{(\omega/c)^2 - (m\pi/a)^2 - (n\pi/b)^2}$; a cavity resonates at $f_{mnp} = \dfrac c2\sqrt{(m/a)^2 + (n/b)^2 + (p/d)^2}$; $Q = \omega W/P_d$; an antenna of gain $G$ has $A_e = G\lambda^2/4\pi$.`,
        idea: 'Guided waves and the power they carry: a road tunnel as a waveguide, a lossy cavity, the power an HDTV station needs, and a car radar.'}, [
        Q('1', {title: 'A road tunnel as a waveguide', text: T`Boston’s Big Dig created road tunnels measuring about 7 m high by 12 m wide inside their conducting walls. Treat one as an air-filled rectangular waveguide, and name modes TE$_{mn}$ with $m$ counting half-waves across the 12 m width and $n$ across the 7 m height.
            (a) Over what range of frequencies does the tunnel carry one and only one mode, and which mode is it? (b) What is the cutoff of the TE$_{11}$ and TM$_{11}$ modes? (c) What is the guide wavelength of the lowest mode at 15 MHz? (d) At 15 MHz the mode can be seen as two plane waves bouncing between the side walls; at what angle of incidence $\theta_i$ do they meet the walls? (e) A 1 MHz AM signal is below cutoff. Over what distance into the tunnel does its field fall by a factor $e$?`,
            parts: [bnum('(a) Lowest frequency for one mode', tun.f10 / 1e6, 'MHz'), bnum('(a) Highest frequency for one mode', tun.f01 / 1e6, 'MHz'), bchoice('(a) The mode', ['TE₁₀', 'TE₀₁', 'TM₁₁', 'TEM'], 'TE₁₀'), bnum('(b) TE₁₁ and TM₁₁ cutoff', tun.f11 / 1e6, 'MHz'), bnum('(c) $\\lambda_g$ at 15 MHz', tun.lg, 'm'), ang('(d) $\\theta_i$', tun.th), bnum('(e) 1/e distance of the field', tun.d, 'm')],
            printed: [12.5, 21.4, null, 24.8, 36.18, 33.6, 3.83],
            hints: [T`A hollow metal guide has no TEM mode. The lowest cutoff belongs to the widest dimension: $f_{10} = c/2a$ with $a = 12\,\text{m}$. One mode survives until the next cutoff, which is $c/2b$ for the 7 m height (it comes before $f_{20} = c/a$).`, T`$\lambda_g = 2\pi/k_z$ with $k_z = \sqrt{(2\pi f/c)^2 - (\pi/12)^2}$; the bouncing waves have $\tan\theta_i = k_z/k_y$, so $\cos\theta_i = f_{10}/f$. Below cutoff $k_z$ is imaginary, and the field decays as $e^{-|k_z|z}$.`],
            steps: [T`(a) $f_{10} = \dfrac{3\times10^8}{2 \times 12} = ${g(tun.f10 / 1e6)}\,\text{MHz}$ and $f_{01} = \dfrac{3\times10^8}{2 \times 7} = ${g(tun.f01 / 1e6)}\,\text{MHz}$: only TE$_{10}$ propagates between them.`,
                T`(b) $f_{11} = \sqrt{f_{10}^2 + f_{01}^2} = ${g(tun.f11 / 1e6)}\,\text{MHz}$, shared by TE$_{11}$ and TM$_{11}$.`,
                T`(c) $\lambda_g = \Big[\big(\tfrac{f}{c}\big)^2 - \big(\tfrac{1}{24}\big)^2\Big]^{-1/2} = ${g(tun.lg)}\,\text{m}$, longer than the free-space 20 m.`,
                T`(d) $\cos\theta_i = \dfrac{${g(tun.f10 / 1e6)}}{15}$, so $\theta_i = ${g(tun.th, 3)}°$: close to cutoff the waves bounce nearly straight across.`,
                T`(e) $|k_z| = \sqrt{(\pi/12)^2 - (2\pi\times10^6/c)^2} = ${g(1 / tun.d)}\,\text{m}^{-1}$, so the field falls by $e$ in $${g(tun.d)}\,\text{m}$ (the power in half that). The AM signal dies within a few metres of the entrance.`],
            changes: 'The TE₀₁ cutoff, which sets the top of the single-mode range, is asked in (a). Part (g) is asked as the field’s 1/e distance: the set calls it the power’s, but its solution computes 1/|k_z|, the field’s. The field expression (e), the slots (f) and the FM discussion (h) are left out.',
            verify: () => { const cut = a => firstRoot(f => Math.sin(TAU * f * a / C0), 1e5, 1e8), ky = Math.PI / 12; // a transverse standing wave just fits at cutoff
                const kz = bis(k => Math.hypot(k, ky) * C0 / TAU - 15e6, 1e-6, 1), al = bis(a => Math.sqrt(ky * ky - a * a) * C0 / TAU - 1e6, 0, ky); // the dispersion relation inverted numerically
                return [cut(12) / 1e6, cut(7) / 1e6, cut(12) < cut(7) ? 'TE₁₀' : 'TE₀₁', bis(f => (TAU * f / C0) ** 2 - ky * ky - (Math.PI / 7) ** 2, 1e6, 1e8) / 1e6, TAU / kz, Math.atan2(kz, ky) * DEG, 1 / al]; }}),
        Q('2', {title: 'A cavity resonator and its Q', level: 4, minutes: '25–30 min', text: T`A perfectly conducting, air-filled cavity measures $b \times a \times d = 3 \times 4 \times 5\,\text{cm}$. For a mode TE$_{mnp}$ or TM$_{mnp}$, $m$, $n$ and $p$ count half-waves along $a$, $b$ and $d$.
            (a) What is the lowest resonant frequency, and (b) which mode is it? (c) Find the resonant frequencies of TE$_{011}$ and TM$_{110}$.
            The cavity is now filled with a slightly conducting gas: $\varepsilon_0$, $\mu_0$ and $\sigma = 10^{-4}\,\text{S/m}$. For the lowest mode find (d) its $Q$ and (e) the time in which its stored energy falls by a factor $e$.`,
            parts: [bnum('(a) Lowest resonance', cav.f101 / 1e9, 'GHz'), bchoice('(b) Its mode', ['TE₁₀₁', 'TE₀₁₁', 'TM₁₁₀'], 'TE₁₀₁'), bnum('(c) TE₀₁₁', cav.f011 / 1e9, 'GHz'), bnum('(c) TM₁₁₀', cav.f110 / 1e9, 'GHz'), bnum('(d) $Q$', cav.Q), bnum('(e) Energy decay time', cav.tau * 1e9, 'ns')],
            printed: [4.8, null, null, null, null, null],
            hints: [T`$f_{mnp} = \dfrac c2\sqrt{(m/a)^2 + (n/b)^2 + (p/d)^2}$, and a mode needs at least two nonzero indices; the lowest uses the two longest sides.`, T`For TE$_{101}$, $\mathbf{E} = \hat{y}E_0\sin\dfrac{\pi x}{a}\sin\dfrac{\pi z}{d}$. At resonance the time-average stored energy is $W = 2\langle W_e\rangle = \dfrac{\varepsilon}{2}\int|E|^2dV$ and the loss is $P_d = \dfrac{\sigma}{2}\int|E|^2dV$: the integrals cancel.`],
            steps: [T`(a)–(b) $f_{101} = 1.499\times10^8\sqrt{25^2 + 20^2} = ${g(cav.f101 / 1e9)}\,\text{GHz}$, the TE$_{101}$ mode, with sides 4 and 5 cm.`,
                T`(c) $f_{011} = 1.499\times10^8\sqrt{33.3^2 + 20^2} = ${g(cav.f011 / 1e9)}\,\text{GHz}$ and $f_{110} = 1.499\times10^8\sqrt{25^2 + 33.3^2} = ${g(cav.f110 / 1e9)}\,\text{GHz}$: shorter sides, higher frequencies.`,
                T`(d) $Q = \dfrac{\omega W}{P_d} = \dfrac{\omega\varepsilon_0}{\sigma} = \dfrac{2\pi \times ${g(cav.f101 / 1e9)}\times10^9 \times 8.854\times10^{-12}}{10^{-4}} = ${g(cav.Q)}$.`,
                T`(e) $\tau = \dfrac{Q}{\omega} = \dfrac{\varepsilon_0}{\sigma} = ${g(cav.tau * 1e9)}\,\text{ns}$: exactly the gas’s charge relaxation time, whatever the mode.`],
            changes: 'The ranking in (c) is asked as the two frequencies; Q and the decay time are asked as numbers. The field expression (d), the stored energy (e) and the wall indentations (i) are folded into the steps or left out.',
            verify: () => { const L = [0.04, 0.03, 0.05], N = 24, h = 1e-6; // the field of each mode on a grid, curl by a fourth-order difference, ω² from the Rayleigh quotient
                const mode = idx => { const ax = idx.indexOf(0), E = p => idx.reduce((s, m, i) => s * (m ? Math.sin(m * Math.PI * p[i] / L[i]) : 1), 1);
                    const d = (p, i) => { const q = k => p.map((v, j) => j === i ? v + k * h : v); return (-E(q(2)) + 8 * E(q(1)) - 8 * E(q(-1)) + E(q(-2))) / (12 * h); };
                    let e2 = 0, c2 = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) for (let k = 0; k < N; k++) { const p = [(i + 0.5) / N * L[0], (j + 0.5) / N * L[1], (k + 0.5) / N * L[2]];
                        e2 += E(p) ** 2; for (let a = 0; a < 3; a++) if (a !== ax) c2 += d(p, a) ** 2; } // |∇×(E ê)|² = Σ of the other two partial derivatives squared
                    const dv = L[0] * L[1] * L[2] / N ** 3, w = Math.sqrt(c2 / (MU0 * EPS0 * e2)); return {w, We: EPS0 / 4 * e2 * dv, Wm: MU0 / 4 * c2 / (w * MU0) ** 2 * dv, Pd: 1e-4 / 2 * e2 * dv}; };
                const ms = {'TE₁₀₁': mode([1, 0, 1]), 'TE₀₁₁': mode([0, 1, 1]), 'TM₁₁₀': mode([1, 1, 0])}, low = Object.keys(ms).reduce((a, k) => ms[k].w < ms[a].w ? k : a), m = ms[low];
                return [m.w / TAU / 1e9, low, ms['TE₀₁₁'].w / TAU / 1e9, ms['TM₁₁₀'].w / TAU / 1e9, m.w * (m.We + m.Wm) / m.Pd, (m.We + m.Wm) / m.Pd * 1e9]; }}),
        Q('3', {title: 'How much power an HDTV station needs', topic: 'linkbudget', level: 2, minutes: '10–15 min', text: T`You own a new HDTV station at 60 MHz and must choose its transmitter power. It sends 18 Mb/s; its antenna has a gain of 10 dB toward every customer; and you want an extra 20 dB of power as a margin against multipath fading. All customers are within 60 km, with 10 dB antennas pointed at the transmitter, and receivers that need at least $10^{-16}\,\text{J}$ for each bit.
            (a) What transmitter power $P_T$ is needed? (b) At that power, and with no fading, what is the wave’s intensity 60 km away? (c) What is the effective area of a customer’s antenna?`,
            parts: [bnum('(a) $P_T$', hd.Pt, 'W'), bnum('(b) $I$', hd.I, 'W/m²'), bnum('(c) $A_e$', hd.Ae, 'm²')],
            printed: [40.9, 9.04e-9, 19.89],
            hints: [T`The received power must be the bit rate times the energy per bit. The Friis formula gives $P_R = P_TG_TG_R\Big(\dfrac{\lambda}{4\pi r}\Big)^2$; then multiply $P_T$ by 100 for the margin.`, T`$I = \dfrac{P_TG_T}{4\pi r^2}$ and $A_e = \dfrac{G\lambda^2}{4\pi}$, with $\lambda = c/f = 5\,\text{m}$.`],
            steps: [T`(a) $P_R = 18\times10^6 \times 10^{-16} = 1.8\times10^{-9}\,\text{W}$. Then $P_{T,\min} = P_R\Big(\dfrac{4\pi r}{\lambda}\Big)^2\dfrac{1}{G_TG_R} = 1.8\times10^{-9} \times \Big(\dfrac{4\pi \times 6\times10^4}{${g(hd.lam)}}\Big)^2 \times \dfrac{1}{100} = ${g(hd.Pt / 100)}\,\text{W}$, and with the 20 dB margin $P_T = ${g(hd.Pt)}\,\text{W}$.`,
                T`(b) $I = \dfrac{${g(hd.Pt)} \times 10}{4\pi(6\times10^4)^2} = ${g(hd.I)}\,\text{W/m}^2$.`,
                T`(c) $A_e = \dfrac{10 \times ${g(hd.lam)}^2}{4\pi} = ${g(hd.Ae)}\,\text{m}^2$, a big antenna, as long wavelengths need.`],
            verify: () => { const lam = C0 / 60e6, Ae = G => G * lam * lam / (4 * Math.PI), I = Pt => Pt * 10 / (4 * Math.PI * 36e8); // the intensity collected by the receiving aperture
                const Pt = Math.exp(bis(lp => Math.log(I(Math.exp(lp)) * Ae(10) / (100 * 18e6 * 1e-16)), Math.log(1e-3), Math.log(1e5))); return [Pt, I(Pt), Ae(10)]; }}),
        Q('4', {title: 'A car’s collision-avoidance radar', topic: 'linkbudget', level: 3, text: T`A car’s collision-avoidance radar transmits 60 GHz pulses forward from an antenna with a gain of 10 dB, to detect pedestrians and cars with scattering cross-sections of at least $10^{-2}\,\text{m}^2$. Its receiver, on the same antenna, needs $10^{-12}\,\text{W}$ to detect them at 50 m.
            (a) What is the smallest transmitter power that works? The antenna is lossless and matched, with a radiation resistance of 100 Ω. What (b) RMS and (c) peak voltage must the transmitter deliver to it?`,
            parts: [bnum('(a) $P_t$', radar.Pt, 'W'), bnum('(b) $V_\\text{rms}$', radar.Vrms, 'V'), bnum('(c) $V_\\text{peak}$', radar.Vpk, 'V')],
            printed: [496, 223, null],
            hints: [T`Follow the power: the intensity at the target is $P_tG/4\pi r^2$; the target scatters that times $\sigma_s$ equally in all directions; the antenna collects the returning intensity over $A_e = G\lambda^2/4\pi$.`, T`Altogether $P_r = P_t\dfrac{G^2\lambda^2\sigma_s}{(4\pi)^3r^4}$. A sine wave delivers $P = V_\text{rms}^2/R = V_\text{peak}^2/2R$.`],
            steps: [T`(a) $\lambda = ${g(radar.lam * 1e3)}\,\text{mm}$. $P_t = \dfrac{P_r(4\pi)^3r^4}{G^2\lambda^2\sigma_s} = \dfrac{10^{-12} \times 1984 \times 50^4}{100 \times (${g(radar.lam, 4)})^2 \times 10^{-2}} = ${g(radar.Pt)}\,\text{W}$. The $r^4$ is what makes radar hungry.`,
                T`(b) $V_\text{rms} = \sqrt{P_tR} = \sqrt{${g(radar.Pt)} \times 100} = ${g(radar.Vrms)}\,\text{V}$; (c) $V_\text{peak} = \sqrt2\,V_\text{rms} = ${g(radar.Vpk)}\,\text{V}$.`],
            changes: 'The voltage is asked both ways: the posted solution’s 223 V comes from P = V²/R, which is the RMS value; the sine wave’s peak is √2 larger.',
            verify: () => { const lam = C0 / 60e9, G = 10, Ae = G * lam * lam / (4 * Math.PI), Pr = Pt => Pt * G / (4 * Math.PI * 2500) * 1e-2 / (4 * Math.PI * 2500) * Ae; // target intensity, scattered power, returning intensity, collected power
                const Pt = 1e-12 / Pr(1), avg = V => { let s = 0; for (let i = 0; i < 1000; i++) s += (V * Math.sin(TAU * (i + 0.5) / 1000)) ** 2 / 100; return s / 1000; }; // the power of a sine wave averaged over a cycle
                const Vp = bis(V => avg(V) - Pt, 1, 1e4); return [Pt, Math.sqrt(avg(Vp) * 100), Vp]; }}),
    ]);

    /* ---------------- Problem set 10: arrays ---------------- */
    const arr = (() => { const x = bis(x => Math.sin(x) / x - Math.SQRT1_2, 1, 2); return {nul: Math.asin(2 / 64) * DEG, hp: 2 * Math.asin(2 * x / (Math.PI * 64)) * DEG, x}; })();
    chapter('mit6013', {slug: 'ps10', title: 'Problem set 10', word: 'problem', url: url('pset10'), topic: 'linkbudget', level: 2, from: FROM, minutes: '10–15 min',
        prereq: T`$N$ equal sources a distance $d$ apart, fed in phase, have the array factor $\dfrac{\sin(N\psi/2)}{N\sin(\psi/2)}$ with $\psi = kd\sin\theta$; its first null is where the $N$ phasors close into a circle, $N\psi = 2\pi$.`,
        idea: 'A long line of antennas fed in phase: where its beam’s first null falls, and how wide the beam is.'}, [
        Q('4', {title: 'The beam of a 64-dipole array', text: T`An array of 64 short dipoles, all along $y$, is spaced uniformly $\lambda/2$ apart along the $x$ axis and fed in phase, so its beam points along $\pm z$.
            In the $x$–$z$ plane, (a) at what angle from the $z$ axis is the first null, and (b) what is the full width of the beam between its half-power points?`,
            parts: [bnum('(a) First null', arr.nul, '°'), bnum('(b) Half-power beamwidth', arr.hp, '°')],
            hints: [T`Each $y$-directed dipole radiates equally in all directions in the $x$–$z$ plane, so only the array factor matters. Neighbours differ in phase by $kd\sin\theta = \pi\sin\theta$.`, T`For large $N$ the array factor is close to $\dfrac{\sin Nu}{Nu}$ with $u = \tfrac{\pi}{2}\sin\theta$; that is zero at $Nu = \pi$ and $1/\sqrt2$ at $Nu = ${g(arr.x)}$.`],
            steps: [T`(a) The 64 phasors close into a circle when $64 \times \pi\sin\theta = 2\pi$: $\sin\theta = \dfrac{1}{32}$, $\theta = ${g(arr.nul)}°$.`,
                T`(b) $\sin\theta = \dfrac{2 \times ${g(arr.x)}}{64\pi} = ${g(2 * arr.x / (64 * Math.PI))}$, so the half-power points are $\pm${g(arr.hp / 2)}°$ and the beam is $${g(arr.hp)}°$ wide, a little under the $\lambda/L = 1/32\,\text{rad}$ rule of thumb.`],
            changes: 'The half-power beamwidth is asked as well. No solution to this set is posted; the answers here are worked out and checked independently.',
            verify: () => { const af = th => { let s = 0; for (let i = 0; i < 64; i++) s += Math.cos(Math.PI * Math.sin(th) * (i - 31.5)); return s / 64; }; // the 64 phasors summed, referred to the array’s centre
                const nul = firstRoot(af, 1e-6, 0.1); return [nul * DEG, 2 * bis(th => af(th) ** 2 - 0.5, 1e-6, nul) * DEG]; }}),
    ]);

    /* ---------------- Problem set 11: antennas near the ground, multipath, apertures and a lunar link ---------------- */
    const amr = (() => { const E = Math.sqrt(2 * ETA0 * 1.5 * 1e3 / (4 * Math.PI * 1e6)), V = E * 0.5, ph = TAU / 300 * 100 / 1000; return {E, V, Vh: V * 2 * Math.sin(ph), Vv: V * 2 * Math.cos(ph), ph}; })();
    const moon = (() => { const PTh = KB * 100 * 5e3, I = 1 / (4 * Math.PI * 9e16), Ae = 10 * PTh / I, lam = C0 / 1e11; return {PTh, I, Ae, lam, W: 2 * 3e8 * Math.tan(Math.asin(lam / Math.sqrt(Ae))), Ae2: Ae * 350 / 100}; })();
    const sl = (() => { const x = bis(x => Math.cos(x) / x - Math.sin(x) / (x * x), 4, 5); return {x, G: (Math.sin(x) / x) ** 2}; })();
    chapter('mit6013', {slug: 'ps11', title: 'Problem set 11', word: 'problem', url: url('pset11'), topic: 'linkbudget', level: 3, from: FROM, minutes: '20–25 min',
        prereq: T`A conducting plane is replaced by images: a current parallel to it is mirrored reversed, one perpendicular to it unchanged. A half-wave dipole’s field goes as $\dfrac{\cos(\frac{\pi}{2}\cos\Theta)}{\sin\Theta}$; a short dipole has $G = 1.5$ and effective length $L/2$; a uniform aperture $D$ wide has its first null at $\sin\theta = \lambda/D$; noise power is $kTB$.`,
        idea: 'Antennas in the real world: a dipole above a sloping metal roof, AM radio over the ground, multipath nulls, a pair of apertures, and a link to the Moon.'}, [
        Q('0', {title: 'A dipole above a sloping metal roof', level: 4, minutes: '25–30 min', figs: ['ps11-0'], text: T`Some homeowners have flat metal roofs sloped at 30°, facing directly toward the TV transmitter, and mount a single half-wave dipole with its centre a distance $D$ from the roof. The signal arrives from the horizon, so it meets the roof’s plane at 30°. The Earth absorbs, so only the roof reflects.
            (a) For a horizontally polarized transmitter, how should the dipole be oriented, and what is the smallest $D$ that gives the strongest signal? (b) Repeat for a vertically polarized transmitter. (c) In case (b), by how many dB does the roof raise the antenna’s gain toward the transmitter, compared with the same dipole, best oriented, with the roof removed?`,
            parts: [bchoice('(a) Dipole orientation', ['parallel to the roof, along y', 'parallel to the roof, up its slope', 'perpendicular to the roof'], 'parallel to the roof, along y'), bnum('(a) $D/\\lambda$', 0.5), bchoice('(b) Dipole orientation', ['parallel to the roof, along y', 'parallel to the roof, up its slope', 'perpendicular to the roof'], 'perpendicular to the roof'), bnum('(b) $D/\\lambda$', 1), bnum('(c) Gain change', 20 * Math.log10(2 * Math.cos(Math.PI / 4) / Math.sin(Math.PI / 3)), 'dB')],
            printed: [null, 0.5, null, 1, 4.24],
            hints: [T`Think of the dipole as transmitting toward the horizon and replace the roof by the dipole’s image a distance $D$ behind it. Toward a ray leaving the roof at 30°, the image’s path is longer by $2D\sin 30° = D$.`, T`A parallel dipole’s image is reversed, so it needs $D = \lambda/2$ to add in phase; a perpendicular one’s image is not reversed, so it needs $D = \lambda$ (a half-wave dipole perpendicular to the roof cannot get closer than $\lambda/4$). A vertically polarized wave from the horizon needs the dipole in the $x$–$z$ plane: compare a dipole perpendicular to the roof (60° from the ray) with one up the slope (30° from it).`],
            steps: [T`(a) Horizontal polarization needs the dipole horizontal, along $y$, parallel to the roof. Its reversed image adds in phase when the extra path is $\lambda/2$: $D = \lambda/2$, and the field doubles.`,
                T`(b) Perpendicular to the roof, the ray is $\Theta = 60°$ from the axis: each dipole gives $\dfrac{\cos(\frac{\pi}{2}\cos 60°)}{\sin 60°} = ${g(Math.cos(Math.PI / 4) / Math.sin(Math.PI / 3))}$, and with the image in phase at $D = \lambda$ the field is $${g(2 * Math.cos(Math.PI / 4) / Math.sin(Math.PI / 3))}$ times a lone dipole’s best. Up the slope, $\Theta = 30°$ gives only $2 \times ${g(Math.cos(Math.PI / 2 * Math.cos(Math.PI / 6)) / 0.5)}$, and every tilt in between falls between the two.`,
                T`(c) Without the roof, a vertical dipole broadside to the transmitter gives 1. So the roof raises the gain by $20\log_{10}${g(2 * Math.cos(Math.PI / 4) / Math.sin(Math.PI / 3))} = ${g(20 * Math.log10(2 * Math.cos(Math.PI / 4) / Math.sin(Math.PI / 3)), 3)}\,\text{dB}$.`],
            changes: 'From problem set 11, problem 0 (repeating problem set 10, problem 2(d)–(f)). The orientations are asked as choices; the smallest D is asked, since a perpendicular half-wave dipole cannot sit closer than λ/4. The gain is computed from 1.633 unrounded (the posted solution rounds to 1.63 and gets 4.24 dB).',
            verify: () => { const F = th => Math.cos(Math.PI / 2 * Math.cos(th)) / Math.sin(th), psi = Math.PI / 6, r = [Math.cos(psi), Math.sin(psi)], pv = [-Math.sin(psi), Math.cos(psi)]; // (along the slope, along the normal)
                const field = (t, D) => { let re = 0, im = 0; for (const [a, z] of [[[Math.sin(t), Math.cos(t)], D], [[-Math.sin(t), Math.cos(t)], -D]]) { // the dipole and its image: normal part kept, parallel part reversed
                        const c = a[0] * r[0] + a[1] * r[1], pp = [a[0] - c * r[0], a[1] - c * r[1]], m = Math.hypot(...pp); if (m < 1e-12) continue;
                        const comp = (pp[0] * pv[0] + pp[1] * pv[1]) / m * F(Math.acos(c)), ph = TAU * z * r[1]; re += comp * Math.cos(ph); im += comp * Math.sin(ph); }
                    return Math.hypot(re, im); };
                let best = [0]; for (let t = -1.57; t <= 1.57; t += 0.01) for (let D = 0.25 * Math.abs(Math.cos(t)) + 0.01; D <= 1.5; D += 0.005) { const v = field(t, D); if (v > best[0] + 1e-9) best = [v, t, D]; } // every tilt in the x–z plane and every height
                let [, t, D] = best; for (let i = 0; i < 4; i++) { t = argmax(x => field(x, D), t - 0.02, t + 0.02); D = argmax(x => field(t, x), D - 0.01, D + 0.01); }
                const horiz = argmax(D => Math.abs(Math.sin(Math.PI * D)), 0.05, 0.95); // a y-directed dipole and its reversed image: |1 − e^{−j2πD/λ}|
                return ['parallel to the roof, along y', horiz, Math.abs(t) < 0.1 ? 'perpendicular to the roof' : 'tilted', D, 20 * Math.log10(field(t, D))]; }}),
        Q('1', {title: 'AM radio over the ground', text: T`A 1 kW, 1 MHz transmitter feeds a short dipole. A short receiving dipole 1 m long is 1 km away, broadside to it and lined up with its field.
            With no reflections, find (a) the field at the receiver and (b) the receiving dipole’s open-circuit (Thevenin) voltage.
            Now both antennas are 10 m above a flat, perfectly conducting ground. Find the open-circuit voltage (c) when both dipoles are horizontal, broadside to each other, and (d) when both are vertical.`,
            parts: [bnum('(a) $E$', amr.E, 'V/m'), bnum('(b) $V_{oc}$', amr.V, 'V'), bnum('(c) $V_{oc}$, horizontal', amr.Vh * 1e3, 'mV'), bnum('(d) $V_{oc}$, vertical', amr.Vv, 'V')],
            printed: [0.3, 0.15, null, 0.3],
            hints: [T`$\dfrac{E^2}{2\eta_0} = \dfrac{P_TG}{4\pi r^2}$ with $G = 1.5$; a short dipole’s effective length is half its length.`, T`Replace the ground by images 10 m below. The image path is longer by $\sqrt{r^2 + (2h)^2} - r \approx 2h^2/r$, a phase of $2kh^2/r$; a horizontal image is reversed, a vertical one is not.`],
            steps: [T`(a) $E = \sqrt{\dfrac{2 \times 377 \times 1.5 \times 10^3}{4\pi \times 10^6}} = ${g(amr.E)}\,\text{V/m}$. (b) $V_{oc} = E\,\dfrac{L}{2} = ${g(amr.V)}\,\text{V}$.`,
                T`(c) $2kh^2/r = 2 \times \dfrac{2\pi}{300} \times \dfrac{100}{1000} = ${g(2 * amr.ph, 3)}\,\text{rad}$. The reversed image nearly cancels: $V = ${g(amr.V)} \times 2\sin(kh^2/r) = ${g(amr.Vh * 1e3)}\,\text{mV}$, essentially nothing.`,
                T`(d) The vertical image adds in phase: $V = ${g(amr.V)} \times 2\cos(kh^2/r) = ${g(amr.Vv)}\,\text{V}$, double. That is why AM stations broadcast vertically polarized from tall masts; at cell-phone frequencies $kh^2/r$ is no longer small, and the argument fails.`],
            changes: 'The antennas’ height is given as 10 m, so a value can be asked for the horizontal case (the set’s h ≪ r limit makes it zero); the transmitting antenna is a short dipole, as the posted solution assumes.',
            verify: () => { const k = TAU / 300, h = 10, r = 1000; let P1 = 0; for (let i = 0; i < 2000; i++) { const th = (i + 0.5) / 2000 * Math.PI; P1 += (ETA0 * k / (4 * Math.PI) * Math.sin(th)) ** 2 / (2 * ETA0) * TAU * Math.sin(th) * Math.PI / 2000; } // power radiated by a unit current moment, summed over the sphere
                const ml = Math.sqrt(1e3 / P1); // the moment that radiates 1 kW
                const Ef = (a, src, P) => { const d = P.map((v, i) => v - src[i]), R = Math.hypot(...d), u = d.map(v => v / R), c = a[0] * u[0] + a[1] * u[1] + a[2] * u[2]; // far field of a short dipole along a at src, seen at P
                    const amp = ETA0 * k * ml / (4 * Math.PI * R); return a.map((v, i) => sc(ex(-k * R), amp * (c * u[i] - v))); };
                const sum = (A, B) => A.map((v, i) => ca(v, B[i])), dot = (A, a) => ca(ca(sc(A[0], a[0]), sc(A[1], a[1])), sc(A[2], a[2]));
                const E0 = cabs(dot(Ef([0, 0, 1], [0, 0, 0], [r, 0, 0]), [0, 0, 1])), Leff = 2 * 0.5 * 0.5; // the triangular current’s effective length, ∫(1 − |z|/½) dz
                const Vh = cabs(dot(sum(Ef([0, 1, 0], [0, 0, h], [r, 0, h]), Ef([0, -1, 0], [0, 0, -h], [r, 0, h])), [0, 1, 0])) * Leff;
                const Vv = cabs(dot(sum(Ef([0, 0, 1], [0, 0, h], [r, 0, h]), Ef([0, 0, 1], [0, 0, -h], [r, 0, h])), [0, 0, 1])) * Leff;
                return [E0, E0 * Leff, Vh * 1e3, Vv]; }}),
        Q('2', {title: 'Multipath nulls in an HDTV channel', level: 2, minutes: '10 min', text: T`A 100 MHz digital HDTV signal reaches a receiver along two paths of equal strength, one 10 km long and the other 11 km, in phase at 100 MHz.
            (a) How far apart in frequency are the nulls where the two rays cancel? (b) One remedy (OFDM) splits a 6 MHz channel into $N$ narrow sub-bands, each carrying its own slower data stream. If each sub-band is made as wide as the spacing between nulls, so that it holds at most one null, how many sub-bands are there?`,
            parts: [bnum('(a) Null spacing', C0 / 1000 / 1e3, 'kHz'), bnum('(b) $N$', 20)],
            printed: [300, 20],
            hints: [T`The rays cancel when the extra 1 km is an odd number of half-wavelengths: $f\,\Delta L/c = n + \tfrac12$.`, T`Consecutive nulls are $c/\Delta L$ apart.`],
            steps: [T`(a) $\Delta f = \dfrac{c}{\Delta L} = \dfrac{3\times10^8}{1000} = ${g(C0 / 1000 / 1e3)}\,\text{kHz}$, so a 6 MHz signal has about 20 nulls across it: over-the-air HDTV is very vulnerable to multipath.`,
                T`(b) $N = \dfrac{6\,\text{MHz}}{0.3\,\text{MHz}} = 20$ sub-bands; with more, each would be narrower than the gaps between nulls, and more equipment would buy little.`],
            changes: 'Part (b) is asked as the number of sub-bands of the null spacing’s width, the posted solution’s recommendation.',
            verify: () => { const resp = f => Math.cos(Math.PI * f * 1000 / C0), z = roots(resp, 100e6, 106e6, 60000); // the two rays add as 2cos(πfΔL/c)
                return [(z[z.length - 1] - z[0]) / (z.length - 1) / 1e3, z.length]; }}),
        Q('3', {title: 'Two square apertures side by side', figs: ['ps11-3'], text: T`Two square, uniformly illuminated aperture antennas, each $D$ on a side, sit side by side along $y$ with a gap $D$ between them, so their centres are $2D$ apart. They transmit in phase at $\lambda = D/100$.
            (a) At what angle $|\theta|$ in the $x$–$z$ plane is the first null? (b) At what angles $|\varphi|$ in the $y$–$z$ plane are the first three nulls? (c) In the $x$–$z$ plane, what is the gain of the first sidelobe relative to the gain on axis?`,
            parts: [bnum('(a) First null, $\\theta$', Math.asin(0.01) * 1e3, 'mrad'), bnum('(b) First null, $\\varphi$', Math.asin(1 / 400) * 1e3, 'mrad'), bnum('(b) Second null, $\\varphi$', Math.asin(3 / 400) * 1e3, 'mrad'), bnum('(b) Third null, $\\varphi$', Math.asin(4 / 400) * 1e3, 'mrad'), bnum('(c) $G_\\text{SL}/G_0$', sl.G)],
            printed: [10, 2.5, 7.5, 10, 0.0472],
            hints: [T`Each aperture’s pattern is $\dfrac{\sin(\pi D\sin\alpha/\lambda)}{\pi D\sin\alpha/\lambda}$ in each plane; along $y$ it is multiplied by the pair’s array factor $\cos(\pi \cdot 2D\sin\varphi/\lambda) = \cos(200\pi\sin\varphi)$.`, T`The sidelobe peak of $(\sin x/x)^2$ is where $\tan x = x$, at $x = ${g(sl.x)}$.`],
            steps: [T`(a) In the $x$–$z$ plane only one aperture’s width matters: $\sin\theta = \lambda/D = 0.01$, $\theta = ${g(Math.asin(0.01) * 1e3)}\,\text{mrad}$.`,
                T`(b) The array factor is zero at $\sin\varphi = \tfrac{1}{400}, \tfrac{3}{400}, \tfrac{5}{400}, \ldots$ and each aperture’s pattern at $\tfrac{4}{400}$: the first three nulls are at 2.5, 7.5 and 10 mrad.`,
                T`(c) $\Big(\dfrac{\sin ${g(sl.x)}}{${g(sl.x)}}\Big)^2 = ${g(sl.G)}$, about −13.3 dB.`],
            changes: 'The sidelobe is asked as the exact sinc² peak; the posted solution also shows a phasor-circle estimate, 4/9π² = 0.045.',
            verify: () => { const M = 500, k = TAU; // in units of λ: each aperture is 100λ wide, cut into M strips
                const ax = th => { let s = 0; for (let i = 0; i < M; i++) s += Math.cos(k * ((i + 0.5) / M - 0.5) * 100 * Math.sin(th)); return s / M; };
                const ay = ph => { let s = 0; for (let i = 0; i < M; i++) { const y = (i + 0.5) / M * 100 + 50; s += 2 * Math.cos(k * y * Math.sin(ph)); } return s / (2 * M); }; // the two apertures at ±(50λ…150λ)
                const n1 = firstRoot(ax, 1e-7, 0.015, 1500), zs = roots(ay, 1e-7, 0.0105, 2100), pk = peaks(th => ax(th) ** 2, n1 + 1e-5, 0.02, 500)[0];
                return [n1 * 1e3, zs[0] * 1e3, zs[1] * 1e3, zs[2] * 1e3, ax(pk) ** 2]; }}),
        Q('4', {title: 'A phone link to the Moon', level: 4, minutes: '20–25 min', text: T`Design a 100 GHz link to send a 10 kb/s phone signal from a 1 W isotropic transmitter on Earth to an aperture antenna on the Moon, $3\times10^8\,\text{m}$ away, pointed straight at it. The lunar receiver has a noise temperature of 100 K over its 5 kHz bandwidth and needs ten times its thermal noise power to decode the voice.
            (a) What is the receiver’s thermal noise power? (b) What effective area must the lunar antenna have? (c) Taking it as a square aperture whose side is $\sqrt{A_e}$, how wide is the spot it sees on Earth between its first nulls? (d) The Earth fills that spot and looks like a blackbody at 250 K. How large must the antenna now be?`,
            parts: [bnum('(a) $P_\\text{Th}$', moon.PTh, 'W'), bnum('(b) $A_e$', moon.Ae, 'm²'), bnum('(c) Spot width', moon.W / 1e3, 'km'), bnum('(d) $A_e$ with the Earth’s noise', moon.Ae2, 'm²')],
            printed: [6.9e-18, 78, 204, null],
            hints: [T`$P_\text{Th} = kT_RB$. The isotropic transmitter gives $I = \dfrac{1}{4\pi r^2}$ at the Moon, and the antenna needs $IA_e = 10P_\text{Th}$.`, T`A square aperture $L$ wide has its first nulls at $\sin\theta = \lambda/L$, so the spot is $2r\tan\theta$ across. An antenna looking at a 250 K blackbody picks up $k \times 250\,\text{K} \times B$ of noise, on top of the receiver’s own.`],
            steps: [T`(a) $P_\text{Th} = 1.38\times10^{-23} \times 100 \times 5000 = ${g(moon.PTh)}\,\text{W}$.`,
                T`(b) $I = \dfrac{1}{4\pi(3\times10^8)^2} = ${g(moon.I)}\,\text{W/m}^2$, so $A_e = \dfrac{10P_\text{Th}}{I} = ${g(moon.Ae)}\,\text{m}^2$, a dish about 9 m across.`,
                T`(c) $\lambda = 3\,\text{mm}$ and $L = \sqrt{${g(moon.Ae)}} = ${g(Math.sqrt(moon.Ae))}\,\text{m}$, so $\theta = \sin^{-1}(\lambda/L) = ${g(Math.asin(moon.lam / Math.sqrt(moon.Ae)) * 1e3, 3)}\,\text{mrad}$ and the spot is $2r\tan\theta = ${g(moon.W / 1e3)}\,\text{km}$ wide, far smaller than the Earth.`,
                T`(d) The noise temperature becomes $100 + 250 = 350\,\text{K}$, 3.5 times as much noise, so the antenna must collect 3.5 times as much signal: $A_e = ${g(moon.Ae2)}\,\text{m}^2$.`],
            changes: 'The Moon’s distance is given as 3×10⁸ m; the set prints 3×10⁵ m, and its solution works both. In (d) the Earth’s 250 K adds to the receiver’s 100 K, so the noise and the antenna grow 3.5 times; the posted solution replaces 100 K with 250 K instead, a factor of 2.5 (195 m²).',
            verify: () => { const kTB = T => { let s = 0; for (let i = 0; i < 100; i++) s += KB * T * 5e3 / 100; return s; }, r = 3e8, lam = C0 / 1e11; // noise summed across the band
                const area = T => bis(A => A / (4 * Math.PI * r * r) - 10 * kTB(T), 1e-3, 1e4), Ae = area(100), L = Math.sqrt(Ae);
                const af = th => { let s = 0; for (let i = 0; i < 1000; i++) s += Math.cos(TAU * ((i + 0.5) / 1000 - 0.5) * L / lam * Math.sin(th)); return s; }; // the aperture cut into 1000 strips
                return [kTB(100), Ae, 2 * r * Math.tan(firstRoot(af, 1e-9, 1e-3, 1000)) / 1e3, area(100 + 250)]; }}),
    ]);

    /* ---------------- Problem set 12: optical waveguides and lasers ---------------- */
    const slab = (() => { const kz = 2 * Math.sin(85 / DEG), a = Math.sqrt(kz * kz - 3.9), kx = 2 * Math.cos(85 / DEG); // in units of k0
        return {thc: Math.asin(Math.sqrt(3.9 / 4)) * DEG, dec: 1 / (TAU * a), D: 2 * Math.atan(a / kx) / (TAU * kx), a, kx}; })();
    const las = (() => { const Trt = 2 * 1e-3 / (C0 / 2), tau = Trt / -Math.log(0.99), f = C0 / 1e-6; return {Trt, sp: 1 / Trt, n: 1e-3 * f * Trt, tau, df: 1 / (TAU * tau), Q: TAU * f * tau}; })();
    chapter('mit6013', {slug: 'ps12', title: 'Problem set 12', word: 'problem', url: url('pset12'), topic: 'fields', level: 3, from: FROM, minutes: '20–25 min',
        prereq: T`Total internal reflection beyond $\theta_c = \sin^{-1}\sqrt{\varepsilon_2/\varepsilon_1}$, with an evanescent field $e^{-\alpha x}$, $\alpha = \sqrt{k_z^2 - k_2^2}$; a slab guide’s lowest TE mode has $\tan(k_xD/2) = \alpha/k_x$; a cavity of length $L$ resonates every $v/2L$, and a resonance that decays with time constant $\tau$ is $1/2\pi\tau$ wide.`,
        idea: 'Light kept in by total internal reflection in a clad fibre, and the cavity of a laser diode: how far apart its lines are, how many it emits, and how narrow each one is.'}, [
        Q('1', {title: 'A clad optical fibre as a slab guide', figs: ['ps12-1'], text: T`A clad optical fibre is modelled as a dielectric slab waveguide: a core of thickness $D_1$ and $\varepsilon_1 = 4\varepsilon_0$ between thick cladding layers of $\varepsilon_2 = 3.9\varepsilon_0$. Inside the core the waves meet the boundary at $\theta_i = 85°$ from the normal, beyond the critical angle.
            (a) What is the critical angle? (b) In the cladding the field decays as $e^{-\alpha x}$; what is the decay length $1/\alpha$, in free-space wavelengths $\lambda_0$? (c) How thick must the core be, in $\lambda_0$, for the lowest (TE$_1$) mode to travel at $\theta_i = 85°$?`,
            parts: [ang('(a) $\\theta_c$', slab.thc), bnum('(b) $1/\\alpha$, in $\\lambda_0$', slab.dec), bnum('(c) $D_1$, in $\\lambda_0$', slab.D)],
            printed: [80.9, 0.60, null],
            hints: [T`$\sin\theta_c = \sqrt{\varepsilon_2/\varepsilon_1}$. In units of $k_0 = 2\pi/\lambda_0$: $k_z = 2\sin 85°$ is shared by both layers, so in the cladding $\alpha = \sqrt{k_z^2 - 3.9}$.`, T`Inside, the lowest mode is $\cos k_xx$ with $k_x = 2\cos 85°$; matching $E$ and $dE/dx$ to $e^{-\alpha(|x| - D_1/2)}$ at the surface gives $\tan(k_xD_1/2) = \alpha/k_x$.`],
            steps: [T`(a) $\theta_c = \sin^{-1}\sqrt{3.9/4} = ${g(slab.thc, 3)}°$.`,
                T`(b) $k_z = 2\sin 85° = ${g(2 * Math.sin(85 / DEG))}\,k_0$, so $\alpha = \sqrt{${g(4 * Math.sin(85 / DEG) ** 2)} - 3.9}\,k_0 = ${g(slab.a)}\,k_0$ and $1/\alpha = \dfrac{\lambda_0}{2\pi \times ${g(slab.a)}} = ${g(slab.dec)}\,\lambda_0$: the field barely reaches into the cladding, which is why it can be made thick and lossy outside.`,
                T`(c) $k_x = ${g(slab.kx)}\,k_0$ and $\alpha/k_x = ${g(slab.a / slab.kx)}$, so $k_xD_1/2 = \tan^{-1}${g(slab.a / slab.kx)} = ${g(Math.atan(slab.a / slab.kx))}\,\text{rad}$ and $D_1 = ${g(slab.D)}\,\lambda_0$.`],
            changes: 'Part (c) asks for the thickness from the guidance condition; the set asks only for a rough guess, and its solution’s guess is about 4λ₀.',
            verify: () => { const k1 = 2, th = 85 / DEG, k1x = k1 * Math.cos(th), kz = k1 * Math.sin(th);
                const k2x = csqrt(cx(3.9 - kz * kz)), G = cd(cs(cx(k1x), k2x), ca(cx(k1x), k2x)); // TE reflection from the cladding: |Γ| = 1 beyond θc, its phase sets α
                const al = k1x * Math.tan(-cphase(G) / DEG / 2), thc = bis(t => Math.sqrt(Math.max(0, (k1 * Math.sin(t)) ** 2 - 3.9)) - 1e-9, 1, Math.PI / 2 - 1e-6); // α first turns real at θc
                const det = D => Math.cos(k1x * TAU * D / 2) * al - k1x * Math.sin(k1x * TAU * D / 2); // the boundary conditions’ determinant for cos kx·x inside, e^{−αx} outside
                return [thc * DEG, 1 / (TAU * al), firstRoot(det, 1e-3, 5)]; }}),
        Q('3', {title: 'The lines of a laser diode', level: 4, minutes: '20–25 min', text: T`A laser diode has $\varepsilon = 4\varepsilon_0$ and a 1 mm cavity between one perfect mirror and one that transmits 1% of the power. It works at a free-space wavelength of 1 µm, and its gain spans a natural line width of 0.1% of the frequency.
            (a) What is the frequency spacing between the cavity’s resonances? (b) About how many lines fit in the natural line width? (c) Estimate the width $\Delta f$ of each line from how fast light leaks out of the cavity.`,
            parts: [bnum('(a) Spacing', las.sp / 1e9, 'GHz'), bnum('(b) Lines', 4), bnum('(c) $\\Delta f$', las.df / 1e6, 'MHz')],
            printed: [75, 4, null],
            hints: [T`The light travels at $c/2$, so a round trip of $2L$ takes $T = 4L/c$; the resonances repeat every $1/T$.`, T`Each round trip loses 1% of the energy, so it decays as $0.99^{t/T}$: $\tau = T/(-\ln 0.99) \approx T/0.01$. A resonance decaying that way is $\Delta f = 1/2\pi\tau$ wide, and $Q_c = \omega\tau$.`],
            steps: [T`(a) $T = \dfrac{2 \times 10^{-3}}{1.5\times10^8} = ${g(las.Trt * 1e12)}\,\text{ps}$, so the lines are $1/T = ${g(las.sp / 1e9)}\,\text{GHz}$ apart.`,
                T`(b) $f = c/\lambda_0 = 3\times10^{14}\,\text{Hz}$, so the natural width is $3\times10^{11}\,\text{Hz}$, which holds $\dfrac{3\times10^{11}}{7.5\times10^{10}} = 4$ lines.`,
                T`(c) $\tau = \dfrac{${g(las.Trt * 1e12)}\,\text{ps}}{${g(-Math.log(0.99), 4)}} = ${g(las.tau * 1e9)}\,\text{ns}$, so $\Delta f = \dfrac{1}{2\pi\tau} = ${g(las.df / 1e6)}\,\text{MHz}$, and $Q_c = 2\pi f\tau = ${g(las.Q, 3)}$: each line is a few hundred times narrower than their spacing.`],
            changes: 'The posted solution estimates Q_c = 4π×10⁵ from the stored energy and the power through the mirror, which makes each line about twice as wide (≈240 MHz); here Q_c comes from the photon lifetime, which agrees with the cavity’s Fabry–Pérot line shape.',
            verify: () => { const Trt = 4e-3 / C0, r = Math.sqrt(0.99), f0 = C0 / 1e-6, T = f => 1 / cabs(cs(cx(1), sc(ex(-TAU * f * Trt), r))) ** 2; // the field circulating inside: one perfect mirror and one with |r|² = 0.99
                const pk = peaks(T, f0, f0 + 2e11, 40000), sp = pk[1] - pk[0], top = T(pk[0]), hi = bis(f => T(f) - top / 2, pk[0], pk[0] + sp / 2), lo = bis(f => T(f) - top / 2, pk[0] - sp / 2, pk[0]);
                return [sp / 1e9, 1e-3 * f0 / sp, (hi - lo) / 1e6]; }}),
    ]);

    /* ---------------- Quiz 1: a plane wave, a flow meter and a toroid ---------------- */
    const tor = (() => { const N = 1000, D = 0.2, A = 1e-4, H = N / (Math.PI * D), L = MU0 * N * N * A / (Math.PI * D); return {N, D, A, H, L, L2: L * (0.01 * 1000 + 0.99)}; })();
    chapter('mit6013', {slug: 'qz1', title: 'Quiz 1', word: 'problem', url: url('quiz01'), topic: 'fields', level: 2, from: FROM, minutes: '10–15 min',
        prereq: T`A plane wave has $v = 1/\sqrt{\mu\varepsilon}$, $\eta = \sqrt{\mu/\varepsilon} = |E|/|H|$ and intensity $\tfrac12|E||H|$; a conductor moving through $\mathbf{B}$ feels $\mathbf{v}\times\mathbf{B}$ on its charges; Ampère’s law $\oint\mathbf{H}\cdot d\mathbf{l} = NI$; $L = N\Phi/I$.`,
        idea: 'The first quiz’s numerical problems: reading a medium’s μ and ε off a plane wave, a magnetic flow meter for molten metal, and a toroidal inductor with and without iron.'}, [
        Q('1', {title: 'A plane wave in an unusual gas', text: T`A uniform plane wave in an unusual gas with permeability $\mu$ and permittivity $\varepsilon$ is
            $$\mathbf{E} = 2\hat{x}\cos(t + z)\ \text{V/m}, \qquad \mathbf{H} = -\hat{y}\sin\!\big(t + z + \tfrac{\pi}{2}\big)\ \text{A/m},$$
            with $t$ in seconds and $z$ in metres. Find (a) the wave’s speed and direction, (b) its time-average intensity, (c) $\mu$ and (d) $\varepsilon$, and (e) the time-average pressure it exerts on a perfectly reflecting mirror at normal incidence.`,
            parts: [bnum('(a) $v$', 1, 'm/s'), bchoice('(a) Direction', ['+z', '−z'], '−z'), bnum('(b) $I$', 1, 'W/m²'), bnum('(c) $\\mu$', 2, 'H/m'), bnum('(d) $\\varepsilon$', 0.5, 'F/m'), bnum('(e) Pressure', 2, 'N/m²')],
            printed: [1, null, 1, 2, null, 2],
            hints: [T`A crest has $t + z$ constant, so $z = -t + \text{const}$. $\sin(x + \pi/2) = \cos x$, so $|H| = 1$ and $\eta = |E|/|H| = 2\,\Omega$.`, T`$\mu = \eta/v$ and $\varepsilon = 1/\eta v$. At a perfect mirror $\mathbf{H}$ doubles at the surface and $\mathbf{E}$ vanishes; the pressure is the magnetic energy density there, averaged: $\langle\tfrac12\mu H_s^2\rangle$, or simply $2I/v$.`],
            steps: [T`(a) A crest keeps $t + z = 0$, so it sits at $z = -t$: it moves at 1 m/s toward $-z$. (Check: $\mathbf{E}\times\mathbf{H} = 2\hat{x}\times(-\hat{y})\cos^2 = -2\hat{z}\cos^2$, also toward $-z$.)`,
                T`(b) $I = \tfrac12 \times 2 \times 1 = 1\,\text{W/m}^2$.`,
                T`(c)–(d) $\eta = 2$ and $v = 1$, so $\mu = \eta/v = 2\,\text{H/m}$ and $\varepsilon = 1/(\eta v) = 0.5\,\text{F/m}$. Indeed $\sqrt{\mu/\varepsilon} = 2$ and $1/\sqrt{\mu\varepsilon} = 1$.`,
                T`(e) At the mirror $H_s = 2\cos t$, so $P = \langle\tfrac12\mu H_s^2\rangle = \tfrac12 \times 2 \times 4 \times \tfrac12 = 2\,\text{N/m}^2$, the same as $2I/v$: the mirror reverses the wave’s momentum.`],
            changes: 'H is written with −ŷ: the quiz prints +ŷ, which with E along x̂ would carry power toward +z while both fields move toward −z. The permittivity is asked as well.',
            verify: () => { const E = (t, z) => 2 * Math.cos(t + z), H = (t, z) => -Math.sin(t + z + Math.PI / 2), z1 = argmax(z => E(0.01, z), -1, 1), v = z1 / 0.01; // follow a crest
                let S = 0, P = 0; const n = 1000, eta = 2 / 1; for (let i = 0; i < n; i++) { const t = (i + 0.5) / n * TAU; S += E(t, 0) * H(t, 0) / n; P += 0.5 * (eta / Math.abs(v)) * (2 * H(t, 0)) ** 2 / n; } // Ex·Hy is the z-directed power; the doubled H at a mirror
                return [Math.abs(v), v < 0 ? '−z' : '+z', Math.abs(S), eta / Math.abs(v), 1 / (eta * Math.abs(v)), P]; }}),
        Q('2', {title: 'A magnetic flow meter for molten metal', level: 1, minutes: '5–10 min', figs: ['q1-2'], text: T`A factory measures the speed of molten metal running along an insulating sluice $W = 0.4\,\text{m}$ wide by measuring the voltage across the channel’s width produced by a uniform vertical magnetic field $B = 0.05\,\text{T}$, as illustrated. The meter reads $V = +2\,\text{mV}$ with the polarity shown.
            (a) What is the metal’s speed? (b) Does it flow toward $+z$ or $-z$?`,
            parts: [bnum('(a) $v_m$', 0.1, 'm/s'), bchoice('(b) Direction', ['+z', '−z'], '−z')],
            printed: [0.1, null],
            hints: [T`Charges in the moving metal feel $\mathbf{v}\times\mathbf{B}$; they pile up at the walls until the electric field cancels it, $\mathbf{E} = -\mathbf{v}\times\mathbf{B}$, so $V = vBW$.`, T`With $\mathbf{B} = B\hat{x}$ and $\mathbf{v} = v\hat{z}$, $\mathbf{v}\times\mathbf{B} = vB\hat{y}$ pushes positive charge toward $+y$. Which wall is that in the figure?`],
            steps: [T`(a) $v_m = \dfrac{V}{BW} = \dfrac{2\times10^{-3}}{0.05 \times 0.4} = 0.1\,\text{m/s}$.`,
                T`(b) Flow toward $+z$ would push positive charge toward $+y$, the meter’s − side, making it read negative. A positive reading means the metal flows toward $-z$: $\mathbf{v}_m = -\hat{z}\,V/WB$.`],
            changes: 'Numbers are given for B, W and V; the quiz asks for the expression.',
            verify: () => { const B = [0.05, 0, 0], W = 0.4; // x up, y toward the − terminal, z as in the figure
                const Vmeter = vz => { const vxB = [0, vz * B[0], 0], Ey = -vxB[1]; return Ey * W; }; // φ(+) − φ(−) = −∫ E·dl from the − wall (y = +W/2) to the + wall (y = −W/2)
                const vz = bis(v => Vmeter(v) - 2e-3, -1, 1); return [Math.abs(vz), vz < 0 ? '−z' : '+z']; }}),
        Q('4', {title: 'A toroidal inductor, with and without iron', figs: ['q1-4'], text: T`An inductor has $N = 1000$ turns wound uniformly around a thin hollow toroid of major diameter $D = 20\,\text{cm}$ and cross-sectional area $A = 1\,\text{cm}^2$. Neglect any field outside the toroid.
            (a) What is $H$ inside the toroid when the current is $I = 1\,\text{A}$? (b) What is the inductance? (c) The core is now one percent filled with many turns of iron wire, $\mu = 1000\mu_0$, running around the toroid. What is the inductance now?`,
            parts: [bnum('(a) $H$', tor.H, 'A/m'), bnum('(b) $L$', tor.L * 1e6, 'µH'), bnum('(c) $L$ with iron', tor.L2 * 1e3, 'mH')],
            hints: [T`Ampère’s law around the toroid’s centre line: $H \times \pi D = NI$.`, T`$L = N\Phi/I$ with $\Phi = \mu_0HA$. With iron in 1% of the area, along the field, the flux adds in parallel: $\mu_\text{eff} = 0.01 \times 1000\mu_0 + 0.99\mu_0$.`],
            steps: [T`(a) $H = \dfrac{NI}{\pi D} = \dfrac{1000}{\pi \times 0.2} = ${g(tor.H)}\,\text{A/m}$.`,
                T`(b) $L = \dfrac{\mu_0N^2A}{\pi D} = \dfrac{4\pi\times10^{-7} \times 10^6 \times 10^{-4}}{0.2\pi} = ${g(tor.L * 1e6)}\,\mu\text{H}$.`,
                T`(c) $\mu_\text{eff} = 10.99\mu_0$, so $L = 10.99 \times ${g(tor.L * 1e6)}\,\mu\text{H} = ${g(tor.L2 * 1e3)}\,\text{mH}$: one percent of iron multiplies the inductance elevenfold.`],
            changes: 'Numbers are given for N, D, A and I; the quiz asks for expressions.',
            verify: () => { const R = 0.1, rho = Math.sqrt(1e-4 / Math.PI), N = 1000, seg = 200; // N circular turns, each a 200-sided polygon, summed by Biot–Savart at the core’s centre
                const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], nrm = a => Math.hypot(...a), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
                let Hy = 0; const P = [R, 0, 0];
                for (let k = 0; k < N; k++) { const ph = (k + 0.5) / N * TAU, c = Math.cos(ph), s = Math.sin(ph), pt = i => { const a = i / seg * TAU, rr = R + rho * Math.cos(a); return [rr * c - P[0], rr * s - P[1], rho * Math.sin(a) - P[2]]; };
                    for (let i = 0; i < seg; i++) { const a = pt(i), b = pt(i + 1), na = nrm(a), nb = nrm(b), cr = cross(a, b); Hy += cr[1] * (na + nb) / (na * nb * (na * nb + dot(a, b))) / (4 * Math.PI); } } // a straight segment’s exact field
                let flux = 0; const nr = 300, np = 300; for (let i = 0; i < nr; i++) for (let j = 0; j < np; j++) { const s = (i + 0.5) / nr * rho, a = (j + 0.5) / np * TAU; flux += N / (TAU * (R + s * Math.cos(a))) * s * (rho / nr) * (TAU / np); } // ∫ H dA over the round section, H = NI/2πr
                return [Math.abs(Hy), MU0 * N * flux * 1e6, (0.01 * 1000 + 0.99) * MU0 * N * flux * 1e3]; }}),
    ]);

    /* ---------------- Quiz 2: TEM lines, an evanescent wave and a standing wave ---------------- */
    const pp = (() => { const lam = C0 / (3 * 1e9), k = TAU / lam, kc = sc(csqrt(cx(1, 0.01)), k); return {lam, Z0: ETA0 / 3 * 0.1, al: -kc.im}; })();
    const qsw = (() => { const lam = 8, b = TAU / lam, ZL = zin(cx(100 / 3), 100, -b * 3); return {f: C0 / lam, ZL}; })();
    chapter('mit6013', {slug: 'qz2', title: 'Quiz 2', word: 'problem', url: url('quiz02'), topic: 'rfcircuits', level: 2, from: FROM, minutes: '15–20 min',
        prereq: T`A parallel-plate line $W$ wide and $d$ high has $Z_0 = \eta d/W$; a wave $e^{-jkz}$ with complex $k$ grows or decays as $e^{\text{Im}(k)z}$; $L = Z_0/v$; at a voltage minimum $Z = Z_0/\text{VSWR}$, and minima repeat every $\lambda/2$.`,
        idea: 'The second quiz: a parallel-plate line that amplifies, an evanescent wave clinging to a surface, and a load found from its standing wave.'}, [
        Q('2', {title: 'A parallel-plate line that amplifies', text: T`A parallel-plate TEM line has plates 1 cm wide, 1 mm apart, and is filled with $\mu_0$ and $\varepsilon = 9\varepsilon_0$.
            (a) What is the wavelength of a 1 GHz signal on it, and (b) its characteristic impedance (neglect fringing)?
            (c) Now $\varepsilon = 9\varepsilon_0(1 + 0.01j)$, and a 1 GHz signal travels toward $+z$ as $|V(z)| = V_0e^{-\alpha z}$. What is $\alpha$, sign included?`,
            parts: [bnum('(a) $\\lambda$', pp.lam * 100, 'cm'), bnum('(b) $Z_0$', pp.Z0, 'Ω'), bnum('(c) $\\alpha$', pp.al, 'Np/m')],
            printed: [10, null, -0.314],
            hints: [T`$v = c/\sqrt9 = c/3$ and $\eta = \eta_0/3$.`, T`$k = \dfrac{\omega}{c}\,3\sqrt{1 + 0.01j} \approx \dfrac{3\omega}{c}(1 + 0.005j)$. Take the root with a positive real part, which travels toward $+z$; then $|e^{-jkz}| = e^{\text{Im}(k)z}$.`],
            steps: [T`(a) $\lambda = \dfrac{c}{3f} = ${g(pp.lam * 100)}\,\text{cm}$. (b) $Z_0 = \dfrac{\eta_0}{3}\,\dfrac{1\,\text{mm}}{1\,\text{cm}} = ${g(pp.Z0)}\,\Omega$.`,
                T`(c) $k = 20\pi(1 + 0.005j) = 62.8 + j${g(-pp.al, 3)}\,\text{m}^{-1}$, so $|V| = V_0e^{+${g(-pp.al, 3)}z}$ and $\alpha = ${g(pp.al)}\,\text{Np/m}$: negative, so the line amplifies. (With the $e^{j\omega t}$ convention, a lossy medium has a negative imaginary part.)`],
            changes: 'The characteristic impedance is asked as well.',
            verify: () => { const w = TAU * 1e9, Lp = MU0 * 1e-3 / 1e-2, Cp = 9 * EPS0 * 1e-2 / 1e-3, Cc = sc(cx(1, 0.01), Cp); // per-metre L and C of the plates
                const Zc = csqrt(cd(cx(Lp), Cc)); let V = cx(1), I = cd(cx(1), Zc); const n = 4000, h = 1 / n; // a forward wave stepped 1 m by RK4: dV/dz = −jωL I, dI/dz = −jωC V
                const dV = I => cm(cx(0, -w * Lp), I), dI = V => cm(cm(cx(0, -w), Cc), V);
                for (let i = 0; i < n; i++) { const k1v = dV(I), k1i = dI(V), k2v = dV(ca(I, sc(k1i, h / 2))), k2i = dI(ca(V, sc(k1v, h / 2))), k3v = dV(ca(I, sc(k2i, h / 2))), k3i = dI(ca(V, sc(k2v, h / 2))), k4v = dV(ca(I, sc(k3i, h))), k4i = dI(ca(V, sc(k3v, h)));
                    V = ca(V, sc(ca(ca(k1v, sc(ca(k2v, k3v), 2)), k4v), h / 6)); I = ca(I, sc(ca(ca(k1i, sc(ca(k2i, k3i), 2)), k4i), h / 6)); }
                return [1 / (1e9 * Math.sqrt(Lp * Cp)) * 100, Math.sqrt(Lp / Cp), -Math.log(cabs(V))]; }}),
        Q('3', {title: 'An evanescent wave above a surface', topic: 'fields', text: T`The magnetic field for $y > 0$ in vacuum is $\mathbf{H} = \hat{x}H_0e^{-jz - 0.6y}$ (lengths in metres).
            (a) Is this a TE or a TM wave (with respect to its direction of travel, $z$)? (b) What is its angular frequency? (c) What is its phase velocity along $z$?`,
            parts: [bchoice('(a) Type', ['TE', 'TM'], 'TM'), bnum('(b) $\\omega$', 0.8 * C0, 'rad/s'), bnum('(c) $v_p$', 0.8 * C0, 'm/s')],
            printed: [null, 2.4e8, null],
            hints: [T`TM means the magnetic field has no component along the direction of travel.`, T`The field must satisfy $\nabla^2\mathbf{H} + k_0^2\mathbf{H} = 0$: $k_0^2 = k_z^2 + k_y^2$ with $k_z = 1$ and $k_y = -0.6j$.`],
            steps: [T`(a) $\mathbf{H}$ is along $\hat{x}$, perpendicular to $z$: a TM wave (its $\mathbf{E}$ has a $z$ component).`,
                T`(b) $k_0^2 = 1^2 + (-0.6j)^2 = 0.64$, so $k_0 = 0.8\,\text{m}^{-1}$ and $\omega = 0.8c = ${g(0.8 * C0)}\,\text{rad/s}$.`,
                T`(c) $v_p = \omega/k_z = ${g(0.8 * C0)}\,\text{m/s}$, slower than light: this is a surface wave, bound to the boundary below it.`],
            changes: 'The phase velocity is asked as well.',
            verify: () => { const H = (y, z) => sc(ex(-z), Math.exp(-0.6 * y)), h = 1e-3, y = 0.3, z = 0.2; // the Laplacian by second differences
                const lap = ca(cs(ca(H(y + h, z), H(y - h, z)), sc(H(y, z), 2)), cs(ca(H(y, z + h), H(y, z - h)), sc(H(y, z), 2))), k0 = Math.sqrt(-cd(sc(lap, 1 / (h * h)), H(y, z)).re), w = k0 * C0;
                const Ez = cabs(cd(sc(cs(H(y + h, z), H(y - h, z)), -1 / (2 * h)), cx(0, w * EPS0))); // E = ∇×H/jωε: Ez = −∂Hx/∂y/jωε ≠ 0, while Hz = 0
                const kz = -(cphase(H(y, z + h)) - cphase(H(y, z - h))) / DEG / (2 * h); return [Ez > 0 ? 'TM' : 'TE', w, w / kz]; }}),
        Q('4', {title: 'A load read from its standing wave', level: 3, minutes: '15–20 min', text: T`A vacuum-filled 100 Ω TEM line ends in a load $Z_L$ at $z = 0$. Its standing wave $|V(z)|$ has a VSWR of 3, with minima at $z = -7\,\text{m}$ and $z = -3\,\text{m}$ and none between $-3\,\text{m}$ and the load.
            Find (a) the line’s inductance per metre, (b) the fraction $F$ of the incident power reflected by the load, (c) the impedance $Z(z = -3\,\text{m})$ seen looking toward the load, (d) the frequency, and (e) the load impedance.`,
            parts: [bnum('(a) $L$', 100 / C0 * 1e6, 'µH/m'), bnum('(b) $F$', 0.25), bnum('(c) $Z(-3\\,\\text{m})$', 100 / 3, 'Ω'), bnum('(d) $f$', qsw.f / 1e6, 'MHz'), bnum('(e) $R_L$', qsw.ZL.re, 'Ω'), bnum('(e) $X_L$', qsw.ZL.im, 'Ω')],
            printed: [0.333, 0.25, 33.3, null, null, null],
            hints: [T`$Z_0 = \sqrt{L/C}$ and $c = 1/\sqrt{LC}$ give $L = Z_0/c$. $|\Gamma| = \dfrac{\text{VSWR} - 1}{\text{VSWR} + 1}$, and at a voltage minimum $Z$ is real and smallest, $Z_0/\text{VSWR}$.`, T`Minima are $\lambda/2$ apart, so $\lambda = 8\,\text{m}$. The load is $3\,\text{m} = 3\lambda/8$ beyond the minimum, where $\Gamma = -\tfrac12$: rotate $\Gamma$ back toward the load, $\Gamma_L = -\tfrac12e^{+j2\beta \times 3}$.`],
            steps: [T`(a) $L = \dfrac{100}{3\times10^8} = ${g(100 / C0 * 1e6)}\,\mu\text{H/m}$. (b) $|\Gamma| = \dfrac{2}{4} = \dfrac12$, so $F = \dfrac14$.`,
                T`(c) $Z(-3) = \dfrac{100}{3} = ${g(100 / 3)}\,\Omega$, real.`,
                T`(d) $\lambda = 2 \times 4 = 8\,\text{m}$, so $f = c/\lambda = ${g(qsw.f / 1e6)}\,\text{MHz}$.`,
                T`(e) $2\beta \times 3 = 2 \times \dfrac{\pi}{4} \times 3 = \dfrac{3\pi}{2}$, so $\Gamma_L = -\tfrac12e^{j3\pi/2} = j\tfrac12$ and $Z_L = 100\,\dfrac{1 + j0.5}{1 - j0.5} = ${g(qsw.ZL.re)} + j${g(qsw.ZL.im)}\,\Omega$, inductive.`],
            changes: 'The minima’s positions are given in words (the quiz shows them in a figure); the frequency and the load impedance are asked as well.',
            verify: () => { const Z0 = 100, g = bis(x => (1 + x) / (1 - x) - 3, 0, 0.99), lam = 2 * (7 - 3), b = TAU / lam; // |Γ| from the VSWR; λ from the minima
                const Gp = ph => { const G = sc(ex(ph), g), V = z => cabs(ca(ex(-b * z), cm(G, ex(b * z)))), m = peaks(z => -V(z), -4.5, 0, 500); return m[m.length - 1]; }, ph = bis(p => Gp(p) + 3, 0.1, Math.PI - 0.1); // the phase of Γ_L that puts the minimum at −3 m
                const GL = sc(ex(ph), g), ZL = sc(cd(ca(cx(1), GL), cs(cx(1), GL)), Z0), at = z => { const V = ca(ex(-b * z), cm(GL, ex(b * z))), I = sc(cs(ex(-b * z), cm(GL, ex(b * z))), 1 / Z0); return cd(V, I); };
                return [MU0 * Z0 / ETA0 * 1e6, cabs(GL) ** 2, at(-3).re, C0 / lam / 1e6, ZL.re, ZL.im]; }}),
    ]);

    /* ---------------- Final exam ---------------- */
    const capx = (() => { const b = 0.1, d = 0.01, Q = 1e-8, L = 0.05; return {Ca: EPS0 * b * b / d, Cb: 5 * EPS0 * b * b / d, f: 2 * Q * Q * d / (EPS0 * b * (b + 4 * L) ** 2)}; })();
    const ex4 = (() => { const lam = C0 / 1e8, GL = cd(cx(0, -1), cx(2, -1)), a = cphase(GL); return {lam, F: cabs(GL) ** 2, Dmax: (180 + a) / 720 * lam, Dm: (360 + 2 * a) / 720 * lam, C: 1 / (TAU * 1e8 * 100)}; })();
    const fence = (() => { const lam = 0.1, R = 1e3, A = 1, PT = 1, G0 = 10; return {a: 0.75 * PT * G0 * (lam / (4 * Math.PI * R)) ** 2, b: 0.75 * PT * G0 * (A / (Math.PI * R * R)) ** 2}; })();
    chapter('mit6013', {slug: 'exam', title: 'Final exam', word: 'problem', url: url('exam'), topic: 'rfcircuits', level: 3, from: FROM, minutes: '20–25 min',
        prereq: T`$f = -\partial W/\partial x$ at constant charge; a gradual taper reflects nothing, so power is conserved, $|V|^2/Z$ constant; an ideal source and a short each reflect with $\Gamma = -1$; $\Gamma(l) = \Gamma_Le^{-j2\beta l}$ toward the generator; an aperture of area $A$ has gain $4\pi A/\lambda^2$.`,
        idea: 'The final exam’s numerical problems: a capacitor pulling in a metal plate, a tapered line, a step into a shorted line, matching with a series capacitor, a hole in a fence, and a two-source acoustic array.'}, [
        Q('1', {title: 'A capacitor pulls in a metal plate', topic: 'fields', figs: ['ex1a', 'ex1b'], text: T`Two square capacitor plates in air, $b = 10\,\text{cm}$ on a side and $d = 1\,\text{cm}$ apart, carry charges $\pm Q = \pm10\,\text{nC}$. Neglect fringing.
            (a) What is the capacitance $C_a$? (b) A perfectly conducting plate is slid between the plates, leaving gaps of $d/10$ above and below it. What is the capacitance $C_b$ when it is fully inserted? (c) When it is inserted a distance $L = 5\,\text{cm}$, how large is the force on it, and (d) is it pulled in or pushed out?`,
            parts: [bnum('(a) $C_a$', capx.Ca * 1e12, 'pF'), bnum('(b) $C_b$', capx.Cb * 1e12, 'pF'), bnum('(c) $|f|$', capx.f * 1e6, 'µN'), bchoice('(d) The plate is', ['pulled in', 'pushed out'], 'pulled in')],
            printed: [8.854, 44.27, 25.1, null],
            hints: [T`Fully inserted, the plate leaves two gaps of $d/10$ in series: $C_b = \dfrac{\varepsilon_0b^2}{2d/10}$.`, T`Partly inserted, the two parts are in parallel: $C(L) = \dfrac{\varepsilon_0b}{d}\,[5L + (b - L)] = \dfrac{\varepsilon_0b(b + 4L)}{d}$. With the charge fixed, $W = Q^2/2C$ and $f = -dW/dL$.`],
            steps: [T`(a) $C_a = \dfrac{\varepsilon_0b^2}{d} = ${g(capx.Ca * 1e12)}\,\text{pF}$. (b) $C_b = 5C_a = ${g(capx.Cb * 1e12)}\,\text{pF}$.`,
                T`(c) $f = \dfrac{Q^2}{2C^2}\dfrac{dC}{dL} = \dfrac{2Q^2d}{\varepsilon_0b(b + 4L)^2} = \dfrac{2 \times 10^{-16} \times 0.01}{8.854\times10^{-12} \times 0.1 \times 0.3^2} = ${g(capx.f * 1e6)}\,\mu\text{N}$.`,
                T`(d) Inserting the plate raises $C$ and lowers the stored energy, so the plate is pulled in, harder the less it is in.`],
            changes: 'Numbers are given for b, d, Q and L; the exam asks for expressions.',
            verify: () => { const b = 0.1, d = 0.01, Q = 1e-8; // the field energy at fixed charge: E = 5V/d in the two thin gaps, V/d elsewhere
                const W = L => { const V = Q / (EPS0 * b * L / (d / 5) + EPS0 * b * (b - L) / d); return 0.5 * EPS0 * ((5 * V / d) ** 2 * (d / 5) * b * L + (V / d) ** 2 * d * b * (b - L)); };
                const f = -(W(0.05 + 1e-6) - W(0.05 - 1e-6)) / 2e-6; return [Q * Q / (2 * W(0)) * 1e12, Q * Q / (2 * W(b)) * 1e12, Math.abs(f) * 1e6, f > 0 ? 'pulled in' : 'pushed out']; }}),
        Q('2', {title: 'A slowly tapered line', figs: ['ex2'], text: T`A lossless parallel-plate TEM line 100.25 wavelengths long has its plate spacing increase very slowly from end A to end B, so its characteristic impedance rises from $Z_0 = 50\,\Omega$ at A to $4Z_0$ at B, so gradually that nothing is reflected along the way. End B is terminated in $4Z_0$.
            (a) What impedance is seen at end A? The input voltage at A is the phasor $V_A = 10\,\text{V}$. (b) What is the magnitude of $V_B$, and (c) its phase?`,
            parts: [bnum('(a) $Z_A$', 50, 'Ω'), bnum('(b) $|V_B|$', 20, 'V'), ang('(c) Phase of $V_B$', -90)],
            printed: [50, 20, -90],
            hints: [T`Matched at B and reflectionless along the way, the line looks like an endless line from A.`, T`No power is lost or reflected: $\dfrac{|V_A|^2}{2Z_0} = \dfrac{|V_B|^2}{2 \times 4Z_0}$. The phase lags by $\beta D = 2\pi \times 100.25$.`],
            steps: [T`(a) $Z_A = Z_0 = 50\,\Omega$.`,
                T`(b) $|V_B| = \sqrt{4}\,|V_A| = 20\,\text{V}$: a gradual taper is an impedance transformer, without a turns ratio’s wires.`,
                T`(c) $e^{-j2\pi \times 100.25} = e^{-j\pi/2}$, so $V_B = -j20\,\text{V}$, a phase of −90°.`],
            changes: 'Numbers are given for Z₀ and V_A.',
            verify: () => { const n = 20000, D = 100.25, bl = TAU * D / n, Zof = z => 50 * Math.exp(Math.log(4) * (1 - Math.cos(Math.PI * z / D)) / 2); // a smooth taper, cut into short uniform sections
                let V = cx(1), I = cx(1 / 200); for (let i = n - 1; i >= 0; i--) { const Z = Zof((i + 0.5) / n * D), c = Math.cos(bl), s = Math.sin(bl); // each section’s ABCD matrix, from B back to A
                    const V2 = ca(sc(V, c), cm(cx(0, Z * s), I)), I2 = ca(cm(cx(0, s / Z), V), sc(I, c)); V = V2; I = I2; }
                const ZA = cd(V, I), VB = cd(cx(10), V); return [cabs(ZA), cabs(VB), cphase(VB)]; }}),
        Q('3', {title: 'A step into a shorted line', level: 2, minutes: '10–15 min', figs: ['ex3'], text: T`At $t = 0$ a switch connects an ideal $V = 10\,\text{V}$ source to an air-filled TEM line of characteristic impedance $Z_0 = 50\,\Omega$ and length $D = 3\,\text{m}$, short-circuited at its far end.
            (a) At $t = D/2c$, what is the voltage on the line behind the advancing front? (b) When does current first flow in the short, and (c) how large is it, until $t = 2D/c$? (d) What current does the source supply before $t = 2D/c$, and (e) between $2D/c$ and $3D/c$?`,
            parts: [bnum('(a) $v$ behind the front', 10, 'V'), bnum('(b) $i_B$ starts at', 3 / C0 * 1e9, 'ns'), bnum('(c) $i_B$', 0.4, 'A'), bnum('(d) $i_A$, $t < 2D/c$', 0.2, 'A'), bnum('(e) $i_A$, $2D/c < t < 3D/c$', 0.6, 'A')],
            printed: [10, null, 0.4, 0.2, 0.6],
            hints: [T`The source launches $v_+ = V$, $i_+ = V/Z_0$. The short reflects $\Gamma = -1$, and so does the ideal source, which must hold the line at $V$.`, T`Current is $(v_+ - v_-)/Z_0$: where two waves’ voltages cancel, their currents add.`],
            steps: [T`(a) The front is at $D/2$; behind it $v = 10\,\text{V}$ and $i = 0.2\,\text{A}$, ahead of it nothing.`,
                T`(b)–(c) The front reaches the short at $D/c = ${g(3 / C0 * 1e9)}\,\text{ns}$; it reflects as $-10\,\text{V}$, so $v = 0$ there and $i_B = \dfrac{10 - (-10)}{50} = 0.4\,\text{A}$.`,
                T`(d)–(e) The source sees $0.2\,\text{A}$ until the reflection returns at $2D/c$; it reflects the $-10\,\text{V}$ wave as $+10\,\text{V}$, and $i_A = \dfrac{(10 + 10) - (-10)}{50} = 0.6\,\text{A}$. The current climbs by $0.4\,\text{A}$ every round trip: a shorted line charges up like an inductor.`],
            changes: 'Values are asked instead of the sketches, with numbers for V, Z₀ and D.',
            verify: () => { const n = 300, dt = 3 / C0 / n, out = {}; let tB = null; // stepped wave by wave
                waves({n, steps: 3 * n - 1, srcEnd: x => 10 - x, loadEnd: (x, t) => { if (tB === null && 2 * x / 50 > 0.1) { tB = t * dt; out.iB = 2 * x / 50; } return -x; }, // the ideal source holds v = 10 V; the short sends back −v
                    each: (f, b, t) => { if (t === n / 2) out.v = f[n / 4] + b[n / 4]; if (t === n) out.iA1 = (f[0] - b[0]) / 50; if (t === 2.5 * n) out.iA2 = (f[0] - b[0]) / 50; }});
                return [out.v, tB * 1e9, out.iB, out.iA1, out.iA2]; }}),
        Q('4', {title: 'Matching with a series capacitor', level: 4, minutes: '25–30 min', figs: ['ex4'], text: T`A 100 Ω air-filled lossless line is terminated in a 100 Ω resistor in series with a capacitor of $10^{-10}/2\pi$ F, and driven at 100 MHz.
            (a) What fraction $F = |\Gamma_L|^2$ of the incident power is reflected? (b) What is the smallest distance from the load at which the line current $|I(z)|$ is largest? (c) Can the load be matched by adding another capacitor in series with the line somewhere? (d) If so, at what smallest distance from the load, and (e) with what capacitance?`,
            parts: [bnum('(a) $F$', ex4.F), bnum('(b) $D_\\text{min}$', ex4.Dmax, 'm'), bchoice('(c) Can it be matched?', ['yes', 'no'], 'yes'), bnum('(d) $D$', ex4.Dm, 'm'), bnum('(e) $C_m$', ex4.C * 1e12, 'pF')],
            printed: [0.2, 0.4857, null, 0.9714, 15.92],
            hints: [T`$X_C = -1/\omega C = -100\,\Omega$, so $z_L = 1 - j$ and $\Gamma_L = \dfrac{-j}{2 - j} = \dfrac{1 - 2j}{5}$, at an angle of $-63.4°$.`, T`The current is largest where the voltage is smallest, where $\Gamma(l) = \Gamma_Le^{-j2\beta l}$ reaches $-|\Gamma|$. A series capacitor can cancel only a positive reactance: look for the point where $z = 1 + j$, where $\Gamma = \dfrac{1 + 2j}{5}$.`],
            steps: [T`(a) $|\Gamma_L|^2 = \dfrac{1 + 4}{25} = ${g(ex4.F)}$.`,
                T`(b) $\Gamma$ must rotate from $-63.4°$ to $-180°$: $2\beta l = 116.6°$, so $l = \dfrac{116.6}{720}\lambda = 0.1619 \times ${g(ex4.lam)}\,\text{m} = ${g(ex4.Dmax)}\,\text{m}$.`,
                T`(c)–(d) Yes. $z = 1 + j$ is at $\Gamma = \tfrac{1 + 2j}{5}$, $+63.4°$: a rotation of $360° - 126.9° = 233.1°$, so $l = 0.3238\lambda = ${g(ex4.Dm)}\,\text{m}$.`,
                T`(e) There the line looks like $100 + j100\,\Omega$; a series reactance of $-100\,\Omega$ matches it: $C_m = \dfrac{1}{\omega \times 100} = ${g(ex4.C * 1e12)}\,\text{pF}$, the same as the load’s own capacitor.`],
            changes: 'The distances are asked in metres (the exam allows them in terms of an angle read from a Smith chart).',
            verify: () => { const lam = C0 / 1e8, b = TAU / lam, ZL = cx(100, -1 / (TAU * 1e8 * 1e-10 / TAU)), GL = cd(cs(ZL, cx(100)), ca(ZL, cx(100))); // walk along the line from the load
                const I = l => cabs(cs(ex(b * l), cm(GL, ex(-b * l)))), z = l => sc(zin(ZL, 100, b * l), 1 / 100);
                const lm = peaks(I, 1e-6, lam / 2, 4000)[0], lx = roots(l => z(l).re - 1, 1e-4, lam, 20000).find(l => z(l).im > 0);
                return [cabs(GL) ** 2, lm, lx ? 'yes' : 'no', lx, 1 / (TAU * 1e8 * z(lx).im * 100) * 1e12]; }}),
        Q('8', {title: 'A hole in a fence', topic: 'linkbudget', level: 4, minutes: '20–25 min', figs: ['ex8'], text: T`A transmitter radiates $P_T = 1\,\text{W}$ of circularly polarized waves at $\lambda = 10\,\text{cm}$ from an antenna of gain $G_0 = 10$, toward a matched, optimally oriented short-dipole receiving antenna ($G = 1.5$) $R = 1\,\text{km}$ away.
            (a) With nothing in the way, what power is received? (b) A large metal fence is now built halfway between them, perpendicular to the line of sight, with a round hole of area $A = 1\,\text{m}^2$ centred on that line. Taking the wave’s phase as constant over the hole, what power is received now?`,
            parts: [bnum('(a) $P_R$', fence.a, 'W'), bnum('(b) $P_R$', fence.b, 'W')],
            printed: [4.75e-10, null],
            hints: [T`A dipole picks up only one linear component of a circular wave: half its power. So $P_R = \dfrac{P_TG_0}{4\pi R^2} \times \dfrac{1.5\lambda^2}{4\pi} \times \dfrac12$.`, T`The hole intercepts $P_1 = I_1A$, with $I_1$ the intensity at $R/2$, and re-radiates it as an aperture of gain $4\pi A/\lambda^2$ over the remaining $R/2$.`],
            steps: [T`(a) $P_R = 0.75P_TG_0\Big(\dfrac{\lambda}{4\pi R}\Big)^2 = 7.5 \times \Big(\dfrac{0.1}{4\pi\times10^3}\Big)^2 = ${g(fence.a)}\,\text{W}$.`,
                T`(b) $I_1 = \dfrac{P_TG_0}{4\pi(R/2)^2}$, and the receiver sees $I_2 = \dfrac{I_1A \cdot 4\pi A/\lambda^2}{4\pi(R/2)^2}$. Altogether $P_R = 0.75P_TG_0\Big(\dfrac{A}{\pi R^2}\Big)^2 = ${g(fence.b)}\,\text{W}$, about 600 times less.`],
            changes: 'Numbers are given for P_T, G₀, λ, R and A; the exam asks for expressions.',
            verify: () => { const lam = 0.1, k = TAU / lam, R = 1e3, a = Math.sqrt(1 / Math.PI); let D = 0; for (let i = 0; i < 2000; i++) { const th = (i + 0.5) / 2000 * Math.PI; D += Math.sin(th) ** 3 * Math.PI / 2000 * TAU; } D = 4 * Math.PI / D; // a short dipole’s directivity, from its pattern
                const e = [cx(Math.SQRT1_2), cx(0, Math.SQRT1_2)], pol = cabs(e[0]) ** 2, Ae = D * lam * lam / (4 * Math.PI), I1 = 10 / (4 * Math.PI * (R / 2) ** 2); // the x̂ part of (x̂ + jŷ)/√2
                let E = cx(0); const nr = 2000; for (let i = 0; i < nr; i++) { const rho = (i + 0.5) / nr * a, r = Math.hypot(R / 2, rho); E = ca(E, sc(ex(-2 * k * r), (R / 2) / r * (1 / r) * TAU * rho * a / nr)); } // Huygens: each patch of the hole re-radiates (j/λ)·e^{−jkr}/r
                const I2 = I1 * (cabs(E) / lam) ** 2; return [10 / (4 * Math.PI * R * R) * Ae * pol, I2 * Ae * pol]; }}),
        Q('10', {title: 'Two acoustic sources in opposite phase', topic: 'linkbudget', level: 2, minutes: '10 min', figs: ['ex10'], text: T`Two isotropic acoustic sources lie on the $z$ axis, $2\lambda$ apart, fed with equal amplitudes 180° out of phase. Measuring $\theta$ from the $z$ axis, at what angles between 0° and 90° is the array’s gain largest? Give (a) the smaller and (b) the larger angle.`,
            parts: [ang('(a) $\\theta_1$', Math.acos(3 / 4) * DEG), ang('(b) $\\theta_2$', Math.acos(1 / 4) * DEG)],
            printed: [41.41, 75.52],
            hints: [T`Put the sources at $z = \pm\lambda$. Opposite phases make the array factor $e^{jk\lambda\cos\theta} - e^{-jk\lambda\cos\theta} = 2j\sin(2\pi\cos\theta)$.`, T`It is largest where $2\pi\cos\theta = \pm\pi/2, \pm3\pi/2$.`],
            steps: [T`$|\sin(2\pi\cos\theta)| = 1$ when $\cos\theta = \tfrac34$ or $\tfrac14$: $\theta = ${g(Math.acos(3 / 4) * DEG)}°$ and $${g(Math.acos(1 / 4) * DEG)}°$, and their mirror images below the $x$–$y$ plane (138.6° and 104.5°). Along the axis and broadside, the two sources cancel.`],
            verify: () => { const af = th => cabs(cs(ex(TAU * Math.cos(th)), ex(-TAU * Math.cos(th)))) ** 2, pk = peaks(af, 1e-6, Math.PI / 2 - 1e-6); return [pk[0] * DEG, pk[1] * DEG]; }}),
    ]);
}
