---
type: l1-file
spec_version: 1
source: src/context/BestSailingContext.tsx
content_sha: 3b15dfa8e53d7673009bbb0a26065231c6c48de23ea0c5ed25174cbb2629e560
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.167Z
---

# BestSailingContext.tsx

**Path:** `src/context/BestSailingContext.tsx`
**Lines:** 114
**Language:** TypeScript (TSX)

## Exports

| Name | Kind | Signature |
|---|---|---|
| `BestSailingProvider` | function | `({ children }: { children: ReactNode }): any` |
| `useBestSailingContext` | function | `(): BestSailingContextValue` |
| `LiveSource` | interface |  |
| `BestSailingContextValue` | interface |  |

### Documented exports

- **`LiveSource`** — A plan for the Live Activity, and whether it's a drive (spots once under way).

## Imports

**Internal:**
- `../../modules/ferry-live` (`FerryLive`, `FerryLiveState`)
- `../hooks/useBestSailing` (`useBestSailing`, `BestSailingState`)
- `../hooks/useLiveActivity` (`toLiveState`, `useCarPlaySnapshot`, `useLiveActivity`)
- `../sample/useSample` (`useSampleMode`)
- `../utils/bestSailing` (`driveAroundWins`)
- `../utils/time` (`formatTime`)

**External:**
- `@tanstack/react-query` (`useQueryClient`)
- `react` (`default as React`, `createContext`, `useCallback`, `useContext`, `useEffect`, `useMemo`, `useState`, `ReactNode`)
