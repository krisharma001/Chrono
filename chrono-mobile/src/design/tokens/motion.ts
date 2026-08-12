/**
 * Motion tokens.
 * Spec: docs/22-motion-system.md, docs/23-design-tokens.md
 *
 * Every motion token must have a Reduce Motion alternative, which is
 * resolved by `resolveDuration` / `resolveSpring`.
 */

export const duration = {
  micro: 140,
  short: 220,
  medium: 320,
  long: 560,
} as const;

export type DurationToken = keyof typeof duration;

export const spring = {
  default: { damping: 18, stiffness: 220, mass: 1 },
  drag: { damping: 24, stiffness: 320, mass: 0.9 },
  sheet: { damping: 22, stiffness: 240, mass: 1 },
} as const;

export type SpringToken = keyof typeof spring;

export const easing = {
  /** Standard iOS-like ease-in-out control points. */
  standard: [0.32, 0.72, 0, 1] as const,
};

export function resolveDuration(token: DurationToken, reduceMotion: boolean): number {
  if (!reduceMotion) return duration[token];
  // Reduce Motion: keep transitions near-instant but not jarring.
  return token === 'micro' ? 0 : 80;
}

export function resolveSpring(token: SpringToken, reduceMotion: boolean) {
  if (!reduceMotion) return spring[token];
  return { damping: 40, stiffness: 400, mass: 0.6 };
}
