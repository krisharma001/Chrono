/**
 * SafeAreaPage.
 * Spec: docs/03-design-system.md ("Safe Areas"), docs/21-component-library.md
 *
 * Every primary screen sits inside this so Dynamic Island, home indicator and
 * the floating navigation never overlap content.
 */

import React from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@/design/theme/ThemeProvider';
import { space } from '@/design/tokens';

/** Height reserved for the floating bottom navigation + FAB. */
export const BOTTOM_NAV_INSET = 92;

export type SafeAreaPageProps = {
  children: React.ReactNode;
  /** Focus mode uses the calmer focus background. */
  background?: 'primary' | 'secondary' | 'focus';
  edges?: { top?: boolean; bottom?: boolean };
  style?: ViewStyle;
};

export function SafeAreaPage({
  children,
  background = 'primary',
  edges = { top: true, bottom: false },
  style,
}: SafeAreaPageProps) {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[
        styles.root,
        {
          backgroundColor: color.background[background],
          paddingTop: edges.top ? insets.top : 0,
          paddingBottom: edges.bottom ? insets.bottom : 0,
        },
        style,
      ]}
    >
      {children}
    </View>
  );
}

export function useContentBottomInset(): number {
  const insets = useSafeAreaInsets();
  return insets.bottom + BOTTOM_NAV_INSET + space.md;
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
});
