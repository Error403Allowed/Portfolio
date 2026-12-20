import SectionHeader from "./SectionHeader";

const items = [
  { tag: "SHIPPED", color: "#FF6B35", title: "RETRIEVAL-AUGMENTED TUTOR", body: "Analogix grounds tutor answers in a student's own notes, uploaded resources and curriculum content, so responses come from their material rather than model memory alone. Served through Groq with the Vercel AI SDK." },
  { tag: "BETA", color: "#FF6B35", title: "REAL-TIME COLLABORATION", body: "Study rooms use Yjs, a CRDT library, so several students can edit one document at once and converge without a central lock. Still being tested with more simultaneous users." },
  { tag: "SHIPPED", color: "#FF6B35", title: "A NEURAL NET, END TO END", body: "Quantus is a PyTorch GRU (11 > 32 > 16 > 3). It covers data fetching and caching, indicator features, dataset preparation, training, and CLI inference, with each stage in its own module." },
  { tag: "MERGED", color: "#FF6B35", title: "OPEN SOURCE: PYTORCH", body: "Fixed a compile-time crash in AOTAutograd when aliased inputs are mutated under no_grad: corrected how synthetic-base metadata and tangents are rebuilt, added regression tests, and worked through maintainer review and PyTorch CI.", href: "https://github.com/pytorch/pytorch/pull/205069" },
  { tag: "IN PROGRESS", color: "#888888", title: "EVALUATING MODELS PROPERLY", body: "Moving beyond a single accuracy number: time-ordered train and validation splits, calibration of predicted confidence, and guarding against data leakage. This is the next thing Quantus gets." },
  { tag: "CERTIFIED", color: "#FF6B35", title: "CLOUD + INFRASTRUCTURE", body: "AWS Certified Cloud Practitioner (2026). A Transport for NSW internship on platforms, integrations, cloud and networking, plus hands-on work with Docker, Kubernetes and Terraform." },
];

export default function Engineering() {
  return (
    <section id="engineering" className="flex flex-col w-full bg-c-0d0d0d py-16 px-6 md:py-[100px] md:px-[120px] gap-12 md:gap-[64px]">
      <SectionHeader
        label="[02] // ENGINEERING"
        title={"UNDER\nTHE HOOD."}
        subtitle="WHAT THE PROJECTS ACTUALLY DO, AND WHAT I'M WORKING ON NEXT."
      />
      <div className="grid grid-cols-1 md:grid-cols-3 w-full gap-[2px]">
        {items.map((it) => (
          <div key={it.title} className="flex flex-col gap-4 p-8 md:p-[32px] bg-c-111111 border border-c-2d2d2d">
            <span className="font-ibm-mono text-[11px] md:text-[10px] font-bold tracking-[2px] w-fit" style={{ color: it.color }}>[{it.tag}]</span>
            <h3 className="font-grotesk text-[16px] font-bold text-c-f5f5f0 tracking-[1px] leading-[1.25]">{it.title}</h3>
            <p className="font-ibm-mono text-[12px] text-c-777777 tracking-[0.5px] leading-[1.7]">{it.body}</p>
            {"href" in it && it.href && (
              <a href={it.href} target="_blank" rel="noreferrer" className="font-ibm-mono text-[11px] font-bold text-accent tracking-[2px] hover:underline w-fit mt-auto">VIEW PULL REQUEST &gt;</a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
