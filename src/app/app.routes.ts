import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'NhanBenh', pathMatch: 'full' },

  { path: 'NhanBenh', loadComponent: () => import('./phong-kham/nhan-benh/nhan-benh')
      .then(m => m.NhanBenh), data: { title: 'NHẬN BỆNH' } },

  { path: 'KhamBenh', loadComponent: () => import('./phong-kham/kham-benh/kham-benh')
      .then(m => m.KhamBenh), data: { title: 'KHÁM BỆNH' } },

  { path: '**', redirectTo: 'NhanBenh' }
];