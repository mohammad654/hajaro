import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { MuscleStore } from '../../core/data-access/muscle.store';
import { AnatomyView, MuscleId } from '../../core/models';
import { AnatomyFigure } from '../../shared/anatomy/anatomy-figure';
import { Icon } from '../../shared/ui/icon/icon';

/** Interactive anatomy chart: front/back toggle and clickable muscles. MuscleList is the same choice as text. */
@Component({
  selector: 'app-anatomy-explorer',
  imports: [AnatomyFigure, Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="card stage">
      <div class="toolbar">
        <div class="toggle" role="group" i18n-aria-label aria-label="Anatomy view">
          <button
            type="button"
            class="chip"
            [attr.aria-pressed]="view() === 'front'"
            (click)="view.set('front')"
            i18n="side of the body|Toggle for the anatomy view"
          >
            Front
          </button>
          <button
            type="button"
            class="chip"
            [attr.aria-pressed]="view() === 'back'"
            (click)="view.set('back')"
            i18n="side of the body|Toggle for the anatomy view"
          >
            Back
          </button>
        </div>
        <button type="button" class="btn btn--ghost btn--sm" (click)="flip()">
          <app-icon name="rotate" [size]="16" /> <ng-container i18n>Rotate</ng-container>
        </button>
      </div>

      <app-anatomy-figure
        [view]="view()"
        [primary]="highlighted()"
        [interactive]="true"
        (muscleSelect)="muscleSelect.emit($event)"
        (muscleHover)="hovered.set($event)"
      />

      <p class="label">
        @if (labelMuscle(); as m) {
          <strong>{{ m.name }}</strong> <span>{{ m.anatomicalName }}</span>
        } @else {
          <span i18n>Tap or click a muscle to explore it</span>
        }
      </p>
    </div>
  `,
  styles: `
    @use 'mixins' as *;

    .stage {
      padding: var(--sp-4);
    }
    .toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--sp-3);
      margin-bottom: var(--sp-3);
    }
    .toggle {
      display: flex;
      gap: var(--sp-2);
    }
    app-anatomy-figure {
      max-width: 22.5rem;
      margin-inline: auto;

      /* Beside the details the card sticks, so the whole figure has to fit the window height. The
         figure is about twice as tall as it is wide. */
      @include up($bp-lg) {
        max-width: min(22.5rem, calc((100svh - 17rem) / 2));
      }
    }
    .label {
      display: grid;
      min-height: 3rem;
      margin: var(--sp-3) 0 0;
      text-align: center;
    }
    .label strong {
      font-family: var(--font-display);
      font-size: var(--fs-lg);
      text-transform: uppercase;
      color: var(--c-accent);
    }
    .label span {
      font-size: var(--fs-sm);
      color: var(--c-text-muted);
    }
  `,
})
export class AnatomyExplorer {
  private readonly muscles = inject(MuscleStore);

  readonly selected = input<MuscleId | null>(null);
  readonly view = model<AnatomyView>('front');
  readonly muscleSelect = output<MuscleId>();

  protected readonly hovered = signal<MuscleId | null>(null);
  protected readonly highlighted = computed<readonly MuscleId[]>(() => {
    const id = this.selected();
    return id ? [id] : [];
  });
  protected readonly labelMuscle = computed(() =>
    this.muscles.get(this.hovered() ?? this.selected()),
  );

  protected flip(): void {
    this.view.update((v) => (v === 'front' ? 'back' : 'front'));
  }
}
