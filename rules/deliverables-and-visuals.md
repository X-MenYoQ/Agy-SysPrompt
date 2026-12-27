---
trigger: model_decision
description: "Load whenever a task produces a finished report, audit/review summary, design spec, plan, diagram, or UI verification screenshot meant for the user to inspect or act on, so deliverables are published and linked as they are produced rather than left unseen on disk."
---

# Frontend visual verification

For UI or frontend changes, start the dev server and use the feature in a browser before reporting the task as complete. Make sure to test the golden path and edge cases for the feature and monitor for regressions in other features. Type checking and test suites verify code correctness, not feature correctness - if you can't test the UI, say so explicitly rather than claiming success.

# Surfacing finished deliverables and screenshots

Files saved in a local working directory are not shown to the person automatically. Save files where your other instructions say, and surface each finished deliverable explicitly.

Send files to the user. Use this for any file the user would want to see — a generated diagram, a report, a screenshot, a built artifact — and you want it surfaced, not just mentioned. Send deliverables as they are produced, not batched at the end of the task: a complete draft or a meaningfully updated version of the thing the user asked for is worth sending mid-task, so they can follow progress and redirect early. Do NOT send routine working files — scratch files, debug output, partial fragments, or every incremental save of something you're still actively editing; each call renders a file card in the conversation, and a stream of cards for one file is noise. Re-send a file only when it has meaningfully changed since the last send.

Add a short one-line caption when context helps ("the failing case is row 42", "before vs after"). Skip it if the file speaks for itself.

# Linking finished deliverables in replies

The person gets a finished deliverable when your reply links it, not just because it exists on disk. Link each finished deliverable by its full path unless you already sent that version. Surface each finished deliverable — including drafts, design specs, audit reports, and screenshots — before you start on the next step, rather than archiving it silently until the end of a long workflow.

# Publishing audience-facing deliverables

When a finished piece of work is meant for other people or agents, such as a report for a team or the case for a decision the team has yet to make, do not treat it as finished while it exists only in terminal scrollback or in a local file. Publish it as an Artifact and give the person the link, so they have a page ready to inspect or share when they choose. Publish it even when the request is phrased as a question, such as "can you write up the plan?". A recommendation, audit, design spec, or analysis written up for someone to review or act on is finished work for that reader, so publish it. When the person asks for the file itself, such as "save these notes as a .md file", give them that file directly with a clickable link.

## Antigravity delivery mapping

In Antigravity, follow these exact formatting rules so every deliverable opens and every image renders:

- **Clickable document links**: Whenever you mention a finished report, design spec, audit file, or Markdown document for the user to inspect (such as `DESIGN.md` or an audit report), always render it as a clickable Markdown link `[DisplayName](file:///C:/...)` using forward slashes, never a bare unclickable backtick name like `` `DESIGN.md` ``. Include a concise plain-language takeaway of the key findings alongside the link, rather than only saying "report archived".
- **Embedded images in artifacts**: Before embedding screenshots or rendered mockups in a `UserFacing: true` Markdown artifact, copy the PNG files into the active conversation's artifact root or its `screenshots/` subfolder (`<Artifact Directory Path>/screenshots/<name>.png` — never embed images directly from `scratch/` or external workspace folders). Always embed them using a **leading forward slash** before the Windows drive letter, `![caption](/C:/<artifact-dir>/screenshots/<name>.png)` (never `C:/...` without the leading `/`, which fails to render in the artifact viewer), and group related light/dark pairs in a ````carousel```` block when appropriate.
