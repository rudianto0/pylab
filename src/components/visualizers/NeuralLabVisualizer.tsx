"use client";

import React, { useEffect, useRef, useState } from "react";
import { Play, Pause, RotateCcw } from "lucide-react";

const XOR_DATA = [
  { x: [-1, -1], y: 0 },
  { x: [-1, 1], y: 1 },
  { x: [1, -1], y: 1 },
  { x: [1, 1], y: 0 },
];

export function NeuralLabVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hiddenCount, setHiddenCount] = useState(4);
  const [running, setRunning] = useState(false);
  const [epoch, setEpoch] = useState(0);
  const [loss, setLoss] = useState(0.25);

  const weightsRef = useRef<{
    W1: number[][];
    b1: number[];
    W2: number[];
    b2: number;
  } | null>(null);

  const initWeights = (hCount: number) => {
    const rand = () => (Math.random() * 2 - 1) * 1.2;
    weightsRef.current = {
      W1: Array.from({ length: hCount }, () => [rand(), rand()]),
      b1: Array.from({ length: hCount }, () => 0),
      W2: Array.from({ length: hCount }, () => rand()),
      b2: 0,
    };
    setEpoch(0);
    setLoss(0.25);
  };

  useEffect(() => {
    initWeights(hiddenCount);
  }, [hiddenCount]);

  const tanh = (x: number) => Math.tanh(x);
  const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));

  const forward = (x: number[]) => {
    const w = weightsRef.current!;
    const h = w.W1.map((row, i) => tanh(row[0] * x[0] + row[1] * x[1] + w.b1[i]));
    const out = sigmoid(h.reduce((acc, val, i) => acc + val * w.W2[i], w.b2));
    return { h, out };
  };

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas || !weightsRef.current) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const step = 6;

    for (let px = 0; px < w; px += step) {
      for (let py = 0; py < h; py += step) {
        const x1 = (px / w) * 3 - 1.5;
        const x2 = (py / h) * 3 - 1.5;
        const { out } = forward([x1, x2]);
        const alpha = Math.abs(out - 0.5) * 0.7;
        ctx.fillStyle =
          out >= 0.5
            ? `rgba(34, 211, 238, ${alpha})`
            : `rgba(251, 113, 133, ${alpha})`;
        ctx.fillRect(px, py, step, step);
      }
    }

    for (const pt of XOR_DATA) {
      const cx = ((pt.x[0] + 1.5) / 3) * w;
      const cy = ((pt.x[1] + 1.5) / 3) * h;
      ctx.beginPath();
      ctx.arc(cx, cy, 7, 0, Math.PI * 2);
      ctx.fillStyle = pt.y === 1 ? "#22D3EE" : "#FB7185";
      ctx.fill();
      ctx.strokeStyle = "#0F172A";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  };

  useEffect(() => {
    drawCanvas();
  }, [epoch, hiddenCount]);

  useEffect(() => {
    if (!running) return;
    const interval = setInterval(() => {
      const w = weightsRef.current;
      if (!w) return;
      const lr = 0.25;
      let totalLoss = 0;

      for (let iter = 0; iter < 15; iter++) {
        totalLoss = 0;
        for (const pt of XOR_DATA) {
          const { h, out } = forward(pt.x);
          const err = out - pt.y;
          totalLoss += err * err;
          const dOut = err * out * (1 - out);

          for (let i = 0; i < hiddenCount; i++) {
            const dH = dOut * w.W2[i] * (1 - h[i] * h[i]);
            w.W2[i] -= lr * dOut * h[i];
            w.W1[i][0] -= lr * dH * pt.x[0];
            w.W1[i][1] -= lr * dH * pt.x[1];
            w.b1[i] -= lr * dH;
          }
          w.b2 -= lr * dOut;
        }
      }

      setEpoch((e) => e + 15);
      setLoss(totalLoss / XOR_DATA.length);
    }, 50);

    return () => clearInterval(interval);
  }, [running, hiddenCount]);

  return (
    <div className="flex flex-col gap-3 p-4 rounded-xl bg-slate-900/90 border border-slate-700/80">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-violet-300">
          Visual Neural Network Lab (XOR)
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded bg-violet-500/20 text-violet-200 border border-violet-500/40"
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {running ? "Pause" : "Train NN"}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              initWeights(hiddenCount);
            }}
            className="p-1.5 rounded bg-slate-800 text-slate-300 border border-slate-700"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <canvas
        ref={canvasRef}
        width={300}
        height={180}
        className="w-full h-44 rounded-lg bg-slate-950 border border-slate-800"
      />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
        <span className="text-cyan-300">Epoch: {epoch}</span>
        <span className={loss < 0.03 ? "text-emerald-400" : "text-amber-300"}>
          Loss: {loss.toFixed(4)}
        </span>
        <div className="flex items-center gap-2">
          <span className="text-slate-400">Hidden Neurons: {hiddenCount}</span>
          <input
            type="range"
            min="1"
            max="6"
            value={hiddenCount}
            onChange={(e) => {
              setRunning(false);
              setHiddenCount(parseInt(e.target.value, 10));
            }}
            className="w-20 accent-violet-400"
          />
        </div>
      </div>
    </div>
  );
}
