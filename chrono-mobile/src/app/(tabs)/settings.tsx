/**
 * Settings screen.
 * Spec: docs/14-settings.md, docs/03-design-system.md ("Settings Design Language")
 *
 * Grouped, predictable, no visual experimentation. Destructive actions are
 * visually separated and confirmed.
 */

import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';

import { FloatingHeader } from '@/components/layout/FloatingHeader';
import { SafeAreaPage, useContentBottomInset } from '@/components/layout/SafeAreaPage';
import { Button } from '@/components/primitives/Button';
import { Card } from '@/components/primitives/Card';
import { SegmentedControl } from '@/components/primitives/SegmentedControl';
import { Toggle } from '@/components/primitives/Toggle';
import type { AppearancePreference } from '@/design/theme/ThemeProvider';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { space } from '@/design/tokens';
import { useAuth } from '@/features/auth/AuthProvider';
import { authErrorMessage, signOut } from '@/features/auth/authService';
import { useFocusStore } from '@/state/stores/useFocusStore';
import { useSettingsStore } from '@/state/stores/useSettingsStore';
import { useTaskStore } from '@/state/stores/useTaskStore';
import { useUiStore } from '@/state/stores/useUiStore';
import type { TimelineZoom } from '@/types/timeline';
import { formatHourLabel } from '@/utils/dates/dates';

const APPEARANCE_OPTIONS: { value: AppearancePreference; label: string }[] = [
  { value: 'system', label: 'System' },
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
];

const ZOOM_OPTIONS: { value: TimelineZoom; label: string }[] = [
  { value: 'compact', label: 'Compact' },
  { value: 'standard', label: 'Standard' },
  { value: 'detailed', label: 'Detailed' },
];

function SettingsGroup({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.group}>
      <Text role="metadata" tone="secondary" style={styles.groupTitle}>
        {title}
      </Text>
      <Card style={styles.groupCard}>{children}</Card>
    </View>
  );
}

export default function SettingsScreen() {
  const { color, reduceMotion, reduceTransparency, scheme } = useTheme();
  const bottomInset = useContentBottomInset();

  const settings = useSettingsStore();
  const tasks = useTaskStore((state) => state.tasks);
  const replaceAll = useTaskStore((state) => state.replaceAll);
  const clearHistory = useFocusStore((state) => state.clearHistory);
  const showToast = useUiStore((state) => state.showToast);

  const { configured, session, status, exitLocalOnly } = useAuth();
  const [signingOut, setSigningOut] = useState(false);

  const pendingCount = tasks.filter((task) => task.syncState === 'pending').length;

  const confirmSignOut = () => {
    const warnUnsynced =
      pendingCount > 0
        ? `Some changes have not synced yet. ${pendingCount} ${
            pendingCount === 1 ? 'change' : 'changes'
          } will stay on this device.`
        : 'Your plan stays on this device.';

    Alert.alert('Sign out of Chrono?', warnUnsynced, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          setSigningOut(true);
          try {
            await signOut();
            showToast({ message: 'Signed out.' });
          } catch (error) {
            showToast({ message: authErrorMessage(error), tone: 'warning' });
          } finally {
            setSigningOut(false);
          }
        },
      },
    ]);
  };

  const confirmClearData = () => {
    Alert.alert(
      'Delete all local data?',
      'This removes every task and focus session stored on this device. It cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            replaceAll([]);
            clearHistory();
            showToast({ message: 'Local data deleted.', tone: 'destructive' });
          },
        },
      ],
    );
  };

  return (
    <SafeAreaPage>
      <FloatingHeader title="Settings" subtitle="Preferences and account" />

      <ScrollView
        contentContainerStyle={[styles.content, { paddingBottom: bottomInset }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Account (docs/07-authentication.md "Sign Out Flow") */}
        {configured ? (
          <SettingsGroup title="Account">
            <View style={styles.row}>
              <Text role="body">Signed in as</Text>
              <Text role="metadata" tone="secondary" numberOfLines={1}>
                {session?.user.email ?? (status === 'localOnly' ? 'Local only' : 'Unknown')}
              </Text>
            </View>

            <View style={styles.divider} />

            {status === 'localOnly' ? (
              <>
                <Text role="caption" tone="secondary">
                  You are exploring without an account. Sign in to back up and sync your plan.
                </Text>
                <Button label="Sign In" onPress={() => void exitLocalOnly()} />
              </>
            ) : (
              <Button
                label="Sign Out"
                variant="secondary"
                loading={signingOut}
                onPress={confirmSignOut}
              />
            )}
          </SettingsGroup>
        ) : null}

        <SettingsGroup title="Appearance">
          <View style={styles.row}>
            <Text role="body">Theme</Text>
            <Text role="caption" tone="tertiary">
              Currently {scheme}
            </Text>
          </View>
          <SegmentedControl
            options={APPEARANCE_OPTIONS}
            value={settings.appearance}
            onChange={settings.setAppearance}
            accessibilityLabel="Appearance"
          />

          <View style={styles.divider} />

          <Text role="body">Timeline density</Text>
          <SegmentedControl
            options={ZOOM_OPTIONS}
            value={settings.timelineZoom}
            onChange={settings.setTimelineZoom}
            accessibilityLabel="Timeline density"
          />

          <View style={styles.divider} />

          <Toggle
            label="24-hour time"
            description="Show times as 14:30 instead of 2:30 PM"
            value={settings.use24HourTime}
            onValueChange={settings.setUse24HourTime}
          />
        </SettingsGroup>

        <SettingsGroup title="Planning">
          <View style={styles.row}>
            <Text role="body">Day starts</Text>
            <View style={styles.stepper}>
              <Button
                label="−"
                size="sm"
                variant="quiet"
                onPress={() =>
                  settings.setPlanningWindow(
                    Math.max(0, settings.dayStartHour - 1),
                    settings.dayEndHour,
                  )
                }
              />
              <Text role="metadata">{formatHourLabel(settings.dayStartHour, settings.use24HourTime)}</Text>
              <Button
                label="+"
                size="sm"
                variant="quiet"
                onPress={() =>
                  settings.setPlanningWindow(
                    Math.min(settings.dayEndHour - 1, settings.dayStartHour + 1),
                    settings.dayEndHour,
                  )
                }
              />
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text role="body">Day ends</Text>
            <View style={styles.stepper}>
              <Button
                label="−"
                size="sm"
                variant="quiet"
                onPress={() =>
                  settings.setPlanningWindow(
                    settings.dayStartHour,
                    Math.max(settings.dayStartHour + 1, settings.dayEndHour - 1),
                  )
                }
              />
              <Text role="metadata">{formatHourLabel(settings.dayEndHour, settings.use24HourTime)}</Text>
              <Button
                label="+"
                size="sm"
                variant="quiet"
                onPress={() =>
                  settings.setPlanningWindow(settings.dayStartHour, Math.min(24, settings.dayEndHour + 1))
                }
              />
            </View>
          </View>
        </SettingsGroup>

        <SettingsGroup title="AI">
          <Toggle
            label="AI assistance"
            description="Show summaries and suggestions. Chrono still works fully without it."
            value={settings.aiEnabled}
            onValueChange={settings.setAiEnabled}
          />
        </SettingsGroup>

        <SettingsGroup title="Notifications">
          <Toggle
            label="Task reminders"
            description="Reminders for upcoming tasks and focus sessions"
            value={settings.notificationsEnabled}
            onValueChange={(next) => {
              settings.setNotificationsEnabled(next);
              if (next) {
                showToast({
                  message: 'Notification permission is requested in a later milestone.',
                  tone: 'warning',
                });
              }
            }}
          />
        </SettingsGroup>

        <SettingsGroup title="Feedback">
          <Toggle
            label="Haptics"
            description="Tactile feedback for completion, drag, and focus events"
            value={settings.hapticsEnabled}
            onValueChange={settings.setHaptics}
          />
        </SettingsGroup>

        <SettingsGroup title="Accessibility">
          <View style={styles.row}>
            <Text role="body">Reduce Motion</Text>
            <Text role="metadata" tone="secondary">
              {reduceMotion ? 'On' : 'Off'}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text role="body">Reduce Transparency</Text>
            <Text role="metadata" tone="secondary">
              {reduceTransparency ? 'On' : 'Off'}
            </Text>
          </View>
          <Text role="caption" tone="tertiary">
            Chrono follows your system accessibility settings.
          </Text>
        </SettingsGroup>

        <SettingsGroup title="Data">
          <View style={styles.row}>
            <Text role="body">Stored tasks</Text>
            <Text role="metadata" tone="secondary">
              {tasks.length}
            </Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.row}>
            <Text role="body">Pending sync</Text>
            <Text role="metadata" tone="secondary">
              {status === 'signedIn' ? pendingCount : 'Local only'}
            </Text>
          </View>
          <Text role="caption" tone="tertiary">
            {status === 'signedIn'
              ? 'Your account is connected. Uploading local changes arrives in the next milestone.'
              : 'Everything is stored on this device.'}
          </Text>
        </SettingsGroup>

        {/* Destructive actions are visually separated. */}
        <View style={styles.group}>
          <Text role="metadata" color={color.text.destructive} style={styles.groupTitle}>
            Danger zone
          </Text>
          <Card variant="destructive" style={styles.groupCard}>
            <Text role="body">Delete all local data</Text>
            <Text role="caption" tone="secondary">
              Removes every task and focus session on this device.
            </Text>
            <Button label="Delete Local Data" variant="destructive" onPress={confirmClearData} />
          </Card>
        </View>
      </ScrollView>
    </SafeAreaPage>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingTop: space.md,
    gap: space.md,
  },
  group: {
    marginHorizontal: space.md,
    gap: space.xs,
  },
  groupTitle: {
    marginLeft: space.xs,
  },
  groupCard: {
    gap: space.sm,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 32,
    gap: space.sm,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(127,127,127,0.2)',
  },
});
