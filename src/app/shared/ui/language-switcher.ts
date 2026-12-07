import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  computed,
  inject,
  input,
} from '@angular/core';
import { PlatformLocation } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { CURRENT_LOCALE, toCanonical } from '../../core/i18n/current-locale';
import { LANGUAGE_COOKIE, LocaleCode, SITE_LOCALES } from '../../core/i18n/locales';
import { localeUrl } from '../../core/i18n/paths';

/**
 * Links to the current page in every site language, each with its flag.
 *
 * Each language is a separately compiled build served under its own URL prefix, so these are
 * plain `href` links (a full page load into the other bundle), not `routerLink`s.
 * Choosing a language stores it in a cookie; the server uses it only to send a returning visitor
 * from the bare root URL to their language (crawlers send no cookies, so they are never redirected).
 * Flags are inline SVG data URIs in CSS: no extra requests, no duplicate SVG ids when the
 * switcher is rendered twice (header + mobile menu), identical on every OS (unlike emoji flags).
 */
@Component({
  selector: 'app-language-switcher',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ul class="lang" [class.lang--block]="block()" i18n-aria-label aria-label="Language">
      @for (locale of locales; track locale.code) {
        <li>
          <a
            class="lang__link"
            [href]="hrefs()[locale.code]"
            [attr.hreflang]="locale.code"
            [attr.lang]="locale.code"
            [attr.aria-current]="locale.code === current.code ? 'true' : null"
            (click)="remember(locale.code)"
          >
            <span class="lang__flag lang__flag--{{ locale.code }}" aria-hidden="true"></span>
            @if (block()) {
              {{ locale.name }}
            } @else {
              <span aria-hidden="true">{{ locale.code.toUpperCase() }}</span>
              <span class="visually-hidden">{{ locale.name }}</span>
            }
          </a>
        </li>
      }
    </ul>
  `,
  styles: `
    .lang {
      display: inline-flex;
      gap: var(--bw-thick);
      margin: 0;
      padding: var(--bw-thick);
      list-style: none;
      border: var(--border-strong);
      border-radius: var(--radius-pill);
    }
    .lang__link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--sp-2);
      height: 2rem;
      padding: 0 var(--sp-2);
      border-radius: var(--radius-pill);
      color: var(--c-text-muted);
      font-size: var(--fs-xs);
      font-weight: var(--fw-bold);
      letter-spacing: var(--tracking);
      text-decoration: none;
      transition:
        background-color var(--dur) var(--ease),
        color var(--dur) var(--ease);
    }
    .lang__link:hover {
      color: var(--c-text);
    }
    @media (pointer: coarse) {
      .lang__link {
        height: var(--tap);
      }
    }
    .lang__link[aria-current='true'] {
      background: var(--c-surface-3);
      color: var(--c-text);
    }
    .lang__flag {
      flex-shrink: 0;
      width: 1.25rem;
      height: 0.875rem;
      border-radius: var(--radius-xs);
      background: center / cover no-repeat;
      box-shadow: 0 0 0 var(--bw) var(--c-border-strong);
      opacity: 0.75;
      transition: opacity var(--dur) var(--ease);
    }
    .lang__link:hover .lang__flag,
    .lang__link[aria-current='true'] .lang__flag {
      opacity: 1;
    }
    .lang__flag--en {
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 60 30'%3E%3CclipPath id='t'%3E%3Cpath d='M30 15h30v15zv15h-30zh-30v-15zv-15h30z'/%3E%3C/clipPath%3E%3Cpath d='M0 0v30h60V0z' fill='%23012169'/%3E%3Cpath d='M0 0l60 30m0-30L0 30' stroke='%23fff' stroke-width='6'/%3E%3Cpath d='M0 0l60 30m0-30L0 30' clip-path='url(%23t)' stroke='%23C8102E' stroke-width='4'/%3E%3Cpath d='M30 0v30M0 15h60' stroke='%23fff' stroke-width='10'/%3E%3Cpath d='M30 0v30M0 15h60' stroke='%23C8102E' stroke-width='6'/%3E%3C/svg%3E");
    }
    .lang__flag--nl {
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 9 6'%3E%3Cpath fill='%2321468B' d='M0 0h9v6H0z'/%3E%3Cpath fill='%23fff' d='M0 0h9v4H0z'/%3E%3Cpath fill='%23AE1C28' d='M0 0h9v2H0z'/%3E%3C/svg%3E");
    }
    .lang--block {
      display: flex;
      width: 100%;
    }
    .lang--block li {
      flex: 1;
    }
    .lang--block .lang__link {
      width: 100%;
      height: var(--tap);
      gap: var(--sp-2);
      font-size: var(--fs-sm);
      letter-spacing: 0;
    }
  `,
})
export class LanguageSwitcher {
  /** Full-width variant with language names (mobile menu). */
  readonly block = input(false);

  protected readonly locales = SITE_LOCALES;
  protected readonly current = CURRENT_LOCALE;
  private readonly document = inject(DOCUMENT);

  private readonly router = inject(Router);
  /**
   * Path the whole site is served under, without trailing slash: '' at a domain root, '/hajaro'
   * on GitHub Pages. Each build's <base href> is that root plus its own locale prefix
   * ('/hajaro/' for Dutch, '/hajaro/en/' for English), so strip the current prefix.
   */
  private readonly siteRoot = (() => {
    const base = (inject(PlatformLocation).getBaseHrefFromDOM() || '/').replace(/\/+$/, '');
    const prefix = this.current.prefix;
    return prefix && base.endsWith(prefix) ? base.slice(0, -prefix.length) : base;
  })();
  private readonly path = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map(() => this.routerPath()),
    ),
    { initialValue: this.routerPath() },
  );

  protected readonly hrefs = computed(() => {
    const canonical = toCanonical(this.path());
    return Object.fromEntries(
      SITE_LOCALES.map((l) => [
        l.code,
        // In development each language has its own dev server (see environment.localeOrigins).
        `${environment.localeOrigins?.[l.code] ?? this.siteRoot}${localeUrl(canonical, l)}`,
      ]),
    ) as Record<LocaleCode, string>;
  });

  /** Functional preference cookie (no tracking): one year, first party, sent only to this site. */
  protected remember(code: LocaleCode): void {
    this.document.cookie = `${LANGUAGE_COOKIE}=${code}; Path=/; Max-Age=31536000; SameSite=Lax`;
  }

  /** Router URL without query string or fragment (those can carry personal data). */
  private routerPath(): string {
    return this.router.url.split(/[?#]/)[0] || '/';
  }
}
