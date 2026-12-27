---
type: l1-file
spec_version: 1
source: src/components/SampleData.tsx
content_sha: bfbba161f1fa9c7fccb0023bae21e63e2b323400b3ffd90e4318828830d509dc
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:46:46.146Z
---

# SampleData.tsx

**Path:** `src/components/SampleData.tsx`
**Lines:** 51
**Language:** TypeScript (TSX)

## Exports

| Name | Kind | Signature |
|---|---|---|
| `SampleLink` | function | `(): import("/Users/brandontaylor/Coding/ferry-app/node_modules/@types/react/index").JSX.Element` |
| `SampleNote` | function | `(): import("/Users/brandontaylor/Coding/ferry-app/node_modules/@types/react/index").JSX.Element` |

### Documented exports

- **`SampleLink`** — "Look around with sample data", opening on the Ferry tab; hidden once it's showing.
- **`SampleNote`** — On every screen showing sample data: says so, and how to leave.

## Imports

**Internal:**
- `../context/ThemeContext` (`useTheme`)
- `../sample/useSample` (`useSampleMode`, `useSwitchSample`)

**External:**
- `expo-router` (`useRouter`)
- `react-native` (`StyleSheet`, `TouchableOpacity`, `View`)
- `react-native-paper` (`Text`)
