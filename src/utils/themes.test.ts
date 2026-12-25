// Colors and contrast are tested in dev-utils/packages/themes; these check the
// app's wiring: its theme list, old saved ids, and both modes.
import { DEFAULT_THEME, getTheme, resolveThemeId, themeNames } from './themes';

jest.mock('react-native', () => ({ useColorScheme: () => 'light' }));

describe('themes', () => {
  test('default is Seahawks and is offered', () => {
    expect(DEFAULT_THEME).toBe('seahawks');
    expect(themeNames).toContain('seahawks');
  });

  test('offers the whole shared catalog, Holidays last', () => {
    expect(themeNames).toHaveLength(25);
    expect(themeNames[themeNames.length - 1]).toBe('holidays');
    expect(getTheme('cougars', 'light').logoBg).toBe('#E6E7E8'); // or its logo blends into the tile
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

  test('Holidays follows the month and keeps one saved id', () => {
    const october = getTheme('holidays', 'light', new Date(2026, 9, 1));
    const november = getTheme('holidays', 'light', new Date(2026, 10, 1));
    expect(october).toMatchObject({ name: 'holidays', icon: '👻' });
    expect(november).toMatchObject({ name: 'holidays', icon: '🦃' });
    expect(october.colors.primary).not.toBe(november.colors.primary);
    expect(resolveThemeId('holidays')).toBe('holidays');
  });

  test.each(Array.from({ length: 12 }, (_, month) => month))(
    'Holidays month index %i has an icon and both modes',
    (month) => {
      const date = new Date(2026, month, 15);
      const light = getTheme('holidays', 'light', date);
      const dark = getTheme('holidays', 'dark', date);
      expect(light).toMatchObject({ name: 'holidays', mode: 'light' });
      expect(dark).toMatchObject({ name: 'holidays', mode: 'dark' });
      expect(light.icon).toBeTruthy();
      expect(dark.icon).toBe(light.icon);
      expect(light.colors.pageBg).not.toBe(dark.colors.pageBg);
    },
  );

  test.each(themeNames.filter((name) => name !== 'holidays'))('%s ignores the date', (name) => {
    const january = getTheme(name, 'light', new Date(2026, 0, 15));
    expect(january.icon).toBeUndefined();
    expect(getTheme(name, 'light', new Date(2026, 9, 15))).toEqual(january);
  });

  test('dark-primary themes get a readable tab tint', () => {
    expect(getTheme('kraken-navy', 'dark').colors.tint).toBe('#99D9D9');
    expect(getTheme('seahawks', 'dark').colors.tint).toBe('#69BE28');
  });
});
