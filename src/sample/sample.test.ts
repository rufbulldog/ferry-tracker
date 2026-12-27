/**
 * Sample data: the made-up ferries have to make sense to the app's own logic at
 * any hour, and nothing may reach the network or the phone's storage.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createTransitRecord, deleteTransitRecord, getLatestDepartures, getRecentTrends, getTodayTrends, getTransitRecords } from '../api/backend';
import { vesselsApi } from '../api/client';
import { fetchScheduleForDate } from '../api/schedule';
import { fetchTerminalSailingSpace } from '../api/terminals';
import { fetchVesselLocations } from '../api/vessels';
import { getPersonalCoords, loadPersonalLocations, setPersonalCoords } from '../store/personalLocations';
import { composeDepartures } from '../utils/composeDepartures';
import { ROUTES, Route } from '../utils/constants';
import { ALL_ROUTE_GROUPS } from '../utils/routeGroups';
import { buildTrackedVessels } from '../utils/vesselTracker';
import { SAMPLE_PLACES } from './places';
import { closeSample, isSampleMode, openSample, sampleAnswer } from './sampleMode';

jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn().mockResolvedValue(null),
  setItem: jest.fn().mockResolvedValue(undefined),
  removeItem: jest.fn().mockResolvedValue(undefined),
}));

const MINUTE = 60_000;
const ALL_ROUTES = Object.keys(ROUTES) as Route[];
const network = jest.fn().mockRejectedValue(new Error('reached the network'));
vesselsApi.defaults.adapter = network;

beforeEach(() => {
  jest.useFakeTimers({ now: new Date(2026, 11, 27, 8, 3), doNotFake: ['nextTick', 'setImmediate', 'queueMicrotask'] });
  jest.clearAllMocks();
  openSample();
});

afterEach(() => {
  closeSample();
  jest.useRealTimers();
});

async function departures(route: Route) {
  const { from, to } = ROUTES[route];
  return composeDepartures(from, to, await fetchVesselLocations(), await fetchTerminalSailingSpace(), Date.now());
}

describe('the made-up ferries', () => {
  test.each([0, 5, 8, 12, 17, 23])('opened at %i:03, the first Bainbridge boat is 20 to 35 minutes away', async (hour) => {
    jest.setSystemTime(new Date(2026, 11, 27, hour, 3));
    openSample();
    const next = (await departures('bainbridge-seattle')).find((d) => d.status !== 'departed')!;
    expect(next.minutesUntilDeparture).toBeGreaterThanOrEqual(20);
    expect(next.minutesUntilDeparture).toBeLessThanOrEqual(35);
  });

  test('every route has a next boat, with room on it, all day long', async () => {
    const statuses = new Set<string>();
    for (let step = 0; step < 24 * 4; step++) {
      for (const route of ALL_ROUTES) {
        const list = await departures(route);
        list.forEach((d) => statuses.add(d.status));
        // A boat that has left no longer reports its spaces, as in the live feed.
        const upcoming = list.filter((d) => d.status !== 'departed');
        expect(upcoming.length).toBeGreaterThan(2);
        for (const d of upcoming) {
          expect(d.driveUpSpaces).toBeGreaterThanOrEqual(0);
          expect(d.driveUpSpaces).toBeLessThanOrEqual(d.maxSpaces);
        }
      }
      jest.setSystemTime(Date.now() + 15 * MINUTE);
    }
    expect([...statuses]).toEqual(expect.arrayContaining(['loading', 'arriving', 'departed']));
  });

  test('two boats are tracked on each crossing, moving toward their dock', async () => {
    const track = async () => buildTrackedVessels(await fetchVesselLocations(), ALL_ROUTE_GROUPS, new Date());
    let sawUnderway = 0;
    for (let step = 0; step < 90; step++) {
      const before = await track();
      jest.setSystemTime(Date.now() + MINUTE);
      const after = await track();
      expect(before).toHaveLength(6);
      for (const boat of before) {
        const later = after.find((v) => v.id === boat.id)!;
        if (boat.status !== 'underway' || later.status !== 'underway') continue;
        sawUnderway++;
        expect(later.progress!).toBeGreaterThan(boat.progress!);
      }
    }
    expect(sawUnderway).toBeGreaterThan(100);
  });

  test('the planner lists the same sailings as Home', async () => {
    const { from, to } = ROUTES['bainbridge-seattle'];
    const [next] = await departures('bainbridge-seattle');
    const day = await fetchScheduleForDate('2026-12-27', from, to);
    const times = day.TerminalCombos[0].Times.map((t) => t.DepartingTime);
    expect(times).toContain(`/Date(${next.scheduledDeparture.getTime()}-0800)/`);
  });

  test('history covers past sailings only, newest first', async () => {
    const recent = await getRecentTrends('seattle-bainbridge', 30);
    expect(recent.length).toBeGreaterThan(600);
    expect(recent.every((s) => new Date(s.actualTime!).getTime() <= Date.now())).toBe(true);
    expect(await getLatestDepartures('seattle-bainbridge', 1)).toEqual([recent[0]]);
    expect((await getTodayTrends('seattle-bainbridge')).length).toBeGreaterThan(0);
  });
});

describe('staying on the device', () => {
  test('trips can be saved and deleted, and start afresh next time', async () => {
    const start = await getTransitRecords();
    const saved = await createTransitRecord({ route: 'home-to-ferry', vehicle: 'bike', durationSeconds: 400 });
    expect((await getTransitRecords())[0]).toEqual(saved);
    await deleteTransitRecord(saved.id);
    expect(await getTransitRecords()).toEqual(start);
    await deleteTransitRecord(start[0].id);
    openSample();
    expect(await getTransitRecords()).toHaveLength(start.length);
  });

  test('a call the sample does not know fails instead of going out', async () => {
    await expect(vesselsApi.get('/something-new')).rejects.toThrow('no answer');
    expect(network).not.toHaveBeenCalled();
  });

  test('leaving goes back to the network', async () => {
    closeSample();
    expect(isSampleMode()).toBe(false);
    expect(() => sampleAnswer({ method: 'get', path: '/vessels' })).toThrow('closed');
    await expect(vesselsApi.get('/vessels')).rejects.toThrow('reached the network');
    expect(network).toHaveBeenCalledTimes(1);
  });

  test('saved places are neither shown nor changed', async () => {
    const real = JSON.stringify({ home: { lat: 1, lon: 2 }, contactNumber: '555-0199' });
    (AsyncStorage.getItem as jest.Mock).mockResolvedValue(real);
    await loadPersonalLocations();
    expect(getPersonalCoords()).toEqual(SAMPLE_PLACES);
    await setPersonalCoords({});
    expect(AsyncStorage.getItem).not.toHaveBeenCalled();
    expect(AsyncStorage.setItem).not.toHaveBeenCalled();
    closeSample();
    await loadPersonalLocations();
    expect(getPersonalCoords()).toEqual(JSON.parse(real));
  });
});
