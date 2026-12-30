/**
 * Structured data builders. Only factual studio information is emitted —
 * no invented ratings, reviews or aggregate claims.
 */
import { CONTACT_EMAIL, CONTACT_PHONES } from "@/lib/data/contact";

export function organizationJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "Integrity Swift",
    url: `${siteUrl}/`,
    slogan: "Built with Integrity. Designed for Progress.",
    logo: `${siteUrl}/brand/logo.webp`,
    founder: { "@id": `${siteUrl}/about#person` },
    contactPoint: CONTACT_PHONES.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone.href.replace("tel:", ""),
      email: CONTACT_EMAIL,
      contactType: "customer service",
      availableLanguage: ["English", "Japanese", "Thai"],
    })),
    makesOffer: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website Design" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Website Development" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Translation Services" } },
    ],
  };
}

export function personJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/about#person`,
    name: "Oluwatobiloba Bolarinwa",
    jobTitle: "Founder",
    worksFor: { "@id": `${siteUrl}/#organization` },
    image: `${siteUrl}/brand/founder-portrait.webp`,
    url: `${siteUrl}/about`,
  };
}

export function websiteJsonLd(siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: "Integrity Swift",
    url: `${siteUrl}/`,
    publisher: { "@id": `${siteUrl}/#organization` },
    inLanguage: "en",
  };
}
