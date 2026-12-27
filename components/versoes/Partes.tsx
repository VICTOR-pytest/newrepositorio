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
        <a href="#topo" className="inline-flex min-h-11 items-center whitespace-nowrap font-display text-[21px] font-extrabold max-[359px]:text-lg md:text-2xl">
          Victor Ramos
        </a>
        <div className="flex gap-4 text-[15px] max-[359px]:gap-2.5 max-[359px]:text-[13px] md:gap-7 md:text-base">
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

export function Elos({ p }: { p: Projeto }) {
  return (
    <div className="flex flex-wrap gap-x-6">
      <a className={elo} href={p.repo} {...fora} aria-label={`Ver código do ${p.nome}`}>Ver código</a>
      {p.demo && (
        <a className={elo} href={p.demo} {...fora} aria-label={`Abrir demo do ${p.nome}`}>Abrir demo</a>
      )}
    </div>
  );
}

/** Problema, decisões e prova de um projeto principal. O marcador e as cores mudam por versão. */
export function Caso({ p, marca, realce = "" }: { p: Projeto; marca: ReactNode; realce?: string }) {
  return (
    <>
      <div>
        <h4 className={`text-xl font-bold ${realce}`}>O problema</h4>
        <p className="mt-1">{p.problema}</p>
      </div>
      <div>
        <h4 className={`text-xl font-bold ${realce}`}>Como resolvi</h4>
        <ul className="mt-2 space-y-2.5">
          {p.decisoes.map((d) => (
            <li key={d} className="flex gap-3">
              <span className="mt-[7px] flex-none" aria-hidden="true">{marca}</span>
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
