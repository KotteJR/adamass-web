"use client";

import { useState } from "react";
import { PHASE_TEXT, PROCESS_HEAD, WAYS_IN, type WayIn } from "@/content/site";
import { TwoTone } from "./ui";

type Row =
  | { kind: "phase"; phase: number; name: string; when: string }
  | { kind: "moment"; phase: number; when: string; text: string; m: number };

/* One phase heading before the first moment of each phase */
function rowsFor(w: WayIn): Row[] {
  const rows: Row[] = [];
  w.moments.forEach(([p, when, text], m) => {
    if (!rows.some((r) => r.kind === "phase" && r.phase === p)) rows.push({ kind: "phase", phase: p, name: w.phases[p][0], when: w.phases[p][1] });
    rows.push({ kind: "moment", phase: p, when, text, m });
  });
  return rows;
}

const LINE = "bg-white/14";
const EASE = "duration-200 ease-[var(--ease-out)]";

/* How we work, read like a diary: time runs down the page, on one connected line.
   The whole timeline is on the page at once, nothing plays and nothing sticks:
   pick a way in on the left and its timeline swaps in with a short blurred fade. */
export function Process() {
  const [way, setWay] = useState(0);
  const w = WAYS_IN[way];
  const rows = rowsFor(w);

  return (
    <section id="process" aria-labelledby="process-title" className="band scroll-mt-14 border-b-(length:--hair) border-rule">
      {/* The rails carry on through the dark; the diary itself is unchanged */}
      <div className="wrap">
      <div className="frame marks split inset-x sec-y grid gap-12 lg:grid-cols-[400px_minmax(0,760px)] lg:justify-between lg:gap-24">
        {/* The rails end on the rule below; two marks close the frame */}
        <span aria-hidden="true" className="frame-end" />
        {/* Left: title, lead and the ways in, as a plain list */}
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-5">
            <TwoTone id="process-title" lines={PROCESS_HEAD.title} muted="text-night-fg/55" className="text-section" />
            <p className="max-w-[380px] text-small text-night-fg/62">{PROCESS_HEAD.lead}</p>
          </div>
          <div aria-label="Way in" role="group" className="-mx-3 flex flex-col">
            {WAYS_IN.map((x, i) => {
              const on = i === way;
              return (
                <button
                  key={x.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setWay(i)}
                  className={`group flex h-10 cursor-pointer items-center gap-3 rounded-lg px-3 text-left transition-colors ${EASE} [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/4`}
                >
                  <span className={`size-1.5 shrink-0 rounded-full transition-colors ${EASE} ${on ? "bg-night-fg" : "bg-transparent"}`} />
                  <span className={`flex-1 text-small font-medium transition-colors ${EASE} ${on ? "text-night-fg" : "text-night-fg/55 [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-night-fg/80"}`}>{x.name}</span>
                  <span className={`shrink-0 text-meta transition-colors ${EASE} ${on ? "text-night-muted" : "text-night-muted/60"}`}>{x.typically}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: the diary, all of it at full strength */}
        <ol key={w.id} aria-label={`${w.name}, ${w.shown}`} className="transition-[opacity,filter] duration-300 ease-[var(--ease-out)] starting:opacity-0 starting:blur-[3px] motion-reduce:starting:blur-none">
          {rows.map((r, k) => {
            const top = k === 0 ? "bg-transparent" : LINE;
            const bottom = k === rows.length - 1 ? "bg-transparent" : LINE;

            if (r.kind === "phase") {
              return (
                <li key={`p${r.phase}`} className="grid grid-cols-[56px_16px_1fr] gap-x-4 md:grid-cols-[72px_16px_1fr] md:gap-x-6">
                  <span />
                  <span className="flex flex-col items-center" aria-hidden="true">
                    <span className={`w-px shrink-0 ${k === 0 ? "h-[8px]" : "h-[27px]"} ${top}`} />
                    <span className="size-[5px] shrink-0 rounded-[1px] bg-night-fg/80" />
                    <span className={`w-px flex-1 ${bottom}`} />
                  </span>
                  <div className={`flex flex-col gap-0.5 pb-1 ${k === 0 ? "" : "pt-5"}`}>
                    <p className="flex items-baseline gap-2">
                      <span className="text-small font-medium text-night-fg">{r.name}</span>
                      <span className="font-mono text-micro text-night-muted">{r.when}</span>
                    </p>
                    <p className="max-w-[600px] text-note text-pretty text-night-fg/50">{PHASE_TEXT[r.phase]}</p>
                  </div>
                </li>
              );
            }

            return (
              <li key={`m${r.m}`} className="grid grid-cols-[56px_16px_1fr] gap-x-4 md:grid-cols-[72px_16px_1fr] md:gap-x-6">
                <span className="pt-[12px] text-right font-mono text-micro text-night-muted">{r.when}</span>
                <span className="flex flex-col items-center" aria-hidden="true">
                  <span className={`h-[15px] w-px shrink-0 ${top}`} />
                  <span className="size-1.5 shrink-0 rounded-full bg-night-fg/85" />
                  <span className={`w-px flex-1 ${bottom}`} />
                </span>
                <p className="max-w-[600px] py-2 text-[15px]/[1.55] tracking-[-0.006em] text-night-fg/85">{r.text}</p>
              </li>
            );
          })}
        </ol>
      </div>
      </div>
    </section>
  );
}
