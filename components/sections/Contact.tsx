import { FileText, Github, Linkedin, Mail, type LucideIcon } from "lucide-react";
import { links } from "@/lib/content";
import { Reveal } from "../hud/Reveal";
import { SectionHeader } from "../hud/SectionHeader";

type Channel = { id: string; label: string; handle: string; href: string; icon: LucideIcon; external: boolean };

export function Contact() {
  // Canais sem valor configurado não aparecem, para nunca haver link vazio.
  const channels: Channel[] = [
    { id: "github", label: "GitHub", handle: "VICTOR-pytest", href: links.github, icon: Github, external: true },
    { id: "linkedin", label: "LinkedIn", handle: "htvictor-ramos-backend", href: links.linkedin, icon: Linkedin, external: true },
    ...(links.email
      ? [{ id: "email", label: "E-mail", handle: links.email, href: `mailto:${links.email}`, icon: Mail, external: false }]
      : []),
    ...(links.resume
      ? [{ id: "resume", label: "Currículo", handle: "PDF", href: links.resume, icon: FileText, external: true }]
      : []),
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-arc/25 to-transparent" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-arc/10 blur-3xl" />
      <div className="relative mx-auto max-w-6xl px-5">
        <SectionHeader
          id="contact-title"
          index="05 // UPLINK"
          title="Establish Connection"
          subtitle="Aberto a oportunidades em desenvolvimento backend. Escolha um canal para iniciar a comunicação."
        />

        <Reveal className="hud-panel mx-auto max-w-3xl overflow-hidden">
          <div className="flex items-center gap-3 border-b border-arc/10 px-5 py-3">
            <span className="h-2 w-2 rounded-full bg-cyan shadow-glow" aria-hidden="true" />
            <span className="hud-label text-ice">J.A.R.V.I.S. // Comms Console</span>
            <span className="hud-label ml-auto hidden sm:inline">Secure channel</span>
          </div>

          <div className="space-y-1.5 px-5 py-5 font-mono text-[13px] leading-relaxed">
            <p className="text-steel">
              <span className="text-cyan">jarvis&gt;</span> Canais de comunicação disponíveis com Victor Ramos:
            </p>
            <p className="text-steel">
              <span className="text-cyan">jarvis&gt;</span> {channels.length} canal(is) online. Selecione para conectar.
            </p>
          </div>

          <ul className="grid gap-px bg-arc/10 sm:grid-cols-2">
            {channels.map((c) => (
              <li key={c.id} className="bg-panel">
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 px-5 py-5 transition-colors hover:bg-arc/[0.07] focus-visible:bg-arc/[0.07] focus-visible:outline-none"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-sm border border-cyan/30 text-cyan transition-all group-hover:border-cyan group-hover:shadow-glow">
                    <c.icon size={20} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-xs font-bold tracking-[0.2em]">{c.label}</span>
                    <span className="block truncate font-mono text-xs text-steel group-hover:text-ice">{c.handle}</span>
                  </span>
                  <span className="hud-label ml-auto text-cyan/0 transition-colors group-hover:text-cyan">Connect →</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
