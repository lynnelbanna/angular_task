import { Routes } from '@angular/router';
import { DashboardComponent } from './features/employees/pages/dashboard/dashboard';

export const routes: Routes = [
  { path: '', redirectTo: 'employees', pathMatch: 'full' },
  { path: 'employees', component: DashboardComponent },
  { path: '**', redirectTo: 'employees' }
];
