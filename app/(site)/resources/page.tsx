import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { Section, SectionHeading, Eyebrow } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { getProduct } from "@/lib/products";
import { formatFileSize } from "@/lib/resources";
import { createPublicClient } from "@/lib/supabase/public";
import { cn } from "@/lib/utils";
import {
  ArrowRightIcon,
  BookOpenIcon,
  CalculatorIcon,
  CircleHelpIcon,
  DownloadIcon,
  FileStackIcon,
  LayersIcon,
  MapPinIcon,
  FileArchiveIcon,
  FileIcon,
  FileSpreadsheetIcon,
  FileTextIcon,
  FolderOpenIcon,
  ImageIcon,
  SearchIcon,
} from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "Camel Cement Technical Resources and Downloads",
  description:
    "Download Camel Cement brochures, technical datasheets, certificates, safety guidance, construction guides and company documents.",
  path: "/resources",
});

const resourceCategories = [
  "Product brochures",
  "Technical datasheets",
  "Certificates",
  "Safety and handling",
  "Construction guides",
  "Company documents",
  "Sustainability and CSR reports",
  "Media resources",
];

/** The six-tile resource hub requested in the client's website review. */
const hubTiles = [
  {
    icon: CalculatorIcon,
    title: "Material Calculator",
    body: "Estimate the cement and materials you may need for your project.",
    cta: "Calculate Materials",
    href: "/calculator",
  },
  {
    icon: LayersIcon,
    title: "Product Information",
    body: "Explore our cement grades and learn more about their applications and performance.",
    cta: "Explore Products",
    href: "/products",
  },
  {
    icon: FileStackIcon,
    title: "Technical Documents",
    body: "Access product information, technical data, and other useful documents.",
    cta: "View Documents",
    href: "#library",
  },
  {
    icon: BookOpenIcon,
    title: "Building Guides",
    body: "Explore helpful information and practical guidance for different construction needs.",
    cta: "Explore Guides",
    href: "/news",
  },
  {
    icon: CircleHelpIcon,
    title: "Frequently Asked Questions",
    body: "Find answers to common questions about our products, applications, ordering, and more.",
    cta: "View FAQs",
    href: "/faq",
  },
  {
    icon: MapPinIcon,
    title: "Find a Dealer",
    body: "Looking for Camel Cement near you? Find a dealer in your area.",
    cta: "Find a Dealer",
    href: "/dealers",
  },
];

interface ResourceRow {
  id: string | number;
  title?: string | null;
  category?: string | null;
  product_slug?: string | null;
  language?: string | null;
  file_type?: string | null;
  file_size_kb?: number | null;
  file_url?: string | null;
  published_at?: string | null;
  version?: string | null;
  description?: string | null;
}

function fileTypeIcon(fileType?: string | null) {
  const ext = (fileType ?? "").toLowerCase().replace(".", "");
  if (["xls", "xlsx", "csv"].includes(ext)) return FileSpreadsheetIcon;
  if (["png", "jpg", "jpeg", "webp", "svg"].includes(ext)) return ImageIcon;
  if (["zip", "rar"].includes(ext)) return FileArchiveIcon;
  if (["pdf", "doc", "docx", "txt"].includes(ext)) return FileTextIcon;
  return FileIcon;
}

function formatDate(value?: string | null): string | null {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

async function getResources(): Promise<ResourceRow[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("resources")
    .select("*")
    .order("published_at", { ascending: false });
  if (error || !data) return [];
  return data as ResourceRow[];
}

export default async function ResourcesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const { category, q } = await searchParams;
  const allResources = await getResources();

  const query = (q ?? "").trim().toLowerCase();
  const resources = allResources.filter((resource) => {
    if (category && resource.category !== category) return false;
    if (query) {
      const haystack = [
        resource.title,
        resource.category,
        resource.product_slug,
        resource.description,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });

  const chipHref = (c?: string) => {
    const params = new URLSearchParams();
    if (c) params.set("category", c);
    if (q) params.set("q", q);
    const qs = params.toString();
    return qs ? `/resources?${qs}` : "/resources";
  };

  return (
    <>
      {/* Hero */}
      <Section surface="canvas" className="border-b border-concrete-200">
        <div className="container-site">
          <div className="max-w-3xl space-y-5">
            <Eyebrow>RESOURCES</Eyebrow>
            <h1 className="text-h1 text-balance text-concrete-950">
              Everything You Need to Build with Confidence
            </h1>
            <p className="text-lead text-concrete-800">
              Whether you are planning a project, choosing the right cement, or
              looking for technical information, our resources are here to
              help. Explore useful tools, guides, and information to support
              your construction journey.
            </p>
          </div>
        </div>
      </Section>

      {/* Resource hub */}
      <Section surface="white">
        <div className="container-site space-y-10">
          <SectionHeading
            eyebrow="Where to Start"
            heading="Find the Right Information for Your Project"
            align="center"
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {hubTiles.map((tile) => (
              <Link
                key={tile.title}
                href={tile.href}
                className="group flex flex-col gap-3 rounded-lg border border-concrete-200 bg-white p-7 shadow-[0_1px_2px_rgba(20,31,23,0.05)] transition-all duration-[220ms] hover:-translate-y-[3px] hover:border-concrete-200 hover:shadow-card"
              >
                <div className="flex size-11 items-center justify-center rounded-lg bg-camel-green-50 text-camel-green-700">
                  <tile.icon className="size-5.5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-concrete-950">
                  {tile.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-concrete-800">
                  {tile.body}
                </p>
                <p className="mt-auto flex items-center gap-1.5 pt-2 text-sm font-bold text-camel-black">
                  {tile.cta}
                  <ArrowRightIcon
                    className="size-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </p>
              </Link>
            ))}
          </div>
        </div>
      </Section>

      {/* Library */}
      <Section surface="canvas" id="library" className="scroll-mt-24">
        <div className="container-site space-y-8">
          {/* Search */}
          <form action="/resources" method="get" className="max-w-2xl">
            {category ? (
              <input type="hidden" name="category" value={category} />
            ) : null}
            <label htmlFor="resource-search" className="sr-only">
              Search the resource library
            </label>
            <div className="relative">
              <SearchIcon
                className="pointer-events-none absolute left-4 top-1/2 size-4.5 -translate-y-1/2 text-concrete-400"
                aria-hidden="true"
              />
              <Input
                id="resource-search"
                type="search"
                name="q"
                defaultValue={q ?? ""}
                placeholder="Search products, documents, standards or construction topics"
                className="h-12 rounded-full border-concrete-200 pl-11 pr-4"
              />
            </div>
          </form>

          {/* Category chips */}
          <div className="flex flex-wrap gap-2" aria-label="Resource categories">
            <Link
              href={chipHref()}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-bold transition-colors",
                !category
                  ? "border-camel-black bg-camel-black text-white"
                  : "border-concrete-200 bg-white text-concrete-800 hover:border-concrete-200 hover:text-camel-black"
              )}
            >
              All resources
            </Link>
            {resourceCategories.map((c) => (
              <Link
                key={c}
                href={chipHref(c)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-bold transition-colors",
                  category === c
                    ? "border-camel-black bg-camel-black text-white"
                    : "border-concrete-200 bg-white text-concrete-800 hover:border-concrete-200 hover:text-camel-black"
                )}
              >
                {c}
              </Link>
            ))}
          </div>

          {/* Results */}
          {resources.length === 0 ? (
            <div className="flex flex-col items-center gap-5 rounded-2xl border border-dashed border-concrete-300 bg-concrete-50 px-8 py-16 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-white text-camel-black shadow-[0_1px_2px_rgba(20,31,23,0.05)]">
                <FolderOpenIcon className="size-6" aria-hidden="true" />
              </div>
              <p className="max-w-xl text-balance text-lg font-bold text-concrete-950">
                Approved documents will appear here as they are published. Need
                something now? Contact our technical team.
              </p>
              <Button
                asChild
                className="h-12 rounded-full bg-camel-black px-6 font-bold text-white hover:bg-concrete-800"
              >
                <Link href="/contact">
                  Contact the Technical Team
                  <ArrowRightIcon aria-hidden="true" />
                </Link>
              </Button>
            </div>
          ) : (
            <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {resources.map((resource) => {
                const Icon = fileTypeIcon(resource.file_type);
                const publishedDate = formatDate(resource.published_at);
                return (
                  <li
                    key={resource.id}
                    className="flex flex-col gap-4 rounded-lg border border-concrete-200 bg-white p-6 shadow-[0_1px_2px_rgba(20,31,23,0.05)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex size-11 items-center justify-center rounded-lg bg-camel-green-50 text-camel-green-700">
                        <Icon className="size-5.5" aria-hidden="true" />
                      </div>
                      {resource.category ? (
                        <Badge
                          variant="outline"
                          className="h-6 border-concrete-200 px-2.5 font-semibold text-concrete-600"
                        >
                          {resource.category}
                        </Badge>
                      ) : null}
                    </div>
                    <div className="space-y-1.5">
                      <h3 className="font-bold text-concrete-950">
                        {resource.title ?? "Untitled document"}
                      </h3>
                      {resource.description ? (
                        <p className="text-sm leading-relaxed text-concrete-600">
                          {resource.description}
                        </p>
                      ) : null}
                    </div>
                    <p className="text-xs font-semibold text-concrete-600">
                      {[
                        resource.product_slug
                          ? getProduct(resource.product_slug)?.friendlyName ??
                            resource.product_slug
                          : null,
                        resource.file_type?.toUpperCase(),
                        typeof resource.file_size_kb === "number"
                          ? formatFileSize(resource.file_size_kb)
                          : null,
                        publishedDate,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                    <div className="mt-auto pt-1">
                      {resource.file_url ? (
                        <Button
                          asChild
                          size="sm"
                          className="h-10 rounded-full bg-camel-black px-5 font-bold text-white hover:bg-concrete-800"
                        >
                          <a
                            href={`/api/resources/${resource.id}/download`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <DownloadIcon aria-hidden="true" />
                            Download
                          </a>
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          disabled
                          className="h-10 rounded-full px-5 font-bold"
                        >
                          <DownloadIcon aria-hidden="true" />
                          Download
                        </Button>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </Section>

      {/* CTA */}
      <Section surface="green">
        <div className="container-site flex flex-col items-center gap-6 text-center">
          <SectionHeading
            onDark
            heading="Need More Help?"
            body="Can't find what you are looking for? Our team is here to help you find the right information and support your project."
            align="center"
          />
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-camel-yellow-500 px-7 font-bold text-camel-black hover:bg-camel-yellow-600"
          >
            <Link href="/contact">
              Contact Our Technical Team
              <ArrowRightIcon aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
