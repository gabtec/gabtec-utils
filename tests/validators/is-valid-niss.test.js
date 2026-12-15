import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isValidNISS } from "../../lib/validators/isValidNISS.js";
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

describe("VALIDATORS:: #isValidNISS Test Suite", () => {
  it("should pass -- Happy Path", () => {
    const validInputs = [
      "11115611236",
      "23456789233",
      "13456789232",
      11115611236,
      23456789233,
      13456789232,
    ];

    for (const input of validInputs) {
      assert.strictEqual(isValidNISS(input), true);
    }
  });

  it("should fail if not a String or a Number", () => {
    const invalidTypes = [undefined, null, true, false, [], {}];

    assertValidationError(
      () => isValidNISS(),
      "Invalid NISS Type",
      "NISS must be a String or a Number."
    );

    for (const input of invalidTypes) {
      assertValidationError(
        () => isValidNISS(input),
        "Invalid NISS Type",
        "NISS must be a String or a Number."
      );
    }

    // typeof NaN === "number", so it passes the type guard and fails syntax validation
    assertValidationError(
      () => isValidNISS(NaN),
      "Invalid NISS Syntax",
      "NISS must have 11 digits, and start with 1 or 2."
    );
  });

  it("should fail on Strings not only numerical", () => {
    const nonNumericStrings = ["abcd", "ab3456kls", "987tre432", "", "    "];

    for (const input of nonNumericStrings) {
      assertValidationError(
        () => isValidNISS(input),
        "Invalid NISS Syntax",
        "NISS must have 11 digits, and start with 1 or 2."
      );
    }
  });

  it("should fail on wrong size", () => {
    const wrongSizeInputs = [
      // #10 or less
      "1234567",
      1234567,
      "12345678",
      12345678,
      "123456789",
      123456789,
      "1234567810",
      1234567810,
      // #12 or more
      "123456789112",
      123456789112,
      "1234567891213",
      1234567891213,
      "12345678912314",
      12345678912314,
    ];

    for (const input of wrongSizeInputs) {
      assertValidationError(
        () => isValidNISS(input),
        "Invalid NISS Syntax",
        "NISS must have 11 digits, and start with 1 or 2."
      );
    }
  });

  it("should fail if 1st digit not 1||2", () => {
    const invalidPrefixInputs = [
      "03456789231",
      "33456789231",
      "43456789231",
      "53456789231",
      "63456789231",
      "73456789231",
      "83456789231",
      "93456789231",
    ];

    for (const input of invalidPrefixInputs) {
      assertValidationError(
        () => isValidNISS(input),
        "Invalid NISS Syntax",
        "NISS must have 11 digits, and start with 1 or 2."
      );
    }
  });

  it("should fail if check digit mismatch", () => {
    assertValidationError(
      () => isValidNISS("11115611235"),
      "Invalid NISS CheckDigit",
      "Check digits do not match."
    );
  });
});
