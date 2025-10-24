/**
 * Adrenal CT Washout Calculator
 *
 * Calculates Absolute Percentage Washout (APW) and Relative Percentage Washout (RPW)
 * for adrenal mass characterization on CT imaging
 */

export class AdrenalWashoutCalculator {
  /**
   * Calculate adrenal washout percentages
   *
   * @param nc - Non-contrast Hounsfield units (optional)
   * @param enh - Enhanced/arterial phase Hounsfield units
   * @param delayed - Delayed phase Hounsfield units
   * @returns Formatted string with APW and/or RPW percentages
   *
   * @example
   * // With non-contrast (both APW and RPW)
   * AdrenalWashoutCalculator.calculate({ nc: 10, enh: 100, delayed: 60 })
   * // returns "APW = 44.4%, RPW = 40.0%"
   *
   * @example
   * // Without non-contrast (RPW only)
   * AdrenalWashoutCalculator.calculate({ enh: 100, delayed: 60 })
   * // returns "RPW = 40.0%"
   */
  static calculate(params: {
    nc?: number;
    enh: number;
    delayed: number;
  }): string {
    const { nc, enh, delayed } = params;

    const rpwDisp = this.calcRpw({ enh, delayed }).toFixed(1);

    if (nc !== undefined && nc !== null) {
      const apwDisp = this.calcApw({ nc, enh, delayed }).toFixed(1);
      return `APW = ${apwDisp}%, RPW = ${rpwDisp}%`;
    }

    return `RPW = ${rpwDisp}%`;
  }

  /**
   * Calculates the Absolute Percentage Washout (APW)
   *
   * Formula: APW = (enhanced - delayed) / (enhanced - non-contrast) × 100
   *
   * @param nc - Non-contrast Hounsfield units
   * @param enh - Enhanced/arterial phase Hounsfield units
   * @param delayed - Delayed phase Hounsfield units
   * @returns APW percentage
   * @throws {Error} If enhanced and non-contrast values are equal (division by zero)
   *
   * @example
   * AdrenalWashoutCalculator.calcApw({ nc: 10, enh: 100, delayed: 60 })
   * // returns 44.44444...
   */
  static calcApw(params: {
    nc: number;
    enh: number;
    delayed: number;
  }): number {
    const { nc, enh, delayed } = params;

    if (enh === nc) {
      throw new Error("Enhanced and non-contrast values cannot be equal");
    }

    const apw = ((enh - delayed) / (enh - nc)) * 100;
    return apw;
  }

  /**
   * Calculates the Relative Percentage Washout (RPW)
   *
   * Formula: RPW = (enhanced - delayed) / enhanced × 100
   *
   * @param enh - Enhanced/arterial phase Hounsfield units
   * @param delayed - Delayed phase Hounsfield units
   * @returns RPW percentage
   * @throws {Error} If enhanced value is zero (division by zero)
   *
   * @example
   * AdrenalWashoutCalculator.calcRpw({ enh: 100, delayed: 60 })
   * // returns 40.0
   */
  static calcRpw(params: { enh: number; delayed: number }): number {
    const { enh, delayed } = params;

    if (enh === 0) {
      throw new Error("Enhanced value cannot be zero");
    }

    return ((enh - delayed) / enh) * 100;
  }
}
