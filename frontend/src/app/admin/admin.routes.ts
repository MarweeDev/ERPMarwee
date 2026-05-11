import { Routes } from '@angular/router';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';
import { AdminDashboardComponent } from './pages/dashboard/admin-dashboard.component';
import { ColaboradoresComponent } from './pages/colaboradores/colaboradores.component';
import { AreasComponent } from './pages/areas/areas.component';
import { CargosComponent } from './pages/cargos/cargos.component';
import { CentrosCostoComponent } from './pages/centros-costo/centros-costo.component';
import { OrganigramaComponent } from './pages/organigrama/organigrama.component';
import { BancosComponent } from './pages/bancos/bancos.component';
import { CertificadosComponent } from './pages/certificados/certificados.component';
import { DocumentosComponent } from './pages/documentos/documentos.component';
import { UsuariosRolesComponent } from './pages/usuarios-roles/usuarios-roles.component';
import { AuditoriaComponent } from './pages/auditoria/auditoria.component';

export const adminRoutes: Routes = [
    {
        path: '',
        component: AdminLayoutComponent,
        children: [
            { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
            { path: 'dashboard', component: AdminDashboardComponent, title: 'ERP Marwee' },
            { path: 'colaboradores', component: ColaboradoresComponent, title: 'Colaboradores' },
            { path: 'areas', component: AreasComponent, title: 'Areas' },
            { path: 'cargos', component: CargosComponent, title: 'Cargos' },
            { path: 'centros-costo', component: CentrosCostoComponent, title: 'Centros de costo' },
            { path: 'organigrama', component: OrganigramaComponent, title: 'Organigrama' },
            { path: 'bancos', component: BancosComponent, title: 'Datos bancarios' },
            { path: 'certificados', component: CertificadosComponent, title: 'Certificados' },
            { path: 'documentos', component: DocumentosComponent, title: 'Documentos' },
            { path: 'usuarios-roles', component: UsuariosRolesComponent, title: 'Usuarios y roles' },
            { path: 'auditoria', component: AuditoriaComponent, title: 'Auditoria' }
        ]
    }
];
