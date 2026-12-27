import type { Metadata, Viewport } from "next";
import { Urbanist } from "next/font/google";
import "../../base.css";
import { perfil } from "@/lib/versoes";

const fonte = Urbanist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Victor Ramos, desenvolvedor backend",
  description: `${perfil.intro} ${perfil.objetivo}`,
};
export const viewport: Viewport = { themeColor: "#0F3557" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fonte.variable}`}>
      <body className="bg-[#0a1826] font-medium text-white overflow-x-hidden font-sans text-lg antialiased">{children}</body>
    </html>
  );
}
