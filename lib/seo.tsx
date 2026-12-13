import { site, socialLinks } from "@/lib/site";
import type { Article } from "@/lib/articles";
import type { Faq } from "@/lib/faqs";
import { CEMENT_STANDARD, type Product } from "@/lib/products";

/**
 * Absolute URL on the canonical production origin. Canonicals, the sitemap
 * and structured data always point at production, even from a preview
 * deployment or local build, so search engines only ever see one host.
 */
export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Stable node ids so every schema block refers to the same entities. */
const ORGANIZATION_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;

const organizationRef = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: site.name,
  url: site.url,
};

/**
 * Renders a JSON-LD block. `<` is escaped so a value containing
 * `</script>` (for example an admin-written vacancy description) can never
 * close the tag early and inject markup.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/**
 * Organization + WebSite graph for every page (wired in app/layout.tsx).
 * Name, address and phone must match the Google Business Profile exactly.
 */
export function siteJsonLd(): object {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORGANIZATION_ID,
        name: site.name,
        legalName: site.legalEntity,
        url: site.url,
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/logo.png"),
        },
        slogan: site.tagline,
        telephone: site.phone,
        email: site.salesEmail,
        sameAs: socialLinks.map((link) => link.href),
        parentOrganization: {
          "@type": "Organization",
          name: site.group,
          url: site.groupUrl,
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Plot No. 62-64, Mbagala Industrial Area, Kilwa Road",
          addressLocality: "Dar es Salaam",
          addressRegion: "Dar es Salaam",
          postOfficeBoxNumber: "P.O. Box 22786",
          addressCountry: "TZ",
        },
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: site.phone,
          email: site.salesEmail,
          areaServed: "TZ",
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: site.url,
        name: site.name,
        inLanguage: "en-TZ",
        publisher: { "@id": ORGANIZATION_ID },
      },
    ],
  };
}

/** Article schema for a news story or construction guide. */
export function articleJsonLd(article: Article): object {
  const url = absoluteUrl(`/news/${article.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    articleSection: article.category,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    url,
    mainEntityOfPage: url,
    inLanguage: "en-TZ",
    author: organizationRef,
    publisher: {
      ...organizationRef,
      logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png") },
    },
    ...(article.image ? { image: [absoluteUrl(article.image)] } : {}),
  };
}

/**
 * Product schema for a cement product page. `priceTzs` is null while prices
 * are switched off: the Offer is left out then, because an Offer without a
 * price is invalid for Google and a stale price is worse than none.
 */
export function productJsonLd(
  product: Product,
  priceTzs: number | null
): object {
  const url = absoluteUrl(`/products/${product.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    name: `Camel Cement ${product.friendlyName} ${product.grade}`,
    url,
    ...(product.image ? { image: [absoluteUrl(product.image)] } : {}),
    description: product.description,
    category: "Cement",
    brand: { "@type": "Brand", name: site.name },
    manufacturer: organizationRef,
    additionalProperty: [
      { "@type": "PropertyValue", name: "Cement type", value: product.eyebrow },
      {
        "@type": "PropertyValue",
        name: "Classification",
        value: product.classification,
      },
      { "@type": "PropertyValue", name: "Strength class", value: product.grade },
      { "@type": "PropertyValue", name: "Bag size", value: product.bagSize },
      { "@type": "PropertyValue", name: "Standard", value: CEMENT_STANDARD },
    ],
    ...(priceTzs != null
      ? {
          offers: {
            "@type": "Offer",
            url,
            price: priceTzs,
            priceCurrency: "TZS",
            availability: "https://schema.org/InStock",
            seller: organizationRef,
          },
        }
      : {}),
  };
}

/** BreadcrumbList matching the visible breadcrumb trail. */
export function breadcrumbJsonLd(
  items: { name: string; path: string }[]
): object {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** FAQPage schema. Every answer must also be visible in the page HTML. */
export function faqJsonLd(items: Faq[]): object {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}
