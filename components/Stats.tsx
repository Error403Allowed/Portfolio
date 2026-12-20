import CountUp from "./CountUp";

const stats = [
  { value: "4", label: "PROJECTS SHIPPED", border: true },
  { value: "2", label: "INTERNSHIPS COMPLETED", border: true },
  { value: "1", label: "AWS CERTIFICATION", border: true },
  { value: "3+", label: "YEARS IN SOFTWARE DEVELOPMENT", border: false },
];

export default function Stats() {
  return (
    <section className="flex flex-col w-full bg-accent py-12 px-6 md:py-[80px] md:px-[120px]">
      <span className="font-ibm-mono text-[12px] font-bold text-c-0a0a0a tracking-[3px]">
        [04] // BY THE NUMBERS
      </span>
      <div className="h-8 md:h-[32px]" />
      <div className="grid grid-cols-2 md:flex w-full gap-[2px] md:gap-0">
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex flex-col gap-2 items-center justify-center py-6 md:py-0 md:h-[160px] md:flex-1
              ${stat.border ? "md:border-r-2 md:border-r-c-0a0a0a" : ""}
              ${i === 0 ? "md:pr-[40px]" : i === stats.length - 1 ? "md:pl-[40px]" : "md:px-[40px]"}
              ${i % 2 === 0 ? "border-r-2 border-r-c-0a0a0a pr-4 md:border-r-0 md:pr-0" : "pl-4 md:pl-0"}
              ${i >= 2 ? "border-t-2 border-t-c-0a0a0a pt-4 md:border-t-0 md:pt-0" : ""}
            `}
          >
            <span className="font-grotesk text-[40px] md:text-[64px] font-bold text-c-0a0a0a tracking-[-2px] leading-none">
              <CountUp value={stat.value} />
            </span>
            <span className="font-ibm-mono text-[10px] md:text-[12px] font-bold text-c-1a1a1a tracking-[2px]">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
