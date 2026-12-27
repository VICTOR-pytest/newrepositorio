import s from "./armadura.module.css";

/** Metade da armadura. A outra metade é a mesma peça espelhada, com sombra. */
function Metade() {
  return (
    <>
      <g className={s.gola}>
        <path d="M400 96 L330 118 L318 196 L400 236Z" fill="#4a0a0d" />
        <path d="M400 120 L346 138 L338 188 L400 218Z" fill="#6d0f14" />
      </g>
      <g className={s.ombro}>
        <path d="M322 150 C250 160 180 178 132 226 L170 306 L318 262 L400 262 L400 236 L318 196Z" fill="#d9a02b" />
        <path d="M322 150 C250 160 180 178 132 226 L142 246 C196 196 262 180 320 172Z" fill="#ffdc7a" />
      </g>
      <g className={s.peito}>
        <path d="M400 262 L318 262 L172 308 C150 380 170 470 226 540 L330 566 L400 520Z" fill="#c4161f" />
        <path d="M318 262 L172 308 C168 322 166 336 165 350 L322 296 L400 290 L400 262Z" fill="#ee3a3c" />
        <path d="M226 540 L330 566 L400 520 L400 470 L330 500 L196 494 C204 512 214 526 226 540Z" fill="#8d0d15" />
        <path d="M236 356 L306 338 L292 420 L222 436Z" fill="#a51019" />
        <path d="M236 356 L306 338 L304 350 L234 368Z" fill="#5d070c" />
      </g>
      <g className={s.braco}>
        <path d="M120 196 C40 206 -14 268 -20 356 L-8 430 L96 420 L160 316 L128 222Z" fill="#c4161f" />
        <path d="M120 196 C40 206 -14 268 -20 356 L-17 376 C0 300 50 244 134 238Z" fill="#f0484a" />
        <path d="M-8 430 L96 420 L160 316 L150 296 L84 386 L-14 396Z" fill="#8d0d15" />
        <path d="M-6 446 L98 436 L110 560 L6 590Z" fill="#d9a02b" />
        <path d="M-6 446 L98 436 L100 454 L-4 466Z" fill="#ffdc7a" />
        <path d="M70 440 L98 436 L110 560 L84 568Z" fill="#a8741a" />
        <path d="M4 606 L112 574 L120 760 L10 760Z" fill="#6d0a10" />
      </g>
      <g className={s.cinto}>
        <path d="M230 560 L330 586 L400 542 L400 620 L322 650 L246 626Z" fill="#d9a02b" />
        <path d="M230 560 L330 586 L400 542 L400 558 L330 602 L234 574Z" fill="#ffdc7a" />
      </g>
      <g className={s.abdomen}>
        <path d="M250 644 L322 668 L400 638 L400 760 L262 760Z" fill="#c4161f" />
        <path d="M250 644 L322 668 L400 638 L400 654 L324 686 L252 662Z" fill="#ee3a3c" />
      </g>
      <g className={s.junta}>
        <path d="M322 196 L172 308 M306 338 L330 566 M322 668 L326 760" stroke="#3a0508" strokeWidth="4" fill="none" />
      </g>
    </>
  );
}

const SOMBRA =
  "M400 262 L318 262 L172 308 C150 380 170 470 226 540 L330 566 L400 520Z M-8 430 L96 420 L160 316 L128 222 L120 196 C40 206 -14 268 -20 356Z";

export function Peitoral() {
  return (
    <svg viewBox="-22 84 844 674" className="block w-full overflow-visible" role="img" aria-label="Peitoral de armadura vermelho e dourado com um reator aceso no centro">
      <Metade />
      <g transform="translate(800 0) scale(-1 1)">
        <Metade />
        <path d={SOMBRA} fill="#3a0508" opacity=".28" className={s.sombra} />
      </g>
      <circle cx="400" cy="390" r="92" fill="#3a0508" />
      <circle cx="400" cy="390" r="82" fill="#d9a02b" />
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
