import test from 'node:test';
import assert from 'node:assert';
import Application from '../src/models/Application.js';

test('company and role are required', () => {
  const error = new Application({}).validateSync();
  assert.ok(error.errors.company);
  assert.ok(error.errors.role);
});

test('unknown status is rejected', () => {
  const error = new Application({ company: 'A', role: 'B', status: 'Maybe' }).validateSync();
  assert.ok(error.errors.status);
});

test('valid data passes and status defaults to Applied', () => {
  const doc = new Application({ company: 'A', role: 'B' });
  assert.strictEqual(doc.validateSync(), undefined);
  assert.strictEqual(doc.status, 'Applied');
});
