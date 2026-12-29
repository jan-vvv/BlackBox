import { describe, it, expect } from "vitest";
import { helloBlackbox } from "../src/core/index.js";

describe("BLACKBOX", () => {
  it("should return a welcome message", () => {
    const result = helloBlackbox();

    expect(result).toBe("BLACKBOX is ready!");
  });
});