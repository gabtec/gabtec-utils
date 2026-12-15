import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isValidArrayOfPhoneNumbers } from "../../lib/validators/isValidArrayOfPhoneNumbers.js";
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

describe("VALIDATORS:: #isValidArrayOfPhoneNumbers Test Suite", () => {
  it("should pass -- Happy Path", () => {
    const list = ["236210021", 236210021, "961589237", 961589237];

    assert.strictEqual(isValidArrayOfPhoneNumbers(list), true);
  });

  it("should fail if Array items not String | Number", () => {
    const list = [{ will: "fail" }, null, [], ["912000123", 236922125]];

    assertValidationError(
      () => isValidArrayOfPhoneNumbers(list),
      "Invalid PhoneNumber Type",
      "PhoneNumber must be a String or a Number."
    );
  });

  it("should fail if not an Array", () => {
    const invalidInputs = [
      undefined,
      null,
      true,
      false,
      12345,
      "some text",
      {},
      NaN,
    ];

    assertValidationError(
      () => isValidArrayOfPhoneNumbers(),
      "Invalid PhoneList Type",
      "PhoneList must be an Array."
    );

    for (const input of invalidInputs) {
      assertValidationError(
        () => isValidArrayOfPhoneNumbers(input),
        "Invalid PhoneList Type",
        "PhoneList must be an Array."
      );
    }
  });

  it("should fail if PhoneList items not valid PhoneNumbers", () => {
    const list = ["736210021", 736210021, "96", 9615892987653337];

    assertValidationError(
      () => isValidArrayOfPhoneNumbers(list),
      "Invalid PhoneNumber Syntax",
      "PhoneNumber must have 9 digits, and start with 2 or 9."
    );
  });
});
