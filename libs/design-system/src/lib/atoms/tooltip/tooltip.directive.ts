import {
  Directive,
  ElementRef,
  Renderer2,
  input,
  OnDestroy,
  inject,
  effect,
} from '@angular/core';

/**
 * Design System Tooltip Directive
 *
 * A directive for adding tooltips to any element. Tooltips are created dynamically
 * on hover/focus and destroyed on mouse leave/blur.
 * Built with Angular 21 standalone directives and signal-based inputs.
 *
 * @example
 * <button dsTooltip="Click to submit" tooltipPosition="top">Submit</button>
 *
 * @example With custom delay
 * <ds-icon dsTooltip="Settings" [tooltipDelay]="500" tooltipPosition="right"></ds-icon>
 */
@Directive({
  selector: '[dsTooltip]',
  standalone: true,
})
export class TooltipDirective implements OnDestroy {
  private readonly elementRef = inject(ElementRef);
  private readonly renderer = inject(Renderer2);

  /**
   * Tooltip text content (required)
   */
  dsTooltip = input.required<string>();

  /**
   * Position of the tooltip relative to the host element
   */
  tooltipPosition = input<'top' | 'bottom' | 'left' | 'right'>('top');

  /**
   * Delay in milliseconds before showing the tooltip
   */
  tooltipDelay = input<number>(200);

  private tooltipElement: HTMLElement | null = null;
  private showTimeout: ReturnType<typeof setTimeout> | null = null;
  private hideTimeout: ReturnType<typeof setTimeout> | null = null;

  private readonly mouseEnterListener: () => void;
  private readonly mouseLeaveListener: () => void;
  private readonly focusListener: () => void;
  private readonly blurListener: () => void;

  constructor() {
    // Bind event listeners
    this.mouseEnterListener = this.renderer.listen(
      this.elementRef.nativeElement,
      'mouseenter',
      () => this.show()
    );

    this.mouseLeaveListener = this.renderer.listen(
      this.elementRef.nativeElement,
      'mouseleave',
      () => this.hide()
    );

    this.focusListener = this.renderer.listen(
      this.elementRef.nativeElement,
      'focus',
      () => this.show()
    );

    this.blurListener = this.renderer.listen(
      this.elementRef.nativeElement,
      'blur',
      () => this.hide()
    );

    // Update tooltip content when signal changes
    effect(() => {
      if (this.tooltipElement && this.dsTooltip()) {
        const textElement = this.tooltipElement.querySelector('.ds-tooltip__text');
        if (textElement) {
          this.renderer.setProperty(textElement, 'textContent', this.dsTooltip());
        }
      }
    });
  }

  /**
   * Show tooltip after delay
   */
  private show(): void {
    // Clear any pending hide timeout
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
      this.hideTimeout = null;
    }

    // Don't show if already visible
    if (this.tooltipElement) {
      return;
    }

    // Schedule tooltip to show after delay
    this.showTimeout = setTimeout(() => {
      this.createTooltip();
      this.showTimeout = null;
    }, this.tooltipDelay());
  }

  /**
   * Hide tooltip
   */
  private hide(): void {
    // Clear any pending show timeout
    if (this.showTimeout) {
      clearTimeout(this.showTimeout);
      this.showTimeout = null;
    }

    // If tooltip is visible, hide it with a small delay for better UX
    if (this.tooltipElement) {
      this.hideTimeout = setTimeout(() => {
        this.destroyTooltip();
        this.hideTimeout = null;
      }, 100);
    }
  }

  /**
   * Create and position the tooltip element
   */
  private createTooltip(): void {
    if (!this.dsTooltip() || this.tooltipElement) {
      return;
    }

    // Create tooltip container
    const tooltip = this.renderer.createElement('div');
    this.renderer.addClass(tooltip, 'ds-tooltip');
    this.renderer.addClass(tooltip, `ds-tooltip--${this.tooltipPosition()}`);
    this.renderer.setAttribute(tooltip, 'role', 'tooltip');

    // Create tooltip text content
    const textElement = this.renderer.createElement('span');
    this.renderer.addClass(textElement, 'ds-tooltip__text');
    this.renderer.setProperty(textElement, 'textContent', this.dsTooltip());
    this.renderer.appendChild(tooltip, textElement);

    // Create arrow
    const arrow = this.renderer.createElement('span');
    this.renderer.addClass(arrow, 'ds-tooltip__arrow');
    this.renderer.appendChild(tooltip, arrow);

    // Append to body
    this.renderer.appendChild(document.body, tooltip);
    this.tooltipElement = tooltip;

    // Position the tooltip
    this.positionTooltip();

    // Trigger fade-in animation
    requestAnimationFrame(() => {
      if (this.tooltipElement) {
        this.renderer.addClass(this.tooltipElement, 'ds-tooltip--visible');
      }
    });
  }

  /**
   * Position the tooltip relative to the host element
   */
  private positionTooltip(): void {
    if (!this.tooltipElement) {
      return;
    }

    const hostElement = this.elementRef.nativeElement;
    const tooltipElement = this.tooltipElement;
    const position = this.tooltipPosition();

    // Get host element dimensions and position
    const hostRect = hostElement.getBoundingClientRect();
    const tooltipRect = tooltipElement.getBoundingClientRect();

    // Calculate position based on direction
    let top = 0;
    let left = 0;
    const gap = 8; // Gap between host and tooltip

    switch (position) {
      case 'top':
        top = hostRect.top + window.scrollY - tooltipRect.height - gap;
        left = hostRect.left + window.scrollX + (hostRect.width - tooltipRect.width) / 2;
        break;

      case 'bottom':
        top = hostRect.bottom + window.scrollY + gap;
        left = hostRect.left + window.scrollX + (hostRect.width - tooltipRect.width) / 2;
        break;

      case 'left':
        top = hostRect.top + window.scrollY + (hostRect.height - tooltipRect.height) / 2;
        left = hostRect.left + window.scrollX - tooltipRect.width - gap;
        break;

      case 'right':
        top = hostRect.top + window.scrollY + (hostRect.height - tooltipRect.height) / 2;
        left = hostRect.right + window.scrollX + gap;
        break;
    }

    // Apply position
    this.renderer.setStyle(tooltipElement, 'top', `${top}px`);
    this.renderer.setStyle(tooltipElement, 'left', `${left}px`);
  }

  /**
   * Destroy the tooltip element
   */
  private destroyTooltip(): void {
    if (this.tooltipElement) {
      this.renderer.removeChild(document.body, this.tooltipElement);
      this.tooltipElement = null;
    }
  }

  /**
   * Cleanup on directive destroy
   */
  ngOnDestroy(): void {
    // Clear timeouts
    if (this.showTimeout) {
      clearTimeout(this.showTimeout);
    }
    if (this.hideTimeout) {
      clearTimeout(this.hideTimeout);
    }

    // Remove tooltip if still visible
    this.destroyTooltip();

    // Event listeners are automatically removed by Renderer2
  }
}
