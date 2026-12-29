import Image from "next/image";
import { ExternalLink, Github } from "lucide-react";
import { projects, type Project } from "@/lib/content";
import { ProjectVisual } from "../hud/ProjectVisual";
import { Reveal } from "../hud/Reveal";
import { SectionHeader } from "../hud/SectionHeader";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-arc/25 to-transparent" />
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader
          id="projects-title"
          index="03 // R&D"
          title="Stark Engineering // Project Database"
          subtitle="Sistemas desenvolvidos na divisão. Informações técnicas conferidas no código de cada repositório."
        />
        <div className="space-y-10 md:space-y-14">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project: p, flip }: { project: Project; flip: boolean }) {
  return (
    <Reveal>
      <article aria-labelledby={`${p.id}-title`} className="group hud-panel grid overflow-hidden transition-colors duration-300 hover:border-cyan/35 lg:grid-cols-2">
        {/* Visual */}
        <div className={`relative aspect-[16/9] border-b border-arc/10 lg:aspect-auto lg:min-h-[22rem] lg:border-b-0 ${flip ? "lg:order-2 lg:border-l" : "lg:border-r"}`}>
          {p.image ? (
            <div className="relative h-full w-full overflow-hidden bg-panel">
              <Image
                src={p.image.src}
                alt={p.image.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-left-top opacity-85 transition-transform duration-700 group-hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/80 via-void/10 to-transparent" />
              <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_0_1px_rgba(0,229,255,0.08)]" />
            </div>
          ) : (
            <ProjectVisual kind={p.visual} label={p.name} />
          )}
          <span className="absolute left-4 top-4 rounded-sm border border-cyan/40 bg-void/80 px-2 py-1 font-mono text-[10px] tracking-[0.2em] text-cyan backdrop-blur">
            {p.code}
          </span>
        </div>

        {/* Dados */}
        <div className="flex flex-col p-6 md:p-8">
          <p className="hud-label text-cyan/90">{p.classification}</p>
          <h3 id={`${p.id}-title`} className="mt-3 font-display text-2xl font-bold tracking-[0.06em] md:text-3xl">
            {p.name}
          </h3>
          <p className="mt-4 leading-relaxed text-ice/85">{p.summary}</p>

          <ul className="mt-6 space-y-2.5">
            {p.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm leading-relaxed text-steel">
                <span className="mt-2 h-1 w-3 shrink-0 bg-cyan/70" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tecnologias">
            {p.stack.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="btn-primary px-4 py-2.5 text-[11px]">
              <Github size={15} /> Repositório
              <span className="sr-only"> de {p.name} (abre em nova aba)</span>
            </a>
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noopener noreferrer" className="btn-ghost px-4 py-2.5 text-[11px]">
                <ExternalLink size={15} /> Demo
                <span className="sr-only"> de {p.name} (abre em nova aba)</span>
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
