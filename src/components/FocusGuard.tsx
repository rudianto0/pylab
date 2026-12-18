"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useLabStore } from "@/store/useLabStore";
import { Cpu } from "lucide-react";

export function FocusGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { user, setUser, resetSessionData, hydrateFromServer } = useLabStore();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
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

  if (checking || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F4F6F9] dark:bg-[#0F141E]">
        <div className="flex items-center gap-2 text-sm text-[#526075] dark:text-[#94A3B8]">
          <Cpu className="w-5 h-5 text-[#3B5BDB] animate-spin" />
          Menyiapkan Focus Mode...
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
