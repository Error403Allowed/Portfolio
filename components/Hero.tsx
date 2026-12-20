"use client";

import GlitchText from "@/components/GlitchText";
import SystemsPanel from "@/components/SystemsPanel";
import { profile } from "@/data/portfolio";

const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function Hero() {
  return (
    <section className="relative flex flex-col items-center w-full bg-c-0a0a0a py-16 px-6 md:py-[100px] md:px-[120px] overflow-hidden isolate">
      <div aria-hidden className="hero-grid absolute inset-0 -z-10 pointer-events-none" />
      <div className="flex items-center justify-center gap-[8px] h-[32px] px-[12px] md:px-[16px] bg-c-1a1a1a border-2 border-accent">
        <div className="w-[8px] h-[8px] bg-accent shrink-0" />
        <span className="font-ibm-mono text-[10px] md:text-[11px] font-bold text-accent tracking-[1px] md:tracking-[2px] whitespace-nowrap">
          [OPEN] // INTERNSHIPS + COLLABORATIONS
        </span>
      </div>

      <div className="h-8" />

      <h1 className="font-grotesk text-[clamp(32px,10vw,96px)] font-bold text-c-f5f5f0 tracking-[-1px] leading-none text-center w-full max-w-[1100px]">
        <GlitchText text="SHRRAVAN BALA." speed={45} delay={100} />
        <br />
        <GlitchText text="STUDENT ENGINEER." speed={45} delay={400} />
      </h1>
      <h1 className="font-grotesk text-[clamp(32px,10vw,96px)] font-bold text-accent tracking-[-1px] leading-none text-center w-full max-w-[1100px]">
        <GlitchText text="ML + AI SYSTEMS." speed={45} delay={700} />
      </h1>

      <div className="h-8" />

      <p className="font-ibm-mono text-[13px] md:text-[15px] text-c-888888 tracking-[0.5px] leading-[1.6] text-center w-full max-w-[800px]">
        {profile.heroDescription}
      </p>

      <div className="h-10 md:h-[48px]" />

      <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-[16px] w-full sm:w-auto">
        <button onClick={() => go("work")} className="flex items-center justify-center w-full sm:w-[220px] h-[56px] bg-accent hover:bg-accent-hover transition-colors btn-primary">
          <span className="font-grotesk text-[12px] font-bold text-c-0a0a0a tracking-[2px]">VIEW MY WORK</span>
        </button>
        <button onClick={() => go("contact")} className="flex items-center justify-center w-full sm:w-[200px] h-[56px] bg-c-0a0a0a border-2 border-c-3d3d3d hover:border-c-888888 transition-colors btn-ghost">
          <span className="font-ibm-mono text-[12px] text-c-888888 tracking-[2px]">CONTACT ME &gt;</span>
        </button>
      </div>

      <div className="h-6" />

      <p className="font-ibm-mono text-[11px] text-c-555555 tracking-[2px] text-center">
        PYTORCH // RAG // LLM TOOL-CALLING // FULLSTACK // CLOUD
      </p>

      <div className="h-12 md:h-[64px]" />

      <SystemsPanel />
    </section>
  );
}
