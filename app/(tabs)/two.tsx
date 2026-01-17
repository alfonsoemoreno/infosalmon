import { StyleSheet } from 'react-native';

import { Text, View } from '@/components/Themed';
import { getDeviceLanguage, t } from '@/lib/i18n';

export default function TabTwoScreen() {
  const language = getDeviceLanguage();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('settingsTitle', language)}</Text>
      <View style={styles.card}>
        <Text style={styles.label}>{t('languageLabel', language)}</Text>
        <Text style={styles.value}>{language.toUpperCase()}</Text>
        <Text style={styles.note}>{t('languageNote', language)}</Text>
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
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 16,
    gap: 8,
    shadowColor: '#000000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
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
    color: '#475569',
  },
});
