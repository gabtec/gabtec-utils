import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isValidNNU } from "../../lib/validators/isValidNNU.js";
import { ValidationError } from "../../lib/index.js";

function assertValidationError(fn, message, details) {
  assert.throws(fn, (err) => {
    assert.ok(err instanceof ValidationError);
    assert.strictEqual(err.name, "ValidationError");
    assert.strictEqual(err.message, message);
    assert.strictEqual(err.details, details);
    return true;
  });
}

describe("VALIDATORS:: #isValidNNU Test Suite", () => {
  it("should pass -- Happy Path", () => {
    const validInputs = [
      "111156119",
      "234567232",
      "334589239",
      "411589233",
      "511589230",
      "611589237",
      "711589236",
      "934567895",
      111156119,
      234567232,
      334589239,
      411589233,
      511589230,
      611589237,
      711589236,
      934567895,
    ];

    for (const input of validInputs) {
      assert.strictEqual(isValidNNU(input), true);
    }
  });

  it("should fail if not a String or a Number", () => {
    const invalidTypes = [undefined, null, true, false, [], {}];

    assertValidationError(
      () => isValidNNU(),
      "Invalid NNU Type",
      "NNU must be a String or a Number."
    );

    for (const input of invalidTypes) {
      assertValidationError(
        () => isValidNNU(input),
        "Invalid NNU Type",
        "NNU must be a String or a Number."
      );
    }

    // typeof NaN === "number", so it passes the type guard and fails syntax validation
    assertValidationError(
      () => isValidNNU(NaN),
      "Invalid NNU Syntax",
      "NNU must have 9 digits, and can not start with 0 or 8."
    );
  });

  it("should fail on Strings not only numerical", () => {
    const nonNumericStrings = ["abcd", "ab3456kls", "987tre432", "", "    "];

    for (const input of nonNumericStrings) {
      assertValidationError(
        () => isValidNNU(input),
        "Invalid NNU Syntax",
        "NNU must have 9 digits, and can not start with 0 or 8."
      );
    }
  });

  it("should fail on wrong size", () => {
    const wrongSizeInputs = [
      // #8 or less
      "12345678",
      12345678,
      "1234567",
      1234567,
      "123456",
      123456,
      "12345",
      12345,
      "1234",
      1234,
      // #10 or more
      "1234567810",
      1234567810,
      "123456789112",
      123456789112,
    ];

    for (const input of wrongSizeInputs) {
      assertValidationError(
        () => isValidNNU(input),
        "Invalid NNU Syntax",
        "NNU must have 9 digits, and can not start with 0 or 8."
      );
    }
  });

  it("should fail if 1st digit 0||8", () => {
    const invalidPrefixInputs = ["034567892", "834567892"];

    for (const input of invalidPrefixInputs) {
      assertValidationError(
        () => isValidNNU(input),
        "Invalid NNU Syntax",
        "NNU must have 9 digits, and can not start with 0 or 8."
      );
    }
  });

  it("should fail if check digit mismatch", () => {
    assertValidationError(
      () => isValidNNU("111156118"),
      "Invalid NNU CheckDigit",
      "Check digits do not match."
    );
  });
});
