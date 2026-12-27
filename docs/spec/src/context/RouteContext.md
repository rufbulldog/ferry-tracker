---
type: l1-file
spec_version: 1
source: src/context/RouteContext.tsx
content_sha: 94bc1ae22c492a1030ffc181b83559f9bbcf3d9f1f876f16f39ac83ae2b531e6
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.169Z
---

# RouteContext.tsx

**Path:** `src/context/RouteContext.tsx`
**Lines:** 128
**Language:** TypeScript (TSX)

## Exports

| Name | Kind | Signature |
|---|---|---|
| `RouteProvider` | function | `({ children }: { children: ReactNode }): any` |
| `useRoute` | function | `(): RouteContextValue` |
| `ROUTE_GROUP_LABELS` | const | `Record<RouteGroup, string>` |

## Imports

**Internal:**
- `../sample/storage` (`appStorage`)
- `../sample/useSample` (`useSampleMode`)
- `../utils/constants` (`Route`)
- `../utils/routeGroups` (`ROUTE_GROUPS`, `RouteGroup`, `Direction`, `DEFAULT_ENABLED_ROUTE_GROUPS`, `normalizeEnabledGroups`, `routeFor`)

**External:**
- `react` (`default as React`, `createContext`, `useContext`, `useState`, `useCallback`, `useEffect`, `useRef`, `ReactNode`)
