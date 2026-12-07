// Structured data (JSON-LD). New Start MD is its own entity — NewStartMD LLC —
// distinct from FitClinicMD and the Roth network. Schema reflects a single
// brand; it does not cross-link other properties (that would read as a network
// footprint). sameAs is reserved for New Start's own public profiles.

import { SITE } from "@/lib/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const organizationSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://newstartmd.com/#organization",
  name: SITE.name,
  legalName: SITE.legalName,
  url: SITE.url,
  description: SITE.blurb,
  email: SITE.email,
  telephone: SITE.phoneTel,
  contactPoint: {
    "@type": "ContactPoint",
    telephone: SITE.phoneTel,
    email: SITE.email,
    contactType: "customer service",
    areaServed: "US",
    availableLanguage: "en",
  },
  sameAs: [] as string[],
};

export const websiteSchema: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://newstartmd.com/#website",
  name: SITE.name,
  url: SITE.url,
  publisher: {
    "@id": "https://newstartmd.com/#organization",
  },
};

export function breadcrumbSchema(
  items: { name: string; path: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path}`,
    })),
  };
}
