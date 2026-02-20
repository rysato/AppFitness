import { createServerClient } from '@supabase/ssr';
import { cookies } from 'next/headers';

/** Fetch com retry para evitar "TypeError: fetch failed" (Node.js / projeto pausado) */
function fetchWithRetry(
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<Response> {
  const maxRetries = 3;
  const retryDelay = (attempt: number) => 1000 * Math.pow(2, attempt);

  const attempt = (n: number): Promise<Response> =>
    fetch(input, init).catch((err) => {
      if (n >= maxRetries) throw err;
      return new Promise<Response>((r) =>
        setTimeout(() => attempt(n + 1).then(r), retryDelay(n))
      );
    });

  return attempt(0);
}

export async function createClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      global: { fetch: fetchWithRetry as typeof fetch },
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Server Component – ignore
          }
        },
      },
    }
  );
}
