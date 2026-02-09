import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Design System Toggle Component
 *
 * A custom toggle switch component for boolean selections.
 * Built with Angular 21 standalone components, signal-based inputs/outputs,
 * and OnPush change detection strategy.
 *
 * @example
 * <ds-toggle
 *   [checked]="isEnabled()"
 *   label="Enable notifications"
 *   (checkedChange)="onToggleChange($event)"
 * ></ds-toggle>
 *
 * @example Small toggle with left label
 * <ds-toggle
 *   [checked]="darkMode()"
 *   label="Dark Mode"
 *   size="sm"
 *   labelPosition="left"
 *   (checkedChange)="onDarkModeChange($event)"
 * ></ds-toggle>
 */
@Component({
  selector: 'ds-toggle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toggle.component.html',
  styleUrl: './toggle.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToggleComponent {
  /**
   * Whether the toggle is checked
   */
  checked = input<boolean>(false);

  /**
   * Whether the toggle is disabled
   */
  disabled = input<boolean>(false);

  /**
   * Size of the toggle
   */
  size = input<'sm' | 'md'>('md');

  /**
   * Label text for the toggle
   */
  label = input<string>('');

  /**
   * Position of the label relative to the toggle
   */
  labelPosition = input<'left' | 'right'>('right');

  /**
   * Event emitted when toggle state changes
   */
  checkedChange = output<boolean>();

  /**
   * Computed signal for generating BEM CSS classes for the container
   */
  cssClasses = computed(() => {
    const classes = ['ds-toggle'];

    // Add size modifier
    classes.push(`ds-toggle--${this.size()}`);

    // Add label position modifier
    classes.push(`ds-toggle--label-${this.labelPosition()}`);

    // Add state modifiers
    if (this.disabled()) {
      classes.push('ds-toggle--disabled');
    }

    if (this.checked()) {
      classes.push('ds-toggle--checked');
    }

    return classes.join(' ');
  });

  /**
   * Computed signal for generating BEM CSS classes for the switch
   */
  switchClasses = computed(() => {
    const classes = ['ds-toggle__switch'];

    // Add size modifier
    classes.push(`ds-toggle__switch--${this.size()}`);

    // Add state modifiers
    if (this.checked()) {
      classes.push('ds-toggle__switch--checked');
    }

    if (this.disabled()) {
      classes.push('ds-toggle__switch--disabled');
    }

    return classes.join(' ');
  });

  /**
   * Computed signal for generating BEM CSS classes for the thumb
   */
  thumbClasses = computed(() => {
    const classes = ['ds-toggle__thumb'];

    // Add size modifier
    classes.push(`ds-toggle__thumb--${this.size()}`);

    // Add checked state modifier
    if (this.checked()) {
      classes.push('ds-toggle__thumb--checked');
    }

    return classes.join(' ');
  });

  /**
   * Handle toggle click events
   */
  handleToggle(): void {
    if (!this.disabled()) {
      this.checkedChange.emit(!this.checked());
    }
  }

  /**
   * Handle keyboard events for accessibility
   */
  handleKeydown(event: KeyboardEvent): void {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      this.handleToggle();
    }
  }
}
