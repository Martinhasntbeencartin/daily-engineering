/* Charles W. Kann III, Digital Circuit Projects: An Overview of Digital Circuits Through Implementing Integrated
   Circuits (Gettysburg College, 2nd ed.; CC BY 4.0), via Engineering LibreTexts, whose address spells the author
   "Kahn". The book is a lab course: most of its exercises say "implement this circuit" on a breadboard or in Logisim.
   Those are rebuilt so they can be checked: the problem asks what the circuit computes (a Boolean expression, typed
   and checked by its truth table), how it is wired (pins, multiplexer programs) or what it costs (gates, delays).
   Exercises keep the book's numbers (section.exercise, e.g. 2.7.3; exercise 10.5.4 is split into a, b and c).
   verify() recomputes every answer by another route: binary arithmetic for the adders, gate-by-gate simulation for
   the latches, multiplexers and decoders, a search over small circuits for the NAND and NOR counts, and the book's
   own tables for the minimisation problems; the tests check every minimum literal count by brute force.
   Left out: chapters 1 and 11 (no exercises); exercises that only ask for a build or a description (3.5.1 to 3.5.3,
   3.5.6, 4.6.2, 4.6.4, 5.5.1, 5.5.4, 5.5.6, 7.6.1, 8.8.1, 8.8.4, 9.6.3, 9.6.5); 7.6.5, whose design is not pinned
   down, is asked as part (e) of 7.6.4. */
const KB = 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/Digital_Circuit_Projects_-_An_Overview_of_Digital_Circuits_Through_Implementing_Integrated_Circuits_(Kahn)/';
book('kann', {
    title: 'Digital Circuit Projects: An Overview of Digital Circuits Through Implementing Integrated Circuits', short: 'Kann, Digital Circuit Projects', author: 'Charles W. Kann III',
    kind: 'Open textbook (Gettysburg College)', url: KB, license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/', chapterCount: 11,
    about: 'Gettysburg College’s hands-on course in digital logic: Boolean algebra and K-maps, gates and chips on a breadboard, adders, decoders, multiplexers, latches and counters. Its exercises, rebuilt so the answers can be checked; Boolean expressions are typed (A\'B + C) and checked by their truth table. Levels 1–2.',
    changes: 'An exercise from the book, rebuilt with checkable answers: where it asks you to build a circuit, the problem asks what the circuit computes, how it is wired or what it costs. Wording edited and typeset; any figure is the book’s own. Answers worked out and checked independently; hints and worked steps added.'
});
Object.assign(BOOKS.kann.figures, {
    '2.5.seg': [200, 200, 'A seven-segment display: segment A across the top, B upper right, C lower right, D across the bottom, E lower left, F upper left and G across the middle.', 'Seven-segment display, section 2.5'],
    '3.3.2': [300, 293, 'Breadboard wiring: along the top and bottom run a red and a blue rail whose holes are all connected; between them, each column of five holes is connected, above and below the centre gap separately.'],
    '3.3.8': [180, 225, 'Photo of the toggle switch: a lever on top, a body marked ON OFF ON, and three pins underneath.'],
    '4.5.3': [250, 301, 'Pin diagram of the 7408 quad AND chip, dot at the top: gate 1 has inputs 1 and 2 and output 3; gate 2 inputs 4 and 5, output 6; pin 7 is GND; gate 4 inputs 9 and 10, output 8; gate 3 inputs 12 and 13, output 11; pin 14 is Vcc.'],
    '5.2.1': [360, 114, 'Serial AND circuit: A and B into a first AND gate, its output and C into a second, that output and D into a third, which drives the output.'],
    '5.2.2': [360, 105, 'Parallel AND circuit: A and B into one AND gate, C and D into another, and their two outputs into a third AND gate that drives the output.'],
    '6.2.2': [320, 138, 'Half adder in Logisim: inputs I0 and I1 both go to an XOR gate giving S and to an AND gate giving C.'],
    '6.3.3': [380, 206, 'Full adder in Logisim: X and Y go to a first XOR gate; its output and Cin go to a second XOR gate giving S, and to an AND gate; X and Y also go to a second AND gate; the two AND outputs go to an OR gate giving Cout.'],
    '6.4.1': [290, 350, 'Two-bit adder in Logisim: two full adders, each built from two XOR, two AND and one OR gate; the Cout of the upper adder is wired to the carry input of the lower one. Inputs X = 11 and Y = 01 give sum bits 0, 0 and carry out 1.'],
    '7.2.1': [270, 364, '2-to-4 decoder in Logisim: the two op-code bits and their inverses (two NOT gates) feed four two-input AND gates whose outputs are labelled ADD, SUB, MUL and DIV; op code 01 lights SUB.'],
    '7.4.1': [250, 322, 'Pin diagram of the 74139 dual 2-to-4 decoder: left side from the top, 1E′ (pin 1), 1A0 (2), 1A1 (3), 1Y0′ to 1Y3′ (pins 4 to 7) and GND (8); right side from the bottom, 2Y3′ (9) up to 2Y0′ (12), 2A1 (13), 2A0 (14), 2E′ (15) and Vcc (16).'],
    '8.1.3': [280, 168, 'A 1-bit 4-to-1 multiplexer in Logisim: data inputs I0 to I3 set to 0, 1, 1, 1, select input 11, output Y = 1.'],
    '8.1.4': [340, 262, 'Two 4-to-1 multiplexers sharing one select input, together choosing one 2-bit value from four 2-bit inputs.'],
    '8.2.2': [380, 218, 'A 4-to-1 multiplexer built from a decoder: four data inputs each go to an AND gate with one decoder output; the four AND outputs are combined by two OR gates and a third OR gate.'],
    '8.5.1': [230, 364, 'The 74153 mirroring circuit: MUX 1 has inputs 0, 0, 1, 1 and MUX 0 has inputs 0, 1, 0, 1 (I0 at the top); both share the two select bits, set to 1 and 0, and MUX 1 outputs 1 while MUX 0 outputs 0.'],
    '9.3.3': [150, 150, 'Logisim D latch block with a clock input, a data input D and an enable input underneath.'],
    '9.3.5': [380, 162, 'D latch circuit: D and Clock into a NAND gate giving Input A; NOT D and Clock into a NAND gate giving Input B; Input A and Input B drive two cross-coupled NAND gates whose outputs are Q and Not Q.'],
    '9.3.7': [250, 324, 'Pin diagram of the 7475 four-bit D latch: left side from the top, 1Q′ (1), 1D (2), 2D (3), LE34 (4), Vcc (5), 3D (6), 4D (7), 4Q′ (8); right side from the top, 1Q (16), 2Q (15), 2Q′ (14), LE12 (13), GND (12), 3Q′ (11), 3Q (10), 4Q (9).'],
    '9.4.3': [420, 122, 'Illustrative D flip-flop: Clock and its inverse (a NOT gate) feed an AND gate making a short pulse; D and the pulse go to one NAND gate, NOT D (a second NOT gate) and the pulse to another; their outputs drive two cross-coupled NAND gates giving Q and Not Q.'],
    '9.4.4': [360, 224, 'Edge-triggered D flip-flop built from six NAND gates: four on the left, joined in two cross-coupled pairs fed by Clock and D, and an output pair of cross-coupled NAND gates giving Q and Not Q.'],
    '10.3.1': [250, 222, 'State diagram of a mod-4 counter: states 00, 01, 10 and 11 in a ring, each clock moving to the next and 11 returning to 00.'],
    '10.3.4': [380, 232, 'Mod-4 counter in Logisim: the next-state logic, NOT gates, two AND gates and an OR gate for Q0 and an XOR gate for Q1, feeds two D flip-flops clocked together, whose outputs feed back into it.'],
    '10.3.6': [380, 218, 'Mod-4 counter whose next-state logic is two 4-to-1 multiplexers selected by Q1 Q0: the one feeding Q0 holds 1, 0, 1, 0 and the one feeding Q1 holds 0, 1, 1, 0 (I0 at the top).']
});
{
    const EX = {2: '02%3A_Background_Material/2.07%3A_Exercises', 3: '03%3A_Getting_Started/3.05%3A_Exercises', 4: '04%3A_Gates/4.06%3A_Exercises',
        5: '05%3A_Associative_Boolean_Operators/5.05%3A_Exercises', 6: '06%3A_Adders/6.06%3A_Exercises', 7: '07%3A_Decoders/7.06%3A_Exercises',
        8: '08%3A_Multiplexers/8.08%3A_Exercises', 9: '09%3A_Memory_Basics_-_Flip-Flops_and_Latches/9.06%3A_Exercises', 10: '10%3A_Sequential_Circuits/10.05%3A_Exercises'};
    const chapterUrl = c => KB + EX[c].split('/')[0];
    /* An exercise, in book order: X('2.7', 3, {...}) is exercise 2.7.3. */
    let order = 0;
    const X = (sec, k, it) => ({n: ++order, num: `${sec}.${k}`, url: KB + EX[sec.split('.')[0]], ...it});
    const bint = (label, v) => bround(label, String(v));
    const pins = (label, list) => ({...bset(label, list), hint: `e.g. ${list.length > 1 ? 'S1 S0' : 'S1'}`});
    /* A truth table as an array, row r holding f of the bits of r (first argument most significant). */
    const tt = (n, f) => Array.from({length: 2 ** n}, (_, r) => f(...Array.from({length: n}, (_, j) => (r >> (n - 1 - j)) & 1)));
    const ones = a => a.reduce((s, v) => s + v, 0);
    const nand = (a, b) => 1 - (a & b), nor = (a, b) => 1 - (a | b);
    const ABC = ['A', 'B', 'C'], ABCD = ['A', 'B', 'C', 'D'], Q2 = ['Q1', 'Q0'], Q3 = ['Q2', 'Q1', 'Q0'], Q4 = ['Q3', 'Q2', 'Q1', 'Q0'];
    const tableTeX = (vars, out, col) => T`$$\begin{array}{${'c'.repeat(vars.length)}|c} ${vars.join(' & ')} & ${out} \\ \hline ${col.map((v, r) => [...vars.map((_, j) => (r >> (vars.length - 1 - j)) & 1), v].join(' & ')).join(T` \\ `)} \end{array}$$`;
    /* The D latch of Figure 9.3.5, gate by gate, run until it settles: new Q for clock c, data d and old state q. */
    const latch = (c, d, q) => {
        let Q = q, Qb = 1 - q;
        for (let i = 0; i < 8; i++) { const A = nand(d, c), B = nand(1 - d, c); Q = nand(A, Qb); Qb = nand(B, Q); }
        return Q;
    };
    /* A 4-to-1 multiplexer: the data input the select bits name. */
    const mux4 = (s1, s0, data) => data[2 * s1 + s0];
    /* The program (I0 I1 I2 I3) that makes a 4-to-1 multiplexer compute f(s1, s0), found by trying all sixteen. */
    const program = f => { for (let p = 0; p < 16; p++) { const data = [3, 2, 1, 0].map(b => (p >> b) & 1); if (tt(2, (a, b) => mux4(a, b, data)).every((v, r) => v === tt(2, f)[r])) return data.join(''); } return null; };

    /* ---- chapter 2 ---- */
    chapter('kann', {no: 2, title: 'Background Material', url: chapterUrl(2), topic: 'digital', level: 1, from: '2026-12-08', minutes: '5–15 min',
        prereq: 'Truth tables for AND, OR, NOT and XOR.',
        idea: 'Any Boolean function is the sum of its minterms, and the rules of Boolean algebra, or a K-map, shrink that sum. Fewer literals mean fewer gates: less power, less heat and less delay.'}, [
        X('2.7', 1, {title: 'De Morgan’s law for more inputs', text: T`De Morgan’s law says $\overline{\overline{A}\,\overline{B}} = A + B$. (a) Check it with a truth table: in how many of the four rows of $(A, B)$ is $\overline{\overline{A}\,\overline{B}}$ equal to 1? Then see whether the law holds for more inputs by writing each of these with NOT only on single inputs: (b) $\overline{\overline{A}\,\overline{B}\,\overline{C}}$, (c) $\overline{\overline{A}\,\overline{B}\,\overline{C}\,\overline{D}}$, and (d) the other form of the law with three inputs, $\overline{ABC}$.`,
            parts: [bint('(a) Rows where it is 1', 3), blogic('(b)', ABC, 'A + B + C', {avoid: ['bar']}), blogic('(c)', ABCD, 'A + B + C + D', {avoid: ['bar']}), blogic('(d)', ABC, "A' + B' + C'", {avoid: ['bar']})],
            hints: [T`$\overline{A}\,\overline{B}$ is 1 only when $A = B = 0$, so its complement is 0 only in that row.`, T`The same holds for any number of inputs: a product of complements is 1 only when every input is 0.`],
            steps: [T`$\overline{A}\,\overline{B} = 1$ only in the row $A = B = 0$, so $\overline{\overline{A}\,\overline{B}}$ is 1 in the other 3 rows, exactly where $A + B = 1$: the law holds.`, T`$\overline{A}\,\overline{B}\,\overline{C} = 1$ only when all three are 0, so its complement is 1 whenever at least one input is 1: $A + B + C$.`, T`Likewise with four inputs, $A + B + C + D$: De Morgan’s law holds for any number of inputs.`, T`The other form: $ABC = 1$ only when all three are 1, so $\overline{ABC} = 1$ when at least one is 0: $\overline{A} + \overline{B} + \overline{C}$.`],
            verify: () => [ones(tt(2, (a, b) => 1 - ((1 - a) & (1 - b)))), tt(3, (a, b, c) => 1 - ((1 - a) & (1 - b) & (1 - c))), tt(4, (a, b, c, d) => 1 - ((1 - a) & (1 - b) & (1 - c) & (1 - d))), tt(3, (a, b, c) => 1 - (a & b & c))]}),
        X('2.7', 2, {title: 'Simplify four expressions', text: T`Simplify each expression with the rules of Boolean algebra (section 2.4): (a) $A + AB$; (b) $A + \overline{A}B$; (c) $A\overline{B}\,\overline{C} + AB\overline{C}$; (d) $AC + A\overline{C} + \overline{A}B + \overline{A}\,\overline{B}$.`,
            parts: [blogic('(a)', ['A', 'B'], 'A'), blogic('(b)', ['A', 'B'], 'A + B'), blogic('(c)', ABC, "AC'"), blogic('(d)', ABC, '1')],
            hints: [T`(a): factor out $A$, then $1 + B = 1$.`, T`(b): use rule 14, $x + yz = (x + y)(x + z)$, with $x = A$, $y = \overline{A}$ and $z = B$.`, T`(c) and (d): factor out what the terms share, then use $x + \overline{x} = 1$.`],
            steps: [T`(a) $A + AB = A(1 + B) = A \cdot 1 = A$ (rules 13, 3 and 4).`, T`(b) $A + \overline{A}B = (A + \overline{A})(A + B) = 1 \cdot (A + B) = A + B$ (rules 14, 7 and 4).`, T`(c) $A\overline{B}\,\overline{C} + AB\overline{C} = A\overline{C}(\overline{B} + B) = A\overline{C}$.`, T`(d) $AC + A\overline{C} = A(C + \overline{C}) = A$ and $\overline{A}B + \overline{A}\,\overline{B} = \overline{A}$, so the whole is $A + \overline{A} = 1$: it is always true.`],
            verify: () => [tt(2, (a, b) => a | (a & b)), tt(2, (a, b) => a | ((1 - a) & b)), tt(3, (a, b, c) => (a & (1 - b) & (1 - c)) | (a & b & (1 - c))), tt(3, (a, b, c) => (a & c) | (a & (1 - c)) | ((1 - a) & b) | ((1 - a) & (1 - b)))]}),
        X('2.7', 3, {title: 'NAND and NOR are universal', text: T`AND, OR and NOT are universal: every Boolean function can be built from them. So a gate that can make all three is universal too. Using only two-input NAND gates, what is the fewest needed to make (a) NOT $A$, (b) $A$ AND $B$, (c) $A$ OR $B$? Using only two-input NOR gates, the fewest to make (d) NOT $A$, (e) $A$ OR $B$, (f) $A$ AND $B$?`,
            parts: [bint('(a) NAND: NOT', 1), bint('(b) NAND: AND', 2), bint('(c) NAND: OR', 3), bint('(d) NOR: NOT', 1), bint('(e) NOR: OR', 2), bint('(f) NOR: AND', 3)],
            hints: [T`Join a NAND gate’s two inputs: $\overline{A \cdot A} = \overline{A}$.`, T`AND is NAND followed by NOT. For OR use De Morgan: $A + B = \overline{\overline{A}\cdot\overline{B}}$, a NAND of the two complements.`],
            steps: [T`NOT: $\overline{AA} = \overline{A}$, one NAND with its inputs joined.`, T`AND: $\overline{\overline{AB}} = AB$, a NAND followed by a NAND wired as NOT: 2 gates.`, T`OR: $A + B = \overline{\overline{A}\cdot\overline{B}}$, two NANDs to make $\overline{A}$ and $\overline{B}$ and a third to combine them: 3 gates.`, T`NOR is the mirror image: NOT is one NOR, OR is a NOR followed by NOT (2), and AND is $\overline{\overline{A} + \overline{B}}$ (3). Trying every circuit of fewer gates shows none does better.`],
            // search every circuit of k two-input gates (truth tables as 4-bit masks, row AB = r at bit r) for the target
            verify: () => {
                const A = 0b1100, B = 0b1010, NA = (x, y) => 15 & ~(x & y), NO = (x, y) => 15 & ~(x | y);
                const fewest = (gate, target) => {
                    const reach = (have, left) => { for (let i = 0; i < have.length; i++) for (let j = i; j < have.length; j++) { const g = gate(have[i], have[j]); if (g === target || (left > 1 && !have.includes(g) && reach([...have, g], left - 1))) return true; } return false; };
                    for (let k = 1; k < 6; k++) if (reach([A, B], k)) return k;
                    return NaN;
                };
                return [fewest(NA, 15 & ~A), fewest(NA, A & B), fewest(NA, A | B), fewest(NO, 15 & ~A), fewest(NO, A | B), fewest(NO, A & B)];
            }}),
        X('2.7', 4, {title: 'Why AND and OR are not universal', text: T`AND and OR gates alone are not universal. (a) Which basic operation can they never make? (b) Starting from the inputs $A$ and $B$ (with no constant 0 or 1), how many of the 16 different functions of two inputs can a network of AND and OR gates produce?`,
            parts: [btext('(a) The missing operation', ['not', 'not gate', 'a not gate', 'the not gate', 'not operation', 'the not operation', 'inverter', 'an inverter', 'the inverter', 'inversion', 'invert', 'inverting', 'negation', 'complement', 'the complement', 'complementing'], 'NOT'), bint('(b) Functions they can make', 4)],
            hints: [T`If every input is 1, what does an AND gate output? An OR gate? So what must any network of them output?`, T`Start from $A$ and $B$ and keep combining what you have with AND and OR until nothing new appears.`],
            steps: [T`With every input at 1, every AND and OR gate outputs 1, so the whole network outputs 1. It can never make $\overline{A}$, which is 0 when $A = 1$: NOT is missing. (Likewise all-zero inputs always give 0.)`, T`From $A$ and $B$ come $AB$ and $A + B$. Combining again gives nothing new: $A(A + B) = A$, $A + AB = A$, $AB + (A + B) = A + B$, and so on.`, T`So only 4 of the 16 functions appear: $A$, $B$, $AB$ and $A + B$.`],
            verify: () => { const have = new Set([0b1100, 0b1010]); for (let grew = true; grew;) { grew = false; for (const x of [...have]) for (const y of [...have]) for (const g of [x & y, x | y]) if (!have.has(g)) { have.add(g); grew = true; } } return [null, have.size]; }}),
        X('2.7', 5, {title: 'XOR as a controlled inverter', text: T`An XOR gate with inputs $A$ and $B$ acts as a NOT gate or as a buffer, depending on $B$. Simplify (a) $A \oplus 1$ and (b) $A \oplus 0$, writing each without $\oplus$ or constants. (c) A 4-bit word passes through four XOR gates whose other inputs are all tied to one control line $B$. What comes out for the word 1010 when $B = 1$?`,
            parts: [blogic('(a) $A \\oplus 1$', ['A'], "A'", {avoid: ['xor', 'const']}), blogic('(b) $A \\oplus 0$', ['A'], 'A', {avoid: ['xor', 'const']}), bbits('(c) Output word', '0101')],
            hints: [T`Go through the XOR truth table with $B$ fixed.`, T`With $B = 1$ the output is 1 exactly when $A = 0$.`],
            steps: [T`With $B = 1$: $0 \oplus 1 = 1$ and $1 \oplus 1 = 0$, so $A \oplus 1 = \overline{A}$, a NOT gate.`, T`With $B = 0$: $0 \oplus 0 = 0$ and $1 \oplus 0 = 1$, so $A \oplus 0 = A$, a buffer.`, T`With $B = 1$ every bit is inverted: 1010 becomes 0101. A control line like this lets one adder also subtract, by inverting one operand.`],
            verify: () => [tt(1, a => a ^ 1), tt(1, a => a ^ 0), [1, 0, 1, 0].map(x => x ^ 1).join('')]}),
        X('2.7', 6, {title: 'XOR is an odd function', text: T`XOR is called an odd function: $A \oplus B \oplus C$ is 1 when an odd number of its inputs are 1. Check this for three and four inputs. (a) In how many of the 8 rows is $A \oplus B \oplus C = 1$? (b) In how many of the 16 rows is $A \oplus B \oplus C \oplus D = 1$? (c) What is $A \oplus B \oplus C \oplus D$ for $A = 1$, $B = 1$, $C = 0$, $D = 1$?`,
            parts: [bint('(a) Rows of 8', 4), bint('(b) Rows of 16', 8), bint('(c) Value', 1)],
            hints: [T`XOR two at a time: $A \oplus B$ first, then the result with $C$.`, T`Each XOR with a 1 flips the running result; with a 0 it leaves it alone.`],
            steps: [T`Start from 0 and flip once for each input that is 1: the result is 1 exactly when the number of 1s is odd.`, T`Of 8 rows, those with one or three 1s: $3 + 1 = 4$.`, T`Of 16 rows, those with one or three 1s: $4 + 4 = 8$, half of them, as for any number of inputs.`, T`1101 has three 1s, an odd number, so the output is 1: $1 \oplus 1 = 0$, $0 \oplus 0 = 0$, $0 \oplus 1 = 1$.`],
            verify: () => [ones(tt(3, (a, b, c) => (a ^ b) ^ c)), ones(tt(4, (a, b, c, d) => ((a ^ b) ^ c) ^ d)), [1, 1, 0, 1].reduce((s, x) => s ^ x)]}),
        ...[[7, [0, 1, 1, 0, 0, 1, 1, 0], "A'B'C + A'BC' + AB'C + ABC'", "B'C + BC'", 'Truth table to K-map: two pairs',
            [T`$F = 1$ in rows 1, 2, 5 and 6: $F = \overline{A}\,\overline{B}C + \overline{A}B\overline{C} + A\overline{B}C + AB\overline{C} = \Sigma(1, 2, 5, 6)$.`, T`On the K-map the ones make two pairs, one in column $BC = 01$ and one in column 10: $\overline{B}C$ and $B\overline{C}$. So $F = \overline{B}C + B\overline{C} = B \oplus C$; $A$ does not matter.`, T`Algebra: $\overline{A}\,\overline{B}C + A\overline{B}C = (\overline{A} + A)\overline{B}C = \overline{B}C$, and the other two minterms give $B\overline{C}$ the same way.`]],
            [8, [1, 1, 1, 1, 0, 1, 0, 1], "A'B'C' + A'B'C + A'BC' + A'BC + AB'C + ABC", "A' + C", 'Truth table to K-map: two quads',
            [T`$F = 1$ in rows 0, 1, 2, 3, 5 and 7: $F = \overline{A}\,\overline{B}\,\overline{C} + \overline{A}\,\overline{B}C + \overline{A}B\overline{C} + \overline{A}BC + A\overline{B}C + ABC = \Sigma(0, 1, 2, 3, 5, 7)$.`, T`On the K-map the whole row $A = 0$ is a group of four, $\overline{A}$, and the columns with $C = 1$ (01 and 11) are another, $C$. So $F = \overline{A} + C$.`, T`Algebra: the four minterms with $\overline{A}$ sum to $\overline{A}(\overline{B}\,\overline{C} + \overline{B}C + B\overline{C} + BC) = \overline{A}$; adding copies of $\overline{A}\,\overline{B}C$ and $\overline{A}BC$ (rule 5) and grouping the four minterms with $C$ gives $C$.`]],
            [9, [1, 0, 0, 1, 1, 0, 0, 1], "A'B'C' + A'BC + AB'C' + ABC", "B'C' + BC", 'Truth table to K-map: equal inputs',
            [T`$F = 1$ in rows 0, 3, 4 and 7: $F = \overline{A}\,\overline{B}\,\overline{C} + \overline{A}BC + A\overline{B}\,\overline{C} + ABC = \Sigma(0, 3, 4, 7)$.`, T`On the K-map the ones make two vertical pairs, in columns $BC = 00$ and $11$: $\overline{B}\,\overline{C}$ and $BC$. So $F = \overline{B}\,\overline{C} + BC = \overline{B \oplus C}$: 1 when $B = C$.`, T`Algebra: $\overline{A}\,\overline{B}\,\overline{C} + A\overline{B}\,\overline{C} = \overline{B}\,\overline{C}$ and $\overline{A}BC + ABC = BC$.`]]
        ].map(([k, col, dnf, least, title, steps]) => X('2.7', k, {title, text: T`For this truth table: (a) give the disjunctive normal form of $F$ (its sum of minterms); (b) minimise it with a K-map. (The book also asks you to show with Boolean algebra that the two agree; the worked steps do that.)${tableTeX(ABC, 'F', col)}`,
            parts: [blogic('(a) DNF', ABC, dnf, {form: 'dnf'}), blogic('(b) Minimum', ABC, least)],
            hints: [T`A minterm is a row where $F = 1$, written as a product with a bar over each input that is 0 in that row.`, T`On the K-map (rows $A$, columns $BC$ in the order 00, 01, 11, 10), look for groups of 2 or 4 neighbouring ones; the map wraps round.`],
            steps, verify: () => [col, col]})),
        X('2.7', 10, {title: 'Seven-segment display: segments b, d and f', level: 2, minutes: '20–30 min', figs: ['2.5.seg'],
            text: T`Section 2.5 drives a seven-segment display from a 4-bit digit $ABCD$, $A$ the most significant bit. The book labels the segments A to G; here they are a to g, to keep them apart from the inputs. The digits light these segments: 0: a b c d e f; 1: b c; 2: a b d e g; 3: a b c d g; 4: b c f g; 5: a c d f g; 6: a c d e f g; 7: a b c; 8: all seven; 9: a b c f g. Inputs 10 to 15 never occur, so they are don’t-cares. The book solves segment a: $a = A + C + BD + \overline{B}\,\overline{D}$. Find minimal sums of products for segments b, d and f, using the don’t-cares where they help.`,
            parts: [blogic('Segment b', ABCD, "B' + C'D' + CD", {dc: [10, 11, 12, 13, 14, 15]}), blogic('Segment d', ABCD, "B'C + B'D' + BC'D + CD'", {dc: [10, 11, 12, 13, 14, 15]}), blogic('Segment f', ABCD, "A + BC' + BD' + C'D'", {dc: [10, 11, 12, 13, 14, 15]})],
            hints: [T`Write each segment’s column for digits 0–9, put X in rows 10–15, and draw a 4-variable K-map (rows $AB$, columns $CD$, both in the order 00, 01, 11, 10).`, T`Segment b is off only for 5 and 6, segment d for 1, 4, 7 and 9, segment f for 1, 2, 3 and 7. Treat an X as 1 wherever it lets a group grow.`],
            steps: [T`Segment b is on for 0–4 and 7–9. With the X’s, all of $\overline{B}$ is on. Where $B = 1$ it is on for $CD = 00$ and $11$. So $b = \overline{B} + \overline{C}\,\overline{D} + CD$ (5 literals).`, T`Segment f is on for 0, 4, 5, 6, 8 and 9. Rows $AB = 10$ and $11$ with the X’s give $A$; 4 and 5 (with X 12, 13) give $B\overline{C}$; 4 and 6 give $B\overline{D}$; 0, 4 and 8 give $\overline{C}\,\overline{D}$. So $f = A + B\overline{C} + B\overline{D} + \overline{C}\,\overline{D}$ (7 literals).`, T`Segment d is on for 0, 2, 3, 5, 6 and 8. $\overline{B}\,\overline{D}$ covers 0, 2 and 8; $\overline{B}C$ covers 2 and 3; $C\overline{D}$ covers 2 and 6; 5 needs $B\overline{C}D$ (with X 13). So $d = \overline{B}C + \overline{B}\,\overline{D} + C\overline{D} + B\overline{C}D$ (9 literals); here no term in $A$ is needed.`],
            // from the segment list of digits 0–9 (the book's table), don't-cares as 0
            verify: () => { const SEG = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcfg'], seg = s => Array.from({length: 16}, (_, r) => r < 10 && SEG[r].includes(s) ? 1 : 0); return [seg('b'), seg('d'), seg('f')]; }})
    ]);

    /* ---- chapter 3 (left out: 3.5.1 to 3.5.3 and 3.5.6, builds and descriptions) ---- */
    chapter('kann', {no: 3, title: 'Getting Started', url: chapterUrl(3), topic: 'digital', level: 1, from: '2026-12-08', minutes: '5–10 min',
        prereq: 'Voltage, ground and a simple LED circuit.',
        idea: 'A breadboard joins its holes in groups of five and along its rails; a 7805 regulator turns a 9 V battery into the 5 V the chips need; a toggle switch connects its middle pin to one of its outer pins.'}, [
        X('3.5', 4, {title: 'The toggle switch', figs: ['3.3.8'], text: T`The book’s toggle switch has three pins, wired as in section 3.3: pin 1 to the +5 V rail, pin 3 to ground and pin 2 to the LED. The output carries whichever outer pin is opposite to where the lever points. (a) Which pin is the output? (b) What voltage is on the output when the lever points towards pin 1? (c) Towards pin 3? (d) The lever also has a middle position: which position cannot be used as an input?`,
            parts: [bint('(a) Output pin', 2), bnum('(b) Output, lever towards pin 1', 0, 'V'), bnum('(c) Output, lever towards pin 3', 5, 'V'), btext('(d) Position that cannot be used', ['middle', 'the middle', 'middle position', 'the middle position', 'center', 'centre', 'the center', 'the centre', 'center position', 'centre position', 'the center position', 'the centre position', 'off', 'off position', 'the off position', 'neutral'], 'the middle position')],
            hints: [T`The switch straddles five rows, but only the 1st, 3rd and 5th have pins; the middle pin is the common one.`, T`The book: when the lever points towards the first (positive) pin, the output is negative.`],
            steps: [T`The middle pin, pin 2, is the output; pins 1 and 3 bring in 5 V and ground.`, T`Lever towards pin 1: the output connects to the opposite pin, pin 3, which is ground: 0 V, a logic 0.`, T`Lever towards pin 3: the output connects to pin 1: 5 V, a logic 1.`, T`In the middle the output connects to neither, so its level is unknown (it floats): that position cannot be used.`],
            verify: () => { const volts = {1: 5, 3: 0}, out = lever => volts[4 - lever]; return [2, out(1), out(3), null]; }}),
        X('3.5', 5, {title: 'How the breadboard is wired', figs: ['3.3.2'], text: T`On the book’s breadboard each numbered row (1 to 60) has ten holes, a to e on the left of the centre gap and f to j on the right. Long rails run down each side, red for +5 V and blue for ground. (a) Hole 12a is connected to how many other holes? (b) For each pair, type 1 if they are connected and 0 if not, in this order: 12a and 12e; 12e and 12f; 12a and 13a; the top and bottom of the left red rail; the left red rail and the right red rail. (c) The 7805 regulator turns the 9 V battery into what rail voltage?`,
            parts: [bint('(a) Holes joined to 12a', 4), bbits('(b) The five pairs', '10010', 'e.g. 01100'), bnum('(c) Rail voltage', 5, 'V')],
            hints: [T`Within a row, the five holes on one side of the gap are joined; the two sides are not.`, T`A rail runs the whole length of its side, but the rails on the two sides stay separate until a wire joins them (section 3.3 adds one at the bottom of the board).`],
            steps: [T`12a is joined to 12b, 12c, 12d and 12e: 4 other holes.`, T`12a–12e: same group, 1. 12e–12f: across the gap, 0. 12a–13a: different rows, 0. Top and bottom of one rail: 1. The two red rails: 0 until a wire joins them. So 10010.`, T`The 7805 gives 5 V, the supply the book’s chips use; the red rails carry it once they are wired to its output.`],
            // the board as groups of joined holes
            verify: () => {
                const group = h => /^\d+[a-e]$/.test(h) ? `L${parseInt(h)}` : /^\d+[f-j]$/.test(h) ? `R${parseInt(h)}` : h.replace(/-(top|bottom)$/, '');
                const holes = []; for (let r = 1; r <= 60; r++) for (const c of 'abcdefghij') holes.push(r + c);
                const pairs = [['12a', '12e'], ['12e', '12f'], ['12a', '13a'], ['redL-top', 'redL-bottom'], ['redL-top', 'redR-top']];
                return [holes.filter(h => h !== '12a' && group(h) === group('12a')).length, pairs.map(([x, y]) => Number(group(x) === group(y))).join(''), 5];
            }})
    ]);

    /* ---- chapter 4 (left out: 4.6.2 and 4.6.4, builds; 4.6.3 asks what they need) ---- */
    chapter('kann', {no: 4, title: 'Gates', url: chapterUrl(4), topic: 'digital', level: 1, from: '2026-12-08', minutes: '5–15 min',
        prereq: 'Truth tables.',
        idea: 'Each gate is a truth table; NOT, NAND, NOR and XNOR are the buffer, AND, OR and XOR with a bubble on the output. A chip’s pin diagram says which pins belong to which gate and where the power goes.'}, [
        X('4.6', 1, {title: 'The inverting gates', text: T`The book’s gates come in pairs: buffer and NOT, AND and NAND, OR and NOR, XOR and XNOR. (a) What is added to the symbol of the first gate of each pair to draw the second? Then write the second gates as expressions in $A$ and $B$: (b) NAND, (c) NOR, (d) XNOR.`,
            parts: [btext('(a) Added to the symbol', ['bubble', 'a bubble', 'circle', 'a circle', 'small circle', 'a small circle', 'bubble at the output', 'a bubble at the output', 'circle at the output', 'a circle at the output', 'small circle at the output', 'a small circle at the output', 'bubble on the output', 'a bubble on the output', 'circle on the output', 'a circle on the output', 'inversion bubble', 'an inversion bubble', 'inverting bubble', 'an inverting bubble', 'negation bubble', 'not circle', 'dot', 'a dot', 'ring', 'a ring'], 'a small circle (bubble) at the output'),
                blogic('(b) NAND', ['A', 'B'], "(AB)'", {form: 'any'}), blogic('(c) NOR', ['A', 'B'], "(A + B)'", {form: 'any'}), blogic('(d) XNOR', ['A', 'B'], "(A ^ B)'", {form: 'any'})],
            hints: [T`Compare the buffer and the NOT gate in Figure 4.3.1: the same triangle, with one difference.`, T`Each gate of the second kind is the first followed by a NOT.`],
            steps: [T`The second gate of each pair is the first with its output inverted, drawn as a small circle (a bubble) at the output.`, T`NAND: $\overline{AB}$, which De Morgan turns into $\overline{A} + \overline{B}$.`, T`NOR: $\overline{A + B} = \overline{A}\,\overline{B}$.`, T`XNOR: $\overline{A \oplus B} = AB + \overline{A}\,\overline{B}$, which is 1 when the inputs are equal.`],
            verify: () => [null, tt(2, (a, b) => nand(a, b)), tt(2, (a, b) => nor(a, b)), tt(2, (a, b) => Number(a === b))]}),
        X('4.6', 3, {title: 'Another gate on the 7408', figs: ['4.5.3'], text: T`Section 4.5 wires two switches to pins 1 and 2 of a 7408 (four AND gates) and its output, pin 3, to an LED, with power on pins 14 (+5 V) and 7 (ground). Exercise 3 moves the circuit to another gate on the same chip. Using the pin diagram: (a) if the switches go to pins 4 and 5, which pin drives the LED? (b) Which two pins are the inputs of the gate whose output is pin 11? (c) Which pin is the output of the gate fed by pins 9 and 10? (d) If the chip is put in upside down, which pin sits where pin 14 should be?`,
            parts: [bint('(a) Output pin', 6), {...bset('(b) Input pins', ['12', '13']), hint: 'e.g. 1 2'}, bint('(c) Output pin', 8), bint('(d) Pin in the place of pin 14', 7)],
            hints: [T`Pins are numbered down the left side from the dot or notch (1 to 7), then up the right side (8 to 14).`, T`Turned through half a turn, the chip’s top right corner holds the pin that was at its bottom left.`],
            steps: [T`Gate 2 has inputs 4 and 5 and output 6, so the LED wire moves to pin 6.`, T`Gate 3 has inputs 12 and 13 and output 11; gate 4 has inputs 9 and 10 and output 8.`, T`Upside down, the top right place, where $V_{cc}$ (pin 14) belongs, holds pin 7, ground: the supply is reversed, which is why the book says to check the dot or notch.`],
            // the pin diagram as data: gate → its pins; and the package geometry (side, place from the top)
            verify: () => {
                const gates = [[1, 2, 3], [4, 5, 6], [13, 12, 11], [10, 9, 8]], outOf = (a, b) => gates.find(g => g.includes(a) && g.includes(b))[2];
                const place = p => p <= 7 ? ['L', p] : ['R', 15 - p], at = (side, k) => side === 'L' ? k : 15 - k;
                const [side, k] = place(14), turned = at(side === 'L' ? 'R' : 'L', 8 - k);
                return [outOf(4, 5), null, outOf(9, 10), turned];
            }}),
        X('4.6', 5, {title: 'Naming all 16 functions of two inputs', text: T`Two inputs have 16 possible output columns, which the book tabulates (columns 1 to 16, here in two halves; column 2 is AND and column 8 is OR):${[0, 8].map(from => T`$${'$'}{\footnotesize\begin{array}{c|cccccccc} AB & ${Array.from({length: 8}, (_, k) => from + k + 1).join(' & ')} \\ \hline ${['00', '01', '10', '11'].map((ab, r) => `${ab} & ${Array.from({length: 8}, (_, k) => ((from + k) >> (3 - r)) & 1).join(' & ')}`).join(T` \\ `)} \end{array}}$$`).join('')}Which column is (a) NAND, (b) NOR, (c) XOR, (d) XNOR, (e) the one that just repeats $A$, (f) the one that is 1 only for $A = 0$, $B = 1$?`,
            parts: [bint('(a) NAND', 15), bint('(b) NOR', 9), bint('(c) XOR', 7), bint('(d) XNOR', 10), bint('(e) $A$', 4), bint('(f) $\\overline{A}B$', 5)],
            hints: [T`Read a column from top to bottom ($AB = 00, 01, 10, 11$) as a 4-bit binary number: it is the column number minus 1.`, T`NAND is 0 only for $AB = 11$; NOR is 1 only for $AB = 00$.`],
            steps: [T`Each column read downwards is its number minus 1 in binary. AND is 0001 = 1, column 2; OR is 0111 = 7, column 8.`, T`NAND = 1110 = 14: column 15. NOR = 1000 = 8: column 9.`, T`XOR = 0110 = 6: column 7. XNOR = 1001 = 9: column 10.`, T`$A$ = 0011 = 3: column 4. $\overline{A}B$ = 0100 = 4: column 5. (Column 6, 0101, is $B$, and columns 1 and 16 are the constants 0 and 1.)`],
            // find each function among the book's columns (row strings of the table, as printed)
            verify: () => {
                const rows = ['0000000011111111', '0000111100001111', '0011001100110011', '0101010101010101'], col = k => rows.map(r => Number(r[k])).join('');
                const find = f => 1 + Array.from({length: 16}, (_, k) => k).find(k => col(k) === tt(2, f).join(''));
                return [find(nand), find(nor), find((a, b) => a ^ b), find((a, b) => 1 - (a ^ b)), find(a => a), find((a, b) => (1 - a) & b)];
            }})
    ]);

    /* ---- chapter 5 (left out: 5.5.1, 5.5.4 and 5.5.6, builds) ---- */
    chapter('kann', {no: 5, title: 'Associative Boolean Operators', url: chapterUrl(5), topic: 'digital', level: 1, from: '2026-12-08', minutes: '10–15 min',
        prereq: 'Truth tables for AND, OR, XOR, NAND and NOR.',
        idea: 'AND, OR and XOR are associative and commutative, so a long chain of them can be regrouped as a tree that is far faster; NAND and NOR are commutative but not associative, so their grouping matters.'}, [
        X('5.5', 2, {title: 'Which operations are associative?', figs: ['5.2.1', '5.2.2'], text: T`Figures 5.2.1 and 5.2.2 combine four inputs serially, $A \cdot (B \cdot (C \cdot D))$, and in parallel, $(A \cdot B) \cdot (C \cdot D)$. The exercise repeats this with OR, XOR, NAND and NOR gates, using the book’s definitions: serial NAND is $\overline{A \cdot \overline{B \cdot \overline{C \cdot D}}}$ and parallel NAND is $\overline{\overline{AB} \cdot \overline{CD}}$, and likewise for NOR. Over all 16 input rows: (a) how many of AND, OR, XOR, NAND and NOR give the same output both ways in every row? (b) In how many rows do serial and parallel NAND differ? (c) Serial and parallel NOR?`,
            parts: [bint('(a) Associative operations', 3), bint('(b) NAND: rows that differ', 8), bint('(c) NOR: rows that differ', 8)],
            hints: [T`Simplify the parallel forms first: $\overline{\overline{AB} \cdot \overline{CD}} = AB + CD$, and parallel NOR is $(A + B)(C + D)$.`, T`Simplify the serial NAND from the inside out: $\overline{B \cdot \overline{CD}} = \overline{B} + CD$, then $\overline{A(\overline{B} + CD)} = \overline{A} + B\,\overline{CD}$.`],
            steps: [T`AND, OR and XOR can be regrouped freely (rules 11 and 12, and XOR counts 1s whatever the grouping), so serial and parallel agree in every row: 3 operations.`, T`Serial NAND $= \overline{A} + B\overline{C} + B\overline{D}$; parallel NAND $= AB + CD$. With $A = 0$ the serial form is 1, but the parallel one is 1 only when $CD = 1$: they differ in the 6 rows $ABCD$ = 0000, 0001, 0010, 0100, 0101 and 0110. With $A = 1$ the serial form is $B\,\overline{CD}$ and the parallel one $B + CD$: they differ at 1011 and 1111. In all, 8 rows.`, T`Serial NOR $= \overline{A}B + \overline{A}\,\overline{C}\,\overline{D}$; parallel NOR $= (A + B)(C + D)$. They differ in 8 rows too: 0000, 0100, 1001, 1010, 1011, 1101, 1110 and 1111. Half the table: NAND and NOR are far from associative.`],
            verify: () => {
                const ops = [(x, y) => x & y, (x, y) => x | y, (x, y) => x ^ y, nand, nor];
                const differ = op => ones(tt(4, (a, b, c, d) => Number(op(a, op(b, op(c, d))) !== op(op(a, b), op(c, d)))));
                return [ops.filter(op => differ(op) === 0).length, differ(nand), differ(nor)];
            }}),
        X('5.5', 3, {title: 'Which operations are commutative?', text: T`An operation is commutative when swapping its inputs never changes the result. (a) How many of AND, OR, XOR, NAND, NOR and XNOR are commutative? (b) Of all 16 functions of two inputs (exercise 4.6.5), how many are commutative?`,
            parts: [bint('(a) Of the six gates', 6), bint('(b) Of all 16 functions', 8)],
            hints: [T`Swapping the inputs exchanges the rows $AB = 01$ and $10$; rows 00 and 11 stay where they are.`, T`So a function is commutative exactly when its outputs for 01 and 10 are equal.`],
            steps: [T`Swapping $A$ and $B$ exchanges the rows 01 and 10, so a function is commutative when $f(0, 1) = f(1, 0)$.`, T`All six gates treat their two inputs alike: 6 are commutative. (Two inputs are enough to see it; the book’s suggestion of three inputs and two gates is not needed.)`, T`Among all 16, $f(00)$ and $f(11)$ are free and $f(01) = f(10)$ is one more free choice: $2^3 = 8$ are commutative. The other 8, such as $\overline{A}B$ or $A$ alone, are not.`],
            verify: () => { const gates = [(a, b) => a & b, (a, b) => a | b, (a, b) => a ^ b, nand, nor, (a, b) => 1 - (a ^ b)], comm = f => [0, 1].every(a => [0, 1].every(b => f(a, b) === f(b, a)));
                return [gates.filter(comm).length, Array.from({length: 16}, (_, k) => (a, b) => (k >> (2 * a + b)) & 1).filter(comm).length]; }}),
        X('5.5', 5, {title: 'Which operations distribute?', text: T`The exercise asks which operations are distributive. To make that precise, take these five identities, each distributing one operation over another: (a) $A(B + C) = AB + AC$; (b) $A + BC = (A + B)(A + C)$; (c) $A(B \oplus C) = AB \oplus AC$; (d) $A + (B \oplus C) = (A + B) \oplus (A + C)$; (e) $A \oplus BC = (A \oplus B)(A \oplus C)$. For each, in how many of the 8 rows do the two sides differ? (0 means the identity holds.)`,
            parts: [bint('(a)', 0), bint('(b)', 0), bint('(c)', 0), bint('(d)', 4), bint('(e)', 2)],
            hints: [T`Take the rows with $A = 0$ and with $A = 1$ separately: with $A$ fixed, each side reduces to something simple in $B$ and $C$.`, T`For (d), set $A = 1$: the left side is 1, the right side $1 \oplus 1$.`],
            steps: [T`(a) and (b) are rules 13 and 14 in the book’s table: 0 rows differ. Unlike ordinary algebra, OR distributes over AND as well as AND over OR.`, T`(c) With $A = 0$ both sides are 0; with $A = 1$ both are $B \oplus C$: 0 rows.`, T`(d) With $A = 0$ both are $B \oplus C$; with $A = 1$ the left is 1 and the right $1 \oplus 1 = 0$: the 4 rows with $A = 1$ differ. OR does not distribute over XOR.`, T`(e) With $A = 0$ both are $BC$; with $A = 1$ the left is $\overline{BC}$ and the right $\overline{B}\,\overline{C}$, which differ when exactly one of $B$ and $C$ is 1: 2 rows.`],
            changes: 'The book asks which operations are distributive without saying over what; the five identities here make the question precise. Hints and worked steps added.',
            verify: () => [
                [(a, b, c) => a & (b | c), (a, b, c) => (a & b) | (a & c)], [(a, b, c) => a | (b & c), (a, b, c) => (a | b) & (a | c)], [(a, b, c) => a & (b ^ c), (a, b, c) => (a & b) ^ (a & c)],
                [(a, b, c) => a | (b ^ c), (a, b, c) => (a | b) ^ (a | c)], [(a, b, c) => a ^ (b & c), (a, b, c) => (a ^ b) & (a ^ c)]
            ].map(([l, r]) => ones(tt(3, (a, b, c) => Number(l(a, b, c) !== r(a, b, c)))))}),
        X('5.5', 7, {title: 'A 32-input AND in five gate delays', figs: ['5.2.2'], text: T`An AND of 32 inputs is built from two-input AND gates, each taking time $T$. (a) Wired as a balanced tree (pairs, then pairs of pairs, as in Figure 5.2.2), how many gate delays does the signal pass through? (b) How many gates does the tree use? (c) Wired serially, as in Figure 5.2.1, how many gate delays? (d) How many inputs can a tree 10 gates deep combine?`,
            parts: [bint('(a) Tree: delays', 5), bint('(b) Gates', 31), bint('(c) Chain: delays', 31), bint('(d) Inputs', 1024)],
            hints: [T`Each level of the tree halves the number of signals.`, T`Each gate turns two signals into one, so going from 32 signals to 1 takes the same number of gates whatever the wiring.`],
            steps: [T`Levels: 32 → 16 → 8 → 4 → 2 → 1, five levels, so $5T$ ($\log_2 32 = 5$).`, T`Each gate removes one signal: $32 - 1 = 31$ gates, the same as the chain.`, T`In the chain every gate is in series: $31T$.`, T`Ten levels combine $2^{10} = 1024$ inputs. Because AND is associative the grouping is free, so in parallel the delay grows only as $\log_2 n$ instead of $n$.`],
            // build both: pair signals level by level, counting gates and depth
            verify: () => {
                let sig = Array(32).fill(0), gates = 0, depth = 0;
                while (sig.length > 1) { const next = []; for (let i = 0; i < sig.length; i += 2) { if (i + 1 < sig.length) { next.push(Math.max(sig[i], sig[i + 1]) + 1); gates++; } else next.push(sig[i]); } sig = next; }
                depth = sig[0];
                let chain = 0; for (let k = 1; k < 32; k++) chain++;
                let n = 1; for (let k = 0; k < 10; k++) n *= 2;
                return [depth, gates, chain, n];
            }})
    ]);

    /* ---- chapter 6 ---- */
    /* The full adder of Figure 6.3.3, gate by gate. */
    const fullAdder = (x, y, c) => { const t = x ^ y; return {s: t ^ c, c: (x & y) | (t & c)}; };
    const ripple = (xs, ys) => { let c = 0, out = ''; for (let i = xs.length - 1; i >= 0; i--) { const r = fullAdder(Number(xs[i]), Number(ys[i]), c); out = r.s + out; c = r.c; } return c + out; };
    chapter('kann', {no: 6, title: 'Adders', url: chapterUrl(6), topic: 'digital', level: 1, from: '2026-12-08', minutes: '10–15 min',
        prereq: 'Binary addition; XOR, AND and OR.',
        idea: T`A full adder computes $S = X \oplus Y \oplus C_{\text{in}}$ and $C_{\text{out}} = XY + (X \oplus Y)C_{\text{in}}$. Chaining full adders adds numbers of any width, at the price of a carry that ripples through every stage.`}, [
        X('6.6', 1, {title: 'The half adder', figs: ['6.2.2'], text: T`The half adder adds two bits $X$ and $Y$, giving a sum $S$ and a carry $C$; the exercise builds it on the breadboard. Write (a) $S$ and (b) $C$ as expressions in $X$ and $Y$. (c) All the gates on one chip are of the same type: how many chips does the circuit need? (d) What do the LEDs show for $X = Y = 1$ (type $C$ then $S$, as in 01)?`,
            parts: [blogic('(a) $S$', ['X', 'Y'], 'X ^ Y', {lits: 4}), blogic('(b) $C$', ['X', 'Y'], 'XY'), bint('(c) Chips', 2), bbits('(d) $C$ then $S$', '10', 'e.g. 01')],
            hints: [T`Fill in the truth table of $X + Y$ in binary: $0 + 0 = 00$, $0 + 1 = 01$, $1 + 0 = 01$, $1 + 1 = 10$.`, T`The sum is 1 when exactly one input is 1; the carry only when both are.`],
            steps: [T`$S$ is 1 for $XY = 01$ and $10$: $S = X \oplus Y$ (or $\overline{X}Y + X\overline{Y}$).`, T`$C$ is 1 only for $XY = 11$: $C = XY$.`, T`One XOR and one AND gate: 2 chips, a 7486 and a 7408, each with three gates to spare.`, T`$1 + 1 = 10$ in binary: the carry LED lights and the sum LED stays dark.`],
            verify: () => [tt(2, (x, y) => (x + y) % 2), tt(2, (x, y) => Math.floor((x + y) / 2)), new Set(['xor', 'and']).size, `${Math.floor(2 / 2)}${2 % 2}`]}),
        X('6.6', 2, {title: 'The full adder', figs: ['6.3.3'], text: T`A full adder adds $X$, $Y$ and the carry in, $C_{\text{in}}$. Write (a) the sum $S$ and (b) the carry out $C_{\text{out}}$ as expressions (type the carry in as Cin). For the book’s circuit (Figure 6.3.3), (c) how many chips does it need, and (d) how many gates does it use?`,
            parts: [blogic('(a) $S$', ['X', 'Y', 'Cin'], 'X ^ Y ^ Cin', {lits: 12}), blogic('(b) $C_{\\text{out}}$', ['X', 'Y', 'Cin'], 'XY + (X ^ Y)Cin', {lits: 6}), bint('(c) Chips', 3), bint('(d) Gates', 5)],
            hints: [T`$S$ is 1 when an odd number of the three inputs are 1.`, T`$C_{\text{out}}$ is 1 when at least two inputs are 1: $X$ and $Y$ both, or exactly one of them together with $C_{\text{in}}$.`],
            steps: [T`XOR is odd, so $S = X \oplus Y \oplus C_{\text{in}}$: two XOR gates in a row.`, T`$C_{\text{out}} = XY + (X \oplus Y)C_{\text{in}}$, as the book writes it; a K-map gives the equal $XY + XC_{\text{in}} + YC_{\text{in}}$.`, T`The circuit has 2 XOR, 2 AND and 1 OR gate: 5 gates on 3 chips (7486, 7408 and 7432). The first XOR, $X \oplus Y$, serves both outputs.`],
            verify: () => { const net = [['xor', 'X', 'Y'], ['xor', 't', 'Cin'], ['and', 'X', 'Y'], ['and', 't', 'Cin'], ['or', 'a', 'b']];
                return [tt(3, (x, y, c) => (x + y + c) % 2), tt(3, (x, y, c) => Math.floor((x + y + c) / 2)), new Set(net.map(g => g[0])).size, net.length]; }}),
        X('6.6', 3, {title: 'From 2-bit to 8-bit adders', level: 2, minutes: '15–25 min', figs: ['6.4.1'], text: T`Section 6.4 chains two full adders into a 2-bit adder, the carry out of each feeding the carry in of the next (Figure 6.4.1 adds $11 + 01 = 100$). The exercise extends this to 4 and 8 bits. (a) A 4-bit adder adds 1011 and 0110: what does it output (the carry out, then the four sum bits)? (b) An 8-bit adder adds 10110101 and 01101110: what does it output (carry out, then the eight sum bits)? (c) Each full adder is built as in Figure 6.3.3 and each gate takes one unit of delay. In the worst case, how many delays after the inputs change is the 8-bit adder’s carry out right? (d) How many gates does the 8-bit adder use?`,
            parts: [bbits('(a) 4-bit output', '10001', 'e.g. 01101'), bbits('(b) 8-bit output', '100100011', 'e.g. 011010010'), bint('(c) Gate delays', 17), bint('(d) Gates', 40)],
            hints: [T`Add column by column from the right, as in decimal, carrying 1 into the next column whenever a column adds up to 2 or 3.`, T`For the delay: in the first full adder the carry out passes an XOR, an AND and an OR; in every later one the carry passes only an AND and an OR.`],
            steps: [T`$1011 + 0110$: $1 + 0 = 1$; $1 + 1 = 10$, write 0, carry 1; $0 + 1 + 1 = 10$, write 0, carry 1; $1 + 0 + 1 = 10$, write 0, carry 1. Output 10001: $11 + 6 = 17$.`, T`$10110101 + 01101110 = 100100011$: $181 + 110 = 291 = 256 + 35$.`, T`Adder 0’s carry out is ready after XOR, AND and OR: 3 delays. In each later adder, $XY$ and $X \oplus Y$ are long ready, so $C_{\text{out}}$ follows $C_{\text{in}}$ through one AND and one OR: 2 delays per stage. Adder 7’s carry out: $3 + 2 \times 7 = 17$. (The last sum bit, $S_7$, is ready at $3 + 2 \times 6 + 1 = 16$.)`, T`$8 \times 5 = 40$ gates. The carry rippling through every stage is why fast processors use carry-lookahead adders instead.`],
            // add with the gates of Figure 6.3.3; time each gate's output as one more than its latest input
            verify: () => {
                let c = 0, worst = 0;
                for (let i = 0; i < 8; i++) { const t = 1, s = Math.max(t, c) + 1, a1 = 1, a2 = Math.max(t, c) + 1; c = Math.max(a1, a2) + 1; worst = Math.max(worst, s, c); }
                return [ripple('1011', '0110'), ripple('10110101', '01101110'), worst, 8 * 5];
            }})
    ]);

    /* ---- chapter 7 (left out: 7.6.1, a build; 7.6.5 is part (e) of 7.6.4) ---- */
    const decode = (n, x) => Array.from({length: 2 ** n}, (_, k) => Number(k === x));
    chapter('kann', {no: 7, title: 'Decoders', url: chapterUrl(7), topic: 'digital', level: 1, from: '2026-12-08', minutes: '5–15 min',
        prereq: 'AND and NOT gates; binary numbers.',
        idea: T`A decoder turns $n$ inputs into $2^n$ lines, one for each input combination, each the AND of the inputs or their complements. Chips like the 74139 make the chosen line low instead of high.`}, [
        X('7.6', 2, {title: 'The 74139’s active-low outputs', figs: ['7.4.1'], text: T`Exercise 2 builds the 2-to-4 decoder with half of a 74139 chip. Its enable $1\overline{E}$ and its outputs $1\overline{Y}_0$ to $1\overline{Y}_3$ are active low: the selected output goes to 0 and the others stay at 1. Switch A drives $1A_1$ and switch B drives $1A_0$. (a) With the decoder enabled ($1\overline{E} = 0$) and $AB = 10$, what are $1\overline{Y}_0$, $1\overline{Y}_1$, $1\overline{Y}_2$, $1\overline{Y}_3$? (b) The same with $1\overline{E} = 1$? (c) From the pin diagram, which pin is $1\overline{Y}_2$? (d) How many inverters must follow the chip so that one LED lights for each input combination, as in the book?`,
            parts: [bbits('(a) Outputs, enabled', '1101'), bbits('(b) Outputs, disabled', '1111'), bint('(c) Pin', 6), bint('(d) Inverters', 4)],
            hints: [T`$AB = 10$ is the number 2, so output 2 is selected.`, T`Disabled, the decoder selects nothing, so every output sits at its inactive level.`],
            steps: [T`Enabled with input 2: $1\overline{Y}_2 = 0$ and the others are 1: 1101.`, T`Disabled ($1\overline{E} = 1$): all outputs high, 1111.`, T`The pin diagram puts $1\overline{Y}_0$ to $1\overline{Y}_3$ on pins 4 to 7, so $1\overline{Y}_2$ is pin 6. (The book’s wiring steps say pins 3 to 6, but pin 3 is the input $1A_1$; the outputs are on 4 to 7.)`, T`Each of the four outputs needs its own inverter, on a 7404, to light its LED when selected: 4.`],
            verify: () => { const chip = (en, a, b) => decode(2, 2 * a + b).map(y => en === 0 ? 1 - y : 1).join(''), PIN = {'1E': 1, '1A0': 2, '1A1': 3, '1Y0': 4, '1Y1': 5, '1Y2': 6, '1Y3': 7, GND: 8};
                return [chip(0, 1, 0), chip(1, 1, 0), PIN['1Y2'], chip(0, 1, 0).length]; }}),
        X('7.6', 3, {title: 'A 1-to-2 decoder', text: T`A decoder turns $n$ inputs into $2^n$ lines, exactly one of which is 1. Design a 1-to-2 decoder with input $A$: write (a) output $D_0$, which is 1 when $A = 0$, and (b) output $D_1$. (c) How many gates does it need?`,
            parts: [blogic('(a) $D_0$', ['A'], "A'"), blogic('(b) $D_1$', ['A'], 'A'), bint('(c) Gates', 1)],
            hints: [T`Each output is the product of inputs and inverted inputs that spells its number; with one input that product has a single factor.`, T`The 2-to-4 decoder of section 7.2 needs two NOT gates and four AND gates. What is left of that with one input?`],
            steps: [T`$D_0 = \overline{A}$ and $D_1 = A$.`, T`One NOT gate makes $D_0$, and $D_1$ is the input wire itself: 1 gate, no AND gates.`],
            verify: () => [[0, 1].map(a => decode(1, a)[0]), [0, 1].map(a => decode(1, a)[1]), 1]}),
        X('7.6', 4, {title: 'A 3-to-8 decoder', figs: ['7.2.1'], text: T`Extend the 2-to-4 decoder of Figure 7.2.1 to a 3-to-8 decoder with inputs $A$, $B$, $C$ ($A$ the most significant), using NOT and AND gates. (a) How many NOT gates does it need? (b) How many three-input AND gates? (c) Write output $D_5$. (d) With only two-input AND gates, each three-input AND takes two of them: how many in all? (e) Exercise 5 builds the decoder from smaller decoders instead. If the four products of $B$ and $C$ are made once (a 2-to-4 decoder) and each is then ANDed with $A$ and with $\overline{A}$, how many two-input AND gates does that take?`,
            parts: [bint('(a) NOT gates', 3), bint('(b) Three-input AND gates', 8), blogic('(c) $D_5$', ABC, "AB'C"), bint('(d) Two-input ANDs', 16), bint('(e) Two-input ANDs, shared', 12)],
            hints: [T`Each output is one product of $A$ or $\overline{A}$, $B$ or $\overline{B}$, $C$ or $\overline{C}$; 5 is 101.`, T`Shared: four ANDs make $\overline{B}\,\overline{C}$, $\overline{B}C$, $B\overline{C}$ and $BC$, and each is then combined with $\overline{A}$ and with $A$.`],
            steps: [T`One NOT per input, 3, and one three-input AND per output, 8.`, T`$5 = 101$: $D_5 = A\overline{B}C$.`, T`Two two-input ANDs per output: $8 \times 2 = 16$.`, T`Shared: $4 + 8 = 12$ gates. Both versions pass two AND gates after the inverters, but the shared one is smaller, which is why big decoders are built from smaller ones.`],
            // build both versions as lists of two-input ANDs and check that they decode
            verify: () => {
                const lit = (v, bit) => (r => bit ? (r >> v) & 1 : 1 - ((r >> v) & 1));
                const plain = [], shared = [], bc = [];
                for (let k = 0; k < 8; k++) { const fs = [2, 1, 0].map(v => lit(v, (k >> v) & 1)); const g1 = r => fs[0](r) & fs[1](r); plain.push(g1, r => g1(r) & fs[2](r)); }
                for (let k = 0; k < 4; k++) { const g = r => lit(1, (k >> 1) & 1)(r) & lit(0, k & 1)(r); bc.push(g); shared.push(g); }
                for (let k = 0; k < 8; k++) shared.push(r => lit(2, k >> 2)(r) & bc[k & 3](r));
                const works = outs => [...Array(8).keys()].every(r => outs.every((o, k) => o(r) === Number(k === r)));
                return [3, 8, tt(3, (a, b, c) => decode(3, 4 * a + 2 * b + c)[5]), works(plain.filter((_, i) => i % 2)) ? plain.length : NaN, works(shared.slice(4)) ? shared.length : NaN];
            }}),
        X('7.6', 6, {title: 'How many output lines?', text: T`(a) How many output lines does a decoder with 4 inputs have? (b) With 5 inputs? (c) An $N$-to-$X$ decoder has $X = 2^N$ outputs. How many inputs does a decoder with 1024 outputs need?`,
            parts: [bint('(a) 4 inputs', 16), bint('(b) 5 inputs', 32), bint('(c) Inputs for 1024 outputs', 10)],
            hints: [T`Each output stands for one combination of the inputs.`, T`$N$ inputs have $2^N$ combinations.`],
            steps: [T`4 inputs have $2^4 = 16$ combinations, one output each: 16.`, T`5 inputs: $2^5 = 32$.`, T`$X = 2^N$, so $N = \log_2 X = \log_2 1024 = 10$.`],
            verify: () => { const combos = n => new Set(Array.from({length: 2 ** n}, (_, r) => r.toString(2).padStart(n, '0'))).size; let n = 0; while (combos(n) < 1024) n++; return [combos(4), combos(5), n]; }})
    ]);

    /* ---- chapter 8 (left out: 8.8.1 and 8.8.4, builds) ---- */
    chapter('kann', {no: 8, title: 'Multiplexers', url: chapterUrl(8), topic: 'digital', level: 1, from: '2026-12-08', minutes: '5–15 min',
        prereq: 'Decoders; AND, OR, NOR and De Morgan’s law.',
        idea: 'A multiplexer passes on the data input its select lines name. With fixed bits on its data inputs it becomes a lookup table, so one multiplexer can compute any function of its select lines.'}, [
        X('8.8', 2, {title: 'A multiplexer from a decoder', figs: ['8.2.2'], text: T`Figure 8.2.2 builds a 4-to-1 multiplexer from a 2-to-4 decoder: each decoder output is ANDed with one data input, and the four products are ORed. Exercise 2 builds it with a 74139 decoder and a 7404 inverter. With select lines $S_1S_0$ and data inputs $I_0$ to $I_3$: (a) write the output $Y$ as a sum of products (type S1, S0, I0 and so on); (b) with $S_1S_0 = 10$, which data input appears at $Y$ (type its number)?`,
            parts: [blogic('(a) $Y$', ['S1', 'S0', 'I0', 'I1', 'I2', 'I3'], "S1'S0'I0 + S1'S0I1 + S1S0'I2 + S1S0I3"), bint('(b) Data input', 2)],
            hints: [T`Decoder output $k$ is the product of $S_1$ and $S_0$, or their complements, that spells $k$.`, T`Only one decoder output is 1 at a time, so only one product can pass its data input.`],
            steps: [T`The decoder gives $\overline{S_1}\,\overline{S_0}$, $\overline{S_1}S_0$, $S_1\overline{S_0}$ and $S_1S_0$.`, T`ANDing each with its data input and ORing: $Y = \overline{S_1}\,\overline{S_0}I_0 + \overline{S_1}S_0I_1 + S_1\overline{S_0}I_2 + S_1S_0I_3$, 12 literals, the fewest possible.`, T`$S_1S_0 = 10$ leaves only the third product live: $Y = I_2$.`],
            verify: () => [tt(6, (s1, s0, i0, i1, i2, i3) => mux4(s1, s0, [i0, i1, i2, i3])), [0, 1, 2, 3].find(k => mux4(1, 0, decode(2, k)))]}),
        X('8.8', 3, {title: 'A multiplexer without inverters', level: 2, minutes: '15–20 min', figs: ['8.2.2'], text: T`Exercise 3 builds the same multiplexer from the 74139’s active-low outputs $\overline{Y_k}$ without an inverter chip, using only a 7402 (NOR) and a 7432 (OR). The book’s hint is De Morgan: $AB = \overline{\overline{A} + \overline{B}}$. So each AND of a decoder line $Y_k$ with a data input $I_k$ becomes a NOR of $\overline{Y_k}$ with $\overline{I_k}$. The data inputs are fixed wires to the rails. (a) For the multiplexer to hold the program $I_0I_1I_2I_3 = 1010$ (section 8.3), which levels must be wired to the second inputs of the four NOR gates, in order? (b) How many NOR gates are used? (c) How many two-input OR gates?`,
            parts: [bbits('(a) NOR inputs', '0101'), bint('(b) NOR gates', 4), bint('(c) OR gates', 3)],
            hints: [T`$\overline{\overline{Y_k} + \overline{I_k}} = Y_kI_k$: each NOR needs the complement of its data bit.`, T`The four NOR outputs are combined by a four-input OR, made of two-input OR gates.`],
            steps: [T`$Y_kI_k = \overline{\overline{Y_k} + \overline{I_k}}$: a NOR of the chip’s active-low output and the complemented data bit.`, T`The data bits are only wires, so their complements cost nothing: wire 0101 in place of 1010.`, T`Four NOR gates (one 7402) make the four products, and three two-input OR gates (on one 7432) combine them, as in the decoder version.`],
            // try all sixteen wirings in the NOR-and-OR circuit and keep the one that reproduces the program
            verify: () => {
                const want = [1, 0, 1, 0], ybar = s => decode(2, s).map(y => 1 - y);
                const circuit = (w, s) => { const n = ybar(s).map((yb, k) => nor(yb, w[k])); return (n[0] | n[1]) | (n[2] | n[3]); };
                const w = Array.from({length: 16}, (_, p) => [3, 2, 1, 0].map(b => (p >> b) & 1)).find(w => [0, 1, 2, 3].every(s => circuit(w, s) === want[s]));
                return [w.join(''), 4, 3];
            }}),
        X('8.8', 5, {title: 'The multiplexer computes anything', figs: ['8.1.3'], text: T`With $A$ on $S_1$ and $B$ on $S_0$, a 4-to-1 multiplexer outputs the data input $I_k$ that $AB$ spells, so its four data bits act as a program. Give the program $I_0I_1I_2I_3$ that makes it compute (a) $A \oplus B$, (b) NAND, (c) NOR, (d) $\overline{A} + B$ ("$A$ implies $B$").`,
            parts: [bbits('(a) XOR', '0110'), bbits('(b) NAND', '1110'), bbits('(c) NOR', '1000'), bbits('(d) $\\overline{A} + B$', '1101')],
            hints: [T`$I_k$ is the output wanted when $AB$ spells $k$ in binary.`, T`So the program is the function’s truth-table column, read for $AB = 00, 01, 10, 11$.`],
            steps: [T`The multiplexer passes $I_{2A + B}$, so set each $I_k$ to the function’s value in row $k$: the program is the truth-table column.`, T`XOR: 0110. NAND: 1110. NOR: 1000.`, T`$\overline{A} + B$ is 0 only for $A = 1$, $B = 0$: 1101. Every function of two inputs has a column, so one 4-to-1 multiplexer can compute any of them, which is why the book calls it universal.`],
            verify: () => [program((a, b) => a ^ b), program(nand), program(nor), program((a, b) => (1 - a) | b)]}),
        X('8.8', 6, {title: 'An 8-bit 4-to-1 multiplexer', figs: ['8.1.4'], text: T`Figure 8.1.4 joins two 1-bit 4-to-1 multiplexers into a 2-bit one by sharing their select lines. Exercise 6 builds an 8-bit 4-to-1 multiplexer the same way. (a) How many 1-bit 4-to-1 multiplexers does it take? (b) How many data input lines does it have in all? (c) How many select lines?`,
            parts: [bint('(a) Multiplexers', 8), bint('(b) Data lines', 32), bint('(c) Select lines', 2)],
            hints: [T`One 1-bit multiplexer handles one bit position of the four 8-bit inputs.`, T`The select lines choose one of four inputs, and all the multiplexers share them.`],
            steps: [T`One 1-bit multiplexer per bit: 8.`, T`Four inputs of 8 bits: $4 \times 8 = 32$ data lines.`, T`Choosing one of 4 inputs takes $\log_2 4 = 2$ select lines, shared by all eight.`],
            verify: () => { const muxes = Array.from({length: 8}, (_, bit) => ({bit, data: [0, 1, 2, 3].map(w => `w${w}b${bit}`)})); return [muxes.length, new Set(muxes.flatMap(m => m.data)).size, Math.log2(4)]; }}),
        X('8.8', 7, {title: 'An 8-to-1 multiplexer from 4-to-1s', text: T`Exercise 7 builds an 8-to-1 multiplexer (data $D_0$ to $D_7$, selects $S_2S_1S_0$) from two 4-to-1 multiplexers, one for $D_0$–$D_3$ and one for $D_4$–$D_7$, followed by a 2-to-1 multiplexer. (a) Which select line drives the 2-to-1 multiplexer? (b) Which select lines go to both 4-to-1 multiplexers? (c) For $S_2S_1S_0 = 110$, which data line reaches the output (type its number)?`,
            parts: [{...btext('(a) Select line', ['s2', 's 2', 'msb', 'the msb'], 'S2'), hint: 'e.g. S1'}, pins('(b) Select lines', ['S1', 'S0']), bint('(c) Data line', 6)],
            hints: [T`The two halves differ in the most significant bit of the data line’s number.`, T`Within each half, the line is chosen by the two low bits.`],
            steps: [T`$D_0$–$D_3$ have $S_2 = 0$ and $D_4$–$D_7$ have $S_2 = 1$, so $S_2$ chooses between the halves at the 2-to-1 multiplexer.`, T`$S_1S_0$ go to both 4-to-1 multiplexers, each choosing one line of its half.`, T`$110 = 6$: the second 4-to-1 multiplexer passes its input 2, which is $D_6$, and $S_2 = 1$ passes it on.`],
            verify: () => { const D = [0, 1, 2, 3, 4, 5, 6, 7], out = (s2, s1, s0) => [mux4(s1, s0, D.slice(0, 4)), mux4(s1, s0, D.slice(4))][s2]; return [null, null, out(1, 1, 0)]; }}),
        X('8.8', 8, {title: 'An 8-to-1 multiplexer from 2-to-1s', text: T`Exercise 8 builds the 8-to-1 multiplexer the other way round: four 2-to-1 multiplexers first, then a 4-to-1. (a) Which select line drives the four 2-to-1 multiplexers? (b) Which two drive the 4-to-1? (c) Which two data lines go into the 2-to-1 multiplexer that feeds input 3 of the 4-to-1 (type their numbers)? (d) How many 2-to-1 multiplexers would an 8-to-1 multiplexer need if built from them alone?`,
            parts: [{...btext('(a) Select line', ['s0', 's 0', 'lsb', 'the lsb'], 'S0'), hint: 'e.g. S1'}, pins('(b) Select lines', ['S2', 'S1']), {...bset('(c) Data lines', ['6', '7']), hint: 'e.g. 0 1'}, bint('(d) 2-to-1 multiplexers', 7)],
            hints: [T`Each 2-to-1 multiplexer chooses between neighbouring lines, $D_{2k}$ and $D_{2k+1}$, which differ only in the lowest bit.`, T`A tree of 2-to-1 multiplexers halves the number of lines at each level.`],
            steps: [T`$D_{2k}$ and $D_{2k+1}$ differ in $S_0$, so $S_0$ drives all four 2-to-1 multiplexers.`, T`Their outputs are numbered $k = S_2S_1$, so $S_2$ and $S_1$ drive the 4-to-1.`, T`Input 3 of the 4-to-1 takes $k = 3$: $D_6$ and $D_7$.`, T`From 2-to-1s alone: $4 + 2 + 1 = 7$.`],
            verify: () => { let lines = 8, count = 0; while (lines > 1) { count += lines / 2; lines /= 2; } return [null, null, null, count]; }}),
        X('8.8', 9, {title: 'Inverting the mirror circuit', figs: ['8.5.1'], text: T`In Figure 8.5.1 the two multiplexers of a 74153 share two select switches, $S_1S_0$. Programmed $I_0I_1I_2I_3 = 0011$ (MUX 1) and $0101$ (MUX 0), their LEDs mirror the switches: MUX 1 shows $S_1$ and MUX 0 shows $S_0$. Exercise 9 makes each LED show the opposite of its switch. What are the new programs for (a) MUX 1 and (b) MUX 0?`,
            parts: [bbits('(a) MUX 1', '1100'), bbits('(b) MUX 0', '1010')],
            hints: [T`A program lists the output wanted for $S_1S_0 = 00, 01, 10, 11$.`, T`Inverting the output inverts every bit of the program.`],
            steps: [T`MUX 1 should output $\overline{S_1}$: 1, 1, 0, 0 for $S_1S_0 = 00, 01, 10, 11$, so 1100.`, T`MUX 0 should output $\overline{S_0}$: 1010. The chip and its other wires stay as they were; only the connections to the rails change, which is the book’s point about programming with a multiplexer.`],
            verify: () => [program(s1 => 1 - s1), program((s1, s0) => 1 - s0)]})
    ]);

    /* ---- chapter 9 (left out: 9.6.3 and 9.6.5, builds) ---- */
    chapter('kann', {no: 9, title: 'Memory Basics: Flip-Flops and Latches', url: chapterUrl(9), topic: 'digital', level: 1, from: '2026-12-08', minutes: '10–15 min',
        prereq: 'NAND gates, truth tables and the idea of state.',
        idea: T`A D latch holds its state while the clock is 0 and copies $D$ while it is 1: $Q_{\text{new}} = CD + \overline{C}Q$. Extra inputs such as an enable or a clear simply gate the clock or the data before it.`}, [
        X('9.6', 1, {title: 'The D latch', figs: ['9.3.5'], text: T`Figure 9.3.5 is the book’s D latch: two NAND gates make $\text{Input A} = \overline{D \cdot \text{Clock}}$ and $\text{Input B} = \overline{\overline{D} \cdot \text{Clock}}$, and two cross-coupled NAND gates hold the state. With $C$ for the clock, (a) write the new state $Q_{\text{new}}$ in terms of $C$, $D$ and the old state $Q$. (b) How many gates does the latch use in all? (c) What are Input A and Input B while the clock is 0 (type A then B, as in 01)?`,
            parts: [blogic('(a) $Q_{\\text{new}}$', ['C', 'D', 'Q'], "CD + C'Q", {form: 'any'}), bint('(b) Gates', 5), bbits('(c) Input A, Input B', '11', 'e.g. 01')],
            hints: [T`While the clock is 0 both input NANDs output 1, and a NAND with a 1 on one input is a NOT of the other.`, T`While the clock is 1 one of Input A and Input B is 0, which forces the latch.`],
            steps: [T`Clock 0: Input A $= \overline{D \cdot 0} = 1$ and Input B $= 1$, so the cross-coupled pair keeps $Q$: $Q_{\text{new}} = Q$.`, T`Clock 1: Input A $= \overline{D}$ and Input B $= D$. If $D = 1$, Input A $= 0$ forces $Q = 1$; if $D = 0$, Input B $= 0$ forces $\overline{Q} = 1$, so $Q = 0$: $Q_{\text{new}} = D$.`, T`So $Q_{\text{new}} = CD + \overline{C}Q$. The latch has 4 NAND gates and 1 NOT gate (for $\overline{D}$): 5 gates, on a 7400 and a 7404.`],
            verify: () => [tt(3, latch), ['nand', 'nand', 'nand', 'nand', 'not'].length, [0, 1].map(d => `${nand(d, 0)}${nand(1 - d, 0)}`).every(s => s === '11') ? '11' : '']}),
        X('9.6', 2, {title: 'A D latch with an enable', figs: ['9.3.3'], text: T`Exercise 2 adds an enable input $E$: the latch takes $D$ only while both the clock and the enable are 1 (Figure 9.3.4’s truth table); otherwise it holds. (a) Write $Q_{\text{new}}$ in terms of $E$, $C$, $D$ and $Q$. (b) In how many of the 16 rows of $(E, C, D, Q)$ does the latch change state?`,
            parts: [blogic('(a) $Q_{\\text{new}}$', ['E', 'C', 'D', 'Q'], "ECD + (EC)'Q", {form: 'any'}), bint('(b) Rows where it changes', 2)],
            hints: [T`Gate the clock: feed the latch of exercise 1 with $E \cdot C$ in place of $C$.`, T`It changes only when it is loading ($E = C = 1$) and $D$ differs from $Q$.`],
            steps: [T`Putting $EC$ for $C$ in $Q_{\text{new}} = CD + \overline{C}Q$: $Q_{\text{new}} = ECD + \overline{EC}\,Q$, which simplifies to $ECD + \overline{E}Q + \overline{C}Q$.`, T`So one AND gate in front of the clock input is all the circuit needs.`, T`It changes state only with $E = C = 1$ and $D \ne Q$: 2 of the 16 rows.`],
            verify: () => { const t = tt(4, (e, c, d, q) => latch(e & c, d, q)); return [t, t.filter((v, r) => v !== (r & 1)).length]; }}),
        X('9.6', 4, {title: 'A D latch with a synchronous clear', text: T`Exercise 4 adds a clear input $R$: while the clock is 1 and $R = 1$ the latch is set to 0 whatever $D$ is; with $R = 0$ it loads $D$ as usual; while the clock is 0 nothing changes. (a) Write $Q_{\text{new}}$ in terms of $R$, $C$, $D$ and $Q$. (b) In how many of the 16 rows does the latch change state?`,
            parts: [blogic('(a) $Q_{\\text{new}}$', ['R', 'C', 'D', 'Q'], "CDR' + C'Q", {form: 'any'}), bint('(b) Rows where it changes', 4)],
            hints: [T`Feed the latch with $D\overline{R}$ in place of $D$.`, T`With the clock at 1 the new state is $D\overline{R}$; count the rows where that differs from $Q$.`],
            steps: [T`Putting $D\overline{R}$ for $D$: $Q_{\text{new}} = CD\overline{R} + \overline{C}Q$, one AND gate (and a NOT for $\overline{R}$) in front of the data input.`, T`With $C = 1$ the new state is $D\overline{R}$. For $R = 0$ it changes when $D \ne Q$ (2 rows); for $R = 1$ it changes when $Q = 1$, whatever $D$ is (2 rows): 4 rows.`],
            verify: () => { const t = tt(4, (r, c, d, q) => latch(c, d & (1 - r), q)); return [t, t.filter((v, row) => v !== (row & 1)).length]; }}),
        X('9.6', 6, {title: 'The 7475 latch chip', figs: ['9.3.7'], text: T`Exercise 6 builds the D latch with a 7475, which holds four D latches. From its pin diagram, which pin is (a) $V_{cc}$, (b) GND, (c) the data input of latch 1, (d) the enable shared by latches 1 and 2, (e) the output $Q$ of latch 1?`,
            parts: [bint('(a) $V_{cc}$', 5), bint('(b) GND', 12), bint('(c) 1D', 2), bint('(d) LE12', 13), bint('(e) 1Q', 16)],
            hints: [T`Unlike the 14-pin gate chips so far, the 7475 does not have its supply pins at the corners.`, T`Latches 1 and 2 share one enable, LE12; latches 3 and 4 share LE34.`],
            steps: [T`$V_{cc}$ is pin 5 and GND pin 12: the 7475 has its supply in the middle of its sides, so wiring the corners as for other chips would not power it.`, T`Latch 1: data 1D on pin 2, enable LE12 on pin 13, output 1Q on pin 16 (and $1\overline{Q}$ on pin 1).`],
            verify: () => { const left = ['1Q\'', '1D', '2D', 'LE34', 'Vcc', '3D', '4D', '4Q\''], right = ['4Q', '3Q', '3Q\'', 'GND', 'LE12', '2Q\'', '2Q', '1Q'], pin = n => left.includes(n) ? left.indexOf(n) + 1 : right.indexOf(n) + 9;
                return [pin('Vcc'), pin('GND'), pin('1D'), pin('LE12'), pin('1Q')]; }}),
        X('9.6', 7, {title: 'Counting the flip-flop’s gates', level: 2, minutes: '15–20 min', figs: ['9.4.3', '9.4.4'], text: T`Section 9.4 says that the true edge-triggered D flip-flop (Figure 9.4.4) has exactly as many gates as the illustrative one (Figure 9.4.3). Count the gates, each NOT, AND or NAND counting as one: (a) in Figure 9.4.3; (b) in Figure 9.4.4. (c) Figure 9.4.3 makes $\overline{D}$ with a NOT gate. Its lower input NAND could instead take the upper input NAND’s output in place of $\overline{D}$, as the classic gated latch does. How many gates would Figure 9.4.3 then have?`,
            parts: [bint('(a) Figure 9.4.3', 7), bint('(b) Figure 9.4.4', 6), bint('(c) Without the NOT on D', 6)],
            hints: [T`Figure 9.4.3: the clock passes a NOT and an AND (the edge detector), then a D latch like Figure 9.3.5.`, T`Figure 9.4.4 is built from NAND gates only, in three cross-coupled pairs.`],
            steps: [T`Figure 9.4.3: a NOT and an AND make the short clock pulse; a NOT makes $\overline{D}$; two NAND gates gate the inputs and two hold the state: 7 gates.`, T`Figure 9.4.4: 6 NAND gates (one of them with three inputs). As drawn the two differ by one gate, so the book’s claim does not quite hold.`, T`With the pulse at 1 the upper NAND outputs $\overline{D}$, and a NAND of $\overline{D}$ with the pulse gives $D$, as before; with the pulse at 0 both give 1 and the latch holds. The NOT is no longer needed: 6 gates, the same as Figure 9.4.4.`],
            // the two netlists, and a check that the changed one still latches (pulse p, data d, old state q)
            verify: () => {
                const fig943 = [['not', 'clk'], ['and', 'clk', 'nclk'], ['not', 'D'], ['nand', 'D', 'P'], ['nand', 'nD', 'P'], ['nand', 'A', 'Qb'], ['nand', 'B', 'Q']];
                const fig944 = Array(6).fill(['nand']), changed = fig943.filter(g => !(g[0] === 'not' && g[1] === 'D'));
                const ok = [0, 1].every(p => [0, 1].every(d => [0, 1].every(q => { const A = nand(d, p), B = nand(A, p); let Q = q, Qb = 1 - q; for (let i = 0; i < 6; i++) { Q = nand(A, Qb); Qb = nand(B, Q); } return Q === (p ? d : q); })));
                return [fig943.length, fig944.length, ok ? changed.length : NaN];
            }})
    ]);

    /* ---- chapter 10 ---- */
    /* Next-state tables of a counter: bit b of the state after s, don't-cares for unused states (left as 0). */
    const next = (m, step, b, n) => Array.from({length: 2 ** n}, (_, s) => s < m ? (((s + step) % m) >> b) & 1 : 0);
    const prog = (m, step, b) => next(m, step, b, 2).join('');
    chapter('kann', {no: 10, title: 'Sequential Circuits', url: chapterUrl(10), topic: 'digital', level: 1, from: '2026-12-08', minutes: '10–15 min',
        prereq: 'D flip-flops, multiplexers and K-maps.',
        idea: 'A counter is a register plus next-state logic: the next state is a truth table of the current one, built from gates or stored as a multiplexer program. States that never occur are don’t-cares, which simplify the logic.'}, [
        X('10.5', 1, {title: 'Programming the mod-4 counter', figs: ['10.3.1', '10.3.6'], text: T`Section 10.3 builds a mod-4 counter (00 → 01 → 10 → 11 → 00) from two D flip-flops and a 74153 holding two 4-to-1 multiplexers, with the current state $Q_1Q_0$ on the select lines. Each multiplexer’s program $I_0I_1I_2I_3$ lists one bit of the next state, for the states 00, 01, 10 and 11. What is the program for the multiplexer that drives (a) $Q_1$ and (b) $Q_0$?`,
            parts: [bbits('(a) $Q_1$ multiplexer', '0110'), bbits('(b) $Q_0$ multiplexer', '1010')],
            hints: [T`Write the state table: 00 goes to 01, 01 to 10, 10 to 11 and 11 to 00.`, T`Reading the first bits of the next states from top to bottom gives the $Q_1$ program.`],
            steps: [T`Next states: 01, 10, 11, 00.`, T`Their first bits, 0, 1, 1, 0, are the $Q_1$ program: 0110. Their second bits, 1, 0, 1, 0, are the $Q_0$ program: 1010.`, T`These are the values the book wires to the rails (1I = 0110, 2I = 1010). Changing those wires changes what the counter does, without touching its gates.`],
            verify: () => [prog(4, 1, 1), prog(4, 1, 0)]}),
        X('10.5', 2, {title: 'The mod-4 counter in gates', figs: ['10.3.4'], text: T`Exercise 2 computes the mod-4 counter’s next state with gates instead (Figure 10.3.4). Write (a) $Q_1^{\text{new}}$ and (b) $Q_0^{\text{new}}$ in terms of $Q_1$ and $Q_0$, as simply as you can (type Q1 and Q0).`,
            parts: [blogic('(a) $Q_1^{\\text{new}}$', Q2, 'Q1 ^ Q0', {lits: 4}), blogic('(b) $Q_0^{\\text{new}}$', Q2, "Q0'")],
            hints: [T`The state table is a truth table: inputs $Q_1Q_0$, outputs the next state.`, T`$Q_0$ flips on every tick; $Q_1$ flips when $Q_0$ was 1.`],
            steps: [T`$Q_0^{\text{new}}$ is 1, 0, 1, 0 for 00, 01, 10, 11: $\overline{Q_0}$.`, T`$Q_1^{\text{new}}$ is 0, 1, 1, 0: $Q_1 \oplus Q_0$, the XOR gate in Figure 10.3.4.`, T`Figure 10.3.4 uses NOT gates, two ANDs and an OR for $Q_0^{\text{new}}$; a single inverter would do.`],
            verify: () => [next(4, 1, 1, 2), next(4, 1, 0, 2)]}),
        X('10.5', 3, {title: 'A mod-4 down counter', text: T`Exercise 3 makes the counter count down: 11 → 10 → 01 → 00 → 11. Give the programs for (a) the $Q_1$ multiplexer and (b) the $Q_0$ multiplexer. Then write the next state with gates: (c) $Q_1^{\text{new}}$, (d) $Q_0^{\text{new}}$.`,
            parts: [bbits('(a) $Q_1$ multiplexer', '1001'), bbits('(b) $Q_0$ multiplexer', '1010'), blogic('(c) $Q_1^{\\text{new}}$', Q2, "(Q1 ^ Q0)'", {lits: 4}), blogic('(d) $Q_0^{\\text{new}}$', Q2, "Q0'")],
            hints: [T`The next states of 00, 01, 10, 11 are now 11, 00, 01, 10.`, T`Counting down, $Q_0$ still flips on every tick; $Q_1$ flips when $Q_0$ was 0.`],
            steps: [T`Next states 11, 00, 01, 10: their first bits 1, 0, 0, 1 give the $Q_1$ program 1001, and their second bits 1, 0, 1, 0 give 1010, the same as counting up.`, T`$Q_0^{\text{new}} = \overline{Q_0}$.`, T`$Q_1^{\text{new}}$ is 1 when $Q_1 = Q_0$: $\overline{Q_1 \oplus Q_0} = Q_1Q_0 + \overline{Q_1}\,\overline{Q_0}$, an XNOR.`],
            verify: () => [prog(4, 3, 1), prog(4, 3, 0), next(4, 3, 1, 2), next(4, 3, 0, 2)]}),
        X('10.5', '4a', {title: 'A mod-8 counter', text: T`Exercise 4 extends the counter. A mod-8 counter counts 000 → 001 → … → 111 → 000. (a) How many flip-flops does it need? Write the next-state logic (type Q2, Q1, Q0): (b) $Q_2^{\text{new}}$, (c) $Q_1^{\text{new}}$, (d) $Q_0^{\text{new}}$.`,
            parts: [bint('(a) Flip-flops', 3), blogic('(b) $Q_2^{\\text{new}}$', Q3, 'Q2 ^ Q1Q0', {lits: 7}), blogic('(c) $Q_1^{\\text{new}}$', Q3, 'Q1 ^ Q0', {lits: 4}), blogic('(d) $Q_0^{\\text{new}}$', Q3, "Q0'")],
            hints: [T`A bit of a binary counter flips when all the bits below it are 1.`, T`Flipping is XOR: $Q_k^{\text{new}} = Q_k \oplus (\text{all lower bits are }1)$.`],
            steps: [T`8 states need $\log_2 8 = 3$ flip-flops.`, T`$Q_0$ flips on every tick: $\overline{Q_0}$. $Q_1$ flips when $Q_0 = 1$: $Q_1 \oplus Q_0$.`, T`$Q_2$ flips when $Q_1Q_0 = 11$: $Q_2 \oplus Q_1Q_0$, or as a sum of products $Q_2\overline{Q_1} + Q_2\overline{Q_0} + \overline{Q_2}Q_1Q_0$ (7 literals).`],
            verify: () => { let ff = 0; while (2 ** ff < 8) ff++; return [ff, next(8, 1, 2, 3), next(8, 1, 1, 3), next(8, 1, 0, 3)]; }}),
        X('10.5', '4b', {title: 'A mod-6 counter', level: 2, minutes: '15–25 min', text: T`A mod-6 counter counts 000 → 001 → … → 101 → 000. States 110 and 111 never occur, so their next states are don’t-cares. Write minimal next-state logic (type Q2, Q1, Q0): (a) $Q_2^{\text{new}}$, (b) $Q_1^{\text{new}}$, (c) $Q_0^{\text{new}}$.`,
            parts: [blogic('(a) $Q_2^{\\text{new}}$', Q3, "Q1Q0 + Q2Q0'", {dc: [6, 7]}), blogic('(b) $Q_1^{\\text{new}}$', Q3, "Q1Q0' + Q2'Q1'Q0", {dc: [6, 7]}), blogic('(c) $Q_0^{\\text{new}}$', Q3, "Q0'", {dc: [6, 7]})],
            hints: [T`Write the six-row state table, then put X in rows 110 and 111 of each K-map.`, T`$Q_0$ still flips on every tick. $Q_2$ becomes 1 after 011 and stays 1 after 100.`],
            steps: [T`Next states for 000 to 101: 001, 010, 011, 100, 101, 000; X for 110 and 111.`, T`$Q_0^{\text{new}} = \overline{Q_0}$.`, T`$Q_2^{\text{new}}$ is 1 for 011 and 100. With the X’s: $Q_1Q_0$ (011, X 111) and $Q_2\overline{Q_0}$ (100, X 110): $Q_1Q_0 + Q_2\overline{Q_0}$.`, T`$Q_1^{\text{new}}$ is 1 for 001 and 010: $Q_1\overline{Q_0}$ (010, X 110) and $\overline{Q_2}\,\overline{Q_1}Q_0$ (001; 101 must give 0): $Q_1\overline{Q_0} + \overline{Q_2}\,\overline{Q_1}Q_0$.`],
            verify: () => [next(6, 1, 2, 3), next(6, 1, 1, 3), next(6, 1, 0, 3)]}),
        X('10.5', '4c', {title: 'A decade counter', level: 2, minutes: '20–30 min', text: T`A mod-10 (decade) counter counts 0000 → … → 1001 → 0000; states 1010 to 1111 are don’t-cares. Write minimal next-state logic (type Q3, Q2, Q1, Q0): (a) $Q_3^{\text{new}}$, (b) $Q_2^{\text{new}}$, (c) $Q_1^{\text{new}}$, (d) $Q_0^{\text{new}}$.`,
            parts: [blogic('(a) $Q_3^{\\text{new}}$', Q4, "Q2Q1Q0 + Q3Q0'", {dc: [10, 11, 12, 13, 14, 15]}), blogic('(b) $Q_2^{\\text{new}}$', Q4, 'Q2 ^ Q1Q0', {dc: [10, 11, 12, 13, 14, 15], lits: 7}),
                blogic('(c) $Q_1^{\\text{new}}$', Q4, "Q1Q0' + Q3'Q1'Q0", {dc: [10, 11, 12, 13, 14, 15]}), blogic('(d) $Q_0^{\\text{new}}$', Q4, "Q0'", {dc: [10, 11, 12, 13, 14, 15]})],
            hints: [T`Up to 1000 it counts like a mod-16 counter; only the step 1001 → 0000 differs, and the X’s cover 1010 to 1111.`, T`$Q_3$ is set after 0111 and stays set only at 1000.`],
            steps: [T`$Q_0^{\text{new}} = \overline{Q_0}$, as always.`, T`$Q_1^{\text{new}}$: as in a binary counter, $Q_1 \oplus Q_0$, except that 1001 must go to 0: $Q_1\overline{Q_0} + \overline{Q_3}\,\overline{Q_1}Q_0$ (5 literals).`, T`$Q_2^{\text{new}} = Q_2 \oplus Q_1Q_0$ needs no change ($\overline{Q_2}Q_1Q_0 + Q_2\overline{Q_0} + Q_2\overline{Q_1}$ as a sum of products).`, T`$Q_3^{\text{new}}$ is 1 for 0111 and 1000: $Q_2Q_1Q_0 + Q_3\overline{Q_0}$, using the X’s at 1010, 1100, 1110 and 1111.`],
            verify: () => [next(10, 1, 3, 4), next(10, 1, 2, 4), next(10, 1, 1, 4), next(10, 1, 0, 4)]})
    ]);
}
