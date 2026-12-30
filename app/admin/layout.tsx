import type { ReactNode } from "react";

/**
 * Admin shell root. The (dashboard) group adds authentication + nav;
 * /admin/login renders outside it. Public site header/footer do not
 * apply here.
 */
export default function AdminLayout({ children }: { children: ReactNode }) {
  return <div className="min-h-screen bg-brand-ice text-brand-navy">{children}</div>;
}
