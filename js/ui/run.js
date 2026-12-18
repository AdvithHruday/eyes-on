// The core loop: countdown → 10-second glimpse → free recall → questions. Shared by every mode.
import { renderScene, objectSVG, typesIn } from '../engine/scene.js';
import { buildQuestions } from '../engine/questions.js';
import { matchRecall, splitEntries, resolveEntry } from '../engine/recall.js';
import { OBJECTS } from '../art/registry.js';
import { COLORS } from '../art/palette.js';
import { THEME_MAP } from '../art/registry.js';
import { sfx } from '../core/audio.js';
import { haptic, shake, pop, sleep, reduceMotion, clearFx } from '../core/fx.js';
import { P } from '../core/store.js';
import { QA } from '../config.js';
import { mount, el, esc, on, $, $$, ICON, modal } from './dom.js';

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

export function hudHtml(label, sub = '') {
  return `<div class="hud"><i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>
    <div class="rec">REC</div><div class="cross"></div>
    <div class="stamp"><span>${esc(label)}</span><span>${esc(sub)}</span></div></div>`;
}

/** Countdown overlay 3-2-1 on top of the current screen. */
export async function countdown(root) {
  const host = el('<div class="countdown"></div>');
  root.appendChild(host);
  for (const n of ['3', '2', '1']) {
    host.innerHTML = `<span>${n}</span>`;
    sfx.beep(); haptic('tick');
    await sleep(reduceMotion() ? 350 : 700);
  }
  host.remove();
}

/**
 * Show a scene for `ms` with HUD and timer. Resolves when hidden.
 * opts: { title, subtitle, ms, topHtml }
 */
export async function glimpse(scene, { title = 'RECON', subtitle = '', ms = 10000, topHtml = '' } = {}) {
  const theme = THEME_MAP[scene.theme];
  clearFx();
  const s = mount(`
    ${topHtml}
    <div class="row" style="justify-content:space-between"><div class="eyebrow">${esc(title)}</div><div class="eyebrow">${esc(theme.name)}</div></div>
    <div class="timer"><i></i></div>
    <div class="stage" id="stage"><div class="static"></div><div class="shutter"></div></div>
    <div class="timer-num mt12" id="tnum">${Math.round(ms / 1000)}</div>
    <p class="center mt8">Memorise everything. It disappears.</p>`);
  const stage = $('#stage', s);
  await countdown(s);
  stage.innerHTML = renderScene(scene) + hudHtml(subtitle || title, '') + '<div class="shutter"></div>';
  const sh = $('.shutter', stage); sh.classList.add('flash');
  sfx.shutter(); haptic('medium');
  const bar = $('.timer > i', s);
  const anim = bar.animate([{ transform: 'scaleX(1)' }, { transform: 'scaleX(0)' }], { duration: ms, easing: 'linear', fill: 'forwards' });
  const tnum = $('#tnum', s);
  let t0 = performance.now();
  // Locking the phone / switching apps pauses the clock, so a player always gets the full viewing time.
  let hiddenAt = null;
  const onVis = () => {
    if (document.hidden) { hiddenAt = performance.now(); anim.pause(); }
    else if (hiddenAt !== null) { t0 += performance.now() - hiddenAt; hiddenAt = null; anim.play(); }
  };
  document.addEventListener('visibilitychange', onVis);
  let lastShown = Math.round(ms / 1000);
  await new Promise((resolve) => {
    const tick = () => {
      const left = ms - (performance.now() - t0);
      const secs = Math.ceil(left / 1000);
      if (secs !== lastShown && secs >= 0) {
        lastShown = secs; tnum.textContent = secs;
        if (secs <= 3 && secs > 0) { sfx.tick(); tnum.style.color = 'var(--red)'; pop(tnum); }
      }
      if (hiddenAt !== null) { requestAnimationFrame(tick); return; }
      if (left <= 0) resolve(); else requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
  document.removeEventListener('visibilitychange', onVis);
  // hide
  stage.innerHTML = '<div class="static"></div><div class="shutter flash"></div>';
  tnum.textContent = '0';
  sfx.hide(); haptic('heavy');
  await sleep(450);
}

/**
 * Free recall: player lists everything they remember. No correctness feedback is shown.
 * Resolves with matchRecall result. opts: { allowSkip, title }
 */
export function recallStep(scene, { allowSkip = false, title = 'DEBRIEF', hint = '' } = {}) {
  return new Promise((resolve) => {
    const s = mount(`
      <div class="row"><button class="icon-btn" data-act="quit" aria-label="Quit">${ICON.close}</button><div class="eyebrow grow" style="text-align:right">${esc(title)}</div></div>
      <h2 class="mt12">What did you see?</h2>
      <p class="mt8">${hint || 'List every object you remember, one at a time. Typos are fine.'}</p>
      <div class="chips" id="chips"></div>
      <div class="recall-input mt12">
        <input id="rin" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" enterkeyhint="enter" placeholder="e.g. red car" maxlength="40">
        <button class="btn teal" data-act="add" aria-label="Add">+</button>
      </div>
      <p class="note mt8">Can't remember anything? Type "don't remember".</p>
      <div class="spacer"></div>
      <div class="col kbd-safe">
        <button class="btn" data-act="done">Done</button>
        ${allowSkip ? '<button class="link" data-act="skip">Skip recall</button>' : ''}
      </div>`);
    const input = $('#rin', s), chips = $('#chips', s);
    const entries = [];
    let emptyWarned = false;
    const addEntry = () => {
      const v = input.value.trim();
      if (!v) return;
      for (const part of splitEntries(v)) {
        entries.push(part);
        const c = el(`<span class="chip">${esc(part)}</span>`);
        chips.appendChild(c);
      }
      input.value = '';
      sfx.blip(); haptic('tick');
    };
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addEntry(); } });
    chips.addEventListener('click', (e) => {
      const c = e.target.closest('.chip'); if (!c) return;
      const i = [...chips.children].indexOf(c); entries.splice(i, 1); c.remove();
    });
    setTimeout(() => input.focus(), 350);
    on(s, {
      quit: () => confirmQuit(() => resolve(null)),
      add: () => { addEntry(); input.focus(); },
      done: () => {
        addEntry();
        const text = entries.join('\n');
        const m = matchRecall(text, scene);
        if (m.empty && !emptyWarned) {
          emptyWarned = true;
          shake(input); sfx.wrong();
          input.placeholder = 'Try once more — anything you saw';
          return;
        }
        resolve({ ...m, text });
      },
      skip: () => resolve({ ...matchRecall('', scene), skipped: true }),
    });
  });
}

function optionHtml(q, o) {
  if (q.kind === 'color') return `<button class="opt" data-act="pick" data-v="${o.value}"><i class="sw" style="background:${COLORS[o.value]}"></i>${esc(o.label)}</button>`;
  if (o.icon) return `<button class="opt icon" data-act="pick" data-v="${o.value}">${objectSVG(o.icon, o.iconColor)}<span>${esc(o.label)}</span></button>`;
  return `<button class="opt" data-act="pick" data-v="${o.value}">${esc(o.label)}</button>`;
}

function correctText(q) {
  const o = q.options.find((x) => String(x.value) === String(q.answer));
  if (q.kind === 'locate') return 'The highlighted area.';
  return o ? o.label : String(q.answer);
}

/**
 * Ask a question set. opts: { scene, questions, feedback:'instant'|'deferred', confidence:bool, label }
 * Resolves with answers: [{q, value, correct, sure, ms}]
 */
export function askQuestions(scene, questions, { feedback = 'instant', confidence = false, label = 'QUESTIONS', onAnswer } = {}) {
  return new Promise((resolve) => {
    const answers = [];
    let i = 0, combo = 0;
    const ghost = renderScene(scene, { backdropOnly: true });
    const s = mount(`
      <div class="qhead"><button class="icon-btn" data-act="quit" aria-label="Quit">${ICON.close}</button>
        <div class="progress"><i style="width:0%"></i></div><div class="combo" id="combo"></div></div>
      <div id="qbody" class="grow"></div>`);
    const body = $('#qbody', s);
    const bar = $('.progress > i', s);
    const comboEl = $('#combo', s);
    let fb = null;
    let busy = false; // blocks a second tap while an answer is being committed

    const render = () => {
      busy = false;
      const q = questions[i];
      const t0 = performance.now();
      bar.style.width = `${(i / questions.length) * 100}%`;
      const icon = q.icon ? `<div class="qicon mystery">${objectSVG(q.icon, 'white')}</div>` : '';
      let optsHtml;
      if (q.kind === 'locate') {
        optsHtml = `<div class="grid9"><div class="ghost">${ghost}</div><div class="cells">${q.options.map((o) => `<button data-act="pick" data-v="${o.value}" aria-label="Area ${o.label}"></button>`).join('')}</div></div>`;
      } else {
        const one = q.options.length === 2 && !q.options[0].icon;
        optsHtml = `<div class="opts ${one ? '' : ''}">${q.options.map((o) => optionHtml(q, o)).join('')}</div>`;
      }
      body.innerHTML = `<div class="qcard">${icon}<div class="prompt">${esc(q.prompt)}</div>${optsHtml}<div id="confHost"></div></div>`;
      body.animate?.([{ opacity: 0, transform: 'translateX(24px)' }, { opacity: 1, transform: 'none' }], { duration: reduceMotion() ? 1 : 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
      body.dataset.t0 = t0;
      if (QA) document.body.dataset.answer = String(q.answer);
    };

    const finish = (value, sure) => {
      const q = questions[i];
      const correct = String(value) === String(q.answer);
      const ms = performance.now() - Number(body.dataset.t0);
      answers.push({ q, value, correct, sure, ms });
      onAnswer?.(answers[answers.length - 1]);
      i++;
      if (i >= questions.length) { bar.style.width = '100%'; setTimeout(() => resolve(answers), 250); }
      else render();
    };

    const showInstant = async (btn, value) => {
      const q = questions[i];
      const correct = String(value) === String(q.answer);
      const wrap = btn.closest('.opts, .cells');
      wrap.classList.add('locked');
      $$('[data-v]', wrap).forEach((b) => {
        if (String(b.dataset.v) === String(q.answer)) b.classList.add('right');
        else if (b === btn) b.classList.add('wrong');
        else b.classList.add('dim');
      });
      if (q.kind === 'locate') wrap.style.pointerEvents = 'none';
      if (correct) { combo++; sfx.correct(combo); haptic('success'); pop(btn); }
      else { combo = 0; sfx.wrong(); haptic('error'); shake(body); }
      comboEl.textContent = combo >= 2 ? `x${combo}` : '';
      if (combo >= 2) pop(comboEl);
      fb?.remove();
      fb = el(`<div class="feedback ${correct ? 'ok' : 'bad'}"><div class="call">${correct ? 'TALLY!' : 'NO JOY'}</div>
        <div class="grow">${correct ? (combo >= 3 ? `${combo} in a row` : 'Correct') : `Answer: <b>${esc(correctText(q))}</b>`}</div></div>`);
      document.body.appendChild(fb);
      requestAnimationFrame(() => fb.classList.add('in'));
      const f = fb;
      await sleep(correct ? 850 : 1700);
      f.classList.remove('in'); setTimeout(() => f.remove(), 300);
      finish(value, true);
    };

    const askConfidence = (btn, value) => {
      const host = $('#confHost', body);
      $$('[data-v]', body).forEach((b) => b.classList.toggle('picked', b === btn));
      host.innerHTML = `<div class="conf-label">How sure are you?</div><div class="conf">
        <button class="btn teal small" style="width:100%" data-act="sure" data-v="${value}">Sure</button>
        <button class="btn ghost small" style="width:100%" data-act="unsure" data-v="${value}">Guessing</button></div>`;
      host.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
    };

    on(s, {
      pick: (btn) => {
        const raw = btn.dataset.v;
        const q = questions[i];
        const value = typeof q.answer === 'number' ? Number(raw) : raw;
        sfx.select();
        if (feedback === 'instant') return showInstant(btn, value);
        if (confidence) return askConfidence(btn, value);
        if (busy) return; busy = true;
        $$('[data-v]', body).forEach((b) => b.classList.toggle('picked', b === btn));
        setTimeout(() => finish(value, true), 180);
      },
      sure: (b) => { const q = questions[i]; finish(typeof q.answer === 'number' ? Number(b.dataset.v) : b.dataset.v, true); },
      unsure: (b) => { const q = questions[i]; finish(typeof q.answer === 'number' ? Number(b.dataset.v) : b.dataset.v, false); },
      quit: () => confirmQuit(() => resolve(null)),
    });
    render();
  });
}

export function confirmQuit(onYes, msg = 'Abort this run? Progress in it will be lost.') {
  const m = modal(`<h2>Abort mission?</h2><p class="mt8">${esc(msg)}</p>
    <div class="col mt16"><button class="btn red" data-act="yes">Abort</button><button class="btn ghost" data-act="no">Keep going</button></div>`);
  on(m.el, { yes: () => { m.close(); fb_cleanup(); onYes(); }, no: () => m.close() });
}
function fb_cleanup() { document.querySelectorAll('.feedback').forEach((f) => f.remove()); }

/** Types the player did not name in recall — used to focus cued questions on what they missed. */
export function missedTypes(scene, recall) {
  const hit = recall?.hits || new Set();
  return new Set(typesIn(scene).map((t) => t.id).filter((id) => !hit.has(id)));
}

/** Review list for the debrief. */
export function reviewHtml(answers) {
  return `<div class="review">${answers.map((a) => {
    const q = a.q;
    const yours = q.kind === 'locate' ? `area ${Number(a.value) + 1}` : (q.options.find((o) => String(o.value) === String(a.value))?.label ?? a.value);
    const right = q.kind === 'locate' ? `area ${Number(q.answer) + 1}` : correctText(q);
    return `<div class="r ${a.correct ? 'ok' : 'no'}"><span class="m">${a.correct ? '✓' : '✕'}</span><div class="grow">${esc(q.prompt.replace(' Tap the area.', ''))}
      <small>${a.correct ? esc(right) : `You: ${esc(yours)} · Answer: ${esc(right)}`}</small></div></div>`;
  }).join('')}</div>`;
}

export { buildQuestions, matchRecall };
