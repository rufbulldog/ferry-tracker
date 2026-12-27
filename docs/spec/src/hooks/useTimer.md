---
type: l1-file
spec_version: 1
source: src/hooks/useTimer.ts
content_sha: 096b9b441796175df01b068913fba5cb7bd7311080054165d0fc42c13b86e9a1
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.244Z
---

# useTimer.ts

**Path:** `src/hooks/useTimer.ts`
**Lines:** 198
**Language:** TypeScript

## Exports

| Name | Kind | Signature |
|---|---|---|
| `useTimer` | function | `(): { elapsedSeconds: number; isRunning: boolean; isPaused: boolean; formattedTime: string; start: () => void; stop: () => void; reset: () => void; resume: () => void; }` |
| `TimerState` | interface |  |

## Imports

**Internal:**
- `../sample/storage` (`appStorage`)

**External:**
- `react` (`useState`, `useEffect`, `useRef`, `useCallback`)
- `react-native` (`AppState`, `AppStateStatus`)
