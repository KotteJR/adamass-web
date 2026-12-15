"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType, type ReactNode } from "react";
import { CASES, NDA, PAINT_WIDE, PERSON_EMAIL, WORK_HEAD, type Case } from "@/content/site";
import { Arrow, ArrowNE, ButtonLink, Chevron, Close, Painting, RoundButton, TextLink, TwoTone } from "./ui";
import { Scaled } from "./Scaled";
import { ComplianceReview, MorrowMini, MurmurDescribe, StudioKit } from "./screens/tiles";
import { Checklist, HundredDots, RangeTimeline, ThreeLevels, WeekStrip } from "./screens/shapes";
import { ComplianceStage, MorrowQuint, MurmurAfternoon, MurmurEvening, MurmurMorning, StudioShellStair } from "./screens/stages";

type C = ComponentType<{ className?: string }>;

/* ---- Fact icons: 16px, 1.3 stroke, in ink ---- */
function Icon({ children }: { children: ReactNode }) {
  return (
    <svg className="size-4 shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}
const ICONS: Record<string, ReactNode> = {
  instruments: <><rect x="2" y="2.5" width="12" height="11" rx="1.5" /><path d="M6 8.5v5M10 8.5v5" /><rect x="5" y="2.5" width="2" height="6" rx="0.5" fill="currentColor" stroke="none" /><rect x="9" y="2.5" width="2" height="6" rx="0.5" fill="currentColor" stroke="none" /></>,
  texture: <><circle cx="8" cy="8" r="6" /><circle cx="8" cy="8" r="2" /></>,
  solved: <><circle cx="8" cy="8" r="6" /><path d="M5.4 8.2l1.8 1.8 3.4-3.8" /></>,
  odds: <><rect x="2.5" y="2.5" width="11" height="11" rx="2.5" /><circle cx="5.8" cy="5.8" r="0.9" fill="currentColor" stroke="none" /><circle cx="8" cy="8" r="0.9" fill="currentColor" stroke="none" /><circle cx="10.2" cy="10.2" r="0.9" fill="currentColor" stroke="none" /></>,
  print: <><path d="M4.5 6V2.5h7V6" /><rect x="2" y="6" width="12" height="5.5" rx="1.2" /><path d="M4.5 9.5h7V14h-7z" className="fill-cream" /></>,
  photo: <><rect x="2" y="3" width="12" height="10" rx="1.5" /><circle cx="5.6" cy="6.4" r="1.1" /><path d="M2.5 11.6l3.4-3.3 2.4 2.4 2-2 3.2 3.1" /></>,
};

/* Each tile: its cropped product screen, the shape that draws its lead fact,
   and the icons of the other two facts */
const TILES: Record<string, { Screen: C; Shape: C; lead: number; icons: [string, string] }> = {
  murmur: { Screen: MurmurDescribe, Shape: RangeTimeline, lead: 2, icons: ["instruments", "texture"] },
  morrow: { Screen: MorrowMini, Shape: WeekStrip, lead: 0, icons: ["solved", "odds"] },
  "paint-by-numbers": { Screen: StudioKit, Shape: ThreeLevels, lead: 0, icons: ["print", "photo"] },
};

/* The case window's stage: Murmur's changes with the tab (morning,
   afternoon, evening); the others keep one */
const STAGES: Record<string, [C, C, C]> = {
  murmur: [MurmurMorning, MurmurAfternoon, MurmurEvening],
  morrow: [MorrowQuint, MorrowQuint, MorrowQuint],
  "paint-by-numbers": [StudioShellStair, StudioShellStair, StudioShellStair],
  "compliance-slm": [ComplianceStage, ComplianceStage, ComplianceStage],
};

/* Pager order, as on the Paper boards and the live site's arrows */
const ORDER = ["murmur", "morrow", "paint-by-numbers", "compliance-slm"];
const byOrder = ORDER.map((id) => CASES.find((c) => c.id === id)!);

const TABS = ["Overview", "The model", "Stack"] as const;
const LINE = "border-ink/12";

/* ---- The case window: the stage on the left, three tabs on the right ---- */
function SlmFacts() {
  return (
    <div className="flex rounded-card bg-cream shadow-ring max-sm:flex-col">
      <div className="flex flex-1 flex-col gap-3 px-[18px] py-4">
        <span className="text-note text-muted">Model size</span>
        <span className="flex w-[114px] flex-wrap gap-[3px]" aria-hidden="true">
          {Array.from({ length: 27 }, (_, i) => <span key={i} className="size-2.5 rounded-[2.5px] bg-ink" />)}
        </span>
        <span className="text-note text-muted"><b className="font-medium text-ink">27B</b> parameters, one square per billion</span>
      </div>
      <span className="w-(--hair) shrink-0 bg-ink/12 max-sm:h-(--hair) max-sm:w-auto" />
      <div className="flex flex-1 flex-col gap-3 px-[18px] py-4">
        <span className="text-note text-muted">Held-out test</span>
        <HundredDots className="size-[57px]!" />
        <span className="text-note text-muted"><b className="font-medium text-ink">94 in 100</b> answers match the reviewer</span>
      </div>
    </div>
  );
}

function FactRow({ facts, size = 28, className = "" }: { facts: { value: string; caption: string }[]; size?: 26 | 28; className?: string }) {
  return (
    <dl className={`grid sm:grid-cols-3 ${className}`}>
      {facts.map((f, i) => (
        <div key={f.caption} className={`flex flex-col gap-1.5 px-[18px] pt-[18px] pb-5 ${i ? `${LINE} max-sm:border-t-(length:--hair) sm:border-l-(length:--hair)` : ""}`}>
          <dt className="order-2 text-note text-muted">{f.caption}</dt>
          <dd className={`order-1 font-medium tracking-[-0.02em] tabular-nums ${size === 28 ? "text-[28px]/[32px]" : "text-[26px]/[30px]"}`}>{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Overview({ c }: { c: Case }) {
  return (
    <>
      <p className="max-w-[500px] text-body text-body">{c.overview}</p>
      {c.id === "compliance-slm" ? <SlmFacts /> : <FactRow facts={c.facts} className="rounded-card bg-cream shadow-ring" />}
    </>
  );
}

function Model({ c }: { c: Case }) {
  const m = c.model;
  return (
    <>
      <p className="max-w-[500px] text-body text-body">{m.text}</p>
      <div className="flex flex-col overflow-clip rounded-card bg-cream shadow-ring">
        <div className="flex h-[180px] shrink-0 items-center justify-center bg-well px-6 py-5">
          {/* eslint-disable-next-line @next/next/no-img-element -- a drawing with a light and a dark version */}
          <img src={`/cases/model/${c.id}-model.png`} alt="" className="h-[138px] w-full max-w-[464px] object-contain dark:hidden" />
          {/* eslint-disable-next-line @next/next/no-img-element -- as above */}
          <img src={`/cases/model/${c.id}-model-dark.png`} alt="" className="hidden h-[138px] w-full max-w-[464px] object-contain dark:block" />
        </div>
        <ol className={`grid border-t-(length:--hair) ${LINE} max-sm:grid-cols-1!`} style={{ gridTemplateColumns: `repeat(${m.steps.length}, minmax(0, 1fr))` }}>
          {m.steps.map((s, i) => (
            <li key={s} className={`flex min-h-[52px] items-center px-4 py-3 text-small ${i ? `${LINE} max-sm:border-t-(length:--hair) sm:border-l-(length:--hair)` : ""}`}>{s}</li>
          ))}
        </ol>
        {m.facts ? <FactRow facts={m.facts} size={26} className={`border-t-(length:--hair) ${LINE} bg-raised`} /> : null}
        {m.does ? (
          <div className={`flex flex-col border-t-(length:--hair) ${LINE} bg-raised`}>
            <span className="px-[18px] pt-3.5 pb-2.5 text-meta text-muted">What the model does</span>
            <ul>
              {m.does.map(([k, v]) => (
                <li key={k} className="flex min-h-11 items-center justify-between gap-4 border-t-(length:--hair) border-line px-[18px] py-2.5">
                  <span className="text-small">{k}</span>
                  <span className="shrink-0 text-note font-medium text-signal">{v}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
      {m.closing ? <p className="max-w-[500px] pb-3 text-body text-body">{m.closing}</p> : null}
    </>
  );
}

function Stack({ c }: { c: Case }) {
  return (
    <div className="grid gap-x-6 gap-y-[22px] pt-1 sm:grid-cols-2">
      {c.stack.map(([group, items]) => (
        <div key={group} className="flex flex-col gap-2.5">
          <span className="text-meta text-muted">{group}</span>
          <ul className="flex flex-wrap gap-1.5">
            {items.map((x) => (
              <li key={x} className="rounded-tag bg-well px-[9px] py-1 text-[13px]/[18px] shadow-[inset_0_0_0_var(--hair)_rgb(var(--ink-rgb)/0.1)]">{x}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function CaseWindow({ index, onClose, onGo }: { index: number | null; onClose: () => void; onGo: (i: number) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [tab, setTab] = useState(0);
  /* Keep showing the last case while the window animates out */
  const [shown, setShown] = useState<number>(index ?? 0);
  if (index !== null && index !== shown) setShown(index);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (index !== null) { if (!d.open) d.showModal(); }
    else if (d.open) d.close();
  }, [index]);

  const c = byOrder[shown];
  const n = byOrder.length;
  const go = (step: number) => onGo((shown + step + n) % n);
  const Stage = STAGES[c.id][tab];

  const onTabKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    e.stopPropagation();
    const next = (tab + step + TABS.length) % TABS.length;
    setTab(next);
    tabs.current[next]?.focus();
  };

  return (
    <dialog
      ref={ref}
      aria-labelledby="case-title"
      className="case-dialog"
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose(); }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      {/* Focus lands on the window, not on its first button, so no ring shows on open */}
      <div tabIndex={-1} autoFocus className="flex max-h-[calc(100dvh-32px)] w-[min(1200px,calc(100vw-32px))] flex-col gap-2 overflow-y-auto rounded-[20px] bg-panel p-2 text-ink shadow-modal outline-none lg:h-[min(720px,calc(100dvh-32px))] lg:flex-row lg:overflow-hidden">
        <Scaled w={592} h={704} fill className="hidden shrink-0 lg:block lg:w-[min(592px,49.5%)]">
          <Stage key={`${c.id}-${tab}`} className="swap-in h-full" />
        </Scaled>
        <Scaled w={592} h={704} maxH={420} className="shrink-0 lg:hidden">
          <Stage className="h-full" />
        </Scaled>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col px-4 pt-3 pb-5 sm:px-8 lg:pt-5 lg:pb-7 lg:pl-10">
          <div className="flex h-9 shrink-0 items-center justify-between gap-3">
            <span className="truncate text-note text-muted">{c.meta}</span>
            <div className="flex shrink-0 items-center gap-1.5">
              <RoundButton aria-label={`Previous: ${byOrder[(shown - 1 + n) % n].name}`} onClick={() => go(-1)}><Chevron dir="left" /></RoundButton>
              <RoundButton aria-label={`Next: ${byOrder[(shown + 1) % n].name}`} onClick={() => go(1)}><Chevron dir="right" /></RoundButton>
              <span className="mx-1 h-4 w-(--hair) bg-ink/20" />
              <button type="button" onClick={onClose} aria-label="Close" className="press flex h-8 cursor-pointer items-center gap-2 rounded-full bg-well py-0 pr-1.5 pl-2.5 shadow-[inset_0_0_0_var(--hair)_rgb(var(--ink-rgb)/0.12)]">
                <span className="text-micro leading-[14px] text-faint max-sm:hidden">Esc</span>
                <span className="grid size-[22px] place-items-center rounded-full bg-tab-on shadow-ring"><Close className="size-2.5" /></span>
              </button>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-5 pt-8 lg:overflow-y-auto lg:pt-9 lg:[scrollbar-width:thin]">
            <TwoTone as="h2" id="case-title" lines={c.title} className="text-[clamp(30px,2.8vw,40px)]/[1.1] tracking-[-0.03em]" />
            <div role="tablist" aria-label="About this case" onKeyDown={onTabKey} className="flex gap-0.5 self-start rounded-card bg-well p-[3px] shadow-[inset_0_0_0_var(--hair)_rgb(var(--ink-rgb)/0.12)]">
              {TABS.map((t, i) => {
                const on = i === tab;
                return (
                  <button
                    key={t}
                    ref={(el) => { tabs.current[i] = el; }}
                    role="tab"
                    type="button"
                    id={`case-tab-${i}`}
                    aria-selected={on}
                    aria-controls="case-panel"
                    tabIndex={on ? 0 : -1}
                    onClick={() => setTab(i)}
                    className={`h-[34px] cursor-pointer rounded-[9px] px-[18px] text-small font-medium transition-[color,background-color,box-shadow] duration-150 ease-[var(--ease-out)] max-sm:px-3.5 ${on ? "bg-tab-on text-ink shadow-ring" : "text-muted [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink"}`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
            <div key={`${c.id}-${tab}`} id="case-panel" role="tabpanel" aria-labelledby={`case-tab-${tab}`} className="swap-in flex flex-col gap-5">
              {tab === 0 ? <Overview c={c} /> : tab === 1 ? <Model c={c} /> : <Stack c={c} />}
            </div>
          </div>

          <div className={`mt-6 flex shrink-0 flex-wrap items-center gap-2 border-t-(length:--hair) ${LINE} pt-5`}>
            <ButtonLink href={c.cta.href} {...(c.cta.external ? { target: "_blank", rel: "noopener" } : { onClick: onClose })}>
              {c.cta.label}
              {c.cta.external ? <ArrowNE /> : null}
            </ButtonLink>
            <ButtonLink href={`mailto:${PERSON_EMAIL}`} variant="white">Write to Aleksandar</ButtonLink>
            <span className="ml-auto text-note text-faint tabular-nums max-sm:hidden">{shown + 1} of {n}</span>
          </div>
        </div>
      </div>
    </dialog>
  );
}

/* ---- Selected work ---- */
function LearnMore({ c, className = "" }: { c: Case; className?: string }) {
  return (
    <TextLink href={`#work/${c.id}`} className={className}>
      Learn more<span className="sr-only"> about {c.name}</span>
    </TextLink>
  );
}

/* The feature: the client case, its review screen centred on the painting,
   and the proof beside it */
function Feature({ c }: { c: Case }) {
  return (
    <div className="grid border-t-(length:--hair) border-rule-soft xl:grid-cols-4">
      <a href={`#work/${c.id}`} tabIndex={-1} aria-hidden="true" className="relative isolate block min-h-[280px] overflow-clip sm:min-h-[420px] xl:col-span-3 xl:min-h-[557px]">
        <Painting src={PAINT_WIDE} hue={c.hue} crop={c.crop} sizes="(min-width: 1280px) 1140px, 100vw" />
        <Scaled w={824} h={436} fill className="absolute! inset-0">
          <ComplianceReview className="absolute top-8 left-8" />
        </Scaled>
      </a>
      <div className="flex flex-col justify-between gap-10 border-rule-soft bg-cream p-[var(--inset)] max-xl:border-t-(length:--hair) sm:p-8 xl:border-l-(length:--hair)">
        <div className="flex flex-col gap-2">
          <span className="text-meta text-muted">{c.meta}</span>
          <h3 className="text-[26px]/[31px] font-medium tracking-[-0.022em]">{c.name}</h3>
          <p className="text-small text-muted">{c.line}</p>
          <Checklist className="mt-2" />
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex items-end justify-between">
            <p className="flex items-baseline gap-2">
              <span className="text-[88px]/[81px] font-medium tracking-[-0.05em]">94</span>
              <span className="text-[26px]/[31px] tracking-[-0.022em] text-muted">in 100</span>
            </p>
            <HundredDots className="mb-1" />
          </div>
          <div className="flex items-baseline justify-between gap-4">
            <p className="w-[170px] shrink-0 text-note text-muted">first-pass verdicts match the human reviewer</p>
            <LearnMore c={c} className="text-meta" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Tile({ c }: { c: Case }) {
  const t = TILES[c.id];
  const lead = c.facts[t.lead];
  const rest = c.facts.filter((_, i) => i !== t.lead);
  return (
    <article aria-labelledby={`case-${c.id}`} className={`${TILE} bg-cream`}>
      <a href={`#work/${c.id}`} tabIndex={-1} aria-hidden="true" className="relative isolate block h-[300px] shrink-0 overflow-clip border-b-(length:--hair) border-rule-soft">
        <Painting src={PAINT_WIDE} hue={c.hue} crop={c.crop} sizes="(min-width: 1280px) 380px, (min-width: 640px) 50vw, 100vw" />
        <t.Screen className="absolute top-8 left-8 transition-transform duration-300 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover/tile:-translate-y-1" />
      </a>
      <div className="flex flex-col gap-1 px-[var(--inset)] sm:px-8">
        <span className="text-meta text-muted">{c.meta}</span>
        <h3 id={`case-${c.id}`} className="text-plate font-medium">{c.name}</h3>
        <p className="text-note text-muted">{c.line}</p>
      </div>
      <div className="flex flex-1 flex-col gap-7 px-[var(--inset)] sm:px-8">
        <div className="flex flex-col gap-3.5">
          <p className="flex items-baseline gap-2">
            <span className="shrink-0 text-[20px]/[26px] font-medium tracking-[-0.02em]">{lead.value}</span>
            <span className="text-[13px]/[19px] text-muted">{lead.caption}</span>
          </p>
          <Scaled w={275} h={56} className="w-full max-w-[275px]">
            <t.Shape />
          </Scaled>
        </div>
        <dl className="flex gap-5">
          {rest.map((f, i) => (
            <div key={f.caption} className="flex min-w-0 flex-1 flex-col gap-1">
              <dt className="order-2 min-h-[34px] text-[12px]/[17px] text-muted">{f.caption}</dt>
              <dd className="order-1 flex items-center gap-2 text-[16px]/[22px] font-medium tracking-[-0.015em]">
                <Icon>{ICONS[t.icons[i]]}</Icon>{f.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="flex h-10 items-center px-[var(--inset)] sm:px-8">
        <LearnMore c={c} />
      </div>
    </article>
  );
}

function NdaTile() {
  return (
    <article aria-labelledby="case-nda" className={`${TILE} bg-lift`}>
      <div className="paper paper-note flex h-[300px] shrink-0 items-center justify-center border-b-(length:--hair) border-rule-soft">
        <div className="flex flex-col items-center gap-3 px-10">
          <svg className="size-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <rect x="3" y="7" width="10" height="7" rx="1.5" /><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2" />
          </svg>
          <p className="w-[170px] text-center text-[15px]/6 font-medium">{NDA.line}</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1 px-[var(--inset)] sm:px-8">
        <span className="text-meta text-muted">More work</span>
        <h3 id="case-nda" className="text-plate font-medium">{NDA.name}</h3>
        <p className="text-note text-muted">{NDA.text}</p>
      </div>
      <ButtonLink href="#contact" data-brief-open className="mx-[var(--inset)] self-start sm:mx-8">Send a short brief <Arrow /></ButtonLink>
    </article>
  );
}

/* Four tiles in one row from 1280px (two below it, one on phones), split by inner lines */
const TILE = [
  "group/tile relative flex min-w-0 flex-col gap-6 pb-8 border-t-(length:--hair) border-rule-soft",
  "sm:max-xl:even:border-l-(length:--hair) xl:not-first:border-l-(length:--hair)",
].join(" ");

export function Work() {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => {
    setOpen(null);
    if (location.hash.startsWith("#work/")) history.replaceState(null, "", "#work");
  }, []);
  const go = useCallback((i: number) => {
    setOpen(i);
    history.replaceState(null, "", `#work/${byOrder[i].id}`);
  }, []);

  /* "Learn more" links to #work/<id>; the hash opens that case, so deep links work too */
  useEffect(() => {
    const fromHash = () => {
      const m = location.hash.match(/^#work\/(.+)$/);
      const i = m ? byOrder.findIndex((c) => c.id === m[1]) : -1;
      setOpen(i >= 0 ? i : null);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  const [feature, ...tiles] = CASES;

  return (
    <section id="work" aria-labelledby="work-title" className="band scroll-mt-14">
      <div className="wrap">
        <div className="frame marks">
          <div className="inset-x sec-y flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12">
            <TwoTone id="work-title" lines={WORK_HEAD.title} className="text-section" />
            <div className="flex max-w-[440px] shrink-0 flex-col items-start gap-5">
              <p className="text-lead text-muted">{WORK_HEAD.lead}</p>
              <ButtonLink href="/legacyv2/work" variant="white">See all work <Arrow /></ButtonLink>
            </div>
          </div>
          <Feature c={feature} />
          <div className="grid sm:grid-cols-2 xl:grid-cols-4">
            {tiles.map((c) => <Tile key={c.id} c={c} />)}
            <NdaTile />
          </div>
        </div>
      </div>
      <CaseWindow index={open} onClose={close} onGo={go} />
    </section>
  );
}
