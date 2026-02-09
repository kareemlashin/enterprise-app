import { Route } from '@angular/router';

export const AUTH_ROUTES: Route[] = [
  {
    path: '',
    loadComponent: () =>
      import('./auth-layout').then((m) => m.AuthLayout),
    children: [
      {
        path: '',
        redirectTo: 'login',
        pathMatch: 'full',
      },
      {
        path: 'login',
        loadComponent: () =>
          import('@enterprise/feature-auth').then(
            (m) => m.FeatureAuth
          ),
      },
      {
        path: 'register',
        loadComponent: () =>
          import('@enterprise/feature-auth').then(
            (m) => m.RegisterPage
          ),
      },
      {
        path: 'forgot-password',
        loadComponent: () =>
          import('@enterprise/feature-auth').then(
            (m) => m.ForgotPasswordPage
          ),
      },
      {
        path: 'reset-password',
        loadComponent: () =>
          import('@enterprise/feature-auth').then(
            (m) => m.ResetPasswordPage
          ),
      },
    ],
  },
];
