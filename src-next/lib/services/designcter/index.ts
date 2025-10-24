/**
 * DesignCTER Protocol Services
 *
 * Medical imaging protocol generation services for emergency departments
 */

// Main Designer class
export { Designer } from "./Designer";

// Protocol data
export {
  CHOICE_ID_MAP,
  ID_DISPLAY_MAP,
  PROTOCOL_INFO,
} from "./protocol-data";

// Templates
export { CT_TEMPLATE } from "./templates/ct-template";
export { MRI_TEMPLATE } from "./templates/mri-template";

// Utility functions
export {
  dashIfBlank,
  boolYesDash,
  getCurrentDate,
  formatDate,
} from "./utils/formatters";

// Re-export types
export type {
  ProtocolCategory,
  ProtocolType,
  ProtocolHierarchy,
  IdDisplayMap,
  ProtocolInfo,
  ProtocolDatabase,
  DesignerParams,
  TemplateData,
} from "../../types/protocol.types";
