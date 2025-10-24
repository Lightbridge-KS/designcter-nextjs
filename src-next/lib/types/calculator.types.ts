/**
 * Type definitions for medical calculators
 */

/**
 * Input types accepted by calculators
 */
export type CalculatorInput = string | number | number[];

/**
 * Result wrapper for calculator operations
 */
export interface CalculatorResult<T> {
  success: boolean;
  value?: T;
  error?: string;
}

/**
 * Spine compression fracture severity levels
 */
export type SpineSeverity =
  | "Less than mild"
  | "Mild"
  | "Mild to moderate"
  | "Moderate"
  | "Moderate to severe"
  | "Severe";

/**
 * Spine calculator result
 */
export interface SpineResult {
  compressionPercent: number;
  severity: SpineSeverity;
  formatted: string;
}

/**
 * Prostate volume size classifications
 */
export type ProstateSize =
  | "Normal"
  | "Normal or Prominent"
  | "Prominent"
  | "Prominent or Enlarged"
  | "Enlarged";

/**
 * Volume calculator result
 */
export interface VolumeResult {
  volume: number;
  sizeClassification: ProstateSize;
  formatted: string;
}

/**
 * Adrenal washout calculator result
 */
export interface AdrenalWashoutResult {
  absolutePercentWashout: number;
  relativePercentWashout: number;
  formatted: string;
}
