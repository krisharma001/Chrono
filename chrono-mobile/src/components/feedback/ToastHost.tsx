/**
 * Toast host.
 * Spec: docs/21-component-library.md ("Toast"), docs/22-motion-system.md
 *
 * Brief, action-oriented, non-blocking. Auto-dismisses; Undo stays tappable
 * for the whole visible window.
 */

import React, { useEffect, useRef } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Material } from '@/design/materials/Material';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { layer, resolveDuration, space } from '@/design/tokens';
import { useUiStore } from '@/state/stores/useUiStore';

const VISIBLE_MS = 4200;

export function ToastHost() {
  const { color, reduceMotion } = useTheme();
  const insets = useSafeAreaInsets();
  const toast = useUiStore((state) => state.toast);
  const dismissToast = useUiStore((state) => state.dismissToast);
  const opacity = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(12)).current;

  useEffect(() => {
    if (!toast) return;

    const duration = resolveDuration('short', reduceMotion);
    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration, useNativeDriver: true }),
      Animated.timing(translate, { toValue: 0, duration, useNativeDriver: true }),
    ]).start();

    const timer = setTimeout(() => {
      Animated.parallel([
        Animated.timing(opacity, { toValue: 0, duration, useNativeDriver: true }),
        Animated.timing(translate, { toValue: 12, duration, useNativeDriver: true }),
      ]).start(() => dismissToast());
    }, VISIBLE_MS);

    return () => clearTimeout(timer);
  }, [toast, opacity, translate, reduceMotion, dismissToast]);

  if (!toast) return null;

  const accent =
    toast.tone === 'success'
      ? color.accent.success
      : toast.tone === 'warning'
        ? color.accent.warning
        : toast.tone === 'destructive'
          ? color.accent.danger
          : color.accent.primary;

  return (
    <Animated.View
      pointerEvents="box-none"
      style={[
        styles.root,
        // Sits above the floating navigation.
        { bottom: insets.bottom + 96, opacity, transform: [{ translateY: translate }] },
      ]}
    >
      <Material variant="glassStrong" elevation="high" radius="lg" style={styles.toast}>
        <View style={[styles.accent, { backgroundColor: accent }]} />

        <Text role="body" style={styles.message} numberOfLines={2}>
          {toast.message}
        </Text>

        {toast.actionLabel && toast.action ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={toast.actionLabel}
            onPress={() => {
              toast.action?.();
              dismissToast();
            }}
            style={styles.action}
          >
            <Text role="button" color={color.accent.primary}>
              {toast.actionLabel}
            </Text>
          </Pressable>
        ) : null}
      </Material>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    left: space.md,
    right: space.md,
    zIndex: layer.toast,
  },
  toast: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: space.sm,
    paddingHorizontal: space.sm,
    gap: space.sm,
  },
  accent: {
    width: 3,
    alignSelf: 'stretch',
    borderRadius: 2,
  },
  message: {
    flex: 1,
  },
  action: {
    paddingHorizontal: space.xs,
    minHeight: 32,
    justifyContent: 'center',
  },
});
