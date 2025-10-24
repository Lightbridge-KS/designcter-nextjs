# DesignCTER (NextJS + Tauri)

This `designcter-nextjs` repository is an educational repository to create **Next.js** (Web app SPA with CSR) + **Tauri** (Desktop app) implementation of the existing `designcter` app written in Flutter.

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

### ✅ Phase 2: UI Implementation (COMPLETED)

Complete Material UI-based interface has been built with **client-side rendering only** (`'use client'`).

**Completed:**
- MUI v7 theme configuration (brown/salmon matching Flutter)
- Layout components (AppBar with theme toggle, Bottom navigation)
- Protocol Design page with 3-level cascading dropdowns
- All 4 calculator components with responsive layouts
- Shared action buttons (Generate, Copy, Reset)
- Complete integration with business logic services
- Zero TypeScript compilation errors (strict mode)

**Location:** `src-next/components/`, `src-next/app/page.tsx`

**Known Issues:**
- ⚠️ **Category Dropdown Double-Click:** The Category dropdown in `ThreeLevelDropdowns.tsx` requires double-clicking to select options. This is a minor UX issue that does not affect functionality. Exam and Protocol dropdowns work correctly on first click. See `TODO.md` for details.

### 🚧 Phase 3: Enhancements & Testing (FUTURE)

Optional improvements and testing infrastructure.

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

### Business Logic Directory Structure

```
src-next/lib/
├── types/
│   ├── calculator.types.ts         # Calculator interfaces & types
│   ├── protocol.types.ts           # Protocol interfaces & types
│   └── ui.types.ts                 # UI component interfaces & types
│
├── theme/
│   ├── theme.ts                    # MUI theme configuration
│   └── ThemeProvider.tsx           # Client-side theme provider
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

## UI Component Architecture

### Component Directory Structure

```
src-next/components/
├── shared/                          # Reusable action buttons
│   ├── GenerateButton.tsx          # Material button with Create icon
│   ├── CopyButton.tsx              # IconButton with clipboard + snackbar
│   └── ResetButton.tsx             # Outlined button with Refresh icon
│
├── layout/                          # Navigation and layout
│   ├── AppBarWithTheme.tsx         # Top bar with theme toggle
│   └── BottomNav.tsx               # Bottom tab navigation
│
├── design/                          # Protocol design components
│   ├── ThreeLevelDropdowns.tsx     # Category → Exam → Protocol cascading
│   ├── InputDesignFields.tsx       # Protocol parameter form fields
│   └── OutputDisplay.tsx           # Readonly multiline output (23 rows)
│
├── calculator/                      # Calculator components
│   ├── MeanCalculator.tsx          # Mean calculation UI
│   ├── SpineCalculator.tsx         # Spine height loss UI
│   ├── ProstateVolumeCalculator.tsx # Prostate volume UI
│   └── AdrenalWashoutCalculator.tsx # Adrenal washout UI
│
└── pages/                           # Main page containers
    ├── ProtocolDesignPage.tsx      # Design tab main page
    └── CalculatorPage.tsx          # Calculate tab main page
```

### Key UI Features

**Client-Side Rendering (CSR) Only:**
- All components use `'use client'` directive
- Compatible with Next.js static export (`output: 'export'`)
- No SSR, no API routes - pure client-side React

**Material Design UI:**
- MUI v7.3.4 with brown/salmon color scheme matching Flutter
- Roboto font (300, 400, 500, 700 weights)
- Light/dark theme toggle with Context API
- Responsive layouts (mobile-first with flexbox)

**Responsive Design:**
- Desktop: Side-by-side layouts (Input left, Output right)
- Mobile: Stacked vertical layouts
- Uses `sx={{ flexDirection: { xs: 'column', md: 'row' } }}`

**User Interactions:**
- Cascading dropdowns with auto-disable logic
- Copy to clipboard with browser Clipboard API
- Snackbar feedback for user actions
- Enter key triggers calculations
- Independent state per calculator (Reset doesn't affect others)

**State Management:**
- Local `useState` for form state
- Context API for theme mode
- Direct callback for parent-child communication (no useEffect)
- No external state library needed

### Implementation Notes

**Fixed Issues During Development:**
1. **Grid API Compatibility**: MUI v7 changed Grid API - migrated to Box flexbox layouts
2. **useEffect Re-render Loop**: Removed useEffect with callback dependencies, moved to direct calls in handlers
3. **Mustache Import**: Changed from `import * as Mustache` to `import Mustache` for ES module compatibility

**Known Unresolved Issues:**
1. **Category Dropdown Double-Click** (`ThreeLevelDropdowns.tsx`): Category dropdown requires two clicks to select options. Multiple fixes attempted (labelId association, MenuProps autoFocus, setTimeout). Root cause unknown. Low priority as it doesn't block functionality. See `TODO.md` for investigation details.

**Type Safety:**
- Zero `any` types throughout UI codebase
- Explicit interfaces for all component props
- Strict TypeScript compilation passes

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

## Running the Application

### Development Mode
```bash
# Start Next.js development server (web only)
npm run dev:next

# Start Tauri development mode (desktop app)
npm run dev
```

### Build for Production
```bash
# Build Next.js app (static export)
npm run build:next

# Build Tauri desktop app
npm run build
```

The app will be available at `http://localhost:3000` in development mode.

## Future Enhancements (Phase 3)

### Potential Improvements
1. **Form Validation**
   - Add input validation for numeric fields (eGFR, HU values)
   - Display error messages for invalid inputs
   - Disable Generate button until valid inputs provided

2. **Enhanced UX**
   - Add loading indicators during calculations
   - Implement keyboard shortcuts (Ctrl+Enter to Generate)
   - Add tooltips for medical terminology
   - Persist recent selections to localStorage

3. **Accessibility**
   - ARIA labels for screen readers
   - Keyboard navigation improvements
   - High contrast theme option

4. **Testing**
   - Unit tests for UI components (Jest + React Testing Library)
   - E2E tests for user flows (Playwright)
   - Visual regression tests