// Scoring for the official evaluation: five skills × 20 points = 100 → Level 1–10.
import { levelFor } from '../data/progression.js';

/** Inverse standard normal CDF (Acklam) for d'. */
export function zInv(p) {
  const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
  const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
  const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
  const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
  const pl = 0.02425, ph = 1 - pl;
  let q, r;
  if (p < pl) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
  if (p <= ph) { q = p - 0.5; r = q * q; return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1); }
  q = Math.sqrt(-2 * Math.log(1 - p));
  return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
}

/** Loglinear-corrected d' from yes/no presence answers. */
export function dPrime(hits, signalN, fas, noiseN) {
  const H = (hits + 0.5) / (signalN + 1), F = (fas + 0.5) / (noiseN + 1);
  return zInv(H) - zInv(F);
}

/** Points for one answered MCQ with a confidence rating (Chief's rule: right-but-unsure counts less). */
export function confidencePoints(a) {
  if (!a.correct) return 0;
  return a.sure === false ? 0.6 : 1;
}

/**
 * rounds: {
 *   recon: { recall: 0..1, intrusions, answers: [{correct, sure}] },
 *   layout: { answers: [...] },
 *   trick: { answers: [{correct, present, sure}] },
 *   flicker: { trials: [{found, ms}] },
 *   radar: { span }
 * }
 */
export function scoreEvaluation(rounds) {
  const avg = (arr) => (arr.length ? arr.reduce((s, x) => s + x, 0) / arr.length : 0);
  const clamp01 = (x) => Math.max(0, Math.min(1, x));

  const spanNorm = clamp01(((rounds.radar?.span || 0) - 2) / 6);           // span 8+ → full
  const memory = 20 * clamp01(0.6 * (rounds.recon?.recall || 0) + 0.4 * spanNorm);

  const detail = 20 * avg((rounds.recon?.answers || []).map(confidencePoints));
  const spatial = 20 * avg((rounds.layout?.answers || []).map(confidencePoints));

  const t = rounds.trick?.answers || [];
  const sig = t.filter((a) => a.present), noi = t.filter((a) => !a.present);
  const hits = sig.filter((a) => a.correct).length, fas = noi.filter((a) => !a.correct).length;
  const dp = dPrime(hits, sig.length, fas, noi.length);
  const dpMax = dPrime(sig.length, sig.length, 0, noi.length);
  const intrPenalty = Math.min(6, 2 * (rounds.recon?.intrusions || 0));
  const discipline = (sig.length && noi.length && dpMax > 0) ? Math.max(0, 20 * clamp01(dp / dpMax) - intrPenalty) : 0;

  const change = 20 * avg((rounds.flicker?.trials || []).map((tr) =>
    tr.found ? Math.max(0.35, Math.min(1, 1 - (tr.ms - 2000) / 16000)) : 0));

  const skills = {
    memory: Math.round(memory), detail: Math.round(detail), spatial: Math.round(spatial),
    change: Math.round(change), discipline: Math.round(discipline),
  };
  const total = Object.values(skills).reduce((s, x) => s + x, 0);

  // calibration insight: accuracy when sure vs. when unsure
  const all = [...(rounds.recon?.answers || []), ...(rounds.layout?.answers || []), ...t];
  const sure = all.filter((a) => a.sure !== false), unsure = all.filter((a) => a.sure === false);
  const acc = (xs) => (xs.length ? xs.filter((a) => a.correct).length / xs.length : null);
  const calib = { sureAcc: acc(sure), unsureAcc: acc(unsure), sureN: sure.length, unsureN: unsure.length };

  const level = levelFor(total);
  return { skills, total, level: level.n, levelName: level.name, dprime: dp, calib };
}

/** Training-plan: weakest skills first, mapped to the drill that trains them. */
export const DRILL_FOR_SKILL = {
  memory: { drill: 'kim', why: 'Kim’s Game builds the habit of logging every object.' },
  detail: { drill: 'glimpse', why: 'Recon Glimpse asks about colours, numbers and counts.' },
  spatial: { drill: 'radar', why: 'Radar trains where-things-were memory.' },
  change: { drill: 'flicker', why: 'Flicker trains you to catch what is different.' },
  discipline: { drill: 'glimpse', why: 'Trick questions train you to report only what you saw.' },
};
export function trainingPlan(skills) {
  return Object.entries(skills).sort((a, b) => a[1] - b[1]).slice(0, 3).map(([skill, v]) => ({ skill, value: v, ...DRILL_FOR_SKILL[skill] }));
}

/** Move a training rating (0..100) toward a run's performance (0..1). */
export function nudgeRating(old, perf, k = 0.18) {
  return Math.round(Math.max(0, Math.min(100, old + k * (perf * 100 - old))));
}
