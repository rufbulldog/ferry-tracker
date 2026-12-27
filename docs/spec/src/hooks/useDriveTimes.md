---
type: l1-file
spec_version: 1
source: src/hooks/useDriveTimes.ts
content_sha: b0acbab39e7cab3bcfb14ca6a065aee92aadfa6385e42931b695ad65602ac161
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.197Z
---

# useDriveTimes.ts

**Path:** `src/hooks/useDriveTimes.ts`
**Lines:** 82
**Language:** TypeScript

## Exports

| Name | Kind | Signature |
|---|---|---|
| `useDriveTimes` | function | `(origin: { lat: number; lon: number } \| null, destinations: DrivePoint[]): DriveMinutes` |
| `useDriveTimesTo` | function | `(origins: DrivePoint[], destination: { lat: number; lon: number } \| null): DriveMinutes` |
| `DrivePoint` | interface |  |
| `DriveMinutes` | type |  |

### Documented exports

- **`useDriveTimes`** — Apple Maps road drive times (with traffic) from `origin` to each point.
- **`useDriveTimesTo`** — Drive times from several fixed origins (far-side terminals) to one point
- **`DriveMinutes`** — Minutes by destination id; missing/null = unknown (use the estimate).

## Imports

**Internal:**
- `../../modules/ferry-live` (`FerryLive`)
- `../sample/sampleMode` (`isSampleMode`)

**External:**
- `@tanstack/react-query` (`useQuery`)
