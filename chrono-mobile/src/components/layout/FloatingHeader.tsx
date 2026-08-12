/**
 * FloatingHeader.
 * Spec: docs/09-today-screen.md ("Floating Header"), docs/03-design-system.md
 *
 * Compresses on scroll: the greeting collapses into the date while trailing
 * controls stay reachable.
 */

import React from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import { Material } from '@/design/materials/Material';
import { Text } from '@/design/typography/Text';
import { space } from '@/design/tokens';

export type FloatingHeaderProps = {
  /** Large greeting or screen title. */
  title: string;
  subtitle?: string;
  /** Collapsed label shown once the header compresses. */
  compactTitle?: string;
  trailing?: React.ReactNode;
  /** 0 = expanded, 1 = fully compressed. */
  progress?: Animated.AnimatedInterpolation<number> | number;
};

export function FloatingHeader({
  title,
  subtitle,
  compactTitle,
  trailing,
  progress = 0,
}: FloatingHeaderProps) {
  const isAnimated = typeof progress !== 'number';
  const collapsed = typeof progress === 'number' ? progress > 0.6 : false;

  const expandedOpacity = isAnimated
    ? (progress as Animated.AnimatedInterpolation<number>).interpolate({
        inputRange: [0, 0.7],
        outputRange: [1, 0],
        extrapolate: 'clamp',
      })
    : collapsed
      ? 0
      : 1;

  return (
    <Material variant="glass" radius="lg" elevation="low" style={styles.root}>
      <View style={styles.row}>
        <View style={styles.copy}>
          <Animated.View style={{ opacity: expandedOpacity }}>
            <Text role="title" numberOfLines={1}>
              {title}
            </Text>
          </Animated.View>

          {subtitle ? (
            <Text role="metadata" tone="secondary" numberOfLines={1}>
              {compactTitle && collapsed ? compactTitle : subtitle}
            </Text>
          ) : null}
        </View>

        {trailing ? <View style={styles.trailing}>{trailing}</View> : null}
      </View>
    </Material>
  );
}

const styles = StyleSheet.create({
  root: {
    marginHorizontal: space.md,
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  copy: {
    flex: 1,
    gap: 2,
  },
  trailing: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xxs,
  },
});
