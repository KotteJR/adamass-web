"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CLIENTS } from "@/content/site";

const SLOTS = 4;
const HOLD = 3800; // how long a set of logos stays (ms)
const SETTLE = 800; // after a swap, the logos that left drop back below, unseen
/* Left to right, with shrinking gaps so the swap reads as one wave */
const DELAY = [0, 60, 100, 130];

/* The client logos on the hero painting: four places, two sets that swap.
   Each logo blurs out upwards while the next one blurs in from below.
   Pauses off screen and in a hidden tab. Reduced motion: opacity only. */
export function ClientLogos() {
  const ref = useRef<HTMLDivElement>(null);
  const [turn, setTurn] = useState(0);
  const [settling, setSettling] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let seen = false;
    let swap: ReturnType<typeof setTimeout> | undefined;
    let settle: ReturnType<typeof setTimeout> | undefined;

    const schedule = () => {
      clearTimeout(swap);
      if (!seen || document.hidden) return;
      swap = setTimeout(() => {
        setTurn((t) => t + 1);
        setSettling(true);
        settle = setTimeout(() => setSettling(false), SETTLE);
        schedule();
      }, HOLD);
    };

    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; schedule(); });
    io.observe(el);
    document.addEventListener("visibilitychange", schedule);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", schedule);
      clearTimeout(swap);
      clearTimeout(settle);
    };
  }, []);

  const sets = Math.ceil(CLIENTS.length / SLOTS);
  const now = turn % sets;

  return (
    <>
      <ul aria-label="Clients we have worked with" className="sr-only">
        {CLIENTS.map((c) => <li key={c.name}>{c.name}</li>)}
      </ul>
      <div ref={ref} aria-hidden="true" className="flex items-center justify-between gap-x-3 sm:justify-start sm:gap-x-10 lg:justify-end lg:gap-x-12">
        {Array.from({ length: SLOTS }, (_, i) => (
          <div key={i} className="grid place-items-center">
            {Array.from({ length: sets }, (_, k) => CLIENTS[i + k * SLOTS]).map((c, k) => c && (
              <Image
                key={c.name}
                src={c.src}
                alt=""
                width={160}
                height={c.h}
                data-state={k === now ? "in" : settling ? "out" : "wait"}
                style={{ "--h": `${c.h}px`, "--d": `${DELAY[i]}ms` } as React.CSSProperties}
                className="logo-swap h-[calc(var(--h)*0.8)] w-auto [grid-area:1/1] sm:h-(--h)"
              />
            ))}
          </div>
        ))}
      </div>
    </>
  );
}
