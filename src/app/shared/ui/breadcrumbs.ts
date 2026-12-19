import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo/seo.service';
import { breadcrumbSchema } from '../../core/seo/schema.builders';
import { LocalePathPipe } from '../../core/i18n/current-locale';

export interface Crumb {
  readonly label: string;
  readonly url: string;
}

/** Visible breadcrumb trail that also publishes matching BreadcrumbList structured data. */
@Component({
  selector: 'app-breadcrumbs',
  imports: [LocalePathPipe, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav i18n-aria-label aria-label="Breadcrumb">
      <ol>
        @for (crumb of trail(); track crumb.url; let last = $last) {
          <li>
            @if (last) {
              <span aria-current="page">{{ crumb.label }}</span>
            } @else {
              <a [routerLink]="crumb.url | localePath">{{ crumb.label }}</a>
            }
          </li>
        }
      </ol>
    </nav>
  `,
  styles: `
    @use 'mixins' as *;

    ol {
      @include list-reset;
      display: flex;
      align-items: center;
      gap: var(--sp-2);
      margin-bottom: var(--sp-5);
      font-size: var(--fs-xs);
      letter-spacing: var(--tracking);
      text-transform: uppercase;
      color: var(--c-text-subtle);
    }
    li {
      white-space: nowrap;
    }
    li:not(:last-child)::after {
      content: '/';
      margin-left: var(--sp-2);
      opacity: 0.6;
    }
    /* A long title is cut off instead of wrapping: the page heading below shows it in full. */
    li:last-child {
      overflow: hidden;
      text-overflow: ellipsis;
    }
    a {
      color: var(--c-text-muted);
      text-decoration: none;

      @include touch-link;
    }
    a:hover {
      color: var(--c-accent);
    }
    [aria-current] {
      color: var(--c-text);
    }
  `,
})
export class Breadcrumbs {
  private readonly seo = inject(SeoService);
  /** Items after "Home" — Home is prepended automatically. */
  readonly items = input.required<readonly Crumb[]>();

  protected readonly trail = computed<readonly Crumb[]>(() => [
    { label: $localize`Home`, url: '/' },
    ...this.items(),
  ]);

  constructor() {
    effect(() => {
      this.seo.setPageSchema(
        'breadcrumbs',
        breadcrumbSchema((p) => this.seo.absoluteUrl(p), this.trail()),
      );
    });
  }
}
