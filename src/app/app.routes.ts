import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', component: Home, title: 'Chef Rob Catering' },
  {
    path: 'menu',
    title: 'Plan your menu | Chef Rob Catering',
    loadComponent: () => import('./menu-request/menu-request').then((m) => m.MenuRequest),
  },
  { path: '**', redirectTo: '' },
];
