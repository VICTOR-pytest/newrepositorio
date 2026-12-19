"use client";

import { useEffect, useRef } from "react";

/** Mira HUD opcional. Segue o ponteiro com transform (sem re-render) e cresce sobre links e botões. */
export function HudCursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let x = -100, y = -100, rx = -100, ry = -100, raf = 0;

    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const hot = (e.target as HTMLElement | null)?.closest("a, button, [role='button']");
      ring.current?.setAttribute("data-hot", hot ? "1" : "0");
      if (dot.current) dot.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const tick = () => {
      rx += (x - rx) * (reduce ? 1 : 0.22);
      ry += (y - ry) * (reduce ? 1 : 0.22);
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    document.documentElement.classList.add("cursor-none");
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("cursor-none");
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[200]">
      <div
        ref={ring}
        data-hot="0"
        className="absolute -left-4 -top-4 h-8 w-8 rounded-full border border-cyan/70 transition-[width,height,margin,border-color] duration-200 data-[hot='1']:-ml-2 data-[hot='1']:-mt-2 data-[hot='1']:h-12 data-[hot='1']:w-12 data-[hot='1']:border-ice"
      >
        <span className="absolute left-1/2 top-[-6px] h-2 w-px bg-cyan" />
        <span className="absolute bottom-[-6px] left-1/2 h-2 w-px bg-cyan" />
        <span className="absolute left-[-6px] top-1/2 h-px w-2 bg-cyan" />
        <span className="absolute right-[-6px] top-1/2 h-px w-2 bg-cyan" />
      </div>
      <div ref={dot} className="absolute -left-[2px] -top-[2px] h-1 w-1 rounded-full bg-cyan" />
    </div>
  );
}
