"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type StreakIntensity = "casual" | "regular" | "focused" | "intense";

export const STREAK_INTENSITY_OPTIONS: Record<
  StreakIntensity,
  { label: string; goalXp: number; desc: string }
> = {
  casual: { label: "Santai", goalXp: 30, desc: "30 XP/hari (~5–10 mnt)" },
  regular: { label: "Reguler", goalXp: 60, desc: "60 XP/hari (~15–20 mnt)" },
  focused: { label: "Serius", goalXp: 120, desc: "120 XP/hari (~30 mnt)" },
  intense: { label: "Intensif", goalXp: 200, desc: "200 XP/hari (~45–60 mnt)" },
};

export interface UserSession {
  id: string;
  username: string;
  displayName: string;
  role: "admin" | "user";
}

export interface LessonProgressRecord {
  materialRead: boolean;
  quizPassed: boolean;
  quizScore: number;
  status: "not_started" | "reading" | "quiz" | "practicing" | "completed";
  hintsUsed: number;
  completedAt?: string;
}

interface LabState {
  theme: "light" | "dark";
  user: UserSession | null;
  totalXp: number;
  streakIntensity: StreakIntensity;
  dailyXpGoal: number;
  todayXp: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string | null;
  lastStreakDate: string | null;
  completedLessons: Record<string, LessonProgressRecord>;
  earnedBadges: string[];
  savedCode: Record<string, string>;
  savedNotes: Record<string, string>;
  unlockedPhases: string[];

  setTheme: (theme: "light" | "dark") => void;
  toggleTheme: () => void;
  setUser: (user: UserSession | null) => void;
  resetSessionData: () => void;
  setStreakIntensity: (intensity: StreakIntensity) => void;
  markMaterialRead: (lessonSlug: string) => void;
  markQuizPassed: (lessonSlug: string, score: number) => void;
  saveWorkspaceCode: (lessonSlug: string, code: string) => void;
  saveNote: (lessonSlug: string, note: string) => void;
  completeLesson: (
    lessonSlug: string,
    xpReward: number,
    hintsUsed: number,
    badgeCode?: string,
    nextPhaseId?: string
  ) => void;
  unlockPhase: (phaseId: string) => void;
  hydrateFromServer: (data: {
    totalXp: number;
    streakIntensity?: StreakIntensity;
    dailyXpGoal?: number;
    todayXp?: number;
    currentStreak: number;
    longestStreak?: number;
    lastActiveDate?: string | null;
    lastStreakDate?: string | null;
    completedLessons: Record<string, LessonProgressRecord>;
    earnedBadges: string[];
    savedCode: Record<string, string>;
  }) => void;
  syncToServer: () => Promise<void>;
}

export function getLabRank(xp: number): { title: string; nextXp: number } {
  if (xp >= 3400) return { title: "Deep Learning Pioneer", nextXp: 4200 };
  if (xp >= 2800) return { title: "DL Builder", nextXp: 3400 };
  if (xp >= 2000) return { title: "ML Engineer", nextXp: 2800 };
  if (xp >= 1500) return { title: "Data Explorer", nextXp: 2000 };
  if (xp >= 1000) return { title: "AI Mathematician", nextXp: 1500 };
  if (xp >= 650) return { title: "Problem Solver", nextXp: 1000 };
  if (xp >= 350) return { title: "Python Builder", nextXp: 650 };
  if (xp >= 140) return { title: "Algorithm Architect", nextXp: 350 };
  return { title: "Logic Initiate", nextXp: 140 };
}

export const useLabStore = create<LabState>()(
  persist(
    (set, get) => ({
      theme: "light",
      user: null,
      totalXp: 0,
      streakIntensity: "regular",
      dailyXpGoal: 60,
      todayXp: 0,
      currentStreak: 0,
      longestStreak: 0,
      lastActiveDate: null,
      lastStreakDate: null,
      completedLessons: {},
      earnedBadges: [],
      savedCode: {},
      savedNotes: {},
      unlockedPhases: ["phase-0"],

      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set({ theme: get().theme === "light" ? "dark" : "light" }),
      setUser: (user) => set({ user }),

      resetSessionData: () =>
        set({
          user: null,
          totalXp: 0,
          streakIntensity: "regular",
          dailyXpGoal: 60,
          todayXp: 0,
          currentStreak: 0,
          longestStreak: 0,
          lastActiveDate: null,
          lastStreakDate: null,
          completedLessons: {},
          earnedBadges: [],
          savedCode: {},
          savedNotes: {},
          unlockedPhases: ["phase-0"],
        }),

      setStreakIntensity: (intensity) => {
        const goal = STREAK_INTENSITY_OPTIONS[intensity].goalXp;
        set({ streakIntensity: intensity, dailyXpGoal: goal });
        if (get().user) {
          void get().syncToServer();
        }
      },

      markMaterialRead: (lessonSlug) => {
        const state = get();
        const existing = state.completedLessons[lessonSlug];
        set({
          completedLessons: {
            ...state.completedLessons,
            [lessonSlug]: {
              materialRead: true,
              quizPassed: existing?.quizPassed ?? false,
              quizScore: existing?.quizScore ?? 0,
              status: existing?.status === "completed" ? "completed" : "quiz",
              hintsUsed: existing?.hintsUsed ?? 0,
              completedAt: existing?.completedAt,
            },
          },
        });
        if (get().user) {
          void get().syncToServer();
        }
      },

      markQuizPassed: (lessonSlug, score) => {
        const state = get();
        const existing = state.completedLessons[lessonSlug];
        set({
          completedLessons: {
            ...state.completedLessons,
            [lessonSlug]: {
              materialRead: true,
              quizPassed: true,
              quizScore: Math.max(existing?.quizScore ?? 0, score),
              status: existing?.status === "completed" ? "completed" : "practicing",
              hintsUsed: existing?.hintsUsed ?? 0,
              completedAt: existing?.completedAt,
            },
          },
        });
        if (get().user) {
          void get().syncToServer();
        }
      },

      saveWorkspaceCode: (lessonSlug, code) =>
        set((state) => ({
          savedCode: { ...state.savedCode, [lessonSlug]: code },
        })),

      saveNote: (lessonSlug, note) =>
        set((state) => ({
          savedNotes: { ...state.savedNotes, [lessonSlug]: note },
        })),

      unlockPhase: (phaseId) =>
        set((state) => ({
          unlockedPhases: state.unlockedPhases.includes(phaseId)
            ? state.unlockedPhases
            : [...state.unlockedPhases, phaseId],
        })),

      completeLesson: (lessonSlug, xpReward, hintsUsed, badgeCode, nextPhaseId) => {
        const state = get();
        const existing = state.completedLessons[lessonSlug];
        const alreadyCompleted = existing?.status === "completed";
        const today = new Date().toISOString().slice(0, 10);

        const gainedXp = alreadyCompleted ? 0 : xpReward;
        const baseTodayXp = state.lastActiveDate === today ? state.todayXp : 0;
        const nextTodayXp = baseTodayXp + (gainedXp > 0 ? gainedXp : 10);

        let nextStreak = state.currentStreak;
        let nextLastStreakDate = state.lastStreakDate;

        if (nextTodayXp >= state.dailyXpGoal && state.lastStreakDate !== today) {
          if (state.lastStreakDate) {
            const diffDays = Math.round(
              (new Date(today).getTime() - new Date(state.lastStreakDate).getTime()) /
                (1000 * 60 * 60 * 24)
            );
            nextStreak = diffDays <= 2 ? state.currentStreak + 1 : 1;
          } else {
            nextStreak = 1;
          }
          nextLastStreakDate = today;
        }

        const nextLongest = Math.max(state.longestStreak, nextStreak);
        const nextBadges =
          badgeCode && !state.earnedBadges.includes(badgeCode)
            ? [...state.earnedBadges, badgeCode]
            : state.earnedBadges;

        const nextPhases =
          nextPhaseId && !state.unlockedPhases.includes(nextPhaseId)
            ? [...state.unlockedPhases, nextPhaseId]
            : state.unlockedPhases;

        set({
          totalXp: state.totalXp + gainedXp,
          todayXp: nextTodayXp,
          currentStreak: nextStreak,
          longestStreak: nextLongest,
          lastActiveDate: today,
          lastStreakDate: nextLastStreakDate,
          completedLessons: {
            ...state.completedLessons,
            [lessonSlug]: {
              materialRead: true,
              quizPassed: true,
              quizScore: existing?.quizScore ?? 100,
              status: "completed",
              hintsUsed,
              completedAt: existing?.completedAt || new Date().toISOString(),
            },
          },
          earnedBadges: nextBadges,
          unlockedPhases: nextPhases,
        });

        if (get().user) {
          void get().syncToServer();
        }
      },

      hydrateFromServer: (data) =>
        set(() => {
          const today = new Date().toISOString().slice(0, 10);
          const serverTodayXp = data.lastActiveDate === today ? data.todayXp || 0 : 0;

          return {
            totalXp: data.totalXp,
            streakIntensity: data.streakIntensity || "regular",
            dailyXpGoal: data.dailyXpGoal || 60,
            todayXp: serverTodayXp,
            currentStreak: data.currentStreak,
            longestStreak: data.longestStreak || 0,
            lastActiveDate: data.lastActiveDate || null,
            lastStreakDate: data.lastStreakDate || null,
            completedLessons: data.completedLessons || {},
            earnedBadges: data.earnedBadges || [],
            savedCode: data.savedCode || {},
          };
        }),

      syncToServer: async () => {
        const s = get();
        if (!s.user) return;
        try {
          await fetch("/api/progress", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              totalXp: s.totalXp,
              streakIntensity: s.streakIntensity,
              dailyXpGoal: s.dailyXpGoal,
              todayXp: s.todayXp,
              currentStreak: s.currentStreak,
              longestStreak: s.longestStreak,
              lastActiveDate: s.lastActiveDate,
              lastStreakDate: s.lastStreakDate,
              completedLessons: s.completedLessons,
              earnedBadges: s.earnedBadges,
              savedCode: s.savedCode,
            }),
          });
        } catch {
          // ignore network errors
        }
      },
    }),
    {
      name: "learnpy-lab-storage",
    }
  )
);
