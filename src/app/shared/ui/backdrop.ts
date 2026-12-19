import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

/**
 * Decorative photo that fills its positioned parent, darkened by a scrim so text on top stays
 * readable. The parent sets the scrim with `--backdrop-scrim` and keeps its own content above it
 * (`position: relative`).
 */
@Component({
  selector: 'app-backdrop',
  imports: [NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
  template: `
    <img
      [ngSrc]="src()"
      alt=""
      fill
      [priority]="priority()"
      [sizes]="sizes()"
      [style.object-position]="position()"
    />
  `,
  styles: `
    :host {
      position: absolute;
      inset: 0;
      overflow: hidden;
    }
    img {
      object-fit: cover;
    }
    :host::after {
      content: '';
      position: absolute;
      inset: 0;
      background: var(
        --backdrop-scrim,
        linear-gradient(180deg, var(--c-scrim), var(--c-scrim-strong))
      );
    }
  `,
})
export class Backdrop {
  readonly src = input.required<string>();
  readonly position = input('center');
  /** Phones ask for fewer pixels than the screen has: the photo sits behind a dark scrim. */
  readonly sizes = input('(min-width: 1024px) 100vw, 60vw');
  /** Only for a page's top image (the likely largest paint). */
  readonly priority = input(false, { transform: booleanAttribute });
}
