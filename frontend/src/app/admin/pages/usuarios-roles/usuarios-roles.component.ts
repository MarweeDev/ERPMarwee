import { Component } from '@angular/core';
import { CrudPageComponent } from '../../shared/crud-page/crud-page.component';
import { CrudPageConfig } from '../../shared/crud-page/crud-page.types';

@Component({
  selector: 'app-usuarios-roles',
  standalone: true,
  imports: [CrudPageComponent],
  template: `<app-crud-page [config]="config"></app-crud-page>`
})
export class UsuariosRolesComponent {
  public readonly config: CrudPageConfig = {
    title: 'Usuarios y roles',
    eyebrow: 'Seguridad',
    description: 'Administra usuarios, roles y estado de acceso al ERP.',
    endpoint: 'profiles',
    columns: [
      { key: 'fullName', label: 'Usuario' },
      { key: 'email', label: 'Correo' },
      { key: 'role', label: 'Rol' },
      { key: 'isActive', label: 'Activo' }
    ],
    fields: [
      { key: 'fullName', label: 'Nombre completo', required: true },
      { key: 'email', label: 'Correo', type: 'email', required: true },
      { key: 'password', label: 'Password inicial', defaultValue: 'Admin123*' },
      {
        key: 'role',
        label: 'Rol',
        type: 'select',
        defaultValue: 'viewer',
        options: [
          { label: 'Admin', value: 'admin' },
          { label: 'Talento humano', value: 'hr' },
          { label: 'Finanzas', value: 'finance' },
          { label: 'Consulta', value: 'viewer' },
          { label: 'Empleado', value: 'employee' }
        ]
      }
    ]
  };
}
