import {
  Component,
  ChangeDetectionStrategy,
  inject,
  signal,
} from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '@enterprise/shared/auth';
import { ThemeService } from '@enterprise/design-system';

interface NavItem {
  path: string;
  label: string;
  icon: string;
  children?: { path: string; label: string }[];
}

interface SpaceItem {
  id: string;
  name: string;
  icon: string;
  color: string;
}

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminLayout {
  readonly auth = inject(AuthService);
  readonly theme = inject(ThemeService);
  readonly sidebarCollapsed = signal(false);
  readonly expandedSections = signal<Set<string>>(new Set());

  readonly navItems: NavItem[] = [
    { path: '/dashboard', label: 'Overview', icon: 'overview' },
    { path: '/projects', label: 'Projects', icon: 'folder' },
    {
      path: '/users',
      label: 'Users',
      icon: 'users',
      children: [
        { path: '/users', label: 'All Users' },
        { path: '/users/roles', label: 'Roles' },
      ],
    },
    { path: '/analytics', label: 'Analytics', icon: 'chart' },
    { path: '/calendar', label: 'Calendar', icon: 'calendar' },
    { path: '/team', label: 'Team', icon: 'team' },
    { path: '/notifications', label: 'Notifications', icon: 'bell' },
    { path: '/integrations', label: 'Integrations', icon: 'plug' },
    { path: '/activity', label: 'Activity', icon: 'activity' },
    {
      path: '/settings',
      label: 'Settings',
      icon: 'settings',
      children: [
        { path: '/settings', label: 'General' },
        { path: '/settings/security', label: 'Security' },
        { path: '/settings/billing', label: 'Billing' },
      ],
    },
    {
      path: '/admin',
      label: 'Admin',
      icon: 'shield',
      children: [
        { path: '/admin', label: 'Dashboard' },
        { path: '/admin/audit', label: 'Audit Log' },
        { path: '/admin/config', label: 'System Config' },
      ],
    },
  ];

  readonly spaces: SpaceItem[] = [
    { id: 's1', name: 'Metrics Hub', icon: 'chart', color: '#6366f1' },
    { id: 's2', name: 'Data Lab', icon: 'database', color: '#10b981' },
    { id: 's3', name: 'Creative Commons', icon: 'palette', color: '#f59e0b' },
    { id: 's4', name: 'KPI Monitor', icon: 'gauge', color: '#ef4444' },
  ];

  toggleSidebar(): void {
    this.sidebarCollapsed.update((v) => !v);
  }

  toggleSection(label: string): void {
    this.expandedSections.update((set) => {
      const next = new Set(set);
      if (next.has(label)) {
        next.delete(label);
      } else {
        next.add(label);
      }
      return next;
    });
  }

  isSectionExpanded(label: string): boolean {
    return this.expandedSections().has(label);
  }

  logout(): void {
    this.auth.logout();
  }
}
