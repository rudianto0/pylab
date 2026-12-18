"use client";

import React, { useState } from "react";

const SAMPLE_IMAGE = [
  [10, 10, 10, 90, 90],
  [10, 10, 10, 90, 90],
  [10, 10, 10, 90, 90],
  [10, 10, 10, 90, 90],
  [10, 10, 10, 90, 90],
];

const FILTERS: Record<string, { name: string; kernel: number[][] }> = {
  vertical: {
    name: "Deteksi Tepi Vertikal",
    kernel: [
      [1, 0, -1],
      [1, 0, -1],
      [1, 0, -1],
    ],
  },
  horizontal: {
    name: "Deteksi Tepi Horizontal",
    kernel: [
      [1, 1, 1],
      [0, 0, 0],
      [-1, -1, -1],
    ],
  },
  sharpen: {
    name: "Sharpen (Pertajam)",
    kernel: [
      [0, -1, 0],
      [-1, 5, -1],
      [0, -1, 0],
    ],
  },
};

export function CNNFilterVisualizer() {
  const [filterKey, setFilterKey] = useState("vertical");
  const kernel = FILTERS[filterKey].kernel;

  const featureMap: number[][] = [];
  for (let r = 0; r < 3; r++) {
    const row: number[] = [];
    for (let c = 0; c < 3; c++) {
      let sum = 0;
      for (let kr = 0; kr < 3; kr++) {
        for (let kc = 0; kc < 3; kc++) {
          sum += SAMPLE_IMAGE[r + kr][c + kc] * kernel[kr][kc];
        }
      }
      row.push(sum);
    }
    featureMap.push(row);
  }

  return (
    <div className="flex flex-col gap-3 p-4 rounded-xl bg-slate-900/90 border border-slate-700/80">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-violet-300">
          CNN Convolution Filter Lab
        </span>
        <select
          value={filterKey}
          onChange={(e) => setFilterKey(e.target.value)}
          className="px-2 py-1 text-xs rounded bg-slate-800 border border-slate-700 text-cyan-300"
        >
          {Object.entries(FILTERS).map(([k, v]) => (
            <option key={k} value={k}>
              {v.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3 text-center">
        <div>
          <p className="text-[11px] text-slate-400 mb-1">Gambar Input (5x5)</p>
          <div className="grid grid-cols-5 gap-1 p-1.5 rounded bg-slate-950 border border-slate-800">
            {SAMPLE_IMAGE.flat().map((v, i) => (
              <div
                key={i}
                className="h-6 rounded flex items-center justify-center text-[10px] font-mono"
                style={{ backgroundColor: `rgba(34, 211, 238, ${v / 120})` }}
              >
                {v}
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[11px] text-slate-400 mb-1">Feature Map Hasil (3x3)</p>
          <div className="grid grid-cols-3 gap-1 p-1.5 rounded bg-slate-950 border border-slate-800">
            {featureMap.flat().map((v, i) => (
              <div
                key={i}
                className={`h-10 rounded flex items-center justify-center text-xs font-mono font-bold ${
                  Math.abs(v) > 100
                    ? "bg-emerald-500/30 text-emerald-200 border border-emerald-400/50"
                    : "bg-slate-800 text-slate-400"
                }`}
              >
                {v}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const TOKENS = ["Kucing", "itu", "mengejar", "tikus", "karena", "ia", "lapar"];
const ATTENTION_MATRIX: Record<number, number[]> = {
  0: [0.6, 0.1, 0.15, 0.05, 0.02, 0.05, 0.03],
  1: [0.5, 0.3, 0.1, 0.05, 0.02, 0.02, 0.01],
  2: [0.35, 0.05, 0.3, 0.25, 0.02, 0.02, 0.01],
  3: [0.1, 0.02, 0.3, 0.5, 0.03, 0.03, 0.02],
  4: [0.1, 0.02, 0.2, 0.1, 0.4, 0.1, 0.08],
  5: [0.68, 0.05, 0.05, 0.07, 0.02, 0.1, 0.03],
  6: [0.45, 0.02, 0.05, 0.05, 0.05, 0.28, 0.1],
};

export function AttentionHeatmapVisualizer() {
  const [selectedIdx, setSelectedIdx] = useState(5); // "ia"
  const weights = ATTENTION_MATRIX[selectedIdx] || ATTENTION_MATRIX[0];

  return (
    <div className="flex flex-col gap-3 p-4 rounded-xl bg-slate-900/90 border border-slate-700/80">
      <span className="text-xs font-semibold text-violet-300">
        Transformer Self-Attention Explorer (Klik Kata!)
      </span>

      <div className="flex flex-wrap gap-1.5">
        {TOKENS.map((tok, idx) => {
          const w = weights[idx];
          const isSelected = idx === selectedIdx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              style={{
                backgroundColor: isSelected
                  ? "rgba(167, 139, 250, 0.45)"
                  : `rgba(34, 211, 238, ${Math.min(0.85, w + 0.08)})`,
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-mono border transition ${
                isSelected ? "border-violet-400 text-white font-bold" : "border-slate-700 text-slate-100"
              }`}
            >
              {tok}{" "}
              <span className="text-[10px] opacity-80">({Math.round(w * 100)}%)</span>
            </button>
          );
        })}
      </div>

      <p className="text-[11px] text-slate-400">
        Saat memproses kata <strong className="text-violet-300">&quot;{TOKENS[selectedIdx]}&quot;</strong>, AI memberi perhatian paling besar ke kata dengan persentase tertinggi.
      </p>
    </div>
  );
}
