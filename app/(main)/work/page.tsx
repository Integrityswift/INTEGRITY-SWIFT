import { redirect } from "next/navigation";

/**
 * The portfolio now lives at /portfolio (founder direction, 2026-12-30).
 * Keep the old /work address working as a redirect. Individual case
 * studies remain under /work/[slug] on the central portfolio contract.
 */
export default function WorkPage() {
  redirect("/portfolio");
}
