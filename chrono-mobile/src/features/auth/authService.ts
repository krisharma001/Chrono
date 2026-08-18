/**
 * Authentication service.
 * Spec: docs/07-authentication.md
 *
 * Wraps the provider flows the docs require (Apple, Google, email) and maps
 * raw provider errors onto the exact user-facing copy from the spec. Raw
 * server errors are never surfaced to the UI.
 */

import type { Session } from '@supabase/supabase-js';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';

import { requireSupabaseClient } from '@/services/supabase/client';

export type OAuthProvider = 'apple' | 'google';

/** Minimum length surfaced before submission (docs: "Use at least 8 characters."). */
export const MIN_PASSWORD_LENGTH = 8;

const PROVIDER_LABEL: Record<OAuthProvider, string> = {
  apple: 'Apple',
  google: 'Google',
};

/**
 * Maps an error onto recoverable, non-enumerating copy from
 * docs/07-authentication.md ("Error States").
 */
export function authErrorMessage(error: unknown, provider?: OAuthProvider): string {
  const raw = error instanceof Error ? error.message.toLowerCase() : '';

  if (raw.includes('not configured')) {
    return 'Cloud services are not configured for this build.';
  }
  if (raw.includes('invalid login credentials') || raw.includes('invalid credentials')) {
    return 'Email or password is incorrect.';
  }
  if (raw.includes('already registered') || raw.includes('already exists')) {
    return 'An account already exists with this email.';
  }
  if (raw.includes('email not confirmed')) {
    return 'Check your email to verify your account before signing in.';
  }
  if (raw.includes('password') && (raw.includes('least') || raw.includes('short'))) {
    return `Use at least ${MIN_PASSWORD_LENGTH} characters.`;
  }
  if (raw.includes('rate limit') || raw.includes('too many')) {
    return 'Too many attempts. Try again in a few minutes.';
  }
  if (raw.includes('network') || raw.includes('fetch') || raw.includes('offline')) {
    return 'You are offline. Connect to the internet to sign in.';
  }
  if (provider) {
    return `${PROVIDER_LABEL[provider]} sign-in is unavailable right now.`;
  }
  return 'Could not sign in. Try again or use another method.';
}

export async function signInWithEmail(email: string, password: string): Promise<void> {
  const { error } = await requireSupabaseClient().auth.signInWithPassword({
    email: email.trim(),
    password,
  });
  if (error) throw error;
}

/** Returns true when email verification is still required. */
export async function signUpWithEmail(email: string, password: string): Promise<boolean> {
  if (password.length < MIN_PASSWORD_LENGTH) {
    throw new Error(`Password must be at least ${MIN_PASSWORD_LENGTH} characters.`);
  }

  const { data, error } = await requireSupabaseClient().auth.signUp({
    email: email.trim(),
    password,
    options: { emailRedirectTo: Linking.createURL('auth/confirm') },
  });
  if (error) throw error;

  // No session means a confirmation email was sent.
  return data.session === null;
}

/**
 * Always resolves for a well-formed request so the UI can show neutral copy
 * and avoid account enumeration.
 */
export async function sendPasswordReset(email: string): Promise<void> {
  const { error } = await requireSupabaseClient().auth.resetPasswordForEmail(email.trim(), {
    redirectTo: Linking.createURL('auth/reset-password'),
  });
  if (error) throw error;
}

/** Completes a PKCE or implicit callback returned by the auth browser session. */
async function completeOAuthCallback(callbackUrl: string): Promise<Session | null> {
  const client = requireSupabaseClient();
  const parsed = new URL(callbackUrl);

  const code = parsed.searchParams.get('code');
  if (code) {
    const { data, error } = await client.auth.exchangeCodeForSession(code);
    if (error) throw error;
    return data.session;
  }

  const fragment = new URLSearchParams(parsed.hash.replace(/^#/, ''));
  const accessToken = fragment.get('access_token');
  const refreshToken = fragment.get('refresh_token');
  if (!accessToken || !refreshToken) {
    throw new Error('Authentication callback did not include a session.');
  }

  const { data, error } = await client.auth.setSession({
    access_token: accessToken,
    refresh_token: refreshToken,
  });
  if (error) throw error;
  return data.session;
}

/**
 * Opens the provider flow. Cancellation is quiet per the docs, so it resolves
 * false rather than throwing.
 */
export async function signInWithProvider(provider: OAuthProvider): Promise<boolean> {
  const client = requireSupabaseClient();
  const redirectTo = Linking.createURL('auth/callback');

  const { data, error } = await client.auth.signInWithOAuth({
    provider,
    // Chrono presents the browser itself so the session can be exchanged here.
    options: { redirectTo, skipBrowserRedirect: true },
  });
  if (error) throw error;
  if (!data.url) throw new Error(`${PROVIDER_LABEL[provider]} sign-in is unavailable right now.`);

  const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
  if (result.type !== 'success') return false; // cancel / dismiss

  await completeOAuthCallback(result.url);
  return true;
}

export async function signOut(): Promise<void> {
  const { error } = await requireSupabaseClient().auth.signOut();
  if (error) throw error;
}
