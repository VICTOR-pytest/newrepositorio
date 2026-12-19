import type { Project } from "@/lib/content";
import { ArcReactor } from "./ArcReactor";

/** Representação visual original para projetos sem screenshot: um "esquema holográfico" por tipo. */
export function ProjectVisual({ kind, label }: { kind: Project["visual"]; label: string }) {
  return (
    <div className="relative grid h-full w-full place-items-center overflow-hidden bg-panel">
      <div className="bg-hud-grid absolute inset-0 opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(0,191,255,0.18),transparent_60%)]" />
      {kind === "core" ? (
        <ArcReactor className="relative h-3/4 w-auto opacity-90" />
      ) : (
        <svg viewBox="0 0 320 200" className="relative h-[80%] w-[90%]" aria-hidden="true">
          {kind === "tasks" && <Tasks />}
          {kind === "users" && <Users />}
          {(kind === "neural" || kind === "vision") && <Neural />}
        </svg>
      )}
      <span className="hud-label absolute bottom-3 left-4 text-cyan/80">{`${label} // schematic`}</span>
    </div>
  );
}

const S = { stroke: "#00E5FF", fill: "none" } as const;

function Tasks() {
  const rows = [0, 1, 2, 3];
  return (
    <g>
      <rect x="40" y="20" width="240" height="160" rx="4" {...S} strokeOpacity="0.5" />
      <text x="56" y="44" fill="#8294A8" fontFamily="monospace" fontSize="10">GET /task · 200 OK</text>
      {rows.map((r) => (
        <g key={r} transform={`translate(56 ${60 + r * 28})`}>
          <rect width="14" height="14" rx="2" {...S} strokeOpacity="0.8" />
          {r < 2 && <path d="M3 7 L6 10 L11 4" stroke="#00E5FF" strokeWidth="2" fill="none" />}
          <rect x="26" y="4" width={150 - r * 22} height="6" rx="3" fill="#00BFFF" fillOpacity={r < 2 ? 0.25 : 0.55} />
          <text x="196" y="11" fill="#8294A8" fontFamily="monospace" fontSize="9">{["PUT", "PUT", "POST", "GET"][r]}</text>
        </g>
      ))}
    </g>
  );
}

function Users() {
  const nodes = [
    [160, 100],
    [80, 50],
    [240, 50],
    [70, 150],
    [250, 150],
    [160, 30],
  ];
  return (
    <g>
      {nodes.slice(1).map(([x, y]) => (
        <line key={`${x}-${y}`} x1="160" y1="100" x2={x} y2={y} stroke="#00BFFF" strokeOpacity="0.4" strokeDasharray="3 4" />
      ))}
      {nodes.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <circle r={i === 0 ? 26 : 14} {...S} strokeOpacity={i === 0 ? 0.9 : 0.6} fill="#05080F" />
          <circle cy={i === 0 ? -7 : -4} r={i === 0 ? 7 : 4} fill="#00E5FF" fillOpacity="0.7" />
          <path d={i === 0 ? "M-12 14 Q0 2 12 14" : "M-7 8 Q0 1 7 8"} stroke="#00E5FF" strokeOpacity="0.7" fill="none" />
        </g>
      ))}
      <text x="112" y="194" fill="#8294A8" fontFamily="monospace" fontSize="10">/api/users · bcrypt</text>
    </g>
  );
}

function Neural() {
  const layers = [3, 5, 5, 2];
  const pts = layers.map((n, li) => Array.from({ length: n }, (_, i) => [50 + li * 73, 100 + (i - (n - 1) / 2) * 32] as const));
  return (
    <g>
      {pts.slice(0, -1).map((layer, li) =>
        layer.flatMap(([x1, y1]) =>
          pts[li + 1].map(([x2, y2]) => (
            <line key={`${x1}${y1}${x2}${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#00BFFF" strokeOpacity="0.18" />
          )),
        ),
      )}
      {pts.flat().map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="#05080F" stroke="#00E5FF" strokeOpacity="0.8" />
      ))}
    </g>
  );
}
