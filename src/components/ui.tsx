import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";

/* ---- Icons: 16px, 1.5 stroke ---- */
export function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}
export function ArrowNE({ className = "size-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 11l6-6M6.5 5H11v4.5" />
    </svg>
  );
}
export function ArrowUp({ className = "size-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 13V3M4 7l4-4 4 4" />
    </svg>
  );
}
export function Chevron({ className = "size-3.5", dir = "down" }: { className?: string; dir?: "down" | "left" | "right" }) {
  const d = dir === "down" ? "M4 6l4 4 4-4" : dir === "left" ? "M10 4L6 8l4 4" : "M6 4l4 4-4 4";
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
export function Close({ className = "size-3" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

/* ---- Buttons: Paper's solid and white recipes (globals.css). The solid one
   turns light in dark mode; the night ones keep their colours in both themes. ---- */
const BTN = {
  solid: "btn-solid",
  white: "btn-white",
  nightWhite: "btn-night-white",
  nightSolid: "btn-night-solid",
} as const;
const SIZE = { sm: "h-[34px] px-4 text-meta", md: "h-10 px-[18px] text-small", lg: "h-12 px-[22px] text-small" } as const;

type BtnProps = { variant?: keyof typeof BTN; size?: keyof typeof SIZE; children: ReactNode; className?: string };

export function ButtonLink({ variant = "solid", size = "md", className = "", children, ...rest }: BtnProps & ComponentProps<"a">) {
  return (
    <a
      className={`press inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap ${BTN[variant]} ${SIZE[size]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}

export function Button({ variant = "solid", size = "md", className = "", children, ...rest }: BtnProps & ComponentProps<"button">) {
  return (
    <button
      className={`press inline-flex cursor-pointer items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap ${BTN[variant]} ${SIZE[size]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

/* ---- Round icon button (the case window's arrows and close) ---- */
export function RoundButton({ className = "", children, ...rest }: ComponentProps<"button">) {
  return (
    <button className={`press btn-white grid size-8 shrink-0 cursor-pointer place-items-center rounded-full ${className}`} {...rest}>
      {children}
    </button>
  );
}

/* ---- "Ask about this", "Learn more": a quiet text link with an arrow ---- */
export function TextLink({ className = "", children, ...rest }: ComponentProps<"a">) {
  return (
    <a className={`press group/tl inline-flex items-center gap-1.5 self-start text-note font-medium text-ink ${className}`} {...rest}>
      {children}
      <Arrow className="size-3.5 transition-transform duration-200 ease-[var(--ease-out)] [@media(hover:hover)_and_(pointer:fine)]:group-hover/tl:translate-x-0.5" />
    </a>
  );
}

/* ---- Two-tone heading ---- */
export function TwoTone({ lines, className = "", muted = "text-faint", as: Tag = "h2", id }: { lines: [string, string] | string[]; className?: string; muted?: string; as?: "h1" | "h2" | "h3"; id?: string }) {
  return (
    <Tag id={id} className={`two-tone font-medium ${className}`}>
      <span>{lines[0]}</span>
      <span className={muted}>{lines[1]}</span>
    </Tag>
  );
}

/* ---- The painting: one family, a muted hue laid on in colour mode. Vary the crop. ---- */
export function Painting({ src, hue, crop = "50%", sizes, preload = false, shade = false, className = "" }: { src: string; hue?: string; crop?: string; sizes: string; preload?: boolean; shade?: boolean; className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <Image src={src} alt="" fill sizes={sizes} preload={preload} quality={90} className="object-cover" style={{ objectPosition: crop }} />
      {hue ? <div className="absolute inset-0 opacity-90 mix-blend-color" style={{ backgroundColor: hue }} /> : null}
      {shade ? <div className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_14_22/0.3),rgb(10_14_22/0.62))]" /> : null}
    </div>
  );
}

/* The dark wordmark on light ground; `light` for the night band. With `auto`
   the page theme picks one (the nav). */
export function Wordmark({ light = false, auto = false, className = "h-4 w-auto" }: { light?: boolean; auto?: boolean; className?: string }) {
  if (auto) {
    return (
      <>
        <Image src="/img/wordmark.svg" alt="" width={90} height={16} className={`${className} dark:hidden`} unoptimized />
        <Image src="/img/wordmark-light.svg" alt="" width={90} height={16} className={`${className} hidden dark:block`} unoptimized />
      </>
    );
  }
  return <Image src={light ? "/img/wordmark-light.svg" : "/img/wordmark.svg"} alt="" width={90} height={16} className={className} unoptimized />;
}
