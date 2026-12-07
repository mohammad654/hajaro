import { Option } from '../../core/models';

/** Values are stable keys (sent to the server); labels are translated. */
export const GOAL_OPTIONS: readonly Option[] = [
  { value: 'build-muscle', label: $localize`Build muscle` },
  { value: 'lose-fat', label: $localize`Lose fat` },
  { value: 'recomposition', label: $localize`Build muscle and lose fat` },
  { value: 'get-stronger', label: $localize`Get stronger` },
  { value: 'compete', label: $localize`Compete on stage` },
  { value: 'fitness-health', label: $localize`Fitter and healthier` },
];

export const PREFERRED_TIMES: readonly Option[] = [
  { value: 'weekday-mornings', label: $localize`Weekday mornings` },
  { value: 'weekday-afternoons', label: $localize`Weekday afternoons` },
  { value: 'weekday-evenings', label: $localize`Weekday evenings` },
  { value: 'weekends', label: $localize`Weekends` },
  { value: 'flexible', label: $localize`Any time` },
];
