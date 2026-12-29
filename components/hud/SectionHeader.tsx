import { Reveal } from "./Reveal";

type Props = { index: string; title: string; subtitle?: string; id?: string };

export function SectionHeader({ index, title, subtitle, id }: Props) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-4">
        <span className="hud-label text-cyan">{index}</span>
        <span className="h-px flex-1 bg-gradient-to-r from-cyan/50 via-arc/15 to-transparent" />
      </div>
      <h2 id={id} className="mt-5 font-display text-2xl font-bold uppercase tracking-[0.08em] text-ice sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {subtitle && <p className="mt-3 max-w-2xl text-sm leading-relaxed text-steel md:text-base">{subtitle}</p>}
    </Reveal>
  );
}
