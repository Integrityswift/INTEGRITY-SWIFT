import type { NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

/**
 * Runs only on /admin/*: refreshes the Supabase session cookie and keeps
 * signed-out visitors out of the admin area (see lib/supabase/middleware.ts).
 */
export async function middleware(request: NextRequest) {
  return updateSession(request);
}

export const config = {
  matcher: ["/admin", "/admin/:path*"],
};
