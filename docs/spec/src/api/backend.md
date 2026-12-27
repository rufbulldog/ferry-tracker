---
type: l1-file
spec_version: 1
source: src/api/backend.ts
content_sha: 3c002b05777b9ce26df5e54250af2d3644b54c779bd19c9d66c4f901b7aea5b3
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.149Z
---

# backend.ts

**Path:** `src/api/backend.ts`
**Lines:** 92
**Language:** TypeScript

## Exports

| Name | Kind | Signature |
|---|---|---|
| `getTransitRecords` | function | `(): Promise<TransitRecord[]>` |
| `createTransitRecord` | function | `(input: CreateTransitRecordInput): Promise<TransitRecord>` |
| `deleteTransitRecord` | function | `(id: string): Promise<void>` |
| `getTodayTrends` | function | `(route: string): Promise<DepartureSnapshot[]>` |
| `getRecentTrends` | function | `(route: string, days: number = 7): Promise<DepartureSnapshot[]>` |
| `getLatestDepartures` | function | `(route: string, limit: number = 1): Promise<DepartureSnapshot[]>` |
| `CreateTransitRecordInput` | interface |  |
| `TrendsResponse` | interface |  |

## Imports

**Internal:**
- `../sample/sampleMode` (`isSampleMode`)
- `../types/storage` (`TransitRecord`, `DepartureSnapshot`)
- `./client` (`withSampleData`)

**External:**
- `axios` (`default as axios`)

## Side effects

- **Reads env:** `EXPO_PUBLIC_API_URL`
