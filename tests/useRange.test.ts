import { validateNonCrossing } from "../utils/rangeUtils.js";

describe("rangeUtils.validateNonCrossing", () => {
  test("returns true when min <= max", () => {
    expect(validateNonCrossing(10, 20)).toBe(true);
    expect(validateNonCrossing(20, 20)).toBe(true);
  });

  test("returns false when min > max", () => {
    expect(validateNonCrossing(30, 20)).toBe(false);
  });
});