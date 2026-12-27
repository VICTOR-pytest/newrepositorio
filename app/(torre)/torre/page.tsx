import { Cidade } from "@/components/versoes/Cidade";
import { Acoes, Botoes, Contatos, Topo } from "@/components/versoes/Partes";
import s from "@/components/versoes/torre.module.css";
import { aviso, cursos, links, perfil, projetos, stack, trajetoria } from "@/lib/versoes";

const w = "mx-auto max-w-[1160px] px-5 md:px-10";
const h2 = "text-[40px] font-extrabold leading-[1.05] md:text-[46px]";
const forte = "inline-flex min-h-[50px] items-center rounded-lg bg-[#ffd98f] px-6 text-[17px] font-bold text-[#0a1826] hover:bg-[#fff0c4]";
const leve = "inline-flex min-h-[50px] items-center rounded-lg border-2 border-white px-6 text-[17px] font-bold hover:bg-[#1b3550]";
const andar = "border-t-[16px] border-[#ff9f66]";

export default function Torre() {
  const comTela = projetos.filter((p) => p.tela);
  const semTela = projetos.filter((p) => !p.tela);
  return (
    <div id="topo">
      <Topo className="bg-[#0f3557]" />
      <div className={s.poco} aria-hidden="true">
        <div className={s.cabine} />
      </div>
      <main id="conteudo">
        <header className={`${s.ceu} relative h-[930px] overflow-hidden md:h-[max(720px,48.65vw)]`}>
          <Cidade />
          <div className={`${w} relative flex flex-col gap-4 pt-6 md:pt-14`}>
            <h1 className="text-[clamp(52px,7vw,90px)] font-extrabold leading-[.98]">Victor Ramos</h1>
            <p className="text-2xl font-bold leading-tight text-[#ffe3ac]">{perfil.papel}</p>
            <p className="max-w-[440px]">
              {perfil.intro} {perfil.objetivo}
            </p>
            <Botoes forte={forte} leve={leve} />
          </div>
        </header>

        <section id="projetos" className="pb-[72px] pt-14">
          <div className={w}>
            <h2 className={h2}>Cada projeto, um andar</h2>
            <p className="mb-7 mt-2.5 text-[#c4d8ea]">Desça a torre para conhecer um sistema em cada piso.</p>
            {comTela.map((p, i) => (
              <article key={p.id} className={`${andar} surge grid bg-[#1b3550] md:grid-cols-2`}>
                <div className={`flex items-center bg-[#ffd98f] p-[18px] md:p-8 ${i % 2 ? "md:order-2" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.tela} alt={`Tela do ${p.nome}`} width={1350} height={600} loading="lazy" className="h-auto w-full rounded-[10px] border-[6px] border-[#0a1826]" />
                </div>
                <div className="flex flex-col justify-center gap-3 px-5 py-6 md:p-10">
                  <h3 className="text-4xl font-extrabold leading-[1.05]">{p.nome}</h3>
                  <p className="font-bold text-[#ffd98f]">{p.titulo}</p>
                  <p>{p.resumo}</p>
                  <p className="text-base text-[#c4d8ea]">{p.stack}</p>
                  <Acoes p={p} />
                </div>
              </article>
            ))}
            <div className={`${andar} border-b-[16px] grid md:grid-cols-2`}>
              {semTela.map((p, i) => (
                <article key={p.id} className={`flex flex-col gap-2.5 px-5 py-7 md:px-10 md:py-9 ${i ? "bg-[#1b3550]" : "bg-[#24486a]"}`}>
                  <h3 className="text-3xl font-extrabold leading-[1.05]">{p.nome}</h3>
                  <p>{p.resumo}</p>
                  <p className="text-base text-[#c4d8ea]">{p.stack}</p>
                  <Acoes p={p} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="stack" className="bg-[#ffd98f] py-[60px] text-[#0a1826]">
          <div className={w}>
            <h2 className={`${h2} mb-6`}>Stack</h2>
            <div className="grid gap-6 md:grid-cols-4">
              {stack.map((g) => (
                <div key={g.nome} className="surge">
                  <h3 className="text-2xl font-extrabold">{g.nome}</h3>
                  <p className="mt-1.5">{g.itens}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="trajetoria" className="bg-[#1d5676] py-[60px]">
          <div className={w}>
            <h2 className={`${h2} mb-6`}>Trajetória</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {[...trajetoria, { quando: "Cursos", oque: cursos }].map((t) => (
                <div key={t.quando} className="border-t-4 border-[#ff9f66] pt-3.5">
                  <h3 className="text-[22px] font-extrabold text-[#ffd98f]">{t.quando}</h3>
                  <p className="mt-1">{t.oque}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="contato" className="py-[60px]">
        <div className={w}>
          <h2 className={h2}>Vamos conversar</h2>
          <p className="mb-6 mt-3 break-words">{links.email}</p>
          <Contatos forte={forte} leve={leve} />
          <p className="mt-12 text-[15px] text-[#c4d8ea]">{aviso}</p>
        </div>
      </footer>
    </div>
  );
}
