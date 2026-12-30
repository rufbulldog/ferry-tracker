import { useState, useSyncExternalStore } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
  Alert,
  Platform,
  Switch,
} from 'react-native';
import { Text } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import * as Application from 'expo-application';
import * as Updates from 'expo-updates';
import * as Location from 'expo-location';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../../src/context/ThemeContext';
import { useRoute } from '../../src/context/RouteContext';
import { SampleLink, SampleNote } from '../../src/components/SampleData';
import { SAMPLE_LOCATION } from '../../src/sample/places';
import { isSampleMode } from '../../src/sample/sampleMode';
import { useSampleMode } from '../../src/sample/useSample';
import { ALL_ROUTE_GROUPS, ROUTE_GROUPS } from '../../src/utils/routeGroups';
import { Theme, THEME_GROUPS, getTheme } from '../../src/utils/themes';
import {
  getPersonalCoords,
  getPersonalLoadCount,
  setPersonalCoords,
  subscribePersonalLocations,
  type PersonalCoords,
} from '../../src/store/personalLocations';

// Compact build identifier that matches what App Store Connect / TestFlight shows.
// The version + build read from the NATIVE binary (expo-application), not the JS
// manifest, so they never drift when an OTA update lands on top of a build.
//   v<version> (<build>) · <env> · <channel> · <update>
function getBuildInfo(): string {
  const version =
    Application.nativeApplicationVersion ?? Constants.expoConfig?.version ?? '?';
  const build = Application.nativeBuildVersion ?? '?';
  const env = process.env.EXPO_PUBLIC_APP_ENV ?? '?';
  const channel = Updates.channel || (Platform.OS === 'web' ? 'web' : 'embedded');
  const updateId = Updates.updateId;
  const shortUpdateId = updateId ? updateId.slice(0, 8) : 'embedded';
  return `v${version} (${build}) · ${env} · ${channel} · ${shortUpdateId}`;
}

interface ThemeSwatchProps {
  theme: Theme;
  isSelected: boolean;
  onSelect: () => void;
}

// Cabin has no team logo: its tile is a bundled picture.
const CABIN_ICON = require('../../assets/themes/cabin.png');

// A tile shows the theme's picture (logo, emoji or cabin icon), or its name when there's none to show.
function ThemeSwatch({ theme, isSelected, onSelect }: ThemeSwatchProps) {
  const [logoFailed, setLogoFailed] = useState(false);
  // Logos come from the web, which sample data stays off.
  const sample = useSampleMode();
  const logoUrl = logoFailed || sample ? undefined : theme.logoUrl;

  return (
    <TouchableOpacity
      style={[
        styles.swatch,
        { backgroundColor: (logoUrl && theme.logoBg) || theme.colors.primary },
        isSelected && [styles.swatchSelected, { borderColor: theme.colors.border }],
      ]}
      onPress={onSelect}
      activeOpacity={0.7}
      accessibilityLabel={theme.label}
    >
      {theme.name === 'cabin' ? (
        <Image source={CABIN_ICON} style={styles.swatchFill} />
      ) : logoUrl ? (
        <Image
          source={{ uri: logoUrl }}
          style={styles.logoImageDirect}
          resizeMode="contain"
          onError={() => setLogoFailed(true)}
        />
      ) : theme.icon ? (
        <Text style={styles.swatchIcon} allowFontScaling={false}>
          {theme.icon}
        </Text>
      ) : (
        <Text
          style={[styles.swatchName, { color: theme.colors.onPrimary }]}
          numberOfLines={2}
          allowFontScaling={false}
        >
          {theme.label.replace(/ \(.*\)$/, '')}
        </Text>
      )}
      {isSelected && (
        <View style={styles.checkBadge}>
          <Ionicons name="checkmark" size={12} color="#fff" />
        </View>
      )}
    </TouchableOpacity>
  );
}

function coordToText(v: number | undefined): string {
  return typeof v === 'number' && Number.isFinite(v) ? String(v) : '';
}

function parsePair(latStr: string, lonStr: string): { lat: number; lon: number } | undefined {
  const lat = parseFloat(latStr);
  const lon = parseFloat(lonStr);
  return Number.isFinite(lat) && Number.isFinite(lon) ? { lat, lon } : undefined;
}

function PersonalLocationsSection({ theme }: { theme: Theme }) {
  const initial = getPersonalCoords();
  const [homeLat, setHomeLat] = useState(coordToText(initial.home?.lat));
  const [homeLon, setHomeLon] = useState(coordToText(initial.home?.lon));
  const [workLat, setWorkLat] = useState(coordToText(initial.work?.lat));
  const [workLon, setWorkLon] = useState(coordToText(initial.work?.lon));
  const [saving, setSaving] = useState(false);

  const currentPosition = async () => {
    if (isSampleMode()) return SAMPLE_LOCATION;
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        'Location permission needed',
        'Enable location access to use your current position.'
      );
      return null;
    }
    const pos = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });
    return pos.coords;
  };

  const fillCurrent = async (which: 'home' | 'work') => {
    const position = await currentPosition();
    if (!position) return;
    const lat = String(position.latitude);
    const lon = String(position.longitude);
    if (which === 'home') {
      setHomeLat(lat);
      setHomeLon(lon);
    } else {
      setWorkLat(lat);
      setWorkLon(lon);
    }
  };

  const onSave = async () => {
    const next: PersonalCoords = { ...getPersonalCoords() };
    const home = parsePair(homeLat, homeLon);
    const work = parsePair(workLat, workLon);
    if (home) next.home = home; else delete next.home;
    if (work) next.work = work; else delete next.work;
    setSaving(true);
    try {
      await setPersonalCoords(next);
      Alert.alert('Saved', 'Your personal locations were updated.');
    } finally {
      setSaving(false);
    }
  };

  const inputStyle = [
    styles.input,
    {
      color: theme.colors.text,
      borderColor: theme.colors.border,
      backgroundColor: theme.colors.pageBg,
    },
  ];

  const rows: { key: 'home' | 'work'; label: string }[] = [
    { key: 'home', label: 'Home' },
    { key: 'work', label: 'Work' },
  ];

  return (
    <View style={[styles.section, { backgroundColor: theme.colors.cardBg }]}>
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Personal locations
      </Text>
      <Text style={[styles.infoText, { color: theme.colors.textMuted, marginBottom: 16 }]}>
        Optional. Used to auto-pick your route by GPS. Stored only on this device — never
        uploaded or built into the app.
      </Text>

      {rows.map(({ key, label }) => {
        const latVal = key === 'home' ? homeLat : workLat;
        const lonVal = key === 'home' ? homeLon : workLon;
        const setLat = key === 'home' ? setHomeLat : setWorkLat;
        const setLon = key === 'home' ? setHomeLon : setWorkLon;
        return (
          <View key={key} style={styles.locRow}>
            <Text style={[styles.locLabel, { color: theme.colors.text }]}>{label}</Text>
            <View style={styles.coordInputs}>
              <TextInput
                value={latVal}
                onChangeText={setLat}
                placeholder="Latitude"
                placeholderTextColor={theme.colors.textMuted}
                keyboardType="numbers-and-punctuation"
                autoCapitalize="none"
                style={inputStyle}
              />
              <TextInput
                value={lonVal}
                onChangeText={setLon}
                placeholder="Longitude"
                placeholderTextColor={theme.colors.textMuted}
                keyboardType="numbers-and-punctuation"
                autoCapitalize="none"
                style={inputStyle}
              />
            </View>
            <TouchableOpacity
              onPress={() => fillCurrent(key)}
              style={styles.useCurrentBtn}
              activeOpacity={0.7}
            >
              <Ionicons name="location" size={16} color={theme.colors.primaryText} />
              <Text style={[styles.useCurrentText, { color: theme.colors.primaryText }]}>
                Use current location
              </Text>
            </TouchableOpacity>
          </View>
        );
      })}

      <TouchableOpacity
        onPress={onSave}
        disabled={saving}
        activeOpacity={0.8}
        style={[styles.saveBtn, { backgroundColor: theme.colors.primary, opacity: saving ? 0.6 : 1 }]}
      >
        <Text style={[styles.saveBtnText, { color: theme.colors.onPrimary }]}>{saving ? 'Saving…' : 'Save locations'}</Text>
      </TouchableOpacity>
    </View>
  );
}

function RoutesSection({ theme }: { theme: Theme }) {
  const { enabledGroups, setGroupEnabled } = useRoute();

  return (
    <View style={[styles.section, { backgroundColor: theme.colors.cardBg }]}>
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Routes
      </Text>
      <Text style={[styles.infoText, { color: theme.colors.textMuted, marginBottom: 8 }]}>
        The routes the app shows and plans with ("Best from here", Lock Screen, GPS defaults).
        History for Trends is recorded for every route either way.
      </Text>
      {ALL_ROUTE_GROUPS.map((group) => {
        const on = enabledGroups.includes(group);
        const isLast = on && enabledGroups.length === 1;
        return (
          <View key={group} style={[styles.routeRow, { borderBottomColor: theme.colors.border }]}>
            <Text style={[styles.routeLabel, { color: theme.colors.text }]}>
              {ROUTE_GROUPS[group].label}
            </Text>
            <Switch
              value={on}
              onValueChange={(value) => setGroupEnabled(group, value)}
              disabled={isLast}
              trackColor={{ true: theme.colors.primary500 }}
              accessibilityLabel={`Use ${ROUTE_GROUPS[group].label}`}
              accessibilityHint={isLast ? 'At least one route must stay on' : undefined}
            />
          </View>
        );
      })}
    </View>
  );
}

function CheckInContactSection({ theme }: { theme: Theme }) {
  const [contactNumber, setContactNumber] = useState(
    getPersonalCoords().contactNumber ?? ''
  );
  const [saving, setSaving] = useState(false);

  const onSave = async () => {
    const trimmed = contactNumber.trim();
    const next: PersonalCoords = { ...getPersonalCoords() };
    if (trimmed) {
      next.contactNumber = trimmed;
    } else {
      delete next.contactNumber;
    }
    setSaving(true);
    try {
      await setPersonalCoords(next);
      Alert.alert('Saved', 'Your check-in contact was updated.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <View style={[styles.section, { backgroundColor: theme.colors.cardBg }]}>
      <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
        Check-in contact
      </Text>
      <Text style={[styles.infoText, { color: theme.colors.textMuted, marginBottom: 16 }]}>
        Optional. The "Send ETA" button texts this number when you board. Stored only on this
        device — never uploaded or built into the app.
      </Text>
      <TextInput
        value={contactNumber}
        onChangeText={setContactNumber}
        placeholder="+1 (555) 000-0000"
        placeholderTextColor={theme.colors.textMuted}
        keyboardType="phone-pad"
        autoCapitalize="none"
        style={[
          styles.input,
          {
            color: theme.colors.text,
            borderColor: theme.colors.border,
            backgroundColor: theme.colors.pageBg,
            flex: 0,
          },
        ]}
      />
      <TouchableOpacity
        onPress={onSave}
        disabled={saving}
        activeOpacity={0.8}
        style={[styles.saveBtn, { backgroundColor: theme.colors.primary, opacity: saving ? 0.6 : 1 }]}
      >
        <Text style={[styles.saveBtnText, { color: theme.colors.onPrimary }]}>{saving ? 'Saving…' : 'Save contact'}</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function SettingsScreen() {
  const insets = useSafeAreaInsets();
  const { themeName, theme, mode, date, setTheme } = useTheme();
  // The two forms copy the saved places when they mount, so start them over when
  // sample data opens or closes and other places are loaded.
  const placesLoaded = useSyncExternalStore(subscribePersonalLocations, getPersonalLoadCount);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.pageBg }]}
      contentContainerStyle={[styles.content, { paddingTop: insets.top + 16 }]}
    >
      <Text style={[styles.pageTitle, { color: theme.colors.text }]}>
        Settings
      </Text>

      <SampleNote />

      <View style={[styles.section, { backgroundColor: theme.colors.cardBg }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          Theme
        </Text>
        <Text style={[styles.infoText, { color: theme.colors.textMuted, marginBottom: 4 }]}>
          Light or dark follows your phone's appearance setting.
        </Text>

        {THEME_GROUPS.map(({ title, ids }) => (
          <View key={title}>
            <Text
              style={[styles.swatchGroupTitle, { color: theme.colors.textMuted }]}
              accessibilityRole="header"
            >
              {title}
            </Text>
            <View style={styles.swatchGrid}>
              {ids.map((id) => (
                <ThemeSwatch
                  key={id}
                  theme={getTheme(id, mode, date)}
                  isSelected={themeName === id}
                  onSelect={() => setTheme(id)}
                />
              ))}
            </View>
          </View>
        ))}
      </View>

      <RoutesSection theme={theme} />

      <PersonalLocationsSection key={`places-${placesLoaded}`} theme={theme} />

      <CheckInContactSection key={`contact-${placesLoaded}`} theme={theme} />

      <View style={[styles.section, { backgroundColor: theme.colors.cardBg }]}>
        <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
          About
        </Text>
        <Text style={[styles.infoText, { color: theme.colors.textMuted }]}>
          Ferry Tracker {getBuildInfo()}
        </Text>
        <SampleLink />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  section: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  swatchGroupTitle: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 12,
    marginBottom: 8,
  },
  swatchGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  swatch: {
    width: 70,
    height: 70,
    borderRadius: 10,
    padding: 6,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  swatchFill: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 70,
    height: 70,
  },
  swatchName: {
    fontSize: 12,
    fontWeight: '600',
    textAlign: 'center',
  },
  swatchSelected: {
    borderWidth: 3,
  },
  swatchIcon: {
    fontSize: 34,
    lineHeight: 42,
  },
  logoImageDirect: {
    width: 40,
    height: 40,
    marginTop: 2,
  },
  checkBadge: {
    position: 'absolute',
    top: 3,
    right: 3,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: 9,
    width: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoText: {
    fontSize: 14,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  routeLabel: {
    fontSize: 16,
  },
  locRow: {
    marginBottom: 16,
  },
  locLabel: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
  },
  coordInputs: {
    flexDirection: 'row',
    gap: 10,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
  },
  useCurrentBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
  },
  useCurrentText: {
    fontSize: 14,
    fontWeight: '500',
  },
  saveBtn: {
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 4,
  },
  saveBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
  },
});
