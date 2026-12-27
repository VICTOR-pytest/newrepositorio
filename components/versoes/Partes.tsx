import type { ReactNode } from "react";
import { links, type Projeto } from "@/lib/versoes";

const fora = { target: "_blank", rel: "noopener noreferrer" } as const;

export function Topo({ className = "", children }: { className?: string; children?: ReactNode }) {
  return (
    <div className={`sticky top-0 z-40 ${className}`}>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:p-3">
        Pular para o conteúdo
      </a>
      <nav aria-label="Principal" className="mx-auto flex min-h-[60px] max-w-[1160px] items-center justify-between gap-4 px-5 md:min-h-[72px] md:px-10">
        <a href="#topo" className="inline-flex min-h-11 items-center whitespace-nowrap font-display text-[21px] font-extrabold md:text-2xl">
          Victor Ramos
        </a>
        <div className="flex gap-4 text-[15px] md:gap-7 md:text-base">
          {[
            ["#projetos", "Projetos", ""],
            ["#stack", "Stack", ""],
            ["#trajetoria", "Trajetória", "hidden md:inline-flex"],
            ["#contato", "Contato", ""],
          ].map(([href, nome, extra]) => (
            <a key={href} href={href} className={`min-h-11 items-center underline-offset-8 hover:underline ${extra || "inline-flex"}`}>
              {nome}
            </a>
          ))}
        </div>
      </nav>
      {children}
    </div>
  );
}

export function Botoes({ forte, leve }: { forte: string; leve: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a className={forte} href="#projetos">Ver projetos</a>
      <a className={leve} href={links.resume} {...fora}>Currículo</a>
    </div>
  );
}

export function Contatos({ forte, leve }: { forte: string; leve: string }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a className={forte} href={`mailto:${links.email}`}>Enviar e-mail</a>
      <a className={leve} href={links.linkedin} {...fora}>LinkedIn</a>
      <a className={leve} href={links.github} {...fora}>GitHub</a>
      <a className={leve} href={links.resume} {...fora}>Currículo</a>
    </div>
  );
}

const elo = "inline-flex min-h-11 items-center font-bold underline underline-offset-[5px] hover:decoration-[3px]";

/** Links do projeto e os detalhes técnicos, que abrem sem JavaScript. */
export function Acoes({ p }: { p: Projeto }) {
  return (
    <div>
      <div className="flex flex-wrap gap-x-6">
        <a className={elo} href={p.repo} {...fora} aria-label={`Ver código do ${p.nome}`}>Ver código</a>
        {p.demo && (
          <a className={elo} href={p.demo} {...fora} aria-label={`Abrir demo do ${p.nome}`}>Abrir demo</a>
        )}
      </div>
      <details>
        <summary className="min-h-11 py-2 font-bold">Detalhes técnicos</summary>
        <ul className="list-disc space-y-1 pb-2 pl-5 text-base">
          {p.destaques.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      </details>
    </div>
  );
}
