import type { Metadata, Viewport } from "next";
import { Orbitron, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Orbitron({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--font-display", display: "swap" });
const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Victor Ramos — Stark Industries Developer Division",
  description:
    "Portfólio de Victor Ramos, estudante de Ciência da Computação (UFFS) focado em desenvolvimento backend com Node.js, Python, FastAPI e PostgreSQL.",
  openGraph: {
    title: "Victor Ramos — Backend Developer in Progress",
    description: "APIs, sistemas e engenharia de software. Projetos em Node.js, Python, FastAPI e PostgreSQL.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#05080F" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="bg-void font-sans text-ice antialiased">{children}</body>
    </html>
  );
}
