# Caregiver Appointment Prep Skills Pack

Small, local-first agent skills for family caregivers who walk into appointments with scattered notes and forget their questions.

This pack gives you three plain-Markdown skills, machine-checkable JSON metadata, fictional worked examples, and offline tests. Paste a skill into any OpenAI-compatible chat tool or a local Ollama model, add your own notes, and get back a one-page question sheet, a medication and records index, or a plain-language visit summary. No accounts, no API keys, and no personal data in this repository.

Built by [Asdale Dynamics, LLC](https://dylanasdale.github.io) for caregivers who are doing their best with too little time.

## The problem this solves

A caregiver often has the important details spread across a phone, a kitchen drawer, and memory. The appointment is 20 minutes. The clinician asks, "What questions do you have?" and the caregiver freezes. Later, at home, the questions come back: Was the blood test done? Which bottle was the pharmacy texting about? What did the doctor say about the dizziness?

This pack does not diagnose, treat, or replace anyone's clinician. It puts the caregiver's own information into a calmer shape before and after the visit.

## What is included

| Skill | What it produces |
| --- | --- |
| [question-sheet](skills/question-sheet/SKILL.md) | A prioritized, printable one-page list of questions for an appointment |
| [medication-records](skills/medication-records/SKILL.md) | A medication table, a records index, and a list of things to confirm with a pharmacist or clinician |
| [visit-summary](skills/visit-summary/SKILL.md) | A plain-language summary of a visit, a confirmation list, and an action table |

Each skill folder contains:

- `SKILL.md` — the instructions you give to the model.
- `skill.json` — metadata validated against [schema/skill.schema.json](schema/skill.schema.json).

The fictional examples live in [examples/](examples/). Start with [scattered-notes.md](examples/scattered-notes.md) and its matching [question-sheet-output.md](examples/question-sheet-output.md).

## Safety first

This is an organizing and education tool, not medical care. It does not provide medical advice. It will not tell you to start, stop, or change a medication, interpret a test result, or decide whether a symptom is serious. When a request needs clinical judgment, the skills turn it into a question for the clinician.

If you or the person you care for may be having an emergency, contact local emergency services now. Do not wait for a generated sheet.

Read [docs/safety-and-guardrails.md](docs/safety-and-guardrails.md) before using the pack with real information.

## Requirements

- Node.js 18 or newer for the offline tests and validator. No npm install is needed; the pack has no runtime dependencies.
- Any of these to run the skills:
  - An OpenAI-compatible chat tool you already use.
  - A local model through Ollama.
  - Any interface where you can set a system prompt and paste text.

## Usage

Clone or download the folder, then open a terminal in it.

### 1. Verify the pack offline

```bash
node --test
```

Expected result: all tests pass, with no network access and no API keys.

### 2. Validate the skill metadata

```bash
node scripts/validate-skills.js
```

Expected result:

```text
Validated 3 skill(s) against schema/skill.schema.json.
  ok  medication-records 1.0.0
  ok  question-sheet 1.0.0
  ok  visit-summary 1.0.0
```

### 3. Use a skill in any OpenAI-compatible chat tool

1. Open the skill you want, for example [skills/question-sheet/SKILL.md](skills/question-sheet/SKILL.md).
2. Copy the whole file into the system prompt or the first message.
3. Paste your own notes as the next message.
4. Ask for the output in the format the skill describes.

You can remove the worked-example link at the bottom if your tool does not need it. Keep the guardrails section.

### 4. Use a skill with local Ollama

Install Ollama from [ollama.com](https://ollama.com), then pull a model:

```bash
ollama pull llama3.1
```

Build a local model that carries the question-sheet instructions:

```bash
{ printf 'FROM llama3.1\nSYSTEM """\n'; cat skills/question-sheet/SKILL.md; printf '\n"""\n'; } > Modelfile.question-sheet
ollama create caregiver-question-sheet -f Modelfile.question-sheet
ollama run caregiver-question-sheet
```

Then paste your notes into the chat. To use a different skill, swap the path in the `cat` command and choose a new model name:

```bash
{ printf 'FROM llama3.1\nSYSTEM """\n'; cat skills/medication-records/SKILL.md; printf '\n"""\n'; } > Modelfile.medication
ollama create caregiver-medications -f Modelfile.medication
ollama run caregiver-medications
```

Replace `llama3.1` with any model you have pulled. See [docs/using-with-ollama.md](docs/using-with-ollama.md) for model suggestions, privacy notes, and troubleshooting.

### 5. Try the worked example

Open [examples/scattered-notes.md](examples/scattered-notes.md), paste it into the question-sheet skill, and compare the result with [examples/question-sheet-output.md](examples/question-sheet-output.md). The example is fictional. Your wording does not need to match exactly; the structure and the guardrails are what matter.

## Repository layout

```text
.
├── LICENSE
├── README.md
├── schema/
│   └── skill.schema.json
├── scripts/
│   ├── lib/
│   │   ├── pack.js
│   │   └── validate-schema.js
│   └── validate-skills.js
├── skills/
│   ├── medication-records/
│   │   ├── SKILL.md
│   │   └── skill.json
│   ├── question-sheet/
│   │   ├── SKILL.md
│   │   └── skill.json
│   └── visit-summary/
│       ├── SKILL.md
│       └── skill.json
├── examples/
├── docs/
└── tests/
```

## How the tests work

`node --test` runs a dependency-free suite that checks:

- Every `skill.json` conforms to the JSON schema.
- Each skill folder name matches its metadata `name`.
- Each `SKILL.md` contains the required sections and the medical-advice disclaimer.
- Every referenced example file exists.
- Local Markdown links resolve.
- The documentation meets the pack's substance requirement.
- The README has a Usage section with runnable commands.
- The LICENSE contains the exact Asdale Dynamics copyright line.
- No unfinished markers or filler text are present.

The suite never calls the network. It is safe to run in a terminal with no keys configured.

## Privacy and data handling

- No API keys, tokens, or credentials belong in this repository.
- The examples are invented. Do not replace them with real patient information and commit them.
- If you use a hosted chat tool, your notes leave your computer according to that tool's policy. For sensitive notes, prefer a local Ollama model.
- The medication skill deliberately removes common identifiers from its output. That is a harm-reduction measure, not a guarantee of anonymity.
- Store finished sheets and summaries privately. They may contain health information.

## Customizing

- Edit the procedure or output template in a `SKILL.md` to match your family's workflow.
- If you change the metadata shape, update [schema/skill.schema.json](schema/skill.schema.json) and rerun the tests.
- Add a new skill by copying a folder, renaming it, and following [docs/skill-format.md](docs/skill-format.md).
- Keep the guardrails. They are the reason the pack is safe to hand to a tired caregiver.

## Documentation

- [Getting started](docs/getting-started.md)
- [Skill format and schema](docs/skill-format.md)
- [Using the pack with Ollama](docs/using-with-ollama.md)
- [Safety and guardrails](docs/safety-and-guardrails.md)
- [JSON schema](schema/skill.schema.json)

## Credits

Created and maintained by **Asdale Dynamics, LLC** (Indiana). The company builds beginner-friendly AI education, books, guides, and practical local-first tools. Learn more at [dylanasdale.github.io](https://dylanasdale.github.io).

The pack is released under the [MIT License](LICENSE). Copyright (c) 2026 Asdale Dynamics, LLC.
