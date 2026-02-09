import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';


/**
 * Icon Atom Component
 *
 * Renders an SVG icon using sprite reference pattern.
 * Supports multiple sizes and optional color overrides.
 *
 * @example
 * ```html
 * <ds-icon name="user" size="md" />
 * <ds-icon name="settings" size="lg" color="#ff0000" />
 * ```
 */
@Component({
  selector: 'ds-icon',
  standalone: true,
  imports: [],
  templateUrl: './icon.component.html',
  styleUrl: './icon.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconComponent {
  /**
   * Icon name that corresponds to the SVG sprite ID
   */
  readonly name = input.required<string>();

  /**
   * Icon size variant
   * - xs: 12px
   * - sm: 16px
   * - md: 20px (default)
   * - lg: 24px
   * - xl: 32px
   */
  readonly size = input<'xs' | 'sm' | 'md' | 'lg' | 'xl'>('md');

  /**
   * Optional color override using CSS color value
   * If not provided, inherits currentColor
   */
  readonly color = input<string>('');

  /**
   * Computed BEM classes for the icon
   */
  protected readonly classString = computed(() => `ds-icon ds-icon--${this.size()}`);

  /**
   * Computed sprite reference href
   */
  protected readonly iconHref = computed(() => `#icon-${this.name()}`);

  /**
   * Computed inline styles for color override
   */
  protected readonly iconStyles = computed(() => {
    const color = this.color();
    return color ? { color } : {};
  });
}
