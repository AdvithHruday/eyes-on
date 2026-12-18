// Mini-games: Flicker (change detection), Radar (spatial span), Kim's Game (what's missing).
import { TUNING, QA } from '../config.js';
import { UNIT } from '../engine/questions.js';
import { generateScene, mutateScene, renderScene, objectSVG, themeVocabulary, confusableWith } from '../engine/scene.js';
import { OBJECTS } from '../art/registry.js';
import { nudgeRating } from '../engine/scoring.js';
import { P, update, rememberSeed } from '../core/store.js';
import { freshSeed, makeRng } from '../core/rng.js';
import { sfx } from '../core/audio.js';
import { haptic, shake, pop, sleep, confetti, countUp, reduceMotion } from '../core/fx.js';
import { mount, on, esc, $, $$, ICON, el } from './dom.js';
import { hudHtml, countdown, confirmQuit } from './run.js';
import { applyRun, celebrate, xpBlock } from './rewards.js';
import { go } from './router.js';

const SCENE_THEMES = ['market', 'street', 'airbase', 'harbor', 'camp', 'safehouse'];

/* ======================= FLICKER ======================= */
/**
 * Runs `trials` flicker trials. Returns [{found, ms, kind, wrongTaps}] or null if quit.
 * opts: { trials, count, label, evalMode }
 */
export async function runFlicker({ trials = 5, count = 8, label = 'FLICKER', evalMode = false, seedBase = freshSeed() } = {}) {
  const results = [];
  for (let t = 0; t < trials; t++) {
    const seed = `${seedBase}:fl${t}`;
    const theme = makeRng(seed).pick(SCENE_THEMES);
    const base = generateScene({ seed, theme, count, maxPerType: 1 });
    const mut = mutateScene(base, seed);
    if (!mut) { t--; seedBase += 'x'; continue; }
    const r = await flickerTrial(base, mut, { label, n: t + 1, of: trials, evalMode });
    if (r === null) return null;
    results.push(r);
  }
  return results;
}

function flickerTrial(base, mut, { label, n, of, evalMode }) {
  return new Promise(async (resolve) => {
    const s = mount(`
      <div class="qhead"><button class="icon-btn" data-act="quit">${ICON.close}</button>
        <div class="grow"><div class="eyebrow">${esc(label)} · ${n}/${of}</div></div><div class="combo" id="clock">0.0s</div></div>
      <div class="stage" id="stage">
        <div class="layer" id="A">${renderScene(base)}</div>
        <div class="layer" id="B" style="display:none">${renderScene(mut.scene)}</div>
        <div class="layer" id="K" style="display:none;background:#808080"></div>
        ${hudHtml('FLICKER', '')}
      </div>
      <p class="center mt12" id="msg">Two photos are flashing. One thing is different.<br><b style="color:var(--text)">Tap the change.</b></p>`);
    $$('.layer', s).forEach((l) => Object.assign(l.style, { position: 'absolute', inset: '0' }));
    const stage = $('#stage', s);
    const A = $('#A', s), B = $('#B', s), K = $('#K', s);
    await countdown(s);
    let done = false, wrongTaps = 0;
    const seq = [[A, TUNING.flickerOnMs], [K, TUNING.flickerBlankMs], [B, TUNING.flickerOnMs], [K, TUNING.flickerBlankMs]];
    let si = 0, timer = null;
    const show = (L) => { A.style.display = L === A ? '' : 'none'; B.style.display = L === B ? '' : 'none'; K.style.display = L === K ? '' : 'none'; };
    const step = () => { if (done) return; const [L, ms] = seq[si % 4]; show(L); si++; timer = setTimeout(step, ms); };
    step();
    const t0 = performance.now();
    const clock = $('#clock', s);
    const clockTick = () => { if (done) return; const el2 = performance.now() - t0; clock.textContent = (el2 / 1000).toFixed(1) + 's'; if (el2 > TUNING.flickerMaxMs) end(false); else requestAnimationFrame(clockTick); };
    requestAnimationFrame(clockTick);

    const box = mut.change.box, M = 22;
    if (QA) document.body.dataset.change = JSON.stringify(box);
    const end = async (found) => {
      if (done) return;
      done = true; clearTimeout(timer);
      const ms = performance.now() - t0;
      show(mut.change.kind === 'remove' ? A : B);
      const r = stage.getBoundingClientRect();
      const k = r.width / 600;
      const hl = el(`<div class="change-box" style="left:${(box.x0 - 8) * k}px;top:${(box.y0 - 8) * k}px;width:${(box.x1 - box.x0 + 16) * k}px;height:${(box.y1 - box.y0 + 16) * k}px"></div>`);
      stage.appendChild(hl);
      const ob = OBJECTS[mut.change.id], what = ob.label, pl = !!UNIT[ob.id];
      const an = UNIT[ob.id] ? `A ${UNIT[ob.id]} of ${what}` : `${/^[aeiou]/i.test(what) ? 'An' : 'A'} ${what}`;
      const desc = mut.change.kind === 'color' ? `The ${what} changed colour.` : mut.change.kind === 'remove' ? `The ${what} ${pl ? 'were' : 'was'} removed.` : `${an} appeared.`;
      $('#msg', s).innerHTML = found ? `<b class="teal display" style="font-size:22px">TALLY · ${(ms / 1000).toFixed(1)}s</b><br>${esc(desc)}` : `<b class="red display" style="font-size:22px">NO JOY</b><br>${esc(desc)}`;
      if (found) { sfx.correct(2); haptic('success'); } else { sfx.wrong(); haptic('error'); }
      await sleep(found ? 1500 : 2300);
      resolve({ found, ms, kind: mut.change.kind, wrongTaps });
    };
    stage.addEventListener('pointerdown', (e) => {
      if (done) return;
      const r = stage.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 600, y = ((e.clientY - r.top) / r.height) * 800;
      const ping = el(`<div class="flick-tap" style="left:${e.clientX - r.left}px;top:${e.clientY - r.top}px"></div>`);
      stage.appendChild(ping); setTimeout(() => ping.remove(), 650);
      if (x >= box.x0 - M && x <= box.x1 + M && y >= box.y0 - M && y <= box.y1 + M) end(true);
      else { wrongTaps++; sfx.wrong(); haptic('light'); shake(stage, 0.5); if (!evalMode && wrongTaps >= 3) end(false); }
    });
    on(s, { quit: () => confirmQuit(() => { done = true; clearTimeout(timer); resolve(null); }) });
  });
}

export async function flickerDrill() {
  const p = P();
  const count = Math.round(6 + (p.rating.change / 100) * 7);
  const res = await runFlicker({ trials: 5, count, label: 'FLICKER' });
  if (!res) return go('hq');
  const found = res.filter((r) => r.found);
  const avgMs = found.length ? found.reduce((s, r) => s + r.ms, 0) / found.length : null;
  const fastest = found.length ? Math.min(...found.map((r) => r.ms)) : null;
  const perf = res.reduce((s, r) => s + (r.found ? Math.max(0.3, Math.min(1, 1 - (r.ms - 2000) / 16000)) : 0), 0) / res.length;
  update((pp) => {
    pp.rating.change = nudgeRating(pp.rating.change, perf);
    const d = pp.drills.flicker || (pp.drills.flicker = { best: 0, plays: 0, fastest: null });
    d.plays++; d.best = Math.max(d.best, found.length);
    if (fastest !== null) { d.fastest = d.fastest === null ? fastest : Math.min(d.fastest, fastest); pp.stats.flickerBestMs = pp.stats.flickerBestMs === null ? fastest : Math.min(pp.stats.flickerBestMs, fastest); }
  });
  const ar = applyRun({ xp: found.length * 20 + (found.length === 5 ? 30 : 0), correct: found.length, total: res.length });
  drillDebrief({ title: 'Flicker', big: `${found.length}<small>/5</small>`, sub: 'changes spotted',
    stats: [[avgMs ? (avgMs / 1000).toFixed(1) + 's' : '—', 'Avg time'], [fastest ? (fastest / 1000).toFixed(1) + 's' : '—', 'Fastest'], [`${count}`, 'Objects']],
    res: ar, again: flickerDrill, perfect: found.length === 5 });
}

/* ======================= RADAR (spatial span) ======================= */
/** Adaptive span task. Returns { span, trials } or null. */
export async function runRadar({ label = 'RADAR', start = 3, maxSpan = 9, evalMode = false } = {}) {
  let span = start, best = 0, failsAtSpan = 0;
  const trials = [];
  const rng = makeRng('radar-' + freshSeed());
  while (span <= maxSpan) {
    const size = span <= 5 ? 4 : 5;
    const r = await radarTrial({ span, size, rng, label, best });
    if (r === null) return null;
    trials.push({ span, ok: r });
    if (r) { best = span; span++; failsAtSpan = 0; }
    else { failsAtSpan++; if (failsAtSpan >= 2) break; }
  }
  return { span: best, trials };
}

function radarTrial({ span, size, rng, label, best }) {
  return new Promise(async (resolve) => {
    const cells = size * size;
    const targets = new Set(rng.sample([...Array(cells).keys()], span));
    const order = rng.shuffle([...targets]);
    const s = mount(`
      <div class="qhead"><button class="icon-btn" data-act="quit">${ICON.close}</button>
        <div class="grow"><div class="eyebrow">${esc(label)} · ${span} contacts</div></div><div class="combo">${best ? 'BEST ' + best : ''}</div></div>
      <h2 class="center mt8" id="h">Watch the contacts</h2>
      <div class="radar"><div class="sweep"></div>
        <div class="cells" style="grid-template-columns:repeat(${size},1fr);grid-template-rows:repeat(${size},1fr)">
          ${[...Array(cells).keys()].map((i) => `<button class="cell" data-i="${i}" data-quiet="1" aria-label="sector ${i + 1}"></button>`).join('')}
        </div></div>
      <p class="center mt12" id="msg">Contacts appear one at a time.</p>`);
    const cellEls = $$('.cell', s);
    let quit = false;
    on(s, { quit: () => confirmQuit(() => { quit = true; resolve(null); }) });
    await sleep(700);
    for (const i of order) {
      if (quit) return;
      cellEls[i].classList.add('lit'); sfx.blip(); haptic('tick');
      await sleep(reduceMotion() ? 700 : 650);
      cellEls[i].classList.remove('lit');
      await sleep(180);
    }
    $('#h', s).textContent = 'Mark every contact';
    if (QA) document.body.dataset.targets = [...targets].join(',');
    $('#msg', s).textContent = `0 / ${span} marked · any order`;
    const marked = new Set();
    let over = false;
    s.addEventListener('pointerdown', async (e) => {
      const c = e.target.closest('.cell'); if (!c || over) return;
      const i = Number(c.dataset.i);
      if (marked.has(i)) return;
      if (targets.has(i)) {
        marked.add(i); c.classList.add('mark'); sfx.correct(marked.size); haptic('light'); pop(c);
        $('#msg', s).textContent = `${marked.size} / ${span} marked`;
        if (marked.size === span) {
          over = true; $('#h', s).innerHTML = '<span class="teal">TALLY — all contacts</span>';
          await sleep(800); resolve(true);
        }
      } else {
        over = true; c.classList.add('miss'); sfx.wrong(); haptic('error'); shake($('.radar', s));
        targets.forEach((t) => { if (!marked.has(t)) cellEls[t].classList.add('was'); });
        $('#h', s).innerHTML = '<span class="red">NO JOY</span>';
        $('#msg', s).textContent = 'Missed contacts are outlined.';
        await sleep(1500); resolve(false);
      }
    });
  });
}

export async function radarDrill() {
  const p = P();
  const start = Math.max(3, Math.min(5, (p.drills.radar?.best || 3) - 1));
  const r = await runRadar({ start });
  if (!r) return go('hq');
  const prevBest = p.drills.radar?.best || 0;
  update((pp) => {
    const d = pp.drills.radar || (pp.drills.radar = { best: 0, plays: 0 });
    d.plays++; d.best = Math.max(d.best, r.span);
    pp.stats.spanBest = Math.max(pp.stats.spanBest, r.span);
    pp.rating.spatial = nudgeRating(pp.rating.spatial, Math.max(0, Math.min(1, (r.span - 2) / 6)), 0.12);
  });
  const ar = applyRun({ xp: r.span * 15, correct: r.trials.filter((t) => t.ok).length, total: r.trials.length });
  drillDebrief({ title: 'Radar', big: `${r.span}`, sub: 'contacts held (your span)',
    stats: [[`${Math.max(prevBest, r.span)}`, 'Best span'], [`${r.trials.length}`, 'Rounds'], [r.span > prevBest && prevBest ? 'NEW' : '—', 'Record']],
    res: ar, again: radarDrill, perfect: r.span > prevBest && prevBest > 0 ? 'best' : false,
    note: 'Most people hold about 4 items in visual working memory at once. Every extra contact is hard-won.' });
}

/* ======================= KIM'S GAME ======================= */
export async function kimDrill() {
  const p = P();
  const startCount = Math.round(6 + (p.rating.memory / 100) * 5);
  const seedBase = 'kim-' + freshSeed();
  rememberSeed(seedBase);
  const rounds = 5;
  let correct = 0;
  const log = [];
  for (let r = 0; r < rounds; r++) {
    const count = Math.min(14, startCount + r);
    const seed = `${seedBase}:${r}`;
    const scene = generateScene({ seed, theme: 'kim', count, maxPerType: 1 });
    const res = await kimRound(scene, seed, { n: r + 1, of: rounds });
    if (res === null) return go('hq');
    log.push(res); if (res.correct) correct++;
  }
  update((pp) => {
    pp.rating.memory = nudgeRating(pp.rating.memory, correct / rounds, 0.14);
    const d = pp.drills.kim || (pp.drills.kim = { best: 0, plays: 0 });
    d.plays++; d.best = Math.max(d.best, correct);
  });
  const ar = applyRun({ xp: correct * 18 + (correct === rounds ? 30 : 0), correct, total: rounds });
  drillDebrief({ title: "Kim's Game", big: `${correct}<small>/${rounds}</small>`, sub: 'missing items found',
    stats: [[`${startCount}→${startCount + rounds - 1}`, 'Items'], [`${P().drills.kim.best}`, 'Best'], ['10s', 'Look time']],
    res: ar, again: kimDrill, perfect: correct === rounds,
    note: "Named after the game in Kipling's novel Kim, used by scouts and military observers to train recall of kit and details." });
}

function kimRound(scene, seed, { n, of }) {
  return new Promise(async (resolve) => {
    const rng = makeRng(seed + ':k');
    let aborted = false;
    const s = mount(`
      <div class="qhead"><button class="icon-btn" data-act="quit">${ICON.close}</button><div class="grow"><div class="eyebrow">KIM'S GAME · ${n}/${of}</div></div><div class="combo" id="t">10</div></div>
      <div class="timer"><i></i></div>
      <div class="stage" id="stage"><div class="static"></div></div>
      <p class="center mt12" id="msg">Study the kit. One item will be taken.</p>`);
    on(s, { quit: () => confirmQuit(() => { aborted = true; resolve(null); }) });
    await countdown(s);
    if (aborted) return;
    const stage = $('#stage', s);
    stage.innerHTML = renderScene(scene) + hudHtml("KIM'S GAME", `${scene.items.length} ITEMS`);
    sfx.shutter(); haptic('medium');
    $('.timer > i', s).animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: TUNING.glimpseMs, easing: 'linear', fill: 'forwards' });
    const secs = Math.max(1, Math.round(TUNING.glimpseMs / 1000));
    for (let k = secs; k > 0; k--) { $('#t', s).textContent = k; if (k <= 3) sfx.tick(); await sleep(TUNING.glimpseMs / secs); while (document.hidden && !aborted) await sleep(250); if (aborted) return; }
    $('#t', s).textContent = '0';
    const removed = rng.pick(scene.items);
    stage.innerHTML = '<div class="static"></div>';
    sfx.hide(); haptic('heavy');
    await sleep(1100);
    if (aborted) return;
    stage.innerHTML = renderScene(scene, { hide: new Set([removed.uid]) }) + hudHtml("KIM'S GAME", 'ONE ITEM TAKEN');
    sfx.whoosh();
    // options: the missing item + 3 believable items that were never on the tarp
    const banned = new Set(scene.items.map((i) => i.id));
    confusableWith(removed.id).forEach((x) => banned.add(x));
    const lures = rng.sample(themeVocabulary('kim').filter((o) => !banned.has(o.id)), 3);
    const opts = rng.shuffle([removed.id, ...lures.map((o) => o.id)]);
    $('#msg', s).innerHTML = '<b style="color:var(--text);font-size:18px">What was taken?</b>';
    if (QA) document.body.dataset.answer = removed.id;
    const optsEl = el(`<div class="opts mt12">${opts.map((id) => `<button class="opt icon" data-act="pick" data-v="${id}">${objectSVG(id, id === removed.id ? removed.color : (OBJECTS[id].colorable ? rng.pick(OBJECTS[id].colors) : undefined))}<span>${esc(OBJECTS[id].label)}</span></button>`).join('')}</div>`);
    s.appendChild(optsEl);
    setTimeout(() => optsEl.scrollIntoView?.({ behavior: 'smooth', block: 'end' }), 60);
    on(optsEl, {
      pick: async (b) => {
        const ok = b.dataset.v === removed.id;
        optsEl.classList.add('locked');
        $$('[data-v]', optsEl).forEach((x) => x.classList.add(x.dataset.v === removed.id ? 'right' : x === b ? 'wrong' : 'dim'));
        if (ok) { sfx.correct(2); haptic('success'); } else { sfx.wrong(); haptic('error'); shake(optsEl); }
        stage.innerHTML = renderScene(scene) + hudHtml("KIM'S GAME", ok ? 'TALLY' : 'NO JOY');
        await sleep(ok ? 1100 : 1900);
        if (!aborted) resolve({ correct: ok, missing: removed.id });
      },
    });
  });
}

/* ======================= shared drill debrief ======================= */
function drillDebrief({ title, big, sub, stats, res, again, perfect, note }) {
  const s = mount(`
    <div class="result-hero"><div class="eyebrow">${esc(title)} · debrief</div>
      ${perfect ? `<div class="pill gold mt12">${perfect === 'best' ? 'New best' : 'Flawless'}</div>` : ''}
      <div class="big-score mt12">${big}</div><p>${esc(sub)}</p></div>
    <div class="statrow mt16">${stats.map(([v, l]) => `<div class="card stat"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>
    ${xpBlock(res)}
    ${note ? `<p class="note mt16">${esc(note)}</p>` : ''}
    <div class="spacer"></div>
    <div class="col mt24"><button class="btn" data-act="again">Go again</button><button class="btn ghost" data-act="home">Back to base</button></div>`);
  setTimeout(() => { countUp($('#xpgain', s), res.xpGained); const f = $('#xpfill', s); if (f) f.style.width = `${Math.round(res.rankAfter.pct * 100)}%`; }, 400);
  if (perfect) confetti();
  sfx.levelup();
  celebrate(res);
  on(s, { again: () => again(), home: () => go('hq') });
}
