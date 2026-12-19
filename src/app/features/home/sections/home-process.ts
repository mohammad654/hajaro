import { ChangeDetectionStrategy, Component } from '@angular/core';
import { COACHING_STEPS } from '../../../core/data/coaching-steps.data';
import { Backdrop } from '../../../shared/ui/backdrop';
import { Section } from '../../../shared/ui/section';
import { SectionHeading } from '../../../shared/ui/section-heading';
import { StepCards } from '../../../shared/ui/step-cards';

@Component({
  selector: 'app-home-process',
  imports: [Backdrop, Section, SectionHeading, StepCards],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section app-section aria-labelledby="process-title">
      <app-backdrop src="images/home/louisbauer-sports-1882719-large.webp" position="30% 70%" />
      <app-section-heading
        center
        i18n-eyebrow
        eyebrow="How coaching works"
        i18n-heading
        heading="From intro to your first check-in"
        headingId="process-title"
      />
      <app-step-cards [steps]="steps" />
    </section>
  `,
  styles: `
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
    app-step-cards {
      position: relative;
    }
  `,
})
export class HomeProcess {
  protected readonly steps = COACHING_STEPS;
}
