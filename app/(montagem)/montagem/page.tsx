import { Console } from "@/components/versoes/Console";
import { Circuito, Montagem } from "@/components/versoes/Montagem";
import { Botoes, Caso, Contatos, Elos, Topo } from "@/components/versoes/Partes";
import { ReatorFinal } from "@/components/versoes/Peitoral";
import { Matriz } from "@/components/versoes/Prancheta";
import a from "@/components/versoes/armadura.module.css";
import s from "@/components/versoes/montagem.module.css";
import { aviso, links, menores, perfil, principais, trajetoria } from "@/lib/versoes";

const w = "mx-auto max-w-[1160px] px-5 md:px-10";
const h2 = "font-display text-[50px] font-extrabold leading-[.95] md:text-[68px]";
const h3 = "font-display font-extrabold leading-none";
const forte = `${a.corte} inline-flex min-h-[50px] items-center bg-[#f5b82e] px-6 text-[17px] font-bold text-[#3a0508] hover:bg-[#ffd98a]`;
const leve = "inline-flex min-h-[50px] items-center border-2 border-[#ffd98a] px-6 text-[17px] font-bold hover:bg-[#6d0a10]";
const parafuso = <span className="block h-3 w-3 rotate-45 bg-[#f5b82e]" />;

export default function PaginaMontagem() {
  return (
    <div id="topo">
      <Topo className="bg-[#8d0d15]" />
      <main id="conteudo">
        <header className={s.heroi}>
          <div className={`${w} grid grid-cols-1 md:min-h-[640px] md:grid-cols-[5fr_7fr]`}>
            <div className="relative z-10 flex flex-col gap-5 self-center pb-8 pt-8 md:py-11">
              <h1 className="font-display text-[clamp(88px,10.4vw,136px)] font-extrabold leading-[.82]">
                Victor
                <br />
                Ramos
              </h1>
              <p className="text-[27px] font-bold leading-tight text-[#ffd98a]">{perfil.papel}</p>
              <p className="max-w-[420px]">{perfil.intro}</p>
              <Botoes forte={forte} leve={leve} />
            </div>
            <div className="-mx-5 self-end md:-mr-10 md:ml-0">
              <Montagem />
            </div>
          </div>
        </header>

        <section id="projetos">
          {principais.map((p, i) => (
            <article key={p.id} className={i ? `bg-[#a8121b] ${s.vermelho}` : `bg-[#240306] ${s.escuro}`}>
              <div className={`${w} py-14 md:py-20`}>
                {i === 0 && <h2 className={`${h2} mb-12 max-w-[640px] md:mb-16`}>Como cada projeto funciona por dentro</h2>}
                <div className="grid grid-cols-1 items-center gap-x-14 gap-y-7 lg:grid-cols-2">
                  <div className="flex flex-col gap-4">
                    <div>
                      <h3 className={`${h3} text-[64px] text-[#f5b82e] md:text-[92px]`}>{p.nome}</h3>
                      <p className="mt-2 text-[22px] font-bold leading-snug">{p.titulo}</p>
                    </div>
                    <p className="max-w-[520px]">{p.resumo}</p>
                    <div className="text-[#ffd98a]">
                      <Elos p={p} />
                    </div>
                  </div>
                  <div className={`${a.placa} bg-[#f5b82e] p-1.5`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.tela} alt={`Tela do ${p.nome}`} width={1350} height={600} loading="lazy" className={`${a.placa} aspect-[16/9] w-full object-cover object-[38%_0]`} />
                  </div>
                </div>
                <div className="surge my-10 md:my-14">
                  <Circuito id={p.id} />
                </div>
                <div className="grid grid-cols-1 gap-x-14 gap-y-8 lg:grid-cols-2">
                  <div className="flex flex-col gap-5">
                    <Caso p={p} marca={parafuso} realce="text-[#ffd98a]" />
                  </div>
                  <div className="flex flex-col">
                    <Console p={p} className={`${a.painel} flex-1`} />
                    <p className="bg-[#f5b82e] px-4 py-3 font-bold text-[#3a0508]">{p.prova}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
          <div className={`bg-[#f5b82e] py-14 text-[#3a0508] md:py-20 ${s.ouro}`}>
            <div className={`${w} grid grid-cols-1 gap-x-14 gap-y-14 lg:grid-cols-2`}>
              {menores.map((p) => (
                <article key={p.id} className="flex flex-col gap-4">
                  <h3 className={`${h3} text-[50px] md:text-[60px]`}>{p.nome}</h3>
                  <p className="flex-1">{p.resumo}</p>
                  <div className={`${s.estreito} hidden md:block`}>
                    <Circuito id={p.id} />
                  </div>
                  <Console p={p} className={a.painel} />
                  <Elos p={p} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="stack" className="bg-[#240306] py-14 md:py-20">
          <div className={w}>
            <h2 className={h2}>Onde usei cada tecnologia</h2>
            <p className="mb-8 mt-4">Também trabalho com Django, SQL, Git e Linux.</p>
            <div className="[&_td]:text-[#f5b82e] max-[389px]:[&_th]:px-0.5 max-[389px]:[&_th]:text-[12.5px]">
              <Matriz linha="border-[#7a4e1c]" />
            </div>
          </div>
        </section>

        <section id="trajetoria" className="bg-[#6d0a10] py-14 md:py-20">
          <div className={w}>
            <h2 className={`${h2} mb-10`}>Trajetória</h2>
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

      <footer id="contato" className="overflow-hidden bg-[#a8121b] pt-14 md:pt-20">
        <div className={`${w} grid grid-cols-1 items-end gap-x-14 lg:grid-cols-2`}>
          <div className="lg:pb-20">
            <h2 className={`${h2} md:text-[92px]`}>Vamos conversar</h2>
            <p className="mb-6 mt-4 break-words text-xl">{links.email}</p>
            <Contatos forte={forte} leve={leve} />
            <p className="mt-8 text-[15px] text-[#ffe9c2]">{aviso}</p>
          </div>
          <div className="mt-10">
            <ReatorFinal />
          </div>
        </div>
      </footer>
    </div>
  );
}
