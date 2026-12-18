// Campaign missions, Daily Recon, Quick Recon drill and friend challenges.
import { APP, TUNING } from '../config.js';
import { generateScene } from '../engine/scene.js';
import { THEME_MAP } from '../art/registry.js';
import { buildQuestions } from '../engine/questions.js';
import { recallScore, matchRecall } from '../engine/recall.js';
import { nudgeRating } from '../engine/scoring.js';
import { MISSIONS, THEATERS, starsFor, missionUnlocked } from '../data/missions.js';
import { P, update, today, daysBetween, rememberSeed } from '../core/store.js';
import { freshSeed, makeRng } from '../core/rng.js';
import { sfx } from '../core/audio.js';
import { confetti, countUp, haptic, sleep } from '../core/fx.js';
import { mount, on, esc, $, ICON, modal } from './dom.js';
import { glimpse, recallStep, askQuestions, missedTypes, reviewHtml } from './run.js';
import { applyRun, celebrate, xpBlock } from './rewards.js';
import { go } from './router.js';

const DAILY_THEMES = ['market', 'street', 'airbase', 'harbor', 'camp', 'safehouse'];

function xpFor(answers, recall) {
  let xp = 0, combo = 0;
  for (const a of answers) { if (a.correct) { combo++; xp += 10 + 2 * Math.min(combo, 5); } else combo = 0; }
  if (recall && !recall.skipped) xp += 5 * recall.hits.size;
  if (answers.length && answers.every((a) => a.correct)) xp += 30;
  return xp;
}
function trickStats(answers) {
  const t = answers.filter((a) => a.q.kind === 'presence' && !a.q.present);
  return { trickTotal: t.length, trickCorrect: t.filter((a) => a.correct).length };
}
function updateRatings(answers, recall) {
  const by = {};
  for (const a of answers) { (by[a.q.skill] = by[a.q.skill] || []).push(a.correct ? 1 : 0); }
  update((p) => {
    for (const [k, v] of Object.entries(by)) p.rating[k] = nudgeRating(p.rating[k], v.reduce((s, x) => s + x, 0) / v.length);
    if (recall && !recall.skipped) p.rating.memory = nudgeRating(p.rating.memory, recallScore(recall));
  });
}
function starRow(n) {
  return `<div class="stars">${[0, 1, 2].map((i) => `<span class="s" data-i="${i}">${ICON.star}</span>`).join('')}</div>`;
}
async function revealStars(root, n) {
  for (let i = 0; i < 3; i++) {
    await sleep(380);
    if (i < n) { root.querySelector(`.s[data-i="${i}"]`).classList.add('on'); sfx.star(i); haptic('medium'); }
  }
  if (n === 3) confetti();
}

/* ---------------- Campaign mission ---------------- */
export function missionBrief(idx) {
  const m = MISSIONS[idx];
  const th = THEATERS[m.theater];
  const rec = P().missions[m.id];
  const s = mount(`
    <div class="row"><button class="icon-btn" data-act="back">${ICON.back}</button><div class="grow"></div><span class="pill gold">${esc(th.code)}</span></div>
    <div class="mt24 eyebrow">Mission ${m.number} / 50 · ${esc(th.name)}</div>
    <h1 class="mt8">${esc(m.title)}</h1>
    <div class="card mt16" style="border-left:4px solid ${th.color}"><div class="eyebrow">Briefing</div><p class="mt8" style="color:var(--text);font-size:17px">${esc(m.brief)}</p></div>
    <div class="statrow mt16">
      <div class="card stat"><b>10s</b><span>Window</span></div>
      <div class="card stat"><b>~${m.count}</b><span>Objects</span></div>
      <div class="card stat"><b>${rec ? rec.stars : 0}/3</b><span>Stars</span></div>
    </div>
    <p class="note mt16">★ 6+ correct · ★★ 8+ · ★★★ all 10. Questions and answers are reshuffled every attempt.</p>
    <div class="spacer"></div>
    <button class="btn" data-act="go">${ICON.play} Begin recon</button>`);
  on(s, { back: () => go('campaign'), go: () => playMission(idx) });
}

export async function playMission(idx) {
  const m = MISSIONS[idx];
  const scene = generateScene({ seed: m.seed, theme: m.theme, count: m.count, maxPerType: m.maxPerType });
  await glimpse(scene, { title: `MISSION ${m.number}`, subtitle: m.title.toUpperCase(), ms: TUNING.glimpseMs });
  const recall = await recallStep(scene, { allowSkip: true, title: `MISSION ${m.number} · DEBRIEF`, hint: 'List what you saw for bonus XP. Questions will focus on what you miss.' });
  if (!recall) return go('campaign');
  const attempt = (P().missions[m.id]?.plays || 0) + 1;
  const qs = buildQuestions(scene, { n: 10, seed: `${m.seed}:a${attempt}:${freshSeed()}`, focus: missedTypes(scene, recall), cbSafe: P().settings.cbSafe });
  const answers = await askQuestions(scene, qs, { feedback: 'instant' });
  if (!answers) return go('campaign');
  const correct = answers.filter((a) => a.correct).length;
  const stars = starsFor(correct, answers.length);
  const prev = P().missions[m.id] || { stars: 0, best: 0, plays: 0 };
  const newStars = Math.max(0, stars - prev.stars);
  update((p) => { p.missions[m.id] = { stars: Math.max(prev.stars, stars), best: Math.max(prev.best, correct), plays: prev.plays + 1 }; });
  updateRatings(answers, recall);
  const res = applyRun({ xp: xpFor(answers, recall) + newStars * 25, correct, total: answers.length,
    recallHits: recall.hits.size, recallIntrusions: recall.intrusions.length, ...trickStats(answers) });
  debrief({
    eyebrow: `Mission ${m.number} · ${m.title}`, correct, total: answers.length, stars, answers, recall, res,
    primary: stars >= 1 && idx < MISSIONS.length - 1 ? { label: 'Next mission', act: () => missionBrief(idx + 1) } : { label: 'Retry', act: () => missionBrief(idx) },
    secondary: [{ label: stars >= 1 ? 'Replay' : 'Back to map', act: () => (stars >= 1 ? missionBrief(idx) : go('campaign')) }],
    challenge: { seed: m.seed, theme: m.theme, count: m.count, maxPerType: m.maxPerType, label: `Mission ${m.number}` },
    failed: stars === 0,
  });
}

/** Shared debrief screen. */
function debrief(o) {
  const pct = Math.round((o.correct / o.total) * 100);
  const head = o.failed ? '<div class="pill red">Mission failed — 6 needed</div>' : o.correct === o.total ? '<div class="pill gold">Perfect recon</div>' : o.stars !== undefined ? '<div class="pill teal">Mission complete</div>' : '<div class="pill teal">Debrief</div>';
  const recallLine = o.recall && !o.recall.skipped && !o.recall.empty
    ? `<div class="card stat"><b>${o.recall.hits.size}<small class="muted" style="font-size:14px">/${o.recall.total}</small></b><span>Recalled</span></div>`
    : `<div class="card stat"><b>—</b><span>Recall</span></div>`;
  const s = mount(`
    <div class="result-hero">
      <div class="eyebrow">${esc(o.eyebrow)}</div>
      <div class="mt12">${head}</div>
      ${o.stars !== undefined ? starRow(o.stars) : ''}
      <div class="big-score"><span id="sc">0</span><small>/${o.total}</small></div>
    </div>
    <div class="statrow mt16">
      <div class="card stat"><b>${pct}%</b><span>Accuracy</span></div>
      ${recallLine}
      <div class="card stat"><b>${o.recall?.intrusions?.length ?? 0}</b><span>False alarms</span></div>
    </div>
    ${xpBlock(o.res)}
    <div class="section-title"><h3>Review</h3><span class="eyebrow">${o.correct}/${o.total}</span></div>
    ${reviewHtml(o.answers)}
    ${o.extraHtml || ''}
    <div class="col mt24">
      <button class="btn" data-act="primary">${esc(o.primary.label)}</button>
      ${o.challenge ? `<button class="btn teal" data-act="challenge">${ICON.share} Challenge a friend</button>` : ''}
      ${(o.secondary || []).map((b, i) => `<button class="btn ghost" data-act="sec${i}">${esc(b.label)}</button>`).join('')}
      <button class="link" data-act="home">Back to base</button>
    </div>`);
  countUp($('#sc', s), o.correct, { ms: 700 });
  setTimeout(() => {
    countUp($('#xpgain', s), o.res.xpGained);
    const fill = $('#xpfill', s); if (fill) requestAnimationFrame(() => { fill.style.width = `${Math.round(o.res.rankAfter.pct * 100)}%`; });
  }, 500);
  if (o.stars !== undefined) revealStars(s, o.stars).then(() => celebrate(o.res)); else celebrate(o.res);
  if (o.failed) sfx.wrong(); else sfx.levelup();
  const acts = { primary: o.primary.act, home: () => go('hq'), challenge: () => shareChallenge(o.challenge, o.correct, o.total) };
  (o.secondary || []).forEach((b, i) => { acts['sec' + i] = b.act; });
  on(s, acts);
  return s;
}

/* ---------------- Daily Recon ---------------- */
export function dailyNumber(day = today()) { return daysBetween(TUNING.dailyEpoch, day) + 1; }
export function dailySpec(day = today()) {
  const n = dailyNumber(day);
  return { n, seed: `daily-${day}-v1`, theme: DAILY_THEMES[((n % 6) + 6) % 6], count: 9, maxPerType: 2 };
}

export function dailyIntro() {
  const d = dailySpec();
  let rec = P().daily[today()];
  if (rec?.started && !rec.done) {
    // the scene was already shown once — an interrupted attempt cannot be replayed (fair for everyone)
    rec = { done: true, score: 0, grid: '⬛'.repeat(10), recall: 0, recallTotal: d.count, fa: 0, interrupted: true };
    update((p) => { p.daily[today()] = rec; });
  }
  if (rec?.done) return dailyResult(rec, d);
  const s = mount(`
    <div class="row"><button class="icon-btn" data-act="back">${ICON.back}</button></div>
    <div class="mt24 eyebrow">Daily Recon #${d.n}</div>
    <h1 class="mt8">One scene.<br>Everyone. Once.</h1>
    <p class="mt12">Today's scene is the same for every player in the world. You get one attempt: 10 seconds to look, then list what you saw, then 10 questions. Results at the end, no hints on the way.</p>
    <div class="card mt16"><div class="row"><span style="font-size:26px">📅</span><div class="grow"><b>One attempt per day</b><p class="note">Come back tomorrow for a new scene. Your streak grows with every day you play.</p></div></div></div>
    <div class="spacer"></div>
    <button class="btn" data-act="go">${ICON.play} Start Daily #${d.n}</button>`);
  on(s, { back: () => go('hq'), go: () => playDaily() });
}

async function playDaily() {
  const d = dailySpec();
  const day = today();
  // lock the attempt immediately so quitting doesn't allow a re-roll of the same scene
  update((p) => { p.daily[day] = { done: false, started: true }; });
  const scene = generateScene({ seed: d.seed, theme: d.theme, count: d.count, maxPerType: d.maxPerType });
  await glimpse(scene, { title: `DAILY #${d.n}`, subtitle: `DAILY RECON ${day}`, ms: TUNING.glimpseMs });
  const recallRaw = await recallStep(scene, { title: `DAILY #${d.n} · DEBRIEF` });
  const recall = recallRaw || matchRecall('', scene);
  const qs = buildQuestions(scene, { n: 10, seed: d.seed + ':q', focus: missedTypes(scene, recall), cbSafe: P().settings.cbSafe });
  // Quitting at any point counts the remaining questions as misses — the scene was already seen.
  const given = [];
  let answers = recallRaw ? await askQuestions(scene, qs, { feedback: 'deferred', onAnswer: (a) => given.push(a) }) : null;
  if (!answers) answers = qs.map((q, k) => given[k] || { q, value: null, correct: false }); // keep given answers; unanswered = miss
  const correct = answers.filter((a) => a.correct).length;
  const grid = answers.map((a) => (a.correct ? '🟩' : '🟥')).join('');
  const rec = { done: true, score: correct, grid, recall: recall.dontKnow ? 0 : recall.hits.size, recallTotal: recall.total, fa: recall.intrusions.length };
  update((p) => { p.daily[day] = rec; });
  updateRatings(answers, recall);
  const res = applyRun({ xp: xpFor(answers, recall) + 40, correct, total: answers.length,
    recallHits: recall.hits.size, recallIntrusions: recall.intrusions.length, ...trickStats(answers) });
  const s = debrief({
    eyebrow: `Daily Recon #${d.n}`, correct, total: answers.length, answers, recall, res,
    primary: { label: 'Share result', act: () => shareDaily(rec, d) },
    secondary: [{ label: 'Back to base', act: () => go('hq') }],
    extraHtml: `<div class="card mt16 center"><div class="eyebrow">Your grid</div><div class="emojigrid">${grid}</div><p class="note">Next Daily in <b id="nextd">${untilMidnight()}</b></p></div>`,
  });
  if (correct === 10) confetti();
}

function untilMidnight() {
  const n = new Date(); const m = new Date(n); m.setHours(24, 0, 0, 0);
  const mins = Math.floor((m - n) / 60000);
  return `${Math.floor(mins / 60)}h ${mins % 60}m`;
}

function dailyResult(rec, d) {
  const s = mount(`
    <div class="row"><button class="icon-btn" data-act="back">${ICON.back}</button></div>
    <div class="result-hero mt24"><div class="eyebrow">Daily Recon #${d.n} · done</div>
      <div class="big-score mt12">${rec.score}<small>/10</small></div>
      <div class="emojigrid mt8">${rec.grid}</div>
      <p class="mt8">Recalled ${rec.recall}/${rec.recallTotal} objects · ${rec.fa} false alarm${rec.fa === 1 ? '' : 's'}</p></div>
    <div class="card mt16 center"><div class="eyebrow">Next scene in</div><div class="display" style="font-size:34px" id="nextd">${untilMidnight()}</div></div>
    <div class="spacer"></div>
    <div class="col"><button class="btn" data-act="share">${ICON.share} Share result</button><button class="btn ghost" data-act="back">Back to base</button></div>`);
  on(s, { back: () => go('hq'), share: () => shareDaily(rec, d) });
}

function shareDaily(rec, d) {
  const streak = P().streak.count;
  const text = `${APP.name} · Daily #${d.n}\n👁️ ${rec.score}/10 · Recall ${rec.recall}/${rec.recallTotal}\n${rec.grid}${streak > 1 ? `\n🔥 ${streak}-day streak` : ''}\n${APP.url}`;
  shareText(text, 'Daily result copied — paste it anywhere.');
}

/* ---------------- Friend challenge ---------------- */
function encodeChallenge(c, score, total) {
  const obj = { s: c.seed, t: c.theme, c: c.count, m: c.maxPerType, sc: score, of: total, n: P().callsign || 'A friend', l: c.label };
  return btoa(unescape(encodeURIComponent(JSON.stringify(obj)))).replace(/=+$/, '');
}
export function decodeChallenge(str) {
  try {
    const o = JSON.parse(decodeURIComponent(escape(atob(str))));
    if (!o.s || !o.t || !THEME_MAP[String(o.t)] || String(o.t) === 'kim') return null; // only real scene themes
    return { seed: String(o.s).slice(0, 80), theme: String(o.t), count: Math.max(4, Math.min(14, Number(o.c) || 8)),
      maxPerType: Math.max(1, Math.min(2, Number(o.m) || 1)), score: Math.max(0, Math.min(10, Math.round(Number(o.sc)) || 0)), total: Math.max(1, Math.min(10, Math.round(Number(o.of)) || 10)),
      from: String(o.n || 'A friend').slice(0, 16), label: String(o.l || 'Challenge').slice(0, 40) };
  } catch { return null; }
}
function shareChallenge(c, score, total) {
  const url = `${APP.url}#c=${encodeChallenge(c, score, total)}`;
  shareText(`I scored ${score}/${total} on ${c.label} in ${APP.name}. You get 10 seconds — can you beat me?\n${url}`, 'Challenge link copied — send it to a friend.');
}

export function challengeIntro(ch) {
  const s = mount(`
    <div class="mt24 eyebrow">Incoming challenge</div>
    <h1 class="mt8">${esc(ch.from)} scored ${ch.score}/${ch.total}</h1>
    <p class="mt12">Same scene, same 10 seconds. Beat their score.</p>
    <div class="card mt16"><div class="eyebrow">${esc(ch.label)}</div></div>
    <div class="spacer"></div>
    <button class="btn" data-act="go">${ICON.play} Accept challenge</button>
    <button class="link" data-act="back">Not now</button>`);
  on(s, {
    back: () => { history.replaceState(null, '', location.pathname); go('hq'); },
    go: async () => {
      history.replaceState(null, '', location.pathname);
      const scene = generateScene({ seed: ch.seed, theme: ch.theme, count: ch.count, maxPerType: ch.maxPerType });
      await glimpse(scene, { title: 'CHALLENGE', subtitle: ch.label.toUpperCase(), ms: TUNING.glimpseMs });
      const recall = await recallStep(scene, { allowSkip: true, title: 'CHALLENGE · DEBRIEF' });
      if (!recall) return go('hq');
      const qs = buildQuestions(scene, { n: ch.total, seed: ch.seed + ':ch:' + freshSeed(), focus: missedTypes(scene, recall), cbSafe: P().settings.cbSafe });
      const answers = await askQuestions(scene, qs, { feedback: 'instant' });
      if (!answers) return go('hq');
      const correct = answers.filter((a) => a.correct).length;
      updateRatings(answers, recall);
      const res = applyRun({ xp: xpFor(answers, recall), correct, total: answers.length, recallHits: recall.hits.size, recallIntrusions: recall.intrusions.length, ...trickStats(answers) });
      const verdict = correct > ch.score ? `You beat ${ch.from}!` : correct === ch.score ? `Dead heat with ${ch.from}.` : `${ch.from} wins this one.`; // debrief() escapes it
      debrief({ eyebrow: verdict, correct, total: answers.length, answers, recall, res,
        primary: { label: 'Send it back', act: () => shareChallenge(ch, correct, answers.length) },
        secondary: [{ label: 'Back to base', act: () => go('hq') }] });
      if (correct > ch.score) confetti();
    },
  });
}

/* ---------------- Quick Recon drill (adaptive) ---------------- */
export async function quickRecon() {
  const p = P();
  const level = (p.rating.detail + p.rating.spatial + p.rating.discipline) / 3;
  const count = Math.round(5 + (level / 100) * 8);
  const seed = 'qr-' + freshSeed();
  const theme = makeRng(seed).pick(DAILY_THEMES);
  rememberSeed(seed);
  const scene = generateScene({ seed, theme, count, maxPerType: level > 45 ? 2 : 1 });
  await glimpse(scene, { title: 'QUICK RECON', subtitle: `${count} OBJECTS`, ms: TUNING.glimpseMs });
  const qs = buildQuestions(scene, { n: 8, seed: seed + ':q', cbSafe: p.settings.cbSafe });
  const answers = await askQuestions(scene, qs, { feedback: 'instant' });
  if (!answers) return go('hq');
  const correct = answers.filter((a) => a.correct).length;
  updateRatings(answers, null);
  update((pp) => { const d = pp.drills.glimpse || (pp.drills.glimpse = { best: 0, plays: 0 }); d.plays++; d.best = Math.max(d.best, correct); });
  const res = applyRun({ xp: xpFor(answers, null), correct, total: answers.length, ...trickStats(answers) });
  debrief({ eyebrow: `Quick Recon · ${count} objects`, correct, total: answers.length, answers, recall: null, res,
    primary: { label: 'Go again', act: () => quickRecon() }, secondary: [] ,
    challenge: { seed, theme, count, maxPerType: level > 45 ? 2 : 1, label: 'Quick Recon' } });
}

/* ---------------- sharing ---------------- */
export async function shareText(text, copiedMsg) {
  try {
    if (navigator.share) { await navigator.share({ text }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(text); (await import('../core/fx.js')).toast(copiedMsg); }
  catch {
    const m = modal(`<h3>Copy this</h3><textarea class="recall-box mt12" readonly>${esc(text)}</textarea><button class="btn mt16" data-act="x">Done</button>`);
    on(m.el, { x: () => m.close() });
  }
}
