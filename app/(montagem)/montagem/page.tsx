import { Montagem } from "@/components/versoes/Montagem";
import { PaginaMontagem, forte, leve, w } from "@/components/versoes/PaginaMontagem";
import { Botoes } from "@/components/versoes/Partes";
import s from "@/components/versoes/montagem.module.css";
import { perfil } from "@/lib/versoes";

export default function Pagina() {
  return (
    <PaginaMontagem
      abertura={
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
      }
    />
  );
}
