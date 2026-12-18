"use client";

import React, { useState } from "react";
import { useLabStore } from "@/store/useLabStore";
import { Check, Cloud, Copy, KeyRound, LogOut, ShieldAlert, X } from "lucide-react";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export function AuthModal({ open, onClose }: AuthModalProps) {
  const { user, setUser, hydrateFromServer, syncToServer } = useLabStore();

  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [recoveryCodeInput, setRecoveryCodeInput] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // One-time Recovery Code display state
  const [issuedRecoveryCode, setIssuedRecoveryCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [confirmedSaved, setConfirmedSaved] = useState(false);

  if (!open) return null;

  const resetForm = () => {
    setError("");
    setPassword("");
    setRecoveryCodeInput("");
    setIssuedRecoveryCode(null);
    setCopied(false);
    setConfirmedSaved(false);
  };

  const handleCopyCode = async () => {
    if (!issuedRecoveryCode) return;
    try {
      await navigator.clipboard.writeText(issuedRecoveryCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (mode === "forgot") {
        const res = await fetch("/api/auth", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "forgot_password",
            username,
            recoveryCode: recoveryCodeInput,
            newPassword: password,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error || "Gagal mereset password.");
          setLoading(false);
          return;
        }
        // Show new rotated recovery code
        setIssuedRecoveryCode(data.newRecoveryCode);
        setLoading(false);
        return;
      }

      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: mode,
          username,
          displayName,
          password,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal autentikasi.");
        setLoading(false);
        return;
      }

      setUser(data.user);

      // Sync local guest progress with server
      await syncToServer();
      const syncRes = await fetch("/api/progress");
      if (syncRes.ok) {
        const syncData = await syncRes.json();
        if (syncData.synced) {
          hydrateFromServer(syncData);
        }
      }

      if (mode === "register" && data.recoveryCode) {
        setIssuedRecoveryCode(data.recoveryCode);
      } else {
        resetForm();
        onClose();
      }
    } catch {
      setError("Koneksi gagal. Kamu tetap bisa belajar dalam Guest Mode!");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "logout" }),
    });
    setUser(null);
    resetForm();
    onClose();
  };

  // Screen 1: Mandatory One-Time Recovery Code Display
  if (issuedRecoveryCode) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
        <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-amber-500/40 p-6 text-slate-100 shadow-2xl space-y-4">
          <div className="flex items-center gap-2 text-amber-400">
            <ShieldAlert className="w-6 h-6 shrink-0" />
            <h2 className="text-base font-bold">Simpan Recovery Code Kamu!</h2>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed">
            Kode ini adalah <strong>satu-satunya cara</strong> untuk mereset password secara
            mandiri jika kamu lupa password (karena aplikasi ini tidak memakai email). Kode{" "}
            <strong>hanya ditampilkan 1 kali</strong>!
          </p>

          <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-950 border border-cyan-500/40">
            <code className="text-sm sm:text-base font-mono font-bold text-cyan-300 tracking-wider">
              {issuedRecoveryCode}
            </code>
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-xs font-semibold border border-cyan-500/40"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "Tersalin" : "Copy"}
            </button>
          </div>

          <label className="flex items-start gap-2 text-xs text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={confirmedSaved}
              onChange={(e) => setConfirmedSaved(e.target.checked)}
              className="mt-0.5 accent-cyan-400"
            />
            <span>Saya sudah menyalin dan menyimpan Recovery Code ini di tempat yang aman.</span>
          </label>

          <button
            type="button"
            disabled={!confirmedSaved}
            onClick={() => {
              const wasForgot = mode === "forgot";
              resetForm();
              if (wasForgot) {
                setMode("login");
              } else {
                onClose();
              }
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 disabled:opacity-40 text-slate-950 font-bold text-sm transition"
          >
            {mode === "forgot" ? "Lanjut ke Halaman Login" : "Selesai & Mulai Belajar"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="w-full max-w-md rounded-2xl bg-slate-900 border border-slate-700 p-6 text-slate-100 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Cloud className="w-5 h-5 text-cyan-400" />
            <h2 className="text-base font-bold">
              {user
                ? "Akun LearnPy Lab"
                : mode === "login"
                ? "Masuk ke Akun"
                : mode === "register"
                ? "Daftar Akun Baru"
                : "Lupa Password"}
            </h2>
          </div>
          <button
            onClick={() => {
              resetForm();
              onClose();
            }}
            className="p-1 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {user ? (
          <div className="space-y-4">
            <div className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700 text-sm space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-cyan-300">{user.displayName}</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase bg-violet-500/20 text-violet-300 border border-violet-500/30">
                  {user.role}
                </span>
              </div>
              <p className="text-xs font-mono text-slate-400">@{user.username}</p>
            </div>
            <button
              onClick={handleLogout}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/40 text-sm font-semibold"
            >
              <LogOut className="w-4 h-4" /> Keluar (Kembali ke Guest Mode)
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <p className="text-xs text-slate-400">
              {mode === "forgot"
                ? "Masukkan username, Recovery Code yang kamu simpan saat daftar, dan password baru."
                : "Tanpa email! Cukup gunakan username & password untuk menyimpan progres dan daily streak."}
            </p>

            <input
              type="text"
              placeholder="Username (huruf kecil/angka/_)"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm font-mono"
              required
            />

            {mode === "register" && (
              <input
                type="text"
                placeholder="Display Name (Nama tampilan)"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm"
                required
              />
            )}

            {mode === "forgot" && (
              <div className="relative">
                <KeyRound className="w-4 h-4 text-amber-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Recovery Code (LPY-XXXX-XXXX-XXXX)"
                  value={recoveryCodeInput}
                  onChange={(e) => setRecoveryCodeInput(e.target.value.toUpperCase())}
                  className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm font-mono uppercase"
                  required
                />
              </div>
            )}

            <input
              type="password"
              placeholder={mode === "forgot" ? "Password Baru (min. 6 karakter)" : "Password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm"
              required
            />

            {error && <p className="text-xs text-rose-400">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition"
            >
              {loading
                ? "Memproses..."
                : mode === "login"
                ? "Masuk & Sinkronkan"
                : mode === "register"
                ? "Daftar Sekarang"
                : "Reset Password"}
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400 pt-1">
              {mode === "login" ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setError("");
                      setMode("register");
                    }}
                    className="text-cyan-400 hover:underline"
                  >
                    Belum punya akun? Daftar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setError("");
                      setMode("forgot");
                    }}
                    className="text-amber-400 hover:underline"
                  >
                    Lupa password?
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    setMode("login");
                  }}
                  className="text-cyan-400 hover:underline mx-auto"
                >
                  Kembali ke halaman Masuk
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
