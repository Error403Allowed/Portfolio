import SectionHeader from "./SectionHeader";
import { experience } from "@/data/portfolio";

interface StepCardProps {
  number: string;
  title: string;
  meta: string;
  description: string;
  bgColor?: string;
  borderColor?: string;
}

function StepCard({ number, title, meta, description, bgColor = "var(--c-0a0a0a)", borderColor = "var(--c-2d2d2d)" }: StepCardProps) {
  return (
    <div className="flex flex-col gap-4 p-8 md:p-[40px] border w-full md:flex-1 md:min-h-[260px]" style={{ backgroundColor: bgColor, borderColor }}>
      <span className="font-grotesk text-[48px] font-bold text-accent tracking-[-2px]">{number}</span>
      <h3 className="font-grotesk text-[20px] font-bold text-c-f5f5f0 tracking-[1px] leading-[1.2] whitespace-pre-line">{title}</h3>
      <span className="font-ibm-mono text-[11px] text-[#FF6B35] tracking-[1.5px]">{meta}</span>
      <p className="font-ibm-mono text-[11px] text-c-777777 tracking-[1px] leading-[1.6]">{description}</p>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section id="experience" className="flex flex-col w-full bg-c-0d0d0d py-16 px-6 md:py-[100px] md:px-[120px] gap-12 md:gap-[64px]">
      <SectionHeader label="[03] // EXPERIENCE" title={"WHERE I'VE\nWORKED."} />
      <div className="flex flex-col md:flex-row w-full gap-[2px]">
        {experience.map((e, i) => (
          <StepCard
            key={e.company}
            number={`0${i + 1}`}
            title={e.company.toUpperCase()}
            meta={`${e.role} // ${e.period}`.toUpperCase()}
            description={e.desc}
            bgColor={i === 1 ? "var(--c-111111)" : "var(--c-0a0a0a)"}
            borderColor={i === 1 ? "var(--accent)" : "var(--c-2d2d2d)"}
          />
        ))}
      </div>
    </section>
  );
}
