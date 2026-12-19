import { Sluggable } from './common.model';

export type ArticleCategory =
  | 'bodybuilding'
  | 'muscle-growth'
  | 'strength-training'
  | 'nutrition'
  | 'fat-loss'
  | 'exercise-technique'
  | 'recovery'
  | 'supplements'
  | 'motivation';

export const ARTICLE_CATEGORY_LABELS: Readonly<Record<ArticleCategory, string>> = {
  bodybuilding: $localize`Bodybuilding`,
  'muscle-growth': $localize`Muscle Growth`,
  'strength-training': $localize`Strength Training`,
  nutrition: $localize`Nutrition`,
  'fat-loss': $localize`Fat Loss`,
  'exercise-technique': $localize`Exercise Techniques`,
  recovery: $localize`Recovery`,
  supplements: $localize`Supplements`,
  motivation: $localize`Fitness Motivation`,
};

/**
 * Articles are stored as structured blocks rather than raw HTML.
 * This keeps rendering XSS-safe and lets the table of contents be generated from headings.
 */
export type ArticleBlock =
  | { readonly type: 'h2' | 'h3'; readonly text: string; readonly id: string }
  | { readonly type: 'p'; readonly text: string }
  | { readonly type: 'ul' | 'ol'; readonly items: readonly string[] }
  | { readonly type: 'callout'; readonly text: string }
  | { readonly type: 'link'; readonly text: string; readonly href: string };

const WORDS_PER_MINUTE = 220;

/** Reading time worked out from the text, so it always matches the article. */
export function readingMinutes(blocks: readonly ArticleBlock[]): number {
  const words = blocks
    .flatMap((block) => ('items' in block ? block.items : block.text))
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

export interface Article extends Sluggable {
  readonly title: string;
  readonly seoTitle: string;
  readonly metaDescription: string;
  readonly excerpt: string;
  readonly category: ArticleCategory;
  readonly author: string;
  readonly publishedAt: string;
  readonly updatedAt: string;
  readonly featuredImageUrl?: string;
  readonly featuredImageAlt?: string;
  readonly body: readonly ArticleBlock[];
  readonly tags: readonly string[];
  readonly featured?: boolean;
  readonly published: boolean;
}
