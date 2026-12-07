import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('datacloud-ts-ulid-monotonic', async () => {
  assert.equal(mod.encodeTime10(1767225600000).length, 10);
});
