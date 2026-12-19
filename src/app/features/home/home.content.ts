import { Photo } from '../../core/models';
import { IconName } from '../../shared/ui/icon/icons';

/** A hero carousel slide: a photo with a two-part headline and one sentence. */
export interface HeroSlide extends Photo {
  readonly headline: string;
  /** Second line of the headline, shown in the accent colour. */
  readonly highlight: string;
  readonly text: string;
}

export interface HeroPillar {
  readonly icon: IconName;
  readonly label: string;
}

export const HERO_PILLARS: readonly HeroPillar[] = [
  { icon: 'target', label: $localize`Personal training plan` },
  { icon: 'pie', label: $localize`Food guidance` },
  { icon: 'calendar', label: $localize`Weekly check-ins` },
  { icon: 'medal', label: $localize`Contest prep` },
];

/** Photo for the first hero slide; its text comes from the site content. */
export const HERO_FIRST_PHOTO: Photo = {
  src: 'images/home/hireink-fitness-3679464-large.webp',
  alt: $localize`Muscular man seen from behind, raising a dumbbell in each hand`,
  position: 'center 20%',
};

export const HERO_MORE_SLIDES: readonly HeroSlide[] = [
  {
    src: 'images/home/johan_benitez99co-ai-generated-9372728-large.webp',
    alt: $localize`Muscular man flexing both arms in a dim gym`,
    position: 'center 15%',
    headline: $localize`Build muscle`,
    highlight: $localize`with a clear plan`,
    text: $localize`Every session has a purpose, and your plan changes when your progress asks for it.`,
  },
  {
    src: 'images/home/zuzyusa-dumbbell-3167417-large.webp',
    alt: $localize`Chrome dumbbell and weight plates on a black background`,
    position: 'left center',
    headline: $localize`Honest feedback`,
    highlight: $localize`every week`,
    text: $localize`Weekly check-ins on your lifts, weight and recovery, so we can change what isn't working.`,
  },
];
