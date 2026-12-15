"use client";

import { useRef } from "react";
import { EMAIL, NOT_SURE, SERVICES, SERVICES_CTA, SERVICES_HEAD, type Service } from "@/content/site";
import { useLoopingDrawings } from "@/lib/hooks";
import { Arrow, ButtonLink, TextLink, TwoTone } from "./ui";
import { CodeSheets } from "./screens/shapes";

/* SOC 2's facts are its three stages: two done, the audit still open */
function Stages({ stages }: { stages: [string, string][] }) {
  return (
    <ol className="flex">
      {stages.map(([k, v], i) => {
        const last = i === stages.length - 1;
        return (
          <li key={k} className="flex min-w-0 flex-1 flex-col gap-2.5">
            <span className="flex items-center gap-1.5" aria-hidden="true">
              {last ? (
                <span className="grid size-[22px] shrink-0 place-items-center rounded-full text-ink shadow-[inset_0_0_0_1px_currentColor]">
                  <svg className="size-2.5" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M2.2 5.2l1.8 1.8 3.8-4" /></svg>
                </span>
              ) : (
                <>
                  <span className="grid size-[22px] shrink-0 place-items-center rounded-full bg-ink text-[11px] leading-none font-medium text-page">{i + 1}</span>
                  <span className="mr-1.5 h-px flex-1 bg-ink/25" />
                </>
              )}
            </span>
            <span className="flex flex-col gap-0.5 pr-3">
              <span className="text-[13px]/[19px] font-medium">{k}</span>
              <span className="text-[12px]/[17px] text-muted">{v}</span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/* A cell: the drawing on white, then a cream block with the tag, name, what it
   is, the facts and the link. The text block grows, so facts and links sit
   level across a row. */
function Cell({ s }: { s: Service }) {
  return (
    <article aria-labelledby={`svc-${s.id}`} className={`${CELL} flex flex-col`}>
      <div className="h-[224px] shrink-0 overflow-clip px-3 pt-4 pb-3">
        <div className="h-[196px] pt-4">
          <object type="image/svg+xml" data={`/art/${s.art}-anim.svg`} tabIndex={-1} aria-hidden="true" className="drawing pointer-events-none mx-auto block h-[172px] w-full" />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-6 bg-cream p-[var(--inset)] sm:p-8">
        <div className="flex flex-1 flex-col items-start gap-3">
          <span className="rounded-tag bg-chip px-2 py-[3px] text-meta font-medium text-muted">{s.tag}</span>
          <div className="flex flex-col gap-1.5">
            <h3 id={`svc-${s.id}`} className="text-plate font-[550]">{s.name}</h3>
            <p className="text-small text-muted">{s.desc}</p>
          </div>
        </div>
        {s.stages ? (
          <Stages stages={s.stages} />
        ) : (
          <p className="text-lead tracking-[-0.005em] text-muted">
            {s.line?.map(([plain, strong]) => (
              <span key={plain + strong}>{plain}{strong ? <b className="font-medium text-ink">{strong}</b> : null}</span>
            ))}
          </p>
        )}
        <TextLink href="#contact" data-brief-open data-brief-way={s.chip}>
          Ask about this<span className="sr-only">: {s.name}</span>
        </TextLink>
      </div>
    </article>
  );
}

/* Cells are split by inner lines: one on top of each, one between neighbours.
   One column on phones, two from 640px, three from 1280px (3 + 3, as in Paper). */
const CELL = [
  "relative min-w-0 border-t-(length:--hair) border-rule-soft",
  "sm:max-xl:even:border-l-(length:--hair) xl:[&:not(:nth-child(3n+1))]:border-l-(length:--hair)",
].join(" ");

export function Services() {
  const sheet = useRef<HTMLDivElement>(null);
  useLoopingDrawings(sheet);

  return (
    <section id="services" aria-labelledby="ways-title" className="band scroll-mt-14">
      <div className="wrap">
        <div className="frame marks">
          <div className="inset-x sec-y flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
            <TwoTone id="ways-title" lines={SERVICES_HEAD.title} className="text-section" />
            <p className="max-w-[440px] shrink-0 text-lead text-muted">
              {SERVICES_HEAD.lead} <b className="font-medium text-ink">{SERVICES_HEAD.leadStrong}</b>
            </p>
          </div>

          <div ref={sheet} className="grid sm:grid-cols-2 xl:grid-cols-3">
            {SERVICES.map((s) => <Cell key={s.id} s={s} />)}
            <div className={`paper paper-note ${CELL} flex min-h-[280px] flex-col justify-end gap-6 p-[var(--inset)] sm:p-8`}>
              <div className="flex flex-col gap-2">
                <h3 className="text-sub font-medium">{NOT_SURE.title}</h3>
                <p className="text-small text-muted">{NOT_SURE.text}</p>
                <span className="text-meta text-muted">
                  or email <a className="font-medium text-ink" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                </span>
              </div>
              <ButtonLink href="#contact" data-brief-open data-brief-way="Not sure yet" className="self-start">Send a short brief <Arrow /></ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* "Rather talk it through?": a quiet strip between Services and Work, over
   two isometric sheets of code that bleed off both sides of the frame. */
export function CallStrip() {
  return (
    <section aria-label={SERVICES_CTA.text} className="band">
      <div className="wrap">
        <div className="frame marks relative flex h-[320px] flex-col items-center justify-center gap-5 overflow-clip px-[var(--inset)] text-center">
          <CodeSheets className="pointer-events-none absolute top-0 left-1/2 h-[320px] w-[1360px] max-w-none -translate-x-1/2" />
          <p className="relative text-[28px]/[34px] font-medium tracking-[-0.02em]">{SERVICES_CTA.text}</p>
          <ButtonLink href={SERVICES_CTA.href} variant="white" className="relative">{SERVICES_CTA.label} <Arrow /></ButtonLink>
        </div>
      </div>
    </section>
  );
}
