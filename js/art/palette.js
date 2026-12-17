// Shared palette for every drawn object and backdrop.
// Art style: flat vector, bold dark outline, one shadow tone + one highlight tone.
// Matches the app icon (gold eagle, teal eye, navy field, thick ink outlines).

export const INK = '#151a2e';          // outline colour for EVERYTHING
export const STROKE = 3;               // outline width in object units

// Colours a player can be ASKED about. Names are what the player sees.
// Chosen to be maximally distinct; black/white are offset from pure so outlines still read.
export const COLORS = {
  red:    '#e23b3b',
  blue:   '#2f6fe0',
  green:  '#2fa84f',
  yellow: '#f6c431',
  orange: '#f2852b',
  purple: '#8b4fd6',
  black:  '#30343f',
  white:  '#f3f1ea',
};
export const COLOR_NAMES = Object.keys(COLORS);

// Fixed neutral materials (never asked about as "the colour of X").
export const MAT = {
  metal:     '#b8c0cc',
  metalDark: '#7d8796',
  steel:     '#5d6676',
  wood:      '#a86f3d',
  woodDark:  '#7a4c27',
  woodLight: '#c98f58',
  tire:      '#2b2f3a',
  glass:     '#9fd6ef',
  glassDark: '#6fb3d6',
  paper:     '#f7f3e3',
  canvas:    '#c9b98f',   // tent / sack canvas
  olive:     '#5f6b3a',   // military olive drab
  oliveDark: '#47512a',
  khaki:     '#b9a66f',
  skin1:     '#f1c7a1',
  skin2:     '#d79a6b',
  skin3:     '#a86a43',
  skin4:     '#6e4426',
  hair1:     '#2b2220',
  hair2:     '#6b4226',
  hair3:     '#d9a54a',
  leaf:      '#3f9a4a',
  leafDark:  '#2c7a37',
  shadow:    'rgba(10,14,30,0.22)',
  gold:      '#ffb300',
  teal:      '#00bfa5',
};

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

/** shade('#rrggbb', amt) — amt in [-1,1]; negative darkens, positive lightens. */
export function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (amt < 0) { r *= 1 + amt; g *= 1 + amt; b *= 1 + amt; }
  else { r += (255 - r) * amt; g += (255 - g) * amt; b += (255 - b) * amt; }
  const h = (x) => clamp(Math.round(x), 0, 255).toString(16).padStart(2, '0');
  return '#' + h(r) + h(g) + h(b);
}

/** Build the colour context passed to every draw(c) function. */
export function colorCtx(colorName, extra = {}) {
  const main = COLORS[colorName] || COLORS.red;
  // White objects need a stronger shadow to read; black objects need a visible highlight.
  const darkAmt = colorName === 'white' ? -0.2 : -0.28;
  const lightAmt = colorName === 'black' ? 0.3 : 0.28;
  return {
    colorName,
    main,
    dark: shade(main, darkAmt),
    light: shade(main, lightAmt),
    ink: INK,
    sw: STROKE,
    ...extra,
  };
}

/** Common stroke attribute string: `<path ${S} .../>` */
export const S = `stroke="${INK}" stroke-width="${STROKE}" stroke-linejoin="round" stroke-linecap="round"`;
export const S2 = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
