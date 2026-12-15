import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Geist, Geist_Mono, Hanken_Grotesk, IBM_Plex_Mono, Newsreader } from "next/font/google";
import { COMPANY } from "@/content/company";
import { serializeJsonLd, siteJsonLd } from "@/lib/seo";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
/* Murmur's own fonts, used only on its screens in the case window */
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"], preload: false });
const newsreader = Newsreader({ variable: "--font-newsreader", subsets: ["latin"], preload: false });
const plexMono = IBM_Plex_Mono({ variable: "--font-plex-mono", subsets: ["latin"], weight: ["400", "500"], preload: false });

/* What search results, assistants and link previews show. The title and the
   description are the ones adamass.se has had in search (content/company.ts). */
export const metadata: Metadata = {
  metadataBase: new URL(COMPANY.url),
  title: { default: COMPANY.title, template: `%s · ${COMPANY.shortName}` },
  description: COMPANY.description,
  applicationName: COMPANY.shortName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: COMPANY.shortName,
    title: COMPANY.title,
    description: COMPANY.description,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: COMPANY.title,
    description: COMPANY.description,
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#100f0e" },
  ],
};

/* Light by default, like the live site. "system" follows the device.
   Runs before the page paints, so a dark page never flashes white. */
const THEME = `(function(){try{var t=localStorage.getItem("theme")||"light";var d=t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",d);}catch(e){}})();`;

/* Every line on the page is one hairline wide. Browsers round a thin border
   differently (half a pixel on a retina screen, a whole pixel on a 1x screen,
   sometimes a whole pixel everywhere), so measure what this browser draws for
   a half-pixel border and draw the crosses, rings and rules at that width too.
   --hair-k lightens a wider line so it carries the same ink as on a 2x screen.
   It measures again when the window moves to a screen with another density. */
const HAIR = `(function(){var h=document.documentElement;function m(){var d=document.createElement("div");d.style.cssText="position:absolute;visibility:hidden;width:0;border-top:.5px solid";h.appendChild(d);var w=d.getBoundingClientRect().height;d.remove();if(w>0){h.style.setProperty("--hair",w+"px");h.style.setProperty("--hair-k",String(Math.min(1,Math.round(500/w)/1000)));}try{matchMedia("(resolution: "+devicePixelRatio+"dppx)").addEventListener("change",m,{once:true});}catch(e){}}m();})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${hanken.variable} ${newsreader.variable} ${plexMono.variable} antialiased`}
    >
      <body>
        <Script id="theme" strategy="beforeInteractive">{THEME}</Script>
        <Script id="hair" strategy="beforeInteractive">{HAIR}</Script>
        {children}
        {/* Page views for the Vercel dashboard: no cookies, nothing stored in the browser. */}
        <Analytics />
        {/* Who the company is and what it offers, for search engines and assistants (lib/seo.ts). */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(siteJsonLd()) }} />
      </body>
    </html>
  );
}
