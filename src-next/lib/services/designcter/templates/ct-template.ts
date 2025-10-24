/**
 * CT Protocol Mustache Template
 *
 * Template for generating CT imaging protocol outputs
 */

export const CT_TEMPLATE = `{{#examName}}
Exam: {{examName}}
{{/examName}}
{{#protocolName}}
Protocol name: {{protocolName}}
{{/protocolName}}
{{#phaseDesignText}}
{{phaseDesignText}}
{{/phaseDesignText}}
{{#contrastText}}
Contrast route: {{contrastText}}
{{/contrastText}}
{{#useIVcontrast}}
NPO time: {{npoTime}}
eGFR ({{egfrDate}}): {{egfrValue}}
Renal premed: {{renalPremed}}
Allergy premed: {{allergyPremed}}
Pregnancy: {{pregnancy}}
{{/useIVcontrast}}
ET tube: {{hasETT}}
C1: {{hasC1}}
Precaution: {{hasPrecaution}}
Special instructions: {{specialInst}}
Ref physician name: {{refPhysicianName}}
Ref physician tel: {{refPhysicianTel}}`;
