// Free-recall matcher: turns what a player typed into hits, intrusions (false alarms) and unknown words.
import { OBJECT_LIST, OBJECTS } from '../art/registry.js';
import { COLOR_NAMES } from '../art/palette.js';

// Generic words a player may type for several objects. Takes precedence over single ownership.
const GENERIC = {
  bag: ['handbag', 'backpack', 'suitcase', 'sack'], bags: ['handbag', 'backpack', 'suitcase', 'sack'],
  box: ['crate', 'parcel', 'toolbox', 'safe'], boxes: ['crate', 'parcel', 'toolbox', 'safe'],
  person: ['man', 'woman', 'soldier'], people: ['man', 'woman', 'soldier'], human: ['man', 'woman', 'soldier'], humans: ['man', 'woman', 'soldier'],
  kid: ['man', 'woman'], child: ['man', 'woman'],
  vehicle: ['car', 'truck', 'jeep', 'bus', 'motorbike', 'bicycle', 'forklift', 'tank'],
  vehicles: ['car', 'truck', 'jeep', 'bus', 'motorbike', 'bicycle', 'forklift', 'tank'],
  animal: ['dog', 'cat', 'bird', 'seagull', 'chicken', 'goat', 'cow'], animals: ['dog', 'cat', 'bird', 'seagull', 'chicken', 'goat', 'cow'],
  light: ['street_lamp', 'desk_lamp', 'flashlight'], lights: ['street_lamp', 'desk_lamp', 'flashlight'],
  fruit: ['fruit_basket', 'apple', 'banana', 'watermelon', 'fruit_cart'], fruits: ['fruit_basket', 'apple', 'banana', 'watermelon', 'fruit_cart'],
  boat: ['boat', 'sailboat', 'ship'], boats: ['boat', 'sailboat', 'ship'],
  plane: ['jet'], aeroplane: ['jet'], aircraft: ['jet', 'helicopter', 'drone'],
  balloon: ['balloon', 'hot_air_balloon'], balloons: ['balloon', 'hot_air_balloon'],
  bird: ['bird', 'seagull'], birds: ['bird', 'seagull'],
  can: ['trash_can', 'jerrycan'], drink: ['bottle', 'mug'],
};

const STOP = new Set(['a', 'an', 'the', 'some', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
  'few', 'many', 'several', 'lots', 'of', 'with', 'on', 'in', 'at', 'near', 'by', 'and', 'there', 'was', 'were', 'is', 'big', 'small',
  'little', 'large', 'tall', 'short', 'old', 'new', 'left', 'right', 'top', 'bottom', 'middle', 'centre', 'center', 'side', 'i', 'saw',
  'think', 'maybe', 'probably', 'like', 'dark', 'light-coloured', 'bright', 'grey', 'gray', 'pink', 'brown', 'golden', 'silver',
  ...COLOR_NAMES]);

const DONT_KNOW = /^(i\s*)?(don'?t|dont|do not|cant|can'?t|cannot)\s*(know|remember|recall|rember|remeber)|^(idk|dk|no ?idea|nothing|none|nil|nope|n\/a|na|not sure|forgot|i forgot|blank|\?+)$/i;

function norm(s) {
  return s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9'\- ]+/g, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
}
function singular(w) {
  if (w.length > 4 && w.endsWith('ies')) return w.slice(0, -3) + 'y';
  if (w.length > 4 && /(ches|shes|xes|ses)$/.test(w)) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
  return w;
}
export function levenshtein(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}
const tol = (len) => (len >= 8 ? 2 : len >= 4 ? 1 : 0);

// phrase (normalised, singular words) -> array of ids
let VOCAB = null;
function vocab() {
  if (VOCAB) return VOCAB;
  VOCAB = new Map();
  const put = (phrase, ids) => {
    const p = norm(phrase).split(' ').map(singular).join(' ');
    if (!p) return;
    VOCAB.set(p, [...new Set([...(VOCAB.get(p) || []), ...ids])]);
  };
  for (const o of OBJECT_LIST) {
    for (const w of [o.label, o.plural, o.id.replace(/_/g, ' '), ...(o.synonyms || [])]) {
      if (!GENERIC[norm(w)]) put(w, [o.id]);
    }
  }
  for (const [w, ids] of Object.entries(GENERIC)) put(w, ids.filter((id) => OBJECTS[id]));
  return VOCAB;
}

/** Split the typed text into entries (one thing per line/comma). */
export function splitEntries(text) {
  return text.split(/[\n,;/]+|\band\b|&|\+/i).map((s) => s.trim()).filter(Boolean);
}

/** Resolve one typed entry to candidate ids ([] when unrecognised). */
export function resolveEntry(entry) {
  const V = vocab();
  const words = norm(entry).split(' ').filter((w) => w && !STOP.has(w) && !/^\d+$/.test(w)).map(singular);
  if (!words.length) return { ids: [], words };
  // 1. longest exact phrase inside the entry
  for (let len = Math.min(4, words.length); len >= 1; len--) {
    for (let i = 0; i + len <= words.length; i++) {
      const p = words.slice(i, i + len).join(' ');
      if (V.has(p)) return { ids: V.get(p), words, matched: p };
    }
  }
  // 2. fuzzy (typos) against single-word and joined two-word vocabulary
  let best = null;
  const tries = [...words, ...words.slice(0, -1).map((w, i) => w + words[i + 1])];
  for (const w of tries) {
    const t = tol(w.length);
    if (!t) continue;
    for (const [p, ids] of V) {
      const pj = p.replace(/ /g, '');
      if (Math.abs(pj.length - w.length) > t) continue;
      const d = levenshtein(w, pj);
      if (d <= t && (!best || d < best.d)) best = { d, ids, matched: p };
    }
  }
  return best ? { ids: best.ids, words, matched: best.matched, fuzzy: true } : { ids: [], words };
}

/**
 * Score free recall against a scene.
 * Returns { empty, dontKnow, entries:[{text, ids, result:'hit'|'intrusion'|'unknown'|'repeat', id}], hits:Set(ids), intrusions:[ids], total }
 */
export function matchRecall(text, scene) {
  const raw = (text || '').trim();
  const res = { empty: !raw, dontKnow: false, entries: [], hits: new Set(), intrusions: [], unknown: [], total: 0 };
  const present = new Set(scene.items.map((i) => i.id));
  res.total = present.size;
  if (!raw) return res;
  if (DONT_KNOW.test(norm(raw)) || DONT_KNOW.test(raw.toLowerCase().trim())) { res.dontKnow = true; return res; }
  const seenIntr = new Set();
  for (const e of splitEntries(raw)) {
    if (DONT_KNOW.test(norm(e))) continue;
    const r = resolveEntry(e);
    if (!r.ids.length) { res.entries.push({ text: e, result: 'unknown' }); res.unknown.push(e); continue; }
    const hit = r.ids.find((id) => present.has(id) && !res.hits.has(id));
    if (hit) { res.hits.add(hit); res.entries.push({ text: e, result: 'hit', id: hit }); continue; }
    if (r.ids.some((id) => present.has(id))) { res.entries.push({ text: e, result: 'repeat' }); continue; }
    const key = r.ids.join('|');
    if (!seenIntr.has(key)) { seenIntr.add(key); res.intrusions.push(r.ids[0]); }
    res.entries.push({ text: e, result: 'intrusion', id: r.ids[0] });
  }
  return res;
}

/** 0..1 recall score: share of distinct types recalled, minus half an item per intrusion. */
export function recallScore(m) {
  if (m.empty || m.dontKnow || !m.total) return 0;
  const raw = (m.hits.size - 0.5 * m.intrusions.length) / m.total;
  return Math.max(0, Math.min(1, raw));
}
