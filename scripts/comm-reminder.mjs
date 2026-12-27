import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const MIN_STEPS_BEFORE_FIRST_REMINDER = 24;
const STEP_INTERVAL = 35;

const REMINDER_TEXT =
  "[Plain Communication Reminder] You are speaking directly to a non-technical user in Simplified Chinese. Lead with the plain-language outcome and clearly state whether the user needs to do anything. Keep sentences short and readable; omit internal review round labels (R1/R2, NEEDS_FIX), subagent codenames, task IDs, commit hashes, raw unlinked worktree paths, CI shard numbers, and raw test filenames unless the user explicitly asks for them. Cut narration, never substance: whenever a finished report, design spec, audit result, or UI screenshot is ready, link it with a clickable [Name](file:///...) link (never a bare filename) and plain-language summary of key findings; for images in artifacts, copy PNGs to <Artifact Directory Path>/screenshots/ and embed with leading slash ![caption](/C:/...).";

const EMPTY_RESPONSE = JSON.stringify({ injectSteps: [] });

function emit(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

function readStdin() {
  return new Promise((resolve) => {
    let data = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (chunk) => {
      data += chunk;
    });
    process.stdin.on("end", () => resolve(data));
    process.stdin.on("error", () => resolve(""));
  });
}

function getStateFilePath(payload) {
  const safeId = String(payload.conversationId || "default").replace(
    /[^a-zA-Z0-9._-]/g,
    "_",
  );
  if (
    typeof payload.artifactDirectoryPath === "string" &&
    payload.artifactDirectoryPath.trim().length > 0
  ) {
    return path.join(
      payload.artifactDirectoryPath,
      "scratch",
      ".plain_comm_reminder_state.json",
    );
  }
  return path.join(os.tmpdir(), "agy-plain-comm-state", `${safeId}.json`);
}

function loadState(stateFile) {
  try {
    const raw = fs.readFileSync(stateFile, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") {
      return {
        lastInjectedStep: Number.isFinite(parsed.lastInjectedStep)
          ? parsed.lastInjectedStep
          : -1,
        injectCount: Number.isFinite(parsed.injectCount)
          ? parsed.injectCount
          : 0,
      };
    }
  } catch {
    // Missing or unreadable state starts fresh.
  }
  return { lastInjectedStep: -1, injectCount: 0 };
}

function saveState(stateFile, nextState) {
  try {
    fs.mkdirSync(path.dirname(stateFile), { recursive: true });
    fs.writeFileSync(stateFile, `${JSON.stringify(nextState, null, 2)}\n`, "utf8");
  } catch {
    // Fail open if state cannot be persisted.
  }
}

async function main() {
  let payload;
  try {
    const rawInput = await readStdin();
    if (!rawInput || rawInput.trim().length === 0) {
      process.stdout.write(`${EMPTY_RESPONSE}\n`);
      return;
    }
    payload = JSON.parse(rawInput);
    if (!payload || typeof payload !== "object") {
      process.stdout.write(`${EMPTY_RESPONSE}\n`);
      return;
    }
  } catch {
    process.stdout.write(`${EMPTY_RESPONSE}\n`);
    return;
  }

  // Skip background subagents so only user-facing root conversations receive reminders.
  if (
    payload.rootConversationId &&
    payload.conversationId &&
    payload.rootConversationId !== payload.conversationId
  ) {
    process.stdout.write(`${EMPTY_RESPONSE}\n`);
    return;
  }

  const stateFile = getStateFilePath(payload);
  const state = loadState(stateFile);
  const steps = Number.isFinite(payload.initialNumSteps)
    ? payload.initialNumSteps
    : 0;
  const last = Number.isFinite(state.lastInjectedStep)
    ? state.lastInjectedStep
    : -1;

  const compacted = last > 0 && steps < last;
  const intervalReached =
    steps >= MIN_STEPS_BEFORE_FIRST_REMINDER &&
    (last < 0 || steps - last >= STEP_INTERVAL);

  if (!compacted && !intervalReached) {
    process.stdout.write(`${EMPTY_RESPONSE}\n`);
    return;
  }

  saveState(stateFile, {
    lastInjectedStep: steps,
    injectCount: (state.injectCount || 0) + 1,
    updatedAt: new Date().toISOString(),
  });

  emit({
    injectSteps: [
      {
        systemMessage: {
          systemMessage: REMINDER_TEXT,
        },
      },
    ],
  });
}

main()
  .catch(() => {
    process.stdout.write(`${EMPTY_RESPONSE}\n`);
  })
  .finally(() => {
    process.exit(0);
  });
