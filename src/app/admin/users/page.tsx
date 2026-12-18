"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { useLabStore } from "@/store/useLabStore";
import {
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Search,
  Shield,
  UserCheck,
  UserX,
  X,
} from "lucide-react";

interface AdminUserRow {
  id: string;
  username: string;
  displayName: string;
  role: string;
  isActive: boolean;
  totalXp: number;
  currentStreak: number;
  streakIntensity: string;
  lastActiveDate: string | null;
  createdAt: string;
}

export default function AdminUsersPage() {
  const { user } = useLabStore();
  const [usersList, setUsersList] = useState<AdminUserRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "inactive">("all");

  // Reset password modal
  const [resetTarget, setResetTarget] = useState<AdminUserRow | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [actionMessage, setActionMessage] = useState("");

  const fetchUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/users");
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Gagal memuat daftar pengguna.");
      } else {
        setUsersList(data.users || []);
      }
    } catch {
      setError("Gagal terhubung ke server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === "admin") {
      void fetchUsers();
    } else {
      setLoading(false);
    }
  }, [user]);

  const handleToggleActive = async (target: AdminUserRow) => {
    setActionMessage("");
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "toggle_active",
        userId: target.id,
        isActive: !target.isActive,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setActionMessage(data.error || "Gagal mengubah status.");
      return;
    }
    setUsersList((prev) =>
      prev.map((u) => (u.id === target.id ? { ...u, isActive: !u.isActive } : u))
    );
    setActionMessage(
      `Status @${target.username} diubah menjadi ${!target.isActive ? "Active" : "Inactive"}.`
    );
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetTarget) return;
    const res = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "reset_password",
        userId: resetTarget.id,
        newPassword,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setActionMessage(data.error || "Gagal mereset password.");
      return;
    }
    setActionMessage(`Password untuk @${resetTarget.username} berhasil direset!`);
    setResetTarget(null);
    setNewPassword("");
  };

  if (!user || user.role !== "admin") {
    return (
      <AppShell>
      <div className="max-w-lg mx-auto w-full px-4 py-16 text-center space-y-4">
        <Shield className="w-12 h-12 text-[#C27803] mx-auto" />
        <h1 className="text-xl font-bold">Akses Khusus Administrator</h1>
        <p className="text-sm text-[#526075] dark:text-[#94A3B8]">
          Halaman ini hanya dapat diakses oleh akun dengan role <strong>admin</strong>.
        </p>
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3B5BDB] text-white font-semibold text-sm btn-tactile"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Dashboard
        </Link>
      </div>
      </AppShell>
    );
  }

  const filtered = usersList.filter((u) => {
    const matchSearch =
      u.username.toLowerCase().includes(search.toLowerCase()) ||
      u.displayName.toLowerCase().includes(search.toLowerCase());
    const matchStatus =
      statusFilter === "all"
        ? true
        : statusFilter === "active"
        ? u.isActive
        : !u.isActive;
    return matchSearch && matchStatus;
  });

  return (
    <AppShell>
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-cyan-400"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold flex items-center gap-2">
              <Shield className="w-5 h-5 text-amber-400" /> Admin User Management
            </h1>
            <p className="text-xs text-slate-400">
              Kelola status Active/Inactive pengguna dan bantu reset password jika diperlukan.
            </p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Cari username atau display name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm"
          />
        </div>

        <div className="flex rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
          {(["all", "active", "inactive"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-2 text-xs font-semibold capitalize ${
                statusFilter === st
                  ? "bg-cyan-500 text-slate-950"
                  : "bg-white dark:bg-slate-900 text-slate-400"
              }`}
            >
              {st === "all" ? "Semua" : st}
            </button>
          ))}
        </div>
      </div>

      {actionMessage && (
        <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" /> {actionMessage}
        </div>
      )}

      {error && (
        <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-sm text-slate-400">Memuat daftar pengguna...</p>
      ) : (
        <>
          {/* Desktop Table */}
          <div className="hidden md:block rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-white dark:bg-slate-900/90">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 dark:bg-slate-950 text-slate-400 uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3">User</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">XP / Streak</th>
                  <th className="px-4 py-3">Aktif Terakhir</th>
                  <th className="px-4 py-3 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filtered.map((u) => (
                  <tr key={u.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-sm">{u.displayName}</div>
                      <div className="font-mono text-slate-400">@{u.username}</div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full font-mono uppercase text-[10px] ${
                          u.role === "admin"
                            ? "bg-amber-500/20 text-amber-300 border border-amber-500/40"
                            : "bg-slate-800 text-slate-300"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          u.isActive
                            ? "bg-emerald-500/15 text-emerald-400"
                            : "bg-rose-500/15 text-rose-400"
                        }`}
                      >
                        {u.isActive ? "Active" : "Inactive"}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono">
                      {u.totalXp} XP · {u.currentStreak}d ({u.streakIntensity})
                    </td>
                    <td className="px-4 py-3 text-slate-400 font-mono">
                      {u.lastActiveDate || "-"}
                    </td>
                    <td className="px-4 py-3 text-right space-x-2">
                      {u.role !== "admin" && (
                        <button
                          type="button"
                          onClick={() => handleToggleActive(u)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-semibold border ${
                            u.isActive
                              ? "bg-rose-500/10 text-rose-300 border-rose-500/30 hover:bg-rose-500/20"
                              : "bg-emerald-500/10 text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20"
                          }`}
                        >
                          {u.isActive ? (
                            <>
                              <UserX className="w-3.5 h-3.5" /> Nonaktifkan
                            </>
                          ) : (
                            <>
                              <UserCheck className="w-3.5 h-3.5" /> Aktifkan
                            </>
                          )}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setResetTarget(u);
                          setNewPassword("");
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-semibold bg-amber-500/10 text-amber-300 border border-amber-500/30 hover:bg-amber-500/20"
                      >
                        <KeyRound className="w-3.5 h-3.5" /> Reset Password
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3">
            {filtered.map((u) => (
              <div
                key={u.id}
                className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-bold text-sm">{u.displayName}</p>
                    <p className="text-xs font-mono text-slate-400">@{u.username}</p>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                      u.isActive
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-rose-500/15 text-rose-400"
                    }`}
                  >
                    {u.isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                <div className="text-xs font-mono text-slate-400">
                  {u.totalXp} XP · Streak {u.currentStreak} hari ({u.streakIntensity})
                </div>

                <div className="flex gap-2">
                  {u.role !== "admin" && (
                    <button
                      type="button"
                      onClick={() => handleToggleActive(u)}
                      className="flex-1 py-2 rounded-xl text-xs font-semibold border border-slate-700 bg-slate-800 text-slate-200"
                    >
                      {u.isActive ? "Nonaktifkan" : "Aktifkan"}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setResetTarget(u);
                      setNewPassword("");
                    }}
                    className="flex-1 py-2 rounded-xl text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30"
                  >
                    Reset Password
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* Reset Password Modal */}
      {resetTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <form
            onSubmit={handleResetPassword}
            className="w-full max-w-sm rounded-2xl bg-slate-900 border border-slate-700 p-5 space-y-4 text-slate-100"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold">
                Reset Password: @{resetTarget.username}
              </h2>
              <button
                type="button"
                onClick={() => setResetTarget(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              type="password"
              placeholder="Password baru (min. 6 karakter)"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sm"
              required
              minLength={6}
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm"
            >
              Simpan Password Baru
            </button>
          </form>
        </div>
      )}
    </div>
    </AppShell>
  );
}
