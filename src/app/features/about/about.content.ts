import { TextItem } from '../../core/models';
import { IconName } from '../../shared/ui/icon/icons';

/** One icon per method step, in order: assess, plan, train, adjust. */
export const METHOD_ICONS: readonly IconName[] = ['search', 'clipboard', 'dumbbell', 'refresh'];

export const ABOUT_REASONS: readonly TextItem[] = [
  {
    icon: 'target',
    title: $localize`A plan written for you`,
    text: $localize`Your plan fits your body, your schedule, your equipment and your goal. Nothing is copied from someone else.`,
  },
  {
    icon: 'book',
    title: $localize`Based on evidence`,
    text: $localize`I base training and food advice on current research, and on what I see working with real people.`,
  },
  {
    icon: 'message',
    title: $localize`Someone who checks in`,
    text: $localize`A weekly check-in and direct contact help you keep going when motivation drops.`,
  },
  {
    icon: 'shield',
    title: $localize`Honest, health first`,
    text: $localize`No crash diets and no promises I can't keep. Progress you can hold on to.`,
  },
];
