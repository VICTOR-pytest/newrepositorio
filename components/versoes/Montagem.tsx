import type { ProjetoId } from "@/lib/versoes";
import { Metade } from "./Peitoral";
import { FLUXOS, type Caixa } from "./Prancheta";
import s from "./montagem.module.css";

/** Cada placa da armadura é uma camada do backend. x/y = posição da etiqueta no desenho de 844 x 674. */
const PLACAS = [
  { p: "a", nome: "Núcleo", nota: "Python no Apollo AI e no Inspection AI, Node.js nas duas APIs REST.", x: 422, y: 448 },
  { p: "b", nome: "API", nota: "FastAPI nos dois sistemas com IA, Express nas APIs de tarefas e de usuários.", x: 716, y: 176 },
  { p: "c", nome: "Dados", nota: "PostgreSQL nos dois sistemas com IA, MongoDB nas APIs em Node.js.", x: 496, y: 618 },
  { p: "d", nome: "Proteção", nota: "JWT no Apollo AI e no Inspection AI, limite de requisições no Apollo AI.", x: 600, y: 356 },
  { p: "e", nome: "Entrega", nota: "Docker no Apollo AI e no Inspection AI, todo o código no GitHub.", x: 742, y: 470 },
];

/** Só o desenho: metade pintada, metade em linha. O id separa os gradientes quando há dois na página. */
export function Figura({ id, className }: { id: string; className: string }) {
  return (
    <svg viewBox="-22 84 844 674" className={className} preserveAspectRatio="xMidYMid slice" role="img" aria-label="Armadura vermelha e dourada: metade pintada, metade em desenho técnico, com um reator aceso no centro">
      <defs>
        <radialGradient id={`${id}-luz`} gradientUnits="userSpaceOnUse" cx="400" cy="390" r="260">
          <stop offset="0" stopColor="#c9f6ff" stopOpacity=".6" />
          <stop offset=".5" stopColor="#8fe9ff" stopOpacity=".14" />
          <stop offset="1" stopColor="#8fe9ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-sombra`} x1="0" y1="0" x2="0" y2="1">
          <stop offset=".35" stopColor="#25020a" stopOpacity="0" />
          <stop offset="1" stopColor="#25020a" stopOpacity=".6" />
        </linearGradient>
        <linearGradient id={`${id}-brilho`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd2a8" stopOpacity=".32" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <Metade />
      <g className={s.acabamento}>
        <path d="M322 150 C250 160 180 178 132 226 L170 306 L250 281 C230 230 262 180 322 150Z" fill={`url(#${id}-brilho)`} />
        <path d="M120 196 C40 206 -14 268 -20 356 L-8 430 L20 427 C20 330 50 250 120 196Z" fill={`url(#${id}-brilho)`} />
        <path d="M172 308 C150 380 170 470 226 540 L250 546 C205 470 196 380 214 294Z" fill={`url(#${id}-brilho)`} />
        <path d="M188 350 L222 340 M206 470 L262 476 L284 520 M268 700 L318 716" fill="none" stroke="#3a0508" strokeWidth="3" />
        {[[190, 262], [300, 226], [24, 462], [92, 456], [262, 596], [196, 330]].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="6" fill="#5a3606" />
            <circle cx={x - 1.5} cy={y - 1.5} r="3" fill="#ffe9b0" />
          </g>
        ))}
        <path d="M400 236 L318 196 L132 226 L120 196 C40 206 -14 268 -20 356 L-6 446 L10 760 H120 L110 560 L98 436 L96 420 L165 350 C168 420 190 500 226 540 L250 644 L262 760 H400Z" fill={`url(#${id}-sombra)`} />
      </g>

      <g fill="none" stroke="#f5b82e" strokeOpacity=".45" strokeWidth="1.5">
        <circle cx="400" cy="390" r="150" strokeDasharray="4 8" />
        <circle cx="400" cy="390" r="262" strokeDasharray="4 8" />
        <path d="M400 390 H822 M400 390 L640 150 M632 84 V758" strokeDasharray="22 6 4 6" />
      </g>
      <g transform="translate(800 0) scale(-1 1)">
        <g className={s.linhas}>
          <Metade />
        </g>
        <g className={s.pintura}>
          <Metade />
        </g>
      </g>
      <path d="M400 84 V758" stroke="#f5b82e" strokeWidth="2.5" strokeDasharray="22 6 4 6" />

      <circle className={s.luz} cx="400" cy="390" r="260" fill={`url(#${id}-luz)`} />
      <circle cx="400" cy="390" r="92" fill="#3a0508" />
      <circle cx="400" cy="390" r="82" fill="#d9a02b" />
      <path d="M318 390 A82 82 0 0 1 400 308 V318 A72 72 0 0 0 328 390Z" fill="#ffdc7a" />
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x="394" y="316" width="12" height="22" rx="2" fill="#7a4e0c" transform={`rotate(${i * 30} 400 390)`} />
      ))}
      <circle cx="400" cy="390" r="52" fill="#0f3b4d" />
      <g className={s.reator}>
        <circle cx="400" cy="390" r="44" fill="#7fe3f7" />
        <circle cx="400" cy="390" r="30" fill="#fff" />
      </g>
    </svg>
  );
}

/** O desenho com etiquetas. Escolher uma placa pinta a peça no lado do desenho. */
export function Montagem() {
  return (
    <fieldset className={s.montagem}>
      <legend className="sr-only">Escolha uma parte da armadura para ver a camada do backend</legend>
      <div className={s.quadro}>
        <Figura id="mon" className="block w-full" />
        {PLACAS.map((c) => (
          <label key={c.p} data-p={c.p} className={s.etiqueta} style={{ left: `${c.x / 8.44}%`, top: `${c.y / 6.74}%` }}>
            <input type="radio" name="placa" value={c.p} defaultChecked={c.p === "a"} className={s.radio} />
            <span>{c.nome}</span>
          </label>
        ))}
      </div>
      <div className={s.notas} aria-live="polite">
        <p className={s.dica}>Toque em um nome na armadura.</p>
        {PLACAS.map((c) => (
          <p key={c.p} data-p={c.p}>
            <strong>{c.nome}:</strong> {c.nota}
          </p>
        ))}
      </div>
    </fieldset>
  );
}

/** Cabos que saem do centro de cada caixa e se juntam na API (ou o contrário). Um desenho por orientação. */
function Cabos({ n, sai = false }: { n: number; sai?: boolean }) {
  const pontas = Array.from({ length: n }, (_, i) => ((i + 0.5) / n) * 100);
  const deitado = (y: number) => (sai ? `M0 50 C55 50 45 ${y} 100 ${y}` : `M0 ${y} C55 ${y} 45 50 100 50`);
  const emPe = (x: number) => (sai ? `M50 0 C50 55 ${x} 45 ${x} 100` : `M${x} 0 C${x} 55 50 45 50 100`);
  return (
    <>
      {([[deitado, s.deitado], [emPe, s.emPe]] as const).map(([d, c]) => (
        <svg key={c} viewBox="0 0 100 100" preserveAspectRatio="none" className={`${s.cabos} ${c}`} aria-hidden="true">
          {pontas.map((y) => (
            <path key={y} d={d(y)} />
          ))}
          {pontas.map((y) => (
            <path key={y} d={d(y)} pathLength={100} className={s.pulso} />
          ))}
        </svg>
      ))}
    </>
  );
}

const Passo = ({ itens }: { itens: Caixa[] }) => (
  <div className={s.passo}>
    {itens.map(([t, d]) => (
      <div key={t} className={s.caixa}>
        <strong>{t}</strong>
        <span>{d}</span>
      </div>
    ))}
  </div>
);

export function Circuito({ id }: { id: ProjetoId }) {
  const [entrada, centro, saida] = FLUXOS[id];
  return (
    <div className={s.circuito} role="group" aria-label="Caminho dos dados">
      <Passo itens={entrada} />
      <Cabos n={entrada.length} />
      <div className={s.centro}>
        <strong>{centro[0]}</strong>
        <span>{centro[1]}</span>
      </div>
      <Cabos n={saida.length} sai />
      <Passo itens={saida} />
    </div>
  );
}
