/**
 * Persistence adapter for Zustand stores.
 * Spec: docs/24-state-management.md ("Local Durable State")
 *
 * AsyncStorage keeps local durable state across restarts. Server sync arrives
 * in Phase 4; until then this layer *is* the source of truth (local-first).
 */

import AsyncStorage from '@react-native-async-storage/async-storage';
import { createJSONStorage, type PersistStorage } from 'zustand/middleware';

const NAMESPACE = 'chrono';

export function storageKey(name: string): string {
  return `${NAMESPACE}:${name}`;
}

export function createPersistStorage<T>(): PersistStorage<T> | undefined {
  return createJSONStorage<T>(() => AsyncStorage);
}
