import { Intro } from "@/components/Intro";
import { MotionProvider } from "@/components/MotionProvider";
import { Nav } from "@/components/Nav";
import { Arsenal } from "@/components/sections/Arsenal";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { MissionLog } from "@/components/sections/MissionLog";
import { Personnel } from "@/components/sections/Personnel";
import { Projects } from "@/components/sections/Projects";

export default function Home() {
  return (
    <MotionProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:bg-panel focus:px-4 focus:py-2 focus:text-ice"
      >
        Pular para o conteúdo
      </a>
      <Intro />
      <Nav />
      <main id="main">
        <Hero />
        <Personnel />
        <Arsenal />
        <Projects />
        <MissionLog />
        <Contact />
      </main>
      <footer className="border-t border-arc/10 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 text-center font-mono text-[11px] text-steel sm:flex-row sm:text-left">
          <p>© 2026 Victor Ramos · Conceito visual inspirado em ficção científica, sem afiliação com a Marvel.</p>
          <a href="#hero" className="text-cyan hover:text-ice">
            ↑ Voltar ao topo
          </a>
        </div>
      </footer>
    </MotionProvider>
  );
}
