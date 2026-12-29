import { missionLog } from "@/lib/content";
import { Reveal } from "../hud/Reveal";
import { SectionHeader } from "../hud/SectionHeader";

export function MissionLog() {
  return (
    <section id="mission" aria-labelledby="mission-title" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-arc/25 to-transparent" />
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader id="mission-title" index="04 // CHRONICLE" title="Mission Log // Professional Journey" />

        <ol className="relative ml-2 border-l border-arc/20 md:ml-4">
          {missionLog.map((m, i) => (
            <li key={m.code} className="relative pb-10 pl-8 last:pb-0 md:pl-12">
              <span
                className={`absolute -left-[7px] top-1.5 h-3.5 w-3.5 rotate-45 border ${
                  m.status === "ACTIVE" ? "border-cyan bg-cyan shadow-glow" : "border-cyan/60 bg-void"
                }`}
                aria-hidden="true"
              />
              <Reveal delay={i * 0.08} className="hud-panel p-5 md:p-6">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <span className="hud-label text-cyan">{m.code}</span>
                  <span className="hud-label">{m.period}</span>
                  <span
                    className={`ml-auto rounded-sm border px-2 py-0.5 font-mono text-[10px] tracking-[0.2em] ${
                      m.status === "ACTIVE" ? "border-cyan/50 text-cyan" : "border-arc/20 text-steel"
                    }`}
                  >
                    {m.status}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-base font-bold tracking-[0.06em] md:text-lg">{m.title}</h3>
                <p className="mt-1 text-sm text-ice/70">{m.org}</p>
                <p className="mt-3 text-sm leading-relaxed text-steel">{m.description}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
