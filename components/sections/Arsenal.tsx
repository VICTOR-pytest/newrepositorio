import { Boxes, Code2, Database, Server, Wrench, type LucideIcon } from "lucide-react";
import { arsenal } from "@/lib/content";
import { Reveal } from "../hud/Reveal";
import { SectionHeader } from "../hud/SectionHeader";

const icons: Record<string, LucideIcon> = { backend: Server, languages: Code2, database: Database, tools: Wrench };

export function Arsenal() {
  return (
    <section id="arsenal" aria-labelledby="arsenal-title" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-arc/25 to-transparent" />
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          id="arsenal-title"
          index="02 // ARMORY"
          title="Arsenal Tecnológico"
          subtitle="Módulos de engenharia que uso para construir APIs, serviços e sistemas."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {arsenal.map((g, i) => {
            const Icon = icons[g.id] ?? Boxes;
            return (
              <Reveal key={g.id} delay={i * 0.08}>
                <article className="group hud-panel h-full p-6 transition-all duration-300 hover:-translate-y-1 hover:border-cyan/40 hover:shadow-glow">
                <div className="flex items-start justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-sm border border-cyan/30 bg-arc/10 text-cyan transition-transform duration-500 group-hover:rotate-[8deg]">
                    <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="hud-label">{g.code}</span>
                </div>
                <h3 className="mt-6 font-display text-sm font-bold uppercase tracking-[0.2em]">{g.title}</h3>
                <ul className="mt-5 space-y-2">
                  {g.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 font-mono text-[13px] text-ice/85">
                      <span className="h-1.5 w-1.5 rotate-45 bg-cyan/70 transition-colors group-hover:bg-cyan" aria-hidden="true" />
                      {it}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 h-px w-full bg-gradient-to-r from-cyan/40 to-transparent opacity-40 transition-opacity group-hover:opacity-100" />
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
