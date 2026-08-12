/**
 * Theme provider.
 * Spec: docs/03-design-system.md, docs/23-design-tokens.md
 *
 * Owns:
 * - Resolved color scheme (system / light / dark).
 * - Accessibility overrides (Reduce Motion, Reduce Transparency).
 * - Token access for all components.
 */

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AccessibilityInfo, useColorScheme } from 'react-native';

import {
  colorTokens,
  elevation as elevationFor,
  type ColorSchemeName,
  type ColorTokens,
  type ElevationStyle,
  type ElevationToken,
} from '../tokens';

export type AppearancePreference = 'system' | 'light' | 'dark';

export type Theme = {
  scheme: ColorSchemeName;
  color: ColorTokens;
  reduceMotion: boolean;
  reduceTransparency: boolean;
  elevation: (token: ElevationToken) => ElevationStyle;
};

type ThemeContextValue = Theme & {
  preference: AppearancePreference;
  setPreference: (next: AppearancePreference) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export type ThemeProviderProps = {
  children: React.ReactNode;
  preference?: AppearancePreference;
  onPreferenceChange?: (next: AppearancePreference) => void;
  /** Test override so unit tests never depend on device settings. */
  forceScheme?: ColorSchemeName;
};

export function ThemeProvider({
  children,
  preference: controlledPreference,
  onPreferenceChange,
  forceScheme,
}: ThemeProviderProps) {
  const systemScheme = useColorScheme();
  const [uncontrolledPreference, setUncontrolledPreference] =
    useState<AppearancePreference>('system');
  const [reduceMotion, setReduceMotion] = useState(false);
  const [reduceTransparency, setReduceTransparency] = useState(false);

  const preference = controlledPreference ?? uncontrolledPreference;

  useEffect(() => {
    let cancelled = false;

    AccessibilityInfo.isReduceMotionEnabled().then((value) => {
      if (!cancelled) setReduceMotion(value);
    });
    AccessibilityInfo.isReduceTransparencyEnabled?.().then((value) => {
      if (!cancelled) setReduceTransparency(Boolean(value));
    });

    const motionSub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    const transparencySub = AccessibilityInfo.addEventListener(
      'reduceTransparencyChanged',
      setReduceTransparency,
    );

    return () => {
      cancelled = true;
      motionSub?.remove();
      transparencySub?.remove();
    };
  }, []);

  const scheme: ColorSchemeName =
    forceScheme ?? (preference === 'system' ? (systemScheme === 'dark' ? 'dark' : 'light') : preference);

  const value = useMemo<ThemeContextValue>(
    () => ({
      scheme,
      color: colorTokens[scheme],
      reduceMotion,
      reduceTransparency,
      elevation: (token: ElevationToken) => elevationFor(token, scheme),
      preference,
      setPreference: (next) => {
        setUncontrolledPreference(next);
        onPreferenceChange?.(next);
      },
    }),
    [scheme, reduceMotion, reduceTransparency, preference, onPreferenceChange],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used inside <ThemeProvider>. See docs/03-design-system.md.');
  }
  return ctx;
}
