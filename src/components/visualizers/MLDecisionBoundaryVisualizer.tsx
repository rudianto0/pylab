"use client";

import React, { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";

interface Point {
  x: number;
  y: number;
  label: 0 | 1;
}

const INITIAL_POINTS: Point[] = [
  { x: 0.2, y: 0.25, label: 0 },
  { x: 0.28, y: 0.35, label: 0 },
  { x: 0.18, y: 0.45, label: 0 },
  { x: 0.35, y: 0.22, label: 0 },
  { x: 0.72, y: 0.7, label: 1 },
  { x: 0.8, y: 0.62, label: 1 },
  { x: 0.68, y: 0.8, label: 1 },
  { x: 0.84, y: 0.78, label: 1 },
];

export function MLDecisionBoundaryVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [points, setPoints] = useState<Point[]>(INITIAL_POINTS);
  const [activeClass, setActiveClass] = useState<0 | 1>(0);
  const [k, setK] = useState(3);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const step = 6;

    // Draw KNN Decision Boundary
    for (let px = 0; px < w; px += step) {
      for (let py = 0; py < h; py += step) {
        const nx = px / w;
        const ny = py / h;
        const dists = points
          .map((p) => ({
            d: (p.x - nx) ** 2 + (p.y - ny) ** 2,
            label: p.label,
          }))
          .sort((a, b) => a.d - b.d)
          .slice(0, Math.min(k, points.length));

        const votes = dists.reduce((acc, cur) => acc + (cur.label === 1 ? 1 : -1), 0);
        ctx.fillStyle = votes >= 0 ? "rgba(251, 113, 133, 0.22)" : "rgba(34, 211, 238, 0.22)";
        ctx.fillRect(px, py, step, step);
      }
    }

    // Draw points
    for (const p of points) {
      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, 6, 0, Math.PI * 2);
      ctx.fillStyle = p.label === 0 ? "#22D3EE" : "#FB7185";
      ctx.fill();
      ctx.strokeStyle = "#0F172A";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }, [points, k]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setPoints((prev) => [...prev, { x, y, label: activeClass }]);
  };

  return (
    <div className="flex flex-col gap-3 p-4 rounded-xl bg-slate-900/90 border border-slate-700/80">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-violet-300">
          ML Decision Boundary Lab (KNN)
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setActiveClass(0)}
            className={`px-2.5 py-1 text-xs rounded font-semibold border ${
              activeClass === 0
                ? "bg-cyan-500/30 text-cyan-200 border-cyan-400"
                : "bg-slate-800 text-slate-400 border-slate-700"
            }`}
          >
            + Kelas A
          </button>
          <button
            type="button"
            onClick={() => setActiveClass(1)}
            className={`px-2.5 py-1 text-xs rounded font-semibold border ${
              activeClass === 1
                ? "bg-rose-500/30 text-rose-200 border-rose-400"
                : "bg-slate-800 text-slate-400 border-slate-700"
            }`}
          >
            + Kelas B
          </button>
          <button
            type="button"
            onClick={() => setPoints(INITIAL_POINTS)}
            className="p-1.5 rounded bg-slate-800 text-slate-300 border border-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={320}
        height={200}
        onClick={handleCanvasClick}
        className="w-full h-48 rounded-lg bg-slate-950 border border-slate-800 cursor-crosshair"
      />

      <div className="flex items-center justify-between text-xs font-mono">
        <span className="text-slate-300">Nilai Tetangga K = {k}</span>
        <input
          type="range"
          min="1"
          max="9"
          step="2"
          value={k}
          onChange={(e) => setK(parseInt(e.target.value, 10))}
          className="w-40 accent-cyan-400"
        />
      </div>
      <p className="text-[11px] text-slate-400">
        Klik/ketuk area kanvas untuk menambah titik data baru dan lihat garis pemisahnya berubah!
      </p>
    </div>
  );
}
