// The app's view of the shared theme catalog. Colors come from
// src/theme/palettes.generated.ts (dev-utils `themes sync`); change them in
// dev-utils/packages/themes, never here. The user picks a theme (the main
// color); the phone's light/dark setting picks the mode.
import {
  DEFAULT_THEME,
  THEMES,
  THEME_IDS,
  resolveThemeId,
  themeFor,
  type Mode,
  type Palette,
  type ThemeId,
} from '../theme/palettes.generated';

export type ThemeName = ThemeId;
export type { Mode, Palette };

export interface Theme {
  name: ThemeName;
  label: string;
  logoUrl?: string;
  /** Emoji shown in place of a logo (Holidays). */
  icon?: string;
  mode: Mode;
  colors: Palette;
}

export { DEFAULT_THEME, THEMES, resolveThemeId };

/** Picker order. */
export const themeNames: ThemeName[] = THEME_IDS;

/** The date only matters to Holidays, which changes by month. */
export function getTheme(name: ThemeName, mode: Mode, date?: Date): Theme {
  const t = themeFor(name, date);
  return { name: t.id, label: t.label, logoUrl: t.logoUrl, icon: t.icon, mode, colors: t[mode] };
}
