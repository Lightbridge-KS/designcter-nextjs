/**
 * String parsing utilities for calculator inputs
 */

/**
 * Parses a string to a single number or array of numbers
 *
 * Splits the input string by commas or spaces, filters empty parts,
 * and converts to numbers. Returns a single number if only one value,
 * or an array if multiple values.
 *
 * @param input - String with comma/space-separated numbers (e.g., "1.5, 2.3" or "1.5 2.3")
 * @returns Single number, array of numbers, or empty string on error
 *
 * @example
 * parseStrToNumOrList("1.5") // returns 1.5
 * parseStrToNumOrList("1.5, 2.3, 3.1") // returns [1.5, 2.3, 3.1]
 * parseStrToNumOrList("1.5 2.3") // returns [1.5, 2.3]
 * parseStrToNumOrList("invalid") // returns ""
 * parseStrToNumOrList("") // returns ""
 */
export function parseStrToNumOrList(input: string): number | number[] | string {
  try {
    // Split the string into parts based on comma or one or more spaces
    const parts = input.trim().split(/[,\s]+/);

    // Filter out empty strings and convert to numbers
    const numbers: number[] = parts
      .filter((part) => part.length > 0)
      .map((part) => {
        const num = Number(part);
        // Check if the conversion resulted in a valid number
        if (isNaN(num)) {
          throw new Error(`Invalid number: ${part}`);
        }
        return num;
      });

    // Return single number if only one value
    if (numbers.length === 1) {
      return numbers[0];
    }

    // Return array if multiple values
    if (numbers.length > 1) {
      return numbers;
    }

    // Return empty string if no valid numbers
    return "";
  } catch (error) {
    // Return empty string for any parsing errors (including empty strings)
    return "";
  }
}
