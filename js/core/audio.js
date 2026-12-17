// Synthesised sound effects (WebAudio) — no audio files, instant, tiny.
import { P } from './store.js';

let ctx = null, master = null;
export function unlockAudio() {
  try {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
  } catch { /* no audio */ }
}
const on = () => ctx && master && P().settings.sound;

function tone({ f = 440, f2 = null, t = 0.12, type = 'sine', vol = 0.3, delay = 0, attack = 0.005 }) {
  if (!on()) return;
  const now = ctx.currentTime + delay;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f, now);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, now + t);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(vol, now + attack);
  g.gain.exponentialRampToValueAtTime(0.0001, now + t);
  o.connect(g); g.connect(master); o.start(now); o.stop(now + t + 0.02);
}
function noise({ t = 0.2, vol = 0.3, delay = 0, hp = 800, lp = 8000, sweep = null }) {
  if (!on()) return;
  const now = ctx.currentTime + delay;
  const len = Math.floor(ctx.sampleRate * t);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource(); src.buffer = buf;
  const h = ctx.createBiquadFilter(); h.type = 'highpass'; h.frequency.value = hp;
  const l = ctx.createBiquadFilter(); l.type = 'lowpass'; l.frequency.setValueAtTime(lp, now);
  if (sweep) l.frequency.exponentialRampToValueAtTime(sweep, now + t);
  const g = ctx.createGain();
  g.gain.setValueAtTime(vol, now); g.gain.exponentialRampToValueAtTime(0.0001, now + t);
  src.connect(h); h.connect(l); l.connect(g); g.connect(master); src.start(now); src.stop(now + t);
}

export const sfx = {
  tap: () => tone({ f: 660, t: 0.05, type: 'triangle', vol: 0.12 }),
  select: () => tone({ f: 520, f2: 760, t: 0.08, type: 'triangle', vol: 0.16 }),
  tick: () => tone({ f: 1200, t: 0.03, type: 'square', vol: 0.05 }),
  beep: () => tone({ f: 880, t: 0.12, type: 'square', vol: 0.09 }),
  go: () => { tone({ f: 1320, t: 0.25, type: 'square', vol: 0.1 }); tone({ f: 660, t: 0.25, type: 'triangle', vol: 0.12 }); },
  shutter: () => { noise({ t: 0.05, vol: 0.35, hp: 2000 }); noise({ t: 0.07, vol: 0.25, hp: 1500, delay: 0.06 }); },
  correct: (combo = 0) => { const b = 660 * Math.pow(1.06, Math.min(combo, 8)); tone({ f: b, t: 0.1, type: 'triangle', vol: 0.2 }); tone({ f: b * 1.5, t: 0.16, type: 'triangle', vol: 0.18, delay: 0.07 }); },
  wrong: () => { tone({ f: 180, f2: 120, t: 0.22, type: 'sawtooth', vol: 0.08 }); },
  star: (i = 0) => { tone({ f: 880 * Math.pow(1.26, i), t: 0.3, type: 'sine', vol: 0.22 }); tone({ f: 1760 * Math.pow(1.26, i), t: 0.2, type: 'triangle', vol: 0.06, delay: 0.02 }); },
  levelup: () => [523, 659, 784, 1047].forEach((f, i) => tone({ f, t: 0.22, type: 'triangle', vol: 0.18, delay: i * 0.09 })),
  whoosh: () => noise({ t: 0.5, vol: 0.25, hp: 300, lp: 600, sweep: 6000 }),
  boom: () => { tone({ f: 90, f2: 38, t: 0.9, type: 'sine', vol: 0.5 }); noise({ t: 0.6, vol: 0.2, hp: 60, lp: 900, sweep: 120 }); },
  ping: () => { tone({ f: 1400, f2: 1300, t: 0.5, type: 'sine', vol: 0.12 }); },
  blip: () => tone({ f: 980, t: 0.07, type: 'sine', vol: 0.14 }),
  hide: () => noise({ t: 0.25, vol: 0.18, hp: 400, lp: 3000, sweep: 300 }),
};
