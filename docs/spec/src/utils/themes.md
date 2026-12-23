---
type: l1-file
spec_version: 1
source: src/utils/themes.ts
content_sha: 32bb05d3ad1d66079ee78c361d4f2d896fbc337ba8c090aab8eab7362ef11b3d
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-23T06:25:19.926Z
---

# themes.ts

**Path:** `src/utils/themes.ts`
**Lines:** 39
**Language:** TypeScript

## Exports

| Name | Kind | Signature |
|---|---|---|
| `getTheme` | function | `(name: ThemeName, mode: Mode, date?: Date): Theme` |
| `ThemeName` | type |  |
| `Mode` | type |  |
| `Palette` | interface |  |
| `Theme` | interface |  |
| `DEFAULT_THEME` | const | `ThemeId` |
| `THEMES` | const | `Record<ThemeId, Theme>` |
| `resolveThemeId` | function | `(raw: string \| null \| undefined): ThemeId` |
| `themeNames` | const | `ThemeName[]` |

### Documented exports

- **`getTheme`** — The date only matters to Holidays, which changes by month.
- **`resolveThemeId`** — Any stored value (old ids, unknown, null) → a theme this app has.

## Imports

**Internal:**
- `../theme/palettes.generated` (`DEFAULT_THEME`, `THEMES`, `THEME_IDS`, `resolveThemeId`, `themeFor`, `Mode`, `Palette`, `ThemeId`)
