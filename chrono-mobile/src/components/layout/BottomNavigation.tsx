/**
 * BottomNavigation + FloatingActionButton.
 * Spec: docs/05-navigation.md, docs/21-component-library.md
 *
 * Five persistent destinations with visible labels, floating glass material,
 * safe-area aware, plus a prominent creation action above the bar.
 */

import { usePathname, useRouter } from 'expo-router';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { haptic } from '@/design/haptics/haptics';
import { Icon, type IconName } from '@/design/icons/Icon';
import { Material } from '@/design/materials/Material';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { layer, minTouchTarget, radius, space } from '@/design/tokens';

type TabDefinition = {
  name: string;
  label: string;
  icon: IconName;
  path: string;
};

export const TABS: TabDefinition[] = [
  { name: 'index', label: 'Today', icon: 'today', path: '/' },
  { name: 'calendar', label: 'Calendar', icon: 'calendar', path: '/calendar' },
  { name: 'focus', label: 'Focus', icon: 'focus', path: '/focus' },
  { name: 'insights', label: 'Insights', icon: 'insights', path: '/insights' },
  { name: 'settings', label: 'Settings', icon: 'settings', path: '/settings' },
];

export type BottomNavigationProps = {
  onCreatePress: () => void;
  /** Hidden while a blocking focus session is running. */
  showCreateButton?: boolean;
};

export function BottomNavigation({
  onCreatePress,
  showCreateButton = true,
}: BottomNavigationProps) {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (tab: TabDefinition) =>
    tab.path === '/' ? pathname === '/' || pathname === '/index' : pathname.startsWith(tab.path);

  return (
    <View style={[styles.root, { paddingBottom: insets.bottom || space.xs }]} pointerEvents="box-none">
      {showCreateButton ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Create"
          accessibilityHint="Add a task, event, routine, reminder, or focus session"
          onPress={() => {
            haptic('press');
            onCreatePress();
          }}
          style={({ pressed }) => [
            styles.fab,
            {
              backgroundColor: color.accent.primary,
              transform: [{ scale: pressed ? 0.96 : 1 }],
              shadowColor: color.accent.primary,
            },
          ]}
        >
          <Icon name="plus" size="xl" color={color.text.onAccent} />
        </Pressable>
      ) : null}

      <Material variant="glassStrong" radius="lg" elevation="floating" style={styles.bar}>
        {TABS.map((tab) => {
          const active = isActive(tab);
          const tint = active ? color.accent.primary : color.text.tertiary;

          return (
            <Pressable
              key={tab.name}
              accessibilityRole="tab"
              accessibilityLabel={tab.label}
              accessibilityState={{ selected: active }}
              onPress={() => {
                if (active) return;
                haptic('press');
                // navigate (not push) so tab switching never stacks history.
                router.navigate(tab.path as never);
              }}

              style={styles.tab}
            >
              <Icon name={tab.icon} size="lg" color={tint} />
              <Text role="caption" color={tint} numberOfLines={1}>
                {tab.label}
              </Text>
            </Pressable>
          );
        })}
      </Material>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: space.md,
    zIndex: layer.floatingNavigation,
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: space.xs,
    paddingHorizontal: space.xxs,
  },
  tab: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    minHeight: minTouchTarget + 4,
    paddingVertical: space.xxs,
  },
  fab: {
    alignSelf: 'flex-end',
    width: 56,
    height: 56,
    borderRadius: radius.full,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.sm,
    zIndex: layer.floatingActionButton,
    shadowOpacity: 0.35,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 12,
  },
});
