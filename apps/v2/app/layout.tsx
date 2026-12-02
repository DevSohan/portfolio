import type { Metadata } from "next";
import "@portfolio/sketch-components/styles.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mohammad Sohanur Rahman — Software, Geoinformatics & Research",
  description:
    "Portfolio of Mohammad Sohanur Rahman, a software engineer with a background in geoinformatics, urban planning and research, based in Hamburg.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
