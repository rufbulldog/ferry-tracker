import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Text } from 'react-native-paper';
import { useTheme } from '../context/ThemeContext';
import { useSampleMode, useSwitchSample } from '../sample/useSample';

/** "Look around with sample data", opening on the Ferry tab; hidden once it's showing. */
export function SampleLink() {
  const router = useRouter();
  const { theme } = useTheme();
  const sample = useSampleMode();
  const switchSample = useSwitchSample();
  if (sample) return null;
  const open = () => {
    switchSample(true);
    router.navigate('/');
  };
  return (
    <TouchableOpacity accessibilityRole="button" onPress={open} style={styles.link}>
      <Text style={[styles.linkText, { color: theme.colors.primaryText }]}>Look around with sample data</Text>
    </TouchableOpacity>
  );
}

/** On every screen showing sample data: says so, and how to leave. */
export function SampleNote() {
  const { theme } = useTheme();
  const sample = useSampleMode();
  const switchSample = useSwitchSample();
  if (!sample) return null;
  return (
    <View style={[styles.note, { borderLeftColor: theme.colors.primary500 }]}>
      <Text style={[styles.title, { color: theme.colors.text }]}>Sample data</Text>
      <Text style={[styles.text, { color: theme.colors.textMuted }]}>
        These boats, times and places are made up. Nothing you enter is saved or sent.
      </Text>
      <TouchableOpacity accessibilityRole="button" onPress={() => switchSample(false)} style={styles.link}>
        <Text style={[styles.linkText, { color: theme.colors.primaryText }]}>Back to live ferries</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  note: { borderLeftWidth: 4, paddingLeft: 12, marginBottom: 16 },
  title: { fontSize: 16, fontWeight: '700' },
  text: { fontSize: 14, lineHeight: 20, marginTop: 2 },
  link: { alignSelf: 'flex-start', minHeight: 44, justifyContent: 'center' },
  linkText: { fontSize: 15, fontWeight: '600' },
});
