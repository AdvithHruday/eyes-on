// Backdrops for EYES ON. 600x800 portrait. Flat layered vector, muted tones, soft outlines,
// so the saturated ink-outlined object stickers pop. No ids/defs/gradients/text.
import { shade } from './palette.js';

const n1 = (v) => Math.round(v * 10) / 10;
const R = (x, y, w, h, fill, extra = '') => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="${fill}" ${extra}/>`;
const P = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const L = (d, col, w = 2, o = 1) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-opacity="${o}" stroke-linecap="round" stroke-linejoin="round"/>`;
const E = (cx, cy, rx, ry, fill, extra = '') => `<ellipse cx="${n1(cx)}" cy="${n1(cy)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}" ${extra}/>`;
const SOFT = 'stroke="#241f33" stroke-opacity=".2" stroke-width="2" stroke-linejoin="round"';
const pick = (arr, r) => arr[Math.floor(r * arr.length) % arr.length];

/** Flat horizontal colour bands from y0 down to y1. */
function bands(y0, y1, cols, x = 0, w = 600) {
  const h = (y1 - y0) / cols.length;
  return cols.map((c, i) => R(x, y0 + i * h, w, h + 0.8, c)).join('');
}
function cloud(x, y, s, fill, o = 0.7) {
  return `<g opacity="${o}">${E(x, y, 46 * s, 13 * s, fill)}${E(x - 26 * s, y + 3 * s, 28 * s, 10 * s, fill)}${E(x + 28 * s, y + 3 * s, 30 * s, 10 * s, fill)}${E(x + 4 * s, y - 9 * s, 24 * s, 12 * s, fill)}</g>`;
}

/* ------------------------------------------------------------------ market */
function drawMarket(rng) {
  const warm = rng() * 0.08;
  let s = bands(0, 300, ['#9fcbe0', '#b3d6e6', '#c8e1e8', '#dfeadf', '#f1e8cd', '#f5e2bd'].map((c) => shade(c, warm * 0.5)));
  s += cloud(70 + rng() * 80, 70 + rng() * 40, 1, '#ffffff', 0.55);
  s += cloud(380 + rng() * 120, 105 + rng() * 50, 1.2, '#ffffff', 0.5);
  s += cloud(230 + rng() * 60, 215 + rng() * 15, 0.7, '#fff6df', 0.45);
  // faint far domes (very low contrast, below the sky lane)
  s += P('M440 262 Q440 222 468 222 Q496 222 496 262 Z', '#d7bfa0', 'opacity=".55"');
  s += R(466, 206, 4, 18, '#d7bfa0', 'opacity=".55"');
  s += P('M70 262 Q70 236 92 236 Q114 236 114 262 Z', '#d7bfa0', 'opacity=".5"');
  // building row
  const cols = ['#d9b48a', '#c99a74', '#e0c39a', '#b98f6b', '#d3a27c', '#cfae88'];
  const awn = [['#b8573f', '#f1e3c6'], ['#3f8a86', '#f1e3c6'], ['#c7923a', '#f1e3c6'], ['#6a5a8a', '#f1e3c6']];
  const xs = [[-10, 170], [160, 305], [295, 445], [435, 610]];
  const off = Math.floor(rng() * 6);
  xs.forEach(([a, b], i) => {
    const w = b - a, top = 236 + rng() * 24, c = cols[(i + off) % cols.length];
    s += R(a, top, w, 470 - top, c, SOFT);
    s += R(a, top, w, 12, shade(c, -0.14));                    // cornice
    s += R(a, top + 12, w, 4, shade(c, -0.25), 'opacity=".5"');
    // upper windows with shutters
    const nw = w > 150 ? 3 : 2, gap = w / (nw + 0.0);
    for (let k = 0; k < nw; k++) {
      const wx = a + gap * k + gap / 2 - 13;
      s += R(wx, top + 30, 26, 38, '#5b4a46', 'opacity=".75"');
      s += R(wx - 7, top + 30, 7, 38, shade(c, -0.28), 'opacity=".9"');
      s += R(wx + 26, top + 30, 7, 38, shade(c, -0.28), 'opacity=".9"');
      s += R(wx - 3, top + 68, 32, 4, shade(c, -0.2));
    }
    // shop interior
    s += R(a + 14, 372, w - 28, 98, '#4a3a35', 'opacity=".8"');
    s += R(a + 14, 396, w - 28, 3, '#6f5a4c', 'opacity=".5"');
    s += R(a + 14, 428, w - 28, 3, '#6f5a4c', 'opacity=".5"');
    // awning (part of the building: posts + fascia)
    const [c1, c2] = awn[(i + off) % awn.length];
    const ax = a + 4, aw = w - 8, n = Math.max(6, Math.round(aw / 22)), sw = aw / n;
    s += R(ax - 2, 318, aw + 4, 8, shade(c, -0.3));          // fascia mount
    for (let k = 0; k < n; k++) {
      const x0 = ax + k * sw, col = k % 2 ? c2 : c1;
      s += P(`M${n1(x0)} 326 L${n1(x0 + sw)} 326 L${n1(x0 + sw + 1)} 366 Q${n1(x0 + sw / 2)} 376 ${n1(x0 - 1)} 366 Z`, col, 'opacity=".92"');
    }
    s += L(`M${ax} 326 L${ax + aw} 326`, '#241f33', 2, 0.2);
  });
  // pavement
  s += R(0, 470, 600, 330, '#c8b89d');
  s += bands(470, 800, ['#cdbea4', '#c8b89d', '#c3b296', '#bfae91']);
  [538, 580, 628, 684, 748].forEach((y, i) => {
    s += L(`M0 ${y} L600 ${y}`, '#7a6a52', 2, 0.22);
    const step = 60 + i * 14;
    for (let x = (i % 2) * step / 2 - 10; x < 620; x += step) s += L(`M${n1(x)} ${y} L${n1(x - 6)} ${y + 40 + i * 8}`, '#7a6a52', 2, 0.16);
  });
  // counter
  s += R(0, 548, 600, 12, '#2a2118', 'opacity=".14"');
  s += R(14, 480, 572, 62, '#8a5f3d', SOFT);
  for (let x = 40; x < 590; x += 54) s += L(`M${x} 484 L${x} 540`, '#4d3320', 2, 0.28);
  s += R(14, 452, 572, 32, '#b98a5c', SOFT);
  s += R(14, 452, 572, 6, '#d7aa78', 'opacity=".7"');
  s += R(8, 478, 584, 8, '#6d4a2c', SOFT);
  return `<g>${s}</g>`;
}

/* ------------------------------------------------------------------ street */
function drawStreet(rng) {
  let s = bands(0, 330, ['#9ec6e6', '#b0d1ea', '#c4dcee', '#d8e8f2', '#e6eff3']);
  s += cloud(90 + rng() * 120, 60 + rng() * 40, 1.1, '#ffffff', 0.6);
  s += cloud(380 + rng() * 120, 120 + rng() * 40, 0.9, '#ffffff', 0.5);
  // distant skyline (flat, muted)
  let x = -10;
  while (x < 610) {
    const w = 34 + rng() * 40, h = 90 + rng() * 80;
    s += R(x, 440 - h, w, h, rng() > 0.5 ? '#a4b7c8' : '#9aaec0', 'opacity=".55"');
    x += w + 2;
  }
  // near facades
  const cols = ['#b9a99a', '#9fb0b8', '#c4b49a', '#8e9bab', '#b7a6a0', '#a8b4a4'];
  const xs = [[-10, 175], [165, 310], [300, 450], [440, 610]];
  const off = Math.floor(rng() * 6);
  xs.forEach(([a, b], i) => {
    const w = b - a, top = 232 + rng() * 38, c = cols[(i + off) % cols.length];
    s += R(a, top, w, 470 - top, c, SOFT);
    s += R(a, top, w, 8, shade(c, -0.18));
    const cols_n = Math.floor((w - 20) / 34);
    const sp = (w - 20) / cols_n;
    for (let r = 0; r < 4; r++) {
      const wy = top + 22 + r * 44;
      if (wy + 30 > 392) break;
      for (let k = 0; k < cols_n; k++) {
        const wx = a + 10 + k * sp + (sp - 22) / 2;
        const lit = rng() > 0.8;
        s += R(wx, wy, 22, 30, lit ? '#e8d9a8' : '#6e8aa3', 'opacity=".6"');
        s += R(wx, wy, 22, 8, '#ffffff', 'opacity=".18"');
      }
    }
    // ground-floor storefront glass
    s += R(a + 10, 404, w - 20, 66, '#7d95a8', 'opacity=".6"');
    s += R(a + 10, 404, w - 20, 10, '#ffffff', 'opacity=".12"');
    for (let k = 1; k < 4; k++) s += L(`M${a + 10 + (w - 20) * k / 4} 404 L${a + 10 + (w - 20) * k / 4} 470`, '#2a3445', 2, 0.25);
    s += R(a + 6, 398, w - 12, 8, shade(c, -0.25));
  });
  // sidewalk
  s += R(0, 470, 600, 142, '#cdc9c0');
  s += bands(470, 600, ['#d0ccc3', '#cbc7be', '#c7c3ba']);
  [520, 566].forEach((y) => { s += L(`M0 ${y} L600 ${y}`, '#7d786c', 2, 0.2); });
  for (let x = 20; x < 620; x += 64) { s += L(`M${x} 470 L${x - 4} 520`, '#7d786c', 2, 0.15); s += L(`M${x + 30} 520 L${x + 26} 566`, '#7d786c', 2, 0.15); s += L(`M${x} 566 L${x - 5} 600`, '#7d786c', 2, 0.15); }
  s += R(0, 596, 600, 16, '#b3afa6');
  s += R(0, 596, 600, 4, '#dedbd3');
  // road
  s += bands(612, 800, ['#868d98', '#838a95', '#80878f', '#7d848c']);
  for (let xx = -20; xx < 620; xx += 74) {
    s += P(`M${xx} 630 L${xx + 40} 630 L${xx + 46} 800 L${xx - 6} 800 Z`, '#e8e6de', 'opacity=".5"');
  }
  s += R(0, 612, 600, 6, '#2a2f3a', 'opacity=".12"');
  return `<g>${s}</g>`;
}

/* ------------------------------------------------------------------ airbase */
function drawAirbase(rng) {
  const dusk = rng() * 0.1;
  let s = bands(0, 430, ['#5f97cc', '#6fa4d4', '#82b2da', '#97c2e0', '#acd0e6', '#c2dfec', '#d7eaf0'].map((c) => shade(c, -dusk)));
  s += cloud(80 + rng() * 140, 70 + rng() * 30, 1.2, '#ffffff', 0.6);
  s += cloud(380 + rng() * 120, 205 + rng() * 25, 1, '#ffffff', 0.5);
  s += cloud(70 + rng() * 80, 330 + rng() * 10, 0.8, '#ffffff', 0.4);
  // mountains
  const m1 = 4 + Math.floor(rng() * 3);
  let d = 'M-10 440 L-10 400';
  for (let i = 0; i < m1; i++) { const px = (i + 0.5) * 620 / m1 - 10 + rng() * 20; d += ` L${n1(px - 60)} 395 L${n1(px)} ${n1(352 + rng() * 26)} L${n1(px + 60)} 395`; }
  d += ' L620 400 L620 440 Z';
  s += P(d, '#8fa6bf', 'opacity=".8"');
  let d2 = 'M-10 450 L-10 420';
  for (let i = 0; i < 5; i++) { const px = i * 130 + 30 + rng() * 40; d2 += ` L${px - 70} 425 L${px} ${n1(385 + rng() * 20)} L${px + 70} 425`; }
  d2 += ' L620 425 L620 450 Z';
  s += P(d2, '#7a92ad', 'opacity=".85"');
  // hangar (right) - flat silhouette
  s += P('M370 470 L370 428 Q370 392 410 388 L550 388 Q590 392 590 428 L590 470 Z', '#9aa7b5', SOFT);
  s += P('M370 470 L370 428 Q370 400 400 392 L400 470 Z', '#8896a6', 'opacity=".6"');
  for (let x = 430; x < 590; x += 40) s += L(`M${x} 396 L${x} 470`, '#4a5668', 2, 0.18);
  s += R(386, 428, 188, 42, '#6c7a8a', 'opacity=".55"');
  s += R(366, 466, 228, 6, '#7d8999');
  // control tower (left) - flat silhouette, no clock
  s += R(52, 380, 22, 92, '#a3afbc', SOFT);
  s += R(54, 380, 8, 92, '#8a97a6', 'opacity=".5"');
  s += P('M34 372 L92 372 L84 352 L42 352 Z', '#8d9aa9', SOFT);
  s += R(42, 352, 42, 14, '#3a4a60', 'opacity=".75"');
  s += R(46, 340, 34, 12, '#a3afbc', SOFT);
  s += R(61, 322, 3, 18, '#7a8696');
  // low outbuildings
  s += R(150, 446, 90, 26, '#a5b0bc', SOFT);
  s += R(250, 454, 60, 18, '#9fabb8', SOFT);
  // tarmac
  s += R(0, 470, 600, 330, '#7e8793');
  s += bands(470, 800, ['#838c98', '#7f8894', '#7b8490', '#778090', '#737c8a'].map((c) => c));
  s += R(0, 470, 600, 5, '#aab4c0', 'opacity=".5"');
  // panel seams
  [498, 540, 596, 668, 745].forEach((y, i) => {
    s += L(`M0 ${y} L600 ${y}`, '#4d5666', 2, 0.14);
    const st = 90 + i * 22;
    for (let x = (i % 2) * st / 2; x < 620; x += st) s += L(`M${x} ${y} L${x - 4 - i * 2} ${y + 36 + i * 14}`, '#4d5666', 2, 0.1);
  });
  // markings: yellow taxi line + white runway dashes + edge line
  s += R(0, 586, 600, 5, '#e3c24e', 'opacity=".55"');
  for (let x = -10; x < 610; x += 90) s += R(x, 690, 52, 8, '#f2f1ea', 'opacity=".5"');
  s += R(0, 792, 600, 8, '#f2f1ea', 'opacity=".4"');
  s += R(0, 530, 600, 3, '#f2f1ea', 'opacity=".18"');
  return `<g>${s}</g>`;
}

/* ------------------------------------------------------------------ harbor */
function drawHarbor(rng) {
  let s = bands(0, 340, ['#9cc8e0', '#aed3e5', '#c1deea', '#d4e8ee', '#e4efec']);
  s += cloud(100 + rng() * 120, 70 + rng() * 40, 1.1, '#ffffff', 0.6);
  s += cloud(380 + rng() * 120, 200 + rng() * 30, 0.9, '#ffffff', 0.5);
  // far shore: low hills + flat warehouses
  s += P('M-10 340 L-10 322 Q60 296 140 318 Q200 304 270 322 Q350 296 430 320 Q520 300 610 318 L610 340 Z', '#8fa5a8', 'opacity=".7"');
  let x = 20 + rng() * 30;
  while (x < 580) {
    const w = 26 + rng() * 30, h = 10 + rng() * 14;
    s += R(x, 338 - h, w, h, rng() > 0.5 ? '#a9b7b7' : '#97a8ab', 'opacity=".8"');
    x += w + 10 + rng() * 36;
  }
  // sea
  s += bands(338, 545, ['#78aac2', '#6aa0ba', '#5d95b1', '#538ba9', '#4a82a0']);
  for (let k = 0; k < 14; k++) {
    const y = 350 + k * 13 + rng() * 5, xx = rng() * 560, w = 30 + rng() * 60;
    if (Math.abs(y - 430) < 24) continue;
    s += L(`M${n1(xx)} ${n1(y)} q${n1(w / 4)} -4 ${n1(w / 2)} 0 t${n1(w / 2)} 0`, '#e8f4f6', 2, 0.28);
  }
  s += R(0, 338, 600, 3, '#d9eaee', 'opacity=".5"');
  // dock
  s += R(0, 520, 600, 28, '#4e3a2b');
  s += R(0, 520, 600, 7, '#7a5f46');
  for (let px = 20; px < 600; px += 110) s += R(px, 527, 14, 21, '#3a2b20', 'opacity=".6"');
  const ys = [548, 560, 574, 590, 610, 634, 662, 696, 736, 780, 805];
  for (let i = 0; i < ys.length - 1; i++) {
    const c = i % 2 ? '#a58a68' : '#9b8061';
    s += R(0, ys[i], 600, ys[i + 1] - ys[i], shade(c, rng() * 0.04 - 0.02));
    s += L(`M0 ${ys[i]} L600 ${ys[i]}`, '#3e2d1f', 2, 0.35);
    const st = 150 + i * 14;
    for (let xx = (i * 61) % st; xx < 620; xx += st) s += L(`M${xx} ${ys[i]} L${xx} ${ys[i + 1]}`, '#3e2d1f', 2, 0.22);
  }
  s += R(0, 520, 600, 3, '#c9b393', 'opacity=".35"');
  return `<g>${s}</g>`;
}

/* ------------------------------------------------------------------ camp */
function drawCamp(rng) {
  const sx = 250 + rng() * 200;
  let s = bands(0, 450, ['#4f4468', '#6a4f72', '#8a5a78', '#b0687a', '#d17f6c', '#e8996a', '#f3b476', '#f8cf94']);
  s += `<g opacity=".85">${E(sx, 420, 60, 60, '#fbe0ac')}${E(sx, 420, 84, 84, '#f9d29a', 'opacity=".35"')}</g>`;
  s += cloud(70 + rng() * 120, 120 + rng() * 40, 1.2, '#f1b8a0', 0.4);
  s += cloud(380 + rng() * 120, 250 + rng() * 40, 1.0, '#f4c3a0', 0.4);
  // far ridge
  s += P('M-10 450 L-10 395 Q40 372 90 392 Q150 360 220 398 Q290 380 340 400 Q420 362 480 392 Q550 372 610 396 L610 450 Z', '#8a5e7a', 'opacity=".8"');
  // dunes
  s += P('M-10 470 L-10 430 Q90 408 200 436 Q300 456 400 426 Q500 404 610 430 L610 470 Z', '#b9715a');
  s += P('M-10 480 L-10 450 Q120 430 240 456 Q360 474 470 448 Q550 436 610 450 L610 480 Z', '#a8654f');
  // ground
  s += bands(462, 800, ['#a98260', '#a57e5d', '#a17a59', '#9c7655', '#977251']);
  s += R(0, 462, 600, 4, '#d9a67a', 'opacity=".35"');
  for (let k = 0; k < 40; k++) {
    s += E(rng() * 600, 480 + rng() * 310, 3 + rng() * 5, 1.6 + rng() * 2, '#7a5a40', `opacity="${n1(0.12 + rng() * 0.12)}"`);
  }
  for (let k = 0; k < 7; k++) { const y = 500 + k * 42 + rng() * 14, x = rng() * 500; s += L(`M${n1(x)} ${n1(y)} q40 -5 90 0`, '#7a5a40', 2, 0.14); }
  // camo netting at the edges only
  const net = (mx) => {
    const t = (x) => (mx ? 600 - x : x);
    const c = ['#59623a', '#47512a', '#7a7f4a', '#6b5a3a'];
    let g = P(`M${t(0)} 0 L${t(150)} 0 Q${t(118)} 30 ${t(84)} 54 Q${t(52)} 74 ${t(48)} 120 L${t(40)} 330 Q${t(46)} 430 ${t(34)} 540 L${t(0)} 560 Z`, c[0], SOFT);
    g += P(`M${t(0)} 20 Q${t(40)} 40 ${t(60)} 96 Q${t(30)} 150 ${t(0)} 130 Z`, c[1], 'opacity=".9"');
    g += P(`M${t(0)} 190 Q${t(30)} 200 ${t(38)} 250 Q${t(20)} 300 ${t(0)} 290 Z`, c[2], 'opacity=".85"');
    g += P(`M${t(0)} 380 Q${t(26)} 372 ${t(36)} 420 Q${t(22)} 470 ${t(0)} 480 Z`, c[3], 'opacity=".85"');
    g += P(`M${t(70)} 0 Q${t(100)} 14 ${t(70)} 36 Q${t(50)} 20 ${t(70)} 0 Z`, c[2], 'opacity=".8"');
    for (let i = 0; i < 9; i++) g += L(`M${t(0)} ${i * 62} L${t(46)} ${i * 62 + 40}`, '#242b14', 1.5, 0.22);
    // scalloped inner edge hints
    for (let i = 0; i < 6; i++) g += L(`M${t(42)} ${100 + i * 70} q${mx ? 6 : -6} 18 0 36`, '#242b14', 2, 0.25);
    return g;
  };
  s += net(false) + net(true);
  return `<g>${s}</g>`;
}

/* ------------------------------------------------------------------ safehouse */
function drawSafehouse(rng) {
  const hue = pick(['#445268', '#3f5560', '#4b4f66'], rng());
  let s = R(0, 0, 600, 660, hue);
  // wallpaper stripes + diamond motif (very subtle)
  for (let x = 0; x < 600; x += 40) s += R(x, 0, 20, 400, shade(hue, 0.07), 'opacity=".6"');
  for (let y = 30; y < 400; y += 44) for (let x = 20; x < 600; x += 40) s += P(`M${x} ${y - 5} L${x + 4} ${y} L${x} ${y + 5} L${x - 4} ${y} Z`, shade(hue, 0.18), 'opacity=".35"');
  // window (above the wall lane)
  s += R(138, 22, 324, 182, '#242b3a', SOFT);
  s += R(150, 34, 300, 156, '#1b2644');
  s += bands(34, 190, ['#1b2848', '#1f2e52', '#27385c', '#34456a'], 150, 300);
  s += E(396 + rng() * 30, 66, 16, 16, '#f4efcf', 'opacity=".85"');
  s += E(404 + rng() * 30, 62, 14, 14, '#1f2e52', 'opacity=".0"');
  let x = 150;
  while (x < 450) {
    const w = 16 + rng() * 26, h = 30 + rng() * 80;
    s += R(x, 190 - h, Math.min(w, 450 - x), h, '#2a3a60', 'opacity=".95"');
    for (let k = 0; k < 7; k++) if (rng() > 0.45) s += R(x + 3 + rng() * (w - 8), 190 - h + 5 + rng() * (h - 12), 3, 4, '#f6d27a', 'opacity=".85"');
    x += w + 3;
  }
  s += R(297, 34, 6, 156, '#242b3a');
  s += R(150, 106, 300, 6, '#242b3a');
  s += R(150, 34, 300, 156, '#ffffff', 'opacity=".03"');
  s += R(128, 198, 344, 12, '#3a4252', SOFT);
  // wainscot panelling
  s += R(0, 396, 600, 244, '#343d4f');
  s += R(0, 390, 600, 10, '#4a5468');
  for (let px = 16; px < 600; px += 96) { s += R(px, 416, 80, 190, '#3a4458', SOFT); s += R(px + 8, 424, 64, 174, '#313a4b', 'opacity=".7"'); }
  // baseboard + floor
  s += R(0, 628, 600, 24, '#262c39');
  s += R(0, 628, 600, 4, '#4a5468', 'opacity=".6"');
  s += R(0, 652, 600, 148, '#7a5c42');
  for (let i = -3; i <= 12; i++) {
    const c = i % 2 ? '#7f6045' : '#755840';
    s += P(`M${300 + (i - 4.5) * 56} 652 L${300 + (i - 3.5) * 56} 652 L${300 + (i - 3.5) * 76} 800 L${300 + (i - 4.5) * 76} 800 Z`, c);
    s += L(`M${300 + (i - 4.5) * 56} 652 L${300 + (i - 4.5) * 76} 800`, '#2e2014', 2, 0.28);
  }
  for (let k = 0; k < 6; k++) s += L(`M${n1(rng() * 600)} ${n1(660 + rng() * 130)} l${n1(30 + rng() * 40)} 0`, '#2e2014', 2, 0.1);
  // desk
  s += R(0, 592, 600, 60, '#4d3826');
  s += R(14, 600, 270, 46, '#563f2b', SOFT);
  s += R(316, 600, 270, 46, '#563f2b', SOFT);
  s += R(0, 570, 600, 24, '#6a4c33', SOFT);
  s += R(0, 520, 600, 52, '#8f6e4b', SOFT);
  s += R(0, 520, 600, 6, '#b1906a', 'opacity=".7"');
  for (let k = 0; k < 5; k++) s += L(`M0 ${530 + k * 9} L600 ${531 + k * 9}`, '#4a3220', 2, 0.1);
  s += R(0, 650, 600, 6, '#12151f', 'opacity=".25"');
  return `<g>${s}</g>`;
}

/* ------------------------------------------------------------------ kim */
function drawKim(rng) {
  const wood = pick(['#3a2a1e', '#33261b', '#3d2c20'], rng());
  let s = R(0, 0, 600, 800, wood);
  for (let x = 0; x < 600; x += 100) {
    s += R(x, 0, 100, 800, shade(wood, (x / 100) % 2 ? 0.05 : -0.03));
    s += R(x, 0, 3, 800, '#120d09', 'opacity=".5"');
    for (let k = 0; k < 4; k++) s += L(`M${x + 14 + k * 22} 0 Q${x + 20 + k * 22} 400 ${x + 12 + k * 22} 800`, '#120d09', 2, 0.12);
  }
  s += R(0, 784, 600, 16, '#6b4a30');
  s += R(0, 784, 600, 3, '#8c6745', 'opacity=".8"');
  // blanket
  const o = '#55602f', od = '#4a5429';
  s += R(40, 78, 524, 706, '#1a130d', 'opacity=".4"');           // soft shadow
  s += R(34, 68, 524, 706, o, 'stroke="#2b3216" stroke-opacity=".5" stroke-width="2" stroke-linejoin="round"');
  s += R(34, 68, 524, 706, '#000', 'opacity="0"');
  // weave
  for (let y = 80; y < 770; y += 14) s += L(`M36 ${y} L556 ${y}`, '#3c4620', 2, 0.1);
  for (let x = 48; x < 556; x += 14) s += L(`M${x} 70 L${x} 772`, '#6a7640', 2, 0.07);
  // soft fold shadows
  s += P('M34 330 Q300 350 558 322 L558 336 Q300 366 34 346 Z', od, 'opacity=".25"');
  s += P('M34 600 Q300 580 558 606 L558 618 Q300 596 34 616 Z', od, 'opacity=".22"');
  s += P('M120 68 Q140 400 110 774 L130 774 Q166 400 140 68 Z', '#7b8650', 'opacity=".07"');
  // border band + stitching
  s += R(34, 68, 524, 22, od, 'opacity=".7"');
  s += R(34, 752, 524, 22, od, 'opacity=".7"');
  s += R(34, 68, 22, 706, od, 'opacity=".7"');
  s += R(536, 68, 22, 706, od, 'opacity=".7"');
  s += `<rect x="60" y="94" width="472" height="654" fill="none" stroke="#d7c88a" stroke-opacity=".55" stroke-width="2.5" stroke-dasharray="9 7" stroke-linecap="round"/>`;
  s += `<rect x="42" y="76" width="508" height="690" fill="none" stroke="#2b3216" stroke-opacity=".3" stroke-width="2" stroke-dasharray="3 6" stroke-linecap="round"/>`;
  // corner tabs
  [[34, 68], [558, 68], [34, 774], [558, 774]].forEach(([cx, cy], i) => {
    s += E(cx + (i % 2 ? -8 : 8), cy + (i > 1 ? -8 : 8), 9, 9, '#3c4620', 'opacity=".45"');
  });
  return `<g>${s}</g>`;
}

export const THEMES = [
  {
    id: 'market', name: 'Bazaar Street', draw: drawMarket,
    lanes: [
      { place: 'sky', y: 170, scale: 0.7, x0: 50, x1: 550 },
      { place: 'table', y: 470, scale: 0.85, x0: 50, x1: 550 },
      { place: 'ground', y: 610, scale: 0.86, x0: 20, x1: 580 },
      { place: 'ground', y: 780, scale: 1.08, x0: 15, x1: 585 },
    ],
  },
  {
    id: 'street', name: 'City Block', draw: drawStreet,
    lanes: [
      { place: 'sky', y: 160, scale: 0.7, x0: 50, x1: 550 },
      { place: 'ground', y: 560, scale: 0.85, x0: 20, x1: 580 },
      { place: 'ground', y: 770, scale: 1.1, x0: 15, x1: 585 },
    ],
  },
  {
    id: 'airbase', name: 'Flight Line', draw: drawAirbase,
    lanes: [
      { place: 'sky', y: 150, scale: 0.7, x0: 50, x1: 550 },
      { place: 'sky', y: 300, scale: 0.62, x0: 100, x1: 550 },
      { place: 'ground', y: 560, scale: 0.8, x0: 20, x1: 580 },
      { place: 'ground', y: 770, scale: 1.05, x0: 15, x1: 585 },
    ],
  },
  {
    id: 'harbor', name: 'Harbour Docks', draw: drawHarbor,
    lanes: [
      { place: 'sky', y: 150, scale: 0.68, x0: 50, x1: 550 },
      { place: 'water', y: 430, scale: 0.8, x0: 40, x1: 560 },
      { place: 'ground', y: 620, scale: 0.86, x0: 20, x1: 580 },
      { place: 'ground', y: 780, scale: 1.05, x0: 15, x1: 585 },
    ],
  },
  {
    id: 'camp', name: 'Forward Camp', draw: drawCamp,
    lanes: [
      { place: 'sky', y: 150, scale: 0.68, x0: 80, x1: 520 },
      { place: 'ground', y: 560, scale: 0.8, x0: 60, x1: 540 },
      { place: 'ground', y: 770, scale: 1.05, x0: 55, x1: 545 },
    ],
  },
  {
    id: 'safehouse', name: 'Safehouse Office', draw: drawSafehouse,
    lanes: [
      { place: 'wall', y: 330, scale: 1.0, x0: 40, x1: 560 },
      { place: 'table', y: 560, scale: 1.1, x0: 40, x1: 560 },
      { place: 'ground', y: 780, scale: 1.0, x0: 20, x1: 580 },
    ],
  },
  {
    id: 'kim', name: "Kim's Table", draw: drawKim,
    lanes: [250, 400, 550, 700].map((y) => ({ place: 'tarp', y, scale: 1.3, x0: 70, x1: 530 })),
  },
];
