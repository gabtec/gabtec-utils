import { afterEach, beforeEach, describe, it, mock } from "node:test";
import assert from "node:assert/strict";
import { clearScreen } from "../../lib/cli-utils/clearScreen.js";

describe("CLI_UTILS:: #clearScreen Test Suite", () => {
  let myStub;

  beforeEach(() => {
    myStub = mock.method(process.stdout, "write", () => true);
  });

  afterEach(() => {
    mock.restoreAll();
  });

  it("should call process.stdout.write", () => {
    clearScreen();
    myStub.mock.restore(); // otherwise I don't see the output of the test

    assert.strictEqual(myStub.mock.callCount(), 1);
  });

  it("should call process.stdout.write with args", () => {
    clearScreen();
    myStub.mock.restore(); // otherwise I don't see the output of the test

    assert.strictEqual(myStub.mock.calls[0].arguments[0], "\x1bc");
  });
});
