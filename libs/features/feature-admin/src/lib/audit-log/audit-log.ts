import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MOCK_AUDIT_LOGS } from '@enterprise/shared/data-access';
import { AuditLog, AuditAction } from '@enterprise/shared/models';

@Component({
  selector: 'app-audit-log-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './audit-log.html',
  styleUrl: './audit-log.scss',
})
export class AuditLogPage {
  searchQuery = signal('');
  selectedAction = signal<string>('all');
  dateFrom = signal('');
  dateTo = signal('');

  currentPage = signal(1);
  itemsPerPage = 10;

  allLogs = signal<AuditLog[]>(MOCK_AUDIT_LOGS);

  actionTypes: { value: string; label: string }[] = [
    { value: 'all', label: 'All Actions' },
    { value: 'login', label: 'Login' },
    { value: 'logout', label: 'Logout' },
    { value: 'create', label: 'Create' },
    { value: 'update', label: 'Update' },
    { value: 'delete', label: 'Delete' },
    { value: 'export', label: 'Export' },
    { value: 'import', label: 'Import' },
    { value: 'permission_change', label: 'Permission Change' },
    { value: 'role_change', label: 'Role Change' },
    { value: 'settings_change', label: 'Settings Change' },
  ];

  filteredLogs = computed(() => {
    let logs = this.allLogs();

    // Filter by search query
    const query = this.searchQuery().toLowerCase();
    if (query) {
      logs = logs.filter(
        (log) =>
          log.userName.toLowerCase().includes(query) ||
          log.resource.toLowerCase().includes(query) ||
          log.details.toLowerCase().includes(query) ||
          log.ipAddress.includes(query)
      );
    }

    // Filter by action type
    const action = this.selectedAction();
    if (action !== 'all') {
      logs = logs.filter((log) => log.action === action);
    }

    // Filter by date range
    const from = this.dateFrom();
    const to = this.dateTo();
    if (from) {
      logs = logs.filter((log) => new Date(log.createdAt) >= new Date(from));
    }
    if (to) {
      logs = logs.filter((log) => new Date(log.createdAt) <= new Date(to));
    }

    return logs;
  });

  paginatedLogs = computed(() => {
    const logs = this.filteredLogs();
    const start = (this.currentPage() - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    return logs.slice(start, end);
  });

  totalItems = computed(() => this.filteredLogs().length);
  totalPages = computed(() => Math.ceil(this.totalItems() / this.itemsPerPage));
  startItem = computed(() => (this.currentPage() - 1) * this.itemsPerPage + 1);
  endItem = computed(() => Math.min(this.currentPage() * this.itemsPerPage, this.totalItems()));

  canGoPrevious = computed(() => this.currentPage() > 1);
  canGoNext = computed(() => this.currentPage() < this.totalPages());

  onSearchChange(value: string): void {
    this.searchQuery.set(value);
    this.currentPage.set(1);
  }

  onActionChange(value: string): void {
    this.selectedAction.set(value);
    this.currentPage.set(1);
  }

  onDateFromChange(value: string): void {
    this.dateFrom.set(value);
    this.currentPage.set(1);
  }

  onDateToChange(value: string): void {
    this.dateTo.set(value);
    this.currentPage.set(1);
  }

  goToPrevious(): void {
    if (this.canGoPrevious()) {
      this.currentPage.update((p) => p - 1);
    }
  }

  goToNext(): void {
    if (this.canGoNext()) {
      this.currentPage.update((p) => p + 1);
    }
  }

  getActionBadgeClass(action: AuditAction): string {
    return `audit-badge audit-badge--${action}`;
  }

  getActionLabel(action: AuditAction): string {
    const labels: Record<AuditAction, string> = {
      create: 'Create',
      update: 'Update',
      delete: 'Delete',
      login: 'Login',
      logout: 'Logout',
      export: 'Export',
      import: 'Import',
      permission_change: 'Permission',
      role_change: 'Role',
      settings_change: 'Settings',
    };
    return labels[action];
  }

  formatTimestamp(timestamp: string): string {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  exportLogs(): void {
    const logs = this.filteredLogs();
    const csv = this.convertToCSV(logs);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `audit-logs-${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  }

  private convertToCSV(logs: AuditLog[]): string {
    const headers = ['Time', 'User', 'Action', 'Resource', 'Details', 'IP Address'];
    const rows = logs.map((log) => [
      this.formatTimestamp(log.createdAt),
      log.userName,
      log.action,
      log.resource,
      log.details,
      log.ipAddress,
    ]);

    return [
      headers.join(','),
      ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
    ].join('\n');
  }
}
