import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

/**
 * A section's eyebrow, H2 and optional intro (projected). `headingId` names the H2 so the section
 * can point to it with aria-labelledby.
 */
@Component({
  selector: 'app-section-heading',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'section-head', '[class.section-head--center]': 'center()' },
  template: `
    @if (eyebrow()) {
      <p class="eyebrow">{{ eyebrow() }}</p>
    }
    <h2 [id]="headingId()">{{ title() }}</h2>
    <ng-content />
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class SectionHeading {
  readonly title = input.required<string>();
  readonly headingId = input.required<string>();
  readonly eyebrow = input('');
  readonly center = input(false, { transform: booleanAttribute });
}
