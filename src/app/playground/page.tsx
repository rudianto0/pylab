"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { AppShell } from "@/components/AppShell";
import { PythonEditor } from "@/components/modes/PythonEditor";
import { pyodideClient } from "@/lib/pyodide-client";
import { downloadColabNotebook } from "@/lib/colab-exporter";
import type { ExecutionResult } from "@/types/curriculum";
import { Blocks, Code2, Download, Play, Terminal } from "lucide-react";

const BlocklyEditor = dynamic(
  () => import("@/components/modes/BlocklyEditor").then((m) => m.BlocklyEditor),
  { ssr: false }
);

const DEFAULT_SANDBOX_CODE = `# Sandbox Bebas LearnPy Lab
# Kamu bisa mencoba Python murni, NumPy, Pandas, atau Scikit-Learn!
import numpy as np

data = np.array([10, 20, 30, 40, 50])
print("Data:", data)
print("Rata-rata:", np.mean(data))
print("Standar Deviasi:", round(float(np.std(data)), 2))
`;

export default function PlaygroundPage() {
  const [mode, setMode] = useState<"python" | "blockly">("python");
  const [code, setCode] = useState(DEFAULT_SANDBOX_CODE);
  const [includeML, setIncludeML] = useState(true);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<ExecutionResult | null>(null);

  const runSandbox = async () => {
    setRunning(true);
    const res = await pyodideClient.runCode(code, {
      packages: includeML ? ["numpy", "pandas", "scikit-learn"] : [],
    });
    setResult(res);
    setRunning(false);
  };

  return (
    <AppShell>
    <div className="flex-1 flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div>
          <h1 className="text-base sm:text-lg font-bold">Sandbox Bebas (Free Playground)</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Eksperimen bebas menyusun blok atau menulis Python + NumPy/Pandas/Scikit-Learn di browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-lg overflow-hidden border border-slate-700">
            <button
              type="button"
              onClick={() => setMode("python")}
              className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold ${
                mode === "python" ? "bg-cyan-500 text-slate-950" : "bg-slate-800 text-slate-300"
              }`}
            >
              <Code2 className="w-3.5 h-3.5" /> Python
            </button>
            <button
              type="button"
              onClick={() => setMode("blockly")}
              className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold ${
                mode === "blockly" ? "bg-cyan-500 text-slate-950" : "bg-slate-800 text-slate-300"
              }`}
            >
              <Blocks className="w-3.5 h-3.5" /> Blok
            </button>
          </div>

          <label className="inline-flex items-center gap-1.5 text-xs text-slate-300 px-2">
            <input
              type="checkbox"
              checked={includeML}
              onChange={(e) => setIncludeML(e.target.checked)}
              className="accent-cyan-400"
            />
            Muat NumPy/Pandas/Sklearn
          </label>

          <button
            type="button"
            onClick={() =>
              downloadColabNotebook("Sandbox Eksperimen", code, "Eksperimen dari LearnPy Lab")
            }
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30"
          >
            <Download className="w-3.5 h-3.5" /> .ipynb
          </button>

          <button
            type="button"
            onClick={runSandbox}
            disabled={running}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-cyan-500 hover:bg-cyan-400 text-slate-950"
          >
            <Play className="w-4 h-4 fill-current" /> {running ? "Menjalankan..." : "Run"}
          </button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 min-h-[480px]">
        <div className="lg:col-span-7 flex flex-col">
          {mode === "python" ? (
            <PythonEditor value={code} onChange={setCode} />
          ) : (
            <BlocklyEditor initialCode={code} onCodeChange={setCode} />
          )}
        </div>

        <div className="lg:col-span-5 flex flex-col gap-3">
          {result?.friendlyError && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/40 text-xs text-rose-200">
              <strong className="text-rose-400 block mb-1">{result.friendlyError.title}</strong>
              {result.friendlyError.explanation}
            </div>
          )}

          <div className="flex-1 flex flex-col rounded-xl bg-slate-950 border border-slate-800 overflow-hidden">
            <div className="flex items-center justify-between px-3 py-2 border-b border-slate-800 bg-slate-900/70">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" /> Output Konsol
              </span>
              {result?.executionTimeMs !== undefined && (
                <span className="text-[11px] font-mono text-slate-500">
                  {result.executionTimeMs} ms
                </span>
              )}
            </div>
            <pre className="p-4 text-xs font-mono text-emerald-300 flex-1 overflow-auto whitespace-pre-wrap">
              {result?.stdout || "// Hasil eksekusi akan muncul di sini."}
            </pre>
          </div>
        </div>
      </div>
    </div>
    </AppShell>
  );
}
