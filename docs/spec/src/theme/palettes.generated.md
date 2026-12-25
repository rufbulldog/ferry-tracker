---
type: l1-file
spec_version: 1
source: src/theme/palettes.generated.ts
content_sha: 1de161cf8c2277eb474886d385e77fffb1fa910e52407dad38dd70e6489c834f
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-25T23:42:58.392Z
---

# palettes.generated.ts

**Path:** `src/theme/palettes.generated.ts`
**Lines:** 2278
**Language:** TypeScript

## Exports

| Name | Kind | Signature |
|---|---|---|
| `themeFor` | function | `(id: ThemeId, date: Date = new Date()): Theme` |
| `resolveThemeId` | function | `(raw: string \| null \| undefined): ThemeId` |
| `getPalette` | function | `(id: ThemeId, mode: Mode, date?: Date): Palette` |
| `useColorMode` | function | `(preference: ModePreference = 'system'): Mode` |
| `useThemeDate` | function | `(): Date` |
| `usePalette` | function | `(id: ThemeId, preference: ModePreference = 'system'): Palette` |
| `Mode` | type |  |
| `ThemeId` | type |  |
| `Palette` | interface |  |
| `Theme` | interface |  |
| `DEFAULT_THEME` | const | `ThemeId` |
| `THEME_IDS` | const | `ThemeId[]` |
| `THEME_GROUPS` | const | `{ title: string; ids: ThemeId[] }[]` |
| `THEMES` | const | `Record<ThemeId, Theme>` |
| `ModePreference` | type |  |

### Documented exports

- **`themeFor`** — The theme as it looks on a date (the device's local month). Only seasonal themes vary.
- **`resolveThemeId`** — Any stored value (old ids, unknown, null) → a theme this app has.
- **`useColorMode`** — The phone's light/dark setting (needs userInterfaceStyle "automatic" in app config).
- **`useThemeDate`** — Today, for themeFor/getPalette. Re-renders when the app comes back to the foreground in a new month.
- **`usePalette`** — The chosen theme's palette for the current light/dark setting and month; re-renders when either changes.
- **`ModePreference`** — 'system' follows the OS/browser; a web toggle can pass 'light' or 'dark' to override.

## Imports

**External:**
- `react` (`useEffect`, `useState`)
- `react-native` (`AppState`, `useColorScheme`)
