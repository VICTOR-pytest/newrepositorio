import s from "./torre.module.css";

const L = 1480;
const A = 720;

/** Gerador com semente fixa: a cidade sai igual em todo build. */
function semente(n: number) {
  return () => {
    n = (n + 0x6d2b79f5) | 0;
    let t = Math.imul(n ^ (n >>> 15), 1 | n);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Uma fileira de prédios vira um único path; as janelas acesas, outro. */
function fileira(r: () => number, min: number, max: number, larg: [number, number]) {
  const entre = (a: number, b: number) => Math.round(a + r() * (b - a));
  let predios = "";
  let janelas = "";
  for (let x = -20; x < L; ) {
    const w = entre(...larg);
    const h = entre(min, max);
    const topo = r() < 0.25 ? `l${w / 2} -22 l${w / 2} 22` : `h${w}`;
    predios += `M${x} ${A}V${A - h}${topo}V${A}Z`;
    for (let y = A - h + 18; y < A - 10; y += 22)
      for (let j = x + 10; j < x + w - 12; j += 16) if (r() < 0.3) janelas += `M${j} ${y}h7v10h-7z`;
    x += w + entre(0, 8);
  }
  return { predios, janelas };
}

/** Poucas estrelas no alto do céu, longe do texto. */
const rs = semente(21);
const estrelas = Array.from({ length: 46 }, () => `M${Math.round(rs() * L)} ${Math.round(rs() * 250)}h2v2h-2z`).join("");

const r = semente(7);
const longe = fileira(r, 130, 230, [50, 110]);
const meio = fileira(r, 80, 170, [50, 110]);
const perto = fileira(r, 40, 105, [60, 120]);
/** Janelas da torre em seis grupos, que acendem em sequência. */
const luzes = Array.from({ length: 6 }, () => "");
for (let y = 236; y < 640; y += 34)
  for (let j = 0; j < 7; j++) if (r() < 0.74) luzes[Math.floor(r() * 6)] += `M${-66 + j * 20} ${y}h15v20h-15z`;

export function Cidade() {
  return (
    <svg viewBox={`0 0 ${L} ${A}`} preserveAspectRatio="xMidYMax slice" className={s.cena} role="img" aria-label="Torre iluminada com um reator no topo sobre a cidade ao entardecer">
      <defs>
        <radialGradient id="ts-sol">
          <stop offset=".3" stopColor="#ffe9b8" stopOpacity=".75" />
          <stop offset="1" stopColor="#ffcf94" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ts-vidro" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff9f66" stopOpacity=".5" />
          <stop offset=".5" stopColor="#ff9f66" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="ts-reator">
          <stop offset=".2" stopColor="#8fe9ff" stopOpacity=".6" />
          <stop offset="1" stopColor="#8fe9ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <path d={estrelas} fill="#fff" opacity=".8" />
      <g className={s.sol}>
        <circle cx="640" cy="530" r="260" fill="url(#ts-sol)" />
        <circle cx="640" cy="530" r="96" fill="#fff0c4" />
      </g>
      <path d="M260 440 C320 420 360 436 410 428 C470 418 520 432 560 440 C500 452 330 452 260 440Z M1080 400 C1130 382 1180 394 1230 388 C1290 382 1340 396 1370 402 C1300 414 1150 414 1080 400Z M720 470 C770 458 800 464 850 460 L900 470 C850 478 770 480 720 470Z" fill="#ffd9b0" opacity=".75" />
      <path d={longe.predios} fill="#c9705f" className={s.longe} />
      <path d={meio.predios} fill="#6d4a5c" className={s.meio} />
      <g transform="translate(930 96)">
        <path d="M-84 800 V210 C-84 120 -50 60 34 0 C52 60 88 120 96 210 V800Z" fill="#14283d" />
        <path d="M34 0 C52 60 88 120 96 210 V800 H72 V210 C72 130 50 66 34 0Z" fill="#0a1826" />
        <path d="M-84 210 C-84 120 -50 60 34 0 C-26 66 -66 124 -70 210Z" fill="#ffb27a" />
        <path d="M-150 196 L118 196 L96 222 L-112 222Z" fill="#0a1826" />
        <path d="M-150 196 L118 196 L115 200 L-144 200Z" fill="#ffcf9a" />
        <path d="M-76 222 H72 V800 H-76Z" fill="#1b3550" />
        <path d="M-76 222 H72 V800 H-76Z" fill="url(#ts-vidro)" />
        <path d="M34 0 V-46" stroke="#0a1826" strokeWidth="4" />
        <circle cx="34" cy="-48" r="5" fill="#ff5a3c" className={s.farol} />
        {luzes.map((d, i) => (
          <path key={i} className={s.luz} style={{ animationDelay: `${0.4 + i * 0.25}s` }} d={d} fill={i === 5 ? "#ff9f66" : "#ffd98f"} />
        ))}
        <circle cx="4" cy="130" r="42" fill="#0a1826" />
        <g className={s.reator}>
          <circle cx="4" cy="130" r="120" fill="url(#ts-reator)" />
          <circle cx="4" cy="130" r="35" fill="none" stroke="#8fe9ff" strokeWidth="7" />
          <circle cx="4" cy="130" r="17" fill="#eafcff" />
        </g>
      </g>
      <path d={perto.predios} fill="#0a1826" />
      <path d={perto.janelas} fill="#ffd98f" />
    </svg>
  );
}

/** Térreo da torre: portaria acesa, postes e rua. */
export function Terreo() {
  return (
    <svg viewBox="0 0 1480 420" preserveAspectRatio="xMidYMax slice" className="block h-[300px] w-full md:h-[420px]" aria-hidden="true">
      <defs>
        <linearGradient id="ts-luz" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd98f" stopOpacity=".5" />
          <stop offset="1" stopColor="#ffd98f" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 0 H1480 V340 H0Z" fill="#14283d" />
      {Array.from({ length: 19 }, (_, i) => (
        <path key={i} d={`M${20 + i * 78} 0 h54 v70 h-54Z`} fill={[3, 8, 11, 15].includes(i) ? "#24486a" : "#ffd98f"} opacity={i % 3 ? 1 : 0.8} />
      ))}
      <path d="M0 92 H1480 V112 H0Z" fill="#ff9f66" />
      <path d="M520 112 H960 V340 H520Z" fill="#ffd98f" />
      <path d="M520 112 H960 V132 H520Z" fill="#fff0c4" />
      {/* portas de vidro, balcão e o elevador ao fundo */}
      <path d="M640 170 H730 V340 H640Z M750 170 H840 V340 H750Z" fill="#fff0c4" stroke="#0a1826" strokeWidth="8" />
      <path d="M716 240 V280 M764 240 V280" stroke="#0a1826" strokeWidth="7" strokeLinecap="round" />
      <path d="M545 262 H620 V340 H545Z" fill="#c9705f" />
      <path d="M538 250 H627 V264 H538Z" fill="#0a1826" />
      <path d="M866 190 H940 V340 H866Z" fill="#24486a" stroke="#0a1826" strokeWidth="6" />
      <path d="M903 190 V340" stroke="#0a1826" strokeWidth="5" />
      <circle cx="903" cy="164" r="9" fill="#ff5a3c" />
      <path d="M490 104 H990 L970 142 H510Z" fill="#0a1826" />
      <circle cx="740" cy="123" r="13" fill="none" stroke="#8fe9ff" strokeWidth="5" />
      <circle cx="740" cy="123" r="5" fill="#eafcff" />
      {/* calçada, rua e luz da porta no chão */}
      <path d="M0 340 H1480 V420 H0Z" fill="#0a1826" />
      <path d="M0 340 H1480 V352 H0Z" fill="#24486a" />
      <path d="M560 352 H920 L1010 420 H470Z" fill="url(#ts-luz)" />
      {[180, 430, 1050, 1300].map((x) => (
        <g key={x}>
          <path d={`M${x - 13} 196 h26 l70 156 h-166Z`} fill="url(#ts-luz)" />
          <path d={`M${x} 346 V190`} stroke="#0a1826" strokeWidth="8" />
          <path d={`M${x - 20} 192 h40 l-8 -18 h-24Z`} fill="#0a1826" />
          <path d={`M${x - 14} 192 h28 v7 h-28Z`} fill="#fff0c4" />
        </g>
      ))}
    </svg>
  );
}
