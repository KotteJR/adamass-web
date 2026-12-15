"use client";

import { useEffect, useSyncExternalStore } from "react";

type Mode = "light" | "dark" | "system";
const OPTIONS: [Mode, string][] = [["light", "Light"], ["dark", "Dark"], ["system", "Auto"]];
const DARK = "(prefers-color-scheme: dark)";

/* The saved choice lives in localStorage "theme"; the script in the layout
   reads it before paint, so the page never flashes the wrong theme */
const read = (): Mode => {
  const t = localStorage.getItem("theme");
  return t === "dark" || t === "system" ? t : "light";
};
const subscribe = (cb: () => void) => {
  window.addEventListener("storage", cb);
  window.addEventListener("themechange", cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener("themechange", cb);
  };
};

/* Switch at once: no colour transitions run while the class changes */
function apply(mode: Mode) {
  const still = document.createElement("style");
  still.textContent = "*,*::before,*::after{transition:none!important}";
  document.head.appendChild(still);
  document.documentElement.classList.toggle("dark", mode === "dark" || (mode === "system" && matchMedia(DARK).matches));
  void getComputedStyle(document.body).opacity;
  requestAnimationFrame(() => still.remove());
}

/* Light, Dark or Auto. Native radios, so arrow keys move the choice. */
export function ThemeSwitch() {
  const mode = useSyncExternalStore(subscribe, read, () => null);

  /* Auto follows the system while the page is open */
  useEffect(() => {
    if (mode !== "system") return;
    const mq = matchMedia(DARK);
    const onChange = () => apply("system");
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [mode]);

  const choose = (m: Mode) => {
    localStorage.setItem("theme", m);
    apply(m);
    window.dispatchEvent(new Event("themechange"));
  };

  return (
    <fieldset className="flex rounded-full bg-white/6 p-0.5 shadow-[inset_0_0_0_var(--hair)_rgb(255_255_255/0.12)]">
      <legend className="sr-only">Theme</legend>
      {OPTIONS.map(([m, label]) => (
        <label
          key={m}
          className="relative flex h-7 cursor-pointer items-center rounded-full px-3 text-meta text-night-fg/60 transition-colors duration-150 has-checked:bg-white/14 has-checked:text-night-fg has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-night-signal [@media(hover:hover)_and_(pointer:fine)]:hover:text-night-fg"
        >
          <input type="radio" name="theme" value={m} checked={mode === m} onChange={() => choose(m)} className="sr-only" />
          {label}
        </label>
      ))}
    </fieldset>
  );
}
