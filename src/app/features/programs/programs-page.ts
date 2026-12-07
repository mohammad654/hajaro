import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ProgramStore } from '../../core/data-access/program.store';
import {
  DIFFICULTY_LABELS,
  PROGRAM_GOAL_LABELS,
  TRAINING_TYPE_LABELS,
  TrainingProgram,
} from '../../core/models';
import { applyPageSeo } from '../../core/seo/page-seo';
import { ProgramCard } from '../../shared/cards/program-card';
import { SelectFilter, toOptions } from '../../shared/forms/options';
import { SelectFilters } from '../../shared/forms/select-filters';
import { CtaSection } from '../../shared/ui/cta-section';
import { PageHero } from '../../shared/ui/page-hero';
import { Section } from '../../shared/ui/section';

type DurationBucket = 'short' | 'medium';
const DURATION_LABELS: Readonly<Record<DurationBucket, string>> = {
  short: $localize`Up to 8 weeks`,
  medium: $localize`9 to 12 weeks`,
};
const SHORT_PROGRAM_MAX_WEEKS = 8;

@Component({
  selector: 'app-programs-page',
  imports: [PageHero, ProgramCard, CtaSection, Section, SelectFilters],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './programs-page.html',
  styleUrl: './programs-page.scss',
})
export class ProgramsPage {
  private readonly programs = inject(ProgramStore);

  private readonly level = signal('');
  private readonly goal = signal('');
  private readonly type = signal('');
  private readonly duration = signal('');

  protected readonly filters: readonly SelectFilter[] = [
    {
      id: 'f-level',
      label: $localize`Level`,
      anyLabel: $localize`All levels`,
      options: toOptions(DIFFICULTY_LABELS),
      value: this.level,
    },
    {
      id: 'f-goal',
      label: $localize`Goal`,
      anyLabel: $localize`All goals`,
      options: toOptions(PROGRAM_GOAL_LABELS),
      value: this.goal,
    },
    {
      id: 'f-type',
      label: $localize`Training style`,
      anyLabel: $localize`All styles`,
      options: toOptions(TRAINING_TYPE_LABELS),
      value: this.type,
    },
    {
      id: 'f-duration',
      label: $localize`Length`,
      anyLabel: $localize`Any length`,
      options: toOptions(DURATION_LABELS),
      value: this.duration,
    },
  ];

  protected readonly hasFilters = computed(() => this.filters.some((f) => f.value() !== ''));
  protected readonly breadcrumbs = [{ label: $localize`Programs`, url: '/programs' }];
  protected readonly results = computed(() => this.programs.all().filter((p) => this.matches(p)));

  constructor() {
    applyPageSeo('programs', {
      title: $localize`Training Programs for Muscle & Strength`,
      description: $localize`Training programs for every level: muscle building, strength, fat loss, push/pull/legs, upper/lower, full body and home workouts.`,
    });
  }

  protected reset(): void {
    for (const filter of this.filters) filter.value.set('');
  }

  private matches(p: TrainingProgram): boolean {
    if (this.level() && p.level !== this.level()) return false;
    if (this.goal() && p.goal !== this.goal()) return false;
    if (this.type() && p.trainingType !== this.type()) return false;
    const duration = this.duration();
    if (duration === 'short' && p.durationWeeks > SHORT_PROGRAM_MAX_WEEKS) return false;
    if (duration === 'medium' && p.durationWeeks <= SHORT_PROGRAM_MAX_WEEKS) return false;
    return true;
  }
}
