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

/**
 * WhatsApp click-to-chat on the Nigerian line (the studio's WhatsApp
 * account, founder-confirmed 30 Dec 2026). Default links use the founder's
 * official wa.link short link (matching QR shown on /contact); passing a
 * custom message builds a wa.me URL with that text prefilled instead.
 */
export const WHATSAPP_NUMBER = "2348082597481";
export const WHATSAPP_DISPLAY = "+234 808 259 7481";
export const WHATSAPP_SHORT_LINK = "https://wa.link/yc3096";

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hello Integrity Swift, I visited your website and I'd like to make an enquiry about your services. Please let me know the next steps. Thank you!";

export function whatsappLink(message?: string): string {
  if (!message) return WHATSAPP_SHORT_LINK;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** The UK line also has WhatsApp (founder-confirmed 30 Dec 2026). No wa.link
 * short link supplied for it yet, so chats use a wa.me prefilled link. */
export const WHATSAPP_UK_NUMBER = "447865764354";
export const WHATSAPP_UK_DISPLAY = "+44 7865 764354";

export function whatsappUkLink(
  message: string = WHATSAPP_DEFAULT_MESSAGE,
): string {
  return `https://wa.me/${WHATSAPP_UK_NUMBER}?text=${encodeURIComponent(message)}`;
}
