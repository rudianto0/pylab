"use client";

import React, { useRef } from "react";
import CodeMirror, { type ReactCodeMirrorRef } from "@uiw/react-codemirror";
import { python } from "@codemirror/lang-python";
import { oneDark } from "@codemirror/theme-one-dark";
import { useLabStore } from "@/store/useLabStore";

interface PythonEditorProps {
  value: string;
  onChange: (value: string) => void;
}

const MOBILE_SYMBOLS = [
  { label: "Tab", insert: "    " },
  { label: ":", insert: ":" },
  { label: "( )", insert: "()" },
  { label: "[ ]", insert: "[]" },
  { label: "{ }", insert: "{}" },
  { label: '""', insert: '""' },
  { label: "=", insert: " = " },
  { label: "_", insert: "_" },
  { label: "#", insert: "# " },
];

export function PythonEditor({ value, onChange }: PythonEditorProps) {
  const theme = useLabStore((s) => s.theme);
  const editorRef = useRef<ReactCodeMirrorRef>(null);

  const insertSymbol = (text: string) => {
    const view = editorRef.current?.view;
    if (!view) {
      onChange(value + text);
      return;
    }
    const { from, to } = view.state.selection.main;
    view.dispatch({
      changes: { from, to, insert: text },
      selection: { anchor: from + text.length },
    });
    view.focus();
  };

  return (
    <div className="flex flex-col h-full rounded-xl overflow-hidden border border-slate-700/80 bg-[#1e222a]">
      <div className="flex-1 min-h-[260px] overflow-auto">
        <CodeMirror
          ref={editorRef}
          value={value}
          height="100%"
          minHeight="280px"
          theme={theme === "dark" ? oneDark : "light"}
          extensions={[python()]}
          onChange={(val) => onChange(val)}
          basicSetup={{
            lineNumbers: true,
            highlightActiveLineGutter: true,
            autocompletion: true,
            indentOnInput: true,
          }}
          className="h-full text-sm font-mono"
        />
      </div>

      {/* Mobile-Friendly Quick Symbol Bar */}
      <div className="flex items-center gap-1.5 px-2 py-1.5 bg-slate-900 border-t border-slate-800 overflow-x-auto">
        <span className="text-[10px] uppercase tracking-wider text-slate-400 shrink-0 mr-1">
          Simbol:
        </span>
        {MOBILE_SYMBOLS.map((sym) => (
          <button
            key={sym.label}
            type="button"
            onClick={() => insertSymbol(sym.insert)}
            className="px-2.5 py-1.5 min-w-[36px] text-xs font-mono font-semibold rounded bg-slate-800 text-cyan-300 border border-slate-700 hover:bg-slate-700 active:scale-95 shrink-0"
          >
            {sym.label}
          </button>
        ))}
      </div>
    </div>
  );
}
