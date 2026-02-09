import { Route } from '@angular/router';

export const ADMIN_ROUTES: Route[] = [
  {
    path: '',
    loadComponent: () =>
      import('./admin-dashboard/admin-dashboard').then((m) => m.AdminDashboardPage),
  },
  {
    path: 'audit',
    loadComponent: () =>
      import('./audit-log/audit-log').then((m) => m.AuditLogPage),
  },
  {
    path: 'config',
    loadComponent: () =>
      import('./system-config/system-config').then((m) => m.SystemConfigPage),
  },
];
