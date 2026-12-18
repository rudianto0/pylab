"use client";

import React, { useState } from "react";
import type { TraceStep } from "@/types/curriculum";
import { ChevronLeft, ChevronRight, Layers, Box } from "lucide-react";

interface MemoryTraceVisualizerProps {
  steps: TraceStep[];
}

export function MemoryTraceVisualizer({ steps }: MemoryTraceVisualizerProps) {
  const [stepIdx, setStepIdx] = useState(0);

  if (!steps || steps.length === 0) {
    return (
      <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-700/80 text-xs text-slate-400">
        Klik tombol <strong className="text-cyan-300">Trace Step</strong> untuk melihat isi kotak memori variabel &amp; call stack baris demi baris.
      </div>
    );
  }

  const current = steps[Math.min(stepIdx, steps.length - 1)];
  const entries = Object.entries(current.locals);

  return (
    <div className="flex flex-col gap-3 p-4 rounded-xl bg-slate-900/90 border border-slate-700/80">
      <div className="flex items-center justify-between gap-2">
        <div className="text-xs font-semibold text-cyan-300">
          Memory &amp; Call Stack Tracer
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            disabled={stepIdx === 0}
            className="p-1.5 rounded bg-slate-800 border border-slate-700 text-slate-200 disabled:opacity-30"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-mono text-slate-300 px-1">
            Langkah {stepIdx + 1}/{steps.length} (Baris {current.line})
          </span>
          <button
            type="button"
            onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
            disabled={stepIdx >= steps.length - 1}
            className="p-1.5 rounded bg-slate-800 border border-slate-700 text-slate-200 disabled:opacity-30"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Call Stack */}
      <div className="flex items-center gap-2 flex-wrap text-xs">
        <span className="inline-flex items-center gap-1 text-slate-400">
          <Layers className="w-3.5 h-3.5 text-violet-400" /> Stack:
        </span>
        {current.stack.map((fn, idx) => (
          <span
            key={`${fn}-${idx}`}
            className="px-2 py-0.5 rounded bg-violet-500/20 text-violet-200 border border-violet-500/40 font-mono"
          >
            {fn}()
          </span>
        ))}
      </div>

      {/* Memory Lockers */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {entries.length === 0 ? (
          <span className="text-xs text-slate-500 col-span-full">Belum ada variabel lokal.</span>
        ) : (
          entries.map(([key, val]) => (
            <div
              key={key}
              className="p-2 rounded-lg bg-slate-950 border border-slate-800 flex flex-col gap-0.5"
            >
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-amber-300">
                <Box className="w-3 h-3" /> {key}
              </span>
              <span className="text-xs font-mono text-emerald-300 break-all">{val}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
