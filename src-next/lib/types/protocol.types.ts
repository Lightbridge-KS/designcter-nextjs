/**
 * Type definitions for protocol design system
 */

/**
 * Protocol categories (top level of hierarchy)
 */
export type ProtocolCategory = "body" | "neuro" | "trauma";

/**
 * Protocol type (CT or MRI)
 */
export type ProtocolType = "ct" | "mr";

/**
 * Three-level hierarchical protocol selection structure
 * Level 1: Category (body, neuro, trauma)
 * Level 2: Exam (ct_whole_abd, cta_pe, mri_spine, etc.)
 * Level 3: Protocol IDs (ct_whole_abd_routine, cta_pe_no_dvt, etc.)
 */
export type ProtocolHierarchy = Record<
  string, // Category
  Record<
    string, // Exam
    string[] // Protocol IDs
  >
>;

/**
 * ID to display name mapping
 */
export type IdDisplayMap = Record<string, string>;

/**
 * Individual protocol information
 */
export interface ProtocolInfo {
  examName: string;
  protocolName: string | false;
  useIVcontrast: boolean;
  phaseDesignText: string | false;
  contrastText: string;
}

/**
 * Complete protocol database structure
 * Maps protocol type (ct/mr) -> protocol ID -> protocol info
 */
export type ProtocolDatabase = Record<ProtocolType, Record<string, ProtocolInfo>>;

/**
 * Parameters for Designer class constructor
 */
export interface DesignerParams {
  /** Required: Protocol identifier */
  protocolId: string;

  /** NPO time before procedure (hours) */
  npoTime?: string;

  /** eGFR measurement date (defaults to today) */
  egfrDate?: string;

  /** eGFR value (ml/min/1.73m²) */
  egfrValue?: string;

  /** Renal protective medications */
  renalPremed?: string;

  /** Allergy premedications */
  allergyPremed?: string;

  /** Pregnancy status */
  pregnancy?: boolean;

  /** Endotracheal tube present */
  hasETT?: boolean;

  /** C1 vertebra concerns */
  hasC1?: boolean;

  /** Additional precautions */
  hasPrecaution?: string;

  /** Special imaging instructions */
  specialInst?: string;

  /** Referring physician name */
  refPhysicianName?: string;

  /** Referring physician phone */
  refPhysicianTel?: string;
}

/**
 * Data passed to Mustache template for rendering
 */
export interface TemplateData {
  examName: string;
  protocolName: string;
  useIVcontrast: boolean;
  phaseDesignText: string;
  contrastText: string;
  npoTime: string;
  egfrDate: string;
  egfrValue: string;
  renalPremed: string;
  allergyPremed: string;
  pregnancy: string;
  hasETT: string;
  hasC1: string;
  hasPrecaution: string;
  specialInst: string;
  refPhysicianName: string;
  refPhysicianTel: string;
  [key: string]: string | boolean; // Allow additional dynamic properties
}
