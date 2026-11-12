/**
 * Vessel tracker — turns the WSF vessel-locations feed into the boats shown on
 * the Vessels tab: only the enabled route groups, each with a stable color and
 * 3-letter code shared by its map marker and its list row.
 */
import type { VesselLocation } from '../api/types';
import { TERMINALS } from './constants';
import { haversineDistance } from './geo';
import { getTerminalLocation } from './locations';
import { ALL_ROUTE_GROUPS, RouteGroup } from './routeGroups';
import { parseDate } from './time';
import { DelayBand, delayBand } from './sailingStats';

/** WSF `OpRouteAbbrev` for each route group. */
export const ROUTE_ABBREV: Record<RouteGroup, string> = {
  bainbridge: 'sea-bi',
  kingston: 'ed-king',
  bremerton: 'sea-br',
};

/** WSF terminal id → public terminal location id (locations.ts) and short name. */
const TERMINAL_INFO: Record<number, { locationId: string; name: string }> = {
  [TERMINALS.SEATTLE]: { locationId: 'seattle-terminal', name: 'Seattle' },
  [TERMINALS.BAINBRIDGE]: { locationId: 'bi-terminal', name: 'Bainbridge' },
  [TERMINALS.KINGSTON]: { locationId: 'kingston-terminal', name: 'Kingston' },
  [TERMINALS.EDMONDS]: { locationId: 'edmonds-terminal', name: 'Edmonds' },
  [TERMINALS.BREMERTON]: { locationId: 'bremerton-terminal', name: 'Bremerton' },
};

/**
 * Marker/row identity colors. Picked to stay distinct from each other and from
 * the on-time / late / very-late status colors (green, amber, red).
 */
export const VESSEL_COLORS = ['#4C9AFF', '#C084FC', '#2DD4BF', '#F472B6', '#FACC15', '#94A3B8'];

// First three letters collide for these; everything else uses them.
const CODE_OVERRIDES: Record<string, string> = {
  Kittitas: 'KTT',
  Chetzemoka: 'CHZ',
};

/**
 * Theme-driven vessel colors. A route shows 1–3 boats, so three is enough:
 * the theme's accent (pillText — chosen to read on the page background, unlike
 * `primary`, which is navy/dark green on some themes), then its text color,
 * then its muted text. Duplicates drop out (some themes share values).
 */
export function themeVesselPalette(colors: { pillText: string; text: string; textMuted: string }): string[] {
  const picked = [colors.pillText, colors.text, colors.textMuted];
  return picked.filter((c, i) => picked.findIndex((d) => d.toLowerCase() === c.toLowerCase()) === i);
}

/** Black or white, whichever reads better on `hex`. */
export function readableOn(hex: string): '#000000' | '#FFFFFF' {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const lum = 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  return lum > 0.4 ? '#000000' : '#FFFFFF';
}

export function vesselCode(name: string): string {
  return CODE_OVERRIDES[name] ?? name.replace(/[^A-Za-z]/g, '').slice(0, 3).toUpperCase();
}

export function terminalName(id: number | null, fallback?: string | null): string {
  if (id != null && TERMINAL_INFO[id]) return TERMINAL_INFO[id].name;
  return fallback ?? '';
}

export function terminalCoords(id: number | null): { lat: number; lon: number } | null {
  if (id == null || !TERMINAL_INFO[id]) return null;
  return getTerminalLocation(TERMINAL_INFO[id].locationId);
}

export type VesselStatus = 'underway' | 'docked' | 'idle';

export interface TrackedVessel {
  id: number;
  name: string;
  code: string;
  color: string;
  group: RouteGroup;
  lat: number;
  lon: number;
  heading: number;
  status: VesselStatus;
  /** Terminal it's at (docked/idle) or left from (underway). */
  fromName: string;
  /** Where it's headed; '' when idle. */
  toName: string;
  scheduledDeparture: Date | null;
  leftDock: Date | null;
  /** Actual − scheduled departure, minutes (underway only). */
  delayMinutes: number | null;
  delay: DelayBand | null;
  eta: Date | null;
  minutesToDock: number | null;
  /** 0 at the departing dock → 1 at the arriving dock (underway only). */
  progress: number | null;
}

function groupOf(v: VesselLocation, enabled: readonly RouteGroup[]): RouteGroup | null {
  for (const g of ALL_ROUTE_GROUPS) {
    if (enabled.includes(g) && v.OpRouteAbbrev?.includes(ROUTE_ABBREV[g])) return g;
  }
  return null;
}

/** Share of the crossing done, by straight-line distance between the two docks. */
export function crossingProgress(
  pos: { lat: number; lon: number },
  from: { lat: number; lon: number } | null,
  to: { lat: number; lon: number } | null,
): number | null {
  if (!from || !to) return null;
  const fromDist = haversineDistance(from.lat, from.lon, pos.lat, pos.lon);
  const toDist = haversineDistance(pos.lat, pos.lon, to.lat, to.lon);
  const sum = fromDist + toDist;
  if (sum <= 0) return null;
  return Math.min(1, Math.max(0, fromDist / sum));
}

export function buildTrackedVessels(
  vessels: readonly VesselLocation[] | undefined,
  enabledGroups: readonly RouteGroup[],
  now: Date = new Date(),
  palette: readonly string[] = VESSEL_COLORS,
): TrackedVessel[] {
  if (!vessels) return [];
  const picked = vessels
    .filter((v) => v.InService)
    .map((v) => ({ v, group: groupOf(v, enabledGroups) }))
    .filter((x): x is { v: VesselLocation; group: RouteGroup } => x.group !== null)
    // Stable order (route group, then vessel id) so colors don't shuffle between polls.
    .sort(
      (a, b) =>
        ALL_ROUTE_GROUPS.indexOf(a.group) - ALL_ROUTE_GROUPS.indexOf(b.group) ||
        a.v.VesselID - b.v.VesselID,
    );

  return picked.map(({ v, group }, i) => {
    const leftDock = parseDate(v.LeftDock);
    const scheduledDeparture = parseDate(v.ScheduledDeparture);
    const eta = parseDate(v.Eta);
    const underway = !v.AtDock && leftDock !== null;
    const status: VesselStatus = underway
      ? 'underway'
      : v.ArrivingTerminalID != null
        ? 'docked'
        : 'idle';

    const delayMinutes =
      underway && scheduledDeparture
        ? Math.round((leftDock!.getTime() - scheduledDeparture.getTime()) / 60_000)
        : null;

    return {
      id: v.VesselID,
      name: v.VesselName,
      code: vesselCode(v.VesselName),
      color: palette[i % palette.length],
      group,
      lat: v.Latitude,
      lon: v.Longitude,
      heading: v.Heading,
      status,
      fromName: terminalName(v.DepartingTerminalID, v.DepartingTerminalName),
      toName: status === 'idle' ? '' : terminalName(v.ArrivingTerminalID, v.ArrivingTerminalName),
      scheduledDeparture,
      leftDock: underway ? leftDock : null,
      delayMinutes,
      delay: delayMinutes === null ? null : delayBand(delayMinutes),
      eta: underway ? eta : null,
      minutesToDock:
        underway && eta ? Math.max(0, Math.round((eta.getTime() - now.getTime()) / 60_000)) : null,
      progress: underway
        ? crossingProgress(
            { lat: v.Latitude, lon: v.Longitude },
            terminalCoords(v.DepartingTerminalID),
            terminalCoords(v.ArrivingTerminalID),
          )
        : null,
    };
  });
}

/**
 * Boats tied up together (e.g. two at Kingston) sit on the same spot; give each
 * a stack slot so their map badges can be offset instead of hiding each other.
 * Slot 0 = no offset.
 */
// A map badge is ~40 pt wide; at the route-fit zoom that's ~1.3 km of water,
// so boats closer than this would overlap even when not at the same dock.
export function stackSlots(vessels: readonly { lat: number; lon: number }[], withinMeters = 1500): number[] {
  return vessels.map((v, i) => {
    let slot = 0;
    for (let j = 0; j < i; j++) {
      if (haversineDistance(v.lat, v.lon, vessels[j].lat, vessels[j].lon) < withinMeters) slot++;
    }
    return slot;
  });
}

/** Terminal pairs to draw as route lines for the enabled groups. */
export const GROUP_TERMINALS: Record<RouteGroup, [number, number]> = {
  bainbridge: [TERMINALS.BAINBRIDGE, TERMINALS.SEATTLE],
  kingston: [TERMINALS.KINGSTON, TERMINALS.EDMONDS],
  bremerton: [TERMINALS.BREMERTON, TERMINALS.SEATTLE],
};

/** Map region covering the enabled routes' terminals, with some margin. */
export function regionForGroups(groups: readonly RouteGroup[]): {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
} {
  const pts = groups
    .flatMap((g) => GROUP_TERMINALS[g])
    .map((id) => terminalCoords(id))
    .filter((p): p is { lat: number; lon: number } => p !== null);
  const lats = pts.map((p) => p.lat);
  const lons = pts.map((p) => p.lon);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLon = Math.min(...lons);
  const maxLon = Math.max(...lons);
  return {
    latitude: (minLat + maxLat) / 2,
    longitude: (minLon + maxLon) / 2,
    latitudeDelta: Math.max(0.05, (maxLat - minLat) * 1.5),
    longitudeDelta: Math.max(0.05, (maxLon - minLon) * 1.5),
  };
}
