/**
 * Designer - Medical imaging protocol template generator
 *
 * Generates CT and MRI protocol templates for emergency departments by combining
 * protocol data with user-provided parameters using Mustache templating.
 */

import * as Mustache from "mustache";
import { PROTOCOL_INFO } from "./protocol-data";
import { CT_TEMPLATE } from "./templates/ct-template";
import { MRI_TEMPLATE } from "./templates/mri-template";
import {
  dashIfBlank,
  boolYesDash,
  getCurrentDate,
} from "./utils/formatters";
import type {
  DesignerParams,
  ProtocolInfo,
  TemplateData,
  ProtocolType,
} from "../../types/protocol.types";

/**
 * Designer class for generating medical imaging protocol templates
 *
 * @example
 * ```typescript
 * const designer = new Designer({
 *   protocolId: 'ct_whole_abd_routine',
 *   npoTime: '6 hours',
 *   egfrValue: '90',
 *   pregnancy: false,
 *   hasETT: true,
 *   refPhysicianName: 'Dr. Smith',
 * });
 *
 * const template = designer.generate();
 * console.log(template);
 * ```
 */
export class Designer {
  private readonly params: DesignerParams;

  /**
   * Creates a new Designer instance
   *
   * @param params - Protocol generation parameters
   * @param params.protocolId - Required protocol identifier from protocol database
   * @param params.npoTime - NPO time before procedure (for IV contrast protocols)
   * @param params.egfrDate - Date of eGFR measurement (defaults to current date)
   * @param params.egfrValue - eGFR value in mL/min/1.73m² (for contrast safety)
   * @param params.renalPremed - Renal protection medications
   * @param params.allergyPremed - Allergy prevention medications
   * @param params.pregnancy - Pregnancy status (for radiation safety)
   * @param params.hasETT - Presence of endotracheal tube
   * @param params.hasC1 - C1 vertebra concerns or instability
   * @param params.hasPrecaution - Additional safety precautions
   * @param params.specialInst - Special imaging instructions
   * @param params.refPhysicianName - Referring physician's name
   * @param params.refPhysicianTel - Referring physician's telephone
   */
  constructor(params: DesignerParams) {
    this.params = params;
  }

  /**
   * Generates a formatted protocol template
   *
   * Main public method that orchestrates the template generation process.
   * Automatically determines whether to generate a CT or MRI protocol based on
   * the protocol ID.
   *
   * @returns Formatted protocol template ready for use
   * @throws {Error} If the protocol ID is not found in the protocol database
   *
   * @example
   * ```typescript
   * const designer = new Designer({ protocolId: 'ct_whole_abd_routine' });
   * const template = designer.generate();
   * console.log(template);
   * // Output: Formatted CT protocol with exam details, phases, contrast info, etc.
   * ```
   */
  generate(): string {
    const protocolType = this.getProtocolType();

    if (protocolType === "mr") {
      return this.designMR();
    } else {
      return this.designCT();
    }
  }

  /**
   * Determines the protocol type (CT or MRI) from the protocol ID
   *
   * @returns Protocol type ('ct' or 'mr')
   * @private
   */
  private getProtocolType(): ProtocolType {
    const { protocolId } = this.params;

    // Check if it's an MRI protocol
    const mriProtocolIds: string[] = ["mri_screening_whole_spine"];

    if (mriProtocolIds.includes(protocolId)) {
      return "mr";
    }

    return "ct";
  }

  /**
   * Generates a CT protocol template
   *
   * Handles the generation of CT (Computed Tomography) protocol templates
   * by combining protocol data with user-provided parameters.
   *
   * Process:
   * 1. Retrieves protocol information from protocol database
   * 2. Prepares template data by combining protocol info with user parameters
   * 3. Renders the final template using Mustache templating
   *
   * @returns Formatted CT protocol template
   * @throws {Error} If the protocol ID is not found in CT protocols
   *
   * @private
   */
  private designCT(): string {
    const { protocolId } = this.params;

    // Get protocol info from the data structure
    const protocolInfo = PROTOCOL_INFO.ct[protocolId];
    if (!protocolInfo) {
      throw new Error(`Protocol ID not found: ${protocolId}`);
    }

    // Prepare data for template
    const data = this._prepareCTData(protocolInfo);

    // Render template with Mustache (disable HTML escaping)
    return Mustache.render(CT_TEMPLATE, data);
  }

  /**
   * Generates an MRI protocol template
   *
   * Handles the generation of MRI (Magnetic Resonance Imaging) protocol
   * templates by combining protocol data with user-provided parameters.
   *
   * Process:
   * 1. Retrieves protocol information from protocol database
   * 2. Prepares template data by combining protocol info with user parameters
   * 3. Renders the final template using Mustache templating
   *
   * @returns Formatted MRI protocol template
   * @throws {Error} If the protocol ID is not found in MRI protocols
   *
   * @private
   */
  private designMR(): string {
    const { protocolId } = this.params;

    // Get protocol info from the data structure
    const protocolInfo = PROTOCOL_INFO.mr[protocolId];
    if (!protocolInfo) {
      throw new Error(`Protocol ID not found: ${protocolId}`);
    }

    // Prepare data for template
    const data = this._prepareMRData(protocolInfo);

    // Render template with Mustache (disable HTML escaping)
    return Mustache.render(MRI_TEMPLATE, data);
  }

  /**
   * Prepares data for CT protocol template rendering
   *
   * Processes protocol information and user parameters to create a data map
   * suitable for Mustache template rendering. Handles data formatting,
   * default values, and conditional inclusion of template sections.
   *
   * @param protocolInfo - Protocol data from protocol database
   * @returns Data map containing all template variables and their values
   *
   * @private
   */
  private _prepareCTData(protocolInfo: ProtocolInfo): TemplateData {
    // Extract protocol information
    const examName = protocolInfo.examName;
    const protocolName = protocolInfo.protocolName;
    const phaseDesignText = protocolInfo.phaseDesignText;
    const contrastText = protocolInfo.contrastText;
    const useIVContrast = protocolInfo.useIVcontrast ?? false;

    // Get parameters with defaults from instance fields
    const npoTimeValue = dashIfBlank(this.params.npoTime);
    const egfrValueValue = dashIfBlank(this.params.egfrValue);
    const egfrDateValue = this.params.egfrDate ?? getCurrentDate();
    const renalPremedValue = dashIfBlank(this.params.renalPremed);
    const allergyPremedValue = dashIfBlank(this.params.allergyPremed);
    const pregnancyValue = boolYesDash(this.params.pregnancy);
    const hasETTValue = boolYesDash(this.params.hasETT);
    const hasC1Value = boolYesDash(this.params.hasC1);
    const hasPrecautionValue = dashIfBlank(this.params.hasPrecaution);
    const specialInstValue = dashIfBlank(this.params.specialInst);
    const refPhysicianNameValue = dashIfBlank(this.params.refPhysicianName);
    const refPhysicianTelValue = dashIfBlank(this.params.refPhysicianTel);

    // Build data map for Mustache
    const data: TemplateData = {
      examName: examName,
      protocolName:
        typeof protocolName === "string" ? protocolName : "",
      phaseDesignText:
        typeof phaseDesignText === "string"
          ? phaseDesignText.trim()
          : "",
      contrastText: contrastText,
      useIVcontrast: useIVContrast,
      npoTime: npoTimeValue,
      egfrDate: egfrDateValue,
      egfrValue: egfrValueValue,
      renalPremed: renalPremedValue,
      allergyPremed: allergyPremedValue,
      pregnancy: pregnancyValue,
      hasETT: hasETTValue,
      hasC1: hasC1Value,
      hasPrecaution: hasPrecautionValue,
      specialInst: specialInstValue,
      refPhysicianName: refPhysicianNameValue,
      refPhysicianTel: refPhysicianTelValue,
    };

    return data;
  }

  /**
   * Prepares data for MRI protocol template rendering
   *
   * Processes MRI protocol information and user parameters to create a data map
   * suitable for Mustache template rendering. Handles MRI-specific data formatting
   * and conditional inclusion of contrast-related sections.
   *
   * @param protocolInfo - Protocol data from protocol database
   * @returns Data map containing all MRI template variables and their values
   *
   * @private
   */
  private _prepareMRData(protocolInfo: ProtocolInfo): TemplateData {
    // Extract protocol information
    // For MRI, the detailed protocol instructions are in phaseDesignText
    const header = protocolInfo.phaseDesignText || "";
    const useIVContrast = protocolInfo.useIVcontrast ?? false;

    // Get parameters with defaults from instance fields
    const npoTimeValue = dashIfBlank(this.params.npoTime);
    const egfrValueValue = dashIfBlank(this.params.egfrValue);
    const egfrDateValue = this.params.egfrDate ?? getCurrentDate();
    const renalPremedValue = dashIfBlank(this.params.renalPremed);
    const allergyPremedValue = dashIfBlank(this.params.allergyPremed);
    const pregnancyValue = boolYesDash(this.params.pregnancy);
    const hasETTValue = boolYesDash(this.params.hasETT);
    const hasC1Value = boolYesDash(this.params.hasC1);
    const hasPrecautionValue = dashIfBlank(this.params.hasPrecaution);
    const specialInstValue = dashIfBlank(this.params.specialInst);
    const refPhysicianNameValue = dashIfBlank(this.params.refPhysicianName);
    const refPhysicianTelValue = dashIfBlank(this.params.refPhysicianTel);

    // Build data map for Mustache
    const data: TemplateData = {
      header:
        typeof header === "string" ? header : "",
      examName: "", // Not used in MRI template
      protocolName: "", // Not used in MRI template
      phaseDesignText: "", // Not used in MRI template
      contrastText: "", // Not used in MRI template
      useIVcontrast: useIVContrast,
      npoTime: npoTimeValue,
      egfrDate: egfrDateValue,
      egfrValue: egfrValueValue,
      renalPremed: renalPremedValue,
      allergyPremed: allergyPremedValue,
      pregnancy: pregnancyValue,
      hasETT: hasETTValue,
      hasC1: hasC1Value,
      hasPrecaution: hasPrecautionValue,
      specialInst: specialInstValue,
      refPhysicianName: refPhysicianNameValue,
      refPhysicianTel: refPhysicianTelValue,
    };

    return data;
  }
}
