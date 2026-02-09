import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  signal,
  effect,
  forwardRef,
  ElementRef,
  viewChild,
} from '@angular/core';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';

/**
 * Design System Input Component
 *
 * A standalone input component with signal-based inputs/outputs,
 * OnPush change detection, and full form integration.
 *
 * @example
 * ```html
 * <ds-input
 *   type="email"
 *   placeholder="Enter email"
 *   [value]="emailValue()"
 *   [error]="hasError()"
 *   size="md"
 *   (valueChange)="onEmailChange($event)"
 *   (focused)="onFocus($event)"
 *   (blurred)="onBlur($event)"
 * />
 * ```
 */
@Component({
  selector: 'ds-input',
  standalone: true,
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
  host: {
    '[class.ds-input-wrapper]': 'true',
    '[class.ds-input-wrapper--disabled]': 'disabled()',
    '[class.ds-input-wrapper--error]': 'error()',
    '[class.ds-input-wrapper--focused]': 'isFocused()',
  },
})
export class InputComponent implements ControlValueAccessor {
  // Input signals
  readonly type = input<'text' | 'password' | 'email' | 'number' | 'search' | 'tel' | 'url'>('text');
  readonly placeholder = input<string>('');
  readonly value = input<string>('');
  readonly disabled = input<boolean>(false);
  readonly readonly = input<boolean>(false);
  readonly error = input<boolean>(false);
  readonly size = input<'sm' | 'md' | 'lg'>('md');

  // Output signals
  readonly valueChange = output<string>();
  readonly focused = output<FocusEvent>();
  readonly blurred = output<FocusEvent>();

  // Internal state
  readonly isFocused = signal<boolean>(false);
  readonly internalValue = signal<string>('');

  // ViewChild reference to native input
  readonly inputElement = viewChild<ElementRef<HTMLInputElement>>('inputEl');

  // ControlValueAccessor implementation
  private onTouched: () => void = () => {};
  private onChange: (value: string) => void = () => {};

  constructor() {
    // Sync external value input with internal value
    effect(() => {
      const externalValue = this.value();
      if (externalValue !== this.internalValue()) {
        this.internalValue.set(externalValue);
      }
    });
  }

  /**
   * Handles input event from native input element
   */
  onInputChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    const newValue = target.value;

    this.internalValue.set(newValue);
    this.valueChange.emit(newValue);
    this.onChange(newValue);
  }

  /**
   * Handles focus event
   */
  onFocus(event: FocusEvent): void {
    this.isFocused.set(true);
    this.focused.emit(event);
  }

  /**
   * Handles blur event
   */
  onBlur(event: FocusEvent): void {
    this.isFocused.set(false);
    this.blurred.emit(event);
    this.onTouched();
  }

  /**
   * ControlValueAccessor: Write value to the component
   */
  writeValue(value: string): void {
    this.internalValue.set(value ?? '');
  }

  /**
   * ControlValueAccessor: Register change callback
   */
  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  /**
   * ControlValueAccessor: Register touched callback
   */
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  /**
   * ControlValueAccessor: Set disabled state
   */
  setDisabledState(isDisabled: boolean): void {
    // Disabled state is handled via input signal
  }

  /**
   * Focus the input programmatically
   */
  focus(): void {
    this.inputElement()?.nativeElement.focus();
  }

  /**
   * Blur the input programmatically
   */
  blur(): void {
    this.inputElement()?.nativeElement.blur();
  }
}
