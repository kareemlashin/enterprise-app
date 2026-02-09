import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MOCK_USERS } from '@enterprise/shared/data-access';
import { User, UserStatus } from '@enterprise/shared/models';

@Component({
  selector: 'app-users-list-page',
  imports: [CommonModule, RouterLink],
  templateUrl: './users-list.html',
  styleUrl: './users-list.scss',
})
export class UsersListPage {
  users = signal<User[]>(MOCK_USERS);
  searchTerm = signal<string>('');
  selectedRole = signal<string>('all');
  selectedStatus = signal<string>('all');
  selectedUsers = signal<Set<string>>(new Set());
  currentPage = signal<number>(1);
  pageSize = 10;

  filteredUsers = computed(() => {
    let filtered = this.users();

    const search = this.searchTerm().toLowerCase();
    if (search) {
      filtered = filtered.filter(u =>
        u.firstName.toLowerCase().includes(search) ||
        u.lastName.toLowerCase().includes(search) ||
        u.email.toLowerCase().includes(search)
      );
    }

    const role = this.selectedRole();
    if (role !== 'all') {
      filtered = filtered.filter(u => u.roles.includes(role));
    }

    const status = this.selectedStatus();
    if (status !== 'all') {
      filtered = filtered.filter(u => u.status === status);
    }

    return filtered;
  });

  paginatedUsers = computed(() => {
    const start = (this.currentPage() - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.filteredUsers().slice(start, end);
  });

  totalPages = computed(() => Math.ceil(this.filteredUsers().length / this.pageSize));

  onSearchChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm.set(value);
    this.currentPage.set(1);
  }

  onRoleChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedRole.set(value);
    this.currentPage.set(1);
  }

  onStatusChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.selectedStatus.set(value);
    this.currentPage.set(1);
  }

  toggleUserSelection(userId: string): void {
    const selected = new Set(this.selectedUsers());
    if (selected.has(userId)) {
      selected.delete(userId);
    } else {
      selected.add(userId);
    }
    this.selectedUsers.set(selected);
  }

  toggleAllUsers(): void {
    const allSelected = this.paginatedUsers().every(u => this.selectedUsers().has(u.id));
    if (allSelected) {
      this.selectedUsers.set(new Set());
    } else {
      const selected = new Set(this.paginatedUsers().map(u => u.id));
      this.selectedUsers.set(selected);
    }
  }

  isAllSelected(): boolean {
    return this.paginatedUsers().length > 0 &&
           this.paginatedUsers().every(u => this.selectedUsers().has(u.id));
  }

  getInitials(user: User): string {
    return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
  }

  formatDate(dateString?: string): string {
    if (!dateString) return 'Never';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  }

  getStatusClass(status: UserStatus): string {
    const statusMap: Record<UserStatus, string> = {
      active: 'users-list__status-badge--active',
      inactive: 'users-list__status-badge--inactive',
      suspended: 'users-list__status-badge--suspended',
      pending: 'users-list__status-badge--pending',
    };
    return statusMap[status];
  }

  goToPage(page: number): void {
    this.currentPage.set(page);
  }

  previousPage(): void {
    if (this.currentPage() > 1) {
      this.currentPage.update(p => p - 1);
    }
  }

  nextPage(): void {
    if (this.currentPage() < this.totalPages()) {
      this.currentPage.update(p => p + 1);
    }
  }

  min(a: number, b: number): number {
    return Math.min(a, b);
  }

  getPageNumbers(): number[] {
    const total = this.totalPages();
    const current = this.currentPage();
    const pages: number[] = [];

    if (total <= 7) {
      for (let i = 1; i <= total; i++) {
        pages.push(i);
      }
    } else {
      if (current <= 4) {
        pages.push(1, 2, 3, 4, 5, -1, total);
      } else if (current >= total - 3) {
        pages.push(1, -1, total - 4, total - 3, total - 2, total - 1, total);
      } else {
        pages.push(1, -1, current - 1, current, current + 1, -1, total);
      }
    }

    return pages;
  }
}
