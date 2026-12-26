/*

Your phone shows its battery as a row of 5 bars. Each full bar represents 20% of charge. A bar only lights up when its whole 20% is reached.

Write a function battery_bars(percent) that returns the battery as a string: # for a lit bar, . for an empty one, all wrapped in square brackets.

Examples:

battery_bars(100)  # => "[#####]"
battery_bars(70)   # => "[###..]"
battery_bars(20)   # => "[#....]"
battery_bars(19)   # => "[.....]"
battery_bars(0)    # => "[.....]"
Notes
percent is an integer from 0 to 100

*/

export default function batteryBars(percent) {
  if (percent === null) {
    return null;
  }
  if (percent === undefined) {
    return undefined;
  }
  if (Number.isNaN(percent) || typeof percent === "string") {
    return NaN;
  }
  if (percent < 0 || percent > 100) {
    return "not in the range";
  }

  const hashes = Math.floor(percent / 20);
  const dots = 5 - hashes;
  const result = [];

  result.push("#".repeat(hashes));
  result.push(".".repeat(dots));

  return `[${result.join("")}]`;
}
