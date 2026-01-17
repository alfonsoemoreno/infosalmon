import { Pressable, StyleSheet } from 'react-native';

import { Text, View, useThemeColor } from '@/components/Themed';
import { useColorScheme } from '@/components/useColorScheme';
import { t } from '@/lib/i18n';
import { ThemePreference, useAppLanguage, useSettings } from '@/lib/settings';

export default function TabTwoScreen() {
  const language = useAppLanguage();
  const { themePreference, languagePreference, fontScale, setThemePreference, setLanguagePreference, setFontScale } =
    useSettings();
  const colorScheme = useColorScheme();
  const cardColor = useThemeColor({}, 'card');
  const mutedColor = useThemeColor({}, 'muted');
  const borderColor = useThemeColor({}, 'border');
  const chipSelectedColor = useThemeColor({}, 'chipSelected');
  const textColor = useThemeColor({}, 'text');
  const selectedTextColor = colorScheme === 'dark' ? '#0f172a' : '#ffffff';

  const themeOptions: Array<{ label: string; value: ThemePreference }> = [
    { label: t('themeSystem', language), value: 'system' },
    { label: t('themeLight', language), value: 'light' },
    { label: t('themeDark', language), value: 'dark' },
  ];

  const languageOptions = [
    { label: t('languageSystem', language), value: 'system' },
    { label: t('languageSpanish', language), value: 'es' },
    { label: t('languageEnglish', language), value: 'en' },
    { label: t('languagePortuguese', language), value: 'pt' },
  ] as const;

  const fontOptions = [
    { label: 'S', value: 0.9 },
    { label: 'M', value: 1 },
    { label: 'L', value: 1.15 },
    { label: 'XL', value: 1.3 },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('settingsTitle', language)}</Text>
      <View style={[styles.card, { backgroundColor: cardColor }]}>
        <Text style={styles.label}>{t('languageTitle', language)}</Text>
        <View style={styles.row}>
          {languageOptions.map((option) => (
            <Pressable
              key={option.value}
              onPress={() => setLanguagePreference(option.value)}
              style={[
                styles.chip,
                { borderColor },
                option.value === languagePreference && {
                  backgroundColor: chipSelectedColor,
                  borderColor: chipSelectedColor,
                },
              ]}>
              <Text
                style={[
                  styles.chipText,
                  { color: option.value === languagePreference ? selectedTextColor : textColor },
                ]}>
                {option.label}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={[styles.note, { color: mutedColor }]}>{t('languageNote', language)}</Text>
      </View>
      <View style={[styles.card, { backgroundColor: cardColor }]}>
        <Text style={styles.label}>{t('themeTitle', language)}</Text>
        <View style={styles.row}>
          {themeOptions.map((option) => (
            <Pressable
              key={option.value}
              onPress={() => setThemePreference(option.value)}
              style={[
                styles.chip,
                { borderColor },
                option.value === themePreference && {
                  backgroundColor: chipSelectedColor,
                  borderColor: chipSelectedColor,
                },
              ]}>
              <Text
                style={[
                  styles.chipText,
                  { color: option.value === themePreference ? selectedTextColor : textColor },
                ]}>
                {option.label}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
      <View style={[styles.card, { backgroundColor: cardColor }]}>
        <Text style={styles.label}>{t('fontSizeTitle', language)}</Text>
        <View style={styles.row}>
          {fontOptions.map((option) => (
            <Pressable
              key={option.label}
              onPress={() => setFontScale(option.value)}
              style={[
                styles.chip,
                { borderColor },
                option.value === fontScale && {
                  backgroundColor: chipSelectedColor,
                  borderColor: chipSelectedColor,
                },
              ]}>
              <Text
                style={[
                  styles.chipText,
                  { color: option.value === fontScale ? selectedTextColor : textColor },
                ]}>
                {option.label}
              </Text>
            </Pressable>
          ))}
        </View>
        <Text style={[styles.preview, { fontSize: 16 * fontScale }]}>
          {t('previewText', language)}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  card: {
    borderRadius: 16,
    padding: 16,
    gap: 8,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  row: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  chip: {
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
  },
  chipText: {
    fontWeight: '600',
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
  },
  value: {
    fontSize: 20,
    fontWeight: '700',
  },
  note: {
    lineHeight: 20,
  },
  preview: {
    marginTop: 8,
  },
});
