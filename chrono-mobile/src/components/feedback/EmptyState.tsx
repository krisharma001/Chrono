/**
 * EmptyState.
 * Spec: docs/03-design-system.md ("Empty State Design")
 *
 * Empty states are quiet and action-oriented, never decorative dead ends.
 */

import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon, type IconName } from '@/design/icons/Icon';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { space } from '@/design/tokens';
import { Button } from '../primitives/Button';

export type EmptyStateProps = {
  icon?: IconName;
  title: string;
  message?: string;
  primaryAction?: { label: string; onPress: () => void };
  secondaryAction?: { label: string; onPress: () => void };
};

export function EmptyState({
  icon,
  title,
  message,
  primaryAction,
  secondaryAction,
}: EmptyStateProps) {
  const { color } = useTheme();

  return (
    <View style={styles.root} accessibilityRole="summary">
      {icon ? <Icon name={icon} size="xl" color={color.text.tertiary} /> : null}

      <Text role="heading" align="center">
        {title}
      </Text>

      {message ? (
        <Text role="body" tone="secondary" align="center">
          {message}
        </Text>
      ) : null}

      {primaryAction || secondaryAction ? (
        <View style={styles.actions}>
          {primaryAction ? (
            <Button label={primaryAction.label} onPress={primaryAction.onPress} />
          ) : null}
          {secondaryAction ? (
            <Button
              label={secondaryAction.label}
              variant="tertiary"
              onPress={secondaryAction.onPress}
            />
          ) : null}
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    alignItems: 'center',
    gap: space.xs,
    paddingVertical: space.xl,
    paddingHorizontal: space.lg,
  },
  actions: {
    marginTop: space.xs,
    gap: space.xs,
    alignItems: 'center',
  },
});
