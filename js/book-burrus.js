/* C. Sidney Burrus, Fast Fourier Transforms (Rice University, OpenStax CNX; CC BY), via Engineering LibreTexts. The
   book is a monograph on how FFTs work: index maps, polynomial residues and the Chinese remainder theorem, Rader's,
   Bluestein's and Goertzel's algorithms, Winograd's short DFTs and complexity theorems, the Cooley–Tukey, split-radix,
   prime factor and Winograd FFTs, and fast convolution. It sets no exercises, so the problems here are its worked
   examples, operation counts and tables rebuilt as problems, named by section ("section 2.2, worked example 1") and
   linked to that section's page. Where the book works with symbols only, data are chosen here, and each such item
   says so. Its printed counts (tables 6.2.1 and 9.5.1, 12.5.1) are checked against ours (printed).
   Where a problem meets a slip in the book, it uses the right value and the steps say what the book prints: the sign
   of the s term in the product modulo s² + 1 (6.2), the sign of j in the split-radix bracket for C(4k + 3) (8.4), the
   second output equation of the second-order Goertzel algorithm (4.4), the row and column labels of Rader's length-5
   matrix (4.2), the radix-2 butterfly figure's second output (8.2), and the rounded constant 0.362 in the length-5
   flow graph (6.2).
   Every answer is worked out here, with verify() recomputing it another way: FFTs implemented and run (radix 2,
   radix 4, split radix, mixed radix, prime factor, Rader, Bluestein, Goertzel, Winograd's length 5) and compared
   with the direct DFT, with their multiplications counted as they run; polynomial division for residues;
   brute-force searches for primitive roots, orders and lengths; overlap-add and overlap-save run on data; the block
   recursion's matrix built and its eigenvalues found; and the Fermat number transform carried out modulo 17.
   Left out: chapter 1 (an overview), chapter 7 (an algebraic view of the FFT by Markus Püschel), chapter 10 (FFTW, by
   Steven G. Johnson and Matteo Frigo), chapters 11 and 13 (surveys), the appendices of programs, and sections with
   nothing to work out.
   Figures: the book's own, at twice the size shown. None shows an answer.
   One batch, Levels 2–4, starting at FROM, after every other book's start, so no day already shown changes. */
{
    const BU = 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Signal_Processing_and_Modeling/Fast_Fourier_Transforms_(Burrus)/';
    const FROM = '2027-01-02'; // later than every other book's start, so no day already shown changes
    book('burrus', {
        title: 'Fast Fourier Transforms', short: 'Burrus, Fast Fourier Transforms', author: 'C. Sidney Burrus', kind: 'Open textbook (Rice)',
        url: BU, license: 'CC BY', licenseUrl: 'https://creativecommons.org/licenses/by/', chapterCount: 14, unit: 'problem', // worked examples and counts, not exercises
        about: 'Rice University’s monograph on how fast Fourier transforms work: index maps and in-place scrambling, polynomial residues, Rader’s, Bluestein’s and Goertzel’s algorithms, Winograd’s short DFTs and lower bounds, the Cooley–Tukey, split-radix, prime factor and Winograd FFTs and their operation counts, and fast convolution by overlap methods, block recursion and number theoretic transforms. The book sets no exercises, so these are its worked examples and counts rebuilt as problems. Levels 2–4.',
        changes: 'A worked example or operation count from the book, rebuilt as a problem: the book’s setup, now for the reader to work out; where the book uses symbols only, data are chosen here. Named by its section. Wording edited and typeset; any figure is the book’s own. Answers worked out and checked independently; hints and worked steps added.'
    });
    const CH = {2: '02%3A_Multidimensional_Index_Mapping', 3: '03%3A_Polynomial_Description_of_Signals', 4: '04%3A_The_DFT_as_Convolution_or_Filtering',
        5: '05%3A_Factoring_the_Signal_Processing_Operators', 6: '06%3A_Winograd%27s_Short_DFT_Algorithms', 8: '08%3A_The_Cooley-Tukey_Fast_Fourier_Transform_Algorithm',
        9: '09%3A_The_Prime_Factor_and_Winograd_Fourier_Transform_Algorithms', 12: '12%3A_Convolution_Algorithms'};
    const SEC = {};
    [['2.02', 'The_Index_Map'], ['2.03', 'In-Place_Calculation_of_the_DFT_and_Scrambling'], ['2.04', 'Efficiencies_Resulting_from_Index_Mapping_with_the_DFT'],
        ['3.02', 'Polynomial_Reduction_and_the_Chinese_Remainder_Theorem'], ['3.03', 'The_DFT_as_a_Polynomial_Evaluation'],
        ['4.02', 'Rader%27s_Conversion_of_the_DFT_into_Convolution'], ['4.03', 'The_Chirp_Z-Transform_or_Bluestein%27s_Algorithm'], ['4.04', 'Goertzel%27s_Algorithm_or_A_Better_DFT_Algorithm'],
        ['5.02', 'The_FFT_from_Factoring_the_DFT_Operator'], ['6.02', 'Winograd_Fourier_Transform_Algorithm_(WFTA)'], ['6.04', 'Winograd%27s_Complexity_Theorems'],
        ['8.02', 'Basic_Cooley-Tukey_FFT'], ['8.03', 'Modifications_to_the_Basic_Cooley-Tukey_FFT'], ['8.04', 'The_Split-Radix_FFT_Algorithm'],
        ['9.03', 'The_Winograd_Fourier_Transform_Algorithm'], ['9.05', 'Evaluation_of_the_PFA_and_WFTA'],
        ['12.02', 'Fast_Convolution_by_Overlap-Add_and_Overlap-Save'], ['12.03', 'Block_Processing_-_a_Generalization_of_Overlap_Methods'], ['12.05', 'Number_Theoretic_Transforms_for_Convolution']
    ].forEach(([s, name]) => { const [c, k] = s.split('.').map(Number); SEC[`${c}.${k}`] = `${CH[c]}/${s}%3A_${name}`; });
    const chUrl = c => BU + CH[c];
    Object.assign(BOOKS.burrus.figures, {
        '2.2.1': [360, 193, 'Three 4-by-4 arrays of dots joined by lines: the input array x(n1, n2), indexed by n1 across and n2 down; the array after the row transforms, x(k1, n2) times the twiddle factors (TF); and the output array X(k1, k2). Lines show each row of the first array feeding one row of the second, and each column of the second feeding one column of the third.'],
        '2.2.2': [360, 221, 'The same picture for a 3-by-5 array: the input array x(n1, n2) with three columns (n1) and five rows (n2), the array x(k1, n2) after the length-3 row transforms, and the output array X(k1, k2), each row feeding a row and each column a column.'],
        '8.2.2': [380, 266, 'Flow graph of a length-8 radix-2 decimation-in-frequency FFT: inputs x0 to x7 in order on the left; a first stage of butterflies pairing x0–x4, x1–x5, x2–x6 and x3–x7 with twiddle factors W0, W1, W2 and W3 on the difference outputs; a second stage pairing points four apart, then two apart, with twiddle factors W0 and W2; and a last stage of butterflies on neighbouring points. The outputs on the right come out in the order x0, x4, x2, x6, x1, x5, x3, x7 (the transform values, in bit-reversed order).'],
        '6.5.2': [220, 165, 'A tree showing s⁴ − 1 factored in steps: it splits into s² − 1 and s² + 1, and s² − 1 splits again into s − 1 and s + 1.'],
        '6.2.1': [360, 223, 'Flow graph of Winograd’s length-5 DFT: five inputs on the left pass through a network of additions, then six horizontal branches carrying the multipliers 1.000, −1.250, 0.559, −j 1.539, j 0.362 and j 0.588, then a second network of additions to five outputs on the right.'],
        '8.2.1': [260, 147, 'A radix-2 butterfly: inputs x(0) and x(1) on the left cross over to two outputs; the upper output is labelled X(0) = x(0) + x(1), and the lower one, reached with a minus sign on the x(1) path, is labelled X(0) = x(0) − x(1).'],
        '8.4.1': [200, 212, 'The split-radix (L-shaped) butterfly: four inputs on the left; the top two outputs are sums, for the half-length transform; the bottom two are differences, marked with minus signs, combined with a factor j and a further butterfly to give two outputs for the quarter-length transforms.'],
        '8.4.2': [300, 289, 'Flow graph of a length-8 split-radix FFT: a first stage of butterflies on points four apart, then L-shaped butterflies with factors j and twiddle factors W and W³ on the lower half, and length-2 and length-4 stages on the upper half, ending in butterflies on neighbouring points.'],
        '9.2.1': [380, 189, 'A prime factor FFT for N = 15: the inputs, in the order 10, 5, 0, 8, 3, 11, 6, 14, 9, 2, 12 and so on, enter five length-3 modules drawn as slanted boxes of additions, multiplications and additions, then pass into three length-5 modules drawn as larger boxes of additions, multiplications and additions, and leave in a scrambled order.'],
        '9.3.1': [380, 177, 'A length-15 Winograd FFT with nested multiplications: the length-3 addition stages (slanted boxes) and the length-5 addition stage (a large box) come first, all the multiplications sit in one box in the middle, and the length-5 and length-3 addition stages are repeated in reverse on the right.']
    });
    /* An item from a section, in book order (n counts up as the file goes). */
    let order = 0;
    const B = (sec, it) => ({n: ++order, sec, url: BU + SEC[sec], ...it});
    const deg = (label, v) => ({...bnum(label, v, '°'), abs: 0.2});
    const yesno = (label, ans) => bchoice(label, ['yes', 'no'], ans);
    const PI = Math.PI, TAU = 2 * PI, D = r => r * 180 / PI;
    const C = {c: (re, im = 0) => ({re, im}), add: (a, b) => ({re: a.re + b.re, im: a.im + b.im}), sub: (a, b) => ({re: a.re - b.re, im: a.im - b.im}),
        mul: (a, b) => ({re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re}), abs: a => Math.hypot(a.re, a.im), arg: a => Math.atan2(a.im, a.re),
        pol: (r, t) => ({re: r * Math.cos(t), im: r * Math.sin(t)}), s: (k, a) => ({re: k * a.re, im: k * a.im})};
    const W = (N, e) => C.pol(1, -TAU * e / N); // W_N^e = e^{-j2πe/N}
    /* DFT by direct sums, and the largest difference between two complex sequences. */
    const dft = x => { const N = x.length, z = x.map(v => typeof v === 'number' ? C.c(v) : v); return z.map((_, k) => z.reduce((s, v, n) => C.add(s, C.mul(v, W(N, n * k % N))), C.c(0))); };
    const maxErr = (a, b) => Math.max(...a.map((v, i) => C.abs(C.sub(v, b[i]))));
    /* A recursive radix-2 FFT (N a power of two), for checks that need a fast transform. */
    const fft = x => { const N = x.length; if (N === 1) return [x[0]]; const e = fft(x.filter((_, i) => i % 2 === 0)), o = fft(x.filter((_, i) => i % 2)), out = [];
        for (let k = 0; k < N / 2; k++) { const t = C.mul(W(N, k), o[k]); out[k] = C.add(e[k], t); out[k + N / 2] = C.sub(e[k], t); } return out; };
    const ifft = X => fft(X.map(v => ({re: v.re, im: -v.im}))).map(v => ({re: v.re / X.length, im: -v.im / X.length}));
    const rnd = (n, seed = 1) => { let s = seed; return Array.from({length: n}, () => { s = (s * 16807) % 2147483647; return C.c(s / 2147483647 - 0.5, ((s * 48271) % 2147483647) / 2147483647 - 0.5); }); };
    const trivial = w => [C.c(1), C.c(-1), C.c(0, 1), C.c(0, -1)].some(t => C.abs(C.sub(w, t)) < 1e-9); // ±1 or ±j
    const gcd = (a, b) => b ? gcd(b, a % b) : a;
    const mod = (a, m) => ((a % m) + m) % m;
    const powmod = (b, e, m) => { let r = 1; b = mod(b, m); while (e > 0) { if (e & 1) r = r * b % m; b = b * b % m; e >>= 1; } return r; };
    const order_ = (a, m) => { let x = a % m, k = 1; while (x !== 1) { x = x * a % m; k++; if (k > m) return 0; } return k; };
    /* Polynomials as coefficient arrays, lowest power first: remainder of f divided by p. */
    const polyMod = (f, p) => { const r = f.slice(); for (let i = r.length - 1; i >= p.length - 1; i--) { const q = r[i] / p[p.length - 1]; for (let j = 0; j < p.length; j++) r[i - p.length + 1 + j] -= q * p[j]; } return r.slice(0, p.length - 1); };
    const polyMul = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; })); return r; };

    /* ---- chapter 2 ---- */
    /* In-place radix-2 decimation-in-frequency FFT with no unscrambling: returns the array as left, and counts the
       twiddle factors met (all, and those other than ±1 and ±j). */
    const difR2 = (x0, count) => {
        const a = x0.map(v => ({...v})), N = a.length;
        for (let L = N; L >= 2; L /= 2) for (let g = 0; g < N; g += L) for (let n = 0; n < L / 2; n++) {
            const p = a[g + n], q = a[g + n + L / 2]; a[g + n] = C.add(p, q); let d = C.sub(p, q);
            if (L > 2) { const w = W(L, n); if (count) { count.all++; if (!trivial(w)) count.hard++; } d = C.mul(d, w); }
            a[g + n + L / 2] = d;
        }
        return a;
    };
    /* The same with radix 4 (N a power of four), natural-order butterflies, so the output is base-4 digit reversed. */
    const difR4 = (x0, count) => {
        const a = x0.map(v => ({...v})), N = a.length;
        for (let L = N; L >= 4; L /= 4) for (let g = 0; g < N; g += L) for (let n = 0; n < L / 4; n++) {
            const i = [0, 1, 2, 3].map(q => g + n + q * L / 4), v = i.map(t => a[t]);
            const y = [0, 1, 2, 3].map(k => [0, 1, 2, 3].reduce((s, q) => C.add(s, C.mul(v[q], W(4, q * k % 4))), C.c(0)));
            y.forEach((val, k) => { let r = val; if (L > 4) { const w = W(L, n * k); if (count && k > 0) { count.all++; if (!trivial(w)) count.hard++; } r = C.mul(r, w); } a[i[k]] = r; });
        }
        return a;
    };
    const whereIs = (out, X) => out.map(v => X.findIndex(t => C.abs(C.sub(t, v)) < 1e-6)); // which X(k) sits at each location
    chapter('burrus', {no: 2, title: 'Multidimensional Index Mapping', url: chUrl(2), topic: 'signals', level: 3, from: FROM, minutes: '15–30 min',
        prereq: 'The DFT and its matrix, complex roots of unity, and integer residues (remainders) modulo N.',
        idea: 'A change of index variables n = ((K₁n₁ + K₂n₂))_N maps a length-N DFT onto a two- (or more-) dimensional array. With the right constants the row and column sums uncouple: the type-two map (Cooley–Tukey) leaves twiddle factors between the stages, the type-one map (needing relatively prime factors) leaves none. The short DFTs can then be done in place, at the cost of a scrambled (digit-reversed) output order.'}, [
        B('2.2', {title: 'Type-one and type-two maps for N = 15', figs: ['2.2.2'], text: T`The book maps a length-15 DFT onto a 3 × 5 array (figure) in two ways, with $n_1, k_1 = 0, 1, 2$ and $n_2, k_2 = 0, \dots, 4$. The type-two (Cooley–Tukey) map is $n = 5n_1 + n_2$, $k = k_1 + 3k_2$; the type-one (prime factor) map is $n = ((5n_1 + 3n_2))_{15}$, $k = ((10k_1 + 6k_2))_{15}$. (a) Under the type-one map, which $n$ does $(n_1, n_2) = (2, 4)$ stand for? (b) Which $k$ does $(k_1, k_2) = (2, 3)$ stand for? (c) Under the type-two map, in which row $n_2$ does $x(13)$ sit? Counting a length-$N_i$ DFT as $N_i^2$ complex multiplications and each twiddle factor as one, how many does the DFT take (d) directly, (e) with the type-two map and (f) with the type-one map?`,
            parts: [bround('(a) $n$', '7'), bround('(b) $k$', '8'), bround('(c) $n_2$', '3'), bround('(d) Direct', '225'), bround('(e) Type two', '135'), bround('(f) Type one', '120')],
            hints: [T`$((x))_{15}$ is the remainder of $x$ on division by 15.`, T`Type two: five length-3 row DFTs, 15 twiddle factors, three length-5 column DFTs. Type one: the same without the twiddle factors.`],
            steps: [T`(a) $5\cdot2 + 3\cdot4 = 22$, and $((22))_{15} = 7$. (b) $10\cdot2 + 6\cdot3 = 38$, and $((38))_{15} = 8$.`, T`(c) $13 = 5\cdot2 + 3$, so $n_1 = 2$ and $n_2 = 3$.`,
                T`(d) $15^2 = 225$. (e) $5\times3^2 + 15 + 3\times5^2 = 45 + 15 + 75 = 135$. (f) $45 + 75 = 120$: the type-one map gives a pure two-dimensional DFT, the prime factor algorithm, as the book says.`],
            changes: 'The book’s worked example; the particular indices asked about are chosen here. Hints and worked steps added.',
            // run both mapped algorithms, check them against the direct DFT, and count the multiplications as they happen
            verify: () => {
                const x = rnd(15, 7), X = dft(x); let m1 = 0, m2 = 0, md = 0; dft(x).forEach(() => { md += 15; });
                const nT1 = (a, b) => (5 * a + 3 * b) % 15, kT1 = (a, b) => (10 * a + 6 * b) % 15, Y1 = Array(15), Y2 = Array(15);
                const rows1 = Array.from({length: 5}, (_, b) => Array.from({length: 3}, (_, k1) => [0, 1, 2].reduce((s, a) => { m1++; return C.add(s, C.mul(x[nT1(a, b)], W(3, a * k1))); }, C.c(0))));
                for (let k1 = 0; k1 < 3; k1++) for (let k2 = 0; k2 < 5; k2++) Y1[kT1(k1, k2)] = [0, 1, 2, 3, 4].reduce((s, b) => { m1++; return C.add(s, C.mul(rows1[b][k1], W(5, b * k2))); }, C.c(0));
                const rows2 = Array.from({length: 5}, (_, b) => Array.from({length: 3}, (_, k1) => { const r = [0, 1, 2].reduce((s, a) => { m2++; return C.add(s, C.mul(x[5 * a + b], W(3, a * k1))); }, C.c(0)); m2++; return C.mul(r, W(15, b * k1)); }));
                for (let k1 = 0; k1 < 3; k1++) for (let k2 = 0; k2 < 5; k2++) Y2[k1 + 3 * k2] = [0, 1, 2, 3, 4].reduce((s, b) => { m2++; return C.add(s, C.mul(rows2[b][k1], W(5, b * k2))); }, C.c(0));
                const ok = maxErr(Y1, X) < 1e-9 && maxErr(Y2, X) < 1e-9 && new Set([0, 1, 2].flatMap(a => [0, 1, 2, 3, 4].map(b => nT1(a, b)))).size === 15;
                const find = (f, target) => { for (let a = 0; a < 3; a++) for (let b = 0; b < 5; b++) if (f(a, b) === target) return [a, b]; };
                return ok ? [nT1(2, 4), kT1(2, 3), find((a, b) => 5 * a + b, 13)[1], md, m2, m1] : [NaN];
            }}),
        B('2.2', {title: 'A length-16 radix-4 FFT', figs: ['2.2.1'], text: T`The book's radix-4 example maps a length-16 DFT with $n = 4n_1 + n_2$ and $k = k_1 + 4k_2$, all indices running 0 to 3. The inner sums over $n_1$ are four length-4 DFTs, then each result is multiplied by a twiddle factor $W_{16}^{n_2k_1}$ (with $W_N = e^{-j2\pi/N}$), and the outer sums over $n_2$ are four more length-4 DFTs (figure). (a), (b) In which $(n_1, n_2)$ does $x(13)$ sit? (c) Which $k$ does $(k_1, k_2) = (3, 2)$ stand for? A length-4 DFT needs no multiplications, so only the twiddle factors cost anything: (d) how many of the 16 are exactly 1, and (e) how many are $\pm1$ or $\pm j$, needing no real multiplication? (f) What is the angle of $W_{16}^{n_2k_1}$ for $(n_2, k_1) = (3, 3)$, between −180° and 180°?`,
            parts: [bround('(a) $n_1$', '3'), bround('(b) $n_2$', '1'), bround('(c) $k$', '11'), bround('(d) Equal to 1', '7'), bround('(e) $\\pm1$ or $\\pm j$', '8'), deg('(f) Angle', 157.5)],
            hints: [T`$W_{16}^{e} = 1$ when the exponent $e = n_2k_1$ is 0; it is $-j$, $-1$ or $j$ when $e$ is 4, 8 or 12.`, T`Angles of $W_{16}^e$ are $-22.5° \times e$.`],
            steps: [T`(a), (b) $13 = 4\cdot3 + 1$: $n_1 = 3$, $n_2 = 1$. (c) $k = 3 + 4\cdot2 = 11$.`, T`(d) The twiddle factor is 1 whenever $n_2 = 0$ or $k_1 = 0$: $4 + 4 - 1 = 7$ of them.`,
                T`(e) The other nine have exponents $n_2k_1 = 1, 2, 3, 2, 4, 6, 3, 6, 9$; only $e = 4$ gives a trivial $-j$. So 8 are trivial and 8 need a complex multiplication, against the book's 256 for the direct DFT and 144 for the uncoupled one with general length-4 DFTs.`,
                T`(f) $-22.5° \times 9 = -202.5°$, which is $157.5°$.`],
            changes: 'The book’s worked example; the particular indices asked about are chosen here, and the count of trivial twiddle factors is added. Hints and worked steps added.',
            verify: () => {
                const x = rnd(16, 3), X = dft(x), tf = []; const rows = Array.from({length: 4}, (_, n2) => Array.from({length: 4}, (_, k1) => { const r = [0, 1, 2, 3].reduce((s, n1) => C.add(s, C.mul(x[4 * n1 + n2], W(4, n1 * k1))), C.c(0)); const w = W(16, n2 * k1); tf.push(w); return C.mul(r, w); }));
                const Y = Array(16); for (let k1 = 0; k1 < 4; k1++) for (let k2 = 0; k2 < 4; k2++) Y[k1 + 4 * k2] = [0, 1, 2, 3].reduce((s, n2) => C.add(s, C.mul(rows[n2][k1], W(4, n2 * k2))), C.c(0));
                if (maxErr(Y, X) > 1e-9) return [NaN];
                let n1 = -1, n2 = -1; for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) if (4 * a + b === 13) { n1 = a; n2 = b; }
                return [n1, n2, 3 + 4 * 2, tf.filter(w => C.abs(C.sub(w, C.c(1))) < 1e-12).length, tf.filter(trivial).length, D(C.arg(W(16, 9)))];
            }}),
        B('2.3', {level: 2, title: 'Bit-reversed output', figs: ['8.2.2'], text: T`An FFT computed in place writes each result over the input it came from, so its outputs come out scrambled: the figure is the book's length-8 radix-2 FFT, whose outputs leave in bit-reversed order (location 1, binary 001, holds $X(4)$, binary 100). For a length-16 radix-2 FFT computed the same way, which $X(k)$ ends up in (a) location 5 and (b) location 11? (c) For length 32, which is in location 6? (d) How many of the 16 locations of the length-16 FFT hold the $X$ with their own index? (e) A radix-4 FFT whose butterflies give their outputs in natural order unscrambles by base-4 digit reversal instead: for length 16, which $X$ ends up in location 6?`,
            parts: [bround('(a) Location 5', '10'), bround('(b) Location 11', '13'), bround('(c) Location 6 of 32', '12'), bround('(d) Unmoved', '4'), bround('(e) Radix 4, location 6', '9')],
            hints: [T`Write the location in binary with $\log_2 N$ bits and read the bits backwards.`, T`(d) A 4-bit pattern is unmoved if it reads the same backwards. (e) Write 6 in base 4 with two digits.`],
            steps: [T`(a) $5 = 0101_2 \to 1010_2 = 10$. (b) $11 = 1011_2 \to 1101_2 = 13$.`, T`(c) With 5 bits, $6 = 00110_2 \to 01100_2 = 12$.`,
                T`(d) The palindromes 0000, 0110, 1001 and 1111: locations 0, 6, 9 and 15.`, T`(e) $6 = 12_4 \to 21_4 = 9$. (With bit-reversed butterflies, the book notes, the radix-4 output would be in bit-reversed order instead, and location 6 would hold $X(6)$.) The figure's outputs are labelled $x_0, x_4, \dots$; they are the transform values $X$.`],
            changes: 'The book’s explanation of in-place scrambling, rebuilt as a problem with lengths and locations chosen here. Hints and worked steps added.',
            // run in-place FFTs without unscrambling and see which output lands where
            verify: () => { const at = (N, r4) => { const x = rnd(N, 11); return whereIs(r4 ? difR4(x) : difR2(x), dft(x)); }; const w16 = at(16), w32 = at(32), w4 = at(16, true); return [w16[5], w16[11], w32[6], w16.filter((k, i) => k === i).length, w4[6]]; }}),
        B('2.4', {level: 2, title: 'How to split N', text: T`To see what index mapping alone saves, the book models a length-$N_i$ DFT (with its twiddle factors) as $N_i^2$ operations, so splitting $N = N_1N_2$ costs $F = N_2N_1^2 + N_1N_2^2 = N(N_1 + N_2)$, and with $M$ equal factors $R$ ($N = R^M$), $F = NMR$. For $N = 36$, find $F$ for (a) $6 \times 6$ and (b) $4 \times 9$. (c) What does $N = 729 = 3^6$ cost with six factors of 3, and (d) how many times fewer operations is that than the direct $N^2$? (e) If a length-$R$ DFT took $R^x$ operations, the book finds the best radix is $R = e^{1/(x-1)}$; what is it for $x = 1.5$?`,
            parts: [bround('(a) $6 \\times 6$', '432'), bround('(b) $4 \\times 9$', '468'), bround('(c) $N = 729$', '13122'), bnum('(d) Times fewer', 729 * 729 / 13122), bnum('(e) Best $R$', Math.exp(2))],
            hints: [T`With several factors, $F = N\sum_i N_i$.`, T`(e) $1/(x - 1) = 2$.`],
            steps: [T`(a) $36 \times 12 = 432$. (b) $36 \times 13 = 468$: unequal factors cost more, as the book's derivative $dF/dN_1 = 0 \Rightarrow N_1 = N_2$ says.`,
                T`(c) $729 \times 6 \times 3 = 13\,122$, the book's $3N\log_3N$. (d) $729^2 = 531\,441$, so $531\,441/13\,122 = 40.5$ times fewer.`, T`(e) $e^2 = 7.39$. For $x = 2$ the same formula gives $e = 2.72$, whose nearest whole radix is 3, as the book says.`],
            changes: 'The book’s analysis, rebuilt as a problem with the lengths chosen here. Hints and worked steps added.',
            // F by summing over the factors of every factorisation; the best radix by a search over R
            verify: () => { const F = fs => fs.reduce((a, b) => a * b, 1) * fs.reduce((a, b) => a + b, 0), pairs = []; for (let a = 2; a <= 18; a++) if (36 % a === 0) pairs.push(F([a, 36 / a])); let best = 0, bv = Infinity; for (let R = 1.01; R < 30; R += 1e-4) { const v = R ** 0.5 / Math.log(R); if (v < bv) { bv = v; best = R; } } return [Math.min(...pairs), F([4, 9]), F([3, 3, 3, 3, 3, 3]), 729 ** 2 / F([3, 3, 3, 3, 3, 3]), best]; }})
    ]);

    /* ---- chapter 3 ---- */
    chapter('burrus', {no: 3, title: 'Polynomial Description of Signals', url: chUrl(3), topic: 'signals', level: 2, from: FROM, minutes: '10–25 min',
        prereq: 'Polynomial long division, complex numbers on the unit circle, and the DFT.',
        idea: 'A length-N signal is a polynomial X(s) = x₀ + x₁s + … + x_{N−1}s^{N−1}. Reducing it modulo another polynomial leaves a remainder of lower degree; modulo s − a that remainder is X(a), so the DFT values are the residues modulo s − W^k. Factoring s^N − 1 in stages and reducing step by step shares the work between outputs, and gives the radix-2 FFT.'}, [
        B('3.2', {title: 'Residues of a polynomial', text: T`Reducing $F(s)$ modulo $P(s)$ leaves the remainder $R(s)$ of degree lower than $P$'s; the book's example is $((s^4 + s^3 - s - 1))_{s^2 - 1} = s + 1$, and it notes that reducing modulo $s - a$ gives $F(a)$. Take $F(s) = 2s^3 + s^2 - 3s + 5$. Modulo $s^2 - 1$, find the residue's (a) constant term and (b) coefficient of $s$. (c) Find $((F(s)))_{s + 2}$. Modulo $s^2 + 1$, find the residue's (d) constant term and (e) coefficient of $s$.`,
            parts: [bnum('(a) Constant', 6), bnum('(b) $s$ coefficient', -1), bnum('(c) Modulo $s + 2$', -1), bnum('(d) Constant', 4), bnum('(e) $s$ coefficient', -5)],
            hints: [T`Modulo $s^2 - 1$, replace $s^2$ by 1 (so $s^3$ by $s$); modulo $s^2 + 1$, replace $s^2$ by $-1$.`, T`Modulo $s + 2$, evaluate at $s = -2$.`],
            steps: [T`(a), (b) $2s + 1 - 3s + 5 = 6 - s$.`, T`(c) $F(-2) = -16 + 4 + 6 + 5 = -1$.`, T`(d), (e) $-2s - 1 - 3s + 5 = 4 - 5s$.`,
                T`Check, in the spirit of the Chinese remainder theorem: $6 - s$ reduced further modulo $s - 1$ and $s + 1$ gives 5 and 7, which are $F(1)$ and $F(-1)$.`],
            changes: 'The book’s definitions, rebuilt as a problem with a polynomial chosen here. Hints and worked steps added.',
            verify: () => { const f = [5, -3, 1, 2], a = polyMod(f, [-1, 0, 1]), b = polyMod(f, [1, 0, 1]); return [a[0], a[1], polyMod(f, [2, 1])[0], b[0], b[1]]; }}),
        B('3.3', {level: 3, title: 'A length-8 DFT by polynomial reduction', text: T`The book computes a length-8 DFT by reducing $X(s) = x_0 + x_1s + \dots + x_7s^7$ modulo the factors of $s^8 - 1$ in stages: first $X_1 = ((X))_{s^4 - 1}$ and $X_2 = ((X))_{s^4 + 1}$, then modulo $s^2 \mp 1$ and $s^2 \mp j$, down to first-degree factors, where $((X))_{s - W^k} = C(k)$ with $W = e^{-j2\pi/8}$. Take $x = (1, 2, 0, -1, 3, 1, 2, 0)$. Find (a) the constant term of $X_1$ and (b) that of $X_2$. Then find (c) $C(0)$, (d) $C(4)$, and $C(2) = X_1(W^2)$: (e) its real part and (f) its imaginary part.`,
            parts: [bnum('(a) $X_1$ constant', 4), bnum('(b) $X_2$ constant', -2), bnum('(c) $C(0)$', 8), bnum('(d) $C(4)$', 4), bnum('(e) Re $C(2)$', 2), bnum('(f) Im $C(2)$', -4)],
            hints: [T`$X_1 = (x_0 + x_4) + (x_1 + x_5)s + (x_2 + x_6)s^2 + (x_3 + x_7)s^3$, and $X_2$ the same with differences.`, T`$W^0 = 1$, $W^4 = -1$ and $W^2 = -j$ are roots of $s^4 - 1$, so $C(0)$, $C(4)$ and $C(2)$ come from $X_1$.`],
            steps: [T`(a), (b) $X_1 = 4 + 3s + 2s^2 - s^3$ and $X_2 = -2 + s - 2s^2 - s^3$.`, T`(c) $C(0) = X_1(1) = 4 + 3 + 2 - 1 = 8$. (d) $C(4) = X_1(-1) = 4 - 3 + 2 + 1 = 4$.`,
                T`(e), (f) $C(2) = X_1(-j) = 4 - 3j + 2(-1) - (j) = 2 - 4j$, since $(-j)^2 = -1$ and $(-j)^3 = j$.`, T`The odd-indexed values come from $X_2$, whose roots $W, W^3, W^5, W^7$ are the roots of $s^4 + 1$: the book's observation that the scheme is the decimation-in-frequency radix-2 FFT.`],
            changes: 'The book’s length-8 example, with data chosen here. Hints and worked steps added.',
            verify: () => { const x = [1, 2, 0, -1, 3, 1, 2, 0], X = dft(x); return [polyMod(x, [-1, 0, 0, 0, 1])[0], polyMod(x, [1, 0, 0, 0, 1])[0], X[0].re, X[4].re, X[2].re, X[2].im]; }})
    ]);

    /* ---- chapter 4 ---- */
    chapter('burrus', {no: 4, title: 'The DFT as Convolution or Filtering', url: chUrl(4), topic: 'signals', level: 3, from: FROM, minutes: '15–30 min',
        prereq: 'Cyclic convolution, modular arithmetic, and the DFT as polynomial evaluation.',
        idea: 'The DFT can itself be computed by convolution or filtering. Rader re-indexes a prime-length DFT with powers of a primitive root, turning it into a cyclic convolution of length N − 1; Bluestein writes nk = (n² − (k − n)² + k²)/2 and convolves with a chirp; Goertzel evaluates the polynomial by Horner’s rule as a recursive filter, and a second-order version halves the work.'}, [
        B('4.2', {title: 'Rader’s conversion for N = 7', text: T`Rader turns a prime-length DFT into a cyclic convolution by indexing with powers of a primitive root $r$ (a number whose powers modulo $N$ run through all of $1, \dots, N - 1$): $n = ((r^{-m}))_N$ and $k = ((r^s))_N$. The book's example is $N = 5$, where 2 and 3 are primitive roots and $((2^{-1}))_5 = 3$. For $N = 7$: (a) what is the smallest primitive root, and (b) how many are there? With $r$ the smallest, (c) what is $((r^{-1}))_7$? (d) The permuted input is $x'(m) = x(r^{-m})$ for $m = 0, \dots, 5$: which $x(n)$ is $x'(2)$? Give $n$. (e) The permuted output is $C'(s) = C(r^s)$: which $C(k)$ is $C'(3)$? Give $k$. (f) What length is the cyclic convolution?`,
            parts: [bround('(a) Smallest root', '3'), bround('(b) How many', '2'), bround('(c) $r^{-1}$', '5'), bround('(d) $n$', '4'), bround('(e) $k$', '6'), bround('(f) Length', '6')],
            hints: [T`List the powers of 2, 3, … modulo 7 and see which reach all six non-zero values.`, T`$r^{-m} = (r^{-1})^m$.`],
            steps: [T`(a), (b) Powers of 2: 2, 4, 1 (only three values). Powers of 3: 3, 2, 6, 4, 5, 1, all six. Of 4, 5 and 6, only 5 works (5, 4, 6, 2, 3, 1). So 3 is the smallest, and there are two.`,
                T`(c) $3 \times 5 = 15 = 2\times7 + 1$, so $((3^{-1}))_7 = 5$.`, T`(d) $5^2 = 25$, and $((25))_7 = 4$: $x'(2) = x(4)$. (e) $3^3 = 27$, and $((27))_7 = 6$: $C'(3) = C(6)$.`,
                T`(f) $N - 1 = 6$, plus the separate $x(0)$ term and $C(0)$. (The book's length-5 matrix labels its rows $C(1), C(2), C(3), C(4)$ and its columns $x(1), \dots, x(4)$, but the circulant it prints belongs to the permuted orders: rows $C(1), C(2), C(4), C(3)$ and columns $x(1), x(3), x(4), x(2)$.)`],
            changes: 'The book’s length-5 example carried over to N = 7, chosen here. Hints and worked steps added.',
            // find the roots by brute force, then do the DFT Rader's way and compare it with the direct DFT
            verify: () => {
                const N = 7, roots = []; for (let a = 2; a < N; a++) if (order_(a, N) === N - 1) roots.push(a);
                const r = roots[0]; let ri = 1; while (r * ri % N !== 1) ri++;
                const x = rnd(N, 5), X = dft(x), xp = Array.from({length: N - 1}, (_, m) => x[powmod(ri, m, N)]), wp = Array.from({length: N - 1}, (_, m) => W(N, powmod(r, m, N)));
                const Cp = Array.from({length: N - 1}, (_, s) => xp.reduce((acc, v, m) => C.add(acc, C.mul(v, wp[mod(s - m, N - 1)])), x[0]));
                const ok = Cp.every((v, s) => C.abs(C.sub(v, X[powmod(r, s, N)])) < 1e-9);
                return ok ? [r, roots.length, ri, powmod(ri, 2, N), powmod(r, 3, N), xp.length] : [NaN];
            }}),
        B('4.3', {title: 'Bluestein’s chirp z-transform', text: T`Writing $nk = \frac{n^2 - (k - n)^2 + k^2}{2}$ turns the DFT into $C(k) = W^{k^2/2}\sum_n \left[x(n)W^{n^2/2}\right]W^{-(k - n)^2/2}$: multiply by a chirp, convolve with a chirp, multiply by the chirp again. The convolution pairs a length-$N$ sequence with chirp values for $k - n$ from $-(N - 1)$ to $N - 1$, so a cyclic convolution done by FFT must be long enough to avoid wrap-around. For the prime $N = 13$: (a) what is the shortest cyclic length that works, and (b) the shortest power-of-two FFT length? (c) The power-of-two length for $N = 1009$? (d) With $N = 8$ and $W = e^{-j2\pi/8}$, what is the angle of the chirp value $h(3) = W^{9/2}$, between −180° and 180°?`,
            parts: [bround('(a) Cyclic length', '25'), bround('(b) FFT length', '32'), bround('(c) $N = 1009$', '2048'), deg('(d) Angle', 157.5)],
            hints: [T`The chirp sequence covers $2N - 1$ lags; shorter cyclic lengths fold some of them onto each other.`, T`$W^{9/2} = e^{-j2\pi \cdot 4.5/8}$.`],
            steps: [T`(a) $2N - 1 = 25$. (b) The next power of two is 32.`, T`(c) $2\times1009 - 1 = 2017$, so 2048: a prime length done with a fast power-of-two FFT, as the book says.`,
                T`(d) $-360° \times 4.5/8 = -202.5°$, which is $157.5°$.`],
            changes: 'The book’s derivation, rebuilt as a problem with the lengths chosen here. Hints and worked steps added.',
            // run Bluestein for N = 13 with every cyclic length and keep the shortest that reproduces the DFT
            verify: () => {
                const N = 13, x = rnd(N, 9), X = dft(x), h = n => W(2 * N, n * n), hi = n => { const w = h(n); return {re: w.re, im: -w.im}; };
                const works = L => { if (L < N) return false; const a = Array.from({length: L}, (_, i) => i < N ? C.mul(x[i], h(i)) : C.c(0)), b = Array.from({length: L}, () => C.c(0));
                    for (let m = -(N - 1); m <= N - 1; m++) b[mod(m, L)] = C.add(b[mod(m, L)], hi(m));
                    const y = Array.from({length: N}, (_, k) => a.reduce((s, v, i) => C.add(s, C.mul(v, b[mod(k - i, L)])), C.c(0)));
                    return y.every((v, k) => C.abs(C.sub(C.mul(v, h(k)), X[k])) < 1e-9); };
                let L = N; while (!works(L)) L++; const p2 = n => { let p = 1; while (p < n) p *= 2; return p; };
                return [L, p2(L), p2(2 * 1009 - 1), D(C.arg(W(16, 9)))];
            }}),
        B('4.4', {level: 2, title: 'Goertzel’s algorithm by hand', text: T`The second-order Goertzel algorithm evaluates $C(k) = X(z) = \sum_n x(n)z^n$ at $z = W^k$ ($W = e^{-j2\pi/N}$) with one real coefficient: feeding the data in reverse order, $q(m) = (z + z^{-1})q(m - 1) - q(m - 2) + x(N - m)$ with $q(0) = q(-1) = 0$, and then $X(z) = q(N) - z^{-1}q(N - 1)$. The same $q$ also gives $X(1/z)$. Take $x = (1, 2, 3, 4, 5, 6)$, $N = 6$ and $k = 1$, so $z + z^{-1} = 2\cos(2\pi/6) = 1$. Find (a) $q(3)$ and (b) $q(6)$; then $C(1)$: (c) its real and (d) its imaginary part; and $C(5) = X(1/z)$: (e) its real and (f) its imaginary part.`,
            parts: [bnum('(a) $q(3)$', 9), bnum('(b) $q(6)$', -6), bnum('(c) Re $C(1)$', -3), bnum('(d) Im $C(1)$', 3 * Math.sqrt(3)), bnum('(e) Re $C(5)$', -3), bnum('(f) Im $C(5)$', -3 * Math.sqrt(3))],
            hints: [T`$q(1) = x(5) = 6$, $q(2) = 6 + x(4) = 11$, then keep going.`, T`$z^{-1} = e^{j\pi/3} = 0.5 + 0.866j$. Swapping $z$ and $z^{-1}$ leaves the recursion unchanged, so $X(1/z) = q(N) - z\,q(N - 1)$.`],
            steps: [T`$q(1..6) = 6, 11, 9, 1, -6, -6$: for instance $q(3) = 11 - 6 + x(3) = 9$ and $q(6) = -6 - 1 + x(0) = -6$.`,
                T`(c), (d) $C(1) = -6 - (0.5 + 0.866j)(-6) = -3 + 5.196j$.`, T`(e), (f) $C(5) = -6 - (0.5 - 0.866j)(-6) = -3 - 5.196j$, the conjugate, as it must be for real data.`,
                T`Each step costs one real multiplication, against four for a complex one. (The book's second output equation, $X(1/z) = z^{N-1}(q(N) - zq(N - 1))$, carries a factor $z^{N-1}$ from its forward-order version; with the data fed in reverse, as here, there is none.)`],
            changes: 'The book’s algorithm, rebuilt as a problem with data chosen here. Hints and worked steps added.',
            verify: () => { const x = [1, 2, 3, 4, 5, 6], N = 6, c = 2 * Math.cos(TAU / N), q = [0, 0]; for (let m = 1; m <= N; m++) q.push(c * q[m] - q[m - 1] + x[N - m]); const X = dft(x); return [q[4], q[7], X[1].re, X[1].im, X[5].re, X[5].im]; }}),
        B('4.4', {level: 2, title: 'Counting Goertzel’s work', text: T`The book's table counts, for a length-$N$ DFT of real data, the real multiplications, real additions and trigonometric evaluations: direct DFT $4N^2$, $4N^2$, $2N^2$; first-order Goertzel $4N^2$, $4N^2 - 2N$, $2N$; second-order $2N^2 + 2N$, $4N^2$, $2N$; and second-order computing two outputs at a time $N^2 + N$, $2N^2 + N$, $N$. For $N = 125$, find (a) the direct DFT's multiplications and (b) the two-at-a-time version's. (c) How many times fewer multiplications is that, and (d) how many times fewer multiplications plus additions? (e) How many times fewer trigonometric evaluations? (The book measured 4.90 ms against 1.32 ms, 3.7 times faster.)`,
            parts: [bround('(a) Direct', '62500'), bround('(b) Two at a time', '15750'), bnum('(c) Multiplications', 62500 / 15750), bnum('(d) All operations', 125000 / 47125), bround('(e) Trig evaluations', '250')],
            hints: [T`Direct: $8N^2$ operations in all; two at a time: $3N^2 + 2N$.`],
            steps: [T`(a) $4\times125^2 = 62\,500$. (b) $125^2 + 125 = 15\,750$. (c) $62\,500/15\,750 = 3.97$.`, T`(d) $125\,000/47\,125 = 2.65$. The measured 3.7 lies between the two ratios: multiplications cost more than additions on the book's PC.`,
                T`(e) $2N^2/N = 2N = 250$: the recursion updates the sine and cosine instead of recomputing them, at the price of more round-off.`],
            changes: 'The book’s operation-count table, rebuilt as a problem with its N = 125. Hints and worked steps added.',
            // tally the operations output by output: the direct DFT does N complex products per output (4 real multiplications, 4 real additions with the accumulation, 2 trig values each); the two-at-a-time recursion shares N + 1 real multiplications, 2N + 1 additions and one trig value per output
            verify: () => { const N = 125; let md = 0, ad = 0, td = 0, m2 = 0, a2 = 0, t2 = 0;
                for (let k = 0; k < N; k++) { for (let n = 0; n < N; n++) { md += 4; ad += 4; td += 2; } m2 += N + 1; a2 += 2 * N + 1; t2 += 1; }
                return [md, m2, md / m2, (md + ad) / (m2 + a2), td / t2]; }})
    ]);

    /* ---- chapter 5 ---- */
    chapter('burrus', {no: 5, title: 'Factoring the Signal Processing Operators', url: chUrl(5), topic: 'signals', level: 2, from: FROM, minutes: '10–20 min',
        prereq: 'Matrix multiplication and the DFT matrix.',
        idea: 'The DFT is a full N × N matrix, but it factors into log₂N sparse matrices: stages of butterflies, each N additions, with diagonal matrices of twiddle factors between them. Multiplying the factors costs of order N log N instead of N².'}, [
        B('5.2', {title: 'The DFT matrix in factors', text: T`The book writes the length-8 DFT $C = WX$, a full $8\times8$ matrix needing $N^2 = 64$ complex multiplications, as a product of sparse factors $C = A_1M_1A_2M_2A_3X$ (with the output in bit-reversed order). Each $A_i$ is a stage of four butterflies, 8 additions; $M_2 = \text{diag}(1, 1, 1, 1, W^0, W^1, W^2, W^3)$ and $M_1 = \text{diag}(1, 1, W^0, W^2, 1, 1, W^0, W^2)$, with $W = e^{-j2\pi/8}$. (a) How many additions do the three $A$ stages make? (b) How many multiplications do $M_1$ and $M_2$ make, counting each $W$ entry as one? (c) How many of those are by something other than $\pm1$ or $\pm j$? For $N = 1024 = 2^{10}$ the same structure has $\log_2N$ butterfly stages and $\log_2N - 1$ twiddle stages of $N/2$ entries: find (d) the additions and (e) the multiplications.`,
            parts: [bround('(a) Additions', '24'), bround('(b) Multiplications', '8'), bround('(c) Non-trivial', '2'), bround('(d) Additions, $N = 1024$', '10240'), bround('(e) Multiplications, $N = 1024$', '4608')],
            hints: [T`$W^0 = 1$ and $W^2 = -j$.`],
            steps: [T`(a) $3\times8 = 24$, against $N(N - 1) = 56$ directly. (b) $2\times4 = 8$.`, T`(c) Only $W^1$ and $W^3$, in $M_2$, are general complex numbers: 2.`,
                T`(d) $10\times1024 = 10\,240$. (e) $9\times512 = 4608$, of order $N\log N$ against $N^2 = 1\,048\,576$.`],
            changes: 'The book’s length-8 factorisation, rebuilt as a problem with N = 1024 added. Hints and worked steps added.',
            // build the factors as matrices, multiply them out and compare with the DFT matrix in bit-reversed row order
            verify: () => {
                const N = 8, Z = C.c(0), mat = f => Array.from({length: N}, (_, i) => Array.from({length: N}, (_, j) => f(i, j)));
                const mm = (A, B2) => mat((i, j) => A[i].reduce((s, a, k) => C.add(s, C.mul(a, B2[k][j])), C.c(0)));
                const bf = span => mat((i, j) => { const g = Math.floor(i / (2 * span)) * 2 * span, r = i - g, top = r < span, p = g + (top ? r : r - span); if (j === p) return C.c(1); if (j === p + span) return C.c(top ? 1 : -1); return Z; });
                const M2d = [C.c(1), C.c(1), C.c(1), C.c(1), W(N, 0), W(N, 1), W(N, 2), W(N, 3)], M1d = [C.c(1), C.c(1), W(N, 0), W(N, 2), C.c(1), C.c(1), W(N, 0), W(N, 2)];
                const dg = d => mat((i, j) => i === j ? d[i] : Z), F = mm(bf(1), mm(dg(M1d), mm(bf(2), mm(dg(M2d), bf(4)))));
                const rev = i => parseInt(i.toString(2).padStart(3, '0').split('').reverse().join(''), 2), ok = F.every((row, i) => row.every((v, j) => C.abs(C.sub(v, W(N, rev(i) * j % N))) < 1e-12));
                const M2w = [null, null, null, null, 0, 1, 2, 3], M1w = [null, null, 0, 2, null, null, 0, 2]; // exponents of the W entries
                let adds = 0; [bf(1), bf(2), bf(4)].forEach(A => A.forEach(row => { adds += row.filter(v => C.abs(v) > 0).length - 1; }));
                const ws = [...M1w, ...M2w].filter(e => e !== null), mults = ws.length, hard = ws.filter(e => !trivial(W(N, e))).length;
                let a1024 = 0, m1024 = 0; for (let s = 0; s < 10; s++) { a1024 += 1024; if (s < 9) m1024 += 512; }
                return ok ? [adds, mults, hard, a1024, m1024] : [NaN];
            }})
    ]);

    /* ---- chapter 6 ---- */
    const divisors = n => { let c = 0; for (let d = 1; d <= n; d++) if (n % d === 0) c++; return c; };
    chapter('burrus', {no: 6, title: 'Winograd’s Short DFT Algorithms', url: chUrl(6), topic: 'signals', level: 3, from: FROM, minutes: '20–40 min',
        prereq: 'Polynomial residues and the Chinese remainder theorem, cyclic convolution, and Rader’s conversion of a prime-length DFT.',
        idea: 'Winograd’s short DFTs reduce the data modulo the cyclotomic factors of s^N − 1 (additions only), multiply the residues (the only general multiplications), and recombine with the Chinese remainder theorem (additions and rational constants): Y = CDAX. Winograd’s theorems give the fewest multiplications this can take, and for lengths 3, 5 and 7 practical algorithms reach that minimum.'}, [
        B('6.2', {title: 'Cyclic convolution by residues', figs: ['6.5.2'], text: T`The book computes a length-4 cyclic convolution $Y(s) = U(s)H(s) \bmod (s^4 - 1)$ by reducing both polynomials modulo the factors $s - 1$, $s + 1$ and $s^2 + 1$ (figure), multiplying the residues, and recombining by the Chinese remainder theorem. Take $u = (1, 2, 3, 4)$ and $h = (2, 1, 0, 4)$, coefficients from $s^0$ up. Find the product of the residues (a) modulo $s - 1$ and (b) modulo $s + 1$. Modulo $s^2 + 1$ the residues are $v_0 + v_1s$ and $h_0 + h_1s$, and the book multiplies them with three multiplications (Toom–Cook): $v_0h_0$, $v_1h_1$ and $(v_0 + v_1)(h_0 + h_1)$. Find (c) the third of these, then the product modulo $s^2 + 1$: (d) its constant term and (e) its $s$ coefficient. (f) What is $y(2)$?`,
            parts: [bnum('(a) Modulo $s - 1$', 70), bnum('(b) Modulo $s + 1$', 6), bnum('(c) $(v_0 + v_1)(h_0 + h_1)$', 4), bnum('(d) Constant', -10), bnum('(e) $s$ coefficient', 2), bnum('(f) $y(2)$', 24)],
            hints: [T`Modulo $s - 1$ a polynomial becomes the sum of its coefficients; modulo $s + 1$ the alternating sum; modulo $s^2 + 1$, $(u_0 - u_2) + (u_1 - u_3)s$.`, T`$(v_0 + v_1s)(h_0 + h_1s) \equiv (v_0h_0 - v_1h_1) + (v_0h_1 + v_1h_0)s$, and $v_0h_1 + v_1h_0 = (v_0 + v_1)(h_0 + h_1) - v_0h_0 - v_1h_1$.`],
            steps: [T`(a) $10 \times 7 = 70$. (b) $(1 - 2 + 3 - 4)(2 - 1 + 0 - 4) = (-2)(-3) = 6$.`, T`Modulo $s^2 + 1$: $v = -2 - 2s$ and $h = 2 - 3s$. (c) $(-4)(-1) = 4$, with $v_0h_0 = -4$ and $v_1h_1 = 6$.`,
                T`(d) $-4 - 6 = -10$. (e) $4 + 4 - 6 = 2$. (The book's text writes the $s$ coefficient as $v_0h_1 - v_1h_0$, a slip; its Toom–Cook matrix gives the right $+$.)`,
                T`(f) Recombining, $y(s) = \tfrac{70}{4}(1 + s + s^2 + s^3) + \tfrac{6}{4}(1 - s + s^2 - s^3) + \tfrac{1}{2}(-10 + 2s)(1 - s^2) = 14 + 17s + 24s^2 + 15s^3$, so $y(2) = 24$: five general multiplications instead of 16.`],
            changes: 'The book’s length-4 derivation, with data chosen here. Hints and worked steps added.',
            // the direct cyclic convolution, and its residues by polynomial division
            verify: () => { const u = [1, 2, 3, 4], h = [2, 1, 0, 4], y = [0, 1, 2, 3].map(n => u.reduce((s, v, m) => s + v * h[mod(n - m, 4)], 0)); const r = polyMod(y, [1, 0, 1]), v = polyMod(u, [1, 0, 1]), g = polyMod(h, [1, 0, 1]);
                return [polyMod(y, [-1, 1])[0], polyMod(y, [1, 1])[0], (v[0] + v[1]) * (g[0] + g[1]), r[0], r[1], y[2]]; }}),
        B('6.2', {level: 4, title: 'Winograd’s length-5 DFT', figs: ['6.2.1'], text: T`The figure is the book's flow graph of Winograd's length-5 DFT: additions, then multiplications by six constants (one of them 1), then additions. With $u = 2\pi/5$ its multipliers are $\frac{\cos u + \cos 2u}{2} - 1$, $\frac{\cos u - \cos 2u}{2}$, and (times $\mp j$) $\sin u + \sin 2u$, $\sin u - \sin 2u$ and $\sin 2u$. (a)–(e) Find these five constants. Then use the algorithm on $x = (1, 2, 3, 4, 5)$, with $t_1 = x_1 + x_4$, $t_2 = x_2 + x_3$, $t_3 = x_1 - x_4$ and $t_4 = x_2 - x_3$, to find (f) Re $C(1)$, (g) Im $C(1)$ and (h) Im $C(2)$.`,
            parts: [bnum('(a)', (Math.cos(TAU / 5) + Math.cos(2 * TAU / 5)) / 2 - 1), bnum('(b)', (Math.cos(TAU / 5) - Math.cos(2 * TAU / 5)) / 2), bnum('(c)', Math.sin(TAU / 5) + Math.sin(2 * TAU / 5)), bnum('(d)', Math.sin(TAU / 5) - Math.sin(2 * TAU / 5)), bnum('(e)', Math.sin(2 * TAU / 5)),
                bnum('(f) Re $C(1)$', -2.5), bnum('(g) Im $C(1)$', 2.5 / Math.tan(PI / 5)), bnum('(h) Im $C(2)$', 2.5 / Math.tan(2 * PI / 5))], printed: [-1.25, 0.559, 1.539, 0.362, 0.588, null, null, null],
            hints: [T`$C(1) = x_0 + t_1\cos u + t_2\cos 2u - j(t_3\sin u + t_4\sin 2u)$ and $C(2) = x_0 + t_1\cos 2u + t_2\cos u - j(t_3\sin 2u - t_4\sin u)$.`,
                T`Split $t_1\cos u + t_2\cos 2u$ into $(t_1 + t_2)\frac{\cos u + \cos 2u}{2} + (t_1 - t_2)\frac{\cos u - \cos 2u}{2}$, and $t_3\sin u + t_4\sin 2u$ into $\sin 2u\,(t_3 + t_4) + (\sin u - \sin 2u)t_3$.`],
            steps: [T`(a)–(e) $\cos u = 0.3090$, $\cos 2u = -0.8090$, $\sin u = 0.9511$, $\sin 2u = 0.5878$: $-1.250$, $0.5590$, $1.5388$, $0.3633$ and $0.5878$. (The figure prints $0.362$ for $0.363$.)`,
                T`$t_1 = 7$, $t_2 = 7$, $t_3 = -3$, $t_4 = -1$. (f) $C(1) = 1 + 14\times(-0.25) + 0 = -2.5$ for the real part; the multiplier $-1.25$ on $t_1 + t_2$ is used as $x_0 + (t_1 + t_2) - 1.25(t_1 + t_2)$.`,
                T`(g) $-[0.5878(-4) + 0.3633(-3)] = 3.441$. (h) $-[0.5878(-4) - 1.5388(-1)] = 0.812$, using $t_3\sin 2u - t_4\sin u = \sin 2u(t_3 + t_4) - (\sin u + \sin 2u)t_4$.`,
                T`Five general multiplications by real or imaginary constants, so 10 real ones for complex data, as in the book's table.`],
            changes: 'The book’s flow graph, rebuilt as a problem with data chosen here. Hints and worked steps added.',
            // the constants from complex exponentials, the outputs from the direct DFT
            verify: () => { const w1 = W(5, 1), w2 = W(5, 2), X = dft([1, 2, 3, 4, 5]); return [(w1.re + w2.re) / 2 - 1, (w1.re - w2.re) / 2, -(w1.im + w2.im), -(w1.im - w2.im), -w2.im, X[1].re, X[1].im, X[2].im]; }}),
        B('6.4', {title: 'Winograd’s lower bounds', text: T`Winograd's theorems give the fewest general multiplications possible (multiplications by rational constants are not counted). A length-$N$ cyclic convolution needs $2N - t(N)$, where $t(N)$ is the number of divisors of $N$; a length-$P$ DFT of real data ($P$ prime) needs $2P - 3 - t(P - 1)$; and a length-$2^m$ DFT needs $2N - m^2 - m - 2$. Find the minimum for (a) a length-6 cyclic convolution, (b) a real-data length-7 DFT and (c) a real-data length-11 DFT. A practical prime-length algorithm adds one multiplication by a rational constant, and complex data need twice as many as real data, so an optimal length-11 algorithm would use $2(u + 1)$ real multiplications for complex data. (d) By how many does the book's table entry of 40 for $N = 11$ exceed that? (e) What does the theorem give for $N = 16$?`,
            parts: [bround('(a) Cyclic, $N = 6$', '8'), bround('(b) DFT, $P = 7$', '7'), bround('(c) DFT, $P = 11$', '15'), bround('(d) Excess', '8'), bround('(e) $N = 16$', '10')],
            hints: [T`6 has divisors 1, 2, 3, 6; 10 has 1, 2, 5, 10.`, T`Check the rule on the table: for $N = 5$, $2(4 + 1) = 10$, and for $N = 7$, $2(7 + 1) = 16$, both as the table says.`],
            steps: [T`(a) $12 - 4 = 8$. (The length-4 case gives $8 - 3 = 5$: the book's example above, which used exactly five.)`, T`(b) $14 - 3 - t(6) = 11 - 4 = 7$. (c) $22 - 3 - t(10) = 19 - 4 = 15$.`,
                T`(d) $2(15 + 1) = 32$, and $40 - 32 = 8$: the book's length-11 module is not optimal, while those for 3, 5 and 7 are, as the book says.`,
                T`(e) $m = 4$: $32 - 16 - 4 - 2 = 10$, against 20 in the table; the theorem's algorithm needs far too many additions to be practical. (The book's Theorem 7 prints $N = Pm$ and $m2$ for $P^m$ and $m^2$.)`],
            changes: 'The book’s statement of the theorems, rebuilt as a problem with the lengths chosen here. Hints and worked steps added.',
            // t(N) as the number of cyclotomic factors of s^N − 1: the distinct orders of the N-th roots of unity
            verify: () => { const t = N => new Set(Array.from({length: N}, (_, k) => N / gcd(k, N))).size, u = P => 2 * P - 3 - t(P - 1); return [12 - t(6), u(7), u(11), 40 - 2 * (u(11) + 1), 32 - 16 - 4 - 2]; }})
    ]);

    /* ---- chapter 8 ---- */
    chapter('burrus', {no: 8, title: 'The Cooley-Tukey Fast Fourier Transform Algorithm', url: chUrl(8), topic: 'signals', level: 3, from: FROM, minutes: '20–40 min',
        prereq: 'The type-two index map, butterflies and twiddle factors, and complex arithmetic.',
        idea: 'For N = R^M the Cooley–Tukey FFT repeats one decomposition: M stages of length-R butterflies with twiddle factors between them. Larger radices need fewer twiddle multiplications, special butterflies skip the trivial ones (±1, ±j), and the split-radix FFT, radix 2 for the even outputs and radix 4 for the odd, needs fewer still.'}, [
        B('8.2', {title: 'Counting a radix-2 FFT', figs: ['8.2.1', '8.2.2'], text: T`In the book's radix-2 decimation-in-frequency FFT (figures), a length-$N = 2^M$ transform has $M$ stages of $N/2$ butterflies. In a stage working on blocks of length $L$, the difference output of the butterfly at offset $n$ in its block is multiplied by $W_L^n$, $n = 0, \dots, L/2 - 1$; the last stage ($L = 2$) has none. Twiddle factors equal to 1 or $-j$ cost nothing. For $N = 1024$ find (a) the number of butterflies, (b) the number of twiddle-factor positions (trivial ones included), and (c) the number of non-trivial twiddle multiplications. Counting each complex multiplication as 4 real multiplications and 2 real additions, and each butterfly as 2 complex additions, find (d) the real multiplications and (e) the real additions.`,
            parts: [bround('(a) Butterflies', '5120'), bround('(b) Twiddle positions', '4608'), bround('(c) Non-trivial', '3586'), bround('(d) Real multiplications', '14344'), bround('(e) Real additions', '27652')],
            hints: [T`In each block, $W_L^0 = 1$ and $W_L^{L/4} = -j$ are trivial, so $L/2 - 2$ are not.`, T`A stage on blocks of length $L$ has $N/L$ blocks.`],
            steps: [T`(a) $10 \times 512 = 5120$. (b) Nine stages with twiddle factors: $9 \times 512 = 4608$.`, T`(c) $\sum_{L = 1024, 512, \dots, 4} \frac{N}{L}\left(\frac{L}{2} - 2\right) = 9\times512 - 2(1 + 2 + \dots + 256) = 4608 - 1022 = 3586$.`,
                T`(d) $4\times3586 = 14\,344$. (e) $5120\times4 + 3586\times2 = 20\,480 + 7172 = 27\,652$.`, T`(The book's butterfly figure labels both outputs $X(0)$; the lower one is $X(1) = x(0) - x(1)$.)`],
            changes: 'The book’s radix-2 FFT, rebuilt as a counting problem with N = 1024 chosen here. Hints and worked steps added.',
            // run the in-place FFT, check it against the direct DFT (N = 64, unscrambled), and count its twiddle factors at N = 1024
            verify: () => { const x = rnd(64, 13), X = dft(x), out = difR2(x), rev = i => parseInt(i.toString(2).padStart(6, '0').split('').reverse().join(''), 2); if (out.some((v, i) => C.abs(C.sub(v, X[rev(i)])) > 1e-9)) return [NaN];
                const c = {all: 0, hard: 0}; difR2(rnd(1024, 2), c); const bf = 1024 / 2 * 10; return [bf, c.all, c.hard, 4 * c.hard, 4 * bf + 2 * c.hard]; }}),
        B('8.3', {level: 4, title: 'Radix 4 against radix 2', text: T`The book notes that a radix-4 FFT has half as many stages as a radix-2 one, "but because some of the multiplications are by unity, the improvement is not by a factor of two". Take $N = 4096$ and count only twiddle factors other than $\pm1$ and $\pm j$. For radix 2, as in the last problem, a stage on blocks of length $L$ uses $W_L^n$ for $n = 0, \dots, L/2 - 1$. For radix 4, a stage on blocks of length $L$ multiplies the outputs of each length-4 butterfly by $W_L^{nk}$ for $n = 0, \dots, L/4 - 1$ and $k = 1, 2, 3$; in both, the last stage has none. Find (a) the non-trivial twiddle multiplications of the radix-2 FFT, (b) the number of radix-4 stages that have twiddle factors, (c) the non-trivial twiddle multiplications of the radix-4 FFT, and (d) the saving as a percentage of the radix-2 count.`,
            parts: [bround('(a) Radix 2', '18434'), bround('(b) Radix-4 stages', '5'), bround('(c) Radix 4', '13996'), bnum('(d) Saving', 100 * (18434 - 13996) / 18434, '%')],
            hints: [T`Radix 2: per block, all but $W_L^0$ and $W_L^{L/4}$; there are $N/L$ blocks.`, T`Radix 4: per block, the exponent $nk$ gives a trivial factor only when it is a multiple of $L/4$: $n = 0$ (three factors) and $n = L/8$ with $k = 2$.`],
            steps: [T`(a) Eleven stages: $11\times2048 - 2(1 + 2 + \dots + 1024) = 22\,528 - 4094 = 18\,434$.`, T`(b) $4096 = 4^6$: six stages, the last without twiddle factors, so 5 (block lengths 4096, 1024, 256, 64 and 16).`,
                T`(c) Each block has $3L/4 - 4$ non-trivial factors, so each stage $\frac{3N}{4} - \frac{4N}{L}$: $3068 + 3056 + 3008 + 2816 + 2048 = 13\,996$.`, T`(d) $(18\,434 - 13\,996)/18\,434 = 24.1\%$: a quarter fewer, not half, as the book says.`],
            changes: 'The book’s remark, rebuilt as a counting problem with N = 4096 chosen here. Hints and worked steps added.',
            // run both in-place FFTs, check the radix-4 one against the direct DFT (N = 64, digit reversed), and count their twiddle factors at N = 4096
            verify: () => { const x = rnd(64, 17), X = dft(x), out = difR4(x), rev4 = i => (i % 4) * 16 + (Math.floor(i / 4) % 4) * 4 + Math.floor(i / 16); if (out.some((v, i) => C.abs(C.sub(v, X[rev4(i)])) > 1e-9)) return [NaN];
                const c2 = {all: 0, hard: 0}, c4 = {all: 0, hard: 0}, y = rnd(4096, 4); difR2(y, c2); difR4(y, c4); let stages = 0; for (let L = 4096; L > 4; L /= 4) stages++; return [c2.hard, stages, c4.hard, 100 * (c2.hard - c4.hard) / c2.hard]; }}),
        B('8.4', {title: 'The split-radix butterfly', figs: ['8.4.1', '8.4.2'], text: T`The split-radix FFT (figures) uses a radix-2 step for the even outputs and a radix-4 step for the odd ones: $C(2k) = \sum_{n < N/2}\left[x_n + x_{n + N/2}\right]W^{2nk}$, and with the brackets $u_n = (x_n - x_{n + N/2}) - j(x_{n + N/4} - x_{n + 3N/4})$ and $v_n = (x_n - x_{n + N/2}) + j(x_{n + N/4} - x_{n + 3N/4})$, $C(4k + 1) = \sum_{n < N/4}u_nW^nW^{4nk}$ and $C(4k + 3) = \sum_{n < N/4}v_nW^{3n}W^{4nk}$. Take $x = (1, 2, \dots, 8)$, so $N = 8$ and $W = e^{-j\pi/4}$. Find (a) $C(0)$ and (b) Im $C(2)$, (c) Im $v_0$, (d) Im $C(1)$ and (e) Im $C(3)$.`,
            parts: [bnum('(a) $C(0)$', 36), bnum('(b) Im $C(2)$', 4), bnum('(c) Im $v_0$', -4), bnum('(d) Im $C(1)$', 4 / Math.tan(PI / 8)), bnum('(e) Im $C(3)$', 4 / Math.tan(3 * PI / 8))],
            hints: [T`$C(2k)$ is the length-4 DFT of $(6, 8, 10, 12)$.`, T`With $N/4 = 2$ there are two terms: $C(1) = u_0 + u_1W$ and $C(3) = v_0 + v_1W^3$.`],
            steps: [T`(a) $6 + 8 + 10 + 12 = 36$. (b) $C(2) = 6 - 8j - 10 + 12j = -4 + 4j$.`, T`$u_0 = (1 - 5) - j(3 - 7) = -4 + 4j$ and $u_1 = -4 + 4j$; $v_0 = -4 - 4j$ (c) and $v_1 = -4 - 4j$.`,
                T`(d) $C(1) = -4 + 4j + (-4 + 4j)(0.7071 - 0.7071j) = -4 + 9.657j$. (e) $C(3) = -4 - 4j + (-4 - 4j)(-0.7071 - 0.7071j) = -4 + 1.657j$.`,
                T`The book writes the bracket for $C(4k + 3)$ with $-j$, the same as for $C(4k + 1)$; that would give $1.657 + 4j$. Since $W^{3N/4} = j$, the sign must be $+j$, as here.`],
            changes: 'The book’s split-radix equations, rebuilt as a problem with data chosen here; the sign of j in the C(4k + 3) bracket is corrected. Hints and worked steps added.',
            // the direct DFT, and v₀ from its definition as the sum over the four quarters with the factors W^{3qN/4}
            verify: () => { const x = [1, 2, 3, 4, 5, 6, 7, 8], X = dft(x), v0 = [0, 1, 2, 3].reduce((s, q) => C.add(s, C.s(x[2 * q], W(8, 3 * 2 * q))), C.c(0)); return [X[0].re, X[2].im, v0.im, X[1].im, X[3].im]; }})
    ]);

    /* ---- chapter 9 ---- */
    const MOD = {2: [0, 4, 4], 3: [4, 6, 12], 4: [0, 8, 16], 5: [10, 12, 34], 7: [16, 18, 72], 8: [4, 16, 52], 9: [20, 22, 84], 11: [40, 42, 168], 13: [40, 42, 188], 16: [20, 36, 148]}; // the book's table 6.2.1
    const pfa = (fs, col) => { const N = fs.reduce((a, b) => a * b, 1); return fs.reduce((s, f) => s + N / f * MOD[f][col], 0); };
    const permutations = a => a.length < 2 ? [a] : a.flatMap((v, i) => permutations([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [v, ...p]));
    /* WFTA additions for modules taken in order: each module's preweave and postweave act on the data as expanded by the modules before it. */
    const wftaAdds = order => order.reduce((acc, f, i) => { const before = order.slice(0, i).reduce((m, g) => m * MOD[g][1] / 2, 1), after = order.slice(i + 1).reduce((m, g) => m * g, 1); return acc + before * after * MOD[f][2]; }, 0);
    chapter('burrus', {no: 9, title: 'The Prime Factor and Winograd Fourier Transform Algorithms', url: chUrl(9), topic: 'signals', level: 3, from: FROM, minutes: '20–40 min',
        prereq: 'The type-one index map, Winograd’s short DFTs and their operation counts.',
        idea: 'With relatively prime factors, the type-one index map turns a DFT into a true multidimensional DFT with no twiddle factors: the prime factor algorithm (PFA) runs Winograd’s short modules along each dimension. Because the row and column operators commute, Winograd’s FFT (WFTA) gathers all the multiplications into one nested stage, needing fewer multiplications but more additions and storage.'}, [
        B('9.3', {title: 'Prime factor and Winograd for N = 15', figs: ['9.2.1', '9.3.1'], text: T`The figures show the book's length-15 prime factor algorithm (five length-3 modules, then three length-5 modules, no twiddle factors) and Winograd's version, which nests all the multiplications in the middle. The book's short-DFT counts for complex data (real multiplications not by one, total real multiplications, real additions) are 4, 6, 12 for $N = 3$ and 10, 12, 34 for $N = 5$. With $T(N) = N_2T(N_1) + N_1T(N_2)$, find for the PFA (a) the multiplications and (b) the additions. In the WFTA the length-3 module has 3 multipliers and the length-5 module 6 (half the totals); every product of one from each is a real or imaginary constant costing 2 real multiplications. Find (c) its multiplications and (d) the same with the one product equal to 1 left out. With the length-3 module first, its additions are $TA = N_2TA(N_1) + M_1TA(N_2)$, $M_1 = 3$ being the expanded data size: (e) find them, and (f) find them with the length-5 module first.`,
            parts: [bround('(a) PFA multiplications', '50'), bround('(b) PFA additions', '162'), bround('(c) WFTA multiplications', '36'), bround('(d) Without the unit one', '34'), bround('(e) Additions, length 3 first', '162'), bround('(f) Length 5 first', '174')], printed: [50, 162, 36, 34, 162, null],
            hints: [T`PFA: $N_1 = 3$, $N_2 = 5$, so $5T(3) + 3T(5)$.`, T`With the length-5 module first, $N_1 = 5$, $N_2 = 3$ and $M_1 = 6$.`],
            steps: [T`(a) $5\times4 + 3\times10 = 50$. (b) $5\times12 + 3\times34 = 162$.`, T`(c) $3\times6 = 18$ multipliers, $\times2 = 36$. (d) One of the 18 is $1\times1$: $34$.`,
                T`(e) $5\times12 + 3\times34 = 162$. (f) $3\times34 + 6\times12 = 174$: the expansion of the length-5 preweave to 6 values means six length-3 addition stages instead of five, as the book says. All five of (a)–(e) agree with the book's table 9.5.1.`],
            changes: 'The book’s length-15 example and counts, rebuilt as a problem. Hints and worked steps added.',
            // the counts by looping over the modules in each order; the unit product found by multiplying the modules' unit flags
            verify: () => { const unit3 = [1, 0, 0], unit5 = [1, 0, 0, 0, 0, 0]; let ones = 0, all = 0; unit3.forEach(a => unit5.forEach(b => { all++; if (a && b) ones++; })); return [pfa([3, 5], 0), pfa([3, 5], 2), 2 * all, 2 * (all - ones), wftaAdds([3, 5]), wftaAdds([5, 3])]; }}),
        B('9.5', {title: 'Which lengths can a prime factor FFT do?', text: T`The book's PFA and WFTA programs have modules of lengths 2, 3, 4, 5, 7, 8, 9 and 16, and combine up to four of them whose lengths are relatively prime. (a) How many different lengths $N > 1$ does that give, and (b) what is the largest? (c) What is the smallest such length that is at least 1000? With the PFA count $T(N) = \sum_i \frac{N}{N_i}T(N_i)$ and the short-DFT counts (multiplications not by one, additions) 20, 148 for $N_i = 16$; 20, 84 for 9; and 16, 72 for 7, find for that length (d) the multiplications and (e) the additions. (f) With modules of lengths 11 and 13 added, how many lengths are there?`,
            parts: [bround('(a) Lengths', '59'), bround('(b) Largest', '5040'), bround('(c) Smallest ≥ 1000', '1008'), bround('(d) Multiplications', '5804'), bround('(e) Additions', '29100'), bround('(f) With 11 and 13', '239')], printed: [59, 5040, null, 5804, 29100, 239],
            hints: [T`Relatively prime means at most one module from each of the groups {2, 4, 8, 16}, {3, 9}, {5} and {7}.`, T`(c) Combine one module from each of three groups and look for products just above 1000.`],
            steps: [T`(a) $5\times3\times2\times2 = 60$ choices (each group may also be left out), less the empty choice: 59. (b) $16\times9\times5\times7 = 5040$. A power-of-two FFT has only 12 lengths in that range.`,
                T`(c) $16\times9\times7 = 1008$. Above it the list has only 1260, 1680, 2520 and 5040, which shows how sparse the long lengths are.`, T`(d) $63\times20 + 112\times20 + 144\times16 = 1260 + 2240 + 2304 = 5804$. (e) $63\times148 + 112\times84 + 144\times72 = 29\,100$, both as in the book's table.`,
                T`(f) Two more groups of two choices each: $60\times4 - 1 = 239$, as the book says, up to $720\,720$.`],
            changes: 'The book’s discussion of available lengths and its table, rebuilt as a problem. Hints and worked steps added.',
            // list every product of pairwise relatively prime modules
            verify: () => { const lengths = mods => { const out = new Set([1]); mods.forEach(m => { [...out].forEach(v => { if (gcd(v, m) === 1) out.add(v * m); }); }); out.delete(1); return [...out]; };
                const L1 = lengths([2, 3, 4, 5, 7, 8, 9, 16]), L2 = lengths([2, 3, 4, 5, 7, 8, 9, 16, 11, 13]), n = Math.min(...L1.filter(v => v >= 1000)); return [L1.length, Math.max(...L1), n, pfa([16, 9, 7], 0), pfa([16, 9, 7], 2), L2.length]; }}),
        B('9.5', {level: 4, title: 'Three factors: N = 105', text: T`For $N = 105 = 3\times5\times7$, with the book's short-DFT counts for complex data (real multiplications not by one, total real multiplications, real additions) 4, 6, 12 for $N = 3$; 10, 12, 34 for $N = 5$; and 16, 18, 72 for $N = 7$, find the PFA's (a) multiplications and (b) additions from $T(N) = \sum_i \frac{N}{N_i}T(N_i)$. The WFTA nests all the multiplications: each multiplier is a product of one from each module (3, 6 and 9 of them) and costs 2 real multiplications. Find (c) its multiplications and (d) the same with the one product equal to 1 left out. Its additions depend on the order of the modules: done in the order $a$, $b$, $c$, $TA = N_bN_c\,TA(a) + M_aN_c\,TA(b) + M_aM_b\,TA(c)$, where $M$ is a module's number of multipliers. Over the six orders, find (e) the fewest additions and (f) the most.`,
            parts: [bround('(a) PFA multiplications', '590'), bround('(b) PFA additions', '2214'), bround('(c) WFTA multiplications', '324'), bround('(d) Without the unit one', '322'), bround('(e) Fewest additions', '2418'), bround('(f) Most additions', '2658')], printed: [590, 2214, 324, 322, 2418, null],
            hints: [T`PFA: $35T(3) + 21T(5) + 15T(7)$.`, T`Try the order 3, 7, 5: $35\times12 + 3\times5\times72 + 3\times9\times34$.`],
            steps: [T`(a) $35\times4 + 21\times10 + 15\times16 = 590$. (b) $35\times12 + 21\times34 + 15\times72 = 2214$.`, T`(c) $3\times6\times9 = 162$ multipliers, 324 real multiplications. (d) $322$.`,
                T`(e) The six orders give 2430 (3, 5, 7), 2418 (3, 7, 5), 2514 (5, 3, 7), 2658 (5, 7, 3), 2538 (7, 3, 5) and 2646 (7, 5, 3): the fewest is 2418, the book's table value. (f) 2658.`,
                T`The WFTA saves 266 multiplications against the PFA but costs at least 204 more additions: the trade the book describes.`],
            changes: 'The book’s count formulas and table, rebuilt as a problem for N = 105. Hints and worked steps added.',
            // nested multipliers counted by looping over all products; additions over every order
            verify: () => { let all = 0, ones = 0; for (let a = 0; a < 3; a++) for (let b = 0; b < 6; b++) for (let c = 0; c < 9; c++) { all++; if (!a && !b && !c) ones++; } const adds = permutations([3, 5, 7]).map(wftaAdds); return [pfa([3, 5, 7], 0), pfa([3, 5, 7], 2), 2 * all, 2 * (all - ones), Math.min(...adds), Math.max(...adds)]; }})
    ]);

    /* ---- chapter 12 ---- */
    chapter('burrus', {no: 12, title: 'Convolution Algorithms', url: chUrl(12), topic: 'signals', level: 2, from: FROM, minutes: '15–30 min',
        prereq: 'Linear and cyclic convolution, the FFT, matrix algebra and modular arithmetic.',
        idea: 'Long convolutions are done in blocks: overlap-add pads each input block and adds the overlapping output tails; overlap-save overlaps the input segments and discards the wrapped-around outputs. Block processing also turns an IIR filter into a vector recursion whose eigenvalues are the poles raised to the block length. Convolution can even be done exactly in integer arithmetic with number theoretic transforms.'}, [
        B('12.2', {title: 'Overlap-add and overlap-save', text: T`To filter a long signal with an $M$-tap FIR filter by FFT, overlap-add cuts the input into blocks of $L$ samples and pads both the block and the filter with zeros so that every FFT has length $L + M - 1$; each block's output is that long and overlaps the next one's. Take $M = 65$ and FFTs of length 512. (a) What block length $L$ does that allow? (b) How many output samples of each block overlap the next block's? (c) A 10 000-sample input needs how many blocks (the last padded)? (d) How long is the complete output? Overlap-save instead takes input segments of length $L + M - 1$ that overlap the previous one, and does a cyclic convolution of each: (e) how many samples of each segment's output must be thrown away?`,
            parts: [bround('(a) $L$', '448'), bround('(b) Overlap', '64'), bround('(c) Blocks', '23'), bround('(d) Output length', '10064'), bround('(e) Discarded', '64')],
            hints: [T`$L + M - 1 = 512$.`, T`A block's output runs $M - 1$ samples past the block.`],
            steps: [T`(a) $L = 512 - 64 = 448$. (b) $M - 1 = 64$.`, T`(c) $10\,000/448 = 22.3$, so 23 blocks. (d) $10\,000 + 65 - 1 = 10\,064$.`,
                T`(e) The first $M - 1 = 64$ outputs of each cyclic convolution are wrapped around; the remaining 448 are good, one block's worth.`],
            changes: 'The book’s description of the two methods, rebuilt as a problem with the lengths chosen here. Hints and worked steps added.',
            // run both methods with FFTs on random data and compare with direct convolution
            verify: () => {
                const M = 65, Nf = 512, L = Nf - M + 1, xr = rnd(10000, 21).map(v => v.re), hr = rnd(M, 22).map(v => v.re), direct = Array(10000 + M - 1).fill(0);
                xr.forEach((a, i) => hr.forEach((b, j) => { direct[i + j] += a * b; }));
                const H = fft(Array.from({length: Nf}, (_, i) => C.c(i < M ? hr[i] : 0))), y = Array(direct.length).fill(0); let blocks = 0;
                for (let s = 0; s < xr.length; s += L) { blocks++; const seg = fft(Array.from({length: Nf}, (_, i) => C.c(i < L && s + i < xr.length ? xr[s + i] : 0))), out = ifft(seg.map((v, i) => C.mul(v, H[i]))); out.forEach((v, i) => { if (s + i < y.length) y[s + i] += v.re; }); }
                const okAdd = y.every((v, i) => Math.abs(v - direct[i]) < 1e-9);
                const seg = fft(Array.from({length: Nf}, (_, i) => C.c(xr[1000 + i]))), cyc = ifft(seg.map((v, i) => C.mul(v, H[i]))), bad = cyc.filter((v, i) => Math.abs(v.re - direct[1000 + i]) > 1e-9).length;
                return okAdd ? [L, M - 1, blocks, y.length, bad] : [NaN];
            }}),
        B('12.3', {level: 4, title: 'An IIR filter in blocks', text: T`The book runs an IIR filter block by block: with blocks of $N$ outputs, $\underline{y}_{n+1} = K\underline{y}_n + H_0\underline{x}_{n+1} + \tilde H_1\underline{x}_n$, where $K = -A_0^{-1}A_1$ comes from the denominator coefficients (in the form $y(n) + a_1y(n - 1) + a_2y(n - 2) = \dots$, $A_0$ is the lower-triangular Toeplitz matrix of $1, a_1, a_2$ and $A_1$ holds the coefficients that reach back into the previous block), and it states that the eigenvalues of $K$ are the filter's poles raised to the power $N$, plus zeros. For the first-order filter $y(n) = 0.9y(n - 1) + x(n)$ with $N = 4$, find (a) the non-zero eigenvalue of $K$ and (b) the number of zero ones. For the second-order filter with poles $0.9e^{\pm j0.5}$, $y(n) = 1.8\cos(0.5)\,y(n - 1) - 0.81\,y(n - 2) + x(n)$, with $N = 8$, find (c) the magnitude and (d) the angle, between 0° and 180°, of the non-zero eigenvalues, and (e) the number of zero ones.`,
            parts: [bnum('(a) Eigenvalue', 0.9 ** 4), bround('(b) Zeros', '3'), bnum('(c) Magnitude', 0.9 ** 8), deg('(d) Angle', 360 - D(4)), bround('(e) Zeros', '6')],
            hints: [T`In the form the matrices use, $a_1 = -0.9$ for the first filter, and $a_1 = -1.8\cos 0.5$, $a_2 = 0.81$ for the second.`, T`$(0.9e^{j0.5})^8 = 0.9^8e^{j4}$, and 4 rad is 229.2°.`],
            steps: [T`(a) $0.9^4 = 0.6561$. (b) $K$ is $4\times4$ and only its last column is non-zero, since only $y$ of the previous block's last sample is needed: three zero eigenvalues.`,
                T`(c) $0.9^8 = 0.430$. (d) $e^{\pm j4}$: $\pm229.2°$, the same as $\mp130.8°$, so the pair sits at $\pm130.8°$.`, T`(e) Only the last two columns of the $8\times8$ $K$ are non-zero: six zero eigenvalues. The poles move from radius 0.9 to 0.43: as the book puts it, the longer the block, the "more stable" the filter, its poles further from the unit circle.`,
                T`(The book writes the difference equation as $y(n) = \sum a_ly(n - l) + \dots$ but builds its matrices with $+a_l$ beside the 1, which is the form $y(n) + a_1y(n - 1) + \dots$; the coefficients must be negated, as here.)`],
            changes: 'The book’s block recursion, rebuilt as a problem with the filters and block lengths chosen here. Hints and worked steps added.',
            // build A₀ and A₁, form K column by column, and find the eigenvalues of its non-zero trailing block
            verify: () => {
                const Kmat = (a, N) => { const A0 = Array.from({length: N}, (_, i) => Array.from({length: N}, (_, j) => i >= j ? (a[i - j] || 0) : 0)), A1 = Array.from({length: N}, (_, i) => Array.from({length: N}, (_, j) => a[N + i - j] || 0));
                    const cols = Array.from({length: N}, (_, j) => NUM.solve(A0, A1.map(r => -r[j]))); return Array.from({length: N}, (_, i) => cols.map(c => c[i])); };
                const zeroCols = K => K[0].map((_, j) => K.every(r => Math.abs(r[j]) < 1e-12)).filter(Boolean).length;
                const K1 = Kmat([1, -0.9], 4), K2 = Kmat([1, -1.8 * Math.cos(0.5), 0.81], 8), n = 8, tr = K2[n - 2][n - 2] + K2[n - 1][n - 1], det = K2[n - 2][n - 2] * K2[n - 1][n - 1] - K2[n - 2][n - 1] * K2[n - 1][n - 2];
                const lam = {re: tr / 2, im: Math.sqrt(Math.max(0, det - tr * tr / 4))};
                return [K1[3][3], zeroCols(K1), C.abs(lam), D(C.arg(lam)), zeroCols(K2)];
            }}),
        B('12.5', {level: 4, title: 'A Fermat number transform', text: T`A transform $X(k) = \sum_n \alpha^{nk}x(n)$ computed modulo an integer $M$ supports cyclic convolution exactly when $\alpha$ has order $N$ ($\alpha^N \equiv 1$, and no smaller positive power is) and $N^{-1}$ exists modulo $M$. The book singles out the Fermat numbers $2^{2^t} + 1$; take the smallest useful one, $M = 17$ ($t = 2$). (a) What is the order of $\alpha = 2$ modulo 17, and (b) of $\alpha = 3$? (c) With $\alpha = 2$ and $N = 8$, what is $((8^{-1}))_{17}$? For $x = (1, 2, 3, 4, 0, 0, 0, 0)$ and $h = (1, 1, 0, 0, 0, 0, 0, 0)$, find (d) $X(1) = ((\sum 2^nx(n)))_{17}$ and (e) $Y(1) = ((X(1)H(1)))_{17}$. (f) The book's table gives the longest transform for $M = 2^8 + 1 = 257$, with $\alpha = 3$: how long?`,
            parts: [bround('(a) Order of 2', '8'), bround('(b) Order of 3', '16'), bround('(c) $8^{-1}$', '15'), bround('(d) $X(1)$', '15'), bround('(e) $Y(1)$', '11'), bround('(f) Longest, $M = 257$', '256')], printed: [null, null, null, null, null, 256],
            hints: [T`Powers of 2 modulo 17: 2, 4, 8, 16, 15, …`, T`$H(1) = 1 + 2 = 3$.`],
            steps: [T`(a) $2^4 = 16 \equiv -1$, so $2^8 \equiv 1$: order 8. (b) 3 reaches 1 only at the 16th power: it is a primitive root, order 16.`, T`(c) $8\times15 = 120 = 7\times17 + 1$, so 15.`,
                T`(d) $1 + 4 + 12 + 32 = 49 \equiv 15$. (e) $15\times3 = 45 \equiv 11$. Check: $y = x \ast h = (1, 3, 5, 7, 4, 0, 0, 0)$, and $1 + 6 + 20 + 56 + 64 = 147 = 8\times17 + 11$.`,
                T`(f) 256: 3 is a primitive root of the prime 257, so its order is $257 - 1$. The table also lists the longest length for $\alpha = 2$, only 16 (its order), because multiplying by a power of 2 is just a shift. The inverse transform, with $\alpha^{-1} = 9$ and $8^{-1} = 15$, returns $y$ exactly, with no rounding error.`],
            changes: 'The book’s conditions and table, rebuilt as a problem with M = 17 and data chosen here. Hints and worked steps added.',
            // brute-force orders and inverse; the whole transform, product and inverse transform, compared with direct convolution
            verify: () => {
                const M = 17, N = 8, a = 2, x = [1, 2, 3, 4, 0, 0, 0, 0], h = [1, 1, 0, 0, 0, 0, 0, 0]; let inv = 1; while (N * inv % M !== 1) inv++; let ai = 1; while (a * ai % M !== 1) ai++;
                const T_ = (v, al) => v.map((_, k) => v.reduce((s, val, n) => mod(s + val * powmod(al, n * k, M), M), 0)), X = T_(x, a), H = T_(h, a), Y = X.map((v, k) => v * H[k] % M), y = T_(Y, ai).map(v => v * inv % M);
                const direct = x.map((_, n) => mod(x.reduce((s, v, m) => s + v * h[mod(n - m, N)], 0), M));
                return y.every((v, i) => v === direct[i]) ? [order_(2, M), order_(3, M), inv, X[1], T_(direct, a)[1], order_(3, 257)] : [NaN];
            }})
    ]);
}
