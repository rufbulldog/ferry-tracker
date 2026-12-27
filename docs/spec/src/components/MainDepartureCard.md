---
type: l1-file
spec_version: 1
source: src/components/MainDepartureCard.tsx
content_sha: c7a6991a1f0c08140b02db8d28409625769aeb4e1a1eef765df5ffb538c8cf72
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.158Z
---

# MainDepartureCard.tsx

**Path:** `src/components/MainDepartureCard.tsx`
**Lines:** 775
**Language:** TypeScript (TSX)

## Exports

| Name | Kind | Signature |
|---|---|---|
| `MainDepartureCard` | function | `({ departure, terminalId, terminalName, isAnimatingOut = false, plan, departed, departedCapacityPercent, reasoning, }: MainDepartureCardProps): any` |
| `DeparturePlan` | interface |  |

### Documented exports

- **`DeparturePlan`** — The leave-by plan for this sailing (formerly the Leave tab).

## Imports

**Internal:**
- `../context/ThemeContext` (`useTheme`)
- `../hooks/useNextDepartures` (`DepartureInfo`)
- `../sample/useSample` (`useSampleMode`)
- `../types/storage` (`Vehicle`)
- `../utils/arrivalPlan` (`ArrivalEta`)
- `../utils/capacityMeter` (`CAPACITY_TONE_LABEL`, `capacityTone`, `carsPerBar`, `percentFull`)
- `../utils/constants` (`TERMINAL_CAMERAS`)
- `../utils/ferryDeparture` (`effectiveFerryDeparture`)
- `../utils/time` (`formatTime`, `getMinutesUntil`)
- `./CarMeter` (`CarMeter`)
- `./DepartedStrip` (`DepartedStrip`)

**External:**
- `@expo/vector-icons` (`Ionicons`)
- `react` (`default as React`, `useMemo`, `useState`, `useCallback`)
- `react-native` (`View`, `StyleSheet`, `Animated`, `TouchableOpacity`, `Image`, `ActivityIndicator`, `PanResponder`)
- `react-native-paper` (`Text`)
