"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/types/database";

/**
 * One client per browser tab is enough; Supabase's browser client is
 * lightweight and safe to re-create, but we memoize it to avoid opening a
 * new realtime/auth listener on every render.
 */
let browserClient: ReturnType<typeof createBrowserClient<Database>> | undefined;

export function createClient() {
  if (browserClient) return browserClient;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    throw new Error(
      "Lipsesc NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY. Verifică .env.local."
    );
  }

  browserClient = createBrowserClient<Database>(url, anonKey);
  return browserClient;
}
