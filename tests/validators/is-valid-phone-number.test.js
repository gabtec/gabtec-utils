import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isValidPhoneNumber } from "../../lib/validators/isValidPhoneNumber.js";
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

describe("VALIDATORS:: #isValidPhoneNumber Test Suite", () => {
  it("should pass -- Happy Path", () => {
    const validInputs = [
      "236210021",
      "210210021",
      "911589233",
      "924567232",
      "934589239",
      "961589237",
      236210021,
      210210021,
      911589233,
      924567232,
      934589239,
      961589237,
    ];

    for (const input of validInputs) {
      assert.strictEqual(isValidPhoneNumber(input), true);
    }
  });

  it("should fail if not a String or a Number", () => {
    const invalidTypes = [undefined, null, true, false, [], {}];

    assertValidationError(
      () => isValidPhoneNumber(),
      "Invalid PhoneNumber Type",
      "PhoneNumber must be a String or a Number."
    );

    for (const input of invalidTypes) {
      assertValidationError(
        () => isValidPhoneNumber(input),
        "Invalid PhoneNumber Type",
        "PhoneNumber must be a String or a Number."
      );
    }

    // typeof NaN === "number", so it passes the type guard and fails syntax validation
    assertValidationError(
      () => isValidPhoneNumber(NaN),
      "Invalid PhoneNumber Syntax",
      "PhoneNumber must have 9 digits, and start with 2 or 9."
    );
  });

  it("should fail on Strings not only numerical", () => {
    const nonNumericStrings = ["abcd", "ab3456kls", "987tre432", "", "    "];

    for (const input of nonNumericStrings) {
      assertValidationError(
        () => isValidPhoneNumber(input),
        "Invalid PhoneNumber Syntax",
        "PhoneNumber must have 9 digits, and start with 2 or 9."
      );
    }
  });

  it("should fail on wrong size", () => {
    const wrongSizeInputs = [
      // #8 or less
      "92345678",
      92345678,
      "9234567",
      9234567,
      "923456",
      923456,
      "92345",
      92345,
      "9234",
      9234,
      // #10 or more
      "9234567890",
      9234567890,
      "923456789992",
      923456789992,
    ];

    for (const input of wrongSizeInputs) {
      assertValidationError(
        () => isValidPhoneNumber(input),
        "Invalid PhoneNumber Syntax",
        "PhoneNumber must have 9 digits, and start with 2 or 9."
      );
    }
  });

  it("should fail if 1st digit not 2||9", () => {
    const invalidPrefixInputs = [
      "034567892",
      "134567892",
      "334567892",
      "434567892",
      "534567892",
      "634567892",
      "734567892",
      "834567892",
    ];

    for (const input of invalidPrefixInputs) {
      assertValidationError(
        () => isValidPhoneNumber(input),
        "Invalid PhoneNumber Syntax",
        "PhoneNumber must have 9 digits, and start with 2 or 9."
      );
    }
  });
});
