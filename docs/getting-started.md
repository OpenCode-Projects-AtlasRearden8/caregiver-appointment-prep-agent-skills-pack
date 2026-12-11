# Getting Started with the Caregiver Appointment Prep Pack

This guide walks you from a downloaded folder to your first useful question sheet in about ten minutes. It assumes no programming background and no AI experience. If you can copy a file into a chat box and type a few notes, you have everything you need.

## What the pack is, in one paragraph

The pack is a set of written instructions for an AI assistant. Each set is called a skill. You give the assistant one skill and a pile of your own notes. The assistant returns a structured page: a question sheet for an appointment, a medication and records table, or a plain-language summary of a visit. The instructions include guardrails, so the assistant organizes your information instead of giving medical advice. The skills are plain Markdown files, which means you can read every word before you use them.

## Who it is for

This pack is for unpaid family caregivers: the adult daughter who manages her father's pill bottles, the spouse who keeps a folder of discharge papers, the sibling who takes time off work for appointments, the neighbor who checks in and ends up coordinating care. It is also for the caregiver who is tired, distracted, or new to the system and does not have time to learn a complicated app.

You do not need to be "good with technology." You do need to be willing to copy text between two windows and to read the output with a critical eye. The skills do not make decisions for you. They help you ask better questions and keep track of what happened.

## What the pack is not

This is not a medical device, a medical record, a diagnosis tool, or a substitute for a clinician. It does not know the person you care for. It does not review medication safety, interpret lab results, or decide whether a symptom is urgent. It cannot see the pill bottle, hear the clinician, or check the chart.

The pack is also not a cloud service. There is no account, no dashboard, and no sync. That is intentional. Caregiving information is sensitive, and a small local workflow is easier to understand, audit, and delete.

## What you need

- A computer with Node.js 18 or newer if you want to run the offline tests. The skills themselves work without Node.js.
- A text editor, or just the ability to open Markdown files in a browser or chat tool.
- An AI assistant. You can use an OpenAI-compatible chat tool you already have, or install Ollama and run a model locally.
- Your own notes. They can be messy. They can be a list on your phone. They can be a voice memo transcript. The skills are designed for real, imperfect input.

You do not need an API key for this repository. The repository contains no secrets and no personal data. If a tool asks you for a key, that is the tool's requirement, not the pack's.

## The ten-minute first run

### Step 1: Open a terminal in the folder

If you downloaded the pack as a ZIP, unzip it first. Open a terminal or command prompt in the folder that contains `README.md`. On Windows, you can open the folder in File Explorer, right-click in the address bar, and choose "Open in Terminal." On macOS, you can right-click the folder and choose "New Terminal at Folder."

### Step 2: Run the offline check

Type:

```bash
node --test
```

You should see a series of passing tests. This confirms that the skill metadata matches the schema and that all local links and examples are in place. If Node.js is not installed, the command will fail with "command not found." Install the current LTS version from [nodejs.org](https://nodejs.org) and try again. You can still use the skills without Node.js; the tests are a quality check, not a runtime requirement.

### Step 3: Run the validator

Type:

```bash
node scripts/validate-skills.js
```

You should see three skills listed with version `1.0.0`. This is a second, more readable check focused on the skill files.

### Step 4: Open the question-sheet skill

Open [skills/question-sheet/SKILL.md](../skills/question-sheet/SKILL.md) in any text editor. Read it once. Notice the sections: when to use, inputs, procedure, output format, guardrails, and a worked example. The whole file is the instruction set. You are not expected to memorize it.

### Step 5: Give the skill to an assistant

If you are using a chat tool with a system prompt, paste the entire contents of `SKILL.md` into the system prompt. If you are using a simple chat window, paste it as your first message and add a line such as "Please follow these instructions for the rest of this conversation."

If you are using Ollama, the commands in [Using the Pack with Ollama](using-with-ollama.md) build a local model that already contains the skill. That is the most repeatable option.

### Step 6: Paste a practice note

Use the fictional [scattered notes](../examples/scattered-notes.md) first. Paste them as the next message. Ask: "Please make the question sheet." You should get a one-page sheet with a top three, grouped questions, a bring list, and a note area.

### Step 7: Compare with the example output

Open [question-sheet-output.md](../examples/question-sheet-output.md). Your output will not match word for word, and it does not need to. Compare the shape: Are there exactly three top questions? Is each question actually a question? Is there a "Bring" list? Do the guardrails hold? If the model adds advice, stop and correct it. The skill tells the model not to give advice, but no model is perfect.

### Step 8: Try your own notes

Once the practice run works, replace the fictional notes with your own. Remove names, birth dates, insurance numbers, and addresses before pasting whenever you can. Use "Dad" or "Mom" instead of a full name. The skill can work with labels; it does not need identifiers.

## What good output looks like

A good question sheet is short enough to hold in one hand, specific enough to be useful, and honest about gaps. It puts the most important three questions first. It groups the rest by topic. It does not tell you what is wrong or what to do. It does not reassure you that everything is fine. It does not invent a detail to fill a blank.

A good medication table uses the label's own words. When a label is worn, the table says "unclear" instead of guessing. When a refill message is ambiguous, the confirmation list says to ask the pharmacist which prescription it means.

A good visit summary separates what the clinician said from what the caregiver understood. If the notes say the result was "fine" but there is no number, the summary says exactly that. It does not turn "fine" into "normal" or "nothing to worry about."

## A before-and-after picture

Before the pack, a caregiver's notes might look like this: a text that says "Dad dizzy again," a pharmacy notification, a paper with a lab order and no result, and a memory of a question about a bright light. The caregiver arrives at the visit, feels put on the spot, and leaves without asking about the light.

After the pack, the same notes become a page with three numbered questions at the top, a short context line under each, a "Bring" list, and blank lines for answers. The caregiver still has to ask the questions. The clinician still has to answer them. But the caregiver no longer has to reconstruct the week from memory in the parking garage.

## Printing and sharing

The question sheet is designed for one printed page. Use your editor's print preview and choose a comfortable font size. If it spills to two pages, shorten the context lines rather than deleting the top three questions.

For sharing, remove identifiers first. If you send a summary to a sibling, consider whether it needs the clinician's full name or the appointment number. Often it does not. The skills remove some identifiers automatically, but you are the final check.

## Working with real notes without oversharing

The safest workflow is local. Use Ollama on your own computer, keep the notes in a local file, and delete the chat when you are done. If you use a hosted tool, read its privacy settings and decide whether the convenience is worth the exposure. Do not paste insurance member IDs, social security numbers, or full addresses into any tool unless you have a specific reason and have checked the policy.

The pack's examples are fictional. Do not commit real notes to a repository or issue tracker. If you adapt the pack for a care team, keep real data outside the repository and use invented details only in tests.

## Adapting the pack to your family

You can edit any `SKILL.md` file. Common changes:

- Add a heading for a topic your family discusses, such as transportation, home care, or insurance paperwork.
- Change the top-three limit to top-five if your clinician allows longer visits.
- Add a standing question, such as "Can we get the after-visit summary printed before we leave?"
- Translate the output template into the caregiver's preferred language.

After editing, run `node --test` again. The tests check structure and links, not the quality of your new wording, so read the result yourself. Keep the guardrails intact.

## Troubleshooting

**The assistant ignores the format.** Paste `SKILL.md` again and say, "Use the exact output template. Do not add sections." Some smaller models need a reminder.

**The assistant gives medical advice.** Stop and correct it: "Do not give medical advice. Convert that into a question for the clinician." If it keeps happening, use a stronger model or a lower temperature. Report the behavior in your own notes so you remember which model needs supervision.

**The output is too long.** Ask for the one-page version and remind the model to move lower-priority items to "If there is time." The skill already says this, but models sometimes over-explain.

**The output invents a detail.** Start over with a fresh chat and the exact notes. Never accept a fabricated date, dose, or result. The skill instructs the model not to invent, but you are the safeguard.

**Node.js is missing.** Install the LTS version from [nodejs.org](https://nodejs.org). The pack has no npm dependencies, so you do not need to run `npm install`.

**Ollama is slow.** Smaller models are faster but less reliable at structured output. See [Using the Pack with Ollama](using-with-ollama.md) for tradeoffs.

## Next steps

- Read [Safety and Guardrails](safety-and-guardrails.md) before using real information.
- Read [Using the Pack with OpenAI-Compatible Tools](using-with-openai-compatible.md) if your chat tool is not Ollama.
- Read [Skill Format and Schema](skill-format.md) if you want to add a skill.
- Try the medication organizer with the fictional [medication notes](../examples/medication-records-input.md).
- Try the visit summarizer with the fictional [visit notes](../examples/visit-notes-input.md).

The goal is not a perfect page. The goal is to walk into the appointment with your three most important questions in hand.
