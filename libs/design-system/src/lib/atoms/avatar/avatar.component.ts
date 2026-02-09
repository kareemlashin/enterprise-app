import {
  Component,
  ChangeDetectionStrategy,
  input,
  computed,
  signal,
} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';

@Component({
  selector: 'ds-avatar',
  standalone: true,
  imports: [NgOptimizedImage],
  templateUrl: './avatar.component.html',
  styleUrl: './avatar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'hostClasses()',
    '[attr.role]': '"img"',
    '[attr.aria-label]': 'ariaLabel()',
  },
})
export class AvatarComponent {
  src = input<string>('');
  alt = input<string>('');
  name = input<string>('');
  size = input<'xs' | 'sm' | 'md' | 'lg' | 'xl'>('md');
  status = input<'online' | 'offline' | 'away' | 'busy' | ''>('');
  shape = input<'circle' | 'rounded'>('circle');

  imageError = signal<boolean>(false);

  initials = computed(() => {
    const nameValue = this.name().trim();
    if (!nameValue) return '';

    const words = nameValue.split(/\s+/);
    if (words.length === 0) return '';
    if (words.length === 1) {
      return words[0].charAt(0).toUpperCase();
    }

    const firstInitial = words[0].charAt(0);
    const lastInitial = words[words.length - 1].charAt(0);
    return (firstInitial + lastInitial).toUpperCase();
  });

  showImage = computed(() => {
    return this.src() && !this.imageError();
  });

  showInitials = computed(() => {
    return !this.showImage() && this.initials();
  });

  ariaLabel = computed(() => {
    return this.alt() || this.name() || 'User avatar';
  });

  hostClasses = computed(() => {
    const classes = ['ds-avatar'];
    classes.push(`ds-avatar--${this.size()}`);
    classes.push(`ds-avatar--${this.shape()}`);
    if (this.status()) {
      classes.push(`ds-avatar--has-status`);
    }
    return classes.join(' ');
  });

  onImageError(): void {
    this.imageError.set(true);
  }
}
