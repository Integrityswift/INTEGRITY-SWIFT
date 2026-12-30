/**
 * Founder-confirmed contact details (supplied 30 December 2026).
 * Single source of truth — rendered on /contact, the footer, the homepage
 * contact band, and the Organization JSON-LD. Do not duplicate these
 * strings elsewhere; edit here only.
 */
export const CONTACT_EMAIL = "bolarinwatobiloba35@gmail.com";

export const CONTACT_PHONES = [
  { label: "Nigeria", display: "+234 808 259 7481", href: "tel:+2348082597481" },
  {
    label: "United Kingdom",
    display: "+44 7865 764354",
    href: "tel:+447865764354",
  },
] as const;
