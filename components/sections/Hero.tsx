"use client";

import { ArrowDownRight, Github, Radio } from "lucide-react";
import { motion } from "motion/react";
import { jarvisStatus, links, profile } from "@/lib/content";
import { ArcReactor } from "../hud/ArcReactor";
import { HeroVideo } from "../hud/HeroVideo";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-title" className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28">
      {/* Atmosfera do laboratório */}
      <HeroVideo />
      <div className="bg-hud-grid mask-fade pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-40 top-1/2 h-[46rem] w-[46rem] -translate-y-1/2 rounded-full bg-arc/10 blur-3xl" />

      {/* Reator ao fundo: decorativo, nunca sobre o texto em telas pequenas */}
      <div className="pointer-events-none absolute right-[-30%] top-1/2 w-[min(110vw,40rem)] -translate-y-1/2 opacity-25 sm:right-[-12%] md:opacity-40 lg:right-[2%] lg:w-[34rem] lg:opacity-90">
        <ArcReactor className="h-auto w-full" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-5 lg:grid-cols-[1.25fr_1fr]">
        <div className="max-w-2xl">
          <motion.p {...fade(0.05)} className="hud-label flex items-center gap-3 text-cyan">
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-cyan/60" />
              <span className="relative h-2 w-2 rounded-full bg-cyan" />
            </span>
            Stark Industries // Developer Division
          </motion.p>

          <motion.h1
            id="hero-title"
            {...fade(0.15)}
            className="mt-6 font-display text-[clamp(2.6rem,8vw,5.5rem)] font-extrabold leading-[0.95] tracking-[0.04em] text-ice"
          >
            {profile.name.split(" ").map((w) => (
              <span key={w} className="block">
                {w}
              </span>
            ))}
          </motion.h1>

          <motion.p {...fade(0.25)} className="mt-6 font-display text-sm font-bold tracking-[0.28em] text-cyan text-glow md:text-base">
            {profile.role}
          </motion.p>
          <motion.p {...fade(0.32)} className="mt-3 font-mono text-xs leading-relaxed text-steel md:text-sm">
            {profile.tagline}
          </motion.p>
          <motion.p {...fade(0.4)} className="mt-8 max-w-xl border-l-2 border-cyan/50 pl-5 text-lg leading-relaxed text-ice/90 md:text-xl">
            “{profile.pitch}”
          </motion.p>

          <motion.div {...fade(0.5)} className="mt-10 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary">
              Explore my projects <ArrowDownRight size={16} />
            </a>
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="btn-ghost">
              Access my GitHub <Github size={16} />
            </a>
            <a href="#contact" className="btn-ghost">
              Contact me <Radio size={16} />
            </a>
          </motion.div>
        </div>

        {/* Painel J.A.R.V.I.S. */}
        <motion.aside
          aria-label="Status do sistema J.A.R.V.I.S."
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="hud-panel self-end p-5 lg:mb-6 lg:ml-auto lg:w-[22rem]"
        >
          <div className="flex items-center justify-between border-b border-arc/10 pb-3">
            <span className="font-display text-[11px] font-bold tracking-[0.3em] text-ice">J.A.R.V.I.S.</span>
            <span className="font-mono text-[10px] text-cyan">v.26.12</span>
          </div>
          <ul className="mt-4 space-y-3">
            {jarvisStatus.map((s, i) => (
              <motion.li
                key={s}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.12 }}
                className="flex items-center justify-between gap-4 font-mono text-[11px] tracking-[0.14em]"
              >
                <span className="text-ice/85">{s}</span>
                <span className={`shrink-0 ${i === jarvisStatus.length - 1 ? "text-cyan text-glow" : "text-arc/80"}`}>
                  {i === jarvisStatus.length - 1 ? "● OPEN" : "● OK"}
                </span>
              </motion.li>
            ))}
          </ul>
          <div className="mt-5 h-1 overflow-hidden rounded-full bg-arc/10">
            <motion.div
              className="h-full bg-gradient-to-r from-deep via-arc to-cyan"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.6, delay: 0.9, ease: "easeOut" }}
            />
          </div>
          <p className="mt-3 font-mono text-[10px] text-steel">
            &gt; perfil carregado<span className="blink">_</span>
          </p>
        </motion.aside>
      </div>
    </section>
  );
}
