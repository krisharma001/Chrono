/**
 * Root layout.
 * Spec: docs/05-navigation.md, docs/21-component-library.md ("AppShell")
 *
 * Owns providers only: gesture handler, safe area, theme, status bar and the
 * global toast host. Screen-specific logic never lives here.
 */

import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ToastHost } from '@/components/feedback/ToastHost';
import { ThemeProvider, useTheme } from '@/design/theme/ThemeProvider';
import { useSettingsStore } from '@/state/stores/useSettingsStore';

function AppShell() {
  const { scheme, color } = useTheme();

  return (
    <>
      <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: color.background.primary },
          animation: 'fade',
        }}
      />
      <ToastHost />
    </>
  );
}

export default function RootLayout() {
  const appearance = useSettingsStore((state) => state.appearance);
  const setAppearance = useSettingsStore((state) => state.setAppearance);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider preference={appearance} onPreferenceChange={setAppearance}>
          <AppShell />
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
