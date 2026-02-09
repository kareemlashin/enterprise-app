import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
} from '@angular/core';

/**
 * Design System Tag Component
 *
 * A compact tag/badge component for labels, categories, and status indicators.
 * Built with Angular 21 standalone components, signal-based inputs/outputs,
 * and OnPush change detection strategy.
 *
 * @example
 * <ds-tag variant="primary" size="md">Featured</ds-tag>
 *
 * @example Removable tag
 * <ds-tag variant="success" [removable]="true" (removed)="handleRemove()">
 *   Active
 * </ds-tag>
 */
@Component({
  selector: 'ds-tag',
  standalone: true,
  imports: [],
  templateUrl: './tag.component.html',
  styleUrl: './tag.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TagComponent {
  /**
   * Visual variant of the tag
   */
  variant = input<'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'>('neutral');

  /**
   * Size of the tag
   */
  size = input<'sm' | 'md'>('md');

  /**
   * Whether the tag can be removed (shows X button)
   */
  removable = input<boolean>(false);

  /**
   * Event emitted when the remove button is clicked
   */
  removed = output<void>();

  /**
   * Computed signal for generating BEM CSS classes
   */
  cssClasses = computed(() => {
    const classes = ['ds-tag'];

    // Add variant modifier
    classes.push(`ds-tag--${this.variant()}`);

    // Add size modifier
    classes.push(`ds-tag--${this.size()}`);

    // Add removable modifier
    if (this.removable()) {
      classes.push('ds-tag--removable');
    }

    return classes.join(' ');
  });

  /**
   * Handle remove button click
   */
  handleRemove(event: MouseEvent): void {
    event.stopPropagation();
    this.removed.emit();
  }
}
