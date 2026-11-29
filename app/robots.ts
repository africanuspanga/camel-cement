import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

/**
 * Every crawler, including AI search crawlers (GPTBot, OAI-SearchBot,
 * ClaudeBot, PerplexityBot, Google-Extended), may read the public site.
 * Keep it that way: being readable is how the brand shows up in AI answers.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/", "/auth/"],
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
  };
}
