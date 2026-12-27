---
type: l1-file
spec_version: 1
source: src/sample/sampleFerries.ts
content_sha: d5aecbb6b24fed45ef0c9fcfb7ae4cd05a278251bd6c2e274497d7a30ebf3af9
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.279Z
---

# sampleFerries.ts

**Path:** `src/sample/sampleFerries.ts`
**Lines:** 348
**Language:** TypeScript

## Exports

| Name | Kind | Signature |
|---|---|---|
| `makeSampleFerries` | function | `(clock: () => number = Date.now): ({ method, path, params, body }: SampleRequest) => unknown` |
| `SampleRequest` | interface |  |

## Imports

**Internal:**
- `../api/types` (`DepartingSpace`, `ScheduleByDateResponse`, `TerminalBulletins`, `TerminalSailingSpace`, `TerminalWaitTimes`, `ValidDateRange`, `VesselLocation`)
- `../types/storage` (`DepartureSnapshot`, `TransitRecord`)
- `../utils/constants` (`ROUTES`, `TERMINALS`, `Route`)
