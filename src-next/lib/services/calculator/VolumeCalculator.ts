/**
 * Calculator for prostate volume from ellipsoid measurements
 */

import { parseStrToNumOrList } from "./utils/parser";
import type { ProstateSize } from "../../types/calculator.types";

export class VolumeCalculator {
  /**
   * Calculate prostate volume and provide diagnosis from string input
   *
   * @param input - String representation of 3 perpendicular diameters (comma/space separated)
   * @returns Formatted diagnosis string with volume and size assessment
   * - Empty string if input cannot be parsed or doesn't contain exactly 3 dimensions
   *
   * @example
   * VolumeCalculator.prostateFromString("3.5, 4.2, 3.8")
   * // returns "Normal size of prostate gland, measuring 30 ml in volume."
   *
   * VolumeCalculator.prostateFromString("5.0 4.5 4.2")
   * // returns "Enlarged size of prostate gland, measuring 50 ml in volume."
   */
  static prostateFromString(input: string): string {
    const parsed = parseStrToNumOrList(input);

    // Handle empty string return from parser
    if (parsed === "") {
      return "";
    }

    try {
      // Convert single value to array for consistency
      const dimensions = typeof parsed === "number" ? [parsed] : (parsed as number[]);

      // Validate exactly 3 dimensions
      if (dimensions.length !== 3) {
        return "";
      }

      return this.prostate(dimensions);
    } catch (error) {
      return "";
    }
  }

  /**
   * Calculate prostate volume and provide diagnosis
   *
   * @param dimensions - Array of 3 perpendicular diameters
   * @returns Formatted diagnosis string with volume and size assessment
   * @throws {Error} If dimensions array doesn't contain exactly 3 values
   *
   * @example
   * VolumeCalculator.prostate([3.5, 4.2, 3.8])
   * // returns "Normal size of prostate gland, measuring 30 ml in volume."
   */
  static prostate(dimensions: number[]): string {
    if (dimensions.length !== 3) {
      throw new Error("Prostate calculation requires exactly 3 dimensions");
    }

    const volume = this._ellipsoid(dimensions[0], dimensions[1], dimensions[2]);
    let diagnosis: ProstateSize;

    if (volume < 25) {
      diagnosis = "Normal";
    } else if (volume === 25) {
      diagnosis = "Normal or Prominent";
    } else if (volume < 40) {
      diagnosis = "Prominent";
    } else if (volume === 40) {
      diagnosis = "Prominent or Enlarged";
    } else {
      diagnosis = "Enlarged";
    }

    return `${diagnosis} size of prostate gland, measuring ${Math.round(volume)} ml in volume.`;
  }

  /**
   * Calculate ellipsoid volume from 3 perpendicular diameters
   *
   * Uses the formula: V = (4/3) × π × (d1/2) × (d2/2) × (d3/2)
   *
   * @param d1 - First diameter
   * @param d2 - Second diameter
   * @param d3 - Third diameter
   * @returns Volume in cubic units
   *
   * @private
   */
  private static _ellipsoid(d1: number, d2: number, d3: number): number {
    return (4 / 3) * Math.PI * (d1 / 2) * (d2 / 2) * (d3 / 2);
  }
}
