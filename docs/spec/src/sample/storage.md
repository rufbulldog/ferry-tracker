---
type: l1-file
spec_version: 1
source: src/sample/storage.ts
content_sha: 793f022b0025f85163c9f274e95aca0f9bd30d0fc205715b8532ea54f6cd99f7
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.282Z
---

# storage.ts

**Path:** `src/sample/storage.ts`
**Lines:** 31
**Language:** TypeScript

## Exports

| Name | Kind | Signature |
|---|---|---|
| `clearSampleStorage` | function | `(): void` |
| `PERSONAL_LOCATIONS_KEY` | const | `'@ferry_app_personal_locations'` |
| `appStorage` | const | `{ async getItem(key: string): Promise<string \| null> { return isSampleMode() ? …` |

## Imports

**Internal:**
- `./flag` (`isSampleMode`)
- `./places` (`SAMPLE_PLACES`)

**External:**
- `@react-native-async-storage/async-storage` (`default as AsyncStorage`)
