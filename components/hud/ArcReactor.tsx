type Props = { className?: string; animated?: boolean };

/** Reator original em SVG: anéis concêntricos, bobinas e núcleo. Rotação via CSS (pausa com reduced-motion). */
export function ArcReactor({ className = "", animated = true }: Props) {
  const coils = Array.from({ length: 10 }, (_, i) => i * 36);
  const ticks = Array.from({ length: 72 }, (_, i) => i * 5);
  const spin = (c: string) => (animated ? c : "");

  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="ar-core" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#EAF6FF" />
          <stop offset="35%" stopColor="#7FF2FF" />
          <stop offset="70%" stopColor="#00BFFF" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0875B9" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="ar-halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#00E5FF" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ar-coil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#00E5FF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#0875B9" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      <circle cx="200" cy="200" r="200" fill="url(#ar-halo)" />

      {/* Anel externo de marcações */}
      <g className={spin("spin-slow")} style={{ transformOrigin: "200px 200px" }}>
        {ticks.map((a) => (
          <line
            key={a}
            x1="200"
            y1="12"
            x2="200"
            y2={a % 30 === 0 ? 28 : 20}
            stroke="#00BFFF"
            strokeOpacity={a % 30 === 0 ? 0.8 : 0.3}
            strokeWidth={a % 30 === 0 ? 2 : 1}
            transform={`rotate(${a} 200 200)`}
          />
        ))}
        <circle cx="200" cy="200" r="182" fill="none" stroke="#00BFFF" strokeOpacity="0.25" strokeDasharray="2 10" />
      </g>

      {/* Anel segmentado */}
      <g className={spin("spin-mid")} style={{ transformOrigin: "200px 200px" }}>
        <circle cx="200" cy="200" r="160" fill="none" stroke="#00E5FF" strokeOpacity="0.55" strokeWidth="3" strokeDasharray="60 24 8 24" />
        <circle cx="200" cy="200" r="148" fill="none" stroke="#0875B9" strokeOpacity="0.6" strokeWidth="1" />
      </g>

      {/* Carcaça e bobinas */}
      <circle cx="200" cy="200" r="132" fill="#0A1220" stroke="#00BFFF" strokeOpacity="0.35" strokeWidth="1.5" />
      <g className={spin("spin-fast")} style={{ transformOrigin: "200px 200px" }}>
        {coils.map((a) => (
          <g key={a} transform={`rotate(${a} 200 200)`}>
            <path d="M188 78 L212 78 L216 118 L184 118 Z" fill="url(#ar-coil)" stroke="#00E5FF" strokeOpacity="0.6" strokeWidth="0.8" />
            <line x1="190" y1="88" x2="210" y2="88" stroke="#05080F" strokeOpacity="0.7" />
            <line x1="189" y1="98" x2="211" y2="98" stroke="#05080F" strokeOpacity="0.7" />
            <line x1="188" y1="108" x2="212" y2="108" stroke="#05080F" strokeOpacity="0.7" />
          </g>
        ))}
      </g>

      {/* Anel interno e triângulo */}
      <circle cx="200" cy="200" r="80" fill="none" stroke="#00E5FF" strokeOpacity="0.7" strokeWidth="2" />
      <circle cx="200" cy="200" r="70" fill="#05080F" stroke="#00BFFF" strokeOpacity="0.4" />
      <path d="M200 146 L246 226 L154 226 Z" fill="none" stroke="#00E5FF" strokeOpacity="0.75" strokeWidth="2.5" strokeLinejoin="round" />

      {/* Núcleo */}
      <circle cx="200" cy="200" r="58" fill="url(#ar-core)" className={animated ? "pulse-core" : ""} />
      <circle cx="200" cy="200" r="22" fill="#EAF6FF" fillOpacity="0.9" />
    </svg>
  );
}
