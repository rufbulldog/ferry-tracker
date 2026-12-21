---
type: l1-file
spec_version: 1
source: app/(tabs)/settings.tsx
content_sha: 48a39c6b99ce826c1c13e3a062e413377610c2655b4e2bc24540c07181063ca1
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-21T02:02:43.520Z
---

# settings.tsx

**Path:** `app/(tabs)/settings.tsx`
**Lines:** 470
**Language:** TypeScript (TSX)

## Exports

| Name | Kind | Signature |
|---|---|---|
| `default` | default | `(): import("/Users/brandontaylor/Coding/ferry-app/node_modules/@types/react/index").JSX.Element` |

## Imports

**Internal:**
- `../../src/context/RouteContext` (`useRoute`)
- `../../src/context/ThemeContext` (`useTheme`)
- `../../src/store/personalLocations` (`getPersonalCoords`, `setPersonalCoords`, `PersonalCoords`)
- `../../src/utils/routeGroups` (`ALL_ROUTE_GROUPS`, `ROUTE_GROUPS`)
- `../../src/utils/themes` (`Theme`, `themeNames`, `getTheme`)

**External:**
- `@expo/vector-icons` (`Ionicons`)
- `expo-application` (`* as Application`)
- `expo-constants` (`default as Constants`)
- `expo-location` (`* as Location`)
- `expo-updates` (`* as Updates`)
- `react` (`useState`)
- `react-native` (`View`, `StyleSheet`, `ScrollView`, `TouchableOpacity`, `Image`, `TextInput`, `Alert`, `Platform`, `Switch`)
- `react-native-paper` (`Text`)
- `react-native-safe-area-context` (`useSafeAreaInsets`)

## Side effects

- **Reads env:** `EXPO_PUBLIC_APP_ENV`
