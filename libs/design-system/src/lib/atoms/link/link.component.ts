import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

/**
 * Design System Link Component
 *
 * A versatile link component supporting multiple variants and states.
 * Built with Angular 21 standalone components, signal-based inputs,
 * and OnPush change detection strategy.
 *
 * @example
 * <ds-link href="/dashboard" variant="default">
 *   Go to Dashboard
 * </ds-link>
 *
 * @example External link
 * <ds-link href="https://example.com" target="_blank" [external]="true">
 *   External Link
 * </ds-link>
 *
 * @example Navigation link
 * <ds-link href="/settings" variant="nav">
 *   Settings
 * </ds-link>
 */
@Component({
  selector: 'ds-link',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './link.component.html',
  styleUrl: './link.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LinkComponent {
  /**
   * URL to navigate to
   */
  href = input<string>('');

  /**
   * Target attribute for the link
   */
  target = input<'_self' | '_blank'>('_self');

  /**
   * Visual variant of the link
   */
  variant = input<'default' | 'subtle' | 'nav'>('default');

  /**
   * Whether the link is disabled
   */
  disabled = input<boolean>(false);

  /**
   * Whether this is an external link (shows external icon)
   */
  external = input<boolean>(false);

  /**
   * Computed signal for generating BEM CSS classes
   */
  cssClasses = computed(() => {
    const classes = ['ds-link'];

    // Add variant modifier
    classes.push(`ds-link--${this.variant()}`);

    // Add state modifiers
    if (this.disabled()) {
      classes.push('ds-link--disabled');
    }

    if (this.external()) {
      classes.push('ds-link--external');
    }

    return classes.join(' ');
  });

  /**
   * Determine if link is internal (uses router) or external
   */
  isInternal = computed(() => {
    const href = this.href();
    return href && !href.startsWith('http://') && !href.startsWith('https://') && !href.startsWith('//');
  });

  /**
   * Computed rel attribute for external links
   */
  relAttribute = computed(() => {
    return this.target() === '_blank' ? 'noopener noreferrer' : null;
  });
}
