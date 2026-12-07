import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../core/config/site.config';
import { ExerciseStore } from '../../core/data-access/exercise.store';
import { ProgramStore } from '../../core/data-access/program.store';
import {
  DIFFICULTY_LABELS,
  EQUIPMENT_LABELS,
  PROGRAM_GOAL_LABELS,
  TRAINING_TYPE_LABELS,
  WorkoutDay,
} from '../../core/models';
import { injectNotFoundStatus } from '../../core/seo/http-status';
import { programSchema } from '../../core/seo/schema.builders';
import { SeoService } from '../../core/seo/seo.service';
import { ProgramCard } from '../../shared/cards/program-card';
import { LabelPipe } from '../../shared/pipes/format.pipes';
import { CtaSection } from '../../shared/ui/cta-section';
import { PageHero } from '../../shared/ui/page-hero';
import { Section } from '../../shared/ui/section';
import { SectionHeading } from '../../shared/ui/section-heading';
import { NotFoundContent } from '../../shared/ui/not-found-content';
import { WorkoutDayTable } from '../../shared/ui/workout-day-table';
import { canonicalSlug } from '../../core/i18n/current-locale';
import { LocalePathPipe } from '../../core/i18n/current-locale';

@Component({
  selector: 'app-program-detail-page',
  imports: [
    LocalePathPipe,
    RouterLink,
    CurrencyPipe,
    PageHero,
    LabelPipe,
    ProgramCard,
    CtaSection,
    NotFoundContent,
    WorkoutDayTable,
    Section,
    SectionHeading,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './program-detail-page.html',
  styleUrl: './program-detail-page.scss',
})
export class ProgramDetailPage {
  private readonly seo = inject(SeoService);
  private readonly programs = inject(ProgramStore);
  private readonly exercises = inject(ExerciseStore);
  private readonly markNotFound = injectNotFoundStatus();

  readonly slug = input.required<string>();

  protected readonly currency = SITE_CONFIG.currency;
  protected readonly types = TRAINING_TYPE_LABELS;
  protected readonly equipmentLabels = EQUIPMENT_LABELS;

  protected readonly program = computed(() => this.programs.bySlug(canonicalSlug(this.slug())));
  /** Level and goal, e.g. "Beginner · Muscle building". */
  protected readonly eyebrow = computed(() => {
    const p = this.program();
    return p ? `${DIFFICULTY_LABELS[p.level]} · ${PROGRAM_GOAL_LABELS[p.goal]}` : '';
  });
  protected readonly selectedDayId = signal<string | null>(null);
  protected readonly breadcrumbs = computed(() => {
    const p = this.program();
    return [
      { label: $localize`Programs`, url: '/programs' },
      ...(p ? [{ label: p.name, url: `/programs/${p.slug}` }] : []),
    ];
  });

  protected readonly trainingDays = computed(
    () => this.program()?.schedule.filter((d) => !d.isRestDay) ?? [],
  );
  protected readonly selectedDay = computed<WorkoutDay | undefined>(() => {
    const days = this.trainingDays();
    return days.find((d) => d.id === this.selectedDayId()) ?? days[0];
  });

  /** Unique example exercises across the program, for the overview. */
  protected readonly exampleExercises = computed(() => {
    const ids = new Set(this.trainingDays().flatMap((d) => d.exercises.map((e) => e.exerciseId)));
    return [...ids]
      .map((id) => this.exercises.get(id))
      .filter((e) => e !== undefined)
      .slice(0, 8);
  });

  protected readonly related = computed(() => {
    const current = this.program();
    if (!current) return [];
    return this.programs
      .all()
      .filter((p) => p.id !== current.id && (p.level === current.level || p.goal === current.goal))
      .slice(0, 3);
  });

  constructor() {
    effect(() => {
      const program = this.program();
      if (!program) {
        this.markNotFound();
        this.seo.update({
          title: $localize`Program not found`,
          description: $localize`This training program doesn't exist or has moved.`,
          noindex: true,
        });
        return;
      }
      this.seo.update({
        title: $localize`${program.name}:NAME: (${program.daysPerWeek}:DAYS: days a week)`,
        description: $localize`${program.tagline}:TAGLINE: A ${program.durationWeeks}:WEEKS:-week program with a weekly schedule, sets, reps and progression rules.`,
        path: `/programs/${program.slug}`,
      });
      this.seo.setPageSchema(
        'program',
        programSchema((p) => this.seo.absoluteUrl(p), program),
      );
    });
  }
}
