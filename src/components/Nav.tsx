"use client";

import { useEffect, useState } from "react";
import { NAV } from "@/content/site";
import { ButtonLink, Close, Wordmark } from "./ui";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [night, setNight] = useState(false);

  /* Over the night sky the bar turns dark, so it never sits as a white strip on the painting */
  useEffect(() => {
    const band = document.querySelector(".night-band");
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      setNight(!!band && band.getBoundingClientRect().top <= 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      data-tone={night && !open ? "night" : "day"}
      className={`group/nav sticky top-0 z-40 transition-[background-color,box-shadow] duration-200 ${
        night && !open
          ? "bg-night/72 backdrop-blur-md"
          : scrolled || open ? "bg-page/85 backdrop-blur-md" : "bg-page"
      } shadow-[0_var(--hair)_0_var(--rule)]`}
    >
      {/* The rails start here and run down the page */}
      <div className="wrap">
      <div className="frame inset-x flex h-14 items-center justify-between">
        <a href="#top" aria-label="Adamass AB, home" className="press -m-2 p-2">
          <span className="contents group-data-[tone=night]/nav:hidden"><Wordmark auto className="h-4 w-auto" /></span>
          <Wordmark light className="hidden h-4 w-auto group-data-[tone=night]/nav:block" />
        </a>
        <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 md:block">
          <ul className="flex items-center gap-1">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="rounded-full px-3 py-2 text-meta text-muted transition-colors duration-150 group-data-[tone=night]/nav:text-night-muted [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink [@media(hover:hover)_and_(pointer:fine)]:group-data-[tone=night]/nav:hover:text-night-fg">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink href="#contact" className="hidden h-[34px]! px-4! text-meta! md:inline-flex group-data-[tone=night]/nav:bg-none! group-data-[tone=night]/nav:bg-white! group-data-[tone=night]/nav:text-[#26251e]! group-data-[tone=night]/nav:shadow-[0_0_0_var(--hair)_rgb(255_255_255/0.3)]!">
            Contact
          </ButtonLink>
          <button
            type="button"
            className="press btn-white grid size-9 cursor-pointer place-items-center rounded-full md:hidden group-data-[tone=night]/nav:bg-white group-data-[tone=night]/nav:text-[#26251e]"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="nav-sheet"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <Close className="size-3.5" />
            ) : (
              <svg className="size-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="M2.5 5.5h11M2.5 10.5h11" />
              </svg>
            )}
          </button>
        </div>
      </div>
      </div>
      {open ? (
        <div id="nav-sheet" className="border-t-(length:--hair) border-rule-soft px-5 pt-2 pb-6 md:hidden">
          <nav aria-label="Mobile">
            <ul className="flex flex-col">
              {[...NAV, { label: "Contact", href: "#contact" }].map((n) => (
                <li key={n.href} className="border-b-(length:--hair) border-rule-soft">
                  <a href={n.href} onClick={() => setOpen(false)} className="flex h-14 items-center text-plate font-medium tracking-[-0.01em]">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
