import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MOCK_AUDIT_LOGS } from '@enterprise/shared/data-access';

interface StatCard {
  icon: string;
  label: string;
  value: string;
  trend: string;
  trendDirection: 'up' | 'down' | 'neutral';
}

interface ActivityItem {
  id: string;
  icon: string;
  message: string;
  timestamp: string;
}

@Component({
  selector: 'app-admin-dashboard-page',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.scss',
})
export class AdminDashboardPage {
  stats = signal<StatCard[]>([
    {
      icon: 'users',
      label: 'Total Users',
      value: '5',
      trend: '+2 this month',
      trendDirection: 'up',
    },
    {
      icon: 'activity',
      label: 'Active Sessions',
      value: '12',
      trend: '+4 from yesterday',
      trendDirection: 'up',
    },
    {
      icon: 'check-circle',
      label: 'System Uptime',
      value: '99.9%',
      trend: '30 days',
      trendDirection: 'neutral',
    },
    {
      icon: 'database',
      label: 'Storage Used',
      value: '42.3 GB',
      trend: '+1.2 GB this week',
      trendDirection: 'up',
    },
  ]);

  recentActivity = signal<ActivityItem[]>(
    MOCK_AUDIT_LOGS.slice(0, 5).map((log) => ({
      id: log.id,
      icon: this.getActionIcon(log.action),
      message: `${log.userName} ${this.getActionLabel(log.action)} ${log.resource}`,
      timestamp: this.formatTimestamp(log.createdAt),
    }))
  );

  quickActions = signal([
    { label: 'Add User', icon: 'user-plus', route: '/admin/users/new' },
    { label: 'View Audit Log', icon: 'file-text', route: '/admin/audit' },
    { label: 'System Config', icon: 'settings', route: '/admin/config' },
    { label: 'Export Report', icon: 'download', route: '/admin/reports' },
  ]);

  private getActionIcon(action: string): string {
    const icons: Record<string, string> = {
      login: 'log-in',
      logout: 'log-out',
      create: 'plus-circle',
      update: 'edit',
      delete: 'trash-2',
      export: 'download',
      import: 'upload',
      permission_change: 'shield',
      role_change: 'user-check',
      settings_change: 'settings',
    };
    return icons[action] || 'activity';
  }

  private getActionLabel(action: string): string {
    const labels: Record<string, string> = {
      login: 'logged in to',
      logout: 'logged out of',
      create: 'created',
      update: 'updated',
      delete: 'deleted',
      export: 'exported',
      import: 'imported',
      permission_change: 'changed permissions for',
      role_change: 'changed role for',
      settings_change: 'updated settings for',
    };
    return labels[action] || action;
  }

  private formatTimestamp(timestamp: string): string {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  }
}
