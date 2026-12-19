import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProgramStore } from '../../core/data-access/program.store';
import { DIFFICULTY_LABELS } from '../../core/models';
import { LocalePathPipe } from '../../core/i18n/current-locale';

/** Program slugs representing the classic workout splits, in teaching order. */
const SPLIT_SLUGS = [
  'full-body-3-day',
  'full-body-4-day',
  'push-pull-legs',
  'upper-lower-split',
  'bro-split',
  'strength-and-conditioning',
  'intermediate-hypertrophy',
  'beginner-muscle-building',
  'advanced-bodybuilding',
];

const REST = $localize`Rest`;

/** "Push: chest, shoulders, triceps" → "Push" */
const shortFocus = (focus: string) => focus.split(/:\s|\s[—+-]\s/)[0];

@Component({
  selector: 'app-split-programs',
  imports: [LocalePathPipe, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="splits">
      @for (p of splits(); track p.id) {
        <li class="split-row">
          <h3>
            <a [routerLink]="['/programs', p.slug] | localePath">{{ p.name }}</a>
          </h3>
          <p class="meta">
            <ng-container i18n>{{ p.daysPerWeek }} days a week</ng-container>,
            {{ levels[p.level].toLowerCase() }}
          </p>
          <ol class="week" i18n-aria-label aria-label="Weekly schedule">
            @for (d of p.days; track d.id) {
              <li [class.is-rest]="d.isRest" [title]="d.title">
                <span class="visually-hidden">{{ d.label }}: </span>{{ d.short }}
              </li>
            }
          </ol>
        </li>
      }
    </ul>
  `,
  styles: `
    @use 'mixins' as *;

    .splits {
      @include list-reset;
      border: var(--border);
      border-radius: var(--radius);
      background: var(--c-surface);
    }
    /* Name and facts above the week; from the desktop breakpoint they share one line. */
    .split-row {
      display: grid;
      gap: var(--sp-1) var(--sp-5);
      padding: var(--sp-4);

      &:not(:last-child) {
        border-bottom: var(--border);
      }

      @include up($bp-lg) {
        grid-template-columns: 13.5rem 11rem minmax(0, 1fr);
        align-items: center;
        padding-block: var(--sp-3);
      }
    }
    h3 {
      margin: 0;
      font-family: var(--font-body);
      font-size: var(--fs-sm);
      font-weight: var(--fw-semibold);
      letter-spacing: 0;
      text-transform: none;
    }
    h3 a {
      color: var(--c-text);
      text-decoration: none;

      @include touch-link;

      &:hover {
        color: var(--c-accent);
      }
    }
    .meta {
      margin: 0;
      font-size: var(--fs-xs);
      color: var(--c-text-subtle);
    }
    /* Seven days in a row, or four and three where the names would not fit. */
    .week {
      @include list-reset;
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: var(--sp-1);
      margin-top: var(--sp-2);

      @include up($bp-md) {
        grid-template-columns: repeat(7, minmax(0, 1fr));
      }
      @include up($bp-lg) {
        margin-top: 0;
      }
    }
    .week li {
      padding: var(--sp-1);
      border-radius: var(--radius-sm);
      background: var(--c-accent-soft);
      color: var(--c-accent);
      font-size: var(--fs-2xs);
      font-weight: var(--fw-semibold);
      text-align: center;
    }
    .week li.is-rest {
      background: var(--c-surface-3);
      color: var(--c-text-subtle);
      font-weight: var(--fw-regular);
    }
  `,
})
export class SplitPrograms {
  private readonly programs = inject(ProgramStore);
  protected readonly levels = DIFFICULTY_LABELS;

  /** Each split with its week, day names shortened to fit the mini calendar. */
  protected readonly splits = computed(() =>
    SPLIT_SLUGS.map((slug) => this.programs.bySlug(slug))
      .filter((p) => p !== undefined)
      .map((p) => ({
        ...p,
        days: p.schedule.map((d) => ({
          id: d.id,
          label: d.label,
          isRest: d.isRestDay,
          short: d.isRestDay ? REST : shortFocus(d.focus),
          title: `${d.label}: ${d.isRestDay ? REST : d.focus}`,
        })),
      })),
  );
}
