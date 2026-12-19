import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { ExerciseStore } from '../../core/data-access/exercise.store';
import { MuscleStore } from '../../core/data-access/muscle.store';
import {
  DIFFICULTY_LABELS,
  EQUIPMENT_LABELS,
  EXERCISE_CATEGORY_LABELS,
  Exercise,
} from '../../core/models';
import { ClientReady } from '../../core/services/client-ready';
import { applyPageSeo } from '../../core/seo/page-seo';
import { ExerciseIndex } from './exercise-index';
import { ExerciseCard } from '../../shared/cards/exercise-card';
import { SelectFilter, toOptions } from '../../shared/forms/options';
import { SelectFilters } from '../../shared/forms/select-filters';
import { Icon } from '../../shared/ui/icon/icon';
import { PageHero } from '../../shared/ui/page-hero';
import { Paginator, paginate } from '../../shared/ui/paginator';
import { Section } from '../../shared/ui/section';

const PAGE_SIZE = 12;

@Component({
  selector: 'app-exercise-library-page',
  imports: [PageHero, ExerciseCard, ExerciseIndex, Icon, Paginator, Section, SelectFilters],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './exercise-library-page.html',
  styleUrl: './exercise-library-page.scss',
})
export class ExerciseLibraryPage {
  private readonly exercises = inject(ExerciseStore);
  private readonly muscles = inject(MuscleStore);
  private readonly ready = inject(ClientReady).ready;

  /** Deep-link support, e.g. /exercises?category=chest or ?muscle=lats */
  readonly categoryParam = input<string | undefined>(undefined, { alias: 'category' });
  readonly muscleParam = input<string | undefined>(undefined, { alias: 'muscle' });

  protected readonly categories = toOptions(EXERCISE_CATEGORY_LABELS);
  protected readonly breadcrumbs = [{ label: $localize`Exercise library`, url: '/exercises' }];
  protected readonly pageSize = PAGE_SIZE;

  protected readonly query = signal('');
  protected readonly category = linkedSignal<string>(() => {
    const param = this.ready() ? this.categoryParam() : undefined;
    return param && Object.hasOwn(EXERCISE_CATEGORY_LABELS, param) ? param : '';
  });
  private readonly muscle = linkedSignal<string>(() => {
    const param = this.ready() ? this.muscleParam() : undefined;
    return this.muscles.isMuscleId(param) ? param : '';
  });
  private readonly equipment = signal('');
  private readonly difficulty = signal('');

  protected readonly filters: readonly SelectFilter[] = [
    {
      id: 'ex-muscle',
      label: $localize`Muscle`,
      anyLabel: $localize`All muscles`,
      options: this.muscles.all.map((m) => ({ value: m.id, label: m.name })),
      value: this.muscle,
    },
    {
      id: 'ex-equipment',
      label: $localize`Equipment`,
      anyLabel: $localize`All equipment`,
      options: toOptions(EQUIPMENT_LABELS),
      value: this.equipment,
    },
    {
      id: 'ex-difficulty',
      label: $localize`Difficulty`,
      anyLabel: $localize`All levels`,
      options: toOptions(DIFFICULTY_LABELS),
      value: this.difficulty,
    },
  ];

  protected readonly hasFilters = computed(
    () => !!this.query() || !!this.category() || this.filters.some((f) => f.value() !== ''),
  );

  protected readonly page = linkedSignal({
    source: () => [
      this.query(),
      this.category(),
      this.muscle(),
      this.equipment(),
      this.difficulty(),
    ],
    computation: () => 1,
  });

  protected readonly filtered = computed(() => {
    const q = this.query().trim().toLowerCase();
    return this.exercises.all().filter((exercise) => this.matches(exercise, q));
  });

  protected readonly visible = computed(() => paginate(this.filtered(), this.page(), PAGE_SIZE));

  constructor() {
    applyPageSeo('exercises', {
      title: $localize`Exercise Library: Technique & Muscles Worked`,
      description: $localize`Search exercises for chest, back, shoulders, arms, legs, glutes, abs and cardio, with technique cues, sets, reps and safety tips.`,
    });
  }

  /** Choosing the active category again shows all categories. */
  protected toggleCategory(value: string): void {
    this.category.set(this.category() === value ? '' : value);
  }

  protected reset(): void {
    this.query.set('');
    this.category.set('');
    for (const filter of this.filters) filter.value.set('');
  }

  private matches(exercise: Exercise, q: string): boolean {
    if (this.category() && exercise.category !== this.category()) return false;
    if (this.difficulty() && exercise.difficulty !== this.difficulty()) return false;
    const equipment = this.equipment();
    if (equipment && !exercise.equipment.some((e) => e === equipment)) return false;
    const muscle = this.muscle();
    if (
      muscle &&
      !exercise.primaryMuscles.some((m) => m === muscle) &&
      !exercise.secondaryMuscles.some((m) => m === muscle)
    ) {
      return false;
    }
    if (!q) return true;
    const haystack = [
      exercise.name,
      exercise.summary,
      ...exercise.primaryMuscles.map((m) => this.muscles.get(m)?.name ?? m),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  }
}
