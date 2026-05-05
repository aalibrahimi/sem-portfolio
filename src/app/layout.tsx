import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

/**
 * Root layout — fonts, metadata, body wiring.
 * Pure black canvas; sections do their own glow work.
 */

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  title: "Sem Seem · Web Developer · CodeWithAli",
  description:
    "Web developer at CodeWithAli. Apps, dashboards, and brand sites for our clients — built end to end.",
  metadataBase: new URL("https://sem.codewithali.com"),
  openGraph: {
    title: "Sem Seem · Web Developer · CodeWithAli",
    description:
      "Apps, dashboards, and brand sites for CodeWithAli's clients.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
