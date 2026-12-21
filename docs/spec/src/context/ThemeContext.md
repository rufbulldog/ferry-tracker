---
type: l1-file
spec_version: 1
source: src/context/ThemeContext.tsx
content_sha: 6496a68bb7e1ae392cf25fdc15ea9866e8d882c6858d6c8a182e77bf4e1bf41d
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-21T02:00:12.488Z
---

# ThemeContext.tsx

**Path:** `src/context/ThemeContext.tsx`
**Lines:** 57
**Language:** TypeScript (TSX)

## Exports

| Name | Kind | Signature |
|---|---|---|
| `ThemeProvider` | function | `({ children }: { children: ReactNode }): any` |
| `useTheme` | function | `(): ThemeContextValue` |

## Imports

**Internal:**
- `../theme/palettes.generated` (`useColorMode`)
- `../utils/themes` (`ThemeName`, `Theme`, `Mode`, `DEFAULT_THEME`, `getTheme`, `resolveThemeId`)

**External:**
- `@react-native-async-storage/async-storage` (`default as AsyncStorage`)
- `react` (`default as React`, `createContext`, `useContext`, `useState`, `useEffect`, `ReactNode`)
