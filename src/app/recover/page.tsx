"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Copy,
  KeyRound,
  ShieldAlert,
  XCircle,
} from "lucide-react";

export default function RecoverPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [recoveryCode, setRecoveryCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [newCode, setNewCode] = useState<string | null>(null);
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
          action: "forgot_password",
          username,
          recoveryCode,
          newPassword,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal mereset password.");
        setLoading(false);
        return;
      }
      setNewCode(data.newRecoveryCode);
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!newCode) return;
    try {
      await navigator.clipboard.writeText(newCode);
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
          href="/login"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#526075] dark:text-[#94A3B8] hover:text-[#3B5BDB]"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Halaman Masuk
        </Link>

        {newCode ? (
          <div className="rounded-3xl bg-white dark:bg-[#171E2C] border border-[#C27803]/50 p-7 shadow-sm space-y-5">
            <div className="flex items-center gap-2.5 text-[#1E7E5A] dark:text-[#34D399]">
              <ShieldAlert className="w-6 h-6 shrink-0" />
              <h1 className="text-lg font-bold">Password Berhasil Direset!</h1>
            </div>

            <p className="text-sm text-[#526075] dark:text-[#94A3B8] leading-[1.6]">
              Demi keamanan, Recovery Code lama sudah tidak berlaku. Salin dan simpan{" "}
              <strong>Recovery Code Baru</strong> kamu di bawah ini:
            </p>

            <div className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-[#FEF7E6] dark:bg-[#0F141E] border border-[#C27803]/40">
              <code className="text-base font-mono font-bold text-[#9A5B04] dark:text-[#F59E0B] tracking-wider">
                {newCode}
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

            <label className="flex items-start gap-2.5 text-xs cursor-pointer">
              <input
                type="checkbox"
                checked={confirmedSaved}
                onChange={(e) => setConfirmedSaved(e.target.checked)}
                className="mt-0.5 accent-[#3B5BDB]"
              />
              <span>Saya sudah menyalin Recovery Code baru ini.</span>
            </label>

            <button
              type="button"
              disabled={!confirmedSaved}
              onClick={() => router.replace("/login")}
              className="w-full py-3 rounded-xl bg-[#3B5BDB] hover:bg-[#364FC7] disabled:opacity-40 text-white font-semibold text-sm btn-tactile"
            >
              Lanjut ke Halaman Masuk
            </button>
          </div>
        ) : (
          <div className="rounded-3xl bg-white dark:bg-[#171E2C] border border-[#E2E8F0] dark:border-[#263043] p-7 sm:p-8 shadow-sm space-y-6">
            <div className="space-y-2 text-center">
              <div className="w-11 h-11 rounded-2xl bg-[#FEF7E6] dark:bg-[#F59E0B]/15 text-[#C27803] dark:text-[#F59E0B] flex items-center justify-center mx-auto">
                <KeyRound className="w-6 h-6" />
              </div>
              <h1 className="text-xl font-extrabold">Reset Password Mandiri</h1>
              <p className="text-xs text-[#526075] dark:text-[#94A3B8]">
                Gunakan Recovery Code yang kamu simpan saat pendaftaran.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#526075] dark:text-[#94A3B8] mb-1.5">
                  Username
                </label>
                <input
                  type="text"
                  placeholder="Username kamu"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F6F9] dark:bg-[#0F141E] border border-[#E2E8F0] dark:border-[#263043] focus:border-[#3B5BDB] focus:outline-none text-sm font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#526075] dark:text-[#94A3B8] mb-1.5">
                  Recovery Code
                </label>
                <input
                  type="text"
                  placeholder="LPY-XXXX-XXXX-XXXX"
                  value={recoveryCode}
                  onChange={(e) => setRecoveryCode(e.target.value.toUpperCase())}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F6F9] dark:bg-[#0F141E] border border-[#E2E8F0] dark:border-[#263043] focus:border-[#3B5BDB] focus:outline-none text-sm font-mono uppercase"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#526075] dark:text-[#94A3B8] mb-1.5">
                  Password Baru
                </label>
                <input
                  type="password"
                  placeholder="Minimal 6 karakter"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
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
                className="w-full py-3 rounded-xl bg-[#3B5BDB] hover:bg-[#364FC7] disabled:opacity-50 text-white font-semibold text-sm btn-tactile"
              >
                {loading ? "Memproses..." : "Simpan Password Baru"}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
