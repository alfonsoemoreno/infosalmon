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
  _embedded?: {
    'wp:featuredmedia'?: WPFeaturedMedia[];
  };
};

export type WPFeaturedMedia = {
  source_url?: string;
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

export type Post = {
  id: number;
  date: string;
  title: string;
  excerpt: string;
  content: string;
  link: string;
  categories: number[];
  featuredMediaUrl?: string;
};
