import Image from "next/image";
import { PAINT_TALL } from "@/content/site";
import { Nav } from "@/components/Nav";
import { Hero, Studio } from "@/components/Hero";
import { CallStrip, Services } from "@/components/Services";
import { Work } from "@/components/Work";
import { Aws } from "@/components/Aws";
import { Faq } from "@/components/Faq";
import { Process } from "@/components/Process";
import { BriefDialog, Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-raised focus:px-4 focus:py-2 focus:text-ink focus:shadow-edge">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Studio />
        <Services />
        <CallStrip />
        <Work />
        <Aws />
        <Faq />

        {/* The night sky band: one painting behind the last three parts */}
        <div className="night-band on-night">
          <div className="absolute inset-0 -z-20 overflow-hidden" aria-hidden="true">
            <Image src={PAINT_TALL} alt="" fill sizes="100vw" quality={90} className="object-cover" />
          </div>
          <Process />
          <Contact />
          <Footer />
        </div>
      </main>
      <BriefDialog />
    </>
  );
}
