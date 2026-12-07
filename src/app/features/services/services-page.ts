import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GENERAL_FAQS } from '../../core/data/faqs.data';
import { ServiceCatalogStore } from '../../core/data-access/service-catalog.store';
import { LocalePathPipe } from '../../core/i18n/current-locale';
import { CoachingService, SERVICE_DELIVERY_LABELS } from '../../core/models';
import { applyPageSeo } from '../../core/seo/page-seo';
import { CtaSection } from '../../shared/ui/cta-section';
import { FaqList } from '../../shared/ui/faq-list';
import { Icon } from '../../shared/ui/icon/icon';
import { PageHero } from '../../shared/ui/page-hero';
import { Section } from '../../shared/ui/section';
import { SectionHeading } from '../../shared/ui/section-heading';
import { SERVICE_FIT_GUIDE } from './services.content';

@Component({
  selector: 'app-services-page',
  imports: [
    LocalePathPipe,
    RouterLink,
    PageHero,
    Icon,
    FaqList,
    CtaSection,
    Section,
    SectionHeading,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-hero
      i18n-eyebrow
      eyebrow="Services"
      i18n-title
      title="Personal training and coaching"
      i18n-lead
      lead="In-person training, online coaching, contest prep and food guidance. Pick what fits your goal, or ask me and we'll work it out together."
      [breadcrumbs]="breadcrumbs"
      imageSrc="images/home/louisbauer-sports-1882719_1920.jpg"
      imageBackground
      imagePosition="center 60%"
    />

    <section app-section i18n-aria-label aria-label="All services">
      <div class="grid grid--3 reveal-group">
        @for (service of services.all(); track service.id) {
          <article class="card card--interactive service">
            <div class="service__top">
              <span class="icon-tile"><app-icon [name]="service.icon" [size]="24" /></span>
              <span class="badge">{{ deliveryLabels[service.delivery] }}</span>
            </div>
            <h2 class="card__title">
              <a class="card__link" [routerLink]="['/services', service.slug] | localePath">{{
                service.name
              }}</a>
            </h2>
            <p class="text-muted">{{ service.shortDescription }}</p>
            <span class="link-arrow" aria-hidden="true" i18n>Read more</span>
          </article>
        }
      </div>
    </section>

    @defer (hydrate on viewport) {
      <section app-section alt aria-labelledby="compare-title">
        <app-section-heading
          i18n-eyebrow
          eyebrow="Not sure where to start?"
          i18n-title
          title="Find what fits you"
          headingId="compare-title"
        />
        <div class="table-wrap">
          <table class="table">
            <caption class="visually-hidden" i18n>
              Which coaching service fits your goal
            </caption>
            <thead>
              <tr>
                <th scope="col" i18n>Your situation</th>
                <th scope="col" i18n>Good fit</th>
                <th scope="col" i18n>Format</th>
              </tr>
            </thead>
            <tbody>
              @for (row of guide(); track row.situation) {
                <tr>
                  <td>{{ row.situation }}</td>
                  <td>
                    <a [routerLink]="['/services', row.service.slug] | localePath">{{
                      row.service.name
                    }}</a>
                  </td>
                  <td>{{ deliveryLabels[row.service.delivery] }}</td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </section>
    }

    <section app-section narrow aria-labelledby="faq-title">
      <app-section-heading
        center
        i18n-eyebrow
        eyebrow="FAQ"
        i18n-title
        title="Frequently asked questions"
        headingId="faq-title"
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
    .service {
      display: flex;
      flex-direction: column;
      gap: var(--sp-3);
    }
    .service__top {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .card__title {
      font-size: var(--fs-xl);
      margin: 0;
    }
    p {
      flex: 1;
      margin: 0;
    }
  `,
})
export class ServicesPage {
  protected readonly services = inject(ServiceCatalogStore);
  protected readonly deliveryLabels = SERVICE_DELIVERY_LABELS;
  protected readonly faqs = GENERAL_FAQS;
  protected readonly breadcrumbs = [{ label: $localize`Services`, url: '/services' }];

  protected readonly guide = computed(() =>
    SERVICE_FIT_GUIDE.map((row) => ({
      situation: row.situation,
      service: this.services.bySlug(row.slug),
    })).filter((row): row is { situation: string; service: CoachingService } => !!row.service),
  );

  constructor() {
    applyPageSeo('services', {
      title: $localize`Personal Training & Coaching Services`,
      description: $localize`In-person training, online coaching, contest prep and nutrition guidance. See what fits your goal and how to get started.`,
    });
  }
}
