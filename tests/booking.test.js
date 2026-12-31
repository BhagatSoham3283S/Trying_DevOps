const test = require("node:test");
const assert = require("node:assert");
const { toggleSeat, totalPrice } = require("../src/js/booking.js");

test("selects and unselects a seat", () => {
  assert.deepStrictEqual(toggleSeat([], [], "A1"), ["A1"]);
  assert.deepStrictEqual(toggleSeat(["A1"], [], "A1"), []);
});

test("cannot select a booked seat", () => {
  assert.deepStrictEqual(toggleSeat([], ["A1"], "A1"), []);
});

test("calculates the total", () => {
  assert.strictEqual(totalPrice(["A1", "A2"], 180), 360);
});
