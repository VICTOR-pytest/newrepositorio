import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Semi_Condensed } from "next/font/google";
import "../../base.css";
import { perfil } from "@/lib/versoes";

const display = Barlow_Semi_Condensed({ subsets: ["latin"], weight: "700", variable: "--font-display" });
const sans = Barlow({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Victor Ramos, desenvolvedor backend",
  description: `${perfil.intro} ${perfil.objetivo}`,
};
export const viewport: Viewport = { themeColor: "#FFFFFF" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${sans.variable}`}>
      <body className="bg-white text-[#0d1c55] overflow-x-hidden font-sans text-lg antialiased">{children}</body>
    </html>
  );
}
