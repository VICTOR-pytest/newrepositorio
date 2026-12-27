import { Console } from "@/components/versoes/Console";
import { Botoes, Caso, Contatos, Elos, Topo } from "@/components/versoes/Partes";
import { Desenho, Fluxo, ListaDePecas, Matriz, Notas } from "@/components/versoes/Prancheta";
import s from "@/components/versoes/prancheta.module.css";
import { aviso, links, menores, perfil, principais, trajetoria } from "@/lib/versoes";

const w = "mx-auto max-w-[1160px] px-5 md:px-10";
const h2 = "font-display text-[42px] font-bold leading-[1.05] md:text-[54px]";
const forte = "inline-flex min-h-[50px] items-center bg-[#1238c8] px-6 text-[17px] font-bold text-white hover:bg-[#0b2590]";
const leve = "inline-flex min-h-[50px] items-center border-2 border-[#1238c8] bg-white px-6 text-[17px] font-bold text-[#1238c8] hover:bg-[#dfe6ff]";
const marca = <span className="block h-3 w-3 rounded-full border-[3px] border-[#d3301f]" />;

const CARIMBO: [string, string][] = [
  ["Responsável", perfil.nome],
  ["Função", perfil.papel],
  ["Formação", "Ciência da Computação, UFFS"],
  ["Local", "Chapecó, Santa Catarina"],
  ["Procura", "Estágio ou backend júnior"],
  ["E-mail", links.email],
];

export default function Prancheta() {
  return (
    <div id="topo">
      <Topo className="border-b border-[#a9b8ee] bg-white text-[#1238c8]" />
      <main id="conteudo">
        <header className={`${s.papel} ${s.heroi} border-b-[3px] border-[#1238c8]`}>
          <div className={`${w} grid grid-cols-1 gap-x-12 gap-y-6 pb-11 pt-8 md:grid-cols-[5fr_6fr] md:grid-rows-[auto_1fr]`}>
            <div className="flex flex-col gap-4">
              <h1 className="font-display text-[clamp(60px,6.4vw,82px)] font-bold leading-[.95] text-[#1238c8]">Victor Ramos</h1>
              <p className="text-[26px] font-bold leading-tight">{perfil.papel}</p>
              <p className="max-w-[460px]">{perfil.intro}</p>
              <Botoes forte={forte} leve={leve} />
            </div>
            <div className="self-center md:col-start-2 md:row-span-2 md:row-start-1">
              <Desenho />
              <Notas />
            </div>
            <ListaDePecas />
          </div>
        </header>

        <section id="projetos" className="pb-10 pt-16">
          <div className={w}>
            <h2 className={h2}>Como cada projeto funciona</h2>
            <p className="mb-9 mt-2.5 max-w-[620px]">O caminho dos dados, as decisões que tomei e o que o código responde em cada caso.</p>
            {principais.map((p) => (
              <article key={p.id} className="border-t-[3px] border-[#1238c8] py-9 md:py-12">
                <h3 className="font-display text-[46px] font-bold leading-none text-[#1238c8] md:text-[60px]">{p.nome}</h3>
                <p className="mt-2 text-xl font-bold">{p.titulo}</p>
                <div className="surge my-7">
                  <Fluxo id={p.id} />
                </div>
                <div className="grid grid-cols-1 gap-x-12 gap-y-8 lg:grid-cols-2">
                  <div className="flex flex-col gap-5">
                    <p>{p.resumo}</p>
                    <Caso p={p} marca={marca} realce="text-[#1238c8]" />
                  </div>
                  <div className="flex flex-col gap-4">
                    <Console p={p} className={s.painel} />
                    <p className="bg-[#dfe6ff] px-4 py-3 font-bold">{p.prova}</p>
                    <div className="text-[#1238c8]">
                      <Elos p={p} />
                    </div>
                  </div>
                </div>
              </article>
            ))}
            <div className="grid grid-cols-1 gap-x-12 border-t-[3px] border-[#1238c8] lg:grid-cols-2">
              {menores.map((p) => (
                <article key={p.id} className="flex flex-col gap-4 border-[#a9b8ee] py-9 max-lg:last:border-t">
                  <h3 className="font-display text-[38px] font-bold leading-none text-[#1238c8]">{p.nome}</h3>
                  <p className="flex-1">{p.resumo}</p>
                  <div className="hidden md:block">
                    <Fluxo id={p.id} />
                  </div>
                  <Console p={p} className={s.painel} />
                  <div className="text-[#1238c8]">
                    <Elos p={p} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="stack" className="bg-[#1238c8] py-[60px] text-white">
          <div className={w}>
            <h2 className={h2}>Onde usei cada tecnologia</h2>
            <p className="mb-8 mt-2.5">Também trabalho com Django, SQL, Git e Linux.</p>
            <Matriz />
          </div>
        </section>

        <section id="trajetoria" className="py-[60px]">
          <div className={w}>
            <h2 className={`${h2} mb-10`}>Trajetória</h2>
            <ol className="grid gap-y-8 md:grid-cols-4">
              {trajetoria.map((t) => (
                <li key={t.quando} className={`${s.cota} pt-4 md:pr-7`}>
                  <h3 className="font-display text-2xl font-bold text-[#1238c8]">{t.quando}</h3>
                  <p className="mt-1">{t.oque}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <footer id="contato" className={`${s.papel} border-t-[3px] border-[#1238c8] py-14`}>
        <div className={w}>
          <div className="border-[3px] border-[#1238c8] bg-white lg:grid lg:grid-cols-[5fr_7fr]">
            <div className="flex flex-col justify-center gap-6 border-[#1238c8] px-5 py-8 max-lg:border-b-[3px] md:p-10 lg:border-r-[3px]">
              <h2 className={`${h2} text-[#1238c8]`}>Vamos conversar</h2>
              <Contatos forte={forte} leve={leve} />
            </div>
            <dl className="grid sm:grid-cols-2">
              {CARIMBO.map(([k, v], i) => (
                <div key={k} className={`border-[#a9b8ee] px-5 py-3.5 sm:odd:border-r ${i ? "border-t" : ""} ${i === 1 ? "sm:border-t-0" : ""}`}>
                  <dt className="text-[15px]">{k}</dt>
                  <dd className="break-words text-lg font-bold leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <p className="mt-6 text-[15px]">{aviso}</p>
        </div>
      </footer>
    </div>
  );
}
