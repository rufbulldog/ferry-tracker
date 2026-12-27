---
type: l1-file
spec_version: 1
source: app/_layout.tsx
content_sha: 6da461fd1215811a8780eb5a7aa420af4636bf0720a308283531ca1a1fb04cd9
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:09.355Z
---

# _layout.tsx

**Path:** `app/_layout.tsx`
**Lines:** 87
**Language:** TypeScript (TSX)

## Exports

| Name | Kind | Signature |
|---|---|---|
| `default` | default | `(): import("/Users/brandontaylor/Coding/ferry-app/node_modules/@types/react/index").JSX.Element` |

## Imports

**Internal:**
- `../src/context/BestSailingContext` (`BestSailingProvider`)
- `../src/context/RouteContext` (`RouteProvider`, `useRoute`)
- `../src/context/ThemeContext` (`ThemeProvider`)
- `../src/hooks/useUserLocation` (`useUserLocation`)
- `../src/store/personalLocations` (`getPersonalLoadCount`, `loadPersonalLocations`, `subscribePersonalLocations`)
- `../src/utils/locations` (`findNearestLocation`, `getRouteDefaults`)

**External:**
- `@tanstack/react-query` (`QueryClient`, `QueryClientProvider`, `focusManager`)
- `expo-router` (`Stack`)
- `react` (`useEffect`, `useSyncExternalStore`)
- `react-native` (`Alert`, `AppState`, `Platform`)
- `react-native-paper` (`PaperProvider`)
- `react-native-safe-area-context` (`SafeAreaProvider`)
