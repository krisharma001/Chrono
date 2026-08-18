/**
 * Welcome / authentication screen.
 * Spec: docs/07-authentication.md ("Welcome Screen", "Error States",
 * "Loading States", "Accessibility Requirements")
 *
 * Calm doorway, not a wall: Apple first on iOS, then Google, then email.
 * Errors are recoverable and password reset copy never reveals whether an
 * account exists.
 */

import React, { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import { SafeAreaPage } from '@/components/layout/SafeAreaPage';
import { Button } from '@/components/primitives/Button';
import { TextField } from '@/components/primitives/TextField';
import { useTheme } from '@/design/theme/ThemeProvider';
import { Text } from '@/design/typography/Text';
import { space } from '@/design/tokens';
import { useAuth } from '../AuthProvider';
import {
  MIN_PASSWORD_LENGTH,
  authErrorMessage,
  sendPasswordReset,
  signInWithEmail,
  signInWithProvider,
  signUpWithEmail,
  type OAuthProvider,
} from '../authService';

type EmailMode = 'signIn' | 'signUp';

/** Which async action is in flight, so buttons cannot double-submit. */
type PendingAction = OAuthProvider | EmailMode | 'reset' | null;

export function AuthScreen() {
  const { color } = useTheme();
  const { status, continueLocalOnly } = useAuth();

  const [mode, setMode] = useState<EmailMode>('signIn');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [pending, setPending] = useState<PendingAction>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  if (status === 'checking') {
    return (
      <SafeAreaPage edges={{ top: true, bottom: true }} style={styles.centered}>
        <ActivityIndicator color={color.accent.primary} />
        <Text role="metadata" tone="secondary" accessibilityLiveRegion="polite">
          Checking session...
        </Text>
      </SafeAreaPage>
    );
  }

  const run = async (action: PendingAction, task: () => Promise<void>) => {
    setPending(action);
    setError(null);
    setNotice(null);
    try {
      await task();
    } catch (caught) {
      const provider =
        action === 'apple' || action === 'google' ? (action as OAuthProvider) : undefined;
      setError(authErrorMessage(caught, provider));
    } finally {
      setPending(null);
    }
  };

  const submitEmail = () =>
    run(mode, async () => {
      if (mode === 'signIn') {
        await signInWithEmail(email, password);
        return;
      }
      const needsVerification = await signUpWithEmail(email, password);
      if (needsVerification) {
        setNotice('Check your email to verify your account, then return to Chrono.');
      }
    });

  const emailReady = email.trim().length > 0 && password.length > 0;
  const busy = pending !== null;

  return (
    <SafeAreaPage edges={{ top: true, bottom: true }}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.heading}>
            <Text role="display">Chrono</Text>
            <Text role="body" tone="secondary">
              Chrono helps you plan time, not just tasks. Sign in for secure backup and sync
              across your devices.
            </Text>
          </View>

          <View style={styles.stack}>
            {/* Apple is the preferred first option on iOS. */}
            {Platform.OS === 'ios' ? (
              <Button
                label="Continue with Apple"
                variant="secondary"
                fullWidth
                disabled={busy}
                loading={pending === 'apple'}
                onPress={() => run('apple', () => signInWithProvider('apple').then(() => undefined))}
              />
            ) : null}
            <Button
              label="Continue with Google"
              variant="secondary"
              fullWidth
              disabled={busy}
              loading={pending === 'google'}
              onPress={() => run('google', () => signInWithProvider('google').then(() => undefined))}
            />
          </View>

          <View style={styles.dividerRow} importantForAccessibility="no-hide-descendants">
            <View style={[styles.divider, { backgroundColor: color.border.default }]} />
            <Text role="caption" tone="tertiary">
              or use email
            </Text>
            <View style={[styles.divider, { backgroundColor: color.border.default }]} />
          </View>

          <View style={styles.stack}>
            <TextField
              label="Email"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="email"
              keyboardType="email-address"
              textContentType="emailAddress"
              returnKeyType="next"
              editable={!busy}
            />
            <TextField
              label="Password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              autoCapitalize="none"
              autoComplete={mode === 'signIn' ? 'current-password' : 'new-password'}
              textContentType={mode === 'signIn' ? 'password' : 'newPassword'}
              returnKeyType="done"
              onSubmitEditing={submitEmail}
              editable={!busy}
              // Errors are associated with the field they belong to.
              error={error ?? undefined}
            />

            {mode === 'signUp' && !error ? (
              <Text role="caption" tone="tertiary">
                {`Use at least ${MIN_PASSWORD_LENGTH} characters.`}
              </Text>
            ) : null}

            {notice ? (
              <Text role="metadata" tone="secondary" accessibilityLiveRegion="polite">
                {notice}
              </Text>
            ) : null}

            <Button
              label={mode === 'signIn' ? 'Sign In' : 'Create Account'}
              fullWidth
              disabled={busy || !emailReady}
              loading={pending === mode}
              onPress={submitEmail}
            />

            <Button
              label={mode === 'signIn' ? 'Create an account' : 'I already have an account'}
              variant="tertiary"
              disabled={busy}
              onPress={() => {
                setMode((current) => (current === 'signIn' ? 'signUp' : 'signIn'));
                setError(null);
                setNotice(null);
              }}
            />

            {mode === 'signIn' ? (
              <Button
                label="Forgot Password"
                variant="tertiary"
                disabled={busy || email.trim().length === 0}
                loading={pending === 'reset'}
                onPress={() =>
                  run('reset', async () => {
                    await sendPasswordReset(email);
                    // Neutral copy avoids account enumeration.
                    setNotice(
                      'If an account exists for this email, reset instructions have been sent.',
                    );
                  })
                }
              />
            ) : null}
          </View>

          <View style={styles.stack}>
            <Button
              label="Explore First"
              variant="quiet"
              disabled={busy}
              onPress={() => void continueLocalOnly()}
            />
            <Text role="caption" tone="tertiary" align="center">
              Exploring keeps your plan on this device. You can connect an account later to sync
              it.
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaPage>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    // Keeps the form readable on iPad.
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: space.lg,
    paddingVertical: space.xl,
    gap: space.lg,
  },
  heading: {
    gap: space.xs,
  },
  stack: {
    gap: space.sm,
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  divider: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
  },
});
