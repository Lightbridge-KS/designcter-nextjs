# TODO - DesignCTER Next.js

## Known Issues

### 🐛 Category Dropdown Double-Click Issue

**Status:** Open (Low Priority)

**Description:**
The Category dropdown in `ThreeLevelDropdowns.tsx` requires double-clicking to select an option on the first interaction. The click flow is:

```
Click "Body" 1 → not selected → Click "Body" 2 → Selected "Body"
Click "Neuro" 1 → not selected → Click "Neuro" 2 → Selected "Neuro"
```

**Affected Component:**
- `src-next/components/design/ThreeLevelDropdowns.tsx` (Category Select only)

**Current Behavior:**
- Category dropdown: Requires 2 clicks to select
- Exam dropdown: Works correctly on first click
- Protocol dropdown: Works correctly on first click

**Attempted Fixes:**
1. ✅ Added proper `id`/`labelId` association between InputLabel and Select
2. ✅ Added `MenuProps={{ autoFocus: false }}` to prevent menu auto-focus
3. ✅ Tested `setTimeout` for deferred parent callback (reverted)

**Root Cause:**
Unknown. The issue appears to be specific to the Category dropdown despite identical implementation patterns with Exam and Protocol dropdowns. Possibly related to:
- MUI Select focus handling when dropdown is always enabled (vs initially disabled for Exam/Protocol)
- Parent component re-rendering timing
- Browser/React event propagation edge case

**Workaround:**
Users can work around by clicking twice on initial selection. This does not impact functionality, only UX.

**Next Steps:**
- Test with different MUI versions to isolate regression
- Create minimal reproduction case for MUI issue tracker
- Consider alternative dropdown libraries if MUI-specific
- Low priority - does not block core functionality

---

## Future Enhancements

### Phase 3: UX & Polish

- [ ] Fix Category dropdown double-click issue
- [ ] Add form validation for numeric inputs (eGFR, HU values)
- [ ] Add loading indicators during calculations
- [ ] Implement keyboard shortcuts (Ctrl+Enter to Generate)
- [ ] Add tooltips for medical terminology
- [ ] Persist recent selections to localStorage

### Phase 3: Accessibility

- [ ] Add ARIA labels for screen readers
- [ ] Improve keyboard navigation
- [ ] Add high contrast theme option

### Phase 3: Testing

- [ ] Unit tests for UI components (Jest + React Testing Library)
- [ ] E2E tests for user flows (Playwright)
- [ ] Visual regression tests

### Phase 4: Advanced Features (Optional)

- [ ] Export protocols to PDF
- [ ] Protocol template customization
- [ ] User-defined protocol library
- [ ] Multi-language support (Thai/English)
