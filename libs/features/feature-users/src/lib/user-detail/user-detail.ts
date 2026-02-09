import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MOCK_USERS } from '@enterprise/shared/data-access';
import { User } from '@enterprise/shared/models';

type TabId = 'overview' | 'security' | 'activity';

@Component({
  selector: 'app-user-detail-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './user-detail.html',
  styleUrl: './user-detail.scss',
})
export class UserDetailPage {
  activeTab = signal<TabId>('overview');
  userId = signal<string>('1');

  user = computed(() => {
    const id = this.userId();
    return MOCK_USERS.find(u => u.id === id) || MOCK_USERS[0];
  });

  constructor(private route: ActivatedRoute) {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.userId.set(id);
    }
  }

  setActiveTab(tab: TabId): void {
    this.activeTab.set(tab);
  }

  getInitials(user: User): string {
    return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
  }

  getStatusClass(status: string): string {
    const statusMap: Record<string, string> = {
      active: 'user-detail__status-badge--active',
      inactive: 'user-detail__status-badge--inactive',
      suspended: 'user-detail__status-badge--suspended',
      pending: 'user-detail__status-badge--pending',
    };
    return statusMap[status] || '';
  }

  formatDate(dateString?: string): string {
    if (!dateString) return 'Never';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  }

  formatDateShort(dateString: string): string {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  }
}
