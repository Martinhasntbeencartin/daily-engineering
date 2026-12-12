/* MIT OpenCourseWare 6.111 Introductory Digital Systems Laboratory, Spring 2006 (Anantha Chandrakasan; CC BY-NC-SA
   4.0): problems from its three problem sets and from the four past quizzes it posts (Spring 2006, Spring 2004, and
   Quizzes 1 and 2 of Spring 2003). Problem-set problems keep the course's numbering ("Problem set 1, problem 2a");
   quiz problems are named by quiz and year ("Quiz 2006, problem 3").
   The problem sets come with the course's solutions, and every answer here agrees with them; the quizzes come
   without, so their answers are worked out here. Either way, verify() recomputes each answer another way: truth
   tables straight from the expressions and K-maps, a search of every minimum cover for the uniqueness questions,
   a search over small NAND circuits, latches and registers simulated switch by switch in small time steps (setup,
   hold and clock-to-Q found by trying every offset), carry-skip adders timed over thousands of input patterns,
   state machines and the successive-approximation converter stepped through their inputs, brute force over every
   operand pair for the multiplier and the accumulator, and a search over every retiming of the filter.
   The course's wording, lightly edited and typeset. Where it asks for a design, a diagram or Verilog code, the
   problem asks what can be checked instead: the Boolean equations, the counts and delays, or which reading of a
   piece of code is right (a drop-down). Values are added where the course gives only symbols (the inverter delay in
   problem set 1, the DAC's current and resistor, the converter's input voltage).
   Left out: problem set 1's practice problems; problem set 2, problems 3 and 4, and problem set 3, problem 3 (lab
   work); the 2006 quiz's problems 4(b) and 5; the 2004 quiz's problem 2; Quiz 1 2003's problems 1(d), 1(e) and 2
   (VHDL timing diagrams); Quiz 2 2003's problem 1 (the same lookup-table question as the 2004 quiz's problem 4).
   Figures: the course's own, cut from its PDFs. None shows an answer.
   One batch, Levels 1–3, starting at FROM, after every other book's start, so no day already shown changes. */
{
    const OCW = 'https://ocw.mit.edu/courses/6-111-introductory-digital-systems-laboratory-spring-2006/';
    const url = p => `${OCW}resources/${p}/`;
    const FROM = '2026-12-31'; // later than every other book's start, so no day already shown changes
    book('mit6111', {
        title: '6.111 Introductory Digital Systems Laboratory', short: 'MIT 6.111', author: 'Anantha Chandrakasan (MIT OpenCourseWare)', kind: 'Open course (MIT OCW)',
        url: OCW, license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/', chapterCount: 7, part: 'course', unit: 'problem',
        scope: '3 problem sets and 4 quizzes',
        about: 'MIT’s digital design lab course, Spring 2006: Boolean algebra and K-maps, latches and flip-flops with their setup and hold times, counters and state machines, carry-bypass adders and multipliers, memories, converters, VGA timing, and the Verilog mistakes that make hardware misbehave. Problems from its three problem sets and four past quizzes, Levels 1–3; Boolean expressions are typed (a\'b + c) and checked by their truth table.',
        changes: 'A problem from the course’s problem sets or past quizzes, typeset. Where it asks for a design, a diagram or code, the problem asks for what can be checked: equations, counts, delays, or which reading of the code is right; values are added where the course gives only symbols. Answers checked against the course’s solutions where it posts them, and all checked independently; hints and worked steps added. Any figure is the course’s own.'
    });
    const F = (w, h, alt, cap) => [w, h, alt, cap];
    const PS = (n, p) => `Problem set ${n}, problem ${p}`, QZ = (q, p) => `${q}, problem ${p}`;
    Object.assign(BOOKS.mit6111.figures, {
        'ps1-5a': F(420, 125, 'Left: a 2-to-1 multiplexer with D on input 1, its own output Q fed back to input 0, and select G. Right, the same latch as switches: D passes through a switch closed when G is high to a node that drives inverter I1, then inverter I2, whose output is Q; a second switch, closed when G-bar is high, connects Q back to the node before I1.', PS(1, 5)),
        'ps1-5b': F(400, 108, 'A box with inputs D and CLK and output Q, marked with a question mark, equals two multiplexers in a row. The first has D on input 1, its own output fed back to input 0, and select CLK. Its output goes to input 1 of the second, which feeds its own output Q back to input 0 and has select CLK-bar.', PS(1, 5)),
        'ps3-1': F(640, 118, 'A 16-bit carry-bypass adder in four blocks of four bits. Each bit has a P,G box feeding a full adder FA; the carries ripple from C_i,0 through the four adders of each block. At the end of each block a 2-to-1 multiplexer takes the block’s ripple carry on input 0 and the block’s carry-in on input 1, and its select is BP = P0P1P2P3 for the first block, P4P5P6P7, P8P9P10P11 and P12P13P14P15 for the others. The last multiplexer gives C_o,15.', PS(3, 1)),
        'quiz2006-1a': F(380, 132, 'S and CLK go to one AND gate and R and CLK to another. The S gate drives one input of a NOR gate whose output is Q-bar; Q-bar and the R gate drive a second NOR gate whose output is Q, and Q is fed back to the other input of the first NOR gate.', QZ('Quiz 2006', 1)),
        'quiz2006-2a': F(640, 154, 'A 16-bit carry-skip adder: sixteen PG blocks fed by A0 B0 to A15 B15, each driving a one-bit adder + with sum outputs S0 to S15. The carry ripples from C_in,0 through the adders. After bits 3, 7 and 11 a 2-to-1 multiplexer takes the ripple carry on input 0 and the block’s carry-in on input 1, selected by GP0 = P0P1P2P3, GP1 = P4P5P6P7 and GP2 = P8P9P10P11. The last block has no multiplexer; its last adder gives C_out,15.', QZ('Quiz 2006', 2)),
        'quiz2006-2d': F(640, 152, 'A 32-bit carry-skip adder with blocks of 1, 3, 5, 7, 7, 5, 3 and 1 bits: bit 0, bits 1 to 3, 4 to 8, 9 to 15, 16 to 22, 23 to 27, 28 to 30, and bit 31. Each block has a PG box and an adder; each block but the last ends in a 2-to-1 multiplexer choosing between its ripple carry (input 0) and its carry-in (input 1).', QZ('Quiz 2006', 2)),
        'quiz2006-3c': F(290, 254, 'A two-bit current-steering DAC. A current source 2I from VDD feeds a switch pair: b1-bar sends it to ground, b1 to the output node. A source I feeds a second pair: b0-bar to ground, b0 to the output node. The output node goes to ground through resistor R, and v_out is across R.', QZ('Quiz 2006', 3)),
        'quiz2004-1': F(620, 160, 'A register made of two latches. Master (inverting) latch: D passes a switch controlled by CLK-bar into inverter one; inverters two and three follow; a switch controlled by CLK connects the output of inverter three back to the output of inverter one. Slave (inverting) latch: the master’s output passes a switch controlled by CLK into three inverters in the same arrangement, with a feedback switch controlled by CLK-bar; the last inverter’s output is Q.', QZ('Quiz 2004', 1)),
        'quiz2004-3c': F(460, 218, 'An 8-bit two’s-complement input In and an 8-bit two’s-complement coefficient enter a two’s-complement multiplier. Its 16-bit product, sign-extended to match the adder width, goes into an adder whose output, of unknown width, feeds a register with input reset_accumulator, clocked by CLK. The register’s output is the result and is fed back, also of unknown width, to the adder’s other input.', QZ('Quiz 2004', 3)),
        'quiz2004-3d': F(230, 155, 'Carry-out logic: A and B go to an AND gate, whose output is input 0 of a 2-to-1 multiplexer; C_in is input 1. A and B also go to an OR gate whose output is the multiplexer’s select. The multiplexer output is C_out.', QZ('Quiz 2004', 3)),
        'quiz1-2003-3a': F(260, 102, 'Two edge-triggered D registers in a row, both clocked by Clock: In goes to the first register’s D, its Q goes straight to the second register’s D, and the second Q is Out.', QZ('Quiz 1 2003', 3)),
        'quiz1-2003-3b': F(380, 531, 'A memory chip like the 6264. Its enable E-bar is driven by clk/E directly. Registers clocked by clk drive output_enable_b to G-bar, write_b to W-bar, and the address. A fourth register drives the data bus through a tri-state buffer, whose enable comes from write_b through a block marked Delay, labelled “determine the minimum required delay for this part”. Below, timing: clock/E rises; shortly after, output_enable_b rises, write_b falls and the address changes.', QZ('Quiz 1 2003', 3)),
        'quiz2-2003-2': F(480, 363, 'A successive-approximation converter. A comparator takes Analog_In on its plus input and the D/A output on its minus input; its output, Comparator_Out, goes to the control block. The control block drives the 4-bit Digital_Out, which also feeds the D/A, and the Done signal; it takes ADC_Initiate, CLK and a Decrement signal from an FSM. The FSM takes Done, Reset, CLK and ADC_Initiate.', QZ('Quiz 2 2003', 2)),
        'quiz2-2003-3': F(400, 193, 'A four-state machine. S0 (Out = 1) stays on In = 1 and goes to S1 on In = 0. S1 (Out = 1) stays on In = 0 and goes to S2 on In = 1. S2 (Out = 0) stays on In = 1 and goes to S3 on In = 0. S3 (Out = 0) stays on In = 0 and goes to S0 on In = 1.', QZ('Quiz 2 2003', 3)),
        'quiz2-2003-4': F(380, 182, 'A three-tap FIR filter. In goes through a shaded register D, then two more registers D in a row. The outputs of the three registers are multiplied by A0, A1 and A2. The A0 and A1 products go into a first adder; its output and the A2 product go into a second adder, whose output is Out.', QZ('Quiz 2 2003', 4))
    });

    let order = 0;
    const Q = (q, it) => ({n: ++order, q, ...it});
    const bint = (label, v, unit = '') => bround(label, String(v), unit);
    /* A truth table as an array, row r holding f of the bits of r (first argument most significant). */
    const tt = (n, f) => Array.from({length: 2 ** n}, (_, r) => Number(f(...Array.from({length: n}, (_, j) => (r >> (n - 1 - j)) & 1))));
    const table = (n, ones) => Array.from({length: 2 ** n}, (_, r) => ones.includes(r) ? 1 : 0);
    const nand = (a, b) => 1 - (a & b), nor = (a, b) => 1 - (a | b);
    /* Every minimum-literal sum of products of a table with don't-cares, by brute force over the prime implicants:
       each cover is returned as its whole truth table (so the don't-care rows show how the cover filled them). */
    const minCovers = (tab, dc, n) => {
        const rows = 2 ** n, free = new Set(dc), ok = r => tab[r] === 1 || free.has(r), cubes = [];
        for (let fixed = 0; fixed < rows; fixed++) for (let val = 0; val < rows; val++) {
            if (val & ~fixed) continue;
            const cover = [...Array(rows).keys()].filter(r => (r & fixed) === val);
            if (cover.every(ok)) cubes.push({fixed, val, cover, lits: fixed.toString(2).replace(/0/g, '').length});
        }
        const primes = cubes.filter(c => !cubes.some(d => d !== c && (d.fixed & c.fixed) === d.fixed && d.fixed !== c.fixed && (c.val & d.fixed) === d.val));
        const ones = [...Array(rows).keys()].filter(r => tab[r] === 1 && !free.has(r));
        let best = Infinity, sols = [];
        const search = (left, cost, chosen) => {
            if (cost > best) return;
            if (!left.length) { if (cost < best) { best = cost; sols = []; } sols.push(chosen); return; }
            for (const p of primes.filter(c => c.cover.includes(left[0]))) search(left.filter(r => !p.cover.includes(r)), cost + p.lits, [...chosen, p]);
        };
        search(ones, 0, []);
        const tables = [...new Set(sols.map(s => [...Array(rows).keys()].map(r => s.some(p => p.cover.includes(r)) ? 1 : 0).join('')))];
        return {lits: best, tables, covers: new Set(sols.map(s => s.map(p => `${p.fixed}:${p.val}`).sort().join())).size};
    };
    /* The minimum sums of products of a function and of its complement (whose complements are the minimum
       products of sums): whether each is unique, and whether some MSP and some MPS are the same function. */
    const msp = (tab, dc, n) => {
        const s = minCovers(tab, dc, n), p = minCovers(tab.map((v, r) => 1 - v), dc, n), pTables = p.tables.map(t => [...t].map(c => 1 - c).join(''));
        return {s, p, same: s.tables.some(t => pTables.includes(t))};
    };
    /* A K-map typeset as the course draws it: columns ab = 00, 01, 11, 10 and rows cd in the same Gray order;
       cells[8a + 4b + 2c + d] is 1, 0 or X. */
    const gray = [0, 1, 3, 2];
    const kmapTeX = cells => T`$$\begin{array}{c|cccc} cd \backslash ab & 00 & 01 & 11 & 10 \\ \hline ${gray.map(cd => `${['00', '01', '11', '10'][gray.indexOf(cd)]} & ${gray.map(ab => cells[4 * ab + cd] === 'X' ? T`\text{X}` : cells[4 * ab + cd]).join(' & ')}`).join(T` \\ `)} \end{array}$$`;
    const tableTeX = (vars, outs, cols) => T`$$\begin{array}{${'c'.repeat(vars.length)}|${'c'.repeat(outs.length)}} ${[...vars, ...outs].join(' & ')} \\ \hline ${cols[0].map((_, r) => [...vars.map((_, j) => (r >> (vars.length - 1 - j)) & 1), ...cols.map(c => c[r])].join(' & ')).join(T` \\ `)} \end{array}$$`;
    /* A simple deterministic generator, for the random input patterns some checks try. */
    const lcg = seed => () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;

    /* A switch-and-inverter latch built from a multiplexer, simulated in steps of 1/K inverter delay: while g is high
       the node before the two inverters follows the input, while g is low it is tied to Q, and Q is that node two
       inverter delays earlier. q0 is the settled output before the simulation starts. */
    const K = 4;
    const muxLatch = (T0, g, inp, q0) => {
        const X = [], Qo = [];
        for (let t = 0; t < T0; t++) { Qo[t] = t >= 2 * K ? X[t - 2 * K] : q0; X[t] = g(t) ? inp(t) : Qo[t]; }
        return Qo;
    };
    /* The smallest offset (in inverter delays) for which a run succeeds: setup times try data changing s steps before
       the clock edge, hold times data changing h steps after it. */
    const least = (ok, lo = -6 * K, hi = 6 * K) => { for (let s = lo; s <= hi; s++) if (ok(s)) return s / K; return NaN; };

    /* The worst-case delay of a carry-skip adder of the given block sizes, with delays d = {pg, c, s, mux, gp}: each
       bit generates (G), kills (K) or propagates (P); a carry out of a G or K bit is known pg + c after the inputs,
       one out of a P bit c after its carry-in; a sum is s after both its carry-in and its P; a block's multiplexer
       passes the block's carry-in when every bit propagates (its select, the group propagate, is ready at pg + gp)
       and the rippled carry otherwise. lastMux says whether the last block has a multiplexer too. Tried over every
       pattern with one run of propagating bits after a generating bit (or after the carry-in), and random ones. */
    const skipDelay = (blocks, d, lastMux) => {
        const N = blocks.reduce((s, b) => s + b, 0);
        const time = bits => {
            let tc = 0, worst = 0, i = 0;
            blocks.forEach((size, k) => {
                const tin = tc;
                let t = tin, allP = true;
                for (let j = 0; j < size; j++, i++) {
                    worst = Math.max(worst, Math.max(t, d.pg) + d.s);
                    if (bits[i] === 'P') t = Math.max(t, d.pg) + d.c; else { t = d.pg + d.c; allP = false; }
                }
                tc = (k < blocks.length - 1 || lastMux) ? Math.max(d.pg + d.gp, allP ? tin : t) + d.mux : t;
            });
            return Math.max(worst, tc);
        };
        let worst = 0;
        for (let s = -1; s < N; s++) for (let e = s; e < N; e++) for (const other of ['K', 'G'])
            worst = Math.max(worst, time(Array.from({length: N}, (_, i) => i === s ? 'G' : i > s && i <= e ? 'P' : other)));
        const rnd = lcg(6111);
        for (let k = 0; k < 4000; k++) worst = Math.max(worst, time(Array.from({length: N}, () => rnd() < 0.8 ? 'P' : rnd() < 0.5 ? 'G' : 'K')));
        return worst;
    };

    const abcd = ['a', 'b', 'c', 'd'], wxyz = ['w', 'x', 'y', 'z'], Q2 = ['Q1', 'Q0'], Q3 = ['Q2', 'Q1', 'Q0'], B2 = ['b1', 'b0'];
    const bitsOf = arr => arr.join('');
    const UNIQUE = ['both', 'only the MSP', 'only the MPS', 'neither'];
    const uniqueness = r => UNIQUE[r.s.covers === 1 ? (r.p.covers === 1 ? 0 : 1) : (r.p.covers === 1 ? 2 : 3)];
    const mapCells = (ones, dc) => Array.from({length: 16}, (_, r) => ones.includes(r) ? 1 : dc.includes(r) ? 'X' : 0);

    /* ---------------- Problem set 1: Boolean algebra, K-maps, gates, latches ---------------- */
    chapter('mit6111', {slug: 'ps1', title: 'Problem set 1', word: 'problem', url: url('pset1'), topic: 'digital', level: 1, from: FROM, minutes: '10–20 min',
        prereq: 'Truth tables; AND, OR and NOT; De Morgan’s laws; K-maps for four inputs.',
        idea: 'A K-map puts rows that differ in one input side by side, so the largest groups of 1s give the fewest literals; grouping the 0s gives the complement, and De Morgan’s law turns that into a product of sums. A latch holds a value with two inverters in a loop: the data must go round the loop before the loop closes.'}, [
        Q('1a', {title: 'Truth table, MSP and MPS', text: T`For $F_1 = (\overline{a} + b\,\overline{d})\,(c\,b\,a + \overline{c}\,d)$ give (a) its truth table, as the column of 16 outputs for $abcd = 0000$ to $1111$; (b) its minimal sum of products (MSP); and (c) the minimal sum of products of its complement $\overline{F_1}$, which De Morgan’s law turns into the minimal product of sums (MPS) of $F_1$.`,
            parts: [bbits('(a) F₁ for abcd = 0000 … 1111', '0100010000000010', 'e.g. 0110 0000 …'), blogic('(b) MSP of F₁', abcd, "a'c'd + abcd'"), blogic('(c) MSP of the complement of F₁', abcd, "a'c + ab' + ad + c'd'")],
            hints: [T`$F_1 = 1$ only when both factors are 1. The second factor needs $a = b = c = 1$, or $c = 0$ and $d = 1$; check the first factor in each case.`, T`On the K-map, 0001 and 0101 are neighbours (only $b$ differs). For the complement, cover all the 0s with as few, as large groups as you can.`],
            steps: [T`The second factor is 1 when $a = b = c = 1$ or when $c = 0, d = 1$. With $a = b = c = 1$ the first factor needs $b\,\overline{d}$, so $d = 0$: row 1110. With $c = 0, d = 1$ the first factor needs $a = 0$ ($b\,\overline{d}$ is 0): rows 0001 and 0101.`, T`So $F_1$ is 1 in rows 1, 5 and 14: the column is 0100 0100 0000 0010.`, T`Rows 0001 and 0101 differ only in $b$: they group into $\overline{a}\,\overline{c}\,d$. Row 1110 has no neighbour that is 1, so it stays a minterm: MSP $= \overline{a}\,\overline{c}\,d + a\,b\,c\,\overline{d}$, 7 literals.`, T`The thirteen 0s are covered by four groups of four, for example $\overline{F_1} = \overline{a}\,c + a\,\overline{b} + a\,d + \overline{c}\,\overline{d}$ (8 literals; other choices of groups tie). Complementing each term: MPS $= (a + \overline{c})(\overline{a} + b)(\overline{a} + \overline{d})(c + d)$, the course’s answer.`],
            verify: () => { const f = tt(4, (a, b, c, d) => ((1 - a) | (b & (1 - d))) & ((c & b & a) | ((1 - c) & d))); return [bitsOf(f), f, f.map(v => 1 - v)]; }}),
        Q('1b', {title: 'A complemented sum', text: T`For $F_2 = \overline{w\,\overline{x} + y\,\overline{z} + \overline{y}\,\overline{w}\,x}$ give (a) its truth table, as the column of 16 outputs for $wxyz = 0000$ to $1111$; (b) its minimal sum of products (MSP); and (c) the minimal sum of products of its complement $\overline{F_2}$, which De Morgan’s law turns into the minimal product of sums (MPS) of $F_2$.`,
            parts: [bbits('(a) F₂ for wxyz = 0000 … 1111', '1101000100001101', 'e.g. 0110 0000 …'), blogic('(b) MSP of F₂', wxyz, "w'x'y' + w'yz + wxy' + xyz"), blogic('(c) MSP of the complement of F₂', wxyz, "w'xy' + wx' + yz'")],
            hints: [T`$F_2$ is 0 wherever any of the three terms under the bar is 1: mark those rows first.`, T`The complement is the expression under the bar. Is it already minimal? For $F_2$ itself you need four groups; there is more than one way to choose them.`],
            steps: [T`$w\,\overline{x}$ is 1 in rows 8–11, $y\,\overline{z}$ in rows 2, 6, 10, 14, and $\overline{w}\,x\,\overline{y}$ in rows 4 and 5. Every other row has $F_2 = 1$: rows 0, 1, 3, 7, 12, 13, 15, the column 1101 0001 0000 1101.`, T`The seven 1s need four groups of two: $\overline{w}\,\overline{x}\,\overline{y}$ (0, 1), $\overline{w}\,y\,z$ (3, 7), $w\,x\,\overline{y}$ (12, 13) and $x\,y\,z$ (7, 15), 12 literals. Two other choices tie ($w\,x\,z$ for $x\,y\,z$, or $\overline{w}\,\overline{x}\,z$ for $\overline{w}\,y\,z$), so this MSP is not unique.`, T`The 0s group into $\overline{w}\,x\,\overline{y}$ (4, 5), $w\,\overline{x}$ (8–11) and $y\,\overline{z}$ (2, 6, 10, 14), 7 literals: the expression under the bar was already minimal.`, T`So MPS $= (w + \overline{x} + y)(\overline{w} + x)(\overline{y} + z)$.`],
            verify: () => { const f = tt(4, (w, x, y, z) => 1 - ((w & (1 - x)) | (y & (1 - z)) | ((1 - y) & (1 - w) & x))); return [bitsOf(f), f, f.map(v => 1 - v)]; }}),
        ...[['2a', [1, 8, 10, 11], [0, 7, 9], "ab' + b'c'", "a'c + b", 'the first'], ['2b', [0, 2, 5, 6, 7, 8, 9], [3, 10, 13], "b'd' + a'c + a'bd + ac'd", "a'b'd + ac + bc'd'", 'the second']].map(([q, ones, dc, s, p, which]) => {
            const tab = table(4, ones), r = msp(tab, dc, 4);
            return Q(q, {title: `K-map with don’t-cares (${which} map)`, level: 2, text: T`For the K-map below, where X marks a don’t-care, find (a) the minimal sum of products (MSP) and (b) the minimal sum of products of the complement $\overline{F}$, which De Morgan’s law turns into the minimal product of sums (MPS). (c) Which of the two minimal expressions is unique? (d) Once each has used its don’t-cares, is the MPS the same function as the MSP?` + kmapTeX(mapCells(ones, dc)),
                parts: [blogic('(a) MSP', abcd, s, {dc}), blogic('(b) MSP of the complement', abcd, p, {dc}), bchoice('(c) Unique', UNIQUE, uniqueness(r)), bchoice('(d) MPS = MSP?', ['yes', 'no'], r.same ? 'yes' : 'no')],
                hints: [T`A don’t-care can join a group to make it larger, but no group should be made only of don’t-cares. For the complement, group the 0s, with the same don’t-cares free.`, T`A minimal expression is unique when no other set of groups covers the same cells with as few literals. The MPS equals the MSP when the two fill every don’t-care the same way.`],
                steps: q === '2a' ? [T`The 1s are cells 1, 8, 10 and 11 (cell number $8a + 4b + 2c + d$). With the don’t-cares 0 and 9, cells 0, 1, 8, 9 form $\overline{b}\,\overline{c}$; cells 8, 9, 10, 11 form $a\,\overline{b}$. MSP $= a\,\overline{b} + \overline{b}\,\overline{c}$, and no other pair of groups of four covers 1, 8, 10 and 11: unique.`, T`The 0s are cells 2, 3, 4, 5, 6, 12, 13, 14, 15. All of $b = 1$ (4–7, 12–15, with the don’t-care 7) is $b$; cells 2, 3, 6, 7 are $\overline{a}\,c$. $\overline{F} = b + \overline{a}\,c$, unique, so MPS $= \overline{b}\,(a + \overline{c})$.`, T`Both are unique, and multiplying out, $\overline{b}\,(a + \overline{c}) = a\,\overline{b} + \overline{b}\,\overline{c}$: the same function, so MPS = MSP (both take don’t-cares 0 and 9 as 1 and 7 as 0).`]
                    : [T`The 1s are cells 0, 2, 5, 6, 7, 8, 9. $\overline{b}\,\overline{d}$ covers 0, 2, 8 (and the don’t-care 10); $\overline{a}\,c$ covers 2, 3, 6, 7. Cells 5 and 9 remain: 5 goes with 7 ($\overline{a}\,b\,d$) or with 13 ($b\,\overline{c}\,d$); 9 goes with 13 ($a\,\overline{c}\,d$) or with 8 ($a\,\overline{b}\,\overline{c}$).`, T`So MSP $= \overline{b}\,\overline{d} + \overline{a}\,c + \overline{a}\,b\,d + a\,\overline{c}\,d$, 10 literals, and the choices for cells 5 and 9 give four minimal MSPs: not unique.`, T`The 0s are cells 1, 4, 11, 12, 14, 15. $\overline{a}\,\overline{b}\,d$ covers 1 (with the don’t-care 3); $a\,c$ covers 11, 14, 15 (with 10); $b\,\overline{c}\,\overline{d}$ covers 4 and 12. Each cell has only one best group: unique, and MPS $= (a + b + \overline{d})(\overline{a} + \overline{c})(\overline{b} + c + d)$.`, T`Only the MPS is unique. The MPS treats don’t-care 3 as a 0 (it lies in the group $\overline{a}\,\overline{b}\,d$ of 0s), but every MSP contains $\overline{a}\,c$, which covers 3 as a 1: the two are different functions, so MPS ≠ MSP.`],
                verify: () => [tab, tab.map(v => 1 - v), uniqueness(msp(tab, dc, 4)), msp(tab, dc, 4).same ? 'yes' : 'no']});
        }),
        Q('3', {title: 'De Morgan’s theorem', text: T`Use De Morgan’s theorems to write each expression with NOT only on single inputs, as simply as possible: (a) $\overline{\overline{(a + d)}\cdot\overline{(\overline{b} + c)}}$; (b) $\overline{\overline{(a\,b\,\overline{c})} + \overline{(\overline{c}\,d)}}$; (c) $\overline{(\overline{a} + d)}\cdot\overline{(b + \overline{c})}\cdot\overline{(\overline{c} + d)}$.`,
            parts: [blogic('(a)', abcd, "a + b' + c + d", {avoid: ['bar']}), blogic('(b)', abcd, "abc'd", {avoid: ['bar']}), blogic('(c)', abcd, "ab'cd'", {avoid: ['bar']})],
            hints: [T`$\overline{X\,Y} = \overline{X} + \overline{Y}$ and $\overline{X + Y} = \overline{X}\,\overline{Y}$; a double bar cancels.`, T`In (c), simplify each barred sum on its own, then multiply; a repeated literal counts once.`],
            steps: [T`(a) The outer bar over a product becomes a sum of complements, and each double bar cancels: $(a + d) + (\overline{b} + c) = a + \overline{b} + c + d$.`, T`(b) The outer bar over a sum becomes a product, and the double bars cancel: $(a\,b\,\overline{c})(\overline{c}\,d) = a\,b\,\overline{c}\,d$.`, T`(c) $\overline{\overline{a} + d} = a\,\overline{d}$, $\overline{b + \overline{c}} = \overline{b}\,c$ and $\overline{\overline{c} + d} = c\,\overline{d}$; the product is $a\,\overline{b}\,c\,\overline{d}$.`],
            verify: () => [tt(4, (a, b, c, d) => 1 - ((1 - (a | d)) & (1 - ((1 - b) | c)))), tt(4, (a, b, c, d) => 1 - ((1 - (a & b & (1 - c))) | (1 - ((1 - c) & d)))), tt(4, (a, b, c, d) => (1 - ((1 - a) | d)) & (1 - (b | (1 - c))) & (1 - ((1 - c) | d)))]}),
        Q('4', {title: 'Transistors and NAND gates', text: T`The function $F = \overline{A\,(B + C)}$ is to be built (a) as a single static CMOS gate from NMOS and PMOS transistors, and (b) from two-input NAND gates only. How many transistors does (a) take, and what is the fewest NAND gates for (b)?`,
            parts: [bint('(a) Transistors', 6), bint('(b) Two-input NAND gates', 4)],
            hints: [T`A static CMOS gate has one NMOS and one PMOS transistor for each input: the pull-down network is $A$ in series with $B \parallel C$, and the pull-up is its dual.`, T`$F = \overline{A \cdot (B + C)}$ is a NAND of $A$ and $B + C$, and $B + C = \overline{\overline{B}\,\overline{C}}$.`],
            steps: [T`(a) The pull-down network conducts when $A(B + C) = 1$: NMOS $A$ in series with NMOS $B$ and $C$ in parallel. The pull-up is the dual: PMOS $A$ in parallel with PMOS $B$ and $C$ in series. That is $3 + 3 = 6$ transistors.`, T`(b) $B + C = \overline{\overline{B}\cdot\overline{C}}$: two NANDs with tied inputs make $\overline{B}$ and $\overline{C}$, and a third NAND of those gives $B + C$.`, T`A fourth NAND of $A$ and $B + C$ gives $F$: 4 gates. No circuit of three two-input NANDs computes $F$ (a search of all of them confirms it).`],
            verify: () => {
                const target = tt(3, (a, b, c) => 1 - (a & (b | c))).reduce((m, v, r) => m | (v << r), 0), ins = [0, 1, 2].map(j => tt(3, (...x) => x[j]).reduce((m, v, r) => m | (v << r), 0));
                const fewest = () => { for (let k = 1; k <= 5; k++) { const go = (sigs, left) => left === 0 ? false : sigs.some((x, i) => sigs.slice(i).some(y => { const z = ~(x & y) & 255; return z === target || go([...sigs, z], left - 1); })); if (go(ins, k)) return k; } return NaN; };
                return [2 * 'A(B+C)'.replace(/[^A-C]/g, '').length, fewest()];
            }}),
        Q('5', {title: 'Latch and flip-flop timing', level: 2, figs: ['ps1-5a', 'ps1-5b'], text: T`A D latch is built from a multiplexer, realised as in the first figure: while $G = 1$ the input switch is closed and $D$ drives the two inverters; while $G = 0$ the feedback switch closes the loop from $Q$. $G$ and $\overline{G}$ are exact complements, the switches are ideal, and each inverter’s delay is $t_{inv} = 25\,\text{ps}$ (its contamination delay is the same). (a) What are the latch’s setup time and (b) hold time, for $G$ falling? Two such latches are then cascaded as in the second figure, the first selected by CLK and the second by $\overline{\text{CLK}}$. (c) What memory element is this? (d) What are its setup time, (e) hold time and (f) clock-to-Q delay?`,
            parts: [bnum('(a) Setup time of the latch', 50, 'ps'), bint('(b) Hold time of the latch', 0, 'ps'), bchoice('(c) The two muxes make', ['a positive-edge-triggered flip-flop', 'a negative-edge-triggered flip-flop', 'a latch, transparent while CLK = 1', 'a latch, transparent while CLK = 0'], 'a negative-edge-triggered flip-flop'), bnum('(d) Setup time', 50, 'ps'), bint('(e) Hold time', 0, 'ps'), bnum('(f) Clock-to-Q delay', 50, 'ps')],
            hints: [T`When $G$ falls, the loop closes and holds whatever is on the node before I1 and on the way round through I1 and I2. That value must already have travelled round the loop.`, T`The first latch is transparent while CLK = 1 and the second while CLK = 0. At which clock edge does the second one first pass what the first one holds?`],
            steps: [T`(a) When $G$ falls, the loop closes and holds the values along it. For the new $D$ to be held, it must have passed through I1 and I2 to $Q$, so it must arrive $2t_{inv} = 50\,\text{ps}$ before the edge.`, T`(b) The input switch opens at the instant $G$ falls, so $D$ may change right after the edge: the hold time is 0.`, T`(c) The first latch is transparent while CLK = 1 and holds when CLK falls; only then does the second, transparent while CLK = 0, pass the held value to $Q$. $Q$ changes only after falling edges: a negative-edge-triggered flip-flop.`, T`(d), (e) The first latch does the sampling, so the setup time is its $2t_{inv} = 50\,\text{ps}$ and the hold time is 0.`, T`(f) At the falling edge the first latch’s output is already settled; it passes the second latch’s switch and two inverters to $Q$: $t_{cq} = 2t_{inv} = 50\,\text{ps}$.`],
            verify: () => {
                const t0 = 10 * K, T0 = t0 + 20 * K, steady = (q, v) => q.slice(-3 * K).every(x => x === v);
                const lSetup = least(s => steady(muxLatch(T0, t => t < t0, t => t >= t0 - s ? 1 : 0, 0), 1));
                const lHold = least(h => steady(muxLatch(T0, t => t < t0, t => t >= t0 + h ? 0 : 1, 1), 1));
                const ff = (clk, d, q0) => { const m = muxLatch(T0, clk, d, q0); return muxLatch(T0, t => !clk(t), t => m[t], q0); };
                const fall = t => t < t0;
                const fSetup = least(s => steady(ff(fall, t => t >= t0 - s ? 1 : 0, 0), 1));
                const fHold = least(h => steady(ff(fall, t => t >= t0 + h ? 0 : 1, 1), 1));
                const q = ff(fall, () => 1, 0), tcq = (q.findIndex((v, t) => t >= t0 && v === 1) - t0) / K;
                const sq = t => Math.floor(t / (5 * K)) % 2 === 0, w = ff(sq, t => t >= 12 * K ? 1 : 0, 0), tq = w.findIndex(v => v === 1) - 2 * K;
                const kind = sq(tq - 1) !== sq(tq) ? (sq(tq) ? 'a positive-edge-triggered flip-flop' : 'a negative-edge-triggered flip-flop') : (sq(tq) ? 'a latch, transparent while CLK = 1' : 'a latch, transparent while CLK = 0');
                return [25 * lSetup, 25 * lHold, kind, 25 * fSetup, 25 * fHold, 25 * tcq];
            }})
    ]);

    /* ---------------- Problem set 2: counters and a state machine ---------------- */
    const LOC = ['Killian', 'Kresge', 'Z-Center', 'Syd-Pac', 'Student Center', 'Building 34', '6.111 Lab', 'Stata Center'];
    chapter('mit6111', {slug: 'ps2', title: 'Problem set 2', word: 'problem', url: url('pset2'), topic: 'digital', level: 2, from: FROM, minutes: '10–15 min',
        prereq: 'Binary numbers and powers of two; synchronous counters; state transition tables.',
        idea: 'Counting the clock divides it: each counter bit runs at half the rate of the one before, and a terminal count that is not a power of two needs a comparator. A state machine is just its transition table; stepping through it answers where any input sequence leads.'}, [
        Q('1', {title: 'Dividing a 27 MHz clock', text: T`(a) A 27 MHz clock is divided by 64 with 74LS163 4-bit synchronous counters to give a 421.875 kHz clock (64 factors into 16 and 4): the first counter counts every clock, and the second counts once each time the first rolls over (the first one’s RCO drives the second one’s enables). How many counters does it take, and which output of the second counter is the 421.875 kHz clock? (b) Counting the 27 MHz clock up to 27,000,000 instead, how many 74LS163s does a 1 Hz clock take? (c) A Verilog module counts the 27 MHz clock from 0 and pulses a 1 Hz enable for one clock period each time the count reaches its terminal value, returning to 0 on the next clock. What is the terminal count, and how many bits does the count register need?`,
            parts: [bint('(a) 74LS163 counters', 2), bchoice('(a) Output of the second counter', ['QA', 'QB', 'QC', 'QD'], 'QB'), bint('(b) 74LS163 counters for 1 Hz', 7), bint('(c) Terminal count', 26999999), bint('(c) Bits in the count register', 25)],
            hints: [T`Output $Q_A$ of a counter toggles at half its counting rate, $Q_B$ at a quarter, and so on. Dividing by $64 = 2^6$ takes six counter bits.`, T`27,000,000 is not a power of two: count from 0 to 26,999,999 and start again. How many bits does that number need?`],
            steps: [T`(a) $27\,\text{MHz}/421.875\,\text{kHz} = 64 = 2^6$, so the clock is divided by two six times: six bits, which is two 4-bit counters.`, T`The first counter’s $Q_A$–$Q_D$ divide by 2, 4, 8 and 16. The second counts once per 16 clocks, so its $Q_A$ divides by 32 and its $Q_B$ by 64: $Q_B$.`, T`(b) $2^{24} = 16{,}777{,}216 < 27{,}000{,}000 < 2^{25} = 33{,}554{,}432$, so the count needs 25 bits, and $\lceil 25/4 \rceil = 7$ counters.`, T`(c) Counting 0, 1, …, 26,999,999 and back to 0 is 27,000,000 clocks per enable pulse: the terminal count is 26,999,999, and the register needs the same 25 bits.`],
            verify: () => {
                const bitsFor = n => { let b = 0; while (2 ** b <= n) b++; return b; }, div = 27e6 / 421875, b64 = Math.log2(div);
                return [Math.ceil(b64 / 4), ['QA', 'QB', 'QC', 'QD'][(b64 - 1) % 4], Math.ceil(bitsFor(27e6 - 1) / 4), 27e6 - 1, bitsFor(27e6 - 1)];
            }}),
        Q('2', {title: 'A rover’s state machine', text: T`A rover is tested on the MIT campus by a state machine whose states are places, coded in 3 bits: Killian 000, Kresge 001, Z-Center 010, Syd-Pac 011, Student Center 100, Building 34 101, 6.111 Lab 110 and Stata Center 111. It starts at Killian and moves once for each bit of a travel plan:
            $$\begin{array}{l|l|l} \text{place} & \text{on } 0 & \text{on } 1 \\ \hline \text{Killian} & \text{Killian} & \text{Kresge} \\ \text{Kresge} & \text{Z-Center} & \text{Student Center} \\ \text{Z-Center} & \text{Syd-Pac} & \text{Student Center} \\ \text{Syd-Pac} & \text{Syd-Pac} & \text{Killian} \\ \text{Student Center} & \text{Stata Center} & \text{Building 34} \\ \text{Building 34} & \text{Syd-Pac} & \text{6.111 Lab} \\ \text{6.111 Lab} & \text{Stata Center} & \text{6.111 Lab} \\ \text{Stata Center} & \text{Kresge} & \text{Building 34} \end{array}$$
            (a) Given ones forever (1111…), where does it end up? (b) Given 0101… forever, which place does it never visit? (c) What state, as 3 bits, does the plan 1-1-0-1 leave it in?`,
            parts: [bchoice('(a) Ends up at', LOC, '6.111 Lab'), bchoice('(b) Never visits', LOC, '6.111 Lab'), bbits('(c) State after 1-1-0-1', '101', 'e.g. 010')],
            hints: [T`Step through the table from Killian, one input bit at a time.`, T`For (b), list the places the 0-1 pattern passes through until it repeats.`],
            steps: [T`(a) On 1s: Killian → Kresge → Student Center → Building 34 → 6.111 Lab, which stays put on 1: it ends at the 6.111 Lab.`, T`(b) On 0, 1, 0, 1, …: Killian (0) → Killian (1) → Kresge (0) → Z-Center (1) → Student Center (0) → Stata Center (1) → Building 34 (0) → Syd-Pac (1) → Killian, and round again. Every place but the 6.111 Lab is visited.`, T`(c) 1 → Kresge, 1 → Student Center, 0 → Stata Center, 1 → Building 34, which is 101.`],
            verify: () => {
                const next = {Killian: ['Killian', 'Kresge'], Kresge: ['Z-Center', 'Student Center'], 'Z-Center': ['Syd-Pac', 'Student Center'], 'Syd-Pac': ['Syd-Pac', 'Killian'],
                    'Student Center': ['Stata Center', 'Building 34'], 'Building 34': ['Syd-Pac', '6.111 Lab'], '6.111 Lab': ['Stata Center', '6.111 Lab'], 'Stata Center': ['Kresge', 'Building 34']};
                const run = bits => bits.reduce((s, b) => next[s][b], 'Killian');
                const seen = new Set(['Killian']);
                let s = 'Killian';
                for (let k = 0; k < 64; k++) { s = next[s][k % 2]; seen.add(s); }
                const never = LOC.filter(p => !seen.has(p));
                return [run(Array(40).fill(1)), never.length === 1 ? never[0] : null, LOC.indexOf(run([1, 1, 0, 1])).toString(2).padStart(3, '0')];
            }})
    ]);

    /* ---------------- Problem set 3: adder timing, a multiplier, VGA ---------------- */
    chapter('mit6111', {slug: 'ps3', title: 'Problem set 3', word: 'problem', url: url('pset3'), topic: 'digital', level: 2, from: FROM, minutes: '10–20 min',
        prereq: 'Ripple-carry addition with propagate and generate; two’s complement; clock frequency and period.',
        idea: 'A carry-bypass adder lets a block whose bits all propagate pass its carry-in straight on, so the worst path ripples through the first and last blocks only and hops the middle ones. Video timing is counting: pixels per line and lines per frame, with blanking and sync around the visible picture.'}, [
        Q('1', {title: 'Critical path of a carry-bypass adder', figs: ['ps3-1'], text: T`The figure is a 16-bit carry-bypass adder in blocks of four. Take these delays: producing $P_i, G_i$ from $A_i, B_i$, 1 unit; from $P_i$, $G_i$ and the carry-in to the carry out or the sum of a full adder, 1 unit; a 2:1 multiplexer, 1 unit; producing BP from the propagate signals, 1 unit. (a) What is the worst-case delay to the first block’s carry out $C_{o,3}$? (b) What is the worst-case propagation delay of the whole 16-bit adder?`,
            parts: [bint('(a) Delay to the first block’s carry out', 5), bint('(b) Worst-case delay', 12)],
            hints: [T`The longest path starts in the first block (rippling through it, since a block that generates cannot be bypassed), hops the middle blocks through their multiplexers, and ends rippling through the last block to its last sum.`, T`The BP signals are ready at 2 units, long before the carry reaches any multiplexer.`],
            steps: [T`(a) In the first block: $P, G$ at 1, then four full adders in a row: $C_{o,3}$ at $1 + 4 = 5$.`, T`(b) The carry out of the first block passes three multiplexers (blocks 1 and 2 bypassed, plus the first block’s own): $5 + 3 = 8$ at the carry into bit 12.`, T`It then ripples through bits 12, 13 and 14 to reach bit 15 at 11, and $S_{15}$ is ready one unit later: $5 + 3 + 4 = 12$ units, as the course finds.`],
            verify: () => [skipDelay([4], {pg: 1, c: 1, s: 1, mux: 1, gp: 1}, false), skipDelay([4, 4, 4, 4], {pg: 1, c: 1, s: 1, mux: 1, gp: 1}, true)]}),
        Q('2', {title: 'Width of a two’s-complement product', level: 1, text: T`An 8 × 8 two’s-complement multiplier takes $X[7{:}0]$ and $Y[7{:}0]$, each from −128 to 127, and gives the two’s-complement product $Z$. (a) How many bits must $Z$ have so that every product fits? What are (b) the largest and (c) the most negative products?`,
            parts: [bint('(a) Bits in Z', 16), bint('(b) Largest product', 16384), bint('(c) Most negative product', -16256)],
            hints: [T`The extremes come from the extreme operands. Which pair gives the largest positive product?`, T`$n$ two’s-complement bits hold $-2^{n-1}$ to $2^{n-1} - 1$.`],
            steps: [T`(b) The largest product is $(-128)(-128) = 16384 = 2^{14}$.`, T`(c) The most negative is $(-128)(127) = -16256$.`, T`(a) 15 bits reach only $2^{14} - 1 = 16383$, one short of 16384, so $Z$ needs 16 bits, the sum of the input widths.`],
            verify: () => {
                let hi = -Infinity, lo = Infinity;
                for (let x = -128; x < 128; x++) for (let y = -128; y < 128; y++) { hi = Math.max(hi, x * y); lo = Math.min(lo, x * y); }
                let n = 1;
                while (hi > 2 ** (n - 1) - 1 || lo < -(2 ** (n - 1))) n++;
                return [n, hi, lo];
            }}),
        Q('4', {title: 'VGA timing', text: T`A 640 × 480 VGA display is driven by a 31.5 MHz pixel clock, made from the lab kit’s 27 MHz clock by a clock manager that multiplies by 7 and divides by 6. Each line is 640 visible pixels, then a front porch of 16 pixel clocks, a horizontal sync pulse of 96 and a back porch of 48. Each frame is 480 visible lines, then a front porch of 11 lines, a vertical sync pulse of 2 lines and a back porch of 32. Find (a) the pixel clocks per line, (b) the lines per frame, (c) the refresh rate, (d) the line rate and (e) the length of the horizontal sync pulse. (f) How many bits do the pixel counter and (g) the line counter need, counting up from 0? A 10 × 10 checkerboard fills the visible screen: (h) how wide and (i) how tall is each square?`,
            parts: [bint('(a) Pixel clocks per line', 800), bint('(b) Lines per frame', 525), bnum('(c) Refresh rate', 75, 'Hz'), bnum('(d) Line rate', 39.375, 'kHz'), bnum('(e) Horizontal sync pulse', 96 / 31.5, 'µs'), bint('(f) Pixel counter bits', 10), bint('(g) Line counter bits', 10), bint('(h) Square width', 64, 'pixels'), bint('(i) Square height', 48, 'lines')],
            hints: [T`Add the blanking intervals to the visible part. One frame takes (pixels per line) × (lines per frame) pixel clocks.`, T`The pixel counter must reach 799 and the line counter 524.`],
            steps: [T`(a) $640 + 16 + 96 + 48 = 800$ pixel clocks per line. (b) $480 + 11 + 2 + 32 = 525$ lines per frame.`, T`(c) A frame is $800 \times 525 = 420{,}000$ clocks: $31.5\,\text{MHz}/420{,}000 = 75\,\text{Hz}$. (d) Lines come at $31.5\,\text{MHz}/800 = 39.375\,\text{kHz}$.`, T`(e) The pulse is 96 clocks of $1/31.5\,\text{MHz} = 31.75\,\text{ns}$: $96/31.5\,\text{MHz} = 3.05\,\mu\text{s}$.`, T`(f), (g) $2^9 = 512$ is too few for 0–799 and for 0–524; $2^{10} = 1024$ is enough: 10 bits each.`, T`(h), (i) $640/10 = 64$ pixels wide and $480/10 = 48$ lines tall.`],
            verify: () => {
                const clk = 27e6 * 7 / 6, line = [640, 16, 96, 48], frame = [480, 11, 2, 32], sum = a => a.reduce((s, v) => s + v, 0);
                let px = 0, ln = 0, clocks = 0, lines = 0;
                do { clocks++; if (++px === sum(line)) { px = 0; lines++; if (++ln === sum(frame)) ln = 0; } } while (px || ln); // one whole frame, clock by clock
                const bits = n => Math.ceil(Math.log2(n));
                return [clocks / lines, lines, clk / clocks, clk / (clocks / lines) / 1e3, line[2] / clk * 1e6, bits(sum(line)), bits(sum(frame)), line[0] / 10, frame[0] / 10];
            }})
    ]);

    /* ---------------- Quiz 2006 ---------------- */
    const D06 = {pg: 1, c: 1, s: 2, mux: 2, gp: 1}; // the delays of the 2006 and 2004 quizzes
    /* The gated SR latch of the 2006 quiz with unit-delay NOR gates updated together: the states (Q, Q-bar) it passes. */
    const srRun = (S, R, C, q, qb, steps = 16) => { const seen = []; for (let k = 0; k < steps; k++) { const a = S & C, b = R & C; [qb, q] = [nor(a, q), nor(qb, b)]; seen.push([q, qb]); } return seen; };
    chapter('mit6111', {slug: 'quiz2006', title: 'Quiz 2006', word: 'problem', url: url('quiz_06'), topic: 'digital', level: 3, from: FROM, minutes: '15–25 min',
        prereq: 'Latches and edge-triggered registers; JK flip-flops; carry-skip adders; binary-weighted DACs; how a memory array is addressed.',
        idea: 'The course’s Spring 2006 quiz: what a clocked latch does when both inputs are set, building a JK register from a D register, the critical path of a carry-skip adder, glitches from a combinational clock and from skewed DAC bits, and how an SRAM’s address splits between its row and column decoders.'}, [
        Q('1', {title: 'A clocked SR latch and a JK counter', figs: ['quiz2006-1a'], text: T`(a) In the circuit shown, S and R are each gated by CLK into a pair of cross-coupled NOR gates. What kind of sequential block is it? With $S = R = 1$, what happens to $Q$ and $\overline{Q}$ when CLK falls from 1 to 0? (b) A JK positive-edge-triggered register is built from a D positive-edge-triggered register and logic gates, with next state $Q^+$ given by $J K = 00$: $Q$; $01$: 0; $10$: 1; $11$: $\overline{Q}$. Give its D input as a minimal sum of products in $J$, $K$ and $Q$. (c) A 2-bit synchronous counter, $00 \to 01 \to 10 \to 11 \to 00$, is built from two such JK registers, with outputs $Q_1$ (the MSB) and $Q_0$, using as few added gates as possible. Give $J_1$, $K_1$, $J_0$ and $K_0$ as minimal functions of $Q_1$ and $Q_0$, using every don’t-care the JK table allows (an input tied high is typed 1).`,
            parts: [bchoice('(a) The block is', ['a clocked (level-sensitive) SR latch', 'an edge-triggered SR flip-flop', 'a JK flip-flop'], 'a clocked (level-sensitive) SR latch'), bchoice('(a) With S = R = 1, as CLK falls', ['Q = 1, Q-bar = 0', 'Q = 0, Q-bar = 1', 'both stay 0', 'they race and may oscillate: unpredictable'], 'they race and may oscillate: unpredictable'),
                blogic('(b) D', ['J', 'K', 'Q'], "JQ' + K'Q"), blogic('(c) J₁', Q2, 'Q0', {dc: [2, 3]}), blogic('(c) K₁', Q2, 'Q0', {dc: [0, 1]}), blogic('(c) J₀', Q2, '1', {dc: [1, 3]}), blogic('(c) K₀', Q2, '1', {dc: [0, 2]})],
            hints: [T`While CLK = 1 the AND gates pass S and R, and both NOR outputs are forced to 0. When CLK falls, both AND outputs drop together: what does each NOR gate then see?`, T`For a JK register, a 0 → 1 change needs $J = 1$ ($K$ is a don’t-care), 1 → 1 needs $K = 0$ ($J$ a don’t-care), and so on. $Q_0$ toggles on every clock; $Q_1$ toggles when $Q_0 = 1$.`],
            steps: [T`(a) While CLK = 1 the outputs follow S and R (a 1 on S sets $Q$ while the clock is still high): a level-sensitive, clocked SR latch.`, T`With $S = R = 1$ and CLK = 1, both NOR gates have a 1 input: $Q = \overline{Q} = 0$. When CLK falls, both gates see 0, 0 at once and both rise; then each sees a 1 and both fall, and so on. They race: the latch may oscillate, and the state it settles in is unpredictable.`, T`(b) $Q^+ = 1$ for $J = 1, Q = 0$ and for $K = 0, Q = 1$: $D = J\,\overline{Q} + \overline{K}\,Q$.`, T`(c) $Q_1$ goes 0 → 0, 0 → 1, 1 → 1, 1 → 0 from states 00, 01, 10, 11, so $J_1 = 0, 1, \text{X}, \text{X}$ and $K_1 = \text{X}, \text{X}, 0, 1$: $J_1 = K_1 = Q_0$.`, T`$Q_0$ toggles every time, so $J_0 = 1, \text{X}, 1, \text{X}$ and $K_0 = \text{X}, 1, \text{X}, 1$: $J_0 = K_0 = 1$. The counter needs no added gates.`],
            verify: () => {
                const settle = (S, R, C, q, qb) => srRun(S, R, C, q, qb).at(-1);
                const [q0, qb0] = settle(0, 0, 1, 0, 1), level = settle(1, 0, 1, q0, qb0)[0] === 1; // S rises with CLK held high
                const [q1, qb1] = settle(1, 1, 1, 0, 1), after = srRun(1, 1, 0, q1, qb1).slice(-4).map(s => s.join(''));
                const race = new Set(after).size > 1 ? 'they race and may oscillate: unpredictable' : after[0] === '10' ? 'Q = 1, Q-bar = 0' : after[0] === '01' ? 'Q = 0, Q-bar = 1' : 'both stay 0';
                const jk = (j, k, q) => j && k ? 1 - q : j ? 1 : k ? 0 : q;
                const exc = bit => { const J = [], Kk = []; for (let s = 0; s < 4; s++) { const q = (s >> bit) & 1, n = (((s + 1) % 4) >> bit) & 1; J[s] = q ? 0 : n; Kk[s] = q ? 1 - n : 0; } return [J, Kk]; }; // don't-care rows filled with 0
                const [J1, K1] = exc(1), [J0, K0] = exc(0);
                return [level ? 'a clocked (level-sensitive) SR latch' : 'an edge-triggered SR flip-flop', race, tt(3, jk), J1, K1, J0, K0];
            }}),
        Q('2', {title: 'Carry-skip adders', figs: ['quiz2006-2a', 'quiz2006-2d'], text: T`(a) The first figure is a 16-bit carry-skip adder in blocks of four, each + a one-bit full adder. The delays: the PG block (producing $P_i, G_i$ from $A_i, B_i$), 1; $C_{out,i}$ from $P_i$, $G_i$ and $C_{in,i}$, 1; $S_i$ once $C_{in,i}$, $P_i$, $G_i$ are valid, 2; a 2:1 multiplexer, 2; the group propagate $GP_i$ once the propagates are ready, 1. What is the delay of the critical path? (b) What is it for a 32-bit adder of eight blocks of 4, again with no multiplexer on the last block? (c) For the group propagate $GP_i$, a product of propagate signals, how must each bit’s propagate be computed? (d) The second figure is a 32-bit adder with unequal blocks: 1, 3, 5, 7, 7, 5, 3 and 1 bits, with no multiplexer on the last. What is the delay of its critical path, with the same delays?`,
            parts: [bint('(a) 16-bit delay', 16), bint('(b) 32-bit delay, equal blocks', 24), bchoice('(c) Each propagate must be', ['P = A + B', 'P = A ⊕ B', 'either'], 'P = A ⊕ B'), bint('(d) 32-bit delay, unequal blocks', 18)],
            hints: [T`The worst path generates a carry in the first bit, ripples to the end of the first block, skips the middle blocks through their multiplexers, and ripples through the last block to its last sum. The GP signals (ready at 2) are never late.`, T`For (c), think of a block in which every bit has $A = B = 1$: does its carry-out depend on its carry-in? For (d), try where the first carry is generated and where the ripple ends.`],
            steps: [T`(a) A carry generated in bit 0 is ready at $1 + 1 = 2$ and ripples to $C_{out,3}$ at 5. Three multiplexers bring it to bit 12 at $5 + 3 \times 2 = 11$; it ripples through bits 12–14 to reach bit 15 at 14, and $S_{15}$ is ready at $14 + 2 = 16$.`, T`(b) The same path with seven multiplexers: $5 + 7 \times 2 + 3 + 2 = 24$.`, T`(c) The multiplexer passes the block’s carry-in when $GP = 1$, which is right only if every bit passes its carry-in on. With $P = A + B$, a bit with $A = B = 1$ counts as propagating although it generates a carry, so a block can skip a carry it should have made: $P$ must be $A \oplus B$.`, T`(d) A carry generated in bit 0 (ready at 2) leaves block 0 through its multiplexer at 4; the next six multiplexers each add 2, to 16 at bit 31, and $S_{31}$ is ready at 18. Rippling instead to the end of any later block arrives at the same time, which is the point of the unequal blocks: 18, against 24 for equal blocks.`],
            verify: () => {
                let orOk = true, xorOk = true; // one block of four, every input and carry-in
                for (let A = 0; A < 16; A++) for (let B = 0; B < 16; B++) for (let cin = 0; cin < 2; cin++) {
                    const carry = (A + B + cin) >> 4;
                    if (((A | B) === 15 ? cin : carry) !== carry) orOk = false;
                    if (((A ^ B) === 15 ? cin : carry) !== carry) xorOk = false;
                }
                return [skipDelay([4, 4, 4, 4], D06, false), skipDelay(Array(8).fill(4), D06, false), orOk && xorOk ? 'either' : xorOk ? 'P = A ⊕ B' : 'P = A + B', skipDelay([1, 3, 5, 7, 7, 5, 3, 1], D06, false)];
            }}),
        Q('3', {title: 'Glitches', figs: ['quiz2006-3c'], text: T`(a) A 1 Hz enable is made by comparing a 25-bit counter, clocked at 27 MHz and reset synchronously, with 26,999,999 in combinational logic; the comparator’s output is used as the clock of a register that should load once a second. What is the main problem? (b) What fully synchronous fix gives the same function? (c) The figure is a 2-bit DAC with binary-weighted current sources: $2I$ is steered to the output by $b_1$ and $I$ by $b_0$, and the output current flows through $R$. The bits come from registers but may reach the switches at different times. With $I = 50\,\mu\text{A}$ and $R = 2\,\text{k}\Omega$, what are the LSB and the full-scale output, and what is the key problem? (d) The fix uses only unit sources $I$, each switched by one bit of a thermometer code $T_1, T_2, T_3$ ($T_k = 1$ when the code $b_1 b_0$ is at least $k$). Give $T_1$, $T_2$ and $T_3$ as minimal functions of $b_1$ and $b_0$; how many unit sources does it take?`,
            parts: [bchoice('(a) The main problem', ['the comparator output can glitch, and a glitch clocks the register', 'the enable comes one clock late', 'the counter overflows'], 'the comparator output can glitch, and a glitch clocks the register'),
                bchoice('(b) A synchronous fix', ['clock the register with CLK and use the comparator output as its enable', 'add a delay after the comparator', 'clock the register on the counter’s top bit'], 'clock the register with CLK and use the comparator output as its enable'),
                bnum('(c) LSB', 0.1, 'V'), bnum('(c) Full-scale output', 0.3, 'V'), bchoice('(c) The key problem', ['a code change can pass through a wrong code: a glitch', 'the output is not monotonic', 'the full scale is too small'], 'a code change can pass through a wrong code: a glitch'),
                blogic('(d) T₁', B2, 'b1 + b0'), blogic('(d) T₂', B2, 'b1'), blogic('(d) T₃', B2, 'b1b0'), bint('(d) Unit current sources', 3)],
            hints: [T`Many counter bits change at once, and the comparator’s output can pulse briefly before it settles. A clock must never glitch.`, T`The output is $R(2I\,b_1 + I\,b_0)$. Going from 01 to 10, both bits change; if $b_1$ arrives first the code is briefly 11, if $b_0$ arrives first it is briefly 00.`],
            steps: [T`(a) Several counter bits change at each count, so the comparator’s output can glitch, and every glitch is a clock edge for the register: it may load at the wrong time.`, T`(b) Clock the register with the same 27 MHz clock and use the comparator’s output as its enable (a multiplexer feeding $Q$ back when the enable is low): every register sees one clock, and a glitch that settles before the edge does no harm.`, T`(c) The LSB is $IR = 50\,\mu\text{A} \times 2\,\text{k}\Omega = 0.1\,\text{V}$; code 11 gives $3IR = 0.3\,\text{V}$. Going from 01 (0.1 V) to 10 (0.2 V), the output can pass through 0.3 V or 0 V while the bits disagree: a glitch.`, T`(d) Codes 0–3 turn on 0–3 unit sources: $T_1 = b_1 + b_0$, $T_2 = b_1$, $T_3 = b_1 b_0$, with 3 sources. From 01 to 10 only $T_2$ changes, so no wrong code can appear.`],
            verify: () => {
                const I = 50e-6, R = 2e3, v = code => R * I * (2 * (code >> 1) + (code & 1));
                const lo = Math.min(v(1), v(2)), hi = Math.max(v(1), v(2)), between = [0b11, 0b00].map(v); // 01 → 10 with b1 first, then with b0 first
                const glitch = between.some(x => x < lo || x > hi), monotonic = [0, 1, 2].every(c => v(c + 1) > v(c));
                return [null, null, v(1) - v(0), v(3), glitch ? 'a code change can pass through a wrong code: a glitch' : monotonic ? null : 'the output is not monotonic',
                    ...[1, 2, 3].map(k => tt(2, (b1, b0) => 2 * b1 + b0 >= k)), 3];
            }}),
        Q('4', {title: 'Organizing an SRAM', level: 2, text: T`The 6264 memory is an 8192 × 8-bit chip. It is built as an array in which each row stores 32 eight-bit words (256 bits): a row decoder drives one wordline, and a column decoder picks one 8-bit word from the row. How many (a) rows are there, (b) address bits go into the row decoder and (c) into the column decoder, and (d) how many address bits are there in all?`,
            parts: [bint('(a) Rows', 256), bint('(b) Row-decoder inputs', 8), bint('(c) Column-decoder inputs', 5), bint('(d) Address bits', 13)],
            hints: [T`Count the bits: $8192 \times 8$, shared out 256 to a row.`, T`A decoder with $n$ inputs picks one of $2^n$ outputs.`],
            steps: [T`(a) $8192 \times 8 = 65{,}536$ bits, at 256 per row: 256 rows.`, T`(b) Choosing one of $256 = 2^8$ rows takes 8 address bits.`, T`(c) Choosing one of the 32 words in a row takes $\log_2 32 = 5$ bits.`, T`(d) $8 + 5 = 13 = \log_2 8192$ address bits.`],
            verify: () => { const rows = 8192 * 8 / 256, lg = n => { let b = 0; while (2 ** b < n) b++; return b; }; return [rows, lg(rows), lg(256 / 8), lg(8192)]; }})
    ]);

    /* ---------------- Quiz 2004 ---------------- */
    /* The register of the 2004 quiz, switch by switch, in steps of 1/K inverter delay (values 0, 1 and 2 for unknown).
       Each latch is an input switch, three inverters, and a feedback switch from the third inverter's output back to the
       first one's. The node before an open input switch keeps its charge, so the first inverter keeps driving: while the
       feedback switch is closed, its node is known only if the first inverter and the loop agree. */
    const register = (T0, clk, d, o) => {
        const inv = x => x === 2 ? 2 : 1 - x, agree = (a, b) => a === b ? a : 2;
        const M0 = [], N1 = [], N2 = [], N3 = [], S0 = [], P1 = [], P2 = [], P3 = [];
        const at = (arr, t, init) => t >= 0 ? arr[t] : init;
        for (let t = 0; t < T0; t++) {
            const c = clk(t);
            M0[t] = c ? at(M0, t - 1, o) : d(t);
            N2[t] = inv(at(N1, t - K, 1 - o)); N3[t] = inv(at(N2, t - K, o));
            N1[t] = c ? agree(inv(at(M0, t - K, o)), N3[t]) : inv(at(M0, t - K, o));
            S0[t] = c ? N3[t] : at(S0, t - 1, 1 - o);
            P2[t] = inv(at(P1, t - K, o)); P3[t] = inv(at(P2, t - K, 1 - o));
            P1[t] = c ? inv(at(S0, t - K, 1 - o)) : agree(inv(at(S0, t - K, 1 - o)), P3[t]);
        }
        return P3;
    };
    const VER = {
        a: ['two registers, as intended', 'only one register stage', 'no register at all'], af: ['nonblocking: q1 <= in; q2 <= q1;', 'add in to the sensitivity list', 'declare q1 and q2 as wires'],
        b: ['purely combinational', 'a latch (out holds when sel = 11)', 'a flip-flop'], bf: ["add default: out = 1'bx;", 'add posedge to the sensitivity list', 'use out <= instead of out ='],
        c: ['nothing: it counts once per visit to 10', 'count = count + 1 is a combinational loop', 'the state never resets'], cf: ["increment count in a clocked block when state == 2'b10", 'add count to the sensitivity list', 'make next a wire']
    };
    chapter('mit6111', {slug: 'quiz2004', title: 'Quiz 2004', word: 'problem', url: url('quiz'), topic: 'digital', level: 3, from: FROM, minutes: '15–25 min',
        prereq: 'Latches, registers and their setup and hold times; carry-skip adders; two’s complement; lookup tables; Verilog always blocks.',
        idea: 'The course’s Spring 2004 quiz: timing a master-slave register switch by switch, the delay of a carry-skip adder as it grows, sizing an accumulator, a carry-out mux with the wrong select, building a 5-input function from 4-input lookup tables, and three Verilog blocks that do not build the hardware their authors meant.'}, [
        Q('1', {title: 'A master-slave register', figs: ['quiz2004-1'], text: T`The register shown is two inverting latches. Each inverter has a delay of 1, the switches are ideal, a switch is closed when its control input is high, and $\overline{\text{CLK}}$ is the exact complement of CLK (no delay). (a) Is it positive or negative edge-triggered? (b) What are its setup time $t_{su}$, hold time $t_{hold}$ and clock-to-Q delay $t_{cq}$, in inverter delays?`,
            parts: [bchoice('(a) Type', ['positive edge-triggered', 'negative edge-triggered'], 'positive edge-triggered'), bint('(b) Setup time', 3), bint('(b) Hold time', 0), bint('(b) Clock-to-Q delay', 3)],
            hints: [T`The master’s input switch is closed while CLK = 0 and the slave’s while CLK = 1. When does the slave first see what the master captured?`, T`When the master’s feedback switch closes, the value must already have gone through all three of its inverters, or the loop and the first inverter disagree.`],
            steps: [T`(a) The master follows D while CLK = 0 and holds when CLK rises; at that moment the slave opens and passes the held value on: positive edge-triggered.`, T`(b) Setup: when CLK rises, the master’s loop closes from the third inverter’s output back to the first one’s, which still drives that node from the stored input. The new D must have passed all three inverters by then, or the two disagree: $t_{su} = 3$.`, T`Hold: the master’s input switch opens exactly as CLK rises, so D may change at once: $t_{hold} = 0$.`, T`Clock-to-Q: the master’s output is settled at the edge; it passes the slave’s switch and three inverters: $t_{cq} = 3$.`],
            verify: () => {
                const t0 = 15 * K, T0 = t0 + 25 * K, steady = (q, v) => q.slice(-3 * K).every(x => x === v), rise = t => t >= t0;
                const setup = least(s => steady(register(T0, rise, t => t >= t0 - s ? 1 : 0, 0), 1)), hold = least(h => steady(register(T0, rise, t => t >= t0 + h ? 0 : 1, 1), 1));
                const q = register(T0, rise, () => 1, 0), tcq = (q.findIndex((v, t) => t >= t0 && v === 1) - t0) / K;
                const sq = t => Math.floor(t / (8 * K)) % 2 === 1, w = register(T0, sq, t => t >= 4 * K ? 1 : 0, 0), tq = w.findIndex(v => v === 1) - 3 * K;
                return [sq(tq) && !sq(tq - 1) ? 'positive edge-triggered' : !sq(tq) && sq(tq - 1) ? 'negative edge-triggered' : null, setup, hold, tcq];
            }}),
        Q('3', {title: 'Adder delay, accumulator width, carry-out logic', figs: ['quiz2004-3c', 'quiz2004-3d'], text: T`(a) An $N$-bit carry-skip adder is built from blocks of 4 bits: each bit has a PG block making $P_i, G_i$, carry logic and sum logic, the carry ripples through each block, and every block but the last ends in a 2:1 multiplexer that passes the block’s carry-in when its group propagate is 1. The delays: $P_i, G_i$ from $A_i, B_i$, 1; the carry logic, 1; the sum logic, 2; a multiplexer, 2; the group propagate, 1. What is the delay for $N = 64$ bits, and for $N = 128$? (b) A 64-tap filter uses the accumulator of the first figure: 8-bit two’s-complement inputs and coefficients make 16-bit products, sign-extended and added into a register over 64 clocks. How many bits must the adder have so that no sum overflows? (c) The second figure is a proposed carry-out circuit: AB on the multiplexer’s input 0, $C_{in}$ on input 1, and $A + B$ as the select. For which inputs $A\,B\,C_{in}$ is $C_{out}$ wrong? Keeping the data inputs, what select signal makes it right?`,
            parts: [bint('(a) Delay for N = 64', 40), bint('(a) Delay for N = 128', 72), bint('(b) Adder bits', 22), bbits('(c) The wrong row, A B Cin', '110', 'e.g. 011'), blogic('(c) A correct select', ['A', 'B'], 'A ^ B', {lits: 4})],
            hints: [T`Count the delay as the first block’s ripple, one multiplexer per block in between, and the last block’s ripple and sum: it grows by one multiplexer delay per extra block.`, T`The largest product is $(-128)(-128) = 2^{14}$; 64 of them add up to $2^{20}$. For (c), when $A = B = 1$ the select is 1: what does the multiplexer pass?`],
            steps: [T`(a) The first block takes 5 to its carry-out; each of the $N/4 - 1$ multiplexers adds 2; the last block ripples 3 and the sum takes 2: $5 + 2(N/4 - 1) + 5 = N/2 + 8$. That is 40 for $N = 64$ and 72 for $N = 128$.`, T`(b) Products range from $(-128)(127) = -16256$ to $(-128)(-128) = 16384$, so 64 of them sum to at most $64 \times 16384 = 2^{20}$. A two’s-complement number up to $2^{20}$ needs 22 bits: 16 bits plus $\log_2 64 = 6$.`, T`(c) With $A = B = 1$ the select $A + B$ is 1 and the multiplexer passes $C_{in}$, but the carry-out must be 1: it is wrong for $A\,B\,C_{in} = 110$.`, T`The select must be 1 exactly when the carry-out equals $C_{in}$, that is when one of $A$, $B$ is 1: $A \oplus B$, the propagate signal.`],
            verify: () => {
                let hi = -Infinity, lo = Infinity;
                for (let x = -128; x < 128; x++) for (let y = -128; y < 128; y++) { hi = Math.max(hi, x * y); lo = Math.min(lo, x * y); }
                let n = 1;
                while (64 * hi > 2 ** (n - 1) - 1 || 64 * lo < -(2 ** (n - 1))) n++;
                const maj = (a, b, c) => (a + b + c) >> 1, wrong = [];
                for (let r = 0; r < 8; r++) { const [a, b, c] = [r >> 2, (r >> 1) & 1, r & 1]; if (((a | b) ? c : a & b) !== maj(a, b, c)) wrong.push(`${a}${b}${c}`); }
                const sel = tt(2, (a, b) => [0, 1].every(c => c === maj(a, b, c)) ? 1 : 0);
                return [skipDelay(Array(16).fill(4), D06, false), skipDelay(Array(32).fill(4), D06, false), n, wrong.length === 1 ? wrong[0] : null, sel];
            }}),
        Q('4', {title: 'A 5-input function from 4-input lookup tables', text: T`An FPGA has three identical lookup tables, each a 16 × 1 SRAM with address inputs $A_3$–$A_0$ and one output. With no other parts, they implement an arbitrary function $Y$ of five inputs $in_4$–$in_0$, wired like this: SRAM1 and SRAM2 both take $in_3, in_2, in_1, in_0$; SRAM1 stores the half of $Y$’s truth table with $in_4 = 0$ and SRAM2 the half with $in_4 = 1$. SRAM3 takes $in_4$ on $A_2$, SRAM1’s output on $A_1$ and SRAM2’s output on $A_0$, with $A_3$ tied to 0; its output is $Y$. (a) What does SRAM3 store at addresses $A_2 A_1 A_0 = 000$ to $111$? (b) What function of $A_2$, $A_1$, $A_0$ is that?`,
            parts: [bbits('(a) SRAM3’s bits for A2 A1 A0 = 000 … 111', '00110101', 'e.g. 0110 1001'), blogic('(b) SRAM3’s function', ['A2', 'A1', 'A0'], "A2'A1 + A2A0")],
            hints: [T`$Y$ is SRAM1’s output when $in_4 = 0$ and SRAM2’s when $in_4 = 1$. What does SRAM3 have to do with its three inputs?`, T`It is a 2-to-1 multiplexer, with $A_2$ as the select.`],
            steps: [T`SRAM3 must pass $A_1$ (SRAM1’s output) when $A_2 = in_4 = 0$ and $A_0$ (SRAM2’s) when $A_2 = 1$: a 2-to-1 multiplexer.`, T`(a) For $A_2 = 0$ the output is $A_1$: 0, 0, 1, 1 at addresses 000–011; for $A_2 = 1$ it is $A_0$: 0, 1, 0, 1 at 100–111. SRAM3 stores 0011 0101.`, T`(b) $Y = \overline{A_2}\,A_1 + A_2\,A_0$.`],
            verify: () => {
                const rnd = lcg(2004), need = Array(8).fill(null);
                let clash = false;
                for (let k = 0; k < 64; k++) { // random 5-input functions: what SRAM3 must hold for each to come out right
                    const Y = Array.from({length: 32}, () => rnd() < 0.5 ? 1 : 0);
                    for (let x = 0; x < 32; x++) { const i4 = x >> 4, low = x & 15, addr = (i4 << 2) | (Y[low] << 1) | Y[16 + low]; if (need[addr] !== null && need[addr] !== Y[x]) clash = true; need[addr] = Y[x]; }
                }
                return clash || need.includes(null) ? [null, null] : [need.join(''), need];
            }}),
        Q('5', {title: 'Verilog that builds the wrong hardware', level: 2, text: T`(a) This block is meant to be a synchronizer of two registers in a row:
            $$\begin{array}{l} \texttt{always @(posedge clk) begin} \\ \quad \texttt{q1 = in;} \\ \quad \texttt{q2 = q1;} \\ \texttt{end} \end{array}$$
            What does it build, and what is the fix? (b) This block should be a purely combinational 3:1 multiplexer (sel = 11 is a don’t-care):
            $$\begin{array}{l} \texttt{always @(a or b or c or sel)} \\ \quad \texttt{case (sel)} \\ \quad\quad \texttt{2'b00: out = a;} \\ \quad\quad \texttt{2'b01: out = b;} \\ \quad\quad \texttt{2'b10: out = c;} \\ \quad \texttt{endcase} \end{array}$$
            What does it build, and what is the fix? (c) A four-state machine should increment a 4-bit counter in state 10. Its state register is clocked, but the count is updated in its combinational block:
            $$\begin{array}{l} \texttt{always @(state or reset) begin} \\ \quad \texttt{if (reset) count = 4'b0000;} \\ \quad \texttt{case (state)} \\ \quad\quad \texttt{2'b00: next = 2'b01;} \\ \quad\quad \texttt{2'b01: next = 2'b10;} \\ \quad\quad \texttt{2'b10: begin next = 2'b11; count = count + 1; end} \\ \quad\quad \texttt{2'b11: next = 2'b00;} \\ \quad \texttt{endcase} \\ \texttt{end} \end{array}$$
            What is the major problem when it is synthesized, and what is the fix?`,
            parts: [bchoice('(a) It builds', VER.a, VER.a[1]), bchoice('(a) The fix', VER.af, VER.af[0]), bchoice('(b) It builds', VER.b, VER.b[1]), bchoice('(b) The fix', VER.bf, VER.bf[0]), bchoice('(c) The problem', VER.c, VER.c[1]), bchoice('(c) The fix', VER.cf, VER.cf[0])],
            hints: [T`A blocking assignment (=) takes effect at once, so the next line already sees the new value. A combinational block must assign its output on every path.`, T`In hardware, count = count + 1 outside a clocked block is an adder whose output feeds its own input, with no register to break the loop.`],
            steps: [T`(a) With blocking assignments, q1 takes in and q2 at once takes the new q1: both hold in, and synthesis builds only one register. Nonblocking assignments, q1 <= in; q2 <= q1;, give two registers in a row.`, T`(b) For sel = 11 nothing is assigned, so out must keep its old value: a latch is inferred. A default (default: out = 1'bx;), or a value set before the case, makes it combinational.`, T`(c) count = count + 1 in a combinational block is an adder feeding itself: a combinational loop (or a latch), so the count runs away instead of stepping once. Increment count in a clocked block, when state is 2'b10, and clear it there on reset.`],
            verify: () => {
                const ins = [0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 0];
                const latency = blocking => { let q1 = 0, q2 = 0; const out = ins.map(x => { if (blocking) { q1 = x; q2 = q1; } else [q1, q2] = [x, q1]; return q2; }); return [0, 1, 2].find(L => out.every((v, k) => v === (k >= L ? ins[k - L] : 0))); };
                const reg = L => L === 1 ? VER.a[0] : L === 0 ? VER.a[1] : null; // L clocks between in and q2 after the edge that samples it: 0 for one stage, 1 for two
                const assigned = withDefault => [0, 1, 2, 3].every(sel => sel < 3 || withDefault); // which sel values give out a value
                const fixedPoint = [...Array(16).keys()].some(c => ((c + 1) & 15) === c); // a settled value of count = count + 1
                let st = 0, cnt = 0; // the fix: a clocked count, for eight clocks after reset
                for (let k = 0; k < 8; k++) { if (st === 2) cnt = (cnt + 1) & 15; st = (st + 1) & 3; }
                return [reg(latency(true)), latency(false) === 1 ? VER.af[0] : null, assigned(false) ? VER.b[0] : VER.b[1], assigned(true) ? VER.bf[0] : null, fixedPoint ? VER.c[0] : VER.c[1], cnt === 2 ? VER.cf[0] : null];
            }})
    ]);

    /* ---------------- Quiz 1, Spring 2003 ---------------- */
    const NEXT1 = [1, 3, 6, 2, 0, 4, 7, 5]; // the counter's next state for states 0–7, from the quiz's table
    const col = (f, bit) => f.map(s => (s >> bit) & 1);
    chapter('mit6111', {slug: 'quiz1-2003', title: 'Quiz 1, 2003', word: 'problem', url: url('q1'), topic: 'digital', level: 2, from: FROM, minutes: '15–20 min',
        prereq: 'K-maps for three inputs; T flip-flops; setup, hold and contamination delays; tri-state buses.',
        idea: 'A counter is a next-state table: a K-map per bit gives D inputs, and the XOR of state and next state gives T inputs. Between registers the fastest path must still outlast the hold time, and on a shared bus one driver must let go before the next one drives.'}, [
        Q('1', {title: 'A counter from its next-state table', text: T`A counter with state $Q_2 Q_1 Q_0$ has next state $N_2 N_1 N_0$:` + tableTeX(['Q_2', 'Q_1', 'Q_0'], ['N_2', 'N_1', 'N_0'], [2, 1, 0].map(b => col(NEXT1, b))) + T`(a) Give $N_2$, $N_1$ and $N_0$ as minimal sums of products of $Q_2$, $Q_1$, $Q_0$. (b) Starting from 000, what state is it in after five clocks? (c) Built from three T flip-flops instead, what are the toggle inputs $T_2$, $T_1$ and $T_0$, as minimal sums of products? (d) What kind of counter is it?`,
            parts: [blogic('(a) N₂', Q3, "Q1Q0' + Q2Q0"), blogic('(a) N₁', Q3, "Q1Q0' + Q2'Q0"), blogic('(a) N₀', Q3, "Q2'Q1' + Q2Q1"), bbits('(b) State after five clocks', '111', 'e.g. 010'),
                blogic('(c) T₂', Q3, "Q2'Q1Q0' + Q2Q1'Q0'"), blogic('(c) T₁', Q3, "Q2'Q1'Q0 + Q2Q1Q0"), blogic('(c) T₀', Q3, "Q2'Q1'Q0' + Q2'Q1Q0 + Q2Q1'Q0 + Q2Q1Q0'"),
                bchoice('(d) It is', ['a binary up counter', 'a binary down counter', 'a Gray-code counter', 'a Johnson (twisted-ring) counter'], 'a Gray-code counter')],
            hints: [T`Read each column of the table onto its own K-map. A T flip-flop toggles when $T = 1$, so $T_i = Q_i \oplus N_i$: 1 wherever the bit changes.`, T`Follow the table from 000: 001, then 011, … How many bits change at each step?`],
            steps: [T`(a) $N_2$ is 1 in states 010, 101, 110, 111: $N_2 = Q_1\overline{Q_0} + Q_2 Q_0$. $N_1$ is 1 in 001, 010, 011, 110: $N_1 = Q_1\overline{Q_0} + \overline{Q_2}\,Q_0$. $N_0$ is 1 in 000, 001, 110, 111: $N_0 = \overline{Q_2}\,\overline{Q_1} + Q_2 Q_1$.`, T`(b) 000 → 001 → 011 → 010 → 110 → 111: after five clocks, 111.`, T`(c) $T_2 = 1$ where $Q_2$ changes, from 010 and 100: $T_2 = \overline{Q_2}\,Q_1\overline{Q_0} + Q_2\overline{Q_1}\,\overline{Q_0}$. $T_1 = 1$ from 001 and 111: $T_1 = \overline{Q_2}\,\overline{Q_1}\,Q_0 + Q_2 Q_1 Q_0$.`, T`$T_0 = 1$ from 000, 011, 101, 110, where an even number of bits are 1: $T_0 = \overline{Q_2 \oplus Q_1 \oplus Q_0}$, whose sum of products needs all four minterms, 12 literals.`, T`(d) Each step changes exactly one bit, and all eight states come round: 000, 001, 011, 010, 110, 111, 101, 100. It is a Gray-code counter.`],
            verify: () => {
                const st = Array(8).fill(0).map((_, r) => r), Tcol = b => st.map(s => ((s ^ NEXT1[s]) >> b) & 1);
                let s = 0;
                for (let k = 0; k < 5; k++) s = NEXT1[s];
                const ones = x => x.toString(2).replace(/0/g, '').length, cycle = new Set(st.reduce(a => [...a, NEXT1[a.at(-1)]], [0])).size === 8;
                const kind = cycle && st.every(x => ones(x ^ NEXT1[x]) === 1) ? 'a Gray-code counter' : st.every(x => NEXT1[x] === (x + 1) % 8) ? 'a binary up counter' : st.every(x => NEXT1[x] === (x + 7) % 8) ? 'a binary down counter' : null;
                return [col(NEXT1, 2), col(NEXT1, 1), col(NEXT1, 0), s.toString(2).padStart(3, '0'), Tcol(2), Tcol(1), Tcol(0), kind];
            }}),
        Q('3', {title: 'A hold violation and bus contention', level: 3, figs: ['quiz1-2003-3a', 'quiz1-2003-3b'], text: T`(a) In the first figure, two edge-triggered registers are connected directly. Each has a setup time of 4 ns, a hold time of 3 ns, a contamination delay of 1 ns and a propagation delay of 4 ns, and In is properly set up and held around the clock edge. What is the key problem? What is the least delay that must be added between the registers to fix it without changing the clock, and what is the fastest clock once a buffer of exactly that delay (contamination and propagation delays equal) is added? (b) The second figure is a memory like the 6264 (its second enable always asserted), enabled while $\overline{E}$ is low; $\overline{E}$ is driven by clk/E. The registers’ minimum and clock-to-Q delays are both 1 ns. The tri-state buffer takes 2 ns from its control input changing to its output driving 0 or 1, or going to Z. If either output_enable_b ($\overline{G}$) or $\overline{E}$ is pulled high, the memory releases the data bus 4 ns later. In the change from a read to a write shown, clock/E rises, then output_enable_b rises and write_b falls. What is the least delay before the tri-state control that avoids bus contention?`,
            parts: [bchoice('(a) The key problem', ['a setup-time violation', 'a hold-time violation', 'metastability'], 'a hold-time violation'), bnum('(a) Least added delay', 2, 'ns'), bnum('(a) Fastest clock with the buffer', 100, 'MHz'), bnum('(b) Least delay before the tri-state control', 1, 'ns')],
            hints: [T`After a clock edge the first register’s output can change after only 1 ns, but the second register needs its input held for 3 ns.`, T`For (b), find when the memory lets go of the bus and when the tri-state buffer starts driving it, both measured from the clock edge.`],
            steps: [T`(a) After an edge, the first register’s output may change 1 ns later (its contamination delay), but the second needs its input held 3 ns: a hold-time violation. At least $3 - 1 = 2\,\text{ns}$ of delay must be added.`, T`With a 2 ns buffer, the longest path is clock-to-Q 4 ns, plus 2 ns, plus the 4 ns setup time: a 10 ns period, so 100 MHz.`, T`(b) $\overline{E}$ rises with the clock edge, so the memory releases the bus 4 ns after the edge.`, T`write_b falls 1 ns after the edge; after the added delay $d$, the buffer drives the bus 2 ns later, at $1 + d + 2$. No contention needs $3 + d \ge 4$: $d \ge 1\,\text{ns}$.`],
            verify: () => {
                const tcd = 1, thold = 3, tpd = 4, tsu = 4, add = thold - tcd;
                const release = Math.min(0, 1) + 4; // E rises at the edge, G 1 ns later: the earlier one starts the 4 ns
                let d = 0;
                while (1 + d + 2 < release - 1e-9) d += 0.01;
                return [tcd < thold ? 'a hold-time violation' : null, add, 1e3 / (tpd + add + tsu), d];
            }})
    ]);

    /* ---------------- Quiz 2, Spring 2003 ---------------- */
    const FSM3 = {S0: ['S1', 'S0', 1], S1: ['S1', 'S2', 1], S2: ['S3', 'S2', 0], S3: ['S3', 'S0', 0]}; // next on In = 0, on In = 1, and Out
    const CODE = {S0: 2, S1: 3, S2: 1, S3: 0}; // Q1 Q0
    /* The clock period of a circuit graph (vertex delays V, edges [from, to, registers]) after the retiming r: the
       longest path through edges left without a register, or Infinity if an edge would need a negative count. */
    const period = (V, E, r) => {
        const w = E.map(([u, v, k]) => k + (r[v] || 0) - (r[u] || 0));
        if (w.some(x => x < 0)) return Infinity;
        const memo = {}, arrive = v => memo[v] ??= V[v] + Math.max(0, ...E.filter((e, i) => e[1] === v && w[i] === 0).map(e => arrive(e[0])));
        return Math.max(...Object.keys(V).map(arrive));
    };
    chapter('mit6111', {slug: 'quiz2-2003', title: 'Quiz 2, 2003', word: 'problem', url: url('q2'), topic: 'digital', level: 3, from: FROM, minutes: '15–25 min',
        prereq: 'Successive-approximation conversion; state assignment and next-state equations; critical paths, retiming and shift-and-add multiplication.',
        idea: 'A successive-approximation converter finds one bit per clock by halving the range; a state machine’s output can be one of its state bits; and moving registers through a circuit (retiming) or recoding a constant (canonical signed digits) shortens the critical path or the number of adders.'}, [
        Q('2', {title: 'A successive-approximation converter', figs: ['quiz2-2003-2'], text: T`The 4-bit converter in the figure starts each conversion with Digital_Out = 1000. Each clock, the comparator reports whether Analog_In is above the D/A output (Comparator_Out = 1 if Analog_In > D/A output): the bit under test is kept if so and cleared if not, and the next lower bit is set to 1 for the next trial, until all four bits are decided. With a D/A output of 0.2 V per LSB and Analog_In = 2.25 V, what are (a) the second, (b) the third and (c) the fourth trial codes, (d) the result, and (e) the D/A output for the result?`,
            parts: [bbits('(a) Second trial', '1100', 'e.g. 0110'), bbits('(b) Third trial', '1010', 'e.g. 0110'), bbits('(c) Fourth trial', '1011', 'e.g. 0110'), bbits('(d) Result', '1011', 'e.g. 0110'), bnum('(e) D/A output for the result', 2.2, 'V')],
            hints: [T`1000 gives $8 \times 0.2 = 1.6\,\text{V}$. Is 2.25 V above it?`, T`Each trial keeps the decided bits, sets the next bit to 1, and compares again.`],
            steps: [T`Trial 1000: 1.6 V. $2.25 > 1.6$, so bit 3 stays 1; (a) the next trial is 1100.`, T`1100: 2.4 V. $2.25 < 2.4$, so bit 2 is cleared; (b) next 1010.`, T`1010: 2.0 V. $2.25 > 2.0$, keep bit 1; (c) next 1011.`, T`1011: 2.2 V. $2.25 > 2.2$, keep bit 0: (d) the result is 1011, and (e) its D/A output is $11 \times 0.2 = 2.2\,\text{V}$, within one LSB below the input.`],
            verify: () => {
                const lsb = 0.2, vin = 2.25, trials = [];
                let code = 0;
                for (let b = 3; b >= 0; b--) { const t = code | (1 << b); trials.push(t); if (vin > t * lsb) code = t; }
                const bin = x => x.toString(2).padStart(4, '0');
                return [bin(trials[1]), bin(trials[2]), bin(trials[3]), bin(code), code * lsb];
            }}),
        Q('3', {title: 'State assignment with the output as a state bit', figs: ['quiz2-2003-3'], text: T`The state machine in the figure has a Moore output Out, which must come straight from a flip-flop so that it is glitch-free. (a) How few flip-flops can implement it, the output included? With the state assignment S0 = 10, S1 = 11, S2 = 01, S3 = 00 (bits $Q_1 Q_0$), give (b) Out as a function of the state, and the next-state functions (c) $Q_1^+$ and (d) $Q_0^+$, as minimal sums of products of $Q_1$, $Q_0$ and In.`,
            parts: [bint('(a) Flip-flops', 2), blogic('(b) Out', Q2, 'Q1'), blogic('(c) Q₁⁺', ['Q1', 'Q0', 'In'], "Q0'In + Q1In'"), blogic('(d) Q₀⁺', ['Q1', 'Q0', 'In'], "Q0In + Q1In'")],
            hints: [T`Four states need two bits. If the two states with Out = 1 share a value of one bit, that bit is the output, and no third flip-flop is needed.`, T`For each state and input, look up the next state in the figure and write down its code.`],
            steps: [T`(a) Four states need 2 flip-flops. S0 and S1 have Out = 1 and S2 and S3 have Out = 0, so coding them with $Q_1 = 1$ and $Q_1 = 0$ makes $Q_1$ itself the output: 2 flip-flops in all, and (b) Out $= Q_1$.`, T`(c) $Q_1^+ = 1$ when the next state is S0 or S1: from S3 on 1, from S0 on 0 or 1, and from S1 on 0. That is rows $Q_1 Q_0\,In$ = 001, 100, 101, 110: $Q_1^+ = \overline{Q_0}\,In + Q_1\overline{In}$.`, T`(d) $Q_0^+ = 1$ when the next state is S1 or S2: from S2 on 1, from S0 on 0, and from S1 on 0 or 1. Rows 011, 100, 110, 111: $Q_0^+ = Q_0\,In + Q_1\overline{In}$.`],
            verify: () => {
                const byCode = Object.fromEntries(Object.entries(CODE).map(([s, c]) => [c, s])), outs = Object.values(FSM3).map(x => x[2]);
                const bits = Math.ceil(Math.log2(Object.keys(FSM3).length)), fits = outs.filter(Boolean).length === 2 ** (bits - 1);
                const nxt = (q1, q0, i) => CODE[FSM3[byCode[2 * q1 + q0]][i]];
                return [bits + (fits ? 0 : 1), tt(2, (q1, q0) => FSM3[byCode[2 * q1 + q0]][2]), tt(3, (q1, q0, i) => nxt(q1, q0, i) >> 1), tt(3, (q1, q0, i) => nxt(q1, q0, i) & 1)];
            }}),
        Q('4', {title: 'Retiming a filter, and multiplying by a constant', figs: ['quiz2-2003-4'], text: T`In the FIR filter of the figure, each D is a register with zero clock-to-Q delay, $A_0$–$A_2$ are fixed coefficients, a multiplier takes 10 ns and an adder 5 ns, and delays through cascaded logic add. (a) What is the minimum clock period? (b) The additions are reorganized by the associative law, so that the $A_1$ and $A_2$ products are added first and their sum is then added to the $A_0$ product. The structure is then retimed to minimize the clock period, without moving the shaded register (and without changing the delay from In to Out). What is the minimum clock period now? (c) A 16-bit input is multiplied by the constant 01110110 with hardwired shifts and adds: how many additions does it take? (d) Recoded in canonical signed digit (CSD) form, with additions and subtractions costing the same, how few does it take?`,
            parts: [bnum('(a) Minimum clock period', 20, 'ns'), bnum('(b) After the associative transform and retiming', 15, 'ns'), bint('(c) Additions', 4), bint('(d) Additions and subtractions with CSD', 2)],
            hints: [T`The longest path from a register through logic to Out: a multiplier and both adders. After the reorganization, one register can be moved forward to sit after the first adder.`, T`Shift-and-add needs one addition fewer than the number of 1 bits. In CSD, a run of 1s such as 0111 becomes $1000 - 0001$.`],
            steps: [T`(a) From the second register through the $A_1$ multiplier and both adders: $10 + 5 + 5 = 20\,\text{ns}$.`, T`(b) Now Out $= A_0 x_0 + (A_1 x_1 + A_2 x_2)$, where $x_1$ and $x_2$ are $x_0$ delayed by one and two clocks. The registers before the $A_1$ and $A_2$ taps can be moved forward through the multipliers and the first adder, leaving one register after that adder: its paths are $10 + 5 = 15\,\text{ns}$ long.`, T`The path from the shaded register through the $A_0$ multiplier and the last adder is also $10 + 5 = 15\,\text{ns}$, and with that register fixed no retiming can break it: 15 ns.`, T`(c) $01110110 = 118$ has five 1 bits, so five shifted copies of the input are summed: 4 additions.`, T`(d) $118 = 128 - 8 - 2$, the CSD digits $1\,0\,0\,0\,\overline{1}\,0\,\overline{1}\,0$: three shifted copies, so 2 additions or subtractions.`],
            verify: () => {
                const V = {Hin: 0, t0: 0, t1: 0, t2: 0, m0: 10, m1: 10, m2: 10, a1: 5, a2: 5, Hout: 0};
                const taps = [['Hin', 't0', 1], ['t0', 't1', 1], ['t1', 't2', 1], ['t0', 'm0', 0], ['t1', 'm1', 0], ['t2', 'm2', 0], ['a2', 'Hout', 0]];
                const orig = [...taps, ['m0', 'a1', 0], ['m1', 'a1', 0], ['a1', 'a2', 0], ['m2', 'a2', 0]], assoc = [...taps, ['m1', 'a1', 0], ['m2', 'a1', 0], ['a1', 'a2', 0], ['m0', 'a2', 0]];
                const free = ['t1', 't2', 'm0', 'm1', 'm2', 'a1', 'a2']; // Hin, Hout and t0 stay put: the shaded register, and the latency from In to Out
                let best = Infinity;
                for (let k = 0; k < 5 ** free.length; k++) { const r = {}; free.forEach((v, j) => { r[v] = Math.floor(k / 5 ** j) % 5 - 2; }); best = Math.min(best, period(V, assoc, r)); }
                const naf = n => { const d = []; while (n) { if (n & 1) { const z = 2 - (n % 4); d.push(z); n -= z; } else d.push(0); n /= 2; } return d; };
                const c = parseInt('01110110', 2);
                return [period(V, orig, {}), best, c.toString(2).replace(/0/g, '').length - 1, naf(c).filter(x => x).length - 1];
            }})
    ]);
}
