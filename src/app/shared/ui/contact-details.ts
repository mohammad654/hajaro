import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';
import { SITE_CONFIG } from '../../core/config/site.config';
import { whatsappHref } from '../../core/contact/whatsapp';
import { Icon } from './icon/icon';

/** Email, phone, WhatsApp and service area, as one list (footer and contact page). */
@Component({
  selector: 'app-contact-details',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="contact">
      @if (contact.email) {
        <li>
          <app-icon name="mail" [size]="18" />
          <a [href]="'mailto:' + contact.email">{{ contact.email }}</a>
        </li>
      }
      @if (contact.phone) {
        <li>
          <app-icon name="phone" [size]="18" />
          <a [href]="phoneHref">{{ contact.phone }}</a>
        </li>
      }
      <li>
        <app-icon name="whatsapp" [size]="18" />
        <a [href]="whatsapp" target="_blank" rel="noopener noreferrer" i18n>
          Chat on WhatsApp<span class="visually-hidden"> (opens in a new tab)</span>
        </a>
      </li>
      <li><app-icon name="map-pin" [size]="18" /> {{ contact.serviceArea }}</li>
      @if (showResponseTime()) {
        <li><app-icon name="clock" [size]="18" /> {{ contact.responseTime }}</li>
      }
    </ul>
  `,
  styles: `
    @use 'mixins' as *;

    :host {
      display: block;
    }
    .contact {
      @include list-reset;
      display: grid;
      gap: var(--sp-2);
      font-size: var(--fs-sm);
      color: var(--c-text-muted);
    }
    li {
      display: flex;
      align-items: center;
      gap: var(--sp-2);
    }
    app-icon {
      color: var(--c-accent);
    }
    a {
      color: var(--c-text-muted);
      text-decoration: none;

      @include touch-link;
    }
    a:hover {
      color: var(--c-accent);
    }
  `,
})
export class ContactDetails {
  /** Adds the promised reply time (contact page). */
  readonly showResponseTime = input(false, { transform: booleanAttribute });
  protected readonly contact = SITE_CONFIG.contact;
  /** tel: links take the number without the spaces shown on the page. */
  protected readonly phoneHref = `tel:${SITE_CONFIG.contact.phone.replace(/\s/g, '')}`;
  protected readonly whatsapp = whatsappHref();
}
