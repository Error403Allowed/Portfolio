"use client";

import { Fragment, useEffect, useState } from "react";
import { systems, type Node } from "@/data/systems";

function NodeBox({ n, flat, on }: { n: Node; flat?: boolean; on?: boolean }) {
  return (
    <div className={`flex flex-col gap-2 p-4 border min-w-0 flex-1 transition-colors duration-500 ${on ? "border-accent bg-c-111111" : `border-c-2d2d2d ${flat ? "bg-c-111111" : "bg-c-0a0a0a"}`}`}>
      <span className="font-ibm-mono text-[11px] md:text-[9px] font-bold text-accent tracking-[2px]">{n.tag}</span>
      <span className="font-grotesk text-[14px] font-bold text-c-f5f5f0 tracking-[0.5px]">{n.title}</span>
      {n.lines.map((l) => (
        <span key={l} className="font-ibm-mono text-[11px] text-c-777777 leading-[1.5]">{l}</span>
      ))}
    </div>
  );
}

export default function SystemsPanel() {
  const [i, setI] = useState(0);
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const s = systems[i];
  const act = step % s.nodes.length;

  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setStep((v) => v + 1), 1300);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} className="w-full max-w-[1100px] bg-c-0f0f0f border-2 border-c-2d2d2d text-left">
      <div className="flex items-stretch border-b border-c-2d2d2d bg-c-111111">
        {systems.map((x, n) => (
          <button
            key={x.id}
            onClick={() => { setI(n); setStep(0); }}
            className={`px-5 h-[44px] font-ibm-mono text-[11px] tracking-[2px] border-r border-c-2d2d2d transition-colors ${n === i ? "bg-c-0f0f0f text-accent" : "text-c-666666 hover:text-c-f5f5f0"}`}
          >
            {x.name}
          </button>
        ))}
        <span className="hidden md:flex ml-auto items-center px-5 font-ibm-mono text-[11px] md:text-[10px] text-c-555555 tracking-[2px]">{s.status}</span>
      </div>

      <div key={s.id} className="swap-in flex flex-col gap-6 p-5 md:p-8">
        <p className="font-ibm-mono text-[12px] md:text-[13px] text-c-888888 leading-[1.7] max-w-[820px]">{s.summary}</p>

        <div className="flex flex-col lg:flex-row lg:items-stretch gap-2 lg:gap-0">
          {s.nodes.map((n, k) => (
            <Fragment key={n.tag}>
              <NodeBox n={n} on={k === act} />
              {k < s.nodes.length - 1 && (
                <div className={`flex items-center justify-center lg:px-2 font-ibm-mono text-[14px] transition-colors duration-500 ${k === act ? "text-accent" : "text-c-3d3d3d"}`}>
                  <span className="lg:hidden">v</span>
                  <span className="hidden lg:inline">&gt;</span>
                </div>
              )}
            </Fragment>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-2">
          {s.extras.map((n) => <NodeBox key={n.tag} n={n} flat />)}
        </div>

        <div className="flex flex-wrap gap-[6px]">
          {s.stack.map((t) => (
            <span key={t} className="font-ibm-mono text-[11px] md:text-[10px] text-c-888888 tracking-[1px] px-[10px] h-[24px] flex items-center border border-c-2d2d2d">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
