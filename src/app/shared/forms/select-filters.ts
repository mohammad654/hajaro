import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { SelectFilter } from './options';

/** A row of labelled selects that filter a list (programs, exercises). */
@Component({
  selector: 'app-select-filters',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @for (filter of filters(); track filter.id) {
      <div class="field">
        <label [for]="filter.id" [class.visually-hidden]="hideLabels()">{{ filter.label }}</label>
        <select
          #select
          class="select"
          [id]="filter.id"
          [value]="filter.value()"
          (change)="filter.value.set(select.value)"
        >
          <option value="">{{ filter.anyLabel }}</option>
          @for (option of filter.options; track option.value) {
            <option [value]="option.value">{{ option.label }}</option>
          }
        </select>
      </div>
    }
  `,
  styles: `
    :host {
      display: contents;
    }
  `,
})
export class SelectFilters {
  readonly filters = input.required<readonly SelectFilter[]>();
  /** Keep labels for screen readers only, when the "All …" option already says what it filters. */
  readonly hideLabels = input(false);
}
