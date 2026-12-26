import stringEndsWith from "./stringEndsWith.js";

describe("stringEndsWith", () => {
  test("stringEndsWith return true when the strings ends with", () => {
    expect(stringEndsWith("abc", "bc")).toBe(true);
  });

  test("stringEndsWith return false when the strings not ends with", () => {
    expect(stringEndsWith("abc", "d")).toBe(false);
  });
});
