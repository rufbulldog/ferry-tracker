---
type: l1-file
spec_version: 1
source: src/utils/themes.ts
content_sha: fa6e799592d2ff0562679d023a03e04818d5e81af265564ed12d0604e1c72eed
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-21T02:00:12.775Z
---

# themes.ts

**Path:** `src/utils/themes.ts`
**Lines:** 36
**Language:** TypeScript

## Exports

| Name | Kind | Signature |
|---|---|---|
| `getTheme` | function | `(name: ThemeName, mode: Mode): Theme` |
| `ThemeName` | type |  |
| `Mode` | type |  |
| `Palette` | interface |  |
| `Theme` | interface |  |
| `DEFAULT_THEME` | const | `ThemeId` |
| `THEMES` | const | `Record<ThemeId, Theme>` |
| `resolveThemeId` | function | `(raw: string \| null \| undefined): ThemeId` |
| `themeNames` | const | `ThemeName[]` |

### Documented exports

- **`resolveThemeId`** — Any stored value (old ids, unknown, null) → a theme this app has.

## Imports

**Internal:**
- `../theme/palettes.generated` (`DEFAULT_THEME`, `THEMES`, `THEME_IDS`, `getPalette`, `resolveThemeId`, `Mode`, `Palette`, `ThemeId`)
