"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CLIENTS, CONTACT, EMAIL } from "@/content/site";
import { Arrow, ArrowUp, Button, ButtonLink, Close } from "./ui";
import { Clock } from "./Clock";

/* The mark draws itself once, the first time it is in view. */
function Mark() {
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const img = ref.current;
    if (!img) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { img.src = "/art/mark-still.png"; return; }
    const io = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      img.src = "/art/mark-anim.svg";
      io.disconnect();
    }, { threshold: 0.6 });
    io.observe(img);
    return () => io.disconnect();
  }, []);
  // eslint-disable-next-line @next/next/no-img-element -- an animated SVG document, not a photo
  return <img ref={ref} alt="" width={220} height={178} className="mb-2 aspect-[300/242] h-auto w-[clamp(160px,15vw,220px)] drop-shadow-[0_1px_0_rgb(0_0_0/0.12)]" />;
}

const FIELD = "h-10 w-full rounded-lg bg-raised px-3 text-small text-ink shadow-[0_0_0_var(--hair)_rgb(var(--ink-rgb)/0.2),0_1px_1px_var(--drop)] outline-none transition-shadow duration-150 placeholder:text-faint focus:shadow-[0_0_0_1px_var(--signal),0_0_0_4px_color-mix(in_srgb,var(--signal)_16%,transparent)]";

/* The brief lives in a dialog, opened by any [data-brief-open] control on the page.
   No backend yet: sending opens the visitor's own mail app, filled in. */
export function BriefDialog() {
  const ref = useRef<HTMLDialogElement>(null);
  const [chips, setChips] = useState<string[]>([]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const t = (e.target as Element | null)?.closest("[data-brief-open]");
      if (!t || !ref.current) return;
      e.preventDefault();
      /* "Ask about this" on a service opens the brief with its way in picked */
      const way = t.getAttribute("data-brief-way");
      if (way) setChips([way]);
      ref.current.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const toggle = (c: string) => setChips((v) => (v.includes(c) ? v.filter((x) => x !== c) : [...v, c]));
  const close = () => ref.current?.close();

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [String(f.get("message") ?? ""), "", chips.length ? `Way in: ${chips.join(", ")}` : "", `${f.get("name") ?? ""} · ${f.get("email") ?? ""}`];
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("A short brief")}&body=${encodeURIComponent(lines.filter((l, i) => l || i === 1).join("\n"))}`;
    close();
  };

  return (
    <dialog ref={ref} aria-labelledby="brief-title" className="case-dialog" onClick={(e) => { if (e.target === ref.current) close(); }}>
      <form onSubmit={submit} className="flex w-[min(520px,calc(100vw-32px))] flex-col gap-5 rounded-[20px] bg-panel p-6 text-ink shadow-modal">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <h2 id="brief-title" className="text-plate font-medium">{CONTACT.form.title}</h2>
            <p className="text-small text-muted">{CONTACT.form.text}</p>
          </div>
          <button type="button" onClick={close} aria-label="Close" className="press btn-white grid size-8 shrink-0 cursor-pointer place-items-center rounded-full">
            <Close className="size-3" />
          </button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5 text-meta font-medium">Name<input name="name" autoComplete="name" required className={FIELD} /></label>
          <label className="flex flex-col gap-1.5 text-meta font-medium">Work email<input name="email" type="email" autoComplete="email" required className={FIELD} /></label>
        </div>
        <label className="flex flex-col gap-1.5 text-meta font-medium">
          What feels heavy?
          <textarea name="message" rows={4} required placeholder="The system, the deadline, the team you need…" className={`${FIELD} h-auto resize-none py-2.5`} />
        </label>
        <fieldset className="flex flex-col">
          <legend className="flex w-full justify-between pb-2 text-meta font-medium">Way in <span className="font-normal text-faint">Optional</span></legend>
          <div className="flex flex-wrap gap-1.5">
            {CONTACT.chips.map((c) => {
              const on = chips.includes(c);
              return (
                <button
                  key={c}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(c)}
                  className={`press h-7 cursor-pointer rounded-full px-[11px] text-meta font-medium ${on ? "btn-solid" : "btn-white"}`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </fieldset>
        <div className="flex items-center justify-between gap-4 border-t-(length:--hair) border-line pt-4">
          <span className="text-meta text-muted">or email <a className="font-medium text-ink" href={`mailto:${EMAIL}`}>{EMAIL}</a></span>
          <Button type="submit">Send brief <Arrow /></Button>
        </div>
      </form>
    </dialog>
  );
}

/* The closing: quiet and centred, as on the previous site */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative flex min-h-[min(100svh,820px)] scroll-mt-14 items-center sec-y">
      <div className="wrap flex flex-col items-center gap-5 text-center">
        <Mark />
        <div className="flex flex-col gap-1.5">
          <h2 id="contact-title" className="text-[22px]/[28px] font-medium tracking-[-0.02em] [text-shadow:0_1px_12px_rgb(10_14_22/0.25)]">Adamass</h2>
          <p className="text-small text-white/86 [text-shadow:0_1px_12px_rgb(10_14_22/0.3)]">{CONTACT.line}</p>
        </div>
        <div className="mt-1 flex gap-2 max-sm:w-full max-sm:max-w-[280px] max-sm:flex-col">
          <Button variant="nightWhite" data-brief-open>Send a short brief</Button>
          <ButtonLink href="#top" variant="nightSolid">Back to top <ArrowUp className="size-3.5" /></ButtonLink>
        </div>
        <ul aria-label="Clients" className="mt-[clamp(40px,5vw,72px)] flex flex-wrap items-center justify-center gap-x-[clamp(24px,3.3vw,48px)] gap-y-5">
          {CLIENTS.map((c) => (
            <li key={c.name}>
              <Image src={c.src} alt={c.name} width={160} height={c.h} style={{ height: c.h, width: "auto" }} className="brightness-0 invert opacity-90" />
            </li>
          ))}
        </ul>
        <p className="mt-[clamp(40px,5vw,72px)] flex items-center gap-2 font-mono text-[12px]/4 tracking-[0.01em] text-white/80">
          <span className="live-dot size-1.5 rounded-full bg-night-signal" aria-hidden="true" />
          Hello from Malmö · <Clock />
        </p>
      </div>
    </section>
  );
}
