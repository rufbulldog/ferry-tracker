---
type: l1-file
spec_version: 1
source: src/sample/useSample.ts
content_sha: 3f6a7c13078eb623a43f04cbcc4da977b49f13662f9e64bfa1cef50633a607a0
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.282Z
---

# useSample.ts

**Path:** `src/sample/useSample.ts`
**Lines:** 22
**Language:** TypeScript

## Exports

| Name | Kind | Signature |
|---|---|---|
| `useSampleMode` | function | `(): boolean` |
| `useSwitchSample` | function | `(): (on: boolean) => void` |

### Documented exports

- **`useSwitchSample`** — Opens or leaves sample data, dropping everything loaded from the other side.

## Imports

**Internal:**
- `../store/checkIn` (`clearCheckIn`)
- `../store/personalLocations` (`loadPersonalLocations`)
- `./sampleMode` (`closeSample`, `isSampleMode`, `openSample`, `subscribeSampleMode`)

**External:**
- `@tanstack/react-query` (`useQueryClient`)
- `react` (`useCallback`, `useSyncExternalStore`)
