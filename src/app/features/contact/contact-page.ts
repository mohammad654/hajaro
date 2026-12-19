import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { ContactGateway } from '../../core/contact/contact-gateway';
import { COACHING_STEPS } from '../../core/data/coaching-steps.data';
import { ClientReady } from '../../core/services/client-ready';
import { applyPageSeo } from '../../core/seo/page-seo';
import { ContactDetails } from '../../shared/ui/contact-details';
import { Icon } from '../../shared/ui/icon/icon';
import { PageHero } from '../../shared/ui/page-hero';
import { Section } from '../../shared/ui/section';
import { SocialLinks } from '../../shared/ui/social-links';
import { ContactForm } from './contact-form';

@Component({
  selector: 'app-contact-page',
  imports: [PageHero, ContactForm, ContactDetails, Icon, Section, SocialLinks],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-hero
      i18n-heading
      heading="Let's talk"
      i18n-lead
      lead="Tell me your goal and a bit about your week. I read every message myself, and the first intro is free, with no strings attached."
      [breadcrumbs]="breadcrumbs"
    />

    <section app-section>
      <div class="split split--sidebar">
        <app-contact-form
          [packageId]="ready() ? package() : undefined"
          [serviceSlug]="ready() ? service() : undefined"
          [programSlug]="ready() ? program() : undefined"
        />

        <aside class="stack sticky-aside" i18n-aria-label aria-label="Contact details">
          <div class="card">
            <h2 class="aside-title" i18n>What happens next</h2>
            <ol class="numbered-list text-small">
              @for (step of steps; track step.title) {
                <li>
                  <strong>{{ step.title }}</strong><br /><span class="text-muted">{{
                    step.description
                  }}</span>
                </li>
              }
            </ol>
          </div>
          <div class="card card--flat">
            <h2 class="aside-title" i18n>Direct contact</h2>
            <app-contact-details showResponseTime />
            <app-social-links class="socials" />
          </div>
          <p class="disclaimer secure">
            <app-icon name="shield" [size]="16" />
            @if (viaWhatsapp) {
              <ng-container i18n
                >Your message goes through WhatsApp. This website does not store it.</ng-container
              >
            } @else {
              <ng-container i18n
                >Your details are sent over a secure connection and used only to answer your
                message.</ng-container
              >
            }
          </p>
        </aside>
      </div>
    </section>
  `,
  styles: `
    .socials {
      margin-top: var(--sp-4);
    }
    .secure {
      display: flex;
      align-items: flex-start;
      gap: var(--sp-2);
    }
  `,
})
export class ContactPage {
  /** Query parameters, forwarded to the form once hydrated (the prerendered page has none). */
  readonly package = input<string | undefined>(undefined);
  readonly service = input<string | undefined>(undefined);
  readonly program = input<string | undefined>(undefined);

  protected readonly ready = inject(ClientReady).ready;
  protected readonly viaWhatsapp = inject(ContactGateway).channel === 'whatsapp';
  protected readonly steps = COACHING_STEPS;
  protected readonly breadcrumbs = [{ label: $localize`Contact`, url: '/contact' }];

  constructor() {
    applyPageSeo('contact', {
      title: $localize`Contact & Book a Free Intro`,
      description: $localize`Get in touch to plan a free intro. Tell me your goal and I'll reply within two working days.`,
    });
  }
}
