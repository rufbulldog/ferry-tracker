import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Text } from 'react-native-paper';
import MapView, { Marker, Polyline } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useVesselLocations } from '../../src/hooks/useVesselLocations';
import { useRoute } from '../../src/context/RouteContext';
import { SampleNote } from '../../src/components/SampleData';
import { useSampleMode } from '../../src/sample/useSample';
import { useTheme } from '../../src/context/ThemeContext';
import { Theme } from '../../src/utils/themes';
import { ROUTE_GROUPS, RouteGroup } from '../../src/utils/routeGroups';
import { formatTime } from '../../src/utils/time';
import {
  GROUP_TERMINALS,
  TrackedVessel,
  buildTrackedVessels,
  readableOn,
  regionForGroups,
  stackSlots,
  terminalCoords,
  themeVesselPalette,
} from '../../src/utils/vesselTracker';

/** True when the theme's page background is dark (most themes are). */
function isDarkTheme(theme: Theme): boolean {
  const hex = theme.colors.pageBg.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  return 0.299 * r + 0.587 * g + 0.114 * b < 128;
}

function delayColor(v: TrackedVessel, theme: Theme): string {
  if (v.delay === 'veryLate') return theme.colors.error;
  if (v.delay === 'late') return theme.colors.warning;
  return theme.colors.success;
}

function delayLabel(v: TrackedVessel): string {
  if (v.delayMinutes === null) return '';
  if (v.delay === 'onTime') return 'on time';
  return `+${v.delayMinutes} min`;
}

/** The boat's badge: same color + code on the map and in the list. */
function VesselBadge({ v, theme, size = 'list', selected = false }: {
  v: TrackedVessel;
  theme: Theme;
  size?: 'list' | 'map';
  selected?: boolean;
}) {
  const map = size === 'map';
  // Map badges get a page-colored outline so they lift off the map; selected
  // swaps it for a contrasting ring (the accent if the boat already wears text color).
  const ring = v.color.toLowerCase() === theme.colors.text.toLowerCase()
    ? theme.colors.pillText
    : theme.colors.text;
  return (
    <View
      style={[
        styles.badge,
        map && [styles.badgeMap, { borderColor: theme.colors.pageBg }],
        { backgroundColor: v.color },
        selected && { borderColor: ring },
      ]}
    >
      <Text style={[styles.badgeText, map && styles.badgeTextMap, { color: readableOn(v.color) }]}>
        {v.code}
      </Text>
    </View>
  );
}

function VesselMarker({ v, theme, selected }: { v: TrackedVessel; theme: Theme; selected: boolean }) {
  const scale = selected ? 1.2 : 1;
  return (
    <View style={[styles.markerWrap, { transform: [{ scale }] }]}>
      {v.status === 'underway' && (
        <View style={[styles.headingRing, { transform: [{ rotate: `${v.heading}deg` }] }]}>
          <View style={[styles.headingArrow, { borderBottomColor: v.color }]} />
        </View>
      )}
      <VesselBadge v={v} theme={theme} size="map" selected={selected} />
    </View>
  );
}

function ProgressTrack({ v, theme }: { v: TrackedVessel; theme: Theme }) {
  const pct = Math.round((v.progress ?? 0) * 100);
  return (
    <View style={styles.track}>
      <View style={[styles.trackLine, { backgroundColor: theme.colors.hoverBg }]} />
      <View style={[styles.trackDone, { width: `${pct}%`, backgroundColor: v.color }]} />
      <View style={[styles.trackDock, { left: 0, backgroundColor: theme.colors.textMuted }]} />
      <View style={[styles.trackDock, { right: 0, backgroundColor: theme.colors.textMuted }]} />
      <View
        style={[
          styles.trackBoat,
          { left: `${pct}%`, backgroundColor: v.color, borderColor: theme.colors.cardBg },
        ]}
      />
    </View>
  );
}

function VesselRow({ v, selected, onPress, theme }: {
  v: TrackedVessel;
  selected: boolean;
  onPress: () => void;
  theme: Theme;
}) {
  const muted = { color: theme.colors.textMuted };
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.row,
        { backgroundColor: theme.colors.cardBg, borderColor: selected ? v.color : 'transparent' },
      ]}
    >
      <View style={[styles.rowBar, { backgroundColor: v.color }]} />
      <View style={styles.rowBody}>
        <View style={styles.rowHead}>
          <VesselBadge v={v} theme={theme} />
          <Text style={[styles.rowName, { color: theme.colors.text }]} numberOfLines={1}>
            {v.name}
          </Text>
          {v.status === 'underway' ? (
            <Text style={[styles.rowDelay, { color: delayColor(v, theme) }]}>{delayLabel(v)}</Text>
          ) : null}
        </View>

        {v.status === 'underway' ? (
          <>
            <Text style={[styles.rowLine, { color: theme.colors.text }]}>
              {v.fromName} → {v.toName}
            </Text>
            <Text style={[styles.rowLine, muted]}>
              Left {formatTime(v.leftDock)}
              {v.scheduledDeparture ? ` · sched ${formatTime(v.scheduledDeparture)}` : ''}
            </Text>
            {v.progress !== null && <ProgressTrack v={v} theme={theme} />}
            <View style={styles.rowFoot}>
              <Text style={[styles.rowSmall, muted]}>{v.fromName}</Text>
              <Text style={[styles.rowSmall, { color: theme.colors.text }]}>
                {v.eta
                  ? `Docks ${formatTime(v.eta)}${v.minutesToDock !== null ? ` · ${v.minutesToDock} min` : ''}`
                  : ''}
              </Text>
              <Text style={[styles.rowSmall, muted]}>{v.toName}</Text>
            </View>
          </>
        ) : v.status === 'docked' ? (
          <Text style={[styles.rowLine, muted]}>
            At {v.fromName}
            {v.scheduledDeparture ? ` · departs ${formatTime(v.scheduledDeparture)}` : ''}
            {v.toName ? ` → ${v.toName}` : ''}
          </Text>
        ) : (
          <Text style={[styles.rowLine, muted]}>At {v.fromName} · no sailing scheduled</Text>
        )}
      </View>
    </Pressable>
  );
}

export default function VesselsScreen() {
  const { theme } = useTheme();
  const insets = useSafeAreaInsets();
  // Follow the route picked on the Ferry tab: just that crossing's boats.
  const { routeGroup } = useRoute();
  const { data, isLoading, error } = useVesselLocations();
  // A selection belongs to the route it was made on, so switching routes clears it.
  const [selection, setSelection] = useState<{
    group: RouteGroup;
    id: number;
    lat: number;
    lon: number;
  } | null>(null);
  const active = selection?.group === routeGroup ? selection : null;
  const selectedId = active?.id ?? null;
  const mapRef = useRef<MapView>(null);
  const dark = isDarkTheme(theme);

  const groups = useMemo(() => [routeGroup], [routeGroup]);
  const palette = useMemo(() => themeVesselPalette(theme.colors), [theme]);
  const vessels = useMemo(
    () => buildTrackedVessels(data, groups, undefined, palette),
    [data, groups, palette],
  );
  const slots = useMemo(() => stackSlots(vessels), [vessels]);
  const region = useMemo(() => regionForGroups(groups), [groups]);

  // Frame the route's two terminals edge to edge (fitToCoordinates handles the
  // map's aspect ratio, which a fixed region can't).
  const fitRoute = useCallback(
    (animated: boolean) => {
      const coords = GROUP_TERMINALS[routeGroup]
        .map((id) => terminalCoords(id))
        .filter((p): p is { lat: number; lon: number } => p !== null)
        .map((p) => ({ latitude: p.lat, longitude: p.lon }));
      mapRef.current?.fitToCoordinates(coords, {
        edgePadding: { top: insets.top + 56, right: 48, bottom: 40, left: 48 },
        animated,
      });
    },
    [routeGroup, insets.top],
  );

  // Camera follows the selection: center on a picked boat, otherwise frame the
  // route (also runs when the Ferry tab switches routes).
  useEffect(() => {
    if (active) {
      mapRef.current?.animateCamera(
        { center: { latitude: active.lat, longitude: active.lon } },
        { duration: 400 },
      );
    } else {
      fitRoute(true);
    }
  }, [active, fitRoute]);

  const select = (v: TrackedVessel) =>
    setSelection(
      selectedId === v.id ? null : { group: routeGroup, id: v.id, lat: v.lat, lon: v.lon },
    );

  // Polls every 5 s; a failed refetch keeps the last positions but drops "Live".
  const live = !!data && !error;
  const sample = useSampleMode();
  const groupsShown = groups;

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.pageBg }]}>
      <View style={styles.mapWrap}>
        <MapView
          ref={mapRef}
          style={StyleSheet.absoluteFill}
          initialRegion={region}
          onMapReady={() => fitRoute(false)}
          userInterfaceStyle={dark ? 'dark' : 'light'}
          mapType="mutedStandard"
          rotateEnabled={false}
          pitchEnabled={false}
          showsPointsOfInterests={false}
          showsUserLocation={!sample}
          onPress={() => setSelection(null)}
        >
          {groupsShown.map((g) => {
            const [a, b] = GROUP_TERMINALS[g].map((id) => terminalCoords(id));
            if (!a || !b) return null;
            return (
              <Polyline
                key={g}
                coordinates={[
                  { latitude: a.lat, longitude: a.lon },
                  { latitude: b.lat, longitude: b.lon },
                ]}
                strokeColor={theme.colors.textMuted}
                strokeWidth={1.5}
                lineDashPattern={[6, 6]}
              />
            );
          })}
          {vessels.map((v, i) => (
            <Marker
              key={v.id}
              coordinate={{ latitude: v.lat, longitude: v.lon }}
              anchor={{ x: 0.5, y: 0.5 }}
              // Boats sharing a dock stack downward so each badge stays visible.
              centerOffset={{ x: 0, y: slots[i] * 28 }}
              zIndex={selectedId === v.id ? 10 : 1}
              onPress={(e) => {
                e.stopPropagation();
                select(v);
              }}
            >
              <VesselMarker v={v} theme={theme} selected={selectedId === v.id} />
            </Marker>
          ))}
        </MapView>
        <View style={[styles.livePill, { top: insets.top + 8, backgroundColor: theme.colors.cardBg }]}>
          <View
            style={[
              styles.liveDot,
              { backgroundColor: live ? theme.colors.success : theme.colors.textMuted },
            ]}
          />
          <Text style={[styles.liveText, { color: theme.colors.text }]}>
            {!live ? 'Updating…' : sample ? 'Sample' : 'Live'}
          </Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.list}>
        <SampleNote />
        {error && !data ? (
          <Text style={{ color: theme.colors.error }}>Couldn&apos;t load vessel positions.</Text>
        ) : isLoading ? (
          <Text style={{ color: theme.colors.textMuted }}>Finding boats…</Text>
        ) : (
          groupsShown.map((g) => {
            const inGroup = vessels.filter((v) => v.group === g);
            return (
              <View key={g} style={styles.group}>
                <Text style={[styles.groupLabel, { color: theme.colors.textMuted }]}>
                  {ROUTE_GROUPS[g].label.toUpperCase()}
                </Text>
                {inGroup.length === 0 ? (
                  <Text style={[styles.rowLine, { color: theme.colors.textMuted }]}>
                    No boats in service
                  </Text>
                ) : (
                  inGroup.map((v) => (
                    <VesselRow
                      key={v.id}
                      v={v}
                      theme={theme}
                      selected={selectedId === v.id}
                      onPress={() => select(v)}
                    />
                  ))
                )}
              </View>
            );
          })
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  mapWrap: { height: '45%' },
  livePill: {
    position: 'absolute',
    right: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 14,
    gap: 6,
  },
  liveDot: { width: 8, height: 8, borderRadius: 4 },
  liveText: { fontSize: 13, fontWeight: '600' },
  list: { padding: 16, paddingBottom: 32 },
  group: { marginBottom: 16 },
  groupLabel: { fontSize: 12, letterSpacing: 1, marginBottom: 8, fontWeight: '600' },
  row: {
    flexDirection: 'row',
    borderRadius: 14,
    borderWidth: 2,
    overflow: 'hidden',
    marginBottom: 8,
  },
  rowBar: { width: 5 },
  rowBody: { flex: 1, padding: 12, gap: 3 },
  rowHead: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 2 },
  rowName: { flex: 1, fontSize: 16, fontWeight: '600' },
  rowDelay: { fontSize: 14, fontWeight: '700' },
  rowLine: { fontSize: 14 },
  rowFoot: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 2 },
  rowSmall: { fontSize: 12 },
  badge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    minWidth: 40,
    alignItems: 'center',
  },
  badgeMap: { paddingHorizontal: 5, paddingVertical: 3, minWidth: 38, borderWidth: 2 },
  badgeText: { fontSize: 12, fontWeight: '800', letterSpacing: 0.5 },
  badgeTextMap: { fontSize: 11 },
  markerWrap: { width: 56, height: 56, alignItems: 'center', justifyContent: 'center' },
  headingRing: {
    position: 'absolute',
    width: 56,
    height: 56,
    alignItems: 'center',
  },
  headingArrow: {
    width: 0,
    height: 0,
    borderLeftWidth: 6,
    borderRightWidth: 6,
    borderBottomWidth: 9,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
  },
  track: { height: 14, justifyContent: 'center', marginTop: 6, marginHorizontal: 5 },
  trackLine: { position: 'absolute', left: 0, right: 0, height: 3, borderRadius: 2 },
  trackDone: { position: 'absolute', left: 0, height: 3, borderRadius: 2 },
  trackDock: { position: 'absolute', width: 8, height: 8, borderRadius: 2, marginLeft: -4, marginRight: -4 },
  trackBoat: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    marginLeft: -7,
  },
});
