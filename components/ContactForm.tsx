"use client";

import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const field = "w-full bg-c-0a0a0a border-2 border-c-2d2d2d px-4 py-3 font-ibm-mono text-[16px] md:text-[13px] text-c-f5f5f0 tracking-[0.5px] placeholder:text-c-555555 focus:outline-none focus:border-accent transition-colors";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [company, setCompany] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [error, setError] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setStatus("idle");
    setError("");
    try {
      const res = await fetch("/api/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message, company }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("success");
        setName(""); setEmail(""); setMessage("");
      } else {
        setStatus("error");
        setError(data.error || "Failed to send message. Please try again.");
      }
    } catch {
      setStatus("error");
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <form id="contact-form" onSubmit={submit} className="scroll-mt-[90px] flex flex-col gap-5 w-full max-w-[700px] p-6 md:p-[40px] bg-c-111111 border-2 border-c-2d2d2d text-left">
      <span className="font-ibm-mono text-[11px] font-bold text-accent tracking-[3px]">{"// SEND A MESSAGE"}</span>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <label className="flex flex-col gap-2">
          <span className="font-ibm-mono text-[11px] md:text-[10px] text-c-888888 tracking-[2px]">NAME</span>
          <input className={field} required maxLength={120} value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-ibm-mono text-[11px] md:text-[10px] text-c-888888 tracking-[2px]">EMAIL</span>
          <input className={field} type="email" required maxLength={200} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </label>
      </div>
      <label className="flex flex-col gap-2">
        <span className="font-ibm-mono text-[11px] md:text-[10px] text-c-888888 tracking-[2px]">MESSAGE</span>
        <textarea className={`${field} resize-y`} required rows={5} maxLength={5000} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell me about your idea, project, or opportunity." />
      </label>
      <input type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={company} onChange={(e) => setCompany(e.target.value)} className="hidden" name="company" />
      <AnimatePresence initial={false}>
        {status === "success" && <motion.p key="ok" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden font-ibm-mono text-[12px] font-bold text-[#4ADE80] tracking-[1px]">[OK] MESSAGE SENT. I&apos;LL GET BACK TO YOU SOON.</motion.p>}
        {status === "error" && <motion.p key="err" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden font-ibm-mono text-[12px] font-bold text-[#FF6B35] tracking-[1px]">[ERR] {error}</motion.p>}
      </AnimatePresence>
      
      <button type="submit" disabled={sending} className={`flex items-center justify-center gap-3 w-full sm:w-[240px] h-[52px] bg-accent hover:bg-accent-hover btn-primary disabled:opacity-60 disabled:cursor-not-allowed font-grotesk text-[12px] font-bold text-c-0a0a0a tracking-[2px] ${status === "success" ? "btn-done" : ""}`}>
        {sending ? (<><span className="spinner" />SENDING...</>) : status === "success" ? "SENT" : "SEND MESSAGE >"}
      </button>
    </form>
  );
}
