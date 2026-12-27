---
type: l1-file
spec_version: 1
source: src/context/ThemeContext.tsx
content_sha: d3ca056cfa8729057b66506ea6fdfbb0d1a7084da61520d2d640ed6329f4f256
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.188Z
---

# ThemeContext.tsx

**Path:** `src/context/ThemeContext.tsx`
**Lines:** 64
**Language:** TypeScript (TSX)

## Exports

| Name | Kind | Signature |
|---|---|---|
| `ThemeProvider` | function | `({ children }: { children: ReactNode }): any` |
| `useTheme` | function | `(): ThemeContextValue` |

## Imports

**Internal:**
- `../sample/flag` (`isSampleMode`)
- `../sample/useSample` (`useSampleMode`)
- `../theme/palettes.generated` (`useColorMode`, `useThemeDate`)
- `../utils/themes` (`ThemeName`, `Theme`, `Mode`, `DEFAULT_THEME`, `getTheme`, `resolveThemeId`)

**External:**
- `@react-native-async-storage/async-storage` (`default as AsyncStorage`)
- `react` (`default as React`, `createContext`, `useContext`, `useState`, `useEffect`, `ReactNode`)
