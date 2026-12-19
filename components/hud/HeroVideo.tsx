"use client";

import { useEffect, useState } from "react";

/**
 * Fundo em vídeo do Hero, pensado para não pesar:
 * - celular, "economia de dados" ou reduced-motion: só o poster estático (WebP leve);
 * - desktop: o vídeo (WebM curto em loop) só começa a baixar depois que a página carregou.
 * Vídeo: "Futuristic Circular Dot Animation Background", Chandresh Uike, Pexels (licença Pexels).
 */
export function HeroVideo() {
  const [playVideo, setPlayVideo] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const conn = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    const slow = conn?.saveData || /(^|-)2g|3g/.test(conn?.effectiveType ?? "");
    if (!desktop || calm || slow) return;

    const start = () => setPlayVideo(true);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {playVideo ? (
        <video
          className="h-full w-full object-cover opacity-35"
          src="/media/hero-loop.webm"
          poster="/media/hero-poster.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          className="h-full w-full object-cover opacity-30"
          src="/media/hero-poster.webp"
          alt=""
          decoding="async"
          fetchPriority="low"
        />
      )}
      {/* Escurece e funde com o fundo para o texto continuar legível */}
      <div className="absolute inset-0 bg-gradient-to-r from-void via-void/80 to-void/30" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void to-transparent" />
    </div>
  );
}
