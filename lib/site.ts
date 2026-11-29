export const site = {
  name: "Camel Cement",
  /**
   * Canonical production origin (https + www; camelcement.com 308-redirects
   * here). Every canonical, sitemap, robots and structured-data URL is built
   * from this, so search engines only ever see one host.
   */
  url: "https://www.camelcement.com",
  tagline: "We Build Stronger",
  group: "Amsons Group",
  groupUrl: "https://amsonsgroup.net",
  legalEntity: "Amsons Industries (T) Ltd",
  brandRelationship: "A member of Amsons Group",
  positioning: "Building Stronger. Together.",
  phone: "+255 788 826 188",
  phoneHref: "tel:+255788826188",
  /** International format without "+" or spaces, for wa.me links. */
  whatsappNumber: "255788826188",
  salesEmail: "sales.cement@amsonsgroup.net",
  generalEmail: "info@amsonsgroup.net",
  postal: "P.O. Box 22786, Dar es Salaam, Tanzania",
  address:
    "Plot No. 62-64, Mbagala Industrial Area, Kilwa Road, Dar es Salaam, Tanzania",
  announcement: "Building Stronger. Together. A member of Amsons Group.",
  utilityBar:
    "ISO 9001:2015 Certified | Specialised Cement Grades | Sales: +255 788 826 188",
  /** Keyless Google Maps embed for the Mbagala head office and plant. */
  mapEmbedUrl:
    "https://www.google.com/maps?q=Plot+62-64+Mbagala+Industrial+Area+Kilwa+Road+Dar+es+Salaam+Tanzania&output=embed",
  /** Client-supplied share link used for the "Get directions" action. */
  mapDirectionsUrl: "https://share.google/5numcHC2KHaGWIkG9",
  instagram: "https://www.instagram.com/camel_cement/",
  instagramHandle: "@camel_cement",
  facebook: "https://www.facebook.com/p/Camel-Cement-61580768777414/",
  facebookHandle: "Camel Cement",
  tiktok: "https://www.tiktok.com/@officialcamelcement",
  tiktokHandle: "@officialcamelcement",
} as const;

/**
 * Revision date shown on the Privacy Policy and Terms of Use. Update this
 * whenever the legal wording on either page changes.
 */
export const LEGAL_LAST_UPDATED = "9 August 2026";

export interface NavLink {
  label: string;
  href: string;
}

export const mainNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Calculator", href: "/calculator" },
  { label: "Quality", href: "/quality" },
  { label: "Projects", href: "/projects" },
  { label: "Resources", href: "/resources" },
  { label: "News", href: "/news" },
  { label: "Careers", href: "/careers" },
];

export const fullNav: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Cement Calculator", href: "/calculator" },
  { label: "Quality", href: "/quality" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Projects", href: "/projects" },
  { label: "Resources", href: "/resources" },
  { label: "News", href: "/news" },
  { label: "Media Gallery", href: "/gallery" },
  { label: "Cart", href: "/cart" },
  { label: "My Account", href: "/account" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export type SocialId = "instagram" | "facebook" | "tiktok";

export interface SocialLink {
  id: SocialId;
  label: string;
  handle: string;
  href: string;
}

export const socialLinks: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    handle: site.instagramHandle,
    href: site.instagram,
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: site.facebookHandle,
    href: site.facebook,
  },
  {
    id: "tiktok",
    label: "TikTok",
    handle: site.tiktokHandle,
    href: site.tiktok,
  },
];

export const groupLogos = [
  { src: "/logos/camel-concrete-logo.png", alt: "Camel Concrete" },
  { src: "/logos/camel-oil-logo.png", alt: "Camel Oil" },
  { src: "/logos/cam-gas-logo.png", alt: "Cam Gas" },
  { src: "/logos/camel-flour-logo.png", alt: "Camel Flour" },
  { src: "/logos/camel-lubricants-logo.png", alt: "Camel Lubricants" },
  { src: "/logos/camel-packaging-logo.png", alt: "Camel Packaging" },
  { src: "/logos/kalahari-petroleum-logo.png", alt: "Kalahari Petroleum" },
  { src: "/logos/mbeya-cement-logo.png", alt: "Mbeya Cement" },
  { src: "/logos/bamburi-cement-logo.png", alt: "Bamburi Cement" },
];

export const regions = [
  "Arusha",
  "Dar es Salaam",
  "Dodoma",
  "Geita",
  "Iringa",
  "Kagera",
  "Katavi",
  "Kigoma",
  "Kilimanjaro",
  "Lindi",
  "Manyara",
  "Mara",
  "Mbeya",
  "Morogoro",
  "Mtwara",
  "Mwanza",
  "Njombe",
  "Pemba North",
  "Pemba South",
  "Pwani",
  "Rukwa",
  "Ruvuma",
  "Shinyanga",
  "Simiyu",
  "Singida",
  "Songwe",
  "Tabora",
  "Tanga",
  "Unguja North",
  "Unguja South",
  "Zanzibar Urban West",
];
