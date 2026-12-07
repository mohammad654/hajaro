/** A visitor's situation and the service slug that fits it (the "find what fits you" table). */
export interface ServiceFit {
  readonly situation: string;
  readonly slug: string;
}

export const SERVICE_FIT_GUIDE: readonly ServiceFit[] = [
  {
    situation: $localize`I'm new to lifting and want to learn it properly`,
    slug: 'beginner-bodybuilding',
  },
  { situation: $localize`I want to build muscle`, slug: 'muscle-building-programs' },
  { situation: $localize`I want to lose fat and keep my muscle`, slug: 'fat-loss-coaching' },
  {
    situation: $localize`I want to build muscle and lose fat at the same time`,
    slug: 'body-recomposition',
  },
  {
    situation: $localize`I've trained for years and stopped progressing`,
    slug: 'advanced-bodybuilding',
  },
  { situation: $localize`I want to compete on stage`, slug: 'competition-preparation' },
  {
    situation: $localize`I want a coach, but I live too far away to train together`,
    slug: 'online-personal-training',
  },
];
