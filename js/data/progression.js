// Levels (from the monthly evaluation), ranks (from XP) and medals.

export const LEVELS = [
  { n: 1, name: 'Rookie',    min: 0 },
  { n: 2, name: 'Cadet',     min: 10 },
  { n: 3, name: 'Scout',     min: 20 },
  { n: 4, name: 'Watcher',   min: 30 },
  { n: 5, name: 'Spotter',   min: 40 },
  { n: 6, name: 'Tracker',   min: 50 },
  { n: 7, name: 'Ranger',    min: 60 },
  { n: 8, name: 'Sentinel',  min: 70 },
  { n: 9, name: 'Hawk',      min: 80 },
  { n: 10, name: 'Eagle Eye', min: 90 },
];
export function levelFor(total) {
  const t = Math.max(0, Math.min(100, total));
  return LEVELS.slice().reverse().find((l) => t >= l.min) || LEVELS[0];
}

export const RANKS = [
  { name: 'Recruit', xp: 0 },
  { name: 'Cadet', xp: 250 },
  { name: 'Wingman', xp: 700 },
  { name: 'Flight Officer', xp: 1400 },
  { name: 'Lieutenant', xp: 2400 },
  { name: 'Captain', xp: 3800 },
  { name: 'Major', xp: 5600 },
  { name: 'Commander', xp: 8000 },
  { name: 'Squadron Leader', xp: 11000 },
  { name: 'Ace', xp: 15000 },
  { name: 'Top Gun', xp: 20000 },
];
export function rankFor(xp) {
  let i = 0;
  while (i + 1 < RANKS.length && xp >= RANKS[i + 1].xp) i++;
  const cur = RANKS[i], next = RANKS[i + 1] || null;
  const pct = next ? (xp - cur.xp) / (next.xp - cur.xp) : 1;
  return { index: i, ...cur, next, pct, toNext: next ? next.xp - xp : 0 };
}

// Medals: earned once. `test(p, ctx)` runs after every run with the profile and the run context.
export const MEDALS = [
  { id: 'first_look', name: 'First Look', desc: 'Complete your first run.', icon: '👁️', test: (p) => p.stats.runs >= 1 },
  { id: 'evaluated', name: 'Certified', desc: 'Complete an official evaluation.', icon: '🎖️', test: (p) => p.evaluations.length >= 1 },
  { id: 'perfect', name: 'Clean Sweep', desc: 'Answer every question right in a run.', icon: '💯', test: (p) => p.stats.perfect >= 1 },
  { id: 'perfect5', name: 'Flawless x5', desc: 'Five perfect runs.', icon: '🏅', test: (p) => p.stats.perfect >= 5 },
  { id: 'streak3', name: 'On Watch', desc: '3-day streak.', icon: '🔥', test: (p) => p.streak.best >= 3 },
  { id: 'streak7', name: 'Week on Watch', desc: '7-day streak.', icon: '🔥', test: (p) => p.streak.best >= 7 },
  { id: 'streak30', name: 'Iron Watch', desc: '30-day streak.', icon: '⚔️', test: (p) => p.streak.best >= 30 },
  { id: 'daily1', name: 'Daily Sortie', desc: 'Finish a Daily Recon.', icon: '📅', test: (p) => Object.values(p.daily).some((d) => d.done) },
  { id: 'daily_perfect', name: 'Ten for Ten', desc: 'Score 10/10 on a Daily Recon.', icon: '🎯', test: (p) => Object.values(p.daily).some((d) => d.score === 10) },
  { id: 'recall8', name: 'Total Recall', desc: 'Name 8+ things from one scene with no false alarms.', icon: '🧠', test: (p, c) => c && c.recallHits >= 8 && c.recallIntrusions === 0 },
  { id: 'no_fa', name: 'Steady Eyes', desc: 'Reject every trick question in a run.', icon: '🛡️', test: (p, c) => c && c.trickTotal >= 2 && c.trickCorrect === c.trickTotal },
  { id: 'span6', name: 'Radar Mind', desc: 'Hold 6 contacts in Radar.', icon: '📡', test: (p) => p.stats.spanBest >= 6 },
  { id: 'span8', name: 'Radar Master', desc: 'Hold 8 contacts in Radar.', icon: '🛰️', test: (p) => p.stats.spanBest >= 8 },
  { id: 'flicker2', name: 'Quick Draw', desc: 'Spot a change in under 2 seconds.', icon: '⚡', test: (p) => p.stats.flickerBestMs !== null && p.stats.flickerBestMs < 2000 },
  { id: 'theater1', name: 'Bazaar Cleared', desc: 'Clear all Bazaar missions.', icon: '🏪', test: (p, c, M) => M && M.theaterCleared(p, 0) },
  { id: 'theater2', name: 'Flight Line Cleared', desc: 'Clear all Flight Line missions.', icon: '✈️', test: (p, c, M) => M && M.theaterCleared(p, 1) },
  { id: 'theater3', name: 'Harbour Cleared', desc: 'Clear all Harbour missions.', icon: '⚓', test: (p, c, M) => M && M.theaterCleared(p, 2) },
  { id: 'theater4', name: 'Camp Cleared', desc: 'Clear all Forward Camp missions.', icon: '⛺', test: (p, c, M) => M && M.theaterCleared(p, 3) },
  { id: 'theater5', name: 'Safehouse Cleared', desc: 'Clear all Safehouse missions.', icon: '🗝️', test: (p, c, M) => M && M.theaterCleared(p, 4) },
  { id: 'stars150', name: 'Full Marks', desc: 'Earn all 150 campaign stars.', icon: '⭐', test: (p, c, M) => M && M.totalStars(p) >= 150 },
  { id: 'level5', name: 'Spotter', desc: 'Reach observation Level 5.', icon: '🦅', test: (p) => p.evaluations.some((e) => e.level >= 5) },
  { id: 'level10', name: 'Eagle Eye', desc: 'Reach observation Level 10.', icon: '🦅', test: (p) => p.evaluations.some((e) => e.level >= 10) },
];
