// Colors and contrast are tested in dev-utils/packages/themes; these check the
// app's wiring: its theme list, old saved ids, and both modes.
import { DEFAULT_THEME, getTheme, resolveThemeId, themeNames } from './themes';

jest.mock('react-native', () => ({ useColorScheme: () => 'light' }));

describe('themes', () => {
  test('default is Seahawks and is offered', () => {
    expect(DEFAULT_THEME).toBe('seahawks');
    expect(themeNames).toContain('seahawks');
  });

  test.each([
    ['beavers-white', 'beavers'],
    ['blazers-white', 'blazers'],
    ['storm-green', 'storm-thunder'],
    ['kraken', 'kraken'],
    ['not-a-theme', 'seahawks'],
  ])('saved %s resolves to %s', (saved, expected) => {
    expect(resolveThemeId(saved)).toBe(expected);
  });

  test.each(themeNames)('%s has distinct light and dark palettes', (name) => {
    const light = getTheme(name, 'light');
    const dark = getTheme(name, 'dark');
    expect(light.mode).toBe('light');
    expect(dark.mode).toBe('dark');
    expect(light.colors.pageBg).not.toBe(dark.colors.pageBg);
    expect(light.colors.primary).toBe(dark.colors.primary); // same brand color
  });

  test('dark-primary themes get a readable tab tint', () => {
    expect(getTheme('kraken-navy', 'dark').colors.tint).toBe('#99D9D9');
    expect(getTheme('seahawks', 'dark').colors.tint).toBe('#69BE28');
  });
});
