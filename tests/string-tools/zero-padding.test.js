import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { zeroPadding } from "../../lib/index.js";

describe("String Tools:: #zeroPadding() Test Suite", () => {
  describe("# Happy Path", () => {
    it("should return '01' if input 1", () => {
      const input = 1;
      const output = "01";
      const result = zeroPadding(input);

      assert.strictEqual(result, output);
    });

    it("should return '01' if input '1'", () => {
      const input = "1";
      const output = "01";
      const result = zeroPadding(input);

      assert.strictEqual(result, output);
    });

    it("should return '01' if input '01", () => {
      const input = "01";
      const output = "01";
      const result = zeroPadding(input);

      assert.strictEqual(result, output);
    });
  });

  describe("# Errors Path", () => {});
});
