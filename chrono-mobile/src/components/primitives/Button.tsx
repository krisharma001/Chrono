/**
 * Button primitive.
 * Spec: docs/21-component-library.md ("Button"), docs/22-motion-system.md
 *
 * - 44pt minimum touch target.
 * - Press motion: slight scale down, respects Reduce Motion.
 * - Optional haptic feedback.
 */

import React, { useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  StyleSheet,
  View,
  type PressableProps,
  type ViewStyle,
} from 'react-native';

import { haptic } from '@/design/haptics/haptics';
import { Icon, type IconName } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { minTouchTarget, radius, resolveDuration, space } from '@/design/tokens';

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary' | 'destructive' | 'glass' | 'quiet';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonProps = Omit<PressableProps, 'style' | 'children'> & {
  label: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: IconName;
  iconTrailing?: IconName;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  hapticOnPress?: boolean;
};

export function Button({
  label,
  variant = 'primary',
  size = 'md',
  icon,
  iconTrailing,
  loading = false,
  fullWidth = false,
  disabled,
  style,
  hapticOnPress = true,
  onPress,
  ...rest
}: ButtonProps) {
  const { color, reduceMotion } = useTheme();
  const scale = useRef(new Animated.Value(1)).current;
  const isDisabled = Boolean(disabled) || loading;

  const animate = (to: number) => {
    Animated.timing(scale, {
      toValue: to,
      duration: resolveDuration('micro', reduceMotion),
      useNativeDriver: true,
    }).start();
  };

  const palette: Record<ButtonVariant, { bg: string; fg: string; border: string }> = {
    primary: { bg: color.accent.primary, fg: color.text.onAccent, border: 'transparent' },
    secondary: { bg: color.surface.elevated, fg: color.text.primary, border: color.border.default },
    tertiary: { bg: 'transparent', fg: color.accent.primary, border: 'transparent' },
    destructive: { bg: color.accent.danger, fg: color.text.onAccent, border: 'transparent' },
    glass: { bg: color.surface.glass, fg: color.text.primary, border: color.border.glassHighlight },
    quiet: { bg: color.surface.quiet, fg: color.text.secondary, border: 'transparent' },
  };

  const heights: Record<ButtonSize, number> = { sm: 36, md: minTouchTarget, lg: 52 };
  const paddings: Record<ButtonSize, number> = { sm: space.sm, md: space.md, lg: space.lg };
  const tone = palette[variant];

  return (
    <Animated.View style={[{ transform: [{ scale }] }, fullWidth ? { alignSelf: 'stretch' } : null]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled: isDisabled, busy: loading }}
        disabled={isDisabled}
        onPressIn={() => animate(0.97)}
        onPressOut={() => animate(1)}
        onPress={(event) => {
          if (hapticOnPress) haptic('press');
          onPress?.(event);
        }}
        style={[
          styles.base,
          {
            minHeight: heights[size],
            paddingHorizontal: paddings[size],
            borderRadius: radius.full,
            backgroundColor: tone.bg,
            borderColor: tone.border,
            borderWidth: tone.border === 'transparent' ? 0 : StyleSheet.hairlineWidth * 1.5,
            opacity: isDisabled ? 0.5 : 1,
          },
          style,
        ]}
        {...rest}
      >
        {loading ? (
          <ActivityIndicator size="small" color={tone.fg} />
        ) : (
          <View style={styles.content}>
            {icon ? <Icon name={icon} size="md" color={tone.fg} /> : null}
            <Text role="button" color={tone.fg} numberOfLines={1}>
              {label}
            </Text>
            {iconTrailing ? <Icon name={iconTrailing} size="md" color={tone.fg} /> : null}
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
  },
});
