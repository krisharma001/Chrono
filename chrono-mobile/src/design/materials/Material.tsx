/**
 * Material surface.
 * Spec: docs/03-design-system.md ("Materials"), docs/21-component-library.md
 *
 * Glass variants automatically fall back to solid elevated surfaces when
 * Reduce Transparency is enabled. Hierarchy is preserved either way.
 */

import { BlurView } from 'expo-blur';
import React from 'react';
import { Platform, StyleSheet, View, type ViewProps, type ViewStyle } from 'react-native';

import { useTheme } from '../theme/ThemeProvider';
import { radius as radiusTokens, type ElevationToken } from '../tokens';

export type MaterialVariant =
  | 'background'
  | 'glass'
  | 'glassStrong'
  | 'elevated'
  | 'solid'
  | 'quiet'
  | 'warning'
  | 'destructive'
  | 'ai';

export type MaterialProps = ViewProps & {
  variant?: MaterialVariant;
  radius?: keyof typeof radiusTokens | number;
  elevation?: ElevationToken;
  bordered?: boolean;
  children?: React.ReactNode;
};

export function Material({
  variant = 'glass',
  radius = 'card',
  elevation: elevationToken = 'low',
  bordered = true,
  style,
  children,
  ...rest
}: MaterialProps) {
  const { color, scheme, reduceTransparency, elevation } = useTheme();
  const borderRadius = typeof radius === 'number' ? radius : radiusTokens[radius];
  const isGlass = variant === 'glass' || variant === 'glassStrong';
  const useBlur = isGlass && !reduceTransparency && Platform.OS !== 'web';

  const backgroundColor = (() => {
    switch (variant) {
      case 'background':
        return color.background.primary;
      case 'glass':
        return reduceTransparency ? color.surface.solid : color.surface.glass;
      case 'glassStrong':
        return reduceTransparency ? color.surface.elevated : color.surface.glassStrong;
      case 'elevated':
        return color.surface.elevated;
      case 'solid':
        return color.surface.solid;
      case 'quiet':
        return color.surface.quiet;
      case 'warning':
        return color.surface.warning;
      case 'destructive':
        return color.surface.destructive;
      case 'ai':
        return color.surface.ai;
      default:
        return color.surface.solid;
    }
  })();

  const borderColor = (() => {
    switch (variant) {
      case 'warning':
        return color.accent.warning;
      case 'destructive':
        return color.accent.danger;
      case 'ai':
        return color.accent.ai;
      case 'glass':
      case 'glassStrong':
        return reduceTransparency ? color.border.default : color.border.glassHighlight;
      default:
        return color.border.subtle;
    }
  })();

  const base: ViewStyle = {
    borderRadius,
    borderWidth: bordered ? StyleSheet.hairlineWidth * 1.5 : 0,
    borderColor,
    overflow: 'hidden',
    ...elevation(elevationToken),
  };

  if (useBlur) {
    return (
      <View style={[base, { backgroundColor: 'transparent' }, style]} {...rest}>
        <BlurView
          intensity={variant === 'glassStrong' ? 60 : 34}
          tint={scheme === 'dark' ? 'dark' : 'light'}
          style={StyleSheet.absoluteFill}
        />
        <View style={[StyleSheet.absoluteFill, { backgroundColor }]} pointerEvents="none" />
        {children}
      </View>
    );
  }

  return (
    <View style={[base, { backgroundColor }, style]} {...rest}>
      {children}
    </View>
  );
}
