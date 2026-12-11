/* Andrew K. Bolstad and Julie A. Dickerson, Open Signals and Systems Laboratory Exercises (Iowa State University
   Digital Press; CC BY-NC 4.0), via Engineering LibreTexts. Seven MATLAB labs from Iowa State's EE 224: MATLAB basics,
   tuning forks, impulse responses and chirps, FIR notch and band-pass filters, Fourier series, digital images, and
   image filtering. Each lab is a chapter ("Lab 4"), and each problem is named by the lab's own section number
   ("Lab 4, section 4.3") or pre-lab question ("Lab 7, pre-lab question 2"), linked to the lab's page.
   The labs ask for MATLAB code, plots, recordings and descriptions, and print almost no answers. So each problem
   asks for the numbers that a lab task produces: the code's results worked by hand, the filter gains and lengths a
   plot would show, the chirps' frequencies and aliases, the Fourier coefficients and their Riemann-sum errors, and the
   pixel values that point operations and masks give. Where a task needs data the lab hands out in class (recordings,
   voice clips, the course's image files), values are chosen here and the item says so. The few values the lab prints
   (Lab 1's phasor and indexing results) are kept beside the answers (printed).
   Every answer is worked out here, with verify() recomputing it another way: circuits by Gauss–Seidel iteration on
   their KCL equations, phasors from the time-domain steady state, FIR responses by filtering long sinusoids and
   measuring the output, frequency-response searches on fine grids, chirps by sampling their phase and counting zero
   crossings, Fourier coefficients by numerical integration, and image operations by building the arrays and
   filtering them pixel by pixel.
   Left out: tasks that only ask for code, plots, listening or opinions, and the trumpet and whistle recordings of
   Lab 5, which are not published with the book. Lab 2's example recording (a figure from another source) is described
   in words, not shown.
   Figures: the labs' own, at twice the size shown (the stripe and planet images of Lab 7 are its pre-lab question
   images; the planet photograph is NASA's, as the lab's references say). None shows an answer.
   One batch, Levels 1–4, under Signals, Circuits, Measurement and Modulation, starting at FROM, after every other
   book's start, so no day already shown changes. */
{
    const BU = 'https://eng.libretexts.org/Bookshelves/Electrical_Engineering/Signal_Processing_and_Modeling/Open_Signals_and_Systems_Laboratory_Exercises_(Bolstad_and_Dickerson)/';
    const FROM = '2027-01-05'; // later than every other book's start, so no day already shown changes
    book('bolstad', {
        title: 'Open Signals and Systems Laboratory Exercises', short: 'Bolstad & Dickerson, Signals Labs', author: 'Andrew K. Bolstad and Julie A. Dickerson', kind: 'Open lab manual (Iowa State)',
        url: BU, license: 'CC BY-NC 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc/4.0/', chapterCount: 7, part: 'course', unit: 'problem',
        scope: 'all 7 labs',
        about: 'Iowa State University’s MATLAB labs for a first signals and systems course: complex numbers and vectorized circuit analysis, measuring a tuning fork’s frequency, auralization by convolution, chirps and spectrograms, FIR averaging, nulling and band-pass filters, Fourier series analysis and synthesis, and digital images: histograms, contrast stretching and sliding-window filters for blurring and edge detection.',
        changes: 'A task from the lab, named by the lab’s section or pre-lab question. Where the lab asks for code, a plot or a recording, the problem asks for the numbers that work produces, with values chosen here where the lab hands out data in class, and it says so. The lab prints almost no answers, so every answer is worked out here and checked a second way; hints and worked steps added. Any figure is the lab’s own.'
    });
    const LAB = {1: '1.01%3A_MATLAB_Basics', 2: '1.02%3A_Tuning_Forks', 3: '1.03%3A_Impulse_Response_and_Auralization', 4: '1.04%3A_Frequency_Response_-_Notch_and_Bandpass_Filters',
        5: '1.05%3A_Fourier_Series', 6: '1.06%3A_Introduction_to_Digital_Images', 7: '1.07%3A_Filtering_Digital_Images'};
    const labUrl = k => BU + '01%3A_Labs/' + LAB[k];
    Object.assign(BOOKS.bolstad.figures, {
        '1.2': [400, 136, 'A DC circuit with three top nodes v1, v2 and v3 above a ground rail: a 10 V source on the left feeds v1 through 100 Ω; 1 kΩ from v1 to ground; 270 Ω from v1 to v2; 3.3 kΩ from v2 to ground; 480 Ω from v2 to v3; 50 Ω from v3 to ground; and a 100 mA current source on the right pushing current up into v3.', 'Lab 1, figure 2'],
        '1.3': [380, 127, 'An RC circuit: the source v_S(t) = 5 cos(3000t + 10°) V drives a 50 Ω resistor in series with a 10 µF capacitor; the output v_C(t) is taken across the capacitor.', 'Lab 1, figure 3'],
        '3.3a': [300, 221, 'A spectrogram, frequency 0 to 500 Hz against time 0 to 1.9 s, with power in colour: a bright straight line rises from about 0 Hz at the start to about 460 Hz at 1.85 s.', 'Lab 3, figure 3 (left): linear chirp'],
        '3.3b': [300, 219, 'A spectrogram, frequency 0 to 500 Hz against time 0 to 1.9 s: a bright curve starts at about 100 Hz, rises slowly at first and then faster, curving upward to about 440 Hz at 1.85 s.', 'Lab 3, figure 3 (right): quadratic chirp'],
        '4.1': [400, 195, 'Magnitude of a band-pass FIR filter’s frequency response from 0 to π rad, centred at 0.4π: a main lobe peaking at 1 near 1.26 rad, with a dashed box marking the passband where the magnitude exceeds 0.707, and dashed boxes on either side marking the stopbands where it stays below 0.25, with small ripples (sidelobes) in them.', 'Lab 4, figure 1'],
        '6.2': [240, 209, 'A contrast-stretching map s = T(r), input level r from 0 to L − 1 across, output level s from 0 to L − 1 up: a shallow line from the origin to the point (r1, s1), a steep line from there to (r2, s2), and a shallow line on to (L − 1, L − 1).', 'Lab 6, figure 2'],
        '6.3': [380, 165, 'Two intensity-slicing maps, input r across, output s up, from 0 to L − 1. Left: s is low everywhere except between r = A and r = B, where it jumps to a high constant. Right: s = r everywhere except between A and B, where it jumps up to a high constant.', 'Lab 6, figure 3'],
        '7.2': [400, 168, 'Left: an image f(i, j) with its origin (1, 1) at the top left, and a 3 by 3 neighbourhood drawn around the pixel (i, j). Right: the 3 by 3 mask of weights, top row w(1,1), w(1,0), w(1,−1); middle row w(0,1), w(0,0) (shaded, the centre), w(0,−1); bottom row w(−1,1), w(−1,0), w(−1,−1).', 'Lab 7, figure 2'],
        '7.3': [240, 307, 'A colour photograph of a rocky desert under a hazy sky: the top third is smooth, even sky; below the horizon, stones and rocks of many sizes are scattered over the ground, and the bottom edge shows part of a spacecraft’s deck and cables.', 'Lab 7, image for pre-lab question 1 (NASA)'],
        '7.4': [260, 254, 'A square greyscale image about 512 pixels wide, with axes marked every 50 pixels: soft vertical stripes, each fading smoothly from white to black and back, repeating across the image, the same in every row.', 'Lab 7, image for pre-lab question 2']
    });
    let order = 0;
    const Q = (q, it) => ({n: ++order, q, ...it});
    const P = (k, it) => Q('p' + k, {word: 'pre-lab question', say: String(k), show: 'P' + k, ...it}); // a pre-lab question
    const g = (v, s = 4) => String(roundSig(v, s)); // a value in the steps, to s significant figures
    const deg = (label, v) => ({...bnum(label, v, '°'), abs: 0.2});
    const yesno = (label, ans) => bchoice(label, ['yes', 'no'], ans);
    const PI = Math.PI, TAU = 2 * PI, D = r => r * 180 / PI;
    const wrap = d => { while (d > 180) d -= 360; while (d <= -180) d += 360; return d; };
    /* FIR frequency response H(e^{jΩ}) = Σ b_k e^{−jΩk}, as a complex number. */
    const fr = (b, W) => b.reduce((s, x, k) => ca(s, cx(x * Math.cos(W * k), -x * Math.sin(W * k))), cx(0));
    /* Filter a sequence by an FIR filter (conv truncated to the input's length, zero initial state). */
    const fir = (b, x) => x.map((_, n) => b.reduce((s, bk, k) => s + (n - k >= 0 ? bk * x[n - k] : 0), 0));
    /* Amplitude and phase (degrees) of a sampled sinusoid of known frequency W, by least squares on samples n0…n1. */
    const fitSin = (y, W, n0, n1) => { let cc = 0, ss = 0, cs_ = 0, yc = 0, ys = 0; for (let n = n0; n <= n1; n++) { const c = Math.cos(W * n), s = Math.sin(W * n); cc += c * c; ss += s * s; cs_ += c * s; yc += y[n] * c; ys += y[n] * s; }
        const det_ = cc * ss - cs_ * cs_, a = (yc * ss - ys * cs_) / det_, b = (ys * cc - yc * cs_) / det_; return {amp: Math.hypot(a, b), ph: D(Math.atan2(-b, a))}; }; // y ≈ a cos Wn + b sin Wn = amp cos(Wn + ph)
    /* The L-point band-pass filter of Lab 4: h[n] = (2/L) cos(Ω_c n), n = 0…L−1. */
    const bpf = (L, wc = 0.44 * PI) => Array.from({length: L}, (_, n) => 2 / L * Math.cos(wc * n));
    /* 2-D helpers for Lab 7: correlate a mask with an image (MATLAB's imfilter: the mask laid on the neighbourhood as
       written, zero padding), optionally rounding and clipping to uint8 as imfilter does for uint8 images. */
    const imfilt = (X, w, u8 = false) => X.map((row, i) => row.map((_, j) => { let s = 0; const r = (w.length - 1) / 2, c = (w[0].length - 1) / 2;
        for (let a = 0; a < w.length; a++) for (let b = 0; b < w[0].length; b++) { const ii = i + a - r, jj = j + b - c; if (ii >= 0 && ii < X.length && jj >= 0 && jj < row.length) s += w[a][b] * X[ii][jj]; }
        return u8 ? Math.min(255, Math.max(0, Math.round(s))) : s; }));
    const ones = (n, v = 1) => Array.from({length: n}, () => new Array(n).fill(v));
    /* A scalar ODE by fourth-order Runge–Kutta from t = 0: the samples x(0), x(dt), … x(t1). */
    const rk = (f, x0, t1, dt) => { const out = [x0]; let x = x0, t = 0; const n = Math.round(t1 / dt);
        for (let i = 0; i < n; i++) { const k1 = f(t, x), k2 = f(t + dt / 2, x + dt / 2 * k1), k3 = f(t + dt / 2, x + dt / 2 * k2), k4 = f(t + dt, x + dt * k3); x += dt / 6 * (k1 + 2 * k2 + 2 * k3 + k4); t += dt; out.push(x); }
        return out; };
    /* MATLAB's colon a:step:b as a list of values, and 1-based indexing x(i). */
    const colon = (a, step, b) => { const n = Math.floor((b - a) / step + 1e-10); return Array.from({length: n + 1}, (_, k) => a + k * step); };

    /* ---------------- Lab 1: MATLAB basics ---------------- */
    const G411 = [[1 / 100 + 1 / 1000 + 1 / 270, -1 / 270, 0], [-1 / 270, 1 / 270 + 1 / 3300 + 1 / 480, -1 / 480], [0, -1 / 480, 1 / 480 + 1 / 50]], v411 = NUM.solve(G411, [10 / 100, 0, 0.1]);
    const H41 = cd(cx(1), cx(1, 1.5)), Vc41 = cm(H41, cp(5, 10)); // V_C/V_S = 1/(1 + jωRC), ωRC = 3000·50·10 µF = 1.5
    /* The RC circuit's steady state from its differential equation, RC dv/dt = v_S − v: amplitude and phase (°). */
    const rcSteady = (A, phDeg) => { const dt = 1e-6, y = rk((t, v) => (A * Math.cos(3000 * t + phDeg * PI / 180) - v) / 5e-4, 0, 0.02, dt); return fitSin(y, 3000 * dt, 10000, 20000); };
    chapter('bolstad', {slug: 'lab1', title: 'Lab 1: MATLAB Basics', short: 'Lab 1', word: 'section', url: labUrl(1), topic: 'signals', level: 1, from: FROM, minutes: '5–15 min',
        prereq: T`Node-voltage analysis; phasors, $A\angle\phi = Ae^{j\phi}$ with the angle in radians in MATLAB; vectors indexed from 1 in MATLAB.`,
        idea: 'MATLAB does linear algebra and complex arithmetic directly: a circuit’s node equations become one matrix solve, a phasor divider is one line, and a whole column of inputs goes through the same line at once.'}, [
        Q('4.1.1', {title: 'Three node voltages by one matrix solve', topic: 'circuits', level: 2, minutes: '10–15 min', figs: ['1.2'],
            text: T`Node-voltage analysis of the circuit shown gives
            $\dfrac{v_1 - 10}{100} + \dfrac{v_1}{1000} + \dfrac{v_1 - v_2}{270} = 0$, $\dfrac{v_2 - v_1}{270} + \dfrac{v_2}{3300} + \dfrac{v_2 - v_3}{480} = 0$ and $\dfrac{v_3 - v_2}{480} + \dfrac{v_3}{50} = 0.1$.
            Written as $\mathbf{G}\mathbf{v} = \mathbf{i}$, MATLAB solves it in one line with its left-division (backslash) operator. Find $v_1$, $v_2$ and $v_3$.`,
            parts: [bnum('$v_1$', v411[0], 'V'), bnum('$v_2$', v411[1], 'V'), bnum('$v_3$', v411[2], 'V')],
            hints: [T`Collect each equation's terms by voltage: the diagonal of $\mathbf{G}$ holds the sum of the conductances at a node, the off-diagonal entries minus the conductance between two nodes, and $\mathbf{i}$ the source terms: $10/100$, $0$ and $0.1$.`, T`Solve the $3\times3$ system by elimination: the first row gives $v_1$ in terms of $v_2$, the third $v_3$ in terms of $v_2$.`],
            steps: [T`$\mathbf{G} = \begin{bmatrix} ${g(G411[0][0])} & ${g(G411[0][1])} & 0 \\ ${g(G411[1][0])} & ${g(G411[1][1])} & ${g(G411[1][2])} \\ 0 & ${g(G411[2][1])} & ${g(G411[2][2])} \end{bmatrix}$ (siemens), $\mathbf{i} = \begin{bmatrix} 0.1 \\ 0 \\ 0.1 \end{bmatrix}$ (amperes).`,
                T`Row 1: $v_1 = (0.1 + v_2/270)/${g(G411[0][0])}$; row 3: $v_3 = (0.1 + v_2/480)/${g(G411[2][2])}$. Put both into row 2 and solve: $v_2 = ${g(v411[1])}\,\text{V}$.`,
                T`Then $v_1 = ${g(v411[0])}\,\text{V}$ and $v_3 = ${g(v411[2])}\,\text{V}$. Check at node 3: $(${g(v411[2])} - ${g(v411[1])})/480 + ${g(v411[2])}/50 = ${g((v411[2] - v411[1]) / 480 + v411[2] / 50)}\,\text{A}$, the source's 0.1 A.`],
            changes: 'The lab asks for MATLAB code and its result; here the result is asked for.',
            verify: () => { // Gauss–Seidel on the KCL equations, from the circuit's elements
                let v1 = 0, v2 = 0, v3 = 0; for (let k = 0; k < 500; k++) { v1 = (10 / 100 + v2 / 270) / (1 / 100 + 1 / 1000 + 1 / 270); v2 = (v1 / 270 + v3 / 480) / (1 / 270 + 1 / 3300 + 1 / 480); v3 = (0.1 + v2 / 480) / (1 / 480 + 1 / 50); }
                return [v1, v2, v3]; }}),
        Q('4.1.2', {title: 'A capacitor’s phasor voltage', topic: 'circuits', level: 2, figs: ['1.3'],
            text: T`In the RC circuit shown, $v_S(t) = 5\cos(3000t + 10^\circ)\,\text{V}$, $R = 50\,\Omega$ and $C = 10\,\mu\text{F}$. A phasor voltage divider gives $\mathbf{V}_C = \dfrac{Z_C}{Z_R + Z_C}\,5\angle10^\circ$ with $Z_C = -j/(\omega C)$; in MATLAB, <code>Vs = 5*exp(1i*10*pi/180)</code> and <code>Vc = Zc/(Zr+Zc)*Vs</code>. Find $\mathbf{V}_C$ in rectangular form, then its magnitude and phase, which give $v_C(t)$.`,
            parts: [bnum('Real part of $\\mathbf{V}_C$', Vc41.re, 'V'), bnum('Imaginary part of $\\mathbf{V}_C$', Vc41.im, 'V'), bnum('Amplitude of $v_C(t)$', cabs(Vc41), 'V'), deg('Phase of $v_C(t)$', cphase(Vc41))],
            printed: [1.9158, -2.0055, null, null],
            hints: [T`$Z_C = -j/(3000 \times 10^{-5}) = -j33.33\,\Omega$, so $\dfrac{Z_C}{Z_R + Z_C} = \dfrac{1}{1 + j\omega RC} = \dfrac{1}{1 + j1.5}$.`, T`MATLAB's abs and angle give the polar form; angle returns radians, so multiply by $180/\pi$ for degrees.`],
            steps: [T`$\dfrac{1}{1 + j1.5} = ${g(cabs(H41))}\angle${g(cphase(H41))}^\circ$ and $5\angle10^\circ$ multiply to $\mathbf{V}_C = ${g(cabs(Vc41))}\angle${g(cphase(Vc41))}^\circ$.`,
                T`In rectangular form, $\mathbf{V}_C = ${g(Vc41.re, 5)} - j${g(-Vc41.im, 5)}\,\text{V}$, as the lab prints.`,
                T`So $v_C(t) = ${g(cabs(Vc41))}\cos(3000t ${g(cphase(Vc41))}^\circ)\,\text{V}$: the capacitor lags the source by ${g(-cphase(H41))}°.`],
            changes: 'The lab asks for v_C(t); here its rectangular form, amplitude and phase are asked for.',
            verify: () => { const s = rcSteady(5, 10), V = cp(s.amp, s.ph); return [V.re, V.im, s.amp, s.ph]; }}),
        Q('4.1.3', {title: 'Four sources through one line', topic: 'circuits', level: 2, figs: ['1.3'],
            text: T`The same RC circuit is driven, in turn, by $5\cos(3000t + 10^\circ)$, $5\cos(3000t + 20^\circ)$, $10\cos(3000t + 25^\circ)$ and $15\cos(3000t)$ volts. Since all four have the same frequency, MATLAB puts their phasors in one column vector <code>Vs</code> and finds all four capacitor voltages with the same line, <code>Vc = Zc/(Zr+Zc)*Vs</code>. Give the divider's gain and phase shift, and the amplitude and phase of $v_C(t)$ for the third and fourth sources.`,
            parts: [bnum('Gain $|\\mathbf{V}_C/\\mathbf{V}_S|$', cabs(H41)), deg('Phase shift', cphase(H41)), bnum('Third source: amplitude', 10 * cabs(H41), 'V'), deg('Third source: phase', 25 + cphase(H41)), bnum('Fourth source: amplitude', 15 * cabs(H41), 'V'), deg('Fourth source: phase', cphase(H41))],
            hints: [T`The divider is the same complex number for every source at 3000 rad/s: $\dfrac{1}{1 + j1.5}$.`, T`Multiplying phasors multiplies amplitudes and adds angles.`],
            steps: [T`$\dfrac{1}{1 + j1.5}$ has magnitude $1/\sqrt{1 + 2.25} = ${g(cabs(H41))}$ and angle $-\arctan 1.5 = ${g(cphase(H41))}^\circ$.`,
                T`Source 2: $5\angle20^\circ \to ${g(5 * cabs(H41))}\angle${g(20 + cphase(H41))}^\circ$. Source 3: $10\angle25^\circ \to ${g(10 * cabs(H41))}\angle${g(25 + cphase(H41))}^\circ$.`,
                T`Source 4: $15\angle0^\circ \to ${g(15 * cabs(H41))}\angle${g(cphase(H41))}^\circ$, so $v_C(t) = ${g(15 * cabs(H41))}\cos(3000t ${g(cphase(H41))}^\circ)\,\text{V}$.`],
            changes: 'The lab asks for the four time-domain answers; here the gain, phase shift and two of them are asked for.',
            verify: () => { const a = rcSteady(1, 0), b = rcSteady(10, 25), c = rcSteady(15, 0); return [a.amp, a.ph, b.amp, b.ph, c.amp, c.ph]; }}),
        Q('4.2', {title: 'Indexing a signal from 1', minutes: '5–10 min',
            text: T`The signal $x[n] = \cos(2\pi\,0.01\,n)$ for $n = 0, 1, \ldots, 9$ is stored in MATLAB by <code>n = 0:9; x = cos(2*pi*0.01*n)</code>. MATLAB indexes arrays from 1, so <code>x(1)</code> holds $x[0]$. Which $n$ does <code>x(4)</code> hold, and what is its value? How many values does <code>x(1:2:end)</code> list, and what is the last value of <code>x(2:2:end)</code>?`,
            parts: [bround('$n$ held in x(4)', '3'), bnum('x(4)', Math.cos(2 * PI * 0.01 * 3)), bround('Values in x(1:2:end)', '5'), bnum('Last value of x(2:2:end)', Math.cos(2 * PI * 0.01 * 9))],
            printed: [null, 0.9823, null, 0.8443],
            hints: [T`x(k) holds $x[k - 1]$.`, T`1:2:end runs 1, 3, 5, 7, 9; 2:2:end runs 2, 4, 6, 8, 10.`],
            steps: [T`x(4) is $x[3] = \cos(0.06\pi) = ${g(Math.cos(0.06 * PI), 5)}$; x(0) would be an error, since MATLAB has no index 0.`,
                T`x(1:2:end) picks indices 1, 3, 5, 7, 9: five values, $x[0], x[2], \ldots, x[8]$.`,
                T`x(2:2:end) ends at index 10, $x[9] = \cos(0.18\pi) = ${g(Math.cos(0.18 * PI), 5)}$.`],
            changes: 'The lab shows these commands and their output; here the reader works them out.',
            verify: () => { const n = colon(0, 1, 9), x = n.map(k => Math.cos(2 * PI * 0.01 * k)), at = i => x[i - 1], odd = colon(1, 2, x.length).map(at), even = colon(2, 2, x.length).map(at); return [n[4 - 1], at(4), odd.length, even[even.length - 1]]; }}),
        Q('4.2.2', {title: 'Two tones and a step', minutes: '5–10 min',
            text: T`The lab builds one second of sound at $F_s = 44.1\,\text{kHz}$: <code>t = -0.5:1/Fs:0.5</code>, <code>x = 0.3*cos(2*pi*440*t)</code>, <code>y = 0.3*cos(2*pi*349.23*t)</code>, a step <code>u = [zeros(1,22050), ones(1,22051)]</code>, and <code>s = x + u.*y</code>. How many samples does <code>t</code> hold, and at what time does the second tone start? The tones are the notes A (440 Hz) and F (349.23 Hz): what is their frequency ratio, and how many equal-tempered semitones apart are they (each semitone a ratio of $2^{1/12}$)?`,
            parts: [bround('Samples in t', '44101'), bnum('Time the second tone starts', 0, 's'), bnum('Frequency ratio', 440 / 349.23), bround('Semitones', '4')],
            hints: [T`The colon list includes both ends: $(0.5 - (-0.5))F_s + 1$ samples.`, T`u has 22 050 zeros, so its first 1 is sample 22 051, at $t = -0.5 + 22\,050/F_s$. For the semitones, take $12\log_2$ of the ratio.`],
            steps: [T`t holds $44\,100 + 1 = 44\,101$ samples, from $-0.5$ to $0.5\,\text{s}$; u has $22\,050 + 22\,051 = 44\,101$ values to match.`,
                T`The first 1 of u is sample 22 051, at $t = -0.5 + 22\,050/44\,100 = 0\,\text{s}$: the A plays alone for half a second, then the F joins it.`,
                T`$440/349.23 = ${g(440 / 349.23, 5)}$ and $12\log_2 ${g(440 / 349.23, 5)} = ${g(12 * Math.log2(440 / 349.23), 4)} \approx 4$ semitones: a major third.`],
            changes: 'The lab asks the reader to describe the sound; here its timing and the interval are asked for.',
            verify: () => { const Fs = 44100, t = colon(-0.5, 1 / Fs, 0.5), u = [...new Array(22050).fill(0), ...new Array(22051).fill(1)], k = u.indexOf(1); return [t.length, t[k], 440 / 349.23, Math.round(12 * Math.log2(440 / 349.23))]; }}),
        Q('4.2.3', {title: 'A checkerboard image', minutes: '5–10 min',
            text: T`MATLAB treats an image as a matrix: <code>im = [zeros(20,20), ones(20,20); ones(20,20), zeros(20,20)]</code> is a 40 by 40 image of four squares (0 black, 1 white), and <code>board = repmat(im,4,4)</code> repeats it in a 4 by 4 grid. How many rows does <code>board</code> have, how many white squares does it show, and how many white pixels? What is <code>board(25,5)</code>, the pixel in row 25 and column 5?`,
            parts: [bround('Rows of board', '160'), bround('White squares', '32'), bround('White pixels', '12800'), bround('board(25,5)', '1')],
            hints: [T`Each copy of im is 40 by 40 and holds two white 20 by 20 squares.`, T`Rows 21–40 of im start with ones(20,20).`],
            steps: [T`board is $4 \times 40 = 160$ rows by 160 columns: an 8 by 8 checkerboard of 20-pixel squares, since neighbouring copies alternate as well.`,
                T`16 copies with 2 white squares each: 32 white squares, $32 \times 400 = 12\,800$ white pixels, half the image.`,
                T`Row 25 falls in rows 21–40 of the first copy, column 5 in columns 1–20: the ones(20,20) block, so board(25,5) = 1, white.`],
            changes: 'The lab displays the image; here its size and contents are asked for.',
            verify: () => { const im = Array.from({length: 40}, (_, r) => Array.from({length: 40}, (_, c) => (r < 20) === (c >= 20) ? 1 : 0)), board = Array.from({length: 160}, (_, r) => Array.from({length: 160}, (_, c) => im[r % 40][c % 40]));
                let white = 0, squares = 0; for (let r = 0; r < 160; r++) for (let c = 0; c < 160; c++) { white += board[r][c]; if (board[r][c] && (r % 20 === 0) && (c % 20 === 0)) squares++; }
                return [board.length, squares, white, board[25 - 1][5 - 1]]; }})
    ]);

    /* ---------------- Lab 2: tuning forks ---------------- */
    /* A cantilever tine's first mode: f = (1.875²/(2πL²))·√(EI/(ρA)); steel, 5 mm square section. */
    const tine = L => { const E = 200e9, rho = 7850, a = 5e-3, I = a ** 4 / 12, A = a * a; return 1.875 ** 2 / (TAU * L * L) * Math.sqrt(E * I / (rho * A)); };
    const tineLen = (f, scale = 1) => NUM.bisect(L => tine(L) * scale - f, 1e-3, 2);
    chapter('bolstad', {slug: 'lab2', title: 'Lab 2: Tuning Forks', short: 'Lab 2', word: 'section', url: labUrl(2), topic: 'measurement', level: 2, from: FROM, minutes: '10–15 min',
        prereq: T`Period and frequency, $f = 1/T$; sampling at $F_s$ samples per second; the Nyquist frequency $F_s/2$; a DFT of $N$ samples has bins $F_s/N$ apart.`,
        idea: 'A tuning fork is a nearly pure, slowly decaying sinusoid, so its frequency can be measured twice, from the period on a time plot and from the peak of a spectrum, and the two should agree.'}, [
        P(1, {title: 'How long is a higher fork?', level: 1, minutes: '5–10 min',
            text: T`The lab uses tuning forks from 128 Hz to 4096 Hz. Each tine vibrates like a cantilever beam, at $f = \dfrac{1.875^2}{2\pi L^2}\sqrt{\dfrac{EI}{\rho A}}$, where $L$ is the tine's length, $E$ the metal's Young's modulus, $I$ the second moment of area of its cross-section, $\rho$ its density and $A$ its cross-sectional area. If every fork has the same stiffness and cross-section, do the tines get longer or shorter as the frequency rises? How many times longer is a 128 Hz fork's tine than a 4096 Hz fork's? If the 512 Hz fork's tines are 80 mm long, how long are the 1024 Hz fork's?`,
            parts: [bchoice('As frequency rises, tines get', ['longer', 'shorter'], 'shorter'), bnum('$L_{128}/L_{4096}$', Math.sqrt(32)), bnum('1024 Hz tine', 80 / Math.SQRT2, 'mm')],
            hints: [T`Everything under the square root is the same for every fork, so $f \propto 1/L^2$.`, T`Then $L \propto 1/\sqrt{f}$: $\dfrac{L_1}{L_2} = \sqrt{\dfrac{f_2}{f_1}}$.`],
            steps: [T`With $E$, $I$, $\rho$ and $A$ fixed, $fL^2$ is constant, so a higher fork has shorter tines.`,
                T`$\dfrac{L_{128}}{L_{4096}} = \sqrt{\dfrac{4096}{128}} = \sqrt{32} = ${g(Math.sqrt(32))}$.`,
                T`Doubling the frequency divides the length by $\sqrt2$: $80/\sqrt2 = ${g(80 / Math.SQRT2)}\,\text{mm}$.`],
            changes: 'A pre-lab question the lab asks in words; here the formula it points to is given, and the 80 mm length is chosen for a numerical answer.',
            verify: () => { const k = 80e-3 / tineLen(512); /* scale to make the 512 Hz fork 80 mm */ const L = f => NUM.bisect(x => tine(x / k) - f, 1e-4, 5); return [L(4096) > L(128) ? 'longer' : 'shorter', L(128) / L(4096), L(1024) * 1e3]; }}),
        Q('4.3b', {title: 'Frequency from a time plot', minutes: '10–15 min',
            text: T`On a recording of a fork labelled A-440, zoomed in to a few periods, two successive peaks are read at 5.85 ms and 8.15 ms. What frequency does that give, and how far off 440 Hz is it, in percent? The recording was sampled at $F_s = 8000\,\text{Hz}$, so a peak can only be read to the nearest sample: what is the sampling interval? To do better, the lab suggests timing $N$ peaks and dividing by $N - 1$. A 1024 Hz fork's recording has its first peak at sample 1200 and its eleventh at sample 1278: what frequency does that give? What would two adjacent peaks, 8 samples apart, have given?`,
            parts: [bnum('Frequency from one period', 1000 / 2.3, 'Hz'), bnum('Error from 440 Hz', 100 * (1000 / 2.3 - 440) / 440, '%'), bnum('Sampling interval', 1e3 / 8000, 'ms'), bnum('Frequency from 11 peaks', 10 * 8000 / 78, 'Hz'), bnum('Frequency from 2 adjacent peaks', 8000 / 8, 'Hz')],
            hints: [T`$f = 1/T$, with $T = 8.15 - 5.85\,\text{ms}$.`, T`Eleven peaks span ten periods: $T = \dfrac{78}{10}$ samples $= \dfrac{7.8}{8000}\,\text{s}$.`],
            steps: [T`$T = 2.3\,\text{ms}$, $f = 1000/2.3 = ${g(1000 / 2.3)}\,\text{Hz}$, ${g(100 * (1000 / 2.3 - 440) / 440, 3)}% from 440 Hz: reading each peak to about $\pm0.03\,\text{ms}$ already moves the answer by a few hertz.`,
                T`At 8000 Hz, samples are $0.125\,\text{ms}$ apart; a 1024 Hz period is only $7.8125$ samples, so a single period reads as 7 or 8 samples.`,
                T`Ten periods in 78 samples: $f = \dfrac{10 \times 8000}{78} = ${g(10 * 8000 / 78)}\,\text{Hz}$, within 0.2% of 1024 Hz. Two adjacent peaks 8 samples apart give $8000/8 = 1000\,\text{Hz}$, 2.3% low: timing many peaks spreads the one-sample error over many periods.`],
            changes: 'The lab’s example recording (from another source, not shown here) gives the first reading; the sample numbers of the 1024 Hz recording are chosen here.',
            verify: () => { // sample a 1024 Hz cosine with a crest at n = 1200 and find its peak samples
                const Fs = 8000, f0 = 1024, x = Array.from({length: 1400}, (_, n) => Math.cos(TAU * f0 * (n - 1200) / Fs)), pk = [];
                for (let n = 1200; n < 1399 && pk.length < 11; n++) if (x[n] >= x[n - 1] && x[n] > x[n + 1]) pk.push(n);
                return [1 / ((8.15 - 5.85) / 1e3), (1 / 2.3e-3 / 440 - 1) * 100, 1e3 / Fs, (pk.length - 1) * Fs / (pk[10] - pk[0]), Fs / (pk[1] - pk[0])]; }}),
        Q('4.3c', {title: 'Sampling a fork for three seconds', minutes: '10–15 min',
            text: T`The forks are recorded at $F_s = 8000\,\text{Hz}$ for 3 s. How many samples is that, and how far apart in frequency are the bins of its FFT? What is the highest frequency the recording can represent, and where would a 4096 Hz fork appear in the spectrum? The envelope of a fork's signal falls from 0.45 V at $t = 1\,\text{s}$ to 0.18 V at $t = 4\,\text{s}$: what is its average decay rate, and, if the decay is exponential, its time constant?`,
            parts: [bround('Samples', '24000'), bnum('FFT bin spacing', 8000 / 24000, 'Hz'), bnum('Highest frequency', 4000, 'Hz'), bnum('A 4096 Hz fork appears at', 3904, 'Hz'), bnum('Decay rate', 0.09, 'V/s'), bnum('Time constant', 3 / Math.log(0.45 / 0.18), 's')],
            hints: [T`An $N$-point FFT spans $F_s$ in $N$ bins; the Nyquist frequency is $F_s/2$.`, T`A tone above $F_s/2$ folds back: it appears at $F_s - f$. For the exponential, $0.18 = 0.45\,e^{-3/\tau}$.`],
            steps: [T`$3 \times 8000 = 24\,000$ samples; bins are $F_s/N = 1/3\,\text{s}^{-1}$, that is $0.333\,\text{Hz}$, apart: the reciprocal of the recording's length.`,
                T`The Nyquist frequency is $4000\,\text{Hz}$, so forks up to 2048 Hz are safe. A 4096 Hz tone folds to $8000 - 4096 = 3904\,\text{Hz}$: it would be mistaken for a 3904 Hz fork.`,
                T`The envelope falls $0.27\,\text{V}$ in 3 s: $0.09\,\text{V/s}$ on average. As an exponential, $\tau = \dfrac{3}{\ln(0.45/0.18)} = ${g(3 / Math.log(2.5))}\,\text{s}$.`],
            changes: 'The envelope readings are chosen here; the lab measures them on the reader’s own recording.',
            verify: () => { // the alias by a DFT of the sampled 4096 Hz tone (1 s, 1 Hz bins), the time constant by bisection
                const Fs = 8000, N = 8000, x = Array.from({length: N}, (_, n) => Math.cos(TAU * 4096 * n / Fs)); let best = 0, kb = 0;
                for (let k = 3800; k <= 4000; k++) { let re = 0, im = 0; for (let n = 0; n < N; n++) { re += x[n] * Math.cos(TAU * k * n / N); im -= x[n] * Math.sin(TAU * k * n / N); } const m = Math.hypot(re, im); if (m > best) { best = m; kb = k; } }
                const tau = NUM.bisect(t => 0.45 * Math.exp(-3 / t) - 0.18, 0.1, 100);
                return [3 * Fs, Fs / (3 * Fs), Fs / 2, kb * Fs / N, (0.45 - 0.18) / 3, tau]; }})
    ]);

    /* ---------------- Lab 3: impulse response, chirps and spectrograms ---------------- */
    const R = (k, it) => Q('r' + k, {word: 'pre-lab reading', say: String(k), show: 'R' + k, ...it}); // a problem built on the pre-lab reading
    const dPsi = (psi, t, h = 1e-6) => (psi(t + h) - psi(t - h)) / (2 * h) / TAU; // instantaneous frequency (Hz) of a phase function
    /* Frequency near t0 from a finely sampled cos Ψ(t): the zero crossings in [t0 − w, t0 + w], located by interpolation. */
    const fZero = (psi, t0, w = 0.02, fs = 2e6) => { const n0 = Math.round((t0 - w) * fs), n1 = Math.round((t0 + w) * fs), z = []; let prev = Math.cos(psi(n0 / fs));
        for (let n = n0 + 1; n <= n1; n++) { const cur = Math.cos(psi(n / fs)); if (prev * cur < 0) z.push((n - 1 + prev / (prev - cur)) / fs); prev = cur; }
        return (z.length - 1) / (2 * (z[z.length - 1] - z[0])); };
    /* Apparent frequency of a chirp sampled at fs: the per-sample phase step, wrapped to (−π, π]. */
    const fApparent = (psi, t, fs) => { let d = psi(t + 1 / fs) - psi(t); d = ((d + PI) % TAU + TAU) % TAU - PI; return Math.abs(d) * fs / TAU; };
    const segs = (N, win, ov) => { let k = 0; for (let s = 0; s + win <= N; s += win - ov) k++; return k; }; // spectrogram segments, stepping the window
    chapter('bolstad', {slug: 'lab3', title: 'Lab 3: Impulse Response and Auralization', short: 'Lab 3', word: 'section', url: labUrl(3), topic: 'modulation', level: 2, from: FROM, minutes: '10–15 min',
        prereq: T`A sinusoid $\cos\Psi(t)$ has instantaneous frequency $f_i = \dfrac{1}{2\pi}\dfrac{d\Psi}{dt}$; a linear chirp from $f_0$ to $f_1$ in $t_1$ seconds has $f_i = f_0 + \beta t$ with $\beta = (f_1 - f_0)/t_1$; sampling at $F_s$ folds frequencies above $F_s/2$.`,
        idea: 'A chirp sweeps its frequency through time, so a spectrogram, a spectrum taken over short sliding windows, draws it as a line; and once the sweep passes half the sampling rate, the samples fold it back down.'}, [
        R(1, {title: 'Instantaneous frequency of three phases',
            text: T`The pre-lab reading builds signals $x(t) = A\cos\Psi(t)$ from three phase functions: $\Psi(t) = 2\pi\mu t^2 + 2\pi f_0t + \phi$, $\Psi(t) = e^{at} + 2\pi f_0t + \phi$ and $\Psi(t) = \cos(2\pi f_mt) + 2\pi f_0t + \phi$, and judges each by its instantaneous frequency $f_i(t) = \dfrac{1}{2\pi}\dfrac{d\Psi}{dt}$. With $\mu = 250\,\text{Hz/s}$, $f_0 = 100\,\text{Hz}$, $a = 3\,\text{s}^{-1}$ and $f_m = 5\,\text{Hz}$, find $f_i$ at $t = 1\,\text{s}$ for the first two and the highest $f_i$ of the third. The reading's logarithmic chirp has $f_i(t) = f_0\beta^t$ with $\beta = (f_1/f_0)^{1/t_1}$: for a sweep from 20 Hz at $t = 0$ to 20 kHz at $t_1 = 10\,\text{s}$, find $f_i$ at 5 s.`,
            parts: [bnum('First: $f_i(1)$', 600, 'Hz'), bnum('Second: $f_i(1)$', 100 + 3 * Math.exp(3) / TAU, 'Hz'), bnum('Third: highest $f_i$', 105, 'Hz'), bnum('Logarithmic: $f_i(5)$', 20 * 1000 ** 0.5, 'Hz')],
            hints: [T`Differentiate and divide by $2\pi$: the constant $\phi$ drops out.`, T`$\dfrac{d}{dt}\cos(2\pi f_mt) = -2\pi f_m\sin(2\pi f_mt)$, which swings between $\pm2\pi f_m$.`],
            steps: [T`First: $f_i = 2\mu t + f_0 = 500t + 100$, so $f_i(1) = 600\,\text{Hz}$: a linear chirp with $\beta = 2\mu$, not $\mu$.`,
                T`Second: $f_i = \dfrac{ae^{at}}{2\pi} + f_0$, so $f_i(1) = \dfrac{3e^3}{2\pi} + 100 = ${g(100 + 3 * Math.exp(3) / TAU)}\,\text{Hz}$; it grows exponentially after that.`,
                T`Third: $f_i = f_0 - f_m\sin(2\pi f_mt)$, swinging between 95 and 105 Hz five times a second: a vibrato.`,
                T`Logarithmic: $\beta = 1000^{1/10} = ${g(1000 ** 0.1)}$ per second, and $f_i(5) = 20 \times 1000^{1/2} = ${g(20 * 1000 ** 0.5)}\,\text{Hz}$, the geometric mean of 20 Hz and 20 kHz.`],
            changes: 'The reading gives the formulas only; the values of μ, f₀, a, f_m and the logarithmic sweep are chosen here.',
            verify: () => { const p1 = t => TAU * 250 * t * t + TAU * 100 * t, p2 = t => Math.exp(3 * t) + TAU * 100 * t, p3 = t => Math.cos(TAU * 5 * t) + TAU * 100 * t, b = 1000 ** 0.1, p4 = t => TAU * 20 * (b ** t - 1) / Math.log(b);
                let hi = 0; for (let t = 0; t < 0.2; t += 1e-5) hi = Math.max(hi, dPsi(p3, t)); return [dPsi(p1, 1), dPsi(p2, 1), hi, dPsi(p4, 5)]; }}),
        R(2, {title: 'Reading the spectrogram demo', topic: 'signals',
            text: T`The reading's demonstration builds $N = 1024$ samples of $x[n] = \sin(\omega_0n) + 10\sin(2\omega_0n)$ with $\omega_0 = 2\pi/5$, and calls <code>spectrogram(x,128,64,[],100)</code>: windows of 128 samples overlapping by 64, at a sampling rate of 100 Hz. At what two frequencies do lines appear, and how many decibels apart are their levels? How long is each window in seconds, and how many windows does the spectrogram compute?`,
            parts: [bnum('Lower line', 20, 'Hz'), bnum('Upper line', 40, 'Hz'), bnum('Level difference', 20, 'dB'), bnum('Window length', 1.28, 's'), bround('Windows', '15')],
            hints: [T`$\omega_0 = 2\pi/5$ radians per sample is one cycle every 5 samples, so at 100 samples per second, $100/5$ Hz.`, T`Amplitudes 1 and 10 differ by $20\log_{10}10$ dB. The windows start every $128 - 64 = 64$ samples and must fit inside 1024.`],
            steps: [T`$\omega_0 = 2\pi/5$ is $1/5$ cycle per sample: $100/5 = 20\,\text{Hz}$, and $2\omega_0$ is $40\,\text{Hz}$, below the Nyquist frequency of 50 Hz.`,
                T`The 40 Hz line is 10 times larger in amplitude: $20\log_{10}10 = 20\,\text{dB}$ brighter.`,
                T`Each window is $128/100 = 1.28\,\text{s}$; they start at samples 0, 64, …, 896, the last that fits: $(1024 - 64)/64 = 15$ windows.`],
            changes: 'The reading asks the reader to run the demonstration; here what it shows is worked out.',
            verify: () => { const N = 1000, x = Array.from({length: N}, (_, n) => Math.sin(TAU / 5 * n) + 10 * Math.sin(2 * TAU / 5 * n)), mag = k => { let re = 0, im = 0; for (let n = 0; n < N; n++) { re += x[n] * Math.cos(TAU * k * n / N); im -= x[n] * Math.sin(TAU * k * n / N); } return Math.hypot(re, im); };
                const m = Array.from({length: N / 2}, (_, k) => mag(k)), top = [...m.keys()].sort((a, b) => m[b] - m[a]).slice(0, 2).sort((a, b) => a - b); // two largest bins, 0.1 Hz apart
                return [top[0] * 100 / N, top[1] * 100 / N, 20 * Math.log10(m[top[1]] / m[top[0]]), 128 / 100, segs(1024, 128, 64)]; }}),
        Q('4.1', {title: 'How long is the auralized voice?', topic: 'signals', level: 1, minutes: '5–10 min',
            text: T`To make a voice sound as if it were recorded in another place, the lab convolves it with that place's impulse response: <code>y = conv(v,h)</code>. Suppose the impulse response you download is a stereo file 2.5 s long at 44.1 kHz, and the voice clip a mono recording 3.2 s long at 16 kHz. How many samples does one channel of the impulse response hold, and how many does the voice hold once resampled to 44.1 kHz to match? How many samples does <code>y</code> hold, and how long does it play?`,
            parts: [bround('Impulse response, per channel', '110250'), bround('Voice at 44.1 kHz', '141120'), bround('Samples in y', '251369'), bnum('Duration of y', 251369 / 44100, 's')],
            hints: [T`Samples = duration × sampling rate. The two signals must share a sampling rate before they are convolved, and a stereo response gives one channel, <code>h(:,1)</code>, to convolve.`, T`A full convolution of lengths $N_v$ and $N_h$ has $N_v + N_h - 1$ samples.`],
            steps: [T`$2.5 \times 44\,100 = 110\,250$ samples per channel; $3.2 \times 44\,100 = 141\,120$ samples of voice after resampling (51 200 before).`,
                T`$y$ has $141\,120 + 110\,250 - 1 = 251\,369$ samples: the last voice sample still echoes for the response's full length.`,
                T`At 44.1 kHz that is $251\,369/44\,100 = ${g(251369 / 44100)}\,\text{s}$: the voice plus the room's 2.5 s tail.`],
            changes: 'The files’ lengths and rates are chosen here; the lab’s files are handed out in class.',
            verify: () => { const Fs = 44100, Nh = Math.round(2.5 * Fs), Nv = Math.round(3.2 * 16000 * Fs / 16000); // the convolution's support: first and last output indices that any pair of samples reaches
                let first = Infinity, last = -Infinity; for (const i of [0, Nv - 1]) for (const j of [0, Nh - 1]) { first = Math.min(first, i + j); last = Math.max(last, i + j); }
                return [Nh, Nv, last - first + 1, (last - first + 1) / Fs]; }}),
        Q('4.2b', {title: 'Reading two chirps', level: 1, minutes: '5–10 min', figs: ['3.3a', '3.3b'],
            text: T`The spectrograms show a linear chirp (left) and a quadratic chirp (right). What is the frequency of each at $t = 1.0\,\text{s}$? Taking $f_i = f_0 + \beta t$ for the linear chirp and $f_i = f_0 + \beta t^2$ for the quadratic one, with $f_0$ read at $t = 0$, find $\beta$ for the linear chirp and predict the quadratic chirp's frequency at $t = 1.5\,\text{s}$.`,
            parts: [bnum('Linear chirp at 1 s', 250, 'Hz', 0.04), bnum('Quadratic chirp at 1 s', 200, 'Hz', 0.04), bnum('Linear chirp: $\\beta$', 250, 'Hz/s', 0.05), bnum('Quadratic chirp at 1.5 s', 325, 'Hz', 0.05)],
            note: 'Values read off a plot: within 4–5%.',
            hints: [T`Read the bright line's height above $t = 1$ on each plot.`, T`The linear chirp starts near 0 Hz; the quadratic one starts near 100 Hz.`],
            steps: [T`At $t = 1\,\text{s}$ the linear chirp's line is at about 250 Hz and the quadratic chirp's at about 200 Hz.`,
                T`Linear: from 0 Hz at $t = 0$ to 250 Hz at 1 s, $\beta = 250\,\text{Hz/s}$; it reaches about 460 Hz at 1.85 s, as the plot shows.`,
                T`Quadratic: $f_0 = 100\,\text{Hz}$ and $100 + \beta = 200$ give $\beta = 100\,\text{Hz/s}^2$, so at 1.5 s, $100 + 100 \times 2.25 = 325\,\text{Hz}$.`],
            changes: 'The lab asks only for the frequencies at 1 s; β and the prediction at 1.5 s are added.',
            verify: () => { const lin = t => TAU * 125 * t * t, quad = t => TAU * (100 * t + 100 * t ** 3 / 3); // MATLAB's chirp(t,0,1,250) and chirp(t,100,1,200,'quadratic')
                return [fZero(lin, 1), fZero(quad, 1), (fZero(lin, 1.5) - fZero(lin, 0.5)) / 1, fZero(quad, 1.5)]; }}),
        Q('4.2c', {title: 'A seven-second sweep', minutes: '10–15 min',
            text: T`Generate a linear chirp from 400 Hz to 4000 Hz lasting 7 s, sampled at 44.1 kHz (<code>t = 0:1/Fs:7</code>). What is its sweep rate $\beta$, and when does it pass 1000 Hz? How many cycles does it go through in all? Its spectrogram is taken with <code>spectrogram(x,2048,1024,[],Fs,'yaxis')</code>: how long is each window, and how many windows are there?`,
            parts: [bnum('$\\beta$', 3600 / 7, 'Hz/s'), bnum('Passes 1000 Hz at', 600 / (3600 / 7), 's'), bnum('Cycles', 15400), bnum('Window length', 2048 / 44.1, 'ms'), bround('Windows', '300')],
            hints: [T`$\beta = (f_1 - f_0)/t_1$. The number of cycles is $\int_0^7 f_i\,dt$: the average frequency times the duration.`, T`<code>t</code> holds $7F_s + 1$ samples; windows of 2048 start every 1024 samples.`],
            steps: [T`$\beta = 3600/7 = ${g(3600 / 7)}\,\text{Hz/s}$; $400 + \beta t = 1000$ at $t = ${g(600 / (3600 / 7))}\,\text{s}$.`,
                T`The frequency rises linearly, so the average is $(400 + 4000)/2 = 2200\,\text{Hz}$ and the chirp goes through $2200 \times 7 = 15\,400$ cycles.`,
                T`Each window is $2048/44\,100 = ${g(2048 / 44.1)}\,\text{ms}$ long. With $7 \times 44\,100 + 1 = 308\,701$ samples, windows starting every 1024 samples give $\lfloor(308\,701 - 1024)/1024\rfloor = 300$.`],
            changes: 'The lab asks for the sound and its spectrogram; here the sweep rate, cycle count and window figures are asked for.',
            verify: () => { const Fs = 44100, b = 3600 / 7, psi = t => TAU * (400 * t + b * t * t / 2), N = 7 * Fs + 1; let z = 0, prev = 1; for (let n = 1; n < N; n++) { const c = Math.cos(psi(n / Fs)); if (prev * c < 0) z++; prev = c; }
                return [fZero(psi, 3.5, 0.01) - fZero(psi, 2.5, 0.01), NUM.bisect(t => dPsi(psi, t) - 1000, 0, 7), z / 2, 2048 / Fs * 1e3, segs(N, 2048, 1024)]; }}),
        Q('4.2d', {title: 'A sweep downward', level: 1, minutes: '5–10 min',
            text: T`Synthesize a linear chirp lasting 5 s at a sampling rate of 11 025 Hz, starting at 5000 Hz and ending at 20 Hz. Does it chirp up or down? What is its sweep rate, and its frequency halfway through? What is the highest frequency this sampling rate can represent, and does any part of the chirp alias?`,
            parts: [bchoice('It chirps', ['up', 'down'], 'down'), bnum('$\\beta$', -996, 'Hz/s'), bnum('Frequency at 2.5 s', 2510, 'Hz'), bnum('Highest frequency', 5512.5, 'Hz'), yesno('Does it alias?', 'no')],
            hints: [T`$\beta = (20 - 5000)/5$.`, T`The Nyquist frequency is $F_s/2$; the chirp never goes above its starting 5000 Hz.`],
            steps: [T`From 5000 Hz down to 20 Hz: it chirps down, at $\beta = -4980/5 = -996\,\text{Hz/s}$, and the movement is linear.`,
                T`At 2.5 s: $5000 - 996 \times 2.5 = 2510\,\text{Hz}$, the average of the two ends.`,
                T`The Nyquist frequency is $11\,025/2 = 5512.5\,\text{Hz}$, above the chirp's 5000 Hz start: no aliasing.`],
            changes: 'The lab asks the reader to listen and describe; here the sweep’s numbers are asked for.',
            verify: () => { const psi = t => TAU * (5000 * t - 498 * t * t), f1 = fZero(psi, 1), f4 = fZero(psi, 4), fs = 11025; let top = 0; for (let t = 0; t <= 5; t += 0.01) top = Math.max(top, dPsi(psi, t));
                return [f4 < f1 ? 'down' : 'up', (f4 - f1) / 3, fZero(psi, 2.5), fs / 2, top > fs / 2 ? 'yes' : 'no']; }}),
        Q('4.2e', {title: 'A sweep that folds back', level: 3, minutes: '15–20 min',
            text: T`Synthesize a linear chirp lasting 10 s at a sampling rate of 11 025 Hz, starting at 20 Hz, whose frequency at $t = 1\,\text{s}$ is 1200 Hz. What is its sweep rate, and what frequency does it reach at 10 s? When does it pass the Nyquist frequency? What frequency do the samples actually show at 6 s and at 10 s?`,
            parts: [bnum('$\\beta$', 1180, 'Hz/s'), bnum('Frequency at 10 s', 11820, 'Hz'), bnum('Passes Nyquist at', (5512.5 - 20) / 1180, 's'), bnum('Apparent frequency at 6 s', 11025 - 7100, 'Hz'), bnum('Apparent frequency at 10 s', 11820 - 11025, 'Hz')],
            hints: [T`$\beta = (1200 - 20)/1$. A sampled tone at $f$ looks like the frequency in $[0, F_s/2]$ that differs from $f$ by a multiple of $F_s$, or from $-f$ by one.`, T`Between $F_s/2$ and $F_s$ the apparent frequency is $F_s - f$; between $F_s$ and $1.5F_s$ it is $f - F_s$.`],
            steps: [T`$\beta = 1180\,\text{Hz/s}$, so at 10 s the chirp is at $20 + 11\,800 = 11\,820\,\text{Hz}$, more than the sampling rate itself.`,
                T`It passes $5512.5\,\text{Hz}$ at $t = (5512.5 - 20)/1180 = ${g((5512.5 - 20) / 1180)}\,\text{s}$; after that the samples fold it back.`,
                T`At 6 s the true frequency is 7100 Hz, which looks like $11\,025 - 7100 = 3925\,\text{Hz}$. The apparent frequency falls to zero when the true one reaches 11 025 Hz, at ${g((11025 - 20) / 1180)} s, then rises again: at 10 s it shows $11\,820 - 11\,025 = 795\,\text{Hz}$.`,
                T`So the sound rises for 4.65 s, falls for 4.7 s and rises again: aliasing, not a change in the chirp.`],
            changes: 'The lab asks the reader to listen and speculate; here the folding is worked out in numbers.',
            verify: () => { const fs = 11025, psi = t => TAU * (20 * t + 590 * t * t), fa = t => fApparent(psi, t, fs); // the samples' phase steps
                let tN = 1, top = 0; for (let t = 1; t < 9; t += 1e-4) { const f = fa(t); if (f > top) { top = f; tN = t; } } // where the apparent frequency stops rising
                return [dPsi(psi, 1) - dPsi(psi, 0), dPsi(psi, 10), tN, fa(6), fa(10)]; }})
    ]);

    /* ---------------- Lab 4: frequency response, notch and band-pass filters ---------------- */
    const avg4 = [0.25, 0.25, 0.25, 0.25];
    const n44 = -2 * Math.cos(0.44 * PI), n70 = -2 * Math.cos(0.7 * PI), Hnull = fr([1, n44 + n70, 2 + n44 * n70, n44 + n70, 1], 0.3 * PI); // the two nulling filters in cascade
    const tone3 = n => 5 * Math.cos(0.3 * PI * n) + 22 * Math.cos(0.44 * PI * n - PI / 3) + 22 * Math.cos(0.7 * PI * n - PI / 4); // the lab's sum of three sinusoids
    const BW = {10: 0.5137927, 20: 0.2754147, 40: 0.1363663}; // passband widths (rad) at 0.707 of the peak, found by bisection on each side of the peak (and checked below)
    /* The steady output of an FIR filter for a unit cosine at W: amplitude and phase (°), measured on filtered samples. */
    const measure = (b, W) => { const x = Array.from({length: 600}, (_, n) => Math.cos(W * n)); return fitSin(fir(b, x), W, b.length + 5, 599); };
    /* The largest |H| over |Ω| ≤ 0.3π and 0.7π ≤ |Ω| ≤ π, on a grid that includes both band edges. */
    const worstStop = (L, N = 6000) => { const h = bpf(L); let w = 0; for (const [a, b] of [[0, 0.3 * PI], [0.7 * PI, PI]]) for (let i = 0; i <= N; i++) w = Math.max(w, cabs(fr(h, a + (b - a) * i / N))); return w; };
    chapter('bolstad', {slug: 'lab4', title: 'Lab 4: Frequency Response, Notch and Band-Pass Filters', short: 'Lab 4', word: 'section', url: labUrl(4), topic: 'signals', level: 2, from: FROM, minutes: '10–20 min',
        prereq: T`An FIR filter $y[n] = \sum_k b_kx[n - k]$ has frequency response $H(e^{j\Omega}) = \sum_k b_ke^{-j\Omega k}$; a sinusoid $A\cos(\Omega n + \phi)$ comes out as $A|H|\cos(\Omega n + \phi + \angle H)$.`,
        idea: 'An FIR filter’s frequency response says what it does to every sinusoid at once: zeros of H remove frequencies outright, and a cosine-shaped impulse response puts a passband wherever its cosine’s frequency is.'}, [
        Q('4.1', {title: 'The four-point averager’s response',
            text: T`The 4-point running average $y[n] = \tfrac14\big(x[n] + x[n - 1] + x[n - 2] + x[n - 3]\big)$ has frequency response $H(e^{j\Omega}) = \dfrac{\cos(0.5\Omega) + \cos(1.5\Omega)}{2}\,e^{-j1.5\Omega}$. Find its magnitude and phase at $\Omega = \pi/3$ and at $\Omega = 3\pi/4$, with the phase between $-180^\circ$ and $180^\circ$.`,
            parts: [bnum('$|H|$ at $\\pi/3$', cabs(fr(avg4, PI / 3))), deg('$\\angle H$ at $\\pi/3$', cphase(fr(avg4, PI / 3))), bnum('$|H|$ at $3\\pi/4$', cabs(fr(avg4, 3 * PI / 4))), deg('$\\angle H$ at $3\\pi/4$', cphase(fr(avg4, 3 * PI / 4)))],
            hints: [T`The fraction is real, so it sets the magnitude (its absolute value) and the sign; $e^{-j1.5\Omega}$ sets the phase.`, T`A negative real factor adds $\pm180^\circ$ to the phase.`],
            steps: [T`At $\pi/3$: $\dfrac{\cos(\pi/6) + \cos(\pi/2)}{2} = ${g(Math.cos(PI / 6) / 2, 5)}$, positive, so $|H| = ${g(Math.cos(PI / 6) / 2, 5)}$ and $\angle H = -1.5 \times 60^\circ = -90^\circ$.`,
                T`At $3\pi/4$: $\dfrac{\cos(3\pi/8) + \cos(9\pi/8)}{2} = ${g((Math.cos(3 * PI / 8) + Math.cos(9 * PI / 8)) / 2, 4)}$: negative. So $|H| = ${g(cabs(fr(avg4, 3 * PI / 4)), 4)}$ and $\angle H = -1.5 \times 135^\circ + 180^\circ = -22.5^\circ$.`,
                T`The sign flip is the price of writing $H$ with a real amplitude: abs and angle in MATLAB fold it into the phase, which jumps by $180^\circ$ at each zero of the amplitude.`],
            changes: 'The lab asks for the derivation and plots; here the response is evaluated at two frequencies.',
            verify: () => { const a = measure(avg4, PI / 3), b = measure(avg4, 3 * PI / 4); return [a.amp, a.ph, b.amp, b.ph]; }}),
        Q('4.2', {title: 'Finding the zeros with find', level: 1, minutes: '5–10 min',
            text: T`<code>ww = -pi:(pi/500):pi; HH = freqz(1/4*ones(1,4), 1, ww)</code> evaluates the 4-point averager's response on a grid of frequencies. How many frequencies does <code>ww</code> hold? Using <code>find(abs(HH) &lt; 1e-6)</code> to locate the zeros, how many does it find? What is the smallest positive one, as a multiple of $\pi$, and at which index of <code>ww</code> is it?`,
            parts: [bround('Frequencies in ww', '1001'), bround('Zeros found', '4'), bnum('Smallest positive zero, $\\Omega/\\pi$', 0.5), bround('Its index in ww', '751')],
            hints: [T`From $-\pi$ to $\pi$ in steps of $\pi/500$ is 1000 steps. MATLAB counts indices from 1.`, T`$H = 0$ where $\cos(0.5\Omega) + \cos(1.5\Omega) = 2\cos\Omega\cos(0.5\Omega) = 0$.`],
            steps: [T`<code>ww</code> holds $1000 + 1 = 1001$ frequencies.`,
                T`$\cos(0.5\Omega) + \cos(1.5\Omega) = 2\cos\Omega\cos(0.5\Omega)$ vanishes at $\Omega = \pm\pi/2$ and $\pm\pi$: four grid points, all exactly on the grid.`,
                T`The smallest positive zero is $\pi/2$, which is $-\pi + 750 \times \pi/500$: index $751$.`],
            changes: 'The lab asks for the list of zero frequencies; here they are counted and located.',
            verify: () => { const ww = colon(-PI, PI / 500, PI), z = ww.map((w, i) => [w, i + 1]).filter(([w]) => cabs(fr(avg4, w)) < 1e-6), pos = z.filter(([w]) => w > 0); return [ww.length, z.length, pos[0][0] / PI, pos[0][1]]; }}),
        Q('4.3', {title: 'Two nulling filters in cascade',
            text: T`A length-3 FIR filter $y[n] = x[n] - 2\cos(\Omega_n)\,x[n - 1] + x[n - 2]$ removes the frequency $\Omega_n$ completely. Cascade two of them to remove $\Omega = 0.44\pi$ and $\Omega = 0.7\pi$, and filter $x[n] = 5\cos(0.3\pi n) + 22\cos(0.44\pi n - \pi/3) + 22\cos(0.7\pi n - \pi/4)$. Give each filter's middle coefficient and the middle coefficient of the cascade's 5-tap filter, and the amplitude and phase of the output once the filters' memory is full ($n \ge 4$).`,
            parts: [bnum('First filter: $b_1$', n44), bnum('Second filter: $b_1$', n70), bnum('Cascade: $c_2$', 2 + n44 * n70), bnum('Output amplitude', 5 * cabs(Hnull)), deg('Output phase', cphase(Hnull))],
            hints: [T`$b_1 = -2\cos\Omega_n$. Cascading convolves the coefficients: $[1, a, 1] * [1, b, 1] = [1, a + b, 2 + ab, a + b, 1]$.`, T`Each filter's response is $e^{-j\Omega}(2\cos\Omega - 2\cos\Omega_n)$. Only the $0.3\pi$ term survives; multiply its amplitude by $|H|$ and add $\angle H$.`],
            steps: [T`$b_1 = -2\cos(0.44\pi) = ${g(n44, 5)}$ and $-2\cos(0.7\pi) = ${g(n70, 5)}$; the cascade is $[1,\ ${g(n44 + n70, 5)},\ ${g(2 + n44 * n70, 5)},\ ${g(n44 + n70, 5)},\ 1]$.`,
                T`At $0.3\pi$: $2(\cos0.3\pi - \cos0.44\pi) = ${g(2 * (Math.cos(0.3 * PI) - Math.cos(0.44 * PI)), 4)}$ and $2(\cos0.3\pi - \cos0.7\pi) = ${g(2 * (Math.cos(0.3 * PI) - Math.cos(0.7 * PI)), 4)}$, both positive, with $e^{-j2\Omega} = e^{-j0.6\pi}$: $|H| = ${g(cabs(Hnull), 4)}$, $\angle H = -108^\circ$.`,
                T`So $y[n] = ${g(5 * cabs(Hnull), 4)}\cos(0.3\pi n - 0.6\pi)$ for $n \ge 4$; the two 22-amplitude tones are gone.`],
            changes: 'The lab asks for the coefficients, code and output formula; here the coefficients and the output’s amplitude and phase are asked for.',
            verify: () => { const x = Array.from({length: 150}, (_, n) => tone3(n)), y = fir([1, n70, 1], fir([1, n44, 1], x)), imp = fir([1, n70, 1], fir([1, n44, 1], [1, 0, 0, 0, 0])), f = fitSin(y, 0.3 * PI, 4, 149);
                return [-2 * Math.cos(0.44 * PI), -2 * Math.cos(0.7 * PI), imp[2], f.amp, f.ph]; }}),
        Q('4.4a', {title: 'A ten-point band-pass filter',
            text: T`A simple band-pass filter has impulse response $h[n] = \dfrac{2}{L}\cos(\Omega_cn)$ for $0 \le n < L$. Make one with $L = 10$ centred at $\Omega_c = 0.44\pi$, and find its gain $|H(e^{j\Omega})|$ at the three frequencies of the lab's test signal, $0.3\pi$, $0.44\pi$ and $0.7\pi$.`,
            parts: [bnum('Gain at $0.3\\pi$', cabs(fr(bpf(10), 0.3 * PI))), bnum('Gain at $0.44\\pi$', cabs(fr(bpf(10), 0.44 * PI))), bnum('Gain at $0.7\\pi$', cabs(fr(bpf(10), 0.7 * PI)))],
            hints: [T`$H(e^{j\Omega}) = \sum_{n=0}^{9} \tfrac{2}{10}\cos(0.44\pi n)\,e^{-j\Omega n}$: evaluate it at each frequency (freqz does this sum).`, T`Writing $\cos$ as two exponentials, $H$ is the sum of two 10-point averagers' responses shifted to $\pm0.44\pi$; near $0.44\pi$ one of them gives about 1.`],
            steps: [T`$h = [${bpf(10).map(v => g(v, 3)).join(',\\ ')}]$.`,
                T`At $0.44\pi$ the gain is $${g(cabs(fr(bpf(10), 0.44 * PI)), 4)}$: a little above 1, because the mirror lobe at $-0.44\pi$ adds to it.`,
                T`At $0.3\pi$ and $0.7\pi$ the gains are $${g(cabs(fr(bpf(10), 0.3 * PI)), 4)}$ and $${g(cabs(fr(bpf(10), 0.7 * PI)), 4)}$: the 22-amplitude tone at $0.7\pi$ still comes out at about 6.3, too much to call it rejected.`],
            changes: 'The lab asks the reader to measure these gains from a plot; here they are computed.',
            verify: () => [0.3, 0.44, 0.7].map(w => measure(bpf(10), w * PI).amp)}),
        Q('4.4b', {title: 'Passband width against length', level: 3, minutes: '15–20 min', figs: ['4.1'],
            text: T`The passband of the band-pass filter $h[n] = \dfrac{2}{L}\cos(0.44\pi n)$, $0 \le n < L$, is where $|H(e^{j\Omega})|$ is at least $1/\sqrt2$ of its maximum, as in the figure (drawn for a filter centred at $0.4\pi$). Find the passband's width in radians for $L = 10$, $20$ and $40$. How does it change each time $L$ doubles?`,
            parts: [bnum('Width, $L = 10$', BW[10], 'rad'), bnum('Width, $L = 20$', BW[20], 'rad'), bnum('Width, $L = 40$', BW[40], 'rad')],
            hints: [T`Find the peak (near $0.44\pi$), then the frequency on each side where $|H|$ falls to $0.707$ of it: by a fine grid and MATLAB's find, or by bisection.`, T`A rough guide: the main lobe of an $L$-point averager is $4\pi/L$ wide at its base, and its half-power width is about $0.89 \times 2\pi/L$.`],
            steps: [T`$L = 10$: the peak is ${g(1.0971382, 4)} near $0.444\pi$; $|H|$ falls to 0.707 of it at $0.362\pi$ and $0.526\pi$: a width of $${g(BW[10], 4)}\,\text{rad}$.`,
                T`$L = 20$: $${g(BW[20], 4)}\,\text{rad}$; $L = 40$: $${g(BW[40], 4)}\,\text{rad}$.`,
                T`Each doubling of $L$ halves the width (to within a few percent): the passband width is inversely proportional to $L$, about $0.89 \times 2\pi/L$.`],
            changes: 'The lab asks for plots and a description; here the widths are asked for.',
            verify: () => [10, 20, 40].map(L => { const h = bpf(L), m = w => cabs(fr(h, w)); let a = 0.3 * PI, b = 0.6 * PI; for (let i = 0; i < 200; i++) { const c = a + (b - a) / 3, d = b - (b - a) / 3; if (m(c) < m(d)) a = c; else b = d; }
                const wp = (a + b) / 2, lim = m(wp) / Math.SQRT2; return NUM.bisect(w => m(w) - lim, wp, wp + 0.6) - NUM.bisect(w => m(w) - lim, wp - 0.6, wp); })}),
        Q('4.4d', {title: 'The shortest filter that rejects by ten', level: 4, minutes: '20–30 min',
            text: T`Make the band-pass filter $h[n] = \dfrac{2}{L}\cos(0.44\pi n)$, $0 \le n < L$, long enough that every frequency with $|\Omega| \le 0.3\pi$, and every one with $0.7\pi \le |\Omega| \le \pi$, is reduced by a factor of 10 or more: $|H(e^{j\Omega})| \le 0.1$ there. What is the smallest $L$ that does it, and the largest gain left in those bands? Does $L + 1$ meet the requirement too?`,
            parts: [bround('Smallest $L$', '37'), bnum('Largest gain in the bands', 0.0983349), yesno('Does $L + 1$ meet it?', 'no')],
            note: 'Search L by computer: evaluate |H| over both bands for each length.',
            hints: [T`For each $L$, evaluate $|H|$ on a fine grid over $[0, 0.3\pi]$ and $[0.7\pi, \pi]$, including the band edges, and keep the largest value.`, T`Widening $L$ narrows the main lobe, but the sidelobes shift as it does: the worst value does not fall steadily with $L$, so check each length in turn.`],
            steps: [T`Every $L$ up to 36 leaves a gain above 0.1 somewhere in the two bands: the main lobe's skirt or a sidelobe (at $L = 36$, 0.137 at the band edge $0.3\pi$).`,
                T`At $L = 37$ the largest gain in either band is $0.0983$, at $0.3\pi$ itself; above $0.7\pi$ nothing exceeds 0.080. So $L = 37$.`,
                T`$L = 38$ fails again (0.109 at $0.3\pi$), as do 40 and 30: a sidelobe sits on the band edge for some lengths and not others, which is why the lab asks for a search and not a formula.`],
            changes: 'The lab asks for the smallest L; the gain left and the check of L + 1 are added.',
            verify: () => { let L = 5; while (worstStop(L, 3000) > 0.1) L++; return [L, worstStop(L), worstStop(L + 1) <= 0.1 ? 'yes' : 'no']; }}),
        Q('4.4e', {title: 'Three tones through the long filter', level: 3, minutes: '15–20 min',
            text: T`Filter the lab's signal $x[n] = 5\cos(0.3\pi n) + 22\cos(0.44\pi n - \pi/3) + 22\cos(0.7\pi n - \pi/4)$ with the $L = 37$ band-pass filter $h[n] = \dfrac{2}{37}\cos(0.44\pi n)$, $0 \le n < 37$. Once the filter's memory is full, what amplitude does each of the three tones have in the output?`,
            parts: [bnum('$0.3\\pi$ tone', 5 * cabs(fr(bpf(37), 0.3 * PI))), bnum('$0.44\\pi$ tone', 22 * cabs(fr(bpf(37), 0.44 * PI))), bnum('$0.7\\pi$ tone', 22 * cabs(fr(bpf(37), 0.7 * PI)))],
            hints: [T`Each tone's amplitude is multiplied by $|H|$ at its own frequency; the phases do not change the amplitudes.`, T`Evaluate $|H(e^{j\Omega})|$ for the 37-point filter at $0.3\pi$, $0.44\pi$ and $0.7\pi$.`],
            steps: [T`$|H| = ${g(cabs(fr(bpf(37), 0.3 * PI)), 4)}$, $${g(cabs(fr(bpf(37), 0.44 * PI)), 4)}$ and $${g(cabs(fr(bpf(37), 0.7 * PI)), 4)}$ at the three frequencies.`,
                T`Output amplitudes: $5 \times ${g(cabs(fr(bpf(37), 0.3 * PI)), 4)} = ${g(5 * cabs(fr(bpf(37), 0.3 * PI)), 4)}$, $22 \times ${g(cabs(fr(bpf(37), 0.44 * PI)), 4)} = ${g(22 * cabs(fr(bpf(37), 0.44 * PI)), 4)}$ and $22 \times ${g(cabs(fr(bpf(37), 0.7 * PI)), 4)} = ${g(22 * cabs(fr(bpf(37), 0.7 * PI)), 4)}$.`,
                T`The $0.44\pi$ tone now stands more than 30 times above either of the others: the output looks like a single sinusoid with a slight ripple.`],
            changes: 'The lab asks for plots and an explanation; here the output amplitudes are asked for.',
            verify: () => { // filter the three-tone signal and fit all three sinusoids together by least squares
                const x = Array.from({length: 400}, (_, n) => tone3(n)), y = fir(bpf(37), x), W = [0.3, 0.44, 0.7].map(w => w * PI), M = [], v = [];
                for (let i = 0; i < 6; i++) { M.push(new Array(6).fill(0)); v.push(0); }
                for (let n = 40; n < 400; n++) { const row = W.flatMap(w => [Math.cos(w * n), Math.sin(w * n)]); for (let i = 0; i < 6; i++) { v[i] += row[i] * y[n]; for (let j = 0; j < 6; j++) M[i][j] += row[i] * row[j]; } }
                const c = NUM.solve(M, v); return [0, 1, 2].map(k => Math.hypot(c[2 * k], c[2 * k + 1])); }})
    ]);

    /* ---------------- Lab 5: Fourier series ---------------- */
    /* The square wave's coefficient a_k = (1/T)∫₀ᵀ x(t)e^{−jkω₀t}dt by Simpson's rule (x = 1 on the first half). */
    const sqA = k => { const T = 0.04, w0 = TAU / T; return cx(NUM.simpson(t => Math.cos(k * w0 * t), 0, 0.02, 2000) / T, -NUM.simpson(t => Math.sin(k * w0 * t), 0, 0.02, 2000) / T); };
    /* The lab's Riemann sum over x_T = [ones(1000,1); zeros(1000,1)], N = 2000 samples a period. */
    const riemannA = k => { const N = 2000; let re = 0, im = 0; for (let n = 0; n < N; n++) { const x = n < 1000 ? 1 : 0; re += x * Math.cos(TAU * k * n / N); im -= x * Math.sin(TAU * k * n / N); } return cx(re / N, im / N); };
    const synth3 = th => 0.5 + 2 / PI * Math.sin(th) + 2 / (3 * PI) * Math.sin(3 * th); // a₀ + 2Re(a₁e^{jθ}) + 2Re(a₃e^{j3θ}), θ = ω₀t
    chapter('bolstad', {slug: 'lab5', title: 'Lab 5: Fourier Series', short: 'Lab 5', word: 'section', url: labUrl(5), topic: 'signals', level: 2, from: FROM, minutes: '10–20 min',
        prereq: T`$x(t) = \sum_k a_ke^{jk\omega_0t}$ with $a_k = \dfrac1T\int_0^T x(t)e^{-jk\omega_0t}\,dt$ and $\omega_0 = 2\pi/T$; for a real signal, $a_{-k} = a_k^*$.`,
        idea: 'Fourier analysis finds each harmonic’s coefficient by an integral over one period, which a computer approximates by a sum over samples; synthesis adds the harmonics back, and a few of them already outline the wave.'}, [
        P(1, {title: 'A square wave’s first coefficients',
            text: T`A square wave of period $T = 0.04\,\text{s}$ is $x(t) = 1$ for $0 \le t < 0.02$ and $0$ for $0.02 \le t < 0.04$. From $a_k = \dfrac1T\int_0^T x(t)e^{-jk\omega_0t}\,dt$, find $a_0$, $a_1$ (magnitude and angle), $|a_2|$ and $|a_3|$.`,
            parts: [bnum('$a_0$', 0.5), bnum('$|a_1|$', 1 / PI), deg('$\\angle a_1$', -90), bnum('$|a_2|$', 0), bnum('$|a_3|$', 1 / (3 * PI))],
            hints: [T`$a_k = \dfrac1T\int_0^{T/2} e^{-jk\omega_0t}\,dt = \dfrac{1 - e^{-jk\pi}}{j2\pi k}$ for $k \ne 0$.`, T`$e^{-jk\pi}$ is $+1$ for even $k$ and $-1$ for odd $k$.`],
            steps: [T`$a_0$ is the average: $0.5$.`,
                T`For $k \ne 0$: $a_k = \dfrac{1 - (-1)^k}{j2\pi k}$, which is $0$ for even $k$ and $\dfrac{1}{j\pi k} = -\dfrac{j}{\pi k}$ for odd $k$.`,
                T`So $a_1 = -j/\pi$: magnitude $${g(1 / PI, 5)}$, angle $-90^\circ$; $a_2 = 0$; $a_3 = -j/(3\pi)$, magnitude $${g(1 / (3 * PI), 5)}$.`],
            changes: 'A pre-lab exercise from the lab, with the answers asked as magnitudes and angles.',
            verify: () => { const a = [0, 1, 2, 3].map(sqA); return [a[0].re, cabs(a[1]), cphase(a[1]), cabs(a[2]), cabs(a[3])]; }}),
        Q('4.2', {title: 'Coefficients from 2000 samples', level: 3, minutes: '15–20 min',
            text: T`One period of the same square wave is stored as <code>x_T = [ones(1000,1); zeros(1000,1)]</code>, with $T = 0.04\,\text{s}$, and the lab's function approximates each coefficient by the Riemann sum $a_k \approx \dfrac{T_s}{T}\sum_n x_T[n]\,e^{-jk\omega_0T_sn}$ over the 2000 samples. What is the sampling time $T_s$? Find the real and imaginary parts of the approximate $a_1$, the imaginary part of $a_{-1}$, and $|a_2|$. Compare them with the exact values $a_1 = -j/\pi$ and $a_2 = 0$.`,
            parts: [bnum('$T_s$', 20, 'µs'), bnum('Re $a_1$', 1 / 2000), bnum('Im $a_1$', -1 / (2000 * Math.tan(PI / 2000))), bnum('Im $a_{-1}$', 1 / (2000 * Math.tan(PI / 2000))), bnum('$|a_2|$', 0)],
            hints: [T`$T_s = T/2000$, and $\omega_0T_s = 2\pi/2000$. The sum for $a_1$ is a geometric series: $\dfrac{1}{2000}\sum_{n=0}^{999} e^{-j2\pi n/2000}$.`, T`$\sum_{n=0}^{M-1} r^n = \dfrac{1 - r^M}{1 - r}$, and $\dfrac{1}{1 - e^{-j\theta}} = \dfrac12 - \dfrac{j}{2}\cot\dfrac\theta2$.`],
            steps: [T`$T_s = 0.04/2000 = 20\,\mu\text{s}$.`,
                T`With $r = e^{-j\pi/1000}$, $r^{1000} = -1$: $a_1 \approx \dfrac{1}{2000}\cdot\dfrac{2}{1 - r} = \dfrac{1}{2000} - \dfrac{j}{2000}\cot\dfrac{\pi}{2000} = 0.0005 - j${g(1 / (2000 * Math.tan(PI / 2000)), 7)}$.`,
                T`The imaginary part matches $-1/\pi = -0.3183099$ to six figures; the real part $0.0005 = 1/N$ is the sum's error: it counts the sample at the jump, $t = 0$, as a full 1 for a whole interval.`,
                T`$a_{-1}$ is the conjugate, imaginary part $+${g(1 / (2000 * Math.tan(PI / 2000)), 6)}$; and $a_2$: $r^{2000} = 1$ in the numerator, so the sum is exactly 0, as the exact $a_2$ is.`],
            changes: 'The lab asks for code and its results; here the results are worked out, with the error explained.',
            verify: () => { const a1 = riemannA(1), am1 = riemannA(-1), a2 = riemannA(2); return [0.04 / 2000 * 1e6, a1.re, a1.im, am1.im, cabs(a2)]; }}),
        Q('4.3', {title: 'A square wave from three harmonics',
            text: T`Synthesize one period of the square wave from its coefficients up to $m = 3$: $\tilde x(t) = \sum_{k=-3}^{3} a_ke^{jk\omega_0t}$, with $a_0 = 0.5$, $a_{\pm1} = \mp j/\pi$, $a_{\pm2} = 0$ and $a_{\pm3} = \mp j/(3\pi)$, sampled with $T_s = 20\,\mu\text{s}$ over $T = 0.04\,\text{s}$. How many samples is one period? What is $\tilde x$ at $t = 10\,\text{ms}$, the middle of the high half? What is its largest value, and when, within the first half, does it first reach it?`,
            parts: [bround('Samples a period', '2000'), bnum('$\\tilde x(10\\,\\text{ms})$', synth3(PI / 2)), bnum('Largest value', synth3(PI / 4)), bnum('First reached at', 5, 'ms')],
            hints: [T`Pair each $k$ with $-k$: $a_ke^{jk\omega_0t} + a_{-k}e^{-jk\omega_0t} = 2\,\text{Re}(a_ke^{jk\omega_0t})$, so $\tilde x(t) = 0.5 + \dfrac{2}{\pi}\sin\omega_0t + \dfrac{2}{3\pi}\sin3\omega_0t$.`, T`Set the derivative to zero: $\cos\theta + \cos3\theta = 2\cos2\theta\cos\theta = 0$.`],
            steps: [T`$N = T/T_s = 0.04/(20\times10^{-6}) = 2000$, an integer, as the synthesis function checks.`,
                T`At $t = 10\,\text{ms}$, $\omega_0t = \pi/2$: $\tilde x = 0.5 + \dfrac2\pi - \dfrac{2}{3\pi} = ${g(synth3(PI / 2), 5)}$, a dip in the middle.`,
                T`The peaks are where $\cos2\theta = 0$, $\theta = \pi/4$ and $3\pi/4$: $\tilde x = 0.5 + \dfrac{\sqrt2}{\pi} + \dfrac{\sqrt2}{3\pi} = ${g(synth3(PI / 4), 5)}$, at $t = T/8 = 5\,\text{ms}$ (and again at 15 ms): the overshoot near each jump that more harmonics narrow but never remove.`],
            changes: 'The lab asks for a synthesis function and plots; here the synthesized wave’s values are asked for.',
            verify: () => { const a = [-3, -2, -1, 0, 1, 2, 3].map(k => [k, sqA(k)]), w0 = TAU / 0.04, x = t => a.reduce((s, [k, c]) => s + c.re * Math.cos(k * w0 * t) - c.im * Math.sin(k * w0 * t), 0);
                let best = -1, at = 0; for (let n = 0; n < 1000; n++) { const v = x(n * 2e-5); if (v > best + 1e-12) { best = v; at = n * 2e-5; } } return [Math.round(0.04 / 2e-5), x(0.01), best, at * 1e3]; }})
    ]);

    /* ---------------- Lab 6: introduction to digital images ---------------- */
    /* A point operation as a 256-entry lookup table: piecewise-linear through the given points (r, s). */
    const lutPW = pts => Array.from({length: 256}, (_, r) => { for (let i = 1; i < pts.length; i++) { const [r0, s0] = pts[i - 1], [r1, s1] = pts[i]; if (r <= r1) return s0 + (s1 - s0) * (r - r0) / (r1 - r0); } return pts[pts.length - 1][1]; });
    const HIST3 = [8, 20, 16, 10, 6, 2, 1, 1]; // a 3-bit, 64-pixel image's histogram, chosen here
    const eqMap = HIST3.map((_, k) => Math.round(7 * HIST3.slice(0, k + 1).reduce((a, b) => a + b, 0) / 64));
    chapter('bolstad', {slug: 'lab6', title: 'Lab 6: Introduction to Digital Images', short: 'Lab 6', word: 'section', url: labUrl(6), topic: 'signals', level: 1, from: FROM, minutes: '5–15 min',
        prereq: T`An 8-bit greyscale image holds levels 0 (black) to 255 (white); a point operation $s = T(r)$ maps each pixel's level $r$ to a new level $s$, the same way everywhere.`,
        idea: 'Contrast stretching, slicing and histogram equalization all work pixel by pixel through one mapping of grey levels: the art is choosing the mapping so the levels in use spread over the whole range.'}, [
        Q('4.2', {title: 'Stretching and slicing grey levels', figs: ['6.2', '6.3'],
            text: T`An 8-bit image ($L = 256$ levels) is contrast-stretched by the piecewise-linear map in the first figure, through $(r_1, s_1) = (64, 16)$ and $(r_2, s_2) = (192, 240)$, from $(0, 0)$ to $(255, 255)$. What output levels do the inputs 40, 100 and 213 get? A second image is sliced by the right-hand map of the second figure: levels from $A = 100$ to $B = 150$ are set to 230, and all others pass unchanged. What do the inputs 120 and 160 become?`,
            parts: [bnum('$s(40)$', 10), bnum('$s(100)$', 79), bnum('$s(213)$', 245), bnum('Sliced: $s(120)$', 230), bnum('Sliced: $s(160)$', 160)],
            hints: [T`Find which segment each input falls on, then interpolate: on the middle segment, $s = s_1 + (r - r_1)\dfrac{s_2 - s_1}{r_2 - r_1}$.`, T`The slopes are $16/64 = 0.25$, $224/128 = 1.75$ and $15/63$: the middle range of levels is stretched, the two ends squeezed.`],
            steps: [T`$s(40) = 0.25 \times 40 = 10$.`,
                T`$s(100) = 16 + 1.75 \times (100 - 64) = 79$; $s(213) = 240 + \dfrac{15}{63}(213 - 192) = 245$.`,
                T`Slicing: 120 lies between 100 and 150, so it becomes 230; 160 lies outside and stays 160. The band of levels from 100 to 150 now stands out as one bright level.`],
            changes: 'The lab describes these maps without numbers; the points and levels are chosen here.',
            verify: () => { const st = lutPW([[0, 0], [64, 16], [192, 240], [255, 255]]), sl = Array.from({length: 256}, (_, r) => r >= 100 && r <= 150 ? 230 : r); return [st[40], st[100], st[213], sl[120], sl[160]]; }}),
        Q('4.3', {title: 'Equalizing a small histogram', level: 2, minutes: '10–15 min',
            text: T`A 3-bit image of 64 pixels (levels 0 to 7) has the histogram $n_k = 8, 20, 16, 10, 6, 2, 1, 1$ for levels $k = 0, 1, \ldots, 7$. Histogram equalization maps level $r_k$ to $s_k = \text{round}\big(7\sum_{j \le k} n_j/64\big)$. What do levels 0, 1 and 2 become? How many different levels does the equalized image use, and how many of its pixels are at level 7?`,
            parts: [bround('$s_0$', '1'), bround('$s_1$', '3'), bround('$s_2$', '5'), bround('Levels used', '5'), bround('Pixels at level 7', '10')],
            hints: [T`Running sums of the counts: 8, 28, 44, 54, 60, 62, 63, 64. Multiply each by $7/64$ and round.`, T`Several input levels can land on the same output level; their pixels add up.`],
            steps: [T`$7 \times (8, 28, 44, 54, 60, 62, 63, 64)/64 = 0.875, 3.06, 4.81, 5.91, 6.56, 6.78, 6.89, 7$, which round to $1, 3, 5, 6, 7, 7, 7, 7$.`,
                T`The output uses levels 1, 3, 5, 6 and 7: five levels, spread over the whole range instead of bunched at the dark end.`,
                T`Level 7 collects input levels 4 to 7: $6 + 2 + 1 + 1 = 10$ pixels.`],
            changes: 'The lab shows histeq on an image; here the classic method of its reference (Gonzalez and Woods) is worked by hand on a histogram chosen here. MATLAB’s histeq uses a related but different rule.',
            verify: () => { const img = HIST3.flatMap((n, k) => new Array(n).fill(k)), h = new Array(8).fill(0); img.forEach(v => h[v]++);
                let c = 0; const map = h.map(n => { c += n; return Math.round(7 * c / img.length); }), out = img.map(v => map[v]); return [map[0], map[1], map[2], new Set(out).size, out.filter(v => v === 7).length]; }})
    ]);

    /* ---------------- Lab 7: filtering digital images ---------------- */
    const IMG73 = [[10, 20, 30, 40, 50], [15, 25, 35, 45, 55], [20, 40, 60, 80, 100], [30, 50, 70, 90, 110], [40, 60, 80, 100, 120]]; // pre-lab question 3's image, chosen here
    const W73 = [[1, 2, 1], [0, 0, 0], [-1, -2, -1]];
    const rot180 = w => w.slice().reverse().map(r => r.slice().reverse());
    const MA = [[-1, -1, -1], [2, 2, 2], [-1, -1, -1]], MC = [[-1, 2, -1], [-1, 2, -1], [-1, 2, -1]]; // the lab's masks (a), horizontal, and (c), vertical
    const GAUSS = [[2, 4, 5, 4, 2], [4, 9, 12, 9, 4], [5, 12, 15, 12, 5], [4, 9, 12, 9, 4], [2, 4, 5, 4, 2]];
    const SX = [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]], SY = [[-1, -2, -1], [0, 0, 0], [1, 2, 1]]; // the lab's Sobel masks (b) and (a)
    const colW = [17, 38, 49, 38, 17].map(v => v / 159); // the Gaussian's column sums: what it does across a vertical edge
    const smEdge = c => 50 + 150 * colW.reduce((s, w, i) => s + (c + i - 2 > 0 ? w : 0), 0); // a vertical edge, 50 up to column 0 and 200 after, smoothed
    /* The measured roughness (mean absolute difference between neighbouring pixels) of regions of pre-lab question 1's image. */
    const ROUGH = {top: 0.49, bottom: 27.89, left: 21.78, right: 22.91, middle: 30.4, 'a corner': 1.25};
    chapter('bolstad', {slug: 'lab7', title: 'Lab 7: Filtering Digital Images', short: 'Lab 7', word: 'section', url: labUrl(7), topic: 'signals', level: 2, from: FROM, minutes: '10–15 min',
        prereq: T`A sliding-window (mask) filter replaces each pixel by a weighted sum of its neighbourhood; MATLAB's imfilter lays the mask on the neighbourhood as written and, for an 8-bit image, rounds and clips the result to 0–255.`,
        idea: 'Averaging masks blur, trading noise for detail; masks whose weights sum to zero respond only to change, so they find lines and edges; and the clipping of 8-bit images is what keeps such filters from being perfectly linear.'}, [
        P(1, {title: 'Where is the spatial frequency lowest?', level: 1, minutes: '5 min', figs: ['7.3'],
            text: T`Which part of this image has the lowest spatial frequency: the top, the bottom, the left, the right, the middle, or a corner?`,
            parts: [bchoice('Lowest spatial frequency', ['top', 'bottom', 'left', 'right', 'middle', 'a corner'], 'top')],
            hints: [T`Spatial frequency measures how fast brightness changes from pixel to pixel: fine detail is high, smooth areas low.`, T`Look for the largest region with almost no change in brightness.`],
            steps: [T`The ground is full of rocks and pebbles: brightness changes every few pixels, so its spatial frequency is high.`,
                T`The sky across the top is an even haze: its brightness barely changes, the lowest spatial frequency in the image. (Measured on the image, the average change between neighbouring pixels is about 0.5 grey levels in the top quarter, against 20 to 30 elsewhere.)`],
            changes: 'The pre-lab question as the lab asks it, answered here as a choice.',
            verify: () => [Object.keys(ROUGH).reduce((a, b) => ROUGH[a] <= ROUGH[b] ? a : b)]}),
        P(2, {title: 'The period of a stripe pattern', level: 1, minutes: '5–10 min', figs: ['7.4'],
            text: T`The image is 512 pixels wide, with axes marked every 50 pixels. Its brightness varies only across, in soft vertical stripes. What is its spatial period in pixels per cycle, and its spatial frequency in cycles per pixel?`,
            parts: [bnum('Period', 67, 'pixels/cycle', 0.05), bnum('Frequency', 1 / 67, 'cycles/pixel', 0.05)],
            note: 'Values read off an image: within 5%.',
            hints: [T`Measure between the centres of two dark stripes far apart and divide by the number of periods between them.`, T`Frequency is the reciprocal of the period.`],
            steps: [T`The dark stripes are centred near $x = 52$, 117, 185, 252, 320, 387 and 454 pixels: six periods in about 402 pixels.`,
                T`So the period is about $402/6 = 67$ pixels per cycle (about 7.6 cycles across the 512-pixel width), and the spatial frequency $1/67 \approx 0.015$ cycles per pixel.`],
            changes: 'The pre-lab question as the lab asks it; the stripe positions in the steps were measured on the lab’s image.',
            verify: () => { const x = [51.6, 117.2, 185.2, 251.6, 319.5, 386.7, 453.9], p = (x[x.length - 1] - x[0]) / (x.length - 1); // the measured dark-stripe centres, first to last
                return [p, 1 / p]; }}),
        P(3, {title: 'One output pixel by hand', minutes: '10 min', figs: ['7.2'],
            text: T`The mask $w = \begin{bmatrix} 1 & 2 & 1 \\ 0 & 0 & 0 \\ -1 & -2 & -1 \end{bmatrix}$ is laid on the image $x = \begin{bmatrix} 10 & 20 & 30 & 40 & 50 \\ 15 & 25 & 35 & 45 & 55 \\ 20 & 40 & 60 & 80 & 100 \\ 30 & 50 & 70 & 90 & 110 \\ 40 & 60 & 80 & 100 & 120 \end{bmatrix}$ the way the figure and imfilter do: each weight multiplies the pixel it sits on, and the products are summed. Compute the output at row 3, column 3. What does imfilter store there if $x$ is an 8-bit image? What would a true convolution (conv2, which turns the mask round by $180^\circ$ first) give?`,
            parts: [bnum('Weighted sum', -140), bnum('Stored as 8-bit', 0), bnum('With conv2', 140)],
            hints: [T`Take the $3 \times 3$ block around row 3, column 3: rows 2–4, columns 2–4.`, T`For 8-bit images, imfilter rounds and clips to 0–255. Turning this mask by $180^\circ$ swaps its top and bottom rows.`],
            steps: [T`The block is $\begin{bmatrix} 25 & 35 & 45 \\ 40 & 60 & 80 \\ 50 & 70 & 90 \end{bmatrix}$. Top row: $25 + 70 + 45 = 140$; bottom row: $-(50 + 140 + 90) = -280$; the middle row has zero weights.`,
                T`Sum: $140 - 280 = -140$. As an 8-bit image, the negative value is clipped to 0.`,
                T`conv2 uses the mask turned round, $\begin{bmatrix} -1 & -2 & -1 \\ 0 & 0 & 0 \\ 1 & 2 & 1 \end{bmatrix}$, giving $+140$: for masks that are not symmetric, filtering (correlation) and convolution differ.`],
            changes: 'The pre-lab question’s own mask and image did not survive on the lab’s page; these are chosen here.',
            verify: () => [imfilt(IMG73, W73)[2][2], imfilt(IMG73, W73, true)[2][2], imfilt(IMG73, rot180(W73))[2][2]]}),
        Q('4.1', {title: 'Blurring a single bright pixel', level: 1, minutes: '5–10 min',
            text: T`An $N \times N$ averaging filter has every weight equal, and its weights sum to 1. What is each weight for $N = 5$? An 8-bit image is black (0) except for one pixel at 255. Filtered by imfilter, which rounds to whole levels, what value does that pixel become with $N = 3$, $5$ and $13$?`,
            parts: [bnum('Weight, $N = 5$', 1 / 25), bround('$N = 3$', '28'), bround('$N = 5$', '10'), bround('$N = 13$', '2')],
            hints: [T`Each weight is $1/N^2$. Only the bright pixel contributes to its own output.`, T`$255/9$, $255/25$ and $255/169$, rounded to the nearest whole number.`],
            steps: [T`For $N = 5$, each of the 25 weights is $1/25 = 0.04$.`,
                T`The bright pixel's output is $255/N^2$: $28.3 \to 28$, $10.2 \to 10$ and $1.51 \to 2$.`,
                T`A one-pixel detail fades to almost nothing with the larger filters: averaging removes small details along with noise.`],
            changes: 'The lab asks for filtered images and a description; a single bright pixel makes the effect a number.',
            verify: () => [3, 5, 13].reduce((out, N) => { const X = Array.from({length: 31}, (_, i) => Array.from({length: 31}, (_, j) => i === 15 && j === 15 ? 255 : 0)); out.push(imfilt(X, ones(N, 1 / (N * N)), true)[15][15]); return out; }, [ones(5, 1 / 25)[2][2]])}),
        Q('4.2', {title: 'A line-finding mask',
            text: T`The lab's mask (a), $\begin{bmatrix} -1 & -1 & -1 \\ 2 & 2 & 2 \\ -1 & -1 & -1 \end{bmatrix}$, responds to horizontal lines one pixel thick, and mask (c), $\begin{bmatrix} -1 & 2 & -1 \\ -1 & 2 & -1 \\ -1 & 2 & -1 \end{bmatrix}$, to vertical ones. An 8-bit image is 50 everywhere except one horizontal row at 200. What does mask (a) give on that row before rounding and clipping, and what does imfilter store? What does mask (a) give one row above the line, before clipping? What does mask (c) store on the line?`,
            parts: [bnum('Mask (a) on the line', 900), bnum('Stored', 255), bnum('Mask (a) one row above', -450), bnum('Mask (c) on the line', 0)],
            hints: [T`Each mask's weights sum to zero, so a flat region gives 0. On the line, mask (a)'s middle row sits on the 200s and its outer rows on the 50s.`, T`One row above, mask (a)'s bottom row sits on the line. Mask (c) sees one 200 in every row of its window.`],
            steps: [T`On the line: $2 \times 3 \times 200 - 6 \times 50 = 900$, clipped to 255: the line shows bright white.`,
                T`One row above: the middle row sits on 50s and the bottom row on the line: $2 \times 150 - 150 - 600 = -450$, clipped to 0. The line comes out bright with dark borders.`,
                T`Mask (c) on the line: each row gives $-200 + 400 - 200 = 0$, so it does not see a horizontal line at all, only lines along its own direction.`],
            changes: 'The lab asks for filtered images and a description; a single line on a flat background makes the responses numbers.',
            verify: () => { const X = Array.from({length: 9}, (_, i) => new Array(9).fill(i === 4 ? 200 : 50)); return [imfilt(X, MA)[4][4], imfilt(X, MA, true)[4][4], imfilt(X, MA)[3][4], imfilt(X, MC, true)[4][4]]; }}),
        Q('4.4', {title: 'Smoothing, then the Sobel gradient', level: 3, minutes: '15–20 min',
            text: T`The lab's edge detector first smooths with the Gaussian mask $\tfrac{1}{159}\begin{bmatrix} 2&4&5&4&2 \\ 4&9&12&9&4 \\ 5&12&15&12&5 \\ 4&9&12&9&4 \\ 2&4&5&4&2 \end{bmatrix}$, then takes $G_x$ with $\begin{bmatrix} -1&0&1 \\ -2&0&2 \\ -1&0&1 \end{bmatrix}$ and $G_y$ with $\begin{bmatrix} -1&-2&-1 \\ 0&0&0 \\ 1&2&1 \end{bmatrix}$ (laid on the image as written, rows counted downward), and $G = \sqrt{G_x^2 + G_y^2}$, $\theta = \text{atan2}(G_y, G_x)$, all in floating point. Check that the Gaussian's weights before scaling sum to 159. An image steps from 50 to 200 across a vertical edge: what is $G_x$ at the last pixel on the dark side without smoothing, and with it? For a pixel whose neighbourhood is $\begin{bmatrix} 50&200&200 \\ 50&50&200 \\ 50&50&50 \end{bmatrix}$ (unsmoothed), find $G$ and $\theta$.`,
            parts: [bround('Sum of the weights', '159'), bnum('$G_x$ at the edge, unsmoothed', 600), bnum('$G_x$ there, smoothed', 4 * (smEdge(1) - smEdge(-1))), bnum('$G$ at the corner pixel', Math.hypot(450, 450)), deg('$\\theta$ there', -45)],
            hints: [T`Across a vertical edge every row is the same, so $G_x = 4\big(x_{\text{right}} - x_{\text{left}}\big)$ of the two neighbours. Smoothing a vertical edge acts only through the Gaussian's column sums, $17, 38, 49, 38, 17$ (out of 159).`, T`For the corner pixel, $G_x$ weighs right minus left columns by $1, 2, 1$; $G_y$ weighs bottom minus top rows the same way.`],
            steps: [T`The rows sum to $17 + 38 + 49 + 38 + 17 = 159$, so the smoothing keeps flat areas unchanged.`,
                T`Unsmoothed: $G_x = 4(200 - 50) = 600$. Smoothed, the neighbours become $50 + 150 \times \tfrac{104}{159} = ${g(smEdge(1))}$ and $50 + 150 \times \tfrac{17}{159} = ${g(smEdge(-1))}$, so $G_x = 4(${g(smEdge(1))} - ${g(smEdge(-1))}) = ${g(4 * (smEdge(1) - smEdge(-1)))}$: lower, but spread over more pixels, which is what lets noise be ignored.`,
                T`Corner pixel: $G_x = (-50 + 200) + 2(-50 + 200) + (-50 + 50) = 450$ and $G_y = (50 + 100 + 50) - (50 + 400 + 200) = -450$. So $G = ${g(Math.hypot(450, 450))}$ and $\theta = \text{atan2}(-450, 450) = -45^\circ$: the image brightens toward the upper right (rows count downward, so up is negative $y$).`],
            changes: 'The lab asks for gradient images; edges and a neighbourhood chosen here make the steps numbers.',
            verify: () => { const edge = Array.from({length: 11}, () => Array.from({length: 11}, (_, j) => j > 5 ? 200 : 50)), sm = imfilt(edge.map(r => r.slice()), GAUSS.map(r => r.map(v => v / 159))), core = sm.slice(2, 9).map(r => r.slice(2, 9)); // keep away from the zero padding
                const nb = [[50, 200, 200], [50, 50, 200], [50, 50, 50]], gx = imfilt(nb, SX)[1][1], gy = imfilt(nb, SY)[1][1];
                return [GAUSS.flat().reduce((a, b) => a + b), imfilt(edge, SX)[5][5], imfilt(core, SX)[3][3], Math.hypot(gx, gy), D(Math.atan2(gy, gx))]; }}),
        Q('4.5', {title: 'Does the order of two filters matter?', minutes: '10–15 min',
            text: T`A row of an 8-bit image reads $0, 0, 0, 90, 0, 0, 0$. It is filtered once by the low-pass mask $\tfrac13[1\ 1\ 1]$ and once by the high-pass mask $[-1\ 2\ -1]$, each time with imfilter, which rounds and clips to 0–255. For ideal linear filters, does the order matter? With imfilter, what is the middle value after low-pass then high-pass, and after high-pass then low-pass? What is the largest value after low-pass then high-pass?`,
            parts: [yesno('Order matters for ideal LSI filters?', 'no'), bnum('Middle, low-pass first', 0), bnum('Middle, high-pass first', 60), bnum('Largest, low-pass first', 30)],
            hints: [T`Two LSI filters in a row convolve their masks, and convolution commutes.`, T`Work each step in full and clip any negative value to 0 before the next filter.`],
            steps: [T`Ideal: both orders give the combined mask $\tfrac13[-1\ 1\ 0\ 1\ -1]$, so the row becomes $-30, 30, 0, 30, -30$ around the middle either way: order does not matter.`,
                T`Low-pass first: $0, 0, 30, 30, 30, 0, 0$; then high-pass: $-30, 30, 0, 30, -30$ around the middle, clipped to $0, 30, 0, 30, 0$. The middle is 0 and the largest value 30.`,
                T`High-pass first: $-90, 180, -90$ around the middle, clipped to $0, 180, 0$; then low-pass: $60, 60, 60$. The middle is 60: clipping threw away the negative lobes, so the filters no longer commute.`],
            changes: 'The lab’s thought question, made concrete with a row chosen here.',
            verify: () => { const f1 = (x, m, u8) => imfilt([x], [m], u8)[0], x = [0, 0, 0, 90, 0, 0, 0], lp = [1 / 3, 1 / 3, 1 / 3], hp = [-1, 2, -1];
                const a = f1(f1(x, lp), hp), b = f1(f1(x, hp), lp), same = a.every((v, i) => Math.abs(v - b[i]) < 1e-9), lh = f1(f1(x, lp, true), hp, true), hl = f1(f1(x, hp, true), lp, true);
                return [same ? 'no' : 'yes', lh[3], hl[3], Math.max(...lh)]; }})
    ]);
}
