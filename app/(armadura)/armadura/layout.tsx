import type { Metadata, Viewport } from "next";
import { Saira, Saira_Condensed } from "next/font/google";
import "../../base.css";
import { perfil } from "@/lib/versoes";

const display = Saira_Condensed({ subsets: ["latin"], weight: "800", variable: "--font-display" });
const sans = Saira({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Victor Ramos, desenvolvedor backend",
  description: `${perfil.intro} ${perfil.objetivo}`,
};
export const viewport: Viewport = { themeColor: "#A8121B" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${sans.variable}`}>
      <body className="bg-[#a8121b] text-white overflow-x-hidden font-sans text-lg antialiased">{children}</body>
    </html>
  );
}
