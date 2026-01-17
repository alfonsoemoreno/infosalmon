import { CONTENT_CATEGORY_IDS, POSTS_PER_PAGE, WORDPRESS_BASE_URL } from '@/constants/content';
import type { Post, WPFeaturedMedia, WPPost } from '@/types/wordpress';

type FetchPostsParams = {
  page?: number;
  perPage?: number;
  categoryIds?: number[];
  language?: string;
};

const htmlTagRegex = /<[^>]+>/g;

const stripHtml = (value: string) => value.replace(htmlTagRegex, '').trim();

const resolveFeaturedMediaUrl = (media?: WPFeaturedMedia) => {
  if (!media) {
    return undefined;
  }
  return (
    media.media_details?.sizes?.large?.source_url ??
    media.media_details?.sizes?.medium?.source_url ??
    media.source_url
  );
};

const mapPost = (post: WPPost): Post => {
  const featuredMedia = post._embedded?.['wp:featuredmedia']?.[0];
  return {
    id: post.id,
    date: post.date,
    title: stripHtml(post.title?.rendered ?? ''),
    excerpt: stripHtml(post.excerpt?.rendered ?? ''),
    content: post.content?.rendered ?? '',
    link: post.link,
    categories: post.categories ?? [],
    featuredMediaUrl: resolveFeaturedMediaUrl(featuredMedia),
  };
};

const buildQuery = (params: FetchPostsParams) => {
  const query = new URLSearchParams();
  query.set('per_page', String(params.perPage ?? POSTS_PER_PAGE));
  query.set('page', String(params.page ?? 1));
  query.set('_embed', 'true');

  const categoryIds = params.categoryIds ?? CONTENT_CATEGORY_IDS;
  if (categoryIds.length > 0) {
    query.set('categories', categoryIds.join(','));
  }

  if (params.language) {
    query.set('lang', params.language);
  }

  return query.toString();
};

const ensureOk = async (response: Response) => {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || 'WordPress request failed');
  }
};

export const fetchPosts = async (params: FetchPostsParams = {}): Promise<Post[]> => {
  const query = buildQuery(params);
  const response = await fetch(`${WORDPRESS_BASE_URL}/posts?${query}`);
  await ensureOk(response);
  const data = (await response.json()) as WPPost[];
  return data.map(mapPost);
};

export const fetchPostById = async (id: number, language?: string): Promise<Post> => {
  const query = new URLSearchParams({ _embed: 'true' });
  if (language) {
    query.set('lang', language);
  }
  const response = await fetch(`${WORDPRESS_BASE_URL}/posts/${id}?${query.toString()}`);
  await ensureOk(response);
  const data = (await response.json()) as WPPost;
  return mapPost(data);
};
