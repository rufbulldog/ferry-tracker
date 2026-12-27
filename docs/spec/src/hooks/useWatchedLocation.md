---
type: l1-file
spec_version: 1
source: src/hooks/useWatchedLocation.ts
content_sha: ba7a84641d7a34dcacf144cfa1e8893f3aa0f3a121a604b946197491b67a6762
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.277Z
---

# useWatchedLocation.ts

**Path:** `src/hooks/useWatchedLocation.ts`
**Lines:** 70
**Language:** TypeScript

## Exports

| Name | Kind | Signature |
|---|---|---|
| `useWatchedLocation` | function | `(): WatchedLocation \| null` |
| `WatchedLocation` | interface |  |

### Documented exports

- **`useWatchedLocation`** — Continuously updated position while the app is in the foreground — for the

## Imports

**Internal:**
- `../sample/places` (`SAMPLE_LOCATION`)
- `../sample/useSample` (`useSampleMode`)

**External:**
- `expo-location` (`* as Location`)
- `react` (`useEffect`, `useState`)
- `react-native` (`AppState`)
