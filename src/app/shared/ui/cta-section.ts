import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LocalePathPipe } from '../../core/i18n/current-locale';
import { Backdrop } from './backdrop';
import { Section } from './section';

/**
 * Closing conversion block used at the end of most pages (at most once per page, hence the fixed
 * heading id: a counter would differ between the prerendered HTML and the browser).
 */
@Component({
  selector: 'app-cta-section',
  imports: [LocalePathPipe, RouterLink, Backdrop, Section],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section app-section aria-labelledby="cta-title">
      <div class="cta">
        <app-backdrop
          src="images/home/dumbbells-overhead-dark-floor.webp"
          position="center 40%"
          sizes="(min-width: 1440px) 86vw, 100vw"
        />
        <p class="eyebrow">{{ eyebrow() }}</p>
        <h2 id="cta-title">{{ title() }}</h2>
        <p class="cta__text">{{ text() }}</p>
        <div class="cluster cta__actions">
          <a class="btn btn--primary btn--lg" [routerLink]="primaryLink() | localePath">{{
            primaryLabel()
          }}</a>
          @if (secondaryLabel()) {
            <a class="btn btn--lg" [routerLink]="secondaryLink() | localePath">{{
              secondaryLabel()
            }}</a>
          }
        </div>
      </div>
    </section>
  `,
  styles: `
    .cta {
      position: relative;
      overflow: hidden;
      padding: clamp(var(--sp-6), 1rem + 5vw, 5rem);
      border-radius: var(--radius-lg);
      border: var(--bw) solid var(--c-accent-line);
      background: var(--c-surface-2);
      text-align: center;
    }
    /* Photo darkest in the middle, where the copy sits. */
    app-backdrop {
      --backdrop-scrim:
        radial-gradient(70% 140% at 100% 0%, var(--c-accent-soft), transparent 60%),
        radial-gradient(60% 80% at 50% 50%, var(--c-scrim-strong), var(--c-scrim));
    }
    .cta > :not(app-backdrop) {
      position: relative;
    }
    .eyebrow {
      justify-content: center;
    }
    h2 {
      max-width: 20ch;
      margin-inline: auto;
    }
    .cta__text {
      max-width: var(--measure-narrow);
      margin: 0 auto var(--sp-6);
      color: var(--c-text-muted);
      font-size: var(--fs-md);
    }
    .cta__actions {
      justify-content: center;
    }
  `,
})
export class CtaSection {
  readonly eyebrow = input($localize`Free intro`);
  readonly title = input($localize`Tell me what you want to achieve`);
  readonly text = input(
    $localize`We'll talk about your goal, your training history and your week. I'll tell you honestly if I can help.`,
  );
  readonly primaryLabel = input($localize`Book a free intro`);
  readonly primaryLink = input('/contact');
  readonly secondaryLabel = input($localize`See packages`);
  readonly secondaryLink = input('/pricing');
}
