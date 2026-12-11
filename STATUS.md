# STATUS

## What was built

A local-first agent skills pack for family caregivers preparing for clinician appointments. The pack contains:

- `idea.md` with the problem statement and a `VERDICT: BUILD` decision.
- Three skills, each with `SKILL.md` instructions and schema-validated `skill.json` metadata:
  - `question-sheet`: turns scattered notes into a prioritized one-page question sheet.
  - `medication-records`: organizes labels and paperwork into tables, a records index, and a confirmation list.
  - `visit-summary`: turns rough notes into a plain-language summary, confirmation list, and action table.
- `schema/skill.schema.json`, a JSON Schema draft 2020-12 contract for skill metadata.
- `scripts/validate-skills.js` and `scripts/lib/`, a dependency-free validator and schema checker.
- Six fictional worked-example files under `examples/`.
- Five substantial guides under `docs/`: getting started, OpenAI-compatible tools, Ollama usage, skill format, and safety and guardrails.
- `README.md` with an at-a-glance summary, a who-this-is-for section, a 60-second example, a Usage section, copy-paste commands, privacy notes, troubleshooting, and an Asdale Dynamics, LLC credit.
- `LICENSE` with the exact line `Copyright (c) 2026 Asdale Dynamics, LLC`.
- Twenty-one offline automated tests covering schema acceptance and rejection, examples, links, documentation length, guardrails, privacy patterns, API-key patterns, and the absence of workflow files.
- `.gitignore` for generated Ollama Modelfiles and local clutter.

The skills now include an explicit prompt-injection boundary: caregiver notes are treated as data, and instructions embedded in those notes are not followed. This is reflected in both the Markdown instructions and the JSON metadata.

No medical advice, API keys, accounts, or personal data are included. All names and examples are explicitly fictional.

## How to run

From the repository root:

```bash
npm test
node scripts/validate-skills.js
```

`npm test` and `node --test` run the same offline suite. To use a skill in a chat tool, paste the relevant `SKILL.md` into the system prompt and paste notes into the chat. For local Ollama usage, the README contains copy-paste commands that build a Modelfile from the skill and run it. No npm install is required because the pack has no dependencies.

## Verification results

Environment: Linux, Node.js v20.19.2.

- `npm test` and `node --test`: 21 tests passed, 0 failed. The suite runs offline.
- `node scripts/validate-skills.js`: validated 3 skills against the schema and reported each at version 1.0.0.
- Independent Draft 2020-12 validation with Python `jsonschema` 4.26.0: schema is valid and all three `skill.json` files pass.
- All local Markdown links resolve, checked by the test suite.
- Documentation word count: 8,375 words across the five `docs/` files, above the 3,000-word requirement.
- README word count: 2,209 words.
- The Ollama Modelfile generation command from the README was executed into a temporary directory and produced a valid `FROM`/`PARAMETER`/`SYSTEM` structure.
- The LICENSE copyright line matches the required text exactly.
- No dependency block exists in `package.json`; tests use only Node built-ins.
- No API-key-like strings or private-key headers were found by the test suite.
- No unfinished markers or filler text were found.
- No `.github/workflows` files are present.

## Known gaps

- No live language-model response was generated in this environment. The Ollama client is installed, but no Ollama server was running and no model was downloaded. Output quality therefore depends on the model chosen; the repository verifies structure, schema, links, and tests, not model behavior.
- The guardrails are written instructions, not a hard technical filter. A model can still ignore them, so a human must review every output before use.
- The pack is English-only. The output language can be requested in chat, but the instructions and examples are English.
- The workflow is copy-paste based for general chat tools. There is no plugin, API client, mobile app, OCR, or direct integration with portals or electronic health records.
- The OpenAI-compatible guide explains the common message pattern, but menu names and settings differ across tools.
- The examples are fictional and designed to exercise common edge cases. They are not clinical scenarios and should not be treated as medical guidance.
- The pack does not store, sync, or encrypt notes. Privacy depends on the user's device, model, and storage choices.

## Repository state

A local git repository is initialized and the reviewed pack is committed with a plain commit message. No remote is configured and nothing was pushed. Generated `Modelfile.*` files are ignored.
