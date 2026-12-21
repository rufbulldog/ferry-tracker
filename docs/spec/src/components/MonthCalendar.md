---
type: l1-file
spec_version: 1
source: src/components/MonthCalendar.tsx
content_sha: 78d6303aed86401df332b56c2c93d7ecebe4b960384d2acf52c512928402529c
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-21T02:00:12.472Z
---

# MonthCalendar.tsx

**Path:** `src/components/MonthCalendar.tsx`
**Lines:** 151
**Language:** TypeScript (TSX)

## Exports

| Name | Kind | Signature |
|---|---|---|
| `MonthCalendar` | function | `({ selected, min, max, onSelect }: MonthCalendarProps): any` |

### Documented exports

- **`MonthCalendar`** — Lightweight month-grid date picker (pure JS/RN — no native date-picker dep).

## Imports

**Internal:**
- `../context/ThemeContext` (`useTheme`)
- `../utils/dateHelpers` (`isSameDay`, `startOfDay`, `formatMonthLabel`)

**External:**
- `@expo/vector-icons` (`Ionicons`)
- `react` (`default as React`, `useState`)
- `react-native` (`View`, `StyleSheet`, `TouchableOpacity`)
- `react-native-paper` (`Text`)
