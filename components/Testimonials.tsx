import SectionHeader from "./SectionHeader";
import { extracurriculars } from "@/data/portfolio";

export default function Testimonials() {
  return (
    <section id="beyond" className="flex flex-col w-full bg-c-0a0a0a py-16 px-6 md:py-[100px] md:px-[120px] gap-12 md:gap-[64px]">
      <SectionHeader
        label="[05] // BEYOND CODE"
        title={"OUTSIDE THE\nEDITOR."}
        subtitle="COMPETITIONS, AWARDS AND TEAMS. THE SAME HABITS: PRACTISE, COMPETE, ITERATE."
      />
      <div className="grid grid-cols-1 md:grid-cols-3 w-full gap-[2px]">
        {extracurriculars.map((e, i) => (
          <div
            key={e.title}
            className={`flex flex-col gap-3 p-8 md:p-[32px] bg-c-111111 border ${i < 2 ? "border-accent" : "border-c-2d2d2d"}`}
          >
            <span className="font-ibm-mono text-[11px] md:text-[10px] font-bold text-c-555555 tracking-[2px]">[{e.tag}]</span>
            <span className="font-grotesk text-[26px] md:text-[30px] font-bold text-accent tracking-[-0.5px] leading-[1.05]">{e.result}</span>
            <h3 className="font-grotesk text-[14px] font-bold text-c-f5f5f0 tracking-[1px] leading-[1.3] uppercase">{e.title}</h3>
            <span className="font-ibm-mono text-[11px] text-c-888888 tracking-[1px] uppercase">{e.role}</span>
            <p className="font-ibm-mono text-[12px] text-c-777777 tracking-[0.5px] leading-[1.7] mt-1">{e.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
