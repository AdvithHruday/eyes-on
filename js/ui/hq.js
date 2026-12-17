// Studio intro, title, onboarding, Base (home), Campaign map, Service Record.
import { APP } from '../config.js';
import { P, update, liveStreak, playedToday, today, resetAll } from '../core/store.js';
import { rankFor, MEDALS, LEVELS } from '../data/progression.js';
import { MISSIONS, THEATERS, missionUnlocked, totalStars } from '../data/missions.js';
import { SKILLS } from '../engine/questions.js';
import { generateScene, renderScene } from '../engine/scene.js';
import { unlockAudio, sfx } from '../core/audio.js';
import { haptic, sleep, toast, reduceMotion } from '../core/fx.js';
import { mount, on, esc, $, ICON, navBar, el, modal, starsHtml } from './dom.js';
import { dailySpec } from './modes.js';
import { lastEval, evalDaysLeft, SKILL_COLORS, showReport } from './evaluation.js';
import { go } from './router.js';

const CALLSIGNS = ['GHOST', 'RAPTOR', 'FALCON', 'NOMAD', 'TALON', 'ECHO', 'BLAZE', 'COMET', 'ONYX', 'SABLE', 'DRIFT', 'JINX', 'RANGER', 'HALO', 'VECTOR', 'ORBIT', 'SPARROW', 'KESTREL', 'STATIC', 'NOVA', 'RIPTIDE', 'CIPHER', 'MIRAGE', 'ARROW'];

/* ---------------- Studio intro ---------------- */
export async function studioIntro() {
  // Make sure the logo is decoded before the timeline starts (slow networks), but never wait > 2.5s.
  const img = new Image(); img.src = 'assets/brand/topgun-intro.png';
  await Promise.race([img.decode().catch(() => {}), new Promise((r) => setTimeout(r, 2500))]);
  return new Promise((resolve) => {
    const intro = el(`<div class="intro" role="img" aria-label="${esc(APP.studio)}">
      <div class="glow"></div><div class="grain"></div>
      <div class="logo-wrap"><div class="streak-line"></div><img class="logo" src="assets/brand/topgun-intro.png" alt="TOP GUN"><div class="prod">PRODUCTIONS</div></div>
      <div class="presents">PRESENTS</div>
      <button class="skip">SKIP ›</button></div>`);
    document.body.appendChild(intro);
    document.querySelector('.boot')?.remove();
    let done = false;
    const end = () => {
      if (done) return; done = true;
      intro.classList.add('out');
      setTimeout(() => { intro.remove(); resolve(); }, 600);
    };
    intro.addEventListener('click', end);
    setTimeout(end, reduceMotion() ? 1200 : 3300);
  });
}

/* ---------------- Title ---------------- */
export function titleScreen() {
  const s = mount(`
    <div class="logo-hero eagle-in"><img src="assets/brand/title-eagle.png" alt=""></div>
    <div class="wordmark">EYES <b>ON</b></div>
    <p class="tag mt12" style="letter-spacing:.2em;font-family:var(--display);text-transform:uppercase;font-size:13px">${esc(APP.tagline)}</p>
    <div class="tap">TAP TO START</div>
    <p class="note" style="position:absolute;bottom:calc(14px + var(--safe-bot));left:0;right:0">${esc(APP.studio)} · v${APP.version}</p>`, { cls: 'title-screen' });
  const start = () => {
    unlockAudio(); sfx.boom(); haptic('heavy');
    if (!P().onboarded) go('onboard'); else go('hq');
  };
  s.addEventListener('click', start, { once: true });
}

/* ---------------- Onboarding ---------------- */
export function onboarding(step = 0) {
  if (step === 0) {
    const s = mount(`
      <div class="spacer"></div>
      <div class="eyebrow center">Welcome, recruit</div>
      <h1 class="center mt12">Most people look.<br><span class="gold">Few people see.</span></h1>
      <p class="center mt16" style="font-size:17px">You get <b style="color:var(--text)">10 seconds</b> with a scene. Then it's gone. How much did you actually notice?</p>
      <div class="col mt24">
        <div class="card row"><span style="font-size:26px">👁️</span><div class="grow"><b>Glimpse</b><p class="note">10 seconds. Take it all in.</p></div></div>
        <div class="card row"><span style="font-size:26px">🧠</span><div class="grow"><b>Recall</b><p class="note">List what you saw, then answer sharp questions.</p></div></div>
        <div class="card row"><span style="font-size:26px">🦅</span><div class="grow"><b>Rise</b><p class="note">Earn stars, ranks and medals. Reach Eagle Eye.</p></div></div>
      </div>
      <div class="spacer"></div>
      <button class="btn mt24" data-act="next">Choose your callsign</button>`);
    on(s, { next: () => onboarding(1) });
    return;
  }
  if (step === 1) {
    const picks = [...CALLSIGNS].sort(() => Math.random() - 0.5).slice(0, 6);
    let chosen = picks[0];
    const s = mount(`
      <div class="eyebrow">Step 1 of 2</div>
      <h1 class="mt8">Your callsign</h1>
      <p class="mt8">This is how you'll appear on challenges you send.</p>
      <input class="text-input mt16" id="cs" maxlength="12" value="${chosen}" autocomplete="off" spellcheck="false">
      <div class="callsigns">${picks.map((c, i) => `<button data-act="pick" data-v="${c}" class="${i === 0 ? 'on' : ''}">${c}</button>`).join('')}</div>
      <div class="spacer"></div>
      <button class="btn mt24" data-act="next">Confirm callsign</button>`);
    const input = $('#cs', s);
    on(s, {
      pick: (b) => { input.value = b.dataset.v; s.querySelectorAll('.callsigns button').forEach((x) => x.classList.toggle('on', x === b)); },
      next: () => {
        const v = input.value.toUpperCase().replace(/[^A-Z0-9 _-]/g, '').trim().slice(0, 12);
        if (v.length < 2) { toast('Callsign needs at least 2 letters.'); return; }
        update((p) => { p.callsign = v; });
        onboarding(2);
      },
    });
    return;
  }
  const s = mount(`
    <div class="eyebrow">Step 2 of 2</div>
    <h1 class="mt8">Find your level, ${esc(P().callsign)}</h1>
    <p class="mt12" style="font-size:17px">Take the evaluation to see where your observation skills stand today, from Level 1 (Rookie) to Level 10 (Eagle Eye). About 8 minutes.</p>
    <div class="card mt16"><div class="eyebrow">You'll get</div>
      <p class="mt8" style="color:var(--text)">A score out of 100 · your level · a 5-skill profile · a personal training plan · a fresh re-evaluation every month to track progress.</p></div>
    <div class="spacer"></div>
    <div class="col mt24">
      <button class="btn" data-act="eval">${ICON.play} Start evaluation</button>
      <button class="btn ghost" data-act="play">Play a mission first</button>
    </div>`);
  on(s, {
    eval: () => { update((p) => { p.onboarded = true; }); go('evaluation'); },
    play: () => { update((p) => { p.onboarded = true; }); go('mission', 0); },
  });
}

/* ---------------- Base (home) ---------------- */
export function hq() {
  const p = P();
  const rank = rankFor(p.xp);
  const streak = liveStreak();
  const d = dailySpec();
  const daily = p.daily[today()];
  const nextIdx = MISSIONS.findIndex((m, i) => missionUnlocked(p, i) && !(p.missions[m.id]?.stars));
  const mi = nextIdx === -1 ? MISSIONS.length - 1 : nextIdx;
  const m = MISSIONS[mi];
  const ev = lastEval();
  const left = evalDaysLeft();
  const drill = (id, name, icon, color, best) => `
    <button class="card tap tile" data-act="drill" data-d="${id}" style="text-align:left">
      <div class="ico" style="background:${color}22;color:${color}">${icon}</div>
      <div><h3>${name}</h3><div class="best">${best}</div></div></button>`;
  const dr = p.drills;
  const s = mount(`
    <div class="topbar">
      <div class="avatar"><img src="assets/brand/icon-192.png" alt=""></div>
      <div class="who"><div class="callsign">${esc(p.callsign || 'RECRUIT')}</div>
        <div class="eyebrow" style="font-size:11px">${esc(rank.name)}${ev ? ` · LVL ${ev.level}` : ''}</div>
        <div class="xpbar"><i style="width:${Math.round(rank.pct * 100)}%"></i></div></div>
      <div class="streak ${playedToday() ? '' : 'cold'}" title="Day streak">${ICON.flame}${streak}</div>
    </div>

    <button class="card tap hero-card" data-act="daily" style="text-align:left;width:100%">
      <div class="row"><span class="pill gold">DAILY RECON #${d.n}</span><div class="grow"></div>${daily?.done ? '<span class="pill teal">Done</span>' : '<span class="pill">1 attempt</span>'}</div>
      <h2 class="mt12">${daily?.done ? `You scored ${daily.score}/10` : 'Today\'s scene is live'}</h2>
      <p class="mt8">${daily?.done ? `<span style="letter-spacing:1px">${daily.grid}</span>` : 'Same scene for every player. Ten seconds. Can you go 10 for 10?'}</p>
      <div class="row mt12"><div class="grow"></div><span class="btn small">${daily?.done ? 'Share' : 'Play'} ›</span></div>
    </button>

    <div class="section-title"><h3>Campaign</h3><span class="eyebrow">${totalStars(p)} / 150 ★</span></div>
    <button class="card tap row" data-act="mission" data-i="${mi}" style="text-align:left;width:100%;border-left:4px solid ${THEATERS[m.theater].color}">
      <div class="grow"><div class="eyebrow">${esc(THEATERS[m.theater].name)} · Mission ${m.number}</div><h3 class="mt8">${esc(m.title)}</h3><p class="note mt8">${esc(m.brief)}</p></div>
      <div class="icon-btn" style="background:var(--gold);color:#1b1400;border:0">${ICON.play}</div></button>

    <div class="section-title"><h3>Training</h3><span class="eyebrow">Unlimited</span></div>
    <div class="tiles">
      ${drill('glimpse', 'Quick Recon', ICON.glimpse, '#ffb300', dr.glimpse ? `Best ${dr.glimpse.best}/8` : 'Scene + questions')}
      ${drill('flicker', 'Flicker', ICON.flicker, '#ff7a3c', dr.flicker ? `Best ${dr.flicker.best}/5` : 'Spot the change')}
      ${drill('radar', 'Radar', ICON.radar, '#00bfa5', dr.radar ? `Best span ${dr.radar.best}` : 'Memory span')}
      ${drill('kim', 'Kim\'s Game', ICON.kim, '#b06bff', dr.kim ? `Best ${dr.kim.best}/5` : 'What\'s missing?')}
    </div>

    <div class="section-title"><h3>Evaluation</h3><span class="eyebrow">Monthly</span></div>
    <button class="card tap row" data-act="eval" style="text-align:left;width:100%">
      ${ev ? `<div style="width:64px;height:64px;flex:none" class="display gold center"><div style="font-size:36px;line-height:1">${ev.level}</div><div class="eyebrow" style="font-size:9px">LEVEL</div></div>` : '<div style="font-size:34px;width:64px;text-align:center">🎖️</div>'}
      <div class="grow">${p.evalInProgress ? `<h3>Resume evaluation</h3><p class="note">Round ${p.evalInProgress.round + 1} of 5 is waiting.</p>`
        : ev ? `<h3>${esc(ev.levelName)} · ${ev.total}/100</h3><p class="note">${left > 0 ? `Next official evaluation in ${left} day${left === 1 ? '' : 's'}` : 'Your monthly re-evaluation is ready'}</p>`
        : '<h3>Find your level</h3><p class="note">8 minutes · score /100 · 5-skill profile</p>'}</div>${ICON.play}</button>
    <p class="note center mt24">${esc(APP.studio)}</p>`, { nav: navBar('hq') });
  on(s, {
    daily: () => go('daily'),
    mission: (b) => go('mission', Number(b.dataset.i)),
    drill: (b) => go('drill', b.dataset.d),
    eval: () => go('evaluation'),
  });
  bindNav();
}

export function bindNav() {
  const nav = document.querySelector('.nav');
  if (!nav) return;
  on(nav, { nav: (b) => go(b.dataset.to) });
}

/* ---------------- Campaign map ---------------- */
export function campaign() {
  const p = P();
  const s = mount(`
    <div class="row"><div class="grow"><div class="eyebrow">Campaign</div><h1 class="mt8">50 missions</h1></div><span class="pill gold" style="font-size:14px">${totalStars(p)}/150 ★</span></div>
    <p class="mt8">Five theatres. Every mission is a hand-placed scene with a fixed answer key — your questions are reshuffled on every attempt.</p>
    ${THEATERS.map((th) => {
      const ms = MISSIONS.filter((m) => m.theater === th.id);
      const tStars = ms.reduce((a, m) => a + (p.missions[m.id]?.stars || 0), 0);
      const open = missionUnlocked(p, ms[0].index);
      return `<div class="theater mt24">
        <div class="theater-head" style="background:linear-gradient(135deg, ${th.color}, ${th.color}99 60%, #16215a)">
          <div class="code">${esc(th.code)}</div><h2>${esc(th.name)}</h2><p>${esc(th.blurb)}</p><div class="tstars">${tStars}/30 ★</div></div>
        <div class="mgrid">${ms.map((m) => {
          const unlocked = missionUnlocked(p, m.index);
          const st = p.missions[m.id]?.stars || 0;
          const isNext = unlocked && !st;
          return `<button class="mnode ${unlocked ? '' : 'locked'} ${isNext ? 'next' : ''}" data-act="m" data-i="${m.index}" ${unlocked ? '' : 'aria-disabled="true"'}>
            ${unlocked ? m.number : `<span style="width:18px;height:18px;display:block">${ICON.lock}</span>`}
            ${unlocked ? `<span class="ms">${'★'.repeat(st)}${'☆'.repeat(3 - st)}</span>` : ''}</button>`;
        }).join('')}</div>
        ${open ? '' : '<p class="note mt8">Clear the previous theatre to unlock.</p>'}</div>`;
    }).join('')}`, { nav: navBar('campaign') });
  on(s, {
    m: (b) => {
      const i = Number(b.dataset.i);
      if (!missionUnlocked(P(), i)) { toast('Earn at least 1 ★ on the previous mission to unlock this one.'); return; }
      go('mission', i);
    },
  });
  bindNav();
  setTimeout(() => s.querySelector('.mnode.next')?.scrollIntoView({ block: 'center', behavior: 'smooth' }), 400);
}

/* ---------------- Service record ---------------- */
export function record() {
  const p = P();
  const rank = rankFor(p.xp);
  const evs = p.evaluations;
  const acc = p.stats.questions ? Math.round((p.stats.correct / p.stats.questions) * 100) : 0;
  const tg = (k, label) => `<div class="toggle"><span>${label}</span><button class="switch ${p.settings[k] ? 'on' : ''}" data-act="set" data-k="${k}" aria-label="${label}"></button></div>`;
  const s = mount(`
    <div class="eyebrow">Service record</div>
    <div class="row mt12"><div class="avatar" style="width:64px;height:64px"><img src="assets/brand/icon-192.png" alt=""></div>
      <div class="grow"><h1>${esc(p.callsign || 'RECRUIT')}</h1><div class="eyebrow mt8">${esc(rank.name)} · ${p.xp.toLocaleString()} XP</div></div>
      <button class="icon-btn" data-act="rename" aria-label="Change callsign">✎</button></div>
    <div class="xpbar mt12"><i style="width:${Math.round(rank.pct * 100)}%"></i></div>
    <p class="note mt8">${rank.next ? `${rank.toNext.toLocaleString()} XP to ${esc(rank.next.name)}` : 'Highest rank.'}</p>

    <div class="statrow mt16">
      <div class="card stat"><b>${liveStreak()}</b><span>Streak</span></div>
      <div class="card stat"><b>${p.streak.best}</b><span>Best streak</span></div>
      <div class="card stat"><b>🧊 ${p.streak.freezes}</b><span>Freezes</span></div>
      <div class="card stat"><b>${p.stats.runs}</b><span>Runs</span></div>
      <div class="card stat"><b>${acc}%</b><span>Accuracy</span></div>
      <div class="card stat"><b>${totalStars(p)}</b><span>Stars</span></div>
    </div>

    <div class="section-title"><h3>Observation level</h3><span class="eyebrow">${evs.length} evaluation${evs.length === 1 ? '' : 's'}</span></div>
    ${evs.length ? `<div class="card"><div class="history">${evs.slice(-8).map((e) => `<div class="b" style="height:${Math.max(6, e.total)}%"><span>${e.total}</span><em>${esc(e.date.slice(5))}</em></div>`).join('')}</div><div style="height:18px"></div>
      <button class="btn ghost small mt12" style="width:100%" data-act="report">Open latest report</button></div>`
      : '<button class="card tap" data-act="eval" style="width:100%;text-align:left"><b>No evaluation yet</b><p class="note">Find your level in about 8 minutes.</p></button>'}

    <div class="section-title"><h3>Training ratings</h3><span class="eyebrow">Live</span></div>
    <div class="card"><div class="skillbars">${Object.keys(SKILLS).map((k) => `<div class="skillbar"><div class="lbl"><span>${SKILLS[k].icon} ${SKILLS[k].name}</span><span>${p.rating[k]}</span></div><div class="bar"><i style="width:${p.rating[k]}%;background:${SKILL_COLORS[k]}"></i></div></div>`).join('')}</div>
      <p class="note mt12">Ratings move with every run. Your official level only changes at an evaluation.</p></div>

    <div class="section-title"><h3>Medals</h3><span class="eyebrow">${Object.keys(p.medals).length}/${MEDALS.length}</span></div>
    <div class="medals">${MEDALS.map((m) => `<button class="medal ${p.medals[m.id] ? '' : 'locked'}" data-act="medal" data-id="${m.id}"><span class="mi">${m.icon}</span><span class="mn">${esc(m.name)}</span></button>`).join('')}</div>

    <div class="section-title"><h3>Settings</h3></div>
    <div class="card" style="padding:4px 14px">
      ${tg('sound', 'Sound effects')}${tg('haptics', 'Vibration')}${tg('cbSafe', 'Colour-blind friendly questions')}${tg('reduceMotion', 'Reduce motion')}
      <div class="toggle" style="border:0"><span>Reset all progress</span><button class="btn red small" data-act="reset">Reset</button></div>
    </div>
    <div class="card mt16"><div class="eyebrow">About</div>
      <p class="mt8 note">${esc(APP.name)} v${APP.version} by ${esc(APP.studio)}. Inspired by Kim's Game, the observation exercise from Kipling's novel <i>Kim</i> used in scout and military training, and by research on visual memory, change blindness and situational awareness. It's a game that tests and trains how much you notice — practice makes you better at these drills; it is not a medical, clinical or IQ assessment.</p>
      <p class="mt8 note">Your progress is stored on this device only. Fonts: Chakra Petch (SIL Open Font License).</p></div>`, { nav: navBar('record') });
  on(s, {
    set: (b) => { const k = b.dataset.k; update((pp) => { pp.settings[k] = !pp.settings[k]; }); b.classList.toggle('on', P().settings[k]); document.documentElement.classList.toggle('reduce-motion', P().settings.reduceMotion); if (k === 'sound' && P().settings.sound) { unlockAudio(); sfx.select(); } },
    medal: (b) => { const m = MEDALS.find((x) => x.id === b.dataset.id); const got = P().medals[m.id]; toast(`${m.icon} <b>${esc(m.name)}</b> — ${esc(m.desc)}${got ? ' <span class="teal">Earned</span>' : ''}`); },
    report: () => showReport(lastEval(), evs.length > 1 ? evs[evs.length - 2] : null),
    eval: () => go('evaluation'),
    rename: () => {
      const mm = modal(`<h2>Change callsign</h2><input class="text-input mt16" id="nc" maxlength="12" value="${esc(P().callsign || '')}"><button class="btn mt16" data-act="ok">Save</button>`);
      on(mm.el, { ok: () => { const v = $('#nc', mm.el).value.toUpperCase().replace(/[^A-Z0-9 _-]/g, '').trim().slice(0, 12); if (v.length >= 2) { update((pp) => { pp.callsign = v; }); mm.close(); record(); } } });
    },
    reset: () => {
      const mm = modal(`<h2>Reset everything?</h2><p class="mt8">This permanently deletes your callsign, levels, stars, medals and streak on this device. It cannot be undone.</p>
        <div class="col mt16"><button class="btn red" data-act="yes">Delete my progress</button><button class="btn ghost" data-act="no">Cancel</button></div>`);
      on(mm.el, { yes: () => { resetAll(); mm.close(); location.hash = ''; location.reload(); }, no: () => mm.close() });
    },
  });
  bindNav();
}
