---
type: l1-file
spec_version: 1
source: src/components/FerryCard.tsx
content_sha: cf8e06064a3be2bd126a9f2b96f52694f8ab8269f067cb4df91aede6f35757c8
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-21T02:00:12.468Z
---

# FerryCard.tsx

**Path:** `src/components/FerryCard.tsx`
**Lines:** 297
**Language:** TypeScript (TSX)

## Exports

| Name | Kind | Signature |
|---|---|---|
| `FerryCard` | function | `({ departure, isMainCard = false, }: FerryCardProps): any` |

## Imports

**Internal:**
- `../context/ThemeContext` (`useTheme`)
- `../hooks/useNextDepartures` (`DepartureInfo`)
- `../utils/time` (`formatTime`, `parseDate`, `getMinutesUntil`)
- `./CapacityBar` (`CapacityBar`)
- `./FerryProgressIndicator` (`FerryProgressIndicator`)

**External:**
- `react` (`default as React`)
- `react-native` (`View`, `StyleSheet`)
- `react-native-paper` (`Card`, `Text`)
