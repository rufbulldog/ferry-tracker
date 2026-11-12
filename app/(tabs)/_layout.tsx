import { View, StyleSheet } from 'react-native';
import { Tabs, usePathname } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { RouteSelector } from '../../src/components/RouteSelector';
import { CheckInFAB } from '../../src/components/CheckInFAB';
import { useTheme } from '../../src/context/ThemeContext';
import { tabBarColors } from '../../src/utils/tabBarColors';

function TabHeader() {
  return <RouteSelector />;
}

export default function TabLayout() {
  const { theme } = useTheme();
  const tabColors = tabBarColors(theme);
  // The Ferry tab shows Send ETA inline under the sailing card.
  const pathname = usePathname();

  return (
    <View style={styles.container}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: tabColors.active,
          tabBarInactiveTintColor: tabColors.inactive,
          tabBarStyle: {
            backgroundColor: theme.colors.cardBg,
            borderTopColor: theme.colors.border,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Ferry',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="boat" size={size} color={color} />
            ),
            header: () => <TabHeader />,
            headerShown: true,
          }}
        />
        <Tabs.Screen
          name="vessels"
          options={{
            title: 'Vessels',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="map-outline" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="trends"
          options={{
            title: 'Trends',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="trending-up" size={size} color={color} />
            ),
            header: () => <TabHeader />,
            headerShown: true,
          }}
        />
        <Tabs.Screen
          name="timer"
          options={{
            title: 'Timer',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="timer" size={size} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: 'Settings',
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="settings-outline" size={size} color={color} />
            ),
          }}
        />
      </Tabs>
      {pathname !== '/' && pathname !== '/vessels' && <CheckInFAB />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
