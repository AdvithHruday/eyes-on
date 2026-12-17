import { S, S2, MAT, INK } from './palette.js';

const BR = '#e0a824', BRD = '#a97a14', BRL = '#f6cf5c';
const SCR = '#1f3b5c';
const FONT = 'font-family="Chakra Petch, Arial, sans-serif" font-weight="700" text-anchor="middle"';
// ellipse-ring path (evenodd) for scissor handles
const ring = (cx, cy, rx, ry, ix, iy) =>
  `M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${2 * rx} 0 a${rx} ${ry} 0 1 0 ${-2 * rx} 0 Z M${cx - ix} ${cy} a${ix} ${iy} 0 1 0 ${2 * ix} 0 a${ix} ${iy} 0 1 0 ${-2 * ix} 0 Z`;

export const OBJECTS_C = [
  {
    id: 'laptop', label: 'laptop', plural: 'laptops', synonyms: ['notebook computer', 'computer', 'macbook'],
    category: 'tech', colorable: false, w: 104, h: 74, place: ['table', 'tarp'], themes: ['safehouse', 'kim'],
    draw: () => `<g>
<path d="M10 60 L94 60 L102 70 Q102 72 99 72 L5 72 Q2 72 2 70 Z" fill="${MAT.metal}" ${S}/>
<path d="M3 68 L101 68 L102 70 Q102 72 99 72 L5 72 Q2 72 2 70 Z" fill="${MAT.metalDark}"/>
<rect x="42" y="61" width="20" height="4" rx="2" fill="${MAT.metalDark}" ${S2}/>
<rect x="12" y="4" width="80" height="56" rx="5" fill="${MAT.steel}" ${S}/>
<rect x="17" y="9" width="70" height="44" rx="2" fill="${SCR}" ${S2}/>
<path d="M17 9 L50 9 L36 53 L17 53 Z" fill="#2c5483"/>
<rect x="24" y="16" width="26" height="4" rx="2" fill="#7fb4e8"/><rect x="24" y="25" width="40" height="3" rx="1.5" fill="#4f86bd"/><rect x="24" y="32" width="32" height="3" rx="1.5" fill="#4f86bd"/><rect x="24" y="39" width="22" height="3" rx="1.5" fill="#4f86bd"/>
<circle cx="52" cy="6.5" r="1.3" fill="${INK}"/>
</g>`,
  },
  {
    id: 'phone', label: 'phone', plural: 'phones', synonyms: ['mobile', 'smartphone', 'cellphone', 'cell phone', 'mobile phone', 'iphone'],
    category: 'tech', colorable: true, w: 48, h: 84, place: ['table', 'tarp'], themes: ['safehouse', 'kim'],
    draw: (c) => `<g>
<rect x="4" y="3" width="40" height="78" rx="10" fill="${c.main}" ${S}/>
<path d="M7 20 Q7 6 18 6 L14 6 Q7 6 7 16 L7 70 Q7 78 15 78 L11 78 Q7 78 7 70 Z" fill="${c.dark}"/>
<path d="M36 36 L36 70" stroke="${c.light}" stroke-width="4" stroke-linecap="round"/>
<rect x="10" y="9" width="21" height="22" rx="7" fill="${MAT.steel}" ${S2}/>
<circle cx="17" cy="16" r="5" fill="${INK}" ${S2}/><circle cx="17" cy="16" r="2" fill="${MAT.glassDark}"/>
<circle cx="25" cy="24" r="5" fill="${INK}" ${S2}/><circle cx="25" cy="24" r="2" fill="${MAT.glassDark}"/>
<circle cx="27" cy="12" r="2" fill="#fff3b0"/>
<circle cx="24" cy="52" r="6" fill="${c.dark}"/>
</g>`,
  },
  {
    id: 'book', label: 'book', plural: 'books', synonyms: ['novel', 'hardback', 'textbook'],
    category: 'item', colorable: true, w: 62, h: 78, place: ['table', 'tarp'], themes: ['safehouse', 'kim'],
    draw: (c) => `<g>
<path d="M14 7 L58 7 Q60 7 60 9 L60 70 Q60 72 58 72 L14 72 Z" fill="${MAT.paper}" ${S}/>
<path d="M54 10 L54 70 M50 10 L50 70" stroke="#d6cfae" stroke-width="2"/>
<path d="M14 72 L60 72 L60 75 Q60 76 58 76 L14 76 Z" fill="${MAT.paper}" ${S2}/>
<path d="M8 4 Q8 3 10 3 L50 3 Q52 3 52 5 L52 72 Q52 74 50 74 L10 74 Q8 74 8 72 Z" fill="${c.main}" ${S}/>
<path d="M8 4 Q8 3 10 3 L18 3 L18 74 L10 74 Q8 74 8 72 Z" fill="${c.dark}"/>
<path d="M18 3 L18 74" fill="none" ${S2}/>
<path d="M13 16 L13 22 M13 56 L13 62" stroke="${MAT.paper}" stroke-width="2.5" stroke-linecap="round"/>
<rect x="26" y="14" width="20" height="3.5" rx="1.7" fill="${MAT.paper}"/><rect x="28" y="21" width="16" height="3" rx="1.5" fill="${MAT.paper}"/>
<path d="M44 34 L44 66" stroke="${c.light}" stroke-width="4" stroke-linecap="round"/>
</g>`,
  },
  {
    id: 'keys', label: 'keys', plural: 'keys', synonyms: ['key', 'keyring', 'key ring', 'car keys'],
    category: 'item', colorable: false, w: 64, h: 54, place: ['table', 'tarp'], themes: ['safehouse', 'kim'],
    draw: () => {
      const key = (t, long) => `<g transform="${t}">
<rect x="-3.5" y="6" width="7" height="${long}" rx="2" fill="${BR}" ${S2}/>
<rect x="3" y="${long - 6}" width="8" height="5" rx="1.5" fill="${BR}" ${S2}/><rect x="3" y="${long + 1}" width="6" height="4.5" rx="1.5" fill="${BR}" ${S2}/>
<circle cx="0" cy="0" r="10" fill="${BR}" ${S}/><circle cx="0" cy="-1" r="4" fill="${MAT.paper}" ${S2}/>
<path d="M-6 3 Q-8 -4 -2 -8" stroke="${BRL}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
</g>`;
      return `<g>
${key('translate(24 24) rotate(18)', 24)}
${key('translate(20 22) rotate(-16)', 20)}
<circle cx="32" cy="10" r="9" fill="none" stroke="${INK}" stroke-width="7"/><circle cx="32" cy="10" r="9" fill="none" stroke="${MAT.metal}" stroke-width="3.5"/>
<g transform="translate(46 38) rotate(14)"><rect x="-9" y="-8" width="18" height="20" rx="4" fill="#d9503f" ${S}/><circle cx="0" cy="-3" r="2.4" fill="${MAT.paper}" ${S2}/><rect x="-5" y="4" width="10" height="3" rx="1.5" fill="${MAT.paper}"/></g>
</g>`;
    },
  },
  {
    id: 'binoculars', label: 'binoculars', plural: 'binoculars', synonyms: ['binocular', 'field glasses'],
    category: 'tech', colorable: false, w: 86, h: 68, place: ['table', 'tarp'], themes: ['camp', 'safehouse', 'kim'],
    draw: () => `<g>
<rect x="30" y="26" width="26" height="18" rx="4" fill="${MAT.steel}" ${S}/>
<rect x="38" y="20" width="10" height="30" rx="4" fill="${MAT.metal}" ${S2}/>
<rect x="9" y="4" width="22" height="16" rx="4" fill="${MAT.tire}" ${S}/>
<rect x="55" y="4" width="22" height="16" rx="4" fill="${MAT.tire}" ${S}/>
<path d="M8 16 L30 16 L33 56 Q33 64 25 64 L14 64 Q6 64 6 56 Z" fill="${MAT.olive}" ${S}/>
<path d="M56 16 L78 16 L80 56 Q80 64 72 64 L61 64 Q53 64 53 56 Z" fill="${MAT.olive}" ${S}/>
<path d="M10 20 L15 20 L13 58 Q12 60 10 58 Z" fill="${MAT.oliveDark}"/>
<path d="M58 20 L63 20 L61 58 Q60 60 58 58 Z" fill="${MAT.oliveDark}"/>
<ellipse cx="19.5" cy="60" rx="12" ry="5" fill="${MAT.tire}" ${S2}/><ellipse cx="66.5" cy="60" rx="12" ry="5" fill="${MAT.tire}" ${S2}/>
<ellipse cx="19.5" cy="60" rx="8" ry="3" fill="${MAT.glassDark}"/><ellipse cx="66.5" cy="60" rx="8" ry="3" fill="${MAT.glassDark}"/>
<path d="M22 28 L25 28 L26 50" stroke="#7d8a4e" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M70 28 L73 28 L74 50" stroke="#7d8a4e" stroke-width="3" fill="none" stroke-linecap="round"/>
</g>`,
  },
  {
    id: 'compass', label: 'compass', plural: 'compasses', synonyms: ['magnetic compass'],
    category: 'tech', colorable: false, w: 70, h: 72, place: ['table', 'tarp'], themes: ['camp', 'kim', 'safehouse'],
    draw: () => {
      let ticks = '';
      for (let i = 0; i < 12; i++) ticks += `<path d="M35 ${i % 3 ? 20 : 18} L35 ${i % 3 ? 23 : 25}" stroke="${INK}" stroke-width="${i % 3 ? 1.5 : 2.5}" stroke-linecap="round" transform="rotate(${i * 30} 35 41)"/>`;
      return `<g>
<rect x="29" y="2" width="12" height="9" rx="3" fill="${BRD}" ${S2}/>
<circle cx="35" cy="41" r="29" fill="${BR}" ${S}/>
<path d="M11 52 Q18 70 38 69 Q58 66 62 46 Q54 62 35 62 Q18 62 11 52 Z" fill="${BRD}"/>
<circle cx="35" cy="41" r="23" fill="${MAT.paper}" ${S}/>
${ticks}
<g transform="rotate(32 35 41)"><path d="M35 20 L40 41 L30 41 Z" fill="#d93838" ${S2}/><path d="M35 62 L40 41 L30 41 Z" fill="${MAT.paper}" ${S2}/></g>
<circle cx="35" cy="41" r="3" fill="${BR}" ${S2}/>
<path d="M13 30 Q16 20 25 15" stroke="${BRL}" stroke-width="3" fill="none" stroke-linecap="round"/>
</g>`;
    },
  },
  {
    id: 'flashlight', label: 'flashlight', plural: 'flashlights', synonyms: ['torch', 'torchlight', 'flash light'],
    category: 'tech', colorable: true, w: 98, h: 46, place: ['table', 'tarp'], themes: ['camp', 'safehouse', 'kim'],
    draw: (c) => `<g>
<rect x="2" y="12" width="12" height="22" rx="5" fill="${MAT.steel}" ${S}/>
<rect x="36" y="5" width="12" height="8" rx="3" fill="${MAT.tire}" ${S2}/>
<rect x="9" y="9" width="54" height="28" rx="6" fill="${c.main}" ${S}/>
<path d="M11 31 L61 31 L61 35 Q61 37 59 37 L13 37 Q11 37 11 35 Z" fill="${c.dark}"/>
<path d="M14 15 L56 15" stroke="${c.light}" stroke-width="4" stroke-linecap="round"/>
<path d="M22 11 L22 35 M28 11 L28 35 M34 11 L34 35" stroke="${c.dark}" stroke-width="2.5"/>
<path d="M61 11 L77 3 L89 3 L89 43 L77 43 L61 35 Z" fill="${MAT.metal}" ${S}/>
<path d="M61 33 L77 41 L89 41 L89 43 L77 43 L61 35 Z" fill="${MAT.metalDark}"/>
<ellipse cx="89" cy="23" rx="5" ry="20" fill="#fff3b0" ${S}/>
<ellipse cx="90" cy="23" rx="2" ry="12" fill="#ffffff"/>
</g>`,
  },
  {
    id: 'watch', label: 'watch', plural: 'watches', synonyms: ['wristwatch', 'wrist watch'],
    category: 'item', colorable: true, w: 52, h: 94, place: ['table', 'tarp'], themes: ['safehouse', 'kim'],
    draw: (c) => `<g>
<path d="M14 36 L16 4 Q16 2 18 2 L34 2 Q36 2 36 4 L38 36 Z" fill="${c.main}" ${S}/>
<path d="M14 36 L16 4 Q16 2 18 2 L22 2 L21 36 Z" fill="${c.dark}"/>
<path d="M30 8 L31 28" stroke="${c.light}" stroke-width="3" stroke-linecap="round"/>
<path d="M13 58 L38 58 L36 90 Q36 92 34 92 L18 92 Q16 92 16 90 Z" fill="${c.main}" ${S}/>
<path d="M13 58 L21 58 L20 92 L18 92 Q16 92 16 90 Z" fill="${c.dark}"/>
<rect x="19" y="58" width="14" height="6" fill="${MAT.steel}" ${S2}/>
<circle cx="26" cy="74" r="2" fill="${INK}"/><circle cx="26" cy="82" r="2" fill="${INK}"/>
<circle cx="26" cy="47" r="21" fill="${MAT.metal}" ${S}/>
<circle cx="26" cy="47" r="15.5" fill="${MAT.paper}" ${S2}/>
<path d="M26 34 L26 37 M26 57 L26 60 M13 47 L16 47 M36 47 L39 47" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
<path d="M26 47 L26 38" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/><path d="M26 47 L33 51" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
<circle cx="26" cy="47" r="2" fill="${INK}"/>
<circle cx="47" cy="47" r="3" fill="${MAT.metalDark}" ${S2}/>
</g>`,
  },
  {
    id: 'glasses', label: 'glasses', plural: 'glasses', synonyms: ['spectacles', 'specs', 'eyeglasses', 'sunglasses'],
    category: 'item', colorable: true, w: 100, h: 46, place: ['table', 'tarp'], themes: ['safehouse', 'kim'],
    draw: (c) => `<g>
<path d="M12 18 L4 12 L4 30 Q4 36 10 36" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M88 18 L96 12 L96 30 Q96 36 90 36" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M12 18 L4 12 L4 30 Q4 36 10 36" fill="none" stroke="${c.dark}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M88 18 L96 12 L96 30 Q96 36 90 36" fill="none" stroke="${c.dark}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M40 20 Q50 12 60 20" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
<path d="M40 20 Q50 12 60 20" fill="none" stroke="${c.main}" stroke-width="4" stroke-linecap="round"/>
<circle cx="27" cy="26" r="21" fill="${c.main}" ${S}/><circle cx="73" cy="26" r="21" fill="${c.main}" ${S}/>
<circle cx="27" cy="26" r="13" fill="${MAT.glass}" ${S2}/><circle cx="73" cy="26" r="13" fill="${MAT.glass}" ${S2}/>
<path d="M19 22 L26 17 M65 22 L72 17" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>
<path d="M12 14 Q22 6 34 8" fill="none" stroke="${c.light}" stroke-width="3" stroke-linecap="round"/><path d="M58 14 Q68 6 80 8" fill="none" stroke="${c.light}" stroke-width="3" stroke-linecap="round"/>
</g>`,
  },
  {
    id: 'pen', label: 'pen', plural: 'pens', synonyms: ['ballpoint', 'biro', 'marker', 'pencil'],
    category: 'item', colorable: true, w: 100, h: 52, place: ['table', 'tarp'], themes: ['safehouse', 'kim'],
    draw: (c) => `<g transform="rotate(-18 50 30)">
<path d="M82 21 L96 30 L82 39 Z" fill="${MAT.metal}" ${S}/>
<path d="M92 27.5 L96 30 L92 32.5 Z" fill="${INK}"/>
<rect x="68" y="20" width="16" height="20" rx="2" fill="${MAT.steel}" ${S}/>
<rect x="6" y="19" width="66" height="22" rx="10" fill="${c.main}" ${S}/>
<path d="M12 33 L68 33 Q72 33 72 36 L72 38 Q72 41 68 41 L14 41 Q6 41 6 33 Z" fill="${c.dark}"/>
<path d="M14 24 L58 24" stroke="${c.light}" stroke-width="4" stroke-linecap="round"/>
<path d="M30 19 L30 12 Q30 10 32 10 L56 10 Q58 10 58 12 L58 19" fill="${MAT.metal}" ${S2}/>
<path d="M10 22 L10 38" stroke="${INK}" stroke-width="2"/>
</g>`,
  },
  {
    id: 'envelope', label: 'envelope', plural: 'envelopes', synonyms: ['letter', 'mail', 'sealed letter'],
    category: 'item', colorable: false, w: 90, h: 66, place: ['table', 'tarp', 'wall'], themes: ['safehouse', 'kim'],
    draw: () => `<g>
<rect x="4" y="6" width="82" height="56" rx="4" fill="#f1e6bf" ${S}/>
<path d="M5 60 L34 32 M85 60 L56 32" stroke="#d3c48e" stroke-width="2.5" fill="none"/>
<path d="M4 10 Q4 6 8 6 L82 6 Q86 6 86 10 L45 42 Z" fill="#fbf3d6" ${S}/>
<circle cx="45" cy="40" r="11" fill="#c8302f" ${S}/>
<circle cx="45" cy="40" r="6.5" fill="none" stroke="#8c1f1f" stroke-width="2"/>
<path d="M39 35 Q42 31 47 31" stroke="#ee6a64" stroke-width="2.5" fill="none" stroke-linecap="round"/>
</g>`,
  },
  {
    id: 'camera', label: 'camera', plural: 'cameras', synonyms: ['dslr', 'photo camera'],
    category: 'tech', colorable: false, w: 96, h: 70, place: ['table', 'tarp'], themes: ['safehouse', 'kim'],
    draw: () => `<g>
<path d="M30 16 L34 6 Q35 4 38 4 L60 4 Q63 4 64 6 L68 16 Z" fill="${MAT.tire}" ${S}/>
<rect x="4" y="14" width="88" height="54" rx="9" fill="${MAT.tire}" ${S}/>
<path d="M4 23 Q4 14 13 14 L83 14 Q92 14 92 23 L92 28 L4 28 Z" fill="${MAT.metal}" ${S}/>
<rect x="9" y="34" width="14" height="30" rx="5" fill="#3d4352"/>
<rect x="72" y="6" width="12" height="9" rx="3" fill="#d9503f" ${S2}/>
<rect x="10" y="17" width="10" height="7" rx="2" fill="${MAT.paper}" ${S2}/>
<circle cx="48" cy="46" r="23" fill="${MAT.metal}" ${S}/>
<circle cx="48" cy="46" r="17" fill="${MAT.steel}" ${S2}/>
<circle cx="48" cy="46" r="11" fill="${INK}"/>
<circle cx="48" cy="46" r="7" fill="${MAT.glassDark}"/>
<circle cx="44.5" cy="42.5" r="2.8" fill="#ffffff"/>
</g>`,
  },
  {
    id: 'radio', label: 'radio', plural: 'radios', synonyms: ['walkie talkie', 'walkie-talkie', 'transceiver', 'two-way radio', 'handset'],
    category: 'tech', colorable: false, w: 56, h: 96, place: ['table', 'tarp'], themes: ['camp', 'kim', 'safehouse'],
    draw: () => `<g>
<path d="M40 30 L42 4" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M40 30 L42 4" stroke="${MAT.tire}" stroke-width="3" stroke-linecap="round"/>
<circle cx="42" cy="4" r="2.5" fill="${MAT.metal}" ${S2}/>
<rect x="6" y="22" width="12" height="10" rx="3" fill="${MAT.tire}" ${S2}/>
<rect x="22" y="22" width="6" height="8" rx="2" fill="#d9503f" ${S2}/>
<rect x="6" y="28" width="44" height="66" rx="8" fill="${MAT.olive}" ${S}/>
<path d="M8 40 L14 40 L14 90 Q8 90 8 84 Z" fill="${MAT.oliveDark}"/>
<path d="M44 38 L44 84" stroke="#7d8a4e" stroke-width="3.5" stroke-linecap="round"/>
<rect x="14" y="34" width="28" height="22" rx="3" fill="${MAT.tire}" ${S2}/>
<path d="M18 40 L38 40 M18 46 L38 46 M18 52 L38 52" stroke="${MAT.steel}" stroke-width="2.5" stroke-linecap="round"/>
<rect x="15" y="61" width="26" height="11" rx="2" fill="#a9c47a" ${S2}/>
<rect x="19" y="64" width="12" height="3" fill="${INK}"/>
<circle cx="19" cy="82" r="4" fill="${MAT.tire}" ${S2}/><circle cx="28" cy="82" r="4" fill="${MAT.tire}" ${S2}/><circle cx="37" cy="82" r="4" fill="${MAT.tire}" ${S2}/>
</g>`,
  },
  {
    id: 'notebook', label: 'notebook', plural: 'notebooks', synonyms: ['notepad', 'notes', 'diary', 'jotter'],
    category: 'item', colorable: true, w: 64, h: 80, place: ['table', 'tarp'], themes: ['safehouse', 'kim'],
    draw: (c) => {
      let rings = '';
      for (let y = 12; y <= 68; y += 9.5) rings += `<path d="M2 ${y} Q8 ${y - 4} 14 ${y}" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M2 ${y} Q8 ${y - 4} 14 ${y}" fill="none" stroke="${MAT.metal}" stroke-width="2.5" stroke-linecap="round"/>`;
      return `<g>
<rect x="9" y="5" width="50" height="72" rx="4" fill="${c.main}" ${S}/>
<path d="M9 5 L21 5 L21 77 L13 77 Q9 77 9 73 Z" fill="${c.dark}"/>
<path d="M9 9 L9 73" stroke="${INK}" stroke-width="3"/>
${rings}
<rect x="27" y="18" width="25" height="22" rx="2" fill="${MAT.paper}" ${S2}/>
<path d="M31 25 L48 25 M31 31 L48 31 M31 36 L42 36" stroke="#9aa2b3" stroke-width="2" stroke-linecap="round"/>
<path d="M50 48 L50 70" stroke="${c.light}" stroke-width="4" stroke-linecap="round"/>
</g>`;
    },
  },
  {
    id: 'bottle', label: 'bottle', plural: 'bottles', synonyms: ['water bottle', 'flask', 'canteen'],
    category: 'item', colorable: true, w: 44, h: 96, place: ['table', 'tarp'], themes: ['camp', 'safehouse', 'kim'],
    draw: (c) => `<g>
<path d="M30 8 Q42 8 42 18" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M30 8 Q42 8 42 18" fill="none" stroke="${MAT.metal}" stroke-width="2.5" stroke-linecap="round"/>
<rect x="12" y="3" width="20" height="14" rx="4" fill="${MAT.steel}" ${S}/>
<path d="M15 6 L15 14 M19 6 L19 14 M23 6 L23 14 M27 6 L27 14" stroke="${MAT.tire}" stroke-width="1.5"/>
<rect x="14" y="17" width="16" height="9" fill="${c.dark}" ${S}/>
<path d="M14 26 Q4 30 4 44 L4 86 Q4 93 11 93 L33 93 Q40 93 40 86 L40 44 Q40 30 30 26 Z" fill="${c.main}" ${S}/>
<path d="M6 46 Q6 34 14 29 L14 90 Q6 90 6 84 Z" fill="${c.dark}"/>
<path d="M32 40 L34 76" stroke="${c.light}" stroke-width="4" stroke-linecap="round"/>
<path d="M4 58 L40 58 M4 64 L40 64" stroke="${c.dark}" stroke-width="2.5"/>
<path d="M4 86 Q4 93 11 93 L33 93 Q40 93 40 86 L40 84 L4 84 Z" fill="${MAT.steel}" ${S2}/>
</g>`,
  },
  {
    id: 'apple', label: 'apple', plural: 'apples', synonyms: [],
    category: 'food', colorable: false, w: 62, h: 66, place: ['table', 'tarp'], themes: ['safehouse', 'kim', 'market'],
    draw: () => `<g>
<path d="M31 20 Q18 10 9 20 Q0 32 6 47 Q13 62 31 60 Q49 62 56 47 Q62 32 53 20 Q44 10 31 20 Z" fill="#d93838" ${S}/>
<path d="M44 24 Q52 30 51 44 Q48 56 36 58 Q50 54 52 42 Q54 30 44 24 Z" fill="#a82525"/>
<path d="M12 28 Q12 22 19 20" fill="none" stroke="#ff8b82" stroke-width="4" stroke-linecap="round"/>
<path d="M31 20 Q30 12 34 6" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M31 20 Q30 12 34 6" fill="none" stroke="${MAT.woodDark}" stroke-width="2.5" stroke-linecap="round"/>
<path d="M35 12 Q42 2 54 6 Q50 18 37 15 Z" fill="${MAT.leaf}" ${S2}/>
<path d="M37 13 Q44 9 50 8" fill="none" stroke="${MAT.leafDark}" stroke-width="1.8"/>
</g>`,
  },
  {
    id: 'banana', label: 'banana', plural: 'bananas', synonyms: ['banana bunch'],
    category: 'food', colorable: false, w: 98, h: 68, place: ['table', 'tarp'], themes: ['market', 'kim'],
    draw: () => {
      const b = (t) => `<g transform="${t}">
<path d="M8 6 Q10 40 70 38 Q78 37 79 31 Q80 27 74 29 Q44 30 26 4 Z" fill="#f6c431" ${S}/>
<path d="M10 12 Q16 36 62 37 Q40 32 24 8 Z" fill="#d9a21b"/>
<path d="M20 10 Q30 24 50 28" fill="none" stroke="#fde68a" stroke-width="3" stroke-linecap="round"/>
<path d="M74 29 Q80 27 79 31 Q78 37 72 38 Z" fill="${MAT.woodDark}" ${S2}/>
</g>`;
      return `<g>
${b('translate(12 -2) rotate(-4 8 6)')}
${b('translate(6 12) rotate(2 8 6)')}
${b('translate(4 26)')}
<path d="M4 8 L20 8 L20 20 L4 22 Q0 15 4 8 Z" fill="#8a6a2a" ${S}/>
</g>`;
    },
  },
  {
    id: 'map', label: 'map', plural: 'maps', synonyms: ['chart', 'folded map', 'city map'],
    category: 'item', colorable: false, w: 90, h: 68, place: ['table', 'tarp', 'wall'], themes: ['safehouse', 'camp', 'kim'],
    draw: () => `<g>
<path d="M4 10 L32 6 L32 60 L4 64 Z" fill="#eadfb2" ${S}/>
<path d="M32 6 L60 10 L60 64 L32 60 Z" fill="#d9c98f" ${S}/>
<path d="M60 10 L88 6 L88 60 L60 64 Z" fill="#eadfb2" ${S}/>
<path d="M4 38 Q16 30 28 40 Q40 52 52 38 Q66 26 86 40" fill="none" stroke="#5fa8d8" stroke-width="5" stroke-linecap="round"/>
<path d="M36 12 L54 14 L52 28 L38 26 Z" fill="#8fc27a"/><path d="M8 48 L24 46 L24 58 L8 60 Z" fill="#8fc27a"/><path d="M66 46 L82 44 L82 56 L66 58 Z" fill="#8fc27a"/>
<path d="M10 24 Q24 18 36 30 Q48 42 62 24 L78 18" fill="none" stroke="#d93838" stroke-width="2.5" stroke-dasharray="5 4" stroke-linecap="round"/>
<path d="M74 12 L82 20 M82 12 L74 20" stroke="#d93838" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="10" cy="24" r="3" fill="#d93838" ${S2}/>
</g>`,
  },
  {
    id: 'scissors', label: 'scissors', plural: 'scissors', synonyms: ['shears', 'pair of scissors'],
    category: 'item', colorable: true, w: 76, h: 98, place: ['table', 'tarp'], themes: ['safehouse', 'kim'],
    draw: (c) => `<g>
<path d="M24 4 L33 4 L44 52 L34 56 Z" fill="${MAT.metal}" ${S}/>
<path d="M52 4 L43 4 L32 52 L42 56 Z" fill="${MAT.metal}" ${S}/>
<path d="M43 4 L38 28 L36 36" fill="none" stroke="${MAT.metalDark}" stroke-width="2.5" stroke-linecap="round"/>
<path d="M44 50 L52 56 L52 64 L40 64 Z" fill="${c.main}" ${S}/>
<path d="M32 50 L24 56 L24 64 L36 64 Z" fill="${c.main}" ${S}/>
<path d="${ring(51, 76, 17, 19, 8, 11)}" fill="${c.main}" fill-rule="evenodd" ${S}/>
<path d="${ring(25, 76, 17, 19, 8, 11)}" fill="${c.main}" fill-rule="evenodd" ${S}/>
<path d="M36 76 Q38 94 50 94 Q66 94 68 76 Q60 90 50 90 Q40 90 36 76 Z" fill="${c.dark}"/>
<path d="M14 66 Q10 76 14 86" fill="none" stroke="${c.light}" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="38" cy="45" r="3.5" fill="${MAT.steel}" ${S2}/>
</g>`,
  },
  {
    id: 'candle', label: 'candle', plural: 'candles', synonyms: ['candlestick', 'candle holder'],
    category: 'item', colorable: false, w: 66, h: 92, place: ['table', 'tarp'], themes: ['safehouse', 'kim'],
    draw: () => `<g>
<path d="M50 74 Q66 74 62 86 Q58 90 48 86" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M50 74 Q66 74 62 86 Q58 90 48 86" fill="none" stroke="${BR}" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="30" cy="85" rx="26" ry="6" fill="${BR}" ${S}/>
<path d="M12 85 Q30 90 48 85" fill="none" stroke="${BRD}" stroke-width="2.5"/>
<path d="M16 66 L44 66 L40 82 L20 82 Z" fill="${BR}" ${S}/>
<path d="M18 68 L24 68 L24 80 L21 80 Z" fill="${BRD}"/>
<path d="M18 30 L18 66 L42 66 L42 30 Z" fill="#f7f3e3" ${S}/>
<path d="M36 32 L36 64 L42 64 L42 32 Z" fill="#e0d9bf"/>
<path d="M18 30 Q18 25 30 25 Q42 25 42 30 Q42 35 30 35 Q18 35 18 30 Z" fill="#fffaf0" ${S}/>
<path d="M22 35 Q22 46 25 46 Q28 46 28 35" fill="#fffaf0" ${S2}/>
<path d="M30 25 L30 18" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
<path d="M30 19 Q20 11 30 3 Q40 11 30 19 Z" fill="#f2852b" ${S2}/>
<path d="M30 18 Q25 13 30 9 Q35 13 30 18 Z" fill="#ffe27a"/>
</g>`,
  },
  {
    id: 'desk_lamp', label: 'desk lamp', plural: 'desk lamps', synonyms: ['lamp', 'reading lamp', 'table lamp'],
    category: 'furniture', colorable: true, w: 86, h: 104, place: ['table'], themes: ['safehouse'],
    draw: (c) => `<g>
<ellipse cx="38" cy="96" rx="26" ry="7" fill="${MAT.steel}" ${S}/>
<rect x="20" y="88" width="36" height="8" rx="4" fill="${MAT.steel}" ${S}/>
<path d="M38 90 L24 62 L40 40" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M38 90 L24 62 L40 40" fill="none" stroke="${MAT.metal}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="24" cy="62" r="5" fill="${MAT.metalDark}" ${S2}/><circle cx="38" cy="90" r="5" fill="${MAT.metalDark}" ${S2}/>
<path d="M20 44 Q22 12 46 8 Q70 12 74 44 Q60 49 46 49 Q32 49 20 44 Z" fill="${c.main}" ${S}/>
<path d="M20 44 Q22 12 36 9 Q28 24 30 47 Q24 46 20 44 Z" fill="${c.dark}"/>
<path d="M54 14 Q66 20 68 38" fill="none" stroke="${c.light}" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="47" cy="44" rx="25" ry="5" fill="#fff3b0" ${S2}/>
<circle cx="46" cy="8" r="4" fill="${MAT.steel}" ${S2}/>
</g>`,
  },
  {
    id: 'clock', label: 'clock', plural: 'clocks', synonyms: ['wall clock'],
    category: 'item', colorable: false, clock: true, w: 92, h: 92, place: ['wall'], themes: ['safehouse', 'street', 'airbase'],
    draw: (c) => {
      const h = ((c.hour ?? 3) % 12) * 30;
      let t = '';
      for (let i = 0; i < 12; i++) {
        const big = i % 3 === 0;
        t += `<path d="M46 13 L46 ${big ? 24 : 19}" stroke="${INK}" stroke-width="${big ? 4 : 2}" stroke-linecap="round" transform="rotate(${i * 30} 46 46)"/>`;
      }
      return `<g>
<circle cx="46" cy="46" r="42" fill="${MAT.tire}" ${S}/>
<circle cx="46" cy="46" r="35" fill="${MAT.paper}" ${S}/>
<path d="M14 58 Q22 78 46 80 Q36 76 28 66 Z" fill="#e0d9bf"/>
${t}
<g transform="rotate(${h} 46 46)"><path d="M46 52 L46 28" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>
<path d="M46 52 L46 17" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
<circle cx="46" cy="46" r="4.5" fill="#d93838" ${S2}/>
</g>`;
    },
  },
  {
    id: 'picture_frame', label: 'picture frame', plural: 'picture frames', synonyms: ['painting', 'picture', 'photo frame', 'frame', 'artwork'],
    category: 'item', colorable: false, w: 90, h: 76, place: ['wall', 'table'], themes: ['safehouse'],
    draw: () => `<g>
<rect x="4" y="4" width="82" height="68" rx="3" fill="${MAT.wood}" ${S}/>
<path d="M4 7 Q4 4 7 4 L83 4 Q86 4 86 7 L82 10 L8 10 Z" fill="${MAT.woodLight}"/>
<rect x="4" y="4" width="82" height="68" rx="3" fill="none" ${S}/>
<rect x="11" y="11" width="68" height="54" fill="${MAT.paper}" ${S2}/>
<rect x="16" y="16" width="58" height="44" fill="#8fd0ee"/>
<circle cx="60" cy="27" r="6" fill="#f6c431"/>
<path d="M16 60 L16 44 L32 26 L44 40 L54 32 L74 52 L74 60 Z" fill="#6f7f95"/>
<path d="M32 26 L25 34 L30 33 L33 37 L38 33 Z" fill="#ffffff"/>
<path d="M16 60 L16 52 Q34 46 50 54 Q64 50 74 54 L74 60 Z" fill="${MAT.leaf}"/>
<rect x="16" y="16" width="58" height="44" fill="none" ${S2}/>
</g>`,
  },
  {
    id: 'calendar', label: 'calendar', plural: 'calendars', synonyms: ['wall calendar', 'date'],
    category: 'item', colorable: false, numbered: true, w: 72, h: 88, place: ['wall'], themes: ['safehouse', 'camp'],
    draw: (c) => `<g>
<rect x="6" y="9" width="62" height="76" rx="4" fill="#e6e1cc" ${S}/>
<rect x="3" y="5" width="62" height="76" rx="4" fill="${MAT.paper}" ${S}/>
<path d="M3 9 Q3 5 7 5 L61 5 Q65 5 65 9 L65 28 L3 28 Z" fill="#d93838" ${S}/>
<path d="M3 24 L65 24 L65 28 L3 28 Z" fill="#a82525"/>
<circle cx="18" cy="10" r="3.5" fill="${MAT.metal}" ${S2}/><circle cx="50" cy="10" r="3.5" fill="${MAT.metal}" ${S2}/>
<rect x="10" y="14" width="24" height="3.5" rx="1.7" fill="#ffd9d5"/>
<text x="34" y="66" ${FONT} font-size="${String(c.num ?? 7).length > 1 ? 34 : 40}" fill="${INK}">${c.num ?? 7}</text>
<path d="M12 74 L56 74" stroke="#c8c2a4" stroke-width="2.5" stroke-linecap="round"/>
</g>`,
  },
  {
    id: 'chair', label: 'chair', plural: 'chairs', synonyms: ['office chair', 'desk chair'],
    category: 'furniture', colorable: true, w: 80, h: 116, place: ['ground'], themes: ['safehouse', 'camp'],
    draw: (c) => `<g>
<path d="M40 100 L10 110 M40 100 L70 110 M40 100 L40 111" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
<path d="M40 100 L10 110 M40 100 L70 110 M40 100 L40 111" stroke="${MAT.steel}" stroke-width="4" stroke-linecap="round"/>
<circle cx="9" cy="112" r="4.5" fill="${MAT.tire}" ${S2}/><circle cx="71" cy="112" r="4.5" fill="${MAT.tire}" ${S2}/><circle cx="40" cy="113" r="4" fill="${MAT.tire}" ${S2}/>
<rect x="35" y="72" width="10" height="30" rx="2" fill="${MAT.metal}" ${S}/>
<rect x="35" y="72" width="4" height="30" fill="${MAT.metalDark}"/>
<rect x="34" y="56" width="12" height="18" rx="3" fill="${MAT.steel}" ${S2}/>
<path d="M8 58 Q8 52 14 52 L66 52 Q72 52 72 58 L72 68 Q72 72 66 72 L14 72 Q8 72 8 68 Z" fill="${c.main}" ${S}/>
<path d="M9 64 L71 64 L71 68 Q71 72 66 72 L14 72 Q9 72 9 68 Z" fill="${c.dark}"/>
<path d="M14 56 L50 56" stroke="${c.light}" stroke-width="3.5" stroke-linecap="round"/>
<path d="M30 46 L30 56 M50 46 L50 56" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M30 46 L30 56 M50 46 L50 56" stroke="${MAT.steel}" stroke-width="3" stroke-linecap="round"/>
<path d="M18 16 Q18 4 32 4 L48 4 Q62 4 62 16 L62 38 Q62 46 54 46 L26 46 Q18 46 18 38 Z" fill="${c.main}" ${S}/>
<path d="M18 16 Q18 4 32 4 L36 4 Q26 8 26 20 L26 40 Q26 46 28 46 L26 46 Q18 46 18 38 Z" fill="${c.dark}"/>
<path d="M50 11 Q56 14 56 22" fill="none" stroke="${c.light}" stroke-width="3.5" stroke-linecap="round"/>
</g>`,
  },
  {
    id: 'helmet', label: 'helmet', plural: 'helmets', synonyms: ['army helmet', 'combat helmet', 'hard hat'],
    category: 'item', colorable: false, w: 92, h: 66, place: ['table', 'tarp', 'ground'], themes: ['camp', 'kim'],
    draw: () => `<g>
<path d="M6 48 Q6 6 46 5 Q86 6 86 48 Q86 52 82 54 L10 54 Q6 52 6 48 Z" fill="${MAT.olive}" ${S}/>
<path d="M8 54 Q8 62 16 62 L76 62 Q84 62 84 54 L82 54 L10 54 Z" fill="${MAT.oliveDark}" ${S}/>
<path d="M60 8 Q84 14 86 48 Q86 52 82 54 L66 54 Q74 30 60 8 Z" fill="${MAT.oliveDark}"/>
<path d="M18 28 Q24 14 42 11" fill="none" stroke="#8c9a5a" stroke-width="5" stroke-linecap="round"/>
<path d="M8 40 Q46 46 84 40" fill="none" stroke="${MAT.oliveDark}" stroke-width="3"/>
<circle cx="14" cy="49" r="2.5" fill="${MAT.metal}" ${S2}/><circle cx="78" cy="49" r="2.5" fill="${MAT.metal}" ${S2}/>
</g>`,
  },
  {
    id: 'boots', label: 'boots', plural: 'boots', synonyms: ['boot', 'army boots', 'combat boots', 'shoes'],
    category: 'item', colorable: false, w: 118, h: 88, place: ['tarp', 'ground'], themes: ['camp', 'kim'],
    draw: () => {
      const B = '#7a4a26', BD = '#573318', BL = '#a06a3a';
      const boot = (t) => `<g transform="${t}">
<path d="M6 8 Q6 3 11 3 L33 3 Q38 3 38 8 L39 44 Q40 51 49 53 Q68 56 74 64 Q77 68 77 74 L4 74 L5 8 Z" fill="${B}" ${S}/>
<path d="M5 8 Q5 3 10 3 L16 3 L16 74 L4 74 Z" fill="${BD}"/>
<rect x="5" y="3" width="34" height="8" rx="3" fill="${BL}" ${S2}/>
<path d="M18 17 L33 17 M18 25 L33 25 M18 33 L34 33 M20 41 L37 43" stroke="${MAT.paper}" stroke-width="3" stroke-linecap="round"/>
<path d="M60 58 Q70 60 73 66" fill="none" stroke="${BL}" stroke-width="3" stroke-linecap="round"/>
<path d="M2 70 L78 70 L80 78 Q80 82 76 82 L8 82 Q2 82 2 76 Z" fill="${MAT.tire}" ${S}/>
<path d="M10 82 L10 78 M22 82 L22 78 M34 82 L34 78 M46 82 L46 78 M58 82 L58 78 M70 82 L70 78" stroke="#4a4f5e" stroke-width="2.5"/>
</g>`;
      return `<g>${boot('translate(36 4)')}${boot('translate(0 4)')}</g>`;
    },
  },
  {
    id: 'cap', label: 'cap', plural: 'caps', synonyms: ['hat', 'baseball cap', 'peaked cap'],
    category: 'item', colorable: true, w: 96, h: 62, place: ['table', 'tarp'], themes: ['safehouse', 'kim', 'camp'],
    draw: (c) => `<g>
<path d="M54 44 Q82 40 92 48 Q94 54 86 56 Q66 58 50 54 Z" fill="${c.dark}" ${S}/>
<path d="M58 48 Q76 46 88 50" fill="none" stroke="${c.main}" stroke-width="3" stroke-linecap="round"/>
<path d="M6 54 Q4 8 44 6 Q72 6 74 36 L76 54 Q76 58 70 58 L10 58 Q6 58 6 54 Z" fill="${c.main}" ${S}/>
<path d="M6 54 Q5 28 16 16 Q12 38 18 58 L10 58 Q6 58 6 54 Z" fill="${c.dark}"/>
<path d="M44 6 Q34 30 38 56 M44 6 Q58 22 62 52" fill="none" ${S2}/>
<path d="M24 14 Q34 8 46 10" fill="none" stroke="${c.light}" stroke-width="4" stroke-linecap="round"/>
<path d="M6 50 L74 50" stroke="${c.dark}" stroke-width="5"/><path d="M6 50 L74 50" fill="none" ${S2}/>
<circle cx="44" cy="6" r="4" fill="${c.dark}" ${S2}/>
</g>`,
  },
  {
    id: 'headphones', label: 'headphones', plural: 'headphones', synonyms: ['headset', 'earphones', 'headphone'],
    category: 'tech', colorable: true, w: 92, h: 86, place: ['table', 'tarp'], themes: ['safehouse', 'kim'],
    draw: (c) => `<g>
<path d="M14 52 Q10 8 46 8 Q82 8 78 52" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>
<path d="M14 52 Q10 8 46 8 Q82 8 78 52" fill="none" stroke="${c.main}" stroke-width="9" stroke-linecap="round"/>
<path d="M22 22 Q32 12 46 12" fill="none" stroke="${c.light}" stroke-width="3" stroke-linecap="round"/>
<rect x="8" y="46" width="10" height="12" rx="3" fill="${MAT.steel}" ${S2}/><rect x="74" y="46" width="10" height="12" rx="3" fill="${MAT.steel}" ${S2}/>
<rect x="2" y="54" width="30" height="30" rx="12" fill="${c.main}" ${S}/>
<rect x="60" y="54" width="30" height="30" rx="12" fill="${c.main}" ${S}/>
<path d="M2 66 Q2 54 14 54 L8 54 Q2 56 2 68 L2 74 Q2 84 12 84 L14 84 Q2 82 2 72 Z" fill="${c.dark}"/>
<rect x="24" y="58" width="10" height="22" rx="5" fill="${MAT.tire}" ${S}/><rect x="58" y="58" width="10" height="22" rx="5" fill="${MAT.tire}" ${S}/>
<circle cx="17" cy="69" r="6" fill="${c.dark}"/><circle cx="75" cy="69" r="6" fill="${c.dark}"/>
</g>`,
  },
  {
    id: 'dice', label: 'dice', plural: 'dice', synonyms: ['die', 'a dice'],
    category: 'item', colorable: false, w: 88, h: 62, place: ['table', 'tarp'], themes: ['safehouse', 'kim'],
    draw: () => {
      const pip = (x, y) => `<circle cx="${x}" cy="${y}" r="3.2" fill="${INK}"/>`;
      const die = (x, y, s, pips) => {
        const d = 9;
        return `<path d="M${x} ${y} L${x + d} ${y - d} L${x + s + d} ${y - d} L${x + s} ${y} Z" fill="#ffffff" ${S}/>
<path d="M${x + s} ${y} L${x + s + d} ${y - d} L${x + s + d} ${y + s - d} L${x + s} ${y + s} Z" fill="#cfd3dc" ${S}/>
<rect x="${x}" y="${y}" width="${s}" height="${s}" rx="4" fill="#f7f6f0" ${S}/>
${pips}`;
      };
      const at = (x, s, f) => x + s * f;
      const d1 = die(6, 24, 34, [[.25, .25], [.75, .25], [.5, .5], [.25, .75], [.75, .75]].map(([a, b]) => pip(at(6, 34, a), at(24, 34, b))).join(''));
      const d2 = die(48, 32, 28, [[.25, .25], [.5, .5], [.75, .75]].map(([a, b]) => pip(at(48, 28, a), at(32, 28, b))).join(''));
      return `<g>${d1}${d2}</g>`;
    },
  },
  {
    id: 'safe', label: 'safe', plural: 'safes', synonyms: ['vault', 'strongbox', 'strong box'],
    category: 'furniture', colorable: false, numbered: true, w: 104, h: 116, place: ['ground'], themes: ['safehouse'],
    draw: (c) => `<g>
<rect x="12" y="108" width="14" height="6" rx="2" fill="${INK}"/><rect x="78" y="108" width="14" height="6" rx="2" fill="${INK}"/>
<rect x="4" y="4" width="96" height="106" rx="8" fill="#3a4152" ${S}/>
<rect x="11" y="11" width="82" height="92" rx="4" fill="#586177" ${S2}/>
<path d="M60 11 L89 11 Q93 11 93 15 L93 99 Q93 103 89 103 L72 103 Q88 60 60 11 Z" fill="#4a5266"/>
<rect x="9" y="26" width="6" height="14" rx="2" fill="${MAT.metalDark}" ${S2}/><rect x="9" y="74" width="6" height="14" rx="2" fill="${MAT.metalDark}" ${S2}/>
<rect x="26" y="15" width="52" height="30" rx="4" fill="${BR}" ${S}/>
<circle cx="31" cy="20" r="1.8" fill="${BRD}"/><circle cx="73" cy="20" r="1.8" fill="${BRD}"/><circle cx="31" cy="40" r="1.8" fill="${BRD}"/><circle cx="73" cy="40" r="1.8" fill="${BRD}"/>
<text x="52" y="40" ${FONT} font-size="26" fill="${INK}">${c.num ?? 7}</text>
<circle cx="52" cy="76" r="21" fill="${MAT.steel}" ${S}/>
<circle cx="52" cy="76" r="15" fill="${MAT.metal}" ${S2}/>
<path d="M52 63 L52 67 M39 76 L43 76 M61 76 L65 76 M52 85 L52 89" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
<path d="M52 76 L58 69" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><circle cx="52" cy="76" r="3.5" fill="#d93838" ${S2}/>
<path d="M78 72 L86 72 Q89 72 89 75 L89 81 Q89 84 86 84 L78 84 Z" fill="${BR}" ${S2}/>
</g>`,
  },
];
