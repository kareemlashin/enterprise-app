import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import { NgClass } from '@angular/common';

export type TypographyVariant =
  | 'h1'
  | 'h2'
  | 'h3'
  | 'h4'
  | 'h5'
  | 'h6'
  | 'subtitle1'
  | 'subtitle2'
  | 'body1'
  | 'body2'
  | 'caption'
  | 'overline';

export type TypographyColor =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'inverse'
  | 'inherit';

export type TypographyWeight =
  | 'light'
  | 'regular'
  | 'medium'
  | 'semibold'
  | 'bold'
  | '';

export type TypographyAlign = 'left' | 'center' | 'right' | '';

/**
 * Typography Atom Component
 *
 * Renders text content with consistent typography styles.
 * Supports multiple variants, colors, weights, alignment, and truncation.
 *
 * @example
 * ```html
 * <ds-text variant="h1">Main Heading</ds-text>
 * <ds-text variant="body1" color="secondary">Body text</ds-text>
 * <ds-text variant="caption" truncate>Very long text that will be truncated...</ds-text>
 * <ds-text variant="h3" weight="bold" align="center">Centered Bold Heading</ds-text>
 * ```
 */
@Component({
  selector: 'ds-text',
  standalone: true,
  imports: [NgClass],
  templateUrl: './typography.component.html',
  styleUrl: './typography.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
  },
})
export class TypographyComponent {
  /**
   * Typography variant that determines font size, weight, and line height
   * @default 'body1'
   */
  readonly variant = input<TypographyVariant>('body1');

  /**
   * Text color variant using semantic color tokens
   * @default 'primary'
   */
  readonly color = input<TypographyColor>('primary');

  /**
   * Font weight override
   * If not provided, uses the variant's default weight
   * @default ''
   */
  readonly weight = input<TypographyWeight>('');

  /**
   * Text alignment
   * @default ''
   */
  readonly align = input<TypographyAlign>('');

  /**
   * Enable single-line text truncation with ellipsis
   * @default false
   */
  readonly truncate = input<boolean>(false);

  /**
   * Computed BEM classes for the host element
   */
  protected readonly hostClasses = computed(() => {
    const classes: string[] = ['ds-text'];

    // Variant
    const variant = this.variant();
    classes.push(`ds-text--${variant}`);

    // Color
    const color = this.color();
    classes.push(`ds-text--color-${color}`);

    // Weight (optional)
    const weight = this.weight();
    if (weight) {
      classes.push(`ds-text--weight-${weight}`);
    }

    // Align (optional)
    const align = this.align();
    if (align) {
      classes.push(`ds-text--align-${align}`);
    }

    // Truncate
    if (this.truncate()) {
      classes.push('ds-text--truncate');
    }

    return classes.join(' ');
  });
}
