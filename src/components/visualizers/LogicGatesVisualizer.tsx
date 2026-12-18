"use client";

import React, { useState } from "react";
import { Lightbulb } from "lucide-react";

export function LogicGatesVisualizer() {
  const [a, setA] = useState(true);
  const [b, setB] = useState(false);
  const [gate, setGate] = useState<"AND" | "OR" | "NOT">("AND");

  const output = gate === "AND" ? a && b : gate === "OR" ? a || b : !a;

  return (
    <div className="flex flex-col gap-4 p-4 rounded-xl bg-slate-900/90 border border-slate-700/80">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-cyan-300">
          Simulator Gerbang Logika (Boolean)
        </span>
        <div className="flex gap-1">
          {(["AND", "OR", "NOT"] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGate(g)}
              className={`px-2.5 py-1 text-xs font-mono font-bold rounded border ${
                gate === g
                  ? "bg-violet-500/30 text-violet-200 border-violet-400"
                  : "bg-slate-800 text-slate-400 border-slate-700"
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-around py-3 px-2 rounded-lg bg-slate-950 border border-slate-800">
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => setA((v) => !v)}
            className={`px-3 py-2 rounded-lg text-xs font-mono font-bold border transition ${
              a
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-400"
                : "bg-slate-800 text-slate-400 border-slate-700"
            }`}
          >
            Saklar A: {a ? "True" : "False"}
          </button>
          {gate !== "NOT" && (
            <button
              type="button"
              onClick={() => setB((v) => !v)}
              className={`px-3 py-2 rounded-lg text-xs font-mono font-bold border transition ${
                b
                  ? "bg-emerald-500/20 text-emerald-300 border-emerald-400"
                  : "bg-slate-800 text-slate-400 border-slate-700"
              }`}
            >
              Saklar B: {b ? "True" : "False"}
            </button>
          )}
        </div>

        <div className="px-4 py-2 rounded-lg bg-violet-950/60 border border-violet-500/50 font-mono font-bold text-sm text-violet-200">
          {gate}
        </div>

        <div className="flex flex-col items-center gap-1">
          <div
            className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
              output
                ? "bg-emerald-400/20 border-emerald-400 text-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.4)]"
                : "bg-slate-800 border-slate-700 text-slate-500"
            }`}
          >
            <Lightbulb className="w-6 h-6" />
          </div>
          <span className="text-xs font-mono font-bold text-slate-200">
            {output ? "True (Nyala)" : "False (Padam)"}
          </span>
        </div>
      </div>

      <p className="text-xs text-slate-400 font-mono text-center">
        Python: {gate === "NOT" ? `not ${a ? "True" : "False"}` : `${a ? "True" : "False"} ${gate.toLowerCase()} ${b ? "True" : "False"}`} →{" "}
        <span className={output ? "text-emerald-300" : "text-rose-400"}>
          {output ? "True" : "False"}
        </span>
      </p>
    </div>
  );
}
