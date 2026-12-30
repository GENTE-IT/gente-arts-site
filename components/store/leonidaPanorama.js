// Panorama de Leonida para el abanico de GTA VI: un solo paisaje (mañana → noche)
// que se reparte en seis tarjetas. Se sustituirá por ilustraciones propias.
// Es SVG generado aquí mismo, sin datos externos.
const C = { midnight: "#08121A", asfalto: "#1B2A33", deep: "#005E73", glitch: "#0C9397", mint: "#93D2BC", west: "#FFCCA7", vice: "#FDA8A1", sunset: "#FA7959", street: "#E94E5E", paper: "#FFFDF8" };
const W = 1800, H = 400, HZ = 250; // ancho total, alto y línea del horizonte

// Palmera: tronco curvo y penacho de hojas.
const palm = (x, y, h, lean, color) => {
  const tx = x + lean, ty = y - h;
  const trunk = `<path d="M${x - 5} ${y} Q${x + lean * .4} ${y - h * .55} ${tx - 2} ${ty} L${tx + 3} ${ty} Q${x + lean * .4 + 7} ${y - h * .55} ${x + 5} ${y} Z" fill="${color}"/>`;
  const leaves = [[-62, 1], [-30, .9], [5, 1], [38, .85], [70, 1], [150, .8], [190, .9], [-150, .7]].map(([a, k]) => {
    const r = 46 * k, rad = a * Math.PI / 180;
    const ex = tx + Math.cos(rad) * r, ey = ty + Math.sin(rad) * r * .55 + r * .35;
    const cx = tx + Math.cos(rad) * r * .5, cy = ty - 14 + Math.sin(rad) * r * .2;
    return `<path d="M${tx} ${ty} Q${cx} ${cy - 6} ${ex} ${ey} Q${cx + 4} ${cy + 6} ${tx} ${ty + 4} Z" fill="${color}"/>`;
  }).join("");
  return trunk + leaves;
};
const birds = (x, y, color) => [[0, 0, 1], [20, -9, .8], [38, 3, .7], [56, -6, .6]].map(([dx, dy, k]) => `<path d="M${x + dx} ${y + dy} q${5 * k} ${-5 * k} ${10 * k} 0 q${5 * k} ${-5 * k} ${10 * k} 0" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/>`).join("");

// Rascacielos de Vice City: más ventanas encendidas cuanto más de noche.
const skyline = () => {
  const towers = [[640, 196, 34], [676, 168, 28], [706, 214, 30], [740, 132, 36], [780, 178, 26], [808, 110, 40], [852, 160, 30], [886, 196, 26], [916, 124, 34], [954, 176, 30], [988, 100, 38], [1030, 150, 32], [1066, 186, 28], [1098, 140, 34], [1136, 196, 30], [1170, 212, 24]];
  return towers.map(([x, top, w], i) => {
    const wins = [];
    const lit = .25 + (x - 640) / 560 * .5;
    for (let yy = top + 10; yy < HZ + 20; yy += 12) for (let xx = x + 5; xx < x + w - 5; xx += 9) if (((xx * 13 + yy * 7 + i * 5) % 100) / 100 < lit) wins.push(`<rect x="${xx}" y="${yy}" width="4" height="5" fill="${(xx + yy) % 3 ? C.west : C.mint}"/>`);
    const antenna = i % 4 === 1 ? `<rect x="${x + w / 2 - 1}" y="${top - 18}" width="2" height="18" fill="${C.midnight}"/>` : "";
    return `<rect x="${x}" y="${top}" width="${w}" height="${HZ + 30 - top}" fill="${i % 2 ? C.asfalto : C.midnight}"/>${antenna}${wins.join("")}`;
  }).join("");
};

const scene = () => `
  <defs>
    <linearGradient id="lp-sky" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${C.mint}"/><stop offset=".17" stop-color="${C.west}"/><stop offset=".38" stop-color="${C.sunset}"/>
      <stop offset=".55" stop-color="${C.street}"/><stop offset=".72" stop-color="${C.deep}"/><stop offset="1" stop-color="${C.midnight}"/>
    </linearGradient>
    <linearGradient id="lp-skyFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.midnight}" stop-opacity=".18"/><stop offset="1" stop-color="${C.midnight}" stop-opacity="0"/></linearGradient>
    <linearGradient id="lp-sea" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.glitch}"/><stop offset=".5" stop-color="${C.deep}"/><stop offset="1" stop-color="${C.midnight}"/></linearGradient>
    <linearGradient id="lp-sun" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.west}"/><stop offset="1" stop-color="${C.vice}"/></linearGradient>
    <pattern id="lp-dots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="4.5" cy="4.5" r="2" fill="#fff"/></pattern>
    <linearGradient id="lp-dotFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <mask id="lp-dotMask"><rect width="${W}" height="${H}" fill="url(#lp-dotFade)"/></mask>
    <clipPath id="lp-aboveSea"><rect width="${W}" height="${HZ}"/></clipPath>
  </defs>

  <!-- Cielo continuo: de la mañana (izquierda) a la noche (derecha) -->
  <rect width="${W}" height="${H}" fill="url(#lp-sky)"/>
  <rect width="${W}" height="${HZ}" fill="url(#lp-skyFade)"/>
  <rect width="${W}" height="${H}" fill="url(#lp-dots)" mask="url(#lp-dotMask)" opacity=".35"/>

  <!-- Estrellas y luna en la parte de noche -->
  ${Array.from({ length: 46 }, (_, i) => { const x = 1300 + (i * 97) % 500, y = 20 + (i * 53) % 170; return `<circle cx="${x}" cy="${y}" r="${i % 5 ? 1.2 : 2}" fill="${C.paper}" opacity="${.35 + (x - 1300) / 900}"/>`; }).join("")}
  <circle cx="1690" cy="92" r="30" fill="${C.west}"/><circle cx="1703" cy="84" r="27" fill="${C.midnight}" opacity=".92"/>

  <!-- El sol se pone justo entre la segunda y la tercera tarjeta -->
  <g clip-path="url(#lp-aboveSea)">
    <circle cx="600" cy="${HZ}" r="112" fill="url(#lp-sun)"/>
    ${[0, 1, 2, 3, 4].map(i => `<rect x="480" y="${HZ - 62 + i * 13}" width="240" height="${2 + i * 2}" fill="${C.sunset}"/>`).join("")}
  </g>

  <!-- Mar continuo -->
  <rect y="${HZ}" width="${W}" height="${H - HZ}" fill="url(#lp-sea)"/>
  ${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${600 - 70 + i * 6 - i * i * 2}" y="${HZ + 10 + i * 13}" width="${140 - i * 12 + i * i * 4}" height="3" rx="1.5" fill="${C.west}" opacity="${.85 - i * .1}"/>`).join("")}
  ${Array.from({ length: 22 }, (_, i) => { const x = 40 + i * 81, y = HZ + 24 + (i * 37) % 110; return `<rect x="${x}" y="${y}" width="${26 + (i % 4) * 10}" height="2.5" rx="1.25" fill="${C.paper}" opacity="${x < 1300 ? .35 : .15}"/>`; }).join("")}

  <!-- 1 · Playa por la mañana -->
  <path d="M0 300 Q120 284 240 296 Q340 306 420 330 L420 ${H} L0 ${H}Z" fill="${C.west}"/>
  <path d="M0 300 Q120 284 240 296 Q340 306 420 330" fill="none" stroke="${C.paper}" stroke-width="4" opacity=".8"/>
  <g fill="${C.street}"><rect x="96" y="214" width="66" height="38" rx="4"/><path d="M88 216 L129 192 L170 216Z"/></g>
  <rect x="108" y="226" width="18" height="12" fill="${C.paper}"/>
  <g stroke="${C.street}" stroke-width="5" stroke-linecap="round"><path d="M104 252 L98 312"/><path d="M154 252 L160 312"/><path d="M106 282 H152"/></g>
  <path d="M210 352 Q246 312 282 352Z" fill="${C.sunset}"/><path d="M210 352 Q228 324 246 352Z" fill="${C.vice}"/><path d="M246 348 L250 392" stroke="${C.midnight}" stroke-width="3"/>
  ${birds(250, 120, C.deep)}

  <!-- 2 · Costa con palmeras -->
  <path d="M300 ${H} L300 352 Q400 330 520 340 Q560 344 580 ${H}Z" fill="${C.midnight}" opacity=".9"/>
  ${palm(340, H, 250, 30, C.midnight)}${palm(420, H, 190, 16, C.midnight)}${palm(520, H, 290, -24, C.midnight)}

  <!-- 3 y 4 · Vice City -->
  <rect x="620" y="${HZ - 4}" width="580" height="34" fill="${C.midnight}"/>
  ${skyline()}

  <!-- 5 · El puente sale de la ciudad y cruza el agua -->
  <path d="M1180 ${HZ + 14} L1530 ${HZ + 56} L1530 ${HZ + 76} L1180 ${HZ + 32}Z" fill="${C.midnight}"/><path d="M1180 ${HZ + 14} L1530 ${HZ + 56}" stroke="${C.west}" stroke-width="2" opacity=".7"/>
  ${[0, 1, 2, 3, 4, 5, 6].map(i => { const x = 1200 + i * 50, y = HZ + 20 + (x - 1180) * 42 / 350; return `<rect x="${x}" y="${y}" width="5" height="${H - y}" fill="${C.midnight}"/><rect x="${x - 1}" y="${y - 26}" width="2" height="26" fill="${C.midnight}"/><circle cx="${x}" cy="${y - 27}" r="3" fill="${C.west}"/>`; }).join("")}
  ${palm(1250, H, 170, -14, C.midnight)}${palm(1370, H, 120, 10, C.midnight)}

  <!-- 6 · Mount Kalaga de noche -->
  <path d="M1480 ${HZ + 6} L1590 160 L1630 194 L1700 120 L1770 196 L1800 180 L1800 ${HZ + 6}Z" fill="${C.deep}"/>
  <path d="M1700 120 L1716 142 L1706 140 L1694 150 L1688 138Z" fill="${C.mint}"/>
  <path d="M1530 ${H} L1530 330 Q1620 300 1700 318 T1800 306 L1800 ${H}Z" fill="${C.midnight}"/>
  <g stroke="${C.midnight}" stroke-width="3" stroke-linecap="round" fill="none">${[1560, 1574, 1590, 1740, 1756, 1772].map((x, i) => `<path d="M${x} ${H} Q${x + (i % 2 ? 4 : -4)} ${330} ${x + (i % 2 ? 8 : -8)} ${300 - (i % 3) * 10}"/>`).join("")}</g>
`;


export const PANORAMA_WIDTH = W;
export const PANORAMA_HEIGHT = H;
export const PANORAMA_SVG = scene();
