---
type: l1-file
spec_version: 1
source: src/api/client.ts
content_sha: 5f5cc8a2d6542d23a81325521ce59b9d6b80d4568df277c50a2421e73831d3fa
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-12-27T22:38:16.151Z
---

# client.ts

**Path:** `src/api/client.ts`
**Lines:** 38
**Language:** TypeScript

## Exports

| Name | Kind | Signature |
|---|---|---|
| `withSampleData` | function | `(api: AxiosInstance): AxiosInstance` |
| `scheduleApi` | const | `withSampleData(axios.create({ baseURL: wsfBaseURL }))` |
| `vesselsApi` | const | `withSampleData(axios.create({ baseURL: wsfBaseURL }))` |
| `terminalsApi` | const | `withSampleData(axios.create({ baseURL: wsfBaseURL }))` |

### Documented exports

- **`withSampleData`** — Answers an instance's requests on the device while sample data is showing.

## Imports

**Internal:**
- `../sample/sampleMode` (`isSampleMode`, `sampleAnswer`)

**External:**
- `axios` (`default as axios`, `AxiosInstance`)

## Side effects

- **Reads env:** `EXPO_PUBLIC_API_URL`
