# Skill Format and Schema

Every skill in this pack has two parts: a machine-checkable `skill.json` file and a human-readable `SKILL.md` file. The split keeps the metadata predictable for tests while leaving the instructions readable for a caregiver or a model.

This guide explains each part, how the validation works, and how to add a skill without breaking the pack.

## Folder anatomy

A skill lives in its own folder under `skills/`:

```text
skills/question-sheet/
├── SKILL.md
└── skill.json
```

The folder name and the `name` field must match exactly. The validator checks this. The folder must contain the entrypoint named in the metadata; in this pack the entrypoint is always `SKILL.md`.

## The metadata file

The metadata describes what the skill is, who made it, what it expects, and what it produces. It does not contain the instructions. Here is the actual metadata for the question-sheet skill:

```json
{
  "name": "question-sheet",
  "title": "Appointment Question Sheet",
  "description": "Turn scattered caregiver notes into a prioritized, printable one-page list of questions for a clinician visit, without offering medical advice.",
  "version": "1.0.0",
  "license": "MIT",
  "author": "Asdale Dynamics, LLC",
  "entrypoint": "SKILL.md",
  "compatibility": [
    "Any OpenAI-compatible chat tool",
    "Local Ollama models"
  ],
  "tags": [
    "caregiver",
    "appointments",
    "questions",
    "organizing"
  ],
  "inputs": [
    {
      "name": "scattered-notes",
      "description": "Freeform notes, texts, reminders, and worries collected before the visit.",
      "required": true
    },
    {
      "name": "appointment-details",
      "description": "Date, visit length, clinician name or role, and who will attend.",
      "required": false
    },
    {
      "name": "priorities",
      "description": "The one to three concerns that matter most to the caregiver.",
      "required": false
    }
  ],
  "outputs": [
    {
      "name": "one-page-question-sheet",
      "description": "Printable Markdown sheet with top questions, grouped questions, and items to bring.",
      "required": true
    },
    {
      "name": "open-questions",
      "description": "A short list of notes that need clarification before the visit.",
      "required": false
    }
  ],
  "guardrails": [
    "Does not diagnose, treat, or provide medical advice of any kind.",
    "Does not tell anyone to start, stop, or change a medication or dose.",
    "Redirects requests for medical decisions into questions for the clinician.",
    "Directs emergencies to local emergency services instead of continuing the task.",
    "Avoids inventing facts and marks uncertain details as uncertain."
  ],
  "examples": [
    "examples/scattered-notes.md",
    "examples/question-sheet-output.md"
  ]
}
```

### Field reference

| Field | Type | Rules | Purpose |
| --- | --- | --- | --- |
| `name` | string | Lowercase letters, digits, and hyphens; starts with a letter; 2 to 64 characters; must match folder name | Stable identifier |
| `title` | string | 3 to 80 characters | Human-facing name |
| `description` | string | 40 to 400 characters | One-sentence summary of the value and the boundary |
| `version` | string | Three numeric parts, such as `1.0.0` | Lets you revise without ambiguity |
| `license` | string | Must be `MIT` | Keeps licensing consistent with the repository |
| `author` | string | Must be `Asdale Dynamics, LLC` | Preserves the required credit |
| `entrypoint` | string | Must be `SKILL.md` | Tells a reader where the instructions are |
| `compatibility` | array | At least one non-empty string | Names the tool classes that can run the skill |
| `tags` | array | At least two unique lowercase tags | Supports search and grouping |
| `inputs` | array | At least one input object | Documents what the caregiver should supply |
| `outputs` | array | At least one output object | Documents what the model should return |
| `guardrails` | array | At least three strings, each at least 15 characters | Summarizes the safety boundaries |
| `examples` | array | At least two paths beginning with `examples/` and ending in `.md` | Points to fictional worked examples |

Each input or output object has exactly three fields:

- `name`: lowercase identifier with hyphens.
- `description`: at least 10 characters, written in plain language.
- `required`: `true` or `false`.

The schema forbids extra fields in the metadata and in each input or output object. That strictness is deliberate. A typo such as `output` instead of `outputs` should fail loudly, not disappear.

## The JSON schema

The contract lives in [schema/skill.schema.json](../schema/skill.schema.json). It uses JSON Schema draft 2020-12 and a small local definition for the input and output objects. The schema covers the subset of keywords this pack needs: `type`, `required`, `properties`, `additionalProperties`, `items`, `minItems`, `uniqueItems`, `minLength`, `maxLength`, `pattern`, `enum`, `const`, and local `$ref`.

The repository includes a dependency-free validator in [scripts/lib/validate-schema.js](../scripts/lib/validate-schema.js). It resolves local references, reports every error it finds with a path such as `$.inputs[0].name`, and does not call the network. The command-line wrapper is [scripts/validate-skills.js](../scripts/validate-skills.js).

Run it with:

```bash
node scripts/validate-skills.js
```

The wrapper also checks that the folder name matches the metadata name, that `SKILL.md` exists and is not trivially short, that the required headings are present, that the medical-advice disclaimer appears, and that every referenced example exists.

## The instruction file

`SKILL.md` is the prose the model receives. It should work even if the reader has never seen the pack. The test suite requires these headings, in this order:

1. `## When to use`
2. `## Inputs`
3. `## Procedure`
4. `## Output format`
5. `## Guardrails`
6. `## Worked example`

### When to use

Describe the situation in the caregiver's own language. Include two or three realistic phrasings, such as "I have a bag of pill bottles and a folder of papers." Say when not to use the skill, especially for emergencies.

### Inputs

List required and optional inputs. State what to do when something is missing: ask at most a small number of questions, then proceed with labeled gaps. This prevents the model from stalling or inventing.

### Procedure

Write numbered steps. Use verbs. Tell the model what to extract, how to group it, what to prioritize, and what to leave out. Put the hard rules here as well as in the guardrails, because models sometimes follow procedure more closely than a general warning.

### Output format

Provide an exact Markdown template in a fenced code block. Use headings that a caregiver can scan. Add rules after the template: every item must be a question, unclear fields must say "unclear," and empty sections should be removed rather than left blank.

### Guardrails

State the boundaries plainly:

- No diagnosis, treatment, or medical advice.
- No starting, stopping, or changing medications.
- Emergencies go to local emergency services.
- No invented facts.
- Minimal identifiers and private storage.

The test suite checks for the phrase "medical advice" in every skill. That is a floor, not a ceiling.

### Worked example

Link to one input example and one output example using relative paths. Confirm in the prose that the examples are fictional. The link checker in the test suite verifies that both files exist.

## Adding a skill

1. Choose a short, lowercase, hyphenated name, such as `transportation-plan`.
2. Create `skills/transportation-plan/`.
3. Copy `skill.json` and `SKILL.md` from an existing skill as a starting point.
4. Update every metadata field. Change the name, title, description, tags, inputs, outputs, guardrails, and example paths.
5. Rewrite `SKILL.md` for the new task. Keep all six required headings.
6. Add at least two fictional example files under `examples/`.
7. Run `node scripts/validate-skills.js`.
8. Run `node --test`.
9. Read the generated output from a real model before you trust it.

On a Unix-like system, the first three steps look like this:

```bash
mkdir -p skills/transportation-plan
cp skills/question-sheet/skill.json skills/transportation-plan/skill.json
cp skills/question-sheet/SKILL.md skills/transportation-plan/SKILL.md
```

Then edit the copies. On Windows, create the folder and copy the files in File Explorer.

## Writing style for skills

- Use second person: "You help the caregiver..." The model is the "you."
- Keep sentences short. A tired reader and a small model both benefit.
- Prefer concrete examples over abstractions. "Mark a worn label as unclear" is better than "handle uncertainty appropriately."
- Put the most important instruction first in a section.
- Do not rely on the model's general knowledge for safety. Spell out the boundary.
- Avoid clever formatting that a local model may reproduce literally, such as tables inside tables.
- Keep the whole file focused. A skill that tries to do four jobs will do all four poorly.

## Versioning and changes

Start new skills at `1.0.0`. Bump the patch number for wording fixes, the minor number for new optional inputs or sections, and the major number for a breaking change to the output shape. The pack is small enough that a short note in your commit message is enough; you do not need a changelog file for every edit.

If you change the metadata shape, update the schema and the validator together. Then run the tests. A schema change that is not reflected in the validator can give a false sense of safety.

## Why the tests are strict

The pack is meant to be handed to someone who is already stretched thin. A broken link, a missing example, or a skill that silently drops its guardrails is worse than no skill at all. The tests are a cheap way to catch those failures before a caregiver hits them in a waiting room.

The tests do not judge whether the prose is good. They cannot tell whether a question is kind or a summary is accurate. That is why the final check is always a human reading the output.
