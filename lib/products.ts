export type ProductGrade = "32.5N" | "32.5R" | "42.5N" | "42.5R";

export interface Product {
  slug: string;
  /** Strength class printed on the bag spine, e.g. 42.5N. */
  grade: ProductGrade;
  /** Brand name printed on the bag, e.g. POWERCRETE. */
  friendlyName: string;
  /** Marketing headline shown on the product detail page. */
  tagline: string;
  /** Cement type as printed on the bag. */
  eyebrow: string;
  color: string;
  colorClass: string;
  /** Bag photography. Undefined until the client supplies the artwork. */
  image?: string;
  description: string;
  heroBody: string;
  bestFor: string;
  bagSize: string;
  classification: string;
  strengthDevelopment: string;
  workability: string;
  keyFeatures: string[];
  applications: string[];
  whyChoose: string;
  storage: string;
  compareWith: string;
  seoTitle: string;
  seoDescription: string;
}

export const STORAGE_GUIDANCE =
  "Store cement in a dry, covered and well-ventilated place. Keep bags raised above the floor, protected from moisture and away from external walls. Use older stock first and avoid using damaged or hardened bags.";

/** Cement type notation used across the range. */
export const CEMENT_STANDARD = "EN 197-1";

/** Certification mark printed on every bag. */
export const CERTIFICATION_STANDARD = "TZS 727-1 / EAS 18-1 (TBS)";

/**
 * The seven-product range from the new bag designs supplied in August 2026.
 * Names, cement types, strength classes and bag weights are transcribed
 * directly from the artwork in `design-assets/bag-artwork`. Application lists carry over
 * the grade-level guidance the client approved in the website review; the
 * per-product marketing angles still need their sign-off.
 */
export const products: Product[] = [
  {
    slug: "powercrete-32-5n",
    grade: "32.5N",
    friendlyName: "PowerCrete",
    tagline: "Reliable Strength for Everyday Construction",
    eyebrow: "PORTLAND COMPOSITE CEMENT",
    color: "#0B7A3B",
    colorClass: "bg-product-powercrete",
    image: "/products/powercrete-32-5n.png",
    description:
      "A dependable cement for a wide range of general construction applications.",
    heroBody:
      "A workable and durable Portland composite cement developed for masonry, paving, stabilisation and general construction work that benefits from controlled heat development.",
    bestFor: "Road stabilisation, paving, masonry and floor repairs.",
    bagSize: "50 kg",
    classification: "CEM II / C-M 32.5N (EN 197-1)",
    strengthDevelopment: "Normal early strength development and setting time",
    workability: "High workability, controlled heat",
    keyFeatures: [
      "High workability",
      "Controlled heat of hydration",
      "Durable performance in demanding conditions",
      "Practical for stabilisation and masonry work",
      "Economical for general construction",
    ],
    applications: [
      "Road stabilisation",
      "Paving",
      "Masonry",
      "Floor repairs",
      "General non-specialised construction activities",
    ],
    whyChoose:
      "Choose PowerCrete for everyday construction work that prioritises good handling, masonry performance, stabilisation and controlled heat development.",
    storage: STORAGE_GUIDANCE,
    compareWith: "powercem-32-5r",
    seoTitle: "Camel Cement PowerCrete 32.5N | Portland Composite Cement",
    seoDescription:
      "Camel Cement PowerCrete (CEM II / C-M 32.5N) provides high workability and controlled heat development for road stabilisation, paving, masonry and floor repairs.",
  },
  {
    slug: "powercem-32-5r",
    grade: "32.5R",
    friendlyName: "PowerCem",
    tagline: "Fast Strength. Faster Progress.",
    eyebrow: "PORTLAND COMPOSITE CEMENT",
    color: "#DC2B26",
    colorClass: "bg-product-powercem",
    image: "/products/powercem-32-5r.png",
    description:
      "Designed for applications that require early strength development and reliable performance.",
    heroBody:
      "A practical Portland composite cement for a wide range of everyday building activities, offering early strength, consistent results and economical performance.",
    bestFor:
      "Columns, walls, paving slabs, plastering, brickwork and masonry work.",
    bagSize: "50 kg",
    classification: "CEM II / C-M 32.5R (EN 197-1)",
    strengthDevelopment: "Rapid early strength development and setting time",
    workability: "Practical all-purpose workability",
    keyFeatures: [
      "Consistent performance",
      "Reliable durability",
      "Practical workability",
      "Economical for general construction",
      "Masonry work",
      "Plastering",
    ],
    applications: [
      "Columns",
      "Walls",
      "Paving slabs",
      "Plastering",
      "Brickwork",
      "General building work",
    ],
    whyChoose:
      "Choose PowerCem for dependable all-purpose use across common construction activities where early strength, workability and value are important.",
    storage: STORAGE_GUIDANCE,
    compareWith: "powercrete-32-5n",
    seoTitle: "Camel Cement PowerCem 32.5R | Rapid Portland Composite Cement",
    seoDescription:
      "Camel Cement PowerCem (CEM II / C-M 32.5R) offers rapid early strength for columns, walls, paving slabs, plastering, brickwork and masonry work.",
  },
  {
    slug: "supaimara-42-5n",
    grade: "42.5N",
    friendlyName: "SupaImara",
    tagline: "Strength for Demanding Construction",
    eyebrow: "PORTLAND COMPOSITE CEMENT",
    color: "#1C1A18",
    colorClass: "bg-product-supaimara",
    image: "/products/supaimara-42-5n.png",
    description:
      "A higher strength cement for projects that require reliable performance and greater strength.",
    heroBody:
      "A versatile Portland composite cement designed for reliable long-term strength development across concrete, foundation and infrastructure applications.",
    bestFor:
      "Building foundations, high-rise buildings, roads, tunnels, bridges, pillars, slabs and precast products.",
    bagSize: "50 kg",
    classification: "CEM II / B-M 42.5N (EN 197-1)",
    strengthDevelopment: "Normal early strength development and setting time",
    workability: "Versatile structural performance",
    keyFeatures: [
      "Strong long-term strength development",
      "Versatile structural performance",
      "Suitable for medium and high-strength concrete under approved designs",
      "Dependable for precast production",
      "Consistent results across a wide range of applications",
    ],
    applications: [
      "Building foundations",
      "High-rise buildings and large foundations",
      "Roads, tunnels and bridges",
      "Pillars and columns",
      "Concrete slabs",
      "Structural walls",
      "Precast products",
      "Medium and high-strength concrete",
    ],
    whyChoose:
      "Choose SupaImara when the project requires dependable structural strength, versatility and consistent long-term performance without a specific rapid-hardening requirement.",
    storage: STORAGE_GUIDANCE,
    compareWith: "imaraplus-42-5r",
    seoTitle: "Camel Cement SupaImara 42.5N | Structural Strength Cement",
    seoDescription:
      "Camel Cement SupaImara (CEM II / B-M 42.5N) delivers strong long-term strength for building foundations, high-rise construction, roads, tunnels and bridges.",
  },
  {
    slug: "durastone-42-5n",
    grade: "42.5N",
    friendlyName: "DuraStone",
    tagline: "Built to Last. Built for Durability.",
    eyebrow: "PORTLAND COMPOSITE CEMENT",
    color: "#2F4FAF",
    colorClass: "bg-product-durastone",
    image: "/products/durastone-42-5n.png",
    description:
      "A composite cement with a higher proportion of supplementary materials, for durable structural work.",
    heroBody:
      "A CEM VI composite cement combining blast-furnace slag and limestone, developed for durable structural concrete with lower heat development during hydration.",
    bestFor:
      "Mass concrete, foundations, structural work and projects where long-term durability matters.",
    bagSize: "50 kg",
    classification: "CEM VI (S-L) 42.5N (EN 197-1)",
    strengthDevelopment: "Normal early strength development and setting time",
    workability: "Lower heat of hydration, durable finish",
    keyFeatures: [
      "Blast-furnace slag and limestone composite",
      "Lower heat of hydration than an equivalent Portland cement",
      "Strong long-term strength development",
      "Supports durable structural concrete",
      "Lower clinker content per bag",
    ],
    applications: [
      "Building foundations",
      "Mass and large-pour concrete",
      "Structural walls",
      "Concrete slabs",
      "Precast products",
      "Medium and high-strength concrete",
    ],
    whyChoose:
      "Choose DuraStone where long-term durability and lower heat development during placement are important, particularly on larger pours and foundation work.",
    storage: STORAGE_GUIDANCE,
    compareWith: "duramax-42-5r",
    seoTitle: "Camel Cement DuraStone 42.5N | CEM VI Composite Cement",
    seoDescription:
      "Camel Cement DuraStone (CEM VI (S-L) 42.5N) is a slag and limestone composite cement for durable structural concrete with lower heat of hydration.",
  },
  {
    slug: "ngamia-42-5n",
    grade: "42.5N",
    friendlyName: "Ngamia",
    tagline: "Ordinary Portland Cement for General Construction",
    eyebrow: "ORDINARY PORTLAND CEMENT",
    color: "#21286B",
    colorClass: "bg-product-ngamia",
    image: "/products/ngamia-42-5n.png",
    description:
      "A versatile Ordinary Portland Cement for applications where dependable performance is required.",
    heroBody:
      "An Ordinary Portland Cement with a high clinker content, suitable for a wide range of construction applications where an OPC is specified.",
    bestFor:
      "General and structural construction where an Ordinary Portland Cement is specified.",
    bagSize: "50 kg",
    classification: "CEM I 42.5N (EN 197-1)",
    strengthDevelopment: "Normal early strength development and setting time",
    workability: "Versatile general-purpose performance",
    keyFeatures: [
      "Ordinary Portland Cement with high clinker content",
      "Versatile general-purpose performance",
      "Dependable strength development",
      "Suitable where a specification calls for OPC",
      "Consistent results across general building work",
    ],
    applications: [
      "General construction",
      "Concrete works",
      "Structural applications",
      "Precast products",
      "Building work where Ordinary Portland Cement is specified",
    ],
    whyChoose:
      "Choose Ngamia where the project specification calls for an Ordinary Portland Cement and dependable general-purpose performance is required.",
    storage: STORAGE_GUIDANCE,
    compareWith: "supaimara-42-5n",
    seoTitle: "Camel Cement Ngamia 42.5N | Ordinary Portland Cement Tanzania",
    seoDescription:
      "Camel Cement Ngamia (CEM I 42.5N) is an Ordinary Portland Cement for a wide range of construction applications where dependable performance is required.",
  },
  {
    slug: "imaraplus-42-5r",
    grade: "42.5R",
    friendlyName: "ImaraPlus",
    tagline: "High Strength. Early Performance.",
    eyebrow: "PORTLAND COMPOSITE CEMENT",
    color: "#A31739",
    colorClass: "bg-product-imaraplus",
    image: "/products/imaraplus-42-5r.png",
    description:
      "Designed for applications that require both high strength and faster strength development.",
    heroBody:
      "A high-performance Portland composite cement for construction that requires dependable early strength, dense concrete and efficient progress on demanding projects.",
    bestFor:
      "Ready-mix concrete, roads, bridges, roof slabs, columns and block production.",
    bagSize: "50 kg",
    classification: "CEM II / B-M 42.5R (EN 197-1)",
    strengthDevelopment: "Rapid early strength development and setting time",
    workability: "Engineered for structural work",
    keyFeatures: [
      "Higher compressive strength",
      "Strong early strength development",
      "Supports dense concrete production",
      "Suitable for lower water-cement ratio applications under an approved mix design",
      "Reliable performance for time-sensitive construction",
    ],
    applications: [
      "Block making",
      "Ready-mix concrete",
      "Roads and bridges",
      "Roof slabs",
      "Structural columns",
      "Precast elements",
      "High-demand infrastructure work",
    ],
    whyChoose:
      "Choose ImaraPlus for projects where early strength development, efficient construction progress and high structural performance are important. The final mix design, curing process and engineering specification remain essential to the result.",
    storage: STORAGE_GUIDANCE,
    compareWith: "supaimara-42-5n",
    seoTitle: "Camel Cement ImaraPlus 42.5R | Rapid Strength Cement Tanzania",
    seoDescription:
      "Camel Cement ImaraPlus (CEM II / B-M 42.5R) provides high early strength for ready-mix concrete, blocks, roads, bridges, roof slabs and columns.",
  },
  {
    slug: "duramax-42-5r",
    grade: "42.5R",
    friendlyName: "Duramax",
    tagline: "Rapid Strength. Lasting Durability.",
    eyebrow: "PORTLAND COMPOSITE CEMENT",
    color: "#6B2A6B",
    colorClass: "bg-product-duramax",
    image: "/products/duramax-42-5r.png",
    description:
      "A composite cement that combines rapid early strength with long-term durability.",
    heroBody:
      "A CEM VI composite cement combining blast-furnace slag and limestone with rapid early strength development, for demanding schedules that also need durable concrete.",
    bestFor:
      "Precast and block production, structural concrete and projects needing early handling with long-term durability.",
    bagSize: "50 kg",
    classification: "CEM VI (S-L) 42.5R (EN 197-1)",
    strengthDevelopment: "Rapid early strength development and setting time",
    workability: "Early strength with lower heat of hydration",
    keyFeatures: [
      "Blast-furnace slag and limestone composite",
      "Rapid early strength development",
      "Lower heat of hydration than an equivalent Portland cement",
      "Supports durable, dense concrete",
      "Lower clinker content per bag",
    ],
    applications: [
      "Block making",
      "Precast elements",
      "Ready-mix concrete",
      "Structural columns",
      "Roof slabs",
      "Infrastructure work",
    ],
    whyChoose:
      "Choose Duramax when the schedule needs early strength but the structure also needs the durability and lower heat development of a composite cement.",
    storage: STORAGE_GUIDANCE,
    compareWith: "durastone-42-5n",
    seoTitle: "Camel Cement Duramax 42.5R | CEM VI Rapid Composite Cement",
    seoDescription:
      "Camel Cement Duramax (CEM VI (S-L) 42.5R) combines rapid early strength with the durability and lower heat of a slag and limestone composite cement.",
  },
];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/**
 * Old single-grade slugs from the pre-rebrand range, mapped to their closest
 * replacement so existing links and bookmarks keep working.
 */
export const LEGACY_PRODUCT_SLUGS: Record<string, string> = {
  "32-5n": "powercrete-32-5n",
  "32-5r": "powercem-32-5r",
  "42-5n": "supaimara-42-5n",
  "42-5r": "imaraplus-42-5r",
  "opc-42-5n": "ngamia-42-5n",
};
