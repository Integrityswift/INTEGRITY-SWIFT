/**
 * fetch wrapper with an abort timeout.
 *
 * Supabase calls must never hang a page render (or a build) when the
 * upstream is unreachable — e.g. build-time public-content reads in
 * restricted environments. Callers catch the abort and fall back
 * gracefully (see lib/data/supabase-content.ts).
 */
export function createTimeoutFetch(timeoutMs: number): typeof fetch {
  return (input, init) =>
    fetch(input, {
      ...init,
      signal: init?.signal ?? AbortSignal.timeout(timeoutMs),
    });
}
