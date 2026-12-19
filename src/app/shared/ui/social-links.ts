import { ChangeDetectionStrategy, Component } from '@angular/core';
import { SITE_CONFIG } from '../../core/config/site.config';
import { Icon } from './icon/icon';

/** Round icon links to the social profiles that have a URL (footer and contact page). */
@Component({
  selector: 'app-social-links',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul i18n-aria-label aria-label="Social media">
      @for (social of socials; track social.label) {
        <li>
          <a
            [href]="social.url"
            target="_blank"
            rel="noopener noreferrer"
            [attr.aria-label]="social.label"
          >
            <app-icon [name]="social.icon" />
          </a>
        </li>
      }
    </ul>
  `,
  styles: `
    @use 'mixins' as *;

    :host {
      display: block;
    }
    ul {
      @include list-reset;
      display: flex;
      flex-wrap: wrap;
      gap: var(--sp-2);
    }
    a {
      display: grid;
      place-items: center;
      width: var(--tap);
      height: var(--tap);
      border: var(--border-strong);
      border-radius: var(--radius-round);
      color: var(--c-text-muted);
      transition:
        color var(--dur-fast) var(--ease),
        border-color var(--dur-fast) var(--ease),
        transform var(--dur-fast) var(--ease);
    }
    a:hover {
      color: var(--c-accent);
      border-color: var(--c-accent);
    }
    /* Only for real pointers, so taps on touch screens don't leave it enlarged. */
    @media (hover: hover) {
      a:hover {
        transform: scale(1.1);
      }
    }
  `,
})
export class SocialLinks {
  protected readonly socials = SITE_CONFIG.social.filter((s) => s.url);
}
