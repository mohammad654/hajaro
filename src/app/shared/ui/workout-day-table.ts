import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExerciseStore } from '../../core/data-access/exercise.store';
import { LocalePathPipe } from '../../core/i18n/current-locale';
import { WorkoutDay } from '../../core/models';
import { RestPipe } from '../pipes/format.pipes';

/** Read-only table of a workout day's exercises (sets, reps, rest, notes). */
@Component({
  selector: 'app-workout-day-table',
  imports: [LocalePathPipe, RouterLink, RestPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="table-wrap">
      <table class="table">
        <caption class="visually-hidden">
          {{
            day().label
          }}:
          {{
            day().focus
          }}
        </caption>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col" i18n>Exercise</th>
            <th scope="col" class="num" i18n>Sets</th>
            <th scope="col" class="num" i18n>Reps</th>
            <th scope="col" class="num" i18n>Rest</th>
          </tr>
        </thead>
        <tbody>
          @for (row of rows(); track $index; let i = $index) {
            <tr>
              <td class="idx">{{ i + 1 }}</td>
              <td>
                @if (row.exercise; as exercise) {
                  <a [routerLink]="['/exercises', exercise.slug] | localePath">{{
                    exercise.name
                  }}</a>
                } @else {
                  {{ row.exerciseId }}
                }
                @if (row.notes) {
                  <span class="note">{{ row.notes }}</span>
                }
              </td>
              <td class="num">{{ row.sets }}</td>
              <td class="num">{{ row.reps }}</td>
              <td class="num">{{ row.restSeconds | rest }}</td>
            </tr>
          }
        </tbody>
      </table>
    </div>
  `,
  styles: `
    @use 'mixins' as *;

    .idx {
      color: var(--c-text-subtle);
      width: 2.5rem;
    }
    /* The order is clear without numbers, and phones need the width for the names. */
    @include down($bp-md) {
      .idx,
      th:first-child {
        display: none;

        + * {
          padding-left: var(--sp-3);
        }
      }
    }
    .note {
      display: block;
      font-size: var(--fs-xs);
      color: var(--c-text-subtle);
    }
  `,
})
export class WorkoutDayTable {
  private readonly exercises = inject(ExerciseStore);
  readonly day = input.required<WorkoutDay>();

  protected readonly rows = computed(() =>
    this.day().exercises.map((item) => ({
      ...item,
      exercise: this.exercises.get(item.exerciseId),
    })),
  );
}
