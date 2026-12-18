"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getLabRank, useLabStore } from "@/store/useLabStore";
import { Cpu, Flame, LogOut, Map, Moon, Shield, Sparkles, Sun, Terminal, User } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const { theme, toggleTheme, totalXp, currentStreak, user, resetSessionData } = useLabStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme, mounted]);

  const handleLogout = async () => {
    await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "logout" }),
    });
    resetSessionData();
  };

  const rank = getLabRank(totalXp);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800/90 bg-white/90 dark:bg-[#0B1020]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-base tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center text-white">
              <Cpu className="w-5 h-5" />
            </div>
            <span className="bg-gradient-to-r from-cyan-600 to-violet-600 dark:from-cyan-400 dark:to-violet-400 bg-clip-text text-transparent">
              LearnPy Lab
            </span>
          </Link>

          {mounted && user && (
            <nav className="hidden md:flex items-center gap-1 text-sm">
              <Link
                href="/roadmap"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition ${
                  pathname === "/roadmap"
                    ? "bg-cyan-500/15 text-cyan-700 dark:text-cyan-400 font-semibold"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                }`}
              >
                <Map className="w-4 h-4" /> Roadmap
              </Link>
              <Link
                href="/playground"
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition ${
                  pathname === "/playground"
                    ? "bg-violet-500/15 text-violet-700 dark:text-violet-400 font-semibold"
                    : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                }`}
              >
                <Terminal className="w-4 h-4" /> Sandbox Bebas
              </Link>
              {user.role === "admin" && (
                <Link
                  href="/admin/users"
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition ${
                    pathname === "/admin/users"
                      ? "bg-amber-500/15 text-amber-700 dark:text-amber-400 font-semibold"
                      : "text-amber-600 dark:text-amber-400 hover:bg-amber-500/10"
                  }`}
                >
                  <Shield className="w-4 h-4" /> Admin Users
                </Link>
              )}
            </nav>
          )}
        </div>

        <div className="flex items-center gap-2">
          {mounted && user && (
            <>
              <div
                title="Daily Streak"
                className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 text-xs font-semibold"
              >
                <Flame className="w-3.5 h-3.5" /> {currentStreak}d
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-700 dark:text-cyan-400 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{totalXp} XP</span>
                <span className="hidden lg:inline text-slate-500 dark:text-slate-400">
                  · {rank.title}
                </span>
              </div>

              {user.role === "admin" && (
                <Link
                  href="/admin/users"
                  className="md:hidden p-2 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-600 dark:text-amber-400"
                  aria-label="Admin Users"
                >
                  <Shield className="w-4 h-4" />
                </Link>
              )}
            </>
          )}

          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {mounted && theme === "dark" ? (
              <Sun className="w-4 h-4" />
            ) : (
              <Moon className="w-4 h-4" />
            )}
          </button>

          {mounted && user && (
            <div className="flex items-center gap-1.5">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200">
                <User className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                <span className="hidden sm:inline">{user.displayName}</span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                title="Keluar"
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
