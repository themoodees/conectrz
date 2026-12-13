import type { MetadataRoute } from "next";

/** Public pages that search engines and AI assistants may read. */
const ALLOW = [
  "/",
  "/pricing",
  "/faq",
  "/blog",
  "/terms",
  "/privacy",
  "/legal-notice",
  "/llms.txt",
];

/** Signed-in areas and account pages: never crawled. */
const DISALLOW = ["/admin", "/creator/", "/discover", "/messages", "/settings", "/auth"];

/**
 * Crawlers of AI assistants and AI search, named so it is explicit that they
 * are welcome on the public pages. A crawler that matches a named group
 * ignores the "*" group, so each group repeats the same rules.
 */
const AI_CRAWLERS = [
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
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: ALLOW, disallow: DISALLOW },
      { userAgent: AI_CRAWLERS, allow: ALLOW, disallow: DISALLOW },
    ],
    sitemap: "https://conectrz.com/sitemap.xml",
  };
}
