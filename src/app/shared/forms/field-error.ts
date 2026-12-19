import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  input,
  signal,
  OnInit,
} from '@angular/core';
import { AbstractControl } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { validationMessage } from './validation-messages';
import { Icon } from '../ui/icon/icon';

/**
 * Displays the first validation error for a control once it has been touched. The id sits on this
 * element, which is always there, so the input can point to it with `aria-describedby`.
 */
@Component({
  selector: 'app-field-error',
  imports: [Icon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[id]': 'id()' },
  template: `
    @if (message(); as text) {
      <span class="field__error" role="alert"><app-icon name="alert" [size]="14" />{{ text }}</span>
    }
  `,
})
export class FieldError implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  readonly control = input.required<AbstractControl>();
  readonly id = input.required<string>();
  readonly label = input($localize`This field`);

  protected readonly message = signal<string | null>(null);

  ngOnInit(): void {
    this.control()
      .events.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.update());
    this.update();
  }

  private update(): void {
    const control = this.control();
    this.message.set(
      control.invalid && (control.touched || control.dirty)
        ? validationMessage(control.errors, this.label())
        : null,
    );
  }
}
