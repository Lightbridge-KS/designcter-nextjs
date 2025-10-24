/**
 * Mean calculator for statistical calculations
 *
 * Provides functionality to calculate the arithmetic mean of a list of numbers
 * Used primarily for dose calculations in radiology
 */

import { parseStrToNumOrList } from "./utils/parser";
import { calculateMean } from "./utils/statistics";

export class MeanCalculator {
  /**
   * Calculate the arithmetic mean from string input
   *
   * @param input - String representation of numbers (single or comma/space separated)
   * @returns Formatted string with the mean value, or empty string if parsing fails
   *
   * @example
   * MeanCalculator.calculateFromString("1.5") // returns "1.5"
   * MeanCalculator.calculateFromString("1.5, 2.3, 3.1") // returns "2.3"
   * MeanCalculator.calculateFromString("invalid") // returns ""
   */
  static calculateFromString(input: string): string {
    const parsed = parseStrToNumOrList(input);

    // Handle empty string return from parser
    if (parsed === "") {
      return "";
    }

    try {
      const result = this.calculate(parsed as number | number[]);
      return result !== null ? result.toString() : "";
    } catch (error) {
      return "";
    }
  }

  /**
   * Calculate the arithmetic mean of a single number or list of numbers
   *
   * @param input - Either a single number value or an array of numbers
   * @returns The mean value as a number
   * - Returns the input value if it's a single number
   * - Returns null if input is null or undefined
   *
   * @throws {Error} If the input is an empty array
   * @throws {Error} If the input type is invalid
   *
   * @example
   * MeanCalculator.calculate(5.5) // returns 5.5
   * MeanCalculator.calculate([1, 2, 3, 4, 5]) // returns 3
   * MeanCalculator.calculate([10.5, 20.3]) // returns 15.4
   */
  static calculate(input: number | number[] | null | undefined): number | null {
    if (input === null || input === undefined) {
      return null;
    }

    if (typeof input === "number") {
      return input;
    }

    if (Array.isArray(input)) {
      if (input.length === 0) {
        throw new Error("Cannot calculate mean of empty list");
      }
      return calculateMean(input);
    }

    throw new Error(
      `Input must be either a number or number[], got: ${typeof input}`
    );
  }
}
