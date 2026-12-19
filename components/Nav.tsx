"use client";

import { Crosshair, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { nav } from "@/lib/content";
import { HudCursor } from "./HudCursor";

const CURSOR_KEY = "stark-cursor";

export function Nav() {
  const [active, setActive] = useState<string>("hero");
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState(false);
  const [finePointer, setFinePointer] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setFinePointer(mq.matches);
    try {
      setCursor(localStorage.getItem(CURSOR_KEY) === "1");
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const sections = nav.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5] },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const toggleCursor = () => {
    setCursor((c) => {
      try {
        localStorage.setItem(CURSOR_KEY, c ? "0" : "1");
      } catch {
        /* ignore */
      }
      return !c;
    });
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-arc/10 bg-void/75 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5">
          <a href="#hero" className="group flex items-center gap-3" aria-label="Voltar ao início">
            <span className="relative grid h-8 w-8 place-items-center rounded-full border border-cyan/50">
              <span className="h-3 w-3 rounded-full bg-cyan shadow-glow transition-transform group-hover:scale-125" />
            </span>
            <span className="leading-tight">
              <span className="block font-display text-[11px] font-bold tracking-[0.25em] text-ice">STARK INDUSTRIES</span>
              <span className="block font-mono text-[10px] tracking-[0.2em] text-steel">DEV DIVISION // V. RAMOS</span>
            </span>
          </a>

          <nav aria-label="Seções" className="ml-auto hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <a
                key={n.id}
                href={`#${n.id}`}
                aria-current={active === n.id ? "true" : undefined}
                className={`relative px-3 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                  active === n.id ? "text-cyan" : "text-steel hover:text-ice"
                }`}
              >
                {n.label}
                {active === n.id && (
                  <motion.span layoutId="nav-active" className="absolute inset-x-3 -bottom-px h-px bg-cyan shadow-glow" />
                )}
              </a>
            ))}
          </nav>

          {finePointer && (
            <button
              type="button"
              onClick={toggleCursor}
              aria-pressed={cursor}
              title={cursor ? "Desativar cursor HUD" : "Ativar cursor HUD"}
              className={`ml-auto grid h-9 w-9 place-items-center rounded-sm border transition-colors lg:ml-2 ${
                cursor ? "border-cyan/60 text-cyan" : "border-arc/20 text-steel hover:text-ice"
              }`}
            >
              <Crosshair size={16} />
              <span className="sr-only">Cursor HUD</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className={`grid h-9 w-9 place-items-center rounded-sm border border-arc/20 text-ice lg:hidden ${finePointer ? "" : "ml-auto"}`}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
            <span className="sr-only">Menu</span>
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-nav"
              aria-label="Seções"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-arc/10 bg-void/95 lg:hidden"
            >
              <ul className="mx-auto grid max-w-6xl gap-1 px-5 py-4">
                {nav.map((n, i) => (
                  <li key={n.id}>
                    <a
                      href={`#${n.id}`}
                      onClick={() => setOpen(false)}
                      className={`flex items-center gap-4 rounded-sm px-3 py-3 font-mono text-xs uppercase tracking-[0.2em] ${
                        active === n.id ? "bg-arc/10 text-cyan" : "text-steel"
                      }`}
                    >
                      <span className="text-cyan/60">0{i + 1}</span>
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
      {finePointer && cursor && <HudCursor />}
    </>
  );
}
