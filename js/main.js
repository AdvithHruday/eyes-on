// Boot: routes, intro, deep links, service worker.
import { routes, go, consumeSwallowedPop } from './ui/router.js';
import { currentScreen } from './ui/dom.js';
import { P } from './core/store.js';
import { unlockAudio } from './core/audio.js';
import { studioIntro, titleScreen, onboarding, hq, campaign, record } from './ui/hq.js';
import { missionBrief, dailyIntro, quickRecon, challengeIntro, decodeChallenge } from './ui/modes.js';
import { flickerDrill, radarDrill, kimDrill } from './ui/drills.js';
import { evaluationIntro } from './ui/evaluation.js';
import { checkMedals } from './ui/rewards.js';

Object.assign(routes, {
  title: titleScreen,
  onboard: (step = 0) => onboarding(step),
  hq: () => (P().onboarded ? hq() : onboarding(0)),
  campaign,
  record,
  mission: (i) => missionBrief(i),
  daily: dailyIntro,
  evaluation: evaluationIntro,
  drill: (id) => ({ glimpse: quickRecon, flicker: flickerDrill, radar: radarDrill, kim: kimDrill }[id] || hq)(),
});

document.documentElement.classList.toggle('reduce-motion', !!P().settings.reduceMotion);
document.addEventListener('pointerdown', unlockAudio, { capture: true });
// Android back button / browser back. Off Base, router.go keeps one history entry armed, so Back is
// handled in-game: close a dialog, ask to abort a run (same path as the ✕ button, so no orphaned timers),
// or step back a screen. On Base nothing is armed, so Back leaves the app as players expect.
window.addEventListener('popstate', () => {
  if (consumeSwallowedPop()) return;
  if (!P().onboarded) return;
  history.pushState({ eyes: 1 }, '');
  const openModal = document.querySelector('.modal-back');
  if (openModal) { const no = openModal.querySelector('[data-act="no"]'); if (no) no.click(); else openModal.remove(); return; }
  const scr = currentScreen();
  const btn = scr && (scr.querySelector('[data-act="quit"]') || scr.querySelector('[data-act="back"]') || scr.querySelector('[data-act="home"]'));
  if (btn) btn.click();
  else if (document.querySelector('.nav')) go('hq');
  // otherwise (mid-glimpse or countdown) Back is ignored — the round lasts only seconds.
});

async function boot() {
  checkMedals();
  const m = location.hash.match(/#c=([A-Za-z0-9+/_-]+)/);
  const challenge = m ? decodeChallenge(m[1]) : null;
  let seenIntro = false;
  try { seenIntro = !!sessionStorage.getItem('eyeson.intro'); sessionStorage.setItem('eyeson.intro', '1'); } catch { /* storage blocked: show the intro */ }
  if (!seenIntro) await studioIntro();
  if (challenge) {
    if (!P().callsign) { /* new player from a challenge link: play first, onboard after */ }
    unlockAudio();
    return challengeIntro(challenge);
  }
  titleScreen();
}

boot().catch((e) => {
  console.error(e);
  const app = document.getElementById('app');
  app.innerHTML = '<div class="screen" style="justify-content:center;text-align:center"><h2>Something went wrong</h2><p class="mt8" id="errmsg"></p><button class="btn mt16" id="errreload">Reload</button></div>';
  app.querySelector('#errmsg').textContent = String(e?.message || e); // never parsed as HTML
  app.querySelector('#errreload').addEventListener('click', () => location.reload());
});

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  // A new version took over. Reload into it at a calm moment (title/Base), never mid-run.
  if (navigator.serviceWorker.controller) {
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      const calm = () => !document.querySelector('.modal-back') && (document.querySelector('.title-screen') || document.querySelector('.nav [data-to="hq"].on'));
      if (calm()) { location.reload(); return; }
      const t = setInterval(() => { if (calm()) { clearInterval(t); location.reload(); } }, 1500);
    });
  }
}
