import { translatePythonError } from "./error-translator";
import type { ExecutionResult, TestCase } from "@/types/curriculum";

type StatusListener = (status: "idle" | "loading" | "ready", message: string) => void;

class PyodideClient {
  private worker: Worker | null = null;
  private statusListeners = new Set<StatusListener>();
  private currentStatus: "idle" | "loading" | "ready" = "idle";
  private currentMessage = "Menunggu inisialisasi...";
  private reqCounter = 0;

  onStatusChange(listener: StatusListener) {
    this.statusListeners.add(listener);
    listener(this.currentStatus, this.currentMessage);
    return () => {
      this.statusListeners.delete(listener);
    };
  }

  private emitStatus(status: "idle" | "loading" | "ready", message: string) {
    this.currentStatus = status;
    this.currentMessage = message;
    this.statusListeners.forEach((l) => l(status, message));
  }

  private getWorker(): Worker {
    if (!this.worker) {
      this.worker = new Worker("/pyodide.worker.js");
      this.worker.addEventListener("message", (event) => {
        if (event.data?.type === "status") {
          this.emitStatus(event.data.status, event.data.message);
        }
      });
    }
    return this.worker;
  }

  private resetWorker() {
    if (this.worker) {
      this.worker.terminate();
      this.worker = null;
      this.emitStatus("idle", "Mesin Python di-reset.");
    }
  }

  preload(packages: string[] = []) {
    if (typeof window === "undefined") return;
    const worker = this.getWorker();
    worker.postMessage({ type: "preload", packages });
  }

  runCode(
    code: string,
    options: {
      packages?: string[];
      testCases?: TestCase[];
      enableTrace?: boolean;
      timeoutMs?: number;
    } = {}
  ): Promise<ExecutionResult> {
    const { packages = [], testCases = [], enableTrace = false, timeoutMs = 12000 } = options;

    return new Promise((resolve) => {
      const worker = this.getWorker();
      const id = ++this.reqCounter;
      let settled = false;

      const timer = setTimeout(() => {
        if (settled) return;
        settled = true;
        worker.removeEventListener("message", handleMessage);
        this.resetWorker();
        const rawError = "TimeoutError: Eksekusi melebihi batas waktu (kemungkinan infinite loop).";
        resolve({
          success: false,
          stdout: "",
          stderr: rawError,
          friendlyError: translatePythonError(rawError),
        });
      }, timeoutMs);

      const handleMessage = (event: MessageEvent) => {
        const data = event.data;
        if (data?.type !== "result" || data?.id !== id) return;
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        worker.removeEventListener("message", handleMessage);

        if (!data.success && data.stderr) {
          resolve({
            success: false,
            stdout: data.stdout || "",
            stderr: data.stderr,
            friendlyError: translatePythonError(data.stderr),
            executionTimeMs: data.executionTimeMs,
          });
        } else {
          resolve({
            success: true,
            stdout: data.stdout || "",
            stderr: data.stderr || "",
            testResults: data.testResults || [],
            traceSteps: data.traceSteps || [],
            executionTimeMs: data.executionTimeMs,
          });
        }
      };

      worker.addEventListener("message", handleMessage);
      worker.postMessage({
        id,
        type: "run",
        code,
        packages,
        testCases,
        enableTrace,
      });
    });
  }
}

export const pyodideClient = new PyodideClient();
