// Route table filled in by main.js — modules call go('hq') without importing each other in a cycle.
import { clearFx } from '../core/fx.js';
export const routes = {};

// History: off Base we keep exactly one extra entry so the Android/browser Back button is handled in-game.
let swallowPop = false;
export function consumeSwallowedPop() { const s = swallowPop; swallowPop = false; return s; }
function syncHistory(name) {
  const armed = !!history.state?.eyes;
  if (name === 'hq') { if (armed) { swallowPop = true; history.back(); } }
  else if (name !== 'title' && name !== 'onboard' && !armed) history.pushState({ eyes: 1 }, '');
}

export function go(name, ...args) {
  document.querySelectorAll('.feedback, .modal-back').forEach((x) => x.remove());
  clearFx();
  const fn = routes[name];
  if (!fn) throw new Error('No route ' + name);
  try { syncHistory(name); } catch { /* history unavailable (file://) — harmless */ }
  return fn(...args);
}
