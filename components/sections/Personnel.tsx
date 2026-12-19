import { Fingerprint, GraduationCap, ScanLine } from "lucide-react";
import { personnel, profile } from "@/lib/content";
import { Reveal } from "../hud/Reveal";
import { SectionHeader } from "../hud/SectionHeader";

export function Personnel() {
  return (
    <section id="personnel" aria-labelledby="personnel-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeader id="personnel-title" index="01 // DOSSIER" title="Personnel Database // Victor Ramos" />

        <div className="grid gap-6 lg:grid-cols-[18rem_1fr]">
          {/* Cartão de identificação */}
          <Reveal className="hud-panel p-6">
            <div className="relative mx-auto grid aspect-square w-40 place-items-center rounded-full border border-cyan/30">
              <div className="absolute inset-3 rounded-full border border-dashed border-arc/25 spin-slow" />
              <Fingerprint size={64} strokeWidth={1} className="text-cyan/80" aria-hidden="true" />
            </div>
            <p className="mt-6 text-center font-display text-lg font-bold tracking-[0.12em]">{profile.name}</p>
            <p className="hud-label mt-1 text-center">ID: SI-DEV-VR</p>
            <dl className="mt-6 space-y-3 border-t border-arc/10 pt-5 font-mono text-[11px]">
              <div className="flex justify-between gap-4">
                <dt className="text-steel">CLEARANCE</dt>
                <dd className="text-ice">DEVELOPER</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-steel">DIVISION</dt>
                <dd className="text-ice">BACKEND</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-steel">STATUS</dt>
                <dd className="text-cyan">ACTIVE</dd>
              </div>
            </dl>
          </Reveal>

          {/* Registro */}
          <Reveal delay={0.1} className="hud-panel overflow-hidden">
            <div className="flex items-center justify-between border-b border-arc/10 px-6 py-4">
              <span className="hud-label flex items-center gap-2 text-ice">
                <ScanLine size={14} className="text-cyan" aria-hidden="true" /> Intelligence File
              </span>
              <span className="hud-label">Verified</span>
            </div>
            <ul className="divide-y divide-arc/10">
              {personnel.map((p, i) => (
                <li key={p.label} className="group grid gap-2 px-6 py-5 transition-colors hover:bg-arc/[0.04] sm:grid-cols-[12rem_1fr] sm:gap-6">
                  <span className="hud-label flex items-center gap-2">
                    <span className="text-cyan/70">{String(i + 1).padStart(2, "0")}</span>
                    {p.label}
                  </span>
                  <span className="flex items-start gap-3 text-ice/90">
                    {i === 0 && <GraduationCap size={18} className="mt-0.5 shrink-0 text-cyan" aria-hidden="true" />}
                    {p.value}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
