"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { faqs, profile } from "@/data/portfolio";


export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
      <section id="faq" className="flex flex-col w-full bg-c-060606 py-16 px-6 md:py-[100px] md:px-[120px]">
      <div className="w-full max-w-[480px]">
        <SectionHeader
          label="[09] // FAQ"
          title={"GOT\nQUESTIONS?"}
          subtitle="EVERYTHING YOU MIGHT WANT TO KNOW ABOUT ME AND MY WORK."
          titleWidth="w-full"
          subtitleWidth="w-full"
        />
      </div>

      <div className="h-10 md:h-[64px]" />

      {/* FAQ items */}
      <div className="flex flex-col w-full">
        {faqs.map((faq, i) => {
          const isOpen = openIndex === i;
          return (
            <div key={i} className="flex flex-col w-full border-t border-t-c-1d1d1d">
              <button
                className="flex items-center justify-between w-full py-5 md:h-[72px] text-left gap-4"
                onClick={() => setOpenIndex(isOpen ? -1 : i)}
              >
                <span className="font-grotesk text-[14px] md:text-[16px] font-bold text-c-f5f5f0 tracking-[1px]">
                  {faq.question}
                </span>
                <div
                  className="flex items-center justify-center w-[32px] h-[32px] shrink-0"
                  style={{ backgroundColor: isOpen ? "var(--accent)" : "var(--c-1a1a1a)", border: isOpen ? "none" : "1px solid var(--c-3d3d3d)" }}
                >
                  <span className="relative block w-[12px] h-[12px]" style={{ color: isOpen ? "var(--c-0a0a0a)" : "var(--c-888888)" }}>
                    <span className="absolute left-0 right-0 top-1/2 h-[2px] -translate-y-1/2 bg-current" />
                    <span className="absolute top-0 bottom-0 left-1/2 w-[2px] -translate-x-1/2 bg-current transition-transform duration-300" style={{ transform: `translateX(-50%) scaleY(${isOpen ? 0 : 1})` }} />
                  </span>
                </div>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && faq.answer && (
                  <motion.div key="answer" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }} style={{ overflow: "hidden" }}>
                    <div className="pb-8">
                      <p className="font-ibm-mono text-[12px] md:text-[13px] text-c-888888 tracking-[1px] leading-[1.6]">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
        <div className="border-t border-t-c-1d1d1d" />
      </div>

      {/* CTA */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-[16px] pt-10 md:pt-[48px]">
        <span className="font-ibm-mono text-[13px] text-c-555555 tracking-[1px]">
          STILL HAVE QUESTIONS?
        </span>
        <a href={`mailto:${profile.email}`} className="font-ibm-mono text-[13px] font-bold text-accent tracking-[1px] cursor-pointer hover:underline">
          EMAIL ME &gt;
        </a>
      </div>
    </section>
  );
}
