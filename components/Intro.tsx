"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { ArcReactor } from "./hud/ArcReactor";

const KEY = "stark-intro-seen";
const LINES = [
  "Inicializando núcleo do sistema...",
  "Arc Reactor: saída estável",
  "Interface holográfica sincronizada",
  "J.A.R.V.I.S.: Bem-vindo à Stark Industries, Developer Division.",
];

/** Abertura em ~3,5 s. Pular com botão, Esc ou Enter. Só na primeira visita da sessão; omitida com reduced-motion. */
export function Intro() {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [step, setStep] = useState(0);

  const finish = useCallback(() => {
    setVisible(false);
    try {
      sessionStorage.setItem(KEY, "1");
    } catch {
      /* storage indisponível: segue sem lembrar */
    }
  }, []);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {
      /* ignore */
    }
    if (seen || reduce) {
      setVisible(false);
      return;
    }
    const timers = [400, 1100, 1800, 2500].map((t, i) => window.setTimeout(() => setStep(i + 1), t));
    timers.push(window.setTimeout(finish, 3700));
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter") finish();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("keydown", onKey);
    };
  }, [reduce, finish]);

  useEffect(() => {
    document.documentElement.style.overflow = visible ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          role="dialog"
          aria-label="Introdução do sistema"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-void"
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="bg-hud-grid mask-fade absolute inset-0 opacity-60" />

          {/* Partículas técnicas */}
          {Array.from({ length: 14 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute h-px w-8 bg-cyan/60"
              style={{ top: `${(i * 37) % 100}%`, left: `${(i * 53) % 100}%` }}
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: [0, 0.8, 0.2], scaleX: 1 }}
              transition={{ duration: 1.4, delay: 0.1 + (i % 7) * 0.08 }}
            />
          ))}

          <motion.div
            className="relative h-48 w-48 sm:h-64 sm:w-64"
            initial={{ opacity: 0, scale: 0.6, filter: "brightness(0.2)" }}
            animate={step >= 1 ? { opacity: 1, scale: 1, filter: "brightness(1)" } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          >
            <ArcReactor className="h-full w-full drop-shadow-[0_0_40px_rgba(0,229,255,0.45)]" />
            <motion.div
              className="absolute inset-[-18%] rounded-full border border-cyan/30"
              initial={{ scale: 0.7, opacity: 0 }}
              animate={step >= 2 ? { scale: 1, opacity: 1 } : {}}
              transition={{ duration: 0.8 }}
            />
          </motion.div>

          <motion.div
            className="mt-10 text-center"
            initial={{ opacity: 0, y: 12 }}
            animate={step >= 3 ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <p className="font-display text-xl font-extrabold tracking-[0.35em] text-ice text-glow sm:text-3xl">STARK INDUSTRIES</p>
            <p className="hud-label mt-2 text-cyan">Developer Division</p>
          </motion.div>

          <div className="mt-8 h-24 w-[min(28rem,86vw)] font-mono text-xs text-steel" aria-live="polite">
            {LINES.slice(0, step).map((l, i) => (
              <motion.p
                key={l}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                className={i === LINES.length - 1 ? "mt-2 text-ice" : ""}
              >
                <span className="text-cyan">&gt;</span> {l}
              </motion.p>
            ))}
          </div>

          <button
            type="button"
            onClick={finish}
            className="btn-ghost absolute bottom-6 right-6 px-4 py-2 text-[11px]"
            autoFocus
          >
            Pular intro <span className="hud-label hidden sm:inline">[Esc]</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
