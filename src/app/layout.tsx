import type { Metadata } from "next";
import "./globals.css";
import { ThemeSync } from "@/components/ThemeSync";

export const metadata: Metadata = {
  title: "LearnPy Lab — Belajar Logika, Algoritma, Python & AI",
  description:
    "Laboratorium interaktif belajar pemrograman dari nol hingga Machine Learning & Deep Learning dengan gaya Nordic Calm.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col bg-[#F4F6F9] dark:bg-[#0F141E] text-[#1E293B] dark:text-[#E2E8F0]">
        <ThemeSync />
        {children}
      </body>
    </html>
  );
}
