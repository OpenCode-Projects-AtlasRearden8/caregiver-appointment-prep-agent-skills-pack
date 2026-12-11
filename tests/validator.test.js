'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const { validate } = require('../scripts/lib/validate-schema');
const { ROOT, loadSkills } = require('../scripts/lib/pack');

function schema() {
  return JSON.parse(fs.readFileSync(path.join(ROOT, 'schema', 'skill.schema.json'), 'utf8'));
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

test('the schema accepts the real skill metadata', () => {
  const errors = validate(loadSkills()[0].metadata, schema());
  assert.deepEqual(errors, []);
});

test('the schema rejects missing required fields', () => {
  const bad = clone(loadSkills()[0].metadata);
  delete bad.title;
  const errors = validate(bad, schema());
  assert.ok(errors.some((error) => error.includes('title')), errors.join('\n'));
});

test('the schema rejects extra fields', () => {
  const bad = clone(loadSkills()[0].metadata);
  bad.unexpected = 'not allowed';
  const errors = validate(bad, schema());
  assert.ok(errors.some((error) => error.includes('unexpected property')), errors.join('\n'));
});

test('the schema rejects malformed versions and example paths', () => {
  const badVersion = clone(loadSkills()[0].metadata);
  badVersion.version = '1.0';
  assert.ok(validate(badVersion, schema()).length > 0);

  const badExample = clone(loadSkills()[0].metadata);
  badExample.examples = ['notes.md'];
  assert.ok(validate(badExample, schema()).length > 0);
});

test('the schema rejects thin guardrails and input descriptions', () => {
  const bad = clone(loadSkills()[0].metadata);
  bad.guardrails = ['short'];
  bad.inputs[0].description = 'tiny';
  const errors = validate(bad, schema());
  assert.ok(errors.some((error) => error.includes('guardrails')), errors.join('\n'));
  assert.ok(errors.some((error) => error.includes('inputs')), errors.join('\n'));
});

test('the CLI validates the pack and exits cleanly', () => {
  const result = spawnSync(process.execPath, [path.join(ROOT, 'scripts', 'validate-skills.js')], {
    encoding: 'utf8'
  });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /Validated 3 skill\(s\)/);
});
