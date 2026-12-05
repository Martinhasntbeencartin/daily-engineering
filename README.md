# Daily Engineer

A static web app with a new electrical engineering problem every day, in the spirit of dailyintegral.com.

- **Easy to find your way:** thin white lines on black with one red accent, plain words and familiar patterns.
  - **Tabs:** Menu, Archive and Progress sit in the top bar, with the coin balance and a Help button. On phones they become a bottom tab bar.
  - **Main menu (`#/`):**
    - Today at a glance: disciplines done (with a progress bar), coins and best current streak.
    - A three-step explanation on the first visit, which "Got it" dismisses for good.
    - Four category tiles, **Circuits & electronics**, **Signals & control**, **Power & electromagnetics** and **Communications & RF**, each listing its disciplines, how many are done today and its best streak.
    - **Continue** (your last problem), **Archive**, **Progress** and **How it works**.
    - Arrow keys move through the menu; Enter opens.
  - **Category pages (`#/circuits-electronics`, `#/signals-control`, `#/power-em`, `#/comms`):** a breadcrumb back to the menu, a switch between the four categories, and a card per discipline. Each card shows its name, a description, a plain status ("Done today · 3-day streak", "Solve today to keep your 5-day streak"), the four level buttons, and a button that says what clicking does ("Start level 1 →"). The card opens the level you last used there.
  - **Problems:**
    - A breadcrumb ("← Electrical / Circuit analysis") with the discipline's streak status.
    - Labelled level tabs ("Level 2 · Advanced · 30–50 min", "✓ Solved").
    - The problem, with the answer panel beside it ("Your answer", "4 attempts left"); it stays in view on wide screens.
    - Right under **Check answer**: **Show a hint**, which opens the hint in place, and **Reveal solution**.
    - Once you finish, the panel offers the next level and the next discipline not yet done today.
    - **A whiteboard for your working** under the problem (`js/board.js`). Open it with the button or <kbd>W</kbd>.
      - Tools: select, pen, line, arrow, box, ellipse, text and eraser, five chalk colours, three sizes, undo and redo, clear (also undoable), **More room** to extend the board downwards, **Save image** (PNG), **Full screen**, which shows the problem text and fills the window, **Paper** and **Tour**.
      - Shapes: drag to draw; hold <kbd>Shift</kbd> for 45° lines, squares and circles.
      - Text: click or tap where it goes (on existing text, to edit it); <kbd>Enter</kbd> finishes, <kbd>Shift</kbd>+<kbd>Enter</kbd> adds a line, <kbd>Esc</kbd> cancels. Quick symbols as you type: `\omega` → ω (also the other Greek letters, `\sqrt`, `\deg`, `\pm`, `\approx`, `\to`, …), `x^2` → x², `R_1` → R₁. A colour or size chosen while typing applies to the text. On a phone, text is at least 16 px on screen.
      - Eraser (<kbd>E</kbd>): drag over anything to rub it out; every pen stroke, shape or text it touches goes whole (a tap removes one item). The path is checked at short steps, so a quick swipe misses nothing; what it has touched fades while the pointer is down and goes, as one undo step, when it is let go. Its reach is about 10 px (16 px for a finger, shown by a ring). Marks left by the earlier pixel eraser on older boards still draw.
      - Select (<kbd>V</kbd>): click or tap a pen stroke, shape or text, then drag to move it (it stays on the board). Drag a **handle** to resize it: the corners scale it from the opposite corner (text and pen strokes keep their proportions; boxes and ellipses do with <kbd>Shift</kbd>), and a line or arrow has a handle on each end (<kbd>Shift</kbd> snaps to 45°). Nothing flips or shrinks below a minimum, and handles are larger on touch screens. <kbd>Delete</kbd> or the × button removes it, the arrow keys nudge it (<kbd>Shift</kbd> for bigger steps; a run of nudges is one undo step), a colour or size restyles it, and <kbd>Esc</kbd> lets go. Every move is undoable. A moved item comes to the front.
      - Several at once: drag across empty board to draw a selection box (it takes what lies wholly inside, and can start inside an empty box), <kbd>Shift</kbd>-click to add or remove items, or <kbd>Ctrl</kbd>+<kbd>A</kbd> to select everything. The group moves, nudges, resizes (from the group's corners; in proportion when it holds text or pen strokes), restyles and deletes together, each as one undo step, and each item shows a dotted outline. Clicking one of several without dragging selects just that one; undoing a delete selects what came back.
      - Stacking: **Bring to front** and **Send to back** in the bar above a selection, or <kbd>]</kbd> and <kbd>[</kbd>, move the selection on top of or behind everything else, keeping its own order, as one undo step; a button is greyed out when the selection is already there. (Not <kbd>Ctrl</kbd>/<kbd>⌘</kbd>+<kbd>Shift</kbd>+bracket, which switches tabs on a Mac.)
      - Editing text: double-click or double-tap text with Select (or click it with the Text tool, or press <kbd>Enter</kbd> with it selected) to edit it in place, with its colour and size; the original hides while the box is open. <kbd>Enter</kbd> keeps the edit as one undo step in the same place in the stack, <kbd>Esc</kbd> cancels, and emptying it deletes it. A colour or size chosen while editing applies. On a phone the box shows the text at 16 px or more so iOS does not zoom.
      - Copy, cut, paste and duplicate: <kbd>Ctrl</kbd>+<kbd>C</kbd>, <kbd>Ctrl</kbd>+<kbd>X</kbd>, <kbd>Ctrl</kbd>+<kbd>V</kbd> and <kbd>Ctrl</kbd>+<kbd>D</kbd> (<kbd>⌘</kbd> on a Mac), or the Copy and Duplicate buttons above a selection and **Paste** in the toolbar. The clipboard is kept in this browser, so working copied on one problem pastes onto another, even in another tab. A paste lands centred on the mouse when it is over the board; otherwise just below and right of the original (a step further each time; in place after a cut or on another problem), moved into view if it would land off screen. Pasted and duplicated items arrive selected, ready to drag, each paste one undo step. With page text selected, <kbd>Ctrl</kbd>+<kbd>C</kbd> copies the text as usual.
      - Paper: the **Paper** button switches the drawing area from the dark chalkboard to off-white paper with a faint grid (the tools stay dark). Every item keeps its ink, and each ink has a paper colour: chalk becomes near-black, yellow becomes amber, and red, green and blue deepen, all at least 4.5:1 on the paper. Swatches, the text box, the eraser's cursor and ring, and **Save image** follow the look, and the choice is remembered for every board in this browser.
      - Tour: the first time the board is opened on request (button or <kbd>W</kbd>), a five-step tour points at the board, the drawing tools, Select, the eraser and full screen, highlighting each; Back, Next or the arrow keys step through it, Skip or <kbd>Esc</kbd> ends it, and the board stays usable. It is remembered in this browser; the **Tour** button shows it again and carries a dot until it has been seen (so people whose board opens by itself are not interrupted). Keyboard hints are left out on touch screens.
      - Input: a mouse, a pen or one finger draws; two fingers scroll. Once a pen has touched the board, fingers only scroll, so a resting palm leaves no marks.
      - Saving: each problem keeps its own board in this browser, stored as vectors (the 40 most recent boards), so it redraws sharply at any size. The board stays open from one problem to the next once you have opened it.
  - **Archive** is its own tab: a coin summary, a discipline picker, then today and the last 30 days with unlock buttons.
  - **Shortcuts** (when not typing in an answer box; listed under Help):
    - <kbd>1</kbd>–<kbd>4</kbd> switch level.
    - <kbd>H</kbd> shows a hint.
    - <kbd>W</kbd> opens or hides the whiteboard; with it open, <kbd>V</kbd> select, <kbd>P</kbd> pen, <kbd>L</kbd> line, <kbd>A</kbd> arrow, <kbd>R</kbd> box, <kbd>O</kbd> ellipse, <kbd>T</kbd> text, <kbd>E</kbd> eraser, <kbd>Ctrl</kbd>+<kbd>Z</kbd> undo, <kbd>Ctrl</kbd>+<kbd>Shift</kbd>+<kbd>Z</kbd> redo, <kbd>Ctrl</kbd>+<kbd>V</kbd> pastes; with Select <kbd>Ctrl</kbd>+<kbd>A</kbd> selects everything and <kbd>Ctrl</kbd>+<kbd>C</kbd>, <kbd>X</kbd> and <kbd>D</kbd> copy, cut and duplicate the selection, <kbd>]</kbd> and <kbd>[</kbd> bring it to the front or send it to the back, and <kbd>Esc</kbd> lets go of a selection, then leaves full screen.
    - <kbd>Enter</kbd> jumps to the answer box.
    - <kbd>Esc</kbd> goes back: problem, then category, then menu.
  - **Addresses:** every screen has one (`#/`, `#/circuits-electronics`, `#/comms`, `#/circuits/level-2`, `#/circuits/level-2/2026-11-20`, `#/archive`, `#/circuits/archive`, `#/progress`; a bare `#/circuits` opens its remembered level). The browser's Back button works, and links can be shared or bookmarked.
- **Streaks, coins and a locked archive.**
  - **Streaks per discipline:** solving any one level of a discipline counts it as done for the day and keeps that discipline's streak alive. Each discipline has its own streak, which stays alive through yesterday until midnight.
  - **Coin rewards:** streak milestones pay coins once per streak: 3 days +10, 7 +20, 10 +30, 15 +50, 1 month (30 days) +100, 2 months +200, 6 months +500, 1 year +1000. A broken streak can earn them again. Rewards are paid when you solve, or on the next visit for streaks reached earlier, and announced in a pop-up.
  - **Locked archive:** today is always open. Each past day of a discipline costs 10 coins and unlocks all four of its levels; days you already played stay open. A locked day's address shows an unlock screen. Archive solves count toward totals but not streaks.
  - **Where to see it:** the coin balance sits in the top line. The progress page lists each discipline's current and best streak and next reward, the reward ladder, and a coin log. The constants (`MILESTONES`, `UNLOCK_COST`) are at the top of the streak section in `js/app.js`.
- **14 electrical engineering disciplines in four groups.**
  - **Circuits & electronics:** circuit analysis, electronics, digital logic, measurement.
  - **Signals & control:** signals & systems, control systems, sensors & estimation (encoders, complementary and Kalman filters, trilateration).
  - **Power & electromagnetics:** power systems, motors & drives (DC and brushless motors, field weakening), electromagnetism.
  - **Communications & RF:** information theory (entropy, Huffman, capacity, water-filling), modulation & coding (QAM, Hamming and convolutional codes, fading and diversity), antennas & link budgets (path loss, noise, two-ray, arrays), RF circuits & matching (transmission lines, stubs, amplifier stability, multisection transformers).
- **Four levels.**
  - **Level 1 (Insight)** is a rotation of 210 hand-picked problems, 15 per discipline. Each is a crisp question with one key insight and an exact answer, such as $\tfrac{1+\sqrt5}{2}$, $\ln 2$ or $\tfrac{\pi^2}{6}$, a figure, and a `verify()` that reproduces the answer by an independent method. Each discipline began with four problems; dates before 28 November 2026 keep that original rotation, so the archive still shows what was set on the day (`BANK_POOL_FROM` in `js/bank.js`). From then on the whole pool cycles every 15 days, starting with the problems added later.
  - **Levels 2–4 (Advanced, Challenge, Expert)** are multi-part problems with fresh values every day. Level 4 alternates between graduate-level problems and research-grade work that needs numerical methods.
  - **No repeats within a year at Levels 2–4.** Each generator varies two to six of its quantities over a grid of hundreds to millions of combinations. It then walks that grid in a fixed shuffled order, one step per day (`dayGrid` in `js/numerics.js`, a keyed permutation), so any 365 consecutive days give 365 different problems. Each discipline and level has its own order. Grids are filtered so every problem stays physically sensible (for example the motor operating point stays inside the inverter's voltage, the ladder circuit always overshoots, the array never shows a grating lobe), and drawings show the day's values. `tests/exercises.test.js` checks a full year for every discipline and level.
  - **Rotating problem types.** In every discipline, each of Levels 2, 3 and 4 rotates through four kinds of problem, one a day. That covers Circuits & electronics (circuit analysis, electronics, digital logic, measurement), Signals & control (signals & systems, control systems, sensors & estimation), Power & electromagnetics (power systems, motors & drives, electromagnetism) and Communications & RF (information theory, modulation & coding, antennas & link budgets, RF circuits):
    - Level 2 and Level 3 each have four types.
    - Level 4 has two graduate and two research types; they take turns, because Level 4 alternates the two.
    - The new types live in `js/types-*.js`: circuits, electronics, digital, measurement, signals, control, sensors, power, motors, fields, infotheory, modulation, linkbudget and rfcircuits. Each registers with `addTypes`; `makeTierExercise` rotates it with the original generator (`EXTRA_TYPES` and `typeSlot` in `js/core.js`).
    - A type's values step once per appearance, not once per calendar day, so a type shown every fourth day still works through its whole grid before anything repeats (`typeSlot` hands each generator its appearance count, written as a date for `dayGrid`).
    - Every new type carries `verify()`, which recomputes its answers by an independent method (nodal instead of mesh analysis, simulation instead of a closed form, brute force, BigInt arithmetic, a different fitting method, Cauer synthesis, a two-tone simulation). The exercise test compares the two.
  - Internally the generators work on five difficulty *tiers* (`TIERS` in `js/core.js`); each public level maps to one or more tiers, so the levels can be regrouped without changing any problem.
- **The full working once you finish.** Solving a problem, or using all five attempts, opens its worked solution: each answer (exact form and decimal) beside the one you gave, the approach, every step of the working and the key idea. It is answers and working only, with no extra graphs or animations. Your last answers are kept, so the comparison is still there when you come back (also in the Archive). Revealing the solution before finishing marks the problem as reviewed.
- **Motion (anime.js 4.5.0, MIT, in `vendor/animejs/`; code in `js/motion.js`).**
  - **Automatic, and never with the system's "reduce motion" setting:**
    - a problem's diagram draws itself line by line in under a second, then is exactly as authored;
    - category cards fade up one after another;
    - coins count up in the top bar and on the Progress page;
    - the done-today bars on the main menu and category pages grow to their value;
    - a tick draws itself beside each correct answer, and a wrong answer gets a small side-to-side nudge;
    - the reward toast settles with a soft spring and its coin amount counts up;
    - "All correct." decodes from binary noise;
    - the category switch and the archive picker slide their highlight to the new choice;
    - streak bars on the Progress page fill as they scroll into view.
  - **Started by you:**
    - **Walk through it step by step:** the worked solution one step at a time (Next, Back, Show all), beside a copy of the diagram whose labels light up when the step names them (for example R₁, q₂, I₀). With reduced motion the steps change without animation.
- **LaTeX everywhere.** All problem text, hints and solutions are typeset with KaTeX, which is bundled in `vendor/katex/` (MIT licence), so the site needs no CDN.
- **A real maths editor for answers.** The answer box is a MathLive field (bundled in `vendor/mathlive/`, MIT licence; it shares KaTeX's fonts), so maths becomes typeset as you type:
  - `3/4` becomes a stacked fraction, `sqrt` a root, `pi` gives π, and `^` starts an exponent.
  - Typing follows plain-text reading: `(1+sqrt5)/2`, `sqrt(5)-1`, `3/4+1`, `2^10-1` and `ln2/2` mean what they would on paper. After a function (`ln`, `log`, `exp`, trig, hyperbolic) or a root, `/` makes the whole term the numerator, so `ln2/2` is (ln 2)/2 and `sqrt(2)/2` is √2/2. `log` is base 10. The `√` character, whether typed (Option+V) or pasted, becomes a real root. `→` steps out of a fraction, root or exponent; `Enter` checks the answer.
  - Every common way of writing maths is understood, in the editor and in the plain-text fallback:
    - roots: `√` `∛` `∜` `cbrt` `nthroot`/`root` `x^(1/n)`;
    - powers: `^` `**` `²` `⁻¹`;
    - fractions: `½`, mixed numbers `1 1/2` and `1½`;
    - scientific notation: `1.5e-3` `1.5E-3` `1.5x10^-3` `1.5·10⁻³`, and a decimal comma `0,5`;
    - `°`, `deg`, `%`, `‰`, `!`, `|x|` and `abs`, brackets `[ ]` `{ }`;
    - constants: `pi` `π` `tau` `τ` `phi` `φ` `e`;
    - logs: `ln`, `log`/`lg` (base 10), `log2`, `log_2(8)`, `log₂8`;
    - trig: `sec` `csc` `cot` and their inverses as `asin`, `arcsin` or `sin^-1`; hyperbolic and inverse-hyperbolic functions; `sin^2(x)`.
    - A "How to type answers" guide sits under every answer box.
  - A unit typed after the number is accepted (`2.5 mA`, `60 degrees`, `4.7 kohm`). A different unit gets a hint to use the expected one.
  - On phones a virtual maths keyboard appears.
  - The value of what you typed is shown underneath, and each problem allows 5 attempts.
  - If the editor fails to load, a plain text box that accepts `pi/4`, `ln(2)` or `sqrt(3)/2` is used instead.
- **Open educational material.** Several problems adapt figures from MIT OpenCourseWare 6.002 and 6.003 and from open textbooks on Engineering LibreTexts by James M. Fiore and James K. Roberge (MIT OpenCourseWare), both CC BY-NC-SA 4.0, by Don H. Johnson (Rice University), CC BY 1.0, by Louis Scharf (University of Colorado), CC BY 3.0, by Bill Wilson (Rice University), CC BY 1.0, by Charles W. Kann III (Gettysburg College), CC BY 4.0, and from Tony R. Kuphaldt's *Modular Electronics Learning* (ModEL) course modules his *Lessons in Electric Circuits* (Volumes II and III) and his *Lessons in Industrial Instrumentation*, all CC BY 4.0. Each one carries its source credit and licence. See `assets/open-materials/`. Generated problems link to open further reading (MIT OpenCourseWare courses, and the NIST/SEMATECH statistics handbook for measurement).
- **A Library of open textbook exercises** (the Library tab, `#/library`; `js/books.js` and `js/book-*.js`).
    - Exercises from open textbooks and courses are rebuilt as full problems: answer checking, hints, worked steps and the book's own figure, credited to the author under the source's licence. Sources are added in order: Fiore's *DC Electrical Circuit Analysis* (all ten chapters: 536 exercises, with every figure) and his *Operational Amplifiers & Linear Integrated Circuits* (all twelve chapters: 340 exercises under Electronics, Signals and Digital), then Roberge's *Operational Amplifiers: Theory and Practice* (MIT; 90 problems from all thirteen chapters on feedback, stability, compensation, nonlinear loops, drift and applications, mostly Levels 3–4 under Control, Electronics and Signals), then Johnson's *Fundamentals of Electrical Engineering I* (Rice; 139 problems from all six chapters on signals, circuits, op amps, the frequency domain, digital signal processing and information communication, Levels 1–3, mostly under Signals, Circuits, Modulation & coding, Electronics and Information theory), then Scharf's *A First Course in Electrical and Computer Engineering* (Colorado; 94 exercises from the seven chapters that have them, on complex numbers, exponentials, phasors, linear algebra, vector graphics, filtering and binary codes, Levels 1–2, mostly under Signals and Sensors, keeping the book's own section-and-exercise numbers), then Wilson's *Introduction to Physical Electronics* (Rice; 42 problems from all six chapters on semiconductors, diodes, bipolar and MOS transistors, integrated-circuit fabrication, transmission-line transients and the Smith chart, mostly under Electronics and RF circuits, Levels 1–3), then Kann's *Digital Circuit Projects* (Gettysburg; 44 exercises from chapters 2–10 on Boolean algebra and K-maps, gates and their chips, adders, decoders, multiplexers, latches and counters, all under Digital logic, Levels 1–2), then Kuphaldt's *Modular Electronics Learning* (ModEL; a first batch of 54 questions from nine modules on DC and AC motors, motor starters and drives, generators, power factor, transformers and three-phase circuits, under Motors & drives and Power systems, Levels 1–3), then Kuphaldt's *Lessons in Electric Circuits* (a first volume, Volume II: AC; 38 problems from twelve chapters on phasors, reactance and impedance, resonance, filters, transformers, polyphase power, power factor, AC meters, motors and transmission lines, mostly under Circuits, Power systems, Signals and RF circuits, Levels 1–3), then Volume III: Semiconductors (25 problems from six chapters on decibels and attenuators, diode clippers, voltage multipliers, zener regulators and LEDs, transistor gain and bias design, thyristor relaxation oscillators, op-amps and a resistor-divider supply, mostly under Electronics, with some under Link budgets, RF circuits and Measurement, Levels 1–3), then Kuphaldt's *Lessons in Industrial Instrumentation* (a first batch of 40 problems from nine chapters on 4–20 mA scaling, converter resolution and counts, decibels, antenna gain, link budgets and Fresnel zones, calibration error and turndown, hydrostatic, displacer and radar level, RTDs and thermocouples, orifice and venturi flow, instrument transformers, CT burden and overcurrent relays, and proportional control, under Measurement, Sensors, Link budgets, Power systems, Digital logic, Control and RF circuits, Levels 1–3). *Lessons in Electric Circuits* and *Lessons in Industrial Instrumentation* set no exercises, so its problems are the book's worked examples rebuilt with its own circuits and numbers, named by section like Wilson's (the instrumentation book by its subsection, "section 20.3.3, worked example 1", linked to that page of its PDF, with figures captioned by section because the book does not number them); where the book reads a value off a coarse SPICE sweep (the off-centre resonances of section 6.5, the peak of the L-C filter in 8.6), the problem asks for the exact value and the steps give the book's reading. Where Volume III misprints a result (the UJT oscillator's frequency, the PUT's largest resistor, one cascode divider resistor, and the best load and full-load heat of the divider supply in 9.2), the answer is the corrected value and the steps say what the book printed. ModEL is a course of separate modules rather than a book, so its questions keep each module's own numbers and are named by module ("AC Motors · question 6.2.5"); where a question asks for an explanation, the problem asks for its conclusion from a drop-down list, and phasor answers are given as magnitude and angle. Kann's book is a lab course whose exercises mostly say "build this circuit"; they are rebuilt to ask what the circuit computes, how it is wired or what it costs, and Boolean answers are typed as expressions (`A'B + C`) and checked by their truth table. Wilson's book has only two formal exercises, so the other 40 problems are its worked examples and in-text questions rebuilt with the book's own numbers; they are named by section ("Section 6.12 · worked example 1") and the Library counts them as problems. Fiore's harder Challenge problems are at Level 2.
    - What is left out: conceptual review questions, simulation exercises, proofs, open designs that cannot be pinned to one answer, and problems that only ask for readings from manufacturers' data-sheet graphs or from charts reproduced from other books (each book file lists them by chapter). Where LibreTexts shows only some parts of a book figure, only the problem parts that use them are kept. "Sketch the output" problems are checked through their key values (levels, break points, duty cycle), and open designs are narrowed (a component value fixed) so they have one answer; each says so in its credit.
    - Each exercise is filed under a discipline and the level that matches it, and appears once in that level's daily rotation: from its chapter's start date, the textbook exercises take alternate days in book order, and the level's own problems continue on the other days without skipping any. Days before a run starts never change.
    - The Library lists every source, then its chapters and exercises, with the day each one is (or was) the daily problem and a tick once solved (in the Library or on its day). Library practice does not count towards streaks.
    - Answers can also be rounded values (given exactly), scientific or engineering notation (the form is checked as well as the value), words such as resistor colour codes and "yes"/"no" (any case or separator), or a list of resistors in any order ("10k and 30 kΩ", or "none").
    - Every answer has an independent `verify()` (circuits are solved again by nodal analysis of the figure), and where the book prints answers the tests compare against them; the worked solution points out the book's misprints.

## Run locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Updating the live site

GitHub Pages lets browsers reuse files for up to 10 minutes. To make sure visitors get new code straight after a deploy, every `css/` and `js/` link in `index.html` carries a fingerprint of the file contents (`?v=…`). After changing any of those files, run:

```bash
node tools/stamp.js
```

`tests/exercises.test.js` fails if the stamp is out of date.

## Test

```bash
node tests/exercises.test.js
```

`exercises.test.js` builds every discipline at every level and tier for 120 days. It compiles all LaTeX, checks answers are finite and that every problem has a labelled diagram, and runs each generated problem's `verify()`. It also runs the numerical cross-checks on dates when each original problem type is shown, and confirms that no discipline repeats a problem at Levels 2–4 within 365 days.

```bash
node tests/editor.test.js
```

`editor.test.js` needs Playwright with Chromium. It walks the navigation (the main menu and first-visit intro, both category pages and their switch, level buttons, the breadcrumbs and level tabs, the tabs, the archive picker, Back, the 1–4/H/Enter/Esc and arrow-key shortcuts, remembered levels, unknown addresses), checks every motion feature on pages with a running clock (the diagram draw, card cascade, decoding verdict and drawn ticks, walk-through, the switch glide, counting coins and the reward toast, the growing bars), and again with reduced motion, where nothing animates but the walk-through still works. It opens the worked solution of every discipline at Levels 1 and 3 and checks it shows the answers, the steps and the key idea, with no figures. The main run freezes the clock (anime.js times itself with `Date.now`), so it runs with reduced motion; types 104 real expressions into the editor, such as `(1+sqrt5)/2` and `8sqrt2/pi^2`, and checks the maths each one produces, then checks the worked solution after solving and after five wrong attempts.

The suite checks:
- Every topic × level, and every topic × tier, for 120 days: each exercise is complete and every answer is finite.
- Every LaTeX fragment compiles with KaTeX in strict mode.
- Every discipline has at least 15 curated problems with distinct titles and a figure. Every curated exact form evaluates to its stored answer, and each problem's `verify()` function independently reproduces that answer numerically.
- The answer parser has unit tests.
- Generated Level 4 answers (Expert and Mastery tiers) are cross-checked: KCL residuals, the Riccati equation, the Kalata closed form, CRC long division, load-flow balance and the bridge zero.
- Motors, sensors and communications answers are cross-checked by independent methods: a direct simulation of a motor start, both field-weakening limits, the least-squares gradient, Blahut–Arimoto, the water-filling budget, Viterbi by brute force, a second quadrature for fading, the closed-form array directivity, the stub match, and transducer gain = maximum available gain.

## Adding a curated problem

Append an object to the topic’s Level 1 list with `bankMore(topic, 'advanced', [...])` in the matching `js/bank-more-*.js` file. Use `ex(label, value, latex, unit)` for an exact answer, `exInt` for an integer and `nx(label, value, unit)` for a numeric answer with no neat closed form:

```js
{
    title: 'A ladder that never ends',
    text: T`Every resistor is $1\,\Omega$. Find $R_{AB}$.`,      // T`…` = String.raw, so backslashes survive
    parts: [ex(T`$R_{AB}$`, (1 + Math.sqrt(5)) / 2, T`\dfrac{1+\sqrt5}{2}`, 'Ω')],
    hints: [T`…`], steps: [T`…`], idea: '…', prereq: '…',
    verify: () => [/* independent numerical check of each part */]
}
```

## Adding textbook exercises

Register the source once with `book(id, {title, short, author, kind, url, license, licenseUrl, chapterCount, about, changes, unit})` in its own `js/book-<id>.js` (load it after `js/books.js` in `index.html` and in the file list of `tests/exercises.test.js`). Put its figures in `assets/open-materials/<id>/fig-X-Y-Z.png` and describe each in `BOOKS[id].figures` as `[width, height, alt text]`, adding a fourth entry, a caption, for a picture the book does not number (it is otherwise captioned "Figure X.Y.Z"). Then add each chapter:

```js
chapter('fiore-dc', {no: 3, title: 'Series Resistive Circuits', url: '…/3.10:_Exercises', topic: 'circuits', level: 1, from: '2026-12-03', prereq: '…', idea: '…'}, [
    {n: 1, title: 'Current from one battery', figs: ['3.10.1'], text: 'For the circuit of Figure 3.10.1, …',
        parts: [bnum('$I$', 120, 'mA')], printed: [120],          // printed: the book's own answers, checked by the tests
        hints: ['…'], steps: [T`…`], verify: () => [dcSolve(net).i(0) * 1e3]}
]);
```

- An exercise can override `topic`, `level`, `idea`, `prereq` and `minutes`.
- A book with few formal exercises can number its items by section instead: give an item `sec: '6.12'` and `kind` (`'example'`, the default, `'exercise'` or `'question'`) in place of `num`. It is then labelled "Section 6.12 · worked example 1" and numbered 6.12.1, 6.12.2 … in the order given. Set the book's `unit` (for example `'problem'`) so the Library does not count its items as exercises.
- A course of separate modules (ModEL) sets `part: 'module'` on the book and gives each module a `slug` instead of a chapter number: `chapter('model', {slug: 'acmotor', title: 'AC Motors', …})`. Its items give the module's question number as `q: '6.2.5'`; the key becomes `acmotor-6.2.5` (every module numbers its questions from the same sections), the Library lists `6.2.5` under the module's name with no chapter number, the item is named "AC Motors, question 6.2.5", and the Library card counts modules ("9 of 191 modules").
- Part helpers: `bnum` (a number within 1 %), `bround` (a rounded value, given as text, to be typed exactly), `bsci` and `beng` (notation), `btext` (accepted words), `bchoice` (one of a few options, shown as a drop-down), `bset` (a list of resistors, any order), `bbits` (a string of bits, typed exactly; spaces are ignored) and `blogic` (a Boolean expression). `verify()` returns `null` for word parts (or, for a `bchoice` part, the option it works out), the string for a bits part and the truth table, as an array of 0s and 1s, for a logic part.
- `bchoice(label, options, answer)` lists its options in the order given (keep it natural, so the order does not give the answer away); the answer must be one of them. A part's margin can be absolute instead of 1 %: `{...bnum(label, v, '°', 1e-4), abs: 0.5}` takes anything within 0.5°, for angles and for readings off a figure; say so in the item's `note`, which replaces the line under the answers.
- `blogic(label, vars, show, options)` takes the input names (`['A', 'B', 'C']`, `['Q1', 'Q0']`, `['X', 'Y', 'Cin']`) and the answer as it would be typed (`"A'B + C"`). It is checked by its truth table, so any equal expression is right. Typed: `'` (or `!`, `~`) for NOT, side by side or `*` for AND, `+` for OR, `^` for XOR, brackets, `0` and `1`; NOT binds tightest, then AND, XOR and OR. Options: `dc` (rows that are don't-cares; row r sets the first input to its top bit), `form` (`'min'`, the default: no more literals than the simplest sum of products; `'dnf'`: a sum of minterms; `'any'`), `lits` (the literal count to beat, by default that of `show`; the tests check it against a brute-force minimum) and `avoid` (`'xor'`, `'const'` or `'bar'`, for NOT over more than one input). The feedback says which row is wrong, or that the function is right but can be simpler. Problems with Boolean or bit answers get a typing note under the answers.
- `from` is the day the chapter joins the daily rotation. A later batch must use a later date, so days already shown keep their problem.
- A part can carry `abs` for an absolute margin (decibels and phase angles use `{...bnum(l, v, 'dB'), abs: 0.02}`), or a wider `tolerance` where the book reads a chart.
- Chapters of different books with the same topic, level and `from` share one run, in the order the files load (so the op-amps book's Electronics Level 1 exercises follow the DC book's).
- `dcSolve` solves a DC netlist (`['R', a, b, ohms]`, `['V', plus, minus, volts]`, `['I', from, to, amps]`, node 0 = ground), including dependent sources (`E`, `G`, `H`, `F`: voltage- or current-controlled; a 0 V source serves as the ammeter for current control). An ideal op amp is a very-high-gain voltage-controlled source, `['E', out, 0, plus, minus, 1e8]` (the op-amps book's `OA` helper).

## Layout

| File | Contents |
| --- | --- |
| `js/core.js` | Topics, tiers, levels, router `makeExercise` / `makeTierExercise` |
| `js/mathtext.js` | LaTeX helpers (`T`, `tf`, `tc`), the answer parser and the editor-LaTeX converter |
| `js/bank.js` | Curated Level 1, and the picker for today's curated problem |
| `js/bank-more-ce.js`, `js/bank-more-sc.js`, `js/bank-more-pe.js`, `js/bank-more-comms.js` | The added Level 1 problems for each group of disciplines, and small shared figure helpers |
| `js/hard.js` | Levels 2–3 for circuits, electronics, signals, control, digital, electromagnetism, power and measurement; open-source credits; complex-number helpers |
| `js/expert.js` | Level 4 for the same disciplines |
| `js/motors-sensors.js` | Motors & drives and sensors & estimation: curated Level 1 and generated Levels 2–4 |
| `js/comms.js` | Communications & RF: curated Level 1 and generated Levels 2–4 |
| `js/types-circuits.js`, `js/types-electronics.js`, `js/types-digital.js`, `js/types-measurement.js` | Extra problem types for Levels 2–4 in Circuits & electronics, each with an independent `verify()` |
| `js/types-signals.js`, `js/types-control.js`, `js/types-sensors.js` | Extra problem types for Levels 2–4 in Signals & control, each with an independent `verify()` |
| `js/types-power.js`, `js/types-motors.js`, `js/types-fields.js` | Extra problem types for Levels 2–4 in Power & electromagnetics, each with an independent `verify()` |
| `js/types-infotheory.js`, `js/types-modulation.js`, `js/types-linkbudget.js`, `js/types-rfcircuits.js` | Extra problem types for Levels 2–4 in Communications & RF, each with an independent `verify()` |
| `js/numerics.js` | Linear solve, matrix exponential, Jacobi eigenvalues, polynomial roots, bisection, Simpson; `dayGrid` (the daily shuffled walk through each generator's value grid), `product` and `steps` |
| `js/diagrams.js` | SVG drawing helpers |
| `js/motion.js` | Motion (anime.js): diagram drawing, cascades, counters, ticks, toast, glides; the step-by-step walk-through |
| `js/app.js` | Screens and hash routes, the answer editor, progress and attempts (localStorage), archive |
| `js/books.js` | Open textbook exercises: `book` and `chapter` registration, the daily schedule (`bookSlot`, `bookDue`), the problem record, the extra answer kinds (including the Boolean-expression parser and checker, `logicParse` and `logicCheck`) and `dcSolve` |
| `js/book-fiore-dc.js` | Fiore, *DC Electrical Circuit Analysis* (CC BY-NC-SA 4.0): all ten chapters, figures in `assets/open-materials/fiore-dc/` |
| `js/book-fiore-oa.js` | Fiore, *Operational Amplifiers & Linear Integrated Circuits* (CC BY-NC-SA 4.0): all twelve chapters, figures (the author's own) in `assets/open-materials/fiore-oa/` |
| `js/book-roberge.js` | Roberge, *Operational Amplifiers: Theory and Practice* (MIT, CC BY-NC-SA 4.0): problems from all thirteen chapters, figures in `assets/open-materials/roberge/`; answers checked through root finding, frequency responses, describing functions and exact or simulated step responses |
| `js/book-johnson.js` | Johnson, *Fundamentals of Electrical Engineering I* (Rice, CC BY 1.0): problems from all six chapters, figures in `assets/open-materials/johnson/`; answers checked through complex node analysis, numerical Fourier series and transforms, simulated difference equations and DFTs, and brute-force code searches |
| `js/book-scharf.js` | Scharf, *A First Course in Electrical and Computer Engineering* (Colorado, CC BY 3.0): exercises from chapters 1–7 under the book's own numbers, figures in `assets/open-materials/scharf/`; answers checked through polar and Cartesian arithmetic, simulated filters and differential equations, numerical root finding, mesh analysis and brute-force code searches |
| `js/book-wilson.js` | Wilson, *Introduction to Physical Electronics* (Rice, CC BY 1.0): worked examples, questions and the two exercises from chapters 1–6, numbered by section, figures in `assets/open-materials/wilson/`; answers checked through numerical integration and root finding, a time-stepping simulation of the transmission lines, and chain matrices for the matching networks |
| `js/book-kann.js` | Kann, *Digital Circuit Projects* (Gettysburg, CC BY 4.0): exercises from chapters 2–10 rebuilt with Boolean-expression, bit-string and count answers, figures in `assets/open-materials/kann/`; answers checked through truth tables, gate-by-gate simulation of the latches, adders, decoders and multiplexers, binary arithmetic and a search over small NAND and NOR circuits |
| `js/book-lec-ac.js` | Kuphaldt, *Lessons in Electric Circuits, Volume II: AC* (CC BY 4.0): worked examples rebuilt as problems, on phasors, impedance, resonance, filters, transformers, three-phase power, power factor, meters, motors and transmission lines, figures in `assets/open-materials/lec-ac/` (some trimmed so they do not show the answer); answers checked by nodal analysis of each circuit, sampled waveforms fitted back to phasors, numerical searches for resonances and filter peaks, coupled-coil equations for the transformer and chain matrices for the transmission line |
| `js/book-lec-semi.js` | Kuphaldt, *Lessons in Electric Circuits, Volume III: Semiconductors* (CC BY 4.0): worked examples rebuilt as problems, on decibels, attenuators, clippers, multipliers, zener regulators, LEDs, transistor bias, thyristor oscillators, op-amps and a divider supply, figures in `assets/open-materials/lec-semi/` (some trimmed so they do not show the answer); answers checked by searching for the attenuator resistors that give the right impedance and loss, solving the diode and zener node equations with piecewise-linear diodes, stepping the doubler's charge cycle by cycle, solving the bias loops numerically, integrating the oscillator capacitor's charge, nodal analysis of the op-amp circuits with finite gain and a search over the load for the supply's best efficiency |
| `js/book-lii.js` | Kuphaldt, *Lessons in Industrial Instrumentation* (CC BY 4.0): a first batch of worked examples rebuilt as problems, on 4–20 mA scaling, ADC counts, radio link budgets, calibration and turndown, level, temperature and flow measurement, instrument transformers, overcurrent relays and proportional control, figures in `assets/open-materials/lii/` (answer labels blanked); answers checked by solving each scaling line from its range points or bisecting its inverse, stepping ADC counts, the Friis equation in linear units, the exact Fresnel geometry, specific gravity and inches of water column, integrating the interface columns and the displacer layer by layer, wave impedances for radar reflection, scaling flows from the known point, solving the CT loops for the largest wire resistance, accumulating the relay disk's travel, and solving the regulator's loop equations |
| `js/book-model.js` | Kuphaldt, *Modular Electronics Learning* (CC BY 4.0): calculation questions from nine modules on motors, drives, generators, power factor, transformers and three-phase circuits, with drop-down and polar answers, figures in `assets/open-materials/model/`; answers checked by complex phasor and nodal sums, impedance reflected through the transformers, power balance, a search over pole counts, a DC motor model, and the Lissajous ellipses measured from the module's own drawings |
| `js/board.js` | The whiteboard under each problem: select, move and resize, pen, shapes, text, eraser, undo, full screen, PNG export, saved per problem |

## Licence note

Adapted exercises keep the licence of their source, shown in each one's credit: CC BY-NC-SA 4.0 for the Fiore and Roberge books and the MIT courses, which does not allow commercial use, CC BY 1.0 for Johnson's and Wilson's books, CC BY 3.0 for Scharf's and CC BY 4.0 for Kann's book and for Kuphaldt's ModEL modules, *Lessons in Electric Circuits* and *Lessons in Industrial Instrumentation*, which ask only for attribution.
