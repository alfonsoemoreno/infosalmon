export const WORDPRESS_BASE_URL = 'http://infosalmon.cl/wp-json/wp/v2';
export const POSTS_PER_PAGE = 20;

// Categories from infosalmon.cl
// noticias: 124
// contenido-patrocinado: 3652
// contenido-exclusivo: 10075
// estudios: 125
// landbased: 3604
// fichas-tecnicas: 2082
// eventos: 127
// otras-especies: 3637
export const CONTENT_CATEGORY_IDS: number[] = [
  124,
  3652,
  10075,
  125,
  3604,
  2082,
  127,
  3637,
];

export const CONTENT_CATEGORIES = [
  { id: 124, name: 'Noticias' },
  { id: 3652, name: 'Contenido Patrocinado' },
  { id: 10075, name: 'Contenido Exclusivo' },
  { id: 125, name: 'Estudios' },
  { id: 3604, name: 'Land-Based' },
  { id: 2082, name: 'Fichas Tecnicas' },
  { id: 127, name: 'Eventos' },
  { id: 3637, name: 'Otras Especies' },
];
