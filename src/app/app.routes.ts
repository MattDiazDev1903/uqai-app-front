import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'accounts'
  },
  {
    path: 'accounts',
    loadComponent: () => import('./features/accounts/accounts').then((m) => m.Accounts)
  },
  {
    path: 'payments',
    loadComponent: () => import('./features/payments/payments').then((m) => m.Payments)
  },
  {
    path: 'movements',
    loadComponent: () => import('./features/movements/movements').then((m) => m.Movements)
  },
  {
    path: '**',
    redirectTo: 'accounts'
  }
];
