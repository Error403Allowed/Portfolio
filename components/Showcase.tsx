"use client";

import { KeyboardEvent, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";
import { projects } from "@/data/portfolio";

const pad = (n: number) => String(n).padStart(2, "0");

export default function Showcase() {
  const [active, setActive] = useState(Math.max(0, projects.findIndex((p) => p.recommended)));
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = projects[active];

  const select = (i: number) => {
    const n = (i + projects.length) % projects.length;
    setActive(n);
    tabs.current[n]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") { e.preventDefault(); select(active + 1); }
    if (e.key === "ArrowUp" || e.key === "ArrowLeft") { e.preventDefault(); select(active - 1); }
  };

  return (
    <section id="work" className="flex flex-col w-full bg-c-080808 py-16 px-6 md:py-[100px] md:px-[120px] gap-10 md:gap-[48px]">
      <SectionHeader label="[08] // WORK" title={"SELECTED\nWORK."} titleWidth="w-full max-w-[600px]" />

      <div className="grid grid-cols-1 md:grid-cols-[320px_1fr] w-full border border-c-2d2d2d">
        <div role="tablist" aria-orientation="vertical" onKeyDown={onKey} className="flex flex-col bg-c-0d0d0d md:border-r border-c-2d2d2d">
          {projects.map((p, i) => {
            const on = i === active;
            return (
              <button
                key={p.title}
                ref={(el) => { tabs.current[i] = el; }}
                role="tab"
                id={`work-tab-${i}`}
                aria-selected={on}
                aria-controls="work-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => setActive(i)}
                className={`flex items-start gap-4 text-left px-5 py-5 border-l-4 border-b border-b-c-1d1d1d transition-colors ${on ? "bg-c-111111 border-l-accent" : "border-l-transparent hover:bg-c-0f0f0f hover:border-l-c-3d3d3d"}`}
              >
                <span className={`font-ibm-mono text-[11px] tracking-[2px] pt-[2px] ${on ? "text-accent" : "text-c-555555"}`}>{pad(i + 1)}</span>
                <span className="flex flex-col gap-1 min-w-0">
                  <span className={`font-grotesk text-[14px] font-bold tracking-[0.5px] leading-[1.25] ${on ? "text-c-f5f5f0" : "text-c-888888"}`}>{p.title.split(" \u2014 ")[0]}</span>
                  <span className="font-ibm-mono text-[11px] md:text-[10px] text-c-555555 tracking-[1px] uppercase truncate">{p.tags.slice(0, 3).join(" / ")}</span>
                </span>
                {p.recommended && <span className="ml-auto font-ibm-mono text-[11px] md:text-[9px] font-bold text-accent tracking-[1px] shrink-0">[FEATURED]</span>}
              </button>
            );
          })}
          <a href="https://github.com/Error403Allowed" target="_blank" rel="noreferrer" className="px-5 py-4 font-ibm-mono text-[11px] text-accent tracking-[2px] hover:underline">ALL REPOS ON GITHUB &gt;</a>
        </div>

        <div role="tabpanel" id="work-panel" aria-labelledby={`work-tab-${active}`} className="p-5 md:p-[40px] bg-c-0f0f0f">
          <div key={active} className="swap-in flex flex-col gap-6">
          <div className="w-full aspect-[16/9] max-h-[360px] bg-c-1a1a1a border border-c-2d2d2d overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={cur.cover} src={cur.cover} alt={`${cur.title} preview`} className="w-full h-full object-cover object-top" />
          </div>
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-grotesk text-[20px] md:text-[26px] font-bold text-c-f5f5f0 tracking-[0.5px] leading-[1.2]">{cur.title}</h3>
            <span className="hidden sm:block font-ibm-mono text-[11px] text-c-555555 tracking-[2px] shrink-0">{pad(active + 1)} / {pad(projects.length)}</span>
          </div>
          <p className="font-ibm-mono text-[12px] md:text-[13px] text-c-888888 tracking-[0.3px] leading-[1.75] max-w-[820px]">{cur.desc}</p>
          <div className="flex flex-wrap gap-[6px]">
            {cur.tags.map((t) => (
              <span key={t} className="font-ibm-mono text-[11px] md:text-[10px] text-c-888888 tracking-[1px] px-[10px] h-[24px] flex items-center border border-c-2d2d2d">{t}</span>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-[12px]">
            {cur.link && (
              <a href={cur.link} target="_blank" rel="noreferrer" className="flex items-center justify-center w-full sm:w-[200px] h-[48px] bg-accent font-grotesk text-[12px] font-bold text-c-0a0a0a tracking-[2px]">LIVE DEMO &gt;</a>
            )}
            {cur.github && (
              <a href={cur.github} target="_blank" rel="noreferrer" className="flex items-center justify-center w-full sm:w-[200px] h-[48px] bg-c-0a0a0a border-2 border-c-3d3d3d font-ibm-mono text-[12px] text-c-888888 tracking-[2px]">GITHUB &gt;</a>
            )}
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
