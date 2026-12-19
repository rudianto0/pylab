"use client";

import React, { useEffect, useRef, useState } from "react";
import * as Blockly from "blockly";
import { pythonGenerator } from "blockly/python";
import { Code2, Eye, EyeOff, Plus } from "lucide-react";

interface BlocklyEditorProps {
  initialCode: string;
  onCodeChange: (code: string) => void;
}

let blocksRegistered = false;

function registerCustomBlocks() {
  if (blocksRegistered) return;
  blocksRegistered = true;

  Blockly.Blocks["drone_maju"] = {
    init: function () {
      this.appendDummyInput().appendField("🚀 Drone Maju 1 Langkah");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(190);
      this.setTooltip("Menggerakkan drone 1 kotak ke depan");
    },
  };
  pythonGenerator.forBlock["drone_maju"] = () => "drone.maju()\n";

  Blockly.Blocks["drone_belok_kanan"] = {
    init: function () {
      this.appendDummyInput().appendField("↪️ Belok Kanan 90°");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(260);
    },
  };
  pythonGenerator.forBlock["drone_belok_kanan"] = () => "drone.belok_kanan()\n";

  Blockly.Blocks["drone_belok_kiri"] = {
    init: function () {
      this.appendDummyInput().appendField("↩️ Belok Kiri 90°");
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(260);
    },
  };
  pythonGenerator.forBlock["drone_belok_kiri"] = () => "drone.belok_kiri()\n";

  Blockly.Blocks["drone_ulangi"] = {
    init: function () {
      this.appendDummyInput()
        .appendField("🔁 Ulangi")
        .appendField(new Blockly.FieldNumber(4, 1, 20), "TIMES")
        .appendField("kali");
      this.appendStatementInput("DO").setCheck(null);
      this.setPreviousStatement(true, null);
      this.setNextStatement(true, null);
      this.setColour(150);
    },
  };
  pythonGenerator.forBlock["drone_ulangi"] = (block, generator) => {
    const times = block.getFieldValue("TIMES");
    const branch = generator.statementToCode(block, "DO") || "    pass\n";
    return `for _ in range(${times}):\n${branch}`;
  };
}

const TOOLBOX = {
  kind: "flyoutToolbox",
  contents: [
    { kind: "block", type: "drone_maju" },
    { kind: "block", type: "drone_belok_kanan" },
    { kind: "block", type: "drone_belok_kiri" },
    { kind: "block", type: "drone_ulangi" },
  ],
};

export function BlocklyEditor({ initialCode, onCodeChange }: BlocklyEditorProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const workspaceRef = useRef<Blockly.WorkspaceSvg | null>(null);
  const [livePython, setLivePython] = useState(initialCode);
  const [showPythonPreview, setShowPythonPreview] = useState(true);

  useEffect(() => {
    if (!containerRef.current) return;
    registerCustomBlocks();
    pythonGenerator.INDENT = "    ";

    const labDarkTheme = Blockly.Theme.defineTheme("learnpyDark", {
      name: "learnpyDark",
      base: Blockly.Themes.Classic,
      componentStyles: {
        workspaceBackgroundColour: "#0B1020",
        toolboxBackgroundColour: "#111827",
        toolboxForegroundColour: "#E2E8F0",
        flyoutBackgroundColour: "#161F33",
        flyoutForegroundColour: "#E2E8F0",
        flyoutOpacity: 0.95,
        scrollbarColour: "#334155",
        insertionMarkerColour: "#22D3EE",
        insertionMarkerOpacity: 0.5,
      },
    });

    const workspace = Blockly.inject(containerRef.current, {
      toolbox: TOOLBOX,
      media: "https://unpkg.com/blockly@11.2.2/media/",
      grid: { spacing: 20, length: 3, colour: "#25314D", snap: true },
      zoom: { controls: true, wheel: true, startScale: 0.95, maxScale: 1.5, minScale: 0.6 },
      trashcan: true,
      move: { scrollbars: true, drag: true, wheel: true },
      theme: labDarkTheme,
    });

    workspaceRef.current = workspace;

    // Seed initial block so canvas isn't empty
    const starterBlock = workspace.newBlock("drone_maju");
    starterBlock.initSvg();
    starterBlock.render();
    starterBlock.moveBy(30, 30);

    const updateCode = () => {
      const generated = pythonGenerator.workspaceToCode(workspace);
      const code = generated.trim() ? generated : "# Susun blok untuk menghasilkan kode Python";
      setLivePython(code);
      onCodeChange(code);
    };

    workspace.addChangeListener(updateCode);
    updateCode();

    const handleResize = () => Blockly.svgResize(workspace);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      workspace.dispose();
    };
  }, []);

  const tapToAddBlock = (type: string) => {
    const ws = workspaceRef.current;
    if (!ws) return;
    const newBlock = ws.newBlock(type);
    newBlock.initSvg();
    newBlock.render();

    const topBlocks = ws.getTopBlocks(true);
    if (topBlocks.length > 1) {
      let last = topBlocks[0];
      while (last.getNextBlock()) {
        last = last.getNextBlock()!;
      }
      if (last !== newBlock && last.nextConnection && newBlock.previousConnection) {
        last.nextConnection.connect(newBlock.previousConnection);
      }
    } else {
      newBlock.moveBy(30, 30);
    }
  };

  return (
    <div className="flex flex-col h-full gap-2">
      {/* Mobile-friendly Tap-to-Add Quick Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-900/90 border border-slate-700/80">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] uppercase tracking-wider text-slate-400 mr-1">
            Tap Tambah:
          </span>
          <button
            type="button"
            onClick={() => tapToAddBlock("drone_maju")}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 hover:bg-cyan-500/30 active:scale-95 transition"
          >
            <Plus className="w-3 h-3" /> Maju
          </button>
          <button
            type="button"
            onClick={() => tapToAddBlock("drone_belok_kanan")}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md bg-violet-500/20 text-violet-300 border border-violet-500/40 hover:bg-violet-500/30 active:scale-95 transition"
          >
            <Plus className="w-3 h-3" /> Kanan
          </button>
          <button
            type="button"
            onClick={() => tapToAddBlock("drone_belok_kiri")}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md bg-violet-500/20 text-violet-300 border border-violet-500/40 hover:bg-violet-500/30 active:scale-95 transition"
          >
            <Plus className="w-3 h-3" /> Kiri
          </button>
          <button
            type="button"
            onClick={() => tapToAddBlock("drone_ulangi")}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-500/30 active:scale-95 transition"
          >
            <Plus className="w-3 h-3" /> Ulangi
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowPythonPreview((v) => !v)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-md bg-slate-800 text-slate-300 border border-slate-700 hover:text-white"
        >
          {showPythonPreview ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          Dual-View Python
        </button>
      </div>

      {/* Blockly Workspace + Live Python Sync */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-2 min-h-[340px]">
        <div
          ref={containerRef}
          className={`${
            showPythonPreview ? "lg:col-span-8" : "lg:col-span-12"
          } w-full h-full min-h-[300px] rounded-xl overflow-hidden border border-slate-700/80`}
        />

        {showPythonPreview && (
          <div className="lg:col-span-4 flex flex-col rounded-xl bg-slate-950/90 border border-slate-700/80 overflow-hidden">
            <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-800 bg-slate-900/70">
              <Code2 className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-semibold text-slate-200">
                Live Python Preview
              </span>
            </div>
            <pre className="p-3 text-xs font-mono text-cyan-300 overflow-auto flex-1 whitespace-pre-wrap">
              {livePython}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
