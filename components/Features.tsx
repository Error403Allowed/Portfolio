import SectionHeader from "./SectionHeader";
import { profile, about } from "@/data/portfolio";

interface FeatureCardProps {
  iconColor: string;
  title: string;
  description: string;
  tag: string;
  tagColor: string;
  bgColor?: string;
  borderColor?: string;
}

function FeatureCard({ iconColor, title, description, tag, tagColor, bgColor = "var(--c-111111)", borderColor = "var(--c-2d2d2d)" }: FeatureCardProps) {
  return (
    <div className="flex flex-col gap-5 p-8 md:p-[32px] border w-full md:flex-1 min-w-0 md:min-h-[320px]" style={{ backgroundColor: bgColor, borderColor }}>
      <div className="w-[40px] h-[40px] shrink-0" style={{ backgroundColor: iconColor }} />
      <h3 className="font-grotesk text-[18px] font-bold text-c-f5f5f0 tracking-[1px] leading-[1.2] whitespace-pre-line uppercase">{title}</h3>
      <p className="font-ibm-mono text-[12px] text-c-666666 tracking-[1px] leading-[1.6] uppercase">{description}</p>
      <div className="flex items-center justify-center h-[28px] px-[12px] bg-c-1a1a1a border w-fit mt-auto" style={{ borderColor: tagColor }}>
        <span className="font-ibm-mono text-[11px] tracking-[2px]" style={{ color: tagColor }}>{tag}</span>
      </div>
    </div>
  );
}

const palette = [
  { iconColor: "var(--accent)", tagColor: "var(--accent)", borderColor: "var(--accent)", bgColor: "var(--c-111111)" },
  { iconColor: "#FF6B35", tagColor: "#FF6B35", borderColor: "#FF6B35", bgColor: "var(--c-0f0f0f)" },
  { iconColor: "#00B4D8", tagColor: "#00B4D8", borderColor: "#00B4D8", bgColor: "var(--c-111111)" },
  { iconColor: "var(--c-f5f5f0)", tagColor: "var(--c-888888)", borderColor: "var(--c-555555)", bgColor: "var(--c-0f0f0f)" },
];
const tags = ["ML", "AI SYSTEMS", "FULLSTACK", "CLOUD"];

export default function Features() {
  const cards = about.highlights;
  return (
    <section id="about" className="flex flex-col w-full bg-c-0a0a0a py-16 px-6 md:py-[100px] md:px-[120px] gap-12 md:gap-[64px]">
      <SectionHeader
        label="[01] // ABOUT"
        title={"WHO I AM.\nWHAT I BUILD."}
        subtitle={profile.tagline.toUpperCase()}
      />
      <div className="flex flex-col md:flex-row w-full gap-[2px]">
        {cards.map((c, i) => (
          <FeatureCard key={c.title} {...palette[i % 4]} title={c.title} description={c.desc} tag={tags[i % 4]} />
        ))}
      </div>
      <div className="flex flex-col md:flex-row items-start gap-8 md:gap-[48px] p-8 md:p-[40px] bg-c-0f0f0f border border-c-2d2d2d w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/pfp.jpg" alt="Shrravan Bala" className="w-[120px] h-[120px] md:w-[160px] md:h-[160px] object-cover border-2 border-accent shrink-0" />
        <div className="flex flex-col gap-4">
          {about.prose.map((p) => (
            <p key={p} className="font-ibm-mono text-[12px] md:text-[13px] text-c-888888 tracking-[0.5px] leading-[1.7]">{p}</p>
          ))}
          <a href={`mailto:${profile.email}`} className="font-ibm-mono text-[12px] text-accent tracking-[1px] hover:underline w-fit">{profile.email.toUpperCase()}</a>
        </div>
      </div>
    </section>
  );
}
