import { createServerClient } from "@supabase/ssr";

/**
 * Cookie-free Supabase client for PUBLIC data reads.
 *
 * The authenticated `createClient` reads cookies on every call, which forces
 * Next.js to render every page dynamically (per-request) and disables all
 * caching — a big source of slow page loads. Public pages only ever read
 * anon-RLS data (profile, media, services, branches…), so they can use this
 * client instead and be statically generated / ISR-cached.
 *
 * IMPORTANT: do not use this client for anything auth-related (admin
 * dashboard, API routes) — those must keep using `createClient`.
 */
export function createPublicClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error(
      "Missing Supabase environment variables. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local."
    );
  }

  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll() {
        return [];
      },
      setAll() {
        // No cookies on public reads.
      },
    },
  });
}
