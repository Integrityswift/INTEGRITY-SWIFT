import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getPublicEnv } from "@/lib/env";
import { createTimeoutFetch } from "@/lib/supabase/fetch";

/**
 * Server Supabase client bound to the request cookies (Supabase Auth session).
 * Used in Server Components, Route Handlers and Server Actions.
 */
export async function createClient() {
  const cookieStore = await cookies();
  const { supabaseUrl, publishableKey } = getPublicEnv();

  return createServerClient(supabaseUrl, publishableKey, {
    global: { fetch: createTimeoutFetch(8000) },
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // Called from a Server Component — session refresh is handled by
          // middleware. Safe to ignore here.
        }
      },
    },
  });
}
