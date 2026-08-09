import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Section, SectionHeading, Eyebrow } from "@/components/site/section";
import { Button } from "@/components/ui/button";
import {
  ArrowRightIcon,
  Building2Icon,
  CompassIcon,
  FactoryIcon,
  HeartHandshakeIcon,
  LayersIcon,
  LightbulbIcon,
  MonitorSmartphoneIcon,
  ShieldCheckIcon,
  TargetIcon,
  UsersIcon,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Camel Cement | Building Tanzania Stronger",
  description:
    "Learn about Camel Cement, our Mbagala manufacturing facility, vision, mission, values and commitment to dependable cement solutions in Tanzania.",
};

const storyParagraphs = [
  "For years, Camel Cement has been part of Tanzania's construction journey, providing quality cement solutions that support the homes, businesses, communities, and infrastructure that shape our nation.",
  "Our story is one of growth, ambition, and commitment to Tanzania's construction industry. From our beginnings to becoming a trusted name in the cement market, we have continued to invest in our people, our products, and our capabilities.",
  "Today, Camel Cement continues to grow with the needs of the market, developing solutions that support the changing demands of construction while maintaining our commitment to quality and performance.",
];

const coreValues = [
  {
    icon: ShieldCheckIcon,
    title: "Quality",
    body: "We are committed to delivering products that meet the needs of our customers and support reliable construction.",
  },
  {
    icon: HeartHandshakeIcon,
    title: "Reliability",
    body: "Our customers count on us to deliver products and service they can depend on.",
  },
  {
    icon: LightbulbIcon,
    title: "Innovation",
    body: "We continue to explore better ways to serve our customers and support the future of construction.",
  },
  {
    icon: CompassIcon,
    title: "Customer Focus",
    body: "We listen, understand, and work to provide solutions that meet the needs of the people and projects we serve.",
  },
  {
    icon: UsersIcon,
    title: "Building Together",
    body: "We believe progress is stronger when we work together with our customers, dealers, partners, employees, and communities.",
  },
];

const differentiators = [
  {
    icon: LayersIcon,
    title: "A Product for Every Major Need",
    body: "Four cement grades cover rapid strength, structural performance, general building work and stabilisation-focused applications.",
  },
  {
    icon: FactoryIcon,
    title: "A Strategic Manufacturing Base",
    body: "Our Mbagala plant provides direct access to Dar es Salaam and major routes serving the national market.",
  },
  {
    icon: CompassIcon,
    title: "Modern Technology",
    body: "Our production approach is built around capable equipment, skilled teams and disciplined operations.",
  },
  {
    icon: MonitorSmartphoneIcon,
    title: "Customer Accessibility",
    body: "Our digital platform provides product information, calculation tools, dealer discovery, quotations, documents and assistance at any time.",
  },
  {
    icon: Building2Icon,
    title: "Group Strength",
    body: "Amsons Group provides a strong foundation for long-term growth, reliability and continuous investment.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <Section surface="canvas" className="border-b border-concrete-200">
        <div className="container-site">
          <div className="max-w-3xl space-y-5">
            <Eyebrow>ABOUT CAMEL CEMENT</Eyebrow>
            <h1 className="text-h1 text-balance text-concrete-950">
              Camel Cement. We Build Stronger.
            </h1>
            <p className="text-lead text-concrete-800">
              Every strong structure begins with a strong foundation. We believe
              that building is about more than bricks and concrete. It is about
              creating places where people live, work, grow, and build a better
              future.
            </p>
          </div>
        </div>
      </Section>

      {/* Company story */}
      <Section surface="white">
        <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Our Story"
              heading="Building Stronger Since the Beginning"
            />
            <div className="space-y-5 text-[16px] leading-[1.75] text-concrete-800">
              <p>
                Camel Cement is a trusted cement brand operated by Amsons
                Industries (T) Ltd, a proudly Tanzanian owned company. Our
                journey is built on a commitment to quality, reliability,
                innovation, and the people we serve.
              </p>
              {storyParagraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)}>{paragraph}</p>
              ))}
              <p className="font-bold text-concrete-950">
                Our goal is simple: to provide cement that helps people build
                with confidence.
              </p>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[24px] shadow-card">
            <Image
              src="/about-us.png"
              alt="Camel Cement team and manufacturing operations in Mbagala, Dar es Salaam"
              width={840}
              height={640}
              className="size-full object-cover"
              priority
            />
          </div>
        </div>
      </Section>

      {/* Camel Cement at a glance */}
      <section
        aria-label="Camel Cement at a glance"
        className="bg-camel-green-900 py-14 lg:py-16"
      >
        <div className="container-site">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {[
              { value: "4", label: "Specialised Cement Grades" },
              { value: "24/7", label: "Production" },
              { value: "EN 197-1", label: "Compliant Products" },
              { value: "Mbagala", label: "Strategic Manufacturing Location" },
              { value: "Nationwide", label: "Growing Distribution Reach" },
            ].map((item) => (
              <div key={item.label} className="space-y-2 text-center">
                <dt className="sr-only">{item.label}</dt>
                <dd className="text-h2 tabular-nums text-camel-yellow-500">
                  {item.value}
                </dd>
                <dd className="mx-auto h-1 w-8 rounded-full bg-white/20" />
                <dd className="text-sm font-semibold text-white/76">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Vision and mission */}
      <Section surface="wash">
        <div className="container-site grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-6 rounded-[24px] bg-camel-green-900 p-8 text-white shadow-card md:p-10">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-camel-yellow-500">
                <CompassIcon className="size-5.5" aria-hidden="true" />
              </div>
              <p className="text-eyebrow text-camel-yellow-500">Our Vision</p>
            </div>
            <p className="text-balance text-xl font-bold leading-snug md:text-2xl">
              To be the preferred manufacturer and supplier of cement that
              partners in building Tanzania, engages with its community and
              cares for all its stakeholders.
            </p>
          </div>
          <div className="flex flex-col gap-6 rounded-[24px] bg-camel-green-900 p-8 text-white shadow-card md:p-10">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-camel-yellow-500">
                <TargetIcon className="size-5.5" aria-hidden="true" />
              </div>
              <p className="text-eyebrow text-camel-yellow-500">Our Mission</p>
            </div>
            <p className="text-balance text-xl font-bold leading-snug md:text-2xl">
              To deliver innovative products that meet customer needs through
              skilled people, high operating standards and consistent
              performance that supports long-term success.
            </p>
          </div>
        </div>
      </Section>

      {/* Core values */}
      <Section surface="white">
        <div className="container-site space-y-10">
          <SectionHeading
            eyebrow="What We Stand For"
            heading="The Principles Behind Every Bag"
            align="center"
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value) => (
              <div
                key={value.title}
                className="space-y-3 rounded-[18px] border border-concrete-200 bg-white p-7 shadow-[0_1px_2px_rgba(20,31,23,0.05)] transition-all duration-[220ms] hover:-translate-y-[3px] hover:border-camel-green-200 hover:shadow-card"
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

      {/* What makes us different */}
      <Section surface="canvas">
        <div className="container-site space-y-10">
          <SectionHeading
            eyebrow="Why Camel Cement"
            heading="What Makes Us Different"
          />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {differentiators.map((item, index) => (
              <div
                key={item.title}
                className="flex flex-col gap-4 rounded-[18px] border border-concrete-200 bg-white p-7 shadow-[0_1px_2px_rgba(20,31,23,0.05)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-11 items-center justify-center rounded-xl bg-camel-green-50 text-camel-green-700">
                    <item.icon className="size-5.5" aria-hidden="true" />
                  </div>
                  <span className="text-2xl font-bold tabular-nums text-concrete-200">
                    {String(index + 1).padStart(2, "0")}
                  </span>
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

      {/* Closing CTA */}
      <Section surface="deep">
        <div className="container-site flex flex-col items-center gap-6 text-center">
          <SectionHeading
            onDark
            heading="Building Stronger. Together."
            body="Discover quality cement solutions designed to help you build with confidence."
            align="center"
          />
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-camel-yellow-500 px-7 font-bold text-camel-black hover:bg-camel-yellow-600"
          >
            <Link href="/products">
              Explore Our Products
              <ArrowRightIcon aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Section>
    </>
  );
}
