// XP, streaks, medals and the shared debrief pieces.
import { P, update, markActive } from '../core/store.js';
import { MEDALS, rankFor } from '../data/progression.js';
import * as M from '../data/missions.js';
import { sfx } from '../core/audio.js';
import { confetti, toast, haptic, later } from '../core/fx.js';
import { esc } from './dom.js';

/**
 * Apply the result of any run. ctx: { xp, correct, total, perfect, recallHits, recallIntrusions, trickTotal, trickCorrect }
 * Returns { xpGained, rankBefore, rankAfter, rankUp, streakEvents, newMedals }
 */
export function applyRun(ctx) {
  const before = rankFor(P().xp);
  const streakEvents = markActive();
  update((p) => {
    p.xp += Math.max(0, Math.round(ctx.xp || 0));
    p.stats.runs++;
    p.stats.questions += ctx.total || 0;
    p.stats.correct += ctx.correct || 0;
    if (ctx.total && ctx.correct === ctx.total) p.stats.perfect++;
  });
  const after = rankFor(P().xp);
  const newMedals = checkMedals(ctx);
  return { xpGained: Math.round(ctx.xp || 0), rankBefore: before, rankAfter: after, rankUp: after.index > before.index, streakEvents, newMedals };
}

export function checkMedals(ctx = null) {
  const p = P();
  const got = [];
  for (const m of MEDALS) {
    if (p.medals[m.id]) continue;
    let ok = false;
    try { ok = m.test(p, ctx, M); } catch { ok = false; }
    if (ok) got.push(m);
  }
  if (got.length) update((pp) => { for (const m of got) pp.medals[m.id] = Date.now(); });
  return got;
}

/** Celebrate rank-ups, streaks, medals after the debrief renders. */
export function celebrate(res) {
  let delay = 400;
  if (res.streakEvents.includes('extended') || res.streakEvents.includes('started')) {
    later(() => toast(`🔥 Streak: <b>${P().streak.count} day${P().streak.count > 1 ? 's' : ''}</b>`), delay); delay += 900;
  }
  if (res.streakEvents.includes('frozen')) { later(() => toast('🧊 A streak freeze saved your streak.'), delay); delay += 900; }
  if (res.streakEvents.includes('freeze-earned')) { later(() => toast('🧊 You earned a streak freeze.'), delay); delay += 900; }
  for (const m of res.newMedals) {
    later(() => { sfx.star(2); haptic('success'); toast(`<div class="medal-pop"><span class="mi">${m.icon}</span><div><b>Medal: ${esc(m.name)}</b><br><small>${esc(m.desc)}</small></div></div>`, { ms: 3200 }); }, delay);
    delay += 1300;
  }
  if (res.rankUp) {
    later(() => { sfx.levelup(); confetti({ count: 160 }); toast(`⬆️ Promoted to <b class="gold">${esc(res.rankAfter.name)}</b>`, { ms: 3200 }); }, delay);
  }
}

export function xpBlock(res) {
  const r = res.rankAfter;
  return `<div class="card mt16"><div class="row"><div class="grow"><div class="eyebrow">Rank</div><div class="display" style="font-size:20px">${esc(r.name)}</div></div>
    <div class="display gold" style="font-size:26px">+<span id="xpgain">0</span> XP</div></div>
    <div class="xpbar"><i id="xpfill" style="width:${Math.round(res.rankBefore.index === r.index ? res.rankBefore.pct * 100 : 0)}%"></i></div>
    <p class="note mt8">${r.next ? `${r.toNext.toLocaleString()} XP to ${esc(r.next.name)}` : 'Highest rank reached.'}</p></div>`;
}
