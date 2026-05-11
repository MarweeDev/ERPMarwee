import { Routes } from '@angular/router';
import { LoginComponent } from './auth/pages/login/login.component';

export const routes: Routes = [
    { path: '', redirectTo: 'admin', pathMatch: 'full' },
    {
        path: 'login',
        component: LoginComponent,
        title: 'Acceso ERP Marwee'
    },
    {
        path: 'admin',
        loadChildren: () => import('./admin/admin.routes').then((m) => m.adminRoutes)
    },
    { path: '**', redirectTo: 'admin' }
];
