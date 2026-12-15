import type { MetadataRoute } from "next";
import { COMPANY } from "@/content/company";

/* The new site is one page for now. Pages of its own (each service, each case)
   join this list as they are built. The kept copy at /legacyv2 is left out:
   it is not for search. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: COMPANY.url, changeFrequency: "monthly", priority: 1 }];
}
