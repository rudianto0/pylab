"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import type { ExecutionResult, Lesson } from "@/types/curriculum";
import { CURRICULUM_PHASES, getNextLesson } from "@/data/curriculum";
import { useLabStore } from "@/store/useLabStore";
import { pyodideClient } from "@/lib/pyodide-client";
import { downloadColabNotebook } from "@/lib/colab-exporter";

import { PythonEditor } from "@/components/modes/PythonEditor";
import { CodePuzzleEditor } from "@/components/modes/CodePuzzleEditor";
import { DroneGridVisualizer } from "@/components/visualizers/DroneGridVisualizer";
import { LogicGatesVisualizer } from "@/components/visualizers/LogicGatesVisualizer";
import { MemoryTraceVisualizer } from "@/components/visualizers/MemoryTraceVisualizer";
import { SortingArenaVisualizer } from "@/components/visualizers/SortingArenaVisualizer";
import { GraphExplorerVisualizer } from "@/components/visualizers/GraphExplorerVisualizer";
import { MathGradientVisualizer } from "@/components/visualizers/MathGradientVisualizer";
import { MLDecisionBoundaryVisualizer } from "@/components/visualizers/MLDecisionBoundaryVisualizer";
import { NeuralLabVisualizer } from "@/components/visualizers/NeuralLabVisualizer";
import {
  AttentionHeatmapVisualizer,
  CNNFilterVisualizer,
} from "@/components/visualizers/CNNAndAttentionVisualizer";

import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Download,
  HelpCircle,
  Lightbulb,
  Lock,
  Play,
  RotateCcw,
  Sparkles,
  StepForward,
  Terminal,
} from "lucide-react";

const BlocklyEditor = dynamic(
  () => import("@/components/modes/BlocklyEditor").then((m) => m.BlocklyEditor),
  {
    ssr: false,
    loading: () => (
      <div className="h-[340px] rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-xs text-slate-500">
        Memuat Blockly Logic Playground...
      </div>
    ),
  }
);

const FlowchartBuilder = dynamic(
  () => import("@/components/modes/FlowchartBuilder").then((m) => m.FlowchartBuilder),
  {
    ssr: false,
    loading: () => (
      <div className="h-[340px] rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-xs text-slate-500">
        Memuat Flowchart Simulator...
      </div>
    ),
  }
);

interface LabWorkspaceProps {
  lesson: Lesson;
}

export function LabWorkspace({ lesson }: LabWorkspaceProps) {
  const {
    savedCode,
    saveWorkspaceCode,
    savedNotes,
    saveNote,
    completedLessons,
    markMaterialRead,
    markQuizPassed,
    completeLesson,
  } = useLabStore();

  const progress = completedLessons[lesson.slug];
  const materialRead = Boolean(progress?.materialRead);
  const quizPassed = Boolean(progress?.quizPassed);
  const isCompleted = progress?.status === "completed";

  const [stage, setStage] = useState<"read" | "quiz" | "practice">(() => {
    if (quizPassed) return "practice";
    if (materialRead) return "quiz";
    return "read";
  });

  // Quiz state
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Practice state
  const [code, setCode] = useState(() => savedCode[lesson.slug] || lesson.starterCode);
  const [mobileTab, setMobileTab] = useState<"materi" | "lab" | "hasil">("materi");
  const [hintsShown, setHintsShown] = useState(0);
  const [running, setRunning] = useState(false);
  const [pyStatus, setPyStatus] = useState<{ status: string; message: string }>({
    status: "idle",
    message: "",
  });
  const [result, setResult] = useState<ExecutionResult | null>(null);
  const [showRawError, setShowRawError] = useState(false);
  const [droneRunTrigger, setDroneRunTrigger] = useState(0);
  const [dronePassed, setDronePassed] = useState<boolean | null>(null);
  const [justCompleted, setJustCompleted] = useState(false);

  const nextLesson = getNextLesson(lesson.slug);
  const currentPhaseIdx = CURRICULUM_PHASES.findIndex((p) => p.id === lesson.phaseId);
  const nextPhase =
    currentPhaseIdx >= 0 && currentPhaseIdx + 1 < CURRICULUM_PHASES.length
      ? CURRICULUM_PHASES[currentPhaseIdx + 1]
      : undefined;

  useEffect(() => {
    const unsub = pyodideClient.onStatusChange((status, message) => {
      setPyStatus({ status, message });
    });
    if (lesson.mode !== "blockly") {
      pyodideClient.preload(lesson.requiredPackages || []);
    }
    return unsub;
  }, [lesson]);

  const handleCodeChange = useCallback(
    (newCode: string) => {
      setCode(newCode);
      saveWorkspaceCode(lesson.slug, newCode);
    },
    [lesson.slug, saveWorkspaceCode]
  );

  const markPassedIfAllClear = (allPassed: boolean) => {
    if (allPassed) {
      completeLesson(
        lesson.slug,
        lesson.xpReward,
        hintsShown,
        lesson.badgeCode,
        lesson.isBoss && nextPhase ? nextPhase.id : undefined
      );
      setJustCompleted(true);
    }
  };

  const handleRun = async (enableTrace = false) => {
    if (lesson.visualizer === "drone-grid") {
      setDronePassed(null);
      setDroneRunTrigger((t) => t + 1);
      setMobileTab("hasil");
      return;
    }

    setRunning(true);
    setShowRawError(false);
    setMobileTab("hasil");

    const res = await pyodideClient.runCode(code, {
      packages: lesson.requiredPackages || [],
      testCases: lesson.testCases,
      enableTrace,
    });

    setResult(res);
    setRunning(false);

    if (res.success && res.testResults && res.testResults.every((t) => t.passed)) {
      markPassedIfAllClear(true);
    }
  };

  const handleDroneGoalResult = (reached: boolean, message: string) => {
    setDronePassed(reached);
    setResult({
      success: reached,
      stdout: message,
      stderr: "",
      testResults: [
        {
          id: lesson.testCases[0]?.id || "drone-goal",
          description: lesson.testCases[0]?.description || "Drone sampai di target",
          passed: reached,
          message,
        },
      ],
    });
    if (reached) {
      markPassedIfAllClear(true);
    }
  };

  const resetCode = () => {
    handleCodeChange(lesson.starterCode);
    setResult(null);
    setDronePassed(null);
  };

  const quizQuestions = lesson.quiz || [];
  const correctCount = quizQuestions.filter(
    (q) => selectedAnswers[q.id] === q.correctIndex
  ).length;
  const quizScore =
    quizQuestions.length > 0 ? Math.round((correctCount / quizQuestions.length) * 100) : 100;
  const isQuizPassing = quizScore >= 60;

  const handleFinishReading = () => {
    markMaterialRead(lesson.slug);
    setStage(quizQuestions.length > 0 ? "quiz" : "practice");
  };

  const handleSubmitQuiz = () => {
    setQuizSubmitted(true);
    if (isQuizPassing) {
      markQuizPassed(lesson.slug, quizScore);
    }
  };

  return (
    <div className="flex-1 flex flex-col max-w-[1600px] w-full mx-auto px-2 sm:px-4 py-3 gap-3 pb-20 lg:pb-4">
      {/* Top Lesson Header + 3-Stage Stepper */}
      <div className="flex flex-col gap-3 px-3 py-3 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/dashboard"
              className="p-2 rounded-lg bg-[#F4F6F9] dark:bg-[#0F141E] border border-[#E2E8F0] dark:border-[#263043] text-[#526075] dark:text-[#94A3B8] hover:text-[#3B5BDB] shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-sm sm:text-base font-bold truncate">{lesson.title}</h1>
                {isCompleted && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30">
                    <CheckCircle2 className="w-3 h-3" /> Selesai
                  </span>
                )}
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-700 dark:text-cyan-400 border border-cyan-500/30">
                  +{lesson.xpReward} XP
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                {lesson.subtitle}
              </p>
            </div>
          </div>

          {stage === "practice" && (
            <div className="flex items-center gap-2 flex-wrap">
              {pyStatus.status === "loading" && (
                <span className="text-[11px] font-mono text-amber-600 dark:text-amber-400 animate-pulse">
                  {pyStatus.message}
                </span>
              )}

              {lesson.supportsColabExport && (
                <button
                  type="button"
                  onClick={() => downloadColabNotebook(lesson.title, code, lesson.subtitle)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/40 hover:bg-amber-500/25"
                >
                  <Download className="w-3.5 h-3.5" /> Ekspor Colab (.ipynb)
                </button>
              )}

              <button
                type="button"
                onClick={resetCode}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>

              {lesson.visualizer === "memory-trace" && (
                <button
                  type="button"
                  onClick={() => handleRun(true)}
                  disabled={running}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-violet-500/15 text-violet-700 dark:text-violet-300 border border-violet-500/40 hover:bg-violet-500/25 disabled:opacity-50"
                >
                  <StepForward className="w-3.5 h-3.5" /> Trace Step
                </button>
              )}

              <button
                type="button"
                onClick={() => handleRun(false)}
                disabled={running}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#3B5BDB] hover:bg-[#364FC7] text-white shadow-sm btn-tactile disabled:opacity-50"
              >
                <Play className="w-4 h-4 fill-current" />
                {running ? "Menjalankan..." : "Run"}
              </button>
            </div>
          )}
        </div>

        {/* 3-Stage Stepper Bar */}
        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[#E2E8F0] dark:border-[#263043]">
          <button
            type="button"
            onClick={() => setStage("read")}
            className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-semibold border transition btn-tactile ${
              stage === "read"
                ? "bg-[#3B5BDB] text-white border-[#3B5BDB]"
                : materialRead
                ? "bg-[#ECFDF5] dark:bg-[#34D399]/15 text-[#1E7E5A] dark:text-[#34D399] border-[#1E7E5A]/30"
                : "bg-[#F4F6F9] dark:bg-[#0F141E] text-[#526075] dark:text-[#94A3B8] border-[#E2E8F0] dark:border-[#263043]"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">1. Baca Materi</span>
          </button>

          <button
            type="button"
            disabled={!materialRead && !quizPassed}
            onClick={() => setStage("quiz")}
            className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-semibold border transition disabled:opacity-45 btn-tactile ${
              stage === "quiz"
                ? "bg-[#3B5BDB] text-white border-[#3B5BDB]"
                : quizPassed
                ? "bg-[#ECFDF5] dark:bg-[#34D399]/15 text-[#1E7E5A] dark:text-[#34D399] border-[#1E7E5A]/30"
                : "bg-[#F4F6F9] dark:bg-[#0F141E] text-[#526075] dark:text-[#94A3B8] border-[#E2E8F0] dark:border-[#263043]"
            }`}
          >
            {materialRead || quizPassed ? (
              <ClipboardCheck className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Lock className="w-3.5 h-3.5 shrink-0" />
            )}
            <span className="truncate">2. Kuis Pilihan Ganda</span>
          </button>

          <button
            type="button"
            disabled={!quizPassed}
            onClick={() => setStage("practice")}
            className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-semibold border transition disabled:opacity-45 btn-tactile ${
              stage === "practice"
                ? "bg-[#3B5BDB] text-white border-[#3B5BDB]"
                : isCompleted
                ? "bg-[#ECFDF5] dark:bg-[#34D399]/15 text-[#1E7E5A] dark:text-[#34D399] border-[#1E7E5A]/30"
                : "bg-[#F4F6F9] dark:bg-[#0F141E] text-[#526075] dark:text-[#94A3B8] border-[#E2E8F0] dark:border-[#263043]"
            }`}
          >
            {quizPassed ? (
              <Code2 className="w-3.5 h-3.5 shrink-0" />
            ) : (
              <Lock className="w-3.5 h-3.5 shrink-0" />
            )}
            <span className="truncate">3. Lab Praktik</span>
          </button>
        </div>
      </div>

      {/* STAGE 1: MATERI BACAAN */}
      {stage === "read" && (
        <div className="max-w-3xl w-full mx-auto p-5 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-cyan-500/10 text-cyan-700 dark:text-cyan-400">
              <BookOpen className="w-3.5 h-3.5" /> Tahap 1 — Bahan Bacaan Materi
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold">{lesson.title}</h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {lesson.readingMaterial?.summary || lesson.pedagogy.analogy}
            </p>
          </div>

          <div className="space-y-5">
            {(lesson.readingMaterial?.sections || []).map((sec, idx) => (
              <div key={idx} className="space-y-2">
                <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
                  {sec.heading}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {sec.body}
                </p>
                {sec.codeExample && (
                  <pre className="p-3.5 rounded-xl bg-slate-900 text-cyan-300 text-xs font-mono overflow-x-auto border border-slate-800">
                    {sec.codeExample}
                  </pre>
                )}
              </div>
            ))}

            <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 space-y-1.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400 uppercase">
                <Lightbulb className="w-4 h-4" /> Analogi Sederhana
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                {lesson.pedagogy.analogy}
              </p>
            </div>

            {lesson.readingMaterial?.keyTakeaways && (
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 space-y-2">
                <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase">
                  Rangkuman Poin Kunci
                </div>
                <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700 dark:text-slate-200">
                  {lesson.readingMaterial.keyTakeaways.map((pt, idx) => (
                    <li key={idx}>{pt}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={handleFinishReading}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#3B5BDB] hover:bg-[#364FC7] text-white font-semibold text-sm transition shadow-sm btn-tactile"
            >
              Selesai Membaca, Lanjut ke Kuis <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 2: KUIS PILIHAN GANDA */}
      {stage === "quiz" && (
        <div className="max-w-3xl w-full mx-auto p-5 sm:p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-6">
          <div className="space-y-1">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-700 dark:text-violet-400">
              <ClipboardCheck className="w-3.5 h-3.5" /> Tahap 2 — Kuis Pemahaman
            </span>
            <h2 className="text-xl font-extrabold">Uji Pemahaman Sebelum Praktik</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Jawab pertanyaan di bawah ini (minimal 60% benar) untuk membuka Lab Praktik.
            </p>
          </div>

          <div className="space-y-5">
            {quizQuestions.map((q, qIdx) => {
              const chosen = selectedAnswers[q.id];
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 space-y-3"
                >
                  <p className="text-sm font-bold">
                    {qIdx + 1}. {q.question}
                  </p>
                  <div className="space-y-2">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = chosen === optIdx;
                      const isCorrect = q.correctIndex === optIdx;
                      let style =
                        "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:border-cyan-500";
                      if (quizSubmitted) {
                        if (isCorrect) {
                          style =
                            "bg-emerald-50 dark:bg-emerald-500/15 border-emerald-500 text-emerald-800 dark:text-emerald-200 font-semibold";
                        } else if (isSelected && !isCorrect) {
                          style =
                            "bg-rose-50 dark:bg-rose-500/15 border-rose-500 text-rose-800 dark:text-rose-200";
                        }
                      } else if (isSelected) {
                        style =
                          "bg-cyan-50 dark:bg-cyan-500/15 border-cyan-500 text-cyan-900 dark:text-cyan-200 font-semibold";
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={quizSubmitted && isQuizPassing}
                          onClick={() => {
                            setQuizSubmitted(false);
                            setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                          }}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border-[1.5px] text-sm transition flex items-center gap-3 btn-tactile ${style}`}
                        >
                          <span className="w-6 h-6 rounded-lg bg-[#F4F6F9] dark:bg-[#0F141E] border border-[#E2E8F0] dark:border-[#263043] flex items-center justify-center text-xs font-mono font-bold shrink-0">
                            {String.fromCharCode(65 + optIdx)}
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <p className="text-xs text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-200 dark:border-slate-800">
                      <strong>Pembahasan:</strong> {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => setStage("read")}
              className="text-xs font-semibold text-slate-500 hover:text-cyan-600"
            >
              ← Baca Materi Lagi
            </button>

            <div className="flex items-center gap-3">
              {quizSubmitted && (
                <span
                  className={`text-xs font-bold ${
                    isQuizPassing ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600"
                  }`}
                >
                  Skor: {quizScore}% {isQuizPassing ? "(Lulus!)" : "(Coba lagi ya)"}
                </span>
              )}

              {!quizSubmitted || !isQuizPassing ? (
                <button
                  type="button"
                  disabled={Object.keys(selectedAnswers).length < quizQuestions.length}
                  onClick={handleSubmitQuiz}
                  className="px-5 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 disabled:opacity-40 text-white font-bold text-sm transition"
                >
                  Periksa Jawaban
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setStage("practice")}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition"
                >
                  Buka Lab Praktik <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* STAGE 3: LAB PRAKTIK (3-Panel Desktop / Tabbed Mobile) */}
      {stage === "practice" && (
        <>
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 min-h-[540px]">
            {/* PANEL KIRI */}
            <section
              className={`${
                mobileTab === "materi" ? "flex" : "hidden lg:flex"
              } lg:col-span-3 flex-col gap-3 p-4 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 overflow-y-auto max-h-[calc(100vh-210px)]`}
            >
              <div className="space-y-3 text-xs sm:text-sm leading-relaxed">
                <div className="p-3 rounded-xl bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/25">
                  <div className="font-bold text-violet-700 dark:text-violet-400 text-xs uppercase tracking-wider mb-1">
                    Panduan Eksperimen
                  </div>
                  <p className="text-slate-700 dark:text-slate-200 text-xs">
                    {lesson.pedagogy.experimentGuide}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
                  <div className="font-bold text-slate-600 dark:text-slate-300 text-xs uppercase tracking-wider mb-1">
                    Jembatan ke Python
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 text-xs">
                    {lesson.pedagogy.codeBridge}
                  </p>
                </div>

                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30">
                  <div className="font-bold text-emerald-700 dark:text-emerald-400 text-xs uppercase tracking-wider mb-1">
                    Tantangan Misi
                  </div>
                  <p className="text-slate-800 dark:text-slate-100 text-xs font-medium">
                    {lesson.pedagogy.challengePrompt}
                  </p>
                </div>
              </div>

              {/* 3-Level Progressive Hints */}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 inline-flex items-center gap-1">
                    <HelpCircle className="w-3.5 h-3.5" /> Hint Bertahap ({hintsShown}/3)
                  </span>
                  {hintsShown < 3 && (
                    <button
                      type="button"
                      onClick={() => setHintsShown((h) => Math.min(3, h + 1))}
                      className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/25"
                    >
                      Buka Hint {hintsShown + 1}
                    </button>
                  )}
                </div>

                {lesson.hints.slice(0, hintsShown).map((hint, i) => (
                  <div
                    key={i}
                    className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/25 text-xs text-amber-900 dark:text-amber-200"
                  >
                    <strong className="text-amber-700 dark:text-amber-400">
                      Hint {i + 1}:
                    </strong>{" "}
                    {hint}
                  </div>
                ))}
              </div>

              {/* Personal Notes */}
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <label className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                  Catatan Pribadi
                </label>
                <textarea
                  rows={2}
                  value={savedNotes[lesson.slug] || ""}
                  onChange={(e) => saveNote(lesson.slug, e.target.value)}
                  placeholder="Tulis catatan pemahamanmu di sini..."
                  className="w-full p-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs resize-none"
                />
              </div>
            </section>

            {/* PANEL TENGAH */}
            <section
              className={`${
                mobileTab === "lab" ? "flex" : "hidden lg:flex"
              } lg:col-span-5 flex-col gap-2 min-h-[420px]`}
            >
              {lesson.mode === "blockly" ? (
                <BlocklyEditor initialCode={code} onCodeChange={handleCodeChange} />
              ) : lesson.mode === "code-puzzle" && lesson.puzzleLines ? (
                <CodePuzzleEditor lines={lesson.puzzleLines} onCodeChange={handleCodeChange} />
              ) : lesson.mode === "flowchart" ? (
                <div className="flex flex-col gap-2 h-full">
                  <div className="h-[260px]">
                    <FlowchartBuilder />
                  </div>
                  <div className="flex-1">
                    <PythonEditor value={code} onChange={handleCodeChange} />
                  </div>
                </div>
              ) : (
                <PythonEditor value={code} onChange={handleCodeChange} />
              )}
            </section>

            {/* PANEL KANAN */}
            <section
              className={`${
                mobileTab === "hasil" ? "flex" : "hidden lg:flex"
              } lg:col-span-4 flex-col gap-3 overflow-y-auto max-h-[calc(100vh-210px)]`}
            >
              {lesson.visualizer === "drone-grid" && lesson.droneConfig && (
                <DroneGridVisualizer
                  config={lesson.droneConfig}
                  code={code}
                  runTrigger={droneRunTrigger}
                  onGoalResult={handleDroneGoalResult}
                />
              )}
              {lesson.visualizer === "logic-gates" && <LogicGatesVisualizer />}
              {lesson.visualizer === "memory-trace" && (
                <MemoryTraceVisualizer steps={result?.traceSteps || []} />
              )}
              {lesson.visualizer === "sorting-arena" && <SortingArenaVisualizer />}
              {lesson.visualizer === "graph-bfs-dfs" && <GraphExplorerVisualizer />}
              {lesson.visualizer === "math-vector-gd" && <MathGradientVisualizer />}
              {lesson.visualizer === "ml-decision-boundary" && <MLDecisionBoundaryVisualizer />}
              {lesson.visualizer === "neural-playground" && <NeuralLabVisualizer />}
              {lesson.visualizer === "cnn-filter" && <CNNFilterVisualizer />}
              {lesson.visualizer === "attention-heatmap" && <AttentionHeatmapVisualizer />}

              {result?.friendlyError && (
                <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-300 dark:border-rose-500/40 space-y-2">
                  <div className="flex items-center gap-2 text-rose-700 dark:text-rose-400 font-bold text-xs sm:text-sm">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    {result.friendlyError.title}
                  </div>
                  <p className="text-xs text-rose-800 dark:text-rose-200 leading-relaxed">
                    {result.friendlyError.explanation}
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowRawError((v) => !v)}
                    className="text-[11px] underline text-rose-600 dark:text-rose-300/80"
                  >
                    {showRawError ? "Sembunyikan error asli" : "Lihat detail error asli Python"}
                  </button>
                  {showRawError && (
                    <pre className="p-2 rounded bg-slate-950 text-[11px] font-mono text-rose-300 overflow-x-auto whitespace-pre-wrap">
                      {result.friendlyError.rawError}
                    </pre>
                  )}
                </div>
              )}

              <div className="flex flex-col rounded-xl bg-slate-950 border border-slate-800 overflow-hidden">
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
                <pre className="p-3 text-xs font-mono text-emerald-300 min-h-[90px] max-h-[180px] overflow-auto whitespace-pre-wrap">
                  {result?.stdout
                    ? result.stdout
                    : "// Tekan tombol Run untuk melihat hasil eksekusi."}
                </pre>
              </div>

              <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Pemeriksaan Misi
                </h3>
                {lesson.testCases.map((tc) => {
                  const tcRes = result?.testResults?.find((r) => r.id === tc.id);
                  const passed =
                    tcRes?.passed ??
                    (lesson.visualizer === "drone-grid" ? dronePassed : undefined);
                  return (
                    <div
                      key={tc.id}
                      className={`p-2.5 rounded-lg border text-xs flex items-start gap-2 ${
                        passed === true
                          ? "bg-emerald-50 dark:bg-emerald-500/10 border-emerald-400 text-emerald-800 dark:text-emerald-300"
                          : passed === false
                          ? "bg-rose-50 dark:bg-rose-500/10 border-rose-400 text-rose-800 dark:text-rose-300"
                          : "bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400"
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium">{tc.description}</p>
                        {tcRes && !tcRes.passed && tcRes.message && (
                          <p className="text-[11px] opacity-80 mt-0.5">{tcRes.message}</p>
                        )}
                      </div>
                    </div>
                  );
                })}

                {(justCompleted || isCompleted) && (
                  <div className="pt-2 flex flex-col gap-2">
                    {justCompleted && (
                      <div className="p-2.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/20 border border-emerald-400/50 text-emerald-800 dark:text-emerald-200 text-xs flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-emerald-600 dark:text-emerald-300 shrink-0" />
                        <span>
                          Hebat! Misi selesai (+{lesson.xpReward} XP)
                          {lesson.badgeName ? ` & Badge "${lesson.badgeName}" terbuka!` : "!"}
                        </span>
                      </div>
                    )}
                    {nextLesson ? (
                      <Link
                        href={`/learn/${nextLesson.slug}`}
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition"
                      >
                        Lanjut ke: {nextLesson.title} <ArrowRight className="w-4 h-4" />
                      </Link>
                    ) : (
                      <Link
                        href="/roadmap"
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs sm:text-sm transition"
                      >
                        Kembali ke Roadmap (Kurikulum Tamat!)
                      </Link>
                    )}
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* MOBILE STICKY TAB BAR (< 1024px) */}
          <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 grid grid-cols-3 h-14">
            <button
              type="button"
              onClick={() => setMobileTab("materi")}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${
                mobileTab === "materi"
                  ? "text-cyan-600 dark:text-cyan-400"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              <BookOpen className="w-4 h-4" /> Misi
            </button>
            <button
              type="button"
              onClick={() => setMobileTab("lab")}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold ${
                mobileTab === "lab"
                  ? "text-cyan-600 dark:text-cyan-400"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              <Code2 className="w-4 h-4" /> Lab
            </button>
            <button
              type="button"
              onClick={() => setMobileTab("hasil")}
              className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold relative ${
                mobileTab === "hasil"
                  ? "text-cyan-600 dark:text-cyan-400"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              <Terminal className="w-4 h-4" /> Hasil
              {result && (
                <span
                  className={`absolute top-2 right-1/3 w-2 h-2 rounded-full ${
                    result.success ? "bg-emerald-500" : "bg-rose-500"
                  }`}
                />
              )}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
