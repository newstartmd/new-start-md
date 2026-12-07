import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

// Explicitly welcome AI citation crawlers alongside the general crawlers — the
// network standard (see CLAUDE.md §6). This PHI-free marketing zone has one
// non-public path: /styleguide is an internal design reference, kept out of
// the index (belt-and-suspenders with its page-level noindex). The patient app
// lives on a separate host.
export default function robots(): MetadataRoute.Robots {
  const disallow = ["/styleguide"];
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      { userAgent: "GPTBot", allow: "/", disallow },
      { userAgent: "ClaudeBot", allow: "/", disallow },
      { userAgent: "anthropic-ai", allow: "/", disallow },
      { userAgent: "PerplexityBot", allow: "/", disallow },
      { userAgent: "Google-Extended", allow: "/", disallow },
      { userAgent: "OAI-SearchBot", allow: "/", disallow },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  };
}
