# Using the Pack with Ollama

Ollama runs language models on your own computer. That makes it a good fit for caregiving notes, which are sensitive and often contain details you would not want to paste into an account-based service. This guide shows how to load a skill into Ollama, run it, and keep the workflow private.

The pack also works with any OpenAI-compatible chat tool. The last section explains the differences and how to use the same skill there.

## Why local first

A hosted chat tool is convenient, but it sends your text to someone else's computer. For a grocery list, that is fine. For a note that says your father was dizzy and you cannot find his lab result, it deserves a second thought. A local model keeps the text on your machine. You can disconnect from the network after the model is downloaded and still use the skill.

Local models are not automatically private. Ollama stores model files and may keep prompt history. The point is that you control the machine, the files, and the cleanup. Nothing in this repository requires an account, a key, or a network call.

## Install Ollama

Download Ollama from [ollama.com](https://ollama.com) and follow the installer for your operating system. After installation, open a terminal and check that the command works:

```bash
ollama --version
```

If the command is not found, close and reopen the terminal. On some systems you may need to start the Ollama app once before the command is available.

## Choose a model

You need a model that can follow a long instruction and produce a structured page. Bigger models generally follow format better and hallucinate less. Smaller models are faster and use less memory.

Reasonable starting points:

- `llama3.1` (8B) is a common general-purpose choice and a good default for this pack.
- `qwen2.5` (7B or 14B) tends to follow structured output well.
- `mistral` (7B) is small and fast, but may need more reminders about the template.
- `gemma2` (9B) is another general-purpose option.

Model names and available sizes change over time. Use `ollama list` to see what you already have, and `ollama pull <name>` to download a model. If a name is not available, check the Ollama library for the current tag.

A model that runs comfortably on your machine is better than a larger model that swaps to disk and takes minutes per answer. For a first try, pull one model, run the practice example, and see whether the format holds.

```bash
ollama pull llama3.1
```

## Build a model that carries the skill

Ollama uses a `Modelfile` to describe a model variant. You can put the entire `SKILL.md` into the system prompt. That way you do not have to paste the instructions every time.

On macOS or Linux, this command creates a Modelfile for the question-sheet skill:

```bash
{ printf 'FROM llama3.1\nPARAMETER temperature 0.2\nSYSTEM """\n'; cat skills/question-sheet/SKILL.md; printf '\n"""\n'; } > Modelfile.question-sheet
```

The `temperature 0.2` setting makes the output more consistent. It is a suggestion, not a requirement.

Then create and run the model:

```bash
ollama create caregiver-question-sheet -f Modelfile.question-sheet
ollama run caregiver-question-sheet
```

You should see a prompt. Paste the fictional notes from [scattered-notes.md](../examples/scattered-notes.md) and ask for the question sheet. When you are finished, type `/bye` to exit.

On Windows PowerShell, the brace-and-printf command does not work the same way. Create a file named `Modelfile.question-sheet` in a text editor and paste this structure, replacing the line with the skill contents:

```text
FROM llama3.1
PARAMETER temperature 0.2
SYSTEM """
<paste the entire contents of skills/question-sheet/SKILL.md here>
"""
```

Keep the triple quotes. Save the file in the repository folder, then run the same `ollama create` and `ollama run` commands.

For the other skills, change the input path and the model name:

```bash
{ printf 'FROM llama3.1\nPARAMETER temperature 0.2\nSYSTEM """\n'; cat skills/medication-records/SKILL.md; printf '\n"""\n'; } > Modelfile.medication
ollama create caregiver-medications -f Modelfile.medication
ollama run caregiver-medications
```

```bash
{ printf 'FROM llama3.1\nPARAMETER temperature 0.2\nSYSTEM """\n'; cat skills/visit-summary/SKILL.md; printf '\n"""\n'; } > Modelfile.visit
ollama create caregiver-visit-summary -f Modelfile.visit
ollama run caregiver-visit-summary
```

If you update a `SKILL.md`, recreate the model with the same `ollama create` command. Ollama will use the new Modelfile contents.

## Run a complete practice session

1. Start the question-sheet model:

   ```bash
   ollama run caregiver-question-sheet
   ```

2. Paste the fictional notes.
3. Add a short request: "Please make the one-page question sheet using the exact output format."
4. Read the result. Check that there are three top questions, that every grouped item ends in a question mark, and that no advice appears.
5. If the model adds a diagnosis or a recommendation, reply: "Do not give medical advice. Rewrite that as a question for the clinician." Then ask it to try again.
6. Exit with `/bye`.

Repeat with the medication and visit-summary skills. The fictional inputs are designed to exercise the hard parts: a worn label, an ambiguous refill message, a forgotten question, and a result described only as "fine."

## Context, long notes, and chunking

Every model has a context window: the amount of text it can consider at once. A long folder of notes, a full discharge summary, and a chatty conversation can exceed it. When that happens, the model may forget the beginning of the instructions or truncate the output.

Practical rules:

- Keep the skill file and the notes as the first two messages. Put questions about the output afterward.
- For very long records, work in passes. First organize one section, such as medications, then start a fresh chat for the visit notes.
- Do not paste an entire hospital record if a one-page summary will do. Extract the relevant pages first.
- If the model starts repeating itself or ignoring the template, the context may be full. Start a new chat with the skill and a smaller excerpt.
- Some models allow a larger context setting. If you know how to set `num_ctx` in a Modelfile, you can add `PARAMETER num_ctx 8192` or another supported value. Larger settings use more memory and can slow the model.

The skills are written to produce about one page. If the notes are enormous, the skill is not the right tool for a full records review. Use it for the caregiver's own notes, not for a complete chart.

## Privacy and cleanup

- Run the model locally when the notes contain health details.
- Do not paste social security numbers, insurance member IDs, full addresses, or dates of birth. Use labels such as "Dad" and "the clinic."
- Keep the generated sheet in a private folder. Delete drafts you no longer need.
- Model files are large. Use `ollama list` to see them and `ollama rm <name>` to remove one you no longer use.
- Check Ollama's documentation for where it stores history and logs on your operating system. Clear them if you want a clean slate.
- Do not commit real notes, generated summaries, or Modelfiles containing real information to a repository.

Local does not mean risk-free. A shared computer, a backup service, or a synced folder can still expose the file. Treat the output like any other health paperwork.

## Using an OpenAI-compatible tool instead

The same `SKILL.md` works in any chat tool that accepts a system prompt or a long first message:

1. Open the skill file.
2. Paste the full contents into the system prompt.
3. Paste the caregiver's notes as the first user message.
4. Ask for the output in the documented format.
5. Set the temperature low if the tool exposes that setting.

If the tool has a "projects" or "custom instructions" feature, you can store the skill there and reuse it. If it has a file upload, upload the skill and the notes as separate files, then ask the model to follow the skill.

Do not put an API key in any file in this repository. If a hosted tool requires a key, manage it in the tool's own settings or environment, and never commit it. The pack itself needs no key.

Hosted models are often stronger at following long instructions than small local models. They also send your text off your machine. Choose based on the sensitivity of the notes and your own comfort, not only on output quality.

## Troubleshooting

**The model ignores the output template.** Recreate the model with the current `SKILL.md` and set a lower temperature. In the chat, repeat: "Use the exact headings in the output format. Do not add sections." Smaller models may need this reminder every time.

**The model gives medical advice.** Correct it explicitly. If it continues, switch to a larger model. No local model is guaranteed to obey the guardrails, so read every output before using it.

**The model invents a date or a dose.** Discard the output and start a fresh chat. Do not edit around a fabricated fact; the rest of the output may also be unreliable. Use the actual notes and ask the model to mark missing details as "not stated."

**The response is cut off.** The context may be full or the model may have hit a length limit. Start a new chat with a smaller excerpt, or ask for the sheet in two parts and combine them yourself.

**Ollama is very slow.** The model may be too large for your memory. Try a smaller model or a quantized tag. Close other memory-heavy applications. The first run after a download can also be slower while the model loads.

**`ollama create` cannot find the Modelfile.** Run the command from the repository folder, or give the full path to the Modelfile. Check that the file is named exactly as you typed it.

**The model answers in the wrong language.** Add "Answer in English" or the caregiver's preferred language to the request. The skill itself is written in English, but the output language can be changed.

## A realistic expectations note

A local model is a writing and organizing assistant, not a clinician and not a reliable records system. It can miss a detail, merge two medications, or phrase a question awkwardly. The value is in the shape it gives your notes and the reminder to ask the questions you would otherwise forget. Keep your own eyes on the result.
