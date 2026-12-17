// Route table filled in by main.js — modules call go('hq') without importing each other in a cycle.
import { clearFx } from '../core/fx.js';
export const routes = {};
export function go(name, ...args) {
  document.querySelectorAll('.feedback, .modal-back').forEach((x) => x.remove());
  clearFx();
  const fn = routes[name];
  if (!fn) throw new Error('No route ' + name);
  return fn(...args);
}
