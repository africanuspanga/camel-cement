import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";
import { MapPinIcon, MailIcon, PhoneIcon } from "lucide-react";
import { SocialLinks } from "@/components/site/social-icons";

const footerColumns = [
  {
    title: "Explore",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Products", href: "/products" },
      { label: "Quality Assurance", href: "/quality" },
      { label: "Sustainability and CSR", href: "/sustainability" },
      { label: "Projects", href: "/projects" },
      { label: "News and Insights", href: "/news" },
    ],
  },
  {
    title: "Customer Support",
    links: [
      { label: "My Account", href: "/account" },
      { label: "Cement Calculator", href: "/calculator" },
      { label: "Find a Dealer", href: "/dealers" },
      { label: "Request a Quote", href: "/request-quote" },
      { label: "Resources and Downloads", href: "/resources" },
      { label: "Frequently Asked Questions", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Careers", href: "/careers" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Cookie Preferences", href: "/privacy#cookies" },
      { label: "Amsons Group", href: site.groupUrl },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t-4 border-camel-green-500 bg-camel-black text-white">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5 lg:gap-8 lg:py-20">
        <div className="space-y-4 lg:col-span-2 lg:pr-10">
          <Image
            src="/logo.png"
            alt="Camel Cement, a member of Amsons Group"
            width={260}
            height={76}
            className="h-16 w-auto rounded-lg bg-white p-2 lg:h-20"
          />
          <p className="text-h3 text-white">{site.tagline}</p>
          <p className="max-w-sm text-[15px] leading-relaxed text-white/76">
            Reliable cement solutions for homes, businesses and infrastructure
            across Tanzania.
          </p>
          <p className="text-label text-camel-yellow-500">
            {site.brandRelationship}
          </p>
          <SocialLinks variant="icon" className="pt-1" />
        </div>

        {footerColumns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className="text-label mb-4 uppercase tracking-wider text-white/60">
              {column.title}
            </h2>
            {/* Padding instead of list spacing: same 31px rhythm as before,
                but the whole row is tappable (was a 21px target). */}
            <ul>
              {column.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="inline-block py-[5px] text-[15px] text-white/85 transition-colors hover:text-camel-yellow-500"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="container-site border-t border-white/10 py-8">
        <div className="grid gap-6 text-[15px] text-white/76 sm:grid-cols-3">
          <p className="flex items-start gap-2.5">
            <MapPinIcon
              className="mt-0.5 size-4 shrink-0 text-camel-yellow-500"
              aria-hidden="true"
            />
            Mbagala Industrial Area, Kilwa Road
            <br />
            P.O. Box 22786, Dar es Salaam, Tanzania
          </p>
          <a
            href={site.phoneHref}
            className="flex items-center gap-2.5 transition-colors hover:text-camel-yellow-500"
          >
            <PhoneIcon
              className="size-4 shrink-0 text-camel-yellow-500"
              aria-hidden="true"
            />
            <span className="tabular-nums">{site.phone}</span>
          </a>
          <a
            href={`mailto:${site.salesEmail}`}
            className="flex items-center gap-2.5 break-all transition-colors hover:text-camel-yellow-500"
          >
            <MailIcon
              className="size-4 shrink-0 text-camel-yellow-500"
              aria-hidden="true"
            />
            {site.salesEmail}
          </a>
        </div>
      </div>

      <div className="bg-camel-black-deep">
        <div className="container-site flex flex-col items-center justify-between gap-2 py-5 text-[13px] text-white/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} Camel Cement. A member of Amsons
            Group. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-camel-yellow-500">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-camel-yellow-500">
              Terms
            </Link>
            <Link href="/faq" className="hover:text-camel-yellow-500">
              FAQ
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
