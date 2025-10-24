/**
 * MRI Protocol Mustache Template
 *
 * Template for generating MRI imaging protocol outputs
 */

export const MRI_TEMPLATE = `{{header}}
ET tube: {{hasETT}}
C1: {{hasC1}}
Precaution: {{hasPrecaution}}
Special instructions: {{specialInst}}
Ref physician name: {{refPhysicianName}}
Ref physician tel: {{refPhysicianTel}}`;
