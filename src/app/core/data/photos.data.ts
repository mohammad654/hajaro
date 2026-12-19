import { Article, Photo } from '../models';

/**
 * Display photos. Kept out of the seed data so structured data and the admin stay unchanged. Files
 * live in the root `images/` folder, published at `images/home/` (see angular.json). A `-large` photo
 * has a phone-size copy without the suffix: see core/config/photo-loader.ts. IMAGE_CREDITS.md
 * explains how to add one.
 */

/** Temporary stock photo, shown only until a real trainer photo is set in the site content. */
export const TRAINER_DEMO_PHOTO: Photo = {
  src: 'images/home/luissantos2020-fitness-5991125-large.webp',
  alt: $localize`Muscular man leaning forward and gripping a bar, in black and white`,
};

/** Card photos by service slug. A featured service without an entry shows the placeholder. */
export const SERVICE_PHOTOS: Readonly<Partial<Record<string, Photo>>> = {
  'personal-bodybuilding-coaching': {
    src: 'images/home/useche360-ai-generated-8757611.webp',
    alt: $localize`Muscular man in a tank top standing in a gym`,
  },
  'muscle-building-programs': {
    src: 'images/home/andrey_braynsk-man-5886567.webp',
    alt: $localize`Muscular man and woman posing together in a gym`,
  },
  'fat-loss-coaching': {
    src: 'images/home/jandersnunes-slimming-8748460.webp',
    alt: $localize`Smiling woman in sportswear with a lean, defined midsection`,
  },
  'online-personal-training': {
    src: 'images/home/sit-ups-gym-floor.webp',
    alt: $localize`Woman doing sit-ups on her own on a gym floor`,
  },
};

interface ArticlePhoto extends Photo {
  /** 1200 × 630 JPEG for link previews: WhatsApp and some other apps don't show WebP. */
  readonly share: string;
}

/** Article photos by slug, used when an article has no image of its own. */
export const ARTICLE_PHOTOS: Readonly<Partial<Record<string, ArticlePhoto>>> = {
  'progressive-overload-guide': {
    src: 'images/home/u_pcjeppoe5t-bodybuilder-8017875-large.webp',
    alt: $localize`Bronze statue of a muscular bodybuilder`,
    share: 'images/og/progressive-overload-guide.jpg',
  },
  'squat-technique-guide': {
    src: 'images/home/layers-sketch-4801606-large.webp',
    alt: $localize`Sketch of a lifter in the bottom of a barbell back squat`,
    share: 'images/og/squat-technique-guide.jpg',
  },
  'sustainable-fat-loss': {
    src: 'images/home/waist-measuring-tape.webp',
    alt: $localize`Woman in sportswear measuring her waist with a tape measure`,
    share: 'images/og/sustainable-fat-loss.jpg',
  },
  'building-training-consistency': {
    src: 'images/home/hansuan_fabregas-ai-generated-8706772-large.webp',
    alt: $localize`Determined athlete between battle ropes in a gym`,
    share: 'images/og/building-training-consistency.jpg',
  },
  'sleep-and-recovery-for-lifters': {
    src: 'images/home/man-sleeping-dark-bedroom-large.webp',
    alt: $localize`Man asleep under a dark blanket in a dim bedroom`,
    share: 'images/og/sleep-and-recovery-for-lifters.jpg',
  },
  'creatine-evidence-guide': {
    src: 'images/home/supplement-powder-scoop-large.webp',
    alt: $localize`White supplement powder spilling from a scoop`,
    share: 'images/og/creatine-evidence-guide.jpg',
  },
  'protein-intake-for-muscle-growth': {
    src: 'images/home/chicken-salad-soft-boiled-eggs-large.webp',
    alt: $localize`Bowl of grilled chicken, lettuce and soft-boiled eggs`,
    share: 'images/og/protein-intake-for-muscle-growth.jpg',
  },
};

/** The article's own image when it has one, otherwise its display photo, if any. */
export function articlePhoto(article: Article): Photo | null {
  if (article.featuredImageUrl) {
    return { src: article.featuredImageUrl, alt: article.featuredImageAlt ?? '' };
  }
  return ARTICLE_PHOTOS[article.slug] ?? null;
}

/** Picture for link previews and structured data, or undefined to use the site's default. */
export function articleShareImage(article: Article): string | undefined {
  return article.featuredImageUrl ?? ARTICLE_PHOTOS[article.slug]?.share;
}

/** Exercise photos by slug, shown in the exercise page sidebar. */
export const EXERCISE_PHOTOS: Readonly<Partial<Record<string, Photo>>> = {
  'dumbbell-curl': {
    src: 'images/home/dumbbell-curl.webp',
    alt: $localize`Muscular man curling a heavy dumbbell`,
  },
};

/** Photo strip in the homepage muscle chart preview. */
export const MUSCLE_PREVIEW_PHOTOS: readonly Photo[] = [
  {
    src: 'images/home/iamfosna-man-7847247.webp',
    alt: $localize`Tattooed man gripping a barbell in a rack, seen from behind`,
  },
  {
    src: 'images/home/gomateyfitness-woman-9400023.webp',
    alt: $localize`Woman doing a seated dumbbell shoulder press in a gym`,
  },
  {
    src: 'images/home/bdmh-man-9330135.webp',
    alt: $localize`Bodybuilder seen from behind with arms spread, showing back and shoulders`,
  },
];
