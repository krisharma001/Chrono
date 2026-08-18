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
import { AuthProvider, useAuth } from '@/features/auth/AuthProvider';
import { AuthScreen } from '@/features/auth/components/AuthScreen';
import { useSettingsStore } from '@/state/stores/useSettingsStore';

function AppShell() {
  const { scheme, color } = useTheme();
  const { status } = useAuth();

  // Private schedule data is never rendered before authentication resolves.
  if (status === 'checking' || status === 'signedOut') {
    return (
      <>
        <StatusBar style={scheme === 'dark' ? 'light' : 'dark'} />
        <AuthScreen />
      </>
    );
  }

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
          <AuthProvider>
            <AppShell />
          </AuthProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
