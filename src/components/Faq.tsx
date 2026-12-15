import { DURATIONS, EMAIL, FAQ, FAQ_HEAD } from "@/content/site";
import { Arrow, ButtonLink, TwoTone } from "./ui";

/* The range bars sit on a log scale of months, as drawn in Paper: two weeks
   at the left edge, two years at the right */
const ZERO = 0.456;
const at = (months: number) => (Math.log(months / ZERO) / Math.log(24 / ZERO)) * 100;
const AXIS: [string, number][] = [["1 month", 1], ["3 months", 3], ["6 months", 6], ["1 year", 12], ["2 years", 24]];
const W = 4.345; // weeks in a month
/* Each way in's usual length, read from its line in DURATIONS */
const RANGE: Record<string, [number, number]> = {
  "Embedded delivery": [3, 24],
  "Diligence and advisory": [3 / W, 5 / W],
  "GenAI development": [8 / W, 14 / W],
  "SOC 2 readiness": [3, 6],
};

function Bars() {
  return (
    <div className="mt-2 flex max-w-[784px] flex-col">
      {DURATIONS.map(([name, text]) => {
        const [a, b] = RANGE[name];
        return (
          <div key={name} className="grid border-t-(length:--hair) border-rule-soft max-sm:gap-1 max-sm:py-3 sm:h-[52px] sm:grid-cols-[200px_minmax(0,1fr)] sm:items-center sm:gap-6">
            <div className="flex flex-col">
              <span className="text-[13px]/[19px] font-medium">{name}</span>
              <span className="text-meta text-muted">{text}</span>
            </div>
            <div className="relative h-6 sm:h-full" aria-hidden="true">
              {AXIS.map(([k, m]) => <span key={k} className="absolute inset-y-0 w-(--hair) bg-ink/8" style={{ left: `${at(m)}%` }} />)}
              <span className="absolute top-1/2 h-2 -translate-y-1/2 rounded-[4px] bg-ink" style={{ left: `${at(a)}%`, width: `${at(b) - at(a)}%` }} />
            </div>
          </div>
        );
      })}
      <div className="grid border-t-(length:--hair) border-rule-soft pt-2 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-6" aria-hidden="true">
        <span className="max-sm:hidden" />
        <div className="relative mx-6 h-4 sm:mx-0">
          {AXIS.map(([k, m]) => (
            <span key={k} className="absolute top-0 -translate-x-1/2 text-micro whitespace-nowrap text-muted max-sm:[&:nth-child(3)]:hidden" style={{ left: `${at(m)}%` }}>{k}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* Questions: native disclosure, one open at a time (name="faq"), so keyboard
   and find-in-page work for free. The ask cell sits beside the list. */
export function Faq() {
  return (
    <section id="questions" aria-labelledby="faq-title" className="band scroll-mt-14">
      <div className="wrap">
        <div className="frame marks">
          <div className="inset-x sec-y flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-12">
            <TwoTone id="faq-title" lines={FAQ_HEAD.title} className="text-section" />
            <p className="max-w-[440px] shrink-0 text-lead text-muted">{FAQ_HEAD.lead}</p>
          </div>

          <div className="grid border-t-(length:--hair) border-rule-soft lg:grid-cols-4">
            <div className="flex flex-col lg:col-span-3">
              {FAQ.map((f, i) => (
                <details key={f.q} name="faq" open={i === 0} className={`group open:bg-panel ${i ? "border-t-(length:--hair) border-rule-soft" : ""}`}>
                  <summary className="flex cursor-pointer items-center gap-5 px-[var(--inset)] py-[22px] group-open:pt-[26px] group-open:pb-3.5 sm:px-8">
                    <span className="flex-1 text-[17px]/[26px] font-medium">{f.q}</span>
                    <span className="grid size-[30px] shrink-0 place-items-center rounded-full text-ink shadow-[inset_0_0_0_var(--hair)_rgb(var(--ink-rgb)/0.14)] group-open:bg-ink group-open:text-page group-open:shadow-none">
                      <svg className="size-3.5 transition-transform duration-200 ease-[var(--ease-out)] group-open:rotate-180" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M3.5 5.25L7 8.75l3.5-3.5" />
                      </svg>
                    </span>
                  </summary>
                  <div className="flex flex-col gap-3.5 px-[var(--inset)] pb-8 sm:px-8">
                    <p className="max-w-[600px] text-small text-muted">{f.a}</p>
                    {f.table ? <Bars /> : null}
                  </div>
                </details>
              ))}
            </div>

            <div className="paper paper-note flex flex-col gap-3 border-rule-soft p-[var(--inset)] max-lg:border-t-(length:--hair) sm:p-8 lg:border-l-(length:--hair)">
              <h3 className="text-[20px]/[28px] font-medium tracking-[-0.014em]">{FAQ_HEAD.ask.title}</h3>
              <p className="text-small text-muted">{FAQ_HEAD.ask.text}</p>
              <div className="mt-3 flex flex-col items-start gap-3.5">
                <ButtonLink href="#contact" data-brief-open>Send a brief <Arrow /></ButtonLink>
                <a href={`mailto:${EMAIL}`} className="text-note text-muted transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink">{EMAIL}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
