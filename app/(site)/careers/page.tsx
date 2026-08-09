import type { Metadata } from "next";
import Link from "next/link";
import { Section, SectionHeading, Eyebrow } from "@/components/site/section";
import { TalentForm } from "@/components/forms/talent-form";
import { Badge } from "@/components/ui/badge";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import {
  AwardIcon,
  BriefcaseIcon,
  CalendarIcon,
  GraduationCapIcon,
  HandshakeIcon,
  HardHatIcon,
  HeartHandshakeIcon,
  LeafIcon,
  LightbulbIcon,
  MapPinIcon,
  QuoteIcon,
  ScaleIcon,
  ShieldCheckIcon,
  TrendingUpIcon,
  UsersIcon,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Careers at Camel Cement Tanzania",
  description:
    "Explore career opportunities at Camel Cement and apply to join a team committed to safety, quality, teamwork, innovation and building Tanzania.",
};

const whyWorkWithUs = [
  {
    icon: TrendingUpIcon,
    title: "Career Growth",
    body: "Opportunities to develop your skills and progress professionally.",
  },
  {
    icon: GraduationCapIcon,
    title: "Learning & Development",
    body: "Continuous learning and training to support your growth.",
  },
  {
    icon: ShieldCheckIcon,
    title: "A Safe & Supportive Workplace",
    body: "An environment built on respect, teamwork, and wellbeing.",
  },
  {
    icon: AwardIcon,
    title: "Competitive Benefits",
    body: "Remuneration and benefits designed to support our employees.",
  },
  {
    icon: UsersIcon,
    title: "A Culture of Collaboration",
    body: "Work alongside talented people and contribute to meaningful projects.",
  },
  {
    icon: HardHatIcon,
    title: "A Chance to Make an Impact",
    body: "Be part of the work contributing to Tanzania's growth and development.",
  },
];

/** "Life at Camel Cement" values, from the client's website review. */
const cultureValues = [
  {
    icon: ScaleIcon,
    title: "Integrity",
    body: "We do the right thing and build trust through honesty and accountability.",
  },
  {
    icon: HandshakeIcon,
    title: "Teamwork",
    body: "We achieve more when we work together.",
  },
  {
    icon: AwardIcon,
    title: "Excellence",
    body: "We strive to deliver our best in everything we do.",
  },
  {
    icon: LightbulbIcon,
    title: "Innovation",
    body: "We welcome new ideas and continuously look for better ways to grow.",
  },
  {
    icon: HeartHandshakeIcon,
    title: "Customer Focus",
    body: "We put our customers at the heart of what we do.",
  },
  {
    icon: LeafIcon,
    title: "Sustainability",
    body: "We are committed to building a stronger future for our business, communities, and environment.",
  },
];

/**
 * Placeholder employee voices supplied in the review document. Names and job
 * titles are still to be confirmed by the client before launch.
 */
const employeeVoices = [
  "Working at Camel Cement has given me the opportunity to grow professionally while being part of a team that is making a real contribution to Tanzania's development.",
  "What I value most is the opportunity to learn, work with different people, and contribute to meaningful projects.",
  "Every day brings a new opportunity to learn something, solve a problem, and make a difference.",
];

interface Vacancy {
  id: string | number;
  slug?: string | null;
  title?: string | null;
  department?: string | null;
  location?: string | null;
  employment_type?: string | null;
  posted_at?: string | null;
  closes_at?: string | null;
  description_md?: string | null;
}

/** Plain-text excerpt from the markdown description for the vacancy card. */
function excerpt(markdown?: string | null, maxLength = 180): string | null {
  if (!markdown) return null;
  const text = markdown
    .replace(/^#+\s+/gm, "")
    .replace(/[*_`>#-]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return null;
  return text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text;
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

async function getVacancies(): Promise<Vacancy[]> {
  const supabase = await createClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("vacancies")
    .select("*")
    .eq("published", true);
  if (error || !data) return [];
  return data as Vacancy[];
}

export default async function CareersPage() {
  const vacancies = await getVacancies();

  return (
    <>
      {/* Hero */}
      <Section surface="canvas" className="border-b border-concrete-200">
        <div className="container-site">
          <div className="max-w-3xl space-y-5">
            <Eyebrow>CAREERS</Eyebrow>
            <h1 className="text-h1 text-balance text-concrete-950">
              Build Your Future with Us
            </h1>
            <p className="text-lead text-concrete-800">
              At Camel Cement, our people are at the heart of everything we do.
              As a proud brand of Amsons Industries (T) Ltd, we are committed to
              creating opportunities for talented individuals to grow, learn,
              innovate, and make a meaningful impact.
            </p>
            <p className="text-[17px] leading-[1.75] text-concrete-800">
              Whether you are an experienced professional, a recent graduate, or
              looking to begin your career through an internship, Camel Cement
              offers an environment where people are encouraged to develop their
              skills, work together, and achieve their potential.
            </p>
            <p className="font-bold text-camel-green-700">
              Build your career. Build Tanzania. Build with Camel Cement.
            </p>
          </div>
        </div>
      </Section>

      {/* Why work with us */}
      <Section surface="white">
        <div className="container-site space-y-10">
          <SectionHeading
            eyebrow="Why Join Camel Cement?"
            heading="When Our People Grow, We Grow With Them"
            align="center"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {whyWorkWithUs.map((item) => (
              <div
                key={item.title}
                className="space-y-3 rounded-[18px] border border-concrete-200 bg-white p-7 shadow-[0_1px_2px_rgba(20,31,23,0.05)] transition-all duration-[220ms] hover:-translate-y-[3px] hover:border-camel-green-200 hover:shadow-card"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-camel-green-50 text-camel-green-700">
                  <item.icon className="size-5.5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-concrete-950">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-concrete-800">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Life at Camel Cement */}
      <Section surface="canvas">
        <div className="container-site space-y-10">
          <SectionHeading
            eyebrow="Life at Camel Cement"
            heading="The Values That Guide How We Work"
            body="Our culture is built on the values that guide how we work and grow together. Every employee has a role to play. We value collaboration, celebrate achievements, encourage new ideas, and create opportunities for people to grow."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cultureValues.map((value) => (
              <div
                key={value.title}
                className="space-y-3 rounded-[18px] border border-concrete-200 bg-white p-7 shadow-[0_1px_2px_rgba(20,31,23,0.05)]"
              >
                <div className="flex size-11 items-center justify-center rounded-xl bg-camel-green-50 text-camel-green-700">
                  <value.icon className="size-5.5" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-bold text-concrete-950">
                  {value.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-concrete-800">
                  {value.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Vacancies */}
      <Section surface="canvas">
        <div className="container-site space-y-10">
          <SectionHeading
            eyebrow="Open Positions"
            heading="Current Vacancies"
            body="Published opportunities appear here with their department, location, employment type and closing date."
          />
          {vacancies.length === 0 ? (
            <div className="flex flex-col items-center gap-4 rounded-[24px] border border-dashed border-concrete-300 bg-white px-8 py-16 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-camel-green-50 text-camel-green-700">
                <BriefcaseIcon className="size-6" aria-hidden="true" />
              </div>
              <p className="max-w-xl text-balance font-bold text-concrete-950">
                There are no open positions matching the current filters. Join
                our talent community or check again for future opportunities.
              </p>
              <a
                href="#talent-community"
                className="font-bold text-camel-green-700 hover:underline"
              >
                Join the talent community below
              </a>
            </div>
          ) : (
            <ul className="grid gap-5 md:grid-cols-2">
              {vacancies.map((vacancy) => {
                const posted = formatDate(vacancy.posted_at);
                const closing = formatDate(vacancy.closes_at);
                const summary = excerpt(vacancy.description_md);
                const href = vacancy.slug ? `/careers/${vacancy.slug}` : null;
                return (
                  <li
                    key={vacancy.id}
                    className="flex flex-col gap-4 rounded-[18px] border border-concrete-200 bg-white p-7 shadow-[0_1px_2px_rgba(20,31,23,0.05)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-concrete-950">
                        {vacancy.title ?? "Open position"}
                      </h3>
                      {vacancy.employment_type ? (
                        <Badge className="h-6 border-camel-green-200 bg-camel-green-50 px-2.5 font-bold text-camel-green-800">
                          {vacancy.employment_type}
                        </Badge>
                      ) : null}
                    </div>
                    <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm font-semibold text-concrete-600">
                      {vacancy.department ? (
                        <span className="flex items-center gap-1.5">
                          <BriefcaseIcon
                            className="size-4 text-camel-green-700"
                            aria-hidden="true"
                          />
                          {vacancy.department}
                        </span>
                      ) : null}
                      {vacancy.location ? (
                        <span className="flex items-center gap-1.5">
                          <MapPinIcon
                            className="size-4 text-camel-green-700"
                            aria-hidden="true"
                          />
                          {vacancy.location}
                        </span>
                      ) : null}
                    </div>
                    {summary ? (
                      <p className="text-sm leading-relaxed text-concrete-800">
                        {summary}
                      </p>
                    ) : null}
                    {posted || closing ? (
                      <p className="mt-auto flex items-center gap-1.5 border-t border-concrete-100 pt-4 text-xs font-semibold text-concrete-600">
                        <CalendarIcon
                          className="size-3.5 text-camel-green-700"
                          aria-hidden="true"
                        />
                        {[
                          posted ? `Posted ${posted}` : null,
                          closing ? `Closes ${closing}` : null,
                        ]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    ) : null}
                    {href ? (
                      <div className="flex flex-wrap gap-3 pt-1">
                        <Link
                          href={href}
                          className="inline-flex h-11 items-center rounded-full border border-concrete-300 px-5 text-sm font-bold text-concrete-800 transition-colors hover:border-camel-green-600 hover:text-camel-green-700"
                        >
                          View role
                        </Link>
                        <Link
                          href={`${href}#apply`}
                          className="inline-flex h-11 items-center rounded-full bg-camel-green-700 px-5 text-sm font-bold text-white transition-colors hover:bg-camel-green-800"
                        >
                          Apply now
                        </Link>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </Section>

      {/* Graduate and internship */}
      <Section surface="deep">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading
            onDark
            eyebrow="Start Your Career with Us"
            heading="Graduate & Internship Opportunities"
            body="We believe in investing in the next generation of talent. Our graduate and internship opportunities give young professionals and students practical experience, valuable skills, and the chance to learn from experienced professionals."
          />
          <div className="space-y-5">
            <p className="text-[17px] leading-relaxed text-white/76">
              Whether you are taking your first step into the working world or
              looking to gain industry experience, your journey can start here.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="h-12 rounded-full bg-camel-yellow-500 px-6 font-bold text-camel-black hover:bg-camel-yellow-600"
              >
                <a href="#talent-community">Explore Graduate Opportunities</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-full border-white/40 bg-transparent px-6 font-bold text-white hover:bg-white/10 hover:text-white"
              >
                <a href="#talent-community">Explore Internships</a>
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* Employee voices */}
      <Section surface="white">
        <div className="container-site space-y-10">
          <SectionHeading
            eyebrow="Meet the People Behind Camel Cement"
            heading="Our People. Our Stories."
            body="Behind every product, project, and achievement are the people who make it possible."
            align="center"
          />
          <div className="grid gap-5 md:grid-cols-3">
            {employeeVoices.map((quote) => (
              <figure
                key={quote.slice(0, 32)}
                className="flex h-full flex-col gap-4 rounded-[18px] border border-concrete-200 bg-white p-7 shadow-[0_1px_2px_rgba(20,31,23,0.05)]"
              >
                <QuoteIcon
                  className="size-7 text-camel-yellow-500"
                  aria-hidden="true"
                />
                <blockquote className="text-[15px] leading-relaxed text-concrete-800">
                  {quote}
                </blockquote>
                <figcaption className="mt-auto border-t border-concrete-100 pt-4 text-sm font-semibold text-concrete-600">
                  Camel Cement team member
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Section>

      {/* Equal opportunity */}
      <Section surface="canvas">
        <div className="container-site max-w-3xl space-y-4">
          <Eyebrow>Equal Opportunity</Eyebrow>
          <h2 className="text-h2 text-balance text-concrete-950">
            Recruited and Promoted on Merit
          </h2>
          <p className="text-[17px] leading-[1.75] text-concrete-800">
            Camel Cement, a proud brand of Amsons Industries (T) Ltd, is
            committed to providing equal employment opportunities. We recruit,
            develop, and promote employees based on merit, qualifications,
            skills, experience, and performance.
          </p>
          <p className="text-[17px] leading-[1.75] text-concrete-800">
            We are committed to maintaining a workplace where everyone is
            treated with dignity, fairness, and respect, and where
            discrimination and harassment are not tolerated. We believe that
            different perspectives and experiences strengthen our teams,
            inspire innovation, and help us better serve our customers and
            communities.
          </p>
        </div>
      </Section>

      {/* Talent community */}
      <Section surface="wash" id="talent-community">
        <div className="container-site grid items-start gap-10 lg:grid-cols-2 lg:gap-14">
          <SectionHeading
            eyebrow="Talent Community"
            heading="Stay Connected to Future Opportunities"
            body="Submit your professional profile and areas of interest. The recruitment team can review it when a relevant opportunity becomes available."
          />
          <TalentForm />
        </div>
      </Section>
    </>
  );
}
