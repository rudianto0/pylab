"use client";

import React, { useEffect, useState } from "react";
import type { PuzzleLine } from "@/types/curriculum";
import { ArrowDown, ArrowUp, Indent, Outdent, Shuffle } from "lucide-react";

interface CodePuzzleEditorProps {
  lines: PuzzleLine[];
  onCodeChange: (code: string) => void;
}

interface PlacedLine extends PuzzleLine {
  indent: number;
}

export function CodePuzzleEditor({ lines, onCodeChange }: CodePuzzleEditorProps) {
  const [items, setItems] = useState<PlacedLine[]>(() => {
    const shuffled = [...lines]
      .map((l) => ({ ...l, indent: 0 }))
      .sort((a, b) => a.id.localeCompare(b.id) * -1);
    return shuffled;
  });

  useEffect(() => {
    const code = items
      .map((item) => `${"    ".repeat(item.indent)}${item.code}`)
      .join("\n");
    onCodeChange(code);
  }, [items, onCodeChange]);

  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    const [removed] = next.splice(index, 1);
    next.splice(target, 0, removed);
    setItems(next);
  };

  const changeIndent = (index: number, delta: -1 | 1) => {
    setItems((prev) =>
      prev.map((item, idx) =>
        idx === index
          ? { ...item, indent: Math.max(0, Math.min(3, item.indent + delta)) }
          : item
      )
    );
  };

  const shuffleLines = () => {
    setItems((prev) => [...prev].sort(() => Math.random() - 0.5));
  };

  return (
    <div className="flex flex-col h-full gap-3 p-3 rounded-xl bg-slate-950/90 border border-slate-700/80">
      <div className="flex items-center justify-between">
        <span className="text-xs text-slate-300">
          Urutkan baris kode dan atur spasi menjorok (indentasi) dengan tombol panah:
        </span>
        <button
          type="button"
          onClick={shuffleLines}
          className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-md bg-slate-800 text-slate-300 hover:text-white border border-slate-700"
        >
          <Shuffle className="w-3.5 h-3.5" /> Acak
        </button>
      </div>

      <div className="flex flex-col gap-2 flex-1 overflow-auto">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-slate-900 border border-slate-700/90"
          >
            <div
              className="flex-1 font-mono text-xs sm:text-sm text-cyan-300 overflow-x-auto whitespace-nowrap"
              style={{ paddingLeft: `${item.indent * 20}px` }}
            >
              <span className="text-slate-500 mr-2 select-none">
                {item.indent > 0 ? "· ".repeat(item.indent * 2) : ""}
              </span>
              {item.code}
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                aria-label="Kurangi indentasi"
                onClick={() => changeIndent(idx, -1)}
                className="p-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 active:scale-95"
              >
                <Outdent className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Tambah indentasi"
                onClick={() => changeIndent(idx, 1)}
                className="p-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 active:scale-95"
              >
                <Indent className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Pindah ke atas"
                onClick={() => move(idx, -1)}
                disabled={idx === 0}
                className="p-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-30 active:scale-95"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Pindah ke bawah"
                onClick={() => move(idx, 1)}
                disabled={idx === items.length - 1}
                className="p-2 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-30 active:scale-95"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
