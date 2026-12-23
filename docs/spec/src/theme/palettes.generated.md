---
type: l1-file
spec_version: 1
source: src/theme/palettes.generated.ts
content_sha: 5d3d7d54a479846600fa2b317c94877fd607aff435befdbe764b1930707106b2
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-23T06:25:19.918Z
---

# palettes.generated.ts

**Path:** `src/theme/palettes.generated.ts`
**Lines:** 1633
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
