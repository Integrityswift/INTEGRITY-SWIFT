/**
 * Platform taxonomy for the design experience. Featured platforms carry
 * their own pages; the wider catalogue from the founder's Service Catalogue
 * (2026-12-30, docs/content/service-catalogue-source.pdf) is listed in
 * DESIGN_PLATFORM_DIRECTORY.
 * Copy is factual platform positioning only — no claims of certifications,
 * partnerships or completed projects (portfolio evidence arrives via the
 * central portfolio system in Sprint 7).
 */
export interface DesignPlatform {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  strengths: string[];
  considerations: string;
}

export const DESIGN_PLATFORMS: DesignPlatform[] = [
  {
    slug: "wix",
    name: "Wix",
    tagline: "Flexible drag-and-drop design for growing businesses",
    description:
      "Wix offers a flexible drag-and-drop editor with a wide range of templates, apps and features for bookings, stores and member areas. It suits businesses that want a distinctive site without commissioning fully custom development.",
    strengths: [
      "Highly flexible layouts beyond rigid templates",
      "Built-in apps for bookings, stores and forms",
      "Straightforward for owners to update after launch",
    ],
    considerations:
      "Best when flexibility and ease of ongoing editing matter most; very large or highly custom applications may be better served by a development-led build.",
  },
  {
    slug: "wix-studio",
    name: "Wix Studio",
    tagline: "Advanced design control, agency-grade responsiveness",
    description:
      "Wix Studio is Wix's advanced platform for designers and agencies, with sophisticated layout controls, responsive breakpoints and streamlined client handover. It allows precise, art-directed designs that still remain easy for clients to maintain.",
    strengths: [
      "Below-the-fold responsive design controls",
      "Advanced typography, effects and layout precision",
      "Client-ready editing and handover workflows",
    ],
    considerations:
      "Ideal for design-led projects where responsiveness and polish are priorities; team workflows benefit from structured handover.",
  },
  {
    slug: "squarespace",
    name: "Squarespace",
    tagline: "Elegant, template-led sites with strong editorial feel",
    description:
      "Squarespace is known for refined, designer-made templates with strong typography and imagery — a natural fit for portfolios, blogs, hospitality, wellness and editorial-led brands. Its all-in-one approach keeps hosting, domains and commerce together.",
    strengths: [
      "Beautiful starting templates, easy to customise",
      "Excellent for portfolios, blogs and storytelling-led brands",
      "Integrated commerce and scheduling options",
    ],
    considerations:
      "Templates set a strong direction; highly bespoke functionality may require workarounds or a different platform.",
  },
  {
    slug: "wordpress",
    name: "WordPress",
    tagline: "Open, flexible publishing with deep customisation",
    description:
      "WordPress powers a large share of the web and offers unmatched flexibility through themes, plugins and custom development. It suits content-rich sites, membership platforms, courses and businesses that expect their website to grow and change often.",
    strengths: [
      "Deep customisation via themes and plugins",
      "Powerful publishing, blogging and content management",
      "Large ecosystem for memberships, courses and e-commerce",
    ],
    considerations:
      "Flexibility comes with responsibility — hosting, updates and security maintenance should be planned from the start.",
  },
  {
    slug: "shopify",
    name: "Shopify",
    tagline: "Commerce-first design that puts products centre stage",
    description:
      "Shopify is purpose-built for online selling, with mature checkout, payments and product management. Design focuses on product storytelling, clear merchandising and a friction-free path from browsing to purchase.",
    strengths: [
      "Purpose-built storefront themes and checkout",
      "Strong product pages, collections and merchandising",
      "Payments, shipping and apps in one ecosystem",
    ],
    considerations:
      "Best when selling online is the goal; content-led microsites beyond the store may need supporting pages or a companion site.",
  },
  {
    slug: "godaddy-builder",
    name: "GoDaddy Website Builder",
    tagline: "Fast, focused sites for straightforward launches",
    description:
      "GoDaddy Website Builder centres on getting a clean, professional site live quickly, with guided sections, templates and built-in marketing tools. It suits small businesses and launches where clarity and speed matter most.",
    strengths: [
      "Guided, section-based building gets sites live fast",
      "Clean templates for small business essentials",
      "Integrated domain, email and marketing tools",
    ],
    considerations:
      "Deliberately simple; complex custom features may outgrow it, in which case migration paths can be planned.",
  },
  {
    slug: "webflow",
    name: "Webflow",
    tagline: "Visual, design-led builds with a built-in CMS",
    description:
      "Webflow lets designers build custom marketing sites visually, with a CMS for blogs and collections, responsive breakpoints and interactions — without writing code for layout and behaviour. It suits custom marketing sites, CMS websites, responsive editorial layouts, landing pages and portfolios that need a distinctive feel.",
    strengths: [
      "Custom layouts built visually, responsive by breakpoint",
      "CMS collections for blogs, portfolios and resources",
      "Interactions and animation controls for marketing pages",
    ],
    considerations:
      "Full publishing features are tied to Webflow site plans; applications needing deep custom logic may be better served by custom development.",
  },
];

export interface CataloguePlatform {
  name: string;
  useCases: string;
}

/**
 * Wider platform catalogue (founder Service Catalogue, 2026-12-30).
 * Listed as catalogue platforms with typical use cases; the featured
 * platforms above carry individual pages. Actual capabilities depend on
 * platform plans, integrations and project requirements.
 */
export const DESIGN_PLATFORM_DIRECTORY: CataloguePlatform[] = [
  { name: "Framer", useCases: "Startup and SaaS sites; landing pages; product launches; marketing websites" },
  { name: "Duda", useCases: "Small-business and multi-location sites; CMS websites; reusable page systems" },
  { name: "Hostinger Website Builder", useCases: "Small-business and personal sites; landing pages; portfolios; basic stores" },
  { name: "Showit", useCases: "Photography websites; creative portfolios; personal brands; editorial layouts" },
  { name: "Pixieset", useCases: "Photography portfolios and client galleries; proofing; print and product presentation" },
  { name: "BigCommerce", useCases: "Retail storefronts; large catalogues; B2B/B2C commerce" },
  { name: "WooCommerce", useCases: "WordPress stores; product catalogues; cart and checkout presentation" },
  { name: "PrestaShop", useCases: "Retail storefronts; product catalogues; multilingual and multistore presentation" },
  { name: "Adobe Commerce (Magento)", useCases: "Complex retail; large catalogues; multi-storefront and B2B/B2C commerce" },
  { name: "Joomla", useCases: "Business sites; portals; content-heavy and community sites" },
  { name: "Drupal", useCases: "Institutional and education sites; structured publishing platforms" },
  { name: "Ghost", useCases: "Editorial sites; blogs; newsletters; membership content" },
  { name: "Carrd", useCases: "Single-page sites; personal and campaign landing pages" },
  { name: "Tilda", useCases: "Marketing sites; campaign pages; editorial and visual storytelling" },
  { name: "Unbounce", useCases: "Paid-campaign and lead-generation landing pages" },
  { name: "Instapage", useCases: "Advertising landing pages; conversion-focused campaign pages" },
  { name: "Leadpages", useCases: "Lead-generation and webinar registration pages" },
  { name: "Dorik", useCases: "Business sites; portfolios; landing pages; CMS-backed sites" },
  { name: "Webnode", useCases: "Small-business, multilingual and personal sites; basic e-commerce" },
  { name: "Jimdo", useCases: "Small-business and freelancer sites; portfolios; simple stores" },
  { name: "Ecwid", useCases: "Embedded storefronts; commerce sections for existing websites" },
  { name: "Big Cartel", useCases: "Artist and maker stores; small creative catalogues" },
  { name: "HubSpot Content Hub", useCases: "Marketing websites; CMS pages; blog and resource hubs" },
  { name: "IONOS Website Builder", useCases: "Business websites; service pages; basic online stores; landing pages" },
  { name: "Weebly", useCases: "Small-business websites; simple portfolios; basic online stores" },
  { name: "SITE123", useCases: "Informational business sites; multilingual basic websites; landing pages" },
  { name: "Google Sites", useCases: "Internal information sites; team and project sites" },
];

export function getDesignPlatform(slug: string): DesignPlatform | undefined {
  return DESIGN_PLATFORMS.find((platform) => platform.slug === slug);
}

export const DESIGN_INDUSTRIES = [
  "Beauty & Wellness",
  "Healthcare",
  "Real Estate",
  "Coaching & Consulting",
  "E-commerce & Retail",
  "Hospitality",
  "Education",
  "Fitness",
  "Professional Services",
  "Nonprofit",
] as const;

export const DESIGN_PROJECT_TYPES = [
  "Business website",
  "Landing page",
  "E-commerce website",
  "Booking website",
  "Portfolio website",
  "Membership website",
  "Course website",
  "Website redesign",
] as const;
