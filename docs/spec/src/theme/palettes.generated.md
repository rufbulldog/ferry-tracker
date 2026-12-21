---
type: l1-file
spec_version: 1
source: src/theme/palettes.generated.ts
content_sha: 3caac901c4b67cdbd3de7cf1f3e456be77d865fb661ef07f6be3c5c2cc355844
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-21T02:00:12.691Z
---

# palettes.generated.ts

**Path:** `src/theme/palettes.generated.ts`
**Lines:** 841
**Language:** TypeScript

## Exports

| Name | Kind | Signature |
|---|---|---|
| `resolveThemeId` | function | `(raw: string \| null \| undefined): ThemeId` |
| `getPalette` | function | `(id: ThemeId, mode: Mode): Palette` |
| `useColorMode` | function | `(preference: ModePreference = 'system'): Mode` |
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

- **`resolveThemeId`** — Any stored value (old ids, unknown, null) → a theme this app has.
- **`useColorMode`** — The phone's light/dark setting (needs userInterfaceStyle "automatic" in app config).
- **`usePalette`** — The chosen theme's palette for the current light/dark setting; re-renders when it flips.
- **`ModePreference`** — 'system' follows the OS/browser; a web toggle can pass 'light' or 'dark' to override.

## Imports

**External:**
- `react-native` (`useColorScheme`)
