"use client";

import GlitchText from "@/components/GlitchText";
import { profile } from "@/data/portfolio";
import ContactForm from "@/components/ContactForm";

export default function FinalCTA() {
  return (
    <section id="contact" className="flex flex-col items-center w-full bg-c-0a0a0a py-16 px-6 md:p-[120px] gap-10 md:gap-[48px] border-t-2 border-t-accent">
      <div className="flex items-center justify-center gap-[8px] h-[32px] px-[16px] bg-c-1a1a1a border-2 border-accent">
        <span className="font-ibm-mono text-[11px] font-bold text-accent tracking-[2px]">
          <GlitchText text="[OPEN TO OPPORTUNITIES]" speed={30} />
        </span>
      </div>
      <h2 className="font-grotesk text-[44px] md:text-[80px] font-bold text-c-f5f5f0 tracking-[-2px] leading-none text-center w-full max-w-[1000px] whitespace-pre-line">
        <GlitchText text={"LET'S BUILD\nSOMETHING."} speed={40} delay={200} />
      </h2>
      <p className="font-ibm-mono text-[10px] md:text-[14px] text-c-666666 tracking-[0.5px] md:tracking-[2px] text-center text-pretty w-full max-w-[700px] px-2">
        <GlitchText text="ALWAYS OPEN TO OPPORTUNITIES AND COLLABORATIONS. REACH OUT." speed={20} delay={450} />
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-4 md:gap-[16px] w-full sm:w-auto">
        <a href={`mailto:${profile.email}`} className="flex items-center justify-center w-full sm:w-[260px] h-[64px] bg-accent hover:bg-accent-hover transition-colors font-grotesk text-[13px] font-bold text-c-0a0a0a tracking-[2px] btn-primary">EMAIL ME</a>
        <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center justify-center w-full sm:w-[220px] h-[64px] bg-c-0a0a0a border-2 border-c-3d3d3d hover:border-c-888888 transition-colors font-ibm-mono text-[12px] text-c-666666 tracking-[2px] btn-ghost">GITHUB &gt;</a>
      </div>
      <span className="font-ibm-mono text-[12px] text-accent tracking-[1px]">{profile.email.toUpperCase()}</span>
      <ContactForm />
    </section>
  );
}
