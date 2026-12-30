import type { ReactNode } from "react";
import { MainHeader } from "@/components/layout/MainHeader";
import { MainFooter } from "@/components/layout/MainFooter";

/** Main public site shell: header + footer around every public page. */
export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <MainHeader />
      <div id="main-content" className="flex flex-1 flex-col">
        {children}
      </div>
      <MainFooter />
    </div>
  );
}
