"use client";

import React, { useEffect, useState } from "react";
import { Bot, BatteryCharging, ShieldAlert } from "lucide-react";

interface DroneGridVisualizerProps {
  config: {
    gridSize: number;
    start: [number, number];
    goal: [number, number];
    obstacles: [number, number][];
  };
  code: string;
  runTrigger: number;
  onGoalResult?: (reached: boolean, message: string) => void;
}

type Dir = 0 | 1 | 2 | 3; // 0: right, 1: down, 2: left, 3: up

function getIndentLevel(line: string): number {
  let count = 0;
  for (const ch of line) {
    if (ch === " ") count += 1;
    else if (ch === "\t") count += 4;
    else break;
  }
  return count;
}

function parseDroneBlock(lines: string[], startIdx: number, baseIndent: number): {
  cmds: ("maju" | "kanan" | "kiri")[];
  nextIdx: number;
} {
  const cmds: ("maju" | "kanan" | "kiri")[] = [];
  let i = startIdx;

  while (i < lines.length) {
    const raw = lines[i];
    const trimmed = raw.trim();
    if (!trimmed || trimmed.startsWith("#")) {
      i++;
      continue;
    }

    const indent = getIndentLevel(raw);
    if (indent < baseIndent) {
      break;
    }

    const loopMatch = trimmed.match(/^for\s+\w+\s+in\s+range\((\d+)\):/);
    if (loopMatch) {
      const count = Math.min(30, parseInt(loopMatch[1], 10));
      i++;
      // Find the indentation level of the first non-empty line inside the loop body
      let bodyStart = i;
      while (bodyStart < lines.length && (!lines[bodyStart].trim() || lines[bodyStart].trim().startsWith("#"))) {
        bodyStart++;
      }
      if (bodyStart < lines.length && getIndentLevel(lines[bodyStart]) > indent) {
        const bodyIndent = getIndentLevel(lines[bodyStart]);
        const nested = parseDroneBlock(lines, bodyStart, bodyIndent);
        for (let c = 0; c < count; c++) {
          cmds.push(...nested.cmds);
        }
        i = nested.nextIdx;
      } else {
        i = bodyStart;
      }
      continue;
    }

    if (trimmed.includes("drone.maju")) cmds.push("maju");
    else if (trimmed.includes("drone.belok_kanan")) cmds.push("kanan");
    else if (trimmed.includes("drone.belok_kiri")) cmds.push("kiri");
    i++;
  }

  return { cmds, nextIdx: i };
}

function parseDroneCommands(code: string): ("maju" | "kanan" | "kiri")[] {
  const lines = code.split(/\r?\n/);
  return parseDroneBlock(lines, 0, 0).cmds;
}

export function DroneGridVisualizer({
  config,
  code,
  runTrigger,
  onGoalResult,
}: DroneGridVisualizerProps) {
  const [pos, setPos] = useState<[number, number]>(config.start);
  const [dir, setDir] = useState<Dir>(0);
  const [crashed, setCrashed] = useState(false);
  const [statusMsg, setStatusMsg] = useState("Siap menjalankan blok drone...");

  useEffect(() => {
    setPos(config.start);
    setDir(0);
    setCrashed(false);
  }, [config]);

  useEffect(() => {
    if (runTrigger === 0) return;
    const cmds = parseDroneCommands(code);
    let currPos: [number, number] = [...config.start];
    let currDir: Dir = 0;
    let isCrashed = false;
    let stepIdx = 0;

    setPos(currPos);
    setDir(currDir);
    setCrashed(false);
    setStatusMsg("Drone bergerak...");

    if (cmds.length === 0) {
      setStatusMsg("Belum ada perintah drone. Susun blok dulu!");
      onGoalResult?.(false, "Belum ada perintah drone.");
      return;
    }

    const timer = setInterval(() => {
      if (stepIdx >= cmds.length || isCrashed) {
        clearInterval(timer);
        const reached =
          !isCrashed && currPos[0] === config.goal[0] && currPos[1] === config.goal[1];
        if (reached) {
          setStatusMsg("Berhasil! Drone mencapai titik target!");
          onGoalResult?.(true, "Drone sampai di target!");
        } else if (!isCrashed) {
          setStatusMsg(`Drone berhenti di (${currPos[0]}, ${currPos[1]}), belum sampai target (${config.goal[0]}, ${config.goal[1]}).`);
          onGoalResult?.(false, "Belum sampai target.");
        }
        return;
      }

      const cmd = cmds[stepIdx++];
      if (cmd === "kanan") {
        currDir = ((currDir + 1) % 4) as Dir;
      } else if (cmd === "kiri") {
        currDir = ((currDir + 3) % 4) as Dir;
      } else if (cmd === "maju") {
        const dx = currDir === 0 ? 1 : currDir === 2 ? -1 : 0;
        const dy = currDir === 1 ? 1 : currDir === 3 ? -1 : 0;
        const nx = currPos[0] + dx;
        const ny = currPos[1] + dy;
        const outOfBounds = nx < 0 || ny < 0 || nx >= config.gridSize || ny >= config.gridSize;
        const hitObstacle = config.obstacles.some(([ox, oy]) => ox === nx && oy === ny);
        if (outOfBounds || hitObstacle) {
          isCrashed = true;
          setCrashed(true);
          setStatusMsg("Ups! Drone menabrak dinding/rintangan!");
          onGoalResult?.(false, "Drone menabrak rintangan.");
        } else {
          currPos = [nx, ny];
        }
      }
      setPos([...currPos]);
      setDir(currDir);
    }, 320);

    return () => clearInterval(timer);
  }, [runTrigger]);

  const rotation = dir * 90;

  return (
    <div className="flex flex-col items-center gap-3 p-4 rounded-xl bg-slate-900/90 border border-slate-700/80">
      <div className="flex items-center justify-between w-full text-xs">
        <span className="font-semibold text-cyan-300">Simulasi Drone Lab</span>
        <span className="font-mono text-slate-400">
          Posisi: ({pos[0]}, {pos[1]}) → Target: ({config.goal[0]}, {config.goal[1]})
        </span>
      </div>

      <div
        className="grid gap-1.5 p-2 rounded-xl bg-slate-950 border border-slate-800"
        style={{
          gridTemplateColumns: `repeat(${config.gridSize}, minmax(0, 1fr))`,
        }}
      >
        {Array.from({ length: config.gridSize * config.gridSize }).map((_, idx) => {
          const x = idx % config.gridSize;
          const y = Math.floor(idx / config.gridSize);
          const isDrone = pos[0] === x && pos[1] === y;
          const isGoal = config.goal[0] === x && config.goal[1] === y;
          const isObs = config.obstacles.some(([ox, oy]) => ox === x && oy === y);

          return (
            <div
              key={`${x}-${y}`}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center border transition-all ${
                isObs
                  ? "bg-rose-950/60 border-rose-500/40"
                  : isGoal
                  ? "bg-emerald-950/60 border-emerald-400/50"
                  : "bg-slate-900/80 border-slate-800"
              }`}
            >
              {isDrone ? (
                <div
                  style={{ transform: `rotate(${rotation}deg)` }}
                  className={`transition-transform duration-200 ${
                    crashed ? "text-rose-400 animate-bounce" : "text-cyan-400"
                  }`}
                >
                  <Bot className="w-7 h-7" />
                </div>
              ) : isGoal ? (
                <BatteryCharging className="w-6 h-6 text-emerald-400 animate-pulse" />
              ) : isObs ? (
                <ShieldAlert className="w-5 h-5 text-rose-400/70" />
              ) : (
                <span className="text-[10px] font-mono text-slate-600">
                  {x},{y}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <p
        className={`text-xs font-medium text-center ${
          crashed ? "text-rose-400" : "text-slate-300"
        }`}
      >
        {statusMsg}
      </p>
    </div>
  );
}
