/**
 * CurrentTimeIndicator.
 * Spec: docs/09-today-screen.md ("Current Time Indicator"), docs/22-motion-system.md
 *
 * Line + leading dot + time label. Pulses subtly, unless Reduce Motion is on
 * (then position updates only).
 */

import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { layer, radius, space } from '@/design/tokens';
import { formatMinuteOfDay } from '@/utils/dates/dates';

export type CurrentTimeIndicatorProps = {
  minute: number;
  /** Absolute offset within the timeline canvas. */
  top: number;
  gutterWidth: number;
  use24HourTime?: boolean;
};

export function CurrentTimeIndicator({
  minute,
  top,
  gutterWidth,
  use24HourTime = false,
}: CurrentTimeIndicatorProps) {
  const { color, reduceMotion } = useTheme();
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (reduceMotion) {
      pulse.setValue(0);
      return;
    }

    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 1400, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 0, duration: 1400, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse, reduceMotion]);

  const dotScale = pulse.interpolate({ inputRange: [0, 1], outputRange: [1, 1.35] });
  const haloOpacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.35, 0] });

  return (
    <View
      accessibilityRole="text"
      accessibilityLabel={`Current time, ${formatMinuteOfDay(minute, use24HourTime)}`}
      pointerEvents="none"
      style={[styles.root, { top }]}
    >
      <View style={[styles.labelWrap, { width: gutterWidth }]}>
        <View style={[styles.label, { backgroundColor: color.accent.primary }]}>
          <Text role="caption" color={color.text.onAccent}>
            {formatMinuteOfDay(minute, use24HourTime)}
          </Text>
        </View>
      </View>

      <View style={styles.lineWrap}>
        <Animated.View
          style={[
            styles.halo,
            { backgroundColor: color.accent.primary, opacity: haloOpacity, transform: [{ scale: dotScale }] },
          ]}
        />
        <View style={[styles.dot, { backgroundColor: color.accent.primary }]} />
        <View style={[styles.line, { backgroundColor: color.accent.primary }]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    zIndex: layer.timelineOverlay,
  },
  labelWrap: {
    alignItems: 'flex-end',
    paddingRight: space.xs,
  },
  label: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: radius.sm,
  },
  lineWrap: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  halo: {
    position: 'absolute',
    left: -4,
    width: 16,
    height: 16,
    borderRadius: radius.full,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.full,
  },
  line: {
    flex: 1,
    height: 1.5,
  },
});
