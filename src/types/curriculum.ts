export type LearningMode =
  | "blockly"
  | "flowchart"
  | "code-puzzle"
  | "bug-hunter"
  | "python"
  | "visualizer"
  | "neural-lab";

export type VisualizerType =
  | "none"
  | "drone-grid"
  | "logic-gates"
  | "memory-trace"
  | "sorting-arena"
  | "graph-bfs-dfs"
  | "math-vector-gd"
  | "ml-decision-boundary"
  | "neural-playground"
  | "cnn-filter"
  | "attention-heatmap";

export interface TestCase {
  id: string;
  description: string;
  assertCode?: string;
  expectedOutputContains?: string;
  expectedGridGoal?: [number, number];
}

export interface PuzzleLine {
  id: string;
  code: string;
  correctOrder: number;
  correctIndent: number;
  isDistractor?: boolean;
}

export interface ReadingSection {
  heading: string;
  body: string;
  codeExample?: string;
}

export interface ReadingMaterial {
  summary: string;
  sections: ReadingSection[];
  keyTakeaways: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Lesson {
  slug: string;
  phaseId: string;
  order: number;
  title: string;
  subtitle: string;
  isBoss?: boolean;
  xpReward: number;
  badgeCode?: string;
  badgeName?: string;
  mode: LearningMode;
  visualizer: VisualizerType;
  requiredPackages?: ("numpy" | "pandas" | "scikit-learn")[];
  /** Stage 1: Structured Reading Material */
  readingMaterial?: ReadingMaterial;
  /** Stage 2: Multiple-Choice Quiz */
  quiz?: QuizQuestion[];
  /** Stage 3: Practice Pedagogy */
  pedagogy: {
    analogy: string;
    experimentGuide: string;
    codeBridge: string;
    challengePrompt: string;
  };
  hints: [string, string, string];
  starterCode: string;
  solutionCode?: string;
  puzzleLines?: PuzzleLine[];
  droneConfig?: {
    gridSize: number;
    start: [number, number];
    goal: [number, number];
    obstacles: [number, number][];
    energies?: [number, number][];
  };
  testCases: TestCase[];
  supportsColabExport?: boolean;
}

export interface Phase {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  rankTitle: string;
  description: string;
  accentColor: "cyan" | "violet" | "emerald" | "amber";
  modeSummary: string;
  lessons: Lesson[];
}

export interface TraceStep {
  line: number;
  event: "line" | "call" | "return";
  funcName: string;
  locals: Record<string, string>;
  stack: string[];
  stdout: string;
}

export interface ExecutionResult {
  success: boolean;
  stdout: string;
  stderr: string;
  friendlyError?: {
    title: string;
    explanation: string;
    line?: number;
    rawError: string;
  };
  testResults?: {
    id: string;
    description: string;
    passed: boolean;
    message?: string;
  }[];
  traceSteps?: TraceStep[];
  executionTimeMs?: number;
}
