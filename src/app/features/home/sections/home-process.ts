import { ChangeDetectionStrategy, Component } from '@angular/core';
import { COACHING_STEPS } from '../../../core/data/coaching-steps.data';
import { Backdrop } from '../../../shared/ui/backdrop';
import { Section } from '../../../shared/ui/section';
import { SectionHeading } from '../../../shared/ui/section-heading';

@Component({
  selector: 'app-home-process',
  imports: [Backdrop, Section, SectionHeading],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section app-section aria-labelledby="process-title">
      <app-backdrop src="images/home/louisbauer-sports-1882719_1920.jpg" position="30% 70%" />
      <app-section-heading
        center
        i18n-eyebrow
        eyebrow="How coaching works"
        i18n-title
        title="From intro to your first check-in"
        headingId="process-title"
      />
      <ol class="steps">
        @for (step of steps; track step.title) {
          <li class="card step">
            <h3>{{ step.title }}</h3>
            <p class="text-muted text-small">{{ step.description }}</p>
          </li>
        }
      </ol>
    </section>
  `,
  styles: `
    @use 'mixins' as *;

    /* The photo fades into the page at the top and bottom and keeps the heading readable. The
       section's container sits above it. */
    app-backdrop {
      --backdrop-scrim: linear-gradient(
        180deg,
        var(--c-bg),
        var(--c-scrim-mid) 35%,
        var(--c-scrim-mid) 70%,
        var(--c-bg)
      );
    }
    app-section-heading,
    .steps {
      position: relative;
    }
    .steps {
      @include list-reset;
      display: grid;
      gap: var(--sp-5);
      counter-reset: step;
    }
    @include up($bp-md) {
      .steps {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @include up($bp-lg) {
      .steps {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
    }
    /* The steps are a real sequence, so they carry numbers (01–04), drawn by a CSS counter. */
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
    .step h3 {
      font-size: var(--fs-lg);
    }
    .step p {
      margin: 0;
    }
  `,
})
export class HomeProcess {
  protected readonly steps = COACHING_STEPS;
}
