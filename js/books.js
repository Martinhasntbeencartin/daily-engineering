/* Exercises from open textbooks and courses, rebuilt with answer checking, hints and worked steps.
   A source registers itself with book(), then its chapters with chapter(). Each exercise is filed under a discipline
   and under whichever of Levels 1–4 matches its difficulty. It appears once in that level's daily rotation and can be
   opened at any time from the Library (#/library).
   Daily rotation: the textbook exercises of a (discipline, level) take alternate days until they are used up. The other
   days keep the level's own rotation, which continues where it left off (it sees a compressed calendar, so nothing is
   skipped or repeated). Before BOOK_SHUFFLE they came in book order, each run (a source or a later batch) from its start
   date or the end of the run before; those days never change. From BOOK_SHUFFLE the exercises not yet shown, from every
   source with a start date up to BOOK_POOLED, come in one shuffled order. A batch added later takes a start date after
   BOOK_POOLED (and after the day it goes live): it joins on that date and is shuffled in with the exercises still
   waiting, so days already shown keep their problem. A problem that continues the one before it (its text says "the
   previous problem") stays right after it. */
const BOOKS = {}, BOOK_LIST = [], BOOK_RUNS = {}, BOOK_PLAN = {};
const BOOK_SHUFFLE = '2026-12-27', BOOK_POOLED = '2027-01-23';
let BOOK_SEQ = 0; // book order across every source, for grouping problems that continue the one before

/* meta: title, short, author, kind, url, license, licenseUrl, chapterCount, about, changes; unit (optional): what the
   Library counts, 'exercise' unless the items are something else (Wilson: 'problem'); scope (optional): what the
   Library card says the site has taken, in place of the chapter list (a course: '8 of 9 problem sets and 5 exams'). */
function book(id, meta) {
    const b = {id, chapters: [], items: [], byNum: {}, figures: {}, ...meta};
    BOOKS[id] = b;
    BOOK_LIST.push(b);
    return b;
}
/* meta: {no, title, url, topic, level, from, minutes}; items: exercises (see the book files for the fields). An item may
   carry the book's own number (num, e.g. '1.3.12', with n only setting the order), its own page (url) and its own start
   date (from: a later batch added to a chapter already published, so the days already shown keep their problems). A book with
   few or no exercises can give its section instead (sec, e.g. '1.7') and what the item is there (kind: 'example', a
   worked example rebuilt as a problem, the default; 'exercise', the book's own; 'question', one the text asks): the
   number is then section.k, the k-th item from that section. A course of separate modules (ModEL, book meta
   part: 'module') gives each module a slug instead of a number (meta {slug, title, …}, no `no`) and each item the
   module's question number (q, e.g. '5.2.3'); the item is then named "AC Motors, question 5.2.3", and its key is
   slug-q (acmotor-5.2.3), since every module numbers its questions from the same sections. A course's problem sets and
   exams work the same way (book part: 'course'), with meta.word naming the items: "Problem set 3, problem 1a". A
   chapter whose title is long names its items by meta.short ("Lab 4, section 4.3"), and an item can override the word
   and the number it is called by (word, say) and what the shelf lists (show): "Lab 7, pre-lab question 2", key lab7-p2.
   An item with the book's own number can also name what it is (word): "example 2.4.4", a worked example from the text. */
const KIND_WORD = {example: 'worked example', exercise: 'exercise', question: 'question'};
function chapter(bookId, meta, items) {
    const b = BOOKS[bookId], ch = {...meta, items: []};
    b.chapters.push(ch);
    for (const it of [...items].sort((x, y) => x.n - y.n)) { // book order, however the file builds them
        const e = {topic: meta.topic, level: meta.level || 1, minutes: meta.minutes || '5–15 min', prereq: meta.prereq, idea: meta.idea, ...it};
        e.own = Boolean(it.num); // the book numbers its exercises itself (Scharf: section.exercise), else chapter.n
        if (it.q) { // a course of modules (ModEL): the module's own question number, kept unique by the module's slug
            const name = meta.short || meta.title, say = it.say || it.q; // a long chapter title can name its items by a short one (meta.short: "Lab 4")
            e.num = `${meta.slug}-${it.q}`;
            e.show = it.show || it.q;
            e.word = it.word || meta.word || 'question'; // a course's problem sets name theirs problems (meta.word); an item can name itself (a lab's pre-lab question)
            e.label = `${name}, ${e.word} ${say}`;
            e.crumb = `${name} · ${e.word} ${say}`;
            e.tab = `${name} ${e.show}`;
        } else if (it.sec) { // named by section (Wilson): the k-th item of its kind from that section, numbered section.(item in section)
            const same = ch.items.filter(x => x.sec === it.sec), kind = it.kind || 'example';
            e.word = KIND_WORD[kind];
            e.k = 1 + same.filter(x => (x.kind || 'example') === kind).length;
            e.num = `${it.sec}.${same.length + 1}`;
            e.label = `section ${it.sec}, ${e.word} ${e.k}`;
            e.crumb = `Section ${it.sec} · ${e.word} ${e.k}`;
        } else {
            e.num = it.num || `${ch.no}.${e.n}`;
            e.word = it.word || (e.own ? 'exercise' : 'problem'); // a book number can name a worked example instead (Iqbal: "example 2.4.4")
            e.label = e.own ? `${e.word} ${e.num}` : `${ch.no}, problem ${e.n}`;
            e.crumb = `Chapter ${ch.no} · ${e.own ? `${e.word} ${e.num}` : `problem ${e.n}`}`;
        }
        e.show ||= e.num; // what the Library lists and the arrows name
        e.tab ||= e.num;  // what the browser tab names, after the book's short title
        e.ref = `${bookId}/${e.num}`;
        e.book = b;
        e.chapter = ch;
        e.seq = BOOK_SEQ++;
        e.prev = b.items.at(-1); // the problem before it in the book
        e.cont = it.cont ?? /\b(previous|last|preceding) problem\b/i.test(it.text || ''); // it continues that one
        ch.items.push(e);
        b.items.push(e);
        b.byNum[e.num] = e;
        delete BOOK_PLAN[`${e.topic}|level-${e.level}`];
        const runs = BOOK_RUNS[`${e.topic}|level-${e.level}`] ||= [], from = it.from || meta.from; // an item of a later batch carries its own start date
        let run = runs.find(r => r.from === from);
        if (!run) { run = {from, items: []}; runs.push(run); runs.sort((x, y) => x.from.localeCompare(y.from)); }
        run.items.push(e);
    }
}
const bookDay = s => Math.floor(Date.parse(s + 'T00:00:00Z') / 86400000);
const bookDate = d => new Date(d * 86400000).toISOString().slice(0, 10);
/* A seeded shuffle (mulberry32 driving Fisher–Yates), so every visitor gets the same order. */
function bookShuffle(list, seed) {
    let a = seed >>> 0;
    const rnd = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
    return list;
}
/* Every textbook day of a (discipline, level), worked out once: days (day numbers, ascending), the exercise on each
   (items) and each exercise's date (due). Null when the level has no textbook runs. */
function bookPlan(key) {
    if (BOOK_PLAN[key]) return BOOK_PLAN[key];
    const runs = BOOK_RUNS[key];
    if (!runs) return null;
    const first = hashString(key.replace('|', '')) & 1, cut = bookDay(BOOK_SHUFFLE), days = [], items = []; // topics start on alternate days, so a day mixes both
    // Before the shuffle: each run in book order on alternate days, from its start date or the end of the run before.
    const left = [];
    let start = -Infinity, last = -Infinity;
    for (const r of runs) {
        const s = Math.max(bookDay(r.from), start);
        r.items.forEach((e, i) => {
            const d = s + first + 2 * i;
            if (d < cut) { days.push(d); items.push(e); last = d; }
            else if (r.from <= BOOK_POOLED) left.push(e);
        });
        start = s + first + 2 * (r.items.length - 1) + 1;
    }
    // From the shuffle: the exercises still waiting, in units (a problem and those that continue it), shuffled; a later
    // run joins on its start date and the waiting units are shuffled again with it. A unit already begun stays first,
    // and so does a problem that continues the one shown on the last textbook day.
    let pool = [], busy = false, t = Infinity, j = 0;
    const regroup = (add, date) => {
        const head = busy ? pool.shift() : [], units = [], unitOf = new Map(head.map(e => [e, head]));
        if (items.length) unitOf.set(items.at(-1), head);
        for (const e of [...pool.flat(), ...add].sort((x, y) => x.seq - y.seq)) {
            const u = e.cont && unitOf.get(e.prev);
            if (u) u.push(e); else units.push([e]);
            unitOf.set(e, u || units.at(-1));
        }
        pool = [...(head.length ? [head] : []), ...bookShuffle(units, hashString(`${date}:${key}`))];
        busy = head.length > 0;
    };
    if (left.length) { regroup(left, BOOK_SHUFFLE); t = Math.max(cut, last + 2); }
    const joins = runs.filter(r => r.from > BOOK_POOLED);
    for (;;) {
        const F = j < joins.length ? bookDay(joins[j].from) : Infinity;
        if (pool.length && t < F) {
            days.push(t); items.push(pool[0].shift()); last = t; t += 2;
            busy = pool[0].length > 0;
            if (!busy) pool.shift();
            continue;
        }
        if (F === Infinity) break;
        if (!pool.length) t = Math.max(F + first, last + 2);
        regroup(joins[j].items, joins[j].from);
        j++;
    }
    return BOOK_PLAN[key] = {days, items, due: new Map(items.map((e, i) => [e, bookDate(days[i])]))};
}
/* For a (discipline, level, date): {item} when a textbook exercise is due, otherwise {eff}, the date the level's own
   rotation should use (the real date minus the textbook days so far). Null when the level has no textbook runs. */
function bookSlot(topic, level, date) {
    const plan = bookPlan(`${topic}|${level}`);
    if (!plan) return null;
    const d = bookDay(date), days = plan.days;
    let lo = 0, hi = days.length; // lo: the textbook days before d
    while (lo < hi) { const m = (lo + hi) >> 1; if (days[m] < d) lo = m + 1; else hi = m; }
    return days[lo] === d ? {item: plan.items[lo]} : {eff: bookDate(d - lo)};
}
/* The day an exercise appears in the daily rotation (for the Library list). */
function bookDue(e) {
    return bookPlan(`${e.topic}|level-${e.level}`)?.due.get(e) || null;
}

/* ---------- figures: the book's own images, with their caption ---------- */
const bookFigPath = (b, label) => `assets/open-materials/${b.id}/fig-${label.replace(/\./g, '-')}.png`;
function bookFigures(b, labels) {
    if (!labels?.length) return '';
    return labels.map(label => {
        const [w, h, alt, caption] = b.figures[label]; // caption: for a picture the book does not number
        return `<figure class="book-figure"><img src="${bookFigPath(b, label)}" width="${w}" height="${h}" alt="${alt.replace(/"/g, '&quot;')}" loading="lazy" decoding="async"><figcaption>${caption || `Figure ${label}`} · ${b.short}</figcaption></figure>`;
    }).join('');
}
/* How the book itself names an exercise: "exercise 1.3.12", "6, problem 12" or "section 1.7, worked example 1". */
const bookLabel = e => e.label;
/* The line under the answers, for problems with Boolean or bit answers or only drop-downs (others keep the page's default). */
function partsNote(parts) {
    const logic = parts.some(p => p.logic), bits = parts.some(p => p.bits);
    if (parts.every(p => p.choice)) return parts.length > 1 ? 'Pick one answer from each list.' : 'Pick one answer from the list.';
    if (!logic && !bits) return undefined;
    return [logic && 'Boolean expressions: <code>\'</code> after an input or bracket for NOT (<code>A\'</code>, <code>(AB)\'</code>), letters side by side for AND, <code>+</code> for OR, <code>^</code> for XOR. Answers are checked by truth table; where a simpler form is wanted, the feedback says so.',
        bits && 'Bits as a row of 0s and 1s, e.g. <code>0110</code>.'].filter(Boolean).join(' ');
}
/* The problem record the page shows, for the daily rotation and the Library alike. */
function bookProblem(e) {
    const b = e.book, ch = e.chapter;
    return {
        id: `book-${b.id}-${e.num}`, title: e.title, text: e.text, givens: e.givens || [], parts: e.parts, hints: e.hints, steps: e.steps, idea: e.idea,
        prerequisites: e.prereq, diagram: bookFigures(b, e.figs), minutes: e.minutes, verify: e.verify, note: e.note || partsNote(e.parts), bookRef: e.ref,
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
/* One of a few words, picked from a list (rises / falls / stays the same): shown as a drop-down, checked like btext.
   The options keep the order given, so list them in a natural order that does not give the answer away. */
const bchoice = (label, options, answer) => {
    if (!options.includes(answer)) throw new Error(`bchoice “${label}”: “${answer}” is not an option`);
    return {label, kind: 'text', choice: options, accept: [answer], show: answer, answer: 0, tolerance: 0};
};
const WORD_SAME = {purple: 'violet', grey: 'gray', y: 'yes', n: 'no'};
const normWords = s => String(s).toLowerCase().replace(/[-–—,;/]+|\.(?!\d)/g, ' ').trim().split(/\s+/).map(w => WORD_SAME[w] || w).join(' ');
/* A list of resistors in any order: "10k and 30 kΩ" matches "30k 10k"; "none" is an empty list. */
const bset = (label, items) => ({label, kind: 'text', set: true, accept: [items.length ? items.join(' ') : 'none'], show: items.length ? items.join(', ') : 'none', answer: 0, tolerance: 0, hint: 'e.g. 10k 30k, or none'});
const normSet = s => [...new Set(normWords(s).replace(/ω|ohms?/g, '').replace(/(\d)\s+k\b/g, '$1k').split(/\s+/).filter(w => w && w !== 'and'))].sort().join(' ');
/* A row of bits (a multiplexer's program, a column of outputs), typed with or without spaces. */
const bbits = (label, bits, hint = 'e.g. 0110') => ({label, kind: 'text', bits: true, accept: [bits], show: bits, hint, answer: 0, tolerance: 0});
const normBits = s => String(s).replace(/[\s,_]/g, '');

/* ---------- Boolean expressions (Kann), typed as A'B + C and checked by their truth table ----------
   Inputs by name (A, Q1 …, in any case); NOT as a trailing ' or a leading ! ~ ¬; AND by writing terms side by side or
   with * · & ∧; XOR with ^ or ⊕; OR with + | ∨; also the words and, or, xor, not; 0, 1 and brackets. Precedence,
   highest first: NOT, AND, XOR, OR. A leading "F =" is ignored. Inputs are listed most significant first, so row r of
   the truth table has input j equal to bit (n − 1 − j) of r. */
const LOGIC_SYMBOL = {"'": 'post', '’': 'post', '′': 'post', '`': 'post', '!': 'not', '~': 'not', '¬': 'not', '*': 'and', '·': 'and', '⋅': 'and', '&': 'and', '∧': 'and', '.': 'and', '×': 'and',
    '^': 'xor', '⊕': 'xor', '+': 'or', '|': 'or', '∨': 'or', '(': '(', '[': '(', ')': ')', ']': ')'};
function logicParse(text, vars) {
    const names = vars.map((v, i) => [v.toUpperCase(), i]).sort((a, b) => b[0].length - a[0].length), src = String(text).replace(/^[^=]*=/, ''), toks = [];
    for (let i = 0; i < src.length;) {
        const rest = src.slice(i), c = src[i], word = /^(and|or|xor|not)(?![a-z0-9])/i.exec(rest), v = names.find(([n]) => rest.slice(0, n.length).toUpperCase() === n);
        if (/\s/.test(c)) i++;
        else if (word) { toks.push(word[1].toLowerCase()); i += word[1].length; }
        else if (v) { toks.push({v: v[1]}); i += v[0].length; }
        else if (c === '0' || c === '1') { toks.push({c: Number(c)}); i++; }
        else if (LOGIC_SYMBOL[c]) { toks.push(LOGIC_SYMBOL[c]); i++; }
        else return {error: /[a-z]/i.test(c) ? `“${c}” is not one of the inputs ${vars.join(', ')}` : `“${c}” is not a logic symbol`};
    }
    let k = 0;
    const starts = t => t !== undefined && (typeof t === 'object' || t === '(' || t === 'not');
    const list = (op, next) => () => { const a = [next()]; while (toks[k] === op) { k++; a.push(next()); } return a.length > 1 ? {op, a} : a[0]; };
    const atom = () => {
        const t = toks[k++];
        if (t === undefined) throw 'it stops in the middle';
        if (typeof t === 'object') return 'v' in t ? {op: 'var', i: t.v} : {op: 'const', c: t.c};
        if (t === '(') { const x = or(); if (toks[k++] !== ')') throw 'a bracket is not closed'; return x; }
        throw t === ')' ? 'a bracket closes that was never opened' : 'an operator is missing something on one side';
    };
    const unary = () => { if (toks[k] === 'not') { k++; return {op: 'not', a: [unary()]}; } let x = atom(); while (toks[k] === 'post') { k++; x = {op: 'not', a: [x]}; } return x; };
    const and = () => { const a = [unary()]; for (;;) { if (toks[k] === 'and') { k++; a.push(unary()); } else if (starts(toks[k])) a.push(unary()); else break; } return a.length > 1 ? {op: 'and', a} : a[0]; };
    const or = list('or', list('xor', and));
    try {
        if (!toks.length) throw 'it is empty';
        const tree = or();
        if (k < toks.length) throw toks[k] === ')' ? 'a bracket closes that was never opened' : 'something is out of place';
        return {tree};
    } catch (e) { return {error: String(e)}; }
}
const logicEval = (t, row) => t.op === 'var' ? row[t.i] : t.op === 'const' ? t.c : t.op === 'not' ? 1 - logicEval(t.a[0], row)
    : t.op === 'and' ? Number(t.a.every(x => logicEval(x, row))) : t.op === 'or' ? Number(t.a.some(x => logicEval(x, row))) : t.a.reduce((s, x) => s ^ logicEval(x, row), 0);
const logicTable = (t, n) => Array.from({length: 2 ** n}, (_, r) => logicEval(t, Array.from({length: n}, (_, j) => (r >> (n - 1 - j)) & 1)));
/* Literals: how many times an input is written (A'B + AB' has four). */
const logicLits = t => t.op === 'var' ? 1 : t.op === 'const' ? 0 : t.a.reduce((s, x) => s + logicLits(x), 0);
/* A sum of different minterms, each product naming every input once. */
function logicDNF(t, n) {
    const seen = new Set();
    for (const term of t.op === 'or' ? t.a : [t]) {
        const got = new Map();
        for (const l of term.op === 'and' ? term.a : [term]) {
            const v = l.op === 'var' ? l : l.op === 'not' && l.a[0].op === 'var' ? l.a[0] : null;
            if (!v || got.has(v.i)) return false;
            got.set(v.i, l === v ? 1 : 0);
        }
        const key = [...got].sort((x, y) => x[0] - y[0]).map(x => x[1]).join('');
        if (got.size !== n || seen.has(key)) return false;
        seen.add(key);
    }
    return true;
}
/* Typeset: inputs with subscripts (Q1 → Q₁), NOT as a bar, XOR as ⊕; neighbouring bars kept apart. */
function logicTeX(t, vars, outer = 0) {
    const rank = {or: 1, xor: 2, and: 3};
    if (t.op === 'var') return vars[t.i].replace(/^([A-Za-z]+)(\d+)$/, '$1_{$2}').replace(/^([A-Z])([a-z]+)$/, '$1_{\\text{$2}}');
    if (t.op === 'const') return String(t.c);
    if (t.op === 'not') return `\\overline{${logicTeX(t.a[0], vars)}}`;
    const s = t.a.map(x => logicTeX(x, vars, rank[t.op])).reduce((acc, x) => !acc ? x : acc + (t.op === 'or' ? ' + ' : t.op === 'xor' ? ' \\oplus ' : /^\\overline|^\(/.test(x) || /\}$/.test(acc) ? '\\,' : '') + x, '');
    return rank[t.op] < outer ? `(${s})` : s;
}
/* A Boolean expression part: blogic(label, inputs, answer, {dc, form, lits, avoid}). The answer is the book's
   expression as typed; a typed one is right when its truth table matches on every row except the don't-cares (dc).
   form 'min' (the default) also asks for no more literals than lits, the fewest any sum of products needs (the tests
   confirm it; a factored or XOR form may use fewer); 'dnf' asks for a sum of minterms; 'any' takes any equal
   expression. avoid lists what the answer may not use, so that the question typed back is not an answer: 'xor',
   'const' (0 or 1) or 'bar' (a NOT over more than one input). */
function blogic(label, vars, show, o = {}) {
    const {tree, error} = logicParse(show, vars);
    if (error) throw new Error(`blogic “${show}”: ${error}`);
    const hint = vars.length > 1 ? `e.g. ${vars[0]}'${vars[1]} + ${vars.at(-1)}` : `e.g. ${vars[0]}'`;
    return {label, kind: 'text', accept: [show], show, tex: logicTeX(tree, vars), hint, answer: 0, tolerance: 0,
        logic: {vars, table: logicTable(tree, vars.length), dc: o.dc || [], form: o.form || 'min', lits: o.lits ?? logicLits(tree), avoid: o.avoid || []}};
}
const logicUses = (t, what) => (what === 'xor' && t.op === 'xor') || (what === 'const' && t.op === 'const') || (what === 'bar' && t.op === 'not' && t.a[0].op !== 'var')
    || (t.a || []).some(x => logicUses(x, what));
const LOGIC_AVOID = {xor: 'without ⊕', const: 'without the constants 0 and 1', bar: 'with NOT only on single inputs (no bar over a group)'};
/* Whether a typed expression answers a logic part, and if not, what to say: unreadable, a row where it differs, not
   in minterm form, or more literals than needed. */
function logicCheck(p, raw) {
    const L = p.logic, n = L.vars.length;
    if (!String(raw || '').trim()) return {ok: false, msg: 'Enter an expression.'};
    const r = logicParse(raw, L.vars);
    if (r.error) return {ok: false, msg: `Could not read this: ${r.error}. Write the inputs by name, ' for NOT, + for OR, ^ for XOR, and AND by writing terms side by side, as in ${p.hint.slice(5)}.`};
    const got = logicTable(r.tree, n), dc = new Set(L.dc), off = got.map((_, i) => i).filter(i => !dc.has(i) && got[i] !== L.table[i]);
    if (off.length) {
        const at = L.vars.map((v, j) => `${v} = ${(off[0] >> (n - 1 - j)) & 1}`).join(', ');
        return {ok: false, msg: `Not the same function: it differs in ${off.length} of the ${got.length - dc.size} rows${dc.size ? ' that matter' : ''}, for example at ${at}.`};
    }
    const used = (L.avoid || []).find(w => logicUses(r.tree, w));
    if (used) return {ok: false, msg: `Right function. Now write it ${LOGIC_AVOID[used]}.`};
    if (L.form === 'dnf' && !logicDNF(r.tree, n)) return {ok: false, msg: `Right function. Now write it as a sum of minterms, each product naming every input (${L.vars.join(', ')}) once.`};
    const lits = logicLits(r.tree);
    if (L.form === 'min' && lits > L.lits) return {ok: false, msg: L.lits === 0 ? `Right function, but it can be simpler: it is a constant, so a single 0 or 1 is enough.` : `Right function, but it can be simpler: this has ${lits} literal${lits === 1 ? '' : 's'} and ${L.lits} ${L.lits === 1 ? 'is' : 'are'} enough.`};
    return {ok: true, msg: ''};
}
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
