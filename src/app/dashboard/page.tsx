"use client";

import React from "react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { ALL_LESSONS, CURRICULUM_PHASES } from "@/data/curriculum";
import {
  getLabRank,
  STREAK_INTENSITY_OPTIONS,
  type StreakIntensity,
  useLabStore,
} from "@/store/useLabStore";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Flame,
  Lock,
  Play,
  Sparkles,
  Unlock,
} from "lucide-react";

export default function DashboardPage() {
  const {
    user,
    totalXp,
    completedLessons,
    earnedBadges,
    unlockedPhases,
    unlockPhase,
    streakIntensity,
    dailyXpGoal,
    todayXp,
    currentStreak,
    longestStreak,
    lastActiveDate,
    setStreakIntensity,
  } = useLabStore();

  const completedCount = Object.values(completedLessons).filter(
    (l) => l.status === "completed"
  ).length;
  const totalCount = ALL_LESSONS.length;
  const nextLesson =
    ALL_LESSONS.find((l) => completedLessons[l.slug]?.status !== "completed") ||
    ALL_LESSONS[0];
  const rank = getLabRank(totalXp);

  const today = new Date().toISOString().slice(0, 10);
  const effectiveTodayXp = lastActiveDate === today ? todayXp : 0;
  const dailyPct = Math.min(100, Math.round((effectiveTodayXp / (dailyXpGoal || 60)) * 100));

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Top Row: Hero Focus Card + Daily Goal Bento Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Hero Focus Card ("Lanjutkan Belajar") */}
          <section className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#171E2C] border border-[#E2E8F0] dark:border-[#263043] p-6 flex flex-col justify-between gap-5 shadow-sm">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#EDF2FF] dark:bg-[#748FFC]/15 text-[#3B5BDB] dark:text-[#748FFC]">
                  {rank.title}
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#FEF7E6] dark:bg-[#F59E0B]/15 text-[#9A5B04] dark:text-[#F59E0B]">
                  <Flame className="w-3.5 h-3.5" /> {currentStreak} Hari Streak
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Halo, {user?.displayName || "Learner"}!
              </h1>
              <p className="text-sm text-[#526075] dark:text-[#94A3B8] leading-[1.6]">
                Progresmu saat ini <strong>{completedCount} dari {totalCount} modul</strong> selesai.
                Lanjutkan dari modul berikutnya dengan alur Baca Materi → Kuis → Lab Praktik.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E2E8F0] dark:border-[#263043]">
              <div className="min-w-0">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#526075] dark:text-[#94A3B8] block">
                  Modul Selanjutnya
                </span>
                <span className="text-sm font-bold truncate block">{nextLesson.title}</span>
              </div>

              <Link
                href={`/learn/${nextLesson.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#3B5BDB] hover:bg-[#364FC7] text-white font-semibold text-sm shadow-sm btn-tactile shrink-0"
              >
                <Play className="w-4 h-4 fill-current" /> Lanjutkan Modul
              </Link>
            </div>
          </section>

          {/* Daily Goal & Customizable Streak Intensity Card */}
          <section className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#171E2C] border border-[#E2E8F0] dark:border-[#263043] p-6 space-y-4 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-sm font-bold">Target Harian &amp; Daily Streak</h2>
                <p className="text-xs text-[#526075] dark:text-[#94A3B8]">
                  Rekor terbaik: {longestStreak} hari · Badge: {earnedBadges.length}/8
                </p>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#FEF7E6] dark:bg-[#F59E0B]/15 text-[#9A5B04] dark:text-[#F59E0B] text-xs font-mono font-bold">
                <Award className="w-3.5 h-3.5" /> {totalXp} XP
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-[#526075] dark:text-[#94A3B8]">XP Hari Ini</span>
                <span className="font-semibold text-[#3B5BDB] dark:text-[#748FFC]">
                  {effectiveTodayXp} / {dailyXpGoal} XP ({dailyPct}%)
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#EDF2FF] dark:bg-[#263043] overflow-hidden">
                <div
                  className="h-full bg-[#3B5BDB] dark:bg-[#748FFC] rounded-full transition-all"
                  style={{ width: `${dailyPct}%` }}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-medium text-[#526075] dark:text-[#94A3B8] block">
                Atur Intensitas Harian:
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {(Object.keys(STREAK_INTENSITY_OPTIONS) as StreakIntensity[]).map((key) => {
                  const opt = STREAK_INTENSITY_OPTIONS[key];
                  const active = streakIntensity === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setStreakIntensity(key)}
                      className={`px-2 py-1.5 rounded-xl text-[11px] font-semibold border transition btn-tactile ${
                        active
                          ? "bg-[#FEF7E6] dark:bg-[#F59E0B]/15 text-[#9A5B04] dark:text-[#F59E0B] border-[#C27803]/50"
                          : "bg-[#F4F6F9] dark:bg-[#0F141E] text-[#526075] dark:text-[#94A3B8] border-[#E2E8F0] dark:border-[#263043]"
                      }`}
                    >
                      {opt.label}
                      <span className="block text-[9px] font-mono opacity-80">{opt.goalXp} XP</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>
        </div>

        {/* Bento Phase/Unit Cards */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Jalur Belajar (Bento Journey)</h2>
            <Link
              href="/roadmap"
              className="text-xs font-semibold text-[#3B5BDB] dark:text-[#748FFC] hover:underline inline-flex items-center gap-1"
            >
              Lihat Semua Fase <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {CURRICULUM_PHASES.map((phase) => {
              const isUnlocked = unlockedPhases.includes(phase.id) || phase.number === 0;
              const doneInPhase = phase.lessons.filter(
                (l) => completedLessons[l.slug]?.status === "completed"
              ).length;
              const pct = Math.round((doneInPhase / phase.lessons.length) * 100);
              const regularLessons = phase.lessons.filter((l) => !l.isBoss);
              const bossLesson = phase.lessons.find((l) => l.isBoss);

              return (
                <div
                  key={phase.id}
                  className={`rounded-2xl bg-white dark:bg-[#171E2C] border border-[#E2E8F0] dark:border-[#263043] overflow-hidden flex flex-col justify-between shadow-sm ${
                    !isUnlocked ? "opacity-80" : ""
                  }`}
                >
                  {/* Header Kartu */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-bold ${
                              phase.number >= 6
                                ? "bg-[#EEF0FF] dark:bg-[#4C51BF]/20 text-[#4C51BF] dark:text-[#A5B4FC]"
                                : "bg-[#EDF2FF] dark:bg-[#748FFC]/15 text-[#3B5BDB] dark:text-[#748FFC]"
                            }`}
                          >
                            FASE 0{phase.number}
                          </span>
                          <span className="text-[11px] text-[#526075] dark:text-[#94A3B8]">
                            {phase.modeSummary}
                          </span>
                        </div>
                        <h3 className="font-bold text-base">{phase.shortTitle}</h3>
                      </div>

                      {!isUnlocked ? (
                        <button
                          type="button"
                          onClick={() => unlockPhase(phase.id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#EDF2FF] dark:bg-[#748FFC]/15 text-[#3B5BDB] dark:text-[#748FFC] btn-tactile"
                        >
                          <Unlock className="w-3 h-3" /> Buka
                        </button>
                      ) : (
                        <span className="text-xs font-mono font-semibold text-[#1E7E5A] dark:text-[#34D399]">
                          {doneInPhase}/{phase.lessons.length}
                        </span>
                      )}
                    </div>

                    {/* Thin Progress Bar */}
                    <div className="w-full h-1.5 rounded-full bg-[#EDF2FF] dark:bg-[#263043] overflow-hidden">
                      <div
                        className="h-full bg-[#3B5BDB] dark:bg-[#748FFC] rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    {/* Body Kartu: Grid 2x2 Mini-Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {regularLessons.map((lesson) => {
                        const prog = completedLessons[lesson.slug];
                        const done = prog?.status === "completed";

                        if (!isUnlocked) {
                          return (
                            <div
                              key={lesson.slug}
                              className="p-3 rounded-xl bg-[#F4F6F9] dark:bg-[#0F141E] border border-[#E2E8F0] dark:border-[#263043] flex items-center justify-between gap-2 text-[#94A3B8]"
                            >
                              <span className="text-xs font-medium truncate">{lesson.title}</span>
                              <Lock className="w-3.5 h-3.5 shrink-0" />
                            </div>
                          );
                        }

                        return (
                          <Link
                            key={lesson.slug}
                            href={`/learn/${lesson.slug}`}
                            className={`p-3 rounded-xl border flex items-center justify-between gap-2 transition hover:border-[#3B5BDB] btn-tactile ${
                              done
                                ? "bg-[#ECFDF5] dark:bg-[#34D399]/10 border-[#1E7E5A]/30"
                                : "bg-[#F4F6F9] dark:bg-[#0F141E] border-[#E2E8F0] dark:border-[#263043]"
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-semibold truncate">{lesson.title}</p>
                              <p className="text-[10px] text-[#526075] dark:text-[#94A3B8]">
                                Baca · Kuis · Praktik
                              </p>
                            </div>
                            {done ? (
                              <CheckCircle2 className="w-4 h-4 text-[#1E7E5A] dark:text-[#34D399] shrink-0" />
                            ) : (
                              <Play className="w-3.5 h-3.5 text-[#3B5BDB] dark:text-[#748FFC] shrink-0" />
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>

                  {/* Footer Kartu: Boss Challenge Strip */}
                  {bossLesson && (
                    <div
                      className={`px-5 py-3 border-t flex items-center justify-between gap-2 ${
                        isUnlocked
                          ? "bg-[#EDF2FF]/60 dark:bg-[#748FFC]/10 border-[#E2E8F0] dark:border-[#263043]"
                          : "bg-[#F4F6F9] dark:bg-[#0F141E] border-[#E2E8F0] dark:border-[#263043] text-[#94A3B8]"
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <Sparkles className="w-4 h-4 text-[#C27803] dark:text-[#F59E0B] shrink-0" />
                        <span className="text-xs font-bold truncate">{bossLesson.title}</span>
                      </div>
                      {isUnlocked ? (
                        <Link
                          href={`/learn/${bossLesson.slug}`}
                          className="px-3 py-1.5 rounded-lg bg-[#3B5BDB] hover:bg-[#364FC7] text-white text-xs font-semibold btn-tactile shrink-0"
                        >
                          {completedLessons[bossLesson.slug]?.status === "completed"
                            ? "Ulangi Boss"
                            : "Mulai Boss"}
                        </Link>
                      ) : (
                        <Lock className="w-4 h-4 shrink-0" />
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </AppShell>
  );
}
