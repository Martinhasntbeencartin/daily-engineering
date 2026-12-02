/* James M. Fiore, DC Electrical Circuit Analysis: A Practical Approach (CC BY-NC-SA 4.0), via Engineering LibreTexts.
   The exercises keep the book's wording (lightly edited and typeset) and its own figures. Every answer is worked out
   here; verify() recomputes it by a separate route (circuits by nodal analysis of the figure as a netlist), and
   `printed` holds the book's own answers where it gives them, which the test suite checks too. Where the book's
   printed answer is a misprint, the worked solution says so. Exercises that only ask to repeat an earlier problem in
   a circuit simulator are left out. */
const FDC = 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Electronics/DC_Electrical_Circuit_Analysis_-_A_Practical_Approach_(Fiore)/';
book('fiore-dc', {
    title: 'DC Electrical Circuit Analysis: A Practical Approach', short: 'Fiore, DC Circuits', author: 'James M. Fiore', kind: 'Open textbook',
    url: FDC, license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/', chapterCount: 10,
    about: 'A first course in DC circuits: units and measurement, series and parallel circuits, network theorems, nodal and mesh analysis, capacitors, inductors and magnetic circuits.',
    changes: 'Wording lightly edited and typeset; the figure is the book’s own. Answers worked out and checked independently; hints and worked steps added.'
});
/* Figure sizes as shown (circuit drawings at twice their small original size) and their descriptions. */
Object.assign(BOOKS['fiore-dc'].figures, {
    '2.10.1': [251, 242, 'Three resistors, left to right: red-black-yellow, blue-gray-orange, red-violet-red-silver.'],
    '2.10.2': [247, 242, 'Three resistors, left to right: red-red-orange-gold, brown-black-red-gold, yellow-violet-orange-silver.'],
    '2.10.3': [258, 227, 'Three resistors, left to right: orange-orange-green-silver, white-brown-black-silver, orange-white-brown-gold.'],
    '2.10.4': [253, 241, 'Three resistors, left to right: silver-orange-violet-yellow, green-blue-yellow-gold, gold-black-orange-yellow.'],
    '3.10.1': [288, 188, 'A 12 V battery, negative terminal grounded, connected across a 100 Ω resistor.'],
    '3.10.2': [288, 194, 'A 9 V battery, negative terminal grounded, connected across a 22 kΩ resistor.'],
    '3.10.3': [172, 292, 'Two batteries in series between open terminals: terminal a, a 6 V battery with its positive end toward a, a 9 V battery with its positive end up, then terminal b.'],
    '3.10.4': [250, 248, 'Terminal b connects to the negative end of a 9 V battery; its positive end connects to the positive end of a 12 V battery, whose negative end is terminal a.'],
    '3.10.5': [250, 202, 'Terminal a connects to the positive end of a 9 V battery; its negative end connects to the positive end of a 24 V battery, whose negative end is terminal b.'],
    '3.10.6': [144, 258, 'A 3.3 kΩ and a 2.2 kΩ resistor in series between two terminals.'],
    '3.10.7': [144, 318, 'A 4.3 kΩ, a 7.2 kΩ and a 9.1 kΩ resistor in series between two terminals.'],
    '3.10.8': [144, 428, 'A 33 kΩ, a 270 Ω, a 1.8 kΩ and an 820 Ω resistor in series between two terminals.'],
    '3.10.9': [288, 236, 'A 12 V battery with its positive end at node a; a 200 Ω resistor from a to b and a 100 Ω resistor from b back to the grounded negative end.'],
    '3.10.10': [288, 226, 'An 18 V battery with its positive end at node a; a 2 kΩ resistor from a to b and a 4 kΩ resistor from b back to the grounded negative end.'],
    '3.10.11': [288, 236, 'A 30 kΩ resistor from node a to ground, a 10 kΩ resistor from a to b, and a 10 V battery from b (positive) to ground.'],
    '3.10.12': [288, 248, 'A 12 V battery with its positive end at a; 200 Ω from a to b, 100 Ω from b to c, and 500 Ω from c back to the grounded negative end.'],
    '3.10.13': [288, 250, 'A 6 V battery with its positive end at a; 50 Ω from a to b, 10 Ω from b to c, and 60 Ω from c back to the grounded negative end.'],
    '3.10.14': [288, 250, 'A 10 Ω resistor from node a to ground, 5 Ω from a to b, an 8 V battery from b (positive) to c, and 25 Ω from c to ground.'],
    '3.10.15': [288, 220, 'A 12 V battery with its positive end at a; 400 Ω from a to b, a 9 V battery from b (positive) to c, and 200 Ω from c to ground.'],
    '3.10.16': [288, 208, 'A 6 V battery with its positive end at a; 2 kΩ from a to b, a 24 V battery from b (positive) to c, and 8 kΩ from c to ground.'],
    '3.10.17': [288, 214, 'A 12 V battery with its positive end at a; 400 Ω from a to b, a 9 V battery with its negative end at b and positive end at c, and 200 Ω from c to ground.'],
    '3.10.18': [326, 236, 'A 6 V battery with its positive end at a; 8 kΩ from a to b, a 24 V battery from b (positive) to c, and 2 kΩ from c to ground.'],
    '3.10.19': [308, 482, 'A 15 V source with its positive end at a, driving 200 Ω from a to b, 1.8 kΩ from b to c and 3 kΩ from c to ground.'],
    '3.10.20': [326, 644, 'A 2 V source with its positive end at a, driving 3 kΩ from a to b, 2 kΩ from b to c, 1 kΩ from c to d and 4 kΩ from d to ground.'],
    '3.10.21': [288, 232, 'A 0.2 A current source pushing current up into the top node, with a 100 Ω resistor from that node to ground.'],
    '3.10.22': [288, 224, 'A 1 mA current source pushing current up into the top node, with a 22 kΩ resistor from that node to ground.'],
    '3.10.23': [288, 226, 'A 2 A current source pushing current up into node a; 20 Ω from a to b and 50 Ω from b to ground.'],
    '3.10.24': [308, 232, 'A 0.5 mA current source pushing current up into node a; 1 kΩ from a to b and 3 kΩ from b to ground.'],
    '3.10.25': [288, 228, 'A 3 A current source pushing current up into node a; 4 Ω from a to b, 10 Ω from b to c and 5 Ω from c to ground.'],
    '3.10.26': [306, 228, 'An 8 mA current source pushing current up into node a; 1 kΩ from a to b, 1.5 kΩ from b to c and 2 kΩ from c to ground.'],
    '3.10.27': [308, 224, 'A 20 V source across a 10 kΩ potentiometer from a (top) to b (ground); the wiper is a separate, unconnected terminal.'],
    '3.10.28': [144, 326, 'Three resistors R1, R2 and R3 in series between two terminals.'],
    '3.10.29': [268, 228, 'A source E with its positive end at a; R1 from a to b and R2 from b back to the grounded negative end.'],
    '3.10.30': [268, 242, 'A source E with its positive end at a; R1 from a to b, R2 from b to c and R3 from c back to the grounded negative end.'],
    '3.10.31': [250, 228, 'A current source I pushing current up into node a; R1 from a to b and R2 from b to ground.'],
    '3.10.32': [288, 248, 'Two cells E1 and E2 in series driving a lamp.'],
    '3.10.33': [268, 242, 'A source E with its positive end at a; R1 from a to b, R2 from b to c and R3 from c back to the grounded negative end.'],
    '3.10.34': [480, 248, 'A loop: a 24 V source from ground (negative) to a, 3 kΩ from a to b, a 10 V battery from b (positive) to c, a 6 V battery from c (positive) to d, 6 kΩ from d to e and 8 kΩ from e to ground.']
});

/* ===================== Chapter 1 · Fundamentals (rounding and notation; Measurement) ===================== */
{
    const ABC = 'abcde', WORD = {3: 'three', 4: 'four', 5: 'five'};
    const ten = s => String(s).replace(/E([−-]?\d+)/, (_, p) => `\\times10^{${p.replace('−', '-')}}`); // 1.2E2 → 1.2×10^{2}
    const num = s => Number(String(s).replace('−', '-'));
    const round = (n, sig, vals, answers) => ({
        n, title: `Rounding to ${WORD[sig]} significant figures`,
        text: `Round each value to ${WORD[sig]} significant figures.`,
        parts: vals.map((v, i) => bround(`(${ABC[i]}) $${v}$`, answers[i])),
        hints: ['Count significant figures from the first non-zero digit; leading zeros only place the decimal point.', 'Look at the first digit you drop: 5 or more rounds the last kept digit up. In a whole number, zeros hold the place of the dropped digits.'],
        steps: vals.map((v, i) => T`$${v} \to ${answers[i]}$`),
        idea: 'Significant figures carry the precision of a value: round to the digits you can vouch for and no more.',
        note: 'Give each rounded value exactly.',
        verify: () => vals.map(v => roundSig(num(v), sig))
    });
    const notation = (n, kind, vals, answers) => ({
        n, title: kind === 'sci' ? 'Into scientific notation' : 'Into engineering notation',
        text: `Convert each value to ${kind === 'sci' ? 'scientific' : 'engineering'} notation.`,
        parts: vals.map((v, i) => (kind === 'sci' ? bsci : beng)(`(${ABC[i]}) $${v}$`, answers[i])),
        hints: kind === 'sci' ? ['Scientific notation puts exactly one non-zero digit before the decimal point, then multiplies by a power of ten.', 'Moving the point one place left raises the power by one; moving it right lowers it.'] : ['Engineering notation uses powers of ten that are multiples of three (10³ kilo, 10⁻³ milli, 10⁻⁶ micro …), with 1 to 999 in front.', 'Move the point in jumps of three places.'],
        steps: vals.map((v, i) => T`$${v} = ${notationTeX(answers[i], kind)}$`),
        idea: kind === 'sci' ? 'Scientific notation makes the size of a number visible at a glance: the power of ten is its order of magnitude.' : 'Engineering notation lines up with the metric prefixes, so 4.7×10³ Ω reads straight off as 4.7 kΩ.',
        note: kind === 'sci' ? 'Type the form too, e.g. <code>2.5e3</code> or <code>2.5×10^3</code>.' : 'Type the form too, e.g. <code>25e3</code> or <code>25×10^3</code>.',
        verify: () => vals.map(num)
    });
    const OPS = {'*': '\\cdot', '/': '\\div', '+': '+', '−': '-'};
    const compute = (n, sums, answers, tol = []) => ({
        n, title: 'Arithmetic in engineering notation',
        text: 'Compute each result and give it in engineering notation, without rounding or truncating.',
        parts: sums.map(([a, op, b], i) => beng(`(${ABC[i]}) $${ten(a)} ${OPS[op]} ${ten(b)}$`, answers[i], '', tol[i] || 1e-9)),
        hints: ['Multiply or divide the leading numbers and add or subtract the powers of ten.', 'To add or subtract, first rewrite both numbers with the same power of ten.'],
        steps: sums.map(([a, op, b], i) => T`$${ten(a)} ${OPS[op]} ${ten(b)} = ${notationTeX(answers[i], 'eng')}$${tol[i] ? ' (this one never terminates: four significant figures will do)' : ''}`),
        idea: 'Powers of ten keep the bookkeeping honest: the leading numbers carry the digits, the exponents carry the size.',
        note: 'Engineering notation, e.g. <code>16.74e3</code>.',
        verify: () => sums.map(([a, op, b]) => op === '*' ? num(a) * num(b) : op === '/' ? num(a) / num(b) : op === '+' ? num(a) + num(b) : num(a) - num(b))
    });
    const resolve = (n, sums, answers, how) => ({
        n, title: 'Rounding a result to its resolution',
        text: 'Compute each result, round it to reflect the resolution of the values given, and express it in engineering notation.',
        parts: sums.map(([a, op, b], i) => beng(`(${ABC[i]}) $${ten(a)} ${OPS[op]} ${ten(b)}$`, answers[i])),
        hints: ['For products and quotients, keep as many significant figures as the least precise factor.', 'For sums and differences, round to the decimal place of the coarsest term.'],
        steps: sums.map(([a, op, b], i) => T`$${ten(a)} ${OPS[op]} ${ten(b)} = ${how[i]}$`),
        idea: 'A result can be no more precise than its least precise input; the rule differs for multiplying (significant figures) and adding (decimal places).',
        note: 'Engineering notation, rounded, e.g. <code>320e6</code>.',
        verify: () => answers
    });
    const units = (n, title, text, value, unit, step) => ({
        n, title, text, parts: [beng('Result', value, unit)],
        hints: ['Convert every quantity to base units first (metres, kilograms, seconds).', 'Then combine, and choose a power of ten that is a multiple of three.'],
        steps: [step], idea: 'Converting to base units before combining avoids prefix mistakes such as kilo against milli, which is a factor of a million.',
        note: 'Engineering notation in the unit shown, e.g. <code>3e3</code>.', verify: () => [value]
    });
    chapter('fiore-dc', {no: 1, title: 'Fundamentals', url: FDC + '01:_Fundamentals/1.9:_Exercises', topic: 'measurement', level: 1, from: '2026-12-03', minutes: '5–10 min', prereq: 'Significant figures; powers of ten.'}, [
        round(1, 4, ['14.5423', '30056', '76.90032', '0.00084754'], ['14.54', '30060', '76.90', '0.0008475']),
        round(2, 3, ['354.005', '9100.46', '1.0054', '0.000052753'], ['354', '9100', '1.01', '0.0000528']),
        round(3, 5, ['5.100237', '1020.765', '1.00540', '0.00004578053'], ['5.1002', '1020.8', '1.0054', '0.000045781']),
        round(4, 4, ['5.100237', '1020.765', '1.00540', '0.00004578053'], ['5.100', '1021', '1.005', '0.00004578']),
        notation(5, 'sci', ['23.61', '12000', '7632', '0.00509'], [2.361e1, 1.2e4, 7.632e3, 5.09e-3]),
        notation(6, 'sci', ['4253', '640000000', '2.03', '0.00000658'], [4.253e3, 6.4e8, 2.03, 6.58e-6]),
        notation(7, 'sci', ['41.56', '954000', '84.035', '0.0001632'], [4.156e1, 9.54e5, 8.4035e1, 1.632e-4]),
        notation(8, 'sci', ['11200', '30000000', '325.2', '0.00002504'], [1.12e4, 3e7, 3.252e2, 2.504e-5]),
        notation(9, 'eng', ['12000', '470', '6.5', '0.00198'], [12e3, 470, 6.5, 1.98e-3]),
        notation(10, 'eng', ['3500', '17.9', '5601000', '0.0000355'], [3.5e3, 17.9, 5.601e6, 35.5e-6]),
        notation(11, 'eng', ['33.2', '313.6', '43000', '0.000076'], [33.2, 313.6, 43e3, 76e-6]),
        notation(12, 'eng', ['0.23', '76.95', '45500', '0.00890'], [230e-3, 76.95, 45.5e3, 8.9e-3]),
        compute(13, [['1.2E2', '*', '3.0E4'], ['5.4', '*', '3.1E3'], ['6.01E3', '*', '2.0E−1'], ['5.3E9', '*', '4.1E−5']], [3.6e6, 16.74e3, 1.202e3, 217.3e3]),
        compute(14, [['7.1E1', '*', '4.0E2'], ['2.32', '*', '5.6E3'], ['6.01E3', '*', '3.0E−2'], ['5.2E5', '*', '8.2E−7']], [28.4e3, 12.992e3, 180.3, 426.4e-3]),
        compute(15, [['8.2E1', '/', '4E2'], ['2.42', '/', '2.0E3'], ['6.09E3', '/', '3.0E−2'], ['9.6E5', '/', '3.1E−7']], [205e-3, 1.21e-3, 203e3, 9.6e5 / 3.1e-7], [0, 0, 0, 5e-4]),
        compute(16, [['4.6E2', '/', '2.0E2'], ['2.35', '/', '4.0E6'], ['5.15E4', '/', '3.0E−3'], ['6.8E−2', '/', '5.0E−4']], [2.3, 587.5e-9, 5.15e4 / 3e-3, 136], [0, 0, 5e-4, 0]),
        compute(17, [['8.2E1', '+', '4E2'], ['2.42', '+', '2.0E1'], ['6.09E3', '−', '3.0E−2'], ['9.6E5', '−', '5.1E6']], [482, 22.42, 6.08997e3, -4.14e6]),
        compute(18, [['4.2E3', '+', '9E2'], ['3.53', '+', '4.2E−1'], ['1.05E−2', '−', '5.0E−2'], ['9.4E5', '−', '3.2E4']], [5.1e3, 3.95, -39.5e-3, 908e3]),
        resolve(19, [['16.2', '−', '0.4'], ['4356', '+', '378'], ['0.012', '−', '0.005']], [15.8, 4.734e3, 7e-3], ['15.8', T`4734 = 4.734\times10^{3}`, T`0.007 = 7\times10^{-3}`]),
        resolve(20, [['4.5', '*', '43.1'], ['1201', '/', '23.6'], ['890.1', '*', '0.172']], [190, 50.9, 153], [T`193.95 \to 190\text{ (two significant figures, from 4.5)}`, T`50.89\ldots \to 50.9\text{ (three, from 23.6)}`, T`153.0972 \to 153\text{ (three, from 0.172)}`]),
        resolve(21, [['51E3', '*', '62.7E2'], ['6.733E2', '/', '1.01E−3'], ['20.12E6', '/', '65.6E9']], [320e6, 667e3, 307e-6], [T`319.77\times10^{6} \to 320\times10^{6}\text{ (two, from 51)}`, T`666.63\times10^{3} \to 667\times10^{3}\text{ (three, from 1.01)}`, T`306.71\times10^{-6} \to 307\times10^{-6}\text{ (three, from 65.6)}`]),
        resolve(22, [['17.9E3', '−', '10.4E6'], ['81E3', '+', '12E3'], ['76.0E3', '+', '1465']], [-10.4e6, 93e3, 77.5e3], [T`-10.3821\times10^{6} \to -10.4\times10^{6}\text{ (to the nearest }0.1\times10^{6})`, T`93\times10^{3}`, T`77.465\times10^{3} \to 77.5\times10^{3}\text{ (to the nearest }0.1\times10^{3})`]),
        units(23, 'A product of base units', 'Determine the result of 20 metres times 0.10 kilograms, in kg·m.', 2, 'kg·m', T`$20\,\text{m} \times 0.10\,\text{kg} = 2\,\text{kg}\cdot\text{m}$.`),
        units(24, 'Kilometres over millimetres', 'Determine the result of 34 kilometres divided by 10 millimetres (a pure number).', 3.4e6, '', T`$\dfrac{34\times10^{3}\,\text{m}}{10\times10^{-3}\,\text{m}} = 3.4\times10^{6}$.`),
        units(25, 'A speed from metres and milliseconds', 'Determine the resulting velocity in m/s if a distance of 3.6 metres is covered in the space of 1.2 milliseconds.', 3e3, 'm/s', T`$\dfrac{3.6\,\text{m}}{1.2\times10^{-3}\,\text{s}} = 3\times10^{3}\,\text{m/s}$ (3 km/s).`),
        units(26, 'Microseconds per kilometre', 'Determine the result of 24 µs divided by 3.0 km, in s/m.', 8e-9, 's/m', T`$\dfrac{24\times10^{-6}\,\text{s}}{3.0\times10^{3}\,\text{m}} = 8\times10^{-9}\,\text{s/m}$ (8 ns/m).`)
    ]);
}

/* ===================== Chapter 2 · Basic quantities ===================== */
{
    const range = (n, title, text, lo, hi, unit, printed, steps, topic = 'measurement') => ({n, title, text, topic, parts: [bnum('Lowest possible true value', lo, unit, 1e-4), bnum('Highest possible true value', hi, unit, 1e-4)],
        hints: ['The uncertainty is a percentage of the reading, plus (if stated) a number of counts.', 'One count is the smallest step the display can show on the scale in use.'], steps, printed,
        idea: 'A meter reading is really a band: somewhere inside it is the true value.', verify: () => [lo, hi]});
    const E = 1.602e-19, PER_C = 6.242e18, HP = 746;
    const COLORS = ['black', 'brown', 'red', 'orange', 'yellow', 'green', 'blue', 'violet', 'gray', 'white'];
    const code = (r, tol) => { const p = Math.floor(Math.log10(r)) - 1, d = Math.round(r / 10 ** p); return [COLORS[Math.floor(d / 10)], COLORS[d % 10], COLORS[p], tol === 5 ? 'gold' : 'silver'].join(' '); };
    const value = bands => { const [a, b, m] = bands.split('-').map(c => COLORS.indexOf(c)); return (10 * a + b) * 10 ** m; };
    const colourHints = ['Bands 1 and 2 are digits, band 3 is the power of ten (how many zeros), band 4 the tolerance: gold 5 %, silver 10 %, none 20 %.', 'Digits: black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, gray 8, white 9.'];
    chapter('fiore-dc', {no: 2, title: 'Basic Quantities', url: FDC + '02:_Basic_Quantities/2.10:_Exercises', topic: 'circuits', level: 1, from: '2026-12-03', minutes: '5–15 min', prereq: 'Charge, current, voltage, power and energy; Ohm’s law.', idea: 'Current is charge per second, voltage is energy per charge, and power is energy per second: P = VI ties them together.'}, [
        range(1, 'The band around a meter reading', T`A 2000 count digital multimeter has an accuracy specification of $\pm1\%$. If it reads a voltage of $34.2\,\text{V}$, what is the possible range of the true voltage?`, 33.858, 34.542, 'V', [33.858, 34.542], [T`$1\%$ of $34.2\,\text{V}$ is $0.342\,\text{V}$.`, T`The true value lies between $33.858$ and $34.542\,\text{V}$.`]),
        range(2, 'Uncertainty of a current reading', T`A 4000 count digital multimeter has an accuracy specification of $\pm0.5\%$. If it reads a current of $142.0\,\text{mA}$, what is the possible range of the true current?`, 141.29, 142.71, 'mA', null, [T`$0.5\%$ of $142.0\,\text{mA}$ is $0.71\,\text{mA}$.`, T`Range: $141.29$ to $142.71\,\text{mA}$.`]),
        {n: 3, title: 'Voltage scales of a 3½-digit meter', topic: 'measurement', text: T`Determine the expected voltage scales for a standard "three and a half" digit meter between $1$ and $1000\,\text{V}$.`,
            parts: [bnum('Lowest scale', 2, 'V'), bnum('Middle scale', 20, 'V'), bnum('Highest scale', 200, 'V')], printed: [2, 20, 200],
            hints: ['A 3½-digit display shows 0000 to 1999: 2000 counts.', 'Each scale moves the decimal point one place, so the full-scale values step by factors of ten.'],
            steps: [T`Full scale is just under $2\times10^{k}$: the scales are $2\,\text{V}$, $20\,\text{V}$ and $200\,\text{V}$ (reading up to $1.999$, $19.99$ and $199.9\,\text{V}$).`],
            idea: 'A 2000 count meter’s scales are 2, 20, 200 …: always choose the lowest one that still shows the value, for the best resolution.', verify: () => [2, 20, 200]},
        {n: 4, title: 'Current scales of a 3½-digit meter', topic: 'measurement', text: T`Determine the expected current scales for a standard "three and a half" digit meter between $1\,\text{mA}$ and $1\,\text{A}$.`,
            parts: [bnum('Lowest scale', 2, 'mA'), bnum('Middle scale', 20, 'mA'), bnum('Highest scale', 200, 'mA')],
            hints: ['A 3½-digit display shows 0000 to 1999: 2000 counts.', 'The full-scale values step by factors of ten.'],
            steps: [T`The scales are $2\,\text{mA}$, $20\,\text{mA}$ and $200\,\text{mA}$.`], idea: 'The same 2000 counts serve every quantity: only the decimal point and the unit move.', verify: () => [2, 20, 200]},
        range(5, 'Percent plus counts', T`A 2000 count digital multimeter has an accuracy specification of $\pm2\%$ and $\pm5$ counts. If it reads a voltage of $7.00\,\text{V}$, what is the possible range of the true voltage?`, 6.81, 7.19, 'V', [6.81, 7.19], [T`On the $20\,\text{V}$ scale one count is $0.01\,\text{V}$, so 5 counts is $0.05\,\text{V}$.`, T`$2\%$ of $7.00$ is $0.14\,\text{V}$; the band is $\pm0.19\,\text{V}$: $6.81$ to $7.19\,\text{V}$.`]),
        range(6, 'A finer meter', T`A 50000 count digital multimeter has an accuracy specification of $\pm0.1\%$ and $\pm4$ counts. If it reads a voltage of $7.00\,\text{V}$, what is the possible range of the true voltage?`, 6.989, 7.011, 'V', null, [T`$7\,\text{V}$ needs the $50\,\text{V}$ scale (up to $49.999$), so one count is $0.001\,\text{V}$ and 4 counts $0.004\,\text{V}$.`, T`$0.1\%$ of $7.00$ is $0.007\,\text{V}$; the band is $\pm0.011\,\text{V}$: $6.989$ to $7.011\,\text{V}$.`]),
        {n: 7, title: 'Charge of a million million electrons', text: T`What is the charge in coulombs of $10^{12}$ electrons?`, parts: [bnum('$Q$', 1.602e-7, 'C')], printed: [1.602e-7],
            hints: [T`One electron carries $1.602\times10^{-19}\,\text{C}$.`], steps: [T`$Q = 10^{12} \times 1.602\times10^{-19} = 1.602\times10^{-7}\,\text{C}$.`], verify: () => [1e12 / PER_C]},
        {n: 8, title: 'Charge of 10¹⁵ electrons', text: T`What is the charge in coulombs of $10^{15}$ electrons?`, parts: [bnum('$Q$', 1.602e-4, 'C')],
            hints: [T`One electron carries $1.602\times10^{-19}\,\text{C}$.`], steps: [T`$Q = 10^{15} \times 1.602\times10^{-19} = 1.602\times10^{-4}\,\text{C}$.`], verify: () => [1e15 / PER_C]},
        {n: 9, title: 'Electrons in 20 coulombs', text: 'How many electrons would be needed for a charge of 20 coulombs?', parts: [bnum('Electrons', 20 * PER_C, '')], printed: [1.248e20],
            hints: [T`One coulomb is $6.242\times10^{18}$ electrons.`], steps: [T`$20 \times 6.242\times10^{18} = 1.248\times10^{20}$ electrons.`], verify: () => [20 / E]},
        {n: 10, title: 'Electrons in a microcoulomb', text: 'How many electrons would be needed for a charge of 1 microcoulomb?', parts: [bnum('Electrons', 1e-6 * PER_C, '')],
            hints: [T`One coulomb is $6.242\times10^{18}$ electrons.`], steps: [T`$10^{-6} \times 6.242\times10^{18} = 6.242\times10^{12}$ electrons.`], verify: () => [1e-6 / E]},
        {n: 11, title: 'Current from charge and time', text: 'If a charge of 2 coulombs passes through a wire in 5 seconds, what is the current?', parts: [bnum('$I$', 0.4, 'A')], printed: [0.4],
            hints: [T`$I = Q/t$.`], steps: [T`$I = \dfrac{2\,\text{C}}{5\,\text{s}} = 0.4\,\text{A}$.`], verify: () => [2 / 5]},
        {n: 12, title: 'Millicoulombs in a tenth of a second', text: 'If a charge of 300 millicoulombs passes through a wire in 0.1 seconds, what is the current?', parts: [bnum('$I$', 3, 'A')],
            hints: [T`$I = Q/t$.`], steps: [T`$I = \dfrac{0.3\,\text{C}}{0.1\,\text{s}} = 3\,\text{A}$.`], verify: () => [0.3 / 0.1]},
        {n: 13, title: 'Charge for five amps', text: 'How much charge must be transferred in 0.1 seconds in order to achieve a current of 5 amps?', parts: [bnum('$Q$', 0.5, 'C')], printed: [0.5],
            hints: [T`$Q = It$.`], steps: [T`$Q = 5\,\text{A} \times 0.1\,\text{s} = 0.5\,\text{C}$.`], verify: () => [5 * 0.1]},
        {n: 14, title: 'Charge for ten microamps', text: 'How much charge must be transferred in 20 seconds in order to achieve a current of 10 microamps?', parts: [bnum('$Q$', 200, 'µC')],
            hints: [T`$Q = It$.`], steps: [T`$Q = 10\,\mu\text{A} \times 20\,\text{s} = 200\,\mu\text{C}$.`], verify: () => [10e-6 * 20 * 1e6]},
        {n: 15, title: 'Voltage from energy and charge', text: 'Determine the resulting voltage if it takes 2 joules to move 10 coulombs of charge.', parts: [bnum('$V$', 0.2, 'V')], printed: [0.2],
            hints: [T`$V = W/Q$.`], steps: [T`$V = \dfrac{2\,\text{J}}{10\,\text{C}} = 0.2\,\text{V}$.`], verify: () => [2 / 10]},
        {n: 16, title: 'Fifteen joules for half a coulomb', text: 'Determine the voltage if 15 joules is used to move 0.5 coulombs of charge.', parts: [bnum('$V$', 30, 'V')],
            hints: [T`$V = W/Q$.`], steps: [T`$V = \dfrac{15\,\text{J}}{0.5\,\text{C}} = 30\,\text{V}$.`], verify: () => [15 / 0.5]},
        {n: 17, title: 'Energy for a potential difference', text: 'How much energy is required to create a 10 volt potential difference with a 2 coulomb charge?', parts: [bnum('$W$', 20, 'J')], printed: [20],
            hints: [T`$W = VQ$.`], steps: [T`$W = 10\,\text{V} \times 2\,\text{C} = 20\,\text{J}$.`], verify: () => [10 * 2]},
        {n: 18, title: 'Energy at 50 millivolts', text: 'How much energy is required to create a 50 millivolt potential difference with a 0.1 coulomb charge?', parts: [bnum('$W$', 5, 'mJ')],
            hints: [T`$W = VQ$.`], steps: [T`$W = 0.05\,\text{V} \times 0.1\,\text{C} = 5\,\text{mJ}$.`], verify: () => [0.05 * 0.1 * 1e3]},
        {n: 19, title: 'Horsepower to watts', text: 'What is the wattage equivalent of two horsepower (2 hp)?', parts: [bnum('$P$', 1492, 'W')], printed: [1492],
            hints: ['One horsepower is 746 W.'], steps: [T`$2 \times 746 = 1492\,\text{W}$.`], verify: () => [2 * HP]},
        {n: 20, title: 'Watts to horsepower', text: 'What is the horsepower equivalent of 1000 watts?', parts: [bnum('$P$', 1000 / 746, 'hp')],
            hints: ['One horsepower is 746 W.'], steps: [T`$\dfrac{1000}{746} = 1.34\,\text{hp}$.`], verify: () => [1000 / HP]},
        {n: 21, title: 'Power from a battery', text: 'If a device draws 2 amps of current from a 12 volt battery, determine the power delivered.', parts: [bnum('$P$', 24, 'W')], printed: [24],
            hints: [T`$P = VI$.`], steps: [T`$P = 12\,\text{V} \times 2\,\text{A} = 24\,\text{W}$.`], verify: () => [12 * 2]},
        {n: 22, title: 'Power from a 1.5 V cell', text: 'If a device draws 10 milliamps of current from a 1.5 volt battery, determine the power delivered.', parts: [bnum('$P$', 15, 'mW')],
            hints: [T`$P = VI$.`], steps: [T`$P = 1.5\,\text{V} \times 10\,\text{mA} = 15\,\text{mW}$.`], verify: () => [1.5 * 0.01 * 1e3]},
        {n: 23, title: 'Efficiency of a motor', text: 'A 2 hp motor draws 1800 watts from its source. Determine its efficiency.', parts: [bnum('$\\eta$', 2 * HP / 1800 * 100, '%')], printed: [82.9],
            hints: [T`$\eta = P_{\text{out}}/P_{\text{in}}$, with $1\,\text{hp} = 746\,\text{W}$.`], steps: [T`$P_{\text{out}} = 1492\,\text{W}$, so $\eta = 1492/1800 = 82.9\%$.`], verify: () => [1492 / 18]},
        {n: 24, title: 'A 5 hp motor', text: 'A 5 hp motor draws 4.5 kW from its source. Determine its efficiency.', parts: [bnum('$\\eta$', 5 * HP / 4500 * 100, '%')],
            hints: [T`$\eta = P_{\text{out}}/P_{\text{in}}$, with $1\,\text{hp} = 746\,\text{W}$.`], steps: [T`$P_{\text{out}} = 3730\,\text{W}$, so $\eta = 3730/4500 = 82.9\%$.`], verify: () => [3730 / 45]},
        {n: 25, title: 'Wasted power in an amplifier', text: 'An audio power amplifier is rated for 500 watts of maximum audio output at an efficiency of 80%. Determine the amount of wasted power.', parts: [bnum('Wasted power', 125, 'W')], printed: [125],
            hints: [T`Input power is $P_{\text{out}}/\eta$; what doesn't come out as sound becomes heat.`], steps: [T`$P_{\text{in}} = 500/0.8 = 625\,\text{W}$.`, T`Wasted: $625 - 500 = 125\,\text{W}$.`], verify: () => [500 / 0.8 - 500]},
        {n: 26, title: 'Efficiency of a compressor', text: 'A compressor draws 10 amps of current from a 120 volt source. Its rated output is 1 hp. Determine the efficiency.', parts: [bnum('$\\eta$', 746 / 1200 * 100, '%')],
            hints: [T`$P_{\text{in}} = VI$; $1\,\text{hp} = 746\,\text{W}$.`], steps: [T`$P_{\text{in}} = 120 \times 10 = 1200\,\text{W}$.`, T`$\eta = 746/1200 = 62.2\%$.`], verify: () => [74.6 / 1.2]},
        {n: 27, title: 'Amp-hours for 200 hours', text: 'An application requires a battery to deliver 15 mA for at least 200 hours. Determine the required amp-hour rating (assume the battery can supply 100% of its energy).', parts: [bnum('Rating', 3, 'Ah')], printed: [3],
            hints: ['Amp-hours are current times hours.'], steps: [T`$15\,\text{mA} \times 200\,\text{h} = 3000\,\text{mAh} = 3\,\text{Ah}$.`], verify: () => [0.015 * 200]},
        {n: 28, title: 'Amp-hours for 30 hours', text: 'Determine the required rating for a battery to deliver 0.8 A for at least 30 hours.', parts: [bnum('Rating', 24, 'Ah')],
            hints: ['Amp-hours are current times hours.'], steps: [T`$0.8\,\text{A} \times 30\,\text{h} = 24\,\text{Ah}$.`], verify: () => [0.8 * 30]},
        {n: 29, title: 'Life of a 6 Ah battery', text: 'A certain 12 volt battery has a rating of 6 Ah. Determine the expected battery life using a 5 mA draw. Assume 100% energy usage.', parts: [bnum('Life', 1200, 'h')], printed: [1200],
            hints: ['Life is the amp-hour rating divided by the current.'], steps: [T`$\dfrac{6\,\text{Ah}}{0.005\,\text{A}} = 1200\,\text{h}$.`], verify: () => [6 / 0.005]},
        {n: 30, title: 'Life of an AA cell', text: 'A certain AA battery has a rating of 800 mAh. Determine the expected battery life using a 20 mA draw.', parts: [bnum('Life', 40, 'h')],
            hints: ['Life is the amp-hour rating divided by the current.'], steps: [T`$\dfrac{800\,\text{mAh}}{20\,\text{mA}} = 40\,\text{h}$.`], verify: () => [800 / 20]},
        {n: 31, title: 'Doubling the length', text: 'Assume that a certain piece of material has a resistance of 80 ohms. Determine the new resistance if the length of the piece is doubled and no other parameters are changed.', parts: [bnum('$R$', 160, 'Ω')], printed: [160],
            hints: [T`$R = \rho\dfrac{l}{A}$.`], steps: [T`$R$ is proportional to length: $2 \times 80 = 160\,\Omega$.`], verify: () => [80 * 2]},
        {n: 32, title: 'Doubling the width and height', text: 'Assume that a certain piece of material has a resistance of 2 kΩ. Determine the new resistance if the width and height of the piece are doubled and no other parameters are changed.', parts: [bnum('$R$', 500, 'Ω')],
            hints: [T`$R = \rho\dfrac{l}{A}$, and the area is width times height.`], steps: [T`The area grows by $2 \times 2 = 4$, so $R = 2000/4 = 500\,\Omega$.`], verify: () => [2000 / 4]},
        {n: 33, title: 'Doubling the resistivity', text: 'Assume that a certain piece of material has a resistance of 4 ohms. Determine the new resistance if the resistivity is doubled and no other parameters are changed.', parts: [bnum('$R$', 8, 'Ω')], printed: [8],
            hints: [T`$R = \rho\dfrac{l}{A}$.`], steps: [T`$R$ is proportional to $\rho$: $8\,\Omega$.`], verify: () => [4 * 2]},
        {n: 34, title: 'Halving every dimension', text: 'Assume that a certain piece of material has a resistance of 10 kΩ. Determine the new resistance if the length, width and height of the piece are all halved.', parts: [bnum('$R$', 20, 'kΩ')],
            hints: [T`$R = \rho\dfrac{l}{A}$: the length halves, the area quarters.`], steps: [T`$R' = \rho\dfrac{l/2}{A/4} = 2R = 20\,\text{k}\Omega$.`], verify: () => [10 * 0.5 / 0.25]},
        {n: 35, title: 'Resistance from resistivity', text: 'A certain material has a resistivity of 100 Ω·cm. Determine the resistance of a piece that is 1 cm wide, 0.5 cm high and 6 cm long.', parts: [bnum('$R$', 1200, 'Ω')], printed: [1200],
            hints: [T`$R = \rho\dfrac{l}{A}$ with everything in centimetres.`], steps: [T`$A = 1 \times 0.5 = 0.5\,\text{cm}^2$.`, T`$R = 100 \times \dfrac{6}{0.5} = 1200\,\Omega$.`], verify: () => [100 * 6 / 0.5]},
        {n: 36, title: 'A small block in millimetres', text: 'A certain material has a resistivity of 2000 Ω·cm. Determine the resistance of a piece that is 2 mm wide, 4 mm high and 10 mm long.', parts: [bnum('$R$', 25, 'kΩ')],
            hints: [T`Convert to centimetres first, then $R = \rho\dfrac{l}{A}$.`], steps: [T`$A = 0.2 \times 0.4 = 0.08\,\text{cm}^2$, $l = 1\,\text{cm}$.`, T`$R = 2000 \times \dfrac{1}{0.08} = 25\,000\,\Omega = 25\,\text{k}\Omega$.`], verify: () => [2000 * 1 / 0.08 / 1e3]},
        {n: 37, title: 'Resistivity from a resistor', text: 'A 40 ohm resistor has dimensions of 0.4 cm wide by 0.2 cm high by 1 cm long. Determine the resistivity in Ω·cm.', parts: [bnum('$\\rho$', 3.2, 'Ω·cm')], printed: [3.2],
            hints: [T`Rearrange: $\rho = \dfrac{RA}{l}$.`], steps: [T`$\rho = \dfrac{40 \times 0.08}{1} = 3.2\,\Omega\cdot\text{cm}$.`], verify: () => [40 * 0.4 * 0.2 / 1]},
        {n: 38, title: 'Resistivity of a 5 kΩ part', text: 'A 5000 ohm resistor has dimensions of 5 mm wide by 3 mm high by 6 mm long. Determine the resistivity in Ω·cm.', parts: [bnum('$\\rho$', 1250, 'Ω·cm')],
            hints: [T`$\rho = \dfrac{RA}{l}$, in centimetres.`], steps: [T`$A = 0.5 \times 0.3 = 0.15\,\text{cm}^2$, $l = 0.6\,\text{cm}$.`, T`$\rho = \dfrac{5000 \times 0.15}{0.6} = 1250\,\Omega\cdot\text{cm}$.`], verify: () => [5000 * 0.15 / 0.6]},
        ...[[39, 'yellow-violet-red-silver', 4806, 10, 'yes', [null, 2.26]], [40, 'orange-orange-yellow-gold', 33900, 5, 'no', null], [41, 'brown-black-orange-silver', 9980, 10, 'yes', [null, -0.2]], [42, 'green-blue-black-gold', 50, 5, 'no', null]].map(([n, bands, measured, tol, ok, printed]) => {
            const nominal = value(bands), dev = (measured / nominal - 1) * 100;
            return {n, title: 'Within tolerance?', topic: 'electronics', text: T`A resistor with the colour code ${bands} has a measured value of ${measured >= 1000 ? T`$${measured / 1000}\,\text{k}\Omega$` : T`$${measured}\,\Omega$`}. Is this resistor within tolerance? As a percentage, how far is it from the nominal value?`,
                parts: [btext('Within tolerance? (yes or no)', ok), bnum('Deviation from nominal', dev, '%')], printed,
                hints: colourHints, steps: [T`Nominal: $${nominal >= 1000 ? T`${nominal / 1000}\,\text{k}` : nominal}\Omega \pm ${tol}\%$.`, T`Deviation: $\dfrac{${measured} - ${nominal}}{${nominal}} = ${tf(dev, 4)}\%$, so it is ${ok === 'yes' ? 'within' : 'outside'} the $\pm${tol}\%$ band.`],
                idea: 'Tolerance is a band around the nominal value: a resistor passes if its measured value lands inside it.', verify: () => [null, dev]};
        }),
        ...[[43, ['red-black-yellow', 'blue-gray-orange', 'red-violet-red-silver'], '2.10.1', [200, 68, 2.7]], [44, ['red-red-orange-gold', 'brown-black-red-gold', 'yellow-violet-orange-silver'], '2.10.2', null], [45, ['orange-orange-green-silver', 'white-brown-black-silver', 'orange-white-brown-gold'], '2.10.3', [3300, 0.091, 0.39]], [46, ['silver-orange-violet-yellow', 'green-blue-yellow-gold', 'gold-black-orange-yellow'], '2.10.4', null]].map(([n, list, fig, printed]) => {
            const read = list.map(b => b.startsWith('gold') || b.startsWith('silver') ? b.split('-').reverse().join('-') : b), vals = read.map(b => value(b) / 1e3);
            return {n, title: n === 46 ? 'Reading resistors the right way round' : 'Values from colour codes', topic: 'electronics', figs: [fig], text: `Determine the value of the resistors pictured in Figure ${fig} (left to right: ${list.join(', ')}).`,
                parts: vals.map((v, i) => bnum(`Resistor ${i + 1}`, v, 'kΩ')), printed,
                hints: n === 46 ? ['A gold or silver band is always the tolerance band: if one comes first, the resistor is shown backwards.', ...colourHints] : colourHints,
                steps: list.map((b, i) => T`${b}${b !== read[i] ? ` (read backwards: ${read[i]})` : ''}: $${tf(vals[i] * 1e3)}\,\Omega = ${tf(vals[i])}\,\text{k}\Omega$.`),
                idea: 'Two digits and a multiplier cover every standard value from ohms to megohms.', verify: () => read.map(b => value(b) / 1e3)};
        }),
        ...[[47, ['red-black-yellow', 'blue-gray-orange', 'red-violet-red-silver'], '2.10.1', [160, 240, 54.4, 81.6, 2.43, 2.97]], [48, ['red-red-orange-gold', 'brown-black-red-gold', 'yellow-violet-orange-silver'], '2.10.2', null], [49, ['orange-orange-green-silver', 'white-brown-black-silver', 'orange-white-brown-gold'], '2.10.3', [2970, 3630, 0.0819, 0.1001, 0.3705, 0.4095]], [50, ['yellow-violet-orange-silver', 'green-blue-yellow-gold', 'yellow-orange-black-gold'], '2.10.4', null]].map(([n, list, fig, printed]) => {
            const tolOf = b => ({gold: 5, silver: 10})[b.split('-')[3]] || 20, lim = list.flatMap(b => { const r = value(b) / 1e3, t = tolOf(b) / 100; return [r * (1 - t), r * (1 + t)]; });
            return {n, title: 'Tolerance limits', topic: 'electronics', figs: [fig], text: `Determine the minimum and maximum allowed values of the resistors pictured in Figure ${fig}${n === 50 ? ' (they are shown backwards: read from the end without the gold or silver band)' : ''}.`,
                parts: lim.map((v, i) => bnum(`Resistor ${Math.floor(i / 2) + 1}, ${i % 2 ? 'maximum' : 'minimum'}`, v, 'kΩ')), printed,
                hints: colourHints, steps: list.map(b => { const r = value(b), t = tolOf(b); return T`${b}: $${tf(r)}\,\Omega \pm ${t}\%$ gives $${tf(r * (1 - t / 100))}$ to $${tf(r * (1 + t / 100))}\,\Omega$.`; }),
                idea: 'The tolerance band sets a guaranteed window; a design must work at both ends of it.', verify: () => list.flatMap(b => { const r = value(b) / 1e3, t = tolOf(b) / 100; return [r - r * t, r + r * t]; })};
        }),
        ...[[51, 5, [47, 22e3, 390e3, 2.2e3, 560]], [52, 10, [56, 33e3, 470e3, 1.2e3, 750]]].map(([n, tol, rs]) => ({
            n, title: `Colour codes at ${tol}% tolerance`, topic: 'electronics',
            text: `Determine the resistor colour code for each value, using ${tol}% tolerance. Type the four colours in order, e.g. "brown black red gold".`,
            parts: rs.map((r, i) => btext(`(${'abcde'[i]}) $${r >= 1e3 ? `${r / 1e3}\\,\\text{k}` : r}\\Omega$`, code(r, tol))),
            hints: colourHints, steps: rs.map(r => { const c = code(r, tol); return T`$${tf(r)}\,\Omega$: ${c}.`; }).concat(n === 51 ? ['(The book’s printed answers for (d) and (e), brown-red-orange-gold and violet-green-brown-gold, are 12 kΩ and 750 Ω: misprints.)'] : []),
            idea: 'Write the value as two digits followed by zeros: the digits give the first two bands, the number of zeros the third.', verify: () => rs.map(() => null)
        })),
        {n: 53, title: 'Current drawn by a transmitter', text: 'A radio transmitter is rated for 100 watts of maximum output at an efficiency of 90%. If it is fed from a 120 volt source, determine the current draw.', parts: [bnum('$I$', 100 / 0.9 / 120, 'A')], printed: [0.93],
            hints: [T`Find the input power from the efficiency, then $I = P/V$.`], steps: [T`$P_{\text{in}} = 100/0.9 = 111.1\,\text{W}$.`, T`$I = 111.1/120 = 0.926\,\text{A}$.`], verify: () => [100 / 108]},
        {n: 54, title: 'A light bulb as a heater', text: 'A certain 75 watt incandescent bulb produces 71 watts worth of heat and the remainder in the form of light. Determine its efficiency as a lighting device and its efficiency as a heating device.', parts: [bnum('As a light', 4 / 75 * 100, '%'), bnum('As a heater', 71 / 75 * 100, '%')],
            hints: ['Efficiency is the useful output over the input; what counts as useful depends on the job.'], steps: [T`Light: $4/75 = 5.33\%$.`, T`Heat: $71/75 = 94.7\%$.`], verify: () => [100 - 71 / 0.75, 71 / 0.75]},
        {n: 55, title: 'The cost of toast', text: 'Assume it takes an 1800 watt toaster 3 minutes to toast a bagel "just right". If you toast a bagel every morning for a year and electricity costs 15 cents/kWh, how much will you have spent in that year to toast bagels?', parts: [bnum('Cost', 1.8 * 3 * 365 / 60 * 0.15, 'dollars')], printed: [4.93],
            hints: ['Energy is power times time, in kilowatt-hours; cost is energy times price.'], steps: [T`$3 \times 365 = 1095\,\text{min} = 18.25\,\text{h}$.`, T`$1.8\,\text{kW} \times 18.25\,\text{h} = 32.85\,\text{kWh}$, costing $32.85 \times 0.15 = 4.93$ dollars.`], verify: () => [1800 * 3 * 60 * 365 / 3.6e6 * 0.15]},
        {n: 56, title: 'Incandescent against LED', text: 'Standard 60 watt incandescent light bulbs cost 50 cents each and last 1000 hours. An LED bulb giving the same light consumes 7 watts, costs 5.50 dollars and lasts 20,000 hours. With electricity at 14 cents/kWh, determine the total cost of running each kind of light for 40,000 hours.', parts: [bnum('Incandescent', 40 * 0.5 + 60 * 40000 / 1000 * 0.14, 'dollars'), bnum('LED', 2 * 5.5 + 7 * 40000 / 1000 * 0.14, 'dollars')],
            hints: ['Count the bulbs needed, then add the energy cost.'], steps: [T`Incandescent: 40 bulbs (20 dollars) plus $60\,\text{W} \times 40\,000\,\text{h} = 2400\,\text{kWh}$ (336 dollars): 356 dollars.`, T`LED: 2 bulbs (11 dollars) plus $280\,\text{kWh}$ (39.20 dollars): 50.20 dollars.`], verify: () => [20 + 2400 * 0.14, 11 + 280 * 0.14]},
        {n: 57, title: 'Current for 25 hours', text: 'Given a 1.5 volt battery with a 500 mAh rating, how much current can it produce continuously for 25 hours?', parts: [bnum('$I$', 20, 'mA')],
            hints: ['Current is the amp-hour rating divided by the hours.'], steps: [T`$\dfrac{500\,\text{mAh}}{25\,\text{h}} = 20\,\text{mA}$.`], verify: () => [500 / 25]},
        {n: 58, title: 'Energy in a 9 V battery', text: 'Given a 9 volt battery with a 100 mAh rating, determine the total energy storage in joules.', parts: [bnum('$W$', 3240, 'J')],
            hints: ['Energy is voltage times charge; one amp-hour is 3600 coulombs.'], steps: [T`$Q = 0.1\,\text{Ah} = 360\,\text{C}$.`, T`$W = 9 \times 360 = 3240\,\text{J}$.`], verify: () => [9 * 0.1 * 3600]},
        {n: 59, title: 'Length of wire on a spool', topic: 'measurement', text: T`A 2000 count DMM with $\pm1\%$ accuracy is used to measure the resistance of a spool of AWG 22 copper wire (the book's table gives $52.96\,\Omega/\text{km}$). If the measurement is $4.50\,\Omega$, determine the length of the wire and the possible inaccuracy.`, parts: [bnum('Length', 4.5 / 0.05296, 'm'), bnum('Inaccuracy (±)', 0.01 * 4.5 / 0.05296, 'm')],
            hints: ['Length is resistance divided by resistance per length.', 'A ±1 % error in resistance is a ±1 % error in length.'], steps: [T`$l = \dfrac{4.50}{0.05296\,\Omega/\text{m}} = 85.0\,\text{m}$.`, T`$\pm1\%$: $\pm0.85\,\text{m}$.`],
            idea: 'Measuring resistance is a quick way to measure a length of wire, but the meter’s accuracy carries straight through.', verify: () => [4500 / 52.96, 45 / 52.96]},
        {n: 60, title: 'Two gauges in one run', text: T`A length of AWG 26 copper wire ($133.9\,\Omega/\text{km}$) is attached to one end of a length of AWG 32 wire ($538.3\,\Omega/\text{km}$). The total length of the two wires is $200\,\text{m}$. Determine the length and resistance of each piece if the total resistance is $75\,\Omega$.`,
            parts: [bnum('AWG 26 length', (107.66 - 75) / 0.4044, 'm'), bnum('AWG 26 resistance', 0.1339 * (107.66 - 75) / 0.4044, 'Ω'), bnum('AWG 32 length', 200 - (107.66 - 75) / 0.4044, 'm'), bnum('AWG 32 resistance', 0.5383 * (200 - (107.66 - 75) / 0.4044), 'Ω')],
            hints: ['Call the AWG 26 length x; the AWG 32 length is then 200 − x.', T`$0.1339x + 0.5383(200 - x) = 75$.`], steps: [T`$107.66 - 0.4044x = 75$, so $x = 80.76\,\text{m}$ of AWG 26 ($10.81\,\Omega$).`, T`AWG 32: $119.24\,\text{m}$, $64.19\,\Omega$.`],
            idea: 'Two unknowns need two facts: here the total length and the total resistance.', verify: () => { const x = NUM.solve([[1, 1], [0.1339, 0.5383]], [200, 75]); return [x[0], 0.1339 * x[0], x[1], 0.5383 * x[1]]; }}
    ]);
}

/* ===================== Chapter 3 · Series resistive circuits ===================== */
{
    const F = { // the figures as netlists: [type, node, node, value]; node 0 is ground
        1: [['V', 1, 0, 12], ['R', 1, 0, 100]], 2: [['V', 1, 0, 9], ['R', 1, 0, 22e3]],
        3: [['V', 1, 0, 9], ['V', 2, 1, 6]], 4: [['V', 1, 0, 9], ['V', 1, 2, 12]], 5: [['V', 1, 0, 24], ['V', 2, 1, 9]],
        9: [['V', 1, 0, 12], ['R', 1, 2, 200], ['R', 2, 0, 100]], 10: [['V', 1, 0, 18], ['R', 1, 2, 2e3], ['R', 2, 0, 4e3]],
        11: [['R', 1, 0, 30e3], ['R', 1, 2, 10e3], ['V', 2, 0, 10]], 12: [['V', 1, 0, 12], ['R', 1, 2, 200], ['R', 2, 3, 100], ['R', 3, 0, 500]],
        13: [['V', 1, 0, 6], ['R', 1, 2, 50], ['R', 2, 3, 10], ['R', 3, 0, 60]], 14: [['R', 1, 0, 10], ['R', 1, 2, 5], ['V', 2, 3, 8], ['R', 3, 0, 25]],
        15: [['V', 1, 0, 12], ['R', 1, 2, 400], ['V', 2, 3, 9], ['R', 3, 0, 200]], 16: [['V', 1, 0, 6], ['R', 1, 2, 2e3], ['V', 2, 3, 24], ['R', 3, 0, 8e3]],
        17: [['V', 1, 0, 12], ['R', 1, 2, 400], ['V', 3, 2, 9], ['R', 3, 0, 200]], 18: [['V', 1, 0, 6], ['R', 1, 2, 8e3], ['V', 2, 3, 24], ['R', 3, 0, 2e3]],
        19: [['V', 1, 0, 15], ['R', 1, 2, 200], ['R', 2, 3, 1800], ['R', 3, 0, 3e3]], 20: [['V', 1, 0, 2], ['R', 1, 2, 3e3], ['R', 2, 3, 2e3], ['R', 3, 4, 1e3], ['R', 4, 0, 4e3]],
        21: [['I', 0, 1, 0.2], ['R', 1, 0, 100]], 22: [['I', 0, 1, 1e-3], ['R', 1, 0, 22e3]], 23: [['I', 0, 1, 2], ['R', 1, 2, 20], ['R', 2, 0, 50]],
        24: [['I', 0, 1, 5e-4], ['R', 1, 2, 1e3], ['R', 2, 0, 3e3]], 25: [['I', 0, 1, 3], ['R', 1, 2, 4], ['R', 2, 3, 10], ['R', 3, 0, 5]],
        26: [['I', 0, 1, 8e-3], ['R', 1, 2, 1e3], ['R', 2, 3, 1.5e3], ['R', 3, 0, 2e3]],
        34: [['V', 1, 0, 24], ['R', 1, 2, 3e3], ['V', 2, 3, 10], ['V', 3, 4, 6], ['R', 4, 5, 6e3], ['R', 5, 0, 8e3]]
    };
    const solve = k => dcSolve(F[k]);
    const req = list => 1 / dcSolve([['V', 1, 0, 1], ...list.map((r, i) => ['R', i + 1, i + 2 < list.length + 1 ? i + 2 : 0, r])]).i(0); // resistance seen by a 1 V test source
    const H = {
        ohm: T`Ohm's law: $I = V/R$.`, series: 'In a series loop the same current flows through every element, and the resistances add.',
        kvl: 'Kirchhoff’s voltage law: going round any closed loop, the voltage rises equal the drops.', power: T`Power in a resistor: $P = I^2R = V^2/R = VI$.`,
        battery: 'On a battery symbol the longer plate is the positive terminal.', aid: 'Series sources add when they point the same way and subtract when they oppose.',
        node: T`A node voltage is measured from the node to ground; $V_{ab} = V_a - V_b$.`, vdr: T`Voltage divider rule: $V_x = E\dfrac{R_x}{R_T}$.`,
        csrc: 'A current source sets the current in its series loop, whatever resistors are in it.', pol: 'Current enters a resistor at its positive end: the end it flows in from is +.'
    };
    const IDEA = {
        loop: 'A series circuit has one current: find it from the total resistance, and every voltage and power follows from Ohm’s law.',
        kvl: 'Around a loop the source voltages that aid the current minus those that oppose it drive the one current through the total resistance.',
        csrc: 'A current source fixes the current; each resistor’s voltage is then just that current times its resistance.',
        design: 'Design runs analysis backwards: the requirements fix the current and voltages, and Ohm’s law gives the parts.'
    };
    const pole = (label, accept) => btext(label, accept);
    const R = v => v >= 1e3 ? `${v / 1e3}\\,\\text{k}\\Omega` : `${v}\\,\\Omega`; // TeX for a resistance
    chapter('fiore-dc', {no: 3, title: 'Series Resistive Circuits', url: FDC + '03:_Series_Resistive_Circuits/3.10:_Exercises', topic: 'circuits', level: 1, from: '2026-12-03', minutes: '5–15 min', prereq: 'Ohm’s law; Kirchhoff’s voltage law; resistors in series.', idea: IDEA.loop}, [
        {n: 1, title: 'Current from one battery', figs: ['3.10.1'], text: 'For the circuit of Figure 3.10.1, determine the circulating current.', parts: [bnum('$I$', 120, 'mA')], printed: [120],
            hints: [H.ohm], steps: [T`$I = \dfrac{12\,\text{V}}{100\,\Omega} = 0.12\,\text{A} = 120\,\text{mA}$.`], verify: () => [solve(1).i(0) * 1e3]},
        {n: 2, title: 'Current through 22 kΩ', figs: ['3.10.2'], text: 'For the circuit of Figure 3.10.2, determine the circulating current.', parts: [bnum('$I$', 9 / 22, 'mA')],
            hints: [H.ohm], steps: [T`$I = \dfrac{9\,\text{V}}{22\,\text{k}\Omega} = 0.409\,\text{mA}$ (409 µA).`], verify: () => [solve(2).i(0) * 1e3]},
        {n: 3, title: 'Power in the 100 Ω resistor', figs: ['3.10.1'], text: 'For the circuit of Figure 3.10.1, determine the power dissipated in the resistor.', parts: [bnum('$P$', 1.44, 'W')], printed: [1.44],
            hints: [H.power], steps: [T`$P = \dfrac{V^2}{R} = \dfrac{12^2}{100} = 1.44\,\text{W}$.`], verify: () => [solve(1).i(0) ** 2 * 100]},
        {n: 4, title: 'Power in the 22 kΩ resistor', figs: ['3.10.2'], text: 'For the circuit of Figure 3.10.2, determine the power dissipated in the resistor.', parts: [bnum('$P$', 81 / 22, 'mW')],
            hints: [H.power], steps: [T`$P = \dfrac{9^2}{22\,000} = 3.68\,\text{mW}$.`], verify: () => [solve(2).i(0) ** 2 * 22e3 * 1e3]},
        {n: 5, title: 'Two cells stacked', figs: ['3.10.3'], text: T`Determine the voltage $V_{ab}$ at the open terminals of Figure 3.10.3.`, parts: [bnum('$V_{ab}$', 15, 'V')], printed: [15],
            hints: [H.battery, H.aid], steps: [T`Both cells have their positive ends toward $a$: they aid, so $V_{ab} = 6 + 9 = 15\,\text{V}$.`], verify: () => [solve(3).v(2)]},
        {n: 6, title: 'Two cells opposing', figs: ['3.10.4'], text: T`Determine the voltage $V_{ab}$ at the open terminals of Figure 3.10.4.`, parts: [bnum('$V_{ab}$', -3, 'V')],
            hints: [H.battery, H.aid], steps: [T`From $b$: up $9\,\text{V}$ through the 9 V cell, then down $12\,\text{V}$ through the 12 V cell (entering its positive end).`, T`$V_{ab} = 9 - 12 = -3\,\text{V}$.`], verify: () => [solve(4).v(2)]},
        {n: 7, title: 'Two cells in a bend', figs: ['3.10.5'], text: T`Determine the voltage $V_{ab}$ at the open terminals of Figure 3.10.5.`, parts: [bnum('$V_{ab}$', 33, 'V')], printed: [33],
            hints: [H.battery, H.aid], steps: [T`From $b$: up $24\,\text{V}$, then up another $9\,\text{V}$: $V_{ab} = 33\,\text{V}$.`], verify: () => [solve(5).v(2)]},
        {n: 8, title: 'Two resistors in series', figs: ['3.10.6'], text: 'Determine the equivalent resistance of the circuit shown in Figure 3.10.6.', parts: [bnum('$R_{eq}$', 5.5, 'kΩ')],
            hints: [H.series], steps: [T`$3.3 + 2.2 = 5.5\,\text{k}\Omega$.`], verify: () => [req([3.3e3, 2.2e3]) / 1e3]},
        {n: 9, title: 'Three resistors in series', figs: ['3.10.7'], text: 'Determine the equivalent resistance of the circuit shown in Figure 3.10.7.', parts: [bnum('$R_{eq}$', 20.6, 'kΩ')],
            hints: [H.series], steps: [T`$4.3 + 7.2 + 9.1 = 20.6\,\text{k}\Omega$. (The book prints 2.6 kΩ, dropping the leading 2.)`], verify: () => [req([4.3e3, 7.2e3, 9.1e3]) / 1e3]},
        {n: 10, title: 'Four mixed resistors in series', figs: ['3.10.8'], text: 'Determine the equivalent resistance of the circuit shown in Figure 3.10.8.', parts: [bnum('$R_{eq}$', 35.89, 'kΩ')],
            hints: [H.series, 'Put every value in the same unit before adding.'], steps: [T`$33\,\text{k} + 0.27\,\text{k} + 1.8\,\text{k} + 0.82\,\text{k} = 35.89\,\text{k}\Omega$.`], verify: () => [req([33e3, 270, 1.8e3, 820]) / 1e3]},
        {n: 11, title: 'A two-resistor loop', figs: ['3.10.9'], text: 'For the circuit of Figure 3.10.9, determine the circulating current.', parts: [bnum('$I$', 40, 'mA')], printed: [40],
            hints: [H.series, H.ohm], steps: [T`$R_T = 300\,\Omega$, so $I = 12/300 = 40\,\text{mA}$.`], verify: () => [solve(9).i(0) * 1e3]},
        {n: 12, title: 'Voltages in the two-resistor loop', figs: ['3.10.9'], text: T`For the circuit of Figure 3.10.9, determine the voltage across each resistor and find $V_{ab}$.`, parts: [bnum('$V_{200}$', 8, 'V'), bnum('$V_{100}$', 4, 'V'), bnum('$V_{ab}$', 8, 'V')],
            hints: [H.ohm, H.node], steps: [T`$I = 40\,\text{mA}$: $V_{200} = 8\,\text{V}$, $V_{100} = 4\,\text{V}$.`, T`$V_{ab} = V_a - V_b = 12 - 4 = 8\,\text{V}$, the drop across the 200 Ω resistor.`], verify: () => { const s = solve(9); return [s.v(1) - s.v(2), s.v(2), s.v(1) - s.v(2)]; }},
        {n: 13, title: 'Power balance in the loop', figs: ['3.10.9'], text: 'Given the circuit of Figure 3.10.9, determine the power dissipated by each resistor and the power delivered by the source.', parts: [bnum('$P_{200}$', 320, 'mW'), bnum('$P_{100}$', 160, 'mW'), bnum('$P_{\\text{source}}$', 480, 'mW')], printed: [320, 160, 480],
            hints: [H.power, 'The source delivers what the resistors dissipate.'], steps: [T`$P_{200} = 0.04^2 \times 200 = 320\,\text{mW}$, $P_{100} = 160\,\text{mW}$.`, T`$P_{\text{source}} = 12 \times 0.04 = 480\,\text{mW} = 320 + 160$.`], verify: () => { const s = solve(9), i = s.i(0); return [i * i * 200e3, i * i * 100e3, 12 * i * 1e3]; }},
        {n: 14, title: 'An 18 V loop', figs: ['3.10.10'], text: 'For the circuit of Figure 3.10.10, determine the circulating current.', parts: [bnum('$I$', 3, 'mA')],
            hints: [H.series, H.ohm], steps: [T`$I = \dfrac{18\,\text{V}}{6\,\text{k}\Omega} = 3\,\text{mA}$.`], verify: () => [solve(10).i(0) * 1e3]},
        {n: 15, title: 'Voltages in the 18 V loop', figs: ['3.10.10'], text: T`Given the circuit of Figure 3.10.10, determine the voltage across each resistor and find $V_{ba}$.`, parts: [bnum('$V_{2k}$', 6, 'V'), bnum('$V_{4k}$', 12, 'V'), bnum('$V_{ba}$', -6, 'V')], printed: [6, 12, -6],
            hints: [H.ohm, H.node], steps: [T`$V_{2k} = 3\,\text{mA} \times 2\,\text{k}\Omega = 6\,\text{V}$, $V_{4k} = 12\,\text{V}$.`, T`$V_{ba} = V_b - V_a = 12 - 18 = -6\,\text{V}$.`], verify: () => { const s = solve(10); return [s.v(1) - s.v(2), s.v(2), s.v(2) - s.v(1)]; }},
        {n: 16, title: 'Power in the 18 V loop', figs: ['3.10.10'], text: 'For the circuit of Figure 3.10.10, determine the power dissipated by each resistor and the power delivered by the source.', parts: [bnum('$P_{2k}$', 18, 'mW'), bnum('$P_{4k}$', 36, 'mW'), bnum('$P_{\\text{source}}$', 54, 'mW')],
            hints: [H.power], steps: [T`$P_{2k} = 6 \times 3\,\text{mA} = 18\,\text{mW}$, $P_{4k} = 36\,\text{mW}$.`, T`$P_{\text{source}} = 18 \times 3\,\text{mA} = 54\,\text{mW}$.`], verify: () => { const i = solve(10).i(0); return [i * i * 2e6, i * i * 4e6, 18 * i * 1e3]; }},
        {n: 17, title: 'A loop with the source on the right', figs: ['3.10.11'], text: 'For the circuit of Figure 3.10.11, determine the circulating current.', parts: [bnum('$I$', 0.25, 'mA')],
            hints: [H.series, H.ohm], steps: [T`$I = \dfrac{10\,\text{V}}{40\,\text{k}\Omega} = 0.25\,\text{mA}$. (The book prints 0.25 A; it is 0.25 mA.)`], verify: () => [solve(11).i(0) * 1e3]},
        {n: 18, title: 'Voltages with the source on the right', figs: ['3.10.11'], text: T`For the circuit of Figure 3.10.11, determine the voltage across each resistor and find $V_a$.`, parts: [bnum('$V_{30k}$', 7.5, 'V'), bnum('$V_{10k}$', 2.5, 'V'), bnum('$V_a$', 7.5, 'V')],
            hints: [H.ohm, H.node], steps: [T`$V_{30k} = 0.25\,\text{mA} \times 30\,\text{k}\Omega = 7.5\,\text{V}$; $V_{10k} = 2.5\,\text{V}$.`, T`Current runs from $b$ through the 10 kΩ to $a$ and down the 30 kΩ: $V_a = 7.5\,\text{V}$.`], verify: () => { const s = solve(11); return [s.v(1), s.v(2) - s.v(1), s.v(1)]; }},
        {n: 19, title: 'Current and polarities', figs: ['3.10.12'], text: 'For the circuit of Figure 3.10.12, determine the circulating current and the polarity of each resistor’s voltage.', parts: [bnum('$I$', 15, 'mA'), pole('Positive end of the 200 Ω resistor (a or b)', 'a'), pole('Positive end of the 100 Ω resistor (b or c)', 'b'), pole('Positive end of the 500 Ω resistor (c or ground)', 'c')], printed: [15],
            hints: [H.series, H.pol], steps: [T`$R_T = 800\,\Omega$, $I = 12/800 = 15\,\text{mA}$, flowing $a \to b \to c \to$ ground.`, 'Each resistor is positive at the end the current enters: a, b and c.'], verify: () => [solve(12).i(0) * 1e3, null, null, null]},
        {n: 20, title: 'Node voltages in a three-resistor loop', figs: ['3.10.12'], text: T`Given the circuit of Figure 3.10.12, determine the voltage across each resistor and find $V_b$, $V_{bc}$ and $V_{ca}$.`, parts: [bnum('$V_{200}$', 3, 'V'), bnum('$V_{100}$', 1.5, 'V'), bnum('$V_{500}$', 7.5, 'V'), bnum('$V_b$', 9, 'V'), bnum('$V_{bc}$', 1.5, 'V'), bnum('$V_{ca}$', -4.5, 'V')],
            hints: [H.ohm, H.node], steps: [T`$I = 15\,\text{mA}$: $V_{200} = 3$, $V_{100} = 1.5$, $V_{500} = 7.5\,\text{V}$.`, T`$V_b = 12 - 3 = 9\,\text{V}$, $V_c = 7.5\,\text{V}$, so $V_{bc} = 1.5\,\text{V}$ and $V_{ca} = 7.5 - 12 = -4.5\,\text{V}$.`], verify: () => { const s = solve(12); return [s.v(1) - s.v(2), s.v(2) - s.v(3), s.v(3), s.v(2), s.v(2) - s.v(3), s.v(3) - s.v(1)]; }},
        {n: 21, title: 'Source power', figs: ['3.10.12'], text: 'For the circuit of Figure 3.10.12, determine the power delivered by the source.', parts: [bnum('$P$', 180, 'mW')], printed: [180],
            hints: [T`$P = EI$.`], steps: [T`$P = 12\,\text{V} \times 15\,\text{mA} = 180\,\text{mW}$.`], verify: () => [12 * solve(12).i(0) * 1e3]},
        {n: 22, title: 'Current and polarities, 6 V', figs: ['3.10.13'], text: 'For the circuit of Figure 3.10.13, determine the circulating current and the polarity of each resistor’s voltage.', parts: [bnum('$I$', 50, 'mA'), pole('Positive end of the 50 Ω resistor (a or b)', 'a'), pole('Positive end of the 10 Ω resistor (b or c)', 'b'), pole('Positive end of the 60 Ω resistor (c or ground)', 'c')],
            hints: [H.series, H.pol], steps: [T`$R_T = 120\,\Omega$, $I = 6/120 = 50\,\text{mA}$, flowing $a \to b \to c \to$ ground.`, 'Positive ends: a, b and c.'], verify: () => [solve(13).i(0) * 1e3, null, null, null]},
        {n: 23, title: 'Node voltages, 6 V', figs: ['3.10.13'], text: T`Given the circuit of Figure 3.10.13, determine the voltage across each resistor and find $V_c$, $V_{ac}$ and $V_a$.`, parts: [bnum('$V_{50}$', 2.5, 'V'), bnum('$V_{10}$', 0.5, 'V'), bnum('$V_{60}$', 3, 'V'), bnum('$V_c$', 3, 'V'), bnum('$V_{ac}$', 3, 'V'), bnum('$V_a$', 6, 'V')], printed: [2.5, 0.5, 3, 3, 3, 6],
            hints: [H.ohm, H.node], steps: [T`$I = 50\,\text{mA}$: $V_{50} = 2.5$, $V_{10} = 0.5$, $V_{60} = 3\,\text{V}$.`, T`$V_a = 6\,\text{V}$, $V_c = 3\,\text{V}$, $V_{ac} = 3\,\text{V}$.`], verify: () => { const s = solve(13); return [s.v(1) - s.v(2), s.v(2) - s.v(3), s.v(3), s.v(3), s.v(1) - s.v(3), s.v(1)]; }},
        {n: 24, title: 'Power in the 10 Ω resistor', figs: ['3.10.13'], text: 'For the circuit of Figure 3.10.13, determine the power dissipated by the 10 Ω resistor.', parts: [bnum('$P_{10}$', 25, 'mW')],
            hints: [H.power], steps: [T`$P = 0.05^2 \times 10 = 25\,\text{mW}$.`], verify: () => [solve(13).i(0) ** 2 * 10 * 1e3]},
        {n: 25, title: 'A battery between two nodes', figs: ['3.10.14'], text: 'For the circuit of Figure 3.10.14, determine the circulating current and the polarity of each resistor’s voltage.', parts: [bnum('$I$', 200, 'mA'), pole('Positive end of the 5 Ω resistor (a or b)', 'b'), pole('Positive end of the 10 Ω resistor (a or ground)', 'a'), pole('Positive end of the 25 Ω resistor (c or ground)', ['ground', 'grounded end', 'gnd'])], printed: [200],
            hints: [H.battery, H.pol], steps: [T`$I = \dfrac{8}{5 + 10 + 25} = 200\,\text{mA}$, leaving the battery's positive end at $b$.`, 'It flows b → a (5 Ω, + at b), a → ground (10 Ω, + at a), ground → c (25 Ω, + at the grounded end).'], verify: () => [solve(14).i(0) * 1e3, null, null, null]},
        {n: 26, title: 'Negative node voltages', figs: ['3.10.14'], text: T`For the circuit of Figure 3.10.14, determine the voltage across each resistor and find $V_b$, $V_c$ and $V_{ca}$.`, parts: [bnum('$V_{5}$', 1, 'V'), bnum('$V_{10}$', 2, 'V'), bnum('$V_{25}$', 5, 'V'), bnum('$V_b$', 3, 'V'), bnum('$V_c$', -5, 'V'), bnum('$V_{ca}$', -7, 'V')],
            hints: [H.ohm, H.node], steps: [T`$I = 0.2\,\text{A}$: $V_5 = 1$, $V_{10} = 2$, $V_{25} = 5\,\text{V}$.`, T`$V_a = 2\,\text{V}$, $V_b = 3\,\text{V}$, $V_c = -5\,\text{V}$ (current flows from ground into $c$), $V_{ca} = -5 - 2 = -7\,\text{V}$.`], verify: () => { const s = solve(14); return [s.v(2) - s.v(1), s.v(1), -s.v(3), s.v(2), s.v(3), s.v(3) - s.v(1)]; }},
        {n: 27, title: 'Opposing sources', figs: ['3.10.15'], text: T`Referring to the circuit of Figure 3.10.15, determine the voltage across each resistor and find $V_b$, $V_c$ and $V_{ac}$.`, parts: [bnum('$V_{400}$', 2, 'V'), bnum('$V_{200}$', 1, 'V'), bnum('$V_b$', 10, 'V'), bnum('$V_c$', 1, 'V'), bnum('$V_{ac}$', 11, 'V')], printed: [2, 1, 10, 1, 11],
            hints: [H.aid, H.kvl], steps: [T`The sources oppose: $I = \dfrac{12 - 9}{600} = 5\,\text{mA}$, clockwise.`, T`$V_{400} = 2\,\text{V}$, $V_{200} = 1\,\text{V}$; $V_b = 12 - 2 = 10$, $V_c = 1$, $V_{ac} = 11\,\text{V}$.`], idea: IDEA.kvl, verify: () => { const s = solve(15); return [s.v(1) - s.v(2), s.v(3), s.v(2), s.v(3), s.v(1) - s.v(3)]; }},
        {n: 28, title: 'Current with opposing sources', figs: ['3.10.15'], text: 'Referring to the circuit of Figure 3.10.15, determine the circulating current and the polarity of each resistor’s voltage.', parts: [bnum('$I$', 5, 'mA'), pole('Positive end of the 400 Ω resistor (a or b)', 'a'), pole('Positive end of the 200 Ω resistor (c or ground)', 'c')],
            hints: [H.aid, H.pol], steps: [T`$I = \dfrac{12 - 9}{400 + 200} = 5\,\text{mA}$; the 12 V source wins, so current flows $a \to b \to c \to$ ground.`, 'Positive ends: a and c.'], idea: IDEA.kvl, verify: () => [solve(15).i(0) * 1e3, null, null]},
        {n: 29, title: 'The bigger source wins', figs: ['3.10.16'], text: T`Given the circuit of Figure 3.10.16, determine the voltage across each resistor and find $V_b$, $V_c$ and $V_{ac}$.`, parts: [bnum('$V_{2k}$', 3.6, 'V'), bnum('$V_{8k}$', 14.4, 'V'), bnum('$V_b$', 9.6, 'V'), bnum('$V_c$', -14.4, 'V'), bnum('$V_{ac}$', 20.4, 'V')], printed: [3.6, 14.4, 9.6, -14.4, 20.4],
            hints: [H.aid, H.kvl], steps: [T`The 24 V source opposes the 6 V one and wins: $I = \dfrac{24 - 6}{10\,\text{k}} = 1.8\,\text{mA}$, counter-clockwise.`, T`$V_{2k} = 3.6$, $V_{8k} = 14.4\,\text{V}$; $V_b = 6 + 3.6 = 9.6$, $V_c = 9.6 - 24 = -14.4$, $V_{ac} = 20.4\,\text{V}$.`], idea: IDEA.kvl, verify: () => { const s = solve(16); return [s.v(2) - s.v(1), -s.v(3), s.v(2), s.v(3), s.v(1) - s.v(3)]; }},
        {n: 30, title: 'Which way the current goes', figs: ['3.10.16'], text: 'Referring to the circuit of Figure 3.10.16, determine the circulating current and the polarity of each resistor’s voltage.', parts: [bnum('$I$', 1.8, 'mA'), pole('Positive end of the 2 kΩ resistor (a or b)', 'b'), pole('Positive end of the 8 kΩ resistor (c or ground)', ['ground', 'grounded end', 'gnd'])],
            hints: [H.aid, H.pol], steps: [T`$I = 1.8\,\text{mA}$, driven by the 24 V source: $b \to a$, down through the 6 V source, then ground $\to c$.`, 'Positive ends: b for the 2 kΩ, the grounded end for the 8 kΩ.'], idea: IDEA.kvl, verify: () => [-solve(16).i(0) * 1e3, null, null]},
        {n: 31, title: 'Aiding sources', figs: ['3.10.17'], text: 'Given the circuit of Figure 3.10.17, determine the circulating current and the polarity of each resistor’s voltage.', parts: [bnum('$I$', 35, 'mA'), pole('Positive end of the 400 Ω resistor (a or b)', 'a'), pole('Positive end of the 200 Ω resistor (c or ground)', 'c')], printed: [35],
            hints: [H.battery, H.aid], steps: [T`Both sources push clockwise: $I = \dfrac{12 + 9}{600} = 35\,\text{mA}$.`, 'Positive ends: a and c.'], idea: IDEA.kvl, verify: () => [solve(17).i(0) * 1e3, null, null]},
        {n: 32, title: 'Node voltages with aiding sources', figs: ['3.10.17'], text: T`Referring to the circuit of Figure 3.10.17, determine the voltage across each resistor and find $V_b$, $V_c$ and $V_{ac}$.`, parts: [bnum('$V_{400}$', 14, 'V'), bnum('$V_{200}$', 7, 'V'), bnum('$V_b$', -2, 'V'), bnum('$V_c$', 7, 'V'), bnum('$V_{ac}$', 5, 'V')],
            hints: [H.ohm, H.node], steps: [T`$I = 35\,\text{mA}$: $V_{400} = 14\,\text{V}$, $V_{200} = 7\,\text{V}$.`, T`$V_b = 12 - 14 = -2\,\text{V}$, $V_c = 7\,\text{V}$ (9 V above $b$), $V_{ac} = 12 - 7 = 5\,\text{V}$.`], idea: IDEA.kvl, verify: () => { const s = solve(17); return [s.v(1) - s.v(2), s.v(3), s.v(2), s.v(3), s.v(1) - s.v(3)]; }},
        {n: 33, title: 'Opposing sources, larger resistors', figs: ['3.10.18'], text: 'Given the circuit of Figure 3.10.18, determine the circulating current and the polarity of each resistor’s voltage.', parts: [bnum('$I$', 1.8, 'mA'), pole('Positive end of the 8 kΩ resistor (a or b)', 'b'), pole('Positive end of the 2 kΩ resistor (c or ground)', ['ground', 'grounded end', 'gnd'])],
            hints: [H.aid, H.pol], steps: [T`$I = \dfrac{24 - 6}{8\,\text{k} + 2\,\text{k}} = 1.8\,\text{mA}$, driven by the 24 V source. (The book prints 1.89 mA, which does not match the figure's values.)`, 'Positive ends: b for the 8 kΩ, the grounded end for the 2 kΩ.'], idea: IDEA.kvl, verify: () => [-solve(18).i(0) * 1e3, null, null]},
        {n: 34, title: 'Node voltages, larger resistors', figs: ['3.10.18'], text: T`Referring to the circuit of Figure 3.10.18, determine the voltage across each resistor and find $V_b$, $V_c$ and $V_{ac}$.`, parts: [bnum('$V_{8k}$', 14.4, 'V'), bnum('$V_{2k}$', 3.6, 'V'), bnum('$V_b$', 20.4, 'V'), bnum('$V_c$', -3.6, 'V'), bnum('$V_{ac}$', 9.6, 'V')],
            hints: [H.ohm, H.node], steps: [T`$I = 1.8\,\text{mA}$: $V_{8k} = 14.4\,\text{V}$, $V_{2k} = 3.6\,\text{V}$.`, T`$V_b = 6 + 14.4 = 20.4$, $V_c = 20.4 - 24 = -3.6$, $V_{ac} = 6 + 3.6 = 9.6\,\text{V}$.`], idea: IDEA.kvl, verify: () => { const s = solve(18); return [s.v(2) - s.v(1), -s.v(3), s.v(2), s.v(3), s.v(1) - s.v(3)]; }},
        {n: 35, title: 'Voltage divider, three resistors', figs: ['3.10.19'], text: T`Using the voltage divider rule, determine the voltages $V_b$, $V_c$ and $V_{ac}$ for the circuit shown in Figure 3.10.19.`, parts: [bnum('$V_b$', 14.4, 'V'), bnum('$V_c$', 9, 'V'), bnum('$V_{ac}$', 6, 'V')], printed: [14.4, 9, 6],
            hints: [H.vdr], steps: [T`$R_T = 5\,\text{k}\Omega$.`, T`$V_b = 15\dfrac{4.8}{5} = 14.4$, $V_c = 15\dfrac{3}{5} = 9$, $V_{ac} = 15\dfrac{2}{5} = 6\,\text{V}$.`], idea: 'A voltage divider shares the source in proportion to resistance: no current needed.', verify: () => { const s = solve(19); return [s.v(2), s.v(3), s.v(1) - s.v(3)]; }},
        {n: 36, title: 'Voltage divider, four resistors', figs: ['3.10.20'], text: T`Using the voltage divider rule, determine the voltages $V_b$, $V_c$ and $V_{bd}$ for the circuit shown in Figure 3.10.20.`, parts: [bnum('$V_b$', 1.4, 'V'), bnum('$V_c$', 1, 'V'), bnum('$V_{bd}$', 0.6, 'V')],
            hints: [H.vdr], steps: [T`$R_T = 10\,\text{k}\Omega$.`, T`$V_b = 2\dfrac{7}{10} = 1.4$, $V_c = 2\dfrac{5}{10} = 1$, $V_{bd} = 2\dfrac{3}{10} = 0.6\,\text{V}$.`], idea: 'A voltage divider shares the source in proportion to resistance: no current needed.', verify: () => { const s = solve(20); return [s.v(2), s.v(3), s.v(2) - s.v(4)]; }},
        {n: 37, title: 'A shorted resistor', figs: ['3.10.20'], text: T`For the circuit of Figure 3.10.20, determine $V_b$ if the 4 kΩ resistor is accidentally shorted.`, parts: [bnum('$V_b$', 1, 'V')], printed: [1],
            hints: ['A short is a resistance of zero: remove the 4 kΩ from the divider.', H.vdr], steps: [T`$R_T = 6\,\text{k}\Omega$; $V_b = 2\dfrac{3}{6} = 1\,\text{V}$, down from $1.4\,\text{V}$: the 2 V is now shared by three resistors.`],
            idea: 'Shorting one resistor of a divider pushes its share of the voltage onto the others.', verify: () => [dcSolve([['V', 1, 0, 2], ['R', 1, 2, 3e3], ['R', 2, 3, 2e3], ['R', 3, 0, 1e3]]).v(2)]},
        {n: 38, title: 'An open resistor', figs: ['3.10.20'], text: T`For the circuit of Figure 3.10.20, determine $V_b$ if the 4 kΩ resistor is accidentally opened.`, parts: [bnum('$V_b$', 2, 'V')],
            hints: ['An open breaks the loop: no current flows.', 'With no current, no resistor drops any voltage.'], steps: [T`No current flows, so the 3 kΩ resistor drops nothing: $V_b = V_a = 2\,\text{V}$. The whole 2 V appears across the open.`],
            idea: 'An open in a series loop takes the entire source voltage; everywhere else the drops vanish.', verify: () => [dcSolve([['V', 1, 0, 2], ['R', 1, 2, 3e3], ['R', 2, 3, 2e3], ['R', 3, 4, 1e3], ['R', 4, 0, 1e15]]).v(2)]},
        {n: 39, title: 'Current source and one resistor', figs: ['3.10.21'], text: 'Given the circuit shown in Figure 3.10.21, find the voltage drop across the resistor.', parts: [bnum('$V$', 20, 'V')], printed: [20],
            hints: [H.csrc, H.ohm], steps: [T`$V = 0.2\,\text{A} \times 100\,\Omega = 20\,\text{V}$.`], idea: IDEA.csrc, verify: () => [solve(21).v(1)]},
        {n: 40, title: 'One milliamp through 22 kΩ', figs: ['3.10.22'], text: 'Given the circuit shown in Figure 3.10.22, find the voltage drop across the resistor.', parts: [bnum('$V$', 22, 'V')],
            hints: [H.csrc, H.ohm], steps: [T`$V = 1\,\text{mA} \times 22\,\text{k}\Omega = 22\,\text{V}$.`], idea: IDEA.csrc, verify: () => [solve(22).v(1)]},
        {n: 41, title: 'Two amps through two resistors', figs: ['3.10.23'], text: 'Find the voltage drops across the resistors in the circuit of Figure 3.10.23.', parts: [bnum('$V_{20}$', 40, 'V'), bnum('$V_{50}$', 100, 'V')], printed: [40, 100],
            hints: [H.csrc, H.ohm], steps: [T`$V_{20} = 2 \times 20 = 40\,\text{V}$, $V_{50} = 2 \times 50 = 100\,\text{V}$.`], idea: IDEA.csrc, verify: () => { const s = solve(23); return [s.v(1) - s.v(2), s.v(2)]; }},
        {n: 42, title: 'Half a milliamp', figs: ['3.10.24'], text: 'Find the voltage drops across the resistors in the circuit of Figure 3.10.24.', parts: [bnum('$V_{1k}$', 0.5, 'V'), bnum('$V_{3k}$', 1.5, 'V')],
            hints: [H.csrc, H.ohm], steps: [T`$V_{1k} = 0.5\,\text{mA} \times 1\,\text{k}\Omega = 0.5\,\text{V}$, $V_{3k} = 1.5\,\text{V}$.`], idea: IDEA.csrc, verify: () => { const s = solve(24); return [s.v(1) - s.v(2), s.v(2)]; }},
        {n: 43, title: 'Three amps, three resistors', figs: ['3.10.25'], text: 'Find the voltage drops across the resistors in the circuit of Figure 3.10.25.', parts: [bnum('$V_{4}$', 12, 'V'), bnum('$V_{10}$', 30, 'V'), bnum('$V_{5}$', 15, 'V')], printed: [12, 30, 15],
            hints: [H.csrc, H.ohm], steps: [T`$V_4 = 12$, $V_{10} = 30$, $V_5 = 15\,\text{V}$ (each is $3\,\text{A}$ times the resistance).`], idea: IDEA.csrc, verify: () => { const s = solve(25); return [s.v(1) - s.v(2), s.v(2) - s.v(3), s.v(3)]; }},
        {n: 44, title: 'Eight milliamps, three resistors', figs: ['3.10.26'], text: 'Find the voltage drops across the resistors in the circuit of Figure 3.10.26.', parts: [bnum('$V_{1k}$', 8, 'V'), bnum('$V_{1.5k}$', 12, 'V'), bnum('$V_{2k}$', 16, 'V')],
            hints: [H.csrc, H.ohm], steps: [T`$V_{1k} = 8$, $V_{1.5k} = 12$, $V_{2k} = 16\,\text{V}$ (each is $8\,\text{mA}$ times the resistance).`], idea: IDEA.csrc, verify: () => { const s = solve(26); return [s.v(1) - s.v(2), s.v(2) - s.v(3), s.v(3)]; }},
        {n: 45, title: 'A potentiometer’s grounded end', figs: ['3.10.27'], text: T`The circuit of Figure 3.10.27 uses a linear taper potentiometer. Determine $V_b$ when the wiper arm is at position $a$, at position $b$, and at the halfway point.`, parts: [bnum('Wiper at a', 0, 'V'), bnum('Wiper at b', 0, 'V'), bnum('Wiper halfway', 0, 'V')], printed: [0, 0, 0],
            hints: ['Where is terminal b connected?'], steps: [T`Terminal $b$ is wired straight to ground, so $V_b = 0\,\text{V}$ wherever the wiper is. (The wiper's own voltage would change; $V_b$ does not.)`],
            idea: 'Read what is actually connected: a terminal tied to ground stays at 0 V regardless of the knob.', verify: () => [0, 0, 0]},
        {n: 46, title: 'Current through the potentiometer', figs: ['3.10.27'], text: 'What is the maximum current flowing through the potentiometer of Figure 3.10.27? At what position(s) does this occur?', parts: [bnum('$I_{\\max}$', 2, 'mA'), btext('Where? (type "all" if it is the same everywhere)', ['all', 'any', 'all positions', 'any position', 'everywhere', 'every position'], 'At every position')],
            hints: ['The wiper connects to nothing, so the whole track is always in the circuit.'], steps: [T`The source always sees the full $10\,\text{k}\Omega$ track: $I = 20/10\,\text{k} = 2\,\text{mA}$ at every wiper position.`],
            idea: 'An unloaded wiper only taps a voltage; it does not change the current through the track.', verify: () => [dcSolve([['V', 1, 0, 20], ['R', 1, 0, 10e3]]).i(0) * 1e3, null]},
        {n: 47, title: 'Redesign for 0.1 A', figs: ['3.10.1'], text: 'Redesign the circuit of Figure 3.10.1 using a new resistor such that the current from the 12 volt battery is 0.1 A.', parts: [bnum('New resistor', 120, 'Ω')], printed: [120],
            hints: [T`Rearrange Ohm's law: $R = E/I$.`], steps: [T`$R = \dfrac{12\,\text{V}}{0.1\,\text{A}} = 120\,\Omega$.`], idea: IDEA.design, verify: () => [120 * dcSolve([['V', 1, 0, 12], ['R', 1, 0, 120]]).i(0) / 0.1]},
        {n: 48, title: 'Redesign for 2 mA', figs: ['3.10.2'], text: 'Redesign the circuit of Figure 3.10.2 using a new resistor such that the current from the 9 volt battery is 2 mA.', parts: [bnum('New resistor', 4.5, 'kΩ')],
            hints: [T`$R = E/I$.`], steps: [T`$R = \dfrac{9\,\text{V}}{2\,\text{mA}} = 4.5\,\text{k}\Omega$.`], idea: IDEA.design, verify: () => [4.5 * dcSolve([['V', 1, 0, 9], ['R', 1, 0, 4.5e3]]).i(0) / 2e-3]},
        {n: 49, title: 'A source for 1 mA', figs: ['3.10.6'], text: 'For the circuit of Figure 3.10.6, find the value of a voltage source that would generate 1 mA of current if it was connected across the terminals.', parts: [bnum('$E$', 5.5, 'V')], printed: [5.5],
            hints: [H.series, T`$E = IR_T$.`], steps: [T`$E = 1\,\text{mA} \times 5.5\,\text{k}\Omega = 5.5\,\text{V}$.`], idea: IDEA.design, verify: () => [req([3.3e3, 2.2e3]) * 1e-3]},
        {n: 50, title: 'A source for 1 mA, four resistors', figs: ['3.10.8'], text: 'For the circuit of Figure 3.10.8, find the value of a voltage source that would generate 1 mA of current if it was connected across the terminals.', parts: [bnum('$E$', 35.89, 'V')],
            hints: [H.series, T`$E = IR_T$.`], steps: [T`$E = 1\,\text{mA} \times 35.89\,\text{k}\Omega = 35.89\,\text{V}$.`], idea: IDEA.design, verify: () => [req([33e3, 270, 1.8e3, 820]) * 1e-3]},
        {n: 51, title: 'Resistors in fixed ratios', figs: ['3.10.28'], text: T`Determine values for the resistors in Figure 3.10.28 such that $R_1$ is four times the size of $R_2$ and $R_2$ is three times the size of $R_3$, with the total resistance equal to $8\,\text{k}\Omega$.`, parts: [bnum('$R_1$', 6, 'kΩ'), bnum('$R_2$', 1.5, 'kΩ'), bnum('$R_3$', 0.5, 'kΩ')], printed: [6, 1.5, 0.5],
            hints: [T`Write everything in terms of $R_3$: $R_2 = 3R_3$, $R_1 = 12R_3$.`], steps: [T`$12R_3 + 3R_3 + R_3 = 16R_3 = 8\,\text{k}\Omega$, so $R_3 = 500\,\Omega$.`, T`$R_2 = 1.5\,\text{k}\Omega$, $R_1 = 6\,\text{k}\Omega$.`], idea: IDEA.design, verify: () => { const x = NUM.solve([[1, -4, 0], [0, 1, -3], [1, 1, 1]], [0, 0, 8]); return x; }},
        {n: 52, title: 'Divider for 6 V of 9 V', figs: ['3.10.29'], text: T`For the circuit shown in Figure 3.10.29, determine values for $R_1$ and $R_2$ such that $V_{ab}$ is $6\,\text{V}$ if $E$ is a $9\,\text{V}$ battery and the total current draw is $20\,\text{mA}$.`, parts: [bnum('$R_1$', 300, 'Ω'), bnum('$R_2$', 150, 'Ω')],
            hints: [T`$V_{ab}$ is the drop across $R_1$; the rest of the 9 V falls across $R_2$.`, T`Each resistor is its voltage over $20\,\text{mA}$.`], steps: [T`$R_1 = 6/0.02 = 300\,\Omega$.`, T`$R_2 = 3/0.02 = 150\,\Omega$.`], idea: IDEA.design, verify: () => { const s = dcSolve([['V', 1, 0, 9], ['R', 1, 2, 300], ['R', 2, 0, 150]]); return [(s.v(1) - s.v(2)) / s.i(0), s.v(2) / s.i(0)]; }},
        {n: 53, title: 'Three equal resistors for 10 W', figs: ['3.10.30'], text: T`Consider the circuit shown in Figure 3.10.30. If all resistors have the same value, determine that value if $E$, a $24\,\text{V}$ source, delivers a total power of $10\,\text{W}$.`, parts: [bnum('$R$', 19.2, 'Ω')], printed: [19.2],
            hints: [T`$P = E^2/R_T$ gives the total resistance.`], steps: [T`$R_T = \dfrac{24^2}{10} = 57.6\,\Omega$, so each is $57.6/3 = 19.2\,\Omega$.`], idea: IDEA.design, verify: () => { const s = dcSolve([['V', 1, 0, 24], ['R', 1, 2, 19.2], ['R', 2, 3, 19.2], ['R', 3, 0, 19.2]]); return [19.2 * 24 * s.i(0) / 10]; }},
        {n: 54, title: 'Designing with a current source', figs: ['3.10.31'], text: T`For the circuit shown in Figure 3.10.31, determine values for $R_1$ and $R_2$ such that $V_{ab}$ is $6\,\text{V}$ if $I$ is a $2\,\text{mA}$ source and the total voltage drop is $24\,\text{V}$.`, parts: [bnum('$R_1$', 3, 'kΩ'), bnum('$R_2$', 9, 'kΩ')],
            hints: [H.csrc, T`$V_{ab}$ is across $R_1$; the other $18\,\text{V}$ is across $R_2$.`], steps: [T`$R_1 = 6/2\,\text{mA} = 3\,\text{k}\Omega$.`, T`$R_2 = 18/2\,\text{mA} = 9\,\text{k}\Omega$.`], idea: IDEA.design, verify: () => { const s = dcSolve([['I', 0, 1, 2e-3], ['R', 1, 2, 3e3], ['R', 2, 0, 9e3]]); return [(s.v(1) - s.v(2)) / 2, s.v(2) / 2]; }},
        {n: 55, title: 'A fifth resistor for 0.1 mA', figs: ['3.10.20'], text: 'Consider the circuit of Figure 3.10.20. Is it possible to add a fifth resistor such that the circulating current is 0.1 mA? If so, what is that resistor value?', parts: [btext('Possible? (yes or no)', 'yes'), bnum('Fifth resistor', 10, 'kΩ')], printed: [null, 10],
            hints: [T`The total resistance needed is $E/I$.`, 'Adding a series resistor can only raise the total.'], steps: [T`Needed: $R_T = 2/0.1\,\text{mA} = 20\,\text{k}\Omega$; the four give $10\,\text{k}\Omega$.`, T`Yes: add $10\,\text{k}\Omega$ in series.`], idea: IDEA.design, verify: () => [null, 10 * dcSolve([['V', 1, 0, 2], ['R', 1, 2, 3e3], ['R', 2, 3, 2e3], ['R', 3, 4, 1e3], ['R', 4, 5, 4e3], ['R', 5, 0, 10e3]]).i(0) / 1e-4]},
        {n: 56, title: 'A fifth resistor for 2 mA?', figs: ['3.10.20'], text: 'Consider the circuit of Figure 3.10.20. Is it possible to add a fifth resistor in series such that the circulating current is 2 mA?', parts: [btext('Possible? (yes or no)', 'no')],
            hints: [T`The total resistance needed is $E/I$.`, 'A series resistor can only raise the total.'], steps: [T`2 mA would need $R_T = 2/2\,\text{mA} = 1\,\text{k}\Omega$, but the four resistors already make $10\,\text{k}\Omega$.`, T`No: adding resistance can only lower the current below $0.2\,\text{mA}$.`], idea: 'Series resistance only ever adds: it can lower a current, never raise it.', verify: () => [null]},
        {n: 57, title: 'Battery life with a lamp', figs: ['3.10.32'], text: T`Two AA cells, $E_1$ and $E_2$ ($1.5\,\text{V}$ each), rated at $900\,\text{mAh}$, drive a $2\,\text{W}$ lamp as shown in Figure 3.10.32. Determine the expected life of the batteries.`, parts: [bnum('Life', 1.35, 'h')],
            hints: ['Cells in series add their voltages but keep the same amp-hour rating.', T`$I = P/V$, then life $= $ rating $/ I$.`], steps: [T`$E = 3\,\text{V}$, so $I = 2/3 = 0.667\,\text{A}$.`, T`Life $= 0.9\,\text{Ah}/0.667\,\text{A} = 1.35\,\text{h}$.`], idea: 'Series cells raise the voltage, not the capacity: the same charge flows through each.', verify: () => [0.9 / (2 / 3)]},
        {n: 58, title: 'Four unknowns from four facts', level: 1, figs: ['3.10.33'], text: T`Given the circuit of Figure 3.10.33, determine the required values of $E$, $R_1$, $R_2$ and $R_3$ if there is $1\,\text{V}$ across $R_3$, the total current draw is $10\,\text{mA}$, the voltage across $R_1$ is twice the voltage across $R_2$, and the power dissipation in $R_2$ is $100\,\text{mW}$.`, parts: [bnum('$E$', 31, 'V'), bnum('$R_1$', 2, 'kΩ'), bnum('$R_2$', 1, 'kΩ'), bnum('$R_3$', 100, 'Ω')],
            hints: [T`$P_{R2} = V_{R2}I$ gives $V_{R2}$.`, 'Then V_R1 follows, and each R is its voltage over the current.'], steps: [T`$V_{R2} = 0.1/0.01 = 10\,\text{V}$, $V_{R1} = 20\,\text{V}$, $V_{R3} = 1\,\text{V}$, so $E = 31\,\text{V}$.`, T`$R_1 = 2\,\text{k}\Omega$, $R_2 = 1\,\text{k}\Omega$, $R_3 = 100\,\Omega$.`], idea: IDEA.design, verify: () => { const s = dcSolve([['V', 1, 0, 31], ['R', 1, 2, 2e3], ['R', 2, 3, 1e3], ['R', 3, 0, 100]]); return [31 * s.i(0) / 0.01, (s.v(1) - s.v(2)) / s.i(0) / 1e3, (s.v(2) - s.v(3)) / s.i(0) / 1e3, s.v(3) / s.i(0)]; }},
        {n: 59, title: 'Source voltage from powers', figs: ['3.10.33'], text: T`Given the circuit of Figure 3.10.33, determine the required source voltage if $R_1 = 1\,\text{k}\Omega$, $R_2 = 1\,\text{k}\Omega$, the power dissipation in $R_1$ is $4\,\text{mW}$ and the power dissipation in $R_3$ is $2\,\text{mW}$.`, parts: [bnum('$E$', 5, 'V')],
            hints: [T`$P_{R1} = I^2R_1$ gives the current.`, T`Then $V_{R3} = P_{R3}/I$.`], steps: [T`$I = \sqrt{4\,\text{mW}/1\,\text{k}\Omega} = 2\,\text{mA}$; $V_{R1} = V_{R2} = 2\,\text{V}$.`, T`$V_{R3} = 2\,\text{mW}/2\,\text{mA} = 1\,\text{V}$, so $E = 5\,\text{V}$.`], idea: IDEA.design, verify: () => [dcSolve([['I', 0, 1, 2e-3], ['R', 1, 2, 1e3], ['R', 2, 3, 1e3], ['R', 3, 0, 500]]).v(1)]},
        {n: 60, title: 'Three sources in one loop', figs: ['3.10.34'], text: T`Given the circuit of Figure 3.10.34, determine $V_c$, $V_{db}$ and $V_{ce}$.`, parts: [bnum('$V_c$', 24 - 24 / 17 - 10, 'V'), bnum('$V_{db}$', -16, 'V'), bnum('$V_{ce}$', 24 - 24 / 17 - 10 - 64 / 17, 'V')],
            hints: [H.aid, H.kvl], steps: [T`Net aiding voltage: $24 - 10 - 6 = 8\,\text{V}$ over $17\,\text{k}\Omega$: $I = 0.4706\,\text{mA}$, clockwise.`, T`$V_b = 24 - 1.412 = 22.59$, $V_c = 12.59$, $V_d = 6.588$, $V_e = 8\,\text{k}\Omega \times I = 3.765\,\text{V}$.`, T`$V_{db} = -16\,\text{V}$ (just the two batteries), $V_{ce} = 8.824\,\text{V}$.`], idea: IDEA.kvl, verify: () => { const s = solve(34); return [s.v(3), s.v(4) - s.v(2), s.v(3) - s.v(5)]; }},
        {n: 61, title: 'More voltages in the three-source loop', figs: ['3.10.34'], text: T`Given the circuit of Figure 3.10.34, determine $V_{ac}$, $V_{eb}$ and $V_d$.`, parts: [bnum('$V_{ac}$', 24 / 17 + 10, 'V'), bnum('$V_{eb}$', 64 / 17 - (24 - 24 / 17), 'V'), bnum('$V_d$', 24 - 24 / 17 - 16, 'V')],
            hints: [H.aid, H.kvl], steps: [T`$I = 8/17\,\text{mA}$ clockwise.`, T`$V_{ac} = 3\,\text{k}\Omega \times I + 10 = 11.41\,\text{V}$; $V_e = 3.765$, $V_b = 22.59$, so $V_{eb} = -18.82\,\text{V}$; $V_d = 6.588\,\text{V}$.`], idea: IDEA.kvl, verify: () => { const s = solve(34); return [s.v(1) - s.v(3), s.v(5) - s.v(2), s.v(4)]; }},
        {n: 62, title: 'Tolerance and a divider', figs: ['3.10.20'], text: T`Refer to the circuit of Figure 3.10.20. Assuming each resistor has a $10\%$ tolerance, determine the maximum and minimum values for $V_c$.`, parts: [bnum('$V_{c,\\max}$', 1.1, 'V'), bnum('$V_{c,\\min}$', 0.9, 'V')],
            hints: [T`$V_c = 2\dfrac{R_{1k} + R_{4k}}{R_T}$.`, 'It is largest when the resistors below c are high and those above are low.'], steps: [T`Max: $2\dfrac{1.1 + 4.4}{2.7 + 1.8 + 1.1 + 4.4} = 2\dfrac{5.5}{10} = 1.1\,\text{V}$.`, T`Min: $2\dfrac{0.9 + 3.6}{3.3 + 2.2 + 0.9 + 3.6} = 0.9\,\text{V}$.`], idea: 'Worst case comes from pushing every tolerance the way that hurts most, here in opposite directions above and below the tap.', verify: () => { const vc = (u, d) => dcSolve([['V', 1, 0, 2], ['R', 1, 2, 3e3 * u], ['R', 2, 3, 2e3 * u], ['R', 3, 4, 1e3 * d], ['R', 4, 0, 4e3 * d]]).v(3); return [vc(0.9, 1.1), vc(1.1, 0.9)]; }}
    ]);
}

/* ===================== Chapter 4 · Parallel resistive circuits ===================== */
Object.assign(BOOKS['fiore-dc'].figures, {
    '4.8.1': [288, 194, 'A 100 Ω and a 400 Ω resistor in parallel between two terminals.'],
    '4.8.2': [288, 200, 'A 2 kΩ and a 6 kΩ resistor in parallel between two terminals.'],
    '4.8.3': [384, 208, 'A 50 Ω, a 30 Ω and a 60 Ω resistor in parallel between two terminals.'],
    '4.8.4': [288, 246, 'A 12 mA and a 5 mA current source in parallel, both pointing up.'],
    '4.8.5': [288, 256, 'A 3 mA current source pointing up in parallel with a 7 mA current source pointing down.'],
    '4.8.6': [384, 198, 'A 10 V source in parallel with a 10 kΩ and a 20 kΩ resistor; the bottom is grounded.'],
    '4.8.7': [384, 222, 'A 24 V source in parallel with a 200 Ω and a 50 Ω resistor; the bottom is grounded.'],
    '4.8.8': [384, 222, 'A 12 kΩ and a 1 kΩ resistor in parallel with a 6 V source; the bottom is grounded.'],
    '4.8.9': [384, 242, 'An 18 V source in parallel with an 82 Ω and a 68 Ω resistor; the bottom is grounded.'],
    '4.8.10': [480, 196, 'A 10 kΩ resistor, a 10 V source, a 1 kΩ and a 100 kΩ resistor all in parallel; the bottom is grounded.'],
    '4.8.11': [538, 204, 'A 12 V source in parallel with two 36 kΩ and two 48 kΩ resistors; the bottom is grounded.'],
    '4.8.12': [538, 220, 'An 11 kΩ, a 9 kΩ, a 36 V source, another 9 kΩ and a 1 kΩ all in parallel; the bottom is grounded.'],
    '4.8.13': [230, 404, 'A 9 V battery in parallel with a 47 kΩ, a 5.1 kΩ and a 1.8 kΩ resistor; one side is grounded.'],
    '4.8.14': [384, 236, 'A 3 mA current source pointing up, in parallel with a 2 kΩ and a 6 kΩ resistor; the bottom is grounded.'],
    '4.8.15': [384, 246, 'A 2 A current source pointing up, in parallel with a 10 Ω and a 40 Ω resistor; the bottom is grounded.'],
    '4.8.16': [384, 234, 'A 120 kΩ resistor, a 0.5 mA current source pointing down, and a 240 kΩ resistor in parallel; the bottom is grounded.'],
    '4.8.17': [480, 234, 'A 0.1 A current source pointing up, in parallel with a 200 Ω and two 400 Ω resistors; the bottom is grounded.'],
    '4.8.18': [480, 218, 'A 2.5 mA current source pointing down, in parallel with a 20 kΩ, a 15 kΩ and a 60 kΩ resistor; the bottom is grounded.'],
    '4.8.19': [480, 218, 'A 3 kΩ, a 2 kΩ and a 12 kΩ resistor in parallel with a 0.4 mA current source pointing down; the bottom is grounded.'],
    '4.8.20': [632, 238, 'A 6 mA current source pointing down, in parallel with two 25 kΩ and two 75 kΩ resistors; the bottom is grounded.'],
    '4.8.21': [596, 240, 'A 5 kΩ, a 10 kΩ, a 40 mA current source pointing up, another 10 kΩ and a 1 kΩ all in parallel; the bottom is grounded.'],
    '4.8.22': [576, 238, 'A 2 mA current source pointing down, a 12 kΩ and a 24 kΩ resistor, and a 5 mA current source pointing up, all in parallel; the bottom is grounded.'],
    '4.8.23': [652, 226, 'A 2 kΩ and a 6 kΩ resistor, a 12 mA current source pointing up, a 4.5 kΩ resistor and an 8 mA current source pointing up, all in parallel; the bottom is grounded.'],
    '4.8.24': [250, 166, 'Resistors R1 and R2 in parallel between two terminals.'],
    '4.8.25': [328, 192, 'A source E in parallel with resistors R1 and R2; the bottom is grounded.'],
    '4.8.26': [480, 214, 'A source E in parallel with resistors R1, R2 and R3; the bottom is grounded.'],
    '4.8.27': [346, 214, 'A current source I pointing up, in parallel with resistors R1 and R2; the bottom is grounded.'],
    '4.8.28': [480, 234, 'A current source I pointing up, in parallel with resistors R1, R2 and R3; the bottom is grounded.']
});
{
    // every figure here is one pair of nodes: the top (1) and ground; sources listed first
    const P = {
        6: [['V', 1, 0, 10], 10e3, 20e3], 7: [['V', 1, 0, 24], 200, 50], 8: [['V', 1, 0, 6], 12e3, 1e3], 9: [['V', 1, 0, 18], 82, 68],
        10: [['V', 1, 0, 10], 10e3, 1e3, 100e3], 11: [['V', 1, 0, 12], 36e3, 36e3, 48e3, 48e3], 12: [['V', 1, 0, 36], 11e3, 9e3, 9e3, 1e3], 13: [['V', 1, 0, 9], 47e3, 5.1e3, 1.8e3],
        14: [['I', 0, 1, 3e-3], 2e3, 6e3], 15: [['I', 0, 1, 2], 10, 40], 16: [['I', 1, 0, 0.5e-3], 120e3, 240e3], 17: [['I', 0, 1, 0.1], 200, 400, 400],
        18: [['I', 1, 0, 2.5e-3], 20e3, 15e3, 60e3], 19: [['I', 1, 0, 0.4e-3], 3e3, 2e3, 12e3], 20: [['I', 1, 0, 6e-3], 25e3, 25e3, 75e3, 75e3],
        21: [['I', 0, 1, 40e-3], 5e3, 10e3, 10e3, 1e3], 22: [['I', 1, 0, 2e-3], ['I', 0, 1, 5e-3], 12e3, 24e3], 23: [['I', 0, 1, 12e-3], ['I', 0, 1, 8e-3], 2e3, 6e3, 4.5e3]
    };
    const net = list => list.map(x => Array.isArray(x) ? x : ['R', 1, 0, x]);
    const solve = k => dcSolve(net(P[k]));
    const top = k => solve(k).v(1);
    const amps = (k, r, unit = 1e3) => Math.abs(top(k)) / r * unit; // the size of one resistor's current
    const par = list => 1 / dcSolve([['V', 1, 0, 1], ...list.map(r => ['R', 1, 0, r])]).i(0);
    const H = {
        par: T`Parallel resistances combine by conductance: $\dfrac{1}{R_{eq}} = \dfrac{1}{R_1} + \dfrac{1}{R_2} + \cdots$ (two of them: $\dfrac{R_1R_2}{R_1 + R_2}$).`,
        same: 'Every branch of a parallel circuit has the same voltage across it.', kcl: 'Kirchhoff’s current law: the currents into a node equal the currents out.',
        ohm: T`Each branch current is $V/R$.`, csrc: 'Parallel current sources add when they point the same way and subtract when they oppose.',
        down: 'A current source pointing down pulls current out of the top node, so the top node ends up below ground.'
    };
    const IDEA = {
        v: 'In a parallel circuit the voltage is shared and the currents add: each branch draws V/R on its own.',
        i: 'A current source feeding parallel resistors: find the equivalent resistance, then V = I·R_eq sets every branch current.',
        design: 'Parallel design: the voltage is fixed, so every requirement on a branch current is a requirement on its resistance.'
    };
    const mA = (label, v) => bnum(label, v, 'mA');
    chapter('fiore-dc', {no: 4, title: 'Parallel Resistive Circuits', url: FDC + '04:_Parallel_Resistive_Circuits/4.8:_Exercises', topic: 'circuits', level: 1, from: '2026-12-03', minutes: '5–15 min', prereq: 'Ohm’s law; Kirchhoff’s current law; resistors in parallel.', idea: IDEA.v}, [
        {n: 1, title: 'Two resistors in parallel', figs: ['4.8.1'], text: 'Determine the effective resistance of the network shown in Figure 4.8.1.', parts: [bnum('$R_{eq}$', 80, 'Ω')], printed: [80],
            hints: [H.par], steps: [T`$\dfrac{100 \times 400}{100 + 400} = 80\,\Omega$, less than the smaller resistor.`], idea: 'Parallel resistance is always less than the smallest branch.', verify: () => [par([100, 400])]},
        {n: 2, title: '2 kΩ in parallel with 6 kΩ', figs: ['4.8.2'], text: 'Determine the effective resistance of the network shown in Figure 4.8.2.', parts: [bnum('$R_{eq}$', 1.5, 'kΩ')],
            hints: [H.par], steps: [T`$\dfrac{2 \times 6}{2 + 6} = 1.5\,\text{k}\Omega$.`], idea: 'Parallel resistance is always less than the smallest branch.', verify: () => [par([2e3, 6e3]) / 1e3]},
        {n: 3, title: 'Three resistors in parallel', figs: ['4.8.3'], text: 'Determine the effective resistance of the network shown in Figure 4.8.3.', parts: [bnum('$R_{eq}$', 100 / 7, 'Ω')], printed: [14.3],
            hints: [H.par], steps: [T`$\dfrac{1}{50} + \dfrac{1}{30} + \dfrac{1}{60} = 0.07\,\text{S}$, so $R_{eq} = 14.3\,\Omega$.`], idea: 'Parallel resistance is always less than the smallest branch.', verify: () => [par([50, 30, 60])]},
        {n: 4, title: 'Two current sources together', figs: ['4.8.4'], text: 'Find the effective source current of the network shown in Figure 4.8.4, and its direction.', parts: [mA('Effective current', 17), btext('Direction (up or down)', 'up')],
            hints: [H.csrc], steps: [T`Both point up: $12 + 5 = 17\,\text{mA}$, up.`], idea: 'Parallel current sources combine into one: add with signs.', verify: () => [dcSolve([['I', 0, 1, 12e-3], ['I', 0, 1, 5e-3], ['R', 1, 0, 1]]).v(1) * 1e3, null]},
        {n: 5, title: 'Two current sources opposing', figs: ['4.8.5'], text: 'Determine the effective source current of the network shown in Figure 4.8.5, and its direction.', parts: [mA('Effective current', 4), btext('Direction (up or down)', 'down')], printed: [4],
            hints: [H.csrc], steps: [T`$7\,\text{mA}$ down against $3\,\text{mA}$ up: $4\,\text{mA}$ down.`], idea: 'Parallel current sources combine into one: add with signs.', verify: () => [-dcSolve([['I', 0, 1, 3e-3], ['I', 1, 0, 7e-3], ['R', 1, 0, 1]]).v(1) * 1e3, null]},
        ...[[6, '4.8.6', [10e3, 20e3], null], [7, '4.8.7', [200, 50], [120, 480, 600]], [8, '4.8.8', [12e3, 1e3], null], [9, '4.8.9', [82, 68], [219.5, 264.7, 484.2]]].map(([n, fig, rs, printed]) => {
            const k = Number(fig.split('.')[2]), E = P[k][0][3], name = r => r >= 1e3 ? `${r / 1e3}k` : `${r}`;
            return {n, title: `Branch currents from ${E} V`, figs: [fig], text: `Find the source and resistor currents for the circuit of Figure ${fig}.`,
                parts: [...rs.map(r => mA(`$I_{${name(r)}}$`, E / r * 1e3)), mA('$I_{\\text{source}}$', rs.reduce((s, r) => s + E / r, 0) * 1e3)], printed,
                hints: [H.same, H.ohm, H.kcl], steps: [rs.map(r => T`$I_{${name(r)}} = \dfrac{${E}}{${r >= 1e3 ? `${r / 1e3}\,\text{k}` : r}\Omega} = ${tf(E / r * 1e3, 4)}\,\text{mA}$`).join(', ') + '.', T`The source supplies the sum: $${tf(rs.reduce((s, r) => s + E / r, 0) * 1e3, 4)}\,\text{mA}$.`],
                verify: () => [...rs.map(r => amps(k, r)), solve(k).i(0) * 1e3]};
        }),
        {n: 10, title: 'Three branches and the source power', figs: ['4.8.10'], text: 'Determine the current through each resistor in the circuit of Figure 4.8.10. Also determine the total power generated by the source.', parts: [mA('$I_{10k}$', 1), mA('$I_{1k}$', 10), mA('$I_{100k}$', 0.1), bnum('$P$', 111, 'mW')],
            hints: [H.same, H.ohm, T`$P = EI_{\text{source}}$.`], steps: [T`$I_{10k} = 1$, $I_{1k} = 10$, $I_{100k} = 0.1\,\text{mA}$; together $11.1\,\text{mA}$.`, T`$P = 10\,\text{V} \times 11.1\,\text{mA} = 111\,\text{mW}$.`], verify: () => [amps(10, 10e3), amps(10, 1e3), amps(10, 100e3), 10 * solve(10).i(0) * 1e3]},
        {n: 11, title: 'Making the largest resistor larger', figs: ['4.8.10'], text: 'Consider the circuit shown in Figure 4.8.10. Assume that the 100 kΩ is replaced with another resistor ten times as large. Find the new source current. Will this have a major impact on the current exiting the source?', parts: [mA('New source current', 11.01), btext('Major impact? (yes or no)', 'no')], printed: [null, null],
            hints: ['Compare the branch you change with the total.'], steps: [T`The 1 MΩ draws $0.01\,\text{mA}$ instead of $0.1\,\text{mA}$: the source current goes from $11.1$ to $11.01\,\text{mA}$.`, 'No: that branch already carried the smallest current by an order of magnitude.'],
            idea: 'In parallel, the smallest resistor dominates the total current; changes to a large one barely matter.', verify: () => [dcSolve([['V', 1, 0, 10], ['R', 1, 0, 10e3], ['R', 1, 0, 1e3], ['R', 1, 0, 1e6]]).i(0) * 1e3, null]},
        {n: 12, title: 'Making the smallest resistor smaller', figs: ['4.8.10'], text: 'Consider the circuit shown in Figure 4.8.10. Assume that the 1 kΩ is replaced with another resistor ten times smaller. Find the new source current. Will this have a major impact on the current exiting the source?', parts: [mA('New source current', 101.1), btext('Major impact? (yes or no)', 'yes')],
            hints: ['Compare the branch you change with the total.'], steps: [T`The $100\,\Omega$ draws $100\,\text{mA}$ instead of $10\,\text{mA}$: the source current jumps from $11.1$ to $101.1\,\text{mA}$.`, 'Yes: that branch already dominated the total.'],
            idea: 'In parallel, the smallest resistor dominates the total current.', verify: () => [dcSolve([['V', 1, 0, 10], ['R', 1, 0, 10e3], ['R', 1, 0, 100], ['R', 1, 0, 100e3]]).i(0) * 1e3, null]},
        {n: 13, title: 'Four resistors on 12 V', figs: ['4.8.11'], text: 'Find the current through each resistor in the circuit of Figure 4.8.11.', parts: [bnum('Each $36\\,\\text{k}\\Omega$', 1000 / 3, 'µA'), bnum('Each $48\\,\\text{k}\\Omega$', 250, 'µA')], printed: [333.3, 250],
            hints: [H.same, H.ohm], steps: [T`$12/36\,\text{k} = 333.3\,\mu\text{A}$ and $12/48\,\text{k} = 250\,\mu\text{A}$.`], verify: () => [amps(11, 36e3, 1e6), amps(11, 48e3, 1e6)]},
        {n: 14, title: 'Four resistors on 36 V', figs: ['4.8.12'], text: 'Determine the current through each resistor in the circuit of Figure 4.8.12. Also determine the total current exiting the source.', parts: [mA('$I_{11k}$', 36 / 11), mA('Each $9\\,\\text{k}\\Omega$', 4), mA('$I_{1k}$', 36), mA('$I_{\\text{source}}$', 36 / 11 + 8 + 36)],
            hints: [H.same, H.ohm, H.kcl], steps: [T`$I_{11k} = 3.273$, $I_{9k} = 4$ (each), $I_{1k} = 36\,\text{mA}$.`, T`Total: $3.273 + 4 + 4 + 36 = 47.27\,\text{mA}$.`], verify: () => [amps(12, 11e3), amps(12, 9e3), amps(12, 1e3), solve(12).i(0) * 1e3]},
        {n: 15, title: 'Three resistors on a 9 V battery', figs: ['4.8.13'], text: 'Determine the current through each resistor in the circuit of Figure 4.8.13.', parts: [mA('$I_{47k}$', 9 / 47), mA('$I_{5.1k}$', 9 / 5.1), mA('$I_{1.8k}$', 5)], printed: [0.1915, 1.765, 5],
            hints: [H.same, H.ohm], steps: [T`All three see $9\,\text{V}$: $0.1915$, $1.765$ and $5\,\text{mA}$.`], verify: () => [amps(13, 47e3), amps(13, 5.1e3), amps(13, 1.8e3)]},
        {n: 16, title: 'A current source into two resistors', figs: ['4.8.14'], text: 'For the circuit shown in Figure 4.8.14, determine the current through each resistor and the source voltage.', parts: [mA('$I_{2k}$', 2.25), mA('$I_{6k}$', 0.75), bnum('$V$', 4.5, 'V')],
            hints: [H.par, T`$V = IR_{eq}$, then each branch is $V/R$.`], steps: [T`$R_{eq} = 1.5\,\text{k}\Omega$, $V = 3\,\text{mA} \times 1.5\,\text{k}\Omega = 4.5\,\text{V}$.`, T`$I_{2k} = 2.25\,\text{mA}$, $I_{6k} = 0.75\,\text{mA}$.`], idea: IDEA.i, verify: () => [amps(14, 2e3), amps(14, 6e3), top(14)]},
        {n: 17, title: 'Two amps into two resistors', figs: ['4.8.15'], text: 'For the circuit shown in Figure 4.8.15, determine the current through each resistor and the source voltage.', parts: [bnum('$I_{10}$', 1.6, 'A'), bnum('$I_{40}$', 0.4, 'A'), bnum('$V$', 16, 'V')], printed: [1.6, null, 16],
            hints: [H.par, T`$V = IR_{eq}$.`], steps: [T`$R_{eq} = 8\,\Omega$, $V = 16\,\text{V}$.`, T`$I_{10} = 1.6\,\text{A}$, $I_{40} = 0.4\,\text{A}$. (The book prints 0.4 mA; it is 0.4 A, since the two currents must add to 2 A.)`], idea: IDEA.i, verify: () => [amps(15, 10, 1), amps(15, 40, 1), top(15)]},
        ...[[18, '4.8.16', [120e3, 240e3], -40, null], [20, '4.8.18', [20e3, 15e3, 60e3], -18.75, null], [22, '4.8.20', [25e3, 75e3], -56.25, null]].map(([n, fig, rs, v, printed]) => {
            const k = Number(fig.split('.')[2]), I = P[k][0][3] * 1e3;
            return {n, title: `A current source pointing down`, figs: [fig], text: `For the circuit shown in Figure ${fig}, determine the current through each resistor and the source voltage (the voltage of the top node, sign included).`,
                parts: [...rs.map(r => mA(`${n === 22 ? 'Each ' : ''}$${r / 1e3}\\,\\text{k}\\Omega$`, Math.abs(v) / r * 1e3)), bnum('Top node', v, 'V')], printed,
                hints: [H.par, H.down], steps: [T`$R_{eq} = ${tf(Math.abs(v) / I, 4)}\,\text{k}\Omega$, so $|V| = ${I}\,\text{mA} \times ${tf(Math.abs(v) / I, 4)}\,\text{k}\Omega = ${tf(Math.abs(v), 4)}\,\text{V}$; the source pulls current out of the top node, so it sits at $${tf(v, 4)}\,\text{V}$.`, rs.map(r => T`$I_{${r / 1e3}k} = ${tf(Math.abs(v) / r * 1e3, 4)}\,\text{mA}$`).join(', ') + '.'],
                idea: IDEA.i, verify: () => [...rs.map(r => amps(k, r)), top(k)]};
        }),
        {n: 19, title: 'A tenth of an amp into three resistors', figs: ['4.8.17'], text: 'For the circuit shown in Figure 4.8.17, determine the current through each resistor and the source voltage.', parts: [mA('$I_{200}$', 50), mA('Each $400\\,\\Omega$', 25), bnum('$V$', 10, 'V')], printed: [50, 25, 10],
            hints: [H.par, T`$V = IR_{eq}$.`], steps: [T`$R_{eq} = 200 \parallel 400 \parallel 400 = 100\,\Omega$, $V = 0.1 \times 100 = 10\,\text{V}$.`, T`$I_{200} = 50\,\text{mA}$, each $400\,\Omega$: $25\,\text{mA}$.`], idea: IDEA.i, verify: () => [amps(17, 200), amps(17, 400), top(17)]},
        {n: 21, title: 'Microamps in three branches', figs: ['4.8.19'], text: 'For the circuit shown in Figure 4.8.19, determine the current through each resistor and the source voltage (the voltage of the top node, sign included).', parts: [bnum('$I_{3k}$', 4.8 / 33 * 1e3, 'µA'), bnum('$I_{2k}$', 4.8 / 22 * 1e3, 'µA'), bnum('$I_{12k}$', 0.8 / 22 * 1e3, 'µA'), bnum('Top node', -4.8 / 11, 'V')], printed: [145.5, 218.2, null, null],
            hints: [H.par, H.down], steps: [T`$R_{eq} = 3 \parallel 2 \parallel 12 = 1.091\,\text{k}\Omega$, so the top node is at $-0.4\,\text{mA} \times 1.091\,\text{k}\Omega = -0.4364\,\text{V}$.`, T`$I_{3k} = 145.5$, $I_{2k} = 218.2$, $I_{12k} = 36.36\,\mu\text{A}$. (The book prints 28.57 µA for the 12 kΩ, which does not add up to the 0.4 mA source.)`], idea: IDEA.i, verify: () => [amps(19, 3e3, 1e6), amps(19, 2e3, 1e6), amps(19, 12e3, 1e6), top(19)]},
        {n: 23, title: 'One resistor opened', figs: ['4.8.20'], text: 'Referring to the circuit of Figure 4.8.20, determine the resistor currents if the right-most 75 kΩ resistor is accidentally opened (unconnected). How do they compare with problem 22?', parts: [mA('Each $25\\,\\text{k}\\Omega$', 18 / 7), mA('Remaining $75\\,\\text{k}\\Omega$', 6 / 7)], printed: [2.571, 0.8571],
            hints: ['An open branch simply disappears from the parallel combination.', H.par], steps: [T`$R_{eq} = 25 \parallel 25 \parallel 75 = 10.71\,\text{k}\Omega$, $|V| = 64.29\,\text{V}$.`, T`Each $25\,\text{k}\Omega$: $2.571\,\text{mA}$; the $75\,\text{k}\Omega$: $0.857\,\text{mA}$. All higher than before: the same 6 mA now has one path fewer.`], idea: IDEA.i, verify: () => { const v = Math.abs(dcSolve([['I', 1, 0, 6e-3], ['R', 1, 0, 25e3], ['R', 1, 0, 25e3], ['R', 1, 0, 75e3]]).v(1)); return [v / 25, v / 75]; }},
        {n: 24, title: 'One resistor shorted', figs: ['4.8.20'], text: 'Referring to the circuit of Figure 4.8.20, determine the resistor currents if the right-most 75 kΩ resistor is accidentally shorted, and the current through the short.', parts: [mA('Each $25\\,\\text{k}\\Omega$', 0), mA('The other $75\\,\\text{k}\\Omega$', 0), mA('Through the short', 6)],
            hints: ['A short across a parallel circuit forces the voltage to zero.'], steps: [T`With $0\,\text{V}$ across every branch, no resistor carries current; all $6\,\text{mA}$ flows through the short.`], idea: 'A short in parallel takes everything: the voltage collapses and the resistors go dark.', verify: () => { const s = dcSolve([['I', 1, 0, 6e-3], ['R', 1, 0, 25e3], ['R', 1, 0, 75e3], ['V', 1, 0, 0]]); return [s.v(1) / 25e3 * 1e3, s.v(1) / 75e3 * 1e3, s.i(0) * 1e3]; }},
        {n: 25, title: '40 mA into four resistors', figs: ['4.8.21'], text: 'For the circuit shown in Figure 4.8.21, determine the current through each resistor and the source voltage.', parts: [mA('$I_{5k}$', 40 / 7), mA('Each $10\\,\\text{k}\\Omega$', 20 / 7), mA('$I_{1k}$', 200 / 7), bnum('$V$', 200 / 7, 'V')], printed: [null, 2.857, 28.57, 28.57],
            hints: [H.par, T`$V = IR_{eq}$.`], steps: [T`Conductances: $0.2 + 0.1 + 0.1 + 1 = 1.4\,\text{mS}$, so $R_{eq} = 714.3\,\Omega$ and $V = 28.57\,\text{V}$.`, T`$I_{5k} = 5.714$, $I_{10k} = 2.857$ (each), $I_{1k} = 28.57\,\text{mA}$. (The book prints 15.714 mA for the 5 kΩ; it is 5.714 mA.)`], idea: IDEA.i, verify: () => [amps(21, 5e3), amps(21, 10e3), amps(21, 1e3), top(21)]},
        {n: 26, title: 'Two current sources, two resistors', figs: ['4.8.22'], text: 'Given the circuit of Figure 4.8.22, find the currents through the two resistors.', parts: [mA('$I_{12k}$', 2), mA('$I_{24k}$', 1)],
            hints: [H.csrc, H.par], steps: [T`Net: $5\,\text{mA}$ up minus $2\,\text{mA}$ down $= 3\,\text{mA}$ into $12 \parallel 24 = 8\,\text{k}\Omega$: $V = 24\,\text{V}$.`, T`$I_{12k} = 2\,\text{mA}$, $I_{24k} = 1\,\text{mA}$.`], idea: IDEA.i, verify: () => [amps(22, 12e3), amps(22, 24e3)]},
        {n: 27, title: 'A current source wired upside down', figs: ['4.8.22'], text: 'If the 5 mA current source in Figure 4.8.22 is accidentally wired in upside down, what is the voltage across the 12 kΩ resistor (top with respect to ground)? Does it become more positive or more negative?', parts: [bnum('New voltage', -56, 'V'), btext('More positive or more negative?', ['more negative', 'negative'], 'more negative')], printed: [null, null],
            hints: [H.csrc], steps: [T`Both sources now pull down: $-7\,\text{mA}$ into $8\,\text{k}\Omega$ gives $-56\,\text{V}$, against $+24\,\text{V}$ before.`, 'Larger in size, but negative: more negative.'], idea: IDEA.i, verify: () => [dcSolve([['I', 1, 0, 2e-3], ['I', 1, 0, 5e-3], ['R', 1, 0, 12e3], ['R', 1, 0, 24e3]]).v(1), null]},
        {n: 28, title: 'Voltage from two current sources', figs: ['4.8.23'], text: 'Given the circuit of Figure 4.8.23, find the voltage across the three resistors.', parts: [bnum('Voltage across each', 22.5, 'V')],
            hints: [H.csrc, H.par, H.same], steps: [T`Sources add: $20\,\text{mA}$. $R_{eq} = 2 \parallel 6 \parallel 4.5 = 1.125\,\text{k}\Omega$.`, T`$V = 20\,\text{mA} \times 1.125\,\text{k}\Omega = 22.5\,\text{V}$ across all three.`], idea: IDEA.i, verify: () => [top(23)]},
        {n: 29, title: 'Currents from two current sources', figs: ['4.8.23'], text: 'Find the currents through the three resistors in Figure 4.8.23.', parts: [mA('$I_{2k}$', 11.25), mA('$I_{6k}$', 3.75), mA('$I_{4.5k}$', 5)], printed: [11.25, 3.75, 5],
            hints: [H.csrc, H.par], steps: [T`$V = 22.5\,\text{V}$ (problem 28).`, T`$I_{2k} = 11.25$, $I_{6k} = 3.75$, $I_{4.5k} = 5\,\text{mA}$: together the 20 mA the sources supply.`], idea: IDEA.i, verify: () => [amps(23, 2e3), amps(23, 6e3), amps(23, 4.5e3)]},
        {n: 30, title: 'The missing parallel resistor', figs: ['4.8.24'], text: T`For the network shown in Figure 4.8.24, determine a value for $R_1$ given that $R_2$ is $12\,\text{k}\Omega$ and the equivalent combination is $8\,\text{k}\Omega$.`, parts: [bnum('$R_1$', 24, 'kΩ')],
            hints: [T`$\dfrac{1}{R_1} = \dfrac{1}{R_{eq}} - \dfrac{1}{R_2}$.`], steps: [T`$\dfrac{1}{8} - \dfrac{1}{12} = \dfrac{1}{24}$, so $R_1 = 24\,\text{k}\Omega$.`], idea: IDEA.design, verify: () => [24 * par([24e3, 12e3]) / 8e3]},
        {n: 31, title: 'A third resistor for 10 mA', figs: ['4.8.8'], text: 'Add a third parallel resistor to the circuit of Figure 4.8.8 such that the source current is 10 mA.', parts: [bnum('Third resistor', 6 / 3.5, 'kΩ')], printed: [1.714],
            hints: ['Find how much more current is needed, then R = V/I for that branch.'], steps: [T`Now $0.5 + 6 = 6.5\,\text{mA}$; the new branch must add $3.5\,\text{mA}$.`, T`$R = 6/3.5\,\text{mA} = 1.714\,\text{k}\Omega$.`], idea: IDEA.design, verify: () => { const r = 6 / 3.5; return [r * dcSolve([['V', 1, 0, 6], ['R', 1, 0, 12e3], ['R', 1, 0, 1e3], ['R', 1, 0, r * 1e3]]).i(0) / 10e-3]; }},
        {n: 32, title: 'A fourth resistor for 20 mA', figs: ['4.8.10'], text: 'Add a fourth parallel resistor to the circuit of Figure 4.8.10 such that the source current is 20 mA.', parts: [bnum('Fourth resistor', 10 / 8.9, 'kΩ')],
            hints: ['Find how much more current is needed, then R = V/I for that branch.'], steps: [T`Now $11.1\,\text{mA}$; the new branch must add $8.9\,\text{mA}$.`, T`$R = 10/8.9\,\text{mA} = 1.124\,\text{k}\Omega$.`], idea: IDEA.design, verify: () => { const r = 10 / 8.9; return [r * dcSolve([['V', 1, 0, 10], ['R', 1, 0, 10e3], ['R', 1, 0, 1e3], ['R', 1, 0, 100e3], ['R', 1, 0, r * 1e3]]).i(0) / 20e-3]; }},
        {n: 33, title: 'A current source for 10 V', figs: ['4.8.14'], text: 'Consider the circuit shown in Figure 4.8.14. Determine a new value for the current source such that the source voltage equals 10 volts.', parts: [mA('Current source', 20 / 3)], printed: [6.667],
            hints: [T`$I = V/R_{eq}$.`], steps: [T`$R_{eq} = 1.5\,\text{k}\Omega$, so $I = 10/1.5\,\text{k} = 6.667\,\text{mA}$.`], idea: IDEA.design, verify: () => [dcSolve([['V', 1, 0, 10], ['R', 1, 0, 2e3], ['R', 1, 0, 6e3]]).i(0) * 1e3]},
        {n: 34, title: 'A current source for 20 V', figs: ['4.8.16'], text: 'Consider the circuit shown in Figure 4.8.16. Determine a new value for the current source such that the voltage across it is 20 volts in size.', parts: [mA('Current source', 0.25)],
            hints: [T`$I = V/R_{eq}$.`], steps: [T`$R_{eq} = 120 \parallel 240 = 80\,\text{k}\Omega$, so $I = 20/80\,\text{k} = 0.25\,\text{mA}$.`], idea: IDEA.design, verify: () => [dcSolve([['V', 1, 0, 20], ['R', 1, 0, 120e3], ['R', 1, 0, 240e3]]).i(0) * 1e3]},
        {n: 35, title: 'Choosing R2 for 10 mA', figs: ['4.8.25'], text: T`Given the circuit of Figure 4.8.25, if the source is $6\,\text{V}$ and $R_1$ is $2\,\text{k}\Omega$, what must $R_2$ be for the total current leaving the source to be $10\,\text{mA}$?`, parts: [bnum('$R_2$', 6 / 7 * 1e3, 'Ω')], printed: [857],
            hints: [T`$R_1$ draws $3\,\text{mA}$; $R_2$ must draw the rest.`], steps: [T`$I_2 = 10 - 3 = 7\,\text{mA}$, so $R_2 = 6/7\,\text{mA} = 857\,\Omega$.`], idea: IDEA.design, verify: () => [(6 / 7e-3) * dcSolve([['V', 1, 0, 6], ['R', 1, 0, 2e3], ['R', 1, 0, 6 / 7e-3]]).i(0) / 10e-3]},
        {n: 36, title: 'Branch currents in ratio', figs: ['4.8.26'], text: T`For the circuit shown in Figure 4.8.26, determine $R_2$ and $R_3$ such that the current through $R_2$ is twice the current through $R_1$ and the current through $R_3$ is half the current through $R_1$. The source is $6\,\text{V}$ and $R_1$ is $2\,\text{k}\Omega$.`, parts: [bnum('$R_2$', 1, 'kΩ'), bnum('$R_3$', 4, 'kΩ')],
            hints: ['Same voltage on every branch: twice the current means half the resistance.'], steps: [T`$I_1 = 3\,\text{mA}$, so $I_2 = 6\,\text{mA}$ and $I_3 = 1.5\,\text{mA}$.`, T`$R_2 = 1\,\text{k}\Omega$, $R_3 = 4\,\text{k}\Omega$.`], idea: IDEA.design, verify: () => [6 / 6e-3 / 1e3, 6 / 1.5e-3 / 1e3]},
        {n: 37, title: 'Splitting a current source', figs: ['4.8.27'], text: T`For the circuit shown in Figure 4.8.27, the source is $10\,\text{mA}$ and $R_1$ is $6\,\text{k}\Omega$. Determine $R_2$ such that the current through $R_2$ is twice the current through $R_1$.`, parts: [bnum('$R_2$', 3, 'kΩ')], printed: [3],
            hints: ['Twice the current at the same voltage means half the resistance.'], steps: [T`$R_2 = R_1/2 = 3\,\text{k}\Omega$ (then $I_1 = 3.33\,\text{mA}$, $I_2 = 6.67\,\text{mA}$).`], idea: IDEA.design, verify: () => { const s = dcSolve([['I', 0, 1, 10e-3], ['R', 1, 0, 6e3], ['R', 1, 0, 3e3]]); return [3 * (s.v(1) / 3e3) / (2 * s.v(1) / 6e3)]; }},
        {n: 38, title: 'Resizing one branch for 50 mA', figs: ['4.8.12'], text: 'For the circuit shown in Figure 4.8.12, determine a new value for the 11 kΩ resistor such that the supply current is 50 mA.', parts: [bnum('New resistor', 6, 'kΩ')],
            hints: ['The other branches stay as they are; find what is left for this one.'], steps: [T`The others draw $4 + 4 + 36 = 44\,\text{mA}$, leaving $6\,\text{mA}$: $R = 36/6\,\text{mA} = 6\,\text{k}\Omega$.`], idea: IDEA.design, verify: () => [6 * dcSolve([['V', 1, 0, 36], ['R', 1, 0, 6e3], ['R', 1, 0, 9e3], ['R', 1, 0, 9e3], ['R', 1, 0, 1e3]]).i(0) / 50e-3]},
        {n: 39, title: 'Resizing for 15 V', figs: ['4.8.14'], text: 'For the circuit shown in Figure 4.8.14, determine a new value for the 2 kΩ resistor such that the voltage across the 6 kΩ is 15 volts.', parts: [bnum('New resistor', 30, 'kΩ')],
            hints: ['At 15 V the 6 kΩ takes 2.5 mA; the other branch gets the rest of the 3 mA.'], steps: [T`$I_{6k} = 2.5\,\text{mA}$, so the other branch carries $0.5\,\text{mA}$ at $15\,\text{V}$: $R = 30\,\text{k}\Omega$.`], idea: IDEA.design, verify: () => [30 * dcSolve([['I', 0, 1, 3e-3], ['R', 1, 0, 30e3], ['R', 1, 0, 6e3]]).v(1) / 15]},
        {n: 40, title: 'A voltage source in place of a current source', figs: ['4.8.21'], text: 'Consider the circuit shown in Figure 4.8.21. If the current source were replaced with a voltage source, what value would make the same currents flow through the resistors?', parts: [bnum('$E$', 200 / 7, 'V')],
            hints: ['The resistors only see the voltage across them.'], steps: [T`The same currents need the same voltage: $E = 28.57\,\text{V}$ (problem 25).`], idea: 'Resistors respond to the voltage across them, whatever kind of source sets it.', verify: () => [top(21)]},
        {n: 41, title: 'Two resistors in a 2:1 ratio', figs: ['4.8.24'], text: T`For the network shown in Figure 4.8.24, determine values for $R_1$ and $R_2$ such that $R_2$ is twice $R_1$ and the equivalent combination is $6\,\text{k}\Omega$.`, parts: [bnum('$R_1$', 9, 'kΩ'), bnum('$R_2$', 18, 'kΩ')],
            hints: [T`$R_1 \parallel 2R_1 = \tfrac{2}{3}R_1$.`], steps: [T`$\tfrac{2}{3}R_1 = 6\,\text{k}\Omega$: $R_1 = 9\,\text{k}\Omega$, $R_2 = 18\,\text{k}\Omega$.`], idea: IDEA.design, verify: () => [9 * par([9e3, 18e3]) / 6e3, 18 * par([9e3, 18e3]) / 6e3]},
        {n: 42, title: 'Can a parallel combination grow?', figs: ['4.8.3'], text: 'Given the network of Figure 4.8.3, is it possible to replace the 60 Ω resistor with another value such that the equivalent of the three resistors is 25 Ω?', parts: [btext('Possible? (yes or no)', 'no')],
            hints: ['What is the equivalent of the other two alone?'], steps: [T`$50 \parallel 30 = 18.75\,\Omega$ already, and adding any third branch lowers it further: 25 Ω is out of reach.`], idea: 'A parallel combination is always below its smallest branch: adding branches can only lower it.', verify: () => [null]},
        {n: 43, title: 'Can a fifth branch lower the current?', figs: ['4.8.11'], text: 'Given the network of Figure 4.8.11, is it possible to add a fifth parallel resistor such that the source current is 1 mA?', parts: [btext('Possible? (yes or no)', 'no')],
            hints: ['What does the source supply now?'], steps: [T`It already supplies $1.167\,\text{mA}$; any extra branch adds current, so 1 mA is impossible.`], idea: 'Every added parallel branch draws more current from the source.', verify: () => [null]},
        {n: 44, title: 'Three branches in a 4:2:1 ratio', figs: ['4.8.26'], text: T`For the circuit shown in Figure 4.8.26, determine values for the three resistors such that the current through $R_1$ is twice the current through $R_2$ and four times the current through $R_3$. The source is $12\,\text{V}$ and should supply $9\,\text{mA}$ in total.`, parts: [bnum('$R_1$', 7 / 3, 'kΩ'), bnum('$R_2$', 14 / 3, 'kΩ'), bnum('$R_3$', 28 / 3, 'kΩ')],
            hints: [T`$I_1 + \tfrac12I_1 + \tfrac14I_1 = 9\,\text{mA}$.`], steps: [T`$1.75I_1 = 9\,\text{mA}$: $I_1 = 5.143$, $I_2 = 2.571$, $I_3 = 1.286\,\text{mA}$.`, T`$R_1 = 2.333$, $R_2 = 4.667$, $R_3 = 9.333\,\text{k}\Omega$.`], idea: IDEA.design, verify: () => { const x = NUM.solve([[1, -2, 0], [1, 0, -4], [1, 1, 1]], [0, 0, 9e-3]); return x.map(i => 12 / i / 1e3); }},
        {n: 45, title: 'Splitting 24 mA', figs: ['4.8.27'], text: T`For the circuit shown in Figure 4.8.27, determine values for the two resistors such that the current through $R_1$ is half the current through $R_2$. The source is $24\,\text{mA}$ and should produce $16\,\text{V}$ across $R_1$.`, parts: [bnum('$R_1$', 2, 'kΩ'), bnum('$R_2$', 1, 'kΩ')],
            hints: [T`$I_1 + 2I_1 = 24\,\text{mA}$.`], steps: [T`$I_1 = 8\,\text{mA}$, $I_2 = 16\,\text{mA}$, both at $16\,\text{V}$.`, T`$R_1 = 2\,\text{k}\Omega$, $R_2 = 1\,\text{k}\Omega$.`], idea: IDEA.design, verify: () => { const s = dcSolve([['I', 0, 1, 24e-3], ['R', 1, 0, 2e3], ['R', 1, 0, 1e3]]); return [2 * s.v(1) / 16, 1 * s.v(1) / 16]; }},
        {n: 46, title: 'Three current sources for 4 V', text: T`Three current sources of $1$, $2$ and $7\,\text{mA}$ are connected in parallel across a $1\,\text{k}\Omega$ load. To deliver $4\,\text{V}$ across the load, which source must point the opposite way to the other two?`, parts: [btext('The source pointing the other way (1, 2 or 7 mA)', ['7', '7 ma', '7ma', 'the 7 ma'], '7 mA')],
            hints: [T`$4\,\text{V}$ across $1\,\text{k}\Omega$ needs a net $4\,\text{mA}$.`, 'Try combinations with signs.'], steps: [T`$7 - 1 - 2 = 4\,\text{mA}$: the 7 mA source points one way, the 1 mA and 2 mA sources the other.`], idea: 'Parallel current sources add with signs, so direction is a design choice.', verify: () => [null]},
        {n: 47, title: 'Standard resistors for 10 V', figs: ['4.8.28'], text: T`In Figure 4.8.28, $I$ is a $4\,\text{mA}$ source. Using three equal 5% standard resistors, pick their value so that the voltage across $R_1$ is $10\,\text{V}$, and find the worst-case range of that voltage while the resistors stay in tolerance.`, parts: [bnum('Each resistor', 7.5, 'kΩ'), bnum('Lowest voltage', 9.5, 'V'), bnum('Highest voltage', 10.5, 'V')],
            hints: [T`$R_{eq} = R/3$ must be $10\,\text{V}/4\,\text{mA}$.`, 'A 5 % change in every resistor changes the voltage by 5 %.'], steps: [T`$R/3 = 2.5\,\text{k}\Omega$: $R = 7.5\,\text{k}\Omega$, a standard 5 % value.`, T`All low by 5 %: $9.5\,\text{V}$; all high: $10.5\,\text{V}$, inside the 10 % window.`],
            idea: IDEA.design, changes: 'Wording lightly edited and typeset; the open choice of resistors is narrowed to three equal ones so the answer can be checked; the figure is the book’s own. Answers worked out and checked independently; hints and worked steps added.',
            verify: () => { const v = k => dcSolve([['I', 0, 1, 4e-3], ['R', 1, 0, 7.5e3 * k], ['R', 1, 0, 7.5e3 * k], ['R', 1, 0, 7.5e3 * k]]).v(1); return [7.5 * v(1) / 10, v(0.95), v(1.05)]; }}
    ]);
}

/* ===================== Chapter 5 · Series-parallel resistive circuits ===================== */
Object.assign(BOOKS['fiore-dc'].figures, Object.fromEntries([
    ['1', 384, 238, 'Between two terminals: a 5 kΩ resistor in series with a 10 kΩ and a 30 kΩ resistor in parallel.'],
    ['2', 480, 214, 'Between two terminals: an 8 kΩ resistor across the terminals, in parallel with a 7 kΩ resistor in series with a 5 kΩ and 20 kΩ parallel pair.'],
    ['3', 250, 276, 'Between two terminals: a 70 kΩ resistor in parallel with a 10 kΩ and a 25 kΩ resistor in series.'],
    ['4', 346, 286, 'Between two terminals, all in parallel: a 12 kΩ resistor, a 15 kΩ and 25 kΩ series pair, and a 10 kΩ resistor.'],
    ['5', 422, 232, 'Between two terminals, all in parallel: a 200 Ω resistor, a 300 Ω resistor, and a 400 Ω and 500 Ω series pair.'],
    ['6', 422, 232, 'Between two terminals: a 500 Ω resistor across them, in parallel with a 400 Ω resistor in series with a 200 Ω and 300 Ω parallel pair.'],
    ['7', 230, 278, 'Between two terminals: a 10 kΩ and 2 kΩ series pair in parallel with a 1 kΩ and 3 kΩ series pair.'],
    ['8', 634, 240, 'A ladder from the terminals: series 1 kΩ, shunt 3 kΩ, series 2 kΩ, shunt 4 kΩ, series 5 kΩ, shunt 7 kΩ, series 6 kΩ, then 8 kΩ to the bottom rail.'],
    ['9', 442, 258, 'A 2 V source at a; 33 Ω from a to b; 200 Ω and 100 Ω in parallel from b to ground.'],
    ['10', 442, 264, 'A 12 kΩ resistor from a to ground; 3 kΩ from a to b; 7.5 kΩ from b to ground; a 6 V source from b (positive) to ground.'],
    ['11', 442, 258, 'An 18 V source at a; 36 Ω from a to b; 68 Ω and 91 Ω in parallel from b to ground.'],
    ['12', 442, 260, 'A 9 V source at a; 3.3 kΩ from a to b; 10 kΩ and 20 kΩ in parallel from b to ground.'],
    ['13', 422, 366, 'A 100 V source at a; 51 kΩ from a to b and 75 kΩ from b to ground; 82 kΩ from a to ground.'],
    ['14', 404, 346, 'A 15 V source at a; 1 kΩ from a to ground; 2.2 kΩ from a to b and 1.8 kΩ from b to ground.'],
    ['15', 384, 344, 'A 9 V source at a; 470 Ω from a to b and 220 Ω from b to ground; 3.6 kΩ from a to c and 4.7 kΩ from c to ground.'],
    ['16', 384, 336, 'A 12 V source at a; 1 kΩ from a to b and 2 kΩ from b to ground; 12 kΩ from a to c and 5.1 kΩ from c to ground.'],
    ['17', 576, 258, 'A 10 kΩ resistor from a to ground; a 10 V source at a; 3 kΩ from a to b; 4 kΩ and 20 kΩ from b to ground.'],
    ['18', 672, 278, 'A 12 V source at a; two 36 kΩ resistors from a to ground; 30 kΩ from a to b; two 48 kΩ resistors from b to ground.'],
    ['19', 634, 302, 'An 11 kΩ and a 9 kΩ from a to ground; 3 kΩ from a to b; a 36 V source at b; another 9 kΩ and a 1 kΩ from b to ground.'],
    ['20', 250, 486, 'A 47 kΩ resistor and a 9 V battery (positive toward b) between a and b; 3.9 kΩ from a to ground; 5.1 kΩ and 1.8 kΩ from ground to b.'],
    ['21', 576, 284, 'A 20 V source at a; 6.8 kΩ from a to b; 10 kΩ from b to ground; 8.5 kΩ from b to c; 30 kΩ from c to ground; 20 kΩ from c to d; 70 kΩ from d to ground.'],
    ['22', 672, 256, 'A 16 V source at a feeding an R-2R ladder: 30 kΩ series resistors a–b, b–c, c–d, d–e; 60 kΩ from b, c and d to ground; 30 kΩ from e to ground.'],
    ['23', 422, 274, 'A 2 A current source pushing up into a; 3 Ω from a to b; 10 Ω and 40 Ω from b to ground.'],
    ['24', 460, 274, 'A 100 kΩ resistor from a to ground; a 0.5 mA current source pulling down from a; 60 kΩ from a to b; 240 kΩ from b to ground.'],
    ['25', 442, 256, 'A 3 mA current source pushing up into a; 2 kΩ from a to ground; 3 kΩ from a to b; 6 kΩ from b to ground.'],
    ['26', 538, 260, 'A 0.1 A current source pushing up into a; 200 Ω and 400 Ω from a to ground; 100 Ω from a to b; 300 Ω from b to ground.'],
    ['27', 518, 268, 'A 12 kΩ, a 6 kΩ and another 12 kΩ from a to ground; 5 kΩ from a to b; a 0.4 mA current source pulling down from b.'],
    ['28', 672, 278, 'A 6 mA current source pulling down from a; two 25 kΩ from a to ground; 9 kΩ from a to b; two 82 kΩ from b to ground.'],
    ['29', 614, 286, 'A 5 kΩ and a 10 kΩ from a to ground; 30 kΩ from a to b; a 40 mA current source pushing up into b; another 10 kΩ and a 1 kΩ from b to ground.'],
    ['30', 422, 368, 'A 1 mA current source pushing up into a; 1 kΩ from a to b and 2.2 kΩ from b to ground; 18 kΩ from a to c and 5.1 kΩ from c to ground.'],
    ['31', 480, 344, 'A 2 mA current source pulling down from a; 20 kΩ from a to ground; 15 kΩ from a to b and 25 kΩ from b to ground; 3.3 kΩ from a to ground.'],
    ['32', 672, 268, 'An 8 mA current source pushing up into a, feeding an R-2R ladder: 2 kΩ series resistors a–b, b–c, c–d, d–e; 4 kΩ from b, c and d to ground; 2 kΩ from e to ground.']
].map(([k, w, h, alt]) => [`5.6.${k}`, [w, h, alt]])));
{
    const k = 1e3, m = 1e-3;
    const N = { // a = 1, b = 2, c = 3, d = 4, e = 5; 0 is ground
        9: [['V', 1, 0, 2], ['R', 1, 2, 33], ['R', 2, 0, 200], ['R', 2, 0, 100]], 10: [['R', 1, 0, 12 * k], ['R', 1, 2, 3 * k], ['R', 2, 0, 7.5 * k], ['V', 2, 0, 6]],
        11: [['V', 1, 0, 18], ['R', 1, 2, 36], ['R', 2, 0, 68], ['R', 2, 0, 91]], 12: [['V', 1, 0, 9], ['R', 1, 2, 3.3 * k], ['R', 2, 0, 10 * k], ['R', 2, 0, 20 * k]],
        13: [['V', 1, 0, 100], ['R', 1, 2, 51 * k], ['R', 2, 0, 75 * k], ['R', 1, 0, 82 * k]], 14: [['V', 1, 0, 15], ['R', 1, 0, k], ['R', 1, 2, 2.2 * k], ['R', 2, 0, 1.8 * k]],
        15: [['V', 1, 0, 9], ['R', 1, 2, 470], ['R', 2, 0, 220], ['R', 1, 3, 3.6 * k], ['R', 3, 0, 4.7 * k]], 16: [['V', 1, 0, 12], ['R', 1, 2, k], ['R', 2, 0, 2 * k], ['R', 1, 3, 12 * k], ['R', 3, 0, 5.1 * k]],
        17: [['V', 1, 0, 10], ['R', 1, 0, 10 * k], ['R', 1, 2, 3 * k], ['R', 2, 0, 4 * k], ['R', 2, 0, 20 * k]], 18: [['V', 1, 0, 12], ['R', 1, 0, 36 * k], ['R', 1, 0, 36 * k], ['R', 1, 2, 30 * k], ['R', 2, 0, 48 * k], ['R', 2, 0, 48 * k]],
        19: [['V', 2, 0, 36], ['R', 1, 0, 11 * k], ['R', 1, 0, 9 * k], ['R', 1, 2, 3 * k], ['R', 2, 0, 9 * k], ['R', 2, 0, k]], 20: [['V', 2, 1, 9], ['R', 1, 2, 47 * k], ['R', 1, 0, 3.9 * k], ['R', 0, 2, 5.1 * k], ['R', 0, 2, 1.8 * k]],
        21: [['V', 1, 0, 20], ['R', 1, 2, 6.8 * k], ['R', 2, 0, 10 * k], ['R', 2, 3, 8.5 * k], ['R', 3, 0, 30 * k], ['R', 3, 4, 20 * k], ['R', 4, 0, 70 * k]],
        22: [['V', 1, 0, 16], ['R', 1, 2, 30 * k], ['R', 2, 0, 60 * k], ['R', 2, 3, 30 * k], ['R', 3, 0, 60 * k], ['R', 3, 4, 30 * k], ['R', 4, 0, 60 * k], ['R', 4, 5, 30 * k], ['R', 5, 0, 30 * k]],
        23: [['I', 0, 1, 2], ['R', 1, 2, 3], ['R', 2, 0, 10], ['R', 2, 0, 40]], 24: [['I', 1, 0, 0.5 * m], ['R', 1, 0, 100 * k], ['R', 1, 2, 60 * k], ['R', 2, 0, 240 * k]],
        25: [['I', 0, 1, 3 * m], ['R', 1, 0, 2 * k], ['R', 1, 2, 3 * k], ['R', 2, 0, 6 * k]], 26: [['I', 0, 1, 0.1], ['R', 1, 0, 200], ['R', 1, 0, 400], ['R', 1, 2, 100], ['R', 2, 0, 300]],
        27: [['I', 2, 0, 0.4 * m], ['R', 1, 0, 12 * k], ['R', 1, 0, 6 * k], ['R', 1, 0, 12 * k], ['R', 1, 2, 5 * k]], 28: [['I', 1, 0, 6 * m], ['R', 1, 0, 25 * k], ['R', 1, 0, 25 * k], ['R', 1, 2, 9 * k], ['R', 2, 0, 82 * k], ['R', 2, 0, 82 * k]],
        29: [['I', 0, 2, 40 * m], ['R', 1, 0, 5 * k], ['R', 1, 0, 10 * k], ['R', 1, 2, 30 * k], ['R', 2, 0, 10 * k], ['R', 2, 0, k]], 30: [['I', 0, 1, m], ['R', 1, 2, k], ['R', 2, 0, 2.2 * k], ['R', 1, 3, 18 * k], ['R', 3, 0, 5.1 * k]],
        31: [['I', 1, 0, 2 * m], ['R', 1, 0, 20 * k], ['R', 1, 2, 15 * k], ['R', 2, 0, 25 * k], ['R', 1, 0, 3.3 * k]],
        32: [['I', 0, 1, 8 * m], ['R', 1, 2, 2 * k], ['R', 2, 0, 4 * k], ['R', 2, 3, 2 * k], ['R', 3, 0, 4 * k], ['R', 3, 4, 2 * k], ['R', 4, 0, 4 * k], ['R', 4, 5, 2 * k], ['R', 5, 0, 2 * k]]
    };
    const S = n => dcSolve(N[n]), V = (n, a, b = 0) => { const s = S(n); return s.v(a) - s.v(b); };
    const I = (n, a, b, r) => Math.abs(V(n, a, b)) / r / m; // the size of a resistor's current, in mA
    const pa = (...r) => 1 / r.reduce((s, x) => s + 1 / x, 0); // parallel combination (the hand route)
    const req = list => 1 / dcSolve([['V', 1, 0, 1], ...list]).i(0); // resistance seen at terminals 1–0 by a test source
    const H = {
        reduce: 'Reduce the network step by step: combine any resistors strictly in series (add) or strictly in parallel (product over sum), then repeat.',
        strict: 'Two resistors are strictly in series if the same current must flow through both with nothing branching off between them; strictly in parallel if they share both nodes.',
        vdr: T`A voltage divider: $V_x = E\dfrac{R_x}{R_T}$.`, cdr: T`A current divider: $I_x = I\dfrac{R_{\text{other}}}{R_x + R_{\text{other}}}$ for two branches.`,
        node: T`Node voltages are measured to ground; $V_{ab} = V_a - V_b$.`, fixed: 'A voltage source connected straight to a node fixes that node’s voltage, whatever else is attached.',
        down: 'A current source pulling current out of a node drives it below ground.'
    };
    const IDEA = {
        eq: 'Any network of resistors between two terminals collapses to a single equivalent resistance, one series or parallel step at a time.',
        sp: 'Series-parallel analysis: collapse the network to find the source current, then expand it again, using dividers to recover each branch.',
        design: 'Design inside a network: work back from the required voltage or current to what the one adjustable resistor must carry.'
    };
    const mA = (l, v) => bnum(l, v, 'mA'), volts = (l, v) => bnum(l, v, 'V');
    const ident = (n, fig, series, parallel, extra) => ({n, title: 'Strictly in series, strictly in parallel', figs: [`5.6.${fig}`], text: `In the circuit of Figure 5.6.${fig}, which individual resistors are strictly in series and which are strictly in parallel? List the resistors by value, or type "none".`,
        parts: [bset('Strictly in series', series), bset('Strictly in parallel', parallel)], hints: [H.strict, 'A resistor in series with a whole combination is not strictly in series with any one resistor.'], steps: [extra],
        idea: 'Recognising strict series and parallel pairs is the first move in every series-parallel reduction.', verify: () => [null, null]});
    const eq = (n, fig, value, unit, list, how) => ({n, title: 'Equivalent resistance of a network', figs: [`5.6.${fig}`], text: `Determine the equivalent resistance of the network shown in Figure 5.6.${fig} (as an ohmmeter connected to the two terminals would read it).`,
        parts: [bnum('$R_{eq}$', value, unit)], hints: [H.reduce], steps: how, idea: IDEA.eq, verify: () => [req(list) / (unit === 'kΩ' ? k : 1)]});
    chapter('fiore-dc', {no: 5, title: 'Series-Parallel Resistive Circuits', url: FDC + '05:_Series-Parallel_Resistive_Circuits/5.6:_Exercises', topic: 'circuits', level: 1, from: '2026-12-03', minutes: '10–20 min', prereq: 'Series and parallel resistance; voltage and current dividers; Ohm’s law.', idea: IDEA.sp}, [
        ident(1, 1, [], ['10k', '30k'], 'The 10 kΩ and 30 kΩ share both nodes: strictly parallel. The 5 kΩ is in series with their combination, not with either one.'),
        ident(2, 2, [], ['5k', '20k'], 'Only the 5 kΩ and 20 kΩ share both nodes. The 7 kΩ is in series with their combination, and the 8 kΩ is in parallel with all of that.'),
        ident(3, 3, ['10k', '25k'], [], 'The 10 kΩ and 25 kΩ carry the same current: strictly series. The 70 kΩ is in parallel with the pair, not with either one.'),
        ident(4, 4, ['15k', '25k'], ['12k', '10k'], 'The 15 kΩ and 25 kΩ form a series pair; the 12 kΩ and 10 kΩ both sit directly across the terminals: strictly parallel.'),
        ident(5, 5, ['400', '500'], ['200', '300'], 'The 400 Ω and 500 Ω form a series pair; the 200 Ω and 300 Ω both sit directly across the terminals.'),
        ident(6, 6, [], ['200', '300'], 'The 200 Ω and 300 Ω share both nodes. The 400 Ω is in series with their combination; the 500 Ω is across the terminals, in parallel with all of that.'),
        {n: 7, title: 'Strictly in series, strictly in parallel', figs: ['5.6.7'], text: 'In the circuit of Figure 5.6.7, which individual resistors are strictly in series and which are strictly in parallel?', parts: [bset('In series with the 10 kΩ', ['2k']), bset('In series with the 1 kΩ', ['3k']), bset('Strictly in parallel', [])],
            hints: [H.strict], steps: ['Two series pairs: 10 kΩ with 2 kΩ, and 1 kΩ with 3 kΩ. The two pairs are in parallel with each other, but no single resistor is strictly in parallel with another.'], idea: 'Recognising strict series and parallel pairs is the first move in every series-parallel reduction.', verify: () => [null, null, null]},
        ident(8, 8, ['6k', '8k'], [], 'Only the 6 kΩ and 8 kΩ at the far end carry the same current. Every other resistor has a branch between it and its neighbours.'),
        eq(9, 1, 12.5, 'kΩ', [['R', 1, 2, 5 * k], ['R', 2, 0, 10 * k], ['R', 2, 0, 30 * k]], [T`$10 \parallel 30 = 7.5\,\text{k}\Omega$, plus $5\,\text{k}\Omega$: $12.5\,\text{k}\Omega$.`]),
        eq(10, 2, pa(8, 7 + pa(5, 20)), 'kΩ', [['R', 1, 0, 8 * k], ['R', 1, 2, 7 * k], ['R', 2, 0, 5 * k], ['R', 2, 0, 20 * k]], [T`$5 \parallel 20 = 4\,\text{k}\Omega$; plus $7$: $11\,\text{k}\Omega$.`, T`$8 \parallel 11 = 4.632\,\text{k}\Omega$.`]),
        eq(11, 3, pa(35, 70), 'kΩ', [['R', 1, 2, 10 * k], ['R', 2, 0, 25 * k], ['R', 1, 0, 70 * k]], [T`$10 + 25 = 35\,\text{k}\Omega$; $35 \parallel 70 = 23.33\,\text{k}\Omega$.`]),
        eq(12, 4, pa(12, 40, 10), 'kΩ', [['R', 1, 0, 12 * k], ['R', 1, 2, 15 * k], ['R', 2, 0, 25 * k], ['R', 1, 0, 10 * k]], [T`$15 + 25 = 40\,\text{k}\Omega$; $12 \parallel 40 \parallel 10 = 4.8\,\text{k}\Omega$.`]),
        eq(13, 5, pa(200, 300, 900), 'Ω', [['R', 1, 0, 200], ['R', 1, 0, 300], ['R', 1, 2, 400], ['R', 2, 0, 500]], [T`$400 + 500 = 900\,\Omega$; $200 \parallel 300 \parallel 900 = 105.9\,\Omega$.`]),
        eq(14, 6, pa(500, 400 + pa(200, 300)), 'Ω', [['R', 1, 0, 500], ['R', 1, 2, 400], ['R', 2, 0, 200], ['R', 2, 0, 300]], [T`$200 \parallel 300 = 120\,\Omega$; plus $400$: $520\,\Omega$.`, T`$520 \parallel 500 = 254.9\,\Omega$.`]),
        eq(15, 7, pa(12, 4), 'kΩ', [['R', 1, 2, 10 * k], ['R', 2, 0, 2 * k], ['R', 1, 3, k], ['R', 3, 0, 3 * k]], [T`$10 + 2 = 12\,\text{k}\Omega$ and $1 + 3 = 4\,\text{k}\Omega$; $12 \parallel 4 = 3\,\text{k}\Omega$.`]),
        eq(16, 8, 1 + pa(3, 2 + pa(4, 5 + pa(7, 14))), 'kΩ', [['R', 1, 2, k], ['R', 2, 0, 3 * k], ['R', 2, 3, 2 * k], ['R', 3, 0, 4 * k], ['R', 3, 4, 5 * k], ['R', 4, 0, 7 * k], ['R', 4, 5, 6 * k], ['R', 5, 0, 8 * k]], [T`From the far end: $6 + 8 = 14$; $14 \parallel 7 = 4.667$; $+5 = 9.667$; $\parallel 4 = 2.829$; $+2 = 4.829$; $\parallel 3 = 1.850$; $+1 = 2.850\,\text{k}\Omega$.`]),
        {n: 17, title: 'A divider with a parallel pair', figs: ['5.6.9'], text: T`For the circuit of Figure 5.6.9, find the voltages $V_a$, $V_b$ and $V_{ab}$.`, parts: [volts('$V_a$', 2), volts('$V_b$', 2 * pa(200, 100) / (33 + pa(200, 100))), volts('$V_{ab}$', 2 * 33 / (33 + pa(200, 100)))],
            hints: [H.fixed, H.vdr], steps: [T`$200 \parallel 100 = 66.67\,\Omega$; $V_a = 2\,\text{V}$ (the source).`, T`$V_b = 2\dfrac{66.67}{99.67} = 1.338\,\text{V}$, $V_{ab} = 0.662\,\text{V}$.`], verify: () => [V(9, 1), V(9, 2), V(9, 1, 2)]},
        {n: 18, title: 'Currents with a parallel pair', figs: ['5.6.9'], text: 'For the circuit of Figure 5.6.9, find the current through each resistor.', parts: [mA('$I_{33}$', 2 / (33 + pa(200, 100)) * 1e3), mA('$I_{200}$', 2 * pa(200, 100) / (33 + pa(200, 100)) / 200 * 1e3), mA('$I_{100}$', 2 * pa(200, 100) / (33 + pa(200, 100)) / 100 * 1e3)],
            hints: [H.reduce, H.cdr], steps: [T`$R_T = 99.67\,\Omega$, $I_{33} = 2/99.67 = 20.07\,\text{mA}$.`, T`$V_b = 1.338\,\text{V}$: $I_{200} = 6.69\,\text{mA}$, $I_{100} = 13.38\,\text{mA}$.`], verify: () => [I(9, 1, 2, 33), I(9, 2, 0, 200), I(9, 2, 0, 100)]},
        {n: 19, title: 'A source fixing the middle node', figs: ['5.6.10'], text: 'For the circuit of Figure 5.6.10, find the current through each resistor.', parts: [mA('$I_{12k}$', 0.4), mA('$I_{3k}$', 0.4), mA('$I_{7.5k}$', 0.8)],
            hints: [H.fixed], steps: [T`The 6 V source holds $b$ at $6\,\text{V}$. The 12 kΩ and 3 kΩ form a 15 kΩ path from $b$ to ground: $0.4\,\text{mA}$.`, T`The 7.5 kΩ sees $6\,\text{V}$ directly: $0.8\,\text{mA}$.`], verify: () => [I(10, 1, 0, 12 * k), I(10, 1, 2, 3 * k), I(10, 2, 0, 7.5 * k)]},
        {n: 20, title: 'Node voltages with a fixed node', figs: ['5.6.10'], text: T`For the circuit of Figure 5.6.10, find the voltages $V_a$, $V_b$ and $V_{ab}$.`, parts: [volts('$V_a$', 4.8), volts('$V_b$', 6), volts('$V_{ab}$', -1.2)],
            hints: [H.fixed, H.vdr], steps: [T`$V_b = 6\,\text{V}$; $V_a = 6\dfrac{12}{15} = 4.8\,\text{V}$; $V_{ab} = -1.2\,\text{V}$.`], verify: () => [V(10, 1), V(10, 2), V(10, 1, 2)]},
        {n: 21, title: 'An 18 V divider', figs: ['5.6.11'], text: T`For the circuit of Figure 5.6.11, find the voltages $V_a$, $V_b$ and $V_{ab}$.`, parts: [volts('$V_a$', 18), volts('$V_b$', 18 * pa(68, 91) / (36 + pa(68, 91))), volts('$V_{ab}$', 18 * 36 / (36 + pa(68, 91)))],
            hints: [H.fixed, H.vdr], steps: [T`$68 \parallel 91 = 38.92\,\Omega$.`, T`$V_b = 18\dfrac{38.92}{74.92} = 9.35\,\text{V}$, $V_{ab} = 8.65\,\text{V}$.`], verify: () => [V(11, 1), V(11, 2), V(11, 1, 2)]},
        {n: 22, title: 'Currents in the 18 V divider', figs: ['5.6.11'], text: 'For the circuit of Figure 5.6.11, find the current through each resistor.', parts: [mA('$I_{36}$', 18 / (36 + pa(68, 91)) * 1e3), mA('$I_{68}$', 18 * pa(68, 91) / (36 + pa(68, 91)) / 68 * 1e3), mA('$I_{91}$', 18 * pa(68, 91) / (36 + pa(68, 91)) / 91 * 1e3)],
            hints: [H.reduce, H.cdr], steps: [T`$I_{36} = 18/74.92 = 240.3\,\text{mA}$.`, T`$V_b = 9.35\,\text{V}$: $I_{68} = 137.5\,\text{mA}$, $I_{91} = 102.8\,\text{mA}$.`], verify: () => [I(11, 1, 2, 36), I(11, 2, 0, 68), I(11, 2, 0, 91)]},
        {n: 23, title: 'Currents in a 9 V divider', figs: ['5.6.12'], text: 'For the circuit of Figure 5.6.12, find the current through each resistor.', parts: [mA('$I_{3.3k}$', 9 / (3.3 + pa(10, 20))), mA('$I_{10k}$', 9 * pa(10, 20) / (3.3 + pa(10, 20)) / 10), mA('$I_{20k}$', 9 * pa(10, 20) / (3.3 + pa(10, 20)) / 20)],
            hints: [H.reduce, H.cdr], steps: [T`$10 \parallel 20 = 6.667\,\text{k}\Omega$, $R_T = 9.967\,\text{k}\Omega$, $I = 0.903\,\text{mA}$.`, T`Split two to one: $I_{10k} = 0.602\,\text{mA}$, $I_{20k} = 0.301\,\text{mA}$.`], verify: () => [I(12, 1, 2, 3.3 * k), I(12, 2, 0, 10 * k), I(12, 2, 0, 20 * k)]},
        {n: 24, title: 'Node voltages in a 9 V divider', figs: ['5.6.12'], text: T`For the circuit of Figure 5.6.12, find the voltages $V_a$, $V_b$ and $V_{ab}$.`, parts: [volts('$V_a$', 9), volts('$V_b$', 9 * pa(10, 20) / (3.3 + pa(10, 20))), volts('$V_{ab}$', 9 * 3.3 / (3.3 + pa(10, 20)))],
            hints: [H.vdr], steps: [T`$V_b = 9\dfrac{6.667}{9.967} = 6.02\,\text{V}$, $V_{ab} = 2.98\,\text{V}$.`], verify: () => [V(12, 1), V(12, 2), V(12, 1, 2)]},
        {n: 25, title: 'Two branches on 100 V', figs: ['5.6.13'], text: T`In the circuit of Figure 5.6.13, find the voltages $V_a$, $V_b$ and $V_{ab}$.`, parts: [volts('$V_a$', 100), volts('$V_b$', 100 * 75 / 126), volts('$V_{ab}$', 100 * 51 / 126)],
            hints: [H.fixed, 'The 82 kΩ branch does not affect the other branch: both sit across the source.'], steps: [T`$V_b = 100\dfrac{75}{126} = 59.52\,\text{V}$, $V_{ab} = 40.48\,\text{V}$.`], verify: () => [V(13, 1), V(13, 2), V(13, 1, 2)]},
        {n: 26, title: 'Branch currents on 100 V', figs: ['5.6.13'], text: 'In the circuit of Figure 5.6.13, find the current through each resistor.', parts: [mA('$I_{51k}$', 100 / 126), mA('$I_{75k}$', 100 / 126), mA('$I_{82k}$', 100 / 82)],
            hints: [H.fixed], steps: [T`The 51 kΩ and 75 kΩ carry $100/126\,\text{k} = 0.794\,\text{mA}$; the 82 kΩ carries $1.220\,\text{mA}$.`], verify: () => [I(13, 1, 2, 51 * k), I(13, 2, 0, 75 * k), I(13, 1, 0, 82 * k)]},
        {n: 27, title: 'Branch currents on 15 V', figs: ['5.6.14'], text: 'In the circuit of Figure 5.6.14, find the current through each resistor.', parts: [mA('$I_{1k}$', 15), mA('$I_{2.2k}$', 3.75), mA('$I_{1.8k}$', 3.75)],
            hints: [H.fixed], steps: [T`The 1 kΩ sees 15 V: $15\,\text{mA}$. The other branch is $4\,\text{k}\Omega$: $3.75\,\text{mA}$ through both resistors.`], verify: () => [I(14, 1, 0, k), I(14, 1, 2, 2.2 * k), I(14, 2, 0, 1.8 * k)]},
        {n: 28, title: 'Node voltages on 15 V', figs: ['5.6.14'], text: T`In the circuit of Figure 5.6.14, find the voltages $V_a$, $V_b$ and $V_{ab}$.`, parts: [volts('$V_a$', 15), volts('$V_b$', 6.75), volts('$V_{ab}$', 8.25)],
            hints: [H.vdr], steps: [T`$V_b = 15\dfrac{1.8}{4} = 6.75\,\text{V}$; $V_{ab} = 8.25\,\text{V}$.`], verify: () => [V(14, 1), V(14, 2), V(14, 1, 2)]},
        {n: 29, title: 'Two dividers side by side', figs: ['5.6.15'], text: T`For the circuit of Figure 5.6.15, find the voltages $V_b$, $V_c$ and $V_{cb}$.`, parts: [volts('$V_b$', 9 * 220 / 690), volts('$V_c$', 9 * 4.7 / 8.3), volts('$V_{cb}$', 9 * 4.7 / 8.3 - 9 * 220 / 690)],
            hints: [H.vdr], steps: [T`$V_b = 9\dfrac{220}{690} = 2.870\,\text{V}$, $V_c = 9\dfrac{4.7}{8.3} = 5.096\,\text{V}$.`, T`$V_{cb} = 2.227\,\text{V}$.`], verify: () => [V(15, 2), V(15, 3), V(15, 3, 2)]},
        {n: 30, title: 'Currents in two dividers', figs: ['5.6.15'], text: 'For the circuit of Figure 5.6.15, find the current through the 470 Ω and 3.6 kΩ resistors, and the source current.', parts: [mA('$I_{470}$', 9 / 0.69), mA('$I_{3.6k}$', 9 / 8.3), mA('$I_{\\text{source}}$', 9 / 0.69 + 9 / 8.3)],
            hints: [H.fixed], steps: [T`$I_{470} = 9/690 = 13.04\,\text{mA}$, $I_{3.6k} = 9/8.3\,\text{k} = 1.084\,\text{mA}$; the source supplies both: $14.13\,\text{mA}$.`], verify: () => [I(15, 1, 2, 470), I(15, 1, 3, 3.6 * k), S(15).i(0) / m]},
        {n: 31, title: 'Currents in a 12 V pair of dividers', figs: ['5.6.16'], text: 'For the circuit of Figure 5.6.16, find the current through the 2 kΩ and 5.1 kΩ resistors, and the source current.', parts: [mA('$I_{2k}$', 4), mA('$I_{5.1k}$', 12 / 17.1), mA('$I_{\\text{source}}$', 4 + 12 / 17.1)],
            hints: [H.fixed], steps: [T`$I_{2k} = 12/3\,\text{k} = 4\,\text{mA}$, $I_{5.1k} = 12/17.1\,\text{k} = 0.702\,\text{mA}$; together $4.702\,\text{mA}$.`], verify: () => [I(16, 2, 0, 2 * k), I(16, 3, 0, 5.1 * k), S(16).i(0) / m]},
        {n: 32, title: 'Node voltages in the 12 V pair', figs: ['5.6.16'], text: T`For the circuit of Figure 5.6.16, find the voltages $V_c$, $V_b$, $V_{bc}$ and $V_{ab}$.`, parts: [volts('$V_c$', 12 * 5.1 / 17.1), volts('$V_b$', 8), volts('$V_{bc}$', 8 - 12 * 5.1 / 17.1), volts('$V_{ab}$', 4)],
            hints: [H.vdr], steps: [T`$V_b = 12\dfrac{2}{3} = 8\,\text{V}$, $V_c = 12\dfrac{5.1}{17.1} = 3.579\,\text{V}$.`, T`$V_{bc} = 4.421\,\text{V}$, $V_{ab} = 4\,\text{V}$.`], verify: () => [V(16, 3), V(16, 2), V(16, 2, 3), V(16, 1, 2)]},
        {n: 33, title: 'A divider beside the source', figs: ['5.6.17'], text: T`For the circuit of Figure 5.6.17, find the voltages $V_a$ and $V_b$.`, parts: [volts('$V_a$', 10), volts('$V_b$', 10 * pa(4, 20) / (3 + pa(4, 20)))],
            hints: [H.fixed, H.vdr], steps: [T`$V_a = 10\,\text{V}$. $4 \parallel 20 = 3.333\,\text{k}\Omega$, so $V_b = 10\dfrac{3.333}{6.333} = 5.263\,\text{V}$.`], verify: () => [V(17, 1), V(17, 2)]},
        {n: 34, title: 'Currents beside the source', figs: ['5.6.17'], text: 'For the circuit of Figure 5.6.17, find the current through the 10 kΩ and 4 kΩ resistors, and the source current.', parts: [mA('$I_{10k}$', 1), mA('$I_{4k}$', 10 * pa(4, 20) / (3 + pa(4, 20)) / 4), mA('$I_{\\text{source}}$', 1 + 10 / (3 + pa(4, 20)))],
            hints: [H.fixed, 'The source supplies every branch.'], steps: [T`$I_{10k} = 1\,\text{mA}$; $I_{4k} = 5.263/4 = 1.316\,\text{mA}$.`, T`The right branch draws $10/6.333 = 1.579\,\text{mA}$; source: $2.579\,\text{mA}$.`], verify: () => [I(17, 1, 0, 10 * k), I(17, 2, 0, 4 * k), S(17).i(0) / m]},
        {n: 35, title: 'A symmetric-looking network', figs: ['5.6.18'], text: 'For the circuit of Figure 5.6.18, find the current through the 30 kΩ and the left-most 36 kΩ resistors, and the source current.', parts: [mA('$I_{30k}$', 12 * 30 / 54 / 30), mA('$I_{36k}$', 12 / 36), mA('$I_{\\text{source}}$', 2 * 12 / 36 + 12 / 54)],
            hints: [H.fixed, H.reduce], steps: [T`Each 36 kΩ sees 12 V: $0.333\,\text{mA}$.`, T`The right branch is $30 + 24 = 54\,\text{k}\Omega$: $0.222\,\text{mA}$; source $0.889\,\text{mA}$.`], verify: () => [I(18, 1, 2, 30 * k), I(18, 1, 0, 36 * k), S(18).i(0) / m]},
        {n: 36, title: 'Node voltages in the network', figs: ['5.6.18'], text: T`For the circuit of Figure 5.6.18, find the voltages $V_a$, $V_b$ and $V_{ab}$.`, parts: [volts('$V_a$', 12), volts('$V_b$', 12 * 24 / 54), volts('$V_{ab}$', 12 * 30 / 54)],
            hints: [H.vdr], steps: [T`$48 \parallel 48 = 24\,\text{k}\Omega$: $V_b = 12\dfrac{24}{54} = 5.333\,\text{V}$, $V_{ab} = 6.667\,\text{V}$.`], verify: () => [V(18, 1), V(18, 2), V(18, 1, 2)]},
        {n: 37, title: 'Equal resistors, equal currents?', figs: ['5.6.18'], text: 'In the circuit of Figure 5.6.18, must the currents through the two 36 kΩ resistors be the same?', parts: [btext('Same? (yes or no)', 'yes')],
            hints: ['What voltage does each one see?'], steps: ['Yes: both connect directly across the 12 V source, and they have the same resistance.'], idea: 'Equal resistors in parallel always share current equally.', verify: () => [null]},
        {n: 38, title: 'Equal currents on both sides?', figs: ['5.6.18'], text: 'In the circuit of Figure 5.6.18, must the currents through the two 48 kΩ resistors be the same? Must they equal the currents through the 36 kΩ resistors?', parts: [btext('The two 48 kΩ equal? (yes or no)', 'yes'), btext('Equal to the 36 kΩ currents? (yes or no)', 'no')],
            hints: ['Compare the voltage across each pair.'], steps: [T`The 48 kΩ pair share $V_b = 5.33\,\text{V}$: equal currents, $0.111\,\text{mA}$ each.`, T`The 36 kΩ see $12\,\text{V}$: $0.333\,\text{mA}$. Different voltages, different currents.`], idea: 'Equal resistors share current equally only when they see the same voltage.', verify: () => [null, null]},
        {n: 39, title: 'A source at the second node', figs: ['5.6.19'], text: T`For the circuit of Figure 5.6.19, find the voltages $V_a$, $V_b$ and $V_{ab}$.`, parts: [volts('$V_a$', 36 * pa(11, 9) / (3 + pa(11, 9))), volts('$V_b$', 36), volts('$V_{ab}$', -36 * 3 / (3 + pa(11, 9)))],
            hints: [H.fixed, H.vdr], steps: [T`The 36 V source fixes $V_b$. $11 \parallel 9 = 4.95\,\text{k}\Omega$.`, T`$V_a = 36\dfrac{4.95}{7.95} = 22.42\,\text{V}$; $V_{ab} = -13.58\,\text{V}$.`], verify: () => [V(19, 1), V(19, 2), V(19, 1, 2)]},
        {n: 40, title: 'Currents around the source', figs: ['5.6.19'], text: 'For the circuit of Figure 5.6.19, find the current through the 3 kΩ, the 11 kΩ, the left 9 kΩ and the right 9 kΩ resistors.', parts: [mA('$I_{3k}$', 36 / (3 + pa(11, 9))), mA('$I_{11k}$', 36 * pa(11, 9) / (3 + pa(11, 9)) / 11), mA('Left $9\\,\\text{k}\\Omega$', 36 * pa(11, 9) / (3 + pa(11, 9)) / 9), mA('Right $9\\,\\text{k}\\Omega$', 4)],
            hints: [H.fixed], steps: [T`$I_{3k} = 36/7.95\,\text{k} = 4.528\,\text{mA}$, splitting into $2.038\,\text{mA}$ (11 kΩ) and $2.491\,\text{mA}$ (9 kΩ).`, T`The right 9 kΩ sees 36 V: $4\,\text{mA}$.`], verify: () => [I(19, 1, 2, 3 * k), I(19, 1, 0, 11 * k), I(19, 1, 0, 9 * k), I(19, 2, 0, 9 * k)]},
        {n: 41, title: 'A battery across a network', figs: ['5.6.20'], text: 'Given the circuit of Figure 5.6.20, find the current through the 47 kΩ, 5.1 kΩ and 3.9 kΩ resistors.', parts: [mA('$I_{47k}$', 9 / 47), mA('$I_{5.1k}$', 9 / (3.9 + pa(5.1, 1.8)) * pa(5.1, 1.8) / 5.1), mA('$I_{3.9k}$', 9 / (3.9 + pa(5.1, 1.8)))],
            hints: ['Find which resistors the battery drives in series and which in parallel: trace from one terminal to the other.', H.reduce], steps: [T`The 47 kΩ sits across the 9 V: $0.191\,\text{mA}$.`, T`The other path runs $b \to (5.1 \parallel 1.8) \to$ ground $\to 3.9\,\text{k}\Omega \to a$: $9/5.230\,\text{k} = 1.721\,\text{mA}$ through the 3.9 kΩ; the 5.1 kΩ takes $0.449\,\text{mA}$ of it.`], verify: () => [I(20, 1, 2, 47 * k), I(20, 0, 2, 5.1 * k), I(20, 1, 0, 3.9 * k)]},
        {n: 42, title: 'Node voltages around the battery', figs: ['5.6.20'], text: T`Given the circuit of Figure 5.6.20, find the voltages $V_a$, $V_b$ and $V_{ab}$.`, parts: [volts('$V_a$', -9 * 3.9 / (3.9 + pa(5.1, 1.8))), volts('$V_b$', 9 * pa(5.1, 1.8) / (3.9 + pa(5.1, 1.8))), volts('$V_{ab}$', -9)],
            hints: [T`The battery's positive end is at $b$, so $V_{ab} = -9\,\text{V}$.`, H.vdr], steps: [T`Current flows from $b$ through $5.1 \parallel 1.8 = 1.330\,\text{k}\Omega$ to ground: $V_b = 1.721 \times 1.330 = 2.289\,\text{V}$.`, T`It continues through the 3.9 kΩ to $a$: $V_a = -6.711\,\text{V}$. Check: $V_{ab} = -9\,\text{V}$.`], verify: () => [V(20, 1), V(20, 2), V(20, 1, 2)]},
        {n: 43, title: 'Down a three-section ladder', figs: ['5.6.21'], text: T`For the circuit of Figure 5.6.21, find the voltages $V_b$, $V_c$ and $V_d$.`, parts: [volts('$V_b$', 20 * pa(10, 8.5 + pa(30, 90)) / (6.8 + pa(10, 8.5 + pa(30, 90)))), volts('$V_c$', 20 * pa(10, 8.5 + pa(30, 90)) / (6.8 + pa(10, 8.5 + pa(30, 90))) * pa(30, 90) / (8.5 + pa(30, 90))), volts('$V_d$', 20 * pa(10, 8.5 + pa(30, 90)) / (6.8 + pa(10, 8.5 + pa(30, 90))) * pa(30, 90) / (8.5 + pa(30, 90)) * 70 / 90)],
            hints: [H.reduce, 'Collapse from the far end, then divide back down: each node is a divider of the one before.'], steps: [T`From the end: $20 + 70 = 90$; $90 \parallel 30 = 22.5$; $+8.5 = 31$; $31 \parallel 10 = 7.561\,\text{k}\Omega$.`, T`$V_b = 20\dfrac{7.561}{14.361} = 10.53\,\text{V}$, $V_c = V_b\dfrac{22.5}{31} = 7.643\,\text{V}$, $V_d = V_c\dfrac{70}{90} = 5.944\,\text{V}$.`], verify: () => [V(21, 2), V(21, 3), V(21, 4)]},
        {n: 44, title: 'Currents down the ladder', figs: ['5.6.21'], text: 'For the circuit of Figure 5.6.21, find the current through the 6.8 kΩ, 8.5 kΩ and 20 kΩ resistors.', parts: [mA('$I_{6.8k}$', 20 / (6.8 + pa(10, 8.5 + pa(30, 90)))), mA('$I_{8.5k}$', 20 * pa(10, 8.5 + pa(30, 90)) / (6.8 + pa(10, 8.5 + pa(30, 90))) / (8.5 + pa(30, 90))), mA('$I_{20k}$', 20 * pa(10, 8.5 + pa(30, 90)) / (6.8 + pa(10, 8.5 + pa(30, 90))) * pa(30, 90) / (8.5 + pa(30, 90)) / 90)],
            hints: [H.reduce], steps: [T`$I_{6.8k} = 20/14.361 = 1.393\,\text{mA}$.`, T`$I_{8.5k} = V_b/31 = 0.340\,\text{mA}$, $I_{20k} = V_c/90 = 0.0849\,\text{mA}$.`], verify: () => [I(21, 1, 2, 6.8 * k), I(21, 2, 3, 8.5 * k), I(21, 3, 4, 20 * k)]},
        {n: 45, title: 'An R-2R ladder: currents', figs: ['5.6.22'], text: 'The circuit of Figure 5.6.22 is called an R-2R ladder. Find the current through each of the 60 kΩ resistors (from left to right).', parts: [mA('At b', 8 / 60), mA('At c', 4 / 60), mA('At d', 2 / 60)],
            hints: ['From any node, looking right, the ladder is 60 kΩ, in parallel with the 60 kΩ to ground: 30 kΩ.'], steps: [T`Every node sees $30\,\text{k}\Omega$ to its right, so each 30 kΩ series resistor halves the voltage: $V_b = 8$, $V_c = 4$, $V_d = 2\,\text{V}$.`, T`Currents: $0.133$, $0.0667$, $0.0333\,\text{mA}$.`], idea: 'An R-2R ladder halves the voltage at every node: the basis of many digital-to-analogue converters.', verify: () => [I(22, 2, 0, 60 * k), I(22, 3, 0, 60 * k), I(22, 4, 0, 60 * k)]},
        {n: 46, title: 'An R-2R ladder: node voltages', figs: ['5.6.22'], text: T`Given the circuit of Figure 5.6.22, find the voltages $V_b$, $V_c$, $V_d$ and $V_e$. What is special about them?`, parts: [volts('$V_b$', 8), volts('$V_c$', 4), volts('$V_d$', 2), volts('$V_e$', 1)],
            hints: ['Look at the resistance to the right of each node.'], steps: [T`$V_b = 8$, $V_c = 4$, $V_d = 2$, $V_e = 1\,\text{V}$: each node is exactly half the one before.`], idea: 'An R-2R ladder halves the voltage at every node: the basis of many digital-to-analogue converters.', verify: () => [V(22, 2), V(22, 3), V(22, 4), V(22, 5)]},
        {n: 47, title: 'A current source into a divider', figs: ['5.6.23'], text: T`For the circuit of Figure 5.6.23, find the voltages $V_a$, $V_b$ and $V_{ab}$.`, parts: [volts('$V_a$', 22), volts('$V_b$', 16), volts('$V_{ab}$', 6)],
            hints: ['A current source pushes its current through whatever is in series with it.'], steps: [T`All 2 A flows through the 3 Ω, then into $10 \parallel 40 = 8\,\Omega$: $V_b = 16\,\text{V}$.`, T`$V_{ab} = 2 \times 3 = 6\,\text{V}$, $V_a = 22\,\text{V}$.`], verify: () => [V(23, 1), V(23, 2), V(23, 1, 2)]},
        {n: 48, title: 'Currents from a current source', figs: ['5.6.23'], text: 'For the circuit of Figure 5.6.23, find the current through each resistor.', parts: [bnum('$I_{3}$', 2, 'A'), bnum('$I_{10}$', 1.6, 'A'), bnum('$I_{40}$', 0.4, 'A')],
            hints: [H.cdr], steps: [T`$I_3 = 2\,\text{A}$; it splits $1.6\,\text{A}$ and $0.4\,\text{A}$ (four to one).`], verify: () => [I(23, 1, 2, 3) * m, I(23, 2, 0, 10) * m, I(23, 2, 0, 40) * m]},
        {n: 49, title: 'A current source pulling down', figs: ['5.6.24'], text: 'For the circuit of Figure 5.6.24, find the current through each resistor.', parts: [mA('$I_{100k}$', 0.375), mA('$I_{60k}$', 0.125), mA('$I_{240k}$', 0.125)],
            hints: [H.down, H.cdr], steps: [T`The source sees $100 \parallel 300 = 75\,\text{k}\Omega$: $|V_a| = 37.5\,\text{V}$.`, T`$I_{100k} = 0.375\,\text{mA}$; the other path ($300\,\text{k}\Omega$) carries $0.125\,\text{mA}$.`], verify: () => [I(24, 1, 0, 100 * k), I(24, 1, 2, 60 * k), I(24, 2, 0, 240 * k)]},
        {n: 50, title: 'Negative node voltages', figs: ['5.6.24'], text: T`For the circuit of Figure 5.6.24, find the voltages $V_a$, $V_b$ and $V_{ab}$.`, parts: [volts('$V_a$', -37.5), volts('$V_b$', -30), volts('$V_{ab}$', -7.5)],
            hints: [H.down, H.vdr], steps: [T`$V_a = -0.5\,\text{mA} \times 75\,\text{k}\Omega = -37.5\,\text{V}$.`, T`$V_b = -37.5\dfrac{240}{300} = -30\,\text{V}$; $V_{ab} = -7.5\,\text{V}$.`], verify: () => [V(24, 1), V(24, 2), V(24, 1, 2)]},
        {n: 51, title: 'A 3 mA source, three resistors', figs: ['5.6.25'], text: T`Given the circuit of Figure 5.6.25, find the voltages $V_a$, $V_b$ and $V_{ab}$.`, parts: [volts('$V_a$', 3 * pa(2, 9)), volts('$V_b$', 3 * pa(2, 9) * 6 / 9), volts('$V_{ab}$', 3 * pa(2, 9) * 3 / 9)],
            hints: [H.reduce, H.vdr], steps: [T`$2 \parallel (3 + 6) = 1.636\,\text{k}\Omega$, so $V_a = 4.909\,\text{V}$.`, T`$V_b = 4.909\dfrac{6}{9} = 3.273\,\text{V}$, $V_{ab} = 1.636\,\text{V}$.`], verify: () => [V(25, 1), V(25, 2), V(25, 1, 2)]},
        {n: 52, title: 'Currents from the 3 mA source', figs: ['5.6.25'], text: 'Given the circuit of Figure 5.6.25, find the current through each resistor.', parts: [mA('$I_{2k}$', 3 * 9 / 11), mA('$I_{3k}$', 3 * 2 / 11), mA('$I_{6k}$', 3 * 2 / 11)],
            hints: [H.cdr], steps: [T`Current divider between $2\,\text{k}\Omega$ and $9\,\text{k}\Omega$: $I_{2k} = 3\dfrac{9}{11} = 2.455\,\text{mA}$, the other path $0.545\,\text{mA}$.`], verify: () => [I(25, 1, 0, 2 * k), I(25, 1, 2, 3 * k), I(25, 2, 0, 6 * k)]},
        {n: 53, title: 'A tenth of an amp into four resistors', figs: ['5.6.26'], text: 'For the circuit of Figure 5.6.26, find the current through the 200 Ω, 400 Ω and 100 Ω resistors.', parts: [mA('$I_{200}$', 50), mA('$I_{400}$', 25), mA('$I_{100}$', 25)],
            hints: [H.reduce], steps: [T`$100 + 300 = 400\,\Omega$; $200 \parallel 400 \parallel 400 = 100\,\Omega$; $V_a = 10\,\text{V}$.`, T`$I_{200} = 50$, $I_{400} = 25$, $I_{100} = 25\,\text{mA}$.`], verify: () => [I(26, 1, 0, 200), I(26, 1, 0, 400), I(26, 1, 2, 100)]},
        {n: 54, title: 'Node voltages from 0.1 A', figs: ['5.6.26'], text: T`For the circuit of Figure 5.6.26, find the voltages $V_a$, $V_b$ and $V_{ab}$.`, parts: [volts('$V_a$', 10), volts('$V_b$', 7.5), volts('$V_{ab}$', 2.5)],
            hints: [H.vdr], steps: [T`$V_a = 10\,\text{V}$; $V_b = 10\dfrac{300}{400} = 7.5\,\text{V}$; $V_{ab} = 2.5\,\text{V}$.`], verify: () => [V(26, 1), V(26, 2), V(26, 1, 2)]},
        {n: 55, title: 'A current source at the far end', figs: ['5.6.27'], text: T`Given the circuit of Figure 5.6.27, find the voltages $V_a$, $V_b$ and $V_{ab}$.`, parts: [volts('$V_a$', -1.2), volts('$V_b$', -3.2), volts('$V_{ab}$', 2)],
            hints: [H.down, 'The source’s 0.4 mA must come up through the three left resistors and across the 5 kΩ.'], steps: [T`$12 \parallel 6 \parallel 12 = 3\,\text{k}\Omega$: $V_a = -0.4\,\text{mA} \times 3\,\text{k}\Omega = -1.2\,\text{V}$.`, T`$V_{ab} = 0.4\,\text{mA} \times 5\,\text{k}\Omega = 2\,\text{V}$, so $V_b = -3.2\,\text{V}$.`], verify: () => [V(27, 1), V(27, 2), V(27, 1, 2)]},
        {n: 56, title: 'Currents with a far-end source', figs: ['5.6.27'], text: 'Given the circuit of Figure 5.6.27, find the current through the 5 kΩ and 6 kΩ resistors.', parts: [mA('$I_{5k}$', 0.4), mA('$I_{6k}$', 0.2)],
            hints: [H.cdr], steps: [T`All 0.4 mA crosses the 5 kΩ. The 6 kΩ has half the conductance of the three: $0.2\,\text{mA}$.`], verify: () => [I(27, 1, 2, 5 * k), I(27, 1, 0, 6 * k)]},
        {n: 57, title: 'Pairs of equal resistors', figs: ['5.6.28'], text: 'For the circuit of Figure 5.6.28, find the current through the 9 kΩ and the right-most 82 kΩ resistors.', parts: [mA('$I_{9k}$', 6 * 12.5 / 62.5), mA('$I_{82k}$', 6 * 12.5 / 62.5 / 2)],
            hints: [H.cdr, H.down], steps: [T`Left pair: $12.5\,\text{k}\Omega$; right path: $9 + 41 = 50\,\text{k}\Omega$. The right path gets $6\dfrac{12.5}{62.5} = 1.2\,\text{mA}$.`, T`It splits equally: $0.6\,\text{mA}$ in each 82 kΩ.`], verify: () => [I(28, 1, 2, 9 * k), I(28, 2, 0, 82 * k)]},
        {n: 58, title: 'Node voltages, pairs of resistors', figs: ['5.6.28'], text: T`For the circuit of Figure 5.6.28, find the voltages $V_a$, $V_b$ and $V_{ab}$.`, parts: [volts('$V_a$', -60), volts('$V_b$', -49.2), volts('$V_{ab}$', -10.8)],
            hints: [H.down, H.vdr], steps: [T`$12.5 \parallel 50 = 10\,\text{k}\Omega$: $V_a = -60\,\text{V}$.`, T`$V_b = -60\dfrac{41}{50} = -49.2\,\text{V}$; $V_{ab} = -10.8\,\text{V}$.`], verify: () => [V(28, 1), V(28, 2), V(28, 1, 2)]},
        {n: 59, title: 'Must the 82 kΩ currents match?', figs: ['5.6.28'], text: 'Must the currents through the two 82 kΩ resistors in Figure 5.6.28 be identical?', parts: [btext('Identical? (yes or no)', 'yes')],
            hints: ['What do they share?'], steps: ['Yes: they connect between the same two nodes (b and ground) and have the same resistance. (The book refers to "the circuit of 4.8.6" here; the 82 kΩ resistors are in Figure 5.6.28.)'], idea: 'Equal resistors in parallel always share current equally.', verify: () => [null]},
        {n: 60, title: 'Must the 25 kΩ currents match?', figs: ['5.6.28'], text: 'Must the currents through the two 25 kΩ resistors in Figure 5.6.28 be identical? Must they equal the currents through the 82 kΩ resistors?', parts: [btext('The 25 kΩ equal? (yes or no)', 'yes'), btext('Equal to the 82 kΩ currents? (yes or no)', 'no')],
            hints: ['Compare the voltage across each pair, and their resistances.'], steps: [T`The 25 kΩ pair share $V_a$: equal currents, $2.4\,\text{mA}$ each.`, T`The 82 kΩ resistors see a different voltage and resistance: $0.6\,\text{mA}$ each.`], idea: 'Equal resistors share current equally only when they see the same voltage.', verify: () => [null, null]},
        {n: 61, title: 'A 40 mA source in the middle', figs: ['5.6.29'], text: T`For the circuit of Figure 5.6.29, find the voltages $V_a$, $V_b$ and $V_{ab}$.`, parts: [volts('$V_a$', 40 * pa(pa(10, 1), 30 + pa(5, 10)) * pa(5, 10) / (30 + pa(5, 10))), volts('$V_b$', 40 * pa(pa(10, 1), 30 + pa(5, 10))), volts('$V_{ab}$', -40 * pa(pa(10, 1), 30 + pa(5, 10)) * 30 / (30 + pa(5, 10)))],
            hints: [H.reduce, 'The source feeds node b: look at everything connected to b.'], steps: [T`From $b$: $10 \parallel 1 = 0.909\,\text{k}\Omega$, and $30 + (5 \parallel 10) = 33.33\,\text{k}\Omega$; together $0.885\,\text{k}\Omega$, so $V_b = 40 \times 0.885 = 35.40\,\text{V}$.`, T`$V_a = 35.40\dfrac{3.333}{33.33} = 3.540\,\text{V}$; $V_{ab} = -31.86\,\text{V}$.`], verify: () => [V(29, 1), V(29, 2), V(29, 1, 2)]},
        {n: 62, title: 'Currents from the middle source', figs: ['5.6.29'], text: 'For the circuit of Figure 5.6.29, find the current through the 30 kΩ, 5 kΩ and 1 kΩ resistors.', parts: [mA('$I_{30k}$', 40 * pa(pa(10, 1), 30 + pa(5, 10)) / (30 + pa(5, 10))), mA('$I_{5k}$', 40 * pa(pa(10, 1), 30 + pa(5, 10)) * pa(5, 10) / (30 + pa(5, 10)) / 5), mA('$I_{1k}$', 40 * pa(pa(10, 1), 30 + pa(5, 10)))],
            hints: [H.reduce], steps: [T`$I_{30k} = 35.40/33.33 = 1.062\,\text{mA}$; $I_{5k} = 3.540/5 = 0.708\,\text{mA}$; $I_{1k} = 35.40\,\text{mA}$.`], verify: () => [I(29, 1, 2, 30 * k), I(29, 1, 0, 5 * k), I(29, 2, 0, k)]},
        {n: 63, title: 'Two dividers on a current source', figs: ['5.6.30'], text: 'For the circuit of Figure 5.6.30, find the current through the 1 kΩ, 2.2 kΩ and 18 kΩ resistors.', parts: [mA('$I_{1k}$', 23.1 / 26.3), mA('$I_{2.2k}$', 23.1 / 26.3), mA('$I_{18k}$', 3.2 / 26.3)],
            hints: [H.cdr], steps: [T`Branches of $3.2\,\text{k}\Omega$ and $23.1\,\text{k}\Omega$ share 1 mA: $1\dfrac{23.1}{26.3} = 0.878\,\text{mA}$ through the 1 kΩ and 2.2 kΩ, $0.122\,\text{mA}$ through the 18 kΩ.`], verify: () => [I(30, 1, 2, k), I(30, 2, 0, 2.2 * k), I(30, 1, 3, 18 * k)]},
        {n: 64, title: 'Node voltages on a current source', figs: ['5.6.30'], text: T`For the circuit of Figure 5.6.30, find the voltages $V_a$, $V_b$ and $V_c$.`, parts: [volts('$V_a$', pa(3.2, 23.1)), volts('$V_b$', 23.1 / 26.3 * 2.2), volts('$V_c$', 3.2 / 26.3 * 5.1)],
            hints: [H.reduce, H.vdr], steps: [T`$V_a = 1\,\text{mA} \times (3.2 \parallel 23.1) = 2.811\,\text{V}$.`, T`$V_b = 0.878 \times 2.2 = 1.932\,\text{V}$, $V_c = 0.122 \times 5.1 = 0.621\,\text{V}$.`], verify: () => [V(30, 1), V(30, 2), V(30, 3)]},
        {n: 65, title: 'Three branches pulled down', figs: ['5.6.31'], text: T`Given the circuit of Figure 5.6.31, find the voltages $V_a$, $V_b$ and $V_{ab}$.`, parts: [volts('$V_a$', -2 * pa(20, 40, 3.3)), volts('$V_b$', -2 * pa(20, 40, 3.3) * 25 / 40), volts('$V_{ab}$', -2 * pa(20, 40, 3.3) * 15 / 40)],
            hints: [H.down, H.reduce], steps: [T`$20 \parallel (15 + 25) \parallel 3.3 = 2.645\,\text{k}\Omega$: $V_a = -5.291\,\text{V}$.`, T`$V_b = -5.291\dfrac{25}{40} = -3.307\,\text{V}$; $V_{ab} = -1.984\,\text{V}$.`], verify: () => [V(31, 1), V(31, 2), V(31, 1, 2)]},
        {n: 66, title: 'Currents in three branches', figs: ['5.6.31'], text: 'Given the circuit of Figure 5.6.31, find the current through the 20 kΩ, 15 kΩ and 3.3 kΩ resistors.', parts: [mA('$I_{20k}$', 2 * pa(20, 40, 3.3) / 20), mA('$I_{15k}$', 2 * pa(20, 40, 3.3) / 40), mA('$I_{3.3k}$', 2 * pa(20, 40, 3.3) / 3.3)],
            hints: [H.reduce], steps: [T`With $|V_a| = 5.291\,\text{V}$: $I_{20k} = 0.265$, $I_{15k} = 0.132$, $I_{3.3k} = 1.603\,\text{mA}$.`], verify: () => [I(31, 1, 0, 20 * k), I(31, 1, 2, 15 * k), I(31, 1, 0, 3.3 * k)]},
        {n: 67, title: 'A current-fed R-2R ladder: currents', figs: ['5.6.32'], text: 'The circuit of Figure 5.6.32 is an R-2R ladder fed by a current source. Find the current through each of the 4 kΩ resistors (from left to right).', parts: [mA('At b', 4), mA('At c', 2), mA('At d', 1)],
            hints: ['Looking right from b, the ladder is 4 kΩ; with the 4 kΩ to ground that is 2 kΩ.'], steps: [T`The 8 mA reaches $b$ and splits equally between the 4 kΩ and the rest of the ladder (also 4 kΩ): $4\,\text{mA}$; the same halving repeats: $2$, then $1\,\text{mA}$.`], idea: 'In an R-2R ladder the current halves at every node.', verify: () => [I(32, 2, 0, 4 * k), I(32, 3, 0, 4 * k), I(32, 4, 0, 4 * k)]},
        {n: 68, title: 'A current-fed R-2R ladder: voltages', figs: ['5.6.32'], text: T`For the circuit of Figure 5.6.32, find the voltages $V_a$, $V_b$ and $V_{ab}$. What is special about the node voltages?`, parts: [volts('$V_a$', 32), volts('$V_b$', 16), volts('$V_{ab}$', 16)],
            hints: ['The source sees 2 kΩ plus a ladder that looks like 2 kΩ.'], steps: [T`$R_{in} = 2 + 2 = 4\,\text{k}\Omega$: $V_a = 32\,\text{V}$, $V_b = 16\,\text{V}$, $V_{ab} = 16\,\text{V}$; then $V_c = 8$, $V_d = 4$, $V_e = 2\,\text{V}$: each node half the one before.`], idea: 'In an R-2R ladder the voltage halves at every node.', verify: () => [V(32, 1), V(32, 2), V(32, 1, 2)]},
        {n: 69, title: 'Resize for 10 mA', figs: ['5.6.9'], text: 'Determine a new value for the 33 Ω resistor in Figure 5.6.9 such that the source current is 10 mA.', parts: [bnum('New resistor', 200 - pa(200, 100), 'Ω')],
            hints: [T`The total must be $2\,\text{V}/10\,\text{mA}$.`], steps: [T`$R_T = 200\,\Omega$, and the pair is $66.67\,\Omega$: the resistor must be $133.3\,\Omega$.`], idea: IDEA.design, verify: () => { const r = 200 - pa(200, 100); return [r * dcSolve([['V', 1, 0, 2], ['R', 1, 2, r], ['R', 2, 0, 200], ['R', 2, 0, 100]]).i(0) / 10e-3]; }},
        {n: 70, title: 'Resize for 4 V at b', figs: ['5.6.12'], text: T`Determine a new value for the 20 kΩ resistor in Figure 5.6.12 such that $V_b$ is $4\,\text{V}$.`, parts: [bnum('New resistor', 4 / (5 / 3.3 - 0.4), 'kΩ')],
            hints: ['With V_b set, the current through the 3.3 kΩ is known; the 10 kΩ takes part of it.'], steps: [T`$I_{3.3k} = 5/3.3 = 1.515\,\text{mA}$; the 10 kΩ takes $0.4\,\text{mA}$; the rest, $1.115\,\text{mA}$, at $4\,\text{V}$: $3.587\,\text{k}\Omega$.`], idea: IDEA.design, verify: () => { const r = 4 / (5 / 3.3 - 0.4); return [r * dcSolve([['V', 1, 0, 9], ['R', 1, 2, 3.3 * k], ['R', 2, 0, 10 * k], ['R', 2, 0, r * k]]).v(2) / 4]; }},
        {n: 71, title: 'Resize for 6 V at b', figs: ['5.6.15'], text: T`Determine a new value for the 470 Ω resistor in Figure 5.6.15 such that $V_b$ is $6\,\text{V}$.`, parts: [bnum('New resistor', 110, 'Ω')],
            hints: [H.vdr], steps: [T`$I_{220} = 6/220 = 27.27\,\text{mA}$; the resistor drops $3\,\text{V}$: $3/27.27\,\text{mA} = 110\,\Omega$.`], idea: IDEA.design, verify: () => [110 * dcSolve([['V', 1, 0, 9], ['R', 1, 2, 110], ['R', 2, 0, 220]]).v(2) / 6]},
        {n: 72, title: 'Resize for 20 mA', figs: ['5.6.14'], text: 'Determine a new value for the 1 kΩ resistor in Figure 5.6.14 such that the source current is 20 mA.', parts: [bnum('New resistor', 15 / 16.25, 'kΩ')],
            hints: ['The other branch’s current does not change.'], steps: [T`The 4 kΩ branch draws $3.75\,\text{mA}$, leaving $16.25\,\text{mA}$: $15/16.25 = 0.923\,\text{k}\Omega$.`], idea: IDEA.design, verify: () => { const r = 15 / 16.25; return [r * dcSolve([['V', 1, 0, 15], ['R', 1, 0, r * k], ['R', 1, 2, 2.2 * k], ['R', 2, 0, 1.8 * k]]).i(0) / 20e-3]; }},
        {n: 73, title: 'Balance the two dividers', figs: ['5.6.16'], text: T`Determine a new value for the 12 kΩ resistor in Figure 5.6.16 such that $V_{bc}$ is $0\,\text{V}$.`, parts: [bnum('New resistor', 2.55, 'kΩ')],
            hints: ['Make the right divider ratio match the left one.'], steps: [T`$V_b = 8\,\text{V}$, so $V_c$ must be 8 V: $12\dfrac{5.1}{R + 5.1} = 8$ gives $R = 2.55\,\text{k}\Omega$ (half of 5.1 kΩ, like 1 kΩ is half of 2 kΩ).`], idea: 'Equal divider ratios give equal voltages: the idea behind a balanced bridge.', verify: () => [2.55 + dcSolve([['V', 1, 0, 12], ['R', 1, 2, k], ['R', 2, 0, 2 * k], ['R', 1, 3, 2.55 * k], ['R', 3, 0, 5.1 * k]]).v(2) - dcSolve([['V', 1, 0, 12], ['R', 1, 2, k], ['R', 2, 0, 2 * k], ['R', 1, 3, 2.55 * k], ['R', 3, 0, 5.1 * k]]).v(3)]},
        {n: 74, title: 'Resize for 75 V', figs: ['5.6.24'], text: 'Given the circuit of Figure 5.6.24, determine a new value for the 100 kΩ resistor such that node a is 75 V below ground.', parts: [bnum('New resistor', 300, 'kΩ')],
            hints: [T`The source needs $R_{eq} = 75\,\text{V}/0.5\,\text{mA}$.`], steps: [T`$R_{eq} = 150\,\text{k}\Omega$; with the $300\,\text{k}\Omega$ path, $R \parallel 300 = 150$ gives $R = 300\,\text{k}\Omega$.`], idea: IDEA.design, verify: () => [300 * -dcSolve([['I', 1, 0, 0.5 * m], ['R', 1, 0, 300 * k], ['R', 1, 2, 60 * k], ['R', 2, 0, 240 * k]]).v(1) / 75]},
        {n: 75, title: 'A current source for 8 V', figs: ['5.6.23'], text: T`Given the circuit of Figure 5.6.23, determine a new value for the current source such that $V_b$ is $8\,\text{V}$.`, parts: [bnum('Current source', 1, 'A')],
            hints: [T`$V_b = I(10 \parallel 40)$.`], steps: [T`$I = 8/8\,\Omega = 1\,\text{A}$.`], idea: IDEA.design, verify: () => [dcSolve([['I', 0, 1, 1], ['R', 1, 2, 3], ['R', 2, 0, 10], ['R', 2, 0, 40]]).v(2) / 8]},
        {n: 76, title: 'Balance on a current source', figs: ['5.6.30'], text: T`Determine a new value for the 2.2 kΩ resistor in Figure 5.6.30 such that $V_{bc}$ is $0\,\text{V}$.`, parts: [bnum('New resistor', 5.1 / 18 * 1e3, 'Ω')],
            hints: ['Both branches see the same voltage V_a: match their divider ratios.'], steps: [T`Need $\dfrac{R}{1 + R} = \dfrac{5.1}{23.1}$, i.e. $\dfrac{R}{1} = \dfrac{5.1}{18}$: $R = 283.3\,\Omega$.`], idea: 'Equal divider ratios give equal voltages: the idea behind a balanced bridge.', verify: () => { const r = 5.1 / 18 * k, s = dcSolve([['I', 0, 1, m], ['R', 1, 2, k], ['R', 2, 0, r], ['R', 1, 3, 18 * k], ['R', 3, 0, 5.1 * k]]); return [r + (s.v(2) - s.v(3)) * 1e6]; }},
        {n: 77, title: 'A current source for 1 V at the end', figs: ['5.6.32'], text: T`Given the circuit of Figure 5.6.32, determine a new value for the current source such that $V_e$ is $1\,\text{V}$.`, parts: [mA('Current source', 4)],
            hints: ['Everything in the circuit is linear: voltages scale with the source.'], steps: [T`$V_e$ is $2\,\text{V}$ with $8\,\text{mA}$; halve the source: $4\,\text{mA}$.`], idea: 'In a linear circuit every voltage scales with the source.', verify: () => [8 / V(32, 5)]},
        {n: 78, title: '1.25 kΩ from 1 kΩ resistors', text: 'Using only 1 kΩ resistors, a series-parallel combination can make 1.25 kΩ. What is the fewest number of resistors that can do it?', parts: [bnum('Fewest resistors', 5, '', 1e-9)],
            hints: ['1.25 = 1 + 0.25: what gives 0.25 kΩ?'], steps: [T`Four in parallel give $0.25\,\text{k}\Omega$; add one in series: $1.25\,\text{k}\Omega$ with 5 resistors.`, 'No combination of four 1 kΩ resistors gives 1.25 kΩ (checking every series-parallel arrangement), so 5 is the fewest.'],
            idea: 'Equal resistors in series multiply the value, in parallel divide it: combinations reach any simple fraction.', changes: 'Wording lightly edited; the open design is asked as the fewest resistors needed, so it can be checked. Answers worked out and checked independently; hints and worked steps added.',
            verify: () => { const vals = [[1]]; for (let n = 1; n < 6; n++) { const s = new Set(); for (let j = 0; j < n; j++) for (const a of vals[j]) for (const b of vals[n - 1 - j]) { s.add(+(a + b).toFixed(9)); s.add(+(a * b / (a + b)).toFixed(9)); } vals.push([...s]); } return [vals.findIndex(v => v.includes(1.25)) + 1]; }},
        {n: 79, title: '9 kΩ from 12 kΩ resistors', text: 'Using only 12 kΩ resistors, a series-parallel combination can make 9 kΩ. What is the fewest number of resistors that can do it?', parts: [bnum('Fewest resistors', 4, '', 1e-9)],
            hints: ['9/12 = 3/4: think of three resistors against one.'], steps: [T`Three in series ($36\,\text{k}\Omega$) in parallel with one ($12\,\text{k}\Omega$): $\dfrac{36 \times 12}{48} = 9\,\text{k}\Omega$, with 4 resistors; three cannot do it.`],
            idea: 'Equal resistors in series multiply the value, in parallel divide it: combinations reach any simple fraction.', changes: 'Wording lightly edited; the open design is asked as the fewest resistors needed, so it can be checked. Answers worked out and checked independently; hints and worked steps added.',
            verify: () => { const vals = [[1]]; for (let n = 1; n < 5; n++) { const s = new Set(); for (let j = 0; j < n; j++) for (const a of vals[j]) for (const b of vals[n - 1 - j]) { s.add(+(a + b).toFixed(9)); s.add(+(a * b / (a + b)).toFixed(9)); } vals.push([...s]); } return [vals.findIndex(v => v.includes(0.75)) + 1]; }},
        {n: 80, title: 'Retune the end of the ladder', figs: ['5.6.22'], text: T`Consider the circuit of Figure 5.6.22. Alter the two right-most 30 kΩ resistors (the series one from d to e and the one from e to ground) so that $V_e$ is $1.2\,\text{V}$, leaving the other node voltages unchanged.`, parts: [bnum('New d–e resistor', 24, 'kΩ'), bnum('New e–ground resistor', 36, 'kΩ')],
            hints: ['To leave V_d unchanged, the path from d through e to ground must still total 60 kΩ.', 'Then it is a divider from V_d = 2 V.'], steps: [T`Keep $R_{de} + R_{e} = 60\,\text{k}\Omega$ and set $2\dfrac{R_e}{60} = 1.2$: $R_e = 36\,\text{k}\Omega$, $R_{de} = 24\,\text{k}\Omega$.`], idea: IDEA.design,
            verify: () => { const s = dcSolve([['V', 1, 0, 16], ['R', 1, 2, 30 * k], ['R', 2, 0, 60 * k], ['R', 2, 3, 30 * k], ['R', 3, 0, 60 * k], ['R', 3, 4, 30 * k], ['R', 4, 0, 60 * k], ['R', 4, 5, 24 * k], ['R', 5, 0, 36 * k]]); return [24 * s.v(5) / 1.2 * (s.v(4) / 2), 36 * s.v(5) / 1.2 * (s.v(4) / 2)]; }},
        {n: 81, title: 'Add a rung to the ladder', figs: ['5.6.22'], text: T`Extend the ladder of Figure 5.6.22 with another rung, creating a new right-most node $f$. The former terminating 30 kΩ (the vertical one at $e$) becomes 60 kΩ. Find the values of the new series ($e$–$f$) and terminating ($f$–ground) resistors so that $V_f$ is $0.5\,\text{V}$ and the other node voltages are unchanged.`, parts: [bnum('New e–f resistor', 30, 'kΩ'), bnum('New f–ground resistor', 30, 'kΩ')],
            hints: ['To keep V_e = 1 V, node e must still see 30 kΩ to ground in total.'], steps: [T`The new path must be $60\,\text{k}\Omega$ (with the 60 kΩ at $e$, that is 30 kΩ) and halve $1\,\text{V}$: $30\,\text{k}\Omega + 30\,\text{k}\Omega$.`], idea: 'An R-2R ladder can be extended rung by rung, each one halving again.',
            verify: () => { const s = dcSolve([['V', 1, 0, 16], ['R', 1, 2, 30 * k], ['R', 2, 0, 60 * k], ['R', 2, 3, 30 * k], ['R', 3, 0, 60 * k], ['R', 3, 4, 30 * k], ['R', 4, 0, 60 * k], ['R', 4, 5, 30 * k], ['R', 5, 0, 60 * k], ['R', 5, 6, 30 * k], ['R', 6, 0, 30 * k]]); return [30 * s.v(6) / 0.5 * s.v(5), 30 * s.v(6) / 0.5 * s.v(5)]; }},
        {n: 82, title: 'Resize for 12 V at b', figs: ['5.6.25'], text: T`Given the circuit of Figure 5.6.25, determine a new value for the 2 kΩ resistor such that $V_b$ is $12\,\text{V}$.`, parts: [bnum('New resistor', 18, 'kΩ')],
            hints: ['With V_b known, the current down the 3 kΩ–6 kΩ path is known, and so is V_a.'], steps: [T`$I_{6k} = 2\,\text{mA}$, so $V_a = 12 + 6 = 18\,\text{V}$. The resistor gets the remaining $1\,\text{mA}$: $18\,\text{k}\Omega$.`], idea: IDEA.design, verify: () => [18 * dcSolve([['I', 0, 1, 3 * m], ['R', 1, 0, 18 * k], ['R', 1, 2, 3 * k], ['R', 2, 0, 6 * k]]).v(2) / 12]},
        {n: 83, title: 'Double every node voltage', figs: ['5.6.32'], text: 'Given the circuit of Figure 5.6.32, determine new values for the resistors (keeping the 8 mA source) such that every node voltage is twice its original value.', parts: [bnum('Each series resistor', 4, 'kΩ'), bnum('Each 4 kΩ shunt becomes', 8, 'kΩ'), bnum('The terminating 2 kΩ becomes', 4, 'kΩ')],
            hints: ['With the current fixed, voltage is proportional to resistance.'], steps: ['Double every resistor: the same currents then produce twice the voltages. Series 2 kΩ → 4 kΩ, shunt 4 kΩ → 8 kΩ, terminating 2 kΩ → 4 kΩ.'], idea: 'Scaling every resistance by a factor scales every voltage by it when the current is fixed.',
            verify: () => { const s = dcSolve(N[32].map(e => e[0] === 'R' ? ['R', e[1], e[2], e[3] * 2] : e)); return [4 * s.v(1) / 64, 8 * s.v(3) / 16, 4 * s.v(5) / 4]; }}
    ]);
}

/* ===================== Chapter 6 · Analysis theorems and techniques =====================
   Answers come from nodal analysis of each figure's netlist; verify() recomputes them by superposition (each source
   alone, the others set to zero, then summed), and Thévenin/Norton answers by the short-circuit current. The book's
   printed answers confirm each netlist. */
Object.assign(BOOKS['fiore-dc'].figures, Object.fromEntries([
    [1, 268, 188, 'A 20 V source in series with a 4.7 kΩ resistor, between two terminals.'],
    [2, 270, 190, 'A 12 V source in series with a 560 Ω resistor, between two terminals.'],
    [3, 268, 334, 'A 20 V and a 6 V source in series (both positive upward) with a 3.9 kΩ and a 1.8 kΩ resistor, between two terminals.'],
    [4, 250, 312, 'A 36 V and a 9 V source in series (both positive upward) with a 330 Ω and a 120 Ω resistor, between two terminals.'],
    [5, 288, 228, 'A 12 mA current source pointing up, in parallel with a 2.2 kΩ resistor, between two terminals.'],
    [6, 288, 192, 'A 3 mA current source pointing up, in parallel with a 50 kΩ resistor, between two terminals.'],
    [7, 442, 284, 'A 50 mA current source pointing down, in parallel with an 800 Ω resistor, between two terminals.'],
    [8, 480, 224, 'A 0.2 mA source pointing down, a 6 kΩ resistor, a 1 mA source pointing up and a 9 kΩ resistor, all in parallel between two terminals.'],
    [9, 480, 194, 'A 3 mA source pointing down, a 12 kΩ resistor, a 1 mA source pointing up and a 36 kΩ resistor, all in parallel between two terminals.'],
    [10, 576, 296, 'A 9 V source at a; 1 kΩ from a to b; 3 kΩ from b to ground; 2 kΩ from b to c; a 12 V source at c.'],
    [11, 654, 292, 'A 5 mA source pushing up into a; 2 kΩ from a to ground; 3 kΩ from a to b; 6 kΩ from b to ground; a 3 mA source pulling down from b.'],
    [12, 576, 296, 'An 8 V source at a; 5 kΩ from a to b; 4 kΩ and 20 kΩ from b to ground; a 0.5 mA source pushing up into b.'],
    [13, 576, 266, 'A 4 mA source pushing up into a; two 36 kΩ from a to ground; 30 kΩ from a to b; a 12 V source at b.'],
    [14, 422, 400, 'A 9 V source at a; 4 kΩ from a to b; 10 kΩ from b to ground; 2 kΩ from b to c; a 12 V source from c (positive) to ground.'],
    [15, 538, 274, 'A 6 V source at a; 200 Ω from a to b; 500 Ω from b to ground; 1.5 kΩ from b to c; a 9 V source with its positive end at ground, so c is below ground.'],
    [16, 556, 276, 'A 50 V source at a; 200 Ω from a to b; 40 Ω from b to ground; 75 Ω from b to c; a 120 V source at c.'],
    [17, 500, 390, 'A 10 V source at a; 2 kΩ from a to b; 10 kΩ from b to c; a 24 V source with its positive end at ground, so c is below ground; 4 kΩ and 12 kΩ from b to ground.'],
    [18, 672, 300, 'A 20 V source at a; 7.5 kΩ from a to b; 10 kΩ from b to ground; 8 kΩ from b to c; 15 kΩ from c to ground; 20 kΩ from c to d; a 30 V source at d.'],
    [19, 672, 302, 'A 60 V source at a; 100 Ω a–b; 200 Ω b–ground; 300 Ω b–c; 400 Ω c–ground; 500 Ω c–d; 600 Ω d–ground; 700 Ω d–e; a 150 V source at e.'],
    [20, 614, 476, 'Node a connects through 5 kΩ to a 20 V source to ground; 7.5 kΩ a–b; 10 kΩ b–ground; 8 kΩ b–c; 15 kΩ c–ground; 20 kΩ c–d; d connects through 3 kΩ to a 30 V source to ground.'],
    [21, 710, 288, 'A 6 mA source pulling down from a; 24 kΩ and 12 kΩ from a to ground; 9 kΩ from a to b; 25 kΩ from b to ground; a 2 mA source pulling down from b.'],
    [22, 710, 320, 'A 12 mA source pushing up into a; 100 Ω from a to ground; 200 Ω from a to b; a 3 mA source pulling down from b; 50 Ω and 400 Ω from b to ground.'],
    [23, 710, 372, 'A 2 mA source pushing up into a; 20 kΩ from a to ground; 15 kΩ from a to c and 25 kΩ from c to ground; 5 kΩ from a to b; 3 kΩ from b to ground; a 0.4 mA source pushing up into b.'],
    [24, 498, 266, 'A 12 V source; 2 kΩ to a middle node; 3 kΩ from there to ground; 5 kΩ from there to the 4 kΩ load, which goes to ground.'],
    [25, 442, 264, 'A 12 kΩ from a to ground; 3 kΩ from a to b; 7.5 kΩ from b to ground; a 6 V source at b.'],
    [26, 576, 280, 'A 10 kΩ from a to ground; a 10 V source at a; 3 kΩ from a to b; 4 kΩ and 20 kΩ from b to ground.'],
    [27, 442, 286, 'A 2 A source pushing up into a; 10 Ω from a to ground; 3 Ω from a to b; 40 Ω from b to ground.'],
    [28, 538, 282, 'A 12 kΩ and a 6 kΩ from a to ground; 5 kΩ from a to b; 1 kΩ from b to ground; a 0.4 mA source pulling down from b.'],
    [29, 288, 272, 'A delta network: 100 Ω between X and Y, 1 kΩ between Y and Z, 500 Ω between X and Z.'],
    [30, 364, 278, 'A pi network: 400 Ω from the left terminal to ground, 1 kΩ between the terminals, 3 kΩ from the right terminal to ground.'],
    [31, 288, 296, 'A Y network: 2 kΩ to X, 10 kΩ to Y and 4 kΩ to Z from a common centre.'],
    [32, 364, 246, 'A T network: 50 Ω on the left arm, 600 Ω on the right arm and 200 Ω from the centre to the common terminal.'],
    [33, 576, 558, 'Nodes a, b, c, d along the middle: 3 kΩ a–b, 9 kΩ b–c, 10 kΩ c–d; a 30 V battery from a to e (positive at e) and 15 kΩ from e to d; 2 kΩ from a to a 25 V source to ground; 4 kΩ b–ground; 5 kΩ from c to a 10 V source whose positive end is at ground; 7 kΩ d–ground.'],
    [34, 576, 516, 'Between nodes a and b: 25 Ω, 100 Ω and a 35 mA source pointing from a to b, all in parallel; a 15 mA source pushing up into a and 50 Ω from a to ground; an 8 mA source pulling down from b and 40 Ω from b to ground.'],
    [35, 768, 452, 'Between a and c: 40 Ω and a 300 mA source pointing from c to a; 10 Ω a–b and 250 Ω b–c; a 20 mA source pulling down from a and 100 Ω a–ground; a 10 mA source pushing up into b and 50 Ω b–ground; a 50 mA source pulling down from c and 25 Ω c–ground.'],
    [36, 536, 324, 'Four branches from node a to ground: 200 Ω with 50 V, 60 Ω with 12 V, 100 Ω with 24 V, and 150 Ω with 80 V, each source positive toward a.']
].map(([n, w, h, alt]) => [`6.9.${n}`, [w, h, alt]])));
{
    const k = 1e3, m = 1e-3;
    const F = {
        10: [['V', 1, 0, 9], ['R', 1, 2, k], ['R', 2, 0, 3 * k], ['R', 2, 3, 2 * k], ['V', 3, 0, 12]],
        11: [['I', 0, 1, 5 * m], ['R', 1, 0, 2 * k], ['R', 1, 2, 3 * k], ['R', 2, 0, 6 * k], ['I', 2, 0, 3 * m]],
        12: [['V', 1, 0, 8], ['R', 1, 2, 5 * k], ['R', 2, 0, 4 * k], ['R', 2, 0, 20 * k], ['I', 0, 2, 0.5 * m]],
        13: [['I', 0, 1, 4 * m], ['R', 1, 0, 36 * k], ['R', 1, 0, 36 * k], ['R', 1, 2, 30 * k], ['V', 2, 0, 12]],
        14: [['V', 1, 0, 9], ['R', 1, 2, 4 * k], ['R', 2, 3, 2 * k], ['V', 3, 0, 12], ['R', 2, 0, 10 * k]],
        15: [['V', 1, 0, 6], ['R', 1, 2, 200], ['R', 2, 0, 500], ['R', 2, 3, 1500], ['V', 0, 3, 9]],
        16: [['V', 1, 0, 50], ['R', 1, 2, 200], ['R', 2, 0, 40], ['R', 2, 3, 75], ['V', 3, 0, 120]],
        17: [['V', 1, 0, 10], ['R', 1, 2, 2 * k], ['R', 2, 3, 10 * k], ['V', 0, 3, 24], ['R', 2, 0, 4 * k], ['R', 2, 0, 12 * k]],
        18: [['V', 1, 0, 20], ['R', 1, 2, 7.5 * k], ['R', 2, 0, 10 * k], ['R', 2, 3, 8 * k], ['R', 3, 0, 15 * k], ['R', 3, 4, 20 * k], ['V', 4, 0, 30]],
        19: [['V', 1, 0, 60], ['R', 1, 2, 100], ['R', 2, 0, 200], ['R', 2, 3, 300], ['R', 3, 0, 400], ['R', 3, 4, 500], ['R', 4, 0, 600], ['R', 4, 5, 700], ['V', 5, 0, 150]],
        20: [['V', 5, 0, 20], ['R', 1, 5, 5 * k], ['R', 1, 2, 7.5 * k], ['R', 2, 0, 10 * k], ['R', 2, 3, 8 * k], ['R', 3, 0, 15 * k], ['R', 3, 4, 20 * k], ['R', 4, 6, 3 * k], ['V', 6, 0, 30]],
        21: [['I', 1, 0, 6 * m], ['R', 1, 0, 24 * k], ['R', 1, 0, 12 * k], ['R', 1, 2, 9 * k], ['R', 2, 0, 25 * k], ['I', 2, 0, 2 * m]],
        22: [['I', 0, 1, 12 * m], ['R', 1, 0, 100], ['R', 1, 2, 200], ['I', 2, 0, 3 * m], ['R', 2, 0, 50], ['R', 2, 0, 400]],
        23: [['I', 0, 1, 2 * m], ['R', 1, 0, 20 * k], ['R', 1, 3, 15 * k], ['R', 3, 0, 25 * k], ['R', 1, 2, 5 * k], ['R', 2, 0, 3 * k], ['I', 0, 2, 0.4 * m]],
        33: [['V', 5, 1, 30], ['R', 5, 4, 15 * k], ['R', 1, 2, 3 * k], ['R', 2, 3, 9 * k], ['R', 3, 4, 10 * k], ['R', 1, 6, 2 * k], ['V', 6, 0, 25], ['R', 2, 0, 4 * k], ['R', 3, 7, 5 * k], ['V', 0, 7, 10], ['R', 4, 0, 7 * k]],
        34: [['I', 0, 1, 15 * m], ['R', 1, 0, 50], ['R', 1, 2, 100], ['R', 1, 2, 25], ['I', 1, 2, 35 * m], ['I', 2, 0, 8 * m], ['R', 2, 0, 40]],
        35: [['R', 1, 3, 40], ['I', 3, 1, 0.3], ['R', 1, 2, 10], ['R', 2, 3, 250], ['I', 1, 0, 20 * m], ['R', 1, 0, 100], ['I', 0, 2, 10 * m], ['R', 2, 0, 50], ['I', 3, 0, 50 * m], ['R', 3, 0, 25]],
        // loads removed for Thévenin and Norton: the terminals are node 9's neighbours, listed with each problem
        24: [['V', 1, 0, 12], ['R', 1, 2, 2 * k], ['R', 2, 0, 3 * k], ['R', 2, 3, 5 * k]], 25: [['R', 1, 2, 3 * k], ['V', 2, 0, 6], ['R', 2, 0, 7.5 * k]],
        26: [['V', 1, 0, 10], ['R', 1, 0, 10 * k], ['R', 1, 2, 3 * k]], 27: [['I', 0, 1, 2], ['R', 1, 2, 3]], 28: [['R', 1, 2, 5 * k], ['R', 2, 0, k], ['I', 2, 0, 0.4 * m]],
        36: [['R', 1, 2, 200], ['V', 2, 0, 50], ['R', 1, 3, 60], ['V', 3, 0, 12], ['R', 1, 4, 100], ['V', 4, 0, 24], ['R', 1, 5, 150], ['V', 5, 0, 80]]
    };
    const U = u => /Ω$/.test(u) ? (u.length > 1 ? `\\text{${u[0]}}` : '') + '\\Omega' : /^µ/.test(u) ? `\\mu\\text{${u.slice(1)}}` : `\\text{${u}}`;
    const zero = (net, j) => net.map((e, i) => (e[0] === 'V' || e[0] === 'I') && i !== j ? [e[0], e[1], e[2], 0] : e); // every source but j set to zero
    const sources = net => net.map((e, j) => [e, j]).filter(([e]) => e[0] !== 'R');
    const sup = (net, f) => sources(net).reduce((s, [, j]) => s + f(dcSolve(zero(net, j))), 0);
    const name = e => e[0] === 'V' ? `${tf(Math.abs(e[3]))}\\,\\text{V}` : Math.abs(e[3]) >= 1 ? `${tf(Math.abs(e[3]))}\\,\\text{A}` : `${tf(Math.abs(e[3]) * 1e3)}\\,\\text{mA}`;
    const vn = (a, b = 0) => s => s.v(a) - s.v(b), ir = (a, b, r) => s => (s.v(a) - s.v(b)) / r;
    /* One analysis exercise: q = [label, unit, f (signed, SI), scale, printed]. The value is the size when `abs`. */
    const ex = (n, fig, title, text, qs, hints, more = {}) => {
        const net = F[fig], val = ([, , f, sc = 1]) => f(dcSolve(net)) * sc, show = (v, q) => (q[5] ? Math.abs(v) : v);
        const vals = qs.map(q => q.kind ? null : show(val(q), q));
        const contrib = q => sources(net).map(([e, j]) => T`$${name(e)}$ alone: $${tf(show(q[2](dcSolve(zero(net, j))) * (q[3] || 1), {}), 4)}$`).join('; ');
        return {n, title, figs: [`6.9.${fig}`], text, parts: qs.map((q, i) => q.kind ? q : bnum(q[0], vals[i], q[1])),
            printed: qs.some(q => !q.kind && q[4] !== undefined) ? qs.map(q => q.kind ? null : q[4] ?? null) : undefined, hints,
            steps: more.steps || qs.filter(q => !q.kind).map((q, i) => T`${q[0]}: ${contrib(q)}; together $${tf(val(q), 4)}\,${U(q[1])}$${q[5] ? ' (the size is what is asked)' : ''}.`),
            verify: () => qs.map(q => q.kind ? null : show(sup(net, q[2]) * (q[3] || 1), q)), ...more};
    };
    /* Thévenin at terminals a–b of a network with its load removed: open-circuit voltage, resistance with every source
       set to zero, and (for checking) the short-circuit current. */
    const thev = (net, a, b = 0) => {
        const vth = dcSolve(net).v(a) - dcSolve(net).v(b);
        const dead = net.map(e => e[0] === 'R' ? e : [e[0], e[1], e[2], 0]), rth = 1 / dcSolve([...dead, ['V', a, b, 1]]).i(dead.filter(e => e[0] === 'V').length);
        const isc = -dcSolve([...net, ['V', a, b, 0]]).i(net.filter(e => e[0] === 'V').length);
        return {vth, rth, isc};
    };
    const pair = (net, p, q) => { const ren = x => x === q ? 0 : x > q ? x - 1 : x; return 1 / dcSolve([...net.map(e => [e[0], ren(e[1]), ren(e[2]), e[3]]), ['V', ren(p), 0, 1]]).i(0); };
    const H = {
        conv: T`Source conversion: a voltage source $E$ in series with $R$ behaves, at its terminals, exactly like a current source $E/R$ in parallel with the same $R$ (and back again).`,
        sup: 'Superposition: find the effect of each source alone (voltage sources replaced by shorts, current sources by opens), then add the results with their signs.',
        thev: T`Thévenin: remove the load; $E_{Th}$ is the open-circuit voltage at its terminals and $R_{Th}$ the resistance seen there with every source set to zero.`,
        norton: T`Norton: $I_N = E_{Th}/R_{Th}$ (the short-circuit current), in parallel with $R_N = R_{Th}$.`,
        mpt: T`Maximum power transfer: a load takes the most power when it equals $R_{Th}$, and that power is $\dfrac{E_{Th}^2}{4R_{Th}}$.`,
        dy: T`Delta to Y: each arm is the product of the two delta resistors touching that terminal, over the sum of all three. Y to delta: each delta resistor is the sum of the pairwise products over the opposite arm.`
    };
    const IDEA = {
        conv: 'Any linear source with a series resistance can be swapped for a current source with the same resistance in parallel: the outside world cannot tell the difference.',
        sup: 'In a linear circuit every voltage and current is the sum of what each source would produce alone.',
        thev: 'Seen from a pair of terminals, any linear network is just one source and one resistor.',
        mpt: 'A load gets the most power when it matches the source resistance; then half the power is lost inside the source.'
    };
    const conv = (n, fig, kind, value, r, printed, note) => ({n, title: kind === 'I' ? 'The equivalent current source' : 'The equivalent voltage source', figs: [`6.9.${fig}`],
        text: `${n % 2 ? 'For the circuit shown in' : 'Given the circuit shown in'} Figure 6.9.${fig}, determine the equivalent ${kind === 'I' ? 'current' : 'voltage'} source (its value, sign included, and its resistance).`,
        parts: [kind === 'I' ? bnum('$I$', value, 'mA') : bnum('$E$', value, 'V'), bnum('$R$', r, r >= 1e3 ? 'kΩ' : 'Ω')].map((p, i) => i ? {...p, answer: r >= 1e3 ? r / 1e3 : r} : p), printed,
        hints: [H.conv], steps: [note], idea: IDEA.conv,
        verify: () => { const net = {1: [['V', 1, 2, 20], ['R', 2, 0, 4.7e3]], 2: [['V', 1, 2, 12], ['R', 2, 0, 560]], 3: [['V', 1, 2, 26], ['R', 2, 0, 5.7e3]], 4: [['V', 1, 2, 45], ['R', 2, 0, 450]], 5: [['I', 0, 1, 12e-3], ['R', 1, 0, 2.2e3]], 6: [['I', 0, 1, 3e-3], ['R', 1, 0, 50e3]], 7: [['I', 1, 0, 50e-3], ['R', 1, 0, 800]], 8: [['I', 1, 0, 0.2e-3], ['R', 1, 0, 6e3], ['I', 0, 1, 1e-3], ['R', 1, 0, 9e3]], 9: [['I', 1, 0, 3e-3], ['R', 1, 0, 12e3], ['I', 0, 1, 1e-3], ['R', 1, 0, 36e3]]}[fig], t = thev(net, 1);
            return [kind === 'I' ? t.isc * 1e3 : t.vth, r >= 1e3 ? t.rth / 1e3 : t.rth]; }});
    chapter('fiore-dc', {no: 6, title: 'Analysis Theorems and Techniques', url: FDC + '06:_Analysis_Theorems_and_Techniques/6.9:_Exercises', topic: 'circuits', level: 1, from: '2026-12-03', minutes: '10–20 min', prereq: 'Ohm’s and Kirchhoff’s laws; series-parallel reduction; source conversion, superposition and Thévenin’s theorem.', idea: IDEA.sup}, [
        conv(1, 1, 'I', 20 / 4.7, 4.7e3, [4.26, 4.7], T`$I = 20/4.7\,\text{k} = 4.26\,\text{mA}$, in parallel with $4.7\,\text{k}\Omega$.`),
        conv(2, 2, 'I', 12 / 0.56, 560, null, T`$I = 12/560 = 21.4\,\text{mA}$, in parallel with $560\,\Omega$.`),
        conv(3, 3, 'I', 26 / 5.7, 5.7e3, [4.56, 5.7], T`The sources aid ($26\,\text{V}$) and the resistors add ($5.7\,\text{k}\Omega$): $I = 4.56\,\text{mA}$.`),
        conv(4, 4, 'I', 45 / 0.45, 450, null, T`The sources aid ($45\,\text{V}$), the resistors add ($450\,\Omega$): $I = 100\,\text{mA}$.`),
        conv(5, 5, 'V', 26.4, 2.2e3, [26.4, 2.2], T`$E = 12\,\text{mA} \times 2.2\,\text{k}\Omega = 26.4\,\text{V}$, in series with $2.2\,\text{k}\Omega$.`),
        conv(6, 6, 'V', 150, 50e3, null, T`$E = 3\,\text{mA} \times 50\,\text{k}\Omega = 150\,\text{V}$, in series with $50\,\text{k}\Omega$.`),
        conv(7, 7, 'V', -40, 800, [-40, 800], T`The source points down: $E = -50\,\text{mA} \times 800\,\Omega = -40\,\text{V}$, in series with $800\,\Omega$.`),
        conv(8, 8, 'V', 0.8 * 3.6, 3.6e3, null, T`Net current $1 - 0.2 = 0.8\,\text{mA}$ up; $6 \parallel 9 = 3.6\,\text{k}\Omega$: $E = 2.88\,\text{V}$.`),
        conv(9, 9, 'V', -18, 9e3, [-18, 9], T`Net current $1 - 3 = -2\,\text{mA}$; $12 \parallel 36 = 9\,\text{k}\Omega$: $E = -18\,\text{V}$.`),
        ex(10, 10, 'Source conversion for a node voltage', T`Using source conversion, find $V_b$ for the circuit shown in Figure 6.9.10.`, [['$V_b$', 'V', vn(2)]], [H.conv, 'Convert both sources with their series resistors; the three branches are then in parallel at b.'],
            {steps: [T`$9\,\text{V}/1\,\text{k} = 9\,\text{mA}$ with $1\,\text{k}\Omega$; $12\,\text{V}/2\,\text{k} = 6\,\text{mA}$ with $2\,\text{k}\Omega$.`, T`$15\,\text{mA}$ into $1 \parallel 2 \parallel 3 = 0.5455\,\text{k}\Omega$: $V_b = 8.18\,\text{V}$.`], idea: IDEA.conv}),
        ex(11, 11, 'Source conversion for a current', 'Using source conversion, find the current through the 3 kΩ resistor in the circuit of Figure 6.9.11.', [['$I_{3k}$', 'mA', ir(1, 2, 3 * k), 1e3, 2.55], btext('Direction (left to right, or right to left)', ['left to right', 'a to b', 'l to r'], 'left to right')], [H.conv, 'Convert each current source with its parallel resistor into a voltage source: the circuit becomes one loop.'],
            {steps: [T`$5\,\text{mA} \parallel 2\,\text{k} \to 10\,\text{V}$ with $2\,\text{k}\Omega$; $3\,\text{mA} \parallel 6\,\text{k} \to 18\,\text{V}$ pulling the other way, with $6\,\text{k}\Omega$.`, T`One loop: $I = \dfrac{10 + 18}{2 + 3 + 6} = 2.55\,\text{mA}$, left to right.`], idea: IDEA.conv}),
        ex(12, 12, 'Source conversion with a current source', T`Using source conversion, find $V_b$ for the circuit shown in Figure 6.9.12.`, [['$V_b$', 'V', vn(2)]], [H.conv],
            {steps: [T`$8\,\text{V}$ with $5\,\text{k}\Omega \to 1.6\,\text{mA}$ in parallel with $5\,\text{k}\Omega$.`, T`$1.6 + 0.5 = 2.1\,\text{mA}$ into $5 \parallel 4 \parallel 20 = 2\,\text{k}\Omega$: $V_b = 4.2\,\text{V}$.`], idea: IDEA.conv}),
        ex(13, 13, 'Source conversion at node a', T`Using source conversion, find $V_a$ for the circuit shown in Figure 6.9.13.`, [['$V_a$', 'V', vn(1), 1, 49.5]], [H.conv],
            {steps: [T`$12\,\text{V}$ with $30\,\text{k}\Omega \to 0.4\,\text{mA}$ in parallel with $30\,\text{k}\Omega$.`, T`$4.4\,\text{mA}$ into $36 \parallel 36 \parallel 30 = 11.25\,\text{k}\Omega$: $V_a = 49.5\,\text{V}$.`], idea: IDEA.conv}),
        ex(14, 14, 'Source conversion with two batteries', T`Using source conversion, find $V_b$ for the circuit shown in Figure 6.9.14.`, [['$V_b$', 'V', vn(2)]], [H.conv],
            {steps: [T`$9/4 = 2.25\,\text{mA}$ with $4\,\text{k}\Omega$; $12/2 = 6\,\text{mA}$ with $2\,\text{k}\Omega$.`, T`$8.25\,\text{mA}$ into $4 \parallel 2 \parallel 10 = 1.176\,\text{k}\Omega$: $V_b = 9.71\,\text{V}$.`], idea: IDEA.conv}),
        ex(15, 10, 'Superposition for a node voltage', T`Using superposition, determine $V_b$ for the circuit shown in Figure 6.9.10.`, [['$V_b$', 'V', vn(2), 1, 8.18]], [H.sup]),
        ex(16, 10, 'Superposition for a current', 'Using superposition, find the current through the 3 kΩ resistor for the circuit of Figure 6.9.10.', [['$I_{3k}$', 'mA', ir(2, 0, 3 * k), 1e3]], [H.sup]),
        ex(17, 11, 'Superposition with current sources', 'Using superposition, find the current through the 3 kΩ resistor for the circuit of Figure 6.9.11.', [['$I_{3k}$', 'mA', ir(1, 2, 3 * k), 1e3, 2.55]], [H.sup]),
        ex(18, 11, 'Superposition for a voltage difference', T`Using superposition, determine $V_{ab}$ for the circuit shown in Figure 6.9.11.`, [['$V_{ab}$', 'V', vn(1, 2)]], [H.sup]),
        ex(19, 12, 'Superposition, mixed sources', T`Using superposition, determine $V_b$ for the circuit shown in Figure 6.9.12.`, [['$V_b$', 'V', vn(2), 1, 4.2]], [H.sup]),
        ex(20, 12, 'Superposition for the 4 kΩ', 'Using superposition, find the current through the 4 kΩ resistor for the circuit of Figure 6.9.12.', [['$I_{4k}$', 'mA', ir(2, 0, 4 * k), 1e3]], [H.sup]),
        ex(21, 13, 'Superposition for the 30 kΩ', 'Using superposition, find the current through the 30 kΩ resistor for the circuit of Figure 6.9.13.', [['$I_{30k}$', 'mA', ir(1, 2, 30 * k), 1e3, 1.25]], [H.sup]),
        ex(22, 13, 'Superposition at node a', T`Using superposition, determine $V_a$ for the circuit shown in Figure 6.9.13.`, [['$V_a$', 'V', vn(1), 1, 49.5]], [H.sup]),
        ex(23, 14, 'Superposition for a small difference', T`Using superposition, determine $V_{ba}$ for the circuit shown in Figure 6.9.14.`, [['$V_{ba}$', 'V', vn(2, 1), 1, 0.7]], [H.sup]),
        ex(24, 14, 'Superposition for the 10 kΩ', 'Using superposition, find the current through the 10 kΩ resistor for the circuit of Figure 6.9.14.', [['$I_{10k}$', 'mA', ir(2, 0, 10 * k), 1e3]], [H.sup]),
        ex(25, 15, 'Superposition with a reversed battery', 'Using superposition, find the current through the 1.5 kΩ resistor for the circuit of Figure 6.9.15.', [['$I_{1.5k}$', 'mA', ir(2, 3, 1.5 * k), 1e3, 8.09]], [H.sup, 'Mind the 9 V battery: its positive end is at ground.']),
        ex(26, 15, 'Superposition for V_ab', T`Using superposition, determine $V_{ab}$ for the circuit shown in Figure 6.9.15.`, [['$V_{ab}$', 'V', vn(1, 2)]], [H.sup]),
        ex(27, 16, 'Superposition with large sources', T`Using superposition, determine $V_b$ for the circuit shown in Figure 6.9.16.`, [['$V_b$', 'V', vn(2), 1, 42.7]], [H.sup]),
        ex(28, 16, 'Superposition for the 200 Ω', 'Using superposition, find the current through the 200 Ω resistor for the circuit of Figure 6.9.16.', [['$I_{200}$', 'mA', ir(1, 2, 200), 1e3]], [H.sup]),
        ex(29, 17, 'Superposition for the 4 kΩ', 'Using superposition, find the current through the 4 kΩ resistor for the circuit of Figure 6.9.17.', [['$I_{4k}$', 'mA', ir(2, 0, 4 * k), 1e3, 0.696]], [H.sup, 'Mind the 24 V battery: its positive end is at ground.']),
        ex(30, 17, 'Superposition at node b', T`Using superposition, determine $V_b$ for the circuit shown in Figure 6.9.17.`, [['$V_b$', 'V', vn(2)]], [H.sup]),
        {n: 31, title: 'Conversions instead of superposition?', figs: ['6.9.17'], text: T`Is it possible to determine $V_b$ in Figure 6.9.17 by using source conversions instead of superposition?`, parts: [btext('Possible? (yes or no)', 'yes')],
            hints: [H.conv], steps: ['Yes: convert each battery with its series resistor (10 V with 2 kΩ, 24 V with 10 kΩ) into a current source; then every branch is in parallel between b and ground.'], idea: IDEA.conv, verify: () => [null]},
        ex(32, 18, 'Superposition on a ladder', T`Using superposition, determine $V_{bc}$ for the circuit shown in Figure 6.9.18.`, [['$V_{bc}$', 'V', vn(2, 3)]], [H.sup]),
        ex(33, 18, 'Superposition for the 10 kΩ', 'Using superposition, find the current through the 10 kΩ resistor for the circuit of Figure 6.9.18.', [['$I_{10k}$', 'mA', ir(2, 0, 10 * k), 1e3, 1.17]], [H.sup]),
        ex(34, 19, 'Superposition on a long ladder', 'Using superposition, find the currents through the 100 Ω and 700 Ω resistors for the circuit shown in Figure 6.9.19.', [['$I_{100}$', 'mA', ir(1, 2, 100), 1e3, undefined, true], ['$I_{700}$', 'mA', ir(4, 5, 700), 1e3, undefined, true]], [H.sup]),
        ex(35, 19, 'A voltage across the ladder', T`Using superposition, determine $V_{bd}$ for the circuit shown in Figure 6.9.19.`, [['$V_{bd}$', 'V', vn(2, 4), 1, -15.65]], [H.sup]),
        {n: 36, title: 'Conversions on the ladder?', figs: ['6.9.19'], text: T`Is it possible to determine $V_{bd}$ in Figure 6.9.19 by using source conversions instead of superposition?`, parts: [btext('Possible? (yes or no)', 'yes')],
            hints: [H.conv, H.thev], steps: ['Yes: the ladder can be collapsed from either end with conversions and series-parallel steps, giving Thévenin equivalents seen from c; with V_c known, V_b and V_d follow from dividers.'], idea: IDEA.conv, verify: () => [null]},
        ex(37, 20, 'Superposition with sources behind resistors', T`Using superposition, determine $V_{ad}$ for the circuit shown in Figure 6.9.20.`, [['$V_{ad}$', 'V', vn(1, 4), 1, -11.6]], [H.sup]),
        ex(38, 20, 'Superposition for the 20 kΩ', 'Using superposition, find the current through the 20 kΩ resistor for the circuit shown in Figure 6.9.20.', [['$I_{20k}$', 'mA', ir(3, 4, 20 * k), 1e3, undefined, true]], [H.sup]),
        ex(39, 21, 'Two current sources pulling down', 'Using superposition, find the current through the 12 kΩ resistor for the circuit shown in Figure 6.9.21.', [['$I_{12k}$', 'mA', ir(1, 0, 12 * k), 1e3, 4.03, true], btext('Direction through the 12 kΩ (up or down)', 'up')], [H.sup]),
        ex(40, 21, 'A negative node voltage', T`Using superposition, determine $V_b$ for the circuit shown in Figure 6.9.21.`, [['$V_b$', 'V', vn(2)]], [H.sup]),
        ex(41, 22, 'A nearly balanced node', T`Using superposition, determine $V_b$ for the circuit shown in Figure 6.9.22.`, [['$V_b$', 'mV', vn(2), 1e3, 38.7]], [H.sup]),
        ex(42, 22, 'Superposition for the 100 Ω', 'Using superposition, find the current through the 100 Ω resistor for the circuit of Figure 6.9.22.', [['$I_{100}$', 'mA', ir(1, 0, 100), 1e3]], [H.sup]),
        ex(43, 23, 'Superposition for the 5 kΩ', 'Using superposition, find the current through the 5 kΩ resistor for the circuit of Figure 6.9.23.', [['$I_{5k}$', 'mA', ir(1, 2, 5 * k), 1e3, 1.19], btext('Direction (left to right, or right to left)', ['left to right', 'a to b', 'l to r'], 'left to right')], [H.sup]),
        ex(44, 23, 'Superposition at node c', T`Using superposition, determine $V_c$ for the circuit shown in Figure 6.9.23.`, [['$V_c$', 'V', vn(3)]], [H.sup]),
        ...[[45, 24, 'Thévenin', '4 kΩ', [24, 3], [7.2, 6.2]], [46, 24, 'Norton', '4 kΩ', [24, 3], null], [47, 25, 'Norton', '12 kΩ', [25, 1], [2, 3]], [48, 25, 'Thévenin', '12 kΩ', [25, 1], null], [49, 26, 'Thévenin', '20 kΩ', [26, 2, 4e3], [5.71, 1.71]],
            [50, 26, 'Norton', '4 kΩ', [26, 2, 20e3], null], [51, 27, 'Norton', '40 Ω', [27, 2], [1.538, 13]], [52, 27, 'Thévenin', '10 Ω', [27, 1, null, 40], null], [53, 28, 'Norton', '12 kΩ', [28, 1, 6e3], [66.7, 3]]].map(([n, fig, kind, load, [f, node, other, alt], printed]) => {
            let net = F[f];
            if (f === 26) net = [...net, ['R', 2, 0, other]];
            if (f === 27) net = alt ? [['I', 0, 1, 2], ['R', 1, 2, 3], ['R', 2, 0, 40]] : [...net, ['R', 1, 0, 10]];
            if (f === 28) net = [...net, ['R', 1, 0, other]];
            const t = thev(net, node), ohms = t.rth >= 1e3, mA = Math.abs(t.isc) < 0.1, micro = Math.abs(t.isc) < 1e-3;
            const rPart = bnum(kind === 'Thévenin' ? '$R_{Th}$' : '$R_N$', ohms ? t.rth / 1e3 : t.rth, ohms ? 'kΩ' : 'Ω');
            const sPart = kind === 'Thévenin' ? bnum('$E_{Th}$', t.vth, 'V') : bnum('$I_N$ (size)', Math.abs(t.isc) * (micro ? 1e6 : mA ? 1e3 : 1), micro ? 'µA' : mA ? 'mA' : 'A');
            return {n, title: `${kind} equivalent driving the ${load}`, figs: [`6.9.${fig}`], text: `${fig === 25 && n === 47 ? 'For the circuit of Figure 6.9.25' : `Given the circuit shown in Figure 6.9.${fig}`}, determine the ${kind} equivalent circuit driving the ${load} resistor.`,
                parts: [sPart, rPart], printed, hints: [H.thev, ...(kind === 'Norton' ? [H.norton] : [])],
                steps: [T`Remove the ${load}. Open-circuit voltage: $E_{Th} = ${tf(t.vth, 4)}\,\text{V}$.`, T`With the sources set to zero, $R_{Th} = ${tf(ohms ? t.rth / 1e3 : t.rth, 4)}\,${ohms ? '\\text{k}' : ''}\Omega$.`].concat(kind === 'Norton' ? [T`$|I_N| = |E_{Th}|/R_{Th} = ${tf(Math.abs(t.vth / t.rth) * (micro ? 1e6 : mA ? 1e3 : 1), 4)}\,${U(micro ? 'µA' : mA ? 'mA' : 'A')}$${t.vth < 0 ? ', pointing down: the network pulls node a below ground' : ''}.`] : []).concat(n === 47 ? ['(The book places this question on Figure 6.9.24, which has no 12 kΩ resistor; its answer matches Figure 6.9.25.)'] : []),
                idea: IDEA.thev, verify: () => { const v = thev(net, node); return kind === 'Thévenin' ? [v.isc * v.rth, (ohms ? v.rth / 1e3 : v.rth)] : [Math.abs(v.vth / v.rth) * (micro ? 1e6 : mA ? 1e3 : 1), ohms ? v.rth / 1e3 : v.rth]; }};
        }),
        ...[[54, 24, [24, 3], 4e3, '4 kΩ', null, 58], [55, 25, [25, 1], 12e3, '12 kΩ', 1.92, 59], [56, 27, [27, 2], 40, '40 Ω', null, 60], [57, 28, [28, 1, 'six'], 6e3, '6 kΩ', 4.27, 61]].flatMap(([n, fig, [f, node, which], load, name, printed, n2]) => {
            let net = F[f];
            if (f === 27) net = [...net, ['R', 1, 0, 10]];
            if (f === 28) net = [...net, ['R', 1, 0, 12e3]];
            const t = thev(net, node), P = R => t.vth ** 2 * R / (t.rth + R) ** 2, unitP = Math.abs(P(load)) < 1e-3 ? ['µW', 1e6] : Math.abs(P(load)) < 1 ? ['mW', 1e3] : ['W', 1];
            const r = t.rth >= 1e3 ? [t.rth / 1e3, 'kΩ'] : [t.rth, 'Ω'];
            return [{n, title: `Power in the ${name}`, figs: [`6.9.${fig}`], text: `Given the circuit of Figure 6.9.${fig}, determine the power in the ${name} resistor. If this resistor could be replaced with any other value, could it take more power?`,
                parts: [bnum('$P$', P(load) * unitP[1], unitP[0]), btext('More power possible? (yes or no)', 'yes')], printed: printed ? [printed, null] : undefined, hints: [H.thev, H.mpt],
                steps: [T`Thévenin seen by the ${name}: $E_{Th} = ${tf(t.vth, 4)}\,\text{V}$, $R_{Th} = ${tf(r[0], 4)}\,${U(r[1])}$.`, T`$P = \dfrac{E_{Th}^2 R_L}{(R_{Th} + R_L)^2} = ${tf(P(load) * unitP[1], 4)}\,${U(unitP[0])}$. Yes: $R_L \ne R_{Th}$, so matching would give more.`], idea: IDEA.mpt,
                verify: () => { const s = dcSolve([...net, ['R', node, 0, load]]); return [s.v(node) ** 2 / load * unitP[1], null]; }},
            {n: n2, title: `Maximum power into the ${name}`, figs: [`6.9.${fig}`], text: `Consider the ${name} resistor to be the load in Figure 6.9.${fig}. Determine a new value for the load to achieve maximum load power, and that maximum power.`,
                parts: [bnum('Best load', r[0], r[1]), bnum('$P_{\\max}$', t.vth ** 2 / (4 * t.rth) * unitP[1], unitP[0])], printed: n2 === 61 ? [4, 4.44] : undefined, hints: [H.mpt],
                steps: [T`Match the load to $R_{Th} = ${tf(r[0], 4)}\,${U(r[1])}$.`, T`$P_{\max} = \dfrac{(${tf(t.vth, 4)})^2}{4 \times ${tf(t.rth, 4)}} = ${tf(t.vth ** 2 / (4 * t.rth) * unitP[1], 4)}\,${U(unitP[0])}$.`].concat(n2 === 59 ? ['(The book prints 1.92 mW here, the answer to problem 55; the maximum is 3 mW.)'] : []), idea: IDEA.mpt,
                verify: () => { let best = 0, bestR = 0; for (let i = 1; i < 400; i++) { const R = t.rth * i / 100, s = dcSolve([...net, ['R', node, 0, R]]), P = s.v(node) ** 2 / R; if (P > best) { best = P; bestR = R; } } return [bestR >= 1e3 ? bestR / 1e3 : bestR, best * unitP[1]]; }}];
        }),
        ...[[62, 15, 'only current sources', [['6 V with 200 Ω', 6, 200], ['9 V with 1.5 kΩ', 9, 1.5e3]], null], [63, 17, 'only current sources', [['10 V with 2 kΩ', 10, 2e3], ['24 V with 10 kΩ', 24, 10e3]], [5, 2.4]],
            [64, 21, 'only voltage sources', [['6 mA with its 8 kΩ (24 kΩ ∥ 12 kΩ)', 6e-3, 8e3], ['2 mA with 25 kΩ', 2e-3, 25e3]], null], [65, 23, 'only voltage sources', [['2 mA with 20 kΩ', 2e-3, 20e3], ['0.4 mA with 3 kΩ', 0.4e-3, 3e3]], [40, 1.2]],
            [70, 33, 'only current sources', [['25 V with 2 kΩ', 25, 2e3], ['10 V with 5 kΩ', 10, 5e3], ['30 V with 15 kΩ', 30, 15e3]], null], [76, 34, 'only voltage sources', [['15 mA with 50 Ω', 15e-3, 50], ['35 mA with 25 Ω', 35e-3, 25], ['8 mA with 40 Ω', 8e-3, 40]], null],
            [79, 35, 'only voltage sources', [['300 mA with 40 Ω', 0.3, 40], ['20 mA with 100 Ω', 20e-3, 100], ['10 mA with 50 Ω', 10e-3, 50], ['50 mA with 25 Ω', 50e-3, 25]], null]].map(([n, fig, what, pairs, printed]) => {
            const toV = what === 'only voltage sources', unit = toV ? 'V' : 'mA', val = ([, x, r]) => toV ? x * r : x / r * 1e3;
            return {n, title: `Redesign with ${what}`, figs: [`6.9.${fig}`], text: `Redesign the circuit of Figure 6.9.${fig} so that it uses ${what} and gives the same component currents and voltages. Give the size of each converted source.`,
                parts: pairs.map(q => bnum(`From ${q[0]}`, val(q), unit)), printed, hints: [H.conv], steps: pairs.map(q => T`${q[0]} becomes $${tf(val(q))}\,\text{${unit}}$ ${toV ? 'in series with' : 'in parallel with'} the same resistance.`), idea: IDEA.conv,
                changes: 'Wording lightly edited; the redesign is checked through the size of each converted source. The figure is the book’s own. Answers worked out and checked independently; hints and worked steps added.',
                verify: () => pairs.map(([, x, r]) => toV ? thev([['I', 0, 1, x], ['R', 1, 0, r]], 1).vth : thev([['V', 1, 2, x], ['R', 2, 0, r]], 1).isc * 1e3)};
        }),
        ...[[66, 29, 'delta', 'Y', [100, 1000, 500], ['$R_X$', '$R_Y$', '$R_Z$']], [67, 30, 'pi', 'T', [400, 1000, 3000], ['Left arm', 'Right arm', 'Centre to common']]].map(([n, fig, from, to, [a, b, c], labels]) => {
            // delta X–Y = a, Y–Z (or the right shunt) = b-or-c … arranged so each arm = product of its two neighbours / sum
            const s = a + b + c, arms = n === 66 ? [a * c / s, a * b / s, b * c / s] : [a * b / s, c * b / s, a * c / s];
            const unitK = Math.max(...arms) >= 1e3;
            return {n, title: `${from} to ${to}`, figs: [`6.9.${fig}`], text: `Convert the ${from} network of Figure 6.9.${fig} into a ${to} network.`, parts: arms.map((v, i) => bnum(labels[i], v, 'Ω')),
                hints: [H.dy], steps: [T`Sum of the three: $${s}\,\Omega$.`, arms.map((v, i) => T`${labels[i]}: $${tf(v, 4)}\,\Omega$`).join(', ') + '.'], idea: 'Delta and Y networks are interchangeable: the right resistor values make every terminal pair look the same.',
                verify: () => { const net = n === 66 ? [['R', 1, 2, a], ['R', 2, 3, b], ['R', 1, 3, c]] : [['R', 1, 3, a], ['R', 1, 2, b], ['R', 2, 3, c]];
                    const [p, q, r] = n === 66 ? [[1, 2], [2, 3], [1, 3]] : [[1, 2], [2, 3], [1, 3]], Rpq = pair(net, ...p), Rqr = pair(net, ...q), Rpr = pair(net, ...r);
                    return n === 66 ? [(Rpq + Rpr - Rqr) / 2, (Rpq + Rqr - Rpr) / 2, (Rqr + Rpr - Rpq) / 2] : [(Rpq + Rpr - Rqr) / 2, (Rpq + Rqr - Rpr) / 2, (Rqr + Rpr - Rpq) / 2]; }};
        }),
        {n: 68, title: 'Y to delta', figs: ['6.9.31'], text: 'Convert the Y network of Figure 6.9.31 into a delta network.', parts: [bnum('$R_{XY}$', 17, 'kΩ'), bnum('$R_{YZ}$', 34, 'kΩ'), bnum('$R_{XZ}$', 6.8, 'kΩ')],
            hints: [H.dy], steps: [T`Pairwise products: $2 \times 10 + 10 \times 4 + 4 \times 2 = 68\,\text{k}\Omega^2$.`, T`$R_{XY} = 68/4 = 17$, $R_{YZ} = 68/2 = 34$, $R_{XZ} = 68/10 = 6.8\,\text{k}\Omega$.`], idea: 'Delta and Y networks are interchangeable: the right resistor values make every terminal pair look the same.',
            verify: () => { const y = [['R', 1, 4, 2e3], ['R', 2, 4, 10e3], ['R', 3, 4, 4e3]], d = [['R', 1, 2, 17e3], ['R', 2, 3, 34e3], ['R', 1, 3, 6.8e3]];
                return [17 * pair(y, 1, 2) / pair(d, 1, 2), 34 * pair(y, 2, 3) / pair(d, 2, 3), 6.8 * pair(y, 1, 3) / pair(d, 1, 3)]; }},
        {n: 69, title: 'T to pi', figs: ['6.9.32'], text: 'Convert the T network of Figure 6.9.32 into a pi network.', parts: [bnum('Series (between the terminals)', 800, 'Ω'), bnum('Left shunt', 160000 / 600, 'Ω'), bnum('Right shunt', 3200, 'Ω')],
            hints: [H.dy], steps: [T`Pairwise products: $50 \times 600 + 600 \times 200 + 200 \times 50 = 160\,000\,\Omega^2$.`, T`Series: $160\,000/200 = 800\,\Omega$; left shunt (opposite the right arm): $160\,000/600 = 266.7\,\Omega$; right shunt: $160\,000/50 = 3200\,\Omega$.`], idea: 'Delta and Y networks are interchangeable: the right resistor values make every terminal pair look the same.',
            verify: () => { const t = [['R', 1, 4, 50], ['R', 2, 4, 600], ['R', 3, 4, 200]], p = [['R', 1, 2, 800], ['R', 1, 3, 160000 / 600], ['R', 2, 3, 3200]];
                return [800 * pair(t, 1, 2) / pair(p, 1, 2), 160000 / 600 * pair(t, 1, 3) / pair(p, 1, 3), 3200 * pair(t, 2, 3) / pair(p, 2, 3)]; }},
        ex(71, 33, 'Any technique: the 9 kΩ', 'Using any combination of techniques, find the current through the 9 kΩ resistor for the circuit of Figure 6.9.33.', [['$I_{9k}$', 'mA', ir(2, 3, 9 * k), 1e3, undefined, true]], [H.sup, 'Nodal analysis at b, c and d also works well here.']),
        ex(72, 33, 'Any technique: V_bc', T`Using any combination of techniques, determine $V_{bc}$ for the circuit shown in Figure 6.9.33.`, [['$V_{bc}$', 'V', vn(2, 3)]], [H.sup]),
        {n: 73, title: 'Conversions alone?', figs: ['6.9.33'], text: T`Is it possible to determine $V_{bc}$ in Figure 6.9.33 by using just source conversions?`, parts: [btext('Possible? (yes or no)', 'no')],
            hints: ['After converting every source, can the network be reduced to one pair of nodes?'], steps: ['No: even after every conversion, nodes a, b, c and d stay interconnected through the 3 kΩ, 9 kΩ, 10 kΩ and the 15 kΩ path, so there is no single pair of nodes to collapse to. It needs superposition or nodal analysis.'], verify: () => [null]},
        ex(74, 34, 'Three sources between two nodes', 'Using superposition, find the current through the 25 Ω resistor for the circuit of Figure 6.9.34.', [['$I_{25}$', 'mA', ir(1, 2, 25), 1e3, undefined, true]], [H.sup]),
        ex(75, 34, 'The voltage between the nodes', T`Using superposition, find $V_{ab}$ in the circuit of Figure 6.9.34.`, [['$V_{ab}$', 'V', vn(1, 2)]], [H.sup]),
        {n: 77, title: 'Conversions or superposition?', figs: ['6.9.35'], text: T`Could $V_{bc}$ in Figure 6.9.35 be found by just source conversions? By just superposition?`, parts: [btext('Just source conversions? (yes or no)', 'no'), btext('Just superposition? (yes or no)', 'yes')],
            hints: ['Superposition works for any linear circuit; conversions only help when the result collapses to series or parallel parts.'], steps: ['Conversions alone: no; the three nodes a, b and c form a loop with a shunt at each, which never collapses to series or parallel parts.', 'Superposition alone: yes, it applies to any linear circuit, although each of the five sources then needs its own (series-parallel) analysis.'], verify: () => [null, null]},
        ex(78, 35, 'Five sources, one resistor', 'Using any combination of techniques, find the current through the 100 Ω resistor for the circuit shown in Figure 6.9.35.', [['$I_{100}$', 'mA', ir(1, 0, 100), 1e3, undefined, true]], [H.sup, 'Nodal analysis with three unknowns (a, b, c) is the quickest route.']),
        {n: 80, title: 'Thévenin and Norton driving the 40 Ω', figs: ['6.9.16'], text: 'Determine the Thévenin and Norton equivalents driving the 40 Ω resistor for the circuit shown in Figure 6.9.16.', parts: [bnum('$E_{Th}$', 1.85 / (1 / 200 + 1 / 75), 'V'), bnum('$R_{Th}$', 1 / (1 / 200 + 1 / 75), 'Ω'), bnum('$I_N$', 1.85, 'A')],
            hints: [H.thev, H.norton], steps: [T`Without the 40 Ω: $R_{Th} = 200 \parallel 75 = 54.55\,\Omega$.`, T`Short b: $I_N = 50/200 + 120/75 = 1.85\,\text{A}$, so $E_{Th} = 1.85 \times 54.55 = 100.9\,\text{V}$.`], idea: IDEA.thev,
            verify: () => { const t = thev([['V', 1, 0, 50], ['R', 1, 2, 200], ['R', 2, 3, 75], ['V', 3, 0, 120]], 2); return [t.vth, t.rth, t.isc]; }},
        {n: 81, title: 'Thévenin and Norton driving the 12 kΩ', figs: ['6.9.17'], text: 'Determine the Thévenin and Norton equivalents driving the 12 kΩ resistor for the circuit shown in Figure 6.9.17.', parts: [bnum('$E_{Th}$', 2.6 / 0.85, 'V'), bnum('$R_{Th}$', 1 / 0.85, 'kΩ'), bnum('$I_N$', 2.6, 'mA')],
            hints: [H.thev, H.norton], steps: [T`Without the 12 kΩ: $R_{Th} = 2 \parallel 10 \parallel 4 = 1.176\,\text{k}\Omega$.`, T`Short b: $I_N = 10/2 - 24/10 = 2.6\,\text{mA}$; $E_{Th} = 2.6 \times 1.176 = 3.06\,\text{V}$.`], idea: IDEA.thev,
            verify: () => { const t = thev([['V', 1, 0, 10], ['R', 1, 2, 2e3], ['R', 2, 3, 10e3], ['V', 0, 3, 24], ['R', 2, 0, 4e3]], 2); return [t.vth, t.rth / 1e3, t.isc * 1e3]; }},
        {n: 82, title: 'Is the 4 kΩ the best load?', figs: ['6.9.26'], text: 'Given the circuit of Figure 6.9.26, is the 4 kΩ resistor the value that takes maximum power? If not, find the value that does, and that power.', parts: [btext('Already optimal? (yes or no)', 'no'), bnum('Best value', 60 / 23, 'kΩ'), bnum('$P_{\\max}$', (200 / 23) ** 2 / (4 * 60 / 23), 'mW')],
            hints: [H.thev, H.mpt], steps: [T`Seen by the 4 kΩ: $R_{Th} = 3 \parallel 20 = 2.609\,\text{k}\Omega$, $E_{Th} = 10\dfrac{20}{23} = 8.696\,\text{V}$.`, T`Not optimal: use $2.609\,\text{k}\Omega$ for $P_{\max} = \dfrac{8.696^2}{4 \times 2.609} = 7.25\,\text{mW}$.`], idea: IDEA.mpt,
            verify: () => { const t = thev([['V', 1, 0, 10], ['R', 1, 2, 3e3], ['R', 2, 0, 20e3]], 2); return [null, t.rth / 1e3, t.vth ** 2 / (4 * t.rth) * 1e3]; }},
        {n: 83, title: 'Four branches, one source', figs: ['6.9.36'], text: 'For the circuit of Figure 6.9.36, determine an equivalent circuit using just a single voltage source (and one resistor) between a and ground.', parts: [bnum('$E$', (50 / 200 + 12 / 60 + 24 / 100 + 80 / 150) / (1 / 200 + 1 / 60 + 1 / 100 + 1 / 150), 'V'), bnum('$R$', 1 / (1 / 200 + 1 / 60 + 1 / 100 + 1 / 150), 'Ω')],
            hints: [H.conv, 'Convert each branch into a current source, add the currents and the conductances, then convert back.'], steps: [T`Currents: $0.25 + 0.2 + 0.24 + 0.5333 = 1.2233\,\text{A}$; conductances: $0.03833\,\text{S}$, so $R = 26.09\,\Omega$.`, T`$E = 1.2233 \times 26.09 = 31.91\,\text{V}$ in series with $26.09\,\Omega$.`], idea: IDEA.conv,
            verify: () => { const t = thev(F[36], 1); return [t.vth, t.rth]; }}
    ].map(e => e.n >= 70 ? {...e, level: 2, minutes: '15–30 min'} : e));
}

/* ===================== Chapter 7 · Nodal and mesh analysis, dependent sources =====================
   Many figures repeat circuits from chapters 5 and 6 (and keep their netlists). "Write the equations" exercises are
   checked through their solution: the mesh currents (clockwise, one per window) or the node voltages. The Challenge
   exercises (81 on) are filed at Level 2. */
Object.assign(BOOKS['fiore-dc'].figures, Object.fromEntries([
    [1, 538, 278, 'A 9 V source at a; 1 kΩ from a to b; 3 kΩ from b to ground; 2 kΩ from b to c; a 12 V source at c.'],
    [2, 538, 274, 'A 6 V source at a; 200 Ω from a to b; 500 Ω from b to ground; 1.5 kΩ from b to c; a 9 V source with its positive end at ground, so c is below ground.'],
    [3, 556, 276, 'A 50 V source at a; 200 Ω from a to b; 40 Ω from b to ground; 75 Ω from b to c; a 120 V source at c.'],
    [4, 422, 398, 'A 9 V source at a; 4 kΩ from a to b; 2 kΩ from b to c with a 12 V source from c (positive) to ground; 10 kΩ from b to ground.'],
    [5, 500, 390, 'A 10 V source at a; 2 kΩ from a to b; 10 kΩ from b to c with a 24 V source whose positive end is at ground; 4 kΩ and 12 kΩ from b to ground.'],
    [6, 634, 298, 'A 20 V source at a; 7.5 kΩ a–b; 10 kΩ b–ground; 8 kΩ b–c; 15 kΩ c–ground; 20 kΩ c–d; a 30 V source at d.'],
    [7, 672, 304, 'A 60 V source at a; 100 Ω a–b; 200 Ω b–ground; 300 Ω b–c; 400 Ω c–ground; 500 Ω c–d; 600 Ω d–ground; 700 Ω d–e; a 150 V source at e.'],
    [8, 614, 554, 'Node a connects through 5 kΩ to a 20 V source to ground; 7.5 kΩ a–b; 10 kΩ b–ground; 8 kΩ b–c; 15 kΩ c–ground; 20 kΩ c–d; d connects through 3 kΩ to a 30 V source to ground; 25 kΩ from a to d across the top.'],
    [9, 576, 558, 'Nodes a, b, c, d along the middle: 3 kΩ a–b, 9 kΩ b–c, 10 kΩ c–d; a 30 V battery from a to e (positive at e) and 15 kΩ from e to d; 2 kΩ from a to a 25 V source to ground; 4 kΩ b–ground; 5 kΩ from c to a 10 V source whose positive end is at ground; 7 kΩ d–ground.'],
    [10, 518, 388, 'A bridge on a 100 V source at a: 5 kΩ a–b and 2 kΩ b–ground; 7.5 kΩ a–c and 15 kΩ c–ground; 600 Ω between b and c.'],
    [11, 518, 388, 'A bridge on a 24 V source at a: 2 kΩ a–b and 8 kΩ b–ground; 800 Ω a–c and 400 Ω c–ground; 22 kΩ between b and c.'],
    [12, 632, 304, 'An 11 kΩ and a 9 kΩ from a to ground; 3 kΩ from a to b; a 36 V source at b; another 9 kΩ and a 1 kΩ from b to ground.'],
    [13, 576, 286, 'A 20 V source at a; 6.8 kΩ a–b; 10 kΩ b–ground; 8.5 kΩ b–c; 30 kΩ c–ground; 20 kΩ c–d; 70 kΩ d–ground.'],
    [14, 596, 276, 'A 4 mA source pushing up into a; two 36 kΩ from a to ground; 30 kΩ from a to b; a 12 V source at b.'],
    [15, 596, 308, 'An 8 V source at a; 5 kΩ from a to b; 4 kΩ and 20 kΩ from b to ground; a 0.5 mA source pushing up into b.'],
    [16, 652, 292, 'A 5 mA source pushing up into a; 2 kΩ from a to ground; 3 kΩ from a to b; 6 kΩ from b to ground; a 3 mA source pulling down from b.'],
    [17, 710, 290, 'A 6 mA source pulling down from a; 24 kΩ and 12 kΩ from a to ground; 9 kΩ from a to b; 25 kΩ from b to ground; a 2 mA source pulling down from b.'],
    [18, 710, 322, 'A 12 mA source pushing up into a; 100 Ω from a to ground; 200 Ω from a to b; a 3 mA source pulling down from b; 50 Ω and 400 Ω from b to ground.'],
    [19, 710, 372, 'A 2 mA source pushing up into a; 20 kΩ from a to ground; 15 kΩ from a to c and 25 kΩ from c to ground; 5 kΩ from a to b; 3 kΩ from b to ground; a 0.4 mA source pushing up into b.'],
    [20, 576, 516, 'Between nodes a and b: 25 Ω, 100 Ω and a 35 mA source pointing from a to b; a 15 mA source pushing up into a and 50 Ω from a to ground; an 8 mA source pulling down from b and 40 Ω from b to ground.'],
    [21, 712, 416, 'Between a and c: 40 Ω and a 300 mA source pointing from c to a; 10 Ω a–b and 250 Ω b–c; a 20 mA source pulling down from a and 100 Ω a–ground; a 10 mA source pushing up into b and 50 Ω b–ground; a 50 mA source pulling down from c and 25 Ω c–ground.'],
    [22, 558, 314, 'An 18 V source drives 75 Ω into node a, with 300 Ω from a to ground. A dependent voltage source of 20·Va drives 1 kΩ into node b, with 5 kΩ from b to ground.'],
    [23, 652, 292, 'A 24 V source drives 1 kΩ into node a, with 3 kΩ from a to ground. A dependent current source of 0.004·Va pulls current from node b to ground; 10 kΩ from b to ground; 2 kΩ from b to c; 8 kΩ from c to ground.'],
    [24, 576, 282, 'A 10 mA source pushes up into a; 20 kΩ from a to ground; 5 kΩ from a through an ammeter (current I, downward) to ground. A dependent voltage source of 150·I drives 50 Ω into b, with 600 Ω from b to ground.'],
    [25, 710, 298, 'A 40 mA source pushes up into a; 300 Ω from a to ground; 300 Ω from a through an ammeter (current I, downward) to ground. A dependent current source of 20·I pulls current from b to ground; 75 kΩ from b to ground; 1500 Ω from b to c; 10 kΩ from c to ground.'],
    [26, 652, 292, 'A 15 V source at a; 1 kΩ from a to ground; 600 Ω from a through an ammeter (current I, downward) to ground. A dependent voltage source of 30·I drives 1500 Ω to b, 2 kΩ from b to c and 5 kΩ from c to ground.'],
    [27, 462, 344, 'A 20 V source drives 2 kΩ into node a; 4 kΩ from a to ground; 6 kΩ from a to a dependent voltage source of 0.7·Va (positive at the top) to ground.'],
    [28, 460, 334, 'A 10 V source drives 1 kΩ into node a; 2 kΩ from a to ground carrying Ix downward; 3 kΩ from a to a dependent voltage source of 1000·Ix (positive at the top) to ground.'],
    [29, 576, 304, 'A 10 V source drives 8 kΩ into node a; 3 kΩ from a to ground; 4 kΩ from a to b; 2 kΩ from b to ground; a dependent current source of 0.002·Va pushing up into b.'],
    [30, 558, 390, 'A 0.1 V source drives 100 Ω into node a; current Ix flows from a into node b; 1 kΩ from b to ground; a dependent current source of 200·Ix flows from node c down into node b; 12 kΩ from c to ground.'],
    [31, 558, 390, 'A 0.1 V source drives 100 Ω into node a; current Ix flows from a into node b; 1 kΩ from b to ground; a dependent current source of 200·Ix flows from node c down into node b; 12 kΩ from c to ground.'],
    [32, 500, 370, 'A 1 V source at a; 1 MΩ from a to b; 100 Ω from b to ground; a dependent current source of 0.01·Vab flows from node c down into node b; 5 kΩ from c to ground.'],
    [33, 576, 390, 'A 1 V source drives 2 kΩ into node a; 300 MΩ from a to b; 1 kΩ from b to ground; a dependent current source of 0.003·Vab flows from node c down into node b; 5 kΩ from c to ground.'],
    [34, 536, 238, 'A 25 V source at a; 100 Ω from a to b; a 30 mA source pushing up into b; 91 Ω from b to c; an 80 V source with its positive end at c and 150 Ω from its negative end to ground.'],
    [35, 538, 470, 'Node a connects through 9 kΩ to an 18 V source to ground; 3.3 kΩ a–b; a 12 mA source from b to c; 22 kΩ c–d; 18 kΩ a–d across the top; 12 kΩ b–ground; 25 kΩ c–ground; d connects through 3 kΩ to a 24 V source to ground.'],
    [36, 536, 398, 'A 15 mA source pushing up into a; 50 Ω from a to ground; 100 Ω from a to b; an 8 mA source pulling down from b; 40 Ω from b to ground; a 35 V battery between a (positive) and b.'],
    [37, 652, 414, 'A 200 mA source pointing from c to a and 390 Ω between a and c; a 50 mA source pulling down from a and 120 Ω a–ground; 200 Ω a–b; a 100 mA source pushing up into b and 450 Ω b–ground; a 33 V battery from b to c (positive at c); 250 Ω c–ground.']
].map(([n, w, h, alt]) => [`7.6.${n}`, [w, h, alt]])));
{
    const k = 1e3, m = 1e-3;
    const F = {
        1: [['V', 1, 0, 9], ['R', 1, 2, k], ['R', 2, 0, 3 * k], ['R', 2, 3, 2 * k], ['V', 3, 0, 12]],
        2: [['V', 1, 0, 6], ['R', 1, 2, 200], ['R', 2, 0, 500], ['R', 2, 3, 1500], ['V', 0, 3, 9]],
        3: [['V', 1, 0, 50], ['R', 1, 2, 200], ['R', 2, 0, 40], ['R', 2, 3, 75], ['V', 3, 0, 120]],
        4: [['V', 1, 0, 9], ['R', 1, 2, 4 * k], ['R', 2, 3, 2 * k], ['V', 3, 0, 12], ['R', 2, 0, 10 * k]],
        5: [['V', 1, 0, 10], ['R', 1, 2, 2 * k], ['R', 2, 3, 10 * k], ['V', 0, 3, 24], ['R', 2, 0, 4 * k], ['R', 2, 0, 12 * k]],
        6: [['V', 1, 0, 20], ['R', 1, 2, 7.5 * k], ['R', 2, 0, 10 * k], ['R', 2, 3, 8 * k], ['R', 3, 0, 15 * k], ['R', 3, 4, 20 * k], ['V', 4, 0, 30]],
        7: [['V', 1, 0, 60], ['R', 1, 2, 100], ['R', 2, 0, 200], ['R', 2, 3, 300], ['R', 3, 0, 400], ['R', 3, 4, 500], ['R', 4, 0, 600], ['R', 4, 5, 700], ['V', 5, 0, 150]],
        8: [['V', 5, 0, 20], ['R', 1, 5, 5 * k], ['R', 1, 2, 7.5 * k], ['R', 2, 0, 10 * k], ['R', 2, 3, 8 * k], ['R', 3, 0, 15 * k], ['R', 3, 4, 20 * k], ['R', 4, 6, 3 * k], ['V', 6, 0, 30], ['R', 1, 4, 25 * k]],
        9: [['V', 5, 1, 30], ['R', 5, 4, 15 * k], ['R', 1, 2, 3 * k], ['R', 2, 3, 9 * k], ['R', 3, 4, 10 * k], ['R', 1, 6, 2 * k], ['V', 6, 0, 25], ['R', 2, 0, 4 * k], ['R', 3, 7, 5 * k], ['V', 0, 7, 10], ['R', 4, 0, 7 * k]],
        10: [['V', 1, 0, 100], ['R', 1, 2, 5 * k], ['R', 1, 3, 7.5 * k], ['R', 2, 3, 600], ['R', 2, 0, 2 * k], ['R', 3, 0, 15 * k]],
        11: [['V', 1, 0, 24], ['R', 1, 2, 2 * k], ['R', 1, 3, 800], ['R', 2, 3, 22 * k], ['R', 2, 0, 8 * k], ['R', 3, 0, 400]],
        12: [['V', 2, 0, 36], ['R', 1, 0, 11 * k], ['R', 1, 0, 9 * k], ['R', 1, 2, 3 * k], ['R', 2, 0, 9 * k], ['R', 2, 0, k]],
        13: [['V', 1, 0, 20], ['R', 1, 2, 6.8 * k], ['R', 2, 0, 10 * k], ['R', 2, 3, 8.5 * k], ['R', 3, 0, 30 * k], ['R', 3, 4, 20 * k], ['R', 4, 0, 70 * k]],
        14: [['I', 0, 1, 4 * m], ['R', 1, 0, 36 * k], ['R', 1, 0, 36 * k], ['R', 1, 2, 30 * k], ['V', 2, 0, 12]],
        15: [['V', 1, 0, 8], ['R', 1, 2, 5 * k], ['R', 2, 0, 4 * k], ['R', 2, 0, 20 * k], ['I', 0, 2, 0.5 * m]],
        16: [['I', 0, 1, 5 * m], ['R', 1, 0, 2 * k], ['R', 1, 2, 3 * k], ['R', 2, 0, 6 * k], ['I', 2, 0, 3 * m]],
        17: [['I', 1, 0, 6 * m], ['R', 1, 0, 24 * k], ['R', 1, 0, 12 * k], ['R', 1, 2, 9 * k], ['R', 2, 0, 25 * k], ['I', 2, 0, 2 * m]],
        18: [['I', 0, 1, 12 * m], ['R', 1, 0, 100], ['R', 1, 2, 200], ['I', 2, 0, 3 * m], ['R', 2, 0, 50], ['R', 2, 0, 400]],
        19: [['I', 0, 1, 2 * m], ['R', 1, 0, 20 * k], ['R', 1, 3, 15 * k], ['R', 3, 0, 25 * k], ['R', 1, 2, 5 * k], ['R', 2, 0, 3 * k], ['I', 0, 2, 0.4 * m]],
        20: [['I', 0, 1, 15 * m], ['R', 1, 0, 50], ['R', 1, 2, 100], ['R', 1, 2, 25], ['I', 1, 2, 35 * m], ['I', 2, 0, 8 * m], ['R', 2, 0, 40]],
        21: [['R', 1, 3, 40], ['I', 3, 1, 0.3], ['R', 1, 2, 10], ['R', 2, 3, 250], ['I', 1, 0, 20 * m], ['R', 1, 0, 100], ['I', 0, 2, 10 * m], ['R', 2, 0, 50], ['I', 3, 0, 50 * m], ['R', 3, 0, 25]],
        22: [['V', 1, 0, 18], ['R', 1, 2, 75], ['R', 2, 0, 300], ['E', 3, 0, 2, 0, 20], ['R', 3, 4, k], ['R', 4, 0, 5 * k]],
        23: [['V', 1, 0, 24], ['R', 1, 2, k], ['R', 2, 0, 3 * k], ['G', 3, 0, 2, 0, 0.004], ['R', 3, 0, 10 * k], ['R', 3, 4, 2 * k], ['R', 4, 0, 8 * k]],
        24: [['I', 0, 1, 10 * m], ['R', 1, 0, 20 * k], ['R', 1, 2, 5 * k], ['V', 2, 0, 0], ['H', 3, 0, 0, 150], ['R', 3, 4, 50], ['R', 4, 0, 600]],
        25: [['I', 0, 1, 40 * m], ['R', 1, 0, 300], ['R', 1, 2, 300], ['V', 2, 0, 0], ['F', 3, 0, 0, 20], ['R', 3, 0, 75 * k], ['R', 3, 4, 1500], ['R', 4, 0, 10 * k]],
        26: [['V', 1, 0, 15], ['R', 1, 0, k], ['R', 1, 2, 600], ['V', 2, 0, 0], ['H', 3, 0, 1, 30], ['R', 3, 4, 1500], ['R', 4, 5, 2 * k], ['R', 5, 0, 5 * k]],
        27: [['V', 1, 0, 20], ['R', 1, 2, 2 * k], ['R', 2, 0, 4 * k], ['R', 2, 3, 6 * k], ['E', 3, 0, 2, 0, 0.7]],
        28: [['V', 1, 0, 10], ['R', 1, 2, k], ['R', 2, 3, 2 * k], ['V', 3, 0, 0], ['R', 2, 4, 3 * k], ['H', 4, 0, 1, 1000]],
        29: [['V', 1, 0, 10], ['R', 1, 2, 8 * k], ['R', 2, 0, 3 * k], ['R', 2, 3, 4 * k], ['R', 3, 0, 2 * k], ['G', 0, 3, 2, 0, 0.002]],
        30: [['V', 1, 0, 0.1], ['R', 1, 2, 100], ['V', 2, 3, 0], ['R', 3, 0, k], ['F', 4, 3, 1, 200], ['R', 4, 0, 12 * k]],
        32: [['V', 1, 0, 1], ['R', 1, 2, 1e6], ['R', 2, 0, 100], ['G', 3, 2, 1, 2, 0.01], ['R', 3, 0, 5 * k]],
        33: [['V', 1, 0, 1], ['R', 1, 2, 2 * k], ['R', 2, 3, 300e6], ['R', 3, 0, k], ['G', 4, 3, 2, 3, 0.003], ['R', 4, 0, 5 * k]],
        34: [['V', 1, 0, 25], ['R', 1, 2, 100], ['I', 0, 2, 30 * m], ['R', 2, 3, 91], ['V', 3, 4, 80], ['R', 4, 0, 150]],
        35: [['V', 5, 0, 18], ['R', 1, 5, 9 * k], ['R', 1, 2, 3.3 * k], ['I', 2, 3, 12 * m], ['R', 3, 4, 22 * k], ['R', 1, 4, 18 * k], ['R', 2, 0, 12 * k], ['R', 3, 0, 25 * k], ['R', 4, 6, 3 * k], ['V', 6, 0, 24]],
        36: [['I', 0, 1, 15 * m], ['R', 1, 0, 50], ['R', 1, 2, 100], ['I', 2, 0, 8 * m], ['R', 2, 0, 40], ['V', 1, 2, 35]],
        37: [['I', 3, 1, 0.2], ['R', 1, 3, 390], ['I', 1, 0, 50 * m], ['R', 1, 0, 120], ['R', 1, 2, 200], ['I', 0, 2, 0.1], ['R', 2, 0, 450], ['V', 3, 2, 33], ['R', 3, 0, 250]]
    };
    F[31] = F[30];
    // the lettered nodes of each figure, where they are not simply a = 1, b = 2, …
    const NODE = {34: {a: 1, b: 2, c: 3}, 22: {a: 2, b: 4}, 23: {a: 2, b: 3, c: 4}, 24: {a: 1, b: 4}, 25: {a: 1, b: 3, c: 4}, 26: {a: 1, b: 4, c: 5}, 27: {a: 2}, 28: {a: 2}, 29: {a: 2, b: 3}, 30: {a: 2, b: 3, c: 4}, 31: {a: 2, b: 3, c: 4}, 33: {a: 2, b: 3, c: 4}};
    const nd = (fig, name) => NODE[fig]?.[name] ?? 'abcde'.indexOf(name) + 1;
    const zero = (net, j) => net.map((e, i) => (e[0] === 'V' || e[0] === 'I') && e[3] !== 0 && i !== j ? [e[0], e[1], e[2], 0] : e); // independent sources only
    const sources = net => net.map((e, j) => [e, j]).filter(([e]) => (e[0] === 'V' || e[0] === 'I') && e[3] !== 0);
    const sup = (net, f) => sources(net).reduce((s, [, j]) => s + f(dcSolve(zero(net, j))), 0);
    const V = (fig, a, b) => s => s.v(nd(fig, a)) - (b ? s.v(nd(fig, b)) : 0);
    const Ir = (a, b, r) => s => (s.v(a) - s.v(b)) / r; // by node numbers
    const thevV = net => dcSolve(net).v(1), thevR = net => 1 / dcSolve([...net.map(e => e[0] === 'R' ? e : [e[0], e[1], e[2], 0]), ['V', 1, 0, 1]]).i(net.filter(e => e[0] === 'V').length);
    const U = u => /Ω$/.test(u) ? (u.length > 1 ? `\\text{${u[0]}}` : '') + '\\Omega' : /^µ/.test(u) ? `\\mu\\text{${u.slice(1)}}` : `\\text{${u}}`;
    const H = {
        mesh: 'Mesh analysis: give each window of the circuit a clockwise current. Around each window, the IR drops (using the difference of the two mesh currents in a shared resistor) add up to the source rises.',
        node: 'Nodal analysis: pick ground, give every other unknown node a voltage, and write Kirchhoff’s current law at each one with currents expressed as (difference of node voltages)/R.',
        conv: 'A current source with a resistor in parallel converts to a voltage source with the same resistor in series, which suits mesh analysis.',
        dep: 'A dependent source’s value is set by another voltage or current in the circuit: treat it like an ordinary source in the equations, then add one equation tying it to its controlling quantity.'
    };
    const IDEA = {
        mesh: 'Mesh analysis turns a planar circuit into one equation per window; the shared resistors couple the equations.',
        node: 'Nodal analysis needs one equation per unknown node; voltage sources tied to ground remove unknowns for free.',
        dep: 'Dependent sources model amplifiers and transistors: the circuit is still linear, with one more equation for the control.'
    };
    /* An analysis exercise: q = [label, unit, f(s) signed in SI, scale, size only?]. The steps quote the solved node voltages. */
    const ex = (n, fig, title, text, qs, how, more = {}) => {
        const net = F[fig], s = dcSolve(net), val = q => { const v = q[2](s) * (q[3] || 1); return q[4] ? Math.abs(v) : v; };
        const named = Object.keys(NODE[fig] || {}).length ? Object.entries(NODE[fig]) : [...'abcde'].map((c, i) => [c, i + 1]).filter(([, i]) => net.some(e => e[1] === i || e[2] === i) && !(fig === 8 && i > 4) && !(fig === 9 && i > 5) && !(fig === 35 && i > 4));
        return {n, title, figs: [`7.6.${fig}`], text, parts: qs.map(q => bnum(q[0], val(q), q[1])), hints: [how, ...(more.hints || [])],
            steps: [T`Solving the equations: ${named.map(([c, i]) => T`$V_${c} = ${tf(s.v(i), 4)}\,\text{V}$`).join(', ')}.`, ...qs.map(q => T`${q[0]} $= ${tf(val(q), 4)}\,${U(q[1])}$.`)],
            idea: more.idea || (how === H.mesh ? IDEA.mesh : how === H.dep ? IDEA.dep : IDEA.node), verify: () => qs.map(q => { const v = sup(net, q[2]) * (q[3] || 1); return q[4] ? Math.abs(v) : v; }), ...(more.level ? {level: more.level, minutes: '15–30 min'} : {}), ...(more.changes ? {changes: more.changes} : {})};
    };
    /* "Write the mesh equations": checked through the clockwise mesh currents they solve to. */
    const meshes = (n, fig, list, note, more = {}) => ex(n, fig, 'Mesh equations', `Given the circuit in Figure 7.6.${fig}, write the mesh loop equations, using a clockwise current in each window, and solve them. Give the mesh currents.${note ? ' ' + note : ''}`,
        list.map(([label, f]) => [label, 'mA', f, 1e3]), H.mesh, {changes: 'Wording lightly edited; the equations are checked through the mesh currents they solve to. The figure is the book’s own. Answers worked out and checked independently; hints and worked steps added.', ...more});
    const nodes = (n, fig, names, more = {}) => ex(n, fig, 'Node equations', `Given the circuit in Figure 7.6.${fig}, write the node equations and solve them. Give the node voltages.`,
        names.map(c => [T`$V_${c}$`, 'V', V(fig, c)]), H.node, {changes: 'Wording lightly edited; the equations are checked through the node voltages they solve to. The figure is the book’s own. Answers worked out and checked independently; hints and worked steps added.', ...more});
    const items = [
        meshes(1, 1, [['$I_1$ (left window)', Ir(1, 2, k)], ['$I_2$ (right window)', Ir(2, 3, 2 * k)]]),
        ex(2, 1, 'Mesh analysis for a node voltage', T`Using mesh analysis, determine $V_b$ for the circuit shown in Figure 7.6.1.`, [[T`$V_b$`, 'V', V(1, 'b')]], H.mesh),
        ex(3, 1, 'Mesh analysis for a branch current', 'For the circuit shown in Figure 7.6.1, use mesh analysis to determine the current through the 1 kΩ resistor.', [['$I_{1k}$', 'mA', Ir(1, 2, k), 1e3, true]], H.mesh),
        meshes(4, 2, [['$I_1$ (left window)', Ir(1, 2, 200)], ['$I_2$ (right window)', Ir(2, 3, 1500)]]),
        ex(5, 2, 'Mesh analysis, a reversed source', T`Using mesh analysis, determine $V_b$ for the circuit shown in Figure 7.6.2.`, [[T`$V_b$`, 'V', V(2, 'b')]], H.mesh),
        ex(6, 2, 'Mesh analysis for the 500 Ω', 'For the circuit shown in Figure 7.6.2, use mesh analysis to determine the current through the 500 Ω resistor.', [['$I_{500}$', 'mA', Ir(2, 0, 500), 1e3, true]], H.mesh),
        meshes(7, 3, [['$I_1$ (left window)', Ir(1, 2, 200)], ['$I_2$ (right window)', Ir(2, 3, 75)]]),
        ex(8, 3, 'Mesh analysis with large sources', T`Using mesh analysis, determine $V_b$ for the circuit shown in Figure 7.6.3.`, [[T`$V_b$`, 'V', V(3, 'b')]], H.mesh),
        ex(9, 3, 'Mesh analysis for the 75 Ω', 'For the circuit shown in Figure 7.6.3, use mesh analysis to determine the current through the 75 Ω resistor.', [['$I_{75}$', 'mA', Ir(2, 3, 75), 1e3, true]], H.mesh),
        meshes(10, 4, [['$I_1$ (left window)', Ir(1, 2, 4 * k)], ['$I_2$ (right window)', Ir(2, 0, 10 * k)]]),
        ex(11, 4, 'Mesh analysis for V_bc', T`Using mesh analysis, determine $V_{bc}$ for the circuit shown in Figure 7.6.4.`, [[T`$V_{bc}$`, 'V', V(4, 'b', 'c')]], H.mesh),
        ex(12, 4, 'Mesh analysis for the 10 kΩ', 'For the circuit shown in Figure 7.6.4, use mesh analysis to determine the current through the 10 kΩ resistor.', [['$I_{10k}$', 'mA', Ir(2, 0, 10 * k), 1e3, true]], H.mesh),
        meshes(13, 5, [['$I_1$ (left window)', Ir(1, 2, 2 * k)], ['$I_2$ (middle window)', s => s.v(2) / (4 * k) + s.v(2) / (12 * k)], ['$I_3$ (right window)', Ir(2, 0, 12 * k)]]),
        ex(14, 5, 'Mesh analysis for V_ac', T`Using mesh analysis, determine $V_{ac}$ for the circuit shown in Figure 7.6.5.`, [[T`$V_{ac}$`, 'V', V(5, 'a', 'c')]], H.mesh),
        ex(15, 5, 'Mesh analysis for the 4 kΩ', 'For the circuit shown in Figure 7.6.5, use mesh analysis to determine the current through the 4 kΩ resistor.', [['$I_{4k}$', 'mA', Ir(2, 0, 4 * k), 1e3, true]], H.mesh),
        meshes(16, 6, [['$I_1$', Ir(1, 2, 7.5 * k)], ['$I_2$', Ir(2, 3, 8 * k)], ['$I_3$', Ir(3, 4, 20 * k)]], 'Number the windows from left to right.'),
        ex(17, 6, 'Three meshes: a node voltage', T`Using mesh analysis, determine $V_c$ for the circuit shown in Figure 7.6.6.`, [[T`$V_c$`, 'V', V(6, 'c')]], H.mesh),
        ex(18, 6, 'Three meshes: the 10 kΩ', 'For the circuit shown in Figure 7.6.6, use mesh analysis to determine the current through the 10 kΩ resistor.', [['$I_{10k}$', 'mA', Ir(2, 0, 10 * k), 1e3, true]], H.mesh),
        meshes(19, 7, [['$I_1$', Ir(1, 2, 100)], ['$I_2$', Ir(2, 3, 300)], ['$I_3$', Ir(3, 4, 500)], ['$I_4$', Ir(4, 5, 700)]], 'Number the windows from left to right.'),
        ex(20, 7, 'Four meshes: V_bd', T`Using mesh analysis, determine $V_{bd}$ for the circuit shown in Figure 7.6.7.`, [[T`$V_{bd}$`, 'V', V(7, 'b', 'd')]], H.mesh),
        ex(21, 7, 'Four meshes: the 500 Ω', 'For the circuit shown in Figure 7.6.7, use mesh analysis to determine the current through the 500 Ω resistor.', [['$I_{500}$', 'mA', Ir(3, 4, 500), 1e3, true]], H.mesh),
        meshes(22, 8, [['Left window (up through the 5 kΩ)', Ir(5, 1, 5 * k)], ['Middle window', s => (s.v(2) - s.v(3)) / (8 * k) + (s.v(1) - s.v(4)) / (25 * k)], ['Right window (down through the 3 kΩ)', Ir(4, 6, 3 * k)], ['Top window (through the 25 kΩ)', Ir(1, 4, 25 * k)]]),
        ex(23, 8, 'Four meshes: V_ad', T`Using mesh analysis, determine $V_{ad}$ for the circuit shown in Figure 7.6.8.`, [[T`$V_{ad}$`, 'V', V(8, 'a', 'd')]], H.mesh),
        ex(24, 8, 'Four meshes: the 3 kΩ', 'For the circuit shown in Figure 7.6.8, use mesh analysis to determine the current through the 3 kΩ resistor.', [['$I_{3k}$', 'mA', Ir(4, 6, 3 * k), 1e3, true]], H.mesh),
        meshes(25, 9, [['Left window (up through the 2 kΩ)', Ir(6, 1, 2 * k)], ['Middle window', s => (s.v(2) - s.v(3)) / (9 * k) + (s.v(5) - s.v(4)) / (15 * k)], ['Right window (down through the 7 kΩ)', Ir(4, 0, 7 * k)], ['Top window (through the 15 kΩ)', Ir(5, 4, 15 * k)]]),
        ex(26, 9, 'Four meshes: V_e', T`Using mesh analysis, determine $V_e$ for the circuit shown in Figure 7.6.9.`, [[T`$V_e$`, 'V', V(9, 'e')]], H.mesh),
        ex(27, 9, 'Four meshes: the 9 kΩ', 'For the circuit shown in Figure 7.6.9, use mesh analysis to determine the current through the 9 kΩ resistor.', [['$I_{9k}$', 'mA', Ir(2, 3, 9 * k), 1e3, true]], H.mesh),
        meshes(28, 10, [['$I_1$ (the source loop)', s => s.i(0)], ['$I_2$ (upper window, down the 7.5 kΩ)', Ir(1, 3, 7.5 * k)], ['$I_3$ (lower window, down the 15 kΩ)', Ir(3, 0, 15 * k)]]),
        ex(29, 10, 'A bridge: V_bc', T`Using mesh analysis, determine $V_{bc}$ for the circuit shown in Figure 7.6.10.`, [[T`$V_{bc}$`, 'V', V(10, 'b', 'c')]], H.mesh),
        ex(30, 10, 'A bridge: the 600 Ω', 'Given the circuit shown in Figure 7.6.10, use mesh analysis to determine the current through the 600 Ω resistor.', [['$I_{600}$', 'mA', Ir(2, 3, 600), 1e3, true]], H.mesh),
        meshes(31, 11, [['$I_1$ (the source loop)', s => s.i(0)], ['$I_2$ (upper window, down the 800 Ω)', Ir(1, 3, 800)], ['$I_3$ (lower window, down the 400 Ω)', Ir(3, 0, 400)]]),
        ex(32, 11, 'Another bridge: V_bc', T`Using mesh analysis, determine $V_{bc}$ for the circuit shown in Figure 7.6.11.`, [[T`$V_{bc}$`, 'V', V(11, 'b', 'c')]], H.mesh),
        ex(33, 11, 'Another bridge: the 800 Ω', 'Given the circuit shown in Figure 7.6.11, use mesh analysis to determine the current through the 800 Ω resistor.', [['$I_{800}$', 'mA', Ir(1, 3, 800), 1e3, true]], H.mesh),
        meshes(34, 12, [['$I_1$ (up through the 11 kΩ)', Ir(0, 1, 11 * k)], ['$I_2$ (through the 3 kΩ)', Ir(1, 2, 3 * k)], ['$I_3$', s => s.v(2) / (9 * k) + s.v(2) / k], ['$I_4$ (down through the 1 kΩ)', Ir(2, 0, k)]], 'Number the windows from left to right.'),
        ex(35, 12, 'Four windows: V_a', T`Using mesh analysis, determine $V_a$ for the circuit shown in Figure 7.6.12.`, [[T`$V_a$`, 'V', V(12, 'a')]], H.mesh),
        ex(36, 12, 'Four windows: the 3 kΩ', 'For the circuit shown in Figure 7.6.12, use mesh analysis to determine the current through the 3 kΩ resistor.', [['$I_{3k}$', 'mA', Ir(1, 2, 3 * k), 1e3, true]], H.mesh),
        meshes(37, 13, [['$I_1$', Ir(1, 2, 6.8 * k)], ['$I_2$', Ir(2, 3, 8.5 * k)], ['$I_3$', Ir(3, 4, 20 * k)]], 'Number the windows from left to right.'),
        ex(38, 13, 'A ladder by meshes: V_c', T`Using mesh analysis, determine $V_c$ for the circuit shown in Figure 7.6.13.`, [[T`$V_c$`, 'V', V(13, 'c')]], H.mesh),
        ex(39, 13, 'A ladder by meshes: the 8.5 kΩ', 'For the circuit shown in Figure 7.6.13, use mesh analysis to determine the current through the 8.5 kΩ resistor.', [['$I_{8.5k}$', 'mA', Ir(2, 3, 8.5 * k), 1e3, true]], H.mesh),
        {...ex(40, 14, 'Mesh equations after a conversion', 'Given the circuit in Figure 7.6.14, convert the current source (with the two 36 kΩ) to a voltage source and write the mesh equation. Give the converted source, its resistance, and the loop current.', [['Converted source', 'V', () => 4e-3 * 18e3], ['Its resistance', 'kΩ', () => 18], ['Loop current', 'mA', Ir(1, 2, 30 * k), 1e3]], H.conv), verify: () => [thevV([['I', 0, 1, 4e-3], ['R', 1, 0, 36e3], ['R', 1, 0, 36e3]]), thevR([['I', 0, 1, 4e-3], ['R', 1, 0, 36e3], ['R', 1, 0, 36e3]]) / 1e3, sup(F[14], Ir(1, 2, 30 * k)) * 1e3]},
        ex(41, 14, 'One loop after conversion: V_a', T`Using mesh analysis, determine $V_a$ for the circuit shown in Figure 7.6.14.`, [[T`$V_a$`, 'V', V(14, 'a')]], H.mesh, {hints: [H.conv]}),
        ex(42, 14, 'One loop after conversion: the 30 kΩ', 'For the circuit shown in Figure 7.6.14, use mesh analysis to determine the current through the 30 kΩ resistor.', [['$I_{30k}$', 'mA', Ir(1, 2, 30 * k), 1e3, true]], H.mesh, {hints: [H.conv]}),
        {...ex(43, 15, 'Mesh equations after a conversion', 'Given the circuit in Figure 7.6.15, convert the current source (with the 20 kΩ) to a voltage source and write the mesh equations. Give the converted source and the two clockwise mesh currents.', [['Converted source', 'V', () => 0.5e-3 * 20e3], ['$I_1$ (left window)', 'mA', Ir(1, 2, 5 * k), 1e3], ['$I_2$ (right window, down the converted branch)', 'mA', s => (s.v(2) - 10) / (20 * k), 1e3]], H.conv), verify: () => [thevV([['I', 0, 1, 0.5e-3], ['R', 1, 0, 20e3]]), sup(F[15], Ir(1, 2, 5 * k)) * 1e3, (sup(F[15], s => s.v(2)) - 10) / 20]},
        ex(44, 15, 'Converted meshes: V_b', T`Using mesh analysis, determine $V_b$ for the circuit shown in Figure 7.6.15.`, [[T`$V_b$`, 'V', V(15, 'b')]], H.mesh, {hints: [H.conv]}),
        ex(45, 15, 'Converted meshes: the 5 kΩ', 'For the circuit shown in Figure 7.6.15, use mesh analysis to determine the current through the 5 kΩ resistor.', [['$I_{5k}$', 'mA', Ir(1, 2, 5 * k), 1e3, true]], H.mesh, {hints: [H.conv]}),
        nodes(46, 16, ['a', 'b']),
        ex(47, 16, 'Nodal analysis: V_b', T`Using nodal analysis, determine $V_b$ for the circuit shown in Figure 7.6.16.`, [[T`$V_b$`, 'V', V(16, 'b')]], H.node),
        ex(48, 16, 'Nodal analysis: the 3 kΩ', 'For the circuit shown in Figure 7.6.16, use nodal analysis to determine the current through the 3 kΩ resistor.', [['$I_{3k}$', 'mA', Ir(1, 2, 3 * k), 1e3, true]], H.node),
        nodes(49, 17, ['a', 'b']),
        ex(50, 17, 'Nodal analysis: a negative node', T`Using nodal analysis, determine $V_b$ for the circuit shown in Figure 7.6.17.`, [[T`$V_b$`, 'V', V(17, 'b')]], H.node),
        ex(51, 17, 'Nodal analysis: the 12 kΩ', 'For the circuit shown in Figure 7.6.17, use nodal analysis to determine the current through the 12 kΩ resistor.', [['$I_{12k}$', 'mA', Ir(1, 0, 12 * k), 1e3, true]], H.node),
        nodes(52, 18, ['a', 'b']),
        ex(53, 18, 'Nodal analysis: V_ba', T`Using nodal analysis, determine $V_{ba}$ for the circuit shown in Figure 7.6.18.`, [[T`$V_{ba}$`, 'V', V(18, 'b', 'a')]], H.node),
        ex(54, 18, 'Nodal analysis: the 100 Ω', 'For the circuit shown in Figure 7.6.18, use nodal analysis to determine the current through the 100 Ω resistor.', [['$I_{100}$', 'mA', Ir(1, 0, 100), 1e3, true]], H.node),
        nodes(55, 19, ['a', 'b', 'c']),
        ex(56, 19, 'Nodal analysis: V_ac', T`Using nodal analysis, determine $V_{ac}$ for the circuit shown in Figure 7.6.19.`, [[T`$V_{ac}$`, 'V', V(19, 'a', 'c')]], H.node),
        ex(57, 19, 'Nodal analysis: the 20 kΩ', 'For the circuit shown in Figure 7.6.19, use nodal analysis to determine the current through the 20 kΩ resistor.', [['$I_{20k}$', 'mA', Ir(1, 0, 20 * k), 1e3, true]], H.node),
        nodes(58, 20, ['a', 'b']),
        ex(59, 20, 'Nodal analysis: V_b', T`Using nodal analysis, determine $V_b$ for the circuit shown in Figure 7.6.20.`, [[T`$V_b$`, 'V', V(20, 'b')]], H.node),
        ex(60, 20, 'Nodal analysis: the 100 Ω', 'For the circuit shown in Figure 7.6.20, use nodal analysis to determine the current through the 100 Ω resistor.', [['$I_{100}$', 'mA', Ir(1, 2, 100), 1e3, true]], H.node, {steps: undefined, changes: 'The book asks for "the 3 kΩ resistor", which Figure 7.6.20 does not have; the 100 Ω between a and b is asked instead. Wording otherwise lightly edited; the figure is the book’s own. Answers worked out and checked independently; hints and worked steps added.'}),
        nodes(61, 21, ['a', 'b', 'c']),
        ex(62, 21, 'Nodal analysis: V_b', T`Using nodal analysis, determine $V_b$ for the circuit shown in Figure 7.6.21.`, [[T`$V_b$`, 'V', V(21, 'b')]], H.node),
        ex(63, 21, 'Nodal analysis: the 40 Ω', 'For the circuit shown in Figure 7.6.21, use nodal analysis to determine the current through the 40 Ω resistor.', [['$I_{40}$', 'mA', Ir(1, 3, 40), 1e3, true]], H.node),
        nodes(64, 13, ['b', 'c', 'd']),
        ex(65, 13, 'A ladder by nodes: V_d', T`Using nodal analysis, determine $V_d$ for the circuit shown in Figure 7.6.13.`, [[T`$V_d$`, 'V', V(13, 'd')]], H.node),
        ex(66, 13, 'A ladder by nodes: the 20 kΩ', 'For the circuit shown in Figure 7.6.13, use nodal analysis to determine the current through the 20 kΩ resistor.', [['$I_{20k}$', 'mA', Ir(3, 4, 20 * k), 1e3, true]], H.node),
        nodes(67, 14, ['a'], {hints: ['Node b is fixed at 12 V by the source; only node a is unknown.']}),
        ex(68, 14, 'Nodal analysis: V_ab', T`Using nodal analysis, determine $V_{ab}$ for the circuit shown in Figure 7.6.14.`, [[T`$V_{ab}$`, 'V', V(14, 'a', 'b')]], H.node),
        ex(69, 14, 'Nodal analysis: the 30 kΩ', 'For the circuit shown in Figure 7.6.14, use nodal analysis to determine the current through the 30 kΩ resistor.', [['$I_{30k}$', 'mA', Ir(1, 2, 30 * k), 1e3, true]], H.node),
        nodes(70, 15, ['b'], {hints: ['Node a is fixed at 8 V by the source; only node b is unknown.']}),
        ex(71, 15, 'Nodal analysis: V_b', T`Using nodal analysis, determine $V_b$ for the circuit shown in Figure 7.6.15.`, [[T`$V_b$`, 'V', V(15, 'b')]], H.node),
        ex(72, 15, 'Nodal analysis: the 4 kΩ', 'For the circuit shown in Figure 7.6.15, use nodal analysis to determine the current through the 4 kΩ resistor.', [['$I_{4k}$', 'mA', Ir(2, 0, 4 * k), 1e3, true]], H.node),
        ex(73, 22, 'A voltage-controlled voltage source', T`For the circuit of Figure 7.6.22, determine $V_b$.`, [[T`$V_b$`, 'V', V(22, 'b')]], H.dep),
        ex(74, 23, 'A voltage-controlled current source', T`For the circuit of Figure 7.6.23, determine $V_c$.`, [[T`$V_c$`, 'V', V(23, 'c')]], H.dep),
        ex(75, 24, 'A current-controlled voltage source', T`Given the circuit of Figure 7.6.24, determine $V_b$.`, [[T`$V_b$`, 'V', V(24, 'b')]], H.dep),
        ex(76, 25, 'A current-controlled current source', 'Find the current through the 10 kΩ resistor given the circuit of Figure 7.6.25.', [['$I_{10k}$', 'mA', Ir(4, 0, 10 * k), 1e3, true]], H.dep),
        ex(77, 26, 'A transresistance source', T`Given the circuit of Figure 7.6.26, determine $V_c$.`, [[T`$V_c$`, 'V', V(26, 'c')]], H.dep),
        ex(78, 27, 'Feedback through a controlled source', T`In the circuit of Figure 7.6.27, determine $V_a$.`, [[T`$V_a$`, 'V', V(27, 'a')]], H.dep),
        ex(79, 28, 'A source controlled by its own branch', T`For the circuit of Figure 7.6.28, determine $V_a$.`, [[T`$V_a$`, 'V', V(28, 'a')]], H.dep),
        ex(80, 29, 'Positive feedback, negative answer', T`For the circuit of Figure 7.6.29, determine $V_a$.`, [[T`$V_a$`, 'V', V(29, 'a')]], H.dep),
        nodes(81, 8, ['a', 'b', 'c', 'd'], {level: 2}),
        ex(82, 8, 'Four nodes: V_b', T`Using nodal analysis, determine $V_b$ for the circuit shown in Figure 7.6.8.`, [[T`$V_b$`, 'V', V(8, 'b')]], H.node, {level: 2}),
        ex(83, 8, 'Four nodes: the 3 kΩ', 'For the circuit shown in Figure 7.6.8, use nodal analysis to determine the current through the 3 kΩ resistor.', [['$I_{3k}$', 'mA', Ir(4, 6, 3 * k), 1e3, true]], H.node, {level: 2}),
        nodes(84, 6, ['b', 'c'], {level: 2}),
        ex(85, 6, 'Nodal analysis: V_c', T`Using nodal analysis, determine $V_c$ for the circuit shown in Figure 7.6.6.`, [[T`$V_c$`, 'V', V(6, 'c')]], H.node, {level: 2}),
        ex(86, 6, 'Nodal analysis: the 8 kΩ', 'For the circuit shown in Figure 7.6.6, use nodal analysis to determine the current through the 8 kΩ resistor.', [['$I_{8k}$', 'mA', Ir(2, 3, 8 * k), 1e3, true]], H.node, {level: 2}),
        nodes(87, 10, ['b', 'c'], {level: 2}),
        ex(88, 10, 'A bridge by nodes: V_bc', T`Using nodal analysis, determine $V_{bc}$ for the circuit shown in Figure 7.6.10.`, [[T`$V_{bc}$`, 'V', V(10, 'b', 'c')]], H.node, {level: 2}),
        ex(89, 10, 'A bridge by nodes: the 2 kΩ', 'For the circuit shown in Figure 7.6.10, use nodal analysis to determine the current through the 2 kΩ resistor.', [['$I_{2k}$', 'mA', Ir(2, 0, 2 * k), 1e3, true]], H.node, {level: 2}),
        ex(90, 30, 'A current amplifier', T`Given the circuit of Figure 7.6.30, determine $V_c$.`, [[T`$V_c$`, 'V', V(30, 'c')]], H.dep, {level: 2}),
        ex(91, 31, 'The current amplifier’s output', 'Find the current through the 12 kΩ resistor in the circuit of Figure 7.6.31.', [['$I_{12k}$', 'µA', Ir(4, 0, 12 * k), 1e6, true]], H.dep, {level: 2, changes: 'The book asks for "the 10 kΩ resistor"; Figure 7.6.31 has a 12 kΩ there, which is used. Wording otherwise lightly edited; the figure is the book’s own. Answers worked out and checked independently; hints and worked steps added.'}),
        ex(92, 32, 'A transconductance stage', T`Given the circuit of Figure 7.6.32, determine $V_c$.`, [[T`$V_c$`, 'V', V(32, 'c')]], H.dep, {level: 2}),
        ex(93, 33, 'A high-input-resistance stage', 'Given the circuit of Figure 7.6.33, determine the current through the 5 kΩ resistor.', [['$I_{5k}$', 'mA', Ir(4, 0, 5 * k), 1e3, true]], H.dep, {level: 2}),
        ex(94, 34, 'A current source between two batteries', T`For the circuit of Figure 7.6.34, determine $V_b$.`, [[T`$V_b$`, 'V', V(34, 'b')]], H.node, {level: 2}),
        ex(95, 35, 'Four nodes and a floating current source', T`For the circuit of Figure 7.6.35, determine $V_c$.`, [[T`$V_c$`, 'V', V(35, 'c')]], H.node, {level: 2}),
        ex(96, 36, 'A floating battery', T`For the circuit of Figure 7.6.36, determine $V_a$.`, [[T`$V_a$`, 'V', V(36, 'a')]], H.node, {level: 2, hints: ['A battery between two unknown nodes fixes their difference: treat the pair as a supernode.']}),
        ex(97, 37, 'Three nodes, a floating battery', T`For the circuit of Figure 7.6.37, determine $V_b$.`, [[T`$V_b$`, 'V', V(37, 'b')]], H.node, {level: 2, hints: ['The 33 V battery joins b and c into a supernode: V_c = V_b + 33.']})
    ];
    chapter('fiore-dc', {no: 7, title: 'Nodal and Mesh Analysis, Dependent Sources', url: FDC + '07:_Nodal_and_Mesh_Analysis_Dependent_Sources/7.6:_Exercises', topic: 'circuits', level: 1, from: '2026-12-03', minutes: '15–25 min', prereq: 'Kirchhoff’s laws; simultaneous linear equations (determinants or matrices).', idea: IDEA.node}, items);
}

/* ===================== Chapters 8–10 · Capacitors, inductors, magnetic circuits and transformers =====================
   Transient answers use the exponential forms; verify() integrates the circuit's differential equation numerically
   (RK4). Initial and steady states are re-solved with each capacitor or inductor replaced by a short or an open. */
Object.assign(BOOKS['fiore-dc'].figures, Object.fromEntries([
    ['8.6.1', 306, 196, 'A 3 µF and a 2 µF capacitor in parallel between two terminals.'], ['8.6.2', 500, 190, 'A 1 µF, a 500 nF and a 2 µF capacitor in parallel between two terminals.'],
    ['8.6.3', 326, 166, 'A 3 µF and a 6 µF capacitor in series between two terminals.'], ['8.6.4', 442, 146, 'A 10 µF, a 30 µF and a 50 µF capacitor in series between two terminals.'],
    ['8.6.5', 306, 306, 'A 12 V source driving a 10 µF and a 20 µF capacitor in series.'], ['8.6.6', 306, 410, 'A 24 V source driving 10 µF, 20 µF and 40 µF capacitors in series.'],
    ['8.6.7', 498, 262, 'A 10 V source; 2 kΩ to a node; 3 kΩ from the node to ground; a 5 µF capacitor from the node to a 4 kΩ resistor to ground.'],
    ['8.6.8', 346, 238, 'A 1 mA current source pushing current up into a 2 nF capacitor.'], ['8.6.9', 384, 264, 'A 10 µA current source pulling current down out of the top of a 100 µF capacitor.'],
    ['8.6.10', 462, 276, 'A 5 V source, a switch, a 100 Ω resistor and a 200 nF capacitor in series.'], ['8.6.11', 462, 276, 'A 24 V source, a switch, a 25 kΩ resistor and a 10 µF capacitor in series.'],
    ['8.6.12', 556, 288, 'A 10 V source; a switch connects a 1 kΩ resistor and 1 µF capacitor either to the source (position 1) or to a 2 kΩ resistor to ground (position 2).'],
    ['8.6.13', 518, 306, 'A 20 V source and 10 kΩ; a switch connects a 20 nF capacitor either to them (position 1) or to a 40 kΩ resistor to ground (position 2).'],
    ['8.6.14', 558, 298, 'A 20 V source and 100 Ω; a switch connects a 200 Ω resistor and 10 µF capacitor either to them (position 1) or straight to ground (position 2).'],
    ['8.6.15', 594, 274, 'A 90 V source, 12 kΩ to a node and 6 kΩ from it to ground; a switch connects a 100 nF capacitor either to that node (position 1) or to a 1 kΩ resistor to ground (position 2).'],
    ['9.7.1', 326, 136, 'A 1 mH and a 5 mH inductor in series between two terminals.'], ['9.7.2', 364, 218, 'A 2 mH, a 600 µH and a 1 mH inductor in series between two terminals.'],
    ['9.7.3', 248, 198, 'A 3 mH and a 1 mH inductor in parallel between two terminals.'], ['9.7.4', 346, 222, 'A 2 mH inductor in series with a 4 mH and 1 mH parallel pair.'],
    ['9.7.5', 498, 262, 'A 10 V source; 2 kΩ to a node; a 3 mH inductor from the node to ground; a 5 µF capacitor from the node to a 4 kΩ resistor to ground.'],
    ['9.7.6', 498, 312, 'A 10 V source; 2 kΩ to a node; a 5 µF capacitor from the node to ground; a 3 mH inductor from the node to a 4 kΩ resistor to ground.'],
    ['9.7.7', 518, 274, 'A 10 V source; 2 kΩ to a node; 3 kΩ from the node to ground; a 5 mH inductor from the node to a 4 kΩ resistor to ground.'],
    ['9.7.8', 518, 318, 'A 20 V source feeding a 2 kΩ resistor in parallel with a 20 µF capacitor to a node; 8 kΩ from the node to ground; a 12 mH inductor from the node to a 10 kΩ resistor to ground.'],
    ['9.7.9', 652, 274, 'A 15 V source; 33 kΩ to node m; a 200 µH inductor from m to ground; a 10 µF capacitor from m to node y; 2.7 kΩ from y to ground; 6.8 kΩ from y to a 2 mH inductor to ground.'],
    ['9.7.10', 346, 254, 'A 10 V source connected straight across a 1 mH inductor.'], ['9.7.11', 346, 256, 'A 50 V source connected straight across a 2 µH inductor.'],
    ['9.7.12', 480, 250, 'A 12 V source, a switch, a 25 Ω resistor and a 500 mH inductor in series.'], ['9.7.13', 442, 252, 'A 5 V source, a switch, a 2 kΩ resistor and a 40 µH inductor in series.'],
    ['9.7.14', 538, 306, 'A 30 V source and 10 kΩ; a switch connects a 400 µH inductor either to them (position 1) or to a 20 kΩ resistor to ground (position 2).'],
    ['9.7.15', 500, 294, 'A 10 V source; a switch connects a 1 kΩ resistor and 20 µH inductor either to the source (position 1) or to a 50 kΩ resistor to ground (position 2).'],
    ['9.7.16', 536, 320, 'A 24 V source and 100 Ω; a switch connects a 200 Ω resistor and 250 µH inductor either to them (position 1) or straight to ground (position 2).'],
    ['9.7.17', 556, 304, 'A 60 V source, 3 kΩ to a node and 6 kΩ from it to ground; a switch connects a 5 mH inductor either to that node (position 1) or to a 1 kΩ resistor to ground (position 2).'],
    ['10.6.1', 424, 306, 'A rectangular magnetic core with a coil of N turns carrying current I on one leg.'], ['10.6.2', 422, 304, 'A magnetic core made of two sections, A and B, with a coil of N turns carrying current I.'],
    ['10.6.3', 518, 308, 'A transformer: a core with a primary coil of N1 turns carrying I1 and a secondary coil of N2 turns carrying I2.'], ['10.6.4', 480, 312, 'A magnetic core with a coil of N turns carrying I and a small air gap in one leg.'],
    ['10.6.5', 768, 416, 'A public address system: an amplifier feeding four long lines in parallel, each ending in a step-down transformer driving a loudspeaker.']
].map(([k, w, h, alt]) => [k, [w, h, alt]])));
{
    const k = 1e3, m = 1e-3, u = 1e-6, n = 1e-9;
    const ex = Math.exp;
    /* RK4 for one first-order transient: dx/dt = (target − x)/tau, from x0, out to time t. */
    const rk = (target, tau, t, x0 = 0) => { const N = Math.max(4000, Math.ceil(20 * t / Math.abs(tau))), h = t / N, f = x => (target - x) / tau; let x = x0; for (let i = 0; i < N; i++) { const a = f(x), b = f(x + h * a / 2), c = f(x + h * b / 2), d = f(x + h * c); x += h * (a + 2 * b + 2 * c + d) / 6; } return x; };
    const rth = (net, node) => 1 / dcSolve([...net.map(e => e[0] === 'R' ? e : [e[0], e[1], e[2], 0]), ['V', node, 0, 1]]).i(net.filter(e => e[0] === 'V').length);
    /* A storage element as a short or an open, for the instant of switching and for steady state. */
    const SHORT = (a, b) => ['V', a, b, 0], OPEN = (a, b) => ['R', a, b, 1e15];
    const U = s => /Ω$/.test(s) ? (s.length > 1 ? `\\text{${s[0]}}` : '') + '\\Omega' : /^µ/.test(s) ? `\\mu\\text{${s.slice(1)}}` : `\\text{${s}}`;
    const H = {
        cpar: 'Capacitors in parallel add; in series they combine like resistors in parallel (reciprocals add).', lser: 'Inductors combine like resistors: in series they add, in parallel the reciprocals add.',
        cdiv: 'Series capacitors carry the same charge Q = C_T·E, so each one’s voltage is Q/C: the smallest capacitor takes the largest voltage.',
        ic: 'At the instant of switching a discharged capacitor acts as a short; once settled it acts as an open.', il: 'At the instant of switching an inductor with no current acts as an open; once settled it acts as a short.',
        tau: T`An RC circuit has $\tau = RC$, an RL circuit $\tau = L/R$, with $R$ the Thévenin resistance the element sees; steady state is taken as $5\tau$.`,
        charge: T`Charging from zero: $v_C(t) = E\left(1 - e^{-t/\tau}\right)$ and $i(t) = \dfrac{E}{R}e^{-t/\tau}$.`, rl: T`Energising from zero: $i_L(t) = \dfrac{E}{R}\left(1 - e^{-t/\tau}\right)$ and $v_L(t) = Ee^{-t/\tau}$.`,
        ramp: T`A constant current charges a capacitor linearly: $v = \dfrac{It}{C}$. A constant voltage ramps an ideal inductor's current: $i = \dfrac{Vt}{L}$.`,
        bh: T`Magnetic Ohm's law: $NI = \sum Hl$. Find $B = \Phi/A$, read $H$ for that $B$ from the material's $BH$ curve, then multiply by the path length.`,
        xf: T`Ideal transformer: voltages scale by the turns ratio $a = N_1/N_2$, currents by $1/a$, and impedances by $a^2$.`
    };
    const IDEA = {
        net: 'Capacitance adds in parallel because the plates add; series capacitors share one charge, so their reciprocals add.',
        state: 'Two snapshots frame every transient: at the switching instant capacitors look like shorts and inductors like opens; in steady state the reverse.',
        rc: 'An RC or RL transient is one exponential: after one time constant it has gone 63 % of the way, after five it has settled.',
        mag: 'A magnetic circuit is solved like an electric one, with NI as the source and Hl as the drop, except that the material curve replaces a fixed resistance.',
        xf: 'A transformer trades voltage for current at constant power, and makes a load look a² times bigger from the primary.'
    };
    const ab = 'abcdefgh';
    const P = (label, v, unit, tol) => bnum(label, v, unit, tol ?? .01);
    const item = (n, fig, title, text, parts, hints, steps, verify, more = {}) => ({n, title, figs: fig ? [].concat(fig) : undefined, text, parts, hints, steps, verify, ...more});
    /* ---- chapter 8 ---- */
    const c8 = [
        item(1, '8.6.1', 'Two capacitors in parallel', 'For the circuit shown in Figure 8.6.1, determine the effective capacitance.', [P('$C_{eq}$', 5, 'µF')], [H.cpar], [T`$3 + 2 = 5\,\mu\text{F}$.`], () => [1 / rth([['R', 1, 0, 1 / 3], ['R', 1, 0, 1 / 2]], 1)], {idea: IDEA.net}),
        item(2, '8.6.2', 'Three capacitors in parallel', 'Determine the effective capacitance of the configuration shown in Figure 8.6.2.', [P('$C_{eq}$', 3.5, 'µF')], [H.cpar], [T`$1 + 0.5 + 2 = 3.5\,\mu\text{F}$.`], () => [1 / rth([['R', 1, 0, 1], ['R', 1, 0, 2], ['R', 1, 0, 0.5]], 1)], {idea: IDEA.net}),
        item(3, '8.6.3', 'Two capacitors in series', 'Given the capacitor network shown in Figure 8.6.3, determine the effective value.', [P('$C_{eq}$', 2, 'µF')], [H.cpar], [T`$\dfrac{3 \times 6}{3 + 6} = 2\,\mu\text{F}$.`], () => [1 / rth([['R', 1, 2, 1 / 3], ['R', 2, 0, 1 / 6]], 1)], {idea: IDEA.net}),
        item(4, '8.6.4', 'Three capacitors in series', 'Determine the effective capacitance of the network shown in Figure 8.6.4.', [P('$C_{eq}$', 1 / (1 / 10 + 1 / 30 + 1 / 50), 'µF')], [H.cpar], [T`$\dfrac{1}{1/10 + 1/30 + 1/50} = 6.52\,\mu\text{F}$.`], () => [1 / rth([['R', 1, 2, 1 / 10], ['R', 2, 3, 1 / 30], ['R', 3, 0, 1 / 50]], 1)], {idea: IDEA.net}),
        item(5, '8.6.5', 'Voltage across series capacitors', 'Determine the voltage across each capacitor for the circuit shown in Figure 8.6.5.', [P('$V_{10\\mu F}$', 8, 'V'), P('$V_{20\\mu F}$', 4, 'V')], [H.cdiv], [T`$C_T = 6.667\,\mu\text{F}$, $Q = 12 \times 6.667 = 80\,\mu\text{C}$.`, T`$V_{10} = 80/10 = 8\,\text{V}$, $V_{20} = 80/20 = 4\,\text{V}$.`],
            () => { const s = dcSolve([['V', 1, 0, 12], ['R', 1, 2, 1 / 10], ['R', 2, 0, 1 / 20]]); return [s.v(1) - s.v(2), s.v(2)]; }, {idea: IDEA.net}),
        item(6, '8.6.6', 'Three series capacitors on 24 V', 'Determine the voltage across each capacitor for the circuit shown in Figure 8.6.6.', [P('$V_{10\\mu F}$', 24 * (1 / 10) / (1 / 10 + 1 / 20 + 1 / 40), 'V'), P('$V_{20\\mu F}$', 24 * (1 / 20) / (0.175), 'V'), P('$V_{40\\mu F}$', 24 * (1 / 40) / 0.175, 'V')], [H.cdiv],
            [T`$C_T = 5.714\,\mu\text{F}$, $Q = 137.1\,\mu\text{C}$.`, T`$V_{10} = 13.71$, $V_{20} = 6.857$, $V_{40} = 3.429\,\text{V}$.`], () => { const s = dcSolve([['V', 1, 0, 24], ['R', 1, 2, 1 / 10], ['R', 2, 3, 1 / 20], ['R', 3, 0, 1 / 40]]); return [s.v(1) - s.v(2), s.v(2) - s.v(3), s.v(3)]; }, {idea: IDEA.net}),
        ...[[7, 'initial'], [8, 'steady-state']].map(([no, when]) => {
            const net = c => [['V', 1, 0, 10], ['R', 1, 2, 2 * k], ['R', 2, 0, 3 * k], c(2, 3), ['R', 3, 0, 4 * k]], s = dcSolve(net(no === 7 ? SHORT : OPEN));
            const vals = [s.v(1) - s.v(2), s.v(2), s.v(2) - s.v(3), s.v(3)];
            return item(no, '8.6.7', `The ${when} voltages`, `Determine the ${when} voltage across each component for the circuit shown in Figure 8.6.7.`, [P('$V_{2k}$', no === 7 ? 70 / 13 : 4, 'V'), P('$V_{3k}$', no === 7 ? 60 / 13 : 6, 'V'), P('$V_C$', no === 7 ? 0 : 6, 'V'), P('$V_{4k}$', no === 7 ? 60 / 13 : 0, 'V')], [H.ic],
                no === 7 ? [T`Treat the capacitor as a short: $3 \parallel 4 = 1.714\,\text{k}\Omega$ shares $10\,\text{V}$ with the $2\,\text{k}\Omega$.`, T`$V_{2k} = 5.385$, $V_{3k} = V_{4k} = 4.615\,\text{V}$, $V_C = 0$.`] : [T`Treat the capacitor as an open: no current in the 4 kΩ.`, T`$V_{2k} = 4$, $V_{3k} = V_C = 6\,\text{V}$, $V_{4k} = 0$.`],
                () => vals, {idea: IDEA.state});
        }),
        item(9, '8.6.8', 'A current source charging a capacitor', 'For the circuit shown in Figure 8.6.8, determine the capacitor voltage 3 µs after the power is switched on.', [P('$v_C$', 1.5, 'V')], [H.ramp], [T`$v = \dfrac{1\,\text{mA} \times 3\,\mu\text{s}}{2\,\text{nF}} = 1.5\,\text{V}$.`], () => [rk(1e-3 * 1e12, 1e12 * 2 * n, 3 * u)], {idea: 'A constant current fills a capacitor at a constant rate: the voltage is a straight-line ramp.'}),
        item(10, '8.6.9', 'A current source pulling down', 'For the circuit shown in Figure 8.6.9, determine the capacitor voltage (top plate to ground, sign included) 5 seconds after the power is switched on.', [P('$v_C$', -0.5, 'V')], [H.ramp], [T`$v = -\dfrac{10\,\mu\text{A} \times 5\,\text{s}}{100\,\mu\text{F}} = -0.5\,\text{V}$: the source pulls charge off the top plate.`], () => [rk(-10e-6 * 1e9, 1e9 * 100 * u, 5)], {idea: 'A constant current fills a capacitor at a constant rate: the voltage is a straight-line ramp.'}),
        item(11, '8.6.10', 'Time constant of an RC circuit', 'Determine the time constant and the time required to reach steady state for the circuit shown in Figure 8.6.10.', [P('$\\tau$', 20, 'µs'), P('Steady state after', 100, 'µs')], [H.tau], [T`$\tau = 100 \times 200\,\text{nF} = 20\,\mu\text{s}$; $5\tau = 100\,\mu\text{s}$.`], () => [rth([['V', 1, 0, 5], ['R', 1, 2, 100]], 2) * 200 * n / u, 5 * rth([['V', 1, 0, 5], ['R', 1, 2, 100]], 2) * 200 * n / u], {idea: IDEA.rc}),
        item(12, '8.6.10', 'Charging at one time constant', 'For the circuit shown in Figure 8.6.10, determine the capacitor voltage and the current 20 µs and 100 ms after the switch is thrown.', [P('$v_C$ at 20 µs', 5 * (1 - ex(-1)), 'V'), P('$i$ at 20 µs', 50 * ex(-1), 'mA'), P('$v_C$ at 100 ms', 5, 'V'), P('$i$ at 100 ms', 0, 'mA')], [H.charge],
            [T`$\tau = 20\,\mu\text{s}$: at $t = \tau$, $v_C = 5(1 - e^{-1}) = 3.161\,\text{V}$ and $i = 50\,\text{mA} \times e^{-1} = 18.39\,\text{mA}$.`, T`$100\,\text{ms}$ is thousands of time constants: $v_C = 5\,\text{V}$, $i = 0$.`], () => { const v1 = rk(5, 20 * u, 20 * u), v2 = rk(5, 20 * u, 100 * m); return [v1, (5 - v1) / 100 / m, v2, Math.abs((5 - v2) / 100 / m) < 1e-9 ? 0 : (5 - v2) / 100 / m]; }, {idea: IDEA.rc}),
        item(13, '8.6.11', 'Charging a 10 µF capacitor', 'Given the circuit shown in Figure 8.6.11, determine the capacitor voltage and the current 200 ms and 10 s after the switch is thrown.', [P('$v_C$ at 200 ms', 24 * (1 - ex(-0.8)), 'V'), P('$i$ at 200 ms', 0.96 * ex(-0.8), 'mA'), P('$v_C$ at 10 s', 24, 'V'), P('$i$ at 10 s', 0, 'mA')], [H.charge],
            [T`$\tau = 25\,\text{k}\Omega \times 10\,\mu\text{F} = 0.25\,\text{s}$.`, T`At $0.2\,\text{s}$: $v_C = 24(1 - e^{-0.8}) = 13.22\,\text{V}$, $i = 0.96\,\text{mA} \times e^{-0.8} = 0.431\,\text{mA}$. At $10\,\text{s}$ it has settled: $24\,\text{V}$, $0\,\text{mA}$.`], () => { const v1 = rk(24, 0.25, 0.2), v2 = rk(24, 0.25, 10); return [v1, (24 - v1) / 25, v2, Math.abs(24 - v2) < 1e-6 ? 0 : (24 - v2) / 25]; }, {idea: IDEA.rc}),
        item(14, '8.6.11', 'Time constant with 25 kΩ', 'Determine the time constant and the time required to reach steady state for the circuit shown in Figure 8.6.11.', [P('$\\tau$', 0.25, 's'), P('Steady state after', 1.25, 's')], [H.tau], [T`$\tau = 0.25\,\text{s}$; $5\tau = 1.25\,\text{s}$.`], () => [25 * k * 10 * u, 5 * 25 * k * 10 * u], {idea: IDEA.rc}),
        item(15, '8.6.12', 'Charging through 1 kΩ', 'Determine the time constant and the time required to reach steady state for the circuit shown in Figure 8.6.12, switch position 1.', [P('$\\tau$', 1, 'ms'), P('Steady state after', 5, 'ms')], [H.tau], [T`$\tau = 1\,\text{k}\Omega \times 1\,\mu\text{F} = 1\,\text{ms}$; $5\tau = 5\,\text{ms}$.`], () => [rth([['V', 1, 0, 10], ['R', 1, 2, k]], 2) * u / m, 5 * rth([['V', 1, 0, 10], ['R', 1, 2, k]], 2) * u / m], {idea: IDEA.rc}),
        item(16, '8.6.13', 'Charge and discharge time constants', 'Determine the charge and discharge time constants for the circuit shown in Figure 8.6.13.', [P('Charging $\\tau$', 200, 'µs'), P('Discharging $\\tau$', 800, 'µs')], [H.tau], [T`Charging: $10\,\text{k}\Omega \times 20\,\text{nF} = 200\,\mu\text{s}$. Discharging through the 40 kΩ: $800\,\mu\text{s}$.`], () => [10 * k * 20 * n / u, 40 * k * 20 * n / u], {idea: IDEA.rc}),
        item(17, '8.6.12', 'Charge, then discharge', 'Given the circuit shown in Figure 8.6.12, determine the capacitor voltage 10 ms after the power is turned on. The switch is then thrown to position 2: how long will the capacitor take to discharge to nearly zero?', [P('$v_C$ at 10 ms', 10 * (1 - ex(-10)), 'V'), P('Discharge time', 15, 'ms')], [H.charge, H.tau],
            [T`Ten time constants: $v_C = 10(1 - e^{-10}) = 9.9995\,\text{V}$.`, T`Discharge through $1 + 2 = 3\,\text{k}\Omega$: $\tau = 3\,\text{ms}$, so about $5\tau = 15\,\text{ms}$.`], () => [rk(10, 1 * m, 10 * m), 5 * 3 * k * u / m], {idea: IDEA.rc}),
        item(18, '8.6.13', 'Partly charged, then discharged', 'For the circuit shown in Figure 8.6.13, determine the capacitor voltage 400 µs after the power is turned on. The switch is then thrown to position 2: how long will the capacitor take to discharge to nearly zero?', [P('$v_C$ at 400 µs', 20 * (1 - ex(-2)), 'V'), P('Discharge time', 4, 'ms')], [H.charge, H.tau],
            [T`Two time constants: $v_C = 20(1 - e^{-2}) = 17.29\,\text{V}$.`, T`Discharge $\tau = 800\,\mu\text{s}$: about $5\tau = 4\,\text{ms}$.`], () => [rk(20, 200 * u, 400 * u), 5 * 40 * k * 20 * n / m], {idea: IDEA.rc}),
        item(19, '8.6.14', 'Two resistors while charging', 'Determine the time constant and the time required to reach steady state for the circuit shown in Figure 8.6.14, switch position 1.', [P('$\\tau$', 3, 'ms'), P('Steady state after', 15, 'ms')], [H.tau], [T`Charging through $100 + 200 = 300\,\Omega$: $\tau = 300 \times 10\,\mu\text{F} = 3\,\text{ms}$; $15\,\text{ms}$.`], () => [300 * 10 * u / m, 5 * 300 * 10 * u / m], {idea: IDEA.rc}),
        item(20, '8.6.14', 'Four time constants, then discharge', 'Given the circuit shown in Figure 8.6.14, determine the capacitor voltage 12 ms after the power is turned on. The switch is then thrown to position 2: how long will the capacitor take to discharge to nearly zero?', [P('$v_C$ at 12 ms', 20 * (1 - ex(-4)), 'V'), P('Discharge time', 10, 'ms')], [H.charge, H.tau],
            [T`$12\,\text{ms} = 4\tau$: $v_C = 20(1 - e^{-4}) = 19.63\,\text{V}$.`, T`Discharge through the 200 Ω alone: $\tau = 2\,\text{ms}$, about $10\,\text{ms}$.`], () => [rk(20, 3 * m, 12 * m), 5 * 200 * 10 * u / m], {idea: IDEA.rc}),
        item(21, '8.6.10', 'Settling in 2 ms', 'Given the circuit of Figure 8.6.10, determine a new resistor value such that steady state is reached in 2 milliseconds.', [P('New resistor', 2, 'kΩ')], [H.tau], [T`$5\tau = 2\,\text{ms}$, so $\tau = 0.4\,\text{ms}$ and $R = 0.4\,\text{ms}/200\,\text{nF} = 2\,\text{k}\Omega$.`], () => [2 * (5 - rk(5, 2 * k * 200 * n, 2 * m)) / (5 * ex(-5))], {idea: IDEA.rc}),
        item(22, '8.6.11', 'Settling in 5 s', 'Given the circuit of Figure 8.6.11, determine a new resistor value such that steady state is reached in 5 seconds.', [P('New resistor', 100, 'kΩ')], [H.tau], [T`$\tau = 1\,\text{s}$, so $R = 1\,\text{s}/10\,\mu\text{F} = 100\,\text{k}\Omega$.`], () => [100 * (24 - rk(24, 100 * k * 10 * u, 5)) / (24 * ex(-5))], {idea: IDEA.rc}),
        item(23, null, 'A delay for a loudspeaker relay', 'An amplifier connects its loudspeaker through a relay a few seconds after power-up, to avoid a pop. The delay comes from an RC network: the driving circuit is 5 V, the relay trips at 4 V and the charging resistance is 10 kΩ. Determine the capacitance needed for a 2 second delay.', [P('$C$', 2 / Math.log(5) / 10e3 * 1e6, 'µF')],
            [H.charge, T`Solve $4 = 5\left(1 - e^{-t/\tau}\right)$ for $\tau$.`], [T`$e^{-t/\tau} = 0.2$, so $t = \tau\ln 5$ and $\tau = 2/\ln 5 = 1.243\,\text{s}$.`, T`$C = \tau/R = 124.3\,\mu\text{F}$.`], () => { const C = 2 / Math.log(5) / 10e3; return [C * 1e6 * rk(5, 10e3 * C, 2) / 4]; }, {idea: 'Choosing an RC time constant sets a delay: the threshold fixes how many time constants it takes.'}),
        item(24, '8.6.15', 'A Thévenin time constant', 'Determine the time constant and the time required to reach steady state for the circuit shown in Figure 8.6.15 (switch position 1).', [P('$\\tau$', 0.4, 'ms'), P('Steady state after', 2, 'ms')], [H.tau, 'The capacitor sees the Thévenin equivalent of the 90 V source and the two resistors.'], [T`$R_{Th} = 12 \parallel 6 = 4\,\text{k}\Omega$, $\tau = 4\,\text{k}\Omega \times 100\,\text{nF} = 0.4\,\text{ms}$; $2\,\text{ms}$.`],
            () => { const r = rth([['V', 1, 0, 90], ['R', 1, 2, 12 * k], ['R', 2, 0, 6 * k]], 2); return [r * 100 * n / m, 5 * r * 100 * n / m]; }, {idea: IDEA.rc, level: 2, minutes: '15–30 min'}),
        item(25, '8.6.15', 'Charged to the Thévenin voltage', 'For the circuit shown in Figure 8.6.15, determine the capacitor voltage 1 second after the power is turned on. The switch is then thrown to position 2: how long will the capacitor take to discharge to nearly zero?', [P('$v_C$ at 1 s', 30, 'V'), P('Discharge time', 0.5, 'ms')], [H.tau],
            [T`After 1 s (2500 time constants) the capacitor sits at $E_{Th} = 90\dfrac{6}{18} = 30\,\text{V}$.`, T`Discharge through the 1 kΩ: $\tau = 0.1\,\text{ms}$, about $0.5\,\text{ms}$.`], () => [dcSolve([['V', 1, 0, 90], ['R', 1, 2, 12 * k], ['R', 2, 0, 6 * k]]).v(2), 5 * k * 100 * n / m], {idea: IDEA.rc, level: 2, minutes: '15–30 min'})
    ];
    chapter('fiore-dc', {no: 8, title: 'Capacitors', url: FDC + '08:_Capacitors/8.6:_Exercises', topic: 'circuits', level: 1, from: '2026-12-03', minutes: '10–20 min', prereq: 'Capacitance; series and parallel combinations; RC transients.', idea: IDEA.rc}, c8);

    /* ---- chapter 9 ---- */
    const states = (no, fig, when, net, labels, values, hint, steps) => item(no, fig, `The ${when} voltages`, `${when === 'initial' ? 'Determine the initial' : 'Given the network shown in Figure ' + fig + ', determine the steady-state'} voltage across each component${when === 'initial' ? ` for the circuit shown in Figure ${fig}` : ''}.`,
        labels.map((l, i) => P(l, values[i], 'V')), [hint], steps, () => net(), {idea: IDEA.state});
    const c9 = [
        item(1, '9.7.1', 'Two inductors in series', 'For the circuit shown in Figure 9.7.1, determine the effective inductance.', [P('$L_{eq}$', 6, 'mH')], [H.lser], [T`$1 + 5 = 6\,\text{mH}$.`], () => [rth([['R', 1, 2, 1], ['R', 2, 0, 5]], 1)], {idea: 'Inductors combine exactly like resistors.'}),
        item(2, '9.7.2', 'Three inductors in series', 'Determine the effective inductance of the network shown in Figure 9.7.2.', [P('$L_{eq}$', 3.6, 'mH')], [H.lser], [T`$2 + 0.6 + 1 = 3.6\,\text{mH}$.`], () => [rth([['R', 1, 2, 2], ['R', 2, 3, 0.6], ['R', 3, 0, 1]], 1)], {idea: 'Inductors combine exactly like resistors.'}),
        item(3, '9.7.3', 'Two inductors in parallel', 'Given the inductor network shown in Figure 9.7.3, determine the effective value.', [P('$L_{eq}$', 0.75, 'mH')], [H.lser], [T`$\dfrac{3 \times 1}{3 + 1} = 0.75\,\text{mH}$.`], () => [rth([['R', 1, 0, 3], ['R', 1, 0, 1]], 1)], {idea: 'Inductors combine exactly like resistors.'}),
        item(4, '9.7.4', 'Series and parallel inductors', 'Determine the effective inductance of the network shown in Figure 9.7.4.', [P('$L_{eq}$', 2.8, 'mH')], [H.lser], [T`$4 \parallel 1 = 0.8$; plus $2$: $2.8\,\text{mH}$.`], () => [rth([['R', 1, 2, 2], ['R', 2, 0, 4], ['R', 2, 0, 1]], 1)], {idea: 'Inductors combine exactly like resistors.'}),
        ...[[5, 'initial', OPEN, SHORT], [6, 'steady-state', SHORT, OPEN]].map(([no, when, L, C]) => {
            const net = () => { const s = dcSolve([['V', 1, 0, 10], ['R', 1, 2, 2 * k], L(2, 0), C(2, 3), ['R', 3, 0, 4 * k]]); return [s.v(1) - s.v(2), s.v(2), s.v(2) - s.v(3), s.v(3)]; };
            return states(no, '9.7.5', when, net, ['$V_{2k}$', '$V_L$', '$V_C$', '$V_{4k}$'], no === 5 ? [10 / 3, 20 / 3, 0, 20 / 3] : [10, 0, 0, 0], no === 5 ? H.il : H.ic,
                no === 5 ? [T`Inductor open, capacitor short: the 2 kΩ and 4 kΩ divide $10\,\text{V}$.`, T`$V_{2k} = 3.333$, $V_L = V_{4k} = 6.667\,\text{V}$, $V_C = 0$.`] : [T`Inductor short, capacitor open: the node sits at ground.`, T`$V_{2k} = 10\,\text{V}$ and everything else $0$.`]);
        }),
        ...[[7, 'steady-state', SHORT, OPEN], [8, 'initial', OPEN, SHORT]].map(([no, when, L, C]) => {
            const net = () => { const s = dcSolve([['V', 1, 0, 10], ['R', 1, 2, 2 * k], C(2, 0), L(2, 3), ['R', 3, 0, 4 * k]]); return [s.v(1) - s.v(2), s.v(2), s.v(2) - s.v(3), s.v(3)]; };
            return states(no, '9.7.6', when, net, ['$V_{2k}$', '$V_C$', '$V_L$', '$V_{4k}$'], no === 7 ? [10 / 3, 20 / 3, 0, 20 / 3] : [10, 0, 0, 0], no === 7 ? H.ic : H.il,
                no === 7 ? [T`Capacitor open, inductor short: the 2 kΩ and 4 kΩ divide $10\,\text{V}$.`, T`$V_{2k} = 3.333$, $V_C = V_{4k} = 6.667\,\text{V}$, $V_L = 0$.`] : [T`Capacitor short, inductor open: the node sits at ground.`, T`$V_{2k} = 10\,\text{V}$ and everything else $0$.`]);
        }),
        ...[[9, 'steady-state', SHORT], [10, 'initial', OPEN]].map(([no, when, L]) => {
            const net = () => { const s = dcSolve([['V', 1, 0, 10], ['R', 1, 2, 2 * k], ['R', 2, 0, 3 * k], L(2, 3), ['R', 3, 0, 4 * k]]); return [s.v(1) - s.v(2), s.v(2), s.v(2) - s.v(3), s.v(3)]; };
            return states(no, '9.7.7', when, net, ['$V_{2k}$', '$V_{3k}$', '$V_L$', '$V_{4k}$'], no === 9 ? [70 / 13, 60 / 13, 0, 60 / 13] : [4, 6, 6, 0], no === 9 ? H.il : H.il,
                no === 9 ? [T`Inductor short: $3 \parallel 4 = 1.714\,\text{k}\Omega$ against $2\,\text{k}\Omega$.`, T`$V_{2k} = 5.385$, $V_{3k} = V_{4k} = 4.615\,\text{V}$, $V_L = 0$.`] : [T`Inductor open: no current in the 4 kΩ.`, T`$V_{2k} = 4$, $V_{3k} = V_L = 6\,\text{V}$, $V_{4k} = 0$.`]);
        }),
        ...[[11, 'initial', OPEN, SHORT], [12, 'steady-state', SHORT, OPEN]].map(([no, when, L, C]) => {
            const net = () => { const s = dcSolve([['V', 1, 0, 20], ['R', 1, 2, 2 * k], C(1, 2), ['R', 2, 0, 8 * k], L(2, 3), ['R', 3, 0, 10 * k]]); return [s.v(1) - s.v(2), s.v(1) - s.v(2), s.v(2), s.v(2) - s.v(3), s.v(3)]; };
            const vn = 20 * (40 / 9) / (2 + 40 / 9);
            return states(no, '9.7.8', when, net, ['$V_{2k}$', '$V_C$', '$V_{8k}$', '$V_L$', '$V_{10k}$'], no === 11 ? [0, 0, 20, 20, 0] : [20 - vn, 20 - vn, vn, 0, vn], no === 11 ? H.ic : H.il,
                no === 11 ? [T`Capacitor short bypasses the 2 kΩ; inductor open isolates the 10 kΩ.`, T`$V_{8k} = V_L = 20\,\text{V}$; the rest $0$.`] : [T`Capacitor open, inductor short: $8 \parallel 10 = 4.444\,\text{k}\Omega$ against $2\,\text{k}\Omega$.`, T`$V_{2k} = V_C = 6.207$, $V_{8k} = V_{10k} = 13.79\,\text{V}$, $V_L = 0$.`]);
        }),
        ...[[13, 'steady-state', SHORT, OPEN], [14, 'initial', OPEN, SHORT]].map(([no, when, L, C]) => {
            const net = () => { const s = dcSolve([['V', 1, 0, 15], ['R', 1, 2, 33 * k], L(2, 0), C(2, 3), ['R', 3, 0, 2.7 * k], ['R', 3, 4, 6.8 * k], L(4, 0)]); return [s.v(1) - s.v(2), s.v(2), s.v(2) - s.v(3), s.v(3), s.v(3) - s.v(4), s.v(4)]; };
            const vm = 15 * 2.7 / 35.7;
            return states(no, '9.7.9', when, net, ['$V_{33k}$', '$V_{200\\mu H}$', '$V_C$', '$V_{2.7k}$', '$V_{6.8k}$', '$V_{2mH}$'], no === 13 ? [15, 0, 0, 0, 0, 0] : [15 - vm, vm, 0, vm, 0, vm], no === 13 ? H.il : H.il,
                no === 13 ? [T`Inductors short, capacitor open: the 200 µH holds its node at ground and the right-hand part is cut off.`, T`$V_{33k} = 15\,\text{V}$, everything else $0$.`] : [T`Inductors open, capacitor short: the 33 kΩ and 2.7 kΩ form a divider; no current reaches the 6.8 kΩ.`, T`$V_{33k} = 13.87$, $V_{200\mu H} = V_{2.7k} = V_{2mH} = 1.134\,\text{V}$, $V_C = V_{6.8k} = 0$.`]);
        }),
        item(15, '9.7.10', 'An ideal inductor across a battery', 'For the circuit shown in Figure 9.7.10, determine the inductor current 20 µs after the power is switched on (an ideal inductor with no internal resistance).', [P('$i_L$', 0.2, 'A')], [H.ramp], [T`$i = \dfrac{10 \times 20\,\mu\text{s}}{1\,\text{mH}} = 0.2\,\text{A}$.`], () => [rk(10 / 1e-3 * 1e9, 1e9, 20 * u)], {idea: 'With no resistance to limit it, an inductor’s current ramps for as long as the voltage is applied.'}),
        item(16, '9.7.11', 'An ideal inductor runs away', 'For the circuit shown in Figure 9.7.11, determine the inductor current 100 ms after the power is switched on (an ideal inductor with no internal resistance).', [P('$i_L$', 2.5e6, 'A')], [H.ramp], [T`$i = \dfrac{50 \times 0.1}{2\,\mu\text{H}} = 2.5\times10^{6}\,\text{A}$: absurd in practice, which is the point: real inductors and sources have resistance.`], () => [rk(50 / 2e-6 * 1e9, 1e9, 0.1)], {idea: 'With no resistance to limit it, an inductor’s current ramps for as long as the voltage is applied.'}),
        item(17, '9.7.12', 'Time constant of an RL circuit', 'Determine the time constant and the time required to reach steady state for the circuit shown in Figure 9.7.12.', [P('$\\tau$', 20, 'ms'), P('Steady state after', 100, 'ms')], [H.tau], [T`$\tau = L/R = 0.5/25 = 20\,\text{ms}$; $100\,\text{ms}$.`], () => [0.5 / 25 / m, 5 * 0.5 / 25 / m], {idea: IDEA.rc}),
        item(18, '9.7.13', 'A nanosecond time constant', 'Determine the time constant and the time required to reach steady state for the circuit shown in Figure 9.7.13.', [P('$\\tau$', 20, 'ns'), P('Steady state after', 100, 'ns')], [H.tau], [T`$\tau = 40\,\mu\text{H}/2\,\text{k}\Omega = 20\,\text{ns}$; $100\,\text{ns}$.`], () => [40 * u / (2 * k) / n, 5 * 40 * u / (2 * k) / n], {idea: IDEA.rc}),
        item(19, '9.7.12', 'Energising an inductor, ideal and real', 'For the circuit shown in Figure 9.7.12, determine the current 200 ms and 2 s after the switch is thrown. Then, if the inductor has 5 Ω of internal resistance, find the final current and the voltage across the inductor’s terminals once settled.', [P('$i$ at 200 ms', 0.48 * (1 - ex(-10)), 'A'), P('$i$ at 2 s', 0.48, 'A'), P('Final current with 5 Ω', 0.4, 'A'), P('Inductor voltage, settled', 2, 'V')], [H.rl],
            [T`$\tau = 20\,\text{ms}$: at 200 ms (ten time constants) $i = 0.48(1 - e^{-10}) = 0.47998\,\text{A}$; at 2 s, $0.48\,\text{A}$, with $v_L \approx 0$.`, T`With 5 Ω inside: $12/30 = 0.4\,\text{A}$, and the inductor's terminals show $0.4 \times 5 = 2\,\text{V}$ even when settled. (The book points to Figure 9.7.2, a network with no source; its numbers fit Figure 9.7.12.)`],
            () => [rk(0.48, 20 * m, 0.2), rk(0.48, 20 * m, 2), dcSolve([['V', 1, 0, 12], ['R', 1, 2, 25], ['R', 2, 0, 5]]).i(0), dcSolve([['V', 1, 0, 12], ['R', 1, 2, 25], ['R', 2, 0, 5]]).v(2)], {idea: 'A real inductor’s winding resistance stays in the circuit once the transient is over.'}),
        item(20, '9.7.13', 'Two and a half time constants', 'For the circuit shown in Figure 9.7.13, determine the inductor voltage and current 50 ns and 100 ms after the switch is thrown.', [P('$v_L$ at 50 ns', 5 * ex(-2.5), 'V'), P('$i$ at 50 ns', 2.5 * (1 - ex(-2.5)), 'mA'), P('$v_L$ at 100 ms', 0, 'V'), P('$i$ at 100 ms', 2.5, 'mA')], [H.rl],
            [T`$\tau = 20\,\text{ns}$, so $50\,\text{ns} = 2.5\tau$: $v_L = 5e^{-2.5} = 0.410\,\text{V}$, $i = 2.5(1 - e^{-2.5}) = 2.295\,\text{mA}$.`, T`At $100\,\text{ms}$ it has long settled: $v_L = 0$, $i = 2.5\,\text{mA}$.`], () => { const i1 = rk(2.5, 20 * n, 50 * n); return [5 * (1 - i1 / 2.5), i1, 0, rk(2.5, 20 * n, 0.1)]; }, {idea: IDEA.rc}),
        item(21, '9.7.14', 'RL time constant, position 1', 'Determine the time constant and the time required to reach steady state for the circuit shown in Figure 9.7.14, switch position 1.', [P('$\\tau$', 40, 'ns'), P('Steady state after', 200, 'ns')], [H.tau], [T`$\tau = 400\,\mu\text{H}/10\,\text{k}\Omega = 40\,\text{ns}$; $200\,\text{ns}$.`], () => [400 * u / (10 * k) / n, 5 * 400 * u / (10 * k) / n], {idea: IDEA.rc}),
        item(22, '9.7.15', 'Charge and discharge time constants', 'Determine the charge and discharge time constants for the circuit shown in Figure 9.7.15.', [P('Energising $\\tau$', 20, 'ns'), P('De-energising $\\tau$', 20 / 51, 'ns')], [H.tau], [T`Energising through 1 kΩ: $20\,\mu\text{H}/1\,\text{k}\Omega = 20\,\text{ns}$.`, T`De-energising through $1 + 50 = 51\,\text{k}\Omega$: $0.392\,\text{ns}$.`], () => [20 * u / k / n, 20 * u / (51 * k) / n], {idea: IDEA.rc}),
        item(23, '9.7.14', 'The kick when the switch opens', 'Given the circuit shown in Figure 9.7.14, determine the inductor current 1 ms after the power is turned on. The switch is then thrown to position 2: what is the size of the inductor voltage at the instant of switching (ideal switch)?', [P('$i_L$ at 1 ms', 3, 'mA'), P('$|v_L|$ at switching', 60, 'V')], [H.rl, 'An inductor’s current cannot change instantly: right after switching it is still flowing, now through the 20 kΩ.'],
            [T`After $1\,\text{ms}$ (25 000 time constants): $i = 30/10\,\text{k} = 3\,\text{mA}$.`, T`The same $3\,\text{mA}$ is forced through $20\,\text{k}\Omega$: $|v_L| = 60\,\text{V}$, twice the supply.`], () => [rk(3, 40 * n, 1 * m), 3e-3 * 20e3], {idea: 'Interrupting an inductor’s current produces a voltage spike: here twice the supply, and with a larger resistor, far more.'}),
        item(24, '9.7.15', 'A 510 V spike from 10 V', 'For the circuit shown in Figure 9.7.15, determine the inductor current 400 µs after the power is turned on. The switch is then thrown to position 2: what is the size of the inductor voltage at the instant of switching (ideal switch)?', [P('$i_L$ at 400 µs', 10, 'mA'), P('$|v_L|$ at switching', 510, 'V')], [H.rl, 'An inductor’s current cannot change instantly.'],
            [T`Settled: $i = 10/1\,\text{k} = 10\,\text{mA}$.`, T`That current through $51\,\text{k}\Omega$: $|v_L| = 510\,\text{V}$.`], () => [rk(10, 20 * n, 400 * u), 10e-3 * 51e3], {idea: 'Interrupting an inductor’s current produces a voltage spike: here 51 times the supply.'}),
        item(25, '9.7.16', 'RL with two resistors', 'Determine the time constant and the time required to reach steady state for the circuit shown in Figure 9.7.16, switch position 1.', [P('$\\tau$', 250 / 300, 'µs'), P('Steady state after', 1250 / 300, 'µs')], [H.tau], [T`$\tau = 250\,\mu\text{H}/300\,\Omega = 0.833\,\mu\text{s}$; $4.17\,\mu\text{s}$.`], () => [250 / 300, 5 * 250 / 300], {idea: IDEA.rc}),
        item(26, '9.7.16', 'Settled, then shorted', 'Given the circuit shown in Figure 9.7.16, determine the inductor current and voltage 10 ms after the power is turned on. The switch is then thrown to position 2: how long will the inductor take to discharge to nearly zero amps?', [P('$i_L$ at 10 ms', 80, 'mA'), P('$v_L$ at 10 ms', 0, 'V'), P('Discharge time', 6.25, 'µs')], [H.rl, H.tau],
            [T`Settled: $i = 24/300 = 80\,\text{mA}$ and $v_L = 0$.`, T`Discharging through the 200 Ω: $\tau = 1.25\,\mu\text{s}$, about $6.25\,\mu\text{s}$.`], () => [rk(80, 250 / 300 * u, 10 * m), 0, 5 * 250 * u / 200 / u], {idea: IDEA.rc}),
        item(27, '9.7.12', 'Settling an RL circuit in 2 ms', 'For Figure 9.7.12, determine a new resistor value such that steady state is reached in 2 milliseconds.', [P('New resistor', 1250, 'Ω')], [H.tau], [T`$\tau = 0.4\,\text{ms}$, so $R = L/\tau = 0.5/0.4\,\text{ms} = 1250\,\Omega$.`], () => [1250 * (1 - rk(1, 0.5 / 1250, 2 * m)) / ex(-5)], {idea: IDEA.rc}),
        item(28, '9.7.13', 'Choosing the inductor', 'For Figure 9.7.13, determine a new inductor value such that steady state is reached in 5 microseconds.', [P('New inductor', 2, 'mH')], [H.tau], [T`$\tau = 1\,\mu\text{s}$, so $L = \tau R = 1\,\mu\text{s} \times 2\,\text{k}\Omega = 2\,\text{mH}$.`], () => [2 * (1 - rk(1, 2 * m / (2 * k), 5 * u)) / ex(-5)], {idea: IDEA.rc}),
        item(29, '9.7.17', 'A Thévenin RL time constant', 'Determine the time constant and the time required to reach steady state for the circuit shown in Figure 9.7.17 (switch position 1).', [P('$\\tau$', 2.5, 'µs'), P('Steady state after', 12.5, 'µs')], [H.tau, 'The inductor sees the Thévenin resistance of the source and the two resistors.'], [T`$R_{Th} = 3 \parallel 6 = 2\,\text{k}\Omega$: $\tau = 5\,\text{mH}/2\,\text{k}\Omega = 2.5\,\mu\text{s}$; $12.5\,\mu\text{s}$.`],
            () => { const r = rth([['V', 1, 0, 60], ['R', 1, 2, 3 * k], ['R', 2, 0, 6 * k]], 2); return [5 * m / r / u, 25 * m / r / u]; }, {idea: IDEA.rc, level: 2, minutes: '15–30 min'}),
        item(30, '9.7.17', 'Settled RL, then switched', 'For the circuit shown in Figure 9.7.17, determine the inductor voltage 400 µs after the power is turned on. The switch is then thrown to position 2: how long will the inductor take to discharge to nearly zero amps?', [P('$v_L$ at 400 µs', 0, 'V'), P('Discharge time', 25, 'µs')], [H.rl, H.tau],
            [T`After 160 time constants the inductor is settled: $v_L = 0$ (carrying $40\,\text{V}/2\,\text{k}\Omega = 20\,\text{mA}$).`, T`Through the 1 kΩ: $\tau = 5\,\mu\text{s}$, about $25\,\mu\text{s}$.`], () => [Math.abs(40 * ex(-400 / 2.5)) < 1e-12 ? 0 : 1, 5 * 5 * m / k / u], {idea: IDEA.rc, level: 2, minutes: '15–30 min'})
    ];
    chapter('fiore-dc', {no: 9, title: 'Inductors', url: FDC + '09:_Inductors/9.7:_Exercises', topic: 'circuits', level: 1, from: '2026-12-03', minutes: '10–20 min', prereq: 'Inductance; series and parallel combinations; RL transients.', idea: IDEA.rc}, c9);

    /* ---- chapter 10 ---- */
    // the book's BH curves (Figure 10.3.6), digitised: H in At/m, B in teslas; answers read from them are good to a few per cent
    const BH = {
        sheet: [[0, 0], [10, .023], [20, .057], [30, .101], [40, .148], [50, .232], [60, .339], [70, .496], [80, .631], [90, .745], [110, .839], [120, .869], [140, .913], [160, .95], [180, .983], [200, 1.02], [250, 1.084], [300, 1.14], [400, 1.228], [500, 1.278], [600, 1.309], [700, 1.326]],
        cast: [[0, 0], [80, .044], [110, .097], [150, .181], [200, .289], [250, .406], [280, .48], [310, .537], [350, .604], [400, .68], [450, .742], [500, .784], [550, .829], [600, .872], [650, .913], [700, .95], [800, 1.02]]
    };
    const Hof = (mat, B) => { const t = BH[mat]; for (let i = 1; i < t.length; i++) if (B <= t[i][1]) { const [h0, b0] = t[i - 1], [h1, b1] = t[i]; return h0 + (B - b0) * (h1 - h0) / (b1 - b0); } return NaN; };
    const mu0 = 4 * Math.PI * 1e-7, TOL = .05;
    const core = (no, mat, A, l, N, phi, ask, extra = '') => {
        const B = phi / A, Hh = Hof(mat, B), NI = Hh * l, v = ask === 'I' ? NI / N : NI / N;
        const name = mat === 'sheet' ? 'sheet steel' : 'cast steel';
        return {B, Hh, NI, name};
    };
    const mag = (no, title, text, parts, steps, verify, more = {}) => item(no, more.fig || '10.6.1', title, text, parts, [H.bh], steps, verify, {idea: IDEA.mag, topic: 'fields', note: 'Values read from a BH curve: answers within 5 % count.', ...more});
    const c1 = core(1, 'sheet', 1e-4, 0.08, 100, 8e-5), c2 = core(2, 'cast', 1e-4, 0.08, 100, 8e-5), c3 = core(3, 'cast', 4e-4, 0.1, 200, 4e-4), c4 = core(4, 'sheet', 4e-4, 0.1, 200, 4e-4);
    const HA7 = Hof('sheet', 0.5), HB7 = Hof('cast', 0.5), HA8 = Hof('sheet', 0.6), HB8 = Hof('cast', 0.6), H9 = Hof('sheet', 0.6), H9c = Hof('cast', 0.6), H13 = Hof('sheet', 0.2);
    const c10 = [
        mag(1, 'Current for a sheet steel core', T`In the magnetic circuit of Figure 10.6.1, the cross section is 1 cm by 1 cm and the path length 8 cm. The core is sheet steel with 100 turns. Determine the current needed for a flux of $8\times10^{-5}\,\text{Wb}$.`, [P('$I$', c1.NI / 100 * 1e3, 'mA', TOL)],
            [T`$B = \dfrac{8\times10^{-5}}{10^{-4}} = 0.8\,\text{T}$; the sheet steel curve gives $H \approx ${tf(c1.Hh, 3)}\,\text{At/m}$.`, T`$NI = Hl = ${tf(c1.NI, 3)}\,\text{At}$, so $I = ${tf(c1.NI / 100 * 1e3, 3)}\,\text{mA}$.`], () => [Hof('sheet', 0.8) * 0.08 / 100 * 1e3]),
        mag(2, 'The same core in cast steel', T`Repeat problem 1 (cross section 1 cm by 1 cm, path 8 cm, 100 turns, flux $8\times10^{-5}\,\text{Wb}$) with a cast steel core.`, [P('$I$', c2.NI / 100, 'A', TOL)],
            [T`$B = 0.8\,\text{T}$; on the cast steel curve $H \approx ${tf(c2.Hh, 3)}\,\text{At/m}$.`, T`$NI = ${tf(c2.NI, 3)}\,\text{At}$, $I = ${tf(c2.NI / 100, 3)}\,\text{A}$: about five times the sheet steel current.`], () => [Hof('cast', 0.8) * 0.08 / 100]),
        mag(3, 'A larger cast steel core', T`For the core of Figure 10.6.1 with a 2 cm by 2 cm cross section, a 10 cm path, cast steel and 200 turns, determine the current needed for a flux of $4\times10^{-4}\,\text{Wb}$.`, [P('$I$', c3.NI / 200, 'A', TOL)],
            [T`$B = \dfrac{4\times10^{-4}}{4\times10^{-4}} = 1\,\text{T}$; cast steel needs $H \approx ${tf(c3.Hh, 3)}\,\text{At/m}$.`, T`$NI = ${tf(c3.NI, 3)}\,\text{At}$, $I = ${tf(c3.NI / 200, 3)}\,\text{A}$.`], () => [Hof('cast', 1) * 0.1 / 200]),
        mag(4, 'The larger core in sheet steel', 'Repeat problem 3 (2 cm by 2 cm, 10 cm path, 200 turns, 4E−4 Wb) using sheet steel.', [P('$I$', c4.NI / 200 * 1e3, 'mA', TOL)],
            [T`$B = 1\,\text{T}$; sheet steel needs $H \approx ${tf(c4.Hh, 3)}\,\text{At/m}$.`, T`$NI = ${tf(c4.NI, 3)}\,\text{At}$, $I = ${tf(c4.NI / 200 * 1e3, 3)}\,\text{mA}$.`], () => [Hof('sheet', 1) * 0.1 / 200 * 1e3]),
        mag(5, 'Turns for 50 mA', T`For the core of Figure 10.6.1 (1 cm by 1 cm, 8 cm path, sheet steel), determine the number of turns needed for a flux of $8\times10^{-5}\,\text{Wb}$ with a current of 50 mA.`, [P('$N$', c1.NI / 0.05, 'turns', TOL)],
            [T`As in problem 1, $NI = ${tf(c1.NI, 3)}\,\text{At}$.`, T`$N = ${tf(c1.NI, 3)}/0.05 = ${tf(c1.NI / 0.05, 3)}$ turns.`], () => [Hof('sheet', 0.8) * 0.08 / 0.05]),
        mag(6, 'Turns for 200 mA', T`For the core of Figure 10.6.1 (2 cm by 2 cm, 10 cm path, sheet steel), determine the number of turns needed for a flux of $4\times10^{-4}\,\text{Wb}$ with a current of 200 mA.`, [P('$N$', c4.NI / 0.2, 'turns', TOL)],
            [T`As in problem 4, $NI = ${tf(c4.NI, 3)}\,\text{At}$.`, T`$N = ${tf(c4.NI / 0.2, 3)}$ turns.`], () => [Hof('sheet', 1) * 0.1 / 0.2]),
        mag(7, 'A core of two materials', T`In Figure 10.6.2 the cross section is 1 cm by 1 cm. Section A is sheet steel with a 6 cm path; section B is cast steel, 2 cm. With 500 turns, determine the current for a flux of $5\times10^{-5}\,\text{Wb}$.`, [P('$I$', (HA7 * 0.06 + HB7 * 0.02) / 500 * 1e3, 'mA', TOL)],
            [T`$B = 0.5\,\text{T}$ in both sections: $H_A \approx ${tf(HA7, 3)}$, $H_B \approx ${tf(HB7, 3)}\,\text{At/m}$.`, T`$NI = ${tf(HA7, 3)} \times 0.06 + ${tf(HB7, 3)} \times 0.02 = ${tf(HA7 * 0.06 + HB7 * 0.02, 3)}\,\text{At}$, $I = ${tf((HA7 * 0.06 + HB7 * 0.02) / 500 * 1e3, 3)}\,\text{mA}$.`], () => [(Hof('sheet', 0.5) * 0.06 + Hof('cast', 0.5) * 0.02) / 0.5], {fig: '10.6.2'}),
        mag(8, 'Turns for a two-material core', T`For Figure 10.6.2 (1 cm by 1 cm; section A sheet steel, 6 cm; section B cast steel, 2 cm), determine the turns needed for a flux of $6\times10^{-5}\,\text{Wb}$ with 50 mA.`, [P('$N$', (HA8 * 0.06 + HB8 * 0.02) / 0.05, 'turns', TOL)],
            [T`$B = 0.6\,\text{T}$: $H_A \approx ${tf(HA8, 3)}$, $H_B \approx ${tf(HB8, 3)}\,\text{At/m}$.`, T`$NI = ${tf(HA8 * 0.06 + HB8 * 0.02, 3)}\,\text{At}$, $N = ${tf((HA8 * 0.06 + HB8 * 0.02) / 0.05, 3)}$ turns.`], () => [(Hof('sheet', 0.6) * 0.06 + Hof('cast', 0.6) * 0.02) / 0.05], {fig: '10.6.2'}),
        mag(9, 'A transformer’s magnetising current', T`The transformer of Figure 10.6.3 has a 5 cm by 5 cm sheet steel core with a 20 cm path; $N_1 = 500$ and $N_2 = 200$. A primary current of 1 A establishes $1.5\times10^{-3}\,\text{Wb}$. Determine the secondary current.`, [P('$I_2$', (500 - H9 * 0.2) / 200, 'A', 0.02)],
            [T`$B = \dfrac{1.5\times10^{-3}}{25\times10^{-4}} = 0.6\,\text{T}$, $H \approx ${tf(H9, 3)}\,\text{At/m}$, $Hl = ${tf(H9 * 0.2, 3)}\,\text{At}$.`, T`$N_1I_1 - N_2I_2 = Hl$: $I_2 = \dfrac{500 - ${tf(H9 * 0.2, 3)}}{200} = ${tf((500 - H9 * 0.2) / 200, 3)}\,\text{A}$, a little under the ideal 2.5 A.`], () => [(500 - Hof('sheet', 0.6) * 0.2) / 200], {fig: '10.6.3', level: 2, minutes: '15–30 min'}),
        mag(10, 'Turns for 3 A in the secondary', 'Under the conditions of problem 9, change the secondary turns so that the secondary current is 3 A with the same 1 A primary current.', [P('$N_2$', (500 - H9 * 0.2) / 3, 'turns', 0.02)],
            [T`$N_2 = \dfrac{500 - ${tf(H9 * 0.2, 3)}}{3} = ${tf((500 - H9 * 0.2) / 3, 3)}$ turns.`], () => [(500 - Hof('sheet', 0.6) * 0.2) / 3], {fig: '10.6.3', level: 2, minutes: '15–30 min'}),
        mag(11, 'Cast steel in the transformer', 'In general, how would the result of problem 9 change if cast steel were used instead of sheet steel? Find the new secondary current, and say whether it is higher or lower.', [P('$I_2$ with cast steel', (500 - H9c * 0.2) / 200, 'A', 0.03), btext('Higher or lower?', 'lower')],
            [T`Cast steel needs $H \approx ${tf(H9c, 3)}\,\text{At/m}$ at 0.6 T: $Hl = ${tf(H9c * 0.2, 3)}\,\text{At}$.`, T`$I_2 = ${tf((500 - H9c * 0.2) / 200, 3)}\,\text{A}$: lower, because more of the primary's ampere-turns go into magnetising the core.`], () => [(500 - Hof('cast', 0.6) * 0.2) / 200, null], {fig: '10.6.3', level: 2, minutes: '15–30 min'}),
        mag(12, 'What the turns ratio means', 'From problems 9 to 11: in an ideal transformer, what does the turns ratio N1/N2 give for problem 9’s transformer, and should the core have higher or lower permeability to approach it?', [P('Ideal $I_2/I_1 = N_1/N_2$', 2.5, ''), btext('Core permeability: higher or lower?', 'higher')],
            ['The ideal current ratio is N1/N2 = 500/200 = 2.5: the secondary current would be 2.5 A.', 'The shortfall is the magnetising ampere-turns Hl; a core of higher permeability (needing less H for the same B), a short path and no air gaps make it small.'], () => [500 / 200, null], {fig: '10.6.3', level: 2, minutes: '15–30 min'}),
        mag(13, 'A core with an air gap', T`The core of Figure 10.6.4 has a 1 cm by 2 cm cross section and a 6 cm path, all sheet steel except a 1 mm air gap. With $N = 1000$ turns, determine the current for a flux of $4\times10^{-5}\,\text{Wb}$.`, [P('$I$', (H13 * 0.059 + 0.2 / mu0 * 1e-3) / 1000 * 1e3, 'mA', TOL)],
            [T`$B = \dfrac{4\times10^{-5}}{2\times10^{-4}} = 0.2\,\text{T}$. Steel: $H \approx ${tf(H13, 3)}\,\text{At/m}$ over $5.9\,\text{cm}$: $${tf(H13 * 0.059, 3)}\,\text{At}$.`, T`Gap: $H = B/\mu_0 = ${tf(0.2 / mu0, 4)}\,\text{At/m}$ over $1\,\text{mm}$: $${tf(0.2 / mu0 * 1e-3, 4)}\,\text{At}$, nearly all of the total.`, T`$I = ${tf((H13 * 0.059 + 0.2 / mu0 * 1e-3) / 1000 * 1e3, 3)}\,\text{mA}$. (The book gives $4\times10^{-4}\,\text{Wb}$, which would need 2 T, beyond what sheet steel can carry; $4\times10^{-5}\,\text{Wb}$ is used.)`],
            () => [(Hof('sheet', 0.2) * 0.059 + 0.2 / (4e-7 * Math.PI) * 1e-3)], {fig: '10.6.4', changes: 'The book’s flux of 4E−4 Wb would need 2 T, beyond saturation for sheet steel; 4E−5 Wb is used. Wording otherwise lightly edited; the figure is the book’s own. Answers worked out and checked independently; hints and worked steps added.'}),
        mag(14, 'Turns for the gapped core', 'Using the data of problem 13, determine the number of turns needed to establish the same flux with an input current of 200 mA.', [P('$N$', (H13 * 0.059 + 0.2 / mu0 * 1e-3) / 0.2, 'turns', TOL)],
            [T`$NI = ${tf(H13 * 0.059 + 0.2 / mu0 * 1e-3, 4)}\,\text{At}$ (problem 13).`, T`$N = ${tf((H13 * 0.059 + 0.2 / mu0 * 1e-3) / 0.2, 3)}$ turns.`], () => [(Hof('sheet', 0.2) * 0.059 + 0.2 / mu0 * 1e-3) / 0.2], {fig: '10.6.4'}),
        ...[
            [15, 'A 6:1 step-down transformer', 'An ideal transformer has a 6:1 voltage step-down ratio. Its primary is driven by 24 VAC and the load is 100 Ω. Determine the load voltage and current and the primary current.', [P('Load voltage', 4, 'V'), P('Load current', 40, 'mA'), P('Primary current', 40 / 6, 'mA')], [T`$V_2 = 24/6 = 4\,\text{V}$, $I_2 = 4/100 = 40\,\text{mA}$.`, T`$I_1 = I_2/6 = 6.67\,\text{mA}$.`], () => { const a = 6, I2 = 24 / a / 100; return [24 / a, I2 * 1e3, 24 / (100 * a * a) * 1e3]; }],
            [16, 'A centre-tapped secondary', 'A 120 VAC transformer has a 36 V centre-tapped secondary. Each half of the secondary drives its own 50 Ω load. Determine the load currents and the primary current.', [P('Each load current', 0.36, 'A'), P('Primary current', 0.108, 'A')], [T`Each half gives $18\,\text{V}$: $18/50 = 0.36\,\text{A}$.`, T`Power: $2 \times 18 \times 0.36 = 12.96\,\text{W}$, so $I_1 = 12.96/120 = 0.108\,\text{A}$.`], () => [18 / 50, 2 * 18 ** 2 / 50 / 120]],
            [17, 'Impedance through a 12:1 transformer', 'An ideal transformer has a 12:1 voltage step-down ratio. If its secondary drives a 10 Ω load, what impedance is seen from the primary?', [P('$Z_1$', 1440, 'Ω')], [T`$Z_1 = a^2Z_2 = 144 \times 10 = 1440\,\Omega$.`], () => [12 ** 2 * 10]],
            [18, 'Impedance through a step-up transformer', 'An ideal transformer has a 1:5 voltage step-up ratio. If its secondary drives a 2 Ω load, what impedance is seen from the primary?', [P('$Z_1$', 0.08, 'Ω')], [T`$a = 1/5$: $Z_1 = Z_2/25 = 0.08\,\Omega$.`], () => [2 / 25]],
            [19, 'VA rating of a step-down transformer', 'A step-down transformer with N = 8 has a 15 V RMS secondary connected to a 5 Ω load. Determine the minimum acceptable VA rating.', [P('Rating', 45, 'VA')], [T`$S = V_2^2/R = 225/5 = 45\,\text{VA}$.`], () => [15 * (15 / 5)]],
            [20, 'VA rating of a step-up transformer', 'A step-up transformer with N = 0.5 is driven from 120 VAC; its secondary drives a 150 Ω load. Determine the minimum acceptable VA rating.', [P('Rating', 384, 'VA')], [T`$V_2 = 120/0.5 = 240\,\text{V}$; $S = 240^2/150 = 384\,\text{VA}$.`], () => [240 * (240 / 150)]],
            [21, 'A transformer connected backwards', 'A transformer rated 120 VAC primary, 18 V secondary is accidentally connected backwards: its secondary goes to the 120 V source and its primary to a 16 Ω load. Find the load current and the VA needed in the normal and the reversed connections.', [P('Normal load current', 18 / 16, 'A'), P('Normal VA', 18 * 18 / 16, 'VA'), P('Reversed load current', 800 / 16, 'A'), P('Reversed VA', 800 * 800 / 16, 'VA')], [T`Normal: $18/16 = 1.125\,\text{A}$, $20.25\,\text{VA}$.`, T`Reversed: the winding steps up by $120/18$: $800\,\text{V}$ across $16\,\Omega$ is $50\,\text{A}$ and $40\,000\,\text{VA}$, about 2000 times the rating.`], () => { const v = 120 * 120 / 18; return [18 / 16, 18 ** 2 / 16, v / 16, v ** 2 / 16]; }],
            [22, 'A 70 V public address system', 'In the airport public address system of Figure 10.6.5, an amplifier with a 70 V RMS output feeds four loudspeakers in parallel, each through a 10:1 step-down transformer into an 8 Ω (resistive) speaker. With ideal transformers and no cable resistance, find the power to each loudspeaker and the total amplifier current.', [P('Power per loudspeaker', 49 / 8, 'W'), P('Total amplifier current', 4 * 49 / 8 / 70, 'A')], [T`Each speaker gets $7\,\text{V}$: $49/8 = 6.125\,\text{W}$.`, T`Each line draws $6.125/70 = 87.5\,\text{mA}$; four lines: $0.35\,\text{A}$.`], () => { const z = 100 * 8; return [(70 / 10) ** 2 / 8, 4 * 70 / z]; }],
            [23, 'Why 70 V lines', 'Continuing problem 22, each 150 m feed is a pair of AWG 22 wires (52.96 Ω/km). Find the power lost in each feed. Then, without the transformers and with the amplifier lowered to 7 V RMS to compensate, find the power lost in each feed.', [P('Loss per feed, 70 V system', 0.0858 ** 2 * 15.888, 'W', 0.02), P('Loss per feed, 7 V without transformers', (7 / (8 + 15.888)) ** 2 * 15.888, 'W', 0.02)], [T`Each feed is $300\,\text{m}$ of wire: $15.89\,\Omega$. With the transformer the line sees $800 + 15.89\,\Omega$: $I = 85.8\,\text{mA}$, loss $0.117\,\text{W}$.`, T`Without it, $7\,\text{V}$ into $8 + 15.89\,\Omega$: $I = 0.293\,\text{A}$, loss $1.36\,\text{W}$, more than the speaker gets.`], () => { const r = 0.3 * 52.96; return [(70 / (800 + r)) ** 2 * r, (7 / (8 + r)) ** 2 * r]; }]
        ].map(([no, title, text, parts, steps, verify]) => item(no, no >= 22 ? '10.6.5' : null, title, text, parts, [H.xf], steps, verify, {idea: IDEA.xf, topic: 'power', ...(no >= 21 ? {level: 2, minutes: '15–30 min'} : {})}))
    ];
    chapter('fiore-dc', {no: 10, title: 'Magnetic Circuits and Transformers', url: FDC + '10:_Magnetic_Circuits_and_Transformers/10.6:_Exercises', topic: 'fields', level: 1, from: '2026-12-03', minutes: '10–20 min', prereq: 'Flux and flux density; magnetising force; BH curves; ideal transformer relations.', idea: IDEA.mag}, c10);
}
