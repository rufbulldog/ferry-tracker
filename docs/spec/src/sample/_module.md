---
type: l2-module
spec_version: 1
path: src/sample
file_count: 6
total_lines: 466
extractor_version: 1.0.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.302Z
---

# src/sample — Module Spec

**Folder:** `src/sample`
**Files:** 6 · **Lines:** 466

## File inventory

| File | Lines | Purpose |
|---|---|---|
| [`flag.ts`](./flag.md) | 19 |  |
| [`places.ts`](./places.md) | 12 |  |
| [`sampleFerries.ts`](./sampleFerries.md) | 348 |  |
| [`sampleMode.ts`](./sampleMode.md) | 34 | The body the backend would send. Throws for a call the sample doesn't know. |
| [`storage.ts`](./storage.md) | 31 |  |
| [`useSample.ts`](./useSample.md) | 22 | Opens or leaves sample data, dropping everything loaded from the other side. |

## Public surface

Files in this folder imported from elsewhere:

- `flag.ts` — used by 1 file
  - `src/context/ThemeContext.tsx`
- `places.ts` — used by 3 files
  - `app/(tabs)/settings.tsx`
  - `src/hooks/useUserLocation.ts`
  - `src/hooks/useWatchedLocation.ts`
- `sampleMode.ts` — used by 5 files
  - `app/(tabs)/settings.tsx`
  - `src/api/backend.ts`
  - `src/api/client.ts`
  - `src/components/CheckInFAB.tsx`
  - `src/hooks/useDriveTimes.ts`
- `storage.ts` — used by 4 files
  - `app/(tabs)/index.tsx`
  - `src/context/RouteContext.tsx`
  - `src/hooks/useTimer.ts`
  - `src/store/personalLocations.ts`
- `useSample.ts` — used by 12 files
  - `app/(tabs)/index.tsx`
  - `app/(tabs)/settings.tsx`
  - `app/(tabs)/timer.tsx`
  - `app/(tabs)/vessels.tsx`
  - `src/components/MainDepartureCard.tsx`
  - `src/components/SampleData.tsx`
  - `src/context/BestSailingContext.tsx`
  - `src/context/RouteContext.tsx`
  - `src/context/ThemeContext.tsx`
  - `src/hooks/useLiveActivity.ts`
  - `src/hooks/useUserLocation.ts`
  - `src/hooks/useWatchedLocation.ts`

## Internal-only files

Files in this folder not imported by any file outside it (candidates for cleanup or relocation):

- `sampleFerries.ts`

## Cross-refs

- Source folder: [`src/sample/`](../../../src/sample/)
