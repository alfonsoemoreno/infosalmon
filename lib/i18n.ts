import * as Localization from 'expo-localization';

export type Language = 'es' | 'en' | 'pt';

const translations = {
  es: {
    homeTitle: 'Noticias',
    latestPosts: 'Ultimas publicaciones',
    loading: 'Cargando contenido...',
    loadError: 'No pudimos cargar el contenido.',
    noPosts: 'No hay publicaciones disponibles.',
    retry: 'Reintentar',
    settingsTitle: 'Ajustes',
    languageLabel: 'Idioma del dispositivo',
    languageNote: 'El contenido depende del idioma disponible en WordPress.',
  },
  en: {
    homeTitle: 'News',
    latestPosts: 'Latest posts',
    loading: 'Loading content...',
    loadError: 'We could not load the content.',
    noPosts: 'No posts available.',
    retry: 'Retry',
    settingsTitle: 'Settings',
    languageLabel: 'Device language',
    languageNote: 'Content depends on the language available in WordPress.',
  },
  pt: {
    homeTitle: 'Noticias',
    latestPosts: 'Ultimas publicacoes',
    loading: 'Carregando conteudo...',
    loadError: 'Nao foi possivel carregar o conteudo.',
    noPosts: 'Nao ha publicacoes disponiveis.',
    retry: 'Tentar novamente',
    settingsTitle: 'Ajustes',
    languageLabel: 'Idioma do dispositivo',
    languageNote: 'O conteudo depende do idioma disponivel no WordPress.',
  },
} as const;

export type TranslationKey = keyof typeof translations.es;

const fallbackLanguage: Language = 'es';

export function getDeviceLanguage(): Language {
  const locale = Localization.getLocales()[0]?.languageCode ?? fallbackLanguage;
  if (locale === 'en' || locale === 'pt' || locale === 'es') {
    return locale;
  }
  return fallbackLanguage;
}

export function t(key: TranslationKey, language?: Language): string {
  const lang = language ?? getDeviceLanguage();
  return translations[lang][key] ?? translations[fallbackLanguage][key];
}
