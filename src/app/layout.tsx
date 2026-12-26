import type { Metadata } from "next";
import "@fontsource/barlow-condensed/500.css";
import "@fontsource/barlow-condensed/600.css";
import "@fontsource/barlow-condensed/700.css";
import "@fontsource/barlow-condensed/800.css";
import "@fontsource/inter/300.css";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/jetbrains-mono/400.css";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: `${portfolioData.shortName} — Cybersecurity & Computer Systems`,
  description:
    "Haziratul Qudsi — Computer Systems student at Universitas Sriwijaya focusing on cybersecurity, penetration testing, and backend integration.",
  openGraph: {
    title: `${portfolioData.shortName} — Cybersecurity & Computer Systems`,
    description:
      "Penetration Testing Intern at Xcode · Computer Systems '24, Universitas Sriwijaya.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full bg-[#0D0D0F] text-[#F7F5F2]">
        {children}
      </body>
    </html>
  );
}
