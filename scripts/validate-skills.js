#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

const { validate } = require('./lib/validate-schema');
const { ROOT, loadSkills, missingSections } = require('./lib/pack');

const schemaPath = path.join(ROOT, 'schema', 'skill.schema.json');
const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
const skills = loadSkills();
const problems = [];

if (skills.length === 0) {
  problems.push('No skill folders found under skills/.');
}

skills.forEach((skill) => {
  const label = `skills/${skill.dirName}`;
  const schemaErrors = validate(skill.metadata, schema);
  schemaErrors.forEach((error) => problems.push(`${label}/skill.json ${error}`));

  if (skill.metadata.name !== skill.dirName) {
    problems.push(`${label}: metadata name "${skill.metadata.name}" must match folder name`);
  }

  const entrypoint = path.join(skill.directory, skill.metadata.entrypoint || 'SKILL.md');
  if (!fs.existsSync(entrypoint)) {
    problems.push(`${label}: missing entrypoint ${skill.metadata.entrypoint || 'SKILL.md'}`);
  } else if (fs.statSync(entrypoint).size < 500) {
    problems.push(`${label}: SKILL.md is too short to contain real instructions`);
  }

  missingSections(skill.instructions).forEach((heading) => {
    problems.push(`${label}/SKILL.md: missing required section "${heading}"`);
  });

  if (!/medical advice/i.test(skill.instructions)) {
    problems.push(`${label}/SKILL.md: must state that the skill does not provide medical advice`);
  }

  if (Array.isArray(skill.metadata.examples)) {
    skill.metadata.examples.forEach((relativePath) => {
      const fullPath = path.join(ROOT, relativePath);
      if (!fs.existsSync(fullPath)) {
        problems.push(`${label}: example not found at ${relativePath}`);
      }
    });
  }
});

if (problems.length > 0) {
  console.error(`Skill validation failed with ${problems.length} problem(s):`);
  problems.forEach((problem) => console.error(`  - ${problem}`));
  process.exitCode = 1;
} else {
  console.log(`Validated ${skills.length} skill(s) against schema/skill.schema.json.`);
  skills.forEach((skill) => console.log(`  ok  ${skill.metadata.name} ${skill.metadata.version}`));
}
