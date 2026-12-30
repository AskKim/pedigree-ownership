# `@askkim/pedigree-ownership`

Sole, co-ownership, lease, and stud-service attribution logic and editor section for The Free Pedigree Project.

- **Version:** `0.1.0-alpha.1` (Alpha V1)
- **Module ID:** `ownership`
- **Default status:** `hidden`
- **License:** `AGPL-3.0-or-later` (dual-licensed with `Apache-2.0`; see `NOTICE`)
- **Source files:** 2 files under `src/plugin/`

## Notes

- `ownershipAttribution.ts` is a pure, dependency-free helper for sole/co-owned/leased/stud-service attribution lines and return-date validation.
- `Ownership.tsx` provides the animal editor ownership arrangement UI section.
- Extracted as `defaultStatus: "hidden"` matching its current status in `A3-5`.

## Build & Verify

```bash
npm install
npm run verify
npm pack
```
