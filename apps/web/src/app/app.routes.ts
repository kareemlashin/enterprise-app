import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
  {
    path: 'auth',
    loadChildren: () =>
      import('./layouts/auth-layout/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: '',
    loadComponent: () =>
      import('./layouts/admin-layout/admin-layout').then(
        (m) => m.AdminLayout
      ),
    children: [
      {
        path: 'dashboard',
        loadComponent: () =>
          import('@enterprise/feature-dashboard').then(
            (m) => m.FeatureDashboard
          ),
      },
      {
        path: 'users',
        loadChildren: () =>
          import('@enterprise/feature-users').then(
            (m) => m.USERS_ROUTES
          ),
      },
      {
        path: 'notifications',
        loadComponent: () =>
          import('@enterprise/feature-notifications').then(
            (m) => m.FeatureNotifications
          ),
      },
      {
        path: 'settings',
        loadChildren: () =>
          import('@enterprise/feature-settings').then(
            (m) => m.SETTINGS_ROUTES
          ),
      },
      {
        path: 'admin',
        loadChildren: () =>
          import('@enterprise/feature-admin').then(
            (m) => m.ADMIN_ROUTES
          ),
      },
      {
        path: 'projects',
        loadComponent: () =>
          import('@enterprise/feature-projects').then(
            (m) => m.FeatureProjects
          ),
      },
      {
        path: 'projects/:id',
        loadComponent: () =>
          import('@enterprise/feature-project-detail').then(
            (m) => m.FeatureProjectDetail
          ),
      },
      {
        path: 'analytics',
        loadComponent: () =>
          import('@enterprise/feature-analytics').then(
            (m) => m.FeatureAnalytics
          ),
      },
      {
        path: 'calendar',
        loadComponent: () =>
          import('@enterprise/feature-calendar').then(
            (m) => m.FeatureCalendar
          ),
      },
      {
        path: 'team',
        loadComponent: () =>
          import('@enterprise/feature-team').then(
            (m) => m.FeatureTeam
          ),
      },
      {
        path: 'integrations',
        loadComponent: () =>
          import('@enterprise/feature-integrations').then(
            (m) => m.FeatureIntegrations
          ),
      },
      {
        path: 'activity',
        loadComponent: () =>
          import('@enterprise/feature-activity').then(
            (m) => m.FeatureActivity
          ),
      },
    ],
  },
  {
    path: 'forbidden',
    loadComponent: () =>
      import('./pages/forbidden/forbidden').then((m) => m.ForbiddenPage),
  },
  {
    path: '**',
    loadComponent: () =>
      import('./pages/not-found/not-found').then((m) => m.NotFoundPage),
  },
];
