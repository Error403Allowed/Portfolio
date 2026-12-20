"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains("reveal-ready")) return;
    const targets: HTMLElement[] = [];
    document.querySelectorAll<HTMLElement>("main > section ~ section").forEach((sec) => {
      Array.from(sec.children).forEach((c) => {
        const el = c as HTMLElement;
        if (el.children.length >= 2) {
          Array.from(el.children).forEach((g, i) => {
            (g as HTMLElement).style.setProperty("--rv-d", `${Math.min(i * 0.08, 0.4)}s`);
            targets.push(g as HTMLElement);
          });
        } else {
          targets.push(el);
        }
      });
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.classList.add("in");
          io.unobserve(el);
          setTimeout(() => el.classList.add("rv-done"), 1300);
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    targets.forEach((t) => io.observe(t));
    root.dataset.revealOk = "1";
    return () => io.disconnect();
  }, []);
  return null;
}
