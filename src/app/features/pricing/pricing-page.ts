import { ChangeDetectionStrategy, Component, computed, effect, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PackageStore } from '../../core/data-access/package.store';
import { GENERAL_FAQS } from '../../core/data/faqs.data';
import { BILLING_PERIOD_LABELS, CoachingPackage } from '../../core/models';
import { applyPageSeo } from '../../core/seo/page-seo';
import { offerCatalogSchema } from '../../core/seo/schema.builders';
import { SeoService } from '../../core/seo/seo.service';
import { PackageCard } from '../../shared/cards/package-card';
import { CtaSection } from '../../shared/ui/cta-section';
import { FaqList } from '../../shared/ui/faq-list';
import { PageHero } from '../../shared/ui/page-hero';
import { Section } from '../../shared/ui/section';
import { SectionHeading } from '../../shared/ui/section-heading';
import { LocalePathPipe } from '../../core/i18n/current-locale';

/** One row of cards on desktop, filled by `order`. Any further package gets a slim row below. */
const MAX_PACKAGES = 4;

type ComparisonKey = keyof Pick<
  CoachingPackage,
  'duration' | 'trainingPlan' | 'nutrition' | 'checkIns' | 'communication' | 'support'
>;

@Component({
  selector: 'app-pricing-page',
  imports: [
    LocalePathPipe,
    RouterLink,
    CurrencyPipe,
    PageHero,
    PackageCard,
    FaqList,
    CtaSection,
    Section,
    SectionHeading,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-hero
      i18n-heading
      heading="Coaching packages and prices"
      i18n-lead
      lead="Prices are clear from the start. Pick a package, or ask me which one fits. Every package includes a plan written for you and access to the client dashboard."
      [breadcrumbs]="breadcrumbs"
      imageSrc="images/home/barbell-plate-rubber-floor-large.webp"
      imagePosition="center 45%"
    />

    <section app-section aria-labelledby="packages-title">
      <h2 id="packages-title" class="visually-hidden" i18n>Packages</h2>
      <div class="packages reveal-group">
        @for (pkg of shown(); track pkg.id) {
          <app-package-card [pkg]="pkg" />
        }
      </div>
      @for (pkg of more(); track pkg.id) {
        <article class="card more-package" [attr.aria-labelledby]="'more-' + pkg.id">
          <div>
            <h3 class="more-package__name" [id]="'more-' + pkg.id">{{ pkg.name }}</h3>
            <p class="text-muted">{{ pkg.tagline }}</p>
          </div>
          <p class="price">
            {{ pkg.price | currency: pkg.currency : 'symbol' : '1.0-0' }}
            <small>{{ periodLabels[pkg.billingPeriod] }}</small>
          </p>
          <a
            class="btn"
            [routerLink]="'/contact' | localePath"
            [queryParams]="{ package: pkg.id }"
            >{{ pkg.ctaLabel }}</a
          >
        </article>
      }
    </section>

    @defer (hydrate on viewport) {
      <section app-section alt aria-labelledby="compare-title">
        <app-section-heading i18n-heading heading="Compare packages" headingId="compare-title" />
        <div class="table-wrap">
          <table class="table compare">
            <caption class="visually-hidden" i18n>
              Coaching packages compared
            </caption>
            <thead>
              <tr>
                <th scope="col" i18n>What's included</th>
                @for (pkg of shown(); track pkg.id) {
                  <th scope="col" [class.is-highlight]="pkg.highlighted">{{ pkg.name }}</th>
                }
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" i18n>Price</th>
                @for (pkg of shown(); track pkg.id) {
                  <td [class.is-highlight]="pkg.highlighted">
                    <strong>{{ pkg.price | currency: pkg.currency : 'symbol' : '1.0-0' }}</strong>
                    {{ periodLabels[pkg.billingPeriod] }}
                  </td>
                }
              </tr>
              @for (row of rows; track row.key) {
                <tr>
                  <th scope="row">{{ row.label }}</th>
                  @for (pkg of shown(); track pkg.id) {
                    <td [class.is-highlight]="pkg.highlighted">{{ pkg[row.key] }}</td>
                  }
                </tr>
              }
              <tr>
                <th scope="row"><span class="visually-hidden" i18n>Choose a package</span></th>
                @for (pkg of shown(); track pkg.id) {
                  <td [class.is-highlight]="pkg.highlighted">
                    <a
                      class="btn btn--sm"
                      [class.btn--primary]="pkg.highlighted"
                      [routerLink]="'/contact' | localePath"
                      [queryParams]="{ package: pkg.id }"
                      >{{ pkg.ctaLabel }}</a
                    >
                  </td>
                }
              </tr>
            </tbody>
          </table>
        </div>
        <p class="disclaimer note" i18n>
          Prices include VAT where applicable. You can also buy single training programs in the
          <a [routerLink]="'/programs' | localePath">program overview</a>. Not sure which package
          fits? <a [routerLink]="'/contact' | localePath">Book a free intro</a>.
        </p>
      </section>
    }

    <section app-section narrow aria-labelledby="pricing-faq">
      <app-section-heading
        center
        i18n-heading
        heading="Questions about prices"
        headingId="pricing-faq"
      />
      @defer (hydrate on viewport) {
        <app-faq-list [items]="faqs" />
      }
    </section>

    @defer (hydrate on viewport) {
      <app-cta-section />
    }
  `,
  styles: `
    @use 'mixins' as *;

    /* Four packages: one column, then 2 × 2, then one row of four, so none is left alone. */
    .packages {
      display: grid;
      gap: var(--sp-5);
    }
    @include up($bp-md) {
      .packages {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @include up($bp-xl) {
      .packages {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }
    }
    .more-package {
      display: grid;
      gap: var(--sp-4);
      margin-top: var(--sp-5);
    }
    .more-package__name {
      font-size: var(--fs-xl);
      margin: 0 0 var(--sp-1);
    }
    .more-package p {
      margin: 0;
    }
    @include up($bp-md) {
      .more-package {
        grid-template-columns: minmax(0, 1fr) auto auto;
        align-items: center;
        gap: var(--sp-6);
      }
    }
    .compare td,
    .compare th {
      min-width: 10.625rem;
    }
    /* Keep the row labels in view while the packages scroll sideways. */
    .compare th[scope='row'],
    .compare thead th:first-child {
      position: sticky;
      left: 0;
      z-index: 1;
    }
    .compare th[scope='row'] {
      @include meta-label;
      background: var(--c-surface);
      white-space: nowrap;
    }
    @include down($bp-md) {
      .compare th[scope='row'],
      .compare thead th:first-child {
        min-width: 7.25rem;
        max-width: 7.25rem;
        white-space: normal;
      }
    }
    .compare .is-highlight {
      background: var(--c-accent-soft);
    }
    .compare thead .is-highlight {
      color: var(--c-accent);
    }
    .note {
      margin-top: var(--sp-5);
    }
  `,
})
export class PricingPage {
  private readonly packages = inject(PackageStore);
  protected readonly shown = computed(() => this.packages.active().slice(0, MAX_PACKAGES));
  protected readonly more = computed(() => this.packages.active().slice(MAX_PACKAGES));
  protected readonly faqs = GENERAL_FAQS.filter((f) =>
    ['faq-cancel', 'faq-online', 'faq-nutrition', 'faq-results'].includes(f.id),
  );
  protected readonly periodLabels = BILLING_PERIOD_LABELS;
  protected readonly breadcrumbs = [{ label: $localize`Pricing`, url: '/pricing' }];
  protected readonly rows: readonly { key: ComparisonKey; label: string }[] = [
    { key: 'duration', label: $localize`Duration` },
    { key: 'trainingPlan', label: $localize`Training plan` },
    { key: 'nutrition', label: $localize`Nutrition guidance` },
    { key: 'checkIns', label: $localize`Check-ins` },
    { key: 'communication', label: $localize`Contact with me` },
    { key: 'support', label: $localize`Support level` },
  ];

  constructor() {
    const seo = inject(SeoService);
    applyPageSeo('pricing', {
      title: $localize`Pricing & Packages`,
      description: $localize`Clear prices for personal training and online coaching. See the packages, what is included and how to book.`,
    });
    effect(() =>
      seo.setPageSchema(
        'offers',
        offerCatalogSchema((p) => seo.absoluteUrl(p), this.packages.active()),
      ),
    );
  }
}
