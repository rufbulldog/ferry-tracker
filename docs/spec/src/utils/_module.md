---
type: l2-module
spec_version: 1
path: src/utils
file_count: 28
total_lines: 3478
extractor_version: 1.0.0
renderer_version: 1.0.0
last_audited: 2026-11-12T07:28:28.259Z
---

# src/utils — Module Spec

**Folder:** `src/utils`
**Files:** 28 · **Lines:** 3478

## File inventory

| File | Lines | Purpose |
|---|---|---|
| [`arrivalEtaLogic.ts`](./arrivalEtaLogic.md) | 117 | The sailing the ETA is for. Normally the next sailing you'd board — the one |
| [`arrivalPlan.ts`](./arrivalPlan.md) | 119 | Arrival for a sailing leaving at `departureTime`. `liveEta` is the vessel's |
| [`bestSailing.ts`](./bestSailing.md) | 227 | Rank candidates by when you get home when every pick knows that, else by |
| [`bulletins.ts`](./bulletins.md) | 156 | Route-relevant bulletins, alerts first then newest. `route` is matched by the |
| [`capacityMeter.ts`](./capacityMeter.md) | 42 | Percent of drive-up space taken, 0–100, or null when space data is missing. |
| [`carWait.ts`](./carWait.md) | 220 | Parse a WSF terminalwaittimes note (vehicle wait). |
| [`commute.ts`](./commute.md) | 24 |  |
| [`composeDepartures.ts`](./composeDepartures.md) | 453 | True when WSF's sailing-space feed lists departures from → to. |
| [`constants.ts`](./constants.md) | 75 |  |
| [`dateHelpers.ts`](./dateHelpers.md) | 43 | Local YYYY-MM-DD (the format WSF's schedule endpoint expects as TripDate). |
| [`ferryDeparture.ts`](./ferryDeparture.md) | 80 | Resolve the effective departure for a sailing. Preference order: |
| [`geo.ts`](./geo.md) | 19 | Haversine distance in meters between two lat/lon points. |
| [`kingstonBoardingPass.ts`](./kingstonBoardingPass.md) | 145 | Resolve the Kingston boarding-pass status for a given instant. |
| [`liveSpots.ts`](./liveSpots.md) | 34 |  |
| [`locations.ts`](./locations.md) | 130 | The public ferry terminals (published by WSDOT). |
| [`planEstimate.ts`](./planEstimate.md) | 101 |  |
| [`predictedDelay.ts`](./predictedDelay.md) | 98 |  |
| [`routeGroups.ts`](./routeGroups.md) | 86 | The group + direction a route belongs to. |
| [`sailingStats.ts`](./sailingStats.md) | 177 | Minutes after local midnight of a snapshot's scheduled departure. |
| [`tabBarColors.ts`](./tabBarColors.md) | 76 |  |
| [`themes.ts`](./themes.md) | 426 |  |
| [`time.ts`](./time.md) | 56 |  |
| [`timerLegs.ts`](./timerLegs.md) | 127 | Label for a saved record. Car home→ferry is shared by Bainbridge and Kingston. |
| [`transitConfig.ts`](./transitConfig.md) | 59 |  |
| [`transitStats.ts`](./transitStats.md) | 37 |  |
| [`typicalConditions.ts`](./typicalConditions.md) | 68 |  |
| [`typicalCrossing.ts`](./typicalCrossing.md) | 47 |  |
| [`vesselTracker.ts`](./vesselTracker.md) | 236 | Theme-driven vessel colors. A route shows 1–3 boats, so three is enough: |

## Public surface

Files in this folder imported from elsewhere:

- `arrivalEtaLogic.ts` — used by 1 file
  - `src/hooks/useArrivalEta.ts`
- `arrivalPlan.ts` — used by 2 files
  - `src/components/MainDepartureCard.tsx`
  - `src/hooks/useArrivalEta.ts`
- `bestSailing.ts` — used by 5 files
  - `infra/lambda/plan/plan.ts`
  - `src/components/BestSailingCard.tsx`
  - `src/context/BestSailingContext.tsx`
  - `src/hooks/useBestSailing.ts`
  - `src/hooks/useLiveActivity.ts`
- `bulletins.ts` — used by 2 files
  - `infra/lambda/plan/plan.ts`
  - `src/hooks/useTerminalBulletins.ts`
- `capacityMeter.ts` — used by 3 files
  - `app/(tabs)/trends.tsx`
  - `src/components/CarMeter.tsx`
  - `src/components/MainDepartureCard.tsx`
- `carWait.ts` — used by 3 files
  - `infra/lambda/plan/plan.ts`
  - `src/hooks/useCarWait.ts`
  - `src/hooks/useRecommendation.ts`
- `commute.ts` — used by 1 file
  - `src/hooks/useBestSailing.ts`
- `composeDepartures.ts` — used by 2 files
  - `infra/lambda/plan/plan.ts`
  - `src/hooks/useNextDepartures.ts`
- `constants.ts` — used by 19 files
  - `app/(tabs)/index.tsx`
  - `app/planner.tsx`
  - `infra/lambda/plan/plan.ts`
  - `src/components/BestSailingCard.tsx`
  - `src/components/CarWaitChip.tsx`
  - `src/components/MainDepartureCard.tsx`
  - `src/context/RouteContext.tsx`
  - `src/hooks/useArrivalEta.ts`
  - `src/hooks/useBestSailing.ts`
  - `src/hooks/useCarWait.ts`
  - `src/hooks/useDailyTrends.ts`
  - `src/hooks/useFutureSchedule.ts`
  - `src/hooks/useLatestDeparture.ts`
  - `src/hooks/useLiveActivity.ts`
  - `src/hooks/useNextDepartures.ts`
  - `src/hooks/useRecommendation.ts`
  - `src/hooks/useTerminalBulletins.ts`
  - `src/hooks/useTerminalConditions.ts`
  - `src/store/checkIn.ts`
- `dateHelpers.ts` — used by 2 files
  - `app/planner.tsx`
  - `src/components/MonthCalendar.tsx`
- `ferryDeparture.ts` — used by 6 files
  - `app/(tabs)/timer.tsx`
  - `infra/lambda/plan/plan.ts`
  - `src/components/DepartedStrip.tsx`
  - `src/components/MainDepartureCard.tsx`
  - `src/hooks/useCarWait.ts`
  - `src/hooks/useRecommendation.ts`
- `geo.ts` — used by 1 file
  - `infra/lambda/plan/plan.ts`
- `kingstonBoardingPass.ts` — used by 1 file
  - `src/components/KingstonBoardingPassPill.tsx`
- `liveSpots.ts` — used by 1 file
  - `src/hooks/useLiveActivity.ts`
- `locations.ts` — used by 3 files
  - `app/(tabs)/timer.tsx`
  - `app/_layout.tsx`
  - `src/hooks/useBestSailing.ts`
- `planEstimate.ts` — used by 1 file
  - `app/planner.tsx`
- `routeGroups.ts` — used by 8 files
  - `app/(tabs)/settings.tsx`
  - `app/(tabs)/vessels.tsx`
  - `infra/lambda/plan/plan.ts`
  - `src/components/BestSailingCard.tsx`
  - `src/components/RouteSelector.tsx`
  - `src/context/RouteContext.tsx`
  - `src/hooks/useBestSailing.ts`
  - `src/hooks/useLatestDeparture.ts`
- `sailingStats.ts` — used by 1 file
  - `app/(tabs)/trends.tsx`
- `tabBarColors.ts` — used by 1 file
  - `app/(tabs)/_layout.tsx`
- `themes.ts` — used by 4 files
  - `app/(tabs)/settings.tsx`
  - `app/(tabs)/trends.tsx`
  - `app/(tabs)/vessels.tsx`
  - `src/context/ThemeContext.tsx`
- `time.ts` — used by 15 files
  - `app/(tabs)/index.tsx`
  - `app/(tabs)/timer.tsx`
  - `app/(tabs)/vessels.tsx`
  - `app/planner.tsx`
  - `infra/lambda/plan/plan.ts`
  - `src/components/BestSailingCard.tsx`
  - `src/components/CheckInFAB.tsx`
  - `src/components/DepartedStrip.tsx`
  - `src/components/FerryCard.tsx`
  - `src/components/MainDepartureCard.tsx`
  - `src/context/BestSailingContext.tsx`
  - `src/hooks/useArrivalEta.ts`
  - `src/hooks/useFutureSchedule.ts`
  - `src/hooks/useLiveActivity.ts`
  - `src/hooks/useRecommendation.ts`
- `timerLegs.ts` — used by 1 file
  - `app/(tabs)/timer.tsx`
- `transitConfig.ts` — used by 5 files
  - `app/(tabs)/index.tsx`
  - `app/planner.tsx`
  - `infra/lambda/plan/plan.ts`
  - `src/hooks/useBestSailing.ts`
  - `src/hooks/useRecommendation.ts`
- `transitStats.ts` — used by 2 files
  - `src/hooks/useRecommendation.ts`
  - `src/hooks/useTransitRecords.ts`
- `typicalConditions.ts` — used by 3 files
  - `infra/lambda/plan/plan.ts`
  - `src/hooks/useCarWait.ts`
  - `src/hooks/useRecommendation.ts`
- `typicalCrossing.ts` — used by 1 file
  - `app/(tabs)/trends.tsx`
- `vesselTracker.ts` — used by 1 file
  - `app/(tabs)/vessels.tsx`

## Internal-only files

Files in this folder not imported by any file outside it (candidates for cleanup or relocation):

- `predictedDelay.ts`

## Cross-refs

- Source folder: [`src/utils/`](../../../src/utils/)
