"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/* A design drawn at a fixed size (a product screen, a shape) shown smaller
   when its box is narrower, never larger. Centred in its box.
   - fill: the box has its own height (a picture cell); the design fits both ways.
   - otherwise the box takes the design's height at the current scale, up to maxH.
   Offsets are whole pixels and a design at full size is only moved, never
   scaled, so its text and hairlines stay sharp. */
export function Scaled({ w, h, fill = false, maxH, className = "", children }: { w: number; h: number; fill?: boolean; maxH?: number; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState({ s: 1, x: 0, y: 0 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const cw = el.clientWidth;
      let s = Math.min(1, cw / w);
      if (fill && el.clientHeight) s = Math.min(s, el.clientHeight / h);
      if (maxH) s = Math.min(s, maxH / h);
      const ch = fill ? el.clientHeight : Math.round(h * s);
      setFit({ s, x: Math.round((cw - w * s) / 2), y: Math.max(0, Math.round((ch - h * s) / 2)) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [w, h, fill, maxH]);

  const { s, x, y } = fit;
  return (
    <div ref={ref} className={`relative ${className}`} style={fill ? undefined : { height: Math.round(h * s) }}>
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{ width: w, height: h, transform: s < 1 ? `translate(${x}px, ${y}px) scale(${s})` : `translate(${x}px, ${y}px)` }}
      >
        {children}
      </div>
    </div>
  );
}
