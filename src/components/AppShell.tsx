"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getLabRank, useLabStore } from "@/store/useLabStore";
import {
  Cpu,
  Flame,
  LayoutDashboard,
  LogOut,
  Map,
  Moon,
  Shield,
  Sparkles,
  Sun,
  Terminal,
  User,
} from "lucide-react";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    user,
    setUser,
    resetSessionData,
    hydrateFromServer,
    theme,
    toggleTheme,
    totalXp,
    currentStreak,
    todayXp,
    dailyXpGoal,
    lastActiveDate,
  } = useLabStore();

  const [checking, setChecking] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    let active = true;

    fetch("/api/auth")
      .then((r) => r.json())
      .then(async (data) => {
        if (!active) return;
        if (!data?.user) {
          resetSessionData();
          router.replace("/login");
          return;
        }
        setUser(data.user);
        const progRes = await fetch("/api/progress");
        if (progRes.ok) {
          const progData = await progRes.json();
          if (progData.synced) hydrateFromServer(progData);
        }
        setChecking(false);
      })
      .catch(() => {
        if (active) router.replace("/login");
      });

    return () => {
      active = false;
    };
  }, [router, setUser, resetSessionData, hydrateFromServer]);

  const handleLogout = async () => {
    await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "logout" }),
    });
    resetSessionData();
    router.replace("/login");
  };

  if (checking || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F6F9] dark:bg-[#0F141E]">
        <div className="flex items-center gap-2 text-sm text-[#526075] dark:text-[#94A3B8]">
          <Cpu className="w-5 h-5 text-[#3B5BDB] dark:text-[#748FFC] animate-spin" />
          Memuat ruang belajar LearnPy Lab...
        </div>
      </div>
    );
  }

  const today = new Date().toISOString().slice(0, 10);
  const effectiveTodayXp = lastActiveDate === today ? todayXp : 0;
  const rank = getLabRank(totalXp);

  const navItems = [
    { href: "/dashboard", label: "Belajar", icon: LayoutDashboard },
    { href: "/roadmap", label: "Roadmap", icon: Map },
    { href: "/playground", label: "Sandbox", icon: Terminal },
    { href: "/profile", label: "Profil", icon: User },
    ...(user.role === "admin"
      ? [{ href: "/admin/users", label: "Admin", icon: Shield }]
      : []),
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#F4F6F9] dark:bg-[#0F141E] text-[#1E293B] dark:text-[#E2E8F0]">
      {/* DESKTOP LEFT RAIL SIDEBAR (>= 768px) */}
      <aside className="hidden md:flex md:flex-col md:w-64 md:shrink-0 md:sticky md:top-0 md:h-screen bg-white dark:bg-[#171E2C] border-r border-[#E2E8F0] dark:border-[#263043] p-4 justify-between">
        <div className="space-y-6">
          <Link href="/dashboard" className="flex items-center gap-2.5 px-2 py-1">
            <div className="w-9 h-9 rounded-xl bg-[#3B5BDB] text-white flex items-center justify-center shadow-sm">
              <Cpu className="w-5 h-5" />
            </div>
            <div>
              <span className="font-bold text-base tracking-tight block leading-none">
                LearnPy Lab
              </span>
              <span className="text-[11px] text-[#526075] dark:text-[#94A3B8]">
                Python &amp; AI Studio
              </span>
            </div>
          </Link>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition ${
                    active
                      ? "bg-[#EDF2FF] dark:bg-[#748FFC]/15 text-[#3B5BDB] dark:text-[#748FFC] font-semibold"
                      : "text-[#526075] dark:text-[#94A3B8] hover:bg-[#F4F6F9] dark:hover:bg-[#263043]/60 hover:text-[#1E293B] dark:hover:text-[#E2E8F0]"
                  }`}
                >
                  <item.icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Profile & Theme Controls */}
        <div className="space-y-3 pt-4 border-t border-[#E2E8F0] dark:border-[#263043]">
          <div className="p-3 rounded-xl bg-[#F4F6F9] dark:bg-[#0F141E] border border-[#E2E8F0] dark:border-[#263043] space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold truncate">{user.displayName}</span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FEF7E6] dark:bg-[#F59E0B]/15 text-[#9A5B04] dark:text-[#F59E0B] font-semibold text-[11px]">
                <Flame className="w-3 h-3" /> {currentStreak}d
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px] font-mono text-[#526075] dark:text-[#94A3B8]">
              <span>{rank.title}</span>
              <span className="text-[#3B5BDB] dark:text-[#748FFC] font-semibold">
                {totalXp} XP
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-medium border border-[#E2E8F0] dark:border-[#263043] hover:bg-[#F4F6F9] dark:hover:bg-[#263043] btn-tactile"
            >
              {mounted && theme === "dark" ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#F59E0B]" /> Terang
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#3B5BDB]" /> Gelap
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              title="Keluar"
              className="p-2 rounded-xl border border-[#E2E8F0] dark:border-[#263043] text-[#C53030] dark:text-[#F87171] hover:bg-[#FFF5F5] dark:hover:bg-[#F87171]/15 btn-tactile"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* MOBILE TOP HEADER 2 BARIS (< 768px) */}
      <header className="md:hidden sticky top-0 z-40 bg-[#F4F6F9]/92 dark:bg-[#0F141E]/92 backdrop-blur-md border-b border-[#E2E8F0] dark:border-[#263043] px-3 py-2 space-y-1.5">
        <div className="flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-sm">
            <div className="w-7 h-7 rounded-lg bg-[#3B5BDB] text-white flex items-center justify-center">
              <Cpu className="w-4 h-4" />
            </div>
            <span>LearnPy Lab</span>
          </Link>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle tema"
              className="p-1.5 rounded-lg bg-white dark:bg-[#171E2C] border border-[#E2E8F0] dark:border-[#263043]"
            >
              {mounted && theme === "dark" ? (
                <Sun className="w-4 h-4 text-[#F59E0B]" />
              ) : (
                <Moon className="w-4 h-4 text-[#3B5BDB]" />
              )}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              aria-label="Keluar"
              className="p-1.5 rounded-lg bg-white dark:bg-[#171E2C] border border-[#E2E8F0] dark:border-[#263043] text-[#C53030] dark:text-[#F87171]"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#FEF7E6] dark:bg-[#F59E0B]/15 text-[#9A5B04] dark:text-[#F59E0B] font-semibold">
              <Flame className="w-3 h-3" /> {currentStreak}d
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#EDF2FF] dark:bg-[#748FFC]/15 text-[#3B5BDB] dark:text-[#748FFC] font-semibold font-mono">
              <Sparkles className="w-3 h-3" /> {effectiveTodayXp}/{dailyXpGoal} XP
            </span>
          </div>
          <span className="text-[#526075] dark:text-[#94A3B8] truncate font-medium">
            {user.displayName}
          </span>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 w-full max-w-[1180px] mx-auto px-4 sm:px-6 py-6 pb-24 md:pb-8">
        {children}
      </main>

      {/* MOBILE FLOATING BOTTOM NAVIGATION BAR (< 768px) */}
      <nav className="md:hidden fixed bottom-3 inset-x-3 z-40 rounded-2xl bg-white/95 dark:bg-[#171E2C]/95 backdrop-blur-md border border-[#E2E8F0] dark:border-[#263043] shadow-lg p-1.5">
        <div
          className="grid gap-1"
          style={{ gridTemplateColumns: `repeat(${navItems.length}, minmax(0, 1fr))` }}
        >
          {navItems.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-semibold transition ${
                  active
                    ? "bg-[#EDF2FF] dark:bg-[#748FFC]/15 text-[#3B5BDB] dark:text-[#748FFC]"
                    : "text-[#526075] dark:text-[#94A3B8]"
                }`}
              >
                <item.icon className="w-4 h-4 mb-0.5" />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
