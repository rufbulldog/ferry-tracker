---
type: l1-file
spec_version: 1
source: src/sample/sampleMode.ts
content_sha: 415e88a6e76dd25780a805be763bf1dbf2436095beb244e331d3a4f02e093999
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.281Z
---

# sampleMode.ts

**Path:** `src/sample/sampleMode.ts`
**Lines:** 34
**Language:** TypeScript

## Exports

| Name | Kind | Signature |
|---|---|---|
| `openSample` | function | `(): void` |
| `closeSample` | function | `(): void` |
| `sampleAnswer` | function | `(request: SampleRequest): unknown` |
| `isSampleMode` | function | `(): boolean` |
| `subscribeSampleMode` | function | `(fn: () => void): () => void` |

### Documented exports

- **`sampleAnswer`** — The body the backend would send. Throws for a call the sample doesn't know.

## Imports

**Internal:**
- `./flag` (`isSampleMode`, `setSampleFlag`)
- `./sampleFerries` (`makeSampleFerries`, `SampleRequest`)
- `./storage` (`clearSampleStorage`)
