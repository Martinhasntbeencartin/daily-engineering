/* Topics, levels and the router that picks the generator for a (topic, date, level) selection. */
const TOPICS = [
    {id: 'circuits', name: 'Circuit analysis', sub: 'Networks, transients & phasors', icon: '⌁', group: 'circuits-electronics'},
    {id: 'electronics', name: 'Electronics', sub: 'Devices, amplifiers & oscillators', icon: '⋈', group: 'circuits-electronics'},
    {id: 'digital', name: 'Digital logic', sub: 'Boolean algebra, codes & timing', icon: '01', group: 'circuits-electronics'},
    {id: 'measurement', name: 'Measurement', sub: 'Noise, uncertainty & estimation', icon: '⊙', group: 'circuits-electronics'},
    {id: 'signals', name: 'Signals & systems', sub: 'Transforms, filters & sampling', icon: '∿', group: 'signals-control'},
    {id: 'control', name: 'Control systems', sub: 'Feedback, stability & optimal control', icon: '⊞', group: 'signals-control'},
    {id: 'sensors', name: 'Sensors & estimation', sub: 'Encoders, IMUs, filtering & fusion', icon: '◎', group: 'signals-control'},
    {id: 'power', name: 'Power systems', sub: 'AC power, machines & grids', icon: 'ϟ', group: 'power-em'},
    {id: 'motors', name: 'Motors & drives', sub: 'DC & brushless motors, gearing', icon: '⊛', group: 'power-em'},
    {id: 'fields', name: 'Electromagnetism', sub: 'Fields, waves & antennas', icon: 'Φ', group: 'power-em'},
    {id: 'infotheory', name: 'Information theory', sub: 'Entropy, coding & capacity', icon: 'H', group: 'comms'},
    {id: 'modulation', name: 'Modulation & coding', sub: 'QAM, error rates & channel codes', icon: '⁘', group: 'comms'},
    {id: 'linkbudget', name: 'Antennas & link budgets', sub: 'Path loss, noise & arrays', icon: '⟟', group: 'comms'},
    {id: 'rfcircuits', name: 'RF circuits & matching', sub: 'Transmission lines, matching & amplifiers', icon: 'Γ', group: 'comms'}
];
/* Difficulty tiers, easiest first. The generators and the curated bank are keyed on these ids, and the
   ids seed each day's choice, so they never change even when the public levels below regroup them. */
const TIERS = ['advanced', 'university', 'challenge', 'expert', 'mastery'];
const CURATED_TIER = 'advanced';
/* The four levels people choose from. A level with several tiers rotates through them day by day. */
const LEVELS = [
    {id: 'level-1', tag: 'Level 1', name: 'Insight', tiers: ['advanced'], description: 'Exact answers using optimisation and transforms.', time: '20–40 min'},
    {id: 'level-2', tag: 'Level 2', name: 'Advanced', tiers: ['university'], description: 'Model systems and solve coupled equations.', time: '30–50 min'},
    {id: 'level-3', tag: 'Level 3', name: 'Challenge', tiers: ['challenge'], description: 'Nonlinear systems and design constraints.', time: '45–75 min'},
    {id: 'level-4', tag: 'Level 4', name: 'Expert', tiers: ['expert', 'mastery'], description: 'Graduate-level analysis and design, up to research grade.', time: '60–150 min'}
];
/* The public level that serves a tier (used to file progress saved under the old tier ids). */
const levelOfTier = tier => LEVELS.find(l => l.tiers.includes(tier));
const fmt = n => Number(n.toPrecision(5)).toString();
/* tolerance is relative; abs is an optional absolute floor for answers that can be close to zero. */
const part = (label, answer, unit, tolerance=.01, abs=0) => ({label, answer, unit, tolerance, abs});

/* Extra problem types per topic and tier, filled in by js/types-*.js. makeTierExercise rotates each tier's original
   generator with its extra types, one type a day; Level 4's two tiers take turns day by day, so their types advance
   every second day. Each type draws its values from dayGrid, indexed by how many times that type has appeared (not by
   the calendar day), so every combination of its grid is used and none repeats within a year. */
const EXTRA_TYPES = {};
const addTypes = (topic, tier, ...makers) => ((EXTRA_TYPES[topic] ||= {})[tier] ||= []).push(...makers);
/* Which type a (topic, tier) shows on a date, and that type's appearance number written as a date for dayGrid. */
function typeSlot(topic, date, tier) {
    const list = EXTRA_TYPES[topic]?.[tier];
    if (!list?.length) return null;
    const day = Math.floor(Date.parse(date + 'T00:00:00Z') / 86400000), n = list.length + 1, every = tier === 'expert' || tier === 'mastery' ? 2 : 1;
    const s = Math.floor(day / every) + hashString(topic + tier) % n, k = (s % n + n) % n, count = Math.floor(s / n);
    return {maker: k ? list[k - 1] : null, date: new Date(count * 86400000).toISOString().slice(0, 10)};
}
/* What every extra type shares: the day's values (grid, salted by the type) and the problem record. */
function typeKit(topic, tier, name, date, reading) {
    const salt = hashString(`${topic}:${tier}:${name}`);
    return {grid: (...lists) => dayGrid(date, salt, ...lists), q: o => ({id: `${topic}-${tier}-${name}`, source: reading ? {reading} : undefined, ...o})};
}

/* Builds the problem for one tier. Exposed separately so tests can reach every tier on every date. */
function makeTierExercise(topic, date, tier) {
    if (!TOPICS.some(t => t.id === topic) || !TIERS.includes(tier))
        throw Error('Unknown challenge selection');
    if (tier === CURATED_TIER)
        return makeBankExercise(topic, date, tier);
    const slot = typeSlot(topic, date, tier);
    if (slot) {
        if (slot.maker) return slot.maker(slot.date, tier, topic);
        date = slot.date; // the original generator, also stepped once per appearance
    }
    if (topic === 'motors' || topic === 'sensors')
        return makeMotorSensorExercise(topic, date, tier);
    if (TOPICS.find(t => t.id === topic).group === 'comms')
        return makeCommsExercise(topic, date, tier);
    if (tier === 'expert' || tier === 'mastery')
        return makeExpertExercise(topic, date, tier);
    return makeHardExercise(topic, date, tier);
}
/* Today's problem for a (topic, level). Topics are offset so a rotating level mixes its tiers on any one day. */
function makeExercise(topic, date, level='level-1') {
    const L = LEVELS.find(l => l.id === level);
    if (!L || !TOPICS.some(t => t.id === topic))
        throw Error('Unknown challenge selection');
    // Textbook exercises (js/books.js) take alternate days from their start date; the level's own rotation then
    // runs on a compressed calendar, so it continues where it left off.
    const slot = typeof bookSlot === 'function' ? bookSlot(topic, level, date) : null;
    if (slot?.item) return {...bookProblem(slot.item), level: `${L.tag} · ${L.name}`, curated: false};
    if (slot) date = slot.eff;
    const day = Math.floor(Date.parse(date + 'T00:00:00Z') / 86400000), tier = L.tiers[((day + hashString(topic)) % L.tiers.length + L.tiers.length) % L.tiers.length];
    return {...makeTierExercise(topic, date, tier), level: `${L.tag} · ${L.name}`, minutes: L.time, curated: tier === CURATED_TIER};
}
