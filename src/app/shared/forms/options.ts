import { WritableSignal } from '@angular/core';
import { Option } from '../../core/models';

/** Options for a select or a chip row, from a label record, in the record's order. */
export function toOptions<K extends string>(labels: Readonly<Record<K, string>>): Option<K>[] {
  return (Object.keys(labels) as K[]).map((value) => ({ value, label: labels[value] }));
}

/** A select that filters a list. An empty value means "any". */
export interface SelectFilter {
  readonly id: string;
  readonly label: string;
  readonly anyLabel: string;
  readonly options: readonly Option[];
  readonly value: WritableSignal<string>;
}
