"use client";

import React, { useEffect, useState } from "react";
import { useLabStore } from "@/store/useLabStore";
import { Check, Copy, Cpu, KeyRound, ShieldAlert, Sparkles } from "lucide-react";

export function AuthGate({ children }: { children: React.ReactNode }) {
  const { user, setUser, resetSessionData, hydrateFromServer } = useLabStore();
  const [checking, setChecking] = useState(true);

  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [recoveryCodeInput, setRecoveryCodeInput] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const [issuedRecoveryCode, setIssuedRecoveryCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [confirmedSaved, setConfirmedSaved] = useState(false);
  const [pendingUser, setPendingUser] = useState<typeof user>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/auth")
      .then((r) => r.json())
      .then(async (data) => {
        if (!active) return;
        if (data?.user) {
          setUser(data.user);
          const progRes = await fetch("/api/progress");
          if (progRes.ok) {
            const progData = await progRes.json();
            if (progData.synced) {
              hydrateFromServer(progData);
            }
          }
        } else {
          resetSessionData();
        }
      })
      .catch(() => {
        if (active) resetSessionData();
      })
      .finally(() => {
        if (active) setChecking(false);
      });

    return () => {
      active = false;
    };
  }, [setUser, resetSessionData, hydrateFromServer]);

  const handleCopyCode = async () => {
    if (!issuedRecoveryCode) return;
    try {
      await navigator.clipboard.writeText(issuedRecoveryCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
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
        setError(data.error || "Gagal masuk.");
        setLoading(false);
        return;
      }

      if (mode === "register" && data.recoveryCode) {
        // Hold entering app until user copies & confirms saving recovery code
        setPendingUser(data.user);
        setIssuedRecoveryCode(data.recoveryCode);
        setLoading(false);
        return;
      }

      setUser(data.user);
      const progRes = await fetch("/api/progress");
      if (progRes.ok) {
        const progData = await progRes.json();
        if (progData.synced) {
          hydrateFromServer(progData);
        }
      }
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  if (checking) {
    return (
      <div className="flex-1 flex items-center justify-center min-h-[70vh]">
        <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
          <Cpu className="w-5 h-5 text-cyan-600 animate-spin" />
          Memeriksa sesi LearnPy Lab...
        </div>
      </div>
    );
  }

  // Screen 1: Mandatory One-Time Recovery Code Confirmation
  if (issuedRecoveryCode) {
    return (
      <div className="flex-1 flex items-center justify-center p-4 min-h-[80vh]">
        <div className="w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-amber-400/60 p-6 shadow-xl space-y-4">
          <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400">
            <ShieldAlert className="w-6 h-6 shrink-0" />
            <h2 className="text-base font-bold">Simpan Recovery Code Kamu!</h2>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            Kode ini adalah <strong>satu-satunya cara</strong> untuk mereset password jika suatu
            saat lupa (tanpa email). Kode <strong>hanya ditampilkan 1 kali</strong>!
          </p>

          <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-slate-100 dark:bg-slate-950 border border-cyan-500/40">
            <code className="text-sm sm:text-base font-mono font-bold text-cyan-700 dark:text-cyan-300 tracking-wider">
              {issuedRecoveryCode}
            </code>
            <button
              type="button"
              onClick={handleCopyCode}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-600 text-white text-xs font-semibold hover:bg-cyan-500"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? "Tersalin" : "Copy"}
            </button>
          </div>

          <label className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={confirmedSaved}
              onChange={(e) => setConfirmedSaved(e.target.checked)}
              className="mt-0.5 accent-cyan-600"
            />
            <span>Saya sudah menyalin dan menyimpan Recovery Code ini di tempat yang aman.</span>
          </label>

          <button
            type="button"
            disabled={!confirmedSaved}
            onClick={async () => {
              const wasForgot = mode === "forgot";
              setIssuedRecoveryCode(null);
              setConfirmedSaved(false);
              setPassword("");
              setRecoveryCodeInput("");
              if (wasForgot) {
                setMode("login");
              } else if (pendingUser) {
                setUser(pendingUser);
                setPendingUser(null);
                const progRes = await fetch("/api/progress");
                if (progRes.ok) {
                  const progData = await progRes.json();
                  if (progData.synced) hydrateFromServer(progData);
                }
              }
            }}
            className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-bold text-sm transition"
          >
            {mode === "forgot" ? "Lanjut ke Halaman Masuk" : "Selesai & Masuk ke LearnPy Lab"}
          </button>
        </div>
      </div>
    );
  }

  // Auth Gate (No Guest Mode)
  if (!user) {
    return (
      <div className="flex-1 flex items-center justify-center p-4 min-h-[82vh]">
        <div className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xl space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center text-white mx-auto shadow-md">
              <Cpu className="w-7 h-7" />
            </div>
            <h1 className="text-xl font-extrabold">Selamat Datang di LearnPy Lab</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {mode === "login"
                ? "Masuk untuk melanjutkan progres belajar, kuis, dan daily streak kamu."
                : mode === "register"
                ? "Daftar akun baru (cukup username, display name & password)."
                : "Reset password menggunakan Recovery Code kamu."}
            </p>
          </div>

          <div className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                setError("");
                setMode("login");
              }}
              className={`py-2 rounded-lg transition ${
                mode === "login"
                  ? "bg-white dark:bg-slate-800 text-cyan-600 dark:text-cyan-400 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              Masuk
            </button>
            <button
              type="button"
              onClick={() => {
                setError("");
                setMode("register");
              }}
              className={`py-2 rounded-lg transition ${
                mode === "register"
                  ? "bg-white dark:bg-slate-800 text-cyan-600 dark:text-cyan-400 shadow-sm"
                  : "text-slate-500"
              }`}
            >
              Daftar Akun
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                Username
              </label>
              <input
                type="text"
                placeholder="contoh: rudi_belajar"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm font-mono"
                required
              />
            </div>

            {mode === "register" && (
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Display Name
                </label>
                <input
                  type="text"
                  placeholder="Nama panggilan kamu"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm"
                  required
                />
              </div>
            )}

            {mode === "forgot" && (
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                  Recovery Code
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-amber-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    placeholder="LPY-XXXX-XXXX-XXXX"
                    value={recoveryCodeInput}
                    onChange={(e) => setRecoveryCodeInput(e.target.value.toUpperCase())}
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm font-mono uppercase"
                    required
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                {mode === "forgot" ? "Password Baru" : "Password"}
              </label>
              <input
                type="password"
                placeholder="Minimal 6 karakter"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-sm"
                required
                minLength={6}
              />
            </div>

            {error && (
              <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-sm transition inline-flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              {loading
                ? "Memproses..."
                : mode === "login"
                ? "Masuk ke Lab"
                : mode === "register"
                ? "Daftar & Buat Recovery Code"
                : "Reset Password"}
            </button>

            <div className="text-center pt-1">
              {mode === "login" ? (
                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    setMode("forgot");
                  }}
                  className="text-xs text-amber-600 dark:text-amber-400 hover:underline"
                >
                  Lupa password? Reset dengan Recovery Code
                </button>
              ) : mode === "forgot" ? (
                <button
                  type="button"
                  onClick={() => {
                    setError("");
                    setMode("login");
                  }}
                  className="text-xs text-cyan-600 dark:text-cyan-400 hover:underline"
                >
                  Kembali ke halaman Masuk
                </button>
              ) : null}
            </div>
          </form>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
