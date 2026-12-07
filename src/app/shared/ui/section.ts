import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

/**
 * Page section with the site's one vertical rhythm and container width. Used as an attribute so the
 * element stays a real <section> (it carries aria-labelledby):
 * `<section app-section alt aria-labelledby="x">…</section>`.
 */
@Component({
  selector: 'section[app-section]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'section',
    '[class.section--alt]': 'alt()',
    '[class.section--tight]': 'tight()',
  },
  template: `<div class="container" [class.container--narrow]="narrow()"><ng-content /></div>`,
})
export class Section {
  /** Raised background with top and bottom borders, to separate neighbouring sections. */
  readonly alt = input(false, { transform: booleanAttribute });
  /** Less padding, for a section that directly continues the one before it. */
  readonly tight = input(false, { transform: booleanAttribute });
  /** Reading width instead of the full container. */
  readonly narrow = input(false, { transform: booleanAttribute });
}
