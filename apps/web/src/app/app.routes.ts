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
        loadComponent: () =>
          import('@enterprise/feature-users').then(
            (m) => m.FeatureUsers
          ),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('@enterprise/feature-settings').then(
            (m) => m.FeatureSettings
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
        path: 'admin',
        loadComponent: () =>
          import('@enterprise/feature-admin').then(
            (m) => m.FeatureAdmin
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
