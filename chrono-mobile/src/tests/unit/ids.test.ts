/**
 * Identifier tests.
 * Spec: docs/28-testing.md, docs/19-database.md ("Offline And Sync")
 *
 * Task and focus ids become Postgres `uuid` primary keys, so a malformed id
 * would fail on insert only after the user had already saved work offline.
 */

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { createUuid, isUuid } from '@/utils/ids/ids';
import { makeTask } from '@/state/stores/useTaskStore';

describe('createUuid', () => {
  it('produces a valid version 4 UUID', () => {
    assert.equal(isUuid(createUuid()), true);
  });

  it('sets the version and variant bits', () => {
    const uuid = createUuid();
    assert.equal(uuid[14], '4');
    assert.ok(['8', '9', 'a', 'b'].includes(uuid[19]!.toLowerCase()));
  });

  it('does not collide across many rapid calls', () => {
    // Ids are minted in tight loops during Quick Add and drag rescheduling.
    const ids = new Set(Array.from({ length: 5000 }, () => createUuid()));
    assert.equal(ids.size, 5000);
  });
});

describe('isUuid', () => {
  it('accepts a canonical UUID', () => {
    assert.equal(isUuid('f47ac10b-58cc-4372-a567-0e02b2c3d479'), true);
  });

  it('rejects the legacy prefixed id format', () => {
    // Pre-Phase 4 ids looked like this and are not insertable.
    assert.equal(isUuid('task_l3k2j1_4_a1b2c3'), false);
  });

  it('rejects malformed values', () => {
    assert.equal(isUuid(''), false);
    assert.equal(isUuid('not-a-uuid'), false);
    // Version 1 UUID.
    assert.equal(isUuid('f47ac10b-58cc-1372-a567-0e02b2c3d479'), false);
  });
});

describe('task identity', () => {
  it('assigns a database-compatible id to a new task', () => {
    const task = makeTask({ title: 'Draft roadmap' });
    assert.equal(isUuid(task.id), true);
  });

  it('marks new tasks pending so sync can pick them up', () => {
    const task = makeTask({ title: 'Draft roadmap' });
    assert.equal(task.syncState, 'pending');
  });
});
