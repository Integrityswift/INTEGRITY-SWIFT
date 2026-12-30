/**
 * Development experience taxonomy. Service names follow the founder's
 * Service Catalogue (2026-12-30); specific integrations are confirmed
 * per project during discovery.
 * Copy is factual platform/solution positioning only — no invented projects,
 * certifications or pre-claimed vendor integrations. Specific integrations
 * are confirmed per project during discovery.
 */
export interface DevelopmentPlatform {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  strengths: string[];
  considerations: string;
}

export const DEVELOPMENT_PLATFORMS: DevelopmentPlatform[] = [
  {
    slug: "nextjs",
    name: "Next.js",
    tagline: "React framework for fast, SEO-friendly websites",
    description:
      "Next.js adds server rendering, static generation and routing on top of React, producing fast-loading pages that search engines can index properly. It suits brochure sites, content platforms and web applications that need performance and scalability.",
    strengths: [
      "Server-side rendering and static generation for speed and SEO",
      "File-based routing and layouts for maintainable structure",
      "Image optimisation and modern deployment on Vercel",
    ],
    considerations:
      "A custom build needs ongoing dependency care; simpler brochure sites may not need this level of engineering.",
  },
  {
    slug: "react",
    name: "React",
    tagline: "Component-based interfaces for interactive experiences",
    description:
      "React builds user interfaces from reusable components, powering anything from embedded widgets to full web applications and dashboards. It excels where interactivity, live data or complex state are central to the experience.",
    strengths: [
      "Reusable components for complex, maintainable interfaces",
      "Rich interactivity without full page reloads",
      "Large ecosystem of libraries and tooling",
    ],
    considerations:
      "Pure client-side React needs deliberate SEO handling; frameworks like Next.js usually provide the better default.",
  },
  {
    slug: "wordpress",
    name: "WordPress",
    tagline: "Custom themes, plugins and content at scale",
    description:
      "WordPress development spans custom themes, tailored plugins, WooCommerce stores and headless setups. It suits content-heavy sites, memberships and businesses that need powerful editing without developer involvement for day-to-day updates.",
    strengths: [
      "Custom themes and child themes built to requirements",
      "Plugin development and careful extension configuration",
      "WooCommerce for stores, memberships and courses",
    ],
    considerations:
      "Hosting, updates, security and backups must be planned and maintained — flexibility carries responsibility.",
  },
  {
    slug: "wix",
    name: "Wix",
    tagline: "Custom functionality with Velo on Wix sites",
    description:
      "Beyond templates, Wix sites can be extended with Velo — custom front-end and back-end code, databases, collections and integrations. This adds real functionality (custom forms, member areas, dashboards) while keeping Wix's editor convenience.",
    strengths: [
      "Velo code for custom logic, databases and forms",
      "Integration hooks for bookings, stores and member areas",
      "Familiar editor for owners after launch",
    ],
    considerations:
      "Custom Velo work is platform-bound; very large applications may eventually warrant a dedicated stack.",
  },
  {
    slug: "wix-studio",
    name: "Wix Studio",
    tagline: "Advanced responsive builds with custom code",
    description:
      "Wix Studio combines precise responsive design with Velo development, making it a strong middle ground: bespoke, device-aware layouts plus custom functionality, databases and integrations — without leaving the Wix ecosystem.",
    strengths: [
      "Breakpoint-level responsive control for custom builds",
      "Velo back-end code, databases and APIs",
      "Structured handover for client teams",
    ],
    considerations:
      "Best when design-led responsiveness and custom features are both required within one platform.",
  },
  {
    slug: "shopify",
    name: "Shopify",
    tagline: "Custom themes and apps for commerce",
    description:
      "Shopify development covers custom themes, section and template work, app configuration and checkout-aware customisation. The focus is a storefront that sells: fast product pages, clear merchandising and a smooth path to purchase.",
    strengths: [
      "Custom and edited themes (Liquid-based)",
      "App selection, configuration and integration",
      "Checkout, payments and fulfilment built in",
    ],
    considerations:
      "Deep checkout customisation is gated by plan; heavy content sites may pair Shopify with a separate content home.",
  },
  {
    slug: "squarespace",
    name: "Squarespace",
    tagline: "Refined builds within an elegant system",
    description:
      "Squarespace is largely template-driven, but development work — custom CSS, code blocks, embeds and extensions — can tailor behaviour and presentation within its polished system. It suits brands where elegance and simplicity lead.",
    strengths: [
      "Custom CSS and layout refinement within templates",
      "Extensions, embeds and integrations where supported",
      "Commerce and scheduling features built in",
    ],
    considerations:
      "The platform is intentionally opinionated; deeply custom applications usually belong elsewhere.",
  },
  {
    slug: "godaddy",
    name: "GoDaddy",
    tagline: "Practical builds and integrations for small sites",
    description:
      "GoDaddy Website Builder development focuses on clean structure, sensible integrations (forms, bookings, stores, email marketing) and getting small-business sites performing well. The emphasis is pragmatic: what the business needs, without over-engineering.",
    strengths: [
      "Structured builds with forms, stores and bookings",
      "Practical integrations with everyday business tools",
      "Fast, maintainable setups for small sites",
    ],
    considerations:
      "The builder is deliberately guided; highly bespoke functionality may outgrow it and need migration.",
  },
];

export function getDevelopmentPlatform(
  slug: string,
): DevelopmentPlatform | undefined {
  return DEVELOPMENT_PLATFORMS.find((platform) => platform.slug === slug);
}

export const DEVELOPMENT_SOLUTIONS = [
  "Custom website development",
  "Frontend development",
  "Backend development",
  "CMS setup and customisation",
  "E-commerce development",
  "Payment gateway integration",
  "Booking and appointment systems",
  "API integration",
  "CRM integration",
  "Forms and lead capture",
  "Authentication and user accounts",
  "Membership and subscriptions",
  "Search and filtering",
  "Database design and integration",
  "Custom dashboards and portals",
  "Email and notification integration",
  "Third-party software integration",
  "Website migration",
  "Website redesign",
  "Performance optimisation",
  "Technical SEO implementation",
  "Accessibility improvements",
  "Security hardening",
  "Troubleshooting and bug fixing",
  "Maintenance and support",
  "Analytics implementation",
  "Multilingual website implementation",
  "Headless CMS / API-driven websites",
  "Web application features",
] as const;

export const CRM_INTEGRATION_CATEGORIES = [
  {
    title: "CRM & lead management",
    text: "Contact and enquiry forms connected to the CRM you use, so new leads land in the right pipeline with the right fields — no manual re-typing, no lost enquiries.",
  },
  {
    title: "Payments",
    text: "Card payments and checkout flows integrated with established payment providers, tested end-to-end (including deposits, invoices and refunds workflows where needed).",
  },
  {
    title: "Booking & scheduling",
    text: "Booking calendars and appointment flows connected to scheduling tools, with confirmation emails and reminders handled automatically.",
  },
  {
    title: "Email marketing & notifications",
    text: "Newsletter signup, transactional email and notification flows wired to your email platform — confirmations, receipts and alerts sent reliably.",
  },
  {
    title: "Analytics & measurement",
    text: "Analytics and conversion tracking configured properly from day one, so you can see what the website actually does — not vanity numbers.",
  },
  {
    title: "APIs & third-party tools",
    text: "REST APIs, webhooks and embedded tools connected where the platform supports them, with credentials handled securely and failures handled gracefully.",
  },
] as const;
