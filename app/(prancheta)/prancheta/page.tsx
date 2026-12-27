import { Acoes, Botoes, Contatos, Topo } from "@/components/versoes/Partes";
import { Desenho, Fluxo, ListaDePecas, Notas } from "@/components/versoes/Prancheta";
import s from "@/components/versoes/prancheta.module.css";
import { aviso, cursos, links, perfil, projetos, stack, trajetoria } from "@/lib/versoes";

const w = "mx-auto max-w-[1160px] px-5 md:px-10";
const h2 = "font-display text-[40px] font-bold leading-[1.05] md:text-[46px]";
const forte = "inline-flex min-h-[50px] items-center bg-[#1238c8] px-6 text-[17px] font-bold text-white hover:bg-[#0b2590]";
const leve = "inline-flex min-h-[50px] items-center border-2 border-[#1238c8] bg-white px-6 text-[17px] font-bold text-[#1238c8] hover:bg-[#dfe6ff]";

export default function Prancheta() {
  return (
    <div id="topo">
      <Topo className="border-b border-[#a9b8ee] bg-white text-[#1238c8]" />
      <main id="conteudo">
        <header className={`${s.papel} ${s.heroi} border-b-[3px] border-[#1238c8]`}>
          <div className={`${w} grid gap-x-12 gap-y-6 pb-11 pt-8 md:grid-cols-[5fr_6fr] md:grid-rows-[auto_1fr]`}>
            <div className="flex flex-col gap-4">
              <h1 className="font-display text-[clamp(54px,6.4vw,82px)] font-bold leading-[.95] text-[#1238c8]">Victor Ramos</h1>
              <p className="text-2xl font-bold leading-tight">{perfil.papel}</p>
              <p className="max-w-[460px]">
                {perfil.intro} {perfil.objetivo}
              </p>
              <Botoes forte={forte} leve={leve} />
            </div>
            <div className="self-center md:col-start-2 md:row-span-2 md:row-start-1">
              <Desenho />
              <Notas />
            </div>
            <ListaDePecas />
          </div>
        </header>

        <section id="projetos" className="pb-6 pt-16">
          <div className={w}>
            <h2 className={h2}>Como cada projeto funciona</h2>
            <p className="mb-8 mt-2.5">O caminho dos dados em cada sistema, da entrada até o banco.</p>
            {projetos.map((p) => (
              <article key={p.id} className="surge grid items-center gap-x-12 gap-y-6 border-t-2 border-[#1238c8] py-8 md:grid-cols-[4fr_7fr] md:py-11">
                <div className="flex flex-col gap-2.5">
                  <h3 className="font-display text-4xl font-bold leading-[1.05] text-[#1238c8]">{p.nome}</h3>
                  <p className="font-bold">{p.titulo}</p>
                  <p>{p.resumo}</p>
                  <Acoes p={p} />
                </div>
                <Fluxo id={p.id} />
              </article>
            ))}
          </div>
        </section>

        <section id="stack" className="bg-[#1238c8] py-[60px] text-white">
          <div className={w}>
            <h2 className={`${h2} mb-6`}>Stack</h2>
            <div className="grid md:grid-cols-4">
              {stack.map((g) => (
                <div key={g.nome} className="border border-[#7f98ee] p-[22px]">
                  <h3 className="font-display text-[23px] font-bold">{g.nome}</h3>
                  <p className="mt-1.5 text-[#dfe6ff]">{g.itens}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="trajetoria" className="py-[60px]">
          <div className={w}>
            <h2 className={`${h2} mb-6`}>Trajetória</h2>
            <ul>
              {[...trajetoria, { quando: "Cursos", oque: cursos }].map((t) => (
                <li key={t.quando} className="flex flex-wrap gap-x-7 gap-y-0.5 border-t border-[#a9b8ee] py-4">
                  <strong className="w-[150px] text-[#1238c8]">{t.quando}</strong>
                  <span className="flex-[1_1_240px]">{t.oque}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer id="contato" className="border-t-[3px] border-[#1238c8] bg-[#dfe6ff] py-14">
        <div className={w}>
          <h2 className={`${h2} text-[#1238c8]`}>Vamos conversar</h2>
          <p className="mb-6 mt-3 break-words">{links.email}</p>
          <Contatos forte={forte} leve={leve} />
          <p className="mt-12 text-[15px]">{aviso}</p>
        </div>
      </footer>
    </div>
  );
}
