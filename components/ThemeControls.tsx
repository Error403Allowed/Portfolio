"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { applyAccent, applyTheme, DEFAULT_HUE, HUE_KEY, THEME_KEY, type Theme } from "@/lib/theme";

const presets = [
  { hue: 217, label: "Blue" },
  { hue: 0, label: "Red" },
  { hue: 140, label: "Green" },
  { hue: 30, label: "Orange" },
  { hue: 260, label: "Purple" },
  { hue: 330, label: "Pink" },
];

export default function ThemeControls() {
  const [theme, setTheme] = useState<Theme>("dark");
  const [hue, setHue] = useState(DEFAULT_HUE);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (localStorage.getItem(THEME_KEY) === "light") setTheme("light");
    const h = localStorage.getItem(HUE_KEY);
    if (h !== null && !Number.isNaN(Number(h))) setHue(Number(h));
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (e.target instanceof Node && ref.current?.contains(e.target)) return;
      setOpen(false);
    };
    document.addEventListener("pointerdown", onDown, true);
    return () => document.removeEventListener("pointerdown", onDown, true);
  }, [open]);

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  };

  const pickHue = (h: number) => {
    setHue(h);
    applyAccent(h);
    localStorage.setItem(HUE_KEY, String(h));
  };

  const btn = "flex items-center justify-center w-[40px] h-[40px] md:w-[32px] md:h-[32px] border border-c-2d2d2d text-c-888888 hover:text-accent hover:border-accent transition-colors";
  const svg = { width: 15, height: 15, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2 } as const;

  return (
    <div ref={ref} className="relative flex flex-wrap items-center gap-[6px]">
      <button onClick={() => setOpen((v) => !v)} className={btn} aria-label="Accent colour" aria-expanded={open}>
        <svg {...svg}>
          <circle cx="13.5" cy="6.5" r="1" /><circle cx="17.5" cy="10.5" r="1" /><circle cx="8.5" cy="7.5" r="1" /><circle cx="6.5" cy="12.5" r="1" />
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.5-.7 1.5-1.5 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.8.7-1.5 1.5-1.5H16c3.3 0 6-2.7 6-6 0-4.9-4.5-9-10-9z" />
        </svg>
      </button>
      <button onClick={toggleTheme} className={btn} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
        {theme === "dark" ? (
          <svg {...svg}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
        ) : (
          <svg {...svg}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></svg>
        )}
      </button>
      <AnimatePresence>
      {open && (
        <motion.div
          key="palette"
          initial={{ opacity: 0, y: -6, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -6, scale: 0.96 }}
          transition={{ duration: 0.18, ease: [0.2, 0.7, 0.2, 1] }}
          style={{ transformOrigin: "top right" }}
          className="basis-full md:basis-auto md:absolute md:right-0 md:top-[calc(100%+16px)] md:z-[70] flex gap-2 p-3 bg-c-0f0f0f border border-c-2d2d2d">
          {presets.map((p) => (
            <button
              key={p.hue}
              title={p.label}
              aria-label={`${p.label} accent`}
              onClick={() => pickHue(p.hue)}
              className="w-[24px] h-[24px] border-2 transition-transform hover:scale-110"
              style={{ background: `hsl(${p.hue} 91% 60%)`, borderColor: hue === p.hue ? "var(--c-f5f5f0)" : "transparent" }}
            />
          ))}
        </motion.div>
      )}
      </AnimatePresence>
    </div>
  );
}
