import { ChangeDetectionStrategy, Component } from '@angular/core';
import { whatsappHref } from '../../core/contact/whatsapp';
import { Icon } from './icon/icon';

/** Floating WhatsApp button, fixed to the bottom-right of public pages. */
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
      display: grid;
      place-items: center;
      width: var(--fab);
      height: var(--fab);
      border-radius: var(--radius-round);
      background: var(--c-whatsapp);
      /* Dark text on WhatsApp green: 10:1 contrast (white is only 2:1). */
      color: var(--c-on-whatsapp);
      box-shadow: var(--shadow);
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
