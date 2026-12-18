"use client";

import React, { useState } from "react";
import { Play, Shuffle } from "lucide-react";

export function SortingArenaVisualizer() {
  const [arr, setArr] = useState<number[]>([45, 18, 72, 30, 90, 12, 58, 25]);
  const [activeIdx, setActiveIdx] = useState<[number, number] | null>(null);
  const [steps, setSteps] = useState(0);
  const [sorting, setSorting] = useState(false);

  const randomize = () => {
    if (sorting) return;
    setArr(Array.from({ length: 8 }, () => Math.floor(Math.random() * 85) + 10));
    setActiveIdx(null);
    setSteps(0);
  };

  const runBubbleSort = async () => {
    if (sorting) return;
    setSorting(true);
    const a = [...arr];
    let count = 0;

    for (let i = 0; i < a.length; i++) {
      for (let j = 0; j < a.length - i - 1; j++) {
        setActiveIdx([j, j + 1]);
        count++;
        setSteps(count);
        if (a[j] > a[j + 1]) {
          [a[j], a[j + 1]] = [a[j + 1], a[j]];
          setArr([...a]);
        }
        await new Promise((r) => setTimeout(r, 220));
      }
    }
    setActiveIdx(null);
    setSorting(false);
  };

  return (
    <div className="flex flex-col gap-3 p-4 rounded-xl bg-slate-900/90 border border-slate-700/80">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-cyan-300">
          Sorting Arena (Bubble Sort Visual)
        </span>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-amber-300">Langkah: {steps}</span>
          <button
            type="button"
            onClick={randomize}
            disabled={sorting}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded bg-slate-800 border border-slate-700 text-slate-200 disabled:opacity-40"
          >
            <Shuffle className="w-3.5 h-3.5" /> Acak
          </button>
          <button
            type="button"
            onClick={runBubbleSort}
            disabled={sorting}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded bg-cyan-500/20 border border-cyan-500/40 text-cyan-300 disabled:opacity-40"
          >
            <Play className="w-3.5 h-3.5" /> Urutkan
          </button>
        </div>
      </div>

      <div className="flex items-end justify-center gap-2 h-36 px-3 pt-4 pb-2 rounded-lg bg-slate-950 border border-slate-800">
        {arr.map((val, idx) => {
          const isCompared = activeIdx && (activeIdx[0] === idx || activeIdx[1] === idx);
          return (
            <div key={idx} className="flex flex-col items-center gap-1 flex-1 max-w-[36px]">
              <span className="text-[10px] font-mono text-slate-400">{val}</span>
              <div
                style={{ height: `${val}%` }}
                className={`w-full rounded-t-md transition-all duration-150 ${
                  isCompared ? "bg-amber-400" : "bg-cyan-500/80"
                }`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
