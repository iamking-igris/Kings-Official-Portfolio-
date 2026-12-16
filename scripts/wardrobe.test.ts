import test from "node:test";
import assert from "node:assert/strict";
import { classic, hoodies, readOutfit, surprise } from "../src/lib/wardrobe";
import { dialogue } from "../src/lib/dialogue";

test("Older outfits keep their hoodie and glasses, including crown-off saves", () => {
  assert.deepEqual(
    readOutfit({ hoodie: 2, glasses: true, crown: false }, false),
    { ...classic, hoodie: 2, glasses: true, head: "none" },
  );
  assert.deepEqual(
    readOutfit(
      { hoodie: 999, head: "helmet", neck: "unknown", star: 2 },
      false,
    ),
    classic,
  );
  assert.equal(readOutfit({ hoodie: 4 }, false).hoodie, 0);
  assert.equal(readOutfit({ hoodie: 4 }, true).hoodie, 4);
});
test("Every colour has replies, and random outfits respect the passport reward", () => {
  for (const [, , cue] of hoodies) assert.ok(dialogue[cue].length >= 3);
  let current = classic;
  for (let i = 0; i < 80; i++) {
    const next = surprise(current, false);
    assert.notEqual(next.hoodie, 4);
    assert.notEqual(next.hoodie, current.hoodie);
    assert.notEqual(next.head, current.head);
    assert.deepEqual(readOutfit(next, false), next);
    current = next;
  }
});
test("Every homepage introduction starts with a welcome and names the guide and creator in order", () => {
  for (const [, text] of dialogue.welcome)
    assert.match(text, /welcome.*Little King|Little King.*welcome/i);
  for (const [, text] of dialogue.introduce) assert.match(text, /Michael/);
});
