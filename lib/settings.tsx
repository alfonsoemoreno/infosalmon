import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme as useDeviceColorScheme } from 'react-native';

import { getAppLanguage, Language, LanguagePreference } from '@/lib/i18n';

export type ThemePreference = 'system' | 'light' | 'dark';

type SettingsState = {
  themePreference: ThemePreference;
  languagePreference: LanguagePreference;
  fontScale: number;
  setThemePreference: (value: ThemePreference) => void;
  setLanguagePreference: (value: LanguagePreference) => void;
  setFontScale: (value: number) => void;
};

const SETTINGS_KEY = 'infosalmon_settings_v1';

const defaultSettings = {
  themePreference: 'system' as ThemePreference,
  languagePreference: 'system' as LanguagePreference,
  fontScale: 1,
};

const SettingsContext = createContext<SettingsState>({
  ...defaultSettings,
  setThemePreference: () => {},
  setLanguagePreference: () => {},
  setFontScale: () => {},
});

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [themePreference, setThemePreferenceState] = useState<ThemePreference>(
    defaultSettings.themePreference
  );
  const [languagePreference, setLanguagePreferenceState] = useState<LanguagePreference>(
    defaultSettings.languagePreference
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
        if (isMounted && parsed.languagePreference) {
          setLanguagePreferenceState(parsed.languagePreference as LanguagePreference);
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
    async (next: {
      themePreference: ThemePreference;
      languagePreference: LanguagePreference;
      fontScale: number;
    }) => {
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
      persistSettings({ themePreference: value, languagePreference, fontScale });
    },
    [fontScale, languagePreference, persistSettings]
  );

  const setLanguagePreference = useCallback(
    (value: LanguagePreference) => {
      setLanguagePreferenceState(value);
      persistSettings({ themePreference, languagePreference: value, fontScale });
    },
    [fontScale, persistSettings, themePreference]
  );

  const setFontScale = useCallback(
    (value: number) => {
      setFontScaleState(value);
      persistSettings({ themePreference, languagePreference, fontScale: value });
    },
    [languagePreference, persistSettings, themePreference]
  );

  const value = useMemo(
    () => ({
      themePreference,
      languagePreference,
      fontScale,
      setThemePreference,
      setLanguagePreference,
      setFontScale,
    }),
    [fontScale, languagePreference, setFontScale, setLanguagePreference, setThemePreference, themePreference]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  return useContext(SettingsContext);
}

export function useAppLanguage(): Language {
  const { languagePreference } = useSettings();
  return getAppLanguage(languagePreference);
}

export function useAppColorScheme() {
  const { themePreference } = useSettings();
  const deviceScheme = useDeviceColorScheme();
  if (themePreference === 'system') {
    return deviceScheme ?? 'light';
  }
  return themePreference;
}
