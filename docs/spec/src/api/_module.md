---
type: l2-module
spec_version: 1
path: src/api
file_count: 6
total_lines: 362
extractor_version: 1.0.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.301Z
---

# src/api — Module Spec

**Folder:** `src/api`
**Files:** 6 · **Lines:** 362

## File inventory

| File | Lines | Purpose |
|---|---|---|
| [`backend.ts`](./backend.md) | 92 |  |
| [`client.ts`](./client.md) | 38 | Answers an instance's requests on the device while sample data is showing. |
| [`schedule.ts`](./schedule.md) | 34 | Full sailing schedule for a specific date and terminal pair (future planning). |
| [`terminals.ts`](./terminals.md) | 18 |  |
| [`types.ts`](./types.md) | 172 |  |
| [`vessels.ts`](./vessels.md) | 8 |  |

## Public surface

Files in this folder imported from elsewhere:

- `backend.ts` — used by 3 files
  - `src/hooks/useDailyTrends.ts`
  - `src/hooks/useLatestDeparture.ts`
  - `src/hooks/useTransitRecords.ts`
- `schedule.ts` — used by 2 files
  - `src/hooks/useFutureSchedule.ts`
  - `src/hooks/useNextDepartures.ts`
- `terminals.ts` — used by 3 files
  - `src/hooks/useTerminalBulletins.ts`
  - `src/hooks/useTerminalConditions.ts`
  - `src/hooks/useTerminalWaitTimes.ts`
- `types.ts` — used by 6 files
  - `infra/lambda/plan/plan.ts`
  - `src/hooks/useTerminalWaitTimes.ts`
  - `src/sample/sampleFerries.ts`
  - `src/utils/bulletins.ts`
  - `src/utils/composeDepartures.ts`
  - `src/utils/vesselTracker.ts`
- `vessels.ts` — used by 1 file
  - `src/hooks/useVesselLocations.ts`

## Internal-only files

Files in this folder not imported by any file outside it (candidates for cleanup or relocation):

- `client.ts`

## Cross-refs

- Source folder: [`src/api/`](../../../src/api/)
