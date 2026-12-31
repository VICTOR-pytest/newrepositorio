import s from "./armadura.module.css";

/** Metade da armadura. A outra metade é a mesma peça espelhada. data-p liga cada placa a uma camada na versão Montagem. */
export function Metade() {
  return (
    <>
      <g className={s.gola} data-p="d">
        <path d="M400 96 L330 118 L318 196 L400 236Z" fill="#4a0a0d" />
        <path d="M400 120 L346 138 L338 188 L400 218Z" fill="#6d0f14" />
      </g>
      <g className={s.ombro} data-p="b">
        <path d="M322 150 C250 160 180 178 132 226 L170 306 L318 262 L400 262 L400 236 L318 196Z" fill="#d9a02b" />
        <path d="M322 150 C250 160 180 178 132 226 L142 246 C196 196 262 180 320 172Z" fill="#ffdc7a" />
      </g>
      <g className={s.peito} data-p="d">
        <path d="M400 262 L318 262 L172 308 C150 380 170 470 226 540 L330 566 L400 520Z" fill="#c4161f" />
        <path d="M318 262 L172 308 C168 322 166 336 165 350 L322 296 L400 290 L400 262Z" fill="#ee3a3c" />
        <path d="M226 540 L330 566 L400 520 L400 470 L330 500 L196 494 C204 512 214 526 226 540Z" fill="#8d0d15" />
        <path d="M236 356 L306 338 L292 420 L222 436Z" fill="#a51019" />
        <path d="M236 356 L306 338 L304 350 L234 368Z" fill="#5d070c" />
      </g>
      <g className={s.braco} data-p="e">
        <path d="M120 196 C40 206 -14 268 -20 356 L-8 430 L96 420 L160 316 L128 222Z" fill="#c4161f" />
        <path d="M120 196 C40 206 -14 268 -20 356 L-17 376 C0 300 50 244 134 238Z" fill="#f0484a" />
        <path d="M-8 430 L96 420 L160 316 L150 296 L84 386 L-14 396Z" fill="#8d0d15" />
        <path d="M-6 446 L98 436 L110 560 L6 590Z" fill="#d9a02b" />
        <path d="M-6 446 L98 436 L100 454 L-4 466Z" fill="#ffdc7a" />
        <path d="M70 440 L98 436 L110 560 L84 568Z" fill="#a8741a" />
        <path d="M4 606 L112 574 L120 760 L10 760Z" fill="#6d0a10" />
      </g>
      <g className={s.cinto} data-p="c">
        <path d="M230 560 L330 586 L400 542 L400 620 L322 650 L246 626Z" fill="#d9a02b" />
        <path d="M230 560 L330 586 L400 542 L400 558 L330 602 L234 574Z" fill="#ffdc7a" />
      </g>
      <g className={s.abdomen} data-p="c">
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
      <defs>
        <radialGradient id="arm-luz" gradientUnits="userSpaceOnUse" cx="400" cy="390" r="230">
          <stop offset="0" stopColor="#c9f6ff" stopOpacity=".5" />
          <stop offset=".5" stopColor="#8fe9ff" stopOpacity=".1" />
          <stop offset="1" stopColor="#8fe9ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="arm-sombra" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".35" stopColor="#25020a" stopOpacity="0" />
          <stop offset="1" stopColor="#25020a" stopOpacity=".6" />
        </linearGradient>
        <linearGradient id="arm-brilho" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffd2a8" stopOpacity=".3" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <Metade />
      <g transform="translate(800 0) scale(-1 1)">
        <Metade />
        <path d={SOMBRA} fill="#3a0508" opacity=".28" className={s.sombra} />
      </g>
      <g className={s.junta}>
        {/* Reflexos de metal, parafusos e linhas de painel */}
        <path d="M322 150 C250 160 180 178 132 226 L170 306 L250 281 C230 230 262 180 322 150Z" fill="url(#arm-brilho)" />
        <path d="M120 196 C40 206 -14 268 -20 356 L-8 430 L20 427 C20 330 50 250 120 196Z" fill="url(#arm-brilho)" />
        <path d="M172 308 C150 380 170 470 226 540 L250 546 C205 470 196 380 214 294Z" fill="url(#arm-brilho)" />
        <path d="M188 350 L222 340 M612 350 L578 340 M206 470 L262 476 L284 520 M594 470 L538 476 L516 520 M268 700 L318 716 M532 700 L482 716" fill="none" stroke="#3a0508" strokeWidth="3" />
        {[[190, 262], [610, 262], [300, 226], [500, 226], [24, 462], [776, 462], [92, 456], [708, 456], [262, 596], [538, 596], [196, 330], [604, 330]].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="6" fill="#5a3606" />
            <circle cx={x - 1.5} cy={y - 1.5} r="3" fill="#ffe9b0" />
          </g>
        ))}
        <path d="M400 236 L318 196 L132 226 L120 196 C40 206 -14 268 -20 356 L-6 446 L10 760 H120 L110 560 L98 436 L96 420 L165 350 C168 420 190 500 226 540 L250 644 L262 760 H538 L550 644 L574 540 C610 500 632 420 635 350 L704 420 L702 436 L690 560 L680 760 H790 L806 446 L820 356 C814 268 760 206 680 196 L668 226 L482 196Z" fill="url(#arm-sombra)" />
      </g>
      <circle className={s.reator} cx="400" cy="390" r="230" fill="url(#arm-luz)" />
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

/** Reator grande, meio enterrado, que fecha a página. */
export function ReatorFinal() {
  return (
    <svg viewBox="0 0 800 400" className="block w-full" aria-hidden="true">
      <circle cx="400" cy="400" r="396" fill="#8d0d15" />
      <circle cx="400" cy="400" r="350" fill="#3a0508" />
      <circle cx="400" cy="400" r="322" fill="#d9a02b" />
      <path d="M78 400 A322 322 0 0 1 400 78 V104 A296 296 0 0 0 104 400Z" fill="#ffdc7a" />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d="M372 100 H428 L420 176 H380Z" fill="#6b430a" transform={`rotate(${-80 + i * 20} 400 400)`} />
      ))}
      <circle cx="400" cy="400" r="206" fill="#3a0508" />
      <g className={s.pulsa}>
        <circle cx="400" cy="400" r="184" fill="#1b7f9c" />
        <circle cx="400" cy="400" r="160" fill="#7fe3f7" />
        <circle cx="400" cy="400" r="112" fill="#fff" />
      </g>
    </svg>
  );
}

const ICONES: Record<string, React.ReactNode> = {
  Backend: (
    <>
      <circle cx="48" cy="48" r="42" fill="#3a0508" />
      <circle cx="48" cy="48" r="35" fill="#c4161f" />
      <path d="M13 48 A35 35 0 0 1 48 13 V21 A27 27 0 0 0 21 48Z" fill="#f0484a" />
      <circle cx="48" cy="48" r="21" fill="#0f3b4d" />
      <circle cx="48" cy="48" r="16" fill="#7fe3f7" />
      <circle cx="48" cy="48" r="9" fill="#fff" />
    </>
  ),
  Dados: (
    <>
      {[8, 36, 64].map((y) => (
        <g key={y}>
          <rect x="10" y={y} width="76" height="24" rx="5" fill="#3a0508" />
          <rect x="15" y={y + 5} width="66" height="14" rx="3" fill="#c4161f" />
          <rect x="15" y={y + 5} width="66" height="5" rx="2.5" fill="#f0484a" />
          <circle cx="71" cy={y + 12} r="4.5" fill="#7fe3f7" />
        </g>
      ))}
    </>
  ),
  Linguagens: (
    <>
      <path d="M34 8 H18 V38 L6 48 L18 58 V88 H34 V76 H30 V54 L22 48 L30 42 V20 H34Z" fill="#c4161f" stroke="#3a0508" strokeWidth="5" strokeLinejoin="round" />
      <path d="M62 8 H78 V38 L90 48 L78 58 V88 H62 V76 H66 V54 L74 48 L66 42 V20 H62Z" fill="#8d0d15" stroke="#3a0508" strokeWidth="5" strokeLinejoin="round" />
      <circle cx="48" cy="48" r="9" fill="#7fe3f7" stroke="#3a0508" strokeWidth="5" />
    </>
  ),
  Ferramentas: (
    <>
      <path d="M48 5 L85 26.5 V69.5 L48 91 L11 69.5 V26.5Z" fill="#c4161f" stroke="#3a0508" strokeWidth="6" strokeLinejoin="round" />
      <path d="M48 11 L80 29.5 L48 48 L16 29.5Z" fill="#f0484a" />
      <circle cx="48" cy="48" r="19" fill="#3a0508" />
      <circle cx="48" cy="48" r="11" fill="#f5b82e" />
    </>
  ),
};

export function IconeStack({ nome }: { nome: string }) {
  return (
    <svg viewBox="0 0 96 96" className="h-[72px] w-[72px] flex-none md:h-24 md:w-24" aria-hidden="true">
      {ICONES[nome]}
    </svg>
  );
}
