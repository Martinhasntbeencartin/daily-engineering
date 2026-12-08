/* Tony R. Kuphaldt, Lessons in Electric Circuits, Volume III: Semiconductors (CC BY 4.0), from the author's site at
   ibiblio.org. Like the AC volume (book-lec-ac.js), it sets no exercises, so the problems here are its worked
   examples rebuilt as problems: the book's own circuits and numbers, with the reader now doing the working. Each is
   named by its section ("section 4.10, worked example 3") and links to that section of the book's web edition;
   the biasing examples of 4.10 link to their own subsections. `printed` holds the book's own results, which the test
   suite compares with ours.
   verify() recomputes every answer by another route: the attenuators by searching for the resistors that give the
   right input impedance and loss, the clippers and the zener regulators by solving the node equation with
   piecewise-linear diodes, the voltage doubler by stepping its capacitors' charge cycle by cycle, the bias circuits
   by solving their loop equations numerically, the relaxation oscillator by integrating its capacitor's charge,
   the op-amp circuits by nodal analysis with a finite open-loop gain, and the divider supply's best efficiency by
   a search over the load.
   Figures are the book's own, cropped from its PDF. The bias circuits of 4.10 are trimmed to the circuit alone (the
   book prints the design formulas beside them), the doubler to its part (a) (part (c) is labelled with the output
   voltage), and the UJT oscillator loses its last line, which works out the frequency.
   Five slips in the book are noted in the steps: the UJT oscillator frequency (1.39 kHz for 721 Hz), the PUT
   resistor limit (755 kΩ for 775 kΩ), the cascode divider's R2 (210 kΩ for 188 kΩ), and in 9.2 the load for best
   efficiency (5 Ω, the full load, for 6.1 Ω) and the full-load "heat" (12.5 W is the input power; 11.25 W is lost).
   Left out: chapter 2 (device physics, no calculations), the rectifier, clamper and special-diode sections whose
   numbers are SPICE readings, the transistor and FET chapters' simulation sweeps, chapters 5 and 6 (mostly
   "pending" in this edition), the computational circuits of 9.7 (no numbers), and chapters 10 to 13. */
{
    const LB = 'https://ibiblio.org/kuphaldt/electricCircuits/Semi/';
    book('lec-semi', {
        title: 'Lessons in Electric Circuits, Volume III: Semiconductors', short: 'Kuphaldt, LEC III', author: 'Tony R. Kuphaldt', kind: 'Open textbook',
        url: LB + 'index.html', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', chapterCount: 13, unit: 'problem', // worked examples, not the book's exercises
        about: 'The semiconductor volume of Tony R. Kuphaldt’s open textbook series: decibels and attenuators, diode clippers, multipliers and zener regulators, transistor amplifiers and bias design, thyristor oscillators, op-amps and a simple power supply. The book sets no exercises, so these are its worked examples rebuilt as problems. Levels 1–3.',
        changes: 'A worked example from the book, rebuilt as a problem: the book’s circuit and numbers, now for the reader to work out. Named by its section. Wording edited and typeset; any figure is the book’s own, some trimmed so they do not show the answer. Answers worked out and checked independently; hints and worked steps added.'
    });
    Object.assign(BOOKS['lec-semi'].figures, {
        '1.11': [336, 108, 'Two attenuator sections between input and output terminals. Left, a T attenuator: two resistors in series along the top with a resistor from their junction down to the bottom line. Right, a Π attenuator: one resistor along the top with a resistor from each end down to the bottom line.'],
        '3.34': [275, 159, 'A 5 V peak, 1 kHz source V3 drives node 2 through a 1.0 kΩ resistor. From node 2, diode D1 points down to the + terminal of a 1.3 V source V1, and diode D2 points up from the + terminal of a −2.3 V source V2; both sources return to ground. The output is taken at node 2.'],
        '3.39': [217, 101, 'Half-wave voltage doubler: a source labelled 5 V p-p, 0 V offset, 1 kHz, drives a 1000 pF capacitor C2 to node 1; diode D2 points up from ground to node 1; diode D1 runs from node 1 to node 2, where a 1000 pF capacitor C1 goes to ground.'],
        '3.58': [323, 83, 'Zener regulator: a variable DC supply feeds a resistor in series with a reverse-biased zener diode; the output across the zener is marked “≈ 12.6 V”.'],
        '4.85': [175, 151, 'Base bias: an NPN transistor with RB from the supply to its base and RC from the supply to its collector, emitter grounded, powered by VCC; the base-emitter drop is marked VBE = 0.7 V.'],
        '4.86': [171, 187, 'Collector-feedback bias: an NPN transistor with RC from VCC to the collector and RB from the collector to the base, emitter grounded; VC marks the collector voltage and the base-emitter drop is VBE = 0.7 V.'],
        '4.87': [146, 246, 'Emitter bias: an NPN transistor with RC from VCC to the collector, RE from the emitter to ground, and RB from a separate base supply VBB to the base; a green arrow marks the KVL loop through VBB, RB, VBE and RE.'],
        '4.89': [508, 191, 'Two common-emitter amplifiers fed through a coupling capacitor from a source Vin with resistance Rin. Left, with RC, RB, RE and VCC unlabelled. Right, with RC = 4.7k, RB = 33k and RE = 470, and a bypass capacitor Cbypass across RE.'],
        '4.92': [454, 200, 'Left, emitter bias: RC, RB = 33k from VBB, RE = 470 and VCC = 10 V. Right, the same amplifier with the base supply replaced by a voltage divider of R1 (from VCC) and R2 (to ground), both marked “?”.'],
        '4.93': [215, 252, 'Cascode amplifier: Q1 (common base) stacked on Q2 (common emitter) between VCC and ground, with collector load RL and output Vo. Q1’s base is biased from VB1 through RB1 with a capacitor to ground; Q2’s base is biased from VB2 through RB2, and the input Vi is coupled to it by a capacitor. Point A is the junction of Q1’s emitter and Q2’s collector.'],
        '7.48': [529, 174, 'Unijunction relaxation oscillator: VBB = 10 V; RE = 100k charges CE = 10 nF at the emitter E; base B2 goes to VBB through 470 Ω and base B1 to ground through 47 Ω. Waveforms of VRE, VCE (a sawtooth) and VRB1 (pulses), and the same oscillator driving an SCR through a pulse transformer. Data line: 2n2647, RBBO = 4.7–9.1k, η = 0.68–0.82, IV = 8 mA, IP = 2 µA.'],
        '7.51': [487, 211, 'PUT relaxation oscillator: from VBB = 10 V, resistor R charges capacitor C at the anode A of a programmable unijunction transistor; its gate G is held at VG by the divider R2 (top) and R1 (bottom); the cathode K returns to ground through 47 Ω, across which VRK is taken. Waveforms: VC ramps up to VP and drops to 0 V; VRK is a train of pulses.']
    });
    const SEC = {}; // section → page and anchor in the book's web edition
    Object.entries({
        1: {4: 90093, 5: 90094, 6: 90095, 7: 90096}, 3: {6: 90275, 8: 90277, 11: 902712, 12: 902716}, 4: {5: 90364, 10: 90369, 13: 903616},
        7: {8: 90637}, 8: {4: 90723, 5: 90724, 7: 90726, 13: 907213}, 9: {2: 90814}
    }).forEach(([c, secs]) => Object.entries(secs).forEach(([k, id]) => { SEC[`${c}.${k}`] = `SEMI_${c}.html#xtocid${id}`; }));
    let order = 0;
    const W = (sec, it) => ({n: ++order, sec, url: LB + SEC[sec], ...it});
    const SUB = id => LB + `SEMI_4.html#xtocid${id}`; // the subsections of 4.10
    const g = (v, s = 4) => String(roundSig(v, s)); // a value in the steps, to s significant figures
    const db = r => 10 * Math.log10(r), par = (a, b) => a * b / (a + b);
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
    /* Node voltage of a source vin feeding resistance r into a set of clamping branches: each [dir, vref, drop], where
       dir = +1 is a diode pointing from the node to vref (conducts once v > vref + drop) and dir = −1 one pointing
       from vref to the node (conducts once v < vref − drop). Each conducting diode is modelled as 1 mΩ. */
    const clampNode = (vin, r, branches) => NUM.bisect(v => (vin - v) / r - branches.reduce((s, [dir, vref, drop]) =>
        s + (dir > 0 ? Math.max(0, v - vref - drop) : -Math.max(0, vref - drop - v)) / 1e-3, 0), -100, 100);
    /* The output limits of a clipper over a cycle of a peak-vp sine: [most positive, most negative]. */
    const clipLimits = (vp, branches) => { let hi = -1e9, lo = 1e9; for (let k = 0; k < 360; k++) { const v = clampNode(vp * Math.sin(2 * Math.PI * k / 360), 1000, branches); hi = Math.max(hi, v); lo = Math.min(lo, v); } return [hi, lo]; };
    const FROM = '2026-12-12';

    /* ---- chapter 1 (left out: 1.1 to 1.3, no calculations) ---- */
    const K10 = 10 ** (10 / 20), Tr1 = (z, k) => z * (k - 1) / (k + 1), Tr2 = (z, k) => z * 2 * k / (k * k - 1), Pr3 = (z, k) => z * (k * k - 1) / (2 * k), Pr4 = (z, k) => z * (k + 1) / (k - 1);
    chapter('lec-semi', {no: 1, title: 'Amplifiers and Active Devices', url: LB + 'SEMI_1.html', topic: 'linkbudget', level: 1, from: FROM, minutes: '5–15 min',
        prereq: T`Common logarithms; $P = V^2/R$; series and parallel resistance.`,
        idea: 'Gains multiply but decibels add: a power ratio is 10 log of itself in dB, a voltage or current ratio (into the same impedance) 20 log. An attenuator is a resistor network that loses a set number of decibels while still presenting the system impedance at both ends.'}, [
        W('1.4', {topic: 'electronics', title: 'Voltage, current and cascaded gain', text: T`(a) An amplifier takes in 2 V RMS and puts out 30 V RMS. What is its voltage gain? (b) An amplifier with a current gain of 3.5 is given an input of 28 mA RMS. What is its output current? (c) An amplifier with a gain of 3 feeds one with a gain of 5. What is the output when 1 V is applied to the first?`,
            parts: [bnum('(a) Voltage gain', 15), bnum('(b) Output current', 98, 'mA'), bnum('(c) Output voltage', 15, 'V')], printed: [15, 98, 15],
            hints: ['Gain is output over input, with the same units top and bottom.', 'In a chain, each stage multiplies what the last one gives it.'],
            steps: [T`(a) $A_V = 30/2 = 15$, with no unit.`, T`(b) $I_\text{out} = A_I I_\text{in} = 3.5 \times 28 = 98$ mA.`, T`(c) The first stage gives $3 \times 1 = 3$ V and the second $5 \times 3 = 15$ V: the overall gain is the product, $3 \times 5 = 15$.`],
            // the same answers in the log domain: gains add as logarithms
            verify: () => [10 ** (Math.log10(30) - Math.log10(2)), 10 ** (Math.log10(3.5) + Math.log10(28)), 10 ** (Math.log10(3) + Math.log10(5) + Math.log10(1))]}),
        W('1.5', {title: 'Decibels', text: T`(a) An amplifier takes in 1 W and puts out 10 W. What is its power gain in dB? (b) What power ratio is a gain of 20 dB? (c) A 600 Ω audio line amplifier takes in 10 mV and puts 1 V across a 600 Ω load. What is its power gain in dB? (d) An amplifier with 50 Ω input and output impedance has a gain of 20 dB. What is its voltage ratio? (e) Two amplifiers with power gains of 3 and 5 are cascaded. What is the overall gain in dB?`,
            parts: [bnum('(a) Power gain', 10, 'dB'), bnum('(b) Power ratio', 100), bnum('(c) Power gain', 40, 'dB'), bnum('(d) Voltage ratio', 10), bnum('(e) Overall gain', db(15), 'dB')], printed: [10, 100, 40, 10, 11.76],
            hints: [T`$A_P(\text{dB}) = 10\log_{10}(P_\text{out}/P_\text{in})$; for voltages into equal impedances, $20\log_{10}(V_\text{out}/V_\text{in})$.`, T`To go back from decibels: $A_P = 10^{\text{dB}/10}$ and $A_V = 10^{\text{dB}/20}$.`, 'Gains in decibels add.'],
            steps: [T`(a) $10\log_{10}(10/1) = 10$ dB.`, T`(b) $10^{20/10} = 100$.`, T`(c) Input and load are both 600 Ω, so $20\log_{10}(1/0.01) = 20 \times 2 = 40$ dB.`, T`(d) $10^{20/20} = 10$. (The 50 Ω input and output impedances are equal, so the voltage formula applies.)`,
                T`(e) $10\log_{10}3 = 4.77$ dB and $10\log_{10}5 = 6.99$ dB, which add to $${g(db(15), 4)}$ dB, the same as $10\log_{10}15$.`],
            // the powers worked out from the voltages and resistances, and the inverses found by bisection
            verify: () => { const pdb = (pi, po) => 10 * Math.log10(po / pi); return [pdb(1, 10), NUM.bisect(r => pdb(1, r) - 20, 1, 1e4), pdb(0.01 ** 2 / 600, 1 / 600), NUM.bisect(v => pdb(1 / 50, v * v / 50) - 20, 1, 100), pdb(1, 3) + pdb(1, 5)]; }}),
        W('1.6', {title: 'Absolute decibel scales', text: T`The dBm scale puts 0 dBm at 1 mW in a 600 Ω load; sound levels put 0 dB at the threshold of hearing. (a) What power is 20 dBm? (b) What voltage across 600 Ω is 0 dBm? (c) How many times more intense than the threshold of hearing is a 100 dB sound?`,
            parts: [bnum('(a) Power at 20 dBm', 100, 'mW'), bnum('(b) Voltage at 0 dBm', Math.sqrt(0.001 * 600), 'V'), bnum('(c) Intensity ratio', 1e10)], printed: [100, 0.7746, 1e10],
            hints: [T`$P = 1\ \text{mW} \times 10^{\text{dBm}/10}$.`, T`$V = \sqrt{PR}$.`],
            steps: [T`(a) $1 \times 10^{20/10} = 100$ mW (and 10 dBm is 10 mW).`, T`(b) $\sqrt{0.001 \times 600} = ${g(Math.sqrt(0.6), 4)}$ V, which is why a dBm meter reads 0 dB at 0.775 V.`, T`(c) $10^{100/10} = 10^{10}$: ten billion times the threshold (a 40 dB sound is $10^4$ times).`],
            // P = V²/R solved for the voltage that dissipates 1 mW, by bisection
            verify: () => [NUM.bisect(p => 10 * Math.log10(p / 1) - 20, 1, 1e4), NUM.bisect(v => v * v / 600 - 0.001, 0, 10), Math.exp(100 / 10 * Math.LN10)]}),
        W('1.7', {topic: 'rfcircuits', level: 2, title: 'A 10 dB T attenuator', url: LB + 'SEMI_1.html#xtocid90098', text: T`A T attenuator (two series resistors $R_1$ with a shunt resistor $R_2$ between them) is to give 10 dB of attenuation between a 50 Ω source and a 50 Ω load, while presenting 50 Ω at its input. The design formulas are $R_1 = Z\dfrac{K-1}{K+1}$ and $R_2 = Z\dfrac{2K}{K^2-1}$, where $K = V_\text{in}/V_\text{out}$. Find $K$, $R_1$ and $R_2$. What are the resistors for a 600 Ω system?`,
            figs: ['1.11'],
            parts: [bnum('$K$', K10), bnum('$R_1$', Tr1(50, K10), 'Ω'), bnum('$R_2$', Tr2(50, K10), 'Ω'), bnum('$R_1$ for 600 Ω', Tr1(600, K10), 'Ω'), bnum('$R_2$ for 600 Ω', Tr2(600, K10), 'Ω')], printed: [3.16, 25.97, 35.14, null, null],
            hints: [T`$K = 10^{\text{dB}/20}$.`, 'Check the design: with 50 Ω on the output, the input resistance should come out as 50 Ω.', 'The resistors scale with the system impedance.'],
            steps: [T`$K = 10^{10/20} = ${g(K10, 5)}$.`, T`$R_1 = 50 \times \dfrac{${g(K10 - 1, 5)}}{${g(K10 + 1, 5)}} = ${g(Tr1(50, K10), 4)}\ \Omega$; $\;R_2 = 50 \times \dfrac{${g(2 * K10, 5)}}{${g(K10 * K10 - 1, 4)}} = ${g(Tr2(50, K10), 4)}\ \Omega$.`,
                T`Check: $Z_\text{in} = 25.97 + 35.14 \parallel (25.97 + 50) = 25.97 + 24.03 = 50\ \Omega$.`, T`For 600 Ω multiply by 600/50 = 12: $R_1 = ${g(Tr1(600, K10), 4)}\ \Omega$, $R_2 = ${g(Tr2(600, K10), 4)}\ \Omega$.`],
            // search for the resistors: R2 so that the input is Z, then R1 so that the loss is 10 dB
            verify: () => { const design = z => { const r2For = r1 => NUM.bisect(r2 => r1 + par(r2, r1 + z) - z, 1e-3, 1e7), loss = r1 => { const r2 = r2For(r1), zin = r1 + par(r2, r1 + z); return zin / (par(r2, r1 + z) * z / (r1 + z)); }; const r1 = NUM.bisect(r1 => loss(r1) - 10 ** 0.5, 1e-6 * z, 0.999 * z); return [r1, r2For(r1), loss(r1)]; };
                const a = design(50), b = design(600); return [a[2], a[0], a[1], b[0], b[1]]; }}),
        W('1.7', {topic: 'rfcircuits', level: 2, title: 'A 10 dB Π attenuator, cascaded', url: LB + 'SEMI_1.html#xtocid90099', text: T`A Π attenuator (a series resistor $R_3$ with a shunt resistor $R_4$ at each end) is to give 10 dB between a 50 Ω source and load, with $R_3 = Z\dfrac{K^2-1}{2K}$ and $R_4 = Z\dfrac{K+1}{K-1}$. Find $R_3$ and $R_4$. Two such sections are then cascaded: what is the total attenuation, and the overall voltage ratio $V_\text{in}/V_\text{out}$?`,
            figs: ['1.11'],
            parts: [bnum('$R_3$', Pr3(50, K10), 'Ω'), bnum('$R_4$', Pr4(50, K10), 'Ω'), bnum('Total attenuation', 20, 'dB'), bnum('Overall voltage ratio', K10 * K10)], printed: [71.15, 96.25, 20, 10],
            hints: [T`$K = 10^{10/20} = 3.162$.`, 'Each section presents 50 Ω to the one before it, so the decibels add and the voltage ratios multiply.'],
            steps: [T`$R_3 = 50 \times \dfrac{${g(K10 * K10 - 1, 4)}}{${g(2 * K10, 5)}} = ${g(Pr3(50, K10), 4)}\ \Omega$; $\;R_4 = 50 \times \dfrac{${g(K10 + 1, 5)}}{${g(K10 - 1, 5)}} = ${g(Pr4(50, K10), 4)}\ \Omega$.`,
                T`Cascaded: $10 + 10 = 20$ dB, and $K = 3.162 \times 3.162 = 10$, which is indeed $10^{20/20}$.`],
            // the two sections solved as a ladder from the 50 Ω load back to the source terminals
            verify: () => { const z = 50, r4For = r3 => NUM.bisect(r4 => par(r4, r3 + par(r4, z)) - z, z, 1e7), loss = r3 => { const r4 = r4For(r3), p = par(r4, z); return (r3 + p) / p; }, r3 = NUM.bisect(r3 => loss(r3) - 10 ** 0.5, 1, 1000), r4 = r4For(r3);
                let zl = z, ratio = 1; for (let s = 0; s < 2; s++) { const p = par(r4, zl); ratio *= (r3 + p) / p; zl = par(r4, r3 + p); } return [r3, r4, 20 * Math.log10(ratio), ratio]; }})
    ]);

    /* ---- chapter 3 (left out: 3.1 to 3.5, 3.7, 3.9, 3.10 and 3.13 onward, without worked numbers to rebuild) ---- */
    // the half-wave doubler stepped through its charge cycle: C2 clamps on negative peaks, then shares charge with C1 through D1
    const doubler = (vp, vd, cycles = 200, n = 400) => { let vc2 = 0, v1 = 0; for (let k = 0; k < cycles * n; k++) { const vs = vp * Math.sin(2 * Math.PI * k / n); let node = vs + vc2;
        if (node < -vd) { vc2 = -vd - vs; node = -vd; } if (node - v1 > vd) { const dq = (node - v1 - vd) / 2; vc2 -= dq; v1 += dq; } } return v1; };
    const rectifier = (vp, vd, n = 400) => { let v = 0; for (let k = 0; k < 4 * n; k++) v = Math.max(v, vp * Math.sin(2 * Math.PI * k / n) - vd); return v; };
    const zener = (vs, r, vz, rl) => NUM.bisect(v => (vs - v) / r - v / rl - Math.max(0, v - vz) / 1e-3, 0, vs); // node voltage, zener as 1 mΩ above vz
    chapter('lec-semi', {no: 3, title: 'Diodes and Rectifiers', url: LB + 'SEMI_3.html', topic: 'electronics', level: 1, from: FROM, minutes: '5–15 min',
        prereq: 'A silicon diode drops about 0.7 V when it conducts and blocks in reverse; a zener holds its breakdown voltage in reverse; Ohm’s law and P = IE.',
        idea: 'Treat a conducting diode as a 0.7 V drop and a blocking one as an open circuit, decide which diodes conduct, and the rest is Ohm’s law. A zener regulates only while the series resistor can supply the load and still leave current for the zener.'}, [
        W('3.6', {title: 'Clipper levels', text: T`A 5 V peak, 1 kHz sine drives a 1 kΩ resistor, and the output is taken across a silicon diode connected from the output to ground, cathode at the output. (a) What is the most negative output voltage, and (b) the most positive? (c), (d) In the general clipper shown, D1 returns to a 1.3 V source and D2 to a −2.3 V source. At what levels is the output clipped? (e) Two 10 V zeners connected back to back across the output clip a 20 V peak sine. At what level?`,
            figs: ['3.34'],
            parts: [bnum('(a) Most negative output, one diode', -0.7, 'V'), bnum('(b) Most positive output, one diode', 5, 'V'), bnum('(c) Positive clipping level', 2, 'V'), bnum('(d) Negative clipping level', -3, 'V'), bnum('(e) Zener clipping level', 10.7, 'V')], printed: [-0.7, null, 2, -3, 10.7],
            hints: ['With no load, the output follows the input until a diode conducts.', 'A diode returned to a source conducts once the output is 0.7 V beyond that source, in the diode’s forward direction.', 'In the zener pair, one zener breaks down while the other is forward biased.'],
            steps: [T`(a), (b) On negative half-cycles the diode conducts once the output reaches $-0.7$ V and holds it there; positive half-cycles pass unchanged, up to 5 V.`,
                T`(c) D1 conducts when the output exceeds $1.3 + 0.7 = 2.0$ V. (d) D2 conducts when it falls below $-2.3 - 0.7 = -3.0$ V. The book chose the source values to allow for the diode drops.`,
                T`(e) $10 + 0.7 = 10.7$ V on each half-cycle: one zener in breakdown, the other forward biased.`],
            // the node equation solved at each point of the input cycle, with the diodes as 0.7 V switches
            verify: () => { const one = clipLimits(5, [[-1, 0, 0.7]]), gen = clipLimits(5, [[1, 1.3, 0.7], [-1, -2.3, 0.7]]), zen = clipLimits(20, [[1, 0, 10.7], [-1, 0, 10.7]]); return [one[1], one[0], gen[0], gen[1], zen[0]]; }}),
        W('3.8', {title: 'Voltage multipliers', text: T`A half-wave voltage doubler is driven by a 5 V peak, 1 kHz sine (the figure’s label reads “5 V p-p”, but its SPICE source is 5 V peak). (a) What DC output would it give with ideal diodes, and (b) with silicon diodes? With silicon diodes, what do (c) a tripler (a doubler stacked on a half-wave rectifier) and (d) a quadrupler (two doublers stacked) give from the same source?`,
            figs: ['3.39'],
            parts: [bnum('(a) Doubler, ideal diodes', 10, 'V'), bnum('(b) Doubler, silicon diodes', 8.6, 'V'), bnum('(c) Tripler', 12.9, 'V'), bnum('(d) Quadrupler', 17.2, 'V')], printed: [10, 8.6, 12.9, 17.2],
            hints: ['On the negative half-cycle, C2 charges to the peak through D2 (less one diode drop).', 'On the positive half-cycle the source and C2 are in series, aiding; D1 charges C1 to their sum, less another drop.', 'Stacked stages add: each doubler gives twice (peak − 0.7 V), a single rectifier once.'],
            steps: [T`(a) C2 charges to 5 V, then the source and C2 together reach 10 V, which C1 holds: $2 \times 5 = 10$ V.`, T`(b) Each diode costs 0.7 V: C2 reaches $5 - 0.7 = 4.3$ V and C1 reaches $5 + 4.3 - 0.7 = 8.6$ V.`,
                T`(c) $4.3 + 8.6 = 12.9$ V. (The book writes “8.4 V” for the doubler in this sentence, but its total of 12.9 V uses 8.6 V.)`, T`(d) $8.6 + 8.6 = 17.2$ V. With no load the capacitors hold these voltages; any load current pulls them down.`],
            verify: () => [doubler(5, 0), doubler(5, 0.7), rectifier(5, 0.7) + doubler(5, 0.7), 2 * doubler(5, 0.7)]}),
        W('3.11', {title: 'Zener regulator dissipation', text: T`A 12.6 V zener diode is fed from a 45 V supply through a 1 kΩ resistor, with no load. Find the current, the power in the resistor and the power in the zener. Then find both powers with a 100 kΩ resistor instead.`,
            figs: ['3.58'],
            parts: [bnum('Current with 1 kΩ', 32.4, 'mA'), bnum('Resistor power, 1 kΩ', 32.4 * 32.4 / 1000, 'W'), bnum('Zener power, 1 kΩ', 32.4 * 12.6, 'mW'), bnum('Resistor power, 100 kΩ', 32.4 * 32.4 / 100, 'mW'), bnum('Zener power, 100 kΩ', 0.324 * 12.6, 'mW')], printed: [32.4, 1.0498, 408.24, 10.498, 4.0824],
            hints: ['The zener holds 12.6 V, so the resistor has the rest of the 45 V.', 'With no load, the resistor and zener carry the same current.', T`$P = IE$.`],
            steps: [T`The resistor drops $45 - 12.6 = 32.4$ V, so $I = 32.4/1000 = 32.4$ mA.`, T`$P_R = (32.4\ \text{mA})(32.4\ \text{V}) = ${g(32.4 * 32.4 / 1000, 5)}$ W; $\;P_Z = (32.4\ \text{mA})(12.6\ \text{V}) = ${g(32.4 * 12.6, 5)}$ mW. A 0.5 W zener and a 1.5 or 2 W resistor would do.`,
                T`With 100 kΩ the current is 324 µA, a hundredth as much, and so are both powers: $${g(32.4 * 32.4 / 100, 5)}$ mW and $${g(0.324 * 12.6, 5)}$ mW.`],
            verify: () => { const v1 = zener(45, 1000, 12.6, 1e12), i1 = (45 - v1) / 1000, v2 = zener(45, 1e5, 12.6, 1e12), i2 = (45 - v2) / 1e5; return [i1 * 1000, i1 * (45 - v1), i1 * v1 * 1000, i2 * (45 - v2) * 1000, i2 * v2 * 1000]; }}),
        W('3.11', {level: 2, title: 'Zener regulator with a load', text: T`The 12.6 V zener regulator with a 45 V supply and a 1 kΩ dropping resistor now feeds a 500 Ω load. (a) What current does the load draw, and (b) what current is left for the zener? (c) With a 100 kΩ dropping resistor instead, what voltage does the 500 Ω load get? (d) With the 100 kΩ resistor, what is the smallest load resistance that still gets 12.6 V?`,
            figs: ['3.58'],
            parts: [bnum('(a) Load current', 25.2, 'mA'), bnum('(b) Zener current', 7.2, 'mA'), bnum('(c) Load voltage with 100 kΩ', 45 * 500 / 100500 * 1000, 'mV'), bnum('(d) Smallest load', 12.6 / 0.324, 'kΩ')], printed: [25.2, 7.2, 224, 38.889],
            hints: ['If the zener is regulating, the load has 12.6 V across it and the resistor still carries 32.4 mA.', 'If the zener cannot reach 12.6 V, it carries no current: treat the circuit as a plain divider.', 'At the limit, all of the resistor’s 324 µA goes to the load at 12.6 V.'],
            steps: [T`(a) $12.6/500 = 25.2$ mA. (b) The resistor still drops 32.4 V and carries 32.4 mA, so the zener takes $32.4 - 25.2 = 7.2$ mA.`,
                T`(c) If the load had 12.6 V it would need 25.2 mA, which would drop 2520 V across 100 kΩ. So the zener is off, and the divider gives $45 \times \dfrac{500}{100\,500} = ${g(45 * 500 / 100500 * 1000, 4)}$ mV.`,
                T`(d) At 12.6 V the 100 kΩ resistor passes $32.4/100\,\text{k} = 324\ \mu$A, so the load can be no smaller than $12.6/324\ \mu\text{A} = ${g(12.6 / 0.324, 5)}$ kΩ. Smaller loads pull the voltage down, zener or no zener.`],
            // node equation with the zener modelled, and a search for the load at which the zener just stops conducting
            verify: () => { const v = zener(45, 1000, 12.6, 500), vl = zener(45, 1e5, 12.6, 500), rmin = NUM.bisect(rl => zener(45, 1e5, 12.6, rl) - 12.6 + 1e-6, 1e3, 1e6); return [v / 500 * 1000, ((45 - v) / 1000 - v / 500) * 1000, vl * 1000, rmin / 1000]; }}),
        W('3.12', {title: 'LED dropping resistors', text: T`A red LED drops 1.6 V and should run at 20 mA. (a) What series resistor sets that current from a 6 V supply, and (b) how much power does it dissipate? (c), (d) The same for a 24 V supply. (e) Two of these LEDs are run in series from 6 V: what resistor is needed?`,
            parts: [bnum('(a) Resistor, 6 V', 220, 'Ω'), bnum('(b) Resistor power, 6 V', 88, 'mW'), bnum('(c) Resistor, 24 V', 1.12, 'kΩ'), bnum('(d) Resistor power, 24 V', 448, 'mW'), bnum('(e) Resistor, two LEDs on 6 V', 140, 'Ω')], printed: [220, 88, 1.12, 448, 140],
            hints: ['The resistor takes whatever the LEDs do not.', T`$R = E/I$ and $P = IE$ for the resistor.`],
            steps: [T`(a) $(6 - 1.6)/0.02 = 4.4/0.02 = 220\ \Omega$. (b) $4.4 \times 0.02 = 88$ mW: a 1/8 W resistor is enough.`, T`(c) $(24 - 1.6)/0.02 = 1.12$ kΩ. (d) $22.4 \times 0.02 = 448$ mW: nearly half a watt, too much for a 1/8 W or 1/4 W part.`,
                T`(e) $(6 - 2 \times 1.6)/0.02 = 2.8/0.02 = 140\ \Omega$. Running LEDs in series wastes less power in the resistor.`],
            // the resistor found by searching for the one that lets 20 mA through the loop
            verify: () => { const r = (vs, n) => NUM.bisect(r => (vs - 1.6 * n) / r - 0.02, 1, 1e5); return [r(6, 1), (6 - 1.6) * 0.02 * 1000, r(24, 1) / 1000, (24 - 1.6) * 0.02 * 1000, r(6, 2)]; }})
    ]);

    /* ---- chapter 4 (left out: the simulation sweeps of 4.2 to 4.9, the coupling, feedback and mirror sections) ---- */
    const ie = (vbb, rb, re, beta, rc = 0) => NUM.bisect(i => vbb - (i / beta) * rb - 0.7 - i * (re + rc), 0, 1); // emitter current from the loop equation, I_B = I_E/β
    chapter('lec-semi', {no: 4, title: 'Bipolar Junction Transistors', url: LB + 'SEMI_4.html', topic: 'electronics', level: 2, from: FROM, minutes: '10–20 min',
        prereq: T`$V_{BE} \approx 0.7$ V; $I_C = \beta I_B$ and $I_C \approx I_E$; Kirchhoff’s voltage law; $r_{EE} \approx 26\ \text{mV}/I_E$.`,
        idea: 'Write the loop through the base-emitter junction, substitute I_B = I_E/β, and solve for the emitter current or the bias resistor. Then try β = 300 instead of 100: the less the current depends on β, the better the bias. An emitter resistor and a low base voltage are what make it stable.'}, [
        W('4.5', {level: 1, title: 'Common-emitter voltage gain', text: T`A common-emitter amplifier with $\beta = 100$ takes its input through a 1000 Ω base resistor and drives a 30 Ω speaker as its collector load. (a) Estimate its voltage gain from $A_V = \beta R_\text{out}/R_\text{in}$, and (b) give it in dB. (c) The book’s simulation measures a 1.5 V peak input and a 4.418 V peak output. What gain is that, and (d) how many dB?`,
            parts: [bnum('(a) Estimated gain', 3), bnum('(b) Estimated gain', 20 * Math.log10(3), 'dB'), bnum('(c) Measured gain', 4.418 / 1.5), bnum('(d) Measured gain', 20 * Math.log10(4.418 / 1.5), 'dB')], printed: [3, 9.5424, 2.9453, 9.3827],
            hints: ['The input current is the input voltage over the base resistor; the collector current is β times that.', T`$A_V(\text{dB}) = 20\log_{10}A_V$.`],
            steps: [T`(a) $A_V = 100 \times 30/1000 = 3$. (b) $20\log_{10}3 = ${g(20 * Math.log10(3), 5)}$ dB.`, T`(c) $4.418/1.5 = ${g(4.418 / 1.5, 5)}$. (d) $20\log_{10}${g(4.418 / 1.5, 5)} = ${g(20 * Math.log10(4.418 / 1.5), 5)}$ dB: a little below the estimate, which ignores the base-emitter junction.`],
            // small-signal model: i_b = v_in/R_in, i_c = β i_b, v_out = i_c R_load, for a 1 V input
            verify: () => { const ib = 1 / 1000, vo = 100 * ib * 30; return [vo, 10 * Math.log10(vo * vo), 4.418 / 1.5, Math.log(4.418 / 1.5) / Math.LN10 * 20]; }}),
        W('4.10', {level: 1, url: SUB(903610), title: 'Base bias', text: T`A silicon transistor with $\beta = 100$ is biased from $V_{BB} = 10$ V through a single base resistor $R_B$ (base bias). (a) What $R_B$ gives an emitter current of 1 mA? (b) The nearest standard value, 910 kΩ, is fitted. What is the emitter current, and (c) what is it if the transistor’s β is 300 instead? Take $I_E \approx \beta I_B$.`,
            figs: ['4.85'],
            parts: [bnum('(a) $R_B$', 930, 'kΩ'), bnum('(b) $I_E$ with 910 kΩ, β = 100', 9.3 / 9.1, 'mA'), bnum('(c) $I_E$ with 910 kΩ, β = 300', 9.3 / (910 / 300), 'mA')], printed: [930, 1.02, 3.07],
            hints: [T`KVL around the base loop: $V_{BB} - I_BR_B - V_{BE} = 0$.`, T`$I_B = I_E/\beta$, so $R_B = \dfrac{V_{BB} - V_{BE}}{I_E/\beta}$.`],
            steps: [T`(a) $R_B = \dfrac{10 - 0.7}{1\ \text{mA}/100} = \dfrac{9.3}{10\ \mu\text{A}} = 930$ kΩ.`, T`(b) $I_E = \dfrac{9.3}{910\ \text{k}/100} = ${g(9.3 / 9.1, 3)}$ mA: hardly changed.`, T`(c) $I_E = \dfrac{9.3}{910\ \text{k}/300} = ${g(9.3 / (910 / 300), 3)}$ mA. Tripling β triples the current: base bias does nothing to stabilize the operating point.`],
            verify: () => [NUM.bisect(rb => ie(10, rb, 0, 100) - 1e-3, 1e5, 1e7) / 1000, ie(10, 910e3, 0, 100) * 1000, ie(10, 910e3, 0, 300) * 1000]}),
        W('4.10', {url: SUB(903611), title: 'Collector-feedback bias', text: T`In collector-feedback bias, $R_B$ runs from the collector to the base. With $V_{CC} = 10$ V, a 4.7 kΩ collector resistor and $\beta = 100$: (a) what $R_B$ gives an emitter current of 1 mA, and (b) what is the collector voltage then? (c) The nearest standard value, 470 kΩ, is fitted. What is the emitter current with β = 100, and (d) with β = 300?`,
            figs: ['4.86'],
            parts: [bnum('(a) $R_B$', 460, 'kΩ'), bnum('(b) $V_C$', 5.3, 'V'), bnum('(c) $I_E$ with 470 kΩ, β = 100', 9.3 / (4.7 + 4.7), 'mA'), bnum('(d) $I_E$ with 470 kΩ, β = 300', 9.3 / (470 / 300 + 4.7), 'mA')], printed: [460, 5.3, 0.989, 1.48],
            hints: [T`KVL from $V_{CC}$ through $R_C$, $R_B$ and the base-emitter junction: $V_{CC} - I_CR_C - I_BR_B - V_{BE} = 0$.`, T`With $I_C \approx I_E$ and $I_B = I_E/\beta$: $I_E = \dfrac{V_{CC} - V_{BE}}{R_B/\beta + R_C}$.`],
            steps: [T`(a) $R_B = \beta\left(\dfrac{V_{CC} - V_{BE}}{I_E} - R_C\right) = 100\,(9.3\ \text{k} - 4.7\ \text{k}) = 460$ kΩ.`, T`(b) $V_C = 10 - (1\ \text{mA})(4.7\ \text{k}) = 5.3$ V.`,
                T`(c) $I_E = \dfrac{9.3}{4.7\ \text{k} + 4.7\ \text{k}} = ${g(9.3 / 9.4, 3)}$ mA. (d) $\dfrac{9.3}{1.567\ \text{k} + 4.7\ \text{k}} = ${g(9.3 / (470 / 300 + 4.7), 3)}$ mA.`,
                'Tripling β now raises the current by half instead of tripling it: as the current rises, the collector voltage falls and starves the base.'],
            verify: () => { const rb = NUM.bisect(rb => ie(10, rb, 0, 100, 4700) - 1e-3, 1e4, 1e7); return [rb / 1000, 10 - 1e-3 * 4700, ie(10, 470e3, 0, 100, 4700) * 1000, ie(10, 470e3, 0, 300, 4700) * 1000]; }}),
        W('4.10', {url: SUB(903612), title: 'Emitter bias', text: T`An amplifier is to run at 1 mA from $V_{CC} = 10$ V, with the collector at half the supply, a standard-value $R_C$ (4.7 kΩ) and an emitter resistor of 10% of $R_C$ (470 Ω); $\beta = 100$. The base is fed from a separate supply $V_{BB}$ through $R_B$. (a) With $V_{BB} = 10$ V, what $R_B$ is needed? (b) With the standard 870 kΩ fitted, what is $I_E$ if β = 300? (c) With $V_{BB} = 2$ V instead, what $R_B$ is needed, and (d) with the standard 82 kΩ, what is $I_E$ if β = 300?`,
            figs: ['4.87'],
            parts: [bnum('(a) $R_B$, $V_{BB}$ = 10 V', 883, 'kΩ'), bnum('(b) $I_E$, 870 kΩ, β = 300', 9.3 / (2.9 + 0.47), 'mA'), bnum('(c) $R_B$, $V_{BB}$ = 2 V', 83, 'kΩ'), bnum('(d) $I_E$, 82 kΩ, β = 300', 1.3 / (82 / 300 + 0.47), 'mA')], printed: [883, 2.76, 83, 1.75],
            hints: [T`Loop: $V_{BB} - I_BR_B - V_{BE} - I_ER_E = 0$, so $I_E = \dfrac{V_{BB} - V_{BE}}{R_B/\beta + R_E}$.`, T`Solved for the resistor: $R_B = \beta\left(\dfrac{V_{BB} - V_{BE}}{I_E} - R_E\right)$.`],
            steps: [T`The collector at 5 V with 1 mA gives $R_C = 5$ kΩ, so 4.7 kΩ; $R_E = 470\ \Omega$.`, T`(a) $R_B = 100\,(9.3\ \text{k} - 470) = 883$ kΩ. (b) $I_E = \dfrac{9.3}{870\ \text{k}/300 + 470} = ${g(9.3 / 3.37, 3)}$ mA: little better than base bias, because $R_B/\beta$ swamps $R_E$.`,
                T`(c) $R_B = 100\,(1.3\ \text{k} - 470) = 83$ kΩ. (d) $I_E = \dfrac{1.3}{82\ \text{k}/300 + 470} = ${g(1.3 / (82 / 300 + 0.47), 3)}$ mA. A low base voltage lets $R_E$ do the stabilizing.`],
            verify: () => { const rb = v => NUM.bisect(rb => ie(v, rb, 470, 100) - 1e-3, 1e3, 1e7); return [rb(10) / 1000, ie(10, 870e3, 470, 300) * 1000, rb(2) / 1000, ie(2, 82e3, 470, 300) * 1000]; }}),
        W('4.10', {url: SUB(903612), title: 'Emitter bias refined', text: T`Continuing the emitter-bias design (1 mA, $\beta = 100$, $V_{BB} = 2$ V): (a) with a larger emitter resistor of 910 Ω, what $R_B$ is needed, and (b) what is $I_E$ if β = 300? (c) Back with $R_E = 470\ \Omega$, recalculate $R_B$ including the transistor’s internal emitter resistance $r_{EE} = 26\ \text{mV}/I_E$. (d) A bypass capacitor across the 470 Ω emitter resistor should have a reactance of a tenth of $R_E$ at the lowest audio frequency, 20 Hz. What capacitance is that?`,
            figs: ['4.89'],
            parts: [bnum('(a) $R_B$ with $R_E$ = 910 Ω', 39, 'kΩ'), bnum('(b) $I_E$, β = 300', 1.3 / (0.13 + 0.91), 'mA'), bnum('(c) $R_B$ including $r_{EE}$', 80.4, 'kΩ'), bnum('(d) Bypass capacitor', 1e6 / (2 * Math.PI * 20 * 47), 'µF')], printed: [39, 1.25, 80.4, 169],
            hints: [T`$R_B = \beta\left(\dfrac{V_{BB} - V_{BE}}{I_E} - R_E\right)$, with $r_{EE} + R_E$ in place of $R_E$ for (c).`, T`$C = \dfrac{1}{2\pi fX_C}$ with $X_C = R_E/10$.`],
            steps: [T`(a) $R_B = 100\,(1300 - 910) = 39$ kΩ, a standard value. (b) $I_E = \dfrac{1.3}{39\ \text{k}/300 + 910} = ${g(1.3 / 1.04, 3)}$ mA: the best yet.`,
                T`(c) $r_{EE} = 26\ \Omega$ at 1 mA, so $R_B = 100\,(1300 - 26 - 470) = 80.4$ kΩ, below the 82 kΩ chosen before instead of above it.`,
                T`(d) $X_C = 47\ \Omega$ at 20 Hz: $C = \dfrac{1}{2\pi(20)(47)} = ${g(1e6 / (2 * Math.PI * 20 * 47), 3)}\ \mu$F. Without it, the emitter resistor’s feedback would cut the AC gain severely.`],
            // loop equations solved numerically; the capacitor found by searching for 47 Ω of reactance
            verify: () => [NUM.bisect(rb => ie(2, rb, 910, 100) - 1e-3, 1e3, 1e7) / 1000, ie(2, 39e3, 910, 300) * 1000, NUM.bisect(rb => ie(2, rb, 470 + 26, 100) - 1e-3, 1e3, 1e7) / 1000, NUM.bisect(c => 1 / (2 * Math.PI * 20 * c) - 47, 1e-6, 1e-2) * 1e6]}),
        W('4.10', {url: SUB(903613), title: 'Voltage-divider bias', text: T`Emitter bias with $V_{BB} = 1.5$ V, $R_E = 470\ \Omega$, $I_E = 1$ mA and $\beta = 100$ needs a base resistor $R_B$. (a) Find it, and (b) the emitter current if β = 300. (c), (d) The base supply is then replaced by a divider from $V_{CC} = 10$ V, $R_1$ from $V_{CC}$ to the base and $R_2$ from the base to ground, whose Thevenin equivalent is $V_{BB}$ behind $R_B$. Find $R_1$ and $R_2$.`,
            figs: ['4.92'],
            parts: [bnum('(a) $R_B$', 33, 'kΩ'), bnum('(b) $I_E$, β = 300', 0.8 / (0.11 + 0.47), 'mA'), bnum('(c) $R_1$', 220, 'kΩ'), bnum('(d) $R_2$', 1 / (1 / 33 - 1 / 220), 'kΩ')], printed: [33, 1.38, 220, 38.8],
            hints: [T`$R_B = \beta\left(\dfrac{V_{BB} - V_{BE}}{I_E} - R_E\right)$.`, T`The divider’s Thevenin voltage is $V_{CC}\dfrac{R_2}{R_1 + R_2}$ and its resistance $R_1 \parallel R_2$. Eliminating $R_2$ gives $R_1 = R_\text{th}V_{CC}/V_\text{th}$.`],
            steps: [T`(a) $R_B = 100\,(800 - 470) = 33$ kΩ. (b) $I_E = \dfrac{0.8}{33\ \text{k}/300 + 470} = ${g(0.8 / 0.58, 3)}$ mA.`, T`(c) $R_1 = \dfrac{R_\text{th}V_{CC}}{V_\text{th}} = \dfrac{33\ \text{k} \times 10}{1.5} = 220$ kΩ.`,
                T`(d) $\dfrac{1}{R_2} = \dfrac{1}{33\ \text{k}} - \dfrac{1}{220\ \text{k}}$, so $R_2 = ${g(1 / (1 / 33 - 1 / 220), 3)}$ kΩ (39 kΩ standard). Check: $10 \times \dfrac{38.8}{258.8} = 1.5$ V.`],
            // search for the divider whose Thevenin resistance is 33 kΩ when R2 is set for a 1.5 V Thevenin voltage
            verify: () => { const r2For = r1 => 1.5 * r1 / (10 - 1.5), r1 = NUM.bisect(r1 => par(r1, r2For(r1)) - 33e3, 1e3, 1e8); return [NUM.bisect(rb => ie(1.5, rb, 470, 100) - 1e-3, 1e3, 1e7) / 1000, ie(1.5, 33e3, 470, 300) * 1000, r1 / 1000, r2For(r1) / 1000]; }}),
        W('4.10', {level: 3, url: SUB(903613), title: 'Cascode bias', text: T`A cascode amplifier stacks a common-base transistor Q1 on a common-emitter transistor Q2, from $V_{CC} = 20$ V, both at $I_E = 1$ mA with $\beta = 100$. Q2’s base is biased from $V_{B2} = 1.5$ V through $R_{B2}$. Q1’s base is biased from $V_{B1} = 11.5$ V through $R_{B1}$, and its emitter (point A, Q2’s collector) is to sit at 10 V. (a) Find $R_{B1}$ and (b) $R_{B2}$. Each bias supply is then made by a divider from 20 V. Find (c) $R_1$ and (d) $R_2$ for $V_{B1}$, and (e) $R_3$ and (f) $R_4$ for $V_{B2}$ (top resistor first in each pair).`,
            figs: ['4.93'],
            parts: [bnum('(a) $R_{B1}$', 80, 'kΩ'), bnum('(b) $R_{B2}$', 80, 'kΩ'), bnum('(c) $R_1$', 80 * 20 / 11.5, 'kΩ'), bnum('(d) $R_2$', 1 / (1 / 80 - 11.5 / (80 * 20)), 'kΩ'), bnum('(e) $R_3$', 80 * 20 / 1.5, 'kΩ'), bnum('(f) $R_4$', 1 / (1 / 80 - 1.5 / (80 * 20)), 'kΩ')],
            printed: [80, 80, 139.1, null, 1067, 86.5],
            hints: [T`Each base resistor carries $I_B = I_E/\beta = 10\ \mu$A. For Q1 the loop runs from $V_{B1}$ to point A: $(V_{B1} - V_A) - V_{BE}$ across $R_{B1}$.`, T`For each divider, $R_\text{top} = R_\text{th}V_{CC}/V_\text{th}$ and $1/R_\text{bottom} = 1/R_\text{th} - 1/R_\text{top}$.`],
            steps: [T`(a) $R_{B1} = \dfrac{(11.5 - 10) - 0.7}{10\ \mu\text{A}} = 80$ kΩ. (b) $R_{B2} = \dfrac{1.5 - 0.7}{10\ \mu\text{A}} = 80$ kΩ.`,
                T`(c) $R_1 = 80\ \text{k} \times 20/11.5 = ${g(80 * 20 / 11.5, 4)}$ kΩ. (d) $1/R_2 = 1/80\ \text{k} - 1/139.1\ \text{k}$, so $R_2 = ${g(1 / (1 / 80 - 11.5 / 1600), 4)}$ kΩ. (The book prints 210 kΩ here; check: $20 \times 188.2/(139.1 + 188.2) = 11.5$ V, whereas 210 kΩ would give 12.0 V.)`,
                T`(e) $R_3 = 80\ \text{k} \times 20/1.5 = ${g(80 * 20 / 1.5, 4)}$ kΩ. (f) $1/R_4 = 1/80\ \text{k} - 1/1067\ \text{k}$, so $R_4 = ${g(1 / (1 / 80 - 1.5 / 1600), 3)}$ kΩ.`],
            // each base loop solved for its resistor, and each divider found by matching its Thevenin voltage and resistance
            verify: () => { const rb1 = NUM.bisect(r => (11.5 - 1e-5 * r - 0.7) - 10, 1e3, 1e6), rb2 = NUM.bisect(r => 1.5 - 1e-5 * r - 0.7, 1e3, 1e6);
                const divider = (vth, rth) => { const r2For = r1 => vth * r1 / (20 - vth), r1 = NUM.bisect(r1 => par(r1, r2For(r1)) - rth, rth, 1e9); return [r1, r2For(r1)]; }, d1 = divider(11.5, rb1), d2 = divider(1.5, rb2);
                return [rb1 / 1000, rb2 / 1000, d1[0] / 1000, d1[1] / 1000, d2[0] / 1000, d2[1] / 1000]; }}),
        W('4.13', {level: 1, title: 'Input resistance', text: T`A transistor with $\beta = 100$ is biased at an emitter current of 1 mA. (a) What is its internal emitter resistance $r_{EE} = 26\ \text{mV}/I_E$? (b) What input resistance does it present at the base in common-emitter connection, $R_\text{in} = \beta r_{EE}$? (c) What is the input resistance if it has an unbypassed 470 Ω emitter resistor, $R_\text{in} = \beta(R_E + r_{EE})$?`,
            parts: [bnum('(a) $r_{EE}$', 26, 'Ω'), bnum('(b) $R_\\text{in}$', 2600, 'Ω'), bnum('(c) $R_\\text{in}$ with $R_E$', 49.6, 'kΩ')], printed: [26, 2600, null],
            hints: [T`26 mV is the thermal voltage $kT/q$ at room temperature.`, 'A resistance in the emitter looks β times larger from the base.'],
            steps: [T`(a) $r_{EE} = 26\ \text{mV}/1\ \text{mA} = 26\ \Omega$. (b) $R_\text{in} = 100 \times 26 = 2600\ \Omega$.`, T`(c) $100\,(470 + 26) = 49\,600\ \Omega = 49.6$ kΩ: the emitter resistor raises the input resistance (and lowers the gain).`],
            // the slope of the diode law V = V_T ln(I/I_S) at 1 mA, by finite difference
            verify: () => { const v = i => 0.026 * Math.log(i / 1e-14), h = 1e-9, r = (v(1e-3 + h) - v(1e-3 - h)) / (2 * h); return [r, 100 * r, 100 * (470 + r) / 1000]; }})
    ]);

    /* ---- chapter 7 (left out: the thyristor descriptions without numbers) ---- */
    const ujtF = 1 / (100e3 * 10e-9 * Math.log(1 / (1 - 0.75))), etaP = 27 / 43, VPp = 0.6 + 10 * etaP;
    chapter('lec-semi', {no: 7, title: 'Thyristors', url: LB + 'SEMI_7.html', topic: 'electronics', level: 2, from: FROM, minutes: '10–15 min',
        prereq: T`Capacitor charging, $v = V(1 - e^{-t/RC})$; voltage dividers; the intrinsic standoff ratio $\eta = R_{B1}/(R_{B1} + R_{B2})$.`,
        idea: 'A relaxation oscillator charges a capacitor through a resistor until the trigger voltage, then dumps it through the thyristor. The resistor must be small enough to supply the peak current at the trigger point, yet large enough that it cannot supply the valley current and hold the device on.'}, [
        W('7.8', {title: 'UJT relaxation oscillator', text: T`A 2N2647 unijunction transistor ($\eta = 0.75$, peak current $I_P = 2\ \mu$A, valley current $I_V = 8$ mA) runs from $V_{BB} = 10$ V. Take the peak voltage as $V_P = 0.7 + \eta V_{BB}$ and the valley voltage as 10% of $V_{BB}$. (a) What is $V_P$? (b) What is the largest, and (c) the smallest, charging resistor $R_E$ that will work? (d) With $R_E = 100$ kΩ and $C_E = 10$ nF, what frequency does $f = \dfrac{1}{RC\ln\left(1/(1-\eta)\right)}$ give?`,
            figs: ['7.48'],
            parts: [bnum('(a) $V_P$', 8.2, 'V'), bnum('(b) Largest $R_E$', 900, 'kΩ'), bnum('(c) Smallest $R_E$', 1.125, 'kΩ'), bnum('(d) Frequency', ujtF, 'Hz')], printed: [8.2, 900, 1.125, null],
            hints: [T`$R_E$ must pass at least $I_P$ with $V_{BB} - V_P$ across it, and less than $I_V$ with $V_{BB} - V_V$ across it.`, T`The formula is the time to charge from 0 to $\eta V_{BB}$: $t = RC\ln\dfrac{1}{1 - \eta}$.`],
            steps: [T`(a) $V_P = 0.7 + 0.75 \times 10 = 8.2$ V; $V_V = 1$ V.`, T`(b) $R_E < \dfrac{10 - 8.2}{2\ \mu\text{A}} = 900$ kΩ. (c) $R_E > \dfrac{10 - 1}{8\ \text{mA}} = 1.125$ kΩ.`,
                T`(d) $RC = (100\ \text{k})(10\ \text{nF}) = 1$ ms and $\ln 4 = 1.386$, so $f = \dfrac{1}{1.386\ \text{ms}} = ${g(ujtF, 3)}$ Hz. (The book prints 1.39 kHz, which is $\ln 4/RC$: the formula turned upside down.)`],
            // the capacitor's charge integrated step by step until it reaches ηV_BB; the resistor limits found by bisection
            verify: () => { const rc = 1e-3, h = 1e-7; let v = 0, t = 0; while (v < 7.5) { const k1 = (10 - v) / rc, k2 = (10 - (v + h * k1 / 2)) / rc, k3 = (10 - (v + h * k2 / 2)) / rc, k4 = (10 - (v + h * k3)) / rc, nv = v + h * (k1 + 2 * k2 + 2 * k3 + k4) / 6; if (nv >= 7.5) { t += h * (7.5 - v) / (nv - v); break; } v = nv; t += h; }
                return [0.7 + 0.75 * 10, NUM.bisect(r => (10 - 8.2) / r - 2e-6, 1e3, 1e8) / 1000, NUM.bisect(r => (10 - 1) / r - 8e-3, 10, 1e6) / 1000, 1 / t]; }}),
        W('7.8', {title: 'PUT relaxation oscillator', text: T`A programmable unijunction transistor (2N6027) replaces the UJT, with its gate divider $R_1 = 27$ kΩ (gate to ground) and $R_2 = 16$ kΩ (gate to $V_{BB}$), from $V_{BB} = 10$ V. (a) What is $\eta = R_1/(R_1 + R_2)$, (b) the gate voltage $V_S = \eta V_{BB}$, and (c) the divider’s parallel resistance $R_G$? For $R_G$ = 10 kΩ the data sheet gives $V_T = 0.6$ V, $I_P = 4\ \mu$A and $I_V = 70\ \mu$A. (d) What is the peak voltage $V_P = V_T + V_S$? Taking the valley voltage as 0 V, what are (e) the largest and (f) the smallest workable charging resistor $R$?`,
            figs: ['7.51'],
            parts: [bnum('(a) $\\eta$', etaP), bnum('(b) $V_S$', 10 * etaP, 'V'), bnum('(c) $R_G$', 27 * 16 / 43, 'kΩ'), bnum('(d) $V_P$', VPp, 'V'), bnum('(e) Largest $R$', (10 - VPp) / 4e-6 / 1000, 'kΩ'), bnum('(f) Smallest $R$', 10 / 70e-6 / 1000, 'kΩ')],
            printed: [0.6279, 6.279, 10, 6.9, null, 143],
            hints: [T`$R_G = R_1 \parallel R_2$.`, T`$\dfrac{V_{BB} - V_V}{I_V} < R < \dfrac{V_{BB} - V_P}{I_P}$.`],
            steps: [T`(a) $\eta = 27/43 = ${g(etaP, 4)}$. (b) $V_S = ${g(10 * etaP, 4)}$ V. (c) $R_G = \dfrac{27 \times 16}{43} = ${g(27 * 16 / 43, 4)}$ kΩ, about 10 kΩ.`,
                T`(d) $V_P = 0.6 + 6.279 = ${g(VPp, 4)}$ V (the book rounds to 6.9 V).`,
                T`(e) $R < \dfrac{10 - ${g(VPp, 4)}}{4\ \mu\text{A}} = ${g((10 - VPp) / 4e-6 / 1000, 3)}$ kΩ (775 kΩ with $V_P$ rounded to 6.9 V; the book prints 755 kΩ). (f) $R > \dfrac{10 - 0}{70\ \mu\text{A}} = ${g(10 / 70e-6 / 1000, 4)}$ kΩ. The book fits 270 kΩ.`],
            verify: () => { const vs = NUM.bisect(v => (10 - v) / 16e3 - v / 27e3, 0, 10), vp = 0.6 + vs; return [vs / 10, vs, 1 / (1 / 27 + 1 / 16), vp, NUM.bisect(r => (10 - vp) / r - 4e-6, 1e3, 1e9) / 1000, NUM.bisect(r => 10 / r - 70e-6, 1e3, 1e9) / 1000]; }})
    ]);

    /* ---- chapter 8 (left out: sections without worked numbers, the positive-feedback and frequency-response examples) ---- */
    // nodal analysis of op-amp circuits: each op-amp an output source of gain a times its input difference
    const follower = (a, vin) => NUM.solve([[1 + a]], [a * vin])[0];
    const instAmp = (v1, v4, r5, a = 999e3) => { const R = 10e3; // the book's SPICE netlist: unknowns V2, V3, V5, V6, V7, V8, V9
        const A = [[a, 1, 0, 0, 0, 0, 0], [0, 0, a, 1, 0, 0, 0], [0, 0, 0, 0, a, -a, 1], [2 / R, -1 / R, -1 / R, 0, 0, 0, 0], [-1 / R, 0, 2 / R, -1 / R, 0, 0, 0], [0, -1 / R, 0, 0, 2 / R, 0, -1 / R], [0, 0, 0, -1 / r5, 0, 1 / r5 + 1 / R, 0]];
        return NUM.solve(A, [a * v1, a * v4, 0, 0, 0, 0, 0])[6]; };
    chapter('lec-semi', {no: 8, title: 'Operational Amplifiers', url: LB + 'SEMI_8.html', topic: 'electronics', level: 1, from: FROM, minutes: '5–15 min',
        prereq: 'An op-amp’s output is its open-loop gain times the difference between its inputs; with negative feedback the inputs are held almost equal.',
        idea: 'With negative feedback and a huge open-loop gain, the op-amp does whatever it takes to make its two inputs equal. Set them equal, apply Ohm’s law to the resistors, and the output follows. Mismatched resistors in a differential stage let common-mode voltage through.'}, [
        W('8.4', {title: 'A follower with finite gain', text: T`An op-amp with a differential gain of 200 000 is connected as a voltage follower (output tied to the inverting input) and given 6 V. (a) What voltage is left between its inputs? (b) What is it if the op-amp’s gain is 250 000?`,
            parts: [bnum('(a) Differential voltage, gain 200 000', 6 / 200001 * 1e6, 'µV'), bnum('(b) Differential voltage, gain 250 000', 6 / 250001 * 1e6, 'µV')], printed: [29.99985, null],
            hints: [T`$V_\text{out} = A(V_\text{in} - V_\text{out})$, so $V_\text{out} = V_\text{in}\dfrac{A}{1 + A}$.`, T`The differential voltage is $V_\text{in} - V_\text{out} = V_\text{in}/(1 + A)$.`],
            steps: [T`(a) $V_\text{out} = 6 \times \dfrac{200\,000}{200\,001} = 5.99997000015$ V, leaving $6/200\,001 = ${g(6 / 200001 * 1e6, 7)}\ \mu$V between the inputs: just enough, times 200 000, to make the output.`,
                T`(b) $6/250\,001 = ${g(6 / 250001 * 1e6, 6)}\ \mu$V. The output changes by only about 6 µV: with negative feedback the gain of the op-amp hardly matters.`],
            verify: () => [(6 - follower(2e5, 6)) * 1e6, (6 - follower(2.5e5, 6)) * 1e6]}),
        W('8.5', {title: 'Non-inverting and inverting gain', text: T`An op-amp has $R_1 = 1$ kΩ from its inverting input to ground and $R_2 = 1$ kΩ from its output back to that input; 6 V is applied to the non-inverting input. (a) What current flows through $R_1$, and (b) what is the output voltage? (c) The circuit is rewired as an inverting amplifier with the same resistors: 6 V is applied through $R_1$ to the inverting input and the non-inverting input is grounded. What is the output?`,
            parts: [bnum('(a) Current through $R_1$', 6, 'mA'), bnum('(b) Output, non-inverting', 12, 'V'), bnum('(c) Output, inverting', -6, 'V')], printed: [6, 12, -6],
            hints: ['Feedback holds the inverting input at the same voltage as the non-inverting one.', T`$A_V = 1 + R_2/R_1$ non-inverting, $-R_2/R_1$ inverting.`],
            steps: [T`(a) The inverting input sits at 6 V, so $R_1$ has 6 V across it: 6 mA. (b) The same 6 mA flows through $R_2$ (none goes into the op-amp), dropping another 6 V: the output is $6 + 6 = 12$ V, a gain of $1 + 1/1 = 2$.`,
                T`(c) The inverting input is a virtual ground, so 6 mA flows in through $R_1$ and out through $R_2$: the output must be $-6$ V, a gain of $-1$.`],
            // nodal analysis with an open-loop gain of 10⁹: unknowns V(−) and V(out)
            verify: () => { const a = 1e9, R = 1e3, ni = NUM.solve([[2 / R, -1 / R], [a, 1]], [0, a * 6]), inv = NUM.solve([[2 / R, -1 / R], [a, 1]], [6 / R, 0]); return [ni[0] / R * 1000, ni[1], inv[1]]; }}),
        W('8.7', {topic: 'measurement', title: 'Voltage-to-current converter', text: T`An op-amp drives current through a load and back to ground through a 250 Ω precision resistor, whose voltage is fed back to the inverting input; the input signal is applied to the non-inverting input. (a) What load current flows for a 5 V input, and (b) for 1 V? (c) What resistor would convert the same 1–5 V signal to the older 10–50 mA standard?`,
            parts: [bnum('(a) Current at 5 V', 20, 'mA'), bnum('(b) Current at 1 V', 4, 'mA'), bnum('(c) Resistor for 10–50 mA', 100, 'Ω')], printed: [20, 4, 100],
            hints: ['Feedback forces the resistor’s voltage to equal the input voltage.', 'The load current is the resistor current, whatever the load (within the op-amp’s output range).'],
            steps: [T`(a) 5 V across 250 Ω: 20 mA. (b) 1 V across 250 Ω: 4 mA. So 1–5 V in gives the standard 4–20 mA loop signal out.`, T`(c) 5 V must give 50 mA: $R = 5/0.05 = 100\ \Omega$ (and 1 V then gives 10 mA).`],
            // nodal analysis: the op-amp output drives a 500 Ω load in series with the sense resistor, gain 10⁹
            verify: () => { const i = (vin, r) => { const a = 1e9, rl = 500, x = NUM.solve([[1 + a * r / (rl + r)]], [a * vin]); return x[0] / (rl + r); }; return [i(5, 250) * 1000, i(1, 250) * 1000, NUM.bisect(r => i(5, r) - 0.05, 10, 1000)]; }}),
        W('8.13', {level: 3, title: 'Common-mode gain from a mismatched resistor', text: T`An instrumentation amplifier is built from three op-amps with every resistor 10 kΩ, including $R_\text{gain}$: two buffers, each with a 10 kΩ feedback resistor and $R_\text{gain}$ between their inverting inputs, feed a differential amplifier made of $R_3$, $R_4$, $R_5$ and $R_6$. (a) What is its differential gain, $1 + 2R/R_\text{gain}$? Its two inputs are then tied together and $R_5$ (in series with the final op-amp’s non-inverting input) is changed to 10.5 kΩ. (b) What is the output with 10 V applied to both inputs, and (c) what is the magnitude of the common-mode gain?`,
            parts: [bnum('(a) Differential gain', 3), bnum('(b) Output at 10 V common mode', 10 * (2 * 10 / 20.5 - 1), 'V'), bnum('(c) Common-mode gain', 1 - 2 * 10 / 20.5)], printed: [3, -0.2439, 0.02439],
            hints: ['With the inputs tied, no current flows in $R_\\text{gain}$, so both buffer outputs equal the input.', 'The final stage then sees the same voltage on both sides: its non-inverting side is divided by $R_6/(R_5 + R_6)$ and gained by $1 + R_4/R_3$, its inverting side gained by $-R_4/R_3$.'],
            steps: [T`(a) $1 + 2(10\ \text{k})/(10\ \text{k}) = 3$.`, T`(b) Both buffers give 10 V. The final stage gives $10 \times \dfrac{10}{20.5} \times 2 - 10 \times 1 = 9.756 - 10 = ${g(10 * (2 * 10 / 20.5 - 1), 4)}$ V.`,
                T`(c) $0.2439/10 = ${g(1 - 2 * 10 / 20.5, 4)}$. A 5% resistor error lets about 2.4% of the common-mode voltage through, so a discrete instrumentation amplifier needs a trim on one of the four final resistors.`],
            // the book's own netlist solved by nodal analysis, op-amps of gain 999k as in its SPICE model
            verify: () => [Math.abs(instAmp(0.5, -0.5, 10e3)), instAmp(10, 10, 10.5e3), Math.abs(instAmp(1, 1, 10.5e3))]})
    ]);

    /* ---- chapter 9 (left out: the ESD section, the topologies of 9.2 after the divider, and the incomplete sections) ---- */
    const sup = rl => { const rp = par(7.5, rl), iin = 15 / (15 + rp), v = iin * rp; return {v, pin: 15 * iin, pout: v * v / rl, eff: v * v / rl / (15 * iin)}; };
    const rlBest = 7.5 * Math.sqrt(15 / 22.5);
    chapter('lec-semi', {no: 9, title: 'Practical Analog Semiconductor Circuits', url: LB + 'SEMI_9.html', topic: 'electronics', level: 2, from: FROM, minutes: '15–20 min',
        prereq: 'Voltage dividers and Thevenin equivalents; power and efficiency.',
        idea: 'A resistor divider is the crudest possible regulator: its output is a Thevenin source, so it sags in proportion to the load, and the divider burns power even with nothing connected.'}, [
        W('9.2', {title: 'A resistor-divider supply', text: T`A 5 V supply for up to 500 mA is made from a 15 V source with a resistor divider, $R_1 = 15\ \Omega$ in series and $R_2 = 7.5\ \Omega$ across the output. (a) What is the output with no load, and (b) at 500 mA? (c) What is the efficiency at that full load? (d) How much power does the divider dissipate with no load, and (e) with the output short-circuited? (f) What is the best efficiency it can reach, at any load?`,
            parts: [bnum('(a) No-load output', 5, 'V'), bnum('(b) Output at 500 mA', 2.5, 'V'), bnum('(c) Efficiency at full load', 10, '%'), bnum('(d) Dissipation, no load', 10, 'W'), bnum('(e) Dissipation, short circuit', 15, 'W'), bnum('(f) Best efficiency', sup(rlBest).eff * 100, '%')],
            printed: [5, 2.5, 10, 10, 15, 10.1],
            hints: ['Seen from the output, the divider is a Thevenin source: 5 V behind 15 ∥ 7.5 Ω.', 'Efficiency is output power over input power; the input current is 15 V over R₁ plus the parallel combination of R₂ and the load.', T`For (f), write the efficiency as a function of the load resistance and find its maximum.`],
            steps: [T`(a) $15 \times 7.5/22.5 = 5$ V. (b) The Thevenin resistance is $15 \parallel 7.5 = 5\ \Omega$, so 500 mA drops 2.5 V: the output is 2.5 V, and the load is 5 Ω.`,
                T`(c) With a 5 Ω load, $R_2 \parallel R_L = 3\ \Omega$, so the input current is $15/18 = 0.833$ A and the input power 12.5 W, against 1.25 W out: 10%. (The book calls 12.5 W the full-load heat; that is the input power, and 11.25 W of it is lost in the resistors.)`,
                T`(d) $15^2/22.5 = 10$ W with no load. (e) $15^2/15 = 15$ W, all in $R_1$.`,
                T`(f) The efficiency is $\dfrac{R_p^2}{R_L(15 + R_p)}$ with $R_p = R_2 \parallel R_L$; it peaks at $R_L = R_2\sqrt{R_1/(R_1 + R_2)} = ${g(rlBest, 3)}\ \Omega$, at $${g(sup(rlBest).eff * 100, 3)}\%$. (The book puts the best load at 5 Ω, which is full load, where the efficiency is exactly 10%.)`],
            // the output found by nodal analysis, and the best efficiency by a golden-section search over the load
            verify: () => { const node = rl => NUM.bisect(v => (15 - v) / 15 - v / 7.5 - v / rl, 0, 15), eff = rl => { const v = node(rl); return v * v / rl / (15 * (15 - v) / 15); };
                const v0 = node(1e12), rfl = NUM.bisect(rl => node(rl) / rl - 0.5, 1, 100), best = peak(eff, 1, 50); return [v0, node(rfl), eff(rfl) * 100, 15 * (15 - v0) / 15, 15 * 15 / 15, eff(best) * 100]; }})
    ]);
}
