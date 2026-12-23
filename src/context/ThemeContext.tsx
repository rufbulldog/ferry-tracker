import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useColorMode, useThemeDate } from '../theme/palettes.generated';
import { ThemeName, Theme, Mode, DEFAULT_THEME, getTheme, resolveThemeId } from '../utils/themes';

const THEME_STORAGE_KEY = '@ferry_app_theme';

interface ThemeContextValue {
  themeName: ThemeName;
  /** The chosen theme in the phone's current light/dark mode. */
  theme: Theme;
  mode: Mode;
  /** Today, for getTheme: Holidays changes by month. */
  date: Date;
  setTheme: (name: ThemeName) => void;
  isLoading: boolean;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeName, setThemeName] = useState<ThemeName>(DEFAULT_THEME);
  const [isLoading, setIsLoading] = useState(true);
  const mode = useColorMode();
  const date = useThemeDate();

  useEffect(() => {
    AsyncStorage.getItem(THEME_STORAGE_KEY)
      .then((saved) => {
        if (!saved) return;
        // Old ids ('beavers-white', 'storm-green') map to today's theme; store that.
        const name = resolveThemeId(saved);
        setThemeName(name);
        if (name !== saved) AsyncStorage.setItem(THEME_STORAGE_KEY, name);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const setTheme = (name: ThemeName) => {
    setThemeName(name);
    AsyncStorage.setItem(THEME_STORAGE_KEY, name);
  };

  const theme = getTheme(themeName, mode, date);

  return (
    <ThemeContext.Provider value={{ themeName, theme, mode, date, setTheme, isLoading }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
