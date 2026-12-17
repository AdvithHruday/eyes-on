// Objects A: military/vehicles/aircraft/boats/animals.
import { S, S2, MAT, INK } from './palette.js';

const wheel = (cx, cy, r) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${MAT.tire}" ${S}/><circle cx="${cx}" cy="${cy}" r="${(r * 0.45).toFixed(1)}" fill="${MAT.metal}" ${S2}/>`;
const tube = (d, col, w = 7) =>
  `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const NUMFONT = 'font-family="Chakra Petch, Arial, sans-serif" font-weight="700" text-anchor="middle"';

export const OBJECTS_A = [
  {
    id: 'soldier', label: 'soldier', plural: 'soldiers', synonyms: ['trooper', 'serviceman', 'infantryman'],
    category: 'person', colorable: false, w: 62, h: 152, place: ['ground'],
    themes: ['camp', 'airbase', 'harbor'],
    draw: (c) => `<g>
<ellipse cx="22" cy="148" rx="9" ry="4" fill="${INK}"/><ellipse cx="40" cy="148" rx="9" ry="4" fill="${INK}"/>
<path d="M54 112 L56 40" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M54 112 L56 40" fill="none" stroke="${MAT.steel}" stroke-width="4" stroke-linecap="round"/>
<path d="M18 94 L18 145 L30 145 L31 108 L33 145 L44 145 L44 94 Z" fill="${MAT.oliveDark}" ${S}/>
<rect x="6" y="58" width="11" height="40" rx="5.5" fill="${MAT.olive}" ${S}/>
<rect x="44" y="58" width="11" height="40" rx="5.5" fill="${MAT.olive}" ${S}/>
<circle cx="11.5" cy="100" r="5" fill="${MAT.skin2}" ${S2}/><circle cx="49.5" cy="100" r="5" fill="${MAT.skin2}" ${S2}/>
<path d="M14 66 Q14 53 31 53 Q48 53 48 66 L48 98 L14 98 Z" fill="${MAT.olive}" ${S}/>
<path d="M16 66 L16 96 L23 96 L23 59 Q17 60 16 66 Z" fill="${MAT.oliveDark}"/>
<rect x="14" y="90" width="34" height="7" fill="${MAT.woodDark}" ${S2}/>
<rect x="19" y="68" width="10" height="9" fill="${MAT.oliveDark}" ${S2}/><rect x="34" y="68" width="10" height="9" fill="${MAT.oliveDark}" ${S2}/>
<rect x="26" y="42" width="10" height="12" fill="${MAT.skin2}" ${S2}/>
<circle cx="31" cy="34" r="14" fill="${MAT.skin2}" ${S}/>
<circle cx="26" cy="37" r="1.9" fill="${INK}"/><circle cx="36" cy="37" r="1.9" fill="${INK}"/>
<path d="M27 43 Q31 45 35 43" fill="none" ${S2}/>
<path d="M14 36 Q12 8 31 8 Q50 8 48 36 L46 30 Q31 24 16 30 Z" fill="${MAT.olive}" ${S}/>
<path d="M18 22 Q22 12 31 12 Q27 18 26 24 Z" fill="${MAT.khaki}"/>
<path d="M15 30 Q31 24 47 30" fill="none" ${S2}/>
</g>`,
  },
  {
    id: 'truck', label: 'truck', plural: 'trucks', synonyms: ['lorry', 'pickup'],
    category: 'vehicle', colorable: true, w: 240, h: 140, place: ['ground'],
    themes: ['street', 'market', 'harbor', 'airbase', 'camp'],
    draw: (c) => `<g>
<rect x="6" y="96" width="226" height="14" rx="3" fill="${MAT.steel}" ${S2}/>
<path d="M6 20 Q6 14 12 14 L146 14 Q152 14 152 20 L152 100 L6 100 Z" fill="${c.main}" ${S}/>
<path d="M7 82 L151 82 L151 99 L7 99 Z" fill="${c.dark}"/>
<path d="M14 26 L144 26" fill="none" stroke="${c.light}" stroke-width="5" stroke-linecap="round"/>
<path d="M44 20 L44 80 M82 20 L82 80 M118 20 L118 80" fill="none" ${S2}/>
<path d="M6 20 Q6 14 12 14 L146 14 Q152 14 152 20 L152 100 L6 100 Z" fill="none" ${S}/>
<path d="M156 44 L186 44 Q194 44 199 52 L214 70 Q232 72 232 86 L232 100 L156 100 Z" fill="${c.main}" ${S}/>
<path d="M157 84 L231 84 L231 99 L157 99 Z" fill="${c.dark}"/>
<path d="M164 52 L185 52 Q190 52 193 57 L206 72 L164 72 Z" fill="${MAT.glass}" ${S}/>
<path d="M169 66 L178 55" stroke="#ffffff" stroke-width="4" stroke-linecap="round" opacity="0.7"/>
<path d="M176 76 L176 98" fill="none" ${S2}/><rect x="180" y="82" width="10" height="4" rx="2" fill="${MAT.metalDark}"/>
<rect x="222" y="76" width="9" height="10" rx="2" fill="#ffe9a3" ${S2}/>
<rect x="224" y="92" width="14" height="10" rx="3" fill="${MAT.metal}" ${S2}/>
<rect x="194" y="38" width="6" height="8" fill="${MAT.steel}" ${S2}/>
${wheel(46, 114, 22)}${wheel(108, 114, 22)}${wheel(196, 114, 22)}
</g>`,
  },
  {
    id: 'jeep', label: 'jeep', plural: 'jeeps', synonyms: ['humvee', 'military vehicle', 'army jeep'],
    category: 'vehicle', colorable: false, w: 172, h: 100, place: ['ground'],
    themes: ['camp', 'airbase'],
    draw: (c) => `<g>
<circle cx="16" cy="54" r="14" fill="${MAT.tire}" ${S}/><circle cx="16" cy="54" r="6" fill="${MAT.metalDark}" ${S2}/>
<rect x="30" y="26" width="16" height="24" rx="4" fill="${MAT.oliveDark}" ${S}/>
<path d="M24 80 L24 46 L100 46 L106 38 L152 40 Q166 42 166 56 L166 80 Z" fill="${MAT.olive}" ${S}/>
<path d="M25 66 L165 66 L165 79 L25 79 Z" fill="${MAT.oliveDark}"/>
<path d="M30 52 L96 52" fill="none" stroke="${MAT.khaki}" stroke-width="4" stroke-linecap="round"/>
<path d="M100 46 L108 20 L120 20 L116 46 Z" fill="${MAT.glass}" ${S}/>
<path d="M126 48 L126 64" fill="none" ${S2}/>
<path d="M134 52 L138 44 L142 52 L150 52 L144 57 L146 64 L138 59 L130 64 L132 57 L126 52 Z" fill="${MAT.paper}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>
<rect x="158" y="46" width="10" height="9" rx="2" fill="#ffe9a3" ${S2}/>
<path d="M164 60 L164 74 M159 60 L159 74" fill="none" ${S2}/>
<rect x="160" y="72" width="10" height="9" rx="3" fill="${MAT.steel}" ${S2}/>
${wheel(56, 80, 18)}${wheel(136, 80, 18)}
</g>`,
  },
  {
    id: 'motorbike', label: 'motorbike', plural: 'motorbikes', synonyms: ['motorcycle', 'scooter', 'motorcycle bike'],
    category: 'vehicle', colorable: true, w: 152, h: 100, place: ['ground'],
    themes: ['street', 'market', 'harbor'],
    draw: (c) => `<g>
<path d="M62 70 L16 72" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M62 70 L16 72" fill="none" stroke="${MAT.metal}" stroke-width="5" stroke-linecap="round"/>
${wheel(30, 74, 22)}${wheel(124, 74, 22)}
${tube('M124 74 L108 32', MAT.metal, 6)}
${tube('M108 32 L96 30', MAT.steel, 5)}
<rect x="52" y="48" width="44" height="26" rx="6" fill="${MAT.steel}" ${S}/>
<circle cx="74" cy="62" r="7" fill="${MAT.metalDark}" ${S2}/>
<path d="M28 74 L62 66" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M28 74 L62 66" fill="none" stroke="${MAT.steel}" stroke-width="4" stroke-linecap="round"/>
<path d="M30 40 Q30 34 40 34 L64 34 L66 46 L34 46 Q30 46 30 40 Z" fill="${MAT.tire}" ${S}/>
<path d="M10 34 Q24 30 38 38 L46 50 Q30 48 12 42 Z" fill="${c.main}" ${S}/>
<path d="M58 28 Q74 22 98 28 Q104 34 98 44 L62 46 Q54 38 58 28 Z" fill="${c.main}" ${S}/>
<path d="M62 30 Q74 27 90 30" fill="none" stroke="${c.light}" stroke-width="4" stroke-linecap="round"/>
<path d="M66 44 L96 44 L96 36 Q82 40 66 38 Z" fill="${c.dark}"/>
<path d="M104 46 Q110 28 118 36 L128 52 L120 66 Q112 60 104 46 Z" fill="${c.main}" ${S}/>
<path d="M104 46 Q106 56 114 64 L120 66 L124 58 Z" fill="${c.dark}"/>
<path d="M112 22 L102 24 M102 24 L98 18" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
<circle cx="116" cy="38" r="6" fill="#ffe9a3" ${S2}/>
</g>`,
  },
  {
    id: 'bicycle', label: 'bicycle', plural: 'bicycles', synonyms: ['bike', 'cycle', 'push bike'],
    category: 'vehicle', colorable: true, w: 142, h: 92, place: ['ground'],
    themes: ['street', 'market', 'harbor', 'camp'],
    draw: (c) => {
      const ring = (cx) => `<circle cx="${cx}" cy="62" r="25" fill="none" stroke="${INK}" stroke-width="8"/><circle cx="${cx}" cy="62" r="25" fill="none" stroke="${MAT.tire}" stroke-width="4.5"/>
<path d="M${cx - 22} 62 L${cx + 22} 62 M${cx} 40 L${cx} 84 M${cx - 15} 47 L${cx + 15} 77 M${cx - 15} 77 L${cx + 15} 47" fill="none" stroke="${MAT.metalDark}" stroke-width="1.5"/><circle cx="${cx}" cy="62" r="4" fill="${MAT.metal}" ${S2}/>`;
      return `<g>
${ring(28)}${ring(114)}
${tube('M28 62 L56 62', c.main, 7)}
${tube('M28 62 L52 28', c.main, 7)}
${tube('M56 62 L52 28', c.main, 7)}
${tube('M52 28 L98 26', c.main, 7)}
${tube('M56 62 L98 34', c.dark, 7)}
${tube('M98 24 L114 62', MAT.metal, 5)}
${tube('M98 24 L92 12', MAT.steel, 4)}
${tube('M84 12 L104 12', MAT.steel, 5)}
<path d="M40 22 Q50 18 62 22 L60 26 L42 26 Z" fill="${MAT.tire}" ${S}/>
<circle cx="56" cy="62" r="6" fill="${MAT.metal}" ${S2}/>
<rect x="60" y="66" width="12" height="5" rx="2" fill="${MAT.tire}" ${S2}/>
<circle cx="106" cy="22" r="0" fill="none"/>
</g>`;
    },
  },
  {
    id: 'bus', label: 'bus', plural: 'buses', synonyms: ['coach', 'minibus'],
    category: 'vehicle', colorable: true, numbered: true, w: 250, h: 130, place: ['ground'],
    themes: ['street'],
    draw: (c) => `<g>
<path d="M6 22 Q6 8 20 8 L222 8 Q244 8 244 30 L244 100 Q244 104 240 104 L10 104 Q6 104 6 100 Z" fill="${c.main}" ${S}/>
<path d="M7 80 L243 80 L243 100 Q243 103 240 103 L10 103 Q7 103 7 100 Z" fill="${c.dark}"/>
<path d="M12 74 L238 74" fill="none" stroke="${c.light}" stroke-width="4" stroke-linecap="round"/>
<rect x="176" y="11" width="62" height="22" rx="3" fill="#1c2236" ${S2}/>
<text x="207" y="29" ${NUMFONT} font-size="${(c.num ?? 12) >= 100 ? 20 : 24}" fill="#ffd45a">${c.num ?? 12}</text>
<rect x="14" y="38" width="30" height="30" rx="3" fill="${MAT.glass}" ${S2}/>
<rect x="49" y="38" width="30" height="30" rx="3" fill="${MAT.glass}" ${S2}/>
<rect x="84" y="38" width="30" height="30" rx="3" fill="${MAT.glass}" ${S2}/>
<rect x="119" y="38" width="30" height="30" rx="3" fill="${MAT.glass}" ${S2}/>
<rect x="154" y="38" width="24" height="30" rx="3" fill="${MAT.glass}" ${S2}/>
<path d="M184 38 L208 38 L208 100 L184 100 Z" fill="${MAT.glassDark}" ${S2}/><path d="M196 38 L196 100" fill="none" ${S2}/>
<path d="M214 38 L236 38 Q240 38 240 44 L240 72 L214 72 Z" fill="${MAT.glass}" ${S2}/>
<path d="M18 62 L28 42" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7"/>
<rect x="237" y="80" width="9" height="10" rx="2" fill="#ffe9a3" ${S2}/>
<rect x="4" y="82" width="6" height="9" rx="2" fill="#ff6b5b" ${S2}/>
<rect x="236" y="96" width="12" height="8" rx="2" fill="${MAT.metal}" ${S2}/>
${wheel(56, 106, 19)}${wheel(190, 106, 19)}
</g>`,
  },
  {
    id: 'forklift', label: 'forklift', plural: 'forklifts', synonyms: ['fork lift', 'lift truck'],
    category: 'vehicle', colorable: false, w: 142, h: 130, place: ['ground'],
    themes: ['harbor', 'airbase'],
    draw: (c) => {
      const Y = '#f2b705', YD = '#c18f00', K = '#23262f';
      return `<g>
<path d="M34 70 L38 18 M84 70 L80 18" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M34 70 L38 18 M84 70 L80 18" fill="none" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
<path d="M44 44 L46 70 L74 70 L74 44 Z" fill="${K}" ${S2}/>
<path d="M30 14 L90 14 L90 22 L30 22 Z" fill="${Y}" ${S}/>
<path d="M8 112 L8 78 Q8 70 16 70 L86 70 L104 84 L104 108 Q104 112 100 112 Z" fill="${Y}" ${S}/>
<path d="M9 98 L103 98 L103 111 L9 111 Z" fill="${YD}"/>
<path d="M10 76 L24 70 L24 110 L10 110 Z" fill="${K}" ${S2}/>
<path d="M12 98 L24 82 M12 108 L24 92" stroke="${Y}" stroke-width="3"/>
<path d="M62 70 L66 56 L72 56" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
<rect x="104" y="6" width="12" height="106" rx="3" fill="${MAT.steel}" ${S}/>
<rect x="118" y="14" width="8" height="98" rx="2" fill="${MAT.metalDark}" ${S2}/>
<rect x="108" y="82" width="12" height="22" rx="2" fill="${MAT.steel}" ${S2}/>
<path d="M112 100 L112 108 L138 108 L138 102 Z" fill="${MAT.metal}" ${S}/>
<path d="M118 40 L118 112" fill="none" stroke="${MAT.metal}" stroke-width="2"/>
${wheel(34, 112, 14)}${wheel(88, 106, 18)}
</g>`;
    },
  },
  {
    id: 'tank', label: 'tank', plural: 'tanks', synonyms: ['army tank', 'panzer', 'armoured vehicle'],
    category: 'vehicle', colorable: false, w: 222, h: 110, place: ['ground'],
    themes: ['camp'],
    draw: (c) => `<g>
<rect x="148" y="28" width="62" height="9" fill="${MAT.oliveDark}" ${S}/>
<rect x="204" y="25" width="12" height="15" rx="2" fill="${MAT.oliveDark}" ${S}/>
<path d="M18 66 L36 46 L168 46 L198 62 L200 70 L18 70 Z" fill="${MAT.olive}" ${S}/>
<path d="M60 46 L70 24 Q74 18 82 18 L134 18 Q142 18 146 26 L158 46 Z" fill="${MAT.olive}" ${S}/>
<path d="M62 44 L72 26 L84 26 L80 44 Z" fill="${MAT.oliveDark}"/>
<path d="M92 24 L130 24" fill="none" stroke="${MAT.khaki}" stroke-width="4" stroke-linecap="round"/>
<circle cx="112" cy="36" r="8" fill="${MAT.oliveDark}" ${S2}/>
<path d="M174 54 L182 54" fill="none" ${S2}/>
<rect x="10" y="62" width="200" height="42" rx="20" fill="${MAT.tire}" ${S}/>
<path d="M30 70 L190 70" fill="none" stroke="${MAT.steel}" stroke-width="2"/>
${[36, 66, 96, 126, 156, 186].map((x) => `<circle cx="${x}" cy="84" r="11" fill="${MAT.oliveDark}" ${S2}/><circle cx="${x}" cy="84" r="4" fill="${MAT.metal}" stroke="${INK}" stroke-width="1.5"/>`).join('')}
</g>`,
  },
  {
    id: 'helicopter', label: 'helicopter', plural: 'helicopters', synonyms: ['chopper', 'copter', 'heli'],
    category: 'aircraft', colorable: true, w: 200, h: 100, place: ['sky', 'ground'],
    themes: ['airbase', 'harbor', 'camp'],
    draw: (c) => `<g>
<path d="M66 82 L88 68 M150 82 L140 68" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M66 82 L88 68 M150 82 L140 68" fill="none" stroke="${MAT.steel}" stroke-width="4" stroke-linecap="round"/>
<path d="M52 86 L166 86 Q176 86 180 80" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M52 86 L166 86 Q176 86 180 80" fill="none" stroke="${MAT.steel}" stroke-width="4.5" stroke-linecap="round"/>
<path d="M70 44 L12 38 L12 50 L70 60 Z" fill="${c.main}" ${S}/>
<path d="M14 40 L6 14 L20 14 L28 40 Z" fill="${c.dark}" ${S}/>
<circle cx="8" cy="30" r="9" fill="${MAT.metal}" ${S2}/>
<path d="M60 56 Q60 28 100 28 L132 28 Q166 30 176 56 Q178 72 160 74 L76 74 Q60 72 60 56 Z" fill="${c.main}" ${S}/>
<path d="M62 62 Q70 70 90 70 L160 70 Q170 70 174 62 L174 74 L66 74 Z" fill="${c.dark}"/>
<path d="M76 38 Q96 30 120 32" fill="none" stroke="${c.light}" stroke-width="5" stroke-linecap="round"/>
<path d="M136 32 Q164 34 172 54 L134 54 Z" fill="${MAT.glass}" ${S}/>
<path d="M80 40 L122 40 L122 54 L80 54 Z" fill="${MAT.glass}" ${S2}/>
<path d="M126 40 L126 70" fill="none" ${S2}/>
<rect x="96" y="16" width="10" height="14" fill="${MAT.steel}" ${S2}/>
<rect x="18" y="8" width="168" height="8" rx="4" fill="${MAT.steel}" ${S}/>
<circle cx="101" cy="14" r="5" fill="${MAT.metal}" ${S2}/>
</g>`,
  },
  {
    id: 'hot_air_balloon', label: 'hot air balloon', plural: 'hot air balloons', synonyms: ['air balloon', 'hot-air balloon'],
    category: 'aircraft', colorable: true, w: 110, h: 150, place: ['sky'],
    themes: ['market', 'street', 'harbor', 'camp'],
    draw: (c) => `<g>
<path d="M38 94 L42 118 M72 94 L68 118 M55 94 L55 116" fill="none" ${S2}/>
<path d="M55 5 Q8 5 8 52 Q8 78 36 94 L74 94 Q102 78 102 52 Q102 5 55 5 Z" fill="${c.main}" ${S}/>
<path d="M55 5 Q32 18 32 52 Q32 78 42 94 L68 94 Q78 78 78 52 Q78 18 55 5 Z" fill="${c.light}"/>
<path d="M88 20 Q102 30 102 52 Q102 78 74 94 L68 94 Q92 74 92 52 Q92 34 88 20 Z" fill="${c.dark}"/>
<path d="M55 5 Q32 18 32 52 Q32 78 42 94 M55 5 Q78 18 78 52 Q78 78 68 94" fill="none" ${S2}/>
<path d="M14 70 Q55 82 96 70" fill="none" ${S2}/>
<path d="M55 5 Q8 5 8 52 Q8 78 36 94 L74 94 Q102 78 102 52 Q102 5 55 5 Z" fill="none" ${S}/>
<rect x="36" y="92" width="38" height="6" rx="2" fill="${MAT.steel}" ${S2}/>
<rect x="38" y="116" width="34" height="28" rx="3" fill="${MAT.wood}" ${S}/>
<path d="M38 124 L72 124 M38 134 L72 134" fill="none" stroke="${MAT.woodDark}" stroke-width="2"/>
<rect x="38" y="116" width="34" height="6" fill="${MAT.woodDark}" ${S2}/>
<path d="M50 112 L55 104 L60 112 Z" fill="#ff9f43" ${S2}/>
</g>`,
  },
  {
    id: 'drone', label: 'drone', plural: 'drones', synonyms: ['quadcopter', 'uav'],
    category: 'aircraft', colorable: false, w: 112, h: 66, place: ['sky'],
    themes: ['airbase', 'camp', 'street'],
    draw: (c) => `<g>
<path d="M46 40 L40 56 M66 40 L72 56" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M46 40 L40 56 M66 40 L72 56" fill="none" stroke="${MAT.steel}" stroke-width="3" stroke-linecap="round"/>
<path d="M44 26 L14 20 M68 26 L98 20" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M44 26 L14 20 M68 26 L98 20" fill="none" stroke="#3a404e" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="14" cy="14" rx="13" ry="4" fill="${MAT.metal}" ${S2}/><rect x="10" y="14" width="8" height="8" rx="2" fill="${MAT.steel}" ${S2}/>
<ellipse cx="98" cy="14" rx="13" ry="4" fill="${MAT.metal}" ${S2}/><rect x="94" y="14" width="8" height="8" rx="2" fill="${MAT.steel}" ${S2}/>
<path d="M44 34 L22 42 M68 34 L90 42" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><path d="M44 34 L22 42 M68 34 L90 42" fill="none" stroke="#4a5060" stroke-width="5" stroke-linecap="round"/>
<ellipse cx="22" cy="36" rx="14" ry="4.5" fill="${MAT.metal}" ${S2}/><rect x="18" y="37" width="8" height="8" rx="2" fill="${MAT.steel}" ${S2}/>
<ellipse cx="90" cy="36" rx="14" ry="4.5" fill="${MAT.metal}" ${S2}/><rect x="86" y="37" width="8" height="8" rx="2" fill="${MAT.steel}" ${S2}/>
<rect x="38" y="22" width="36" height="20" rx="8" fill="#4a5060" ${S}/>
<path d="M44 26 L68 26" fill="none" stroke="#7d8796" stroke-width="3" stroke-linecap="round"/>
<circle cx="56" cy="46" r="7" fill="${MAT.tire}" ${S}/><circle cx="58" cy="47" r="3" fill="${MAT.glass}" stroke="${INK}" stroke-width="1.5"/>
<circle cx="45" cy="34" r="2" fill="#ff4d4d"/><circle cx="67" cy="34" r="2" fill="#4dff88"/>
</g>`,
  },
  {
    id: 'parachute', label: 'parachute', plural: 'parachutes', synonyms: ['chute', 'paratrooper', 'parachutist'],
    category: 'aircraft', colorable: true, w: 110, h: 150, place: ['sky'],
    themes: ['airbase', 'camp'],
    draw: (c) => `<g>
<path d="M6 62 L52 104 M31 62 L53 104 M56 62 L55 104 M81 62 L57 104 M105 62 L58 104" fill="none" ${S2}/>
<path d="M6 62 Q6 6 55 6 Q104 6 104 62 Q94 50 80 62 Q67 50 55 62 Q43 50 31 62 Q18 50 6 62 Z" fill="${c.main}" ${S}/>
<path d="M55 6 Q38 14 36 56 Q45 50 55 62 Q65 50 74 56 Q72 14 55 6 Z" fill="${c.light}"/>
<path d="M82 9 Q94 20 94 52 Q99 50 104 62 Q104 24 82 9 Z" fill="${c.dark}"/>
<path d="M55 6 Q38 14 36 56 M55 6 Q72 14 74 56" fill="none" ${S2}/>
<path d="M6 62 Q6 6 55 6 Q104 6 104 62 Q94 50 80 62 Q67 50 55 62 Q43 50 31 62 Q18 50 6 62 Z" fill="none" ${S}/>
<path d="M44 124 L36 106 M66 124 L74 106" fill="none" ${S2}/>
<rect x="46" y="124" width="7" height="20" rx="3" fill="${MAT.oliveDark}" ${S2}/><rect x="57" y="124" width="7" height="20" rx="3" fill="${MAT.oliveDark}" ${S2}/>
<rect x="43" y="108" width="24" height="20" rx="7" fill="${MAT.khaki}" ${S}/>
<circle cx="55" cy="102" r="7.5" fill="${MAT.skin2}" ${S2}/>
<path d="M47 102 Q47 94 55 94 Q63 94 63 102 Q55 99 47 102 Z" fill="${MAT.olive}" ${S2}/>
<path d="M44 114 L36 106 M66 114 L74 106" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M44 114 L36 106 M66 114 L74 106" fill="none" stroke="${MAT.khaki}" stroke-width="2" stroke-linecap="round"/>
</g>`,
  },
  {
    id: 'boat', label: 'boat', plural: 'boats', synonyms: ['rowboat', 'dinghy', 'rowing boat', 'small boat'],
    category: 'boat', colorable: true, w: 140, h: 62, place: ['water'],
    themes: ['harbor'],
    draw: (c) => `<g>
<path d="M16 4 L96 36" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M16 4 L96 36" fill="none" stroke="${MAT.woodLight}" stroke-width="3.5" stroke-linecap="round"/>
<ellipse cx="14" cy="5" rx="9" ry="4" transform="rotate(25 14 5)" fill="${MAT.wood}" ${S2}/>
<path d="M6 24 L134 24 Q128 54 100 58 L40 58 Q14 54 6 24 Z" fill="${c.main}" ${S}/>
<path d="M16 46 Q22 52 40 55 L100 55 Q118 52 124 46 Q80 52 16 46 Z" fill="${c.dark}"/>
<path d="M14 34 Q70 40 126 34" fill="none" stroke="${c.light}" stroke-width="4" stroke-linecap="round"/>
<rect x="4" y="19" width="132" height="8" rx="4" fill="${MAT.woodLight}" ${S}/>
<circle cx="70" cy="24" r="4" fill="${MAT.metalDark}" ${S2}/>
</g>`,
  },
  {
    id: 'ship', label: 'ship', plural: 'ships', synonyms: ['vessel', 'freighter', 'cargo ship', 'warship'],
    category: 'boat', colorable: false, numbered: true, w: 262, h: 130, place: ['water'],
    themes: ['harbor'],
    draw: (c) => `<g>
<path d="M110 28 L110 6 M96 10 L124 10" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/><path d="M110 28 L110 6 M96 10 L124 10" fill="none" stroke="${MAT.metal}" stroke-width="2" stroke-linecap="round"/>
<path d="M66 50 L66 30 L86 30 L86 50 Z" fill="#4a5262" ${S}/><rect x="64" y="26" width="24" height="6" fill="${INK}"/>
<path d="M60 76 L60 48 L150 48 L150 76 Z" fill="#c9d0db" ${S}/>
<path d="M60 62 L150 62" fill="none" ${S2}/>
<rect x="68" y="54" width="10" height="6" fill="${MAT.glass}" ${S2}/><rect x="84" y="54" width="10" height="6" fill="${MAT.glass}" ${S2}/><rect x="120" y="54" width="10" height="6" fill="${MAT.glass}" ${S2}/><rect x="136" y="54" width="10" height="6" fill="${MAT.glass}" ${S2}/>
<path d="M90 48 L90 30 L134 30 L134 48 Z" fill="#c9d0db" ${S}/>
<rect x="95" y="35" width="34" height="7" fill="${MAT.glass}" ${S2}/>
<path d="M164 76 L164 64 Q180 56 196 64 L196 76 Z" fill="#9aa5b5" ${S}/>
<rect x="190" y="62" width="34" height="5" fill="#7d8796" ${S}/>
<path d="M10 76 L238 76 L258 62 L242 118 Q240 126 232 126 L24 126 Q14 126 12 118 Z" fill="#9aa5b5" ${S}/>
<path d="M11 94 L246 94 L242 118 Q240 126 232 126 L24 126 Q14 126 12 118 Z" fill="${MAT.steel}"/>
<path d="M10 76 L238 76 L258 62 L242 118 Q240 126 232 126 L24 126 Q14 126 12 118 Z" fill="none" ${S}/>
<path d="M12 94 L246 94" fill="none" ${S2}/>
${[28, 46, 64, 82, 100, 118, 136, 154].map((x) => `<circle cx="${x}" cy="85" r="3" fill="${MAT.glass}" stroke="${INK}" stroke-width="1.5"/>`).join('')}
<text x="190" y="120" ${NUMFONT} font-size="26" fill="#ffffff">${c.num ?? 12}</text>
</g>`,
  },
  {
    id: 'sailboat', label: 'sailboat', plural: 'sailboats', synonyms: ['yacht', 'sail', 'sailing boat'],
    category: 'boat', colorable: true, w: 132, h: 150, place: ['water'],
    themes: ['harbor'],
    draw: (c) => `<g>
<path d="M66 14 L66 120 L14 120 Z" fill="${c.main}" ${S}/>
<path d="M66 14 L66 120 L40 120 Z" fill="${c.light}"/>
<path d="M66 14 L14 120" fill="none" ${S2}/>
<path d="M66 24 L66 120 L118 120 Z" fill="${c.main}" ${S}/>
<path d="M66 24 L66 120 L118 120 Z" fill="${c.dark}"/>
<path d="M66 24 L118 120 L66 120 Z" fill="none" ${S}/>
<rect x="62" y="6" width="8" height="122" rx="3" fill="${MAT.woodLight}" ${S}/>
<path d="M70 6 L84 10 L70 14 Z" fill="${MAT.paper}" ${S2}/>
<path d="M8 128 L124 128 Q116 148 94 148 L38 148 Q18 146 8 128 Z" fill="${MAT.wood}" ${S}/>
<path d="M14 136 Q70 140 118 136 L112 142 Q70 146 20 142 Z" fill="${MAT.woodDark}"/>
<rect x="4" y="124" width="124" height="7" rx="3" fill="${MAT.woodLight}" ${S}/>
</g>`,
  },
  {
    id: 'cat', label: 'cat', plural: 'cats', synonyms: ['kitten', 'kitty'],
    category: 'animal', colorable: false, w: 84, h: 74, place: ['ground'],
    themes: ['market', 'street', 'safehouse'],
    draw: (c) => {
      const f = '#8b94a3', fd = '#66707f', fl = '#dfe3e8';
      return `<g>
<path d="M18 68 Q2 66 4 50 Q6 40 14 44" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M18 68 Q2 66 4 50 Q6 40 14 44" fill="none" stroke="${f}" stroke-width="6" stroke-linecap="round"/>
<path d="M12 70 Q8 44 28 34 L50 30 Q62 36 64 50 L66 70 Q66 72 62 72 L16 72 Q12 72 12 70 Z" fill="${f}" ${S}/>
<ellipse cx="30" cy="56" rx="17" ry="15" fill="${f}" ${S2}/>
<path d="M18 48 L26 50 M17 56 L26 57 M20 63 L28 62" fill="none" stroke="${fd}" stroke-width="3" stroke-linecap="round"/>
<rect x="50" y="46" width="13" height="26" rx="6" fill="${fl}" ${S2}/>
<ellipse cx="45" cy="71" rx="9" ry="3.5" fill="${fl}" ${S2}/>
<path d="M44 14 L47 0 L58 10 M60 10 L70 0 L73 15" fill="${f}" ${S}/>
<path d="M48 11 L49 6 L54 10 Z M64 10 L69 6 L70 12 Z" fill="#f2a0a8"/>
<circle cx="59" cy="25" r="15" fill="${f}" ${S}/>
<path d="M54 12 L54 18 M59 11 L59 17 M64 12 L64 18" fill="none" stroke="${fd}" stroke-width="2.5" stroke-linecap="round"/>
<ellipse cx="52" cy="25" rx="3" ry="3.6" fill="#d8e86a" ${S2}/><ellipse cx="66" cy="25" rx="3" ry="3.6" fill="#d8e86a" ${S2}/>
<rect x="51" y="22" width="2" height="6" rx="1" fill="${INK}"/><rect x="65" y="22" width="2" height="6" rx="1" fill="${INK}"/>
<path d="M56.5 31 L61.5 31 L59 34 Z" fill="#f2a0a8" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>
<path d="M59 34 L59 36 M55 37 Q59 39 63 37" fill="none" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
<path d="M44 30 L36 28 M44 33 L36 35 M74 30 L82 28 M74 33 L82 35" fill="none" stroke="${INK}" stroke-width="1.3" stroke-linecap="round"/>
</g>`;
    },
  },
  {
    id: 'bird', label: 'bird', plural: 'birds', synonyms: ['pigeon', 'dove', 'sparrow'],
    category: 'animal', colorable: false, w: 72, h: 62, place: ['sky', 'ground'],
    themes: ['market', 'street', 'airbase', 'camp'],
    draw: (c) => {
      const g = '#9aa3b2', gd = '#6c7585', gl = '#c9ced8';
      return `<g>
<path d="M32 46 L30 58 M42 46 L44 58" fill="none" stroke="#d2707a" stroke-width="3" stroke-linecap="round"/>
<path d="M26 58 L36 58 M40 58 L50 58" fill="none" stroke="#d2707a" stroke-width="3" stroke-linecap="round"/>
<path d="M18 32 L2 40 L6 28 L18 24 Z" fill="${gd}" ${S}/>
<ellipse cx="36" cy="34" rx="23" ry="15" fill="${g}" ${S}/>
<path d="M22 38 Q36 52 54 38 Q50 48 36 49 Q26 48 22 38 Z" fill="${gl}"/>
<path d="M12 30 Q28 22 44 34 Q36 44 20 42 Q14 38 12 30 Z" fill="${gd}" ${S2}/>
<circle cx="53" cy="19" r="10" fill="${g}" ${S}/>
<path d="M46 26 Q53 32 60 26 Q58 30 53 31 Q48 30 46 26 Z" fill="#4fa597"/>
<path d="M61 17 L70 21 L61 24 Z" fill="${MAT.khaki}" ${S2}/>
<circle cx="55" cy="17" r="3" fill="#f2a03a" stroke="${INK}" stroke-width="1.5"/><circle cx="55.5" cy="17" r="1.2" fill="${INK}"/>
</g>`;
    },
  },
  {
    id: 'seagull', label: 'seagull', plural: 'seagulls', synonyms: ['gull', 'sea gull'],
    category: 'animal', colorable: false, w: 92, h: 62, place: ['sky', 'ground'],
    themes: ['harbor'],
    draw: (c) => `<g>
<path d="M44 46 L42 58 M54 46 L56 58 M36 58 L46 58 M52 58 L62 58" fill="none" stroke="#f08a2b" stroke-width="3" stroke-linecap="round"/>
<path d="M22 30 L2 24 L3 38 L22 38 Z" fill="${MAT.paper}" ${S}/>
<ellipse cx="46" cy="34" rx="28" ry="15" fill="${MAT.paper}" ${S}/>
<path d="M14 28 Q36 20 58 32 Q48 44 28 42 Q16 38 14 28 Z" fill="#a9b3c1" ${S2}/>
<path d="M14 28 Q8 30 6 36 Q16 38 24 34 Z" fill="${MAT.tire}" ${S2}/>
<circle cx="72" cy="19" r="10" fill="${MAT.paper}" ${S}/>
<path d="M80 16 L91 19 Q92 22 90 24 L80 24 Z" fill="#f4c430" ${S2}/>
<circle cx="86" cy="22" r="1.8" fill="#d33a2c"/>
<circle cx="74" cy="17" r="2.2" fill="${INK}"/>
</g>`,
  },
  {
    id: 'chicken', label: 'chicken', plural: 'chickens', synonyms: ['hen', 'rooster', 'cock'],
    category: 'animal', colorable: false, w: 80, h: 80, place: ['ground'],
    themes: ['market', 'camp'],
    draw: (c) => {
      const b = '#b7692f', bd = '#80441c';
      return `<g>
<path d="M32 66 L32 77 M46 66 L46 77 M26 77 L38 77 M42 77 L54 77" fill="none" stroke="#e8a92e" stroke-width="3.5" stroke-linecap="round"/>
<path d="M14 44 Q0 30 6 8 Q16 18 18 28 Q18 14 28 6 Q26 20 26 32 Z" fill="${bd}" ${S}/>
<path d="M10 48 Q8 26 28 24 Q44 24 56 34 L62 46 Q60 68 36 68 Q14 66 10 48 Z" fill="${b}" ${S}/>
<path d="M18 42 Q34 32 50 46 Q44 60 28 58 Q18 54 18 42 Z" fill="${bd}" ${S2}/>
<path d="M26 44 Q34 40 42 46" fill="none" stroke="${b}" stroke-width="2.5" stroke-linecap="round"/>
<circle cx="60" cy="26" r="11" fill="${b}" ${S}/>
<path d="M52 20 Q52 8 57 13 Q60 4 64 13 Q70 8 68 20 Z" fill="#d93a3a" ${S2}/>
<path d="M70 23 L78 27 L70 31 Z" fill="#f2a03a" ${S2}/>
<ellipse cx="68" cy="36" rx="4" ry="6" fill="#d93a3a" ${S2}/>
<circle cx="63" cy="24" r="2.4" fill="${INK}"/>
</g>`;
    },
  },
  {
    id: 'goat', label: 'goat', plural: 'goats', synonyms: ['billy goat', 'kid goat'],
    category: 'animal', colorable: false, w: 102, h: 88, place: ['ground'],
    themes: ['market', 'camp'],
    draw: (c) => {
      const f = '#f0ece0', fd = '#cfc8b4', hn = '#c9b98f', hf = '#3a3a40';
      return `<g>
<path d="M16 34 L5 22 L14 20 Z" fill="${f}" ${S2}/>
<rect x="56" y="52" width="11" height="26" rx="4" fill="${fd}" ${S2}/><rect x="22" y="52" width="11" height="26" rx="4" fill="${fd}" ${S2}/>
<rect x="56" y="76" width="11" height="8" rx="2" fill="${hf}" ${S2}/><rect x="22" y="76" width="11" height="8" rx="2" fill="${hf}" ${S2}/>
<rect x="14" y="26" width="64" height="32" rx="13" fill="${f}" ${S}/>
<path d="M20 48 Q46 56 74 48 L74 52 Q46 60 20 52 Z" fill="${fd}"/>
<rect x="46" y="52" width="11" height="26" rx="4" fill="${f}" ${S2}/><rect x="12" y="52" width="11" height="26" rx="4" fill="${f}" ${S2}/>
<rect x="46" y="76" width="11" height="8" rx="2" fill="${hf}" ${S2}/><rect x="12" y="76" width="11" height="8" rx="2" fill="${hf}" ${S2}/>
<path d="M66 30 Q70 12 80 8 Q90 4 96 14 Q98 24 92 30 L88 34 Q84 42 76 46 L64 46 Z" fill="${f}" ${S}/>
<path d="M82 8 Q76 -2 64 2" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M82 8 Q76 -2 64 2" fill="none" stroke="${hn}" stroke-width="4" stroke-linecap="round"/>
<ellipse cx="74" cy="17" rx="9" ry="4" transform="rotate(-15 74 17)" fill="${fd}" ${S2}/>
<path d="M88 34 L84 48 L94 36 Z" fill="${fd}" ${S2}/>
<circle cx="86" cy="16" r="2.2" fill="${INK}"/>
<ellipse cx="96" cy="21" rx="2.2" ry="1.8" fill="${INK}"/>
</g>`;
    },
  },
  {
    id: 'cow', label: 'cow', plural: 'cows', synonyms: ['bull', 'cattle', 'ox'],
    category: 'animal', colorable: false, w: 132, h: 94, place: ['ground'],
    themes: ['market', 'camp'],
    draw: (c) => {
      const w = '#f3f1ea', k = '#2b2f3a', pk = '#f4a9a8';
      return `<g>
<path d="M16 30 Q6 40 8 62" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><path d="M16 30 Q6 40 8 62" fill="none" stroke="${w}" stroke-width="2.5" stroke-linecap="round"/>
<ellipse cx="8" cy="66" rx="4.5" ry="7" fill="${k}" ${S2}/>
<rect x="84" y="56" width="13" height="28" rx="4" fill="#d9d6cc" ${S2}/><rect x="28" y="56" width="13" height="28" rx="4" fill="#d9d6cc" ${S2}/>
<rect x="84" y="82" width="13" height="8" rx="2" fill="${k}" ${S2}/><rect x="28" y="82" width="13" height="8" rx="2" fill="${k}" ${S2}/>
<path d="M44 62 Q50 74 56 62 Z" fill="${pk}" ${S2}/>
<rect x="16" y="22" width="84" height="42" rx="16" fill="${w}" ${S}/>
<path d="M26 24 Q42 22 52 30 Q54 44 40 48 Q26 46 24 34 Z" fill="${k}"/>
<path d="M68 52 Q74 40 90 44 Q98 50 94 62 L72 62 Z" fill="${k}"/>
<path d="M60 24 Q70 22 78 26 Q76 34 66 34 Z" fill="${k}"/>
<rect x="16" y="22" width="84" height="42" rx="16" fill="none" ${S}/>
<rect x="72" y="56" width="13" height="28" rx="4" fill="${w}" ${S2}/><rect x="16" y="56" width="13" height="28" rx="4" fill="${w}" ${S2}/>
<rect x="72" y="82" width="13" height="8" rx="2" fill="${k}" ${S2}/><rect x="16" y="82" width="13" height="8" rx="2" fill="${k}" ${S2}/>
<path d="M96 28 L110 18 Q126 18 128 36 L126 52 Q122 60 112 60 L102 58 Q94 54 94 44 Z" fill="${w}" ${S}/>
<path d="M100 22 Q100 8 108 6 Q106 14 108 20 Z" fill="#e8dcc0" ${S2}/>
<ellipse cx="98" cy="30" rx="8" ry="4" transform="rotate(25 98 30)" fill="${k}" ${S2}/>
<path d="M104 24 Q114 20 120 26 Q116 34 108 34 Z" fill="${k}"/>
<ellipse cx="119" cy="50" rx="10" ry="8" fill="${pk}" ${S2}/>
<circle cx="116" cy="50" r="1.8" fill="${INK}"/><circle cx="123" cy="50" r="1.8" fill="${INK}"/>
<circle cx="113" cy="32" r="2.4" fill="${w}" stroke="${INK}" stroke-width="1.5"/>
</g>`;
    },
  },
];
