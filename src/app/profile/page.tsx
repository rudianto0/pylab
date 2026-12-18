"use client";

import React from "react";
import { AppShell } from "@/components/AppShell";
import {
  getLabRank,
  STREAK_INTENSITY_OPTIONS,
  type StreakIntensity,
  useLabStore,
} from "@/store/useLabStore";
import { Award, Flame, Moon, Sun, User } from "lucide-react";

export default function ProfilePage() {
  const {
    user,
    totalXp,
    currentStreak,
    longestStreak,
    streakIntensity,
    setStreakIntensity,
    earnedBadges,
    theme,
    toggleTheme,
  } = useLabStore();

  const rank = getLabRank(totalXp);

  return (
    <AppShell>
      <div className="max-w-3xl space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold">Profil &amp; Preferensi</h1>
          <p className="text-xs sm:text-sm text-[#526075] dark:text-[#94A3B8]">
            Atur target intensitas Daily Streak, tema tampilan, dan lihat pencapaianmu.
          </p>
        </div>

        {/* Account Summary */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#171E2C] border border-[#E2E8F0] dark:border-[#263043] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#EDF2FF] dark:bg-[#748FFC]/15 text-[#3B5BDB] dark:text-[#748FFC] flex items-center justify-center">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-lg font-bold">{user?.displayName}</h2>
              <p className="text-xs font-mono text-[#526075] dark:text-[#94A3B8]">
                @{user?.username} · Role: {user?.role}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#EDF2FF] dark:bg-[#748FFC]/15 text-[#3B5BDB] dark:text-[#748FFC] text-xs font-semibold">
              {rank.title} ({totalXp} XP)
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FEF7E6] dark:bg-[#F59E0B]/15 text-[#9A5B04] dark:text-[#F59E0B] text-xs font-semibold">
              <Flame className="w-3.5 h-3.5" /> {currentStreak}d (Max {longestStreak}d)
            </span>
          </div>
        </div>

        {/* Streak Intensity Setting */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#171E2C] border border-[#E2E8F0] dark:border-[#263043] space-y-3">
          <h3 className="text-sm font-bold">Intensitas Daily Streak</h3>
          <p className="text-xs text-[#526075] dark:text-[#94A3B8]">
            Pilih target XP harian yang paling cocok dengan jadwal belajarmu.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {(Object.keys(STREAK_INTENSITY_OPTIONS) as StreakIntensity[]).map((key) => {
              const opt = STREAK_INTENSITY_OPTIONS[key];
              const active = streakIntensity === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStreakIntensity(key)}
                  className={`p-3.5 rounded-xl border text-left transition btn-tactile ${
                    active
                      ? "bg-[#EDF2FF] dark:bg-[#748FFC]/15 border-[#3B5BDB] dark:border-[#748FFC]"
                      : "bg-[#F4F6F9] dark:bg-[#0F141E] border-[#E2E8F0] dark:border-[#263043]"
                  }`}
                >
                  <div className="font-bold text-sm">{opt.label}</div>
                  <div className="text-xs text-[#526075] dark:text-[#94A3B8]">{opt.desc}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Night Study Toggle */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#171E2C] border border-[#E2E8F0] dark:border-[#263043] flex items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-bold">Mode Tampilan (Night Study)</h3>
            <p className="text-xs text-[#526075] dark:text-[#94A3B8]">
              Light Mode ergonomis untuk siang hari, Dark Mode lembut untuk belajar malam hari.
            </p>
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#EDF2FF] dark:bg-[#748FFC]/15 text-[#3B5BDB] dark:text-[#748FFC] text-xs font-semibold btn-tactile"
          >
            {theme === "dark" ? (
              <>
                <Sun className="w-4 h-4" /> Ganti ke Terang
              </>
            ) : (
              <>
                <Moon className="w-4 h-4" /> Ganti ke Gelap
              </>
            )}
          </button>
        </div>

        {/* Badges */}
        <div className="p-6 rounded-2xl bg-white dark:bg-[#171E2C] border border-[#E2E8F0] dark:border-[#263043] space-y-3">
          <h3 className="text-sm font-bold flex items-center gap-1.5">
            <Award className="w-4 h-4 text-[#C27803]" /> Lencana Fase ({earnedBadges.length}/8)
          </h3>
          {earnedBadges.length === 0 ? (
            <p className="text-xs text-[#526075] dark:text-[#94A3B8]">
              Selesaikan Boss Challenge di akhir tiap fase untuk mengumpulkan lencana.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {earnedBadges.map((b) => (
                <span
                  key={b}
                  className="px-3 py-1 rounded-full bg-[#FEF7E6] dark:bg-[#F59E0B]/15 text-[#9A5B04] dark:text-[#F59E0B] text-xs font-mono font-semibold"
                >
                  {b}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
