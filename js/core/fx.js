// Game feel: haptics, confetti, shake, toasts, count-ups.
import { P } from './store.js';

export function haptic(kind = 'light') {
  if (!P().settings.haptics) return;
  const pattern = { light: 8, medium: 18, heavy: 32, success: [12, 40, 18], error: [30, 40, 30], tick: 4 }[kind] ?? 8;
  try {
    const cap = window.Capacitor?.Plugins?.Haptics;
    if (cap) {
      if (kind === 'success' || kind === 'error') cap.notification({ type: kind === 'success' ? 'SUCCESS' : 'ERROR' });
      else cap.impact({ style: kind === 'heavy' ? 'HEAVY' : kind === 'medium' ? 'MEDIUM' : 'LIGHT' });
      return;
    }
    navigator.vibrate?.(pattern);
  } catch { /* ignore */ }
}

export const reduceMotion = () => P().settings.reduceMotion || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

export function shake(el, strength = 1) {
  if (!el || reduceMotion()) return;
  el.animate([
    { transform: 'translate(0,0)' }, { transform: `translate(${-6 * strength}px, ${2 * strength}px)` },
    { transform: `translate(${5 * strength}px, ${-2 * strength}px)` }, { transform: `translate(${-3 * strength}px, 0)` },
    { transform: 'translate(0,0)' },
  ], { duration: 280, easing: 'ease-out' });
}

export function pop(el) {
  if (!el || reduceMotion()) return;
  el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'cubic-bezier(.3,1.6,.5,1)' });
}

/** Lightweight canvas confetti. */
export function confetti({ count = 120, colors = ['#ffb300', '#00bfa5', '#ffffff', '#2f6fe0', '#e23b3b'], y = 0.35 } = {}) {
  if (reduceMotion()) return;
  const c = document.createElement('canvas');
  c.className = 'confetti';
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  c.width = innerWidth * dpr; c.height = innerHeight * dpr;
  document.body.appendChild(c);
  const g = c.getContext('2d'); g.scale(dpr, dpr);
  const parts = Array.from({ length: count }, () => ({
    x: innerWidth / 2 + (Math.random() - 0.5) * 80, y: innerHeight * y,
    vx: (Math.random() - 0.5) * 13, vy: -Math.random() * 12 - 4, r: Math.random() * Math.PI,
    vr: (Math.random() - 0.5) * 0.4, s: 5 + Math.random() * 6, c: colors[Math.floor(Math.random() * colors.length)],
  }));
  const t0 = performance.now();
  const frame = (t) => {
    const el = t - t0;
    g.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of parts) {
      p.vy += 0.32; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = Math.max(0, 1 - el / 2600);
      g.fillStyle = p.c; g.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); g.restore();
    }
    if (el < 2600) requestAnimationFrame(frame); else c.remove();
  };
  requestAnimationFrame(frame);
}

let toastHost = null;
const pending = new Set();
/** Schedule a celebratory toast/effect; cancelled automatically when the player leaves the screen. */
export function later(fn, ms) { const id = setTimeout(() => { pending.delete(id); fn(); }, ms); pending.add(id); return id; }
export function clearFx() {
  for (const id of pending) clearTimeout(id);
  pending.clear();
  if (toastHost) toastHost.innerHTML = '';
  document.querySelectorAll('.confetti').forEach((c) => c.remove());
}
export function toast(html, { ms = 2400, kind = '' } = {}) {
  if (!toastHost) { toastHost = document.createElement('div'); toastHost.className = 'toasts'; document.body.appendChild(toastHost); }
  const t = document.createElement('div');
  t.className = 'toast ' + kind; t.innerHTML = html;
  while (toastHost.children.length >= 2) toastHost.firstElementChild.remove();
  toastHost.appendChild(t);
  requestAnimationFrame(() => t.classList.add('in'));
  setTimeout(() => { t.classList.remove('in'); setTimeout(() => t.remove(), 400); }, ms);
}

export function countUp(el, to, { from = 0, ms = 900, fmt = (v) => Math.round(v).toLocaleString() } = {}) {
  if (!el) return;
  if (reduceMotion()) { el.textContent = fmt(to); return; }
  const t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / ms);
    const e = 1 - Math.pow(1 - k, 3);
    el.textContent = fmt(from + (to - from) * e);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
