import "server-only";

import { getCloudflareContext } from "@opennextjs/cloudflare";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";

export function createAdminClient() {
  // Cloudflare Worker bindings are the source of truth on Workers.
  // On Vercel, getCloudflareContext() is unavailable, so use process.env.
  let cloudflareEnv: Record<string, unknown> = {};

  try {
    cloudflareEnv = getCloudflareContext().env as Record<string, unknown>;
  } catch {
    // Not executing inside a Cloudflare request context.
  }

  const supabaseUrl =
    (typeof cloudflareEnv.NEXT_PUBLIC_SUPABASE_URL === "string"
      ? cloudflareEnv.NEXT_PUBLIC_SUPABASE_URL
      : undefined) || process.env.NEXT_PUBLIC_SUPABASE_URL;

  const secretKey =
    (typeof cloudflareEnv.SUPABASE_SECRET_KEY === "string"
      ? cloudflareEnv.SUPABASE_SECRET_KEY
      : undefined) || process.env.SUPABASE_SECRET_KEY;

  if (!supabaseUrl || !secretKey) {
    const missing = [
      !supabaseUrl && "NEXT_PUBLIC_SUPABASE_URL",
      !secretKey && "SUPABASE_SECRET_KEY",
    ].filter(Boolean);

    throw new Error(
      `Supabase server environment variables are missing: ${missing.join(", ")}.`
    );
  }

  return createSupabaseClient(supabaseUrl, secretKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
