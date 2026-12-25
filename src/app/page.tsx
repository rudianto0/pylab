"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { CURRICULUM_PHASES } from "@/data/curriculum";
import { useLabStore } from "@/store/useLabStore";
import {
  ArrowRight,
  Blocks,
  BookOpen,
  Brain,
  ClipboardCheck,
  Code2,
  Cpu,
  Moon,
  Sparkles,
  Sun,
} from "lucide-react";

export default function LandingPage() {
  const { theme, toggleTheme, user, setUser } = useLabStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetch("/api/auth")
      .then((r) => r.json())
      .then((data) => {
        if (data?.user) setUser(data.user);
      })
      .catch(() => {});
  }, [setUser]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F6F9] dark:bg-[#0F141E] text-[#1E293B] dark:text-[#E2E8F0]">
      {/* Public Navbar */}
      <header className="sticky top-0 z-30 bg-[#F4F6F9]/90 dark:bg-[#0F141E]/90 backdrop-blur-md border-b border-[#E2E8F0] dark:border-[#263043]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5 font-bold text-base">
            <div className="w-9 h-9 rounded-xl bg-[#3B5BDB] text-white flex items-center justify-center shadow-sm">
              <Cpu className="w-5 h-5" />
            </div>
            <span className="tracking-tight">PY Lab</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle tema"
              className="p-2 rounded-xl bg-white dark:bg-[#171E2C] border border-[#E2E8F0] dark:border-[#263043] text-[#526075] dark:text-[#94A3B8] btn-tactile"
            >
              {mounted && theme === "dark" ? (
                <Sun className="w-4 h-4 text-[#F59E0B]" />
              ) : (
                <Moon className="w-4 h-4 text-[#3B5BDB]" />
              )}
            </button>

            {mounted && user ? (
              <Link
                href={user.role === "admin" ? "/admin/users" : "/dashboard"}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#3B5BDB] hover:bg-[#364FC7] text-white text-sm font-semibold btn-tactile"
              >
                Buka Dashboard <ArrowRight className="w-4 h-4" />
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 rounded-xl bg-white dark:bg-[#171E2C] border border-[#E2E8F0] dark:border-[#263043] text-sm font-semibold hover:border-[#3B5BDB] btn-tactile"
                >
                  Masuk
                </Link>
                <Link
                  href="/register"
                  className="px-4 py-2 rounded-xl bg-[#3B5BDB] hover:bg-[#364FC7] text-white text-sm font-semibold btn-tactile"
                >
                  Daftar Gratis
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-14">
        <section className="rounded-3xl bg-white dark:bg-[#171E2C] border border-[#E2E8F0] dark:border-[#263043] p-7 sm:p-12 shadow-sm">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EDF2FF] dark:bg-[#748FFC]/15 text-[#3B5BDB] dark:text-[#748FFC] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Ergonomic Coding &amp; AI Learning Lab · 100% Gratis di Browser
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.15]">
              Belajar Logika, Algoritma &amp; Python hingga{" "}
              <span className="text-[#3B5BDB] dark:text-[#748FFC]">
                Machine &amp; Deep Learning
              </span>
            </h1>

            <p className="text-base sm:text-[17px] text-[#526075] dark:text-[#94A3B8] leading-[1.6] max-w-[65ch]">
              Dirancang khusus untuk pemula dan non-IT. Tidak langsung dilempar ke kode rumit—setiap
              modul menuntunmu bertahap dari <strong>Bahan Bacaan</strong>,{" "}
              <strong>Kuis Pemahaman</strong>, lalu <strong>Lab Praktik Interaktif</strong>{" "}
              (blok logika, flowchart, Python, hingga Neural Network) langsung dari laptop maupun HP.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={mounted && user ? "/dashboard" : "/register"}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#3B5BDB] hover:bg-[#364FC7] text-white font-semibold text-sm shadow-sm btn-tactile"
              >
                {mounted && user ? "Lanjutkan Belajar" : "Mulai Belajar Sekarang"}{" "}
                <ArrowRight className="w-4 h-4" />
              </Link>
              {(!mounted || !user) && (
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F4F6F9] dark:bg-[#0F141E] border border-[#E2E8F0] dark:border-[#263043] hover:border-[#3B5BDB] font-semibold text-sm btn-tactile"
                >
                  Sudah Punya Akun
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* 3 Pilar Alur Belajar */}
        <section className="space-y-4">
          <div className="space-y-1">
            <h2 className="text-xl sm:text-2xl font-bold">
              Metode Belajar 3 Tahap yang Terbukti Efektif
            </h2>
            <p className="text-sm text-[#526075] dark:text-[#94A3B8]">
              Fondasi teori dibangun dulu agar praktik coding terasa ringan dan menyenangkan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                step: "TAHAP 1",
                icon: BookOpen,
                tint: "bg-[#EBF4FF] dark:bg-[#2B6CB0]/20 text-[#2B6CB0] dark:text-[#748FFC]",
                title: "Baca Materi & Analogi",
                desc: "Artikel bacaan terstruktur bebas jargon berat, dilengkapi analogi dunia nyata, contoh kode, dan rangkuman poin kunci.",
              },
              {
                step: "TAHAP 2",
                icon: ClipboardCheck,
                tint: "bg-[#EEF0FF] dark:bg-[#4C51BF]/20 text-[#4C51BF] dark:text-[#A5B4FC]",
                title: "Kuis Pilihan Ganda",
                desc: "Uji pemahaman singkat sebelum praktik dengan pembahasan langsung agar konsep benar-benar melekat.",
              },
              {
                step: "TAHAP 3",
                icon: Code2,
                tint: "bg-[#ECFDF5] dark:bg-[#34D399]/15 text-[#1E7E5A] dark:text-[#34D399]",
                title: "Lab Praktik Interaktif",
                desc: "Susun blok logika, simulasi flowchart, jalankan Python/NumPy/Scikit-Learn & Neural Network langsung di browser.",
              },
            ].map((card) => (
              <div
                key={card.step}
                className="p-6 rounded-2xl bg-white dark:bg-[#171E2C] border border-[#E2E8F0] dark:border-[#263043] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${card.tint}`}>
                    <card.icon className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-mono font-semibold text-[#526075] dark:text-[#94A3B8]">
                    {card.step}
                  </span>
                </div>
                <h3 className="font-bold text-base">{card.title}</h3>
                <p className="text-sm text-[#526075] dark:text-[#94A3B8] leading-[1.6]">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Pratinjau 9 Fase Kurikulum */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold">
                Kurikulum Lengkap {CURRICULUM_PHASES.length} Fase (Non-IT → AI)
              </h2>
              <p className="text-sm text-[#526075] dark:text-[#94A3B8]">
                Terstruktur berurutan dari logika visual hingga membangun model Machine &amp; Deep Learning.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4C51BF] dark:text-[#A5B4FC]">
              <Brain className="w-4 h-4" /> Termasuk Pyodide + Ekspor Colab
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {CURRICULUM_PHASES.map((phase) => (
              <div
                key={phase.id}
                className="p-4 rounded-2xl bg-white dark:bg-[#171E2C] border border-[#E2E8F0] dark:border-[#263043] flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold ${
                        phase.number >= 6
                          ? "bg-[#EEF0FF] dark:bg-[#4C51BF]/20 text-[#4C51BF] dark:text-[#A5B4FC]"
                          : "bg-[#EDF2FF] dark:bg-[#748FFC]/15 text-[#3B5BDB] dark:text-[#748FFC]"
                      }`}
                    >
                      FASE {phase.number}
                    </span>
                    <span className="text-[11px] font-mono text-[#526075] dark:text-[#94A3B8]">
                      {phase.lessons.length} modul
                    </span>
                  </div>
                  <h3 className="font-bold text-sm">{phase.shortTitle}</h3>
                  <p className="text-xs text-[#526075] dark:text-[#94A3B8] leading-relaxed line-clamp-3">
                    {phase.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#E2E8F0] dark:border-[#263043] flex items-center gap-1.5 text-[11px] text-[#526075] dark:text-[#94A3B8]">
                  <Blocks className="w-3.5 h-3.5 text-[#2B6CB0] shrink-0" />
                  <span className="truncate">{phase.modeSummary}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-[#E2E8F0] dark:border-[#263043] py-6 text-center text-xs text-[#526075] dark:text-[#94A3B8]">
        PY Lab — 100% Free &amp; Open-Source Interactive Python &amp; AI Learning Platform
      </footer>
    </div>
  );
}
