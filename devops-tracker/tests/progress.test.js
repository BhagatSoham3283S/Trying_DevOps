const test = require("node:test");
const assert = require("node:assert");
const { STEPS, toggleStep, percentDone } = require("../src/js/progress.js");

test("toggleStep adds and removes a step", () => {
  assert.deepStrictEqual(toggleStep([], "Git"), ["Git"]);
  assert.deepStrictEqual(toggleStep(["Git"], "Git"), []);
});

test("percentDone goes from 0 to 100", () => {
  assert.strictEqual(percentDone([]), 0);
  assert.strictEqual(percentDone(STEPS), 100);
});

test("percentDone ignores unknown steps", () => {
  assert.strictEqual(percentDone(["Cobol"]), 0);
});
