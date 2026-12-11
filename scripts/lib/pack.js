'use strict';

const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..', '..');
const SKILLS_DIR = path.join(ROOT, 'skills');
const REQUIRED_SECTIONS = [
  '## When to use',
  '## Inputs',
  '## Procedure',
  '## Output format',
  '## Guardrails',
  '## Worked example'
];

function skillDirectoryNames() {
  if (!fs.existsSync(SKILLS_DIR)) return [];
  return fs
    .readdirSync(SKILLS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

function loadSkills() {
  return skillDirectoryNames().map((dirName) => {
    const directory = path.join(SKILLS_DIR, dirName);
    const metadataPath = path.join(directory, 'skill.json');
    const instructionsPath = path.join(directory, 'SKILL.md');
    const metadata = JSON.parse(fs.readFileSync(metadataPath, 'utf8'));
    const instructions = fs.existsSync(instructionsPath)
      ? fs.readFileSync(instructionsPath, 'utf8')
      : '';
    return { dirName, directory, metadataPath, instructionsPath, metadata, instructions };
  });
}

function missingSections(instructions) {
  return REQUIRED_SECTIONS.filter((heading) => !instructions.includes(heading));
}

module.exports = {
  ROOT,
  SKILLS_DIR,
  REQUIRED_SECTIONS,
  skillDirectoryNames,
  loadSkills,
  missingSections
};
