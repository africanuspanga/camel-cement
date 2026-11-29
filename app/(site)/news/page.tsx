import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { Section, Eyebrow } from "@/components/site/section";
import { ArticleImage } from "@/components/site/article-image";
import { SocialLinks } from "@/components/site/social-icons";
import { Button } from "@/components/ui/button";
import { articles } from "@/lib/articles";
import { cn } from "@/lib/utils";
import { ArrowRightIcon, NewspaperIcon } from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "Camel Cement News and Updates",
  description:
    "The latest news, stories, achievements, events and updates from Camel Cement, plus practical construction guidance.",
  path: "/news",
});

/**
 * Categories requested in the client's website review. Any category already
 * in use by a published article is appended so no existing story becomes
 * unreachable from the filters.
 */
const CLIENT_CATEGORIES = [
  "Company News",
  "Events & Activities",
  "Community & Impact",
  "Industry Updates",
];

const newsCategories = Array.from(
  new Set([...CLIENT_CATEGORIES, ...articles.map((article) => article.category)])
);

function formatDate(value: string): string {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const activeCategory = newsCategories.includes(category ?? "")
    ? category
    : undefined;
  const filteredArticles = activeCategory
    ? articles.filter((article) => article.category === activeCategory)
    : articles;

  // The newest story leads the page when no filter is applied.
  const featured = activeCategory ? null : filteredArticles[0];
  const rest = featured ? filteredArticles.slice(1) : filteredArticles;

  return (
    <>
      {/* Hero */}
      <Section surface="canvas" className="border-b border-concrete-200">
        <div className="container-site">
          <div className="max-w-3xl space-y-5">
            <Eyebrow>NEWS AND UPDATES</Eyebrow>
            <h1 className="text-h1 text-balance text-concrete-950">
              The Latest from Camel Cement
            </h1>
            <p className="text-lead text-concrete-800">
              Stay up to date with the latest news, stories, achievements,
              events and updates from Camel Cement. From industry developments
              and company milestones to community initiatives and events,
              discover what is happening at Camel Cement.
            </p>
          </div>
        </div>
      </Section>

      {/* Featured story */}
      {featured ? (
        <Section surface="white" className="pb-0">
          <div className="container-site">
            <p className="text-eyebrow mb-5 text-camel-black">
              Featured Story
            </p>
            <article className="group relative grid overflow-hidden rounded-2xl border border-concrete-200 bg-white shadow-card transition-all duration-[220ms] hover:border-concrete-200 hover:shadow-raised lg:grid-cols-2">
              <ArticleImage
                src={featured.image}
                className="aspect-[16/10] lg:aspect-auto lg:h-full"
                imgClassName="transition-transform duration-[220ms] group-hover:scale-[1.02]"
              />
              <div className="flex flex-col justify-center gap-4 p-7 md:p-10">
                <p className="text-eyebrow text-camel-black">
                  {featured.category}
                </p>
                <h2 className="text-h2 text-balance text-concrete-950">
                  <Link
                    href={`/news/${featured.slug}`}
                    className="after:absolute after:inset-0"
                  >
                    {featured.title}
                  </Link>
                </h2>
                <p className="text-[17px] leading-relaxed text-concrete-800">
                  {featured.excerpt}
                </p>
                <p className="text-sm font-semibold text-concrete-600">
                  {featured.readingMinutes} min read ·{" "}
                  {formatDate(featured.publishedAt)}
                </p>
                <p className="flex items-center gap-1.5 pt-1 font-bold text-camel-black">
                  Read More
                  <ArrowRightIcon
                    className="size-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </p>
              </div>
            </article>
          </div>
        </Section>
      ) : null}

      {/* Articles */}
      <Section surface="white">
        <div className="container-site space-y-8">
          {/* Category chips */}
          <div className="flex flex-wrap gap-2" aria-label="Article categories">
            <Link
              href="/news"
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-bold transition-colors",
                !activeCategory
                  ? "border-camel-black bg-camel-black text-white"
                  : "border-concrete-200 bg-white text-concrete-800 hover:border-concrete-200 hover:text-camel-black"
              )}
            >
              All articles
            </Link>
            {newsCategories.map((c) => (
              <Link
                key={c}
                href={`/news?category=${encodeURIComponent(c)}`}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm font-bold transition-colors",
                  activeCategory === c
                    ? "border-camel-black bg-camel-black text-white"
                    : "border-concrete-200 bg-white text-concrete-800 hover:border-concrete-200 hover:text-camel-black"
                )}
              >
                {c}
              </Link>
            ))}
          </div>

          {rest.length === 0 ? (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-concrete-300 bg-concrete-50 px-8 py-16 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-white text-camel-black shadow-[0_1px_2px_rgba(20,31,23,0.05)]">
                <NewspaperIcon className="size-6" aria-hidden="true" />
              </div>
              <p className="max-w-xl text-balance font-bold text-concrete-950">
                No articles have been published in this category yet. New
                updates and guidance are added regularly.
              </p>
              <Link
                href="/news"
                className="font-bold text-camel-black hover:underline"
              >
                View all articles
              </Link>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {rest.map((article) => (
                <article
                  key={article.slug}
                  className="group relative flex flex-col overflow-hidden rounded-lg border border-concrete-200 bg-white shadow-[0_1px_2px_rgba(20,31,23,0.05)] transition-all duration-[220ms] hover:-translate-y-[3px] hover:border-concrete-200 hover:shadow-card"
                >
                  <ArticleImage
                    src={article.image}
                    className="aspect-[16/10]"
                    imgClassName="transition-transform duration-[220ms] group-hover:scale-[1.025]"
                  />
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    <p className="text-eyebrow text-camel-black">
                      {article.category}
                    </p>
                    <h2 className="text-lg font-bold leading-snug text-concrete-950">
                      <Link
                        href={`/news/${article.slug}`}
                        className="after:absolute after:inset-0"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="line-clamp-3 text-sm leading-relaxed text-concrete-800">
                      {article.excerpt}
                    </p>
                    <p className="mt-auto pt-2 text-xs font-semibold text-concrete-600">
                      {article.readingMinutes} min read ·{" "}
                      {formatDate(article.publishedAt)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </Section>

      {/* Stay connected */}
      <Section surface="green">
        <div className="container-site flex flex-col items-center gap-6 text-center">
          <div className="max-w-2xl space-y-4">
            <p className="text-eyebrow text-camel-yellow-500">
              Explore Our Stories
            </p>
            <h2 className="text-h2 text-balance text-white">
              Building Stronger. Together.
            </h2>
            <p className="text-lead text-white/76">
              Stay connected with Camel Cement and discover the people,
              projects and moments that continue to shape our journey.
            </p>
          </div>
          <SocialLinks className="justify-center" />
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-camel-yellow-500 px-7 font-bold text-camel-black hover:bg-camel-yellow-600"
          >
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
