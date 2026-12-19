import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

/**
 * A section's H2 with an optional eyebrow and intro (projected). `headingId` names the H2 so the
 * section can point to it with aria-labelledby. The input is called `heading` because a `title`
 * attribute would stay on the element and show up as a browser tooltip.
 */
@Component({
  selector: 'app-section-heading',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'section-head', '[class.section-head--center]': 'center()' },
  template: `
    @if (eyebrow()) {
      <p class="eyebrow">{{ eyebrow() }}</p>
    }
    <h2 [id]="headingId()">{{ heading() }}</h2>
    <ng-content />
  `,
  styles: `
    :host {
      display: block;
    }
  `,
})
export class SectionHeading {
  readonly heading = input.required<string>();
  readonly headingId = input.required<string>();
  readonly eyebrow = input('');
  readonly center = input(false, { transform: booleanAttribute });
}
