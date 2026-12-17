import { S, S2, MAT, INK } from './palette.js';

const f1 = (n) => Math.round(n * 10) / 10;
const ALL_T = ['market', 'street', 'harbor', 'airbase', 'camp'];

// union-of-circles blob with one clean outer outline
const blob = (cs, fill) =>
  cs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${S}/>`).join('') +
  cs.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r - 1.6}" fill="${fill}"/>`).join('');

const pent = (cx, cy, r, rot = -90) => {
  const pts = [];
  for (let i = 0; i < 5; i++) {
    const a = ((rot + i * 72) * Math.PI) / 180;
    pts.push(`${f1(cx + r * Math.cos(a))} ${f1(cy + r * Math.sin(a))}`);
  }
  return 'M' + pts.join(' L') + ' Z';
};

const sector = (cx, cy, r0, r1, a0, a1) => {
  const p = (r, a) => `${f1(cx + r * Math.cos((a * Math.PI) / 180))} ${f1(cy + r * Math.sin((a * Math.PI) / 180))}`;
  return `M${p(r1, a0)} A${r1} ${r1} 0 0 1 ${p(r1, a1)} L${p(r0, a1)} A${r0} ${r0} 0 0 0 ${p(r0, a0)} Z`;
};

export const OBJECTS_B = [
  {
    id: 'traffic_cone', label: 'traffic cone', plural: 'traffic cones', synonyms: ['cone', 'road cone', 'pylon'],
    category: 'item', colorable: false, w: 56, h: 76, place: ['ground'],
    themes: ['street', 'airbase', 'harbor', 'camp'],
    draw: () => `<g>
<path d="M15 64 L25 8 Q28 4 31 8 L41 64 Z" fill="#f2852b" ${S}/>
<path d="M33 10 L41 64 L30 64 Z" fill="#d96a14"/>
<path d="M21.6 28 L34.4 28 L37.6 46 L18.4 46 Z" fill="#f7f3e3" ${S2}/>
<path d="M32 28 L34.4 28 L37.6 46 L29 46 Z" fill="#d9d4bd"/>
<path d="M15 64 L25 8 Q28 4 31 8 L41 64 Z" fill="none" ${S}/>
<rect x="4" y="62" width="48" height="12" rx="3" fill="${MAT.tire}" ${S}/>
<path d="M8 66 L26 66" stroke="#5a6070" stroke-width="2.5" stroke-linecap="round"/>
</g>`,
  },
  {
    id: 'barrel', label: 'barrel', plural: 'barrels', synonyms: ['drum', 'oil drum', 'oil barrel'],
    category: 'item', colorable: true, w: 60, h: 80, place: ['ground'],
    themes: ['harbor', 'airbase', 'camp', 'market'],
    draw: (c) => `<g>
<path d="M6 16 L6 70 Q30 80 54 70 L54 16 Z" fill="${c.main}" ${S}/>
<path d="M40 17 L54 16 L54 70 Q48 72 40 74 Z" fill="${c.dark}"/>
<path d="M11 20 L18 20 L18 70 L11 68 Z" fill="${c.light}"/>
<path d="M6 30 Q30 38 54 30 L54 36 Q30 44 6 36 Z" fill="${c.dark}" ${S2}/>
<path d="M6 52 Q30 60 54 52 L54 58 Q30 66 6 58 Z" fill="${c.dark}" ${S2}/>
<path d="M6 16 L6 70 Q30 80 54 70 L54 16" fill="none" ${S}/>
<ellipse cx="30" cy="16" rx="24" ry="8" fill="${MAT.metal}" ${S}/>
<ellipse cx="30" cy="16" rx="17" ry="5" fill="${MAT.metalDark}" ${S2}/>
<circle cx="38" cy="16" r="3" fill="${MAT.steel}" ${S2}/>
</g>`,
  },
  {
    id: 'fruit_cart', label: 'fruit cart', plural: 'fruit carts', synonyms: ['cart', 'handcart', 'vendor cart', 'pushcart'],
    category: 'furniture', colorable: true, w: 140, h: 110, place: ['ground'],
    themes: ['market', 'street'],
    draw: (c) => {
      const fr = (x, y, col) => `<circle cx="${x}" cy="${y}" r="8" fill="${col}" ${S2}/><circle cx="${x - 3}" cy="${y - 3}" r="2" fill="#ffffff" opacity="1"/>`;
      return `<g>
<path d="M18 70 L3 52" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
<path d="M18 70 L3 52" fill="none" stroke="${MAT.woodLight}" stroke-width="4.5" stroke-linecap="round"/>
${fr(45, 32, '#e8a23a')}${fr(63, 32, '#7fb83e')}${fr(81, 32, '#d9453b')}${fr(99, 32, '#e8a23a')}
${fr(36, 40, '#d9453b')}${fr(54, 40, '#e8a23a')}${fr(72, 40, '#7fb83e')}${fr(90, 40, '#d9453b')}${fr(108, 40, '#7fb83e')}
<path d="M12 48 L128 48 L124 88 L16 88 Z" fill="${c.main}" ${S}/>
<path d="M14 62 L127 62 L126 72 L15 72 Z" fill="${c.dark}"/>
<path d="M14 74 L126 74" fill="none" ${S2}/>
<path d="M14 62 L127 62" fill="none" ${S2}/>
<rect x="12" y="48" width="116" height="8" rx="2" fill="${c.light}" ${S}/>
<rect x="100" y="86" width="8" height="12" fill="${MAT.metalDark}" ${S2}/>
<circle cx="44" cy="92" r="17" fill="${MAT.tire}" ${S}/><circle cx="44" cy="92" r="8" fill="${MAT.metal}" ${S2}/><circle cx="44" cy="92" r="2.5" fill="${INK}"/>
<circle cx="98" cy="92" r="17" fill="${MAT.tire}" ${S}/><circle cx="98" cy="92" r="8" fill="${MAT.metal}" ${S2}/><circle cx="98" cy="92" r="2.5" fill="${INK}"/>
</g>`;
    },
  },
  {
    id: 'fruit_basket', label: 'fruit basket', plural: 'fruit baskets', synonyms: ['basket', 'fruit bowl'],
    category: 'food', colorable: false, w: 100, h: 82, place: ['table', 'ground'],
    themes: ['market', 'kim'],
    draw: () => `<g>
<path d="M16 44 Q50 -10 84 44" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
<path d="M16 44 Q50 -10 84 44" fill="none" stroke="#d9a65e" stroke-width="5" stroke-linecap="round"/>
<path d="M60 40 Q76 22 88 30" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
<path d="M60 40 Q76 22 88 30" fill="none" stroke="#f6c431" stroke-width="5" stroke-linecap="round"/>
<circle cx="30" cy="38" r="13" fill="#d9453b" ${S}/><circle cx="25" cy="33" r="3.5" fill="#f58a80"/>
<circle cx="52" cy="30" r="13" fill="#f2852b" ${S}/><circle cx="47" cy="25" r="3.5" fill="#f8b46b"/>
<circle cx="70" cy="40" r="12" fill="#7fb83e" ${S}/><circle cx="66" cy="36" r="3" fill="#b4de7c"/>
<circle cx="45" cy="42" r="7" fill="#8b4fd6" ${S2}/><circle cx="55" cy="44" r="7" fill="#8b4fd6" ${S2}/><circle cx="50" cy="50" r="7" fill="#8b4fd6" ${S2}/>
<path d="M10 44 L90 44 L82 76 Q80 79 76 79 L24 79 Q20 79 18 76 Z" fill="#c9954a" ${S}/>
<path d="M12 56 L88 56 M15 67 L85 67" fill="none" stroke="#8a5f2a" stroke-width="2"/>
<path d="M28 46 L24 78 M42 46 L40 78 M58 46 L60 78 M72 46 L76 78" fill="none" stroke="#a87a3a" stroke-width="2"/>
<rect x="8" y="41" width="84" height="8" rx="4" fill="#dcae6a" ${S}/>
</g>`,
  },
  {
    id: 'sack', label: 'sack', plural: 'sacks', synonyms: ['rice sack', 'grain sack', 'gunny sack', 'burlap sack'],
    category: 'item', colorable: false, w: 70, h: 84, place: ['ground', 'table'],
    themes: ['market', 'camp', 'harbor'],
    draw: () => `<g>
<path d="M22 22 L16 12 Q22 6 28 12 Q35 3 42 12 Q48 6 54 12 L48 22 Z" fill="#c9b98f" ${S}/>
<path d="M22 20 L48 20 L54 30 Q64 48 62 68 Q60 81 35 81 Q10 81 8 68 Q6 48 16 30 Z" fill="${MAT.canvas}" ${S}/>
<path d="M44 26 Q58 46 56 68 Q54 78 40 80 Q60 78 62 66 Q64 48 54 30 Z" fill="#a8996d"/>
<path d="M18 40 Q15 55 16 66 M26 36 Q22 54 24 70 M20 74 L48 74" fill="none" stroke="#a8996d" stroke-width="2" stroke-linecap="round"/>
<rect x="20" y="19" width="30" height="7" rx="3" fill="${MAT.woodDark}" ${S2}/>
<path d="M40 26 L46 36 M44 26 L51 33" fill="none" stroke="${MAT.woodDark}" stroke-width="3" stroke-linecap="round"/>
<path d="M22 56 L34 52 M38 62 L48 58" fill="none" stroke="#7a4c27" stroke-width="2" stroke-dasharray="3 3"/>
</g>`,
  },
  {
    id: 'bench', label: 'bench', plural: 'benches', synonyms: ['park bench', 'seat'],
    category: 'furniture', colorable: true, w: 130, h: 80, place: ['ground'],
    themes: ['street', 'market', 'harbor'],
    draw: (c) => {
      const slat = (y, h) => `<rect x="6" y="${y}" width="118" height="${h}" rx="4" fill="${c.main}" ${S}/>
<rect x="7" y="${y + h - 5}" width="116" height="4" fill="${c.dark}"/><rect x="11" y="${y + 2.5}" width="96" height="2.5" rx="1.2" fill="${c.light}"/>
<rect x="6" y="${y}" width="118" height="${h}" rx="4" fill="none" ${S}/>`;
      return `<g>
<rect x="12" y="4" width="8" height="74" rx="2" fill="${MAT.steel}" ${S}/>
<rect x="110" y="4" width="8" height="74" rx="2" fill="${MAT.steel}" ${S}/>
<path d="M10 54 L10 78 M120 54 L120 78" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
<path d="M10 54 L10 78 M120 54 L120 78" fill="none" stroke="${MAT.steel}" stroke-width="5" stroke-linecap="round"/>
<path d="M4 76 L24 76 M106 76 L126 76" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
<rect x="2" y="38" width="12" height="6" rx="3" fill="${MAT.metalDark}" ${S2}/><rect x="116" y="38" width="12" height="6" rx="3" fill="${MAT.metalDark}" ${S2}/>
${slat(4, 14)}${slat(21, 14)}
${slat(48, 11)}${slat(61, 11)}
</g>`;
    },
  },
  {
    id: 'street_lamp', label: 'street lamp', plural: 'street lamps', synonyms: ['lamp post', 'lamppost', 'streetlight', 'street light'],
    category: 'structure', colorable: false, w: 50, h: 200, place: ['ground'],
    themes: ['street', 'market', 'harbor'],
    draw: () => `<g>
<rect x="21" y="44" width="8" height="140" fill="#52625f" ${S}/>
<rect x="25" y="46" width="4" height="136" fill="#3a4745"/>
<rect x="19" y="110" width="12" height="8" rx="2" fill="#3a4745" ${S2}/>
<path d="M17 184 L33 184 L36 172 L14 172 Z" fill="#52625f" ${S2}/>
<path d="M12 196 L12 186 Q12 183 15 183 L35 183 Q38 183 38 186 L38 196 Z" fill="#52625f" ${S}/>
<path d="M26 186 L38 186 L38 196 L26 196 Z" fill="#3a4745"/>
<path d="M12 196 L12 186 Q12 183 15 183 L35 183 Q38 183 38 186 L38 196 Z" fill="none" ${S}/>
<rect x="14" y="40" width="22" height="7" rx="2" fill="#3a4745" ${S}/>
<path d="M13 40 L16 18 L34 18 L37 40 Z" fill="#ffe9a3" ${S}/>
<path d="M30 20 L34 18 L37 40 L28 40 Z" fill="#f5cf6a"/>
<path d="M19 22 L18 36" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
<path d="M8 20 L25 3 L42 20 Z" fill="#52625f" ${S}/>
<path d="M25 3 L42 20 L30 20 Z" fill="#3a4745"/>
<path d="M8 20 L25 3 L42 20 Z" fill="none" ${S}/>
<circle cx="25" cy="3.5" r="3" fill="#3a4745" ${S2}/>
</g>`,
  },
  {
    id: 'mailbox', label: 'mailbox', plural: 'mailboxes', synonyms: ['postbox', 'letterbox', 'post box', 'mail box'],
    category: 'structure', colorable: true, w: 60, h: 110, place: ['ground'],
    themes: ['street'],
    draw: (c) => `<g>
<path d="M10 96 L10 30 Q10 8 30 8 Q50 8 50 30 L50 96 Z" fill="${c.main}" ${S}/>
<path d="M40 10 Q50 14 50 30 L50 96 L40 96 Z" fill="${c.dark}"/>
<path d="M14 30 Q14 16 24 12 L24 96 L14 96 Z" fill="${c.light}" opacity="1"/>
<path d="M10 96 L10 30 Q10 8 30 8 Q50 8 50 30 L50 96 Z" fill="none" ${S}/>
<path d="M10 30 L50 30" fill="none" ${S2}/>
<rect x="15" y="36" width="30" height="8" rx="4" fill="${INK}"/>
<rect x="19" y="56" width="22" height="16" rx="2" fill="${MAT.paper}" ${S2}/>
<path d="M23 61 L37 61 M23 66 L33 66" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
<rect x="24" y="76" width="12" height="5" rx="2.5" fill="${MAT.metalDark}" ${S2}/>
<rect x="5" y="94" width="50" height="14" rx="3" fill="${MAT.steel}" ${S}/>
<circle cx="30" cy="6" r="3.5" fill="${MAT.steel}" ${S2}/>
</g>`,
  },
  {
    id: 'fire_hydrant', label: 'fire hydrant', plural: 'fire hydrants', synonyms: ['hydrant'],
    category: 'structure', colorable: true, w: 56, h: 86, place: ['ground'],
    themes: ['street'],
    draw: (c) => `<g>
<rect x="3" y="40" width="12" height="16" rx="3" fill="${c.main}" ${S}/>
<rect x="41" y="40" width="12" height="16" rx="3" fill="${c.main}" ${S}/>
<ellipse cx="3.5" cy="48" rx="2.5" ry="6" fill="${MAT.metal}" ${S2}/><ellipse cx="52.5" cy="48" rx="2.5" ry="6" fill="${MAT.metal}" ${S2}/>
<path d="M9 82 L12 70 L44 70 L47 82 Z" fill="${c.main}" ${S}/>
<path d="M36 70 L44 70 L47 82 L34 82 Z" fill="${c.dark}"/>
<path d="M9 82 L12 70 L44 70 L47 82 Z" fill="none" ${S}/>
<rect x="13" y="36" width="30" height="36" fill="${c.main}" ${S}/>
<rect x="34" y="37" width="8" height="34" fill="${c.dark}"/>
<rect x="16" y="38" width="5" height="30" fill="${c.light}"/>
<rect x="13" y="36" width="30" height="36" fill="none" ${S}/>
<rect x="10" y="32" width="36" height="8" rx="3" fill="${c.dark}" ${S}/>
<path d="M14 34 Q14 12 28 12 Q42 12 42 34 Z" fill="${c.main}" ${S}/>
<path d="M34 16 Q42 20 42 34 L34 34 Z" fill="${c.dark}"/>
<path d="M18 30 Q18 20 24 16" fill="none" stroke="${c.light}" stroke-width="3.5" stroke-linecap="round"/>
<path d="M14 34 Q14 12 28 12 Q42 12 42 34 Z" fill="none" ${S}/>
<rect x="23" y="4" width="10" height="9" rx="2" fill="${MAT.metal}" ${S}/>
<circle cx="28" cy="52" r="7" fill="${MAT.metal}" ${S}/><circle cx="28" cy="52" r="2.5" fill="${MAT.steel}"/>
</g>`,
  },
  {
    id: 'trash_can', label: 'trash can', plural: 'trash cans', synonyms: ['bin', 'dustbin', 'garbage can', 'rubbish bin', 'waste bin'],
    category: 'item', colorable: true, w: 64, h: 98, place: ['ground'],
    themes: ['street', 'market', 'harbor'],
    draw: (c) => `<g>
<circle cx="14" cy="91" r="6" fill="${MAT.tire}" ${S2}/><circle cx="50" cy="91" r="6" fill="${MAT.tire}" ${S2}/>
<path d="M8 26 L56 26 L52 90 L12 90 Z" fill="${c.main}" ${S}/>
<path d="M46 26 L56 26 L52 90 L43 90 Z" fill="${c.dark}"/>
<path d="M13 30 L19 30 L21 86 L16 86 Z" fill="${c.light}"/>
<path d="M26 32 L26 84 M38 32 L38 84" fill="none" stroke="${c.dark}" stroke-width="3" stroke-linecap="round"/>
<path d="M8 26 L56 26 L52 90 L12 90 Z" fill="none" ${S}/>
<rect x="3" y="12" width="58" height="16" rx="5" fill="${c.main}" ${S}/>
<rect x="3" y="21" width="58" height="7" rx="3" fill="${c.dark}"/>
<rect x="8" y="15" width="40" height="3" rx="1.5" fill="${c.light}"/>
<rect x="3" y="12" width="58" height="16" rx="5" fill="none" ${S}/>
<rect x="22" y="5" width="20" height="8" rx="4" fill="${c.dark}" ${S}/>
</g>`,
  },
  {
    id: 'signpost', label: 'sign', plural: 'signs', synonyms: ['signpost', 'signboard', 'notice board', 'board'],
    category: 'sign', colorable: false, numbered: true, w: 80, h: 150, place: ['ground'],
    themes: ['street', 'market', 'harbor', 'airbase', 'camp'],
    draw: (c) => `<g>
<rect x="34" y="62" width="12" height="84" fill="${MAT.wood}" ${S}/>
<rect x="40" y="63" width="5" height="82" fill="${MAT.woodDark}"/>
<rect x="5" y="4" width="70" height="62" rx="6" fill="#ffffff" ${S}/>
<rect x="10" y="9" width="60" height="52" rx="3" fill="none" stroke="${MAT.metalDark}" stroke-width="2"/>
<circle cx="12" cy="11" r="2" fill="${MAT.steel}"/><circle cx="68" cy="11" r="2" fill="${MAT.steel}"/>
<text x="40" y="49" font-family="Chakra Petch, Arial, sans-serif" font-weight="700" font-size="40" text-anchor="middle" fill="${INK}">${c.num ?? 7}</text>
</g>`,
  },
  {
    id: 'flag', label: 'flag', plural: 'flags', synonyms: ['banner', 'pennant', 'flagpole'],
    category: 'sign', colorable: true, w: 76, h: 170, place: ['ground'],
    themes: ['airbase', 'camp', 'harbor', 'market'],
    draw: (c) => `<g>
<rect x="6" y="156" width="22" height="12" rx="3" fill="${MAT.steel}" ${S}/>
<rect x="14" y="8" width="5" height="150" fill="${MAT.metal}" ${S}/>
<circle cx="16.5" cy="7" r="5" fill="${MAT.gold}" ${S2}/>
<path d="M19 14 Q38 4 48 14 T74 14 L74 64 Q60 74 48 64 T19 64 Z" fill="${c.main}" ${S}/>
<path d="M19 48 Q38 38 48 48 T74 48 L74 64 Q60 74 48 64 T19 64 Z" fill="${c.dark}"/>
<path d="M24 22 Q38 14 48 22 T68 20" fill="none" stroke="${c.light}" stroke-width="4" stroke-linecap="round"/>
<path d="M19 14 Q38 4 48 14 T74 14 L74 64 Q60 74 48 64 T19 64 Z" fill="none" ${S}/>
</g>`,
  },
  {
    id: 'tree', label: 'tree', plural: 'trees', synonyms: ['tree trunk'],
    category: 'plant', colorable: false, w: 120, h: 180, place: ['ground'],
    themes: ['street', 'market', 'camp', 'harbor'],
    draw: () => `<g>
<path d="M50 176 Q54 150 55 110 L65 110 Q66 150 72 176 Z" fill="${MAT.wood}" ${S}/>
<path d="M62 112 L65 110 Q66 150 72 176 L63 176 Z" fill="${MAT.woodDark}"/>
<path d="M56 120 L36 92 M64 114 L86 90" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
<path d="M56 120 L36 92 M64 114 L86 90" fill="none" stroke="${MAT.wood}" stroke-width="4" stroke-linecap="round"/>
${blob([[60, 44, 36], [28, 70, 25], [92, 70, 25], [60, 82, 30], [38, 50, 24], [84, 50, 24]], MAT.leaf)}
${[[78, 86, 18], [98, 76, 14], [56, 100, 14], [34, 80, 10]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${MAT.leafDark}"/>`).join('')}
${[[46, 34, 12], [28, 58, 8], [66, 22, 7]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#63bb5e"/>`).join('')}
</g>`,
  },
  {
    id: 'potted_plant', label: 'potted plant', plural: 'potted plants', synonyms: ['plant', 'pot plant', 'houseplant', 'flower pot', 'flowerpot'],
    category: 'plant', colorable: true, colorPart: 'pot', colors: ['red', 'blue', 'yellow', 'orange', 'purple', 'white', 'black'], w: 70, h: 100, place: ['ground', 'table'],
    themes: ['street', 'market', 'safehouse', 'kim'],
    draw: (c) => {
      const lf = (a, len, col, w = 9) => `<path transform="rotate(${a} 35 54)" d="M35 54 Q${35 - w} ${54 - len * 0.5} 35 ${54 - len} Q${35 + w} ${54 - len * 0.5} 35 54 Z" fill="${col}" ${S2}/>`;
      return `<g>
${lf(-62, 36, MAT.leafDark)}${lf(62, 36, MAT.leafDark)}${lf(-34, 48, MAT.leaf)}${lf(34, 48, MAT.leaf)}${lf(0, 52, '#4fae59', 10)}
<path d="M35 54 L35 30" stroke="${MAT.leafDark}" stroke-width="2" stroke-linecap="round"/>
<path d="M9 56 L61 56 L61 68 L9 68 Z" fill="${c.main}" ${S}/>
<path d="M50 56 L61 56 L61 68 L50 68 Z" fill="${c.dark}"/>
<rect x="13" y="59" width="22" height="3.5" rx="1.7" fill="${c.light}"/>
<path d="M9 56 L61 56 L61 68 L9 68 Z" fill="none" ${S}/>
<path d="M13 68 L57 68 L52 96 Q51 98 48 98 L22 98 Q19 98 18 96 Z" fill="${c.main}" ${S}/>
<path d="M44 68 L57 68 L52 96 Q51 98 48 98 L40 98 Z" fill="${c.dark}"/>
<path d="M19 72 L24 72 L26 92 L22 92 Z" fill="${c.light}"/>
<path d="M13 68 L57 68 L52 96 Q51 98 48 98 L22 98 Q19 98 18 96 Z" fill="none" ${S}/>
</g>`;
    },
  },
  {
    id: 'bucket', label: 'bucket', plural: 'buckets', synonyms: ['pail'],
    category: 'item', colorable: true, w: 60, h: 64, place: ['ground', 'tarp'],
    themes: ['harbor', 'camp', 'market', 'kim'],
    draw: (c) => `<g>
<path d="M8 16 Q30 -6 52 16" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
<path d="M8 16 Q30 -6 52 16" fill="none" stroke="${MAT.metal}" stroke-width="2" stroke-linecap="round"/>
<path d="M5 16 L55 16 L48 58 Q47 62 43 62 L17 62 Q13 62 12 58 Z" fill="${c.main}" ${S}/>
<path d="M44 17 L55 16 L48 58 Q47 62 43 62 L38 62 Z" fill="${c.dark}"/>
<path d="M11 20 L18 20 L20 56 L15 56 Z" fill="${c.light}"/>
<path d="M8 36 L52 36" fill="none" stroke="${c.dark}" stroke-width="3"/>
<ellipse cx="30" cy="16" rx="25" ry="6" fill="${c.dark}" ${S}/>
<ellipse cx="30" cy="17" rx="20" ry="3.5" fill="#2a2430"/>
<circle cx="7" cy="16" r="2.5" fill="${MAT.metal}" ${S2}/><circle cx="53" cy="16" r="2.5" fill="${MAT.metal}" ${S2}/>
</g>`,
  },
  {
    id: 'ladder', label: 'ladder', plural: 'ladders', synonyms: ['step ladder', 'stepladder'],
    category: 'item', colorable: false, w: 70, h: 160, place: ['ground'],
    themes: ['harbor', 'street', 'airbase', 'camp'],
    draw: () => {
      const xl = (y) => 15 - (9 * (y - 4)) / 152, xr = (y) => 55 + (9 * (y - 4)) / 152;
      const rungs = [28, 54, 80, 106, 132].map((y) => `<rect x="${f1(xl(y))}" y="${y}" width="${f1(xr(y) - xl(y))}" height="9" rx="2" fill="${MAT.woodLight}" ${S2}/>`).join('');
      return `<g>
${rungs}
<path d="M10 4 L21 4 L12 156 L2 156 Z" fill="${MAT.wood}" ${S}/>
<path d="M17 4 L21 4 L12 156 L8 156 Z" fill="${MAT.woodDark}"/>
<path d="M10 4 L21 4 L12 156 L2 156 Z" fill="none" ${S}/>
<path d="M49 4 L60 4 L68 156 L58 156 Z" fill="${MAT.wood}" ${S}/>
<path d="M56 4 L60 4 L68 156 L64 156 Z" fill="${MAT.woodDark}"/>
<path d="M49 4 L60 4 L68 156 L58 156 Z" fill="none" ${S}/>
${[28, 54, 80, 106, 132].map((y) => `<circle cx="${f1(xl(y) - 1)}" cy="${y + 4.5}" r="1.6" fill="${MAT.steel}"/><circle cx="${f1(xr(y) + 1)}" cy="${y + 4.5}" r="1.6" fill="${MAT.steel}"/>`).join('')}
</g>`;
    },
  },
  {
    id: 'tire', label: 'tire', plural: 'tires', synonyms: ['tyre', 'tyres', 'wheel', 'rubber tyre'],
    category: 'item', colorable: false, w: 80, h: 80, place: ['ground'],
    themes: ['street', 'airbase', 'camp', 'harbor'],
    draw: () => {
      let t = '';
      for (let i = 0; i < 20; i++) {
        const a = (i * 18 * Math.PI) / 180;
        t += `M${f1(40 + 33 * Math.cos(a))} ${f1(40 + 33 * Math.sin(a))} L${f1(40 + 38 * Math.cos(a))} ${f1(40 + 38 * Math.sin(a))} `;
      }
      let b = '';
      for (let i = 0; i < 5; i++) {
        const a = ((i * 72 - 90) * Math.PI) / 180;
        b += `<circle cx="${f1(40 + 11 * Math.cos(a))}" cy="${f1(40 + 11 * Math.sin(a))}" r="2.4" fill="${MAT.steel}" ${S2}/>`;
      }
      return `<g>
<circle cx="40" cy="40" r="37" fill="${MAT.tire}" ${S}/>
<path d="${t}" fill="none" stroke="#454b5a" stroke-width="3" stroke-linecap="round"/>
<circle cx="40" cy="40" r="30" fill="#383d4a" ${S2}/>
<path d="M16 28 A27 27 0 0 1 32 14" fill="none" stroke="#5a6070" stroke-width="3" stroke-linecap="round"/>
<circle cx="40" cy="40" r="19" fill="${MAT.metal}" ${S}/>
<circle cx="40" cy="40" r="13" fill="${MAT.metalDark}" ${S2}/>
${b}
<circle cx="40" cy="40" r="4.5" fill="${MAT.steel}" ${S2}/>
</g>`;
    },
  },
  {
    id: 'toolbox', label: 'toolbox', plural: 'toolboxes', synonyms: ['tool box', 'tool kit', 'toolkit'],
    category: 'item', colorable: true, w: 100, h: 70, place: ['ground', 'table', 'tarp'],
    themes: ['airbase', 'camp', 'harbor', 'kim'],
    draw: (c) => `<g>
<path d="M30 24 L30 14 Q30 7 37 7 L63 7 Q70 7 70 14 L70 24" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M30 24 L30 14 Q30 7 37 7 L63 7 Q70 7 70 14 L70 24" fill="none" stroke="${MAT.metal}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
<rect x="5" y="22" width="90" height="44" rx="6" fill="${c.main}" ${S}/>
<path d="M6 48 L94 48 L94 60 Q94 65 89 65 L11 65 Q6 65 6 60 Z" fill="${c.dark}"/>
<rect x="10" y="26" width="56" height="5" rx="2.5" fill="${c.light}"/>
<rect x="5" y="22" width="90" height="44" rx="6" fill="none" ${S}/>
<path d="M5 40 L95 40" fill="none" ${S}/>
<rect x="16" y="34" width="12" height="14" rx="3" fill="${MAT.metal}" ${S2}/>
<rect x="72" y="34" width="12" height="14" rx="3" fill="${MAT.metal}" ${S2}/>
<rect x="42" y="30" width="16" height="6" rx="3" fill="${MAT.steel}" ${S2}/>
</g>`,
  },
  {
    id: 'suitcase', label: 'suitcase', plural: 'suitcases', synonyms: ['luggage', 'trolley bag', 'travel case'],
    category: 'item', colorable: true, w: 80, h: 100, place: ['ground'],
    themes: ['street', 'airbase', 'harbor'],
    draw: (c) => `<g>
<path d="M28 18 L28 10 Q28 4 34 4 L46 4 Q52 4 52 10 L52 18" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M28 18 L28 10 Q28 4 34 4 L46 4 Q52 4 52 10 L52 18" fill="none" stroke="${MAT.steel}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
<circle cx="18" cy="94" r="5" fill="${MAT.tire}" ${S2}/><circle cx="62" cy="94" r="5" fill="${MAT.tire}" ${S2}/>
<rect x="5" y="16" width="70" height="76" rx="9" fill="${c.main}" ${S}/>
<path d="M58 17 L66 17 Q75 17 75 26 L75 82 Q75 91 66 91 L58 91 Z" fill="${c.dark}"/>
<rect x="10" y="22" width="6" height="64" rx="3" fill="${c.light}"/>
<path d="M28 22 L28 86 M40 22 L40 86 M52 22 L52 86" fill="none" stroke="${c.dark}" stroke-width="3" stroke-linecap="round"/>
<rect x="5" y="16" width="70" height="76" rx="9" fill="none" ${S}/>
<rect x="5" y="30" width="70" height="7" fill="${MAT.steel}" ${S2}/>
<rect x="5" y="70" width="70" height="7" fill="${MAT.steel}" ${S2}/>
<rect x="34" y="44" width="12" height="9" rx="2" fill="${MAT.metal}" ${S2}/>
</g>`,
  },
  {
    id: 'backpack', label: 'backpack', plural: 'backpacks', synonyms: ['rucksack', 'knapsack', 'school bag', 'daypack'],
    category: 'item', colorable: true, w: 80, h: 100, place: ['ground', 'tarp'],
    themes: ['street', 'camp', 'airbase', 'kim'],
    draw: (c) => `<g>
<path d="M32 12 Q32 2 40 2 Q48 2 48 12" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
<path d="M32 12 Q32 2 40 2 Q48 2 48 12" fill="none" stroke="${c.dark}" stroke-width="3.5" stroke-linecap="round"/>
<path d="M10 34 Q10 8 40 8 Q70 8 70 34 L72 88 Q72 97 63 97 L17 97 Q8 97 8 88 Z" fill="${c.main}" ${S}/>
<path d="M60 12 Q70 18 70 34 L72 88 Q72 97 63 97 L56 97 Z" fill="${c.dark}"/>
<path d="M16 22 Q22 14 30 12 L24 40 L14 38 Z" fill="${c.light}"/>
<path d="M10 34 Q10 8 40 8 Q70 8 70 34 L72 88 Q72 97 63 97 L17 97 Q8 97 8 88 Z" fill="none" ${S}/>
<path d="M16 54 L64 54 L66 88 Q66 92 62 92 L18 92 Q14 92 14 88 Z" fill="${c.dark}" ${S}/>
<path d="M18 62 L62 62" fill="none" stroke="${MAT.metal}" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 3"/>
<rect x="34" y="50" width="12" height="9" rx="3" fill="${MAT.metal}" ${S2}/>
<path d="M12 44 L68 44" fill="none" ${S2}/>
<rect x="33" y="40" width="14" height="9" rx="2" fill="${MAT.steel}" ${S2}/>
</g>`,
  },
  {
    id: 'handbag', label: 'handbag', plural: 'handbags', synonyms: ['purse', 'shoulder bag', 'ladies bag', 'tote'],
    category: 'item', colorable: true, w: 90, h: 80, place: ['table', 'ground', 'tarp'],
    themes: ['market', 'street', 'safehouse', 'kim'],
    draw: (c) => `<g>
<path d="M24 38 Q22 4 45 4 Q68 4 66 38" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>
<path d="M24 38 Q22 4 45 4 Q68 4 66 38" fill="none" stroke="${c.dark}" stroke-width="4" stroke-linecap="round"/>
<path d="M9 36 L81 36 L87 74 Q87 77 84 77 L6 77 Q3 77 3 74 Z" fill="${c.main}" ${S}/>
<path d="M66 36 L81 36 L87 74 Q87 77 84 77 L62 77 Z" fill="${c.dark}"/>
<path d="M10 42 L16 42 L12 72 L8 72 Z" fill="${c.light}"/>
<path d="M9 36 L81 36 L87 74 Q87 77 84 77 L6 77 Q3 77 3 74 Z" fill="none" ${S}/>
<path d="M7 38 L83 38 L80 54 Q45 68 10 54 Z" fill="${c.main}" ${S}/>
<path d="M60 40 L83 38 L80 54 Q70 59 60 62 Z" fill="${c.dark}"/>
<path d="M12 44 L78 44" fill="none" stroke="${c.light}" stroke-width="3" stroke-linecap="round"/>
<path d="M7 38 L83 38 L80 54 Q45 68 10 54 Z" fill="none" ${S}/>
<circle cx="45" cy="56" r="5.5" fill="${MAT.gold}" ${S2}/>
</g>`,
  },
  {
    id: 'parcel', label: 'parcel', plural: 'parcels', synonyms: ['package', 'cardboard box', 'delivery', 'packet'],
    category: 'item', colorable: false, w: 90, h: 70, place: ['ground', 'table'],
    themes: ['street', 'safehouse', 'harbor', 'kim'],
    draw: () => `<g>
<path d="M8 28 L68 28 L68 66 L8 66 Z" fill="#c8995a" ${S}/>
<path d="M68 28 L84 18 L84 54 L68 66 Z" fill="#a67a3f" ${S}/>
<path d="M8 28 L24 18 L84 18 L68 28 Z" fill="#dfb676" ${S}/>
<path d="M34 28 L46 28 L62 18 L50 18 Z" fill="#efdca6" ${S2}/>
<path d="M34 28 L46 28 L46 66 L34 66 Z" fill="#efdca6" ${S2}/>
<rect x="12" y="38" width="19" height="22" rx="2" fill="#ffffff" ${S2}/>
<path d="M15 43 L28 43 M15 48 L26 48 M15 55 L28 55" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
<path d="M52 36 L52 58 M56 36 L56 58 M60 36 L60 58" stroke="#8a5f2a" stroke-width="2" stroke-linecap="round"/>
</g>`,
  },
  {
    id: 'gas_cylinder', label: 'gas cylinder', plural: 'gas cylinders', synonyms: ['cylinder', 'gas tank', 'gas bottle', 'lpg'],
    category: 'item', colorable: true, w: 50, h: 120, place: ['ground'],
    themes: ['market', 'camp', 'harbor'],
    draw: (c) => `<g>
<rect x="21" y="3" width="8" height="10" rx="2" fill="${MAT.metal}" ${S2}/>
<rect x="14" y="2" width="22" height="5" rx="2.5" fill="${MAT.steel}" ${S2}/>
<path d="M12 22 L12 14 L38 14 L38 22" fill="${MAT.steel}" ${S}/>
<path d="M7 42 Q7 20 25 20 Q43 20 43 42 L43 106 L7 106 Z" fill="${c.main}" ${S}/>
<path d="M33 22 Q43 26 43 42 L43 106 L33 106 Z" fill="${c.dark}"/>
<path d="M12 34 Q13 26 19 24 L19 100 L12 100 Z" fill="${c.light}"/>
<path d="M7 42 Q7 20 25 20 Q43 20 43 42 L43 106 L7 106 Z" fill="none" ${S}/>
<path d="M7 46 L43 46 M7 96 L43 96" fill="none" ${S2}/>
<rect x="14" y="58" width="22" height="26" rx="2" fill="${MAT.paper}" ${S2}/>
<path d="M18 65 L32 65 M18 71 L32 71 M18 77 L28 77" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
<rect x="4" y="104" width="42" height="12" rx="3" fill="${MAT.steel}" ${S}/>
</g>`,
  },
  {
    id: 'jerrycan', label: 'jerrycan', plural: 'jerrycans', synonyms: ['jerry can', 'fuel can', 'petrol can', 'gas can'],
    category: 'item', colorable: true, w: 70, h: 86, place: ['ground', 'tarp'],
    themes: ['camp', 'airbase', 'kim'],
    draw: (c) => `<g>
<rect x="46" y="6" width="12" height="14" rx="2" fill="${MAT.steel}" ${S}/>
<rect x="44" y="3" width="16" height="6" rx="3" fill="${MAT.metal}" ${S2}/>
<path d="M8 32 Q8 20 20 20 L50 20 Q62 20 62 32 L62 76 Q62 82 56 82 L14 82 Q8 82 8 76 Z" fill="${c.main}" ${S}/>
<path d="M48 20 Q62 20 62 32 L62 76 Q62 82 56 82 L48 82 Z" fill="${c.dark}"/>
<path d="M12 34 Q12 26 18 24 L18 76 L12 76 Z" fill="${c.light}"/>
<path d="M8 32 Q8 20 20 20 L50 20 Q62 20 62 32 L62 76 Q62 82 56 82 L14 82 Q8 82 8 76 Z" fill="none" ${S}/>
<rect x="15" y="24" width="26" height="14" rx="6" fill="#2a2430" ${S}/>
<path d="M18 46 L38 76 M38 46 L18 76 M14 60 L44 60" fill="none" stroke="${c.dark}" stroke-width="3" stroke-linecap="round"/>
<rect x="12" y="54" width="34" height="12" rx="2" fill="none" ${S2}/>
</g>`,
  },
  {
    id: 'sandbags', label: 'sandbag', plural: 'sandbags', synonyms: ['sand bags', 'sandbag wall'],
    category: 'structure', colorable: false, w: 140, h: 78, place: ['ground'],
    themes: ['camp'],
    draw: () => {
      const bag = (x, y, alt) => `<rect x="${x}" y="${y}" width="33" height="24" rx="11" fill="${alt ? '#a8955c' : MAT.khaki}" ${S}/>
<path d="M${x + 4} ${y + 17} Q${x + 16} ${y + 24} ${x + 29} ${y + 17}" fill="none" stroke="#8a7842" stroke-width="2.5" stroke-linecap="round"/>
<path d="M${x + 7} ${y + 6} Q${x + 14} ${y + 3} ${x + 22} ${y + 5}" fill="none" stroke="#d8c88e" stroke-width="3" stroke-linecap="round"/>
<path d="M${x + 4} ${y + 12} L${x + 8} ${y + 12}" stroke="#8a7842" stroke-width="2" stroke-linecap="round"/>`;
      let o = '';
      [4, 37, 70, 103].forEach((x, i) => (o += bag(x, 50, i % 2)));
      [20, 53, 86].forEach((x, i) => (o += bag(x, 28, (i + 1) % 2)));
      [37, 70].forEach((x, i) => (o += bag(x, 6, i % 2)));
      return `<g>${o}</g>`;
    },
  },
  {
    id: 'tent', label: 'tent', plural: 'tents', synonyms: ['army tent', 'shelter', 'canvas tent'],
    category: 'structure', colorable: true, w: 150, h: 100, place: ['ground'],
    themes: ['camp'],
    draw: (c) => `<g>
<path d="M4 94 L75 10 L146 94 Z" fill="${c.main}" ${S}/>
<path d="M75 10 L146 94 L75 94 Z" fill="${c.dark}"/>
<path d="M22 72 L72 14 L72 28 L36 72 Z" fill="${c.light}"/>
<path d="M4 94 L75 10 L146 94 Z" fill="none" ${S}/>
<path d="M58 94 L75 38 L92 94 Z" fill="#2a2430" ${S}/>
<path d="M75 38 L58 94 L66 94 L75 56 Z" fill="${c.main}" ${S2}/>
<path d="M75 38 L92 94 L84 94 L75 56 Z" fill="${c.dark}" ${S2}/>
<path d="M75 10 L75 38" fill="none" ${S2}/>
<circle cx="75" cy="9" r="4" fill="${MAT.metal}" ${S2}/>
<path d="M30 62 L6 86 M120 62 L144 86" fill="none" stroke="${MAT.metalDark}" stroke-width="2" stroke-dasharray="4 3"/>
<path d="M2 94 L6 88 L10 94 Z M140 94 L144 88 L148 94 Z" fill="${MAT.wood}" ${S2}/>
</g>`,
  },
  {
    id: 'satellite_dish', label: 'satellite dish', plural: 'satellite dishes', synonyms: ['dish', 'satellite', 'antenna dish', 'radar dish'],
    category: 'tech', colorable: false, w: 100, h: 110, place: ['ground'],
    themes: ['camp', 'airbase', 'harbor'],
    draw: () => `<g>
<path d="M50 74 L14 106 M50 74 L86 106 M50 74 L50 106" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
<path d="M50 74 L14 106 M50 74 L86 106 M50 74 L50 106" fill="none" stroke="${MAT.metal}" stroke-width="3.5" stroke-linecap="round"/>
<rect x="44" y="56" width="12" height="22" rx="3" fill="${MAT.steel}" ${S}/>
<path d="M60 30 L82 8" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
<path d="M60 30 L82 8" fill="none" stroke="${MAT.metalDark}" stroke-width="3" stroke-linecap="round"/>
<circle cx="84" cy="6" r="5" fill="${MAT.metalDark}" ${S2}/>
<ellipse cx="48" cy="40" rx="40" ry="30" transform="rotate(-35 48 40)" fill="#eef1f6" ${S}/>
<ellipse cx="50" cy="38" rx="33" ry="23" transform="rotate(-35 48 40)" fill="#c3cbd8" ${S2}/>
<ellipse cx="54" cy="35" rx="22" ry="14" transform="rotate(-35 48 40)" fill="#d6dce7"/>
<circle cx="56" cy="32" r="5" fill="${MAT.metalDark}" ${S2}/>
</g>`,
  },
  {
    id: 'anchor', label: 'anchor', plural: 'anchors', synonyms: ['ship anchor'],
    category: 'item', colorable: false, w: 80, h: 100, place: ['ground'],
    themes: ['harbor'],
    draw: () => {
      const st = '#444b5a', hi = '#7d8796';
      return `<g>
<path d="M12 62 Q14 90 40 92 Q66 90 68 62" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>
<path d="M12 62 Q14 90 40 92 Q66 90 68 62" fill="none" stroke="${st}" stroke-width="8" stroke-linecap="round"/>
<path d="M4 54 L20 64 L12 76 Z M76 54 L60 64 L68 76 Z" fill="${st}" ${S}/>
<rect x="35" y="16" width="10" height="76" rx="3" fill="${st}" ${S}/>
<rect x="18" y="26" width="44" height="9" rx="4" fill="${st}" ${S}/>
<circle cx="40" cy="9" r="7" fill="none" stroke="${INK}" stroke-width="9"/>
<circle cx="40" cy="9" r="7" fill="none" stroke="${st}" stroke-width="4"/>
<path d="M38 20 L38 84" stroke="${hi}" stroke-width="2.5" stroke-linecap="round"/>
<path d="M22 29 L38 29" stroke="${hi}" stroke-width="2" stroke-linecap="round"/>
</g>`;
    },
  },
  {
    id: 'life_ring', label: 'life ring', plural: 'life rings', synonyms: ['lifebuoy', 'life buoy', 'life preserver', 'ring buoy', 'lifesaver'],
    category: 'item', colorable: false, w: 90, h: 90, place: ['ground', 'wall'],
    themes: ['harbor'],
    draw: () => `<g>
<circle cx="45" cy="45" r="41" fill="#ffffff" ${S}/>
<circle cx="45" cy="45" r="41" fill="none" ${S}/>
<circle cx="45" cy="45" r="21" fill="#9fd6ef" ${S}/>
<circle cx="45" cy="45" r="31" fill="none" stroke="${INK}" stroke-width="1.5" stroke-dasharray="1 5"/>
${[0, 90, 180, 270].map((a) => `<path d="${sector(45, 45, 20.5, 40.5, a - 22, a + 22)}" fill="#f7f3e3" ${S2}/>`).join('')}
${[45, 135, 225, 315].map((a) => `<path d="${sector(45, 45, 20.5, 40.5, a - 22, a + 22)}" fill="#e23b3b" ${S2}/>`).join('')}
<circle cx="45" cy="45" r="41" fill="none" ${S}/><circle cx="45" cy="45" r="20" fill="none" ${S}/>
</g>`,
  },
  {
    id: 'balloon', label: 'balloon', plural: 'balloons', synonyms: ['party balloon'],
    category: 'item', colorable: true, w: 90, h: 140, place: ['ground'],
    themes: ['market', 'street'],
    draw: (c) => {
      const b = (x, y) => `<path d="M${x} ${y + 24} Q${x - 24} ${y + 8} ${x - 20} ${y - 8} Q${x - 16} ${y - 28} ${x} ${y - 28} Q${x + 16} ${y - 28} ${x + 20} ${y - 8} Q${x + 24} ${y + 8} ${x} ${y + 24} Z" fill="${c.main}" ${S}/>
<path d="M${x + 6} ${y + 22} Q${x + 24} ${y + 10} ${x + 20} ${y - 8} Q${x + 18} ${y - 20} ${x + 12} ${y - 24} Q${x + 16} ${y - 6} ${x + 4} ${y + 12} Z" fill="${c.dark}"/>
<path d="M${x - 14} ${y - 10} Q${x - 13} ${y - 20} ${x - 6} ${y - 22}" fill="none" stroke="${c.light}" stroke-width="4" stroke-linecap="round"/>
<path d="M${x - 5} ${y + 29} L${x} ${y + 23} L${x + 5} ${y + 29} Z" fill="${c.dark}" ${S2}/>`;
      return `<g>
<path d="M22 70 Q40 100 45 118 M66 66 Q50 100 45 118 M45 51 Q42 85 45 118" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
${b(24, 44)}${b(66, 40)}${b(45, 24)}
<path d="M33 118 L57 118 L60 134 Q60 137 56 137 L34 137 Q30 137 30 134 Z" fill="${MAT.steel}" ${S}/>
<circle cx="45" cy="118" r="3" fill="${MAT.metal}" ${S2}/>
</g>`;
    },
  },
  {
    id: 'kite', label: 'kite', plural: 'kites', synonyms: ['paper kite'],
    category: 'item', colorable: true, w: 90, h: 130, place: ['sky'],
    themes: ['market', 'street', 'harbor'],
    draw: (c) => `<g>
<path d="M45 92 Q28 102 44 110 Q60 118 44 126" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
<path d="M36 104 L44 104 L40 110 Z M40 100 L40 108 L46 104 Z" fill="${c.dark}" ${S2}/>
<path d="M44 117 L52 117 L48 123 Z M48 113 L48 121 L54 117 Z" fill="${c.dark}" ${S2}/>
<path d="M45 4 L84 44 L45 92 L6 44 Z" fill="${c.main}" ${S}/>
<path d="M45 4 L84 44 L45 44 Z" fill="${c.light}"/>
<path d="M45 44 L84 44 L45 92 Z" fill="${c.dark}"/>
<path d="M45 4 L84 44 L45 92 L6 44 Z" fill="none" ${S}/>
<path d="M45 4 L45 92 M6 44 L84 44" fill="none" ${S2}/>
<circle cx="45" cy="44" r="3" fill="${MAT.paper}" ${S2}/>
</g>`,
  },
  {
    id: 'watermelon', label: 'watermelon', plural: 'watermelons', synonyms: ['melon'],
    category: 'food', colorable: false, w: 100, h: 80, place: ['ground', 'table'],
    themes: ['market', 'kim'],
    draw: () => `<g>
<path d="M4 24 L96 24 A46 46 0 0 1 4 24 Z" fill="#2f8f3f" ${S}/>
<path d="M18 62 L30 70 M46 70 L54 70 M70 70 L82 62" fill="none" stroke="#1f6b2c" stroke-width="3" stroke-linecap="round"/>
<path d="M9 24 L91 24 A41 41 0 0 1 9 24 Z" fill="#e7f1c9" ${S2}/>
<path d="M13 24 L87 24 A37 37 0 0 1 13 24 Z" fill="#e5484d"/>
<path d="M30 36 Q50 52 70 36" fill="none" stroke="#f47b80" stroke-width="3" stroke-linecap="round"/>
<ellipse cx="50" cy="24" rx="46" ry="5" fill="#f26a6f" ${S}/>
${[[28, 34], [44, 44], [60, 34], [74, 40], [36, 52], [54, 54], [20, 29]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="2.4" ry="4" transform="rotate(${x > 50 ? 20 : -20} ${x} ${y})" fill="${INK}"/>`).join('')}
</g>`,
  },
  {
    id: 'football', label: 'football', plural: 'footballs', synonyms: ['soccer ball', 'ball', 'soccer'],
    category: 'item', colorable: false, w: 76, h: 76, place: ['ground', 'tarp'],
    themes: ['street', 'camp', 'kim'],
    draw: () => {
      let seams = '', patches = '';
      for (let i = 0; i < 5; i++) {
        const a = ((i * 72 - 90) * Math.PI) / 180;
        seams += `M${f1(38 + 12 * Math.cos(a))} ${f1(38 + 12 * Math.sin(a))} L${f1(38 + 25 * Math.cos(a))} ${f1(38 + 25 * Math.sin(a))} `;
        const b = a + (36 * Math.PI) / 180;
        patches += `<path d="${pent(38 + 31 * Math.cos(b), 38 + 31 * Math.sin(b), 6.5, (i * 72 - 90 + 36 + 180))}" fill="#2b2f3a" ${S2}/>`;
      }
      return `<g>
<circle cx="38" cy="38" r="35" fill="#f6f6f2" ${S}/>
<path d="M38 73 A35 35 0 0 0 73 38 Q66 62 38 73 Z" fill="#d6d9e0"/>
<path d="${seams}" fill="none" ${S2}/>
${patches}
<path d="${pent(38, 38, 12)}" fill="#2b2f3a" ${S}/>
<circle cx="38" cy="38" r="35" fill="none" ${S}/>
<path d="M18 22 Q22 14 30 10" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
</g>`;
    },
  },
];
