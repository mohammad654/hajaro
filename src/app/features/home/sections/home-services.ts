import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SERVICE_PHOTOS } from '../../../core/data/photos.data';
import { ServiceCatalogStore } from '../../../core/data-access/service-catalog.store';
import { LocalePathPipe } from '../../../core/i18n/current-locale';
import { Icon } from '../../../shared/ui/icon/icon';
import { MediaFrame } from '../../../shared/ui/media-frame';
import { Section } from '../../../shared/ui/section';
import { SectionHeading } from '../../../shared/ui/section-heading';

@Component({
  selector: 'app-home-services',
  imports: [LocalePathPipe, RouterLink, Icon, MediaFrame, Section, SectionHeading],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section app-section alt aria-labelledby="services-title">
      <app-section-heading
        i18n-eyebrow
        eyebrow="Coaching"
        i18n-title
        title="Coaching around your goal"
        headingId="services-title"
      >
        <p i18n>
          From your first months in the gym to your first show: you get a plan written for you, and
          someone who checks in every week.
        </p>
      </app-section-heading>
      <div class="grid grid--4 reveal-group">
        @for (item of cards(); track item.service.id) {
          <article class="card card--interactive service">
            <app-media-frame
              class="service__media"
              [class.service__media--photo]="!!item.photo"
              [src]="item.photo?.src"
              [alt]="item.photo?.alt ?? ''"
              [position]="item.photo?.position ?? 'center'"
              ratio="4 / 3"
              sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw"
            />
            <span class="icon-tile"><app-icon [name]="item.service.icon" [size]="24" /></span>
            <h3 class="card__title">
              <a class="card__link" [routerLink]="['/services', item.service.slug] | localePath">{{
                item.service.name
              }}</a>
            </h3>
            <p class="text-muted text-small">{{ item.service.shortDescription }}</p>
          </article>
        }
      </div>
      <div class="section-foot">
        <a [routerLink]="'/services' | localePath" class="btn" i18n>All services</a>
      </div>
    </section>
  `,
  styles: `
    .service {
      display: flex;
      flex-direction: column;
      gap: var(--sp-4);
    }
    /* The source photos differ in colour; one treatment keeps the cards consistent. */
    .service__media--photo {
      filter: grayscale(1) contrast(1.05);
    }
    .card__title,
    p {
      margin: 0;
    }
  `,
})
export class HomeServices {
  private readonly services = inject(ServiceCatalogStore);
  protected readonly cards = computed(() =>
    this.services.featured().map((service) => ({ service, photo: SERVICE_PHOTOS[service.slug] })),
  );
}
