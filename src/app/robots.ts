import type { MetadataRoute } from "next";
import { COMPANY } from "@/content/company";

/**
 * Search engines and AI assistants named one by one. Everything is already open
 * to every crawler; naming them states that on purpose, so a later blanket rule
 * cannot shut them out by accident. The copy of the previous site at /legacyv2
 * stays crawlable so crawlers can read its noindex and drop it.
 */
const AI_AGENTS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "Amazonbot",
  "meta-externalagent",
  "MistralAI-User",
  "DuckAssistBot",
  "CCBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_AGENTS, allow: "/" },
    ],
    sitemap: `${COMPANY.url}/sitemap.xml`,
  };
}
