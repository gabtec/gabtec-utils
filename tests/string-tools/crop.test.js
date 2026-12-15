import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { crop } from "../../lib/index.js";

describe("String Tools:: #crop Test Suite", () => {
  describe("# Happy Path", () => {
    it("should return the srcString cropped", () => {
      const srcString = "this is a very long sentence.";
      const outString = "this is a ve...";
      const result = crop(srcString, 12);

      assert.strictEqual(result, outString);
    });

    it("should not cast numbers, and crop ok", () => {
      const srcString = "1234567890";
      const outString = "12345...";
      const result = crop(srcString, 5);

      assert.strictEqual(result, outString);
    });

    it("should return the srcString untouched", () => {
      const srcString = "smallwrd.";
      const outString = "smallwrd.";
      const result = crop(srcString, 10);

      assert.strictEqual(result, outString);
    });
  });

  describe("# Errors Path", () => {
    it("should throw error if arg[0] not a string", () => {
      const srcString = 12345;
      const outString = "First param must be a string.";

      assert.throws(() => {
        crop(srcString, 12);
      }, { message: outString });
    });

    it("should throw error if arg[1] not a number", () => {
      const srcString = "this is a very long sentence.";
      const outString = "Second param must be a number.";

      assert.throws(() => {
        crop(srcString, "not a number");
      }, { message: outString });
    });

    it("should not cast arg[1] to number", () => {
      const srcString = "this is a very long sentence.";
      const outString = "Second param must be a number.";

      assert.throws(() => {
        crop(srcString, "5");
      }, { message: outString });
    });
  });
});
