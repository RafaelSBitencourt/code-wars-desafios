import persistence from "./persistentBugger.js";

describe("persistence", () => {
  test("2 digits", () => {
    expect(persistence(39)).toBe(3);
  });
  test("3 digits", () => {
    expect(persistence(999)).toBe(4);
  });
  test("1 digits", () => {
    expect(persistence(4)).toBe(0);
  });
});
