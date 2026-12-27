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
      <circle cx="640" cy="530" r="96" fill="#fff0c4" />
      <path d={longe.predios} fill="#c9705f" />
      <path d={meio.predios} fill="#6d4a5c" />
      <g transform="translate(930 96)">
        <path d="M-84 800 V210 C-84 120 -50 60 34 0 C52 60 88 120 96 210 V800Z" fill="#14283d" />
        <path d="M34 0 C52 60 88 120 96 210 V800 H72 V210 C72 130 50 66 34 0Z" fill="#0a1826" />
        <path d="M-84 210 C-84 120 -50 60 34 0 C-26 66 -66 124 -70 210Z" fill="#ffb27a" />
        <path d="M-150 196 L118 196 L96 222 L-112 222Z" fill="#0a1826" />
        <path d="M-150 196 L118 196 L115 200 L-144 200Z" fill="#ffcf9a" />
        <path d="M-76 222 H72 V800 H-76Z" fill="#1b3550" />
        {luzes.map((d, i) => (
          <path key={i} className={s.luz} style={{ animationDelay: `${0.4 + i * 0.25}s` }} d={d} fill={i === 5 ? "#ff9f66" : "#ffd98f"} />
        ))}
        <circle cx="4" cy="130" r="42" fill="#0a1826" />
        <g className={s.reator}>
          <circle cx="4" cy="130" r="35" fill="none" stroke="#8fe9ff" strokeWidth="7" />
          <circle cx="4" cy="130" r="17" fill="#eafcff" />
        </g>
      </g>
      <path d={perto.predios} fill="#0a1826" />
      <path d={perto.janelas} fill="#ffd98f" />
    </svg>
  );
}
