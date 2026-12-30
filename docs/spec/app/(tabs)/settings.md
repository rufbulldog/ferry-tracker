---
type: l1-file
spec_version: 1
source: app/(tabs)/settings.tsx
content_sha: 05cd21290ad9365bbf1762126ffd05f0a91a67cf487a621dde25d4ef790bc351
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-30T06:44:11.810Z
---

# settings.tsx

**Path:** `app/(tabs)/settings.tsx`
**Lines:** 546
**Language:** TypeScript (TSX)

## Exports

| Name | Kind | Signature |
|---|---|---|
| `default` | default | `(): import("/Users/brandontaylor/Coding/ferry-app/node_modules/@types/react/index").JSX.Element` |

## Imports

**Internal:**
- `../../src/components/SampleData` (`SampleLink`, `SampleNote`)
- `../../src/context/RouteContext` (`useRoute`)
- `../../src/context/ThemeContext` (`useTheme`)
- `../../src/sample/places` (`SAMPLE_LOCATION`)
- `../../src/sample/sampleMode` (`isSampleMode`)
- `../../src/sample/useSample` (`useSampleMode`)
- `../../src/store/personalLocations` (`getPersonalCoords`, `getPersonalLoadCount`, `setPersonalCoords`, `subscribePersonalLocations`, `PersonalCoords`)
- `../../src/utils/routeGroups` (`ALL_ROUTE_GROUPS`, `ROUTE_GROUPS`)
- `../../src/utils/themes` (`Theme`, `THEME_GROUPS`, `getTheme`)

**External:**
- `@expo/vector-icons` (`Ionicons`)
- `expo-application` (`* as Application`)
- `expo-constants` (`default as Constants`)
- `expo-location` (`* as Location`)
- `expo-updates` (`* as Updates`)
- `react` (`useState`, `useSyncExternalStore`)
- `react-native` (`View`, `StyleSheet`, `ScrollView`, `TouchableOpacity`, `Image`, `TextInput`, `Alert`, `Platform`, `Switch`)
- `react-native-paper` (`Text`)
- `react-native-safe-area-context` (`useSafeAreaInsets`)

## Side effects

- **Reads env:** `EXPO_PUBLIC_APP_ENV`
