import { Console } from "@/components/versoes/Console";
import { Botoes, Caso, Contatos, Elos, Topo } from "@/components/versoes/Partes";
import { IconeStack, Peitoral, ReatorFinal } from "@/components/versoes/Peitoral";
import s from "@/components/versoes/armadura.module.css";
import { aviso, links, menores, perfil, principais, stack, trajetoria } from "@/lib/versoes";

const w = "mx-auto max-w-[1160px] px-5 md:px-10";
const h2 = "font-display text-[52px] font-extrabold leading-none md:text-[64px]";
const h3 = "font-display font-extrabold leading-none";
const forte = `${s.corte} inline-flex min-h-[50px] items-center bg-[#f5b82e] px-6 text-[17px] font-bold text-[#3a0508] hover:bg-[#ffd98a]`;
const leve = "inline-flex min-h-[50px] items-center border-2 border-[#ffd98a] px-6 text-[17px] font-bold hover:bg-[#6d0a10]";
const parafuso = <span className="block h-3 w-3 rotate-45 bg-[#f5b82e]" />;

export default function Armadura() {
  return (
    <div id="topo">
      <Topo className="bg-[#a8121b]" />
      <main id="conteudo">
        <header className={`${s.fundo} overflow-hidden`}>
          <div className={`${w} grid grid-cols-1 md:min-h-[620px] md:grid-cols-[5fr_6fr]`}>
            <div className="relative z-10 flex flex-col gap-5 self-center pb-6 pt-8 md:pb-11">
              <h1 className="font-display text-[clamp(88px,10.4vw,136px)] font-extrabold leading-[.82]">
                Victor
                <br />
                Ramos
              </h1>
              <p className="text-[27px] font-bold leading-tight text-[#ffd98a]">{perfil.papel}</p>
              <p className="max-w-[440px]">{perfil.intro}</p>
              <Botoes forte={forte} leve={leve} />
            </div>
            <div className="-mx-5 self-end md:ml-0 md:-mr-10 xl:-ml-12 xl:-mr-20">
              <Peitoral />
            </div>
          </div>
        </header>

        <section id="projetos" className="bg-[#3a0508] py-[72px]">
          <div className={w}>
            <h2 className={`${h2} mb-8`}>Projetos</h2>
            <div className="grid grid-cols-1 gap-6 md:gap-8">
              {principais.map((p, i) => (
                <article key={p.id} className={`${s.placa} surge ${i ? "bg-[#6d0a10]" : "bg-[#8d0d15]"}`}>
                  <div className="grid grid-cols-1 lg:grid-cols-2">
                    <div className={`flex flex-col gap-5 px-[22px] pb-7 pt-8 md:p-11 ${i ? "lg:order-2" : ""}`}>
                      <div>
                        <h3 className={`${h3} text-[52px] md:text-[64px]`}>{p.nome}</h3>
                        <p className="mt-2 text-xl font-bold leading-snug text-[#ffd98a]">{p.titulo}</p>
                      </div>
                      <p>{p.resumo}</p>
                      <Caso p={p} marca={parafuso} realce="text-[#ffd98a]" />
                    </div>
                    <div className="flex flex-col bg-[#1c0205]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.tela} alt={`Tela do ${p.nome}`} width={1350} height={600} loading="lazy" className="aspect-[16/10] w-full object-cover object-[38%_0]" />
                      <Console p={p} className={`${s.painel} flex-1`} />
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-2 bg-[#f5b82e] py-4 pl-10 pr-[22px] text-[#3a0508] md:pl-14 md:pr-11">
                    <p className="font-bold">{p.prova}</p>
                    <Elos p={p} />
                  </div>
                </article>
              ))}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
                {menores.map((p) => (
                  <article key={p.id} className={`${s.placa} surge flex flex-col bg-[#f5b82e] text-[#3a0508]`}>
                    <div className="flex flex-1 flex-col gap-2.5 px-[22px] pb-4 pt-8 md:px-11">
                      <h3 className={`${h3} text-[40px]`}>{p.nome}</h3>
                      <p>{p.resumo}</p>
                      <p className="text-base font-bold">{p.stack}</p>
                      <Elos p={p} />
                    </div>
                    <Console p={p} className={`${s.painel} pb-4 pl-4`} />
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="stack" className="bg-[#f5b82e] py-16 text-[#3a0508]">
          <div className={w}>
            <h2 className={`${h2} mb-8`}>Stack</h2>
            <div className="grid gap-x-14 gap-y-9 md:grid-cols-2">
              {stack.map((g) => (
                <div key={g.nome} className="surge flex items-start gap-5 md:gap-7">
                  <IconeStack nome={g.nome} />
                  <div>
                    <h3 className={`${h3} text-[34px]`}>{g.nome}</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {g.itens.map((t) => (
                        <li key={t} className="bg-[#3a0508] px-3 py-1 text-[17px] font-bold text-[#ffd98a]">{t}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="trajetoria" className="bg-[#6d0a10] py-16">
          <div className={w}>
            <h2 className={`${h2} mb-9`}>Trajetória</h2>
            <ol className="grid md:grid-cols-4">
              {trajetoria.map((t) => (
                <li key={t.quando} className="relative border-l-4 border-[#f5b82e] pb-9 pl-8 last:pb-0 md:border-l-0 md:border-t-4 md:pb-0 md:pl-0 md:pr-7 md:pt-8">
                  <span className="absolute -left-[16px] top-0 grid h-7 w-7 place-items-center rounded-full border-4 border-[#f5b82e] bg-[#0f3b4d] md:-top-4 md:left-0" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#c9f6ff]" />
                  </span>
                  <h3 className={`${h3} text-[28px] text-[#ffd98a]`}>{t.quando}</h3>
                  <p className="mt-2">{t.oque}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer id="contato" className="overflow-hidden pt-16">
        <div className={`${w} text-center`}>
          <h2 className={`${h2} md:text-[88px]`}>Vamos conversar</h2>
          <p className="mb-6 mt-4 break-words text-xl">{links.email}</p>
          <div className="flex justify-center [&>div]:justify-center">
            <Contatos forte={forte} leve={leve} />
          </div>
          <p className="mt-8 text-[15px] text-[#ffe9c2]">{aviso}</p>
          <div className="mx-auto mt-10 max-w-[640px]">
            <ReatorFinal />
          </div>
        </div>
      </footer>
    </div>
  );
}
