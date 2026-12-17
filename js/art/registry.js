// Merges every object/theme library into one registry and lints it.
import { OBJECTS_CORE } from './objects-core.js';
import { OBJECTS_A } from './objects-a.js';
import { OBJECTS_B } from './objects-b.js';
import { OBJECTS_C } from './objects-c.js';
import { THEMES } from './themes.js';
import { COLOR_NAMES } from './palette.js';

export const OBJECT_LIST = [...OBJECTS_CORE, ...OBJECTS_A, ...OBJECTS_B, ...OBJECTS_C]
  .filter((o) => !o.disabled);
export const OBJECTS = Object.fromEntries(OBJECT_LIST.map((o) => [o.id, o]));
export { THEMES };
export const THEME_MAP = Object.fromEntries(THEMES.map((t) => [t.id, t]));

for (const o of OBJECT_LIST) {
  if (o.colorable && !o.colors) o.colors = COLOR_NAMES.slice();
  o.synonyms = o.synonyms || [];
}

/** Returns a list of problems; an empty list means the library is consistent. */
export function lintRegistry() {
  const problems = [];
  const owner = new Map(); // word -> id
  const claim = (word, id, kind) => {
    const w = word.toLowerCase().trim();
    if (!w) return;
    if (owner.has(w) && owner.get(w) !== id) problems.push(`word "${w}" (${kind} of ${id}) already belongs to ${owner.get(w)}`);
    else owner.set(w, id);
  };
  const ids = new Set();
  for (const o of OBJECT_LIST) {
    if (ids.has(o.id)) problems.push(`duplicate id ${o.id}`);
    ids.add(o.id);
    for (const k of ['label', 'plural', 'category', 'w', 'h', 'place', 'themes', 'draw']) {
      if (o[k] === undefined) problems.push(`${o.id} missing ${k}`);
    }
    claim(o.label, o.id, 'label');
    claim(o.plural, o.id, 'plural');
    o.synonyms.forEach((s) => claim(s, o.id, 'synonym'));
    let svg = '';
    try {
      svg = o.draw({ main: '#e23b3b', dark: '#a00', light: '#f88', ink: '#000', sw: 3, colorName: 'red', num: 42, hour: 3, r: 0.5 });
    } catch (e) { problems.push(`${o.id} draw() threw ${e.message}`); }
    if (/\sid=|<defs|<clipPath|<mask|<use|<style|<image/i.test(svg)) problems.push(`${o.id} uses a forbidden SVG feature`);
    if (o.numbered && !svg.includes('42')) problems.push(`${o.id} is numbered but does not render c.num`);
  }
  return problems;
}
