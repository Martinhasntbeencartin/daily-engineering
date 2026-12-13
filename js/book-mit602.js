/* MIT OpenCourseWare 6.02 Introduction to EECS II: Digital Communication Systems, Fall 2012 (Hari Balakrishnan and
   George Verghese; CC BY-NC-SA 4.0): the practice problems of its tutorials 1–7, named by tutorial ("Tutorial 2,
   problem 7"). The course posts a worked solution for every tutorial; the planned answers were checked against them,
   and every answer is also recomputed another way in verify(): Huffman codes built as trees, entropies summed term by
   term, LZW run as an encoder and a decoder, block codes checked by listing every codeword or every single-bit error,
   convolutional codes encoded and decoded by a Viterbi search over all states, error rates by integrating the noise
   density numerically, channel outputs by stepping the convolution sum, frequency responses by summing e^{-jΩn}
   terms, and spectra by a direct DFT of the signal.
   Where a tutorial asks for a code, a tree or a sketch, the codeword lengths, the average length or a value read from
   the sketch is asked instead, and the problem's changes note says so. Two slips in the posted solutions are not
   followed: tutorial 1, problem 12 merges B with D and F at 55% (it is 57%; the code is unchanged), and the solution's
   trellis for tutorial 2, problem 10(E) shows a path metric of 2 at state 01, time 5, where the branch metrics give 4
   (the final metrics and the decoded message are unchanged).
   Left out: problems whose answer is only a sketch, a proof or a discussion (tutorial 1, problems 4, 10 and 16;
   tutorial 2, problems 4, 9 and 12; tutorial 5, problems 5, 6 and 9; tutorial 6, problems 1 and 2; tutorial 7,
   problem 2), tutorials 8–11 (networking), and the quizzes and problem sets, which have no posted solutions.
   Figures: the course's own, cut from the problem PDFs (not the solutions). None shows an answer.
   One batch, Levels 1–4, starting at FROM, after every other book's start, so no day already shown changes. */
{
    const OCW = 'https://ocw.mit.edu/courses/6-02-introduction-to-eecs-ii-digital-communication-systems-fall-2012/';
    const url = p => `${OCW}resources/mit6_02f12_${p}/`;
    const FROM = '2027-01-12'; // later than every other book's start, so no day already shown changes
    book('mit602', {
        title: '6.02 Digital Communication Systems', short: 'MIT 6.02', author: 'Hari Balakrishnan and George Verghese (MIT OpenCourseWare)', kind: 'Open course (MIT OCW)',
        url: OCW, license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/', chapterCount: 11, part: 'course', unit: 'problem',
        scope: 'the practice problems of tutorials 1–7',
        about: 'MIT’s introduction to digital communication, Fall 2012: information and entropy, Huffman and LZW compression, error-correcting block and convolutional codes with Viterbi decoding, noise and bit-error rates, sending bits as samples, intersymbol interference and convolution, frequency response, and modulation and demodulation.',
        changes: 'A practice problem from the course’s tutorials, typeset. Where the course asks for a code, a tree or a sketch, the codeword lengths, an average or a value read from it is asked instead. Every answer is checked against the course’s worked solution and worked out a second way; hints and worked steps added.'
    });
    const F = (w, h, alt, cap) => [w, h, alt, cap];
    const TU = (n, p) => `Tutorial ${n}, problem ${p}`;

    const g = (v, s = 4) => String(roundSig(v, s)); // a value in the steps, to s significant figures
    const zero = (label, unit, abs) => ({...bnum(label, 0, unit), abs}); // an answer of zero, accepted within ±abs
    const sum = a => a.reduce((s, v) => s + v, 0);
    const ent = ps => -sum(ps.map(p => p > 0 ? p * Math.log2(p) : 0)); // entropy in bits, term by term
    /* Huffman codeword lengths, by building the tree: each merge adds a bit to every leaf below it. */
    const hlens = ps => { let nodes = ps.map((p, i) => ({p, leaves: [i]})); const L = ps.map(() => 0);
        while (nodes.length > 1) { nodes.sort((a, b) => a.p - b.p); const [a, b] = nodes.splice(0, 2); for (const i of [...a.leaves, ...b.leaves]) L[i]++; nodes.push({p: a.p + b.p, leaves: [...a.leaves, ...b.leaves]}); }
        return L; };
    const avgLen = (ps, L) => sum(ps.map((p, i) => p * L[i]));
    /* A bit string cut into codewords with a prefix code {symbol: codeword}; null if it does not parse. */
    const decodeWith = (code, bits) => { const inv = Object.fromEntries(Object.entries(code).map(([s, c]) => [c, s])); let out = '', cur = '';
        for (const b of bits) { cur += b; if (inv[cur] !== undefined) { out += inv[cur]; cur = ''; } } return cur ? null : out; };
    /* LZW as in the course: the encoder's output codes, and the decoder's output and table. */
    const lzwEnc = s => { const T = new Map(); for (let i = 0; i < 256; i++) T.set(String.fromCharCode(i), i); let next = 256, cur = s[0]; const out = [];
        for (const c of s.slice(1)) { if (T.has(cur + c)) cur += c; else { out.push(T.get(cur)); T.set(cur + c, next++); cur = c; } } out.push(T.get(cur)); return out; };
    const lzwDec = codes => { const T = []; for (let i = 0; i < 256; i++) T[i] = String.fromCharCode(i); let str = T[codes[0]], out = str;
        for (const c of codes.slice(1)) { const entry = T[c] !== undefined ? T[c] : str + str[0]; out += entry; T.push(str + entry[0]); str = entry; } return {out, T}; };
    const popc = x => { let n = 0; for (; x; x >>= 1) n += x & 1; return n; };
    /* Smallest Hamming distance between the codewords of a list (numbers or bit strings). */
    const minDist = cws => { const w = cws.map(c => typeof c === 'string' ? parseInt(c, 2) : c); let d = Infinity; for (let i = 0; i < w.length; i++) for (let j = i + 1; j < w.length; j++) d = Math.min(d, popc(w[i] ^ w[j])); return d; };
    /* A rate-1/r convolutional encoder: gens are strings like '111', most recent bit first; the state starts at 0. */
    const cenc = (gens, bits) => { const k = gens[0].length; let reg = Array(k).fill(0), out = '';
        for (const b of bits) { reg = [Number(b), ...reg.slice(0, k - 1)]; for (const gg of gens) out += [...gg].reduce((s, c, i) => s ^ (c === '1' ? reg[i] : 0), 0); } return out; };
    /* Viterbi decoding by a search over every state: rx is a list of received groups (bit strings, or arrays of
       voltages for soft decisions, scored by squared distance). The state is the last k − 1 bits, most recent first,
       read as a binary number (so 10 means the latest bit was 1). Returns the path metrics after each step, the best
       final state, the decoded message and the state path. pm0 sets the starting metrics (default: state 0). */
    const viterbi = (gens, rx, pm0) => { const k = gens[0].length, S = 1 << (k - 1); let pm = pm0 ? pm0.slice() : Array(S).fill(Infinity); if (!pm0) pm[0] = 0;
        const pms = [pm.slice()], back = [];
        for (const r of rx) { const np = Array(S).fill(Infinity), pred = Array(S).fill(-1);
            for (let s = 0; s < S; s++) { if (pm[s] === Infinity) continue;
                for (const x of [0, 1]) { const reg = [x, ...[...s.toString(2).padStart(k - 1, '0')].map(Number)];
                    const exp = gens.map(gg => [...gg].reduce((v, c, i) => v ^ (c === '1' ? reg[i] : 0), 0));
                    const bm = typeof r === 'string' ? exp.reduce((d, e, i) => d + (String(e) !== r[i] ? 1 : 0), 0) : exp.reduce((d, e, i) => d + (e - r[i]) ** 2, 0);
                    const ns = (x << (k - 2)) | (s >> 1); if (pm[s] + bm < np[ns] - 1e-12) { np[ns] = pm[s] + bm; pred[ns] = s; } } }
            back.push(pred); pm = np; pms.push(pm.slice()); }
        let s = pm.indexOf(Math.min(...pm)); const best = s, path = [s];
        for (let t = back.length - 1; t >= 0; t--) { s = back[t][s]; path.unshift(s); }
        return {pms, best, msg: path.slice(1).map(st => st >> (k - 2)).join(''), path}; };
    /* Simpson's rule on [a, b] with n (even) steps. */
    const simpson = (f, a, b, n = 4000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * f(a + i * h); return s * h / 3; };
    const gpdf = (x, m, s) => Math.exp(-((x - m) ** 2) / (2 * s * s)) / (s * Math.sqrt(2 * Math.PI));
    const tailG = (t, s) => simpson(x => gpdf(x, 0, s), t, t + 12 * s); // P(noise > t), integrated
    const bis = (f, a, b) => { let fa = f(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
    /* y = x * h, stepped sample by sample: x and h start at n = x0 and n = h0; returns {y, n0}. */
    const convo = (x, h, x0 = 0, h0 = 0) => { const y = Array(x.length + h.length - 1).fill(0); x.forEach((xv, i) => h.forEach((hv, j) => { y[i + j] += xv * hv; })); return {y, n0: x0 + h0}; };
    /* |H(Ω)| of a finite impulse response h starting at n = 0, summed term by term. */
    const Hmag = (h, W) => Math.hypot(sum(h.map((v, n) => v * Math.cos(W * n))), sum(h.map((v, n) => v * Math.sin(W * n))));
    let order = 0;
    const Q = (q, it) => ({n: ++order, q, ...it});

    /* ---------------- Tutorial 1: information, entropy and source coding ---------------- */
    Object.assign(BOOKS.mit602.figures, {
        't1-11': F(440, 202, 'Two binary decoding trees for the symbols A to E, each branch labelled 0 to the left and 1 to the right. Tree 1: A hangs from the root on the 0 branch; on the 1 branch a node splits into two nodes, the first with leaves B and C, the second with leaves D and E. Tree 2: the root’s 0 branch splits into leaves A and B; its 1 branch has leaf C on 0 and, on 1, a node with leaves D and E.', TU(1, 11)),
    });
    const soe = [.07, .23, .07, .38, .13, .12], soeN = ['I', 'II', 'III', 'VI', 'X', 'XVI'];
    const cards = [.03, .07, .25, .31, .34], vowels = [.22, .34, .17, .19, .08], grades = [.18, .27, .25, .15, .15], redsox = [.21, .31, .11, .16, .19, .02];
    const sdCount = [25875, 167836, 167540, 25974], sdP = sdCount.map(c => c / sum(sdCount));
    const dice = Array.from({length: 11}, (_, i) => (6 - Math.abs(i + 2 - 7)) / 36);
    const p19 = [1 / 3, 1 / 2, 1 / 12, 1 / 12], p19pairs = p19.flatMap(a => p19.map(b => a * b));
    const tree1 = {A: '0', B: '100', C: '101', D: '110', E: '111'}, tree2 = {A: '00', B: '01', C: '10', D: '110', E: '111'}, pTree = {A: .5, B: .125, C: .125, D: .125, E: .125};
    const treeAvg = t => sum(Object.keys(t).map(s => pTree[s] * t[s].length));
    chapter('mit602', {slug: 't1', title: 'Tutorial 1: Information, entropy and source coding', short: 'Tutorial 1', word: 'problem', url: url('tutor01'), topic: 'infotheory', level: 1, from: FROM, minutes: '5–10 min',
        prereq: T`Learning that an event of probability $p$ happened gives $\log_2(1/p)$ bits; the entropy $H = \sum_i p_i\log_2(1/p_i)$ is the average. A Huffman code merges the two least likely symbols again and again; its average length $L = \sum_i p_i\ell_i$ obeys $H \le L < H + 1$.`,
        idea: 'How much a message tells you, and how short a code can make it: information in bits, entropy, Huffman codes and LZW compression.'}, [
        Q('2', {title: 'Guessing a number at a party', word: 'problems', say: '2 and 3', text: T`Several people at a party are trying to guess a 3-bit binary number. Alice is told that the number is odd; Bob is told that it is not a multiple of 3 (not 0, 3 or 6); Charlie is told that it contains exactly two 1s; and Deb is given all three clues.
            (a)–(d) How much information, in bits, did each of them get about the number?
            (e) In another game, $X$ is an unknown 8-bit number. You are shown another 8-bit number $Y$ and told that $Y$ differs from $X$ in exactly one bit position. How many bits of information about $X$ have you been given?`,
            parts: [bnum('(a) Alice', 1, 'bits'), bnum('(b) Bob', Math.log2(8 / 5), 'bits'), bnum('(c) Charlie', Math.log2(8 / 3), 'bits'), bnum('(d) Deb', 3, 'bits'), bnum('(e) Knowing $Y$', 5, 'bits')],
            printed: [1, .6781, 1.415, 3, 5],
            hints: [T`With $N$ equally likely choices narrowed to $M$, you have learned $\log_2(N/M)$ bits. List the 3-bit numbers that fit each clue.`, T`For $X$: how many 8-bit numbers differ from a given $Y$ in exactly one place?`],
            steps: [T`(a) Odd: {001, 011, 101, 111}, $M = 4$: $\log_2(8/4) = 1$ bit.`,
                T`(b) Not a multiple of 3: {001, 010, 100, 101, 111}, $M = 5$: $\log_2(8/5) = ${g(Math.log2(8 / 5))}$ bits.`,
                T`(c) Two 1s: {011, 101, 110}, $M = 3$: $\log_2(8/3) = ${g(Math.log2(8 / 3))}$ bits. (d) All three leave only 101: $\log_2 8 = 3$ bits.`,
                T`(e) Flipping any one of 8 bits of $Y$ gives a candidate, so $X$ is one of 8 out of 256: $\log_2(256/8) = 5$ bits.`],
            verify: () => { const fit = f => [...Array(8).keys()].filter(f).length, info = (N, M) => Math.log2(N / M);
                const odd = x => x % 2 === 1, not3 = x => x % 3 !== 0, two = x => popc(x) === 2;
                return [info(8, fit(odd)), info(8, fit(not3)), info(8, fit(two)), info(8, fit(x => odd(x) && not3(x) && two(x))), info(256, [...Array(256).keys()].filter(x => popc(x ^ 0xA5) === 1).length)]; }}),
        Q('5', {title: 'Departments of the School of Engineering', text: T`The School of Engineering’s undergraduate and MEng students are spread over its departments with these probabilities: I (Civil and Environmental) 0.07, II (Mechanical) 0.23, III (Materials) 0.07, VI (EECS) 0.38, X (Chemical) 0.13 and XVI (Aero and Astro) 0.12.
            (a) When you learn a randomly chosen student’s department, for which department do you get the least information? (b) Design a Huffman code for the departments. How long are the codewords for VI and for I? (c) Messages list the departments of 100 randomly chosen students. What is their average length with your code? (d) What is the least average length any code could reach?`,
            parts: [bchoice('(a) Least information', soeN, 'VI'), bnum('(b) Length of VI’s codeword', 1, 'bit'), bnum('(b) Length of I’s codeword', 4, 'bits'), bnum('(c) Average length for 100 students', 100 * huffLen(soe), 'bits'), bnum('(d) Entropy bound for 100 students', 100 * ent(soe), 'bits')],
            printed: [null, 1, 4, 238, null],
            hints: [T`The information is $\log_2(1/p)$: smallest for the most likely department. For the code, merge the two smallest probabilities, put the sum back, and repeat; every merge adds one bit to each symbol below it.`, T`The average length is $\sum p_i\ell_i$; the entropy $\sum p_i\log_2(1/p_i)$ is the floor no code can beat.`],
            steps: [T`(a) VI has the largest probability, 0.38, so it carries the least: $\log_2(1/0.38) = ${g(Math.log2(1 / .38))}$ bits.`,
                T`(b) Merges: I + III = 0.14; XVI + X = 0.25; 0.14 + II = 0.37; 0.25 + 0.37 = 0.62; 0.62 + VI = 1. So VI gets 1 bit; II, X and XVI 3 bits; I and III 4 bits.`,
                T`(c) $L = 0.38(1) + (0.23 + 0.13 + 0.12)(3) + (0.07 + 0.07)(4) = ${g(huffLen(soe))}$ bits, so 100 students take $${g(100 * huffLen(soe))}$ bits on average.`,
                T`(d) $H = ${g(ent(soe))}$ bits per student, so no code can average below $${g(100 * ent(soe))}$ bits for 100: the Huffman code is within 3%.`],
            changes: 'The code and tree are asked as two codeword lengths; the entropy bound in (d) is added.',
            verify: () => { const L = hlens(soe); const info = soe.map(p => Math.log2(1 / p)); return [soeN[info.indexOf(Math.min(...info))], L[3], L[0], 100 * avgLen(soe, L), 100 * soe.reduce((s, p) => s + p * Math.log2(1 / p), 0)]; }}),
        Q('6', {title: 'An online card game', text: T`An online card game uses a deck of 100 cards: 3 aces, 7 kings, 25 queens, 31 jacks and 34 tens. In each round the cards are shuffled, a single card is drawn and reported as A, K, Q, J or X (ten), and the card is put back before the next round.
            (a) How much information do you get when told that a queen was drawn? (b) What is the entropy of one round’s outcome? (c) Build a Huffman code for A, K, Q, J and X. How long is the ace’s codeword? (d) What is the expected length of a message reporting 1000 rounds with your code?
            (e) The gaming commission finds many 1000-round messages that LZW compresses into files of 43 bytes. How many bits per round is that, and what do they conclude about the game?`,
            parts: [bnum('(a) Information in “a queen”', 2, 'bits'), bnum('(b) Entropy of a round', ent(cards), 'bits'), bnum('(c) Length of the ace’s codeword', 3, 'bits'), bnum('(d) 1000 rounds', 1000 * huffLen(cards), 'bits'), bnum('(e) Bits per round', 43 * 8 / 1000, 'bits'), bchoice('(e) The game is', ['fair', 'rigged'], 'rigged')],
            printed: [2, 1.97, 3, 2100, .344, null],
            hints: [T`A queen has $p = 0.25$. The entropy is $\sum p\log_2(1/p)$ over the five card types.`, T`Huffman: merge 0.03 and 0.07 first. For (e), lossless compression cannot average fewer bits per symbol than the entropy of the source that really produced the messages.`],
            steps: [T`(a) $\log_2(1/0.25) = 2$ bits.`,
                T`(b) $H = 0.03\log_2\tfrac{1}{0.03} + 0.07\log_2\tfrac{1}{0.07} + 0.25\log_2\tfrac{1}{0.25} + 0.31\log_2\tfrac{1}{0.31} + 0.34\log_2\tfrac{1}{0.34} = ${g(ent(cards))}$ bits.`,
                T`(c) Merges: A + K = 0.10; 0.10 + Q = 0.35; J + X = 0.65; 0.35 + 0.65 = 1. The ace and king get 3 bits; Q, J and X get 2 (for example A = 001, K = 000, Q = 01, J = 11, X = 10).`,
                T`(d) $L = (0.03 + 0.07)(3) + (0.25 + 0.31 + 0.34)(2) = ${g(huffLen(cards))}$ bits, so 1000 rounds take $${g(1000 * huffLen(cards))}$ bits.`,
                T`(e) $43 \times 8 = 344$ bits for 1000 rounds is 0.344 bits per round, far below the $${g(ent(cards), 3)}$ bits a fair game must average. The real draws must be far more predictable than the stated deck: the game is rigged.`],
            changes: 'The code is asked as the ace’s codeword length; the conclusion in (e) is a choice.',
            verify: () => { const L = hlens(cards), H = cards.reduce((s, p) => s - p * Math.log2(p), 0), r = 344 / 1000; return [Math.log2(100 / 25), H, L[0], 1000 * avgLen(cards, L), r, r < H ? 'rigged' : 'fair']; }}),
        Q('7', {title: 'A code for vowels', text: T`Messages are made only of vowels, with probabilities A 0.22, E 0.34, I 0.17, O 0.19 and U 0.08.
            (a) How many bits of information do you receive on learning that a vowel is either I or U? (b) Build a Huffman code for single vowels. How long is U’s codeword? (c) What is the expected length of a message of 100 vowels with your code? (d) What is the entropy bound for 100 vowels? Ben Bitdiddle emails you that his new code sends 100 vowels in 197 bits on average. Is his claim plausible?`,
            parts: [bnum('(a) “I or U”', 2, 'bits'), bnum('(b) Length of U’s codeword', 3, 'bits'), bnum('(c) 100 vowels', 100 * huffLen(vowels), 'bits'), bnum('(d) Entropy bound for 100 vowels', 100 * ent(vowels), 'bits'), bchoice('(d) Ben’s claim', ['plausible', 'impossible'], 'impossible')],
            printed: [2, 3, 225, 219, null],
            hints: [T`“I or U” has probability $0.17 + 0.08$. For the code, merge U with I first.`, T`No code, however clever, averages fewer bits than the entropy.`],
            steps: [T`(a) $p = 0.17 + 0.08 = 0.25$, so $\log_2(1/0.25) = 2$ bits.`,
                T`(b) Merges: U + I = 0.25; O + A = 0.41; 0.25 + E = 0.59; 0.41 + 0.59 = 1. A, E and O get 2 bits; I and U get 3 (for example A = 00, O = 01, E = 10, I = 110, U = 111).`,
                T`(c) $L = (0.22 + 0.34 + 0.19)(2) + (0.17 + 0.08)(3) = ${g(huffLen(vowels))}$ bits, so 100 vowels take $${g(100 * huffLen(vowels))}$ bits.`,
                T`(d) $H = ${g(ent(vowels))}$ bits per vowel, so 100 vowels need at least $${g(100 * ent(vowels))}$ bits on average. Ben’s 197 bits is below the bound: impossible, so don’t pay for it.`],
            changes: 'The code is asked as U’s codeword length; the entropy bound is asked as a number.',
            verify: () => { const L = hlens(vowels), b = 100 * ent(vowels); return [Math.log2(1 / (vowels[2] + vowels[4])), L[4], 100 * avgLen(vowels, L), b, 197 < b ? 'impossible' : 'plausible']; }}),
        Q('8', {title: 'LZW on a string of a’s', level: 2, text: T`The simple LZW encoder below compresses a very long string of nothing but a’s. Its table starts with the 256 single bytes at indices 0–255, and new strings are added from index 256.
            $$\begin{array}{l}\texttt{STRING = first input symbol}\\ \texttt{while there are input symbols:}\\ \quad\texttt{SYMBOL = next input symbol}\\ \quad\texttt{if STRING+SYMBOL is in TABLE: STRING = STRING+SYMBOL}\\ \quad\texttt{else: output code(STRING); add STRING+SYMBOL to TABLE; STRING = SYMBOL}\\ \texttt{output code(STRING)}\end{array}$$
            (a) How many a’s are in the string stored at TABLE[260]? (b) After the decoder has received $E = 10$ codes, how many a’s has it decoded? (c) And after $E = 100$ codes?`,
            parts: [bnum('(a) a’s in TABLE[260]', 6), bnum('(b) a’s after 10 codes', 55), bnum('(c) a’s after 100 codes', 5050)],
            hints: [T`Run the encoder by hand on aaaaaaaa…: the first miss is at “aa”, which goes into TABLE[256].`, T`Each code sent stands for one more a than the last: 1, 2, 3, … The total after $E$ codes is a triangular number.`],
            steps: [T`(a) The table fills with ever longer runs: TABLE[256] = aa, [257] = aaa, [258] = aaaa, so TABLE[260] holds 6 a’s.`,
                T`(b) The codes sent are a, then 256 (aa), 257 (aaa), …: the $k$-th code carries $k$ a’s. After $E$ codes the decoder has $1 + 2 + \dots + E = E(E+1)/2$ a’s, which is 55 for $E = 10$.`,
                T`(c) $100 \times 101/2 = 5050$ a’s. The output grows as $E^2$: long runs compress well.`],
            changes: 'The table and the count are asked for particular entries and particular E.',
            verify: () => { const codes = lzwEnc('a'.repeat(6000)), d10 = lzwDec(codes.slice(0, 10)), d100 = lzwDec(codes.slice(0, 100)); return [d10.T[260].length, d10.out.length, d100.out.length]; }}),
        Q('9', {title: 'Decoding five LZW codes', level: 2, text: T`The LZW decoder below starts with the 256 single bytes in TABLE[0–255] and adds new strings from 256.
            $$\begin{array}{l}\texttt{CODE = first code; STRING = TABLE[CODE]; output STRING}\\ \texttt{while there are codes:}\\ \quad\texttt{CODE = next code}\\ \quad\texttt{if TABLE[CODE] is not defined: ENTRY = STRING + STRING[0]}\\ \quad\texttt{else: ENTRY = TABLE[CODE]}\\ \quad\texttt{output ENTRY; add STRING + ENTRY[0] to TABLE; STRING = ENTRY}\end{array}$$
            It receives the first five codes of a longer run: 97 (the index of ‘a’), 98 (‘b’), 257, 256 and 258. After it has processed the fifth code, (a) what is its total output so far, and (b) what string is in TABLE[259]?`,
            parts: [btext('(a) Output so far', 'abbbabbba'), btext('(b) TABLE[259]', 'abb')],
            hints: [T`Keep three columns as you go: ENTRY, what is output, and what is added to TABLE. The first addition, after code 98, is “ab” at 256.`, T`Code 257 arrives before TABLE[257] exists, so ENTRY = STRING + STRING[0].`],
            steps: [T`97: STRING = a, output a. 98: ENTRY = b, output b, TABLE[256] = ab, STRING = b.`,
                T`257 (not yet defined): ENTRY = b + b = bb, output bb, TABLE[257] = bb, STRING = bb.`,
                T`256: ENTRY = ab, output ab, TABLE[258] = bba, STRING = ab. 258: ENTRY = bba, output bba, TABLE[259] = abb.`,
                T`(a) The output is a · b · bb · ab · bba = abbbabbba; (b) TABLE[259] = abb.`],
            verify: () => { const src = lzwEnc('abbbabbbaxyz').slice(0, 5), d = lzwDec(src); // the codes come from running the encoder on the same text
                return [src.join() === '97,98,257,256,258' && d.out === 'abbbabbba' ? null : d.out, d.T[259] === 'abb' ? null : d.T[259]]; }}),
        Q('11', {title: 'Two decoding trees', figs: ['t1-11'], text: T`The figure shows two Huffman decoding trees for a code with five symbols, A to E.
            (a) Using Tree 1, decode the message 01000111101. Now let $p(A) = 0.5$ and $p(B) = p(C) = p(D) = p(E) = 0.125$. (b) What is the average codeword length with each tree, and which gives the shorter messages? (c) How much information do you receive when you learn that the first symbol is B? (d) With Tree 2, what is the average length of a 100-symbol message?`,
            parts: [btext('(a) Message', 'ABAEC'), bnum('(b) Average length, Tree 1', treeAvg(tree1), 'bits'), bnum('(b) Average length, Tree 2', treeAvg(tree2), 'bits'), bchoice('(b) Shorter messages', ['Tree 1', 'Tree 2'], 'Tree 1'), bnum('(c) Information in B', 3, 'bits'), bnum('(d) 100 symbols with Tree 2', 100 * treeAvg(tree2), 'bits')],
            printed: [null, 2, 2.25, null, 3, 225],
            hints: [T`Read each codeword off the tree from the root: in Tree 1, A = 0, B = 100, C = 101, D = 110 and E = 111. Walk down the tree bit by bit; at a leaf, write the symbol and start again at the root.`, T`Average length $= \sum p_i\ell_i$; information $= \log_2(1/p)$.`],
            steps: [T`(a) 0 → A, 100 → B, 0 → A, 111 → E, 101 → C: ABAEC.`,
                T`(b) Tree 1: $0.5(1) + 4(0.125)(3) = ${g(treeAvg(tree1))}$ bits. Tree 2 (A = 00, B = 01, C = 10, D = 110, E = 111): $0.5(2) + 0.125(2) + 0.125(2) + 2(0.125)(3) = ${g(treeAvg(tree2))}$ bits. Tree 1 is shorter: it gives the likely A a single bit.`,
                T`(c) $\log_2(1/0.125) = 3$ bits. (d) $100 \times 2.25 = 225$ bits.`],
            verify: () => { const msg = decodeWith(tree1, '01000111101'), a1 = treeAvg(tree1), a2 = treeAvg(tree2);
                return [msg === 'ABAEC' ? null : msg, a1, a2, a1 < a2 ? 'Tree 1' : 'Tree 2', -Math.log2(pTree.B), 100 * a2]; }}),
        Q('12', {title: 'Storing grades', text: T`The registrar’s database stores one of five grades, with probabilities A 18%, B 27%, C 25%, D 15% and F 15%.
            (a) How much information do you receive on being told that a grade is C? (b) Build a Huffman code for storing a sequence of grades. How long is D’s codeword, and (c) what is the average number of bits per grade? (d) What is the entropy of a grade?`,
            parts: [bnum('(a) Information in “C”', 2, 'bits'), bnum('(b) Length of D’s codeword', 3, 'bits'), bnum('(c) Average bits per grade', huffLen(grades), 'bits'), bnum('(d) Entropy', ent(grades), 'bits')],
            printed: [2, 3, null, null],
            hints: [T`Merge the two least likely grades first, D and F.`, T`Average length $= \sum p_i\ell_i$; entropy $= \sum p_i\log_2(1/p_i)$.`],
            steps: [T`(a) $\log_2(1/0.25) = 2$ bits.`,
                T`(b) Merges: D + F = 0.30; A + C = 0.43; B + DF = 0.57; 0.43 + 0.57 = 1. A, B and C get 2 bits, D and F 3 (for example A = 00, C = 01, B = 10, D = 110, F = 111).`,
                T`(c) $L = (0.18 + 0.27 + 0.25)(2) + (0.15 + 0.15)(3) = ${g(huffLen(grades))}$ bits. (d) $H = ${g(ent(grades))}$ bits, just under it.`],
            changes: 'The code is asked as D’s codeword length; the average length (c) and entropy (d) are added.',
            verify: () => { const L = hlens(grades); return [Math.log2(1 / grades[2]), L[3], avgLen(grades, L), grades.reduce((s, p) => s + p * Math.log2(1 / p), 0)]; }}),
        Q('13', {title: 'Compressing a sigma-delta modulator’s output', level: 2, text: T`A sigma-delta modulator turns an analog waveform into a stream of 2-bit values. A histogram of its output counts 25 875 × 00, 167 836 × 01, 167 540 × 10 and 25 974 × 11.
            (a) Using probabilities from the histogram, build a Huffman code for the four values. How long are the codewords for 01 and for 00? (b) Sending the values as they are takes 2 bits each. What is the average with your code, and what compression ratio (Huffman bits ÷ 2) does it achieve? (c) What is the entropy of a value?`,
            parts: [bnum('(a) Length of 01’s codeword', 1, 'bit'), bnum('(a) Length of 00’s codeword', 3, 'bits'), bnum('(b) Average bits per value', huffLen(sdP), 'bits'), bnum('(b) Compression ratio', huffLen(sdP) / 2), bnum('(c) Entropy', ent(sdP), 'bits')],
            printed: [1, 3, 1.7005, .85, 1.568],
            hints: [T`Divide each count by the total, 387 225. 00 and 11 are rare and nearly equal; 01 and 10 are common.`, T`After merging 00 and 11, the sum is still smaller than either common value.`],
            steps: [T`(a) $p(00) = ${g(sdP[0], 3)}$, $p(01) = ${g(sdP[1], 4)}$, $p(10) = ${g(sdP[2], 4)}$, $p(11) = ${g(sdP[3], 3)}$. Merges: 00 + 11 = ${g(sdP[0] + sdP[3], 3)}; that + 10 = ${g(sdP[0] + sdP[3] + sdP[2], 3)}; then + 01. So 01 = 0, 10 = 10, 00 = 110, 11 = 111.`,
                T`(b) $L = ${g(sdP[1], 4)}(1) + ${g(sdP[2], 4)}(2) + (${g(sdP[0], 3)} + ${g(sdP[3], 3)})(3) = ${g(huffLen(sdP))}$ bits, ${g(huffLen(sdP) / 2, 3)} of the original 2 bits.`,
                T`(c) $H = ${g(ent(sdP))}$ bits: the code is above the bound, because coding one value at a time cannot spend a fraction of a bit on the common 01 and 10. Coding pairs of values would get closer.`],
            changes: 'The code is asked as two codeword lengths.',
            verify: () => { const L = hlens(sdP), a = avgLen(sdP, L); return [L[1], L[0], a, a / 2, sdP.reduce((s, p) => s + p * Math.log2(1 / p), 0)]; }}),
        Q('14', {title: 'REDSOX to the stars', text: T`A 1 000 000-character message for the stars is made of the letters R, E, D, S, O and X, chosen at random with probabilities R 0.21, E 0.31, D 0.11, S 0.16, O 0.19 and X 0.02.
            (a) How many bits of information do you receive on learning that a letter is a vowel (E or O)? (b) Design a Huffman code that minimizes the number of bits for the whole message. How long are the codewords for S and for D? (c) How many megabits does the whole message take on average? (d) How many bits does your code use for the string REDSOX?`,
            parts: [bnum('(a) “A vowel”', 1, 'bit'), bnum('(b) Length of S’s codeword', 3, 'bits'), bnum('(b) Length of D’s codeword', 4, 'bits'), bnum('(c) Whole message', huffLen(redsox), 'Mbit'), bnum('(d) REDSOX', 17, 'bits')],
            printed: [1, 3, 4, null, 17],
            hints: [T`$p(\text{E or O}) = 0.31 + 0.19$. For the code, merge X with D first.`, T`After X + D = 0.13, merge that with S; then O with R.`],
            steps: [T`(a) $p = 0.5$, so 1 bit.`,
                T`(b) Merges: X + D = 0.13; 0.13 + S = 0.29; O + R = 0.40; 0.29 + E = 0.60; 0.40 + 0.60 = 1. R, E and O get 2 bits, S 3, X and D 4 (for example R = 00, O = 01, E = 10, S = 110, X = 1110, D = 1111).`,
                T`(c) $L = (0.21 + 0.31 + 0.19)(2) + 0.16(3) + (0.11 + 0.02)(4) = ${g(huffLen(redsox))}$ bits per letter, so $${g(huffLen(redsox))}$ Mbit for a million letters.`,
                T`(d) R 2 + E 2 + D 4 + S 3 + O 2 + X 4 = 17 bits: with the example code, 00 10 1111 110 01 1110.`],
            changes: 'The tree is asked as two codeword lengths, and the bit string for REDSOX as its length; the length of the whole message (c) is added.',
            verify: () => { const L = hlens(redsox), idx = {R: 0, E: 1, D: 2, S: 3, O: 4, X: 5}; return [Math.log2(1 / (redsox[1] + redsox[4])), L[3], L[2], avgLen(redsox, L), sum([...'REDSOX'].map(c => L[idx[c]]))]; }}),
        Q('15', {title: 'Information, please', text: T`(a) You turn a well-shuffled deck of 52 cards face up, one card at a time. How many new bits of information do you get when the first card is turned? The fifth? The last?
            Three choices A, B and C have probabilities 0.8, 0.1 and 0.1, and are coded A = 0, B = 10 and C = 11; a sequence of choices is sent as its codewords one after another. (b) What sequence does 00101001100000 represent? (c) What is the expected length of the bits for 1000 choices, and the length in the worst case? How does that compare with $1000\log_2 3$, the information in 1000 equally likely choices?`,
            parts: [bnum('(a) First card', Math.log2(52), 'bits'), bnum('(a) Fifth card', Math.log2(48), 'bits'), zero('(a) Last card', 'bits', .005), btext('(b) Choices', 'AABBACAAAAA'), bnum('(c) Expected length', 1200, 'bits'), bnum('(c) Worst case', 2000, 'bits'), bnum('(c) $1000\\log_2 3$', 1000 * Math.log2(3), 'bits')],
            printed: [null, null, null, null, 1200, 2000, 1585],
            hints: [T`Before the $k$-th card is turned, $53 - k$ cards remain, all equally likely.`, T`Decode from the left: a 0 is A; a 1 means read one more bit. Expected length $= 1000\sum p_i\ell_i$.`],
            steps: [T`(a) First: $\log_2 52 = ${g(Math.log2(52))}$ bits. Fifth: 48 cards remain, $\log_2 48 = ${g(Math.log2(48))}$ bits. Last: only one card can remain, so 0 bits.`,
                T`(b) 0 0 10 10 0 11 0 0 0 0 0 → A A B B A C A A A A A.`,
                T`(c) $1000[0.8(1) + 0.1(2) + 0.1(2)] = 1200$ bits; at worst every choice is B or C, 2000 bits. Equally likely choices would carry $1000\log_2 3 = ${g(1000 * Math.log2(3))}$ bits, more than this code’s 1200: unequal probabilities are what make compression possible.`],
            verify: () => { const code = {A: '0', B: '10', C: '11'}, p = {A: .8, B: .1, C: .1}, msg = decodeWith(code, '00101001100000'), each = n => Math.log2(n);
                return [each(52), each(52 - 4), each(1), msg === 'AABBACAAAAA' ? null : msg, 1000 * sum(Object.keys(code).map(s => p[s] * code[s].length)), 1000 * Math.max(...Object.values(code).map(c => c.length)), 1000 * ent([1 / 3, 1 / 3, 1 / 3])]; }}),
        Q('15d', {title: 'Coding the sum of two dice', say: '15(D)–(E)', level: 2, text: T`Two fair six-sided dice are rolled and only their sum, 2 to 12, is reported: a sum of $s$ has probability $(6 - |s - 7|)/36$.
            (a) What is the average information in one sum, and (b) how many bits should the sums of 1000 rolls take with a perfect code? (c) Using 4 bits for every sum would take 4000 bits for 1000 rolls. Build a Huffman code for the sums; what is its expected number of bits per sum?`,
            parts: [bnum('(a) Entropy of a sum', ent(dice), 'bits'), bnum('(b) 1000 rolls, perfect code', 1000 * ent(dice), 'bits'), bnum('(c) Huffman, bits per sum', huffLen(dice), 'bits')],
            printed: [3.2744, 3274.4, 3.306],
            hints: [T`The probabilities are 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 over 36 for sums 2 to 12.`, T`Huffman: merge the two 1/36 sums (2 and 12) first, then keep merging the two smallest. The average is the sum of all the merged probabilities.`],
            steps: [T`(a) $H = \sum p\log_2(1/p) = 2\big[\tfrac{1}{36}\log_2 36 + \tfrac{2}{36}\log_2 18 + \tfrac{3}{36}\log_2 12 + \tfrac{4}{36}\log_2 9 + \tfrac{5}{36}\log_2\tfrac{36}{5}\big] + \tfrac{6}{36}\log_2 6 = ${g(ent(dice))}$ bits.`,
                T`(b) $1000H = ${g(1000 * ent(dice))}$ bits, a floor a sum-by-sum code cannot quite reach.`,
                T`(c) One Huffman code gives the sums 5 to 10 3 bits each, 3, 4 and 11 4 bits, and 2 and 12 5 bits (ties can be broken other ways, with the same average). Its average is $${g(huffLen(dice))}$ bits per sum, under 3.5 and close to $H$. Coding pairs of sums or longer blocks would get closer still.`],
            changes: 'The code is asked as its expected length.',
            verify: () => { const c = Array(13).fill(0); for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) c[a + b]++; const ps = c.slice(2).map(v => v / 36), H = ps.reduce((s, p) => s + p * Math.log2(1 / p), 0);
                return [H, 1000 * H, avgLen(ps, hlens(ps))]; }}),
        Q('17', {title: 'Which of these is a Huffman code?', level: 2, text: T`For each code below over four symbols A–D, say whether it could have been produced by the Huffman algorithm for some set of probabilities, and if not, why not.
            (a) A = 0, B = 11, C = 101, D = 100. (b) A = 1, B = 01, C = 00, D = 010. (c) A = 00, B = 01, C = 110, D = 111.`,
            parts: [bchoice('(a)', ['a Huffman code', 'not prefix-free', 'prefix-free but not optimal'], 'a Huffman code'), bchoice('(b)', ['a Huffman code', 'not prefix-free', 'prefix-free but not optimal'], 'not prefix-free'), bchoice('(c)', ['a Huffman code', 'not prefix-free', 'prefix-free but not optimal'], 'prefix-free but not optimal')],
            hints: [T`A code can be decoded symbol by symbol only if no codeword is the start of another.`, T`A Huffman tree is full: every internal node has two children. Check the Kraft sum $\sum 2^{-\ell_i}$: a full tree makes it exactly 1.`],
            steps: [T`(a) No codeword starts another, and the lengths 1, 2, 3, 3 fill the tree: $\tfrac12 + \tfrac14 + \tfrac18 + \tfrac18 = 1$. It is the Huffman code for, say, probabilities 0.5, 0.25, 0.125, 0.125.`,
                T`(b) B = 01 is the start of D = 010, so 0101 could be BB or DA: not prefix-free, and not a Huffman code.`,
                T`(c) Prefix-free, but $\tfrac14 + \tfrac14 + \tfrac18 + \tfrac18 = \tfrac34$: the branch 10 is unused. Giving C and D the codewords 10 and 11 would be shorter for any probabilities, so Huffman never produces this code.`],
            verify: () => { const judge = code => { const cw = Object.values(code); if (cw.some((a, i) => cw.some((b, j) => i !== j && b.startsWith(a)))) return 'not prefix-free';
                    return Math.abs(sum(cw.map(c => 2 ** -c.length)) - 1) < 1e-12 ? 'a Huffman code' : 'prefix-free but not optimal'; };
                return [judge({A: '0', B: '11', C: '101', D: '100'}), judge({A: '1', B: '01', C: '00', D: '010'}), judge({A: '00', B: '01', C: '110', D: '111'})]; }}),
        Q('18', {title: 'Traffic on Storrow Drive', text: T`Alyssa P. Hacker finds that when the Red Sox are playing, traffic on Storrow Drive is HIGH with probability 0.999 and LOW with probability 0.001; when they are not playing, HIGH has probability 0.25 and LOW 0.75.
            (a) If the Red Sox are known to be playing, how many bits of information does “traffic is LOW” convey? (b) If they are known not to be playing, what is the entropy of the traffic level? (c) And if they are playing?`,
            parts: [bnum('(a) “LOW” during a game', Math.log2(1000), 'bits'), bnum('(b) Entropy, no game', H2(.25), 'bits'), bnum('(c) Entropy, game', H2(.001), 'bits')],
            printed: [9.966, .811, null],
            hints: [T`Information in an outcome of probability $p$: $\log_2(1/p)$.`, T`For two outcomes, $H = p\log_2\tfrac1p + (1 - p)\log_2\tfrac{1}{1 - p}$.`],
            steps: [T`(a) $\log_2(1/0.001) = ${g(Math.log2(1000))}$ bits: a big surprise.`,
                T`(b) $H = 0.25\log_2 4 + 0.75\log_2\tfrac43 = ${g(H2(.25))}$ bits.`,
                T`(c) $H = 0.999\log_2\tfrac{1}{0.999} + 0.001\log_2 1000 = ${g(H2(.001))}$ bits: during a game the traffic is almost certain, so on average you learn very little.`],
            changes: 'Part (c) is added.',
            verify: () => [-Math.log2(.001), ent([.25, .75]), ent([.999, .001])]}),
        Q('19', {title: 'Coding symbols in pairs', level: 3, minutes: '10–15 min', text: T`Four symbols have probabilities $p(A) = 1/3$, $p(B) = 1/2$, $p(C) = 1/12$ and $p(D) = 1/12$. Their entropy is 1.62581 bits, and the Huffman code A = 10, B = 0, C = 110, D = 111 averages 1.6667 bits per symbol.
            Now make a new alphabet of all 16 pairs of the original symbols, AA to DD, each pair’s probability being the product of its symbols’.
            (a) What are $p(BB)$ and $p(CD)$? (b) What is the entropy of the pair alphabet? (c) Build a Huffman code for the 16 pairs. What is its expected length per pair, and (d) per original symbol?`,
            parts: [bnum('(a) $p(BB)$', 1 / 4), bnum('(a) $p(CD)$', 1 / 144), bnum('(b) Entropy per pair', ent(p19pairs), 'bits'), bnum('(c) Huffman, per pair', huffLen(p19pairs), 'bits'), bnum('(d) Huffman, per symbol', huffLen(p19pairs) / 2, 'bits')],
            printed: [.25, .006944, 3.25163, 3.29167, null],
            hints: [T`Independent symbols: the entropy of a pair is twice the entropy of one symbol.`, T`For the code, the four smallest pairs are CC, CD, DC and DD at 1/144 each. Merge until one node is left; the average length is the sum of all the merged probabilities.`],
            steps: [T`(a) $p(BB) = \tfrac12 \cdot \tfrac12 = \tfrac14$; $p(CD) = \tfrac1{12} \cdot \tfrac1{12} = \tfrac1{144} = ${g(1 / 144)}$.`,
                T`(b) $H_2 = 2 \times 1.62581 = ${g(ent(p19pairs), 6)}$ bits per pair: pairing does not change the information.`,
                T`(c) The Huffman code gives BB 2 bits; AA, AB and BA 3; BC, BD and CB 4; AC, AD, CA, DA and DB 5; and CC, CD, DC and DD 7. Its average is $${g(huffLen(p19pairs), 6)}$ bits per pair,`,
                T`(d) or $${g(huffLen(p19pairs) / 2)}$ bits per symbol, a little below the single-symbol 1.6667 and closer to $H$. Longer blocks would close the gap further.`],
            changes: 'The listing of all 16 pairs is asked for two of them; the code is asked as its expected length.',
            verify: () => { const pairs = []; for (const a of p19) for (const b of p19) pairs.push(a * b); const L = hlens(pairs), per = avgLen(pairs, L);
                return [pairs[5], pairs[11], pairs.reduce((s, p) => s + p * Math.log2(1 / p), 0), per, per / 2]; }}),
    ]);

    /* ---------------- Tutorial 2: error-correcting codes ---------------- */
    Object.assign(BOOKS.mit602.figures, {
        't2-8': F(440, 157, 'Top: the layout of a rectangular code, three rows of data bits D1–D3, D4–D6 and D7–D9, each followed by its row parity bit R1, R2 or R3, and a bottom row of column parity bits C1, C2 and C3. Below, five received blocks in the same layout, read row by row (three data bits, then R): block 1: 1110, 1100, 0110, column bits 011; block 2: 0010, 0111, 0110, 001; block 3: 1100, 1001, 0010, 001; block 4: 1010, 1001, 1100, 111; block 5: 1110, 1111, 1000, 001.', TU(2, 8)),
        't2-10a': F(440, 232, 'Left: the state diagram of the encoder with G0 = 111 and G1 = 110, states 00, 01, 10 and 11 (x[n−1]x[n−2]), starting at 00, with arcs labelled input/parity: 00 to 00 on 0/00 and to 10 on 1/11; 01 to 00 on 0/10 and to 10 on 1/01; 10 to 01 on 0/11 and to 11 on 1/00; 11 to 01 on 0/01 and to 11 on 1/10. Right: one step of the trellis, with path metrics 1, 0, 2 and 3 for states 00, 01, 10 and 11 and question marks for the next step; the received parity voltages are 0.6 and 0.4.', TU(2, 10)),
        't2-10e': F(440, 198, 'A Viterbi trellis for the same code over six time steps, with received parity bits 01, 01, 00, 01, 01 and 11. Path metrics, for states 00, 01, 10 and 11: start 0, ∞, ∞, ∞; after step 1: 1, ∞, 1, ∞; step 2: 2, 2, 2, 2; step 3: 2, 3, 3, 2; step 4: 3, 2, 3, 4; step 5: 4, 2, 2, 4; step 6: 5, 2, 4, 4.', TU(2, 10)),
        't2-13': F(440, 177, 'A Viterbi trellis for the code with G0 = 101 and G1 = 110, received bits 10, 01, 11, 00, 01, 10 and 11 at times 1 to 7, and arcs labelled with their expected parity bits: from 00, 00 to 00 and 11 to 10; from 01, 10 to 00 and 01 to 10; from 10, 01 to 01 and 10 to 11; from 11, 11 to 01 and 00 to 11. Path metrics for states 00, 01, 10 and 11: start 0, ∞, ∞, ∞; after time 1: 1, ∞, 1, ∞; time 2: 2, 1, 2, 3; time 3: 2, 3, 2, 3; time 4: 2, 3, 4, 3; time 5: 3, 4, 3, 4. The boxes for times 6 and 7 are empty.', TU(2, 13)),
    });
    const nkd = cws => ({n: cws[0].length, k: Math.log2(cws.length), d: minDist(cws)});
    /* Single-error correction needs n + 1 ≤ 2^(n−k): the smallest n for k data bits. */
    const hamN = k => { let n = k + 1; while (n + 1 > 2 ** (n - k)) n++; return n; };
    /* The rectangular-code decision: the bit to correct, 'no' or 'M', from the mismatched rows and columns. */
    const rectFix = (rowBad, colBad, dName, rName, cName) => { const r = rowBad.flatMap((b, i) => b ? [i] : []), c = colBad.flatMap((b, i) => b ? [i] : []);
        if (!r.length && !c.length) return 'no'; if (r.length === 1 && c.length === 1) return dName(r[0], c[0]); if (r.length === 1 && !c.length) return rName(r[0]); if (c.length === 1 && !r.length) return cName(c[0]); return 'M'; };
    const ex8 = [[[1, 1, 1, 1], [1, 1, 0, 0], [0, 1, 1, 0], [0, 1, 1]], [[0, 0, 1, 0], [0, 1, 1, 1], [0, 1, 1, 0], [0, 0, 1]], [[1, 1, 0, 0], [1, 0, 0, 1], [0, 0, 1, 0], [0, 0, 1]], [[1, 0, 1, 0], [1, 0, 0, 1], [1, 1, 0, 0], [1, 1, 1]], [[1, 1, 1, 0], [1, 1, 1, 1], [1, 0, 0, 0], [0, 0, 1]]];
    const ex8fix = b => rectFix(b.slice(0, 3).map(r => (r[0] ^ r[1] ^ r[2] ^ r[3]) === 1), [0, 1, 2].map(j => (b[0][j] ^ b[1][j] ^ b[2][j] ^ b[3][j]) === 1), (i, j) => `D${3 * i + j + 1}`, i => `R${i + 1}`, j => `C${j + 1}`);
    const d7 = '010100100110001', m7 = ['00011010', '00111010', '11011010', '10011010'];
    /* The 3 × 5 code of problem 7: row parities P0–P2, then column parities P3–P7. */
    const par7 = d => { const b = [...d].map(Number), row = [0, 1, 2].map(i => b.slice(5 * i, 5 * i + 5).reduce((s, v) => s ^ v, 0)), col = [0, 1, 2, 3, 4].map(j => b[j] ^ b[5 + j] ^ b[10 + j]); return [...row, ...col]; };
    const fix7 = p => { const q = par7(d7), got = [...p].map(Number); return rectFix([0, 1, 2].map(i => got[i] !== q[i]), [0, 1, 2, 3, 4].map(j => got[3 + j] !== q[3 + j]), (i, j) => `D${5 * i + j}`, i => `P${i}`, j => `P${3 + j}`); };
    const vit10 = viterbi(['111', '110'], ['01', '01', '00', '01', '01', '11']), vit13 = viterbi(['101', '110'], ['10', '01', '11', '00', '01', '10', '11']);
    const fig10e = [[0, Infinity, Infinity, Infinity], [1, Infinity, 1, Infinity], [2, 2, 2, 2], [2, 3, 3, 2], [3, 2, 3, 4], [4, 2, 2, 4], [5, 2, 4, 4]]; // as printed in the figure
    const fig13 = [[0, Infinity, Infinity, Infinity], [1, Infinity, 1, Infinity], [2, 1, 2, 3], [2, 3, 2, 3], [2, 3, 4, 3], [3, 4, 3, 4]];
    const errTimes = (gens, msg, rx) => { const tx = cenc(gens, msg); return rx.flatMap((r, t) => r !== tx.slice(2 * t, 2 * t + 2) ? [String(t + 1)] : []); };
    const step10 = (pm, bm) => { const into = [[0, '00', 1, '10'], [2, '11', 3, '01'], [0, '11', 1, '01'], [2, '00', 3, '10']]; return into.map(([a, ea, b, eb]) => Math.min(pm[a] + bm(ea), pm[b] + bm(eb))); };
    chapter('mit602', {slug: 't2', title: 'Tutorial 2: Error-correcting codes', short: 'Tutorial 2', word: 'problem', url: url('tutor02'), topic: 'modulation', level: 2, from: FROM, minutes: '10–15 min',
        prereq: T`An $(n, k, d)$ block code sends $k$ message bits in $n$-bit codewords at least $d$ apart in Hamming distance; it detects $d - 1$ errors and corrects $\lfloor (d - 1)/2\rfloor$. A convolutional code sends $r$ parity bits per message bit, each the mod-2 sum of bits picked by a generator from the last $k$ message bits; the Viterbi decoder keeps the smallest path metric into each state.`,
        idea: 'Redundancy that repairs errors: Hamming distance, parity and syndromes, rectangular codes, and convolutional codes decoded with the Viterbi algorithm.'}, [
        Q('1', {title: 'Naming two block codes', level: 1, minutes: '5–10 min', text: T`For each set of codewords, give the codeword length $n$, the number of message bits $k$ each codeword carries, the minimum Hamming distance $d$ between codewords, and the code rate $k/n$.
            (a) {111, 100, 001, 010}. (b) {00000, 01111, 10100, 11011}.`,
            parts: [bnum('(a) $k$', 2), bnum('(a) $d$', 2), bnum('(a) Rate', 2 / 3), bnum('(b) $n$', 5), bnum('(b) $k$', 2), bnum('(b) $d$', 2), bnum('(b) Rate', 2 / 5)],
            hints: [T`Four codewords carry $\log_2 4 = 2$ message bits.`, T`Compare every pair of codewords and count the places where they differ; $d$ is the smallest count.`],
            steps: [T`(a) $n = 3$ and four codewords give $k = 2$. Every pair differs in exactly 2 places (each codeword has odd weight), so $d = 2$; rate $2/3$. It detects single errors but cannot correct them.`,
                T`(b) $n = 5$, $k = 2$. The distances are 4, 2, 4, 2, 4 and 2 (for example 00000 to 10100 is 2), so $d = 2$; rate $2/5 = 0.4$. More bits than (a), but no better at correcting.`],
            verify: () => { const a = nkd(['111', '100', '001', '010']), b = nkd(['00000', '01111', '10100', '11011']); return [a.k, a.d, a.k / a.n, b.n, b.k, b.d, b.k / b.n]; }}),
        Q('2', {title: 'How many parity bits a single-error code needs', word: 'problems', say: '2, 3 and 6', text: T`(a) A company wants an $(n, 20, 3)$ code: 20-bit data blocks with single-error correction. What is the smallest $n$ that can work? (b) Another company wants a $(20, 16)$ linear code that corrects single errors. Can it succeed?
            (c) The registrar wants to code the four class years so that single errors are corrected. What is the shortest codeword length that allows it, and (d) what is the code rate?`,
            parts: [bnum('(a) Smallest $n$', hamN(20)), bchoice('(b) A (20, 16) single-error code', ['is possible', 'is impossible'], 'is impossible'), bnum('(c) Shortest codeword', 5, 'bits'), bnum('(d) Rate', 2 / 5)],
            printed: [25, null, 5, null],
            hints: [T`The $n - k$ parity bits give $2^{n - k}$ syndromes, which must name each of the $n$ single-bit errors plus “no error”: $n + 1 \le 2^{n - k}$.`, T`For (c) you need 4 codewords pairwise at least 3 apart. Try $n = 4$: after 0000, how many words have weight 3 or more, and how far apart are they?`],
            steps: [T`(a) $n = 24$: $25 \le 2^4 = 16$ fails. $n = 25$: $26 \le 2^5 = 32$ holds. So $n = 25$: five parity bits.`,
                T`(b) $21 \le 2^4 = 16$ fails: four parity bits have only 16 syndromes for 21 cases. It cannot succeed.`,
                T`(c) With $n = 4$, the words at distance ≥ 3 from 0000 are 0111, 1011, 1101, 1110 and 1111, and any two of them are within distance 2: only two codewords fit. With $n = 5$, 00000, 00111, 11011 and 11100 are all at least 3 apart, so 5 bits work.`,
                T`(d) $k = 2$ in $n = 5$: rate $2/5 = 0.4$.`],
            changes: 'Problem 3’s code is asked as its length and rate; problem 6 is part (b).',
            verify: () => { let n3 = 1; const fits = n => { const w = [...Array(2 ** n).keys()], best = (set, from) => { if (set.length === 4) return true; for (let i = from; i < w.length; i++) if (set.every(c => popc(c ^ w[i]) >= 3) && best([...set, w[i]], i + 1)) return true; return false; }; return best([0], 1); };
                while (!fits(n3)) n3++; let n = 21; while (n + 1 > 2 ** (n - 20)) n++; return [n, 20 + 1 <= 2 ** (20 - 16) ? 'is possible' : 'is impossible', n3, 2 / n3]; }}),
        Q('5', {title: 'A pairwise parity code', text: T`A block code has three data bits D1, D2, D3 and three parity bits $P_1 = D_1 \oplus D_2$, $P_2 = D_2 \oplus D_3$ and $P_3 = D_3 \oplus D_1$.
            (a) What are $n$, $k$ and $d$? (b) The receiver computes the syndrome bits $E_1 = D_1 \oplus D_2 \oplus P_1$, $E_2 = D_2 \oplus D_3 \oplus P_2$ and $E_3 = D_3 \oplus D_1 \oplus P_3$ and decodes by maximum likelihood. For each syndrome $E_1E_2E_3$ below, say what it believes happened: give the bit it corrects (such as D2 or P3), “none” for no error, or “M” for multiple errors.`,
            parts: [bnum('(a) $n$', 6), bnum('(a) $k$', 3), bnum('(a) $d$', 3), btext('(b) 000', ['none', 'no', 'no error', 'no errors'], 'none'), btext('(b) 010', 'P2'), btext('(b) 101', 'D1'), btext('(b) 111', ['M', 'multiple', 'multiple errors'], 'M')],
            hints: [T`List the 8 codewords, D1 D2 D3 P1 P2 P3: 000000, 001011, 010110, … For a linear code, $d$ is the smallest weight of a nonzero codeword.`, T`A parity bit appears in one syndrome equation, a data bit in two. Which single error flips only $E_2$? Which flips $E_1$ and $E_3$?`],
            steps: [T`(a) $n = 6$, $k = 3$. The codewords are 000000, 001011, 010110, 011101, 100101, 101110, 110011 and 111000; the lightest nonzero ones have weight 3, so $d = 3$: single errors are corrected.`,
                T`(b) 000: no error. 010: only $E_2$ fails, and the only bit in $E_2$ alone is P2. 101: $E_1$ and $E_3$ fail, and D1 is the bit they share.`,
                T`111: every single error flips one or two syndrome bits, never three, so at least two bits are wrong: M.`],
            verify: () => { const enc = d => { const [a, b, c] = d; return [a, b, c, a ^ b, b ^ c, c ^ a]; }, cws = [...Array(8).keys()].map(x => enc([(x >> 2) & 1, (x >> 1) & 1, x & 1]).join(''));
                const names = ['D1', 'D2', 'D3', 'P1', 'P2', 'P3'], syn = w => [w[0] ^ w[1] ^ w[3], w[1] ^ w[2] ^ w[4], w[2] ^ w[0] ^ w[5]].join(''), table = {[syn([0, 0, 0, 0, 0, 0])]: 'none'};
                names.forEach((nm, i) => { const w = [0, 0, 0, 0, 0, 0]; w[i] = 1; table[syn(w)] = nm; });
                const want = {'000': 'none', '010': 'P2', '101': 'D1', '111': 'M'}, got = s => table[s] || 'M';
                return [6, Math.log2(cws.length), minDist(cws), ...Object.keys(want).map(s => got(s) === want[s] ? null : got(s))]; }}),
        Q('7', {title: 'A 3 × 5 rectangular code', text: T`Fifteen data bits are arranged in three rows of five: D0–D4, D5–D9 and D10–D14. Each row gets an even-parity bit (P0, P1, P2) and each column one (P3 to P7, for the columns starting D0 to D4). The codeword is sent as D0 D1 … D14 P0 P1 … P7.
            (a) What are $n$, $k$ and $d$? (b) The data are 01010 01001 10001. Find P0 to P7.
            (c) The same data bits arrive four times, each time with different parity bits: M1 with 00011010, M2 with 00111010, M3 with 11011010 and M4 with 10011010 for P0–P7. For each, give the bit the receiver should correct (such as D3 or P5), “none”, or “M” for an uncorrectable multiple error.`,
            parts: [bnum('(a) $n$', 23), bnum('(a) $k$', 15), bnum('(a) $d$', 3), bbits('(b) P0–P7', par7(d7).join(''), 'e.g. 01100101'), btext('(c) M1', 'P4'), btext('(c) M2', 'D11'), btext('(c) M3', ['M', 'multiple', 'multiple errors'], 'M'), btext('(c) M4', 'D1')],
            hints: [T`Recompute the eight parity bits from the received data and compare. A single bad row and a single bad column point at one data bit; a single bad parity check alone points at that parity bit.`, T`Changing one data bit changes its row and its column parity, so two data words differ in at least 3 places.`],
            steps: [T`(a) $n = 15 + 3 + 5 = 23$, $k = 15$, $d = 3$.`,
                T`(b) Rows: $0{+}1{+}0{+}1{+}0 = 0$, $0{+}1{+}0{+}0{+}1 = 0$, $1{+}0{+}0{+}0{+}1 = 0$. Columns: 1, 0, 0, 1, 0. So P0–P7 = 000 10010.`,
                T`(c) M1: only P4 disagrees (received 1, should be 0) — the error is P4 itself. M2: P2 and P4 disagree: row 3 and column 2 meet at D11.`,
                T`M3: P0, P1 and P4 disagree: two rows and a column, more than a single error can explain — M. M4: P0 and P4 disagree: row 1 and column 2 meet at D1.`],
            verify: () => { const G = [...Array(15).keys()].map(i => { const d = Array(15).fill('0'); d[i] = '1'; return d.join('') + par7(d.join('')).join(''); }); let dmin = 99; // a linear code: d is the lightest nonzero codeword
                for (let x = 1; x < 2 ** 15; x++) { let w = 0; const cw = Array(23).fill(0); for (let i = 0; i < 15; i++) if ((x >> i) & 1) for (let j = 0; j < 23; j++) cw[j] ^= Number(G[i][j]); for (const v of cw) w += v; dmin = Math.min(dmin, w); }
                const want = ['P4', 'D11', 'M', 'D1'], got = m7.map(fix7); return [G[0].length, 15, dmin, par7(d7).join(''), ...got.map((v, i) => v === want[i] ? null : v)]; }}),
        Q('8', {title: 'Five received rectangular blocks', level: 1, minutes: '5–10 min', figs: ['t2-8'], text: T`The figure shows a rectangular single-error-correcting code: 9 data bits D1–D9 in three rows, a row parity bit R1–R3 for each row and a column parity bit C1–C3 for each column, all even parity. For each of the five received blocks below it, give the bit the receiver must correct (such as D7 or R1), “no” if there are no errors, or “M” for an uncorrectable multi-bit error.`,
            parts: [btext('Block 1', 'C3'), btext('Block 2', ['M', 'multiple'], 'M'), btext('Block 3', 'D8'), btext('Block 4', ['no', 'none', 'no errors'], 'no'), btext('Block 5', ['M', 'multiple'], 'M')],
            hints: [T`For each row, add the three data bits and R mod 2; for each column, the three data bits and C. A 1 marks a failed check.`, T`One failed row and one failed column: the data bit where they cross. One failed check alone: that parity bit. Anything else: M.`],
            steps: [T`Block 1: all rows pass; columns 1 and 2 pass but column 3 sums to 1. Only C3 is wrong.`,
                T`Block 2: rows 1 and 2 fail, every column passes — two errors, M. Block 3: row 3 and column 2 fail, so D8 is wrong.`,
                T`Block 4: every row and column passes: no error. Block 5: rows 1 and 3 and columns 1 and 3 fail: M.`],
            verify: () => { const want = ['C3', 'M', 'D8', 'no', 'M']; return ex8.map((b, i) => ex8fix(b) === want[i] ? null : ex8fix(b)); }}),
        Q('9', {title: 'Comparing two convolutional codes', level: 1, minutes: '5–10 min', text: T`Two convolutional codes have generators Scheme I: $G_0 = 1101$, $G_1 = 1110$ and Scheme II: $G_0 = 110101$, $G_1 = 111011$. A generator 1101 means the parity bit for message bit $n$ is $(x[n] + x[n-1] + x[n-3]) \bmod 2$.
            (a) What is the code rate of Scheme I? (b) What are the constraint lengths of Schemes I and II? (c) How many states has each code’s state diagram? (d) Which should give the lower bit-error rate? (e) Alyssa adds a third generator $G_2 = 1001$ to Scheme I. What is her code’s rate?`,
            parts: [bnum('(a) Rate of Scheme I', 1 / 2), bnum('(b) $k$, Scheme I', 4), bnum('(b) $k$, Scheme II', 6), bnum('(c) States, Scheme I', 8), bnum('(c) States, Scheme II', 32), bchoice('(d) Lower bit-error rate', ['Scheme I', 'Scheme II'], 'Scheme II'), bnum('(e) Alyssa’s rate', 1 / 3)],
            hints: [T`The rate is 1 over the number of generators; the constraint length is how many message bits each parity bit looks at, the length of the generator.`, T`The state is the last $k - 1$ message bits: $2^{k-1}$ states.`],
            steps: [T`(a) Two parity bits per message bit: $r = 1/2$ (Scheme II too).`,
                T`(b)–(c) Scheme I: $k = 4$, $2^3 = 8$ states. Scheme II: $k = 6$, $2^5 = 32$ states.`,
                T`(d) At the same rate, Scheme II spreads each message bit over 6 parity groups instead of 4, so errors must cluster more to fool it: lower bit-error rate, at four times the decoding work.`,
                T`(e) Three parity bits per message bit: $r = 1/3$, still $k = 4$. More redundancy makes it stronger than Scheme I.`],
            verify: () => { const I = ['1101', '1110'], II = ['110101', '111011']; return [1 / I.length, I[0].length, II[0].length, 2 ** (I[0].length - 1), 2 ** (II[0].length - 1), II[0].length > I[0].length ? 'Scheme II' : 'Scheme I', 1 / [...I, '1001'].length]; }}),
        Q('10', {title: 'One Viterbi step, hard and soft', level: 3, minutes: '15–20 min', figs: ['t2-10a'], text: T`A convolutional code has generators $G_0 = 111$ and $G_1 = 110$; the figure shows its state diagram and one step of the decoding trellis. Before the step the path metrics of states 00, 01, 10 and 11 are 1, 0, 2 and 3, and the parity voltages received are 0.6 V and 0.4 V (0 V and 1 V stand for 0 and 1).
            (a) Fill in the new path metrics using a hard branch metric: the Hamming distance after digitizing at 0.5 V. (b) Fill them in using a soft metric: the squared Euclidean distance between the expected and received voltages. (c) What does the encoder send for a message starting 01011?`,
            parts: [bnum('(a) Hard, state 00', 0), bnum('(a) Hard, state 01', 3), bnum('(a) Hard, state 10', 2), bnum('(a) Hard, state 11', 3), bnum('(b) Soft, state 00', .32), bnum('(b) Soft, state 01', 2.52), bnum('(b) Soft, state 10', .72), bnum('(b) Soft, state 11', 2.52), bbits('(c) Encoder output', '0011110100', 'e.g. 0011…')],
            hints: [T`Each new state has two incoming arcs. New metric $=$ the smaller of (old metric of the source state + branch metric of the arc). The arcs into 00 come from 00 (parity 00) and 01 (parity 10).`, T`Hard: 0.6 V and 0.4 V become 10. Soft: for expected 11, $(1 - 0.6)^2 + (1 - 0.4)^2 = 0.52$.`],
            steps: [T`(a) Received 10. State 00: $\min(1 + 1, 0 + 0) = 0$. State 01 (from 10 with 11, from 11 with 01): $\min(2 + 1, 3 + 2) = 3$. State 10 (from 00 with 11, from 01 with 01): $\min(1 + 1, 0 + 2) = 2$. State 11 (from 10 with 00, from 11 with 10): $\min(2 + 1, 3 + 0) = 3$.`,
                T`(b) Soft branch metrics: 00 → 0.52, 10 → 0.32, 11 → 0.52, 01 → 0.72. State 00: $\min(1.52, 0.32) = 0.32$; 01: $\min(2.52, 3.72) = 2.52$; 10: $\min(1.52, 0.72) = 0.72$; 11: $\min(2.52, 3.32) = 2.52$. Same ordering as the hard metric, but the ties into 10 and 11 are now broken.`,
                T`(c) From state 00: 0 → 00, 1 → 11 (to 10), 0 → 11 (to 01), 1 → 01 (to 10), 1 → 00 (to 11): 00 11 11 01 00.`],
            verify: () => { const pm = [1, 0, 2, 3], ham = e => (e[0] !== '1') + (e[1] !== '0'), soft = e => (Number(e[0]) - .6) ** 2 + (Number(e[1]) - .4) ** 2, s = step10(pm, soft);
                const hv = viterbi(['111', '110'], ['10'], pm).pms[1], sv = viterbi(['111', '110'], [[.6, .4]], pm).pms[1];
                if (step10(pm, ham).some((v, i) => v !== hv[i]) || s.some((v, i) => Math.abs(v - sv[i]) > 1e-9)) return [];
                return [...hv, ...sv, cenc(['111', '110'], '01011')]; }}),
        Q('10e', {title: 'Reading a finished trellis', say: '10(E)–(G)', figs: ['t2-10e'], text: T`The same code ($G_0 = 111$, $G_1 = 110$) is decoded over six time steps; the figure shows the trellis with every path metric filled in, and the bits received at each step above it.
            (a) After step 6, which state is the transmitter most likely in? (b) What is the most likely message (six bits)? (c) At which time steps did the receiver detect errors?`,
            parts: [bchoice('(a) Most likely state', ['00', '01', '10', '11'], '01'), bbits('(b) Message', vit10.msg, 'e.g. 001101'), {...bset('(c) Time steps with errors', ['1', '2']), hint: 'e.g. 3 5'}],
            hints: [T`The most likely final state has the smallest path metric. Trace back: at each step, choose the predecessor whose metric plus branch metric gives the box’s value.`, T`Each state’s top bit is the latest message bit. Errors sit where the metric rises along the chosen path.`],
            steps: [T`(a) After step 6 the metrics are 5, 2, 4, 4: state 01, with 2 errors.`,
                T`(b) Tracing back: 01 ← 10 ← 01 ← 11 ← 10 ← 00 ← 00. The top bits of the states after each step, 0 1 1 0 1 0, are the message 011010.`,
                T`(c) Along the path the metric goes 0, 1, 2, 2, 2, 2, 2: it rises at steps 1 and 2 (the encoder sent 00 and 11 there, but 01 and 01 arrived).`],
            changes: 'The figure’s metric at state 01 after step 5 is printed 2; the branch metrics give 4 (from 10 with 11 against 01, or 11 with 01). The answers are unaffected.',
            verify: () => { const v = vit10; if (v.pms.some((col, t) => col.some((x, s) => x !== fig10e[t][s] && !(t === 5 && s === 1)))) return [];
                const st = v.best.toString(2).padStart(2, '0'), e = errTimes(['111', '110'], v.msg, ['01', '01', '00', '01', '01', '11']); return [st, v.msg, e.join() === '1,2' ? null : e.join()]; }}),
        Q('11', {title: 'A rate-1/3 code and its decoder', level: 3, minutes: '10–15 min', text: T`A convolutional code has the three generators 1011, 1101 and 1111.
            (a) What are its constraint length, its rate, its number of states, and the number of parity bits on each trellis branch?
            A 10 000-bit message is coded and sent over a noisy channel; at the end of Viterbi decoding, state 010 has the lowest path metric, 621. (b) How many errors were probably corrected? (c) If the decoded message has no errors left, about how many errors would the message have had if it had been sent without coding? (d) How many of the message’s last bits does the final state reveal?
            (e) A branch expects parity 000; 0 V and 1 V stand for 0 and 1, with a 0.5 V threshold. Which received triple matches it better with hard decisions, (0, 0.501, 0.501) V or (0, 0, 0.9) V, and which with soft decisions?`,
            parts: [bnum('(a) Constraint length', 4), bnum('(a) Rate', 1 / 3), bnum('(a) States', 8), bnum('(a) Parity bits per branch', 3), bnum('(b) Errors corrected', 621), bnum('(c) Errors without coding', 207), bnum('(d) Bits revealed', 3), bchoice('(e) Hard decisions', ['(0, 0.501, 0.501)', '(0, 0, 0.9)'], '(0, 0, 0.9)'), bchoice('(e) Soft decisions', ['(0, 0.501, 0.501)', '(0, 0, 0.9)'], '(0, 0.501, 0.501)')],
            printed: [4, null, 8, 3, 621, 207, 3, null, null],
            hints: [T`The path metric of the survivor counts the received bits that disagree with its parity: the errors the decoder corrected.`, T`30 000 coded bits carried 621 errors; uncoded, 10 000 bits on the same channel would see a third as many. Soft metric: sum of squared voltage differences.`],
            steps: [T`(a) $k = 4$, $r = 1/3$, $2^3 = 8$ states, 3 parity bits per branch (two branches in and two out of each state).`,
                T`(b) The final metric, 621, is the number of received bits that disagree with the decoded path: 621 corrected errors. (Errors left uncorrected cannot be counted without the original message.)`,
                T`(c) The channel flipped about $621/30\,000 = 2.07\%$ of bits, so 10 000 uncoded bits would have about 207 errors.`,
                T`(d) The state is the last $k - 1 = 3$ message bits: the message ends 010 (last bit 0, the one before it 1). Earlier bits need the traceback.`,
                T`(e) Hard: (0, 0.501, 0.501) → 011, distance 2; (0, 0, 0.9) → 001, distance 1, so hard decisions prefer (0, 0, 0.9). Soft: $0.501^2 + 0.501^2 = 0.502$ against $0.9^2 = 0.81$, so soft decisions prefer (0, 0.501, 0.501): it sees that 0.501 is barely a 1.`],
            verify: () => { const gens = ['1011', '1101', '1111'], a = [0, .501, .501], b = [0, 0, .9], hard = v => v.filter(x => x > .5).length, soft = v => sum(v.map(x => x * x));
                return [gens[0].length, 1 / gens.length, 2 ** (gens[0].length - 1), gens.length, 621, Math.round(621 / gens.length), gens[0].length - 1, hard(a) < hard(b) ? '(0, 0.501, 0.501)' : '(0, 0, 0.9)', soft(a) < soft(b) ? '(0, 0.501, 0.501)' : '(0, 0, 0.9)']; }}),
        Q('13', {title: 'Finishing a Viterbi trellis', level: 3, minutes: '15–20 min', figs: ['t2-13'], text: T`A convolutional code has generators $G_0 = 101$ and $G_1 = 110$; the state is $x[n-1]x[n-2]$. The figure shows its decoding trellis with the path metrics up to time 5 and the bits received at times 1 to 7.
            (a) What are the code’s rate and constraint length? (b) Fill in the metrics for times 6 and 7. What are the four metrics at time 7, for states 00, 01, 10 and 11? (c) What is the most likely final state, and how many errors lie along its path? (d) What is the decoded message (seven bits), and (e) at which times did the errors occur?`,
            parts: [bnum('(a) Rate', 1 / 2), bnum('(a) Constraint length', 3), ...[0, 1, 2, 3].map(s => bnum(`(b) Time 7, state ${s.toString(2).padStart(2, '0')}`, vit13.pms[7][s])), bchoice('(c) Final state', ['00', '01', '10', '11'], '01'), bnum('(c) Errors', 3), bbits('(d) Message', vit13.msg, 'e.g. 0110100'), {...bset('(e) Times with errors', ['1', '3', '5']), hint: 'e.g. 2 6'}],
            printed: [.5, 3, null, null, null, null, null, 3, null, null],
            hints: [T`Time 6 receives 10. Into 00: from 00 (expects 00) and from 01 (expects 10). Into 01: from 10 (01) and 11 (11). Into 10: from 00 (11) and 01 (01). Into 11: from 10 (10) and 11 (00).`, T`Time 6 gives 4, 5, 4, 3. Then do the same with 11 received at time 7, and trace back from the smallest.`],
            steps: [T`(a) Two parity bits per message bit: $r = 1/2$; each parity bit uses $x[n]$ to $x[n-2]$: $k = 3$.`,
                T`(b) Time 6 (received 10): 00 $= \min(3 + 1, 4 + 0) = 4$; 01 $= \min(3 + 2, 4 + 1) = 5$; 10 $= \min(3 + 1, 4 + 2) = 4$; 11 $= \min(3 + 0, 4 + 1) = 3$. Time 7 (received 11): 00 $= \min(4 + 2, 5 + 1) = 6$; 01 $= \min(4 + 1, 3 + 0) = 3$; 10 $= \min(4 + 0, 5 + 1) = 4$; 11 $= \min(4 + 1, 3 + 2) = 5$.`,
                T`(c) The smallest metric is 3, at state 01: three errors along its path.`,
                T`(d) Tracing back: 00 → 10 → 01 → 00 → 00 → 10 → 11 → 01. The top bit of each state after the start gives 1000110.`,
                T`(e) Re-encoding 1000110 gives 11 01 10 00 11 10 11; against the received 10 01 11 00 01 10 11 it differs at times 1, 3 and 5.`],
            changes: 'The state diagram (B) is left out; the metrics at time 6 are in the steps.',
            verify: () => { const v = vit13; if (fig13.some((col, t) => col.some((x, s) => x !== v.pms[t][s]))) return [];
                const e = errTimes(['101', '110'], v.msg, ['10', '01', '11', '00', '01', '10', '11']); return [1 / 2, 3, ...v.pms[7], v.best.toString(2).padStart(2, '0'), Math.min(...v.pms[7]), v.msg, e.join() === '1,3,5' ? null : e.join()]; }}),
    ]);

    /* ---------------- Tutorial 3: noise and bit errors ---------------- */
    Object.assign(BOOKS.mit602.figures, {
        't3-2a': F(383, 320, 'The PDF of the channel noise H, plotted against volts from −1 to 1: a triangle that rises in a straight line from zero at −0.5 V to its peak H(0) at 0 V, then falls in a straight line to zero at 1 V.', TU(3, 2)),
        't3-2b': F(390, 333, 'The PDF of the message signal M: two impulses, one of height Q at −0.5 V and one of height P at 0.5 V, the first drawn three times as tall.', TU(3, 2)),
    });
    const sig1 = bis(s => .5 * erfc(1 / (Math.sqrt(8) * s)) - .2, .05, 5); // P(noise > 0.5 V) = 1/5
    const ber1 = (th, s, p1 = .5) => (1 - p1) * tailG(th, s) + p1 * tailG(1 - th, s); // 0 V and 1 V sent, threshold th
    /* Problem 2: the noise PDF, a triangle from −0.5 to 1 V peaking at 0. */
    const hTri = x => x <= -.5 || x >= 1 ? 0 : x < 0 ? (x + .5) / .5 * (4 / 3) : (1 - x) * (4 / 3);
    const ber2 = th => .75 * simpson(x => hTri(x + .5), th, 1.5, 6000) + .25 * simpson(x => hTri(x - .5), -1, th, 6000); // a 0 sent as −0.5 V read above th, a 1 sent as 0.5 V read below
    const bass = (() => { const A = 1, s = .5, N0 = 2 * s * s, e3 = .5 * erfc(A / Math.sqrt(N0)), e1 = erfc(A / Math.sqrt(N0)); return {A, s, N0, P: (9 + 1 + 1 + 9) / 4 * A * A, e3, e1, ser: (2 * e3 + 2 * e1) / 4}; })();
    chapter('mit602', {slug: 't3', title: 'Tutorial 3: Noise and bit errors', short: 'Tutorial 3', word: 'problem', url: url('tutor03'), topic: 'modulation', level: 2, from: FROM, minutes: '10–15 min',
        prereq: T`A received sample is the sent voltage plus noise; the receiver compares it with a threshold. For Gaussian noise of standard deviation $\sigma$, $P(\text{noise} > a) = \tfrac12\operatorname{erfc}\big(a/\sigma\sqrt2\big)$; with $N_0 = 2\sigma^2$ that is $\tfrac12\operatorname{erfc}(a/\sqrt{N_0})$. The bit-error rate weights each kind of error by how often that bit is sent.`,
        idea: 'Where bit errors come from: Gaussian and non-Gaussian noise, the choice of threshold, unequal priors, and a four-level signalling scheme.'}, [
        Q('1', {title: 'How much noise gives one error in five', text: T`A receiver samples $V$ + noise for a transmitted 1 and 0 + noise for a 0, where the noise is zero-mean Gaussian with standard deviation $\sigma$. Here $V = 1\,\text{V}$, zeros and ones are equally likely, and the receiver decides with a threshold of 0.5 V.
            (a) For what $\sigma$ is the bit-error rate 1/5? (b) If the threshold is moved to 0.6 V, must $\sigma$ increase, decrease or stay the same to keep the bit-error rate at 1/5? (c) And if the threshold stays at 0.5 V but the transmitter sends ones twice as often as zeros?`,
            parts: [bnum('(a) $\\sigma$', sig1, 'V'), bchoice('(b) Threshold at 0.6 V', ['increase', 'decrease', 'stay the same'], 'decrease'), bchoice('(c) Ones twice as likely', ['increase', 'decrease', 'stay the same'], 'stay the same')],
            printed: [.594, null, null],
            hints: [T`With the threshold midway, both kinds of error need the noise to exceed 0.5 V in one direction: $\text{BER} = \tfrac12\operatorname{erfc}\big(\tfrac{0.5}{\sigma\sqrt2}\big) = \tfrac12\operatorname{erfc}\big(\tfrac{1}{\sqrt8\,\sigma}\big)$.`, T`Moving the threshold trades a small gain on one side for a larger loss on the other, so the BER rises. With the midpoint threshold, both kinds of error are equally likely, so reweighting them changes nothing.`],
            steps: [T`(a) $\tfrac12\operatorname{erfc}\big(\tfrac{1}{\sqrt8\,\sigma}\big) = 0.2$ needs $\operatorname{erfc}(z) = 0.4$, so $z = 0.5951$ and $\sigma = \dfrac{1}{\sqrt8 \times 0.5951} = ${g(sig1, 3)}\,\text{V}$.`,
                T`(b) At 0.6 V, a 0 must be pushed 0.6 V to cause an error (less likely) but a 1 only 0.4 V (more likely). The Gaussian’s tail grows faster on the near side, so the BER at $\sigma = ${g(sig1, 3)}$ rises to $${g(ber1(.6, sig1), 3)}$. To get back to 0.2, $\sigma$ must decrease.`,
                T`(c) $\text{BER} = \tfrac13 P(\text{noise} > 0.5) + \tfrac23 P(\text{noise} < -0.5)$, and the two probabilities are equal, so the BER is unchanged: $\sigma$ stays the same.`],
            changes: 'The erfc expression (A) is used in the hints; V is 1 V throughout.',
            verify: () => { const s = bis(t => ber1(.5, t) - .2, .1, 3), dir = (th, p1) => { const b = ber1(th, s, p1); return Math.abs(b - .2) < 1e-6 ? 'stay the same' : b > .2 ? 'decrease' : 'increase'; }; return [s, dir(.6, .5), dir(.5, 2 / 3)]; }}),
        Q('2', {title: 'A triangular noise density', figs: ['t3-2a', 't3-2b'], text: T`A 0 is sent as −0.5 V and a 1 as +0.5 V over a channel that adds noise with the triangular PDF $H$ in the first figure: zero below −0.5 V and above 1 V, peaking at 0 V. It is not Gaussian.
            (a) What is $H(0)$, the peak of the PDF? (b) A 0 is sent three times as often as a 1; the second figure shows the PDF of the sent signal. What are $P$ and $Q$? (c) With a threshold of 0 V, what is the bit-error rate? (d) What threshold minimizes the bit-error rate, and (e) what is that smallest bit-error rate?`,
            parts: [bnum('(a) $H(0)$', 4 / 3, '1/V'), bnum('(b) $P$', .25), bnum('(b) $Q$', .75), bnum('(c) BER at 0 V', .125), bnum('(d) Best threshold', .3, 'V'), bnum('(e) Smallest BER', .05)],
            printed: [4 / 3, .25, .75, .125, .3, null],
            hints: [T`The triangle’s area must be 1: $\tfrac12 \times 1.5\,\text{V} \times H(0) = 1$. $P + Q = 1$ with $Q = 3P$.`, T`A 0 received as $-0.5 + n$ exceeds the threshold $x$ only if $n > x + 0.5$; a 1 is read below $x$ only if $n < x - 0.5$. Write the BER as $0.75\,P(\text{first}) + 0.25\,P(\text{second})$ and minimize. The best threshold is where the two weighted PDFs cross.`],
            steps: [T`(a) $H(0) = \dfrac{2}{1.5} = 4/3$ per volt. (b) $P = 0.25$, $Q = 0.75$.`,
                T`(c) At $x = 0$, a 1 is never misread (the noise never goes below −0.5 V). A 0 is misread when $n > 0.5\,\text{V}$: the triangle’s tail from 0.5 to 1 V has area $\tfrac12 \times 0.5 \times \tfrac23 = \tfrac16$, and zeros are sent 75% of the time: $\text{BER} = 0.75 \times \tfrac16 = 0.125$.`,
                T`(d) For $0 \le x \le 0.5$: $P(\text{0 misread}) = \tfrac23(0.5 - x)^2$ and $P(\text{1 misread}) = \tfrac43x^2$, so $\text{BER} = 0.5(0.5 - x)^2 + \tfrac13x^2$. Setting the derivative to zero, $-(0.5 - x) + \tfrac23x = 0$, gives $x = 0.3\,\text{V}$.`,
                T`(e) $\text{BER} = 0.5(0.2)^2 + \tfrac13(0.3)^2 = 0.02 + 0.03 = 0.05$, less than half the 0.125 at 0 V.`],
            changes: 'The smallest bit-error rate (e) is added.',
            verify: () => { const area = simpson(x => hTri(x) / hTri(0), -.5, 1, 6000); let best = 0, bb = Infinity; for (let i = 0; i <= 500; i++) { const x = -.5 + i / 500, b = ber2(x); if (b < bb) { bb = b; best = x; } }
                const P = 1 / 4; return [1 / area, P, 1 - P, ber2(0), best, bb]; }}),
        Q('3', {title: 'Four-level signalling', level: 3, minutes: '15–20 min', text: T`Ben Bitdiddle’s four-level scheme sends each pair of bits as one of the voltages $-3A$, $-A$, $+A$ or $+3A$, all equally likely. The channel adds zero-mean Gaussian noise of variance $\sigma^2$, with noise intensity $N_0 = 2\sigma^2$, and the receiver decides by thresholds at $-2A$, 0 and $+2A$. Take $A = 1\,\text{V}$ and $\sigma = 0.5\,\text{V}$.
            (a) The power of a symbol is the square of its voltage. What is the average power? (b) What is the probability of a symbol error when $+3A$ is sent, and (c) when $+A$ is sent? (d) Which symbol has the same error probability as $-3A$, and (e) which the same as $-A$? (f) What is the overall symbol error rate? (g) Taking the signal-to-noise ratio as the average power over $N_0$, what is it in dB?`,
            parts: [bnum('(a) Average power', bass.P, 'V²'), bnum('(b) $P(\\text{error} \\mid +3A)$', bass.e3), bnum('(c) $P(\\text{error} \\mid +A)$', bass.e1), bchoice('(d) Same as $-3A$', ['−A', '+A', '+3A'], '+3A'), bchoice('(e) Same as $-A$', ['−3A', '+A', '+3A'], '+A'), bnum('(f) Symbol error rate', bass.ser), bnum('(g) SNR', dB(bass.P / bass.N0), 'dB')],
            hints: [T`An outer symbol has one neighbour: $+3A$ is misread only if the noise pushes it below $2A$, a distance $A$. An inner symbol can be pushed out either side.`, T`$P(\text{noise} < -A) = \tfrac12\operatorname{erfc}(A/\sqrt{N_0})$. Average the four conditional error rates.`],
            steps: [T`(a) $P = \dfrac{9A^2 + A^2 + A^2 + 9A^2}{4} = 5A^2 = 5\,\text{V}^2$.`,
                T`(b) $P(\text{error} \mid +3A) = P(n < -A) = \tfrac12\operatorname{erfc}\big(A/\sqrt{N_0}\big) = \tfrac12\operatorname{erfc}(1/\sqrt{0.5}) = ${g(bass.e3)}$.`,
                T`(c) $+A$ fails if $n < -A$ or $n > A$: $\operatorname{erfc}\big(A/\sqrt{N_0}\big) = ${g(bass.e1)}$, twice the outer symbols’ rate.`,
                T`(d)–(e) By symmetry $-3A$ behaves like $+3A$ and $-A$ like $+A$.`,
                T`(f) $\text{SER} = \tfrac14\big[2 \times \tfrac12 + 2 \times 1\big]\operatorname{erfc}\big(A/\sqrt{N_0}\big) = \tfrac34\operatorname{erfc}\big(A/\sqrt{N_0}\big) = ${g(bass.ser)}$.`,
                T`(g) $\text{SNR} = 5A^2/N_0 = 5/0.5 = 10$, or 10 dB; then $\text{SER} = \tfrac34\operatorname{erfc}\big(\sqrt{\text{SNR}/5}\big)$.`],
            changes: 'Numbers (A = 1 V, σ = 0.5 V) are given so that the error rates are values; the course asks for expressions. Part (g) asks for the SNR that question 8 uses.',
            verify: () => { const {A, s} = bass, levels = [-3, -1, 1, 3].map(k => k * A), dec = r => r < -2 * A ? -3 * A : r < 0 ? -A : r < 2 * A ? A : 3 * A;
                const perr = v => { const lo = [-Infinity, -2 * A, 0, 2 * A][levels.indexOf(v)], hi = [-2 * A, 0, 2 * A, Infinity][levels.indexOf(v)]; return 1 - simpson(x => gpdf(x, v, s), Math.max(lo, v - 12 * s), Math.min(hi, v + 12 * s), 8000); };
                const e = levels.map(perr), same = (i, opts) => opts.find(o => Math.abs(e[i] - e[['−3A', '−A', '+A', '+3A'].indexOf(o)]) < 1e-9 && dec(levels[i]) === levels[i]);
                return [sum(levels.map(v => v * v)) / 4, e[3], e[2], same(0, ['−A', '+A', '+3A']), same(1, ['−3A', '+A', '+3A']), sum(e) / 4, 10 * Math.log10(sum(levels.map(v => v * v)) / 4 / (2 * s * s))]; }}),
    ]);

    /* ---------------- Tutorial 4: digital signalling ---------------- */
    Object.assign(BOOKS.mit602.figures, {
        't4-1': F(440, 296, 'Samples of a transmitter’s voltage plotted against sample number n from 0 to 14: 0 V at n = 0, 1 and 2; 1 V at n = 3 to 8; 0 V at n = 9, 10 and 11; and 1 V at n = 12, 13 and 14.', TU(4, 1)),
        't4-2': F(440, 130, 'Four received waveforms, a) to d), switching between 0 and 1 V on a grid of 1 µs cells, each 18 cells long. a) high and low by turns, one cell each, starting high. b) high for 3 cells, low 3, high 6, low 3, high 3. c) high 1, low 1, high 2, low 2, high 3, low 2, high 3, low 1, high 2, low 1. d) high 2, low 6, high 2, low 6, high 2.', TU(4, 2)),
    });
    const s4 = '000111111000111';
    const wav = {a: '101010101010101010', b: '111000111111000111', c: '101100111001110110', d: '110000001100000011'}; // one character per 1 µs cell, read from the figure
    const runs = s => s.match(/0+|1+/g).map(r => r.length), gcd = (a, b) => b ? gcd(b, a % b) : a;
    const slow = s => { const T = runs(s).reduce(gcd); return {T, bits: [...Array(s.length / T).keys()].map(i => s[i * T]).join('')}; };
    chapter('mit602', {slug: 't4', title: 'Tutorial 4: Digital signalling', short: 'Tutorial 4', word: 'problem', url: url('tutor04'), topic: 'modulation', level: 1, from: FROM, minutes: '5–10 min',
        prereq: T`A transmitter holds each bit’s voltage for a fixed number of samples, or a fixed time; every run of equal samples is therefore a whole number of bit times. The longest bit time that fits every run is their greatest common divisor.`,
        idea: 'Reading bits back from samples and waveforms: samples per bit, symbol rate, and the decoded bit string.'}, [
        Q('1', {title: 'Samples per bit', figs: ['t4-1'], text: T`The figure shows a transmitter’s output, 0 V for a zero bit and 1 V for a one bit, sent with a fixed number of samples per bit.
            (a) What is the largest number of samples per bit the transmitter could be using? (b) What bits are being sent?`,
            parts: [bnum('(a) Samples per bit', 3), bbits('(b) Bits', '01101', 'e.g. 0110')],
            hints: [T`The runs are 3 zeros, 6 ones, 3 zeros and 3 ones. Each run must be a whole number of bits.`, T`Could it be 6 samples per bit? Then samples 9–11 would be only half a bit.`],
            steps: [T`(a) The run lengths 3, 6, 3 and 3 are all multiples of 3, and of nothing larger: 3 samples per bit. (Samples 9, 10 and 11 could not be a 0-bit at 4 or more.)`,
                T`(b) At 3 samples per bit: 000 | 111 | 111 | 000 | 111, so the bits are 01101.`],
            verify: () => { const r = slow(s4); return [r.T, r.bits]; }}),
        Q('2', {title: 'The slowest symbol rate', figs: ['t4-2'], text: T`The figure shows four received waveforms, a) to d). Each transmitter sends 0 V for 0 and 1 V for 1 at a fixed symbol rate; the grid spacing is 1 µs. For each waveform, find the slowest symbol rate consistent with its transitions, and the bits it decodes to at that rate.`,
            parts: [bnum('a) Symbol rate', 1000, 'ksymbol/s'), bbits('a) Bits', '101010101010101010'), bnum('b) Symbol rate', 1000 / 3, 'ksymbol/s'), bbits('b) Bits', '101101'), bnum('c) Symbol rate', 1000, 'ksymbol/s'), bbits('c) Bits', '101100111001110110'), bnum('d) Symbol rate', 500, 'ksymbol/s'), bbits('d) Bits', '100010001')],
            printed: [1000, null, 333.333, null, 1000, null, 500, null],
            hints: [T`Measure each high and low run in grid cells. The symbol time is the largest time that divides every run.`, T`b) has runs of 3, 3, 6, 3 and 3 cells; d) has runs of 2 and 6.`],
            steps: [T`a) Every run is 1 µs: 1 Msymbol/s, bits 101010101010101010.`,
                T`b) Runs of 3, 3, 6, 3, 3 µs: a 3 µs symbol, $1/3\,\mu\text{s} = 333\,\text{ksymbol/s}$; bits 1 0 11 0 1 = 101101.`,
                T`c) Runs of 1, 1, 2, 2, 3, 2, 3, 1, 2, 1 µs: the 1 µs runs force 1 Msymbol/s; bits 101100111001110110.`,
                T`d) Runs of 2, 6, 2, 6, 2 µs: a 2 µs symbol, 500 ksymbol/s; bits 1 000 1 000 1 = 100010001.`],
            changes: 'The rates are asked in kilosymbols per second.',
            verify: () => ['a', 'b', 'c', 'd'].flatMap(k => { const r = slow(wav[k]); return [1000 / r.T, r.bits]; })}),
    ]);

    /* ---------------- Tutorial 5: LTI channels and intersymbol interference ---------------- */
    Object.assign(BOOKS.mit602.figures, {
        't5-2': F(440, 121, 'Two stem plots. x[n]: 1 at n = 0, 2 at n = 1 and 3 at n = 2. h[n]: 1 at n = −1, 2 at n = 0 and 1 at n = 1.', TU(5, 2)),
        't5-3': F(440, 181, 'Four stem plots against n from −1 to 3: the unit step u (0 at n = −1, then 1 from n = 0 on); the output v (0 at n = −1, 1 at n = 0, 1 and 2, then 0 from n = 3 on); the unit sample δ (1 at n = 0 only); and empty axes for h.', TU(5, 3)),
        't5-8a': F(440, 299, 'The unit-sample responses of three channels for samples 0 to 9, zero from sample 5 on: channel 1 rises 0.1, 0.2, 0.3, 0.4, 0.5; channel 2 falls 0.5, 0.4, 0.3, 0.2, 0.1; channel 3 is 0.1, 0.2, 0.4, 0.2, 0.1.', TU(5, 8)),
        't5-8b': F(440, 355, 'A step response for samples 0 to 9 with no vertical scale: it starts at about a third of its final value, rises in shrinking steps to about 0.6, 0.8 and 0.93 of it at samples 1 to 3, and stays at its maximum from sample 4 on.', TU(5, 8)),
        't5-8c': F(440, 329, 'Top: transmitted samples, one volt at samples 0–2, 9–17 and 21–23 and zero elsewhere up to sample 29. Bottom: the received samples, with no vertical scale, a smoothed copy that rises and falls over several samples around each group of ones.', TU(5, 8)),
        't5-10a': F(440, 275, 'The unit-sample responses of five channels for n = 0 to 14, all multiples of 0.1 V. I: 0.2 at n = 0–4 and 10–14, zero at 5–9. II: 0.2 at n = 0–4, zero after. III: 0.2 at n = 0–9, zero after. IV: 0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.4, 0.3, 0.2, 0.1, then zero. V: 0, 0.1, 0.2, 0.3, 0.4, then 0.5 at n = 5–9, then 0.4, 0.3, 0.2, 0.1 and 0.', TU(5, 10)),
        't5-10b': F(440, 285, 'An output y[n] for n = 0 to 14 with no vertical scale: zero at n = 0, curving upward and then rising steadily, reaching equal maxima at n = 11 and 12, and falling a little at 13 and 14.', TU(5, 10)),
    });
    const ch8 = {1: [.1, .2, .3, .4, .5], 2: [.5, .4, .3, .2, .1], 3: [.1, .2, .4, .2, .1]};
    const step8 = [.335, .6, .8, .935, 1, 1, 1, 1, 1, 1]; // the step-response figure, read as fractions of its maximum
    const tx8 = Array.from({length: 30}, (_, n) => (n <= 2 || (n >= 9 && n <= 17) || (n >= 21 && n <= 23)) ? 1 : 0);
    const rx8 = [.1, .3, .7, .8, .7, .3, .1, 0, 0, .1, .3, .7, .9, 1, 1, 1, 1, 1, .9, .7, .3, .2, .3, .7, .8, .7, .3, .1, 0]; // received samples 0–28, read from the figure as fractions of the plateau
    const ch10 = {I: [.2, .2, .2, .2, .2, 0, 0, 0, 0, 0, .2, .2, .2, .2, .2], II: [.2, .2, .2, .2, .2], III: Array(10).fill(.2), IV: [0, .1, .2, .3, .4, .5, .4, .3, .2, .1], V: [0, .1, .2, .3, .4, .5, .5, .5, .5, .5, .4, .3, .2, .1, 0]};
    const y10px = [650, 640, 617, 584, 540, 485, 430, 373, 318, 263, 218, 196, 196, 218, 262]; // the output figure: pixel rows of each stem’s tip, baseline at 650
    /* The channel whose output, scaled to its own maximum, best matches readings scaled to theirs. */
    const bestFit = (chs, x, read) => { const r = read.map(v => v / Math.max(...read)); let best = null, err = Infinity;
        for (const [k, h] of Object.entries(chs)) { const y = convo(x, h).y.slice(0, r.length), m = Math.max(...y), e = sum(r.map((v, i) => (v - y[i] / m) ** 2)); if (e < err) { err = e; best = k; } } return best; };
    const fir = (h, x) => x.map((_, n) => sum(h.map((hk, k) => n - k >= 0 ? hk * x[n - k] : 0))); // a causal FIR filter stepped sample by sample
    chapter('mit602', {slug: 't5', title: 'Tutorial 5: LTI channels and intersymbol interference', short: 'Tutorial 5', word: 'problem', url: url('tutor05'), topic: 'signals', level: 1, from: FROM, minutes: '5–10 min',
        prereq: T`A linear time-invariant channel is described by its unit-sample response $h[n]$: the output is the convolution $y[n] = \sum_k x[k]h[n-k]$. The step response is the running sum of $h$, and $h[n] = s[n] - s[n-1]$; it settles at $\sum_n h[n]$.`,
        idea: 'Channels that smear samples together: convolution by hand, unit-sample and step responses, deconvolution, and recognizing a channel from its output.'}, [
        Q('1', {title: 'Is this system causal?', text: T`An LTI system given the input $x[1] = x[2] = 1$ (and $x[n] = 0$ otherwise) produces $y[0] = 1$, $y[1] = 2$, $y[2] = 1$ (and $y[n] = 0$ otherwise).
            (a) Is the system causal? (b) What is its output for the input $x[1] = x[2] = x[3] = x[4] = 1$, zero otherwise? Give $y[0]$ to $y[4]$.`,
            parts: [bchoice('(a) The system is', ['causal', 'not causal'], 'not causal'), ...[1, 2, 2, 2, 1].map((v, n) => bnum(`(b) $y[${n}]$`, v))],
            hints: [T`Compare when the input starts with when the output starts.`, T`The new input is the old one plus a copy delayed by 2 samples.`],
            steps: [T`(a) $y[0] = 1$ while the input is still zero: the output starts before the input, so the system is not causal.`,
                T`(b) By superposition, the output is the old one plus a copy delayed by 2: (1, 2, 1, 0, 0) + (0, 0, 1, 2, 1) = 1, 2, 2, 2, 1.`],
            verify: () => { const y = [1, 2, 1, 0, 0, 0, 0], h = {}; // the input is δ[n−1] + δ[n−2], so y[n] = h[n−1] + h[n−2]: solve for h one sample at a time
                for (let n = 0; n < y.length; n++) h[n - 1] = y[n] - (h[n - 2] ?? 0);
                const x2 = [0, 1, 1, 1, 1], out = [0, 1, 2, 3, 4].map(n => sum(x2.map((xv, k) => xv * (h[n - k] ?? 0))));
                return [Object.keys(h).some(m => Number(m) < 0 && h[m] !== 0) ? 'not causal' : 'causal', ...out]; }}),
        Q('2', {title: 'Convolution by hand', figs: ['t5-2'], text: T`The figure shows an input $x[n]$ and a unit-sample response $h[n]$, both zero at the times not shown. Find the output $y[n] = (x * h)[n]$ for $n = -1$ to 3.`,
            parts: [-1, 0, 1, 2, 3].map(n => bnum(`$y[${n}]$`, [1, 4, 8, 8, 3][n + 1])),
            hints: [T`$y[n] = x[0]h[n] + x[1]h[n-1] + x[2]h[n-2]$: three shifted, scaled copies of $h$.`, T`$x[0]h$ starts at $n = -1$; the copy for $x[2]$ ends at $n = 3$.`],
            steps: [T`$1 \times (1, 2, 1)$ at $n = -1..1$, $2 \times (1, 2, 1)$ at $n = 0..2$ and $3 \times (1, 2, 1)$ at $n = 1..3$.`,
                T`Adding: $y[-1] = 1$, $y[0] = 2 + 2 = 4$, $y[1] = 1 + 4 + 3 = 8$, $y[2] = 2 + 6 = 8$, $y[3] = 3$.`],
            verify: () => { const r = convo([1, 2, 3], [1, 2, 1], 0, -1); return [-1, 0, 1, 2, 3].map(n => r.y[n - r.n0]); }}),
        Q('3', {title: 'From step response to unit-sample response', figs: ['t5-3'], text: T`A linear time-invariant system produces the output $v$ in the figure when its input is the unit step $u$: $v[n] = 1$ for $n = 0, 1, 2$ and 0 otherwise. What is its output $h$ when the input is the unit sample $\delta$? Give $h[0]$ to $h[3]$.`,
            parts: [bnum('$h[0]$', 1), zero('$h[1]$', '', .005), zero('$h[2]$', '', .005), bnum('$h[3]$', -1)],
            hints: [T`$\delta[n] = u[n] - u[n-1]$.`, T`By linearity and time invariance, $h[n] = v[n] - v[n-1]$.`],
            steps: [T`$h[n] = v[n] - v[n-1]$: $h[0] = 1 - 0 = 1$, $h[1] = 1 - 1 = 0$, $h[2] = 0$, $h[3] = 0 - 1 = -1$, and 0 after.`],
            verify: () => { const h = [1, 0, 0, -1], s = h.map((_, n) => sum(h.slice(0, n + 1))), v = [1, 1, 1, 0, 0]; return s.every((x, n) => x === v[n]) ? h : []; }}),
        Q('4', {title: 'A two-tap channel and its deconvolver', text: T`A channel’s output is $y[n] = \alpha x[n] + \beta x[n-1]$ with $\alpha = 0.7$ and $\beta = 0.3$.
            (a) Is the channel linear and time-invariant? (b) The input, from $n = 0$, is 1, 0, 0, 1, 1, 0, 1, 1 followed by all 1s. What are $y[1]$, $y[5]$ and $y[6]$, and what does the output settle to?
            (c) A deconvolver recovers the input from the output. Which input produced the output 0.7, 1, 1, 0.3, 0.7, 1, 0.3, 0 (then all 0s)? Give its first eight samples.`,
            parts: [bchoice('(a) The channel is', ['LTI', 'linear but not time-invariant', 'not linear'], 'LTI'), bnum('(b) $y[1]$', .3), bnum('(b) $y[5]$', .3), bnum('(b) $y[6]$', .7), bnum('(b) Settles to', 1), bbits('(c) Input', '11101100', 'e.g. 10110010')],
            hints: [T`The unit-sample response is $h[0] = \alpha$, $h[1] = \beta$. Each output sample mixes the current input with the one before.`, T`Solve for $x[n]$: $w[n] = \big(y[n] - \beta w[n-1]\big)/\alpha$, starting from $w[-1] = 0$.`],
            steps: [T`(a) Scaling or adding inputs scales or adds the outputs, and delaying the input delays the output: linear and time-invariant, with $h = (0.7, 0.3)$.`,
                T`(b) $y = 0.7, 0.3, 0, 0.7, 1, 0.3, 0.7, 1, \dots$: $y[1] = 0.3$, $y[5] = 0.3$, $y[6] = 0.7$, and with all 1s it settles at $0.7 + 0.3 = 1$.`,
                T`(c) $w[0] = 0.7/0.7 = 1$; $w[1] = (1 - 0.3)/0.7 = 1$; $w[2] = 1$; $w[3] = (0.3 - 0.3)/0.7 = 0$; $w[4] = 0.7/0.7 = 1$; $w[5] = 1$; $w[6] = 0$; $w[7] = 0$: 11101100.`],
            changes: 'The output in (b) is asked at three samples and its final value.',
            verify: () => { const h = [.7, .3], x = [1, 0, 0, 1, 1, 0, 1, 1, ...Array(10).fill(1)], y = fir(h, x), yr = [.7, 1, 1, .3, .7, 1, .3, 0];
                const w = []; yr.forEach((v, n) => { w[n] = (v - .3 * (n ? w[n - 1] : 0)) / .7; }); const back = fir(h, w.map(Math.round));
                const lin = fir(h, x.map(v => 2 * v)).every((v, i) => Math.abs(v - 2 * y[i]) < 1e-12) && fir(h, [0, ...x]).slice(1).every((v, i) => Math.abs(v - y[i]) < 1e-12);
                return [lin ? 'LTI' : 'not linear', y[1], y[5], y[6], y[17], back.every((v, i) => Math.abs(v - yr[i]) < 1e-9) ? w.map(v => Math.round(v)).join('') : '']; }}),
        Q('7', {title: 'The peak of a smeared pulse', text: T`A channel has $h[n] = 1/2$ for $n = 0, 1, 2$ and 0 otherwise. Its input is $x[n] = 3/2$ for $n = 2, 3, 4$ and 0 otherwise. What is the largest output value, and at which $n$ does it occur?`,
            parts: [bnum('Largest output', 9 / 4), bnum('At $n$', 4)],
            hints: [T`$y[n] = x[n]h[0] + x[n-1]h[1] + x[n-2]h[2]$.`, T`The output is largest when all three input samples overlap all three taps.`],
            steps: [T`$y[4] = x[4]h[0] + x[3]h[1] + x[2]h[2] = 3 \times \tfrac32 \times \tfrac12 = \tfrac94 = 2.25$, at $n = 4$; neighbouring samples see only two of the three overlaps (1.5).`],
            verify: () => { const r = convo([1.5, 1.5, 1.5], [.5, .5, .5], 2, 0), m = Math.max(...r.y); return [m, r.y.indexOf(m) + r.n0]; }}),
        Q('8', {title: 'Which channel is it?', level: 2, figs: ['t5-8a', 't5-8b', 't5-8c'], text: T`The first figure shows the unit-sample responses of three channels.
            (a) Which channel has the step response in the second figure, and what is that step response’s largest value? (b) Which channel turned the transmitted samples in the third figure into the received ones (one-volt and zero-volt samples), and what is received sample 24?`,
            parts: [bchoice('(a) Channel', ['1', '2', '3'], '2'), bnum('(a) Largest value', 1.5, 'V'), bchoice('(b) Channel', ['1', '2', '3'], '3'), bnum('(b) Sample 24', .8, 'V')],
            printed: [null, 1.5, null, .8],
            hints: [T`The step response grows by $h[n]$ at each sample: its biggest jump comes first only if $h$ is largest first. It settles at $\sum h$.`, T`For (b), look at the received edges: a run of three ones comes out as 0.1, 0.3, 0.7, 0.8 of the plateau… which $h$ gives a symmetric bump? Then $y[24] = \sum_k h[k]x[24-k]$.`],
            steps: [T`(a) The step response jumps most at sample 0 and by less each time: $h$ is falling, channel 2. Its largest value is $0.5 + 0.4 + 0.3 + 0.2 + 0.1 = 1.5\,\text{V}$.`,
                T`(b) The received pulses rise and fall symmetrically, with the sharpest change in the middle: channel 3, whose $h$ peaks in the middle.`,
                T`$y[24] = h[0]x[24] + h[1]x[23] + h[2]x[22] + h[3]x[21] + h[4]x[20] = 0 + 0.2 + 0.4 + 0.2 + 0 = 0.8\,\text{V}$.`],
            verify: () => { const st = bestFit(ch8, Array(10).fill(1), step8), pr = bestFit(ch8, tx8, rx8); return [st, sum(ch8[st]), pr, convo(tx8, ch8[pr]).y[24]]; }}),
        Q('10', {title: 'Five channels', level: 2, minutes: '10–15 min', figs: ['t5-10a', 't5-10b'], text: T`The first figure shows the unit-sample responses of five channels, I to V, all zero outside $0 \le n \le 14$ and all multiples of 0.1 V.
            (a) What are channel I’s step-response values $s[7]$ and $s[12]$? (b) Which two channels have step responses that approach the same value as $n \to \infty$, and what is that value? (c) The input $x[n] = 1$ for $0 \le n \le 9$ (zero otherwise) is sent through each channel. Which channel produced the output in the second figure, and what is its output at $n = 15$?`,
            parts: [bnum('(a) $s[7]$', 1, 'V'), bnum('(a) $s[12]$', 1.6, 'V'), bchoice('(b) The two channels', ['I and II', 'I and III', 'II and IV', 'III and V', 'IV and V'], 'I and III'), bnum('(b) Final value', 2, 'V'), bchoice('(c) Channel', ['I', 'II', 'III', 'IV', 'V'], 'V'), bnum('(c) $y[15]$', 3, 'V')],
            printed: [null, null, null, 2, null, 3],
            hints: [T`The step response is the running sum of $h$; its final value is $\sum h$.`, T`The ten-sample input gives $y[n] = \sum_{k = n-9}^{n} h[k]$: a sliding sum of ten taps. Which channel’s sliding sum starts flat at zero, rises, and peaks twice at $n = 11, 12$?`],
            steps: [T`(a) Channel I: $s[n]$ rises by 0.2 a sample to 1.0 at $n = 4$, stays at 1.0 through $n = 9$ (so $s[7] = 1.0$), then rises again: $s[12] = 1.0 + 3 \times 0.2 = 1.6$.`,
                T`(b) The sums are I: 2.0, II: 1.0, III: 2.0, IV: 2.5, V: 4.5. Channels I and III both approach 2.0 V.`,
                T`(c) The output starts at 0 and climbs slowly — the first tap is 0 and the next ones small — then peaks flat at $n = 11$ and 12 before falling: channel V (its sliding sums are 0, 0.1, 0.3, 0.6, 1.0, …, 4.1, 4.1, 3.9, 3.5).`,
                T`$y[15] = h[6] + h[7] + \dots + h[15] = 0.5 \times 4 + 0.4 + 0.3 + 0.2 + 0.1 + 0 = 3.0\,\text{V}$.`],
            changes: 'The step response of (A) is asked at two samples.',
            verify: () => { const sI = convo(Array(20).fill(1), ch10.I).y, fin = Object.fromEntries(Object.entries(ch10).map(([k, h]) => [k, Math.round(sum(h) * 1e9) / 1e9]));
                const pairs = ['I and II', 'I and III', 'II and IV', 'III and V', 'IV and V'], pair = pairs.find(p => { const [a, b] = p.split(' and '); return fin[a] === fin[b]; });
                const px = y10px.map(v => 650 - v), x = Array(10).fill(1), who = bestFit(ch10, x, px);
                return [sI[7], sI[12], pair, fin[pair.split(' and ')[0]], who, convo(x, ch10[who]).y[15]]; }}),
    ]);

    /* ---------------- Tutorial 6: frequency response and filters ---------------- */
    Object.assign(BOOKS.mit602.figures, {
        't6-4h': F(440, 633, 'Stem plots and magnitude responses of two filters, for Ω from −π to π. h1: 1 at n = 0, 0 at n = 1 and 1 at n = 2; its |H| is 2 at Ω = 0 and ±π and zero at ±π/2. h2: 1, −1.73 and 1 at n = 0, 1 and 2; its |H| is about 0.27 at Ω = 0, zero near ±0.52, and rises to about 3.73 at ±π.', TU(6, 4)),
        't6-4ab': F(440, 647, 'Magnitude responses of systems A and B for Ω from −π to π, with no vertical scale. A: zero at about ±0.52 and ±1.57, with small humps between them and around 0, and a large peak at ±π. B: zero at 0 and ±π, with equal peaks at ±π/2.', TU(6, 4)),
        't6-4cd': F(440, 656, 'Magnitude responses of systems C and D, with no vertical scale. C: zero at 0, rising smoothly to its largest value at ±π. D: zero at ±π, rippling gently at a high level across the middle, with its largest peaks near ±2.1.', TU(6, 4)),
        't6-4e': F(440, 326, 'An output y[n] for samples 0 to 100 with no vertical scale: a large positive sample at n = 0, a larger negative one at n = 1, a positive one at n = 2 and a smaller negative one at n = 3; from n = 4 on, a small positive constant.', TU(6, 4)),
        't6-4f': F(440, 324, 'An output y[n] for samples 0 to 100 with no vertical scale: a steady, always positive pattern that repeats every 12 samples.', TU(6, 4)),
        't6-5abc': F(440, 571, 'Magnitude responses of filters A, B and C for Ω from −π to π, with no vertical scale. A: zero at 0, about ±1.05 and ±2.09, small humps between, and its largest value at ±π. B: zero at 0, about ±2.42 and ±π, with large peaks near ±1.3 and small humps near ±2.8. C: largest at 0, zero at about ±1.05, ±2.09 and ±π, with smaller humps between.', TU(6, 5)),
        't6-5h': F(440, 255, 'Two unit-sample responses, nonzero only for n = 0 to 5. Top: 1, −1, 1, −1, 1, −1. Bottom: 1, 0.5, −1.5, −1.5, 0.5, 1.', TU(6, 5)),
        't6-5y': F(440, 317, 'An output y[n] for samples 0 to 100: 3, 3.5, 5, 4 and 5.5 at n = 0 to 4, then 6 from n = 5 on.', TU(6, 5)),
    });
    const r3 = Math.sqrt(3), h1 = [1, 0, 1], h2 = [1, -r3, 1], h12 = convo(h1, h2).y;
    const sysA4 = {A: h12, B: [2 - 1, 0, -1], C: [(2 - r3) - 1, r3, -1], D: [4 + 2 * r3 - 1, r3, -2, r3, -1]}; // αδ − h for each system, with the α found
    const x4 = n => Math.cos(n * Math.PI / 6) + Math.cos(n * Math.PI / 2) + 1;
    const run = (h, xf, N = 120) => fir(h, Array.from({length: N}, (_, n) => xf(n)));
    /* Zeros and the largest value of |H| on [0, π], found on a grid: the features a magnitude plot shows. */
    const feats = h => { const N = 3600, W = i => Math.PI * i / N, m = [...Array(N + 1).keys()].map(i => Hmag(h, W(i))), top = Math.max(...m);
        return {zeros: m.flatMap((v, i) => v < 1e-3 * top && (i === 0 || i === N || (v <= m[i - 1] && v <= m[i + 1])) ? [W(i)] : []), at: W(m.indexOf(top)), top}; };
    const plots4 = {A: {zeros: [Math.PI / 6, Math.PI / 2], at: Math.PI}, B: {zeros: [0, Math.PI], at: Math.PI / 2}, C: {zeros: [0], at: Math.PI}, D: {zeros: [Math.PI], at: 2.14}}; // read from the figures
    const matchPlot = (h, plots) => { const f = feats(h); return Object.keys(plots).find(k => plots[k].zeros.length === f.zeros.length && plots[k].zeros.every((z, i) => Math.abs(z - f.zeros[i]) < .01) && Math.abs(plots[k].at - f.at) < .02); };
    const hA5 = [1, -1, 1, -1, 1, -1], hB5 = [1, .5, -1.5, -1.5, .5, 1], y5 = [3, 3.5, 5, 4, 5.5, 6];
    const x5 = n => Math.cos(Math.PI / 3 * n) + Math.cos(Math.PI * n) + 1;
    const maxB5 = (() => { let m = 0; for (let i = 0; i <= 20000; i++) m = Math.max(m, Hmag(hB5, Math.PI * i / 20000)); return m; })();
    chapter('mit602', {slug: 't6', title: 'Tutorial 6: Frequency response and filters', short: 'Tutorial 6', word: 'problem', url: url('tutor06'), topic: 'signals', level: 2, from: FROM, minutes: '10–15 min',
        prereq: T`An LTI system’s frequency response is $H(\Omega) = \sum_n h[n]e^{-j\Omega n}$; the input $\cos(\Omega n)$ comes out as $|H(\Omega)|\cos(\Omega n + \angle H(\Omega))$. Responses add for systems in parallel and multiply for systems in series; a constant $\alpha\delta[n]$ adds $\alpha$ at every frequency.`,
        idea: 'What filters do to sinusoids: nulls, peak gains, and matching unit-sample responses to magnitude plots and outputs.'}, [
        Q('3', {title: 'A filter with a null', text: T`An LTI system has $h[0] = 1$, $h[1] = 0$, $h[2] = 1$ and $h[n] = 0$ otherwise, so $H(\Omega) = 1 + e^{-2j\Omega}$.
            (a) For which frequency $0 \le \phi \le \pi$ is the output of $x[n] = \cos(\phi n)$ zero for all $n$? (b) What is the largest magnitude of the output for $x[n] = \cos(\pi n/4)$? (c) And for $x[n] = \cos(-\pi n/2)$?`,
            parts: [bnum('(a) $\\phi$', Math.PI / 2, 'rad'), bnum('(b) Largest $|y|$', Math.SQRT2), zero('(c) Largest $|y|$', '', .005)],
            printed: [1.5708, 1.414, null],
            hints: [T`$|H(\Omega)| = |1 + e^{-2j\Omega}| = 2|\cos\Omega|$.`, T`A cosine at $\Omega$ comes out scaled by $|H(\Omega)|$; $\cos(-\pi n/2) = \cos(\pi n/2)$.`],
            steps: [T`(a) $|H| = 2|\cos\phi| = 0$ at $\phi = \pi/2$: $y[n] = \cos(\tfrac{\pi}{2}n) + \cos(\tfrac{\pi}{2}(n-2))$, and the two terms cancel.`,
                T`(b) $|H(\pi/4)| = |1 + e^{-j\pi/2}| = |1 - j| = \sqrt2$, so the output peaks at $\sqrt2 = ${g(Math.SQRT2)}$.`,
                T`(c) The frequency is $\pi/2$ again (a cosine is even): the output is 0.`],
            verify: () => { const peak = W => Math.max(...run(h1, n => Math.cos(W * n), 400).slice(10).map(Math.abs)); let z = 0, zm = Infinity; for (let i = 0; i <= 3600; i++) { const W = Math.PI * i / 3600, p = peak(W); if (p < zm) { zm = p; z = W; } }
                return [z, peak(Math.PI / 4), peak(-Math.PI / 2)]; }}),
        Q('4', {title: 'Building filters from two three-tap filters', level: 3, minutes: '20–25 min', figs: ['t6-4h', 't6-4ab', 't6-4cd'], text: T`The first figure shows two filters: $h_1 = (1, 0, 1)$ and $h_2 = (1, -\sqrt3, 1)$, for $n = 0, 1, 2$, with their magnitude responses. The next figures show the magnitude responses of four systems, A to D, without vertical scales.
            (a) Which system has $h[n] = \alpha\delta[n] - h_1[n]$, and what is $|\alpha|$? (b) Which has $h = h_1 * h_2$ (the two in series)? Find its $h[2]$, $h[3]$ and $H(0)$. (c) Which has $h[n] = \alpha\delta[n] - (h_1 * h_2)[n]$, and what is $|\alpha|$? (d) Which has $h[n] = \alpha\delta[n] - h_2[n]$, and what is $|\alpha|$?`,
            parts: [bchoice('(a) System', ['A', 'B', 'C', 'D'], 'B'), bnum('(a) $|\\alpha|$', 2), bchoice('(b) System', ['A', 'B', 'C', 'D'], 'A'), bnum('(b) $h[2]$', 2), bnum('(b) $h[3]$', -r3), bnum('(b) $H(0)$', 4 - 2 * r3), bchoice('(c) System', ['A', 'B', 'C', 'D'], 'D'), bnum('(c) $|\\alpha|$', 4 + 2 * r3), bchoice('(d) System', ['A', 'B', 'C', 'D'], 'C'), bnum('(d) $|\\alpha|$', 2 - r3)],
            printed: [null, 2, null, 2, -1.732, null, null, null, null, null],
            hints: [T`In series, responses multiply, so $|H_1H_2|$ is zero wherever either is: at $\pm\pi/2$ and $\pm\pi/6$. Adding $\alpha$ keeps the shape of $-H$ but moves where the zeros fall.`, T`A system $\alpha - H$ is zero where $H = \alpha$. Find where each candidate plot is zero, and evaluate $H_1$, $H_2$ or $H_1H_2$ there: $H_1(0) = 2$, $H_2(0) = 2 - \sqrt3$, $H_1(\pi)H_2(\pi) = 2(2 + \sqrt3)$.`],
            steps: [T`(a) $\alpha - (1 + e^{-2j\Omega})$ has extremes only at 0, $\pm\pi/2$ and $\pm\pi$: that is B, which is zero at 0. So $\alpha = H_1(0) = 2$, giving $1 - e^{-2j\Omega}$.`,
                T`(b) Multiplying: zeros at $\pm\pi/6$ (from $h_2$) and $\pm\pi/2$ (from $h_1$), as in A. $h = (1, 0, 1) * (1, -\sqrt3, 1) = (1, -\sqrt3, 2, -\sqrt3, 1)$: $h[2] = 2$, $h[3] = -\sqrt3$, and $H(0) = 2(2 - \sqrt3) = ${g(4 - 2 * r3)}$.`,
                T`(c) $\alpha - H_1H_2$ takes the same value $\alpha$ wherever $H_1H_2 = 0$; only D has four such equal points at $\pm\pi/6$ and $\pm\pi/2$. D is zero at $\pm\pi$, so $|\alpha| = |H_1(\pi)H_2(\pi)| = 2(2 + \sqrt3) = ${g(4 + 2 * r3)}$.`,
                T`(d) What is left, C, is zero at 0: $|\alpha| = H_2(0) = 2 - \sqrt3 = ${g(2 - r3)}$.`],
            verify: () => { const sys = (al, h) => { const out = h.map(v => -v); out[0] += al; return out; }, al0 = h => sum(h), alPi = h => Math.abs(sum(h.map((v, n) => v * (-1) ** n)));
                const hA = sys(al0(h1), h1), hB = convo(h1, h2).y, hC = sys(alPi(hB), hB), hD = sys(al0(h2), h2);
                return [matchPlot(hA, plots4), al0(h1), matchPlot(hB, plots4), hB[2], hB[3], Hmag(hB, 0), matchPlot(hC, plots4), alPi(hB), matchPlot(hD, plots4), Math.abs(al0(h2))]; }}),
        Q('4e', {title: 'Which system made this output?', say: '4(E)–(F)', level: 2, figs: ['t6-4e', 't6-4f'], text: T`Systems A to D are those of problem 4: A is $h_1 * h_2 = (1, -\sqrt3, 2, -\sqrt3, 1)$, B is $2\delta - h_1$, C is $(2 - \sqrt3)\delta - h_2$ and D is $(4 + 2\sqrt3)\delta - h_1 * h_2$, with $h_1 = (1, 0, 1)$ and $h_2 = (1, -\sqrt3, 1)$. The input is $x[n] = \cos(n\pi/6) + \cos(n\pi/2) + 1$ for $n \ge 0$ (zero before).
            (a) Which of A to D produced the output in the first figure, and what is its value for $n > 10$? (b) Which of the filters $h_1$ (H1) and $h_2$ (H2) produced the output in the second figure, and what is its $y[22]$?`,
            parts: [bchoice('(a) System', ['A', 'B', 'C', 'D'], 'A'), bnum('(a) $y[n]$ for $n > 10$', 4 - 2 * r3), bchoice('(b) Filter', ['H1', 'H2'], 'H1'), bnum('(b) $y[22]$', 2)],
            printed: [null, null, null, 2],
            hints: [T`A constant output means both cosines were removed: the system’s response is zero at $\pi/6$ and $\pi/2$, and the constant is $H(0)$.`, T`The second output repeats every 12 samples: the $\pi/6$ cosine survived and the $\pi/2$ one (period 4) did not. Then $y[n] = H(0) + |H(\pi/6)|\cos(\tfrac{\pi}{6}n + \angle H)$.`],
            steps: [T`(a) Only A ($h_1 * h_2$) nulls both $\pi/6$ and $\pi/2$. After the 5-sample transient the output is $H_A(0) \times 1 = 4 - 2\sqrt3 = ${g(4 - 2 * r3)}$.`,
                T`(b) $h_2$ removes $\pi/6$; $h_1$ removes $\pi/2$ and keeps $\pi/6$, so the period-12 output is $h_1$’s.`,
                T`With $h_1$, $y[n] = x[n] + x[n-2]$. For $n \ge 2$: $y[n] = 2 + \cos(\tfrac{\pi}{6}n) + \cos(\tfrac{\pi}{6}(n - 2))$, so $y[22] = 2 + \cos\tfrac{22\pi}{6} + \cos\tfrac{20\pi}{6} = 2 + 0.5 - 0.5 = 2$.`],
            verify: () => { const out = Object.fromEntries(Object.entries(sysA4).map(([k, h]) => [k, run(h, x4)])), flat = y => y.slice(11).every(v => Math.abs(v - y[11]) < 1e-9);
                const a = Object.keys(out).find(k => flat(out[k])), per = y => [4, 12].find(p => y.slice(20, 60).every((v, i) => Math.abs(v - y[20 + i + p]) < 1e-9)), y1 = run(h1, x4), y2 = run(h2, x4);
                const b = per(y1) === 12 && per(y2) !== 12 ? 'H1' : per(y2) === 12 ? 'H2' : null; return [a, out[a][50], b, (b === 'H1' ? y1 : y2)[22]]; }}),
        Q('5', {title: 'Matching responses to magnitude plots', level: 3, minutes: '15–20 min', figs: ['t6-5abc', 't6-5h', 't6-5y'], text: T`The first figure shows the magnitude responses of three filters, A, B and C, without vertical scales.
            (a) Which filter has the unit-sample response at the top of the second figure, $(1, -1, 1, -1, 1, -1)$, and what is its largest $|H(\Omega)|$? (b) Which has the bottom one, $(1, 0.5, -1.5, -1.5, 0.5, 1)$? Is its largest $|H(\Omega)|$ more than 6, and what is it?
            (c) The input $x[n] = \cos(\tfrac{\pi}{3}n) + \cos(\pi n) + 1$ for $n \ge 0$ goes into each filter. Which one produced the output in the third figure, and what is its largest $|H(\Omega)|$?`,
            parts: [bchoice('(a) Filter', ['A', 'B', 'C'], 'A'), bnum('(a) Largest $|H|$', 6), bchoice('(b) Filter', ['A', 'B', 'C'], 'B'), bchoice('(b) More than 6?', ['yes', 'no'], 'no'), bnum('(b) Largest $|H|$', maxB5), bchoice('(c) Filter', ['A', 'B', 'C'], 'C'), bnum('(c) Largest $|H|$', 6)],
            printed: [null, 6, null, null, null, null, 6],
            hints: [T`Evaluate at the easy frequencies: $H(0) = \sum h[n]$ and $H(\pi) = \sum (-1)^n h[n]$. Which plots are zero at 0, and which at $\pi$?`, T`$|H(\Omega)| \le \sum|h[n]|$. For (c), a constant output of 6 means $H(\pi/3) = H(\pi) = 0$ and $H(0) = 6$.`],
            steps: [T`(a) $H(0) = 0$ and $H(\pi) = 1 + 1 + \dots = 6$: zero at 0 but not at $\pi$ — only A. Its largest value, at $\pm\pi$, is 6.`,
                T`(b) $H(0) = 1 + 0.5 - 1.5 - 1.5 + 0.5 + 1 = 0$ and $H(\pi) = 1 - 0.5 - 1.5 + 1.5 + 0.5 - 1 = 0$: zero at both, B. Since $|H| \le \sum|h| = 6$, it cannot exceed 6; scanning $\Omega$, its peak is $${g(maxB5)}$ near $\Omega = 1.30$.`,
                T`(c) The output settles at 6: both cosines are removed and $H(0) = 6$. Only C is zero at $\pi/3$ and $\pi$ and largest at 0, where it is 6. (Its taps are six 1s: the transient 3, 3.5, 5, 4, 5.5 is the running sum of the input.)`],
            changes: 'Part (b) also asks for the largest |H|; the combined filters of part (D) are left out.',
            verify: () => { const sig = h => [0, Math.PI / 3, Math.PI].map(W => Hmag(h, W) > 1e-6 ? 1 : 0).join(''), plots = {A: '001', B: '010', C: '100'}, which = h => Object.keys(plots).find(k => plots[k] === sig(h));
                const xs = y5.map((_, n) => x5(n)), hC = []; y5.forEach((v, n) => { hC[n] = (v - sum(hC.map((hk, k) => hk * xs[n - k]))) / xs[0]; }); // deconvolve the output’s first samples
                const peak = h => { const f = feats(h); let a = Math.max(0, f.at - .01), b = Math.min(Math.PI, f.at + .01); for (let i = 0; i < 100; i++) { const m1 = a + (b - a) / 3, m2 = b - (b - a) / 3; if (Hmag(h, m1) < Hmag(h, m2)) a = m1; else b = m2; } return Hmag(h, (a + b) / 2); }, mB = peak(hB5); // refined from the grid’s best
                return [which(hA5), peak(hA5), which(hB5), mB > 6 ? 'yes' : 'no', mB, which(hC), peak(hC)]; }}),
    ]);

    /* ---------------- Tutorial 7: modulation and demodulation ---------------- */
    Object.assign(BOOKS.mit602.figures, {
        't7-1a': F(440, 122, 'Block diagram: x[n] is multiplied by mod[n] to give chan[n]; chan[n] is multiplied by demod[n] to give r[n]; r[n] passes through a low-pass filter (LPF) to give y[n].', TU(7, 1)),
        't7-1b': F(440, 143, 'The spectral coefficients a_k of x[n] for k from −50 to 50. Real part: 1 at k = 0, 0.8 at ±1, 0.6 at ±2, 0.4 at ±3 and 0.2 at ±4, zero elsewhere. Imaginary part: 0.5, 0.4, 0.3 and 0.2 at k = −1 to −4, the negatives of those at k = 1 to 4, and zero elsewhere.', TU(7, 1)),
        't7-3a': F(390, 223, 'Block diagram: the input is multiplied by cos Ωa n and, separately, by cos 2Ωa n; the two products are added to give the signal at A, which is multiplied by cos Ωa n + cos 2Ωa n to give the signal at B.', TU(7, 3)),
        't7-3b': F(393, 270, 'Fourier series coefficients of the input against frequency from −5 to 5 kHz: the real part is a narrow triangle of height 1 centred on 0, and the imaginary part is zero.', TU(7, 3)),
        't7-4a': F(397, 200, 'Block diagram: x1[n] is multiplied by sin(km 2πn/N) and x2[n] by cos(km 2πn/N); their sum is y[n], which passes through an M-sample delay and is then multiplied by sin(km 2πn/N) to give w[n] and by cos(km 2πn/N) to give v[n].', TU(7, 4)),
        't7-4b': F(400, 277, 'DTFS coefficients of y[n] against frequency from −5 to 5 kHz. Real part: two triangles of height 2 peaking at ±0.5 kHz, each 1 kHz wide at the base (from −1 to 0 kHz and from 0 to 1 kHz). Imaginary part: a narrow triangle of height +1 at −0.5 kHz and one of height −1 at +0.5 kHz.', TU(7, 4)),
        't7-5a': F(400, 193, 'Block diagram: x1[n] is multiplied by cos(f1 2πn/N) and x2[n] by cos(f2 2πn/N); their sum is multiplied by cos(25 2πn/N) to give the signal at A, which is multiplied by cos(f3 2πn/N) to give the signal at B, which passes through an ideal low-pass filter to give y[n].', TU(7, 5)),
        't7-5b': F(400, 277, 'Fourier coefficients of the signal at A against frequency from −64 to 64 Hz, with the course’s hand-written marks at 25. Real part: peaks of 0.5 at ±15 and ±35, each with peaks of 0.25 two hertz either side, and small peaks of about 0.06 at ±3, ±7, ±43 and ±47. Imaginary part: pairs of small opposite peaks, about ±0.06, at ±4 and ±6 and at ±44 and ±46.', TU(7, 5)),
    });
    /* cos and sin of 2πi/N, tabulated once per N, so that e^{jk2πn/N} is a table lookup at (k·n) mod N. */
    const trig = (() => { const memo = {}; return N => memo[N] || (memo[N] = {c: Float64Array.from({length: N}, (_, i) => Math.cos(2 * Math.PI * i / N)), s: Float64Array.from({length: N}, (_, i) => Math.sin(2 * Math.PI * i / N))}); })();
    const wrap = (i, N) => ((i % N) + N) % N;
    /* DTFS coefficient a_k = (1/N) Σ x[n] e^{−jk2πn/N}, summed directly. */
    const dtfs = (x, k) => { const N = x.length, {c, s} = trig(N); let re = 0, im = 0; for (let n = 0; n < N; n++) { const i = wrap(k * n, N); re += x[n] * c[i]; im -= x[n] * s[i]; } return {re: re / N, im: im / N}; };
    /* A real signal of period N from coefficients a_k = re + j·im given for k ≥ 0 (a_{−k} is the conjugate). */
    const synth = (N, coef) => { const {c, s} = trig(N); return Array.from({length: N}, (_, n) => sum(coef.map(([k, re, im]) => { const i = wrap(k * n, N); return k === 0 ? re : 2 * (re * c[i] - im * s[i]); }))); };
    const cosN = (N, f) => n => Math.cos(2 * Math.PI * f * n / N), sinN = (N, f) => n => Math.sin(2 * Math.PI * f * n / N);
    const tri = (peak, half) => Array.from({length: half + 1}, (_, k) => [k, peak * (1 - k / (half + 1)), 0]); // a real triangle of coefficients, |k| ≤ half
    chapter('mit602', {slug: 't7', title: 'Tutorial 7: Modulation and demodulation', short: 'Tutorial 7', word: 'problem', url: url('tutor07'), topic: 'modulation', level: 3, from: FROM, minutes: '15–20 min',
        prereq: T`Multiplying by $\cos(k_c\tfrac{2\pi}{N}n)$ moves a signal’s spectrum to $\pm k_c$ at half height; multiplying by $\sin$ does the same with factors $\mp j/2$, swapping real and imaginary parts. Demodulating with the same carrier puts half the signal back at baseband (and copies at $\pm 2k_c$), so the low-pass filter needs a gain of 2.`,
        idea: 'Shifting spectra up and down: cosine and sine carriers, phase errors, several carriers at once, and recovering a signal with a delay and the right filter gain.'}, [
        Q('1', {title: 'Modulating and demodulating a spectrum', level: 2, minutes: '10–15 min', figs: ['t7-1a', 't7-1b'], text: T`In the system of the first figure, $x[n]$ is multiplied by mod[n] to give chan[n], which is multiplied by demod[n] and low-pass filtered to give $y[n]$. The second figure shows the spectral coefficients of $x[n]$, with $N = 101$.
            (a) With mod[n] $= \cos(15\tfrac{2\pi}{101}n)$, where are the copies of $x$’s spectrum in chan[n] centred, and what are the peaks of their real and imaginary parts? (b) With demod[n] the same cosine, what is the peak of the real part of r[n]’s coefficients at baseband, and the peak of the copies at $\pm 30$? (c) What gain must the low-pass filter have for $y = x$, and what is the lowest index of the copy at $+30$, which its cutoff must stay below?
            (d) Now mod[n] $= \sin(15\tfrac{2\pi}{101}n)$ and demod[n] is still the cosine. What is $y[n]$?`,
            parts: [bnum('(a) Centre of the upper copy', 15), bnum('(a) Real peak', .5), bnum('(a) Imaginary peak, size', .25), bnum('(b) Baseband real peak', .5), bnum('(b) Real peak at ±30', .25), bnum('(c) Filter gain', 2), bnum('(c) Lowest index of the copy at +30', 26), bchoice('(d) $y[n]$', ['x[n]', 'x[n]/2', '−x[n]', 'zero'], 'zero')],
            hints: [T`$\cos\theta = \tfrac12(e^{j\theta} + e^{-j\theta})$: each copy is $x$’s spectrum at half height, so the real peak 1 becomes 0.5 and the imaginary peak 0.5 becomes 0.25.`, T`$\cos^2\theta = \tfrac12 + \tfrac12\cos 2\theta$. $x$ occupies $|k| \le 4$, so the copy at 30 spans 26 to 34. With a sine carrier, $\sin\theta\cos\theta = \tfrac12\sin 2\theta$ has no baseband term.`],
            steps: [T`(a) chan $= x\cos\theta$: copies of $x$’s spectrum at $\pm 15$, halved: real peak 0.5 and imaginary peaks $\pm 0.25$.`,
                T`(b) r $= x\cos^2\theta = \tfrac12x + \tfrac12x\cos 2\theta$: at baseband the real peak is 0.5; the copies at $\pm 30$ are halved again, peak 0.25.`,
                T`(c) A gain of 2 restores $x$. The copy at 30 occupies $k = 26$ to 34, so the cutoff must lie between 4 and 26 (for example 5).`,
                T`(d) r $= x\sin\theta\cos\theta = \tfrac12x\sin 2\theta$: only copies at $\pm 30$, nothing at baseband, so $y[n] = 0$. A 90° phase error between the carriers wipes out the signal.`],
            changes: 'The sketches are asked as centres, peak values and the filter’s gain and limits.',
            verify: () => { const N = 101, x = synth(N, [[0, 1, 0], [1, .8, -.5], [2, .6, -.4], [3, .4, -.3], [4, .2, -.2]]), c = cosN(N, 15), s = sinN(N, 15);
                const chan = x.map((v, n) => v * c(n)), r = chan.map((v, n) => v * c(n)), r2 = x.map((v, n) => v * s(n) * c(n));
                const mags = [...Array(51).keys()].map(k => Math.hypot(dtfs(chan, k).re, dtfs(chan, k).im)), centre = mags.indexOf(Math.max(...mags));
                const lo30 = [...Array(51).keys()].find(k => k > 10 && Math.hypot(dtfs(r, k).re, dtfs(r, k).im) > 1e-9);
                const base2 = Math.max(...[0, 1, 2, 3, 4].map(k => Math.hypot(dtfs(r2, k).re, dtfs(r2, k).im)));
                return [centre, dtfs(chan, 15).re, Math.abs(dtfs(chan, 16).im), dtfs(r, 0).re, dtfs(r, 30).re, 1 / (dtfs(r, 0).re / dtfs(x, 0).re), lo30, base2 < 1e-9 ? 'zero' : 'x[n]/2']; }}),
        Q('3', {title: 'Two carriers at once', figs: ['t7-3a', 't7-3b'], text: T`In the first figure every signal has period $N = 10\,000$ and the sampling rate is 10 000 samples per second, so a coefficient index is a frequency in Hz; $\Omega_a = 2\pi \times 1000/10\,000$. The input’s Fourier coefficients (second figure) are real, a triangle of height 1 that is nonzero only for $-100 \le k \le 100$.
            (a) At A, how many copies of the input’s spectrum are there, how high is each, and how wide (in Hz)? (b) At B, what is the peak of the coefficients at 0, 1000, 2000, 3000 and 4000 Hz?`,
            parts: [bnum('(a) Copies at A', 4), bnum('(a) Height of each', .5), bnum('(a) Width of each', 200, 'Hz'), bnum('(b) Peak at 0 Hz', 1), bnum('(b) Peak at 1000 Hz', .5), bnum('(b) Peak at 2000 Hz', .25), bnum('(b) Peak at 3000 Hz', .5), bnum('(b) Peak at 4000 Hz', .25)],
            printed: [4, .5, null, 1, .5, .25, .5, .25],
            hints: [T`Each cosine makes two half-height copies: at A there are copies at $\pm1000$ and $\pm2000$ Hz, as wide as the input.`, T`At B each of A’s four copies is copied again to $\pm1000$ and $\pm2000$ away, at half height (1/4). Count how many of the 16 land on each frequency and add.`],
            steps: [T`(a) $\cos\Omega_an + \cos2\Omega_an$ puts four copies at $\pm1000$ and $\pm2000$ Hz, each of height 0.5 and 200 Hz wide (−100 to +100 about its centre).`,
                T`(b) The 16 copies of height 0.25 land at $\pm1000 \pm 1000$, $\pm1000 \pm 2000$, $\pm2000 \pm 1000$ and $\pm2000 \pm 2000$. At 0: four of them, height 1. At 1000 and at 3000: two each, 0.5. At 2000 and at 4000: one each, 0.25 (and the same at the negative frequencies).`],
            changes: 'The sketches are asked as counts, heights and widths.',
            verify: () => { const N = 10000, x = synth(N, tri(1, 100)), A = x.map((v, n) => v * (cosN(N, 1000)(n) + cosN(N, 2000)(n))), B = A.map((v, n) => v * (cosN(N, 1000)(n) + cosN(N, 2000)(n)));
                const ks = [...Array(51).keys()].map(i => i * 100), peaksA = ks.filter(k => k > 0 && dtfs(A, k).re > .4).length * 2, nz = [...Array(301).keys()].filter(d => Math.abs(dtfs(A, 1000 + d - 150).re) > 1e-9), w = nz[nz.length - 1] - nz[0]; // from the lowest to the highest nonzero index of the copy at 1000
                return [peaksA, dtfs(A, 1000).re, w, ...[0, 1000, 2000, 3000, 4000].map(k => dtfs(B, k).re)]; }}),
        Q('4', {title: 'Quadrature carriers and a delay', level: 4, minutes: '20–25 min', figs: ['t7-4a', 't7-4b'], text: T`In the first figure every signal has period $N = 10\,000$, the sampling rate is 10 000 samples per second, and the carrier index is $k_m = 500$: $x_1$ rides on a sine carrier and $x_2$ on a cosine, and their sum is $y[n]$. The receiver delays $y$ by $M$ samples and multiplies it by the same sine and cosine to give $w[n]$ and $v[n]$. The second figure shows $y$’s coefficients; $x_1$ and $x_2$ have real coefficients.
            (a) With $M = 0$, what are the coefficients of $v$ and of $w$ at $k = 0$? (b) What is the peak of $x_1$’s coefficients? (c) $x_1$ can be recovered (delayed) by low-pass filtering $v$ if the delay is right. What is the smallest positive $M$ that works with a positive filter gain, and what gain does the filter need? (d) What smaller $M$ works if the gain may be negative?`,
            parts: [bnum('(a) $v$ at $k = 0$', 2), bnum('(a) $w$ at $k = 0$', 1), bnum('(b) Peak of $x_1$', 2), bnum('(c) Smallest $M$', 15, 'samples'), bnum('(c) Filter gain', 2), bnum('(d) $M$ with a negative gain', 5, 'samples')],
            printed: [null, null, null, 15, null, 5],
            hints: [T`A cosine carrier puts half of $x_2$’s (real) spectrum at $\pm500$; a sine carrier puts $\mp\tfrac j2$ of $x_1$’s there. So the real triangles (height 2) are $x_2$’s and the imaginary ones (height 1) are $x_1$’s.`, T`One sample of delay shifts the carrier’s phase by $500 \times 2\pi/10\,000 = \pi/10$. For $v$ to see $x_1$, the delayed sine must become a cosine: $\sin(\theta - M\pi/10) = \cos\theta$.`],
            steps: [T`(b) The imaginary part at +500 is $-\tfrac12 a_k(x_1)$, peaking at −1, so $x_1$ peaks at 2; the real part, $\tfrac12 a_k(x_2)$, peaks at 2, so $x_2$ peaks at 4.`,
                T`(a) $v = y\cos\theta = \tfrac12x_1\sin2\theta + \tfrac12x_2(1 + \cos2\theta)$: at $k = 0$, $\tfrac12 \times 4 = 2$. $w = y\sin\theta = \tfrac12x_1(1 - \cos2\theta) + \tfrac12x_2\sin2\theta$: at $k = 0$, $\tfrac12 \times 2 = 1$.`,
                T`(c) Delaying by $M$ gives carriers $\sin(\theta - M\pi/10)$ and $\cos(\theta - M\pi/10)$. With $M = 15$ the shift is $-3\pi/2$: the sine becomes $\cos\theta$ and the cosine $-\sin\theta$. Then $v = x_1[n-15]\cos^2\theta - x_2[n-15]\sin\theta\cos\theta$, whose baseband part is $\tfrac12x_1[n-15]$: a filter gain of 2 recovers $x_1$.`,
                T`(d) $M = 5$ shifts by $-\pi/2$: the sine becomes $-\cos\theta$, giving $-\tfrac12x_1[n-5]$ at baseband, which a gain of −2 recovers.`],
            changes: 'The sketches of (A) and (B) are asked as values at k = 0 and the peak of x₁; part (d) is the course’s closing note.',
            verify: () => { const N = 10000, x1 = synth(N, tri(2, 200)), x2 = synth(N, tri(4, 500)), s = sinN(N, 500), c = cosN(N, 500), y = x1.map((v, n) => v * s(n) + x2[n] * c(n));
                const at = (M, f) => n => y[((n - M) % N + N) % N] * f(n), v0 = y.map((_, n) => at(0, c)(n)), w0 = y.map((_, n) => at(0, s)(n));
                const pk = Math.max(...[0, 1, 2, 3].map(k => -2 * dtfs(y, 500 + k).im)); // x1’s coefficients, read back from the imaginary part
                const gainFor = M => { const v = y.map((_, n) => at(M, c)(n)), ks = [0, 37, 111], d = M => ks.map(k => { const a = dtfs(v, k), b = dtfs(x1, k), ph = -2 * Math.PI * k * M / N, bd = {re: b.re * Math.cos(ph) - b.im * Math.sin(ph), im: b.re * Math.sin(ph) + b.im * Math.cos(ph)}; return a.re / bd.re; });
                    const r = d(M); return r.every(q => Math.abs(q - r[0]) < 1e-6) && Math.abs(r[0]) > .1 ? 1 / r[0] : null; };
                let M1 = 1; while (!(gainFor(M1) > 0)) M1++; let M2 = 1; while (gainFor(M2) === null) M2++;
                return [dtfs(v0, 0).re, dtfs(w0, 0).re, pk, M1, gainFor(M1), M2]; }}),
        Q('5', {title: 'Finding the carriers from a spectrum', level: 4, minutes: '20–25 min', figs: ['t7-5a', 't7-5b'], text: T`In the first figure $N = 128$ and the sampling rate is 128 samples per second. $x_1$ and $x_2$ ride on carriers at $f_1$ and $f_2$, the sum is multiplied by a carrier at 25 to give A, and A is multiplied by a carrier at $f_3$ and low-pass filtered to give $y$. The second figure shows the Fourier coefficients at A when $x_1[n] = \alpha + \beta\cos(2\tfrac{2\pi}{N}n)$ and $x_2[n] = \tfrac12\cos(2\tfrac{2\pi}{N}n) + \tfrac12\sin(\tfrac{2\pi}{N}n)$.
            (a) What are $f_1$, $f_2$, $\alpha$ and $\beta$? (b) Now $x_1[n] = \tfrac12\cos(2\tfrac{2\pi}{N}n) + \tfrac12\sin(\tfrac{2\pi}{N}n)$, $x_2 = 0$ and $f_1 = 15$. For which two values of $f_3 < 64$ is $y = x_1$ with a well-designed filter, and what must the filter’s low-frequency gain be?`,
            parts: [bnum('(a) $f_1$', 10, 'Hz'), bnum('(a) $f_2$', 20, 'Hz'), bnum('(a) $\\alpha$', 2), bnum('(a) $\\beta$', 2), bnum('(b) Smaller $f_3$', 10, 'Hz'), bnum('(b) Larger $f_3$', 40, 'Hz'), bnum('(b) Filter gain', 4)],
            printed: [10, 20, 2, 2, 10, 40, 4],
            hints: [T`Two cosine carriers in a row each halve the spectrum and shift it: $x_1$’s lines end up at $25 \pm f_1$ (and the negatives) at a quarter height. The big lines at 15 and 35 are $\alpha$’s; the $\beta$ lines sit 2 Hz either side.`, T`$x_2$’s tiny lines (1/16) sit 1 and 2 Hz either side of $25 \pm f_2$. For (b), A $= x_1\cdot\tfrac12[\cos 10 + \cos 40]$ (in Hz): which $f_3$ brings one of those back to 0?`],
            steps: [T`(a) The tall lines at $\pm15$ and $\pm35$ are $25 \mp f_1$ and $25 + f_1$, so $f_1 = 10$. Their height $\alpha/4 = 0.5$ gives $\alpha = 2$; the side lines $\beta/8 = 0.25$ give $\beta = 2$.`,
                T`$x_2$’s lines centre on 5 and 45 $= 25 \mp 20$: $f_2 = 20$ (heights $\tfrac12 \times \tfrac12 \times \tfrac14 = \tfrac1{16}$, as plotted).`,
                T`(b) With $f_1 = 15$: $\cos15\cos25 = \tfrac12(\cos10 + \cos40)$. Multiplying by $\cos f_3$ brings a copy of $x_1$ to baseband when $f_3 = 10$ or $f_3 = 40$, at $\tfrac12 \times \tfrac12 = \tfrac14$ of its size, so the filter needs a gain of 4. (The other products land at 20, 30, 50 or 80 Hz, outside the filter.)`],
            changes: 'The sketch of (A) is left out.',
            verify: () => { const N = 128, n = [...Array(N).keys()], xa = n.map(i => 1), xb = n.map(i => Math.cos(2 * 2 * Math.PI * i / N)), x2 = n.map(i => .5 * Math.cos(2 * 2 * Math.PI * i / N) + .5 * Math.sin(2 * Math.PI * i / N));
                const spec = x => [...Array(64).keys()].filter(k => Math.hypot(dtfs(x, k).re, dtfs(x, k).im) > 1e-9).join(), atA = (x, f) => x.map((v, i) => v * cosN(N, f)(i) * cosN(N, 25)(i));
                const f1 = [...Array(63).keys()].map(f => f + 1).find(f => spec(atA(n.map((_, i) => xa[i] + xb[i]), f)) === '13,15,17,33,35,37'), f2 = [...Array(63).keys()].map(f => f + 1).find(f => spec(atA(x2, f)) === '3,4,6,7,43,44,46,47');
                const alpha = .5 / dtfs(atA(xa, f1), 15).re, beta = .25 / dtfs(atA(xb, f1), 13).re;
                const ok = [], x1 = x2, A = atA(x1, 15); let gain = 0; // (b): x1 now has x2’s old form
                for (let f3 = 1; f3 < 64; f3++) { const B = A.map((v, i) => v * cosN(N, f3)(i));
                    const c1 = dtfs(B, 1), c2 = dtfs(B, 2), s1 = dtfs(x1, 1), s2 = dtfs(x1, 2), q = c2.re / s2.re;
                    if (Math.abs(q) > 1e-9 && Math.abs(c1.im - q * s1.im) < 1e-9 && Math.abs(c1.re) < 1e-9 && [0, 3, 4, 5, 6, 7, 8].every(k => Math.hypot(dtfs(B, k).re, dtfs(B, k).im) < 1e-9)) { ok.push(f3); gain = 1 / q; } }
                return [f1, f2, alpha, beta, ok[0], ok[1], gain]; }}),
    ]);
}
