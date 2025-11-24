import { Routes } from '@angular/router';

export const routes: Routes = [
    {
    path: '', // default path
    redirectTo: 'employee',
    pathMatch: 'full'
  },
    {
        path:'employee',
        loadComponent:() => {
            return import('./employee/employee').then(
                (m)=>m.EmployeeComponent);
        },
    }
];
