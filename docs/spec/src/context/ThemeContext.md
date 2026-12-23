---
type: l1-file
spec_version: 1
source: src/context/ThemeContext.tsx
content_sha: 82ab51b4b4c6be0ac7cd2cdb6442ed657a08daf3db45fcabc2e1991adfbd33ed
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-23T06:25:19.817Z
---

# ThemeContext.tsx

**Path:** `src/context/ThemeContext.tsx`
**Lines:** 60
**Language:** TypeScript (TSX)

## Exports

| Name | Kind | Signature |
|---|---|---|
| `ThemeProvider` | function | `({ children }: { children: ReactNode }): any` |
| `useTheme` | function | `(): ThemeContextValue` |

## Imports

**Internal:**
- `../theme/palettes.generated` (`useColorMode`, `useThemeDate`)
- `../utils/themes` (`ThemeName`, `Theme`, `Mode`, `DEFAULT_THEME`, `getTheme`, `resolveThemeId`)

**External:**
- `@react-native-async-storage/async-storage` (`default as AsyncStorage`)
- `react` (`default as React`, `createContext`, `useContext`, `useState`, `useEffect`, `ReactNode`)
