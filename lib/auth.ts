import "server-only";

import type { User } from "@supabase/supabase-js";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

/**
 * Server-side admin authorisation helpers.
 *
 * Supabase Auth signup is disabled, so any authenticated user is a
 * founder-created admin account. Every admin page and server action
 * checks the session through these helpers; RLS policies in the database
 * (migration 0002) provide the second layer of defence.
 */
export async function getAdminUser(): Promise<User | null> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
      error,
    } = await supabase.auth.getUser();
    return error ? null : user;
  } catch {
    return null;
  }
}

/** Returns the signed-in admin, or redirects to /admin/login. */
export async function requireAdmin(): Promise<User> {
  const user = await getAdminUser();
  if (!user) {
    redirect("/admin/login");
  }
  return user;
}
