import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { Container } from "@/components/ui/Container";
import { getAdminUser } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Admin sign in",
  description: "Sign in to the Integrity Swift admin area.",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const user = await getAdminUser();
  if (user) {
    redirect("/admin");
  }

  return (
    <Container className="py-16 sm:py-24">
      <div className="mx-auto max-w-md">
        <div aria-hidden="true" className="swift-stripes h-2.5 w-full" />
        <div className="border-2 border-t-0 border-brand-navy bg-white px-6 py-8 sm:px-10 sm:py-10">
          <p className="text-xs font-bold tracking-[0.2em] text-brand-purple uppercase">
            Integrity Swift · Admin
          </p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-brand-navy">
            Sign in
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-brand-navy/70">
            Manage portfolio projects, articles and enquiries. Access is
            restricted to founder-created admin accounts.
          </p>
          <div className="mt-8">
            <LoginForm />
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-brand-navy/60">
          <Link
            href="/"
            className="font-medium text-brand-cyan-ink underline underline-offset-2"
          >
            ← Back to the website
          </Link>
        </p>
      </div>
    </Container>
  );
}
