import assert from "node:assert/strict";
import { test } from "node:test";
import { cleanTextSize, DEFAULT_TEXT_SIZE, TEXT_SIZES } from "../../src/shared/text-size";

test("a text size is one of the steps, else the default", () => {
  for (const s of TEXT_SIZES) assert.equal(cleanTextSize(s), s);
  assert.equal(cleanTextSize("115"), 115);
  assert.equal(cleanTextSize(120), DEFAULT_TEXT_SIZE);
  assert.equal(cleanTextSize(undefined), DEFAULT_TEXT_SIZE);
  assert.equal(cleanTextSize("big"), DEFAULT_TEXT_SIZE);
  assert.ok((TEXT_SIZES as readonly number[]).includes(DEFAULT_TEXT_SIZE));
});
