/**
 * Calculator for spine height loss and compression fracture assessment
 */

import { parseStrToNumOrList } from "./utils/parser";
import { calculateMean } from "./utils/statistics";
import type { SpineSeverity } from "../../types/calculator.types";

export class SpineCalculator {
  /**
   * Calculates spine height loss from string inputs
   *
   * @param normalCm - String representation of normal vertebral heights
   * @param collapsedCm - String representation of collapsed vertebral heights
   * @returns Formatted string with compression fracture diagnosis and height loss percentage
   *
   * @example
   * SpineCalculator.spineHeightLossFromString({
   *   normalCm: "2.5, 2.6, 2.4",
   *   collapsedCm: "1.8, 1.9, 1.7"
   * })
   * // returns "Moderate compression fracture (28% height loss)."
   */
  static spineHeightLossFromString(params: {
    normalCm: string;
    collapsedCm: string;
  }): string {
    const { normalCm, collapsedCm } = params;

    // Parse normal heights
    const normalParsed = parseStrToNumOrList(normalCm);
    if (normalParsed === "") {
      return "";
    }

    // Parse collapsed heights
    const collapsedParsed = parseStrToNumOrList(collapsedCm);
    if (collapsedParsed === "") {
      return "";
    }

    // Convert to arrays for consistency
    const normalList =
      typeof normalParsed === "number" ? [normalParsed] : (normalParsed as number[]);
    const collapsedList =
      typeof collapsedParsed === "number" ? [collapsedParsed] : (collapsedParsed as number[]);

    // Call existing method
    return this.spineHeightLoss({
      normalCm: normalList,
      collapsedCm: collapsedList,
    });
  }

  /**
   * Calculates spine height loss percentage and provides diagnostic assessment
   *
   * @param normalCm - Array of normal vertebral heights in centimeters
   * @param collapsedCm - Array of collapsed vertebral heights in centimeters
   * @returns Formatted string with compression fracture diagnosis and height loss percentage
   *
   * @example
   * SpineCalculator.spineHeightLoss({
   *   normalCm: [2.5, 2.6, 2.4],
   *   collapsedCm: [1.8, 1.9, 1.7]
   * })
   * // returns "Moderate compression fracture (28% height loss)."
   */
  static spineHeightLoss(params: {
    normalCm: number[];
    collapsedCm: number[];
  }): string {
    const { normalCm, collapsedCm } = params;

    // Calculate mean if input as list
    const normalMean = calculateMean(normalCm);
    const collapsedMean = calculateMean(collapsedCm);

    // Calculate loss percentage
    const lossPercent = ((normalMean - collapsedMean) / normalMean) * 100;

    if (lossPercent < 0) {
      return "";
    }

    // Get diagnosis
    const diagnosis = this._spineHeightLossDx(lossPercent);

    // Format output
    return `${diagnosis} compression fracture (${Math.round(lossPercent)}% height loss).`;
  }

  /**
   * Determines compression fracture severity based on height loss percentage
   *
   * @param lossPercent - Percentage of height loss
   * @returns Severity classification of compression fracture
   * @throws {Error} If loss percentage is negative
   *
   * @private
   */
  private static _spineHeightLossDx(lossPercent: number): SpineSeverity {
    // Negative case
    if (lossPercent < 0) {
      throw new Error("`collapsedCm` must be less than `normalCm`");
    }

    let diagnosis: SpineSeverity;

    if (lossPercent < 20) {
      diagnosis = "Less than mild";
    } else if (lossPercent < 25) {
      diagnosis = "Mild";
    } else if (lossPercent === 25) {
      diagnosis = "Mild to moderate";
    } else if (lossPercent < 40) {
      diagnosis = "Moderate";
    } else if (lossPercent === 40) {
      diagnosis = "Moderate to severe";
    } else {
      diagnosis = "Severe";
    }

    return diagnosis;
  }
}
