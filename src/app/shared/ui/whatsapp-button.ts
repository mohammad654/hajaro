import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE_CONFIG } from '../../core/config/site.config';
import { Icon } from './icon/icon';

/**
 * Click-to-chat link (https://wa.me/<digits>?text=…).
 * Until `SITE_CONFIG.contact.whatsapp.number` is set, the link has no number, so WhatsApp asks
 * the visitor to pick a contact instead of opening a chat with the coach.
 */
export function whatsappHref(message: string = SITE_CONFIG.contact.whatsapp.message): string {
  const digits = SITE_CONFIG.contact.whatsapp.number.replace(/\D/g, '');
  const query = message ? '?text=' + encodeURIComponent(message) : '';
  return `https://wa.me/${digits}${query}`;
}

/** Floating "Chat on WhatsApp" button, fixed to the bottom-right of public pages. */
@Component({
  selector: 'app-whatsapp-button',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      class="wa"
      [href]="href"
      target="_blank"
      rel="noopener noreferrer"
      i18n-aria-label
      aria-label="Chat on WhatsApp (opens in a new tab)"
    >
      <app-icon name="whatsapp" [size]="26" />
      <span class="wa__label" i18n>Chat on WhatsApp</span>
    </a>
  `,
  styles: `
    @use 'mixins' as *;

    .wa {
      position: fixed;
      right: calc(var(--float-edge) + env(safe-area-inset-right, 0px));
      bottom: calc(var(--float-edge) + env(safe-area-inset-bottom, 0px));
      /* Below the sticky header so the mobile menu covers it, and below the consent banner. */
      z-index: var(--z-float);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--sp-2);
      width: var(--fab);
      height: var(--fab);
      border-radius: var(--radius-pill);
      background: var(--c-whatsapp);
      /* Dark text on WhatsApp green: 10:1 contrast (white is only 2:1). */
      color: var(--c-on-whatsapp);
      box-shadow: var(--shadow);
      text-decoration: none;
      font-weight: var(--fw-semibold);
      font-size: var(--fs-sm);
      transition:
        transform var(--dur) var(--ease),
        background-color var(--dur) var(--ease);
    }
    .wa:hover {
      background: var(--c-whatsapp-strong);
      transform: translateY(-2px);
      color: var(--c-on-whatsapp);
    }
    .wa:active {
      transform: translateY(0);
    }
    .wa:focus-visible {
      @include focus-ring;
    }
    .wa__label {
      display: none;
    }
    @include up($bp-md) {
      .wa {
        width: auto;
        padding: 0 var(--sp-5) 0 var(--sp-4);
      }
      .wa__label {
        display: inline;
      }
    }
    :host-context(body.is-scroll-locked) .wa {
      display: none;
    }
    @media print {
      .wa {
        display: none;
      }
    }
  `,
})
export class WhatsappButton {
  protected readonly href = whatsappHref();
}
