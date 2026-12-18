import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: 'home', loadComponent: () => import('./home/home.page').then(m => m.HomePage) },
  { path: 'nuevo', loadComponent: () => import('./pages/nuevo/nuevo.page').then(m => m.NuevoPage) },
  { path: 'consulta', loadComponent: () => import('./pages/consulta/consulta.page').then(m => m.ConsultaPage) },
  { path: 'detalle/:id', loadComponent: () => import('./pages/detalle/detalle.page').then(m => m.DetallePage) },
  { path: 'info', loadComponent: () => import('./pages/info/info.page').then(m => m.InfoPage) },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
];




