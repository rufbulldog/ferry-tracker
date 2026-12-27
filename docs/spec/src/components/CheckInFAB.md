---
type: l1-file
spec_version: 1
source: src/components/CheckInFAB.tsx
content_sha: 29a1c7c9ade45246cf1282f055d531e01441aa9e7f067dd44abf33b74b70508f
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.154Z
---

# CheckInFAB.tsx

**Path:** `src/components/CheckInFAB.tsx`
**Lines:** 143
**Language:** TypeScript (TSX)

## Exports

| Name | Kind | Signature |
|---|---|---|
| `CheckInFAB` | function | `({ inline = false }: CheckInFABProps): import("/Users/brandontaylor/Coding/ferry-app/node_modules/@types/react/index").JSX.Element` |

## Imports

**Internal:**
- `../context/RouteContext` (`useRoute`)
- `../hooks/useArrivalEta` (`useArrivalEta`)
- `../sample/sampleMode` (`isSampleMode`)
- `../store/checkIn` (`setCheckIn`)
- `../store/personalLocations` (`getContactNumber`, `subscribePersonalLocations`)
- `../utils/time` (`formatTime`)

**External:**
- `@expo/vector-icons` (`Ionicons`)
- `@tanstack/react-query` (`useQueryClient`)
- `expo-router` (`useRouter`)
- `react` (`useState`, `useEffect`)
- `react-native` (`Alert`, `AppState`, `Linking`, `StyleSheet`, `TouchableOpacity`)
- `react-native-paper` (`Text`)
