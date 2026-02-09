import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';

/**
 * Design System Skeleton Component
 *
 * A loading placeholder component that displays a shimmer effect
 * while content is loading. Improves perceived performance and UX.
 *
 * @example
 * <ds-skeleton width="100%" height="40px" />
 *
 * @example Circle avatar skeleton
 * <ds-skeleton variant="circle" width="48px" height="48px" />
 *
 * @example Multiple skeleton lines
 * <ds-skeleton width="80%" height="20px" />
 * <ds-skeleton width="60%" height="20px" />
 * <ds-skeleton width="70%" height="20px" />
 */
@Component({
  selector: 'ds-skeleton',
  standalone: true,
  template: `
    <div
      [class]="cssClasses()"
      [style.width]="width()"
      [style.height]="height()"
    ></div>
  `,
  styleUrl: './skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkeletonComponent {
  /**
   * Visual variant of the skeleton
   */
  variant = input<'rectangle' | 'circle' | 'text'>('rectangle');

  /**
   * Width of the skeleton (CSS value: px, %, rem, etc.)
   */
  width = input<string>('100%');

  /**
   * Height of the skeleton (CSS value: px, %, rem, etc.)
   */
  height = input<string>('20px');

  /**
   * Computed signal for generating BEM CSS classes
   */
  cssClasses = computed(() => {
    const classes = ['ds-skeleton'];
    classes.push(`ds-skeleton--${this.variant()}`);
    return classes.join(' ');
  });
}
