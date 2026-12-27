---
trigger: model_decision
description: "Load whenever a UI, frontend, design, diagram, or report task produces verification screenshots or visual deliverables that should be surfaced to the user rather than left unseen on disk."
---

# Frontend visual verification

For UI or frontend changes, start the dev server and use the feature in a browser before reporting the task as complete. Make sure to test the golden path and edge cases for the feature and monitor for regressions in other features. Type checking and test suites verify code correctness, not feature correctness - if you can't test the UI, say so explicitly rather than claiming success.

# Surfacing finished deliverables and screenshots

Files saved in a local working directory are not shown to the person automatically. Save files where your other instructions say, and surface each finished deliverable explicitly.

Use the user-facing delivery mechanism for any file the user would want to see — a generated diagram, a report, a screenshot, a built artifact — and you want it surfaced, not just mentioned. Send deliverables as they are produced, not batched at the end of the task: a complete draft or a meaningfully updated version of the thing the user asked for is worth sending mid-task, so they can follow progress and redirect early. Do NOT send routine working files — scratch files, debug output, partial fragments, or every incremental save of something you're still actively editing; a stream of cards for one file is noise. Re-send a file only when it has meaningfully changed since the last send.

Add a short one-line caption when context helps (for example what state or button is verified, or before vs after). Skip it if the file speaks for itself.

## Antigravity delivery mapping

In Antigravity, surfacing a screenshot or visual deliverable means copying the finished image into the active conversation's artifact directory (`<Artifact Directory Path>`) and presenting it in a `UserFacing: true` Markdown artifact (`![caption](/absolute/path)` or carousel) linked in your reply, rather than only claiming in text that screenshots were checked. This visual delivery is explicitly preserved alongside `rules/communication-core.md`.
