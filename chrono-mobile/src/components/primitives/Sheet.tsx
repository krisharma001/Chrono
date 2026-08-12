/**
 * Sheet primitive.
 * Spec: docs/21-component-library.md ("Sheet"), docs/05-navigation.md
 *
 * - Safe-area and keyboard aware.
 * - Accessible close action (never gesture-only).
 * - No modal stacking: one sheet at a time.
 */

import React from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Material } from '@/design/materials/Material';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { radius, space } from '@/design/tokens';
import { IconButton } from './IconButton';

export type SheetProps = {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  /** Sticky footer for primary actions. */
  footer?: React.ReactNode;
  /** Optional subtle status text, e.g. "Saved" / "Offline. Will sync later." */
  statusText?: string;
  scrollable?: boolean;
};

export function Sheet({
  visible,
  onClose,
  title,
  children,
  footer,
  statusText,
  scrollable = true,
}: SheetProps) {
  const { color } = useTheme();
  const insets = useSafeAreaInsets();

  const body = scrollable ? (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{ padding: space.md, gap: space.md }}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  ) : (
    <View style={{ padding: space.md, gap: space.md }}>{children}</View>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <View style={styles.root}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close"
          style={[styles.scrim, { backgroundColor: 'rgba(0,0,0,0.35)' }]}
          onPress={onClose}
        />

        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <Material
            variant="glassStrong"
            radius="sheet"
            elevation="floating"
            style={[styles.sheet, { paddingBottom: insets.bottom + space.md }]}
          >
            <View style={styles.grabberRow}>
              <View style={[styles.grabber, { backgroundColor: color.border.strong }]} />
            </View>

            <View style={styles.header}>
              <View style={styles.headerCopy}>
                <Text role="heading">{title}</Text>
                {statusText ? (
                  <Text role="caption" tone="tertiary">
                    {statusText}
                  </Text>
                ) : null}
              </View>
              <IconButton name="close" label="Close" variant="quiet" onPress={onClose} />
            </View>

            {body}

            {footer ? (
              <View style={[styles.footer, { borderTopColor: color.border.subtle }]}>{footer}</View>
            ) : null}
          </Material>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  scrim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },

  sheet: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    maxHeight: '88%',
  },
  grabberRow: {
    alignItems: 'center',
    paddingTop: space.xs,
  },
  grabber: {
    width: 40,
    height: 5,
    borderRadius: radius.full,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: space.md,
    paddingTop: space.xs,
    gap: space.sm,
  },
  headerCopy: {
    flex: 1,
    gap: 2,
  },
  footer: {
    paddingHorizontal: space.md,
    paddingTop: space.sm,
    borderTopWidth: StyleSheet.hairlineWidth * 1.5,
    gap: space.xs,
  },
});
