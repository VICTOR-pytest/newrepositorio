import type { Projeto } from "@/lib/versoes";
import s from "./console.module.css";

/** O que entra em cada sistema e o que o código responde, em abas. */
export function Console({ p, className = "" }: { p: Projeto; className?: string }) {
  return (
    <fieldset className={`${s.console} min-w-0 ${className}`}>
      <legend className="sr-only">Exemplos de entrada e resposta do {p.nome}</legend>
      {p.casos.map((c, i) => (
        <input key={c.aba} type="radio" name={`caso-${p.id}`} id={`caso-${p.id}-${i}`} className={s.radio} defaultChecked={i === 0} aria-label={c.aba} />
      ))}
      <div className={s.abas}>
        {p.casos.map((c, i) => (
          <label key={c.aba} htmlFor={`caso-${p.id}-${i}`} className={s.aba}>
            {c.aba}
          </label>
        ))}
      </div>
      <div className={s.casos}>
        {p.casos.map((c) => (
          <div key={c.aba} className={s.caso}>
            <pre className={s.entrada}>{c.entrada}</pre>
            <div className={s.saida}>
              <span className={s.status} data-ok={c.ok}>
                {c.status}
              </span>
              <pre>{c.saida}</pre>
            </div>
          </div>
        ))}
      </div>
    </fieldset>
  );
}
