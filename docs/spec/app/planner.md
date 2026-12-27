---
type: l1-file
spec_version: 1
source: app/planner.tsx
content_sha: 05041bc059baefe062546343fb4b25aaac618fe7771d869e08fe1057994fb2da
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.137Z
---

# planner.tsx

**Path:** `app/planner.tsx`
**Lines:** 283
**Language:** TypeScript (TSX)

## Exports

| Name | Kind | Signature |
|---|---|---|
| `default` | default | `(): import("/Users/brandontaylor/Coding/ferry-app/node_modules/@types/react/index").JSX.Element` |

## Imports

**Internal:**
- `../src/components/MonthCalendar` (`MonthCalendar`)
- `../src/components/SampleData` (`SampleNote`)
- `../src/context/RouteContext` (`useRoute`)
- `../src/context/ThemeContext` (`useTheme`)
- `../src/hooks/useDailyTrends` (`useRecentTrends`)
- `../src/hooks/useFutureSchedule` (`useFutureSchedule`, `useValidDateRange`)
- `../src/hooks/useTransitRecords` (`useTransitRecords`)
- `../src/types/storage` (`Vehicle`)
- `../src/utils/constants` (`ROUTES`)
- `../src/utils/dateHelpers` (`toYMD`, `addDays`, `startOfDay`, `isSameDay`, `formatDayLabel`, `daysBetween`)
- `../src/utils/planEstimate` (`computePlanEstimate`)
- `../src/utils/time` (`formatTime`)
- `../src/utils/transitConfig` (`TRAVEL_TIMES`)

**External:**
- `@expo/vector-icons` (`Ionicons`)
- `expo-router` (`useRouter`)
- `react` (`useMemo`, `useState`)
- `react-native` (`View`, `StyleSheet`, `ScrollView`, `TouchableOpacity`, `Modal`, `Pressable`, `ActivityIndicator`)
- `react-native-paper` (`Text`)
- `react-native-safe-area-context` (`useSafeAreaInsets`)
