/* MIT OpenCourseWare 6.002 Circuits and Electronics, Spring 2007 (Anant Agarwal and Jeffrey Lang; CC BY-NC-SA 4.0):
   problems from the nine exams the course posts — Quiz 1, Quiz 2 and the final of Spring 2007, Quiz 1 of Fall 2006,
   the Fall 2004 quiz (listed by the course as Quiz 2, headed "Quiz #1" in the PDF, so called "Quiz, Fall 2004" here),
   Quizzes 1 and 2 of Spring 2004, Quiz 1 of Fall 2003 and the final of Fall 2000 — named by exam and problem
   ("Final, Spring 2007, problem 19"). The course posts no solutions, so every answer is worked out here and checked
   a second way in verify(): node equations by solving the conductance matrix, nonlinear circuits by bisecting on
   Kirchhoff's current law, small-signal gains by differentiating the large-signal solution numerically, transients
   by integrating the circuit's differential equations step by step (RK4) and timing the crossings, sinusoidal
   responses by integrating to steady state and projecting onto sine and cosine, logic by truth tables, and static
   disciplines by checking every input combination.
   Most exam questions ask for an expression, a sketch or a circled choice. Where they ask for an expression, values
   are chosen here and the value is asked; the choices are kept as choices. Changed, with the reason in the problem's
   changes note: Final Spring 2007 problem 12 uses R = 1 MΩ so that R really is large next to the capacitors'
   impedances, as the problem's part B says; Final Fall 2000 problem 4 gives the inductance with the damping included
   (24.9 mH) and accepts the undamped estimate 1/ω²C = 25.3 mH; Quiz 1 Spring 2007 problem 21's curve is read off the
   printed plot, so its value is accepted within 5%.
   Left out: the other problems of these exams, which ask for sketches, drawings or node equations, or whose figures
   are faint hand-drawn scans; Quiz 1 Spring 2004 part 1C, whose external circuit is drawn only in the scan.
   Figures: the course's own, cut from the exam PDFs.
   One batch, Levels 1–4, starting at FROM, after every other book's start, so no day already shown changes. */
{
    const OCW = 'https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/';
    const url = p => `${OCW}resources/${p}/`;
    const FROM = '2027-01-23'; // later than every other book's start, so no day already shown changes
    book('mit6002', {
        title: '6.002 Circuits and Electronics', short: 'MIT 6.002', author: 'Anant Agarwal and Jeffrey Lang (MIT OpenCourseWare)', kind: 'Open course (MIT OCW)',
        url: OCW, license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/', chapterCount: 9, part: 'course', unit: 'problem',
        scope: 'problems from nine quizzes and finals, 2000–2007',
        about: 'MIT’s first course in circuits and electronics, through its posted exams: Thévenin and Norton models, node analysis, the static discipline and MOSFET switch models, logic gates built from switches, nonlinear devices and small-signal models, MOSFET amplifiers, first- and second-order transients, gate delays, op-amps, and a car’s suspension modelled as a circuit. Levels 1–4.',
        changes: 'A problem from the course’s exams, typeset. Where the exam asks for an expression or a sketch, values are chosen and asked instead; circled choices stay choices. The course posts no solutions: every answer is worked out here and checked a second way; hints and worked steps added.'
    });
    const F = (w, h, alt, cap) => [w, h, alt, cap];
    Object.assign(BOOKS.mit6002.figures, {
        's07q1-4': F(450, 85, 'A ladder of resistors R: along the top a series R, then a shunt R down to the bottom wire, repeated five times, with dashed arrows saying the pattern continues. Req is measured at the left end.', 'Quiz 1, Spring 2007, problem 4: the infinite ladder'),
        's07q1-12': F(279, 208, 'A 10 V source feeds a divider of two 19 kΩ resistors; the divider’s midpoint drives a MOSFET’s gate. The MOSFET’s drain connects through 100 Ω to the 10 V rail and its source to the bottom rail; VO is taken across the MOSFET.', 'Quiz 1, Spring 2007, problem 12'),
        's07q1-13': F(287, 213, 'A 5 V rail feeds RL and a 1 kΩ resistor. VI drives the gate of the left MOSFET, whose drain meets RL and the gate of the right MOSFET; the right MOSFET’s drain meets the 1 kΩ resistor and is the output VO. Both sources are grounded.', 'Quiz 1, Spring 2007, problem 13: a two-MOSFET buffer'),
        's07q1-21': F(450, 237, 'A 2-input AND gate with one input at 3 volts and the other VA gives output VZ. Beside it, a plot of VZ against VA from 0 to 3 V: flat at about 0.3 V up to VA = 0.7 V, then an S-shaped rise through about 2.2 V at VA = 2 V, levelling at about 2.8 V near VA = 2.6 V. Dashed lines mark 0.5, 0.7, 2 and 2.5 V on both axes.', 'Quiz 1, Spring 2007, problem 21: the AND gate’s transfer curve'),
        's07q1-24': F(396, 185, 'A NOR gate: a 10 kΩ pull-up from 5 V to output C, and two MOSFETs, driven by inputs A and B, in parallel from C to ground. For both MOSFETs, RON = 2 kΩ and VT = 2 V.', 'Quiz 1, Spring 2007, problem 24'),
        's07q2-2': F(363, 511, '(a) A source, vTH in series with RTH, drives the gate vA of MOSFET M1 in a buffer: M1’s drain vB has a pull-up RL to VS and drives the gate of M2, whose drain vC has its own pull-up RL to VS. (b) The MOSFET model: a capacitor CGS from gate to source, and from drain to source a resistor RON in series with a switch.', 'Quiz 2, Spring 2007, problem 2: the buffer and the MOSFET model'),
        's07q2-3': F(355, 303, 'A MOSFET amplifier: RL from 10 V to the drain, which is the output vOUT; the source is grounded. vIN connects through R1 to the gate, and R2 runs from the gate to the drain.', 'Quiz 2, Spring 2007, problem 3'),
        's07f-4': F(284, 275, 'From a 10 V rail, a zero-ohm ammeter and 1 kΩ lead to a node; from a second 10 V rail, a switch and a (3/13) kΩ resistor lead to the same node. The node is the drain of a MOSFET whose gate is tied to its drain; the source is grounded.', 'Final, Spring 2007, problem 4'),
        's07f-6': F(390, 130, 'A voltage source Λδ(t) drives current iL through an inductor L into a node; a capacitor C (voltage vC) and a current source Qδ(t), pointing up into the node, run from that node to ground.', 'Final, Spring 2007, problem 6'),
        's07f-7': F(412, 204, 'A voltage source vO feeds a node that has R1 to ground and two parallel paths, R4 on top and R2 below, to a middle node; the middle node has C to ground. From the middle node, R5 on top and R3 below run in parallel to a right node driven by a current source iO from ground.', 'Final, Spring 2007, problem 7'),
        's07f-9': F(403, 142, 'A current source iO feeds R1 in series to a node with R2 to ground, carrying current i2 down. R3 continues to a node that has a dependent current source βi2, pointing up, to ground; from there an inductor L leads to R4 to ground.', 'Final, Spring 2007, problem 9'),
        's07f-12': F(261, 186, 'An op-amp with its + input grounded; vi drives C1 into the − input, and R in parallel with C2 runs from the output vo back to the − input.', 'Final, Spring 2007, problem 12'),
        's07f-13': F(268, 305, 'A MOSFET: drain through 1 kΩ to +5 V, gate driven by the source vi, source fed by a 1 mA current source to −5 V and bypassed to ground by a capacitor C. The output vO is taken from the drain (+) to the source (−).', 'Final, Spring 2007, problem 13'),
        's07f-19': F(247, 127, 'A source vS drives a series capacitor C into node e(t); an inductor L and a resistor R run from that node to ground.', 'Final, Spring 2007, problem 19: the circuit model of a car’s suspension'),
        'f06-1': F(450, 167, 'A supply V feeds a chain R1, R2, R3 through nodes e1, e2 and e3; current sources I1, I2 and I3 draw current from each node to ground. A dotted box around the chain is labelled Digital Processor.', 'Quiz 1, Fall 2006, problem 1: power distribution in a processor'),
        'f06-2': F(450, 199, 'A supply, vs in series with VS = 6 V, feeds RS = 100 Ω to a node; from that node a biasing component (voltage vB, current iB) and a load RL = 1 kΩ (voltage vL = VL + vl) run to ground.', 'Quiz 1, Fall 2006, problem 2'),
        'f06-3a': F(409, 269, 'The MOSFET model with gate resistance: a resistor RG from gate to source, and from drain to source RON in series with a switch, open for vGS < VT and closed for vGS ≥ VT.', 'Quiz 1, Fall 2006, problem 3: the MOSFET model'),
        'f06-3b': F(450, 238, 'Two inverters in series, each a MOSFET with a pull-up RPU to VS: vIN drives the first gate, and the first output vOUT drives the second gate.', 'Quiz 1, Fall 2006, problem 3: two inverters'),
        'f04-1': F(266, 187, 'A current source Io, pointing up, feeds a node with R1 to ground (current i down). A dependent voltage source αi, − on the left and + on the right, joins that node to a second node, which has R2 to ground; the output terminals are across R2.', 'Quiz, Fall 2004, problem 1'),
        'f04-2': F(304, 341, 'A MOSFET amplifier: RD = 5 kΩ from VS = 10 V to the drain, which is the output VOUT; RS = 1 kΩ from the source to ground; the gate is driven by vi(t) in series with VI.', 'Quiz, Fall 2004, problem 2'),
        'f04-3a': F(450, 152, 'A current source I in parallel with R; a switch connects them to a second R in parallel with a capacitor C, whose voltage is vC.', 'Quiz, Fall 2004, problem 3A'),
        'f04-3b': F(450, 155, 'A capacitor C with voltage vC; a switch connects its top to a node with R1 to ground (current i1 down, voltage v1). R2 runs from that node to a dependent current source αi1 pointing down to ground.', 'Quiz, Fall 2004, problem 3B'),
        'f04-5': F(324, 214, 'A relay driver: a 5 V source feeds the relay model, RR in series with LR carrying iL, and in parallel with it a resistor RF. Both return through a switch S, across which vsw is measured and through which isw flows, to the source.', 'Quiz, Fall 2004, problem 5: the relay driver'),
        's04-1': F(450, 178, 'The network: VS in series with 2R to a node with 2R to ground, then R to the terminal; current i flows into the + terminal. Beside it, the i–v line crosses v = 3 V at i = 0 and i = −1.5 mA at v = 0.', 'Quiz 1, Spring 2004, problem 1: the network and its terminal line'),
        's04-2': F(450, 229, 'A 6 V source, + toward the centre, through 4 Ω to a centre node; a 3 A source flows down into the centre node; 4 Ω runs from the centre node down to ground with current i; 1 Ω runs from the centre node to a right node, which has a 3 Ω resistor and a 4 A source, pointing toward the right node, in parallel to ground.', 'Quiz 1, Spring 2004, problem 2'),
        's04q2-1m': F(392, 189, 'The L-MOSFET model: RGS and CGS in parallel from gate to source, and from drain to source a switch, open for vGS < VT and closed for vGS ≥ VT, in series with RON.', 'Quiz 2, Spring 2004, problem 1: the leaky MOSFET'),
        's04q2-1i': F(373, 211, 'An inverter: VS through RPU to the L-MOSFET’s drain, which is vOUT and drives N other gate inputs; vIN drives the gate.', 'Quiz 2, Spring 2004, problem 1: the inverter'),
        's04q2-1b': F(158, 151, 'The inverter’s static characteristic: vOUT sits at VA for vIN below VC and steps down to VB for vIN above VC, up to VS.', 'Quiz 2, Spring 2004, problem 1: the transfer characteristic'),
        's04q2-3': F(450, 58, 'Five two-ports from port #1 to port #2: (A) series R, then shunt L; (B) shunt L, then series R; (C) series L, then shunt R; (D) shunt R, then series L; (E) series R and series L.', 'Quiz 2, Spring 2004, problem 3: the candidate networks'),
        'f03-3': F(243, 353, 'A gate: VS through RL to output X; from X, n MOSFETs P1 … Pn in parallel to a node, and from it m MOSFETs S1 … Sm in series to ground.', 'Quiz 1, Fall 2003, problem 3'),
        'f03-4': F(450, 145, 'The LOSFET: its symbol; for vGS < 2 V an open circuit from D to S; for vGS ≥ 2 V a 1 mA current source, pointing from D to S, in parallel with 1 kΩ.', 'Quiz 1, Fall 2003, problem 4: the LOSFET'),
        'f00-1': F(306, 135, 'An op-amp with vI on its + input; its output A drives RL to A′, and R2 runs from A′ to ground; A′ feeds back to the − input. iL flows through RL.', 'Final, Fall 2000, problem 1'),
        'f00-2': F(386, 127, 'VA + va drives 2R into a node with 2R and C (voltage vC) to ground; from that node R leads to a nonlinear device (vD, iD) to ground.', 'Final, Fall 2000, problem 2'),
        'f00-3a': F(236, 110, '(A) An inverting stage: vin through R to the − input; the nonlinear device, + at the − input, carries id from the − input to the output vout.', 'Final, Fall 2000, problem 3A'),
        'f00-3b': F(236, 97, '(B) vin drives the nonlinear device, − on the vin side, + at the − input, with id flowing from the − input back toward vin; R runs from the output vout to the − input.', 'Final, Fall 2000, problem 3B'),
        'f00-3c': F(236, 132, '(C) vin1 through R to the − input, R from the output vout to the − input; vin2 and vin3 each through R to the + input.', 'Final, Fall 2000, problem 3C'),
        'f00-3d': F(450, 326, '(D) Three stages like (A), with inputs vA, a 1 V source and vB. The vA stage’s output goes through R to the − input of a stage like (C); the 1 V and vB stages’ outputs go through R each to its + input. Its output drives a stage like (B), whose output is vout.', 'Final, Fall 2000, problem 3D'),
        'f00-4a': F(415, 357, 'An oscilloscope trace: a ±1 V square wave of period 10 ms, and dotted over it the z-to-y voltage, which follows the square wave but rings at each edge, the first swing reaching about ±2.3 V and decaying within a few cycles.', 'Final, Fall 2000, problem 4: the oscilloscope trace'),
        'f00-4b': F(450, 198, 'Six ways to connect one R, one L and one C among terminals x, y and z: (1) L from x to z, with C and R in series to y; (2) R and L in series from x to z, with C from z to y; (3) C and R in series from x to z, with L to y; (4) C from x to z, with L and R in series to y; (5) C and L in series from x to z, with R to y; (6) R from x to z, with L and C in series to y.', 'Final, Fall 2000, problem 4: the candidate circuits'),
    });

    const PI = Math.PI, E = Math.E;
    const g = (v, s = 4) => String(roundSig(v, s)); // a value in the steps, to s significant figures
    const par = (...r) => 1 / r.reduce((s, x) => s + 1 / x, 0);
    const bint = (label, v, unit = '') => bround(label, String(v), unit);
    const ang = (label, v) => ({...bnum(label, v, '°'), abs: 0.2});
    const tt = (n, f) => Array.from({length: 2 ** n}, (_, r) => Number(f(...Array.from({length: n}, (_, j) => (r >> (n - 1 - j)) & 1))));
    const bis = (f, a, b, n = 100) => { let fa = f(a); if (fa === 0) return a; for (let i = 0; i < n; i++) { const m = (a + b) / 2, fm = f(m); if (fm === 0) return m; if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
    const golden = (f, a, b) => { const r = (Math.sqrt(5) - 1) / 2; let x1 = b - r * (b - a), x2 = a + r * (b - a), f1 = f(x1), f2 = f(x2);
        for (let i = 0; i < 100; i++) { if (f1 < f2) { b = x2; x2 = x1; f2 = f1; x1 = b - r * (b - a); f1 = f(x1); } else { a = x1; x1 = x2; f1 = f2; x2 = a + r * (b - a); f2 = f(x2); } } return (a + b) / 2; };
    const dnum = (f, x, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
    /* RK4 from t0 to t1 in n steps; f(t, y) gives dy/dt. Returns the samples [[t, y], ...]. */
    const ode = (f, y0, t0, t1, n) => { const h = (t1 - t0) / n, out = [[t0, y0.slice()]], add = (a, b, s) => a.map((v, i) => v + s * b[i]); let y = y0.slice();
        for (let k = 0; k < n; k++) { const t = t0 + k * h, k1 = f(t, y), k2 = f(t + h / 2, add(y, k1, h / 2)), k3 = f(t + h / 2, add(y, k2, h / 2)), k4 = f(t + h, add(y, k3, h));
            y = y.map((v, i) => v + h / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i])); out.push([t0 + (k + 1) * h, y.slice()]); } return out; };
    /* The first time after tA that pick(y) crosses level, interpolated between samples. */
    const cross = (s, pick, level, tA = -Infinity) => { for (let k = 1; k < s.length; k++) { if (s[k][0] <= tA) continue; const a = pick(s[k - 1][1]) - level, b = pick(s[k][1]) - level;
        if (a === 0) return s[k - 1][0]; if (a * b < 0) return s[k - 1][0] + (s[k][0] - s[k - 1][0]) * a / (a - b); } return NaN; };
    /* The sample value at time t, interpolated. */
    const at = (s, pick, t) => { const h = s[1][0] - s[0][0], k = Math.min(s.length - 2, Math.max(0, Math.floor((t - s[0][0]) / h))), u = (t - s[k][0]) / h; return pick(s[k][1]) * (1 - u) + pick(s[k + 1][1]) * u; };
    /* Amplitude and phase (degrees) of the sinusoid V sin(ωt + θ) in the samples from tA to tB (whole periods). */
    const fit = (s, pick, w, tA, tB) => { let a = 0, b = 0, n = 0; for (const [t, y] of s) if (t >= tA && t < tB) { const v = pick(y); a += v * Math.sin(w * t); b += v * Math.cos(w * t); n++; } a *= 2 / n; b *= 2 / n; return [Math.hypot(a, b), Math.atan2(b, a) * 180 / PI]; };

    let order = 0;
    const Q = (q, it) => ({n: ++order, q, ...it});
    const SR = T`The switch-resistor model: the MOSFET is an open switch for $v_{GS} < V_T$ and a resistor $R_{ON}$ from drain to source for $v_{GS} \ge V_T$; no current flows into the gate.`;
    const SD = 'The static discipline: a valid input low is at most VIL and a valid input high at least VIH; every output must then be at most VOL (low) or at least VOH (high).';
    const SAT = T`A MOSFET in saturation, $v_{DS} \ge v_{GS} - V_T > 0$, carries $i_D = \tfrac{K}{2}(v_{GS} - V_T)^2$; its small-signal transconductance is $g_m = K(V_{GS} - V_T)$.`;

    /* ---------------- Quiz 1, Spring 2007 ---------------- */
    const iBat = bis(r => 2 * 500 / (500 + r) - 1, 1, 1e4);
    const curve21 = [[0, 0.3], [0.7, 0.3], [1.0, 0.55], [1.5, 1.35], [2.0, 2.2], [2.5, 2.75], [2.6, 2.8], [3, 2.8]];
    const OPT21 = ['Yes, it satisfies the static discipline', 'No: the VIL threshold is not met for all valid inputs', 'No: the VOL threshold is not met for all valid inputs', 'No: the VOH threshold is not met for all valid inputs', 'No: the transition through the forbidden region is not instantaneous'];
    const OPT24 = ['Yes, they can make this change', 'No: the MOSFETs will never turn on', 'No: the gate will not meet VOH', 'No: the gate will not meet VIH', 'No: the gate will not meet VIL'];
    chapter('mit6002', {slug: 'q1s07', title: 'Quiz 1, Spring 2007', word: 'problem', url: url('quiz1_s07'), topic: 'circuits', level: 1, from: FROM, minutes: '5–10 min'}, [
        Q('4', {title: 'An infinite resistor ladder', level: 2, figs: ['s07q1-4'],
            text: T`The ladder in the figure repeats without end: each section is a series resistor $R$ followed by a shunt resistor $R$. Find its equivalent resistance $R_{eq}$ as a multiple of $R$.`,
            parts: [bnum(T`$R_{eq}/R$`, (1 + Math.sqrt(5)) / 2)],
            hints: ['Take off the first section. What is left is the same infinite ladder, so it still looks like Req.', T`So $R_{eq} = R + R \parallel R_{eq}$.`],
            steps: [T`With the rest of the ladder replaced by $R_{eq}$: $R_{eq} = R + \dfrac{R\,R_{eq}}{R + R_{eq}}$, so $R_{eq}^2 - RR_{eq} - R^2 = 0$.`,
                T`The positive root is $R_{eq} = R\,\dfrac{1 + \sqrt5}{2} = ${g((1 + Math.sqrt(5)) / 2)}\,R$, the golden ratio.`],
            prereq: 'Series and parallel resistors.',
            idea: 'An infinite network that repeats can be solved by noticing that it contains a copy of itself.',
            verify: () => { let r = 1; for (let i = 0; i < 60; i++) r = 1 + par(1, r); return [r]; }}),
        Q('7', {title: 'A battery’s internal resistance',
            text: T`A battery, modelled by a Thévenin equivalent circuit, has an open-circuit voltage of 2 V. When a 500 Ω resistor is connected to it, the terminal voltage drops to 1 V. Find (a) the battery’s Thévenin resistance and (b) the power dissipated in that resistance under this condition.`,
            parts: [bnum(T`(a) $R_{TH}$`, 500, 'Ω'), bnum(T`(b) Power in $R_{TH}$`, 2, 'mW')],
            hints: ['The 500 Ω and the internal resistance form a divider of the 2 V.', 'Half the voltage is lost inside, so the internal resistance equals the load.'],
            steps: [T`(a) The load current is $1\ \text{V}/500\ \Omega = 2$ mA, and the other 1 V drops across $R_{TH}$: $R_{TH} = 1\ \text{V}/2\ \text{mA} = 500\ \Omega$.`,
                T`(b) $P = I^2R_{TH} = (2\ \text{mA})^2\cdot500\ \Omega = 2$ mW, the same as the load takes: this is the matched, maximum-power condition.`],
            prereq: 'Thévenin equivalent circuits; the voltage divider.',
            idea: 'A source’s internal resistance can be found from its open-circuit voltage and one loaded measurement.',
            verify: () => [iBat, (2 / (500 + iBat)) ** 2 * iBat * 1e3]}),
        Q('9', {title: 'Buffers on a noisy channel', topic: 'digital', level: 2,
            text: T`A digital channel is a wire 2 m long between two gates. Noise is added along it at 0.6 V per metre. Buffers can be put into the wire: each takes a signal that no longer meets the output specification and restores it. The gates and buffers obey the static discipline $V_{OL} = 1$ V, $V_{OH} = 4$ V, $V_{IL} = 2$ V, $V_{IH} = 3$ V. Find (a) the noise margin (the smaller of the two), (b) the longest stretch of wire a signal can cross and still be read correctly, and (c) the fewest buffers needed.`,
            parts: [bnum('(a) Noise margin', 1, 'V'), bnum('(b) Longest stretch of wire', 1 / 0.6, 'm'), bint('(c) Buffers', 1)],
            hints: [T`The margins are $V_{IL} - V_{OL}$ for a low and $V_{OH} - V_{IH}$ for a high.`, 'The wire may add at most the noise margin before a buffer must read it.'],
            steps: [T`(a) $NM_L = 2 - 1 = 1$ V and $NM_H = 4 - 3 = 1$ V, so the margin is 1 V.`,
                T`(b) At 0.6 V/m, 1 V of noise accumulates over $1/0.6 = ${g(1 / 0.6)}$ m.`,
                T`(c) The 2 m wire is too long for one stretch. One buffer in the middle splits it into two 1 m stretches, each adding 0.6 V, inside the margin: 1 buffer.`],
            prereq: SD,
            idea: 'Noise margins say how much noise a link can absorb; a buffer resets the budget by restoring valid output levels.',
            verify: () => { const m = Math.min(2 - 1, 4 - 3), seg = m / 0.6; let k = 0; while (2 / (k + 1) > seg) k++; return [m, seg, k]; }}),
        Q('12', {title: 'Power in a MOSFET’s on-resistance', topic: 'digital', figs: ['s07q1-12'],
            text: T`In the circuit of the figure, the MOSFET follows the switch-resistor model with threshold $V_T = 2$ V and on-resistance $R_{ON} = 100\ \Omega$. Find (a) the gate voltage, (b) the drain current, (c) the power dissipated in $R_{ON}$, and (d) $V_O$.`,
            parts: [bnum('(a) Gate voltage', 5, 'V'), bnum('(b) Drain current', 50, 'mA'), bnum(T`(c) Power in $R_{ON}$`, 0.25, 'W'), bnum(T`(d) $V_O$`, 5, 'V')],
            hints: ['The two 19 kΩ resistors split the 10 V equally, and no current flows into the gate.', 'Is the gate above the threshold? Then the MOSFET is a 100 Ω resistor in series with the other 100 Ω.'],
            steps: [T`(a) The divider gives the gate 5 V, above $V_T = 2$ V, so the switch is closed.`,
                T`(b) The drain path is $100\ \Omega + R_{ON} = 200\ \Omega$ across 10 V: $I = 50$ mA.`,
                T`(c) $P = I^2R_{ON} = (0.05)^2\cdot100 = 0.25$ W. (d) $V_O = IR_{ON} = 5$ V.`],
            prereq: SR,
            idea: 'In the switch-resistor model an on MOSFET is just a resistor, so its power follows from the series current.',
            verify: () => { const I = 10 / 200, Pdiv = 100 / 38000, Ptot = 10 * (I + 10 / 38000); return [10 * 19 / 38, I * 1e3, Ptot - I * I * 100 - Pdiv, 10 - 100 * I]; }}),
        Q('13', {title: 'Sizing a buffer’s pull-up', topic: 'digital', level: 2, figs: ['s07q1-13'],
            text: T`The buffer in the figure uses two MOSFETs that follow the switch-resistor model with $V_T = 2$ V and $R_{ON} = 100\ \Omega$. With $V_I = 5$ V the buffer should give $V_O = 5$ V. (a) Find the smallest $R_L$ that lets it do so (the boundary value). (b) If $R_L = 100\ \Omega$ instead, what is $V_O$ when $V_I = 5$ V?`,
            parts: [bnum(T`(a) Smallest $R_L$`, 150, 'Ω'), bnum(T`(b) $V_O$ with $R_L = 100\ \Omega$`, 5 * 100 / 1100, 'V')],
            hints: ['With VI = 5 V the first MOSFET is on, and RL with RON makes a divider that sets the second gate.', 'The second MOSFET must stay off, so its gate must be below VT.'],
            steps: [T`(a) The first drain sits at $5\,\dfrac{100}{R_L + 100}$. Keeping it below 2 V needs $R_L + 100 > 250$, so $R_L > 150\ \Omega$.`,
                T`(b) With $R_L = 100\ \Omega$ the second gate is at 2.5 V, above $V_T$, so the second MOSFET turns on and $V_O = 5\,\dfrac{100}{1000 + 100} = ${g(5 / 11)}$ V: the buffer outputs a low.`],
            prereq: SR,
            idea: 'An on MOSFET pulls its node down only as far as the divider with its pull-up allows; a weak pull-up leaves the next gate on.',
            verify: () => { const rl = bis(r => 5 * 100 / (r + 100) - 2, 1, 1e4), g2 = 5 * 100 / 200; return [rl, g2 >= 2 ? bis(v => (5 - v) / 1000 - v / 100, 0, 5) : 5]; }}),
        Q('17', {title: 'Small-signal gain of a nonlinear device', topic: 'electronics',
            text: T`Analysing a circuit gives the voltage across a nonlinear device Q as $v_Q = \tfrac32(v_S - 1)^2$ for $v_S \ge 1$ V and $v_Q = 0$ otherwise (volts). Let $v_S = V_S + v_s$ and $v_Q = V_Q + v_q$, with $V_S = 5$ V. Find (a) the operating point $V_Q$ and (b) the small-signal gain $v_q/v_s$.`,
            parts: [bnum(T`(a) $V_Q$`, 24, 'V'), bnum(T`(b) $v_q/v_s$`, 12)],
            hints: ['The small-signal gain is the slope of vQ against vS at the operating point.'],
            steps: [T`(a) $V_Q = \tfrac32(5 - 1)^2 = 24$ V.`, T`(b) $\dfrac{dv_Q}{dv_S} = 3(v_S - 1) = 3\cdot4 = 12$ at $V_S = 5$ V.`],
            prereq: 'Small-signal analysis: linearize a nonlinear relation about its operating point.',
            idea: 'A small signal sees only the slope of a nonlinear characteristic at the operating point.',
            verify: () => { const f = v => v >= 1 ? 1.5 * (v - 1) ** 2 : 0; return [f(5), dnum(f, 5)]; }}),
        Q('19', {title: 'An expression from a truth table', topic: 'digital',
            text: T`A function $F(A, B, C)$ is 1 for $ABC = 000$, $100$, $101$ and $111$, and 0 otherwise. Write it as a minimal sum of products.`,
            parts: [blogic('F', ['A', 'B', 'C'], "B'C' + AC")],
            hints: [T`Rows 000 and 100 differ only in $A$; rows 101 and 111 differ only in $B$.`],
            steps: [T`The sum of minterms is $\bar A\bar B\bar C + A\bar B\bar C + A\bar BC + ABC$.`,
                T`Pair 000 with 100: $\bar B\bar C$. Pair 101 with 111: $AC$. So $F = \bar B\bar C + AC$.`],
            changes: 'The exam accepts any expression; the minimal sum of products is asked here.',
            prereq: 'Sum of products; combining minterms that differ in one variable.',
            idea: 'Minterms that differ in one variable combine, dropping that variable.',
            verify: () => [tt(3, (a, b, c) => [0, 4, 5, 7].includes(4 * a + 2 * b + c))]}),
        Q('21', {title: 'Does the AND gate meet the static discipline?', topic: 'digital', level: 2, figs: ['s07q1-21'],
            text: T`One input of a 2-input AND gate is held at 3 V; the plot gives its output $V_Z$ against the other input $V_A$. The static discipline is $V_{OL} = 0.5$ V, $V_{OH} = 2.5$ V, $V_{IL} = 0.7$ V, $V_{IH} = 2.0$ V. (a) Read $V_Z$ at $V_A = V_{IH}$. (b) Does the gate satisfy the static discipline, and if not, which boundary is broken?`,
            parts: [bnum(T`(a) $V_Z$ at $V_A = 2.0$ V`, 2.2, 'V', 0.05), bchoice('(b)', OPT21, OPT21[3])],
            hints: ['Check the output over every valid low input, 0 to 0.7 V, and every valid high input, 2.0 to 3 V.', 'A valid high input must give an output of at least VOH.'],
            steps: [T`For $0 \le V_A \le 0.7$ V the output is about 0.3 V, below $V_{OL} = 0.5$ V: lows are fine.`,
                T`(a) At $V_A = 2.0$ V, a valid high, the output is only about 2.2 V, below $V_{OH} = 2.5$ V. (b) The gate fails the static discipline at $V_{OH}$. The slow transition itself is no violation: only valid inputs are checked.`],
            changes: 'Part (a) is added; the value is read from the printed plot, so it is accepted within 5%.',
            prereq: SD,
            idea: 'A gate meets the static discipline only if every valid input, not just the extremes, gives a valid output.',
            verify: () => { const vz = v => { for (let k = 1; k < curve21.length; k++) if (v <= curve21[k][0]) { const [a, fa] = curve21[k - 1], [b, fb] = curve21[k]; return fa + (fb - fa) * (v - a) / (b - a); } return 2.8; };
                const lows = [], highs = []; for (let i = 0; i <= 70; i++) lows.push(vz(i / 100)); for (let i = 200; i <= 300; i++) highs.push(vz(i / 100));
                return [vz(2.0), Math.max(...lows) > 0.5 ? OPT21[2] : Math.min(...highs) < 2.5 ? OPT21[3] : OPT21[0]]; }}),
        Q('24', {title: 'Lowering a NOR gate’s supply', topic: 'digital', level: 2, figs: ['s07q1-24'],
            text: T`The NOR gate in the figure works under the static discipline $V_{OL} = 1$ V, $V_{OH} = 4.5$ V, $V_{IL} = 1.9$ V, $V_{IH} = 3$ V; both MOSFETs have $R_{ON} = 2\ \text{k}\Omega$ and $V_T = 2$ V, and the output drives only gate inputs. Find the worst-case low output (a) with the 5 V supply and (b) with a 4 V supply, and (c) the high output with a 4 V supply. (d) Can the designers lower the supply to 4 V to save power?`,
            parts: [bnum('(a) Worst low output, 5 V supply', 5 * 2 / 12, 'V'), bnum('(b) Worst low output, 4 V supply', 4 * 2 / 12, 'V'), bnum('(c) High output, 4 V supply', 4, 'V'), bchoice('(d)', OPT24, OPT24[2])],
            hints: ['The worst low comes with only one MOSFET on; two in parallel pull lower.', 'With both MOSFETs off and no load current, the output rises all the way to the supply.'],
            steps: [T`(a) One MOSFET on: $V_{out} = 5\,\dfrac{2}{10 + 2} = ${g(5 / 6)}$ V, below $V_{OL}$.`,
                T`(b) At 4 V: $4\cdot\dfrac{2}{12} = ${g(4 / 6)}$ V, still fine. Valid high inputs (at least 3 V) still exceed $V_T = 2$ V.`,
                T`(c) With both off, the output is the supply, 4 V, (d) below $V_{OH} = 4.5$ V: the gate no longer meets $V_{OH}$.`],
            prereq: SR + ' ' + SD,
            idea: 'An output high can be no higher than the supply, so lowering the supply below VOH breaks the static discipline.',
            verify: () => { const res = vs => { const outs = [[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b]) => { const on = [a, b].filter(x => x && 3 >= 2).length; return on ? vs * par(...Array(on).fill(2)) / (10 + par(...Array(on).fill(2))) : vs; }); return [Math.max(...outs.slice(1)), outs[0]]; };
                const [l5] = res(5), [l4, h4] = res(4); return [l5, l4, h4, 3 < 2 ? OPT24[1] : l4 > 1 ? 'low' : h4 < 4.5 ? OPT24[2] : OPT24[0]]; }}),
        Q('25', {title: 'A cube of resistors', level: 2,
            text: T`Twelve 1 Ω resistors form the edges of a cube. One amp flows into one corner and out of the diagonally opposite corner. Find the equivalent resistance between those two corners.`,
            parts: [bnum(T`$R_{eq}$`, 5 / 6, 'Ω')],
            hints: ['By symmetry, the three corners next to the input corner are at the same voltage, and so are the three next to the output corner.', 'The current splits 1/3, then 1/6, then 1/3 along any path.'],
            steps: [T`The 1 A splits equally into the three edges leaving the input corner: $\tfrac13$ A each.`,
                T`Each of those three corners passes its $\tfrac13$ A on through two edges: $\tfrac16$ A each, six edges in all. The last three edges carry $\tfrac13$ A each into the output corner.`,
                T`Along any path: $V = \tfrac13 + \tfrac16 + \tfrac13 = \tfrac56$ V, so $R_{eq} = \tfrac56\ \Omega = ${g(5 / 6)}\ \Omega$.`],
            prereq: 'Symmetry in resistor networks: nodes at equal voltage can be joined.',
            idea: 'Symmetry turns a network that resists series–parallel reduction into a short sum.',
            verify: () => { const G = Array.from({length: 7}, () => Array(7).fill(0)); for (let a = 0; a < 8; a++) for (let k = 0; k < 3; k++) { const b = a ^ (1 << k); if (b < a) continue; if (a < 7) G[a][a] += 1; if (b < 7) G[b][b] += 1; if (a < 7 && b < 7) { G[a][b] -= 1; G[b][a] -= 1; } }
                return [NUM.solve(G, [1, 0, 0, 0, 0, 0, 0])[0]]; }}),
    ]);

    /* ---------------- Quiz 2, Spring 2007 ---------------- */
    const VS2 = 5, VT2 = 1, RTH2 = 1, RL2 = 10, RON2 = 1, CG2 = 1; // V, kΩ, pF: times in ns
    const V1 = VS2 * RON2 / (RL2 + RON2), TAU1 = par(RL2, RON2) * CG2, T1 = RTH2 * CG2 * Math.log(VS2 / (VS2 - VT2)), T01 = T1 + TAU1 * Math.log((VS2 - V1) / (VT2 - V1));
    const T2 = RTH2 * CG2 * Math.log(VS2 / VT2), TAU2 = RL2 * CG2, T10 = T2 + TAU2 * Math.log((VS2 - V1) / (VS2 - VT2));
    const K3 = 2, VT3 = 1, R3 = 10, iD3 = v => v > VT3 ? K3 / 2 * (v - VT3) ** 2 : 0; // mA/V², V, kΩ
    const RL3 = 5 / iD3(5), GM3 = K3 * (5 - VT3), G3 = (1 - GM3 * R3) / (1 + GM3 * R3 + 2 * R3 / RL3);
    const out3 = (vin, rl) => bis(v => (10 - v) / rl - iD3((vin + v) / 2) - (v - vin) / (2 * R3), -10, 10);
    const OPT3 = ['yes: vDS = 5 V ≥ vGS − VT = 4 V', 'no: vDS < vGS − VT', 'no: vGS < VT, so it is cut off'];
    chapter('mit6002', {slug: 'q2s07', title: 'Quiz 2, Spring 2007', word: 'problem', url: url('quiz2_s07'), topic: 'electronics', level: 2, from: FROM, minutes: '10–20 min'}, [
        Q('1E', {title: 'Step and ramp into R parallel with L', topic: 'circuits',
            text: T`A current source $I(t)$ drives a resistor $R = 100\ \Omega$ in parallel with an inductor $L = 10$ mH; the inductor current is $i_L$, with $i_L(0) = 0$. Find (a) the time constant. For the step $I(t) = I_0u(t)$ with $I_0 = 10$ mA, find (b) $i_L$ at $t = 0.2$ ms. For the ramp $I(t) = I_0\alpha t\,u(t)$ with $\alpha = 1000\ \text{s}^{-1}$, find (c) $i_L$ at $t = 0.2$ ms and (d) how far $i_L$ trails $I(t)$ long after the ramp starts.`,
            parts: [bnum('(a) τ', 0.1, 'ms'), bnum(T`(b) $i_L(0.2\ \text{ms})$, step`, 10 * (1 - Math.exp(-2)), 'mA'), bnum(T`(c) $i_L(0.2\ \text{ms})$, ramp`, 10 * (0.2 - 0.1 * (1 - Math.exp(-2))), 'mA'), bnum('(d) Steady lag I − iL', 1, 'mA')],
            hints: [T`The inductor voltage is $R(I - i_L)$, so $\dfrac{L}{R}\dfrac{di_L}{dt} + i_L = I(t)$.`, T`For the ramp, try $i_L = I_0\alpha(t - \tau) + Ae^{-t/\tau}$ and fit $i_L(0) = 0$.`],
            steps: [T`(a) $\tau = L/R = 0.01/100 = 0.1$ ms.`,
                T`(b) $i_L = I_0(1 - e^{-t/\tau})$: at $t = 2\tau$, $10(1 - e^{-2}) = ${g(10 * (1 - Math.exp(-2)))}$ mA.`,
                T`(c) $i_L = I_0\alpha\left[t - \tau(1 - e^{-t/\tau})\right]$ with $I_0\alpha = 10$ mA/ms: $10\,[0.2 - 0.1(1 - e^{-2})] = ${g(10 * (0.2 - 0.1 * (1 - Math.exp(-2))))}$ mA.`,
                T`(d) Once the exponential dies away, $i_L = I_0\alpha(t - \tau)$: it is the ramp delayed by $\tau$, trailing it by $I_0\alpha\tau = 1$ mA.`],
            changes: 'The exam asks for iL(t) as expressions; here R, L, I₀ and α are given and values are asked.',
            prereq: 'First-order circuits: the time constant L/R; step and ramp responses.',
            idea: 'A first-order circuit follows a ramp with a delay of one time constant.',
            verify: () => { const st = ode((t, [i]) => [(10 - i) / 0.1], [0], 0, 2, 4000), rp = ode((t, [i]) => [(10 * t - i) / 0.1], [0], 0, 2, 4000);
                return [cross(st, y => y[0], 10 * (1 - 1 / E)), at(st, y => y[0], 0.2), at(rp, y => y[0], 0.2), 10 * 2 - at(rp, y => y[0], 2)]; }}),
        Q('2', {title: 'Delays through a two-MOSFET buffer', topic: 'digital', level: 3, minutes: '15–25 min', figs: ['s07q2-2'],
            text: T`A source of Thévenin voltage $v_{TH}$ and resistance $R_{TH}$ drives the buffer of figure (a); M1 and M2 follow the model of figure (b): a gate capacitance $C_{GS}$, and a switch in series with $R_{ON}$ that is closed for $v_{GS} > V_T$. Take $V_S = 5$ V, $V_T = 1$ V, $R_{TH} = 1\ \text{k}\Omega$, $R_L = 10\ \text{k}\Omega$, $R_{ON} = 1\ \text{k}\Omega$ and $C_{GS} = 1$ pF. At $t = 0$, $v_{TH}$ steps from 0 to $V_S$ after a long time at 0. (a) After what delay $t_1$ does M1 switch on? For $t > t_1$, $v_B(t) = V_1 + V_2e^{-(t - t_1)/\tau_1}$: find (b) $V_1$, (c) $V_2$ and (d) $\tau_1$. (e) Find the delay $t_{0\to1}$ until the output $v_C$ goes high. Later, after a long time high, $v_{TH}$ steps back to 0 at a new $t = 0$, and M1 switches off at $t_2$; then $v_B(t) = V_3 + V_4e^{-(t - t_2)/\tau_2}$. Find (f) $V_3$, (g) $V_4$, (h) $\tau_2$ and (i) the delay $t_{1\to0}$ until $v_C$ goes low.`,
            parts: [bnum(T`(a) $t_1$`, T1, 'ns'), bnum(T`(b) $V_1$`, V1, 'V'), bnum(T`(c) $V_2$`, VS2 - V1, 'V'), bnum(T`(d) $\tau_1$`, TAU1, 'ns'), bnum(T`(e) $t_{0\to1}$`, T01, 'ns'),
                bnum(T`(f) $V_3$`, VS2, 'V'), bnum(T`(g) $V_4$`, V1 - VS2, 'V'), bnum(T`(h) $\tau_2$`, TAU2, 'ns'), bnum(T`(i) $t_{1\to0}$`, T10, 'ns')],
            hints: [T`M1’s gate charges through $R_{TH}$: $v_A = V_S(1 - e^{-t/R_{TH}C_{GS}})$. It switches when $v_A$ reaches $V_T$.`, T`Once M1 is on, node B sees $R_L$ to $V_S$, $R_{ON}$ to ground and M2’s $C_{GS}$: a Thévenin $V_S\,R_{ON}/(R_L + R_{ON})$ behind $R_L \parallel R_{ON}$.`, 'The output vC switches when vB crosses VT and M2 changes state; with no load capacitance on vC that is immediate.'],
            steps: [T`(a) $t_1 = R_{TH}C_{GS}\ln\dfrac{V_S}{V_S - V_T} = 1\cdot\ln1.25 = ${g(T1)}$ ns.`,
                T`(b–d) $V_1 = V_S\dfrac{R_{ON}}{R_L + R_{ON}} = ${g(V1)}$ V; $v_B(t_1) = V_S$, so $V_2 = V_S - V_1 = ${g(VS2 - V1)}$ V; $\tau_1 = (R_L \parallel R_{ON})C_{GS} = ${g(TAU1)}$ ns.`,
                T`(e) $v_B$ falls to $V_T$ after $\tau_1\ln\dfrac{V_2}{V_T - V_1} = ${g(TAU1)}\ln${g((VS2 - V1) / (VT2 - V1))} = ${g(T01 - T1)}$ ns, so $t_{0\to1} = ${g(T1)} + ${g(T01 - T1)} = ${g(T01)}$ ns.`,
                T`(f–h) The gate discharges, $v_A = V_Se^{-t/R_{TH}C_{GS}}$, reaching $V_T$ at $t_2 = \ln5 = ${g(T2)}$ ns. With M1 off, $C_{GS}$ of M2 charges through $R_L$ from $V_1$ toward $V_S$: $V_3 = ${g(VS2)}$ V, $V_4 = V_1 - V_S = ${g(V1 - VS2)}$ V, $\tau_2 = R_LC_{GS} = ${g(TAU2)}$ ns.`,
                T`(i) $v_B$ reaches $V_T$ after $\tau_2\ln\dfrac{V_S - V_1}{V_S - V_T} = ${g(T10 - T2)}$ ns: $t_{1\to0} = ${g(T2)} + ${g(T10 - T2)} = ${g(T10)}$ ns. The slow pull-up through $R_L$ makes the falling output slower.`],
            changes: 'The exam asks for expressions; values are chosen here. Part (i), the second delay, is added.',
            prereq: 'First-order RC transients; the MOSFET switch model with gate capacitance.',
            idea: 'Gate delays come from RC charging: a strong pull-down discharges a gate quickly, a weak pull-up charges it slowly.',
            verify: () => { const rise = ode((t, [a, b]) => [(VS2 - a) / (RTH2 * CG2), ((VS2 - b) / RL2 - (a > VT2 ? b / RON2 : 0)) / CG2], [0, VS2], 0, 20, 100000);
                const t1 = cross(rise, y => y[0], VT2), v1 = rise[rise.length - 1][1][1], v2 = at(rise, y => y[1], t1) - v1, tau1 = cross(rise, y => y[1], v1 + v2 / E) - t1, t01 = cross(rise, y => y[1], VT2);
                const fall = ode((t, [a, b]) => [-a / (RTH2 * CG2), ((VS2 - b) / RL2 - (a > VT2 ? b / RON2 : 0)) / CG2], [VS2, v1], 0, 160, 160000);
                const t2 = cross(fall, y => y[0], VT2), v3 = fall[fall.length - 1][1][1], v4 = at(fall, y => y[1], t2) - v3, tau2 = cross(fall, y => y[1], v3 + v4 / E) - t2, t10 = cross(fall, y => y[1], VT2);
                return [t1, v1, v2, tau1, t01, v3, v4, tau2, t10]; }}),
        Q('3', {title: 'A MOSFET amplifier with gate feedback', level: 3, minutes: '15–25 min', figs: ['s07q2-3'],
            text: T`In the amplifier of the figure the MOSFET has $K = 2\ \text{mA/V}^2$ and $V_T = 1$ V, with $i_D = \tfrac{K}{2}(v_{GS} - V_T)^2$ in saturation, and $R_1 = R_2 = R = 10\ \text{k}\Omega$. (a) Find $v_{GS}$ when $v_{IN} = 2$ V and $v_{OUT} = 6$ V. In the lab, $v_{IN} = v_{OUT} = v_{GS} = 5$ V. (b) Is the MOSFET in saturation? Find (c) $R_L$ and (d) $g_m$ at this operating point, and (e) the small-signal gain $v_{out}/v_{in}$.`,
            parts: [bnum(T`(a) $v_{GS}$`, 4, 'V'), bchoice('(b) Saturated?', OPT3, OPT3[0]), bnum(T`(c) $R_L$`, RL3 * 1e3, 'Ω'), bnum(T`(d) $g_m$`, GM3, 'mA/V'), bnum(T`(e) $v_{out}/v_{in}$`, G3)],
            hints: [T`No current enters the gate, so $R_1$ and $R_2$ divide between $v_{IN}$ and $v_{OUT}$: $v_{GS} = \dfrac{v_{IN}R_2 + v_{OUT}R_1}{R_1 + R_2}$.`, T`With $v_{IN} = v_{OUT}$ no current flows in $R_1$ and $R_2$, so all of $R_L$’s current goes into the drain.`, T`For the gain, write KCL at the output node with the MOSFET as $g_mv_{gs}$, $v_{gs} = (v_{in} + v_{out})/2$, and the 10 V supply as small-signal ground.`],
            steps: [T`(a) $v_{GS} = (2 + 6)/2 = 4$ V.`,
                T`(b) $v_{DS} = 5$ V and $v_{GS} - V_T = 4$ V: $v_{DS} \ge v_{GS} - V_T$, so it is saturated.`,
                T`(c) $i_D = \tfrac22(5 - 1)^2 = 16$ mA, so $R_L = (10 - 5)/16\ \text{mA} = ${g(RL3 * 1e3)}\ \Omega$.`,
                T`(d) $g_m = K(V_{GS} - V_T) = 2\cdot4 = 8$ mA/V.`,
                T`(e) KCL at the output: $\dfrac{v_{out}}{R_L} + g_m\dfrac{v_{in} + v_{out}}{2} + \dfrac{v_{out} - v_{in}}{2R} = 0$, so $\dfrac{v_{out}}{v_{in}} = \dfrac{1 - g_mR}{1 + g_mR + 2R/R_L} = \dfrac{1 - 80}{1 + 80 + 64} = ${g(G3)}$.`],
            changes: 'The exam asks for vGS and the gain as expressions; values are asked here, with vGS for one pair of voltages.',
            prereq: SAT,
            idea: 'Feedback from drain to gate shrinks the gain: the output pulls the gate against the input.',
            verify: () => { const vg = bis(v => (2 - v) / R3 + (6 - v) / R3, 0, 10), rl = bis(r => out3(5, r) - 5, 0.01, 10), vo = out3(5, rl);
                return [vg, vo >= 5 - VT3 ? OPT3[0] : OPT3[1], rl * 1e3, dnum(iD3, 5), dnum(v => out3(v, rl), 5, 1e-4)]; }}),
    ]);

    /* ---------------- Final, Spring 2007 ---------------- */
    const amm4 = (K, VT, closed) => { const iD = v => v > VT ? K / 2 * (v - VT) ** 2 : 0; const vd = bis(v => (10 - v) / 1 + (closed ? (10 - v) / (3 / 13) : 0) - iD(v), 0, 10); return 10 - vd; }; // mA, kΩ
    const PK6 = Math.sqrt((1e-3 * 0.01 ** 2 + 1e-6 * 5 ** 2) / 1e-6);
    const R12 = 1e6, C12a = 10e-9, C12b = 1e-9, W12 = 1e4, A12 = 0.1;
    const H12 = r => cd(cx(0, W12 * C12a * -r), cx(1, W12 * r * C12b)); // −jωC1R/(1 + jωRC2)
    const OPT10 = ['yes', 'no: its input thresholds are not met', 'no: its output levels are not met', 'no: neither its input thresholds nor its output levels are met', 'no: the first inverter cannot drive the second'];
    const OPT12 = ['with no DC path from the output to the − input, offsets and bias currents charge C2 and drive the output to a rail', 'the gain becomes infinite at every frequency', 'C1 and C2 then form a divider that cancels the signal', 'the op-amp’s − input then draws current from C1'];
    const M19 = 1000, K19 = 4e4, B19 = 4000;
    const H19 = cd(cx(0, 10 * M19), cx(B19, 10 * M19 - K19 / 10));
    chapter('mit6002', {slug: 'fs07', title: 'Final, Spring 2007', word: 'problem', url: url('final_s07'), topic: 'circuits', level: 2, from: FROM, minutes: '10–15 min'}, [
        Q('4', {title: 'A diode-connected MOSFET’s parameters', topic: 'electronics', figs: ['s07f-4'],
            text: T`In the circuit of the figure the MOSFET, with its gate tied to its drain, obeys $i_{DS} = \tfrac{K}{2}(v_{GS} - V_T)^2$. The ammeter reads 4 mA with the switch open and 3 mA with it closed. Find (a) $V_T$, (b) $K$, and (c) the drain voltage with the switch closed.`,
            parts: [bnum(T`(a) $V_T$`, 5, 'V'), bnum(T`(b) $K$`, 8, 'mA/V²'), bnum('(c) Drain voltage, switch closed', 7, 'V')],
            hints: ['The ammeter current flows through the 1 kΩ, so each reading gives the drain voltage.', T`With the switch closed, the $\tfrac{3}{13}$ kΩ path adds its own current into the drain.`, 'Divide the two square-law equations to eliminate K.'],
            steps: [T`Open: $v_D = 10 - 4 = 6$ V and $i_D = 4$ mA. Closed: $v_D = 10 - 3 = 7$ V, and the second path adds $3\ \text{V}/\tfrac{3}{13}\ \text{k}\Omega = 13$ mA, so $i_D = 16$ mA.`,
                T`(a) $\dfrac{16}{4} = \left(\dfrac{7 - V_T}{6 - V_T}\right)^2$, so $7 - V_T = 2(6 - V_T)$ and $V_T = 5$ V.`,
                T`(b) $4\ \text{mA} = \tfrac{K}{2}(6 - 5)^2$, so $K = 8\ \text{mA/V}^2$. (c) 7 V, from the closed-switch reading.`],
            prereq: SAT,
            idea: 'Two measurements at two operating points pin down both parameters of the square law.',
            verify: () => { const kFor = vt => bis(k => amm4(k, vt, false) - 4, 0.1, 1000); const vt = bis(v => amm4(kFor(v), v, true) - 3, 0, 5.9), k = kFor(vt); return [vt, k, 10 - amm4(k, vt, true)]; }}),
        Q('6', {title: 'Two impulses into an LC circuit', figs: ['s07f-6'],
            text: T`In the circuit of the figure, a voltage impulse $\Lambda\delta(t)$ and a current impulse $Q\delta(t)$ act at $t = 0$ on $L = 1$ mH and $C = 1\ \mu\text{F}$, which start at rest: $v_C(0^-) = 0$, $i_L(0^-) = 0$. Take $\Lambda = 10\ \mu\text{V}\cdot\text{s}$ and $Q = 5\ \mu\text{C}$. Find (a) $v_C(0^+)$, (b) $i_L(0^+)$, (c) the frequency of oscillation and (d) the peak capacitor voltage afterwards.`,
            parts: [bnum(T`(a) $v_C(0^+)$`, 5, 'V'), bnum(T`(b) $i_L(0^+)$`, 10, 'mA'), bnum(T`(c) $\omega_{osc}$`, 1 / Math.sqrt(1e-9), 'rad/s'), bnum('(d) Peak vC', PK6, 'V')],
            hints: ['A voltage impulse across an inductor gives it a step of current Λ/L; a current impulse into a capacitor gives it a step of voltage Q/C.', 'Afterwards both sources are zero: the voltage source a short, the current source an open, leaving L and C in a loop.', 'The energy ½Li² + ½Cv² stays constant; at the voltage peak it is all in the capacitor.'],
            steps: [T`(a) $v_C(0^+) = Q/C = 5\ \mu\text{C}/1\ \mu\text{F} = 5$ V. (b) $i_L(0^+) = \Lambda/L = 10\ \mu\text{V}\cdot\text{s}/1\ \text{mH} = 10$ mA.`,
                T`(c) $\omega_{osc} = 1/\sqrt{LC} = 1/\sqrt{10^{-9}} = ${g(1 / Math.sqrt(1e-9))}$ rad/s (${g(1 / Math.sqrt(1e-9) / 2 / PI)} Hz).`,
                T`(d) $W = \tfrac12(10^{-3})(0.01)^2 + \tfrac12(10^{-6})(5)^2 = ${g(0.5e-7 + 12.5e-6)}$ J, so $\hat v_C = \sqrt{2W/C} = ${g(PK6, 5)}$ V.`],
            changes: 'The exam asks for expressions in Λ, Q, L and C; values are chosen here, and part (d) is added.',
            prereq: 'Impulse response of L and C; the LC oscillator.',
            idea: 'Impulses set the initial state; the circuit then rings at 1/√(LC) with constant energy.',
            verify: () => { const ep = 1e-9, s = ode((t, [i, v]) => [((t < ep ? 10e-6 / ep : 0) - v) / 1e-3, (i + (t < ep ? 5e-6 / ep : 0)) / 1e-6], [0, 0], 0, ep, 100), y0 = s[s.length - 1][1];
                const r = ode((t, [i, v]) => [-v / 1e-3, i / 1e-6], y0, 0, 4e-4, 40000), z1 = cross(r, y => y[0], 0), z2 = cross(r, y => y[0], 0, z1 + 1e-6), z3 = cross(r, y => y[0], 0, z2 + 1e-6);
                return [y0[1], y0[0] * 1e3, 2 * PI / (z3 - z1), Math.max(...r.map(p => p[1][1]))]; }}),
        Q('7', {title: 'Which resistors set the time constant?', figs: ['s07f-7'],
            text: T`Find the time constant of the circuit in the figure, with $R_1 = 1\ \text{k}\Omega$, $R_2 = 2\ \text{k}\Omega$, $R_3 = 4\ \text{k}\Omega$, $R_4 = 3\ \text{k}\Omega$, $R_5 = 4\ \text{k}\Omega$ and $C = 1\ \mu\text{F}$. Which resistors do not affect it?`,
            parts: [bnum('τ', 1.2, 'ms'), bset('Resistors that do not affect τ', ['R1', 'R3', 'R5'])],
            hints: ['Set the sources to zero: the voltage source becomes a short, the current source an open.', 'What resistance does the capacitor then see?'],
            steps: [T`With $v_O$ shorted, $R_1$ is shorted out; $R_2$ and $R_4$ both run from the capacitor’s node to ground.`,
                T`With $i_O$ open, $R_3$ and $R_5$ lead only to a dead end and carry no current.`,
                T`So $\tau = (R_2 \parallel R_4)C = 1.2\ \text{k}\Omega\cdot1\ \mu\text{F} = 1.2$ ms; $R_1$, $R_3$ and $R_5$ do not matter.`],
            prereq: 'The time constant of a first-order circuit is RTH·C, with RTH seen by the capacitor with the sources zeroed.',
            idea: 'Zeroing the sources shows which resistors the capacitor can discharge through.',
            verify: () => { const G24 = 1 / 2 + 1 / 3, s = ode((t, [v]) => [((1 - v) * G24 + 1) / 1], [0], 0, 12, 24000), fin = 1 + 1 / G24; return [cross(s, y => y[0], fin * (1 - 1 / E)), null]; }}),
        Q('9', {title: 'A dependent source and the time constant', level: 3, figs: ['s07f-9'],
            text: T`In the circuit of the figure, $R_2 = 2\ \text{k}\Omega$, $R_3 = 1\ \text{k}\Omega$, $R_4 = 1\ \text{k}\Omega$, $L = 10$ mH and the dependent source gives $\beta i_2$ with $\beta = 0.5$. Find (a) the resistance the inductor sees and (b) the time constant. (c) What happens to the natural response if $\beta = 1.5$?`,
            parts: [bnum('(a) Resistance seen by L', 7, 'kΩ'), bnum('(b) τ', 10e-3 / 7e3 * 1e6, 'µs'), bchoice('(c) With β = 1.5', ['it decays faster', 'it decays more slowly', 'it grows exponentially', 'it oscillates'], 'it grows exponentially')],
            hints: ['Zero iO: R1 is then left dangling.', T`Drive the left end of $L$ with a test voltage $v$: $i_2 = v/(R_2 + R_3)$, and the source returns $\beta i_2$ of it.`],
            steps: [T`Looking left from the inductor, a test voltage $v$ drives $i_2 = v/(R_2 + R_3)$ through $R_3$ and $R_2$, but $\beta i_2$ comes back from the dependent source: the net current is $(1 - \beta)i_2$, so $R_b = \dfrac{R_2 + R_3}{1 - \beta} = \dfrac{3}{0.5} = 6\ \text{k}\Omega$.`,
                T`(a) In series with $R_4$: $R = 7\ \text{k}\Omega$. (b) $\tau = L/R = 10\ \text{mH}/7\ \text{k}\Omega = ${g(10e-3 / 7e3 * 1e6)}\ \mu\text{s}$.`,
                T`(c) With $\beta = 1.5$, $R_b = 3/(-0.5) = -6\ \text{k}\Omega$ and $R = -5\ \text{k}\Omega$: a negative time constant, so the response grows: the dependent source feeds energy in.`],
            changes: 'The exam asks for τ in terms of the elements; values are chosen here, and part (c) is added.',
            prereq: 'Thévenin resistance with dependent sources: use a test source.',
            idea: 'A dependent source can make the resistance a circuit sees smaller, or even negative.',
            verify: () => { const rSeen = be => { const [n1, n2] = NUM.solve([[1 / 2 + 1, -1], [-1 - be / 2, 1]], [0, 1]); return n2 + 1; }, r = rSeen(0.5), r2 = rSeen(1.5);
                return [r, 10e-3 / (r * 1e3) * 1e6, r2 < 0 ? 'it grows exponentially' : 'it decays faster']; }}),
        Q('10', {title: 'Buffers from pairs of inverters', topic: 'digital',
            text: T`Inverter SX satisfies $V_{OH} = 4$ V, $V_{OL} = 0.5$ V, $V_{IH} = 2$ V, $V_{IL} = 1$ V; inverter EX satisfies $V_{OH} = 5$ V, $V_{OL} = 0.7$ V, $V_{IH} = 1.2$ V, $V_{IL} = 1$ V. A customer needs buffers for a system with $V_{OH} = 4.55$ V, $V_{OL} = 0.8$ V, $V_{IH} = 1.5$ V, $V_{IL} = 1$ V. For each pair of inverters in series, first then second, can it serve as a buffer, and if not, why not? (a) SX–SX, (b) SX–EX, (c) EX–SX, (d) EX–EX.`,
            parts: [bchoice('(a) SX–SX', OPT10, OPT10[3]), bchoice('(b) SX–EX', OPT10, OPT10[1]), bchoice('(c) EX–SX', OPT10, OPT10[2]), bchoice('(d) EX–EX', OPT10, OPT10[0])],
            hints: ['The pair’s input thresholds are the first inverter’s; its output levels are the second’s.', 'A valid input of the system must be valid for the first inverter: its VIH must be at most 1.5 V and its VIL at least 1 V.', 'Inside the pair, the first inverter’s outputs must be valid inputs for the second.'],
            steps: [T`Inputs: SX needs $V_{IH} = 2$ V, above the system’s 1.5 V, so SX fails as a first stage; EX ($V_{IH} = 1.2$, $V_{IL} = 1$) passes.`,
                T`Outputs: SX’s $V_{OH} = 4$ V is below 4.55 V, so SX fails as a second stage; EX (5 V and 0.7 V) passes.`,
                T`Inside, both inverters’ outputs (4/0.5 and 5/0.7 V) are valid inputs for either. So SX–SX fails both ways, SX–EX fails at the input, EX–SX at the output, and EX–EX works.`],
            changes: 'The exam asks for yes or no with a sentence; the reasons are given as choices here.',
            prereq: SD,
            idea: 'A chain of gates takes its input thresholds from its first stage and its output levels from its last.',
            verify: () => { const S = {OH: 4, OL: 0.5, IH: 2, IL: 1}, X = {OH: 5, OL: 0.7, IH: 1.2, IL: 1}, Sys = {OH: 4.55, OL: 0.8, IH: 1.5, IL: 1};
                const judge = (a, b) => { const inOk = a.IH <= Sys.IH && a.IL >= Sys.IL, outOk = b.OH >= Sys.OH && b.OL <= Sys.OL, mid = a.OH >= b.IH && a.OL <= b.IL; return !mid ? OPT10[4] : inOk && outOk ? OPT10[0] : !inOk && !outOk ? OPT10[3] : !inOk ? OPT10[1] : OPT10[2]; };
                return [judge(S, S), judge(S, X), judge(X, S), judge(X, X)]; }}),
        Q('12', {title: 'An op-amp integrator-differentiator', topic: 'electronics', level: 3, figs: ['s07f-12'],
            text: T`The op-amp circuit of the figure, with an ideal op-amp, has $R = 1\ \text{M}\Omega$, $C_1 = 10$ nF and $C_2 = 1$ nF, and the input is $v_i = A\sin\omega t$ with $A = 0.1$ V and $\omega = 10^4$ rad/s. In steady state $v_o = V_o\sin(\omega t + \theta)$. Find (a) $V_o$ and (b) $\theta$, between −180° and 180°. (c) By what percentage does $V_o$ grow if $R$ is doubled? (d) Seeing how little $R$ matters, an engineer removes it, and the circuit stops working. Why?`,
            parts: [bnum(T`(a) $V_o$`, A12 * cabs(H12(R12)), 'V'), ang('(b) θ', cphase(H12(R12))), bnum('(c) Growth of Vo when R doubles', (cabs(H12(2 * R12)) / cabs(H12(R12)) - 1) * 100, '%'), bchoice('(d) Without R', OPT12, OPT12[0])],
            hints: [T`It is an inverting amplifier: $\dfrac{V_o}{V_i} = -\dfrac{Z_f}{Z_1}$ with $Z_1 = \dfrac{1}{j\omega C_1}$ and $Z_f = R \parallel \dfrac{1}{j\omega C_2}$.`, T`At this frequency $\omega RC_2 = 10$: $R$ is ten times the impedance of $C_2$.`],
            steps: [T`$H = -\dfrac{j\omega C_1R}{1 + j\omega RC_2} = -\dfrac{j\,100}{1 + j10}$.`,
                T`(a) $|H| = \dfrac{100}{\sqrt{101}} = ${g(cabs(H12(R12)))}$, so $V_o = 0.1|H| = ${g(A12 * cabs(H12(R12)))}$ V, close to the $C_1/C_2 = 10$ the capacitors alone would give.`,
                T`(b) The angle of $-j$ is −90°, and the denominator subtracts $\arctan10 = ${g(Math.atan(10) * 180 / PI)}^\circ$: $\theta = ${g(cphase(H12(R12)))}^\circ$.`,
                T`(c) With $R = 2$ MΩ, $|H| = 200/\sqrt{401} = ${g(cabs(H12(2 * R12)), 5)}$: only ${g((cabs(H12(2 * R12)) / cabs(H12(R12)) - 1) * 100, 3)}% more.`,
                T`(d) $R$ is the only DC path from the output to the − input. Without it, no DC feedback holds the − input at ground; the op-amp’s offset and bias current charge $C_2$, and the output drifts to a supply rail.`],
            changes: 'The exam uses R, C₁, C₂ and ω as symbols; values are chosen here with ωRC₂ = 10, so that R really is large next to C₂’s impedance as part (d) says. Part (c) is added.',
            prereq: 'Inverting op-amp configurations with impedances; phasors.',
            idea: 'A large resistor across a feedback capacitor barely changes the AC gain but sets the DC operating point.',
            verify: () => { const s = ode((t, [v]) => [(-C12a * A12 * W12 * Math.cos(W12 * t) - v / R12) / C12b], [0], 0, 0.02, 40000), T0 = 2 * PI / W12, k0 = Math.ceil(0.012 / T0);
                const [a1, ph] = fit(s, y => y[0], W12, k0 * T0, (k0 + 10) * T0), zf = r => cabs(cd(cx(1, 0), cx(1 / r, W12 * C12b))); // the feedback impedance R ∥ 1/jωC₂
                return [a1, ph, (zf(2 * R12) / zf(R12) - 1) * 100, OPT12[0]]; }}),
        Q('13', {title: 'A source follower’s bias', topic: 'electronics', figs: ['s07f-13'],
            text: T`In the circuit of the figure the MOSFET has $K = 2\ \text{mA/V}^2$ and $V_T = 1$ V, with $i_{DS} = \tfrac{K}{2}(v_{GS} - V_T)^2$. With $v_i = 0$, find (a) the source voltage, (b) the drain voltage and (c) the DC output $V_O$, taken from drain to source.`,
            parts: [bnum('(a) Source voltage', -2, 'V'), bnum('(b) Drain voltage', 4, 'V'), bnum(T`(c) $V_O$`, 6, 'V')],
            hints: ['The 1 mA current source sets the drain current.', 'Solve the square law for vGS; the gate is at 0 V.'],
            steps: [T`(a) $1\ \text{mA} = \tfrac22(v_{GS} - 1)^2$, so $v_{GS} = 2$ V and, with the gate at 0, the source is at −2 V.`,
                T`(b) The drain is $5 - 1\ \text{k}\Omega\cdot1\ \text{mA} = 4$ V. (c) $V_O = 4 - (-2) = 6$ V; $v_{DS} = 6 \ge v_{GS} - V_T = 1$ V, so the MOSFET is saturated as assumed.`],
            prereq: SAT,
            idea: 'A current source in the source lead fixes the drain current, and the square law then fixes vGS.',
            verify: () => { const vs = bis(v => (0 - v > 1 ? (0 - v - 1) ** 2 : 0) - 1, -5, 0); return [vs, 5 - 1 * 1, 5 - 1 - vs]; }}),
        Q('19', {title: 'A car’s suspension as a circuit', level: 4, minutes: '20–30 min', figs: ['s07f-19'],
            text: T`A car body of mass $M = 1000$ kg rides on springs of total constant $K = 4\times10^4$ N/m and shock absorbers of damping $B = 4000$ N·s/m. With $V(t)$ the axle’s vertical velocity and $u(t)$ the body’s velocity relative to the axle, $M\dfrac{du}{dt} + Bu + K\displaystyle\int_{-\infty}^{t}u\,dt = -M\dfrac{dV}{dt}$. The circuit of the figure models this with $e(t)$ standing for $u(t)$. (a) Find $C$, $L$ and $R$, in SI units, and $v_S$. Assuming the response oscillates, find (b) its frequency and (c) how long the oscillation takes to decay to $1/e$. (d) What is the smallest damping $B$ that avoids oscillation, and (e) the corresponding largest $R$? (f) With $v_S = 0.1\sin(10t)$ V, the steady state is $e(t) = E\sin(10t + \phi)$: find $E$ and (g) $\phi$.`,
            parts: [bnum('(a) C', M19, 'F'), bnum('(a) L', 1 / K19 * 1e6, 'µH'), bnum('(a) R', 1 / B19 * 1e3, 'mΩ'), bchoice(T`(a) $v_S$`, ['V(t)', '−V(t)', 'M·V(t)', 'dV/dt'], '−V(t)'),
                bnum(T`(b) $\omega_{osc}$`, 6, 'rad/s'), bnum(T`(c) $t_{1/e}$`, 0.5, 's'), bnum('(d) Smallest B', 2 * Math.sqrt(K19 * M19) / 1e3, 'kN·s/m'), bnum(T`(e) $R_{max}$`, 1 / (2 * Math.sqrt(K19 * M19)) * 1e6, 'µΩ'),
                bnum('(f) E', 0.1 * cabs(H19), 'V'), ang('(g) φ', cphase(H19))],
            hints: [T`KCL at node $e$: $C\dfrac{d(e - v_S)}{dt} + \dfrac{e}{R} + \dfrac1L\displaystyle\int e\,dt = 0$. Match it term by term.`, T`The circuit is a parallel RLC: $\alpha = \dfrac{1}{2RC}$, $\omega_0 = \dfrac{1}{\sqrt{LC}}$, $\omega_{osc} = \sqrt{\omega_0^2 - \alpha^2}$.`, T`For (f), $\dfrac{E}{V_S} = \dfrac{j\omega C}{j\omega C + 1/R + 1/j\omega L}$.`],
            steps: [T`(a) $C\dfrac{de}{dt} + \dfrac{e}{R} + \dfrac1L\int e\,dt = C\dfrac{dv_S}{dt}$ matches the car’s equation with $C = M = 1000$ F, $R = 1/B = 0.25$ mΩ, $L = 1/K = 25\ \mu\text{H}$ and $v_S = -V(t)$.`,
                T`(b) $\alpha = \dfrac{B}{2M} = 2\ \text{s}^{-1}$ and $\omega_0^2 = K/M = 40$: $\omega_{osc} = \sqrt{40 - 4} = 6$ rad/s. (c) The envelope is $e^{-\alpha t}$: $t_{1/e} = 1/\alpha = 0.5$ s.`,
                T`(d) No oscillation needs $\alpha \ge \omega_0$: $B \ge 2\sqrt{KM} = ${g(2 * Math.sqrt(K19 * M19))}$ N·s/m, (e) so $R \le \dfrac{1}{2\sqrt{KM}} = ${g(1 / (2 * Math.sqrt(K19 * M19)) * 1e6)}\ \mu\Omega$.`,
                T`(f) At $\omega = 10$: $H = \dfrac{j10^4}{4000 + j(10^4 - 4000)} = \dfrac{j10^4}{4000 + j6000}$, $|H| = ${g(cabs(H19))}$, so $E = ${g(0.1 * cabs(H19))}$ V. (g) $\phi = 90^\circ - \arctan1.5 = ${g(cphase(H19))}^\circ$: above resonance the body moves more than the axle drives it, and leads it.`],
            changes: 'The exam asks for expressions; the car’s M, K and B are chosen here, and the source amplitude and frequency in part (f).',
            prereq: 'Parallel RLC circuits: damping, natural frequency and sinusoidal steady state; analogies between mechanical and electrical systems.',
            idea: 'Mass, spring and damper map onto capacitor, inductor and resistor, so a suspension can be tuned like a circuit.',
            verify: () => { const C = M19, R = 1 / B19, L = 1 / K19, f = vs => (t, [vc, i]) => { const e = vs(t) - vc; return [(e / R + i) / C, e / L]; };
                const fr = ode(f(() => 0), [-1, 0], 0, 4, 8000), z1 = cross(fr, y => -y[0], 0), z2 = cross(fr, y => -y[0], 0, z1 + 1e-3), z3 = cross(fr, y => -y[0], 0, z2 + 1e-3);
                const pk = t0 => { let m = 0; for (const [t, y] of fr) if (t > t0 && t < t0 + PI / 6) m = Math.max(m, Math.abs(y[0])); return m; }, a1 = pk(z1), a2 = pk(z3);
                const disc = b => { const r = 1 / b, tr = -1 / (r * C), det = 1 / (L * C); return tr * tr - 4 * det; }, bmin = bis(disc, 1000, 1e5);
                const sn = ode(f(t => 0.1 * Math.sin(10 * t)), [0, 0], 0, 20, 40000), Tp = 2 * PI / 10, k0 = Math.ceil(12 / Tp);
                const [E2, phi] = fit(sn.map(([t, y]) => [t, [0.1 * Math.sin(10 * t) - y[0]]]), y => y[0], 10, k0 * Tp, (k0 + 10) * Tp);
                return [C, L * 1e6, R * 1e3, '−V(t)', 2 * PI / (z3 - z1), (z3 - z1) / Math.log(a1 / a2), bmin / 1e3, 1 / bmin * 1e6, E2, phi]; }}),
    ]);

    /* ---------------- Quiz 1, Fall 2006 ---------------- */
    const V1a = 1.2, I1a = 10, R1a = [2e-3, 3e-3, 5e-3];
    const Gf06 = () => { const G = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], stamp = (a, b, r) => { G[a][a] += 1 / r; if (b >= 0) { G[b][b] += 1 / r; G[a][b] -= 1 / r; G[b][a] -= 1 / r; } }; stamp(0, -1, R1a[0]); stamp(0, 1, R1a[1]); stamp(1, 2, R1a[2]); return G; };
    const nodes06 = (V, on) => NUM.solve(Gf06(), [V / R1a[0] - on[0] * I1a, -on[1] * I1a, -on[2] * I1a]);
    const COMBO = [0, 1, 2, 3, 4, 5, 6, 7].map(k => [(k >> 2) & 1, (k >> 1) & 1, k & 1]);
    const iBf = (v, vx) => v > vx ? 20 * (v - vx) ** 2 : 0; // mA
    const vL06 = (vs, dev) => bis(v => (vs - v) / 0.1 - v / 1 - dev(v), 0, vs); // kΩ, mA
    const VX06 = {A: 1.5, B: 2.5, C: 3.5, D: 4.5, E: 5.5};
    const hi06 = (rpu, n) => 5 * (1000 / n) / (rpu + 1000 / n), lo06 = (rpu, n) => 5 * par(1, 1000 / n) / (rpu + par(1, 1000 / n)); // kΩ
    chapter('mit6002', {slug: 'q1f06', title: 'Quiz 1, Fall 2006', word: 'problem', url: url('quiz1_f06'), topic: 'circuits', level: 3, from: FROM, minutes: '15–25 min'}, [
        Q('1', {title: 'Power distribution inside a processor', figs: ['f06-1'],
            text: T`The circuit of the figure models a processor’s power distribution: $V = 1.2$ V, wiring resistances $R_1 = 2\ \text{m}\Omega$, $R_2 = 3\ \text{m}\Omega$, $R_3 = 5\ \text{m}\Omega$, and loads $I_1$, $I_2$, $I_3$, each either $I = 10$ A or zero depending on whether its part is in use. Writing the node equations as $G\,[e_1\ e_2\ e_3]^T = S$, find (a) the entry $G_{22}$. Over all load combinations, find (b) the largest and (c) the smallest $e_2$, and (d) the most power the source must supply. (e) Every node must stay at or above $e_{Min} = 1.0$ V: what is the smallest $V$ that guarantees it? (f) No node may exceed $e_{Max} = 1.3$ V: what is the largest $V$ allowed?`,
            parts: [bnum(T`(a) $G_{22}$`, 1 / 3e-3 + 1 / 5e-3, 'S'), bnum(T`(b) Largest $e_2$`, 1.2, 'V'), bnum(T`(c) Smallest $e_2$`, 1.2 - 30 * 2e-3 - 20 * 3e-3, 'V'), bnum('(d) Most power', 1.2 * 30, 'W'), bnum(T`(e) Smallest $V$`, 1 + 30 * 2e-3 + 20 * 3e-3 + 10 * 5e-3, 'V'), bnum(T`(f) Largest $V$`, 1.3, 'V')],
            hints: [T`$G_{22}$ is the sum of the conductances touching node 2.`, 'The lowest voltages come with every load on; with all loads off no current flows and every node sits at V.', 'The current through R1 is the total load, through R2 the loads at nodes 2 and 3, through R3 only I3.'],
            steps: [T`(a) $G = \begin{bmatrix} \frac1{R_1} + \frac1{R_2} & -\frac1{R_2} & 0 \\ -\frac1{R_2} & \frac1{R_2} + \frac1{R_3} & -\frac1{R_3} \\ 0 & -\frac1{R_3} & \frac1{R_3}\end{bmatrix}$, $S = \begin{bmatrix} V/R_1 - I_1 \\ -I_2 \\ -I_3\end{bmatrix}$; $G_{22} = 333.3 + 200 = ${g(1 / 3e-3 + 1 / 5e-3)}$ S.`,
                T`(b) All loads off: $e_2 = V = 1.2$ V. (c) All on: $e_2 = V - 3IR_1 - 2IR_2 = 1.2 - 0.06 - 0.06 = 1.08$ V.`,
                T`(d) The source supplies $V(I_1 + I_2 + I_3)$, at most $1.2\cdot30 = 36$ W.`,
                T`(e) The lowest node is $e_3$ with all loads on: $e_3 = V - 3IR_1 - 2IR_2 - IR_3 = V - 0.17$, so $V \ge 1.17$ V. (f) With all off every node equals $V$, so $V \le 1.3$ V.`],
            changes: 'The exam asks for expressions; values are chosen here.',
            prereq: 'Node analysis in matrix form; worst-case analysis.',
            idea: 'Power wiring drops voltage in proportion to the current downstream, so the far end under full load sets the supply’s minimum.',
            verify: () => { const all = COMBO.map(on => nodes06(V1a, on)), e2 = all.map(e => e[1]), pw = COMBO.map((on, k) => V1a * (V1a - all[k][0]) / R1a[0]);
                const vmin = bis(V => Math.min(...COMBO.flatMap(on => nodes06(V, on))) - 1, 0.5, 3), vmax = bis(V => Math.max(...COMBO.flatMap(on => nodes06(V, on))) - 1.3, 0.5, 3);
                return [Gf06()[1][1], Math.max(...e2), Math.min(...e2), Math.max(...pw), vmin, vmax]; }}),
        Q('2', {title: 'A nonlinear device that quiets supply noise', topic: 'electronics', figs: ['f06-2'],
            text: T`In the circuit of the figure, $V_S = 6$ V with a small noise $v_s$ on it, $R_S = 100\ \Omega$ and $R_L = 1\ \text{k}\Omega$. First let the biasing component be a resistor $R_B$. (a) Find $R_B$ for $V_L = 5$ V, and (b) the ratio $v_l/v_s$. Now let it be a nonlinear component with $i_B = 20\ \text{mA}\cdot\left(\dfrac{v_B - V_X}{1\ \text{V}}\right)^2$ for $v_B \ge V_X$ and zero otherwise; five such components, A to E, have $V_X = 1.5$, $2.5$, $3.5$, $4.5$ and $5.5$ V. (c) Which gives $V_L = 5$ V? For it, find (d) the incremental resistance $r_B$ at the operating point and (e) $v_l/v_s$.`,
            parts: [bnum(T`(a) $R_B$`, 1, 'kΩ'), bnum(T`(b) $v_l/v_s$`, 500 / 600), bchoice('(c) Component', ['A', 'B', 'C', 'D', 'E'], 'D'), bnum(T`(d) $r_B$`, 50, 'Ω'), bnum(T`(e) $v_l/v_s$`, par(1000, 50) / (100 + par(1000, 50)))],
            hints: [T`With $V_L = 5$ V, $R_S$ carries $(6 - 5)/100 = 10$ mA and $R_L$ takes 5 mA.`, T`For the small signal, $R_S$ drives $R_L$ in parallel with the device’s incremental resistance $r_B = (di_B/dv_B)^{-1}$.`],
            steps: [T`(a) The device must carry the other 5 mA at 5 V: $R_B = 1\ \text{k}\Omega$. (b) $\dfrac{v_l}{v_s} = \dfrac{R_L \parallel R_B}{R_S + R_L \parallel R_B} = \dfrac{500}{600} = ${g(500 / 600)}$.`,
                T`(c) It must carry 5 mA at 5 V: $20(5 - V_X)^2 = 5$, so $5 - V_X = 0.5$ and $V_X = 4.5$ V: component D.`,
                T`(d) $\dfrac{di_B}{dv_B} = 40\ \text{mA/V}\cdot(v_B - V_X) = 20$ mA/V, so $r_B = 50\ \Omega$.`,
                T`(e) $\dfrac{v_l}{v_s} = \dfrac{1000 \parallel 50}{100 + 1000 \parallel 50} = \dfrac{${g(par(1000, 50))}}{${g(100 + par(1000, 50))}} = ${g(par(1000, 50) / (100 + par(1000, 50)))}$: the steep device passes far less of the noise than the resistor.`],
            prereq: 'Incremental (small-signal) resistance of a nonlinear device; voltage dividers.',
            idea: 'A nonlinear device can hold the same operating point as a resistor while looking like a much smaller resistance to small signals.',
            verify: () => { const rb = bis(r => vL06(6, v => v / r) - 5, 0.1, 10), g1 = dnum(vs => vL06(vs, v => v / rb), 6, 1e-4);
                const pick = Object.keys(VX06).reduce((b, k) => Math.abs(vL06(6, v => iBf(v, VX06[k])) - 5) < Math.abs(vL06(6, v => iBf(v, VX06[b])) - 5) ? k : b, 'A');
                const dev = v => iBf(v, VX06[pick]), vl = vL06(6, dev); return [rb, g1, pick, 1e3 / dnum(dev, vl, 1e-5), dnum(vs => vL06(vs, dev), 6, 1e-4)]; }}),
        Q('3', {title: 'Fan-out with a leaky gate', topic: 'digital', figs: ['f06-3a', 'f06-3b'],
            text: T`The MOSFET model of the first figure adds a gate-source resistance $R_G$ to the switch model. Two inverters are connected in series as in the second figure, with $V_S = 5$ V, $V_T = 1$ V, $R_{ON} = 1\ \text{k}\Omega$, $R_G = 1\ \text{M}\Omega$ and $R_{PU} = 10\ \text{k}\Omega$. For the first inverter, find (a) its high output ($v_{IN} < V_T$) and (b) its low output ($v_{IN} \ge V_T$). Now the first inverter drives $N = 10$ identical inverters. For it to switch them correctly, $v_{OUT} > V_T$ when $v_{IN} < V_T$ and $v_{OUT} < V_T$ when $v_{IN} > V_T$: find (c) the smallest and (d) the largest $R_{PU}$ allowed.`,
            parts: [bnum('(a) High output', hi06(10, 1), 'V'), bnum('(b) Low output', lo06(10, 1), 'V'), bnum(T`(c) Smallest $R_{PU}$`, par(1, 100) * 4 * 1e3, 'Ω'), bnum(T`(d) Largest $R_{PU}$`, 100 * 4, 'kΩ')],
            hints: [T`Each following gate loads the output with $R_G$ to ground; $N$ of them load it with $R_G/N$.`, T`High: $R_{PU}$ and $R_G/N$ divide $V_S$. Low: $R_{PU}$ and $R_{ON} \parallel R_G/N$ divide it.`],
            steps: [T`(a) $v_{OUT} = 5\,\dfrac{1\ \text{M}\Omega}{10\ \text{k}\Omega + 1\ \text{M}\Omega} = ${g(hi06(10, 1))}$ V. (b) With the switch closed, $R_{ON} \parallel R_G = ${g(par(1, 1000) * 1e3)}\ \Omega$: $v_{OUT} = 5\,\dfrac{${g(par(1, 1000) * 1e3)}}{10\,000 + ${g(par(1, 1000) * 1e3)}} = ${g(lo06(10, 1))}$ V.`,
                T`With $N = 10$ the load is $R_G/N = 100\ \text{k}\Omega$. (d) High output above $V_T$: $V_S\dfrac{R_G/N}{R_{PU} + R_G/N} > V_T$ gives $R_{PU} < \dfrac{R_G}{N}\left(\dfrac{V_S}{V_T} - 1\right) = 100\ \text{k}\Omega\cdot4 = 400\ \text{k}\Omega$.`,
                T`(c) Low output below $V_T$: $R_{PU} > (R_{ON} \parallel R_G/N)\left(\dfrac{V_S}{V_T} - 1\right) = ${g(par(1, 100) * 1e3)}\cdot4 = ${g(par(1, 100) * 4 * 1e3)}\ \Omega$.`],
            changes: 'The exam asks for a sketch and for the range in symbols; values are chosen here and N = 10.',
            prereq: SR,
            idea: 'Gate leakage loads an output: too large a pull-up cannot hold the high, too small a one cannot pull the low down.',
            verify: () => { const vout = (rpu, n, on) => bis(v => (5 - v) / rpu - v * n / 1000 - (on ? v / 1 : 0), 0, 5);
                return [vout(10, 1, false), vout(10, 1, true), bis(r => vout(r, 10, true) - 1, 0.1, 100) * 1e3, bis(r => vout(r, 10, false) - 1, 1, 1e4)]; }}),
    ]);

    /* ---------------- Quiz, Fall 2004 ---------------- */
    const port04 = rl => { const vL = bis(v => 2 - v / 1 - v * (1 + 3 / 1) / 2 - v * (1 + 3 / 1) / rl, -100, 100); return vL * (1 + 3 / 1); }; // mA, kΩ
    const iD04 = v => v > 1 ? 0.5 * 2 * (v - 1) ** 2 : 0, vs04 = vi => bis(v => iD04(vi - v) - v / 1, 0, vi), vo04 = vi => 10 - 5 * vs04(vi);
    chapter('mit6002', {slug: 'qf04', title: 'Quiz, Fall 2004', word: 'problem', url: url('quiz2_f04'), topic: 'circuits', level: 2, from: FROM, minutes: '10–20 min'}, [
        Q('1', {title: 'Thévenin model with a dependent source', figs: ['f04-1'],
            text: T`Find the Thévenin equivalent of the circuit in the figure, seen from the terminals on the right, with $I_o = 2$ mA, $R_1 = 1\ \text{k}\Omega$, $R_2 = 2\ \text{k}\Omega$ and $\alpha = 3\ \text{k}\Omega$ (the dependent source gives $\alpha i$ volts). Find (a) $V_{TH}$, (b) $R_{TH}$ and (c) the short-circuit current.`,
            parts: [bnum(T`(a) $V_{TH}$`, 2 * 2 * 4 / 6, 'V'), bnum(T`(b) $R_{TH}$`, par(2, 4), 'kΩ'), bnum('(c) Short-circuit current', 2, 'mA')],
            hints: [T`The right node sits $\alpha i$ above the left node, and $i = v_\text{left}/R_1$, so $v_\text{right} = i(R_1 + \alpha)$.`, T`With the source zeroed, the path through the dependent source and $R_1$ looks like a resistance $R_1 + \alpha$.`],
            steps: [T`(a) KCL: $I_o = i + \dfrac{i(R_1 + \alpha)}{R_2}$, so $i = \dfrac{I_oR_2}{R_1 + R_2 + \alpha} = \dfrac{4}{6}$ mA and $V_{TH} = i(R_1 + \alpha) = \dfrac{I_oR_2(R_1 + \alpha)}{R_1 + R_2 + \alpha} = ${g(16 / 6)}$ V.`,
                T`(b) $R_{TH} = R_2 \parallel (R_1 + \alpha) = 2 \parallel 4 = ${g(par(2, 4))}\ \text{k}\Omega$.`,
                T`(c) Shorted, the right node is at 0, so $i(R_1 + \alpha) = 0$ and $i = 0$: all of $I_o$ flows through the short, 2 mA $= V_{TH}/R_{TH}$.`],
            changes: 'The exam asks for expressions; values are chosen here, and part (c) is added.',
            prereq: 'Thévenin and Norton equivalents with dependent sources.',
            idea: 'A current-controlled voltage source in series with the resistor that controls it acts like extra resistance.',
            verify: () => { const voc = port04(1e12), isc = port04(1e-6) / 1e-6; return [voc, voc / isc, isc]; }}),
        Q('2', {title: 'A MOSFET amplifier with source degeneration', topic: 'electronics', figs: ['f04-2'],
            text: T`In the amplifier of the figure the MOSFET has $k = 2\ \text{mA/V}^2$ and $V_T = 1$ V, with $i_D = \tfrac12k(v_{GS} - V_T)^2$ in saturation. (a) Find the DC input $V_I$ that gives $V_{OUT} = 5$ V. (b) Is the MOSFET saturated there? Find (c) $g_m$ and (d) the small-signal gain $v_{out}/v_i$.`,
            parts: [bnum(T`(a) $V_I$`, 3, 'V'), bchoice('(b) Saturated?', ['yes: vDS = 4 V ≥ vGS − VT = 1 V', 'no: vDS < vGS − VT'], 'yes: vDS = 4 V ≥ vGS − VT = 1 V'), bnum(T`(c) $g_m$`, 2, 'mA/V'), bnum(T`(d) $v_{out}/v_i$`, -2 * 5 / (1 + 2 * 1))],
            hints: [T`$V_{OUT} = 5$ V means $i_D = (10 - 5)/5\ \text{k}\Omega = 1$ mA.`, T`The small-signal gain of a degenerated stage is $-\dfrac{g_mR_D}{1 + g_mR_S}$.`],
            steps: [T`(a) $1\ \text{mA} = \tfrac22(v_{GS} - 1)^2$ gives $v_{GS} = 2$ V; the source sits at $1\ \text{mA}\cdot1\ \text{k}\Omega = 1$ V, so $V_I = 3$ V.`,
                T`(b) $v_{DS} = 5 - 1 = 4$ V $\ge v_{GS} - V_T = 1$ V: saturated.`,
                T`(c) $g_m = k(V_{GS} - V_T) = 2$ mA/V. (d) $\dfrac{v_{out}}{v_i} = -\dfrac{g_mR_D}{1 + g_mR_S} = -\dfrac{10}{3} = ${g(-10 / 3)}$.`],
            prereq: SAT,
            idea: 'A source resistor feeds back part of the output current and trades gain for predictability.',
            verify: () => { const vi = bis(v => vo04(v) - 5, 1, 9), vs = vs04(vi); return [vi, 5 - vs >= vi - vs - 1 ? 'yes: vDS = 4 V ≥ vGS − VT = 1 V' : 'no', dnum(iD04, vi - vs), dnum(vo04, vi, 1e-4)]; }}),
        Q('3', {title: 'Switched RC circuits', figs: ['f04-3a', 'f04-3b'],
            text: T`In the first figure, $I = 2$ mA, $R = 1\ \text{k}\Omega$ and $C = 1\ \mu\text{F}$; the switch is open for $t < 0$, closed for $0 \le t < t_1 = 3RC$, and open again after. Find $v_C$ at (a) 0.5 ms, (b) 3 ms (just before the switch opens) and (c) 4 ms. In the second figure, $\alpha = 4$ (the dependent source gives $\alpha i_1$), $R_1 = 1\ \text{k}\Omega$, $R_2 = 10\ \text{k}\Omega$, $C = 1\ \mu\text{F}$ and $v_C(0^-) = 5$ V; the switch closes at $t = 0$. Find (d) the time constant, (e) $v_1$ at $t = 0.2$ ms and (f) $v_1$ for $t < 0$.`,
            parts: [bnum(T`(a) $v_C(0.5\ \text{ms})$`, 1 - Math.exp(-1), 'V'), bnum(T`(b) $v_C(3\ \text{ms})$`, 1 - Math.exp(-6), 'V'), bnum(T`(c) $v_C(4\ \text{ms})$`, (1 - Math.exp(-6)) * Math.exp(-1), 'V'), bnum('(d) τ', 0.2, 'ms'), bnum(T`(e) $v_1(0.2\ \text{ms})$`, 5 * Math.exp(-1), 'V'), bint(T`(f) $v_1$ for $t < 0$`, 0, 'V')],
            hints: [T`With the switch closed, the source side is a Thévenin $IR$ behind $R$, which divides with the second $R$: the capacitor sees $IR/2$ behind $R/2$.`, 'With the switch open again, the capacitor discharges through its own R alone.', T`In the second circuit, $R_2$ must carry $\alpha i_1$, so the capacitor supplies $(1 + \alpha)i_1$: it sees $R_1/(1 + \alpha)$.`],
            steps: [T`(a) Closed: $v_C = \dfrac{IR}{2}(1 - e^{-t/\tau_1})$ with $IR/2 = 1$ V and $\tau_1 = \dfrac{R}{2}C = 0.5$ ms: $v_C(0.5\ \text{ms}) = 1 - e^{-1} = ${g(1 - Math.exp(-1))}$ V.`,
                T`(b) $t_1 = 3$ ms $= 6\tau_1$: $v_C = 1 - e^{-6} = ${g(1 - Math.exp(-6))}$ V. (c) Open again, $\tau_2 = RC = 1$ ms: $v_C(4\ \text{ms}) = ${g(1 - Math.exp(-6))}e^{-1} = ${g((1 - Math.exp(-6)) * Math.exp(-1))}$ V.`,
                T`(d) The capacitor supplies $i_1 + \alpha i_1$ at voltage $v_1 = i_1R_1$, so it sees $\dfrac{R_1}{1 + \alpha} = 200\ \Omega$: $\tau = ${g(0.2)}$ ms. $R_2$ does not matter: it is in series with a current source.`,
                T`(e) $v_1 = 5e^{-t/\tau}$: at 0.2 ms, $5e^{-1} = ${g(5 * Math.exp(-1))}$ V. (f) Before the switch closes, $(1 + \alpha)i_1 = 0$, so $i_1 = 0$ and $v_1 = 0$.`],
            changes: 'The exam asks for expressions and plots; values are chosen here.',
            prereq: 'First-order RC transients; Thévenin resistance with a dependent source.',
            idea: 'Switching changes the resistance a capacitor sees, and so its time constant, from one interval to the next.',
            verify: () => { const a = ode((t, [v]) => [(t < 3 ? (2 - v / 1 - v / 1) : -v / 1) / 1], [0], 0, 5, 50000), b = ode((t, [v]) => [-(1 + 4) * v / 1 / 1], [5], 0, 1, 10000);
                return [at(a, y => y[0], 0.5), at(a, y => y[0], 3), at(a, y => y[0], 4), cross(b, y => y[0], 5 / E), at(b, y => y[0], 0.2), 0]; }}),
        Q('5', {title: 'A relay driver', level: 3, figs: ['f04-5'],
            text: T`In the relay driver of the figure the relay is $R_R = 100\ \Omega$ in series with $L_R = 200\ \mu\text{H}$, protected by $R_F = 100\ \Omega$ across it; the relay is activated while $i_L$ exceeds 25 mA. (a) After a long time open, the switch closes: how long until the relay activates? The switch then closes at $t = 0$ and opens at $t = 10\ \mu\text{s}$. Find (b) $i_{sw}$ just before it opens, (c) $v_{sw}$ just after it opens, (d) the time constant after it opens, and (e) the time at which the relay deactivates.`,
            parts: [bnum('(a) Activation delay', 2 * Math.log(2), 'µs'), bnum(T`(b) $i_{sw}(10^-\ \mu\text{s})$`, 50 + 50 * (1 - Math.exp(-5)), 'mA'), bnum(T`(c) $v_{sw}(10^+\ \mu\text{s})$`, 5 + 0.05 * (1 - Math.exp(-5)) * 100, 'V'), bnum('(d) τ after opening', 1, 'µs'), bnum('(e) Deactivation time', 10 + Math.log(50 * (1 - Math.exp(-5)) / 25), 'µs')],
            hints: [T`Switch closed: the relay sits directly across 5 V, so $i_L$ rises toward 50 mA with $\tau = L_R/R_R$.`, T`Switch open: $i_L$ keeps flowing, around the loop through $R_F$; $\tau = L_R/(R_R + R_F)$.`, 'The switch carries both RF’s current and the relay’s.'],
            steps: [T`(a) $i_L = 50(1 - e^{-t/2\,\mu\text{s}})$ mA reaches 25 mA at $t = 2\ln2 = ${g(2 * Math.log(2))}\ \mu\text{s}$.`,
                T`(b) At 10 µs, $i_L = 50(1 - e^{-5}) = ${g(50 * (1 - Math.exp(-5)))}$ mA, and $R_F$ carries 50 mA: $i_{sw} = ${g(50 + 50 * (1 - Math.exp(-5)))}$ mA.`,
                T`(c) The relay current now flows up through $R_F$, lifting the switch node $i_LR_F$ above the 5 V rail: $v_{sw} = 5 + ${g(0.05 * (1 - Math.exp(-5)) * 100)} = ${g(5 + 0.05 * (1 - Math.exp(-5)) * 100)}$ V. Without $R_F$ the inductor would force a huge spike across the switch.`,
                T`(d) $\tau = \dfrac{200\ \mu\text{H}}{200\ \Omega} = 1\ \mu\text{s}$. (e) $i_L$ falls to 25 mA after $\ln\dfrac{${g(50 * (1 - Math.exp(-5)))}}{25} = ${g(Math.log(50 * (1 - Math.exp(-5)) / 25))}\ \mu\text{s}$: at $t = ${g(10 + Math.log(50 * (1 - Math.exp(-5)) / 25), 5)}\ \mu\text{s}$.`],
            changes: 'The exam asks for plots of vsw and isw; their key values are asked here, with part (e) added.',
            prereq: 'First-order RL transients; inductor current is continuous.',
            idea: 'A resistor across an inductive load gives its current somewhere to go when the switch opens, limiting the voltage spike.',
            verify: () => { const s = ode((t, [i]) => [(t < 10 ? 5 - 100 * i : -200 * i) / 200e-6 * 1e-6], [0], 0, 15, 150000);
                const iL10 = at(s, y => y[0], 10); return [cross(s, y => y[0], 0.025), (5 / 100 + iL10) * 1e3, 5 + iL10 * 100, cross(s, y => y[0], iL10 / E, 10) - 10, cross(s, y => y[0], 0.025, 10)]; }}),
    ]);

    /* ---------------- Quiz 1, Spring 2004 ---------------- */
    const iNet = (vs, r, v) => { const vn = (vs / (2 * r) + v / r) / (1 / (2 * r) + 1 / r + 1 / (2 * r)); return (v - vn) / r; }; // mA into the + terminal, kΩ
    chapter('mit6002', {slug: 'q1s04', title: 'Quiz 1, Spring 2004', word: 'problem', url: url('quiz1_s04'), topic: 'circuits', level: 2, from: FROM, minutes: '10–15 min'}, [
        Q('1', {title: 'A network from its terminal line', topic: 'measurement', figs: ['s04-1'],
            text: T`The network in the figure is built from a source $V_S$ and three resistors; its measured terminal characteristic is the straight line shown, with $i$ flowing into the + terminal. Find (a) $V_{TH}$ and (b) $R_{TH}$ of its Thévenin equivalent, and (c) $V_S$ and (d) $R$ inside it. A load resistor is then connected across the terminals: find (e) the load resistance that takes the most power and (f) that power.`,
            parts: [bnum(T`(a) $V_{TH}$`, 3, 'V'), bnum(T`(b) $R_{TH}$`, 2, 'kΩ'), bnum(T`(c) $V_S$`, 6, 'V'), bnum(T`(d) $R$`, 1, 'kΩ'), bnum('(e) Best load', 2, 'kΩ'), bnum('(f) Load power', 9 / 8, 'mW')],
            hints: ['The line crosses i = 0 at the open-circuit voltage; at v = 0 it gives minus the short-circuit current.', T`Inside, $V_S$ and the two $2R$ resistors make a divider of $V_S/2$ behind $2R \parallel 2R = R$, and $R$ follows in series.`, 'Maximum power goes to a load equal to RTH.'],
            steps: [T`(a) $V_{TH} = 3$ V. (b) The short-circuit current is 1.5 mA, so $R_{TH} = 3/1.5 = 2\ \text{k}\Omega$.`,
                T`(c) $V_{TH} = V_S/2$, so $V_S = 6$ V. (d) $R_{TH} = R + 2R \parallel 2R = 2R$, so $R = 1\ \text{k}\Omega$.`,
                T`(e) $R_L = R_{TH} = 2\ \text{k}\Omega$; (f) $P = \dfrac{V_{TH}^2}{4R_{TH}} = \dfrac{9}{8000} = 1.125$ mW.`],
            prereq: 'Thévenin equivalents from terminal measurements; maximum power transfer.',
            idea: 'Two points on a linear network’s terminal line fix its Thévenin model, and from it the best load.',
            verify: () => { const line = v => -1.5 + v * 1.5 / 3, vth = bis(line, -10, 10), rth = 1 / dnum(line, 0), vs = bis(s => bis(v => iNet(s, 1, v), -50, 50) - vth, 0.1, 50), r = bis(x => 1 / dnum(v => iNet(vs, x, v), 0) - rth, 0.01, 50);
                const P = rl => -((vth / (rth + rl)) ** 2) * rl, best = golden(P, 0.01, 100); return [vth, rth, vs, r, best, -P(best)]; }}),
        Q('2', {title: 'Node analysis with current sources', level: 1, figs: ['s04-2'],
            text: T`Find the current $i$ in the network of the figure, and the voltage at the centre node.`,
            parts: [bnum(T`$i$`, 2.5, 'A'), bnum('Centre node voltage', 10, 'V')],
            hints: [T`Two unknown node voltages: the centre $e_c$ and the right node $e_r$; $i = e_c/4\ \Omega$.`, 'At the right node, the 4 A source flows in and the 1 Ω and 3 Ω carry the rest.'],
            steps: [T`Centre: $\dfrac{6 - e_c}{4} + 3 = \dfrac{e_c}{4} + (e_c - e_r)$. Right: $(e_c - e_r) + 4 = \dfrac{e_r}{3}$, so $e_r = \tfrac34(e_c + 4)$.`,
                T`Substituting: $4.5 = 1.5e_c - e_r = 0.75e_c - 3$, so $e_c = 10$ V and $e_r = 10.5$ V.`,
                T`$i = 10/4 = 2.5$ A. Note the 1 Ω carries current from the right node into the centre: the right node is higher.`],
            changes: 'The centre node’s voltage is asked as well.',
            prereq: 'The node method.',
            idea: 'With only two unknown nodes, two KCL equations settle the whole network.',
            verify: () => { const [ec] = NUM.solve([[1 / 4 + 1 / 4 + 1, -1], [-1, 1 + 1 / 3]], [6 / 4 + 3, 4]); return [ec / 4, ec]; }}),
    ]);

    /* ---------------- Quiz 2, Spring 2004 ---------------- */
    const N1 = 4, RG1 = 1000, RON1 = 1, CG1 = 1; // kΩ, pF: ns
    const out1 = (rpu, on) => bis(v => (5 - v) / rpu - v * N1 / RG1 - (on ? v / RON1 : 0), 0, 5);
    const VA1 = 5 * (RG1 / N1) / (10 + RG1 / N1), VB1 = 5 * par(RON1, RG1 / N1) / (10 + par(RON1, RG1 / N1)), TAU1b = par(10, RG1 / N1) * N1 * CG1, TH1 = TAU1b * Math.log((VA1 - VB1) / (VA1 - 4.5));
    const NET3 = {A: ['R', 'L', 2], B: ['R', 'L', 1], C: ['L', 'R', 2], D: ['L', 'R', 1], E: ['RL', null, 0]}; // series element, shunt element, the port the shunt sits at
    const v2of = (k, r, early) => { const [s, p, at] = NET3[k], z = e => e === 'R' ? r : e === 'L' ? (early ? 1e15 : 1e-15) : e === 'RL' ? (early ? 1e15 : r) : 0;
        if (!p) return 2; return at === 2 ? 2 * z(p) / (50 + z(s) + z(p)) : 2 * z(p) / (50 + z(p)); };
    chapter('mit6002', {slug: 'q2s04', title: 'Quiz 2, Spring 2004', word: 'problem', url: url('quiz2_s04'), topic: 'digital', level: 3, from: FROM, minutes: '15–25 min'}, [
        Q('1', {title: 'An inverter built from a leaky MOSFET', level: 4, minutes: '20–30 min', figs: ['s04q2-1m', 's04q2-1i', 's04q2-1b'],
            text: T`A leaky MOSFET (L-MOSFET) adds a gate-source resistance $R_{GS}$ and capacitance $C_{GS}$ to the switch model (first figure). The inverter of the second figure drives $N$ identical inverters; its static characteristic is the third figure. Take $V_S = 5$ V, $R_{GS} = 1\ \text{M}\Omega$, $R_{ON} = 1\ \text{k}\Omega$, $C_{GS} = 1$ pF, $N = 4$, $R_{PU} = 10\ \text{k}\Omega$, and the static discipline $V_{OL} = 0.5$ V, $V_{IL} = 1.5$ V, $V_{IH} = 3.5$ V, $V_{OH} = 4.5$ V. Find (a) $V_A$ and (b) $V_B$. (c, d) Within what range must $V_T$ lie for the inputs to obey the discipline? (e, f) Within what range must $R_{PU}$ lie for the outputs to obey it? With $C_{GS} > 0$, the input steps from high to low at $t = 0$: find (g) the time constant of $v_{OUT}$ and (h) the time it takes to reach $V_{OH}$.`,
            parts: [bnum(T`(a) $V_A$`, VA1, 'V'), bnum(T`(b) $V_B$`, VB1, 'V'), bnum(T`(c) Lowest $V_T$`, 1.5, 'V'), bnum(T`(d) Highest $V_T$`, 3.5, 'V'),
                bnum(T`(e) Smallest $R_{PU}$`, par(RON1, RG1 / N1) * (5 / 0.5 - 1) * 1e3, 'Ω'), bnum(T`(f) Largest $R_{PU}$`, RG1 / N1 * (5 / 4.5 - 1), 'kΩ'), bnum('(g) τ', TAU1b, 'ns'), bnum(T`(h) Time to reach $V_{OH}$`, TH1, 'ns')],
            hints: [T`The $N$ gates load the output with $R_{GS}/N$ to ground (and, dynamically, $NC_{GS}$).`, T`$V_C$ is where the switch changes state: $V_T$. A valid low input must leave it open, a valid high input close it.`, T`Dynamically the output node sees $R_{PU} \parallel R_{GS}/N$ and the capacitance $NC_{GS}$, and moves from $V_B$ toward $V_A$.`],
            steps: [T`(a) Switch open: $V_A = V_S\dfrac{R_{GS}/N}{R_{PU} + R_{GS}/N} = 5\cdot\dfrac{250}{260} = ${g(VA1)}$ V. (b) Closed: $R_{ON} \parallel R_{GS}/N = ${g(par(RON1, RG1 / N1) * 1e3)}\ \Omega$, so $V_B = ${g(VB1)}$ V.`,
                T`(c, d) Inputs up to $V_{IL}$ must give a high, and inputs from $V_{IH}$ up a low: $V_{IL} < V_T \le V_{IH}$, so $1.5\ \text{V} < V_T \le 3.5$ V.`,
                T`(e) $V_B \le V_{OL}$ needs $R_{PU} \ge (R_{ON} \parallel R_{GS}/N)\left(\dfrac{V_S}{V_{OL}} - 1\right) = ${g(par(RON1, RG1 / N1) * 9 * 1e3)}\ \Omega$. (f) $V_A \ge V_{OH}$ needs $R_{PU} \le \dfrac{R_{GS}}{N}\left(\dfrac{V_S}{V_{OH}} - 1\right) = ${g(RG1 / N1 / 9)}\ \text{k}\Omega$.`,
                T`(g) $\tau = (R_{PU} \parallel R_{GS}/N)\,NC_{GS} = ${g(par(10, RG1 / N1) * 1e3)}\ \Omega\cdot4\ \text{pF} = ${g(TAU1b)}$ ns, with $v_{OUT} = V_A + (V_B - V_A)e^{-t/\tau}$.`,
                T`(h) $v_{OUT} = 4.5$ V when $e^{-t/\tau} = \dfrac{V_A - 4.5}{V_A - V_B}$: $t = \tau\ln${g((VA1 - VB1) / (VA1 - 4.5))} = ${g(TH1)}$ ns.`],
            changes: 'The exam asks for expressions; values are chosen here, and part (h) is added.',
            prereq: SR + ' ' + SD,
            idea: 'Every gate an output drives adds leakage and capacitance: fan-out narrows the static design window and slows the edges.',
            verify: () => { const ok = vt => [0, 1.5].every(v => v < vt) && [3.5, 5].every(v => v >= vt), grid = Array.from({length: 50001}, (_, k) => k * 1e-4).filter(ok);
                const va = out1(10, false), vb = out1(10, true), s = ode((t, [v]) => [((5 - v) / 10 - v * N1 / RG1) / (N1 * CG1)], [vb], 0, 400, 40000);
                return [va, vb, grid[0], grid[grid.length - 1], bis(r => out1(r, true) - 0.5, 0.1, 100) * 1e3, bis(r => out1(r, false) - 4.5, 0.1, 1000), cross(s, y => y[0], va - (va - vb) / E), cross(s, y => y[0], 4.5)]; }}),
        Q('3', {title: 'Identifying a two-port from its step response', topic: 'circuits', figs: ['s04q2-3'],
            text: T`A signal generator of Thévenin resistance $R_{SG} = 50\ \Omega$ drives port #1 of a two-port network; port #2 is open. When the generator’s voltage steps from 0 to $V_{SG} = 2$ V at $t = 0$, the voltage at port #2 is $v_2(t) = \alpha V_{SG}(1 - e^{-t/\tau})$, with $\alpha = 0.6$ and $\tau = 10\ \mu\text{s}$. (a) Which of the networks in the figure can it be? Find (b) its $R$ and (c) its $L$. The generator now produces a single pulse of height $V_{SG}$ and duration $T = 10\ \mu\text{s}$, after a long time at zero. Find $v_2$ at (d) $t = T$ and (e) $t = 2T$.`,
            parts: [bchoice('(a) Network', ['A', 'B', 'C', 'D', 'E'], 'C'), bnum(T`(b) $R$`, 0.6 * 50 / 0.4, 'Ω'), bnum(T`(c) $L$`, 10e-6 * 125 * 1e3, 'mH'), bnum(T`(d) $v_2(T)$`, 1.2 * (1 - Math.exp(-1)), 'V'), bnum(T`(e) $v_2(2T)$`, 1.2 * (1 - Math.exp(-1)) * Math.exp(-1), 'V')],
            hints: ['At t = 0⁺ an inductor carrying no current is an open circuit; long after, a short.', 'v₂ starts at 0 and settles at a fraction α of VSG: what must be open at first, and what divides the voltage at the end?', T`After the pulse the inductor’s current decays through $R_{SG} + R$ with the same $\tau$.`],
            steps: [T`(a) $v_2(0^+) = 0$ and $v_2(\infty) = \alpha V_{SG}$ need a series inductor (open at first) and a shunt resistor at port #2 (dividing with $R_{SG}$ at the end): network C. A shunt element at port #1, or no shunt at all, puts the port-#1 voltage on port #2 at once.`,
                T`(b) $\alpha = \dfrac{R}{R_{SG} + R}$, so $R = \dfrac{\alpha R_{SG}}{1 - \alpha} = ${g(0.6 * 50 / 0.4)}\ \Omega$. (c) $\tau = \dfrac{L}{R_{SG} + R}$, so $L = 10\ \mu\text{s}\cdot125\ \Omega = ${g(1.25)}$ mH.`,
                T`(d) $v_2(T) = 1.2(1 - e^{-1}) = ${g(1.2 * (1 - Math.exp(-1)))}$ V. (e) Then it decays: $v_2(2T) = ${g(1.2 * (1 - Math.exp(-1)))}e^{-1} = ${g(1.2 * (1 - Math.exp(-1)) * Math.exp(-1))}$ V.`],
            changes: 'The exam asks for R, L and the pulse response as expressions; values are chosen here.',
            prereq: 'First-order RL transients; inductors as opens at t = 0⁺ and shorts in steady state.',
            idea: 'The initial and final values of a step response reveal how a network’s elements are arranged.',
            verify: () => { const pick = Object.keys(NET3).find(k => Math.abs(v2of(k, 75, true)) < 1e-6 && v2of(k, 75, false) > 0 && v2of(k, 75, false) < 2), r = bis(x => v2of(pick, x, false) - 1.2, 1, 1e4);
                const unit = ode((t, [i]) => [(2 - i * (50 + r)) / 1], [0], 0, 0.05, 5000), L = 10e-6 / cross(unit, y => y[0] * r, 1.2 * (1 - 1 / E));
                const s = ode((t, [i]) => [((t < 10e-6 ? 2 : 0) - i * (50 + r)) / L], [0], 0, 30e-6, 30000); return [pick, r, L * 1e3, at(s, y => y[0] * r, 10e-6), at(s, y => y[0] * r, 20e-6)]; }}),
    ]);

    /* ---------------- Quiz 1, Fall 2003 ---------------- */
    const OPT4 = ['yes', 'no: VOL is not met', 'no: VOH is not met', 'no: VIL is not met', 'no: VIH is not met'];
    const vLos = (vs, rl, vin) => bis(v => (vs - v) / rl - (vin >= 2 ? 1 + v / 1 : 0), 0, vs); // mA, kΩ
    chapter('mit6002', {slug: 'q1f03', title: 'Quiz 1, Fall 2003', word: 'problem', url: url('quiz1_f03'), topic: 'digital', level: 2, from: FROM, minutes: '10–15 min'}, [
        Q('3', {title: 'A switch network’s logic and power', figs: ['f03-3'],
            text: T`The gate in the figure has inputs $P_1 \ldots P_n$ and $S_1 \ldots S_m$ and output $X$; its element values satisfy a static discipline. Take $n = 3$ and $m = 2$. (a) What logic function does it compute? Give $X$ as a minimal sum of products. (b) For which inputs does it consume the most power? (c) What is that power, with $V_S = 5$ V, $R_L = 10\ \text{k}\Omega$ and every MOSFET’s $R_{ON} = 1\ \text{k}\Omega$?`,
            parts: [blogic('(a) X', ['P1', 'P2', 'P3', 'S1', 'S2'], "P1'P2'P3' + S1' + S2'"), bchoice('(b) The most power', ['all inputs high', 'one P high, all S high', 'all P high, all S low', 'all inputs low'], 'all inputs high'), bnum('(c) Most power', 25 / (10 + 1 / 3 + 2), 'mW')],
            hints: ['Parallel switches make an OR; series switches an AND. The pull-down then inverts.', 'The power is VS²/(RL + Rpull-down); the pull-down resistance is least with every switch on.'],
            steps: [T`(a) The output is pulled low when some $P$ and every $S$ is on: $X = \overline{(P_1 + P_2 + P_3)S_1S_2} = \bar P_1\bar P_2\bar P_3 + \bar S_1 + \bar S_2$ by De Morgan.`,
                T`(b) The current, and so the power, is largest when the pull-down’s resistance is least: all three $P$ in parallel and both $S$ on, all inputs high.`,
                T`(c) $R_{pd} = \tfrac{R_{ON}}{3} + 2R_{ON} = ${g(1 / 3 + 2)}\ \text{k}\Omega$, so $P = \dfrac{25}{10 + ${g(1 / 3 + 2)}} = ${g(25 / (10 + 1 / 3 + 2))}$ mW.`],
            changes: 'The exam leaves n and m general; n = 3 and m = 2 here, and part (c) is added.',
            prereq: SR,
            idea: 'Switch networks compute logic: parallel is OR, series is AND, and a pull-down inverts.',
            verify: () => { const rpd = ins => { const p = ins.slice(0, 3).filter(Boolean).length, s = ins.slice(3).every(Boolean); return p && s ? 1 / p + 2 : Infinity; }, pw = ins => 25 / (10 + rpd(ins)), vo = ins => 5 * (rpd(ins) === Infinity ? 1 : rpd(ins) / (10 + rpd(ins)));
                const all = Array.from({length: 32}, (_, r) => [4, 3, 2, 1, 0].map(j => (r >> j) & 1)), best = all.reduce((b, x) => pw(x) > pw(b) ? x : b);
                return [tt(5, (...ins) => vo(ins) > 2.5), best.every(Boolean) ? 'all inputs high' : 'other', pw(best)]; }}),
        Q('4', {title: 'An inverter built from a LOSFET', figs: ['f03-4'],
            text: T`A new device, the LOSFET, is an open circuit from D to S when $v_{GS} < 2$ V, and a 1 mA current source in parallel with 1 kΩ when $v_{GS} \ge 2$ V (the figure); no current flows into its gate. An inverter is built from it with a resistor $R_L$ from $V_S$ to the drain and the source grounded. With $V_S = 4$ V and $R_L = 1\ \text{k}\Omega$, find $v_{OUT}$ for (a) $v_{IN} = 0$ and (b) $v_{IN} = 4$ V. Another inverter of the same kind, with other $V_S$ and $R_L$, gives a high output of 5 V and a low output of 1 V. Does it satisfy (c) the static discipline $V_{OH} = 3.5$ V, $V_{OL} = 0.5$ V, $V_{IH} = 2.5$ V, $V_{IL} = 1.9$ V, and (d) the discipline $V_{OH} = 3.0$ V, $V_{OL} = 1.5$ V, $V_{IH} = 1.9$ V, $V_{IL} = 1.7$ V?`,
            parts: [bnum('(a) vOUT for vIN = 0', 4, 'V'), bnum('(b) vOUT for vIN = 4 V', 1.5, 'V'), bchoice('(c) First discipline', OPT4, OPT4[1]), bchoice('(d) Second discipline', OPT4, OPT4[4])],
            hints: ['Off, the LOSFET draws nothing, so the output sits at VS.', 'On, KCL at the drain: the current through RL equals 1 mA plus vOUT/1 kΩ.', 'Check the outputs against VOH and VOL, and the thresholds against the device’s 2 V switching point.'],
            steps: [T`(a) Off: $v_{OUT} = V_S = 4$ V. (b) On: $\dfrac{4 - v}{1} = 1 + \dfrac{v}{1}$ (mA, kΩ), so $v = 1.5$ V.`,
                T`(c) The low output, 1 V, is above $V_{OL} = 0.5$ V: $V_{OL}$ is not met. (The high output, 5 V, meets $V_{OH}$; inputs at or below 1.9 V leave it off and at or above 2.5 V turn it on.)`,
                T`(d) Outputs: 5 V $\ge 3.0$ V and 1 V $\le 1.5$ V. Input lows up to 1.7 V leave it off. But a valid high input of 1.9 V is below the 2 V switching point and leaves the output high: $V_{IH}$ is not met.`],
            prereq: SD,
            idea: 'A device’s switching point must sit between VIL and VIH for an inverter built from it to read inputs correctly.',
            verify: () => { const judge = (hi, lo, d) => lo > d.OL ? OPT4[1] : hi < d.OH ? OPT4[2] : d.IL >= 2 ? OPT4[3] : d.IH < 2 ? OPT4[4] : OPT4[0];
                return [vLos(4, 1, 0), vLos(4, 1, 4), judge(5, 1, {OH: 3.5, OL: 0.5, IH: 2.5, IL: 1.9}), judge(5, 1, {OH: 3.0, OL: 1.5, IH: 1.9, IL: 1.7})]; }}),
    ]);

    /* ---------------- Final, Fall 2000 ---------------- */
    const AO = 1e5, iL1 = rl => NUM.solve([[1, AO * 1], [1, -(rl + 1)]], [AO * 1, 0])[1]; // mA, kΩ: [vO, iL]
    const vD2 = (va) => { const vc = bis(c => (va - c) / 2 - c / 2 - 0.5 * (-1 + Math.sqrt(1 + 2 * c)) ** 2, 0, va); return -1 + Math.sqrt(1 + 2 * vc); }; // R = 1 Ω, K = ½ A/V²
    const RX = 1e4, IX = 1e-12, AX = 40;
    const logSt = vin => bis(vo => vin / RX - IX * Math.exp(-AX * vo), -5, 0), expSt = vin => bis(vo => vo / RX - IX * Math.exp(-AX * vin), 0, 20);
    const sumSt = (v1, v2, v3) => NUM.solve([[2, 0, -1], [0, 2, 0], [1e8, -1e8, 1]], [v1, v2 + v3, 0])[2]; // [v−, v+, vo] with R = 1
    const OPT3D = ['vout = vA·vB / (1 V)', 'vout = (1 V)·vB / vA', 'vout = (1 V)·vA / vB', 'vout = vA + vB'];
    const LD4 = (1e6 + Math.sqrt(1e12 - (2 * PI * 1000) ** 2 * 1600)) / (2 * (2 * PI * 1000) ** 2);
    const rlc4 = L => ode((t, [i, v]) => [(1 - 40 * i - v) / L, i / 1e-6], [0, -1], 0, 3e-3, 15000);
    chapter('mit6002', {slug: 'ff00', title: 'Final, Fall 2000', word: 'problem', url: url('final_f00'), topic: 'electronics', level: 2, from: FROM, minutes: '10–20 min'}, [
        Q('1', {title: 'An op-amp current source', figs: ['f00-1'],
            text: T`The op-amp circuit of the figure drives a load $R_L$; model the op-amp as a voltage-controlled source $v_O = A(v_+ - v_-)$ with infinite input resistance and $A = 10^5$. With $R_2 = 1\ \text{k}\Omega$ and $v_I = 1$ V, find (a) $i_L$ for $R_L = 1\ \text{k}\Omega$, (b) how much $i_L$ falls when $R_L$ rises to 10 kΩ, and (c) the Thévenin resistance seen by $R_L$, looking into terminals $AA'$.`,
            parts: [bnum(T`(a) $i_L$`, AO / (1 + (1 + AO) * 1), 'mA', 1e-5), bnum(T`(b) Fall in $i_L$`, (AO / (1 + (1 + AO)) - AO / (10 + (1 + AO))) * 1e6, 'nA'), bnum(T`(c) $R_{TH}$`, (1 + AO) * 1e-3, 'MΩ')],
            hints: [T`$v_- = i_LR_2$, so $v_O = A(v_I - i_LR_2)$, and the same current flows through $R_L + R_2$.`],
            steps: [T`$i_L(R_L + R_2) = A(v_I - i_LR_2)$, so $i_L = \dfrac{Av_I}{R_L + (1 + A)R_2}$, which tends to $v_I/R_2$ as $A \to \infty$, whatever $R_L$.`,
                T`(a) $i_L = \dfrac{10^5}{1 + 100\,001}$ mA $= ${g(AO / (1 + (1 + AO)), 7)}$ mA.`,
                T`(b) At 10 kΩ, $i_L = \dfrac{10^5}{10 + 100\,001} = ${g(AO / (10 + (1 + AO)), 7)}$ mA: ${g((AO / (1 + (1 + AO)) - AO / (10 + (1 + AO))) * 1e6)} nA less for ten times the load.`,
                T`(c) The form $i_L = \dfrac{V_{TH}}{R_{TH} + R_L}$ gives $R_{TH} = (1 + A)R_2 = ${g((1 + AO) * 1e-3, 7)}\ \text{M}\Omega$: a nearly ideal current source.`],
            changes: 'The exam asks for expressions; values are chosen here. Part (a) needs five significant figures to show the error.',
            prereq: 'Op-amp models with finite gain; Thévenin resistance.',
            idea: 'Feedback that senses the load current makes the op-amp look like a current source with an enormous output resistance.',
            verify: () => { const a = iL1(1), b = iL1(10); return [a, (a - b) * 1e6, (b * 10 - a * 1) / (a - b) * 1e-3]; }}),
        Q('2', {title: 'A nonlinear device biased through an RC network', figs: ['f00-2'],
            text: T`In the circuit of the figure, $R = 1\ \Omega$, $C = 1\ \mu\text{F}$, and the nonlinear device carries $i_D = Kv_D^2$ for $v_D > 0$ (zero otherwise) with $K = \tfrac12\ \text{A/V}^2$; $v_a$ is small. (a, b) With $V_A = 12$ V, find the operating point $V_D$ and $I_D$. Now $V_A$ is changed so that $V_{D0} = 1$ V. Find (c) that $V_A$, (d) the device’s incremental resistance $r_d$, (e) the time constant of the small-signal circuit, and (f) the low-frequency gain $v_d/v_a$.`,
            parts: [bnum(T`(a) $V_D$`, 2, 'V'), bnum(T`(b) $I_D$`, 2, 'A'), bnum(T`(c) $V_A$`, 4, 'V'), bnum(T`(d) $r_d$`, 1, 'Ω'), bnum('(e) τ', 2 / 3, 'µs'), bnum(T`(f) $v_d/v_a$`, 1 / 6)],
            hints: [T`At DC the capacitor is open; the source, $2R$ and $2R$ make a Thévenin $V_A/2$ behind $R$, and the second $R$ is in series with the device.`, T`$r_d = \left(\dfrac{di_D}{dv_D}\right)^{-1} = \dfrac{1}{2KV_{D0}}$.`, T`The capacitor sees $2R \parallel 2R \parallel (R + r_d)$.`],
            steps: [T`(a, b) $6 = 2I_D + V_D$ with $I_D = \tfrac12V_D^2$: $V_D^2 + V_D - 6 = 0$, so $V_D = 2$ V and $I_D = 2$ A.`,
                T`(c) At $V_D = 1$ V, $I_D = 0.5$ A, so $V_A/2 = 2\cdot0.5 + 1 = 2$ and $V_A = 4$ V. (d) $r_d = \dfrac{1}{2\cdot\tfrac12\cdot1} = 1\ \Omega$.`,
                T`(e) $\tau = C\,(2 \parallel 2 \parallel 2)\ \Omega = ${g(2 / 3)}\ \mu\text{s}$.`,
                T`(f) The node takes $\dfrac{2 \parallel 2}{2 + 2 \parallel 2} = \tfrac13$ of $v_a$, and $r_d$ takes half of that: $v_d/v_a = \tfrac16$.`],
            changes: 'The exam asks for a drawing of the small-signal circuit; its time constant and gain are asked instead.',
            prereq: 'Operating points of nonlinear devices; incremental resistance; first-order RC circuits.',
            idea: 'A nonlinear device acts on small signals like its incremental resistance at the operating point.',
            verify: () => { const va = bis(v => vD2(v) - 1, 1, 20), iD = v => 0.5 * v * v, rd = 1 / dnum(iD, 1);
                const vcOf = vd => vd + iD(vd), vc0 = vcOf(1), s = ode((t, [c]) => [((va + 1e-4 - c) / 2 - c / 2 - iD(-1 + Math.sqrt(1 + 2 * c))) / 1], [vc0], 0, 10, 10000), fin = s[s.length - 1][1][0];
                return [vD2(12), iD(vD2(12)), va, rd, cross(s, y => y[0], vc0 + (fin - vc0) * (1 - 1 / E)), dnum(vD2, va, 1e-4)]; }}),
        Q('3', {title: 'Log and antilog amplifiers that divide', level: 3, minutes: '15–25 min', figs: ['f00-3a', 'f00-3b', 'f00-3c', 'f00-3d'],
            text: T`A nonlinear device carries $i_d = Ie^{\alpha v_d}$ for $v_d > 0$, with $I = 1$ pA and $\alpha = 40\ \text{V}^{-1}$; the op-amps are ideal and active, and $R = 10\ \text{k}\Omega$. Find $v_{out}$ (a) for circuit (A) with $v_{in} = 1$ V, (b) for circuit (B) with $v_{in} = -0.5$ V, and (c) for circuit (C) with $v_{in1} = 1$ V, $v_{in2} = 2$ V, $v_{in3} = 0.5$ V. (d) Find $v_{out}$ of circuit (D) for $v_A = 2$ V and $v_B = 1.5$ V, and (e) say what circuit (D) computes.`,
            parts: [bnum('(a) vout, circuit A', -Math.log(1 / (RX * IX)) / AX, 'V'), bnum('(b) vout, circuit B', RX * IX * Math.exp(AX * 0.5), 'V'), bnum('(c) vout, circuit C', 1.5, 'V'), bnum('(d) vout, circuit D', 0.75, 'V'), bchoice('(e) Circuit D computes', OPT3D, OPT3D[1])],
            hints: [T`In (A) the − input is a virtual ground: $v_{in}/R$ flows through the device, with $v_d = -v_{out}$.`, T`In (B) the device carries $Ie^{-\alpha v_{in}}$ into the − input, and it all flows through $R$ to the output.`, T`In (C) the + input averages $v_{in2}$ and $v_{in3}$, and the stage gives $v_{out} = 2v_+ - v_{in1}$.`, T`In (D) each log stage gives $-\tfrac1\alpha\ln\dfrac{v}{RI}$; the summer adds the 1 V and $v_B$ logs and subtracts $v_A$’s; stage (B) then exponentiates.`],
            steps: [T`(a) $\dfrac{v_{in}}{R} = Ie^{-\alpha v_{out}}$, so $v_{out} = -\dfrac1\alpha\ln\dfrac{v_{in}}{RI} = -\dfrac{\ln10^8}{40} = ${g(-Math.log(1e8) / 40)}$ V.`,
                T`(b) $v_{out} = RIe^{-\alpha v_{in}} = 10^{-8}e^{20} = ${g(RX * IX * Math.exp(20))}$ V.`,
                T`(c) $v_+ = \tfrac12(2 + 0.5) = 1.25$ V, and $v_{out} = 2v_+ - v_{in1} = 1.5$ V: $v_{out} = v_{in2} + v_{in3} - v_{in1}$.`,
                T`(d) The summer gives $s = L_1 + L_B - L_A = -\dfrac1\alpha\ln\dfrac{1\cdot v_B}{v_A\,RI}$ (in volts), and stage (B) returns $RIe^{-\alpha s} = RI\cdot\dfrac{v_B}{v_ARI} = \dfrac{v_B}{v_A}\cdot1\ \text{V} = 0.75$ V.`,
                T`(e) It divides: $v_{out} = (1\ \text{V})\,v_B/v_A$. Logs turn the division into a subtraction, which the summer does.`],
            changes: 'The exam asks for expressions; values are chosen here, and part (e) asks what circuit (D) computes.',
            prereq: 'Ideal op-amps: virtual ground and the inverting and non-inverting configurations; exponential devices.',
            idea: 'A device with an exponential law in an op-amp’s feedback path takes logarithms, and in its input path antilogarithms, so sums become products.',
            verify: () => { const D = (a, b) => expSt(sumSt(logSt(a), logSt(1), logSt(b))), tests = [[2, 1.5], [0.5, 3], [4, 1]];
                const fs = [(a, b) => a * b, (a, b) => b / a, (a, b) => a / b, (a, b) => a + b], k = fs.findIndex(f => tests.every(([a, b]) => Math.abs(D(a, b) / f(a, b) - 1) < 1e-4));
                return [logSt(1), expSt(-0.5), sumSt(1, 2, 0.5), D(2, 1.5), OPT3D[k]]; }}),
        Q('4', {title: 'What is in the mystery box?', topic: 'measurement', level: 3, minutes: '15–20 min', figs: ['f00-4a', 'f00-4b'],
            text: T`A sealed circuit has three terminals x, y and z and exactly one resistor, one inductor and one capacitor, which is labelled 1 µF. An ohmmeter reads infinity from x to y and from y to z, and 40 Ω from z to x. A 1 V, 100 Hz square wave (±1 V) is then applied from x to y; the oscilloscope (first figure) shows the voltage from z to y following the square wave but ringing with a cycle time of about 1 ms. (a) Which of the circuits in the second figure is in the box? Find (b) the inductance and (c) the resistance. (d) What is the voltage from x to z just after a rising edge of the square wave, once the ringing from the previous edge has died out?`,
            parts: [bchoice('(a) Circuit', ['(1)', '(2)', '(3)', '(4)', '(5)', '(6)'], '(2)'), bnum('(b) L', LD4 * 1e3, 'mH', 0.03), bnum('(c) R', 40, 'Ω'), bnum('(d) vxz just after a rising edge', 2, 'V')],
            hints: ['The ohmmeter reads DC: an inductor reads as a short, a capacitor as an open.', 'Two circuits pass the ohmmeter tests. In which does the z-to-y voltage overshoot to about twice the step, as the trace does?', T`The ringing is the series RLC’s damped frequency, $\omega_d^2 = \dfrac{1}{LC} - \left(\dfrac{R}{2L}\right)^2$; ignoring the damping, $L \approx 1/\omega^2C$.`],
            steps: [T`(a) Only (2) and (6) have R and no capacitor between x and z, and a capacitor on the way to y. In (2), z–y is the capacitor of a series RLC: it starts from −1 V and overshoots toward $+2.3$ V, as the trace does. In (6), z–y is the source minus the resistor’s drop, which jumps to +1 V and never overshoots that far.`,
                T`(b) $\omega = 2\pi\cdot1000$ rad/s. Ignoring the damping, $L = \dfrac{1}{\omega^2C} = ${g(1 / ((2 * PI * 1000) ** 2 * 1e-6) * 1e3)}$ mH. With it, $\omega^2L^2 - L/C + R^2/4 = 0$ gives $L = ${g(LD4 * 1e3)}$ mH: the damping barely matters.`,
                T`(c) The ohmmeter’s 40 Ω from z to x is R alone, the inductor being a short at DC: $R = 40\ \Omega$.`,
                T`(d) The capacitor holds −1 V across the edge while the source jumps to +1 V, so $v_{xz} = 1 - (-1) = 2$ V, all across R and L; it then rings back toward 0.`],
            changes: 'The exam asks for the inductance approximately; here it is given with the damping included, 24.9 mH, and the undamped 1/ω²C = 25.3 mH is accepted. Part (d) asks for the key value of the exam’s sketch.',
            prereq: 'Series RLC step response; DC behaviour of L and C.',
            idea: 'DC readings and one transient trace are enough to work out how a sealed RLC network is wired and what its parts are.',
            verify: () => { const s = rlc4(LD4), peakZY2 = Math.max(...s.map(p => p[1][1])), peakZY6 = Math.max(...s.map(p => 1 - 40 * p[1][0]));
                const period = L => { const r = rlc4(L), z1 = cross(r, y => y[1], 1), z3 = cross(r, y => y[1], 1, cross(r, y => y[1], 1, z1 + 1e-6) + 1e-6); return z3 - z1; };
                const L = bis(l => period(l) - 1e-3, 0.005, 0.1, 25), pick = Math.abs(peakZY2 - 2.3) < Math.abs(peakZY6 - 2.3) ? '(2)' : '(6)';
                const dc = ode((t, [i]) => [(1 - 40 * i) / LD4], [0], 0, 0.02, 2000); // the ohmmeter: 1 V across x–z until the inductor settles
                return [pick, L * 1e3, 1 / dc[dc.length - 1][1][0], 1 - s[1][1][1]]; }}),
    ]);
}
