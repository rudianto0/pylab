"use client";

import React, { useState } from "react";
import { RotateCcw, StepForward } from "lucide-react";

export function MathGradientVisualizer() {
  const [w, setW] = useState(9.0);
  const [lr, setLr] = useState(0.15);
  const [history, setHistory] = useState<number[]>([9.0]);

  const loss = (val: number) => Math.pow(val - 3, 2);

  const step = () => {
    const grad = 2 * (w - 3);
    const nextW = w - lr * grad;
    setW(nextW);
    setHistory((h) => [...h.slice(-15), nextW]);
  };

  const reset = () => {
    setW(9.0);
    setHistory([9.0]);
  };

  // Map w in [-4, 10] to x in [20, 340], loss in [0, 50] to y in [150, 20]
  const toX = (val: number) => 20 + ((val + 4) / 14) * 320;
  const toY = (l: number) => 150 - Math.min(1, l / 50) * 130;

  const curvePoints = Array.from({ length: 57 }, (_, i) => {
    const val = -4 + i * 0.25;
    return `${toX(val)},${toY(loss(val))}`;
  }).join(" ");

  return (
    <div className="flex flex-col gap-3 p-4 rounded-xl bg-slate-900/90 border border-slate-700/80">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-violet-300">
          Gradient Descent Hill Simulator: L(w) = (w - 3)²
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={step}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
          >
            <StepForward className="w-3.5 h-3.5" /> Step
          </button>
          <button
            type="button"
            onClick={reset}
            className="p-1.5 rounded bg-slate-800 text-slate-300 border border-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <svg viewBox="0 0 360 170" className="w-full h-40 rounded-lg bg-slate-950 border border-slate-800">
        <polyline fill="none" stroke="#475569" strokeWidth="2" points={curvePoints} />
        <circle cx={toX(3)} cy={toY(0)} r="4" fill="#34D399" />
        <text x={toX(3) - 18} y={toY(0) + 14} fill="#34D399" fontSize="9" fontFamily="monospace">
          Target w=3
        </text>
        {history.map((hw, idx) => (
          <circle
            key={idx}
            cx={toX(hw)}
            cy={toY(loss(hw))}
            r={idx === history.length - 1 ? 6 : 3}
            fill={idx === history.length - 1 ? "#22D3EE" : "#A78BFA"}
            opacity={idx === history.length - 1 ? 1 : 0.45}
          />
        ))}
      </svg>

      <div className="flex flex-col gap-1.5 text-xs">
        <div className="flex items-center justify-between font-mono">
          <span className="text-slate-300">Learning Rate (η): {lr.toFixed(2)}</span>
          <span className="text-cyan-300">
            w = {w.toFixed(2)} | Loss = {loss(w).toFixed(2)}
          </span>
        </div>
        <input
          type="range"
          min="0.02"
          max="1.05"
          step="0.03"
          value={lr}
          onChange={(e) => setLr(parseFloat(e.target.value))}
          className="w-full accent-violet-400"
        />
        <span className="text-[11px] text-slate-400">
          Tip: Coba η = 0.95 (melompat liar!) vs η = 0.15 (turun mulus ke w=3).
        </span>
      </div>
    </div>
  );
}
