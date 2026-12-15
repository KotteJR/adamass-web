import { EMAIL, FOOTER } from "@/content/site";
import { Wordmark } from "./ui";
import { ThemeSwitch } from "./ThemeSwitch";

const LINK = "text-note text-night-fg/72 transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-night-fg";

/* No divider lines: space and one quieter legal row do the separating */
export function Footer() {
  return (
    <footer className="relative">
      <div className="wrap flex flex-col gap-16 pt-8 pb-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_140px_200px_220px] lg:gap-16">
          <div className="flex flex-col gap-4">
            <Wordmark light className="h-[17px] w-auto self-start" />
            <p className="text-note text-night-fg/72">{FOOTER.tagline[0]}<br />{FOOTER.tagline[1]}</p>
            <a href={`mailto:${EMAIL}`} className={`${LINK} self-start`}>{EMAIL}</a>
          </div>
          {FOOTER.cols.map((col) => (
            <nav key={col.title} aria-label={col.title} className="flex flex-col gap-2">
              <h3 className="text-meta text-night-fg/50">{col.title}</h3>
              {col.links.map((l) => <a key={l.label} href={l.href} className={`${LINK} self-start`}>{l.label}</a>)}
            </nav>
          ))}
        </div>
        <div className="flex flex-col gap-3 text-micro text-night-fg/50 md:flex-row md:items-center md:justify-between">
          <span className="font-mono">{FOOTER.legal}</span>
          <div className="flex flex-wrap items-center gap-5 text-meta">
            <ThemeSwitch />
            <a href="#" className="transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-night-fg">Privacy</a>
            <a href="#" className="transition-colors duration-150 [@media(hover:hover)_and_(pointer:fine)]:hover:text-night-fg">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
