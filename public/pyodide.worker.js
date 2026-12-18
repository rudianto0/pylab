/* eslint-disable no-undef */
// Pyodide Web Worker for LearnPy Lab
// Runs Python, NumPy, Pandas, Scikit-Learn & sys.settrace safely off the main thread.

let pyodide = null;
let loadingPromise = null;
const loadedPackages = new Set();

async function initPyodide() {
  if (pyodide) return pyodide;
  if (loadingPromise) return loadingPromise;

  loadingPromise = (async () => {
    self.postMessage({ type: "status", status: "loading", message: "Memuat mesin Python (Pyodide)..." });
    importScripts("https://cdn.jsdelivr.net/pyodide/v0.27.2/full/pyodide.js");
    pyodide = await loadPyodide({
      indexURL: "https://cdn.jsdelivr.net/pyodide/v0.27.2/full/",
    });
    self.postMessage({ type: "status", status: "ready", message: "Mesin Python siap!" });
    return pyodide;
  })();

  return loadingPromise;
}

async function ensurePackages(packages) {
  if (!packages || packages.length === 0) return;
  const py = await initPyodide();
  const missing = packages.filter((p) => !loadedPackages.has(p));
  if (missing.length > 0) {
    self.postMessage({
      type: "status",
      status: "loading",
      message: `Memuat pustaka ilmiah (${missing.join(", ")})...`,
    });
    await py.loadPackage(missing);
    missing.forEach((p) => loadedPackages.add(p));
    self.postMessage({ type: "status", status: "ready", message: "Pustaka siap!" });
  }
}

self.onmessage = async (event) => {
  const { id, type, code, packages, testCases, enableTrace } = event.data;

  if (type === "preload") {
    try {
      await initPyodide();
      if (packages && packages.length > 0) {
        await ensurePackages(packages);
      }
      self.postMessage({ id, type: "preloaded", success: true });
    } catch (err) {
      self.postMessage({ id, type: "preloaded", success: false, error: String(err) });
    }
    return;
  }

  if (type === "run") {
    const startTime = performance.now();
    try {
      const py = await initPyodide();
      await ensurePackages(packages || []);

      // Reset stdout/stderr capture
      py.runPython(`
import sys, io, json
_learnpy_stdout = io.StringIO()
_learnpy_stderr = io.StringIO()
sys.stdout = _learnpy_stdout
sys.stderr = _learnpy_stderr
`);

      let traceSteps = [];

      if (enableTrace) {
        // Run with sys.settrace to capture memory snapshots (capped at 150 steps)
        const escapedCode = JSON.stringify(code);
        const traceResultJson = py.runPython(`
import sys, json

_trace_steps = []
_user_code = ${escapedCode}
_max_steps = 150

def _safe_repr(val):
    try:
        r = repr(val)
        return r[:80] + "..." if len(r) > 80 else r
    except Exception:
        return "<object>"

def _tracer(frame, event, arg):
    if frame.f_code.co_filename != "<user_script>":
        return _tracer
    if len(_trace_steps) >= _max_steps:
        return None
    if event in ("line", "call", "return"):
        locs = {}
        for k, v in frame.f_locals.items():
            if not k.startswith("_") and not callable(v):
                locs[k] = _safe_repr(v)
        stack = []
        f = frame
        while f is not None:
            if f.f_code.co_filename == "<user_script>":
                name = f.f_code.co_name
                stack.append("main" if name == "<module>" else name)
            f = f.f_back
        _trace_steps.append({
            "line": frame.f_lineno,
            "event": event,
            "funcName": "main" if frame.f_code.co_name == "<module>" else frame.f_code.co_name,
            "locals": locs,
            "stack": list(reversed(stack)),
            "stdout": _learnpy_stdout.getvalue()
        })
    return _tracer

_exec_ns = {"__name__": "__main__"}
_compiled = compile(_user_code, "<user_script>", "exec")
sys.settrace(_tracer)
try:
    exec(_compiled, _exec_ns)
finally:
    sys.settrace(None)

json.dumps(_trace_steps)
`);
        traceSteps = JSON.parse(traceResultJson);
      } else {
        await py.runPythonAsync(code);
      }

      const stdout = py.runPython("_learnpy_stdout.getvalue()");
      const stderr = py.runPython("_learnpy_stderr.getvalue()");

      // Run test cases if provided
      let testResults = [];
      if (testCases && testCases.length > 0) {
        for (const tc of testCases) {
          let passed = true;
          let message = "Lulus";
          try {
            if (tc.expectedOutputContains !== undefined) {
              if (!stdout.includes(tc.expectedOutputContains)) {
                passed = false;
                message = `Output belum mengandung "${tc.expectedOutputContains}"`;
              }
            }
            if (passed && tc.assertCode) {
              await py.runPythonAsync(tc.assertCode);
            }
          } catch (tcErr) {
            passed = false;
            message = String(tcErr).split("\n").slice(-2).join(" ");
          }
          testResults.push({
            id: tc.id,
            description: tc.description,
            passed,
            message,
          });
        }
      }

      self.postMessage({
        id,
        type: "result",
        success: true,
        stdout,
        stderr,
        testResults,
        traceSteps,
        executionTimeMs: Math.round(performance.now() - startTime),
      });
    } catch (err) {
      let stdout = "";
      try {
        if (pyodide) {
          stdout = pyodide.runPython("_learnpy_stdout.getvalue()");
        }
      } catch {
        // ignore
      }
      self.postMessage({
        id,
        type: "result",
        success: false,
        stdout,
        stderr: String(err),
        executionTimeMs: Math.round(performance.now() - startTime),
      });
    }
  }
};
