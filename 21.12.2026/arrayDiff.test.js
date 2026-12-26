import arrayDiff from "./arrayDiff";

describe("arrayDiff", () => {
  test("arrayDiff with 2 elements", () => {
    const a = [1, 2];
    const b = [1];
    expect(arrayDiff(a, b)).toEqual([2]);
  });

  test("arrayDiff with multiple elements", () => {
    const a = [1, 2, 2, 2, 3];
    const b = [2];
    expect(arrayDiff(a, b)).toEqual([1, 3]);
  });
});
