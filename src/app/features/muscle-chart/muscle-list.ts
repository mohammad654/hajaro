import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { MuscleStore } from '../../core/data-access/muscle.store';
import { MUSCLE_REGION_LABELS, MuscleId } from '../../core/models';
import { toOptions } from '../../shared/forms/options';

/** Every muscle as a button, grouped by region: the text version of the chart, and the only way to
 *  reach deep muscles. */
@Component({
  selector: 'app-muscle-list',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <h2 i18n>Pick a muscle</h2>
    @for (group of groups; track group.label) {
      <div class="group">
        <h3>{{ group.label }}</h3>
        <ul>
          @for (muscle of group.muscles; track muscle.id) {
            <li>
              <button
                type="button"
                class="chip chip--sm"
                [attr.aria-pressed]="selected() === muscle.id"
                (click)="muscleSelect.emit(muscle.id)"
              >
                {{ muscle.name }}
                @if (muscle.deep) {
                  <span class="deep" i18n>deep</span>
                }
              </button>
            </li>
          }
        </ul>
      </div>
    }
  `,
  styles: `
    @use 'mixins' as *;

    :host {
      display: grid;
      gap: var(--sp-4);
    }
    h2 {
      font-size: var(--fs-xl);
      margin: 0;
    }
    /* Region names beside their muscles where there is room. */
    .group {
      display: grid;
      gap: var(--sp-2) var(--sp-4);

      @include up($bp-md) {
        grid-template-columns: 6.5rem minmax(0, 1fr);
      }
    }
    h3 {
      @include meta-label;
      font-family: var(--font-body);
      margin: 0;

      @include up($bp-md) {
        line-height: 2.125rem;
      }
    }
    ul {
      @include list-reset;
      display: flex;
      flex-wrap: wrap;
      gap: var(--sp-2);
    }
    .deep {
      font-size: var(--fs-2xs);
      opacity: 0.75;
      text-transform: uppercase;
      letter-spacing: var(--tracking-wide);
    }
  `,
})
export class MuscleList {
  private readonly muscles = inject(MuscleStore);

  readonly selected = input<MuscleId | null>(null);
  readonly muscleSelect = output<MuscleId>();

  protected readonly groups = toOptions(MUSCLE_REGION_LABELS).map(({ value, label }) => ({
    label,
    muscles: this.muscles.all.filter((muscle) => muscle.region === value),
  }));
}
