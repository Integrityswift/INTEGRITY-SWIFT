import { z } from "zod";

/**
 * Public (client-safe) environment variables. Server-only secrets
 * (SUPABASE_SERVICE_ROLE_KEY) are read exclusively in lib/supabase/admin.ts.
 */
const publicEnvSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: z.string().min(1),
  NEXT_PUBLIC_SITE_URL: z.string().url().optional(),
});

export interface PublicEnv {
  supabaseUrl: string;
  publishableKey: string;
  siteUrl: string;
}

let cached: PublicEnv | undefined;

export function getPublicEnv(): PublicEnv {
  if (cached) return cached;

  const result = publicEnvSchema.safeParse(process.env);
  if (!result.success) {
    const missing = result.error.issues
      .map((issue) => issue.path.join(".") || "environment")
      .join(", ");
    throw new Error(
      `Missing or invalid public environment variables: ${missing}. ` +
        "Copy .env.example to .env.local and fill in the values.",
    );
  }

  cached = {
    supabaseUrl: result.data.NEXT_PUBLIC_SUPABASE_URL,
    publishableKey: result.data.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
    siteUrl: result.data.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  };
  return cached;
}
