/**
 * Spacing, radius, elevation, layer and icon tokens.
 * Spec: docs/23-design-tokens.md
 *
 * Components must never use arbitrary numeric spacing. Use these tokens.
 */

export const scale = {
  s4: 4,
  s8: 8,
  s12: 12,
  s16: 16,
  s20: 20,
  s24: 24,
  s28: 28,
  s32: 32,
  s40: 40,
  s48: 48,
  s64: 64,
  s80: 80,
  s96: 96,
} as const;

export const space = {
  none: 0,
  xxs: scale.s4,
  xs: scale.s8,
  sm: scale.s12,
  md: scale.s16,
  lg: scale.s24,
  xl: scale.s32,
  xxl: scale.s48,
  xxxl: scale.s64,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  card: 18,
  sheet: 28,
  full: 999,
} as const;

export const icon = {
  xs: 16,
  sm: 18,
  md: 20,
  lg: 24,
  xl: 28,
} as const;

/** Minimum touch target required by docs/21-component-library.md. */
export const hitSlop = { top: 8, bottom: 8, left: 8, right: 8 } as const;
export const minTouchTarget = 44;

/**
 * Layer order from docs/23-design-tokens.md.
 * Never use arbitrary zIndex values.
 */
export const layer = {
  background: 0,
  content: 1,
  timelineOverlay: 10,
  floatingNavigation: 20,
  floatingActionButton: 30,
  sheet: 40,
  toast: 50,
  modal: 60,
  systemOverlay: 70,
} as const;

export type ElevationToken = 'none' | 'low' | 'medium' | 'high' | 'floating';

export type ElevationStyle = {
  shadowColor: string;
  shadowOpacity: number;
  shadowRadius: number;
  shadowOffset: { width: number; height: number };
  elevation: number;
};

/**
 * Dark mode leans on borders and luminance instead of heavy shadows,
 * so elevation is resolved per scheme.
 */
export function elevation(token: ElevationToken, scheme: 'light' | 'dark'): ElevationStyle {
  const shadowColor = scheme === 'light' ? '#0B1020' : '#000000';
  const dim = scheme === 'light' ? 1 : 0.75;

  const map: Record<ElevationToken, Omit<ElevationStyle, 'shadowColor'>> = {
    none: { shadowOpacity: 0, shadowRadius: 0, shadowOffset: { width: 0, height: 0 }, elevation: 0 },
    low: { shadowOpacity: 0.06 * dim, shadowRadius: 6, shadowOffset: { width: 0, height: 2 }, elevation: 2 },
    medium: { shadowOpacity: 0.1 * dim, shadowRadius: 14, shadowOffset: { width: 0, height: 6 }, elevation: 6 },
    high: { shadowOpacity: 0.14 * dim, shadowRadius: 24, shadowOffset: { width: 0, height: 12 }, elevation: 12 },
    floating: { shadowOpacity: 0.18 * dim, shadowRadius: 30, shadowOffset: { width: 0, height: 16 }, elevation: 18 },
  };

  return { shadowColor, ...map[token] };
}
