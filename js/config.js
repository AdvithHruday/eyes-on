// Single place for name, version and tuning constants.
export const APP = {
  name: 'EYES ON',
  short: 'EYES ON',
  tagline: 'You get 10 seconds.',
  studio: 'TOP GUN PRODUCTIONS',
  version: '1.0.0',
  url: 'https://advithhruday.github.io/eyes-on/',
};

// Test hooks for tools/e2e.mjs — only ever active on a local dev server, never on the live site.
const LOCAL = typeof location !== 'undefined' && /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
const QA_FAST = LOCAL && /[?&]qa=fast/.test(location.search);
export const QA = LOCAL && /[?&]qa=/.test(location.search);

export const TUNING = {
  glimpseMs: QA_FAST ? 1200 : 10000,          // fixed viewing time for evaluation + daily (fairness)
  evalCooldownDays: 30,      // official evaluation once a month
  dailyEpoch: '2026-12-01',  // Daily #1
  flickerOnMs: 240,          // Rensink flicker paradigm timings
  flickerBlankMs: 80,
  flickerMaxMs: 30000,
};
