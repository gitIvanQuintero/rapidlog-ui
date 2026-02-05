import { Routes } from '@angular/router';
import { authGuard } from './auth/auth-guard';

export const routes: Routes = [
  { path: 'login', loadChildren: () => import('./auth/auth-module').then((m) => m.AuthModule) },
  {
    path: 'shipments',
    loadChildren: () => import('./shipments/shipments-module').then((m) => m.ShipmentsModule),
    canActivate: [authGuard],
  },
  {
    path: 'routes',
    loadChildren: () => import('./routes/routes-module').then((m) => m.RoutesModule),
    canActivate: [authGuard],
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard-module').then((m) => m.DashboardModule),
    canActivate: [authGuard],
  },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
];
