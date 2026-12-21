---
type: l1-file
spec_version: 1
source: src/components/DepartedStrip.tsx
content_sha: 4f8a61149d9688e6e86951c1ea40e7248e13c08ba75ae678d4697d5217768c01
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-21T02:02:44.398Z
---

# DepartedStrip.tsx

**Path:** `src/components/DepartedStrip.tsx`
**Lines:** 122
**Language:** TypeScript (TSX)

## Exports

| Name | Kind | Signature |
|---|---|---|
| `DepartedStrip` | function | `({ departure, backendCapacityPercent, }: { departure: DepartureInfo; backendCapacityPercent?: number \| null; }): any` |

### Documented exports

- **`DepartedStrip`** — The boat that just left, as one line at the foot of the Next Sailing card:

## Imports

**Internal:**
- `../context/ThemeContext` (`useTheme`)
- `../hooks/useNextDepartures` (`DepartureInfo`)
- `../utils/ferryDeparture` (`effectiveFerryDeparture`)
- `../utils/time` (`formatTime`)

**External:**
- `@expo/vector-icons` (`Ionicons`)
- `react` (`default as React`, `useEffect`, `useState`)
- `react-native` (`View`, `StyleSheet`, `Animated`)
- `react-native-paper` (`Text`)
