import { Cidade, Terreo } from "@/components/versoes/Cidade";
import { Console } from "@/components/versoes/Console";
import { Botoes, Caso, Contatos, Elos, Topo } from "@/components/versoes/Partes";
import s from "@/components/versoes/torre.module.css";
import { aviso, links, menores, perfil, principais, stack, trajetoria } from "@/lib/versoes";

const w = "mx-auto max-w-[1160px] px-5 md:px-10";
const h2 = "text-[42px] font-extrabold leading-[1.02] md:text-[56px]";
const forte = "inline-flex min-h-[50px] items-center rounded-lg bg-[#ffd98f] px-6 text-[17px] font-bold text-[#0a1826] hover:bg-[#fff0c4]";
const leve = "inline-flex min-h-[50px] items-center rounded-lg border-2 border-white px-6 text-[17px] font-bold hover:bg-[#1b3550]";
const marca = <span className="block h-3 w-3 bg-[#ffd98f]" />;

/** Laje entre andares, com a placa do elevador. */
function Laje({ n }: { n: number }) {
  return (
    <div className="flex items-center gap-3 bg-[#ff9f66] px-5 py-2 text-[#0a1826] md:px-10">
      <svg viewBox="0 0 20 20" className="h-5 w-5" aria-hidden="true">
        <path d="M10 1 L17 9 H3Z M10 19 L3 11 H17Z" fill="currentColor" />
      </svg>
      <span className="text-lg font-extrabold">Andar {n}</span>
    </div>
  );
}

export default function Torre() {
  return (
    <div id="topo">
      <Topo className="bg-[#0f3557]" />
      <div className={s.poco} aria-hidden="true">
        <div className={s.cabine} />
      </div>
      <main id="conteudo">
        <header className={`${s.ceu} relative h-[900px] overflow-hidden max-[380px]:h-[990px] md:h-[max(720px,48.65vw)]`}>
          <Cidade />
          <div className={`${w} relative flex flex-col gap-4 pt-6 md:pt-14`}>
            <h1 className="text-[clamp(56px,7vw,90px)] font-extrabold leading-[.95]">Victor Ramos</h1>
            <p className="text-[26px] font-bold leading-tight text-[#ffe3ac]">{perfil.papel}</p>
            <p className="max-w-[440px]">{perfil.intro}</p>
            <Botoes forte={forte} leve={leve} />
          </div>
        </header>

        <section id="projetos" className="pb-[72px] pt-14">
          <div className={w}>
            <h2 className={h2}>Cada projeto, um andar</h2>
            <p className="mb-8 mt-2.5 text-[#c4d8ea]">Desça a torre para conhecer um sistema em cada piso.</p>
          </div>
          <div className="mx-auto max-w-[1160px] md:px-10">
            {principais.map((p, i) => (
              <article key={p.id} className="bg-[#1b3550]">
                <Laje n={4 - i} />
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className={`flex flex-col gap-5 px-5 py-8 md:p-10 ${i ? "lg:order-2" : ""}`}>
                    <div>
                      <h3 className="text-[46px] font-extrabold leading-none md:text-[56px]">{p.nome}</h3>
                      <p className="mt-2 text-xl font-bold leading-snug text-[#ffd98f]">{p.titulo}</p>
                    </div>
                    <p>{p.resumo}</p>
                    <Caso p={p} marca={marca} realce="text-[#ffd98f]" />
                  </div>
                  <div className="surge flex flex-col gap-4 bg-[#ffd98f] p-4 md:p-7">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.tela} alt={`Tela do ${p.nome}`} width={1350} height={600} loading="lazy" className="aspect-[16/10] w-full rounded-[10px] border-[6px] border-[#0a1826] object-cover object-[38%_0]" />
                    <Console p={p} className={`${s.painel} flex-1 overflow-hidden rounded-[10px]`} />
                  </div>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-1 bg-[#24486a] px-5 py-3 md:px-10">
                  <p className="font-bold">{p.prova}</p>
                  <Elos p={p} />
                </div>
              </article>
            ))}
            <div className="grid grid-cols-1 bg-[#1b3550] lg:grid-cols-2">
              {menores.map((p, i) => (
                <article key={p.id} className="flex flex-col">
                  <Laje n={2 - i} />
                  <div className={`flex flex-1 flex-col gap-3 px-5 py-7 md:px-10 ${i ? "" : "bg-[#24486a]"}`}>
                    <h3 className="text-4xl font-extrabold leading-none">{p.nome}</h3>
                    <p className="flex-1">{p.resumo}</p>
                    <p className="text-base text-[#c4d8ea]">{p.stack}</p>
                    <Elos p={p} />
                  </div>
                  <div className="surge bg-[#ffd98f] p-4 md:p-7">
                    <Console p={p} className={`${s.painel} overflow-hidden rounded-[10px]`} />
                  </div>
                </article>
              ))}
            </div>
            <div className="h-4 bg-[#ff9f66]" />
          </div>
        </section>

        <section id="stack" className="bg-[#1b3550] py-[60px]">
          <div className={w}>
            <h2 className={`${h2} mb-8`}>Stack</h2>
            <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
              {stack.map((g) => (
                <div key={g.nome}>
                  <h3 className="mb-3 text-2xl font-extrabold text-[#ffd98f]">{g.nome}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {g.itens.map((t) => (
                      <li key={t} className={`${s.janela} ${g.itens.length > 4 ? "flex-[1_1_30%]" : "flex-[1_1_40%]"} md:flex-[1_1_90px] text-[17px] font-bold leading-tight`}>{t}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="trajetoria" className="bg-[#ffd98f] py-[60px] text-[#0a1826]">
          <div className={w}>
            <h2 className={`${h2} mb-8`}>Trajetória</h2>
            <ol className="grid md:grid-cols-4">
              {trajetoria.map((t) => (
                <li key={t.quando} className="border-l-[6px] border-[#0a1826] pb-7 pl-5 last:pb-0 md:border-l-0 md:border-t-[6px] md:pb-0 md:pl-0 md:pr-7 md:pt-5">
                  <h3 className="text-2xl font-extrabold">{t.quando}</h3>
                  <p className="mt-1">{t.oque}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer id="contato" className="pt-[60px]">
        <div className={`${w} pb-10`}>
          <h2 className={`${h2} md:text-[72px]`}>Vamos conversar</h2>
          <p className="mb-6 mt-3 break-words text-xl">{links.email}</p>
          <Contatos forte={forte} leve={leve} />
          <p className="mt-8 text-[15px] text-[#c4d8ea]">{aviso}</p>
        </div>
        <Terreo />
      </footer>
    </div>
  );
}
