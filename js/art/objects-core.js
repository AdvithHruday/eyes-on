// Reference objects — they set the quality bar and style for the whole library.
import { S, S2, MAT, INK } from './palette.js';

const skinOf = (r) => [MAT.skin1, MAT.skin2, MAT.skin3, MAT.skin4][Math.floor((r ?? 0.3) * 4) % 4];
const hairOf = (r) => [MAT.hair1, MAT.hair2, MAT.hair1, MAT.hair3][Math.floor(((r ?? 0.3) * 13) % 4)];

export const OBJECTS_CORE = [
  {
    id: 'man', label: 'man', plural: 'men', synonyms: ['guy', 'gentleman', 'male', 'boy'],
    category: 'person', colorable: true, colorPart: 'shirt',
    w: 60, h: 150, place: ['ground'],
    themes: ['market', 'street', 'harbor', 'airbase', 'camp'],
    draw: (c) => {
      const skin = skinOf(c.r), hair = hairOf(c.r);
      return `<g>
<ellipse cx="21" cy="146" rx="9" ry="4" fill="${INK}"/><ellipse cx="39" cy="146" rx="9" ry="4" fill="${INK}"/>
<path d="M17 92 L17 143 L28 143 L30 106 L32 143 L43 143 L43 92 Z" fill="#3b4459" ${S}/>
<rect x="6" y="57" width="11" height="38" rx="5.5" fill="${c.main}" ${S}/>
<rect x="43" y="57" width="11" height="38" rx="5.5" fill="${c.main}" ${S}/>
<circle cx="11.5" cy="98" r="5" fill="${skin}" ${S2}/><circle cx="48.5" cy="98" r="5" fill="${skin}" ${S2}/>
<path d="M14 64 Q14 51 30 51 Q46 51 46 64 L46 97 L14 97 Z" fill="${c.main}" ${S}/>
<path d="M16 66 L16 95 L22 95 L22 60 Q17 61 16 66 Z" fill="${c.dark}"/>
<path d="M24 52 L30 60 L36 52" fill="none" ${S2}/>
<rect x="25" y="41" width="10" height="11" fill="${skin}" ${S2}/>
<circle cx="30" cy="29" r="15" fill="${skin}" ${S}/>
<path d="M15 29 Q14 12 30 12 Q46 12 45 27 Q39 20 27 21 Q19 22 15 29 Z" fill="${hair}" ${S2}/>
<circle cx="25" cy="31" r="1.9" fill="${INK}"/><circle cx="35" cy="31" r="1.9" fill="${INK}"/>
<path d="M26 37 Q30 39.5 34 37" fill="none" ${S2}/>
</g>`;
    },
  },
  {
    id: 'woman', label: 'woman', plural: 'women', synonyms: ['lady', 'girl', 'female'],
    category: 'person', colorable: true, colorPart: 'dress',
    w: 64, h: 150, place: ['ground'],
    themes: ['market', 'street', 'harbor', 'airbase', 'camp'],
    draw: (c) => {
      const skin = skinOf(c.r), hair = hairOf((c.r ?? 0.5) + 0.37);
      return `<g>
<ellipse cx="24" cy="146" rx="8" ry="4" fill="${INK}"/><ellipse cx="40" cy="146" rx="8" ry="4" fill="${INK}"/>
<rect x="21" y="112" width="7" height="32" fill="${skin}" ${S2}/><rect x="36" y="112" width="7" height="32" fill="${skin}" ${S2}/>
<path d="M30 22 Q10 22 12 50 L12 70 L52 70 L52 50 Q54 22 34 22 Z" fill="${hair}" ${S}/>
<rect x="8" y="58" width="10" height="36" rx="5" fill="${skin}" ${S}/><rect x="46" y="58" width="10" height="36" rx="5" fill="${skin}" ${S}/>
<path d="M18 62 Q18 52 32 52 Q46 52 46 62 L48 84 L58 118 L6 118 L16 84 Z" fill="${c.main}" ${S}/>
<path d="M18 64 L16 84 L8 116 L20 116 L24 84 L24 56 Q19 57 18 64 Z" fill="${c.dark}"/>
<path d="M17 84 L47 84" fill="none" ${S2}/>
<rect x="27" y="42" width="10" height="11" fill="${skin}" ${S2}/>
<circle cx="32" cy="30" r="14.5" fill="${skin}" ${S}/>
<path d="M17 31 Q16 14 32 14 Q48 14 47 31 Q42 22 32 22 Q22 22 17 31 Z" fill="${hair}" ${S2}/>
<circle cx="27" cy="32" r="1.9" fill="${INK}"/><circle cx="37" cy="32" r="1.9" fill="${INK}"/>
<path d="M28 38 Q32 40.5 36 38" fill="none" ${S2}/>
</g>`;
    },
  },
  {
    id: 'car', label: 'car', plural: 'cars', synonyms: ['sedan', 'automobile', 'hatchback', 'taxi'],
    category: 'vehicle', colorable: true,
    w: 194, h: 100, place: ['ground'],
    themes: ['street', 'market', 'harbor', 'airbase'],
    draw: (c) => `<g>
<path d="M10 80 L10 60 Q10 51 20 49 L52 44 L70 21 Q74 16 82 16 L130 16 Q138 16 143 22 L163 44 L178 48 Q186 50 186 60 L186 80 Q186 84 182 84 L14 84 Q10 84 10 80 Z" fill="${c.main}" ${S}/>
<path d="M12 70 L184 70 L184 80 Q184 82 181 82 L15 82 Q12 82 12 80 Z" fill="${c.dark}"/>
<path d="M14 58 L182 58" fill="none" stroke="${c.light}" stroke-width="4" stroke-linecap="round"/>
<path d="M60 44 L76 24 L103 24 L103 44 Z" fill="${MAT.glass}" ${S}/>
<path d="M111 44 L111 24 L134 24 Q138 24 140 27 L154 44 Z" fill="${MAT.glass}" ${S}/>
<path d="M66 40 L78 26" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
<path d="M107 48 L107 78" fill="none" ${S2}/>
<rect x="116" y="52" width="12" height="4" rx="2" fill="${MAT.metalDark}"/>
<rect x="177" y="54" width="8" height="9" rx="2" fill="#ffe9a3" ${S2}/>
<rect x="10" y="55" width="7" height="9" rx="2" fill="#ff6b5b" ${S2}/>
<circle cx="50" cy="82" r="18" fill="${MAT.tire}" ${S}/><circle cx="50" cy="82" r="8" fill="${MAT.metal}" ${S2}/>
<circle cx="146" cy="82" r="18" fill="${MAT.tire}" ${S}/><circle cx="146" cy="82" r="8" fill="${MAT.metal}" ${S2}/>
</g>`,
  },
  {
    id: 'umbrella', label: 'umbrella', plural: 'umbrellas', synonyms: ['parasol', 'brolly', 'canopy'],
    category: 'item', colorable: true,
    w: 120, h: 150, place: ['ground'],
    themes: ['market', 'street', 'harbor'],
    draw: (c) => `<g>
<rect x="57" y="30" width="6" height="112" fill="${MAT.metalDark}" ${S2}/>
<ellipse cx="60" cy="144" rx="18" ry="5" fill="${MAT.steel}" ${S2}/>
<path d="M6 64 Q60 -6 114 64 Q104 55 95 64 Q86 55 78 64 Q69 55 60 64 Q51 55 42 64 Q34 55 25 64 Q16 55 6 64 Z" fill="${c.main}" ${S}/>
<path d="M60 9 Q47 30 42 64 Q51 55 60 64 Q69 55 78 64 Q73 30 60 9 Z" fill="${c.light}"/>
<path d="M60 9 Q30 25 25 64" fill="none" ${S2}/><path d="M60 9 Q90 25 95 64" fill="none" ${S2}/>
<path d="M60 9 Q47 30 42 64" fill="none" ${S2}/><path d="M60 9 Q73 30 78 64" fill="none" ${S2}/>
<circle cx="60" cy="8" r="4" fill="${MAT.metal}" ${S2}/>
</g>`,
  },
  {
    id: 'crate', label: 'crate', plural: 'crates', synonyms: ['box', 'wooden box', 'case', 'chest'],
    category: 'item', colorable: false, numbered: true,
    w: 100, h: 84, place: ['ground', 'table'],
    themes: ['market', 'harbor', 'airbase', 'camp', 'street'],
    draw: (c) => `<g>
<rect x="5" y="6" width="90" height="75" rx="3" fill="${MAT.wood}" ${S}/>
<rect x="5" y="6" width="90" height="12" fill="${MAT.woodDark}" ${S2}/>
<rect x="5" y="69" width="90" height="12" fill="${MAT.woodDark}" ${S2}/>
<path d="M5 31 L95 31 M5 56 L95 56" fill="none" stroke="${MAT.woodDark}" stroke-width="2"/>
<rect x="5" y="6" width="90" height="75" rx="3" fill="none" ${S}/>
<rect x="28" y="24" width="44" height="38" rx="3" fill="${MAT.paper}" ${S2}/>
<text x="50" y="53" font-family="Chakra Petch, Arial, sans-serif" font-weight="700" font-size="27" text-anchor="middle" fill="${INK}">${c.num ?? 7}</text>
</g>`,
  },
  {
    id: 'mug', label: 'mug', plural: 'mugs', synonyms: ['cup', 'coffee mug', 'tea cup', 'coffee cup'],
    category: 'item', colorable: true,
    w: 66, h: 60, place: ['table', 'tarp'],
    themes: ['safehouse', 'kim', 'camp'],
    draw: (c) => `<g>
<path d="M44 20 Q62 20 62 34 Q62 48 44 48" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>
<path d="M44 20 Q62 20 62 34 Q62 48 44 48" fill="none" stroke="${c.main}" stroke-width="5" stroke-linecap="round"/>
<path d="M6 10 L48 10 L46 52 Q46 57 40 57 L14 57 Q8 57 8 52 Z" fill="${c.main}" ${S}/>
<path d="M9 14 L18 14 L17 53 L12 53 Z" fill="${c.dark}"/>
<ellipse cx="27" cy="10" rx="21" ry="5" fill="${c.dark}" ${S}/>
<ellipse cx="27" cy="11" rx="16" ry="3" fill="#5a3a22"/>
<path d="M36 18 L36 46" stroke="${c.light}" stroke-width="4" stroke-linecap="round"/>
</g>`,
  },
  {
    id: 'dog', label: 'dog', plural: 'dogs', synonyms: ['puppy', 'pup', 'hound'],
    category: 'animal', colorable: false,
    w: 96, h: 76, place: ['ground'],
    themes: ['market', 'street', 'harbor', 'camp'],
    draw: (c) => {
      const fur = '#c98a4b', furD = '#9b6532';
      return `<g>
<path d="M14 30 Q4 22 8 12" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
<path d="M14 30 Q4 22 8 12" fill="none" stroke="${fur}" stroke-width="3" stroke-linecap="round"/>
<rect x="18" y="50" width="10" height="22" rx="4" fill="${furD}" ${S2}/><rect x="56" y="50" width="10" height="22" rx="4" fill="${furD}" ${S2}/>
<path d="M12 34 Q12 24 26 24 L62 24 Q74 24 74 36 L74 48 Q74 56 64 56 L22 56 Q12 56 12 46 Z" fill="${fur}" ${S}/>
<rect x="28" y="50" width="10" height="23" rx="4" fill="${fur}" ${S2}/><rect x="64" y="50" width="10" height="23" rx="4" fill="${fur}" ${S2}/>
<path d="M60 26 Q58 6 76 6 Q92 6 92 22 Q92 34 80 36 L66 36 Q60 34 60 26 Z" fill="${fur}" ${S}/>
<path d="M66 8 Q58 6 58 22 Q64 22 68 14 Z" fill="${furD}" ${S2}/>
<ellipse cx="91" cy="22" rx="4" ry="3.2" fill="${INK}"/>
<circle cx="78" cy="17" r="2.4" fill="${INK}"/>
<path d="M68 40 L76 40" stroke="#d23b3b" stroke-width="5" stroke-linecap="round"/>
</g>`;
    },
  },
  {
    id: 'jet', label: 'fighter jet', plural: 'fighter jets', synonyms: ['jet', 'fighter', 'plane', 'aircraft', 'warplane', 'airplane'],
    category: 'aircraft', colorable: false,
    w: 170, h: 70, place: ['sky', 'ground'],
    themes: ['airbase'],
    draw: (c) => `<g>
<path d="M58 38 L20 66 L40 66 L92 42 Z" fill="#7f8ea3" ${S}/>
<path d="M30 34 L10 12 L24 12 L52 32 Z" fill="#7f8ea3" ${S}/>
<path d="M8 40 L8 28 L44 30 L140 30 Q160 31 166 38 Q160 45 140 46 L44 46 Z" fill="#9aa8bb" ${S}/>
<path d="M44 46 L140 46 Q155 45 162 41 L44 41 Z" fill="#7f8ea3"/>
<path d="M104 30 Q118 18 136 28 L140 31 Z" fill="${MAT.glass}" ${S}/>
<path d="M58 32 L96 16 L110 16 L84 36 Z" fill="#7f8ea3" ${S}/>
<path d="M2 32 L8 36 L2 40 Z" fill="#ffb347" ${S2}/>
<circle cx="70" cy="38" r="4" fill="${MAT.gold}" ${S2}/>
</g>`,
  },
];
