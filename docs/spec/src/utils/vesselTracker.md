---
type: l1-file
spec_version: 1
source: src/utils/vesselTracker.ts
content_sha: e593cdae1cf81913abe9f849b4072a8f60fbb46139229eb8b7bde65ad3b21fdc
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-11-12T07:28:28.256Z
---

# vesselTracker.ts

**Path:** `src/utils/vesselTracker.ts`
**Lines:** 236
**Language:** TypeScript

## Exports

| Name | Kind | Signature |
|---|---|---|
| `themeVesselPalette` | function | `(colors: { pillText: string; text: string; textMuted: string }): string[]` |
| `readableOn` | function | `(hex: string): '#000000' \| '#FFFFFF'` |
| `vesselCode` | function | `(name: string): string` |
| `terminalName` | function | `(id: number \| null, fallback?: string \| null): string` |
| `terminalCoords` | function | `(id: number \| null): { lat: number; lon: number } \| null` |
| `crossingProgress` | function | `(pos: { lat: number; lon: number }, from: { lat: number; lon: number } \| null, to: { lat: number; lon: number } \| null): number \| null` |
| `buildTrackedVessels` | function | `(vessels: readonly VesselLocation[] \| undefined, enabledGroups: readonly RouteGroup[], now: Date = new Date(), palette: readonly string[] = VESSEL_COLORS): TrackedVessel[]` |
| `stackSlots` | function | `(vessels: readonly { lat: number; lon: number }[], withinMeters = 1500): number[]` |
| `regionForGroups` | function | `(groups: readonly RouteGroup[]): { latitude: number; longitude: number; latitudeDelta: number; longitudeDelta: number; }` |
| `ROUTE_ABBREV` | const | `Record<RouteGroup, string>` |
| `VESSEL_COLORS` | const | `['#4C9AFF', '#C084FC', '#2DD4BF', '#F472B6', '#FACC15', '#94A3B8']` |
| `VesselStatus` | type |  |
| `TrackedVessel` | interface |  |
| `GROUP_TERMINALS` | const | `Record<RouteGroup, [number, number]>` |

### Documented exports

- **`themeVesselPalette`** — Theme-driven vessel colors. A route shows 1–3 boats, so three is enough:
- **`readableOn`** — Black or white, whichever reads better on `hex`.
- **`crossingProgress`** — Share of the crossing done, by straight-line distance between the two docks.
- **`stackSlots`** — Boats tied up together (e.g. two at Kingston) sit on the same spot; give each
- **`regionForGroups`** — Map region covering the enabled routes' terminals, with some margin.

## Imports

**Internal:**
- `../api/types` (`VesselLocation`)
- `./constants` (`TERMINALS`)
- `./geo` (`haversineDistance`)
- `./locations` (`getTerminalLocation`)
- `./routeGroups` (`ALL_ROUTE_GROUPS`, `RouteGroup`)
- `./sailingStats` (`DelayBand`, `delayBand`)
- `./time` (`parseDate`)
