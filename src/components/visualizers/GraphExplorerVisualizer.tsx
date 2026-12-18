"use client";

import React, { useState } from "react";
import { Play, RotateCcw } from "lucide-react";

const GRAPH: Record<string, string[]> = {
  A: ["B", "C"],
  B: ["A", "D", "E"],
  C: ["A", "F"],
  D: ["B"],
  E: ["B", "F"],
  F: ["C", "E"],
};

const POS: Record<string, { x: number; y: number }> = {
  A: { x: 60, y: 90 },
  B: { x: 150, y: 40 },
  C: { x: 150, y: 140 },
  D: { x: 250, y: 25 },
  E: { x: 250, y: 90 },
  F: { x: 320, y: 140 },
};

const EDGES: [string, string][] = [
  ["A", "B"],
  ["A", "C"],
  ["B", "D"],
  ["B", "E"],
  ["C", "F"],
  ["E", "F"],
];

export function GraphExplorerVisualizer() {
  const [visited, setVisited] = useState<string[]>([]);
  const [running, setRunning] = useState(false);

  const runTraversal = async (mode: "BFS" | "DFS") => {
    if (running) return;
    setRunning(true);
    setVisited([]);
    const seen = new Set<string>(["A"]);
    const order: string[] = [];

    if (mode === "BFS") {
      const q = ["A"];
      while (q.length > 0) {
        const node = q.shift()!;
        order.push(node);
        for (const nxt of GRAPH[node]) {
          if (!seen.has(nxt)) {
            seen.add(nxt);
            q.push(nxt);
          }
        }
      }
    } else {
      const stack = ["A"];
      const dfsSeen = new Set<string>();
      while (stack.length > 0) {
        const node = stack.pop()!;
        if (dfsSeen.has(node)) continue;
        dfsSeen.add(node);
        order.push(node);
        for (const nxt of [...GRAPH[node]].reverse()) {
          if (!dfsSeen.has(nxt)) stack.push(nxt);
        }
      }
    }

    for (let i = 0; i < order.length; i++) {
      setVisited(order.slice(0, i + 1));
      await new Promise((r) => setTimeout(r, 450));
    }
    setRunning(false);
  };

  return (
    <div className="flex flex-col gap-3 p-4 rounded-xl bg-slate-900/90 border border-slate-700/80">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-cyan-300">
          Graph Explorer (BFS vs DFS dari Node A)
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => runTraversal("BFS")}
            disabled={running}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/40"
          >
            <Play className="w-3 h-3" /> BFS
          </button>
          <button
            type="button"
            onClick={() => runTraversal("DFS")}
            disabled={running}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded bg-violet-500/20 text-violet-300 border border-violet-500/40"
          >
            <Play className="w-3 h-3" /> DFS
          </button>
          <button
            type="button"
            onClick={() => setVisited([])}
            disabled={running}
            className="p-1.5 rounded bg-slate-800 text-slate-300 border border-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <svg viewBox="0 0 380 180" className="w-full h-44 rounded-lg bg-slate-950 border border-slate-800">
        {EDGES.map(([u, v]) => (
          <line
            key={`${u}-${v}`}
            x1={POS[u].x}
            y1={POS[u].y}
            x2={POS[v].x}
            y2={POS[v].y}
            stroke="#334155"
            strokeWidth="2.5"
          />
        ))}
        {Object.entries(POS).map(([node, { x, y }]) => {
          const isVisited = visited.includes(node);
          const isTarget = node === "F";
          return (
            <g key={node}>
              <circle
                cx={x}
                cy={y}
                r="17"
                fill={isVisited ? "#0E7490" : "#1E293B"}
                stroke={isTarget ? "#34D399" : isVisited ? "#22D3EE" : "#475569"}
                strokeWidth="2.5"
              />
              <text
                x={x}
                y={y + 4}
                textAnchor="middle"
                fill="#F8FAFC"
                fontSize="12"
                fontWeight="bold"
                fontFamily="monospace"
              >
                {node}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="text-xs font-mono text-slate-300">
        Urutan Kunjungan: {visited.length > 0 ? visited.join(" → ") : "Klik BFS atau DFS"}
      </div>
    </div>
  );
}
