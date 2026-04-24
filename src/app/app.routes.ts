import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./features/home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'testing-demo',
    loadComponent: () => import('./features/testing-demo/testing-demo.page').then( m => m.TestingDemoPage)
  },
];
