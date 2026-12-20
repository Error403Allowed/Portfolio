import SectionHeader from "./SectionHeader";

interface PricingCardProps {
  tier: string;
  tierColor?: string;
  name: string;
  nameColor?: string;
  price: string;
  priceColor?: string;
  btnLabel: string;
  btnLabelColor?: string;
  bgColor?: string;
  borderColor?: string;
  borderWidth?: number;
  btnBg?: string;
  btnBorderColor?: string;
  tierBg?: string;
  tierBorderColor?: string;
  features: { label: string; included: boolean }[];
  accentColor?: string;
}

function PricingCard({
  tier,
  tierColor = "var(--c-888888)",
  name,
  nameColor = "var(--c-f5f5f0)",
  price,
  priceColor = "var(--c-f5f5f0)",
  btnLabel,
  btnLabelColor = "var(--c-888888)",
  bgColor = "var(--c-0f0f0f)",
  borderColor = "var(--c-2d2d2d)",
  borderWidth = 1,
  btnBg = "var(--c-1a1a1a)",
  btnBorderColor = "var(--c-3d3d3d)",
  tierBg = "var(--c-1a1a1a)",
  tierBorderColor = "var(--c-3d3d3d)",
  features,
  accentColor = "var(--c-555555)",
}: PricingCardProps) {
  return (
    <div
      className="flex flex-col gap-8 p-8 md:p-[40px] w-full md:flex-1"
      style={{ backgroundColor: bgColor, border: `${borderWidth}px solid ${borderColor}` }}
    >
      <div
        className="flex items-center justify-center h-[28px] px-[12px] w-fit"
        style={{ backgroundColor: tierBg, border: `1px solid ${tierBorderColor}` }}
      >
        <span className="font-ibm-mono text-[11px] tracking-[2px]" style={{ color: tierColor }}>
          {tier}
        </span>
      </div>
      <span className="font-grotesk text-[28px] font-bold tracking-[1px]" style={{ color: nameColor }}>
        {name}
      </span>
      <div className="flex items-end gap-[4px]">
        <span className="font-grotesk text-[48px] font-bold tracking-[-2px] leading-none" style={{ color: priceColor }}>
          {price}
        </span>
        <span className="font-ibm-mono text-[13px] text-c-555555 tracking-[1px] mb-[6px]">/PROJECT</span>
      </div>

      {/* Feature list */}
      <div className="flex flex-col gap-[10px]" style={{ borderTop: `1px solid ${borderColor === "var(--c-0f0f0f)" ? "var(--c-2d2d2d)" : borderColor}` }}>
        <div className="pt-6 flex flex-col gap-[10px]">
          {features.map((f, i) => (
            <div key={i} className="flex items-center gap-3">
              <span
                className="font-ibm-mono text-[14px] leading-none shrink-0"
                style={{ color: f.included ? accentColor : "var(--c-333333)" }}
              >
                {f.included ? "+" : "-"}
              </span>
              <span
                className="font-ibm-mono text-[11px] tracking-[1px]"
                style={{ color: f.included ? "var(--c-a0a09a)" : "var(--c-3d3d3d)" }}
              >
                {f.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <button
        className="flex items-center justify-center w-full h-[48px] mt-auto"
        style={{ backgroundColor: btnBg, border: `2px solid ${btnBorderColor}` }}
      >
        <span className="font-ibm-mono text-[12px] tracking-[2px]" style={{ color: btnLabelColor }}>
          {btnLabel}
        </span>
      </button>
    </div>
  );
}

const LANDING_FEATURES = [
  { label: "CUSTOM DESIGN", included: true },
  { label: "RESPONSIVE BUILD", included: true },
  { label: "COPY + CONTENT GUIDE", included: true },
  { label: "BASIC SEO SETUP", included: true },
  { label: "ANALYTICS SETUP", included: false },
  { label: "CMS INTEGRATION", included: false },
  { label: "E-COMMERCE", included: false },
  { label: "POST-LAUNCH SUPPORT", included: false },
];

const WEBAPP_FEATURES = [
  { label: "CUSTOM UI/UX DESIGN", included: true },
  { label: "MULTI-PAGE / APP BUILD", included: true },
  { label: "CMS INTEGRATION", included: true },
  { label: "ADVANCED ANALYTICS", included: true },
  { label: "E-COMMERCE", included: true },
  { label: "THIRD-PARTY APIS", included: true },
  { label: "PRIORITY SUPPORT", included: false },
  { label: "ONGOING MAINTENANCE", included: false },
];

const RETAINER_FEATURES = [
  { label: "UNLIMITED REQUESTS", included: true },
  { label: "FAST TURNAROUND", included: true },
  { label: "DEDICATED SUPPORT", included: true },
  { label: "PERFORMANCE MONITORING", included: true },
  { label: "CONTENT UPDATES", included: true },
  { label: "SECURITY + BACKUPS", included: true },
  { label: "NEW FEATURES", included: true },
  { label: "MONTHLY REPORTING", included: true },
];

export default function Pricing() {
  return (
    <section id="pricing" className="flex flex-col w-full bg-c-080808 py-16 px-6 md:py-[100px] md:px-[120px] gap-12 md:gap-[64px]">
      <SectionHeader
        label="[09] // PRICING"
        title={"TRANSPARENT.\nNO SURPRISES."}
      />

      <div className="flex flex-col md:flex-row w-full gap-[2px]">
        <PricingCard
          tier="PACKAGE"
          name="LANDING"
          price="$1,500"
          btnLabel="START A PROJECT"
          features={LANDING_FEATURES}
          accentColor="var(--c-555555)"
        />
        <PricingCard
          tier="MOST POPULAR"
          tierColor="var(--c-0a0a0a)"
          tierBg="var(--accent)"
          tierBorderColor="var(--accent)"
          name="WEB APP"
          nameColor="var(--accent)"
          price="$5,000"
          priceColor="var(--accent)"
          btnLabel="LET'S TALK"
          btnLabelColor="var(--c-0a0a0a)"
          bgColor="var(--c-111111)"
          borderColor="var(--accent)"
          borderWidth={2}
          btnBg="var(--accent)"
          btnBorderColor="transparent"
          features={WEBAPP_FEATURES}
          accentColor="var(--accent)"
        />
        <PricingCard
          tier="CUSTOM"
          tierColor="#FF6B35"
          tierBorderColor="#FF6B35"
          name="RETAINER"
          price="$2,000"
          btnLabel="CONTACT ME"
          btnLabelColor="#FF6B35"
          btnBorderColor="#FF6B35"
          features={RETAINER_FEATURES}
          accentColor="#FF6B35"
        />
      </div>
    </section>
  );
}
