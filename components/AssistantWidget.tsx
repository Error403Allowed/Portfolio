"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Role = "user" | "assistant";
interface ChatMessage { id: string; role: Role; content: string }

const MAX_HISTORY = 12;
const SUGGESTED = [
  "What does Shrravan's work experience look like?",
  "What experience does Shrravan have with backend services?",
  "What are some of Shrravan's projects involving AI?",
];

const mk = (role: Role, content: string): ChatMessage => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`,
  role,
  content,
});

const bubble = (role: Role) =>
  `pop-in-sm max-w-[88%] px-3 py-2 font-ibm-mono text-[12px] leading-[1.6] tracking-[0.5px] ${
    role === "user"
      ? "ml-auto bg-accent text-c-0a0a0a"
      : "mr-auto bg-c-1a1a1a text-c-f5f5f0 border border-c-2d2d2d"
  }`;

export default function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    mk("assistant", "Hey, I'm Shrravan's AI assistant. Ask me about his AI work, projects, tech stack, or how to collaborate."),
  ]);
  const boxRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const canSend = input.trim().length > 0 && !sending;
  const showSuggestions = useMemo(() => messages.every((m) => m.role !== "user"), [messages]);

  useEffect(() => {
    if (open) listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [open, messages]);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (e.target instanceof Node && boxRef.current?.contains(e.target)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", onDown, true);
    return () => document.removeEventListener("pointerdown", onDown, true);
  }, [open]);

  const send = async (raw: string) => {
    const content = raw.trim();
    if (!content || sending) return;
    const userMsg = mk("user", content);
    const history = [...messages, userMsg].slice(-MAX_HISTORY).map(({ role, content }) => ({ role, content }));
    setMessages((p) => [...p, userMsg]);
    setInput("");
    setSending(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history }),
      });
      const data: { answer?: string; error?: string } = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMessages((p) => [...p, mk("assistant", `AI request failed: ${data.error ?? "Chat request failed."}`)]);
      } else {
        setMessages((p) => [...p, mk("assistant", data.answer?.trim() || "I couldn't generate a useful response for that yet.")]);
      }
    } catch {
      setMessages((p) => [...p, mk("assistant", "AI backend is not reachable right now. Try again in a moment.")]);
    } finally {
      setSending(false);
    }
  };

  return (
    <div ref={boxRef} className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[60] flex flex-col items-end gap-[8px]">
      <AnimatePresence>
      {open && (
        <motion.section
          key="panel"
          initial={{ opacity: 0, scale: 0.92, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 16 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          style={{ transformOrigin: "bottom right" }}
          className="w-[min(calc(100vw-2rem),380px)] h-[min(78dvh,540px)] flex flex-col bg-c-0f0f0f border-2 border-accent"
        >
          <div className="flex items-center gap-3 px-4 h-[56px] border-b border-c-2d2d2d bg-c-111111 shrink-0">
            <div className="w-[10px] h-[10px] bg-accent" />
            <div className="flex flex-col">
              <span className="font-grotesk text-[12px] font-bold text-c-f5f5f0 tracking-[2px]">AI ASSISTANT</span>
              <span className="font-ibm-mono text-[11px] md:text-[10px] text-c-666666 tracking-[1px]">ASK ME ANYTHING ABOUT SHRRAVAN</span>
            </div>
          </div>

          <div ref={listRef} className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
            {messages.map((m) => (
              <motion.div key={m.id} initial={{ opacity: 0, y: 10, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }} style={{ transformOrigin: m.role === "user" ? "bottom right" : "bottom left" }} className={bubble(m.role)}>{m.content}</motion.div>
            ))}
            <AnimatePresence>{sending && <motion.div key="think" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0, marginTop: -12 }} className={`${bubble("assistant")} animate-pulse`}>Thinking...</motion.div>}</AnimatePresence>
          </div>

          <AnimatePresence initial={false}>
          {showSuggestions && (
            <motion.div key="sugg" exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }} style={{ overflow: "hidden" }} className="px-4 pb-3 shrink-0">
              <p className="font-ibm-mono text-[11px] md:text-[10px] text-c-555555 tracking-[2px] mb-2">TRY ASKING</p>
              <div className="flex flex-col gap-[6px]">
                {SUGGESTED.map((s) => (
                  <button key={s} onClick={() => void send(s)} disabled={sending} className="text-left font-ibm-mono text-[11px] px-3 py-2 bg-c-1a1a1a border border-c-2d2d2d text-c-888888 hover:border-accent hover:text-accent transition-colors disabled:opacity-60">
                    {s}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
          </AnimatePresence>

          <div className="flex items-end gap-2 p-3 border-t border-c-2d2d2d shrink-0">
            <textarea
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(input); }
              }}
              placeholder="Ask anything..."
              className="flex-1 max-h-28 resize-none bg-c-0a0a0a border border-c-2d2d2d px-3 py-2 font-ibm-mono text-[12px] text-c-f5f5f0 placeholder:text-c-555555 focus:outline-none focus:border-accent"
            />
            <button onClick={() => void send(input)} disabled={!canSend} aria-label="Send message" className="w-[40px] h-[40px] bg-accent text-c-0a0a0a disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center shrink-0">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" /></svg>
            </button>
          </div>
        </motion.section>
      )}
      </AnimatePresence>
      <button onClick={() => setOpen((v) => !v)} aria-label={open ? "Close chat" : "Open chat"} className="flex items-center justify-center w-[48px] h-[48px] bg-accent hover:bg-accent-hover transition-colors btn-primary">
        <motion.span key={open ? "x" : "c"} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} transition={{ duration: 0.18 }} className="flex">
        {open ? (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="text-c-0a0a0a"><path d="M18 6L6 18M6 6l12 12" /></svg>
        ) : (
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" className="text-c-0a0a0a"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
        )}
        </motion.span>
      </button>
    </div>
  );
}
