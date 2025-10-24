/**
 * Formatting utilities for protocol design templates
 */

/**
 * Converts empty strings to "-"
 *
 * @param value - String value to check
 * @returns "-" if value is empty/whitespace, otherwise the trimmed value
 *
 * @example
 * dashIfBlank("") // returns "-"
 * dashIfBlank("  ") // returns "-"
 * dashIfBlank("Hello") // returns "Hello"
 */
export function dashIfBlank(value: string | undefined | null): string {
  if (value === undefined || value === null) {
    return "-";
  }
  return value.trim().length === 0 ? "-" : value.trim();
}

/**
 * Converts boolean values to "Yes" or "-"
 *
 * @param value - Boolean value to convert
 * @returns "Yes" if true, "-" if false or undefined
 *
 * @example
 * boolYesDash(true) // returns "Yes"
 * boolYesDash(false) // returns "-"
 * boolYesDash(undefined) // returns "-"
 */
export function boolYesDash(value: boolean | undefined): string {
  return value === true ? "Yes" : "-";
}

/**
 * Gets the current date in dd/MM/yyyy format
 *
 * @returns Current date formatted as dd/MM/yyyy
 *
 * @example
 * getCurrentDate() // returns "24/10/2025" (for October 24, 2025)
 */
export function getCurrentDate(): string {
  return formatDate(new Date());
}

/**
 * Formats a date in dd/MM/yyyy format
 *
 * @param date - Date object to format
 * @returns Date formatted as dd/MM/yyyy
 *
 * @example
 * formatDate(new Date(2025, 9, 24)) // returns "24/10/2025"
 */
export function formatDate(date: Date): string {
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are 0-indexed
  const year = date.getFullYear();

  return `${day}/${month}/${year}`;
}
