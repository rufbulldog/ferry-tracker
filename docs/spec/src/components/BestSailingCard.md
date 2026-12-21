---
type: l1-file
spec_version: 1
source: src/components/BestSailingCard.tsx
content_sha: 96c71519910f490b2f8a8299f0fe47ad4e64d27e831e38177d5d995092493d53
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-21T02:00:12.462Z
---

# BestSailingCard.tsx

**Path:** `src/components/BestSailingCard.tsx`
**Lines:** 220
**Language:** TypeScript (TSX)

## Exports

| Name | Kind | Signature |
|---|---|---|
| `BestSailingCard` | function | `(): any` |

### Documented exports

- **`BestSailingCard`** — "Best from here" — which terminal to drive to and which sailing you can make,

## Imports

**Internal:**
- `../context/BestSailingContext` (`useBestSailingContext`)
- `../context/RouteContext` (`useRoute`)
- `../context/ThemeContext` (`useTheme`)
- `../utils/bestSailing` (`driveAroundWins`)
- `../utils/constants` (`ROUTES`)
- `../utils/routeGroups` (`selectionFor`)
- `../utils/time` (`formatTime`)

**External:**
- `@expo/vector-icons` (`Ionicons`)
- `react` (`default as React`, `useState`)
- `react-native` (`View`, `StyleSheet`, `TouchableOpacity`)
- `react-native-paper` (`Text`)
