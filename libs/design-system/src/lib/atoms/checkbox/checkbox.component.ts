import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
  signal,
  computed,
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
 * Design System Checkbox Component
 *
 * A standalone checkbox component with signal-based inputs/outputs,
 * OnPush change detection, custom styling, and full form integration.
 *
 * @example
 * ```html
 * <ds-checkbox
 *   [checked]="isChecked()"
 *   [indeterminate]="isIndeterminate()"
 *   label="Accept terms"
 *   size="md"
 *   (checkedChange)="onCheckedChange($event)"
 * >
 *   Custom label via content projection
 * </ds-checkbox>
 * ```
 */
@Component({
  selector: 'ds-checkbox',
  standalone: true,
  templateUrl: './checkbox.component.html',
  styleUrls: ['./checkbox.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CheckboxComponent),
      multi: true,
    },
  ],
  host: {
    '[class.ds-checkbox]': 'true',
    '[class.ds-checkbox--disabled]': 'disabled()',
    '[class.ds-checkbox--checked]': 'checked()',
    '[class.ds-checkbox--indeterminate]': 'indeterminate()',
  },
})
export class CheckboxComponent implements ControlValueAccessor {
  // Input signals
  readonly checked = input<boolean>(false);
  readonly disabled = input<boolean>(false);
  readonly indeterminate = input<boolean>(false);
  readonly label = input<string>('');
  readonly size = input<'sm' | 'md'>('md');

  // Output signals
  readonly checkedChange = output<boolean>();

  // Internal state
  readonly internalChecked = signal<boolean>(false);
  readonly isFocused = signal<boolean>(false);

  // Computed state
  readonly showCheckmark = computed(() => {
    return this.internalChecked() && !this.indeterminate();
  });

  readonly showIndeterminate = computed(() => {
    return this.indeterminate();
  });

  // ViewChild reference to native checkbox input
  readonly inputElement = viewChild<ElementRef<HTMLInputElement>>('checkboxInput');

  // ControlValueAccessor implementation
  private onTouched: () => void = () => {};
  private onChange: (value: boolean) => void = () => {};

  constructor() {
    // Sync external checked input with internal state
    effect(() => {
      const externalChecked = this.checked();
      if (externalChecked !== this.internalChecked()) {
        this.internalChecked.set(externalChecked);
      }
    });

    // Update native input indeterminate property
    effect(() => {
      const inputEl = this.inputElement();
      if (inputEl) {
        inputEl.nativeElement.indeterminate = this.indeterminate();
      }
    });
  }

  /**
   * Toggle checkbox state
   */
  toggle(): void {
    if (this.disabled()) {
      return;
    }

    const newChecked = !this.internalChecked();
    this.internalChecked.set(newChecked);
    this.checkedChange.emit(newChecked);
    this.onChange(newChecked);
  }

  /**
   * Handles change event from native checkbox
   */
  onCheckboxChange(event: Event): void {
    event.stopPropagation();
    this.toggle();
  }

  /**
   * Handles focus event
   */
  onFocus(): void {
    this.isFocused.set(true);
  }

  /**
   * Handles blur event
   */
  onBlur(): void {
    this.isFocused.set(false);
    this.onTouched();
  }

  /**
   * Handles click on label wrapper
   */
  onLabelClick(event: MouseEvent): void {
    // Prevent double-firing when clicking the native input
    if ((event.target as HTMLElement).tagName === 'INPUT') {
      return;
    }

    event.preventDefault();
    this.toggle();
    this.inputElement()?.nativeElement.focus();
  }

  /**
   * ControlValueAccessor: Write value to the component
   */
  writeValue(value: boolean): void {
    this.internalChecked.set(value ?? false);
  }

  /**
   * ControlValueAccessor: Register change callback
   */
  registerOnChange(fn: (value: boolean) => void): void {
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
   * Focus the checkbox programmatically
   */
  focus(): void {
    this.inputElement()?.nativeElement.focus();
  }

  /**
   * Blur the checkbox programmatically
   */
  blur(): void {
    this.inputElement()?.nativeElement.blur();
  }
}
