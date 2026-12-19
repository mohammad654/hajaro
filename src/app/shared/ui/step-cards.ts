import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { ProcessStep } from '../../core/models';

/** A sequence of steps as numbered cards (01, 02, …). The numbers come from a CSS counter. */
@Component({
  selector: 'app-step-cards',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ol class="grid grid--4">
      @for (step of steps(); track step.title) {
        <li class="card step">
          <h3 class="card__title">{{ step.title }}</h3>
          <p class="text-muted text-small">{{ step.description }}</p>
        </li>
      }
    </ol>
  `,
  styles: `
    @use 'mixins' as *;

    :host {
      display: block;
    }
    ol {
      @include list-reset;
      counter-reset: step;
    }
    /* Slightly see-through, so a section photo shows behind the cards. */
    .step {
      counter-increment: step;
      background: color-mix(in srgb, var(--c-surface) 82%, transparent);
    }
    .step::before {
      content: counter(step, decimal-leading-zero);
      display: block;
      margin-bottom: var(--sp-4);
      font-family: var(--font-display);
      font-size: var(--fs-3xl);
      font-weight: var(--fw-black);
      line-height: var(--lh-none);
      color: transparent;
      -webkit-text-stroke: var(--bw-outline) var(--c-accent);
    }
  `,
})
export class StepCards {
  readonly steps = input.required<readonly ProcessStep[]>();
}
