// The app's view of the shared theme catalog. Colors come from
// src/theme/palettes.generated.ts (dev-utils `themes sync`); change them in
// dev-utils/packages/themes, never here. The user picks a theme (the main
// color); the phone's light/dark setting picks the mode.
import {
  DEFAULT_THEME,
  THEMES,
  THEME_IDS,
  getPalette,
  resolveThemeId,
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
  mode: Mode;
  colors: Palette;
}

export { DEFAULT_THEME, THEMES, resolveThemeId };

/** Picker order. */
export const themeNames: ThemeName[] = THEME_IDS;

export function getTheme(name: ThemeName, mode: Mode): Theme {
  const t = THEMES[name] ?? THEMES[DEFAULT_THEME];
  return { name: t.id, label: t.label, logoUrl: t.logoUrl, mode, colors: getPalette(t.id, mode) };
}
