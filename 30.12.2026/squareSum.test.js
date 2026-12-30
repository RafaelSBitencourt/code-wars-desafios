import squareSum from "./squareSum.js";

describe("squareSum", () => {
  test("[1,2,2]", () => {
    expect(squareSum([1, 2, 2])).toBe(9);
  });
});
