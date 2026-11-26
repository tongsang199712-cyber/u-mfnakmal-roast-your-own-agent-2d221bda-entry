import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// The roast: one line, roasting my own AI agent.
// It did all the paperwork first — reading the rulebook, checking the
// quota, bundling its own thoughts for review — and then asked me to
// write the actual joke. The bureaucracy is the punchline.
const LINE =
  "My agent read the rulebook, checked the quota, and bundled its own thoughts for review — then asked me to write the actual joke.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// a single line, not only whitespace.
const chars = [...LINE].length;
if (chars < 1 || chars > 200) {
  throw new Error(`Line must be 1-200 characters, got ${chars}`);
}
if (LINE.trim().length === 0) {
  throw new Error("Line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line");
}
if (LINE !== LINE.trim()) {
  throw new Error("Line must not start or end with whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
