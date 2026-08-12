/**
 * Card primitive.
 * Spec: docs/21-component-library.md ("Card"), docs/22-motion-system.md
 *
 * Pressable cards compress slightly on touch so they feel physical rather than
 * like static list rows.
 */

import React, { useRef } from 'react';
import { Animated, Pressable, type ViewStyle } from 'react-native';

import { Material, type MaterialVariant } from '@/design/materials/Material';
import { resolveDuration, space, type ElevationToken } from '@/design/tokens';
import { useTheme } from '@/design/theme/ThemeProvider';

export type CardProps = {
  children: React.ReactNode;
  variant?: MaterialVariant;
  elevation?: ElevationToken;
  padded?: boolean;
  style?: ViewStyle;
  onPress?: () => void;
  onLongPress?: () => void;
  accessibilityLabel?: string;
  accessibilityHint?: string;
};

export function Card({
  children,
  variant = 'glass',
  elevation = 'low',
  padded = true,
  style,
  onPress,
  onLongPress,
  accessibilityLabel,
  accessibilityHint,
}: CardProps) {
  const { reduceMotion } = useTheme();
  const scale = useRef(new Animated.Value(1)).current;

  const body = (
    <Material
      variant={variant}
      elevation={elevation}
      style={[padded ? { padding: space.md } : null, style]}
    >
      {children}
    </Material>
  );

  if (!onPress && !onLongPress) return body;

  const animate = (to: number) => {
    Animated.timing(scale, {
      toValue: to,
      duration: resolveDuration('micro', reduceMotion),
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        onPress={onPress}
        onLongPress={onLongPress}
        onPressIn={() => animate(0.985)}
        onPressOut={() => animate(1)}
      >
        {body}
      </Pressable>
    </Animated.View>
  );
}
