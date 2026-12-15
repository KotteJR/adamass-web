import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { sphereSans } from "@legacy/app/fonts";
import { ContactModal } from "@legacy/components/contact/ContactModal";
import { SiteFooter } from "@legacy/components/site/SiteFooter";
import { SiteHeader } from "@legacy/components/site/SiteHeader";
import { SkipLink } from "@legacy/components/site/SkipLink";
import { ThemeProvider } from "@legacy/components/site/ThemeProvider";
import { copies, homePath, isLang, languages, ogLocale } from "@legacy/content/languages";
import { anchors } from "@legacy/content/site";
import { serializeJsonLd, siteJsonLd } from "@legacy/lib/json-ld";
import { cn } from "@legacy/lib/utils";
import "@legacy/app/globals.css";

const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
// The product stages keep Geist, as in the products' own interfaces: loaded only where they show.
const geist = Geist({ variable: "--font-geist", subsets: ["latin"], preload: false });
// Product wordmarks only (Murmur, morrow): not worth a preload.
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  preload: false,
});

/** English at /, Swedish at /sv. Both are built ahead of time. */
export async function generateStaticParams() {
  return languages.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/legacyv2/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  const { site } = copies[lang];
  return {
    metadataBase: new URL(site.url),
    title: { default: site.title, template: `%s · ${site.shortName}` },
    description: site.description,
    applicationName: site.shortName,
    // Each language names the other, so search engines send Swedish searches to /sv.
    alternates: {
      canonical: homePath[lang],
      languages: { en: homePath.en, sv: homePath.sv, "x-default": homePath.en },
    },
    openGraph: {
      type: "website",
      url: homePath[lang],
      siteName: site.shortName,
      title: site.title,
      description: site.description,
      locale: ogLocale[lang],
      alternateLocale: languages.filter((other) => other !== lang).map((other) => ogLocale[other]),
    },
    twitter: {
      card: "summary_large_image",
      title: site.title,
      description: site.description,
    },
    formatDetection: { telephone: false, email: false, address: false },
    // The previous site, kept for reference at /legacyv2. adamass.se itself is the new site, so search engines leave this copy out.
    robots: { index: false, follow: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  // Lets the page use the whole screen on notched phones; the gutters and
  // fixed bars pad themselves with env(safe-area-inset-*).
  viewportFit: "cover",
};

export default async function RootLayout({ children, params }: LayoutProps<"/legacyv2/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const { ui } = copies[lang];

  return (
    <html
      lang={lang}
      suppressHydrationWarning
      className={cn(
        sphereSans.variable,
        geist.variable,
        geistMono.variable,
        instrumentSerif.variable,
      )}
    >
      {/* A column at least the screen's height: on short pages the footer still sits at the bottom. */}
      <body className="flex min-h-svh flex-col">
        {/* Light by default; visitors pick Dark or Auto (the system's) in the settings menu. */}
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <SkipLink href={`#${anchors.main}`} label={ui.skipToContent} />
          <SiteHeader />
          <main id={anchors.main} tabIndex={-1} className="flex-1 outline-none">
            {children}
          </main>
          <SiteFooter />
          <ContactModal />
        </ThemeProvider>
        {/* Page views for the Vercel dashboard: no cookies, nothing stored in the browser (see the privacy policy). */}
        <Analytics />
        {/* Site-wide, and outside <main>: modal dialogs leave the parents of scripts un-hidden. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteJsonLd(lang)) }} />
      </body>
    </html>
  );
}
