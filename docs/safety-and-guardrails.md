# Safety and Guardrails

This pack helps a caregiver organize their own notes. It does not provide medical advice. That sentence is not a legal formality; it shapes every skill in the repository. This guide explains what the boundary means in practice, how the guardrails are written, and how to review the output before you rely on it.

## The short version

- The skills organize, transcribe, group, and question. They do not diagnose, treat, or decide.
- Emergencies go to local emergency services, not to a chat model.
- Medication changes go to a pharmacist or clinician, not to a generated table.
- Test results are reported as stated. They are never interpreted.
- Missing facts are labeled missing. They are never filled in.
- The output is a draft for a human to check, not a medical record.

## Why the boundary exists

A language model is good at turning a messy page into a clean one. It is not a clinician, it does not know the person, and it cannot examine anyone. It can also sound confident when it is wrong. In a caregiving context, a confident wrong answer is worse than a blank line.

The dangerous failure is not usually a dramatic mistake. It is a small, plausible addition: the model writes "take with food" when the label did not say that, or turns "the result looked fine" into "the result was normal," or suggests that dizziness is "probably dehydration." Each sentence sounds helpful. Each sentence crosses from organizing into advice.

The guardrails are designed to make those additions less likely and easier to spot. They are not a guarantee. The final check is always a person reading the output.

## What the skills do and do not do

| The skills can | The skills cannot |
| --- | --- |
| Group scattered notes by topic | Decide which symptom matters most medically |
| Turn a worry into a question for the clinician | Tell you whether the worry is justified |
| Transcribe a label's words | Identify a pill or confirm a dose is correct |
| Flag a discrepancy for a pharmacist | Resolve the discrepancy |
| Summarize what was said at a visit | Interpret what a test result means |
| Build an action list from stated tasks | Invent a follow-up task the clinician did not give |
| Mark missing information as missing | Fill gaps with likely details |

The middle column is the work. The right column is the boundary. If an output starts doing the right column, stop and correct it.

## Emergencies

An AI chat is not an emergency service. If the person you care for has chest pain, trouble breathing, signs of a stroke, a serious fall, a severe allergic reaction, a possible overdose, or thoughts of self-harm, contact local emergency services or a crisis line now. Do not wait for a generated sheet, and do not use the pack to decide whether the situation is serious.

The skills include an emergency instruction, but a model may not follow it perfectly. You are the one who recognizes the situation. Keep the emergency numbers for your area somewhere visible, and do not rely on a model to remember them.

## Medications

Medication organization is the highest-risk part of the pack. A clean table can look authoritative even when the underlying label was unreadable. The medication skill is written to reduce that risk:

- It transcribes label text as reported.
- It marks worn or missing details as "unclear" or "not provided."
- It lists discrepancies for a pharmacist or clinician instead of resolving them.
- It refuses to identify a pill by appearance.
- It refuses to say whether a regimen is correct.

When you use the output, check it against the actual bottles. If a label is worn, call the pharmacy and ask them to read the prescription back to you. If two bottles might be the same medication, bring both to the visit. Do not change anything based on the table.

A medication list is also not a complete medication history. The person may have prescriptions from multiple pharmacies, over-the-counter products, supplements, or medications used only occasionally. The skill can only organize what you give it. Add a question to the confirmation list about anything you are unsure exists.

## Test results and records

The visit-summary skill reports results as the notes describe them. If the note says "the result was fine," the summary says "the result was described as 'fine,' with no numbers or report received." That is deliberately awkward. It preserves the gap instead of closing it.

Do not ask a chat model to explain a lab value, an imaging report, or a pathology report. Even if the explanation sounds reasonable, it is not a clinical interpretation. Ask the office for a copy of the report and a plain-language explanation from the clinician.

The records index is an inventory, not an audit. It can tell you that a lab order is in the blue folder and the result is missing. It cannot tell you whether the result was never sent, lost, or filed somewhere else. Use it to make a phone call, not to draw a conclusion.

## Privacy and identifiers

Caregiving notes often contain names, dates of birth, addresses, insurance numbers, and details about health conditions. The pack is built to work with less. Use labels such as "Dad," "the clinic," and "the blue folder." Leave out identifiers that the task does not need.

The skills instruct the model to remove common identifiers from its output. That is a harm-reduction step, not a guarantee. Models can repeat what you paste, and a hosted tool may retain it. The safest approach is:

1. Use a local model for sensitive notes.
2. Remove identifiers before pasting.
3. Keep the output in a private folder.
4. Delete drafts you no longer need.
5. Do not commit real notes or generated summaries to a repository.

If you use a hosted tool, read its privacy policy and data-retention settings. Decide whether the convenience is worth the exposure. The pack cannot make that decision for you.

## Consent and the person you care for

The person you care for may have opinions about how their health information is stored and shared. Ask when it is possible. If they cannot consent, follow their known wishes and any legal authority you have. This pack is a note-organizing tool; it does not grant or replace a legal role such as a health care proxy or power of attorney.

Be careful about sharing summaries in group chats, email threads, or social media. A summary written for a sibling is not necessarily appropriate for a wider audience. Remove details that are not needed for the conversation.

## Reading the output critically

Before you use a sheet or summary, run this checklist:

- **Are the facts traceable?** Every date, dose, and name should come from your notes or the label. If you cannot find the source, treat it as suspect.
- **Did the model add advice?** Look for "should," "recommend," "probably," "safe," "normal," or a diagnosis. Those words are warning signs in a document that is supposed to organize only.
- **Are the gaps visible?** Missing information should say "unclear," "not stated," or "not provided." Blank cells can be mistaken for confirmation.
- **Are the questions actually questions?** A question sheet full of statements is not doing its job.
- **Is anything invented?** A fabricated phone number, appointment time, or medication is a serious failure. Discard the output and start over.
- **Is the tone respectful?** The sheet is about a person, not a case. It should use their name or the caregiver's label, not a diagnosis as a nickname.

If an output fails more than one check, do not patch it silently. Start a fresh chat with the skill and the notes, and ask for the exact template. If the model keeps failing, switch models or use the skill as a manual checklist.

## Sharing with family and the care team

A good summary can reduce repetitive phone calls. It can also spread errors. Before you forward a summary, check it against the source notes and remove anything that does not need to travel. Tell the recipient that it is the caregiver's understanding, not the official record.

Do not send a generated medication table to a pharmacy and ask them to "update the chart" without verification. Call and read the label information to a person. Do not send a generated question sheet to a clinician and expect it to replace the conversation. It is a prompt for the visit, not a message to the office.

## Local versus hosted tools

Local tools keep the text on your computer. Hosted tools are often better at following complex instructions, but they send the text to a provider. There is no single right answer. Consider:

- How sensitive is the note?
- Does the tool retain prompts or use them for training?
- Is the computer shared?
- Is the output worth the exposure?
- Can you remove identifiers before pasting?

For a first try, use the fictional examples. For real notes, prefer the most private option that produces usable output for you.

## When the model misbehaves

Models can ignore instructions, invent details, or produce advice despite the guardrails. When that happens:

1. Stop using the output.
2. Correct the model in the chat: "Do not give medical advice. Use only the facts in my notes. Mark missing details as not stated."
3. Ask for the output again using the exact template.
4. If the behavior repeats, change models or use a larger one.
5. If the model produces something dangerous, delete it and do not share it.

Do not argue with a model for a long time. A fresh chat with a clear instruction is usually faster.

## How the guardrails are implemented

Each `skill.json` lists at least three guardrails. Each `SKILL.md` has a `## Guardrails` section with more detail. The test suite checks that every skill contains the phrase "medical advice" and that the metadata validates against the schema. The validator also checks that the required sections exist.

Those checks are necessary but not sufficient. They prove that the words are present. They do not prove that a particular model will obey them. That is why the documentation repeats the boundary and why the output review checklist exists.

## A final pre-visit checklist

- I removed names, birth dates, insurance numbers, and addresses that the task does not need.
- I used a private tool or a local model for sensitive notes.
- The top three questions are the ones that matter most to me.
- Every item on the question sheet is a question.
- The medication table matches the labels, and unclear fields say "unclear."
- The visit summary separates what the clinician said from what I understood.
- I know which items need a call to the office.
- I have the medication bag, the paperwork, and a pen.
- I know this is an organizing aid, not medical advice.

If you can check those boxes, the pack has done its job. The conversation with the clinician is still the point.
