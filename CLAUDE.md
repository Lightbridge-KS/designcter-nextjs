# DesignCTER - Next.js

This `designcter-nextjs` repository is an educational repository to create **Next.js** (Web app SPA with CSR) + **Tauri** (Desktop app) implementation of the existing `designcter` app written in Flutter.

- Flutter `designcter` app main logic source code is provided at `_designcter_flutter/`

## Project Status

### ✅ Phase 1: Business Logic Migration (COMPLETED)

All core business logic has been successfully migrated from Flutter/Dart to TypeScript with 100% feature parity.

**Completed:**
- 4 medical calculators (Mean, Spine, Volume, Adrenal Washout)
- Protocol design system with ~56 CT + 1 MRI protocols
- Mustache template rendering for protocol generation
- Complete type definitions with strict TypeScript mode
- Utility modules (parser, statistics, formatters)

**Location:** `src-next/lib/`

### 🚧 Phase 2: UI Implementation (NEXT)

Need to build React UI components to utilize the completed business logic services.

## Business Logic Architecture

### Calculator Services (`src-next/lib/services/calculator/`)

Four medical calculators for emergency radiology:

1. **MeanCalculator** - Dose/measurement averaging
   ```typescript
   import { MeanCalculator } from '@/lib/services/calculator';

   const result = MeanCalculator.calculateFromString("1.5, 2.3, 3.1");
   // Returns: "2.3"
   ```

2. **SpineCalculator** - Compression fracture severity assessment
   ```typescript
   import { SpineCalculator } from '@/lib/services/calculator';

   const result = SpineCalculator.spineHeightLossFromString({
     normalCm: "2.5, 2.6, 2.4",
     collapsedCm: "1.8, 1.9, 1.7"
   });
   // Returns: "Moderate compression fracture (28% height loss)."
   ```

3. **VolumeCalculator** - Prostate volume from ellipsoid measurements
   ```typescript
   import { VolumeCalculator } from '@/lib/services/calculator';

   const result = VolumeCalculator.prostateFromString("3.5, 4.2, 3.8");
   // Returns: "Normal size of prostate gland, measuring 30 ml in volume."
   ```

4. **AdrenalWashoutCalculator** - CT washout analysis
   ```typescript
   import { AdrenalWashoutCalculator } from '@/lib/services/calculator';

   const result = AdrenalWashoutCalculator.calculate({
     nc: 10,
     enh: 100,
     delayed: 60
   });
   // Returns: "APW = 44.4%, RPW = 40.0%"
   ```

### Protocol Design Services (`src-next/lib/services/designcter/`)

Generates CT/MRI imaging protocol templates for emergency departments.

**Protocol Database:**
- **56 CT protocols** across categories: Body, Neuro, Trauma
- **1 MRI protocol** (Screening Whole Spine)
- Hierarchical selection: Category → Exam → Protocol

**Usage Example:**
```typescript
import { Designer } from '@/lib/services/designcter';

const designer = new Designer({
  protocolId: 'ct_whole_abd_routine',
  npoTime: '6 hours',
  egfrValue: '90',
  pregnancy: false,
  hasETT: true,
  refPhysicianName: 'Dr. Smith',
  refPhysicianTel: '081-234-5678'
});

const template = designer.generate();
// Returns: Formatted CT protocol template with all imaging details
```

**Protocol Data Access:**
```typescript
import { CHOICE_ID_MAP, ID_DISPLAY_MAP, PROTOCOL_INFO } from '@/lib/services/designcter';

// Hierarchical protocol selection
const bodyExams = CHOICE_ID_MAP.body; // { ct_whole_abd: [...], cta_whole_abd: [...], ... }

// Display names for dropdowns
const examName = ID_DISPLAY_MAP.ct_whole_abd; // "CTWA"

// Protocol details
const protocolInfo = PROTOCOL_INFO.ct.ct_whole_abd_routine;
// { examName, protocolName, useIVcontrast, phaseDesignText, contrastText }
```

### Directory Structure

```
src-next/lib/
├── types/
│   ├── calculator.types.ts         # Calculator interfaces & types
│   └── protocol.types.ts           # Protocol interfaces & types
│
├── services/
│   ├── calculator/
│   │   ├── utils/
│   │   │   ├── parser.ts           # String parsing (comma/space-separated)
│   │   │   └── statistics.ts       # Statistical calculations
│   │   ├── MeanCalculator.ts       # Mean calculator
│   │   ├── SpineCalculator.ts      # Spine height loss calculator
│   │   ├── VolumeCalculator.ts     # Prostate volume calculator
│   │   ├── AdrenalWashoutCalculator.ts  # Adrenal washout calculator
│   │   └── index.ts                # Public API exports
│   │
│   └── designcter/
│       ├── utils/
│       │   └── formatters.ts       # Date/string formatting utilities
│       ├── templates/
│       │   ├── ct-template.ts      # CT Mustache template
│       │   └── mri-template.ts     # MRI Mustache template
│       ├── protocol-data.ts        # Complete protocol database
│       ├── Designer.ts             # Main protocol generator class
│       └── index.ts                # Public API exports
```

## Key Implementation Details

### TypeScript Best Practices
- **Zero `any` types** - Full type safety with explicit types
- **Class-based OOP** architecture for services
- **Const assertions** for immutable protocol data
- **Strict null/undefined handling** with optional chaining (`??`, `?.`)
- **Comprehensive JSDoc** documentation on all public methods
- **Barrel exports** (`index.ts`) for clean public APIs

### Medical Domain Logic
All business logic maintains 100% fidelity with the Flutter implementation:

- **Spine Compression Severity:** <20% = "Less than mild", 20-25% = "Mild", 25-40% = "Moderate", 40%+ = "Moderate to severe" or "Severe"
- **Prostate Volume Classification:** <25ml = "Normal", 25-40ml = "Prominent", 40ml+ = "Enlarged"
- **Adrenal Washout:** APW = (enh-delayed)/(enh-nc)×100, RPW = (enh-delayed)/enh×100
- **Protocol Templates:** Mustache-based with conditional sections for IV contrast, phase design, safety parameters

### Offline-First Design
- All protocol data bundled as TypeScript constants
- No runtime API calls required
- Compatible with Next.js static export mode
- Works in hospital intranet environments without internet

## TauriNext Template

This repository uses the `TauriNext` template which has everything configured to build Next.js + Tauri applications.

See `TauriNext.md` for detailed template documentation including:
- Static export configuration (`output: 'export'`)
- Build pipeline (dev/production)
- TypeScript strict mode setup
- Image handling (unoptimized)
- Platform support (web + desktop)

## Next Steps: UI Implementation

The following UI components need to be built (refer to `_designcter_flutter/lib/widgets/` for Flutter reference):

### 1. Calculator Pages
- Mean Calculator UI (`app_mean.dart` reference)
- Spine Height Loss Calculator UI (`app_spine.dart` reference)
- Prostate Volume Calculator UI (`app_prostate_volume.dart` reference)
- Adrenal Washout Calculator UI (`app_adrenal_washout_calculator.dart` reference)

**Common Pattern:**
- Input fields (left side)
- Output field (right side)
- Action buttons: Generate, Copy, Reset

### 2. Protocol Design Pages
- Category selection dropdown (Body, Neuro, Trauma)
- Exam selection dropdown (dynamic based on category)
- Protocol selection dropdown (dynamic based on exam)
- Input form for protocol parameters (NPO time, eGFR, etc.)
- Output display area
- Action buttons: Generate, Copy, Reset

### 3. Shared Components
- Navigation (bottom tabs or sidebar)
- Theme toggle (system/light/dark)
- Copy to clipboard functionality
- Form validation and error handling

### 4. State Management
Consider using:
- React `useState` + `useReducer` for local form state
- Context API for theme and navigation state
- No external state library needed (simple domain)

### 5. Styling
Options:
- CSS Modules (already configured in TauriNext)
- Tailwind CSS (needs installation)
- MUI/Material-UI (needs installation)
- Styled-components (needs installation)

## Testing (Future)

Unit tests should be added for:
- Calculator business logic (Jest)
- Designer template generation (Jest)
- Parser edge cases (empty strings, invalid formats)
- React components (Jest + React Testing Library)

## Design Reference

See `_design/` directory for UI mockups:
- `DesignCTER-DesignTab.png` - Protocol design interface
- `DesignCTER-Flutter-UI.png` - Overall Flutter app UI

## Dependencies

**Production:**
- `mustache` ^4.2.0 - Template rendering
- Next.js, React, Tauri (from TauriNext template)

**Development:**
- `@types/mustache` ^4.2.6 - TypeScript types
- TypeScript, ESLint (from TauriNext template) 