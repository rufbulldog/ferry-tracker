/**
 * The made-up ferries. One timetable drives everything (boats on the map, spaces,
 * schedules, history), so the screens agree with each other. It runs around the
 * clock and is timed so the next Bainbridge boat leaves about 25 minutes after
 * opening, whatever the time of day. Boat names are invented.
 */
import type {
  DepartingSpace,
  ScheduleByDateResponse,
  TerminalBulletins,
  TerminalSailingSpace,
  TerminalWaitTimes,
  ValidDateRange,
  VesselLocation,
} from '../api/types';
import type { DepartureSnapshot, TransitRecord } from '../types/storage';
import { ROUTES, TERMINALS, type Route } from '../utils/constants';

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;
const FIRST_BOAT_MINUTES = 25;
const SPACES_AHEAD_MS = 8 * 60 * MINUTE;
const HISTORY_DAYS = 30;

const PLACES: Record<number, { name: string; abbrev: string; lat: number; lon: number }> = {
  [TERMINALS.SEATTLE]: { name: 'Seattle', abbrev: 'P52', lat: 47.6023, lon: -122.3384 },
  [TERMINALS.BAINBRIDGE]: { name: 'Bainbridge Island', abbrev: 'BBI', lat: 47.6235, lon: -122.5104 },
  [TERMINALS.KINGSTON]: { name: 'Kingston', abbrev: 'KIN', lat: 47.7964, lon: -122.4949 },
  [TERMINALS.EDMONDS]: { name: 'Edmonds', abbrev: 'EDM', lat: 47.8106, lon: -122.3844 },
  [TERMINALS.BREMERTON]: { name: 'Bremerton', abbrev: 'BRE', lat: 47.5622, lon: -122.6247 },
};

interface Boat {
  id: number;
  name: string;
}

/** Two boats per crossing, leaving opposite ends together every `headway` minutes. */
interface Line {
  ends: [number, number];
  abbrev: string;
  crossing: number;
  headway: number; // must divide a day into an even number of sailings
  offset: number;
  spaces: number;
  boats: [Boat, Boat];
}

const LINES: Line[] = [
  {
    ends: [TERMINALS.BAINBRIDGE, TERMINALS.SEATTLE], abbrev: 'sea-bi', crossing: 35, headway: 60, offset: 0, spaces: 200,
    boats: [{ id: 9001, name: 'Madrona' }, { id: 9002, name: 'Heron' }],
  },
  {
    ends: [TERMINALS.KINGSTON, TERMINALS.EDMONDS], abbrev: 'ed-king', crossing: 30, headway: 60, offset: 20, spaces: 180,
    boats: [{ id: 9003, name: 'Salal' }, { id: 9004, name: 'Cormorant' }],
  },
  {
    ends: [TERMINALS.BREMERTON, TERMINALS.SEATTLE], abbrev: 'sea-br', crossing: 60, headway: 90, offset: 45, spaces: 140,
    boats: [{ id: 9005, name: 'Otter' }, { id: 9006, name: 'Juniper' }],
  },
];

interface Sailing {
  line: Line;
  from: number;
  to: number;
  boat: Boat;
  scheduled: number;
  left: number;
  arrives: number;
  capacityPercent: number;
}

/** 0–1, the same every time for the same inputs. */
function noise(...seeds: number[]): number {
  const x = Math.sin(seeds.reduce((sum, s, i) => sum + s * (12.9898 + i * 65.233), 1)) * 43758.5453;
  return x - Math.floor(x);
}

/** Fuller at commute times, emptier at night. */
function typicalFill(hour: number): number {
  if ((hour >= 7 && hour < 10) || (hour >= 15 && hour < 19)) return 78;
  return hour >= 6 && hour < 21 ? 52 : 24;
}

function lateness(luck: number): number {
  if (luck > 0.9) return 9;
  if (luck > 0.7) return 5;
  return Math.floor(luck * 4);
}

const wsfDate = (ms: number) => `/Date(${ms}-0800)/`;

export interface SampleRequest {
  method: string;
  path: string;
  params?: Record<string, unknown>;
  body?: Record<string, unknown>;
}

export function makeSampleFerries(clock: () => number = Date.now) {
  const opened = new Date(clock());
  const phase = Math.ceil((opened.getHours() * 60 + opened.getMinutes() + FIRST_BOAT_MINUTES) / 5) * 5;

  /** Both directions' sailings on the local day of `ms`. */
  function daySailings(line: Line, ms: number): Sailing[] {
    const d = new Date(ms);
    const first = (phase + line.offset) % line.headway;
    const count = (24 * 60) / line.headway;
    return Array.from({ length: count }, (_, i) => i).flatMap((i) =>
      ([0, 1] as const).map((side): Sailing => {
        const scheduled = new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, first + i * line.headway).getTime();
        const day = Math.round(scheduled / DAY);
        const left = scheduled + lateness(noise(day, i, side, line.crossing)) * MINUTE;
        const fill = typicalFill(new Date(scheduled).getHours()) + noise(i, day, side, line.spaces) * 24 - 6;
        return {
          line,
          from: line.ends[side],
          to: line.ends[1 - side],
          boat: line.boats[(i + side) % 2],
          scheduled,
          left,
          arrives: left + (line.crossing + Math.floor(noise(side, day, i) * 4) - 1) * MINUTE,
          capacityPercent: Math.round(fill),
        };
      }),
    );
  }

  /** Sailings from `daysBack` days ago through tomorrow, oldest first. */
  function sailingsAround(line: Line, now: number, daysBack = 1): Sailing[] {
    const d = new Date(now);
    return Array.from({ length: daysBack + 2 }, (_, i) =>
      daySailings(line, new Date(d.getFullYear(), d.getMonth(), d.getDate() + i - daysBack, 12).getTime()),
    )
      .flat()
      .sort((a, b) => a.scheduled - b.scheduled);
  }

  function vessels(now: number): VesselLocation[] {
    return LINES.flatMap((line) => {
      const sailings = sailingsAround(line, now);
      return line.boats.map((boat): VesselLocation => {
        const own = sailings.filter((s) => s.boat.id === boat.id);
        const last = own.filter((s) => s.left <= now).pop()!;
        const underway = now < last.arrives;
        // At the dock, the boat's current sailing is its next one.
        const s = underway ? last : own.find((x) => x.left > now)!;
        const a = PLACES[s.from];
        const b = PLACES[s.to];
        const done = underway ? (now - s.left) / (s.arrives - s.left) : 0;
        const east = (b.lon - a.lon) * Math.cos((a.lat * Math.PI) / 180);
        return {
          VesselID: boat.id,
          VesselName: boat.name,
          Mmsi: 0,
          DepartingTerminalID: s.from,
          DepartingTerminalName: a.name,
          ArrivingTerminalID: s.to,
          ArrivingTerminalName: b.name,
          Latitude: a.lat + (b.lat - a.lat) * done,
          Longitude: a.lon + (b.lon - a.lon) * done,
          Speed: underway ? 16 : 0,
          Heading: (Math.round((Math.atan2(east, b.lat - a.lat) * 180) / Math.PI) + 360) % 360,
          InService: true,
          AtDock: !underway,
          LeftDock: underway ? wsfDate(s.left) : null,
          Eta: underway ? wsfDate(s.arrives) : null,
          EtaBasis: 'Sample data',
          ScheduledDeparture: wsfDate(s.scheduled),
          OpRouteAbbrev: [line.abbrev],
          VesselPositionNum: 1,
          SortSeq: boat.id,
          ManagedBy: 1,
          TimeStamp: wsfDate(now),
        };
      });
    });
  }

  function terminal(id: number) {
    const { name, abbrev } = PLACES[id];
    return { TerminalID: id, TerminalSubjectID: id, RegionID: 1, TerminalName: name, TerminalAbbrev: abbrev, SortSeq: id };
  }

  function spaces(now: number): TerminalSailingSpace[] {
    const upcoming = LINES.flatMap((line) => sailingsAround(line, now))
      .filter((s) => s.left > now && s.scheduled < now + SPACES_AHEAD_MS)
      .sort((a, b) => a.scheduled - b.scheduled);
    return Object.keys(PLACES).map(Number).map((id) => ({
      ...terminal(id),
      DepartingSpaces: upcoming.filter((s) => s.from === id).map((s): DepartingSpace => {
        // Cars keep arriving until the boat leaves.
        const soFar = 1 - 0.7 * ((s.left - now) / SPACES_AHEAD_MS);
        const taken = Math.round((s.line.spaces * s.capacityPercent * soFar) / 100);
        return {
          Departure: wsfDate(s.scheduled),
          IsCancelled: false,
          VesselID: s.boat.id,
          VesselName: s.boat.name,
          MaxSpaceCount: s.line.spaces,
          SpaceForArrivalTerminals: [{
            TerminalID: s.to,
            TerminalName: PLACES[s.to].name,
            VesselID: s.boat.id,
            VesselName: s.boat.name,
            DisplayReservableSpace: false,
            ReservableSpaceCount: null,
            DisplayDriveUpSpace: true,
            DriveUpSpaceCount: s.line.spaces - taken,
            MaxSpaceCount: s.line.spaces,
            ArrivalTerminalIDs: [s.to],
          }],
        };
      }),
    }));
  }

  function bulletins(now: number, id: number): TerminalBulletins {
    const updated = now - 20 * MINUTE;
    const elevator = {
      BulletinTitle: 'Sea/BI - Seattle passenger elevator out of service',
      BulletinText: '<p>The passenger elevator at Seattle is out of service today. Staff can help you board.</p>',
      BulletinSortSeq: 1,
      BulletinLastUpdated: wsfDate(updated),
      BulletinLastUpdatedSortable: new Date(updated).toISOString(),
    };
    return { ...terminal(id), Bulletins: id === TERMINALS.SEATTLE ? [elevator] : [] };
  }

  function waitTimes(now: number, id: number): TerminalWaitTimes {
    const note = {
      RouteID: null,
      RouteName: 'Edmonds / Kingston',
      WaitTimeNotes: 'One sailing wait for vehicles.',
      WaitTimeLastUpdated: wsfDate(now - 10 * MINUTE),
      WaitTimeIVRNotes: null,
    };
    return { ...terminal(id), WaitTimes: id === TERMINALS.KINGSTON ? [note] : [] };
  }

  function schedule(date: string, from: number, to: number): ScheduleByDateResponse {
    const [y, m, d] = date.split('-').map(Number);
    const noon = new Date(y, m - 1, d, 12).getTime();
    const line = LINES.find((l) => l.ends.includes(from) && l.ends.includes(to));
    const times = line ? daySailings(line, noon).filter((s) => s.from === from) : [];
    return {
      ScheduleID: 1,
      ScheduleName: 'Sample schedule',
      ScheduleStart: wsfDate(noon),
      ScheduleEnd: wsfDate(noon),
      TerminalCombos: [{
        DepartingTerminalID: from,
        DepartingTerminalName: PLACES[from]?.name ?? '',
        ArrivingTerminalID: to,
        ArrivingTerminalName: PLACES[to]?.name ?? '',
        SailingNotes: '',
        Annotations: [],
        Times: times.map((s) => ({
          DepartingTime: wsfDate(s.scheduled),
          ArrivingTime: null,
          LoadingRule: 3,
          VesselID: s.boat.id,
          VesselName: s.boat.name,
          VesselHandicapAccessible: true,
          VesselPositionNum: 1,
          Routes: [],
          AnnotationIndexes: [],
        })),
      }],
    };
  }

  /** Recorded sailings of a route, newest first, as the collector saves them. */
  function history(now: number, route: string, days: number): DepartureSnapshot[] {
    const ends = ROUTES[route as Route];
    const line = LINES.find((l) => ends && l.ends.includes(ends.from) && l.ends.includes(ends.to));
    if (!line) return [];
    return sailingsAround(line, now, days)
      .filter((s) => s.from === ends.from && s.left <= now && s.scheduled > now - days * DAY)
      .reverse()
      .map((s) => {
        const landed = s.arrives <= now;
        return {
          id: `sample-${route}-${s.scheduled}`,
          scheduledTime: new Date(s.scheduled).toISOString(),
          actualTime: new Date(s.left).toISOString(),
          delayMinutes: (s.left - s.scheduled) / MINUTE,
          capacityPercent: s.capacityPercent,
          route,
          timestamp: new Date(s.left).toISOString(),
          crossingMinutes: landed ? (s.arrives - s.left) / MINUTE : null,
          actualArrivalTime: landed ? new Date(s.arrives).toISOString() : null,
        };
      });
  }

  let nextId = 1;
  const trip = (
    daysAgo: number, hour: number, route: TransitRecord['route'], vehicle: TransitRecord['vehicle'], durationSeconds: number,
  ): TransitRecord => ({
    id: `sample-trip-${nextId++}`,
    route,
    vehicle,
    durationSeconds,
    timestamp: new Date(opened.getFullYear(), opened.getMonth(), opened.getDate() - daysAgo, hour, 12).toISOString(),
  });
  let trips: TransitRecord[] = [1, 2, 5, 8, 12].flatMap((ago, i) => [
    trip(ago, 7, 'home-to-ferry', 'bike', 412 + i * 11),
    trip(ago, 8, 'ferry-to-work', 'bike', 498 + i * 9),
    trip(ago, 16, 'work-to-ferry', 'bike', 545 - i * 8),
    trip(ago, 17, 'ferry-to-home', 'bike', 471 + i * 13),
  ]);
  trips.push(trip(4, 7, 'home-to-ferry', 'car', 305), trip(4, 17, 'ferry-to-home', 'car', 334));

  return function answer({ method, path, params = {}, body = {} }: SampleRequest): unknown {
    const now = clock();
    const [root, ...rest] = path.split('/').filter(Boolean);
    const route = String(params.route ?? '');
    switch (`${method.toUpperCase()} ${root}`) {
      case 'GET vessels': return vessels(now);
      case 'GET terminals': return spaces(now);
      case 'GET bulletins': return bulletins(now, Number(rest[0]));
      case 'GET waittimes': return waitTimes(now, Number(rest[0]));
      case 'GET schedule-date': return schedule(rest[0], Number(rest[1]), Number(rest[2]));
      case 'GET schedule-validrange':
        return { DateFrom: wsfDate(now - DAY), DateThru: wsfDate(now + 90 * DAY) } satisfies ValidDateRange;
      case 'GET trends': {
        if (rest[0] === 'latest') return { route, departures: history(now, route, 2).slice(0, Number(params.limit ?? 1)) };
        const recent = history(now, route, Math.min(Number(params.days ?? 2), HISTORY_DAYS));
        if (rest[0] === 'recent') return { route, departures: recent };
        return { route, departures: recent.filter((s) => s.scheduledTime.startsWith(String(params.date))) };
      }
      case 'GET transit-records': return { records: [...trips] };
      case 'POST transit-records': {
        const saved = { ...body, id: `sample-trip-${nextId++}`, timestamp: new Date(now).toISOString() } as TransitRecord;
        trips = [saved, ...trips];
        return saved;
      }
      case 'DELETE transit-records':
        trips = trips.filter((t) => t.id !== rest[0]);
        return {};
      default: throw new Error(`Sample data has no answer for ${method} ${path}`);
    }
  };
}
