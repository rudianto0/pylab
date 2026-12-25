"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { CURRICULUM_PHASES } from "@/data/curriculum";
import { useLabStore } from "@/store/useLabStore";
import { Award, CheckCircle2, Lock, Play, Sparkles, Unlock } from "lucide-react";

export default function RoadmapPage() {
  const { completedLessons, unlockedPhases, unlockPhase, earnedBadges } = useLabStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <AppShell>
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            Skill Tree &amp; Roadmap Belajar
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Ikuti berurutan dari Fase 0 (Non-IT) hingga Fase {CURRICULUM_PHASES.length - 1} (Arsitektur Modern &amp; Capstone), atau buka fase tertentu jika sudah menguasai dasarnya.
          </p>
        </div>

        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
          <Award className="w-4 h-4" />
          Badge Terkumpul: {mounted ? earnedBadges.length : 0} / {CURRICULUM_PHASES.length}
        </div>
      </div>

      {/* Vertical Timeline */}
      <div className="space-y-6">
        {CURRICULUM_PHASES.map((phase) => {
          const isUnlocked = !mounted || unlockedPhases.includes(phase.id) || phase.number === 0;
          const doneCount = mounted
            ? phase.lessons.filter((l) => completedLessons[l.slug]?.status === "completed").length
            : 0;

          return (
            <div
              key={phase.id}
              className={`p-5 rounded-2xl border transition ${
                isUnlocked
                  ? "bg-white dark:bg-slate-900/90 border-slate-200 dark:border-slate-800"
                  : "bg-slate-100/60 dark:bg-slate-950/60 border-slate-200/60 dark:border-slate-800/60 opacity-85"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-cyan-500/15 text-cyan-400 border border-cyan-500/30">
                      FASE {phase.number}
                    </span>
                    <span className="text-xs font-mono text-slate-400">
                      Rank: {phase.rankTitle}
                    </span>
                  </div>
                  <h2 className="text-lg font-bold">{phase.title}</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 max-w-2xl">
                    {phase.description}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-emerald-400">
                    {doneCount}/{phase.lessons.length} Selesai
                  </span>
                  {!isUnlocked && (
                    <button
                      type="button"
                      onClick={() => unlockPhase(phase.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-violet-500/20 text-violet-300 border border-violet-500/40 hover:bg-violet-500/30"
                    >
                      <Unlock className="w-3.5 h-3.5" /> Buka Fase (Skip)
                    </button>
                  )}
                </div>
              </div>

              {/* Lessons List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {phase.lessons.map((lesson) => {
                  const done = mounted && completedLessons[lesson.slug]?.status === "completed";

                  if (!isUnlocked) {
                    return (
                      <div
                        key={lesson.slug}
                        className="p-3 rounded-xl bg-slate-200/50 dark:bg-slate-900/40 border border-slate-300/50 dark:border-slate-800/50 flex items-center justify-between gap-2 text-slate-400"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate">{lesson.title}</p>
                          <p className="text-[11px] truncate">{lesson.mode}</p>
                        </div>
                        <Lock className="w-4 h-4 shrink-0" />
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={lesson.slug}
                      href={`/learn/${lesson.slug}`}
                      className={`p-3 rounded-xl border flex items-center justify-between gap-3 transition hover:border-cyan-400/60 ${
                        done
                          ? "bg-emerald-500/10 border-emerald-500/30"
                          : lesson.isBoss
                          ? "bg-violet-500/10 border-violet-500/30"
                          : "bg-slate-50 dark:bg-slate-950/70 border-slate-200 dark:border-slate-800"
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          {lesson.isBoss && (
                            <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                          )}
                          <p className="text-xs sm:text-sm font-semibold truncate">{lesson.title}</p>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          Mode: {lesson.mode} · +{lesson.xpReward} XP
                        </p>
                      </div>

                      {done ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                      ) : (
                        <Play className="w-4 h-4 text-cyan-400 shrink-0" />
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
    </AppShell>
  );
}
