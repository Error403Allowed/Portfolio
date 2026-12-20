import SectionHeader from "./SectionHeader";
import { skillCategories } from "@/data/portfolio";

const tiles = [
  { bg: "bg-accent", num: "text-c-1a1a1a", title: "text-c-0a0a0a", text: "text-c-1a1a1a" },
  { bg: "bg-c-111111 border border-c-2d2d2d", num: "text-accent", title: "text-c-f5f5f0", text: "text-c-666666" },
  { bg: "bg-c-0a0a0a border border-c-2d2d2d", num: "text-accent", title: "text-c-f5f5f0", text: "text-c-666666" },
  { bg: "bg-c-111111 border border-c-2d2d2d", num: "text-accent", title: "text-c-f5f5f0", text: "text-c-666666" },
  { bg: "bg-c-0f0f0f border-2 border-[#FF6B35]", num: "text-[#FF6B35]", title: "text-c-f5f5f0", text: "text-c-666666" },
  { bg: "bg-c-0a0a0a border border-c-2d2d2d", num: "text-accent", title: "text-c-f5f5f0", text: "text-c-666666" },
];

type Item = { title: string; text: string };

function Tile({ it, n, h }: { it: Item; n: number; h: string }) {
  const s = tiles[n - 1];
  return (
    <div className={`flex flex-col gap-5 p-8 md:p-[40px] ${h} ${s.bg} w-full md:flex-1 min-w-0`}>
      <span className={`font-ibm-mono text-[11px] font-bold tracking-[2px] ${s.num}`}>[0{n}]</span>
      <h3 className={`font-grotesk text-[24px] md:text-[28px] font-bold tracking-[-1px] leading-[1.1] uppercase ${s.title}`}>{it.title}</h3>
      <p className={`font-ibm-mono text-[12px] tracking-[1px] leading-[1.6] uppercase ${s.text}`}>{it.text}</p>
    </div>
  );
}

export default function Bento() {
  const byName = (n: string): Item => {
    const c = skillCategories.find((x) => x.category === n)!;
    return { title: c.category, text: c.items.join(" // ") };
  };
  const items: Item[] = [
    byName("Languages"),
    byName("Frameworks"),
    byName("Tools"),
    byName("Cloud/DevOps"),
    byName("Machine Learning"),
    byName("AI"),
  ];
  return (
    <section id="skills" className="flex flex-col w-full bg-c-0d0d0d py-16 px-6 md:py-[100px] md:px-[120px] gap-10 md:gap-[48px]">
      <SectionHeader label="[06] // SKILLS" title={"FROM TENSORS\nTO DEPLOY."} titleWidth="w-full max-w-[800px]" />
      <div className="flex flex-col w-full gap-[2px]">
        <div className="flex flex-col md:flex-row w-full gap-[2px]">
          {items.slice(0, 3).map((it, i) => <Tile key={it.title} it={it} n={i + 1} h="md:min-h-[260px]" />)}
        </div>
        <div className="flex flex-col md:flex-row w-full gap-[2px]">
          {items.slice(3).map((it, i) => <Tile key={it.title} it={it} n={i + 4} h="md:min-h-[220px]" />)}
        </div>
      </div>
    </section>
  );
}
