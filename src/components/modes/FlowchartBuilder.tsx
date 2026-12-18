"use client";

import React, { useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  type Node,
  type Edge,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Play } from "lucide-react";

const baseNodes: Node[] = [
  {
    id: "start",
    position: { x: 160, y: 10 },
    data: { label: "START (Mulai)" },
    style: {
      borderRadius: "9999px",
      background: "#161F33",
      color: "#22D3EE",
      border: "2px solid #22D3EE",
      padding: "8px 16px",
      fontSize: 12,
      fontWeight: 600,
    },
  },
  {
    id: "input",
    position: { x: 145, y: 90 },
    data: { label: "Input: total_belanja" },
    style: {
      background: "#161F33",
      color: "#E2E8F0",
      border: "1px solid #475569",
      padding: "8px 14px",
      fontSize: 12,
    },
  },
  {
    id: "decision",
    position: { x: 140, y: 175 },
    data: { label: "total >= 100.000 ?" },
    style: {
      background: "#1E1B4B",
      color: "#A78BFA",
      border: "2px solid #A78BFA",
      padding: "10px 14px",
      fontSize: 12,
      fontWeight: 600,
    },
  },
  {
    id: "yes",
    position: { x: 20, y: 275 },
    data: { label: "diskon = 15.000" },
    style: {
      background: "#064E3B",
      color: "#34D399",
      border: "1px solid #34D399",
      padding: "8px 14px",
      fontSize: 12,
    },
  },
  {
    id: "no",
    position: { x: 265, y: 275 },
    data: { label: "diskon = 0" },
    style: {
      background: "#3F1D2B",
      color: "#FB7185",
      border: "1px solid #FB7185",
      padding: "8px 14px",
      fontSize: 12,
    },
  },
  {
    id: "end",
    position: { x: 145, y: 365 },
    data: { label: "Output: total - diskon" },
    style: {
      borderRadius: "9999px",
      background: "#161F33",
      color: "#22D3EE",
      border: "2px solid #22D3EE",
      padding: "8px 16px",
      fontSize: 12,
      fontWeight: 600,
    },
  },
];

export function FlowchartBuilder() {
  const [testTotal, setTestTotal] = useState(120000);
  const [simulating, setSimulating] = useState(false);

  const isYes = testTotal >= 100000;

  const edges: Edge[] = [
    { id: "e1", source: "start", target: "input", animated: simulating },
    { id: "e2", source: "input", target: "decision", animated: simulating },
    {
      id: "e3",
      source: "decision",
      target: "yes",
      label: "Ya",
      animated: simulating && isYes,
      style: { stroke: isYes ? "#34D399" : "#475569", strokeWidth: isYes ? 2.5 : 1 },
    },
    {
      id: "e4",
      source: "decision",
      target: "no",
      label: "Tidak",
      animated: simulating && !isYes,
      style: { stroke: !isYes ? "#FB7185" : "#475569", strokeWidth: !isYes ? 2.5 : 1 },
    },
    {
      id: "e5",
      source: "yes",
      target: "end",
      animated: simulating && isYes,
      style: { stroke: isYes ? "#34D399" : "#475569" },
    },
    {
      id: "e6",
      source: "no",
      target: "end",
      animated: simulating && !isYes,
      style: { stroke: !isYes ? "#FB7185" : "#475569" },
    },
  ];

  return (
    <div className="flex flex-col h-full gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-900/90 border border-slate-700/80">
        <div className="flex items-center gap-2 text-xs">
          <span className="text-slate-300">Simulasi Input `total`:</span>
          <input
            type="number"
            value={testTotal}
            onChange={(e) => setTestTotal(Number(e.target.value) || 0)}
            className="w-28 px-2 py-1 rounded bg-slate-800 border border-slate-600 text-cyan-300 font-mono"
          />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-emerald-300">
            Jalur: {isYes ? "YA (Diskon 15rb)" : "TIDAK (Diskon 0)"}
          </span>
          <button
            type="button"
            onClick={() => setSimulating((s) => !s)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30"
          >
            <Play className="w-3.5 h-3.5" />
            {simulating ? "Hentikan Pulsa" : "Simulasi Alur"}
          </button>
        </div>
      </div>

      <div className="flex-1 min-h-[340px] rounded-xl overflow-hidden border border-slate-700/80 bg-[#0B1020]">
        <ReactFlow nodes={baseNodes} edges={edges} fitView proOptions={{ hideAttribution: true }}>
          <Background color="#1E293B" gap={18} />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}
