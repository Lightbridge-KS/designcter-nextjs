/**
 * UI Component Type Definitions
 *
 * TypeScript interfaces for React component props and state
 */

/**
 * Tab identifier for main navigation
 */
export type TabType = 'design' | 'calculate';

/**
 * Protocol selection state from three-level dropdowns
 */
export interface ProtocolSelection {
  category: string | null;
  exam: string | null;
  protocol: string | null;
}

/**
 * Design form input values for protocol generation
 */
export interface DesignFormInputs {
  protocolId: string | null;
  npoTime: string;
  egfrDate: string;
  egfrValue: string;
  renalPremed: string;
  allergyPremed: string;
  pregnancy: boolean;
  hasETT: boolean;
  hasC1: boolean;
  hasPrecaution: string;
  specialInst: string;
  refPhysicianName: string;
  refPhysicianTel: string;
}

/**
 * Calculator input/output state
 */
export interface CalculatorState {
  input: string;
  output: string;
}

/**
 * Spine calculator specific state
 */
export interface SpineCalculatorState {
  normalHeight: string;
  collapsedHeight: string;
  output: string;
}

/**
 * Adrenal washout calculator specific state
 */
export interface AdrenalWashoutState {
  preContrast: string;
  enhanced: string;
  delayed: string;
  output: string;
}
