---
type: l1-file
spec_version: 1
source: app/(tabs)/timer.tsx
content_sha: 8c84a09808c2538197d6bda8ea1151b73a2ac5b951ca6d9c643c7ee44082b9d6
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-11-12T07:28:28.174Z
---

# timer.tsx

**Path:** `app/(tabs)/timer.tsx`
**Lines:** 618
**Language:** TypeScript (TSX)

## Exports

| Name | Kind | Signature |
|---|---|---|
| `default` | default | `(): import("/Users/brandontaylor/Coding/ferry-app/node_modules/@types/react/index").JSX.Element` |

## Imports

**Internal:**
- `../../src/components/CarMeter` (`CarMeter`)
- `../../src/context/ThemeContext` (`useTheme`)
- `../../src/hooks/useNextDepartures` (`useNextDepartures`)
- `../../src/hooks/useTimer` (`useTimer`)
- `../../src/hooks/useTransitRecords` (`useTransitRecords`, `useRecentTransitRecords`, `useSaveTransitRecord`, `useDeleteTransitRecord`)
- `../../src/hooks/useUserLocation` (`useUserLocation`)
- `../../src/types/storage` (`TransitRecord`, `Vehicle`)
- `../../src/utils/ferryDeparture` (`effectiveFerryDeparture`)
- `../../src/utils/locations` (`findNearestLocation`, `getTimerRouteDefault`)
- `../../src/utils/time` (`formatTime`)
- `../../src/utils/timerLegs` (`TIMER_LEGS`, `TimerLegId`, `currentPeriod`, `formatClock`, `formatMinSec`, `getLeg`, `legStats`, `paceAgainstTypical`, `recordLabel`, `sailingOnPaceFor`)

**External:**
- `@expo/vector-icons` (`Ionicons`)
- `react` (`useState`, `useEffect`, `useRef`, `useMemo`)
- `react-native` (`View`, `StyleSheet`, `ScrollView`, `Alert`, `TouchableOpacity`, `Modal`, `Pressable`)
- `react-native-paper` (`Text`)
- `react-native-safe-area-context` (`useSafeAreaInsets`)
