/**
 * Typography tokens.
 * Spec: docs/03-design-system.md, docs/23-design-tokens.md
 *
 * - Native iOS feel (system font stack).
 * - Time values use tabular figures so timers do not jump.
 * - No negative letter spacing defaults; legibility first.
 */

import { Platform, type TextStyle } from 'react-native';

export type TypographyRole =
    | 'display'
    | 'title'
    | 'heading'
    | 'body'
    | 'bodyStrong'
    | 'metadata'
    | 'caption'
    | 'timer'
    | 'button';

const systemFont = Platform.select({
    ios: 'System',
    android: 'sans-serif',
    default: 'System',
});

const tabular: TextStyle = {
    fontVariant: ['tabular-nums'],
};

export const typography: Record<TypographyRole, TextStyle> = {
    display: { fontFamily: systemFont, fontSize: 32, lineHeight: 38, fontWeight: '700' },
    title: { fontFamily: systemFont, fontSize: 24, lineHeight: 30, fontWeight: '700' },
    heading: { fontFamily: systemFont, fontSize: 17, lineHeight: 22, fontWeight: '600' },
    body: { fontFamily: systemFont, fontSize: 15, lineHeight: 21, fontWeight: '400' },
    bodyStrong: { fontFamily: systemFont, fontSize: 15, lineHeight: 21, fontWeight: '600' },
    metadata: { fontFamily: systemFont, fontSize: 13, lineHeight: 18, fontWeight: '500', ...tabular },
    caption: { fontFamily: systemFont, fontSize: 11, lineHeight: 15, fontWeight: '500', ...tabular },
    timer: { fontFamily: systemFont, fontSize: 56, lineHeight: 62, fontWeight: '300', ...tabular },
    button: { fontFamily: systemFont, fontSize: 15, lineHeight: 20, fontWeight: '600' },
};

/** Dynamic Type ceilings so layouts stay usable at large text sizes. */
export const maxFontSizeMultiplier: Record<TypographyRole, number> = {
    display: 1.6,
    title: 1.6,
    heading: 1.8,
    body: 2,
    bodyStrong: 2,
    metadata: 1.8,
    caption: 1.6,
    timer: 1.3,
    button: 1.6,
};
