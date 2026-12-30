/**
 * Database type placeholder.
 *
 * Sprint 7 applies supabase/migrations/0001_initial_schema.sql and replaces
 * this file with generated types (`supabase gen types typescript`), which
 * the Supabase clients will then use as their Database generic.
 */
export type Database = {
  public: {
    Tables: Record<string, never>;
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
