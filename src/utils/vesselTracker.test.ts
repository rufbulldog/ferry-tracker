import type { VesselLocation } from '../api/types';
import {
  VESSEL_COLORS,
  buildTrackedVessels,
  crossingProgress,
  readableOn,
  regionForGroups,
  stackSlots,
  themeVesselPalette,
  vesselCode,
} from './vesselTracker';

const wsf = (ms: number) => `/Date(${ms}-0800)/`;
const NOW = 1_794_467_000_000;

function vessel(over: Partial<VesselLocation>): VesselLocation {
  return {
    VesselID: 1,
    VesselName: 'Puyallup',
    Mmsi: 0,
    DepartingTerminalID: 7,
    DepartingTerminalName: 'Seattle',
    ArrivingTerminalID: 3,
    ArrivingTerminalName: 'Bainbridge Island',
    Latitude: 47.6023,
    Longitude: -122.3384,
    Speed: 0,
    Heading: 270,
    InService: true,
    AtDock: true,
    LeftDock: null,
    Eta: null,
    EtaBasis: '',
    ScheduledDeparture: null,
    OpRouteAbbrev: ['sea-bi'],
    VesselPositionNum: 1,
    SortSeq: 0,
    ManagedBy: 1,
    TimeStamp: wsf(NOW),
    ...over,
  };
}

describe('vesselCode', () => {
  it('uses the first three letters', () => {
    expect(vesselCode('Puyallup')).toBe('PUY');
    expect(vesselCode('Walla Walla')).toBe('WAL');
  });
  it('disambiguates names that share a prefix', () => {
    expect(vesselCode('Kitsap')).not.toBe(vesselCode('Kittitas'));
    expect(vesselCode('Chelan')).not.toBe(vesselCode('Chetzemoka'));
  });
});

describe('crossingProgress', () => {
  const from = { lat: 47.6023, lon: -122.3384 };
  const to = { lat: 47.6235, lon: -122.5104 };
  it('is 0 at the departing dock and 1 at the arriving dock', () => {
    expect(crossingProgress(from, from, to)).toBeCloseTo(0);
    expect(crossingProgress(to, from, to)).toBeCloseTo(1);
  });
  it('is about halfway at the midpoint', () => {
    const mid = { lat: (from.lat + to.lat) / 2, lon: (from.lon + to.lon) / 2 };
    expect(crossingProgress(mid, from, to)).toBeCloseTo(0.5, 1);
  });
  it('is null without both docks', () => {
    expect(crossingProgress(from, null, to)).toBeNull();
  });
});

describe('buildTrackedVessels', () => {
  it('keeps only in-service boats on enabled route groups', () => {
    const out = buildTrackedVessels(
      [
        vessel({ VesselID: 1 }),
        vessel({ VesselID: 2, OpRouteAbbrev: ['sea-br'] }),
        vessel({ VesselID: 3, OpRouteAbbrev: ['ed-king'] }),
        vessel({ VesselID: 4, InService: false }),
        vessel({ VesselID: 5, OpRouteAbbrev: ['muk-cl'] }),
      ],
      ['bainbridge', 'kingston'],
      new Date(NOW),
    );
    expect(out.map((v) => v.id)).toEqual([1, 3]);
  });

  it('gives each boat a distinct color, stable across polls', () => {
    const feed = [
      vessel({ VesselID: 9, OpRouteAbbrev: ['ed-king'] }),
      vessel({ VesselID: 2 }),
      vessel({ VesselID: 5 }),
    ];
    const a = buildTrackedVessels(feed, ['bainbridge', 'kingston'], new Date(NOW));
    const b = buildTrackedVessels([...feed].reverse(), ['bainbridge', 'kingston'], new Date(NOW));
    expect(a.map((v) => [v.id, v.color])).toEqual(b.map((v) => [v.id, v.color]));
    expect(new Set(a.map((v) => v.color)).size).toBe(3);
    expect(a[0].color).toBe(VESSEL_COLORS[0]);
  });

  it('reports departure vs schedule, ETA and progress for a boat underway', () => {
    const [v] = buildTrackedVessels(
      [
        vessel({
          AtDock: false,
          ScheduledDeparture: wsf(NOW - 10 * 60_000),
          LeftDock: wsf(NOW - 6 * 60_000),
          Eta: wsf(NOW + 20 * 60_000),
          Latitude: 47.6129,
          Longitude: -122.4244,
        }),
      ],
      ['bainbridge'],
      new Date(NOW),
    );
    expect(v.status).toBe('underway');
    expect(v.fromName).toBe('Seattle');
    expect(v.toName).toBe('Bainbridge');
    expect(v.delayMinutes).toBe(4);
    expect(v.delay).toBe('late');
    expect(v.minutesToDock).toBe(20);
    expect(v.progress).toBeGreaterThan(0.3);
    expect(v.progress).toBeLessThan(0.7);
  });

  it('treats a docked boat with a next sailing as docked, one without as idle', () => {
    const out = buildTrackedVessels(
      [
        vessel({ VesselID: 1, ScheduledDeparture: wsf(NOW + 600_000) }),
        vessel({ VesselID: 2, ArrivingTerminalID: null as unknown as number }),
      ],
      ['bainbridge'],
      new Date(NOW),
    );
    expect(out[0].status).toBe('docked');
    expect(out[0].delay).toBeNull();
    expect(out[0].scheduledDeparture?.getTime()).toBe(NOW + 600_000);
    expect(out[1].status).toBe('idle');
    expect(out[1].toName).toBe('');
  });
});

describe('themeVesselPalette', () => {
  it('leads with the accent, then text colors, without duplicates', () => {
    expect(themeVesselPalette({ pillText: '#99D9D9', text: '#F0FAFA', textMuted: '#B6BFC7' })).toEqual([
      '#99D9D9',
      '#F0FAFA',
      '#B6BFC7',
    ]);
    expect(themeVesselPalette({ pillText: '#fff', text: '#FFF', textMuted: '#999' })).toEqual(['#fff', '#999']);
  });
  it('colors boats from the palette passed in', () => {
    const out = buildTrackedVessels(
      [vessel({ VesselID: 1 }), vessel({ VesselID: 2 })],
      ['bainbridge'],
      new Date(NOW),
      ['#111111', '#222222'],
    );
    expect(out.map((v) => v.color)).toEqual(['#111111', '#222222']);
  });
});

describe('readableOn', () => {
  it('puts black text on light colors and white on dark ones', () => {
    expect(readableOn('#99D9D9')).toBe('#000000');
    expect(readableOn('#F0FAFA')).toBe('#000000');
    expect(readableOn('#003278')).toBe('#FFFFFF');
    expect(readableOn('#DC4405')).toBe('#FFFFFF');
  });
});

describe('stackSlots', () => {
  it('stacks boats at the same dock and leaves lone boats alone', () => {
    const kingston = { lat: 47.7949, lon: -122.4943 };
    const kingston2 = { lat: 47.7945, lon: -122.4946 };
    const midSound = { lat: 47.61, lon: -122.42 };
    expect(stackSlots([kingston, midSound, kingston2])).toEqual([0, 0, 1]);
  });
});

describe('regionForGroups', () => {
  it('covers every enabled terminal', () => {
    const r = regionForGroups(['bainbridge', 'kingston']);
    for (const [lat, lon] of [
      [47.6235, -122.5104],
      [47.8106, -122.3844],
    ]) {
      expect(Math.abs(lat - r.latitude)).toBeLessThan(r.latitudeDelta / 2);
      expect(Math.abs(lon - r.longitude)).toBeLessThan(r.longitudeDelta / 2);
    }
  });
});
