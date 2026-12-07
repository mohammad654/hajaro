import { ChangeDetectionStrategy, Component } from '@angular/core';

/** Number of sun rays in the wordmark. */
const RAY_COUNT = 21;

/**
 * Hajaro wordmark: "HAJAR" followed by a gold sun with the final O as a white ring in its centre.
 * Inline SVG so the letters use the site font and the colours follow the design tokens. Decorative:
 * the surrounding link carries the accessible name. Height comes from `--logo-h` (default 2rem).
 */
@Component({
  selector: 'app-logo',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 137 36" aria-hidden="true" focusable="false">
      <!-- textLength fixes the word's width, so the sun lines up whatever font is shown. -->
      <text class="logo__word" x="0" y="28" textLength="96">HAJAR</text>
      <g class="logo__sun" transform="translate(118 18)">
        @for (ray of rays; track ray) {
          <polygon points="0,-18 2,-11.5 -2,-11.5" [attr.transform]="ray" />
        }
        <circle r="11.5" />
        <circle class="logo__ring" r="5.8" />
      </g>
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      line-height: 0;
    }
    svg {
      height: var(--logo-h, 2rem);
      width: auto;
      overflow: visible;
    }
    .logo__word {
      fill: var(--c-text);
      font-family: var(--font-body);
      font-size: 26px;
      font-weight: var(--fw-medium);
      letter-spacing: 2px;
    }
    .logo__sun {
      fill: var(--c-accent);
    }
    /* The letter O, drawn as a ring in the middle of the sun. */
    .logo__ring {
      fill: none;
      stroke: var(--c-text);
      stroke-width: 2.6;
    }
  `,
})
export class Logo {
  /** One rotate() transform per ray, evenly spaced around the sun. */
  protected readonly rays = Array.from(
    { length: RAY_COUNT },
    (_, i) => `rotate(${(i * 360) / RAY_COUNT})`,
  );
}
