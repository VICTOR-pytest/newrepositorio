import { Acoes, Botoes, Contatos, Topo } from "@/components/versoes/Partes";
import { Peitoral } from "@/components/versoes/Peitoral";
import s from "@/components/versoes/armadura.module.css";
import { aviso, cursos, links, perfil, projetos, stack, trajetoria } from "@/lib/versoes";

const w = "mx-auto max-w-[1160px] px-5 md:px-10";
const h2 = "font-display text-5xl font-extrabold leading-none md:text-[56px]";
const h3 = "font-display font-extrabold leading-none";
const forte = `${s.corte} inline-flex min-h-[50px] items-center bg-[#f5b82e] px-6 text-[17px] font-bold text-[#3a0508] hover:bg-[#ffd98a]`;
const leve = "inline-flex min-h-[50px] items-center border-2 border-[#ffd98a] px-6 text-[17px] font-bold hover:bg-[#6d0a10]";

export default function Armadura() {
  return (
    <div id="topo">
      <Topo className="bg-[#a8121b]" />
      <main id="conteudo">
        <header className="overflow-hidden">
          <div className={`${w} grid md:min-h-[600px] md:grid-cols-[5fr_6fr]`}>
            <div className="flex flex-col gap-5 self-center py-9 md:pb-11">
              <h1 className="font-display text-[clamp(76px,10.4vw,136px)] font-extrabold leading-[.82]">
                Victor
                <br />
                Ramos
              </h1>
              <p className="text-[25px] font-bold leading-tight text-[#ffd98a]">{perfil.papel}</p>
              <p className="max-w-[440px]">
                {perfil.intro} {perfil.objetivo}
              </p>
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
            <div className="grid items-start gap-5 md:grid-cols-2">
              {projetos.map((p, i) =>
                p.tela ? (
                  <article key={p.id} className={`${s.placa} surge ${i ? "bg-[#6d0a10]" : "bg-[#8d0d15]"}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.tela} alt={`Tela do ${p.nome}`} width={1350} height={600} loading="lazy" className="aspect-[2/1] w-full object-cover object-left-top" />
                    <div className="flex flex-col gap-3 px-[22px] pb-8 pt-7 md:px-11">
                      <h3 className={`${h3} text-[42px]`}>{p.nome}</h3>
                      <p className="font-bold text-[#ffd98a]">{p.titulo}</p>
                      <p>{p.resumo}</p>
                      <p className="text-base text-[#ffe9c2]">{p.stack}</p>
                      <Acoes p={p} />
                    </div>
                  </article>
                ) : (
                  <article key={p.id} className={`${s.placa} surge flex flex-col gap-2.5 bg-[#f5b82e] px-[22px] py-8 text-[#3a0508] md:px-11`}>
                    <h3 className={`${h3} text-4xl`}>{p.nome}</h3>
                    <p>{p.resumo}</p>
                    <p className="text-base font-bold">{p.stack}</p>
                    <Acoes p={p} />
                  </article>
                ),
              )}
            </div>
          </div>
        </section>

        <section id="stack" className="bg-[#f5b82e] py-16 text-[#3a0508]">
          <div className={w}>
            <h2 className={`${h2} mb-7`}>Stack</h2>
            <div className="grid gap-7 md:grid-cols-4">
              {stack.map((g) => (
                <div key={g.nome} className="surge border-t-4 border-[#3a0508] pt-3.5">
                  <h3 className={`${h3} text-[28px]`}>{g.nome}</h3>
                  <p className="mt-2">{g.itens}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="trajetoria" className="bg-[#6d0a10] py-16">
          <div className={w}>
            <h2 className={`${h2} mb-7`}>Trajetória</h2>
            <ul className="text-xl">
              {[...trajetoria, { quando: "Cursos", oque: cursos }].map((t) => (
                <li key={t.quando} className="flex flex-wrap gap-x-7 gap-y-1 border-t-2 border-[#c4161f] py-4">
                  <span className="w-[170px] font-bold text-[#ffd98a]">{t.quando}</span>
                  <span className="flex-[1_1_240px]">{t.oque}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer id="contato" className="py-16">
        <div className={w}>
          <h2 className={h2}>Vamos conversar</h2>
          <p className="mb-6 mt-3 break-words">{links.email}</p>
          <Contatos forte={forte} leve={leve} />
          <p className="mt-12 text-[15px] text-[#ffe9c2]">{aviso}</p>
        </div>
      </footer>
    </div>
  );
}
