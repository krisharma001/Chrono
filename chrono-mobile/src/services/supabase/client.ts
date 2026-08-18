/**
 * Supabase client.
 * Spec: docs/07-authentication.md ("Security Requirements"), docs/20-api.md
 *
 * One lazily created client for the whole app. Sessions live in the device
 * keychain rather than AsyncStorage because they are bearer credentials for
 * private schedule data. Returns null when no backend is configured so the
 * local-first app keeps working.
 */

import 'react-native-url-polyfill/auto';

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

import { getSupabaseConfig, isSupabaseConfigured } from './config';
import type { Database } from './database.types';

export { isSupabaseConfigured };

/**
 * SecureStore rejects large values, and web has no keychain. Sessions are only
 * a few hundred bytes, so the keychain is the right home on device.
 */
const secureSessionStorage = {
  getItem: (key: string) => SecureStore.getItemAsync(key),
  setItem: (key: string, value: string) =>
    SecureStore.setItemAsync(key, value, {
      keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK,
    }),
  removeItem: (key: string) => SecureStore.deleteItemAsync(key),
};

// `undefined` means "not yet resolved"; `null` means "no backend configured".
let cachedClient: SupabaseClient<Database> | null | undefined;

export function getSupabaseClient(): SupabaseClient<Database> | null {
  if (cachedClient !== undefined) return cachedClient;

  const config = getSupabaseConfig();
  if (!config) {
    cachedClient = null;
    return cachedClient;
  }

  cachedClient = createClient<Database>(config.url, config.anonKey, {
    auth: {
      // Web falls back to the default storage; native uses the keychain.
      storage: Platform.OS === 'web' ? undefined : secureSessionStorage,
      autoRefreshToken: true,
      persistSession: true,
      // Deep links are handled explicitly in the auth service.
      detectSessionInUrl: false,
      flowType: 'pkce',
    },
  });

  return cachedClient;
}

/** Throws a user-safe error when a caller requires a backend. */
export function requireSupabaseClient(): SupabaseClient<Database> {
  const client = getSupabaseClient();
  if (!client) throw new Error('Cloud services are not configured for this build.');
  return client;
}
