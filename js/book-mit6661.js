/* MIT OpenCourseWare 6.661 Receivers, Antennas, and Signals, Spring 2003 (David Staelin; CC BY-NC-SA 4.0): problems
   from all thirteen problem sets, named by set ("Problem set 5, problem 5.5"). The course posts a solution to every
   set, so the planned answers were checked against them; every answer is also worked out a second way in verify():
   spectra by integrating the Fourier transform numerically, noise powers by integrating Planck's law, the standing
   wave by sampling the fields in time and space, sky temperatures by passing the radiation through the atmosphere
   layer by layer, waveguide modes by counting them one by one, detector statistics by integrating the Gaussian
   density, thresholds by minimizing the error probability numerically, antenna beams by scanning the patterns built
   element by element, link budgets in decibels, and coherence by integrating the source's spectrum or extent.
   Corrected here, with the course's value named in the problem's changes note: problem 2.1 (the solution uses a 3 K
   background where the statement gives 2.7 K), problem 3.3 (R_L = 1.11 R gives 25.7 dB, not 20 dB; 20 dB needs
   11R/9 or 9R/11), problem 4.1 (the power a series resistor lets through falls as (100/(100 + R))², so 18 dB needs
   691 Ω, not 485 Ω; the solution's part (d) also reverses its own part (a) and is left out), problem 5.5 (the phonon
   noise at the bolometer's 22 K, not 20 K; Johnson noise, not phonon noise, dominates), problem 6.4 (a gain-3
   antenna receives 1.90 fW, not 2.5 fW, so the base station needs a gain of 3.9), problem 7.4 (a factor-of-four
   loss comes at 0.41 µm, not 0.34 µm), problem 8.3 (the solution reads 9.5 dB from a figure; Q(√(2Eb/N0)) = 10⁻⁴
   needs 8.4 dB), problem 10.4 (a baseline L measures the angular frequency L/λ, so a period of 10⁻⁸ rad needs a
   100 m baseline, not 50 m, and 20,000 baselines, not 5,000), problem 11.2 (fringe visibility follows the
   autocorrelation's magnitude, which falls to half at 1.81 µm; the solution approximates its half-power point as
   1 µm) and problem 12.1 (the solution rounds its coefficient to 0.14; 0.1377 gives 7.21 m, not 7.33 m).
   Problem 7.1's dish for Venus is sized with the half-power width of this uniformly illuminated aperture, 0.886λ/D;
   the course's rough 1.3λ/D gives 13.4 m.
   Units: the course is in SI units already. Constants are the course's: k = 1.38×10⁻²³ J/K, c = 3×10⁸ m/s,
   h = 6.626×10⁻³⁴ J·s, e = 1.602×10⁻¹⁹ C, η₀ = 377 Ω and σ = 5.67×10⁻⁸ W/m²K⁴; the problems say so.
   Left out: proofs and derivations (1.1's transform and 1.2's S_y(f) are asked as values instead; 2.3, 3.1, 3.3a,
   4.2, 7.2, 8.2), sketches and design discussions (4.3, 4.4, 5.2, 6.1, 6.2, 6.3b, 6.5, 7.3, 9.4, 10.3, 11.1, 12.1b–c
   and f, 12.2c and g, 13.1, 13.4, 13.5), 9.3 and 13.3 (whose solutions are muddled), and 10.1–10.2 (whose noise
   densities the statement leaves unclear).
   Figures: the course's own, cut from the problem PDFs: problem 2.4's filter and problem 11.3's X-ray experiment.
   One batch, Levels 1–4, starting at FROM, after every other book's start, so no day already shown changes. */
{
    const OCW = 'https://ocw.mit.edu/courses/6-661-receivers-antennas-and-signals-spring-2003/';
    const url = p => `${OCW}resources/${p}/`;
    const FROM = '2027-01-20'; // later than every other book's start, so no day already shown changes
    book('mit6661', {
        title: '6.661 Receivers, Antennas, and Signals', short: 'MIT 6.661', author: 'David Staelin (MIT OpenCourseWare)', kind: 'Open course (MIT OCW)',
        url: OCW, license: 'CC BY-NC-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-nc-sa/4.0/', chapterCount: 13, part: 'course', unit: 'problem',
        scope: 'problems from all thirteen problem sets',
        about: 'MIT’s graduate course on receivers, antennas and signals, Spring 2003: thermal noise and radiometers, amplifier chains, photodetectors and bolometers, antennas and apertures, link budgets from cell phones to Mars, detection and coding at the Shannon limit, interferometry and aperture synthesis, radar, and the ionosphere. Levels 1–4.',
        changes: 'A problem from the course’s problem sets, typeset. Where the course asks for an expression or a sketch, values from it are asked instead. Every answer is checked against the course’s solution and worked out a second way; hints and worked steps added.'
    });
    const F = (w, h, alt, cap) => [w, h, alt, cap];
    Object.assign(BOOKS.mit6661.figures, {
        filter: F(350, 163, 'A plot of |H(f)|² against f. On the positive side a passband of width B sits at height 1, with a narrow strip at height 4 at its lower edge, labelled B/4 wide; the negative side mirrors it around −f₀. Dashed lines mark the levels 1 and 4 on the vertical axis. The strip is drawn narrower than a quarter of B.', 'Problem set 2, problem 2.4: the radiometer’s bandpass filter (not to scale)'),
        xray: F(380, 124, 'A 100 nm square source of 0.5 nm X-rays on the left; 1 metre away, a plane with x and y axes holds two small X-ray detectors near its centre, and behind it an X-ray lens.', 'Problem set 11, problem 11.3: the two detectors, 1 m from the source'),
    });

    const KB = 1.38e-23, C0 = 3e8, HP = 6.626e-34, QE = 1.602e-19, ETA = 377, SB = 5.67e-8, DEG = 180 / Math.PI, PI = Math.PI;
    const g = (v, s = 4) => String(roundSig(v, s)); // a value in the steps, to s significant figures
    const ang = (label, v) => ({...bnum(label, v, '°'), abs: 0.2});
    const dB = x => 10 * Math.log10(x);
    const bis = (f, a, b, n = 60) => { let fa = f(a); for (let i = 0; i < n; i++) { const m = (a + b) / 2, fm = f(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
    const simpson = (f, a, b, n = 2000) => { const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; };
    /* Golden-section search for a minimum of f on [a, b]. */
    const golden = (f, a, b) => { const r = (Math.sqrt(5) - 1) / 2; let x1 = b - r * (b - a), x2 = a + r * (b - a), f1 = f(x1), f2 = f(x2);
        for (let i = 0; i < 80; i++) { if (f1 < f2) { b = x2; x2 = x1; f2 = f1; x1 = b - r * (b - a); f1 = f(x1); } else { a = x1; x1 = x2; f1 = f2; x2 = a + r * (b - a); f2 = f(x2); } } return (a + b) / 2; };
    const gauss = x => Math.exp(-x * x / 2) / Math.sqrt(2 * PI);
    const Qnum = x => simpson(gauss, x, x + 14, 4000); // the Gaussian tail by integration, for the checks (the answers use erfc)
    const sinc = x => Math.abs(x) < 1e-12 ? 1 : Math.sin(PI * x) / (PI * x);
    /* |V(f)|² of u(t)e^{−αt} by integrating its Fourier transform numerically. */
    const ftExp = (al, f) => { const T = 40 / al, re = simpson(t => Math.exp(-al * t) * Math.cos(2 * PI * f * t), 0, T, 4000), im = simpson(t => Math.exp(-al * t) * Math.sin(2 * PI * f * t), 0, T, 4000); return re * re + im * im; };

    let order = 0;
    const Q = (q, it) => ({n: ++order, q, ...it});
    const NOISE = T`Thermal noise: a matched resistor at temperature $T$ delivers $kTB$ watts in a bandwidth $B$ (Rayleigh–Jeans, $hf \ll kT$).`;

    /* ---------------- Problem set 1: signals, plane waves and thermal noise ---------------- */
    const A1 = 2000, V2 = f => 1 / (A1 ** 2 + (2 * PI * f) ** 2);
    const E13 = Math.sqrt(2 * ETA), K13 = 2 * PI * 1e9 / C0, EPS = 1 / (ETA * C0), MU = ETA / C0;
    const P14 = KB * 270 * 1e8;
    chapter('mit6661', {slug: 'ps1', title: 'Problem set 1', word: 'problem', url: url('6661_hw01'), topic: 'signals', level: 2, from: FROM, minutes: '10–20 min'}, [
        Q('1.1', {title: 'A decaying exponential: energy spectrum and autocorrelation', level: 1, minutes: '10–15 min',
            text: T`The signal $v(t) = u(t)e^{-\alpha t}$ volts, where $u(t)$ is the unit step and $\alpha = 2000\ \text{s}^{-1}$, has Fourier transform $V(f)$. Find (a) its energy density spectrum $|V(f)|^2$ at $f = 500$ Hz, (b) its total energy $\int v^2\,dt$, (c) its autocorrelation $\phi(\tau) = \int v(t)v(t + \tau)\,dt$ at $\tau = 1$ ms, and (d) the frequency at which $|V(f)|^2$ has fallen to half its value at $f = 0$.`,
            parts: [bnum(T`(a) $|V(f)|^2$ at 500 Hz`, V2(500) * 1e8, '×10⁻⁸ V²/Hz²'), bnum('(b) Energy', 1 / (2 * A1) * 1e4, '×10⁻⁴ V²·s'), bnum(T`(c) $\phi(1\ \text{ms})$`, Math.exp(-A1 * 1e-3) / (2 * A1) * 1e5, '×10⁻⁵ V²·s'), bnum('(d) Half-power frequency', A1 / (2 * PI), 'Hz')],
            hints: [T`$V(f) = \int_0^\infty e^{-\alpha t}e^{-j2\pi ft}\,dt = \dfrac{1}{\alpha + j2\pi f}$, so $|V(f)|^2 = \dfrac{1}{\alpha^2 + (2\pi f)^2}$.`, T`The energy is $\int_0^\infty e^{-2\alpha t}dt$, which by Parseval’s theorem is also $\int|V(f)|^2df$.`, T`$\phi(\tau) = \dfrac{e^{-\alpha|\tau|}}{2\alpha}$; its Fourier transform is $|V(f)|^2$ again (the Wiener–Khinchin route to the same spectrum).`],
            steps: [T`(a) $|V(500)|^2 = \dfrac{1}{2000^2 + (2\pi\cdot500)^2} = \dfrac{1}{${g(A1 ** 2 + (PI * 1000) ** 2)}} = ${g(V2(500) * 1e8)}\times10^{-8}\ \text{V}^2/\text{Hz}^2$.`,
                T`(b) $E = \dfrac{1}{2\alpha} = ${g(1 / (2 * A1) * 1e4)}\times10^{-4}\ \text{V}^2\text{s}$.`,
                T`(c) $\phi(\tau) = \int_0^\infty e^{-\alpha t}e^{-\alpha(t + \tau)}dt = \dfrac{e^{-\alpha\tau}}{2\alpha}$; at 1 ms, $\alpha\tau = 2$ and $\phi = e^{-2}/4000 = ${g(Math.exp(-2) / 4000 * 1e5)}\times10^{-5}\ \text{V}^2\text{s}$.`,
                T`(d) $|V(f)|^2$ halves where $2\pi f = \alpha$: $f = \alpha/2\pi = ${g(A1 / (2 * PI))}$ Hz, the corner of this one-pole spectrum.`],
            changes: 'Problem 1.1 asks for the transform, the autocorrelation and the energy spectrum as expressions; here they are asked as values for α = 2000 s⁻¹, with the half-power frequency added.',
            prereq: 'The Fourier transform; Parseval’s theorem; autocorrelation.',
            idea: 'The energy spectrum can be reached two ways, from the transform squared or from the transform of the autocorrelation, and they agree.',
            verify: () => { const v0 = ftExp(A1, 0); return [ftExp(A1, 500) * 1e8, simpson(t => Math.exp(-2 * A1 * t), 0, 0.02, 4000) * 1e4, simpson(t => Math.exp(-A1 * t) * Math.exp(-A1 * (t + 1e-3)), 0, 0.02, 4000) * 1e5, bis(f => ftExp(A1, f) / v0 - 0.5, 1, 2000, 40)]; }}),
        Q('1.2', {title: 'White noise through a one-pole network', minutes: '10–20 min',
            text: T`Gaussian white noise $x(t)$ of zero mean and two-sided power density $S_x = 1\ \text{V}^2/\text{Hz}$ drives a linear passive network with impulse response $h(t) = u(t)e^{-\alpha t}$, $\alpha = 2000\ \text{s}^{-1}$; its output is $y(t)$. Find the output power density $S_y(f)$ (a) at $f = 0$ and (b) at $f = 1$ kHz, (c) the rms deviation of $y(t)$, and (d) the network’s noise bandwidth: the width of a one-sided rectangular passband of height $|H(0)|^2$ that would pass the same noise power.`,
            parts: [bnum(T`(a) $S_y(0)$`, 1 / A1 ** 2 * 1e7, '×10⁻⁷ V²/Hz'), bnum(T`(b) $S_y(1\ \text{kHz})$`, V2(1000) * 1e8, '×10⁻⁸ V²/Hz'), bnum(T`(c) $\sigma_y$`, 1e3 / Math.sqrt(2 * A1), 'mV'), bnum('(d) Noise bandwidth', A1 / 4, 'Hz')],
            hints: [T`$S_y(f) = |H(f)|^2S_x(f)$ with $H(f) = 1/(\alpha + j2\pi f)$.`, T`$\sigma_y^2 = \int_{-\infty}^{\infty}S_y(f)\,df = S_x\int_0^\infty h^2(t)\,dt$.`, T`The two-sided integral of $|H|^2$ is $2B_N|H(0)|^2$.`],
            steps: [T`(a) $S_y(0) = S_x/\alpha^2 = ${g(1 / A1 ** 2 * 1e7)}\times10^{-7}\ \text{V}^2/\text{Hz}$. (b) At 1 kHz, $(2\pi f)^2 = ${g((2 * PI * 1000) ** 2)}$, ten times $\alpha^2$, so $S_y = ${g(V2(1000) * 1e8)}\times10^{-8}\ \text{V}^2/\text{Hz}$.`,
                T`(c) $\sigma_y^2 = \int_0^\infty e^{-2\alpha t}dt = \dfrac{1}{2\alpha} = 2.5\times10^{-4}\ \text{V}^2$, so $\sigma_y = (2\alpha)^{-1/2} = ${g(1e3 / Math.sqrt(2 * A1))}$ mV.`,
                T`(d) $B_N = \dfrac{\sigma_y^2}{2S_x|H(0)|^2} = \dfrac{1/2\alpha}{2/\alpha^2} = \dfrac{\alpha}{4} = ${g(A1 / 4)}$ Hz: a little wider than the 318 Hz corner, because the one-pole skirt passes noise well beyond it.`],
            changes: 'Problem 1.2 asks for S_y(f) as an expression and the rms deviation for a general α; here α = 2000 s⁻¹, and the spectrum at two frequencies and the noise bandwidth are added.',
            prereq: 'Power spectral density; a linear filter’s effect on noise, S_y = |H|²S_x.',
            idea: 'The noise a filter passes depends on the area under |H(f)|², which the impulse response gives directly by Parseval’s theorem.',
            verify: () => { const s2 = simpson(t => Math.exp(-2 * A1 * t), 0, 0.02, 4000), h0 = simpson(t => Math.exp(-A1 * t), 0, 0.02, 4000); return [ftExp(A1, 0) * 1e7, ftExp(A1, 1000) * 1e8, Math.sqrt(s2) * 1e3, s2 / (2 * h0 * h0)]; }}),
        Q('1.3', {title: 'A plane wave and its standing wave', topic: 'fields', minutes: '15–25 min',
            text: T`A $y$-polarized 1 GHz uniform plane wave travels in the $+z$ direction in vacuum and carries $1\ \text{W/m}^2$. Take $\eta_0 = 377\ \Omega$ and $c = 3\times10^8$ m/s. Find (a) the amplitude $E_0$ of its electric field, (b) its wavenumber $k$ and (c) the amplitude $H_0$ of its magnetic field. The wave now strikes a perfectly conducting sheet at $z = 0$, and the incident and reflected waves form a standing wave in $z < 0$. Find (d) the largest amplitude of the total electric field and (e) the distance from the sheet to the nearest plane where it occurs, and the time-average (f) electric and (g) magnetic energy densities at $z = -1$ m.`,
            parts: [bnum(T`(a) $E_0$`, E13, 'V/m'), bnum(T`(b) $k$`, K13, 'rad/m'), bnum(T`(c) $H_0$`, E13 / ETA * 1e3, 'mA/m'), bnum('(d) Peak of the standing wave', 2 * E13, 'V/m'), bnum('(e) Distance to that peak', C0 / 1e9 / 4 * 100, 'cm'), bnum(T`(f) $\langle w_e\rangle$ at $z = -1$ m`, EPS * (2 * E13 * Math.sin(K13)) ** 2 / 4 * 1e9, 'nJ/m³'), bnum(T`(g) $\langle w_m\rangle$ at $z = -1$ m`, MU * (2 * E13 / ETA * Math.cos(K13)) ** 2 / 4 * 1e9, 'nJ/m³')],
            hints: [T`The time-average Poynting flux of a plane wave is $E_0^2/2\eta_0$; $H_0 = E_0/\eta_0$.`, T`At the conductor the total $E$ must vanish, so the reflected wave is $-E_0e^{+jkz}$: the total is $\underline{E} = -2jE_0\sin(kz)\,\hat y$ and $\underline{H} = 2H_0\cos(kz)\,\hat x$ in magnitude.`, T`Time averages: $\langle w_e\rangle = \tfrac14\varepsilon_0|\underline{E}|^2$ and $\langle w_m\rangle = \tfrac14\mu_0|\underline{H}|^2$, with $\varepsilon_0 = 1/\eta_0c$ and $\mu_0 = \eta_0/c$.`],
            steps: [T`(a) $E_0 = \sqrt{2\eta_0\cdot1} = \sqrt{754} = ${g(E13)}$ V/m. (b) $k = 2\pi f/c = ${g(K13)}$ rad/m ($\lambda = 30$ cm). (c) $H_0 = E_0/\eta_0 = ${g(E13 / ETA * 1e3)}$ mA/m.`,
                T`So $\mathbf{E}(z, t) = ${g(E13)}\cos(2\pi\cdot10^9t - ${g(K13)}z)\,\hat y$ V/m.`,
                T`(d) The standing wave peaks at $2E_0 = ${g(2 * E13)}$ V/m (e) where $|\sin kz| = 1$: $z = -\lambda/4$, ${g(C0 / 1e9 / 4 * 100)} cm in front of the sheet. The magnetic field peaks at the sheet itself.`,
                T`At $z = -1$ m, $kz = -${g(K13)}$ rad, so $\sin^2kz = ${g(Math.sin(K13) ** 2)}$ and $\cos^2kz = ${g(Math.cos(K13) ** 2)}$.`,
                T`(f) $\langle w_e\rangle = \tfrac14\varepsilon_0(2E_0)^2\sin^2kz = ${g(EPS * (2 * E13 * Math.sin(K13)) ** 2 / 4 * 1e9)}$ nJ/m³; (g) $\langle w_m\rangle = \tfrac14\mu_0(2H_0)^2\cos^2kz = ${g(MU * (2 * E13 / ETA * Math.cos(K13)) ** 2 / 4 * 1e9)}$ nJ/m³. Their sum, $\varepsilon_0E_0^2 = ${g(EPS * E13 ** 2 * 1e9)}$ nJ/m³, is the same at every $z$: twice the incident wave’s own $\tfrac12\varepsilon_0E_0^2 = 1/c$, since two waves are present.`],
            changes: 'Problem 1.3 asks for the fields, Poynting vectors and energy densities as expressions; here their amplitudes and values at z = −1 m are asked.',
            prereq: T`Plane waves: $E_0/H_0 = \eta_0$ and power density $E_0^2/2\eta_0$; reflection from a perfect conductor; energy densities $\tfrac12\varepsilon_0E^2$ and $\tfrac12\mu_0H^2$.`,
            idea: 'In a standing wave the energy sloshes between electric and magnetic form from place to place, but their sum is the same everywhere.',
            verify: () => { const w = 2 * PI * 1e9, k = 2 * PI / (C0 / 1e9), Hr = Math.sqrt(EPS / MU), cyc = f => { let s = 0; for (let j = 0; j < 1000; j++) s += f(2 * PI * j / 1000); return s / 1000; };
                const E0 = bis(E => cyc(ph => E * Math.cos(ph) * E * Hr * Math.cos(ph)) - 1, 1, 100), H0 = E0 * Hr;
                const Et = (z, ph) => E0 * (Math.cos(ph - k * z) - Math.cos(ph + k * z)), Ht = (z, ph) => H0 * (Math.cos(ph - k * z) + Math.cos(ph + k * z));
                let best = 0, zb = 0; for (let i = 0; i <= 3000; i++) { const z = -0.15 + i * 5e-5; let m = 0; for (let j = 0; j < 200; j++) m = Math.max(m, Math.abs(Et(z, 2 * PI * j / 200))); if (m > best) { best = m; zb = z; } }
                return [E0, w / C0, H0 * 1e3, best, -zb * 100, cyc(ph => EPS * Et(-1, ph) ** 2 / 2) * 1e9, cyc(ph => MU * Ht(-1, ph) ** 2 / 2) * 1e9]; }}),
        Q('1.4', {title: 'Thermal noise on a cable-TV line', topic: 'linkbudget', minutes: '10–15 min',
            text: T`A 50 Ω coaxial cable carries cable-TV signals to an apartment over a 100 MHz band. Between the last amplifier and the apartment the cable is very lossy, and the load is matched. With the transmitter off, on a cold day (take the cable at 270 K, −3 °C), find (a) the noise power emerging from the line in the band, (b) the rms thermal voltage across the matched load, and (c) the frequency $kT/h$, well below which the Rayleigh–Jeans approximation $P = kTB$ holds. Take $k = 1.38\times10^{-23}$ J/K and $h = 6.626\times10^{-34}$ J·s.`,
            parts: [bnum('(a) Noise power', P14 * 1e13, '×10⁻¹³ W'), bnum('(b) rms voltage', Math.sqrt(P14 * 50) * 1e6, 'µV'), bnum(T`(c) $kT/h$`, KB * 270 / HP / 1e12, 'THz')],
            hints: [T`A very lossy line is a good matched load at its own temperature: whatever entered at the far end is absorbed, and the line radiates like a resistor at 270 K.`, T`The power delivered to a matched load is $V^2/R$ with $V$ the rms voltage across it.`],
            steps: [T`(a) $P = kTB = 1.38\times10^{-23}\cdot270\cdot10^8 = ${g(P14 * 1e13)}\times10^{-13}$ W, or ${g(dB(P14 * 1e3))} dBm.`,
                T`(b) $v = \sqrt{PR} = \sqrt{${g(P14 * 1e13)}\times10^{-13}\cdot50} = ${g(Math.sqrt(P14 * 50) * 1e6)}\ \mu\text{V}$, half the open-circuit $\sqrt{4kTRB}$. This assumes the line is entirely at 270 K and the band is flat.`,
                T`(c) $kT/h = ${g(KB * 270 / HP / 1e12)}$ THz: the approximation holds to better than 1% up to about a fiftieth of that, some 100 GHz, far above any cable-TV frequency.`],
            prereq: NOISE,
            idea: 'A lossy line delivers noise like a resistor at its own temperature, whatever was sent into it.',
            verify: () => { const kT = 1.38e-23 * 270, P = simpson(f => HP * f / Math.expm1(HP * f / kT), 1e6, 1.01e8, 2000), v = Math.sqrt(4 * kT * 50 * 1e8) / 2; return [P * 1e13, v * 1e6, bis(f => HP * f / kT - 1, 1e9, 1e14) / 1e12]; }}),
    ]);

    /* ---------------- Problem set 2: sky noise, waveguide modes and radiometers ---------------- */
    const TS = m => 2.7 * 0.6 ** m + 250 * (1 - 0.6 ** m), M10 = 1 / Math.sin(10 / DEG);
    const N22 = 2 * PI * 0.01 * 0.02 * 1e24 / C0 ** 2, P22 = 4 * PI * 0.01 * 0.02 * KB * 300 / C0 ** 2 * 1e36 / 6;
    const I2 = 4 / 4 + 3 / 4, I4 = 16 / 4 + 3 / 4, BE = I2 ** 2 / I4;
    const dfact = n => n <= 1 ? 1 : n * dfact(n - 2), mom = n => n % 2 ? 0 : dfact(n - 1), lawF = n => Math.sqrt((mom(2 * n) - mom(n) ** 2) / 2) / (mom(n) * n / 2);
    chapter('mit6661', {slug: 'ps2', title: 'Problem set 2', word: 'problem', url: url('6661_hw02'), topic: 'sensors', level: 3, from: FROM, minutes: '15–25 min'}, [
        Q('2.1', {title: 'The sky’s brightness temperature', topic: 'linkbudget', level: 2, minutes: '10–15 min',
            text: T`The cosmic background has brightness temperature 2.7 K. Model the atmosphere as one uniform slab at 250 K whose transmittance straight up (at the zenith) is $e^{-\tau} = 0.6$, where $\tau$ is its optical depth. Find the brightness temperature a ground station sees (a) looking straight up and (b) looking up at 30° elevation, where the path through the slab is twice as long. (c) What does it see at 10° elevation, where the path is $1/\sin10^\circ$ times the zenith path?`,
            parts: [bnum(T`(a) $T_\text{up}$`, TS(1), 'K'), bnum(T`(b) $T_{30}$`, TS(2), 'K'), bnum(T`(c) $T_{10}$`, TS(M10), 'K')],
            printed: [101.8, 161.08, null],
            hints: [T`Like a lossy line, the slab passes a fraction $t$ of what enters it and adds its own emission $(1 - t)T_\text{atm}$.`, T`A path $m$ times longer has optical depth $m\tau$, so $t = 0.6^m$.`],
            steps: [T`(a) $T_\text{up} = 2.7\cdot0.6 + 250(1 - 0.6) = ${g(2.7 * 0.6)} + 100 = ${g(TS(1), 5)}$ K: almost all of it is the atmosphere’s own emission.`,
                T`(b) $t = 0.6^2 = 0.36$: $T_{30} = 2.7\cdot0.36 + 250\cdot0.64 = ${g(TS(2), 5)}$ K.`,
                T`(c) $m = 1/\sin10^\circ = ${g(M10)}$, $t = 0.6^{${g(M10)}} = ${g(0.6 ** M10)}$: $T_{10} = ${g(TS(M10), 5)}$ K, close to the atmosphere’s 250 K. A low-noise ground station looks high when it can.`],
            changes: 'The course’s solution uses a 3 K background (101.8 K and 161.08 K); the statement’s 2.7 K is used here. Part (c) is added.',
            prereq: T`Brightness temperature; a slab of transmittance $t$ at temperature $T$ passes $tT_\text{in}$ and adds $(1 - t)T$.`,
            idea: 'An absorbing atmosphere is also a noise source: the more it absorbs along the path, the closer the sky’s temperature gets to its own.',
            verify: () => [1, 2, M10].map(m => { let T = 2.7; const n = 2000, t = 0.6 ** (m / n); for (let i = 0; i < n; i++) T = T * t + 250 * (1 - t); return T; })}),
        Q('2.2', {title: 'Thermal power in an overmoded waveguide', topic: 'fields', minutes: '20–30 min',
            text: T`A rectangular waveguide has interior dimensions $a = 1$ cm by $b = 2$ cm. The cutoff frequency of its TE$_{mn}$ and TM$_{mn}$ modes is $f_{mn} = c\sqrt{(m/2a)^2 + (n/2b)^2}$; for $m, n \ge 1$ both modes exist, and when $m$ or $n$ is zero only the TE mode does. Each propagating mode, fed by a matched load at temperature $T$, carries $kT$ watts per hertz above its cutoff. (a) Treating the modes as a continuum, about how many propagate below 1 THz? (b) If the matched load is at 300 K, about how much thermal power travels down the guide at frequencies below 1 THz? Take $c = 3\times10^8$ m/s and $k = 1.38\times10^{-23}$ J/K.`,
            parts: [bnum('(a) Modes below 1 THz', N22, ''), bnum('(b) Thermal power', P22 * 1e6, 'µW')],
            printed: [13956, null],
            hints: [T`Plot each mode as a point $(m c/2a, nc/2b)$ in a plane of frequencies: the modes below $f$ lie inside a quarter circle of radius $f$, at two modes per cell of area $(c/2a)(c/2b)$.`, T`So $N(f) = 2\cdot\dfrac{\pi f^2/4}{c^2/4ab} = \dfrac{2\pi abf^2}{c^2}$, and $dN/df = 4\pi abf/c^2$.`, T`A mode with cutoff $f$ carries $kT(f_\text{max} - f)$, so $P = \displaystyle\int_0^{f_\text{max}}kT(f_\text{max} - f)\dfrac{dN}{df}df$.`],
            steps: [T`(a) $N = \dfrac{2\pi(0.01)(0.02)(10^{12})^2}{(3\times10^8)^2} = ${g(N22, 5)}$ modes. Counting them one by one gives 13,965.`,
                T`(b) $P = \dfrac{4\pi abkT}{c^2}\displaystyle\int_0^{f_m}f(f_m - f)\,df = \dfrac{4\pi abkT}{c^2}\cdot\dfrac{f_m^3}{6}$.`,
                T`$= \dfrac{4\pi\cdot2\times10^{-4}\cdot1.38\times10^{-23}\cdot300}{9\times10^{16}}\cdot\dfrac{10^{36}}{6} = ${g(P22 * 1e6)}\ \mu\text{W}$: a third of what $N$ modes would carry over the full terahertz, since most modes start high.`],
            changes: 'The course’s solution takes π as 3.14 and finds 13,956 modes; with π it is 13,963.',
            prereq: 'Waveguide cutoff frequencies; each propagating mode carries kT per hertz from a matched load.',
            idea: 'A big waveguide at high frequency carries so many modes that they can be counted as an area, the way black-body radiation counts the modes of a cavity.',
            verify: () => { let N = 0, P = 0; for (let m = 0; m <= 67; m++) for (let n = 0; n <= 134; n++) { if (!m && !n) continue; const fc = C0 * Math.hypot(m / 0.02, n / 0.04); if (fc >= 1e12) continue; const w = m && n ? 2 : 1; N += w; P += w * KB * 300 * (1e12 - fc); } return [N, P * 1e6]; }}),
        Q('2.4', {title: 'A radiometer with a lopsided filter', minutes: '15–25 min', figs: ['filter'],
            text: T`A total-power radiometer has the bandpass filter of the figure (not to scale): on positive frequencies its passband is $B$ wide, with $|H(f)|^2 = 4$ over a $B/4$ strip at one edge and $|H(f)|^2 = 1$ over the remaining $3B/4$, mirrored at negative frequencies. It has a square-law detector and an integrator of time $\tau$. For a rectangular filter of width $B$ its sensitivity is $\Delta T_\text{rms} = T_\text{eff}/\sqrt{B\tau}$; with this filter, $B$ is replaced by an effective bandwidth $B_\text{eff}$. Find (a) $B_\text{eff}/B$, (b) the factor by which $\Delta T_\text{rms}$ exceeds $T_\text{eff}/\sqrt{B\tau}$, and (c) $\Delta T_\text{rms}$ for $T_\text{eff} = 600$ K, $B = 100$ MHz and $\tau = 0.1$ s.`,
            parts: [bnum(T`(a) $B_\text{eff}/B$`, BE, ''), bnum('(b) Factor', 1 / Math.sqrt(BE), ''), bnum(T`(c) $\Delta T_\text{rms}$`, 600 / Math.sqrt(BE * 1e8 * 0.1), 'K')],
            printed: [null, 1.25, null],
            hints: [T`The detector’s mean output grows with $\int|H|^2df$, and its fluctuations with $\sqrt{\int|H|^4df}$; so $B_\text{eff} = \dfrac{\left(\int_0^\infty|H|^2df\right)^2}{\int_0^\infty|H|^4df}$. For a rectangle of height 1 and width $B$ it gives $B$.`, T`In units of $B$: $\int|H|^2 = 4\cdot\tfrac14 + 1\cdot\tfrac34$ and $\int|H|^4 = 16\cdot\tfrac14 + 1\cdot\tfrac34$.`],
            steps: [T`$\int|H|^2df = (1 + 0.75)B = ${g(I2)}B$ and $\int|H|^4df = (4 + 0.75)B = ${g(I4)}B$.`,
                T`(a) $B_\text{eff} = \dfrac{${g(I2)}^2}{${g(I4)}}B = ${g(BE)}B$: the tall strip dominates the noise of the output without adding much signal.`,
                T`(b) $\Delta T_\text{rms} = \dfrac{T_\text{eff}}{\sqrt{${g(BE)}B\tau}} = ${g(1 / Math.sqrt(BE))}\dfrac{T_\text{eff}}{\sqrt{B\tau}}$.`,
                T`(c) $\Delta T_\text{rms} = ${g(1 / Math.sqrt(BE))}\cdot\dfrac{600}{\sqrt{10^8\cdot0.1}} = ${g(600 / Math.sqrt(BE * 1e8 * 0.1))}$ K. A flat filter of the same width would give 0.190 K.`],
            changes: 'The course’s solution rounds the factor to 1.25. Part (c) is added.',
            prereq: T`The total-power radiometer: $\Delta T_\text{rms} = T_\text{eff}/\sqrt{B\tau}$ for a rectangular filter and a boxcar integrator.`,
            idea: 'Any departure from a flat passband wastes bandwidth: the effective width is set by how evenly the filter spreads its gain.',
            verify: () => { const n = 4000; let s2 = 0, s4 = 0; for (let i = 0; i < n; i++) { const f = (i + 0.5) / n, h2 = f < 0.25 ? 4 : 1; s2 += h2 / n; s4 += h2 * h2 / n; } const be = s2 * s2 / s4; return [be, 1 / Math.sqrt(be), 600 / Math.sqrt(be * 1e7)]; }}),
        Q('2.5', {title: 'A fourth-law detector', level: 4, minutes: '25–40 min',
            text: T`A total-power radiometer has a rectangular bandpass filter of width $B$ and a boxcar integrator, but its detector gives $v_d = v_i^4$ instead of the usual square law. Analyse its sampled version: independent Gaussian samples $v_i$ of zero mean and variance $\sigma^2 = aT$, proportional to the temperature $T$, taken every $1/2B$. Find (a) $\langle v_i^8\rangle/\sigma^8$, (b) the variance of $v_i^4$ in units of $\sigma^8$, (c) the factor by which $\Delta T_\text{rms}$ is worse than with a square-law detector, and (d) the same factor for a sixth-law detector, $v_d = v_i^6$.`,
            parts: [bnum(T`(a) $\langle v_i^8\rangle/\sigma^8$`, mom(8), ''), bnum(T`(b) Variance of $v_i^4$`, mom(8) - mom(4) ** 2, 'σ⁸'), bnum('(c) Factor, fourth law', lawF(4), ''), bnum('(d) Factor, sixth law', lawF(6), '')],
            hints: [T`For a zero-mean Gaussian, $\langle x^{2m}\rangle = (2m - 1)!!\,\sigma^{2m}$: 1, 3, 15, 105, 945, 10395 for $2m = 2, 4, \dots, 12$.`, T`One sample’s estimate of $T$ errs by $\Delta T = \text{std}(v_d)\big/\dfrac{d\langle v_d\rangle}{dT}$; averaging $N$ samples divides every detector’s error by the same $\sqrt N$, so the ratio of single-sample errors is the answer.`, T`Square law: $\langle v^2\rangle = aT$, variance $2(aT)^2$, so $\Delta T = \sqrt2\,T$. Fourth law: $\langle v^4\rangle = 3(aT)^2$, whose slope is $6a^2T$.`],
            steps: [T`(a) $\langle v^8\rangle = 7\cdot5\cdot3\cdot1\,\sigma^8 = 105\sigma^8$. (b) $\text{var}(v^4) = 105\sigma^8 - (3\sigma^4)^2 = 96\sigma^8$.`,
                T`Fourth law: $\Delta T = \dfrac{\sqrt{96}\,a^2T^2}{6a^2T} = \dfrac{\sqrt{96}}{6}T = ${g(Math.sqrt(96) / 6)}\,T$, against $\sqrt2\,T$ for the square law.`,
                T`(c) The ratio is $\dfrac{\sqrt{96}}{6\sqrt2} = \sqrt{4/3} = ${g(lawF(4))}$.`,
                T`(d) Sixth law: $\langle v^6\rangle = 15(aT)^3$ with slope $45a^3T^2$, and $\text{var}(v^6) = 10395 - 225 = 10170$ in units of $\sigma^{12}$: $\Delta T = \dfrac{\sqrt{10170}}{45}T$, worse than the square law by ${g(lawF(6))}. The higher the power, the more the rare large samples dominate the output.`],
            changes: 'Problem 2.5 asks to show the factor (4/3)^0.5; here it and the moments behind it are asked, with the sixth-law detector added. (The course’s solution writes 12Bτ where its own algebra gives 6Bτ; its result is right.)',
            prereq: 'Moments of a Gaussian variable; a radiometer estimates T from the mean of its detector output.',
            idea: 'The square law is the best power law for a radiometer: higher powers make the output’s spread grow faster than its sensitivity to temperature.',
            verify: () => { const m = (k, s2) => simpson(x => x ** k * Math.exp(-x * x / (2 * s2)) / Math.sqrt(2 * PI * s2), -14, 14, 4000);
                const err = n => { const v = m(2 * n, 1) - m(n, 1) ** 2, d = (m(n, 1.001) - m(n, 0.999)) / 0.002; return Math.sqrt(v) / d; };
                return [m(8, 1), m(8, 1) - m(4, 1) ** 2, err(4) / err(2), err(6) / err(2)]; }}),
    ]);

    /* ---------------- Problem set 3: a correlation spectrometer and a reflection amplifier ---------------- */
    const Ge = RL => ((RL + 50) / (RL - 50)) ** 2;
    chapter('mit6661', {slug: 'ps3', title: 'Problem set 3', word: 'problem', url: url('6661_hw03'), topic: 'measurement', level: 3, from: FROM, minutes: '10–20 min'}, [
        Q('3.2', {title: 'Sizing a one-bit autocorrelation spectrometer',
            text: T`A digital one-bit autocorrelation spectrometer must cover the band 0–10 MHz in about 1000 independent spectral intervals (10 kHz resolution). Its input filter still passes noticeable power from 10 to 11 MHz, and that 1 MHz must not alias into the wanted band. The correlation function will be apodized (tapered) to cut the spectral sidelobes, which coarsens the resolution by a factor of 1.4 compared with uniform weighting. A correlator sampling at $f_s$ with $N$ lags resolves $\Delta f = f_s/2N$ with uniform weighting. Find (a) the slowest sampling rate that meets the aliasing requirement, (b) the number of lags (shift-register stages) needed at that rate with uniform weighting, and (c) the number needed with the apodization.`,
            parts: [bnum(T`(a) $f_s$`, 21, 'MHz'), bnum('(b) Lags, uniform weighting', 1050, ''), bnum('(c) Lags, apodized', 1470, '')],
            hints: [T`Sampling at $f_s$ folds a frequency $f$ between $f_s/2$ and $f_s$ to $f_s - f$. The highest unwanted frequency, 11 MHz, must fold no lower than 10 MHz.`, T`With uniform weighting, $N = f_s/2\Delta f$; apodizing coarsens $\Delta f$ by 1.4, so $N$ must grow by 1.4 to win it back.`],
            steps: [T`(a) 11 MHz folds to $f_s - 11$ MHz, which must be at least 10 MHz: $f_s \ge 21$ MHz, slightly above the 20 MHz Nyquist rate for 10 MHz.`,
                T`(b) $N = \dfrac{f_s}{2\Delta f} = \dfrac{21\times10^6}{2\cdot10^4} = 1050$ lags.`,
                T`(c) $N = 1.4\cdot1050 = 1470$ lags: the guard band costs 5% and the apodization 40%.`],
            prereq: 'Sampling and aliasing; an autocorrelation spectrometer’s resolution is set by its longest lag.',
            idea: 'Every safeguard costs hardware: a guard band raises the sample rate, and a smooth taper on the lags lengthens the shift register.',
            verify: () => { const fold = (f, fs) => f > fs / 2 ? fs - f : f, fs = bis(fs => fold(11, fs) - 10, 15, 30); let n1 = 1, n2 = 1; while (fs * 1e6 / (2 * n1) > 1e4 + 1e-6) n1++; while (1.4 * fs * 1e6 / (2 * n2) > 1e4 + 1e-6) n2++; return [fs, n1, n2]; }}),
        Q('3.3', {title: 'A negative-resistance reflection amplifier', topic: 'rfcircuits', level: 2, minutes: '10–15 min',
            text: T`A reflection amplifier sends the incoming wave along a TEM line of characteristic impedance $Z_0 = 50\ \Omega$ to a negative-resistance load $Z_L = -R_L$ (a tunnel diode biased to its negative-resistance point); a circulator sends the reflected wave out of a different port. Its exchangeable gain is $G_e = |\Gamma|^2$, with $\Gamma = (Z_L - Z_0)/(Z_L + Z_0)$. Find (a) $G_e$ for $R_L = 100\ \Omega$, the $R_L$ that gives 20 dB of gain (b) above 50 Ω and (c) below it, and (d) the gain if $R_L$ drifts to 55 Ω.`,
            parts: [bnum(T`(a) $G_e$`, Ge(100), ''), bnum(T`(b) $R_L > Z_0$`, 50 * 11 / 9, 'Ω'), bnum(T`(c) $R_L < Z_0$`, 50 * 9 / 11, 'Ω'), bnum(T`(d) $G_e$ at 55 Ω`, Ge(55), '')],
            hints: [T`With $Z_L = -R_L$: $\Gamma = \dfrac{-R_L - Z_0}{-R_L + Z_0} = \dfrac{R_L + Z_0}{R_L - Z_0}$, so $|\Gamma| > 1$: the load sends back more than it receives.`, T`20 dB is a power gain of 100, so $\left|\dfrac{R_L + Z_0}{R_L - Z_0}\right| = 10$.`],
            steps: [T`(a) $G_e = \left(\dfrac{100 + 50}{100 - 50}\right)^2 = 9$ (${g(dB(9))} dB).`,
                T`(b) $R_L + 50 = 10(R_L - 50)$ gives $R_L = \tfrac{11}{9}\cdot50 = ${g(50 * 11 / 9)}\ \Omega$. (c) $R_L + 50 = 10(50 - R_L)$ gives $R_L = \tfrac{9}{11}\cdot50 = ${g(50 * 9 / 11)}\ \Omega$.`,
                T`(d) $G_e = (105/5)^2 = ${g(Ge(55))}$ (${g(dB(Ge(55)))} dB): near $R_L = Z_0$ the gain races toward infinity, where the amplifier oscillates. A 10% drift from 61 Ω more than quadruples the gain.`],
            changes: T`The course’s solution says $R_L \approx 1.11R$ gives a gain of 100; $1.11R$ gives 368 (25.7 dB), and 100 needs $11R/9 = 1.22R$ or $9R/11$. Part (d) is added.`,
            prereq: 'The reflection coefficient Γ = (Z_L − Z₀)/(Z_L + Z₀).',
            idea: 'A negative resistance reflects more power than arrives; the closer it is to the line’s impedance, the higher (and touchier) the gain.',
            verify: () => { const gain = RL => { const z = cx(-RL, 0), G = cd(cs(z, cx(50)), ca(z, cx(50))); return cabs(G) ** 2; }; return [gain(100), bis(r => gain(r) - 100, 55, 100), bis(r => gain(r) - 100, 20, 49), gain(55)]; }}),
    ]);

    /* ---------------- Problem set 4: an amplifier chain ---------------- */
    const F41a = 1.5 + 0.6 / 10 + 3 / 1000, F41b = 1.6 + 0.5 / 100 + 3 / 1000, G41 = dB(1e-3 / (KB * F41a * 290 * 1e9)), L41 = 100 - G41, R41 = 100 * (10 ** (L41 / 20) - 1);
    chapter('mit6661', {slug: 'ps4', title: 'Problem set 4', word: 'problem', url: url('6661_hw04'), topic: 'rfcircuits', level: 3, from: FROM, minutes: '20–30 min'}, [
        Q('4.1', {title: 'Ordering an amplifier chain',
            text: T`A low-noise amplifier chain needs at least 80 dB of gain over a 1 GHz band. Three 1 GHz amplifiers, all matched at 50 Ω, are on the shelf: (1) 10 dB of gain, noise factor 1.5; (2) 20 dB, noise factor 1.6; (3) 70 dB, noise factor 4 (noise factors as ratios, not decibels). The 70 dB amplifier goes last. Find the chain’s noise factor (a) with amplifier 1 first and (b) with amplifier 2 first. The amplifiers become nonlinear when their output exceeds 1 mW. With the input matched and at 290 K, and the better order, find (c) the largest gain $G_\text{max}$ the chain can have before its own amplified noise reaches 1 mW, in dB, and (d) the loss, in dB, that must be added to the 100 dB chain to bring it down to $G_\text{max}$. (e) The loss is made by a resistor $R$ in series with the 50 Ω line just before the 70 dB amplifier. Treating the preceding stage as a 50 Ω source and the amplifier’s input as a 50 Ω load, what $R$ gives that loss? Take $k = 1.38\times10^{-23}$ J/K.`,
            parts: [bnum('(a) F, amplifier 1 first', F41a, ''), bnum('(b) F, amplifier 2 first', F41b, ''), bnum(T`(c) $G_\text{max}$`, G41, 'dB'), bnum('(d) Loss needed', L41, 'dB'), bnum(T`(e) $R$`, R41, 'Ω')],
            printed: [null, null, 82, 18, null],
            hints: [T`Friis: $F = F_1 + \dfrac{F_2 - 1}{G_1} + \dfrac{F_3 - 1}{G_1G_2}$, with gains as ratios.`, T`The chain’s output noise is $GkT_0BF$; set it to 1 mW.`, T`The source drives $I = V/(100 + R)$ through the series resistor into the 50 Ω load, against $V/100$ without it: the power ratio is $\left(\dfrac{100 + R}{100}\right)^2$.`],
            steps: [T`(a) $F = 1.5 + \dfrac{0.6}{10} + \dfrac{3}{1000} = ${g(F41a)}$. (b) $F = 1.6 + \dfrac{0.5}{100} + \dfrac{3}{1000} = ${g(F41b)}$. Put amplifier 1 first: its lower noise factor outweighs its lower gain.`,
                T`(c) $kT_0BF = 1.38\times10^{-23}\cdot290\cdot10^9\cdot${g(F41a)} = ${g(KB * 290 * 1e9 * F41a * 1e12)}\times10^{-12}$ W, so $G_\text{max} = 10^{-3}/${g(KB * 290 * 1e9 * F41a * 1e12)}\times10^{-12} = ${g(10 ** (G41 / 10) / 1e8)}\times10^8$, or ${g(G41)} dB.`,
                T`(d) The three amplifiers give 100 dB, so ${g(L41)} dB must go: a power ratio of ${g(10 ** (L41 / 10))}, still leaving the required 80 dB.`,
                T`(e) $\left(1 + \dfrac{R}{100}\right)^2 = ${g(10 ** (L41 / 10))}$ gives $1 + R/100 = ${g(10 ** (L41 / 20))}$ and $R = ${g(R41)}\ \Omega$. Placed after 30 dB of gain, it adds little to the chain’s noise.`],
            changes: T`The course’s solution sets the power ratio to $(1 + R/50)(1 + R/100) = 63$ and finds $R \approx 485\ \Omega$; the current into the 50 Ω input falls as $100/(100 + R)$, so the power falls as its square and 18 dB needs ${g(R41, 3)} Ω. Its part (d) then puts the 20 dB amplifier first, against its own part (a); that design question is left out. Its (c) uses a noise factor of 1.615 and rounds $G_\text{max}$ to 82 dB.`,
            prereq: 'Noise factor and the Friis formula for cascaded stages; power in a resistive divider.',
            idea: 'The first stage sets the noise, and the last stage’s overload sets how much gain the whole chain may have.',
            verify: () => { const k0 = KB * 290 * 1e9, chain = st => { let N = k0, G = 1; for (const [f, gdb] of st) { N = (N + (f - 1) * k0) * 10 ** (gdb / 10); G *= 10 ** (gdb / 10); } return N / (G * k0); };
                const Fa = chain([[1.5, 10], [1.6, 20], [4, 70]]), gm = bis(x => k0 * Fa * 10 ** (x / 10) - 1e-3, 60, 100), pl = R => (1 / (100 + R)) ** 2 * 50;
                return [Fa, chain([[1.6, 20], [1.5, 10], [4, 70]]), gm, 100 - gm, bis(R => dB(pl(0) / pl(R)) - (100 - gm), 0, 5000)]; }}),
    ]);

    /* ---------------- Problem set 5: photodetectors, a bolometer and a Mars link ---------------- */
    const R51 = i => 2 * KB * 300 / (QE * i), EG = 1.12 * QE / KB, D51 = (310 / 300) ** 2 * Math.exp(EG * (1 / 300 - 1 / 310));
    const S54 = (eta) => 4 * 3000 * 100 / eta;
    const R55 = 1e-7 * 4 / 1e-6, NJ = Math.sqrt(4 * KB * 22 * 0.5 * R55), NPH = Math.sqrt(4 * KB * 1e-7 * 22 ** 2), PR = 1e-6 * 2 * PI * SB * 22 ** 4 / PI, NPT = Math.sqrt(16 * KB * 22 * PR);
    const P56 = 10 * (1e5 / (4 * PI * 1e22)) * (1e7 * 0.03 ** 2 / (4 * PI));
    chapter('mit6661', {slug: 'ps5', title: 'Problem set 5', word: 'problem', url: url('6661_hw05'), topic: 'sensors', level: 2, from: FROM, minutes: '10–20 min'}, [
        Q('5.1', {title: 'A photodiode’s dark current: shot noise against Johnson noise',
            text: T`A fully back-biased photodiode carries a dark current $i_0$ through a load resistor $R$. The current’s shot noise, of power density $2ei_0$ (A²/Hz), develops a voltage across $R$ that adds to the resistor’s own Johnson noise, of density $4kTR$ (V²/Hz). At $T = 300$ K, what $R$ makes the two equal (a) for $i_0 = 10$ nA and (b) for $i_0 = 1\ \mu$A? (c) If the dark current varies as $i_0 \propto T^2e^{-E_g/kT}$, by what factor does it grow when a silicon photodiode ($E_g = 1.12$ eV) warms from 300 K to 310 K? Take $k = 1.38\times10^{-23}$ J/K and $e = 1.602\times10^{-19}$ C.`,
            parts: [bnum('(a) R at 10 nA', R51(1e-8) / 1e6, 'MΩ'), bnum('(b) R at 1 µA', R51(1e-6) / 1e3, 'kΩ'), bnum('(c) Growth factor', D51, '')],
            hints: [T`The shot-noise voltage is $R\sqrt{2ei_0B}$ and the Johnson noise $\sqrt{4kTRB}$; square both and equate.`, T`The dark current counts electrons thermally excited across the gap: $\displaystyle\int_{E_g}^\infty Te^{-E/kT}dE = kT^2e^{-E_g/kT}$.`, T`$E_g/k = 1.12\cdot1.602\times10^{-19}/1.38\times10^{-23}$ K.`],
            steps: [T`$R^2\cdot2ei_0B = 4kTRB$ gives $R = \dfrac{2kT}{ei_0}$. (a) $R = \dfrac{2\cdot1.38\times10^{-23}\cdot300}{1.602\times10^{-19}\cdot10^{-8}} = ${g(R51(1e-8) / 1e6)}$ MΩ. (b) A hundred times the current: $${g(R51(1e-6) / 1e3)}$ kΩ.`,
                T`So with a smaller load the resistor’s noise wins; with a larger one the diode’s shot noise does.`,
                T`(c) $E_g/k = ${g(EG)}$ K, and $\dfrac{i_0(310)}{i_0(300)} = \left(\dfrac{310}{300}\right)^2\exp\!\left[${g(EG)}\left(\dfrac{1}{300} - \dfrac{1}{310}\right)\right] = ${g((310 / 300) ** 2)}\cdot${g(Math.exp(EG * (1 / 300 - 1 / 310)))} = ${g(D51)}$.`,
                T`The exponential dominates: ten degrees quadruple the dark current, which is why sensitive detectors are cooled.`],
            changes: 'Problem 5.1 asks for R as an expression and for how i₀ varies with T; here they are asked as values for silicon. Part (a), which region the excitations occur in, is left out.',
            prereq: T`Shot noise $2eIB$ (A²); Johnson noise $4kTRB$ (V²); the Boltzmann factor $e^{-E/kT}$.`,
            idea: 'A detector’s dark current carries its own shot noise, and it grows exponentially with temperature.',
            verify: () => { const v2 = (R, i) => [R * R * 2 * QE * i, 4 * KB * 300 * R], eq = i => bis(R => { const [s, j] = v2(R, i); return Math.log(s / j); }, 1, 1e9, 200);
                const io = T => simpson(E => T * Math.exp(-E / T), EG, EG + 40 * T, 4000); return [eq(1e-8) / 1e6, eq(1e-6) / 1e3, io(310) / io(300)]; }}),
        Q('5.3', {title: 'Shot noise from uneven pulses', level: 3, minutes: '10–15 min',
            text: T`Photodetectors emit a current pulse of charge $A$ for each detected photon, and the pulses arrive at Poisson-random times. Two detectors give the same average current $I_0$ under the same calibration light. Detector 1 always gives $A = A_0$; detector 2 gives $A = 2A_0/3$ half the time and $4A_0/3$ the other half. (a) What is the ratio of detector 2’s rms shot-noise voltage to detector 1’s? (b) What would the ratio be for a detector that gives $A = 0$ half the time and $2A_0$ the other half?`,
            parts: [bnum('(a) Ratio', Math.sqrt(10 / 9), ''), bnum('(b) Ratio', Math.SQRT2, '')],
            hints: [T`For Poisson pulses at rate $r$, the current’s noise density grows as $r\langle A^2\rangle$ (Campbell’s theorem), while the mean current is $r\langle A\rangle$.`, T`Both detectors have $\langle A\rangle = A_0$, so with the same $I_0$ they have the same rate $r$; compare $\langle A^2\rangle$.`],
            steps: [T`Detector 1: $\langle A^2\rangle = A_0^2$. Detector 2: $\langle A^2\rangle = \tfrac12\left(\tfrac49 + \tfrac{16}{9}\right)A_0^2 = \tfrac{10}{9}A_0^2$, with the same mean $A_0$.`,
                T`(a) The rms noise ratio is $\sqrt{10/9} = ${g(Math.sqrt(10 / 9))}$: a 5% penalty for a 33% spread in pulse size.`,
                T`(b) $\langle A^2\rangle = \tfrac12(0 + 4)A_0^2 = 2A_0^2$: the ratio is $\sqrt2 = ${g(Math.SQRT2)}$. A detector that misses half its photons but doubles the rest is as noisy as one that sees half the light at the same current.`],
            changes: 'Part (b) is added.',
            prereq: 'Shot noise of a Poisson pulse train: noise density proportional to rate × mean square pulse charge.',
            idea: 'Random gain adds noise: what matters is the mean square of the pulse size, not its mean.',
            verify: () => { const dens = pulses => { const m = pulses.reduce((s, a) => s + a, 0) / pulses.length, m2 = pulses.reduce((s, a) => s + a * a, 0) / pulses.length, r = 1 / m; return 2 * r * m2; };
                return [Math.sqrt(dens([2 / 3, 4 / 3]) / dens([1])), Math.sqrt(dens([0, 2]) / dens([1]))]; }}),
        Q('5.4', {title: 'Photons for a voice channel', minutes: '10–15 min',
            text: T`An optical superheterodyne receiver carries a voice channel 3 kHz wide. With an integration time of about $1/B$, its carrier-to-noise ratio is at best $\text{CNR} \approx \eta S/4B$, where $S$ is the number of signal photons received per second and $\eta$ the detector’s quantum efficiency. For a CNR of 20 dB, how many photons per second are needed (a) with $\eta = 1$ and (b) with $\eta = 0.6$? (c) What optical power is (a) at a wavelength of 1.55 µm? (d) How many photons per second are needed with $\eta = 1$ if the detector also has a dark count of $10^5$ per second? Take $h = 6.626\times10^{-34}$ J·s and $c = 3\times10^8$ m/s.`,
            parts: [bnum('(a) Photons, η = 1', S54(1) / 1e6, '×10⁶ /s'), bnum('(b) Photons, η = 0.6', S54(0.6) / 1e6, '×10⁶ /s'), bnum('(c) Optical power', S54(1) * HP * C0 / 1.55e-6 * 1e15, 'fW'), bnum('(d) Photons with the dark count', S54(1) / 1e6, '×10⁶ /s')],
            hints: [T`20 dB is a ratio of 100: $S = 4B\cdot\text{CNR}/\eta$.`, T`Each photon carries $hc/\lambda$.`, T`In a heterodyne receiver the local oscillator can be made strong enough that its own shot noise swamps every other noise in the detector.`],
            steps: [T`(a) $S = 4\cdot3000\cdot100 = ${g(S54(1))}$ photons/s. (b) $S = ${g(S54(1))}/0.6 = ${g(S54(0.6))}$ photons/s.`,
                T`(c) $hc/\lambda = ${g(HP * C0 / 1.55e-6 * 1e19)}\times10^{-19}$ J, so $P = ${g(S54(1))}\cdot${g(HP * C0 / 1.55e-6 * 1e19)}\times10^{-19} = ${g(S54(1) * HP * C0 / 1.55e-6 * 1e15)}$ fW: a remarkably small power for a phone call.`,
                T`(d) Unchanged, ${g(S54(1))} photons/s: a strong local oscillator swamps the dark count. Since $2D = 2\times10^5$ is far above $B$, a simple direct detector would do worse here, so the heterodyne is the better choice.`],
            changes: 'Part (c) is added.',
            prereq: 'Photon energy hf = hc/λ; quantum efficiency; heterodyne (coherent) optical detection.',
            idea: 'A coherent optical receiver approaches the quantum limit: a few photons per hertz of bandwidth per unit of SNR.',
            verify: () => { const cnr = (S, eta) => dB(eta * S / (4 * 3000)); const s1 = bis(S => cnr(S, 1) - 20, 1e3, 1e9), s2 = bis(S => cnr(S, 0.6) - 20, 1e3, 1e9), ev = HP * C0 / 1.55e-6; return [s1 / 1e6, s2 / 1e6, s1 * ev * 1e15, s1 / 1e6]; }}),
        Q('5.5', {title: 'The noise of a bolometer', level: 4, minutes: '25–40 min',
            text: T`A square bolometer 1 mm on a side has responsivity $S = 40$ V/W and sits at $T = 22$ K, joined to an 18 K cold bath by a thermal conductance $G_t = 10^{-7}$ W/K. It is biased at 1 mA, and its output is integrated for 1 s (a boxcar), for an effective noise bandwidth $B = 0.5$ Hz. Find (a) its resistance $R$ (in equilibrium the heat flowing to the bath equals the $I^2R$ dissipated), (b) the rms Johnson noise $n_J$ across it in the bandwidth $B$, (c) the noise-equivalent power from Johnson noise alone, $n_J/S$, (d) the phonon-noise NEP, $\sqrt{4kG_tT^2}$, (e) the thermal radiation power $P_r$ the bolometer exchanges, taken as $(\sigma T^4/\pi)A\Omega$ with solid angle $\Omega = 2\pi$ sr, and (f) the photon-noise NEP, $\sqrt{16kTP_r}$. (g) Which noise dominates? Take $k = 1.38\times10^{-23}$ J/K and $\sigma = 5.67\times10^{-8}$ W/m²K⁴.`,
            parts: [bnum(T`(a) $R$`, R55, 'Ω'), bnum(T`(b) $n_J$`, NJ * 1e11, '×10⁻¹¹ V'), bnum(T`(c) $\text{NEP}_J$`, NJ / 40 * 1e13, '×10⁻¹³ W'), bnum(T`(d) $\text{NEP}_\text{phonon}$`, NPH * 1e14, '×10⁻¹⁴ W/√Hz'), bnum(T`(e) $P_r$`, PR * 1e8, '×10⁻⁸ W'), bnum(T`(f) $\text{NEP}_\text{photon}$`, NPT * 1e14, '×10⁻¹⁴ W/√Hz'), bchoice('(g) Dominant noise', ['Johnson noise', 'phonon noise', 'photon noise'], 'Johnson noise')],
            printed: [0.4, null, null, null, 2.66, 1.14, null],
            hints: [T`$I^2R = G_t(T - T_\text{bath})$.`, T`$n_J = \sqrt{4kTRB}$ at the bolometer’s own 22 K.`, T`(e) $P_r = \dfrac{\sigma T^4}{\pi}A\cdot2\pi = 2A\sigma T^4$ with $A = 10^{-6}$ m².`],
            steps: [T`(a) $R = \dfrac{10^{-7}(22 - 18)}{(10^{-3})^2} = ${g(R55)}\ \Omega$.`,
                T`(b) $n_J = \sqrt{4\cdot1.38\times10^{-23}\cdot22\cdot0.4\cdot0.5} = ${g(NJ * 1e11)}\times10^{-11}$ V. (c) $\text{NEP}_J = n_J/S = ${g(NJ / 40 * 1e13)}\times10^{-13}$ W in the 0.5 Hz band ($${g(NJ / 40 / Math.sqrt(0.5) * 1e13)}\times10^{-13}$ W/√Hz).`,
                T`(d) $\text{NEP}_\text{phonon} = \sqrt{4\cdot1.38\times10^{-23}\cdot10^{-7}\cdot22^2} = ${g(NPH * 1e14)}\times10^{-14}$ W/√Hz.`,
                T`(e) $P_r = 2\cdot10^{-6}\cdot5.67\times10^{-8}\cdot22^4 = ${g(PR * 1e8)}\times10^{-8}$ W. (f) $\text{NEP}_\text{photon} = \sqrt{16kTP_r} = ${g(NPT * 1e14)}\times10^{-14}$ W/√Hz.`,
                T`(g) Johnson noise: per √Hz it is ${g(NJ / 40 / Math.sqrt(0.5) / NPH, 2)} times the phonon noise and ${g(NJ / 40 / Math.sqrt(0.5) / NPT, 2)} times the photon noise. Raising the bias current would raise $S$ and cut $\text{NEP}_J$, but it heats the bolometer; cooling the bath (to 4 K, say) helps every term.`],
            changes: 'The course’s solution evaluates the phonon noise at 20 K (4.7×10⁻¹⁴); the bolometer is at 22 K. It then says phonon noise dominates, followed by Johnson noise, although its own Johnson-noise NEP (4×10⁻¹³) is about eight times its phonon NEP; Johnson noise dominates. It rounds (b) to 1.6×10⁻¹¹ V and (c) to 4×10⁻¹³ W.',
            prereq: 'Bolometers: responsivity (V/W), thermal conductance to a bath, and noise-equivalent power.',
            idea: 'A bolometer’s sensitivity is limited by whichever of three noises is largest: the resistor’s Johnson noise, the heat link’s phonon noise, or the photons it exchanges with its surroundings.',
            verify: () => { const R = bis(r => 1e-6 * r - 1e-7 * 4, 0, 10), nj = Math.sqrt(simpson(() => 4 * KB * 22 * R, 0, 0.5, 2)), k = 1.380649e-23, h = 6.62607015e-34, c = 299792458;
                const rad = simpson(nu => 2 * h * nu ** 3 / c ** 2 / Math.expm1(h * nu / (k * 22)), 1e9, 4e13, 4000), pr = rad * 1e-6 * 2 * PI, ph = Math.sqrt(4 * KB * 1e-7) * 22, pt = Math.sqrt(32 * 1e-6 * SB * KB * 22 ** 5);
                const nep = {'Johnson noise': nj / 40, 'phonon noise': ph, 'photon noise': pt}; return [R, nj * 1e11, nj / 40 * 1e13, ph * 1e14, pr * 1e8, pt * 1e14, Object.keys(nep).reduce((a, b) => nep[a] > nep[b] ? a : b)]; }}),
        Q('5.6', {title: 'How much bandwidth from Mars?', topic: 'linkbudget', minutes: '10–15 min',
            text: T`A link from Mars to Earth uses 3 cm waves, a 10 W transmitter on Mars, and antennas of 50 dB gain on Mars and 70 dB on Earth. The Earth receiver’s system temperature is 20 K. With Mars $10^{11}$ m away, (a) what power is received, and (b) how much bandwidth can the link use while keeping the SNR at 20 dB against noise $kT_sB$? Take $k = 1.38\times10^{-23}$ J/K.`,
            parts: [bnum('(a) Received power', P56 * 1e15, '×10⁻¹⁵ W'), bnum('(b) Bandwidth', P56 / (KB * 20 * 100) / 1e3, 'kHz')],
            printed: [5.7, 206.5],
            hints: [T`$P_r = P_t\dfrac{G_t}{4\pi r^2}\cdot\dfrac{G_r\lambda^2}{4\pi}$: the flux at Earth times the Earth antenna’s effective area.`, T`$\text{SNR} = P_r/kT_sB = 100$.`],
            steps: [T`Flux at Earth: $10\cdot\dfrac{10^5}{4\pi\cdot10^{22}} = ${g(10 * 1e5 / (4 * PI * 1e22) * 1e17)}\times10^{-17}\ \text{W/m}^2$. Effective area: $\dfrac{10^7\cdot0.03^2}{4\pi} = ${g(1e7 * 0.03 ** 2 / (4 * PI))}\ \text{m}^2$.`,
                T`(a) $P_r = ${g(P56 * 1e15)}\times10^{-15}$ W (${g(dB(P56 * 1e3))} dBm).`,
                T`(b) $B = \dfrac{P_r}{kT_s\cdot100} = \dfrac{${g(P56 * 1e15)}\times10^{-15}}{1.38\times10^{-23}\cdot20\cdot100} = ${g(P56 / (KB * 20 * 100) / 1e3)}$ kHz, enough for a few hundred kilobits per second.`],
            prereq: 'The Friis transmission equation; antenna gain and effective area, A = Gλ²/4π; noise power kTB.',
            idea: 'Interplanetary links are bought with antenna gain and cold receivers: every decibel of either is a decibel of bandwidth.',
            verify: () => { const lam = 0.03, pr = 10 + 50 + 70 - 20 * Math.log10(4 * PI * 1e11 / lam), P = 10 ** (pr / 10); return [P * 1e15, 10 ** ((pr - 20 - dB(KB * 20)) / 10) / 1e3]; }}),
    ]);

    /* ---------------- Problem set 6: a collinear array and a cell-phone link ---------------- */
    const el63 = u => { const s2 = 1 - u * u; return s2 < 1e-14 ? 0 : Math.cos(PI / 2 * u) / Math.sqrt(s2); };
    const af63 = u => { const d = Math.sin(PI * u / 2); return Math.abs(d) < 1e-12 ? 8 : Math.sin(4 * PI * u) / d; };
    const P63 = u => (el63(u) * af63(u)) ** 2; // u = cos θ, θ from the array axis
    const HP63 = 2 * Math.asin(bis(u => P63(u) / 64 - 0.5, 0, 0.25)) * DEG, D63 = 2 * 64 / simpson(P63, -1, 1, 20000);
    const LAM64 = C0 / 1.5e9, PR64 = 1 / (4 * PI * 2e4 ** 2) * 3 * LAM64 ** 2 / (4 * PI) / 1000, NEED64 = 100 * KB * 600 * 3000;
    chapter('mit6661', {slug: 'ps6', title: 'Problem set 6', word: 'problem', url: url('6661_hw06'), topic: 'fields', level: 3, from: FROM, minutes: '20–30 min'}, [
        Q('6.3', {title: 'Eight dipoles end to end',
            text: T`Eight half-wave dipoles are placed end to end along the $z$ axis, nearly touching (centres $\lambda/2$ apart), and driven equally and in phase to make a disk-shaped pattern around the broadside plane. Each dipole’s own pattern is $\cos(\tfrac{\pi}{2}\cos\theta)/\sin\theta$, with $\theta$ measured from the array axis; ignore coupling between them. Find (a) the angle of the pattern’s first null from the broadside plane, (b) the full width of the main beam between its half-power points, and (c) the array’s directivity in dBi.`,
            parts: [ang('(a) First null from broadside', 90 - Math.acos(0.25) * DEG), ang('(b) Half-power beamwidth', HP63), bnum('(c) Directivity', dB(D63), 'dBi')],
            hints: [T`With $u = \cos\theta$, the array factor is $\displaystyle\sum_{n=0}^{7}e^{j\pi(n - 3.5)u} = \dfrac{\sin(4\pi u)}{\sin(\pi u/2)}$: 8 at broadside.`, T`The first null is where the array is 4λ long and its two halves cancel: $4\pi u = \pi$.`, T`The half-power points need the element pattern too; solve $P(u) = \tfrac12P(0)$ numerically. Directivity: $D = \dfrac{2P_\text{max}}{\int_{-1}^{1}P(u)\,du}$.`],
            steps: [T`(a) $\cos\theta = 1/4$ gives $\theta = ${g(Math.acos(0.25) * DEG)}^\circ$ from the axis, $${g(90 - Math.acos(0.25) * DEG)}^\circ$ from broadside.`,
                T`(b) Near broadside the element pattern is almost 1, and the array factor halves its power at $u = ${g(Math.sin(HP63 / 2 / DEG))}$, $${g(HP63 / 2)}^\circ$ from broadside: a beamwidth of ${g(HP63)}°, a little less than the null angle.`,
                T`(c) Integrating the full pattern gives $\int_{-1}^1P\,du = ${g(2 * 64 / D63)}$, so $D = 128/${g(2 * 64 / D63)} = ${g(D63)}$, or ${g(dB(D63))} dBi: about the array’s length in half wavelengths, as for any broadside array.`],
            changes: 'The course’s solution estimates the beamwidth from the null as ~14.4°; the half-power width, with the element pattern included, is computed here, and the directivity is added. Part (b), the feed design, is left out.',
            prereq: 'Array factor of a uniform linear array; pattern multiplication; directivity.',
            idea: 'Stacking dipoles end to end squeezes the doughnut pattern into a thin disk, and the gain grows with the stack’s length.',
            verify: () => { const af = u => { let s = 0; for (let n = 0; n < 8; n++) s += Math.cos(PI * (n - 3.5) * u); return s; }, pat = th => { const s = Math.sin(th); return s < 1e-9 ? 0 : (Math.cos(PI / 2 * Math.cos(th)) / s * af(Math.cos(th))) ** 2; };
                let e = 0; while (pat((90 - e) / DEG) >= 32) e += 1e-4; let dir = 0; const n = 40000; for (let i = 0; i < n; i++) { const th = (i + 0.5) * PI / n; dir += pat(th) * Math.sin(th) * PI / n; }
                return [bis(el => af(Math.sin(el / DEG)), 10, 20), 2 * e, dB(2 * 64 / dir)]; }}),
        Q('6.4', {title: 'A rural cell-phone link', topic: 'linkbudget', minutes: '20–30 min',
            text: T`A rural 1.5 GHz cell-phone system serves users out to 20 km from its base station. Both receivers have a system temperature of 600 K; the handset transmits 1 W through an antenna of gain 1; each call uses 3 kHz; the receiver needs a signal 20 dB above $kTB$, plus a 30 dB margin for fading and shadowing. The station’s full-duplex allocation is 3 MHz, split equally between the uplink and the downlink, with no frequency re-use. Find (a) the power, less the 30 dB margin, that the base station receives from a handset 20 km away if its antenna has gain 3, (b) the power needed, $100kTB$, (c) the smallest base-station antenna gain that works, (d) how many calls the downlink can carry at once, and (e) the base station’s total transmitter power if each downlink call needs the same 1 W as an uplink call (same antennas, same path). Take $k = 1.38\times10^{-23}$ J/K and $c = 3\times10^8$ m/s.`,
            parts: [bnum('(a) Received power less margin', PR64 * 1e15, 'fW'), bnum(T`(b) $100kTB$`, NEED64 * 1e15, 'fW'), bnum('(c) Smallest gain', 3 * NEED64 / PR64, ''), bnum('(d) Calls', 1.5e6 / 3000, ''), bnum('(e) Transmitter power', 1.5e6 / 3000, 'W')],
            hints: [T`$P_r = \dfrac{P_tG_t}{4\pi r^2}\cdot\dfrac{G_r\lambda^2}{4\pi}$, then divide by 1000 for the margin; $\lambda = 20$ cm.`, T`The received power is proportional to $G_r$, so scale the gain by the shortfall.`, T`By reciprocity the downlink path loss equals the uplink’s.`],
            steps: [T`(a) $P_r = \dfrac{1}{4\pi(2\times10^4)^2}\cdot\dfrac{3\cdot0.2^2}{4\pi}\cdot10^{-3} = ${g(PR64 * 1e15)}$ fW.`,
                T`(b) $100kTB = 100\cdot1.38\times10^{-23}\cdot600\cdot3000 = ${g(NEED64 * 1e15)}$ fW: a gain of 3 falls ${g(dB(NEED64 / PR64))} dB short.`,
                T`(c) $G_r \ge 3\cdot${g(NEED64 * 1e15)}/${g(PR64 * 1e15)} = ${g(3 * NEED64 / PR64)}$ (${g(dB(3 * NEED64 / PR64))} dBi): a short vertical stack of dipoles, like the eight-dipole array of problem 6.3 (about 8), covers all directions around the mast with gain to spare.`,
                T`(d) 1.5 MHz/3 kHz = 500 calls. (e) At 1 W each the base station needs 500 W, a modest transmitter.`],
            changes: 'The course’s solution finds 2.5×10⁻¹⁵ W with a gain of 3 and calls that adequate; the received power is 1.90×10⁻¹⁵ W, below the 2.48×10⁻¹⁵ W needed, so the antenna needs a gain of at least 3.9. Part (b), with frequency re-use, is left out.',
            prereq: 'The Friis transmission equation; noise power kTB; fade margin.',
            idea: 'A link budget sets one free parameter (here the base station’s antenna gain) from everything that is fixed.',
            verify: () => { const fspl = 20 * Math.log10(4 * PI * 2e4 / LAM64), pr = 0 + 0 + dB(3) - fspl - 30, need = 20 + dB(KB * 600 * 3000);
                return [10 ** (pr / 10) * 1e15, 10 ** (need / 10) * 1e15, 10 ** ((need - pr + dB(3)) / 10), Math.floor(3e6 / 2 / 3000), Math.floor(3e6 / 2 / 3000) * 1]; }}),
    ]);

    /* ---------------- Problem set 7: aperture antennas ---------------- */
    const G71 = 4 * PI * 2 / 0.03 ** 2, XS = bis(x => Math.tan(PI * x) - PI * x, 1.2, 1.49), XH = bis(x => sinc(x) ** 2 - 0.5, 0.1, 0.9);
    const S74 = lam => lam / (4 * PI) * Math.sqrt(Math.log(10 ** 0.1)), L74 = 4 * PI * S74(1e-6) / Math.sqrt(Math.log(4));
    chapter('mit6661', {slug: 'ps7', title: 'Problem set 7', word: 'problem', url: url('6661_hw07'), topic: 'fields', level: 3, from: FROM, minutes: '15–25 min'}, [
        Q('7.1', {title: 'A rectangular aperture, blocked and unblocked', topic: 'linkbudget', minutes: '20–30 min',
            text: T`A uniformly illuminated rectangular aperture, $D$ along $x$ by $2D$ along $y$, radiates in the $+z$ direction. Take $D = 1$ m and a wavelength of 3 cm (10 GHz). Find (a) its on-axis gain $G_0$ in dBi, the angle from the $z$ axis of the first null (b) in the $x$–$z$ plane and (c) in the $y$–$z$ plane, and (d) the level of the first sidelobes relative to the main beam, in dB (the same in both planes). (e) A square absorber $0.2D \times 0.2D$ now blocks the centre of the aperture: it removes that part of the aperture’s field and absorbs the power that would have left through it. What is the on-axis gain now, in dBi? (f) At a 3 mm wavelength, what $D$ makes the beam’s half-power width in the $x$–$z$ plane 1 arc minute, the largest angular size of Venus seen from Earth?`,
            parts: [bnum(T`(a) $G_0$`, dB(G71), 'dBi'), bnum('(b) First null, x–z plane', Math.asin(0.03) * DEG, '°'), bnum('(c) First null, y–z plane', Math.asin(0.015) * DEG, '°'), bnum('(d) First sidelobe', dB(sinc(XS) ** 2), 'dB'), bnum(T`(e) $G_0'$`, dB(G71 * 0.98 ** 2), 'dBi'), bnum(T`(f) $D$`, 2 * XH * 0.003 / (PI / 180 / 60), 'm')],
            hints: [T`A uniformly illuminated aperture of area $A$ has gain $4\pi A/\lambda^2$. Its pattern along $x$ is $\text{sinc}^2(D\sin\theta/\lambda)$, with $\text{sinc}\,x = \sin(\pi x)/\pi x$.`, T`The first sidelobe of $\text{sinc}^2$ peaks where $\tan\pi x = \pi x$, near $x = 1.43$.`, T`Blocking removes 2% of the area: the on-axis field falls by 2%, and the power radiated also falls by 2% (the absorber takes it), so $G' = G_0(0.98)^2$.`, T`$\text{sinc}^2x = \tfrac12$ at $x = 0.443$, so the half-power width is $0.886\lambda/D$.`],
            steps: [T`(a) $G_0 = \dfrac{4\pi\cdot2D^2}{\lambda^2} = \dfrac{8\pi}{0.03^2} = ${g(G71)}$, or ${g(dB(G71))} dBi.`,
                T`(b) $\sin\theta = \lambda/D = 0.03$: $${g(Math.asin(0.03) * DEG)}^\circ$. (c) $\sin\theta = \lambda/2D$: $${g(Math.asin(0.015) * DEG)}^\circ$; the wider side makes the narrower beam.`,
                T`(d) At $x = ${g(XS)}$, $\text{sinc}^2x = ${g(sinc(XS) ** 2)}$: ${g(dB(sinc(XS) ** 2))} dB in both planes, because both are uniform illuminations; only the angles differ.`,
                T`(e) $G_0' = ${g(G71)}\cdot0.98^2 = ${g(G71 * 0.98 ** 2)}$, or ${g(dB(G71 * 0.98 ** 2))} dBi, ${g(-dB(0.98 ** 2), 2)} dB less. The block also lifts the near sidelobes slightly, since a small blocked square spreads its missing field over a wide angle.`,
                T`(f) 1 arc minute is $${g(PI / 180 / 60 * 1e4)}\times10^{-4}$ rad, so $D = \dfrac{0.886\lambda}{\theta} = \dfrac{0.886\cdot0.003}{${g(PI / 180 / 60 * 1e4)}\times10^{-4}} = ${g(2 * XH * 0.003 / (PI / 180 / 60))}$ m.`],
            changes: T`The course’s solution estimates the beamwidth as $1.3\lambda/D$ and finds 13.4 m; for this uniformly illuminated aperture the half-power width is $0.886\lambda/D$, so 9.14 m. Part (b)’s sketch is asked here as the gain and sidelobe values.`,
            prereq: 'Aperture antennas: gain 4πA/λ² for uniform illumination; the far-field pattern is the Fourier transform of the aperture field.',
            idea: 'An aperture’s pattern is the Fourier transform of its illumination: the long side makes the narrow beam, and uniform illumination gives −13.3 dB sidelobes.',
            verify: () => { const ix = w => simpson(u => sinc(w * u / 0.03) ** 2, -1, 1, 200000), gain = 4 * PI / (ix(1) * ix(2)); // Parseval: the pattern's integral over direction cosines
                let x = 1.01, best = 0; for (; x < 2; x += 1e-5) best = Math.max(best, sinc(x) ** 2);
                const hpw = D => { let s = 0; while (sinc(D * Math.sin(s) / 0.003) ** 2 > 0.5) s += 1e-8; return 2 * s; }, D = bis(d => hpw(d) - PI / 180 / 60, 6, 12, 30);
                return [dB(gain), bis(t => Math.sin(PI * Math.sin(t / DEG) / 0.03), 1, 2.5), bis(t => Math.sin(PI * 2 * Math.sin(t / DEG) / 0.03), 0.5, 1.2), dB(best), dB(4 * PI * (2 - 0.04) ** 2 / (0.03 ** 2 * 2)), D]; }}),
        Q('7.4', {title: 'Mirror roughness and the Ruze loss', minutes: '10–20 min',
            text: T`A 20 cm optical telescope transmits at 0.6 µm toward a geostationary satellite. Its mirror has small rms surface errors $\sigma_0$ on a lateral scale of about 1 cm, which reduce the on-axis gain by the Ruze factor $e^{-(4\pi\sigma_0/\lambda)^2}$. (a) What $\sigma_0$ costs 1 dB of on-axis gain at 0.6 µm? (b) Another telescope loses 1 dB at 1 µm: what is its $\sigma_0$? (c) Taking the shortest useful wavelength as the one where the loss reaches a factor of 4 (6 dB), what is that wavelength for the telescope of (b)?`,
            parts: [bnum(T`(a) $\sigma_0$ at 0.6 µm`, S74(0.6e-6) * 1e9, 'nm'), bnum(T`(b) $\sigma_0$ at 1 µm`, S74(1e-6) * 1e9, 'nm'), bnum('(c) Shortest useful wavelength', L74 * 1e6, 'µm')],
            hints: [T`1 dB is a factor $10^{0.1}$: $(4\pi\sigma_0/\lambda)^2 = \ln10^{0.1} = 0.2303$.`, T`A factor of 4 needs $(4\pi\sigma_0/\lambda)^2 = \ln4 = 1.386$; the loss exponent grows as $1/\lambda^2$.`],
            steps: [T`(a) $\sigma_0 = \dfrac{\lambda}{4\pi}\sqrt{0.2303} = \dfrac{0.6\ \mu\text{m}}{4\pi}\cdot${g(Math.sqrt(Math.log(10 ** 0.1)))} = ${g(S74(0.6e-6) * 1e9)}$ nm, about $\lambda/26$: a demanding mirror.`,
                T`(b) $\sigma_0 = ${g(S74(1e-6) * 1e9)}$ nm.`,
                T`(c) $\lambda = 1\ \mu\text{m}\cdot\sqrt{0.2303/1.386} = ${g(L74 * 1e6)}\ \mu\text{m}$: in the violet, at the edge of the visible.`],
            changes: 'The course’s solution gives 0.34 µm for (c); with its own 1 dB at 1 µm, a factor-of-four loss comes at 0.41 µm. Its part (b), the sidelobe limit, is left out.',
            prereq: T`The Ruze formula: random surface errors $\sigma$ scale the gain by $e^{-(4\pi\sigma/\lambda)^2}$.`,
            idea: 'Surface errors that are harmless at long wavelengths ruin a mirror at short ones, because the loss grows as 1/λ².',
            verify: () => { const loss = (s, l) => -dB(Math.exp(-((4 * PI * s / l) ** 2))), s1 = bis(s => loss(s, 0.6e-6) - 1, 1e-9, 1e-7), s2 = bis(s => loss(s, 1e-6) - 1, 1e-9, 1e-7); return [s1 * 1e9, s2 * 1e9, bis(l => Math.exp(-((4 * PI * s2 / l) ** 2)) - 0.25, 0.2e-6, 1e-6) * 1e6]; }}),
    ]);

    /* ---------------- Problem set 8: decisions and BPSK ---------------- */
    const T81 = 0.5 * Math.log(1 / 3), PE81 = t => 0.75 * Qfn(1 - t) + 0.25 * Qfn(t + 1), X83 = bis(x => Math.log(Qfn(Math.sqrt(2 * x)) / 1e-4), 1, 20);
    chapter('mit6661', {slug: 'ps8', title: 'Problem set 8', word: 'problem', url: url('6661_hw08'), topic: 'infotheory', level: 2, from: FROM, minutes: '10–20 min'}, [
        Q('8.1', {title: 'Where to put the threshold',
            text: T`A binary system sends $+1$ V or $-1$ V, received with additive Gaussian noise of rms value 1 V, and the receiver compares what it receives with a threshold, chosen to make the fewest bit errors. (a) If the two voltages are equally likely, the threshold is 0 V; what is the probability of a bit error? Now $+1$ V is sent three times as often as $-1$ V. Find (b) the best threshold, (c) the probability of error with it, and (d) the probability of error if the receiver kept the 0 V threshold. (e) What is the best threshold if, with the same 3 : 1 odds, the signals are 0 V and $+1$ V instead?`,
            parts: [bnum('(a) Error probability', Qfn(1), ''), bnum('(b) Threshold', T81, 'V'), bnum('(c) Error probability', PE81(T81), ''), bnum('(d) Error probability, 0 V threshold', PE81(0), ''), bnum('(e) Threshold, 0 V and +1 V', 0.5 + Math.log(1 / 3), 'V')],
            hints: [T`With threshold 0, each symbol is mistaken when the noise exceeds 1 V the wrong way: $P_e = Q(1)$, with $Q(x) = \tfrac12\operatorname{erfc}(x/\sqrt2)$.`, T`The best threshold is where the two weighted densities cross: $p_1e^{-(t - s_1)^2/2\sigma^2} = p_0e^{-(t - s_0)^2/2\sigma^2}$, which gives $t = \dfrac{s_0 + s_1}{2} + \dfrac{\sigma^2}{s_1 - s_0}\ln\dfrac{p_0}{p_1}$.`, T`$P_e = p_1Q\!\left(\dfrac{s_1 - t}{\sigma}\right) + p_0Q\!\left(\dfrac{t - s_0}{\sigma}\right)$.`],
            steps: [T`(a) $P_e = Q(1) = ${g(Qfn(1))}$.`,
                T`(b) $t = 0 + \tfrac12\ln\tfrac13 = ${g(T81)}$ V: the threshold moves toward the rarer symbol, so the common one is mistaken less often.`,
                T`(c) $P_e = 0.75Q(${g(1 - T81)}) + 0.25Q(${g(T81 + 1)}) = 0.75\cdot${g(Qfn(1 - T81))} + 0.25\cdot${g(Qfn(T81 + 1))} = ${g(PE81(T81))}$. (d) With 0 V, both errors are $Q(1)$ and $P_e = ${g(PE81(0))}$: moving the threshold saves a fifth of the errors.`,
                T`(e) $t = 0.5 + 1\cdot\ln\tfrac13 = ${g(0.5 + Math.log(1 / 3))}$ V: below both signals’ midpoint and even below 0 V. With signals only 1 V apart in 1 V of noise, the odds outweigh the measurement, and the receiver says “1” unless the sample is strongly negative.`],
            changes: 'Part (c) is added; (d) is asked here for the 0 V threshold with unequal odds.',
            prereq: 'The Gaussian Q function; maximum a posteriori decisions between two signals.',
            idea: 'With unequal odds the best threshold slides toward the rarer signal, by an amount that grows with the noise.',
            verify: () => { const pe = (s0, s1, t) => 0.75 * Qnum((s1 - t)) + 0.25 * Qnum((t - s0)), tb = golden(t => pe(-1, 1, t), -2, 2); return [Qnum(1), tb, pe(-1, 1, tb), pe(-1, 1, 0), golden(t => pe(0, 1, t), -2, 2)]; }}),
        Q('8.3', {title: 'Energy per bit for BPSK', topic: 'modulation', minutes: '10–15 min',
            text: T`A receiver with a noise temperature of 100 K must deliver one bit per second by BPSK with a bit-error probability of $10^{-4}$. With $P_e = Q\big(\sqrt{2E_b/N_0}\big)$ and $N_0 = kT$, find (a) the $E_b/N_0$ needed, in dB, (b) the received power needed, and (c) the received power needed at 1 Mbit/s. Take $k = 1.38\times10^{-23}$ J/K.`,
            parts: [bnum(T`(a) $E_b/N_0$`, dB(X83), 'dB'), bnum('(b) Power at 1 bit/s', X83 * KB * 100 * 1e21, '×10⁻²¹ W'), bnum('(c) Power at 1 Mbit/s', X83 * KB * 100 * 1e6 * 1e15, 'fW')],
            hints: [T`Solve $Q(x) = 10^{-4}$: $x = 3.719$, and $E_b/N_0 = x^2/2$.`, T`$P = E_bR$ with $E_b = (E_b/N_0)\cdot kT$.`],
            steps: [T`(a) $Q(x) = 10^{-4}$ at $x = ${g(Math.sqrt(2 * X83))}$, so $E_b/N_0 = x^2/2 = ${g(X83)}$, or ${g(dB(X83))} dB.`,
                T`(b) $E_b = ${g(X83)}\cdot1.38\times10^{-23}\cdot100 = ${g(X83 * KB * 100 * 1e21)}\times10^{-21}$ J; at 1 bit/s that is ${g(X83 * KB * 100 * 1e21)}×10⁻²¹ W.`,
                T`(c) At $10^6$ bit/s the same energy per bit needs ${g(X83 * KB * 100 * 1e6 * 1e15)} fW. The joules per bit do not depend on the rate; only the power does.`],
            changes: 'The course’s solution reads 9.5 dB from a figure and finds 1.23×10⁻²⁰ J; Q(√(2E_b/N₀)) = 10⁻⁴ needs 8.4 dB, so 9.54×10⁻²¹ J. Part (c) replaces the question of whether the energy depends on the rate.',
            prereq: 'BPSK error probability Q(√(2E_b/N₀)); noise density N₀ = kT.',
            idea: 'A modulation’s quality is its energy per bit: power is just energy per bit times the bit rate.',
            verify: () => { const x = bis(e => Math.log(Qnum(Math.sqrt(2 * e)) / 1e-4), 1, 20); return [dB(x), x * KB * 100 * 1e21, x * KB * 100 * 1e6 * 1e15]; }}),
    ]);

    /* ---------------- Problem set 9: the Shannon limit and a bound on block codes ---------------- */
    const EB = q => (2 ** q - 1) / q, Q1 = bis(q => EB(q) - Math.LN2 * 10 ** 0.1, 1e-6, 5), Q2 = bis(q => EB(q) - Math.LN2 * 10 ** 0.2, 1e-6, 5);
    const binom = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }, cum = t => { let s = 0; for (let i = 0; i <= t; i++) s += binom(24, i); return s; }, tmax = p => { let t = 0; while (cum(t + 1) <= 2 ** p) t++; return t; };
    chapter('mit6661', {slug: 'ps9', title: 'Problem set 9', word: 'problem', url: url('6661_hw09'), topic: 'infotheory', level: 3, from: FROM, minutes: '15–25 min'}, [
        Q('9.1', {title: 'The least energy per bit',
            text: T`Shannon’s capacity theorem, $C = B\log_2(1 + S/N) \ge R$, with $S = RE_b$, $N = N_0B$, $N_0 = kT$ and spectral efficiency $Q = R/B$, sets the least energy per bit for each $Q$. Find (a) the minimum $E_b/kT$, reached as $Q \to 0$, (b) $E_b/kT$ at $Q = 2$ bit/s/Hz, and the largest $Q$ that keeps $E_b$ within (c) 1 dB and (d) 2 dB of the minimum.`,
            parts: [bnum(T`(a) Minimum $E_b/kT$`, Math.LN2, ''), bnum(T`(b) $E_b/kT$ at $Q = 2$`, EB(2), ''), bnum(T`(c) $Q$, within 1 dB`, Q1, 'bit/s/Hz'), bnum(T`(d) $Q$, within 2 dB`, Q2, 'bit/s/Hz')],
            hints: [T`At capacity, $Q = \log_2(1 + QE_b/kT)$, so $E_b/kT = (2^Q - 1)/Q$.`, T`As $Q \to 0$, $2^Q - 1 \approx Q\ln2$.`, T`Solve $(2^Q - 1)/Q = 10^{0.1}\ln2$ numerically for (c), and with $10^{0.2}$ for (d).`],
            steps: [T`$R \le B\log_2\left(1 + \dfrac{RE_b}{kTB}\right)$ gives $\dfrac{E_b}{kT} \ge \dfrac{2^Q - 1}{Q}$.`,
                T`(a) As $Q \to 0$ this falls to $\ln2 = ${g(Math.LN2)}$: one bit needs at least $0.69kT$ joules, about $kT$ (−1.59 dB in $E_b/N_0$). (b) At $Q = 2$, $E_b/kT = 3/2 = ${g(EB(2))}$, ${g(dB(EB(2) / Math.LN2))} dB above the minimum.`,
                T`(c) $(2^Q - 1)/Q = ${g(Math.LN2 * 10 ** 0.1)}$ at $Q = ${g(Q1)}$; (d) $${g(Math.LN2 * 10 ** 0.2)}$ at $Q = ${g(Q2)}$. Below about 0.6 bit/s/Hz, spending more bandwidth buys almost no energy.`],
            changes: 'Problem 9.1 asks to show that E_b ≅ kT and for the range of Q; here the exact minimum, ln 2·kT, and the limits of Q are asked as values.',
            prereq: 'Shannon capacity C = B log₂(1 + S/N); E_b/N₀ and spectral efficiency.',
            idea: 'There is a floor of ln 2 · kT joules per bit, and it is approached only by spending bandwidth freely.',
            verify: () => { const f = q => (Math.exp(q * Math.LN2) - 1) / q; let q1 = 0, q2 = 0; for (let q = 1e-4; q < 3; q += 1e-5) { if (f(q) <= f(1e-9) * 10 ** 0.1) q1 = q; if (f(q) <= f(1e-9) * 10 ** 0.2) q2 = q; } return [f(1e-9), f(2), q1, q2]; }}),
        Q('9.2', {title: 'How many errors can 12 parity bits fix?', level: 2, minutes: '10–15 min',
            text: T`A block code uses 24-bit blocks, up to half of them parity bits. Each of the $2^{p}$ patterns of $p$ parity checks (syndromes) can name at most one error pattern, so a code that corrects up to $t$ errors needs $\sum_{i=0}^{t}\binom{24}{i} \le 2^{p}$. Find (a) the number of error patterns of at most 3 errors in 24 bits, counting the pattern with no error, (b) the largest $t$ allowed with 12 parity bits and (c) the largest $t$ with 10 parity bits.`,
            parts: [bnum('(a) Patterns', cum(3), ''), bnum('(b) t, 12 parity bits', tmax(12), ''), bnum('(c) t, 10 parity bits', tmax(10), '')],
            hints: [T`$\binom{24}{1} = 24$, $\binom{24}{2} = 276$, $\binom{24}{3} = 2024$, $\binom{24}{4} = 10626$.`, T`$2^{12} = 4096$ and $2^{10} = 1024$.`],
            steps: [T`(a) $1 + 24 + 276 + 2024 = ${g(cum(3), 5)}$.`,
                T`(b) $2325 \le 4096$ but adding the 10,626 four-error patterns gives 12,951 > 4096: at most $t = 3$. The extended Golay code (24, 12) reaches this bound: it corrects every triple error.`,
                T`(c) With 1024 syndromes: $1 + 24 + 276 = 301 \le 1024$ but $2325 > 1024$, so $t = 2$.`],
            changes: 'Part (c) is added.',
            prereq: 'Block codes, parity checks and syndromes; the Hamming (sphere-packing) bound.',
            idea: 'A code can correct only as many error patterns as it has distinct syndromes to name them.',
            verify: () => { const row = [1]; for (let n = 1; n <= 24; n++) { for (let k = n; k > 0; k--) row[k] = (row[k] || 0) + row[k - 1]; } const c = t => row.slice(0, t + 1).reduce((s, v) => s + v, 0), tm = p => { let t = 0; while (c(t + 1) <= 2 ** p) t++; return t; }; return [c(3), tm(12), tm(10)]; }}),
    ]);

    /* ---------------- Problem set 10: aperture synthesis of a star ---------------- */
    chapter('mit6661', {slug: 'ps10', title: 'Problem set 10', word: 'problem', url: url('6661_hw10'), topic: 'sensors', level: 4, from: FROM, minutes: '25–40 min'}, [
        Q('10.4', {title: 'Imaging around a star by aperture synthesis',
            text: T`A pair of telescopes is used for aperture synthesis at a wavelength of 1 µm to image the region within $0.5\times10^{-6}$ rad (0.1 arc second) of a nearby star, finely enough to detect sinusoidal intensity variations of period $10^{-8}$ rad across the sky. Several other stars lie about $5\times10^{-6}$ rad (1 arc second) away, and nothing else lies outside the region of interest. Find (a) the smallest diameter of uniformly illuminated telescopes that puts those other stars beyond the first null of each telescope’s beam, (b) the largest separation needed between the two telescopes, (c) the largest spacing between the measured separations (baselines) that keeps the region of interest from aliasing onto itself, and (d) the number of distinct baselines (measurements of fringe magnitude and phase) needed for a complete two-dimensional image, using the symmetry of the correlation function to fill in half of the plane.`,
            parts: [bnum('(a) Telescope diameter', 0.2, 'm'), bnum('(b) Largest separation', 100, 'm'), bnum('(c) Baseline spacing', 1, 'm'), bnum('(d) Baselines', 20000, '')],
            hints: [T`A telescope of diameter $D$ has its first null near $\lambda/D$.`, T`Two telescopes a distance $L$ apart measure the sky’s brightness at one angular frequency, $L/\lambda$ cycles per radian: fringes of period $\lambda/L$.`, T`Samples of the correlation spaced $X$ apart make the image repeat every $\lambda/X$ radians; the repeat must exceed the region’s full width, $10^{-6}$ rad.`, T`The samples fill a square from $-L$ to $L$ in both directions at spacing $X$: $(2L/X)^2$ points, half of them given by symmetry.`],
            steps: [T`(a) $\lambda/D = 5\times10^{-6}$ gives $D = 10^{-6}/5\times10^{-6} = 0.2$ m. Smaller telescopes would let the other stars’ light alias into the map.`,
                T`(b) Fringes of period $10^{-8}$ rad need $L = \lambda/10^{-8} = 100$ m.`,
                T`(c) $\lambda/X \ge 10^{-6}$ rad gives $X \le 1$ m.`,
                T`(d) $(2L/X)^2/2 = 2(100/1)^2 = 20{,}000$ baselines: a great many, which is why such arrays use many telescopes at once and the Earth’s rotation to sweep their baselines.`],
            changes: 'The course’s solution takes the full width 2L/λ of the field correlation as the highest angular frequency and finds L = 50 m; a baseline L measures the angular frequency L/λ, so a period of 10⁻⁸ rad needs L = 100 m, and its count 2(L/X)² becomes 20,000 rather than 5,000. Its part (d), the number of telescopes, is left out.',
            prereq: 'Interferometry: a baseline measures one spatial frequency of the sky; sampling and aliasing in two dimensions.',
            idea: 'Aperture synthesis trades one huge telescope for many measurements: the baselines set the resolution, their spacing sets the field of view.',
            verify: () => { const lam = 1e-6, D = bis(d => lam / d - 5e-6, 0.01, 10), L = bis(l => lam / l - 1e-8, 1, 1000), X = bis(x => lam / x - 1e-6, 0.01, 10); let n = 0; const m = Math.round(L / X); for (let i = 0; i < m; i++) for (let j = -m; j < m; j++) n++; return [D, L, X, n]; }}), // X-by-X cells over half of the square from −L to L
    ]);

    /* ---------------- Problem set 11: coherence ---------------- */
    const B112 = C0 / 0.5e-6 - C0 / 0.6e-6, U112 = bis(u => sinc(u) - 0.5, 0.1, 0.99), U113 = bis(u => sinc(u) ** 2 - 0.5, 0.1, 0.99);
    chapter('mit6661', {slug: 'ps11', title: 'Problem set 11', word: 'problem', url: url('6661_hw11'), topic: 'signals', level: 3, from: FROM, minutes: '15–25 min'}, [
        Q('11.2', {title: 'How equal must the optical paths be?',
            text: T`An optical interferometer works over the visible band 0.5–0.6 µm, and the target radiates as white noise (a flat power spectrum in frequency) over that band. The fringe visibility falls as the two optical paths differ by $d$, following the magnitude of the field’s normalized autocorrelation at delay $d/c$. Find (a) the optical bandwidth $B$, (b) the largest path difference $d$ that keeps the fringe visibility at least half its maximum, and (c) the path difference at which the fringes first vanish. Take $c = 3\times10^8$ m/s.`,
            parts: [bnum(T`(a) $B$`, B112 / 1e14, '×10¹⁴ Hz'), bnum(T`(b) $d$ for half visibility`, U112 * C0 / B112 * 1e6, 'µm'), bnum(T`(c) $d$ at the first zero`, C0 / B112 * 1e6, 'µm')],
            hints: [T`A flat spectrum $B$ wide has an autocorrelation whose magnitude is $|\text{sinc}(B\tau)| = \left|\dfrac{\sin\pi B\tau}{\pi B\tau}\right|$.`, T`$\text{sinc}\,u = 0.5$ at $u = 0.603$.`],
            steps: [T`(a) $B = \dfrac{c}{0.5\ \mu\text{m}} - \dfrac{c}{0.6\ \mu\text{m}} = (6 - 5)\times10^{14} = ${g(B112 / 1e14)}\times10^{14}$ Hz.`,
                T`(b) $|\text{sinc}(Bd/c)| \ge \tfrac12$ while $Bd/c \le ${g(U112)}$: $d \le ${g(U112)}\cdot\dfrac{3\times10^8}{10^{14}} = ${g(U112 * C0 / B112 * 1e6)}\ \mu\text{m}$.`,
                T`(c) The fringes vanish at $Bd/c = 1$: $d = c/B = ${g(C0 / B112 * 1e6)}\ \mu\text{m}$, about five wavelengths. White-light interferometers must match their paths to within a micrometre or so.`],
            changes: 'The course’s solution takes the half-power point of the autocorrelation, approximated as τ = 1/3B, and finds d ≈ 1 µm; the visibility follows the autocorrelation’s magnitude, which falls to half at 1.81 µm. Parts (a) and (c) are added.',
            prereq: 'The Wiener–Khinchin theorem: a power spectrum and its autocorrelation are a Fourier pair; fringe visibility.',
            idea: 'The wider the band, the shorter the coherence length: white light forms fringes only within a few wavelengths of equal paths.',
            verify: () => { const f1 = C0 / 0.6e-6, f2 = C0 / 0.5e-6, vis = d => { const tau = d / C0, re = simpson(f => Math.cos(2 * PI * f * tau), f1, f2, 2000), im = simpson(f => Math.sin(2 * PI * f * tau), f1, f2, 2000); return Math.hypot(re, im) / (f2 - f1); };
                return [(f2 - f1) / 1e14, bis(d => vis(d) - 0.5, 0.5e-6, 2.5e-6) * 1e6, golden(vis, 2e-6, 4e-6) * 1e6]; }}),
        Q('11.3', {title: 'Correlating X-rays from a tiny source', topic: 'sensors', figs: ['xray'],
            text: T`An X-ray source for lithography is a hot square spot 100 nm on a side, radiating thermally at 0.5 nm. Two very small X-ray detectors 1 m from it, separated by $(x, y)$ in a plane facing the source, measure the fluctuations of the X-ray power from 0 to 100 MHz, and their outputs are correlated, as in a Hanbury Brown–Twiss interferometer. The correlation is proportional to the squared magnitude of the field correlation, which by the van Cittert–Zernike theorem is the Fourier transform of the source’s brightness across the sky. Find (a) the angular size of the source seen from the detectors, (b) the separation along $x$ at which the correlation first falls to zero, and (c) the separation along $x$ at which it has fallen to half its peak.`,
            parts: [bnum('(a) Angular size', 1, '×10⁻⁷ rad'), bnum('(b) First zero', 0.5e-9 / 1e-7 * 1e3, 'mm'), bnum('(c) Half of the peak', U113 * 0.5e-9 / 1e-7 * 1e3, 'mm')],
            hints: [T`A uniform square of angular width $\theta$ gives a field correlation $\text{sinc}(x\theta/\lambda)$ along $x$.`, T`The intensity correlation goes as $\text{sinc}^2(x\theta/\lambda)$; it halves where $\text{sinc}\,u = 1/\sqrt2$, at $u = 0.443$.`],
            steps: [T`(a) $\theta = 100\ \text{nm}/1\ \text{m} = 10^{-7}$ rad.`,
                T`(b) $x = \lambda/\theta = 0.5\times10^{-9}/10^{-7} = ${g(0.5e-9 / 1e-7 * 1e3)}$ mm: the correlation is a two-dimensional $\text{sinc}^2$ with zeros every 5 mm along $x$ and $y$.`,
                T`(c) $x = ${g(U113)}\cdot5\ \text{mm} = ${g(U113 * 5)}$ mm. Within a few millimetres the X-rays are coherent: a lens smaller than that sees one coherent wavefront.`],
            changes: 'Problem 11.3 asks for a dimensioned sketch of the correlation; here its scale is asked as values.',
            prereq: 'The van Cittert–Zernike theorem; intensity interferometry (Hanbury Brown–Twiss).',
            idea: 'Even a thermal source is spatially coherent over a patch whose size is the wavelength divided by the source’s angular size.',
            verify: () => { const th = 1e-7 / 1, lam = 0.5e-9, corr = x => { const re = simpson(s => Math.cos(2 * PI * x * s / lam), -th / 2, th / 2, 400) / th, im = simpson(s => Math.sin(2 * PI * x * s / lam), -th / 2, th / 2, 400) / th; return re * re + im * im; };
                return [100e-9 / 1 * 1e7, bis(x => simpson(s => Math.cos(2 * PI * x * s / lam), -th / 2, th / 2, 400), 3e-3, 7e-3) * 1e3, bis(x => corr(x) - 0.5, 1e-4, 4e-3) * 1e3]; }}),
    ]);

    /* ---------------- Problem set 12: radar ---------------- */
    const C121 = 640 * KB * 600 * 0.03 ** 2 * 1e4 ** 4 / (1e3 * PI * 0.65 ** 2 * 1e-4), D121 = B => (C121 * B) ** 0.25, TAU = 40 / C0;
    const DR = Math.hypot(1e4, 500) - 1e4;
    chapter('mit6661', {slug: 'ps12', title: 'Problem set 12', word: 'problem', url: url('6661_hw12'), topic: 'sensors', level: 3, from: FROM, minutes: '15–30 min'}, [
        Q('12.1', {title: 'A radar to track locusts', topic: 'linkbudget', level: 4, minutes: '25–40 min',
            text: T`A 10 GHz pulsed radar of 1 kW peak power is to track single locusts across the desert about 10 km away; a locust’s radar cross-section is 1 cm². The same circular dish transmits and receives, with aperture efficiency 0.65, so its effective area is $0.65\pi D^2/4$ and its gain $0.65(\pi D/\lambda)^2$. The receiver’s $T_R + T_A = 600$ K, and the SNR must exceed 10 dB against noise $kTB$, with $B$ the pulse bandwidth. (a) What dish diameter $D$ is needed if $B = 1$ MHz? What pulse length would measure (b) a swarm’s range within about ±10 m, taking the range resolution as $c\tau/2 = 20$ m, and (c) its radial velocity within ±1 m/s from one pulse, taking the Doppler resolution $1/2T$ equal to the shift $2f_0\Delta v/c$? (d) To do both at once, the radar sends a pulse $T$ long swept over the bandwidth $B = 1/\tau$ of (b). What $D$ does that bandwidth need? Take $k = 1.38\times10^{-23}$ J/K and $c = 3\times10^8$ m/s.`,
            parts: [bnum(T`(a) $D$ at 1 MHz`, D121(1e6), 'm'), bnum(T`(b) $\tau$ for range`, TAU * 1e9, 'ns'), bnum(T`(c) $T$ for velocity`, C0 / (4 * 1e10) * 1e3, 'ms'), bnum(T`(d) $D$ for the swept pulse`, D121(1 / TAU), 'm')],
            hints: [T`The radar equation: $P_r = \dfrac{P_tG}{4\pi r^2}\cdot\dfrac{\sigma}{4\pi r^2}\cdot A_e$. With the given $G$ and $A_e$ it becomes $P_r = \dfrac{P_t\eta^2\pi\sigma D^4}{64\lambda^2r^4}$.`, T`Set $P_r = 10kTB$ and solve for $D$: $D^4 \propto B$.`, T`(c) $\dfrac{1}{2T} = \dfrac{2f_0\Delta v}{c}$ gives $T = \dfrac{c}{4f_0\Delta v}$.`],
            steps: [T`$D^4 = \dfrac{640kTB\lambda^2r^4}{P_t\pi\eta^2\sigma} = ${g(C121 * 1e4)}\times10^{-4}B$, so $D = ${g(C121 ** 0.25)}B^{1/4}$ m with $B$ in hertz.`,
                T`(a) $B = 10^6$: $D = ${g(D121(1e6))}$ m.`,
                T`(b) $c\tau/2 = 20$ m gives $\tau = 40/c = ${g(TAU * 1e9)}$ ns. (c) $T = \dfrac{3\times10^8}{4\cdot10^{10}\cdot1} = ${g(C0 / 4e10 * 1e3)}$ ms. A plain pulse cannot be both: the two lengths differ by a factor of ${g(C0 / 4e10 / TAU, 2)}.`,
                T`(d) A swept (chirped) pulse ${g(C0 / 4e10 * 1e3)} ms long with $B = 1/\tau = ${g(1 / TAU / 1e6)}$ MHz has both resolutions; the noise grows with $B$, so $D = ${g(C121 ** 0.25)}(${g(1 / TAU)})^{1/4} = ${g(D121(1 / TAU))}$ m.`],
            changes: 'The course’s solution rounds the coefficient to D = 0.14B^{1/4} and finds 7.33 m in (d); unrounded it is 0.1377, giving 7.21 m. The design discussions of parts (b), (c) and (f) are left out.',
            prereq: 'The radar equation; range resolution cτ/2; Doppler shift 2f₀v/c; pulse compression.',
            idea: 'A long swept pulse gives a radar both fine range (from its bandwidth) and fine velocity (from its length); the bandwidth then sets the noise.',
            verify: () => { const snr = (D, B) => { const lam = C0 / 1e10, G = 0.65 * (PI * D / lam) ** 2, Ae = 0.65 * PI * D * D / 4, pr = 1e3 * G / (4 * PI * 1e8) * 1e-4 / (4 * PI * 1e8) * Ae; return dB(pr / (KB * 600 * B)); };
                const tau = bis(t => C0 * t / 2 - 20, 1e-9, 1e-6), T = bis(t => 1 / (2 * t) - 2 * 1e10 * 1 / C0, 1e-4, 1); return [bis(D => snr(D, 1e6) - 10, 0.1, 50), tau * 1e9, T * 1e3, bis(D => snr(D, 1 / tau) - 10, 0.1, 50)]; }}),
        Q('12.2', {title: 'Imaging jetliners overhead',
            text: T`An inverse synthetic-aperture radar uses one fixed 10 m dish looking straight up at a 10 cm wavelength, imaging jetliners flying overhead at about 10 km. Find (a) its lateral resolution $\lambda R/D$ at 10 km in normal (not ISAR) mode and (b) the pulse length that gives 1 m range resolution ($c\tau/2$). (c) If the jetliners always fly between 8 and 12 km, what is the highest pulse repetition frequency that avoids ambiguous echoes? (d) To sharpen the image along the flight path, the dish tracks a jetliner along 1 km of its path, centred overhead, at 10 km altitude. By how much does the range to the aircraft grow from overhead to the end of that track, and (e) what difference in round-trip delay does that make?`,
            parts: [bnum('(a) Lateral resolution', 0.1 * 1e4 / 10, 'm'), bnum(T`(b) $\tau$`, 2 / C0 * 1e9, 'ns'), bnum('(c) Highest PRF', C0 / 8000 / 1e3, 'kHz'), bnum('(d) Range growth', DR, 'm'), bnum('(e) Delay difference', 2 * DR / C0 * 1e9, 'ns')],
            printed: [100, 6.67, 37.5, 12.5, 83.3],
            hints: [T`An echo from 12 km must arrive before the next pulse’s echoes from 8 km begin: the pulse period must exceed the round trip across the 4 km slab, $2\cdot4000/c$.`, T`At the end of the track the aircraft is 500 m from overhead: $R = \sqrt{10^2 + 0.5^2}$ km.`],
            steps: [T`(a) $\lambda R/D = 0.1\cdot10^4/10 = 100$ m. (b) $\tau = 2\cdot1/c = ${g(2 / C0 * 1e9)}$ ns, a bandwidth of about 150 MHz.`,
                T`(c) $T \ge 8000/c = ${g(8000 / C0 * 1e6)}\ \mu\text{s}$, so the PRF is at most ${g(C0 / 8000 / 1e3)} kHz.`,
                T`(d) $\sqrt{10^8 + 500^2} - 10^4 = ${g(DR)}$ m. (e) The round trip changes by $2\cdot${g(DR)}/c = ${g(2 * DR / C0 * 1e9)}$ ns, many times the 6.7 ns pulse: the processing must shift each echo in delay before combining them.`],
            changes: 'Parts (c) and (g), the ISAR resolution and the speckle of averaged images, are left out; the course’s part (f), delay compensation, is asked here as (d) and (e).',
            prereq: 'Antenna beamwidth λ/D; range resolution cτ/2; pulse repetition and range ambiguity.',
            idea: 'A synthetic aperture sharpens the image along the track, but only if the changing range is tracked to a fraction of the pulse length.',
            verify: () => { const path = x => 1e4 / Math.cos(Math.atan(x / 1e4)); return [bis(L => L / 1e4 - 0.1 / 10, 1, 1000), bis(t => C0 * t / 2 - 1, 1e-10, 1e-7) * 1e9, 1 / bis(T => C0 * T / 2 - 4000, 1e-6, 1e-3) / 1e3, path(500) - path(0), 2 * (path(500) - path(0)) / C0 * 1e9]; }}),
        Q('12.3', {title: 'Nulls of real and synthesized beams', minutes: '10–15 min',
            text: T`A uniformly illuminated square aperture antenna 10 m on a side works at a 1 cm wavelength. (a) At what angle off axis is the first null of its beam? (b) The antenna maps the sky, and the map’s high spatial frequencies are then boosted to give the principal solution: a map whose spatial-frequency content is flat out to the largest frequency the aperture measures. For an unresolved point source, at what angle off axis is the first null of the restored image? (c) If instead two small antennas inside the same 10 m square make an aperture-synthesis map, using every separation up to 10 m along each side, where is the first null of the synthesized image of a point source?`,
            parts: [bnum('(a) First null of the beam', 1, 'mrad'), bnum('(b) First null, restored image', 0.5, 'mrad'), bnum('(c) First null, synthesized image', 0.5, 'mrad')],
            hints: [T`The beam of a uniform aperture $D$ wide is $\text{sinc}(D\theta/\lambda)$.`, T`The beam’s power pattern is the Fourier transform of the aperture’s autocorrelation, which spans separations from $-D$ to $+D$: spatial frequencies up to $D/\lambda$.`, T`A flat spectrum from $-D/\lambda$ to $D/\lambda$ transforms to $\text{sinc}(2D\theta/\lambda)$.`],
            steps: [T`(a) $\theta = \lambda/D = 0.01/10 = 1$ mrad.`,
                T`(b) Flattening the measured spatial frequencies out to $\pm D/\lambda$ gives $\text{sinc}(2D\theta/\lambda)$: its first null is at $\lambda/2D = 0.5$ mrad, twice as sharp as the raw beam.`,
                T`(c) Separations up to 10 m each way give the same span of spatial frequencies, so the same 0.5 mrad: both are limited by the largest spacing, 10 m.`],
            prereq: 'The aperture’s pattern and its spatial-frequency coverage; aperture synthesis.',
            idea: 'What limits resolution is the largest spacing measured, whether by one filled aperture or by two small antennas moved around.',
            verify: () => { const lam = 0.01, D = 10, beam = th => simpson(x => Math.cos(2 * PI * x * th / lam), -D / 2, D / 2, 400), rest = th => simpson(u => Math.cos(2 * PI * u * th), -D / lam, D / lam, 2000);
                let bmax = 0; for (let i = -10; i <= 10; i++) for (let j = -10; j <= 10; j++) bmax = Math.max(bmax, Math.hypot(i, 0)); const syn = th => simpson(u => Math.cos(2 * PI * u * th), -bmax / lam, bmax / lam, 2000);
                return [bis(beam, 0.5e-3, 1.5e-3) * 1e3, bis(rest, 0.3e-3, 0.7e-3) * 1e3, bis(syn, 0.3e-3, 0.7e-3) * 1e3]; }}),
    ]);

    /* ---------------- Problem set 13: dispersion in the ionosphere ---------------- */
    const VG = f => Math.sqrt(1 - (20e6 / f) ** 2), L132 = 1e-6 * C0 / (1 / VG(30e6) - 1 / VG(31e6));
    chapter('mit6661', {slug: 'ps13', title: 'Problem set 13', word: 'problem', url: url('6661_hw13'), topic: 'fields', level: 3, from: FROM, minutes: '15–20 min'}, [
        Q('13.2', {title: 'How far through the ionosphere?',
            text: T`A system sends packets 1 ms long holding 1000 bits through the ionosphere, where the plasma frequency is 20 MHz, on a carrier of 30 MHz. In a plasma the group velocity is $v_g = c\sqrt{1 - (f_p/f)^2}$. Each bit lasts 1 µs, so the signal spans about 1 MHz, and the bit stream becomes badly distorted once components 1 MHz apart (30 and 31 MHz) arrive more than 1 µs apart. Find (a) $v_g/c$ at 30 MHz, (b) $v_g/c$ at 31 MHz, and (c) the longest path $L$ before the distortion becomes severe. Take $c = 3\times10^8$ m/s.`,
            parts: [bnum(T`(a) $v_g/c$ at 30 MHz`, VG(30e6), ''), bnum(T`(b) $v_g/c$ at 31 MHz`, VG(31e6), ''), bnum(T`(c) $L$`, L132 / 1e3, 'km')],
            printed: [0.75, 0.769, 9.1],
            hints: [T`The arrival times are $L/v_g$; set $L\left(\dfrac{1}{v_{g,30}} - \dfrac{1}{v_{g,31}}\right) = 1\ \mu\text{s}$.`],
            steps: [T`(a) $v_g/c = \sqrt{1 - 4/9} = ${g(VG(30e6))}$. (b) $\sqrt{1 - (20/31)^2} = ${g(VG(31e6))}$.`,
                T`(c) $L = \dfrac{10^{-6}\cdot3\times10^8}{1/${g(VG(30e6))} - 1/${g(VG(31e6))}} = \dfrac{300}{${g(1 / VG(30e6) - 1 / VG(31e6))}} = ${g(L132 / 1e3)}$ km.`,
                T`The ionosphere is hundreds of kilometres thick, so a 30 MHz carrier cannot carry a megabit per second through it; satellite links use gigahertz carriers, far above the plasma frequency, where $v_g$ hardly varies.`],
            changes: 'The course’s solution rounds v_g/c to 0.75 and 0.769 and L to 9.1 km.',
            prereq: 'Waves in a plasma: the dispersion relation ω² = ω_p² + c²k²; group velocity.',
            idea: 'Near the plasma frequency the group velocity changes quickly with frequency, so a fast bit stream smears out over a short path.',
            verify: () => { const wp = 2 * PI * 20e6, kk = w => Math.sqrt(w * w - wp * wp) / C0, vg = f => { const w = 2 * PI * f, h = w * 1e-6; return 2 * h / (kk(w + h) - kk(w - h)) / C0; };
                const a = vg(30e6), b = vg(31e6); return [a, b, bis(L => L / (a * C0) - L / (b * C0) - 1e-6, 100, 1e6) / 1e3]; }}),
    ]);
}
