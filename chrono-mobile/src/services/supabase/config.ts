/**
 * Supabase configuration resolution.
 * Spec: docs/20-api.md, docs/26-development-rules.md
 *
 * Credentials come from EXPO_PUBLIC_* environment variables so no secret is
 * committed. When they are absent the app must stay fully usable in local-only
 * mode, so resolution returns null instead of throwing.
 */

export type SupabaseConfig = {
  url: string;
  anonKey: string;
};

/**
 * Validates and normalizes raw credential values.
 * Exported separately from `getSupabaseConfig` so it is testable without
 * depending on the bundler's environment inlining.
 */
export function resolveSupabaseConfig(
  url: string | undefined,
  anonKey: string | undefined,
): SupabaseConfig | null {
  const normalizedUrl = url?.trim().replace(/\/+$/, '');
  const normalizedKey = anonKey?.trim();

  if (!normalizedUrl || !normalizedKey) return null;

  // Reject placeholder values copied from .env.example.
  if (normalizedUrl.includes('your-project') || normalizedKey.startsWith('your-')) {
    return null;
  }

  let parsed: URL;
  try {
    parsed = new URL(normalizedUrl);
  } catch {
    return null;
  }

  const isLocal = parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1';
  if (parsed.protocol !== 'https:' && !isLocal) return null;

  return { url: normalizedUrl, anonKey: normalizedKey };
}

/**
 * Expo replaces direct `process.env.EXPO_PUBLIC_*` reads at build time, so
 * these must be referenced literally rather than through a dynamic lookup.
 */
export function getSupabaseConfig(): SupabaseConfig | null {
  return resolveSupabaseConfig(
    process.env.EXPO_PUBLIC_SUPABASE_URL,
    process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
  );
}

/** True when this build can talk to a backend at all. */
export const isSupabaseConfigured = getSupabaseConfig() !== null;
