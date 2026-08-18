/**
 * Auth session provider.
 * Spec: docs/07-authentication.md ("Session Management", "Pre-Authentication
 * State"), docs/24-state-management.md
 *
 * Owns session state only. Local task data is never cleared here, because the
 * docs require that a session problem must not lose a user's edits.
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Session } from '@supabase/supabase-js';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AppState } from 'react-native';

import { getSupabaseClient, isSupabaseConfigured } from '@/services/supabase/client';
import { storageKey } from '@/state/persistence/storage';

export type AuthStatus =
  /** Restoring a stored session. */
  | 'checking'
  /** Authentication required before the app shell renders. */
  | 'signedOut'
  | 'signedIn'
  /** Explicit local-only usage, or a build with no backend configured. */
  | 'localOnly';

type AuthContextValue = {
  configured: boolean;
  session: Session | null;
  status: AuthStatus;
  /** User chose "Explore First" — keep everything on device. */
  continueLocalOnly: () => Promise<void>;
  /** Leave local-only mode and show the sign-in screen again. */
  exitLocalOnly: () => Promise<void>;
};

const LOCAL_ONLY_KEY = storageKey('auth:local-only');

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [status, setStatus] = useState<AuthStatus>(
    isSupabaseConfigured ? 'checking' : 'localOnly',
  );

  useEffect(() => {
    const client = getSupabaseClient();
    // No backend configured: stay local-only, exactly as before Phase 4.
    if (!client) return;

    let active = true;

    void Promise.all([client.auth.getSession(), AsyncStorage.getItem(LOCAL_ONLY_KEY)])
      .then(([sessionResult, localOnly]) => {
        if (!active) return;
        const restored = sessionResult.data.session;
        setSession(restored);
        setStatus(restored ? 'signedIn' : localOnly === 'true' ? 'localOnly' : 'signedOut');
      })
      .catch(() => {
        // Never trap the user on a spinner if session restore fails.
        if (active) setStatus('signedOut');
      });

    const { data: authListener } = client.auth.onAuthStateChange((_event, nextSession) => {
      if (!active) return;
      setSession(nextSession);

      if (nextSession) {
        void AsyncStorage.removeItem(LOCAL_ONLY_KEY);
        setStatus('signedIn');
        return;
      }
      // A signed-out event must not override deliberate local-only usage.
      setStatus((current) => (current === 'localOnly' ? current : 'signedOut'));
    });

    // Refresh tokens only while the app is foregrounded.
    const appStateListener = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState === 'active') client.auth.startAutoRefresh();
      else client.auth.stopAutoRefresh();
    });

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
      appStateListener.remove();
    };
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      configured: isSupabaseConfigured,
      session,
      status,
      continueLocalOnly: async () => {
        await AsyncStorage.setItem(LOCAL_ONLY_KEY, 'true');
        setStatus('localOnly');
      },
      exitLocalOnly: async () => {
        await AsyncStorage.removeItem(LOCAL_ONLY_KEY);
        setStatus(session ? 'signedIn' : 'signedOut');
      },
    }),
    [session, status],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider.');
  return value;
}
