import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'accounts'
  },
  {
    path: 'accounts',
    loadComponent: () => import('./features/accounts/accounts.page').then((m) => m.AccountsPage)
  },
  {
    path: 'payments',
    loadComponent: () => import('./features/payments/payments.page').then((m) => m.PaymentsPage)
  },
  {
    path: 'movements',
    loadComponent: () => import('./features/movements/movements.page').then((m) => m.MovementsPage)
  },
  {
    path: '**',
    redirectTo: 'accounts'
  }
];
