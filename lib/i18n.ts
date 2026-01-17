import * as Localization from 'expo-localization';

export type Language = 'es' | 'en' | 'pt';
export type LanguagePreference = Language | 'system';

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
    languageTitle: 'Idioma',
    languageSystem: 'Sistema',
    languageSpanish: 'Espanol',
    languageEnglish: 'Ingles',
    languagePortuguese: 'Portugues',
    themeTitle: 'Tema',
    themeSystem: 'Sistema',
    themeLight: 'Claro',
    themeDark: 'Oscuro',
    fontSizeTitle: 'Tamano de letra',
    previewText: 'Vista previa de lectura.',
    byline: 'Por {name}',
    filterLabel: 'Filtrado por #{tag}',
    clearFilter: 'Quitar filtro',
    noPostsForTag: 'No hay publicaciones con ese tag.',
    allCategories: 'Todas',
    categoryLabel: 'Categoria: {name}',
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
    languageTitle: 'Language',
    languageSystem: 'System',
    languageSpanish: 'Spanish',
    languageEnglish: 'English',
    languagePortuguese: 'Portuguese',
    themeTitle: 'Theme',
    themeSystem: 'System',
    themeLight: 'Light',
    themeDark: 'Dark',
    fontSizeTitle: 'Font size',
    previewText: 'Reading preview.',
    byline: 'By {name}',
    filterLabel: 'Filtered by #{tag}',
    clearFilter: 'Clear filter',
    noPostsForTag: 'No posts for that tag.',
    allCategories: 'All',
    categoryLabel: 'Category: {name}',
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
    languageTitle: 'Idioma',
    languageSystem: 'Sistema',
    languageSpanish: 'Espanhol',
    languageEnglish: 'Ingles',
    languagePortuguese: 'Portugues',
    themeTitle: 'Tema',
    themeSystem: 'Sistema',
    themeLight: 'Claro',
    themeDark: 'Escuro',
    fontSizeTitle: 'Tamanho da letra',
    previewText: 'Pre-visualizacao de leitura.',
    byline: 'Por {name}',
    filterLabel: 'Filtrado por #{tag}',
    clearFilter: 'Remover filtro',
    noPostsForTag: 'Nao ha publicacoes com essa tag.',
    allCategories: 'Todas',
    categoryLabel: 'Categoria: {name}',
  },
} as const;

export type TranslationKey = keyof typeof translations.es;
type TranslationParams = Record<string, string>;

const fallbackLanguage: Language = 'es';

export function getDeviceLanguage(): Language {
  const locale = Localization.getLocales()[0]?.languageCode ?? fallbackLanguage;
  if (locale === 'en' || locale === 'pt' || locale === 'es') {
    return locale;
  }
  return fallbackLanguage;
}

export function getAppLanguage(preference?: LanguagePreference): Language {
  if (!preference || preference === 'system') {
    return getDeviceLanguage();
  }
  return preference;
}

export function t(key: TranslationKey, language?: Language, params?: TranslationParams): string {
  const lang = language ?? getDeviceLanguage();
  const template = translations[lang][key] ?? translations[fallbackLanguage][key];
  if (!params) {
    return template;
  }
  return Object.entries(params).reduce((acc, [paramKey, value]) => {
    return acc.replaceAll(`{${paramKey}}`, value);
  }, template);
}
