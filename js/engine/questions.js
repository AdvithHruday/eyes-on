// Question generator — every question is derived from the scene graph, so each has exactly one true answer.
import { OBJECTS, OBJECT_LIST } from '../art/registry.js';
import { COLOR_NAMES } from '../art/palette.js';
import { makeRng } from '../core/rng.js';
import { typesIn, themeVocabulary, confusableWith, cellOf } from './scene.js';

export const SKILLS = {
  memory:     { name: 'Recall',     icon: '◎', blurb: 'How much of a scene you can bring back on your own.' },
  detail:     { name: 'Detail',     icon: '◇', blurb: 'Colours, numbers, counts — the small facts.' },
  spatial:    { name: 'Spatial',    icon: '⌖', blurb: 'Where things were, and in what layout.' },
  change:     { name: 'Change',     icon: '⟲', blurb: 'Spotting what is different between two looks.' },
  discipline: { name: 'Discipline', icon: '⊘', blurb: 'Not "seeing" things that were never there.' },
};

const CAT_WORDS = {
  person: ['person', 'people'], vehicle: ['vehicle', 'vehicles'], animal: ['animal', 'animals'],
  aircraft: ['aircraft', 'aircraft'], boat: ['boat or ship', 'boats and ships'],
};

const the = (o) => `the ${o.label}`;
// Plural-only nouns ("glasses", "keys") need "a pair of …" / "were" to read naturally.
export const UNIT = { glasses: 'pair', scissors: 'pair', binoculars: 'pair', boots: 'pair', headphones: 'pair', dice: 'pair', keys: 'set' };
const isPl = (o) => !!UNIT[o.id] && !o.colorPart;
const be = (o) => (isPl(o) ? 'were' : 'was');
const aOne = (o) => (UNIT[o.id] ? `a ${UNIT[o.id]} of ${o.label}` : `${/^[aeiou]/i.test(o.label) ? 'an' : 'a'} ${o.label}`);
// Objects whose fixed-colour parts are large (lenses) ask about the coloured part explicitly.
const COLOR_ASK = { glasses: 'were the frames of the glasses' };
const many = (o) => (UNIT[o.id] ? `${UNIT[o.id]}s of ${o.label}` : o.plural);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const plural = (o, n) => (n === 1 ? o.label : o.plural);

/** Colour options: correct + 3 distractors; colour-blind mode never pairs red with green. */
function colorOptions(rng, correct, allowed, cbSafe) {
  let pool = allowed.filter((c) => c !== correct);
  if (cbSafe) {
    const clash = { red: ['green', 'orange'], green: ['red', 'orange'], orange: ['red', 'green'], blue: ['purple'], purple: ['blue'] };
    pool = pool.filter((c) => !(clash[correct] || []).includes(c));
  }
  const picks = rng.sample(pool, 3);
  if (cbSafe) {
    // also avoid red+green both being distractors
    if (picks.includes('red') && picks.includes('green')) {
      const alt = pool.find((c) => !picks.includes(c) && c !== 'red' && c !== 'green');
      if (alt) picks[picks.indexOf('green')] = alt;
    }
  }
  return rng.shuffle([correct, ...picks]).map((c) => ({ value: c, label: cap(c), swatch: c }));
}

function numberOptions(rng, n, min = 0) {
  const offset = rng.int(0, 3);
  let start = Math.max(min, n - offset);
  return [0, 1, 2, 3].map((i) => start + i).map((v) => ({ value: v, label: String(v) }));
}

function numOptions(rng, n) {
  const s = new Set([n]);
  const swap = n >= 10 && n % 10 !== Math.floor(n / 10) ? (n % 10) * 10 + Math.floor(n / 10) : null;
  if (swap && swap >= 2) s.add(swap);
  const near = [n + 1, n - 1, n + 10, n - 10, n + 2, n - 2].filter((v) => v >= 2 && v <= 99);
  for (const v of rng.shuffle(near)) { if (s.size >= 3) break; s.add(v); }
  while (s.size < 4) s.add(rng.int(2, 99));
  return rng.shuffle([...s]).map((v) => ({ value: v, label: String(v) }));
}

/** An absent object that is believable for the theme and not confusable with anything present. */
function pickLure(rng, scene, exclude = new Set()) {
  const present = new Set(scene.items.map((i) => i.id));
  const banned = new Set(exclude);
  for (const id of present) { banned.add(id); confusableWith(id).forEach((x) => banned.add(x)); }
  let pool = themeVocabulary(scene.theme).filter((o) => !banned.has(o.id));
  if (pool.length < 2) pool = OBJECT_LIST.filter((o) => !banned.has(o.id));
  return pool.length ? rng.pick(pool) : null;
}

/**
 * Build a question set.
 * opts: { n=10, seed, focus: Set(ids) prefer these as targets (items the player missed),
 *         cbSafe, mix: { color, count, number, presence, which, locate, leftOf } }
 */
export function buildQuestions(scene, opts = {}) {
  const n = opts.n ?? 10;
  const rng = makeRng('q:' + (opts.seed ?? scene.seed));
  const types = typesIn(scene);
  const focus = opts.focus || new Set();
  const usedTargets = new Map(); // id -> times used as a target
  const qs = [];
  const prefer = (list) => {
    // missed items first, then least-used targets, then random
    return rng.shuffle(list).sort((a, b) =>
      (focus.has(b.id) - focus.has(a.id)) || ((usedTargets.get(a.id) || 0) - (usedTargets.get(b.id) || 0)));
  };
  const use = (id) => usedTargets.set(id, (usedTargets.get(id) || 0) + 1);

  const makers = {
    color: () => {
      const c = prefer(types.filter((t) => t.n === 1 && OBJECTS[t.id].colorable && !usedTargets.has('c:' + t.id)));
      if (!c.length) return null;
      const t = c[0]; const o = OBJECTS[t.id]; const it = t.items[0];
      use(t.id); usedTargets.set('c:' + t.id, 1);
      const what = COLOR_ASK[o.id] || (o.colorPart ? `was ${the(o)}'s ${o.colorPart}` : `${be(o)} ${the(o)}`);
      return { kind: 'color', skill: 'detail', target: t.id, prompt: `What colour ${what}?`,
        icon: t.id, options: colorOptions(rng, it.color, o.colors, opts.cbSafe), answer: it.color };
    },
    count: () => {
      const multi = types.filter((t) => t.n >= 2 && !usedTargets.has('n:' + t.id));
      const cats = {};
      for (const it of scene.items) { const cat = OBJECTS[it.id].category; if (CAT_WORDS[cat]) cats[cat] = (cats[cat] || 0) + 1; }
      const catChoices = Object.entries(cats).filter(([c, k]) => k >= 2 && !usedTargets.has('cat:' + c));
      if (multi.length && (rng.chance(0.6) || !catChoices.length)) {
        const t = rng.pick(multi); const o = OBJECTS[t.id];
        usedTargets.set('n:' + t.id, 1); use(t.id);
        return { kind: 'count', skill: 'detail', target: t.id, prompt: `How many ${many(o)} were there?`, icon: t.id,
          options: numberOptions(rng, t.n, 1), answer: t.n };
      }
      if (catChoices.length) {
        const [cat, k] = rng.pick(catChoices);
        usedTargets.set('cat:' + cat, 1);
        return { kind: 'count', skill: 'detail', prompt: `How many ${CAT_WORDS[cat][1]} were in the scene in total?`,
          options: numberOptions(rng, k, 1), answer: k };
      }
      return null;
    },
    number: () => {
      const c = prefer(types.filter((t) => t.n === 1 && (OBJECTS[t.id].numbered || OBJECTS[t.id].clock) && !usedTargets.has('#:' + t.id)));
      if (!c.length) return null;
      const t = c[0]; const o = OBJECTS[t.id]; const it = t.items[0];
      usedTargets.set('#:' + t.id, 1); use(t.id);
      if (o.clock) {
        const hours = new Set([it.hour]);
        const near = [it.hour + 1, it.hour - 1, it.hour + 6, it.hour + 3, it.hour - 3].map((h) => ((h - 1 + 120) % 12) + 1);
        for (const h of rng.shuffle(near)) { if (hours.size >= 4) break; hours.add(h); }
        return { kind: 'clock', skill: 'detail', target: t.id, prompt: `What time did ${the(o)} show?`, icon: t.id,
          options: rng.shuffle([...hours]).map((h) => ({ value: h, label: `${h} o'clock` })), answer: it.hour };
      }
      return { kind: 'number', skill: 'detail', target: t.id, prompt: `What number was on ${the(o)}?`, icon: t.id,
        options: numOptions(rng, it.num), answer: it.num };
    },
    yes: () => makers.presence(true),
    no: () => makers.presence(false),
    presence: (force) => {
      const wantYes = force === undefined ? rng.chance(0.5) : force;
      if (wantYes) {
        const c = prefer(types.filter((t) => !usedTargets.has('p:' + t.id)));
        if (c.length) {
          const t = c[0]; usedTargets.set('p:' + t.id, 1); use(t.id);
          const o = OBJECTS[t.id];
          return { kind: 'presence', skill: 'discipline', target: t.id, present: true,
            prompt: `Was there ${aOne(o)} in the scene?`, icon: null,
            options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }], answer: 'yes' };
        }
      }
      const lure = pickLure(rng, scene, new Set([...usedTargets.keys()].filter((k) => k.startsWith('l:')).map((k) => k.slice(2))));
      if (!lure) return null;
      usedTargets.set('l:' + lure.id, 1);
      return { kind: 'presence', skill: 'discipline', target: lure.id, present: false,
        prompt: `Was there ${aOne(lure)} in the scene?`, icon: null,
        options: [{ value: 'yes', label: 'Yes' }, { value: 'no', label: 'No' }], answer: 'no' };
    },
    which: () => {
      // "Which of these was NOT in the scene?" — 3 present + 1 believable absent
      if (types.length < 3 || usedTargets.has('which')) return null;
      usedTargets.set('which', 1);
      const present = rng.sample(types, 3).map((t) => t.id);
      const lure = pickLure(rng, scene);
      if (!lure) return null;
      const colorFor = (id) => { const t = types.find((x) => x.id === id); return t ? t.items[0].color : undefined; };
      const opts2 = rng.shuffle([...present, lure.id]).map((id) => ({ value: id, label: cap(OBJECTS[id].label), icon: id, iconColor: colorFor(id) || (OBJECTS[id].colorable ? rng.pick(OBJECTS[id].colors) : undefined) }));
      return { kind: 'which', skill: 'memory', prompt: 'Which of these was NOT in the scene?', options: opts2, answer: lure.id };
    },
    locate: () => {
      const c = prefer(types.filter((t) => t.n === 1 && cellOf(t.items[0]) !== null && !usedTargets.has('g:' + t.id)));
      if (!c.length) return null;
      const t = c[0]; usedTargets.set('g:' + t.id, 1); use(t.id);
      const o = OBJECTS[t.id];
      return { kind: 'locate', skill: 'spatial', target: t.id, prompt: `Where ${be(o)} ${the(o)}? Tap the area.`, icon: t.id,
        options: [0, 1, 2, 3, 4, 5, 6, 7, 8].map((v) => ({ value: v, label: String(v + 1) })), answer: cellOf(t.items[0]) };
    },
    leftOf: () => {
      const singles = types.filter((t) => t.n === 1);
      const pairs = [];
      for (let i = 0; i < singles.length; i++) for (let j = i + 1; j < singles.length; j++) {
        const a = singles[i].items[0], b = singles[j].items[0];
        const ax = (a.box.x0 + a.box.x1) / 2, bx = (b.box.x0 + b.box.x1) / 2;
        if (Math.abs(ax - bx) > 140) pairs.push([singles[i], singles[j], ax < bx]);
      }
      const fresh = pairs.filter(([a, b]) => !usedTargets.has('lr:' + a.id + b.id));
      if (!fresh.length) return null;
      const [a, b, aLeft] = rng.pick(fresh);
      usedTargets.set('lr:' + a.id + b.id, 1);
      const askLeft = rng.chance(0.5);
      const ans = askLeft ? (aLeft ? a.id : b.id) : (aLeft ? b.id : a.id);
      return { kind: 'leftOf', skill: 'spatial', prompt: `Which was further ${askLeft ? 'LEFT' : 'RIGHT'}?`,
        options: rng.shuffle([a.id, b.id]).map((id) => ({ value: id, label: cap(OBJECTS[id].label), icon: id, iconColor: types.find((t) => t.id === id).items[0].color })),
        answer: ans };
    },
  };

  const mix = opts.mix || { color: 2, number: 1, count: 1, presence: 2, which: 1, locate: 2, leftOf: 1 };
  const plan = [];
  for (const [k, v] of Object.entries(mix)) for (let i = 0; i < v; i++) plan.push(k);
  // fill order: planned kinds, then fallbacks until we have n
  const fallbacks = ['color', 'presence', 'locate', 'leftOf', 'count', 'number', 'presence', 'color', 'locate', 'presence'];
  for (const k of plan) { if (qs.length >= n) break; const q = makers[k](); if (q) qs.push(q); }
  let g = 0;
  while (qs.length < n && g < 60) { const q = makers[fallbacks[g % fallbacks.length]](); if (q) qs.push(q); g++; }
  return rng.shuffle(qs).map((q, i) => ({ ...q, n: i + 1 }));
}
