import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme as useDeviceColorScheme } from 'react-native';

export type ThemePreference = 'system' | 'light' | 'dark';

type SettingsState = {
  themePreference: ThemePreference;
  fontScale: number;
  setThemePreference: (value: ThemePreference) => void;
  setFontScale: (value: number) => void;
};

const SETTINGS_KEY = 'infosalmon_settings_v1';

const defaultSettings = {
  themePreference: 'system' as ThemePreference,
  fontScale: 1,
};

const SettingsContext = createContext<SettingsState>({
  ...defaultSettings,
  setThemePreference: () => {},
  setFontScale: () => {},
});

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [themePreference, setThemePreferenceState] = useState<ThemePreference>(
    defaultSettings.themePreference
  );
  const [fontScale, setFontScaleState] = useState<number>(defaultSettings.fontScale);

  useEffect(() => {
    let isMounted = true;
    const loadSettings = async () => {
      try {
        const raw = await AsyncStorage.getItem(SETTINGS_KEY);
        if (!raw) {
          return;
        }
        const parsed = JSON.parse(raw) as Partial<typeof defaultSettings>;
        if (isMounted && parsed.themePreference) {
          setThemePreferenceState(parsed.themePreference as ThemePreference);
        }
        if (isMounted && typeof parsed.fontScale === 'number') {
          setFontScaleState(parsed.fontScale);
        }
      } catch (error) {
        // Ignore malformed storage and keep defaults.
      }
    };
    loadSettings();
    return () => {
      isMounted = false;
    };
  }, []);

  const persistSettings = useCallback(
    async (next: { themePreference: ThemePreference; fontScale: number }) => {
      try {
        await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
      } catch (error) {
        // Ignore persistence errors.
      }
    },
    []
  );

  const setThemePreference = useCallback(
    (value: ThemePreference) => {
      setThemePreferenceState(value);
      persistSettings({ themePreference: value, fontScale });
    },
    [fontScale, persistSettings]
  );

  const setFontScale = useCallback(
    (value: number) => {
      setFontScaleState(value);
      persistSettings({ themePreference, fontScale: value });
    },
    [persistSettings, themePreference]
  );

  const value = useMemo(
    () => ({
      themePreference,
      fontScale,
      setThemePreference,
      setFontScale,
    }),
    [fontScale, setFontScale, setThemePreference, themePreference]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  return useContext(SettingsContext);
}

export function useAppColorScheme() {
  const { themePreference } = useSettings();
  const deviceScheme = useDeviceColorScheme();
  if (themePreference === 'system') {
    return deviceScheme ?? 'light';
  }
  return themePreference;
}
