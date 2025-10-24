/**
 * Statistical utility functions for calculator operations
 */

/**
 * Calculate the arithmetic mean of a list of numbers
 *
 * @param numbers - Array of numbers to calculate mean from
 * @returns The arithmetic mean of the input numbers
 * @throws {Error} If the input array is empty
 *
 * @example
 * mean([1, 2, 3, 4, 5]) // returns 3
 * mean([10.5, 20.3]) // returns 15.4
 * mean([]) // throws Error
 */
export function calculateMean(numbers: number[]): number {
  if (numbers.length === 0) {
    throw new Error("Cannot calculate mean of empty list");
  }

  const sum = numbers.reduce((a, b) => a + b, 0);
  return sum / numbers.length;
}
