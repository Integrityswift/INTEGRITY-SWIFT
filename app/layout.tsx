import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource-variable/manrope";
import "@fontsource-variable/inter";
import "./globals.css";
import { CursorFollower } from "@/components/ui/CursorFollower";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Integrity Swift — Creative Technology Studio",
    template: "%s | Integrity Swift",
  },
  description:
    "Integrity Swift is a creative technology studio offering website design, website development and translation services. Built with Integrity. Designed for Progress.",
  openGraph: {
    type: "website",
    siteName: "Integrity Swift",
    title: "Integrity Swift — Creative Technology Studio",
    description:
      "Website design, website development and translation services. Built with Integrity. Designed for Progress.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className="flex min-h-full flex-col">{children}<CursorFollower /></body>
    </html>
  );
}
