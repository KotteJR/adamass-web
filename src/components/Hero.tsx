import Image from "next/image";
import { HERO, PAINT_WIDE, STUDIO } from "@/content/site";
import { ClientLogos } from "./ClientLogos";
import { ButtonLink, TwoTone } from "./ui";

/* The rails run through the heading and stop at the painting: no line ever
   crosses a painting. Copy on the painting keeps the frame's left edge. */
export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="scroll-mt-14">
      <div className="wrap">
        <div className="frame inset-x sec-y flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <h1 id="hero-title" className="two-tone text-hero font-medium">
            <span className="text-faint">{HERO.muted}</span>
            <span>{HERO.strong}</span>
          </h1>
          <ButtonLink href="#contact" size="lg" data-brief-open className="shrink-0 self-start md:self-auto">Send a short brief</ButtonLink>
        </div>
      </div>

      <div className="relative h-[440px] overflow-hidden md:h-[560px]">
        <div className="drift absolute inset-0">
          <Image src={PAINT_WIDE} alt="" fill preload sizes="100vw" quality={90} className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(14_28_48/0)_40%,rgb(14_28_48/0.42))]" aria-hidden="true" />
        <div className="relative wrap h-full">
          <div className="inset-x flex h-full flex-col justify-end gap-6 pb-8 md:pb-10 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <p className="max-w-[420px] shrink-0 text-small text-white/92">{HERO.lead}</p>
            <ClientLogos />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Studio: a title and two columns inside the rails, with no lines between
   them. The painting's edge is the section's top; Ways in starts on a rule.
   The same space above and below (--sec). */
export function Studio() {
  return (
    <section id="studio" aria-labelledby="studio-title" className="scroll-mt-14">
      <div className="wrap">
        <div className="frame sec-y grid gap-y-10 md:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)_minmax(0,400px)]">
          <div className="inset-x md:col-span-2 lg:col-span-1">
            <TwoTone id="studio-title" lines={STUDIO.title} className="text-section" />
          </div>
          {STUDIO.cols.map((c) => (
            <div key={c.cta.label} className="inset-x flex flex-col items-start gap-6">
              <p className="text-small text-muted">{c.text}</p>
              <ButtonLink href={c.cta.href} variant={c.cta.solid ? "solid" : "white"} className="mt-auto">
                {c.cta.label}
              </ButtonLink>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
