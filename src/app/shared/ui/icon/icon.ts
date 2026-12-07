import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { FILLED_ICONS, ICONS } from './icons';

const STROKE_PATHS: Readonly<Record<string, readonly string[]>> = ICONS;
const FILLED_PATHS: Readonly<Record<string, readonly string[]>> = FILLED_ICONS;

@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      [attr.width]="size()"
      [attr.height]="size()"
      viewBox="0 0 24 24"
      [attr.fill]="filled() ? 'currentColor' : 'none'"
      [attr.stroke]="filled() ? 'none' : 'currentColor'"
      stroke-width="1.75"
      stroke-linecap="round"
      stroke-linejoin="round"
      [attr.aria-hidden]="label() ? null : 'true'"
      [attr.role]="label() ? 'img' : null"
      [attr.aria-label]="label() || null"
      focusable="false"
    >
      @for (d of paths(); track $index) {
        <path [attr.d]="d" />
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      flex-shrink: 0;
      line-height: 0;
    }
  `,
})
export class Icon {
  /** An IconName; any string is accepted so data-driven names work. Unknown names render nothing. */
  readonly name = input.required<string>();
  readonly size = input<number>(20);
  /** Provide a label only when the icon conveys meaning on its own. */
  readonly label = input<string>('');

  protected readonly filled = computed(() => Object.hasOwn(FILLED_PATHS, this.name()));
  protected readonly paths = computed<readonly string[]>(
    () => STROKE_PATHS[this.name()] ?? FILLED_PATHS[this.name()] ?? [],
  );
}
