/**
 * Supabase configuration tests.
 * Spec: docs/28-testing.md ("Security Testing"), docs/07-authentication.md
 *
 * Misresolved config is a security issue: a bad URL would send bearer tokens
 * somewhere unintended, and a placeholder value would strand the user on a
 * sign-in screen that cannot succeed.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { resolveSupabaseConfig } from '@/services/supabase/config';

const KEY = 'sb-publishable-abc123';

describe('resolveSupabaseConfig', () => {
  it('accepts a valid https project URL', () => {
    const config = resolveSupabaseConfig('https://abc.supabase.co', KEY);
    assert.deepEqual(config, { url: 'https://abc.supabase.co', anonKey: KEY });
  });

  it('trims whitespace and trailing slashes', () => {
    const config = resolveSupabaseConfig('  https://abc.supabase.co//  ', `  ${KEY}  `);
    assert.equal(config?.url, 'https://abc.supabase.co');
    assert.equal(config?.anonKey, KEY);
  });

  it('returns null when either value is missing', () => {
    assert.equal(resolveSupabaseConfig(undefined, KEY), null);
    assert.equal(resolveSupabaseConfig('https://abc.supabase.co', undefined), null);
    assert.equal(resolveSupabaseConfig('', ''), null);
  });

  it('returns null for whitespace-only values', () => {
    assert.equal(resolveSupabaseConfig('   ', '   '), null);
  });

  it('rejects placeholders copied from .env.example', () => {
    assert.equal(
      resolveSupabaseConfig('https://your-project.supabase.co', KEY),
      null,
    );
    assert.equal(
      resolveSupabaseConfig('https://abc.supabase.co', 'your-anon-or-publishable-key'),
      null,
    );
  });

  it('rejects plaintext http for remote hosts', () => {
    // Tokens must never travel unencrypted.
    assert.equal(resolveSupabaseConfig('http://abc.supabase.co', KEY), null);
  });

  it('allows http only for local development hosts', () => {
    assert.equal(resolveSupabaseConfig('http://localhost:54321', KEY)?.url, 'http://localhost:54321');
    assert.equal(resolveSupabaseConfig('http://127.0.0.1:54321', KEY)?.url, 'http://127.0.0.1:54321');
  });

  it('rejects malformed URLs', () => {
    assert.equal(resolveSupabaseConfig('not a url', KEY), null);
    assert.equal(resolveSupabaseConfig('abc.supabase.co', KEY), null);
  });
});
