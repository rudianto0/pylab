"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLabStore, type UserSession } from "@/store/useLabStore";
import {
  ArrowLeft,
  Check,
  Copy,
  Cpu,
  ShieldAlert,
  UserPlus,
  XCircle,
} from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const { setUser } = useLabStore();
  const [displayName, setDisplayName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [recoveryCode, setRecoveryCode] = useState<string | null>(null);
  const [pendingUser, setPendingUser] = useState<UserSession | null>(null);
  const [copied, setCopied] = useState(false);
  const [confirmedSaved, setConfirmedSaved] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "register",
          displayName,
          username,
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mendaftar.");
        setLoading(false);
        return;
      }

      setPendingUser(data.user);
      setRecoveryCode(data.recoveryCode);
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!recoveryCode) return;
    try {
      await navigator.clipboard.writeText(recoveryCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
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

        {recoveryCode ? (
          <div className="rounded-3xl bg-white dark:bg-[#171E2C] border border-[#C27803]/50 p-7 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 text-[#9A5B04] dark:text-[#F59E0B]">
              <ShieldAlert className="w-6 h-6 shrink-0" />
              <h1 className="text-lg font-bold">Simpan Recovery Code Kamu!</h1>
            </div>

            <p className="text-sm text-[#526075] dark:text-[#94A3B8] leading-[1.6]">
              Akun berhasil dibuat! Karena LearnPy Lab tidak memakai email,{" "}
              <strong>Recovery Code</strong> ini adalah satu-satunya kunci untuk mereset password
              jika suatu saat kamu lupa. Kode ini <strong>hanya ditampilkan 1 kali</strong>.
            </p>

            <div className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-[#FEF7E6] dark:bg-[#0F141E] border border-[#C27803]/40">
              <code className="text-base font-mono font-bold text-[#9A5B04] dark:text-[#F59E0B] tracking-wider">
                {recoveryCode}
              </code>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#3B5BDB] hover:bg-[#364FC7] text-white text-xs font-semibold btn-tactile"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Tersalin" : "Copy"}
              </button>
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[#1E293B] dark:text-[#E2E8F0] cursor-pointer">
              <input
                type="checkbox"
                checked={confirmedSaved}
                onChange={(e) => setConfirmedSaved(e.target.checked)}
                className="mt-0.5 accent-[#3B5BDB]"
              />
              <span>Saya sudah menyalin dan menyimpan Recovery Code ini di tempat aman.</span>
            </label>

            <button
              type="button"
              disabled={!confirmedSaved}
              onClick={() => {
                if (pendingUser) setUser(pendingUser);
                router.replace("/dashboard");
              }}
              className="w-full py-3 rounded-xl bg-[#1E7E5A] hover:bg-[#166547] disabled:opacity-40 text-white font-semibold text-sm btn-tactile"
            >
              Masuk ke Dashboard Belajar
            </button>
          </div>
        ) : (
          <div className="rounded-3xl bg-white dark:bg-[#171E2C] border border-[#E2E8F0] dark:border-[#263043] p-7 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-2 text-center">
              <div className="w-11 h-11 rounded-2xl bg-[#3B5BDB] text-white flex items-center justify-center mx-auto shadow-sm">
                <Cpu className="w-6 h-6" />
              </div>
              <h1 className="text-xl font-extrabold">Daftar Akun LearnPy Lab</h1>
              <p className="text-xs text-[#526075] dark:text-[#94A3B8]">
                Gratis &amp; tanpa email. Cukup siapkan username dan password.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#526075] dark:text-[#94A3B8] mb-1.5">
                  Display Name
                </label>
                <input
                  type="text"
                  placeholder="Nama panggilan kamu"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F6F9] dark:bg-[#0F141E] border border-[#E2E8F0] dark:border-[#263043] focus:border-[#3B5BDB] focus:outline-none text-sm"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#526075] dark:text-[#94A3B8] mb-1.5">
                  Username
                </label>
                <input
                  type="text"
                  placeholder="huruf kecil, angka, atau underscore"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F6F9] dark:bg-[#0F141E] border border-[#E2E8F0] dark:border-[#263043] focus:border-[#3B5BDB] focus:outline-none text-sm font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#526075] dark:text-[#94A3B8] mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="Minimal 6 karakter"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F6F9] dark:bg-[#0F141E] border border-[#E2E8F0] dark:border-[#263043] focus:border-[#3B5BDB] focus:outline-none text-sm"
                  required
                  minLength={6}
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
                <UserPlus className="w-4 h-4" />
                {loading ? "Mendaftarkan..." : "Daftar & Dapatkan Recovery Code"}
              </button>
            </form>

            <p className="text-center text-xs text-[#526075] dark:text-[#94A3B8]">
              Sudah punya akun?{" "}
              <Link
                href="/login"
                className="font-semibold text-[#3B5BDB] dark:text-[#748FFC] hover:underline"
              >
                Masuk di sini
              </Link>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
