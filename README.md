# Ferry Tracker

A React Native app for tracking Washington State Ferries in real-time. Shows upcoming departures, vessel locations, drive-up space availability, personalized departure recommendations, trend analytics, and personal transit timing.

## System Architecture

A serverless AWS backend (CDK) sits behind an Expo (SDK 57) iOS app, distributed through TestFlight. A scheduled collector continuously captures sailing data, while a proxy keeps the WSF API key server-side and solves CORS. Personalized "leave-by" times come from a trimmed-mean model over each user's own recorded crossings.

```mermaid
flowchart TD
    subgraph Clients["Client — Expo iOS app"]
        iOS["iPhone · Live Activity · CarPlay"]
    end

    Clients -->|HTTPS| APIGW["API Gateway · REST"]

    APIGW --> ApiFn["Lambda — API<br/>transit-record CRUD + trends<br/>+ leave-by prediction"]
    APIGW --> ProxyFn["Lambda — WSF Proxy<br/>injects API key, adds CORS"]

    ProxyFn -->|live vessels, terminals, capacity| WSF["WSDOT / WSF API"]
    ApiFn --> DDB[("DynamoDB<br/>transit-records · ferry-departures")]

    EB["EventBridge schedule<br/>every 2 min"] --> Collector["Lambda — Collector<br/>captures capacity + delays"]
    Collector --> WSF
    Collector --> DDB

    ApiFn -. trimmed-mean over<br/>your crossings .-> Pred["Personalized leave-by time"]
```

## Features

### Ferry Tab
The old Time and Leave tabs, combined into one Next Sailing card.
- **Two headline numbers** - "Leave in N min" (with the leave-by time) beside "Spots open"; when the selected mode isn't used on the route, the left number becomes "Departs in N min"
- **Car meter** - a row of 40 bars along the bottom of the card fills as cars board, colored green (plenty of room), amber (filling up, 50%+) or red (nearly full, 85%+)
- **Color-coded urgency** - the leave-in number turns amber within 10 min and red once leave-by has passed
- **Personalized predictions** - uses your recorded commute times to calculate leave-by time (falls back to static defaults until enough data is collected)
- **Vehicle toggle** - bike/car icons in the card header (shown only when the route uses both); the choice is persisted via AsyncStorage
- **Buffer time** - adds appropriate buffer based on vehicle type; drops to 1 min floor once you have 5+ recorded trips for that route and vehicle
- **Delay awareness** - adds +5 min buffer when an active service delay alert is detected
- **Bike/walk vs. car departure timing** - walk-ons and bikes board the ferry's own departure; as a car, the card calls out the sailing you're actually likely to board (and the extra wait) when the boat you'd otherwise catch is expected to fill
- **Arrival time** - "Home by" / "At office by" in the card footer, computed from the sailing the leave-by plan targets: planned departure + typical crossing + your recorded far-side bike time (Kingston/Edmonds routes not supported)
- **Inbound boat** - "Boat docks h:mm · in Nm" in the card footer while the assigned vessel is on its way
- **Send ETA** - inline button under the card (floating on other tabs, except Vessels); its ETA follows the boat you're on, including through the loading→departed transition
- **How leave-by is worked out** - tap the ⓘ on the card's Leave label to expand the travel, buffer, delay and arrival inputs
- **Camera viewer** - flip the card to see terminal webcam feeds (WSDOT cameras)
- **Estimated departure times** - a unified departure model feeds the same effective time + delay to the card header and the leave-by plan, so they can't disagree
- **Kingston vehicle boarding-pass notice** - a pill shown only when departing Kingston, during the published hours WSF requires a vehicle boarding pass at that terminal (there's no WSF API field for this, so it's modeled from the published seasonal schedule and renders nothing outside known seasons)
- **Car-wait chip** - surfaces when drivers are likely to be bumped to a later sailing than walk-ons/bikes
- **Departure transition animation** - smooth animation when a ferry departs and next one takes its place
- **Departed strip** - one line at the foot of the card for the boat that just left, with a bar that fills as it crosses (coloured by how full it left)
- **Best from here** - a compact banner under the card (when driving or away from the commute) naming the terminal + sailing to make from your live location; tap to expand, broadcast button mirrors it to the Lock Screen
- **Auto-refresh** - vessel data updates every 5 seconds, terminal data every 10 seconds; countdowns tick every minute
- **Pull-to-refresh** - manual refresh for all data

### Vessels Tab
- **Live map** - Apple Maps (`react-native-maps`, no API key) fit to the selected route's two terminals, with a colour-coded 3-letter badge per boat
- **Route-scoped** - shows only the boats on the route group selected on the Ferry tab
- **Boat list** - underway: from → to, left vs scheduled departure, delay band, crossing progress track and docks ETA; docked: next departure; idle: no sailing
- **Selection** - tap a row or marker to outline the pair and pan the map; boats close together stack their badges
- **Data** - the same 5-second vessel poll as the Ferry tab; no backend of its own

### Trends Tab
- **Sailing hero card** - opens on the Ferry tab's next boat (tap any sailing to switch): typical delay, on-time rate (within 3 min), typical car-deck fullness meter and crossing time. Same trimmed-mean typicals the Ferry tab falls back on.
- **7 / 30-day and Weekdays / Weekends toggles** - defaults to today's day type
- **Sailings list** - per-sailing delay pill, fullness bar and on-time %, in service order (after-midnight boats last)
- **Last 10 days grid** - sailings × days, coloured by delay or fullness, with a callout for the worst visible sailing
- **Server-side data collection** - Lambda captures departures every 2 minutes (no app needed)

### Timer Tab
- **Leg card** in the Ferry card's style - leg picker plus a bike/car toggle for legs that allow both
  - Idle: typical and last times, and which Ferry-tab number the leg feeds ("Leave in", "At office by", "Home by")
  - Running: elapsed, time to/over typical, a pace meter, and "Arrive ≈ X · makes the Y with N min spare" for legs that end at a terminal
  - Stopped: delta vs typical, with Discard (confirmed), Resume and Save
- **Legs list** - grouped Morning / Evening (current half first) with each leg's typical and ride count:
  - Home → Bainbridge ferry (bike or car), Seattle dock → Work (bike), Home → Kingston ferry (car)
  - Work → Seattle ferry (bike), Bainbridge dock → Home (bike)
- **Recent rides** - hold a ride to delete it
- **Persistent storage** - times saved to backend database

### Settings Tab
- **Theme selection** - 25 themes grouped as Basics, Colleges, Sports teams and Seasonal; light/dark follows the phone
- **Persistent preference** - selected theme saved to AsyncStorage
- **Picture tiles** - team and college logos, a tree icon for Cabin, or the month's emoji for Holidays; a tile shows the theme's name when it has no picture or the logo fails to load
- **Personal locations** - optional home/work coordinates for GPS auto-routing; stored on-device only
- **Check-in contact** - optional phone number for the "Send ETA" button; stored on-device only

### Send ETA (Floating Action Button)
- **One-tap ETA message** - floating button visible on the Seattle → Bainbridge route only. When no check-in contact is saved in Settings, the button shows a "Set a contact to send ETA" reminder instead of hiding, and tapping it routes to Settings
- **Pre-populated iMessage** - opens native SMS with `⛴️ Boarded, ETA: <time>` pre-filled to the contact number set in Settings
- **ETA follows the boat you're on** - sources its ETA from `useArrivalEta`: departure time + crossing + your recorded ferry-to-home bike transit (typical stat, or 15 min default), using the same math (`computeArrival`) as the Ferry tab's arrival time. Selects the sailing you're about to board — a ferry that has pulled away but not yet landed is treated as the boat you're aboard and stays selected for the whole crossing (until its live arrival ETA, or a nominal crossing window when none is available); once it lands, or if no boat has recently departed, it uses the next upcoming sailing
- **Pins the boarded vessel on send** - pressing Send ETA also records a check-in (route, vessel, scheduled departure) so the displayed ETA stays locked to that sailing through the loading→departed transition, instead of jumping when the boat later shows as departed
- **Disabled when idle** - button is shown at 50% opacity and non-tappable when there is no upcoming departure
- **Live data refetch on foreground** - react-query `focusManager` is wired to RN `AppState`, so live queries refetch when the app returns to foreground
- **Waits for fresh data** - when the app returns to foreground, the button refetches vessel locations and terminal sailing space, and is disabled showing "Updating…" until that finishes
- **No backend required** - uses native `Linking.openURL` with `sms:` scheme

### Service Delay Alerts
- **Real-time bulletins** - polls WSF terminal bulletins every 60 seconds
- **Smart filtering** - shows route-specific and general alerts, hides alerts for other routes
- **Expandable banner** - red for urgent delays, blue for informational notices
- **Recommendation integration** - active delay alerts automatically add +5 min buffer to leave-by times

### GPS Auto-Routing
- **Automatic route selection** - uses device location to select the nearest ferry terminal on launch
- **Foreground refresh** - re-fetches location when the app returns to foreground
- **Manual refresh** - pull-to-refresh also updates GPS location

### Sample Data
**Look around with sample data** (Settings → About, or Home when ferries can't load) shows a made-up day of ferries
without using your location or saved places. Nothing entered there is saved or sent.

### Schedule Planner
- **Calendar icon entry point** - opens as a modal from the header (RouteSelector, visible on every tab)
- **Any future day** - prev/next-day stepper plus a JS-only month calendar popup (no native date-picker dependency, so it stays OTA-shippable); both are clamped to WSF's published valid date range
- **Predictive leave-by per sailing** - scheduled time minus your recorded transit time (same trimmed-mean model as the Ferry tab) minus buffer, shown for each sailing on the selected day
- **"Usually ~N% full" note** - historical typical delay/capacity for that day-of-week/hour slot, reusing the Trends tab's trend data
- **Shares config with the Ferry tab** - travel-time defaults and route→transit-segment mapping live in one place, so a future-day estimate and today's live recommendation never disagree

## Personalized Predictions

The Ferry tab uses your recorded transit times to provide increasingly accurate leave-by recommendations.

### How It Works
1. **Record trips** - use the Timer tab to time your commutes (e.g., home to ferry terminal)
2. **Data builds up** - each recorded trip is stored in the backend database
3. **Predictions improve** - the recommendation engine applies a robust "typical" transit time based on sample size:
   - N=1: the single recorded value
   - N=2–4: median of all recorded trips
   - N≥5: 20% trimmed mean (drops top and bottom 20%, averages the middle 60%)
4. **Buffer shrinks** - once you have 5+ recorded trips for a route/vehicle, the static buffer drops to a 1-min floor
5. **Fallback defaults** - before you have data, static estimates are used

### Example
```
You have 8 recorded bike trips from work to the Seattle ferry terminal.
Trimmed mean: 10 min
Buffer: 1 min (floor applied at 5+ samples)
Active delay alert: +5 min

Leave by = Next departure time - (10 + 1 + 5) = 16 min before departure
```

The reasoning is displayed on the card, e.g., "Bike travel: 10 min (trimmed mean of 8 trips) + 1 min buffer"

### Static Fallback Times

| Route | Bike | Car |
|-------|------|-----|
| Home → Bainbridge Ferry | 7 min + 2 min buffer | 5 min + 10 min buffer |
| Seattle → Bainbridge | 10 min + 2 min buffer | N/A |
| Home → Kingston Ferry | N/A | 30 min + 20 min buffer |

## Theme System

The app supports all 25 shared themes, including a seasonal Holidays theme, and each applies across all screens. The user picks a theme in Settings; light or dark follows the phone's appearance setting (each theme has both palettes). The selection persists in AsyncStorage (key `@ferry_app_theme`); old saved ids (e.g. `beavers-white`, `storm-green`) are migrated on launch. Default theme is Seahawks.

Theme ids, by picker group (`THEME_GROUPS`):

- **Basics** - `default`, `cabin`, `teal`, `slate`
- **Colleges** - `beavers`, `cougars`, `rutgers`, `tulane`, `lutes`
- **Sports teams** - `blazers`, `storm`, `storm-bolt`, `storm-thunder`, `seahawks`, `seahawks-navy`, `seahawks-gray`, `seahawks-rivalries`, `sounders`, `sounders-blue`, `sounders-aqua`, `mariners`, `mariners-navy`, `kraken`, `kraken-navy`
- **Seasonal** - `holidays`

Holidays is one saved id whose palette and emoji change with the device's local month.

### Architecture

1. **ThemeContext** (`src/context/ThemeContext.tsx`)
   - Provides `themeName`, `theme`, `mode`, `date`, and `setTheme()` to all components
   - Persists selection to AsyncStorage (`@ferry_app_theme`)
   - Loads saved theme on app startup

2. **Theme catalog** (`src/theme/palettes.generated.ts`, generated; `src/utils/themes.ts` is the app's view of it)
   - Generated by `themes sync` (dev-utils `packages/themes`) from `themes.config.json`; change colors in dev-utils, never in the generated file
   - Each palette defines `primary`, `pageBg`, `cardBg`, `inputBg`, `text`, `textMuted`, `border`, `tint`, `tintInactive` (tab bar), etc.
   - College and sports themes carry `logoUrl` for the picker, plus `logoBg` (tile background) where the brand color would hide the logo; Holidays carries an `icon` emoji, drawn in place of a logo
   - The `cabin` tile has no logo and uses the bundled `assets/themes/cabin.png`
   - `themeFor(id, date)` resolves a theme for a date; only Holidays varies
   - `ThemeContext` exposes `mode` (`light` | `dark`) from `useColorMode()` and `date` from `useThemeDate()` (updates when the app returns to the foreground in a new month); pass both to `getTheme()`

3. **Usage in Components**
   ```typescript
   import { useTheme } from '../context/ThemeContext';

   function MyComponent() {
     const { theme } = useTheme();
     return (
       <View style={{ backgroundColor: theme.colors.cardBg }}>
         <Text style={{ color: theme.colors.text }}>Hello</Text>
       </View>
     );
   }
   ```

### Adding a New Theme

1. Add the theme in dev-utils `packages/themes`
2. Run `themes sync` to regenerate `src/theme/palettes.generated.ts`

## Supported Routes

| Route | Terminals |
|-------|-----------|
| Bainbridge | Seattle (Colman Dock) ↔ Bainbridge Island |
| Kingston | Edmonds ↔ Kingston |

## Tech Stack

- **React Native** 0.86 + **Expo** (SDK 57), iOS only
- **TypeScript**
- **TanStack Query** (React Query) for data fetching and caching
- **React Native Paper** for UI components
- **Expo Router** for tab navigation
- **Expo Location** for GPS-based route selection
- **react-native-maps** for the Vessels tab map (Apple Maps on iOS)
- **react-native-gifted-charts** for trend visualizations
- **AWS CDK** for backend infrastructure (API Gateway, Lambda, DynamoDB)
- **EAS Build / Submit / Update** for TestFlight builds and OTA updates

## Project Structure

```
ferry-app/
├── app/                          # Expo Router screens
│   ├── _layout.tsx               # Root layout with providers
│   ├── planner.tsx               # Schedule Planner modal (future-day sailings + predictive leave-by)
│   └── (tabs)/
│       ├── _layout.tsx           # Tab navigator with route selector header
│       ├── index.tsx             # Ferry screen (next sailing, leave-by plan, car meter)
│       ├── vessels.tsx           # Vessels map + boat list for the selected route
│       ├── trends.tsx            # Trends/analytics screen
│       ├── timer.tsx             # Transit timer screen
│       └── settings.tsx          # Settings + theme selection
│
├── src/
│   ├── api/
│   │   ├── backend.ts            # Backend API client (trends, transit records)
│   │   ├── client.ts             # Axios instances for WSF APIs
│   │   ├── schedule.ts           # Schedule API (today's schedule, schedule-for-date, valid date range)
│   │   ├── types.ts              # TypeScript interfaces for WSF data
│   │   ├── vessels.ts            # Vessel locations API
│   │   └── terminals.ts          # Terminal sailing space API
│   │
│   ├── components/
│   │   ├── AlertBanner.tsx       # Service delay alert banner
│   │   ├── CapacityBar.tsx       # Animated capacity fill bar
│   │   ├── CarMeter.tsx          # 40-bar car-deck fill meter on the Ferry tab
│   │   ├── CarWaitChip.tsx       # Notice when drivers face a later sailing than walk-ons/bikes
│   │   ├── CheckInFAB.tsx        # Send ETA floating action button
│   │   ├── DepartedStrip.tsx     # Just-departed boat line at the foot of the main card
│   │   ├── FerryCard.tsx         # Compact departure card
│   │   ├── FerryProgressIndicator.tsx  # Vessel position between terminals
│   │   ├── KingstonBoardingPassPill.tsx  # Vehicle boarding-pass notice for Kingston departures
│   │   ├── MainDepartureCard.tsx  # Large flippable main departure card
│   │   ├── MonthCalendar.tsx     # JS-only month calendar popup for the Schedule Planner (no native date-picker dep)
│   │   ├── RouteSelector.tsx     # Route/direction picker header + planner entry point
│   │   └── SampleData.tsx        # Link that opens sample data, and the note shown while it's on
│   │
│   ├── context/
│   │   ├── RouteContext.tsx      # Shared route state across tabs
│   │   └── ThemeContext.tsx      # Theme state + persistence
│   │
│   ├── hooks/
│   │   ├── useDailyTrends.ts     # Trend data management
│   │   ├── useArrivalEta.ts      # Arrival ETA from next departure + typical transit time
│   │   ├── useCarWait.ts          # Car-vs-walk/bike departure timing estimate
│   │   ├── useFutureSchedule.ts   # Future-day schedule + valid date range (Schedule Planner)
│   │   ├── useLatestDeparture.ts  # Backend departure data for capacity
│   │   ├── useNextDepartures.ts   # Combined departure data
│   │   ├── useRecommendation.ts   # Leave-by time calculations
│   │   ├── useTerminalBulletins.ts # Service delay alerts
│   │   ├── useTerminalConditions.ts # Terminal data polling (10s)
│   │   ├── useTerminalWaitTimes.ts # WSF terminalwaittimes polling (car-wait signal)
│   │   ├── useTimer.ts            # Timer state management
│   │   ├── useTransitRecords.ts   # Transit time CRUD
│   │   ├── useUserLocation.ts     # GPS location with foreground refresh
│   │   └── useVesselLocations.ts  # Real-time vessel polling (5s)
│   │
│   ├── sample/                   # Sample data: made-up ferries, on/off state, in-memory storage
│   │
│   ├── types/
│   │   ├── location.ts           # KnownLocation type (shared by utils/locations and store/personalLocations)
│   │   └── storage.ts            # Storage data types
│   │
│   └── utils/
│       ├── arrivalEtaLogic.ts    # Pure ETA functions (selectActiveDeparture, etaDepartureBasis, projectedDockTime)
│       ├── carWait.ts            # Car-vs-walk/bike wait estimator (waittimes notes → alerts → live capacity → history)
│       ├── constants.ts          # Terminal IDs, route config, ETA constants
│       ├── dateHelpers.ts        # Date-only helpers for the Schedule Planner (day math, formatting, clamping)
│       ├── ferryDeparture.ts     # Unified effective departure time + delay model (feeds the Next Sailing card + leave-by plan)
│       ├── kingstonBoardingPass.ts  # Kingston vehicle boarding-pass seasonal schedule logic
│       ├── planEstimate.ts       # Predictive leave-by for a future sailing (Schedule Planner)
│       ├── sailingStats.ts      # Per-sailing delay/on-time/capacity stats + reliability grid (Trends)
│       ├── themes.ts             # App view of the shared theme catalog (25 themes)
│       ├── vesselTracker.ts      # Pure vessel-tab logic (route filter, codes/colours, crossing progress, badge stacking)
│       ├── time.ts               # Date parsing and formatting
│       ├── timerLegs.ts         # Timer leg definitions, per-leg stats, pace + on-pace sailing (Timer)
│       ├── transitConfig.ts      # Shared travel-time defaults + route→transit-segment map (Leave card + Planner)
│       ├── transitStats.ts       # Robust "typical" transit time (raw/median/trimmed-mean)
│       └── typicalConditions.ts  # Historical typical delay/capacity for a route+day/hour slot (trimmed mean, outlier-resistant)
│
├── infra/                        # AWS CDK infrastructure
│   ├── lib/infra-stack.ts        # CDK stack definition
│   └── lambda/
│       ├── api/index.ts          # REST API (trends, transit records)
│       ├── collector/index.ts    # Scheduled departure data collector
│       └── proxy/index.ts        # WSF API CORS proxy
│
├── eas.json                      # EAS Build config
└── .env                          # API keys (not committed)
```

## WSF API Integration

The app uses Washington State Ferries APIs:

### Vessel Locations API
```
GET /ferries/api/vessels/rest/vessellocations
```
- Real-time vessel positions, updated every 5 seconds
- Contains: vessel name, location, ETA, departure time, at-dock status

### Terminal Sailing Space API
```
GET /ferries/api/terminals/rest/terminalsailingspace
```
- Scheduled departures with space availability
- Contains: departure times, vessel assignments, drive-up/reservation spots

### Terminal Bulletins API
- Service delay alerts, cancellations, and general notices
- Polled every 60 seconds
- Keywords trigger alert classification: cancel, delay, behind schedule, out of service, emergency

### Terminal Wait Times API
```
GET /ferries/api/terminals/rest/terminalwaittimes/{terminalId}
```
- One of the signals feeding the car-wait estimate (the Ferry tab's `CarWaitChip`)
- WSF's wait-time notes are static "advance arrival recommended" advisories rather than live wait figures, so this signal is usually dormant in practice — car-wait relies mainly on live drive-up capacity and historical typical-capacity data, in that priority order

### Schedule API (Planner)
```
GET /ferries/api/schedule/rest/schedule/{TripDate}/{DepartingTerminalID}/{ArrivingTerminalID}
GET /ferries/api/schedule/rest/validdaterange
```
- Powers the Schedule Planner's future-day sailing list and its date-range clamping
- Proxied at `/wsf/schedule-date/{tripDate}/{departingTerminalId}/{arrivingTerminalId}` and `/wsf/schedule-validrange`
- Client: `fetchScheduleForDate` / `fetchValidDateRange` (`src/api/schedule.ts`), consumed via `useFutureSchedule` / `useValidDateRange` (`src/hooks/useFutureSchedule.ts`)

### Terminal IDs
```typescript
SEATTLE: 7       // Colman Dock
BAINBRIDGE: 3    // Bainbridge Island
KINGSTON: 12     // Kingston
EDMONDS: 8       // Edmonds
```

## Status Logic

The app determines departure status by matching real-time vessel data to scheduled sailings:

| Status | Condition |
|--------|-----------|
| **Scheduled** | Future departure, vessel not yet at terminal |
| **Arriving** | Vessel en route TO the departure terminal |
| **Loading** | Vessel at dock, matches scheduled departure time |
| **Departed** | Vessel has left dock for this sailing |

### Estimated Departure
When a vessel won't dock until after its scheduled departure (i.e. it's genuinely late), the app calculates:
```
Estimated Departure = Vessel ETA + 5 min turnaround
```
A vessel that docks before its scheduled time keeps the planned departure — the schedule already budgets the normal turnaround.

## Backend Infrastructure

The backend runs on AWS (CDK-managed):

- **API Gateway** - REST API for trends, transit records, and WSF proxy
- **Lambda (API)** - handles CRUD for transit records and serves trend data
- **Lambda (Collector)** - runs every 2 minutes, captures departure data (capacity, delays) to DynamoDB
- **Lambda (Proxy)** - forwards WSF API requests with API key, adds CORS headers
- **DynamoDB** - two tables: `ferry-departures` (trends) and `transit-records` (timer data)

## Running Locally

### Prerequisites
- Node.js 18+
- Xcode with an iOS simulator (the app uses custom native modules, so it needs a dev build, not Expo Go)

### Setup
```bash
cd ferry-app
npm install

# Point the app at the backend (the WSF API key lives server-side in the proxy Lambda)
echo "EXPO_PUBLIC_API_URL=https://your-api-id.execute-api.us-west-2.amazonaws.com/prod" > .env
```

### Development
```bash
# Build the dev client and launch it in the iOS simulator (first run, or after native changes)
npm run ios

# Afterwards, for JS-only iteration
npm start
```

The app is mobile-only: `app.json` configures the Expo web bundler, but the app isn't meant to run in a browser.

## Building & Deployment

### Backend (AWS CDK)
```bash
cd infra
npm install
npm run deploy
```

After deployment, copy the API URL from the output and add it to your `.env` file.

### Native (EAS Build)
```bash
# Login to Expo
eas login

# Production build, submitted to TestFlight
eas build --profile production --platform ios --auto-submit
```

Releases normally go through the `/ship-it` workflow (see CLAUDE.md), which picks an OTA update or a full rebuild
from the diff.

## Configuration

Get a free WSF API key at https://wsdot.wa.gov/traffic/api/ and give it to the backend (the proxy Lambda
injects it; it never ships in the app).

Add to `.env`:
```
EXPO_PUBLIC_API_URL=https://your-api-id.execute-api.us-west-2.amazonaws.com/prod
EXPO_APPLE_ID=your-apple-id@example.com   # required for eas submit
```

## License

MIT
