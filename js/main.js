// Boot: routes, intro, deep links, service worker.
import { routes, go } from './ui/router.js';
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
// Android back button / browser back: return to base rather than leaving the app mid-game.
window.addEventListener('popstate', () => { if (P().onboarded) go('hq'); });

async function boot() {
  checkMedals();
  const m = location.hash.match(/#c=([A-Za-z0-9+/_-]+)/);
  const challenge = m ? decodeChallenge(m[1]) : null;
  const seenIntro = sessionStorage.getItem('eyeson.intro');
  if (!seenIntro) { sessionStorage.setItem('eyeson.intro', '1'); await studioIntro(); }
  if (challenge) {
    if (!P().callsign) { /* new player from a challenge link: play first, onboard after */ }
    unlockAudio();
    return challengeIntro(challenge);
  }
  titleScreen();
}

boot().catch((e) => {
  console.error(e);
  document.getElementById('app').innerHTML = `<div class="screen" style="justify-content:center;text-align:center"><h2>Something went wrong</h2><p class="mt8">${String(e.message || e)}</p><button class="btn mt16" onclick="location.reload()">Reload</button></div>`;
});

if ('serviceWorker' in navigator && location.protocol === 'https:') {
  window.addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
}
