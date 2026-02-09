import { Route } from '@angular/router';

export const USERS_ROUTES: Route[] = [
  {
    path: '',
    loadComponent: () =>
      import('./users-list/users-list').then((m) => m.UsersListPage),
  },
  {
    path: 'roles',
    loadComponent: () =>
      import('./roles-page/roles-page').then((m) => m.RolesPage),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./user-detail/user-detail').then((m) => m.UserDetailPage),
  },
];
