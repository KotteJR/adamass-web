"use client";

import { useRef, useState, type ReactNode } from "react";
import { AWS, AWS_HEAD, AWS_NOTES, AWS_PROFILE } from "@/content/site";
import { useLoopingDrawings } from "@/lib/hooks";
import { ArrowNE, ButtonLink, TwoTone } from "./ui";

const CHIP = "flex h-5 shrink-0 items-center rounded-tag px-1.5 text-micro font-medium text-signal shadow-[inset_0_0_0_var(--hair)_color-mix(in_srgb,var(--signal)_36%,transparent)]";

/* ---- Terms as icon rows: 18px icons at 60 % ink ---- */
function TermIcon({ children }: { children: ReactNode }) {
  return (
    <svg className="mt-px size-[18px] shrink-0 text-muted" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}
const DOC = <path d="M4.75 2.75h6l3 3v9a.5.5 0 0 1-.5.5h-8.5a.5.5 0 0 1-.5-.5v-11.5a.5.5 0 0 1 .5-.5zM10.75 2.75v3h3M6.75 9.25h4.5M6.75 12h4.5" />;
const KEY = <><circle cx="6" cy="9" r="3.25" /><path d="M9.25 9h6M13 9v2.5M15.25 9v1.75" /></>;
const PLUS = <><circle cx="9" cy="9" r="6.5" /><path d="M9 6v6M6 9h6" /></>;
const CLOCK = <><circle cx="9" cy="9" r="6.5" /><path d="M9 5.5V9l2.5 1.5" /></>;
const FLAG = <path d="M4.5 15.5v-12M4.5 3.5h8l-1.75 3 1.75 3h-8" />;
const PIN = <><path d="M9 15.5s-4.75-4.25-4.75-8a4.75 4.75 0 0 1 9.5 0c0 3.75-4.75 8-4.75 8z" /><circle cx="9" cy="7.5" r="1.6" /></>;
const TERM_ICON: Record<string, ReactNode> = {
  Scope: DOC, Access: KEY, "Pairs with": PLUS,
  "Base unit": CLOCK, Hours: DOC, Stacking: PLUS,
  Location: PIN, For: DOC,
  Approach: DOC, First: FLAG,
  Typically: CLOCK, "Starts with": FLAG, "Runs in": KEY,
};

/* AWS: pick a service; the drawing, how it runs and the answer plate follow.
   The services are a ruled strip of tabs (ARIA tabs; arrow keys move the
   selection). Every service's text sits in the same grid cell and only the
   picked one shows, so the stage keeps the height of the longest and nothing
   below it moves when you switch. */
export function Aws() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  useLoopingDrawings(stage);
  const s = AWS[active];
  const onMarket = AWS.filter((x) => x.marketplace);
  const direct = AWS.filter((x) => !x.marketplace);

  const onKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + AWS.length) % AWS.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="aws" aria-labelledby="aws-title" className="band scroll-mt-14">
      <div className="wrap">
        <div className="frame marks">
          <div className="inset-x sec-y mx-auto flex max-w-[920px] flex-col items-center gap-5 text-center">
            <TwoTone id="aws-title" lines={AWS_HEAD.title} className="text-section" />
            <p className="max-w-[560px] text-small text-muted">
              {AWS_HEAD.lead[0]}<b className="font-medium text-ink">{AWS_HEAD.lead[1]}</b>{AWS_HEAD.lead[2]}
            </p>
          </div>

          {/* The services: one ruled row, scrolls sideways below 1024px */}
          <div role="tablist" aria-label="AWS services" onKeyDown={onKey} className="flex snap-x overflow-x-auto border-t-(length:--hair) border-rule-soft [scrollbar-width:none] lg:grid lg:grid-cols-5 lg:overflow-visible">
            {AWS.map((t, i) => {
              const on = i === active;
              return (
                <button
                  key={t.id}
                  ref={(el) => { tabs.current[i] = el; }}
                  role="tab"
                  type="button"
                  id={`aws-t-${t.id}`}
                  aria-selected={on}
                  aria-controls="aws-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`group relative flex min-w-[220px] shrink-0 snap-start cursor-pointer focus-visible:-outline-offset-2 flex-col items-start gap-1 px-5 pt-4 pb-5 text-left lg:min-w-0 ${i ? "border-l-(length:--hair) border-rule-soft" : ""}`}
                >
                  <span aria-hidden="true" className={`absolute inset-x-0 -top-px h-0.5 bg-signal transition-opacity duration-200 ease-[var(--ease-out)] ${on ? "opacity-100" : "opacity-0"}`} />
                  <span className={`text-note font-medium transition-colors duration-150 ${on ? "text-ink" : "text-muted [@media(hover:hover)_and_(pointer:fine)]:group-hover:text-ink"}`}>{t.name}</span>
                  <span className="text-meta text-muted">{t.sub}</span>
                  {t.marketplace ? <span className={`${CHIP} mt-2`}>Marketplace</span> : null}
                </button>
              );
            })}
          </div>

          {/* The stage: the drawing and how it runs, with the answer plate beside it */}
          <div id="aws-panel" role="tabpanel" aria-labelledby={`aws-t-${s.id}`} className="paper grid border-t-(length:--hair) border-rule-soft lg:grid-cols-3">
            <div ref={stage} className="flex min-w-0 flex-col gap-6 lg:col-span-2 p-[var(--inset)] sm:p-8">
              <div className="relative min-h-[300px] flex-1 sm:min-h-[520px]" aria-hidden="true">
                <object key={s.id} type="image/svg+xml" data={`/art/aws-${s.id}-anim.svg`} tabIndex={-1} className="drawing art-in pointer-events-none absolute inset-0 m-auto h-[92%] w-full" />
              </div>
              <div className="grid border-t-(length:--hair) border-rule-soft pt-6">
                {AWS.map((x, i) => (
                  <div key={x.id} aria-hidden={i !== active} className={`flex flex-col gap-3 [grid-area:1/1] ${i === active ? "" : "invisible"}`}>
                    <h3 className="text-note font-medium">How it runs</h3>
                    <ol className="flex flex-wrap gap-x-8 gap-y-5">
                      {x.phases.map(([k, v]) => (
                        <li key={k} className="flex flex-[1_1_300px] flex-col gap-1">
                          <span className="text-note font-medium">{k}</span>
                          <span className="text-note text-muted">{v}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid min-w-0 border-rule-soft bg-lift max-lg:border-t-(length:--hair) lg:border-l-(length:--hair)">
              {AWS.map((x, i) => (
                <div key={x.id} aria-hidden={i !== active} className={`flex flex-col gap-7 p-[var(--inset)] [grid-area:1/1] sm:p-8 ${i === active ? "" : "invisible"}`}>
                  <div className="flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-plate font-medium">{x.name}</h3>
                      {x.marketplace ? <span className={CHIP}>AWS Marketplace</span> : null}
                    </div>
                    <p className="text-note text-muted"><b className="font-medium text-ink">{x.lead}</b>{x.rest}</p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <h4 className="text-note font-medium">What you get</h4>
                    <ul className="flex flex-col gap-1.5">
                      {x.includes.map((t) => (
                        <li key={t} className="flex items-start gap-2.5 text-note text-muted">
                          <span aria-hidden="true" className="mt-2 size-1 shrink-0 rounded-full bg-ink/20" />{t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <dl className="flex flex-col gap-[18px] border-t-(length:--hair) border-rule-soft pt-5">
                    {x.spec.map(([k, v]) => (
                      <div key={k} className="flex items-start gap-3.5">
                        <TermIcon>{TERM_ICON[k] ?? DOC}</TermIcon>
                        <div className="flex flex-col gap-0.5">
                          <dt className="text-meta text-muted">{k}</dt>
                          <dd className="text-note font-medium">{v}</dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-2">
                    <p className="flex flex-col text-meta">
                      <span className="font-medium">{x.marketplace ? "Private offer" : "Delivered directly"}</span>
                      {x.marketplace ? <span className="text-muted">billed through your AWS account</span> : null}
                    </p>
                    <ButtonLink
                      href={x.link.href}
                      tabIndex={i === active ? undefined : -1}
                      {...(x.link.external ? { target: "_blank", rel: "noopener" } : { "data-brief-open": true })}
                    >
                      {x.link.label}{x.link.external ? <ArrowNE /> : null}
                    </ButtonLink>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* How buying works, what is not included, and all listings */}
          <div className="grid border-t-(length:--hair) border-rule-soft lg:grid-cols-3">
            {AWS_NOTES.slice(0, 2).map((n, i) => (
              <div key={n.title} className={`flex flex-col gap-2 p-[var(--inset)] sm:p-8 ${i ? "border-rule-soft max-lg:border-t-(length:--hair) lg:border-l-(length:--hair)" : ""}`}>
                <h3 className="text-note font-medium">{n.title}</h3>
                <p className="text-note text-muted">{n.text}</p>
              </div>
            ))}
            <div className="flex flex-col gap-2 border-rule-soft p-[var(--inset)] max-lg:border-t-(length:--hair) sm:p-8 lg:border-l-(length:--hair)">
              <h3 className="text-note font-medium">{AWS_NOTES[2].title}</h3>
              <div className="flex gap-5 pt-1">
                {([["On Marketplace", onMarket, true], ["Delivered directly", direct, false]] as const).map(([label, list, solid]) => (
                  <div key={label} className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <p className="flex justify-between text-meta leading-4">
                      <span className="text-muted">{label}</span>
                      <span className="font-medium">{list.length}</span>
                    </p>
                    <ul>
                      {list.map((x) => (
                        <li key={x.id} className="flex items-center gap-2 border-t-(length:--hair) border-rule-soft py-[7px] text-[13px]/[18px]">
                          <span aria-hidden="true" className={`size-[5px] shrink-0 rounded-full ${solid ? "bg-ink" : "shadow-[inset_0_0_0_1px_currentColor]"}`} />
                          {x.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <a href={AWS_PROFILE.href} target="_blank" rel="noopener" className="press inline-flex items-center gap-1.5 self-start pt-2 text-note font-medium">
                {AWS_PROFILE.label}<ArrowNE className="size-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
