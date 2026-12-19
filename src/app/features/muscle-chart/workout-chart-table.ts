import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExerciseStore } from '../../core/data-access/exercise.store';
import { MuscleId, WorkoutChartRow } from '../../core/models';
import { LocalePathPipe } from '../../core/i18n/current-locale';

/** The Full Body Muscle Workout Chart: one row per muscle/exercise with example sets and reps. */
@Component({
  selector: 'app-workout-chart-table',
  imports: [LocalePathPipe, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="table-wrap">
      <table class="table">
        <caption class="visually-hidden" i18n>
          Full body workout chart
        </caption>
        <thead>
          <tr>
            <th scope="col" i18n>Muscle group</th>
            <th scope="col" i18n>Exercise</th>
            <th scope="col" class="num" i18n>Sets</th>
            <th scope="col" class="num" i18n>Reps</th>
          </tr>
        </thead>
        <tbody>
          @for (row of rows(); track row.exerciseId) {
            <tr [class.is-selected]="row.muscleId === selected()">
              <th scope="row">
                <button
                  type="button"
                  class="muscle-btn"
                  [attr.aria-pressed]="row.muscleId === selected()"
                  (click)="muscleSelect.emit(row.muscleId)"
                >
                  <span class="swatch" aria-hidden="true"></span>{{ row.muscleGroup }}
                  <span class="visually-hidden" i18n>(show on the chart)</span>
                </button>
              </th>
              <td>
                @if (row.exercise; as exercise) {
                  <a [routerLink]="['/exercises', exercise.slug] | localePath">{{
                    exercise.name
                  }}</a>
                }
              </td>
              <td class="num">{{ row.sets }}</td>
              <td class="num">{{ row.reps }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: `
    .muscle-btn {
      display: inline-flex;
      align-items: center;
      gap: var(--sp-2);
      min-height: var(--tap);
      border: 0;
      background: none;
      padding: 0;
      font-weight: var(--fw-semibold);
      color: inherit;
      text-align: left;
      transition: color var(--dur-fast) var(--ease);
    }
    .muscle-btn:hover,
    .muscle-btn:active {
      color: var(--c-accent);
    }
    .swatch {
      flex-shrink: 0;
      width: 0.625rem;
      height: 0.625rem;
      border-radius: var(--radius-xs);
      background: var(--muscle-base);
      border: var(--border-strong);
    }
    tr.is-selected,
    tr.is-selected:hover {
      background: var(--c-accent-soft);
    }
    tr.is-selected .swatch {
      background: var(--c-accent);
      border-color: var(--c-accent);
    }
  `,
})
export class WorkoutChartTable {
  private readonly exercises = inject(ExerciseStore);

  readonly chart = input.required<readonly WorkoutChartRow[]>();
  readonly selected = input<MuscleId | null>(null);
  readonly muscleSelect = output<MuscleId>();

  protected readonly rows = computed(() =>
    this.chart().map((row) => ({ ...row, exercise: this.exercises.get(row.exerciseId) })),
  );
}
