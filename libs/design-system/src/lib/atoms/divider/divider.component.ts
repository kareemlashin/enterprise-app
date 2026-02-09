import {
  Component,
  ChangeDetectionStrategy,
  input,
  computed,
} from '@angular/core';

@Component({
  selector: 'ds-divider',
  standalone: true,
  templateUrl: './divider.component.html',
  styleUrl: './divider.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.role]': '"separator"',
    '[attr.aria-orientation]': 'orientation()',
    '[attr.aria-label]': 'label() || null',
  },
})
export class DividerComponent {
  orientation = input<'horizontal' | 'vertical'>('horizontal');
  variant = input<'solid' | 'dashed' | 'dotted'>('solid');
  spacing = input<'sm' | 'md' | 'lg'>('md');
  label = input<string>('');

  hostClasses = computed(() => {
    const classes = ['ds-divider'];
    classes.push(`ds-divider--${this.orientation()}`);
    classes.push(`ds-divider--${this.variant()}`);
    classes.push(`ds-divider--spacing-${this.spacing()}`);
    if (this.label()) {
      classes.push('ds-divider--labeled');
    }
    return classes.join(' ');
  });
}
