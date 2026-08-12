/**
 * Semantic color tokens.
 * Spec: docs/03-design-system.md, docs/23-design-tokens.md
 *
 * Rules:
 * - Components use semantic tokens only, never raw hex values.
 * - Light and dark values are maintained together.
 * - Glass surfaces always ship a Reduce Transparency solid fallback.
 */

export type ColorSchemeName = 'light' | 'dark';

export type CategoryKey =
  | 'work'
  | 'study'
  | 'health'
  | 'fitness'
  | 'personal'
  | 'meetings'
  | 'travel'
  | 'finance'
  | 'shopping'
  | 'reading'
  | 'entertainment';

export type PriorityKey = 'low' | 'medium' | 'high' | 'critical';

export type ColorTokens = {
  background: {
    primary: string;
    secondary: string;
    elevated: string;
    focus: string;
  };
  surface: {
    glass: string;
    glassStrong: string;
    /** Reduce Transparency replacements. */
    solid: string;
    elevated: string;
    warning: string;
    destructive: string;
    ai: string;
    /** Very quiet fill used for free time regions and skeletons. */
    quiet: string;
  };
  text: {
    primary: string;
    secondary: string;
    tertiary: string;
    disabled: string;
    inverse: string;
    destructive: string;
    onAccent: string;
  };
  border: {
    subtle: string;
    default: string;
    strong: string;
    glassHighlight: string;
  };
  accent: {
    primary: string;
    success: string;
    warning: string;
    danger: string;
    ai: string;
  };
  category: Record<CategoryKey, string>;
  priority: Record<PriorityKey, string>;
  status: {
    active: string;
    completed: string;
    overdue: string;
    conflict: string;
    pendingSync: string;
    offline: string;
    readOnly: string;
    aiSuggested: string;
  };
};

const light: ColorTokens = {
  background: {
    primary: '#F6F7FB',
    secondary: '#EDEFF6',
    elevated: '#FFFFFF',
    focus: '#F2F4F9',
  },
  surface: {
    glass: 'rgba(255,255,255,0.68)',
    glassStrong: 'rgba(255,255,255,0.86)',
    solid: '#FFFFFF',
    elevated: '#FFFFFF',
    warning: 'rgba(245,158,11,0.12)',
    destructive: 'rgba(220,38,38,0.10)',
    ai: 'rgba(99,102,241,0.10)',
    quiet: 'rgba(15,23,42,0.04)',
  },
  text: {
    primary: '#0F172A',
    secondary: '#475569',
    tertiary: '#7A8699',
    disabled: '#A6B0BF',
    inverse: '#FFFFFF',
    destructive: '#B42318',
    onAccent: '#FFFFFF',
  },
  border: {
    subtle: 'rgba(15,23,42,0.06)',
    default: 'rgba(15,23,42,0.10)',
    strong: 'rgba(15,23,42,0.18)',
    glassHighlight: 'rgba(255,255,255,0.75)',
  },
  accent: {
    primary: '#2E6BE6',
    success: '#0F9D58',
    warning: '#C77700',
    danger: '#D92D20',
    ai: '#5B5BD6',
  },
  category: {
    work: '#2E6BE6',
    study: '#7C3AED',
    health: '#0EA5A5',
    fitness: '#E8590C',
    personal: '#DB2777',
    meetings: '#4F46E5',
    travel: '#0284C7',
    finance: '#15803D',
    shopping: '#B45309',
    reading: '#9333EA',
    entertainment: '#DC2626',
  },
  priority: {
    low: '#7A8699',
    medium: '#2E6BE6',
    high: '#C77700',
    critical: '#D92D20',
  },
  status: {
    active: '#2E6BE6',
    completed: '#0F9D58',
    overdue: '#D92D20',
    conflict: '#C77700',
    pendingSync: '#7A8699',
    offline: '#7A8699',
    readOnly: '#7A8699',
    aiSuggested: '#5B5BD6',
  },
};

const dark: ColorTokens = {
  background: {
    primary: '#0B0F17',
    secondary: '#111725',
    elevated: '#161D2B',
    focus: '#070A11',
  },
  surface: {
    glass: 'rgba(28,35,50,0.62)',
    glassStrong: 'rgba(24,31,45,0.86)',
    solid: '#161D2B',
    elevated: '#1B2434',
    warning: 'rgba(245,158,11,0.16)',
    destructive: 'rgba(248,113,113,0.14)',
    ai: 'rgba(129,140,248,0.16)',
    quiet: 'rgba(255,255,255,0.05)',
  },
  text: {
    primary: '#F3F6FC',
    secondary: '#AFBACC',
    tertiary: '#8593A8',
    disabled: '#5D6B80',
    inverse: '#0B0F17',
    destructive: '#FF8A80',
    onAccent: '#FFFFFF',
  },
  border: {
    subtle: 'rgba(255,255,255,0.06)',
    default: 'rgba(255,255,255,0.10)',
    strong: 'rgba(255,255,255,0.18)',
    glassHighlight: 'rgba(255,255,255,0.10)',
  },
  accent: {
    primary: '#5A9BFF',
    success: '#3DD68C',
    warning: '#F5A524',
    danger: '#FF6B6B',
    ai: '#A5A6FF',
  },
  category: {
    work: '#5A9BFF',
    study: '#A78BFA',
    health: '#2DD4BF',
    fitness: '#FB923C',
    personal: '#F472B6',
    meetings: '#818CF8',
    travel: '#38BDF8',
    finance: '#4ADE80',
    shopping: '#FBBF24',
    reading: '#C084FC',
    entertainment: '#FB7185',
  },
  priority: {
    low: '#8593A8',
    medium: '#5A9BFF',
    high: '#F5A524',
    critical: '#FF6B6B',
  },
  status: {
    active: '#5A9BFF',
    completed: '#3DD68C',
    overdue: '#FF6B6B',
    conflict: '#F5A524',
    pendingSync: '#8593A8',
    offline: '#8593A8',
    readOnly: '#8593A8',
    aiSuggested: '#A5A6FF',
  },
};

export const colorTokens: Record<ColorSchemeName, ColorTokens> = { light, dark };

/** Priority never relies on color alone — see docs/23-design-tokens.md. */
export const priorityMeta: Record<PriorityKey, { label: string; marker: string }> = {
  low: { label: 'Low priority', marker: '·' },
  medium: { label: 'Medium priority', marker: '=' },
  high: { label: 'High priority', marker: '!' },
  critical: { label: 'Critical priority', marker: '!!' },
};
