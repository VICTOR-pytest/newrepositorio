import { links, perfil } from "@/lib/versoes";
import { Figura } from "./Montagem";
import s from "./abertura.module.css";

/** Primeira tela que responde quem é, o que faz e como falar, com a armadura em volta. */
export function Abertura() {
  return (
    <header className={s.tela}>
      <h1 className={`${s.nome} font-display font-extrabold`}>
        <span>Victor</span> <span>Ramos</span>
      </h1>
      <p className={`${s.papel} font-display font-extrabold`}>{perfil.papel}</p>
      <div className={s.palco}>
        <Figura id="abre" className="" />
      </div>
      <div className={s.faixa}>
        <p>{perfil.curto}</p>
        <div className={s.botoes}>
          <a className={s.contato} href="#contato">Falar comigo</a>
          <a href="#projetos">Ver projetos</a>
          <a href={links.resume} target="_blank" rel="noopener noreferrer">Currículo</a>
        </div>
      </div>
    </header>
  );
}
