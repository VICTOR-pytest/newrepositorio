import { projetos, uso, type ProjetoId } from "@/lib/versoes";
import s from "./prancheta.module.css";

/** Cada anel do reator é uma camada do backend. x/y = posição do balão no desenho de 640. */
const PECAS = [
  { l: "a", nome: "Núcleo", itens: "Python e Node.js", nota: "Python no Apollo AI e no Inspection AI, Node.js nas duas APIs REST.", de: [334, 306], x: 420, y: 236 },
  { l: "b", nome: "API", itens: "FastAPI e Express", nota: "FastAPI nos dois sistemas com IA, Express nas APIs de tarefas e de usuários.", de: [406, 382], x: 500, y: 476 },
  { l: "c", nome: "Dados", itens: "PostgreSQL e MongoDB", nota: "PostgreSQL nos dois sistemas com IA, MongoDB nas APIs em Node.js.", de: [190, 262], x: 92, y: 214 },
  { l: "d", nome: "Proteção", itens: "JWT, bcrypt e limite de requisições", nota: "JWT no Apollo AI e no Inspection AI, limite de requisições no Apollo AI, bcrypt no cadastro web da API Users.", de: [228, 502], x: 128, y: 566 },
  { l: "e", nome: "Entrega", itens: "Docker, Git e Linux", nota: "Docker no Apollo AI e no Inspection AI, todo o código no GitHub.", de: [522, 121], x: 588, y: 52 },
];

export function Desenho() {
  return (
    <div className="relative mx-auto w-full max-w-[620px]">
      <svg viewBox="0 0 640 640" className="block w-full" role="img" aria-label="Desenho técnico de um reator em que cada anel é uma camada do backend, com letras de A a E">
        <circle className={`${s.camada} ${s.camadaB}`} cx="320" cy="320" r="87" strokeWidth="50" />
        <circle className={`${s.camada} ${s.camadaD}`} cx="320" cy="320" r="204" strokeWidth="16" />
        <circle className={`${s.camada} ${s.camadaE}`} cx="320" cy="320" r="278" strokeWidth="16" />
        {Array.from({ length: 10 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 36 + 18} 320 320)`} stroke="#1238c8">
            <path className={s.bobina} d="M286 124 L354 124 L342 192 L298 192Z" strokeWidth="3" />
            <path d="M290 142 H350 M293 158 H347 M296 174 H344" strokeWidth="1.5" fill="none" />
          </g>
        ))}
        <g fill="none" stroke="#1238c8" className={s.traco}>
          {[[286, 3], [270, 1.5], [212, 3], [196, 1.5], [128, 3], [112, 1.5], [62, 3]].map(([r, w]) => (
            <circle key={r} cx="320" cy="320" r={r} strokeWidth={w} pathLength={1} />
          ))}
          <path d="M320 258 L374 351 L266 351Z" strokeWidth="2.5" pathLength={1} />
        </g>
        <path
          d={Array.from({ length: 72 }, (_, i) => {
            const a = (i * 5 * Math.PI) / 180;
            const p = (r: number) => `${(320 + r * Math.sin(a)).toFixed(1)} ${(320 - r * Math.cos(a)).toFixed(1)}`;
            return `M${p(286)} L${p(i % 6 ? 270 : 262)}`;
          }).join("")}
          stroke="#1238c8"
          strokeWidth="1.5"
        />
        <circle className={s.nucleo} cx="320" cy="320" r="26" />
        <path d="M320 8 V632 M8 320 H632" stroke="#d3301f" strokeWidth="1.5" strokeDasharray="26 7 5 7" />
        {PECAS.map((p) => (
          <g key={p.l}>
            <path d={`M${p.de[0]} ${p.de[1]} L${p.x} ${p.y}`} stroke="#d3301f" strokeWidth="2.5" />
            <circle cx={p.de[0]} cy={p.de[1]} r="5" fill="#d3301f" />
          </g>
        ))}
      </svg>
      {PECAS.map((p) => (
        <label key={p.l} htmlFor={`peca-${p.l}`} title={p.nome} className="absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center" style={{ left: `${p.x / 6.4}%`, top: `${p.y / 6.4}%` }}>
          <span data-l={p.l} className={`${s.balao} grid h-8 w-8 place-items-center rounded-full border-[2.5px] border-[#d3301f] bg-white font-display text-lg font-bold uppercase text-[#b3200f] md:h-11 md:w-11 md:text-2xl`} aria-hidden="true">
            {p.l}
          </span>
        </label>
      ))}
    </div>
  );
}

/** Onde a camada escolhida aparece nos projetos. Fica junto do desenho para ser vista ao tocar nele. */
export function Notas() {
  return (
    <div className="mx-auto mt-2 grid max-w-[460px] bg-white text-center text-base" aria-live="polite">
      {PECAS.map((p) => (
        <p key={p.l} data-l={p.l} className={s.nota}>
          <strong>{p.nome}:</strong> {p.nota}
        </p>
      ))}
    </div>
  );
}

export function ListaDePecas() {
  return (
    <fieldset className="bg-white">
      <legend className="float-left w-full pb-2 text-base">Toque em uma letra para ver a camada no desenho.</legend>
      {PECAS.map((p) => (
        <label key={p.l} className={`${s.peca} clear-both flex min-h-12 cursor-pointer items-center gap-3.5 border-t border-[#a9b8ee] px-1 py-2`}>
          <input type="radio" name="peca" value={p.l} id={`peca-${p.l}`} defaultChecked={p.l === "a"} className={s.radio} />
          <span data-l={p.l} className={`${s.balao} grid h-[30px] w-[30px] flex-none place-items-center rounded-full border-2 border-[#d3301f] bg-white text-[17px] font-bold uppercase text-[#b3200f]`}>
            {p.l}
          </span>
          <span className="w-[74px] flex-none font-bold">{p.nome}</span>
          <span className="leading-snug">{p.itens}</span>
        </label>
      ))}
    </fieldset>
  );
}

export type Caixa = [titulo: string, detalhe: string];
/** Entrada, processamento e saída de cada sistema. */
export const FLUXOS: Record<ProjetoId, [Caixa[], Caixa, Caixa[]]> = {
  apollo: [
    [["Next.js", "Interface do chat, recebe a resposta por SSE"]],
    ["FastAPI", "JWT, limite de requisições e RAG"],
    [["PostgreSQL", "Dados e memória"], ["Redis", "Memória"], ["ChromaDB", "Busca vetorial"]],
  ],
  inspection: [
    [["Imagem", "OpenCV"], ["Código de barras", "pyzbar"], ["Peso", "Conferência"]],
    ["FastAPI", "Aprova ou rejeita o produto"],
    [["Painel React", "WebSocket"], ["PostgreSQL", "Dados da inspeção"]],
  ],
  "api-task": [[["Requisição", "Log e CORS"]], ["Express", "CRUD em /task com validação"], [["MongoDB", "Persistência com Mongoose"]]],
  "api-users": [
    [["API", "/api/users"], ["Telas", "EJS no servidor"]],
    ["Express", "Hash bcrypt e erros centralizados"],
    [["MongoDB", "Persistência dos usuários"]],
  ],
};

function Bloco({ c, central = false }: { c: Caixa; central?: boolean }) {
  return (
    <div className={`flex min-w-0 flex-1 flex-col justify-center gap-1 border-2 border-[#1238c8] p-2.5 md:p-4 ${central ? "bg-[#1238c8] text-white" : "bg-white"}`}>
      <strong className="text-[17px] leading-tight md:text-[19px]">{c[0]}</strong>
      <span className="text-[14.5px] leading-snug md:text-[15px]">{c[1]}</span>
    </div>
  );
}
const Seta = () => (
  <div className={s.seta} aria-hidden="true">
    <i />
  </div>
);
/** No celular as caixas do mesmo passo ficam lado a lado; no computador, empilhadas. */
const Passo = ({ itens }: { itens: Caixa[] }) => (
  <div className="flex min-w-0 flex-1 gap-2 md:flex-col">
    {itens.map((c) => (
      <Bloco key={c[0]} c={c} />
    ))}
  </div>
);

export function Fluxo({ id }: { id: ProjetoId }) {
  const [entrada, centro, saida] = FLUXOS[id];
  return (
    <div className="flex flex-col md:flex-row" role="group" aria-label="Fluxo dos dados">
      <Passo itens={entrada} />
      <Seta />
      <Bloco c={centro} central />
      <Seta />
      <Passo itens={saida} />
    </div>
  );
}

/** Tabela de uso: prova de onde cada tecnologia foi aplicada. */
export function Matriz({ linha = "border-[#7f98ee]" }: { linha?: string }) {
  return (
    <table className="w-full border-collapse text-left">
      <thead>
        <tr className="align-bottom">
          <th scope="col" className="pb-3 pr-2 font-bold max-[359px]:text-sm">Tecnologia</th>
          {projetos.map((p) => (
            <th key={p.id} scope="col" className="w-[17%] px-1 pb-3 text-center text-[15px] font-bold leading-tight max-[359px]:px-0.5 max-[359px]:text-[11px] md:text-lg">
              {p.nome}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {uso.map((u) => (
          <tr key={u.tec} className={`border-t ${linha}`}>
            <th scope="row" className="h-12 pr-2 text-[17px] font-normal leading-tight max-[359px]:text-sm md:text-lg">{u.tec}</th>
            {projetos.map((p) => (
              <td key={p.id} className={`border-l ${linha} text-center`}>
                {u.em.includes(p.id) ? (
                  <svg viewBox="0 0 24 24" className="mx-auto h-6 w-6" role="img" aria-label="Usa">
                    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
                    <circle cx="12" cy="12" r="5.5" fill="currentColor" />
                  </svg>
                ) : (
                  <span className="sr-only">Não usa</span>
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
