import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExerciseStore } from '../../core/data-access/exercise.store';
import { LocalePathPipe } from '../../core/i18n/current-locale';
import { EXERCISE_CATEGORY_LABELS } from '../../core/models';
import { toOptions } from '../../shared/forms/options';
import { Section } from '../../shared/ui/section';

/**
 * Every exercise as a plain link, grouped by muscle group. The library shows twelve at a time
 * behind buttons, so without this list search engines find no link to most exercise pages.
 */
@Component({
  selector: 'app-exercise-index',
  imports: [LocalePathPipe, RouterLink, Section],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section app-section alt aria-labelledby="exercise-index">
      <h2 id="exercise-index" class="h2" i18n>All exercises by muscle group</h2>
      <div class="groups">
        @for (group of groups(); track group.value) {
          <div class="group">
            <h3>{{ group.label }}</h3>
            <ul>
              @for (exercise of group.exercises; track exercise.id) {
                <li>
                  <a [routerLink]="'/exercises/' + exercise.slug | localePath">{{
                    exercise.name
                  }}</a>
                </li>
              }
            </ul>
          </div>
        }
      </div>
    </section>
  `,
  styles: `
    .h2 {
      margin-bottom: var(--sp-5);
    }
    .groups {
      columns: 15rem 4;
      column-gap: var(--sp-6);
    }
    .group {
      break-inside: avoid;
      padding-bottom: var(--sp-5);
    }
    h3 {
      margin: 0 0 var(--sp-2);
      font-size: var(--fs-md);
    }
    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }
    a {
      display: inline-block;
      padding-block: var(--sp-1);
      color: var(--c-text-muted);
      font-size: var(--fs-sm);
      text-decoration: none;
    }
    a:hover {
      color: var(--c-accent);
      text-decoration: underline;
    }
  `,
})
export class ExerciseIndex {
  private readonly store = inject(ExerciseStore);

  protected readonly groups = computed(() =>
    toOptions(EXERCISE_CATEGORY_LABELS)
      .map((category) => ({
        ...category,
        exercises: this.store.all().filter((e) => e.category === category.value),
      }))
      .filter((group) => group.exercises.length > 0),
  );
}
