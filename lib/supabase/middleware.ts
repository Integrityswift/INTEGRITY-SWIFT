import { createServerClient } from "@supabase/ssr";
import type { User } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";
import { getPublicEnv } from "@/lib/env";
import { createTimeoutFetch } from "@/lib/supabase/fetch";

/**
 * Session refresh + admin route guard (runs on /admin/* via middleware.ts).
 *
 * - Refreshes the Supabase Auth session cookie on every admin request.
 * - Signed-out users hitting any /admin path except /admin/login are
 *   redirected to sign-in; signed-in users hitting /admin/login are sent
 *   to the dashboard. The dashboard layout re-checks server-side
 *   (defence in depth — see lib/auth.ts requireAdmin).
 * - If the auth service is unreachable, the visitor is treated as signed
 *   out rather than erroring the request.
 */
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const { supabaseUrl, publishableKey } = getPublicEnv();

  const supabase = createServerClient(supabaseUrl, publishableKey, {
    global: { fetch: createTimeoutFetch(8000) },
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(name, value, options);
        });
      },
    },
  });

  let user: User | null = null;
  try {
    const { data, error } = await supabase.auth.getUser();
    if (!error) {
      user = data.user;
    }
  } catch {
    // Auth service unreachable — treat as signed out.
  }

  const { pathname } = request.nextUrl;
  const isLoginPage = pathname === "/admin/login";

  if (!user && !isLoginPage) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }

  if (user && isLoginPage) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  return supabaseResponse;
}
