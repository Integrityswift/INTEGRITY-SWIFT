import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { logoutAction } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Admin — Integrity Swift",
  robots: { index: false, follow: false },
};

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/articles", label: "Articles" },
  { href: "/admin/enquiries", label: "Enquiries" },
] as const;

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const user = await requireAdmin();

  return (
    <div>
      <header className="bg-brand-purple text-white">
        <div aria-hidden="true" className="swift-stripes h-2.5 w-full" />
        <Container className="flex flex-wrap items-center gap-x-8 gap-y-3 py-4">
          <Link href="/admin" className="font-display text-lg font-extrabold tracking-tight">
            <span className="text-white">Integrity</span>{" "}
            <span className="text-brand-teal">Swift</span>{" "}
            <span className="ml-1 align-middle text-[0.6875rem] font-bold tracking-[0.2em] text-white/70 uppercase">
              Admin
            </span>
          </Link>

          <nav aria-label="Admin" className="flex flex-wrap items-center gap-x-6">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="inline-flex min-h-11 items-center text-sm font-bold tracking-wide text-white/85 uppercase transition-colors hover:text-brand-teal"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center text-sm font-bold text-white/85 transition-colors hover:text-brand-teal"
            >
              View website →
            </Link>
            <span className="hidden text-sm text-white/60 lg:inline">
              {user.email}
            </span>
            <form action={logoutAction}>
              <button
                type="submit"
                className="inline-flex min-h-11 items-center border-2 border-brand-teal px-4 text-sm font-bold text-brand-teal transition-colors hover:bg-brand-teal hover:text-brand-navy"
              >
                Sign out
              </button>
            </form>
          </div>
        </Container>
      </header>

      <Container className="py-10 sm:py-12">{children}</Container>
    </div>
  );
}
