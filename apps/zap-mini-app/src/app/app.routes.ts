import { Route } from '@angular/router';
import { authGuard, publicGuard } from '@alpha/web/auth/data-access';

export const appRoutes: Route[] = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('@alpha/web/auth/feature/login').then((m) => m.LoginComponent),
    canActivate: [publicGuard],
  },
  {
    path: 'register',
    loadComponent: () =>
      import('@alpha/web/auth/feature/register').then((m) => m.RegisterComponent),
    canActivate: [publicGuard],
  },
  {
    path: 'home',
    loadComponent: () =>
      import('@alpha/web/home/feature').then((m) => m.HomeComponent),
    canActivate: [authGuard],
  },
];
