// The official monthly evaluation: 5 rounds → score /100 → Level 1–10 + 5-skill profile + training plan.
import { TUNING, APP } from '../config.js';
import { generateScene } from '../engine/scene.js';
import { buildQuestions, SKILLS } from '../engine/questions.js';
import { recallScore } from '../engine/recall.js';
import { scoreEvaluation, trainingPlan } from '../engine/scoring.js';
import { LEVELS } from '../data/progression.js';
import { P, update, today, daysBetween } from '../core/store.js';
import { freshSeed, makeRng } from '../core/rng.js';
import { sfx } from '../core/audio.js';
import { confetti, countUp, haptic, sleep } from '../core/fx.js';
import { mount, on, esc, $, ICON, modal } from './dom.js';
import { glimpse, recallStep, askQuestions, missedTypes } from './run.js';
import { runFlicker, runRadar } from './drills.js';
import { applyRun, celebrate } from './rewards.js';
import { go } from './router.js';
import { shareText } from './modes.js';

export const ROUNDS = [
  { key: 'recon',   name: 'Recon Photo',  skill: 'Recall + Detail', desc: '10 seconds on a scene. List everything you saw, then answer questions on the details.' },
  { key: 'layout',  name: 'Layout',       skill: 'Spatial',         desc: 'Another scene. This time: where was everything?' },
  { key: 'trick',   name: 'Discipline',   skill: 'Discipline',      desc: 'Some things we ask about were never there. Only say yes if you saw it.' },
  { key: 'flicker', name: 'Flicker',      skill: 'Change',          desc: 'Two photos flash back and forth. Tap the one thing that changes.' },
  { key: 'radar',   name: 'Radar',        skill: 'Memory span',     desc: 'Contacts blink on the radar. Mark them all. It gets harder until you miss.' },
];

export const SKILL_COLORS = { memory: '#ffb300', detail: '#3f7cff', spatial: '#00bfa5', change: '#ff7a3c', discipline: '#b06bff' };

export function lastEval() { const e = P().evaluations; return e.length ? e[e.length - 1] : null; }
export function evalDaysLeft() {
  const l = lastEval();
  if (!l) return 0;
  return Math.max(0, TUNING.evalCooldownDays - daysBetween(l.date, today()));
}

/** Entry screen: explains the evaluation, or shows when the next official one is available. */
export function evaluationIntro() {
  const ip = P().evalInProgress;
  const left = evalDaysLeft();
  const l = lastEval();
  const s = mount(`
    <div class="row"><button class="icon-btn" data-act="back">${ICON.back}</button></div>
    <div class="mt24 eyebrow">Official evaluation</div>
    <h1 class="mt8">${l ? 'Monthly re-evaluation' : 'Find your level'}</h1>
    <p class="mt12">Five short rounds, about 8 minutes. You get a score out of 100, an observation level from 1 to 10, and a breakdown of five skills with a training plan. Scores are revealed only at the end.</p>
    <div class="col mt16">${ROUNDS.map((r, i) => `<div class="card row" style="padding:12px 14px"><div class="display gold" style="width:26px;font-size:20px">${i + 1}</div><div class="grow"><b>${r.name}</b><p class="note">${r.skill}</p></div></div>`).join('')}</div>
    <p class="note mt16">Find a quiet minute. Each official evaluation uses brand-new scenes, and it can be taken once every ${TUNING.evalCooldownDays} days so your monthly trend is real progress, not memory of last month's test.</p>
    <div class="spacer"></div>
    <div class="col mt16">
      ${ip ? `<button class="btn" data-act="resume">${ICON.play} Resume — round ${ip.round + 1} of 5</button>` : left > 0
        ? `<div class="card center"><div class="eyebrow">Next official evaluation in</div><div class="display gold" style="font-size:34px">${left} day${left === 1 ? '' : 's'}</div></div>
           <button class="btn ghost" data-act="practice">Practice run (unofficial)</button>`
        : `<button class="btn" data-act="start">${ICON.play} Begin evaluation</button>`}
      ${l ? '<button class="link" data-act="report">View last report</button>' : ''}
    </div>`);
  on(s, {
    back: () => go('hq'),
    start: () => startEval(false),
    practice: () => startEval(true),
    resume: () => { update((p) => { p.evalInProgress.tries = (p.evalInProgress.tries || 0) + 1; }); runEval(); },
    report: () => showReport(lastEval(), null),
  });
}

function startEval(practice) {
  update((p) => { p.evalInProgress = { seed: 'eval-' + freshSeed(), round: 0, rounds: {}, practice, started: Date.now() }; });
  runEval();
}

async function interstitial(i) {
  const r = ROUNDS[i];
  return new Promise((resolve) => {
    const s = mount(`
      <div class="roundbar">${ROUNDS.map((_, k) => `<i class="${k < i ? 'done' : k === i ? 'cur' : ''}"></i>`).join('')}</div>
      <div class="eyebrow">Round ${i + 1} of 5</div>
      <h1 class="mt8">${r.name}</h1>
      <div class="pill teal mt12">${r.skill}</div>
      <p class="mt16" style="font-size:17px;color:var(--text)">${r.desc}</p>
      <div class="spacer"></div>
      <div class="col"><button class="btn" data-act="go">${ICON.play} Ready</button><button class="link" data-act="later">Pause — finish later</button></div>`);
    on(s, { go: () => resolve(true), later: () => resolve(false) });
  });
}

async function runEval() {
  const st = () => P().evalInProgress;
  const seed = st().seed + (st().tries ? ':t' + st().tries : ''); // resumed rounds get fresh scenes
  const rng = makeRng(seed);
  const themesA = rng.shuffle(['market', 'street', 'harbor']);
  const themesB = rng.shuffle(['airbase', 'camp', 'safehouse']);
  const saveRound = (key, data) => update((p) => { p.evalInProgress.rounds[key] = data; p.evalInProgress.round++; });

  while (st() && st().round < ROUNDS.length) {
    const i = st().round;
    if (!(await interstitial(i))) return go('hq');
    const key = ROUNDS[i].key;
    const label = `EVAL · ROUND ${i + 1}/5`;
    if (key === 'recon') {
      const scene = generateScene({ seed: seed + ':r1', theme: themesA[0], count: 10, maxPerType: 1 });
      await glimpse(scene, { title: label, subtitle: 'RECON PHOTO', ms: TUNING.glimpseMs });
      const rec = await recallStep(scene, { title: `${label} · RECALL` });
      if (!rec) return go('hq');
      const qs = buildQuestions(scene, { n: 6, seed: seed + ':q1', focus: missedTypes(scene, rec), cbSafe: P().settings.cbSafe, mix: { color: 3, number: 1, count: 2 } });
      const ans = await askQuestions(scene, qs, { feedback: 'deferred', confidence: true });
      if (!ans) return go('hq');
      saveRound(key, { recall: recallScore(rec), hits: rec.hits.size, total: rec.total, intrusions: rec.intrusions.length, dontKnow: rec.dontKnow,
        answers: ans.map((a) => ({ correct: a.correct, sure: a.sure })) });
    } else if (key === 'layout') {
      const scene = generateScene({ seed: seed + ':r2', theme: themesB[0], count: 9, maxPerType: 1 });
      await glimpse(scene, { title: label, subtitle: 'LAYOUT', ms: TUNING.glimpseMs });
      const qs = buildQuestions(scene, { n: 6, seed: seed + ':q2', cbSafe: P().settings.cbSafe, mix: { locate: 4, leftOf: 2 } });
      const ans = await askQuestions(scene, qs, { feedback: 'deferred', confidence: true });
      if (!ans) return go('hq');
      saveRound(key, { answers: ans.map((a) => ({ correct: a.correct, sure: a.sure })) });
    } else if (key === 'trick') {
      const scene = generateScene({ seed: seed + ':r3', theme: themesB[1], count: 9, maxPerType: 1 });
      await glimpse(scene, { title: label, subtitle: 'DISCIPLINE', ms: TUNING.glimpseMs });
      const qs = buildQuestions(scene, { n: 8, seed: seed + ':q3', mix: { yes: 4, no: 4 } });
      const ans = await askQuestions(scene, qs, { feedback: 'deferred', confidence: true });
      if (!ans) return go('hq');
      saveRound(key, { answers: ans.map((a) => ({ correct: a.correct, sure: a.sure, present: a.q.present })) });
    } else if (key === 'flicker') {
      const tr = await runFlicker({ trials: 3, count: 9, label, evalMode: true, seedBase: seed + ':fl' });
      if (!tr) return go('hq');
      saveRound(key, { trials: tr.map((t) => ({ found: t.found, ms: Math.round(t.ms) })) });
    } else if (key === 'radar') {
      const r = await runRadar({ label, start: 3 });
      if (!r) return go('hq');
      saveRound(key, { span: r.span });
    }
  }
  finishEval();
}

function finishEval() {
  const ip = P().evalInProgress;
  const result = scoreEvaluation(ip.rounds);
  const entry = { date: today(), ...result, practice: !!ip.practice };
  const prev = lastEval();
  update((p) => {
    p.evalInProgress = null;
    if (!entry.practice) {
      p.evaluations.push(entry);
      for (const k of Object.keys(result.skills)) p.rating[k] = Math.round(result.skills[k] * 5);
      if (ip.rounds.radar) p.stats.spanBest = Math.max(p.stats.spanBest, ip.rounds.radar.span);
    }
  });
  const res = applyRun({ xp: entry.practice ? 60 : 150, correct: 0, total: 0, recallHits: ip.rounds.recon?.hits || 0, recallIntrusions: ip.rounds.recon?.intrusions || 0 });
  revealSequence(entry, prev && !entry.practice ? prev : null, res);
}

/** Dramatic reveal → full report. */
async function revealSequence(entry, prev, res) {
  const s = mount(`<div class="spacer"></div><div class="center"><div class="eyebrow">Analysing performance</div>
    <div class="display mt16" style="font-size:22px;letter-spacing:.3em" id="scan">SCANNING</div></div><div class="spacer"></div>`);
  for (let i = 0; i < 4; i++) { sfx.blip(); haptic('tick'); $('#scan', s).textContent = 'SCANNING' + '.'.repeat(i); await sleep(380); }
  sfx.boom(); haptic('heavy');
  showReport(entry, prev, res);
}

function radarChart(skills, prevSkills) {
  const keys = ['memory', 'detail', 'spatial', 'change', 'discipline'];
  const cx = 150, cy = 150, R = 110;
  const pt = (i, v) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5; return [cx + Math.cos(a) * R * v, cy + Math.sin(a) * R * v]; };
  const poly = (vals) => vals.map((v, i) => pt(i, v).map((x) => x.toFixed(1)).join(',')).join(' ');
  const rings = [0.25, 0.5, 0.75, 1].map((k) => `<polygon points="${poly(keys.map(() => k))}" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="1"/>`).join('');
  const spokes = keys.map((_, i) => { const [x, y] = pt(i, 1); return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="rgba(255,255,255,.1)"/>`; }).join('');
  const labels = keys.map((k, i) => { const [x, y] = pt(i, 1.2); return `<text x="${x}" y="${y + 4}" text-anchor="middle" fill="#9aa6cf" font-family="Chakra Petch" font-weight="600" font-size="12" letter-spacing="1">${SKILLS[k].name.toUpperCase()}</text>`; }).join('');
  const prevPoly = prevSkills ? `<polygon points="${poly(keys.map((k) => prevSkills[k] / 20))}" fill="none" stroke="rgba(255,255,255,.45)" stroke-dasharray="4 4" stroke-width="2"/>` : '';
  const cur = poly(keys.map((k) => Math.max(0.04, skills[k] / 20)));
  return `<svg viewBox="0 0 300 300" class="radar-wrap">${rings}${spokes}${prevPoly}
    <polygon points="${cur}" fill="rgba(255,179,0,.25)" stroke="#ffb300" stroke-width="3" stroke-linejoin="round"/>
    ${keys.map((k, i) => { const [x, y] = pt(i, Math.max(0.04, skills[k] / 20)); return `<circle cx="${x}" cy="${y}" r="5" fill="${SKILL_COLORS[k]}" stroke="#151a2e" stroke-width="2"/>`; }).join('')}
    ${labels}</svg>`;
}

function levelBadge(level, name) {
  return `<div class="levelbadge"><svg viewBox="0 0 100 100"><polygon points="50,3 93,27 93,73 50,97 7,73 7,27" fill="#16215a" stroke="#ffb300" stroke-width="3"/>
    <polygon points="50,11 86,31 86,69 50,89 14,69 14,31" fill="none" stroke="rgba(255,179,0,.35)" stroke-width="1.5"/></svg>
    <div class="n">${level}</div><div class="t">${esc(name.toUpperCase())}</div></div>`;
}

export function showReport(entry, prev, res = null) {
  const skills = entry.skills;
  const sorted = Object.entries(skills).sort((a, b) => b[1] - a[1]);
  const best = sorted[0], worst = sorted[sorted.length - 1];
  const plan = trainingPlan(skills);
  const nextLevel = LEVELS.find((l) => l.n === entry.level + 1);
  const toNext = nextLevel ? nextLevel.min - entry.total : 0;
  const c = entry.calib || {};
  let calibLine = '';
  if (c.sureN >= 3 && c.unsureN >= 2 && c.sureAcc !== null && c.unsureAcc !== null) {
    calibLine = c.sureAcc >= c.unsureAcc + 0.15
      ? `Your confidence is well calibrated: when you felt sure you were right ${Math.round(c.sureAcc * 100)}% of the time, versus ${Math.round(c.unsureAcc * 100)}% when guessing.`
      : `Your confidence and accuracy are loosely linked (sure: ${Math.round(c.sureAcc * 100)}% right, guessing: ${Math.round(c.unsureAcc * 100)}% right). Training helps you learn when to trust your eyes.`;
  } else if (c.sureN >= 3 && c.sureAcc !== null) {
    calibLine = `You answered almost everything as "sure" and were right ${Math.round(c.sureAcc * 100)}% of the time.`;
  } else if (c.unsureN >= 3 && c.unsureAcc !== null) {
    calibLine = `You marked almost everything as a guess, yet were right ${Math.round(c.unsureAcc * 100)}% of the time. Trust your eyes more: confident correct answers score higher.`;
  }
  const trend = prev ? entry.total - prev.total : null;
  const s = mount(`
    <div class="row"><button class="icon-btn" data-act="home">${ICON.close}</button><div class="grow"></div>${entry.practice ? '<span class="pill">Practice — not recorded</span>' : `<span class="pill gold">Official · ${esc(entry.date)}</span>`}</div>
    <div class="result-hero mt12">
      <div class="eyebrow">Observation level</div>
      ${levelBadge(entry.level, entry.levelName)}
      <div class="big-score"><span id="tot">0</span><small>/100</small></div>
      ${trend !== null ? `<div class="pill ${trend >= 0 ? 'teal' : 'red'} mt8">${trend >= 0 ? '▲' : '▼'} ${Math.abs(trend)} since ${esc(prev.date)}</div>` : ''}
      ${nextLevel ? `<p class="mt8">${toNext} point${toNext === 1 ? '' : 's'} to Level ${nextLevel.n} · ${esc(nextLevel.name)}</p>` : '<p class="mt8 gold">Maximum level.</p>'}
    </div>
    <div class="card mt16">${radarChart(skills, prev?.skills)}${prev ? '<p class="note center">Dashed line: last evaluation</p>' : ''}</div>
    <div class="card mt16"><div class="skillbars">${Object.keys(SKILLS).map((k) => `
      <div class="skillbar"><div class="lbl"><span>${SKILLS[k].icon} ${SKILLS[k].name}</span><span>${skills[k]}/20${prev ? ` <small class="${skills[k] - prev.skills[k] >= 0 ? 'teal' : 'red'}">${skills[k] - prev.skills[k] >= 0 ? '+' : ''}${skills[k] - prev.skills[k]}</small>` : ''}</span></div>
      <div class="bar"><i data-w="${(skills[k] / 20) * 100}" style="width:0;background:${SKILL_COLORS[k]}"></i></div>
      <p class="note mt8">${SKILLS[k].blurb}</p></div>`).join('')}</div></div>
    <div class="card mt16"><div class="eyebrow">Assessment</div>
      <p class="mt8" style="color:var(--text)">Strongest: <b class="teal">${SKILLS[best[0]].name}</b>. Biggest opportunity: <b class="gold">${SKILLS[worst[0]].name}</b>.</p>
      ${calibLine ? `<p class="mt8">${esc(calibLine)}</p>` : ''}</div>
    <div class="section-title"><h3>Your training plan</h3><span class="eyebrow">This month</span></div>
    <div class="col">${plan.map((pl, i) => `<button class="card tap row" data-act="drill" data-d="${pl.drill}" style="text-align:left"><div class="display gold" style="font-size:22px;width:26px">${i + 1}</div>
      <div class="grow"><b>${esc(SKILLS[pl.skill].name)} · ${pl.value}/20</b><p class="note">${esc(pl.why)}</p></div>${ICON.play}</button>`).join('')}</div>
    <p class="note mt16">Do a Daily Recon plus one plan drill each day. Your next official evaluation unlocks in ${TUNING.evalCooldownDays} days — compare then. This is practice for noticing and remembering details; it is not a medical or IQ test.</p>
    <div class="col mt24"><button class="btn" data-act="home">Back to base</button><button class="btn teal" data-act="share">${ICON.share} Share my level</button></div>`);
  countUp($('#tot', s), entry.total, { ms: 1200 });
  setTimeout(() => s.querySelectorAll('.bar i').forEach((b) => { b.style.width = b.dataset.w + '%'; }), 300);
  if (res) { setTimeout(() => { sfx.levelup(); confetti({ count: 180 }); celebrate(res); }, 900); }
  on(s, {
    home: () => go('hq'),
    drill: (b) => go('drill', b.dataset.d),
    share: () => shareText(`${APP.name} evaluation: Level ${entry.level} · ${entry.levelName} (${entry.total}/100)\nStrongest skill: ${SKILLS[best[0]].name}\nWhat's your level? ${APP.url}`, 'Copied — share it anywhere.'),
  });
}
