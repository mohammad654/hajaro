import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { BILLING_PERIOD_LABELS, CoachingPackage } from '../../core/models';
import { LocalePathPipe } from '../../core/i18n/current-locale';

@Component({
  selector: 'app-package-card',
  imports: [LocalePathPipe, CurrencyPipe, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article
      class="card package"
      [class.card--featured]="pkg().highlighted"
      [attr.aria-labelledby]="'pkg-' + pkg().id"
    >
      @if (pkg().highlighted) {
        <span class="package__flag" i18n>Recommended</span>
      }
      <h3 class="package__name" [id]="'pkg-' + pkg().id">{{ pkg().name }}</h3>
      <p class="text-muted text-small">{{ pkg().tagline }}</p>
      <p class="price package__price">
        {{ pkg().price | currency: pkg().currency : 'symbol' : '1.0-0' }}
        <small>{{ periodLabel() }}</small>
      </p>
      <p class="package__duration">{{ pkg().duration }}</p>

      <ul class="check-list package__features">
        @for (feature of pkg().features; track feature) {
          <li>{{ feature }}</li>
        }
      </ul>
      <a
        class="btn btn--block"
        [class.btn--primary]="pkg().highlighted"
        [routerLink]="'/contact' | localePath"
        [queryParams]="{ package: pkg().id }"
      >
        {{ pkg().ctaLabel }}
      </a>
    </article>
  `,
  styles: `
    .package {
      display: flex;
      flex-direction: column;
      gap: var(--sp-3);
      height: 100%;
    }
    .package__flag {
      position: absolute;
      top: 0;
      right: var(--sp-5);
      transform: translateY(-50%);
      padding: var(--sp-1) var(--sp-3);
      border-radius: var(--radius-pill);
      background: var(--c-accent);
      color: var(--c-on-accent);
      font-size: var(--fs-xs);
      font-weight: var(--fw-bold);
      letter-spacing: var(--tracking-wide);
      text-transform: uppercase;
    }
    .package__name {
      font-size: var(--fs-xl);
      margin: 0;
    }
    p {
      margin: 0;
    }
    .package__price {
      margin-top: var(--sp-2);
    }
    .package__duration {
      color: var(--c-text-subtle);
      font-size: var(--fs-sm);
    }
    .package__features {
      flex: 1;
      align-content: start;
      font-size: var(--fs-sm);
      margin-bottom: var(--sp-4);
    }
  `,
})
export class PackageCard {
  readonly pkg = input.required<CoachingPackage>();
  protected readonly periodLabel = computed(() => BILLING_PERIOD_LABELS[this.pkg().billingPeriod]);
}
