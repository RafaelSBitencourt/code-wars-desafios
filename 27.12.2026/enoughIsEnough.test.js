import deleteNth from "./enoughIsEnough.js";

describe("deleteNth", () => {
  test("removing [1,2] from [1,2,3,1,2,1,2,3]", () => {
    expect(deleteNth([1, 2, 3, 1, 2, 1, 2, 3], 2)).toEqual([1, 2, 3, 1, 2, 3]);
  });

  test("removing 20 from [20,37,20,21]", () => {
    expect(deleteNth([20, 37, 20, 21], 1)).toEqual([20, 37, 21]);
  });
});
