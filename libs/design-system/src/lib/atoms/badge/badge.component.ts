import {
  Component,
  ChangeDetectionStrategy,
  input,
  computed,
} from '@angular/core';

@Component({
  selector: 'ds-badge',
  standalone: true,
  templateUrl: './badge.component.html',
  styleUrl: './badge.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.role]': '"status"',
    '[attr.aria-live]': 'count() !== null ? "polite" : null',
  },
})
export class BadgeComponent {
  variant = input<
    'primary' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'
  >('primary');
  size = input<'sm' | 'md'>('md');
  dot = input<boolean>(false);
  count = input<number | null>(null);

  displayCount = computed(() => {
    const countValue = this.count();
    if (countValue === null) return null;
    return countValue > 99 ? '99+' : countValue.toString();
  });

  hostClasses = computed(() => {
    const classes = ['ds-badge'];
    classes.push(`ds-badge--${this.variant()}`);
    classes.push(`ds-badge--${this.size()}`);
    if (this.dot()) {
      classes.push('ds-badge--dot');
    }
    if (this.count() !== null) {
      classes.push('ds-badge--count');
    }
    return classes.join(' ');
  });
}
