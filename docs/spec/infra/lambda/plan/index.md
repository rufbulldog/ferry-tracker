---
type: l1-file
spec_version: 1
source: infra/lambda/plan/index.ts
content_sha: 61ae0d26cd67571c523cad667a60e1aeebf6af4b01e629d7927dffd9543b10a3
extractor_version: 1.1.0
renderer_version: 1.0.0
last_audited: 2026-11-12T07:28:28.187Z
---

# index.ts

**Path:** `infra/lambda/plan/index.ts`
**Lines:** 213
**Language:** TypeScript

## Exports

| Name | Kind | Signature |
|---|---|---|
| `handler` | function | `(event: APIGatewayProxyEvent): Promise<APIGatewayProxyResult>` |

## Imports

**Internal:**
- `./plan` (`buildPlan`, `buildTimetable`, `departingTerminals`, `parsePlanQuery`, `PLAN_ROUTES`, `PlanInputs`, `hasSailingSpace`, `ScheduledSailing`)

**External:**
- `@aws-sdk/client-dynamodb` (`DynamoDBClient`)
- `@aws-sdk/lib-dynamodb` (`DynamoDBDocumentClient`, `QueryCommand`)
- `aws-lambda` (`APIGatewayProxyEvent`, `APIGatewayProxyResult`)

## Side effects

- **Reads env:** `DEPARTURES_TABLE`, `TZ`, `WSF_API_KEY`
- **Network calls:** `fetch`
