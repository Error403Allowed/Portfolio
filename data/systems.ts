export interface Node { tag: string; title: string; lines: string[] }
export interface System {
  id: string;
  name: string;
  status: string;
  summary: string;
  nodes: Node[];
  extras: Node[];
  stack: string[];
}

export const systems: System[] = [
  {
    id: "analogix",
    name: "ANALOGIX",
    status: "LIVE // BETA",
    summary: "AI study platform for Years 7-12. The tutor answers from the student's own material and the curriculum, rather than from model memory alone.",
    nodes: [
      { tag: "01 CLIENT", title: "Next.js + TypeScript", lines: ["Notes, flashcards, quizzes", "Planner and study rooms"] },
      { tag: "02 API", title: "REST + AI SDK", lines: ["Endpoints documented in repo", "Vercel AI SDK for LLM calls"] },
      { tag: "03 RETRIEVAL", title: "RAG context", lines: ["Student notes and uploads", "ACARA curriculum content"] },
      { tag: "04 INFERENCE", title: "Groq-hosted LLM", lines: ["Tutor answers", "Short-answer quiz feedback"] },
    ],
    extras: [
      { tag: "PERSISTENCE", title: "Supabase / PostgreSQL", lines: ["Documents, flashcards, deadlines, sessions"] },
      { tag: "REAL-TIME", title: "Yjs (CRDT)", lines: ["Shared documents in collaborative study rooms"] },
      { tag: "KNOWN LIMITS", title: "Beta", lines: ["Rooms need more multi-user testing", "Tutor memory still being refined"] },
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Groq", "Vercel AI SDK", "Yjs", "Tailwind"],
  },
  {
    id: "quantus",
    name: "QUANTUS",
    status: "RESEARCH // CLI",
    summary: "A sequence model I wrote in PyTorch that classifies a stock's next move from technical indicators. A research project for learning the full ML loop, not trading advice.",
    nodes: [
      { tag: "01 INGEST", title: "yfinance", lines: ["5y of daily OHLCV by default", "Local cache, optional refetch"] },
      { tag: "02 FEATURES", title: "Technical indicators", lines: ["RSI, MACD, EMA 20/50/200", "Volatility and momentum, 11 inputs"] },
      { tag: "03 MODEL", title: "GRU classifier", lines: ["11 > 32 > 16 > 3, dropout", "SELL / HOLD / BUY"] },
      { tag: "04 OUTPUT", title: "Prediction + confidence", lines: ["Interactive CLI", "Any US ticker"] },
      { tag: "05 EXPLAIN", title: "Groq (optional)", lines: ["3 reasons + 3 risks", "CLI works without it"] },
    ],
    extras: [
      { tag: "SOURCE LAYOUT", title: "cli / pipeline / train", lines: ["models, config and tests alongside", "Training kept separate from inference"] },
      { tag: "ALSO USES", title: "Finnhub, Pydantic, YAML", lines: ["News sentiment source", "Typed config with local overrides"] },
    ],
    stack: ["Python", "PyTorch", "scikit-learn", "pandas", "NumPy", "yfinance", "ta", "Click", "Groq"],
  },
];
