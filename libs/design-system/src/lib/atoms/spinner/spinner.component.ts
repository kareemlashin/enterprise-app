import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Design System Spinner Component
 *
 * A loading spinner component with customizable size and color.
 * Uses inline SVG with CSS animations for smooth performance.
 * Built with Angular 21 standalone components, signal-based inputs,
 * and OnPush change detection strategy.
 *
 * @example
 * <ds-spinner size="md" color="primary"></ds-spinner>
 *
 * @example In a button
 * <ds-button [loading]="true">
 *   Loading... (spinner shown automatically)
 * </ds-button>
 *
 * @example Current color (inherits from parent)
 * <div style="color: red;">
 *   <ds-spinner color="current"></ds-spinner>
 * </div>
 */
@Component({
  selector: 'ds-spinner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './spinner.component.html',
  styleUrl: './spinner.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpinnerComponent {
  /**
   * Size of the spinner
   */
  size = input<'xs' | 'sm' | 'md' | 'lg'>('md');

  /**
   * Color variant of the spinner
   */
  color = input<'primary' | 'white' | 'current'>('primary');

  /**
   * Computed signal for generating BEM CSS classes
   */
  cssClasses = computed(() => {
    const classes = ['ds-spinner'];

    // Add size modifier
    classes.push(`ds-spinner--${this.size()}`);

    // Add color modifier
    classes.push(`ds-spinner--${this.color()}`);

    return classes.join(' ');
  });

  /**
   * Computed signal for SVG dimensions based on size
   */
  svgSize = computed(() => {
    const sizes = {
      xs: 14,
      sm: 16,
      md: 24,
      lg: 32,
    };
    return sizes[this.size()];
  });

  /**
   * Computed signal for stroke width based on size
   */
  strokeWidth = computed(() => {
    const widths = {
      xs: 2,
      sm: 2,
      md: 2.5,
      lg: 3,
    };
    return widths[this.size()];
  });

  /**
   * Computed circle radius (accounting for stroke width)
   */
  circleRadius = computed(() => {
    const size = this.svgSize();
    const stroke = this.strokeWidth();
    return (size - stroke) / 2;
  });

  /**
   * Computed center position for the circle
   */
  circleCenter = computed(() => this.svgSize() / 2);
}
