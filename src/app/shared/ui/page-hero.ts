import { ChangeDetectionStrategy, Component, booleanAttribute, computed, input } from '@angular/core';
import { Backdrop } from './backdrop';
import { Breadcrumbs, Crumb } from './breadcrumbs';
import { MediaFrame } from './media-frame';

/**
 * Standard header for inner pages: breadcrumbs, eyebrow, the page's single H1 and a lead paragraph,
 * with an optional photo beside the text (or behind it, with `imageBackground`), or a placeholder.
 * Projected content (buttons, facts, tags) sits below the lead.
 */
@Component({
  selector: 'app-page-hero',
  imports: [Backdrop, Breadcrumbs, MediaFrame],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="page-hero"
      [class.page-hero--media]="mode() === 'beside'"
      [class.page-hero--bg]="mode() === 'behind'"
    >
      @if (mode() === 'behind') {
        <app-backdrop [src]="imageSrc()" [position]="imagePosition()" priority />
      }
      <div class="container page-hero__inner">
        <div class="page-hero__text reveal">
          @if (breadcrumbs().length) {
            <app-breadcrumbs [items]="breadcrumbs()" />
          }
          @if (eyebrow()) {
            <p class="eyebrow">{{ eyebrow() }}</p>
          }
          <h1>{{ title() }}</h1>
          @if (lead()) {
            <p class="lead">{{ lead() }}</p>
          }
          <div class="page-hero__extra"><ng-content /></div>
        </div>
        @if (mode() === 'beside') {
          <app-media-frame
            [src]="imageSrc()"
            [alt]="imageAlt()"
            ratio="3 / 2"
            [position]="imagePosition()"
            [priority]="true"
            sizes="(min-width: 1024px) 45vw, 100vw"
          />
        }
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
      max-width: 18ch;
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

    /* Photo behind the text. On phones and tablets the scrim is at least --c-scrim, so small
       muted text (breadcrumbs, eyebrow) keeps AA contrast over any photo. */
    .page-hero--bg {
      display: grid;
      align-items: center;
      min-height: clamp(22.5rem, 52vh, 33.75rem);
    }
    .page-hero--bg .page-hero__inner {
      position: relative;
    }
    .page-hero--bg .lead {
      color: var(--c-text);
    }

    /* Photo beside the text. */
    .page-hero--media .page-hero__inner {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: var(--sp-6);
    }
    app-media-frame {
      max-width: 40rem;
    }

    @include up($bp-lg) {
      .page-hero--media .page-hero__inner {
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: var(--sp-7);
        align-items: center;
      }
      app-media-frame {
        max-width: none;
      }
      /* Solid behind the text on the left, lighter towards the right. */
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
  readonly title = input.required<string>();
  readonly eyebrow = input('');
  readonly lead = input('');
  readonly breadcrumbs = input<readonly Crumb[]>([]);
  readonly imageSrc = input('');
  readonly imageAlt = input('');
  readonly imagePosition = input('center');
  readonly imagePlaceholder = input(false, { transform: booleanAttribute });
  /** Show the photo as a darkened background behind the text instead of beside it. */
  readonly imageBackground = input(false, { transform: booleanAttribute });

  /** Where the image goes: behind the text, beside it (photo or placeholder), or nowhere. */
  protected readonly mode = computed<'behind' | 'beside' | 'none'>(() => {
    if (this.imageBackground() && this.imageSrc()) return 'behind';
    if (!this.imageBackground() && (this.imageSrc() || this.imagePlaceholder())) return 'beside';
    return 'none';
  });
}
