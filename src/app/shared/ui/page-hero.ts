import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Backdrop } from './backdrop';
import { Breadcrumbs, Crumb } from './breadcrumbs';

/**
 * Standard header for inner pages: breadcrumbs, the page's single H1 and a lead paragraph,
 * optionally over a darkened photo (`imageSrc`). Projected content (buttons, facts, tags) sits
 * below the lead. Set `eyebrow` only when it adds a fact (level, delivery, muscle): the breadcrumb
 * already names the page.
 */
@Component({
  selector: 'app-page-hero',
  imports: [Backdrop, Breadcrumbs],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="page-hero" [class.page-hero--photo]="!!imageSrc()">
      @if (imageSrc(); as src) {
        <app-backdrop [src]="src" [position]="imagePosition()" priority />
      }
      <div class="container page-hero__inner reveal">
        @if (breadcrumbs().length) {
          <app-breadcrumbs [items]="breadcrumbs()" />
        }
        @if (eyebrow()) {
          <p class="eyebrow">{{ eyebrow() }}</p>
        }
        <h1>{{ heading() }}</h1>
        @if (lead()) {
          <p class="lead">{{ lead() }}</p>
        }
        <div class="page-hero__extra"><ng-content /></div>
      </div>
    </header>
  `,
  styles: `
    @use 'mixins' as *;

    .page-hero {
      position: relative;
      padding: calc(var(--sp-8) + var(--sp-4)) 0 var(--sp-8);
      background:
        radial-gradient(60% 120% at 85% 0%, var(--c-accent-glow), transparent 60%),
        linear-gradient(180deg, var(--c-bg-elevated), var(--c-bg));
      border-bottom: var(--border);
      overflow: hidden;
    }
    .page-hero::after {
      content: '';
      position: absolute;
      inset: auto 0 0;
      z-index: 1;
      height: var(--bw);
      background: linear-gradient(90deg, transparent, var(--c-accent-line), transparent);
    }
    h1 {
      max-width: 22ch;
    }
    .lead {
      margin-bottom: 0;
    }
    /* Buttons, facts or tags passed in by the page. */
    .page-hero__extra {
      margin-top: var(--sp-6);
    }
    .page-hero__extra:empty {
      display: none;
    }

    /* Photo behind the text. On phones and tablets the backdrop's scrim is at least --c-scrim,
       so small muted text (breadcrumbs, eyebrow) keeps AA contrast over any photo. */
    .page-hero--photo {
      display: grid;
      align-items: center;
      min-height: clamp(22.5rem, 52vh, 33.75rem);
    }
    .page-hero--photo .page-hero__inner {
      position: relative;
    }
    .page-hero--photo .lead {
      color: var(--c-text);
    }

    /* Solid behind the text on the left, lighter towards the right. */
    @include up($bp-lg) {
      app-backdrop {
        --backdrop-scrim:
          linear-gradient(
            90deg,
            var(--c-bg) 0%,
            var(--c-scrim-strong) 38%,
            var(--c-scrim-soft) 100%
          ),
          linear-gradient(0deg, var(--c-bg), transparent 35%);
      }
    }
  `,
})
export class PageHero {
  readonly heading = input.required<string>();
  readonly eyebrow = input('');
  readonly lead = input('');
  readonly breadcrumbs = input<readonly Crumb[]>([]);
  /** Optional photo, shown darkened behind the text. */
  readonly imageSrc = input('');
  readonly imagePosition = input('center');
}
