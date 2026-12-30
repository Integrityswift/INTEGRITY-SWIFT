import { createBrowserClient } from "@supabase/ssr";
import { getPublicEnv } from "@/lib/env";

/** Browser Supabase client using the publishable key (safe for client-side use). */
export function createClient() {
  const { supabaseUrl, publishableKey } = getPublicEnv();
  return createBrowserClient(supabaseUrl, publishableKey);
}
