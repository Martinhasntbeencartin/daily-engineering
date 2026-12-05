/* Tony R. Kuphaldt, Lessons in Electric Circuits, Volume II: AC (CC BY 4.0), from the author's site at ibiblio.org.
   The book sets no exercises (its home page sends readers to separate worksheets for homework), but it teaches by
   fully worked calculations, checked in SPICE. So the problems here are those worked examples rebuilt as problems:
   the book's own circuits and numbers, with the reader now doing the working. Each is named by its section
   ("section 5.2, worked example 1") and links to that section of the book's web edition. `printed` holds the book's
   own results, which the test suite compares with ours. Where the book reads a value off a coarse SPICE sweep (the
   off-centre resonances of 6.5, the peak of the L-C filter in 8.6), the problem asks for the exact value and the
   worked steps give the book's reading.
   verify() recomputes every answer by another route: nodal analysis of the circuit (mna below) instead of
   series-parallel reduction, sampled waveforms instead of phasor arithmetic, numerical searches instead of the
   closed forms, chain (ABCD) matrices for the transmission line, coupled-coil equations for the transformer.
   Figures are the book's own, cropped from its PDF; some circuit figures are trimmed to the circuit alone, because
   the book draws the phasor diagram (with the answer's angle) beside it, and the stepper figure loses its timing
   chart, which is labelled with the step angle.
   Left out: chapters 1 and 7 (no calculations to rebuild), sections whose figures are SPICE plots only, the
   transformer-design tables of 9.8.2, the bridge formulas of 12.5 (no numbers), and the harmonics sections of
   chapter 10. Two misprints are noted in the steps (4.3's 26.933 Ω; 14.61's caption). */
{
    const LB = 'https://ibiblio.org/kuphaldt/electricCircuits/AC/';
    book('lec-ac', {
        title: 'Lessons in Electric Circuits, Volume II: AC', short: 'Kuphaldt, LEC II', author: 'Tony R. Kuphaldt', kind: 'Open textbook',
        url: LB + 'index.html', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', chapterCount: 14, unit: 'problem', // worked examples, not the book's exercises
        about: 'The AC volume of Tony R. Kuphaldt’s classic open textbook series: phasors and impedance, resonance, filters, transformers, three-phase power, power factor, AC motors and transmission lines. The book sets no exercises, so these are its worked examples rebuilt as problems. Levels 1–3.',
        changes: 'A worked example from the book, rebuilt as a problem: the book’s circuit and numbers, now for the reader to work out. Named by its section. Wording edited and typeset; any figure is the book’s own, some trimmed so they do not show the answer. Answers worked out and checked independently; hints and worked steps added.'
    });
    Object.assign(BOOKS['lec-ac'].figures, {
        '2.36': [307, 180, 'Three AC sources in series across a load resistor: E1 = 22 V at −64° on top, E2 = 12 V at 35° in the middle and E3 = 15 V at 0° at the bottom, each with its + mark at the top, so that all three aid.'],
        '2.40': [322, 184, 'The same three sources and load, with the note “Polarity reversed on source E2!”: E2’s + mark is now at its bottom.'],
        '3.8': [238, 94, 'A 10 V, 60 Hz source across a 10 mH inductor L.'],
        '3.10': [214, 122, 'A 10 V, 60 Hz source in series with R = 5 Ω and L = 10 mH.'],
        '3.14': [230, 96, 'A 10 V, 60 Hz source across R = 5 Ω and L = 10 mH in parallel.'],
        '4.8': [250, 94, 'A 10 V, 60 Hz source across a 100 µF capacitor C.'],
        '4.10': [183, 129, 'A 10 V, 60 Hz source in series with R = 5 Ω and C = 100 µF.'],
        '4.14': [234, 92, 'A 10 V, 60 Hz source across R = 5 Ω and C = 100 µF in parallel.'],
        '5.2': [256, 184, 'A 120 V, 60 Hz source in series with R = 250 Ω, L = 650 mH and C = 1.5 µF.'],
        '5.5': [445, 98, 'A 120 V, 60 Hz source across R = 250 Ω, L = 650 mH and C = 1.5 µF, all in parallel.'],
        '5.8': [362, 192, 'A 120 V, 60 Hz source feeds C1 = 4.7 µF in series; after C1, two branches in parallel run to the return: L = 650 mH in series with C2 = 1.5 µF, and R = 470 Ω.'],
        '6.11': [318, 161, 'An AC source across a 10 µF capacitor and a 100 mH inductor in parallel (a tank circuit).'],
        '6.15': [212, 177, 'A 1 V source drives R1 = 1 Ω, C1 = 10 µF and L1 = 100 mH in series. Nodes are numbered 1, 2 and 3 along the loop, 0 for the return.'],
        '6.20': [351, 268, 'Titled “Parallel LC with resistance in series with L”: a 1 V source V1 across C1 = 10 µF in parallel with a branch of R1 = 100 Ω in series with L1 = 100 mH.'],
        '6.22': [348, 268, 'Titled “Parallel LC with resistance in series with C”: a 1 V source V1 across a branch of R1 = 100 Ω in series with C1 = 10 µF, in parallel with L1 = 100 mH (and a tiny resistor R bogus for SPICE).'],
        '8.1': [302, 170, 'A 1 V source V1 drives a 3 H inductor L1 in series with a 1 kΩ load resistor.'],
        '8.3': [305, 170, 'A 1 V source V1 drives R1 = 500 Ω in series; C1 = 7 µF and a 1 kΩ load are in parallel after it.'],
        '8.8': [305, 177, 'A 1 V source V1 drives a 0.5 µF capacitor C1 in series with a 1 kΩ load resistor.'],
        '8.10': [302, 170, 'A 1 V source V1 drives R1 = 200 Ω in series; L1 = 100 mH and a 1 kΩ load are in parallel after it.'],
        '8.14': [410, 258, 'Capacitive band-pass filter: a 1 V source V1 drives R1 = 200 Ω to node 2; C1 = 2.5 µF from node 2 to ground forms the low-pass section; C2 = 1 µF from node 2 to node 3 and the 1 kΩ load from node 3 to ground form the high-pass section.'],
        '8.18': [384, 161, 'Twin-T band-stop filter: from the source, R1 and R2 in series run to the load along the top, with C1 from their junction to ground; below, C2 and C3 in series also run from the source to the load, with R3 from their junction to ground.'],
        '8.29': [326, 188, 'L-C low-pass filter: a 1 V source V1 drives L1 = 100 mH to node 2; C1 = 1 µF from node 2 to ground; L2 = 100 mH from node 2 to node 3, where a 1 kΩ load resistor is connected to ground.'],
        '9.42': [462, 277, 'An audio amplifier, shown as a Thevenin source with an internal impedance of 500 Ω, drives a speaker of Z = 8 Ω.'],
        '10.2': [423, 122, 'A 120 V source feeding two loads in parallel, load 1 and load 2, each P = 10 kW.'],
        '10.3': [426, 121, 'A 240 V source feeding two loads in parallel, load 1 and load 2, each P = 10 kW.'],
        '10.9': [332, 216, 'Two 120 V sources, at 0° and 120°, share a neutral wire. Load 1 (120 V at 0°) and load 2 (120 V at 120°) meet at a node on the neutral; the hot wires carry 83.33 A at 0° and 83.33 A at 120°, and the neutral current is marked I neutral.'],
        '10.36': [460, 153, 'A delta-connected source of three 120 V windings, at 0°, 120° and 240°, feeding a delta of three 10 kW loads.'],
        '11.5': [302, 253, 'A 120 V, 60 Hz source across a load made of L = 160 mH in series with R = 60 Ω.'],
        '11.13': [404, 211, 'A 240 V RMS, 60 Hz source feeds a load through a wattmeter and an ammeter. The wattmeter reads 1.5 kW; the ammeter reads 9.615 A RMS.'],
        '11.15': [404, 162, 'The same 240 V, 60 Hz source, wattmeter, ammeter and load, with an 80 µF capacitor C connected across the source.'],
        '12.7': [503, 159, 'A sine, a square and a triangle wave with their factors: sine RMS = 0.707 × peak, average = 0.637 × peak; square RMS = average = peak; triangle RMS = 0.577 × peak, average = 0.5 × peak. Peak-to-peak is twice the peak for all three.'],
        '13.8': [336, 212, 'A synchronous motor with a permanent-magnet rotor (N above, S below) inside a stator with twelve wound poles, beside a sine wave.'],
        '13.28': [528, 127, 'A variable-reluctance stepper with twelve stator poles and an eight-toothed rotor, drawn four times as phases φ1, φ2, φ3 and φ4 are energized in turn; a dotted line marks the rotor tooth that is aligned each time.'],
        '13.57': [488, 180, 'Three-phase stators beside the three phase waves: on the left, “full speed”, one pole pair per phase; on the right, “half speed”, with twice as many poles per phase.']
    });
    const SEC = {}; // section → page and anchor in the book's web edition
    Object.entries({
        2: {8: 88767}, 3: {2: 88851, 3: 88852, 4: 88853}, 4: {2: 88941, 3: 88942, 4: 88943}, 5: {2: 89031, 3: 89032, 4: 89033},
        6: {2: 89121, 3: 89122, 5: 89124, 6: 89125}, 8: {2: 89301, 3: 89302, 4: 89303, 5: 89304, 6: 89305}, 9: {2: 89391, 6: 89395, 7: 89396, 8: 893915},
        10: {1: 89480, 2: 89481, 5: 89484}, 11: {2: 89571, 3: 89572, 4: 89573}, 12: {1: 89660}, 13: {2: 89752, 5: 89758, 7: 897518}, 14: {4: 89843, 5: 89844, 7: 89846}
    }).forEach(([c, secs]) => Object.entries(secs).forEach(([k, id]) => { SEC[`${c}.${k}`] = `AC_${c}.html#xtocid${id}`; }));
    let order = 0;
    const W = (sec, it) => ({n: ++order, sec, url: LB + SEC[sec], ...it});
    const TAU = 2 * Math.PI, R3 = Math.sqrt(3);
    const g = (v, s = 4) => String(roundSig(v, s)); // a value in the steps, to s significant figures
    const pol = (z, s = 4) => `${g(cabs(z), s)}\\angle ${g(cphase(z), 4)}^\\circ`; // a phasor in polar form, for the steps
    const ang = (label, v, abs = 0.5) => ({...bnum(label, v, '°', 1e-4), abs}); // an angle, within abs degrees
    const zero = (label, unit, abs) => ({...bnum(label, 0, unit, 1e-4), abs});
    const POLAR = 'Angles in degrees between −180° and 180°, within 0.5°; the source is the 0° reference.';
    const zR = r => cx(r), zL = (l, f) => cx(0, TAU * f * l), zC = (c, f) => cx(0, -1 / (TAU * f * c));
    const ser = (...zs) => zs.reduce((s, z) => ca(s, z), cx(0));
    const par = (...zs) => cd(cx(1), zs.reduce((s, z) => ca(s, cd(cx(1), z)), cx(0)));
    /* Nodal analysis (modified, for voltage sources): nodes 1..n, 0 is the return. Elements [kind, a, b, value]:
       'R' ohms, 'L' henrys, 'C' farads, 'V' a source of value volts (number or phasor), + at a. Returns node
       voltages v[0..n] and, for each source, the current it delivers out of its + terminal. */
    const mna = (n, els, f) => {
        const vs = els.filter(e => e[0] === 'V').length, m = n + vs;
        const A = Array.from({length: m}, () => Array.from({length: m}, () => cx(0))), b = Array.from({length: m}, () => cx(0));
        const add = (i, j, y) => { if (i > 0 && j > 0) A[i - 1][j - 1] = ca(A[i - 1][j - 1], y); };
        let k = n;
        for (const [t, a, c, val] of els) {
            if (t === 'V') {
                if (a) { A[a - 1][k] = ca(A[a - 1][k], cx(1)); A[k][a - 1] = ca(A[k][a - 1], cx(1)); }
                if (c) { A[c - 1][k] = cs(A[c - 1][k], cx(1)); A[k][c - 1] = cs(A[k][c - 1], cx(1)); }
                b[k++] = typeof val === 'number' ? cx(val) : val;
                continue;
            }
            const y = cd(cx(1), t === 'R' ? zR(val) : t === 'L' ? zL(val, f) : zC(val, f));
            add(a, a, y); add(c, c, y); add(a, c, cs(cx(0), y)); add(c, a, cs(cx(0), y));
        }
        const x = complexSolve(A, b);
        return {v: [cx(0), ...x.slice(0, n)], i: x.slice(n).map(z => cs(cx(0), z))};
    };
    const drop = (r, a, b) => cs(r.v[a], r.v[b]);
    /* golden-section search for the maximum of fn on [a, b] */
    const peak = (fn, a, b) => {
        const k = (Math.sqrt(5) - 1) / 2;
        let c = b - k * (b - a), d = a + k * (b - a);
        for (let i = 0; i < 200; i++) {
            if (fn(c) > fn(d)) b = d; else a = c;
            c = b - k * (b - a); d = a + k * (b - a);
        }
        return (a + b) / 2;
    };
    /* A waveform's fundamental, from samples over one cycle: fn(θ) → the phasor (peak, angle) of A·sin(θ + φ). */
    const fit = (fn, N = 720) => {
        let s = 0, c = 0;
        for (let k = 0; k < N; k++) { const th = TAU * k / N, v = fn(th); s += v * Math.sin(th); c += v * Math.cos(th); }
        return cx(2 * s / N, 2 * c / N);
    };
    const wave = z => th => cabs(z) * Math.sin(th + cphase(z) * Math.PI / 180); // a phasor as a sampled sine
    const FROM = '2026-12-10';

    /* ---- chapter 2 (left out: 2.1 to 2.7, number arithmetic without circuits) ---- */
    const E1 = cp(22, -64), E2 = cp(12, 35), E3 = cp(15, 0), S1 = ser(E1, E2, E3), S2 = ser(E1, cs(cx(0), E2), E3);
    chapter('lec-ac', {no: 2, title: 'Complex Numbers', url: LB + 'AC_2.html', topic: 'circuits', level: 2, from: FROM, minutes: '10–15 min',
        prereq: 'Converting between polar and rectangular form: $A\\angle\\theta = A\\cos\\theta + jA\\sin\\theta$.',
        idea: 'AC voltages of the same frequency add as phasors. Add them in rectangular form, then convert back to polar: the magnitude is what a voltmeter reads.'}, [
        W('2.8', {title: 'Three AC sources in series', text: T`Three AC voltage sources of the same frequency are connected in series across a load, with their polarity marks all aiding: $E_1 = 22\ \text{V}\angle{-64^\circ}$, $E_2 = 12\ \text{V}\angle 35^\circ$ and $E_3 = 15\ \text{V}\angle 0^\circ$. (a) What is the total voltage across the load? (b) The connections of $E_2$ are then reversed; its angle is still written as 35°, but relative to its new polarity marks. What is the total now?`,
            figs: ['2.36', '2.40'], note: POLAR,
            parts: [bnum('(a) $E_\\text{total}$, magnitude', cabs(S1), 'V'), ang('(a) $E_\\text{total}$, angle', cphase(S1)), bnum('(b) $E_\\text{total}$, magnitude', cabs(S2), 'V'), ang('(b) $E_\\text{total}$, angle', cphase(S2))],
            printed: [36.8052, -20.5018, 30.4964, -60.9368],
            hints: [T`Convert each source to rectangular form, $E\cos\theta + jE\sin\theta$, and add the real and imaginary parts separately.`, 'Reversing a source adds 180° to its angle, which is the same as changing the sign of both its parts.'],
            steps: [T`$15\angle0^\circ = 15 + j0$, $\;12\angle35^\circ = ${g(E2.re, 5)} + j${g(E2.im, 5)}$, $\;22\angle{-64^\circ} = ${g(E1.re, 5)} - j${g(-E1.im, 6)}$ V.`,
                T`(a) Sum: $${g(S1.re, 6)} - j${g(-S1.im, 6)}$ V, which is $${pol(S1, 6)}$ V. The total lags the 15 V reference by about 20.5°.`,
                T`(b) Reversed, $E_2$ counts as $-${g(E2.re, 5)} - j${g(E2.im, 5)}$ V. The sum is $${g(S2.re, 6)} - j${g(-S2.im, 6)}$ V $= ${pol(S2, 6)}$ V.`,
                'A voltmeter shows only the magnitudes, 36.81 V and 30.50 V. With AC, sources in series can add to anything between fully aiding (49 V) and fully opposing, because of their phase.'],
            // the three sine waves sampled and added point by point, then the fundamental fitted back
            verify: () => { const a = fit(th => wave(E1)(th) + wave(E2)(th) + wave(E3)(th)), b = fit(th => wave(E1)(th) - wave(E2)(th) + wave(E3)(th)); return [cabs(a), cphase(a), cabs(b), cphase(b)]; }})
    ]);

    /* ---- chapter 3 (left out: 3.1, 3.5 and 3.6, no calculations) ---- */
    const XL10 = TAU * 60 * 0.01, ZRL = ser(zR(5), zL(0.01, 60)), IRL = cd(cx(10), ZRL);
    const IRp = cx(2), ILp = cd(cx(10), zL(0.01, 60)), ITp = ca(IRp, ILp), ZRLp = par(zR(5), zL(0.01, 60));
    chapter('lec-ac', {no: 3, title: 'Reactance and Impedance — Inductive', url: LB + 'AC_3.html', topic: 'circuits', level: 1, from: FROM, minutes: '5–15 min',
        prereq: T`$X_L = 2\pi fL$; Ohm’s law for AC, $E = IZ$, with all quantities complex.`,
        idea: 'An inductor opposes AC with a reactance that grows with frequency, and its current lags its voltage by 90°. With resistance in the circuit, impedances combine as complex numbers, exactly as resistances do in DC.'}, [
        W('3.2', {title: 'Reactance of a 10 mH inductor', text: T`A 10 mH inductor is connected across a 10 V, 60 Hz source. Find its inductive reactance and the current it draws. What would its reactance be at 2500 Hz?`,
            figs: ['3.8'], parts: [bnum('$X_L$ at 60 Hz', XL10, 'Ω'), bnum('Current at 60 Hz', 10 / XL10, 'A'), bnum('$X_L$ at 2500 Hz', TAU * 2500 * 0.01, 'Ω')], printed: [3.7699, 2.6526, null],
            hints: [T`$X_L = 2\pi fL$, with $L$ in henrys.`, T`$I = E/X_L$.`],
            steps: [T`$X_L = 2\pi(60)(0.01) = ${g(XL10, 5)}\ \Omega$.`, T`$I = 10/${g(XL10, 5)} = ${g(10 / XL10, 5)}$ A, lagging the voltage by 90°.`, T`At 2500 Hz, $X_L = 2\pi(2500)(0.01) = ${g(TAU * 25, 5)}\ \Omega$: reactance rises in proportion to frequency.`],
            // v = L di/dt: over half a cycle the current changes by (1/L)∫v dt, which is twice its peak
            verify: () => { const vp = 10 * Math.SQRT2, w = TAU * 60, di = NUM.simpson(t => vp * Math.sin(w * t), 0, 1 / 120, 400) / 0.01, irms = di / 2 / Math.SQRT2; return [10 / irms, irms, 10 / irms * 2500 / 60]; }}),
        W('3.3', {title: 'Series resistor and inductor', text: T`A 10 V, 60 Hz source drives a 5 Ω resistor in series with a 10 mH inductor. Find the total impedance, the current, and the voltage across each component.`,
            figs: ['3.10'], note: POLAR,
            parts: [bnum('$|Z_\\text{total}|$', cabs(ZRL), 'Ω'), ang('Angle of $Z_\\text{total}$', cphase(ZRL)), bnum('Current $I$', cabs(IRL), 'A'), bnum('$E_R$', cabs(IRL) * 5, 'V'), bnum('$E_L$', cabs(IRL) * XL10, 'V'), ang('Angle of $E_L$', cphase(IRL) + 90)],
            printed: [6.262, 37.016, 1.597, 7.9847, 6.0203, 52.984],
            hints: [T`$Z_L = 0 + j3.7699\ \Omega$ (section 3.2); in series, $Z = 5 + j3.7699\ \Omega$.`, T`$I = E/Z$: divide magnitudes, subtract angles.`, T`$E_R$ is in phase with $I$; $E_L$ leads $I$ by 90°.`],
            steps: [T`$Z = 5 + j${g(XL10, 5)} = ${pol(ZRL, 5)}\ \Omega$.`, T`$I = \dfrac{10\angle0^\circ}{${pol(ZRL, 5)}} = ${pol(IRL, 5)}$ A: the current lags by about 37°.`,
                T`$E_R = IR = ${g(cabs(IRL) * 5, 5)}\ \text{V}\angle${g(cphase(IRL), 5)}^\circ$; $\;E_L = IX_L\angle90^\circ = ${g(cabs(IRL) * XL10, 5)}\ \text{V}\angle${g(cphase(IRL) + 90, 5)}^\circ$.`,
                T`Check by KVL: the two drops add (as phasors) to $10\angle0^\circ$ V, though their magnitudes add to 14 V.`],
            verify: () => { const r = mna(2, [['V', 1, 0, 10], ['R', 1, 2, 5], ['L', 2, 0, 0.01]], 60), z = cd(cx(10), r.i[0]), eL = r.v[2]; return [cabs(z), cphase(z), cabs(r.i[0]), cabs(drop(r, 1, 2)), cabs(eL), cphase(eL)]; }}),
        W('3.4', {title: 'Parallel resistor and inductor', text: T`The same 5 Ω resistor and 10 mH inductor are now connected in parallel across the 10 V, 60 Hz source. Find each branch current, the total current and the total impedance.`,
            figs: ['3.14'], note: POLAR,
            parts: [bnum('$I_R$', 2, 'A'), bnum('$I_L$', cabs(ILp), 'A'), bnum('Total current', cabs(ITp), 'A'), ang('Angle of the total current', cphase(ITp)), bnum('$|Z_\\text{total}|$', cabs(ZRLp), 'Ω'), ang('Angle of $Z_\\text{total}$', cphase(ZRLp))],
            printed: [2, 2.6526, 3.3221, -52.984, 3.0102, 52.984],
            hints: ['In parallel, every component has the full 10 V across it.', 'Add the branch currents as phasors: $I_L$ is at −90°.', T`$Z = E/I_\text{total}$.`],
            steps: [T`$I_R = 10/5 = 2\ \text{A}\angle0^\circ$; $\;I_L = 10/(${g(XL10, 5)}\angle90^\circ) = ${g(cabs(ILp), 5)}\ \text{A}\angle{-90^\circ}$.`, T`$I_\text{total} = 2 - j${g(cabs(ILp), 5)} = ${pol(ITp, 5)}$ A.`,
                T`$Z = \dfrac{10\angle0^\circ}{${pol(ITp, 5)}} = ${pol(ZRLp, 5)}\ \Omega$, the same as $1/(1/Z_R + 1/Z_L)$. The total impedance is less than either branch alone.`],
            verify: () => { const r = mna(1, [['V', 1, 0, 10], ['R', 1, 0, 5], ['L', 1, 0, 0.01]], 60), it = r.i[0], z = cd(cx(10), it); return [10 / 5, 10 / (TAU * 60 * 0.01), cabs(it), cphase(it), cabs(z), cphase(z)]; }})
    ]);

    /* ---- chapter 4 (left out: 4.1 and 4.5, no calculations) ---- */
    const XC = f => 1 / (TAU * f * 100e-6), ZRC = ser(zR(5), zC(100e-6, 60)), IRC = cd(cx(10), ZRC);
    const ICp = cd(cx(10), zC(100e-6, 60)), ITc = ca(cx(2), ICp), ZRCp = par(zR(5), zC(100e-6, 60));
    chapter('lec-ac', {no: 4, title: 'Reactance and Impedance — Capacitive', url: LB + 'AC_4.html', topic: 'circuits', level: 1, from: FROM, minutes: '5–15 min',
        prereq: T`$X_C = 1/(2\pi fC)$; Ohm’s law for AC with complex quantities.`,
        idea: 'A capacitor’s reactance falls as frequency rises, and its current leads its voltage by 90°. Its impedance is a negative imaginary number, so in combination with resistance the current leads the source voltage.'}, [
        W('4.2', {title: 'Reactance of a 100 µF capacitor', text: T`A 100 µF capacitor is connected across a 10 V, 60 Hz source. Find its reactance at 60 Hz, 120 Hz and 2500 Hz, and the current it draws at 60 Hz.`,
            figs: ['4.8'], parts: [bnum('$X_C$ at 60 Hz', XC(60), 'Ω'), bnum('$X_C$ at 120 Hz', XC(120), 'Ω'), bnum('$X_C$ at 2500 Hz', XC(2500), 'Ω'), bnum('Current at 60 Hz', 10 / XC(60), 'A')], printed: [26.5258, 13.2629, 0.6366, 0.3770],
            hints: [T`$X_C = \dfrac{1}{2\pi fC}$, with $C$ in farads.`, 'Double the frequency and the reactance halves.'],
            steps: [T`$X_C = \dfrac{1}{2\pi(60)(100\times10^{-6})} = ${g(XC(60), 6)}\ \Omega$.`, T`At 120 Hz it halves, to $${g(XC(120), 6)}\ \Omega$; at 2500 Hz it is $${g(XC(2500), 4)}\ \Omega$.`, T`$I = 10/${g(XC(60), 6)} = ${g(10 / XC(60), 4)}$ A, leading the voltage by 90°.`],
            // i = C dv/dt: the slope of the voltage wave at its zero crossing gives the peak current
            verify: () => { const ipk = f => { const w = TAU * f, h = 1e-7, v = t => 10 * Math.SQRT2 * Math.sin(w * t); return 100e-6 * (v(h) - v(-h)) / (2 * h); }; const x = f => 10 * Math.SQRT2 / ipk(f); return [x(60), x(120), x(2500), ipk(60) / Math.SQRT2]; }}),
        W('4.3', {title: 'Series resistor and capacitor', text: T`A 10 V, 60 Hz source drives a 5 Ω resistor in series with a 100 µF capacitor. Find the total impedance, the current, and the voltage across each component.`,
            figs: ['4.10'], note: POLAR,
            parts: [bnum('$|Z_\\text{total}|$', cabs(ZRC), 'Ω'), ang('Angle of $Z_\\text{total}$', cphase(ZRC)), bnum('Current $I$', cabs(IRC) * 1000, 'mA'), ang('Angle of $I$', cphase(IRC)), bnum('$E_R$', cabs(IRC) * 5, 'V'), bnum('$E_C$', cabs(IRC) * XC(60), 'V')],
            printed: [26.993, -79.325, 370.5, 79.325, 1.8523, 9.8269],
            hints: [T`$Z_C = 0 - j26.5258\ \Omega$ at 60 Hz (section 4.2).`, T`$I = E/Z$, then $E_R = IR$ and $E_C = IZ_C$.`],
            steps: [T`$Z = 5 - j${g(XC(60), 6)} = ${pol(ZRC, 5)}\ \Omega$.`, T`$I = \dfrac{10\angle0^\circ}{${pol(ZRC, 5)}} = ${g(cabs(IRC) * 1000, 4)}\ \text{mA}\angle${g(cphase(IRC), 5)}^\circ$: the current leads. (The book divides by “26.933 Ω” at this step, a misprint for 26.993 Ω; its result is right.)`,
                T`$E_R = ${g(cabs(IRC) * 5, 5)}\ \text{V}\angle${g(cphase(IRC), 5)}^\circ$; $\;E_C = ${g(cabs(IRC) * XC(60), 5)}\ \text{V}\angle${g(cphase(IRC) - 90, 5)}^\circ$. Most of the voltage is across the capacitor, whose reactance is over five times the resistance.`],
            verify: () => { const r = mna(2, [['V', 1, 0, 10], ['R', 1, 2, 5], ['C', 2, 0, 100e-6]], 60), z = cd(cx(10), r.i[0]); return [cabs(z), cphase(z), cabs(r.i[0]) * 1000, cphase(r.i[0]), cabs(drop(r, 1, 2)), cabs(r.v[2])]; }}),
        W('4.4', {title: 'Parallel resistor and capacitor', text: T`The same 5 Ω resistor and 100 µF capacitor are connected in parallel across the 10 V, 60 Hz source. Find each branch current, the total current and the total impedance.`,
            figs: ['4.14'], note: POLAR,
            parts: [bnum('$I_R$', 2, 'A'), bnum('$I_C$', cabs(ICp) * 1000, 'mA'), bnum('Total current', cabs(ITc), 'A'), ang('Angle of the total current', cphase(ITc)), bnum('$|Z_\\text{total}|$', cabs(ZRCp), 'Ω'), ang('Angle of $Z_\\text{total}$', cphase(ZRCp))],
            printed: [2, 376.99, 2.0352, 10.675, 4.9135, -10.675],
            hints: ['Each branch has the full 10 V across it.', 'The capacitor current is at +90°; add the branch currents as phasors.'],
            steps: [T`$I_R = 2\ \text{A}\angle0^\circ$; $\;I_C = 10/(${g(XC(60), 6)}\angle{-90^\circ}) = ${g(cabs(ICp) * 1000, 5)}\ \text{mA}\angle90^\circ$.`, T`$I_\text{total} = 2 + j${g(cabs(ICp), 5)} = ${pol(ITc, 5)}$ A.`, T`$Z = 10/I_\text{total} = ${pol(ZRCp, 5)}\ \Omega$: nearly the resistor alone, since the capacitor carries little current.`],
            verify: () => { const r = mna(1, [['V', 1, 0, 10], ['R', 1, 0, 5], ['C', 1, 0, 100e-6]], 60), z = cd(cx(10), r.i[0]); return [2, TAU * 60 * 100e-6 * 10 * 1000, cabs(r.i[0]), cphase(r.i[0]), cabs(z), cphase(z)]; }})
    ]);

    /* ---- chapter 5 (left out: 5.1, 5.5 and 5.6, no calculations) ---- */
    const f60 = 60, ZR5 = zR(250), ZL5 = zL(0.65, f60), ZC5 = zC(1.5e-6, f60);
    const Zs5 = ser(ZR5, ZL5, ZC5), Is5 = cd(cx(120), Zs5);
    const IR5 = cd(cx(120), ZR5), IL5 = cd(cx(120), ZL5), IC5 = cd(cx(120), ZC5), Ip5 = ser(IR5, IL5, IC5), Zp5 = cd(cx(120), Ip5);
    const ZC1 = zC(4.7e-6, f60), ZLC2 = ser(ZL5, ZC5), Zpar4 = par(zR(470), ZLC2), Zt4 = ser(ZC1, Zpar4), It4 = cd(cx(120), Zt4), Epar4 = cm(It4, Zpar4);
    chapter('lec-ac', {no: 5, title: 'Reactance and Impedance — R, L, and C', url: LB + 'AC_5.html', topic: 'circuits', level: 2, from: FROM, minutes: '15–25 min',
        prereq: T`$X_L = 2\pi fL$, $X_C = 1/(2\pi fC)$; complex arithmetic; series and parallel impedance.`,
        idea: 'Inductive and capacitive reactances have opposite signs, so in series they partly cancel, and the voltage across one component can exceed the supply. Work out every impedance first, then reduce the circuit and apply Ohm’s law column by column, as in DC.'}, [
        W('5.2', {title: 'Series R, L and C', text: T`A 120 V, 60 Hz source drives $R = 250\ \Omega$, $L = 650$ mH and $C = 1.5\ \mu$F in series. Find the total impedance, the current, and the voltage across each component.`,
            figs: ['5.2'], note: POLAR,
            parts: [bnum('$|Z_\\text{total}|$', cabs(Zs5), 'Ω'), ang('Angle of $Z_\\text{total}$', cphase(Zs5)), bnum('Current $I$', cabs(Is5) * 1000, 'mA'), bnum('$E_R$', cabs(cm(Is5, ZR5)), 'V'), bnum('$E_L$', cabs(cm(Is5, ZL5)), 'V'), bnum('$E_C$', cabs(cm(Is5, ZC5)), 'V')],
            printed: [1543.7, -80.680, 77.734, 19.434, 19.048, 137.46],
            hints: [T`$X_L = 2\pi(60)(0.65)$ and $X_C = 1/(2\pi(60)(1.5\times10^{-6}))$.`, T`In series, $Z = 250 + j(X_L - X_C)$.`, 'Each drop is the current times that component’s impedance.'],
            steps: [T`$X_L = ${g(cabs(ZL5), 5)}\ \Omega$, $\;X_C = ${g(cabs(ZC5), 5)}\ \Omega$.`, T`$Z = 250 + j${g(ZL5.im, 5)} - j${g(-ZC5.im, 5)} = 250 - j${g(-Zs5.im, 5)} = ${pol(Zs5, 5)}\ \Omega$.`,
                T`$I = 120/Z = ${g(cabs(Is5) * 1000, 5)}\ \text{mA}\angle${g(cphase(Is5), 5)}^\circ$.`,
                T`$E_R = ${pol(cm(Is5, ZR5), 5)}$, $\;E_L = ${pol(cm(Is5, ZL5), 5)}$, $\;E_C = ${pol(cm(Is5, ZC5), 5)}$ V.`,
                'The capacitor has 137.5 V across it, more than the 120 V supply: the inductor’s voltage partly cancels it, and the phasors still add to 120 V.'],
            verify: () => { const r = mna(3, [['V', 1, 0, 120], ['R', 1, 2, 250], ['L', 2, 3, 0.65], ['C', 3, 0, 1.5e-6]], 60), z = cd(cx(120), r.i[0]); return [cabs(z), cphase(z), cabs(r.i[0]) * 1000, cabs(drop(r, 1, 2)), cabs(drop(r, 2, 3)), cabs(r.v[3])]; }}),
        W('5.3', {title: 'Parallel R, L and C', text: T`The same components, $R = 250\ \Omega$, $L = 650$ mH and $C = 1.5\ \mu$F, are connected in parallel across the 120 V, 60 Hz source. Find the current in each branch, the total current and the total impedance.`,
            figs: ['5.5'], note: POLAR,
            parts: [bnum('$I_R$', cabs(IR5) * 1000, 'mA'), bnum('$I_L$', cabs(IL5) * 1000, 'mA'), bnum('$I_C$', cabs(IC5) * 1000, 'mA'), bnum('Total current', cabs(Ip5) * 1000, 'mA'), ang('Angle of the total current', cphase(Ip5)), bnum('$|Z_\\text{total}|$', cabs(Zp5), 'Ω')],
            printed: [480, 489.71, 67.858, 639.03, -41.311, 187.79],
            hints: ['Each branch has the full 120 V across it.', 'The inductor current is at −90°, the capacitor current at +90°: they partly cancel.'],
            steps: [T`$I_R = 120/250 = 480\ \text{mA}\angle0^\circ$; $\;I_L = 120/${g(cabs(ZL5), 5)} = ${g(cabs(IL5) * 1000, 5)}\ \text{mA}\angle{-90^\circ}$; $\;I_C = 120/${g(cabs(ZC5), 5)} = ${g(cabs(IC5) * 1000, 5)}\ \text{mA}\angle90^\circ$.`,
                T`$I_\text{total} = 480 - j${g(-Ip5.im * 1000, 5)}$ mA $= ${g(cabs(Ip5) * 1000, 5)}\ \text{mA}\angle${g(cphase(Ip5), 5)}^\circ$.`, T`$Z = 120/I_\text{total} = ${pol(Zp5, 5)}\ \Omega$.`],
            verify: () => { const r = mna(1, [['V', 1, 0, 120], ['R', 1, 0, 250], ['L', 1, 0, 0.65], ['C', 1, 0, 1.5e-6]], 60), z = cd(cx(120), r.i[0]); return [120 / 250 * 1000, 120 / (TAU * 60 * 0.65) * 1000, 120 * TAU * 60 * 1.5e-6 * 1000, cabs(r.i[0]) * 1000, cphase(r.i[0]), cabs(z)]; }}),
        W('5.4', {title: 'Series-parallel R, L and C', text: T`A 120 V, 60 Hz source feeds $C_1 = 4.7\ \mu$F in series with two parallel branches: $L = 650$ mH in series with $C_2 = 1.5\ \mu$F, and $R = 470\ \Omega$. Find the total impedance and current, the voltage across $C_1$ and across $R$, and the currents through $R$ and through $L$.`,
            figs: ['5.8'], note: POLAR,
            parts: [bnum('$|Z_\\text{total}|$', cabs(Zt4), 'Ω'), ang('Angle of $Z_\\text{total}$', cphase(Zt4)), bnum('Total current', cabs(It4) * 1000, 'mA'), bnum('$E_{C1}$', cabs(cm(It4, ZC1)), 'V'), bnum('$E_R$', cabs(Epar4), 'V'), bnum('$I_R$', cabs(Epar4) / 470 * 1000, 'mA'), bnum('$I_L$', cabs(cd(Epar4, ZLC2)) * 1000, 'mA')],
            printed: [818.34, -58.371, 146.64, 82.760, 65.857, null, null],
            hints: ['Combine from the far end: L in series with C2, then that in parallel with R, then add C1 in series.', T`The total current flows through $C_1$ and through the parallel pair; the pair’s voltage is $I_\text{total}Z_\text{pair}$.`],
            steps: [T`$X_{C1} = ${g(-ZC1.im, 5)}\ \Omega$, $X_L = ${g(ZL5.im, 5)}\ \Omega$, $X_{C2} = ${g(-ZC5.im, 5)}\ \Omega$. $\;Z_{L+C_2} = 0 - j${g(-ZLC2.im, 5)}\ \Omega$.`,
                T`$Z_\text{pair} = R \parallel Z_{L+C_2} = ${g(Zpar4.re, 5)} - j${g(-Zpar4.im, 5)} = ${pol(Zpar4, 5)}\ \Omega$; $\;Z_\text{total} = ${g(Zt4.re, 5)} - j${g(-Zt4.im, 5)} = ${pol(Zt4, 5)}\ \Omega$.`,
                T`$I = 120/Z_\text{total} = ${g(cabs(It4) * 1000, 5)}\ \text{mA}\angle${g(cphase(It4), 5)}^\circ$.`,
                T`$E_{C1} = IZ_{C1} = ${pol(cm(It4, ZC1), 5)}$ V; $\;E_R = IZ_\text{pair} = ${pol(Epar4, 5)}$ V (the two add to 120 V).`,
                T`$I_R = E_R/470 = ${g(cabs(Epar4) / 470 * 1000, 5)}$ mA; $\;I_L = E_R/Z_{L+C_2} = ${g(cabs(cd(Epar4, ZLC2)) * 1000, 5)}$ mA.`],
            verify: () => { const r = mna(3, [['V', 1, 0, 120], ['C', 1, 2, 4.7e-6], ['L', 2, 3, 0.65], ['C', 3, 0, 1.5e-6], ['R', 2, 0, 470]], 60), z = cd(cx(120), r.i[0]), eR = r.v[2], iL = cd(drop(r, 2, 3), zL(0.65, 60)); return [cabs(z), cphase(z), cabs(r.i[0]) * 1000, cabs(drop(r, 1, 2)), cabs(eR), cabs(eR) / 470 * 1000, cabs(iL) * 1000]; }})
    ]);

    /* ---- chapter 6 (left out: 6.1 and 6.4, no calculations) ---- */
    const L6 = 0.1, C6 = 10e-6, f6 = 1 / (TAU * Math.sqrt(L6 * C6));
    const u65 = R3 - 1, w65 = Math.sqrt(u65 / (L6 * C6)), Z65 = w => cd(cx(1), ca(cd(cx(1), cx(100, w * L6)), cx(0, w * C6))), Zmax65 = cabs(Z65(w65));
    chapter('lec-ac', {no: 6, title: 'Resonance', url: LB + 'AC_6.html', topic: 'rfcircuits', level: 1, from: FROM, minutes: '5–15 min',
        prereq: T`$X_L = 2\pi fL$, $X_C = 1/(2\pi fC)$; series and parallel impedance.`,
        idea: T`At the frequency where $X_L = X_C$, $f_r = \dfrac{1}{2\pi\sqrt{LC}}$, the two reactances cancel: a series LC becomes a short circuit and a parallel LC an open circuit. Resistance limits the effect and, when it sits in only one branch, moves the frequency of the extreme.`}, [
        W('6.2', {title: 'Tank circuit resonance', text: T`A 10 µF capacitor and a 100 mH inductor are connected in parallel (a tank circuit). At what frequency do they resonate, and what is each reactance at that frequency?`,
            figs: ['6.11'], parts: [bnum('Resonant frequency', f6, 'Hz'), bnum('$X_L$ at resonance', TAU * f6 * L6, 'Ω'), bnum('$X_C$ at resonance', 1 / (TAU * f6 * C6), 'Ω')], printed: [159.155, 100, 100],
            hints: [T`Set $2\pi fL = \dfrac{1}{2\pi fC}$ and solve for $f$.`],
            steps: [T`$f_r = \dfrac{1}{2\pi\sqrt{(0.1)(10\times10^{-6})}} = \dfrac{1}{2\pi\times10^{-3}} = ${g(f6, 6)}$ Hz.`, T`$X_L = 2\pi(${g(f6, 6)})(0.1) = 100\ \Omega$ and $X_C = 100\ \Omega$. The parallel impedance $1/(1/j100 + 1/(-j100))$ divides by zero: ideally infinite, so the source supplies no current.`],
            // sweep for the frequency where the tank's admittance vanishes
            verify: () => { const f = peak(f => -cabs(ca(cx(0, TAU * f * C6), cd(cx(1), cx(0, TAU * f * L6)))), 50, 500); return [f, TAU * f * L6, 1 / (TAU * f * C6)]; }}),
        W('6.3', {title: 'Series resonance', text: T`A 1 V source drives $R_1 = 1\ \Omega$, $C_1 = 10\ \mu$F and $L_1 = 100$ mH in series, at their resonant frequency (159.155 Hz). Find the current, the voltage across the inductor and across the capacitor, and the quality factor $Q = X/R$.`,
            figs: ['6.15'], parts: [bnum('Current', 1, 'A'), bnum('$V_L$', 100, 'V'), bnum('$V_C$', 100, 'V'), bnum('$Q$', 100)], printed: [1, 100, 100, 100],
            hints: ['At resonance the inductive and capacitive impedances cancel exactly.', 'Only the resistor is left to limit the current.'],
            steps: [T`$Z = 1 + j100 - j100 = 1\ \Omega$, so $I = 1\ \text{V}/1\ \Omega = 1$ A.`, T`$V_L = (1\ \text{A})(j100\ \Omega) = j100$ V and $V_C = -j100$ V: 100 V each, from a 1 V source. They are 180° apart and cancel, leaving 1 V across the resistor.`,
                T`$Q = X/R = 100/1 = 100$, the same as $V_L/V_R$. (The book’s SPICE plot shows only about 70 V, because its 20-point sweep misses the exact resonance.)`],
            verify: () => { const r = mna(3, [['V', 1, 0, 1], ['R', 1, 2, 1], ['C', 2, 3, C6], ['L', 3, 0, L6]], f6); return [cabs(r.i[0]), cabs(r.v[3]), cabs(drop(r, 2, 3)), cabs(r.v[3]) / cabs(drop(r, 1, 2))]; }}),
        W('6.5', {level: 3, title: 'Resonance moved by resistance', text: T`The tank of section 6.2 ($C = 10\ \mu$F, $L = 100$ mH) is driven by a 1 V source with a 100 Ω resistor added. (a) With the resistor in series with the inductor, at what frequency is the source current smallest, and how small is it? (b) With the resistor in series with the capacitor instead, at what frequency is the current smallest?`,
            figs: ['6.20', '6.22'],
            parts: [bnum('(a) Frequency of minimum current', w65 / TAU, 'Hz'), bnum('(a) Minimum current', 1000 / Zmax65, 'mA'), bnum('(b) Frequency of minimum current', 1 / (L6 * C6) / w65 / TAU, 'Hz')],
            printed: [136.8, null, null],
            hints: [T`Minimum current means maximum $|Z|$. For (a), $Z = \dfrac{R + j\omega L}{1 - \omega^2LC + j\omega RC}$.`, T`Write $u = \omega^2LC$. Here $R^2C/L = 1$, so $|Z|^2 = \dfrac{L}{C}\cdot\dfrac{1 + u}{1 - u + u^2}$.`, T`Set the derivative with respect to $u$ to zero. For (b), the same algebra works with $u = 1/(\omega^2LC)$.`],
            steps: [T`(a) With $R = 100$, $L = 0.1$, $C = 10^{-5}$: $|R + j\omega L|^2 = 10^4(1 + u)$ and $|1 - u + j\omega RC|^2 = (1 - u)^2 + u = 1 - u + u^2$, where $u = \omega^2LC$.`,
                T`$\dfrac{d}{du}\dfrac{1+u}{1-u+u^2} = 0$ gives $u^2 + 2u - 2 = 0$, so $u = \sqrt3 - 1 = ${g(u65, 5)}$ and $\omega = 1000\sqrt{u} = ${g(w65, 5)}$ rad/s: $f = ${g(w65 / TAU, 5)}$ Hz, not 159.2 Hz.`,
                T`There $|Z| = 100\sqrt{\dfrac{1.732}{0.8038}} = ${g(Zmax65, 5)}\ \Omega$, so the current is $1/${g(Zmax65, 5)} = ${g(1000 / Zmax65, 4)}$ mA. (The book’s SPICE sweep, in steps of 5.3 Hz, finds the minimum at 136.8 Hz.)`,
                T`(b) Swapping the roles of L and C turns $u$ into $1/(\omega^2LC)$, so $\omega = 1000/\sqrt{\sqrt3 - 1} = ${g(1 / (L6 * C6) / w65, 5)}$ rad/s: $f = ${g(1 / (L6 * C6) / w65 / TAU, 5)}$ Hz, above 159.2 Hz (the book reads “roughly 180 Hz”).`,
                'With this much resistance there is no frequency (other than zero) at which the source current is exactly in phase with the voltage: the frequency of minimum current and the frequency of zero phase are no longer the same, which is why the book warns that the simple resonance formula applies only to pure LC circuits.'],
            // nodal analysis of each circuit, searched for the frequency of least source current
            verify: () => { const ia = f => cabs(mna(2, [['V', 1, 0, 1], ['C', 1, 0, C6], ['R', 1, 2, 100], ['L', 2, 0, L6]], f).i[0]), ib = f => cabs(mna(2, [['V', 1, 0, 1], ['L', 1, 0, L6], ['R', 1, 2, 100], ['C', 2, 0, C6]], f).i[0]);
                const fa = peak(f => -ia(f), 50, 400), fb = peak(f => -ib(f), 50, 400); return [fa, ia(fa) * 1000, fb]; }}),
        W('6.6', {title: 'Q and bandwidth from response curves', text: T`The book plots the current of a series resonant circuit: it peaks at 50 mA at $f_c = 323$ Hz, and crosses the 70.7% level at 291 Hz and 355 Hz. It also plots the impedance of a parallel resonant circuit: it peaks at 500 Ω at $f_c = 312$ Hz, and crosses its 70.7% level at 281 Hz and 343 Hz. For each, find the 70.7% level, the bandwidth and $Q$.`,
            parts: [bnum('Series: 70.7% current level', 0.5 ** 0.5 * 50, 'mA'), bnum('Series: bandwidth', 64, 'Hz'), bnum('Series: $Q$', 323 / 64, '', 0.02), bnum('Parallel: 70.7% impedance level', 0.5 ** 0.5 * 500, 'Ω'), bnum('Parallel: bandwidth', 62, 'Hz'), bnum('Parallel: $Q$', 312 / 62, '', 0.02)],
            printed: [35.4, 64, 5, 354, 62, 5],
            hints: ['The 70.7% points are the half-power points, since $0.707^2 = 0.5$.', T`Bandwidth $= f_h - f_l$, and $Q = f_c/\text{BW}$.`],
            steps: [T`Series: $0.707 \times 50 = ${g(0.5 ** 0.5 * 50, 3)}$ mA. $\text{BW} = 355 - 291 = 64$ Hz, split evenly: 32 Hz either side of 323 Hz. $Q = 323/64 = ${g(323 / 64, 3)}$ (the book rounds to 5).`,
                T`Parallel: $0.707 \times 500 = ${g(0.5 ** 0.5 * 500, 3)}\ \Omega$. $\text{BW} = 343 - 281 = 62$ Hz, 31 Hz either side of 312 Hz. $Q = 312/62 = ${g(312 / 62, 3)}$.`,
                'Both circuits have a Q of about 5. A smaller series resistance (in the series circuit, or in series with the inductor of the parallel circuit) would raise Q and narrow the curve.'],
            // half power: P ∝ I² (or E² ∝ Z²); the band edges sit symmetrically about f_c
            verify: () => { const lv = (pk) => Math.sqrt(pk * pk / 2); const bw1 = 2 * (323 - 291), bw2 = 2 * (343 - 312); return [lv(50), bw1, 323 / bw1, lv(500), bw2, 312 / bw2]; }})
    ]);

    /* ---- chapter 8 (left out: 8.1 and 8.7, no calculations) ---- */
    const vLP = f => cabs(mna(2, [['V', 1, 0, 1], ['R', 1, 2, 500], ['C', 2, 0, 7e-6], ['R', 2, 0, 1000]], f).v[2]);
    const Rth82 = 500 * 1000 / 1500, Rth83 = 200 * 1000 / 1200;
    const H86 = w => { const L = 0.1, C = 1e-6, Rl = 1000; return cd(cx(Rl), cx(Rl - w * w * L * C * Rl, 2 * w * L - w ** 3 * L * L * C)); };
    const x86 = (-12 + Math.sqrt(336)) / 6, w86 = Math.sqrt(x86 / (0.1e-6)), Z0_86 = Math.sqrt(0.1 / 1e-6);
    chapter('lec-ac', {no: 8, title: 'Filters', url: LB + 'AC_8.html', topic: 'signals', level: 1, from: FROM, minutes: '10–20 min',
        prereq: T`Impedance of R, L and C; voltage dividers with complex impedances; $f_c = 1/(2\pi RC)$ or $R/(2\pi L)$.`,
        idea: 'A filter is a frequency-dependent voltage divider. Its cutoff is where the output falls to 70.7% of its passband value, but the load forms part of the divider: a filter designed without its load in mind will not cut off where its formula says.'}, [
        W('8.2', {title: 'An inductive low-pass filter', text: T`A 1 V source drives a 3 H inductor in series with a 1 kΩ load. At what frequency is the load voltage 70.7% of the source voltage, and what is its phase there?`,
            figs: ['8.1'], parts: [bnum('Cutoff frequency', 1000 / (TAU * 3), 'Hz'), ang('Phase of the load voltage at cutoff', -45)],
            hints: [T`The load gets $\dfrac{R}{R + j\omega L}$ of the source; its magnitude is $1/\sqrt2$ when $\omega L = R$.`],
            steps: [T`$X_L = R$ gives $f_c = \dfrac{R}{2\pi L} = \dfrac{1000}{2\pi(3)} = ${g(1000 / (TAU * 3), 4)}$ Hz.`, T`There $\dfrac{1000}{1000 + j1000} = 0.707\angle{-45^\circ}$: the output lags the input by 45°.`],
            verify: () => { const v = f => mna(2, [['V', 1, 0, 1], ['L', 1, 2, 3], ['R', 2, 0, 1000]], f).v[2], fc = NUM.bisect(f => cabs(v(f)) - Math.SQRT1_2, 1, 1000); return [fc, cphase(v(fc))]; }}),
        W('8.2', {level: 2, title: 'A loaded RC low-pass filter', text: T`A 1 V source drives $R_1 = 500\ \Omega$ in series, with $C_1 = 7\ \mu$F across a 1 kΩ load. (a) What cutoff frequency does $f_c = 1/(2\pi RC)$ give? (b) With the 1 kΩ load connected, what is the load voltage at low frequencies? (c) At what frequency does the loaded filter’s output fall to 70.7% of that low-frequency value?`,
            figs: ['8.3'],
            parts: [bnum('(a) $f_c$ from the formula', 1 / (TAU * 500 * 7e-6), 'Hz'), bnum('(b) Low-frequency load voltage', 1000 / 1500, 'V'), bnum('(c) Cutoff of the loaded filter', 1 / (TAU * Rth82 * 7e-6), 'Hz')],
            printed: [45.473, null, null],
            hints: ['At low frequencies the capacitor is nearly open, leaving a resistive divider.', 'Seen from the capacitor, the source and the two resistors form a Thevenin equivalent: 2/3 V behind 500 Ω ∥ 1 kΩ.'],
            steps: [T`(a) $f_c = \dfrac{1}{2\pi(500)(7\times10^{-6})} = ${g(1 / (TAU * 500 * 7e-6), 5)}$ Hz.`,
                T`(b) The load and $R_1$ divide the source: $1 \times \dfrac{1000}{1500} = 0.667$ V. The output never reaches 70.7% of the source volt at any frequency, which is why the book’s SPICE plot is “below the cutoff” even at 30 Hz.`,
                T`(c) The Thevenin resistance seen by the capacitor is $500 \parallel 1000 = ${g(Rth82, 4)}\ \Omega$, so the loaded filter cuts off at $\dfrac{1}{2\pi(${g(Rth82, 4)})(7\times10^{-6})} = ${g(1 / (TAU * Rth82 * 7e-6), 4)}$ Hz, where its output is $0.707 \times 0.667 = 0.471$ V.`],
            verify: () => { const lo = vLP(1e-3), f3 = NUM.bisect(f => vLP(f) - lo / Math.SQRT2, 1, 1000); return [peak(f => -Math.abs(cabs(cd(zC(7e-6, f), ser(zR(500), zC(7e-6, f)))) - Math.SQRT1_2), 1, 500), lo, f3]; }}),
        W('8.3', {level: 2, title: 'High-pass filters', text: T`(a) A 1 V source drives a 0.5 µF capacitor in series with a 1 kΩ load. What is the cutoff frequency? (b) A 1 V source drives $R_1 = 200\ \Omega$ in series, with a 100 mH inductor across a 1 kΩ load. What is the load voltage at high frequencies, and (c) at what frequency does it fall to 70.7% of that?`,
            figs: ['8.8', '8.10'],
            parts: [bnum('(a) Cutoff of the capacitive filter', 1 / (TAU * 1000 * 0.5e-6), 'Hz'), bnum('(b) High-frequency load voltage', 1000 / 1200, 'V'), bnum('(c) Cutoff of the inductive filter', Rth83 / (TAU * 0.1), 'Hz')],
            hints: [T`(a) $f_c = 1/(2\pi RC)$ with the load as $R$.`, 'At high frequencies the inductor is nearly open, leaving a resistive divider.', T`Seen from the inductor: $R_\text{th} = 200 \parallel 1000$; $f_c = R_\text{th}/(2\pi L)$.`],
            steps: [T`(a) $f_c = \dfrac{1}{2\pi(1000)(0.5\times10^{-6})} = ${g(1 / (TAU * 1000 * 0.5e-6), 5)}$ Hz.`, T`(b) $1 \times \dfrac{1000}{1200} = ${g(1000 / 1200, 4)}$ V: like the low-pass filter, the series resistor and load divide the signal even in the passband.`,
                T`(c) $R_\text{th} = 200 \parallel 1000 = ${g(Rth83, 4)}\ \Omega$, so $f_c = \dfrac{${g(Rth83, 4)}}{2\pi(0.1)} = ${g(Rth83 / (TAU * 0.1), 4)}$ Hz.`],
            verify: () => { const va = f => cabs(mna(2, [['V', 1, 0, 1], ['C', 1, 2, 0.5e-6], ['R', 2, 0, 1000]], f).v[2]), vb = f => cabs(mna(2, [['V', 1, 0, 1], ['R', 1, 2, 200], ['L', 2, 0, 0.1], ['R', 2, 0, 1000]], f).v[2]);
                const hi = vb(1e7); return [NUM.bisect(f => va(f) - Math.SQRT1_2, 1, 1e5), hi, NUM.bisect(f => vb(f) - hi / Math.SQRT2, 1, 1e5)]; }}),
        W('8.4', {level: 3, title: 'Band-pass filter peak', text: T`A low-pass section ($R_1 = 200\ \Omega$ in series, $C_1 = 2.5\ \mu$F to ground) is followed by a high-pass section ($C_2 = 1\ \mu$F in series, into a 1 kΩ load). The source is 1 V. At what frequency is the load voltage largest, and how large is it? The book notes that the output “never rises above 0.59 volts”.`,
            figs: ['8.14'], parts: [bnum('Frequency of the peak', 1 / (TAU * Math.sqrt(5e-7)), 'Hz'), bnum('Peak load voltage', 1e-3 / 1.7e-3, 'V')], printed: [null, 0.59],
            hints: [T`Find $H(s) = V_\text{load}/V_1$ by nodal analysis at the middle node, with $s = j\omega$.`, T`It comes out as $\dfrac{R_LC_2\,s}{1 + (R_LC_2 + R_1C_1 + R_1C_2)s + R_1C_1R_LC_2\,s^2}$, a second-order band-pass.`, T`A band-pass of the form $\dfrac{as}{1 + bs + cs^2}$ peaks at $\omega = 1/\sqrt{c}$, with gain $a/b$.`],
            steps: [T`At the middle node, the load branch ($C_2$ then $R_L$) has admittance $\dfrac{sC_2}{1 + sR_LC_2}$, and $V_\text{load} = V_2\dfrac{sR_LC_2}{1 + sR_LC_2}$.`,
                T`Putting it together: $H = \dfrac{10^{-3}s}{1 + 1.7\times10^{-3}s + 5\times10^{-7}s^2}$ (with $R_LC_2 = 10^{-3}$, $R_1C_1 = 5\times10^{-4}$, $R_1C_2 = 2\times10^{-4}$).`,
                T`At $\omega = 1/\sqrt{5\times10^{-7}} = ${g(1 / Math.sqrt(5e-7), 5)}$ rad/s the $1$ and $s^2$ terms cancel, so $f = ${g(1 / (TAU * Math.sqrt(5e-7)), 5)}$ Hz and $|H| = 10^{-3}/1.7\times10^{-3} = 10/17 = ${g(1e-3 / 1.7e-3, 4)}$ V.`,
                'The two sections load each other, so even at the peak the load gets less than 0.6 V of the 1 V source.'],
            verify: () => { const v = f => cabs(mna(3, [['V', 1, 0, 1], ['R', 1, 2, 200], ['C', 2, 0, 2.5e-6], ['C', 2, 3, 1e-6], ['R', 3, 0, 1000]], f).v[3]), f = peak(v, 50, 2000); return [f, v(f)]; }}),
        W('8.5', {title: 'Twin-T notch filter', text: T`A twin-T band-stop filter has $R_1 = R_2 = 200\ \Omega$ and $C_1 = 2\ \mu$F in its low-pass T, and $C_2 = C_3 = 1\ \mu$F and $R_3 = 100\ \Omega$ in its high-pass T. It is driven by 1 V and loaded by 1 kΩ. The design rules are $R_1 = R_2 = 2R_3$ and $C_2 = C_3 = C_1/2$, with notch frequency $f_\text{notch} = \dfrac{1}{4\pi R_3C_3}$. Find the notch frequency and the load voltage there.`,
            figs: ['8.18'], parts: [bnum('Notch frequency', 1 / (4 * Math.PI * 100 * 1e-6), 'Hz'), zero('Load voltage at the notch', 'V', 0.001)],
            hints: ['Check that the values meet the design rules first.', 'At the notch, the currents arriving through the two Ts cancel at the output node.'],
            steps: [T`The rules hold: $200 = 2\times100$ and $1\ \mu\text{F} = 2\ \mu\text{F}/2$.`, T`$f_\text{notch} = \dfrac{1}{4\pi(100)(1\times10^{-6})} = ${g(1 / (4 * Math.PI * 1e-4), 5)}$ Hz.`, 'There the load voltage is zero: the two Ts deliver equal and opposite currents to the output node. Because no current flows in the load at that moment, the notch stays at this frequency whatever the load.'],
            // nodal analysis of the whole network, searched for the frequency of least output
            verify: () => { const v = f => cabs(mna(4, [['V', 1, 0, 1], ['R', 1, 2, 200], ['C', 2, 0, 2e-6], ['R', 2, 3, 200], ['C', 1, 4, 1e-6], ['R', 4, 0, 100], ['C', 4, 3, 1e-6], ['R', 3, 0, 1000]], f).v[3]), f = peak(f => -v(f), 100, 3000); return [f, v(f)]; }}),
        W('8.6', {level: 3, title: 'An L-C low-pass filter that resonates', text: T`A “low-pass” filter has $L_1 = 100$ mH in series, $C_1 = 1\ \mu$F to ground, then $L_2 = 100$ mH in series to a 1 kΩ load; the source is 1 V. (a) At what frequency do $L_1$ and $C_1$ alone resonate? (b) At what frequency is the load voltage actually largest, and (c) how large is it? (d) The cure is to make the source and load resistances equal to $\sqrt{L/C}$. What is that?`,
            figs: ['8.29'],
            parts: [bnum('(a) $L_1$–$C_1$ resonance', 1 / (TAU * Math.sqrt(0.1e-6)), 'Hz'), bnum('(b) Frequency of the peak', w86 / TAU, 'Hz'), bnum('(c) Peak load voltage', cabs(H86(w86)), 'V'), bnum('(d) $\\sqrt{L/C}$', Z0_86, 'Ω')],
            printed: [null, null, null, 316],
            hints: [T`$H = \dfrac{R_L}{R_L + 2sL + s^2LCR_L + s^3L^2C}$ with $s = j\omega$.`, T`Write $x = \omega^2LC$ and $Z_0 = \sqrt{L/C}$: then $|D|^2 = R_L^2(1-x)^2 + Z_0^2\,x(2-x)^2$.`, 'Minimize that over x.'],
            steps: [T`(a) $f = \dfrac{1}{2\pi\sqrt{(0.1)(10^{-6})}} = ${g(1 / (TAU * Math.sqrt(0.1e-6)), 5)}$ Hz.`,
                T`(b) With $R_L = 1000$ and $Z_0^2 = 10^5$, $\dfrac{d|D|^2}{dx} = 0$ gives $3x^2 + 12x - 16 = 0$, so $x = ${g(x86, 5)}$ and $f = ${g(1 / (TAU * Math.sqrt(0.1e-6)), 5)}\sqrt{x} = ${g(w86 / TAU, 5)}$ Hz. (The book’s SPICE sweep, in 47 Hz steps, shows the peak “somewhere around 526 Hz”.)`,
                T`(c) $|D| = ${g(1000 / cabs(H86(w86)), 5)}$, so the load gets $1000/${g(1000 / cabs(H86(w86)), 5)} = ${g(cabs(H86(w86)), 4)}$ V: more than three times the source voltage, and the source current spikes too.`,
                T`(d) $\sqrt{0.1/10^{-6}} = ${g(Z0_86, 4)}\ \Omega$. With 316 Ω in series with the source and a 316 Ω load, the response is flat up to cutoff.`],
            verify: () => { const v = f => cabs(mna(3, [['V', 1, 0, 1], ['L', 1, 2, 0.1], ['C', 2, 0, 1e-6], ['L', 2, 3, 0.1], ['R', 3, 0, 1000]], f).v[3]), f = peak(v, 100, 1000);
                const lc = peak(f => -cabs(ser(zL(0.1, f), zC(1e-6, f))), 100, 1000); // where the series L1–C1 impedance vanishes
                return [lc, f, v(f), Math.sqrt(TAU * 1000 * 0.1 / (TAU * 1000 * 1e-6))]; }})
    ]);

    /* ---- chapter 9 (left out: 9.1, 9.3 to 9.5, without numbers to work, and the design tables of 9.8.2) ---- */
    chapter('lec-ac', {no: 9, title: 'Transformers', url: LB + 'AC_9.html', topic: 'power', level: 1, from: FROM, minutes: '5–10 min',
        prereq: T`Turns ratio $N_p/N_s = V_p/V_s = I_s/I_p$; impedance ratio $= (N_p/N_s)^2$; inductance goes as turns squared.`,
        idea: 'A transformer steps voltage by its turns ratio and current by the inverse, so power is passed through. Seen from the primary, a load looks like its impedance times the turns ratio squared, which lets a transformer match a source to a load.'}, [
        W('9.2', {title: 'A ten-to-one step-down transformer', text: T`In the book’s SPICE model of a transformer, the primary winding has 10 000 H of inductance and the secondary 100 H, closely coupled. The primary is driven by 10 V and the secondary feeds a 1 kΩ load. Treating it as ideal, find the turns ratio, the secondary voltage and current, and the primary current.`,
            parts: [bnum('Turns ratio $N_p : N_s$', 10), bnum('Secondary voltage', 1, 'V'), bnum('Secondary current', 1, 'mA'), bnum('Primary current', 0.1, 'mA')], printed: [10, 0.9962, 0.9962, 0.09975],
            hints: [T`Inductance goes as turns squared, so the turns ratio is $\sqrt{L_p/L_s}$.`, 'Voltage steps down by the ratio; current steps up by it.'],
            steps: [T`$\sqrt{10\,000/100} = 10$: a 10 : 1 step-down transformer.`, T`$V_s = 10/10 = 1$ V; $\;I_s = 1\ \text{V}/1\ \text{k}\Omega = 1$ mA; $\;I_p = 1/10 = 0.1$ mA.`, 'The book’s SPICE run, with a coupling of 0.999, gives 0.9962 V, 0.9962 mA and 0.09975 mA: close to ideal.'],
            // coupled-coil equations with near-perfect coupling, solved for both currents
            verify: () => { const w = TAU * 60, L1 = 1e4, L2 = 100, M = (1 - 1e-9) * Math.sqrt(L1 * L2), j = x => cx(0, w * x);
                const [i1, i2] = complexSolve([[j(L1), cs(cx(0), j(M))], [cs(cx(0), j(M)), ca(j(L2), cx(1000))]], [cx(10), cx(0)]); return [Math.sqrt(L1 / L2), cabs(i2) * 1000, cabs(i2) * 1000, cabs(i1) * 1000]; }}),
        W('9.6', {title: 'Voltage regulation', text: T`The same transformer’s secondary gives 9.990 V with no load and 9.348 V with a 200 Ω load, which the book calls full load. What is its voltage regulation, $\dfrac{V_\text{no load} - V_\text{full load}}{V_\text{full load}} \times 100\%$, and what is the full-load current?`,
            parts: [bnum('Regulation', (9.990 - 9.348) / 9.348 * 100, '%'), bnum('Full-load current', 9.348 / 200 * 1000, 'mA')], printed: [6.8678, 46.74],
            hints: ['Put the two voltages into the formula.', 'Full-load current is the full-load voltage over 200 Ω.'],
            steps: [T`$\dfrac{9.990 - 9.348}{9.348}\times100\% = ${g((9.990 - 9.348) / 9.348 * 100, 5)}\%$.`, T`$I = 9.348/200 = ${g(9.348 / 200 * 1000, 4)}$ mA. Power transformers usually do better than 3%.`],
            // the secondary as a Thevenin source: its internal resistance from the two readings, then the drop it causes
            verify: () => { const rint = 200 * (9.990 / 9.348 - 1); return [rint / 200 * 100, 9.990 / (200 + rint) * 1000]; }}),
        W('9.7', {title: 'Running a 250 V heater from 125 V', text: T`A heating element is rated 1000 W at 250 V. (a) What is its resistance? (b) What power would it give if connected straight to a 125 V supply? (c) Instead, it is fed through a 1 : 2 step-up transformer from the 125 V supply. What current does the primary draw, and (d) what impedance does the 125 V source “see”?`,
            parts: [bnum('(a) Resistance', 62.5, 'Ω'), bnum('(b) Power on 125 V directly', 250, 'W'), bnum('(c) Primary current', 8, 'A'), bnum('(d) Impedance seen by the source', 15.625, 'Ω')], printed: [62.5, 250, 8, 15.625],
            hints: [T`$R = V^2/P$.`, 'Half the voltage means a quarter of the power.', 'The impedance seen at the primary is the load divided by the turns ratio squared.'],
            steps: [T`(a) $R = 250^2/1000 = 62.5\ \Omega$, drawing 4 A at 250 V.`, T`(b) $P = 125^2/62.5 = 250$ W: a quarter of its rating.`, T`(c) The transformer gives the element its full 250 V and 4 A, 1000 W; the primary carries the same power at 125 V, so $I_p = 1000/125 = 8$ A.`, T`(d) $Z = 125/8 = 15.625\ \Omega = 62.5/2^2$: the impedance ratio is the turns ratio squared.`],
            verify: () => { const r = 250 / (1000 / 250), n = 2, vs = 125 * n, ip = (vs / r) * n; return [r, 125 * 125 / r, ip, r / (n * n)]; }}),
        W('9.7', {title: 'Matching a speaker', text: T`An audio amplifier has an internal impedance of 500 Ω and can deliver full power only to a 500 Ω load. It is to drive an 8 Ω speaker through a matching transformer. What impedance ratio and what turns ratio are needed?`,
            figs: ['9.42'], parts: [bnum('Impedance ratio $Z_p/Z_s$', 500 / 8), bnum('Turns ratio $N_p/N_s$', Math.sqrt(500 / 8))], printed: [62.5, 7.906],
            hints: ['The 8 Ω speaker must look like 500 Ω from the amplifier side.', 'The turns ratio is the square root of the impedance ratio.'],
            steps: [T`Impedance ratio $= 500 : 8 = 62.5 : 1$.`, T`Turns ratio $= \sqrt{62.5} = ${g(Math.sqrt(62.5), 4)} : 1$, with the many-turn winding facing the amplifier.`],
            // find by bisection the turns ratio at which the reflected speaker takes the most power from the amplifier
            verify: () => { const pw = n => { const z = 8 * n * n, i = 1 / (500 + z); return i * i * z; }; const n = NUM.bisect(n => pw(n * 1.000001) - pw(n), 1, 30); return [n * n, n]; }}),
        W('9.8', {title: 'Winding currents from the VA rating', text: T`A transformer is rated 1 kVA, with a 120 V primary and a 48 V secondary. What is the largest current each winding may carry?`,
            parts: [bnum('Primary current', 1000 / 120, 'A'), bnum('Secondary current', 1000 / 48, 'A')], printed: [8.333, 20.833],
            hints: ['Each winding’s current is the VA rating divided by its voltage.'],
            steps: [T`$I_p = 1000/120 = ${g(1000 / 120, 4)}$ A.`, T`$I_s = 1000/48 = ${g(1000 / 48, 5)}$ A. The secondary carries 2.5 times the primary current, the inverse of the 120 : 48 voltage ratio.`],
            verify: () => { const ip = 1000 / 120; return [ip, ip * 120 / 48]; }})
    ]);

    /* ---- chapter 10 (left out: 10.3, 10.4 and 10.6, without numbers, and the harmonics of 10.7 and 10.8) ---- */
    const Va = cp(120, 0), Vb = cp(120, 120), Vc = cp(120, 240), Ia = cp(83.33, 0), Ib = cp(83.33, 120), Ic = cp(83.33, 240), Vab = cs(Va, Vb);
    chapter('lec-ac', {no: 10, title: 'Polyphase AC Circuits', url: LB + 'AC_10.html', topic: 'power', level: 1, from: FROM, minutes: '10–15 min',
        prereq: T`$P = VI$ for resistive loads; phasor addition; in wye $V_\text{line} = \sqrt3\,V_\text{phase}$, in delta $I_\text{line} = \sqrt3\,I_\text{phase}$.`,
        idea: 'Higher voltage moves the same power with less current and lighter wire. Shifting the sources 120° apart instead of 180° lowers the voltage between hot wires, and with three balanced phases the neutral current cancels altogether.'}, [
        W('10.1', {title: 'Split-phase power', text: T`Two 10 kW resistive loads are to be powered. (a) Connected in parallel to a 120 V source, what total current flows? (b) With loads redesigned for 240 V and connected in parallel to 240 V, what total current flows? (c) With the original 120 V loads connected in series across 240 V, what current flows, and (d) what voltage is across each load?`,
            figs: ['10.2', '10.3'], parts: [bnum('(a) Total current at 120 V', 20000 / 120, 'A'), bnum('(b) Total current at 240 V', 20000 / 240, 'A'), bnum('(c) Current, loads in series', 10000 / 120, 'A'), bnum('(d) Voltage on each load', 120, 'V')], printed: [166.67, 83.33, 83.33, 120],
            hints: [T`$I = P/V$ for each load.`, 'Two equal loads in series share the 240 V equally.'],
            steps: [T`(a) Each load draws $10\,000/120 = 83.33$ A, so the wires carry $166.7$ A (1/0 gauge wire).`, T`(b) Each draws $10\,000/240 = 41.67$ A; total $83.33$ A: half the current for the same power.`, T`(c), (d) In series, the two 1.44 Ω loads take $240/2.88 = 83.33$ A, with 120 V each: 240 V on the wires, but only 120 V across each load. Adding a neutral at the midpoint gives the North American 120/240 V system.`],
            verify: () => { const r = 120 * 120 / 10000; return [2 * 120 / r, 2 * 240 / (240 * 240 / 10000), 240 / (2 * r), 240 / (2 * r) * r]; }}),
        W('10.2', {title: 'Two sources 120° apart', text: T`Two 120 V sources share a neutral, as in split-phase, but they are 120° apart: $120\ \text{V}\angle0^\circ$ and $120\ \text{V}\angle120^\circ$. Each feeds a 10 kW resistive load (83.33 A). (a) What is the voltage between the two hot wires? (b) What current does the neutral carry? (c) A third 120 V source at 240° and a third 10 kW load are added on the same neutral. What does the neutral carry now?`,
            figs: ['10.9'], note: POLAR,
            parts: [bnum('(a) Hot-to-hot voltage, magnitude', cabs(Vab), 'V'), ang('(a) Hot-to-hot voltage, angle', cphase(Vab)), bnum('(b) Neutral current', cabs(ser(Ia, Ib)), 'A'), zero('(c) Neutral current with three loads', 'A', 0.05)],
            printed: [207.85, -30, 83.33, null],
            hints: [T`$E = (120\angle0^\circ) - (120\angle120^\circ)$.`, 'By KCL at the node where the loads meet, the neutral carries the sum of the two load currents.'],
            steps: [T`(a) $120 - (-60 + j103.92) = 180 - j103.92$ V $= ${pol(Vab, 5)}$ V: about 208 V, so this is a 120/208 V system.`, T`(b) $I_n = -(83.33\angle0^\circ + 83.33\angle120^\circ) = ${pol(cs(cx(0), ser(Ia, Ib)), 4)}$ A: the neutral carries a full 83.33 A, as much as each hot wire.`, T`(c) Adding $83.33\angle240^\circ$ makes the three currents sum to zero: the neutral carries nothing, and 30 kW now travels on what are, in effect, three wires.`],
            // the waveforms sampled and subtracted, then the fundamental fitted back; KCL by samples for the neutral
            verify: () => { const v = fit(th => wave(Va)(th) - wave(Vb)(th)), n2 = fit(th => wave(Ia)(th) + wave(Ib)(th)), n3 = fit(th => wave(Ia)(th) + wave(Ib)(th) + wave(Ic)(th)); return [cabs(v), cphase(v), cabs(n2), cabs(n3)]; }}),
        W('10.5', {title: 'Delta source, delta load', text: T`A delta-connected source of three 120 V windings (at 0°, 120° and 240°) feeds a delta of three 10 kW resistive loads. Find the current in each load (and winding) and the current in each line.`,
            figs: ['10.36'], parts: [bnum('Phase current', 10000 / 120, 'A'), bnum('Line current', R3 * 10000 / 120, 'A')], printed: [83.33, 144.34],
            hints: ['Each load has 120 V across it.', T`In delta, $I_\text{line} = \sqrt3\,I_\text{phase}$.`],
            steps: [T`$I_\text{phase} = 10\,000/120 = 83.33$ A.`, T`$I_\text{line} = \sqrt3 \times 83.33 = ${g(R3 * 10000 / 120, 5)}$ A. Each line carries the difference of two phase currents 120° apart. Three wires of this size carry 30 kW at 120 V with less copper than a single-phase system would need.`],
            // KCL at one corner of the load delta: the line current is the difference of two phase-current phasors
            verify: () => { const iab = cp(10000 / 120, 0), ica = cp(10000 / 120, 240); return [cabs(iab), cabs(cs(iab, ica))]; }})
    ]);

    /* ---- chapter 11 (left out: 11.1, which 11.2 continues) ---- */
    const Z11 = ser(zR(60), zL(0.16, 60)), I11 = 120 / cabs(Z11), P11 = I11 * I11 * 60, Q11 = I11 * I11 * Z11.im, S11 = I11 * 120;
    const X11 = 120 * 120 / Q11, C11 = 1 / (TAU * 60 * X11), Zc11 = par(zC(22e-6, 60), Z11), It11 = 120 / cabs(Zc11);
    const S114 = 9.615 * 240, Q114 = Math.sqrt(S114 ** 2 - 1500 ** 2), C114 = Q114 / (240 * 240 * TAU * 60), Qc114 = 240 * 240 * TAU * 60 * 80e-6, I114 = Math.hypot(1500, Q114 - Qc114) / 240;
    chapter('lec-ac', {no: 11, title: 'Power Factor', url: LB + 'AC_11.html', topic: 'power', level: 1, from: FROM, minutes: '10–15 min',
        prereq: T`True power $P = I^2R$, reactive power $Q = I^2X$, apparent power $S = IE$; $S^2 = P^2 + Q^2$; $X_C = 1/(2\pi fC)$.`,
        idea: 'Reactive current carries no net energy but still loads the wiring. Power factor P/S measures how much of the current does useful work; a capacitor in parallel with an inductive load supplies the reactive power locally and brings it toward 1.'}, [
        W('11.2', {title: 'True, reactive and apparent power', text: T`A 120 V, 60 Hz source supplies a load of 160 mH in series with 60 Ω. Find the current, the true power, the reactive power and the apparent power.`,
            figs: ['11.5'], parts: [bnum('Current', I11, 'A'), bnum('True power $P$', P11, 'W'), bnum('Reactive power $Q$', Q11, 'VAR'), bnum('Apparent power $S$', S11, 'VA')], printed: [1.410, 119.365, 119.998, 169.256],
            hints: [T`$X_L = 2\pi(60)(0.16) = 60.319\ \Omega$; $|Z| = \sqrt{60^2 + 60.319^2}$.`, T`$P = I^2R$, $Q = I^2X$, $S = I^2|Z|$.`],
            steps: [T`$Z = 60 + j${g(Z11.im, 5)} = ${pol(Z11, 5)}\ \Omega$, so $I = 120/${g(cabs(Z11), 5)} = ${g(I11, 4)}$ A.`, T`$P = I^2R = ${g(P11, 6)}$ W; $\;Q = I^2X_L = ${g(Q11, 6)}$ VAR; $\;S = IE = ${g(S11, 6)}$ VA.`, T`Check: $\sqrt{${g(P11, 6)}^2 + ${g(Q11, 6)}^2} = ${g(Math.hypot(P11, Q11), 6)}$ VA, the power triangle.`],
            // sample v and i over a cycle: P is the mean of v·i, S the product of the RMS values
            verify: () => { const z = Z11, w = TAU * 60, ip = 120 * Math.SQRT2 / cabs(z), ph = Math.atan2(z.im, z.re), v = t => 120 * Math.SQRT2 * Math.sin(w * t), i = t => ip * Math.sin(w * t - ph), T60 = 1 / 60;
                const p = NUM.simpson(t => v(t) * i(t), 0, T60, 600) / T60, irms = Math.sqrt(NUM.simpson(t => i(t) ** 2, 0, T60, 600) / T60), s = 120 * irms; return [irms, p, Math.sqrt(s * s - p * p), s]; }}),
        W('11.3', {level: 2, title: 'Correcting a power factor', text: T`For the same load (160 mH in series with 60 Ω on 120 V, 60 Hz): (a) what is the power factor? (b) What parallel capacitor would supply all of its reactive power? (c) The book uses a 22 µF capacitor. What total current does the source then supply, and (d) what is the phase angle of the total impedance?`,
            figs: ['11.5'],
            parts: [bnum('(a) Power factor', P11 / S11), bnum('(b) Capacitance for full correction', C11 * 1e6, 'µF'), bnum('(c) Total current with 22 µF', It11 * 1000, 'mA'), ang('(d) Angle of the total impedance', cphase(Zc11), 0.05)],
            printed: [0.705, 22.105, 994.7, 0.2724],
            hints: [T`$\text{PF} = P/S$, or $\cos$ of the impedance angle.`, T`The capacitor must supply $Q = 119.998$ VAR at 120 V: $X_C = E^2/Q$, then $C = 1/(2\pi fX_C)$.`, T`With 22 µF, $Z_\text{total} = Z_C \parallel (Z_L + Z_R)$.`],
            steps: [T`(a) $\text{PF} = ${g(P11, 6)}/${g(S11, 6)} = ${g(P11 / S11, 4)} = \cos ${g(cphase(Z11), 5)}^\circ$.`, T`(b) $X_C = 120^2/${g(Q11, 6)} = ${g(X11, 6)}\ \Omega$, so $C = \dfrac{1}{2\pi(60)(${g(X11, 6)})} = ${g(C11 * 1e6, 5)}\ \mu$F.`,
                T`(c) With 22 µF ($X_C = ${g(1 / (TAU * 60 * 22e-6), 5)}\ \Omega$): $Z_\text{total} = ${pol(Zc11, 5)}\ \Omega$, so $I = 120/${g(cabs(Zc11), 5)} = ${g(It11 * 1000, 4)}$ mA, down from 1.410 A.`,
                T`(d) The angle is $${g(cphase(Zc11), 3)}^\circ$, a power factor of 0.99999. The load itself still draws 1.41 A and 119.365 W; only the current in the supply wiring has fallen.`],
            // solved by nodal analysis with the capacitor in place: the load's own P and Q, then the circuit's input
            verify: () => { const r = mna(2, [['V', 1, 0, 120], ['C', 1, 0, 22e-6], ['L', 1, 2, 0.16], ['R', 2, 0, 60]], 60), z = cd(cx(120), r.i[0]), il = cabs(r.v[2]) / 60, p = il * il * 60, q = il * il * TAU * 60 * 0.16;
                return [p / (120 * il), q / (120 * 120 * TAU * 60) * 1e6, cabs(r.i[0]) * 1000, cphase(z)]; }}),
        W('11.4', {level: 2, title: 'Power factor from meter readings', text: T`A load on a 240 V, 60 Hz supply draws 9.615 A, and a wattmeter reads 1.5 kW. Find the apparent power, the power factor and the reactive power, and the parallel capacitance that would correct the power factor to 1. The book fits an 80 µF capacitor: what current does the source then supply?`,
            figs: ['11.13', '11.15'],
            parts: [bnum('Apparent power', S114 / 1000, 'kVA'), bnum('Power factor', 1500 / S114), bnum('Reactive power', Q114 / 1000, 'kVAR'), bnum('Capacitance for PF = 1', C114 * 1e6, 'µF'), bnum('Source current with 80 µF', I114, 'A')],
            printed: [2.308, 0.65, 1.754, 80.761, 6.25],
            hints: [T`$S = IE$; $\text{PF} = P/S$; $Q = \sqrt{S^2 - P^2}$.`, T`$X_C = E^2/Q$ and $C = 1/(2\pi fX_C)$.`, T`80 µF supplies $E^2\cdot2\pi fC$ VAR; what is left over sets the new $S$.`],
            steps: [T`$S = 9.615 \times 240 = ${g(S114 / 1000, 4)}$ kVA; $\;\text{PF} = 1.5/${g(S114 / 1000, 4)} = ${g(1500 / S114, 3)}$.`, T`$Q = \sqrt{${g(S114, 5)}^2 - 1500^2} = ${g(Q114 / 1000, 4)}$ kVAR. The book takes it to be inductive, as for a motor.`,
                T`$X_C = 240^2/${g(Q114, 5)} = ${g(240 * 240 / Q114, 5)}\ \Omega$, so $C = ${g(C114 * 1e6, 4)}\ \mu$F. (The book, rounding Q to 1.754 kVAR, gets 80.761 µF.)`,
                T`An 80 µF capacitor supplies $${g(Qc114 / 1000, 4)}$ kVAR, leaving $${g(Q114 - Qc114, 3)}$ VAR. Then $S = \sqrt{1500^2 + ${g(Q114 - Qc114, 3)}^2} = ${g(Math.hypot(1500, Q114 - Qc114), 6)}$ VA and $I = ${g(I114, 4)}$ A, down from 9.615 A.`],
            // the load modelled as R in series with L (from P and I), then the capacitor added and the circuit solved
            verify: () => { const R = 1500 / 9.615 ** 2, X = Math.sqrt((240 / 9.615) ** 2 - R * R), L = X / (TAU * 60);
                const r0 = mna(2, [['V', 1, 0, 240], ['R', 1, 2, R], ['L', 2, 0, L]], 60), s = 240 * cabs(r0.i[0]), q = cabs(r0.i[0]) ** 2 * X, r1 = mna(2, [['V', 1, 0, 240], ['C', 1, 0, 80e-6], ['R', 1, 2, R], ['L', 2, 0, L]], 60);
                return [s / 1000, cabs(r0.i[0]) ** 2 * R / s, q / 1000, q / (240 * 240 * TAU * 60) * 1e6, cabs(r1.i[0])]; }})
    ]);

    /* ---- chapter 12 (left out: 12.2 to 12.6, no worked numbers) ---- */
    const AV = Math.PI / (2 * Math.SQRT2); // RMS over average for a sine
    chapter('lec-ac', {no: 12, title: 'AC Metering Circuits', url: LB + 'AC_12.html', topic: 'measurement', level: 2, from: FROM, minutes: '10–15 min',
        prereq: 'RMS, average and peak values of sine, square and triangle waves.',
        idea: 'An average-responding meter rectifies the signal and scales its average by the sine wave’s RMS-to-average ratio. It reads true RMS only for sine waves: for other shapes its reading is off by the ratio of their form factors.'}, [
        W('12.1', {title: 'An average-responding meter on other waveforms', text: T`A rectifier-type meter responds to the average of the rectified wave, and its scale is calibrated to show RMS for sine waves. Using the factors in the figure: (a) by what factor does the meter multiply the average? (b) What does it show for a triangle wave of 10 V peak, and (c) what is that wave’s true RMS value? (d) What does it show for a square wave of 10 V peak (true RMS 10 V)?`,
            figs: ['12.7'], parts: [bnum('(a) Scale factor', AV), bnum('(b) Reading, triangle', AV * 5, 'V'), bnum('(c) True RMS, triangle', 10 / R3, 'V'), bnum('(d) Reading, square', AV * 10, 'V')], printed: [1.1099, null, null, null],
            changes: 'Built from the book’s worked factors (sine 0.707/0.637, triangle 0.577/0.5); the 10 V waves are chosen here, after the 10 V waves of the book’s section 1.3. Hints and worked steps added.',
            hints: ['For a sine wave, RMS = 0.707 × peak and average = 0.637 × peak.', 'The meter shows its scale factor times the average, whatever the wave.'],
            steps: [T`(a) $0.707/0.637 = 1.11$ (exactly $\pi/(2\sqrt2) = ${g(AV, 5)}$; the book’s rounded factors give 1.1099).`, T`(b) The triangle’s average is $0.5 \times 10 = 5$ V, so the meter shows $1.111 \times 5 = ${g(AV * 5, 4)}$ V.`,
                T`(c) True RMS is $0.577 \times 10 = ${g(10 / R3, 4)}$ V: the meter reads ${g((AV * 5 / (10 / R3) - 1) * 100, 2)}% low. The book notes the triangle’s own RMS-to-average ratio is 1.154, not 1.11.`, T`(d) The square wave’s average is 10 V, so the meter shows $${g(AV * 10, 4)}$ V, 11% high. For non-sine waves, use a true-RMS meter.`],
            // numerical integration of each waveform’s rectified average and RMS over a cycle
            verify: () => { const avg = f => NUM.simpson(t => Math.abs(f(t)), 0, 1, 2000), rms = f => Math.sqrt(NUM.simpson(t => f(t) ** 2, 0, 1, 2000)), sine = t => Math.sin(TAU * t), tri = t => 10 * (1 - 4 * Math.abs(((t + 0.25) % 1) - 0.5)), sq = t => (t % 1 < 0.5 ? 10 : -10);
                const k = rms(sine) / avg(sine); return [k, k * avg(tri), rms(tri), k * NUM.simpson(t => 10, 0, 1, 2)]; }})
    ]);

    /* ---- chapter 13 (left out: the motor descriptions without numbers) ---- */
    chapter('lec-ac', {no: 13, title: 'AC Motors', url: LB + 'AC_13.html', topic: 'motors', level: 1, from: FROM, minutes: '5–10 min',
        prereq: T`Synchronous speed $N_s = 120f/P$ rpm for $P$ poles; slip $s = (N_s - N)/N_s$.`,
        idea: 'The stator’s field turns once per cycle for each pair of poles, so more poles mean a slower synchronous speed. An induction rotor lags that field by a few percent of slip, and the rotor current alternates at the slip frequency.'}, [
        W('13.2', {title: 'Synchronous speeds', text: T`(a) At what speed does a 2-pole synchronous motor turn on 60 Hz? (b) A 12-pole motor on 60 Hz? (c) A clock motor must turn at 600 rpm on 50 Hz. How many poles does it need? (d) At what speed does a 4-pole (per phase) three-phase synchronous motor turn on 50 Hz?`,
            figs: ['13.8'], parts: [bnum('(a) 2 poles, 60 Hz', 3600, 'rpm'), bnum('(b) 12 poles, 60 Hz', 600, 'rpm'), bnum('(c) Poles for 600 rpm at 50 Hz', 10), bnum('(d) 4 poles, 50 Hz', 1500, 'rpm')], printed: [3600, 600, 10, 1500],
            hints: [T`$N_s = 120f/P$.`, 'A 2-pole motor turns once per cycle: 60 revolutions per second on 60 Hz.'],
            steps: [T`(a) $120(60)/2 = 3600$ rpm.`, T`(b) $120(60)/12 = 600$ rpm: six times as many poles, one sixth of the speed.`, T`(c) $P = 120f/N_s = 120(50)/600 = 10$ poles: five pole pairs, so the rotor turns $50/5 = 10$ times a second.`, T`(d) $120(50)/4 = 1500$ rpm (1800 rpm on 60 Hz).`],
            // the field advances one pole pair per cycle: count revolutions per second, and search over even pole counts
            verify: () => { const rpm = (p, f) => f / (p / 2) * 60; let p = 2; while (rpm(p, 50) > 600) p += 2; return [rpm(2, 60), rpm(12, 60), p, rpm(4, 50)]; }}),
        W('13.5', {title: 'Variable-reluctance stepper', text: T`A variable-reluctance stepper motor has 12 stator poles and 8 rotor teeth. Find the stator pole spacing, the rotor tooth spacing, the step angle (their difference) and the number of steps per revolution.`,
            figs: ['13.28'], parts: [bnum('Stator angle', 30, '°'), bnum('Rotor angle', 45, '°'), bnum('Step angle', 15, '°'), bnum('Steps per revolution', 24)], printed: [30, 45, 15, null],
            hints: [T`$\Theta_S = 360^\circ/N_S$ and $\Theta_R = 360^\circ/N_R$.`, T`Step angle $\Theta_{ST} = \Theta_R - \Theta_S$.`],
            steps: [T`$\Theta_S = 360/12 = 30^\circ$; $\;\Theta_R = 360/8 = 45^\circ$.`, T`$\Theta_{ST} = 45 - 30 = 15^\circ$. As the stator field moves 30° clockwise, the nearest rotor tooth is pulled in from 15° the other way, so the rotor turns 15° counterclockwise.`, T`$360/15 = 24$ steps per revolution.`],
            // step through the energized poles and find the smallest turn that lines a rotor tooth up with the next pole
            verify: () => { const step = Math.min(...[...Array(8).keys()].map(j => Math.abs(30 - 45 * j)).filter(a => a > 1e-9)); return [360 / 12, 360 / 8, step, 360 / step]; }}),
        W('13.7', {title: 'Slip and rotor frequency', text: T`A three-phase induction motor has 4 poles per phase and runs on 50 Hz. (a) What is its synchronous speed? (b) At full load the slip is 5%: how fast does the rotor turn, and (c) at what frequency does current alternate in the rotor?`,
            figs: ['13.57'], parts: [bnum('(a) Synchronous speed', 1500, 'rpm'), bnum('(b) Rotor speed', 1425, 'rpm'), bnum('(c) Rotor frequency', 2.5, 'Hz')], printed: [1500, null, 2.5],
            hints: [T`$N_s = 120f/P$.`, T`$N = N_s(1 - s)$ and $f_r = s\,f$.`],
            steps: [T`(a) $120(50)/4 = 1500$ rpm.`, T`(b) $1500(1 - 0.05) = 1425$ rpm.`, T`(c) $f_r = 0.05 \times 50 = 2.5$ Hz: the field sweeps past the rotor only 75 rpm faster than it turns.`],
            verify: () => { const ns = 50 / 2 * 60, n = ns * 0.95; return [ns, n, (ns - n) / 60 * (4 / 2)]; }})
    ]);

    /* ---- chapter 14 (left out: 14.1 to 14.3 and 14.6, without worked numbers; 14.8) ---- */
    const MI = 186000, FT = 5280; // the book's speed of light, miles per second
    const lam50 = MI * 0.85 * FT / 50e6;
    const abcd = (z0, bl, zl) => cd(ca(cm(cx(Math.cos(bl)), zl), cx(0, z0 * Math.sin(bl))), ca(cx(Math.cos(bl)), cm(cx(0, Math.sin(bl) / z0), zl))); // line input impedance
    chapter('lec-ac', {no: 14, title: 'Transmission Lines', url: LB + 'AC_14.html', topic: 'rfcircuits', level: 1, from: FROM, minutes: '5–15 min',
        prereq: T`Velocity factor $v/c$; wavelength $\lambda = v/f$; the book takes $c = 186\,000$ miles per second (5280 feet to the mile).`,
        idea: 'A signal travels down a line at a fraction of the speed of light. Once a line is a sizeable fraction of a wavelength, its own impedance matters: a quarter-wave section transforms a load impedance, which lets it match a source to a load.'}, [
        W('14.4', {title: 'Echo time on a mile of cable', text: T`A 1-mile length of 50 Ω coaxial cable has a velocity factor of 0.66. How long does a pulse take to travel to the far end, and how long until its reflection returns to the source?`,
            parts: [bnum('One-way time', 1 / (0.66 * MI) * 1e6, 'µs'), bnum('Round trip', 2 / (0.66 * MI) * 1e6, 'µs')], printed: [8.146, 16.292],
            hints: [T`Speed in the cable $= 0.66 \times 186\,000$ miles per second.`],
            steps: [T`$v = 0.66 \times 186\,000 = 122\,760$ miles/s, so one mile takes $1/122\,760$ s $= ${g(1e6 / (0.66 * MI), 4)}\ \mu$s.`, T`The round trip is twice that, $${g(2e6 / (0.66 * MI), 5)}\ \mu$s. For that long after the cable is connected, a battery “sees” a 50 Ω resistor, whatever is at the far end.`],
            // the same trip in SI units: 1609.344 m at 0.66 of 299 792 458 m/s
            verify: () => { const t = 1609.344 / (0.66 * 299792458) * 1e6; return [t, 2 * t]; }}),
        W('14.5', {title: 'Long and short lines', text: T`(a) What is the wavelength of a 60 Hz signal in free space, in miles? (b) Taking a line to be “long” once it reaches a quarter wavelength, how long must a 60 Hz power line be? (c) What is the free-space wavelength of a 100 MHz signal, in feet? (d) In a cable with a velocity factor of 0.66, what length is a quarter wavelength at 100 MHz?`,
            parts: [bnum('(a) Wavelength at 60 Hz', MI / 60, 'miles'), bnum('(b) Quarter wavelength at 60 Hz', MI / 240, 'miles'), bnum('(c) Wavelength at 100 MHz', MI * FT / 1e8, 'ft'), bnum('(d) Quarter wavelength in the cable', 0.66 * MI * FT / 4e8, 'ft')], printed: [3100, 775, 9.8202, 1.62],
            hints: [T`$\lambda = v/f$.`, 'In the cable the speed, and so the wavelength, is 0.66 of free space.'],
            steps: [T`(a) $186\,000/60 = 3100$ miles.`, T`(b) $3100/4 = 775$ miles: power lines are almost always “short”.`, T`(c) $186\,000 \times 5280/10^8 = ${g(MI * FT / 1e8, 5)}$ ft.`, T`(d) $0.66 \times ${g(MI * FT / 1e8, 5)}/4 = ${g(0.66 * MI * FT / 4e8, 4)}$ ft: at radio frequencies, a couple of feet of cable is already “long”.`],
            // count cycles: in one second the signal travels v and completes f cycles
            verify: () => { const per = (v, f) => v / f; return [per(MI, 60), per(MI, 60) / 4, per(MI * FT, 1e8), per(0.66 * MI * FT, 1e8) / 4]; }}),
        W('14.7', {level: 2, title: 'Quarter-wave impedance transformer', text: T`(a) A 75 Ω line a quarter wavelength long ends in a 100 Ω load. What impedance does the source see at the line’s input? (b) A 300 Ω load is to be matched to a 75 Ω source at 50 MHz with a quarter-wave section of line. What characteristic impedance does the section need? (c) With a velocity factor of 0.85, what is the wavelength in the line, and (d) how long is the section?`,
            parts: [bnum('(a) Input impedance', 75 * 75 / 100, 'Ω'), bnum('(b) Line impedance', Math.sqrt(75 * 300), 'Ω'), bnum('(c) Wavelength in the line', lam50, 'ft'), bnum('(d) Section length', lam50 / 4, 'ft')], printed: [56.25, 150, 16.695, 4.1738],
            hints: [T`A quarter-wave line gives $Z_\text{in} = Z_0^2/Z_\text{load}$, that is $Z_0 = \sqrt{Z_\text{in}Z_\text{load}}$.`, T`$\lambda = 0.85 \times 186\,000 \times 5280/(50\times10^6)$ ft.`],
            steps: [T`(a) $75^2/100 = 56.25\ \Omega$. (The book’s figure 14.61 shows this, though its caption says 100 Ω, the half-wave result.)`, T`(b) $Z_0 = \sqrt{75 \times 300} = \sqrt{22\,500} = 150\ \Omega$.`,
                T`(c) $v = 0.85 \times 186\,000 = 158\,100$ miles/s; $\lambda = 158\,100/(50\times10^6) = 0.003162$ miles $= ${g(lam50, 5)}$ ft.`, T`(d) $${g(lam50, 5)}/4 = ${g(lam50 / 4, 5)}$ ft. It matches only at 50 MHz and its odd harmonics.`],
            // the line's chain matrix at a quarter wave (βl = π/2), and a search for the Z0 that presents 75 Ω
            verify: () => { const zin = abcd(75, Math.PI / 2, cx(100)), z0 = NUM.bisect(z => cabs(abcd(z, Math.PI / 2, cx(300))) - 75, 76, 299), lam = 0.85 * MI * FT / 50e6; return [cabs(zin), z0, lam, lam / 4]; }})
    ]);
}
