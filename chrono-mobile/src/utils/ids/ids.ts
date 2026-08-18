/**
 * Client-generated identifiers.
 * Spec: docs/19-database.md ("Offline And Sync" — client-generated UUIDs)
 *
 * Every durable row uses a UUID so an offline-created record keeps the same
 * primary key once it reaches Postgres. No server round trip is required to
 * mint an id, and replaying a write is idempotent.
 */

/** RFC 4122 version 4 UUID. */
export function createUuid(): string {
  const cryptoRef = globalThis.crypto;

  if (typeof cryptoRef?.randomUUID === 'function') {
    return cryptoRef.randomUUID();
  }

  const bytes = new Uint8Array(16);
  if (typeof cryptoRef?.getRandomValues === 'function') {
    cryptoRef.getRandomValues(bytes);
  } else {
    for (let index = 0; index < bytes.length; index += 1) {
      bytes[index] = Math.floor(Math.random() * 256);
    }
  }

  // Set the version (4) and variant (10xx) bits.
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    hex.slice(12, 16),
    hex.slice(16, 20),
    hex.slice(20),
  ].join('-');
}

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/** True when a value can be sent to a Postgres `uuid` column. */
export function isUuid(value: string): boolean {
  return UUID_PATTERN.test(value);
}
