/* Richard Baraniuk et al., Signals and Systems (Rice University, OpenStax CNX; CC BY 3.0), via Engineering
   LibreTexts. The book covers signals, LTI systems, convolution, the four Fourier representations, sampling, and the
   Laplace and z-transforms, but sets almost no exercises (a handful of short in-text questions, several of which
   only ask "why?"). So most problems here are its worked examples, rebuilt as problems: the book's own setups, with
   the reader now doing the working. Each is named by its section ("section 4.8, worked example 1") and links to that
   section's page. The book's printed results are checked against ours (printed). Where the book works with symbols
   only (a, b, RC, α, M), values are chosen here, and each such item says so.
   The book's pages carry a fair number of slips; where a problem meets one, it uses the right value and the worked
   steps say what the book prints (for instance the convolution of two exponentials in 4.3, the Fourier-series table
   of 6.3, the zeros and region of convergence in 12.6).
   Every answer is worked out here, with verify() recomputing it another way: numerical integration for norms,
   Fourier coefficients and transforms, Runge–Kutta simulation of the circuits and differential equations,
   recursion for difference equations and inverse z-transforms, DFTs, brute-force scans for periods, aliases and
   peaks, and the pole–zero geometry for frequency responses.
   Left out: chapter 5 (an overview), the appendices (chapters 14 to 17: linear algebra, Hilbert spaces, analysis,
   software), the derivations, the Mathematica and LabVIEW demonstrations, and examples with nothing to work out
   (the rational-function examples of 11.7 and 12.7, the 11.4 copy of the inverse z-transform page with s written
   for z, and the matched-filter examples of 13.4, which are drawings; one with numbers is set in their place).
   Figures: the book's own, redrawn at twice the size. None shows an answer.
   One batch, Levels 1–3, starting at FROM, after every other book's start, so no day already shown changes. */
{
    const BB = 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Signal_Processing_and_Modeling/Signals_and_Systems_(Baraniuk_et_al.)/';
    const FROM = '2027-01-01'; // later than every other book's start, so no day already shown changes
    book('baraniuk', {
        title: 'Signals and Systems', short: 'Baraniuk, Signals and Systems', author: 'Richard Baraniuk et al.', kind: 'Open textbook (Rice)',
        url: BB, license: 'CC BY 3.0', licenseUrl: 'https://creativecommons.org/licenses/by/3.0/', chapterCount: 17, unit: 'problem', // mostly worked examples, not the book's exercises
        about: 'Rice University’s signals and systems text: signal norms and operations, linear time-invariant systems and convolution, differential and difference equations, Fourier series and transforms in continuous and discrete time, sampling and aliasing, the Laplace and z-transforms with poles, zeros and filters, and the FFT. The book sets almost no exercises, so these are its worked examples rebuilt as problems. Levels 1–3.',
        changes: 'A worked example from the book, rebuilt as a problem: the book’s setup, now for the reader to work out; where the book uses symbols only, values are chosen here. Named by its section. Wording edited and typeset; any figure is the book’s own. Answers worked out and checked independently; hints and worked steps added.'
    });
    const CH = {1: '01%3A_Introduction_to_Signals', 2: '02%3A_Introduction_to_Systems', 3: '03%3A_Time_Domain_Analysis_of_Continuous_Time_Systems',
        4: '04%3A_Time_Domain_Analysis_of_Discrete_Time_Systems', 6: '06%3A_Continuous_Time_Fourier_Series_(CTFS)', 7: '07%3A_Discrete_Time_Fourier_Series_(DTFS)',
        8: '08%3A_Continuous_Time_Fourier_Transform_(CTFT)', 10: '10%3A_Sampling_and_Reconstruction', 11: '11%3A_Laplace_Transform_and_Continuous_Time_System_Design',
        12: '12%3A_Z-Transform_and_Discrete_Time_System_Design', 13: '13%3A_Capstone_Signal_Processing_Topics'};
    const SEC = {};
    [['1.01', 'Signal_Classifications_and_Properties'], ['1.02', 'Signal_Size_and_Norms'], ['1.03', 'Signal_Operations'], ['1.09', 'Discrete_Time_Complex_Exponential'],
        ['2.02', 'Linear_Time_Invariant_Systems'], ['3.03', 'Continuous_Time_Convolution'], ['3.08', 'Solving_Linear_Constant_Coefficient_Differential_Equations'],
        ['4.03', 'Discrete_Time_Convolution'], ['4.08', 'Solving_Linear_Constant_Coefficient_Difference_Equations'],
        ['6.02', 'Continuous_Time_Fourier_Series_(CTFS)'], ['6.03', 'Common_Fourier_Series'], ['6.04', 'Properties_of_the_CTFS'], ['6.05', 'Continuous_Time_Circular_Convolution_and_the_CTFS'], ['6.07', 'Gibbs_Phenomena'],
        ['7.02', 'Discrete_Time_Fourier_Series_(DTFS)'], ['7.05', 'Discrete_Time_Circular_Convolution_and_the_DTFS'],
        ['8.02', 'Continuous_Time_Fourier_Transform_(CTFT)'], ['8.04', 'Properties_of_the_CTFT'],
        ['10.01', 'Signal_Sampling'], ['10.02', 'Sampling_Theorem'], ['10.05', 'Aliasing_Phenomena'], ['10.07', 'Discrete_Time_Processing_of_Continuous_Time_Signals'],
        ['11.05', 'Poles_and_Zeros_in_the_S-Plane'], ['11.06', 'Region_of_Convergence_for_the_Laplace_Transform'], ['11.08', 'Differential_Equations'], ['11.09', 'Continuous_Time_Filter_Design'],
        ['12.04', 'Inverse_Z-Transform'], ['12.05', 'Poles_and_Zeros_in_the_Z-Plane'], ['12.06', 'Region_of_Convergence_for_the_Z-Transform'], ['12.08', 'Difference_Equations'], ['12.09', 'Discrete_Time_Filter_Design'],
        ['13.01', 'DFT-_Fast_Fourier_Transform'], ['13.02', 'The_Fast_Fourier_Transform_(FFT)'], ['13.04', 'Matched_Filter_Detector']
    ].forEach(([s, name]) => { const [c, k] = s.split('.').map(Number); SEC[`${c}.${k}`] = `${CH[c]}/${s}%3A_${name}`; });
    const chUrl = c => BB + CH[c];
    Object.assign(BOOKS.baraniuk.figures, {
        '3.8.1': [240, 145, 'A series RLC circuit: a battery V (positive terminal at the top) drives a loop through a capacitor C, a resistor R and an inductor L.'],
        '6.5.1': [254, 96, 'A periodic square pulse train f(t): height 1 from −T/4 to T/4, zero from T/4 to 3T/4, repeating with period T; the time axis is marked at −T/2, −T/4, T/4 and T/2.'],
        '6.7.1': [200, 284, 'Four plots of a square wave between −1 and 1 (dashed) with its Fourier-series approximation (solid) over two periods, for K = 1, 5, 11 and 49 terms. The approximation hugs the square wave more closely as K grows, but each jump keeps a narrow overshoot on either side.'],
        '7.2.8': [350, 142, 'A periodic discrete-time square wave: samples equal to 1 from n = −N1 to N1, zero elsewhere, repeating every N samples (the next block of ones is centred on n = N).'],
        '11.9.3': [400, 150, 'Squared magnitude |H(ω)|² of lowpass Butterworth filters of order n = 1, 4 and 10, for frequency ω from 0 to 2 with the cutoff at ω = 1. All three start at 1 and pass through 0.5 at ω = 1; the higher the order, the flatter the passband and the steeper the fall.'],
        '11.9.5': [300, 226, 'Magnitude response of an analog Chebyshev lowpass filter, for ω from 0 to 3: in the passband (up to ω = 1) it ripples between 1 and about 0.89, marked "passband ripple", then falls steeply towards 0.'],
        '13.2.1': [340, 209, 'Signal-flow graph of a length-8 FFT. The inputs, in the order s0, s4, s2, s6, s1, s5, s3, s7, pass through four length-2 DFTs (butterflies with +1 and −1), then two length-4 stages with twiddle factors e^(−j0) and e^(−jπ/2), then a final stage with e^(−j0), e^(−jπ/2), e^(−jπ) and e^(−j3π/2), giving the outputs S0 to S7 in order.']
    });
    /* An item from a section, in book order (n counts up as the file goes). */
    let order = 0;
    const B = (sec, it) => ({n: ++order, sec, url: BB + SEC[sec], ...it});
    const deg = (label, v) => ({...bnum(label, v, '°'), abs: 0.2});
    const yesno = (label, ans) => bchoice(label, ['yes', 'no'], ans);
    const PI = Math.PI, TAU = 2 * PI, D = r => r * 180 / PI;
    const C = {c: (re, im = 0) => ({re, im}), add: (a, b) => ({re: a.re + b.re, im: a.im + b.im}), sub: (a, b) => ({re: a.re - b.re, im: a.im - b.im}),
        mul: (a, b) => ({re: a.re * b.re - a.im * b.im, im: a.re * b.im + a.im * b.re}), div: (a, b) => { const d = b.re * b.re + b.im * b.im; return {re: (a.re * b.re + a.im * b.im) / d, im: (a.im * b.re - a.re * b.im) / d}; },
        abs: a => Math.hypot(a.re, a.im), arg: a => Math.atan2(a.im, a.re), pol: (r, t) => ({re: r * Math.cos(t), im: r * Math.sin(t)}), exp: a => ({re: Math.exp(a.re) * Math.cos(a.im), im: Math.exp(a.re) * Math.sin(a.im)}),
        log: a => ({re: Math.log(Math.hypot(a.re, a.im)), im: Math.atan2(a.im, a.re)}), s: (k, a) => ({re: k * a.re, im: k * a.im})};
    /* Simpson's rule on [a, b] with n (even) panels; f may return a number or a complex {re, im}. */
    const simpson = (f, a, b, n = 2000) => {
        const h = (b - a) / n; let re = 0, im = 0;
        for (let i = 0; i <= n; i++) { const w = i === 0 || i === n ? 1 : i % 2 ? 4 : 2, v = f(a + i * h); if (typeof v === 'number') re += w * v; else { re += w * v.re; im += w * v.im; } }
        return typeof f(a) === 'number' ? re * h / 3 : {re: re * h / 3, im: im * h / 3};
    };
    /* Classical Runge–Kutta for x' = F(t, x) (x an array), from t0 to t1 in n steps; returns the states at every step. */
    const rk4 = (F, x0, t0, t1, n) => {
        const h = (t1 - t0) / n, out = [x0]; let x = x0;
        const add = (a, b, k) => a.map((v, i) => v + k * b[i]);
        for (let i = 0; i < n; i++) {
            const t = t0 + i * h, k1 = F(t, x), k2 = F(t + h / 2, add(x, k1, h / 2)), k3 = F(t + h / 2, add(x, k2, h / 2)), k4 = F(t + h, add(x, k3, h));
            x = x.map((v, j) => v + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j]));
            out.push(x);
        }
        return out;
    };
    /* DFT of a real or complex sequence (direct sums) and its inverse. */
    const dft = (x, inv = false) => { const N = x.length, z = x.map(v => typeof v === 'number' ? C.c(v) : v); return z.map((_, k) => { let s = C.c(0); z.forEach((v, n) => { s = C.add(s, C.mul(v, C.pol(1, (inv ? 1 : -1) * TAU * k * n / N))); }); return inv ? C.s(1 / N, s) : s; }); };
    const bis = NUM.bisect;

    /* ---- chapter 1 ---- */
    chapter('baraniuk', {no: 1, title: 'Introduction to Signals', url: chUrl(1), topic: 'signals', level: 1, from: FROM, minutes: '5–15 min',
        prereq: 'Integrals and sums of simple functions, cosines and complex exponentials.',
        idea: 'Signals are sorted by what they look like (periodic, causal, even or odd, finite or infinite) and measured by norms: the 1-norm adds up |f|, the 2-norm is the square root of the energy, and the ∞-norm is the peak. Shifting, scaling and reversing act on the time variable, and a discrete-time sinusoid is only periodic when its frequency is a rational multiple of 2π.'}, [
        B('1.1', {title: 'Classifying a signal', text: T`The book's example: the signal defined for all real $t$ by $$f(t) = \begin{cases} \dfrac{\sin(2\pi t)}{t} & t \ge 1 \\ 0 & t < 1 \end{cases}$$ Classify it: (a) periodic or aperiodic; (b) causal, anticausal or noncausal; (c) even, odd or neither; (d) finite or infinite length.`,
            parts: [bchoice('(a)', ['periodic', 'aperiodic'], 'aperiodic'), bchoice('(b)', ['causal', 'anticausal', 'noncausal'], 'causal'),
                bchoice('(c)', ['even', 'odd', 'neither'], 'neither'), bchoice('(d)', ['finite length', 'infinite length'], 'infinite length')],
            hints: [T`Periodic means $f(t + T) = f(t)$ for every $t$. What does the $1/t$ factor do as $t$ grows?`, T`Causal means zero for all $t < 0$.`, T`Compare $f(-2)$ with $f(2)$.`],
            steps: [T`(a) The sine repeats every second, but the $1/t$ envelope keeps shrinking, so no shift $T$ maps the signal onto itself: aperiodic.`,
                T`(b) $f(t) = 0$ for every $t < 1$, so certainly for every $t < 0$: causal.`,
                T`(c) $f(1.25) = \sin(2.5\pi)/1.25 = 0.8$, but $f(-1.25) = 0$, so $f(-t)$ is neither $f(t)$ nor $-f(t)$: neither.`,
                T`(d) It is defined, and nonzero almost everywhere, for all $t \ge 1$ up to infinity: infinite length. (The book adds that it is continuous time, analog and deterministic.)`],
            verify: () => {
                const f = t => t >= 1 ? Math.sin(TAU * t) / t : 0, ts = Array.from({length: 400}, (_, i) => -20 + i * 0.1 + 0.013);
                const periodic = Array.from({length: 2000}, (_, k) => 0.01 * (k + 1)).some(T => ts.every(t => Math.abs(f(t + T) - f(t)) < 1e-6));
                const causal = ts.every(t => t >= 0 || f(t) === 0), anti = ts.every(t => t <= 0 || f(t) === 0);
                const even = ts.every(t => Math.abs(f(-t) - f(t)) < 1e-9), odd = ts.every(t => Math.abs(f(-t) + f(t)) < 1e-9);
                const tail = [1e3, 1e5, 1e7].every(t => Math.abs(f(t + 0.25)) > 0);
                return [periodic ? 'periodic' : 'aperiodic', causal ? 'causal' : anti ? 'anticausal' : 'noncausal', even ? 'even' : odd ? 'odd' : 'neither', tail ? 'infinite length' : 'finite length'];
            }}),
        B('1.2', {title: 'Norms of 1/t and 1/n', text: T`Take $f(t) = 1/t$ for $t \ge 1$ (zero otherwise) and $x[n] = 1/n$ for $n \ge 1$ (zero otherwise). Is the 1-norm $\|f\|_1 = \int |f|\,dt$ finite or infinite? Find the 2-norms $\|f\|_2 = \left(\int |f|^2\,dt\right)^{1/2}$ and $\|x\|_2 = \left(\sum |x[n]|^2\right)^{1/2}$, and say whether $\|x\|_1$ is finite.`,
            parts: [bchoice('$\\|f\\|_1$ is', ['finite', 'infinite'], 'infinite'), bnum('$\\|f\\|_2$', 1), bnum('$\\|x\\|_2$', PI / Math.sqrt(6)), bchoice('$\\|x\\|_1$ is', ['finite', 'infinite'], 'infinite')], printed: [null, 1, PI * Math.sqrt(6) / 6, null],
            hints: [T`$\int_1^R dt/t = \ln R$. Does it settle as $R \to \infty$?`, T`$\int_1^\infty dt/t^2 = 1$, and $\sum_{n \ge 1} 1/n^2 = \pi^2/6$ (the Basel sum).`],
            steps: [T`$\|f\|_1 = \int_1^\infty \frac{dt}{t} = \lim_{R\to\infty} \ln R = \infty$.`, T`$\|f\|_2 = \left(\int_1^\infty \frac{dt}{t^2}\right)^{1/2} = 1^{1/2} = 1$. (Its peak, $\|f\|_\infty$, is also 1, at $t = 1$.)`,
                T`$\|x\|_2 = \left(\sum_{n=1}^\infty \frac{1}{n^2}\right)^{1/2} = \sqrt{\pi^2/6} = \pi/\sqrt6 = 1.283$ (the book writes $\pi\sqrt6/6$, the same number).`, T`$\|x\|_1 = \sum 1/n$, the harmonic series, grows like $\ln N$ without limit: infinite. So $f$ and $x$ have finite energy but are not absolutely integrable or summable.`],
            verify: () => {
                const L1 = R => simpson(u => 1, 0, Math.log(R), 200); // t = e^u: ∫ dt/t = ∫ du
                const grows = L1(1e6) - L1(1e3) > 5;
                const L2 = Math.sqrt(simpson(u => Math.exp(-u), 0, 40, 4000)); // ∫ dt/t² with t = e^u
                let s = 0; const N = 100000; for (let n = 1; n <= N; n++) s += 1 / (n * n); s += 1 / N - 1 / (2 * N * N) + 1 / (6 * N ** 3); // Euler–Maclaurin tail
                let h1 = 0, h2 = 0; for (let n = 1; n <= 1e6; n++) { h1 += 1 / n; if (n === 1e3) h2 = h1; }
                return [grows ? 'infinite' : 'finite', L2, Math.sqrt(s), h1 - h2 > 5 ? 'infinite' : 'finite'];
            }}),
        B('1.2', {title: 'Norms of a ramp', text: T`The book's other two examples: $f(t) = t$ on $-5 \le t \le 3$ (zero elsewhere), and $x[n] = n$ for the integers $-5 \le n \le 3$ (zero elsewhere). Find $\|f\|_1$, $\|f\|_2$, $\|x\|_1$ and $\|x\|_2$. (Both have $\|\cdot\|_\infty = 5$.)`,
            parts: [bnum('$\\|f\\|_1$', 17), bnum('$\\|f\\|_2$', Math.sqrt(152 / 3)), bnum('$\\|x\\|_1$', 21), bnum('$\\|x\\|_2$', Math.sqrt(69))], printed: [17, 7.12, 21, 8.31],
            hints: [T`Split $\int_{-5}^{3}|t|\,dt$ at $t = 0$: two triangles.`, T`$\int_{-5}^{3} t^2\,dt = \frac{3^3 - (-5)^3}{3}$.`, T`For the sequence, add $|n|$ and $n^2$ over $n = -5, \dots, 3$.`],
            steps: [T`$\|f\|_1 = \int_{-5}^{0}(-t)\,dt + \int_0^3 t\,dt = 12.5 + 4.5 = 17$.`, T`$\|f\|_2 = \left(\frac{27 + 125}{3}\right)^{1/2} = \sqrt{50.67} = 7.12$.`,
                T`$\|x\|_1 = 5 + 4 + 3 + 2 + 1 + 0 + 1 + 2 + 3 = 21$.`, T`$\|x\|_2 = (25 + 16 + 9 + 4 + 1 + 0 + 1 + 4 + 9)^{1/2} = \sqrt{69} = 8.31$. (The book defines $x[n]$ for $-5 < n < 3$ but sums from $-5$ to $3$; its numbers need the end points included, as here.)`],
            changes: 'The book’s two worked examples, rebuilt as one problem; the discrete signal includes both end points, as the book’s sums do. The rest as for the other problems.',
            verify: () => { const ns = Array.from({length: 9}, (_, i) => i - 5); return [simpson(t => Math.abs(t), -5, 0, 100) + simpson(t => t, 0, 3, 100), Math.sqrt(simpson(t => t * t, -5, 3, 100)), ns.reduce((s, n) => s + Math.abs(n), 0), Math.hypot(...ns)]; }}),
        B('1.3', {title: 'Shift, scale and reverse a pulse', text: T`The book shows how to sketch $f(at - b)$ from $f(t)$: first scale time by $a$, then shift by $b/a$. Try it on a pulse that is 1 for $0 \le t < 2$ s and zero elsewhere. (a) Over what times is $g(t) = f(3t - 6)$ nonzero (start and end)? (b) And $h(t) = f(1 - t/2)$, which reverses as well as dilates?`,
            parts: [bnum('(a) $g$ starts at', 2, 's'), bnum('(a) $g$ ends at', 8 / 3, 's'), bnum('(b) $h$ starts at', -2, 's'), bnum('(b) $h$ ends at', 2, 's')],
            hints: [T`$f(\text{argument})$ is nonzero while $0 \le \text{argument} < 2$. Solve that for $t$.`, T`Dividing by a negative number flips the inequalities.`],
            steps: [T`(a) $0 \le 3t - 6 < 2 \Rightarrow 6 \le 3t < 8 \Rightarrow 2 \le t < 8/3$. So $g$ runs from 2 s to 2.67 s: $f(3t)$ squeezes the 2 s pulse to 2/3 s, and replacing $t$ by $t - 2$ delays it by $b/a = 6/3 = 2$ s.`,
                T`(b) $0 \le 1 - t/2 < 2 \Rightarrow -1 \le -t/2 < 1 \Rightarrow -2 < t \le 2$. So $h$ runs from −2 s to 2 s: stretched to 4 s long and flipped in time.`],
            changes: 'The book’s worked example is a sketch with symbols only; the pulse and the values of a and b are chosen here. The rest as for the other problems.',
            verify: () => { const f = t => t >= 0 && t < 2 ? 1 : 0, span = g => { const ts = Array.from({length: 400001}, (_, i) => -10 + i * 5e-5).filter(t => g(t)); return [ts[0], ts.at(-1)]; }; return [...span(t => f(3 * t - 6)), ...span(t => f(1 - t / 2))]; }}),
        B('1.9', {kind: 'question', title: 'When is a discrete sinusoid periodic?', text: T`The book notes that $e^{j\omega n} = e^{j(\omega + 2\pi)n}$, so discrete-time frequencies 2π apart give the same samples, and that $\cos(\omega n)$ is periodic only when $\omega/2\pi$ is rational. (a) Which frequency $\omega$ between 0 and π gives the same samples as $\cos(9\pi n/4)$? (b) What is the fundamental period of $\cos(9\pi n/4)$? (c) And of $\cos(3\pi n/8)$? (d) Is $\cos(3n)$ periodic?`,
            parts: [bnum('(a) $\\omega$', PI / 4, 'rad/sample'), bnum('(b) Period', 8, 'samples'), bnum('(c) Period', 16, 'samples'), yesno('(d) Periodic?', 'no')],
            hints: [T`Subtract multiples of $2\pi$; a cosine also gives the same samples for $-\omega$.`, T`$\cos(\omega(n + N)) = \cos(\omega n)$ needs $\omega N$ to be a multiple of $2\pi$; take the smallest such $N$.`],
            steps: [T`(a) $9\pi/4 - 2\pi = \pi/4$, already between 0 and π: $\omega = \pi/4 = 0.785$ rad/sample.`, T`(b) $\frac{\pi}{4}N = 2\pi k$ first holds for $N = 8$.`,
                T`(c) $\frac{3\pi}{8}N = 2\pi k \Rightarrow N = 16k/3$, an integer first for $k = 3$: $N = 16$ (the cosine goes round 3 times in 16 samples).`, T`(d) $3N = 2\pi k$ would make $\pi = 3N/(2k)$ rational, which it is not: $\cos(3n)$ never repeats exactly, even though $\cos(3t)$ is periodic in continuous time.`],
            changes: 'A point the book’s text makes, rebuilt as a problem with values chosen here. Hints and worked steps added.',
            verify: () => {
                const same = (w1, w2) => Array.from({length: 40}, (_, n) => Math.abs(Math.cos(w1 * n) - Math.cos(w2 * n))).every(d => d < 1e-9);
                const w = Array.from({length: 4001}, (_, i) => i * PI / 4000).find(v => same(v, 9 * PI / 4));
                const period = (w0, max) => { for (let N = 1; N <= max; N++) if (Array.from({length: 60}, (_, n) => Math.abs(Math.cos(w0 * (n + N)) - Math.cos(w0 * n))).every(d => d < 1e-6)) return N; return null; };
                return [w, period(9 * PI / 4, 1000), period(3 * PI / 8, 1000), period(3, 20000) ? 'yes' : 'no'];
            }})
    ]);

    /* ---- chapter 2 ---- */
    chapter('baraniuk', {no: 2, title: 'Introduction to Systems', url: chUrl(2), topic: 'signals', level: 1, from: FROM, minutes: '5–15 min',
        prereq: 'What a function of a function means; the definitions of linearity and time invariance.',
        idea: 'A system is linear if it obeys scaling and superposition, time invariant if a delayed input gives the same output delayed, and BIBO stable if every bounded input gives a bounded output. Systems with both of the first two properties, LTI systems, are the ones the rest of the book can handle with convolution and transforms.'}, [
        B('2.2', {title: 'Which systems are LTI?', text: T`The book tests three systems for linearity and time invariance: $H_1(f(t)) = t\,f(t)$, $H_2(f(t)) = (f(t))^2$ and $H_3(f(t)) = 2f(t)$. Decide: (a) is $H_1$ linear, (b) is $H_1$ time invariant, (c) is $H_1$ BIBO stable (section 2.1), (d) is $H_2$ linear, (e) is $H_2$ time invariant, (f) is $H_3$ both linear and time invariant?`,
            parts: [yesno('(a) $H_1$ linear?', 'yes'), yesno('(b) $H_1$ time invariant?', 'no'), yesno('(c) $H_1$ BIBO stable?', 'no'), yesno('(d) $H_2$ linear?', 'no'), yesno('(e) $H_2$ time invariant?', 'yes'), yesno('(f) $H_3$ LTI?', 'yes')],
            hints: [T`Linear: $H(af + bg) = aH(f) + bH(g)$ for all signals and scalars. Try $f(t) = 2t$ for $H_2$.`, T`Time invariant: delaying the input by $T$ only delays the output by $T$. For $H_1$, compare $(t - T)f(t - T)$ with $t\,f(t - T)$.`, T`Stable: feed $H_1$ the bounded input $f(t) = 1$.`],
            steps: [T`(a) $H_1(af + bg) = t(af + bg) = a\,t f + b\,t g$: linear.`, T`(b) Delaying the output gives $(t - T)f(t - T)$; delaying the input first gives $t\,f(t - T)$. They differ for $T \ne 0$: time varying (the gain $t$ depends on the clock).`,
                T`(c) $f(t) = 1$ is bounded, but the output $t$ grows without bound: not BIBO stable.`, T`(d) $H_2(2t) = 4t^2 \ne 2t^2 = 2H_2(t)$: not linear.`, T`(e) $(f(t - T))^2$ either way round: time invariant.`, T`(f) $H_3$ passes both tests (a constant gain): an LTI system.`],
            changes: 'The book’s six worked examples, gathered into one problem, with BIBO stability (section 2.1) added. Hints and worked steps added.',
            verify: () => {
                const f = t => Math.sin(t) + 0.3 * Math.cos(2.7 * t), g = t => Math.exp(-t * t), ts = Array.from({length: 50}, (_, i) => -5 + i * 0.21), a = 1.7, b = -0.6, T0 = 0.8;
                const H = [(x, t) => t * x(t), (x, t) => x(t) ** 2, (x, t) => 2 * x(t)];
                const lin = h => ts.every(t => Math.abs(h(s => a * f(s) + b * g(s), t) - a * h(f, t) - b * h(g, t)) < 1e-9);
                const ti = h => ts.every(t => Math.abs(h(s => f(s - T0), t) - h(f, t - T0)) < 1e-9);
                const one = () => 1, peak = h => Math.max(...[1, 1e3, 1e6].map(t => Math.abs(h(one, t))));
                const yn = c => c ? 'yes' : 'no';
                return [yn(lin(H[0])), yn(ti(H[0])), yn(peak(H[0]) < 1e3), yn(lin(H[1])), yn(ti(H[1])), yn(lin(H[2]) && ti(H[2]))];
            }})
    ]);

    /* ---- chapter 3 ---- */
    chapter('baraniuk', {no: 3, title: 'Time Domain Analysis of Continuous Time Systems', url: chUrl(3), topic: 'signals', level: 1, from: FROM, minutes: '10–20 min',
        prereq: 'Integrating exponentials; first- and second-order linear differential equations; the series RLC circuit.',
        idea: 'An LTI system is fully described by its impulse response h(t): the output is the convolution y = x * h. Linear constant-coefficient differential equations are solved as a homogeneous part, built from the roots of the characteristic polynomial, plus a particular part that follows the input.'}, [
        B('3.3', {title: 'Step response of an RC circuit by convolution', text: T`The capacitor voltage of a series RC circuit has impulse response $h(t) = \frac{1}{RC}e^{-t/RC}u(t)$. The book convolves it with a unit step input $x(t) = u(t)$. Take $R = 10\ \text{k}\Omega$ and $C = 10\ \mu\text{F}$. Find the output $y = x * h$ at $t = 0.1$ s and at $t = 0.3$ s, and the time at which it reaches 0.9.`,
            parts: [bnum('$y(0.1\\ \\text{s})$', 1 - Math.exp(-1)), bnum('$y(0.3\\ \\text{s})$', 1 - Math.exp(-3)), bnum('Time to reach 0.9', 0.1 * Math.log(10), 's')],
            hints: [T`Reverse and slide the simpler signal, the step: $y(t) = \int_0^{t} \frac{1}{RC}e^{-\tau/RC}\,d\tau$ for $t > 0$.`, T`$RC = 10^4 \times 10^{-5} = 0.1$ s.`],
            steps: [T`$y(t) = \int_0^t \frac{1}{RC}e^{-\tau/RC}d\tau = 1 - e^{-t/RC}$ for $t > 0$ (and 0 before), with $RC = 0.1$ s.`, T`$y(0.1) = 1 - e^{-1} = 0.632$; $y(0.3) = 1 - e^{-3} = 0.950$.`, T`$1 - e^{-t/0.1} = 0.9 \Rightarrow t = 0.1\ln 10 = 0.230$ s.`],
            changes: 'The book’s worked example, with the values of R and C chosen here. The rest as for the other problems.',
            verify: () => { const RC = 0.1, y = t => simpson(tau => Math.exp(-tau / RC) / RC * (t - tau >= 0 ? 1 : 0), 0, t, 2000); return [y(0.1), y(0.3), bis(t => y(t) - 0.9, 0.01, 1, 50)]; }}),
        B('3.8', {title: 'Carbon-14 decay', text: T`The book models radioactive decay by $\frac{dx}{dt} + rx = 0$ and quotes $r = 1.21\times10^{-4}$ per year for carbon-14, with the natural concentration normalised to $x(0) = 1$. (a) What is the half-life? (b) What fraction is left after 10 000 years? (c) A sample has a quarter of the natural concentration: how old is it?`,
            parts: [bnum('(a) Half-life', Math.LN2 / 1.21e-4, 'years'), bnum('(b) Fraction left', Math.exp(-1.21)), bnum('(c) Age', Math.log(4) / 1.21e-4, 'years')],
            hints: [T`The characteristic equation is $\lambda + r = 0$, so $x(t) = e^{-rt}$.`, T`Half-life: $e^{-rt} = 1/2$. A quarter is two half-lives.`],
            steps: [T`$\lambda = -r$, so $x(t) = e^{-1.21\times10^{-4}\,t}$. (The book writes the root as $r$ and the solution as $c_1e^{rt}$, but then uses $e^{-1.21\times10^{-4}t}$: the minus sign belongs there.)`,
                T`(a) $t_{1/2} = \ln 2 / r = 0.6931/1.21\times10^{-4} = 5728$ years.`, T`(b) $x(10\,000) = e^{-1.21} = 0.298$.`, T`(c) $t = \ln 4 / r = 2t_{1/2} = 11\,457$ years.`],
            verify: () => { const r = 1.21e-4, xs = rk4((t, x) => [-r * x[0]], [1], 0, 30000, 3000), at = t => xs[Math.round(t / 10)][0], cross = v => { const i = xs.findIndex(x => x[0] < v); return 10 * (i - 1 + (xs[i - 1][0] - v) / (xs[i - 1][0] - xs[i][0])); }; return [cross(0.5), at(10000), cross(0.25)]; }}),
        B('3.8', {level: 2, title: 'Series RLC circuit switched onto a battery', figs: ['3.8.1'], text: T`For the series RLC circuit in the figure the book writes $L\ddot q + R\dot q + q/C = V$ for the capacitor charge $q$. Take $L = 10$ mH, $R = 50\ \Omega$, $C = 1\ \mu\text{F}$ and $V = 10$ V, with $q = 0$ and no current at $t = 0$. Find (a) the resonant frequency $\omega_0 = 1/\sqrt{LC}$, (b) the attenuation $\alpha = R/2L$, (c) the damping ratio $\zeta = \alpha/\omega_0$, (d) the ringing frequency $\omega_d = \sqrt{\omega_0^2 - \alpha^2}$, (e) the final charge, and (f) the peak charge.`,
            parts: [bnum('(a) $\\omega_0$', 1e4, 'rad/s'), bnum('(b) $\\alpha$', 2500, 's⁻¹'), bnum('(c) $\\zeta$', 0.25), bnum('(d) $\\omega_d$', Math.sqrt(1e8 - 2500 ** 2), 'rad/s'), bnum('(e) Final charge', 10, 'µC'), bnum('(f) Peak charge', 10 * (1 + Math.exp(-2500 * PI / Math.sqrt(1e8 - 2500 ** 2))), 'µC')],
            hints: [T`The characteristic roots are $\lambda = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}$; here $\alpha < \omega_0$, so they are complex.`, T`The particular solution for a constant $V$ is the constant $q_p = VC$.`,
                T`With complex roots, $q(t) = VC\left[1 - e^{-\alpha t}\left(\cos\omega_d t + \frac{\alpha}{\omega_d}\sin\omega_d t\right)\right]$; the first peak comes half a ringing period in, at $t = \pi/\omega_d$.`],
            steps: [T`(a) $\omega_0 = 1/\sqrt{10^{-2}\times10^{-6}} = 10^4$ rad/s.`, T`(b) $\alpha = 50/(2\times0.01) = 2500\ \text{s}^{-1}$.`,
                T`(c) $\zeta = 2500/10^4 = 0.25$. This is the quantity the book calls the attenuation factor, $\frac{R}{2}\sqrt{C/L}$; the $\alpha$ that appears in its roots $-\alpha \pm \sqrt{\alpha^2 - \omega_0^2}$ is $R/2L$.`,
                T`(d) $\omega_d = \sqrt{10^8 - 6.25\times10^6} = 9682$ rad/s: underdamped.`, T`(e) $q(\infty) = VC = 10 \times 10^{-6}$ C $= 10\ \mu$C.`,
                T`(f) At $t = \pi/\omega_d$ the sine term is zero and the cosine is −1: $q = VC(1 + e^{-\alpha\pi/\omega_d}) = 10(1 + e^{-0.811}) = 14.4\ \mu$C, an overshoot of 44 %.`],
            changes: 'The book’s worked example sets up the equation with symbols only; the component values are chosen here. The rest as for the other problems.',
            // simulate the circuit and read the ringing off the waveform: peak times give ω_d, successive overshoots give α
            verify: () => {
                const L = 0.01, R = 50, Cc = 1e-6, V = 10, dt = 2e-8, n = 400000, qs = rk4((t, x) => [x[1], (V - R * x[1] - x[0] / Cc) / L], [0, 0], 0, n * dt, n).map(x => x[0] * 1e6);
                const peaks = []; for (let i = 1; i < qs.length - 1 && peaks.length < 2; i++) if (qs[i] > qs[i - 1] && qs[i] >= qs[i + 1]) peaks.push(i);
                const tp = peaks[0] * dt, Td = (peaks[1] - peaks[0]) * dt, qf = qs.at(-1), wd = TAU / Td, al = Math.log((qs[peaks[0]] - qf) / (qs[peaks[1]] - qf)) / Td, w0 = Math.hypot(al, wd);
                return [w0, al, al / w0, PI / tp, qf, qs[peaks[0]]];
            }})
    ]);

    /* ---- chapter 4 ---- */
    chapter('baraniuk', {no: 4, title: 'Time Domain Analysis of Discrete Time Systems', url: chUrl(4), topic: 'signals', level: 1, from: FROM, minutes: '10–20 min',
        prereq: 'Geometric series, recursion, and quadratic equations.',
        idea: 'In discrete time the output of an LTI system is the convolution sum y[n] = Σ x[k]h[n − k]. Linear constant-coefficient difference equations are solved like differential equations: powers λⁿ of the characteristic roots for the homogeneous part, plus a particular part that the input drives, with the initial conditions fixing the constants.'}, [
        B('4.3', {title: 'Convolving two decaying exponentials', text: T`The book convolves the impulse response of an echo system, $h[n] = a^n u[n]$, with the input $x[n] = b^n u[n]$. Take $a = 0.5$ and $b = 0.8$. Find $y[1]$ and $y[3]$ of $y = x * h$, and the sum of all the output samples, $\sum_n y[n]$.`,
            parts: [bnum('$y[1]$', 1.3), bnum('$y[3]$', (0.8 ** 4 - 0.5 ** 4) / 0.3), bnum('$\\sum y[n]$', 10)],
            hints: [T`$y[n] = \sum_{k=0}^{n} a^k b^{n-k} = b^n \sum_{k=0}^{n} (a/b)^k$ for $n \ge 0$, a geometric series.`, T`The sum of a convolution is the product of the sums: $\sum y = \left(\sum x\right)\left(\sum h\right)$.`],
            steps: [T`$y[n] = b^n\frac{1 - (a/b)^{n+1}}{1 - a/b} = \frac{b^{n+1} - a^{n+1}}{b - a}$ for $n \ge 0$. (The book writes the sum as $\sum (ab)^k$ and gets $\frac{1 - (ab)^{n+1}}{1 - ab}$, which is not right: the terms are $a^k b^{n-k}$, not $(ab)^k$.)`,
                T`$y[1] = \frac{0.64 - 0.25}{0.3} = 1.3$ (directly: $a^0b^1 + a^1b^0 = 0.8 + 0.5$).`, T`$y[3] = \frac{0.8^4 - 0.5^4}{0.3} = \frac{0.4096 - 0.0625}{0.3} = 1.157$.`, T`$\sum y = \frac{1}{1 - a}\cdot\frac{1}{1 - b} = 2 \times 5 = 10$.`],
            changes: 'The book’s worked example, with values of a and b chosen here and its closed form corrected. The rest as for the other problems.',
            verify: () => { const a = 0.5, b = 0.8, y = n => { let s = 0; for (let k = 0; k <= n; k++) s += a ** k * b ** (n - k); return s; }; let tot = 0; for (let n = 0; n < 400; n++) tot += y(n); return [y(1), y(3), tot]; }}),
        B('4.8', {title: 'The Fibonacci sequence in closed form', text: T`The book solves $y(n) - y(n-1) - y(n-2) = 0$ with $y(0) = 0$, $y(1) = 1$ as $y(n) = c_1\lambda_1^n + c_2\lambda_2^n$. Find (a) the larger root $\lambda_1$, (b) its coefficient $c_1$, and use the closed form to find (c) $y(20)$ and (d) $y(30)$.`,
            parts: [bnum('(a) $\\lambda_1$', (1 + Math.sqrt(5)) / 2), bnum('(b) $c_1$', 1 / Math.sqrt(5)), bround('(c) $y(20)$', '6765'), bround('(d) $y(30)$', '832040')], printed: [null, Math.sqrt(5) / 5, null, null],
            hints: [T`The characteristic polynomial is $\lambda^2 - \lambda - 1 = 0$.`, T`$y(0) = 0$ gives $c_2 = -c_1$; then $y(1) = c_1(\lambda_1 - \lambda_2) = 1$.`, T`Since $|\lambda_2| < 1$, $y(n)$ is the whole number nearest $c_1\lambda_1^n$.`],
            steps: [T`(a) $\lambda = \frac{1 \pm \sqrt5}{2}$: $\lambda_1 = 1.618$ (the golden ratio) and $\lambda_2 = -0.618$.`, T`(b) $c_1 = \frac{1}{\lambda_1 - \lambda_2} = \frac{1}{\sqrt5} = 0.4472$ ($= \sqrt5/5$, as the book prints), $c_2 = -0.4472$.`,
                T`(c) $y(20) = 0.4472 \times 1.618^{20} - 0.4472\times(-0.618)^{20} = 6765.00003 - 0.00003 = 6765$.`, T`(d) $y(30) = 832\,040$. The growth is set by the larger root alone: each term is about 1.618 times the one before.`],
            verify: () => { const y = [0, 1]; for (let n = 2; n <= 40; n++) y.push(y[n - 1] + y[n - 2]); /* the ratio of neighbours tends to λ1, and y(n)/λ1ⁿ to c1 */ const r = y[40] / y[39]; return [r, y[40] / r ** 40, y[20], y[30]]; }}),
        B('4.8', {level: 2, title: 'A feedback system with an initial condition', text: T`The book's second example is the feedback system $y(n) - a\,y(n-1) = x(n)$, whose general solution is $y(n) = c_1a^n + x(n) * a^n u(n)$. Take $a = 0.9$, a step input $x(n) = u(n)$, and an output that was $y(-1) = 5$ before the step arrived. Find (a) $c_1$, (b) $y(10)$, and (c) the value $y(n)$ settles to.`,
            parts: [bnum('(a) $c_1$', 4.5), bnum('(b) $y(10)$', 4.5 * 0.9 ** 10 + (1 - 0.9 ** 11) / 0.1), bnum('(c) Final value', 10)],
            hints: [T`For $n \ge 0$, $u(n) * a^n u(n) = \sum_{k=0}^{n} a^k = \frac{1 - a^{n+1}}{1 - a}$; at $n = -1$ it is still 0.`, T`So $y(-1) = c_1 a^{-1}$.`],
            steps: [T`(a) At $n = -1$ only the homogeneous part is present: $5 = c_1/0.9$, so $c_1 = 4.5$. (Check: $y(0) = 0.9 \times 5 + 1 = 5.5 = 4.5 + 1$.)`,
                T`(b) $y(10) = 4.5 \times 0.9^{10} + \frac{1 - 0.9^{11}}{0.1} = 1.569 + 6.862 = 8.431$.`, T`(c) As $n \to \infty$, $0.9^n \to 0$: $y \to \frac{1}{1 - 0.9} = 10$, the DC gain times the step. The initial condition dies away; it does not change where the output ends up.`],
            changes: 'The book’s worked example leaves a, the input and the initial condition open; they are chosen here. The rest as for the other problems.',
            verify: () => { const a = 0.9, y = [5]; for (let n = 0; n <= 3000; n++) y.push(a * y[n] + 1); /* y[k] holds y(k − 1) */ const yp = n => (1 - a ** (n + 1)) / (1 - a); return [(y[4] - yp(3)) / a ** 3, y[11], y.at(-1)]; }})
    ]);

    /* ---- chapter 6 ---- */
    const gibbs = K => { const t = 1 / (2 * (K + 1)); let v = 0; for (let k = 1; k <= K; k += 2) v += Math.sin(TAU * k * t) / k; return 4 / PI * v; }; // the first peak of the square wave's partial sum
    const cn = (f, k, pieces = [[0, 1]], n = 4000) => pieces.reduce((s, [a, b]) => C.add(s, simpson(t => C.s(f(t), C.pol(1, -TAU * k * t)), a, b, n)), C.c(0)); // Fourier coefficient over one period [0, 1)
    chapter('baraniuk', {no: 6, title: 'Continuous Time Fourier Series (CTFS)', url: chUrl(6), topic: 'signals', level: 1, from: FROM, minutes: '10–20 min',
        prereq: 'Euler’s formula, integrating complex exponentials, and the sum of 1/n².',
        idea: 'A periodic signal is a sum of harmonics, f(t) = Σ cₙ e^{jω₀nt}, with cₙ = (1/T)∫₀ᵀ f(t)e^{−jω₀nt} dt. Symmetry decides whether the cₙ are real or imaginary, Parseval’s theorem shares the power among the harmonics, circular convolution multiplies the coefficients, and at a jump the partial sums overshoot by about 9 % however many terms are kept.'}, [
        B('6.2', {title: 'A sinusoid as two complex exponentials', text: T`The book uses Euler's formula to write $\cos\omega t + \sin\omega t = \frac{1-j}{2}e^{j\omega t} + \frac{1+j}{2}e^{-j\omega t}$. Find the magnitude and angle of the coefficient $c_1 = \frac{1-j}{2}$, and write the signal as a single cosine $A\cos(\omega t + \varphi)$: find $A$ and $\varphi$.`,
            parts: [bnum('$|c_1|$', Math.SQRT1_2), deg('$\\angle c_1$', -45), bnum('$A$', Math.SQRT2), deg('$\\varphi$', -45)],
            hints: [T`$|c_1| = \frac{\sqrt{1^2 + 1^2}}{2}$; the angle of $1 - j$ is in the fourth quadrant.`, T`A real signal has $c_{-1} = c_1^*$, and then $c_1e^{j\omega t} + c_1^*e^{-j\omega t} = 2|c_1|\cos(\omega t + \angle c_1)$.`],
            steps: [T`$|c_1| = \sqrt2/2 = 0.707$ and $\angle c_1 = \arctan(-1/1) = -45°$.`, T`$c_{-1} = \frac{1+j}{2} = c_1^*$, as it must be for a real signal.`, T`So $\cos\omega t + \sin\omega t = 2(0.707)\cos(\omega t - 45°) = \sqrt2\cos(\omega t - 45°)$: $A = 1.414$, $\varphi = -45°$.`],
            changes: 'The book’s worked example (one line), rebuilt as a problem. Hints and worked steps added.',
            verify: () => { const f = t => Math.cos(TAU * t) + Math.sin(TAU * t), c1 = cn(f, 1); let best = -9, tb = 0; for (let i = 0; i < 100000; i++) { const t = i / 100000, v = f(t); if (v > best) { best = v; tb = t; } } return [C.abs(c1), D(C.arg(c1)), best, -360 * tb]; }}),
        B('6.2', {level: 2, title: 'Fourier coefficients of a square wave', text: T`The book's square wave is $x(t) = 1/2$ for $0 \le t \le 1/2$ and $-1/2$ for $1/2 < t < 1$, repeated with period 1. Find $|c_1|$, $\angle c_1$ and $|c_3|$. Then use Parseval's theorem (section 6.4): what fraction of the wave's average power is in the fundamental pair $c_{\pm1}$?`,
            parts: [bnum('$|c_1|$', 1 / PI), deg('$\\angle c_1$', -90), bnum('$|c_3|$', 1 / (3 * PI)), bnum('Power fraction', 8 / PI ** 2)], printed: [1 / PI, -90, 1 / (3 * PI), null],
            hints: [T`$c_k = \int_0^{1/2}\tfrac12 e^{-j2\pi kt}dt - \int_{1/2}^{1}\tfrac12 e^{-j2\pi kt}dt$.`, T`The average power is $\int_0^1 |x|^2 dt = 1/4$; the pair $c_{\pm1}$ carries $2|c_1|^2$.`],
            steps: [T`Integrating, $c_k = \frac{j(-1 + e^{j\pi k})}{2\pi k}$: zero for even $k$ and $-j/(\pi k)$ for odd $k$, as the book finds.`, T`$c_1 = -j/\pi$: $|c_1| = 0.318$, $\angle c_1 = -90°$ (the wave is odd about its midpoint, so its harmonics are sines). $|c_3| = 1/(3\pi) = 0.106$.`,
                T`Power: $2|c_1|^2 = 2/\pi^2 = 0.2026$ out of $1/4$, so $8/\pi^2 = 0.811$: 81 % of the power is in the fundamental, and the 1/k² fall of $|c_k|^2$ shares the rest.`],
            changes: 'The book’s worked example, with the power fraction (Parseval’s theorem, section 6.4) added. Hints and worked steps added.',
            verify: () => { const x = t => t <= 0.5 ? 0.5 : -0.5, P = [[0, 0.5], [0.5 + 1e-12, 1]], c1 = cn(x, 1, P), c3 = cn(x, 3, P); return [C.abs(c1), D(C.arg(c1)), C.abs(c3), 2 * C.abs(c1) ** 2 / P.reduce((a, [lo, hi]) => a + simpson(t => x(t) ** 2, lo, hi, 100), 0)]; }}),
        B('6.3', {level: 2, title: 'Checking a table of Fourier series', text: T`The book tabulates the coefficients of some common waves, each given over one period $0 \le t < 1$. Work them out yourself: (a) $|c_1|$ for the square wave equal to 1 for $t \le 1/2$ and −1 after; (b) $c_0$ and (c) $c_1$ for the triangle equal to $t$ for $t \le 1/2$ and $1 - t$ after; (d) $c_0$ and (e) $|c_1|$ for the sawtooth $x(t) = t$.`,
            parts: [bnum('(a) Square $|c_1|$', 2 / PI), bnum('(b) Triangle $c_0$', 0.25), bnum('(c) Triangle $c_1$', -1 / PI ** 2), bnum('(d) Sawtooth $c_0$', 0.5), bnum('(e) Sawtooth $|c_1|$', 1 / TAU)],
            hints: [T`The square wave is twice the one in section 6.2.`, T`$c_0$ is the average value over a period.`, T`For the sawtooth, $\int_0^1 t e^{-j2\pi t}dt$ by parts: $\frac{t e^{-j2\pi t}}{-j2\pi}\Big|_0^1 - \int_0^1 \frac{e^{-j2\pi t}}{-j2\pi}dt$.`],
            steps: [T`(a) Twice section 6.2's wave: $c_k = -2j/(\pi k)$ for odd $k$, so $|c_1| = 2/\pi = 0.637$. The table prints $4/(\pi k)$, which is the amplitude $b_k$ of the sine series $\sum b_k\sin(2\pi kt)$, twice $|c_k|$.`,
                T`(b) The triangle averages $1/4$. (c) It is even about $t = 1/2$, so its coefficients are real: $c_k = -\frac{1}{\pi^2k^2}$ for odd $k$, $c_1 = -0.101$. The table's $-8\sin(k\pi/2)/(\pi k)^2$ belongs to a triangle four times as tall, written as a sine series.`,
                T`(d) The sawtooth averages $1/2$. (e) By parts, $c_k = \frac{j}{2\pi k}$, so $|c_1| = 1/(2\pi) = 0.159$. The table lists the sawtooth as $t/2$ (which would average 1/4) with $-1/(\pi k)$.`],
            changes: 'The book’s table of common Fourier series, turned into a problem; its entries use other scalings (or have slips), so the answers here are worked out from the waves as defined. Hints and worked steps added.',
            verify: () => { const sq = t => t <= 0.5 ? 1 : -1, tri = t => t <= 0.5 ? t : 1 - t, P = [[0, 0.5], [0.5 + 1e-12, 1]]; return [C.abs(cn(sq, 1, P)), cn(tri, 0, P).re, cn(tri, 1, P).re, cn(t => t, 0).re, C.abs(cn(t => t, 1))]; }}),
        B('6.4', {level: 2, kind: 'exercise', title: 'Which coefficients give finite energy?', text: T`The book's exercises: if $c_n = 1/n$ for every $n \ne 0$ (and $c_0 = 0$), is $f \in L^2([0, T])$? And if $c_n = 1/\sqrt{|n|}$? By Parseval's theorem the mean-square value is $\frac1T\int_0^T |f|^2 dt = \sum_n |c_n|^2$. (a) Is the first $f$ in $L^2$? (b) Find its mean-square value. (c) Is the second $f$ in $L^2$?`,
            parts: [yesno('(a) $c_n = 1/n$: in $L^2$?', 'yes'), bnum('(b) Mean-square value', PI ** 2 / 3), yesno('(c) $c_n = 1/\\sqrt{|n|}$: in $L^2$?', 'no')],
            hints: [T`$\sum_{n \ne 0} 1/n^2 = 2\sum_{n\ge1}1/n^2 = 2\cdot\pi^2/6$.`, T`$\sum 1/|n|$ is the harmonic series, twice over.`],
            steps: [T`(a), (b) $\sum_{n\ne0}|c_n|^2 = 2\sum_{n\ge1}\frac{1}{n^2} = \frac{\pi^2}{3} = 3.29$, finite: yes, $f \in L^2$. (The book's answer says $|c_n|^2 = 1/n$ "is summable"; it is $1/n^2$ that is summable.)`,
                T`This $f$ is a sawtooth: $\sum_{n\ne0}e^{jn\theta}/n = j(\pi - \theta)$ for $0 < \theta < 2\pi$ (with $\theta = 2\pi t/T$), whose mean square is indeed $\frac{1}{2\pi}\int_0^{2\pi}(\pi - \theta)^2d\theta = \pi^2/3$.`,
                T`(c) $|c_n|^2 = 1/|n|$, and the harmonic series diverges: no. Coefficients must fall faster than $1/\sqrt{n}$ for finite energy.`],
            changes: 'Two of the book’s exercises, combined; the mean-square value is added. Hints and worked steps added.',
            verify: () => { const ms = simpson(th => (PI - th) ** 2, 0, TAU, 200) / TAU; let h = 0, h1 = 0; for (let n = 1; n <= 1e6; n++) { h += 2 / n; if (n === 1000) h1 = h; } let s = 0; for (let n = 1; n <= 1e6; n++) s += 2 / (n * n); return [s < 4 ? 'yes' : 'no', ms, h - h1 > 10 ? 'no' : 'yes']; }}),
        B('6.5', {level: 3, kind: 'exercise', title: 'Circular convolution multiplies the coefficients', figs: ['6.5.1'], text: T`The book's square pulse train $f(t)$ (figure) has period $T$ and height 1 for $|t| < T/4$; take $T = 1$ s. (a) Find its coefficient $c_1$. Circularly convolving the pulse train with itself, $\int_0^T f(\tau)f(t - \tau)\,d\tau$, gives a triangle train whose coefficients are $a_n = c_n^2$ (with $T = 1$). Find (b) $a_1$ and (c) the triangle's peak value. The book's exercise then convolves the square and the triangle: find that signal's (d) $c_0$ and (e) $c_1$.`,
            parts: [bnum('(a) $c_1$', 1 / PI), bnum('(b) $a_1$', 1 / PI ** 2), bnum('(c) Triangle peak', 0.5), bnum('(d) $b_0$', 0.125), bnum('(e) $b_1$', 1 / PI ** 3)],
            hints: [T`$c_n = \int_{-1/4}^{1/4} e^{-j2\pi nt}dt = \frac{\sin(\pi n/2)}{\pi n}$, and $c_0 = 1/2$.`, T`The triangle's peak, at $t = 0$, is $\int_0^1 f(\tau)f(-\tau)d\tau$: the overlap of the pulse with itself.`, T`Convolving once more multiplies by $c_n$ again: $b_n = c_n^3$.`],
            steps: [T`(a) $c_n = \frac{\sin(\pi n/2)}{\pi n}$, so $c_1 = 1/\pi = 0.318$ and $c_0 = 1/2$, the average. (The book gives $c_0 = 1/T$, which would be 1 here; a pulse that is on half the time averages 1/2.)`,
                T`(b) $a_1 = c_1^2 = 1/\pi^2 = 0.101$, and $a_0 = 1/4$.`, T`(c) At $t = 0$ the pulse overlaps itself completely: peak $= \int_{-1/4}^{1/4}1\,d\tau = 0.5$. The triangle falls to zero at $t = \pm1/2$.`,
                T`(d) $b_0 = c_0^3 = 1/8$. (The book's answer leaves $n = 0$ without a value because its formula $\frac18\frac{\sin^3(\pi n/2)}{(\pi n/2)^3}$ is 0/0 there; its limit is the 1/8 found here.) (e) $b_1 = c_1^3 = 1/\pi^3 = 0.0323$.`],
            changes: 'The book’s exercise, with T = 1 s and the step from its text before it; its value for c₀ is corrected. Hints and worked steps added.',
            // sample one period, convolve circularly by direct sums, then take the DFT
            verify: () => {
                const N = 2048, f = Array.from({length: N}, (_, k) => { const m = Math.min(k, N - k); return m < N / 4 ? 1 : m === N / 4 ? 0.5 : 0; });
                const conv = (x, y) => x.map((_, n) => { let s = 0; for (let m = 0; m < N; m++) s += x[m] * y[(n - m + N) % N]; return s / N; });
                const tri = conv(f, f), third = conv(f, tri), coef = (x, k) => { let re = 0; x.forEach((v, n) => { re += v * Math.cos(TAU * k * n / N); }); return re / N; };
                return [coef(f, 1), coef(tri, 1), tri[0], coef(third, 0), coef(third, 1)];
            }}),
        B('6.7', {level: 3, title: 'The Gibbs overshoot', figs: ['6.7.1'], text: T`The book's figure shows the Fourier series of a square wave, equal to 1 for $0 < t < T/2$ and −1 for $T/2 < t < T$, cut off after a few terms; each jump keeps a narrow overshoot. With $T = 1$ s the partial sum up to the $K$th harmonic is $s_K(t) = \frac{4}{\pi}\sum_{k\ \text{odd} \le K}\frac{\sin 2\pi kt}{k}$. For $K = 49$ find (a) the time of the first peak after the jump at $t = 0$ and (b) its height, and (c) the overshoot as a percentage of the jump (from −1 to 1). For $K = 99$ find (d) the time and (e) the height of the first peak.`,
            parts: [bnum('(a) $K = 49$: time', 1 / 100, 's'), bnum('(b) $K = 49$: height', gibbs(49)), bnum('(c) Overshoot', (gibbs(49) - 1) / 2 * 100, '%'), bnum('(d) $K = 99$: time', 1 / 200, 's'), bnum('(e) $K = 99$: height', gibbs(99))],
            hints: [T`$\frac{d s_K}{dt} = 8\sum_{k\ \text{odd}\le K}\cos 2\pi kt = \frac{4\sin(2\pi(K+1)t)}{\sin 2\pi t}$, which first vanishes at $2\pi(K+1)t = \pi$.`, T`Evaluate the sum there: $s_K = \frac4\pi\sum_{k\ \text{odd}\le K}\frac{\sin(k\pi/(K+1))}{k}$.`],
            steps: [T`(a) The first peak is at $t = \frac{1}{2(K+1)} = \frac{1}{100}$ s.`, T`(b) $s_{49}(0.01) = \frac4\pi\left(\sin\frac{\pi}{50} + \frac13\sin\frac{3\pi}{50} + \dots + \frac1{49}\sin\frac{49\pi}{50}\right) = 1.179$.`,
                T`(c) $(1.179 - 1)/2 = 8.96$ % of the jump.`, T`(d), (e) Doubling the harmonics halves the time, to 0.005 s, but the height stays at 1.179. As $K \to \infty$ it tends to $\frac2\pi\int_0^\pi\frac{\sin x}{x}dx = 1.1790$, an 8.95 % overshoot: the wiggle gets narrower but never lower. This is why the book redefines equality for Fourier series as zero rms error rather than equality at every point.`],
            changes: 'The book discusses the overshoot from its figure; the numbers asked for here are worked out for this problem. Hints and worked steps added.',
            verify: () => { const s = (t, K) => { let v = 0; for (let k = 1; k <= K; k += 2) v += Math.sin(TAU * k * t) / k; return 4 / PI * v; }; const peak = K => { let best = 0, tb = 0; for (let i = 1; i <= 40000; i++) { const t = i * 5e-7, v = s(t, K); if (v > best) { best = v; tb = t; } } return [tb, best]; }; const [t1, p1] = peak(49), [t2, p2] = peak(99); return [t1, p1, (p1 - 1) / 2 * 100, t2, p2]; }})
    ]);

    /* ---- chapter 7 ---- */
    chapter('baraniuk', {no: 7, title: 'Discrete Time Fourier Series (DTFS)', url: chUrl(7), topic: 'signals', level: 2, from: FROM, minutes: '10–20 min',
        prereq: 'Geometric sums, complex exponentials and modular (wrap-around) indexing.',
        idea: 'A periodic sequence of period N is a sum of N harmonics, c[k] = (1/N)Σ f[n]e^{−j2πkn/N}, and the coefficients repeat every N. Circular convolution, where indices wrap round modulo N, corresponds to multiplying the DFTs, and it equals ordinary convolution only if N is long enough to hold the whole result.'}, [
        B('7.2', {title: 'DTFS of a discrete square wave', figs: ['7.2.8'], text: T`The book's discrete-time square wave (figure) is 1 for $-N_1 \le n \le N_1$ and 0 for the rest of each period of $N$ samples. Summing the geometric series it finds $c_k = \frac1N\frac{\sin(\pi k(2N_1+1)/N)}{\sin(\pi k/N)}$ for $k \ne 0$. Take $N = 8$ and $N_1 = 1$. Find $c_0$, $c_1$, $c_2$ and $c_4$.`,
            parts: [bnum('$c_0$', 3 / 8), bnum('$c_1$', Math.sin(3 * PI / 8) / Math.sin(PI / 8) / 8), bnum('$c_2$', 1 / 8), bnum('$c_4$', -1 / 8)],
            hints: [T`$c_0$ is the average: 3 ones in 8 samples.`, T`The wave is even, so $c_k = \frac18(1 + 2\cos(2\pi k/8))$: check it against the book's formula.`],
            steps: [T`$c_0 = 3/8 = 0.375$.`, T`$c_1 = \frac18\frac{\sin(3\pi/8)}{\sin(\pi/8)} = \frac18\cdot\frac{0.924}{0.383} = 0.302$; directly, $\frac18(1 + 2\cos 45°) = 0.302$.`,
                T`$c_2 = \frac18\frac{\sin(3\pi/4)}{\sin(\pi/4)} = \frac18 = 0.125$ ($\cos 90° = 0$).`, T`$c_4 = \frac18\frac{\sin(3\pi/2)}{\sin(\pi/2)} = -\frac18$: the highest frequency, $(-1)^n$, enters with a minus sign. The coefficients are real because the wave is even, and they repeat: $c_{k+8} = c_k$.`],
            changes: 'The book’s worked example, with N = 8 and N₁ = 1 chosen here. The rest as for the other problems.',
            verify: () => { const X = dft([1, 1, 0, 0, 0, 0, 0, 1]); return [0, 1, 2, 4].map(k => X[k].re / 8); }}),
        B('7.5', {title: 'Circular convolution by hand', text: T`The book's example circularly convolves $f[n] = 3, 2, 1, 0$ with $h[n] = 1, 1, 0, 0$ (for $n = 0$ to 3) with $N = 4$: $y[n] = \sum_{m=0}^{3} f[m]\,h[((n - m))_4]$. Find $y[0]$ to $y[3]$. (e) With $N = 3$ instead ($f = 3, 2, 1$ and $h = 1, 1, 0$), what is $y[0]$?`,
            parts: [bnum('(a) $y[0]$', 3), bnum('(b) $y[1]$', 5), bnum('(c) $y[2]$', 3), bnum('(d) $y[3]$', 1), bnum('(e) $y[0]$ with $N = 3$', 4)], printed: [3, 5, 3, 1, null],
            hints: [T`Flip $h$ round the circle and turn it one step per output: $h[((-m))_4] = 1, 0, 0, 1$ for $m = 0, 1, 2, 3$.`, T`Ordinary convolution gives $3, 5, 3, 1$; with only 3 slots, the last value wraps round onto $n = 0$.`],
            steps: [T`$y[0] = f[0]h[0] + f[3]h[1] = 3 + 0 = 3$; $y[1] = f[0]h[1] + f[1]h[0] = 3 + 2 = 5$; $y[2] = f[1]h[1] + f[2]h[0] = 2 + 1 = 3$; $y[3] = f[2]h[1] + f[3]h[0] = 1$.`,
                T`With $N = 4$ the circle is long enough to hold the whole linear convolution (length $3 + 2 - 1 = 4$), so the two agree.`,
                T`(e) With $N = 3$: $y[0] = f[0]h[0] + f[2]h[1] = 3 + 1 = 4$. The linear result's fourth value has wrapped round onto $n = 0$ (time-domain aliasing), so zero-pad to at least the full length before using the DFT for ordinary convolution.`],
            changes: 'The book’s worked example, with part (e) added. Hints and worked steps added.',
            // multiply the DFTs and transform back
            verify: () => { const cc = (f, h) => { const F = dft(f), H = dft(h); return dft(F.map((v, k) => C.mul(v, H[k])), true).map(v => v.re); }; return [...cc([3, 2, 1, 0], [1, 1, 0, 0]), cc([3, 2, 1], [1, 1, 0])[0]]; }})
    ]);

    /* ---- chapter 8 ---- */
    const ft = (f, W, a, b, n = 6000) => simpson(t => C.s(f(t), C.pol(1, -W * t)), a, b, n); // ∫ f(t)e^{−jΩt} dt
    chapter('baraniuk', {no: 8, title: 'Continuous Time Fourier Transform (CTFT)', url: chUrl(8), topic: 'signals', level: 1, from: FROM, minutes: '10–20 min',
        prereq: 'Integrating exponentials, complex magnitude and angle.',
        idea: 'The Fourier transform F(Ω) = ∫ f(t)e^{−jΩt} dt spreads an aperiodic signal over a continuum of frequencies. A delay multiplies it by e^{−jΩτ}, changing only the phase; squeezing time by a factor a spreads the spectrum by a and scales it by 1/|a|; and Parseval’s relation gives the energy from either side.'}, [
        B('8.2', {kind: 'exercise', title: 'Transform of a decaying exponential', text: T`The book's exercise finds the transform of $f(t) = e^{-\alpha t}u(t)$: $F(\Omega) = \frac{1}{\alpha + j\Omega}$. Take $\alpha = 3\ \text{s}^{-1}$. Find (a) $|F(\Omega)|$ and (b) $\angle F(\Omega)$ at $\Omega = 2$ rad/s, (c) the signal's energy $\int|f|^2dt$, and (d) the frequency at which $|F|$ has fallen to $1/\sqrt2$ of its value at $\Omega = 0$.`,
            parts: [bnum('(a) $|F(2)|$', 1 / Math.sqrt(13), 's'), deg('(b) $\\angle F(2)$', -D(Math.atan(2 / 3))), bnum('(c) Energy', 1 / 6), bnum('(d) Frequency', 3, 'rad/s')],
            hints: [T`$|F| = 1/\sqrt{\alpha^2 + \Omega^2}$ and $\angle F = -\arctan(\Omega/\alpha)$.`, T`Energy: $\int_0^\infty e^{-2\alpha t}dt$.`],
            steps: [T`(a) $|F(2)| = 1/\sqrt{9 + 4} = 0.277$ s. (b) $\angle F(2) = -\arctan(2/3) = -33.7°$.`, T`(c) $\int_0^\infty e^{-6t}dt = 1/6 = 0.167$. (By Parseval, $\frac{1}{2\pi}\int\frac{d\Omega}{9 + \Omega^2} = \frac{1}{2\pi}\cdot\frac{\pi}{3}$ gives the same.)`,
                T`(d) $|F|^2$ halves when $\Omega^2 = \alpha^2$: $\Omega = 3$ rad/s, the familiar corner of a first-order lowpass. (The book's working writes $a$ for $\alpha$ in places; they are the same constant.)`],
            changes: 'The book’s exercise, with α = 3 s⁻¹ chosen here and parts (c) and (d) added. Hints and worked steps added.',
            verify: () => { const f = t => Math.exp(-3 * t), F = W => ft(f, W, 0, 15), F2 = F(2), F0 = C.abs(F(0)); return [C.abs(F2), D(C.arg(F2)), simpson(t => f(t) ** 2, 0, 15, 6000), bis(W => C.abs(F(W)) - F0 / Math.SQRT2, 0.5, 10, 40)]; }}),
        B('8.2', {kind: 'exercise', title: 'Impulse response of an ideal lowpass filter', text: T`The book's second exercise inverts the ideal lowpass filter $X(\Omega) = 1$ for $|\Omega| \le M$ (zero otherwise): $x(t) = \frac{1}{2\pi}\int_{-M}^{M}e^{j\Omega t}d\Omega = \frac{\sin(Mt)}{\pi t}$. Take a cutoff of 1 kHz, $M = 2\pi\times1000$ rad/s. Find (a) $x(0)$, (b) the time of the first zero crossing after $t = 0$, and (c) $x(0.25\ \text{ms})$.`,
            parts: [bnum('(a) $x(0)$', 2000, 's⁻¹'), bnum('(b) First zero', 0.5, 'ms'), bnum('(c) $x(0.25\\ \\text{ms})$', 1 / (PI * 0.25e-3), 's⁻¹')],
            hints: [T`At $t = 0$ the integrand is 1, so $x(0) = 2M/2\pi$.`, T`$\sin(Mt) = 0$ first at $Mt = \pi$.`],
            steps: [T`(a) $x(0) = M/\pi = 2000\ \text{s}^{-1}$ (the area under $X$ divided by $2\pi$).`, T`(b) $t = \pi/M = 1/2000$ s $= 0.5$ ms: the main lobe is 1 ms wide, the reciprocal of the 1 kHz cutoff.`,
                T`(c) $Mt = \pi/2$: $x = \frac{1}{\pi\times0.25\times10^{-3}} = 1273\ \text{s}^{-1}$. The response starts before $t = 0$ and goes on for ever both ways, which is why an ideal lowpass filter cannot be built.`],
            changes: 'The book’s exercise, with the cutoff chosen here. Hints and worked steps added.',
            verify: () => { const M = TAU * 1000, x = t => simpson(W => Math.cos(W * t), -M, M, 4000) / TAU; return [x(0), 1e3 * bis(t => x(t), 0.3e-3, 0.7e-3, 50), x(0.25e-3)]; }}),
        B('8.4', {level: 2, title: 'Delaying and squeezing a signal', text: T`The book proves that a delay only changes the phase: $f(t - \tau) \leftrightarrow e^{-j\Omega\tau}F(\Omega)$; and that squeezing time spreads the spectrum: $f(at) \leftrightarrow \frac{1}{|a|}F(\Omega/a)$. Start from $f(t) = e^{-3t}u(t)$, $F(\Omega) = \frac{1}{3 + j\Omega}$. For $g(t) = f(t - 0.5\ \text{s})$ find (a) $|G(2)|$ and (b) $\angle G(2)$; for $h(t) = f(2t)$ find (c) $|H(2)|$ and (d) $\angle H(2)$ (Ω in rad/s).`,
            parts: [bnum('(a) $|G(2)|$', 1 / Math.sqrt(13), 's'), deg('(b) $\\angle G(2)$', -D(Math.atan(2 / 3)) - D(1)), bnum('(c) $|H(2)|$', 0.5 / Math.sqrt(10), 's'), deg('(d) $\\angle H(2)$', -D(Math.atan(1 / 3)))],
            hints: [T`The delay factor $e^{-j2(0.5)}$ has magnitude 1 and angle −1 rad.`, T`$H(\Omega) = \frac12F(\Omega/2)$, so $H(2) = \frac12F(1)$.`],
            steps: [T`(a) $|G(2)| = |F(2)| = 1/\sqrt{13} = 0.277$ s: a delay leaves the magnitude alone.`, T`(b) $\angle G(2) = -33.7° - 1\ \text{rad} = -33.7° - 57.3° = -91.0°$.`,
                T`(c) $H(2) = \frac12\cdot\frac{1}{3 + j}$: $|H(2)| = \frac{0.5}{\sqrt{10}} = 0.158$ s. Directly, $h(t) = e^{-6t}u(t)$ and $\frac{1}{6 + 2j}$ is the same number.`, T`(d) $\angle H(2) = -\arctan(1/3) = -18.4°$: the faster signal has a wider, flatter spectrum.`],
            changes: 'The book’s worked example proves the delay property with symbols only; the signal and values are chosen here, and time scaling is added. Hints and worked steps added.',
            verify: () => { const G = ft(t => Math.exp(-3 * (t - 0.5)), 2, 0.5, 15.5), H = ft(t => Math.exp(-6 * t), 2, 0, 10); return [C.abs(G), D(C.arg(G)), C.abs(H), D(C.arg(H))]; }})
    ]);

    /* ---- chapter 10 ---- */
    const fold = w => Math.abs(((w + PI) % TAU + TAU) % TAU - PI); // a digital frequency folded into [0, π]
    chapter('baraniuk', {no: 10, title: 'Sampling and Reconstruction', url: chUrl(10), topic: 'signals', level: 1, from: FROM, minutes: '5–15 min',
        prereq: 'Sinusoids, the sinc function, and frequency in hertz and rad/s.',
        idea: 'Sampling every Ts seconds keeps a signal intact only if it is bandlimited below half the sampling rate; otherwise frequencies fold back (alias) onto lower ones, and distinct signals give the same samples. A discrete-time filter H₂(ω) then acts on an analog signal as H₁(Ω) = H₂(ΩTs), with ω = ΩTs in rad/sample.'}, [
        B('10.1', {title: 'Two signals with the same samples', text: T`The book samples $x(t) = \frac{\sin t}{t}$ and $y(t) = \frac{\sin 5t}{t}$ every $T_s = \pi/2$ s and shows that $x_s(n) = x(nT_s)$ and $y_s(n) = y(nT_s)$ are the same. Find (a) $x_s(1)$, (b) $y_s(1)$ and (c) $x_s(3)$. (d) $y(t)$ contains frequencies up to 5 rad/s: what is the longest sampling period that would avoid aliasing it?`,
            parts: [bnum('(a) $x_s(1)$', 2 / PI), bnum('(b) $y_s(1)$', 2 / PI), bnum('(c) $x_s(3)$', -2 / (3 * PI)), bnum('(d) Longest $T_s$', PI / 5, 's')],
            hints: [T`$x_s(n) = \frac{\sin(n\pi/2)}{n\pi/2}$ and $y_s(n) = \frac{\sin(5n\pi/2)}{n\pi/2}$.`, T`$\sin(5n\pi/2) = \sin(2n\pi + n\pi/2)$.`, T`No aliasing needs $\omega_s = 2\pi/T_s > 2B$.`],
            steps: [T`(a) $x_s(1) = \frac{\sin(\pi/2)}{\pi/2} = \frac2\pi = 0.637$.`, T`(b) $y_s(1) = \frac{\sin(5\pi/2)}{\pi/2} = \frac{1}{\pi/2} = 0.637$: the same, as for every $n$, since $\sin(5n\pi/2) = \sin(n\pi/2)$.`,
                T`(c) $x_s(3) = \frac{\sin(3\pi/2)}{3\pi/2} = -\frac{2}{3\pi} = -0.212$.`, T`(d) $2\pi/T_s > 2 \times 5 \Rightarrow T_s < \pi/5 = 0.628$ s. At $T_s = \pi/2$ the sampling rate is only 4 rad/s: enough for $x$, which needs more than 2 rad/s, but far too little for $y$, which needs more than 10, so $y$ aliases onto $x$.`],
            changes: 'The book’s worked example, with part (d) added. Hints and worked steps added.',
            verify: () => { const Ts = PI / 2, x = t => Math.sin(t) / t, y = t => Math.sin(5 * t) / t, longest = Array.from({length: 90001}, (_, i) => 0.1 + i * 1e-5).filter(T => Math.abs(fold(4.9999 * T) - 4.9999 * T) < 1e-9).at(-1); return [x(Ts), y(Ts), x(3 * Ts), longest]; }}),
        B('10.2', {title: 'Telephone and CD sampling rates', text: T`The book explains why telephones sample at 8 kHz (keeping speech below 4 kHz) and CDs at 44.1 kHz (above twice the 20 kHz limit of hearing), with anti-aliasing filters removing what lies above half the rate (section 10.5). Without such a filter, at what frequency would each of these tones appear after sampling? (a) A 5 kHz tone sampled at 8 kHz; (b) a 25 kHz tone sampled at 44.1 kHz; (c) a 30 kHz tone sampled at 44.1 kHz.`,
            parts: [bnum('(a)', 3, 'kHz'), bnum('(b)', 19.1, 'kHz'), bnum('(c)', 14.1, 'kHz')],
            hints: [T`A tone at $f$ sampled at $f_s$ gives the same samples as one at $|f - kf_s|$ for any whole $k$; it appears at the one between 0 and $f_s/2$.`],
            steps: [T`(a) $8 - 5 = 3$ kHz: the tone folds about 4 kHz.`, T`(b) $44.1 - 25 = 19.1$ kHz: well inside the audio band, so a CD player could not tell it from a genuine 19.1 kHz tone.`, T`(c) $44.1 - 30 = 14.1$ kHz. Once aliased, a tone cannot be removed, which is why the filter must come before the sampler.`],
            changes: 'The sampling rates are the book’s; the tones are chosen here to show aliasing (section 10.5). Hints and worked steps added.',
            // sample each tone and find the strongest bin of a DFT with 100 Hz bins
            verify: () => { const alias = (f, fs) => { const N = fs / 100, x = Array.from({length: N}, (_, n) => Math.cos(TAU * f * n / fs)); let best = -1, kb = 0; for (let k = 0; k <= N / 2; k++) { let re = 0, im = 0; x.forEach((v, n) => { re += v * Math.cos(TAU * k * n / N); im -= v * Math.sin(TAU * k * n / N); }); const m = Math.hypot(re, im); if (m > best) { best = m; kb = k; } } return kb * 0.1; }; return [alias(5000, 8000), alias(25000, 44100), alias(30000, 44100)]; }}),
        B('10.7', {level: 2, title: 'A digital filter for an analog signal', text: T`The book's structure samples an analog signal, filters it digitally and converts back; for a bandlimited input the digital filter acts as $H_1(\Omega) = H_2(\Omega T_s)$. Take $f_s = 8$ kHz. (a) An analog lowpass cutoff of 1 kHz corresponds to what digital frequency $\omega$ (rad/sample)? (b) Where does a 3.5 kHz input land? The book notes that the ADC also quantizes: with 12 bits, (c) how many levels are there, and (d) what is the step size over a 2 V input range?`,
            parts: [bnum('(a) $\\omega_c$', TAU * 1000 / 8000, 'rad/sample'), bnum('(b) $\\omega$', TAU * 3500 / 8000, 'rad/sample'), bround('(c) Levels', '4096'), bnum('(d) Step', 2 / 4096 * 1000, 'mV')],
            hints: [T`$\omega = \Omega T_s = 2\pi f/f_s$.`, T`$N$ bits give $2^N$ codes; the step is the range divided by the number of levels.`],
            steps: [T`(a) $\omega_c = 2\pi\times1000/8000 = \pi/4 = 0.785$ rad/sample.`, T`(b) $2\pi\times3500/8000 = 2.749$ rad/sample, just under π (which stands for 4 kHz).`,
                T`(c) $2^{12} = 4096$ levels. (The book writes "$2N$" where it means $2^N$.)`, T`(d) $2\ \text{V}/4096 = 0.488$ mV per step.`],
            changes: 'The book describes the structure and quantization with symbols only; the rates, cutoff and ADC are chosen here. Hints and worked steps added.',
            verify: () => { const step = (f, fs) => { const z = n => C.pol(1, TAU * f * n / fs); return C.arg(C.mul(z(1), {re: z(0).re, im: -z(0).im})); }; let levels = 1; for (let b = 0; b < 12; b++) levels *= 2; return [step(1000, 8000), step(3500, 8000), levels, 2000 / levels]; }})
    ]);

    /* ---- chapter 11 ---- */
    chapter('baraniuk', {no: 11, title: 'Laplace Transform and Continuous Time System Design', url: chUrl(11), topic: 'signals', level: 2, from: FROM, minutes: '15–25 min',
        prereq: 'Partial fractions, complex numbers, and the Laplace transforms of exponentials, sines and cosines.',
        idea: 'The Laplace transform turns a differential equation, initial conditions and all, into algebra. A rational transfer function is described by its poles and zeros; the region of convergence, a vertical strip bounded by poles, decides whether the system is causal and whether it is stable (the strip must contain the jω axis). Filters such as the Butterworth and Chebyshev place their poles to shape |H(jω)|.'}, [
        B('11.5', {title: 'Poles, stability and the region of convergence', text: T`The book's first pole–zero example is $H(s) = \frac{s + 1}{(s - \frac12)(s + \frac34)}$, with a zero at −1 and poles at $\frac12$ and $-\frac34$. (a) Find the residue $A$ at the pole $s = \frac12$, the coefficient of $\frac{1}{s - 1/2}$ in a partial-fraction expansion. (b) If the system is causal, is it stable? (c) If instead the region of convergence is chosen to make it stable, is its impulse response right-sided, left-sided or two-sided? (d) Find $|H(j1)|$.`,
            parts: [bnum('(a) $A$', 1.2), yesno('(b) Causal and stable?', 'no'), bchoice('(c) Stable version', ['right-sided', 'left-sided', 'two-sided'], 'two-sided'), bnum('(d) $|H(j1)|$', Math.SQRT2 / (Math.hypot(1, 0.5) * Math.hypot(1, 0.75)))],
            hints: [T`$A = \left.\frac{s + 1}{s + 3/4}\right|_{s = 1/2}$.`, T`Causal: the region of convergence lies to the right of the rightmost pole. Stable: it contains the $j\omega$ axis.`, T`$|H(j1)|$ is the distance from $j$ to the zero divided by the distances to the two poles.`],
            steps: [T`(a) $A = \frac{1.5}{1.25} = 1.2$ (and the other residue is $\frac{0.25}{-1.25} = -0.2$).`, T`(b) Causal means $\text{Re}(s) > \frac12$, which leaves out the $j\omega$ axis: the term $1.2e^{t/2}u(t)$ grows without bound. Not stable.`,
                T`(c) The strip $-\frac34 < \text{Re}(s) < \frac12$ contains the axis. The pole at $\frac12$ then lies to the right of the strip and gives a left-sided term, $-1.2e^{t/2}u(-t)$, while the pole at $-\frac34$ gives a right-sided one, $-0.2e^{-3t/4}u(t)$: two-sided, so stable but not causal.`,
                T`(d) $|H(j1)| = \frac{|j + 1|}{|j - 0.5|\,|j + 0.75|} = \frac{1.414}{1.118\times1.25} = 1.012$.`],
            changes: 'The book’s pole–zero example, with questions on stability and the region of convergence (sections 11.5 and 11.6) added. Hints and worked steps added.',
            // residues from N(p)/D'(p); the two-sided impulse response integrated numerically for H(j1)
            verify: () => {
                const N = s => s + 1, Dp = s => 2 * s + 0.25, A = N(0.5) / Dp(0.5), Bm = N(-0.75) / Dp(-0.75), poles = [0.5, -0.75];
                const H1 = C.add(simpson(t => C.s(-A * Math.exp(0.5 * t), C.pol(1, -t)), -60, 0, 12000), simpson(t => C.s(Bm * Math.exp(-0.75 * t), C.pol(1, -t)), 0, 60, 12000));
                const causalGrows = Math.abs(A * Math.exp(0.5 * 40) + Bm * Math.exp(-30)) > 1e6;
                return [A, causalGrows ? 'no' : 'yes', poles.some(p => p > 0) && poles.some(p => p < 0) ? 'two-sided' : 'right-sided', C.abs(H1)];
            }}),
        B('11.6', {title: 'A two-sided signal and its strip of convergence', text: T`The book finds the Laplace transform of $h(t) = e^{-at}u(t) + e^{-bt}u(-t)$: $\frac{1}{s + a}$ for $\text{Re}(s) > -a$ plus $\frac{-1}{s + b}$ for $\text{Re}(s) < -b$, so it exists only if $a > b$. Take $a = 3\ \text{s}^{-1}$ and $b = 1\ \text{s}^{-1}$. (a), (b) Between which values of $\text{Re}(s)$ does it converge? (c) Find $H(s)$ at $s = -2$. (d) Does $h(t)$ have a Fourier transform, that is, does $H$ converge at $s = j\Omega$?`,
            parts: [bnum('(a) Lower edge', -3, 's⁻¹'), bnum('(b) Upper edge', -1, 's⁻¹'), bnum('(c) $H(-2)$', 2, 's'), yesno('(d) Fourier transform?', 'no')],
            hints: [T`Both terms must converge at once: $\text{Re}(s) > -3$ and $\text{Re}(s) < -1$.`, T`$H(s) = \frac{1}{s + 3} - \frac{1}{s + 1}$.`],
            steps: [T`(a), (b) $-3 < \text{Re}(s) < -1$.`, T`(c) $H(-2) = \frac{1}{1} - \frac{1}{-1} = 2$ s. Directly: $\int_0^\infty e^{-3t}e^{2t}dt + \int_{-\infty}^0 e^{-t}e^{2t}dt = 1 + 1$.`,
                T`(d) The strip does not reach $\text{Re}(s) = 0$: no. Indeed $e^{-t}u(-t)$ grows as $t \to -\infty$, so $h$ is not absolutely integrable.`],
            changes: 'The book’s worked example, with a and b chosen here and parts (c) and (d) added. Hints and worked steps added.',
            verify: () => { const h = t => t >= 0 ? Math.exp(-3 * t) : Math.exp(-t), T0 = 60, edge = side => bis(sg => Math.log(h(side * T0) * Math.exp(-sg * side * T0)) / T0, -10, 10, 60); const Hm2 = simpson(t => h(t) * Math.exp(2 * t), -40, 0, 4000) + simpson(t => h(t) * Math.exp(2 * t), 0, 40, 4000); const part = R => simpson(t => h(t), -R, 0, 2000); return [edge(1), edge(-1), Hm2, part(20) - part(10) > 1 ? 'no' : 'yes']; }}),
        B('11.8', {title: 'Solving a differential equation by Laplace transform', text: T`The book solves $\ddot y + 4\dot y + 3y = \cos t$ with $y(0) = 0$ and $\dot y(0) = 1$, writing the solution as $y(t) = A e^{-t} + B e^{-3t} + C\cos t + D\sin t$ for $t \ge 0$. Find $A$, $B$, $C$, $D$ and $y(1)$.`,
            parts: [bnum('$A$', 0.25), bnum('$B$', -0.35), bnum('$C$', 0.1), bnum('$D$', 0.2), bnum('$y(1)$', 0.25 * Math.exp(-1) - 0.35 * Math.exp(-3) + 0.1 * Math.cos(1) + 0.2 * Math.sin(1))], printed: [0.25, -0.35, 0.1, 0.2, null],
            hints: [T`Transform: $(s^2 + 4s + 3)Y - s\,y(0) - \dot y(0) - 4y(0) = \frac{s}{s^2 + 1}$, so $Y = \frac{s}{(s^2+1)(s+1)(s+3)} + \frac{1}{(s+1)(s+3)}$.`, T`Cover up: $A$ is $(s + 1)Y$ at $s = -1$. For $C$ and $D$, evaluate $(s^2 + 1)Y$ at $s = j$: it equals $Cj + D$.`],
            steps: [T`$A = \frac{-1}{2\cdot2} + \frac12 = -0.25 + 0.5 = 0.25$; $B = \frac{-3}{10\cdot(-2)} + \frac{1}{-2} = 0.15 - 0.5 = -0.35$.`,
                T`At $s = j$: $\frac{j}{(j + 1)(j + 3)} = \frac{j}{2 + 4j} = 0.2 + 0.1j$, so $D = 0.2$ and $C = 0.1$.`,
                T`$y(t) = 0.25e^{-t} - 0.35e^{-3t} + 0.1\cos t + 0.2\sin t$, and $y(1) = 0.0920 - 0.0174 + 0.0540 + 0.1683 = 0.297$. Check: $y(0) = 0.25 - 0.35 + 0.1 = 0$ and $\dot y(0) = -0.25 + 1.05 + 0.2 = 1$.`],
            // integrate the equation numerically, then fit the four modes to the simulated curve
            verify: () => { const xs = rk4((t, x) => [x[1], Math.cos(t) - 4 * x[1] - 3 * x[0]], [0, 1], 0, 4, 4000), y = t => xs[Math.round(t * 1000)][0], ts = [0.5, 1, 2, 3]; const M = ts.map(t => [Math.exp(-t), Math.exp(-3 * t), Math.cos(t), Math.sin(t)]); return [...NUM.solve(M, ts.map(y)), y(1)]; }}),
        B('11.9', {level: 3, title: 'Butterworth and Chebyshev attenuation', figs: ['11.9.3', '11.9.5'], text: T`The book gives the Butterworth magnitude $|H(j\omega)| = 1/\sqrt{1 + (\omega/\omega_c)^{2n}}$ and the Chebyshev response $|F(j\omega)|^2 = 1/(1 + \epsilon^2C_N(\omega)^2)$, with $\omega$ normalised to the passband edge and $C_N$ the Chebyshev polynomial, $C_N(\omega) = \cosh(N\,\text{arccosh}\,\omega)$ for $\omega \ge 1$. (a) How much does a 5th-order Butterworth filter attenuate at $2\omega_c$? (b) What is the lowest Butterworth order with at least 40 dB at $2\omega_c$? (c) What $\epsilon$ gives a passband ripple of 1 dB? (d) How much does a 5th-order Chebyshev filter with that ripple attenuate at $\omega = 2$?`,
            parts: [bnum('(a) Butterworth, $n = 5$', 10 * Math.log10(1 + 2 ** 10), 'dB'), bround('(b) Order', '7'), bnum('(c) $\\epsilon$', Math.sqrt(10 ** 0.1 - 1)), bnum('(d) Chebyshev, $N = 5$', 10 * Math.log10(1 + (10 ** 0.1 - 1) * Math.cosh(5 * Math.acosh(2)) ** 2), 'dB')],
            hints: [T`Attenuation in dB is $10\log_{10}(1/|H|^2)$.`, T`In the passband $C_N$ swings between −1 and 1, so $|F|^2$ swings between 1 and $1/(1 + \epsilon^2)$.`, T`$C_5(2) = \cosh(5\,\text{arccosh}\,2)$; or use $C_{k+1} = 2\omega C_k - C_{k-1}$ from $C_0 = 1$, $C_1 = \omega$.`],
            steps: [T`(a) $10\log_{10}(1 + 2^{10}) = 30.1$ dB.`, T`(b) $10\log_{10}(1 + 4^n) \ge 40$ needs $4^n \ge 9999$, $n \ge 6.64$: order 7 (42.1 dB; order 6 gives only 36.1 dB).`,
                T`(c) $10\log_{10}(1 + \epsilon^2) = 1$: $\epsilon = \sqrt{10^{0.1} - 1} = 0.509$.`, T`(d) $C_5(2) = 362$, so $10\log_{10}(1 + 0.2589\times362^2) = 45.3$ dB: 15 dB more than the Butterworth of the same order, paid for with the ripple in the passband.`],
            changes: 'The book gives the two responses with symbols only; the orders, ripple and frequency are chosen here. Hints and worked steps added.',
            // Butterworth from its poles on the unit circle; Chebyshev from the polynomial recursion
            verify: () => {
                const bw = n => { let m = 1; for (let k = 1; k <= n; k++) m *= C.abs(C.sub(C.c(0, 2), C.pol(1, PI * (2 * k + n - 1) / (2 * n)))); return 20 * Math.log10(m); };
                let n = 1; while (bw(n) < 40) n++;
                const eps = Math.sqrt(bis(e2 => 10 * Math.log10(1 + e2) - 1, 0, 1, 60)), cheb = (N, w) => { let a = 1, b = w; for (let k = 1; k < N; k++) [a, b] = [b, 2 * w * b - a]; return b; };
                return [bw(5), n, eps, 10 * Math.log10(1 + eps * eps * cheb(5, 2) ** 2)];
            }})
    ]);

    /* ---- chapter 12 ---- */
    const zc = w => C.pol(1, w); // a point e^{jω} on the unit circle
    chapter('baraniuk', {no: 12, title: 'Z-Transform and Discrete Time System Design', url: chUrl(12), topic: 'signals', level: 2, from: FROM, minutes: '15–25 min',
        prereq: 'Polynomial long division, partial fractions, geometric series, and complex numbers on the unit circle.',
        idea: 'The z-transform X(z) = Σ x[n]z⁻ⁿ turns difference equations into rational functions. It is inverted by inspection, partial fractions or power series; its region of convergence is a ring bounded by poles, which decides causality and stability (the ring must contain the unit circle). On the unit circle, |H(e^{jω})| is the product of distances to the zeros divided by the product of distances to the poles.'}, [
        B('12.4', {title: 'Inverse z-transform by partial fractions', text: T`The book inverts $X(z) = \frac{1 + 2z^{-1} + z^{-2}}{1 - 3z^{-1} + 2z^{-2}}$ with region of convergence $|z| > 2$, writing $x[n] = c\,\delta[n] + A_1 2^n u[n] + A_2 u[n]$. Find $c$, $A_1$, $A_2$ and $x[3]$.`,
            parts: [bnum('$c$', 0.5), bnum('$A_1$', 4.5), bnum('$A_2$', -4), bnum('$x[3]$', 32)], printed: [0.5, 4.5, -4, null],
            hints: [T`Divide (in powers of $z^{-1}$, highest first): $\frac{z^{-2}}{2z^{-2}} = \frac12$, remainder $\frac12 + \frac72z^{-1}$.`, T`The denominator is $(1 - 2z^{-1})(1 - z^{-1})$; cover up each factor.`],
            steps: [T`$X(z) = \frac12 + \frac{\frac12 + \frac72z^{-1}}{(1 - 2z^{-1})(1 - z^{-1})}$. (The book's next line writes $2 + \frac{-1 + 5z^{-1}}{\dots}$, a slip; its final result uses $\frac12$.)`,
                T`$A_1 = \left.\frac{\frac12 + \frac72z^{-1}}{1 - z^{-1}}\right|_{z = 2} = \frac{0.5 + 1.75}{0.5} = 4.5$; $A_2 = \left.\frac{\frac12 + \frac72z^{-1}}{1 - 2z^{-1}}\right|_{z = 1} = \frac{4}{-1} = -4$.`,
                T`With $|z| > 2$ both terms are right-sided: $x[n] = \frac12\delta[n] + 4.5\cdot2^n u[n] - 4u[n]$, so $x[3] = 36 - 4 = 32$. (Check: $x[0] = 0.5 + 4.5 - 4 = 1$, the ratio of the leading coefficients.)`],
            // long division as a recursion: x[n] = b[n] + 3x[n−1] − 2x[n−2]
            verify: () => { const b = [1, 2, 1], x = []; for (let n = 0; n < 6; n++) x.push((b[n] || 0) + 3 * (x[n - 1] || 0) - 2 * (x[n - 2] || 0)); const A1 = (x[2] - x[1]) / 2, A2 = x[1] - 2 * A1; return [x[0] - A1 - A2, A1, A2, x[3]]; }}),
        B('12.4', {title: 'Inverse z-transform by power series', text: T`The book's other two methods. First, $X(z) = z^2(1 + 2z^{-1})(1 - \frac12z^{-1})(1 + z^{-1})$ has no poles, so multiplying out gives $x[n]$ directly: find (a) $x[-2]$, (b) $x[-1]$, (c) $x[0]$ and (d) $x[1]$. Second, $X(z) = \ln(1 + \alpha z^{-1})$ with $|z| > |\alpha|$ inverts through the series $\ln(1 + v) = \sum_{n\ge1}(-1)^{n+1}v^n/n$; with $\alpha = 0.5$ find (e) $x[2]$ and (f) $x[3]$.`,
            parts: [bnum('(a) $x[-2]$', 1), bnum('(b) $x[-1]$', 2.5), bnum('(c) $x[0]$', 0.5), bnum('(d) $x[1]$', -1), bnum('(e) $x[2]$', -0.125), bnum('(f) $x[3]$', 0.5 ** 3 / 3)], printed: [1, 2.5, 0.5, -1, null, null],
            hints: [T`$(1 + 2v)(1 - \frac12v) = 1 + \frac32v - v^2$; then multiply by $1 + v$ and by $z^2$.`, T`The coefficient of $z^{-n}$ is $x[n]$.`],
            steps: [T`$(1 + \frac32v - v^2)(1 + v) = 1 + \frac52v + \frac12v^2 - v^3$ with $v = z^{-1}$; times $z^2$: $z^2 + \frac52z + \frac12 - z^{-1}$.`,
                T`So $x[-2] = 1$, $x[-1] = 2.5$, $x[0] = 0.5$, $x[1] = -1$ (a finite, noncausal sequence).`,
                T`$x[n] = (-1)^{n+1}\alpha^n/n$ for $n \ge 1$: $x[2] = -0.25/2 = -0.125$ and $x[3] = 0.125/3 = 0.0417$. (The book prints $-1^{n+1}$ for $(-1)^{n+1}$, and $\log_n$ for the natural log.)`],
            changes: 'Two of the book’s worked examples, combined, with α = 0.5 chosen here. Hints and worked steps added.',
            // invert numerically round the unit circle: x[n] = (1/2π)∫ X(e^{jω}) e^{jωn} dω
            verify: () => { const inv = (X, n) => simpson(w => C.mul(X(w), zc(w * n)), -PI, PI, 2000).re / TAU; const Xp = w => { const v = zc(-w); return C.mul(C.mul(zc(2 * w), C.add(C.c(1), C.s(2, v))), C.mul(C.sub(C.c(1), C.s(0.5, v)), C.add(C.c(1), v))); }, Xl = w => C.log(C.add(C.c(1), C.s(0.5, zc(-w)))); return [inv(Xp, -2), inv(Xp, -1), inv(Xp, 0), inv(Xp, 1), inv(Xl, 2), inv(Xl, 3)]; }}),
        B('12.5', {title: 'A notch from zeros on the unit circle', text: T`The book's complex pole–zero example is $H(z) = \frac{(z - j)(z + j)}{(z - (\frac12 - \frac12j))(z - (\frac12 + \frac12j))}$. Find (a) the distance of the poles from the origin, and $|H(e^{j\omega})|$ at (b) $\omega = 0$, (c) $\omega = \pi/4$ and (d) $\omega = \pi$. (e) Which frequency does the filter block completely?`,
            parts: [bnum('(a) Pole radius', Math.SQRT1_2), bnum('(b) $|H|$ at $\\omega = 0$', 4), bnum('(c) $|H|$ at $\\omega = \\pi/4$', C.abs(C.div(C.add(C.c(0, 1), C.c(1)), C.add(C.sub(C.c(0, 1), C.pol(1, PI / 4)), C.c(0.5))))), bnum('(d) $|H|$ at $\\omega = \\pi$', 0.8),
                bchoice('(e) Blocked', ['ω = 0', 'ω = π/4', 'ω = π/2', 'ω = π'], 'ω = π/2')],
            hints: [T`Multiply out: numerator $z^2 + 1$, denominator $z^2 - z + \frac12$.`, T`$|H(e^{j\omega})|$ is the product of the distances from $e^{j\omega}$ to the zeros over the product of the distances to the poles.`],
            steps: [T`(a) $|\frac12 \pm \frac12j| = \sqrt{0.5} = 0.707$: inside the unit circle, so the causal filter is stable.`, T`(b) At $z = 1$: $\frac{|1 - j||1 + j|}{|0.5 + 0.5j||0.5 - 0.5j|} = \frac{2}{0.5} = 4$.`,
                T`(c) At $z = e^{j\pi/4}$: numerator $|z^2 + 1| = |j + 1| = 1.414$; denominator $|j - e^{j\pi/4} + 0.5| = |-0.207 + 0.293j| = 0.359$; so $|H| = 3.94$, close to the peak, since $e^{j\pi/4}$ points straight at the pole $\frac12 + \frac12j$.`,
                T`(d) At $z = -1$: $\frac{2}{|-1.5 + 0.5j|^2} = \frac{2}{2.5} = 0.8$.`, T`(e) The zeros sit on the unit circle at $\pm j$, that is $\omega = \pm\pi/2$: a notch there. (The book also lists, and plots, a third pole at −1 that its formula does not have; the formula is used here.)`],
            changes: 'The book’s worked example lists the poles and zeros; the frequency-response questions (section 12.9) are added. Hints and worked steps added.',
            verify: () => { const H = w => { const z = zc(w), num = C.add(C.mul(z, z), C.c(1)), den = C.add(C.sub(C.mul(z, z), z), C.c(0.5)); return C.abs(num) / C.abs(den); }; let wmin = 0, hmin = Infinity; for (let i = 0; i <= 4000; i++) { const w = i * PI / 4000, v = H(w); if (v < hmin) { hmin = v; wmin = w; } } const opts = [0, PI / 4, PI / 2, PI], lab = ['ω = 0', 'ω = π/4', 'ω = π/2', 'ω = π']; const disc = 1 - 4 * 0.5; return [Math.hypot(0.5, Math.sqrt(-disc) / 2), H(0), H(PI / 4), H(PI), lab[opts.findIndex(o => Math.abs(o - wmin) < 1e-6)]]; }}),
        B('12.6', {title: 'Two sequences with the same z-transform', text: T`The book compares $x_1[n] = (\frac12)^n u[n] + (-\frac14)^n u[n]$ and $x_2[n] = (-\frac14)^n u[n] - (\frac12)^n u[-n-1]$. Both have $X(z) = \frac{z}{z - \frac12} + \frac{z}{z + \frac14}$, with poles at $\frac12$ and $-\frac14$. (a) Where is the nonzero zero? (b) $x_1$'s region of convergence is $|z| >$ what? $x_2$'s is a ring: find its (c) inner and (d) outer radius. (e) Is $x_2$ absolutely summable (a stable impulse response)?`,
            parts: [bnum('(a) Zero', 0.125), bnum('(b) $x_1$: $|z| >$', 0.5), bnum('(c) $x_2$: inner radius', 0.25), bnum('(d) $x_2$: outer radius', 0.5), yesno('(e) $x_2$ stable?', 'no')],
            hints: [T`Over a common denominator the numerator is $z(z + \frac14) + z(z - \frac12) = 2z(z - \frac18)$.`, T`A right-sided term $a^nu[n]$ needs $|z| > |a|$; a left-sided term $-a^nu[-n-1]$ needs $|z| < |a|$.`],
            steps: [T`(a) $X(z) = \frac{2z(z - \frac18)}{(z - \frac12)(z + \frac14)}$: zeros at 0 and $\frac18 = 0.125$. (The book gives $\frac{1}{16}$ for $x_2$, a slip: the transform is the same.)`,
                T`(b) Both terms of $x_1$ are right-sided: $|z| > \frac12$ and $|z| > \frac14$, so $|z| > 0.5$.`,
                T`(c), (d) For $x_2$: $|z| > \frac14$ from the first term and $|z| < \frac12$ from the second: $0.25 < |z| < 0.5$. (The book writes $|z| < \frac12$, leaving out the inner edge.)`,
                T`(e) The ring does not contain the unit circle, so no: for $n < 0$, $x_2[n] = -(\frac12)^n = -2^{|n|}$ grows without bound into the past.`],
            changes: 'The book’s two worked examples, combined; its slips in the zero and the region of convergence of x₂ are corrected. Hints and worked steps added.',
            // the zero by bisection; the radii by the root test on each one-sided part; stability from the partial sums
            verify: () => { const X = z => z / (z - 0.5) + z / (z + 0.25), root = a => Math.abs(a ** 400) ** (1 / 400), x2 = n => n >= 0 ? (-0.25) ** n : -(0.5 ** n); let s1 = 0, s2 = 0; for (let n = -60; n <= 60; n++) { s2 += Math.abs(x2(n)); if (n === -30) s1 = s2; } return [bis(X, 0.01, 0.2, 60), Math.max(root(0.5), root(-0.25)), root(-0.25), 1 / root(2), s2 - s1 > 1e6 ? 'no' : 'yes']; }}),
        B('12.8', {title: 'An unstable difference equation', text: T`The book's first difference equation is $y[n] + 7y[n-1] + 2y[n-2] = x[n] - 4x[n-1]$. For the causal system it describes, find the impulse response values (a) $h[1]$ and (b) $h[2]$ (with $h[0] = 1$), (c) the magnitude of its larger pole and (d) its zero. (e) Is it stable?`,
            parts: [bnum('(a) $h[1]$', -11), bnum('(b) $h[2]$', 75), bnum('(c) Larger $|$pole$|$', (7 + Math.sqrt(41)) / 2), bnum('(d) Zero at $z =$', 4), yesno('(e) Stable?', 'no')],
            hints: [T`Run the recursion $h[n] = \delta[n] - 4\delta[n-1] - 7h[n-1] - 2h[n-2]$.`, T`$H(z) = \frac{1 - 4z^{-1}}{1 + 7z^{-1} + 2z^{-2}} = \frac{z(z - 4)}{z^2 + 7z + 2}$.`],
            steps: [T`(a) $h[1] = -4 - 7(1) = -11$. (b) $h[2] = -7(-11) - 2(1) = 75$.`, T`(c) $z^2 + 7z + 2 = 0$: $z = \frac{-7 \pm\sqrt{41}}{2} = -0.298$ and $-6.702$. (d) The zero is at $z = 4$ (plus one at the origin).`,
                T`(e) A causal system is stable only if every pole is inside the unit circle; the pole at −6.70 is far outside, and $h[n]$ grows by about that factor each step, alternating in sign. Not stable.`],
            changes: 'The book quotes this equation only as an example of a difference equation; the questions are added here. Hints and worked steps added.',
            verify: () => { const h = []; for (let n = 0; n <= 60; n++) h.push((n === 0 ? 1 : 0) + (n === 1 ? -4 : 0) - 7 * (h[n - 1] || 0) - 2 * (h[n - 2] || 0)); return [h[1], h[2], Math.abs(h[60] / h[59]), bis(z => 1 - 4 / z, 1, 10, 60), Math.abs(h[60]) > 1e10 ? 'no' : 'yes']; }}),
        B('12.8', {title: 'From transfer function to difference equation', text: T`The book's second example turns $H(z) = \frac{(z + 1)^2}{(z - \frac12)(z + \frac34)}$ into a difference equation $y[n] + a_1y[n-1] + a_2y[n-2] = x[n] + 2x[n-1] + x[n-2]$. Find (a) $a_1$ and (b) $a_2$, then (c) $h[1]$, (d) $h[2]$ (with $h[0] = 1$) and (e) the DC gain $H(1)$.`,
            parts: [bnum('(a) $a_1$', 0.25), bnum('(b) $a_2$', -0.375), bnum('(c) $h[1]$', 1.75), bnum('(d) $h[2]$', 0.9375), bnum('(e) $H(1)$', 4 / (0.5 * 1.75))], printed: [0.25, -0.375, null, null, null],
            hints: [T`$(z - \frac12)(z + \frac34) = z^2 + \frac14z - \frac38$; divide top and bottom by $z^2$.`, T`Recursion: $h[n] = \delta[n] + 2\delta[n-1] + \delta[n-2] - a_1h[n-1] - a_2h[n-2]$.`],
            steps: [T`(a), (b) $H(z) = \frac{1 + 2z^{-1} + z^{-2}}{1 + \frac14z^{-1} - \frac38z^{-2}}$: $a_1 = 0.25$, $a_2 = -0.375$, so $y[n] = x[n] + 2x[n-1] + x[n-2] - \frac14y[n-1] + \frac38y[n-2]$. (The book's middle line expands the denominator as $z^2 + 2z + 1 - \frac38$, a slip; its result is right.)`,
                T`(c) $h[1] = 2 - 0.25(1) = 1.75$. (d) $h[2] = 1 - 0.25(1.75) + 0.375(1) = 0.9375$.`, T`(e) $H(1) = \frac{2^2}{(0.5)(1.75)} = 4.571$: the double zero at $z = -1$ makes this a lowpass filter.`],
            changes: 'The book’s worked example, with the impulse response and DC gain added. Hints and worked steps added.',
            // coefficients from the poles; h[n] from the residues of H(z)zⁿ⁻¹; the DC gain as the sum of h
            verify: () => { const p = 0.5, q = -0.75, h = n => n === 0 ? 1 : (p + 1) ** 2 * p ** (n - 1) / (p - q) + (q + 1) ** 2 * q ** (n - 1) / (q - p); let dc = 0; for (let n = 0; n < 400; n++) dc += h(n); return [-(p + q), p * q, h(1), h(2), dc]; }}),
        B('12.9', {title: 'Frequency response from the pole–zero plot', text: T`The book sketches two frequency responses from their pole–zero plots. For $H(z) = 1 + z^{-1}$ find (a) $|H(e^{j\omega})|$ at $\omega = \pi/2$. For $H(z) = \frac{1}{1 - \frac12z^{-1}}$ find $|H(e^{j\omega})|$ at (b) $\omega = 0$, (c) $\omega = \pi/2$ and (d) $\omega = \pi$.`,
            parts: [bnum('(a)', Math.SQRT2), bnum('(b)', 2), bnum('(c)', 1 / Math.sqrt(1.25)), bnum('(d)', 2 / 3)], printed: [null, 2, null, null],
            hints: [T`$1 + z^{-1} = \frac{z + 1}{z}$: a zero at −1 and a pole at 0, which is 1 away from every point of the circle.`, T`$\frac{1}{1 - \frac12z^{-1}} = \frac{z}{z - \frac12}$: the distance to the zero at 0 is always 1.`],
            steps: [T`(a) At $e^{j\pi/2} = j$: $|j + 1| = 1.414$. (At $\omega = 0$ it is 2, the peak the book marks, and at π it is 0.)`, T`(b) $\frac{1}{|1 - 0.5|} = 2$, the book's peak: closest to the pole.`,
                T`(c) $\frac{1}{|j - 0.5|} = \frac{1}{1.118} = 0.894$. (d) $\frac{1}{|-1 - 0.5|} = 0.667$: farthest from the pole. Both are lowpass filters.`],
            changes: 'The book’s two worked examples are sketches; the values asked for here are worked out from them. Hints and worked steps added.',
            verify: () => { const geo = (zs, ps, w) => zs.reduce((m, z) => m * C.abs(C.sub(zc(w), C.c(z))), 1) / ps.reduce((m, p) => m * C.abs(C.sub(zc(w), C.c(p))), 1); return [geo([-1], [0], PI / 2), geo([0], [0.5], 0), geo([0], [0.5], PI / 2), geo([0], [0.5], PI)]; }})
    ]);

    /* ---- chapter 13 ---- */
    chapter('baraniuk', {no: 13, title: 'Capstone Signal Processing Topics', url: chUrl(13), topic: 'signals', level: 1, from: FROM, minutes: '10–20 min',
        prereq: 'The DFT, logarithms, inner products and norms.',
        idea: 'The DFT of N points takes of order N² operations; the FFT splits it into halves again and again, log₂N stages of N/2 butterflies, for of order N log N. A matched filter finds a known shape in a signal by sliding it along and comparing normalised inner products, which by the Cauchy–Schwarz inequality peak at 1 for a perfect match.'}, [
        B('13.1', {title: 'How much faster is the FFT?', figs: ['13.2.1'], text: T`The book counts $2N + 2(N - 1) = 4N - 2$ basic steps per frequency for the DFT of a real signal, $N(4N - 2)$ in all. The FFT (figure, section 13.2) has $\log_2N$ stages, each of $N/2$ butterflies, and each butterfly takes one complex multiplication and two complex additions. For $N = 1024$ find (a) the DFT's step count, (b) the number of butterflies and (c) the number of complex additions in the FFT. (d) The book's example: on a machine doing $10^6$ operations a second, how many days does an $N^2$ algorithm take for $N = 10^6$?`,
            parts: [bround('(a) DFT steps', '4192256'), bround('(b) Butterflies', '5120'), bround('(c) Complex additions', '10240'), bnum('(d) Time', 1e12 / 1e6 / 86400, 'days')], printed: [null, null, null, 11.5],
            hints: [T`$1024 = 2^{10}$, so there are 10 stages.`, T`$10^{12}$ operations at $10^6$ a second is $10^6$ seconds.`],
            steps: [T`(a) $1024\times(4\times1024 - 2) = 1024\times4094 = 4\,192\,256$.`, T`(b) $10$ stages $\times$ 512 butterflies $= 5120$. (c) Two complex additions each: 10 240. Even counting a complex multiplication as 6 real operations and an addition as 2, the FFT needs about 51 000 operations against the DFT's 4.2 million, some 80 times fewer.`,
                T`(d) $10^{12}/10^6 = 10^6$ s $= 11.6$ days (the book says about 11.5). The FFT, at about $N\log N = 6\times10^6$ operations (the book's figure, with base-10 logs), takes some 6 seconds.`],
            changes: 'The book’s operation counts and speed comparison (sections 13.1 and 13.2), rebuilt as a problem with N = 1024 chosen here. Hints and worked steps added.',
            // count the operations by running the loops and the radix-2 recursion
            verify: () => { const N = 1024; let steps = 0; for (let k = 0; k < N; k++) { steps += 2 * N; steps += 2 * (N - 1); } const fly = n => n === 1 ? 0 : 2 * fly(n / 2) + n / 2; return [steps, fly(N), 2 * fly(N), 1e6 ** 2 / 1e6 / 86400]; }}),
        B('13.4', {level: 2, title: 'A matched filter detector', text: T`The book's matched filter detector slides a template $f$ along a signal $g$ and, at each shift $s$, compares $f$ with the window $w_s$ of $g$ under it through the normalised inner product $m(s) = \left|\left\langle \frac{f}{\|f\|}, \frac{w_s}{\|w_s\|}\right\rangle\right|$, which is at most 1. Take the template $f = (1, 2, 1)$ and the signal $g = (0, 1, 0, 1, 2, 1, 0, 2, 3, 1)$, with $w_s = (g[s], g[s+1], g[s+2])$ for $s = 0$ to 7. (a) At which shift is the plain inner product $\langle f, w_s\rangle$ largest, and (b) what is it? (c) At which shift is $m(s)$ largest? (d) What is $m$ at the shift found in (a)?`,
            parts: [bround('(a) Shift', '7'), bnum('(b) Inner product', 9), bround('(c) Shift', '3'), bnum('(d) $m$', 9 / Math.sqrt(6 * 14))],
            hints: [T`$\|f\| = \sqrt{1 + 4 + 1} = \sqrt6$.`, T`At $s = 7$ the window is $(2, 3, 1)$; at $s = 3$ it is $(1, 2, 1)$.`],
            steps: [T`(a), (b) The inner products for $s = 0, \dots, 7$ are 2, 2, 4, 6, 4, 3, 7, 9: largest at $s = 7$, with 9, because the window $(2, 3, 1)$ is large, not because it has the right shape.`,
                T`(c) At $s = 3$ the window is an exact copy of the template: $m = 6/(\sqrt6\sqrt6) = 1$, the Cauchy–Schwarz maximum.`,
                T`(d) $m(7) = \frac{9}{\sqrt6\sqrt{14}} = 0.982$: a close second, but below 1. Normalising each window is what lets the detector pick the true match; the book notes the same about normalising the signals.`],
            changes: 'The book’s matched-filter examples are drawings; this problem, with a template and signal chosen here, works the same detector with numbers. Hints and worked steps added.',
            // as the book does it: convolve g with the time-reversed template, and the squared signal with a window of ones
            verify: () => { const f = [1, 2, 1], g = [0, 1, 0, 1, 2, 1, 0, 2, 3, 1], h = [...f].reverse(), conv = (a, b) => Array.from({length: a.length + b.length - 1}, (_, n) => a.reduce((s, v, k) => s + v * (b[n - k] || 0), 0)); const raw = conv(g, h).slice(2, 10), en = conv(g.map(v => v * v), [1, 1, 1]).slice(2, 10), m = raw.map((r, s) => Math.abs(r) / Math.sqrt(6 * en[s])); const arg = a => a.indexOf(Math.max(...a)); return [arg(raw), Math.max(...raw), arg(m), m[arg(raw)]]; }})
    ]);
}
