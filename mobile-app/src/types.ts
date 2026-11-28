export type Category =
  | 'all'
  | 'news'
  | 'antigravity'
  | 'claude'
  | 'codex'
  | 'quiet-releases'
  | 'viral-audit'
  | 'skills'
  | 'reddit-hypes'
  | 'deep-dive';

export interface Artifact {
  label: string;
  type: 'repo' | 'snippet' | 'link' | 'command';
  url?: string;
  code?: string;
}

export interface OriginalReporting {
  outlet_name: string;
  url: string;
  credit_prefix: string;
}

export interface ShortItem {
  id: string;
  slug: string;
  title: string;
  published_at: string;
  category: Category;
  author_slug: string;
  what_actually_changed: string;
  key_takeaways: string[];
  artifacts?: Artifact[];
  image: string;
  original_reporting: OriginalReporting;
  is_sponsored?: boolean;
  sponsor_name?: string;
  article_url: string;
}
