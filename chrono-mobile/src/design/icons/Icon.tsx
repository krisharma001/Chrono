/**
 * Icon component.
 * Spec: docs/21-component-library.md ("Icon"), docs/23-design-tokens.md
 *
 * Consistent stroke, tokenized sizes, accessibility-aware. Icons are drawn with
 * react-native-svg so stroke weight stays identical across the product.
 */

import React from 'react';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { useTheme } from '../theme/ThemeProvider';
import { icon as iconSize } from '../tokens';

export type IconName =
  | 'today'
  | 'calendar'
  | 'focus'
  | 'insights'
  | 'settings'
  | 'plus'
  | 'close'
  | 'check'
  | 'chevronLeft'
  | 'chevronRight'
  | 'chevronDown'
  | 'search'
  | 'sparkle'
  | 'play'
  | 'pause'
  | 'stop'
  | 'clock'
  | 'flag'
  | 'inbox'
  | 'trash'
  | 'warning'
  | 'undo'
  | 'bell'
  | 'user';

export type IconProps = {
  name: IconName;
  size?: keyof typeof iconSize | number;
  color?: string;
  strokeWidth?: number;
  label?: string;
};

const paths: Record<IconName, (stroke: string, sw: number) => React.ReactNode> = {
  today: (s, sw) => (
    <>
      <Rect x={3} y={4} width={18} height={17} rx={4} stroke={s} strokeWidth={sw} />
      <Path d="M3 9h18" stroke={s} strokeWidth={sw} strokeLinecap="round" />
      <Path d="M8 14h8" stroke={s} strokeWidth={sw} strokeLinecap="round" />
    </>
  ),
  calendar: (s, sw) => (
    <>
      <Rect x={3} y={4} width={18} height={17} rx={4} stroke={s} strokeWidth={sw} />
      <Path d="M8 2.5v3M16 2.5v3M3 9h18" stroke={s} strokeWidth={sw} strokeLinecap="round" />
    </>
  ),
  focus: (s, sw) => (
    <>
      <Circle cx={12} cy={12} r={8.5} stroke={s} strokeWidth={sw} />
      <Path d="M12 7.5V12l3 2" stroke={s} strokeWidth={sw} strokeLinecap="round" />
    </>
  ),
  insights: (s, sw) => (
    <>
      <Path d="M4 19V5" stroke={s} strokeWidth={sw} strokeLinecap="round" />
      <Path d="M4 19h16" stroke={s} strokeWidth={sw} strokeLinecap="round" />
      <Path d="M8 16v-4M13 16V8M18 16v-6" stroke={s} strokeWidth={sw} strokeLinecap="round" />
    </>
  ),
  settings: (s, sw) => (
    <>
      <Circle cx={12} cy={12} r={3} stroke={s} strokeWidth={sw} />
      <Path
        d="M12 3.5v2M12 18.5v2M4.9 7.5l1.8 1M17.3 15.5l1.8 1M4.9 16.5l1.8-1M17.3 8.5l1.8-1"
        stroke={s}
        strokeWidth={sw}
        strokeLinecap="round"
      />
    </>
  ),
  plus: (s, sw) => <Path d="M12 5v14M5 12h14" stroke={s} strokeWidth={sw} strokeLinecap="round" />,
  close: (s, sw) => (
    <Path d="M6 6l12 12M18 6L6 18" stroke={s} strokeWidth={sw} strokeLinecap="round" />
  ),
  check: (s, sw) => (
    <Path
      d="M5 12.5l4.2 4.2L19 7"
      stroke={s}
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  ),
  chevronLeft: (s, sw) => (
    <Path d="M14.5 5.5L8 12l6.5 6.5" stroke={s} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
  ),
  chevronRight: (s, sw) => (
    <Path d="M9.5 5.5L16 12l-6.5 6.5" stroke={s} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
  ),
  chevronDown: (s, sw) => (
    <Path d="M5.5 9.5L12 16l6.5-6.5" stroke={s} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
  ),
  search: (s, sw) => (
    <>
      <Circle cx={11} cy={11} r={6.5} stroke={s} strokeWidth={sw} />
      <Path d="M16 16l4 4" stroke={s} strokeWidth={sw} strokeLinecap="round" />
    </>
  ),
  sparkle: (s, sw) => (
    <>
      <Path
        d="M12 4l1.6 4.4L18 10l-4.4 1.6L12 16l-1.6-4.4L6 10l4.4-1.6L12 4z"
        stroke={s}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <Path d="M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z" stroke={s} strokeWidth={sw * 0.8} strokeLinejoin="round" />
    </>
  ),
  play: (s, sw) => (
    <Path d="M8 5.5l11 6.5-11 6.5v-13z" stroke={s} strokeWidth={sw} strokeLinejoin="round" />
  ),
  pause: (s, sw) => (
    <Path d="M9.5 5v14M14.5 5v14" stroke={s} strokeWidth={sw} strokeLinecap="round" />
  ),
  stop: (s, sw) => <Rect x={6} y={6} width={12} height={12} rx={3} stroke={s} strokeWidth={sw} />,
  clock: (s, sw) => (
    <>
      <Circle cx={12} cy={12} r={8.5} stroke={s} strokeWidth={sw} />
      <Path d="M12 7v5.2l3.4 2" stroke={s} strokeWidth={sw} strokeLinecap="round" />
    </>
  ),
  flag: (s, sw) => (
    <>
      <Path d="M6 3.5V21" stroke={s} strokeWidth={sw} strokeLinecap="round" />
      <Path d="M6 5h9.5l-1.5 3.5L15.5 12H6V5z" stroke={s} strokeWidth={sw} strokeLinejoin="round" />
    </>
  ),
  inbox: (s, sw) => (
    <>
      <Path d="M3.5 13l2.2-7A2 2 0 017.6 4.5h8.8a2 2 0 011.9 1.5l2.2 7" stroke={s} strokeWidth={sw} strokeLinejoin="round" />
      <Path d="M3.5 13h5l1 2.5h5l1-2.5h5v4.5a2 2 0 01-2 2h-13a2 2 0 01-2-2V13z" stroke={s} strokeWidth={sw} strokeLinejoin="round" />
    </>
  ),
  trash: (s, sw) => (
    <>
      <Path d="M4 7h16" stroke={s} strokeWidth={sw} strokeLinecap="round" />
      <Path d="M9 7V5.5a1.5 1.5 0 011.5-1.5h3A1.5 1.5 0 0115 5.5V7" stroke={s} strokeWidth={sw} strokeLinejoin="round" />
      <Path d="M6.5 7l.9 12a2 2 0 002 1.9h5.2a2 2 0 002-1.9l.9-12" stroke={s} strokeWidth={sw} strokeLinejoin="round" />
    </>
  ),
  warning: (s, sw) => (
    <>
      <Path
        d="M12 4.5l8.5 15h-17L12 4.5z"
        stroke={s}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <Path d="M12 10v4" stroke={s} strokeWidth={sw} strokeLinecap="round" />
      <Circle cx={12} cy={16.6} r={0.9} fill={s} />
    </>
  ),
  undo: (s, sw) => (
    <>
      <Path d="M4 9h9.5a5.5 5.5 0 010 11H9" stroke={s} strokeWidth={sw} strokeLinecap="round" />
      <Path d="M7.5 5L3.5 9l4 4" stroke={s} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  bell: (s, sw) => (
    <>
      <Path
        d="M6.5 16V10.5a5.5 5.5 0 1111 0V16l1.5 2.5H5L6.5 16z"
        stroke={s}
        strokeWidth={sw}
        strokeLinejoin="round"
      />
      <Path d="M10 21h4" stroke={s} strokeWidth={sw} strokeLinecap="round" />
    </>
  ),
  user: (s, sw) => (
    <>
      <Circle cx={12} cy={9} r={3.5} stroke={s} strokeWidth={sw} />
      <Path d="M5.5 20a6.5 6.5 0 0113 0" stroke={s} strokeWidth={sw} strokeLinecap="round" />
    </>
  ),
};

export function Icon({ name, size = 'lg', color, strokeWidth = 1.7, label }: IconProps) {
  const { color: tokens } = useTheme();
  const resolvedSize = typeof size === 'number' ? size : iconSize[size];
  const stroke = color ?? tokens.text.secondary;

  return (
    <Svg
      width={resolvedSize}
      height={resolvedSize}
      viewBox="0 0 24 24"
      fill="none"
      accessible={Boolean(label)}
      accessibilityRole={label ? 'image' : undefined}
      accessibilityLabel={label}
    >
      {paths[name](stroke, strokeWidth)}
    </Svg>
  );
}
