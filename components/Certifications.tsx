import SectionHeader from "./SectionHeader";
import { certifications } from "@/data/portfolio";

export default function Certifications() {
  return (
    <section id="certifications" className="flex flex-col w-full bg-c-080808 py-16 px-6 md:py-[100px] md:px-[120px] gap-12 md:gap-[64px]">
      <SectionHeader label="[10] // CERTIFICATIONS" title={"CERTIFIED.\nVERIFIED."} />
      <div className="flex flex-col w-full gap-[2px]">
        {certifications.map((c) => (
          <div key={c.title} className="flex flex-col md:flex-row gap-8 md:gap-[48px] p-8 md:p-[40px] bg-c-111111 border-2 border-accent w-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/aws-certified-cloud-practitioner.png" alt={c.title} className="w-[160px] h-[160px] object-contain bg-c-0a0a0a border border-c-2d2d2d p-3 shrink-0" />
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-center h-[28px] px-[12px] bg-c-1a1a1a border border-accent w-fit">
                <span className="font-ibm-mono text-[11px] tracking-[2px] text-accent">{c.issued}</span>
              </div>
              <h3 className="font-grotesk text-[24px] md:text-[28px] font-bold text-c-f5f5f0 tracking-[-1px] leading-[1.1]">{c.title.toUpperCase()}</h3>
              <span className="font-ibm-mono text-[11px] text-[#FF6B35] tracking-[2px]">{c.issuer.toUpperCase()}</span>
              <p className="font-ibm-mono text-[12px] text-c-888888 tracking-[1px] leading-[1.6] max-w-[700px]">{c.desc}</p>
              <a href={c.link} target="_blank" rel="noreferrer" className="flex items-center justify-center w-full sm:w-[240px] h-[48px] bg-accent hover:bg-accent-hover transition-colors font-grotesk text-[12px] font-bold text-c-0a0a0a tracking-[2px] btn-primary">VIEW CREDENTIAL &gt;</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
