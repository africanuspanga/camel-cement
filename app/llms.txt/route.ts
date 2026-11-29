import { products, CEMENT_STANDARD } from "@/lib/products";
import { articles } from "@/lib/articles";
import { site } from "@/lib/site";

/**
 * /llms.txt: a plain-text map of the site for AI assistants
 * (https://llmstxt.org). Built only from copy that already appears on the
 * site, so it can never drift from, or say more than, the pages themselves.
 */
export const dynamic = "force-static";

const KEY_PAGES: { path: string; label: string }[] = [
  { path: "/products", label: "Compare all seven Camel Cement products" },
  { path: "/products/finder", label: "Product finder: choose the right cement" },
  { path: "/calculator", label: "Cement calculator: estimate bags for a project" },
  { path: "/dealers", label: "Find a Camel Cement dealer in Tanzania" },
  { path: "/request-quote", label: "Request a quotation" },
  { path: "/order", label: "Prepare a cement order" },
  { path: "/quality", label: "Quality policy, standards and certifications" },
  { path: "/faq", label: "Frequently asked questions" },
  { path: "/about", label: "About Camel Cement" },
  { path: "/contact", label: "Contact details and map" },
  { path: "/careers", label: "Careers and open vacancies" },
];

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    // "A member of Amsons Group" → "a member of Amsons Group" (keep the proper noun).
    `> ${site.name} is a cement brand of ${site.legalEntity}, ${site.brandRelationship.charAt(0).toLowerCase()}${site.brandRelationship.slice(1)}, based in Dar es Salaam, Tanzania. ${site.positioning}`,
    "",
    `Products comply with ${CEMENT_STANDARD}. Sales: ${site.phone} (also WhatsApp), ${site.salesEmail}. Address: ${site.address}.`,
    "",
    "## Products",
    "",
    ...products.map(
      (product) =>
        `- [${site.name} ${product.friendlyName} ${product.grade}](${site.url}/products/${product.slug}): ${product.classification}. ${product.description}`
    ),
    "",
    "## Key pages",
    "",
    ...KEY_PAGES.map((page) => `- [${page.label}](${site.url}${page.path})`),
    "",
    "## Guides and news",
    "",
    ...articles.map(
      (article) =>
        `- [${article.title}](${site.url}/news/${article.slug}): ${article.excerpt}`
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
