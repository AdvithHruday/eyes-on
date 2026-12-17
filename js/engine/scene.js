// Scene generator: builds a scene graph (the exact answer key) and renders it to SVG.
import { OBJECTS, OBJECT_LIST, THEME_MAP } from '../art/registry.js';
import { colorCtx, MAT } from '../art/palette.js';
import { makeRng } from '../core/rng.js';

export const W = 600, H = 800;
const OCCLUDE_MAX = 0.14;   // max fraction of an object's box that may be covered by another
const GAP = 14;             // min horizontal gap between objects in a lane (scene units)

/** Groups of objects a player could reasonably confuse; never used as lures for each other. */
export const CONFUSABLE = [
  ['bicycle', 'motorbike'], ['handbag', 'backpack', 'suitcase', 'sack'], ['boat', 'sailboat', 'ship'],
  ['bird', 'seagull'], ['mug', 'bottle'], ['book', 'notebook'], ['bucket', 'trash_can'],
  ['barrel', 'gas_cylinder', 'jerrycan'], ['car', 'jeep', 'truck', 'bus'], ['man', 'woman', 'soldier'],
  ['jet', 'drone'], ['desk_lamp', 'street_lamp', 'flashlight'], ['crate', 'parcel', 'safe', 'toolbox'],
  ['map', 'envelope', 'calendar', 'picture_frame'], ['phone', 'radio'], ['helmet', 'cap'],
  ['balloon', 'hot_air_balloon'], ['goat', 'cow', 'dog', 'cat'], ['apple', 'fruit_basket', 'banana', 'watermelon'],
  ['chair', 'bench'], ['signpost', 'flag'], ['tire', 'football'], ['life_ring', 'tire'],
];
export function confusableWith(id) {
  const s = new Set();
  for (const g of CONFUSABLE) if (g.includes(id)) g.forEach((x) => s.add(x));
  s.delete(id);
  return s;
}

function boxOf(o, x, y, s) { // x = centre, y = baseline
  const w = o.w * s, h = o.h * s;
  return { x0: x - w / 2, y0: y - h, x1: x + w / 2, y1: y };
}
function overlapArea(a, b) {
  const w = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0);
  const h = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
  return w > 0 && h > 0 ? w * h : 0;
}
const area = (b) => (b.x1 - b.x0) * (b.y1 - b.y0);

/** Objects usable in a theme lane. */
export function candidatesFor(themeId, place) {
  return OBJECT_LIST.filter((o) => o.themes.includes(themeId) && o.place.includes(place));
}

/** Objects that could plausibly appear in a theme (any lane) — used to pick believable lures. */
export function themeVocabulary(themeId) {
  const t = THEME_MAP[themeId];
  const places = new Set(t.lanes.map((l) => l.place));
  return OBJECT_LIST.filter((o) => o.themes.includes(themeId) && o.place.some((p) => places.has(p)));
}

/**
 * Generate a scene.
 * @param {object} opt
 *   seed: string, theme: theme id, count: target number of objects,
 *   maxPerType: how many instances of one type allowed (1 = all distinct),
 *   include: optional list of object ids that must appear.
 */
export function generateScene(opt) {
  const { seed, theme: themeId, count = 8, maxPerType = 1, include = [] } = opt;
  const theme = THEME_MAP[themeId];
  if (!theme) throw new Error('Unknown theme ' + themeId);
  const rng = makeRng('scene:' + seed);
  const items = [];
  const laneOcc = theme.lanes.map(() => []);
  const typeCount = {};
  const usedNums = new Set();
  const colorsUsed = {}; // id -> Set(colors)
  let uid = 0;

  const fits = (laneIdx, o, x) => {
    const lane = theme.lanes[laneIdx];
    const b = boxOf(o, x, lane.y, lane.scale);
    if (b.x0 < lane.x0 || b.x1 > lane.x1 || b.y0 < 4) return null;
    for (const [a0, a1] of laneOcc[laneIdx]) if (b.x0 < a1 + GAP && b.x1 > a0 - GAP) return null;
    const myArea = area(b);
    for (const it of items) {
      if (it.lane === laneIdx) continue;
      const ov = overlapArea(b, it.box);
      if (!ov) continue;
      // later lanes draw on top of earlier lanes
      if (laneIdx > it.lane && ov / area(it.box) > OCCLUDE_MAX) return null;
      if (laneIdx < it.lane && ov / myArea > OCCLUDE_MAX) return null;
    }
    return b;
  };

  const tryPlace = (o, laneChoices) => {
    for (const li of rng.shuffle(laneChoices)) {
      const lane = theme.lanes[li];
      const half = (o.w * lane.scale) / 2;
      const lo = lane.x0 + half, hi = lane.x1 - half;
      if (hi < lo) continue;
      for (let t = 0; t < 14; t++) {
        const x = rng.float(lo, hi);
        const b = fits(li, o, x);
        if (b) return { li, x, b };
      }
    }
    return null;
  };

  const add = (o, onlyLane = null) => {
    const laneChoices = theme.lanes.map((l, i) => i).filter((i) => o.place.includes(theme.lanes[i].place) && (onlyLane === null || i === onlyLane));
    if (!laneChoices.length) return false;
    const spot = tryPlace(o, laneChoices);
    if (!spot) return false;
    const lane = theme.lanes[spot.li];
    const it = {
      uid: 'o' + uid++, id: o.id, lane: spot.li, x: spot.x, y: lane.y, s: lane.scale,
      flip: rng.chance(0.5), r: rng.next(), box: spot.b,
    };
    if (o.colorable) {
      const used = colorsUsed[o.id] || (colorsUsed[o.id] = new Set());
      const choices = o.colors.filter((c) => !used.has(c));
      it.color = rng.pick(choices.length ? choices : o.colors);
      used.add(it.color);
    }
    if (o.numbered) {
      let n; do { n = rng.int(2, 99); } while (usedNums.has(n) || n % 11 === 0 && rng.chance(0.5));
      usedNums.add(n); it.num = n;
    }
    if (o.clock) it.hour = rng.int(1, 12);
    if (o.category === 'aircraft' || o.place.length === 1 && o.place[0] === 'sky') it.flip = rng.chance(0.5);
    items.push(it);
    laneOcc[spot.li].push([spot.b.x0, spot.b.x1]);
    typeCount[o.id] = (typeCount[o.id] || 0) + 1;
    return true;
  };

  for (const id of include) if (OBJECTS[id]) add(OBJECTS[id]);

  // Composition pass: give every lane one object first so scenes use the whole frame (boats on the water, etc.).
  const pool = themeVocabulary(themeId);
  for (const li of rng.shuffle(theme.lanes.map((l, i) => i))) {
    if (items.length >= count) break;
    if (items.some((it) => it.lane === li)) continue;
    const fitting = rng.shuffle(pool.filter((o) => o.place.includes(theme.lanes[li].place) && !typeCount[o.id]));
    for (const o of fitting.slice(0, 6)) if (add(o, li)) break;
  }
  let guard = 0;
  while (items.length < count && guard++ < count * 30) {
    const o = rng.pick(pool);
    if ((typeCount[o.id] || 0) >= maxPerType) continue;
    add(o);
  }

  // Draw order: lane order, then left→right inside a lane.
  items.sort((a, b) => a.lane - b.lane || a.x - b.x);
  return { seed, theme: themeId, items };
}

/** Distinct object types in a scene → array of {id, n, items}. */
export function typesIn(scene) {
  const m = new Map();
  for (const it of scene.items) {
    if (!m.has(it.id)) m.set(it.id, { id: it.id, n: 0, items: [] });
    const e = m.get(it.id); e.n++; e.items.push(it);
  }
  return [...m.values()];
}

export function drawObject(it, colorName) {
  const o = OBJECTS[it.id];
  const c = colorCtx(colorName || it.color || 'red', { num: it.num, hour: it.hour, r: it.r });
  return o.draw(c);
}

/** One object as a standalone SVG (for answer buttons / reports). */
export function objectSVG(id, colorName, extra = {}) {
  const o = OBJECTS[id];
  const c = colorCtx(colorName || (o.colorable ? 'blue' : 'red'), { num: extra.num ?? 7, hour: extra.hour ?? 3, r: extra.r ?? 0.35 });
  const pad = 6;
  return `<svg viewBox="${-pad} ${-pad} ${o.w + pad * 2} ${o.h + pad * 2}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${o.draw(c)}</svg>`;
}

/** Render a scene to an SVG string. opts: { hide: Set(uid), backdropOnly, extra } */
export function renderScene(scene, opts = {}) {
  const theme = THEME_MAP[scene.theme];
  const bgRng = makeRng('bg:' + scene.seed);
  let out = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" class="scene-svg">`;
  out += theme.draw(bgRng.next);
  if (!opts.backdropOnly) {
    for (const it of scene.items) {
      if (opts.hide && opts.hide.has(it.uid)) continue;
      const o = OBJECTS[it.id];
      const lanePlace = theme.lanes[it.lane].place;
      const w = o.w * it.s, h = o.h * it.s;
      const left = it.x - w / 2, top = it.y - h;
      if (['ground', 'table', 'tarp'].includes(lanePlace)) {
        out += `<ellipse cx="${it.x.toFixed(1)}" cy="${(it.y - 1).toFixed(1)}" rx="${(w * 0.42).toFixed(1)}" ry="${Math.max(3, 7 * it.s).toFixed(1)}" fill="${MAT.shadow}"/>`;
      }
      const tf = it.flip
        ? `translate(${(left + w).toFixed(2)} ${top.toFixed(2)}) scale(${(-it.s).toFixed(4)} ${it.s.toFixed(4)})`
        : `translate(${left.toFixed(2)} ${top.toFixed(2)}) scale(${it.s.toFixed(4)})`;
      // numbers/text must never be mirrored → numbered/clock objects are never flipped
      const safeTf = (o.numbered || o.clock) ? `translate(${left.toFixed(2)} ${top.toFixed(2)}) scale(${it.s.toFixed(4)})` : tf;
      out += `<g transform="${safeTf}" data-uid="${it.uid}">${drawObject(it)}</g>`;
    }
  }
  if (opts.extra) out += opts.extra;
  out += '</svg>';
  return out;
}

/**
 * Make a changed copy of a scene for change detection.
 * Returns { scene: changedScene, change: { kind, uid, id, box, from, to } }.
 */
export function mutateScene(scene, seed, kinds = ['color', 'remove', 'add']) {
  const rng = makeRng('mut:' + seed);
  const items = scene.items.map((i) => ({ ...i, box: { ...i.box } }));
  const theme = THEME_MAP[scene.theme];
  const order = rng.shuffle(kinds);
  for (const kind of order) {
    if (kind === 'color') {
      const cands = items.filter((i) => OBJECTS[i.id].colorable && i.box.x1 - i.box.x0 > 30);
      if (!cands.length) continue;
      const it = rng.pick(cands);
      const o = OBJECTS[it.id];
      const others = o.colors.filter((c) => c !== it.color && !items.some((j) => j.id === it.id && j.color === c));
      if (!others.length) continue;
      const from = it.color; it.color = rng.pick(others);
      return { scene: { ...scene, items }, change: { kind, uid: it.uid, id: it.id, box: it.box, from, to: it.color } };
    }
    if (kind === 'remove') {
      const cands = items.filter((i) => (i.box.x1 - i.box.x0) * (i.box.y1 - i.box.y0) > 1800);
      if (cands.length < 3) continue;
      const it = rng.pick(cands);
      return { scene: { ...scene, items: items.filter((i) => i !== it) }, change: { kind, uid: it.uid, id: it.id, box: it.box } };
    }
    if (kind === 'add') {
      // regenerate with one more object from a seed that reproduces the same base, then diff
      const present = new Set(items.map((i) => i.id));
      const pool = themeVocabulary(scene.theme).filter((o) => !present.has(o.id));
      for (let t = 0; t < 40; t++) {
        const o = rng.pick(pool);
        const lanes = theme.lanes.map((l, i) => i).filter((i) => o.place.includes(theme.lanes[i].place));
        if (!lanes.length) continue;
        const li = rng.pick(lanes); const lane = theme.lanes[li];
        const half = (o.w * lane.scale) / 2;
        const x = rng.float(lane.x0 + half, lane.x1 - half);
        const b = boxOf(o, x, lane.y, lane.scale);
        if (b.x0 < lane.x0 || b.x1 > lane.x1 || b.y0 < 4) continue;
        if (area(b) < 1800) continue;
        let ok = true;
        for (const it of items) {
          const ov = overlapArea(b, it.box);
          if (it.lane === li && (b.x0 < it.box.x1 + GAP && b.x1 > it.box.x0 - GAP)) { ok = false; break; }
          if (ov && (ov / area(it.box) > OCCLUDE_MAX || ov / area(b) > OCCLUDE_MAX)) { ok = false; break; }
        }
        if (!ok) continue;
        const it = { uid: 'add' + t, id: o.id, lane: li, x, y: lane.y, s: lane.scale, flip: rng.chance(0.5), r: rng.next(), box: b };
        if (o.colorable) it.color = rng.pick(o.colors);
        if (o.numbered) it.num = rng.int(2, 99);
        if (o.clock) it.hour = rng.int(1, 12);
        const next = [...items, it].sort((a, c) => a.lane - c.lane || a.x - c.x);
        return { scene: { ...scene, items: next }, change: { kind, uid: it.uid, id: it.id, box: b } };
      }
    }
  }
  return null;
}

/** Horizontal/vertical 3×3 cell of an item, or null if too close to a border (ambiguous). */
export function cellOf(it, margin = 26) {
  const cx = (it.box.x0 + it.box.x1) / 2, cy = (it.box.y0 + it.box.y1) / 2;
  const cw = W / 3, ch = H / 3;
  const col = Math.floor(cx / cw), row = Math.floor(cy / ch);
  const dx = Math.min(cx - col * cw, (col + 1) * cw - cx);
  const dy = Math.min(cy - row * ch, (row + 1) * ch - cy);
  if (dx < margin || dy < margin) return null;
  // the object must sit mostly inside that one cell, otherwise "where was it" has two answers
  const cell = { x0: col * cw, y0: row * ch, x1: (col + 1) * cw, y1: (row + 1) * ch };
  if (overlapArea(cell, it.box) / area(it.box) < 0.72) return null;
  return row * 3 + col;
}
