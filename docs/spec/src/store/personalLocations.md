---
type: l1-file
spec_version: 1
source: src/store/personalLocations.ts
content_sha: 8992a78badade7f27bed7048f76e33c85bfe98578a08e220956d888734bed7cf
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.282Z
---

# personalLocations.ts

**Path:** `src/store/personalLocations.ts`
**Lines:** 85
**Language:** TypeScript

## Exports

| Name | Kind | Signature |
|---|---|---|
| `getPersonalCoords` | function | `(): PersonalCoords` |
| `getPersonalLoadCount` | function | `(): number` |
| `getContactNumber` | function | `(): string \| undefined` |
| `getPersonalLocations` | function | `(): KnownLocation[]` |
| `loadPersonalLocations` | function | `(): Promise<boolean>` |
| `setPersonalCoords` | function | `(next: PersonalCoords): Promise<void>` |
| `subscribePersonalLocations` | function | `(fn: () => void): () => void` |
| `Coord` | interface |  |
| `PersonalCoords` | interface |  |

### Documented exports

- **`getPersonalCoords`** — Current home/work coords and contact number (synchronous read of the cache).
- **`getPersonalLoadCount`** — How many times the places were loaded: 0 before startup, up again when sample data opens or closes.
- **`getContactNumber`** — Current check-in contact number (synchronous read of the cache).
- **`getPersonalLocations`** — Home/work as KnownLocation[] for distance / routing logic.
- **`loadPersonalLocations`** — Load persisted coords into the in-memory cache. Call once at startup.
- **`setPersonalCoords`** — Persist new coords and update the cache.
- **`subscribePersonalLocations`** — Subscribe to coord changes; returns an unsubscribe function.

## Imports

**Internal:**
- `../sample/storage` (`appStorage`, `PERSONAL_LOCATIONS_KEY as STORAGE_KEY`)
- `../types/location` (`KnownLocation`)
