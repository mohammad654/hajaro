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
    <div class="table-wrap">
      <table class="table">
        <caption class="visually-hidden" i18n>
          Workout splits
        </caption>
        <thead>
          <tr>
            <th scope="col" i18n>Split</th>
            <th scope="col" i18n>Weekly schedule</th>
            <th scope="col" class="num" i18n>Days</th>
            <th scope="col" i18n>Level</th>
          </tr>
        </thead>
        <tbody>
          @for (p of splits(); track p.id) {
            <tr>
              <th scope="row">
                <a [routerLink]="['/programs', p.slug] | localePath">{{ p.name }}</a>
              </th>
              <td>
                <ol class="mini-week" i18n-aria-label aria-label="{{ p.name }}: weekly schedule">
                  @for (d of p.days; track d.id) {
                    <li [class.is-rest]="d.isRest" [title]="d.title">
                      <span class="visually-hidden">{{ d.label }}: </span>{{ d.short }}
                    </li>
                  }
                </ol>
              </td>
              <td class="num">{{ p.daysPerWeek }}</td>
              <td>{{ levels[p.level] }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: `
    @use 'mixins' as *;

    .mini-week {
      @include list-reset;
      display: grid;
      grid-template-columns: repeat(7, minmax(3.5rem, 1fr));
      gap: var(--sp-1);
    }
    .mini-week li {
      padding: var(--sp-1) var(--sp-2);
      border-radius: var(--radius-sm);
      background: var(--c-accent-soft);
      color: var(--c-accent);
      font-size: var(--fs-2xs);
      font-weight: var(--fw-semibold);
      text-align: center;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .mini-week li.is-rest {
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
