"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLabStore } from "@/store/useLabStore";
import { ArrowLeft, Cpu, LogIn, XCircle } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { setUser, hydrateFromServer } = useLabStore();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "login", username, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal masuk.");
        setLoading(false);
        return;
      }

      setUser(data.user);
      const progRes = await fetch("/api/progress");
      if (progRes.ok) {
        const progData = await progRes.json();
        if (progData.synced) hydrateFromServer(progData);
      }

      router.replace(data.user.role === "admin" ? "/admin/users" : "/dashboard");
    } catch {
      setError("Gagal terhubung ke server.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-[#F4F6F9] dark:bg-[#0F141E] text-[#1E293B] dark:text-[#E2E8F0]">
      <div className="w-full max-w-md space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#526075] dark:text-[#94A3B8] hover:text-[#3B5BDB]"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Beranda
        </Link>

        <div className="rounded-3xl bg-white dark:bg-[#171E2C] border border-[#E2E8F0] dark:border-[#263043] p-7 sm:p-8 shadow-sm space-y-6">
          <div className="space-y-2 text-center">
            <div className="w-11 h-11 rounded-2xl bg-[#3B5BDB] text-white flex items-center justify-center mx-auto shadow-sm">
              <Cpu className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-extrabold">Masuk ke LearnPy Lab</h1>
            <p className="text-xs text-[#526075] dark:text-[#94A3B8]">
              Lanjutkan progres belajar, kuis, dan daily streak kamu.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#526075] dark:text-[#94A3B8] mb-1.5">
                Username
              </label>
              <input
                type="text"
                placeholder="Masukkan username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F6F9] dark:bg-[#0F141E] border border-[#E2E8F0] dark:border-[#263043] focus:border-[#3B5BDB] focus:outline-none text-sm font-mono"
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-[#526075] dark:text-[#94A3B8]">
                  Password
                </label>
                <Link
                  href="/recover"
                  className="text-xs font-medium text-[#2B6CB0] dark:text-[#748FFC] hover:underline"
                >
                  Lupa password?
                </Link>
              </div>
              <input
                type="password"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F6F9] dark:bg-[#0F141E] border border-[#E2E8F0] dark:border-[#263043] focus:border-[#3B5BDB] focus:outline-none text-sm"
                required
              />
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-[#FFF5F5] dark:bg-[#F87171]/15 border border-[#C53030]/30 text-[#C53030] dark:text-[#F87171] text-xs flex items-center gap-2">
                <XCircle className="w-4 h-4 shrink-0" /> {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-[#3B5BDB] hover:bg-[#364FC7] disabled:opacity-50 text-white font-semibold text-sm inline-flex items-center justify-center gap-2 btn-tactile"
            >
              <LogIn className="w-4 h-4" />
              {loading ? "Memproses..." : "Masuk"}
            </button>
          </form>

          <p className="text-center text-xs text-[#526075] dark:text-[#94A3B8]">
            Belum punya akun?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#3B5BDB] dark:text-[#748FFC] hover:underline"
            >
              Daftar gratis di sini
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
