export default function squareSum(numbers) {
  return numbers.reduce((acc, current) => current * current + acc, 0);
}
