import { createClient, type SupabaseClient } from "@supabase/supabase-js";

let client: SupabaseClient | null | undefined;

/**
 * Cookie-free, anonymous Supabase client for public reads: prices,
 * testimonials, dealers, vacancies, projects, resources, gallery.
 *
 * It sees exactly what a signed-out visitor sees (the `public_read_*` RLS
 * policies), and because it never touches `cookies()` the pages that use it
 * can be prerendered and served from the CDN instead of being rendered on
 * every request. Admin actions call `revalidatePath` so edits still show up
 * straight away.
 *
 * Never use it for anything user-specific: orders, accounts, saved details.
 * Those need the cookie-aware client in `./server`.
 */
export function createPublicClient(): SupabaseClient | null {
  if (client !== undefined) return client;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  client =
    url && anonKey
      ? createClient(url, anonKey, {
          auth: {
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false,
          },
        })
      : null;
  return client;
}
