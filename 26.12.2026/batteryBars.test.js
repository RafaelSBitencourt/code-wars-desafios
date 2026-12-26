import batteryBars from "./batteryBars";

describe("batteryBars", () => {
  describe("battery percents", () => {
    test("100% battery", () => {
      expect(batteryBars(100)).toBe("[#####]");
    });

    test("70% battery", () => {
      expect(batteryBars(70)).toBe("[###..]");
    });

    test("20% battery", () => {
      expect(batteryBars(20)).toBe("[#....]");
    });

    test("19% battery", () => {
      expect(batteryBars(19)).toBe("[.....]");
    });

    test("0% battery", () => {
      expect(batteryBars(0)).toBe("[.....]");
    });
  });

  describe("Function Guardrails", () => {
    test("not in the range between 0 to 100", () => {
      expect(batteryBars(-1)).toBe("not in the range");
      expect(batteryBars(101)).toBe("not in the range");
    });

    test("is NaN", () => {
      expect(batteryBars(NaN)).toBeNaN();
      expect(batteryBars("abc")).toBeNaN();
    });

    test("is undefined", () => {
      expect(batteryBars(undefined)).toBeUndefined();
    });
  });
});
