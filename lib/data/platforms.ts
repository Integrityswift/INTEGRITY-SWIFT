/**
 * Platform taxonomy for the design experience.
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
