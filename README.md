# Caregiver Appointment Prep Skills Pack

Small, local-first agent skills for family caregivers who walk into appointments with scattered notes and forget their questions.

**At a glance**

- Three plain-Markdown skills: a one-page question sheet, a medication and records organizer, and a visit-note summarizer.
- No accounts, no API keys, and no personal data in this repository.
- Works with any OpenAI-compatible chat tool or a local Ollama model.
- Offline tests and a JSON-schema validator, with no npm dependencies.
- An organizing and education aid only. It does not give medical advice.

Built by [Asdale Dynamics, LLC](https://dylanasdale.github.io) for caregivers who are doing their best with too little time.

## Who this is for

This pack is for unpaid family caregivers: adult children coordinating an aging parent's care, spouses managing each other's appointments, siblings splitting visits, and friends who end up holding the folder. It is for the person who keeps the pill bottles in a kitchen drawer, the lab order in a blue folder, and the questions in their head until it is too late.

You do not need to be technical. If you can copy text into a chat window and read a one-page printout, you can use the pack. The skills are written in plain English, and every instruction is visible in a Markdown file you can read before you trust it.

## The problem

A caregiver often has the important details spread across a phone, a kitchen drawer, and memory. The appointment is 20 minutes. The clinician asks, "What questions do you have?" and the caregiver freezes. Later, at home, the questions come back: Was the blood test done? Which bottle was the pharmacy texting about? What did the doctor say about the dizziness?

This pack does not diagnose, treat, or replace anyone's clinician. It puts the caregiver's own information into a calmer shape before and after the visit.

## What is in the pack

| Skill | Use it when | What it produces |
| --- | --- | --- |
| [question-sheet](skills/question-sheet/SKILL.md) | You have an appointment coming and notes everywhere | A prioritized, printable one-page list of questions |
| [medication-records](skills/medication-records/SKILL.md) | You have a bag of bottles and a folder of papers | A medication table, a records index, and a confirmation list |
| [visit-summary](skills/visit-summary/SKILL.md) | You just left a visit and the details are fading | A plain-language summary, a confirmation list, and an action table |

Each skill folder contains:

- `SKILL.md`: the instructions you give to the model.
- `skill.json`: metadata validated against [schema/skill.schema.json](schema/skill.schema.json).

The fictional examples live in [examples/](examples/). Start with [scattered-notes.md](examples/scattered-notes.md) and its matching [question-sheet-output.md](examples/question-sheet-output.md).

## How it works

1. Pick one skill, based on whether you are preparing for a visit, organizing records, or summarizing a visit.
2. Put the skill's `SKILL.md` into your tool's system prompt, or paste it as the first message.
3. Paste your own notes as the next message and ask for the documented output.
4. Read the result with the guardrails in mind. Remove identifiers and correct anything the model invented.
5. Print or save the page, bring it to the visit, and add the answers by hand.

One skill per conversation works best. If you organize medications and then ask for a visit summary in the same chat, the model may blend the tasks.

## A 60-second example

Here is the kind of input the pack expects. It is fictional.

```text
Dad was dizzy when he stood up after lunch on Wednesday. It passed in
about a minute and he felt steady after.
Two white bottles in the kitchen drawer, one label is worn. Another bottle
is in the bathroom, maybe vitamin D.
He gets confused about which pills to take when I am at work.
Pharmacy text says a refill is ready for "the blood pressure medicine."
Dr. Patel mentioned a blood test at the May visit. Can't find the result.
I forgot to ask about the bright hallway light.
```

The question-sheet skill does not diagnose the dizziness or decide whether a bottle is correct. It turns the notes into questions such as:

```markdown
1. He was dizzy when he stood up after lunch on Wednesday. What details
   should we keep track of, and when should we call the office?
   Context: It happened once, passed in about a minute, and he felt steady after.

2. Two medication bottles are in the kitchen and one is in the bathroom,
   and one kitchen label is rubbed off. Can we review all of his medications
   and make a plan for helping him take the right ones when I am at work?

3. Dr. Patel mentioned a blood test at the last visit. Was the test done,
   and how do we get a copy?
```

The full fictional example, including the bring list and answer space, is in [question-sheet-output.md](examples/question-sheet-output.md). The example is invented and is not clinical guidance.

## Safety first

This is an organizing and education tool, not medical care. It does not provide medical advice. It will not tell you to start, stop, or change a medication, interpret a test result, or decide whether a symptom is serious. When a request needs clinical judgment, the skills turn it into a question for the clinician.

If you or the person you care for may be having an emergency, contact local emergency services now. Do not wait for a generated sheet.

Read [docs/safety-and-guardrails.md](docs/safety-and-guardrails.md) before using the pack with real information.

## Requirements

- Node.js 18 or newer for the offline tests and validator. No `npm install` is needed; the pack has no runtime dependencies.
- Any of these to run the skills:
  - An OpenAI-compatible chat tool you already use.
  - A local model through Ollama.
  - Any interface where you can set a system prompt and paste text.
- Markdown output. Any text editor, browser, or word processor can open it. Print from the editor or copy the result into a document.

You do not need an API key for this repository. The pack contains no secrets and no personal data. If a hosted tool asks you for a key, that is the tool's requirement, not the pack's.

## Usage

Download or clone the folder, then open a terminal in it. The commands below are copy-paste ready on macOS or Linux. Windows PowerShell notes follow where needed.

### 1. Run the offline checks

```bash
npm test
node scripts/validate-skills.js
```

`npm test` runs the same suite as `node --test`. The tests need no network access and no keys. Expected result: every test passes.

The validator prints:

```text
Validated 3 skill(s) against schema/skill.schema.json.
  ok  medication-records 1.0.0
  ok  question-sheet 1.0.0
  ok  visit-summary 1.0.0
```

### 2. Use a skill in any OpenAI-compatible chat tool

1. Open the skill you want, for example [skills/question-sheet/SKILL.md](skills/question-sheet/SKILL.md).
2. Copy the whole file into the system prompt, project instructions, or first message.
3. Paste your notes as the next message.
4. Ask for the output in the format the skill describes.

Keep the guardrails section. You can remove the worked-example link at the bottom if your tool cannot open local files. See [Using the Pack with OpenAI-Compatible Tools](docs/using-with-openai-compatible.md) for a message layout, model suggestions, and privacy notes.

### 3. Use a skill with local Ollama

Install Ollama from [ollama.com](https://ollama.com), then pull a model:

```bash
ollama pull llama3.1
```

Build a local model that carries the question-sheet instructions:

```bash
{ printf 'FROM llama3.1\nPARAMETER temperature 0.2\nSYSTEM """\n'; cat skills/question-sheet/SKILL.md; printf '\n"""\n'; } > Modelfile.question-sheet
ollama create caregiver-question-sheet -f Modelfile.question-sheet
ollama run caregiver-question-sheet
```

Then paste your notes into the chat. To use a different skill, swap the path in the `cat` command and choose a new model name:

```bash
{ printf 'FROM llama3.1\nPARAMETER temperature 0.2\nSYSTEM """\n'; cat skills/medication-records/SKILL.md; printf '\n"""\n'; } > Modelfile.medication
ollama create caregiver-medications -f Modelfile.medication
ollama run caregiver-medications
```

Replace `llama3.1` with any model you have pulled. On Windows PowerShell, create the Modelfile in a text editor instead; the [Ollama guide](docs/using-with-ollama.md) shows the exact structure, model suggestions, and troubleshooting.

### 4. Try the worked example

Open [examples/scattered-notes.md](examples/scattered-notes.md), paste it into the question-sheet skill, and compare the result with [examples/question-sheet-output.md](examples/question-sheet-output.md). Your wording does not need to match exactly; the structure and the guardrails are what matter.

## Which skill should I use?

| Situation | Skill | Why |
| --- | --- | --- |
| The appointment is in a few days and your notes are scattered | `question-sheet` | Turns worries into a short, prioritized page you can actually ask |
| You have bottles, labels, and paperwork in several places | `medication-records` | Builds tables and a confirmation list without guessing at unclear labels |
| You just left the visit and want to remember what was said | `visit-summary` | Separates clinician statements, your understanding, and open questions |
| You want the full loop | All three | Prepare, organize, visit, summarize, then prepare for the next visit |

You can use the skills in any order. Most caregivers start with `question-sheet` because it has the fastest payoff.

## What makes this local-first

- The skills are static Markdown files. There is no server, account, or telemetry.
- The tests and validator run with Node.js built-ins only.
- The examples are fictional and contain no real patient information.
- Generated `Modelfile.*` files are ignored by git.
- You choose where the notes and output live. The pack does not upload, sync, or sell anything.

Local-first does not mean risk-free. A shared computer, a cloud backup folder, or a hosted model can still expose a note. See the privacy section below.

## Repository layout

```text
.
├── LICENSE
├── README.md
├── STATUS.md
├── idea.md
├── package.json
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

`npm test` runs a dependency-free Node.js suite that checks:

- Every `skill.json` conforms to the JSON schema, and malformed metadata is rejected.
- Each skill folder name matches its metadata `name`.
- Each `SKILL.md` contains the required sections, the medical-advice disclaimer, and the note-as-data guardrail.
- Every referenced example file exists and is substantial.
- Local Markdown links resolve.
- The documentation meets the pack's substance requirement.
- The README has a Usage section with runnable commands and the Asdale Dynamics credit.
- The LICENSE contains the exact Asdale Dynamics copyright line.
- No unfinished markers, filler text, API keys, or workflow files are present.

The suite never calls the network. It is safe to run in a terminal with no keys configured.

## Privacy and data handling

- No API keys, tokens, or credentials belong in this repository.
- The examples are invented. Do not replace them with real patient information and commit them.
- If you use a hosted chat tool, your notes leave your computer according to that tool's policy. For sensitive notes, prefer a local Ollama model.
- The medication skill removes common identifiers from its output. That is a harm-reduction measure, not a guarantee of anonymity.
- Store finished sheets and summaries privately. They may contain health information.
- Delete generated Modelfiles, drafts, and chat history when you no longer need them.

## Customizing

- Edit the procedure or output template in a `SKILL.md` to match your family's workflow.
- If you change the metadata shape, update [schema/skill.schema.json](schema/skill.schema.json) and rerun the tests.
- Add a new skill by copying a folder, renaming it, and following [docs/skill-format.md](docs/skill-format.md).
- Keep the guardrails. They are the reason the pack is safe to hand to a tired caregiver.

## Troubleshooting

**The assistant ignores the format.** Re-paste the skill and say, "Use the exact output template. Do not add sections." Smaller models may need the reminder every time.

**The assistant gives medical advice.** Stop and correct it: "Do not give medical advice. Convert that into a question for the clinician." If it repeats, use a stronger model or a lower temperature.

**The output invents a detail.** Start a fresh chat with the skill and the exact notes. Never accept a fabricated date, dose, or result.

**Ollama is slow or runs out of memory.** Try a smaller model or a quantized tag. The [Ollama guide](docs/using-with-ollama.md) covers model choices and context limits.

**Node.js is missing.** Install the current LTS version from [nodejs.org](https://nodejs.org). No `npm install` is required.

More detail is in [Getting Started](docs/getting-started.md) and [Safety and Guardrails](docs/safety-and-guardrails.md).

## Documentation

- [Getting started](docs/getting-started.md)
- [Using the pack with OpenAI-compatible tools](docs/using-with-openai-compatible.md)
- [Using the pack with Ollama](docs/using-with-ollama.md)
- [Skill format and schema](docs/skill-format.md)
- [Safety and guardrails](docs/safety-and-guardrails.md)
- [JSON schema](schema/skill.schema.json)

## Project status

The pack is complete for its intended scope: three skills, a schema, a validator, fictional examples, tests, and documentation. See [STATUS.md](STATUS.md) for what was verified and what remains outside the scope.

## Credits

Created and maintained by **Asdale Dynamics, LLC** (Indiana). The company builds beginner-friendly AI education, books, guides, and practical local-first tools. Learn more at [dylanasdale.github.io](https://dylanasdale.github.io).

The pack is released under the [MIT License](LICENSE). Copyright (c) 2026 Asdale Dynamics, LLC.
