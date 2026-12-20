export type Theme = "light" | "dark";
export const DEFAULT_HUE = 217;
export const THEME_KEY = "theme-mode";
export const HUE_KEY = "accent-hue";

export function applyTheme(theme: Theme) {
  const el = document.documentElement;
  el.classList.toggle("light", theme === "light");
  el.style.colorScheme = theme;
}

export function applyAccent(hue: number) {
  const el = document.documentElement;
  if (hue === DEFAULT_HUE) {
    el.style.removeProperty("--accent");
    el.style.removeProperty("--accent-hover");
    el.style.removeProperty("--accent-light");
    return;
  }
  el.style.setProperty("--accent", `hsl(${hue} 91% 60%)`);
  el.style.setProperty("--accent-hover", `hsl(${hue} 83% 53%)`);
  el.style.setProperty("--accent-light", `hsl(${hue} 94% 68%)`);
}

export const themeInitScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem("${THEME_KEY}");if(t==="light"){d.classList.add("light");d.style.colorScheme="light";}else{d.style.colorScheme="dark";}var h=localStorage.getItem("${HUE_KEY}");if(h!==null){h=Number(h);if(h!==${DEFAULT_HUE}&&!isNaN(h)){d.style.setProperty("--accent","hsl("+h+" 91% 60%)");d.style.setProperty("--accent-hover","hsl("+h+" 83% 53%)");d.style.setProperty("--accent-light","hsl("+h+" 94% 68%)");}}}catch(e){}})();(function(){try{var d=document.documentElement;if(!matchMedia("(prefers-reduced-motion: reduce)").matches){d.classList.add("reveal-ready");setTimeout(function(){if(!d.dataset.revealOk)d.classList.remove("reveal-ready")},6000)}}catch(e){}})();`;
