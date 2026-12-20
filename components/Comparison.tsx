import SectionHeader from "./SectionHeader";
import { skillEvidence } from "@/data/portfolio";

const colors: Record<string, string> = {
  CONTRIBUTOR: "#FF6B35",
  SHIPPED: "var(--accent)",
  CERTIFIED: "var(--accent)",
  WORKING: "var(--c-888888)",
  LEARNING: "var(--c-666666)",
};

export default function Comparison() {
  return (
    <section id="proficiency" className="flex flex-col w-full bg-c-050505 py-16 px-6 md:py-[100px] md:px-[120px] gap-12 md:gap-[64px]">
      <SectionHeader
        label="[07] // PROFICIENCY"
        title={"HOW DEEP\nIT GOES."}
        subtitle="NO SELF-RATED BARS. EVERY SKILL IS TIED TO SOMETHING I SHIPPED, EARNED OR AM STILL LEARNING."
      />
      <div className="flex flex-col w-full border border-c-2d2d2d">
        <div className="hidden md:grid grid-cols-[240px_150px_1fr] gap-6 px-[32px] h-[48px] items-center bg-c-111111 border-b-2 border-b-accent">
          {["SKILL", "LEVEL", "EVIDENCE"].map((h) => (
            <span key={h} className="font-grotesk text-[11px] font-bold text-c-888888 tracking-[2px]">{h}</span>
          ))}
        </div>
        {skillEvidence.map((s, i) => (
          <div
            key={s.name}
            className={`grid grid-cols-1 md:grid-cols-[240px_150px_1fr] gap-2 md:gap-6 items-start px-6 md:px-[32px] py-5 ${i % 2 ? "bg-c-0d0d0d" : "bg-c-0a0a0a"} ${i < skillEvidence.length - 1 ? "border-b border-c-1d1d1d" : ""}`}
          >
            <span className="font-grotesk text-[14px] font-bold text-c-f5f5f0 tracking-[0.5px]">{s.name}</span>
            <span
              className="font-ibm-mono text-[11px] md:text-[10px] font-bold tracking-[2px] px-[10px] h-[24px] flex items-center border w-fit"
              style={{ color: colors[s.level], borderColor: colors[s.level] }}
            >
              {s.level}
            </span>
            <p className="font-ibm-mono text-[12px] text-c-777777 tracking-[0.5px] leading-[1.6]">{s.evidence}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
