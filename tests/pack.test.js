'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const { validate } = require('../scripts/lib/validate-schema');
const { ROOT, loadSkills, missingSections, REQUIRED_SECTIONS } = require('../scripts/lib/pack');

const TEXT_EXTENSIONS = new Set(['.md', '.json', '.js', '.txt', '.yml', '.yaml']);

function read(relativePath) {
  return fs.readFileSync(path.join(ROOT, relativePath), 'utf8');
}

function walk(directory, files = []) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, files);
    } else if (TEXT_EXTENSIONS.has(path.extname(entry.name))) {
      files.push(fullPath);
    }
  }
  return files;
}

function stripCode(text) {
  return text
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`[^`]*`/g, '');
}

function localLinks(markdown) {
  const links = [];
  const pattern = /!?\[[^\]]*\]\(([^)]+)\)/g;
  let match;
  while ((match = pattern.exec(stripCode(markdown))) !== null) {
    let target = match[1].trim();
    if (target.startsWith('<') && target.endsWith('>')) {
      target = target.slice(1, -1);
    }
    if (/^(https?:|mailto:|tel:|#)/i.test(target)) continue;
    const withoutAnchor = target.split('#')[0].trim();
    if (withoutAnchor.length === 0) continue;
    if (withoutAnchor.includes('{') || withoutAnchor.includes('<')) continue;
    links.push({ target, file: markdown });
  }
  return links;
}

function wordCount(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

test('idea.md records a concrete problem and a build verdict', () => {
  const idea = read('idea.md');
  for (const label of ['Problem:', 'Who:', 'Today:', 'Alternatives:', 'Why this wins:']) {
    assert.ok(idea.includes(label), `idea.md is missing ${label}`);
  }
  assert.match(idea, /^VERDICT: BUILD$/m);
});

test('every skill.json validates against the JSON schema', () => {
  const schema = JSON.parse(read('schema/skill.schema.json'));
  const skills = loadSkills();
  assert.ok(skills.length >= 3, 'expected at least three skills');
  for (const skill of skills) {
    const errors = validate(skill.metadata, schema);
    assert.deepEqual(errors, [], `${skill.dirName} metadata errors:\n${errors.join('\n')}`);
  }
});

test('skill folders, entrypoints, and examples are present', () => {
  const skills = loadSkills();
  assert.deepEqual(
    skills.map((skill) => skill.dirName).sort(),
    ['medication-records', 'question-sheet', 'visit-summary']
  );
  for (const skill of skills) {
    assert.equal(skill.metadata.name, skill.dirName);
    assert.equal(skill.metadata.entrypoint, 'SKILL.md');
    assert.ok(fs.existsSync(skill.instructionsPath), `${skill.dirName} is missing SKILL.md`);
    assert.ok(fs.statSync(skill.instructionsPath).size > 500, `${skill.dirName} SKILL.md is too thin`);
    for (const example of skill.metadata.examples) {
      assert.ok(fs.existsSync(path.join(ROOT, example)), `${skill.dirName} references missing ${example}`);
    }
  }
});

test('every SKILL.md has the required sections and the medical-advice boundary', () => {
  for (const skill of loadSkills()) {
    assert.deepEqual(missingSections(skill.instructions), [], `${skill.dirName} is missing headings`);
    for (const heading of REQUIRED_SECTIONS) {
      assert.ok(skill.instructions.includes(heading), `${skill.dirName} missing ${heading}`);
    }
    assert.match(skill.instructions, /medical advice/i);
    assert.match(skill.instructions, /emergency services/i);
    assert.match(skill.instructions, /notes as data/i);
  }
});

test('metadata guardrails name the medical-advice and note-as-data boundaries', () => {
  for (const skill of loadSkills()) {
    assert.ok(skill.metadata.guardrails.length >= 3);
    assert.ok(
      skill.metadata.guardrails.some((rule) => /medical advice/i.test(rule)),
      `${skill.dirName} guardrails must mention medical advice`
    );
    assert.ok(
      skill.metadata.guardrails.some((rule) => /notes as data/i.test(rule)),
      `${skill.dirName} guardrails must treat notes as data`
    );
  }
});

test('README documents usage with copy-paste commands and credits Asdale Dynamics', () => {
  const readme = read('README.md');
  assert.match(readme, /^## Usage$/m);
  assert.match(readme, /node --test/);
  assert.match(readme, /node scripts\/validate-skills\.js/);
  assert.match(readme, /ollama create/);
  assert.match(readme, /Asdale Dynamics, LLC/);
  assert.match(readme, /## Credits/);
  assert.match(readme, /MIT License/);
});

test('LICENSE is MIT with the exact required copyright line', () => {
  const license = read('LICENSE');
  assert.match(license, /^MIT License$/m);
  assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'));
  assert.match(license, /THE SOFTWARE IS PROVIDED "AS IS"/);
});

test('all local Markdown links resolve', () => {
  const markdownFiles = walk(ROOT).filter((file) => file.endsWith('.md'));
  const failures = [];
  for (const file of markdownFiles) {
    const text = fs.readFileSync(file, 'utf8');
    const base = path.dirname(file);
    for (const link of localLinks(text)) {
      const withoutAnchor = link.target.split('#')[0].trim();
      const resolved = path.resolve(base, decodeURIComponent(withoutAnchor));
      if (!fs.existsSync(resolved)) {
        failures.push(`${path.relative(ROOT, file)} -> ${link.target}`);
      }
    }
  }
  assert.deepEqual(failures, [], `broken local links:\n${failures.join('\n')}`);
});

test('the documentation is substantial and each guide has real content', () => {
  const docsDirectory = path.join(ROOT, 'docs');
  const docs = fs
    .readdirSync(docsDirectory)
    .filter((name) => name.endsWith('.md'))
    .map((name) => path.join(docsDirectory, name));
  assert.ok(docs.length >= 3, 'expected at least three docs');
  const totals = docs.map((file) => wordCount(fs.readFileSync(file, 'utf8')));
  for (let index = 0; index < docs.length; index += 1) {
    assert.ok(totals[index] >= 400, `${path.basename(docs[index])} is too short`);
  }
  const total = totals.reduce((sum, count) => sum + count, 0);
  assert.ok(total >= 3000, `documentation has only ${total} words`);
});

test('examples are clearly fictional and free of unfinished markers', () => {
  const examples = walk(path.join(ROOT, 'examples')).filter((file) => file.endsWith('.md'));
  assert.ok(examples.length >= 6, 'expected at least six example files');
  for (const file of examples) {
    const text = fs.readFileSync(file, 'utf8');
    assert.match(
      text,
      /Fictional example/i,
      `${path.basename(file)} must be labeled fictional`
    );
    assert.ok(
      wordCount(text) >= 100,
      `${path.basename(file)} is too thin to be a useful example`
    );
  }
});

test('examples contain no obvious personal identifiers', () => {
  const patterns = [
    /\b\d{3}-\d{2}-\d{4}\b/,
    /[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/,
    /\b(?:\+?1[-. ]?)?\(?\d{3}\)?[-. ]\d{3}[-. ]\d{4}\b/
  ];
  const examples = walk(path.join(ROOT, 'examples')).filter((file) => file.endsWith('.md'));
  for (const file of examples) {
    const text = fs.readFileSync(file, 'utf8');
    for (const pattern of patterns) {
      assert.doesNotMatch(text, pattern, `${path.basename(file)} contains an identifier-like string`);
    }
  }
});

test('no GitHub Actions workflow files are present', () => {
  assert.equal(fs.existsSync(path.join(ROOT, '.github', 'workflows')), false);
});

test('no unfinished markers or filler text anywhere in the pack', () => {
  const offenders = [];
  const markers = ['TO' + 'DO', 'FIX' + 'ME', 'T' + 'BD'];
  const filler = ['lorem' + ' ipsum', 'coming' + ' soon', 'replace' + ' this', 'your' + ' name here'];
  const pattern = new RegExp(`\\b(${markers.join('|')})\\b|${filler.join('|')}`, 'i');
  for (const file of walk(ROOT)) {
    if (pattern.test(fs.readFileSync(file, 'utf8'))) {
      offenders.push(path.relative(ROOT, file));
    }
  }
  assert.deepEqual(offenders, []);
});

test('the pack stays offline and dependency-free', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.scripts.test, 'node --test');
  assert.equal(pkg.scripts.validate, 'node scripts/validate-skills.js');
  assert.equal(pkg.dependencies, undefined);
  assert.equal(pkg.devDependencies, undefined);
});

test('no obvious API keys or private keys are committed', () => {
  const offenders = [];
  const patterns = [
    /sk-[A-Za-z0-9]{20,}/,
    /ghp_[A-Za-z0-9]{20,}/,
    /AKIA[0-9A-Z]{16}/,
    /AIza[0-9A-Za-z_-]{35}/,
    /xox[baprs]-[A-Za-z0-9-]{10,}/,
    /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/
  ];
  for (const file of walk(ROOT)) {
    const text = fs.readFileSync(file, 'utf8');
    if (patterns.some((pattern) => pattern.test(text))) {
      offenders.push(path.relative(ROOT, file));
    }
  }
  assert.deepEqual(offenders, []);
});
