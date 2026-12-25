---
type: l1-file
spec_version: 1
source: src/utils/themes.ts
content_sha: cca621b318be684b7d1d437ce4fe93546d5032c0054eac598f3227e1ac60613d
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-25T23:42:58.396Z
---

# themes.ts

**Path:** `src/utils/themes.ts`
**Lines:** 42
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
| `THEME_GROUPS` | const | `{ title: string; ids: ThemeId[] }[]` |
| `resolveThemeId` | function | `(raw: string \| null \| undefined): ThemeId` |
| `themeNames` | const | `ThemeName[]` |

### Documented exports

- **`getTheme`** — The date only matters to Holidays, which changes by month.
- **`resolveThemeId`** — Any stored value (old ids, unknown, null) → a theme this app has.

## Imports

**Internal:**
- `../theme/palettes.generated` (`DEFAULT_THEME`, `THEMES`, `THEME_GROUPS`, `THEME_IDS`, `resolveThemeId`, `themeFor`, `Mode`, `Palette`, `ThemeId`)
