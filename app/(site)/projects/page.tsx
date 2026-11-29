import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { Section, SectionHeading, Eyebrow } from "@/components/site/section";
import { ComingSoonImage } from "@/components/site/coming-soon-image";
import { Button } from "@/components/ui/button";
import { createPublicClient } from "@/lib/supabase/public";
import {
  ArrowRightIcon,
  Building2Icon,
  HomeIcon,
  MapPinIcon,
  RouteIcon,
} from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "Our Projects | Camel Cement",
  description:
    "From homes and businesses to major developments and infrastructure, Camel Cement supports construction projects that help shape communities.",
  path: "/projects",
});

// Prerendered and served from the CDN; admin edits refresh it immediately
// (lib/admin/revalidate.ts). The 5-minute window is only a safety net.
export const revalidate = 300;

const applicationCategories = [
  {
    icon: HomeIcon,
    title: "Residential",
    body: "Supporting the construction of homes, apartments, and residential communities.",
    strapline: "Build a place to call home.",
  },
  {
    icon: Building2Icon,
    title: "Commercial",
    body: "Helping build offices, shops, factories, and commercial spaces where businesses grow.",
    strapline: "Build spaces for opportunity.",
  },
  {
    icon: RouteIcon,
    title: "Infrastructure",
    body: "Supporting the roads, public facilities, and essential structures that connect and strengthen communities.",
    strapline: "Build the foundations of progress.",
  },
];

interface PublishedProject {
  id: string | number;
  name?: string | null;
  location?: string | null;
  category?: string | null;
  completion_year?: string | number | null;
  product_used?: string | null;
  result_summary?: string | null;
}

async function getPublishedProjects(): Promise<PublishedProject[]> {
  const supabase = createPublicClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("published", true);
  if (error || !data) return [];
  return data as PublishedProject[];
}

export default async function ProjectsPage() {
  const publishedProjects = await getPublishedProjects();

  return (
    <>
      {/* Hero */}
      <Section surface="canvas" className="border-b border-concrete-200">
        <div className="container-site">
          <div className="max-w-3xl space-y-5">
            <Eyebrow>OUR PROJECTS</Eyebrow>
            <h1 className="text-h1 text-balance text-concrete-950">
              Building the Places That Move Us Forward
            </h1>
            <p className="text-lead text-concrete-800">
              Every project tells a story. From homes and businesses to major
              developments and infrastructure, Camel Cement supports
              construction projects that help shape communities and create a
              stronger future.
            </p>
          </div>
        </div>
      </Section>

      {/* Published case studies (from the dashboard, when available) */}
      {publishedProjects.length > 0 ? (
        <Section surface="white">
          <div className="container-site space-y-10">
            <SectionHeading
              eyebrow="Case Studies"
              heading="Recent Projects Supported by Camel Cement"
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {publishedProjects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col overflow-hidden rounded-lg border border-concrete-200 bg-white shadow-[0_1px_2px_rgba(20,31,23,0.05)]"
                >
                  <ComingSoonImage
                    label="Project photography coming soon"
                    className="aspect-[16/9] rounded-none border-0"
                  />
                  <div className="flex flex-1 flex-col gap-3 p-6">
                    {project.category ? (
                      <p className="text-eyebrow text-camel-black">
                        {project.category}
                      </p>
                    ) : null}
                    <h3 className="text-lg font-bold text-concrete-950">
                      {project.name ?? "Camel Cement project"}
                    </h3>
                    {project.result_summary ? (
                      <p className="text-sm leading-relaxed text-concrete-800">
                        {project.result_summary}
                      </p>
                    ) : null}
                    <p className="mt-auto flex items-center gap-2 pt-2 text-xs font-semibold text-concrete-600">
                      <MapPinIcon
                        className="size-3.5 text-camel-black"
                        aria-hidden="true"
                      />
                      {[project.location, project.completion_year]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Section>
      ) : null}

      {/* Application categories */}
      <Section surface={publishedProjects.length > 0 ? "canvas" : "white"}>
        <div className="container-site space-y-10">
          <SectionHeading
            eyebrow="Built for Every Kind of Project"
            heading="Our Cement Supports a Wide Range of Construction Needs"
            body="From everyday building to large scale developments, our products are designed for projects of every size."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {applicationCategories.map((category) => (
              <div
                key={category.title}
                className="flex flex-col overflow-hidden rounded-lg border border-concrete-200 bg-white shadow-[0_1px_2px_rgba(20,31,23,0.05)] transition-all duration-[220ms] hover:-translate-y-[3px] hover:border-concrete-200 hover:shadow-card"
              >
                <ComingSoonImage
                  label="Application photography coming soon"
                  className="aspect-[16/9] rounded-none border-0"
                />
                <div className="flex flex-1 flex-col gap-3 p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-lg bg-camel-green-50 text-camel-green-700">
                      <category.icon className="size-5" aria-hidden="true" />
                    </div>
                    <h3 className="text-lg font-bold text-concrete-950">
                      {category.title}
                    </h3>
                  </div>
                  <p className="text-[15px] leading-relaxed text-concrete-800">
                    {category.body}
                  </p>
                  <p className="mt-auto pt-2 font-bold text-camel-black">
                    {category.strapline}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section surface="green">
        <div className="container-site flex flex-col items-center gap-6 text-center">
          <SectionHeading
            onDark
            heading="Have a Project to Build?"
            body="Discover quality cement solutions designed to support your next project. Share the location, construction type, expected quantities and timeline and our team will help you take the next step."
            align="center"
          />
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-camel-yellow-500 px-7 font-bold text-camel-black hover:bg-camel-yellow-600"
          >
            <Link href="/contact">
              Discuss Your Project
              <ArrowRightIcon aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
