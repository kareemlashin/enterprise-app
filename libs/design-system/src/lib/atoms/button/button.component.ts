import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpinnerComponent } from '../spinner';

/**
 * Design System Button Component
 *
 * A versatile button component supporting multiple variants, sizes, and states.
 * Built with Angular 21 standalone components, signal-based inputs/outputs,
 * and OnPush change detection strategy.
 *
 * @example
 * <ds-button variant="primary" size="md" (clicked)="handleClick($event)">
 *   Click me
 * </ds-button>
 *
 * @example Icon-only button
 * <ds-button variant="ghost" [iconOnly]="true" (clicked)="handleClick($event)">
 *   <ds-icon name="search"></ds-icon>
 * </ds-button>
 */
@Component({
  selector: 'ds-button',
  standalone: true,
  imports: [CommonModule, SpinnerComponent],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  /**
   * Visual variant of the button
   */
  variant = input<'primary' | 'secondary' | 'ghost' | 'danger' | 'success' | 'cta'>(
    'primary'
  );

  /**
   * Size of the button
   */
  size = input<'sm' | 'md' | 'lg'>('md');

  /**
   * Whether the button is disabled
   */
  disabled = input<boolean>(false);

  /**
   * Whether the button is in loading state
   */
  loading = input<boolean>(false);

  /**
   * Whether the button should take full width of its container
   */
  fullWidth = input<boolean>(false);

  /**
   * Native button type attribute
   */
  type = input<'button' | 'submit' | 'reset'>('button');

  /**
   * Whether this is an icon-only button (square shape)
   */
  iconOnly = input<boolean>(false);

  /**
   * Event emitted when button is clicked
   */
  clicked = output<MouseEvent>();

  /**
   * Computed signal for generating BEM CSS classes
   */
  cssClasses = computed(() => {
    const classes = ['ds-button'];

    // Add variant modifier
    classes.push(`ds-button--${this.variant()}`);

    // Add size modifier
    classes.push(`ds-button--${this.size()}`);

    // Add state modifiers
    if (this.disabled() || this.loading()) {
      classes.push('ds-button--disabled');
    }

    if (this.loading()) {
      classes.push('ds-button--loading');
    }

    if (this.fullWidth()) {
      classes.push('ds-button--full-width');
    }

    if (this.iconOnly()) {
      classes.push('ds-button--icon-only');
    }

    return classes.join(' ');
  });

  /**
   * Whether the button is truly disabled (disabled or loading)
   */
  isDisabled = computed(() => this.disabled() || this.loading());

  /**
   * Handle button click events
   */
  handleClick(event: MouseEvent): void {
    if (!this.isDisabled()) {
      this.clicked.emit(event);
    }
  }
}
