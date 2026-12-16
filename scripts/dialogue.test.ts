import { test } from "node:test";
import assert from "node:assert/strict";
import {
  dialogue,
  type Cue,
  createVoice,
  lagosGreeting,
} from "../src/lib/dialogue";

test("Each situation gets a full run of distinct lines and varies its expressions", () => {
  const all = Object.values(dialogue).flat();
  assert.ok(all.length >= 300);
  assert.equal(new Set(all.map(([, text]) => text)).size, all.length);
  assert.equal(new Set(all.map(([mood]) => mood)).size, 20);
  assert.equal(dialogue.jokes.length, dialogue.punchlines.length);
  for (const cue of Object.keys(dialogue) as Cue[]) {
    const speak = createVoice(() => 0.42);
    let last = "";
    for (let round = 0; round < 3; round++) {
      const lines = new Set<string>();
      for (const _ of dialogue[cue]) {
        const [, text] = speak(cue);
        assert.notEqual(text, last, cue);
        lines.add(text);
        last = text;
        speak(cue === "hello" ? "room" : "hello");
      }
      assert.equal(lines.size, dialogue[cue].length, cue);
    }
  }
});
test("Lagos greetings change at 6am, noon, 5pm and 10pm WAT regardless of browser timezone", () => {
  for (const [hour, expected] of [
    [4, "late"],
    [5, "morning"],
    [11, "afternoon"],
    [16, "evening"],
    [21, "late"],
    [23, "late"],
  ] as const) {
    assert.equal(
      lagosGreeting(new Date(Date.UTC(2026, 11, 16, hour))),
      expected,
    );
  }
});
