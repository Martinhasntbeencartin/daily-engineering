/* Exercises from open textbooks and courses, rebuilt with answer checking, hints and worked steps.
   A source registers itself with book(), then its chapters with chapter(). Each exercise is filed under a discipline
   and under whichever of Levels 1–4 matches its difficulty. It appears once in that level's daily rotation and can be
   opened at any time from the Library (#/library).
   Daily rotation: from a chapter's start date, the textbook exercises of a (discipline, level) take alternate days
   until they are used up, in book order. The other days keep the level's own rotation, which continues where it left
   off (it sees a compressed calendar, so nothing is skipped or repeated). Days before a run starts never change. A
   later batch adds a run with its own, later start date, so days already shown keep their problem. */
const BOOKS = {}, BOOK_LIST = [], BOOK_RUNS = {};

/* meta: title, short, author, kind, url, license, licenseUrl, chapterCount, about, changes; unit (optional): what the
   Library counts, 'exercise' unless the items are something else (Wilson: 'problem'). */
function book(id, meta) {
    const b = {id, chapters: [], items: [], byNum: {}, figures: {}, ...meta};
    BOOKS[id] = b;
    BOOK_LIST.push(b);
    return b;
}
/* meta: {no, title, url, topic, level, from, minutes}; items: exercises (see the book files for the fields). An item may
   carry the book's own number (num, e.g. '1.3.12', with n only setting the order) and its own page (url). A book with
   few or no exercises can give its section instead (sec, e.g. '1.7') and what the item is there (kind: 'example', a
   worked example rebuilt as a problem, the default; 'exercise', the book's own; 'question', one the text asks): the
   number is then section.k, the k-th item from that section. */
const KIND_WORD = {example: 'worked example', exercise: 'exercise', question: 'question'};
function chapter(bookId, meta, items) {
    const b = BOOKS[bookId], ch = {...meta, items: []};
    b.chapters.push(ch);
    for (const it of [...items].sort((x, y) => x.n - y.n)) { // book order, however the file builds them
        const e = {topic: meta.topic, level: meta.level || 1, minutes: meta.minutes || '5–15 min', prereq: meta.prereq, idea: meta.idea, ...it};
        e.own = Boolean(it.num); // the book numbers its exercises itself (Scharf: section.exercise), else chapter.n
        if (it.sec) { // named by section (Wilson): the k-th item of its kind from that section, numbered section.(item in section)
            const same = ch.items.filter(x => x.sec === it.sec), kind = it.kind || 'example';
            e.word = KIND_WORD[kind];
            e.k = 1 + same.filter(x => (x.kind || 'example') === kind).length;
            e.num = `${it.sec}.${same.length + 1}`;
            e.label = `section ${it.sec}, ${e.word} ${e.k}`;
            e.crumb = `Section ${it.sec} · ${e.word} ${e.k}`;
        } else {
            e.num = it.num || `${ch.no}.${e.n}`;
            e.word = e.own ? 'exercise' : 'problem';
            e.label = e.own ? `exercise ${e.num}` : `${ch.no}, problem ${e.n}`;
            e.crumb = `Chapter ${ch.no} · ${e.own ? `exercise ${e.num}` : `problem ${e.n}`}`;
        }
        e.ref = `${bookId}/${e.num}`;
        e.book = b;
        e.chapter = ch;
        ch.items.push(e);
        b.items.push(e);
        b.byNum[e.num] = e;
        const runs = BOOK_RUNS[`${e.topic}|level-${e.level}`] ||= [];
        let run = runs.find(r => r.from === meta.from);
        if (!run) { run = {from: meta.from, items: []}; runs.push(run); runs.sort((x, y) => x.from.localeCompare(y.from)); }
        run.items.push(e);
    }
}
const bookDay = s => Math.floor(Date.parse(s + 'T00:00:00Z') / 86400000);
const bookDate = d => new Date(d * 86400000).toISOString().slice(0, 10);
/* For a (discipline, level, date): {item} when a textbook exercise is due, otherwise {eff}, the date the level's own
   rotation should use (the real date minus the textbook days so far). Null when the level has no textbook runs. */
function bookSlot(topic, level, date) {
    const runs = BOOK_RUNS[`${topic}|${level}`];
    if (!runs) return null;
    const d = bookDay(date), first = hashString(topic + level) & 1; // topics start on alternate days, so a day mixes both
    let used = 0, start = -Infinity;
    for (const r of runs) {
        const s = Math.max(bookDay(r.from), start), n = r.items.length, end = s + first + 2 * (n - 1) + 1;
        if (d < s) break;
        if (d < end) {
            const k = d - s - first;
            if (k >= 0 && k % 2 === 0) return {item: r.items[k / 2]};
            return {eff: bookDate(d - used - (k < 0 ? 0 : Math.floor(k / 2) + 1))};
        }
        used += n;
        start = end;
    }
    return {eff: bookDate(d - used)};
}
/* The day an exercise appears in the daily rotation (for the Library list). */
function bookDue(e) {
    const runs = BOOK_RUNS[`${e.topic}|level-${e.level}`], first = hashString(e.topic + `level-${e.level}`) & 1;
    let start = -Infinity;
    for (const r of runs) {
        const s = Math.max(bookDay(r.from), start), i = r.items.indexOf(e);
        if (i >= 0) return bookDate(s + first + 2 * i);
        start = s + first + 2 * (r.items.length - 1) + 1;
    }
    return null;
}

/* ---------- figures: the book's own images, with their caption ---------- */
const bookFigPath = (b, label) => `assets/open-materials/${b.id}/fig-${label.replace(/\./g, '-')}.png`;
function bookFigures(b, labels) {
    if (!labels?.length) return '';
    return labels.map(label => {
        const [w, h, alt] = b.figures[label];
        return `<figure class="book-figure"><img src="${bookFigPath(b, label)}" width="${w}" height="${h}" alt="${alt.replace(/"/g, '&quot;')}" loading="lazy" decoding="async"><figcaption>Figure ${label} · ${b.short}</figcaption></figure>`;
    }).join('');
}
/* How the book itself names an exercise: "exercise 1.3.12", "6, problem 12" or "section 1.7, worked example 1". */
const bookLabel = e => e.label;
/* The problem record the page shows, for the daily rotation and the Library alike. */
function bookProblem(e) {
    const b = e.book, ch = e.chapter;
    return {
        id: `book-${b.id}-${e.num}`, title: e.title, text: e.text, givens: e.givens || [], parts: e.parts, hints: e.hints, steps: e.steps, idea: e.idea,
        prerequisites: e.prereq, diagram: bookFigures(b, e.figs), minutes: e.minutes, verify: e.verify, note: e.note, bookRef: e.ref,
        source: {title: `${b.short} · ${bookLabel(e)}`, author: b.author, url: e.url || ch.url, license: b.license, licenseUrl: b.licenseUrl, changes: e.changes || b.changes, library: `#/library/${e.ref}`}
    };
}
const bookExercise = ref => { const [id, num] = String(ref).split('/'); return BOOKS[id]?.byNum[num] || null; };

/* ---------- answer kinds beyond a plain number ---------- */
const bnum = (label, value, unit = '', tolerance = .01) => ({label, answer: value, unit, tolerance, abs: 1e-12});
/* A rounded value must be given exactly (a tiny tolerance absorbs binary floating point). */
const bround = (label, text, unit = '') => ({label, answer: Number(text), shown: text, unit, tolerance: 1e-9, abs: 1e-15, rounded: true});
/* Scientific (one digit before the point) or engineering (power of ten a multiple of 3) notation, exact value
   (a looser tolerance only for results that never terminate, such as 9.6/3.1). */
const bsci = (label, value, unit = '', tolerance = 1e-9) => ({label, answer: value, unit, tolerance, abs: 1e-18, kind: 'sci'});
const beng = (label, value, unit = '', tolerance = 1e-9) => ({label, answer: value, unit, tolerance, abs: 1e-18, kind: 'eng'});
/* Words (colour codes, yes or no): any of the accepted answers, ignoring case, spaces, hyphens and commas. */
const btext = (label, accept, show) => ({label, kind: 'text', accept: [].concat(accept), show: show || [].concat(accept)[0], answer: 0, tolerance: 0});
const WORD_SAME = {purple: 'violet', grey: 'gray', y: 'yes', n: 'no'};
const normWords = s => String(s).toLowerCase().replace(/[-–—,;/]+|\.(?!\d)/g, ' ').trim().split(/\s+/).map(w => WORD_SAME[w] || w).join(' ');
/* A list of resistors in any order: "10k and 30 kΩ" matches "30k 10k"; "none" is an empty list. */
const bset = (label, items) => ({label, kind: 'text', set: true, accept: [items.length ? items.join(' ') : 'none'], show: items.length ? items.join(', ') : 'none', answer: 0, tolerance: 0, hint: 'e.g. 10k 30k, or none'});
const normSet = s => [...new Set(normWords(s).replace(/ω|ohms?/g, '').replace(/(\d)\s+k\b/g, '$1k').split(/\s+/).filter(w => w && w !== 'and'))].sort().join(' ');
/* The mantissa and power of ten of a typed number: 2.361e1, 2.361×10^1, 2.361*10^(1), 2.361 x 10^{1}; a plain number
   has power 0. Null if it is not written that way. */
function notationOf(plain) {
    const s = String(plain).replace(/\s+/g, '').replace(/[−–]/g, '-').replace(/\\times|\\cdot|[×·⋅∙x]/g, '*');
    const m = s.match(/^([+-]?(?:\d+\.?\d*|\.\d+))(?:(?:[eE]([+-]?\d+))|\*10\^(?:\(|\{)?([+-]?\d+)(?:\)|\})?)?$/);
    if (!m) return null;
    return {m: Number(m[1]), p: Number(m[2] ?? m[3] ?? 0)};
}
/* Whether a typed form is in the notation a part asks for (its value is checked separately). */
function notationOK(plain, kind) {
    const f = notationOf(plain);
    if (!f) return false;
    const a = Math.abs(f.m);
    if (kind === 'sci') return a === 0 || (a >= 1 && a < 10);
    return f.p % 3 === 0 && (a === 0 || (a >= 1 && a < 1000));
}
/* The notation form of a value, for the answer review: 2.361×10^{1} or 236.1×10^{-3}. */
function notationTeX(v, kind) {
    if (v === 0) return '0';
    let p = Math.floor(Math.log10(Math.abs(v)) + 1e-12);
    if (kind === 'eng') p = Math.floor(p / 3) * 3;
    const m = Number((v / 10 ** p).toPrecision(12));
    return p ? `${m}\\times10^{${p}}` : String(m);
}

/* ---------- verification helpers ---------- */
/* DC nodal analysis by modified nodal analysis. Nodes are numbers, 0 is ground. Elements:
   ['R', a, b, ohms] · ['V', plus, minus, volts] · ['I', from, to, amps] (the source drives current from → to through
   itself, into node `to`). Returns {v(node), i(k)}: node voltages and the current through voltage source k (the k-th
   V in the list), flowing out of its + terminal into the circuit.
   Dependent sources: ['E', plus, minus, cp, cn, gain] a voltage gain·(v_cp − v_cn); ['G', from, to, cp, cn, gm] a current
   gm·(v_cp − v_cn); ['H', plus, minus, k, r] a voltage r·I_k; ['F', from, to, k, beta] a current beta·I_k. I_k is the
   current through the k-th V source from its + to its − terminal (a 0 V source works as an ammeter). */
function dcSolve(net) {
    const nodes = Math.max(0, ...net.flatMap(e => 'EG'.includes(e[0]) ? [e[1], e[2], e[3], e[4]] : [e[1], e[2]]));
    const branch = net.filter(e => 'VEH'.includes(e[0])).length, n = nodes + branch;
    const A = Array.from({length: n}, () => new Array(n).fill(0)), z = new Array(n).fill(0);
    const at = (r, c, x) => { if (r > 0 && c > 0) A[r - 1][c - 1] += x; };
    const vRow = []; // the unknown holding each V source's current
    let k = 0;
    for (const e of net) if ('VEH'.includes(e[0])) { const row = nodes + k++; if (e[0] === 'V') vRow.push(row); e.row = row; }
    const port = (row, a, b) => { if (a > 0) { A[row][a - 1] += 1; A[a - 1][row] += 1; } if (b > 0) { A[row][b - 1] -= 1; A[b - 1][row] -= 1; } };
    for (const e of net) {
        const [type, a, b, x] = e;
        if (type === 'R') { const g = 1 / x; at(a, a, g); at(b, b, g); at(a, b, -g); at(b, a, -g); }
        else if (type === 'I') { if (a > 0) z[a - 1] -= x; if (b > 0) z[b - 1] += x; }
        else if (type === 'V') { port(e.row, a, b); z[e.row] = x; }
        else if (type === 'E') { port(e.row, a, b); if (e[3] > 0) A[e.row][e[3] - 1] -= e[5]; if (e[4] > 0) A[e.row][e[4] - 1] += e[5]; }
        else if (type === 'H') { port(e.row, a, b); A[e.row][vRow[e[3]]] -= e[4]; }
        else if (type === 'G') for (const [node, s] of [[a, 1], [b, -1]]) { if (node > 0 && e[3] > 0) A[node - 1][e[3] - 1] += s * e[5]; if (node > 0 && e[4] > 0) A[node - 1][e[4] - 1] -= s * e[5]; }
        else if (type === 'F') { if (a > 0) A[a - 1][vRow[e[3]]] += e[4]; if (b > 0) A[b - 1][vRow[e[3]]] -= e[4]; }
    }
    for (const e of net) delete e.row;
    const x = NUM.solve(A, z);
    return {v: node => node > 0 ? x[node - 1] : 0, i: j => -x[vRow[j]]};
}
/* Round to s significant figures, the way the textbooks do (half away from zero). */
const roundSig = (v, s) => v === 0 ? 0 : Math.sign(v) * Number((Math.abs(v) * (1 + 1e-12)).toPrecision(s)); // the nudge settles decimal halves (354.005) upward
