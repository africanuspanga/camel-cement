import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Section, Eyebrow } from "@/components/site/section";
import { ContactForm } from "@/components/forms/contact-form";
import { site } from "@/lib/site";
import { Button } from "@/components/ui/button";
import {
  ExternalLinkIcon,
  MailIcon,
  MailboxIcon,
  MapPinIcon,
  PhoneIcon,
} from "lucide-react";
import { SocialLinks } from "@/components/site/social-icons";

export const metadata: Metadata = pageMetadata({
  title: "Contact Camel Cement Tanzania",
  description:
    "Contact Camel Cement for sales, quotations, product guidance, dealer information, technical support, careers and general enquiries.",
  path: "/contact",
});

const contactCards = [
  {
    icon: PhoneIcon,
    title: "Sales and Quotations",
    lines: [
      { label: site.phone, href: site.phoneHref },
      {
        label: site.salesEmail,
        href: `mailto:${site.salesEmail}`,
      },
    ],
  },
  {
    icon: MailIcon,
    title: "General Enquiries",
    lines: [
      {
        label: site.generalEmail,
        href: `mailto:${site.generalEmail}`,
      },
    ],
  },
  {
    icon: MapPinIcon,
    title: "Head Office and Plant",
    lines: [
      { label: "Plot No. 62-64, Mbagala Industrial Area" },
      { label: "Kilwa Road, Dar es Salaam, Tanzania" },
    ],
  },
  {
    icon: MailboxIcon,
    title: "Postal Address",
    lines: [
      { label: "P.O. Box 22786" },
      { label: "Dar es Salaam, Tanzania" },
    ],
  },
];

export default function ContactPage() {
  return (
    <>
      <Section surface="deep" className="py-14 md:py-20">
        <div className="container-site">
          <Eyebrow onDark>CONTACT US</Eyebrow>
          <h1 className="mt-4 max-w-3xl text-h1 text-balance text-white">
            Let Us Build Together
          </h1>
          <p className="mt-5 max-w-2xl text-lead text-white/76">
            Contact Camel Cement for product guidance, quotations, dealer
            information, technical documents, orders and general support.
          </p>
        </div>
      </Section>

      <Section surface="canvas">
        <div className="container-site">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {contactCards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.title}
                  className="min-w-0 rounded-2xl bg-white p-6 shadow-card"
                >
                  <span className="flex size-11 items-center justify-center rounded-full bg-camel-yellow-100 text-camel-black">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h2 className="mt-4 font-bold text-concrete-950">
                    {card.title}
                  </h2>
                  <ul className="mt-2 space-y-1">
                    {card.lines.map((line) => (
                      <li key={line.label} className="text-sm">
                        {"href" in line && line.href ? (
                          // inline-block (not inline-flex) so long email
                          // addresses wrap inside the card instead of
                          // overflowing it.
                          <a
                            href={line.href}
                            className="inline-block break-words py-2 font-medium text-camel-black underline-offset-4 hover:underline"
                          >
                            {line.label}
                          </a>
                        ) : (
                          <span className="block break-words text-concrete-700">
                            {line.label}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Office map */}
          <div className="mt-12 overflow-hidden rounded-2xl border border-concrete-200 bg-white shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-concrete-200 p-6">
              <div className="min-w-0">
                <h2 className="text-h3 text-concrete-950">Find Our Office</h2>
                <p className="mt-1.5 break-words text-sm text-concrete-700">
                  {site.address}
                </p>
              </div>
              <Button
                asChild
                className="h-11 shrink-0 rounded-full bg-camel-black px-5 font-bold text-white hover:bg-concrete-800"
              >
                <a
                  href={site.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLinkIcon aria-hidden="true" />
                  Get Directions
                </a>
              </Button>
            </div>
            <iframe
              src={site.mapEmbedUrl}
              title="Map showing the Camel Cement head office and plant at Plot No. 62-64, Mbagala Industrial Area, Kilwa Road, Dar es Salaam"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[320px] w-full border-0 md:h-[420px]"
            />
          </div>

          {/* Social */}
          <div className="mt-12 rounded-2xl bg-concrete-900 p-8 text-white shadow-card md:p-10">
            <h2 className="text-h3 text-white">Follow Camel Cement</h2>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-white/76">
              Product updates, project stories and company news from our team.
            </p>
            <SocialLinks className="mt-6" />
          </div>

          <div className="mx-auto mt-12 max-w-3xl">
            <h2 className="text-h2 text-concrete-950">Send an enquiry</h2>
            <p className="mt-3 text-lead text-concrete-800">
              Complete the form and the right team will respond to your
              enquiry.
            </p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
