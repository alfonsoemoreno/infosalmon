export type WPPost = {
  id: number;
  date: string;
  link: string;
  title: {
    rendered: string;
  };
  excerpt: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
  featured_media?: number;
  categories?: number[];
  tags?: number[];
  _embedded?: {
    'wp:featuredmedia'?: WPFeaturedMedia[];
    author?: WPAuthor[];
    'wp:term'?: WPTerm[][];
  };
};

export type WPFeaturedMedia = {
  source_url?: string;
  alt_text?: string;
  caption?: {
    rendered?: string;
  };
  media_details?: {
    sizes?: {
      medium?: {
        source_url?: string;
      };
      large?: {
        source_url?: string;
      };
    };
  };
};

export type WPAuthor = {
  name?: string;
};

export type WPTerm = {
  id: number;
  name?: string;
  taxonomy?: string;
};

export type Post = {
  id: number;
  date: string;
  title: string;
  excerpt: string;
  content: string;
  link: string;
  categories: number[];
  tags: number[];
  tagNames: string[];
  featuredMediaUrl?: string;
  featuredMediaCaption?: string;
  featuredMediaAlt?: string;
  authorName?: string;
};
