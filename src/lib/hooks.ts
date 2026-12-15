"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

/* A media query as state; false on the server */
export function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const m = matchMedia(query);
      m.addEventListener("change", cb);
      return () => m.removeEventListener("change", cb);
    },
    () => matchMedia(query).matches,
    () => false,
  );
}

/* False while the tab is hidden */
export function usePageVisible() {
  return useSyncExternalStore(
    (cb) => {
      document.addEventListener("visibilitychange", cb);
      return () => document.removeEventListener("visibilitychange", cb);
    },
    () => !document.hidden,
    () => true,
  );
}

/* True while enough of the element is on screen */
export function useInView(ref: React.RefObject<Element | null>, threshold = 0.25) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
  return inView;
}

/* Pause while a pointer rests on the element, or keyboard focus is inside it */
export function useHoldOnAttention() {
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const fine = () => matchMedia("(hover: hover) and (pointer: fine)").matches;
  const props = {
    onPointerEnter: () => { if (fine()) setHover(true); },
    onPointerLeave: () => setHover(false),
    onFocus: (e: React.FocusEvent) => { if ((e.target as Element).matches(":focus-visible")) setFocus(true); },
    onBlur: (e: React.FocusEvent) => { if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setFocus(false); },
  };
  return { held: hover || focus, props };
}

/* Animated drawings (<object> SVGs) loop on their own. This pauses them off
   screen and in a hidden tab, and holds one frame for reduced motion. */
export function useLoopingDrawings(ref: React.RefObject<HTMLElement | null>, rest = 4500) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let inView = false;
    const animsOf = (o: HTMLObjectElement) => {
      try {
        return o.contentDocument?.getAnimations() ?? [];
      } catch {
        return [];
      }
    };
    const place = (o: HTMLObjectElement) => {
      const anims = animsOf(o);
      if (reduce.matches) { anims.forEach((a) => { a.pause(); a.currentTime = rest; }); return; }
      anims.forEach((a) => (inView && !document.hidden ? a.play() : a.pause()));
    };
    /* In dark mode the page inverts the drawing; its soft shadow would invert
       into a light glow, so the drawing drops it while the page is dark */
    const tone = (o: HTMLObjectElement) => {
      const svg = o.contentDocument?.documentElement;
      svg?.classList.toggle("dark", document.documentElement.classList.contains("dark"));
    };
    const all = () => root.querySelectorAll<HTMLObjectElement>("object").forEach((o) => { tone(o); place(o); });
    const onLoad = (e: Event) => {
      const o = e.target as HTMLObjectElement;
      const doc = o.contentDocument;
      const svg = doc?.documentElement;
      if (!doc || !svg) return;
      svg.setAttribute("width", "100%");
      svg.setAttribute("height", "100%");
      if (!doc.getElementById("tone")) {
        const style = doc.createElementNS("http://www.w3.org/2000/svg", "style");
        style.id = "tone";
        style.textContent = '.dark [filter^="url(#fig-"] { display: none; }';
        svg.appendChild(style);
      }
      tone(o);
      place(o);
    };
    const themeWatch = new MutationObserver(all);
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    root.addEventListener("load", onLoad, true);
    root.querySelectorAll<HTMLObjectElement>("object").forEach((o) => { if (o.contentDocument?.readyState === "complete") onLoad({ target: o } as unknown as Event); });
    const io = new IntersectionObserver(([e]) => { inView = e.isIntersecting; all(); });
    io.observe(root);
    document.addEventListener("visibilitychange", all);
    reduce.addEventListener("change", all);
    return () => {
      root.removeEventListener("load", onLoad, true);
      io.disconnect();
      themeWatch.disconnect();
      document.removeEventListener("visibilitychange", all);
      reduce.removeEventListener("change", all);
    };
  }, [ref, rest]);
}
