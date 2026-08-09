import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Victor Ramos — Portfolio",
  description: "Backend & AI Engineer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
