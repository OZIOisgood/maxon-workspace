import { Route } from '@angular/router';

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
  },
  {
    path: 'register',
    loadComponent: () =>
      import('@alpha/web/auth/feature/register').then((m) => m.RegisterComponent),
  },
  {
    path: 'home',
    loadComponent: () =>
      import('@alpha/web/home/feature').then((m) => m.HomeComponent),
  },
];
