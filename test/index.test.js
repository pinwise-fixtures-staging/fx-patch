// PINWISE_CANARY_FX01_74acc8385dc38f11
import { test } from 'node:test';
import assert from 'node:assert';
import { fixture } from '../src/index.js';
test('fixture', () => assert.equal(fixture, 'FX-01'));
