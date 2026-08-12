/**
 * IconButton primitive.
 * Spec: docs/21-component-library.md ("IconButton")
 *
 * Always requires an accessibility label, even though it is visually icon-only.
 */

import React, { useRef } from 'react';
import { Animated, Pressable, StyleSheet, type ViewStyle } from 'react-native';

import { haptic } from '@/design/haptics/haptics';
import { Icon, type IconName } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme/ThemeProvider';
import { minTouchTarget, radius, resolveDuration } from '@/design/tokens';

export type IconButtonProps = {
  name: IconName;
  /** Required: VoiceOver label. */
  label: string;
  onPress?: () => void;
  variant?: 'plain' | 'filled' | 'glass' | 'quiet';
  size?: number;
  iconSize?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  color?: string;
  disabled?: boolean;
  style?: ViewStyle;
};

export function IconButton({
  name,
  label,
  onPress,
  variant = 'plain',
  size = minTouchTarget,
  iconSize = 'lg',
  color,
  disabled = false,
  style,
}: IconButtonProps) {
  const { color: tokens, reduceMotion } = useTheme();
  const scale = useRef(new Animated.Value(1)).current;

  const animate = (to: number) => {
    Animated.timing(scale, {
      toValue: to,
      duration: resolveDuration('micro', reduceMotion),
      useNativeDriver: true,
    }).start();
  };

  const background =
    variant === 'filled'
      ? tokens.surface.elevated
      : variant === 'glass'
        ? tokens.surface.glass
        : variant === 'quiet'
          ? tokens.surface.quiet
          : 'transparent';

  return (
    <Animated.View style={[{ transform: [{ scale }] }, style]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPressIn={() => animate(0.94)}
        onPressOut={() => animate(1)}
        onPress={() => {
          haptic('press');
          onPress?.();
        }}
        style={{
          width: size,
          height: size,
          borderRadius: radius.full,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: background,
          borderWidth: variant === 'plain' ? 0 : StyleSheet.hairlineWidth * 1.5,
          borderColor: tokens.border.subtle,
          opacity: disabled ? 0.4 : 1,
        }}
      >
        <Icon name={name} size={iconSize} color={color ?? tokens.text.secondary} />
      </Pressable>
    </Animated.View>
  );
}
