import { Component, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent, BadgeComponent, IconComponent } from '@enterprise/design-system';
import { Notification } from '@enterprise/shared/models';
import { MOCK_NOTIFICATIONS } from '@enterprise/shared/data-access';

type FilterType = 'all' | 'unread' | 'read';

@Component({
  selector: 'app-feature-notifications',
  standalone: true,
  imports: [CommonModule, ButtonComponent, BadgeComponent, IconComponent],
  templateUrl: './feature-notifications.html',
  styleUrl: './feature-notifications.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FeatureNotifications {
  // State signals
  notifications = signal<Notification[]>([...MOCK_NOTIFICATIONS]);
  activeFilter = signal<FilterType>('all');

  // Computed signals
  filteredNotifications = computed(() => {
    const filter = this.activeFilter();
    const all = this.notifications();

    switch (filter) {
      case 'unread':
        return all.filter((n) => !n.read);
      case 'read':
        return all.filter((n) => n.read);
      default:
        return all;
    }
  });

  unreadCount = computed(() => this.notifications().filter((n) => !n.read).length);

  // Methods
  markAllRead(): void {
    this.notifications.update((notifications) =>
      notifications.map((n) => ({ ...n, read: true }))
    );
  }

  markAsRead(id: string): void {
    this.notifications.update((notifications) =>
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }

  toggleFilter(filter: FilterType): void {
    this.activeFilter.set(filter);
  }

  getTimeAgo(createdAt: string): string {
    const now = new Date();
    const created = new Date(createdAt);
    const diffMs = now.getTime() - created.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;

    return created.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  getTypeIcon(type: Notification['type']): string {
    const iconMap = {
      info: 'info-circle',
      success: 'check-circle',
      warning: 'exclamation-triangle',
      error: 'times-circle',
      system: 'cog',
    };
    return iconMap[type];
  }

  getTypeColor(type: Notification['type']): string {
    const colorMap = {
      info: '#6366f1',
      success: '#17c653',
      warning: '#f59e0b',
      error: '#f1416c',
      system: '#78829d',
    };
    return colorMap[type];
  }

  handleNotificationClick(notification: Notification): void {
    if (!notification.read) {
      this.markAsRead(notification.id);
    }

    // Navigate to action URL if present
    if (notification.actionUrl) {
      // TODO: Implement navigation when router is available
      console.log('Navigate to:', notification.actionUrl);
    }
  }
}
