import type { Metadata } from "next";
import { Caveat, Inter, Newsreader } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

// next/font downloads Inter at build time and serves it from our own site.
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Titles (Margin notes, 2026-12-15). Newsreader's optical sizes keep it sturdy at 18 px and refined at 32 px.
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  weight: "variable",
  axes: ["opsz"],
  display: "swap",
});

// The student's own note only, in their own hand. Never instructions or labels (DESIGN.md).
const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Momentum",
  description: "Turn an assignment brief into steps and work through them one at a time.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${newsreader.variable} ${caveat.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
